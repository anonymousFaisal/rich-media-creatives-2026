# Builds each concept folder: index.html (from base.html + concept parts) + the flat assets it needs.
import os, shutil, glob
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = os.path.join(ROOT, '_build')
base = open(os.path.join(B, 'base.html')).read()
CARD_MASK = "left: 68.75px; top: 97.85px; width: 164.7px; height: 186.5px; -webkit-mask: url(white-shape.png) 0 0/100% 100% no-repeat; mask: url(white-shape.png) 0 0/100% 100% no-repeat;"

C = [
 dict(n=1, slug='1_katana_cut', title='1. Katana Cut'),
 dict(n=2, slug='2_shatter_assembly', title='2. Shatter Assembly',
      behind='      <canvas id="bokeh" class="layer"></canvas>'),
 dict(n=3, slug='3_blade_of_light', title='3. Blade of Light',
      css='''      #wipe { position: absolute; left: -80px; top: 0; width: 460px; height: 70px; margin-top: -35px; opacity: 0; pointer-events: none; mix-blend-mode: screen;
        background: linear-gradient(to bottom, rgba(255,235,225,0) 0%, rgba(255,215,200,0.10) 30%, rgba(255,235,225,0.5) 47.5%, #fff 49.3%, #fff 50.7%, rgba(255,235,225,0.5) 52.5%, rgba(255,215,200,0.10) 70%, rgba(255,235,225,0) 100%); }
      #hot { position: absolute; left: 0; top: 50%; width: 110px; height: 24px; margin: -12px 0 0 -55px; border-radius: 50%;
        background: radial-gradient(ellipse at center, #fff 0%, rgba(255,240,230,0.65) 30%, rgba(255,255,255,0) 70%); }''',
      top='      <div id="wipe"><div id="hot"></div></div>'),
 dict(n=4, slug='4_slot_lock', title='4. Slot Lock',
      links='<link rel="preconnect" href="https://fonts.googleapis.com" /><link href="https://fonts.googleapis.com/css2?family=Barlow:wght@900&display=swap" rel="stylesheet" />',
      css='''      #reel { position: absolute; left: 95px; top: 122px; width: 110px; height: 82px; overflow: hidden; visibility: hidden;
        -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 24%, #000 76%, transparent 100%); mask-image: linear-gradient(to bottom, transparent 0%, #000 24%, #000 76%, transparent 100%); }
      #strip { position: absolute; left: 0; top: 0; width: 110px; filter: url(#mb); }
      .ri { position: relative; height: 82px; text-align: center; font: 900 86px/82px "Barlow", "Arial Black", sans-serif; letter-spacing: -3px;
        background: linear-gradient(-24deg, #e8212a 0 44%, #c71f2d 44% 64%, #e8212a 64%); -webkit-background-clip: text; background-clip: text; color: transparent; }
      .ri50 { left: 10.5px; top: 10px; width: 89.4px; height: 62.43px; }''',
      card_top='          <div id="reel"><div id="strip"></div></div>\n          <svg width="0" height="0" style="position:absolute"><filter id="mb" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur id="mbg" stdDeviation="0 0" /></filter></svg>'),
 dict(n=5, slug='5_impact', title='5. Impact',
      css='''      #vig { background: radial-gradient(ellipse at 50% 38%, rgba(20,0,3,0) 18%, rgba(20,0,3,0.82) 100%); pointer-events: none; }
      #rays { position: absolute; left: 5.7px; top: -84px; width: 300px; height: 300px; opacity: 0; pointer-events: none;
        background: repeating-conic-gradient(from 0deg, rgba(255,226,180,0) 0deg 7deg, rgba(255,226,180,0.13) 10deg, rgba(255,226,180,0) 13deg 18deg);
        -webkit-mask-image: radial-gradient(circle, #000 0%, rgba(0,0,0,0.55) 28%, transparent 60%); mask-image: radial-gradient(circle, #000 0%, rgba(0,0,0,0.55) 28%, transparent 60%); }
      #ring { position: absolute; left: 155.7px; top: 66px; width: 40px; height: 40px; border-radius: 50%; opacity: 0; pointer-events: none;
        background: radial-gradient(closest-side, rgba(255,230,200,0) 55%, rgba(255,232,205,0.5) 80%, rgba(255,230,200,0) 100%); filter: blur(1px); }''',
      behind='      <div id="vig" class="layer"></div>',
      head_behind='          <div id="rays"></div>\n          <div id="ring"></div>',
      top='      <canvas id="dust" class="layer"></canvas>'),
 dict(n=6, slug='6_dolly_out', title='6. Dolly Out',
      css='      #grain { opacity: 0.07; mix-blend-mode: overlay; }',
      behind='      <canvas id="bokeh" class="layer"></canvas>',
      top='      <canvas id="grain" class="layer"></canvas>'),
 dict(n=7, slug='7_herringbone_weave', title='7. Herringbone Weave',
      css='      .strip { position: absolute; left: 0; top: 0; width: 300px; height: 250px; background: url(white-shape.png) no-repeat 68.75px 97.85px / 164.7px 186.5px; } /* # BANNER SIZE */',
      card_bg='          <div id="weave" class="layer"></div>'),
 dict(n=8, slug='8_card_turn', title='8. Card Turn',
      css=f'''      #shade {{ position: absolute; {CARD_MASK} background: linear-gradient(90deg, rgba(70,0,10,0.42), rgba(70,0,10,0.12)); opacity: 0; pointer-events: none; }}
      #glare {{ position: absolute; {CARD_MASK} pointer-events: none; mix-blend-mode: screen; opacity: 0;
        background: linear-gradient(105deg, rgba(255,255,255,0) 38%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0) 62%) no-repeat; background-size: 300% 100%; background-position: 125% 0; }}''',
      card_top='          <div id="shade"></div>\n          <div id="glare"></div>'),
]
for c in C:
    html = (base.replace('{{TITLE}}', c['title'])
                .replace('{{HEAD_LINKS}}', c.get('links', ''))
                .replace('{{CSS}}', c.get('css', ''))
                .replace('{{BEHIND}}', c.get('behind', ''))
                .replace('{{HEAD_BEHIND}}', c.get('head_behind', ''))
                .replace('{{CARD_BG}}', c.get('card_bg', ''))
                .replace('{{CARD_TOP}}', c.get('card_top', ''))
                .replace('{{TOP}}', c.get('top', ''))
                .replace('{{SCRIPT}}', open(os.path.join(B, 'concepts', f"{c['n']}.js")).read().rstrip()))
    assert '{{' not in html, c['slug']
    d = os.path.join(ROOT, c['slug']); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, 'index.html'), 'w').write(html)
    for f in glob.glob(os.path.join(B, 'shared', '*.png')): shutil.copy(f, d)
    print('built', c['slug'])
