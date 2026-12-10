# Prepares flat, banner-ready assets in _build/shared from ../assets
import shutil, os
from PIL import Image
A='assets'; O='_build/shared'
for f in ['Only-BG.png','Apex-Logo.png','White-Shape.png','20-To.png','50.png','OFF.png','On-selected-Products.png']:
    shutil.copy(f'{A}/{f}', f'{O}/{f.lower()}')
for f,n in [('5-Top','n5-top'),('5-middle','n5-mid'),('5-bottom','n5-bot'),('Zero-Top','n0-top'),('Zero-Middle','n0-mid'),('Zero-Bottom','n0-bot')]:
    shutil.copy(f'{A}/Number/{f}.png', f'{O}/{n}.png')
# split MEGA (white) and SALE (gold) by colour
src=Image.open(f'{A}/Mega-Sale.png').convert('RGBA'); W,H=src.size; p=src.load()
mega=Image.new('RGBA',(W,H)); sale=Image.new('RGBA',(W,H)); m=mega.load(); s=sale.load()
for y in range(H):
    for x in range(W):
        r,g,b,a=p[x,y]
        if a==0: continue
        if b>150 and abs(r-b)<70: m[x,y]=(r,g,b,a)   # white-ish -> MEGA
        else: s[x,y]=(r,g,b,a)
mega.save(f'{O}/mega.png'); sale.save(f'{O}/sale.png')
print('mega bbox',mega.getbbox(),'sale bbox',sale.getbbox())
