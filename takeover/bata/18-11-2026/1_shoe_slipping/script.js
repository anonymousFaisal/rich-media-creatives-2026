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
            top: 2%;
            right: 2%;
            z-index: 9999999999;
            width: 32px;
            height: 32px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            background: rgba(0, 0, 0, 0.4);
            backdrop-filter: blur(4px);
            -webkit-backdrop-filter: blur(4px);
            transition: transform 0.2s ease, background 0.2s ease;
        }
        #ReachablebannerVisionBTN:hover {
            transform: scale(1.08);
            background: rgba(0, 0, 0, 0.65);
        }
        #ReachablebannerVision {
            position: fixed;
            width: 100vw; /* # BANNER SIZE */
            height: 100vh; /* # BANNER SIZE */
            top: 0;
            left: 0;
            z-index: 999999999;
            border: none;
            overflow: hidden;
            pointer-events: auto;
        }
        @media screen and (max-width: 768px) {
            #ReachablebannerVision {
                width: 100vw; /* # BANNER SIZE */
                height: 100vh; /* # BANNER SIZE */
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
    setTimeout(() => {
      $(parentBody).append("<iframe src='./ifrm.html' id='ReachablebannerVision' allowtransparency='true' frameborder='0'></iframe>");
    }, 400);

    $(parentBody).append(`
      <span id="ReachablebannerVisionBTN" title="Close Ad">
        <img src="https://static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="22" height="auto" alt="Close">
      </span>
    `);

    $("#ReachablebannerVisionBTN", window.parent.document).bind("click", function () {
      $("#ReachablebannerVisionBTN", window.parent.document).remove();
      $("#ReachablebannerVision", window.parent.document).remove();
    });

    // Auto-close timer (120 seconds)
    setTimeout(function () {
      $("#ReachablebannerVisionBTN", window.parent.document).remove();
      $("#ReachablebannerVision", window.parent.document).remove();
    }, 120000);
  });
}
