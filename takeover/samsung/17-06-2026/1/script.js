// Check if jQuery is already loaded
if (typeof window.jQuery === "undefined") {
  var script = document.createElement("script");
  script.type = "text/javascript";
  script.src = "https://code.jquery.com/jquery-3.6.0.min.js"; // You can use any jQuery CDN
  script.onload = initCustomScript; // Callback once jQuery is loaded
  document.getElementsByTagName("head")[0].appendChild(script);
}

function initCustomScript() {
  // Your existing code here
  var parentBody = $("body", window.parent.document);

  $(parentBody).append(`
            <style type="text/css">
                #ReachablebannerClemonBTN {
                    cursor: pointer;
                    position: fixed;
                    top: 5%;
                    right: 1%;
                    z-index: 9999999999;
                    border-radius: 10px;
                }
                #ReachablebannerClemon {
                    position: fixed;
                    width: 100vw;
                    height: 100vh;
                    bottom: 0;
                    right: 0;
                    z-index: 999999999;
                }
                @media screen and (max-width: 768px) {
                    #ReachablebannerClemon {
                    right: 0%;
                    bottom: 0%;
                    }
                    #ReachablebannerClemonBTN {
                        cursor: pointer;
                        position: fixed;
                        top: 5%;
                        right: 3%;
                        z-index: 9999999999;
                        border-radius: 10px;
                    }
                }
            </style>
        `);

  $(document).ready(function () {
    setTimeout(function () {
      $(parentBody).append(`
                    <iframe src="./ifrm.html" id='ReachablebannerClemon' style="display:block; border: none; overflow: hidden; position:fixed"></iframe>
                `);
    }, 500);

setTimeout(function () {
      $(parentBody).append(`
                <span id="ReachablebannerClemonBTN">
                    <img src="https://static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="30" height="auto" alt>
                </span>
            `);

    // Set initial positions
    $("#ReachablebannerClemonBTN", window.parent.document).bind(
      "click",
      function () {
        $("#ReachablebannerClemonBTN", window.parent.document).remove();
        $("#ReachablebannerClemon", window.parent.document).remove();
      },
    );

}, 4000);
    // setTimeout(function () {
    //   $("#ReachablebannerClemonBTN", window.parent.document).remove();
    //   $("#ReachablebannerClemon", window.parent.document).remove();
    // }, 13000);
  });
}

initCustomScript();
