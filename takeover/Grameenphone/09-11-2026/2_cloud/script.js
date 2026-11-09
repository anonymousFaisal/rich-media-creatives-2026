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
                    transition: top 0.4s ease, bottom 0.4s ease, right 0.4s ease, opacity 0.3s ease;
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
                    transition: width 0.45s cubic-bezier(0.25, 1, 0.5, 1), height 0.45s cubic-bezier(0.25, 1, 0.5, 1);
                }
                #ReachablebannerGpCloud.is-corner {
                    width: 280px !important;
                    height: 230px !important;
                }
                #ReachablebannerGpCloud.is-expanded {
                    width: 580px !important;
                    height: 580px !important;
                }
                @media screen and (max-width: 768px) {
                    #ReachablebannerGpCloud.is-corner {
                        width: 190px !important;
                        height: 165px !important;
                    }
                    #ReachablebannerGpCloud.is-expanded {
                        width: 100vw !important;
                        height: 75vh !important;
                    }
                    #ReachablebannerGpCloudBTN.is-corner {
                        top: auto !important;
                        bottom: 170px !important;
                        right: 12px !important;
                    }
                    #ReachablebannerGpCloudBTN.is-expanded {
                        top: 26vh !important;
                        bottom: auto !important;
                        right: 12px !important;
                    }
                }
            </style>
        `);

  $(document).ready(function () {
    setTimeout(function () {
      var iframe = $(
        "<iframe src='./ifrm.html' id='ReachablebannerGpCloud' title='Image animation' allowtransparency='true' style='display:block; border:none; overflow:hidden; position:fixed'></iframe>",
      );

      iframe.on("load", function () {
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

        iframe[0].contentWindow.postMessage(
          { type: "reachable-image-projectiles", images: images },
          "*",
        );
      });

      $(parentBody).append(iframe);
    }, 500);

    $(parentBody).append(`
                <span id="ReachablebannerGpCloudBTN">
                    <img src="//static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="30" height="auto" alt>
                </span>
            `);

    // Handle dynamic sizing requests from ifrm.html
    window.addEventListener("message", function (event) {
      if (!event.data || event.data.type !== "reachable-gp-resize") return;
      var doc = window.parent ? window.parent.document : document;
      var iframe = $("#ReachablebannerGpCloud", doc);
      var btn = $("#ReachablebannerGpCloudBTN", doc);
      if (!iframe.length) iframe = $("#ReachablebannerGpCloud");
      if (!btn.length) btn = $("#ReachablebannerGpCloudBTN");

      if (event.data.state === "corner") {
        iframe.removeClass("is-expanded").addClass("is-corner");
        btn.removeClass("is-expanded").addClass("is-corner");
      } else if (event.data.state === "expanded") {
        iframe.removeClass("is-corner").addClass("is-expanded");
        btn.removeClass("is-corner").addClass("is-expanded");
      } else if (event.data.state === "full") {
        iframe.removeClass("is-corner is-expanded");
        btn.removeClass("is-corner is-expanded");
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
