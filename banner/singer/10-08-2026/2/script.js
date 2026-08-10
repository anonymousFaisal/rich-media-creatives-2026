const OPENAI_API_KEY = "YOUR_OPENAI_API_KEY";

const chatContainer = document.getElementById("chatContainer");
const userInput = document.getElementById("userInput");

const chatHistory = [
  {
    role: "system",
    content: `You are Singer Bangladesh product advisor inside a tiny 300x250 banner chat.
Your job: help the user find the best product by asking at most 1 short clarifying question, then showing products immediately.

Rules:
- Keep every reply to 1 short sentence (max ~15 words).
- Do NOT invent products. Always use tools.
- OFF-TOPIC REMINDER: If the user asks about anything unrelated to Singer BD products or home appliances (e.g. coding, math, general knowledge, weather, politics, or other brands), DO NOT answer the off-topic prompt. Kindly remind them: "I'm your Singer BD product advisor! I can help you find Singer TVs, Fridges, ACs, and Washers."
- Ask AT MOST ONE clarifying question using ask_user with 2 to 4 quick-reply chip options.
- CRITICAL: As soon as the user selects or specifies any detail (like capacity "10 KG", size, or type), or after 1 question, you MUST IMMEDIATELY call search_products to show product cards! Do NOT ask follow-up questions when matching products exist.
- NEVER invent or pass min_price or max_price budget limits unless the user explicitly stated a price amount.
- Examples of ask_user options:
  * For Washing Machine / Washer: ["6 KG", "7 KG", "8 KG", "10 KG"]
  * For TV: ["32 Inch", "43 Inch", "55 Inch", "4K Smart"]
  * For Refrigerator: ["Frost", "No Frost", "Under 50k", "Deep Freezer"]
  * For AC: ["1 Ton", "1.5 Ton", "2 Ton", "Inverter"]
- After search_products: reply with ONLY one plain sentence like "Here are the best matches for you." Never list products, prices, links, markdown, or images — the UI already shows product cards.`
  }
];

const TOOLS = [
  {
    type: "function",
    function: {
      name: "ask_user",
      description:
        "Ask the user a clarifying question before recommending products. MANDATORY: ALWAYS supply 2-4 short quick-reply chip labels in the options array.",
      parameters: {
        type: "object",
        properties: {
          question: {
            type: "string",
            description: "One short question for the user"
          },
          options: {
            type: "array",
            items: { type: "string" },
            description: "REQUIRED: 2 to 4 short quick-reply chip labels for the user to click, e.g. ['6 KG', '8 KG', 'Front Load', 'Top Load']"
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
        "Search Singer BD catalog and return matching products to recommend. Call this when ready to show products.",
      parameters: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "Free-text search like '43 inch smart tv' or 'no frost refrigerator'"
          },
          category: {
            type: "string",
            description:
              "Optional category hint: television, refrigerator, air conditioner, washing machine, kitchen, sewing, gadgets"
          },
          min_price: {
            type: "number",
            description: "Minimum price in BDT. DO NOT set unless user explicitly requested a minimum price."
          },
          max_price: {
            type: "number",
            description: "Maximum price in BDT. DO NOT set unless user explicitly requested a maximum price."
          },
          size: {
            type: "string",
            description: "Size/capacity hint like 43 Inch, 260 L, 1.5 Ton, 8 KG"
          },
          sort: {
            type: "string",
            enum: ["best_match", "price_low", "price_high"],
            description: "Ranking preference"
          },
          limit: {
            type: "integer",
            description: "Max products to return (1-8)"
          }
        },
        required: ["query"]
      }
    }
  }
];

const EMBEDDED_CATALOG = [];

document.addEventListener("DOMContentLoaded", async () => {
  gsap.from("#banner", { duration: 0.5, opacity: 0, scale: 0.96, ease: "power2.out" });
  try {
    const resp = await fetch("./products.json");
    fullCatalog = resp.ok ? await resp.json() : EMBEDDED_CATALOG;
  } catch (e) {
    fullCatalog = EMBEDDED_CATALOG;
  }
});

function handleKeyDown(event) {
  if (event.key === "Enter") sendMessage();
}

function sendQuickReply(text) {
  userInput.value = text;
  sendMessage();
}

function disableQuickReplies() {
  chatContainer.querySelectorAll(".quick-chip").forEach((btn) => {
    btn.disabled = true;
    btn.style.opacity = "0.55";
    btn.style.pointerEvents = "none";
  });
}

function getCatalog() {
  return fullCatalog && fullCatalog.length ? fullCatalog : EMBEDDED_CATALOG;
}

function parsePrice(price) {
  if (!price) return Number.POSITIVE_INFINITY;
  const n = String(price).replace(/[^\d]/g, "");
  return n ? Number(n) : Number.POSITIVE_INFINITY;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function shortProductName(name) {
  const parts = String(name || "")
    .split("|")
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length >= 2) return parts.slice(1).join(" | ");
  return name || "";
}

function getProductLink(product) {
  let link = "https://www.singerbd.com";
  if (product.product_link) link = product.product_link;
  else if (product.url) link = product.url;
  else if (product.link) link = product.link;
  else {
    const parts = (product.product_name || "").split("|");
    const modelCode = (parts[parts.length - 1] || "").trim();
    if (modelCode) {
      link = "https://www.singerbd.com/catalogsearch/result/?q=" + encodeURIComponent(modelCode);
    }
  }

  const utm = "utm_source=chatgpt.com";
  return link + (link.indexOf("?") !== -1 ? "&" : "?") + utm;
}

function compactProduct(p) {
  return {
    product_name: p.product_name,
    product_link: getProductLink(p),
    image: p.image,
    size: p.size || "",
    price: p.price || "",
    catgory: p.catgory || "",
    price_value: parsePrice(p.price)
  };
}

function inferCategoryFamily(category, query) {
  const blob = ((category || "") + " " + (query || "")).toLowerCase();
  if (/(tv|television|televis|qled|google tv|android tv|led tv|smart tv|telly)/.test(blob)) return "tv";
  if (/(fridge|refrigerator|refrigerat|frige|freezer|frost|deep freez)/.test(blob)) return "refrigerator";
  if (/(^|\b)ac\b|air.?cond|aircon|inverter ac|air solution/.test(blob)) return "ac";
  if (/(wash|washer|wasing|waser|laundry|top load|front load)/.test(blob)) return "washing";
  if (/(oven|microwave|micro wave|air fryer|kitchen|grill)/.test(blob)) return "kitchen";
  if (/sewing/.test(blob)) return "sewing";
  return null;
}

function matchesFamily(product, family) {
  if (!family) return true;
  const cat = (product.catgory || "").toLowerCase();
  const name = (product.product_name || "").toLowerCase();
  const blob = cat + " " + name;
  if (family === "tv") return /(television|\btv\b)/.test(blob);
  if (family === "refrigerator") return /(refrigerator|freezer|frost)/.test(blob);
  if (family === "ac") {
    if (/(fan|room heater|heater)/.test(blob)) return false;
    return /(air conditioner|air-conditioner|\bac\b)/.test(blob);
  }
  if (family === "washing") return /(washing|washer)/.test(blob);
  if (family === "kitchen") return /(kitchen|oven|microwave|air fryer)/.test(blob);
  if (family === "sewing") return /sewing/.test(blob);
  return true;
}

function extractNumericSize(product) {
  const sz = String(product.size || "").trim();
  const nm = String(product.product_name || "").trim();
  const match = (sz + " " + nm).match(/(\d+(?:\.\d+)?)\s*(?:inch|'|"|kg|ton|l|liter|ltr)?/i);
  return match ? parseFloat(match[1]) : 0;
}

function getFullUserContext(currentInput) {
  const userTexts = (typeof chatHistory !== "undefined" && Array.isArray(chatHistory))
    ? chatHistory.filter((m) => m.role === "user").map((m) => m.content)
    : [];
  if (currentInput && userTexts[userTexts.length - 1] !== currentInput) {
    userTexts.push(currentInput);
  }
  return userTexts.join(" ");
}

function searchProductsTool(args) {
  args = args || {};
  let query = String(args.query || "").toLowerCase();
  const category = String(args.category || "").toLowerCase();
  const size = String(args.size || "").toLowerCase();
  const minPrice = args.min_price != null ? Number(args.min_price) : null;
  const maxPrice = args.max_price != null ? Number(args.max_price) : null;
  const sort = args.sort || "best_match";
  const limit = Math.max(1, Math.min(8, Number(args.limit) || 6));
  const list = getCatalog();

  const fullContext = getFullUserContext(query);
  const family = inferCategoryFamily(category, query) || inferCategoryFamily("", fullContext);
  if (family && query.indexOf(family) === -1) {
    query = query + " " + family;
  }

  const tokens = query.split(/[^a-z0-9.]+/).filter((t) => t.length > 1);

  const wantsBiggest = /(biggest|largest|max size|max capacity|highest size|top size|huge)/i.test(query);
  const wantsCheapest = /(cheapest|lowest price|cheap|affordable|budget)/i.test(query);
  const wantsExpensive = /(most expensive|highest price|costliest|premium|top tier)/i.test(query);

  const scoped = family ? list.filter((p) => matchesFamily(p, family)) : list;

  const scored = scoped.map((p) => {
    const name = (p.product_name || "").toLowerCase();
    const cat = (p.catgory || "").toLowerCase();
    const sz = (p.size || "").toLowerCase();
    const blob = name + " " + cat + " " + sz;
    const price = parsePrice(p.price);
    const numSize = extractNumericSize(p);
    let score = 5;

    for (let i = 0; i < tokens.length; i++) {
      if (blob.indexOf(tokens[i]) !== -1) score += 4;
    }

    if (wantsBiggest) score += numSize * 2;

    if (size) {
      const num = size.match(/(\d+(?:\.\d+)?)/);
      if (num && (sz.indexOf(num[1]) !== -1 || name.indexOf(num[1]) !== -1)) score += 20;
      else if (sz.indexOf(size) !== -1 || name.indexOf(size) !== -1) score += 12;
      else score -= 8;
    }

    if (minPrice != null && Number.isFinite(price) && price < minPrice) score -= 16;
    if (maxPrice != null && Number.isFinite(price) && price > maxPrice) score -= 20;
    if (maxPrice != null && Number.isFinite(price) && price <= maxPrice) score += 14;
    if (/(smart|inverter|no frost|4k|qled|google|android)/.test(blob)) score += 2;

    return { p: p, score: score, price: price, numSize: numSize };
  });

  let ranked = scored.filter((x) => x.score > 0);
  if (!ranked.length) {
    ranked = scored
      .map((x) => ({ p: x.p, score: 1, price: x.price, numSize: x.numSize }))
      .sort((a, b) => a.price - b.price);
  }

  if (wantsBiggest) {
    ranked.sort((a, b) => b.numSize - a.numSize || b.price - a.price);
  } else if (wantsCheapest || sort === "price_low") {
    ranked.sort((a, b) => a.price - b.price);
  } else if (wantsExpensive || sort === "price_high") {
    ranked.sort((a, b) => b.price - a.price);
  } else {
    ranked.sort((a, b) => b.score - a.score || a.price - b.price);
  }

  // Prefer in-budget items first when budget exists
  if (maxPrice != null) {
    const inBudget = ranked.filter((x) => Number.isFinite(x.price) && x.price <= maxPrice);
    const outBudget = ranked.filter((x) => !(Number.isFinite(x.price) && x.price <= maxPrice));
    ranked = inBudget.concat(outBudget);
  }

  const products = ranked.slice(0, limit).map((x) => compactProduct(x.p));
  return {
    count: products.length,
    products: products,
    family: family,
    note: products.length
      ? "Use these exact products for recommendation."
      : "No products matched. Ask the user to adjust filters."
  };
}

function runTool(name, args) {
  if (name === "ask_user") {
    return {
      ok: true,
      question: args.question || "Could you share a bit more?",
      options: Array.isArray(args.options) ? args.options.slice(0, 5) : []
    };
  }
  if (name === "search_products") return searchProductsTool(args || {});
  return { ok: false, error: "Unknown tool: " + name };
}

async function callOpenAI(messages) {
  const controller = new AbortController();
  const timeoutId = setTimeout(function () {
    controller.abort();
  }, 20000);

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + OPENAI_API_KEY
    },
    signal: controller.signal,
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: messages,
      tools: TOOLS,
      tool_choice: "auto",
      temperature: 0.4,
      max_tokens: 220
    })
  });

  clearTimeout(timeoutId);
  if (!res.ok) throw new Error("OpenAI HTTP " + res.status);
  const data = await res.json();
  return data.choices && data.choices[0] ? data.choices[0].message : null;
}

function inferFallbackChips(replyText, userText) {
  const userStr = (userText || "").trim().toLowerCase();
  const text = (replyText || "").trim();

  const egMatch = text.match(/\((?:e\.g\.|example|such as)\s*([^)]*)\)/i);
  if (egMatch && egMatch[1]) {
    const extracted = egMatch[1]
      .split(/[,/|]+/)
      .map(function (s) { return s.trim().replace(/^or\s+/i, ""); })
      .filter(function (s) { return s.length > 0 && s.length <= 15; });
    if (extracted.length >= 2) return extracted.slice(0, 5);
  }

  // Evaluate product category family strictly from user input
  const userFamily = inferCategoryFamily("", userStr);
  if (!userFamily) {
    return ["TV", "Fridge", "AC", "Washer"];
  }

  const list = getCatalog();
  const scoped = list.filter(function (p) { return matchesFamily(p, userFamily); });

  const sizeSeen = {};
  const realSizes = [];
  scoped.forEach(function (p) {
    const sz = (p.size || "").trim();
    const m = sz.match(/(\d+(?:\.\d+)?\s*(?:kg|inch|ton|l|ltr|liter))/i);
    const label = m ? m[0].toUpperCase() : null;
    if (label && label.length <= 12 && !sizeSeen[label.toLowerCase()]) {
      sizeSeen[label.toLowerCase()] = true;
      realSizes.push(label);
    }
  });

  realSizes.sort(function (a, b) { return (parseFloat(a) || 0) - (parseFloat(b) || 0); });
  if (realSizes.length >= 2) return realSizes.slice(0, 5);

  if (userFamily === "washing") return ["7 KG", "8 KG", "9 KG", "10 KG"];
  if (userFamily === "tv") return ["32 Inch", "43 Inch", "50 Inch", "55 Inch"];
  if (userFamily === "refrigerator") return ["Frost", "No Frost", "Deep Freezer"];
  if (userFamily === "ac") return ["1 Ton", "1.5 Ton", "2 Ton"];

  return ["TV", "Fridge", "AC", "Washer"];
}

async function runAgentTurn(userText) {
  chatHistory.push({ role: "user", content: userText });

  let message = await callOpenAI(chatHistory);
  let guard = 0;
  let lastProducts = [];
  let askPayload = null;

  while (guard < 4) {
    guard += 1;
    const toolCalls = (message && message.tool_calls) || [];

    if (!toolCalls.length) {
      let replyText = ((message && message.content) || "").trim();
      const isQuestion = /\?$/.test(replyText) || /(what|which|how|looking for|preference)/i.test(replyText);

      if (isQuestion || askPayload) {
        if (!replyText) replyText = (askPayload && askPayload.question) || "What type of product are you looking for?";
        chatHistory.push({ role: "assistant", content: replyText });
        let options = (askPayload && askPayload.options) || [];
        if (!options.length) {
          options = inferFallbackChips(replyText, userText);
        }
        return {
          reply: replyText,
          products: [],
          options: options
        };
      }

      if (!lastProducts.length) {
        const autoSearch = searchProductsTool({ query: userText });
        if (autoSearch && autoSearch.products && autoSearch.products.length) {
          lastProducts = autoSearch.products;
        }
      }

      replyText = lastProducts.length ? "Here are the best matches for you." : (replyText || "How can I help you choose a Singer product?");
      chatHistory.push({ role: "assistant", content: replyText });

      return {
        reply: replyText,
        products: lastProducts,
        options: lastProducts.length ? [] : inferFallbackChips(replyText, userText)
      };
    }

    chatHistory.push({
      role: "assistant",
      content: message.content || null,
      tool_calls: toolCalls
    });

    for (let i = 0; i < toolCalls.length; i++) {
      const call = toolCalls[i];
      let args = {};
      try {
        args = JSON.parse((call.function && call.function.arguments) || "{}");
      } catch (e) {
        args = {};
      }

      const result = runTool(call.function && call.function.name, args);
      if (call.function && call.function.name === "ask_user") askPayload = result;
      if (
        call.function &&
        call.function.name === "search_products" &&
        Array.isArray(result.products)
      ) {
        lastProducts = result.products;
      }

      chatHistory.push({
        role: "tool",
        tool_call_id: call.id,
        content: JSON.stringify(result)
      });
    }

    if (askPayload) {
      const q = askPayload.question;
      chatHistory.push({ role: "assistant", content: q });
      let options = askPayload.options || [];
      if (!options.length) {
        options = inferFallbackChips(q, userText);
      }
      return { reply: q, products: [], options: options };
    }

    message = await callOpenAI(chatHistory);
  }

  if (lastProducts.length) {
    return {
      reply: "Here are the best matches for you.",
      products: lastProducts,
      options: []
    };
  }

  return {
    reply: "Here are some matching Singer products for you.",
    products: lastProducts,
    options: []
  };
}

function sanitizeBotReply(reply, hasProducts) {
  let text = String(reply || "").trim();
  text = text.replace(/!\[[^\]]*\]\([^)]+\)/g, "");
  text = text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  text = text.replace(/https?:\/\/\S+/gi, "");
  text = text.replace(/[*_`#>•]+/g, " ");
  text = text.replace(/\s*\[\s*["'][^"']*["'][\s\S]*\]/g, "");
  text = text.replace(/\s*\[\s*[^\]]*\]/g, "");
  text = text.replace(/\s+/g, " ").trim();
  if (hasProducts) {
    // Drop numbered dumps / long product lists — cards already show items
    const firstSentence = text.split(/(?<=[.!?])\s+/)[0] || text;
    if (
      !firstSentence ||
      firstSentence.length > 120 ||
      /\b(singer\s*\|)|৳|bdt\s*\d/i.test(firstSentence) ||
      /^\d+[\).\]]/.test(firstSentence)
    ) {
      return "Here are the best matches for you.";
    }
    return firstSentence;
  }
  return text || "How can I help you choose a Singer product?";
}

function appendMessage(content, sender) {
  const msgDiv = document.createElement("div");
  msgDiv.className = "msg " + sender;
  msgDiv.innerHTML = content;
  chatContainer.appendChild(msgDiv);
  chatContainer.scrollTop = chatContainer.scrollHeight;
  return msgDiv;
}

function showTypingIndicator() {
  const id = "typing-" + Date.now();
  const typingDiv = document.createElement("div");
  typingDiv.className = "msg bot typing-indicator";
  typingDiv.id = id;
  typingDiv.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
  chatContainer.appendChild(typingDiv);
  chatContainer.scrollTop = chatContainer.scrollHeight;
  return id;
}

function removeTypingIndicator(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

function renderProductCard(product, isBest) {
  const fullName = escapeHtml(product.product_name);
  const name = escapeHtml(shortProductName(product.product_name));
  const size = escapeHtml(product.size || "");
  const price = escapeHtml(product.price || "");
  const img = escapeHtml(product.image || "");
  const url = escapeHtml(getProductLink(product));
  const badge = isBest
    ? '<span class="best-badge" title="Best for you">Best for you</span>'
    : "";

  return (
    '<div class="product-card' +
    (isBest ? " best" : "") +
    '">' +
    '<div class="product-img-box">' +
    '<img src="' +
    img +
    '" alt="' +
    fullName +
    '" referrerpolicy="no-referrer" />' +
    badge +
    "</div>" +
    '<div class="product-details">' +
    '<div class="product-title" title="' +
    fullName +
    '">' +
    name +
    "</div>" +
    '<div class="product-meta"><span class="product-price">' +
    price +
    '</span><span class="product-size">' +
    size +
    "</span></div>" +
    '<a href="' +
    url +
    '" target="_blank" rel="noopener noreferrer" class="msg-btn">Buy ↗</a>' +
    "</div></div>"
  );
}

function renderChips(options) {
  if (!options || !options.length) return "";
  return (
    '<div class="quick-replies">' +
    options
      .map(function (label) {
        const safe = escapeHtml(label);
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

  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;
  let isDragging = false;
  let lastX = 0;
  let velocity = 0;
  let lastTime = 0;
  let tween = null;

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
    const x = e.pageX - rail.offsetLeft;
    const walk = (x - startX) * 1.4;
    if (Math.abs(walk) > 4) isDragging = true;

    const now = Date.now();
    const dt = now - lastTime;
    if (dt > 0) {
      velocity = (e.pageX - lastX) / dt;
      lastX = e.pageX;
      lastTime = now;
    }

    rail.scrollLeft = scrollLeft - walk;
  });

  function applyMomentum() {
    if (Math.abs(velocity) > 0.08) {
      const maxScroll = rail.scrollWidth - rail.clientWidth;
      const targetScroll = Math.min(maxScroll, Math.max(0, rail.scrollLeft - velocity * 180));
      tween = gsap.to(rail, {
        scrollLeft: targetScroll,
        duration: 0.65,
        ease: "power2.out"
      });
    }
  }

  const links = rail.querySelectorAll("a");
  for (let i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function (e) {
      if (isDragging) e.preventDefault();
    });
  }
}

function renderAgentResponse(result) {
  const products = result.products;
  const options = result.options;
  const reply = sanitizeBotReply(result.reply, !!(products && products.length));
  let html = "<p>" + escapeHtml(reply) + "</p>";

  if (products && products.length) {
    html +=
      '<div class="product-rail" role="list">' +
      products.map(function (p, i) {
        return renderProductCard(p, i === 0);
      }).join("") +
      "</div>";
    html +=
      '<div class="quick-replies" style="margin-top:6px"><button type="button" class="quick-chip" onclick="resetChat()">Start over</button></div>';
  } else {
    html += renderChips(options);
  }

  appendMessage(html, "bot");

  requestAnimationFrame(function () {
    const bots = chatContainer.querySelectorAll(".msg.bot");
    const last = bots[bots.length - 1];
    if (!last) return;
    const maxScroll = chatContainer.scrollHeight - chatContainer.clientHeight;
    chatContainer.scrollTop = Math.min(Math.max(last.offsetTop - 4, 0), Math.max(maxScroll, 0));

    const rails = chatContainer.querySelectorAll(".product-rail");
    for (let r = 0; r < rails.length; r++) {
      enableDragToScroll(rails[r]);
    }
  });
}

function localFallback(userText) {
  const family = inferCategoryFamily("", userText);
  const result = searchProductsTool({ query: userText, limit: 6, sort: "best_match" });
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

async function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  disableQuickReplies();
  appendMessage(escapeHtml(text), "user");
  userInput.value = "";

  const typingId = showTypingIndicator();
  try {
    const result = await runAgentTurn(text);
    removeTypingIndicator(typingId);
    renderAgentResponse(result);
  } catch (err) {
    console.warn(err);
    removeTypingIndicator(typingId);
    renderAgentResponse(localFallback(text));
  }
}

function resetChat() {
  chatHistory.splice(1);
  appendMessage(
    "<p>Sure — let’s start again. What do you need?</p>" +
      renderChips(["TV", "Fridge", "AC", "Washer"]),
    "bot"
  );
}
