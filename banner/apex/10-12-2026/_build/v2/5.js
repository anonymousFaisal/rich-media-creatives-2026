      // 5. IMPACT v2: SALE punches in from behind the camera with motion trails; impact = chromatic split, flare,
      //    shockwave, flying debris. MEGA lands, the card swings up, the 50 stamps with a pressure ring.
      //    Idle: SALE heartbeat sending out shock rings, embers rising behind the headline, slow light rays.
      const vig = $("vig"), rays = $("rays"), flare = $("flare");
      const g1 = $("saleG1"), g2 = $("saleG2"), cR = $("saleR"), cB = $("saleB");
      const fxb = FX($("fxb")), fxw = FX($("fxw"));
      const SC_ = { x: 156, y: 66 }; // SALE centre
      function debris(x, y, n, w, power) {
        for (let i = 0; i < n; i++) {
          const ang = rr(-Math.PI * 0.95, -Math.PI * 0.05), sp = rr(0.35, 1) * power, chip = i % 3 !== 0;
          fxw.add({ shape: chip ? "chip" : "dot", x: x + rr(-w, w), y: y + rr(-4, 4), vx: Math.cos(ang) * sp * 1.5, vy: Math.sin(ang) * sp,
            ay: 260, drag: 1.4, vr: rr(-14, 14), size: chip ? rr(0.8, 1.9) : rr(0.4, 1), life: rr(0.7, 1.4), a: rr(0.7, 1), fo: 3,
            c: chip ? ["150,14,28", "232,196,100", "255,238,214", "190,24,40"][i % 4] : "255,240,220" });
        }
      }
      const ring = (x, y, size, grow, sy, a, c = "255,232,205", life = 0.8, lw = 1.2) => fxw.add({ shape: "ring", x, y, size, grow, sy, life, a, c, lw, fo: 1.6 });

      function build() {
        show(cardBg, num);
        gsap.set(world, { scale: 1.07, transformOrigin: "150px 110px" });
        const tl = gsap.timeline({ delay: 0.2, onComplete: idle });
        tl.to(vig, { opacity: 0, duration: 2.4, ease: "power1.inOut" }, 0.4);
        // SALE from the camera, with two lagging motion ghosts
        const into = { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 0.42, ease: "power4.in" };
        tl.fromTo(sale, { autoAlpha: 0, scale: 3.8, filter: "blur(14px)" }, { ...into, clearProps: "filter" }, 0.1)
          .fromTo(g1, { autoAlpha: 0, scale: 4.4, filter: "blur(16px)" }, { ...into, autoAlpha: 0.35 }, 0.14)
          .fromTo(g2, { autoAlpha: 0, scale: 5, filter: "blur(18px)" }, { ...into, autoAlpha: 0.18 }, 0.18)
          .set([g1, g2], { autoAlpha: 0 }, 0.6);
        const h1 = 0.52;
        tl.add(shake(world, 5.5, 0.55, 11), h1)
          // chromatic split
          .fromTo(cR, { autoAlpha: 0.75, x: -4 }, { autoAlpha: 0, x: 0, duration: 0.35, ease: "power2.out", immediateRender: false }, h1)
          .fromTo(cB, { autoAlpha: 0.75, x: 4 }, { autoAlpha: 0, x: 0, duration: 0.35, ease: "power2.out", immediateRender: false }, h1)
          .fromTo(flare, { opacity: 1, scale: 0.6 }, { opacity: 0, scale: 1.6, duration: 0.7, ease: "power2.out", immediateRender: false }, h1)
          .fromTo(sale, { filter: "brightness(1.7)" }, { filter: "brightness(1)", clearProps: "filter", duration: 0.5, immediateRender: false }, h1)
          .call(() => { ring(SC_.x, SC_.y, 14, 330, 0.42, 0.7); ring(SC_.x, SC_.y, 8, 200, 0.42, 0.35, "255,210,160", 0.9, 2.5); debris(SC_.x, 86, 42, 60, 150); }, null, h1)
          .to(world, { scale: 1, duration: 2.6, ease: "power2.out" }, h1)
          .fromTo(rays, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 1.4, ease: "power2.out" }, h1)
          // MEGA, a lighter hit
          .fromTo(mega, { autoAlpha: 0, scale: 2.4, filter: "blur(9px)" }, { autoAlpha: 1, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.32, ease: "power4.in" }, 0.72)
          .add(shake(world, 2.4, 0.3), 1.04)
          .call(() => { ring(155, 42, 10, 180, 0.4, 0.4); debris(155, 52, 14, 30, 90); }, null, 1.04)
          // the card swings up on a hinge
          .fromTo(card, { rotationX: 82, transformPerspective: 520, transformOrigin: "150px 250px", autoAlpha: 0 }, { rotationX: 0, autoAlpha: 1, duration: 1, ease: "back.out(1.35)" }, 1.1)
          .fromTo([t20a, t20b], { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, stagger: 0.07, duration: 0.45, ease: "power3.out" }, 1.6)
          // the 50 stamps
          .fromTo(numAnim, { autoAlpha: 0, scale: 2.1, filter: "blur(9px)" }, { autoAlpha: 1, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.32, ease: "power4.in" }, 1.75);
        const h2 = 2.07;
        tl.add(shake(world, 3.2, 0.38), h2)
          .fromTo(cardBg, { scaleY: 0.975, scaleX: 1.01, transformOrigin: "50% 40%" }, { scaleY: 1, scaleX: 1, duration: 0.5, ease: "elastic.out(1, 0.4)", immediateRender: false }, h2)
          .call(() => {
            ring(C50.x, C50.y, 30, 150, 0.7, 0.2, "120,0,15", 0.6, 2.2);
            ring(C50.x, C50.y, 20, 90, 0.7, 0.12, "120,0,15", 0.7, 1.4);
            for (let i = 0; i < 16; i++) { const a = rr(0, 6.28), sp = rr(30, 80);
              fxw.add({ shape: "dot", x: C50.x + Math.cos(a) * 40, y: C50.y + Math.sin(a) * 26, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * 0.7, drag: 3, life: rr(0.4, 0.8), size: rr(0.5, 1), a: 0.5, c: "170,40,50" }); }
          }, null, h2)
          .fromTo([pct, offw], { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, stagger: 0.07, duration: 0.5, ease: "power3.out" }, h2 + 0.12)
          .fromTo(onsel, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, h2 + 0.3)
          .from(logo, { autoAlpha: 0, scale: 0.8, transformOrigin: "50% 50%", duration: 0.6, ease: "power2.out" }, h2 + 0.35);
      }

      function idle() {
        gsap.to(rays, { rotation: 360, duration: 48, ease: "none", repeat: -1 });
        // embers rising from behind the headline
        every(0.18, () => fxb.add({ shape: "glow", x: SC_.x + rr(-80, 80), y: rr(80, 100), vy: rr(-16, -30), vx: rr(-5, 5), wob: rr(4, 9), life: rr(2.5, 4), size: rr(1.2, 2.6), a: rr(0.35, 0.7), fi: 0.5, fo: 1.5, c: "255,205,140" }));
        // heartbeat: SALE pulses and sends a soft shock ring; every other beat the 50 answers
        let n = 0;
        every(3, () => {
          const odd = n++ % 2;
          const tl = gsap.timeline();
          tl.to([sale, saleFx], { scale: 1.05, transformOrigin: "52% 66%", duration: 0.14, ease: "power2.out" })
            .to([sale, saleFx], { scale: 1, duration: 0.55, ease: "power2.inOut" })
            .call(() => { ring(SC_.x, SC_.y, 16, 150, 0.42, 0.35); debris(SC_.x, 86, 6, 50, 50); }, null, 0.12)
            .add(sheen(saleFx, 0.8), 0.05);
          if (odd) tl.to(numAnim, { scale: 1.035, duration: 0.12, ease: "power2.out" }, 0.45)
            .to(numAnim, { scale: 1, duration: 0.5, ease: "elastic.out(1, 0.4)" }, 0.57)
            .call(() => ring(C50.x, C50.y, 30, 90, 0.7, 0.14, "120,0,15", 0.5, 1.2), null, 0.57);
        }, 0.4);
      }
