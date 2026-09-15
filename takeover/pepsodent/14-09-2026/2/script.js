/**
 * Pepsodent Germicheck+ — Biting Teeth Germs Takeover Creative Script
 * - Uses germ-bites.gif (~46px) chomping directly on words
 * - Tooth germ green discoloration, wavy decay underline, chew jitter & mouth crumbs
 * - Generous spacing (minimum 3 words apart) so each biting germ stands out clearly
 * - Native OS Hardware Cursor (0ms latency, zero lag) using embedded 88x88 Pepsodent tube
 * - Mobile floating Pepsodent tube on touch drag
 * - Restorative blue shine sweep & mint foam sparkle burst when brushed with Pepsodent
 * - Responsive KV Modal overlay on clearing required germs
 */
(function () {
  "use strict";

  // Bootstrap jQuery if not present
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

    var NS = "pd-germicheck";
    if (targetDoc.__PEPSODENT_GERMICHECK_INIT__) return;
    targetDoc.__PEPSODENT_GERMICHECK_INIT__ = true;

    var MOBILE_BREAKPOINT = 768;
    var HIT_RADIUS = 60; // Natural, responsive brushing radius
    var REQUIRED_CLEARS = 8; // Number of germs required to clear before KV appears
    var MAX_GERMS = 12; // Well-spaced biting germs for crisp presentation
    var WORD_MIN_LENGTH = 4;
    var MIN_WORD_GAP = 3; // Minimum words between germs to avoid overlapping

    var DEFAULTS = {
      contentSelector: ".details-brief.dNewsDesc, .details-brief, .story-element, article, .news-details, .article-content, .entry-content",
      germSize: 46,
      clickTag: "https://www.pepsodent.com.bd/",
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

    // High-Resolution 64x64 Angled Pepsodent Tube Cursor (Hardware OS cursor, 0ms latency)
    var CURSOR_B64 = "data:image/png;base64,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";

    function injectStyles() {
      if (targetDoc.getElementById(NS + "-styles")) return;

      var css = `
        /* Native Hardware OS Cursor (0ms latency, zero lag) */
        .${NS}-active, .${NS}-active * {
          cursor: url('${CURSOR_B64}') 0 0, url('${assetUrl("pepsodent-cursor.png")}') 0 0, auto !important;
        }

        .${NS}-host {
          position: relative;
          display: inline-block;
          vertical-align: baseline;
          white-space: pre;
          cursor: inherit;
        }

        /* Chomped Word — Mimicking Teeth Germ Plaque & Slime Attack */
        .${NS}-word {
          display: inline-block;
          color: #1a7506 !important; /* Authentic tooth germ green */
          text-shadow: 0 0 2px rgba(26, 117, 6, 0.4);
          text-decoration: underline wavy #2eb814 !important; /* Matching vibrant germ slime wavy underline */
          text-decoration-skip-ink: none;
          /* Jagged bite tear cut into the letters where the teeth chomp */
          -webkit-clip-path: polygon(
            0% 0%,
            34% 0%,
            37% 32%,
            42% 14%,
            46% 52%,
            50% 22%,
            55% 48%,
            59% 25%,
            63% 0%,
            100% 0%,
            100% 100%,
            0% 100%
          );
          clip-path: polygon(
            0% 0%,
            34% 0%,
            37% 32%,
            42% 14%,
            46% 52%,
            50% 22%,
            55% 48%,
            59% 25%,
            63% 0%,
            100% 0%,
            100% 100%,
            0% 100%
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

        /* Crumbs spilling from the biting jaws */
        .${NS}-crumb {
          position: absolute;
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: #398c00; box-shadow: 0 0 3px rgba(57, 140, 0, 0.75);
          pointer-events: none;
          opacity: 0.85;
          z-index: 5;
          bottom: calc(100% - 11px);
        }
        .${NS}-c1 {
          left: 42%;
          animation: ${NS}-crumb-drift-1 0.85s ease-in-out infinite;
        }
        .${NS}-c2 {
          left: 58%;
          animation: ${NS}-crumb-drift-2 1.05s ease-in-out infinite 0.25s;
        }
        @keyframes ${NS}-crumb-drift-1 {
          0% { transform: translate(0, 0) scale(1); opacity: 0.9; }
          100% { transform: translate(-4px, 7px) scale(0.3); opacity: 0; }
        }
        @keyframes ${NS}-crumb-drift-2 {
          0% { transform: translate(0, 0) scale(1); opacity: 0.9; }
          100% { transform: translate(4px, 8px) scale(0.3); opacity: 0; }
        }

        /* Restored / Cleansed Word state — Brilliant Dental Blue Shine Sweep */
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
          animation: ${NS}-blue-shine 0.35s ease-out forwards !important;
          transform-origin: center center;
        }
        .${NS}-host.is-cleansed .${NS}-crumb {
          display: none !important;
        }

        @keyframes ${NS}-blue-shine {
          0% {
            background-position: 100% 0;
            transform: scale(1);
          }
          40% {
            background-position: 50% 0;
            transform: scale(1.08);
          }
          100% {
            background-position: 0% 0;
            transform: scale(1.03);
          }
        }

        /* Biting Germ — Large chomping monster perched atop the word */
        .${NS}-germ {
          position: absolute;
          width: ${DEFAULTS.germSize}px;
          height: ${Math.round(DEFAULTS.germSize * 1.09)}px;
          left: 50%;
          bottom: calc(100% - 12px);
          transform: translateX(-50%);
          pointer-events: auto;
          padding: 12px;
          margin: -12px;
          box-sizing: content-box;
          z-index: 6;
          user-select: none;
          transition: transform 0.18s ease, opacity 0.18s ease;
          filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.25));
        }

        .${NS}-germ.is-clearing {
          transform: translateX(-50%) scale(0) !important;
          opacity: 0 !important;
          pointer-events: none !important;
        }

        /* Sparkling Cleaning Bubbles & Mint Particles */
        .${NS}-particles {
          position: fixed;
          pointer-events: none;
          z-index: 999998;
          width: 0;
          height: 0;
        }
        .${NS}-particle {
          position: absolute;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          box-shadow: 0 0 5px rgba(255, 255, 255, 0.95);
          opacity: 1;
          animation: ${NS}-fly 0.5s ease-out forwards;
        }
        @keyframes ${NS}-fly {
          0% { transform: translate(0, 0) scale(1.3); opacity: 1; }
          100% { transform: translate(var(--tx), var(--ty)) scale(0); opacity: 0; }
        }

        /* Key Visual (KV) Modal Overlay */
        .${NS}-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.75);
          z-index: 2147483647;
          display: none;
          align-items: center;
          justify-content: center;
          padding: 16px;
          opacity: 0;
        }
        .${NS}-kv-wrap {
          position: relative;
          max-width: 96vw;
          max-height: 92vh;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
        .${NS}-kv {
          display: block;
          max-width: 100%;
          max-height: 92vh;
          width: auto;
          height: auto;
          border-radius: 8px;
          box-shadow: 0 16px 48px rgba(0, 0, 0, 0.6);
        }
        .${NS}-close {
          position: absolute;
          top: -14px;
          right: -14px;
          width: 36px;
          height: 36px;
          border: none;
          border-radius: 50%;
          background: #ffffff;
          color: #222222;
          font-size: 22px;
          line-height: 1;
          font-weight: bold;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          z-index: 10;
          transition: transform 0.2s, background 0.2s;
        }
        .${NS}-close:hover {
          transform: scale(1.1);
          background: #f1f5f9;
        }
        /* Mobile Floating Tube on Touch Drag */
        #${NS}-mobile-tube {
          position: fixed;
          top: 0;
          left: 0;
          width: 125px;
          height: auto;
          pointer-events: none;
          z-index: 2147483646;
          transform-origin: 8% 50%;
          filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.45));
          display: none;
          opacity: 0;
          transition: opacity 0.12s ease;
          will-change: transform;
        }
        #${NS}-mobile-tube img {
          width: 100%;
          height: auto;
          display: block;
        }

        @media (max-width: ${MOBILE_BREAKPOINT}px) {
          .${NS}-close {
            top: -10px;
            right: -10px;
            width: 32px;
            height: 32px;
            font-size: 18px;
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

    function wrapWordsInElement(el, state, maxForThisElement) {
      if (!el || el.querySelector("." + NS + "-host")) return;
      if (state.germs.length >= state.maxGerms) return;

      var text = el.textContent;
      if (!text || !text.trim()) return;

      el.textContent = "";
      var parts = text.split(/(\s+)/);
      var frag = targetDoc.createDocumentFragment();

      var placedInElement = 0;
      var wordsSinceLast = MIN_WORD_GAP; // Allow first valid word

      parts.forEach(function (part) {
        if (/^\s+$/.test(part)) {
          frag.appendChild(targetDoc.createTextNode(part));
          return;
        }

        var eligible = isEligibleWord(part);
        var canPlace = eligible &&
                       placedInElement < maxForThisElement &&
                       state.germs.length < state.maxGerms &&
                       wordsSinceLast >= MIN_WORD_GAP;

        if (!canPlace) {
          if (eligible) wordsSinceLast += 1;
          frag.appendChild(targetDoc.createTextNode(part));
          return;
        }

        wordsSinceLast = 0;
        placedInElement += 1;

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

        function triggerClear() {
          clearGerm(germ, state);
        }

        germ.addEventListener("pointerenter", triggerClear);
        germ.addEventListener("pointerover", triggerClear);
        germ.addEventListener("click", triggerClear);
        germ.addEventListener("touchstart", triggerClear, { passive: true });

        host.addEventListener("pointerenter", triggerClear);
        host.addEventListener("click", triggerClear);

        host.appendChild(germ);
        state.germs.push(germ);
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

      var colors = ["#00b050", "#25d366", "#7adf4a", "#ffffff", "#bae6fd"];
      for (var i = 0; i < 12; i++) {
        var p = targetDoc.createElement("span");
        p.className = NS + "-particle";
        var angle = (Math.PI * 2 * i) / 12 + Math.random() * 0.4;
        var dist = 24 + Math.random() * 30;
        p.style.setProperty("--tx", Math.cos(angle) * dist + "px");
        p.style.setProperty("--ty", Math.sin(angle) * dist + "px");
        p.style.background = colors[i % colors.length];
        root.appendChild(p);
      }

      setTimeout(function () {
        if (root.parentNode) root.parentNode.removeChild(root);
      }, 500);
    }

    function unwrapGerm(germ) {
      if (germ.dataset.cleared === "1" || !germ.isConnected) return false;
      germ.dataset.cleared = "1";

      var host = germ.parentNode;
      if (host && host.classList.contains(NS + "-host")) {
        var word = host.querySelector("." + NS + "-word");
        var cleanText = word ? word.textContent : host.textContent;
        host.replaceWith(targetDoc.createTextNode(cleanText));
      } else if (germ.parentNode) {
        germ.parentNode.removeChild(germ);
      }
      return true;
    }

    function clearGerm(germ, state) {
      if (germ.dataset.cleared === "1") return;
      germ.dataset.cleared = "1";
      germ.classList.add("is-clearing");

      var host = germ.parentNode;
      if (host && host.classList.contains(NS + "-host")) {
        host.classList.add("is-cleansed");
      }

      var rect = germ.getBoundingClientRect();
      burstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);

      setTimeout(function () {
        if (host && host.parentNode) {
          var word = host.querySelector("." + NS + "-word");
          var cleanText = word ? word.textContent : host.textContent;
          host.replaceWith(targetDoc.createTextNode(cleanText));
        } else if (germ.parentNode) {
          germ.parentNode.removeChild(germ);
        }
      }, 360);

      state.removed += 1;
      maybeShowKv(state);
    }

    function removeAllGerms(state) {
      state.germs.forEach(function (germ) {
        if (unwrapGerm(germ)) state.removed += 1;
      });
    }

    // Reveal KV after brushing required germs, with breath to observe clean page
    function maybeShowKv(state) {
      if (state.kvShown) return;
      var threshold = Math.min(REQUIRED_CLEARS, state.total);
      if (state.removed >= threshold) {
        state.kvShown = true;
        setTimeout(function () {
          showKvOverlay(state);
          targetDoc.documentElement.classList.remove(NS + "-active");
        }, 450);
      }
    }

    function showKvOverlay(state) {
      var cfg = state.cfg;
      var existing = targetDoc.getElementById(NS + "-overlay");
      if (existing) {
        existing.style.display = "flex";
        if (window.gsap) {
          gsap.fromTo(existing, { opacity: 0 }, { opacity: 1, duration: 0.3 });
          var w = existing.querySelector("." + NS + "-kv-wrap");
          if (w) gsap.fromTo(w, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.4)" });
        } else {
          existing.style.opacity = "1";
        }
        return;
      }

      var overlay = targetDoc.createElement("div");
      overlay.id = NS + "-overlay";
      overlay.className = NS + "-overlay";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");

      var wrap = targetDoc.createElement("div");
      wrap.className = NS + "-kv-wrap";

      var img = targetDoc.createElement("img");
      img.className = NS + "-kv";
      img.src = assetUrl(isMobile() ? "kv-mobile.png" : "kv.png");
      img.alt = "Pepsodent Germicheck+ Double Calcium";

      wrap.addEventListener("click", function (e) {
        if (e.target === closeBtn) return;
        var destination = window.clickTag || cfg.clickTag;
        window.open(destination, "_blank");
      });

      var closeBtn = targetDoc.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = NS + "-close";
      closeBtn.setAttribute("aria-label", "Close");
      closeBtn.innerHTML = "&times;";

      function closeOverlay() {
        if (window.gsap) {
          gsap.to(wrap, {
            scale: 0.75,
            opacity: 0,
            duration: 0.3,
            ease: "power2.in",
            onComplete: function () {
              overlay.style.display = "none";
              targetDoc.documentElement.classList.remove(NS + "-active");
            },
          });
          gsap.to(overlay, { opacity: 0, duration: 0.3 });
        } else {
          overlay.style.display = "none";
          targetDoc.documentElement.classList.remove(NS + "-active");
        }
      }

      closeBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        removeAllGerms(state);
        closeOverlay();
      });

      overlay.addEventListener("click", function (e) {
        if (e.target === overlay) {
          closeOverlay();
        }
      });

      wrap.appendChild(img);
      wrap.appendChild(closeBtn);
      overlay.appendChild(wrap);
      targetDoc.body.appendChild(overlay);

      overlay.style.display = "flex";
      if (window.gsap) {
        gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.35 });
        gsap.fromTo(wrap, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.4)" });
      } else {
        overlay.style.opacity = "1";
      }
    }

    function createMobileTubeElement() {
      if (targetDoc.getElementById(NS + "-mobile-tube")) return;
      var tube = targetDoc.createElement("div");
      tube.id = NS + "-mobile-tube";
      var img = targetDoc.createElement("img");
      img.src = assetUrl("pepsodent-tube.png");
      img.alt = "Pepsodent";
      tube.appendChild(img);
      targetDoc.body.appendChild(tube);
    }

    // Wide Proximity Clear for Easy Clearing on Mouse & Touch
    function bindPointerTracking(state) {
      var ticking = false;
      var mobileTube = targetDoc.getElementById(NS + "-mobile-tube");

      function updateMobileTube(clientX, clientY, show) {
        if (!mobileTube || state.kvShown) return;
        if (!show) {
          mobileTube.style.opacity = "0";
          return;
        }
        mobileTube.style.transform = "translate3d(" + (clientX - 10) + "px, " + (clientY - 45) + "px, 0) rotate(-32deg)";
        mobileTube.style.display = "block";
        mobileTube.style.opacity = "1";
      }

      function checkProximity(clientX, clientY) {
        if (state.kvShown) return;

        // Native hit element check
        var touched = targetDoc.elementFromPoint(clientX, clientY);
        if (touched) {
          if (touched.classList && touched.classList.contains(NS + "-germ")) {
            clearGerm(touched, state);
            return;
          }
          if (touched.classList && touched.classList.contains(NS + "-host")) {
            var g = touched.querySelector("." + NS + "-germ");
            if (g) {
              clearGerm(g, state);
              return;
            }
          }
          if (touched.parentElement && touched.parentElement.classList && touched.parentElement.classList.contains(NS + "-host")) {
            var g2 = touched.parentElement.querySelector("." + NS + "-germ");
            if (g2) {
              clearGerm(g2, state);
              return;
            }
          }
        }

        // Distance check for 60px radius
        for (var i = 0; i < state.germs.length; i++) {
          var germEl = state.germs[i];
          if (germEl.dataset.cleared === "1" || !germEl.isConnected) continue;
          var rect = germEl.getBoundingClientRect();
          if (!rect.width) continue;
          var cx = rect.left + rect.width / 2;
          var cy = rect.top + rect.height / 2;
          var dx = clientX - cx;
          var dy = clientY - cy;
          if (dx * dx + dy * dy <= HIT_RADIUS * HIT_RADIUS) {
            clearGerm(germEl, state);
          }
        }
      }

      function onMove(e) {
        if (state.kvShown || ticking) return;
        ticking = true;

        var clientX, clientY;
        if (e.touches && e.touches[0]) {
          clientX = e.touches[0].clientX;
          clientY = e.touches[0].clientY;
          updateMobileTube(clientX, clientY, true);
        } else {
          clientX = e.clientX;
          clientY = e.clientY;
        }

        requestAnimationFrame(function () {
          checkProximity(clientX, clientY);
          ticking = false;
        });
      }

      function onTouchEnd() {
        updateMobileTube(0, 0, false);
      }

      targetDoc.addEventListener("mousemove", onMove, { passive: true });
      targetDoc.addEventListener("touchmove", onMove, { passive: true });
      targetDoc.addEventListener("touchstart", onMove, { passive: true });
      targetDoc.addEventListener("touchend", onTouchEnd, { passive: true });
      targetDoc.addEventListener("touchcancel", onTouchEnd, { passive: true });
    }

    function boot(cfg) {
      var state = {
        cfg: cfg,
        germs: [],
        germIndex: 0,
        removed: 0,
        total: 0,
        maxGerms: MAX_GERMS,
        kvShown: false,
      };

      // 1. Headline (H1): Max 2 well-spaced biting germs
      var h1List = targetDoc.querySelectorAll(".details-title h1, header h1, h1");
      if (h1List.length) {
        wrapWordsInElement(h1List[0], state, 2);
      }

      // 2. Sub-headline (H2): Max 2 biting germs
      var h2List = targetDoc.querySelectorAll(".details-title h2, header h2, h2");
      if (h2List.length) {
        wrapWordsInElement(h2List[0], state, 2);
      }

      // 3. Caption: Max 1 biting germ
      var captionList = targetDoc.querySelectorAll(".details-img-caption span, figcaption, .caption");
      if (captionList.length) {
        wrapWordsInElement(captionList[0], state, 1);
      }

      // 4. Body Paragraphs: Max 2 biting germs per paragraph until maxGerms reached
      var paragraphs = targetDoc.querySelectorAll(
        ".details-brief.dNewsDesc p, .details-brief p, article p, .story-element p, .entry-content p, main p"
      );
      if (!paragraphs || !paragraphs.length) {
        paragraphs = targetDoc.querySelectorAll("p");
      }
      for (var p = 0; p < paragraphs.length; p++) {
        if (state.germs.length >= state.maxGerms) break;
        wrapWordsInElement(paragraphs[p], state, 2);
      }

      state.total = state.germs.length;
      if (!state.total) return;

      createMobileTubeElement();
      targetDoc.documentElement.classList.add(NS + "-active");
      bindPointerTracking(state);

      window.addEventListener(
        "resize",
        function () {
          var overlay = targetDoc.getElementById(NS + "-overlay");
          if (!overlay) return;
          var kv = overlay.querySelector("." + NS + "-kv");
          if (kv) kv.src = assetUrl(isMobile() ? "kv-mobile.png" : "kv.png");
        },
        { passive: true }
      );
    }

    var userConfig = (window.PEPSODENT_GERMICHECK || {});
    var config = {
      contentSelector: userConfig.contentSelector || DEFAULTS.contentSelector,
      germSize: userConfig.germSize || DEFAULTS.germSize,
      clickTag: userConfig.clickTag || DEFAULTS.clickTag,
    };

    injectStyles();
    boot(config);
  }
})();
