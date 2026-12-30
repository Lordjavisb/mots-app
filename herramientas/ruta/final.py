import cv2, numpy as np, json, re
from PIL import Image
U={'lisboa':('plano-lisboa.2.webp','b1196bb0',(255,2402),'plano-lisboa.3.webp'),'amman':('plano-amman.2.webp','9d2c9ce1',(255,2420),'plano-amman.3.webp'),
   'lyon':('plano-lyon.2.webp','3ea9bac4',(235,2410),'plano-lyon.3.webp'),'cambridge':('plano-cambridge.webp','aa286e5a',(255,2440),'plano-cambridge.2.webp')}
def reg(a,b):
    s=cv2.SIFT_create(8000); ka,da=s.detectAndCompute(a,None); kb,db=s.detectAndCompute(b,None)
    m=cv2.BFMatcher().knnMatch(da,db,k=2); good=[x for x,y in m if x.distance<.72*y.distance]
    pa=np.float32([ka[g.queryIdx].pt for g in good]); pb=np.float32([kb[g.trainIdx].pt for g in good])
    M,inl=cv2.estimateAffinePartial2D(pa,pb,ransacReprojThreshold=5); return M,int(inl.sum()),len(good)
out={}
for c,(orig,up,cart,name) in U.items():
    a=np.asarray(Image.open('/home/claude/mots-app/art/'+orig).convert('L')); b=np.asarray(Image.open(f'/mnt/user-data/uploads/{up}-image.jpg').convert('L'))
    M,n,g=reg(a,b); s=float(np.hypot(M[0,0],M[1,0])); F=1/s
    im=Image.open(f'/mnt/user-data/uploads/{up}-image.jpg').convert('RGB'); W,H=round(im.width*F),round(im.height*F)
    im.resize((W,H),Image.LANCZOS).save('/home/claude/mots-app/art/'+name,'WEBP',quality=84,method=6)
    out[c]={'M':(M*F).tolist(),'w':W,'h':H,'cart':[round(cart[0]*F),round(cart[1]*F)],'img':'art/'+name,'k':F*s}
    print(c,'inliers',n,'/',g,'scale',round(s,4),'size',W,H,'rot',round(np.degrees(np.arctan2(M[1,0],M[0,0])),2))
json.dump(out,open('final.json','w'),indent=1)
