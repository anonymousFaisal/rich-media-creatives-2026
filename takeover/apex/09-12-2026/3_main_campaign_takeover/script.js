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
            background: transparent;
            visibility: hidden;
            opacity: 0;
        }
        @media screen and (max-width: 768px) {
            #ReachablebannerVision {
                width: 100vw;
                height: 100vh;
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
      var $ifrm = $(
        "<iframe src='./ifrm.html' id='ReachablebannerVision' allowtransparency='true'></iframe>"
      );
      $ifrm.on("load", function () {
        this.style.visibility = "visible";
        this.style.opacity = "1";
      });
      $(parentBody).append($ifrm);
    }, 500);
    $(parentBody).append(`
      <span id="ReachablebannerVisionBTN">
        <img src="https://static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="30" height="auto">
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
