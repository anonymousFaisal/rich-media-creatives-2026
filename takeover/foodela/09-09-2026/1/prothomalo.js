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

  if (window.ReachableBanner) {
    return;
  }
  window.ReachableBanner = true;

  $(parentBody).append(`
            <style type="text/css">
                #ReachablebannerfoodelaBTN {
                    cursor: pointer;
                    position: fixed;
                    top: 5%;
                    right: 1%;
                    z-index: 2147483647 !important;
                    border-radius: 10px;
                }
                #Reachablebannerfoodela {
                    position: fixed;
                    width: 100vw;
                    height: calc(100vh - 115px);
                    bottom: 0;
                    right: 0;
                    z-index: 2147483646 !important;
                }

               

                @media screen and (max-width: 768px) {
                    #Reachablebannerfoodela {
                    right: 0%;
                    top: 110px;
                    height: calc(100vh - 130px);
                    overflow:visible;
                    
                    }
                    #ReachablebannerfoodelaBTN {
                        cursor: pointer;
                        position: fixed;
                        top: 5%;
                        right: 3%;
                        border-radius: 10px;
                    }
                 
                }
            </style>
        `);

  $(document).ready(function () {
    setTimeout(function () {
      $(parentBody).append(`
                    <iframe src="https://reachableads-av.s3.ap-southeast-1.amazonaws.com/creatives/foodela/ifrm_prothomalo.html" id='Reachablebannerfoodela' style="display:block; border: none; overflow: hidden; position:fixed"></iframe>
                `);
    }, 500);

    $(parentBody).append(`
                <span id="ReachablebannerfoodelaBTN">
                    <img src="https://static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="25" height="auto" alt>
                </span>
            `);

    // Set initial positions
    $("#ReachablebannerfoodelaBTN", window.parent.document).bind(
      "click",
      function () {
        $("#ReachablebannerfoodelaBTN", window.parent.document).remove();
        $("#Reachablebannerfoodela", window.parent.document).remove();
      },
    );

    setTimeout(function () {
      $("#ReachablebannerfoodelaBTN", window.parent.document).remove();
      $("#Reachablebannerfoodela", window.parent.document).remove();
    }, 13000);
  });
}

initCustomScript();
