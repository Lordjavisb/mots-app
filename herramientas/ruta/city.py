import re, json, sys, math
import numpy as np
from PIL import Image
SRC=open('/home/claude/mots-app/plano.js').read()
def districts(city):
    i=SRC.index(f"  {city}: {{"); j=SRC.index("} },",i) if city!='cambridge' else SRC.index("  } }",i)
    blk=SRC[i:j]; Z={}
    for m in re.finditer(r"'([a-z-]+)': \{ p: \[(\d+), (\d+)\],.*?a: \[([\d,]+)\]",blk):
        Z[m.group(1)]=((int(m.group(2)),int(m.group(3))), list(map(int,m.group(4).split(','))))
    img=re.search(r"img: '([^']+)'",blk).group(1)
    return Z,img
if __name__=='__main__':
    for c in ['lyon','amman','lisboa','cambridge']:
        Z,img=districts(c); print(c,img,list(Z))
