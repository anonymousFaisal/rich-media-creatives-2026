// Check if jQuery is already loaded
if (typeof window.jQuery === "undefined") {
  var script = document.createElement("script");
  script.type = "text/javascript";
  script.src = "https://code.jquery.com/jquery-3.6.0.min.js";
  script.onload = initCustomScript;
  document.getElementsByTagName("head")[0].appendChild(script);
} else {
  initCustomScript();
}

function initCustomScript() {
  if (window.ReachableBannerGpCloud) return;
  window.ReachableBannerGpCloud = true;

  var parentBody = $("body", window.parent.document);

  $(parentBody).append(`
            <style type="text/css">
                #ReachablebannerGpCloudBTN {
                    cursor: pointer;
                    position: fixed;
                    top: 2%;
                    right: 2%;
                    z-index: 9999999999;
                    border-radius: 10px;
                    opacity: 0;
                    pointer-events: none;
                    display: none;
                    transition: top 0.4s ease, bottom 0.4s ease, right 0.4s ease, opacity 0.3s ease;
                }
                #ReachablebannerGpCloudBTN.is-visible {
                    opacity: 1;
                    pointer-events: auto;
                    display: block;
                }
                #ReachablebannerGpCloudBTN.is-corner {
                    top: auto !important;
                    bottom: 235px !important;
                    right: 18px !important;
                }
                #ReachablebannerGpCloudBTN.is-expanded {
                    top: auto !important;
                    bottom: 625px !important;
                    right: 18px !important;
                }
                #ReachablebannerGpCloud {
                    position: fixed;
                    width: 100vw;
                    height: 100vh;
                    bottom: 0;
                    right: 0;
                    z-index: 999999999;
                    border: none;
                    overflow: hidden;
                    opacity: 0;
                    pointer-events: none;
                    transition: width 0.45s cubic-bezier(0.25, 1, 0.5, 1), height 0.45s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.35s ease;
                }
                #ReachablebannerGpCloud.is-active {
                    opacity: 1;
                }
                #ReachablebannerGpCloud.is-corner {
                    width: 290px !important;
                    height: 230px !important;
                    pointer-events: auto;
                }
                #ReachablebannerGpCloud.is-expanded {
                    width: 620px !important;
                    height: 620px !important;
                    pointer-events: auto;
                }
                #ReachablebannerGpCloudCornerHit {
                    position: fixed;
                    bottom: 12px;
                    right: 20px;
                    width: 170px;
                    height: 150px;
                    z-index: 9999999998;
                    pointer-events: auto;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: flex-end;
                    background: transparent;
                }
                #ReachablebannerGpCloudHubHit {
                    width: 150px;
                    height: 105px;
                    cursor: pointer;
                    background: transparent;
                }
                #ReachablebannerGpCloudCtaHit {
                    width: 155px;
                    height: 32px;
                    cursor: pointer;
                    background: transparent;
                    margin-top: -6px;
                }
                @media screen and (max-width: 768px) {
                    #ReachablebannerGpCloud.is-corner {
                        width: 200px !important;
                        height: 170px !important;
                    }
                    #ReachablebannerGpCloud.is-expanded {
                        width: 100vw !important;
                        height: 420px !important;
                    }
                    #ReachablebannerGpCloudCornerHit {
                        bottom: 10px;
                        right: 10px;
                        width: 140px;
                        height: 125px;
                    }
                    #ReachablebannerGpCloudHubHit {
                        width: 120px;
                        height: 88px;
                    }
                    #ReachablebannerGpCloudCtaHit {
                        width: 132px;
                        height: 28px;
                        margin-top: -6px;
                    }
                    #ReachablebannerGpCloudBTN.is-corner {
                        top: auto !important;
                        bottom: 175px !important;
                        right: 10px !important;
                    }
                    #ReachablebannerGpCloudBTN.is-expanded {
                        top: auto !important;
                        bottom: 425px !important;
                        right: 12px !important;
                    }
                }
            </style>
        `);

  $(document).ready(function () {
    var iframe = $(
      "<iframe src='./ifrm.html' id='ReachablebannerGpCloud' title='Image animation' allowtransparency='true' style='display:block; border:none; overflow:hidden; position:fixed'></iframe>",
    );

    var isIframeLoaded = false;
    var isSweepTriggered = false;
    var syncedElements = new Set();
    var fallbackTimer = null;

    // Target the exact editorial article photos from 3_cloud
    var targetElements = Array.from(
      document.querySelectorAll(
        ".details-img img.img-fluid, .related-stories img.img-fluid",
      ),
    );

    function checkScrollImages() {
      if (isSweepTriggered || !isIframeLoaded) return;
      var winH = window.innerHeight;

      targetElements.forEach(function (img) {
        if (syncedElements.has(img)) return;

        var rect = img.getBoundingClientRect();
        // Trigger as soon as the image enters the viewport nicely
        if (rect.top < winH * 0.9 && rect.bottom > winH * 0.1 && rect.width > 0 && rect.height > 0) {
          syncedElements.add(img);

          var imageClone = img.cloneNode(false);
          var src = imageClone.currentSrc || imageClone.src;
          if (!src) return;

          iframe[0].contentWindow.postMessage(
            {
              type: "reachable-single-projectile",
              image: {
                src: src,
                alt: imageClone.alt || "",
                x: rect.left,
                y: rect.top,
                width: rect.width,
                height: rect.height,
              },
            },
            "*",
          );
        }
      });
    }

    function triggerFallbackSweep() {
      if (isSweepTriggered || !isIframeLoaded) return;
      isSweepTriggered = true;

      // Clean up scroll listeners and fallback timer
      $(window).off("scroll.gpCloud");
      try {
        $(window.parent).off("scroll.gpCloud");
      } catch (e) {}

      if (fallbackTimer) {
        clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }

      // Collect fresh visible coordinates for all remaining images
      var remainingImages = [];
      targetElements.forEach(function (image) {
        if (syncedElements.has(image)) return;
        syncedElements.add(image);

        var imageClone = image.cloneNode(false);
        var rect = image.getBoundingClientRect();
        var src = imageClone.currentSrc || imageClone.src;

        if (!src || rect.width === 0 || rect.height === 0) return;

        remainingImages.push({
          src: src,
          alt: imageClone.alt,
          x: rect.left,
          y: rect.top,
          width: rect.width,
          height: rect.height,
        });
      });

      iframe[0].contentWindow.postMessage(
        {
          type: "reachable-batch-projectiles",
          images: remainingImages,
        },
        "*",
      );
    }

    function triggerEarlySweepAndOpen() {
      if (isSweepTriggered || !isIframeLoaded) return;
      isSweepTriggered = true;

      // Temporarily disable click hits during rush sweep so user clicks don't double-trigger
      var doc = window.parent ? window.parent.document : document;
      var cornerHit = $("#ReachablebannerGpCloudCornerHit", doc);
      if (!cornerHit.length) cornerHit = $("#ReachablebannerGpCloudCornerHit");
      cornerHit.css("pointer-events", "none");

      // Clean up scroll listeners and fallback timer
      $(window).off("scroll.gpCloud");
      try {
        $(window.parent).off("scroll.gpCloud");
      } catch (e) {}

      if (fallbackTimer) {
        clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }

      // Collect fresh visible coordinates for all remaining images
      var remainingImages = [];
      targetElements.forEach(function (image) {
        if (syncedElements.has(image)) return;
        syncedElements.add(image);

        var imageClone = image.cloneNode(false);
        var rect = image.getBoundingClientRect();
        var src = imageClone.currentSrc || imageClone.src;

        if (!src || rect.width === 0 || rect.height === 0) return;

        remainingImages.push({
          src: src,
          alt: imageClone.alt || "",
          x: rect.left,
          y: rect.top,
          width: rect.width,
          height: rect.height,
        });
      });

      iframe[0].contentWindow.postMessage(
        {
          type: "reachable-rush-sweep-and-open",
          images: remainingImages,
        },
        "*",
      );
    }

    iframe.on("load", function () {
      isIframeLoaded = true;

      // Make iframe active in full viewport with pointer-events: none (transparent, no blocking)
      iframe.addClass("is-active");

      // Notify ifrm.html to reveal cloud logo in bottom right
      iframe[0].contentWindow.postMessage({ type: "reachable-gp-init" }, "*");

      // Check if any hero photos are already in viewport at start
      checkScrollImages();

      // Listen for scroll events during the first 8 seconds
      $(window).on("scroll.gpCloud", checkScrollImages);
      try {
        $(window.parent).on("scroll.gpCloud", checkScrollImages);
      } catch (e) {}

      // Fallback: At 8.0s, sweep all remaining unsaved photos into the cloud
      fallbackTimer = setTimeout(function () {
        triggerFallbackSweep();
      }, 8000);
    });

    $(parentBody).append(iframe);

    $(parentBody).append(`
                <span id="ReachablebannerGpCloudBTN">
                    <img src="//static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="30" height="auto" alt>
                </span>
                <div id="ReachablebannerGpCloudCornerHit">
                    <div id="ReachablebannerGpCloudHubHit" title="Grameenphone Cloud"></div>
                    <div id="ReachablebannerGpCloudCtaHit" title="Experience GP Cloud"></div>
                </div>
            `);

    // Click proxy bindings for cloud hub and CTA
    $("#ReachablebannerGpCloudHubHit").on("click", function (e) {
      e.stopPropagation();
      if (!isSweepTriggered) {
        // User clicked cloud before 8s mark: rush remaining suction early, then open!
        triggerEarlySweepAndOpen();
      } else {
        // Suction already completed (or running): toggle gallery normally
        if (iframe[0] && iframe[0].contentWindow) {
          iframe[0].contentWindow.postMessage({ type: "reachable-gp-toggle-gallery" }, "*");
        }
      }
    });

    $("#ReachablebannerGpCloudCtaHit").on("click", function (e) {
      e.stopPropagation();
      var clickTag = window.clickTag || "https://www.grameenphone.com";
      window.open(clickTag, "_blank");
    });

    // Handle dynamic sizing requests from ifrm.html
    window.addEventListener("message", function (event) {
      if (!event.data || event.data.type !== "reachable-gp-resize") return;
      var doc = window.parent ? window.parent.document : document;
      var iframeEl = $("#ReachablebannerGpCloud", doc);
      var btn = $("#ReachablebannerGpCloudBTN", doc);
      var cornerHit = $("#ReachablebannerGpCloudCornerHit", doc);
      if (!iframeEl.length) iframeEl = $("#ReachablebannerGpCloud");
      if (!btn.length) btn = $("#ReachablebannerGpCloudBTN");
      if (!cornerHit.length) cornerHit = $("#ReachablebannerGpCloudCornerHit");

      if (event.data.state === "corner") {
        iframeEl.removeClass("is-expanded").addClass("is-corner is-active");
        btn.removeClass("is-expanded").addClass("is-corner is-visible");
        cornerHit.css("pointer-events", "auto");
      } else if (event.data.state === "expanded") {
        iframeEl.removeClass("is-corner").addClass("is-expanded is-active");
        btn.removeClass("is-corner").addClass("is-expanded is-visible");
        // When gallery is expanded, let carousel receive touch & click events directly
        cornerHit.css("pointer-events", "none");
      } else if (event.data.state === "full") {
        iframeEl.removeClass("is-corner is-expanded").addClass("is-active");
        btn.removeClass("is-corner is-expanded is-visible");
        cornerHit.css("pointer-events", "none");
      }
    });

    // Close button click
    $("#ReachablebannerGpCloudBTN", window.parent.document).bind(
      "click",
      function () {
        if (fallbackTimer) clearTimeout(fallbackTimer);
        $("#ReachablebannerGpCloudBTN", window.parent.document).remove();
        $("#ReachablebannerGpCloudCornerHit", window.parent.document).remove();
        $("#ReachablebannerGpCloud", window.parent.document).remove();
      },
    );

    setTimeout(function () {
      $("#ReachablebannerGpCloudBTN", window.parent.document).remove();
      $("#ReachablebannerGpCloudCornerHit", window.parent.document).remove();
      $("#ReachablebannerGpCloud", window.parent.document).remove();
    }, 150000);
  });
}
