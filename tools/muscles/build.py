from lib import *
import fast_simplification as fs
from scipy.spatial import cKDTree
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
nz=lambda v:v/np.linalg.norm(v)
def C(V):return np.c_[-V[:,1],V[:,2],-V[:,0]]/10
def get(n):V,F=load(n);return C(V),F
# --- BodyParts3D joints
fem=get('right femur')[0];hum=get('right humerus')[0];tib=get('right tibia')[0];rad=get('right radius')[0];uln=get('right ulna')[0];tal=get('right talus')[0];cla=get('right clavicle')[0]
top=lambda V,d:V[V[:,1]>V[:,1].max()-d]
low=lambda V,d:V[V[:,1]<V[:,1].min()+d]
h=top(fem,4.5);hip=h[h[:,2]<np.percentile(h[:,2],35)].mean(0)
kn=(low(fem,3).mean(0)+top(tib,1.5).mean(0))/2;an=top(tal,1.5).mean(0)
h=top(hum,3.6);sho=h[h[:,2]<np.percentile(h[:,2],60)].mean(0);el=low(hum,2.2).mean(0)
wr=(low(rad,1.).mean(0)*.6+low(uln,1.).mean(0)*.4);m2=low(get('right second metacarpal bone')[0],1).mean(0);m5=low(get('right fifth metacarpal bone')[0],1).mean(0);m3=low(get('right third metacarpal bone')[0],1).mean(0)
atl=get('atlas')[0].mean(0)
print('hip',hip,'kn',kn,'an',an,'sho',sho,'el',el,'wr',wr,'atl',atl)
R=lambda n:J[n]
def frame(d,s):d=nz(d);s=nz(s-d*(s@d));return np.c_[d,s,np.cross(d,s)]
# epicondyle line for the elbow, knuckle line for the hand
e=low(hum,2.2);e0=e[np.argmin(e[:,2])];e1=e[np.argmax(e[:,2])];
u=R('farmR')-R('armR');f=R('handR')-R('farmR');hx=np.cross(u,f);hx=nz(hx)
el_bp=nz(np.cross(el-sho,wr-el));
print('elbow axis bp',el_bp,'epicond',nz(e1-e0),'rb',hx)
g=nz(R('f51R')-R('f21R'));gb=nz(m5-m2)
def seg(a,b,A,B_,s0,s1,k):
    F0=frame(b-a,s0);F1=frame(B_-A,s1);L=np.linalg.norm(B_-A)/np.linalg.norm(b-a);S=np.diag([L,k,k]);M=F1@S@F0.T
    return lambda p:A+(p-a)@M.T
ep=nz(e1-e0)
if ep@hx<0:pass
K=dict(arm=1.13,farm=1.1,thigh=1.12,shin=1.12)
# trunk: taller hips, broader shoulders
def trunk(p):
    y=p[:,1];t=(y-hip[1])/(atl[1]-hip[1]);Y=93.52+t*(158.7-93.52)
    ts=(sho[1]-hip[1])/(atl[1]-hip[1])
    sz=np.interp(t,[-.2,0,.3,ts*.8,ts,1,1.2],[1.04,1.1,1.06,1.2,1.24,1.05,1]);sx=np.interp(t,[-.2,0,.3,ts*.8,ts,1],[1.05,1.05,1.03,1.14,1.14,1.05])
    xc=np.interp(t,[0,ts,1],[hip[0],sho[0],atl[0]]);Xc=np.interp(t,[0,ts,1],[-.5,-2.5,-.2])
    return np.c_[Xc+(p[:,0]-xc)*sx,Y,p[:,2]*sz]
off=R('armR')-trunk(sho[None])[0];print('shoulder offset',off)
T=dict(trunk=trunk,clav=lambda p:trunk(p)+off*ss(3,sho[2],p[:,2])[:,None],
 arm=seg(sho,el,R('armR'),R('farmR'),ep,hx,K['arm']),farm=seg(el,wr,R('farmR'),R('handR'),ep,hx,K['farm']),tw=seg(el,wr,R('farmR'),R('handR'),ep*.0+gb,g,K['farm']),hand=seg(wr,m3,R('handR'),R('f31R'),gb,g,1.05),
 thigh=seg(hip,kn,R('thighR'),R('shinR'),np.array([1.,0,0]),np.array([1.,0,0]),K['thigh']),shin=seg(kn,an,R('shinR'),R('footR'),np.array([1.,0,0]),np.array([1.,0,0]),K['shin']),foot=lambda p:T['shin'](p))
RN={'clav':'clavR','arm':'armR','farm':'farmR','tw':'twR','hand':'handR','thigh':'thighR','shin':'shinR','foot':'footR'}
BN=RB['bones']
def trunkW(y):   # weights on the spine by fitted height
    n=['pelvis','sp1','spm','sp2','neck','head'];c=[96,106,119,137,151,158];W=np.zeros((len(y),6))
    x=np.interp(y,c,range(6));i=np.floor(x).astype(int).clip(0,4);f=ss(0,1,x-i);W[np.arange(len(y)),i]=1-f;W[np.arange(len(y)),i+1]=f;return n,W
P=lambda *a:a
arm_=[('clav',0),('arm',.16),('arm',.86),('farm',.97)];tri_=[('arm',0),('arm',.86),('farm',.97)]
fo=[('arm',0),('farm',.14),('farm',.5),('tw',.78),('hand',1)]
qu=[('trunk',0),('thigh',.16),('thigh',.84),('shin',.97)];vq=[('thigh',0),('thigh',.84),('shin',.97)]
ha=[('trunk',0),('thigh',.14),('thigh',.85),('shin',.96)];ga=[('thigh',0),('shin',.16),('shin',1)];sh_=[('shin',0)]
pe=[('trunk',0),('trunk',.42),('clav',.72),('arm',.98)];dl=[('clav',0),('clav',.12),('arm',.7)]
# name, group, kind, ends(origin->insertion bone or direction), weights, triangles
M=[]
def m(n,g,k,w,t,**o):M.append(dict(n=n,g=g,k=k,w=w,t=t,**o))
for q,t in(('clavicular part of right pectoralis major',700),('sternocostal part of right pectoralis major',1300),('abdominal part of right pectoralis major',500)):m(q,'chest','F',pe,t,piv='arm')
m('clavicular part of right deltoid','delF','F',dl,650,piv='arm');m('acromial part of right deltoid','delM','F',dl,700,piv='arm');m('spinal part of right deltoid','delR','F',dl,650,piv='arm')
m('descending part of right trapezius','trap','F',[('trunk',0),('trunk',.3),('clav',.95)],700,piv='sh');m('transverse part of right trapezius','trap','F',[('trunk',0),('trunk',.3),('clav',.95)],600,piv='sh');m('ascending part of right trapezius','trap','F',[('trunk',0),('trunk',.45),('clav',.95)],700,piv='sh')
m('right latissimus dorsi','lat','F',[('trunk',0),('trunk',.55),('clav',.75),('arm',.98)],1800,piv='arm')
m('right rhomboid major','trap','S',[('trunk',0),('clav',1)],250);m('right infraspinatus muscle','rot','F',[('clav',0),('clav',.6),('arm',1)],450,piv='sh');m('right teres major','lat','S',[('clav',0),('clav',.5),('arm',1)],350);m('right teres minor','rot','S',[('clav',0),('clav',.5),('arm',1)],250);m('right supraspinatus','rot','S',[('clav',0),('arm',1)],200)
m('right serratus anterior','ser','S',[('trunk',0),('trunk',1)],1500);m('right external oblique','obl','X',[('trunk',0)],1700,dir=(-.35,-1,-.45));m('right rectus abdominis','abs','X',[('trunk',0)],1500,dir=(0,-1,0))
m('right longissimus thoracis','ere','X',[('trunk',0)],600,dir=(0,1,0));m('right iliocostalis lumborum','ere','X',[('trunk',0)],600,dir=(0,1,0));m('right spinalis thoracis','ere','X',[('trunk',0)],250,dir=(0,1,0));m('right quadratus lumborum','no','X',[('trunk',0)],150,dir=(0,1,0))
m('right sternocleidomastoid','nk','S',[('trunk',0)],350);m('right levator scapulae','nk','S',[('trunk',0)],200);m('right splenius capitis','nk','S',[('trunk',0)],250);m('right scalenus medius','nk','S',[('trunk',0)],150);m('right sternohyoid','nk','S',[('trunk',0)],150);m('right semispinalis capitis','nk','S',[('trunk',0)],200)
m('long head of right biceps brachii','bi','S',arm_,650);m('short head of right biceps brachii','bi','S',arm_,600);m('right brachialis','brs','S',tri_,450);m('right coracobrachialis','no','S',[('clav',0),('arm',.5)],150)
m('long head of right triceps brachii','tri','S',arm_,650);m('lateral head of right triceps brachii','tri','S',tri_,550);m('medial head of right triceps brachii','tri','S',tri_,450)
for q,t in(('right brachioradialis',500),('right extensor carpi radialis longus',350),('right extensor carpi radialis brevis',300),('right extensor digitorum',450),('right extensor digiti minimi',150),('BP45',300),('right flexor carpi radialis',300),('right palmaris longus',250),('FMA38617',300),('FMA38619',150),('FMA38638',450),('right flexor digitorum profundus',300),('FMA38560',250),('right abductor pollicis longus',150),('right extensor pollicis brevis',100),('right extensor pollicis longus',100),('right flexor pollicis longus',150),('right anconeus',120),('right supinator',120)):m(q,'fore','S',fo,t,cut=1)
m('right gluteus maximus','glute','S',[('trunk',0),('trunk',.35),('thigh',.95)],1200);m('right gluteus medius','gmed','F',[('trunk',0),('trunk',.45),('thigh',.95)],650,piv='tro');m('right tensor fasciae latae','gmed','S',[('trunk',0),('thigh',.9)],300);m('right iliotibial tract','ten','S',[('trunk',0),('thigh',.18),('thigh',.88),('shin',.98)],700)
m('right rectus femoris','quad','S',qu,900);m('right vastus lateralis','quad','S',vq,1100);m('right vastus medialis','quad','S',vq,900);m('right vastus intermedius','quad','S',vq,300)
m('right sartorius','sar','S',qu,500);m('right gracilis','add','S',ha,400);m('right adductor longus','add','S',[('trunk',0),('thigh',.45)],450);m('right adductor magnus','add','S',[('trunk',0),('thigh',.35)],600);m('right adductor brevis','add','S',[('trunk',0),('thigh',.45)],200);m('right pectineus','add','S',[('trunk',0),('thigh',.7)],250);m('right iliacus','no','S',[('trunk',0),('trunk',.5),('thigh',1)],300);m('right psoas major','no','S',[('trunk',0),('trunk',.7),('thigh',1)],200)
m('long head of right biceps femoris','ham','S',ha,800);m('short head of right biceps femoris','ham','S',vq,300);m('right semitendinosus','ham','S',ha,700);m('right semimembranosus','ham','S',ha,700)
m('medial head of right gastrocnemius','calf','S',ga,750);m('lateral head of right gastrocnemius','calf','S',ga,700);m('right soleus','sol','S',sh_,700);m('right calcaneal tendon','ten','S',[('shin',0)],250)
for q,t in(('right tibialis anterior',500),('right extensor digitorum longus',350),('right fibularis longus',400),('right fibularis brevis',200),('right extensor hallucis longus',150),('right tibialis posterior',200),('right flexor digitorum longus',250),('right flexor hallucis longus',250),('right popliteus',100)):m(q,'shn','S',sh_,t,foot=1)
for q,w,t in(('right clavicle',[('clav',0)],200),('right scapula',[('clav',0)],500),('manubrium',[('trunk',0)],150),('body of sternum',[('trunk',0)],200),('linea alba',[('trunk',0)],120),('right hip bone',[('trunk',0)],500),('sacrum',[('trunk',0)],300),('right tibia',[('shin',0)],350),('right fibula',[('shin',0)],120),('right femur',[('thigh',0)],250),('right patella',[('thigh',0),('shin',.0001)],160),('right humerus',[('arm',0)],200),('right ulna',[('farm',0)],180),('right radius',[('farm',0),('tw',1)],150)):m(q,'bone' if q!='linea alba' else 'ten','B',w,t,mid=q in('manubrium','body of sternum','linea alba','sacrum'))
for i,nm in enumerate(['first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth']):
    if f'right {nm} rib' in N:m(f'right {nm} rib','bone','B',[('trunk',0)],130)
m('external intercostal muscle','rib','B',[('trunk',0)],1600,mid=1)
G=['none','chest','delF','delM','delR','trap','lat','rot','ser','obl','abs','ere','nk','bi','brs','tri','fore','glute','gmed','quad','sar','add','ham','calf','sol','shn','ten','bone','rib','skin'];gi={g:i for i,g in enumerate(G)};gi['no']=0
TS=.6;out=[];info=[]
for q in M:
    V,F=get(q['n'])
    V,F=fs.simplify(V.astype(np.float32),F.astype(np.int32),target_count=min(len(F)-1,max(int(q["t"]*TS),60)),agg=7.5) if len(F)>q['t']*TS else (V,F);V=np.asarray(V,float)
    # drop crumbs
    if q.get('cut'):   # forearm tendons stop at the wrist
        d=nz(wr-el);k=(V-wr)@d<1.2;F=F[k[F].all(1)]
    if q.get('foot'):
        k=V[:,1]>an[1]+.8;F=F[k[F].all(1)]
    if q['n']=='right humerus':k=((V-el)@nz(el-sho)>-9)|1>0
    use=np.unique(F);mp=-np.ones(len(V),int);mp[use]=range(len(use));V=V[use];F=mp[F]
    k=q['k'];c=V.mean(0);U,S,Vt=np.linalg.svd(V-c,full_matrices=False);ax=Vt[0]
    if k=='S':
        # proximal end first: nearer the trunk for limbs, by height
        a,b=(V-c)@ax,None
        A=V[a<np.percentile(a,5)].mean(0);B_=V[a>np.percentile(a,95)].mean(0)
        arm=q['w'][0][0] in('arm','clav') or q['w'][-1][0]in('clav','arm','farm','hand')
        flip=(np.linalg.norm(A-sho)>np.linalg.norm(B_-sho)) if q['w'][-1][0] in('farm','hand') else (A[1]<B_[1]) if q['w'][-1][0] in('thigh','shin','foot') else (A[2]>B_[2]) if q['w'][-1][0] in('clav','arm') else (A[1]<B_[1])
        if flip:ax=-ax
        a=(V-c)@ax;a0,a1=np.percentile(a,1),np.percentile(a,99);n=9;t=np.clip((a-a0)/(a1-a0),0,1)
        cen=np.array([np.average(V,axis=0,weights=np.exp(-((t-i/(n-1))*n*1.2)**2)+1e-9) for i in range(n)])
        for _ in range(2):cen[1:-1]=(cen[:-2]+2*cen[1:-1]+cen[2:])/4
        i=np.clip((t*(n-1)).astype(int),0,n-2);fr=(t*(n-1)-i)[:,None];cp=cen[i]*(1-fr)+cen[i+1]*fr
        d=V-cp;e1=Vt[1];e2=np.cross(ax,e1);Q=np.c_[d@e1,d@e2,t]
        mode=0
    elif k=='F':
        pv={'arm':sho+(el-sho)*.36,'sh':sho+np.array([-1.5,1.,.5]),'tro':top(fem,4.5)[np.argsort(-top(fem,4.5)[:,2])[:40]].mean(0)}[q['piv']]
        dd=np.linalg.norm(V-pv,axis=1);ins=V[dd<np.percentile(dd,6)].mean(0);d0=nz(ins-c);pv=ins+d0*2.2
        r=V-pv;e1=nz(c-pv);nrm=Vt[2];nrm=nz(nrm-e1*(nrm@e1));e2=np.cross(nrm,e1);dst=np.linalg.norm(r,axis=1);t=1-np.clip((dst-2.)/(np.percentile(dst,98)-2.),0,1)
        Q=np.c_[r@e1,r@e2,t];mode=1
    elif k=='X':
        d=nz(np.array(q['dir'],float));a=V@d;t=np.clip((a-np.percentile(a,1))/(np.percentile(a,99)-np.percentile(a,1)),0,1);e1=nz(np.cross(d,[1,0,.0] if q['n']!='right external oblique' else [.3,0,1]))
        Q=np.c_[np.full(len(V),60.),(V-c)@e1,t];mode=1
    else:
        t=np.zeros(len(V));Q=np.c_[np.ones(len(V)),np.zeros(len(V)),t];mode=2
        if q['n']=='right radius':t=np.clip((el[1]-V[:,1])/(el[1]-wr[1]),0,1)
    # weights along the fibre
    w=q['w'];names=[a for a,_ in w];us=np.array([b for _,b in w]);pw={}
    if len(w)==1:pw[names[0]]=np.ones(len(V))
    elif q['n']=='right patella':pw={'thigh':np.full(len(V),.5),'shin':np.full(len(V),.5)}
    else:
        x=np.interp(t,us,range(len(us)));i=np.minimum(x.astype(int),len(us)-2);f=ss(0,1,x-i)
        for j,nm in enumerate(names):pw[nm]=pw.get(nm,0)+np.where(i==j,1-f,0)+np.where(i+1==j,f,0)
    if q.get('cut'):   # forearm: joints decide, not the muscle's own length
        d=nz(wr-el);z=((V-el)@d)/np.linalg.norm(wr-el);a_=1-ss(-.1,.05,z);h_=ss(.9,1.02,z);tw_=ss(.35,.8,z)*(1-h_);pw={'arm':a_,'farm':(1-a_)*(1-tw_-h_),'tw':tw_,'hand':h_}
    if q['w'][-1][0]=='farm':   # biceps, triceps: cross the elbow over a few centimetres
        d=nz(el-sho);z=(V-el)@d;f_=ss(-2.2,2.4,z);c_=pw.get('clav',0)*(1-f_);pw={'clav':c_,'arm':1-f_-c_,'farm':f_}
        if np.isscalar(c_) or q['w'][0][0]!='clav':pw={'arm':1-f_,'farm':f_}
    if q['w'][-1][0]=='shin' and q['w'][0][0]!='shin' and q['g']!='bone':   # thigh muscles across the knee
        z=(V-kn)@nz(an-kn);f_=ss(-3.,3.,z);tr=pw.get('trunk',np.zeros(len(V)));tr=tr*(1-f_);pw={'trunk':tr,'thigh':1-f_-tr,'shin':f_}
    X=sum(T[a](V)*b[:,None] for a,b in pw.items())
    W=np.zeros((len(V),len(BN)))
    for a,b in pw.items():
        if a=='trunk':
            tn,tw=trunkW(T['trunk'](V)[:,1])
            for j,nm in enumerate(tn):W[:,BN.index(nm)]+=tw[:,j]*b
        else:W[:,BN.index(RN[a])]+=b
    out.append(dict(X=X,F=F,Q=Q,W=W,g=gi[q['g']],mode=mode,mid=q.get('mid',0),t=t,n=q['n']))
import pickle;pickle.dump((out,G),open('fit.pkl','wb'))
print(len(out),'parts',sum(len(o['F']) for o in out)*2,'tris',sum(len(o['X']) for o in out)*2,'verts')
