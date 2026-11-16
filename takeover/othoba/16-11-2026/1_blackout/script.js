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
        top: 2%;       /* # Close button vertical position */
        right: 2%;     /* # Close button horizontal position */
        z-index: 2147483647 !important;
        border-radius: 50%;
        transition: transform 0.2s ease, opacity 0.2s ease;
        box-shadow: 0 4px 15px rgba(0,0,0,0.5);
      }
      #ReachablebannerVisionBTN:hover {
        transform: scale(1.1);
      }
      #ReachablebannerVision {
        position: fixed;
        width: 100vw;
        height: 100vh;
        /* # BANNER SIZE: 100vw x 100vh */
        top: 0;
        left: 0;
        z-index: 2147483646 !important;
        border: none;
        overflow: hidden;
        background: transparent !important;
      }
      @media screen and (max-width: 768px) {
        #ReachablebannerVisionBTN {
          top: 2%;        /* # Mobile close button vertical position */
          right: 3%;      /* # Mobile close button horizontal position */
        }
      }
    </style>
  `);

  $(document).ready(function () {
    setTimeout(function () {
      $(parentBody).append(`
        <iframe src="./ifrm.html" id='ReachablebannerVision' allowtransparency='true' style="display:block; border: none; overflow: hidden; position:fixed"></iframe>
      `);
    }, 500);  /* # Iframe injection delay (ms) */

    $(parentBody).append(`
      <span id="ReachablebannerVisionBTN">
        <img src="https://static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="32" height="auto" alt="Close Ad">
      </span>
    `);

    // Close button click handler
    $("#ReachablebannerVisionBTN", window.parent.document).bind(
      "click",
      function () {
        $("#ReachablebannerVisionBTN", window.parent.document).remove();
        $("#ReachablebannerVision", window.parent.document).remove();
      }
    );

    // Auto-close fallback timer
    setTimeout(function () {
      $("#ReachablebannerVisionBTN", window.parent.document).remove();
      $("#ReachablebannerVision", window.parent.document).remove();
    }, 150000);  /* # Auto-close timer (ms) */
  });
}
