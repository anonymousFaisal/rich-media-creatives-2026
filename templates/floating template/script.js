// Check if jQuery is already loaded
if (typeof window.jQuery === "undefined") {
  var script = document.createElement("script");
  script.type = "text/javascript";
  script.src = "https://code.jquery.com/jquery-3.6.0.min.js"; // You can use any jQuery CDN
  script.onload = initCustomScript; // Callback once jQuery is loaded
  document.getElementsByTagName("head")[0].appendChild(script);
}

function initCustomScript() {
  // Your existing code here
  var parentBody = $("body", window.parent.document);

  $(parentBody).append(`
            <style type="text/css">
                #ReachablebannerVisionBTN {
                    cursor: pointer;
                    position: fixed;
                    top: 15%;       /* # Close button vertical position — adjust if it overlaps publisher content */
                    right: 1%;      /* # Close button horizontal position */
                    z-index: 9999999999;
                    border-radius: 10px;
                }
                #ReachablebannerVision {
                    position: fixed;
                      width: 300px;   /* # Ad width — must match ifrm.html body width */
        height: 600px;              /* # Ad height — must match ifrm.html body height */
        bottom: 0;                  /* # Ad vertical anchor — change to 'top: 0' for top-aligned */
        right: 0;                   /* # Ad horizontal anchor */
                    z-index: 999999999;
                }
                @media screen and (max-width: 768px) {
                    #ReachablebannerVision {
                           scale: 0.6;   /* # Mobile scale — shrink factor for small screens */
          right: -13%;               /* # Mobile horizontal offset — compensates for scale shift */
          bottom: 5%;                /* # Mobile vertical offset */
                    }
                    #ReachablebannerVisionBTN {
                        cursor: pointer;
                        position: fixed;
                        top: 15%;       /* # Mobile close button vertical position */
                        right: 3%;      /* # Mobile close button horizontal position */
                        z-index: 9999999999;
                        border-radius: 10px;
                    }
                }
            </style>
        `);

  $(document).ready(function () {
    setTimeout(function () {
      $(parentBody).append(`
                    <iframe src="./ifrm.html" id='ReachablebannerVision' style="display:block; border: none; overflow: hidden; position:fixed"></iframe>
                `);
    }, 500);  /* # Iframe injection delay (ms) — gives page time to load before showing ad */

    $(parentBody).append(`
                <span id="ReachablebannerVisionBTN">
                    <img src="//static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="30" height="auto" alt>
                </span>
            `);
    /* # Close button image URL — hosted on ReachableAds CDN */

    // Set initial positions
    $("#ReachablebannerVisionBTN", window.parent.document).bind(
      "click",
      function () {
        $("#ReachablebannerVisionBTN", window.parent.document).remove();
        $("#ReachablebannerVision", window.parent.document).remove();
      }
    );

    setTimeout(function () {
      $("#ReachablebannerVisionBTN", window.parent.document).remove();
      $("#ReachablebannerVision", window.parent.document).remove();
    }, 150000);  /* # Auto-close timer (ms) — 150000 = 2.5 minutes. Ad self-removes after this. */
  });
}

initCustomScript();
