"""Reads the body and head out of Epic's combined MetaHuman template (DNA file)."""
import numpy as np, struct
class R:
    def __init__(s,d,o): s.d,s.o=d,o
    def u32(s): v=struct.unpack_from('>I',s.d,s.o)[0]; s.o+=4; return v
    def u16(s): v=struct.unpack_from('>H',s.d,s.o)[0]; s.o+=2; return v
    def arr(s,t): n=s.u32(); a=np.frombuffer(s.d,'>'+t,n,s.o); s.o+=a.nbytes; return a.astype(t)
    def st(s): n=s.u32(); v=s.d[s.o:s.o+n].decode('latin1'); s.o+=n; return v
    def lst(s,f): return [f() for _ in range(s.u32())]
    def v3(s): return np.stack([s.arr('f4') for _ in range(3)],1)
def load(p):
    d=open(p,'rb').read(); L={}; o=11
    for _ in range(9): i=d[o:o+4]; off,sz=struct.unpack_from('>II',d,o+8); L[i]=(off,sz); o+=16
    r=R(d,L[b'defn'][0]); D={}
    m=lambda: (r.arr('u2'), r.lst(lambda: r.arr('u2')))
    D['lod']=[m() for _ in range(4)]
    for k in ('gui','raw','joints','bs','am','meshes'): D[k]=r.lst(r.st)
    D['map']=(r.arr('u2'),r.arr('u2')); D['parent']=r.arr('u2'); D['jt']=r.v3(); D['jr']=r.v3()
    r=R(d,L[b'geom'][0]); n=r.u32(); M=[]
    for i in range(n):
        q={'mark':r.u32(),'P':r.v3(),'UV':np.stack([r.arr('f4'),r.arr('f4')],1),'N':r.v3(),'lay':[r.arr('u4') for _ in range(3)]}
        q['F']=r.lst(lambda: r.arr('u4')); q['mi']=r.u16(); q['W']=r.lst(lambda:(r.arr('f4'),r.arr('u2')))
        nb=r.u32()
        for _ in range(nb): r.v3(); r.arr('u4'); r.u16()
        M.append(q); 
        if q['mark'] and r.o!=L[b'geom'][0]+q['mark'] and i<3: print('marker',i,q['mark'],r.o-L[b'geom'][0])
    return D,M
if __name__=='__main__':
    D,M=load('c.dna'); print(len(D['joints']),D['meshes'],D['lod'][3]); 
    for n,q in zip(D['meshes'],M): print(n,len(q['P']),len(q['F']),q['P'].min(0).round(1),q['P'].max(0).round(1),q['mi'])
    for i in range(20): print(D['joints'][i],D['parent'][i],D['jt'][i].round(2),D['jr'][i].round(1))
