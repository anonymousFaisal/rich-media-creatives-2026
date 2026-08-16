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
  // # PROTECTED INFRASTRUCTURE - FLOATING & CURSOR
  // ##########################################
  var targetDoc = window.parent && window.parent.document ? window.parent.document : document;
  var parentBody = $("body", targetDoc);

  // Injects Styles for Floating Ad, Close Button, and Dynamic Cursor Follower
  $(parentBody).append(`
    <style type="text/css">
      #ReachablebannerVisionBTN {
        cursor: pointer;
        position: fixed;
        top: 15%;       /* # Close button vertical position */
        right: 1%;      /* # Close button horizontal position */
        z-index: 9999999999;
        border-radius: 10px;
      }
      #ReachablebannerVision {
        position: fixed;
        width: 300px;   /* # Ad width */
        height: 600px;  /* # Ad height */
        bottom: 0;      /* # Ad vertical anchor */
        right: 0;       /* # Ad horizontal anchor */
        scale: 0.7;
        transform-origin: center right;
        z-index: 999999999;
        border: none;
        overflow: hidden;
        background: transparent;
      }
      #reachCustomCursor {
        position: fixed;
        pointer-events: none; /* Allows user to click links underneath */
        z-index: 999999999999;
        top: -9999px;
        left: -9999px;
        width: 100px;
        height: auto;
        display: none;
        user-select: none;
        will-change: top, left;
      }
      #reachCustomCursor img {
        width: 100%;
        height: auto;
        display: block;
      }
      @media (pointer: coarse) {
        #reachCustomCursor {
          display: none !important; /* Hide custom cursor follower on touchscreens */
        }
      }
      @media screen and (max-width: 768px) {
        #ReachablebannerVision {
          scale: 0.7;   /* # Mobile scale */
          right: 0%;  /* # Mobile horizontal offset */
          bottom: 5%;   /* # Mobile vertical offset */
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

  $(targetDoc).ready(function () {
    // 1. Inject Floating Ad Iframe after slight delay
    setTimeout(function () {
      $(parentBody).append(`
        <iframe src="./ifrm.html" id='ReachablebannerVision' style="display:block; border: none; overflow: hidden; position:fixed" allowtransparency="true"></iframe>
      `);
    }, 500);

    // 2. Inject Close Button
    $(parentBody).append(`
      <span id="ReachablebannerVisionBTN">
        <img src="https://static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="30" height="auto" alt="Close Ad">
      </span>
    `);

    // 3. Inject Dynamic Cursor Follower DOM
    $(parentBody).append(`
      <div id="reachCustomCursor">
        <img src="./cursor.gif" alt="Cursor Effect" />
      </div>
    `);

    // 4. Cursor Follower Movement Logic
    var $cursor = $("#reachCustomCursor", targetDoc);
    $(targetDoc).on("mousemove", function (e) {
      if (!$cursor.length) {
        $cursor = $("#reachCustomCursor", targetDoc);
      }
      $cursor.css({
        display: "block",
        top: (e.clientY + 5) + "px",
        left: (e.clientX + 15) + "px"
      });
    });

    // 5. Close Button Handler
    $("#ReachablebannerVisionBTN", targetDoc).on("click", function () {
      $("#ReachablebannerVisionBTN", targetDoc).remove();
      $("#ReachablebannerVision", targetDoc).remove();
      $("#reachCustomCursor", targetDoc).remove();
    });

    // 6. Auto-close Timer (150s)
    setTimeout(function () {
      $("#ReachablebannerVisionBTN", targetDoc).remove();
      $("#ReachablebannerVision", targetDoc).remove();
      $("#reachCustomCursor", targetDoc).remove();
    }, 150000);
  });
}
