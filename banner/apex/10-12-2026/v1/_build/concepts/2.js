      // 2. SHATTER ASSEMBLY: the six shards drift in slow motion, then snap together into the 50.
      function build() {
        Bokeh($("bokeh"), 14);
        show(cardBg, num);
        const tl = gsap.timeline({ delay: 0.15, onComplete: idle });
        tl.fromTo(cardBg, { autoAlpha: 0, y: 26, scale: 0.94, transformOrigin: "50% 30%" }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out" }, 0);

        const order = [SL.t5, SL.t0, SL.m0, SL.m5, SL.b0, SL.b5];
        order.forEach((s, i) => {
          const c = SC[s.id], dx = c[0] - C50.x, dy = c[1] - C50.y, d = Math.hypot(dx, dy) || 1;
          const dist = rr(58, 78), rot = rr(-38, 38) || 20, sc = rr(1.7, 2.4);
          const sx = (dx / d) * dist + rr(-10, 10), sy = (dy / d) * dist * 0.8 + rr(-8, 8);
          // phase A: shards float in from out of focus, in slow motion
          tl.fromTo(s,
            { x: sx, y: sy, rotation: rot, scale: sc, autoAlpha: 0, filter: "blur(7px)" },
            { x: sx * 0.5, y: sy * 0.5, rotation: rot * 0.55, scale: 1 + (sc - 1) * 0.45, autoAlpha: 1, filter: "blur(1.5px)", duration: 1.0, ease: "sine.out" },
            0.3 + i * 0.07);
          // phase B: they snap home
          tl.to(s, { x: 0, y: 0, rotation: 0, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.3, ease: "power4.in" }, 1.42 + i * 0.022);
        });
        const hit = 1.84;
        tl.add(shake(card, 2.4, 0.38), hit)
          .fromTo(numAnim, { filter: "brightness(1.7)" }, { filter: "brightness(1)", clearProps: "filter", duration: 0.5, ease: "power2.out", immediateRender: false }, hit)
          .fromTo(cardBg, { scale: 1.025 }, { scale: 1, duration: 0.5, ease: "power2.out", immediateRender: false }, hit)
          .add(glintRun(glint1, CUT1, 0.42), hit)
          .add(glintRun(glint2, CUT2, 0.42, true), hit + 0.05)
          .fromTo([t20a, t20b], { autoAlpha: 0, y: -12, filter: "blur(3px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", clearProps: "filter", stagger: 0.07, duration: 0.55, ease: "power3.out" }, hit + 0.12)
          .fromTo([pct, offw], { autoAlpha: 0, y: 12, filter: "blur(3px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", clearProps: "filter", stagger: 0.07, duration: 0.55, ease: "power3.out" }, hit + 0.16)
          .fromTo(onsel, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, hit + 0.36)
          .fromTo(mega, { autoAlpha: 0, y: -26, scale: 1.12, filter: "blur(6px)" }, { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.8, ease: "power3.out" }, hit + 0.22)
          .fromTo(sale, { autoAlpha: 0, y: -18, scale: 1.2, filter: "blur(8px)" }, { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.8, ease: "power3.out" }, hit + 0.34)
          .from(logo, { autoAlpha: 0, duration: 0.6 }, hit + 0.6);
      }

      function idle() {
        // shards hover on a magnetic field, never quite still
        SLICES.forEach((s) => gsap.to(s, { x: rr(-0.7, 0.7), y: rr(-0.7, 0.7), rotation: rr(-0.5, 0.5), duration: rr(1.5, 2.4), ease: "sine.inOut", yoyo: true, repeat: -1 }));
        gsap.timeline({ repeat: -1, repeatDelay: 2.6, delay: 0.4 })
          .add(sheen(n50Fx, 0.95))
          .add(sheen(saleFx, 1), 0.7);
      }
