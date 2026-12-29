"""Contact sheet of the 3D figure. Needs the site on http://localhost:8123.
python3 tests/look.py [name]  ->  tests/out/name.png (default look) and one file per view in tests/out/name/"""
import base64, io, os, sys
from PIL import Image
from playwright.sync_api import sync_playwright

NAME = sys.argv[1] if len(sys.argv) > 1 else 'look'
OUT = os.path.dirname(os.path.abspath(__file__)) + '/out/'
os.makedirs(OUT + NAME, exist_ok=True)
SITE = 'http://localhost:8123/'

PAGE = '''<!doctype html><meta charset="utf-8"><body style="margin:0">
<script src="three.min.js"></script><script src="body.js"></script><script>/*moves*/</script><script src="fig3d.js"></script>
<script>
const W=440,H=370,D=Math.PI/180;
const out=(src,bg,crop)=>{const c=document.createElement('canvas'),[x,y,w,h]=crop||[0,0,1,1];c.width=Math.round(src.width*w);c.height=Math.round(src.height*h);
 const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);g.drawImage(src,src.width*x,src.height*y,c.width,c.height,0,0,c.width,c.height);return c.toDataURL('image/png')};
// draw() with a fixed viewing angle in degrees (90 is straight on from the front)
window.drawn=(id,p,az,bg,w=W,h=H,crop)=>{const e=EX[id];Fig3D.yaw(0);Fig3D.draw(id,e,w,h,p,0);if(az!=null){Fig3D.yaw(az*D-Fig3D.az(id));Fig3D.draw(id,e,w,h,p,0)}Fig3D.yaw(0);return out(Fig3D.el(),bg,crop)};
window.filmed=(o,bg,w=W,h=H)=>{o.e=EX[o.id];Fig3D.film(o,w,h);return out(Fig3D.el(),bg)};
window.go=()=>Fig3D.load();
</script>'''

# the exercise list lives inside the app's opening block
MOVES = open(os.path.dirname(OUT[:-1]) + '/../src/js/01-moves.js', encoding='utf-8').read() + ';window.EX=EX}'
YEL, RED, BLU, GRN, RUB = '#f8c51c', '#f0604f', '#86b5f0', '#3fb277', '#1d2023'
MUS = "{chest:1,abs:.35,back:.8,delF:.6,delR:.3,bi:1,tri:.15,quad:.7,ham:.45,glute:.9,calf:.2,add:0,abd:.5}"
VIEWS = [
    ('dead', f"drawn('dead',.12,null,'{YEL}')"),
    ('squat-front', f"drawn('squat',.55,90,'{RED}')"),
    ('squat-close', f"filmed({{id:'squat',p:.45,az:50*D,el:.06,dist:520,ty:92,fov:24,side:0,up:0}},'{YEL}')"),
    ('ohp', f"drawn('ohp',.85,null,'{BLU}')"),
    ('bench', f"drawn('bench',.55,null,'{GRN}')"),
    ('plank', f"drawn('plank',.5,null,'{GRN}')"),
    ('dbcurl', f"drawn('dbcurl',.6,null,'{RED}')"),
    ('pushdown', f"drawn('pushdown',.7,null,'{YEL}')"),
    ('map', f"out(Fig3D.map({MUS}),'{RUB}')"),
    ('crop-plate-hand', f"drawn('dead',.45,62,'{YEL}',900,700,[.27,.38,.4,.4])"),
    ('crop-shoes', f"drawn('dead',0,62,'{YEL}',900,700,[.3,.58,.4,.4])"),
    ('thumbs', "(()=>{const c=document.createElement('canvas');c.width=660;c.height=570;"
               "['squat','bench','dead','ohp','dbcurl','plank','pushdown','walk','pulldown'].forEach((k,i)=>"
               f"c.getContext('2d').drawImage(Fig3D.thumb(k,EX[k]),i%3*220,(i/3|0)*190));return out(c,'{YEL}')}})()"),
]

with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'])
    g = b.new_page(viewport={'width': 1000, 'height': 800}, device_scale_factor=1.5)
    errors = []
    g.on('pageerror', lambda e: errors.append(str(e)))
    g.on('console', lambda m: errors.append(m.text) if m.type in ('error', 'warning') and 'GL Driver Message' not in m.text else None)
    g.route(SITE + '__look.html', lambda r: r.fulfill(content_type='text/html', body=PAGE.replace('/*moves*/', MOVES)))
    g.goto(SITE + '__look.html')
    assert g.evaluate('go()'), 'Fig3D did not start'
    cells = []
    for name, js in VIEWS:
        im = Image.open(io.BytesIO(base64.b64decode(g.evaluate(js).split(',')[1]))).convert('RGB')
        im.save(f'{OUT}{NAME}/{name}.png')
        cells.append(im)
    b.close()

CW, CH = 660, 555
sheet = Image.new('RGB', (CW * 3 + 12, (CH + 6) * ((len(cells) + 2) // 3)), 'white')
for i, im in enumerate(cells):
    k = min(CW / im.width, CH / im.height)
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    sheet.paste(im, ((CW + 6) * (i % 3), (CH + 6) * (i // 3)))
sheet.save(f'{OUT}{NAME}.png')
print('errors', errors)
