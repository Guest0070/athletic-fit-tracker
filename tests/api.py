import os
HERE=os.path.dirname(os.path.abspath(__file__));OUT=HERE+'/out/';os.makedirs(OUT+'reel',exist_ok=True)
import urllib.request as U,json
def c(m,p,b=None,t=None,o='http://localhost:8123',ip='1.1.1.1'):
    h={'x-ip':ip}
    if o:h['Origin']=o
    if t:h['Authorization']='Bearer '+t
    r=U.Request('http://localhost:8124'+p,json.dumps(b).encode() if b is not None else None,h,method=m)
    try:x=U.urlopen(r);return x.status,json.loads(x.read() or '{}')
    except U.HTTPError as e:
        z=e.read();return e.code,json.loads(z) if z else {}
K,L='a'*64,'b'*64
def ok(n,x):print('ok ' if x else 'FAIL',n)
s,a=c('POST','/signup',{'name':'asha','key':K});ok('signup',s==200)
s,b=c('POST','/signup',{'name':'ravi','key':L});ok('second',s==200)
ok('dup',c('POST','/signup',{'name':'asha','key':L})[0]==409)
ok('bad name',c('POST','/signup',{'name':'<b>','key':L})[0]==400);ok('name type',c('POST','/signup',{'name':['asha'],'key':L})[0] in(400,409))
D={'u':5,'ex':{}};ok('put',c('PUT','/data',{'id':'s-2026-12-29-1','doc':D},a['token'])[0]==200)
c('PUT','/data',{'id':'s-2026-12-29-1','doc':{'u':3,'ex':{'old':1}}},a['token'])
ok('newer wins',c('GET','/data',t=a['token'])[1]['docs']=={'s-2026-12-29-1':D})
ok('isolated',c('GET','/data',t=b['token'])[1]['docs']=={})
ok('no token',c('GET','/data')[0]==401);ok('bad token',c('GET','/data',t='0'*64)[0]==401)
ok('bad id',c('PUT','/data',{'id':'../x','doc':D},a['token'])[0]==400);ok('huge',c('PUT','/data',{'id':'set','doc':{'u':1,'x':'y'*30000}},a['token'])[0]==413)
ok('other site',c('GET','/data',t=a['token'],o='https://evil.example')[0]==403);ok('no origin',c('GET','/data',t=a['token'],o=None)[0]==403)
ok('login',c('POST','/login',{'name':'asha','key':K})[0]==200);ok('wrong',c('POST','/login',{'name':'asha','key':L})[0]==401);ok('unknown same',c('POST','/login',{'name':'nobody','key':L})[1]==c('POST','/login',{'name':'asha','key':L})[1])
ok('reset wrong',c('POST','/reset',{'name':'asha','key':L,'code':'A'*20})[0]==401)
s,r=c('POST','/reset',{'name':'asha','key':L,'code':a['code']});ok('reset',s==200 and r['code']!=a['code'])
ok('old sessions dead',c('GET','/data',t=a['token'])[0]==401);ok('code single use',c('POST','/reset',{'name':'asha','key':K,'code':a['code']})[0]==401);ok('old pw dead',c('POST','/login',{'name':'asha','key':K})[0]==401);ok('data kept',len(c('GET','/data',t=r['token'])[1]['docs'])==1)
x=[c('POST','/login',{'name':'ravi','key':K},ip='2.2.2.2')[0] for _ in range(12)];ok('locks after 10 '+str(x),x[:10]==[401]*10 and x[10:]==[429]*2)
ok('others unaffected',c('POST','/login',{'name':'ravi','key':L},ip='3.3.3.3')[0]==200)
ok('delete wrong',c('POST','/delete',{'key':K},r['token'])[0]==403);ok('delete',c('POST','/delete',{'key':L},r['token'])[0]==200);ok('gone',c('GET','/data',t=r['token'])[0]==401)
ok('logout',c('POST','/logout',{},b['token'])[0]==200 and c('GET','/data',t=b['token'])[0]==401)
d=json.loads(U.urlopen('http://localhost:8124/_dump').read());ok('nothing raw stored',not any(z in json.dumps(d) for z in(K,L,a['code'],b['token'],'1.1.1.1')));ok('no orphan docs',d[2]==[])
