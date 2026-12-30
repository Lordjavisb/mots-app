import json,sys,math
from PIL import Image, ImageDraw
from city import districts
city=sys.argv[1]; Z,img=districts(city); d=json.load(open(f'routes_{city}.json'))
cols=[(220,30,30),(30,120,220),(20,150,60),(200,120,0),(140,40,180),(0,150,160)]
ims=[]
for i,(lv,r) in enumerate(d.items()):
    im=Image.open('/home/claude/mots-app/'+img).convert('RGB'); dr=ImageDraw.Draw(im)
    P=list(zip(r['pts'][::2],r['pts'][1::2])); dr.line(P,fill=cols[i],width=10,joint='curve')
    cum=[0]
    for a,b in zip(P,P[1:]): cum.append(cum[-1]+math.dist(a,b))
    def at(s):
        for k in range(1,len(P)):
            if cum[k]>=s: t=(s-cum[k-1])/((cum[k]-cum[k-1]) or 1); return (P[k-1][0]+(P[k][0]-P[k-1][0])*t,P[k-1][1]+(P[k][1]-P[k-1][1])*t)
        return P[-1]
    for k,s in enumerate(r['stops']):
        x,y=at(s); rr=18 if k%8==7 else 12; dr.ellipse([x-rr,y-rr,x+rr,y+rr],fill='white',outline=cols[i],width=5)
    dr.text((40,40),lv,fill=(0,0,0)); ims.append(im.resize((362,644)))
W=Image.new('RGB',(362*len(ims),644),'white')
for i,m in enumerate(ims): W.paste(m,(i*362,0))
W.save(f'/tmp/grid/pv_{city}.png')
