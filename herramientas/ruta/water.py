from PIL import Image
import numpy as np
im=np.asarray(Image.open('/home/claude/mots-app/art/plano-lyon.2.webp').convert('RGB')).astype(int)
r,g,b=im[...,0],im[...,1],im[...,2]
W=(b>r+18)&(b>=g-5)
def water(x,y,rad=6):
    x,y=int(x),int(y); return W[max(0,y-rad):y+rad,max(0,x-rad):x+rad].mean()
def seg(a,b,n=40):
    return [water(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,3)>.5 for i in range(n+1)]
