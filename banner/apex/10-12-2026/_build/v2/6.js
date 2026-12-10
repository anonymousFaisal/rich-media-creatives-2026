      // 6. GRAND UNVEIL (new): a dark stage, red velvet curtains. A spotlight searches the curtain, the curtains gather
      //    and part to reveal the offer, then the headline lands as the house lights come up.
      //    Idle: the spotlight cone sways slowly over the KV with dust motes catching the light.
      const curL = $("curL"), curR = $("curR"), foldL = $("foldL"), foldR = $("foldR");
      const dark = $("dark"), spot = $("spot"), cone = $("cone");
      const fxm = FX($("fxm"));
      const CUR = { tL: 0, bL: 0 }; // 0 = closed, 1 = fully open (top edge leads, bottom lags)
      function renderCurtains() {
        const ptsL = [], ptsR = [];
        for (let i = 0; i <= 10; i++) {
          const y = i * 25, k = Math.pow(i / 10, 1.6), open = CUR.tL + (CUR.bL - CUR.tL) * k;
          const edge = 156 - open * 158 + Math.sin(i * 0.9 + CUR.tL * 6) * 2 * (1 - open);
          ptsL.push(`${edge.toFixed(1)}px ${y}px`);
          ptsR.push(`${(300 - edge).toFixed(1)}px ${y}px`);
        }
        foldL.style.clipPath = `polygon(-10px 0px, ${ptsL.join(",")}, -10px 250px)`;
        foldR.style.clipPath = `polygon(310px 0px, ${ptsR.join(",")}, 310px 250px)`;
        foldL.style.backgroundSize = foldR.style.backgroundSize = (64 - 30 * CUR.tL).toFixed(2) + "px 100%"; // folds bunch up as they gather
      }
      gsap.ticker.add(renderCurtains);
      // cone geometry for mote lighting
      const CONE = { x: 150, y: -14, rot: 0 };
      function coneLight(p) {
        const a = ((90 + CONE.rot) * Math.PI) / 180, dx = p.x - CONE.x, dy = p.y - CONE.y;
        const along_ = dx * Math.cos(a) + dy * Math.sin(a), perp = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a));
        const halfW = 18 + along_ * 0.36;
        p.am = along_ > 0 ? Math.max(0.12, Math.exp(-Math.pow(perp / halfW, 2) * 2.2)) : 0.12;
      }
      function mote() {
        fxm.add({ shape: "glow", x: rr(40, 260), y: rr(10, 245), vx: rr(-3, 3), vy: rr(-3, 2), wob: rr(2, 5), wf: rr(0.5, 1.2), life: rr(4, 7), size: rr(0.9, 1.9), a: rr(0.5, 0.9), fi: 1.2, fo: 1.5, c: "255,240,220", upd: (p) => coneLight(p) });
      }

      function build() {
        show(cardBg, t20a, t20b, num, pct, offw, onsel);
        renderCurtains();
        gsap.set(spot, { x: 40, y: 120 });
        const tl = gsap.timeline({ delay: 0.15, onComplete: idle });
        for (let i = 0; i < 14; i++) mote();
        // the spotlight searches the closed curtain
        tl.fromTo(spot, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0)
          .to(spot, { x: 150, y: 128, duration: 1.1, ease: "power2.inOut" }, 0.1)
          // the curtains gather and part (top leads, the heavy bottom follows)
          .to(CUR, { tL: 1, duration: 1.7, ease: "power3.inOut" }, 1.05)
          .to(CUR, { bL: 1, duration: 1.9, ease: "power3.inOut" }, 1.2)
          .fromTo(card, { scale: 0.96, transformOrigin: "150px 200px" }, { scale: 1, duration: 2.2, ease: "power2.out" }, 1.1)
          // house lights up, the headline lands into the light
          .to(dark, { opacity: 0, duration: 1.2, ease: "power1.inOut" }, 2.6)
          .to(spot, { opacity: 0, duration: 1.0 }, 2.7)
          .fromTo(cone, { opacity: 0 }, { opacity: 1, duration: 1.2 }, 2.2)
          .fromTo(mega, { autoAlpha: 0, y: -16, scale: 1.1, filter: "blur(6px)" }, { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.9, ease: "power3.out" }, 2.55)
          .fromTo(sale, { autoAlpha: 0, scale: 1.3, filter: "blur(9px)" }, { autoAlpha: 1, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.85, ease: "power3.out" }, 2.68)
          .from(logo, { autoAlpha: 0, duration: 0.7 }, 3.0)
          .add(sheen(saleFx, 0.9), 3.4)
          .set([curL, curR], { display: "none" }, 3.2);
      }

      function idle() {
        every(0.35, mote);
        // the cone sways like a real follow-spot
        gsap.ticker.add(() => gsap.set(cone, { rotation: CONE.rot }));
        gsap.timeline().to(CONE, { rot: -6, duration: 1.8, ease: "sine.inOut" })
          .to(CONE, { rot: 6, duration: 3.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
        every(4.5, () => gsap.timeline().add(sheen(saleFx, 1)).add(sheen(n50Fx, 1), 0.5), 1.5);
      }
