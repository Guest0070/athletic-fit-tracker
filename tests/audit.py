import os
HERE=os.path.dirname(os.path.abspath(__file__));OUT=HERE+'/out/';os.makedirs(OUT+'reel',exist_ok=True)
src=open(HERE+'/accounts.py').read().split("    A=ctx();")[0]
AUD=r'''()=>{const out=[],P=(k,e,x)=>out.push(k+' | '+(e.id?'#'+e.id:e.tagName.toLowerCase()+'.'+(e.getAttribute('class')||''))+' | '+(e.innerText||e.getAttribute('aria-label')||'').trim().replace(/\s+/g,' ').slice(0,40)+' | '+x);
const cv=document.createElement('canvas').getContext('2d',{willReadFrequently:true});const rgb=c=>{cv.clearRect(0,0,1,1);cv.fillStyle='#000';cv.fillStyle=c;cv.fillRect(0,0,1,1);return [...cv.getImageData(0,0,1,1).data]};
const L=c=>{const f=c.slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*f[0]+.7152*f[1]+.0722*f[2]};
const vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>1&&r.height>1&&s.visibility!='hidden'&&e.checkVisibility({opacityProperty:true})};
if(document.documentElement.scrollWidth>innerWidth)out.push('OVERFLOW '+document.documentElement.scrollWidth);
document.querySelectorAll('button,a[href],input,select,textarea,summary,[role=button]').forEach(e=>{if(!vis(e))return;const r=e.getBoundingClientRect();const lb=e.closest('label');const q=lb?lb.getBoundingClientRect():r;if((q.height<43.5||q.width<43.5)&&!(e.tagName=='A'&&getComputedStyle(e).display=='inline'))P('SMALL',e,Math.round(q.width)+'x'+Math.round(q.height));const nm=(e.innerText||e.getAttribute('aria-label')||e.getAttribute('aria-labelledby')||e.title||(e.labels&&e.labels.length&&'l')||'').trim();if(!nm)P('NONAME',e,'');if(r.right>innerWidth+1&&!e.closest('[class*=scroll],nav'))P('OFFRIGHT',e,Math.round(r.right))});
document.querySelectorAll('body *').forEach(e=>{if(e.closest('svg,script,style')||![...e.childNodes].some(n=>n.nodeType==3&&n.data.trim())||!vis(e))return;const s=getComputedStyle(e),fs=parseFloat(s.fontSize);if(fs<13)P('TINY',e,fs);if(fs<16&&e.tagName=='P')P('BODY<16',e,fs);
let b=null,p=e;while(p){const bs=getComputedStyle(p);if(bs.backgroundImage!='none')return;const c=rgb(bs.backgroundColor);if(c[3]>250){b=c;break}if(c[3]>0)return;p=p.parentElement}b=b||[255,255,255,255];const f=rgb(s.color);if(f[3]<250||e.disabled)return;const a=L(f),d=L(b),cr=(Math.max(a,d)+.05)/(Math.min(a,d)+.05),big=fs>=24||(fs>=18.6&&+s.fontWeight>=700);if(cr<(big?3:4.5))P('CONTRAST',e,cr.toFixed(2)+' '+s.color+' on '+b.slice(0,3));if(e.scrollWidth>e.clientWidth+2&&s.overflow!='visible'&&s.overflowX!='auto')P('CLIPPED',e,e.scrollWidth+'>'+e.clientWidth)});
const h=[...document.querySelectorAll('h1,h2,h3,h4')].filter(vis).map(x=>+x.tagName[1]);h.forEach((v,i)=>{if(i&&v>h[i-1]+1)out.push('HEADSKIP '+h.join())});if(!h.includes(1))out.push('NOH1');return out}'''
src+='''
    seen={}
    def au(pg,name):
        pg.wait_for_timeout(450)
        for x in pg.evaluate(AUD):seen.setdefault(x,[]).append(name)
        pg.screenshot(path=OUT+f'au_{name}.png');N.append(name)
    N=[]
    for tag,w,h,dark,goal in[('p',390,844,False,'fit'),('k',390,844,True,'str'),('s',320,568,False,'ath'),('d',1440,900,False,'str')]:
        g=ctx(w,h,dark);au(g,tag+'01acc')
        g.click('[data-acc=guest]');g.wait_for_timeout(300);au(g,tag+'02ask');g.click('.ask');g.wait_for_timeout(300);g.fill('#ph','165');au(g,tag+'03plan')
        g.click(f'[data-goal={goal}]');g.click('[data-plan=save]');g.wait_for_timeout(900)
        for d in(0,1,3):
            g.click(f'[data-day="{d}"]');au(g,f'{tag}04day{d}')
        g.click('[data-day="1"]');g.click('#start');g.wait_for_timeout(900);
        for s in 'wlas':
            if g.locator(f'[data-seg={s}]').count():g.click(f'[data-seg={s}]');au(g,tag+'05seg'+s)
        g.click('[data-seg=l]');g.locator('[data-open]').first.click();au(g,tag+'06ex');g.click('[data-tick="0"]');au(g,tag+'07rest')
        for pn in('how','swap'):
            if g.locator(f'[data-pane={pn}]').count():g.click(f'[data-pane={pn}]');au(g,tag+'08'+pn)
        g.click('#back')
        for t in g.eval_on_selector_all('#nav [data-tab]','e=>e.map(x=>x.dataset.tab)'):
            g.evaluate(f"document.querySelector('[data-tab={t}]').click()");au(g,tag+'09'+t)
        g.evaluate("document.querySelector('[data-tab=setup]').click()");au(g,tag+'10setup')
    for k in sorted(seen):print(k,' <-',','.join(seen[k])[:90])
    print('errors',er)
    from PIL import Image
    for t in 'pksd':
        f=[n for n in N if n[0]==t];im=[Image.open(OUT+f'au_{n}.png') for n in f];W=300 if t!='d' else 480
        im=[i.convert('RGB').resize((W,int(i.height*W/i.width))) for i in im];c=7 if t!='d' else 4;H=im[0].height
        o=Image.new('RGB',((W+8)*c,(H+8)*-(-len(im)//c)),'gray')
        for i,x in enumerate(im):o.paste(x,((W+8)*(i%c),(H+8)*(i//c)))
        o.save(OUT+f'au_{t}.png');print(t,f)
'''
exec(src)
