import os
HERE=os.path.dirname(os.path.abspath(__file__));OUT=HERE+'/out/';os.makedirs(OUT+'reel',exist_ok=True)
exec(open(HERE+'/accounts.py').read().split("    A=ctx();")[0].replace('/t/a{len','/t/d{len')+'''
    from urllib.parse import urlparse,parse_qs
    setup=lambda g:g.evaluate("document.querySelector('[data-tab=setup]').click()")
    today=lambda g:g.evaluate("document.querySelector('[data-day=\\"'+new Date().getDay()+'\\"]').click()")
    li=lambda g:[x.replace('\\n',' ') for x in g.locator('.item').all_inner_texts()]
    def lifts(g):
        g.click('#start');g.click('[data-seg=l]');r=li(g);g.click('#nav [data-tab=home]');return r
    A=ctx();sign(A,'maya','correct horse 9');A.click('[data-acc=saved]');A.fill('#ph','178');A.fill('#pw','74');A.select_option('#px','2');A.click('[data-need=knee]');A.wait_for_timeout(300);A.evaluate("document.querySelector('[data-need]').scrollIntoView({block:'center'})");shot(A);A.click('[data-goal=ath]');A.click('[data-plan=save]');A.wait_for_timeout(1500);shot(A)
    print('normal',lifts(A));A.click('[data-feel=tired]');A.wait_for_timeout(300);shot(A);print('tired',lifts(A));
    A.click('#start');A.click('[data-seg=l]');A.click('[data-open="20"]');A.click('[data-tick="0"]');A.wait_for_timeout(1500);A.click('#nav [data-tab=home]') if A.locator('#nav').is_visible() else (A.click('#back'),A.click('#nav [data-tab=home]'));A.click('[data-feel=ill]');A.wait_for_timeout(200);print(A.inner_text('.feel').replace('\\n',' | '));A.click('[data-feel=good]');A.wait_for_timeout(300);print('good again',lifts(A)[:2])
    A.wait_for_timeout(1500);print('flag',A.evaluate("()=>{const a=JSON.parse(localStorage['afit-acct']);return Object.values(JSON.parse(localStorage['athletic-fit-v1:'+a.id]).ses).map(s=>Object.values(s.ex).map(x=>x.t))}"))
    setup(A);print(A.inner_text('.card:has([data-tab=plan])').replace('\\n',' | '),'| switcher gone:',A.locator('.who,[data-acc=up]').count()==0)
    B=ctx(320,568);B.click('[data-acc=in]');sign(B,'maya','correct horse 9');print('phone 2 synced',B.locator('[data-feel=good][aria-pressed=true]').count());shot(B)
    # band data
    C=ctx();sign(C,'ravi','another pass 1');C.click('[data-acc=saved]');C.fill('#ph','165');C.click('[data-goal=str]');C.select_option('#px','2');C.click('[data-plan=save]');C.wait_for_timeout(1000);print('ravi before',lifts(C)[:2]);url=[];C.route('https://accounts.google.com/**',lambda r:(url.append(r.request.url),r.fulfill(body='g')))
    setup(C);C.click('[data-acc=fit-on]');C.wait_for_timeout(1500);st=parse_qs(urlparse(url[-1]).query)['state'][0];C.goto(f'http://localhost:8123/?code=good&state={st}');C.wait_for_timeout(3000);C.click('#nav [data-tab=home]');C.wait_for_timeout(800);print(C.inner_text('.feel').replace('\\n',' | '));shot(C);print('ravi after bad night',lifts(C)[:2]);C.click('[data-feel=good]');print('overridden',lifts(C)[:2])
    setup(C);C.click('[data-acc=out]');C.wait_for_timeout(1500);print('sign out',C.inner_text('h1'))
    print('errors',er)
    o=Image.new('RGB',(390*len(shots),844),'gray')
    for i,f in enumerate(shots):o.paste(Image.open(f),(390*i,0))
    o.save(OUT+'d.png')
''')
