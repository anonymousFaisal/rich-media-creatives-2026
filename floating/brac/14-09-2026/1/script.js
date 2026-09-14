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
            top: 12%;       /* # Close button vertical position */
            right: 1%;      /* # Close button horizontal position */
            z-index: 9999999999;
            border-radius: 50%;
            transition: transform 0.2s ease;
        }
        #ReachablebannerVisionBTN:hover {
            transform: scale(1.1);
        }
        #ReachablebannerVision {
            position: fixed;
            width: 300px;   /* # Ad width */
            height: 600px;  /* # Ad height */
            bottom: 0;      /* # Ad vertical anchor */
            right: 0;       /* # Ad horizontal anchor */
            z-index: 999999999;
            border: none;
            overflow: hidden;
            scale: 0.8;
            transform-origin: bottom right;
        }
        @media screen and (max-width: 768px) {
            #ReachablebannerVision {
                scale: 0.65;   /* # Mobile scale */
                right: 0;  /* # Mobile horizontal offset */
                bottom: 4%;   /* # Mobile vertical offset */
                transform-origin: bottom right;
            }
            #ReachablebannerVisionBTN {
                cursor: pointer;
                position: fixed;
                top: 15%;       /* # Mobile close button vertical position */
                right: 3%;      /* # Mobile close button horizontal position */
            }
        }
    </style>
  `);

  $(document).ready(function () {
    setTimeout(function () {
      $(parentBody).append(`
        <iframe src="./ifrm.html" id='ReachablebannerVision' style="display:block; border: none; overflow: hidden; position:fixed"></iframe>
      `);
    }, 400);  /* # Iframe injection delay (ms) */

    $(parentBody).append(`
      <span id="ReachablebannerVisionBTN">
        <img src="https://static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="30" height="auto" alt="Close Ad">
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

    // Auto-close safety timer
    setTimeout(function () {
      $("#ReachablebannerVisionBTN", window.parent.document).remove();
      $("#ReachablebannerVision", window.parent.document).remove();
    }, 150000);  /* # Auto-close timer (ms) */
  });
}
