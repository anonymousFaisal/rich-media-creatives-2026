/* ================================================================
 *  Singer BD Chatbot — Enhanced Version
 * ================================================================
 *  Improvements over v2:
 *  ✓ Synonym expansion (fridge→refrigerator, tv→television, etc.)
 *  ✓ Fuzzy matching for typos (edit distance)
 *  ✓ Category normalization at load time (slug + title-case unified)
 *  ✓ Weighted token scoring (rarer terms score higher)
 *  ✓ Natural-language price extraction ("under 50k" → maxPrice)
 *  ✓ Fixed size extraction (size field priority over model number)
 *  ✓ Chat history trimming (sliding window, saves tokens/money)
 *  ✓ Pre-computed search blobs including feature arrays
 *  ✓ Better system prompt for more consistent replies
 *  ✓ Deduplicated results (no repeat products)
 * ================================================================ */

// ── Configuration ────────────────────────────────────────────────

const OPENAI_API_KEY = "YOUR_OPENAI_API_KEY";

const CONFIG = {
  MODEL: "gpt-4o-mini",
  MAX_TOKENS: 220,
  TEMPERATURE: 0.3,
  API_TIMEOUT: 20000,
  MAX_HISTORY_MESSAGES: 14,   // non-system messages to keep (≈ 3–4 exchanges)
  MAX_AGENT_LOOPS: 3,         // max OpenAI round-trips per user message
  DEFAULT_RESULT_LIMIT: 6
};

// ── DOM References ───────────────────────────────────────────────

const chatContainer = document.getElementById("chatContainer");
const userInput = document.getElementById("userInput");

// ── Search Engine: Aliases, Synonyms, Stop Words ─────────────────

/** Maps a family key to a regex that matches any user term for that family */
const FAMILY_PATTERNS = {
  tv:           /(^|\b)(tv|television|televis|qled|oled|google\s*tv|android\s*tv|led\s*tv|smart\s*tv|telly)(\b|$)/i,
  refrigerator: /(^|\b)(fridge|refrigerator|refrigerat|frige|freezer|frost|deep\s*freez)(\b|$)/i,
  ac:           /(^|\b)(ac|air\s*cond|aircon|inverter\s*ac|air\s*solution)(\b|$)/i,
  washing:      /(^|\b)(wash|washer|wasing|waser|laundry|top\s*load|front\s*load)(\b|$)/i,
  kitchen:      /(^|\b)(oven|microwave|micro\s*wave|air\s*fryer|kitchen|grill|blender|grinder|kettle|rice\s*cooker|cookware|coffee)(\b|$)/i,
  sewing:       /(^|\b)(sewing)(\b|$)/i,
  gadgets:      /(^|\b)(gadget|earphone|earbuds?|headphone|speaker|charger|cable|power\s*bank|smartwatch|watch|tracker|hub|laptop|stylus)(\b|$)/i
};

/** Single-word synonyms → canonical form for query expansion */
const WORD_SYNONYMS = {
  tv:        "television",
  telly:     "television",
  fridge:    "refrigerator",
  frige:     "refrigerator",
  freezer:   "freezer refrigerator",
  washer:    "washing machine",
  ac:        "air conditioner",
  aircon:    "air conditioner",
  microwave: "microwave oven"
};

/** Words to ignore during token scoring */
const STOP_WORDS = new Set([
  "i", "a", "an", "the", "want", "need", "looking", "for", "me", "show",
  "find", "get", "please", "can", "you", "some", "any", "of", "with",
  "and", "or", "in", "to", "my", "is", "it", "do", "have", "has",
  "this", "that", "am", "be", "would", "like", "could", "what", "which",
  "singer", "beko", "product", "products", "recommend", "suggest", "give"
]);

// ── Catalog State ────────────────────────────────────────────────

let catalog = [];

// ── Utility Functions ────────────────────────────────────────────

/**
 * Normalize category strings so both "Washing Machine / Top Load"
 * and "washing-machine / top-load" become "washing machine / top load"
 */
function normalizeCategory(cat) {
  return (cat || "")
    .toLowerCase()
    .replace(/-/g, " ")
    .replace(/\s*\/\s*/g, " / ")
    .replace(/\s+/g, " ")
    .trim();
}

function parsePrice(price) {
  if (!price) return Infinity;
  var n = String(price).replace(/[^\d]/g, "");
  return n ? Number(n) : Infinity;
}

/**
 * Extract numeric size from a product.
 * Prioritizes the `size` field (most reliable), only falls back
 * to product_name when size field lacks a unit-bearing number.
 */
function extractSize(product) {
  var sz = String(product.size || "").trim();
  // Try size field with explicit unit first
  var m = sz.match(/(\d+(?:\.\d+)?)\s*(?:inch|"|kg|ton|l|liter|ltr)/i);
  if (m) return parseFloat(m[1]);

  // Plain number+unit like "272L" or "9 KG"
  var plain = sz.match(/^(\d+(?:\.\d+)?)\s*([A-Za-z]+)$/);
  if (plain) {
    var unit = plain[2].toLowerCase();
    if (unit === "l" || unit === "kg" || unit === "w" || unit.indexOf("inch") === 0 || unit.indexOf("ltr") === 0) {
      return parseFloat(plain[1]);
    }
  }

  // Fall back to product name — only if it has an explicit unit (avoids model numbers)
  var nm = String(product.product_name || "");
  var nameMatch = nm.match(/(\d+(?:\.\d+)?)\s*(?:inch|"|kg|ton|l(?:iter|tr)?)\b/i);
  return nameMatch ? parseFloat(nameMatch[1]) : 0;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Show just the meaningful part of the product name.
 * "Singer | QLED 4K Google TV | 43UD3200QWTV" → "QLED 4K Google TV | 43UD3200QWTV"
 */
function shortProductName(name) {
  var parts = String(name || "")
    .split("|")
    .map(function (p) { return p.trim(); })
    .filter(Boolean);
  if (parts.length >= 2) return parts.slice(1).join(" | ");
  return name || "";
}

function getProductLink(product) {
  var link = "https://www.singerbd.com";
  if (product.product_link) link = product.product_link;
  else if (product.url) link = product.url;
  else if (product.link) link = product.link;
  else {
    var parts = (product.product_name || "").split("|");
    var modelCode = (parts[parts.length - 1] || "").trim();
    if (modelCode) {
      link = "https://www.singerbd.com/catalogsearch/result/?q=" + encodeURIComponent(modelCode);
    }
  }
  var utm = "utm_source=chatgpt.com";
  return link + (link.indexOf("?") !== -1 ? "&" : "?") + utm;
}

// ── Catalog Preprocessing ────────────────────────────────────────

/**
 * Pre-compute derived fields once at load time so search is fast.
 * Each product gets: _normCat, _normName, _sizeNum, _priceNum, _blob
 */
function preprocessCatalog(raw) {
  return raw.map(function (p) {
    var features = (p.feature || []).join(" ");
    return {
      product_name: p.product_name,
      product_link: p.product_link || p.url || p.link || "",
      image:        p.image || "",
      size:         p.size || "",
      price:        p.price || "",
      catgory:      p.catgory || "",
      _normCat:     normalizeCategory(p.catgory),
      _normName:    (p.product_name || "").toLowerCase(),
      _sizeNum:     extractSize(p),
      _priceNum:    parsePrice(p.price),
      _blob:        [
        (p.product_name || ""),
        (p.catgory || "").replace(/-/g, " "),
        (p.size || ""),
        features
      ].join(" ").toLowerCase()
    };
  });
}

// ── Search Engine ────────────────────────────────────────────────

/** Detect the product family from free text */
function inferFamily(text) {
  var t = (text || "").toLowerCase();
  var keys = Object.keys(FAMILY_PATTERNS);
  for (var i = 0; i < keys.length; i++) {
    if (FAMILY_PATTERNS[keys[i]].test(t)) return keys[i];
  }
  return null;
}

/** Check if a product belongs to a given family */
function matchesFamily(product, family) {
  if (!family) return true;
  var blob = product._normCat + " " + product._normName;
  switch (family) {
    case "tv":
      return /television|\btv\b/.test(blob);
    case "refrigerator":
      return /refrigerator|freezer|frost/.test(blob);
    case "ac":
      if (/\bfan\b|room heater|heater/.test(blob)) return false;
      return /air conditioner|\bac\b/.test(blob);
    case "washing":
      return /washing|washer/.test(blob);
    case "kitchen":
      return /kitchen|oven|microwave|air fryer|blender|grinder|kettle|rice cooker|cookware|coffee/.test(blob);
    case "sewing":
      return /sewing/.test(blob);
    case "gadgets":
      return /gadget|earphone|earbud|headphone|speaker|charger|cable|power bank|smartwatch|hub|laptop|computer|stylus/.test(blob);
    default:
      return true;
  }
}

/** Expand query with canonical synonyms */
function expandQuery(query) {
  var expanded = (query || "").toLowerCase();
  var keys = Object.keys(WORD_SYNONYMS);
  for (var i = 0; i < keys.length; i++) {
    var alias = keys[i];
    var re = new RegExp("\\b" + alias + "\\b", "i");
    if (re.test(expanded) && expanded.indexOf(WORD_SYNONYMS[alias]) === -1) {
      expanded += " " + WORD_SYNONYMS[alias];
    }
  }
  return expanded;
}

/** Tokenize text, removing stop words and very short tokens */
function tokenize(text) {
  return (text || "").toLowerCase()
    .split(/[^a-z0-9.]+/)
    .filter(function (t) { return t.length > 1 && !STOP_WORDS.has(t); });
}

/**
 * Levenshtein edit distance — capped for performance.
 * Returns 99 for strings longer than 14 chars (skip expensive comparisons).
 */
function editDistance(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 99;
  if (a.length > 14 || b.length > 14) return 99;
  var m = a.length, n = b.length;
  var prev = [], curr = [];
  for (var j = 0; j <= n; j++) prev[j] = j;
  for (var i = 1; i <= m; i++) {
    curr[0] = i;
    for (var j2 = 1; j2 <= n; j2++) {
      curr[j2] = a[i - 1] === b[j2 - 1]
        ? prev[j2 - 1]
        : 1 + Math.min(prev[j2 - 1], prev[j2], curr[j2 - 1]);
    }
    var tmp = prev; prev = curr; curr = tmp;
  }
  return prev[n];
}

/** Max allowed edit distance based on word length */
function maxEditDist(token) {
  if (token.length <= 4) return 1;
  if (token.length <= 7) return 2;
  return 3;
}

/**
 * Extract price constraints from natural language.
 * "under 50k", "within 30000", "above 40k", etc.
 */
function extractPriceFromText(text) {
  var t = (text || "").toLowerCase();
  var min = null, max = null;

  // "under 50k", "within 50000", "below 50k", "budget 50k"
  var mMax = t.match(/(?:under|within|below|less\s*than|max|upto|up\s*to|budget)\s*(?:tk|bdt|৳|taka)?\s*(\d+)\s*k?\b/i);
  if (mMax) {
    max = parseInt(mMax[1], 10);
    if (max < 1000) max *= 1000;
  }

  // "above 30k", "over 30000", "minimum 30k"
  var mMin = t.match(/(?:above|over|more\s*than|min|minimum|at\s*least|from)\s*(?:tk|bdt|৳|taka)?\s*(\d+)\s*k?\b/i);
  if (mMin) {
    min = parseInt(mMin[1], 10);
    if (min < 1000) min *= 1000;
  }

  return { min: min, max: max };
}

/**
 * Main search function — called by the "search_products" tool.
 * Improved with synonym expansion, fuzzy matching, weighted scoring,
 * and proper size/price handling.
 */
function searchProducts(args, userContext) {
  args = args || {};
  var rawQuery   = String(args.query || "").toLowerCase();
  var category   = String(args.category || "").toLowerCase();
  var sizeHint   = String(args.size || "").toLowerCase();
  var sort       = args.sort || "best_match";
  var limit      = Math.max(1, Math.min(8, Number(args.limit) || CONFIG.DEFAULT_RESULT_LIMIT));

  // Expand synonyms in query + category
  var expandedQuery = expandQuery(rawQuery + " " + category);
  var expandedCtx   = userContext ? expandQuery(userContext) : "";

  // Detect product family
  var family = inferFamily(expandedQuery) || inferFamily(expandedCtx);

  // Price from args → natural language fallback
  var minPrice = args.min_price != null ? Number(args.min_price) : null;
  var maxPrice = args.max_price != null ? Number(args.max_price) : null;
  if (minPrice == null && maxPrice == null) {
    var extracted = extractPriceFromText(rawQuery + " " + (userContext || ""));
    if (extracted.min) minPrice = extracted.min;
    if (extracted.max) maxPrice = extracted.max;
  }

  // Intent detection
  var wantsBiggest   = /biggest|largest|max\s*size|max\s*capacity/i.test(rawQuery);
  var wantsCheapest  = /cheapest|lowest\s*price|cheap|affordable|budget/i.test(rawQuery);
  var wantsExpensive = /most\s*expensive|highest\s*price|premium|top\s*tier/i.test(rawQuery);

  // Scope by family
  var scoped = family
    ? catalog.filter(function (p) { return matchesFamily(p, family); })
    : catalog;

  // Tokenize expanded query
  var tokens = tokenize(expandedQuery);

  // Score each product
  var scored = scoped.map(function (p) {
    var score = 0;
    var matchCount = 0;
    var blob = p._blob;

    // — Token matching (exact + fuzzy) —
    for (var i = 0; i < tokens.length; i++) {
      var tk = tokens[i];
      if (blob.indexOf(tk) !== -1) {
        matchCount++;
        // Exact match — longer/rarer tokens are worth more
        score += tk.length > 5 ? 7 : (tk.length > 3 ? 4 : 2);
      } else {
        // Fuzzy match — check against blob words
        var blobWords = blob.split(/[^a-z0-9]+/);
        var threshold = maxEditDist(tk);
        for (var j = 0; j < blobWords.length; j++) {
          if (blobWords[j].length < 3) continue;
          if (editDistance(tk, blobWords[j]) <= threshold) {
            matchCount++;
            score += 2;
            break;
          }
        }
      }
    }

    // Exact multi-word phrase bonus (e.g. "hair dryer" as consecutive phrase)
    if (rawQuery.length > 3 && blob.indexOf(rawQuery) !== -1) {
      score += 40;
    }

    // — Size matching —
    if (sizeHint) {
      var wantedNum = sizeHint.match(/(\d+(?:\.\d+)?)/);
      if (wantedNum) {
        var wanted = parseFloat(wantedNum[1]);
        var actual = p._sizeNum;
        if (actual > 0 && actual === wanted) score += 25;
        else if (actual > 0 && Math.abs(actual - wanted) / Math.max(wanted, 1) < 0.08) score += 15;
        else if (actual > 0) score -= 3;
      } else if (blob.indexOf(sizeHint) !== -1) {
        score += 12;
      }
    }

    // — Price filtering —
    var price = p._priceNum;
    if (minPrice != null && isFinite(price) && price < minPrice) score -= 20;
    if (maxPrice != null && isFinite(price) && price > maxPrice) score -= 25;
    if (maxPrice != null && isFinite(price) && price <= maxPrice) score += 10;

    // — Feature bonuses —
    if (/smart|inverter|no frost|4k|qled|google|android/.test(blob)) score += 1;

    // — Size-intent bonus —
    if (wantsBiggest) score += p._sizeNum * 2;

    return { p: p, score: score, matchCount: matchCount, price: price, sizeNum: p._sizeNum };
  });

  // Filter to positive scores
  var results = scored.filter(function (x) { return x.score > 0; });

  // Priority token-coverage filter: if products match ALL tokens, discard partial-token matches
  if (tokens.length > 1 && results.length > 0) {
    var maxMatches = 0;
    for (var m = 0; m < results.length; m++) {
      if (results[m].matchCount > maxMatches) maxMatches = results[m].matchCount;
    }
    if (maxMatches > 1) {
      var fullMatches = results.filter(function (x) { return x.matchCount >= maxMatches; });
      if (fullMatches.length > 0) results = fullMatches;
    }
  }

  // Nothing matched → return top items in family by price
  if (!results.length && scoped.length) {
    results = scored.map(function (x) {
      return { p: x.p, score: 1, price: x.price, sizeNum: x.sizeNum };
    });
  }

  // Sort
  if (wantsBiggest) {
    results.sort(function (a, b) { return b.sizeNum - a.sizeNum || b.price - a.price; });
  } else if (wantsCheapest || sort === "price_low") {
    results.sort(function (a, b) { return a.price - b.price; });
  } else if (wantsExpensive || sort === "price_high") {
    results.sort(function (a, b) { return b.price - a.price; });
  } else {
    results.sort(function (a, b) { return b.score - a.score || a.price - b.price; });
  }

  // Budget items first when maxPrice set
  if (maxPrice != null) {
    var inBudget  = results.filter(function (x) { return isFinite(x.price) && x.price <= maxPrice; });
    var outBudget = results.filter(function (x) { return !(isFinite(x.price) && x.price <= maxPrice); });
    results = inBudget.concat(outBudget);
  }

  // Deduplicate by product name
  var seen = {};
  var unique = [];
  for (var i = 0; i < results.length; i++) {
    var key = results[i].p.product_name;
    if (!seen[key]) {
      seen[key] = true;
      unique.push(results[i]);
    }
  }

  // Build compact output
  var products = unique.slice(0, limit).map(function (x) {
    return {
      product_name:  x.p.product_name,
      product_link:  getProductLink(x.p),
      image:         x.p.image,
      size:          x.p.size || "",
      price:         x.p.price || "",
      category:      x.p._normCat
    };
  });

  return {
    count:    products.length,
    products: products,
    family:   family,
    note:     products.length
      ? "Show these products to the user. Do NOT list them in text."
      : "No products matched. Ask the user to broaden or adjust their search."
  };
}

// ── Chat History Management ──────────────────────────────────────

var chatHistory = [
  {
    role: "system",
    content:
      "You are Singer Bangladesh's friendly product advisor inside a tiny 300×250 banner chat.\n" +
      "Your job: help the user find the right Singer or Beko product through short, natural conversation.\n\n" +
      "RULES — follow these strictly:\n" +
      "1. Keep EVERY reply to 1 short sentence (max ~20 words). Be warm and concise.\n" +
      "2. NEVER invent products. ALWAYS use the search_products tool to find real products.\n" +
      "3. OFF-TOPIC: If the user asks about anything unrelated to Singer BD products or home appliances " +
      "(e.g. coding, math, general knowledge, weather, politics, other brands), DO NOT answer. " +
      "Reply only: \"I'm your Singer BD product advisor! I can help you find TVs, Fridges, ACs, Washers & more.\"\n" +
      "4. Ask AT MOST ONE clarifying question using ask_user. Always provide 2–4 quick-reply chip options.\n" +
      "5. CRITICAL: As soon as the user selects or specifies any detail (like size, capacity, type, or budget), " +
      "you MUST IMMEDIATELY call search_products. Do NOT ask follow-up questions when you have enough info.\n" +
      "6. NEVER invent or pass min_price/max_price UNLESS the user explicitly stated a price amount.\n" +
      "7. After search_products returns results, say ONE plain sentence like \"Here are the best options for you!\" " +
      "Never list product names, prices, links, markdown, or images — the UI renders product cards automatically.\n" +
      "8. If the user says something very generic like just a category (\"TV\", \"AC\"), call ask_user with relevant options:\n" +
      "   - TV: [\"32 Inch\", \"43 Inch\", \"55 Inch\", \"4K Smart\"]\n" +
      "   - Fridge/Refrigerator: [\"Frost\", \"No Frost\", \"Freezer\", \"Side by Side\"]\n" +
      "   - AC: [\"1 Ton\", \"1.5 Ton\", \"2 Ton\", \"Inverter\"]\n" +
      "   - Washer: [\"7 KG\", \"8 KG\", \"10 KG\", \"Front Load\"]\n"
  }
];

/** Collect all user messages for context (used by search as extra signal) */
function getFullUserContext() {
  return chatHistory
    .filter(function (m) { return m.role === "user"; })
    .map(function (m) { return m.content; })
    .join(" ");
}

/**
 * Trim chat history for the OpenAI API call.
 * Keeps the system prompt + the last N non-system messages.
 * Never breaks a tool_call / tool_result pair.
 */
function trimHistoryForAPI() {
  var system = chatHistory[0]; // system prompt — always first
  var rest = chatHistory.slice(1);

  if (rest.length <= CONFIG.MAX_HISTORY_MESSAGES) {
    return chatHistory;
  }

  // Find a safe cut point — don't cut in the middle of a tool exchange.
  // Walk backward from the trim target to find a user or assistant message
  // that isn't a tool result.
  var cutIdx = rest.length - CONFIG.MAX_HISTORY_MESSAGES;
  while (cutIdx < rest.length && rest[cutIdx].role === "tool") {
    cutIdx++;
  }

  var trimmed = rest.slice(cutIdx);
  return [system].concat(trimmed);
}

// ── OpenAI Integration: Tool Definitions ─────────────────────────

var TOOLS = [
  {
    type: "function",
    function: {
      name: "ask_user",
      description:
        "Ask the user ONE short clarifying question before recommending products. " +
        "You MUST supply 2–4 short quick-reply chip labels in the options array. " +
        "Only use this ONCE per conversation turn — never ask twice in a row.",
      parameters: {
        type: "object",
        properties: {
          question: {
            type: "string",
            description: "One short question for the user (max 15 words)"
          },
          options: {
            type: "array",
            items: { type: "string" },
            description: "REQUIRED: 2 to 4 short quick-reply chip labels, e.g. [\"6 KG\", \"8 KG\", \"Front Load\"]"
          }
        },
        required: ["question", "options"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "search_products",
      description:
        "Search the Singer BD product catalog and return matching products. " +
        "Call this as soon as you know what the user wants. " +
        "The results are rendered as product cards by the UI — do NOT list them in text.",
      parameters: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "Free-text search like '43 inch smart tv' or 'no frost refrigerator 300L'"
          },
          category: {
            type: "string",
            description: "Category hint: television, refrigerator, air conditioner, washing machine, kitchen, sewing, gadgets"
          },
          min_price: {
            type: "number",
            description: "Minimum price in BDT. ONLY set if user explicitly stated a minimum price."
          },
          max_price: {
            type: "number",
            description: "Maximum price in BDT. ONLY set if user explicitly stated a maximum price."
          },
          size: {
            type: "string",
            description: "Size/capacity hint like '43 Inch', '260 L', '1.5 Ton', '8 KG'"
          },
          sort: {
            type: "string",
            enum: ["best_match", "price_low", "price_high"],
            description: "Ranking preference. Default: best_match"
          },
          limit: {
            type: "integer",
            description: "Max products to return (1–8). Default: 6"
          }
        },
        required: ["query"]
      }
    }
  }
];

/** Call OpenAI Chat Completions API */
async function callOpenAI(messages) {
  var controller = new AbortController();
  var timeoutId = setTimeout(function () { controller.abort(); }, CONFIG.API_TIMEOUT);

  var res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + OPENAI_API_KEY
    },
    signal: controller.signal,
    body: JSON.stringify({
      model:       CONFIG.MODEL,
      messages:    messages,
      tools:       TOOLS,
      tool_choice: "auto",
      temperature: CONFIG.TEMPERATURE,
      max_tokens:  CONFIG.MAX_TOKENS
    })
  });

  clearTimeout(timeoutId);
  if (!res.ok) throw new Error("OpenAI HTTP " + res.status);
  var data = await res.json();
  return data.choices && data.choices[0] ? data.choices[0].message : null;
}

/** Execute a tool call locally */
function runTool(name, args) {
  if (name === "ask_user") {
    return {
      ok: true,
      question: args.question || "Could you share a bit more?",
      options: Array.isArray(args.options) ? args.options.slice(0, 5) : []
    };
  }
  if (name === "search_products") {
    var ctx = getFullUserContext();
    return searchProducts(args || {}, ctx);
  }
  return { ok: false, error: "Unknown tool: " + name };
}

// ── Fallback Chips Inference ─────────────────────────────────────

/**
 * Generate smart quick-reply chips when GPT's ask_user didn't provide them.
 * Derives available sizes from the catalog for the detected family.
 */
function inferFallbackChips(replyText, userText) {
  // Try to extract options from reply text like "(e.g. 32, 43, 55)"
  var egMatch = (replyText || "").match(/\((?:e\.g\.|example|such as)\s*([^)]*)\)/i);
  if (egMatch && egMatch[1]) {
    var extracted = egMatch[1]
      .split(/[,/|]+/)
      .map(function (s) { return s.trim().replace(/^or\s+/i, ""); })
      .filter(function (s) { return s.length > 0 && s.length <= 15; });
    if (extracted.length >= 2) return extracted.slice(0, 5);
  }

  // Detect family from user input
  var userFamily = inferFamily(userText || "");
  if (!userFamily) {
    return ["TV", "Fridge", "AC", "Washer"];
  }

  // Pull real sizes from catalog for this family
  var sizeSeen = {};
  var realSizes = [];
  for (var i = 0; i < catalog.length; i++) {
    var p = catalog[i];
    if (!matchesFamily(p, userFamily)) continue;
    var sz = (p.size || "").trim();
    var m = sz.match(/(\d+(?:\.\d+)?\s*(?:kg|inch|ton|l|ltr|liter))/i);
    var label = m ? m[0].toUpperCase() : null;
    if (label && label.length <= 12 && !sizeSeen[label.toLowerCase()]) {
      sizeSeen[label.toLowerCase()] = true;
      realSizes.push(label);
    }
  }

  realSizes.sort(function (a, b) { return (parseFloat(a) || 0) - (parseFloat(b) || 0); });
  if (realSizes.length >= 2) return realSizes.slice(0, 5);

  // Hardcoded fallbacks per family
  if (userFamily === "washing")      return ["7 KG", "8 KG", "9 KG", "10 KG"];
  if (userFamily === "tv")           return ["32 Inch", "43 Inch", "50 Inch", "55 Inch"];
  if (userFamily === "refrigerator") return ["Frost", "No Frost", "Freezer"];
  if (userFamily === "ac")           return ["1 Ton", "1.5 Ton", "2 Ton"];

  return ["TV", "Fridge", "AC", "Washer"];
}

// ── Agent Loop ───────────────────────────────────────────────────

/**
 * Main agent turn: sends user message to OpenAI, processes tool calls,
 * and returns a structured response with reply + products + options.
 */
async function runAgentTurn(userText) {
  chatHistory.push({ role: "user", content: userText });

  // Trim history before sending to OpenAI (saves tokens)
  var apiMessages = trimHistoryForAPI();
  var message = await callOpenAI(apiMessages);

  var guard = 0;
  var lastProducts = [];
  var askPayload = null;

  while (guard < CONFIG.MAX_AGENT_LOOPS) {
    guard++;
    var toolCalls = (message && message.tool_calls) || [];

    // ── No tool calls: return the reply ──
    if (!toolCalls.length) {
      var replyText = ((message && message.content) || "").trim();

      // Detect conversational / question responses — includes greetings & help phrases
      var isQuestion = /\?$/.test(replyText);
      var isConversational = /(what|which|how|looking for|preference|help|hi|hello|hey|sure|great|of course|can i|tell me|let me|i can|i.ll)/i.test(replyText);

      // Only auto-search if the user input actually mentions a product family.
      // "hi", "hello", "thanks" etc. should never trigger a product search.
      var userMentionsProduct = inferFamily(userText) !== null;

      if (isQuestion || isConversational || askPayload) {
        if (!replyText) replyText = (askPayload && askPayload.question) || "What type of product are you looking for?";
        chatHistory.push({ role: "assistant", content: replyText });
        var options = (askPayload && askPayload.options) || [];
        // Only show category chips for truly generic replies (no product family detected)
        if (!options.length) options = inferFallbackChips(replyText, userText);
        return { reply: replyText, products: [], options: options };
      }

      // Auto-search fallback: only when user clearly asked about a product
      if (!lastProducts.length && userMentionsProduct) {
        var autoSearch = searchProducts({ query: userText }, getFullUserContext());
        if (autoSearch && autoSearch.products && autoSearch.products.length) {
          lastProducts = autoSearch.products;
        }
      }

      replyText = lastProducts.length
        ? "Here are the best matches for you."
        : (replyText || "How can I help you choose a Singer product?");
      chatHistory.push({ role: "assistant", content: replyText });

      return {
        reply: replyText,
        products: lastProducts,
        options: lastProducts.length ? [] : inferFallbackChips(replyText, userText)
      };
    }

    // ── Process tool calls ──
    chatHistory.push({
      role: "assistant",
      content: message.content || null,
      tool_calls: toolCalls
    });

    for (var i = 0; i < toolCalls.length; i++) {
      var call = toolCalls[i];
      var args = {};
      try { args = JSON.parse((call.function && call.function.arguments) || "{}"); }
      catch (e) { args = {}; }

      var result = runTool(call.function && call.function.name, args);

      if (call.function && call.function.name === "ask_user") askPayload = result;
      if (call.function && call.function.name === "search_products" && Array.isArray(result.products)) {
        lastProducts = result.products;
      }

      chatHistory.push({
        role: "tool",
        tool_call_id: call.id,
        content: JSON.stringify(result)
      });
    }

    // If both ask_user AND search_products were called, prefer products
    if (lastProducts.length && askPayload) {
      askPayload = null; // products take priority — show results, not another question
    }

    // If ask_user was called (without products), return the question immediately
    if (askPayload) {
      var q = askPayload.question;
      chatHistory.push({ role: "assistant", content: q });
      var opts = askPayload.options || [];
      if (!opts.length) opts = inferFallbackChips(q, userText);
      return { reply: q, products: [], options: opts };
    }

    // Tool results provided — call OpenAI again for a natural response
    apiMessages = trimHistoryForAPI();
    message = await callOpenAI(apiMessages);
  }

  // Guard limit reached — return whatever we have
  if (lastProducts.length) {
    var fallbackReply = "Here are the best matches for you.";
    chatHistory.push({ role: "assistant", content: fallbackReply });
    return { reply: fallbackReply, products: lastProducts, options: [] };
  }
  return {
    reply: "Here are some matching Singer products for you.",
    products: [],
    options: ["TV", "Fridge", "AC", "Washer"]
  };
}

// ── UI Rendering ─────────────────────────────────────────────────

function appendMessage(content, sender) {
  var msgDiv = document.createElement("div");
  msgDiv.className = "msg " + sender;
  msgDiv.innerHTML = content;
  chatContainer.appendChild(msgDiv);
  chatContainer.scrollTop = chatContainer.scrollHeight;
  return msgDiv;
}

function showTypingIndicator() {
  var id = "typing-" + Date.now();
  var typingDiv = document.createElement("div");
  typingDiv.className = "msg bot typing-indicator";
  typingDiv.id = id;
  typingDiv.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
  chatContainer.appendChild(typingDiv);
  chatContainer.scrollTop = chatContainer.scrollHeight;
  return id;
}

function removeTypingIndicator(id) {
  var el = document.getElementById(id);
  if (el) el.remove();
}

/**
 * Strip markdown, links, product lists from GPT reply.
 * The UI already shows product cards — we only want a clean sentence.
 */
function sanitizeBotReply(reply, hasProducts) {
  var text = String(reply || "").trim();
  text = text.replace(/!\[[^\]]*\]\([^)]+\)/g, "");       // remove images
  text = text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");    // inline links → text only
  text = text.replace(/https?:\/\/\S+/gi, "");             // raw URLs
  text = text.replace(/[*_`#>•]+/g, " ");                  // markdown chars
  text = text.replace(/\s*\[\s*["'][^"']*["'][\s\S]*\]/g, ""); // JSON arrays
  text = text.replace(/\s*\[\s*[^\]]*\]/g, "");            // bracket lists
  text = text.replace(/\s+/g, " ").trim();

  if (hasProducts) {
    var firstSentence = text.split(/(?<=[.!?])\s+/)[0] || text;
    if (
      !firstSentence ||
      firstSentence.length > 120 ||
      /\b(singer\s*\|)|৳|bdt\s*\d/i.test(firstSentence) ||
      /^\d+[).\]]/.test(firstSentence)
    ) {
      return "Here are the best matches for you.";
    }
    return firstSentence;
  }
  return text || "How can I help you choose a Singer product?";
}

function renderProductCard(product, isBest) {
  var fullName = escapeHtml(product.product_name);
  var name = escapeHtml(shortProductName(product.product_name));
  var size = escapeHtml(product.size || "");
  var price = escapeHtml(product.price || "");
  var img = escapeHtml(product.image || "");
  var url = escapeHtml(getProductLink(product));
  var badge = isBest
    ? '<span class="best-badge" title="Best for you">Best for you</span>'
    : "";

  return (
    '<div class="product-card' + (isBest ? " best" : "") + '">' +
    '<div class="product-img-box">' +
    '<img src="' + img + '" alt="' + fullName + '" referrerpolicy="no-referrer" />' +
    badge +
    "</div>" +
    '<div class="product-details">' +
    '<div class="product-title" title="' + fullName + '">' + name + "</div>" +
    '<div class="product-meta"><span class="product-price">' + price +
    '</span><span class="product-size">' + size + "</span></div>" +
    '<a href="' + url + '" target="_blank" rel="noopener noreferrer" class="msg-btn">Buy ↗</a>' +
    "</div></div>"
  );
}

function renderChips(options) {
  if (!options || !options.length) return "";
  return (
    '<div class="quick-replies">' +
    options
      .map(function (label) {
        var safe = escapeHtml(label);
        return (
          '<button type="button" class="quick-chip" onclick="sendQuickReply(\'' +
          safe.replace(/'/g, "\\'") +
          "')\">" +
          safe +
          "</button>"
        );
      })
      .join("") +
    "</div>"
  );
}

function enableDragToScroll(rail) {
  if (!rail || rail.dataset.dragEnabled) return;
  rail.dataset.dragEnabled = "true";

  var isDown = false, startX = 0, scrollLeft = 0;
  var isDragging = false, lastX = 0, velocity = 0, lastTime = 0;
  var tween = null;

  rail.addEventListener("mousedown", function (e) {
    if (e.target.closest("a, button")) return;
    if (tween) tween.kill();
    isDown = true;
    isDragging = false;
    rail.style.cursor = "grabbing";
    startX = e.pageX - rail.offsetLeft;
    scrollLeft = rail.scrollLeft;
    lastX = e.pageX;
    lastTime = Date.now();
    velocity = 0;
  });

  rail.addEventListener("mouseleave", function () {
    if (!isDown) return;
    isDown = false;
    rail.style.cursor = "grab";
    applyMomentum();
  });

  rail.addEventListener("mouseup", function () {
    if (!isDown) return;
    isDown = false;
    rail.style.cursor = "grab";
    applyMomentum();
    setTimeout(function () { isDragging = false; }, 50);
  });

  rail.addEventListener("mousemove", function (e) {
    if (!isDown) return;
    e.preventDefault();
    var x = e.pageX - rail.offsetLeft;
    var walk = (x - startX) * 1.4;
    if (Math.abs(walk) > 4) isDragging = true;
    var now = Date.now();
    var dt = now - lastTime;
    if (dt > 0) {
      velocity = (e.pageX - lastX) / dt;
      lastX = e.pageX;
      lastTime = now;
    }
    rail.scrollLeft = scrollLeft - walk;
  });

  function applyMomentum() {
    if (Math.abs(velocity) > 0.08) {
      var maxScroll = rail.scrollWidth - rail.clientWidth;
      var targetScroll = Math.min(maxScroll, Math.max(0, rail.scrollLeft - velocity * 180));
      tween = gsap.to(rail, {
        scrollLeft: targetScroll,
        duration: 0.65,
        ease: "power2.out"
      });
    }
  }

  var links = rail.querySelectorAll("a");
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function (e) {
      if (isDragging) e.preventDefault();
    });
  }
}

function renderAgentResponse(result) {
  var products = result.products;
  var options = result.options;
  var reply = sanitizeBotReply(result.reply, !!(products && products.length));
  var html = "<p>" + escapeHtml(reply) + "</p>";

  if (products && products.length) {
    html +=
      '<div class="product-rail" role="list">' +
      products.map(function (p, i) { return renderProductCard(p, i === 0); }).join("") +
      "</div>";
    html +=
      '<div class="quick-replies" style="margin-top:6px"><button type="button" class="quick-chip" onclick="resetChat()">Start over</button></div>';
  } else {
    html += renderChips(options);
  }

  appendMessage(html, "bot");

  requestAnimationFrame(function () {
    var bots = chatContainer.querySelectorAll(".msg.bot");
    var last = bots[bots.length - 1];
    if (!last) return;
    var maxScroll = chatContainer.scrollHeight - chatContainer.clientHeight;
    chatContainer.scrollTop = Math.min(Math.max(last.offsetTop - 4, 0), Math.max(maxScroll, 0));

    var rails = chatContainer.querySelectorAll(".product-rail");
    for (var r = 0; r < rails.length; r++) {
      enableDragToScroll(rails[r]);
    }
  });
}

// ── Local Fallback ───────────────────────────────────────────────

function localFallback(userText) {
  var family = inferFamily(userText);
  var result = searchProducts({ query: userText, limit: 6, sort: "best_match" }, userText);
  if (result.products.length && family) {
    return {
      reply: "Here are matching Singer products based on what you said:",
      products: result.products,
      options: []
    };
  }
  return {
    reply: "I'm your Singer BD product advisor! I can help you find Singer TVs, Fridges, ACs, and Washers.",
    products: [],
    options: ["TV", "Fridge", "AC", "Washer"]
  };
}

// ── Entry Points ─────────────────────────────────────────────────

function handleKeyDown(event) {
  if (event.key === "Enter") sendMessage();
}

function sendQuickReply(text) {
  userInput.value = text;
  sendMessage();
}

function disableQuickReplies() {
  chatContainer.querySelectorAll(".quick-chip").forEach(function (btn) {
    btn.disabled = true;
    btn.style.opacity = "0.55";
    btn.style.pointerEvents = "none";
  });
}

async function sendMessage() {
  var text = userInput.value.trim();
  if (!text) return;

  disableQuickReplies();
  appendMessage(escapeHtml(text), "user");
  userInput.value = "";

  var typingId = showTypingIndicator();
  try {
    var result = await runAgentTurn(text);
    removeTypingIndicator(typingId);
    renderAgentResponse(result);
  } catch (err) {
    console.warn("Agent error:", err);
    removeTypingIndicator(typingId);
    renderAgentResponse(localFallback(text));
  }
}

function resetChat() {
  chatHistory.splice(1); // keep system prompt
  appendMessage(
    "<p>Sure — let's start again. What do you need?</p>" +
      renderChips(["TV", "Fridge", "AC", "Washer"]),
    "bot"
  );
}

// ── Initialization ───────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", async function () {
  gsap.from("#banner", { duration: 0.5, opacity: 0, scale: 0.96, ease: "power2.out" });
  try {
    var resp = await fetch("./products.json");
    if (resp.ok) {
      var raw = await resp.json();
      catalog = preprocessCatalog(raw);
      console.log("[Singer Chatbot] Loaded " + catalog.length + " products");
    }
  } catch (e) {
    console.warn("[Singer Chatbot] Failed to load catalog:", e);
    catalog = [];
  }
});
