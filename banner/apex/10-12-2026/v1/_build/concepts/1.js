      // 1. KATANA CUT: the whole 50 slams in, two blade strokes slice it along its own cuts, the halves slide, then fuse.
      function build() {
        show(cardBg);
        const tl = gsap.timeline({ delay: 0.15, onComplete: idle });
        tl.from(card, { y: 185, rotation: -2.5, transformOrigin: "150px 250px", duration: 1.1, ease: "power4.out" }, 0)
          .from(logo, { autoAlpha: 0, y: -8, duration: 0.7, ease: "power2.out" }, 0.2)
          .fromTo(mega, { autoAlpha: 0, y: -14, scale: 0.92, filter: "blur(6px)" }, { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.75, ease: "power3.out" }, 0.45)
          .fromTo(sale, { autoAlpha: 0, scale: 1.35, filter: "blur(9px)" }, { autoAlpha: 1, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.65, ease: "power3.out" }, 0.58)
          .fromTo([t20a, t20b], { autoAlpha: 0, y: 10, filter: "blur(3px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", clearProps: "filter", stagger: 0.08, duration: 0.5, ease: "power3.out" }, 0.95)
          // the whole 50 slams down
          .fromTo(n50, { autoAlpha: 0, scale: 2.3, filter: "blur(10px)" }, { autoAlpha: 1, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.42, ease: "power4.in" }, 1.2)
          .add(shake(card, 2.6, 0.36), 1.62)
          .add(flashPulse(0.06, 0.3), 1.62)

          // STROKE 1: upper cut, left to right
          .add(slash(blade1, CUT1, 0.15, false, 16), 2.05)
          .set(n50, { autoAlpha: 0 }, 2.2)
          .set(num, { visibility: "visible" }, 2.2)
          .add(flashPulse(0.06, 0.25), 2.2)
          .to(TOPS, { x: along(-7, 2.4).x, y: along(-7, 2.4).y, rotation: -1.6, duration: 0.55, ease: "expo.out" }, 2.2)
          .to(MIDS, { x: along(1, 0).x, y: along(1, 0).y, duration: 0.55, ease: "expo.out" }, 2.2)

          // STROKE 2: lower cut, back from the right
          .add(slash(blade2, CUT2, 0.15, true, 16), 2.4)
          .add(flashPulse(0.06, 0.25), 2.55)
          .to(BOTS, { x: along(7, -2.4).x, y: along(7, -2.4).y, rotation: 1.6, duration: 0.55, ease: "expo.out" }, 2.55)
          // slow-motion hang while the pieces drift apart
          .to(TOPS, { x: "+=" + along(-1.5, 0.6).x, y: "+=" + along(-1.5, 0.6).y, duration: 0.45, ease: "sine.inOut" }, 2.75)
          .to(BOTS, { x: "+=" + along(1.5, -0.6).x, y: "+=" + along(1.5, -0.6).y, duration: 0.45, ease: "sine.inOut" }, 2.75)

          // magnetic re-fuse
          .to(SLICES, { x: 0, y: 0, rotation: 0, duration: 0.42, ease: "back.out(3)" }, 3.2)
          .add(shake(card, 1.8, 0.28), 3.3)
          .add(glintRun(glint1, CUT1, 0.45), 3.3)
          .add(glintRun(glint2, CUT2, 0.45, true), 3.36)
          .fromTo([pct, offw], { autoAlpha: 0, y: 12, filter: "blur(3px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", clearProps: "filter", stagger: 0.08, duration: 0.5, ease: "power3.out" }, 3.4)
          .fromTo(onsel, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, 3.6);
      }

      function idle() {
        // light catches each cut edge, then a sheen across SALE
        gsap.timeline({ repeat: -1, repeatDelay: 2.2, delay: 0.6 })
          .add(glintRun(glint1, CUT1, 0.75))
          .add(glintRun(glint2, CUT2, 0.75, true), 0.2)
          .add(sheen(saleFx, 1), 0.55);
        // the slices breathe along the cut, so it still reads as sliced
        const a = along(-1.1, 0.5), b = along(1.1, -0.5);
        gsap.to(TOPS, { x: a.x, y: a.y, duration: 1.9, ease: "sine.inOut", yoyo: true, repeat: -1 });
        gsap.to(BOTS, { x: b.x, y: b.y, duration: 1.9, ease: "sine.inOut", yoyo: true, repeat: -1 });
      }
