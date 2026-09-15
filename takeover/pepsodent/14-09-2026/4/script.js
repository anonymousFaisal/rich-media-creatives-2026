/**
 * Pepsodent Germicheck+ — Dirty Teeth to Clean Teeth Fluid Fall Takeover (Folder 4)
 * - Words end with lively dirty teeth (teeth_dirty.png) inline with text
 * - High-contrast contour outlines & spotlight backdrops so white teeth pop vividly off white background
 * - 25% larger size + exaggerated lively squash-and-stretch squeeze distortion
 * - Relaxed, cinematic 6.2s total duration & 1.4s initial observation window
 * - Horizontal Pepsodent Tube (pepsodent-tube.png) sweeps down along 1250px deep scroll
 * - Clean transformation: squash-pop bounce, mint sparkle burst, diamond star glint & glossy light sweep
 * - Fullscreen edge-to-edge KV (100vw x 100vh) with object-fit: cover and screen-blended sheen
 * - After KV is closed: 100% clean teardown, text restored exactly as before
 */
(function () {
  "use strict";

  // Bootstrap jQuery & GSAP
  if (typeof window.jQuery === "undefined") {
    var script = document.createElement("script");
    script.type = "text/javascript";
    script.src = "https://code.jquery.com/jquery-3.6.0.min.js";
    script.onload = checkGsapAndInit;
    document.getElementsByTagName("head")[0].appendChild(script);
  } else {
    checkGsapAndInit();
  }

  function checkGsapAndInit() {
    if (typeof window.gsap === "undefined") {
      var gsapScript = document.createElement("script");
      gsapScript.type = "text/javascript";
      gsapScript.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js";
      gsapScript.onload = initCustomScript;
      document.getElementsByTagName("head")[0].appendChild(gsapScript);
    } else {
      initCustomScript();
    }
  }

  function initCustomScript() {
    var targetDoc = document;
    try {
      if (window.parent && window.parent.document && window.parent.document.body) {
        var test = window.parent.document.body.tagName;
        targetDoc = window.parent.document;
      }
    } catch (e) {
      targetDoc = document;
    }

    var NS = "pd-motion-takeover";
    if (targetDoc.__PEPSODENT_MOTION_TAKEOVER_INIT__) return;
    targetDoc.__PEPSODENT_MOTION_TAKEOVER_INIT__ = true;

    var MOBILE_BREAKPOINT = 768;
    var MAX_TEETH = 14;
    var WORD_MIN_LENGTH = 4;

    var DEFAULTS = {
      contentSelector:
        ".details-brief.dNewsDesc, .details-brief, .story-element, article, .news-details, .article-content, .entry-content",
      clickTag: "https://www.pepsodent.com.bd/",
      initialDelay: 1400, // Generous 1.4s delay so readers easily spot and appreciate the squirming teeth
      totalDuration: 6.2, // Relaxed, cinematic 6.2s falling duration
      autoScrollDistance: 1250, // Deep article auto-scroll
    };

    function getAssetBase() {
      var scripts = document.getElementsByTagName("script");
      for (var i = scripts.length - 1; i >= 0; i--) {
        if (
          scripts[i].src &&
          (scripts[i].src.indexOf("script.js") !== -1 || scripts[i].src.indexOf("pepsodent") !== -1)
        ) {
          return scripts[i].src.replace(/[^/]+$/, "");
        }
      }
      return "./";
    }

    var assetBase = getAssetBase();

    function assetUrl(file) {
      return assetBase + file;
    }

    function isMobile() {
      return (window.innerWidth || targetDoc.documentElement.clientWidth || screen.width) <= MOBILE_BREAKPOINT;
    }

    function injectStyles() {
      if (targetDoc.getElementById(NS + "-styles")) return;

      var css = `
        /* Overrule smooth-scroll CSS so frame-by-frame JS scrolling executes instantaneously */
        html, :root {
          scroll-behavior: auto !important;
        }

        /* Host element wrapping word and trailing tooth */
        .${NS}-host {
          display: inline-flex;
          align-items: center;
          vertical-align: baseline;
          position: relative;
          white-space: nowrap;
        }

        .${NS}-word {
          display: inline-block;
          vertical-align: baseline;
          color: inherit;
        }

        /* Tooth container: bumped up size (+25%) for bold visibility */
        .${NS}-tooth-container {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          position: relative;
          width: 2.15em;
          height: 2.30em;
          min-width: 40px;
          min-height: 43px;
          margin-left: 0.3em;
          margin-right: 0.2em;
          vertical-align: -0.32em;
          user-select: none;
          pointer-events: none;
        }

        /* Contrast Spotlight Backdrop: separates white teeth cleanly from white page background */
        .${NS}-spotlight {
          position: absolute;
          inset: -6px;
          border-radius: 50%;
          pointer-events: none;
          z-index: 1;
          transition: background 0.45s ease, transform 0.45s ease, opacity 0.45s ease;
        }
        .${NS}-spotlight.is-dirty-spotlight {
          background: radial-gradient(circle, rgba(224, 246, 212, 0.95) 0%, rgba(228, 246, 216, 0.65) 55%, rgba(255, 255, 255, 0) 76%);
          filter: drop-shadow(0 0 4px rgba(100, 160, 40, 0.3));
        }
        .${NS}-spotlight.is-clean-spotlight {
          background: radial-gradient(circle, rgba(215, 243, 255, 0.98) 0%, rgba(186, 230, 253, 0.7) 58%, rgba(255, 255, 255, 0) 78%);
          filter: drop-shadow(0 0 8px rgba(56, 189, 248, 0.55));
        }

        /* Tooth body applying squish, stretch and wiggle physics */
        .${NS}-tooth-body {
          position: relative;
          width: 100%;
          height: 100%;
          transform-origin: 50% 88%;
          will-change: transform;
          z-index: 2;
        }

        /* Exaggerated, lively squash-and-stretch squeeze distortion */
        .${NS}-tooth-body.is-dirty-wiggling {
          animation: ${NS}-squeeze-wiggle 1.3s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
        }

        @keyframes ${NS}-squeeze-wiggle {
          0% {
            transform: scale(1, 1) rotate(0deg) translateY(0);
          }
          16% {
            transform: scale(1.22, 0.80) rotate(-7deg) translateY(2px);
          }
          32% {
            transform: scale(0.82, 1.20) rotate(6deg) translateY(-4px);
          }
          48% {
            transform: scale(1.14, 0.86) rotate(-5deg) translateY(1.5px);
          }
          64% {
            transform: scale(0.90, 1.10) rotate(4deg) translateY(-2px);
          }
          80% {
            transform: scale(1.06, 0.95) rotate(-2deg) translateY(0);
          }
          100% {
            transform: scale(1, 1) rotate(0deg) translateY(0);
          }
        }

        /* Both tooth images share baseline sizing */
        .${NS}-tooth-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
          pointer-events: none;
          display: block;
        }

        /* Dirty Tooth: Sharp contour silhouette outline + murky plaque shadow so it never fades into white */
        .${NS}-tooth-dirty {
          z-index: 2;
          opacity: 1;
          filter:
            drop-shadow(1px 0 0 rgba(35, 65, 20, 0.65))
            drop-shadow(-1px 0 0 rgba(35, 65, 20, 0.65))
            drop-shadow(0 1px 0 rgba(35, 65, 20, 0.65))
            drop-shadow(0 -1px 0 rgba(35, 65, 20, 0.65))
            drop-shadow(0 3px 7px rgba(35, 75, 20, 0.42));
        }

        /* Clean Tooth: Vibrant electric-cyan contour outline + brilliant pearly glow */
        .${NS}-tooth-clean {
          z-index: 3;
          opacity: 0;
          transform: scale(0.5);
          filter:
            drop-shadow(1px 0 0 rgba(2, 132, 199, 0.75))
            drop-shadow(-1px 0 0 rgba(2, 132, 199, 0.75))
            drop-shadow(0 1px 0 rgba(2, 132, 199, 0.75))
            drop-shadow(0 -1px 0 rgba(2, 132, 199, 0.75))
            drop-shadow(0 0 10px rgba(56, 189, 248, 0.95))
            drop-shadow(0 0 18px rgba(255, 255, 255, 0.95));
        }

        /* Subtle proud breathing for cleansed tooth */
        .${NS}-tooth-body.is-clean-gleaming {
          animation: ${NS}-clean-gleam 2.2s ease-in-out infinite alternate;
        }

        @keyframes ${NS}-clean-gleam {
          0% {
            transform: scale(1) translateY(0);
          }
          100% {
            transform: scale(1.08) translateY(-1.5px);
          }
        }

        /* Sparkle & Shine Overlay on Tooth */
        .${NS}-shine-wrap {
          position: absolute;
          inset: -6px;
          pointer-events: none;
          z-index: 6;
          overflow: visible;
        }

        .${NS}-shine-star {
          position: absolute;
          top: -6px;
          right: -8px;
          width: 24px;
          height: 24px;
          pointer-events: none;
          opacity: 0;
          transform: scale(0);
          filter: drop-shadow(0 0 6px #38bdf8) drop-shadow(0 0 12px #ffffff);
        }

        .${NS}-shine-sweep {
          position: absolute;
          top: 0;
          left: -120%;
          width: 70%;
          height: 100%;
          background: linear-gradient(
            110deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.95) 50%,
            rgba(255, 255, 255, 0) 100%
          );
          transform: skewX(-24deg);
          pointer-events: none;
          opacity: 0;
        }

        /* Mint Sparkle Burst Particles */
        .${NS}-particles {
          position: fixed;
          pointer-events: none;
          z-index: 2147483644;
          width: 0;
          height: 0;
        }
        .${NS}-particle {
          position: absolute;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(255, 255, 255, 0.95);
          opacity: 1;
          animation: ${NS}-particle-fly 0.65s cubic-bezier(0.1, 0.8, 0.3, 1) forwards;
        }
        @keyframes ${NS}-particle-fly {
          0% {
            transform: translate(0, 0) scale(2.0);
            opacity: 1;
          }
          100% {
            transform: translate(var(--tx), var(--ty)) scale(0);
            opacity: 0;
          }
        }

        /* Horizontal Hero Pepsodent Tube */
        #${NS}-falling-tube {
          position: fixed;
          top: 0;
          left: 0;
          width: 480px;
          height: auto;
          pointer-events: none;
          z-index: 2147483646;
          transform-origin: center center;
          filter: drop-shadow(0 22px 46px rgba(0, 0, 0, 0.68));
          display: none;
          will-change: transform;
        }
        #${NS}-falling-tube img {
          width: 100%;
          height: auto;
          display: block;
        }

        @media (max-width: ${MOBILE_BREAKPOINT}px) {
          #${NS}-falling-tube {
            width: 320px;
          }
        }

        /* Fullscreen Edge-to-Edge KV Takeover */
        #${NS}-fullscreen-kv {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: #081734;
          z-index: 2147483647;
          display: none;
          opacity: 0;
          overflow: hidden;
          cursor: pointer;
        }
        #${NS}-fullscreen-kv .${NS}-kv-img {
          width: 100%;
          height: 100%;
          object-fit: cover !important;
          object-position: center center;
          display: block;
          will-change: transform, opacity;
        }

        /* Subtle glossy sheen sweep across KV */
        .${NS}-kv-sheen {
          position: absolute;
          top: -50%;
          left: -60%;
          width: 26%;
          height: 220%;
          background: linear-gradient(
            115deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.28) 45%,
            rgba(56, 189, 248, 0.20) 58%,
            rgba(255, 255, 255, 0) 100%
          );
          transform: rotate(24deg);
          pointer-events: none;
          z-index: 2147483648;
          mix-blend-mode: screen;
          display: none;
        }

        /* Reachable Standard Close Button */
        #ReachablebannerVisionBTN,
        #${NS}-kv-close {
          position: absolute;
          top: 2%;
          right: 2%;
          cursor: pointer;
          z-index: 2147483649;
          display: inline-block;
          line-height: 0;
          background: transparent;
          border: none;
          padding: 0;
          transition: transform 0.2s ease, opacity 0.2s ease;
        }
        #ReachablebannerVisionBTN:hover,
        #${NS}-kv-close:hover {
          transform: scale(1.12);
        }
        #ReachablebannerVisionBTN img,
        #${NS}-kv-close img {
          width: 30px;
          height: auto;
          display: block;
          filter: drop-shadow(0 2px 10px rgba(0, 0, 0, 0.65));
        }

        @media (max-width: ${MOBILE_BREAKPOINT}px) {
          #ReachablebannerVisionBTN,
          #${NS}-kv-close {
            top: 2%;
            right: 2%;
          }
          #ReachablebannerVisionBTN img,
          #${NS}-kv-close img {
            width: 28px;
          }
        }
      `;

      var style = targetDoc.createElement("style");
      style.id = NS + "-styles";
      style.textContent = css;
      targetDoc.head.appendChild(style);
    }

    function isEligibleWord(word) {
      return word.length >= WORD_MIN_LENGTH && /[a-zA-Z\u0980-\u09FF]/.test(word);
    }

    // Place teeth inline at the end of chosen words along the tube's plunge path
    function wrapCentralWordsWithTeeth(el, state, maxForThisElement) {
      if (!el || el.querySelector("." + NS + "-host")) return;
      if (state.teeth.length >= state.maxTeeth) return;

      var text = el.textContent;
      if (!text || !text.trim()) return;

      el.textContent = "";
      var parts = text.split(/(\s+)/);
      var frag = targetDoc.createDocumentFragment();

      var wordIndices = [];
      for (var i = 0; i < parts.length; i++) {
        if (!/^\s+$/.test(parts[i]) && isEligibleWord(parts[i])) {
          wordIndices.push(i);
        }
      }

      var chosenSet = {};
      if (wordIndices.length > 0) {
        var startIdx = Math.floor(wordIndices.length * 0.2);
        var endIdx = Math.ceil(wordIndices.length * 0.8);
        var candidates = wordIndices.slice(startIdx, endIdx);
        if (!candidates.length) candidates = wordIndices;

        var step = Math.max(1, Math.floor(candidates.length / maxForThisElement));
        for (var c = 0; c < candidates.length && Object.keys(chosenSet).length < maxForThisElement; c += step) {
          chosenSet[candidates[c]] = true;
        }
      }

      parts.forEach(function (part, idx) {
        if (!chosenSet[idx] || state.teeth.length >= state.maxTeeth) {
          frag.appendChild(targetDoc.createTextNode(part));
          return;
        }

        var host = targetDoc.createElement("span");
        host.className = NS + "-host";

        var wordSpan = targetDoc.createElement("span");
        wordSpan.className = NS + "-word";
        wordSpan.textContent = part;
        host.appendChild(wordSpan);

        var toothContainer = targetDoc.createElement("span");
        toothContainer.className = NS + "-tooth-container";

        // Contrast spotlight backdrop
        var spotlight = targetDoc.createElement("span");
        spotlight.className = NS + "-spotlight is-dirty-spotlight";
        toothContainer.appendChild(spotlight);

        var toothBody = targetDoc.createElement("span");
        toothBody.className = NS + "-tooth-body is-dirty-wiggling";

        // Stagger individual squeeze wiggle timing
        var toothIndex = state.teethIndex;
        toothBody.style.animationDelay = (-(toothIndex * 0.31) % 1.3).toFixed(2) + "s";
        toothBody.style.animationDuration = (1.2 + (toothIndex % 3) * 0.14).toFixed(2) + "s";

        // Dirty tooth (initially visible)
        var dirtyImg = targetDoc.createElement("img");
        dirtyImg.className = NS + "-tooth-img " + NS + "-tooth-dirty";
        dirtyImg.src = assetUrl("teeth_dirty.png");
        dirtyImg.alt = "Dirty Tooth";
        dirtyImg.draggable = false;
        toothBody.appendChild(dirtyImg);

        // Clean tooth (hidden initially)
        var cleanImg = targetDoc.createElement("img");
        cleanImg.className = NS + "-tooth-img " + NS + "-tooth-clean";
        cleanImg.src = assetUrl("teeth_clean.png");
        cleanImg.alt = "Clean Tooth";
        cleanImg.draggable = false;
        toothBody.appendChild(cleanImg);

        // Shine & Glint elements
        var shineWrap = targetDoc.createElement("span");
        shineWrap.className = NS + "-shine-wrap";

        var starSvg = targetDoc.createElementNS("http://www.w3.org/2000/svg", "svg");
        starSvg.setAttribute("class", NS + "-shine-star");
        starSvg.setAttribute("viewBox", "0 0 24 24");
        var starPath = targetDoc.createElementNS("http://www.w3.org/2000/svg", "path");
        starPath.setAttribute("d", "M12 0 L14.8 9.2 L24 12 L14.8 14.8 L12 24 L9.2 14.8 L0 12 L9.2 9.2 Z");
        starPath.setAttribute("fill", "#ffffff");
        starSvg.appendChild(starPath);
        shineWrap.appendChild(starSvg);

        var shineSweep = targetDoc.createElement("span");
        shineSweep.className = NS + "-shine-sweep";
        shineWrap.appendChild(shineSweep);

        toothBody.appendChild(shineWrap);
        toothContainer.appendChild(toothBody);
        host.appendChild(toothContainer);

        var toothItem = {
          host: host,
          container: toothContainer,
          spotlight: spotlight,
          body: toothBody,
          dirtyImg: dirtyImg,
          cleanImg: cleanImg,
          starSvg: starSvg,
          shineSweep: shineSweep,
          originalWord: part,
          cleared: false,
        };

        state.teeth.push(toothItem);
        state.teethIndex += 1;

        frag.appendChild(host);
      });

      el.appendChild(frag);
    }

    function burstParticles(x, y) {
      var root = targetDoc.createElement("div");
      root.className = NS + "-particles";
      root.style.left = x + "px";
      root.style.top = y + "px";
      targetDoc.body.appendChild(root);

      var colors = ["#00b050", "#25d366", "#7adf4a", "#ffffff", "#38bdf8", "#0284c7", "#fef08a"];
      for (var i = 0; i < 20; i++) {
        var p = targetDoc.createElement("span");
        p.className = NS + "-particle";
        var angle = (Math.PI * 2 * i) / 20 + (Math.random() * 0.35 - 0.17);
        var dist = 42 + Math.random() * 60;
        p.style.setProperty("--tx", Math.cos(angle) * dist + "px");
        p.style.setProperty("--ty", Math.sin(angle) * dist + "px");
        p.style.background = colors[i % colors.length];
        root.appendChild(p);
      }

      setTimeout(function () {
        if (root.parentNode) root.parentNode.removeChild(root);
      }, 700);
    }

    // Clean single tooth: squish-pop spring, swap into sparkling clean tooth, diamond star glint & particles
    function clearSingleTooth(t) {
      if (t.cleared) return;
      t.cleared = true;

      t.body.classList.remove("is-dirty-wiggling");

      // Transition spotlight to fresh clean blue aura
      if (t.spotlight) {
        t.spotlight.classList.remove("is-dirty-spotlight");
        t.spotlight.classList.add("is-clean-spotlight");
      }

      var rect = t.container.getBoundingClientRect();
      var px = rect.left + rect.width / 2;
      var py = rect.top + rect.height / 2;
      burstParticles(px, py);

      if (window.gsap) {
        // 1. Squash and spring bounce on tooth body
        gsap
          .timeline()
          .to(t.body, { scaleX: 1.32, scaleY: 0.74, duration: 0.12, ease: "power2.in" })
          .to(t.body, { scaleX: 1.20, scaleY: 1.20, duration: 0.32, ease: "back.out(3)" })
          .to(t.body, {
            scaleX: 1.0,
            scaleY: 1.0,
            duration: 0.25,
            ease: "power2.out",
            onComplete: function () {
              t.body.classList.add("is-clean-gleaming");
            },
          });

        // 2. Fade/shrink dirty tooth
        gsap.to(t.dirtyImg, { opacity: 0, scale: 0.3, duration: 0.22, ease: "power2.in" });

        // 3. Pop in sparkling clean tooth with bright aura
        gsap.fromTo(
          t.cleanImg,
          { opacity: 0, scale: 0.4, rotation: -14 },
          {
            opacity: 1,
            scale: 1.0,
            rotation: 0,
            duration: 0.42,
            ease: "back.out(2.6)",
          }
        );

        // 4. Diamond star sparkle glint spinning on top corner
        gsap
          .timeline({ delay: 0.14 })
          .fromTo(
            t.starSvg,
            { opacity: 0, scale: 0, rotation: 0 },
            { opacity: 1, scale: 1.6, rotation: 100, duration: 0.38, ease: "back.out(2.5)" }
          )
          .to(t.starSvg, { opacity: 0, scale: 0.4, rotation: 190, duration: 0.32, ease: "power2.in" });

        // 5. Specular gloss sweep across the clean tooth
        gsap.fromTo(
          t.shineSweep,
          { left: "-120%", opacity: 0.95 },
          { left: "160%", opacity: 0, duration: 0.55, ease: "power2.out", delay: 0.1 }
        );
      } else {
        t.dirtyImg.style.display = "none";
        t.cleanImg.style.opacity = "1";
        t.cleanImg.style.transform = "scale(1)";
        t.body.classList.add("is-clean-gleaming");
      }
    }

    function cleanAllRemainingTeeth(state) {
      state.teeth.forEach(function (t) {
        if (!t.cleared) {
          clearSingleTooth(t);
        }
      });
    }

    // Complete teardown: remove injected ad hosts and restore 100% original text
    function restoreAllTextAndCleanup(state) {
      state.teeth.forEach(function (t) {
        if (t.host && t.host.parentNode) {
          t.host.replaceWith(targetDoc.createTextNode(t.originalWord));
        }
      });
      state.teeth = [];

      var tube = targetDoc.getElementById(NS + "-falling-tube");
      if (tube && tube.parentNode) {
        tube.parentNode.removeChild(tube);
      }

      var particleRoots = targetDoc.querySelectorAll("." + NS + "-particles");
      for (var i = 0; i < particleRoots.length; i++) {
        if (particleRoots[i].parentNode) {
          particleRoots[i].parentNode.removeChild(particleRoots[i]);
        }
      }
    }

    function createFullscreenKv(cfg, state) {
      if (targetDoc.getElementById(NS + "-fullscreen-kv")) return;

      var kvOverlay = targetDoc.createElement("div");
      kvOverlay.id = NS + "-fullscreen-kv";
      kvOverlay.setAttribute("role", "dialog");
      kvOverlay.setAttribute("aria-modal", "true");

      var img = targetDoc.createElement("img");
      img.className = NS + "-kv-img";
      img.src = assetUrl(isMobile() ? "kv-mobile.png" : "kv.png");
      img.alt = "Pepsodent Germicheck+ Takeover";

      // Official Reachable cross button
      var closeBtn = targetDoc.createElement("span");
      closeBtn.id = "ReachablebannerVisionBTN";
      closeBtn.setAttribute("role", "button");
      closeBtn.setAttribute("aria-label", "Close");
      closeBtn.innerHTML = '<img src="https://static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="30" height="auto" alt="Close">';

      kvOverlay.addEventListener("click", function (e) {
        if (e.target === closeBtn || closeBtn.contains(e.target)) return;
        var destination = window.clickTag || cfg.clickTag;
        window.open(destination, "_blank");
        closeTakeover();
      });

      function closeTakeover() {
        targetDoc.body.style.overflow = "";
        restoreAllTextAndCleanup(state);

        if (window.gsap) {
          gsap.to(kvOverlay, {
            opacity: 0,
            scale: 0.97,
            duration: 0.35,
            ease: "power2.in",
            onComplete: function () {
              kvOverlay.style.display = "none";
            },
          });
        } else {
          kvOverlay.style.display = "none";
        }
      }

      closeBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        closeTakeover();
      });

      // Escape key closes takeover and cleans up
      targetDoc.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && kvOverlay.style.display === "block") {
          closeTakeover();
        }
      });

      var sheen = targetDoc.createElement("div");
      sheen.className = NS + "-kv-sheen";

      kvOverlay.appendChild(img);
      kvOverlay.appendChild(sheen);
      kvOverlay.appendChild(closeBtn);
      targetDoc.body.appendChild(kvOverlay);

      window.addEventListener(
        "resize",
        function () {
          img.src = assetUrl(isMobile() ? "kv-mobile.png" : "kv.png");
        },
        { passive: true }
      );
    }

    function showFullscreenKv() {
      var kv = targetDoc.getElementById(NS + "-fullscreen-kv");
      if (!kv) return;
      targetDoc.body.style.overflow = "hidden";
      kv.style.display = "block";

      var img = kv.querySelector("." + NS + "-kv-img");
      var sheen = kv.querySelector("." + NS + "-kv-sheen");
      var closeBtn = targetDoc.getElementById("ReachablebannerVisionBTN") || targetDoc.getElementById(NS + "-kv-close");

      if (window.gsap) {
        var tl = gsap.timeline();

        // 1. KV Container smooth fade-in
        tl.fromTo(kv, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, 0);

        // 2. Crisp, pure color punch-in (100% original brand colors)
        if (img) {
          tl.fromTo(
            img,
            { scale: 1.05, opacity: 0 },
            { scale: 1.0, opacity: 1, duration: 0.5, ease: "power2.out" },
            0
          );
        }

        // 3. Subtle glossy light reflection sweep across surface
        if (sheen) {
          sheen.style.display = "block";
          tl.fromTo(
            sheen,
            { x: "-80vw" },
            { x: "180vw", duration: 0.85, ease: "power2.out" },
            0.1
          );
        }

        // 4. Elastic pop-in for the close button
        if (closeBtn) {
          tl.fromTo(
            closeBtn,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(2)" },
            0.18
          );
        }
      } else {
        kv.style.opacity = "1";
      }
    }

    function setScrollPosition(targetY) {
      var scrollWin = targetDoc.defaultView || window;
      try {
        scrollWin.scrollTo(0, targetY);
      } catch (e) {}
      if (targetDoc.documentElement) targetDoc.documentElement.scrollTop = targetY;
      if (targetDoc.body) targetDoc.body.scrollTop = targetY;
      if (targetDoc.scrollingElement) targetDoc.scrollingElement.scrollTop = targetY;
    }

    // Extended Fluid Plunge Motion with Deep Auto-Scroll using pepsodent-tube.png
    function executeFluidLongDropMotion(state, cfg) {
      var viewportW = window.innerWidth || targetDoc.documentElement.clientWidth;
      var viewportH = window.innerHeight || targetDoc.documentElement.clientHeight;

      // Locate article center column
      var articleEl = targetDoc.querySelector(cfg.contentSelector) || targetDoc.body;
      var articleRect = articleEl.getBoundingClientRect();
      var articleCenterX = articleRect.left + articleRect.width / 2;
      if (articleCenterX < 100 || articleCenterX > viewportW - 100) {
        articleCenterX = viewportW / 2;
      }

      // Hero tube sizing (pepsodent-tube.png: 2849 x 974)
      var tubeWidth = isMobile() ? 320 : 480;
      var tubeHeight = Math.round(tubeWidth * (974 / 2849)); // ~164px on desktop

      var tube = targetDoc.getElementById(NS + "-falling-tube");
      if (!tube) {
        tube = targetDoc.createElement("div");
        tube.id = NS + "-falling-tube";
        var tubeImg = targetDoc.createElement("img");
        tubeImg.src = assetUrl("pepsodent-tube.png");
        tubeImg.alt = "Pepsodent Germicheck+ Tube";
        tube.appendChild(tubeImg);
        targetDoc.body.appendChild(tube);
      }

      tube.style.display = "block";

      // Waypoint positions for continuous fluid trajectory
      var startY = -tubeHeight - 50;
      var midY1 = viewportH * 0.4 - tubeHeight / 2;
      var midY2 = viewportH * 0.58 - tubeHeight / 2;
      var endY = viewportH + tubeHeight + 80;

      var totalTime = cfg.totalDuration; // 6.2s
      var targetScrollDist = isMobile() ? 850 : cfg.autoScrollDistance; // 1250px

      var startTime = null;

      function renderFrame(now) {
        if (!startTime) startTime = now;
        var elapsed = (now - startTime) / 1000;
        var p = Math.min(1, elapsed / totalTime);

        if (p >= 1) {
          // Finished descent: reveal Fullscreen KV
          tube.style.display = "none";
          cleanAllRemainingTeeth(state);
          showFullscreenKv();
          return;
        }

        // 1. Ultra-Fluid Vertical Progression
        var curY;
        if (p < 0.2) {
          var u1 = p / 0.2;
          var ease1 = 0.5 - 0.5 * Math.cos(Math.PI * u1);
          curY = startY + (midY1 - startY) * ease1;
        } else if (p < 0.8) {
          var u2 = (p - 0.2) / 0.6;
          curY = midY1 + (midY2 - midY1) * u2;
        } else {
          var u3 = (p - 0.8) / 0.2;
          var ease3 = 0.5 - 0.5 * Math.cos(Math.PI * u3);
          curY = midY2 + (endY - midY2) * ease3;
        }

        // 2. Deep Article Auto-Scroll
        var curScroll = 0;
        if (p < 0.14) {
          curScroll = 0;
        } else if (p < 0.82) {
          var uScroll = (p - 0.14) / 0.68;
          var easeScroll = 0.5 - 0.5 * Math.cos(Math.PI * uScroll);
          curScroll = targetScrollDist * easeScroll;
        } else {
          curScroll = targetScrollDist;
        }

        setScrollPosition(curScroll);

        // 3. Smooth, Organic Horizontal Drift
        var swayAmp = isMobile() ? 35 : 55;
        var swayX = Math.sin(p * Math.PI * 3) * swayAmp;
        var curX = articleCenterX - tubeWidth / 2 + swayX;

        // Subtle, solid banking
        var tiltDeg = Math.cos(p * Math.PI * 3) * 1.5;

        tube.style.transform =
          "translate3d(" +
          curX.toFixed(1) +
          "px, " +
          curY.toFixed(1) +
          "px, 0) rotate(" +
          tiltDeg.toFixed(1) +
          "deg)";

        // 4. Clean Teeth in Tube's Sweep Path
        var tubeRect = tube.getBoundingClientRect();

        for (var k = 0; k < state.teeth.length; k++) {
          var t = state.teeth[k];
          if (t.cleared) continue;

          var tRect = t.container.getBoundingClientRect();
          if (tRect.width === 0 || tRect.height === 0) continue;

          var inHorizontalReach = tRect.right >= tubeRect.left - 45 && tRect.left <= tubeRect.right + 45;
          var inVerticalReach = tRect.bottom >= tubeRect.top - 15 && tRect.top <= tubeRect.bottom + 35;
          var passedByTube = tubeRect.top > tRect.bottom - 10;

          if ((inHorizontalReach && inVerticalReach) || (inHorizontalReach && passedByTube) || passedByTube) {
            clearSingleTooth(t);
          }
        }

        requestAnimationFrame(renderFrame);
      }

      requestAnimationFrame(renderFrame);
    }

    function boot(cfg) {
      var state = {
        cfg: cfg,
        teeth: [],
        teethIndex: 0,
        maxTeeth: MAX_TEETH,
      };

      // 1. Headline (H1): 2 centered teeth
      var h1List = targetDoc.querySelectorAll(".details-title h1, header h1, h1");
      if (h1List.length) {
        wrapCentralWordsWithTeeth(h1List[0], state, 2);
      }

      // 2. Sub-headline (H2): 2 centered teeth
      var h2List = targetDoc.querySelectorAll(".details-title h2, header h2, h2");
      if (h2List.length) {
        wrapCentralWordsWithTeeth(h2List[0], state, 2);
      }

      // 3. Body Paragraphs (Spread across the deep scroll path)
      var paragraphs = targetDoc.querySelectorAll(
        ".details-brief.dNewsDesc p, .details-brief p, article p, .story-element p, .entry-content p, main p"
      );
      if (!paragraphs || !paragraphs.length) {
        paragraphs = targetDoc.querySelectorAll("p");
      }
      for (var p = 0; p < paragraphs.length; p++) {
        if (state.teeth.length >= state.maxTeeth) break;
        wrapCentralWordsWithTeeth(paragraphs[p], state, 2);
      }

      if (!state.teeth.length) return;

      createFullscreenKv(cfg, state);

      // Start page at top
      setScrollPosition(0);

      // Trigger fluid long drop sequence
      setTimeout(function () {
        executeFluidLongDropMotion(state, cfg);
      }, cfg.initialDelay);

      // Expose manual replay trigger for debugging / QA
      window.replayPepsodentTakeover = function () {
        var kv = targetDoc.getElementById(NS + "-fullscreen-kv");
        if (kv) kv.style.display = "none";
        setScrollPosition(0);
        restoreAllTextAndCleanup(state);
        boot(cfg);
      };
    }

    var userConfig = window.PEPSODENT_MOTION_TAKEOVER || {};
    var config = {
      contentSelector: userConfig.contentSelector || DEFAULTS.contentSelector,
      clickTag: userConfig.clickTag || DEFAULTS.clickTag,
      initialDelay: userConfig.initialDelay || DEFAULTS.initialDelay,
      totalDuration: userConfig.totalDuration || DEFAULTS.totalDuration,
      autoScrollDistance: userConfig.autoScrollDistance || DEFAULTS.autoScrollDistance,
    };

    injectStyles();
    boot(config);
  }
})();
