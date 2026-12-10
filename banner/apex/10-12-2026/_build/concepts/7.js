      // 7. HERRINGBONE WEAVE: the white card is woven from its own 45° bands sliding in from opposite sides,
      //    then each line of copy interlocks from left and right, and the 50 slides together along its cuts.
      const weave = $("weave"), N = 13, C0 = 162, C1 = 490;
      const strips = [];
      function build() {
        const w = (C1 - C0) / N;
        for (let i = 0; i < N; i++) {
          const a = C0 + i * w, b = a + w + 0.8, d = document.createElement("div");
          d.className = "strip";
          d.style.clipPath = `polygon(${a}px 0, ${b}px 0, 0 ${b}px, 0 ${a}px)`;
          weave.appendChild(d); strips.push(d);
        }
        show(num);
        const tl = gsap.timeline({ delay: 0.15, onComplete: idle });
        const D = 95 / Math.SQRT2;
        tl.from(strips, {
          x: (i) => (i % 2 ? D : -D), y: (i) => (i % 2 ? -D : D), autoAlpha: 0,
          duration: 1.0, ease: "expo.out", stagger: { each: 0.055, from: "center" },
        }, 0);
        // copy interlocks
        tl.fromTo(t20a, { autoAlpha: 0, x: -16, filter: "blur(4px)" }, { autoAlpha: 1, x: 0, filter: "blur(0px)", clearProps: "filter", duration: 0.7, ease: "expo.out" }, 0.75)
          .fromTo(t20b, { autoAlpha: 0, x: 16, filter: "blur(4px)" }, { autoAlpha: 1, x: 0, filter: "blur(0px)", clearProps: "filter", duration: 0.7, ease: "expo.out" }, 0.75);
        // the 50 is assembled band by band along its cut direction
        [[TOPS, 34], [MIDS, -34], [BOTS, 34]].forEach(([set, a], i) => {
          const v = along(a, 0);
          tl.fromTo(set, { autoAlpha: 0, x: v.x, y: v.y, filter: "blur(4px)" }, { autoAlpha: 1, x: 0, y: 0, filter: "blur(0px)", clearProps: "filter", duration: 0.85, ease: "expo.out" }, 0.95 + i * 0.1);
        });
        tl.add(glintRun(glint1, CUT1, 0.45), 1.6)
          .add(glintRun(glint2, CUT2, 0.45, true), 1.68)
          .fromTo(pct, { autoAlpha: 0, x: -16, filter: "blur(4px)" }, { autoAlpha: 1, x: 0, filter: "blur(0px)", clearProps: "filter", duration: 0.7, ease: "expo.out" }, 1.35)
          .fromTo(offw, { autoAlpha: 0, x: 16, filter: "blur(4px)" }, { autoAlpha: 1, x: 0, filter: "blur(0px)", clearProps: "filter", duration: 0.7, ease: "expo.out" }, 1.35)
          .fromTo(onsel, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, 1.6)
          .fromTo(mega, { autoAlpha: 0, x: -22, filter: "blur(5px)" }, { autoAlpha: 1, x: 0, filter: "blur(0px)", clearProps: "filter", duration: 0.85, ease: "expo.out" }, 1.55)
          .fromTo(sale, { autoAlpha: 0, x: 22, filter: "blur(6px)" }, { autoAlpha: 1, x: 0, filter: "blur(0px)", clearProps: "filter", duration: 0.85, ease: "expo.out" }, 1.65)
          .from(logo, { autoAlpha: 0, duration: 0.6 }, 2.0)
          .add(sheen(saleFx, 0.9), 2.2);
      }
      function idle() {
        // a ripple travels through the weave, like light over fabric, then the cuts catch light
        const s = 1.1 / Math.SQRT2;
        gsap.timeline({ repeat: -1, repeatDelay: 2.4, delay: 0.8 })
          .to(strips, { x: (i) => (i % 2 ? s : -s), y: (i) => (i % 2 ? -s : s), duration: 0.35, ease: "sine.inOut", yoyo: true, repeat: 1, stagger: { each: 0.06, from: "start" } })
          .add(glintRun(glint1, CUT1, 0.65), 0.4)
          .add(glintRun(glint2, CUT2, 0.65, true), 0.55)
          .add(sheen(saleFx, 0.95), 0.9);
      }
