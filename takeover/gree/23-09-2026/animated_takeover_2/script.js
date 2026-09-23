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
  var parentBody = $("body", window.parent.document);
  if ($("#ReachablebannerVision", window.parent.document).length > 0) return;

  $(parentBody).append(`
    <style type="text/css">
      #ReachablebannerVisionBTN {
        cursor: pointer;
        position: fixed;
        top: 2%;
        right: 2%;
        z-index: 9999999999;
        transition: transform 0.2s ease, opacity 0.2s ease;
      }
      #ReachablebannerVisionBTN:hover {
        transform: scale(1.1);
      }
      #ReachablebannerVision {
        position: fixed;
        width: 100vw;
        height: 100vh;
        top: 0;
        left: 0;
        z-index: 999999999;
        border: none;
        overflow: hidden;
        background: transparent !important;
      }
      @media screen and (max-width: 768px) {
        #ReachablebannerVision {
          width: 100vw;
          height: 100vh;
          top: 0;
          left: 0;
          bottom: auto;
          right: auto;
          background: transparent !important;
        }
        #ReachablebannerVisionBTN {
          top: 2%;
          right: 2%;
          bottom: auto;
        }
      }
    </style>
  `);

  $(document.ready ? document : window.parent.document).ready(function () {
    setTimeout(function () {
      if ($("#ReachablebannerVision", window.parent.document).length === 0) {
        $(parentBody).append("<iframe src='./ifrm.html?v=" + Date.now() + "' id='ReachablebannerVision' allowtransparency='true' style='background: transparent !important;'></iframe>");
      }
    }, 500);

    if ($("#ReachablebannerVisionBTN", window.parent.document).length === 0) {
      $(parentBody).append(`
        <span id="ReachablebannerVisionBTN">
          <img src="https://static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="32" height="auto" alt="Close">
        </span>
      `);
    }

    $("#ReachablebannerVisionBTN", window.parent.document).bind("click", function () {
      $("#ReachablebannerVisionBTN", window.parent.document).remove();
      $("#ReachablebannerVision", window.parent.document).remove();
    });

    // Auto-close timer (150 seconds)
    setTimeout(function () {
      $("#ReachablebannerVisionBTN", window.parent.document).remove();
      $("#ReachablebannerVision", window.parent.document).remove();
    }, 150000);
  });
}
