      // 1. KATANA CUT v2: the 50 slams down, the camera leans in, two sword arcs slice it with sparks and molten edges,
      //    the pieces slide apart in slow motion with real depth, then slam back. Idle: it keeps getting re-slashed, embers drift.
      const fxb = FX($("fxb")), fxw = FX($("fxw"));
      const vig = $("vig");
      const SW = [$("sw1"), $("sw2")].map((g) => ({ g, paths: [...g.querySelectorAll("path")], L: g.querySelector("path").getTotalLength() }));
      const C50o = `${C50.x}px ${C50.y}px`;
      function swoosh(i, dur = 0.2, alpha = 1, width = 1) {
        const s = SW[i], S = s.L * 0.5;
        const tl = gsap.timeline();
        tl.set(s.g, { opacity: alpha, scale: 1 })
          .set(s.paths, { strokeDasharray: `${S} ${s.L + S}`, strokeDashoffset: S, attr: { "stroke-width": (k, el) => (el.classList.contains("swg") ? 5 : 1.6) * width } })
          .to(s.paths, { strokeDashoffset: -s.L, duration: dur, ease: "none" });
        return tl;
      }
      // sparks fly off where the blade crosses the digits
      function sparks(c, n, sign = 1, power = 1) {
        for (let i = 0; i < n; i++) {
          const f = rr(0.05, 0.95), x = c.x0 + (c.x1 - c.x0) * f, y = c.y0 + (c.y1 - c.y0) * f;
          const sp = rr(60, 200) * power, sd = rr(-0.9, 0.9);
          fxw.add({ shape: "spark", x, y, vx: (DIR.x * sign + UP.x * sd) * sp, vy: (DIR.y * sign + UP.y * sd) * sp, ay: 300, drag: 2,
            life: rr(0.25, 0.65), size: rr(0.6, 1.2), len: 0.03, c: ["255,214,150", "255,170,90", "255,236,210"][i % 3] });
        }
      }
      function sparksTimed(tl, c, at, dur, n, sign) {
        // spark bursts follow the blade head across the 50
        for (let k = 0; k < 4; k++) tl.call(() => sparks(c, Math.ceil(n / 4), sign), null, at + dur * (0.38 + k * 0.06));
      }
      const shadowOn = { filter: "drop-shadow(0px 3px 2.5px rgba(90,0,12,0.38))" };
      const shadowOff = { filter: "drop-shadow(0px 0px 0px rgba(90,0,12,0))" };

      function build() {
        show(cardBg);
        gsap.set([...TOPS, ...BOTS], shadowOff);
        const tl = gsap.timeline({ delay: 0.15, onComplete: idle });
        tl.from(card, { y: 185, rotation: -2.5, transformOrigin: "150px 250px", duration: 1.1, ease: "power4.out" }, 0)
          .from(logo, { autoAlpha: 0, y: -8, duration: 0.7, ease: "power2.out" }, 0.2)
          .fromTo(mega, { autoAlpha: 0, y: -14, scale: 0.92, filter: "blur(6px)" }, { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.75, ease: "power3.out" }, 0.45)
          .fromTo(sale, { autoAlpha: 0, scale: 1.35, filter: "blur(9px)" }, { autoAlpha: 1, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.65, ease: "power3.out" }, 0.58)
          .fromTo([t20a, t20b], { autoAlpha: 0, y: 10, filter: "blur(3px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", clearProps: "filter", stagger: 0.08, duration: 0.5, ease: "power3.out" }, 0.95)
          .fromTo(n50, { autoAlpha: 0, scale: 2.3, filter: "blur(10px)" }, { autoAlpha: 1, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.42, ease: "power4.in" }, 1.2)
          .add(shake(card, 2.6, 0.36), 1.62)
          .call(() => fxw.add({ shape: "ring", x: C50.x, y: C50.y, size: 30, grow: 120, sy: 0.7, life: 0.5, a: 0.2, c: "120,0,15", lw: 1.4 }), null, 1.62)

          // anticipation: the camera leans in, the room darkens
          .to(world, { scale: 1.14, transformOrigin: C50o, duration: 0.6, ease: "power2.in" }, 1.75)
          .to(vig, { opacity: 0.55, duration: 0.6, ease: "power2.in" }, 1.75)
          .to(world, { scale: 1.19, duration: 1.15, ease: "sine.inOut" }, 2.35);

        // SLASH 1 along the upper cut
        const s1 = 2.32;
        tl.add(swoosh(0, 0.2), s1);
        sparksTimed(tl, CUT1, s1, 0.2, 26, 1);
        tl.set(n50, { autoAlpha: 0 }, s1 + 0.09)
          .set(num, { visibility: "visible" }, s1 + 0.09)
          .add(slash(blade1, CUT1, 0.04, false, 6), s1 + 0.08)
          .add(shake(card, 1.6, 0.25), s1 + 0.1)
          .to(TOPS, { x: along(-9, 2.8).x, y: along(-9, 2.8).y, rotation: -2.2, ...shadowOn, duration: 1.0, ease: "power2.out" }, s1 + 0.16);

        // SLASH 2 back along the lower cut
        const s2 = 2.78;
        tl.add(swoosh(1, 0.2), s2);
        sparksTimed(tl, CUT2, s2, 0.2, 26, -1);
        tl.add(slash(blade2, CUT2, 0.04, true, 6), s2 + 0.08)
          .add(shake(card, 1.6, 0.25), s2 + 0.1)
          .to(BOTS, { x: along(9, -2.8).x, y: along(9, -2.8).y, rotation: 2.2, ...shadowOn, duration: 1.0, ease: "power2.out" }, s2 + 0.16)
          .to(MIDS, { x: along(-1.5, 0).x, y: along(-1.5, 0).y, duration: 0.8, ease: "power2.out" }, s2 + 0.16);

        // release: camera pulls out, the pieces slam back together
        const snap = 3.62;
        tl.to(world, { scale: 1, duration: 0.55, ease: "power3.out" }, snap - 0.1)
          .to(vig, { opacity: 0, duration: 0.6 }, snap - 0.1)
          .to(SLICES, { x: 0, y: 0, rotation: 0, duration: 0.17, ease: "power4.in" }, snap)
          .to([...TOPS, ...BOTS], { ...shadowOff, duration: 0.17, clearProps: "filter" }, snap)
          .add(shake(card, 3, 0.35), snap + 0.17)
          .add(flashPulse(0.06, 0.3), snap + 0.17)
          .call(() => {
            fxw.add({ shape: "ring", x: C50.x, y: C50.y, size: 36, grow: 150, sy: 0.72, life: 0.55, a: 0.22, c: "120,0,15", lw: 1.6 });
            sparks(CUT1, 8, 1, 0.6); sparks(CUT2, 8, -1, 0.6);
          }, null, snap + 0.17)
          .fromTo([pct, offw], { autoAlpha: 0, y: 12, filter: "blur(3px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", clearProps: "filter", stagger: 0.08, duration: 0.5, ease: "power3.out" }, snap + 0.3)
          .fromTo(onsel, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, snap + 0.5);
      }

      function idle() {
        // embers drifting up off the red
        every(0.32, () => fxb.add({ shape: "glow", x: rr(0, 300), y: 256, vy: rr(-14, -26), wob: rr(4, 10), wf: rr(0.7, 1.5),
          life: rr(5, 8), size: rr(1.4, 2.8), a: rr(0.35, 0.7), fi: 1, fo: 1.5, c: "255,196,140" }));
        // the blade keeps coming back: alternate cuts, pieces kick and settle
        let n = 0;
        every(4.6, () => {
          const up = n++ % 2 === 0, c = up ? CUT1 : CUT2, set = up ? TOPS : BOTS, v = up ? along(-3, 1.2) : along(3, -1.2);
          const tl = gsap.timeline();
          tl.add(swoosh(up ? 0 : 1, 0.22, 0.65, 0.7), 0);
          tl.call(() => sparks(c, 9, up ? 1 : -1, 0.7), null, 0.09);
          tl.to(set, { x: v.x, y: v.y, rotation: up ? -0.8 : 0.8, ...shadowOn, duration: 0.25, ease: "power2.out" }, 0.1)
            .to(set, { x: 0, y: 0, rotation: 0, ...shadowOff, duration: 0.9, ease: "elastic.out(1, 0.45)" }, 0.75);
          if (n % 2 === 0) tl.add(sheen(saleFx, 0.95), 1.1);
        }, 1.2);
      }
