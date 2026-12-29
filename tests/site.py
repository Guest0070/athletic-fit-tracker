import os
HERE=os.path.dirname(os.path.abspath(__file__));OUT=HERE+'/out/';os.makedirs(OUT,exist_ok=True)
# The landing page at three sizes, and the app on a laptop, light and dark. Pictures go to tests/out/s_*.png.
exec(open(HERE+'/accounts.py').read().split("    A=ctx();")[0].replace("if g.locator('.site').count():","if 0:")+'''
    bad=[]
    def S(g,name):
        g.screenshot(path=OUT+f's_{name}.png')
        if g.evaluate('document.documentElement.scrollWidth>innerWidth'):bad.append('sideways '+name)
    def to(g,sel,wait=1600):
        g.evaluate("s=>{const e=document.querySelector(s);scrollTo({top:e.getBoundingClientRect().top+scrollY-64,behavior:'instant'})}",sel);g.wait_for_timeout(wait)
    for tag,w,h,dark in(('p',390,844,False),('pd',390,844,True),('s',320,568,False),('d',1440,900,False),('dd',1440,900,True)):
        g=ctx(w,h,dark);g.wait_for_timeout(1500);S(g,tag+'0hero')
        g.evaluate("scrollTo({top:.6*innerHeight,behavior:'instant'})");g.wait_for_timeout(1500);S(g,tag+'1lift')
        for i,sec in enumerate(('#exercises','#plates','#plans','#muscles','.sa','.se')):
            to(g,sec);S(g,f'{tag}{i+2}{sec[1:]}')
        g.evaluate("scrollTo({top:1e6,behavior:'instant'})");g.wait_for_timeout(600);S(g,tag+'8foot')
        to(g,'#exercises',300);g.click('[data-sx="1"]');to(g,'#exercises');S(g,tag+'9bench')
        to(g,'#plates',300);g.fill('#skg','4');g.wait_for_timeout(1200);S(g,tag+'9kg');assert g.inner_text('#skgv').startswith('160')
        to(g,'#muscles',300);g.click('[data-sm="3"]');g.wait_for_timeout(1500);S(g,tag+'9back')
        to(g,'#plans',300);g.click('[data-sg="4"]');g.wait_for_timeout(300);assert '3' in g.inner_text('.days'),'days'
    # A second visit leads with Sign in.
    g.reload();g.wait_for_timeout(2500);print('returning: main button',g.inner_text('.nv .go'),'|',g.inner_text('.hbt .big >> nth=0'))
    g.click('.nv [data-acc=in]');g.wait_for_timeout(1500);S(g,'d_account');g.click('.ahd button');g.wait_for_timeout(500);print('back to landing',g.locator('.site').count())
    g.click('footer [data-film=play]');g.wait_for_timeout(1500);g.click('[data-film=skip]');g.wait_for_timeout(1200);print('skip intro ->',g.locator('.site').count())
    # Reduced motion: nothing pinned, controls still work.
    c=b.new_context(viewport={'width':390,'height':844},reduced_motion='reduce');r=c.new_page();r.on('pageerror',lambda e:er.append(str(e)));r.goto('http://localhost:8123/');r.wait_for_timeout(4000);S(r,'r0hero')
    print('reduced: pin',r.evaluate("getComputedStyle(document.querySelector('.pin')).position"),'extra scroll',r.evaluate("document.querySelector('.sh').offsetHeight-document.querySelector('.pin').offsetHeight"))
    to(r,'#plates',800);r.fill('#skg','0');r.wait_for_timeout(600);S(r,'r1plates')
    # No WebGL: the flat figure stands in.
    nb=p.chromium.launch(args=['--disable-webgl','--disable-3d-apis']);n=nb.new_page(viewport={'width':390,'height':844});n.on('pageerror',lambda e:er.append(str(e)));n.goto('http://localhost:8123/');n.wait_for_timeout(3000);S(n,'n0hero');to(n,'#muscles',800);S(n,'n1muscles')
    print('no webgl: d3',n.evaluate("document.body.classList.contains('d3')"),'figures',n.evaluate("[...document.querySelectorAll('.stg svg')].filter(s=>s.children.length).length"));nb.close()
    # The app on a laptop, and the set rows on small phones.
    for tag,w,h,dark in(('a',1440,900,False),('ad',1440,900,True),('a9',900,700,False),('m',390,844,False),('ms',320,568,False)):
        g=ctx(w,h,dark);g.evaluate("localStorage.setItem('afit-guest','1')");g.reload();g.wait_for_timeout(2500)
        g.evaluate("document.querySelector('[data-tab=plan]').click()");g.fill('#ph','170');g.click('[data-goal=ath]');g.wait_for_timeout(500);S(g,tag+'0plan');g.click('[data-plan=save]');g.wait_for_timeout(900)
        g.click('[data-day="1"]');g.wait_for_timeout(900);S(g,tag+'1home');g.click('#start');g.wait_for_timeout(1200)
        g.click('[data-seg=w]');g.wait_for_timeout(600);S(g,tag+'2warm')
        g.click('[data-seg=l]');g.wait_for_timeout(1200);S(g,tag+'3train')
        print(tag,'tabs cut off',g.evaluate("[...document.querySelectorAll('.seg button')].filter(b=>{const r=b.getBoundingClientRect();return r.right>innerWidth||r.left<0}).length"))
        g.click('[data-open="20"]');g.wait_for_timeout(1500);S(g,tag+'4ex')
        print(tag,'+/- width',g.evaluate("Math.min(...[...document.querySelectorAll('[data-step]')].map(b=>b.getBoundingClientRect().width))"),'field',g.evaluate("Math.min(...[...document.querySelectorAll('.num input')].map(b=>b.clientWidth))"))
        g.fill('#w20-0','62.5');g.click('[data-tick="0"]');g.wait_for_timeout(2200);S(g,tag+'5rest');print(tag,'rest box hidden with big figure on screen',g.evaluate("document.getElementById('rf').hidden"))
        g.evaluate("scrollTo(0,1e5)");g.wait_for_timeout(1200);S(g,tag+'5restlow')
        g.evaluate("document.getElementById('tstop').click()")
        for t in('progress','guide','setup'):
            g.evaluate(f"document.querySelector('[data-tab={t}]').click()");g.wait_for_timeout(900);S(g,tag+'6'+t)
    print('bad',bad,'errors',er)
''')
