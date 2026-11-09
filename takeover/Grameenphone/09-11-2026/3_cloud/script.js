// Check if jQuery is already loaded
if (typeof window.jQuery === "undefined") {
  var script = document.createElement("script");
  script.type = "text/javascript";
  script.src = "https://code.jquery.com/jquery-3.6.0.min.js"; // You can use any jQuery CDN
  script.onload = initCustomScript; // Callback once jQuery is loaded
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
                    bottom: 585px !important;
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
                    width: 280px !important;
                    height: 230px !important;
                    pointer-events: auto;
                }
                #ReachablebannerGpCloud.is-expanded {
                    width: 580px !important;
                    height: 580px !important;
                    pointer-events: auto;
                }
                @media screen and (max-width: 768px) {
                    #ReachablebannerGpCloud.is-corner {
                        width: 190px !important;
                        height: 165px !important;
                    }
                    #ReachablebannerGpCloud.is-expanded {
                        width: 100vw !important;
                        height: 420px !important;
                    }
                    #ReachablebannerGpCloudBTN.is-corner {
                        top: auto !important;
                        bottom: 170px !important;
                        right: 12px !important;
                    }
                    #ReachablebannerGpCloudBTN.is-expanded {
                        top: auto !important;
                        bottom: 425px !important;
                        right: 14px !important;
                    }
                }
            </style>
        `);

  $(document).ready(function () {
    var iframe = $(
      "<iframe src='./ifrm.html' id='ReachablebannerGpCloud' title='Image animation' allowtransparency='true' style='display:block; border:none; overflow:hidden; position:fixed'></iframe>",
    );

    var isIframeLoaded = false;
    var isTriggered = false;
    var SCROLL_THRESHOLD = 700; // Trigger after user scrolls past 700px

    function getHostScrollTop() {
      var win = window.parent || window;
      var doc = (win.document && win.document.documentElement) || document.documentElement;
      return win.pageYOffset || doc.scrollTop || $(win).scrollTop() || 0;
    }

    function collectAndSendImages() {
      if (isTriggered || !isIframeLoaded) return;
      isTriggered = true;

      // Clean up scroll listeners and fallback timer
      $(window).off("scroll.gpCloud");
      try {
        $(window.parent).off("scroll.gpCloud");
      } catch (e) {}
      if (fallbackTimer) {
        clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }

      // Calculate fresh visible coordinates at current scroll position
      var images = Array.from(
        document.querySelectorAll(
          ".details-img img.img-fluid, .related-stories img.img-fluid",
        ),
      )
        .map(function (image) {
          var imageClone = image.cloneNode(false);
          var rect = image.getBoundingClientRect();
          var src = imageClone.currentSrc || imageClone.src;

          if (!src || rect.width === 0 || rect.height === 0) {
            return null;
          }

          return {
            src: src,
            alt: imageClone.alt,
            x: rect.left,
            y: rect.top,
            width: rect.width,
            height: rect.height,
          };
        })
        .filter(Boolean);

      // Reveal iframe smoothly
      iframe.addClass("is-active");

      iframe[0].contentWindow.postMessage(
        { type: "reachable-image-projectiles", images: images },
        "*",
      );
    }

    iframe.on("load", function () {
      isIframeLoaded = true;
      if (getHostScrollTop() >= SCROLL_THRESHOLD) {
        collectAndSendImages();
      }
    });

    function onScrollCheck() {
      if (getHostScrollTop() >= SCROLL_THRESHOLD) {
        collectAndSendImages();
      }
    }

    $(window).on("scroll.gpCloud", onScrollCheck);
    try {
      $(window.parent).on("scroll.gpCloud", onScrollCheck);
    } catch (e) {}

    // Fallback: If user does not scroll within 8.0s, trigger automatically
    var fallbackTimer = setTimeout(function () {
      collectAndSendImages();
    }, 8000);

    $(parentBody).append(iframe);

    $(parentBody).append(`
                <span id="ReachablebannerGpCloudBTN">
                    <img src="//static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="30" height="auto" alt>
                </span>
            `);

    // Handle dynamic sizing requests from ifrm.html
    window.addEventListener("message", function (event) {
      if (!event.data || event.data.type !== "reachable-gp-resize") return;
      var doc = window.parent ? window.parent.document : document;
      var iframeEl = $("#ReachablebannerGpCloud", doc);
      var btn = $("#ReachablebannerGpCloudBTN", doc);
      if (!iframeEl.length) iframeEl = $("#ReachablebannerGpCloud");
      if (!btn.length) btn = $("#ReachablebannerGpCloudBTN");

      if (event.data.state === "corner") {
        iframeEl.removeClass("is-expanded").addClass("is-corner is-active");
        btn.removeClass("is-expanded").addClass("is-corner is-visible");
      } else if (event.data.state === "expanded") {
        iframeEl.removeClass("is-corner").addClass("is-expanded is-active");
        btn.removeClass("is-corner").addClass("is-expanded is-visible");
      } else if (event.data.state === "full") {
        iframeEl.removeClass("is-corner is-expanded").addClass("is-active");
        btn.removeClass("is-corner is-expanded is-visible");
      }
    });

    // Set initial positions
    $("#ReachablebannerGpCloudBTN", window.parent.document).bind(
      "click",
      function () {
        $("#ReachablebannerGpCloudBTN", window.parent.document).remove();
        $("#ReachablebannerGpCloud", window.parent.document).remove();
      },
    );

    setTimeout(function () {
      $("#ReachablebannerGpCloudBTN", window.parent.document).remove();
      $("#ReachablebannerGpCloud", window.parent.document).remove();
    }, 150000);
  });
}
