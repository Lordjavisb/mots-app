import json
from route import *; from levels import LV
from water import water
from PIL import Image, ImageDraw
out={}
base=Image.open('/home/claude/mots-app/art/plano-lyon.2.webp').convert('RGB')
cols={'A1':(220,30,30),'A2':(30,120,220),'B1':(20,150,60),'B2':(200,120,0),'C1':(140,40,180)}
for lv,us in LV.items():
    for z,w in us:
        for p in w:
            if water(*p,8)>.3: print('WATER',lv,z,p)
    full=[];stops=[];units=[]
    for i,(z,w) in enumerate(us):
        if full:
            link=chain([full[-1],w[0]]); full+=link[1:]
        start=length(full) if full else 0
        p=chain(w)
        full+= p if not full else p[1:]
        L=length(p)
        stops+=[round(start+L*k/7,1) for k in range(8)]
        units.append(z)
    out[lv]={'units':units,'pts':[v for q in full for v in (round(q[0]),round(q[1]))],'stops':stops}
    im=base.copy(); d=ImageDraw.Draw(im)
    d.line(full,fill=cols[lv],width=10,joint='curve')
    for k,s in enumerate(stops):
        x,y=at(full,s/length(full)); r=18 if k%8==7 else 12
        d.ellipse([x-r,y-r,x+r,y+r],fill=(255,255,255),outline=cols[lv],width=5)
    im.resize((724,1288)).save(f'/tmp/grid/rt_{lv}.png')
    print(lv, round(length(full)), [round(b-a) for a,b in zip(stops,stops[1:])][:8])
json.dump(out,open('routes.json','w'))
