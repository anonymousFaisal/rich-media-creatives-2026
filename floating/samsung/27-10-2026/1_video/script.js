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
            bottom: 450px;  /* # Close button vertical position (aligned with 250x450 card) */
            right: 12px;    /* # Close button horizontal position */
            z-index: 9999999999;
            border-radius: 50%;
            transition: transform 0.2s ease;
        }
        #ReachablebannerVisionBTN:hover {
            transform: scale(1.1);
        }
        #ReachablebannerVision {
            position: fixed;
            width: 278px;   /* # BANNER SIZE: 278x478 canvas holding 250x450 card + 14px shadow padding */
            height: 478px;  /* # BANNER SIZE */
            bottom: 0px;    /* # Ad vertical anchor: centers 250x450 card at balanced bottom gap */
            right: 0px;     /* # Ad horizontal anchor: centers 250x450 card at balanced right gap */
            z-index: 999999999;
            border: none !important;
            outline: none !important;
            background: transparent !important;
            box-shadow: none !important; /* Zero FOUC: no static shadow on empty iframe */
            overflow: hidden;
            pointer-events: none; /* Let clicks pass through transparent 14px margin */
        }
        @media screen and (max-width: 768px) {
            #ReachablebannerVision {
                scale: 0.8;
                right: -14px;  /* # Mobile horizontal offset */
                bottom: -14px; /* # Mobile vertical offset */
                transform-origin: bottom right;
            }
            #ReachablebannerVisionBTN {
                position: fixed;
                bottom: 360px; /* # Mobile close button vertical position */
                right: 8px;    /* # Mobile close button horizontal position */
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

    // Close button click handler
    $("#ReachablebannerVisionBTN", window.parent.document).bind("click", function () {
      $("#ReachablebannerVisionBTN", window.parent.document).remove();
      $("#ReachablebannerVision", window.parent.document).remove();
    });

    // Auto-close safety timer (150 seconds)
    setTimeout(function () {
      $("#ReachablebannerVisionBTN", window.parent.document).remove();
      $("#ReachablebannerVision", window.parent.document).remove();
    }, 150000);
  });
}
