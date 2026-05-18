# Technical Manual: Newspaper Image Targeting for DSP Wrapper Scripts

This document details the exact **article image targeting and DOM injection code** used across all **8 major Bangladeshi news portals**. 

Because each newspaper operates on a different template engine and CMS, each script uses unique methods—including loops, custom wrapping elements, theme overrides, and browser-level User-Agent sniffing—to overlay our absolute-positioned takeover iframe (`ifrmImageTakeover.html`) perfectly over the news article images.

---

## 1. Core Template Structure
When targeting any newspaper, the DSP wrapper script dynamically loads jQuery (if absent), selects the target element on the parent news page, sets its positioning boundary to `relative`, and overlays the S3-hosted rich-media iframe.

```javascript
// DYNAMIC JQUERY BOOTSTRAP (Ensures script safety)
if (typeof window.jQuery === "undefined") {
  var script = document.createElement("script");
  script.type = "text/javascript";
  script.src = "https://code.jquery.com/jquery-3.6.0.min.js";
  document.getElementsByTagName("head")[0].appendChild(script);
}

function initCustomScript() {
  
  // ==========================================
  // CODE PORTION TO CHANGE: TARGETING & WRAPPING
  // (Replace this placeholder with one of the 8 site-specific chunks below)
  // ==========================================
  var parentBanner = $(".YOUR-IMAGE-CONTAINER-SELECTOR", window.parent.document);
  $(parentBanner).css("position", "relative");
  // ==========================================

  // Inject styles for the close button, logo, and animations
  $(parentBanner).append(`
    <style type="text/css">
      #ReachablebannerBerger {
        position: absolute;
        width: 100%;
        height: 100%;
        bottom: 0;
        right: 0;
        z-index: 2147483646;
      }
      #ReachablebannerBergerBTN {
        cursor: pointer;
        position: absolute;
        bottom: 125px;
        right: 0.5%;
        z-index: 2147483647;
      }
      #reachableLogo {
        position: absolute;
        bottom: 1px;
        right: 1px;
        z-index: 2147483647;
        display: inline-flex;
        align-items: center;
        text-decoration: none;
      }
      #reachableLogo img { width: 15px; height: 15px; }
      #reimg { width: 75px !important; }
      #reachableLogo span { width: 0; transition: 0.2s; display: inline-block; font-size: 10px; visibility: hidden; }
      #reachableLogo:hover span { width: 75px; visibility: visible; }
      @keyframes goAway {
        0% { bottom: 0; }
        100% { bottom: -100%; }
      }
      @media screen and (max-width: 768px) {
        #ReachablebannerBergerBTN { width: 20px; bottom: 21%; }
      }
    </style>
  `);

  $(document).ready(function () {
    // Inject the main ad creative iframe (transparency is key for dark themes)
    setTimeout(function () {
      $(parentBanner).append(`
        <iframe src="https://YOUR-S3-BUCKET-URL/ifrmImageTakeover.html" id='ReachablebannerBerger' style="display:block; border: none; overflow: hidden; position:absolute" allowtransparency="true"></iframe>
      `);
    }, 500);

    // Inject close button after 8.5 seconds
    setTimeout(() => {
      $(parentBanner).append(`
        <span id="ReachablebannerBergerBTN">
          <img src="//static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="25">
        </span>
      `);

      $("#ReachablebannerBergerBTN", window.parent.document).bind("click", function () {
        $("#ReachablebannerBergerBTN", window.parent.document).remove();
        $("#ReachablebannerBerger", window.parent.document).css({ animation: "goAway 0.5s forwards" });
        setTimeout(() => {
          $("#ReachablebannerBerger", window.parent.document).remove();
          $("#reachableLogo", window.parent.document).remove();
        }, 500);
      });
    }, 8500);

    // Inject Reachable branding logo
    $(parentBanner).append(`
      <a href="https://reachableads.com/" id="reachableLogo" target="_blank" rel="noopener noreferrer">
        <img src="https://static-rtb2.reachableads.com/storage/jR/RI/Ag/jRRIAg.png" alt="Reachable Logo" />
        <span><img id="reimg" src="https://static-rtb2.reachableads.com/storage/bF/sg/Rt/bFsgRt.png" /></span>
      </a>
    `);
  });
}

initCustomScript();
```

---

## 2. In-Depth Site Targeting & Code Breakdown (All 8 Sites)

### 1️⃣ Kaler Kantho (`kalerkantho.js`)
*   **Exact Targeting and Wrapping Code**:
    ```javascript
    var parentBody = $("body", window.parent.document);
    
    // Select all original article images, parents, and captions
    var cutbanner = $(".col-12.border-lg-end > div > .mb-4 > img", window.parent.document);
    var parentBanner = $(".col-12.border-lg-end > div > .mb-4", window.parent.document);
    var banner = $(".col-12.border-lg-end > div > .mb-4 > figcaption", window.parent.document);

    if (window.ReachableBanner) {
      return;
    }
    window.ReachableBanner = true;

    // Inject styles only once to the parent head (Uses classes since there are multiple ads)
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
            align-items: center;
          }
          .reachableLogoBerger img { width: 15px; height: 15px; }
          .reimg { width: 75px !important; }
          .reachableLogoBerger span { width: 0; transition: 0.2s; display: inline-block; font-size: 10px; visibility: hidden; }
          .reachableLogoBerger:hover span { width: 75px; visibility: visible; }
          @keyframes goAway { 0% { bottom: 0; } 100% { bottom: -100%; } }
          @media screen and (max-width: 768px) {
            .ReachablebannerBerger { right: 0%; bottom: 0%; }
            .ReachablebannerBergerBTN { width: 20px; position: absolute; bottom: 21%; border-radius: 10px; }
          }
        </style>
      `);
    }

    // Loop through every article image instance found on the page
    for (let i = 0; i < banner.length; i++) {
      const uniqueId = `reachable-${i}`;

      // Create a relative container for this specific image instance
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

      // Insert our new container right before the text caption element
      container.insertBefore($(banner[i]));

      // Move the corresponding original image and our iframe inside this relative container
      $(cutbanner[i]).appendTo(container);
      $(ifrm).appendTo(container);
      const currentContainer = container;

      // Append Reachable Branding Logo with unique ID
      $(container).append(`
        <a href="https://reachableads.com/" class="reachableLogoBerger" id="reachableLogoBerger-${uniqueId}" target="_blank" rel="noopener noreferrer">
          <img src="https://static-rtb2.reachableads.com/storage/jR/RI/Ag/jRRIAg.png" alt="Reachable logo" />
          <span><img class="reimg" src="https://static-rtb2.reachableads.com/storage/bF/sg/Rt/bFsgRt.png" /></span>
        </a>
      `);

      // Inject unique close button after 8.5 seconds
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
          iframe.css({ animation: "goAway 0.5s forwards" });
          setTimeout(() => {
            iframe.remove();
            $(`#reachableLogoBerger-${uniqueId}`).remove();
          }, 500);
        });
      }, 8500);
    }
    ```
*   **Why it was written this way**:
    *   **The Loop**: Kaler Kantho layouts can render multiple articles or matching image elements on a single page view. To handle multiple ads simultaneously without overlapping conflicts, the script uses a `for` loop to process each image and caption (`figcaption`) index.
    *   **Global Stylesheet & Class Rules**: Normal DSP wrapper scripts inject unique ID rules (`#ReachablebannerBerger`). Because Kaler Kantho loops through multiple elements, multiple elements with the same ID would clash. The script injects a single global stylesheet using **classes** (`.ReachablebannerBerger`) into the document `<head>` and maps them using unique programmatic attributes (`id="ReachablebannerBerger-${uniqueId}"`).
    *   **Caption Protection**: Simply overlaying the parent banner container (`.mb-4`) would cover and hide the article caption (`figcaption`). To solve this, the script creates a dynamic wrapper `.banner-container`, inserts it *before* the caption, and moves the actual article image (`<img>`) inside it. This isolates the takeover strictly to the image, keeping the caption perfectly visible below.

---

### 2️⃣ BanglaNews24 (`banglanews24.js`)
*   **Exact Targeting and Wrapping Code**:
    ```javascript
    var parentBody = $("body", window.parent.document);
    
    // Select the zoom container inside the article figure
    var parentBanner = $(".figure > .zoom-container", window.parent.document);

    if (window.ReachableBanner) {
      return;
    }
    window.ReachableBanner = true;

    // Force relative positioning so the absolute elements don't escape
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
          align-items: center;
        }
        #reachableLogo img { width: 15px; height: 15px; }
        #reimg { width: 75px !important; }
        #reachableLogo span { width: 0; transition: 0.2s; display: inline-block; font-size: 10px; visibility: hidden; }
        #reachableLogo:hover span { width: 75px; visibility: visible; }
        @keyframes goAway { 0% { bottom: 0; } 100% { bottom: -100%; } }
        @media screen and (max-width: 768px) {
          #ReachablebannerBerger { right: 0%; bottom: 0%; }
          #ReachablebannerBergerBTN { cursor: pointer; width: 20px; position: absolute; bottom: 21%; border-radius: 10px; }
        }
      </style>
    `);

    $(document).ready(function () {
      // Inject Iframe
      setTimeout(function () {
        $(parentBanner).append(`
          <iframe src="https://reachableads-av.s3.ap-southeast-1.amazonaws.com/creatives/berger/ifrmImageTakeover.html" id='ReachablebannerBerger' style="display:block; border: none; overflow: hidden; position:absolute"></iframe>
        `);
      }, 500);

      // Inject Close Button (8.5 seconds delay)
      setTimeout(() => {
        $(parentBanner).append(`
          <span id="ReachablebannerBergerBTN">
            <img src="//static-rtb2.reachableads.com/storage/RE/bZ/Pb/REbZPb.png" width="25" height="auto" alt>
          </span>
        `);

        $("#ReachablebannerBergerBTN", window.parent.document).bind("click", function () {
          $("#ReachablebannerBergerBTN", window.parent.document).remove();
          $("#ReachablebannerBerger", window.parent.document).css({ animation: "goAway 0.5s forwards" });
          setTimeout(() => {
            $("#ReachablebannerBerger", window.parent.document).remove();
            $("#reachableLogo", window.parent.document).remove();
          }, 500);
        });
      }, 8500);

      // Inject Branding Logo
      $(parentBanner).append(`
        <a href="https://reachableads.com/" id="reachableLogo" target="_blank" rel="noopener noreferrer">
          <img src="https://static-rtb2.reachableads.com/storage/jR/RI/Ag/jRRIAg.png" alt="Reachable logo" />
          <span><img id="reimg" src="https://static-rtb2.reachableads.com/storage/bF/sg/Rt/bFsgRt.png" /></span>
        </a>
      `);
    });
    ```
*   **Why it was written this way**:
    *   **Direct Appending**: Unlike other news sites, BanglaNews24 wraps its main article images inside a highly specific, clean, and styled `.zoom-container` inside a `<figure>` block. This zoom container encloses only the image and has no conflicting caption structures inside it. Thus, no complex loops or wrapper div insertions are necessary; we directly force `position: relative` on this container and append our elements inside it.

---

### 3️⃣ BD Pratidin (`bdpratidin.js`)
*   **Exact Targeting and Wrapping Code**:
    ```javascript
    var parentBody = $("body", window.parent.document);
    
    // Select native ad overlay and article image container
    var cutbanner = $(".card.border-0 > #adf-overlay", window.parent.document);
    var banner = $(".card.border-0 >.mb-4", window.parent.document);
    
    // Dynamically insert a relative container div immediately after the image container
    $("<div>", {
      class: "banner-container",
    }).insertAfter(banner);
    
    var parentBanner = $(".banner-container", window.parent.document);
    
    // Move the overlay elements inside the newly generated wrapper
    cutbanner.appendTo(parentBanner);
    parentBanner.css("position", "relative");

    if (window.ReachableBanner) {
      return;
    }
    window.ReachableBanner = true;

    // ... Injects style, dynamic iframe, logo, and close buttons into parentBanner ...
    ```
*   **Why it was written this way**:
    *   **Layout Collision Resolution**: BD Pratidin houses standard article images inside elements with class `.card.border-0 > .mb-4`. However, it also renders standard overlays and third-party scripts (such as `#adf-overlay`) under the same parent element.
    *   **Dynamic Insertion**: To prevent our absolute takeover script from conflicting or overlapping native ad widgets and breaking visual layouts, the script creates a dedicated `.banner-container` wrapper div, inserts it right *after* the `.mb-4` selector, moves `#adf-overlay` inside to clear float flows, and uses this new wrapper as the reference boundary for the iframe takeover.

---

### 4️⃣ Dhaka Post (`dhakapost.js`)
*   **Exact Targeting and Wrapping Code**:
    ```javascript
    var parentBody = $("body", window.parent.document);
    
    // Select container using double-escaped Tailwind CSS selectors
    var parentBanner = $(".image > .relative.w-full.aspect-\\[16\\/9\\].overflow-hidden", window.parent.document);

    if (window.ReachableBanner) {
      return;
    }
    window.ReachableBanner = true;

    $(parentBanner).css("position", "relative");

    // Inject transparent background style override for the iframe
    $(parentBanner).append(`
      <style type="text/css">
        #ReachablebannerBerger {
          position: absolute;
          width: 100%;
          height: 100%;
          bottom: 0;
          right: 0;
          z-index: 3;
          background: transparent !important;
        }
        /* ... close button & logo styles ... */
      </style>
    `);

    $(document).ready(function () {
      // Inject Iframe with forced transparency parameters and light-scheme overrides
      setTimeout(function () {
        $(parentBanner).append(`
          <iframe src="https://reachableads-av.s3.ap-southeast-1.amazonaws.com/creatives/berger/ifrmImageTakeover.html" id='ReachablebannerBerger' style="display:block; border: none; overflow: hidden; position:absolute; background: transparent !important; color-scheme: only light;" allowtransparency="true"></iframe>
        `);
      }, 500);

      // ... Inject close buttons & logo ...
    });
    ```
*   **Why it was written this way**:
    *   **Tailwind Selector Double-Escaping**: Dhaka Post is built with Tailwind CSS. The main container utilizes responsive utility classes containing brackets and slashes (`aspect-[16/9]`). Slashes and brackets carry semantic structural meaning in CSS/jQuery syntax. The script utilizes double backslashes (`aspect-\\[16\\/9\\]`) to escape these characters, forcing jQuery to interpret them as plain, literal class characters.
    *   **Theme Background Transparency**: Dhaka Post supports dark mode and light mode reading layouts. By default, standard browser iframe loaders inject solid backgrounds (solid white in light mode, solid black in dark mode) behind standard frames, blocking the actual article image from view. To fix this theme bug, the script forces absolute transparency using `allowtransparency="true"`, `background: transparent !important;`, and overrides theme blocks using `color-scheme: only light;` inside the iframe injection element.

---

### 5️⃣ Jamuna TV (`jamunatv.js`)
*   **Exact Targeting and Wrapping Code**:
    ```javascript
    var parentBody = $("body", window.parent.document);
    
    // Target the standard desktop image selector
    var parentBanner = $(".desktopDetailPhoto > .positionRelative", window.parent.document);

    // Perform User-Agent regex check to identify mobile devices
    var isMobile = window.navigator.userAgent.match(
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i,
    );

    // Swap the selector block entirely if mobile matches
    if (isMobile) {
      parentBanner = $(".detailPhoto > .positionRelative", window.parent.document);
    }

    if (window.ReachableBanner) {
      return;
    }
    window.ReachableBanner = true;

    $(parentBanner).css("position", "relative");

    // ... Inject styles, dynamic S3 iframe, logo, and close buttons into parentBanner ...
    ```
*   **Why it was written this way**:
    *   **Disjointed Mobile/Desktop Elements**: Jamuna TV loads separate DOM components based on screen viewport routing: `.desktopDetailPhoto` for desktop browsers, and `.detailPhoto` for mobile devices. Using media queries inside a single iframe stylesheet would fail because the desktop element is not rendered on mobile devices (and vice versa).
    *   **User-Agent Sniffing Selector Swap**: The script sniffs the browser's User Agent string. If it detects a mobile operating system, it programmatically shifts the target `parentBanner` reference to `.detailPhoto > .positionRelative`, guaranteeing that the ad successfully binds to the active DOM element.

---

### 6️⃣ Jugantor (`jugantor.js`)
*   **Exact Targeting and Wrapping Code**:
    ```javascript
    var parentBody = $("body", window.parent.document);
    
    // Target the standard desktop image selector
    var parentBanner = $(".desktopDetailPhoto > .positionRelative", window.parent.document);

    // Perform User-Agent regex check to identify mobile devices
    var isMobile = window.navigator.userAgent.match(
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i,
    );

    // Swap the selector block if mobile matches
    if (isMobile) {
      parentBanner = $(".detailPhoto > .positionRelative", window.parent.document);
    }

    if (window.ReachableBanner) {
      return;
    }
    window.ReachableBanner = true;

    $(parentBanner).css("position", "relative");

    // ... Inject styles, dynamic S3 iframe, logo, and close buttons into parentBanner ...
    ```
*   **Why it was written this way**:
    *   **Identical Code Engine**: Jugantor and Jamuna TV share the exact same template engine and code architecture.
    *   **Universal Selector Matching**: The script implements the identical browser User-Agent detection algorithm to swap the targeting selector from `.desktopDetailPhoto` to `.detailPhoto` when mobile readers visit.

---

### 7️⃣ Somoy TV (`somoytv.js`)
*   **Exact Targeting and Wrapping Code**:
    ```javascript
    var parentBody = $("body", window.parent.document);
    
    // Target the main column image container
    var parentBanner = $(".row > .py-0.col.col-12 > .container-image", window.parent.document);

    if (window.ReachableBanner) {
      return;
    }
    window.ReachableBanner = true;

    $(parentBanner).css("position", "relative");

    // Force strict margin/padding resets on our absolute iframe container
    $(parentBanner).append(`
      <style type="text/css">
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
        /* ... close button & logo styles ... */
      </style>
    `);

    // ... Injects dynamic iframe, branding logo, and close buttons into parentBanner ...
    ```
*   **Why it was written this way**:
    *   **Padding Resets for Grid Cells**: Somoy TV article details render inside a structured grid column where `.container-image` resides. Grid wrapper components carry layout-specific padding and margin resets. If our absolute iframe inherits these layout offsets, the ad alignment shifts, leaking out of the image boundary borders.
    *   **CSS Force Injections**: The script injects highly specific structural CSS rules directly inside the wrapper styling template (`margin: 0 !important; padding: 0 !important;` on `#ReachablebannerBerger`) to strip away grid offsets and keep the takeover ad perfectly flush with the underlying image.

---

### 8️⃣ NTV (`ntv.js`)
*   **Exact Targeting and Wrapping Code**:
    ```javascript
    var parentBody = $("body", window.parent.document);
    
    // Target the picture wrapper element
    var parentBanner = $(".section-media.relative > .lg-gallery > picture", window.parent.document);

    if (window.ReachableBanner) {
      return;
    }
    window.ReachableBanner = true;

    $(parentBanner).css("position", "relative");

    // Force specific margin/position resets on the logo image to override NTV style sheets
    $(parentBanner).append(`
      <style type="text/css">
        #reachableLogo {
          z-index: 4;
          opacity: 1;
          transition: 0.2s;
          position: absolute;
          bottom: 0px;
          min-width: 15px;
          display: inline-flex !important;
          right: 0px;
          text-decoration: none;
          align-items: center;
        }
        #reachableLogo img {
          width: 15px;
          height: 15px;
          margin: 0 !important;
          position: initial !important;
        }
        /* ... close button & standard styles ... */
      </style>
    `);

    // ... Injects dynamic iframe, branding logo, and close buttons into parentBanner ...
    ```
*   **Why it was written this way**:
    *   **Picture Element Style Clashes**: NTV renders responsive media inside an HTML5 `<picture>` element under the media block `.section-media.relative > .lg-gallery`. The portal's global stylesheets force heavy structural resets on images and media tags nested inside picture wrappers.
    *   **Logo Override Protection**: To keep our branding logo (`#reachableLogo`) perfectly aligned inside the responsive `<picture>` container, the script overrides NTV's global image controls by injecting inline `margin: 0 !important; position: initial !important;` styles directly onto `#reachableLogo img`.

---

## 3. Potential Issues & Troubleshooting Playbook

### ⚠️ Dhaka Post Dark/Light Theme Bug
*   **Problem**: In dark mode, the takeover ad renders a solid black panel; in light mode, it renders a solid white panel, completely hiding the article image under the paint sweep.
*   **Mitigation**:
    Always enforce absolute transparency parameters inside your iframe injection JS and your S3 creative HTML:
    1.  **In the script JS**: `<iframe src="..." id='ReachablebannerBerger' style="display:block; border: none; overflow: hidden; position:absolute; background: transparent !important; color-scheme: only light;" allowtransparency="true"></iframe>`
    2.  **In the creative HTML CSS**: `html, body { background: transparent !important; }`

### ⚠️ Tailwind CSS Selector Clashes
*   **Problem**: jQuery selector parser crashes with syntax errors like `unrecognized expression: aspect-[16/9]`.
*   **Mitigation**:
    Double escape all special brackets and slashes with double backslashes in jQuery:
    *   `aspect-[16/9]` $\rightarrow$ `aspect-\\[16\\/9\\]`

### ⚠️ Absolute Iframe Bleed & Offsets
*   **Problem**: The ad iframe renders at the top of the webpage or overlaps sidebar widgets.
*   **Mitigation**:
    The iframe absolute positions itself relative to the closest ancestor that has positioning styled. If none of the parents possess `position: relative`, `position: absolute`, or `position: fixed`, it references the root body tag. Always force relative positioning on the selector element:
    ```javascript
    $(parentBanner).css("position", "relative");
    ```

### ⚠️ Mobile DOM splits
*   **Problem**: The ad takeover loads perfectly on desktop but fails completely or throws script errors on mobile.
*   **Mitigation**:
    Inspect the mobile version of the news site. If the publisher serves distinct elements (e.g., Jamuna TV/Jugantor), implement User-Agent matching in JavaScript to swap target selector references dynamically.
