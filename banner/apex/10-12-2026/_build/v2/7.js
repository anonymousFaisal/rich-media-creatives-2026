      // 7. HERRINGBONE WEAVE v2: the card is woven from its own 45° bands arriving from depth; every line of copy is
      //    woven too: MEGA, SALE, 20 TO and % OFF assemble from slats sliding in from alternate sides; the 50 slides
      //    together along its cuts. Idle: the card breathes like fabric, the headline slats ripple as a light thread passes.
      const weave = $("weave"), N = 13, C0 = 162, C1 = 490;
      const strips = [];
      const fxb = FX($("fxb"));
      // build slat clones of an <img>: rows across [a,b] (fractions of its height)
      function slats(img, n, a, b) {
        const out = [];
        for (let i = 0; i < n; i++) {
          const t = i === 0 ? 0 : a + ((b - a) * i) / n, u = i === n - 1 ? 1 : a + ((b - a) * (i + 1)) / n;
          const c = img.cloneNode(); c.id = `${img.id}-s${i}`; c.removeAttribute("alt");
          c.style.clipPath = `inset(${(t * 100).toFixed(2)}% 0 ${(100 - u * 100).toFixed(2)}% 0)`;
          img.parentNode.insertBefore(c, img); out.push(c);
        }
        return out;
      }
      let SM, SS, S20, SOF;
      function build() {
        const w = (C1 - C0) / N;
        for (let i = 0; i < N; i++) {
          const a = C0 + i * w, b = a + w + 0.8, d = document.createElement("div");
          d.className = "strip"; d.style.clipPath = `polygon(${a}px 0, ${b}px 0, 0 ${b}px, 0 ${a}px)`;
          weave.appendChild(d); strips.push(d);
        }
        SM = slats(mega, 5, 0.08, 0.38); SS = slats(sale, 7, 0.28, 0.95);
        S20 = slats(t20a, 4, 0.08, 0.92); SOF = slats(pct, 4, 0.13, 0.92);
        show(num);
        gsap.set($("thread"), { rotation: -45, opacity: 0 });
        const tl = gsap.timeline({ delay: 0.15, onComplete: idle });
        const D = 95 / Math.SQRT2;
        tl.from(strips, {
          x: (i) => (i % 2 ? D : -D), y: (i) => (i % 2 ? -D : D), scale: 1.12, autoAlpha: 0, transformOrigin: "150px 175px",
          duration: 1.05, ease: "expo.out", stagger: { each: 0.055, from: "center" },
        }, 0);
        const weaveIn = (set, dist, at, each = 0.045, dur = 0.8) =>
          tl.fromTo(set, { autoAlpha: 0, x: (i) => (i % 2 ? dist : -dist), filter: "blur(3px)" },
            { autoAlpha: 1, x: 0, filter: "blur(0px)", clearProps: "filter", duration: dur, ease: "expo.out", stagger: each }, at);
        weaveIn(S20, 26, 0.7);
        [[TOPS, 34], [MIDS, -34], [BOTS, 34]].forEach(([set, a], i) => {
          const v = along(a, 0);
          tl.fromTo(set, { autoAlpha: 0, x: v.x, y: v.y, filter: "blur(4px)" }, { autoAlpha: 1, x: 0, y: 0, filter: "blur(0px)", clearProps: "filter", duration: 0.85, ease: "expo.out" }, 0.9 + i * 0.1);
        });
        weaveIn(SOF, 30, 1.25);
        tl.fromTo(onsel, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, 1.55);
        weaveIn(SM, 40, 1.45, 0.05, 0.9);
        weaveIn(SS, 50, 1.6, 0.045, 0.95);
        tl.from(logo, { autoAlpha: 0, duration: 0.6 }, 2.1)
          .add(thread(), 2.3);
      }
      // a light thread shoots across along the weave direction; slats ripple as it passes
      function thread() {
        const th = $("thread"), tl = gsap.timeline();
        tl.fromTo(th, { x: -200, y: 200, opacity: 0 }, { x: 260, y: -260, duration: 0.9, ease: "power2.inOut" })
          .to(th, { opacity: 1, duration: 0.15 }, 0).to(th, { opacity: 0, duration: 0.2 }, 0.7)
          .to([...SM, ...SS], { x: (i) => (i % 2 ? 1.3 : -1.3), duration: 0.18, ease: "sine.out", yoyo: true, repeat: 1, stagger: 0.025 }, 0.25)
          .add(sheen(saleFx, 0.9), 0.4);
        return tl;
      }
      function idle() {
        // living fabric: a slow wave runs through the woven bands
        const s = 0.75 / Math.SQRT2;
        gsap.ticker.add((t) => strips.forEach((d, i) => { const v = Math.sin(t * 1.6 - i * 0.55) * s; gsap.set(d, { x: v, y: -v }); }));
        // loose fibres drifting on the red
        every(0.7, () => fxb.add({ shape: "fibre", x: rr(-10, 310), y: rr(0, 250), vx: rr(2, 6), vy: rr(-4, -1), vr: rr(-0.5, 0.5), life: rr(4, 7), size: rr(3, 6), a: rr(0.25, 0.5), fi: 1.2, fo: 1.5, c: "255,230,225" }));
        every(4.8, () => thread(), 1.2);
        every(4.8, () => gsap.timeline().add(sheen(n50Fx, 1)), 3.6);
      }
