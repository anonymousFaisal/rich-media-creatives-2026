# Builds each concept folder: index.html (from base.html + concept parts) + the flat assets it needs.
import os, shutil, glob
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = os.path.join(ROOT, '_build')
base = open(os.path.join(B, 'base.html')).read()
CARD_MASK = "left: 68.75px; top: 97.85px; width: 164.7px; height: 186.5px; -webkit-mask: url(white-shape.png) 0 0/100% 100% no-repeat; mask: url(white-shape.png) 0 0/100% 100% no-repeat;"

FXB = '      <canvas id="fxb" class="layer"></canvas>'
FXW = '        <canvas id="fxw" class="layer"></canvas>'
VIG = '      <div id="vig" class="layer"></div>'
VIG_CSS = '      #vig { background: radial-gradient(ellipse at 50% 55%, rgba(20,0,3,0) 25%, rgba(20,0,3,0.85) 100%); opacity: 0; pointer-events: none; }'
C = [
 dict(n=1, slug='1_katana_cut', title='1. Katana Cut',
      css=VIG_CSS + '''
      #swoosh { overflow: visible; pointer-events: none; }
      .swg { fill: none; stroke: rgba(255,178,120,0.85); stroke-width: 5; stroke-linecap: round; filter: url(#swblur); }
      .swc { fill: none; stroke: #ffffff; stroke-width: 1.6; stroke-linecap: round; }
      .blade { background: linear-gradient(90deg, rgba(255,220,180,0), #fff 15%, #ffe0b8 50%, #fff 85%, rgba(255,220,180,0));
        box-shadow: 0 0 3px 1px rgba(255,230,200,0.95), 0 0 8px 2px rgba(255,140,60,0.65), 0 0 16px 4px rgba(255,90,40,0.3); }''',
      behind=FXB,
      world_top='''        <svg id="swoosh" class="layer" viewBox="0 0 300 250">
          <defs><filter id="swblur" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="2.2" /></filter></defs>
          <g id="sw1"><path class="swg" d="M -20 223.5 Q 150 139 320 70.3" /><path class="swc" d="M -20 223.5 Q 150 139 320 70.3" /></g>
          <g id="sw2"><path class="swg" d="M 320 102.8 Q 150 186 -20 256" /><path class="swc" d="M 320 102.8 Q 150 186 -20 256" /></g>
        </svg>
''' + FXW,
      top=VIG),
 dict(n=2, slug='2_shatter_assembly', title='2. Shatter Assembly',
      behind='      <canvas id="bokeh" class="layer"></canvas>\n' + FXB, world_top=FXW),
 dict(n=3, slug='3_liquid_fill', title='3. Liquid Fill',
      behind=FXB,
      card_top='''          <svg class="layer" viewBox="0 0 300 250" style="pointer-events:none"><polyline id="surf" fill="none" stroke="#ffffff" stroke-width="1" stroke-linejoin="round" opacity="0" /></svg>
          <canvas id="fxc" class="layer"></canvas>'''),
 dict(n=4, slug='4_slot_lock', title='4. Slot Lock',
      links='<link rel="preconnect" href="https://fonts.googleapis.com" /><link href="https://fonts.googleapis.com/css2?family=Barlow:wght@900&display=swap" rel="stylesheet" />',
      css='''      #reel { position: absolute; left: 95px; top: 122px; width: 110px; height: 82px; overflow: hidden; visibility: hidden;
        -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 24%, #000 76%, transparent 100%); mask-image: linear-gradient(to bottom, transparent 0%, #000 24%, #000 76%, transparent 100%); }
      #strip { position: absolute; left: 0; top: 0; width: 110px; filter: url(#mb); }
      .ri { position: relative; height: 82px; text-align: center; font: 900 86px/82px "Barlow", "Arial Black", sans-serif; letter-spacing: -3px;
        background: linear-gradient(-24deg, #e8212a 0 44%, #c71f2d 44% 64%, #e8212a 64%); -webkit-background-clip: text; background-clip: text; color: transparent; }
      .ri50 { left: 10.5px; top: 10px; width: 89.4px; height: 62.43px; }''',
      behind=FXB, world_top=FXW,
      card_top='''          <div id="reel"><div id="strip"></div></div>
          <svg width="0" height="0" style="position:absolute"><filter id="mb" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur id="mbg" stdDeviation="0 0" /></filter></svg>'''),
 dict(n=5, slug='5_impact', title='5. Impact',
      css='''      #vig { background: radial-gradient(ellipse at 50% 38%, rgba(20,0,3,0) 18%, rgba(20,0,3,0.82) 100%); pointer-events: none; }
      #rays { position: absolute; left: 5.7px; top: -84px; width: 300px; height: 300px; opacity: 0; pointer-events: none;
        background: repeating-conic-gradient(from 0deg, rgba(255,226,180,0) 0deg 7deg, rgba(255,226,180,0.13) 10deg, rgba(255,226,180,0) 13deg 18deg);
        -webkit-mask-image: radial-gradient(circle, #000 0%, rgba(0,0,0,0.55) 28%, transparent 60%); mask-image: radial-gradient(circle, #000 0%, rgba(0,0,0,0.55) 28%, transparent 60%); }
      #flare { position: absolute; left: 76px; top: 21px; width: 160px; height: 90px; opacity: 0; pointer-events: none; mix-blend-mode: screen;
        background: radial-gradient(ellipse at center, rgba(255,250,235,0.95) 0%, rgba(255,220,160,0.45) 30%, rgba(255,200,140,0) 70%); }
      #saleG1, #saleG2, #saleR, #saleB { visibility: hidden; }
      #saleR { filter: sepia(1) saturate(7) hue-rotate(-45deg); mix-blend-mode: screen; }
      #saleB { filter: hue-rotate(175deg) saturate(2.5) brightness(1.2); mix-blend-mode: screen; }''',
      behind='      <div id="vig" class="layer"></div>\n' + FXB,
      head_behind='''          <div id="rays"></div>
          <div id="flare"></div>
          <img id="saleG2" class="hl" src="sale.png" alt="" />
          <img id="saleG1" class="hl" src="sale.png" alt="" />
          <img id="saleR" class="hl" src="sale.png" alt="" />
          <img id="saleB" class="hl" src="sale.png" alt="" />''',
      world_top=FXW),
 dict(n=6, slug='6_grand_unveil', title='6. Grand Unveil',
      css='''      .cur { pointer-events: none; filter: drop-shadow(0 0 7px rgba(0,0,0,0.65)); }
      .fold { position: absolute; left: 0; top: 0; width: 300px; height: 250px;
        background: linear-gradient(90deg, #45060e 0%, #8c1224 8%, #c92739 15%, #e5506a 19%, #b01c2f 27%, #520811 35%, #9a1628 44%, #d33244 51%, #a51a2c 59%, #4c0710 66%, #861122 74%, #cf2d3f 83%, #ea5a6c 87%, #a91b2d 93%, #45060e 100%) repeat-x; background-size: 64px 100%; }
      .fold::after { content: ""; position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(0,0,0,0.45), rgba(0,0,0,0) 22%, rgba(0,0,0,0) 72%, rgba(0,0,0,0.5)); }
      #dark { background: rgba(14,0,4,0.64); pointer-events: none; }
      #spot { position: absolute; left: 0; top: 0; width: 150px; height: 130px; margin: -65px 0 0 -75px; border-radius: 50%; opacity: 0; pointer-events: none; mix-blend-mode: screen;
        background: radial-gradient(ellipse at center, rgba(255,244,228,0.55) 0%, rgba(255,236,215,0.25) 40%, rgba(255,236,215,0) 70%); }
      #cone { position: absolute; left: 20px; top: -14px; width: 260px; height: 300px; transform-origin: 50% 0; opacity: 0; pointer-events: none; mix-blend-mode: screen; filter: blur(4px); }
      #coneIn { position: absolute; inset: 0; clip-path: polygon(45% 0, 55% 0, 98% 100%, 2% 100%);
        background: linear-gradient(to bottom, rgba(255,244,228,0.24), rgba(255,240,222,0.09) 60%, rgba(255,240,222,0.02)); }
      #pool { position: absolute; left: 50%; top: 66%; width: 190px; height: 70px; margin: -35px 0 0 -95px; border-radius: 50%;
        background: radial-gradient(ellipse at center, rgba(255,246,232,0.16), rgba(255,246,232,0) 70%); }''',
      top='''      <div id="curL" class="layer cur"><div id="foldL" class="fold"></div></div>
      <div id="curR" class="layer cur"><div id="foldR" class="fold"></div></div>
      <div id="dark" class="layer"></div>
      <div id="cone"><div id="coneIn"></div><div id="pool"></div></div>
      <div id="spot"></div>
      <canvas id="fxm" class="layer"></canvas>'''),
 dict(n=7, slug='7_herringbone_weave', title='7. Herringbone Weave',
      css='''      .strip { position: absolute; left: 0; top: 0; width: 300px; height: 250px; background: url(white-shape.png) no-repeat 68.75px 97.85px / 164.7px 186.5px; } /* # BANNER SIZE */
      #thread { position: absolute; left: 70px; top: 124px; width: 160px; height: 1.5px; pointer-events: none;
        background: linear-gradient(90deg, rgba(255,226,160,0), #fff3d6 70%, #ffffff 92%, rgba(255,255,255,0));
        box-shadow: 0 0 4px 1px rgba(255,214,140,0.7), 0 0 10px 2px rgba(255,190,110,0.35); }''',
      behind=FXB,
      card_bg='          <div id="weave" class="layer"></div>',
      top='      <div id="thread"></div>'),
 dict(n=8, slug='8_scratch_reveal', title='8. Scratch & Reveal',
      css='''      #foil { position: absolute; left: 76px; top: 106px; width: 150px; height: 139px; pointer-events: none; filter: drop-shadow(0 1px 1.5px rgba(80,40,0,0.35)); }
      #foilGlint { position: absolute; left: 76px; top: 106px; width: 150px; height: 139px; border-radius: 8px; pointer-events: none; mix-blend-mode: screen;
        background: linear-gradient(110deg, rgba(255,255,255,0) 40%, rgba(255,252,235,0.85) 50%, rgba(255,255,255,0) 60%) no-repeat; background-size: 260% 100%; background-position: 100% 0; }''',
      card_top='''          <canvas id="foil"></canvas>
          <div id="foilGlint"></div>''',
      world_top=FXW),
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
                .replace('{{WORLD_TOP}}', c.get('world_top', ''))
                .replace('{{SCRIPT}}', open(os.path.join(B, 'v2', f"{c['n']}.js")).read().rstrip()))
    assert '{{' not in html, c['slug']
    d = os.path.join(ROOT, 'v2', c['slug']); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, 'index.html'), 'w').write(html)
    for f in glob.glob(os.path.join(B, 'shared', '*.png')): shutil.copy(f, d)
    print('built', c['slug'])
