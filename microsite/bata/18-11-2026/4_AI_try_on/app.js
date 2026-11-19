/**
 * Bata Kids Virtual Fit & Style Studio
 * Step-by-Step Mobile-First Controller
 * Multi-Image Parallel Generation, Strict Perspective Preservation & Retry Resilience
 */

const API_URL = "https://nanobanana.reachableads.com/replicateapi?dev=true";
const MODEL_NAME = "google/nano-banana-2.1";

// Application State
let currentStep = 1;
let selectedGender = "boy"; // 'boy' or 'girl'
let measurementUnit = "cm"; // 'cm' or 'inch'
let footMeasurement = 14.9; // default 14.9 cm
let currentCalculatedFit = null;

let userFootDataUrl = null;
let activeShoeId = "shoe_1";
const generatedCache = new Map(); // shoeId -> imageUrl
const generationPromises = new Map(); // shoeId -> in-flight promise
const failedShoeSet = new Set(); // shoeId set that failed
let isViewingOriginal = false; // Compare toggle state

// Camera Stream State
let cameraStream = null;
let currentFacingMode = "environment";

const $ = (id) => document.getElementById(id);

function toast(message, duration = 2800) {
  const el = $("appToast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("visible");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("visible"), duration);
}

// -----------------------------------------------------------------------------
// HOW TO MEASURE MODAL
// -----------------------------------------------------------------------------

function openMeasureModal() {
  const modal = $("measureModal");
  if (modal) modal.classList.add("open");
}

function closeMeasureModal() {
  const modal = $("measureModal");
  if (modal) modal.classList.remove("open");
}

// -----------------------------------------------------------------------------
// STEP NAVIGATION SYSTEM (GSAP TIMELINES)
// -----------------------------------------------------------------------------

const STEP_IDS = ["stepGender", "stepMeasure", "stepPhoto", "stepReveal"];

function goToStep(targetStep) {
  if (targetStep < 1 || targetStep > 4) return;
  if (targetStep === currentStep) return;

  // Validation guards
  if (targetStep >= 3 && !currentCalculatedFit) {
    calculateAndSyncSizing();
  }
  if (targetStep === 4 && !userFootDataUrl) {
    toast("Please snap or upload your child's foot photo first.");
    return;
  }

  const prevStepEl = $(STEP_IDS[currentStep - 1]);
  const nextStepEl = $(STEP_IDS[targetStep - 1]);
  const mainStage = $("mainFlowStage");

  // Toggle wide desktop stage on Step 4
  if (mainStage) {
    mainStage.classList.toggle("wide-stage", targetStep === 4);
  }

  // Update Back Button visibility
  const backBtn = $("navBackBtn");
  if (backBtn) {
    backBtn.classList.toggle("visible", targetStep > 1);
  }

  const isForward = targetStep > currentStep;
  currentStep = targetStep;
  updateSegmentTracker(targetStep);

  // Animate Transition with GSAP
  if (window.gsap && prevStepEl && nextStepEl) {
    gsap.killTweensOf([prevStepEl, nextStepEl]);
    gsap.to(prevStepEl, {
      opacity: 0,
      x: isForward ? -20 : 20,
      duration: 0.18,
      ease: "power2.in",
      onComplete: () => {
        prevStepEl.classList.remove("active");
        prevStepEl.style.display = "none";
        gsap.set(prevStepEl, { x: 0, opacity: 0 });

        nextStepEl.style.display = "flex";
        nextStepEl.classList.add("active");
        gsap.fromTo(
          nextStepEl,
          { opacity: 0, x: isForward ? 20 : -20 },
          { opacity: 1, x: 0, duration: 0.25, ease: "power2.out" }
        );
      },
    });
  } else if (nextStepEl) {
    document.querySelectorAll(".step-view").forEach((v) => {
      v.classList.remove("active");
      v.style.display = "none";
    });
    nextStepEl.style.display = "flex";
    nextStepEl.classList.add("active");
  }

  // Trigger step 4 reveal when entering
  if (targetStep === 4) {
    initStep4Reveal();
  }
}

function handleNavBack() {
  if (currentStep > 1) {
    goToStep(currentStep - 1);
  }
}

function updateSegmentTracker(step) {
  for (let s = 1; s <= 4; s++) {
    const seg = $(`seg${s}`);
    if (!seg) continue;
    seg.classList.toggle("active", s === step);
    seg.classList.toggle("done", s < step);
  }
}

// -----------------------------------------------------------------------------
// STEP 1: GENDER SELECTION (BOYS / GIRLS ONLY)
// -----------------------------------------------------------------------------

function chooseGender(gender) {
  selectedGender = gender;
  document.querySelectorAll(".gender-option").forEach((card) => {
    card.classList.toggle("selected", card.dataset.gender === gender);
  });

  // Smooth micro-advance with subtle feedback
  setTimeout(() => {
    goToStep(2);
  }, 260);
}

// -----------------------------------------------------------------------------
// STEP 2: MEASURE FOOT SIZE
// -----------------------------------------------------------------------------

function switchUnit(unit) {
  if (measurementUnit === unit) return;
  measurementUnit = unit;

  $("btnCm").classList.toggle("active", unit === "cm");
  $("btnInch").classList.toggle("active", unit === "inch");

  const slider = $("measureSlider");
  const extremes = $("sliderExtremes");
  const unitTag = $("displayUnitTag");

  if (unit === "cm") {
    unitTag.textContent = "cm";
    slider.min = "10.0";
    slider.max = "24.5";
    slider.step = "0.1";
    footMeasurement = Math.round(footMeasurement * 2.54 * 10) / 10;
    extremes.innerHTML = "<span>10.0 cm</span><span>14.9 cm</span><span>18.3 cm</span><span>24.5 cm</span>";
  } else {
    unitTag.textContent = "in";
    slider.min = "4.0";
    slider.max = "9.8";
    slider.step = "0.05";
    footMeasurement = Math.round((footMeasurement / 2.54) * 100) / 100;
    extremes.innerHTML = "<span>4.0 in</span><span>5.86 in</span><span>7.2 in</span><span>9.8 in</span>";
  }

  slider.value = footMeasurement;
  calculateAndSyncSizing();
}

function onMeasureSlider(val) {
  footMeasurement = parseFloat(val);
  calculateAndSyncSizing();
}

function setPreset(cmVal, inchVal) {
  footMeasurement = measurementUnit === "cm" ? cmVal : inchVal;
  $("measureSlider").value = footMeasurement;
  calculateAndSyncSizing();
}

function calculateAndSyncSizing() {
  currentCalculatedFit = calculateBataSize(footMeasurement, measurementUnit);
  if (!currentCalculatedFit) return;

  // Step 2 Display
  $("displayLengthNum").textContent = footMeasurement.toFixed(measurementUnit === "cm" ? 1 : 2);
  $("pillBataSize").textContent = `BATA ${currentCalculatedFit.bataSize}`;
  $("pillConversions").textContent = `EU ${currentCalculatedFit.europe} / UK ${currentCalculatedFit.uk}`;

  // Step 4 Reveal Sync
  $("revealBataHeroSize").textContent = currentCalculatedFit.bataSize;
  $("revealEuChip").textContent = `Europe ${currentCalculatedFit.europe}`;
  $("revealUkChip").textContent = `UK ${currentCalculatedFit.uk}`;
  $("revealAgeChip").textContent = currentCalculatedFit.age;
  $("btnCtaBataSize").textContent = currentCalculatedFit.bataSize;

  $("revealFootMeasurement").textContent = `${currentCalculatedFit.footCm} cm`;
  $("revealInsoleMeasurement").textContent = `${currentCalculatedFit.insoleCm} cm`;
  $("revealGrowthRoomVal").textContent = `+${currentCalculatedFit.wiggleRoomCm} cm`;

  // Compute Insole Gauge Bars
  const totalInsole = currentCalculatedFit.insoleCm;
  const footPct = Math.min(94, Math.max(50, Math.round((currentCalculatedFit.footCm / totalInsole) * 100)));
  const roomPct = 100 - footPct;
  $("revealFootBar").style.width = `${footPct}%`;
  $("revealRoomBar").style.left = `${footPct}%`;
  $("revealRoomBar").style.width = `${roomPct}%`;
}

// -----------------------------------------------------------------------------
// STEP 3: PHOTO CAPTURE & GALLERY UPLOAD
// -----------------------------------------------------------------------------

function triggerFilePicker() {
  $("photoFileInput").click();
}

async function onFileChosen(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    toast("Please select an image file (JPG or PNG).");
    return;
  }

  try {
    const dataUrl = await resizeImageFile(file, 1024);
    applyFootPhoto(dataUrl);
    toast("Both feet photo ready!");
  } catch (err) {
    console.error(err);
    toast("Could not read image. Please try another.");
  }
}

function resizeImageFile(file, maxDimension = 1024) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("File read error"));
    reader.onload = (e) => {
      const img = new Image();
      img.onerror = () => reject(new Error("Image decode error"));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.88));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function applyFootPhoto(dataUrl) {
  userFootDataUrl = dataUrl;
  $("photoThumbImg").src = dataUrl;
  $("photoPreviewCard").classList.add("show");
  $("photoMethodsStack").style.display = "none";
  $("photoTipsCallout").style.display = "none";
}

function retakeFootPhoto() {
  userFootDataUrl = null;
  $("photoPreviewCard").classList.remove("show");
  $("photoMethodsStack").style.display = "flex";
  $("photoTipsCallout").style.display = "flex";
  $("photoFileInput").value = "";
}

// Camera Viewfinder Modal with Dual-Feet Guide
async function startCameraView() {
  if (!navigator.mediaDevices?.getUserMedia) {
    toast("Camera is not available. Please upload a photo from your gallery.");
    return;
  }

  const modal = $("cameraModal");
  modal.classList.add("active");

  try {
    haltCameraStream();
    cameraStream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: {
        facingMode: { ideal: currentFacingMode },
        width: { ideal: 1280 },
        height: { ideal: 720 },
      },
    });
    const video = $("cameraLiveFeed");
    video.srcObject = cameraStream;
    await video.play();
  } catch (err) {
    console.error(err);
    closeCameraView();
    toast("Camera permission was denied. You can upload a photo instead.");
  }
}

function closeCameraView() {
  haltCameraStream();
  $("cameraModal").classList.remove("active");
}

function haltCameraStream() {
  if (cameraStream) {
    cameraStream.getTracks().forEach((t) => t.stop());
    cameraStream = null;
  }
}

async function flipCameraLens() {
  currentFacingMode = currentFacingMode === "environment" ? "user" : "environment";
  await startCameraView();
}

async function executeSnapPhoto() {
  const video = $("cameraLiveFeed");
  if (!video.videoWidth || !video.videoHeight) return;

  const canvas = $("cameraSnapCanvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  const dataUrl = canvas.toDataURL("image/jpeg", 0.88);
  closeCameraView();
  applyFootPhoto(dataUrl);
  toast("Both feet captured!");
}

// -----------------------------------------------------------------------------
// STEP 4: SINGLE-FOCUSED AI GENERATION & ON-DEMAND EXTENSION ENGINE
// -----------------------------------------------------------------------------

const shoeBase64Cache = new Map(); // shoeKey -> dataUrl

function getFilteredCatalog() {
  if (typeof BATA_SHOE_CATALOG === "undefined" || !Array.isArray(BATA_SHOE_CATALOG)) {
    console.error("BATA_SHOE_CATALOG is not defined or not an array!");
    return [];
  }

  const isGirl = String(selectedGender || "").toLowerCase().includes("girl");
  const filtered = BATA_SHOE_CATALOG.filter((s) => {
    if (!s) return false;
    const g = String(s.gender || "").toLowerCase();
    return isGirl ? (g.includes("girl") || g.includes("female")) : (g.includes("boy") || g.includes("male"));
  });

  // Resilient fallback: never return an empty catalog
  if (filtered.length === 0) {
    console.warn("Filtered catalog was empty for gender:", selectedGender, "using full catalog.");
    return BATA_SHOE_CATALOG;
  }

  return filtered;
}

function initStep4Reveal() {
  isViewingOriginal = false;

  const catalog = getFilteredCatalog();
  if (!catalog || catalog.length === 0) {
    console.error("No shoes found in catalog!");
    return;
  }

  // Set default flagship shoe if current activeShoeId not in filtered catalog
  const exists = catalog.some((s) => (s.key || s.id) === activeShoeId);
  if (!exists) {
    const isGirl = String(selectedGender || "").toLowerCase().includes("girl");
    activeShoeId = isGirl ? "sanjana" : "blite";
  }

  const activeShoe = catalog.find((s) => (s.key || s.id) === activeShoeId) || catalog[0];
  activeShoeId = activeShoe.key || activeShoe.id;

  // Update header and stage titles
  const isGirl = String(selectedGender || "").toLowerCase().includes("girl");
  const sectionTitle = $("catalogSectionTitle");
  const countSubheading = $("catalogCountSubheading");
  if (sectionTitle) {
    sectionTitle.textContent = isGirl ? "Explore Girls Collection" : "Explore Boys Collection";
  }
  if (countSubheading) {
    countSubheading.textContent = `${catalog.length} Authentic Styles`;
  }

  updateActiveShoeStageDetails(activeShoe);
  renderShoeCards();

  const canvasImg = $("tryonCanvasImage");
  const loader = $("stageShimmerLoader");
  const errorOverlay = $("stageErrorOverlay");

  // If active shoe is already generated, display generated result
  if (generatedCache.has(activeShoeId)) {
    if (loader) loader.classList.remove("active");
    if (errorOverlay) errorOverlay.style.display = "none";
    if (canvasImg) {
      canvasImg.src = generatedCache.get(activeShoeId);
      canvasImg.classList.add("rendered");
    }
  } else {
    // Show child's original feet immediately on the canvas as base layer (never a black void!)
    if (canvasImg && userFootDataUrl) {
      canvasImg.src = userFootDataUrl;
      canvasImg.classList.add("rendered");
    }
    // Show active animated walking loader
    if (loader) {
      loader.classList.add("active");
      const headline = $("shimmerHeadline");
      const subtext = $("shimmerSubtext");
      if (headline) headline.textContent = `Fitting ${activeShoe.name}...`;
      if (subtext) subtext.textContent = `Locking perspective & rendering clean white socks...`;
    }
    if (errorOverlay) errorOverlay.style.display = "none";

    // Trigger single focused AI generation for this active flagship shoe
    runSingleShoeGeneration(activeShoe);
  }
}

function updateActiveShoeStageDetails(shoe) {
  if (!shoe) return;
  const nameTag = $("stageShoeNameTag");
  const title = $("activeShoeTitle");
  const cat = $("activeShoeCategoryTag");
  const price = $("activeShoePriceTag");
  const buyBtn = $("activeShoeBuyBtn");

  if (nameTag) nameTag.textContent = shoe.name;
  if (title) title.textContent = shoe.name;
  if (cat) cat.textContent = shoe.category || "School Shoe";
  if (price) price.textContent = shoe.formatted_price || `Tk ${shoe.price}.00`;
  if (buyBtn && shoe.url) {
    buyBtn.href = shoe.url;
  }
}

function renderShoeCards() {
  const list = $("shoeCardsList");
  if (!list) return;
  list.innerHTML = "";

  const catalog = getFilteredCatalog();

  catalog.forEach((shoe) => {
    const isActive = shoe.key === activeShoeId;
    const isReady = generatedCache.has(shoe.key);
    const isBusy = generationPromises.has(shoe.key);
    const isFailed = failedShoeSet.has(shoe.key);

    const card = document.createElement("div");
    card.className = `catalog-shoe-card ${isActive ? "active" : ""}`;
    card.id = `card_${shoe.key}`;

    let actionBtnHtml = "";
    if (isActive && isBusy) {
      actionBtnHtml = `<button class="btn-card-action busy" disabled><span class="spinner-sm"></span> Fitting...</button>`;
    } else if (isActive && isReady) {
      actionBtnHtml = `<span class="badge-wearing-now"><span class="pulse-dot"></span> Active Fit</span>`;
    } else if (isReady) {
      actionBtnHtml = `<button type="button" class="btn-card-action view-ready" onclick="switchActiveShoe('${shoe.key}')">View Fit ✓</button>`;
    } else if (isBusy) {
      actionBtnHtml = `<button class="btn-card-action busy" disabled><span class="spinner-sm"></span> Fitting...</button>`;
    } else if (isFailed) {
      actionBtnHtml = `<button type="button" class="btn-card-action error" onclick="tryOnShoe('${shoe.key}')">⚠️ Retry Fit</button>`;
    } else {
      actionBtnHtml = `
        <button type="button" class="btn-card-action tryon" onclick="tryOnShoe('${shoe.key}')">
          <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
          <span>Try On with AI</span>
        </button>
      `;
    }

    card.innerHTML = `
      <div class="card-thumb-wrap" onclick="switchActiveShoe('${shoe.key}')" style="cursor:pointer;">
        <img src="${shoe.primary_image}" alt="${shoe.name}" class="card-shoe-thumb" />
      </div>
      <div class="card-body">
        <div class="card-category-row">
          <span class="card-category-pill">${shoe.category}</span>
          <span class="card-price">${shoe.formatted_price}</span>
        </div>
        <h4 class="card-title" onclick="switchActiveShoe('${shoe.key}')" style="cursor:pointer;" title="${shoe.name}">${shoe.name}</h4>
        <div class="card-actions-row">
          ${actionBtnHtml}
          <a href="${shoe.url}" target="_blank" rel="noopener" class="card-store-link" title="Open on Bata Bangladesh">
            <span>Bata BD</span>
            <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>
          </a>
        </div>
      </div>
    `;

    list.appendChild(card);
  });
}

/**
 * Triggers on-demand AI Try-On for a specific shoe.
 */
function tryOnShoe(shoeKey) {
  const catalog = getFilteredCatalog();
  const shoe = catalog.find((s) => s.key === shoeKey);
  if (!shoe) return;

  activeShoeId = shoeKey;
  updateActiveShoeStageDetails(shoe);
  renderShoeCards();

  if (generatedCache.has(shoeKey)) {
    switchActiveShoe(shoeKey);
  } else {
    runSingleShoeGeneration(shoe);
  }
}

/**
 * Switches the hero stage to an already generated shoe or prompts fitting.
 */
async function switchActiveShoe(shoeKey) {
  const catalog = getFilteredCatalog();
  const shoe = catalog.find((s) => s.key === shoeKey);
  if (!shoe) return;

  activeShoeId = shoeKey;
  updateActiveShoeStageDetails(shoe);
  renderShoeCards();

  const canvasImg = $("tryonCanvasImage");
  const loader = $("stageShimmerLoader");
  const errorOverlay = $("stageErrorOverlay");

  isViewingOriginal = false;
  updateCompareButtonUI();

  // 1. If already generated: 0ms instant display!
  if (generatedCache.has(shoeKey)) {
    loader.classList.remove("active");
    if (errorOverlay) errorOverlay.style.display = "none";
    canvasImg.src = generatedCache.get(shoeKey);
    canvasImg.classList.add("rendered");
    return;
  }

  // 2. If previously failed: show retry overlay
  if (failedShoeSet.has(shoeKey)) {
    loader.classList.remove("active");
    showStageErrorOverlay(shoe);
    return;
  }

  // 3. If in-flight, show loader and wait for completion
  if (generationPromises.has(shoeKey)) {
    $("shimmerHeadline").textContent = `Fitting ${shoe.name}...`;
    $("shimmerSubtext").textContent = `Locking perspective & rendering clean white socks...`;
    loader.classList.add("active");
    if (errorOverlay) errorOverlay.style.display = "none";
    canvasImg.classList.remove("rendered");

    try {
      const url = await generationPromises.get(shoeKey);
      if (activeShoeId === shoeKey) {
        canvasImg.onload = () => {
          loader.classList.remove("active");
          canvasImg.classList.add("rendered");
        };
        canvasImg.src = url;
      }
    } catch (_) {}
  } else {
    // Not yet generated: run single generation now!
    runSingleShoeGeneration(shoe);
  }
}

function showStageErrorOverlay(shoe) {
  const overlay = $("stageErrorOverlay");
  if (!overlay) return;
  $("stageErrorTitle").textContent = `Could not fit ${shoe.name}`;
  overlay.style.display = "flex";
}

function retryCurrentActiveShoe() {
  const catalog = getFilteredCatalog();
  const shoe = catalog.find((s) => s.key === activeShoeId);
  if (!shoe) return;

  failedShoeSet.delete(activeShoeId);
  generatedCache.delete(activeShoeId);

  const errorOverlay = $("stageErrorOverlay");
  if (errorOverlay) errorOverlay.style.display = "none";

  toast(`Retrying ${shoe.name}...`);
  runSingleShoeGeneration(shoe);
}

// -----------------------------------------------------------------------------
// COMPARE ORIGINAL TOGGLE
// -----------------------------------------------------------------------------

function toggleCompareOriginal() {
  if (!userFootDataUrl) return;
  const canvasImg = $("tryonCanvasImage");

  isViewingOriginal = !isViewingOriginal;
  updateCompareButtonUI();

  if (isViewingOriginal) {
    canvasImg.src = userFootDataUrl;
    toast("Showing your child's original feet");
  } else {
    const activeUrl = generatedCache.get(activeShoeId);
    if (activeUrl) {
      canvasImg.src = activeUrl;
      toast("Showing with Bata shoes");
    }
  }
}

function updateCompareButtonUI() {
  const btn = $("compareToggleBtn");
  const text = $("compareToggleText");
  if (!btn || !text) return;

  if (isViewingOriginal) {
    btn.style.background = "var(--bata-red)";
    btn.style.color = "var(--white)";
    text.textContent = "View with Shoes";
  } else {
    btn.style.background = "rgba(255, 255, 255, 0.9)";
    btn.style.color = "var(--slate-900)";
    text.textContent = "View Original Feet";
  }
}

// -----------------------------------------------------------------------------
// SINGLE-FOCUSED GENERATION ENGINE (0 CONCURRENCY ISSUES, DIRECT CDN URLS)
// -----------------------------------------------------------------------------

async function getShoeRefInput(shoe) {
  // Prefer direct Shopify CDN URL for zero upload latency
  if (shoe.image_urls && shoe.image_urls.length > 0) {
    return shoe.image_urls[0];
  }
  return getShoeDataUrl(shoe);
}

async function getShoeDataUrl(shoe) {
  if (shoeBase64Cache.has(shoe.key)) {
    return shoeBase64Cache.get(shoe.key);
  }

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);
        const dataUrl = canvas.toDataURL("image/png");
        shoeBase64Cache.set(shoe.key, dataUrl);
        resolve(dataUrl);
      } catch (err) {
        loadLocalImageAsDataUrl(shoe.primary_image).then(resolve).catch(reject);
      }
    };
    img.onerror = () => {
      loadLocalImageAsDataUrl(shoe.primary_image).then(resolve).catch(reject);
    };
    img.src = shoe.primary_image;
  });
}

async function loadLocalImageAsDataUrl(src) {
  const res = await fetch(src);
  if (!res.ok) throw new Error(`Could not load shoe file: ${src}`);
  const blob = await res.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function parseApiOutput(data) {
  if (!data) return null;
  let out = data.output ?? data.result ?? data.image ?? data.url;
  if (Array.isArray(out)) out = out[0];
  if (typeof out === "string") return out;
  if (out && typeof out === "object") {
    return out.url || out.image || out.output || null;
  }
  return null;
}

/**
 * Builds strict in-place preservation prompt.
 * Locks camera angle, height, perspective, room floor, and foot position identical to IMAGE 1.
 */
function buildStrictTryOnPrompt(shoe) {
  return [
    `TASK: Photorealistic in-place footwear edit on IMAGE 1.`,
    `STRICT PRESERVATION RULES:`,
    `- The generated image MUST retain the exact same camera angle, perspective, lens, and framing as IMAGE 1.`,
    `- Do NOT rotate, crop, zoom, tilt, or alter the camera position.`,
    `- Maintain the exact floor surface, ambient lighting, child's legs, ankles, skin tone, and foot placement from IMAGE 1.`,
    `STYLING & FOOTWEAR REQUIREMENTS:`,
    `1. Clean White Crew Socks: The child's feet are wearing clean, comfortable, stylish white cotton crew socks pulled neatly up around the ankles.`,
    `2. Exact Bata Shoes: Place the official Bata ${shoe.name} (${shoe.category}) from IMAGE 2 securely and realistically onto both feet.`,
    `- Match the exact straps, sole pattern, stitching, colors, and materials of IMAGE 2.`,
    `- Render realistic contact ground shadows under the soles matching the existing room lighting.`,
    `- Zero anatomical distortion, zero extra toes, seamless in-place footwear transformation.`,
  ].join("\n");
}

async function callReplicateWithRetry(prompt, shoeRef, maxAttempts = 2) {
  let lastErr = null;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          modelName: MODEL_NAME,
          input: {
            prompt,
            image_input: [userFootDataUrl, shoeRef],
            aspect_ratio: "1:1",
            resolution: "1K",
            output_format: "jpg",
          },
        }),
        signal: AbortSignal.timeout(120000),
      });

      const raw = await res.text();
      let data = null;
      try { data = JSON.parse(raw); } catch (_) {}

      if (!res.ok) {
        const errDetail = data?.details || data?.error || `Server HTTP ${res.status}`;
        console.warn(`[Replicate attempt ${attempt}] Status ${res.status}:`, errDetail);
        if (attempt < maxAttempts) {
          toast("Engine busy, retrying fitting shortly...", 2500);
          await new Promise((r) => setTimeout(r, 3500));
          continue;
        }
        throw new Error(errDetail);
      }

      return data;
    } catch (err) {
      lastErr = err;
      if (attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, 3000));
      }
    }
  }
  throw lastErr || new Error("Failed after retries");
}

function runSingleShoeGeneration(shoe) {
  failedShoeSet.delete(shoe.key);

  if (activeShoeId === shoe.key) {
    $("stageShimmerLoader").classList.add("active");
    $("stageErrorOverlay").style.display = "none";
    $("shimmerHeadline").textContent = `Fitting ${shoe.name}...`;
    $("shimmerSubtext").textContent = `Locking perspective & rendering clean white socks...`;
  }

  let resolvePromise, rejectPromise;
  const promise = new Promise((resolve, reject) => {
    resolvePromise = resolve;
    rejectPromise = reject;
  });
  generationPromises.set(shoe.key, promise);
  renderShoeCards();

  (async () => {
    try {
      const shoeRef = await getShoeRefInput(shoe);
      const prompt = buildStrictTryOnPrompt(shoe);
      const data = await callReplicateWithRetry(prompt, shoeRef);

      const imageUrl = parseApiOutput(data);
      if (!imageUrl) {
        throw new Error("No output image returned by model.");
      }

      // Cache result
      generatedCache.set(shoe.key, imageUrl);

      // If user is currently looking at this shoe, show it immediately!
      if (activeShoeId === shoe.key && !isViewingOriginal) {
        const canvasImg = $("tryonCanvasImage");
        const loader = $("stageShimmerLoader");
        canvasImg.onload = () => {
          loader.classList.remove("active");
          canvasImg.classList.add("rendered");
        };
        canvasImg.src = imageUrl;
      }

      resolvePromise(imageUrl);
      return imageUrl;
    } catch (err) {
      console.error(`Generation error for ${shoe.name}:`, err);
      failedShoeSet.add(shoe.key);

      if (activeShoeId === shoe.key) {
        $("stageShimmerLoader").classList.remove("active");
        showStageErrorOverlay(shoe);
      }
      rejectPromise(err);
    } finally {
      generationPromises.delete(shoe.key);
      renderShoeCards();
    }
  })();

  return promise;
}

// -----------------------------------------------------------------------------
// INITIAL LOAD
// -----------------------------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
  calculateAndSyncSizing();
});
