// Check if jQuery is already loaded
if (typeof window.jQuery === "undefined") {
  var script = document.createElement("script");
  script.type = "text/javascript";
  script.src = "https://code.jquery.com/jquery-3.6.0.min.js"; // You can use any jQuery CDN
  script.onload = checkGsapAndInit; // Callback once jQuery is loaded
  document.getElementsByTagName("head")[0].appendChild(script);
} else {
  checkGsapAndInit();
}

function checkGsapAndInit() {
  if (typeof window.gsap === "undefined") {
    var gsapScript = document.createElement("script");
    gsapScript.type = "text/javascript";
    gsapScript.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js";
    gsapScript.onload = initCustomScript;
    document.getElementsByTagName("head")[0].appendChild(gsapScript);
  } else {
    initCustomScript();
  }
}

function initCustomScript() {
  $(document).ready(function () {
    // 1. Inject Stylesheet and Overlay/Popup HTML markup directly into the main page
    $("body").append(`
      <style>
        .takeover-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            z-index: 9999;
            background: rgba(0, 0, 0, 0.5);
            display: none;
            align-items: center;
            justify-content: center;
            pointer-events: none;
        }
        .text-container {
            font-size: 20px;
            height: 250px;
            width: 300px;
            position: relative;
            background-image: url("./Others.png");
            background-size: contain;
            background-repeat: no-repeat;
            background-size: 300px 250px;
            pointer-events: auto;
            opacity: 0;
            transform: scale(0.7);
            background: rgba(255, 255, 255, 0.5);
            color: white;
            backdrop-filter: blur(4px);
        }
        @media screen and (max-width: 800px) {
            .text-container {
            height: 250px;
            width: 300px;
                            background-size: contain;
            background-repeat: no-repeat;
            background-size: 300px 250px;
            }
        }
        .closetext {
            position: absolute;
            top: -10px;
            right: -10px;
            cursor: pointer;
            font-size: 16px;
            color: white;
            padding: 2px 5px;
            border-radius: 10%;
            background: rgba(255, 255, 255, 0.5);
            z-index: 9999;
        }
        .letter_ad{
        margin-right: 10px;
        }
        
        .highlight-asterisk {
            font-weight: bold;
            cursor: pointer;
            position: relative;
            top: .1em;
            font-size: 1.5em;
            padding: 0 15px;
            
        }
            .highlight-word{
            position: relative;
            }
            .ad_img{
              width: 100%;
              height: 100%;
              object-fit: contain;
              top: 0;
              right: 0;
            }
      </style>
      <div class="takeover-overlay">
        <div class="text-container">
            <div class="closetext">X</div>
        </div>
      </div>
    `);

    // 2. Scan and highlight words
    var targetWords = ["ইদ",
  "ঈদ",
  "উৎসব",
  "ঈদুল",
   "আযহা",
  "বাজার",
  "শপিং",
  "কেনাকাটা",
  "বাজেট",
  "বেচা",
  "ছুটি",
  "নিত্যপণ্য",
  "পণ্য",
  "কাঁচাবাজার",
  "সুপারশপ",
  "পঁচা",
  "গন্ধ",
  "পেঁয়াজ",
  "রসুন",
  "মাংস",
  "মিট",
  "গোশত",
  "কাটাকুটি",
  "কসাই",
  "ছুরি",
  "দা",
  "চাটাই",
  "মশলা",
  "তেল",
  "তেলকাষ্টে",
  "চিটচিটে",
  "চর্বি",
  "ফ্রিজ",
  "ডিপফ্রিজ",
  "রেফ্রিজারেটর",
  "ওভেন",
  "সংরক্ষণ",
  "রান্না",
  "জ্বাল",
  "ঘর",
  "ঘরোয়া",
  "পাকঘর",
  "হেঁশেল",
  "কিচেন",
  "রান্না",
  "কুকিং",
  "রেসিপি",
  "উপাদান",
  "উপকরণ",
  "খাওয়াদাওয়া",
  "খাবারদাবার",
  "ভোজন",
  "অতিভোজন",
  "দাওয়াত",
  "খাবার",
  "কাবাব",
  "ঝুরামাংস",
  "মাংসভুনা",
  "কালাভুনা",
  "মগজভুনা",
  "চাপ",
  "বিরিয়ানি",
  "খিচুড়ি",
  "কাচ্চি",
  "ইন্টেরিয়র",
  "ডিজাইন",
  "অন্দরমহল",
  "অন্দরসজ্জা",
  "রুম",
  "খাবার",
  "ডাইনিং",
  "শোবার",
  "মাস্টারবেড",
  "বাথরুম",
  "ড্রয়িংরুম",
  "দেয়াল",
  "গৃহস্থ",
  "বাড়ি",
  "লেবু",
  "লেমন",
  "কমলা",
  "অরেঞ্জ",
  "লেমন",
  "ল্যাভেন্ডার",
  "জেসমিন",
  "ফ্লাওয়ার",
  "ফুল",
  "ফ্লোরাল",
  "ভ্যানিলা",
  "মাস্ক",
  "কুরবানি",
  "কোরবানি",
  "কুরাবানির",
  "হাঁট",
  "গরু",
  "খাসি",
  "ছাগল",
  "পশু",
  "জবাই",
  "এগ্রো",
  "খামার",
  "হাসিল",
  "দাম",
  "ট্রান্সপোর্ট",
  "যানবাহন",
  "পরিবহন",
  "বাড়ি",
  "ঘর",
  "বাড়ি",
   "ফেরা",
  "পরিষ্কার",
  "পরিচ্ছন্ন",
  "পবিত্র",
  "লুকনো",
  "সাজসজ্জা",
  "পরিবেশ",
  "ন্যাচারাল",
  "প্রাকৃতিক",
  "পরিচ্ছন্নতা",
  "ধোয়া",
  "মোছা",
  "ঝকঝকে",
  "চকচকে",
  "কর্পোরেশন",
  "ডাস্টবিন",
  "বর্জ্য",
  "নিষ্কাশন",
  "পয়-নিষ্কাশন",
  "ময়লা",
  "দুর্গন্ধ",
  "গরম",
  "বাতাস",
  "ঘাম",
  "দূষণ",
  "মুক্ত",
  "নিরাপদ",
  "জীবাণু",
  "চিন্তা",
  "ওয়েস্ট",
  "স্যাঁতসেঁতে",
  "গুমোট",
  "সুগন্ধ",
  "সুবাস",
  "সুবাসিত",
  "সুঘ্রাণ",
  "সতেজ",
  "স্মেল",
  "এয়ার",
  "ফ্রেশনার",
  "ফ্রেগ্রেন্স",
  "ক্লিনার",
  "রিমুভার",
  "স্প্রে",
  "আশেপাশে",
  "দূর",
  "জায়গা",
  "ব্যবহার",
  "প্রবণতা",
  "কমা",
  "মাংস",
  "চামড়া",
  "নাড়িভুঁড়ি",
  "অর্গান",
  "কলিজা",
  "গোবর",
  "জিহ্বা",
  "নলী",
  "পায়া",
  "ফেফরা",
  "মেহমান",
  "মেহমানদারি",
  "স্বাগত",
  "গুমোট",
  "পরিবার",
  "ধোঁয়া",
  "এসেনশিয়াল",
  "অয়েল",
  "অ্যাঞ্জেলিক",
  "বসুন্ধরা",
  "ওডোনিল",
  "আম্বি",
  "ভেরিয়েন্ট",
  "বোটকা",
  "ছড়িয়ে",
  "কার্যকর",
  "শুষে",
  "পরিশুদ্ধ",
  "সুরভি",
  "সুরভিত",
  "ভ্যপসা",
  "বদ্ধ",
  "অতিস্ট",
  "দীর্ঘস্থায়ী",
  "দীর্ঘক্ষণ",
  ];
    let paragraphText = window.parent.document.body.textContent;
    var click_listner = null;
    targetWords.forEach((word) => {
      let startIndex = 0;
      while ((startIndex = paragraphText.indexOf(word, startIndex)) !== -1) {
        let range = window.parent.document.createRange();
        let currentNode = window.parent.document.body;
        let currentOffset = 0;

        let matchFailed = false;
        function traverseNodes(node) {
          if (node.nodeType === Node.TEXT_NODE) {
            let parentNodeName = node.parentNode ? node.parentNode.nodeName.toUpperCase() : "";
            if (
              parentNodeName === "SCRIPT" ||
              parentNodeName === "STYLE" ||
              parentNodeName === "IFRAME" ||
              node.parentNode.classList.contains("highlight-word") ||
              node.parentNode.classList.contains("highlight-asterisk")
            ) {
              let nodeLength = node.textContent.length;
              if (currentOffset + nodeLength > startIndex) {
                // The match starts inside a skipped element. Mark it failed to avoid negative offset.
                matchFailed = true;
                return true;
              }
              currentOffset += nodeLength;
              return false;
            }
            let nodeLength = node.textContent.length;
            if (currentOffset + nodeLength > startIndex) {
              let offsetInNode = startIndex - currentOffset;
              if (
                offsetInNode < 0 ||
                offsetInNode + word.length > nodeLength ||
                node.textContent.substring(offsetInNode, offsetInNode + word.length) !== word
              ) {
                // Ensure the offset is valid and the substring matches the expected word.
                matchFailed = true;
                return true;
              }
              range.setStart(node, offsetInNode);
              range.setEnd(node, offsetInNode + word.length);
              return true;
            }
            currentOffset += nodeLength;
          } else if (node.nodeType === Node.ELEMENT_NODE) {
            for (let i = 0; i < node.childNodes.length; i++) {
              if (traverseNodes(node.childNodes[i])) return true;
            }
          }
          return false;
        }

        if (traverseNodes(currentNode) && !matchFailed) {
          let span = window.parent.document.createElement("span");
          span.className = "highlight-word";
          range.surroundContents(span);
          text_content = span.textContent;
            let asterisk = window.parent.document.createElement("span");
            asterisk.className = "highlight-asterisk";
            asterisk.style.cursor = "pointer";
            asterisk.style.position = "relative";

            asterisk.style.width = "20px !important";
            asterisk.style.height = "20px !important";
            asterisk.style.objectFit = "contain";

            var img =
              Math.random() < 0.5
                ? "https://static-rtb2.reachableads.com/storage/dR/cg/oe/dRcgoe.gif"
                : "https://static-rtb2.reachableads.com/storage/ID/cx/bv/IDcxbv.gif";
            asterisk.innerHTML = `
          <img src='${img}' class="ad_img" style="position:absolute; top:0%; right:0; width:100%; height:100%; object-fit:contain; cursor:pointer;" alt=''>
          `;

         let chars = [
           ...new Intl.Segmenter("bn", {
             granularity: "grapheme",
           }).segment(text_content),
         ].map((s) => s.segment);

         span.innerHTML = "";

         chars.forEach((letter, index) => {
           span.innerHTML += letter;

           if (index === 0) {
             span.appendChild(asterisk);
           }
         });
    

        }
        startIndex += word.length;
        paragraphText = document.body.textContent;
      }
    });

    // 3. Close text popup logic
    let closetext = window.parent.document.querySelector(".closetext");
    let textContainer = window.parent.document.querySelector(".text-container");
    let takeoverOverlay = window.parent.document.querySelector(".takeover-overlay");
    let showTextContainer =null;
    if (closetext && textContainer && takeoverOverlay) {
      closetext.addEventListener("click", (e) => {
        
        
        
        e.stopPropagation();
   
        gsap.killTweensOf(textContainer);
        gsap.to(textContainer, {
          duration: 0.4,
          opacity: 0,
          scale: 0.7,
          ease: "power2.in",
          onComplete: () => {
            takeoverOverlay.style.display = "none";
        //          document.querySelectorAll(".text-container").forEach((container)=>{
        //   container.removeEventListener("click",click_listner);
        //   container.style.pointerEvents="none !important";
        //   container.style.display="none !important";
        //   document.querySelectorAll(".highlight-asterisk").forEach((asterisk)=>{
        //     asterisk.remove();
        //   })
        //   document.querySelectorAll(".highlight-word").forEach((word)=>{
        //     word.style.pointerEvents="auto !important";
        //   })
        // })
        // click_listner=null;
            
          },
        });
      });
    }

    // 4. Hover interaction
    window.parent.document.querySelectorAll(".highlight-asterisk").forEach((asterisk) => {
     
       showTextContainer = (e) => {
        let image=e.target.querySelector(".ad_img");
        overlay_map = {
          "https://static-rtb2.reachableads.com/storage/dR/cg/oe/dRcgoe.gif":
            "https://static-rtb2.reachableads.com/storage/gk/Cm/UQ/gkCmUQ.png",
          "https://static-rtb2.reachableads.com/storage/ID/cx/bv/IDcxbv.gif":
            "https://static-rtb2.reachableads.com/storage/vw/iC/ba/vwiCba.png",
        };
        textContainer.style.backgroundImage = "url(" + overlay_map[image.src] + ")";
        click_listner=()=>{
          window.open('https:google.com', "_blank");
        }
        textContainer.addEventListener("click",click_listner);
        if (textContainer && takeoverOverlay) {
          // Ignore if the popup is already displayed
          if (takeoverOverlay.style.display === "flex") {
            return;
          }
          gsap.killTweensOf(textContainer);
          gsap.fromTo(
            textContainer,
            {
              opacity: 0,
              scale: 0.7,
            },
            {
              duration: 0.6,
              opacity: 1,
              scale: 1,
              ease: "back.out(1.5)",
              onStart: () => {
                takeoverOverlay.style.display = "flex";
              },
            },
          );
        }
      };

      asterisk.addEventListener("mouseenter", (e) => {
        showTextContainer(e);
      });
    });

    

    // 5. Hide the text container when clicking outside of it
    window.parent.document.addEventListener("click", (event) => {
      if (textContainer && takeoverOverlay && takeoverOverlay.style.display === "flex") {
        let isClickInside = textContainer.contains(event.target);
        let isHighlightClick = event.target.classList.contains("highlight-asterisk") || event.target.classList.contains("highlight-word");

        if (!isClickInside && !isHighlightClick) {
          gsap.killTweensOf(textContainer);
          gsap.to(textContainer, {
            duration: 0.4,
            opacity: 0,
            scale: 0.7,
            ease: "power2.in",
            onComplete: () => {
              takeoverOverlay.style.display = "none";
        //                      document.querySelectorAll(".text-container").forEach((container)=>{
        //   container.removeEventListener("click",click_listner);
        //   container.style.pointerEvents="none !important";
        //   container.style.display="none !important";
        //   document.querySelectorAll(".highlight-asterisk").forEach((asterisk)=>{
        //     asterisk.remove();
        //   })
        //   document.querySelectorAll(".highlight-word").forEach((word)=>{
        //     word.style.pointerEvents="auto !important";
        //   })
        // })
        click_listner=null;
            },
          });
        }
      }
    });
  });
}
