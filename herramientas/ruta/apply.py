import json, re
F=json.load(open('/home/claude/mapas/final.json'))
T=lambda M,x,y: (M[0][0]*x+M[0][1]*y+M[0][2], M[1][0]*x+M[1][1]*y+M[1][2])
p='/home/claude/mots-app/plano.js'; s=open(p).read()
for c,d in F.items():
    M=d['M']
    i=s.index(f"  {c}: {{ img:"); j=s.index("\n  } }",i)
    blk=s[i:j]
    blk=re.sub(r"img: '[^']+'",f"img: '{d['img']}', w: {d['w']}, h: {d['h']}, cartK: 1.45",blk,1)
    blk=re.sub(r"cart: \[\d+, \d+\]",f"cart: [{d['cart'][0]}, {d['cart'][1]}]",blk,1)
    def fp(m):
        x,y=T(M,int(m.group(1)),int(m.group(2))); return f"p: [{round(x)}, {round(y)}]"
    blk=re.sub(r"p: \[(\d+), (\d+)\]",fp,blk)
    def fa(m):
        v=list(map(int,m.group(1).split(','))); o=[]
        for k in range(0,len(v),2): x,y=T(M,v[k],v[k+1]); o+= [round(x),round(y)]
        return "a: ["+",".join(map(str,o))+"]"
    blk=re.sub(r"a: \[([\d,]+)\]",fa,blk)
    s=s[:i]+blk+s[j:]
s=s.replace("const PLANO_W = 1449, PLANO_H = 2576;","""/* Cada plano tiene su tamaño (w, h); sin él, el de los primeros planos */
const planoDef = () => PLANOS[(typeof C !== 'undefined' && C.index && C.index.map) || 'lyon'] || PLANOS.lyon;
const PLANO_W0 = 1449, PLANO_H0 = 2576, PW = () => planoDef().w || PLANO_W0, PH = () => planoDef().h || PLANO_H0;""")
s=re.sub(r"\bPLANO_W\b","PW()",s); s=re.sub(r"\bPLANO_H\b","PH()",s)
open(p,'w').write(s)
r='/home/claude/mots-app/ruta.js'; t=open(r).read()
line=re.search(r"const RUTAS = (\{.*?\});\n",t,re.S); R=json.loads(line.group(1))
for c,d in F.items():
    if c not in R: print('no rutas',c); continue
    M=d['M']
    for lv,v in R[c].items():
        pts=v['pts']; o=[]
        for k in range(0,len(pts),2): x,y=T(M,pts[k],pts[k+1]); o+=[round(x),round(y)]
        v['pts']=o; v['stops']=[round(x*d['k'],1) for x in v['stops']]
t=t[:line.start(1)]+json.dumps(R,separators=(',',':'))+t[line.end(1):]
open(r,'w').write(t)
print('ok')
