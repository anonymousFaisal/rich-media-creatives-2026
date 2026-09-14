/**
 * Pepsodent Germicheck+ — In-Article Rich Media Script
 * - Native OS Hardware Cursor (0ms latency, zero lag) using embedded 64x64 Pepsodent tube
 * - Stationary germs directly on text (no floating / wobble)
 * - Generous 80px+ clear radius for effortless clearing
 * - Fast KV appearance: clears after only 3 germs (small amount)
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
    var HIT_RADIUS = 55; // Natural brushing radius
    var REQUIRED_CLEARS = 25; // Requires brushing 25 germs before KV appears
    var WORD_MIN_LENGTH = 3;
    var GERM_CHANCE = 0.32;

    var DEFAULTS = {
      contentSelector: ".details-brief.dNewsDesc, .details-brief, .story-element, article, .news-details, .article-content, .entry-content",
      germSize: 32,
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
          display: inline;
          white-space: pre-wrap;
        }

        /* Stationary Germs - no floating or wobble */
        .${NS}-germ {
          position: absolute;
          width: ${DEFAULTS.germSize}px;
          height: ${DEFAULTS.germSize}px;
          left: 50%;
          top: -1.05em;
          transform: translateX(-50%);
          pointer-events: auto;
          /* Natural hit padding for precise and responsive clearing */
          padding: 12px;
          margin: -12px;
          box-sizing: content-box;
          z-index: 5;
          user-select: none;
          transition: transform 0.15s ease, opacity 0.15s ease;
        }

        .${NS}-germ.is-clearing {
          transform: translateX(-50%) scale(0) !important;
          opacity: 0 !important;
          pointer-events: none !important;
        }

        /* Lightweight Particle Bursts */
        .${NS}-particles {
          position: fixed;
          pointer-events: none;
          z-index: 999998;
          width: 0;
          height: 0;
        }
        .${NS}-particle {
          position: absolute;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #6fdc4a;
          box-shadow: 0 0 6px rgba(111, 220, 74, 0.9);
          opacity: 1;
          animation: ${NS}-fly 0.5s ease-out forwards;
        }
        @keyframes ${NS}-fly {
          0% { transform: translate(0, 0) scale(1.2); opacity: 1; }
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
          width: 90px;
          height: auto;
          pointer-events: none;
          z-index: 2147483646;
          /* Positioned above thumb/finger so it's always clearly visible */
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

    function shouldGermWord(word, isHeading) {
      var chance = isHeading ? 0.45 : GERM_CHANCE;
      return word.length >= WORD_MIN_LENGTH && /[a-zA-Z\u0980-\u09FF]/.test(word) && Math.random() < chance;
    }

    function wrapWordsInElement(el, state, isHeading) {
      if (!el || el.querySelector("." + NS + "-host")) return;

      var text = el.textContent;
      if (!text || !text.trim()) return;

      el.textContent = "";
      var parts = text.split(/(\s+)/);
      var frag = targetDoc.createDocumentFragment();

      parts.forEach(function (part) {
        if (/^\s+$/.test(part)) {
          frag.appendChild(targetDoc.createTextNode(part));
          return;
        }
        if (!shouldGermWord(part, isHeading)) {
          frag.appendChild(targetDoc.createTextNode(part));
          return;
        }

        var host = targetDoc.createElement("span");
        host.className = NS + "-host";
        host.appendChild(targetDoc.createTextNode(part));

        var germ = targetDoc.createElement("img");
        germ.className = NS + "-germ";
        germ.src = assetUrl(state.germIndex % 2 === 0 ? "GERM-A.gif" : "Germ-B.gif");
        germ.alt = "Germ";
        germ.draggable = false;
        germ.dataset.germId = String(state.germIndex);
        state.germIndex += 1;

        // Instant clear on hover, click, and tap
        germ.addEventListener("pointerenter", function () {
          clearGerm(germ, state);
        });
        germ.addEventListener("pointerover", function () {
          clearGerm(germ, state);
        });
        germ.addEventListener("click", function () {
          clearGerm(germ, state);
        });
        germ.addEventListener("touchstart", function () {
          clearGerm(germ, state);
        }, { passive: true });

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

      var colors = ["#7adf4a", "#5bc93a", "#98f06a", "#ffffff"];
      for (var i = 0; i < 10; i++) {
        var p = targetDoc.createElement("span");
        p.className = NS + "-particle";
        var angle = (Math.PI * 2 * i) / 10 + Math.random() * 0.4;
        var dist = 22 + Math.random() * 28;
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
        host.replaceWith(targetDoc.createTextNode(host.textContent));
      } else if (germ.parentNode) {
        germ.parentNode.removeChild(germ);
      }
      return true;
    }

    function clearGerm(germ, state) {
      if (germ.dataset.cleared === "1") return;
      germ.dataset.cleared = "1";
      germ.classList.add("is-clearing");

      var rect = germ.getBoundingClientRect();
      burstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);

      setTimeout(function () {
        var host = germ.parentNode;
        if (host && host.classList.contains(NS + "-host")) {
          host.replaceWith(targetDoc.createTextNode(host.textContent));
        } else if (germ.parentNode) {
          germ.parentNode.removeChild(germ);
        }
      }, 120);

      state.removed += 1;
      maybeShowKv(state);
    }

    function removeAllGerms(state) {
      state.germs.forEach(function (germ) {
        if (unwrapGerm(germ)) state.removed += 1;
      });
    }

    // Reveal KV after user brushes 25 germs, with a 450ms breath to see the final burst
    function maybeShowKv(state) {
      if (state.kvShown) return;
      if (state.removed >= REQUIRED_CLEARS) {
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
      img.src = assetUrl(isMobile() ? "mobile-kv-2.png" : "Kv2.png");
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
      img.src = assetUrl("Germicheck_Hercules_190g_Tube.png");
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
        // Offset slightly above and right of finger so thumb doesn't cover tube
        mobileTube.style.transform = "translate3d(" + (clientX - 10) + "px, " + (clientY - 45) + "px, 0) rotate(-32deg)";
        mobileTube.style.display = "block";
        mobileTube.style.opacity = "1";
      }

      function checkProximity(clientX, clientY) {
        if (state.kvShown) return;

        // Native hit element check
        var touched = targetDoc.elementFromPoint(clientX, clientY);
        if (touched && touched.classList && touched.classList.contains(NS + "-germ")) {
          clearGerm(touched, state);
          return;
        }

        // Distance check for 55px radius
        for (var i = 0; i < state.germs.length; i++) {
          var g = state.germs[i];
          if (g.dataset.cleared === "1" || !g.isConnected) continue;
          var rect = g.getBoundingClientRect();
          if (!rect.width) continue;
          var cx = rect.left + rect.width / 2;
          var cy = rect.top + rect.height / 2;
          var dx = clientX - cx;
          var dy = clientY - cy;
          if (dx * dx + dy * dy <= HIT_RADIUS * HIT_RADIUS) {
            clearGerm(g, state);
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
        kvShown: false,
      };

      // 1. Target Title and Subtitle above the fold first (guarantees germs visible immediately on load)
      var headings = targetDoc.querySelectorAll(
        ".details-title h1, .details-title h2, h1, h2, .details-img-caption span, header h1, header h2"
      );
      headings.forEach(function (h) {
        wrapWordsInElement(h, state, true);
      });

      // 2. Target Article Body paragraphs
      var paragraphs = targetDoc.querySelectorAll(
        ".details-brief.dNewsDesc p, .details-brief p, article p, .story-element p, .entry-content p, main p"
      );
      if (!paragraphs || !paragraphs.length) {
        paragraphs = targetDoc.querySelectorAll("p");
      }
      paragraphs.forEach(function (p) {
        wrapWordsInElement(p, state, false);
      });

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
          if (kv) kv.src = assetUrl(isMobile() ? "mobile-kv-2.png" : "Kv2.png");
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
