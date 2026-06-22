var parentBody = $("body", window.parent.document);

$(parentBody).append(`
            <style type="text/css">
                #ReachablebannerBabysoftBTN {
                    cursor: pointer;
                    position: fixed;
                    top: 5%;
                    right: 1%;
                    z-index: 9999999999;
                    border-radius: 10px;
                }
                #ReachablebannerBabysoft {
                    position: fixed;
                          height: 500px;
                        width: 500px;
                    bottom: 50%;
                    transform: translateY(50%);
                    right: 0%;
                    z-index: 999999999;
                }
                    @media (max-width: 768px) {
                        #ReachablebannerBabysoft {
        iframe {
          scale: 0.7;
          right: -16%;
          transform: none;
        
      }
                        }
                                            #ReachablebannerBabysoftBTN {
                                            top:auto;
                                            bottom:60%;
} 
                    }
                   
               
            </style>
        `);

$(document).ready(function () {
  setTimeout(function () {
    $(parentBody).append(`
                    <iframe src="./ifrm.html" id='ReachablebannerBabysoft' style="display:block; border: none; overflow: hidden; position:fixed"></iframe>
                `);
  }, 500);

  $(parentBody).append(`
                <span id="ReachablebannerBabysoftBTN">
                    <img src="https://static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="30" height="auto" alt>
                </span>
            `);

  // Set initial positions
  $("#ReachablebannerBabysoftBTN", window.parent.document).bind(
    "click",
    function () {
      $("#ReachablebannerBabysoftBTN", window.parent.document).remove();
      $("#ReachablebannerBabysoft", window.parent.document).remove();
    }
  );

  setTimeout(function () {
    $("#ReachablebannerBabysoftBTN", window.parent.document).remove();
    $("#ReachablebannerBabysoft", window.parent.document).remove();
  }, 11000);
});
