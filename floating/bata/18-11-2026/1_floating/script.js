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
            bottom: 458px;
            right: 14px;
            z-index: 9999999999;
            width: 28px;
            height: 28px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            background: rgba(0, 0, 0, 0.45);
            backdrop-filter: blur(4px);
            -webkit-backdrop-filter: blur(4px);
            transition: transform 0.2s ease, background 0.2s ease;
            box-shadow: 0 2px 8px rgba(0,0,0,0.25);
        }
        #ReachablebannerVisionBTN:hover {
            transform: scale(1.08);
            background: rgba(0, 0, 0, 0.7);
        }
        #ReachablebannerVision {
            position: fixed;
            width: 278px;   /* # BANNER SIZE: 250x450 card + 14px shadow buffer */
            height: 478px;  /* # BANNER SIZE: 250x450 card + 14px shadow buffer */
            bottom: 0;
            right: 0;
            z-index: 999999999;
            border: none;
            overflow: hidden;
            pointer-events: none;
        }
        @media screen and (max-width: 768px) {
            #ReachablebannerVision {
                scale: 0.82;
                right: -8px;
                bottom: 2%;
                transform-origin: bottom right;
            }
            #ReachablebannerVisionBTN {
                bottom: 378px;
                right: 8px;
            }
        }
    </style>
  `);

  $(document).ready(function () {
    setTimeout(function () {
      $(parentBody).append(`
        <iframe src="./ifrm.html" id="ReachablebannerVision" allowtransparency="true" frameborder="0" scrolling="no"></iframe>
      `);
    }, 400);

    $(parentBody).append(`
      <span id="ReachablebannerVisionBTN" title="Close Ad">
        <img src="https://static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="18" height="auto" alt="Close">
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
