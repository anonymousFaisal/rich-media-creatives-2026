      // 3. LIQUID FILL (new): the 50 starts as an empty glass silhouette; red liquid rises inside it with a living
      //    surface and bubbles, sloshes and settles. Idle: bubbles keep rising and the surface sloshes now and then.
      const fxc = FX($("fxc")), fxb = FX($("fxb"));
      const surf = $("surf");
      const W = { L: 200, A: 0, ph: 0, on: false };
      const X0 = 98, X1 = 202;
      const waveY = (X) => W.L + W.A * Math.sin(X * 0.105 + W.ph) + W.A * 0.45 * Math.sin(X * 0.23 - W.ph * 1.4);
      function renderWave() {
        if (!W.on) return;
        const pts = [], line = [];
        for (let X = X0; X <= X1; X += 3) {
          const Y = waveY(X);
          pts.push(`${((X + 4) / 1.036).toFixed(2)}px ${((Y - 2) / 1.036).toFixed(2)}px`);
          line.push(`${X},${Y.toFixed(2)}`);
        }
        numAnim.style.clipPath = `polygon(${pts.join(",")}, ${((X1 + 4) / 1.036).toFixed(1)}px 260px, ${((X0 + 4) / 1.036).toFixed(1)}px 260px)`;
        surf.setAttribute("points", line.join(" "));
      }
      gsap.ticker.add((t, dt) => { W.ph += dt * 0.0042; renderWave(); });
      function bubble(fromY, popY, big = 1) {
        const x = rr(108, 192), lim = popY;
        fxc.add({ shape: "bubble", x, y: fromY, vy: rr(-22, -42), wob: rr(6, 14), wf: rr(3, 6), size: rr(0.6, 1.5) * big, life: 4, a: rr(0.45, 0.8), c: "255,235,235", fo: 6,
          upd: (p) => { const top = W.on ? waveY(p.x) + 1.5 : lim; if (p.y < top) { fxc.add({ shape: "ring", x: p.x, y: p.y, size: p.size, grow: 9, life: 0.25, a: 0.6, c: "255,240,240", lw: 0.5 }); return false; } } });
      }

      function build() {
        show(cardBg);
        const tl = gsap.timeline({ delay: 0.15, onComplete: idle });
        tl.from(card, { y: 180, duration: 1.05, ease: "power4.out" }, 0)
          .from(logo, { autoAlpha: 0, duration: 0.7 }, 0.2)
          .fromTo(mega, { autoAlpha: 0, y: -14, filter: "blur(6px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", clearProps: "filter", duration: 0.75, ease: "power3.out" }, 0.4)
          .fromTo(sale, { autoAlpha: 0, scale: 1.25, filter: "blur(8px)" }, { autoAlpha: 1, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.7, ease: "power3.out" }, 0.52)
          .fromTo([t20a, t20b], { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.5, ease: "power3.out" }, 0.85)
          // the empty glass
          .fromTo(n50, { autoAlpha: 0 }, { autoAlpha: 0.13, duration: 0.5 }, 1.0)
          .call(() => { W.on = true; W.L = 200; W.A = 3.4; show(num); }, null, 1.25)
          .fromTo(surf, { opacity: 0 }, { opacity: 0.75, duration: 0.3 }, 1.25)
          // fill
          .to(W, { L: 131, duration: 2.0, ease: "power1.inOut" }, 1.3)
          .to(W, { A: 1.6, duration: 2.0, ease: "sine.inOut" }, 1.3);
        for (let i = 0; i < 26; i++) tl.call(() => bubble(rr(185, 196), 0, rr(0.8, 1.4)), null, 1.4 + i * 0.075);
        // slosh and settle
        tl.to(W, { A: 3.2, duration: 0.18, ease: "power2.out" }, 3.3)
          .to(W, { A: 0, L: 124, duration: 1.0, ease: "power2.out" }, 3.48)
          .to(surf, { opacity: 0, duration: 0.5 }, 3.8)
          .call(() => { W.on = false; numAnim.style.clipPath = "none"; }, null, 4.45)
          .to(n50, { autoAlpha: 0, duration: 0.3 }, 3.6)
          .fromTo([pct, offw], { autoAlpha: 0, y: 12, filter: "blur(3px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", clearProps: "filter", stagger: 0.08, duration: 0.5, ease: "power3.out" }, 3.5)
          .fromTo(onsel, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, 3.7)
          .add(sheen(n50Fx, 1), 3.9);
      }

      function idle() {
        // carbonated: bubbles keep rising through the digits and pop at the top
        every(0.22, () => bubble(rr(186, 195), rr(134, 150), rr(0.7, 1.1)));
        // light warm motes on the red
        every(0.6, () => fxb.add({ shape: "glow", x: rr(0, 300), y: 256, vy: rr(-10, -18), wob: rr(3, 7), life: rr(6, 9), size: rr(1.4, 2.6), a: rr(0.25, 0.45), fi: 1, fo: 1.4, c: "255,215,205" }));
        // every few seconds the liquid sloshes: the top edge of the digits ripples
        every(5, () => {
          gsap.timeline()
            .call(() => { W.on = true; W.L = 131.5; W.A = 0; })
            .to(W, { A: 2.4, duration: 0.25, ease: "power2.out" })
            .to(surf, { opacity: 0.6, duration: 0.25 }, 0)
            .to(W, { A: 0, L: 126, duration: 1.6, ease: "power2.out" }, 0.25)
            .to(surf, { opacity: 0, duration: 0.6 }, 1.2)
            .call(() => { W.on = false; numAnim.style.clipPath = "none"; })
            .add(sheen(saleFx, 1), 0.6);
        }, 1.2);
      }
