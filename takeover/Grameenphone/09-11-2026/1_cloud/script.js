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
                    top: 5%;
                    right: 1%;
                    z-index: 9999999999;
                    border-radius: 10px;
                }
                #ReachablebannerGpCloud {
                    position: fixed;
                    width: 100vw;
                    height: 100vh;
                    bottom: 0;
                    right: 0;
                    z-index: 999999999;
                }
                @media screen and (max-width: 768px) {
                    #ReachablebannerGpCloud {
                    right: 0%;
                    bottom: 0%;
                    }
                    #ReachablebannerGpCloudBTN {
                        cursor: pointer;
                        position: fixed;
                        top: 5%;
                        right: 3%;
                        z-index: 9999999999;
                        border-radius: 10px;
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
