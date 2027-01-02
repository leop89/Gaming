import bpy,sys,os,json,re,numpy as np
src,out=sys.argv[1:3]
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=src)
A=next(o for o in bpy.data.objects if o.type=='ARMATURE'); M=[o for o in bpy.data.objects if o.type=='MESH']; M=max(M,key=lambda o:len(o.data.polygons))
F=dict(zip(['0','1','2','3','4'],['Thumb','Index','Middle','Ring','Pinky'])); mp={}
for b in A.data.bones:
    n=b.name.replace('Bip01','').strip()
    t={'Pelvis':'Hips','Spine':'Spine','Spine1':'Spine1','Spine2':'Spine2','Neck':'Neck','Head':'Head'}.get(n)
    m=re.match(r'([LR]) (.+)',n)
    if m:
        S={'L':'Left','R':'Right'}[m[1]]; k=m[2]
        t={'Clavicle':'Shoulder','UpperArm':'Arm','Forearm':'ForeArm','Hand':'Hand','Thigh':'UpLeg','Calf':'Leg','Foot':'Foot','Toe0':'ToeBase'}.get(k)
        f=re.match(r'Finger(\d)(\d)?$',k)
        if f: t='Hand'+F[f[1]]+str(int(f[2] or 0)+1)
        t=S+t if t else None
    if not t:
        p=b.parent
        while p and 'Head' not in p.name: p=p.parent
        t='Head' if p else 'Hips'
    mp[b.name]=t
g=lambda v:[v[0],v[2],-v[1]]
J={mp[b.name]:g(A.matrix_world@b.head_local) for b in A.data.bones if b.name.replace('Bip01','').strip() in('Pelvis','Spine','Spine1','Spine2','Neck','Head') or re.match(r'Bip01 [LR] (Clav|Upper|Fore|Hand|Thigh|Calf|Foot|Toe|Finger)',b.name)}
# lighter: keeps outlines, drops what nobody can see
for m in list(M.modifiers): M.modifiers.remove(m)
bpy.context.view_layer.objects.active=M
M.data.calc_loop_triangles(); n0=len(M.data.loop_triangles)
d=M.modifiers.new('d','DECIMATE'); d.ratio=min(1,5200/n0)
bpy.ops.object.select_all(action='DESELECT'); M.select_set(True); bpy.ops.object.modifier_apply(modifier='d')
me=M.data; me.calc_loop_triangles(); W=np.array(M.matrix_world); R=W[:3,:3]; R/=np.linalg.norm(R[:,0])
co=np.array([v.co[:] for v in me.vertices])@W[:3,:3].T+W[:3,3]; co=np.stack([co[:,0],co[:,2],-co[:,1]],1)
names=sorted(set(mp.values())); gi={g.index:names.index(mp.get(g.name,'Hips')) for g in M.vertex_groups}
wt=[]
for v in me.vertices:
    a={}
    for e in v.groups:
        if e.weight>.004: a[gi[e.group]]=a.get(gi[e.group],0)+e.weight
    a=sorted(a.items(),key=lambda x:-x[1])[:4] or [(names.index('Hips'),1)]; s=sum(x[1] for x in a); a=[(i,w/s) for i,w in a]+[(0,0)]*(4-len(a)); wt.append(a)
uv=me.uv_layers[0].data; cn=[l.normal[:] for l in me.loops] if hasattr(me.loops[0],'normal') else [c.vector[:] for c in me.corner_normals]
mats=[m.name for m in me.materials]; V={};P=[];N=[];U=[];JI=[];WT=[];I=[];MI=[]
for t in me.loop_triangles:
    mat=mats[t.material_index]; k=0 if 'body' in mat.lower() else 2 if 'opacity' in mat.lower() else 1
    for li,vi in zip(t.loops,t.vertices):
        u=uv[li].uv; nn=R@np.array(cn[li]); nn=(nn[0],nn[2],-nn[1]); key=(vi,k,round(u[0],4),round(u[1],4),round(nn[0],1),round(nn[1],1),round(nn[2],1))
        if key not in V:
            V[key]=len(P); P.append(co[vi].tolist()); N.append([float(x) for x in nn]); U.append([u[0],u[1]]); MI.append(k); JI.append([a[0] for a in wt[vi]]); WT.append([a[1] for a in wt[vi]])
        I.append(V[key])
json.dump(dict(joints=J,names=names,P=P,N=N,U=U,M=MI,J=JI,W=WT,I=I),open(out,'w')); print('OK',os.path.basename(src),n0,'->',len(I)//3,'tris',len(P),'verts',mats,'h',round(max(p[1] for p in P),2), 'min', round(min(p[1] for p in P),3), 'uv',round(min(u[1] for u in U),2),round(max(u[1] for u in U),2))
