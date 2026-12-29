"""Finds which triangles of muscle.gz can ever be seen, over every movement and angle, and drops the rest.
Run with the site served on port 8123, after gzip. Rewrites ../../muscle.gz."""
import os,re,json,gzip,struct,base64,sys
import numpy as np
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=HERE+'/../../'
look=open(ROOT+'tests/look.py').read();e=look.index('with sync_playwright')
ns={'__file__':ROOT+'tests/look.py','__name__':'x'};exec(look[:e],ns)
src=open(ROOT+'fig3d.js').read()
hook='''window.SEE=(id,e,p)=>{const S=500;if(!SEE.m){const g=geo.toNonIndexed(),n=g.attributes.position.count,c=new Uint8Array(n*3);for(let i=0;i<n;i++){const t=(i/3|0)+1;c[i*3]=t&255;c[i*3+1]=t>>8&255;c[i*3+2]=t>>16}g.setAttribute('color',new T.BufferAttribute(c,3,true));const m=new T.SkinnedMesh(g,new T.MeshBasicMaterial({vertexColors:true,skinning:true}));m.frustumCulled=false;m.bind(body.skeleton,new T.Matrix4());SEE.m=m;SEE.s=new T.Scene();SEE.s.add(m);SEE.r=new T.WebGLRenderTarget(S,S);SEE.hit=new Uint32Array(n/3+1);SEE.b=new Uint8Array(S*S*4);SEE.c=new T.PerspectiveCamera(24,1,10,2000)}
if(id==='map')use('map',{p:'map',m:'',l:'',g:''});else use(id,e);apply(p,p*.8);scene.updateMatrixWorld(true);const o=bone.sp1.p,tm=ren.toneMapping;ren.toneMapping=T.NoToneMapping;for(const el of[-.25,.2,.8])for(let a=0;a<8;a++){const z=a/8*6.2832+el,c=SEE.c;c.position.set(o.x+Math.cos(el)*Math.sin(z)*430,o.y+Math.sin(el)*430,Math.cos(el)*Math.cos(z)*430);c.lookAt(o.x,o.y-10,0);ren.setRenderTarget(SEE.r);ren.setClearColor(0,1);ren.clear();ren.render(SEE.s,c);ren.readRenderTargetPixels(SEE.r,0,0,S,S,SEE.b);const b=SEE.b;for(let i=0;i<b.length;i+=4){const t=b[i]|b[i+1]<<8|b[i+2]<<16;if(t<SEE.hit.length)SEE.hit[t]++}}ren.setRenderTarget(null);ren.setClearColor(0,0);ren.toneMapping=tm};
'''
src=src.replace('window.Fig3D={',hook+'window.Fig3D={',1)
raw=gzip.open(ROOT+'muscle.gz').read();n=struct.unpack('<I',raw[:4])[0];h=json.loads(raw[4:4+n]);o=4+n;L=h['lay'];nv=h['v']
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']);g=b.new_page();g.set_default_timeout(0)
    g.on('pageerror',lambda e:print(e));g.on('console',lambda m:print(m.text[:300]) if m.type=='error' else None)
    S=ns['SITE'];g.route(S+'__look.html',lambda r:r.fulfill(content_type='text/html',body=ns['PAGE'].replace('/*moves*/',ns['MOVES'])));g.route('**/fig3d.js*',lambda r:r.fulfill(content_type='text/javascript',body=src))
    g.goto(S+'__look.html');assert g.evaluate('go()')
    ids=g.evaluate("(()=>{const s=new Set();return Object.keys(EX).filter(k=>!s.has(EX[k].p)&&s.add(EX[k].p))})()")
    g.evaluate("SEE('map',null,0)")
    for i,k in enumerate(ids):
        for q in(0,.35,.7,1):g.evaluate(f"SEE('{k}',EX['{k}'],{q})")
    hit=np.array(g.evaluate('Array.from(SEE.hit)'))[1:]
dt={2:'<u2',4:'<u4'}[2 if nv<65536 else 4];F=np.frombuffer(raw,dt,L['i'][1],o+L['i'][0]).reshape(-1,3)
seen=hit>150;v=np.zeros(nv,bool);v[F[seen].ravel()]=1;keep=v[F].all(1)   # plus the triangles between them
print('triangles',len(F),'seen',int(seen.sum()),'kept',int(keep.sum()))
F=F[keep];u=np.unique(F);mp=np.zeros(nv,int);mp[u]=range(len(u));F=mp[F];nv2=len(u)
def lin(k,t,c):return np.frombuffer(raw,t,L[k][1],o+L[k][0]).reshape(-1,c)[u]
blob=b'';lay={}
for k,a in(('p',lin('p','<i2',4)),('q',lin('q','<i2',4)),('n',lin('n','i1',4)),('m',lin('m','u1',4)),('s',lin('s','u1',4)),('w',lin('w','u1',4)),('i',F.astype('<u2' if nv2<65536 else '<u4'))):
    x=a.tobytes();lay[k]=[len(blob),int(a.size)];blob+=x+b'\0'*(-len(x)%4)
h['v']=nv2;h['lay']=lay;hd=json.dumps(h,separators=(',',':')).encode();hd+=b' '*(-len(hd)%4)
open(ROOT+'muscle.gz','wb').write(gzip.compress(struct.pack('<I',len(hd))+hd+blob,9));print('vertices',nv2,'bytes',os.path.getsize(ROOT+'muscle.gz'))
