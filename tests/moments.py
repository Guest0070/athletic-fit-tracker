import os
HERE=os.path.dirname(os.path.abspath(__file__));OUT=HERE+'/out/';os.makedirs(OUT+'reel',exist_ok=True)
exec(open(HERE+'/accounts.py').read().split("    A=ctx();")[0]+'''
    ims=[]
    def S(g):f=OUT+f'z{len(ims)}.png';g.screenshot(path=f);ims.append(f)
    for w,h in((390,844),):
        g=ctx(w,h);g.click('[data-acc=guest]');g.wait_for_timeout(500)
        g.evaluate("()=>{const s=JSON.parse(localStorage['athletic-fit-v1']||JSON.stringify({set:{},ses:{},body:{}}));const d=new Date(Date.now()-6*864e5);const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+'-1';s.ses[k]={u:1,ex:{20:{k:'bench',s:[{w:40,r:8,d:true}]}}};localStorage['athletic-fit-v1']=JSON.stringify(s)}");g.reload();g.wait_for_timeout(2500)
        g.click('[data-day="1"]');g.click('#start');g.wait_for_timeout(200);S(g);g.wait_for_timeout(250);S(g);g.wait_for_timeout(700)
        g.click('[data-seg=l]');g.click('[data-open="20"]');g.fill('#w20-0','62.5');g.click('[data-tick="0"]');g.wait_for_timeout(500);S(g);g.wait_for_timeout(1900);S(g)
        for i in range(12):
            t=g.inner_text('#next')
            if 'Finish' in t:break
            if g.locator('[data-tick="0"][aria-pressed=false]').count() and i<5:g.click('[data-tick="0"]');g.wait_for_timeout(1900)
            g.click('#next');g.wait_for_timeout(250)
        print(t);g.click('#next');g.wait_for_timeout(1300);S(g);g.wait_for_timeout(2500);S(g);print(g.inner_text('.fin').replace('\\n',' | '));g.click('[data-film=home]');g.wait_for_timeout(1300);S(g)
        g.evaluate("document.querySelector('[data-tab=setup]').click()");g.click('[data-film=play]');g.wait_for_timeout(1500);S(g);g.click('[data-film=skip]');g.wait_for_timeout(1200);print('back on',g.locator('.word').get_attribute('aria-label'),g.evaluate('getComputedStyle(document.body).backgroundColor'))
    print(er);o=Image.new('RGB',(400*len(ims),844),'gray')
    for i,f in enumerate(ims):o.paste(Image.open(f),(400*i,0))
    o.save(OUT+'z.png')
''')
