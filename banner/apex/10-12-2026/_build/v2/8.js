      // 8. SCRATCH & REVEAL (new): the offer card arrives sealed under a gold scratch-off foil. A glint runs across it,
      //    then it is scratched away in quick strokes, gold flakes flying; the last of the foil crumbles off.
      //    Idle: gold flakes drift down and flip in the light; sheens on SALE and the 50.
      const foil = $("foil"), fctx = foil.getContext("2d"), FG = $("foilGlint");
      const FW = 150, FH = 139, FX0 = 76, FY0 = 106; // foil box (banner px)
      const fxw = FX($("fxw"));
      function paintFoil() {
        foil.width = FW * 2; foil.height = FH * 2;
        const c = fctx; c.setTransform(2, 0, 0, 2, 0, 0);
        c.save(); c.beginPath(); c.roundRect(0, 0, FW, FH, 8); c.clip();
        const g = c.createLinearGradient(0, 0, FW, FH);
        [[0, "#7c5c18"], [0.17, "#e8cd72"], [0.31, "#a98026"], [0.48, "#fbeeb2"], [0.6, "#b48b2d"], [0.78, "#e9cb68"], [1, "#86661d"]].forEach(([o, col]) => g.addColorStop(o, col));
        c.fillStyle = g; c.fillRect(0, 0, FW, FH);
        // brushed metal
        for (let i = 0; i < 260; i++) {
          c.strokeStyle = rnd() < 0.5 ? `rgba(255,255,255,${rr(0.03, 0.1)})` : `rgba(60,40,0,${rr(0.03, 0.09)})`;
          c.lineWidth = rr(0.3, 0.8); const y = rr(-40, FH + 40);
          c.beginPath(); c.moveTo(-10, y); c.lineTo(FW + 10, y - FW * 0.45); c.stroke();
        }
        // printed % pattern
        c.font = "900 12px Arial, sans-serif"; c.fillStyle = "rgba(110,80,15,0.2)";
        c.save(); c.translate(FW / 2, FH / 2); c.rotate(RAD);
        for (let y = -110; y < 110; y += 18) for (let x = -130 + ((y / 18) % 2) * 11; x < 130; x += 22) c.fillText("%", x, y);
        c.restore();
        // grain
        for (let i = 0; i < 1800; i++) { c.fillStyle = `rgba(${rnd() < 0.5 ? "255,250,220" : "70,45,0"},${rr(0.04, 0.16)})`; c.fillRect(rr(0, FW), rr(0, FH), 0.6, 0.6); }
        c.restore();
        // embossed rim
        c.lineWidth = 1; c.strokeStyle = "rgba(255,246,200,0.55)"; c.beginPath(); c.roundRect(0.75, 0.75, FW - 1.5, FH - 1.5, 7.5); c.stroke();
        c.strokeStyle = "rgba(90,60,0,0.35)"; c.beginPath(); c.roundRect(2.2, 2.2, FW - 4.4, FH - 4.4, 6.5); c.stroke();
      }
      // a rough coin stroke: erase along the segment and shed flakes
      function scratchTo(x0, y0, x1, y1) {
        const c = fctx, d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(d / 2));
        c.save(); c.globalCompositeOperation = "destination-out";
        for (let i = 1; i <= n; i++) {
          const x = x0 + ((x1 - x0) * i) / n, y = y0 + ((y1 - y0) * i) / n;
          c.beginPath(); c.arc(x, y, rr(8, 10.5), 0, 6.2832); c.fill();
          if (rnd() < 0.5) { c.beginPath(); c.arc(x + rr(-11, 11), y + rr(-11, 11), rr(1, 3), 0, 6.2832); c.fill(); }
        }
        c.restore();
        if (rnd() < 0.9) for (let k = 0; k < 2; k++) {
          const vx = (x1 - x0) / (d || 1);
          fxw.add({ shape: "flake", x: FX0 + x1 + rr(-6, 6), y: FY0 + y1 + rr(-6, 6), vx: vx * rr(40, 110) + rr(-30, 30), vy: rr(-70, -20), ay: 320, drag: 1.2,
            vr: rr(-18, 18), size: rr(0.8, 2), life: rr(0.6, 1.1), fo: 3, c: "236,200,104" });
        }
      }
      // zig-zag scratch path across the foil
      const PATH = [];
      for (let r = 0; r < 8; r++) {
        const y = 10 + r * 17.5, l2r = r % 2 === 0;
        PATH.push([l2r ? 6 : 144, y + rr(-2, 2)], [l2r ? 144 : 6, y + 9 + rr(-2, 2)]);
      }
      const LENS = PATH.slice(1).map((p, i) => Math.hypot(p[0] - PATH[i][0], p[1] - PATH[i][1]));
      const TOTAL = LENS.reduce((a, b) => a + b, 0);
      const pointAt = (dist) => { for (let i = 0; i < LENS.length; i++) { if (dist <= LENS[i]) { const k = dist / LENS[i]; return [PATH[i][0] + (PATH[i + 1][0] - PATH[i][0]) * k, PATH[i][1] + (PATH[i + 1][1] - PATH[i][1]) * k]; } dist -= LENS[i]; } return PATH[PATH.length - 1]; };

      function build() {
        paintFoil();
        show(cardBg, t20a, t20b, num, pct, offw, onsel);
        const tl = gsap.timeline({ delay: 0.15, onComplete: idle });
        tl.from(card, { y: 180, rotation: -2, transformOrigin: "150px 250px", duration: 1.1, ease: "power4.out" }, 0)
          .fromTo(mega, { autoAlpha: 0, y: -14, filter: "blur(6px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", clearProps: "filter", duration: 0.75, ease: "power3.out" }, 0.4)
          .fromTo(sale, { autoAlpha: 0, scale: 1.3, filter: "blur(8px)" }, { autoAlpha: 1, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.7, ease: "power3.out" }, 0.52)
          .from(logo, { autoAlpha: 0, duration: 0.6 }, 0.6)
          // anticipation: light rakes across the foil
          .fromTo(FG, { backgroundPosition: "100% 0" }, { backgroundPosition: "0% 0", duration: 0.8, ease: "power1.inOut" }, 1.0);
        // the scratch
        const pr = { d: 0 }; let last = PATH[0];
        tl.to(pr, { d: TOTAL, duration: 1.7, ease: "power1.inOut", onUpdate: () => { const p = pointAt(pr.d); scratchTo(last[0], last[1], p[0], p[1]); last = p; } }, 1.7);
        // the rest crumbles away
        const cr = 3.45;
        tl.call(() => {
          for (let i = 0; i < 70; i++) fxw.add({ shape: "flake", x: FX0 + rr(4, FW - 4), y: FY0 + rr(4, FH - 4), vx: rr(-50, 50), vy: rr(-80, -10), ay: 300, drag: 1,
            vr: rr(-16, 16), size: rr(0.8, 2.2), life: rr(0.7, 1.3), fo: 3, c: "236,200,104" });
        }, null, cr)
          .to([foil, FG], { opacity: 0, duration: 0.35, ease: "power1.in" }, cr)
          .fromTo(numAnim, { scale: 1.08 }, { scale: 1, duration: 0.6, ease: "back.out(2.5)", immediateRender: false }, cr + 0.15)
          .add(shake(card, 1.4, 0.25), cr + 0.15)
          .add(sheen(n50Fx, 0.9), cr + 0.4)
          .add(sheen(saleFx, 0.9), cr + 0.7);
      }
      function idle() {
        // gold flakes drift down across the KV, flipping in the light
        every(0.45, () => fxw.add({ shape: "flake", x: rr(0, 300), y: -6, vy: rr(9, 18), vx: rr(-3, 3), wob: rr(6, 14), wf: rr(0.6, 1.3), vr: rr(-2.5, 2.5), size: rr(1.1, 2.3), life: 22, a: rr(0.7, 0.95), fi: 0.8, fo: 8, c: "236,200,104",
          upd: (p) => p.y < 262 }));
        every(4.2, () => gsap.timeline().add(sheen(saleFx, 0.9)).add(sheen(n50Fx, 0.9), 0.5), 1.2);
      }
