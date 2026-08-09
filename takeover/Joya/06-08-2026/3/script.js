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
  if (window.ReachableBanner) return;
  window.ReachableBanner = true;

  var doc = window.parent.document;
  var win = window.parent;
  var parentBody = $("body", doc);

  // Inject Overlay & Reachable Logo CSS Rules
  $(parentBody).append(`
    <style type="text/css">
      #ReachablebannerVisionBTN {
        cursor: pointer;
        position: absolute;
        top: 2%;
        right: 2%;
        z-index: 2147483647;
      }
      #ReachablebannerVision {
        position: absolute;
        left: 0;
        width: 100vw;
        z-index: 2147483646;
        border: none;
        overflow: hidden;
        background: transparent !important;
      }
      #reachableLogo {
        position: absolute;
        z-index: 2147483647;
        display: inline-flex;
        align-items: center;
        text-decoration: none;
      }
      #reachableLogo img {
        width: 15px;
        height: 15px;
        margin: 0 !important;
      }
      #reimg {
        width: 75px !important;
      }
      #reachableLogo span {
        width: 0;
        transition: 0.2s;
        display: inline-block;
        font-size: 10px;
        visibility: hidden;
        overflow: hidden;
      }
      #reachableLogo:hover span {
        width: 75px;
        visibility: visible;
      }
    </style>
  `);

  function getTargetImg() {
    return $(".details-img img, .article-image-container img, article img", doc).first();
  }

  function alignOverImage() {
    var $img = getTargetImg();
    if (!$img.length) return;

    var rect = $img[0].getBoundingClientRect();
    var scrollTop = $(win).scrollTop() || doc.documentElement.scrollTop;
    var imgTop = rect.top + scrollTop;
    var screenH = $(win).height() || win.innerHeight;
    var offsetTop = Math.max(imgTop - 150, 0);

    $("#ReachablebannerVision", doc).css({
      top: offsetTop + "px",
      height: screenH + "px"
    });

    $("#ReachablebannerVisionBTN", doc).css({
      top: (offsetTop + 10) + "px",
      right: "2%"
    });

    $("#reachableLogo", doc).css({
      top: (offsetTop + screenH - 22) + "px",
      right: "10px",
      position: "absolute"
    });
  }

  $(document.ready ? document : win.document).ready(function () {
    // 1. Inject Iframe Canvas
    setTimeout(function () {
      $(doc.body).append("<iframe src='./ifrm.html' id='ReachablebannerVision'></iframe>");
      alignOverImage();
    }, 300);

    // 2. Inject Close Button
    $(doc.body).append(`
      <span id="ReachablebannerVisionBTN">
        <img src="https://static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="30" height="auto" alt="Close">
      </span>
    `);

    // 3. Inject Reachable Logo Branding
    $(doc.body).append(`
      <a href="https://reachableads.com/" id="reachableLogo" target="_blank" rel="noopener noreferrer">
        <img src="https://static-rtb2.reachableads.com/storage/jR/RI/Ag/jRRIAg.png" alt="Reachable Logo" />
        <span><img id="reimg" src="https://static-rtb2.reachableads.com/storage/bF/sg/Rt/bFsgRt.png" alt="Reachable" /></span>
      </a>
    `);

    // 4. Close Button Click Handler
    function closeTakeover() {
      $("#ReachablebannerVisionBTN", doc).remove();
      $("#reachableLogo", doc).remove();
      $("#ReachablebannerVision", doc).css({ opacity: 0, transition: "opacity 0.5s ease" });
      setTimeout(function () {
        $("#ReachablebannerVision", doc).remove();
      }, 500);
    }

    $("#ReachablebannerVisionBTN", doc).bind("click", closeTakeover);

    // 5. Global Backup Auto-Close Timer (10 Seconds Total)
    var globalAutoCloseTimer = setTimeout(closeTakeover, 10000);

    // 6. Align Event Handlers
    $(win).on("resize scroll", alignOverImage);
    getTargetImg().on("load", alignOverImage);
    setTimeout(alignOverImage, 600);

    // 7. Cross-Window Communication Message Listener
    window.addEventListener("message", function (e) {
      if (!e.data) return;

      // Transition iframe & logo to fixed full viewport (100vw x 100vh)
      if (e.data.action === "expand_to_fullscreen") {
        var $iframe = $("#ReachablebannerVision", doc);
        var $btn = $("#ReachablebannerVisionBTN", doc);
        var $logo = $("#reachableLogo", doc);

        if (!$iframe.length) return;

        $(win).off("scroll", alignOverImage);
        var currentRect = $iframe[0].getBoundingClientRect();

        $iframe.css({
          position: "fixed",
          top: currentRect.top + "px",
          left: "0px",
          width: "100vw",
          height: currentRect.height + "px",
          transition: "none"
        });

        $iframe[0].offsetHeight; // Trigger reflow

        $iframe.css({
          transition: "top 0.6s cubic-bezier(0.16, 1, 0.3, 1), height 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
          top: "0px",
          height: "100vh"
        });

        $btn.css({
          position: "fixed",
          transition: "top 0.6s ease, right 0.6s ease",
          top: "2%",
          right: "2%"
        });

        $logo.css({
          position: "fixed",
          bottom: "2px",
          right: "2px",
          top: "auto"
        });
      }

      // Auto Close Handler
      if (e.data.action === "takeover_auto_close" || e.data.action === "takeover_complete") {
        clearTimeout(globalAutoCloseTimer);
        closeTakeover();
      }
    });
  });
}
