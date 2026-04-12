// --- CONFIGURATION ---
const CONFIG = {
  width: 300,
  height: 600,
  scale: 0.8,           
  mobileScale: 0.6,     
  align: "bottom-right", 
  iframeSrc: "./ifrm.html",
  closeBtnImg: "//static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png",
  autoCloseTime: 150000, 
};

// Original jQuery Auto-loader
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
  var parentBody = $("body", window.parent.document);

  function getPositionStyle(align, scale) {
    let style = "";
    switch (align) {
      case "top-right":
        style = `top: 0; right: 0; transform-origin: top right; transform: scale(${scale});`;
        break;
      case "middle-right":
        style = `top: 50%; right: 0; transform-origin: right center; transform: translateY(-50%) scale(${scale});`;
        break;
      case "bottom-right":
      default:
        style = `bottom: 0; right: 0; transform-origin: bottom right; transform: scale(${scale});`;
        break;
    }
    return style;
  }

  $(parentBody).append(`
    <style type="text/css">
        #ReachablebannerVision {
            position: fixed; width: ${CONFIG.width}px; height: ${CONFIG.height}px;
            z-index: 999999999; border: none; overflow: hidden; display: block;
            ${getPositionStyle(CONFIG.align, CONFIG.scale)}
        }
        #ReachablebannerVisionBTN {
            cursor: pointer; position: fixed; top: 15%; right: 1%; z-index: 9999999999; border-radius: 10px;
        }
        @media screen and (max-width: 768px) {
            #ReachablebannerVision { 
                ${getPositionStyle(CONFIG.align, CONFIG.mobileScale)} 
                right: -13%; 
                ${CONFIG.align === 'bottom-right' ? 'bottom: 5%;' : ''}
            }
            #ReachablebannerVisionBTN { right: 3%; top: 15%; }
        }
    </style>
  `);
  $(document).ready(function () {
    setTimeout(() => { 
        if ($("#ReachablebannerVision", window.parent.document).length === 0) {
            $(parentBody).append(`<iframe src="${CONFIG.iframeSrc}" id='ReachablebannerVision' scrolling="no"></iframe>`); 
        }
    }, 500);
    
    if ($("#ReachablebannerVisionBTN", window.parent.document).length === 0) {
        $(parentBody).append(`<span id="ReachablebannerVisionBTN"><img src="${CONFIG.closeBtnImg}" width="30" height="auto" alt="Close"></span>`);
    }

    $(parentBody).on("click", "#ReachablebannerVisionBTN", () => { 
        $("#ReachablebannerVisionBTN, #ReachablebannerVision", window.parent.document).remove(); 
    });
    
    setTimeout(() => { 
        $("#ReachablebannerVisionBTN, #ReachablebannerVision", window.parent.document).remove(); 
    }, CONFIG.autoCloseTime);
  });
}
