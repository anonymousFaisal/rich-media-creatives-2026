      // 5. IMPACT: SALE slams into frame from the camera, shockwave + dust, the card swings up on a hinge, the 50 stamps down.
      const vig = $("vig"), rays = $("rays"), ring = $("ring");
      const dust = (() => {
        const cv = $("dust"), ctx = cv.getContext("2d"); cv.width = 600; cv.height = 500; // # BANNER SIZE x2
        const P = [];
        gsap.ticker.add((t, dt) => {
          const s = dt / 1000;
          ctx.setTransform(2, 0, 0, 2, 0, 0); ctx.clearRect(0, 0, 300, 250);
          for (let i = P.length - 1; i >= 0; i--) {
            const p = P[i]; p.life -= s; if (p.life <= 0) { P.splice(i, 1); continue; }
            p.vx *= 1 - 2.2 * s; p.vy = p.vy * (1 - 2.2 * s) + 40 * s; p.x += p.vx * s; p.y += p.vy * s;
            const a = Math.min(1, p.life / p.max * 1.6) * p.a;
            ctx.fillStyle = `rgba(255,${p.g},${p.b},${a})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill();
          }
        });
        return (x, y, n, w, power) => { for (let i = 0; i < n; i++) { const ang = rr(-Math.PI, 0) ; const sp = rr(0.3, 1) * power; P.push({ x: x + rr(-w, w), y: y + rr(-3, 3), vx: Math.cos(ang) * sp * 1.6, vy: Math.sin(ang) * sp * 0.7, r: rr(0.4, 1.3), a: rr(0.45, 0.9), g: Math.round(rr(220, 245)), b: Math.round(rr(190, 225)), life: rr(0.5, 1.1), max: 1.1 }); } };
      })();
      function build() {
        show(cardBg, num);
        gsap.set(world, { scale: 1.06, transformOrigin: "150px 110px" });
        gsap.set(ring, { xPercent: -50, yPercent: -50 });
        const tl = gsap.timeline({ delay: 0.2, onComplete: idle });
        tl.to(vig, { opacity: 0, duration: 2.2, ease: "power1.inOut" }, 0.35)
          // SALE from the camera
          .fromTo(sale, { autoAlpha: 0, scale: 3.6, filter: "blur(14px)" }, { autoAlpha: 1, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.42, ease: "power4.in" }, 0.1);
        const h1 = 0.52;
        tl.add(shake(world, 5, 0.5, 10), h1)
          .fromTo(ring, { scaleX: 0.3, scaleY: 0.2, opacity: 0.9 }, { scaleX: 6.5, scaleY: 2.6, opacity: 0, duration: 0.9, ease: "power2.out", immediateRender: false }, h1)
          .add(() => dust(156, 87, 46, 62, 120), h1)
          .fromTo(sale, { filter: "brightness(1.6)" }, { filter: "brightness(1)", clearProps: "filter", duration: 0.5, immediateRender: false }, h1)
          .to(world, { scale: 1, duration: 2.6, ease: "power2.out" }, h1)
          .fromTo(rays, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 1.4, ease: "power2.out" }, h1)
          // MEGA, a lighter hit
          .fromTo(mega, { autoAlpha: 0, scale: 2.4, filter: "blur(9px)" }, { autoAlpha: 1, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.32, ease: "power4.in" }, 0.7)
          .add(shake(world, 2.2, 0.3), 1.02)
          .add(() => dust(150, 52, 16, 30, 70), 1.02)
          // the card swings up on a hinge at the bottom edge
          .fromTo(card, { rotationX: 82, transformPerspective: 520, transformOrigin: "150px 250px", autoAlpha: 0 }, { rotationX: 0, autoAlpha: 1, duration: 1, ease: "back.out(1.35)" }, 1.1)
          .fromTo([t20a, t20b], { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, stagger: 0.07, duration: 0.45, ease: "power3.out" }, 1.6)
          // 50 stamps down
          .fromTo(numAnim, { autoAlpha: 0, scale: 2, filter: "blur(9px)" }, { autoAlpha: 1, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.32, ease: "power4.in" }, 1.75);
        const h2 = 2.07;
        tl.add(shake(world, 3, 0.36), h2)
          .fromTo(cardBg, { scale: 1.03 }, { scale: 1, duration: 0.45, ease: "power2.out", immediateRender: false }, h2)
          .add(glintRun(glint1, CUT1, 0.42), h2)
          .add(glintRun(glint2, CUT2, 0.42, true), h2 + 0.05)
          .fromTo([pct, offw], { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, stagger: 0.07, duration: 0.5, ease: "power3.out" }, h2 + 0.12)
          .fromTo(onsel, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, h2 + 0.3)
          .from(logo, { autoAlpha: 0, scale: 0.8, transformOrigin: "50% 50%", duration: 0.6, ease: "power2.out" }, h2 + 0.35);
      }
      function idle() {
        gsap.to(rays, { rotation: 360, duration: 48, ease: "none", repeat: -1 });
        // SALE heartbeat + sheen
        gsap.timeline({ repeat: -1, repeatDelay: 2.4, delay: 0.5 })
          .to([sale, saleFx], { scale: 1.045, transformOrigin: "52% 66%", duration: 0.16, ease: "power2.out" })
          .to([sale, saleFx], { scale: 1, duration: 0.5, ease: "power2.inOut" })
          .add(sheen(saleFx, 0.85), 0.05)
          .add(sheen(n50Fx, 0.85), 0.55);
      }
