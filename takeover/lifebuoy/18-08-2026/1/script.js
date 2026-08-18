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
  // Mobile-only guard: Do not execute or inject on desktop screens (> 768px)
  var parentWin = window.parent || window;
  var screenWidth = parentWin.innerWidth || document.documentElement.clientWidth || screen.width;
  if (screenWidth > 768) {
    console.log("[Takeover] Desktop screen detected (" + screenWidth + "px). Takeover ad injection suppressed for desktop.");
    return;
  }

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
        right: 3%;
        z-index: 9999999999;
        display: flex;
        align-items: center;
        justify-content: center;
        -webkit-tap-highlight-color: transparent;
      }
      #ReachablebannerVision {
        position: fixed;
        width: 100vw;
        height: 100vh;
        bottom: 0;
        left: 0;
        z-index: 999999999;
        border: none;
        overflow: hidden;
      }
    </style>
  `);

  $(document).ready(function () {
    setTimeout(function () {
      $(parentBody).append("<iframe src='./ifrm.html' id='ReachablebannerVision' allow='autoplay'></iframe>");
    }, 500);

    $(parentBody).append(`
      <span id="ReachablebannerVisionBTN">
        <img src="https://static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="30" height="auto" alt="Close Ad">
      </span>
    `);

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
