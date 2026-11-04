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
  var doc = (window.parent && window.parent.document) ? window.parent.document : document;
  var parentBody = $("body", doc);

  // # BANNER SIZE: 100vw x 100vh Takeover
  $(parentBody).append(`
    <style type="text/css">
      #ReachablebannerVisionBTN {
        cursor: pointer;
        position: fixed;
        top: 2%;
        right: 2%;
        z-index: 2147483647 !important;
        transition: transform 0.2s ease;
      }
      #ReachablebannerVisionBTN:hover {
        transform: scale(1.1);
      }
      #ReachablebannerVision {
        position: fixed;
        width: 100vw;
        height: 100vh;
        top: 0;
        left: 0;
        z-index: 2147483646 !important;
        border: none;
        overflow: hidden;
        background: transparent !important;
      }
      /* Sticky Full-Viewport Aging Filter (Behind Restored Clean Photo) */
      #ReachableAgedOverlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        pointer-events: none;
        z-index: 2147483644 !important;
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        mix-blend-mode: multiply;
        opacity: 0;
        transition: opacity 0.3s ease-out;
        background-image: url('./filter_desktop.png');
      }
      /* Restored Photo Host Container (Zero-Lag Native Scroll Context) */
      .reachable-host-restored-photo {
        position: absolute;
        z-index: 2147483645 !important;
        pointer-events: auto;
        cursor: pointer;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55), 0 0 25px rgba(0, 168, 255, 0.35);
        border-radius: 4px;
        transition: transform 0.25s ease, box-shadow 0.25s ease;
      }
      .reachable-host-restored-photo:hover {
        transform: scale(1.015);
        box-shadow: 0 28px 70px rgba(0, 0, 0, 0.65), 0 0 35px rgba(0, 168, 255, 0.55);
      }
      .reachable-host-restored-photo img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        border-radius: 4px;
      }
      /* Sparkle Star Twinkle Animation */
      .reachable-sparkle {
        position: absolute;
        pointer-events: none;
        width: 32px;
        height: 32px;
        animation: reachableSparklePulse 2.2s infinite ease-in-out;
      }
      .reachable-sparkle-tl {
        top: -16px;
        left: -16px;
        animation-delay: 0.1s;
      }
      .reachable-sparkle-br {
        bottom: -16px;
        right: -16px;
        animation-delay: 1.1s;
      }
      @keyframes reachableSparklePulse {
        0%, 100% { transform: scale(0) rotate(0deg); opacity: 0; }
        50% { transform: scale(1.15) rotate(90deg); opacity: 1; filter: drop-shadow(0 0 10px rgba(0, 220, 255, 0.9)); }
      }
      @media screen and (max-width: 768px) {
        #ReachablebannerVisionBTN {
          top: 2%;
          right: 3%;
        }
        #ReachableAgedOverlay {
          background-image: url('./filter_mobile.png');
        }
      }
    </style>
  `);

  $(document).ready(function () {
    // Append sticky aging filter overlay
    var agedOverlay = $("<div id='ReachableAgedOverlay'></div>");
    $(parentBody).append(agedOverlay);

    setTimeout(function () {
      var iframe = $(
        "<iframe src='./ifrm.html' id='ReachablebannerVision' title='Grameenphone Cloud Takeover' style='display:block; border:none; overflow:hidden; position:fixed' allowtransparency='true'></iframe>"
      );

      iframe.on("load", function () {
        var rawImages = Array.from(
          document.querySelectorAll(".details-img img.img-fluid, .details-img img")
        );

        function getImageData() {
          return rawImages
            .map(function (image, index) {
              var rect = image.getBoundingClientRect();
              var src = image.currentSrc || image.src;

              if (!src || rect.width === 0 || rect.height === 0) {
                return null;
              }

              return {
                src: src,
                alt: image.alt,
                x: rect.left,
                y: rect.top,
                width: rect.width,
                height: rect.height,
                index: index
              };
            })
            .filter(Boolean);
        }

        // Send initial image coordinates to takeover iframe
        var initialImages = getImageData();
        iframe[0].contentWindow.postMessage(
          { type: "reachable-image-projectiles", images: initialImages },
          "*"
        );

        // Handle progressive aging & messages from takeover iframe
        window.addEventListener("message", function (event) {
          if (!event.data) return;

          // Progressive aging tied to Day / Night cycles
          if (event.data.type === "reachable-aging-progress") {
            var progress = Math.min(1, Math.max(0, event.data.progress));
            $("#ReachableAgedOverlay").css("opacity", (progress * 0.95).toFixed(2));
          }

          // Zero-Lag Mount: Place restored clean photos directly into host DOM above aging overlay
          if (event.data.type === "reachable-mount-restored-photos") {
            $(".reachable-host-restored-photo").remove();

            rawImages.forEach(function (origImg, idx) {
              var rect = origImg.getBoundingClientRect();
              var src = origImg.currentSrc || origImg.src;
              if (!src || rect.width === 0 || rect.height === 0) return;

              var pageX = rect.left + window.scrollX;
              var pageY = rect.top + window.scrollY;

              var hostPhoto = $(`
                <div class="reachable-host-restored-photo" style="left: ${pageX}px; top: ${pageY}px; width: ${rect.width}px; height: ${rect.height}px;">
                  <img src="${src}" alt="${origImg.alt || ''}">
                  <!-- Top-left sparkle -->
                  <svg class="reachable-sparkle reachable-sparkle-tl" viewBox="0 0 24 24" fill="#00e5ff">
                    <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z"/>
                  </svg>
                  <!-- Bottom-right sparkle -->
                  <svg class="reachable-sparkle reachable-sparkle-br" viewBox="0 0 24 24" fill="#ffffff">
                    <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z"/>
                  </svg>
                </div>
              `);

              hostPhoto.on("click", function () {
                window.open("https://www.grameenphone.com", "_blank");
              });

              $(parentBody).append(hostPhoto);
            });
          }

          if (event.data.type === "reachable-close-ad") {
            cleanupAd();
          }
        });
      });

      $(parentBody).append(iframe);
    }, 500);

    // Standard close button
    var closeBtn = $(`
      <span id="ReachablebannerVisionBTN" title="Close Ad">
        <img src="https://static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="32" height="auto" alt="Close Ad">
      </span>
    `);
    $(parentBody).append(closeBtn);

    function cleanupAd() {
      $("#ReachablebannerVisionBTN", doc).remove();
      $("#ReachablebannerVision", doc).remove();
      $("#ReachableAgedOverlay", doc).remove();
      $(".reachable-host-restored-photo", doc).remove();
    }

    $("#ReachablebannerVisionBTN", doc).bind("click", cleanupAd);

    // Auto-close fallback timer
    setTimeout(cleanupAd, 150000);
  });
}
