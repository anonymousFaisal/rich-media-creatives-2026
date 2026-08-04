/**
 * Hemas NIA Digital Skin Sense - AR Tracking Engine
 * Adaptive Dynamic Lerp Engine (Zero Jitter, Zero Drift)
 */

import { FilesetResolver, HandLandmarker } from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.8/vision_bundle.mjs";

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Data & State Initialization
  // ==========================================
  const PROBLEMS = {
    dark_spots: {
      id: 'dark_spots',
      name: 'Dark Spots & Hyperpigmentation',
      productName: 'Anti Darkspot Serum',
      overlaySrc: 'dark_spots_overlay.png',
      thumbSrc: 'serum_1.png',
      color: '#ffb703',
      glow: 'rgba(255, 183, 3, 0.5)',
      initialAlphaPixels: 0,
      currentAlphaPixels: 0,
      clearedPct: 0,
      resolved: false
    },
    acne: {
      id: 'acne',
      name: 'Active Acne & Clogged Pores',
      productName: 'Acne Care Serum',
      overlaySrc: 'acne_overlay.png',
      thumbSrc: 'serum_2.png',
      color: '#10b981',
      glow: 'rgba(16, 185, 129, 0.5)',
      initialAlphaPixels: 0,
      currentAlphaPixels: 0,
      clearedPct: 0,
      resolved: false
    },
    dry: {
      id: 'dry',
      name: 'Dryness & Rough Texture',
      productName: 'Hydrating Serum',
      overlaySrc: 'dry_patch_overlay.png',
      thumbSrc: 'serum_3.png',
      color: '#00e5cc',
      glow: 'rgba(0, 229, 204, 0.5)',
      initialAlphaPixels: 0,
      currentAlphaPixels: 0,
      clearedPct: 0,
      resolved: false
    }
  };

  let activeProblemId = null;
  let isCameraActive = false;
  let isAppStarted = false;

  let handState = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    targetX: window.innerWidth / 2,
    targetY: window.innerHeight / 2,
    prevX: window.innerWidth / 2,
    prevY: window.innerHeight / 2,
    active: false
  };

  let isPointerDown = false;
  let lastVideoTime = -1;

  // Dwell Selection State
  let dwellTargetCardId = null;
  let dwellStartTime = 0;
  const DWELL_DURATION = 1000;

  // MediaPipe Vision Landmarker Instance
  let handLandmarkerInstance = null;

  // DOM Elements
  const startOverlay = document.getElementById('start-overlay');
  const startDesc = document.getElementById('start-desc');
  const loaderSpinner = document.getElementById('loader-spinner');
  const badgeStatusText = document.getElementById('badge-status-text');
  const startButtons = document.getElementById('start-buttons');
  const btnEnableCam = document.getElementById('btn-enable-cam');
  const btnMouseMode = document.getElementById('btn-mouse-mode');

  const guideBanner = document.getElementById('guide-banner');
  const guideCloseBtn = document.getElementById('guide-close-btn');
  const noHandBanner = document.getElementById('no-hand-banner');

  const stageContainer = document.getElementById('stage-container');
  const baseCanvas = document.getElementById('base-canvas');
  const baseCtx = baseCanvas.getContext('2d', { willReadFrequently: true });

  const fingerPointer = document.getElementById('finger-pointer');
  const miniSerumImg = document.getElementById('mini-serum-img');

  const webcamVideo = document.getElementById('webcam-video');
  const statusDot = document.getElementById('status-dot');
  const statusText = document.getElementById('status-text');

  const toastNotice = document.getElementById('toast-notice');
  const toastMsg = document.getElementById('toast-msg');

  const finalModal = document.getElementById('final-modal');
  const buyCtaBtn = document.getElementById('buy-cta-btn');
  const restartBtn = document.getElementById('restart-btn');

  const problemCanvases = {};

  // Initially keep pointer hidden until app starts
  if (fingerPointer) {
    fingerPointer.style.display = 'none';
  }

  if (guideCloseBtn && guideBanner) {
    guideCloseBtn.addEventListener('click', () => {
      guideBanner.style.display = 'none';
    });
  }

  // ==========================================
  // 2. Pre-Warm MediaPipe Vision AI Engine
  // ==========================================
  async function preloadAssets() {
    startDesc.textContent = 'Initializing AI Hand Tracking Engine...';

    try {
      const vision = await FilesetResolver.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.8/wasm");
      
      handLandmarkerInstance = await HandLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
          delegate: "GPU"
        },
        runningMode: "VIDEO",
        numHands: 1
      });
    } catch (e) {
      console.warn('Tasks Vision warm-up notice:', e);
    }

    // Load Base Image onto baseCanvas
    const baseImg = new Image();
    baseImg.src = 'main.png';
    baseImg.onload = () => {
      baseCtx.drawImage(baseImg, 0, 0, 1903, 934);
    };

    // Load 3 Problem Overlay Canvases with willReadFrequently
    const keys = Object.keys(PROBLEMS);
    let loadedCount = 0;

    keys.forEach(id => {
      const pCanvas = document.getElementById(`canvas-${id}`);
      const pCtx = pCanvas.getContext('2d', { willReadFrequently: true });
      problemCanvases[id] = { canvas: pCanvas, ctx: pCtx };

      const img = new Image();
      img.src = PROBLEMS[id].overlaySrc;
      img.onload = () => {
        pCtx.drawImage(img, 0, 0, 1903, 934);

        const imgData = pCtx.getImageData(0, 0, 1903, 934);
        let alphaCount = 0;
        for (let i = 3; i < imgData.data.length; i += 4) {
          if (imgData.data[i] > 20) alphaCount++;
        }
        PROBLEMS[id].initialAlphaPixels = alphaCount;
        PROBLEMS[id].currentAlphaPixels = alphaCount;

        loadedCount++;
        if (loadedCount === keys.length) {
          onAllAssetsLoaded();
        }
      };
    });
  }

  function onAllAssetsLoaded() {
    if (loaderSpinner) loaderSpinner.style.display = 'none';
    if (badgeStatusText) badgeStatusText.textContent = 'Tutorial Video';
    startDesc.textContent = 'Watch how to interact or choose an option to start:';
    startButtons.style.display = 'flex';
  }

  // Screen to 1903x934 canvas coordinate mapper
  function getCanvasCoords(clientX, clientY) {
    const rect = baseCanvas.getBoundingClientRect();
    const x_screen = clientX - rect.left;
    const y_screen = clientY - rect.top;

    const iw = 1903;
    const ih = 934;
    const w = rect.width;
    const h = rect.height;

    const r_layout = w / h;
    const r_internal = iw / ih;

    let scale, offsetX, offsetY;

    if (r_layout > r_internal) {
      scale = w / iw;
      offsetX = 0;
      offsetY = (h - ih * scale) / 2;
    } else {
      scale = h / ih;
      offsetX = (w - iw * scale) / 2;
      offsetY = 0;
    }

    const canvasX = (x_screen - offsetX) / scale;
    const canvasY = (y_screen - offsetY) / scale;

    return { x: canvasX, y: canvasY };
  }

  // ==========================================
  // 3. Selection & Theme Colors
  // ==========================================
  function selectProduct(id) {
    if (PROBLEMS[id].resolved) {
      showToast(`${PROBLEMS[id].name} is already treated! Please select another serum at top right.`);
      return;
    }

    activeProblemId = id;
    const prob = PROBLEMS[id];

    if (miniSerumImg) {
      miniSerumImg.src = prob.thumbSrc;
    }

    // Dismiss attention pulse once selected
    document.querySelectorAll('.product-box').forEach(card => {
      card.classList.remove('pulse-attention');
      card.classList.remove('selected');
    });

    document.documentElement.style.setProperty('--accent-active', prob.color);
    document.documentElement.style.setProperty('--accent-glow', prob.glow);

    const selectedCard = document.getElementById(`card-${id}`);
    if (selectedCard) selectedCard.classList.add('selected');
  }

  Object.keys(PROBLEMS).forEach(id => {
    const card = document.getElementById(`card-${id}`);
    if (card) {
      card.addEventListener('click', () => selectProduct(id));
    }
  });

  function processDwellSelection(cursorX, cursorY) {
    if (!isAppStarted) return;
    const cards = document.querySelectorAll('.product-box');
    let hoveredCardId = null;

    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      if (
        cursorX >= rect.left &&
        cursorX <= rect.right &&
        cursorY >= rect.top &&
        cursorY <= rect.bottom
      ) {
        hoveredCardId = card.dataset.problem;
      }
    });

    if (hoveredCardId && hoveredCardId !== activeProblemId && !PROBLEMS[hoveredCardId].resolved) {
      if (dwellTargetCardId !== hoveredCardId) {
        dwellTargetCardId = hoveredCardId;
        dwellStartTime = Date.now();
      }

      const elapsed = Date.now() - dwellStartTime;
      const progress = Math.min(1, elapsed / DWELL_DURATION);
      
      const ringFill = document.getElementById(`dwell-fill-${hoveredCardId}`);
      if (ringFill) {
        ringFill.style.strokeDashoffset = 290 - progress * 290;
      }

      if (progress >= 1) {
        selectProduct(hoveredCardId);
        resetDwellRings();
        dwellTargetCardId = null;
      }
    } else {
      if (dwellTargetCardId) {
        resetDwellRings();
        dwellTargetCardId = null;
      }
    }
  }

  function resetDwellRings() {
    document.querySelectorAll('.ring-fill').forEach(ring => {
      ring.style.strokeDashoffset = '290';
    });
  }

  // ==========================================
  // 4. SOFT RADIAL GRADIENT ERASING BRUSH
  // ==========================================
  function eraseAtScreenPos(clientX, clientY) {
    if (!isAppStarted || !activeProblemId || PROBLEMS[activeProblemId].resolved) return;

    const coords = getCanvasCoords(clientX, clientY);
    const outerRadius = 90;
    const innerRadius = 25;

    const targetLayer = problemCanvases[activeProblemId];
    if (targetLayer) {
      const ctx = targetLayer.ctx;
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';

      const grad = ctx.createRadialGradient(
        coords.x, coords.y, innerRadius,
        coords.x, coords.y, outerRadius
      );
      grad.addColorStop(0, 'rgba(0, 0, 0, 1)');
      grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.65)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(coords.x, coords.y, outerRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    scheduleProgressCalculation();
  }

  // Mouse Interactivity
  stageContainer.addEventListener('mousedown', (e) => {
    if (!isAppStarted) return;
    isPointerDown = true;
    eraseAtScreenPos(e.clientX, e.clientY);
  });

  window.addEventListener('mousemove', (e) => {
    if (!isAppStarted) return;

    handState.targetX = e.clientX;
    handState.targetY = e.clientY;

    if (isPointerDown) {
      eraseAtScreenPos(e.clientX, e.clientY);
    }
  });

  window.addEventListener('mouseup', () => { isPointerDown = false; });

  stageContainer.addEventListener('touchmove', (e) => {
    if (!isAppStarted) return;
    if (e.touches.length > 0) {
      const touch = e.touches[0];
      eraseAtScreenPos(touch.clientX, touch.clientY);
    }
  }, { passive: true });

  // ==========================================
  // 5. Progress Calculation & Smooth Fade Completion
  // ==========================================
  let calcTimeout = null;

  function scheduleProgressCalculation() {
    if (calcTimeout) return;
    calcTimeout = setTimeout(() => {
      calcTimeout = null;
      calculateProgress();
    }, 250);
  }

  function calculateProgress() {
    if (!isAppStarted || !activeProblemId || PROBLEMS[activeProblemId].resolved) return;

    const p = PROBLEMS[activeProblemId];
    const targetLayer = problemCanvases[activeProblemId];
    if (!targetLayer) return;

    const imgData = targetLayer.ctx.getImageData(0, 0, 1903, 934);
    let currentAlpha = 0;
    for (let i = 3; i < imgData.data.length; i += 4) {
      if (imgData.data[i] > 20) currentAlpha++;
    }

    p.currentAlphaPixels = currentAlpha;
    const erased = p.initialAlphaPixels - currentAlpha;
    const pct = Math.min(100, Math.max(0, Math.round((erased / p.initialAlphaPixels) * 100)));
    
    p.clearedPct = pct;

    const miniFill = document.getElementById(`prog-${activeProblemId}`);
    if (miniFill) miniFill.style.width = `${pct}%`;

    if (pct >= 85) {
      resolveProblem(activeProblemId);
    }
  }

  function resolveProblem(id) {
    const p = PROBLEMS[id];
    if (p.resolved) return;

    p.resolved = true;
    p.clearedPct = 100;

    const targetLayer = problemCanvases[id];
    if (targetLayer) {
      let opacity = 1.0;
      const fadeInterval = setInterval(() => {
        opacity -= 0.1;
        if (opacity <= 0) {
          clearInterval(fadeInterval);
          targetLayer.ctx.clearRect(0, 0, 1903, 934);
          targetLayer.canvas.style.opacity = '1';
        } else {
          targetLayer.canvas.style.opacity = opacity.toFixed(2);
        }
      }, 30);
    }

    const card = document.getElementById(`card-${id}`);
    if (card) {
      card.classList.remove('selected');
      card.classList.add('completed');
    }

    const miniFill = document.getElementById(`prog-${id}`);
    if (miniFill) miniFill.style.width = '100%';

    const remaining = Object.keys(PROBLEMS).find(key => !PROBLEMS[key].resolved);
    if (remaining) {
      const remainingName = PROBLEMS[remaining].productName;
      showToast(`${p.name} Cleared! ✨ Select '${remainingName}' at top right to continue.`);
    } else {
      showToast(`${p.name} Cleared! ✨ All concerns treated!`);
      setTimeout(showFinalModal, 1500);
    }
  }

  // ==========================================
  // 6. Camera Hand Tracking Engine
  // ==========================================
  async function startCameraTracking() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: 'user' }
      });
      webcamVideo.srcObject = stream;
      await webcamVideo.play();

      isCameraActive = true;
      statusDot.classList.add('active');
      statusText.textContent = 'Tracking Active';

      closeStartOverlay();
      showToast('Select a Serum box at top-right & rub over skin to treat!');
    } catch (err) {
      console.error('Camera Access Failed:', err);
      startMouseMode();
      showToast('Camera not available. Switched to Mouse Mode.');
    }
  }

  function processHandTracking() {
    if (!isCameraActive || !handLandmarkerInstance) return;

    if (webcamVideo.currentTime !== lastVideoTime) {
      lastVideoTime = webcamVideo.currentTime;
      const results = handLandmarkerInstance.detectForVideo(webcamVideo, performance.now());

      if (results.landmarks && results.landmarks.length > 0) {
        statusDot.classList.add('active');
        statusText.textContent = 'Finger Tracked';
        if (noHandBanner) noHandBanner.classList.remove('show');

        const lm = results.landmarks[0];
        const targetX = (1 - lm[8].x) * window.innerWidth;
        const targetY = lm[8].y * window.innerHeight;

        const wasActive = handState.active;
        handState.active = true;
        handState.targetX = targetX;
        handState.targetY = targetY;

        if (!wasActive) {
          handState.x = targetX;
          handState.y = targetY;
        }
      } else {
        statusDot.classList.remove('active');
        statusText.textContent = 'Searching Finger...';
        if (noHandBanner) noHandBanner.classList.add('show');
        handState.active = false;
      }
    }
  }

  function startMouseMode() {
    isCameraActive = false;
    if (noHandBanner) noHandBanner.classList.remove('show');
    statusDot.classList.remove('active');
    statusText.textContent = 'Mouse Mode';
    closeStartOverlay();
    showToast('Select a Serum box at top-right & drag mouse over skin to treat!');
  }

  function closeStartOverlay() {
    isAppStarted = true;
    startOverlay.classList.add('fade-out');
    setTimeout(() => {
      startOverlay.style.display = 'none';
      selectProduct('dark_spots');
    }, 500);
  }

  btnEnableCam.addEventListener('click', startCameraTracking);
  btnMouseMode.addEventListener('click', startMouseMode);

  // ==========================================
  // 7. Adaptive Velocity Smoothing Engine (Zero Jitter, Zero Drift)
  // ==========================================
  function updateGameLoop() {
    if (isAppStarted) {
      if (isCameraActive) {
        processHandTracking();
      }

      const dx = handState.targetX - handState.x;
      const dy = handState.targetY - handState.y;
      const dist = Math.hypot(dx, dy);

      let dynamicLerp;
      if (dist < 3) {
        dynamicLerp = 0.08;
      } else if (dist < 15) {
        dynamicLerp = 0.15 + (dist / 15) * 0.45;
      } else {
        dynamicLerp = 0.85;
      }

      handState.prevX = handState.x;
      handState.prevY = handState.y;

      handState.x += dx * dynamicLerp;
      handState.y += dy * dynamicLerp;

      const renderX = handState.x;
      const renderY = handState.y;

      fingerPointer.style.left = `${renderX}px`;
      fingerPointer.style.top = `${renderY}px`;

      if (!isCameraActive) {
        // Mouse Mode: Pointer is ALWAYS visible after app starts
        fingerPointer.style.display = 'block';
        processDwellSelection(renderX, renderY);
      } else {
        // Camera Mode: Show pointer if hand is active
        if (handState.active) {
          fingerPointer.style.display = 'block';
          processDwellSelection(renderX, renderY);
          eraseAtScreenPos(renderX, renderY);
        } else {
          fingerPointer.style.display = 'none';
        }
      }
    } else {
      fingerPointer.style.display = 'none';
    }

    requestAnimationFrame(updateGameLoop);
  }

  requestAnimationFrame(updateGameLoop);

  // ==========================================
  // 8. Toast & Pixel-Perfect Aligned Before/After Slider
  // ==========================================
  function showToast(msg) {
    toastMsg.textContent = msg;
    toastNotice.classList.add('show');
    setTimeout(() => {
      toastNotice.classList.remove('show');
    }, 3800);
  }

  function showFinalModal() {
    finalModal.classList.add('show');
    initBeforeAfterSlider();
  }

  function initBeforeAfterSlider() {
    const slider = document.getElementById('ba-slider');
    const divider = document.getElementById('ba-divider');
    const beforeWrapper = document.getElementById('ba-before-wrapper');
    const beforeInner = document.getElementById('ba-before-inner');

    let isSliding = false;

    function syncSliderDimensions() {
      const rect = slider.getBoundingClientRect();
      if (beforeInner) {
        beforeInner.style.width = `${rect.width}px`;
      }
    }

    syncSliderDimensions();
    window.addEventListener('resize', syncSliderDimensions);

    function setSliderPos(clientX) {
      const rect = slider.getBoundingClientRect();
      let offsetX = clientX - rect.left;
      offsetX = Math.max(0, Math.min(rect.width, offsetX));
      const pct = (offsetX / rect.width) * 100;

      divider.style.left = `${pct}%`;
      beforeWrapper.style.width = `${pct}%`;
    }

    divider.addEventListener('mousedown', () => isSliding = true);
    window.addEventListener('mouseup', () => isSliding = false);
    window.addEventListener('mousemove', (e) => {
      if (isSliding) setSliderPos(e.clientX);
    });

    divider.addEventListener('touchstart', () => isSliding = true);
    window.addEventListener('touchend', () => isSliding = false);
    window.addEventListener('touchmove', (e) => {
      if (isSliding && e.touches.length > 0) setSliderPos(e.touches[0].clientX);
    });
  }

  buyCtaBtn.addEventListener('click', () => {
    window.open('https://google.com', '_blank');
  });

  restartBtn.addEventListener('click', () => {
    location.reload();
  });

  preloadAssets();

});
