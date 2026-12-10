      // 8. CARD TURN: the offer card turns into frame in 3D, MEGA and SALE swing down like hanging signs,
      //    the copy flips onto the card tile by tile. Idle: the card gently sways and catches the light.
      const shade = $("shade"), glare = $("glare");
      const C = "151px 172px";
      // shade follows the card's angle; during the turn the glare rides across the face
      function syncShade() {
        const ry = gsap.getProperty(card, "rotationY");
        shade.style.opacity = Math.min(1, Math.abs(ry) / 55).toFixed(3);
        return ry;
      }
      function syncTurn() {
        const ry = syncShade();
        glare.style.backgroundPosition = `${((0.2 - ry * 0.0125) * 100).toFixed(1)}% 0`;
      }
      function build() {
        show(cardBg);
        gsap.set(card, { transformPerspective: 700, transformOrigin: C });
        gsap.set(head, { transformPerspective: 600, transformOrigin: "150px 60px" });
        const tl = gsap.timeline({ delay: 0.15, onComplete: idle });
        tl.fromTo(card, { rotationY: -86, x: 95, z: -80 }, { rotationY: 0, x: 0, z: 0, duration: 1.6, ease: "power3.out", onUpdate: syncTurn }, 0)
          .fromTo(card, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, ease: "none" }, 0)
          .set(glare, { opacity: 0.85 }, 0)
          // signs swing down from their top edge
          .fromTo(mega, { autoAlpha: 0, rotationX: -105, transformPerspective: 380, transformOrigin: "50% 8%" }, { autoAlpha: 1, rotationX: 0, duration: 1.5, ease: "elastic.out(1, 0.55)" }, 0.5)
          .fromTo(sale, { autoAlpha: 0, rotationX: -105, transformPerspective: 380, transformOrigin: "50% 30%" }, { autoAlpha: 1, rotationX: 0, duration: 1.6, ease: "elastic.out(1, 0.5)" }, 0.68)
          // copy flips onto the card
          .fromTo([t20a, t20b], { autoAlpha: 0, rotationX: -90, transformPerspective: 260, transformOrigin: "50% 0%" }, { autoAlpha: 1, rotationX: 0, stagger: 0.09, duration: 0.6, ease: "back.out(1.7)" }, 1.0)
          .set(num, { visibility: "visible" }, 1.15);
        [SL.t5, SL.m5, SL.b5, SL.t0, SL.m0, SL.b0].forEach((s, i) => {
          tl.fromTo(s, { autoAlpha: 0, rotationY: 95, transformPerspective: 320 }, { autoAlpha: 1, rotationY: 0, duration: 0.65, ease: "back.out(1.5)" }, 1.15 + i * 0.065);
        });
        tl.add(glintRun(glint1, CUT1, 0.45), 1.75)
          .add(glintRun(glint2, CUT2, 0.45, true), 1.82)
          .fromTo([pct, offw], { autoAlpha: 0, rotationX: 90, transformPerspective: 260, transformOrigin: "50% 100%" }, { autoAlpha: 1, rotationX: 0, stagger: 0.09, duration: 0.6, ease: "back.out(1.7)" }, 1.55)
          .fromTo(onsel, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, 1.85)
          .from(logo, { autoAlpha: 0, duration: 0.6 }, 2.0);
      }
      function idle() {
        gsap.to(card, { rotationY: 4.5, duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1, onUpdate: syncShade });
        gsap.to(card, { rotationX: -2.5, duration: 3.7, ease: "sine.inOut", yoyo: true, repeat: -1 });
        gsap.to(head, { rotationY: -3, rotationX: 1.5, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
        // as the sway peaks, light glides across the card face, then over SALE
        gsap.timeline({ repeat: -1, repeatDelay: 2.4, delay: 0.9 })
          .fromTo(glare, { backgroundPosition: "125% 0" }, { backgroundPosition: "-25% 0", duration: 1.5, ease: "sine.inOut", immediateRender: false })
          .add(sheen(saleFx, 1), 0.9);
      }
