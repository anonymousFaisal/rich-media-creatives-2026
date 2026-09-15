/**
 * Pepsodent Germicheck+ — Long Fluid Fall & Deep Auto-Scroll Takeover (Folder 3)
 * - Extended 4.8s cinematic sequence: plenty of time to enjoy the journey
 * - Deep article auto-scroll (1250px on desktop, 850px on mobile)
 * - Ultra-fluid continuous gravity-driven descent with smooth organic drift
 * - 14 biting germs spread down the article, 100% eradicated in the tube's wake
 * - Large 480px hero packet with deep drop shadow
 * - Fullscreen edge-to-edge KV takeover (100vw x 100vh) with object-fit: cover
 * - Blockbuster KV appearance: zoom-punch bloom, enamel shine sweep, and elastic close button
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
    var MAX_GERMS = 14;
    var WORD_MIN_LENGTH = 4;

    var DEFAULTS = {
      contentSelector: ".details-brief.dNewsDesc, .details-brief, .story-element, article, .news-details, .article-content, .entry-content",
      germSize: 46,
      clickTag: "https://www.pepsodent.com.bd/",
      initialDelay: 750, // Delay so viewer sees biting germs before the drop starts
      totalDuration: 4.8, // Extended duration for deep, fluid motion
      autoScrollDistance: 1250, // Deep scroll down the article
    };

    function getAssetBase() {
      var scripts = document.getElementsByTagName("script");
      for (var i = scripts.length - 1; i >= 0; i--) {
        if (scripts[i].src && (scripts[i].src.indexOf("script.js") !== -1 || scripts[i].src.indexOf("pepsodent") !== -1)) {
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
        /* Overrule smooth-scroll CSS so frame-by-frame JS scrolling executes instantly */
        html, :root {
          scroll-behavior: auto !important;
        }

        /* Chomped Word — Tooth Germ Plaque & Slime */
        .${NS}-host {
          position: relative;
          display: inline-block;
          vertical-align: baseline;
          white-space: pre;
        }

        .${NS}-word {
          display: inline-block;
          color: #1a7506 !important;
          text-shadow: 0 0 2px rgba(26, 117, 6, 0.4);
          text-decoration: underline wavy #2eb814 !important;
          text-decoration-skip-ink: none;
          -webkit-clip-path: polygon(
            0% 0%, 34% 0%, 37% 32%, 42% 14%, 46% 52%, 50% 22%, 55% 48%, 59% 25%, 63% 0%, 100% 0%, 100% 100%, 0% 100%
          );
          clip-path: polygon(
            0% 0%, 34% 0%, 37% 32%, 42% 14%, 46% 52%, 50% 22%, 55% 48%, 59% 25%, 63% 0%, 100% 0%, 100% 100%, 0% 100%
          );
          transition: color 0.25s ease, text-shadow 0.25s ease;
          animation: ${NS}-chew-jitter 0.65s ease-in-out infinite alternate;
          transform-origin: center top;
        }

        @keyframes ${NS}-chew-jitter {
          0% { transform: translateY(0) rotate(0deg); }
          30% { transform: translateY(-0.8px) rotate(-0.5deg); }
          70% { transform: translateY(0.6px) rotate(0.4deg); }
          100% { transform: translateY(-0.3px) rotate(0deg); }
        }

        /* Crumb particles spilling from chewing teeth */
        .${NS}-crumb {
          position: absolute;
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: #398c00;
          box-shadow: 0 0 3px rgba(57, 140, 0, 0.75);
          pointer-events: none;
          opacity: 0.85;
          z-index: 5;
          bottom: calc(100% - 11px);
        }
        .${NS}-c1 { left: 42%; animation: ${NS}-crumb-drift-1 0.85s ease-in-out infinite; }
        .${NS}-c2 { left: 58%; animation: ${NS}-crumb-drift-2 1.05s ease-in-out infinite 0.25s; }

        @keyframes ${NS}-crumb-drift-1 {
          0% { transform: translate(0, 0) scale(1); opacity: 0.9; }
          100% { transform: translate(-4px, 7px) scale(0.3); opacity: 0; }
        }
        @keyframes ${NS}-crumb-drift-2 {
          0% { transform: translate(0, 0) scale(1); opacity: 0.9; }
          100% { transform: translate(4px, 8px) scale(0.3); opacity: 0; }
        }

        /* Restored Word State — Dental Blue Shine Sweep */
        .${NS}-host.is-cleansed {
          z-index: 10;
        }
        .${NS}-host.is-cleansed .${NS}-word {
          text-decoration: none !important;
          -webkit-clip-path: none !important;
          clip-path: none !important;
          background: linear-gradient(
            115deg,
            #0284c7 0%,
            #38bdf8 30%,
            #ffffff 50%,
            #38bdf8 70%,
            #0284c7 100%
          ) !important;
          background-size: 240% 100% !important;
          -webkit-background-clip: text !important;
          -webkit-text-fill-color: transparent !important;
          filter: drop-shadow(0 0 5px rgba(56, 189, 248, 0.95)) drop-shadow(0 0 12px rgba(2, 132, 199, 0.55));
          animation: ${NS}-blue-shine 0.4s ease-out forwards !important;
          transform-origin: center center;
        }
        .${NS}-host.is-cleansed .${NS}-crumb {
          display: none !important;
        }

        @keyframes ${NS}-blue-shine {
          0% { background-position: 100% 0; transform: scale(1); }
          40% { background-position: 50% 0; transform: scale(1.08); }
          100% { background-position: 0% 0; transform: scale(1.02); }
        }

        /* Biting Germ perched on word */
        .${NS}-germ {
          position: absolute;
          width: ${DEFAULTS.germSize}px;
          height: ${Math.round(DEFAULTS.germSize * 1.09)}px;
          left: 50%;
          bottom: calc(100% - 12px);
          transform: translateX(-50%);
          pointer-events: none;
          z-index: 6;
          user-select: none;
          transition: transform 0.16s ease, opacity 0.16s ease;
          filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.25));
        }

        .${NS}-germ.is-clearing {
          transform: translateX(-50%) scale(0) !important;
          opacity: 0 !important;
        }

        /* Mint Sparkle Burst in Tube's Wake */
        .${NS}-particles {
          position: fixed;
          pointer-events: none;
          z-index: 2147483644;
          width: 0;
          height: 0;
        }
        .${NS}-particle {
          position: absolute;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          box-shadow: 0 0 7px rgba(255, 255, 255, 0.95);
          opacity: 1;
          animation: ${NS}-particle-fly 0.55s cubic-bezier(0.1, 0.8, 0.3, 1) forwards;
        }
        @keyframes ${NS}-particle-fly {
          0% { transform: translate(0, 0) scale(1.6); opacity: 1; }
          100% { transform: translate(var(--tx), var(--ty)) scale(0); opacity: 0; }
        }

        /* Large Hero Horizontal Pepsodent Tube */
        #${NS}-falling-tube {
          position: fixed;
          top: 0;
          left: 0;
          width: 480px;
          height: auto;
          pointer-events: none;
          z-index: 2147483646;
          transform-origin: center center;
          filter: drop-shadow(0 22px 45px rgba(0, 0, 0, 0.65));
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

        /* Subtle glossy sheen sweep (blends naturally without color distortion) */
        .${NS}-sheen {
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

        /* High-contrast accessible Close button */
        #${NS}-kv-close {
          position: absolute;
          top: 22px;
          right: 26px;
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: #ffffff;
          color: #0f172a;
          font-size: 28px;
          line-height: 1;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.55), 0 0 0 2px rgba(56, 189, 248, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          border: none;
          z-index: 2147483649;
          transition: transform 0.2s ease, background 0.2s ease;
        }
        #${NS}-kv-close:hover {
          transform: scale(1.12);
          background: #f1f5f9;
        }

        @media (max-width: ${MOBILE_BREAKPOINT}px) {
          #${NS}-kv-close {
            top: 16px;
            right: 16px;
            width: 40px;
            height: 40px;
            font-size: 24px;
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

    // Place germs centrally in the text along the tube's plunge path
    function wrapCentralWordsInElement(el, state, maxForThisElement) {
      if (!el || el.querySelector("." + NS + "-host")) return;
      if (state.germs.length >= state.maxGerms) return;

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
        var startIdx = Math.floor(wordIndices.length * 0.20);
        var endIdx = Math.ceil(wordIndices.length * 0.80);
        var candidates = wordIndices.slice(startIdx, endIdx);
        if (!candidates.length) candidates = wordIndices;

        var step = Math.max(1, Math.floor(candidates.length / maxForThisElement));
        for (var c = 0; c < candidates.length && Object.keys(chosenSet).length < maxForThisElement; c += step) {
          chosenSet[candidates[c]] = true;
        }
      }

      parts.forEach(function (part, idx) {
        if (!chosenSet[idx] || state.germs.length >= state.maxGerms) {
          frag.appendChild(targetDoc.createTextNode(part));
          return;
        }

        var host = targetDoc.createElement("span");
        host.className = NS + "-host";

        var wordSpan = targetDoc.createElement("span");
        wordSpan.className = NS + "-word";
        wordSpan.textContent = part;
        host.appendChild(wordSpan);

        var c1 = targetDoc.createElement("span");
        c1.className = NS + "-crumb " + NS + "-c1";
        var c2 = targetDoc.createElement("span");
        c2.className = NS + "-crumb " + NS + "-c2";
        host.appendChild(c1);
        host.appendChild(c2);

        var germ = targetDoc.createElement("img");
        germ.className = NS + "-germ";
        germ.src = assetUrl("germ-bites.gif");
        germ.alt = "Biting Germ";
        germ.draggable = false;
        germ.dataset.germId = String(state.germIndex);
        state.germIndex += 1;

        host.appendChild(germ);
        state.germs.push({
          element: germ,
          host: host,
          cleared: false,
        });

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

      var colors = ["#00b050", "#25d366", "#7adf4a", "#ffffff", "#38bdf8", "#0284c7"];
      for (var i = 0; i < 16; i++) {
        var p = targetDoc.createElement("span");
        p.className = NS + "-particle";
        var angle = (Math.PI * 2 * i) / 16 + (Math.random() * 0.4 - 0.2);
        var dist = 35 + Math.random() * 50;
        p.style.setProperty("--tx", Math.cos(angle) * dist + "px");
        p.style.setProperty("--ty", Math.sin(angle) * dist + "px");
        p.style.background = colors[i % colors.length];
        root.appendChild(p);
      }

      setTimeout(function () {
        if (root.parentNode) root.parentNode.removeChild(root);
      }, 600);
    }

    function clearSingleGerm(germData) {
      if (germData.cleared) return;
      germData.cleared = true;

      var germEl = germData.element;
      var host = germData.host;

      germEl.classList.add("is-clearing");
      if (host) host.classList.add("is-cleansed");

      var rect = germEl.getBoundingClientRect();
      var px = rect.left + rect.width / 2;
      var py = rect.top + rect.height / 2;
      burstParticles(px, py);

      setTimeout(function () {
        if (host && host.parentNode) {
          var word = host.querySelector("." + NS + "-word");
          var cleanText = word ? word.textContent : host.textContent;
          host.replaceWith(targetDoc.createTextNode(cleanText));
        }
      }, 400);
    }

    function cleanAllRemainingGerms(state) {
      state.germs.forEach(function (g) {
        if (!g.cleared) {
          clearSingleGerm(g);
        }
      });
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

      var shine = targetDoc.createElement("div");
      shine.className = NS + "-shine-sweep";

      var closeBtn = targetDoc.createElement("button");
      closeBtn.type = "button";
      closeBtn.id = NS + "-kv-close";
      closeBtn.setAttribute("aria-label", "Close");
      closeBtn.innerHTML = "&times;";

      kvOverlay.addEventListener("click", function (e) {
        if (e.target === closeBtn) return;
        var destination = window.clickTag || cfg.clickTag;
        window.open(destination, "_blank");
      });

      function closeTakeover() {
        cleanAllRemainingGerms(state);
        targetDoc.body.style.overflow = "";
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

      var sheen = targetDoc.createElement("div");
      sheen.className = NS + "-sheen";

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

    // Clean, high-impact reveal for Fullscreen KV:
    // - Smooth fade-in & punch-in (100% original brand colors)
    // - Delicate glossy sheen glint (mix-blend-mode: screen, no color distortion)
    // - Elastic pop-in for close button
    function showFullscreenKv() {
      var kv = targetDoc.getElementById(NS + "-fullscreen-kv");
      if (!kv) return;
      targetDoc.body.style.overflow = "hidden";
      kv.style.display = "block";

      var img = kv.querySelector("." + NS + "-kv-img");
      var sheen = kv.querySelector("." + NS + "-sheen");
      var closeBtn = targetDoc.getElementById(NS + "-kv-close");

      if (window.gsap) {
        var tl = gsap.timeline();

        // 1. KV Container smooth fade-in
        tl.fromTo(kv, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, 0);

        // 2. Crisp, pure color punch-in (100% original brand colors, ZERO brightness alteration)
        if (img) {
          tl.fromTo(
            img,
            { scale: 1.05, opacity: 0 },
            { scale: 1.0, opacity: 1, duration: 0.5, ease: "power2.out" },
            0
          );
        }

        // 3. Subtle glossy light reflection sweep across surface (screen blended, preserves deep colors)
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

    // Extended Fluid Plunge Motion with Deep Auto-Scroll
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

      // Large hero packet
      var tubeWidth = isMobile() ? 320 : 480;
      var tubeHeight = Math.round(tubeWidth * (1145 / 3728)); // ~147px on desktop

      var tube = targetDoc.getElementById(NS + "-falling-tube");
      if (!tube) {
        tube = targetDoc.createElement("div");
        tube.id = NS + "-falling-tube";
        var tubeImg = targetDoc.createElement("img");
        tubeImg.src = assetUrl("pepsodent.png");
        tubeImg.alt = "Pepsodent Germicheck+";
        tube.appendChild(tubeImg);
        targetDoc.body.appendChild(tube);
      }

      tube.style.display = "block";

      // Waypoint positions for continuous fluid trajectory
      var startY = -tubeHeight - 50;
      var midY1 = viewportH * 0.40 - tubeHeight / 2;
      var midY2 = viewportH * 0.58 - tubeHeight / 2;
      var endY = viewportH + tubeHeight + 80;

      var totalTime = cfg.totalDuration; // 4.8s
      var targetScrollDist = isMobile() ? 850 : cfg.autoScrollDistance; // 1250px

      var startTime = null;

      function renderFrame(now) {
        if (!startTime) startTime = now;
        var elapsed = (now - startTime) / 1000;
        var p = Math.min(1, elapsed / totalTime);

        if (p >= 1) {
          // Finished descent: reveal Fullscreen KV
          tube.style.display = "none";
          cleanAllRemainingGerms(state);
          showFullscreenKv();
          return;
        }

        // 1. Ultra-Fluid Vertical Progression (Smooth unbroken trajectory)
        var curY;
        if (p < 0.20) {
          // Smooth entry drop from top to mid-upper screen
          var u1 = p / 0.20;
          var ease1 = 0.5 - 0.5 * Math.cos(Math.PI * u1);
          curY = startY + (midY1 - startY) * ease1;
        } else if (p < 0.80) {
          // Steady, continuous downward drift through the center zone while scrolling deeply
          var u2 = (p - 0.20) / 0.60;
          curY = midY1 + (midY2 - midY1) * u2;
        } else {
          // Accelerating plunge off the bottom of the screen
          var u3 = (p - 0.80) / 0.20;
          var ease3 = 0.5 - 0.5 * Math.cos(Math.PI * u3);
          curY = midY2 + (endY - midY2) * ease3;
        }

        // 2. Deep Article Auto-Scroll (From p=0.14 to p=0.82)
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

        // 3. Smooth, Organic Horizontal Drift (Gentle wide curve across the text)
        var swayAmp = isMobile() ? 35 : 55;
        var swayX = Math.sin(p * Math.PI * 3) * swayAmp;
        var curX = articleCenterX - tubeWidth / 2 + swayX;

        // Subtle, solid banking (gentle ±1.5deg tilt, no wobbly oscillation)
        var tiltDeg = Math.cos(p * Math.PI * 3) * 1.5;

        tube.style.transform =
          "translate3d(" +
          curX.toFixed(1) +
          "px, " +
          curY.toFixed(1) +
          "px, 0) rotate(" +
          tiltDeg.toFixed(1) +
          "deg)";

        // 4. 100% Germ Eradication Check:
        // Any active germ that enters the broad 480px tube's hit zone or is passed vertically gets wiped clean!
        var tubeRect = tube.getBoundingClientRect();

        for (var k = 0; k < state.germs.length; k++) {
          var g = state.germs[k];
          if (g.cleared) continue;

          var gRect = g.element.getBoundingClientRect();
          if (gRect.width === 0 || gRect.height === 0) continue;

          var inHorizontalReach = gRect.right >= tubeRect.left - 45 && gRect.left <= tubeRect.right + 45;
          var inVerticalReach = gRect.bottom >= tubeRect.top - 15 && gRect.top <= tubeRect.bottom + 35;
          var passedByTube = tubeRect.top > gRect.bottom - 10;

          if ((inHorizontalReach && inVerticalReach) || (inHorizontalReach && passedByTube) || passedByTube) {
            clearSingleGerm(g);
          }
        }

        requestAnimationFrame(renderFrame);
      }

      requestAnimationFrame(renderFrame);
    }

    function boot(cfg) {
      var state = {
        cfg: cfg,
        germs: [],
        germIndex: 0,
        maxGerms: MAX_GERMS,
      };

      // 1. Headline (H1): 2 centered biting germs
      var h1List = targetDoc.querySelectorAll(".details-title h1, header h1, h1");
      if (h1List.length) {
        wrapCentralWordsInElement(h1List[0], state, 2);
      }

      // 2. Sub-headline (H2): 2 centered biting germs
      var h2List = targetDoc.querySelectorAll(".details-title h2, header h2, h2");
      if (h2List.length) {
        wrapCentralWordsInElement(h2List[0], state, 2);
      }

      // 3. Body Paragraphs (Spread across the deep scroll path)
      var paragraphs = targetDoc.querySelectorAll(
        ".details-brief.dNewsDesc p, .details-brief p, article p, .story-element p, .entry-content p, main p"
      );
      if (!paragraphs || !paragraphs.length) {
        paragraphs = targetDoc.querySelectorAll("p");
      }
      for (var p = 0; p < paragraphs.length; p++) {
        if (state.germs.length >= state.maxGerms) break;
        wrapCentralWordsInElement(paragraphs[p], state, 2);
      }

      if (!state.germs.length) return;

      createFullscreenKv(cfg, state);

      // Start page at top
      setScrollPosition(0);

      // Trigger fluid long drop sequence
      setTimeout(function () {
        executeFluidLongDropMotion(state, cfg);
      }, cfg.initialDelay);

      // Expose manual test trigger for debugging / QA
      window.replayPepsodentTakeover = function () {
        var kv = targetDoc.getElementById(NS + "-fullscreen-kv");
        if (kv) kv.style.display = "none";
        setScrollPosition(0);
        boot(cfg);
      };
    }

    var userConfig = window.PEPSODENT_MOTION_TAKEOVER || {};
    var config = {
      contentSelector: userConfig.contentSelector || DEFAULTS.contentSelector,
      germSize: userConfig.germSize || DEFAULTS.germSize,
      clickTag: userConfig.clickTag || DEFAULTS.clickTag,
      initialDelay: userConfig.initialDelay || DEFAULTS.initialDelay,
      totalDuration: userConfig.totalDuration || DEFAULTS.totalDuration,
      autoScrollDistance: userConfig.autoScrollDistance || DEFAULTS.autoScrollDistance,
    };

    injectStyles();
    boot(config);
  }
})();
