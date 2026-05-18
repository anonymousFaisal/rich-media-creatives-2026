// Check if jQuery is already loaded
if (typeof window.jQuery === "undefined") {
  var script = document.createElement("script");
  script.type = "text/javascript";
  script.src = "https://code.jquery.com/jquery-3.6.0.min.js"; // You can use any jQuery CDN
  document.getElementsByTagName("head")[0].appendChild(script);
}

function initCustomScript() {
  // Your existing code here
  var parentBody = $("body", window.parent.document);
  var cutbanner = $(
    ".col-12.border-lg-end > div > .mb-4 > img",
    window.parent.document,
  );
  var parentBanner = $(
    ".col-12.border-lg-end > div > .mb-4",
    window.parent.document,
  );
  var banner = $(
    ".col-12.border-lg-end > div > .mb-4 > figcaption",
    window.parent.document,
  );

  if (window.ReachableBanner) {
    return;
  }
  window.ReachableBanner = true;

  // inject style only once
  if (!$("#reachable-banner-style", window.parent.document).length) {
    $("head", window.parent.document).append(`
    <style id="reachable-banner-style">

      .ReachablebannerBergerBTN {
        cursor: pointer;
        position: absolute;
        bottom: 125px;
        right: 0.5%;
        z-index: 4;
        border-radius: 10px;
      }

      .ReachablebannerBerger {
        position: absolute;
        width: 100%;
        height: 100%;
        bottom: 0;
        right: 0;
        z-index: 3;
      }

      .reachableLogoBerger {
        z-index: 4;
        opacity: 1;
        transition: 0.2s;
        position: absolute;
        bottom: 1px;
        display: inline-flex;
        right: 1px;
        text-decoration: none;
        font-family: system-ui, -apple-system, BlinkMacSystemFont,
          "Segoe UI", Roboto, Ubuntu, "Helvetica Neue",
          Oxygen, Cantarell, sans-serif;
        align-items: center;
      }

      .reachableLogoBerger img {
        width: 15px;
        height: 15px;
      }

      .reimg {
        width: 75px !important;
      }

      .reachableLogoBerger span {
        width: 0;
        transition: 0.2s;
        display: inline-block;
        font-size: 10px;
        visibility: hidden;
      }

      .reachableLogoBerger:hover {
        opacity: 1;
      }

      .reachableLogoBerger:hover span {
        width: 75px;
        visibility: visible;
      }

      @keyframes goAway {
        0% {
          bottom: 0;
        }

        100% {
          bottom: -100%;
        }
      }

      @media screen and (max-width: 768px) {

        .ReachablebannerBerger {
          right: 0%;
          bottom: 0%;
        }

        .ReachablebannerBergerBTN {
          width: 20px;
          position: absolute;
          bottom: 21%;
          border-radius: 10px;
        }

        .reachableLogoBerger img {
          width: 15px;
          height: 15px;
        }
      }

    </style>
  `);
  }

  for (let i = 0; i < banner.length; i++) {
    const uniqueId = `reachable-${i}`;

    // create container
    var container = $("<div>", {
      class: "banner-container",
      css: {
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
      },
    });
    var ifrm = $(`
         <iframe
        src="https://reachableads-av.s3.ap-southeast-1.amazonaws.com/creatives/berger/ifrmImageTakeover.html"
        class="ReachablebannerBerger"
        id="ReachablebannerBerger-${uniqueId}"
        style="display:block;border:none;overflow:hidden;position:absolute"
      ></iframe>
  `);

    // insert container before figcaption
    container.insertBefore($(banner[i]));

    // move image into container
    $(cutbanner[i]).appendTo(container);
    $(ifrm).appendTo(container);
    const currentContainer = container;

    // append iframe

    // append close button

    // append logo
    $(container).append(`
    <a
      href="https://reachableads.com/"
      class="reachableLogoBerger"
      id="reachableLogoBerger-${uniqueId}"
      target="_blank"
      rel="noopener noreferrer"
    >

      <img
        src="https://static-rtb2.reachableads.com/storage/jR/RI/Ag/jRRIAg.png"
        alt="Reachable logo"
      />

      <span>
        <img
          class="reimg"
          src="https://static-rtb2.reachableads.com/storage/bF/sg/Rt/bFsgRt.png"
        />
      </span>

    </a>
  `);

    setTimeout(() => {
      const btn = $(`
      <span class="ReachablebannerBergerBTN">
        <img src="//static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="25">
      </span>
    `);

      currentContainer.append(btn);

      btn.on("click", function () {
        const iframe = currentContainer.find(".ReachablebannerBerger");

        $(this).remove();

        iframe.css({
          animation: "goAway 0.5s forwards",
        });

        setTimeout(() => {
          iframe.remove();
          $(`#reachableLogoBerger-${uniqueId}`).remove();
        }, 500);
      });
    }, 8500);
  }
}

var allowCategory = [
  "sport",
  "entertainment",
  "business",
  "Islamic-lifestylie",
  "lifestyle",
  "eid-fun",
  "oboshor",
  "tourism",
  "silalipi",
  "techbishaw",
  "a2z",
  "doctor-asen",
  "tuntun-tintin",
  "travel",
  "jobs",
  "miscellaneous",
  "corporatecorner",
  "jokes",
  "info-tech",
];

// https://www.banglanews24.com/sports/news/bd/1654924.details
// first path segment is the category slug (sports, entertainment, etc.)
var pathCategory = window.location.pathname.split("/").filter(Boolean)[0];

if (allowCategory.includes(pathCategory)) {
  initCustomScript();
} else {
  console.log("Banner hidden for category: " + pathCategory);
}

// initCustomScript();
