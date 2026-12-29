import os
HERE=os.path.dirname(os.path.abspath(__file__));OUT=HERE+'/out/';os.makedirs(OUT+'reel',exist_ok=True)
import sys
exec(open(HERE+'/accounts.py').read().split("    A=ctx();")[0].replace("if g.locator('.site').count():","g.goto('http://localhost:8123/#intro');g.reload();g.wait_for_timeout(2500)\n        if 0:")+'''
    for nm,w,h in(('p',390,844),('l',1280,720)):
        g=ctx(w,h);g.wait_for_timeout(2500);print(g.evaluate("[ui?.tab]") if 0 else g.locator('.film').count(),g.evaluate('document.documentElement.scrollHeight'))
        P=[0,.05,.1,.17,.2,.26,.31,.36,.41,.455,.5,.56,.6,.645,.68,.7,.73,.78,.83,.862,.9,1]
        fs=[]
        for i,s in enumerate(P):
            g.evaluate(f"scrollTo(0,{s}*(document.documentElement.scrollHeight-innerHeight))");g.wait_for_timeout(1500 if nm=='p' else 1900);f=OUT+f'fl{nm}{i}.png';g.screenshot(path=f);fs.append(f)
        k=.62 if nm=='p' else .42;W,H=int(w*k),int(h*k);c=8 if nm=='p' else 4;o=Image.new('RGB',((W+6)*c,(H+6)*((len(fs)+c-1)//c)),'white')
        for i,f in enumerate(fs):o.paste(Image.open(f).resize((W,H)),((W+6)*(i%c),(H+6)*(i//c)))
        o.save(OUT+f'film_{nm}.png')
    print(er)
''')
