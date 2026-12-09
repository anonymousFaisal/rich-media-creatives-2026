#!/usr/bin/env node
/* =========================================================
   APEX ref · asset generator
   Draws every placeholder asset through the 3D camera in camera.js
   so the plate, hoop, characters and gameplay all share one perspective.
   Run:  node ref/_build/gen.js        (then: python3 ref/_build/apply.py)
   Writes into _build/out/: the placeholder SVGs + layout.js / layout.css / layout.json
   ========================================================= */
"use strict";
const fs = require("fs"), path = require("path");
const SH = path.join(__dirname, "out");
fs.mkdirSync(SH, { recursive: true });
const C3 = require(path.join(__dirname, "camera.js"));
const { project, view, WORLD: Wd, CAM } = C3;
const NEAR = 0.3, W = 300, H = 250;
const f = (n) => (Math.round(n * 10) / 10).toString();

/* ---------------- projection helpers ---------------- */
function P(p) { return project(p[0], p[1], p[2]); }
function depth(p) { return view(p[0], p[1], p[2]).z; }
function clipPoly(pts) {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length], za = depth(a), zb = depth(b);
    if (za >= NEAR) out.push(a);
    if ((za >= NEAR) !== (zb >= NEAR)) { const t = (NEAR - za) / (zb - za); out.push(a.map((v, k) => v + (b[k] - v) * t)); }
  }
  return out.map(P);
}
function poly(pts, attrs) {
  const p = clipPoly(pts);
  return p.length < 3 ? "" : `<polygon points="${p.map((q) => f(q.x) + "," + f(q.y)).join(" ")}" ${attrs}/>`;
}
function polyline(pts, attrs) {
  let d = "", pen = false;
  for (let i = 0; i < pts.length - 1; i++) {
    let a = pts[i], b = pts[i + 1], za = depth(a), zb = depth(b);
    if (za < NEAR && zb < NEAR) { pen = false; continue; }
    if (za < NEAR) { const t = (NEAR - za) / (zb - za); a = a.map((v, k) => v + (b[k] - v) * t); pen = false; }
    let cut = false;
    if (zb < NEAR) { const t = (NEAR - za) / (zb - za); b = a.map((v, k) => v + (b[k] - v) * t); cut = true; }
    const A = P(a), B = P(b);
    if (!pen) d += `M${f(A.x)} ${f(A.y)}`;
    d += `L${f(B.x)} ${f(B.y)}`;
    pen = !cut;
  }
  return d ? `<path d="${d}" fill="none" ${attrs}/>` : "";
}
function seg(a, b, n) { const o = []; for (let i = 0; i <= n; i++) o.push(a.map((v, k) => v + (b[k] - v) * i / n)); return o; }
function arcPts(cx, cz, r, a0, a1, n, y) {
  const o = []; for (let i = 0; i <= n; i++) { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; o.push([cx + r * Math.sin(a), y || 0.004, cz - r * Math.cos(a)]); } return o;
}
/** box faces visible to the camera, far → near */
function box(x0, x1, y0, y1, z0, z1, cols) {
  const v = (x, y, z) => [x, y, z];
  const faces = [
    { n: [0, 0, -1], p: [v(x0, y0, z0), v(x1, y0, z0), v(x1, y1, z0), v(x0, y1, z0)], c: cols.front },
    { n: [0, 0, 1], p: [v(x0, y0, z1), v(x1, y0, z1), v(x1, y1, z1), v(x0, y1, z1)], c: cols.back || cols.side },
    { n: [-1, 0, 0], p: [v(x0, y0, z0), v(x0, y0, z1), v(x0, y1, z1), v(x0, y1, z0)], c: cols.side },
    { n: [1, 0, 0], p: [v(x1, y0, z0), v(x1, y0, z1), v(x1, y1, z1), v(x1, y1, z0)], c: cols.side2 || cols.side },
    { n: [0, 1, 0], p: [v(x0, y1, z0), v(x1, y1, z0), v(x1, y1, z1), v(x0, y1, z1)], c: cols.top || cols.side },
  ];
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, cz = (z0 + z1) / 2;
  return faces.filter((F) => {
    const fc = [cx + F.n[0] * (x1 - x0) / 2, cy + F.n[1] * (y1 - y0) / 2, cz + F.n[2] * (z1 - z0) / 2];
    return (CAM.x - fc[0]) * F.n[0] + (CAM.y - fc[1]) * F.n[1] + (CAM.z - fc[2]) * F.n[2] > 0;
  }).map((F) => ({ d: depth(F.p[0].map((_, k) => F.p.reduce((s, q) => s + q[k], 0) / 4)), svg: poly(F.p, `fill="${F.c}"`) }))
    .sort((a, b) => b.d - a.d).map((F) => F.svg).join("");
}
function svgDoc(w, h, body, vb) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${f(w)}" height="${f(h)}" viewBox="${vb || `0 0 ${w} ${h}`}">\n${body}\n</svg>\n`;
}
function horizonY() { return P([CAM.x + Math.sin(CAM.yaw) * 1e4, CAM.y, CAM.z + Math.cos(CAM.yaw) * 1e4]).y; }

/* =================== 1. BACKGROUND PLATE =================== */
function bg() {
  const hz = horizonY(), o = [];
  o.push(`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f78cf"/><stop offset="1" stop-color="#bfe0f6"/></linearGradient>
<linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f74bd"/><stop offset="1" stop-color="#1d3c74"/></linearGradient>
<radialGradient id="sheen" cx=".55" cy=".55" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`);
  o.push(`<rect width="${W}" height="${H}" fill="url(#sky)"/>`);
  o.push(`<g fill="#fff" opacity=".8"><ellipse cx="52" cy="34" rx="24" ry="6"/><ellipse cx="70" cy="30" rx="14" ry="6"/><ellipse cx="160" cy="18" rx="20" ry="4.5"/><ellipse cx="268" cy="14" rx="18" ry="4"/></g>`);
  // far ground
  o.push(poly([[-80, 0, -6], [80, 0, -6], [80, 0, 60], [-80, 0, 60]], `fill="#6f8f6a"`));
  // trees (left / far)
  const trees = [];
  for (let i = 0; i < 16; i++) trees.push([-26 + i * 2.3, 2.6 + (i % 3) * 0.6, 21 + (i % 2) * 1.5, 2.2 + (i % 3) * 0.5]);
  for (let i = 0; i < 6; i++) trees.push([-14, 2.6 + (i % 2) * 0.7, 4 + i * 3, 2.0 + (i % 2) * 0.4]);
  trees.sort((a, b) => depth(b) - depth(a)).forEach((t) => {
    const p = P(t); if (depth(t) < NEAR) return;
    o.push(`<circle cx="${f(p.x)}" cy="${f(p.y)}" r="${f(t[3] * p.s)}" fill="#3e6d3f"/><circle cx="${f(p.x - t[3] * p.s * .3)}" cy="${f(p.y + t[3] * p.s * .25)}" r="${f(t[3] * p.s * .7)}" fill="#335c35"/>`);
  });
  // school building: front face at z=15, wing receding on the right
  o.push(box(-6, 22, 0, 8, 15, 18, { front: "#e8dccb", side: "#cdbfab", top: "#d9ccb8" }));
  o.push(box(12, 16, 0, 8.6, 4, 15, { front: "#e2d5c2", side: "#c9b9a2", side2: "#d8cab6", top: "#d6c8b4" }));
  // windows: front face
  for (let fl = 0; fl < 2; fl++) for (let i = 0; i < 9; i++) {
    const x = -5 + i * 3, y = 1.5 + fl * 3.3;
    o.push(poly([[x, y, 14.99], [x + 2, y, 14.99], [x + 2, y + 1.9, 14.99], [x, y + 1.9, 14.99]], `fill="#8fb1cc"`));
  }
  for (let i = 0; i < 5; i++) o.push(poly([[-4.5 + i * 6.6, 0, 14.98], [-4 + i * 6.6, 0, 14.98], [-4 + i * 6.6, 8, 14.98], [-4.5 + i * 6.6, 8, 14.98]], `fill="#b5523e"`));
  // windows: wing (face x=12, facing -x)
  for (let fl = 0; fl < 2; fl++) for (let i = 0; i < 4; i++) {
    const z = 5 + i * 2.5, y = 1.5 + fl * 3.3;
    o.push(poly([[11.99, y, z], [11.99, y, z + 1.6], [11.99, y + 1.9, z + 1.6], [11.99, y + 1.9, z]], `fill="#88a9c4"`));
  }
  // fence on the left
  o.push(polyline(seg([-9, 2.6, -4], [-9, 2.6, 14], 40), `stroke="#244a3c" stroke-width="1"`));
  o.push(polyline(seg([-9, 1.3, -4], [-9, 1.3, 14], 40), `stroke="#244a3c" stroke-width=".7" opacity=".7"`));
  for (let z = -4; z <= 14; z += 1.5) o.push(polyline([[-9, 0, z], [-9, 2.6, z]], `stroke="#244a3c" stroke-width=".8"`));
  o.push(polyline(seg([-9, 2.6, 14], [12, 2.6, 14], 40), `stroke="#244a3c" stroke-width=".9"`));
  for (let x = -9; x <= 12; x += 1.5) o.push(polyline([[x, 0, 14], [x, 2.6, 14]], `stroke="#244a3c" stroke-width=".6"`));
  // court surface + run-off
  o.push(poly([[-9, 0.001, -9], [12, 0.001, -9], [12, 0.001, 14], [-9, 0.001, 14]], `fill="#2d5c8f"`));
  o.push(poly([[-7.5, 0.002, -8], [7.5, 0.002, -8], [7.5, 0.002, 5.9], [-7.5, 0.002, 5.9]], `fill="url(#fl)"`));
  o.push(poly([[-2.45, 0.003, 0.1], [2.45, 0.003, 0.1], [2.45, 0.003, 5.9], [-2.45, 0.003, 5.9]], `fill="#1f4686" opacity=".75"`));
  // lines
  const L = `stroke="#eef4ff" stroke-width="1.6" stroke-linejoin="round" opacity=".92"`;
  o.push(polyline(seg([-7.5, .005, 5.9], [7.5, .005, 5.9], 40), L));
  o.push(polyline(seg([-7.5, .005, -8], [-7.5, .005, 5.9], 40), L));
  o.push(polyline(seg([7.5, .005, -8], [7.5, .005, 5.9], 40), L));
  o.push(polyline([[-2.45, .005, 5.9], ...seg([-2.45, .005, 0.1], [2.45, .005, 0.1], 20), [2.45, .005, 5.9]].concat([]), L));
  o.push(polyline(seg([-2.45, .005, 5.9], [-2.45, .005, 0.1], 30), L));
  o.push(polyline(seg([2.45, .005, 5.9], [2.45, .005, 0.1], 30), L));
  o.push(polyline(arcPts(0, 0.1, 1.8, -90, 90, 40), L));
  o.push(polyline(arcPts(0, 0.1, 1.8, 90, 270, 40), `stroke="#eef4ff" stroke-width="1.2" stroke-dasharray="3 3" opacity=".7"`));
  const r3 = 6.0;
  o.push(polyline([[-5.9, .005, 5.9], ...arcPts(0, 4.3, r3, -80, 80, 80), [5.9, .005, 5.9]], L));
  o.push(polyline(arcPts(0, -8, 1.8, -90, 90, 40), L));
  // sheen
  o.push(`<rect x="0" y="${f(hz)}" width="${W}" height="${f(H - hz)}" fill="url(#sheen)"/>`);
  return svgDoc(W, H, o.join("\n"));
}

/* =================== 2. HOOP (stand + rim front) =================== */
const RIM = Wd.rim, BZ = Wd.boardZ, PZ = Wd.poleZ;
function rimPts(n) { const o = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; o.push([RIM.x + RIM.R * Math.cos(a), RIM.y, RIM.z + RIM.R * Math.sin(a)]); } return o; }
function hoopParts() {
  const back = [], front = [], rc = depth([RIM.x, RIM.y, RIM.z]);
  // stand
  back.push(box(-0.45, 0.45, 0, 0.22, PZ - 0.55, PZ + 0.75, { front: "#262b33", side: "#1c2027", top: "#3b424e" }));
  back.push(box(-0.09, 0.09, 0, 3.45, PZ - 0.09, PZ + 0.09, { front: "#3b424e", side: "#2d333c", top: "#4a5260" }));
  back.push(box(-0.13, 0.13, 0.22, 1.9, PZ - 0.13, PZ + 0.13, { front: "#d71920", side: "#a3131a", top: "#e2474d" }));
  back.push(box(-0.05, 0.05, 3.22, 3.32, BZ + 0.03, PZ - 0.09, { front: "#3b424e", side: "#2d333c", top: "#4a5260" }));
  // board
  back.push(box(-0.9, 0.9, 2.9, 3.95, BZ, BZ + 0.04, { front: "#eef5fc", side: "#b8c3cf", top: "#d6dee7" }));
  const z = BZ - 0.002;
  back.push(polyline([[-0.88, 2.92, z], [0.88, 2.92, z], [0.88, 3.93, z], [-0.88, 3.93, z], [-0.88, 2.92, z]], `stroke="#d71920" stroke-width="1.6"`));
  back.push(polyline([[-0.295, 3.0, z], [0.295, 3.0, z], [0.295, 3.45, z], [-0.295, 3.45, z], [-0.295, 3.0, z]], `stroke="#d71920" stroke-width="1.2"`));
  // bracket
  back.push(box(-0.06, 0.06, 3.0, 3.06, RIM.z + RIM.R, BZ, { front: "#c4501b", side: "#9a3a12", top: "#e5611f" }));
  // rim + net, split by depth
  const pts = rimPts(32), bot = [];
  for (let i = 0; i < 12; i++) { const a = (i + 0.5) / 12 * Math.PI * 2; bot.push([RIM.x + 0.15 * Math.cos(a), RIM.y - 0.42, RIM.z + 0.15 * Math.sin(a)]); }
  for (let i = 0; i < 12; i++) {
    const top = pts[Math.round(i / 12 * 32) % 32], b1 = bot[i], b0 = bot[(i + 11) % 12];
    const isBack = depth(top) > rc;
    const g = isBack ? back : front;
    g.push(polyline([top, b1], `stroke="#f2f5f9" stroke-width=".8" opacity="${isBack ? .55 : .95}"`));
    g.push(polyline([top, b0], `stroke="#f2f5f9" stroke-width=".8" opacity="${isBack ? .55 : .95}"`));
  }
  for (const k of [0.33, 0.66]) {
    const ring = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI * 2, r = RIM.R + (0.15 - RIM.R) * k; ring.push([RIM.x + r * Math.cos(a), RIM.y - 0.42 * k, RIM.z + r * Math.sin(a)]); }
    const bk = [], fr = [];
    ring.forEach((p) => (depth(p) > rc ? bk : fr).push(p));
    back.push(polyline(ring.filter((p) => depth(p) > rc), `stroke="#f2f5f9" stroke-width=".7" opacity=".5"`));
    front.push(polyline(ring.filter((p) => depth(p) <= rc), `stroke="#f2f5f9" stroke-width=".7" opacity=".9"`));
  }
  // rim tube: back half then front half
  const ring = rimPts(64).concat([rimPts(64)[0]]);
  let bk = [], fr = [];
  for (let i = 0; i < ring.length - 1; i++) (depth(ring[i]) > rc ? bk : fr).push([ring[i], ring[i + 1]]);
  back.push(bk.map((s) => polyline(s, `stroke="#d2541c" stroke-width="2.2" stroke-linecap="round"`)).join(""));
  front.push(fr.map((s) => polyline(s, `stroke="#ec6a24" stroke-width="2.4" stroke-linecap="round"`)).join(""));
  return { back: back.join("\n"), front: front.join("\n") };
}
function bboxOfSvg(body) {
  const nums = [...body.matchAll(/(?:points="([^"]+)")|(?:d="([^"]+)")/g)];
  let minx = 1e9, miny = 1e9, maxx = -1e9, maxy = -1e9;
  nums.forEach((m) => {
    const s = (m[1] || m[2]).replace(/[MLZ]/g, " ").replace(/,/g, " ").trim().split(/\s+/).map(Number);
    for (let i = 0; i + 1 < s.length; i += 2) { minx = Math.min(minx, s[i]); maxx = Math.max(maxx, s[i]); miny = Math.min(miny, s[i + 1]); maxy = Math.max(maxy, s[i + 1]); }
  });
  return { x: Math.floor(minx - 3), y: Math.floor(miny - 3), w: Math.ceil(maxx - minx + 6), h: Math.ceil(maxy - miny + 6) };
}

/* =================== 3. CHARACTERS (3/4 view through the camera) =================== */
const SKIN = "#c7b29d", SKIN_FAR = "#a28c78", HAIR = "#2e251e";
function J(o) { return o; }
// Local skeleton: metres, feet origin, facing +z, x = character's right.
function base(over) {
  const b = {
    pelvis: [0, 0.84, 0], neck: [0, 1.33, 0], head: [0, 1.47, 0.02],
    shL: [-0.17, 1.29, 0], shR: [0.17, 1.29, 0], hipL: [-0.09, 0.84, 0], hipR: [0.09, 0.84, 0],
    elL: [-0.21, 1.05, -0.02], haL: [-0.22, 0.84, 0.02], elR: [0.21, 1.05, -0.02], haR: [0.22, 0.84, 0.02],
    knL: [-0.1, 0.46, 0.02], anL: [-0.1, 0.08, -0.03], toL: [-0.11, 0.03, 0.15],
    knR: [0.1, 0.46, 0.02], anR: [0.1, 0.08, -0.03], toR: [0.11, 0.03, 0.15]
  };
  return Object.assign(b, over);
}
function sym(o) { // mirror right-side joints from left-side ones given as xL
  const r = {}; for (const k in o) { r[k] = o[k]; if (k.endsWith("L")) { const v = o[k]; r[k.slice(0, -1) + "R"] = [-v[0], v[1], v[2]]; } } return r;
}
function lean(pose, dz) { // shift upper body forward
  ["neck", "head", "shL", "shR"].forEach((k) => { pose[k] = [pose[k][0], pose[k][1], pose[k][2] + dz]; }); return pose;
}

const PLAYER_POSES = [
  ["HOLD", base({ pelvis: [0, 0.8, 0], hipL: [-0.09, 0.8, 0], hipR: [0.09, 0.8, 0],
    haR: [0.15, 1.97, 0.12], elR: [0.25, 1.62, 0.06], haL: [-0.03, 2.0, 0.21], elL: [-0.17, 1.66, 0.12],
    knR: [0.11, 0.44, 0.13], anR: [0.1, 0.08, -0.02], toR: [0.1, 0.03, 0.15], knL: [-0.11, 0.44, 0.11], anL: [-0.1, 0.08, -0.04], toL: [-0.12, 0.03, 0.13] })],
  ["RELEASE", base({ haR: [0.09, 2.22, 0.45], elR: [0.17, 1.86, 0.25], haL: [-0.01, 2.17, 0.42], elL: [-0.1, 1.83, 0.24],
    knR: [0.1, 0.47, 0.02], anR: [0.1, 0.09, -0.05], toR: [0.1, 0.0, 0.08], knL: [-0.1, 0.48, 0.0], anL: [-0.1, 0.1, -0.06], toL: [-0.1, 0.01, 0.07] })],
  ["CELEBRATE", base({ haR: [0.46, 2.0, 0.06], elR: [0.33, 1.64, 0.02], haL: [-0.46, 2.0, 0.06], elL: [-0.33, 1.64, 0.02],
    knR: [0.16, 0.46, 0.04], anR: [0.2, 0.08, -0.02], toR: [0.22, 0.03, 0.15], knL: [-0.16, 0.46, 0.04], anL: [-0.2, 0.08, -0.02], toL: [-0.22, 0.03, 0.15] })],
  ["SAD", lean(base({ head: [0, 1.43, 0.08], haR: [0.09, 1.58, 0.0], elR: [0.3, 1.5, 0.06], haL: [-0.09, 1.58, 0.0], elL: [-0.3, 1.5, 0.06] }), 0.04)],
  ["WAIT", base({})],
];
const DEF_POSES = [
  ["IDLE A", base(sym({ pelvis: [0, 0.8, 0], hipL: [-0.1, 0.8, 0], shL: [-0.19, 1.27, 0.03], neck: [0, 1.31, 0.03], head: [0, 1.45, 0.05],
    haL: [-0.38, 1.47, 0.16], elL: [-0.31, 1.2, 0.06], knL: [-0.18, 0.45, 0.1], anL: [-0.21, 0.08, 0], toL: [-0.22, 0.03, 0.15] }))],
  ["IDLE B", base(sym({ pelvis: [0, 0.77, 0], hipL: [-0.1, 0.77, 0], shL: [-0.19, 1.24, 0.03], neck: [0, 1.28, 0.03], head: [0, 1.42, 0.05],
    haL: [-0.39, 1.42, 0.16], elL: [-0.31, 1.16, 0.06], knL: [-0.18, 0.43, 0.11], anL: [-0.21, 0.08, 0], toL: [-0.22, 0.03, 0.15] }))],
  ["CROUCH", base(sym({ pelvis: [0, 0.64, -0.04], hipL: [-0.1, 0.64, -0.04], neck: [0, 1.12, 0.14], head: [0, 1.26, 0.19], shL: [-0.18, 1.09, 0.13],
    haL: [-0.3, 0.72, -0.2], elL: [-0.26, 0.95, -0.08], knL: [-0.18, 0.4, 0.22], anL: [-0.2, 0.08, 0], toL: [-0.21, 0.03, 0.15] }))],
  ["RISE 1", base(sym({ haL: [-0.22, 1.78, 0.12], elL: [-0.25, 1.52, 0.06], knL: [-0.12, 0.47, 0.06], anL: [-0.12, 0.09, -0.02], toL: [-0.13, 0.02, 0.12] }))],
  ["RISE 2", base(sym({ haL: [-0.15, 2.08, 0.08], elL: [-0.2, 1.77, 0.04], knL: [-0.1, 0.47, 0.01], anL: [-0.1, 0.09, -0.06], toL: [-0.1, 0.0, 0.06] }))],
  ["PEAK", base(sym({ haL: [-0.14, 2.1, 0.2], elL: [-0.18, 1.8, 0.1], knL: [-0.12, 0.56, 0.22], anL: [-0.12, 0.27, 0.02], toL: [-0.12, 0.21, 0.15] }))],
  ["LAND", base(sym({ pelvis: [0, 0.7, -0.02], hipL: [-0.1, 0.7, -0.02], neck: [0, 1.18, 0.08], head: [0, 1.32, 0.12], shL: [-0.18, 1.15, 0.07],
    haL: [-0.52, 1.22, 0.1], elL: [-0.35, 1.2, 0.04], knL: [-0.18, 0.4, 0.2], anL: [-0.2, 0.08, 0], toL: [-0.21, 0.03, 0.15] }))],
];
const DEF_SCALE = 1.12; // the defender is a taller teen

function toWorld(pos, yaw, sc, l) {
  const c = Math.cos(yaw), s = Math.sin(yaw), lx = l[0] * sc, ly = l[1] * sc, lz = l[2] * sc;
  return [pos.x + lx * c + lz * s, (pos.y || 0) + ly, pos.z - lx * s + lz * c];
}
function drawCharacter(pose, pos, yaw, sc, col) {
  const w = {}; for (const k in pose) w[k] = toWorld(pos, yaw, sc, pose[k]);
  const p = {}; for (const k in w) p[k] = P(w[k]);
  const torsoD = depth(w.pelvis), items = [];
  const line = (a, b, wm, color, extra) => {
    const s = (p[a].s + p[b].s) / 2;
    items.push({ d: (depth(w[a]) + depth(w[b])) / 2, svg: `<line x1="${f(p[a].x)}" y1="${f(p[a].y)}" x2="${f(p[b].x)}" y2="${f(p[b].y)}" stroke="${color}" stroke-width="${f(wm * sc * s)}" stroke-linecap="round" ${extra || ""}/>` });
  };
  const side = (k) => depth(w[k]) > torsoD + 0.03;
  ["L", "R"].forEach((S) => {
    const far = side("sh" + S), sk = far ? SKIN_FAR : SKIN;
    line("sh" + S, "el" + S, 0.085, sk); line("el" + S, "ha" + S, 0.07, sk);
    items.push({ d: depth(w["sh" + S]) - 0.01, svg: "" });
    // sleeve
    const m = w["sh" + S].map((v, i) => v + (w["el" + S][i] - v) * 0.4), pm = P(m);
    items.push({ d: (depth(w["sh" + S]) + depth(m)) / 2 - 0.001, svg: `<line x1="${f(p["sh" + S].x)}" y1="${f(p["sh" + S].y)}" x2="${f(pm.x)}" y2="${f(pm.y)}" stroke="${far ? shade(col.jersey) : col.jersey}" stroke-width="${f(0.1 * sc * p["sh" + S].s)}" stroke-linecap="round"/>` });
    const farL = side("hip" + S), skL = farL ? SKIN_FAR : SKIN;
    line("hip" + S, "kn" + S, 0.13, skL); line("kn" + S, "an" + S, 0.1, skL);
    const mt = w["hip" + S].map((v, i) => v + (w["kn" + S][i] - v) * 0.5), pt = P(mt);
    items.push({ d: (depth(w["hip" + S]) + depth(mt)) / 2 - 0.001, svg: `<line x1="${f(p["hip" + S].x)}" y1="${f(p["hip" + S].y)}" x2="${f(pt.x)}" y2="${f(pt.y)}" stroke="${farL ? shade(col.shorts) : col.shorts}" stroke-width="${f(0.15 * sc * p["hip" + S].s)}" stroke-linecap="round"/>` });
    line("an" + S, "to" + S, 0.085, farL ? shade(col.shoe) : col.shoe);
    items.push({ d: depth(w["to" + S]) - 0.002, svg: `<line x1="${f(p["an" + S].x)}" y1="${f(p["an" + S].y + 0.035 * p["an" + S].s)}" x2="${f(p["to" + S].x)}" y2="${f(p["to" + S].y + 0.03 * p["to" + S].s)}" stroke="#f4f4f4" stroke-width="${f(0.025 * p["to" + S].s)}" stroke-linecap="round"/>` });
  });
  // torso + shorts
  const tor = [w.shL, w.shR, w.hipR, w.hipL].map(P);
  items.push({ d: torsoD, svg: `<polygon points="${tor.map((q) => f(q.x) + "," + f(q.y)).join(" ")}" fill="${col.jersey}" stroke="${col.jersey}" stroke-width="${f(0.11 * sc * p.pelvis.s)}" stroke-linejoin="round"/>` });
  // number panel on the back/front for orientation
  line("neck", "head", 0.075, SKIN);
  const hs = p.head.s, hr = 0.105 * sc * hs;
  // hair sits towards the back of the head
  const fwd = toWorld(pos, yaw, sc, [pose.head[0], pose.head[1], pose.head[2] - 0.035]);
  const up = toWorld(pos, yaw, sc, [pose.head[0], pose.head[1] + 0.02, pose.head[2] - 0.03]);
  const pf = P(up), back = depth(fwd) > depth(w.head);
  const hair = `<circle cx="${f(pf.x)}" cy="${f(pf.y)}" r="${f(hr * 0.98)}" fill="${HAIR}"/>`;
  const face = `<circle cx="${f(p.head.x)}" cy="${f(p.head.y)}" r="${f(hr)}" fill="${SKIN}"/>`;
  items.push({ d: depth(w.head), svg: back ? face + hair : hair + face });
  items.sort((a, b) => b.d - a.d);
  return items.map((i) => i.svg).join("");
}
function shade(h, k = 0.72) { const n = parseInt(h.slice(1), 16); return "#" + [16, 8, 0].map((s) => Math.round(((n >> s) & 255) * k).toString(16).padStart(2, "0")).join(""); }

function charSheet(name, poses, pos, yaw, sc, col) {
  const bodies = poses.map(([, pose]) => drawCharacter(pose, pos, yaw, sc, col));
  let bb = { x: 1e9, y: 1e9, X: -1e9, Y: -1e9 };
  bodies.forEach((b) => {
    [...b.matchAll(/(x1|x2|cx)="([-\d.]+)"|(y1|y2|cy)="([-\d.]+)"|points="([^"]+)"/g)].forEach((m) => {
      if (m[1]) { bb.x = Math.min(bb.x, +m[2]); bb.X = Math.max(bb.X, +m[2]); }
      if (m[3]) { bb.y = Math.min(bb.y, +m[4]); bb.Y = Math.max(bb.Y, +m[4]); }
      if (m[5]) m[5].split(" ").forEach((pp) => { const [x, y] = pp.split(",").map(Number); bb.x = Math.min(bb.x, x); bb.X = Math.max(bb.X, x); bb.y = Math.min(bb.y, y); bb.Y = Math.max(bb.Y, y); });
    });
  });
  const pad = 7, left = Math.floor(bb.x - pad), top = Math.floor(bb.y - pad), cw = Math.ceil(bb.X - bb.x + 2 * pad), ch = Math.ceil(bb.Y - bb.y + 2 * pad);
  const body = bodies.map((b, i) => `<g transform="translate(${i * cw - left} ${-top})">${b}</g>`).join("\n");
  fs.writeFileSync(path.join(SH, name), svgDoc(cw * poses.length, ch, body));
  const feet = P([pos.x, 0, pos.z]);
  return { left, top, cw, ch, frames: poses.map((p) => p[0]), feet: { x: +f(feet.x), y: +f(feet.y) }, scale: +f(feet.s) };
}

/* =================== WRITE =================== */
fs.writeFileSync(path.join(SH, "bg-court.svg"), bg());
const hp = hoopParts();
const hb = bboxOfSvg(hp.back), fb = bboxOfSvg(hp.front);
fs.writeFileSync(path.join(SH, "hoop-stand.svg"), svgDoc(hb.w, hb.h, hp.back, `${hb.x} ${hb.y} ${hb.w} ${hb.h}`));
fs.writeFileSync(path.join(SH, "hoop-rim-front.svg"), svgDoc(fb.w, fb.h, hp.front, `${fb.x} ${fb.y} ${fb.w} ${fb.h}`));

const PCOL = { jersey: "#f2f4f7", shorts: "#1d2b4a", shoe: "#ff6a00" };
const player = charSheet("player-sheet.svg", PLAYER_POSES, { x: 0, z: 0 }, 0, 1, PCOL);
const defender = charSheet("defender-sheet.svg", DEF_POSES, Wd.defender, Math.PI, DEF_SCALE, { jersey: "#c8202f", shorts: "#262626", shoe: "#e9e9e9" });
const rYaw = Math.atan2(RIM.x - Wd.rival.x, RIM.z - Wd.rival.z);
const rival = charSheet("rival-sheet.svg", PLAYER_POSES, Wd.rival, rYaw, 0.97, { jersey: "#2b4fa0", shorts: "#141c33", shoe: "#e9e9e9" });

// defender hand centres per frame (local metres, already scaled)
defender.hands = DEF_POSES.map(([, p]) => [0, 1, 2].map((k) => +((p.haL[k] + p.haR[k]) / 2 * DEF_SCALE).toFixed(3)));
defender.yaw = Math.PI; defender.world = Wd.defender; defender.sc = DEF_SCALE;
rival.yaw = rYaw; rival.world = Wd.rival; rival.sc = 0.97;
const rHold = toWorld(Wd.rival, rYaw, 0.97, [Wd.hold.x, Wd.hold.y, Wd.hold.z]);
rival.hold = rHold.map((v) => +v.toFixed(3));
player.world = { x: 0, z: 0 }; player.hold = [Wd.hold.x, Wd.hold.y, Wd.hold.z];
// screen-space guide points for the spec sheets (relative to each cell's top-left)
const rel = (o, q) => ({ x: +f(q.x - o.left), y: +f(q.y - o.top) });
const hp0 = P(player.hold); player.holdScreen = { x: +f(hp0.x), y: +f(hp0.y), r: +f(0.125 * hp0.s) }; player.holdCell = rel(player, hp0);
const rh0 = P(rival.hold); rival.holdScreen = { x: +f(rh0.x), y: +f(rh0.y), r: +f(0.125 * rh0.s) }; rival.holdCell = rel(rival, rh0);
defender.handsCell = defender.hands.map((h) => { const q = P(toWorld(Wd.defender, Math.PI, 1, h)); return Object.assign(rel(defender, q), { r: +f(0.28 * q.s) }); });
player.feetCell = rel(player, player.feet); defender.feetCell = rel(defender, defender.feet); rival.feetCell = rel(rival, rival.feet);
const rimP = P([RIM.x, RIM.y, RIM.z]);
const LAYOUT = {
  horizon: +f(horizonY()),
  player, defender, rival,
  stand: { left: hb.x, top: hb.y, w: hb.w, h: hb.h },
  rimFront: { left: fb.x, top: fb.y, w: fb.w, h: fb.h },
  rimScreen: { x: +f(rimP.x), y: +f(rimP.y), s: +f(rimP.s) },
  cam: { x: CAM.x, y: CAM.y, z: CAM.z, yawDeg: Math.round(CAM.yaw * 180 / Math.PI), pitchDeg: Math.round(CAM.pitch * 180 / Math.PI), F: CAM.F,
    hfovDeg: +(2 * Math.atan(150 / CAM.F) * 180 / Math.PI).toFixed(1) }
};
fs.writeFileSync(path.join(SH, "layout.json"), JSON.stringify(LAYOUT, null, 1));
fs.writeFileSync(path.join(SH, "layout.js"), "/* generated by _build/gen.js */\nwindow.APEX_LAYOUT = " + JSON.stringify(LAYOUT) + ";\n");
const css = (id, o, sheet, n) => `#${id} { left: ${o.left}px; top: ${o.top}px; width: ${o.cw}px; height: ${o.ch}px; background-image: url("${sheet}"); background-size: ${o.cw * n}px ${o.ch}px; }`;
const shadow = (id, o, wM) => { const w = Math.round(wM * o.scale), h = Math.max(4, Math.round(w * 0.3)); return `#${id} { left: ${Math.round(o.feet.x - w / 2)}px; top: ${Math.round(o.feet.y - h / 2)}px; width: ${w}px; height: ${h}px; }`; };
fs.writeFileSync(path.join(SH, "layout.css"), `/* generated by _build/gen.js: resting positions from the 3D camera */
${css("player", player, "player-sheet.svg", 5)}
${css("defender", defender, "defender-sheet.svg", 7)}
${css("rival", rival, "rival-sheet.svg", 5)}
${shadow("plShadow", player, 0.7)}
${shadow("defShadow", defender, 0.75)}
${shadow("rivShadow", rival, 0.65)}
`);
console.log(JSON.stringify({ horizon: LAYOUT.horizon, player: [player.left, player.top, player.cw, player.ch], defender: [defender.left, defender.top, defender.cw, defender.ch], rival: [rival.left, rival.top, rival.cw, rival.ch], stand: LAYOUT.stand, rimFront: LAYOUT.rimFront, cam: LAYOUT.cam }));
