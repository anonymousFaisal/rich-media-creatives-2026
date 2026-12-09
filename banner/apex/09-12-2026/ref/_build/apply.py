#!/usr/bin/env python3
"""Push a regenerated scene into the three single-file versions.

Workflow when the camera angle or positions change:
  1. edit _build/camera.js (camera, shooter / hoop / defender / rival positions)
  2. node _build/gen.js        -> redraws placeholders + layout into _build/out/
  3. python3 _build/apply.py   -> copies the SVGs into A/B/C and updates, inside
     both index.html and index_with_instruction.html:
       - the camera block (APEX3D)
       - the scene layout (window.APEX_LAYOUT)
       - the sprite position CSS

Not updated automatically: the numbers written in the instruction pages' text
and tables (sizes, positions). Check them against _build/out/layout.json.
"""
import os, re, shutil

HERE = os.path.dirname(os.path.abspath(__file__))
REF = os.path.dirname(HERE)
OUT = os.path.join(HERE, "out")

camera = open(os.path.join(HERE, "camera.js")).read()
layout_js = open(os.path.join(OUT, "layout.js")).read()
layout_line = re.search(r"^window\.APEX_LAYOUT = .*;$", layout_js, re.M).group(0)
css = open(os.path.join(OUT, "layout.css")).read().split("\n", 1)[1].strip("\n")

SVGS = {"A": [], "B": ["defender-sheet.svg"], "C": ["rival-sheet.svg"]}
BASE = ["bg-court.svg", "hoop-stand.svg", "hoop-rim-front.svg", "player-sheet.svg"]

for folder in sorted(d for d in os.listdir(REF) if re.match(r"[ABC]_", d)):
    vdir = os.path.join(REF, folder)
    for f in BASE + SVGS[folder[0]]:
        shutil.copy(os.path.join(OUT, f), os.path.join(vdir, f))
    for page in ("index.html", "index_with_instruction.html"):
        p = os.path.join(vdir, page)
        s = open(p).read()
        n = 0
        s, k = re.subn(r"/\* =+\n   APEX ref · shared 3D camera.*?\}\)\(this\);\n", lambda m: camera if camera.endswith("\n") else camera + "\n", s, count=1, flags=re.S); n += k
        s, k = re.subn(r"^window\.APEX_LAYOUT = .*;$", lambda m: layout_line, s, count=1, flags=re.M); n += k
        s, k = re.subn(r"(/\* sprite resting positions \(from the 3D camera\) \*/\n)(?:#[^\n]*\n){6}", lambda m: m.group(1) + css + "\n", s, count=1); n += k
        if n != 3:
            raise SystemExit(f"{folder}/{page}: expected 3 blocks, updated {n}")
        open(p, "w").write(s)
    print(folder, "updated")
