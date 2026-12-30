import json, math, sys, heapq
import numpy as np
from PIL import Image
from scipy import ndimage
from city import districts
SEQ={
 'lisboa':{'A1':['chiado','baixa','alfama','graca'],'A2':['mouraria','graca','marvila','oriente'],'B1':['baixa','cais-sodre','lapa','belem'],
           'B2':['belem','lapa','chiado','mouraria'],'C1':['cais-sodre','chiado','alfama','marvila']},
 'amman':{'Alif':['wasat','qalaa','luweibdeh','shmeisani'],'A1':['jabal-amman','wasat','ashrafiyeh','abdoun'],'A2':['shmeisani','luweibdeh','jabal-amman','abdoun'],
          'B1':['qalaa','wasat','jabal-amman','luweibdeh'],'B2':['abdoun','ashrafiyeh','wasat','qalaa'],'C1':['luweibdeh','jabal-amman','abdoun','ashrafiyeh']},
 'cambridge':{'A1':['regent-street','market-hill','trinity-street','the-backs'],'A2':['trinity-street','midsummer-common','riverside','mill-road'],'B1':['chesterton','riverside','mill-road','station'],
           'B2':['mill-road','station','regent-street','newnham'],'C1':['the-backs','newnham','regent-street','market-hill']},
}
city=sys.argv[1]
Z,img=districts(city)
im=np.asarray(Image.open('/home/claude/mots-app/'+img).convert('RGB')).astype(int)
r,g,b=im[...,0],im[...,1],im[...,2]
W=(b>r+18)&(b>=g-5)
if city=='cambridge':   # el Cam es estrecho y lleva barcas: se traza a mano, con huecos en los puentes
    from PIL import ImageDraw
    m=Image.new('L',(W.shape[1],W.shape[0]),0); d=ImageDraw.Draw(m)
    d.line([(2130,1060),(2010,1130),(1980,1240),(1900,1330),(1813,1479),(1694,1496),(1574,1539),(1484,1539),(1404,1504),(1324,1424),(1244,1379),(1144,1379),(1054,1399),(964,1449),(909,1514),(884,1564),(844,1634),(814,1704),(784,1739),(694,1754),(634,1804),(612,1894),(609,1974),(624,2064),(654,2154),(694,2234),(734,2294),(804,2344),(874,2404),(894,2484),(874,2564),(819,2644),(764,2714),(664,2774),(564,2824),(404,2924),(330,3000),(230,3130),(230,3230),(210,3330),(100,3440)],fill=255,width=64,joint='curve')
    for x,y in [(1905,1303),(1226,1379),(872,1579),(1682,1499),(1536,1544),(610,1922),(691,2232),(892,2476),(800,2656),(552,2832)]: d.ellipse([x-38,y-38,x+38,y+38],fill=0)
    W=np.asarray(m)>0
else: W=ndimage.binary_opening(W,iterations=7)   # quita canales finos y tejados azules
S=4; H,Wd=W.shape[0]//S,W.shape[1]//S
wat=W[:H*S,:Wd*S].reshape(H,S,Wd,S).mean((1,3))>.45
lum=im[:H*S,:Wd*S].mean(2).reshape(H,S,Wd,S).mean((1,3))
cost=1+4*np.clip((215-lum)/90,0,1)**2; cost[wat]=np.inf
def water(x,y,rad=8):
    x,y=int(x),int(y); return W[max(0,y-rad):y+rad,max(0,x-rad):x+rad].mean()
def inside(pt,a):
    x,y=pt; n=len(a)//2; c=False
    for i in range(n):
        x1,y1=a[2*i],a[2*i+1]; x2,y2=a[2*((i+1)%n)],a[2*((i+1)%n)+1]
        if (y1>y)!=(y2>y) and x < (x2-x1)*(y-y1)/((y2-y1) or 1e-9)+x1: c=not c
    return c
def toward(c,t,a,frac):
    for f in np.linspace(frac,0.05,12):
        p=(c[0]+(t[0]-c[0])*f, c[1]+(t[1]-c[1])*f)
        if inside(p,a) and water(*p)<.15: return p
    return c
def astar(a,b):
    a=(int(a[1]//S),int(a[0]//S)); b=(int(b[1]//S),int(b[0]//S))
    D={a:0}; P={}; q=[(0,a)]
    nb=[(-1,0,1),(1,0,1),(0,-1,1),(0,1,1),(-1,-1,1.414),(-1,1,1.414),(1,-1,1.414),(1,1,1.414)]
    while q:
        f,u=heapq.heappop(q)
        if u==b: break
        for dy,dx,w in nb:
            v=(u[0]+dy,u[1]+dx)
            if not(0<=v[0]<H and 0<=v[1]<Wd) or not np.isfinite(cost[v]): continue
            nd=D[u]+w*(cost[u]+cost[v])/2
            if nd<D.get(v,1e18): D[v]=nd;P[v]=u;heapq.heappush(q,(nd+math.hypot(v[0]-b[0],v[1]-b[1]),v))
    if b not in P and b!=a: raise SystemExit(f'no path {a}->{b}')
    path=[b]
    while path[-1]!=a: path.append(P[path[-1]])
    return [(x*S+S/2,y*S+S/2) for y,x in path[::-1]]
def rdp(pts,eps):
    if len(pts)<3: return pts
    a,b=pts[0],pts[-1]; d=(b[0]-a[0],b[1]-a[1]); n=math.hypot(*d) or 1
    dist=[abs(d[0]*(p[1]-a[1])-d[1]*(p[0]-a[0]))/n for p in pts[1:-1]]
    i=int(np.argmax(dist))+1
    if dist[i-1]>eps: return rdp(pts[:i+1],eps)[:-1]+rdp(pts[i:],eps)
    return [a,b]
def chain(w):
    out=[]
    for a,b in zip(w,w[1:]):
        s=astar(a,b); out+= s if not out else s[1:]
    out[0]=tuple(w[0]); out[-1]=tuple(w[-1]); return rdp(out,5)
L=lambda p: sum(math.dist(a,b) for a,b in zip(p,p[1:]))
out={}
for lv,seq in SEQ[city].items():
    full=[];stops=[]
    for i,z in enumerate(seq):
        c,a=Z[z]; c=tuple(c)
        if water(*c)>.15: c=toward(c,c,a,0)
        prv=Z[seq[i-1]][0] if i else None; nxt=Z[seq[i+1]][0] if i+1<len(seq) else None
        far=lambda t: (2*c[0]-t[0],2*c[1]-t[1])
        ent=toward(c, prv if prv else far(nxt) if nxt else (c[0],c[1]-300), a, .55)
        ext=toward(c, nxt if nxt else far(prv) if prv else (c[0],c[1]+300), a, .55)
        dx,dy=ext[0]-ent[0],ext[1]-ent[1]; n=math.hypot(dx,dy) or 1; px,py=-dy/n,dx/n
        xs=a[::2]; rad=(max(xs)-min(xs))*.28
        side=toward(c,(c[0]+px*rad*3,c[1]+py*rad*3),a,.35)
        if water(*side)>.15 or not inside(side,a): side=toward(c,(c[0]-px*rad*3,c[1]-py*rad*3),a,.35)
        w=[ent,side,ext]
        if L(chain(w))<480:   # barrio pequeño: la ruta lo recorre por dentro, rodeando el centro
            vs=[toward(c,(a[2*k],a[2*k+1]),a,.62) for k in range(len(a)//2)]
            ang=lambda p: math.atan2(p[1]-c[1],p[0]-c[0])
            vs=sorted(vs,key=ang); k0=min(range(len(vs)),key=lambda k: math.dist(vs[k],ent))
            ring=vs[k0:]+vs[:k0]
            best=None
            for cand in (ring, [ring[0]]+ring[1:][::-1]):
                k1=min(range(1,len(cand)),key=lambda k: math.dist(cand[k],ext))
                ww=[ent]+cand[:k1+1]+[ext]
                if best is None or L(ww)>L(best): best=ww
            w=[p for i,p in enumerate(best) if i==0 or math.dist(p,best[i-1])>25]
        if full: link=chain([full[-1],w[0]]); full+=link[1:]
        start=L(full) if full else 0
        p=chain(w); full+= p if not full else p[1:]
        u=L(p); stops+=[round(start+u*k/7,1) for k in range(8)]
        if u<420: print('short',lv,z,round(u))
    out[lv]={'units':seq,'pts':[v for q in full for v in (round(q[0]),round(q[1]))],'stops':stops}
    print(lv, round(L(full)))
json.dump(out,open(f'routes_{city}.json','w'))
