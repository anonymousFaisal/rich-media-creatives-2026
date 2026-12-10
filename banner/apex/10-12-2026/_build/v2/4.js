      // 4. SLOT LOCK v2: the reel spins 10 → 50 and clunks onto 50; the landing splits the cuts open.
      //    Idle: the parts come loose and float on their own, then lock back with a click and sparks, and drift again.
      const fxw = FX($("fxw")), fxb = FX($("fxb"));
      const reel = $("reel"), strip = $("strip"), mbg = $("mbg");
      const ITEM = 82, SEQ = ["10", "20", "30", "40", "50", "10", "20", "30", "40", "50", "20", "30", "40"];
      function build() {
        SEQ.forEach((t) => { const d = document.createElement("div"); d.className = "ri"; d.textContent = t; strip.appendChild(d); });
        const last = document.createElement("div"); last.className = "ri"; last.innerHTML = '<img src="50.png" alt="" class="ri50" />';
        strip.appendChild(last);
        const END = -SEQ.length * ITEM;

        show(cardBg);
        const tl = gsap.timeline({ delay: 0.15, onComplete: idle });
        tl.from(card, { y: 175, duration: 1.05, ease: "power4.out" }, 0)
          .fromTo(mega, { autoAlpha: 0, y: -16, filter: "blur(5px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", clearProps: "filter", duration: 0.65, ease: "power3.out" }, 0.35)
          .fromTo(sale, { autoAlpha: 0, scale: 1.3, filter: "blur(8px)" }, { autoAlpha: 1, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.6, ease: "power3.out" }, 0.47)
          .fromTo([t20a, t20b], { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.5, ease: "power3.out" }, 0.75)
          .from(logo, { autoAlpha: 0, duration: 0.6 }, 0.6)
          // reel spins in already at speed, then decelerates and clunks onto 50
          .fromTo(reel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 0.85);
        let prev = 0;
        tl.fromTo(strip, { y: 0 }, {
          y: END, duration: 2.1, ease: "back.out(1.25)",
          onUpdate() { const y = gsap.getProperty(strip, "y"); const v = Math.abs(y - prev); prev = y; mbg.setAttribute("stdDeviation", "0 " + Math.min(9, v * 0.32).toFixed(2)); },
        }, 0.85);
        const land = 2.75;
        tl.set(mbg, { attr: { stdDeviation: "0 0" } }, land + 0.2)
          // the lock IS the cut: both cuts kick open and snap shut
          .set(reel, { autoAlpha: 0 }, land + 0.25)
          .set(num, { visibility: "visible" }, land + 0.25)
          .add(slash(blade1, CUT1, 0.1, false, 14), land + 0.17)
          .add(slash(blade2, CUT2, 0.1, true, 14), land + 0.17)
          .to(TOPS, { x: along(-1, 3).x, y: along(-1, 3).y, duration: 0.08, ease: "power2.out" }, land + 0.27)
          .to(BOTS, { x: along(1, -3).x, y: along(1, -3).y, duration: 0.08, ease: "power2.out" }, land + 0.27)
          .to([...TOPS, ...BOTS], { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.45)" }, land + 0.37)
          .add(shake(card, 2.2, 0.32), land + 0.27)
          .call(() => clickSparks(8), null, land + 0.27)
          .add(flashPulse(0.06, 0.3), land + 0.27)
          .fromTo([pct, offw], { autoAlpha: 0, y: 12, filter: "blur(3px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", clearProps: "filter", stagger: 0.08, duration: 0.5, ease: "power3.out" }, land + 0.5)
          .fromTo(onsel, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, land + 0.7);
      }
      function clickSparks(n = 6) {
        [CUT1, CUT2].forEach((c, j) => { for (let i = 0; i < n; i++) { const f = rr(0.1, 0.9), sp = rr(40, 110), sd = rr(-1, 1), sg = j ? -1 : 1;
          fxw.add({ shape: "spark", x: c.x0 + (c.x1 - c.x0) * f, y: c.y0 + (c.y1 - c.y0) * f, vx: (DIR.x * sg + UP.x * sd) * sp, vy: (DIR.y * sg + UP.y * sd) * sp, ay: 240, drag: 2.5, life: rr(0.2, 0.45), size: rr(0.5, 0.9), len: 0.03, c: i % 2 ? "255,200,140" : "255,236,210" }); } });
      }
      // each part has its own resting offset when loose (spread along and away from the cuts)
      const LOOSE = new Map([[SL.t5, along(-2.6, 2.4)], [SL.t0, along(-1.4, 2.8)], [SL.m5, along(-0.8, 0.4)], [SL.m0, along(0.8, 0.2)], [SL.b5, along(1.6, -2.6)], [SL.b0, along(2.8, -2.2)]]);
      function idle() {
        // every part hovers on its own path (xPercent/yPercent/rotation), so it feels physically present
        SLICES.forEach((s) => hover(s, 0.9, 1.1, [1.6, 2.6]));
        // faint light motes over the red
        every(0.5, () => fxb.add({ shape: "glow", x: rr(0, 300), y: rr(0, 250), vx: rr(-3, 3), vy: rr(-5, -2), life: rr(3, 5), size: rr(1.2, 2.2), a: rr(0.2, 0.45), fi: 1.2, fo: 1.2, c: "255,230,220" }));
        // cycle: come loose → float → magnetic re-lock (with a click) → loose again
        every(6.5, () => {
          const tl = gsap.timeline();
          SLICES.forEach((s) => tl.to(s, { x: LOOSE.get(s).x, y: LOOSE.get(s).y, duration: 1.6, ease: "sine.inOut" }, rr(0, 0.25)));
          tl.to(SLICES, { x: 0, y: 0, duration: 0.2, ease: "power3.in" }, 4.6)
            .call(() => clickSparks(5), null, 4.8)
            .add(shake(card, 1.2, 0.22), 4.8)
            .to(numAnim, { y: -2.5, duration: 0.1, ease: "power2.out" }, 4.8)
            .to(numAnim, { y: 0, duration: 0.6, ease: "bounce.out" }, 4.9)
            .add(sheen(saleFx, 0.95), 5.1);
        }, 0.6);
      }
