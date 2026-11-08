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
  var doc = (window.parent && window.parent.document) ? window.parent.document : document;
  var parentBody = $("body", doc);

  $(parentBody).append(`
    <style type="text/css">
      #ReachablebannerVisionBTN {
        cursor: pointer;
        position: fixed;
        top: 2%;       /* # Close button vertical position */
        right: 2%;     /* # Close button horizontal position */
        z-index: 2147483647 !important;
        border-radius: 10px;
        transition: transform 0.2s ease;
      }
      #ReachablebannerVisionBTN:hover {
        transform: scale(1.1);
      }
      #ReachablebannerVision {
        position: fixed;
        width: 100vw;
        height: 100vh;
        /* # BANNER SIZE: 100vw x 100vh Takeover */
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
        #ReachablebannerVision {
          width: 100vw;
          height: 100vh;
          top: 0;
          left: 0;
        }
      }
    </style>
  `);

  $(document).ready(function () {
    var search = window.location.search || "";
    setTimeout(function () {
      $(parentBody).append(`
        <iframe src="./ifrm.html${search}" id="ReachablebannerVision" allowtransparency="true" style="display:block; border:none; overflow:hidden; position:fixed; background:transparent !important;"></iframe>
      `);
    }, 500);  /* # Iframe injection delay (ms) */

    $(parentBody).append(`
      <span id="ReachablebannerVisionBTN">
        <img src="https://static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="32" height="auto" alt="Close Ad">
      </span>
    `);

    // Close button click handler
    $("#ReachablebannerVisionBTN", doc).bind(
      "click",
      function () {
        $("#ReachablebannerVisionBTN", doc).remove();
        $("#ReachablebannerVision", doc).remove();
      }
    );

    // Auto-close fallback timer (150 seconds)
    setTimeout(function () {
      $("#ReachablebannerVisionBTN", doc).remove();
      $("#ReachablebannerVision", doc).remove();
    }, 150000);  /* # Auto-close timer (ms) */
  });
}
