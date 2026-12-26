# Traces the handwriting on a photographed Maxim page into public/notebook/ink/mNN.svg.
# Run from the repo root: python3 scripts/trace-ink.py [NN ...]   (pip install numpy pillow scipy potracer)
# For a new page add a row to T: the y where the Maxim's words end, then any boxes to blank (the signature, the number).
# It prints (number, (width, height), [[top, bottom] of each line]): copy that into src/data/ink.ts.
import numpy as np, potrace, sys
from PIL import Image
from scipy import ndimage as nd
from multiprocessing import Pool
P='public/notebook/pages/awj-%02d.webp'
OUT='public/notebook/ink/'
# (ymax of the text, extra blank rects x0,y0,x1,y1)
POL=False
T={1:(672,[]),2:(655,[]),3:(565,[]),4:(540,[]),5:(785,[]),6:(1000,[(1080,640,1600,1000)]),7:(1100,[(1010,720,1600,1174)]),8:(860,[]),9:(480,[]),10:(1121,[(1345,840,1600,1121),(1240,975,1600,1121)]),11:(640,[]),12:(585,[]),13:(780,[]),14:(780,[]),15:(700,[]),18:(840,[(1180,740,1600,1146)]),19:(1000,[(1080,800,1600,1148)]),20:(790,[])}
def run(n):
    im=np.asarray(Image.open(P%n).convert('RGB')).astype('float32')
    r,g,b=im[...,0],im[...,1],im[...,2]
    c=(b-r)
    H,W=c.shape
    bg=nd.zoom(nd.median_filter(c[::8,::8],15),8,order=1); 
    bg=np.pad(bg,((0,max(0,H-bg.shape[0])),(0,max(0,W-bg.shape[1]))),mode='edge')[:H,:W]
    d=c-bg
    if n==5:
        gb=nd.zoom(nd.median_filter(g[::8,::8],15),8,order=1);gb=np.pad(gb,((0,max(0,H-gb.shape[0])),(0,max(0,W-gb.shape[1]))),mode='edge')[:H,:W]
        z=np.zeros_like(d);z[500:640,250:800]=(gb-g)[500:640,250:800];d=np.maximum(d,z)
    a=np.clip((d-14)/50,0,1)
    ymax,rects=T[n]; a[ymax:]=0
    for x0,y0,x1,y1 in rects:a[y0:y1,x0:x1]=0
    a[:, :6]=0;a[:,-50:]=0
    a=nd.gaussian_filter(nd.zoom(a,2,order=1),1.2 if n in(1,14) else 1.6)
    m=a>({1:.17,14:.2,2:.3}.get(n,.46))
    lab,k=nd.label(m);sz=nd.sum(m,lab,range(k+1));m=np.isin(lab,np.where(sz>170)[0])&(lab>0)
    ys,xs=np.where(m);y0,y1,x0,x1=ys.min()-6,ys.max()+6,xs.min()-6,xs.max()+6
    y0=max(0,y0);x0=max(0,x0);m=m[y0:y1,x0:x1]
    h,w=m.shape
    def trace(mm,fn):
        hh,ww=mm.shape
        pl=potrace.Bitmap(np.where(mm,1,0).astype(bool) if POL else ~mm).trace(turdsize=20,opttolerance=.5,alphamax=1.1)
        p=[]
        f=lambda q:f'{q.x:.0f} {q.y:.0f}'
        for cv in pl:
            p.append('M'+f(cv.start_point))
            for s in cv.segments:
                p.append(('L'+f(s.c)+'L'+f(s.end_point)) if s.is_corner else 'C'+f(s.c1)+' '+f(s.c2)+' '+f(s.end_point))
            p.append('Z')
        open(fn,'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {ww} {hh}" width="{ww}" height="{hh}"><path fill="#2446A6" fill-rule="evenodd" d="{"".join(p)}"/></svg>')
    trace(m,f'{OUT}m{n:02d}.svg')
    # lines
    rows=m.sum(1);on=nd.uniform_filter1d((rows>4).astype(float),9)>.35
    segs=[];s=None
    for i,v in enumerate(list(on)+[False]):
        if v and s is None:s=i
        if not v and s is not None:
            if i-s>50:segs.append([s,i])
            s=None
    return n,(w,h),segs
if __name__=='__main__':
    with Pool(4) as p:
        R=p.map(run,[int(x) for x in sys.argv[1:]] or sorted(T),1)
    for r in R:print(r)
