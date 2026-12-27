"""Cut Rohid's portrait out of its plain backdrop and make it black and white."""
import cv2, numpy as np
im=cv2.imread('../../public/images/rohid.webp'); im=im[:1122]
h,w=im.shape[:2]; f=im.astype(np.float32)
# backdrop: smooth surface fitted to pixels that are surely backdrop
yy,xx=np.mgrid[0:h,0:w].astype(np.float32); X=xx/w-.5; Y=yy/h-.5
sure=np.zeros((h,w),bool); sure[:225]=1; sure[:690,:300]=1; sure[:630,680:]=1; sure[:900,:75]=1; sure[:900,905:]=1
A=np.stack([np.ones_like(X),X,Y,X*Y,X*X,Y*Y,X**3,Y**3,X*X*Y,X*Y*Y],-1)
bg=np.stack([A@np.linalg.lstsq(A[sure][::7],f[...,c][sure][::7],rcond=None)[0] for c in range(3)],-1)
m=np.full((h,w),cv2.GC_PR_FGD,np.uint8); d=np.abs(f-bg).max(-1); m[d<14]=cv2.GC_PR_BGD; m[sure]=cv2.GC_BGD
m[330:640,390:590]=cv2.GC_FGD; cv2.fillPoly(m,[np.array([[397,622],[404,640],[420,760],[388,780],[384,700]])],cv2.GC_FGD); m[800:,230:760]=cv2.GC_FGD
cv2.grabCut(im,m,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK)
fg=((m==1)|(m==3)).astype(np.uint8)
n,l,s,_=cv2.connectedComponentsWithStats(fg); fg=(l==1+np.argmax(s[1:,4])).astype(np.uint8)
n,l,s,_=cv2.connectedComponentsWithStats(1-fg)
for i in range(1,n):
    if s[i,4]<4000: fg[l==i]=1
solid=cv2.erode(fg,np.ones((5,5),np.uint8)); near=cv2.dilate(fg,np.ones((15,15),np.uint8))
lum=f.mean(-1); bl=bg.mean(-1)
hair=np.clip((bl-lum-10)/(bl-52),0,1)            # dark strands over a light backdrop
soft=cv2.GaussianBlur(fg.astype(np.float32),(0,0),1.1)
a=np.where(yy<560,np.maximum(hair,0)*near,np.clip((soft-.25)/.6,0,1)); a=np.maximum(a,solid)
g=np.where((a>.02)&(a<.98)&(yy<560),np.clip((lum-(1-a)*bl)/np.maximum(a,.15),12,255),lum)
g=np.where((yy>=560)&(solid==0),cv2.erode(lum,np.ones((3,3))),g)
g=np.clip((g/255-.5)*1.08+.5,0,1)*255
# colour version, with the backdrop colour taken out of the soft hair edge. The page turns it black and white.
col=np.where(((a>.02)&(a<.98)&(yy<560))[...,None],np.clip((f-(1-a)[...,None]*bg)/np.maximum(a,.15)[...,None],6,255),f)
edge=(yy>=560)&(solid==0); er=np.stack([cv2.erode(f[...,c],np.ones((3,3))) for c in range(3)],-1); col=np.where(edge[...,None],er,col)
soft_hair=(yy<560)&(a<.98); col=np.where(soft_hair[...,None],col.mean(-1,keepdims=True)*.6+col*.4,col)
out=np.dstack([col,a*255]).clip(0,255).astype(np.uint8)
t=max(0,np.where(a.max(1)>.3)[0][0]-12); out=out[t:]
cv2.imwrite('../assets/rohid.webp',out,[cv2.IMWRITE_WEBP_QUALITY,88])
# depth map: an egg-shaped head with nose and brow, a rounded chest behind it, falling off at the outline
al=(a[t:]>.5).astype(np.uint8); H,W=al.shape; Y,X2=np.mgrid[0:H,0:W].astype(np.float32)
el=lambda cx,cy,rx,ry:np.sqrt(np.clip(1-((X2-cx)/rx)**2-((Y-cy)/ry)**2,0,1))
dt=np.clip(cv2.distanceTransform(al,cv2.DIST_L2,5)/150,0,1)**.6
g2=lambda cx,cy,sx,sy:np.exp(-((X2-cx)/sx)**2-((Y-cy)/sy)**2)
head=.42+.40*el(485,225,185,250)+.13*g2(478,275,34,52)+.05*g2(480,345,60,34)+.05*g2(480,95,150,70)
body=.12+.34*dt*np.clip((Y-330)/250,.35,1)
D=np.where(el(485,225,185,250)>0,np.maximum(head,body),body); D=np.where(al>0,D,.3)
D=cv2.GaussianBlur(D.astype(np.float32),(0,0),15); D=(D*255).clip(0,255).astype(np.uint8)
cv2.imwrite('../assets/rohid-depth.webp',cv2.resize(D,(W//3,H//3)),[cv2.IMWRITE_WEBP_QUALITY,92]); cv2.imwrite('chk.png',np.hstack([(out[...,:3]*(out[...,3:]/255.)+np.array([225,231,230])*(1-out[...,3:]/255.)).astype(np.uint8),cv2.cvtColor(D,cv2.COLOR_GRAY2BGR)])); print(out.shape)
