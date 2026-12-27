"""Realistic product scenes for the three brands. blender -b -P mock.py -- khus|imli|bheego"""
import bpy,math,sys,os
from mathutils import Vector
H=os.path.dirname(os.path.abspath(__file__)); B=os.path.join(H,'boards'); which=sys.argv[-1]
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene
S.render.engine='CYCLES'; S.cycles.samples=72; S.cycles.use_denoising=True; S.cycles.max_bounces=8; S.render.resolution_x=1600; S.render.resolution_y=1000
try:
    p=bpy.context.preferences.addons['cycles'].preferences
    for t in('OPTIX','CUDA'):
        try: p.compute_device_type=t; p.get_devices(); [setattr(d,'use',True) for d in p.devices]; S.cycles.device='GPU'; break
        except Exception: pass
except Exception as e: print(e)
def lin(h): return [((v/12.92) if v<=.04045 else ((v+.055)/1.055)**2.4) for v in (int(h[i:i+2],16)/255 for i in(0,2,4))]
def mat(n,c='ffffff',rough=.5,metal=0,trans=0,img=None,bump=0,ior=1.45,scale=30):
    m=bpy.data.materials.new(n); m.use_nodes=True; t=m.node_tree; b=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value=(*lin(c),1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal; b.inputs['Transmission Weight'].default_value=trans; b.inputs['IOR'].default_value=ior
    if img:
        i=t.nodes.new('ShaderNodeTexImage'); i.image=bpy.data.images.load(os.path.join(B,img+'.png')); i.extension='EXTEND'; t.links.new(i.outputs['Color'],b.inputs['Base Color'])
    if bump:
        n=t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=8; k=t.nodes.new('ShaderNodeBump'); k.inputs['Strength'].default_value=bump; k.inputs['Distance'].default_value=.02; t.links.new(n.outputs[0],k.inputs['Height']); t.links.new(k.outputs[0],b.inputs['Normal'])
    return m
def box(w,d,h,loc,m,rz=0,bev=.01,face=None,top=None):
    bpy.ops.mesh.primitive_cube_add(size=1); o=bpy.context.object; o.scale=(w,d,h); bpy.ops.object.transform_apply(scale=True); o.location=loc; o.rotation_euler[2]=rz; o.data.materials.append(m)
    if bev: k=o.modifiers.new('b','BEVEL'); k.width=bev; k.segments=4
    if face: card(w-bev*2.2,h-bev*2.2,face,(0,-d/2-.0015,0),(math.pi/2,0,0),o)
    if top: card(w-bev*2.2,d-bev*2.2,top,(0,0,h/2+.0015),(0,0,0),o)
    return o
def card(w,h,m,loc,rot,par=None):
    bpy.ops.mesh.primitive_plane_add(size=1); o=bpy.context.object; o.scale=(w,h,1); bpy.ops.object.transform_apply(scale=True); o.location=loc; o.rotation_euler=rot; o.data.materials.append(m)
    if par: o.parent=par
    return o
def cyl(r,h,loc,m,bev=.01,v=96):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,location=loc,vertices=v); o=bpy.context.object; o.data.materials.append(m); k=o.modifiers.new('b','BEVEL'); k.width=bev; k.segments=4; bpy.ops.object.shade_auto_smooth(); return o
def area(loc,to,e,size,c='ffffff',sy=None):
    l=bpy.data.lights.new('l','AREA'); l.energy=e; l.size=size; l.color=lin(c)
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    o=bpy.data.objects.new('l',l); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); S.collection.objects.link(o)
def cam(loc,to,lens,fs=4):
    c=bpy.data.cameras.new('c'); c.lens=lens; o=bpy.data.objects.new('c',c); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); S.collection.objects.link(o); S.camera=o; c.dof.use_dof=True; c.dof.focus_distance=(Vector(to)-Vector(loc)).length; c.dof.aperture_fstop=fs
def world(c,s):
    w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; b=next(x for x in w.node_tree.nodes if x.type=='BACKGROUND'); b.inputs[0].default_value=(*lin(c),1); b.inputs[1].default_value=s
def sweep(m):
    bpy.ops.mesh.primitive_plane_add(size=30); bpy.context.object.data.materials.append(m); bpy.ops.mesh.primitive_plane_add(size=30,location=(0,3.4,0),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(m)
if which!='khus': S.view_settings.view_transform='Standard'
if which=='khus':
    sweep(mat('wall','7f9163',.85,bump=.25,scale=9)); stone=mat('stone','a89f8a',.8,bump=.6,scale=14); box(2.6,1.5,.34,(-.15,.25,.17),stone,.04,.03); box(1.1,.9,.3,(1.15,-.55,.15),stone,-.12,.03)
    glass=mat('g','dfeade',.02,trans=1,ior=1.45); liq=mat('l','9fb465',.0,trans=1,ior=1.33); wood=mat('w','3a2517',.5,bump=.3,scale=40); brass=mat('br','c9a45c',.22,1)
    z=.34; g=box(.86,.44,1.06,(.32,-.05,z+.53),glass,-.18,.05); q=box(.74,.32,.72,(0,0,-.13),liq,0,.03); q.parent=g; card(.52,.64,mat('lab',rough=.75,img='khus-label'),(0,-.2235,-.02),(math.pi/2,0,0),g)
    for r,h,zz,m in((.13,.1,.58,brass),(.2,.42,.84,wood)):
        c=cyl(r,h,(0,0,zz),m,.02); c.parent=g
    box(.84,.62,1.16,(-.78,.28,z+.58),mat('bx','17301f',.6),.2,.008,face=mat('bf',rough=.6,img='khus-box')); area((-3.4,-2.2,4.2),(0,0,.8),330,.7,'fff1d6'); area((3,-3,2),(0,0,.8),60,3,'dfe9ff'); area((.6,2.6,2.2),(.3,0,.9),70,1.2); world('dfe6d6',.35); cam((.55,-5.6,1.65),(-.02,0,.96),62,3.2)
if which=='imli':
    table=mat('t','f1b434',.6,bump=.12,scale=60); bpy.ops.mesh.primitive_plane_add(size=30); bpy.context.object.data.materials.append(table); paper=mat('p','f7efe4',.8)
    box(1.5,2.17,.03,(-.95,.1,.016),paper,.1,.004,top=mat('m1',rough=.55,img='imli-menu')); box(1.5,2.17,.03,(.75,.28,.016),paper,-.07,.004,top=mat('m2',rough=.7,img='imli-inside'))
    for x,y,rz,k in((2.15,-.78,.3,0),(2.28,.02,-.5,1)):
        c=cyl(.42,.03,(x,y,.016+k*0),mat('cs','8a5a2b',.9),.004); bpy.ops.mesh.primitive_circle_add(vertices=96,radius=.41,fill_type='NGON',calc_uvs=True); d=bpy.context.object; d.location=(x,y,.033); d.rotation_euler[2]=rz; d.data.materials.append(mat('ct'+str(k),rough=.8,img='imli-coaster'))
    steel=mat('st','d9d9d9',.18,1); cyl(.23,.5,(2.28,.02,.29),steel,.02); cyl(.2,.01,(2.28,.02,.535),mat('ras','8a2f10',.08),.001)
    bag=box(1.1,.62,1.34,(-2.35,.5,.67),mat('bg','f7c14b',.8,bump=.08),.5,.006,face=mat('bf',rough=.8,img='imli-bag')); bag.rotation_euler=(-math.pi/2,0,.24); bag.location=(-2.42,.15,.32)
    area((-4,3.4,4.6),(0,0,0),420,.5,'fff6ea'); area((3,-3,4),(0,0,0),60,3); world('fff2e0',.38); cam((0,-3.1,6.1),(0,.02,0),44,6)
if which=='bheego':
    con=mat('c','8f959c',.9,bump=.55,scale=5); bpy.ops.mesh.primitive_plane_add(size=40,location=(0,0,0)); wet=mat('w','3a4047',.09,bump=.12,scale=1.6); bpy.context.object.data.materials.append(wet); bpy.ops.mesh.primitive_plane_add(size=40,location=(0,1.5,0),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(con)
    for i,n in enumerate(['bheego-poster','bheego-poster2','bheego-poster']): card(1.75,2.48,mat('p'+str(i),rough=.42,img=n,bump=.05,scale=4),(-2+i*1.93,1.48,1.72),(math.pi/2,0,0))
    st=mat('s','20252b',.35,1)
    for x in(-2.98,2.98): box(.07,.07,3.3,(x,1.44,1.65),st)
    area((-2.4,-3.2,4.6),(0,1.5,1.5),560,1.6,'fff6ea'); area((3.8,-1.8,1.4),(1,1.5,1.4),70,.6,'ff9ac8'); world('b9c4d4',.5); cam((1.2,-4.9,1.25),(-.08,1.4,1.38),38,8)
S.render.image_settings.file_format='PNG'; S.render.filepath=os.path.join(B,which+'-mock.png'); bpy.ops.render.render(write_still=True)
