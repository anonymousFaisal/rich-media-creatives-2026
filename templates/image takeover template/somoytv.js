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
  var parentBanner = $(
    ".row > .py-0.col.col-12 > .container-image",
    window.parent.document,
  );

  if (window.ReachableBanner) {
    return;
  }
  window.ReachableBanner = true;

  $(parentBanner).css("position", "relative");

  $(parentBanner).append(`
            <style type="text/css">
                #ReachablebannerBergerBTN {
                    cursor: pointer;
                    position: absolute;
                    bottom: 125px;
                    right: 0.5%;
                    z-index: 4;
                    border-radius: 10px;
                }
                #ReachablebannerBerger {
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    bottom: 0;
                    right: 0;
                    z-index: 3;
                    margin: 0 !important;
                    padding: 0 !important;
                    
                }

                 #reachableLogo {
                      z-index: 4;
                      opacity: 1;
                      transition: 0.2s;
                      position: absolute;
                      bottom: 1px;
                      display: inline-flex;
                      right: 1px;
                      text-decoration: none;
                      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI",
                      Roboto, Ubuntu, "Helvetica Neue", Oxygen, Cantarell, sans-serif;
                      align-items: center;
                  }
                  #reachableLogo img {
                       width: 15px;
                      height: 15px;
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
                  }
                  #reachableLogo:hover {
                     opacity: 1;
                  }
                  #reachableLogo:hover span {
                      width: 75px;
                      visibility: visible;
                  }
                      @keyframes goAway {
                      0% {
                          bottom:0;
                      }
                      100% {
                          bottom:-100%;
                      }
                  }

                @media screen and (max-width: 768px) {
                      #ReachablebannerBerger {
                    right: 0%;
                    bottom: 0%;
                    }
                    #ReachablebannerBergerBTN {
                        cursor: pointer;
                        width: 20px;
                        position: absolute;
                        bottom: 21%;
                        border-radius: 10px;
                    }
                      #reachableLogo img {
                      width: 15px;
                      height: 15px;
                  }
                }
            </style>
        `);

  $(document).ready(function () {
    setTimeout(function () {
      $(parentBanner).append(`
                    <iframe src="https://reachableads-av.s3.ap-southeast-1.amazonaws.com/creatives/berger/ifrmImageTakeover.html" id='ReachablebannerBerger' style="display:block; border: none; overflow: hidden; position:absolute"></iframe>
                `);
    }, 500);

    setTimeout(() => {
      $(parentBanner).append(`
                <span id="ReachablebannerBergerBTN">
                    <img src="//static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="25" height="auto" alt>
                </span>
            `);

      // Set initial positions
      $("#ReachablebannerBergerBTN", window.parent.document).bind(
        "click",
        function () {
          $("#ReachablebannerBergerBTN", window.parent.document).remove();

          $("#ReachablebannerBerger", window.parent.document).css({
            animation: "goAway 0.5s forwards",
          });
          setTimeout(() => {
            $("#ReachablebannerBerger", window.parent.document).remove();
            $("#reachableLogo", window.parent.document).remove();
          }, 500);
        },
      );
    }, 8500);

    $(parentBanner).append(`
                <a
                   href="https://reachableads.com/"
                   id="reachableLogo"
                   target="_blank"
                   noreferrer=""
                   noopener=""
                   ><img
                   src="https://static-rtb2.reachableads.com/storage/jR/RI/Ag/jRRIAg.png"
                   alt="Reachable logo" /><span><img
                   id="reimg"
                   src="https://static-rtb2.reachableads.com/storage/bF/sg/Rt/bFsgRt.png" /></span></a>
             `);
  });
}

var allowCategory = [
  "sports",
  "খেলা",
  "entertainment",
  "বিনোদন-ও-লাইফস্টাইল",
  "economy",
  "বাণিজ্য",
  "arts-and-literature",
  "সাহিত্য-ও-সংস্কৃতি",
  "opinion",
  "মুক্তকথা",
  "lifestyle",
  "লাইফস্টাইল",
  "tech",
  "বিজ্ঞান-ও-প্রযুক্তি",
  "travel",
  "religion-and-life",
  "ধর্ম",
  "job-circular",
  "চাকরি",
  "ফিচার",
  "অন্যান্য",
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
