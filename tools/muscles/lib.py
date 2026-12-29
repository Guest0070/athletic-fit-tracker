import numpy as np,json,os,struct
D='bp/assets/BodyParts3D_data/'
N={}
for l in open(D+'parts_list_e.txt',errors='ignore'):
    p=l.rstrip('\n').split('\t')
    if len(p)>1:N[p[1]]=p[0]
def load(name):
    f=D+'stl/'+N.get(name,name)+'.stl';b=open(f,'rb').read();n=struct.unpack('<I',b[80:84])[0]
    a=np.frombuffer(b,dtype=np.dtype([('n','<f4',3),('v','<f4',(3,3)),('a','<u2')]),count=n,offset=84)['v'].reshape(-1,3).astype(float)
    k=np.round(a*50).astype(np.int64);u,i,inv=np.unique(k,axis=0,return_index=True,return_inverse=True);inv=inv.reshape(-1)
    F=inv.reshape(-1,3);F=F[(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,0]!=F[:,2])]
    return a[i],F
RB=json.load(open('rb.json'));J={k:np.array(v) for k,v in RB['j'].items()}
