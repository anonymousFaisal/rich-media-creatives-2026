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
  // ##########################################
  // # PROTECTED INFRASTRUCTURE - DO NOT MODIFY
  // ##########################################
  var parentBody = $("body", window.parent.document);

  $(parentBody).append(`
    <style type="text/css">
        #ReachablebannerVisionBTN {
            cursor: pointer;
            position: fixed;
            bottom: 432px;  /* # Close button vertical position (top-right of 450px chassis) */
            right: 8px;     /* # Close button horizontal position */
            z-index: 9999999999;
            border-radius: 50%;
            transition: transform 0.2s ease;
        }
        #ReachablebannerVisionBTN:hover {
            transform: scale(1.1);
        }
        #ReachablebannerVision {
            position: fixed;
            width: 250px;   /* # BANNER SIZE: Ad width (250x450 floating) */
            height: 450px;  /* # BANNER SIZE: Ad height (250x450 floating) */
            bottom: 0;      /* # Ad vertical anchor */
            right: 0;       /* # Ad horizontal anchor */
            z-index: 999999999;
            border: none;
            overflow: hidden;
        }
        @media screen and (max-width: 768px) {
            #ReachablebannerVision {
                scale: 0.8;    /* # Mobile scale */
                right: 0;      /* # Mobile horizontal offset */
                bottom: 2%;    /* # Mobile vertical offset */
                transform-origin: bottom right;
            }
            #ReachablebannerVisionBTN {
                cursor: pointer;
                position: fixed;
                bottom: 345px; /* # Mobile close button vertical position aligned with scaled banner */
                right: 3%;     /* # Mobile close button horizontal offset */
            }
        }
    </style>
  `);

  $(document).ready(function () {
    setTimeout(function () {
      $(parentBody).append(`
        <iframe src="./ifrm.html" id='ReachablebannerVision' frameborder="0" allowtransparency="true" style="display:block; border: none; background: transparent; overflow: hidden; position:fixed"></iframe>
      `);
    }, 400); /* # Iframe injection delay (ms) */

    $(parentBody).append(`
      <span id="ReachablebannerVisionBTN">
        <img src="https://static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="30" height="auto" alt="Close Ad">
      </span>
    `);

    // Set close button behavior
    $("#ReachablebannerVisionBTN", window.parent.document).bind(
      "click",
      function () {
        $("#ReachablebannerVisionBTN", window.parent.document).remove();
        $("#ReachablebannerVision", window.parent.document).remove();
      }
    );

    // Auto-close safety timer (150 seconds)
    setTimeout(function () {
      $("#ReachablebannerVisionBTN", window.parent.document).remove();
      $("#ReachablebannerVision", window.parent.document).remove();
    }, 150000);
  });
}
