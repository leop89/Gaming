import sys,glob,cv2,numpy as np,os
w,out=sys.argv[1:3]; T=f'/tmp/rbx/Assets/Avatars/{w}/Textures/'; 
def rd(k):
    f=glob.glob(T+f'*{k}_color.tga'); 
    from PIL import Image
    return np.array(Image.open(f[0]).convert('RGBA')) if f else None
A=np.zeros((1024,1024,4),np.uint8); b,h,o=rd('body'),rd('head'),rd('opacity')
r=lambda i,s: cv2.resize(i,s,interpolation=cv2.INTER_AREA)
b[...,3]=255; h[...,3]=255; A[:512]=r(b,(1024,512)); A[512:,:512]=r(h,(512,512))
if o is not None: A[512:,512:]=r(o,(512,512))
from PIL import Image; Image.fromarray(A).save(out,quality=86,method=6,exact=True); print(os.path.basename(w),b.shape,h.shape,None if o is None else (o.shape,o[...,3].min(),o[...,3].max()),os.path.getsize(out)//1024,'KB')
