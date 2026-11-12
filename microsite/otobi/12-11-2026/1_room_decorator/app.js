const $ = (id) => document.getElementById(id);

const video = $("camera");
const canvas = $("captureCanvas");
const roomPreview = $("roomPreview");
const cameraPlaceholder = $("cameraPlaceholder");
const captureBtn = $("captureBtn");
const startCameraBtn = $("startCameraBtn");
const generateBtn = $("generateBtn");
const loadingOverlay = $("loadingOverlay");
const API_URL = "https://nanobanana.reachableads.com/replicateapi?dev=true";
const MODEL = "google/nano-banana-2.1";
const ROOM_PHOTO_MESSAGE = "Need a clear room picture.";
const PRODUCT_ROOT = "https://creative.reachableads.com/otobi/12-11-26/otobi-products-clean";
const MAX_PRODUCT_REFS = 6;
const PLANNER_URL = "https://chat.openai.reachableads.com/openai";
const PLANNER_MODEL = "gpt-4o";
const PLANNER_IMAGE_MAX = 1024;
const PLANNER_IMAGE_QUALITY = 0.78;
const ROOM_FOLDERS = {
  "Living room": "living-room",
  Bedroom: "bedroom",
  Office: "office",
  "Dining room": "dining-room",
  "Study room": "study-room",
  "Guest room": "guest-room",
  "Other room": "living-room",
};
// Product types, matched against product names in this order (specific before generic).
const PRODUCT_TYPES = [
  { type: "Bedside cabinet", keywords: ["bed side", "bedside"] },
  { type: "Sofa bed", keywords: ["bed & sofa", "bed sofa", "sofa bed", "sofa cum bed"] },
  { type: "Bunk bed", keywords: ["bunk bed"] },
  { type: "Bedroom set", keywords: ["bedroom set"] },
  { type: "Bed", keywords: ["king bed", "queen bed", "double bed", "single bed", "bed"] },
  { type: "Wardrobe or almirah", keywords: ["wardrobe", "cupboard", "almirah"] },
  { type: "Chest of drawers", keywords: ["chest of drawer"] },
  { type: "Dressing table", keywords: ["dressing"] },
  { type: "Sofa", keywords: ["sofa set", "seater sofa", "shaped sofa", "l-shaped", "sofa"] },
  { type: "Divan", keywords: ["divan"] },
  { type: "Center table", keywords: ["center table", "centre table", "coffee table"] },
  { type: "TV cabinet", keywords: ["tv cabinet", "tv trolley"] },
  { type: "Showcase or shelf", keywords: ["showcase", "display shelf", "shelving unit", "multipurpose shelf", "book shelf"] },
  { type: "Accent chair", keywords: ["accent chair", "rocking chair", "wing chair"] },
  { type: "Dining table", keywords: ["dining"] },
  { type: "Dinner wagon", keywords: ["dinner wagon"] },
  { type: "Sideboard", keywords: ["side board", "sideboard"] },
  { type: "Tea trolley", keywords: ["tea trolley"] },
  { type: "Conference table", keywords: ["conference"] },
  { type: "Reception desk", keywords: ["reception"] },
  { type: "Workstation", keywords: ["work station", "workstation"] },
  { type: "Desk", keywords: ["executive table", "md table", "office table", "computer table"] },
  { type: "Side table", keywords: ["side table"] },
  { type: "Desk chair", keywords: ["presidential chair", "swivel chair", "executive chair"] },
  { type: "Visitor or dining chair", keywords: ["visitor chair", "waiting chair", "dining chair"] },
  { type: "File cabinet or locker", keywords: ["file cabinet", "drawer unit", "locker"] },
];

// Which product types make sense in each room, most important first.
const ROOM_PRODUCT_TYPES = {
  "living-room": ["Sofa", "Center table", "TV cabinet", "Divan", "Accent chair", "Side table", "Showcase or shelf", "Sofa bed"],
  "guest-room": ["Bed", "Sofa bed", "Bedside cabinet", "Sofa", "Divan", "Center table", "Side table", "TV cabinet", "Showcase or shelf", "Wardrobe or almirah"],
  bedroom: ["Bed", "Bedroom set", "Wardrobe or almirah", "Bedside cabinet", "Chest of drawers", "Dressing table", "Bunk bed"],
  "dining-room": ["Dining table", "Visitor or dining chair", "Dinner wagon", "Sideboard", "Tea trolley"],
  office: ["Desk", "Desk chair", "Visitor or dining chair", "Workstation", "Conference table", "Reception desk", "File cabinet or locker", "Showcase or shelf", "Side table"],
  "study-room": ["Desk", "Desk chair", "Showcase or shelf", "File cabinet or locker", "Side table", "Visitor or dining chair"],
};

// Types that are alternatives: only one of each group can be used in the same room.
const EXCLUSIVE_TYPE_GROUPS = [
  ["Bed", "Bedroom set", "Bunk bed"],
  ["Sofa", "Divan", "Sofa bed"],
];

function productType(product) {
  const name = (product.name || "").toLowerCase();
  for (const entry of PRODUCT_TYPES) {
    if (entry.keywords.some((keyword) => name.includes(keyword))) return entry.type;
  }
  return null;
}

let cameraStream = null;
let roomImageData = null;
let roomImageSize = null;
const MAX_IMAGE_DIMENSION = 1800;
const JPEG_QUALITY = 0.86;
const ASPECT_RATIOS = [
  ["21:9", 21 / 9],
  ["16:9", 16 / 9],
  ["3:2", 3 / 2],
  ["4:3", 4 / 3],
  ["5:4", 5 / 4],
  ["1:1", 1],
  ["4:5", 4 / 5],
  ["3:4", 3 / 4],
  ["2:3", 2 / 3],
  ["9:16", 9 / 16],
];

function toast(message, duration = 3200) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), duration);
}

function setRoomStatus(text, isError = false) {
  const el = $("roomFileName");
  el.textContent = text;
  el.classList.toggle("room-warning", isError);
}

function setCameraOpen(open) {
  const overlay = $("cameraFullscreen");
  overlay.hidden = !open;
  overlay.classList.toggle("open", open);
  document.body.classList.toggle("camera-open", open);
}

function stopCamera() {
  if (cameraStream) {
    cameraStream.getTracks().forEach((track) => track.stop());
    cameraStream = null;
  }
  video.srcObject = null;
  captureBtn.disabled = true;
  setCameraOpen(false);
}

async function startCamera() {
  if (!navigator.mediaDevices?.getUserMedia) {
    toast("Camera is unavailable. Please use the photo upload option.");
    return;
  }
  try {
    stopCamera();
    setCameraOpen(true);
    cameraStream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: {
        facingMode: { ideal: "environment" },
        width: { ideal: 1920 },
        height: { ideal: 1080 },
      },
    });
    video.srcObject = cameraStream;
    await video.play();
    captureBtn.disabled = false;
  } catch (error) {
    console.error(error);
    stopCamera();
    toast(
      "Camera permission was not granted. You can upload a room photo instead.",
    );
  }
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Could not process this image."));
    image.src = src;
  });
}

function fileToOptimizedDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("Please select a valid image."));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () =>
      reject(new Error("Could not read the selected image."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("Could not process this image."));
      image.onload = () => {
        const scale = Math.min(
          1,
          MAX_IMAGE_DIMENSION / Math.max(image.width, image.height),
        );
        const width = Math.round(image.width * scale);
        const height = Math.round(image.height * scale);
        const workCanvas = document.createElement("canvas");
        workCanvas.width = width;
        workCanvas.height = height;
        const context = workCanvas.getContext("2d", { alpha: false });
        context.drawImage(image, 0, 0, width, height);
        resolve({
          dataUrl: workCanvas.toDataURL("image/jpeg", JPEG_QUALITY),
          width,
          height,
        });
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function isSkinTone(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return (
    r > 80 &&
    g > 30 &&
    b > 15 &&
    r > g &&
    r > b &&
    max - min > 15 &&
    Math.abs(r - g) > 12
  );
}

async function isUsableRoomPhoto(dataUrl, size) {
  if (!size || Math.min(size.width, size.height) < 360) return false;

  const image = await loadImage(dataUrl);
  const sample = 96;
  const work = document.createElement("canvas");
  work.width = sample;
  work.height = sample;
  const context = work.getContext("2d", { willReadFrequently: true });
  context.drawImage(image, 0, 0, sample, sample);
  const pixels = context.getImageData(0, 0, sample, sample).data;

  let count = 0;
  let lumaSum = 0;
  let lumaSq = 0;
  let skin = 0;
  let edge = 0;
  const lumaAt = (x, y) => {
    const i = (y * sample + x) * 4;
    return 0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2];
  };

  for (let y = 0; y < sample; y += 1) {
    for (let x = 0; x < sample; x += 1) {
      const i = (y * sample + x) * 4;
      const r = pixels[i];
      const g = pixels[i + 1];
      const b = pixels[i + 2];
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;
      lumaSum += luma;
      lumaSq += luma * luma;
      count += 1;
      if (isSkinTone(r, g, b)) skin += 1;
      if (x < sample - 1 && y < sample - 1) {
        const dx = Math.abs(luma - lumaAt(x + 1, y));
        const dy = Math.abs(luma - lumaAt(x, y + 1));
        if (dx + dy > 28) edge += 1;
      }
    }
  }

  const mean = lumaSum / count;
  const variance = lumaSq / count - mean * mean;
  const skinRatio = skin / count;
  const edgeRatio = edge / ((sample - 1) * (sample - 1));

  // Uniform graphic, blank wall close-up, or logo.
  if (variance < 280) return false;
  // Selfie or face-forward portrait.
  if (skinRatio > 0.28) return false;
  // Product shot or graphic with almost no interior structure.
  if (edgeRatio < 0.04) return false;

  // Studio product photo: quiet corners, busy center.
  const cornerBoxes = [
    [0, 0],
    [sample - 16, 0],
    [0, sample - 16],
    [sample - 16, sample - 16],
  ];
  let quietCorners = 0;
  for (const [sx, sy] of cornerBoxes) {
    let cSum = 0;
    let cSq = 0;
    let n = 0;
    for (let y = sy; y < sy + 16; y += 1) {
      for (let x = sx; x < sx + 16; x += 1) {
        const luma = lumaAt(x, y);
        cSum += luma;
        cSq += luma * luma;
        n += 1;
      }
    }
    const cVar = cSq / n - (cSum / n) * (cSum / n);
    if (cVar < 140) quietCorners += 1;
  }
  if (quietCorners >= 4 && edgeRatio < 0.12) return false;

  return true;
}

function rejectRoomPhoto() {
  roomImageData = null;
  roomImageSize = null;
  roomPreview.removeAttribute("src");
  roomPreview.classList.remove("active");
  cameraPlaceholder.style.display = "";
  setRoomStatus(ROOM_PHOTO_MESSAGE, true);
  updateGenerateState();
  toast(ROOM_PHOTO_MESSAGE, 5000);
}

async function setRoomPhoto(file) {
  try {
    const photo = await fileToOptimizedDataUrl(file);
    roomImageData = photo.dataUrl;
    roomImageSize = { width: photo.width, height: photo.height };
    roomPreview.src = roomImageData;
    roomPreview.classList.add("active");
    cameraPlaceholder.style.display = "none";
    setRoomStatus(file.name || "Camera capture selected", false);
    stopCamera();
    updateGenerateState();
  } catch (error) {
    toast(error.message);
  }
}

async function captureRoom() {
  if (!video.videoWidth || !video.videoHeight) {
    toast("Wait for the camera to start, then capture your room.");
    return;
  }
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", JPEG_QUALITY),
  );
  if (!blob) {
    toast("Could not capture the photo. Please try again.");
    return;
  }
  const file = new File([blob], "captured-room.jpg", { type: "image/jpeg" });
  await setRoomPhoto(file);
}

function updateGenerateState() {
  generateBtn.disabled = !roomImageData;
}

function safeText(value, fallback) {
  if (typeof value !== "string") return fallback;
  return value.trim().slice(0, 500) || fallback;
}

function aspectRatioForSize(width, height) {
  const ratio = width / height;
  let bestLabel = "1:1";
  let bestDistance = Infinity;
  for (const [label, value] of ASPECT_RATIOS) {
    const distance = Math.abs(Math.log(ratio) - Math.log(value));
    if (distance < bestDistance) {
      bestLabel = label;
      bestDistance = distance;
    }
  }
  return bestLabel;
}

function productsForRoom(roomType) {
  const folder = ROOM_FOLDERS[roomType] || "living-room";
  const allowed = ROOM_PRODUCT_TYPES[folder] || [];
  const all = typeof OTOBI_PRODUCTS !== "undefined" && Array.isArray(OTOBI_PRODUCTS) ? OTOBI_PRODUCTS : [];
  return all
    .filter((product) => product.roomCategory === folder)
    .map((product) => ({ ...product, type: productType(product) }))
    .filter((product) => product.type && allowed.includes(product.type));
}

// Keep at most one product per type, and one per exclusive group, in pick order.
function enforceTypeRules(products, limit = MAX_PRODUCT_REFS) {
  const usedTypes = new Set();
  const usedGroups = new Set();
  const kept = [];
  for (const product of products) {
    if (kept.length >= limit) break;
    const group = EXCLUSIVE_TYPE_GROUPS.findIndex((g) => g.includes(product.type));
    if (usedTypes.has(product.type) || (group >= 0 && usedGroups.has(group))) continue;
    usedTypes.add(product.type);
    if (group >= 0) usedGroups.add(group);
    kept.push(product);
  }
  return kept;
}

// Fallback picker: one random product of each room type, most important types first.
function pickProductSheet(roomType, limit = MAX_PRODUCT_REFS) {
  const folder = ROOM_FOLDERS[roomType] || "living-room";
  const products = productsForRoom(roomType);
  const ordered = [];
  for (const type of ROOM_PRODUCT_TYPES[folder] || []) {
    const ofType = products.filter((product) => product.type === type);
    if (ofType.length) ordered.push(ofType[Math.floor(Math.random() * ofType.length)]);
  }
  return enforceTypeRules(ordered, limit);
}

const productImageCache = new Map();

function productImagePath(product) {
  return `${PRODUCT_ROOT}/${product.imageFile}`;
}

async function loadProductImage(product) {
  const path = productImagePath(product);
  const cached = productImageCache.get(path);
  if (cached) return cached;
  const image = await loadImage(path);
  productImageCache.set(path, image);
  return image;
}

function renderProductsUsed(products) {
  const wrap = $("productsUsed");
  const grid = $("productsUsedGrid");
  if (!wrap || !grid) return;
  grid.replaceChildren();
  for (const product of products || []) {
    const card = document.createElement("div");
    card.className = "product-card";
    const img = document.createElement("img");
    img.src = product.url;
    img.alt = product.name || "Otobi product";
    img.decoding = "async";
    const name = document.createElement("strong");
    name.textContent = product.name || "Otobi product";
    card.append(img, name);
    if (product.price) {
      const price = document.createElement("small");
      price.textContent = product.price;
      card.append(price);
    }
    if (product.placement || product.reason) {
      const why = document.createElement("small");
      why.className = "product-why";
      why.textContent = [product.placement, product.reason].filter(Boolean).join(". ");
      card.append(why);
    }
    grid.append(card);
  }
  wrap.hidden = !grid.children.length;
}

async function buildProductRefs(roomType) {
  const candidates = pickProductSheet(roomType, MAX_PRODUCT_REFS + 4);
  if (!candidates.length) {
    throw new Error("No Otobi product photos are available for this room type.");
  }

  const refs = [];
  for (const product of candidates) {
    if (refs.length >= MAX_PRODUCT_REFS) break;
    try {
      await loadProductImage(product);
      refs.push({ product, url: productImagePath(product) });
    } catch (error) {
      console.warn("Skipping missing product image", product.imageFile, error);
    }
  }
  if (!refs.length) {
    throw new Error("Could not load the Otobi product photos.");
  }

  return {
    products: refs.map((entry) => ({ ...entry.product, url: entry.url })),
    urls: refs.map((entry) => entry.url),
    count: refs.length,
    names: refs.map((entry) => entry.product.name).filter(Boolean),
  };
}

function buildPrompt({
  roomType,
  style,
  colorMood,
  requirements,
  aspectRatio,
  productNames,
  roomSize,
  productCount,
  roomAnalysis,
  designSuggestions,
  estimatedSize,
}) {
  const lastImage = productCount + 1;
  const productRange = productCount > 1 ? `IMAGES 2-${lastImage}` : "IMAGE 2";
  const productList = productNames.length
    ? productNames.map((name, i) => `IMAGE ${i + 2}: ${name}`).join("; ")
    : `the Otobi products shown in ${productRange}`;
  return `
You are an expert architectural interior designer and photorealistic interior visualization artist.

IMAGE ORDER:
- IMAGE 1: The user's actual camera-captured ${roomType}. This is the BASE IMAGE and must remain the same physical room.
- ${productRange}: Official Otobi product photographs for a ${roomType}, one product per image. Use these as the furniture to place. They are not rooms to copy.

TASK:
Edit IMAGE 1 in place. Keep the original photograph, its ${aspectRatio} framing, and the exact room shape and size. Only fit furniture into the existing space and improve how that same room looks.

DESIGN DIRECTION:
- Overall style: ${style}
- Color and material mood: ${colorMood}
- Additional requirements: ${requirements || "Choose a practical, elegant furniture arrangement that fits the floor area already visible."}
- Place ONLY these Otobi products, each at its given placement, and do not add any other furniture: ${productList}
${roomAnalysis ? `- Room analysis: ${roomAnalysis}
` : ""}${designSuggestions ? `- Designer suggestions: ${designSuggestions}
` : ""}- Room size: ${roomSize ? roomSize.text : estimatedSize ? `About ${estimatedSize} (estimated from the photo).` : "Not given. Estimate real scale from the photo, using standard doors (about 2.1 m tall) and the visible floor."}

STRICT PRESERVATION RULES:
1. The output must be the same photo as IMAGE 1, exactly ${aspectRatio}. A 16:9 source stays 16:9. A 9:16 source stays 9:16.
2. Do not crop, zoom, rotate, extend, widen, narrow, or reshape the room.
3. Do not move the camera, change the lens, or alter the viewpoint.
4. Keep the same walls, windows, doors, ceiling, floor, columns, and fixed architectural details in their original positions and proportions.
5. Do not invent extra windows, doors, or rooms, and do not replace this room with any layout or background from ${productRange}.
6. Furniture must fit inside the floor area that is already visible. Do not enlarge the room to make furniture fit.

FURNITURE AND FINISH RULES:
1. Furnish this ${roomType} with pieces that closely match the Otobi products in ${productRange}, including silhouette, upholstery, wood tone, color, and materials.
2. Keep furniture at believable scale, sitting on the existing floor with realistic contact shadows.${roomSize ? `
3. The room is about ${roomSize.text}. Choose the number and size of furniture pieces so they fit that floor area realistically, leaving walkways of roughly 75-90 cm. Use fewer or smaller pieces in a small room.` : ""}
- Improve lighting, material finish, and styling so the original room looks more polished.
- Avoid clutter. Do not add readable logos, product labels, or fabricated brand marks.
- Do not copy product photo backgrounds, studio lighting, or white backdrops into the room.

FINAL OUTPUT:
The original IMAGE 1, unchanged in shape and size, with Otobi furniture from ${productRange} fitted into that same space and a more refined interior finish.
`.trim();
}

function extractOutput(data) {
  if (!data) return null;
  let output = data.output ?? data.result ?? data.image ?? data.url;
  if (Array.isArray(output)) output = output[0];
  if (typeof output === "string") return output;
  if (output && typeof output === "object") {
    return output.url || output.image || output.output || null;
  }
  return null;
}

function readRoomSize() {
  const w = parseFloat($("roomWidth").value);
  const l = parseFloat($("roomLength").value);
  const unit = $("roomUnit").value === "m" ? "m" : "ft";
  const hasW = Number.isFinite(w) && w > 0;
  const hasL = Number.isFinite(l) && l > 0;
  if (!hasW && !hasL) return { ok: true, size: null };
  if (hasW !== hasL) {
    return { ok: false, message: "Add both width and length, or leave room size empty." };
  }
  const [min, max] = unit === "m" ? [1.5, 30] : [5, 100];
  if (w < min || l < min || w > max || l > max) {
    return { ok: false, message: `Room size should be between ${min} and ${max} ${unit === "m" ? "meters" : "feet"}.` };
  }
  const area = Math.round(w * l * 10) / 10;
  const areaUnit = unit === "m" ? "sq m" : "sq ft";
  const unitWord = unit === "m" ? "m" : "ft";
  return { ok: true, size: { width: w, length: l, unit, text: `${w} x ${l} ${unitWord} (${area} ${areaUnit})` } };
}

async function optimizeForPlanner(dataUrl) {
  const image = await loadImage(dataUrl);
  const scale = Math.min(1, PLANNER_IMAGE_MAX / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  canvas.getContext("2d", { alpha: false }).drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", PLANNER_IMAGE_QUALITY);
}

const ROOM_PLAN_TOOL = {
  name: "submit_room_plan",
  description: "Return whether the photo is a usable room and which Otobi products fit it.",
  parameters: {
    type: "object",
    properties: {
      room_identified: { type: "boolean", description: "True only if the photo clearly shows an interior room with visible floor and walls." },
      detected_room_type: { type: "string", description: "What the room in the photo actually is, e.g. bedroom, office, kitchen, bathroom, empty room." },
      room_type_suitable: { type: "boolean", description: "True if the selected room type's furniture can sensibly be placed in this space." },
      estimated_room_size: { type: "string", description: "Estimated width x length in feet from the photo, or the user's given size." },
      can_fit_furniture: { type: "boolean", description: "True if there is enough visible free floor space to place furniture realistically." },
      user_message: { type: "string", description: "Short, friendly message for the user. If the room is not identified or furniture cannot fit, explain why and what photo to take instead." },
      room_analysis: { type: "string", description: "Visible floor area, walls, windows, doors, light, existing furniture, and estimated size." },
      selected_products: {
        type: "array",
        description: "Up to 6 products from the list that fit this room's size and the user's choices. Use only ids from the list.",
        items: {
          type: "object",
          properties: {
            product_id: { type: "integer" },
            placement: { type: "string", description: "Where and how to place it in this photo." },
            reason: { type: "string" },
          },
          required: ["product_id", "placement", "reason"],
        },
      },
      design_suggestions: { type: "string", description: "Concise styling, color, lighting, and layout guidance for the image editor." },
      justification: { type: "string", description: "Why this set of products and layout suits this exact room, its size, and the user's choices." },
    },
    required: ["room_identified", "detected_room_type", "room_type_suitable", "can_fit_furniture", "estimated_room_size", "user_message", "room_analysis", "selected_products", "design_suggestions", "justification"],
  },
};

function groupedProductList(products, roomType) {
  const folder = ROOM_FOLDERS[roomType] || "living-room";
  return (ROOM_PRODUCT_TYPES[folder] || [])
    .map((type) => {
      const ofType = products.filter((product) => product.type === type);
      return ofType.length ? `## ${type}\n${ofType.map(productLine).join("\n")}` : "";
    })
    .filter(Boolean)
    .join("\n\n");
}

function productLine(product) {
  return `${product.productId} | ${product.name}${product.price ? ` | ${product.price}` : ""}`;
}

async function planRoom({ roomType, style, colorMood, requirements, roomSize }) {
  const candidates = productsForRoom(roomType);
  if (!candidates.length) throw new Error("No Otobi products are available for this room type.");
  const plannerImage = await optimizeForPlanner(roomImageData);

  const text = `Selected room type: ${roomType}
Interior style: ${style}
Color and material mood: ${colorMood}
Room size: ${roomSize ? roomSize.text : "not given, estimate from the photo"}
User requirements: ${requirements || "none"}

Check the attached photo first. If it is not a clear interior room (for example a person, object close-up, outdoor scene, screenshot, or too dark/blurry), set room_identified false. If the room is identified but there is not enough free floor to fit furniture realistically, set can_fit_furniture false. If the space does not suit the selected room type (for example a bathroom or kitchen for bedroom furniture), set room_type_suitable false. If none of the listed products can fit, return an empty selected_products. In every one of these cases write a clear user_message saying what is wrong and what the user should do.

Otherwise, choose up to ${MAX_PRODUCT_REFS} products from the list below that suit this room, its size, and the user's choices. Products are grouped by type, with the most important types first. Pick at most ONE product per type. Pick only one of bed, bedroom set, or bunk bed, and only one of sofa, divan, or sofa bed. Start with the room's main piece, then add supporting pieces that match it in style and color, and never pick anything that would not physically fit. Compare against the room size and the free floor you can see. For each pick give an exact placement in this photo and a reason, and justify the whole plan.

PRODUCTS (id | name | price):
${groupedProductList(candidates, roomType)}`;

  const response = await fetch(PLANNER_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: PLANNER_MODEL,
      temperature: 0.2,
      systemPrompt: "You are an expert interior designer for Otobi furniture in Bangladesh. You inspect a customer's room photo, decide if furniture can be fitted, and pick matching Otobi products. Always answer by calling submit_room_plan.",
      prompt: [
        { type: "text", text },
        { type: "image_url", image_url: { url: plannerImage, detail: "high" } },
      ],
      tools: [ROOM_PLAN_TOOL],
      tool_choice: "required",
    }),
    signal: AbortSignal.timeout(90000),
  });

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error(`The room check service returned an unexpected response (HTTP ${response.status}).`);
  }
  if (!response.ok) throw new Error(data.error || data.details || `Room check failed (HTTP ${response.status}).`);

  const call = (data.tool_calls || []).find((c) => c.function && c.function.name === ROOM_PLAN_TOOL.name);
  let plan = null;
  try {
    plan = call ? JSON.parse(call.function.arguments) : JSON.parse(data.result || "null");
  } catch {
    plan = null;
  }
  if (!plan) throw new Error("Could not read the room check result. Please try again.");

  const byId = new Map(candidates.map((p) => [Number(p.productId), p]));
  const notes = new Map();
  const chosen = [];
  for (const item of plan.selected_products || []) {
    const product = byId.get(Number(item.product_id));
    if (!product || notes.has(product.productId)) continue;
    notes.set(product.productId, item);
    chosen.push(product);
  }
  const picked = enforceTypeRules(chosen).map((product) => ({
    product,
    placement: notes.get(product.productId).placement || "",
    reason: notes.get(product.productId).reason || "",
  }));
  return { ...plan, picked };
}

function setLoadingStage(title, text) {
  const card = loadingOverlay.querySelector(".loading-card");
  if (!card) return;
  const h = card.querySelector("h2");
  const p = card.querySelector("p");
  if (h) h.textContent = title;
  if (p) p.textContent = text;
}

function renderPlanNotes(plan) {
  const box = $("planNotes");
  if (!box) return;
  box.replaceChildren();
  const add = (label, text) => {
    if (!text) return;
    const para = document.createElement("p");
    const b = document.createElement("strong");
    b.textContent = `${label}: `;
    para.append(b, document.createTextNode(text));
    box.append(para);
  };
  add("Room", plan.room_analysis);
  add("Why these products", plan.justification);
  add("Design suggestions", plan.design_suggestions);
  box.hidden = !box.children.length;
}

function showPopup(message, title = "We need another photo.", { retake = true } = {}) {
  const overlay = $("noticeOverlay");
  if (!overlay) return toast(message, 6000);
  $("noticeTitle").textContent = title;
  $("noticeMessage").textContent = message;
  $("noticeRetakeBtn").hidden = !retake;
  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden", "false");
  (retake ? $("noticeRetakeBtn") : $("noticeCloseBtn")).focus();
}

function closePopup() {
  const overlay = $("noticeOverlay");
  if (!overlay) return;
  overlay.classList.remove("show");
  overlay.setAttribute("aria-hidden", "true");
}

async function refsFromPlan(plan, roomType) {
  const refs = [];
  for (const entry of plan.picked) {
    try {
      await loadProductImage(entry.product);
      refs.push({ ...entry, url: productImagePath(entry.product) });
    } catch (error) {
      console.warn("Skipping missing product image", entry.product.imageFile, error);
    }
  }
  if (!refs.length) return null;
  return {
    products: refs.map((e) => ({ ...e.product, url: e.url, placement: e.placement, reason: e.reason })),
    urls: refs.map((e) => e.url),
    count: refs.length,
    names: refs.map((e) => `${e.product.type}, ${e.product.name}${e.placement ? ` (place: ${e.placement})` : ""}`),
  };
}

async function generateDesign() {
  if (!roomImageData) return toast("Please capture or upload your room first.");
  const roomSizeResult = readRoomSize();
  if (!roomSizeResult.ok) return toast(roomSizeResult.message);

  loadingOverlay.classList.add("show");
  loadingOverlay.setAttribute("aria-hidden", "false");
  generateBtn.disabled = true;

  try {
    const roomType = safeText($("roomType").value, "Living room");
    const choices = {
      roomType,
      style: safeText($("style").value, "Modern contemporary"),
      colorMood: safeText($("colorMood").value, "Auto: choose colors and materials that suit this room and match the Otobi products"),
      requirements: safeText($("requirements").value, ""),
      roomSize: roomSizeResult.size,
    };

    setLoadingStage("Checking your room.", "Our designer AI is checking the photo and choosing Otobi products that fit.");
    let plan;
    try {
      plan = await planRoom(choices);
    } catch (error) {
      console.error(error);
      showPopup(error.name === "TimeoutError" ? "The room check timed out. Please try again." : error.message || "Could not check the room. Please try again.", "Something went wrong.", { retake: false });
      return;
    }
    console.info("Room plan:", plan);
    if (!plan.room_identified) {
      showPopup(plan.user_message || ROOM_PHOTO_MESSAGE, "We couldn't find a room.");
      return;
    }
    if (plan.room_type_suitable === false) {
      showPopup(plan.user_message || `This space does not look suitable for ${roomType.toLowerCase()} furniture. Please pick another room type or photo.`, "This space doesn't suit it.");
      return;
    }
    if (!plan.can_fit_furniture || !plan.picked.length) {
      showPopup(plan.user_message || "No Otobi furniture can fit in the free space in this photo. Please take a wider photo of the room.", "Not enough space.");
      return;
    }

    const productRefs = await refsFromPlan(plan, roomType);
    if (!productRefs) {
      showPopup("Could not load the photos of the products chosen for your room. Please try again.", "Something went wrong.", { retake: false });
      return;
    }
    setLoadingStage("Reimagining your room.", "Fitting the chosen Otobi products into your space.");
    const aspectRatio = aspectRatioForSize(
      roomImageSize.width,
      roomImageSize.height,
    );
    const prompt = buildPrompt({
      ...choices,
      aspectRatio,
      productNames: productRefs.names,
      productCount: productRefs.count,
      roomAnalysis: plan.room_analysis || "",
      designSuggestions: plan.design_suggestions || "",
      estimatedSize: plan.estimated_room_size || "",
    });

    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        modelName: MODEL,
        input: {
          prompt,
          image_input: [roomImageData, ...productRefs.urls],
          aspect_ratio: aspectRatio,
          resolution: "1K",
          output_format: "jpg",
        },
      }),
      signal: AbortSignal.timeout(180000),
    });

    const raw = await response.text();
    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      throw new Error(
        `The image generation service returned an unexpected response (HTTP ${response.status}).`,
      );
    }

    if (!response.ok) {
      console.error("API error:", data);
      throw new Error(
        data.message ||
          data.error ||
          `Image generation failed (HTTP ${response.status}).`,
      );
    }

    const outputUrl = extractOutput(data);
    if (!outputUrl) {
      throw new Error("The API response did not contain an output image URL.");
    }

    $("resultImage").src = outputUrl;
    renderProductsUsed(productRefs.products);
    renderPlanNotes(plan);
    $("resultSection").hidden = false;
    $("resultSection").scrollIntoView({ behavior: "smooth", block: "start" });
    toast("Your room makeover is ready!");
  } catch (error) {
    console.error(error);
    const timedOut =
      error.name === "TimeoutError" || error.name === "AbortError";
    toast(
      timedOut
        ? "Image generation timed out. Please try again."
        : error.message || "Something went wrong. Please try again.",
    );
  } finally {
    loadingOverlay.classList.remove("show");
    loadingOverlay.setAttribute("aria-hidden", "true");
    updateGenerateState();
  }
}

startCameraBtn.addEventListener("click", startCamera);
$("cameraStage").addEventListener("click", startCamera);
$("cameraStage").addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    startCamera();
  }
});
$("closeCameraBtn").addEventListener("click", stopCamera);
captureBtn.addEventListener("click", captureRoom);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !$("cameraFullscreen").hidden) stopCamera();
});
$("roomUpload").addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (file) setRoomPhoto(file);
});
generateBtn.addEventListener("click", generateDesign);
$("noticeCloseBtn").addEventListener("click", closePopup);
$("noticeRetakeBtn").addEventListener("click", () => {
  closePopup();
  $("roomUpload").click();
});
$("noticeOverlay").addEventListener("click", (event) => {
  if (event.target.id === "noticeOverlay") closePopup();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && $("noticeOverlay").classList.contains("show")) closePopup();
});
$("tryAgainBtn").addEventListener("click", () => {
  $("resultSection").hidden = true;
  $("studio").scrollIntoView({ behavior: "smooth" });
});
window.addEventListener("beforeunload", stopCamera);

updateGenerateState();
