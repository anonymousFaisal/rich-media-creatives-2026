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
  if (window.ReachableBanner) return;
  window.ReachableBanner = true;

  $(parentBody).append(`
    <style type="text/css">
        #ReachablebannerVisionBTN {
            cursor: pointer;
            position: fixed;
            top: 2%;
            right: 2%;
            z-index: 2147483647 !important;
            border-radius: 50%;
            transition: transform 0.2s ease;
        }
        #ReachablebannerVisionBTN:hover {
            transform: scale(1.1);
        }
        #ReachablebannerVision {
            position: fixed;
            width: 100vw; /* # SIZE */
            height: 100vh; /* # SIZE */
            top: 0;
            left: 0;
            z-index: 2147483646 !important;
            border: none;
            overflow: hidden;
            background: transparent !important;
        }
        @media screen and (max-width: 768px) {
            #ReachablebannerVision {
                width: 100vw; /* # SIZE */
                height: 100vh; /* # SIZE */
                top: 0;
                left: 0;
                bottom: auto;
                right: auto;
            }
            #ReachablebannerVisionBTN {
                top: 2%;
                right: 2%;
                bottom: auto;
            }
        }
    </style>
  `);

  $(document).ready(function () {
    setTimeout(function () {
      $(parentBody).append(`
        <iframe src="./ifrm.html" id='ReachablebannerVision' allowtransparency="true" style="background: transparent !important; display:block; border: none; overflow: hidden; position:fixed;"></iframe>
      `);
    }, 400);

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

    // Auto-close safety timer (150 seconds)
    setTimeout(function () {
      $("#ReachablebannerVisionBTN", window.parent.document).remove();
      $("#ReachablebannerVision", window.parent.document).remove();
    }, 150000);
  });
}
