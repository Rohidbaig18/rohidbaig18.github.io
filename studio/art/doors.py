"""Rohid's own doors, rendered in Blender. Layers: one arch frame, and one leaf per colour.
blender -b -P doors.py"""
import bpy, math, os
from mathutils import Vector
OUT=os.path.abspath(os.path.join(os.path.dirname(__file__),'../assets/doors'))
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene; S.render.engine='CYCLES'; S.cycles.samples=48; S.cycles.use_denoising=True
try:
    P=bpy.context.preferences.addons['cycles'].preferences; P.compute_device_type='OPTIX'; P.get_devices()
    for d in P.devices: d.use=True
    S.cycles.device='GPU'
except Exception as e: print('cpu',e)
S.render.film_transparent=True; S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGBA'
S.view_settings.view_transform='Standard'
W,H=2.0,4.3   # leaf size; arch top is a half circle
def mat(n,col,rough=.45,metal=0,bump=0,scale=(3,60,3)):
    m=bpy.data.materials.new(n); m.use_nodes=True; t=m.node_tree; b=t.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if bump:
        tc=t.nodes.new('ShaderNodeTexCoord'); mp=t.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=scale
        no=t.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=4; no.inputs['Detail'].default_value=8
        bp=t.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.02
        t.links.new(tc.outputs['Object'],mp.inputs[0]); t.links.new(mp.outputs[0],no.inputs['Vector']); t.links.new(no.outputs[0],bp.inputs['Height']); t.links.new(bp.outputs[0],b.inputs['Normal'])
        mx=t.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.inputs['A'].default_value=(*[c*.72 for c in col],1); mx.inputs['B'].default_value=(*[min(1,c*1.15) for c in col],1)
        t.links.new(no.outputs[0],mx.inputs['Factor']); t.links.new(mx.outputs['Result'],b.inputs['Base Color'])
    return m
brass=mat('brass',(.78,.52,.2),.24,1); white=mat('white',(.66,.645,.61),.6); dark=mat('dark',(.02,.02,.02),.6)
def arch(w,h,n=40):
    r=w/2; return [(-r,0),(r,0)]+[(r*math.cos(a),h-r+r*math.sin(a)) for a in [math.pi*i/n for i in range(n+1)]]
def curve(name,loops,depth,y,m,bevel=.0):
    c=bpy.data.curves.new(name,'CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'; c.extrude=depth/2; c.bevel_depth=bevel; c.bevel_resolution=3
    for L in loops:
        s=c.splines.new('POLY'); s.points.add(len(L)-1); s.use_cyclic_u=True
        for p,(x,z) in zip(s.points,L): p.co=(x,z,0,1)
    o=bpy.data.objects.new(name,c); o.rotation_euler=(math.pi/2,0,0); o.location=(0,y,0); c.materials.append(m); S.collection.objects.link(o); return o
def box(x,z,w,h,d,y,m,b=.015):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z)); o=bpy.context.object; o.scale=(w,d,h); bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    k=o.modifiers.new('b','BEVEL'); k.width=b; k.segments=3; o.data.materials.append(m); return o
def ball(x,y,z,r,m,sc=(1,1,1)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=(x,y,z),segments=48,ring_count=24); o=bpy.context.object; o.scale=sc; bpy.ops.object.shade_smooth(); o.data.materials.append(m); return o
def cyl(x,y,z,r,d,m):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=d,location=(x,y,z),rotation=(math.pi/2,0,0),vertices=64); o=bpy.context.object; k=o.modifiers.new('b','BEVEL'); k.width=.012; k.segments=3; bpy.ops.object.shade_smooth(); o.data.materials.append(m); return o
def rect(x0,z0,x1,z1): return [(x0,z0),(x1,z0),(x1,z1),(x0,z1)]
def leaf(m,kind):
    o=[curve('slab',[arch(W,H)],.10,0,m,.012)]
    # sunburst fan in the arch: carved ribs meeting at a half-moon boss
    cz=H-W/2
    o.append(curve('fan',[[(.80*math.cos(a),cz+.80*math.sin(a)) for a in [math.pi*i/40 for i in range(41)]],[(.74*math.cos(a),cz+.05+.70*math.sin(a)) for a in [math.pi*i/40 for i in range(41)]]],.05,-.07,m,.01))
    Z=cz+.04
    ring=lambda x,z,r,t: curve('ring',[[(x+r*math.cos(a),z+r*math.sin(a)) for a in [math.tau*i/60 for i in range(60)]],[(x+(r-t)*math.cos(a),z+(r-t)*math.sin(a)) for a in [math.tau*i/60 for i in range(60)]]],.05,-.075,m,.012)
    half=lambda r,t: curve('half',[[(r*math.cos(math.pi*i/40),Z+r*math.sin(math.pi*i/40)) for i in range(41)]+[((r-t)*math.cos(math.pi*i/40),Z+(r-t)*math.sin(math.pi*i/40)) for i in range(40,-1,-1)]],.05,-.075,m,.012)
    if kind=='web':
        o.append(curve('boss',[[(.2*math.cos(a),Z+.2*math.sin(a)) for a in [math.pi*i/24 for i in range(25)]]],.06,-.08,m,.02))
        for i in range(1,8):
            a=math.pi*i/8; k=box(.47*math.cos(a),Z+.47*math.sin(a),.46,.055,.05,-.075,m,.02); k.rotation_euler=(0,-a,0); o.append(k)
    if kind=='app':
        for x,z in ((-.42,.16),(-.14,.16),(.14,.16),(.42,.16),(-.28,.42),(0,.42),(.28,.42)): o.append(box(x,Z+z,.21,.21,.06,-.075,m,.05))
    if kind=='ux':
        for r in (.62,.46,.30,.14): o.append(half(r,.07 if r>.2 else .139))
    if kind=='graphic': o+=[ring(-.2,Z+.25,.22,.05),ring(.2,Z+.25,.22,.05),ring(0,Z+.42,.22,.05)]
    if kind=='photo':
        o+=[ring(0,Z+.33,.33,.05)]
        for i in range(6):
            a=math.tau*i/6; k=box(.16*math.cos(a)-.09*math.sin(a),Z+.33+.16*math.sin(a)+.09*math.cos(a),.035,.3,.05,-.075,m,.012); k.rotation_euler=(0,-a-.25,0); o.append(k)
    # raised panels
    for x in (-.43,.43):
        for z0,z1 in ((.22,1.12),(1.82,2.12+.9)):
            z1=min(z1,cz-.42) if z0>1 else z1
            o.append(curve('rim',[rect(x-.34,z0,x+.34,z1),rect(x-.28,z0+.06,x+.28,z1-.06)],.05,-.065,m,.014))
            o.append(box(x,(z0+z1)/2,.44,(z1-z0)-.24,.05,-.06,m,.03))
    o.append(box(0,cz-.16,1.18,.34,.03,-.075,brass,.012))
    for x in(-.54,.54): o.append(ball(x,-.095,cz-.16,.016,brass,(1,.6,1)))
    # ring knob and key plate
    o+= [cyl(.78,-.075,1.47,.115,.04,brass),cyl(.78,-.12,1.47,.045,.10,brass),ball(.78,-.2,1.47,.095,brass,(1,.8,1)),cyl(.78,-.07,1.2,.05,.03,brass),box(.78,1.2,.018,.05,.01,-.088,dark,.004)]
    return o
def frame():
    o=[]
    for (a,b,d,y) in ((W+.06,W+.46,.26,-.02),(W+.40,W+.62,.34,-.02)):
        o.append(curve('fr',[arch(b,H+(b-W)/2),[(x,z if z>0 else -.05) for x,z in arch(a,H+(a-W)/2)]],d,y,white,.02))
    for s in(-1,1): o.append(box(s*(W/2+.19),.13,.46,.26,.42,-.04,white,.02))
    o.append(box(0,H+.24,.26,.4,.44,-.05,white,.03))
    return o
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c')); S.collection.objects.link(cam); S.camera=cam; cam.data.type='ORTHO'; cam.rotation_euler=(math.pi/2,0,0)
def light(loc,e,size,col=(1,1,1)):
    l=bpy.data.lights.new('l','AREA'); l.energy=e; l.size=size; l.color=col; o=bpy.data.objects.new('l',l); o.location=loc; o.rotation_euler=(Vector((0,0,2.2))-Vector(loc)).to_track_quat('-Z','Y').to_euler(); S.collection.objects.link(o)
light((-3.5,-4.5,6.5),420,2.2,(1,.95,.88)); light((4,-5,2.5),90,4,(.85,.92,1)); light((0,-2.2,7),120,1.2)
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.75,.76,.8,1); w.node_tree.nodes['Background'].inputs[1].default_value=.42
def shot(name,wd,ht,z0,px):
    cam.location=(0,-10,z0+ht/2); cam.data.ortho_scale=max(wd,ht); S.render.resolution_x=px; S.render.resolution_y=round(px*ht/wd); S.render.filepath=os.path.join(OUT,name+'.png'); bpy.ops.render.render(write_still=True)
import sys
if '--frame' in sys.argv:
    fr=frame(); shot('frame',2.8,4.85,0,800)
    for o in fr: bpy.data.objects.remove(o)
for n,c in {'web':(0.016, 0.0296, 0.0685),'app':(0.0685, 0.0356, 0.0513),'ux':(0.1946, 0.2384, 0.162),'graphic':(0.3712, 0.0908, 0.0252),'photo':(0.0194, 0.0185, 0.0168)}.items():
    os_=leaf(mat(n,c,.38,0,.22),n); shot(n,W+.03,H+.02,-.005,620)
    for o in os_: bpy.data.objects.remove(o)
