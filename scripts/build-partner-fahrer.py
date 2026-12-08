# Ganzen Rueckenpatch (innerhalb des grauen Rands) neu aufbauen: glatte Helligkeit (Polynom) + echte Stoffstruktur.
# Keine Box mehr -> keine Kante. Dann spiegeln und Logo ungespiegelt einsetzen.
import sys
from PIL import Image
import numpy as np
from scipy.ndimage import gaussian_filter as g, binary_dilation, binary_erosion, binary_closing, label
# Aufruf: python scripts/build-partner-fahrer.py <Quellbild.png> <Ausgabeordner> [DX] [DY]
import os
if len(sys.argv)<3: sys.exit("Aufruf: build-partner-fahrer.py <Quellbild.png> <Ausgabeordner> [DX] [DY]")
SRC=sys.argv[1]
S=os.path.join(sys.argv[2],"")
DX=int(sys.argv[3]) if len(sys.argv)>3 else -25; DY=int(sys.argv[4]) if len(sys.argv)>4 else 55
a=np.asarray(Image.open(SRC).convert("RGBA")).astype(np.float32)/255
H,W=a.shape[:2]; rgb=a[...,:3].copy(); al=a[...,3]; lum=rgb.mean(axis=2)
bx0,bx1,by0,by1=830,1180,1635,2040
logo=np.zeros((H,W),np.float32); sub=rgb[by0:by1,bx0:bx1]; mn=sub.min(axis=2); R,B=sub[...,0],sub[...,2]
logo[by0:by1,bx0:bx1]=np.maximum(np.clip((mn-0.30)/0.25,0,1),np.clip(((R-B)-0.18)/0.15,0,1)*np.clip((R-0.35)/0.2,0,1))
logo_rgb=rgb.copy()
logoD=binary_dilation(logo>0.03,iterations=10)
# Patch-Innenflaeche: dunkle Flaeche, die das Logo umgibt, begrenzt von hellem Rand/Naht (geschlossen)
bright=(lum>0.16)&~logoD
wall=binary_closing(binary_dilation(bright,iterations=3),iterations=8)
free=~wall&(al>0.9)
lab,_=label(free)
seed=lab[1850,1000]
inner=(lab==seed)
ys,xs=np.where(inner); print("patch bbox",xs.min(),xs.max(),ys.min(),ys.max(),"area",inner.sum())
# Patch ist ein Trapez (konvex): konvexe Huelle statt ausgefranster Flaeche, Naehte/Paspel bleiben original
from scipy.spatial import ConvexHull
from PIL import ImageDraw
pts=np.stack([xs,ys],1)[::7]
hull=ConvexHull(pts)
poly=[tuple(map(float,pts[v])) for v in hull.vertices]
hm=Image.new("L",(W,H),0); ImageDraw.Draw(hm).polygon(poly,fill=255)
inner=(np.asarray(hm)>0)
band=inner&~binary_erosion(inner,iterations=30)  # nur ein schmaler Streifen am Patch-Rand
inner&=~(binary_dilation((lum>0.16)&~logoD,iterations=2)&band)  # Naehte/Paspel am Rand bleiben, Falten innen nicht
inner=binary_erosion(inner,iterations=1)|logoD  # Logo gehoert dazu
# Helligkeit: Polynom 2. Grades je Kanal, angepasst auf Stoff im Patch ausserhalb Logo/Rechteck
rect=np.zeros((H,W),bool); rect[1625:2100,800:1180]=True
fitm=inner&~binary_dilation(rect,iterations=15)&(lum<0.16)
Y,X=np.where(fitm); Yn=(Y-1850)/400; Xn=(X-1000)/400
A=np.stack([np.ones_like(Xn),Xn,Yn,Xn*Xn,Xn*Yn,Yn*Yn],1)
yy,xx=np.mgrid[0:H,0:W]; Yg=(yy-1850)/400; Xg=(xx-1000)/400
Ag=[np.ones_like(Xg),Xg,Yg,Xg*Xg,Xg*Yg,Yg*Yg]
low=np.zeros_like(rgb)
for c in range(3):
    co,*_=np.linalg.lstsq(A,rgb[Y,X,c],rcond=None)
    low[...,c]=sum(k*m for k,m in zip(co,Ag))
# Struktur: Hochpass; an Logo/hellen Resten aus versetzten Stellen
hp=rgb-np.stack([g(rgb[...,c],3) for c in range(3)],-1)
sd=float(hp[fitm].std())
bad=logoD.copy(); bad|=(np.abs(hp).max(axis=2)>3*sd)&rect; bad|=(lum>0.16)&inner
bad=binary_dilation(bad,iterations=2)
tex=hp.copy(); ok=~bad
for oy,ox in [(0,46),(0,-46),(46,0),(-46,0),(60,60),(-60,60),(60,-60),(-60,-60),(0,92),(0,-92),(92,0),(-92,0),(0,140),(0,-140),(140,0),(-140,0)]:
    need=~ok
    if not (need&inner).any(): break
    src_ok=np.roll(ok,(oy,ox),(0,1))&~np.roll(bad,(oy,ox),(0,1))&np.roll(inner,(oy,ox),(0,1))
    take=need&src_ok; tex[take]=np.roll(hp,(oy,ox),(0,1))[take]; ok|=take
tex[~ok]=0; tex=np.clip(tex,-2.5*sd,2.5*sd)
rebuilt=np.clip(low+tex,0,1)
m=np.clip(g(inner.astype(np.float32),2.0)*1.6-0.3,0,1)  # weich nur 2-3 px am Rand
m[~binary_dilation(inner,iterations=3)]=0
clean=rgb*(1-m[...,None])+rebuilt*m[...,None]
F=np.concatenate([clean,al[...,None]],-1)[:,::-1].copy()
nx0=W-bx1+DX; ny0=by0+DY
cm=g(logo[by0:by1,bx0:bx1],0.6)[...,None]
reg=F[ny0:ny0+(by1-by0),nx0:nx0+(bx1-bx0),:3]
F[ny0:ny0+(by1-by0),nx0:nx0+(bx1-bx0),:3]=reg*(1-cm)+logo_rgb[by0:by1,bx0:bx1]*cm
out=Image.fromarray((np.clip(F,0,1)*255+0.5).astype("uint8"),"RGBA")
small=out.resize((1600,round(1600*H/W)),Image.LANCZOS); small.save(S+"fahrer-candidate5.webp",quality=90,method=6)
gg=np.asarray(small).astype(np.float32); rg=gg[...,:3]*(gg[...,3:]/255); c=rg[780:1380,760:1400]
Image.fromarray(np.clip((c/255)**0.35*255,0,255).astype("uint8")).save(S+"logo8-gamma.png")
Image.fromarray(np.clip(c,0,255).astype("uint8")).save(S+"logo8.png")
Image.fromarray((inner[::4,::4]*255).astype("uint8")).save(S+"patchmask.png")
print("ok")
