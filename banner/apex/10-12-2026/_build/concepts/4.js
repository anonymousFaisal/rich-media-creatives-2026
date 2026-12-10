      // 4. SLOT LOCK: the number reel spins 10 → 50, lands with a heavy clunk, and the landing splits the 50 along its cuts.
      const reel = $("reel"), strip = $("strip"), mbg = $("mbg");
      const ITEM = 82, SEQ = ["10", "20", "30", "40", "50", "10", "20", "30", "40", "50", "20", "30", "40"];
      function build() {
        SEQ.forEach((t) => { const d = document.createElement("div"); d.className = "ri"; d.textContent = t; strip.appendChild(d); });
        const last = document.createElement("div"); last.className = "ri"; last.innerHTML = '<img src="50.png" alt="" class="ri50" />';
        strip.appendChild(last);
        const END = -SEQ.length * ITEM;

        show(cardBg);
        const tl = gsap.timeline({ delay: 0.15, onComplete: idle });
        tl.from(card, { y: 175, duration: 1.05, ease: "power4.out" }, 0)
          .fromTo(mega, { autoAlpha: 0, y: -16, filter: "blur(5px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", clearProps: "filter", duration: 0.65, ease: "power3.out" }, 0.35)
          .fromTo(sale, { autoAlpha: 0, scale: 1.3, filter: "blur(8px)" }, { autoAlpha: 1, scale: 1, filter: "blur(0px)", clearProps: "filter", duration: 0.6, ease: "power3.out" }, 0.47)
          .fromTo([t20a, t20b], { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.5, ease: "power3.out" }, 0.75)
          .from(logo, { autoAlpha: 0, duration: 0.6 }, 0.6)
          // reel spins in already at speed, then decelerates and clunks onto 50
          .fromTo(reel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 0.85);
        let prev = 0;
        tl.fromTo(strip, { y: 0 }, {
          y: END, duration: 2.1, ease: "back.out(1.25)",
          onUpdate() { const y = gsap.getProperty(strip, "y"); const v = Math.abs(y - prev); prev = y; mbg.setAttribute("stdDeviation", "0 " + Math.min(9, v * 0.32).toFixed(2)); },
        }, 0.85);
        const land = 2.75;
        tl.set(mbg, { attr: { stdDeviation: "0 0" } }, land + 0.2)
          // the lock IS the cut: both cuts kick open and snap shut
          .set(reel, { autoAlpha: 0 }, land + 0.25)
          .set(num, { visibility: "visible" }, land + 0.25)
          .add(slash(blade1, CUT1, 0.1, false, 14), land + 0.17)
          .add(slash(blade2, CUT2, 0.1, true, 14), land + 0.17)
          .to(TOPS, { x: along(-1, 3).x, y: along(-1, 3).y, duration: 0.08, ease: "power2.out" }, land + 0.27)
          .to(BOTS, { x: along(1, -3).x, y: along(1, -3).y, duration: 0.08, ease: "power2.out" }, land + 0.27)
          .to([...TOPS, ...BOTS], { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.45)" }, land + 0.37)
          .add(shake(card, 2.2, 0.32), land + 0.27)
          .add(flashPulse(0.06, 0.3), land + 0.27)
          .fromTo([pct, offw], { autoAlpha: 0, y: 12, filter: "blur(3px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", clearProps: "filter", stagger: 0.08, duration: 0.5, ease: "power3.out" }, land + 0.5)
          .fromTo(onsel, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, land + 0.7);
      }
      function idle() {
        // every few seconds the 50 gives a reel-like re-check bump, then light runs over it
        gsap.timeline({ repeat: -1, repeatDelay: 3, delay: 0.8 })
          .to(numAnim, { y: -3, duration: 0.12, ease: "power2.out" })
          .to(numAnim, { y: 0, duration: 0.65, ease: "bounce.out" })
          .add(glintRun(glint1, CUT1, 0.6), 0.2)
          .add(glintRun(glint2, CUT2, 0.6, true), 0.35)
          .add(sheen(saleFx, 0.95), 1.1);
      }
