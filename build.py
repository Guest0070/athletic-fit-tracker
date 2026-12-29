"""Builds index.html from src/. Run: python3 build.py   (--test also writes _test.html for tests/plans.py)"""
import glob, os, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
read = lambda f: open(f, encoding='utf-8', newline='').read()
js = ''.join(read(f) for f in sorted(glob.glob('src/js/*.js')))
page = read('src/page.html').replace('/*{{css}}*/', read('src/app.css')).replace('/*{{js}}*/', js)
open('index.html', 'w', encoding='utf-8', newline='').write(page)
if '--test' in sys.argv:
    end = 'fitReturn();\n}'
    assert page.count(end) == 1
    hook = 'window.__t={EX,svg,slots,GOALS,applyPlan,bmi,band,goal,readH,suggest,keyOf,S:()=>S,advise,week,lifts,tired,cur,rawBand,liftBw};'
    open('_test.html', 'w', encoding='utf-8', newline='').write(page.replace(end, 'fitReturn();' + hook + '\n}'))
print('built index.html')
