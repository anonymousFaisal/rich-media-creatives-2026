      // 3. BLADE OF LIGHT: a light blade at the cut angle sweeps down and reveals the KV, then sweeps back up for the offer.
      const K = Math.tan(-RAD); // slope of the blade
      const lineY = (q, X) => q - K * (X - 150);
      const BASE = new Map();
      function measure(el) {
        const r = el.getBoundingClientRect(), b = banner.getBoundingClientRect();
        BASE.set(el, { L: r.left - b.left, T: r.top - b.top, s: r.width / el.offsetWidth });
      }
      function lineClip(el, q, above) {
        const m = BASE.get(el), Xa = -60, Xb = 360, F = above ? -1200 : 1400;
        const p = (X, Y) => `${((X - m.L) / m.s).toFixed(2)}px ${((Y - m.T) / m.s).toFixed(2)}px`;
        el.style.clipPath = `polygon(${p(Xa, F)}, ${p(Xb, F)}, ${p(Xb, lineY(q, Xb))}, ${p(Xa, lineY(q, Xa))})`;
      }
      function sweep(group, above, from, to, dur, ease, pos, tl) {
        const o = { q: from };
        tl.to(o, { q: to, duration: dur, ease, onUpdate: () => { group.forEach((el) => lineClip(el, o.q, above)); gsap.set(wipe, { y: o.q }); } }, pos);
        tl.fromTo(hot, { x: -40 }, { x: 460, duration: dur, ease: "none" }, pos);
        tl.fromTo(wipe, { opacity: 0 }, { opacity: 1, duration: 0.15 }, pos).to(wipe, { opacity: 0, duration: 0.2 }, pos + dur - 0.2);
      }
      const wipe = $("wipe"), hot = $("hot");
      function build() {
        // single-image words here, so the line clip owns clip-path
        t20b.style.display = "none"; pct.style.display = "none";
        t20a.style.clipPath = "none"; offw.style.clipPath = "none";
        const A = [logo, mega, sale, cardBg, t20a], B = [numAnim, offw, onsel];
        [...A, ...B].forEach(measure);
        show(A, num, offw, onsel);
        A.forEach((el) => lineClip(el, -80, true));
        B.forEach((el) => lineClip(el, 340, false));
        gsap.set(wipe, { rotation: ANG, transformOrigin: "50% 50%" });

        const tl = gsap.timeline({ delay: 0.2, onComplete: idle });
        // pass 1: down, revealing the headline and the card
        sweep(A, true, -80, 340, 1.15, "power2.inOut", 0, tl);
        tl.from(head, { y: 7, duration: 1.6, ease: "power2.out" }, 0.1)
          .from(card, { y: 9, duration: 1.8, ease: "power2.out" }, 0.3)
          .from(logo, { scale: 0.85, transformOrigin: "50% 50%", duration: 1, ease: "power2.out" }, 0.1);
        // pass 2: back up, revealing the offer
        sweep(B, false, 340, -80, 0.9, "power3.inOut", 1.3, tl);
        tl.from(numAnim, { scale: 1.08, duration: 1.1, ease: "power3.out" }, 1.45)
          .from([offw, onsel], { y: 6, duration: 1, ease: "power3.out" }, 1.3)
          // the light then traces the two cuts
          .add(slash(blade1, CUT1, 0.14, false, 14), 2.35)
          .add(slash(blade2, CUT2, 0.14, true, 14), 2.5)
          .add(sheen(saleFx, 0.9), 2.4)
          .add(() => [...A, ...B].forEach((el) => (el.style.clipPath = "none")), "+=0.05");
      }
      function idle() {
        // a softer blade keeps passing over the KV; sheens fire as it crosses
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 2.8, delay: 0.8 });
        const o = { q: -80 };
        tl.fromTo(wipe, { opacity: 0 }, { opacity: 0.55, duration: 0.3 }, 0)
          .to(o, { q: 340, duration: 1.8, ease: "sine.inOut", onUpdate: () => gsap.set(wipe, { y: o.q }) }, 0)
          .fromTo(hot, { x: -40 }, { x: 460, duration: 1.8, ease: "none" }, 0)
          .to(wipe, { opacity: 0, duration: 0.3 }, 1.5)
          .add(sheen(saleFx, 0.8), 0.3)
          .add(sheen(n50Fx, 0.8), 0.85);
      }
