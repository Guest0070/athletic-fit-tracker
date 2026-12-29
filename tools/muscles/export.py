import pickle,numpy as np,json,base64
from lib import RB,J
out,G=pickle.load(open('fit.pkl','rb'));gi={g:i for i,g in enumerate(G)};BN=RB['bones']
D=lambda s,t:np.frombuffer(base64.b64decode(s),t)
def adj_smooth(X,F,A,n,l=.5):
    from scipy.sparse import coo_matrix,diags
    e=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]);e=np.concatenate([e,e[:,::-1]]);M=coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(len(X),)*2).tocsr();M=diags(1/np.maximum(np.asarray(M.sum(1)).ravel(),1))@M
    for _ in range(n):A=A*(1-l)+(M@A)*l
    return A
def normals(X,F):
    n=np.cross(X[F[:,1]]-X[F[:,0]],X[F[:,2]]-X[F[:,0]]);N=np.zeros_like(X)
    for i in range(3):np.add.at(N,F[:,i],n)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
GROW=dict(chest=.75,delF=.8,delM=1.,delR=.8,bi=.75,brs=.3,tri=.7,lat=.5,trap=.35,quad=.55,glute=.4,calf=.45,ham=.35,fore=.12,abs=.45,obl=.15,rot=.3)
rec=next(o for o in out if o['n']=='right rectus abdominis')['X']
ys=np.linspace(rec[:,1].min(),rec[:,1].max(),14);edge=np.array([np.percentile(rec[np.abs(rec[:,1]-y)<3,2],96) for y in ys])
buf=dict(p=[],n=[],q=[],m=[],s=[],w=[]);I=[];parts=[];base=0
def topk(W):
    i=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,i,1);w=w/w.sum(1,keepdims=True);w8=np.round(w*255).astype(int);w8[:,0]+=255-w8.sum(1);return i.astype('u1'),w8.astype('u1')
def push(X,N,Q,m,S,W,F):
    global base
    buf['p'].append(np.round(X*100).astype('<i2'));buf['n'].append(np.round(N*127).astype('i1'));buf['q'].append(np.c_[np.round(Q[:,:2]*200).clip(-32000,32000),Q[:,2]*32000].astype('<i2'));buf['m'].append(m.astype('u1'));buf['s'].append(S);buf['w'].append(W);I.append(F+base);base+=len(X)
swap=np.array([BN.index(b[:-1]+'L') if b.endswith('R') and b[:-1]+'L' in BN else i for i,b in enumerate(BN)])
for o in out:
    X,F,Q,W,t,g=o['X'].copy(),o['F'],o['Q'].copy(),o['W'],o['t'],G[o['g']]
    if o['n']=='right external oblique':
        k=(X[:,2]<np.interp(X[:,1],ys,edge)-.3)&(X[:,0]>0)&(X[:,1]<ys[-1]+3);F=F[~k[F].any(1)]
    if g in('shn','sol','ten','bone') and ('foot' in str(o['n']) or X[:,1].min()<14):F=F[(X[:,1]>12.5)[F].all(1)]
    if g in('trap','nk'):F=F[(X[:,1]<155.5)[F].all(1)]
    # loose slivers: keep pieces with a real size
    import scipy.sparse.csgraph as cg,scipy.sparse as sp
    e=np.concatenate([F[:,:2],F[:,1:]]);nc,lab=cg.connected_components(sp.coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(len(X),)*2),directed=False)
    c=np.bincount(lab[F[:,0]],minlength=nc);F=F[c[lab[F[:,0]]]>max(6,.03*len(F))]
    u=np.unique(F);mp=np.zeros(len(X),int);mp[u]=range(len(u));X,Q,W,t=X[u],Q[u],W[u],t[u];F=mp[F]
    if g in GROW or g in('fore','shn','sol'):X=adj_smooth(X,F,X,1,.35)
    N=normals(X,F);a=GROW.get(g,0)
    if a:X=X+N*(a*np.sin(np.pi*np.clip(t,0,1))**.7)[:,None] if o['mode']!=1 or g in('chest','lat','trap') or g[:3]=='del' else X+N*a
    N=adj_smooth(X,F,normals(X,F),2,.5);N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
    # strands about 1.7 mm apart at the belly
    r=np.hypot(Q[:,0],Q[:,1]);ns=(2*np.pi*np.percentile(r,60) if o['mode']==0 else np.percentile(r,75))/.2
    lng=np.linalg.norm(X[t>.9].mean(0)-X[t<.1].mean(0)) if (t>.9).any() and (t<.1).any() and o['mode']<2 else 0
    line=[]
    if o['mode']<2 and lng>4 and g not in('ten',):
        for c in(.05,.28,.5,.72,.95):
            w=np.exp(-((t-c)/.06)**2);w/=w.sum();P=w@X;wb=w@W;i=np.argsort(-wb)[:4];line.append([[round(float(v),2) for v in P],[[int(j),round(float(wb[j]/wb[i].sum()),3)] for j in i if wb[j]>.02]])
    for s in((1,) if o['mid'] else (1,-1)):
        pid=len(parts);WW=W if s>0 else W[:,np.argsort(swap)] if 0 else W
        if s<0:
            WW=np.zeros_like(W)
            for j in range(W.shape[1]):WW[:,swap[j]]+=W[:,j]
        S,w8=topk(WW);Y=X*[1,1,s];NN=N*[1,1,s]
        push(Y,NN,Q,np.c_[np.full(len(X),pid),np.full(len(X),o['g']),np.full(len(X),o['mode']),np.random.RandomState(pid).randint(0,255,len(X))*0],S,w8,F[:,::s] if s<0 else F)
        parts.append(dict(g=G[o['g']],ns=round(float(ns)),len=round(float(lng),1),s=s,line=[[[p[0],p[1],p[2]*s],[[int(swap[j]) if s<0 else j,v] for j,v in ww]] for p,ww in line]))
# head, neck core, hands and shoes from the existing character, as a smooth dark mannequin
P=D(RB['p'],'<i2').reshape(-1,3)/100.;Nn=D(RB['q'],'i1').reshape(-1,3)/127.;F=D(RB['i'],'<u2').reshape(-1,3).astype(int);S=D(RB['s'],'u1').reshape(-1,4);W=D(RB['w'],'u1').reshape(-1,4)/255.
dom=np.array([BN[S[i,np.argmax(W[i])]] for i in range(len(P))]);wh=np.zeros((len(P),len(BN)));np.add.at(wh,(np.arange(len(P))[:,None],S),W)
hand=np.array([b[:4]=='hand' or b[0]=='f' and b[1].isdigit() for b in dom]);x=wh[:,[BN.index('head'),BN.index('neck')]].sum(1)
def proj(s):
    a,b=J['farm'+s],J['hand'+s];d=(b-a)/np.linalg.norm(b-a);return (P-b)@d
near=np.where(P[:,2]>0,proj('R'),proj('L'))
kh=(np.abs(P[:,2])>40)&(near>-3.2)
kn=(P[:,1]>146.5)&(np.abs(P[:,2])<9.5);kf=P[:,1]<15.5
P2=P.copy();nk=np.clip((157-P[:,1])/6,0,1)*kn;ax=np.array([-1.5,0,0]);P2[:,[0,2]]=P[:,[0,2]]*(1-.2*nk[:,None])+ax[[0,2]]*(.2*nk[:,None])
wst=np.clip((near+3.2)/3,0,1)*kh;
kk=kh|kn|kf;F2=F[kk[F].all(1)]
# weld duplicates so shading is smooth across texture seams
u,i,inv=np.unique(np.round(P2*50).astype(int),axis=0,return_index=True,return_inverse=True);F2=inv.reshape(-1)[F2];F2=F2[(F2[:,0]!=F2[:,1])&(F2[:,1]!=F2[:,2])&(F2[:,0]!=F2[:,2])];P2=P2[i];S2=S[i];W2=D(RB['w'],'u1').reshape(-1,4)[i];Nn=normals(P2,F2)
us=np.unique(F2);mp=np.zeros(len(P2),int);mp[us]=range(len(us));P2,S2,W2,Nn=P2[us],S2[us],W2[us],Nn[us];F2=mp[F2]
pid=len(parts);parts.append(dict(g='skin',ns=0,len=0,s=0,line=[]));push(P2,Nn,np.zeros((len(P2),3)),np.tile([pid,gi['skin'],2,0],(len(P2),1)),S2,W2,F2)
Id=np.concatenate(I).astype('<u4');nv=base;A={k:np.concatenate(v) for k,v in buf.items()}
idx=Id.astype('<u2') if nv<65536 else Id
blob=b'';lay={}
for k,a in(('p',np.c_[A['p'],np.zeros(nv,'<i2')].astype('<i2')),('q',np.c_[A['q'],np.zeros(nv,'<i2')].astype('<i2')),('n',np.c_[A['n'],np.zeros(nv,'i1')].astype('i1')),('m',A['m']),('s',A['s']),('w',A['w']),('i',idx)):
    lay[k]=[len(blob),a.size];b=a.tobytes();blob+=b+b'\0'*(-len(b)%4)
hd=json.dumps(dict(v=nv,groups=G,parts=parts,lay=lay,bones=BN,j=RB['j']),separators=(',',':')).encode();hd+=b' '*(-len(hd)%4)
import struct,gzip
f=struct.pack('<I',len(hd))+hd+blob;open('muscle.bin','wb').write(f);print('verts',nv,'tris',len(idx.reshape(-1))//3,'parts',len(parts),'bytes',len(f),'gz',len(gzip.compress(f)))
