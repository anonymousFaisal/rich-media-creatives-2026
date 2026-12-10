      // 6. DOLLY OUT: we open inside the cut seam of the 50 (macro), light runs along it, then the camera pulls back
      //    through layers of depth: MEGA SALE flies past the lens and lands; the full KV appears.
      const O = "148px 147px"; // camera target: midpoint of the upper cut
      function build() {
        const B = Bokeh($("bokeh"), 16);
        Grain($("grain"));
        show(cardBg, t20a, t20b, num, pct, offw, onsel, mega, sale, logo);
        gsap.set(card, { scale: 3.3, rotation: -7, transformOrigin: O, filter: "blur(1.1px)" });
        gsap.set(head, { scale: 7, rotation: -7, transformOrigin: O, filter: "blur(12px)" });
        gsap.set(logo, { scale: 7, transformOrigin: "-104px 144px", filter: "blur(8px)", autoAlpha: 0 });
        B.zoom = 3.2; B.alpha = 0.5;

        const tl = gsap.timeline({ delay: 0.15, onComplete: idle });
        // macro hold: slow push-in while light rides along the seam
        tl.to(card, { scale: 3.65, filter: "blur(0.55px)", duration: 1.0, ease: "sine.inOut" }, 0)
          .add(glintRun(glint1, CUT1, 0.95), 0.05)
          // the pull-back: layers travel at different speeds (parallax by depth)
          .to(card, { scale: 1, rotation: 0, filter: "blur(0px)", clearProps: "filter", duration: 2.1, ease: "expo.inOut" }, 0.9)
          .to(head, { scale: 1, rotation: 0, filter: "blur(0px)", clearProps: "filter", duration: 2.0, ease: "expo.inOut" }, 1.05)
          .to(logo, { scale: 1, autoAlpha: 1, filter: "blur(0px)", clearProps: "filter", duration: 1.9, ease: "expo.inOut" }, 1.15)
          .to(B, { zoom: 1, alpha: 1, duration: 2.2, ease: "expo.inOut" }, 0.9)
          // settle: light confirms the cuts, sheen on SALE
          .add(glintRun(glint1, CUT1, 0.5), 3.0)
          .add(glintRun(glint2, CUT2, 0.5, true), 3.1)
          .add(sheen(saleFx, 0.9), 3.15);
      }
      function idle() {
        // a living camera: the layers breathe at different depths
        gsap.to(card, { scale: 1.009, x: -0.6, transformOrigin: "150px 165px", duration: 5, ease: "sine.inOut", yoyo: true, repeat: -1 });
        gsap.to(head, { scale: 1.016, x: 0.8, transformOrigin: "150px 58px", duration: 5, ease: "sine.inOut", yoyo: true, repeat: -1 });
        gsap.timeline({ repeat: -1, repeatDelay: 2.6, delay: 1.2 })
          .add(glintRun(glint1, CUT1, 0.7))
          .add(glintRun(glint2, CUT2, 0.7, true), 0.2)
          .add(sheen(saleFx, 1), 0.6);
      }
