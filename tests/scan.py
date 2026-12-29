import os
HERE=os.path.dirname(os.path.abspath(__file__));OUT=HERE+'/out/';os.makedirs(OUT+'reel',exist_ok=True)
exec(open(HERE+'/accounts.py').read().split("    A=ctx();")[0].replace('/t/a{len','/t/f{len')+'''
    pb=lambda g:g.inner_text('#pb').replace('\\n',' | ')[:330]
    S=lambda g:g.evaluate("()=>{const a=JSON.parse(localStorage['afit-acct']);const s=JSON.parse(localStorage['athletic-fit-v1:'+a.id]);return [s.set.h,s.set.bw,s.set.scan,s.body]}")
    A=ctx();sign(A,'maya','correct horse 9');A.click('[data-acc=saved]');A.click('summary');A.fill('#pw','80');A.fill('[data-scan=bmi]','25.4');A.wait_for_timeout(200);print('no height:',pb(A))
    A.fill('[data-scan=bf]','14,5');A.wait_for_timeout(100);print('no sex:',pb(A)[-250:]);A.select_option('#ps','1');A.wait_for_timeout(200);print('male 14.5%:',pb(A));A.evaluate("scrollTo(0,230)");shot(A)
    A.fill('[data-scan=bf]','29');A.wait_for_timeout(200);print('29%:',pb(A),'|',A.locator('.goal:has(em) b').inner_text());A.fill('#ph','165');A.wait_for_timeout(100);print('mismatch:',pb(A)[150:]);A.fill('#ph','')
    A.fill('[data-scan=mm]','600');A.click('[data-goal=ath]');A.click('[data-plan=save]');print('bad value:',A.inner_text('#pn'));A.fill('[data-scan=mm]','35.2');A.click('[data-plan=save]');A.wait_for_timeout(2000);print('saved',S(A))
    A.click('#nav [data-tab=progress]');A.wait_for_timeout(500);A.evaluate("document.getElementById('bcm').scrollIntoView({block:'start'})");shot(A);A.fill('#bkg','78');A.fill('#b-bmi','');A.fill('#b-bf','24');A.click('#bsave');A.wait_for_timeout(1500);print('later weigh-in',S(A)[1:3],A.inner_text('#bn'));A.evaluate("document.getElementById('bsave').scrollIntoView({block:'start'})");shot(A)
    A.evaluate("document.querySelector('[data-tab=setup]').click()");print(A.inner_text('.card:has([data-tab=plan])').replace('\\n',' | '))
    B=ctx(320,568);B.click('[data-acc=in]');sign(B,'maya','correct horse 9');print('phone 2',S(B)[2]);B.evaluate("document.querySelector('[data-tab=setup]').click()");B.click('[data-tab=plan]');B.evaluate("document.getElementById('sd').scrollIntoView()");shot(B);B.select_option('#pa','0');print('under 18 hides it',B.locator('#sd').is_visible())
    print('errors',er)
    o=Image.new('RGB',(390*len(shots),844),'gray')
    for i,f in enumerate(shots):o.paste(Image.open(f),(390*i,0))
    o.save(OUT+'f.png')
''')
