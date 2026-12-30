import heapq, json, math
import numpy as np
from PIL import Image, ImageDraw
from water import im, W
S=4
H,Wd=W.shape[0]//S, W.shape[1]//S
wat=W[:H*S,:Wd*S].reshape(H,S,Wd,S).mean((1,3))>.45
lum=im[:H*S,:Wd*S].mean(2).reshape(H,S,Wd,S).mean((1,3))
cost=1+4*np.clip((215-lum)/90,0,1)**2
cost[wat]=np.inf
def astar(a,b):
    a=(int(a[1]//S),int(a[0]//S)); b=(int(b[1]//S),int(b[0]//S))
    for p in (a,b):
        if wat[p]: raise ValueError(('water',p[1]*S,p[0]*S))
    D={a:0}; P={}; q=[(0,a)]
    nb=[(-1,0,1),(1,0,1),(0,-1,1),(0,1,1),(-1,-1,1.414),(-1,1,1.414),(1,-1,1.414),(1,1,1.414)]
    while q:
        f,u=heapq.heappop(q)
        if u==b: break
        for dy,dx,w in nb:
            v=(u[0]+dy,u[1]+dx)
            if not(0<=v[0]<H and 0<=v[1]<Wd) or not np.isfinite(cost[v]): continue
            nd=D[u]+w*(cost[u]+cost[v])/2
            if nd<D.get(v,1e18):
                D[v]=nd;P[v]=u;heapq.heappush(q,(nd+math.hypot(v[0]-b[0],v[1]-b[1]),v))
    path=[b]
    while path[-1]!=a: path.append(P[path[-1]])
    return [(x*S+S/2,y*S+S/2) for y,x in path[::-1]]
def rdp(pts,eps):
    if len(pts)<3: return pts
    a,b=np.array(pts[0]),np.array(pts[-1]); d=b-a; n=np.hypot(*d) or 1
    dist=[abs(d[0]*(p[1]-a[1])-d[1]*(p[0]-a[0]))/n for p in pts[1:-1]]
    i=int(np.argmax(dist))+1
    if dist[i-1]>eps: return rdp(pts[:i+1],eps)[:-1]+rdp(pts[i:],eps)
    return [pts[0],pts[-1]]
def chain(wps):
    out=[]
    for a,b in zip(wps,wps[1:]):
        seg=astar(a,b)
        out+= seg if not out else seg[1:]
    out[0]=tuple(wps[0]); out[-1]=tuple(wps[-1])
    return rdp(out,5)
def length(p): return sum(math.dist(a,b) for a,b in zip(p,p[1:]))
def at(p,t):
    L=length(p)*t
    for a,b in zip(p,p[1:]):
        d=math.dist(a,b)
        if L<=d: return (a[0]+(b[0]-a[0])*L/d, a[1]+(b[1]-a[1])*L/d)
        L-=d
    return p[-1]
