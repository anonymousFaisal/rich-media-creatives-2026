// Check if jQuery is already loaded
if (typeof window.jQuery === "undefined") {
  var script = document.createElement("script");
  script.type = "text/javascript";
  script.src = "https://code.jquery.com/jquery-3.6.0.min.js"; // You can use any jQuery CDN
  script.onload = initCustomScript; // Callback once jQuery is loaded
  document.getElementsByTagName("head")[0].appendChild(script);
}

function initCustomScript() {
  var parentBody = $("body", window.parent.document);

  $(parentBody).append(`
            <style type="text/css">
                #ReachablebannerVision {
                    position: fixed;
                    width: 300px;   /* # Ad width */
                    height: 600px;  /* # Ad height */
                    bottom: 0;      /* # Ad vertical anchor */
                    right: 0;       /* # Ad horizontal anchor */
                    z-index: 999999999;
                }
                @media screen and (max-width: 768px) {
                    #ReachablebannerVision {
                        scale: 0.6;   /* # Mobile scale */
                        right: -13%;  /* # Mobile horizontal offset */
                        bottom: 5%;   /* # Mobile vertical offset */
                    }
                }
            </style>
        `);

  $(document).ready(function () {
    setTimeout(function () {
      $(parentBody).append(`
                    <iframe src="./ifrm.html" id='ReachablebannerVision' style="display:block; border: none; overflow: hidden; position:fixed"></iframe>
                `);
    }, 500); /* # Iframe injection delay (ms) */

    // Listen for close message from the iframe
    window.addEventListener(
      "message",
      function (event) {
        if (event.data === "close_ad") {
          $("#ReachablebannerVision", window.parent.document).remove();
        }
      },
      false,
    );

    // Auto-close timer (150s)
    setTimeout(function () {
      $("#ReachablebannerVision", window.parent.document).remove();
    }, 150000);
  });
}

initCustomScript();
