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
            bottom: 400px;  /* # Close button aligned with 220x380 card inside 320x450 canvas */
            right: 38px;    /* # Close button horizontal position */
            z-index: 9999999999;
            border-radius: 50%;
            transition: transform 0.2s ease;
        }
        #ReachablebannerVisionBTN:hover {
            transform: scale(1.1);
        }
        #ReachablebannerVision {
            position: fixed;
            width: 320px;   /* # BANNER SIZE: 320x450 transparent canvas (220x380 card + 50px pop-out buffer each side) */
            height: 450px;  /* # BANNER SIZE */
            bottom: 0px;
            right: 0px;
            z-index: 999999999;
            border: none !important;
            outline: none !important;
            background: transparent !important;
            box-shadow: none !important;
            overflow: hidden;
            pointer-events: none;
        }
        @media screen and (max-width: 768px) {
            #ReachablebannerVision {
                scale: 0.8;
                right: -14px;
                bottom: -10px;
                transform-origin: bottom right;
            }
            #ReachablebannerVisionBTN {
                position: fixed;
                bottom: 320px;
                right: 28px;
            }
        }
    </style>
  `);

  $(document).ready(function () {
    setTimeout(function () {
      $(parentBody).append(`
        <iframe src="./ifrm.html" id='ReachablebannerVision' frameborder="0" allowtransparency="true" style="display:block; border: none; background: transparent; overflow: hidden; position:fixed"></iframe>
      `);
    }, 400);

    $(parentBody).append(`
      <span id="ReachablebannerVisionBTN">
        <img src="https://static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="30" height="auto" alt="Close Ad">
      </span>
    `);

    $("#ReachablebannerVisionBTN", window.parent.document).bind("click", function () {
      $("#ReachablebannerVisionBTN", window.parent.document).remove();
      $("#ReachablebannerVision", window.parent.document).remove();
    });

    setTimeout(function () {
      $("#ReachablebannerVisionBTN", window.parent.document).remove();
      $("#ReachablebannerVision", window.parent.document).remove();
    }, 150000);
  });
}
