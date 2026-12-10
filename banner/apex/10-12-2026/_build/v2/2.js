      // 2. SHATTER ASSEMBLY v2: we open on pure white with the offer scattered and floating in zero-g.
      //    The white contracts into the card and everything is pulled home with it. Idle: the offer breathes apart and re-locks.
      Bokeh($("bokeh"), 14);
      const fxb = FX($("fxb")), fxw = FX($("fxw"));
      const CC = "82.35px 76px"; // card centre (in card-bg box px)
      const COPY = [t20a, t20b, pct, offw];
      const ORIG = new Map([[t20a, "25% 50%"], [t20b, "75% 50%"], [pct, "17% 50%"], [offw, "67% 50%"]]);
      const centreOf = (el) => (SC[el.id] ? { x: SC[el.id][0], y: SC[el.id][1] } :
        { x: el.offsetLeft + el.offsetWidth * parseFloat(ORIG.get(el)) / 100, y: el.offsetTop + el.offsetHeight / 2 });
      const PIECES = [...SLICES, ...COPY];
      const START = new Map();

      function build() {
        COPY.forEach((el) => gsap.set(el, { transformOrigin: ORIG.get(el) }));
        show(cardBg, num, COPY);
        // white fills the frame
        gsap.set(cardBg, { scale: 2.9, transformOrigin: CC });
        // scattered layout: each piece thrown away from the card centre, tumbling, out of focus
        PIECES.forEach((el, i) => {
          const c = centreOf(el), dx = c.x - 150, dy = c.y - 160, d = Math.hypot(dx, dy) || 1;
          const dist = rr(45, 95), ang = Math.atan2(dy, dx) + rr(-0.6, 0.6);
          const st = { x: Math.cos(ang) * dist, y: Math.sin(ang) * dist * 0.75, rotation: rr(-55, 55), scale: rr(1.25, 1.9), filter: `blur(${rr(1, 3.5).toFixed(1)}px)` };
          START.set(el, st); gsap.set(el, st);
        });
        const tl = gsap.timeline({ delay: 0.1, onComplete: idle });
        // zero-g drift on the white
        PIECES.forEach((el, i) => {
          const st = START.get(el);
          tl.from(el, { autoAlpha: 0, duration: 0.5, ease: "power1.out" }, 0.05 + i * 0.04)
            .to(el, { x: st.x * 1.12, y: st.y * 1.12, rotation: st.rotation * 1.15, duration: 1.4, ease: "sine.inOut" }, 0);
        });
        // the white contracts into the card; the pieces are pulled home with it
        const P0 = 1.25, D = 1.35;
        tl.to(cardBg, { scale: 1, duration: D, ease: "expo.inOut" }, P0);
        PIECES.forEach((el, i) => tl.to(el, { x: 0, y: 0, rotation: 0, scale: 1, filter: "blur(0px)", duration: D - 0.05 + rr(0, 0.1), ease: "expo.inOut" }, P0 + rr(0, 0.08)));
        const hit = P0 + D + 0.05;
        tl.add(() => PIECES.forEach((el) => gsap.set(el, { clearProps: "filter" })), hit)
          .fromTo(numAnim, { scale: 1.05 }, { scale: 1, duration: 0.5, ease: "back.out(3)", immediateRender: false }, hit)
          .fromTo(numAnim, { filter: "brightness(1.5)" }, { filter: "brightness(1)", clearProps: "filter", duration: 0.5, ease: "power2.out", immediateRender: false }, hit)
          .add(shake(card, 1.6, 0.3), hit)
          .call(() => fxw.add({ shape: "ring", x: C50.x, y: C50.y, size: 34, grow: 130, sy: 0.72, life: 0.55, a: 0.2, c: "120,0,15", lw: 1.4 }), null, hit)
          .fromTo(mega, { autoAlpha: 0, y: -26, scale: 1.12, filter: "blur(6px)" }, { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.8, ease: "power3.out" }, hit + 0.05)
          .fromTo(sale, { autoAlpha: 0, y: -18, scale: 1.2, filter: "blur(8px)" }, { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.8, ease: "power3.out" }, hit + 0.17)
          .fromTo(onsel, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, hit + 0.2)
          .from(logo, { autoAlpha: 0, duration: 0.6 }, hit + 0.4);
      }

      function idle() {
        // the pieces never fully rest
        PIECES.forEach((el) => hover(el, 0.6, 0));
        // fine light dust over the red
        every(0.45, () => fxb.add({ shape: "glow", x: rr(0, 300), y: rr(0, 250), vx: rr(-3, 3), vy: rr(-6, -2), life: rr(3, 5), size: rr(1.2, 2.4), a: rr(0.25, 0.5), fi: 1.2, fo: 1.2, c: "255,225,215" }));
        // breathe: the offer drifts apart (an echo of the opening), then is pulled back with a magnetic snap
        every(5.2, () => {
          const tl = gsap.timeline();
          PIECES.forEach((el) => {
            const c = centreOf(el), dx = c.x - 150, dy = c.y - 162, d = Math.hypot(dx, dy) || 1, k = rr(3, 5.5);
            tl.to(el, { x: (dx / d) * k, y: (dy / d) * k, rotation: `+=${rr(-4, 4)}`, duration: 1.3, ease: "sine.inOut" }, rr(0, 0.15));
            tl.to(el, { x: 0, y: 0, rotation: 0, duration: 0.45, ease: "back.out(2.6)" }, 2.0);
          });
          tl.add(shake(card, 0.8, 0.2), 2.12)
            .call(() => fxw.add({ shape: "ring", x: C50.x, y: C50.y, size: 34, grow: 110, sy: 0.72, life: 0.45, a: 0.12, c: "120,0,15", lw: 1.2 }), null, 2.12)
            .add(sheen(saleFx, 1), 2.4);
        }, 1.5);
      }
