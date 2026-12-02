# -*- coding: utf-8 -*-
"""
Upgrade S.P.R. SIRI DHANYA Voice AI & Chat AI into an Accurate, Context-Aware,
Live-Catalog-Grounded Multilingual Product Expert (Telugu, English, Hindi).
Preserves all existing features, UI, Firebase/Hostinger configs, and product data.
"""
import re

NEW_RAG_ENGINE = r'''// =========================================================================
// MASTER LIVE-CATALOG MULTILINGUAL RAG ENGINE v2: S.P.R. SIRI DHANYA
// Grounded 100% in Live PRODUCTS Catalog, Coupons & Official Website Data
// Supports Telugu, English, Hindi + Mixed Language + Multi-Turn Context
// =========================================================================

const SPR_RAG_ENGINE = {
  // Multi-turn conversation memory (remembers discussed products, intent & language)
  context: {
    lastProducts: [],
    lastIntent: null,
    lastLang: "en",
    history: []
  },

  resetContext() {
    this.context = { lastProducts: [], lastIntent: null, lastLang: "en", history: [] };
  },

  // Verified static business & nutritional reference facts grounded in website catalog
  VERIFIED_FACTS: {
    brandName: "S.P.R. Siri Dhanya",
    fssai: "20126152000402",
    email: "sprsiridhanya6@gmail.com",
    phonePrimary: "+91 8121158817",
    phoneSecondary: "+91 94413 93817",
    phoneB2B: "+91 9492468817",
    hours: "Monday to Saturday, 8:00 AM to 8:00 PM IST",
    address: "Flat/Door/Block No. 203/6-1B, Flat no 63, Sri Sai Balaji Nagar, Main Road, Santhamaguluru X Road, Kamepalli Village, Bapatla District, Andhra Pradesh - 523302",
    gps: "16°07'11.5\"N 79°55'25.4\"E",
    freeDeliveryThreshold: 299,
    standardDeliveryFee: 40,
    dispatchTime: "24 to 48 business hours",
    deliveryAPTS: "1 to 2 business days (Andhra Pradesh & Telangana)",
    deliverySouth: "2 to 3 business days (South India)",
    deliveryRest: "3 to 5 business days (Rest of India)",
    couriers: "India Post Speed Post, Delhivery Surface, and DTDC Express",
    payments: "UPI (GPay, PhonePe, Paytm), Credit/Debit Cards, Net Banking, and Cash on Delivery (COD)",
    shelfLife: "6 to 9 months from date of manufacture",
    returnWindow: "7 days for damaged or broken-seal packs",
    // Verified product-level nutrition/ingredient attributes aligned with PRODUCTS specs
    nutritionProfile: {
      1: { key: "ragi", primaryIngredient: "Traditional Finger Millet (Ragi / రాగులు)", fibreRank: 2, proteinRank: 3, naturallyGlutenFreeGrain: true, containsWheat: false, keyNutrients: "natural calcium, iron, and dietary fibre", prepMinutes: "15 minutes (just add water, no soaking or grinding)", yieldText: "approx. 15 to 18 medium dosas per 500 g pack" },
      2: { key: "jowar", primaryIngredient: "Pure Sorghum (Jowar / జొన్నలు)", fibreRank: 2, proteinRank: 3, naturallyGlutenFreeGrain: true, containsWheat: false, keyNutrients: "dietary fibre and magnesium, light on digestion", prepMinutes: "15 minutes (just add water, no soaking or grinding)", yieldText: "approx. 15 to 18 medium dosas per 500 g pack" },
      3: { key: "pesara", primaryIngredient: "Whole Green Gram (Moong Dal / పెసలు)", fibreRank: 3, proteinRank: 1, naturallyGlutenFreeGrain: true, containsWheat: false, keyNutrients: "high plant-based vegetarian protein and natural fibre", prepMinutes: "15 minutes (just add water, no soaking or grinding)", yieldText: "approx. 15 to 18 medium dosas per 500 g pack" },
      4: { key: "korra", primaryIngredient: "Traditional Foxtail Millet (Korralu / కొర్రలు)", fibreRank: 1, proteinRank: 2, naturallyGlutenFreeGrain: true, containsWheat: false, keyNutrients: "high soluble and insoluble dietary fibre and complex carbohydrates", prepMinutes: "15 minutes (just add water, no soaking or grinding)", yieldText: "approx. 15 to 18 medium dosas per 500 g pack" },
      5: { key: "atta", primaryIngredient: "7 Super Grains: Wheat, Ragi, Bajra, Jowar, Soybeans, Oats, and Chana", fibreRank: 1, proteinRank: 1, naturallyGlutenFreeGrain: false, containsWheat: true, keyNutrients: "7-grain dietary fibre and plant protein (contains wheat/gluten)", prepMinutes: "Knead with warm water for soft rotis & phulkas", yieldText: "1 KG family pack" },
      6: { key: "combo", primaryIngredient: "1x Ragi (500g) + 1x Jowar (500g) + 1x Pesara (500g) + 1x Korra (500g) + 1x Multi Grain Atta (1 KG)", fibreRank: 1, proteinRank: 1, naturallyGlutenFreeGrain: false, containsWheat: true, keyNutrients: "complete 5-pack variety box (note: the included Multi Grain Atta contains wheat)", prepMinutes: "15-minute instant dosa mixes + soft roti atta", yieldText: "3 KG total (5 packs)" },
      7: { key: "wholesale", primaryIngredient: "24 Assorted Packs (5x Ragi, 5x Jowar, 5x Pesara, 5x Korra, 4x Multi Grain Atta)", fibreRank: 1, proteinRank: 1, naturallyGlutenFreeGrain: false, containsWheat: true, keyNutrients: "20% to 25% retailer margin with GST tax invoice", prepMinutes: "Ready-to-sell standing zip-lock retail pouches", yieldText: "15 KG master carton (24 units)" }
    }
  },

  // Live catalog getter — ALWAYS pulls current prices/MRP/stock updated in Admin Portal
  getLiveCatalog() {
    if (typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS) && PRODUCTS.length > 0) {
      return PRODUCTS;
    }
    return [];
  },

  getLiveCoupons() {
    if (typeof state !== "undefined" && Array.isArray(state.coupons)) {
      return state.coupons.filter(c => (c.status || "Active").toLowerCase() === "active");
    }
    return [];
  },

  getDiscountPct(p) {
    if (!p || !p.mrp || p.mrp <= p.price) return 0;
    return Math.round(((p.mrp - p.price) / p.mrp) * 100);
  },

  // Normalize common Speech-to-Text misspellings & regional phonetic variants
  normalizeQuery(raw) {
    let s = String(raw || "").toLowerCase().trim();
    const replacements = [
      [/\b(raagi|raghi|ragy|raji|ragulu|రాగులు|రాగి|रागी)\b/gi, " ragi "],
      [/\b(jawar|jowari|jonna|jonnalu|sorghum|జొన్నలు|జొన్న|ज्वार)\b/gi, " jowar "],
      [/\b(kora|korra|korralu|foxtail|kangni|కొర్రలు|కొర్ర|कंगनी|कोर्रा)\b/gi, " korra "],
      [/\b(pesar|pesara|pesarattu|pesalu|moong|mung|పెసరట్టు|పెసర|పెసలు|मूंग|पेसरा)\b/gi, " pesara "],
      [/\b(aata|atta|multigrain|multi-grain|multi grain|roti|chapati|phulka|ఆటా|చపాతీ|రోటీ|आटा|रोटी)\b/gi, " atta "],
      [/\b(combo|combos|family pack|5 in 1|5-in-1|health pack|కాంబో|ఫ్యామిలీ ప్యాక్|कॉम्बो|फैमिली पैक)\b/gi, " combo "],
      [/\b(wholesale|wholesaler|carton|master carton|bulk|dealer|distributor|supermarket|moq|minimum order|హోల్‌సేల్|హోల్సేల్|కార్టన్|थोक|कार्टन|होलसेल)\b/gi, " wholesale "]
    ];
    for (const [rx, rep] of replacements) {
      s = s.replace(rx, rep);
    }
    return s.replace(/\s+/g, " ").trim();
  },

  // Accurate Multilingual Language Detection (Telugu, Hindi, English, + Mixed)
  detectLanguage(rawQuery, fallbackLang) {
    if (!rawQuery) return fallbackLang || "en";
    // 1. Explicit Unicode Script checks (highest confidence)
    if (/[\u0C00-\u0C7F]/.test(rawQuery)) return "te";
    if (/[\u0900-\u097F]/.test(rawQuery)) return "hi";

    const q = rawQuery.toLowerCase();
    // 2. Romanized Telugu (Tenglish) keywords
    const teWords = [
      "ela", "enti", "entha", "cheyali", "undi", "unnayi", "unnaya", "dhara",
      "manchidi", "tinocha", "thinavacha", "tinavacha", "pillalu", "pillalaku",
      "cheppandi", "kavali", "kaavali", "pindi", "pindulu", "rakalu", "rakala",
      "tayari", "namaskaram", "namaskaramu", "baagunda", "bagunda", "rendu",
      "kuda", "meedaggara", "daggara", "ekkuva", "thakkuva", "chala", "roju"
    ];
    if (teWords.some(w => new RegExp(`\\b${w}\\b`, "i").test(q))) return "te";

    // 3. Romanized Hindi (Hinglish) keywords
    const hiWords = [
      "kya", "kitna", "kitni", "kitne", "kaise", "kaisa", "kaun", "kaunsa",
      "kaunse", "hai", "hain", "keemat", "kimat", "daam", "dam", "chahiye",
      "bataiye", "batao", "milta", "milega", "upalabdha", "khaa", "kha",
      "sakte", "sakta", "bachchon", "baccho", "roz", "roj", "fayde", "namaste",
      "dono", "sabse", "jyada", "zyada", "aapke", "paas", "mein"
    ];
    if (hiWords.some(w => new RegExp(`\\b${w}\\b`, "i").test(q))) return "hi";

    // 4. Standard English detection
    if (/[a-zA-Z]{2,}/.test(rawQuery)) return "en";

    return fallbackLang || "en";
  },

  // Extract all matching live products from a query (supports multi-product comparison!)
  extractProducts(rawQuery) {
    const catalog = this.getLiveCatalog();
    const norm = this.normalizeQuery(rawQuery);
    const rawLow = rawQuery.toLowerCase();
    const found = [];
    const seenIds = new Set();

    const addMatch = (p) => {
      if (p && !seenIds.has(p.id)) {
        seenIds.add(p.id);
        found.push(p);
      }
    };

    const matchers = [
      { key: "ragi", test: /\bragi\b/ },
      { key: "jowar", test: /\bjowar\b/ },
      { key: "pesara", test: /\bpesara\b/ },
      { key: "korra", test: /\bkorra\b/ },
      { key: "atta", test: /\batta\b/ },
      { key: "combo", test: /\bcombo\b/ },
      { key: "wholesale", test: /\bwholesale\b/ }
    ];

    for (const m of matchers) {
      if (m.test.test(norm)) {
        const prod = catalog.find(p => {
          const n = (p.name + " " + (p.teluguName || "") + " " + p.category).toLowerCase();
          if (m.key === "combo") return p.category === "combos" || n.includes("combo") || n.includes("5-in-1");
          if (m.key === "wholesale") return p.category === "b2b" || n.includes("wholesale") || n.includes("carton");
          if (m.key === "atta") return p.category === "atta" || n.includes("atta");
          return n.includes(m.key);
        });
        addMatch(prod);
      }
    }

    // Also scan dynamically added Admin Portal products by exact/partial title match
    for (const p of catalog) {
      if (seenIds.has(p.id)) continue;
      const pName = (p.name || "").toLowerCase();
      const shortWords = pName.replace(/s\.p\.r\.|instant|mix|500\s*g|1\s*kg|\(|\)/g, "").trim().split(/\s+/).filter(w => w.length > 3);
      if (shortWords.length > 0 && shortWords.every(w => rawLow.includes(w))) {
        addMatch(p);
      }
    }

    return found;
  },

  // Detect unavailable product varieties explicitly asked by customers
  detectUnavailableVariety(rawQuery) {
    const q = rawQuery.toLowerCase();
    const catalog = this.getLiveCatalog();
    const unavailableTerms = [
      { rx: /\b(samalu|little millet|సామలు|సామ|कुटकी)\b/i, label: { en: "Samalu (Little Millet) Dosa Mix", te: "సామల దోశ మిక్స్", hi: "कुटकी (सामालू) डोसा मिक्स" } },
      { rx: /\b(arikelu|kodo millet|అరికెలు|कोदो)\b/i, label: { en: "Arikelu (Kodo Millet) Dosa Mix", te: "అరికెల దోశ మిక్స్", hi: "कोदो (अरिकेलु) डोसा मिक्स" } },
      { rx: /\b(udalu|barnyard millet|ఊదలు|सांवा)\b/i, label: { en: "Udalu (Barnyard Millet) Dosa Mix", te: "ఊదల దోశ మిక్స్", hi: "सांवा (उदालु) डोसा मिक्स" } },
      { rx: /\b(andu korralu|browntop millet|అండు కొర్రలు)\b/i, label: { en: "Andu Korralu (Browntop Millet) Mix", te: "అండు కొర్రల మిక్స్", hi: "ब्राउनटॉप मिलेट मिक्स" } },
      { rx: /\b(bajra dosa|pearl millet dosa|సజ్జ దోశ|बाजरा डोसा)\b/i, label: { en: "Bajra Dosa Mix", te: "సజ్జ దోశ మిక్స్", hi: "बाजरा डोसा मिक्स" } },
      { rx: /\b(noodles|pasta|biscuits|cookies|idli rava|upma mix|vermicelli|మ్యాగీ|బిస్కెట్లు|नूडल्स|बिस्किट)\b/i, label: { en: "that snack/product variety", te: "ఆ ఉత్పత్తి రకం", hi: "यह उत्पाद" } }
    ];
    for (const item of unavailableTerms) {
      if (item.rx.test(q)) {
        // Double check if Admin Portal added it dynamically!
        const existsInCatalog = catalog.some(p => item.rx.test((p.name || "") + " " + (p.teluguName || "")));
        if (!existsInCatalog) return item.label;
      }
    }
    return null;
  },

  // Build exact speech text from humanText so spoken & displayed answers ALWAYS match
  buildMatchingVoiceScript(humanText, lang) {
    let s = String(humanText || "");
    // Convert markdown bold/italic and bullets cleanly
    s = s.replace(/\*\*(.*?)\*\*/g, "$1").replace(/\*(.*?)\*/g, "$1");
    s = s.replace(/[•✔✅❌🌾🥞🥖🎁🏬⚡⭐💡🩺👶🏋️🌿🛡️📦💳🚚📞📍🤝💬🤖👤🙏🕘]/g, " ");
    // Expand currency naturally per language
    if (lang === "te") {
      s = s.replace(/₹\s*([0-9,]+)/g, "$1 రూపాయలు");
      s = s.replace(/\b500\s*g\b/gi, "500 గ్రాములు");
      s = s.replace(/\b1\s*kg\b/gi, "ఒక కిలో");
    } else if (lang === "hi") {
      s = s.replace(/₹\s*([0-9,]+)/g, "$1 रुपये");
      s = s.replace(/\b500\s*g\b/gi, "500 ग्राम");
      s = s.replace(/\b1\s*kg\b/gi, "एक किलो");
    } else {
      s = s.replace(/₹\s*([0-9,]+)/g, "$1 rupees");
    }
    s = s.replace(/\n+/g, ". ").replace(/\.\s*\./g, ".").replace(/\s+/g, " ").trim();
    return s;
  },

  // Format a single live product price response in Telugu, Hindi, or English
  formatProductPriceResponse(p, lang) {
    const disc = this.getDiscountPct(p);
    const saveAmt = Math.max(0, (p.mrp || p.price) - p.price);
    const weight = p.netWt || (p.specs && (p.specs["Net Weight"] || p.specs["Total Weight"])) || "500 g";
    const f = this.VERIFIED_FACTS;
    const freeDel = p.price >= f.freeDeliveryThreshold;

    let text = "";
    if (lang === "te") {
      text = `💰 **${p.name} (${p.teluguName || weight}) ధర వివరాలు:**\n` +
             `• **ప్రస్తుత ధర:** ₹${p.price} (${weight} ప్యాక్)\n` +
             `• **అసలు MRP:** ₹${p.mrp} (${disc}% డిస్కౌంట్ — ₹${saveAmt} ఆదా)\n` +
             `• **డెలివరీ:** ${freeDel ? "ఈ ప్యాక్‌పై ఉచిత డెలివరీ (FREE Delivery) అందుబాటులో ఉంది." : `₹${f.freeDeliveryThreshold} పైన ఆర్డర్లకు ఉచిత డెలివరీ (₹${f.freeDeliveryThreshold} లోపు ఆర్డర్లకు ₹${f.standardDeliveryFee} డెలివరీ ఛార్జీ).`}\n` +
             `• **లభ్యత:** ప్రస్తుతం స్టాక్‌లో అందుబాటులో ఉంది.`;
    } else if (lang === "hi") {
      text = `💰 **${p.name} की वर्तमान कीमत:**\n` +
             `• **वर्तमान मूल्य:** ₹${p.price} (${weight} पैक)\n` +
             `• **एमआरपी (MRP):** ₹${p.mrp} (${disc}% छूट — ₹${saveAmt} की बचत)\n` +
             `• **डिलीवरी:** ${freeDel ? "इस पैक पर मुफ़्त डिलीवरी उपलब्ध है।" : `₹${f.freeDeliveryThreshold} से ऊपर के ऑर्डर पर मुफ़्त डिलीवरी (₹${f.freeDeliveryThreshold} से कम पर ₹${f.standardDeliveryFee} डिलीवरी शुल्क)।`}\n` +
             `• **उपलब्धता:** स्टॉक में उपलब्ध है।`;
    } else {
      text = `💰 **${p.name} — Current Live Price:**\n` +
             `• **Selling Price:** ₹${p.price} (${weight} pack)\n` +
             `• **Original MRP:** ₹${p.mrp} (${disc}% off — you save ₹${saveAmt})\n` +
             `• **Delivery:** ${freeDel ? "Qualifies for FREE delivery across India." : `FREE delivery on orders above ₹${f.freeDeliveryThreshold} (₹${f.standardDeliveryFee} standard delivery below ₹${f.freeDeliveryThreshold}).`}\n` +
             `• **Availability:** In stock and ready to dispatch in ${f.dispatchTime}.`;
    }
    return {
      humanText: text,
      voiceScript: this.buildMatchingVoiceScript(text, lang),
      lang,
      actionBtn: { text: `🛒 Add ${p.name.replace("S.P.R. ", "")} (₹${p.price})`, action: `addToCart(${p.id}, true)` }
    };
  },

  // Format a single live product details/ingredients/preparation response
  formatProductDetailsResponse(p, lang) {
    const prof = this.VERIFIED_FACTS.nutritionProfile[p.id] || {};
    const disc = this.getDiscountPct(p);
    const weight = p.netWt || (p.specs && (p.specs["Net Weight"] || p.specs["Total Weight"])) || "500 g";
    const ing = prof.primaryIngredient || (p.specs && (p.specs["Primary Ingredient"] || p.specs["7 Ingredients"] || p.specs["Combo Contains"])) || p.name;
    const prep = prof.prepMinutes || (p.specs && p.specs["Preparation Time"]) || "15 minutes";
    const shelf = (p.specs && p.specs["Shelf Life"]) || this.VERIFIED_FACTS.shelfLife;

    let text = "";
    if (lang === "te") {
      text = `🌾 **${p.name} (${p.teluguName || ""}) వివరాలు:**\n` +
             `• **ప్రధాన పదార్థం:** ${ing}\n` +
             `• **ప్యాక్ పరిమాణం & ధర:** ${weight} — ₹${p.price} (MRP ₹${p.mrp}, ${disc}% తగ్గింపు)\n` +
             `• **పోషకాలు:** ${prof.keyNutrients || (p.highlights && p.highlights[1]) || "100% స్వచ్ఛమైన సంప్రదాయ ధాన్యం"}\n` +
             `• **తయారీ సమయం:** ${prep}\n` +
             `• **నిల్వ కాలం:** ${shelf} (FSSAI: ${this.VERIFIED_FACTS.fssai})`;
    } else if (lang === "hi") {
      text = `🌾 **${p.name} की पूरी जानकारी:**\n` +
             `• **मुख्य सामग्री:** ${ing}\n` +
             `• **पैक साइज़ और कीमत:** ${weight} — ₹${p.price} (MRP ₹${p.mrp}, ${disc}% छूट)\n` +
             `• **पोषण विवरण:** ${prof.keyNutrients || (p.highlights && p.highlights[1]) || "100% शुद्ध पारंपरिक अनाज"}\n` +
             `• **तैयारी का समय:** ${prep}\n` +
             `• **शेल्फ लाइफ:** ${shelf} (FSSAI: ${this.VERIFIED_FACTS.fssai})`;
    } else {
      text = `🌾 **${p.name} — Verified Product Details:**\n` +
             `• **Primary Ingredient:** ${ing}\n` +
             `• **Pack Size & Price:** ${weight} — ₹${p.price} (MRP ₹${p.mrp}, ${disc}% off)\n` +
             `• **Nutritional Highlights:** ${prof.keyNutrients || (p.highlights && p.highlights[1]) || "100% whole traditional grains"}\n` +
             `• **Preparation:** ${prep}\n` +
             `• **Shelf Life & Purity:** ${shelf}, 100% pure vegetarian, FSSAI Lic ${this.VERIFIED_FACTS.fssai}.`;
    }
    return {
      humanText: text,
      voiceScript: this.buildMatchingVoiceScript(text, lang),
      lang,
      actionBtn: { text: `🛒 View ${p.name.replace("S.P.R. ", "")}`, action: `openProductQuickview(${p.id})` }
    };
  },

  // Compare two products accurately using verified catalog & nutrition profiles
  formatComparisonResponse(p1, p2, focusTopic, lang) {
    const prof1 = this.VERIFIED_FACTS.nutritionProfile[p1.id] || {};
    const prof2 = this.VERIFIED_FACTS.nutritionProfile[p2.id] || {};
    let winnerNote = "";
    if (focusTopic === "fibre") {
      if ((prof1.fibreRank || 2) < (prof2.fibreRank || 2)) {
        winnerNote = lang === "te"
          ? `${p1.name} లో కరిగే మరియు కరగని డైటరీ ఫైబర్ (పీచు) ఎక్కువగా ఉంటుంది.`
          : (lang === "hi" ? `${p1.name} में डाइटरी फ़ाइबर अपेक्षाकृत अधिक होता है।` : `${p1.name} is particularly rich in soluble and insoluble dietary fibre.`);
      } else if ((prof2.fibreRank || 2) < (prof1.fibreRank || 2)) {
        winnerNote = lang === "te"
          ? `${p2.name} లో కరిగే మరియు కరగని డైటరీ ఫైబర్ (పీచు) ఎక్కువగా ఉంటుంది.`
          : (lang === "hi" ? `${p2.name} में डाइटरी फ़ाइबर अपेक्षाकृत अधिक होता है।` : `${p2.name} is particularly rich in soluble and insoluble dietary fibre.`);
      } else {
        winnerNote = lang === "te"
          ? `రెండూ మంచి డైటరీ ఫైబర్ కలిగి ఉంటాయి — ${p1.name} (${prof1.keyNutrients}) మరియు ${p2.name} (${prof2.keyNutrients}).`
          : (lang === "hi" ? `दोनों में अच्छा डाइटरी फ़ाइबर होता है — ${p1.name} और ${p2.name} दोनों ही साबुत अनाज से बने हैं।` : `Both provide good dietary fibre: ${p1.name} offers ${prof1.keyNutrients}, while ${p2.name} offers ${prof2.keyNutrients}.`);
      }
    } else if (focusTopic === "protein") {
      const winner = (prof1.proteinRank || 3) <= (prof2.proteinRank || 3) ? p1 : p2;
      winnerNote = lang === "te"
        ? `ఈ రెండింటిలో ${winner.name} లో సహజ ప్లాంట్ ప్రొటీన్ ఎక్కువగా ఉంటుంది.`
        : (lang === "hi" ? `इन दोनों में ${winner.name} में प्राकृतिक प्रोटीन अधिक होता है।` : `Between these two, ${winner.name} provides higher plant-based protein.`);
    }

    let text = "";
    if (lang === "te") {
      text = `⚖️ **${p1.name} vs ${p2.name} పోలిక:**\n` +
             `• **${p1.name}:** ₹${p1.price} (${p1.netWt}) — ప్రధాన పదార్థం: ${prof1.primaryIngredient}. విశేషం: ${prof1.keyNutrients}.\n` +
             `• **${p2.name}:** ₹${p2.price} (${p2.netWt}) — ప్రధాన పదార్థం: ${prof2.primaryIngredient}. విశేషం: ${prof2.keyNutrients}.\n` +
             (winnerNote ? `• **ముఖ్య తేడా:** ${winnerNote}` : `• రెండూ నీరు కలిపి 15 నిమిషాల్లో తయారుచేసుకోవచ్చు.`);
    } else if (lang === "hi") {
      text = `⚖️ **${p1.name} और ${p2.name} में अंतर:**\n` +
             `• **${p1.name}:** ₹${p1.price} (${p1.netWt}) — मुख्य सामग्री: ${prof1.primaryIngredient}। विशेषता: ${prof1.keyNutrients}।\n` +
             `• **${p2.name}:** ₹${p2.price} (${p2.netWt}) — मुख्य सामग्री: ${prof2.primaryIngredient}। विशेषता: ${prof2.keyNutrients}।\n` +
             (winnerNote ? `• **मुख्य तुलना:** ${winnerNote}` : `• दोनों को बस पानी मिलाकर 15 मिनट में तैयार किया जा सकता है।`);
    } else {
      text = `⚖️ **Comparison — ${p1.name} vs ${p2.name}:**\n` +
             `• **${p1.name}:** ₹${p1.price} (${p1.netWt}) — Made from ${prof1.primaryIngredient}. Known for ${prof1.keyNutrients}.\n` +
             `• **${p2.name}:** ₹${p2.price} (${p2.netWt}) — Made from ${prof2.primaryIngredient}. Known for ${prof2.keyNutrients}.\n` +
             (winnerNote ? `• **Key Difference:** ${winnerNote}` : `• Both are ready in 15 minutes with just water — no overnight soaking or grinding.`);
    }
    return {
      humanText: text,
      voiceScript: this.buildMatchingVoiceScript(text, lang),
      lang,
      actionBtn: { text: "🛒 View Dosa Mixes", action: "filterByCategory('dosa-mix')" }
    };
  },

  // Search Admin Portal custom Knowledge Base with strict high-confidence threshold
  searchDynamicKnowledgeBase(rawQuery) {
    if (typeof state === "undefined" || !state.knowledgeBase || state.knowledgeBase.length === 0) return null;
    const q = rawQuery.toLowerCase();
    const stopWords = new Set(["what", "which", "where", "when", "with", "have", "should", "could", "would", "about", "your", "this", "that", "from", "good", "best", "some", "more", "make", "millet", "millets", "siridhanya", "tell", "give", "does", "want", "like", "need", "please", "help", "there", "then", "into", "also", "just", "will", "over", "under", "heat", "water", "food", "diet", "products", "item", "items", "price", "cost", "eat", "today", "score", "weather"]);
    const words = q.split(/[\s,?.!]+/).filter(w => w.length > 3 && !stopWords.has(w));
    if (words.length === 0) return null;
    let bestMatch = null;
    let highestScore = 0;

    for (const art of state.knowledgeBase) {
      let score = 0;
      const titleLower = (art.title || "").toLowerCase();
      const contentLower = (art.content || "").toLowerCase();
      const catLower = (art.category || "").toLowerCase();
      for (const w of words) {
        if (titleLower.includes(w)) score += 6;
        if (catLower.includes(w)) score += 3;
        if (contentLower.includes(w)) score += 1;
      }
      if (score > highestScore && score >= 12) {
        highestScore = score;
        bestMatch = art;
      }
    }
    return bestMatch;
  },

  // =========================================================================
  // MAIN RAG QUERY PIPELINE
  // =========================================================================
  query(rawQuery, options = {}) {
    const fallbackLang = options.fallbackLang || this.context.lastLang || "en";
    if (!rawQuery || !rawQuery.trim()) {
      const l = fallbackLang;
      const msg = l === "te"
        ? "క్షమించండి, మీరు అడిగిన ప్రశ్నను సరిగ్గా అర్థం చేసుకోలేకపోయాను. దయచేసి మరోసారి చెప్పగలరా?"
        : (l === "hi" ? "क्षमा करें, मैं आपका प्रश्न स्पष्ट रूप से समझ नहीं पाया। कृपया दोबारा बोलें।" : "Sorry, I couldn't hear your question clearly. Could you please say that again?");
      return { humanText: msg, voiceScript: msg, lang: l };
    }

    // Detect the ACTUAL spoken/typed language (never force wrong language!)
    const lang = options.forceLang || this.detectLanguage(rawQuery, fallbackLang);
    const q = rawQuery.toLowerCase().trim();
    const norm = this.normalizeQuery(rawQuery);
    const catalog = this.getLiveCatalog();
    const f = this.VERIFIED_FACTS;

    // Extract live product entities mentioned in THIS turn
    let mentionedProducts = this.extractProducts(rawQuery);
    const unavailable = this.detectUnavailableVariety(rawQuery);

    // Detect follow-up references ("what about jowar?", "which one?", "can I order both?", "can I eat it every day?")
    const isOrderBoth = /\b(order both|buy both|both of them|add both|రెండూ|రెండు ఆర్డర్|दोनों ऑर्डर|दोनों खरीद)\b/i.test(q);
    const isFollowUpPrice = /\b(what about|how about|and what about|mari|మరి|और .* का|उसका दाम|దాని ధర)\b/i.test(q);
    const isComparisonQuery = /\b(difference|compare|vs|versus|better between|which one has|which has more|more fibre|more fiber|more protein|తేడా|పోలిక|ఎక్కువ ఫైబర్|ఎక్కువ ప్రొటీన్|अंतर|तुलना|ज्यादा फाइबर|ज्यादा प्रोटीन|अधिक फाइबर|अधिक प्रोटीन)\b/i.test(q);
    const isPriceQuery = /\b(price|cost|rate|mrp|how much|dhara|entha|ధర|రేటు|ఎంత|कीमत|दाम|कितना|कितने का|प्राइस)\b/i.test(q);
    const isIngredientQuery = /\b(ingredient|ingredients|made of|made from|contains|what is in|పదార్థాలు|ఏమేమి|వేటితో|सामग्री|किससे बना|इंग्रीडिएंट्स)\b/i.test(q);
    const isPackSizeQuery = /\b(pack size|weight|grams|gram|kg|quantity|how big|పరిమాణం|గ్రాములు|బరువు|पैक साइज़|वजन|ग्राम|कितना वजन)\b/i.test(q);
    const isFibreQuery = /\b(fibre|fiber|high fibre|high fiber|higher-fibre|higher fibre|పీచు|ఫైబర్|फाइबर|फ़ाइबर)\b/i.test(q);
    const isProteinQuery = /\b(protein|ప్రొటీన్|ప్రోటీన్|प्रोटीन)\b/i.test(q);
    const isDailyQuery = /\b(every day|everyday|daily|regularly|రోజూ|ప్రతిరోజూ|రోజువారీ|रोज़|रोज|प्रतिदिन)\b/i.test(q);
    const isBreakfastQuery = /\b(breakfast|morning|టిఫిన్|బ్రేక్‌ఫాస్ట్|ఉదయం|नाश्ता|सुबह)\b/i.test(q);

    // Helper to finalize, remember conversation context, and return
    const finish = (res, intentName, productsUsed) => {
      this.context.lastLang = lang;
      this.context.lastIntent = intentName;
      if (productsUsed && productsUsed.length > 0) {
        // Keep last 2 distinct products for comparison / "order both" follow-ups
        const merged = [...productsUsed];
        for (const prev of this.context.lastProducts) {
          if (merged.length < 2 && !merged.some(x => x.id === prev.id)) {
            merged.push(prev);
          }
        }
        this.context.lastProducts = merged.slice(0, 3);
      }
      this.context.history.push({ q: rawQuery, intent: intentName, lang, products: (productsUsed || []).map(x => x.id) });
      if (this.context.history.length > 15) this.context.history.shift();
      return res;
    };

    // =========================================================================
    // 1. GREETINGS & THANKS
    // =========================================================================
    if (/^(hi|hello|hey|namaste|namaskaram|good morning|good evening|good afternoon|హలో|హాయ్|నమస్కారం|నమస్తే|नमस्ते|प्रणाम)[!.?\s]*$/i.test(q)) {
      const msg = lang === "te"
        ? "🙏 **నమస్కారం!** నేను S.P.R. సిరి ధాన్య వాయిస్ & ప్రొడక్ట్ అసిస్టెంట్‌ని. మా దోశ మిక్స్ రకాలు, ప్రస్తుత ధరలు, పదార్థాలు, పోషకాలు, హోల్‌సేల్ లేదా డెలివరీ గురించి ఏదైనా అడగండి!"
        : (lang === "hi"
          ? "🙏 **नमस्ते!** मैं S.P.R. सिरी धान्या का प्रोडक्ट असिस्टेंट हूँ। आप हमारे मिलेट डोसा मिक्स, मल्टी ग्रेन आटा, वर्तमान कीमत, सामग्री, पोषण या ऑर्डर के बारे में कुछ भी पूछ सकते हैं!"
          : "🙏 **Namaste!** I am your S.P.R. Siri Dhanya product assistant. Ask me about our dosa mix varieties, live prices, ingredients, nutrition, combos, wholesale cartons, or delivery!");
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang, actionBtn: { text: "🌾 View All Products", action: "filterByCategory('all')" } }, "greeting", []);
    }

    if (/^(thanks|thank you|dhanyavadalu|dhanyavaad|థాంక్స్|ధన్యవాదాలు|धन्यवाद|शुक्रिया)[!.?\s]*$/i.test(q)) {
      const msg = lang === "te"
        ? "🙏 ధన్యవాదాలు! S.P.R. సిరి ధాన్యను సంప్రదించినందుకు సంతోషం. మీకు ఇంకా ఏదైనా సహాయం కావాలంటే అడగండి!"
        : (lang === "hi"
          ? "🙏 धन्यवाद! S.P.R. सिरी धान्या से जुड़ने के लिए आपका स्वागत है। कोई और प्रश्न हो तो ज़रूर पूछें!"
          : "🙏 You're most welcome! Thank you for choosing S.P.R. Siri Dhanya. Let me know if you have any more questions!");
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang }, "thanks", []);
    }

    // =========================================================================
    // 2. MULTI-TURN CONTEXT: "CAN I ORDER BOTH?"
    // =========================================================================
    if (isOrderBoth && this.context.lastProducts.length >= 2) {
      const [p1, p2] = this.context.lastProducts;
      const subtotal = p1.price + p2.price;
      const freeDel = subtotal >= f.freeDeliveryThreshold;
      const delivery = freeDel ? 0 : f.standardDeliveryFee;
      const total = subtotal + delivery;
      const needMore = Math.max(0, f.freeDeliveryThreshold - subtotal);
      let msg = "";
      if (lang === "te") {
        msg = `🛒 **అవును! మీరు ${p1.name} మరియు ${p2.name} రెండింటినీ కలిపి ఆర్డర్ చేయవచ్చు:**\n` +
              `• **${p1.name}:** ₹${p1.price}\n` +
              `• **${p2.name}:** ₹${p2.price}\n` +
              `• **మొత్తం (Subtotal):** ₹${subtotal}\n` +
              `• **డెలివరీ:** ${freeDel ? "ఉచిత డెలివరీ (FREE)" : `₹${delivery} (ఇంకా ₹${needMore} విలువైన ఉత్పత్తి కలిపితే ఉచిత డెలివరీ లభిస్తుంది!)`}\n` +
              `• **చెల్లించాల్సిన మొత్తం:** ₹${total}. కింద బటన్ నొక్కి రెండింటినీ కార్ట్‌లో వేసుకోవచ్చు!`;
      } else if (lang === "hi") {
        msg = `🛒 **जी हाँ! आप ${p1.name} और ${p2.name} दोनों एक साथ ऑर्डर कर सकते हैं:**\n` +
              `• **${p1.name}:** ₹${p1.price}\n` +
              `• **${p2.name}:** ₹${p2.price}\n` +
              `• **सबटोटल:** ₹${subtotal}\n` +
              `• **डिलीवरी:** ${freeDel ? "मुफ़्त डिलीवरी (FREE)" : `₹${delivery} (₹${needMore} और जोड़ने पर मुफ़्त डिलीवरी मिलेगी)`}\n` +
              `• **कुल राशि:** ₹${total}। नीचे दिए बटन से दोनों को कार्ट में जोड़ें!`;
      } else {
        msg = `🛒 **Yes! You can order both ${p1.name} and ${p2.name} together:**\n` +
              `• **${p1.name}:** ₹${p1.price}\n` +
              `• **${p2.name}:** ₹${p2.price}\n` +
              `• **Items Subtotal:** ₹${subtotal}\n` +
              `• **Delivery:** ${freeDel ? "FREE Delivery!" : `₹${delivery} (or add ₹${needMore} more to unlock FREE delivery above ₹${f.freeDeliveryThreshold})`}\n` +
              `• **Estimated Total:** ₹${total}. Tap below to add both packs to your cart!`;
      }
      return finish({
        humanText: msg,
        voiceScript: this.buildMatchingVoiceScript(msg, lang),
        lang,
        actionBtn: { text: `🛒 Add Both to Cart (₹${subtotal})`, action: `addToCart(${p1.id}); addToCart(${p2.id}, true);` }
      }, "order_both", [p1, p2]);
    }

    // =========================================================================
    // 3. PRODUCT COMPARISON (Explicit 2 products OR context follow-up!)
    // =========================================================================
    if (isComparisonQuery) {
      const focusTopic = isFibreQuery ? "fibre" : (isProteinQuery ? "protein" : "general");
      if (mentionedProducts.length >= 2) {
        return finish(this.formatComparisonResponse(mentionedProducts[0], mentionedProducts[1], focusTopic, lang), "compare", mentionedProducts.slice(0, 2));
      }
      if (mentionedProducts.length === 0 && this.context.lastProducts.length >= 2 && (q.includes("which one") || q.includes("which has") || q.includes("రెండింటిలో") || q.includes("किसमें"))) {
        return finish(this.formatComparisonResponse(this.context.lastProducts[0], this.context.lastProducts[1], focusTopic, lang), "compare", this.context.lastProducts.slice(0, 2));
      }
    }

    // =========================================================================
    // 4. UNAVAILABLE PRODUCT VARIETY CHECK (Never invent products!)
    // =========================================================================
    if (unavailable && mentionedProducts.length === 0) {
      const dosaList = catalog.filter(p => p.category === "dosa-mix").map(p => `${p.name.replace("S.P.R. Instant ", "").replace(" (500 g)", "")} (₹${p.price})`).join(", ");
      const msg = lang === "te"
        ? `ℹ️ ప్రస్తుతం **${unavailable.te}** మా S.P.R. సిరి ధాన్య కేటలాగ్‌లో అందుబాటులో లేదు.\n\nప్రస్తుతం మా వద్ద అందుబాటులో ఉన్న ఉత్పత్తులు: **${dosaList}**, **Multi Grain Atta (₹150)**, **5-in-1 Combo (₹629)** మరియు **24-Pack Wholesale Carton (₹2,490)**.`
        : (lang === "hi"
          ? `ℹ️ वर्तमान में **${unavailable.hi}** हमारे S.P.R. सिरी धान्या कैटलॉग में उपलब्ध नहीं है।\n\nहमारे पास अभी उपलब्ध उत्पाद हैं: **${dosaList}**, **Multi Grain Atta (₹150)**, **5-in-1 Combo (₹629)** और **24-Pack Wholesale Carton (₹2,490)**।`
          : `ℹ️ **${unavailable.en}** is not currently available in our S.P.R. Siri Dhanya catalog.\n\nOur currently available products are: **${dosaList}**, **Multi Grain Atta (1 kg, ₹150)**, **Complete Health Pack 5-in-1 Combo (₹629)**, and **Supermarket Wholesale Carton (24 Packs, ₹2,490)**.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang, actionBtn: { text: "🌾 View Available Products", action: "filterByCategory('all')" } }, "unavailable_product", []);
    }

    // =========================================================================
    // 5. FOLLOW-UP PRICE ("What about Jowar?") & SPECIFIC PRODUCT PRICE
    // =========================================================================
    if (mentionedProducts.length === 1 && (isPriceQuery || (isFollowUpPrice && this.context.lastIntent === "price"))) {
      return finish(this.formatProductPriceResponse(mentionedProducts[0], lang), "price", [mentionedProducts[0]]);
    }

    // Follow-up pack size / ingredients for specific product (or product in context)
    const activeSingleProd = mentionedProducts.length === 1 ? mentionedProducts[0] : (this.context.lastProducts.length === 1 ? this.context.lastProducts[0] : null);

    if (isPackSizeQuery && activeSingleProd && !/\b(carton|wholesale|24)\b/i.test(norm)) {
      const weight = activeSingleProd.netWt || "500 g";
      const msg = lang === "te"
        ? `📦 **${activeSingleProd.name} ప్యాక్ పరిమాణం:** ఇది **${weight}** రీసీలబుల్ జిప్-లాక్ పౌచ్‌లో లభిస్తుంది (ప్రస్తుత ధర ₹${activeSingleProd.price}). మా ఇన్స్టెంట్ దోశ మిక్స్‌లు అన్నీ 500 గ్రాముల ప్యాక్‌లలో, మల్టీ గ్రెయిన్ ఆటా 1 కిలో ప్యాక్‌లో మరియు 5-in-1 కాంబో 3 కిలోల ప్యాక్‌లో లభిస్తాయి.`
        : (lang === "hi"
          ? `📦 **${activeSingleProd.name} का पैक साइज़:** यह **${weight}** के एयरटाइट ज़िप-लॉक पाउच में आता है (वर्तमान मूल्य ₹${activeSingleProd.price})। सभी इंस्टेंट डोसा मिक्स 500 ग्राम पैक में, मल्टी ग्रेन आटा 1 किलो में और 5-in-1 कॉम्बो 3 किलो में उपलब्ध हैं।`
          : `📦 **${activeSingleProd.name} Pack Size:** Available in a **${weight}** airtight resealable pouch (currently ₹${activeSingleProd.price}). All our Instant Dosa Mixes come in **500 g** packs, Multi Grain Atta in **1 kg**, Complete Health Combo in **3 kg (5 packs)**, and Wholesale Carton in **15 kg (24 packs)**.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang }, "pack_size", [activeSingleProd]);
    }

    if (isPackSizeQuery && !activeSingleProd && !/\b(carton|wholesale|24)\b/i.test(norm)) {
      const msg = lang === "te"
        ? `📦 **S.P.R. సిరి ధాన్య ప్యాక్ పరిమాణాలు:**\n• ఇన్స్టెంట్ దోశ మిక్స్‌లు (రాగి, జొన్న, పెసర, కొర్ర): **500 గ్రాములు** ప్రతి ప్యాక్\n• మల్టీ గ్రెయిన్ ఆటా: **1 కిలో**\n• 5-in-1 ఫ్యామిలీ కాంబో: **3 కిలోలు** (4x 500g దోశ మిక్స్‌లు + 1x 1kg ఆటా)\n• హోల్‌సేల్ కార్టన్: **15 కిలోలు** (24 ప్యాకెట్లు)`
        : (lang === "hi"
          ? `📦 **S.P.R. सिरी धान्या पैक साइज़:**\n• इंस्टेंट डोसा मिक्स (रागी, ज्वार, पेसरा, कोर्रा): **500 ग्राम** प्रति पैक\n• मल्टी ग्रेन आटा: **1 किलो**\n• 5-in-1 कॉम्बो पैक: **3 किलो** (4x 500g + 1x 1kg)\n• होलसेल कार्टन: **15 किलो** (24 पैकेट)`
          : `📦 **S.P.R. Siri Dhanya Available Pack Sizes:**\n• Instant Dosa Mixes (Ragi, Jowar, Pesara, Korra): **500 g** per pack\n• Multi Grain Atta: **1 kg** per pack\n• Complete Health Pack (5-in-1 Combo): **3 kg total** (4x 500 g + 1x 1 kg)\n• Supermarket Wholesale Carton: **15 kg** (24 assorted packs)`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang }, "pack_size", []);
    }

    // =========================================================================
    // 6. RESPONSIBLE HEALTH, NUTRITION & DIETARY SUITABILITY (STRICTLY SAFE!)
    // =========================================================================
    // 6A. Diabetes / Blood Sugar
    if (/\b(diabet|sugar|glucose|glycemic|insulin|డయాబెటిస్|షుగర్|మధుమేహం|मधुमेह|डायबिटीज|शुगर)\b/i.test(q)) {
      const korra = catalog.find(p => p.id === 4);
      const ragi = catalog.find(p => p.id === 1);
      const jowar = catalog.find(p => p.id === 2);
      const msg = lang === "te"
        ? `🩺 **డయాబెటిస్ & మిల్లెట్ దోశ — బాధ్యతాయుతమైన పోషక సమాచారం:**\n` +
          `• **పదార్థాలు & ఫైబర్:** మా **${korra ? korra.name : "కొర్ర దోశ మిక్స్"}** (ఫాక్స్‌టెయిల్ మిల్లెట్, ₹${korra ? korra.price : 129}), **${ragi ? ragi.name : "రాగి దోశ మిక్స్"}** (రాగులు, ₹${ragi ? ragi.price : 119}), మరియు **${jowar ? jowar.name : "జొన్న దోశ మిక్స్"}** (జొన్నలు, ₹${jowar ? jowar.price : 119}) లో సహజ సంపూర్ణ ధాన్యపు పీచు (డైటరీ ఫైబర్) మరియు కాంప్లెక్స్ కార్బోహైడ్రేట్లు ఉంటాయి. ఇందులో మైదా లేదా అదనపు చక్కెర కలపము.\n` +
          `• **ముఖ్య గమనిక:** ప్రతి వ్యక్తి రక్తంలో చక్కెర (Blood Glucose) స్పందన వేర్వేరుగా ఉంటుంది. మిల్లెట్ ఉత్పత్తులు డయాబెటిస్‌ను నయం చేస్తాయని లేదా పూర్తిగా నియంత్రిస్తాయని మేము హామీ ఇవ్వము. దయచేసి మీ వ్యక్తిగత ఆహార ప్రణాళిక మరియు పరిమాణం (Portion Size) కోసం మీ వైద్యుడిని లేదా డైటీషియన్‌ను సంప్రదించండి.`
        : (lang === "hi"
          ? `🩺 **डायबिटीज और मिलेट डोसा — सत्यापित पोषण जानकारी:**\n` +
            `• **सामग्री और फाइबर:** हमारा **${korra ? korra.name : "कोर्रा डोसा मिक्स"}** (कंगनी मिलेट, ₹${korra ? korra.price : 129}), **${ragi ? ragi.name : "रागी डोसा मिक्स"}** (₹${ragi ? ragi.price : 119}) और **${jowar ? jowar.name : "ज्वार डोसा मिक्स"}** (₹${jowar ? jowar.price : 119}) साबुत अनाज से बने हैं, जिनमें प्राकृतिक डाइटरी फाइबर और कॉम्प्लेक्स कार्बोहाइड्रेट होते हैं तथा कोई मैदा नहीं मिलाया जाता।\n` +
            `• **महत्वपूर्ण सावधानी:** हर व्यक्ति के ब्लड शुगर की प्रतिक्रिया अलग हो सकती है। ये उत्पाद डायबिटीज का इलाज या चिकित्सा नियंत्रण करने का दावा नहीं करते। कृपया अपने व्यक्तिगत आहार और मात्रा (Portion Size) के लिए अपने डॉक्टर या डाइटिशियन से सलाह ज़रूर लें।`
          : `🩺 **Diabetes & Millet Dosa — Responsible Nutritional Information:**\n` +
            `• **Verified Ingredients & Fibre:** Our **${korra ? korra.name : "Korra Dosa Mix"}** (Foxtail Millet, ₹${korra ? korra.price : 129}), **${ragi ? ragi.name : "Ragi Dosa Mix"}** (Finger Millet, ₹${ragi ? ragi.price : 119}), and **${jowar ? jowar.name : "Jowar Dosa Mix"}** (Sorghum, ₹${jowar ? jowar.price : 119}) are made from whole grains with natural dietary fibre, complex carbohydrates, and zero maida.\n` +
            `• **Important Dietary Caution:** Blood glucose responses vary from person to person depending on portion size and overall meals. Millet products do **not** cure, treat, or guarantee control of diabetes. Please consult your doctor or a registered dietitian before making dietary changes for diabetes management.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang, actionBtn: { text: "🌾 Explore Dosa Mixes", action: "filterByCategory('dosa-mix')" } }, "health_diabetes", [korra, ragi, jowar].filter(Boolean));
    }

    // 6B. Gluten-Free & Wheat Verification
    if (/\b(gluten|celiac|wheat|గ్లూటెన్|గోధుమ|ग्लूटेन|गेहूं|गेहूँ)\b/i.test(q)) {
      const msg = lang === "te"
        ? `🌾 **గ్లూటెన్ & గోధుమ (Wheat) సమాచారం:**\n` +
          `• **సహజంగా గ్లూటెన్ లేని ధాన్యాలు:** రాగి, జొన్న, కొర్ర మరియు పెసర దోశ మిక్స్‌ల ప్రధాన ధాన్యాలు సహజంగానే గ్లూటెన్-రహితమైనవి (గోధుమ ఉండదు).\n` +
          `• **గోధుమ ఉండే ఉత్పత్తి:** మా **S.P.R. Multi Grain Atta (1 kg)** లో 7 ధాన్యాలలో భాగంగా **గోధుమ (Wheat)** ఉంటుంది — కాబట్టి మల్టీ గ్రెయిన్ ఆటా **గ్లూటెన్-ఫ్రీ కాదు**.\n` +
          `• **అలెర్జీ గమనిక:** ఈ ఉత్పత్తులన్నీ ఒకే ఫ్యాక్టరీలో ప్రాసెస్ చేయబడతాయి కాబట్టి, మీకు తీవ్రమైన సీలియాక్ లేదా గోధుమ అలెర్జీ ఉంటే క్రాస్-కాంటాక్ట్ దృష్ట్యా ముందుగా వైద్యుడిని సంప్రదించండి.`
        : (lang === "hi"
          ? `🌾 **ग्लूटेन और गेहूँ (Wheat) की सत्यापित जानकारी:**\n` +
            `• **प्राकृतिक रूप से ग्लूटेन-रहित अनाज:** रागी, ज्वार, कोर्रा और पेसरा डोसा मिक्स के मुख्य अनाज प्राकृतिक रूप से ग्लूटेन-मुक्त होते हैं और इनमें गेहूँ नहीं होता।\n` +
            `• **गेहूँ युक्त उत्पाद:** हमारे **S.P.R. Multi Grain Atta (1 kg)** की 7-अनाज सामग्री में **गेहूँ (Wheat)** शामिल है — इसलिए यह **ग्लूटेन-फ्री नहीं है**।\n` +
            `• **एलर्जी सावधानी:** चूँकि सभी उत्पाद एक ही सुविधा में मिल किए जाते हैं, गंभीर ग्लूटेन एलर्जी या सीलिएक समस्या होने पर क्रॉस-कॉन्टैक्ट का ध्यान रखें और डॉक्टर से सलाह लें।`
          : `🌾 **Verified Gluten & Wheat Information:**\n` +
            `• **Contains Wheat (NOT Gluten-Free):** Our **S.P.R. Multi Grain Atta (1 kg)** explicitly includes **Wheat** (along with Ragi, Bajra, Jowar, Soybeans, Oats, and Chana), so it contains gluten.\n` +
            `• **Single-Grain Dosa Mixes:** Ragi (Finger Millet), Jowar (Sorghum), Korra (Foxtail Millet), and Pesara (Whole Green Gram) use base grains that do not contain wheat and are naturally gluten-free.\n` +
            `• **Allergen & Cross-Contact Note:** Because all flours are milled in our facility, individuals with celiac disease or strict medical gluten allergies should consider potential cross-contact and consult their physician.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang }, "health_gluten", []);
    }

    // 6C. Highest Fibre / Higher-Fibre Breakfast
    if (isFibreQuery) {
      const korra = catalog.find(p => p.id === 4);
      const jowar = catalog.find(p => p.id === 2);
      const atta = catalog.find(p => p.id === 5);
      const msg = lang === "te"
        ? `🌾 **అధిక డైటరీ ఫైబర్ (పీచు) ఉన్న ఉత్పత్తులు:**\n` +
          `• **#1 ఫైబర్ దోశ మిక్స్ — ${korra ? korra.name : "కొర్ర దోశ మిక్స్"} (₹${korra ? korra.price : 129}):** ఫాక్స్‌టెయిల్ మిల్లెట్‌లో కరిగే మరియు కరగని డైటరీ ఫైబర్ సమృద్ధిగా ఉంటుంది.\n` +
          `• **మరో మంచి ఎంపిక — ${jowar ? jowar.name : "జొన్న దోశ మిక్స్"} (₹${jowar ? jowar.price : 119}):** సంపూర్ణ జొన్నల పీచు మరియు మెగ్నీషియం అందిస్తుంది.\n` +
          `• **చపాతీల కోసం — ${atta ? atta.name : "మల్టీ గ్రెయిన్ ఆటా"} (₹${atta ? atta.price : 150}):** 7 సంపూర్ణ ధాన్యాల (గోధుమ, రాగి, సజ్జ, జొన్న, సోయా, ఓట్స్, శనగ) ఫైబర్ అందిస్తుంది.`
        : (lang === "hi"
          ? `🌾 **अधिक डाइटरी फाइबर वाले हमारे उत्पाद:**\n` +
            `• **#1 फाइबर डोसा मिक्स — ${korra ? korra.name : "कोर्रा डोसा मिक्स"} (₹${korra ? korra.price : 129}):** कंगनी (फॉक्सटेल मिलेट) में भरपूर घुलनशील और अघुलनशील डाइटरी फाइबर होता है।\n` +
            `• **दूसरा विकल्प — ${jowar ? jowar.name : "ज्वार डोसा मिक्स"} (₹${jowar ? jowar.price : 119}):** साबुत ज्वार से प्राकृतिक फाइबर और मैग्नीशियम मिलता है।\n` +
            `• **रोटी के लिए — ${atta ? atta.name : "मल्टी ग्रेन आटा"} (₹${atta ? atta.price : 150}):** 7 साबुत अनाजों का प्राकृतिक फाइबर।`
          : `🌾 **Higher-Fibre Products in Our Catalog:**\n` +
            `• **Top Higher-Fibre Dosa Mix — ${korra ? korra.name : "S.P.R. Instant Korra Dosa Mix"} (₹${korra ? korra.price : 129} / 500 g):** Made from Foxtail Millet, rich in soluble and insoluble dietary fibre.\n` +
            `• **Also High in Fibre — ${jowar ? jowar.name : "S.P.R. Instant Jowar Dosa Mix"} (₹${jowar ? jowar.price : 119} / 500 g):** Whole Sorghum rich in dietary fibre and magnesium.\n` +
            `• **For Rotis — ${atta ? atta.name : "S.P.R. Multi Grain Atta"} (₹${atta ? atta.price : 150} / 1 kg):** 7 whole grains (Wheat, Ragi, Bajra, Jowar, Soy, Oats, Chana) milled with bran intact.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang, actionBtn: { text: "🌾 Buy Korra Dosa", action: "openProductQuickview(4)" } }, "health_fibre", [korra, jowar].filter(Boolean));
    }

    // 6D. Highest Protein
    if (isProteinQuery) {
      const pesara = catalog.find(p => p.id === 3);
      const atta = catalog.find(p => p.id === 5);
      const msg = lang === "te"
        ? `💪 **అధిక ప్లాంట్ ప్రొటీన్ ఉన్న ఉత్పత్తులు:**\n` +
          `• **#1 ప్రొటీన్ దోశ మిక్స్ — ${pesara ? pesara.name : "పెసర దోశ మిక్స్"} (₹${pesara ? pesara.price : 129} / 500g):** 100% సంపూర్ణ పెసలతో (Whole Green Gram / Moong Dal) తయారైన హై-ప్రొటీన్ వెజిటేరియన్ బ్రేక్‌ఫాస్ట్.\n` +
          `• **చపాతీల కోసం — ${atta ? atta.name : "మల్టీ గ్రెయిన్ ఆటా"} (₹${atta ? atta.price : 150} / 1kg):** ఇందులో సోయాబీన్స్, శనగలు, ఓట్స్, గోధుమ, రాగి, జొన్న మరియు సజ్జలు ఉండటం వల్ల మంచి ప్లాంట్ ప్రొటీన్ అందుతుంది.`
        : (lang === "hi"
          ? `💪 **अधिक प्रोटीन वाले हमारे उत्पाद:**\n` +
            `• **#1 प्रोटीन डोसा मिक्स — ${pesara ? pesara.name : "पेसरा डोसा मिक्स"} (₹${pesara ? pesara.price : 129} / 500g):** 100% साबुत मूंग दाल (Whole Green Gram) से बना उच्च शाकाहारी प्लांट प्रोटीन नाश्ता।\n` +
            `• **रोटी के लिए — ${atta ? atta.name : "मल्टी ग्रेन आटा"} (₹${atta ? atta.price : 150} / 1kg):** इसमें सोयाबीन, चना, ओट्स, गेहूँ, रागी, ज्वार और बाजरा का संतुलित प्रोटीन और फाइबर है।`
          : `💪 **Higher-Protein Products in Our Catalog:**\n` +
            `• **Top Plant-Protein Dosa Mix — ${pesara ? pesara.name : "S.P.R. Instant Pesara Dosa Mix"} (₹${pesara ? pesara.price : 129} / 500 g):** Made from 100% Whole Green Gram (Moong Dal), providing a high-protein vegetarian breakfast.\n` +
            `• **For High-Protein Rotis — ${atta ? atta.name : "S.P.R. Multi Grain Atta"} (₹${atta ? atta.price : 150} / 1 kg):** Includes Soybeans and Chana alongside Wheat, Ragi, Bajra, Jowar, and Oats for added plant protein and fibre.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang, actionBtn: { text: "🌾 View Pesara Dosa", action: "openProductQuickview(3)" } }, "health_protein", [pesara, atta].filter(Boolean));
    }

    // 6E. Children & Senior Citizens
    if (/\b(child|children|kid|kids|baby|babies|senior|elder|elderly|old age|పిల్లలు|పిల్లలకు|వృద్ధులు|పెద్దవారు|बच्चे|बच्चों|बुजुर्ग)\b/i.test(q)) {
      const ragi = catalog.find(p => p.id === 1);
      const jowar = catalog.find(p => p.id === 2);
      const pesara = catalog.find(p => p.id === 3);
      const msg = lang === "te"
        ? `👨‍👩‍👧‍👦 **పిల్లలు & పెద్దవారి కోసం సాధారణ పోషక సమాచారం:**\n` +
          `• **పిల్లల కోసం:** **${ragi ? ragi.name : "రాగి దోశ మిక్స్"}** (₹${ragi ? ragi.price : 119}) లో సహజ క్యాల్షియం మరియు ఐరన్ ఉంటాయి; **${pesara ? pesara.name : "పెసర దోశ మిక్స్"}** (₹${pesara ? pesara.price : 129}) లో ప్లాంట్ ప్రొటీన్ ఉంటుంది.\n` +
          `• **పెద్దవారు / సీనియర్ సిటిజన్ల కోసం:** **${jowar ? jowar.name : "జొన్న దోశ మిక్స్"}** (₹${jowar ? jowar.price : 119}) మరియు మల్టీ గ్రెయిన్ ఆటా తేలికగా జీర్ణమయ్యే సంపూర్ణ ధాన్యపు ఆహారాలు.\n` +
          `• **గమనిక:** ఇవి 100% స్వచ్ఛమైన ప్రిజర్వేటివ్-రహిత ఆహార ఉత్పత్తులు. అయితే చిన్న పిల్లలు లేదా ప్రత్యేక ఆరోగ్య పరిస్థితులు/అలెర్జీలు ఉన్నవారికి వ్యక్తిగత ఆహార అవసరాల కోసం పీడియాట్రిషియన్ లేదా డాక్టర్ సలహా తీసుకోవడం మంచిది.`
        : (lang === "hi"
          ? `👨‍👩‍👧‍👦 **बच्चों और वरिष्ठ नागरिकों के लिए सामान्य पोषण जानकारी:**\n` +
            `• **बच्चों के लिए:** **${ragi ? ragi.name : "रागी डोसा मिक्स"}** (₹${ragi ? ragi.price : 119}) में प्राकृतिक कैल्शियम और आयरन होता है, और **${pesara ? pesara.name : "पेसरा डोसा मिक्स"}** (₹${pesara ? pesara.price : 129}) में प्लांट प्रोटीन होता है।\n` +
            `• **बुजुर्गों के लिए:** **${jowar ? jowar.name : "ज्वार डोसा मिक्स"}** (₹${jowar ? jowar.price : 119}) और मल्टी ग्रेन आटा हल्के और सुपाच्य साबुत अनाज विकल्प हैं।\n` +
            `• **ध्यान दें:** सभी उत्पाद बिना प्रिज़र्वेटिव के शुद्ध शाकाहारी हैं। किसी भी एलर्जी, विशेष आहार प्रतिबंध या शिशु आहार के लिए कृपया डॉक्टर से परामर्श करें।`
          : `👨‍👩‍👧‍👦 **General Nutrition Info for Children & Senior Citizens:**\n` +
            `• **For Children:** **${ragi ? ragi.name : "Ragi Dosa Mix"}** (₹${ragi ? ragi.price : 119}) offers natural calcium and iron, while **${pesara ? pesara.name : "Pesara Dosa Mix"}** (₹${pesara ? pesara.price : 129}) provides plant-based protein with zero artificial additives.\n` +
            `• **For Senior Citizens:** **${jowar ? jowar.name : "Jowar Dosa Mix"}** (₹${jowar ? jowar.price : 119}) and **Multi Grain Atta** (₹150) are whole-grain, light-on-digestion meal options.\n` +
            `• **Care Note:** Always check individual food allergies (note: Multi Grain Atta contains wheat/soy) and consult a pediatrician or healthcare professional for specialized dietary needs.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang }, "health_family", [ragi, jowar, pesara].filter(Boolean));
    }

    // 6F. Weight Management (No weight loss promises!)
    if (/\b(weight|fat|slim|diet|obesity|బరువు|డైట్|वजन|मोटापा|डाइट)\b/i.test(q)) {
      const korra = catalog.find(p => p.id === 4);
      const jowar = catalog.find(p => p.id === 2);
      const pesara = catalog.find(p => p.id === 3);
      const msg = lang === "te"
        ? `🥗 **బరువు నిర్వహణ (Weight Management) కోసం పోషక సమాచారం:**\n` +
          `• **ఫైబర్ & సంతృప్తి (Satiety):** **${korra ? korra.name : "కొర్ర దోశ"}** (₹${korra ? korra.price : 129}) మరియు **${jowar ? jowar.name : "జొన్న దోశ"}** (₹${jowar ? jowar.price : 119}) లో సహజ డైటరీ ఫైబర్ ఉంటుంది. **${pesara ? pesara.name : "పెసర దోశ"}** (₹${pesara ? pesara.price : 129}) లో ప్లాంట్ ప్రొటీన్ ఎక్కువగా ఉండి కడుపు నిండిన భావనను ఇస్తుంది.\n` +
          `• **ముఖ్య గమనిక:** ఏ ఒక్క ఆహార ఉత్పత్తి బరువు తగ్గుతారని హామీ ఇవ్వదు. సమతుల్య ఆహారం, సరైన పరిమాణం (Portion Size), తక్కువ నూనెతో వండటం మరియు క్రమమైన వ్యాయామంతో కలిపి వీటిని తీసుకోవాలి.`
        : (lang === "hi"
          ? `🥗 **वजन प्रबंधन (Weight Management) के लिए पोषण जानकारी:**\n` +
            `• **फाइबर और प्रोटीन विकल्प:** **${korra ? korra.name : "कोर्रा डोसा"}** (₹${korra ? korra.price : 129}) और **${jowar ? jowar.name : "ज्वार डोसा"}** (₹${jowar ? jowar.price : 119}) में प्राकृतिक फाइबर होता है, जबकि **${pesara ? pesara.name : "पेसरा डोसा"}** (₹${pesara ? pesara.price : 129}) उच्च शाकाहारी प्रोटीन देता है।\n` +
            `• **संतुलन ज़रूरी है:** कोई भी अकेला उत्पाद वजन कम करने की गारंटी नहीं देता। स्वस्थ वजन प्रबंधन के लिए सही मात्रा (Portion Size), कम तेल में पकाना, संतुलित आहार और नियमित व्यायाम आवश्यक हैं।`
          : `🥗 **Nutritional Info for Weight-Management Diets:**\n` +
            `• **Fibre & Protein Options:** **${korra ? korra.name : "Korra Dosa Mix"}** (₹${korra ? korra.price : 129}) and **${jowar ? jowar.name : "Jowar Dosa Mix"}** (₹${jowar ? jowar.price : 119}) provide whole-grain dietary fibre, while **${pesara ? pesara.name : "Pesara Dosa Mix"}** (₹${pesara ? pesara.price : 129}) adds plant-based protein for satiety — with zero maida.\n` +
            `• **Balanced Note:** No single food guarantees weight loss. Healthy weight management depends on portion size, cooking oil quantity, overall calorie balance, and regular physical activity.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang }, "health_weight", [korra, jowar, pesara].filter(Boolean));
    }

    // 6G. Daily Eating / Breakfast Suitability
    if (isDailyQuery || isBreakfastQuery) {
      const targetProd = mentionedProducts[0] || this.context.lastProducts[0];
      const dosaList = catalog.filter(p => p.category === "dosa-mix");
      const msg = lang === "te"
        ? `☀️ **రోజువారీ బ్రేక్‌ఫాస్ట్‌కు మిల్లెట్ దోశలు:**\n` +
          (targetProd ? `• **${targetProd.name}** (₹${targetProd.price}) 15 నిమిషాల్లో తయారయ్యే స్వచ్ఛమైన సంపూర్ణ ధాన్యపు బ్రేక్‌ఫాస్ట్.\n` : "") +
          `• రోజూ ఒకే ధాన్యం కాకుండా మా 4 రకాల దోశ మిక్స్‌లను (**రాగి, జొన్న, పెసర, కొర్ర**) మార్చి మార్చి తినడం వల్ల వివిధ రకాల ఖనిజాలు, ఫైబర్ మరియు ప్రొటీన్ సమతుల్యంగా అందుతాయి.\n` +
          `• **సలహా:** మిల్లెట్లలో ఫైబర్ ఎక్కువగా ఉంటుంది కాబట్టి రోజూ తగినంత నీరు తాగడం మరియు సమతుల్య ఆహారం తీసుకోవడం మంచిది. ప్రత్యేక ఆరోగ్య సమస్యలు ఉంటే వైద్యుడిని సంప్రదించండి.`
        : (lang === "hi"
          ? `☀️ **रोज़ाना नाश्ते (Breakfast) के लिए मिलेट डोसा:**\n` +
            (targetProd ? `• **${targetProd.name}** (₹${targetProd.price}) 15 मिनट में तैयार होने वाला शुद्ध साबुत अनाज नाश्ता है।\n` : "") +
            `• रोज़ एक ही अनाज खाने के बजाय हमारे चारों डोसा मिक्स (**रागी, ज्वार, पेसरा, कोर्रा**) को बदल-बदल कर खाना अधिक संतुलित पोषण देता है।\n` +
            `• **ध्यान दें:** मिलेट्स में फाइबर अधिक होता है, इसलिए पर्याप्त पानी पिएं और संतुलित मात्रा में सेवन करें। किसी विशेष स्वास्थ्य स्थिति में डॉक्टर की सलाह लें।`
          : `☀️ **Daily Breakfast & Regular Consumption:**\n` +
            (targetProd ? `• **${targetProd.name}** (₹${targetProd.price}) is a wholesome, preservative-free breakfast ready in 15 minutes with just water.\n` : "") +
            `• All ${dosaList.length} of our Instant Dosa Mixes (**Ragi, Jowar, Pesara, and Korra**) are suitable for everyday breakfast — rotating between varieties gives a wider mix of fibre, minerals, and plant protein.\n` +
            `• **Dietary Tip:** Because whole millets are naturally rich in fibre, pair them with adequate hydration and balanced portions. Consult a doctor/dietitian if you have specific medical dietary restrictions.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang, actionBtn: { text: "🥞 Explore Breakfast Dosa Mixes", action: "filterByCategory('dosa-mix')" } }, "health_daily_breakfast", targetProd ? [targetProd] : dosaList);
    }

    // =========================================================================
    // 7. WHOLESALE, BULK ORDERS, MOQ & CARTON DETAILS
    // =========================================================================
    if (/\b(wholesale|bulk|carton|moq|minimum order|dealer|distributor|supermarket|retailer|margin|హోల్‌సేల్|హోల్సేల్|కార్టన్|డీలర్|సూపర్ మార్కెట్|थोक|कार्टन|न्यूनतम ऑर्डर|डीलर)\b/i.test(q)) {
      const ws = catalog.find(p => p.category === "b2b" || p.id === 7);
      const wsPrice = ws ? ws.price : 2490;
      const wsMrp = ws ? ws.mrp : 3120;
      const msg = lang === "te"
        ? `🏬 **సూపర్ మార్కెట్ & హోల్‌సేల్ వివరాలు (B2B):**\n` +
          `• **మాస్టర్ కార్టన్ (MOQ — కనీస ఆర్డర్):** 1 మాస్టర్ కార్టన్ (**24 ప్యాకెట్లు**, 15 KG మొత్తం).\n` +
          `• **కార్టన్ కంటెంట్:** 5x రాగి, 5x జొన్న, 5x పెసర, 5x కొర్ర (500g) + 4x మల్టీ గ్రెయిన్ ఆటా (1 kg).\n` +
          `• **హోల్‌సేల్ ధర:** ₹${wsPrice} *(MRP ₹${wsMrp})* — రిటైలర్లకు **20% నుండి 25% మార్జిన్** & GST బిల్లింగ్.\n` +
          `• **డైరెక్ట్ B2B హెల్ప్‌లైన్:** **${f.phoneB2B}** లేదా **${f.phonePrimary}**.`
        : (lang === "hi"
          ? `🏬 **होलसेल और सुपरमार्केट B2B विवरण:**\n` +
            `• **न्यूनतम ऑर्डर (MOQ):** 1 मास्टर कार्टन (**24 पैकेट**, कुल 15 किलो)।\n` +
            `• **कार्टन में शामिल:** 5x रागी, 5x ज्वार, 5x पेसरा, 5x कोर्रा (500g) + 4x मल्टी ग्रेन आटा (1 kg)।\n` +
            `• **होलसेल कीमत:** ₹${wsPrice} *(MRP ₹${wsMrp})* — रिटेलर्स के लिए **20% से 25% मार्जिन** और GST इनवॉइस।\n` +
            `• **B2B हेल्पलाइन:** **${f.phoneB2B}** या **${f.phonePrimary}**।`
          : `🏬 **Wholesale, Bulk Orders & Minimum Order Quantity (MOQ):**\n` +
            `• **Minimum Order Quantity (MOQ):** **1 Master Carton (24 assorted packs, 15 kg total)** for wholesale pricing (retail customers can order from 1 single pack).\n` +
            `• **Inside 1 Carton:** 5x Ragi, 5x Jowar, 5x Pesara, 5x Korra (500 g each) + 4x Multi Grain Atta (1 kg each).\n` +
            `• **Wholesale Price:** **₹${wsPrice}** *(MRP ₹${wsMrp})* — includes **20% to 25% retailer margin** and GST tax invoice.\n` +
            `• **Dispatch:** ${f.dispatchTime}. Direct B2B Hotline: **${f.phoneB2B}** / **${f.phonePrimary}**.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang, actionBtn: { text: "🏬 View Wholesale Carton", action: "filterByCategory('b2b')" } }, "wholesale", ws ? [ws] : []);
    }

    // =========================================================================
    // 8. COMBO PACKS / FAMILY PACKS
    // =========================================================================
    if (/\b(combo|family pack|5-in-1|5 in 1|health pack|కాంబో|ఫ్యామిలీ ప్యాక్|कॉम्बो|फैमिली पैक)\b/i.test(q)) {
      const combo = catalog.find(p => p.category === "combos" || p.id === 6);
      const price = combo ? combo.price : 629;
      const mrp = combo ? combo.mrp : 803;
      const save = mrp - price;
      const disc = this.getDiscountPct(combo);
      const msg = lang === "te"
        ? `🎁 **${combo ? combo.name : "S.P.R. Complete Health Pack (5-in-1 Combo)"}:**\n` +
          `• **ఇందులో ఉండే 5 ఉత్పత్తులు (మొత్తం 3 KG):** 1x రాగి దోశ (500g), 1x జొన్న దోశ (500g), 1x పెసర దోశ (500g), 1x కొర్ర దోశ (500g) మరియు 1x మల్టీ గ్రెయిన్ ఆటా (1 kg).\n` +
          `• **ప్రస్తుత ధర:** **₹${price}** *(MRP ₹${mrp} — ${disc}% తగ్గింపు, ₹${save} ఆదా)*.\n` +
          `• **డెలివరీ:** ఈ కాంబో ప్యాక్‌పై 100% ఉచిత ఎక్స్‌ప్రెస్ డెలివరీ (FREE Delivery) లభిస్తుంది!`
        : (lang === "hi"
          ? `🎁 **${combo ? combo.name : "S.P.R. Complete Health Pack (5-in-1 Combo)"}:**\n` +
            `• **इस फैमिली पैक में शामिल 5 उत्पाद (कुल 3 किलो):** 1x रागी, 1x ज्वार, 1x पेसरा, 1x कोर्रा डोसा मिक्स (500g प्रत्येक) + 1x मल्टी ग्रेन आटा (1 kg)।\n` +
            `• **वर्तमान कीमत:** **₹${price}** *(MRP ₹${mrp} — ${disc}% छूट, ₹${save} की बचत)*।\n` +
            `• **डिलीवरी:** इस कॉम्बो पर मुफ़्त एक्सप्रेस डिलीवरी उपलब्ध है!`
          : `🎁 **${combo ? combo.name : "S.P.R. Complete Health Pack (5-in-1 Family Combo)"}:**\n` +
            `• **Includes 5 Packs (3 kg total):** 1x Ragi, 1x Jowar, 1x Pesara, 1x Korra Dosa Mix (500 g each) + 1x Multi Grain Atta (1 kg).\n` +
            `• **Current Price:** **₹${price}** *(MRP ₹${mrp} — ${disc}% off, save ₹${save})*.\n` +
            `• **Shipping:** Qualifies for 100% FREE express delivery!`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang, actionBtn: { text: `🎁 Buy 5-in-1 Combo (₹${price})`, action: `openProductQuickview(${combo ? combo.id : 6})` } }, "combo", combo ? [combo] : []);
    }

    // =========================================================================
    // 9. SINGLE PRODUCT DETAILS / INGREDIENTS (When a specific product is named)
    // =========================================================================
    if (mentionedProducts.length === 1) {
      return finish(this.formatProductDetailsResponse(mentionedProducts[0], lang), "product_details", [mentionedProducts[0]]);
    }

    // =========================================================================
    // 10. DOSA VARIETIES / CATALOG OVERVIEW ("What dosa varieties are available?")
    // =========================================================================
    if (/\b(varieties|variety|types of dosa|dosa mixes|what dosa|which dosa|available dosa|list of|all products|what products|catalog|రకాలు|రకాల|ఏమేమి దోశ|పిండులు|उपलब्ध|कौन-कौन से|कितने प्रकार|डोसा मिक्स)\b/i.test(q)) {
      const dosas = catalog.filter(p => p.category === "dosa-mix");
      const dosaLines = dosas.map((p, i) => `${i + 1}. **${p.name}** — ₹${p.price} (MRP ₹${p.mrp})`).join("\n");
      const atta = catalog.find(p => p.category === "atta");
      const combo = catalog.find(p => p.category === "combos");
      const msg = lang === "te"
        ? `🥞 **మా S.P.R. సిరి ధాన్య వెబ్‌సైట్‌లో అందుబాటులో ఉన్న ${dosas.length} రకాల ఇన్స్టెంట్ దోశ మిక్స్‌లు:**\n${dosaLines}\n\n` +
          `అలాగే **${atta ? atta.name : "Multi Grain Atta"} (₹${atta ? atta.price : 150})** మరియు **${combo ? combo.name : "5-in-1 Combo"} (₹${combo ? combo.price : 629})** అందుబాటులో ఉన్నాయి. మీకు ఏదైనా ఒక రకం ధర, పదార్థాలు లేదా తయారీ విధానం గురించి తెలుసుకోవాలనుకుంటున్నారా?`
        : (lang === "hi"
          ? `🥞 **हमारे S.P.R. सिरी धान्या कैटलॉग में उपलब्ध ${dosas.length} प्रकार के इंस्टेंट डोसा मिक्स:**\n${dosaLines}\n\n` +
            `इसके अलावा **${atta ? atta.name : "Multi Grain Atta"} (₹${atta ? atta.price : 150})** और **${combo ? combo.name : "5-in-1 Combo"} (₹${combo ? combo.price : 629})** भी उपलब्ध हैं। क्या आप किसी विशेष उत्पाद की कीमत या सामग्री जानना चाहेंगे?`
          : `🥞 **We currently offer ${dosas.length} Instant Millet Dosa Mix varieties on S.P.R. Siri Dhanya:**\n${dosaLines}\n\n` +
            `We also offer **${atta ? atta.name : "Multi Grain Atta"} (₹${atta ? atta.price : 150})**, **${combo ? combo.name : "5-in-1 Complete Health Combo"} (₹${combo ? combo.price : 629})**, and **Supermarket Wholesale Cartons (24 Packs, ₹2,490)**. Would you like details on prices or ingredients for any variety?`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang, actionBtn: { text: "🥞 Browse Dosa Mixes", action: "filterByCategory('dosa-mix')" } }, "dosa_varieties", dosas);
    }

    // =========================================================================
    // 11. GENERAL INGREDIENTS (Without specific product -> summarize or use context)
    // =========================================================================
    if (isIngredientQuery) {
      if (activeSingleProd) {
        return finish(this.formatProductDetailsResponse(activeSingleProd, lang), "ingredients", [activeSingleProd]);
      }
      const msg = lang === "te"
        ? `🌾 **S.P.R. సిరి ధాన్య ఉత్పత్తుల ప్రధాన పదార్థాలు:**\n` +
          `• **రాగి దోశ మిక్స్:** 100% సంప్రదాయ రాగులు (Finger Millet)\n` +
          `• **జొన్న దోశ మిక్స్:** 100% స్వచ్ఛమైన జొన్నలు (Sorghum)\n` +
          `• **పెసర దోశ మిక్స్:** 100% సంపూర్ణ పెసలు (Whole Green Gram / Moong Dal)\n` +
          `• **కొర్ర దోశ మిక్స్:** 100% సంప్రదాయ కొర్రలు (Foxtail Millet)\n` +
          `• **మల్టీ గ్రెయిన్ ఆటా:** 7 ధాన్యాలు — గోధుమ, రాగి, సజ్జ, జొన్న, సోయాబీన్, ఓట్స్, శనగ.\n` +
          `అన్నీ 100% వెజిటేరియన్, జీరో మైదా మరియు జీరో ప్రిజర్వేటివ్స్ (FSSAI: ${f.fssai}).`
        : (lang === "hi"
          ? `🌾 **S.P.R. सिरी धान्या उत्पादों की मुख्य सामग्री:**\n` +
            `• **रागी डोसा मिक्स:** 100% पारंपरिक रागी (Finger Millet)\n` +
            `• **ज्वार डोसा मिक्स:** 100% शुद्ध ज्वार (Sorghum)\n` +
            `• **पेसरा डोसा मिक्स:** 100% साबुत मूंग दाल (Whole Green Gram)\n` +
            `• **कोर्रा डोसा मिक्स:** 100% कंगनी मिलेट (Foxtail Millet)\n` +
            `• **मल्टी ग्रेन आटा:** 7 अनाज — गेहूँ, रागी, बाजरा, ज्वार, सोयाबीन, ओट्स और चना।\n` +
            `सभी उत्पाद 100% शुद्ध शाकाहारी और बिना मैदा या रासायनिक प्रिज़र्वेटिव के हैं (FSSAI: ${f.fssai})।`
          : `🌾 **Verified Ingredients Across Our S.P.R. Siri Dhanya Catalog:**\n` +
            `• **Ragi Dosa Mix:** Traditional Finger Millet (Ragi)\n` +
            `• **Jowar Dosa Mix:** Pure Sorghum (Jowar)\n` +
            `• **Pesara Dosa Mix:** Whole Green Gram (Moong Dal)\n` +
            `• **Korra Dosa Mix:** Traditional Foxtail Millet (Korralu)\n` +
            `• **Multi Grain Atta:** 7 Super Grains — Wheat, Ragi, Bajra, Jowar, Soybeans, Oats, and Chana.\n` +
            `All products are 100% pure vegetarian with zero maida and zero artificial preservatives (FSSAI Lic ${f.fssai}).`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang }, "ingredients", []);
    }

    // =========================================================================
    // 12. FULL PRICE LIST & DISCOUNTS / OFFERS
    // =========================================================================
    if (isPriceQuery || /\b(discount|offer|coupon|promo|sale|డిస్కౌంట్|ఆఫర్|కూపన్|छूट|ऑफर|कूपन)\b/i.test(q)) {
      const priceLines = catalog.map(p => `• **${p.name}:** ₹${p.price} *(MRP ₹${p.mrp}, ${this.getDiscountPct(p)}% off)*`).join("\n");
      const coupons = this.getLiveCoupons().map(c => c.code).join(", ");
      const msg = lang === "te"
        ? `💰 **S.P.R. సిరి ధాన్య ప్రస్తుత ధరల పట్టిక & ఆఫర్లు:**\n${priceLines}\n\n` +
          (coupons ? `• **యాక్టివ్ కూపన్ కోడ్స్:** ${coupons}\n` : "") +
          `• **ఉచిత డెలివరీ:** ₹${f.freeDeliveryThreshold} పైన ఆర్డర్లకు 100% FREE డెలివరీ!`
        : (lang === "hi"
          ? `💰 **S.P.R. सिरी धान्या वर्तमान मूल्य सूची और ऑफ़र:**\n${priceLines}\n\n` +
            (coupons ? `• **सक्रिय कूपन कोड:** ${coupons}\n` : "") +
            `• **मुफ़्त डिलीवरी:** ₹${f.freeDeliveryThreshold} से अधिक के ऑर्डर पर FREE डिलीवरी!`
          : `💰 **S.P.R. Siri Dhanya Live Price List & Offers:**\n${priceLines}\n\n` +
            (coupons ? `• **Active Coupon Codes:** ${coupons}\n` : "") +
            `• **Free Delivery:** Orders above ₹${f.freeDeliveryThreshold} qualify for FREE delivery across India!`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang, actionBtn: { text: "🛒 Shop All Products", action: "filterByCategory('all')" } }, "price_list", []);
    }

    // =========================================================================
    // 13. PREPARATION / 15-MIN RECIPE / STORAGE / SHELF LIFE
    // =========================================================================
    if (/\b(cook|prepare|preparation|recipe|how to make|minutes|water|idli|uttapam|తయారీ|ఎలా చేయాలి|నిమిషాలు|ఇడ్లీ|कैसे बनाएं|रेसिपी|तैयार|मिनट)\b/i.test(q)) {
      const msg = lang === "te"
        ? `⏱️ **15 నిమిషాల్లో ఇన్స్టెంట్ మిల్లెట్ దోశ తయారీ విధానం:**\n` +
          `1. **కలపడం:** 1 కప్పు S.P.R. దోశ మిక్స్‌కు సుమారు 1.25 కప్పుల సాధారణ నీరు మరియు రుచికి సరిపడా ఉప్పు వేసి ఉండలు లేకుండా కలపండి.\n` +
          `2. **విశ్రాంతి:** పిండిని 10 నుండి 15 నిమిషాలు పక్కన పెట్టండి (రాత్రి నానబెట్టడం లేదా మిక్సీ పట్టడం అవసరం లేదు).\n` +
          `3. **దోశ వేయడం:** వేడి పెనంపై దోశ వేసి కొద్దిగా నెయ్యి లేదా నూనె వేసి బంగారు రంగు వచ్చేవరకు కాల్చండి!`
        : (lang === "hi"
          ? `⏱️ **15 मिनट में इंस्टेंट मिलेट डोसा बनाने की विधि:**\n` +
            `1. **घोल तैयार करें:** 1 कप S.P.R. डोसा मिक्स में लगभग 1.25 कप सामान्य पानी और स्वादानुसार नमक मिलाकर चिकना घोल बना लें।\n` +
            `2. **आराम दें:** घोल को 10 से 15 मिनट के लिए रख दें (रात भर भिगोने या पीसने की कोई ज़रूरत नहीं)।\n` +
            `3. **सेकें:** गरम तवे पर फैलाएं, हल्का घी या तेल लगाकर सुनहरा और कुरकुरा होने तक सेकें!`
          : `⏱️ **15-Minute "Just Add Water" Instant Dosa Preparation:**\n` +
            `1. **Mix:** Whisk 1 cup of S.P.R. Instant Dosa Mix with approx. 1.25 cups of normal water and salt to taste until smooth.\n` +
            `2. **Rest:** Let the batter rest for 10 to 15 minutes (no overnight soaking, fermentation, or wet grinding needed).\n` +
            `3. **Cook:** Pour onto a medium-hot tawa, drizzle a little oil or ghee, and roast until golden and crisp!`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang }, "recipe", []);
    }

    if (/\b(shelf life|expiry|expire|store|storage|preserve|నిల్వ|ఎక్స్‌పైరీ|షెల్ఫ్|शेल्फ लाइफ|एक्सपायरी|स्टोर|रखें)\b/i.test(q)) {
      const msg = lang === "te"
        ? `📦 **నిల్వ & షెల్ఫ్ లైఫ్:** తయారైన తేదీ నుండి **${f.shelfLife}** పాటు తాజాగా ఉంటుంది. ప్రతి ప్యాక్ ఎయిర్‌టైట్ జిప్-లాక్ పౌచ్‌లో వస్తుంది — వాడిన తర్వాత జిప్ మూసి చల్లని, పొడి ప్రదేశంలో ఉంచండి.`
        : (lang === "hi"
          ? `📦 **शेल्फ लाइफ और स्टोरेज:** निर्माण तिथि से **${f.shelfLife}** तक ताज़ा रहता है। उपयोग के बाद ज़िप-लॉक पाउच बंद करके ठंडी और सूखी जगह पर रखें।`
          : `📦 **Shelf Life & Storage:** **${f.shelfLife}**. Each pack comes in an airtight resealable zip-lock pouch — simply zip shut after use and store in a cool, dry place using a dry spoon.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang }, "storage", []);
    }

    // =========================================================================
    // 14. DELIVERY, SHIPPING, PAYMENTS, ORDERING, RETURNS, TRACKING & SUPPORT
    // =========================================================================
    if (/\b(deliver|delivery|shipping|free delivery|courier|dispatch|charges|డెలివరీ|కొరియర్|ఉచిత డెలివరీ|डिलीवरी|शिपिंग|मुफ़्त डिलीवरी|फ्री डिलीवरी)\b/i.test(q)) {
      const msg = lang === "te"
        ? `🚚 **డెలివరీ & షిప్పింగ్ వివరాలు:**\n` +
          `• **ఉచిత డెలివరీ:** ₹${f.freeDeliveryThreshold} పైన ఆర్డర్లకు **100% ఉచిత డెలివరీ (FREE Delivery)** అందుబాటులో ఉంది (₹${f.freeDeliveryThreshold} లోపు ఆర్డర్లకు ₹${f.standardDeliveryFee}).\n` +
          `• **డిస్పాచ్ సమయం:** ${f.dispatchTime}.\n` +
          `• **డెలివరీ సమయం:** ఆంధ్రప్రదేశ్ & తెలంగాణ: 1–2 రోజులు; దక్షిణ భారతదేశం: 2–3 రోజులు; మిగిలిన రాష్ట్రాలు: 3–5 రోజులు (${f.couriers} ద్వారా).`
        : (lang === "hi"
          ? `🚚 **डिलीवरी और शिपिंग जानकारी:**\n` +
            `• **मुफ़्त डिलीवरी:** ₹${f.freeDeliveryThreshold} से ऊपर के ऑर्डर पर **FREE डिलीवरी** उपलब्ध है (₹${f.freeDeliveryThreshold} से कम पर ₹${f.standardDeliveryFee} शुल्क)।\n` +
            `• **डिस्पैच:** ${f.dispatchTime}।\n` +
            `• **डिलीवरी समय:** आंध्र व तेलंगाना 1–2 दिन, दक्षिण भारत 2–3 दिन, शेष भारत 3–5 कार्यदिवस (${f.couriers} द्वारा)।`
          : `🚚 **Delivery & Shipping Information:**\n` +
            `• **Free Delivery:** **FREE delivery** on all orders above **₹${f.freeDeliveryThreshold}** (standard ₹${f.standardDeliveryFee} charge below ₹${f.freeDeliveryThreshold}).\n` +
            `• **Dispatch Time:** Dispatched within ${f.dispatchTime}.\n` +
            `• **Estimated Delivery:** ${f.deliveryAPTS}; ${f.deliverySouth}; ${f.deliveryRest} via ${f.couriers}.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang }, "delivery", []);
    }

    if (/\b(payment|pay|cod|cash on delivery|upi|gpay|phonepe|card|net banking|పేమెంట్|క్యాష్ ఆన్ డెలివరీ|भुगतान|पेमेंट|कैश ऑन डिलीवरी)\b/i.test(q)) {
      const msg = lang === "te"
        ? `💳 **అంగీకరించబడే పేమెంట్ విధానాలు:**\n• ${f.payments}.\n• అన్ని ఆన్‌లైన్ చెల్లింపులు సురక్షిత ఎన్‌క్రిప్టెడ్ గేట్‌వే ద్వారా జరుగుతాయి.`
        : (lang === "hi"
          ? `💳 **स्वीकृत भुगतान (Payment) विकल्प:**\n• ${f.payments}।\n• सभी ऑनलाइन भुगतान सुरक्षित एन्क्रिप्टेड गेटवे से किए जाते हैं।`
          : `💳 **Accepted Payment Methods:**\n• We accept **${f.payments}**.\n• All retail prices are inclusive of applicable 5% GST.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang }, "payments", []);
    }

    if (/\b(return|refund|replace|damaged|రిటర్న్|రీఫండ్|డ్యామేజ్|रिफंड|रिटर्न|खराब पैक)\b/i.test(q)) {
      const msg = lang === "te"
        ? `↩️ **రిటర్న్ & రీఫండ్ పాలసీ:** ప్యాక్ డ్యామేజ్ అయినా లేదా సీల్ తెగిపోయినా డెలివరీ అయిన **7 రోజులలోపు** "My Orders" లేదా WhatsApp (${f.phonePrimary}) ద్వారా తెలియజేస్తే 100% ఉచిత రీప్లేస్‌మెంట్ లేదా 3–5 పనిదినాల్లో పూర్తి రీఫండ్ అందిస్తాము.`
        : (lang === "hi"
          ? `↩️ **रिटर्न और रिफंड पॉलिसी:** यदि पैकेट क्षतिग्रस्त या सील टूटी हुई मिले, तो डिलीवरी के **7 दिनों के भीतर** My Orders या WhatsApp (${f.phonePrimary}) पर रिपोर्ट करें — हम मुफ़्त रिप्लेसमेंट या 3–5 कार्यदिवसों में पूरा रिफंड देते हैं।`
          : `↩️ **Returns & Refunds Policy:** If your package arrives damaged or with a broken seal, report it within **${f.returnWindow}** via My Orders or WhatsApp (${f.phonePrimary}) for a 100% free replacement or full refund within 3–5 business days.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang, actionBtn: { text: "📜 View Return Policy", action: "openPolicyModal('refund')" } }, "returns", []);
    }

    if (/\b(track|order status|where is my order|ట్రాక్|నా ఆర్డర్|ऑर्डर ट्रैक|मेरा ऑर्डर)\b/i.test(q)) {
      // Privacy-safe: never expose another customer's order; open user's own My Orders screen
      const msg = lang === "te"
        ? `📦 **ఆర్డర్ ట్రాకింగ్:** మీ గోప్యత కోసం మీ ఆర్డర్ వివరాలను "My Orders" విభాగంలో సురక్షితంగా చూడవచ్చు లేదా మీ Order ID తో WhatsApp (${f.phonePrimary}) లో సంప్రదించవచ్చు.`
        : (lang === "hi"
          ? `📦 **ऑर्डर ट्रैकिंग:** आपकी गोपनीयता की सुरक्षा के लिए, कृपया अपना ऑर्डर स्टेटस "My Orders" सेक्शन में देखें या अपनी Order ID के साथ WhatsApp (${f.phonePrimary}) पर संपर्क करें।`
          : `📦 **Order Tracking:** To protect customer privacy, please open **My Orders** below to view your own live tracking status, or share your Order ID directly with our support team on WhatsApp at **${f.phonePrimary}**.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang, actionBtn: { text: "📦 Open My Orders", action: "openMyOrdersModal()" } }, "tracking", []);
    }

    if (/\b(how to order|add to cart|place order|buy online|ఆర్డర్ ఎలా|ఆర్డర్ చేయాలి|ऑर्डर कैसे करें|कार्ट)\b/i.test(q)) {
      const msg = lang === "te"
        ? `🛒 **ఆర్డర్ చేసే విధానం:**\n1. మీకు కావలసిన మిల్లెట్ ఉత్పత్తిపై **ADD TO CART** లేదా **BUY NOW** నొక్కండి.\n2. Cart ఓపెన్ చేసి **PLACE ORDER** క్లిక్ చేసి మీ చిరునామా & పేమెంట్ విధానం ఎంచుకోండి.\n3. లేదా **${f.phonePrimary}** నంబర్‌కు కాల్/WhatsApp చేసి కూడా ఆర్డర్ చేయవచ్చు!`
        : (lang === "hi"
          ? `🛒 **ऑर्डर करने का आसान तरीका:**\n1. अपने पसंदीदा उत्पाद पर **ADD TO CART** या **BUY NOW** दबाएँ।\n2. Cart खोलकर **PLACE ORDER** पर क्लिक करें और अपना पता व भुगतान विकल्प चुनें।\n3. या सीधे **${f.phonePrimary}** पर कॉल/WhatsApp करके भी ऑर्डर कर सकते हैं!`
          : `🛒 **How to Order on S.P.R. Siri Dhanya:**\n1. Tap **ADD TO CART** (to buy multiple items) or **BUY NOW** on any product.\n2. Open your **Cart** and tap **PLACE ORDER**, enter your delivery address, and choose UPI, Card, Net Banking, or COD.\n3. You can also place orders directly via WhatsApp or phone at **${f.phonePrimary}**.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang, actionBtn: { text: "🛒 Open My Cart", action: "openCartDrawer()" } }, "how_to_order", []);
    }

    if (/\b(contact|support|phone|number|call|whatsapp|email|address|location|factory|where are you|ఫోన్|నంబర్|కాంటాక్ట్|ఫ్యాక్టరీ|చిరునామా|సపోర్ట్|संपर्क|कस्टमर सपोर्ट|फोन|नंबर|पता|फैक्ट्री)\b/i.test(q)) {
      const msg = lang === "te"
        ? `📞 **S.P.R. సిరి ధాన్య కస్టమర్ సపోర్ట్ & ఫ్యాక్టరీ చిరునామా:**\n` +
          `• **ప్రధాన మొబైల్ & WhatsApp:** ${f.phonePrimary}\n` +
          `• **మేనేజ్‌మెంట్ హెల్ప్‌లైన్:** ${f.phoneSecondary} | B2B: ${f.phoneB2B}\n` +
          `• **ఇమెయిల్:** ${f.email}\n` +
          `• **పని వేళలు:** ${f.hours}\n` +
          `• **ఫ్యాక్టరీ చిరునామా:** ${f.address} (FSSAI: ${f.fssai})`
        : (lang === "hi"
          ? `📞 **S.P.R. सिरी धान्या कस्टमर सपोर्ट और फैक्ट्री पता:**\n` +
            `• **मुख्य मोबाइल और WhatsApp:** ${f.phonePrimary}\n` +
            `• **मैनेजमेंट हेल्पलाइन:** ${f.phoneSecondary} | B2B: ${f.phoneB2B}\n` +
            `• **ईमेल:** ${f.email}\n` +
            `• **समय:** ${f.hours}\n` +
            `• **फैक्ट्री पता:** ${f.address} (FSSAI: ${f.fssai})`
          : `📞 **S.P.R. Siri Dhanya Customer Support & Factory Details:**\n` +
            `• **Primary Phone & WhatsApp:** ${f.phonePrimary}\n` +
            `• **Management Helpline:** ${f.phoneSecondary} | **B2B Wholesale:** ${f.phoneB2B}\n` +
            `• **Email:** ${f.email}\n` +
            `• **Business Hours:** ${f.hours}\n` +
            `• **Factory Address:** ${f.address} (FSSAI Lic: ${f.fssai})`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang, actionBtn: { text: "📞 Call Support Now", action: "openContactChooser('call')" } }, "support", []);
    }

    if (/\b(about|company|brand|fssai|pure|purity|chemical|maida|special|why spr|సిరిధాన్య|స్వచ్ఛత|మైదా|కల్తీ|कंपनी|शुद्धता|मैदा)\b/i.test(q)) {
      const msg = lang === "te"
        ? `🛡️ **S.P.R. సిరి ధాన్య గురించి:**\n• మేము ఆంధ్రప్రదేశ్‌లోని బాపట్ల జిల్లా, కామేపల్లిలో సంప్రదాయ తక్కువ-వేడి రాతి గానుగలపై 100% స్వచ్ఛమైన మిల్లెట్ దోశ మిక్స్‌లు మరియు 7-ధాన్యాల మల్టీ గ్రెయిన్ ఆటాను తయారుచేస్తాము.\n• **FSSAI లైసెన్స్:** ${f.fssai} — జీరో మైదా, జీరో కృత్రిమ రంగులు, జీరో ప్రిజర్వేటివ్స్.`
        : (lang === "hi"
          ? `🛡️ **S.P.R. सिरी धान्या के बारे में:**\n• हम कामेपल्ली (बापटला जिला, आंध्र प्रदेश) में पारंपरिक कम-तापमान स्टोन मिलिंग द्वारा 100% शुद्ध शाकाहारी मिलेट डोसा मिक्स और 7-ग्रेन मल्टी ग्रेन आटा बनाते हैं।\n• **FSSAI लाइसेंस:** ${f.fssai} — बिना मैदा, बिना कृत्रिम रंग और बिना प्रिज़र्वेटिव।`
          : `🛡️ **About S.P.R. Siri Dhanya:**\n• Manufactured in Kamepalli, Bapatla District, Andhra Pradesh using traditional low-heat stone milling to retain whole-grain fibre and nutrients.\n• **Certified Purity:** FSSAI License **${f.fssai}**, 100% pure vegetarian, zero maida, zero artificial colours, and zero chemical preservatives.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang, actionBtn: { text: "💡 Why S.P.R.?", action: "openWhySprModal()" } }, "about", []);
    }

    // =========================================================================
    // 15. DYNAMIC ADMIN KNOWLEDGE BASE (STRICT HIGH-CONFIDENCE MATCH ONLY)
    // =========================================================================
    const matchedKb = this.searchDynamicKnowledgeBase(rawQuery);
    if (matchedKb) {
      const msg = `📚 **${matchedKb.title} (${matchedKb.category}):**\n${matchedKb.content}`;
      return finish({
        humanText: msg,
        voiceScript: this.buildMatchingVoiceScript(msg, lang),
        lang,
        actionBtn: { text: "📞 Contact Support", action: "openContactChooser('whatsapp')" }
      }, "admin_kb", []);
    }

    // =========================================================================
    // 16. STRICT GROUNDING GUARDRAIL — NEVER INVENT OR GIVE UNRELATED ANSWERS!
    // =========================================================================
    const fallbackMsg = lang === "te"
      ? `ఈ విషయానికి సంబంధించిన ధృవీకరించిన సమాచారం ప్రస్తుతం నా దగ్గర లేదు. మీకు S.P.R. సిరి ధాన్య కస్టమర్ సపోర్ట్తో సంప్రదించడంలో సహాయం చేస్తాను (${f.phonePrimary}).`
      : (lang === "hi"
        ? `मेरे पास अभी इस विषय की सत्यापित जानकारी उपलब्ध नहीं है। मैं आपको S.P.R. सिरी धान्या कस्टमर सपोर्ट (${f.phonePrimary}) से संपर्क करने में मदद कर सकता हूँ।`
        : `I don't currently have verified information about that. I can help you contact S.P.R. SIRI DHANYA customer support (${f.phonePrimary}).`);
    return finish({
      humanText: fallbackMsg,
      voiceScript: this.buildMatchingVoiceScript(fallbackMsg, lang),
      lang,
      actionBtn: { text: "💬 Contact Customer Support", action: "openContactChooser('whatsapp')" }
    }, "unverified_fallback", []);
  }
};'''

NEW_VOICE_PIPELINE = r'''function setupVoiceRecognition() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    console.warn("Web Speech API not supported in this browser.");
    const st = document.getElementById("voiceStatusPill");
    if (st) st.textContent = "⚠️ Browser speech recognition unavailable — tap a quick prompt or use Chrome/Edge.";
    return;
  }

  voiceState.recognition = new SpeechRec();
  voiceState.recognition.continuous = false;
  voiceState.recognition.interimResults = true;
  voiceState.recognition.maxAlternatives = 3;
  voiceState.recognition.lang = voiceState.language;

  voiceState.recognition.onstart = function() {
    voiceState.isListening = true;
    document.getElementById("voiceMicBtn")?.classList.add("listening");
    document.querySelector(".voice-visualizer-container")?.classList.add("active-listening");
    const st = document.getElementById("voiceStatusPill");
    if (st) st.textContent = "🎙️ Listening... Speak clearly in Telugu, English or Hindi";
  };

  voiceState.recognition.onresult = function(event) {
    let interim = "";
    let finalText = "";
    let bestConfidence = 1.0;

    for (let i = event.resultIndex; i < event.results.length; ++i) {
      const res = event.results[i];
      if (res.isFinal) {
        finalText += res[0].transcript;
        if (typeof res[0].confidence === "number" && res[0].confidence > 0) {
          bestConfidence = Math.min(bestConfidence, res[0].confidence);
        }
      } else {
        interim += res[0].transcript;
      }
    }

    const displayQuery = (finalText || interim).trim();
    const tEl = document.getElementById("voiceUserTranscript");
    if (tEl && displayQuery) tEl.textContent = `"${displayQuery}"`;

    if (finalText.trim()) {
      // Guard against garbled / ultra-low-confidence background noise instead of guessing
      if (bestConfidence > 0 && bestConfidence < 0.30 && finalText.trim().length < 4) {
        handleUncertainVoiceInput();
        return;
      }
      processUniversalVoiceQuery(finalText.trim());
    }
  };

  voiceState.recognition.onerror = function(event) {
    console.warn("Speech error:", event.error);
    stopVoiceListening();
    const st = document.getElementById("voiceStatusPill");
    if (!st) return;
    if (event.error === "not-allowed" || event.error === "service-not-allowed") {
      st.textContent = "🔒 Microphone permission denied. Please allow microphone access in browser settings.";
    } else if (event.error === "no-speech") {
      handleUncertainVoiceInput();
    } else if (event.error === "audio-capture") {
      st.textContent = "🎤 No microphone detected. Please connect a microphone or tap a quick question.";
    } else {
      st.textContent = "Microphone ready. Tap microphone to speak again.";
    }
  };

  voiceState.recognition.onend = function() {
    voiceState.isListening = false;
    document.getElementById("voiceMicBtn")?.classList.remove("listening");
    if (!voiceState.isSpeaking) {
      document.querySelector(".voice-visualizer-container")?.classList.remove("active-listening");
    }
  };
}

function handleUncertainVoiceInput() {
  const curLang = (voiceState.language || "te-IN").substring(0, 2);
  const msg = curLang === "te"
    ? "క్షమించండి, మీరు అడిగిన ప్రశ్నను సరిగ్గా అర్థం చేసుకోలేకపోయాను. దయచేసి మరోసారి చెప్పగలరా?"
    : (curLang === "hi"
      ? "क्षमा करें, मैं आपका प्रश्न स्पष्ट रूप से समझ नहीं पाया। कृपया दोबारा बोलें।"
      : "Sorry, I could not understand your question clearly. Could you please repeat it?");
  const answerEl = document.getElementById("voiceBotAnswer");
  if (answerEl) answerEl.textContent = msg;
  const st = document.getElementById("voiceStatusPill");
  if (st) st.textContent = "❓ Didn't catch that — please tap microphone and try again.";
  voiceState.lastAnswer = msg;
  voiceState.lastVoiceScript = msg;
  speakVoiceAnswer(msg, voiceState.language);
}

function toggleVoiceListening() {
  if (voiceState.isListening) {
    stopVoiceListening();
  } else {
    startVoiceListening();
  }
}

function startVoiceListening() {
  if (!voiceState.recognition) setupVoiceRecognition();
  if (voiceState.recognition) {
    stopVoiceSpeaking();
    voiceState.recognition.lang = voiceState.language;
    try {
      voiceState.recognition.start();
    } catch(e) {
      console.warn("Recog start err", e);
    }
  } else {
    const st = document.getElementById("voiceStatusPill");
    if (st) st.textContent = "⚠️ Voice input requires Chrome, Edge, or Safari with microphone support.";
  }
}

function stopVoiceListening() {
  voiceState.isListening = false;
  document.getElementById("voiceMicBtn")?.classList.remove("listening");
  if (!voiceState.isSpeaking) {
    document.querySelector(".voice-visualizer-container")?.classList.remove("active-listening");
  }
  const st = document.getElementById("voiceStatusPill");
  if (st && !voiceState.isSpeaking) st.textContent = "Ready. Tap microphone to ask another question.";
  if (voiceState.recognition) {
    try { voiceState.recognition.stop(); } catch(e) {}
  }
}

function askVoiceSample(sampleQuery) {
  const tEl = document.getElementById("voiceUserTranscript");
  if (tEl) tEl.textContent = `"${sampleQuery}"`;
  processUniversalVoiceQuery(sampleQuery);
}

function executeUniversalRag(rawQuery) {
  const fallback = (voiceState && voiceState.language) ? voiceState.language.substring(0, 2) : "en";
  const result = SPR_RAG_ENGINE.query(rawQuery, { mode: "voice", fallbackLang: fallback });
  return result.humanText;
}

function syncVoiceLangPills(langCode) {
  const map = { te: "te-IN", hi: "hi-IN", en: "en-IN" };
  const pillMap = { te: "langPillTe", hi: "langPillHi", en: "langPillEn" };
  const bcp = map[langCode] || "en-IN";
  voiceState.language = bcp;
  document.querySelectorAll(".lang-pill").forEach(p => p.classList.remove("active"));
  document.getElementById(pillMap[langCode])?.classList.add("active");
  return bcp;
}

function processUniversalVoiceQuery(query) {
  const cleanQ = String(query || "").trim();
  if (!cleanQ) {
    handleUncertainVoiceInput();
    return;
  }

  const st = document.getElementById("voiceStatusPill");
  if (st) st.textContent = "🧠 Processing your question & checking live product catalog...";

  // Automatically detect the spoken language (never force wrong language!)
  const fallback = (voiceState && voiceState.language) ? voiceState.language.substring(0, 2) : "en";
  const result = SPR_RAG_ENGINE.query(cleanQ, { mode: "voice", fallbackLang: fallback });

  const responseLang = result.lang || fallback;
  const bcpLang = syncVoiceLangPills(responseLang);

  voiceState.lastAnswer = result.humanText;
  voiceState.lastVoiceScript = result.voiceScript || result.humanText;
  voiceState.lastLang = bcpLang;

  const answerEl = document.getElementById("voiceBotAnswer");
  if (answerEl) {
    let htmlOut = result.humanText
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/g, "<em>$1</em>")
      .replace(/\n/g, "<br>");
    if (result.actionBtn) {
      htmlOut += `<div style="margin-top:10px;"><button type="button" onclick="${result.actionBtn.action}" style="background:#fb641b;color:#fff;border:none;padding:7px 14px;border-radius:6px;font-weight:700;font-size:12.5px;cursor:pointer;">${result.actionBtn.text}</button></div>`;
    }
    answerEl.innerHTML = htmlOut;
  }

  if (typeof appendVoiceHistory === "function") {
    appendVoiceHistory(cleanQ, result.humanText);
  }

  // Speak the EXACT matching response in the detected language!
  speakVoiceAnswer(voiceState.lastVoiceScript, bcpLang);
}'''


with open('website/app.js', 'r', encoding='utf-8') as f:
    js = f.read()

# 1. Replace SPR_RAG_ENGINE block cleanly
rag_start = js.find('const SPR_RAG_ENGINE = {')
rag_end = js.find('function generateAiBotResponse(query) {', rag_start)
assert rag_start != -1 and rag_end != -1, f"SPR_RAG_ENGINE markers missing: {rag_start}, {rag_end}"
js = js[:rag_start] + NEW_RAG_ENGINE + "\n\n" + js[rag_end:]
print("Replaced SPR_RAG_ENGINE with Live-Catalog Context-Aware Trilingual RAG v2!")

# 2. Replace Voice Recognition + processUniversalVoiceQuery block cleanly (removing duplicate!)
vp_start = js.find('function setupVoiceRecognition() {')
vp_end = js.find('// =========================================================================\n// SMOOTH & BEAUTIFUL FEMALE VOICE SPEECH ENGINE', vp_start)
assert vp_start != -1 and vp_end != -1, f"Voice pipeline markers missing: {vp_start}, {vp_end}"
js = js[:vp_start] + NEW_VOICE_PIPELINE + "\n\n\n" + js[vp_end:]
print("Upgraded setupVoiceRecognition & processUniversalVoiceQuery (duplicate removed)!")

# 3. Update speakVoiceAnswer to accept targetLang parameter so speech language matches detected answer language
old_speak = '''function speakVoiceAnswer(text) {
  if (!window.speechSynthesis) return;

  window.speechSynthesis.cancel();

  const cleanText = prepareSmoothFemaleSpeechText(text, voiceState.language);
  const utterance = new SpeechSynthesisUtterance(cleanText);

  // Set selected language
  utterance.lang = voiceState.language;

  // Select the smoothest, high-quality female voice
  const femaleVoice = getBestFemaleVoice(voiceState.language);'''

new_speak = '''function speakVoiceAnswer(text, targetLang) {
  if (!window.speechSynthesis) return;

  window.speechSynthesis.cancel();

  const useLang = targetLang || voiceState.lastLang || voiceState.language || "en-IN";
  const cleanText = prepareSmoothFemaleSpeechText(text, useLang);
  const utterance = new SpeechSynthesisUtterance(cleanText);

  // Speak in the exact detected response language (te-IN / hi-IN / en-IN)
  utterance.lang = useLang;

  // Select the smoothest, high-quality female voice for that language
  const femaleVoice = getBestFemaleVoice(useLang);'''

assert old_speak in js, "old_speak not found in app.js!"
js = js.replace(old_speak, new_speak, 1)
print("Updated speakVoiceAnswer() to speak in the exact detected response language!")

# 4. Remove the earlier processUniversalVoiceQuery wrapper at the bottom (since appendVoiceHistory is now called cleanly inside processUniversalVoiceQuery)
old_hook = '''// Hook processUniversalVoiceQuery so every voice Q&A is saved in history
(function() {
  const origProc = window.processUniversalVoiceQuery;
  if (typeof origProc === "function") {
    window.processUniversalVoiceQuery = function(query) {
      const res = origProc(query);
      if (typeof voiceState !== "undefined" && voiceState.lastAnswer) {
        appendVoiceHistory(query, voiceState.lastAnswer);
      }
      return res;
    };
  }
})();'''
if old_hook in js:
    js = js.replace(old_hook, "// Voice history logging is integrated directly inside processUniversalVoiceQuery()", 1)
    print("Cleaned up redundant voice history wrapper!")

with open('website/app.js', 'w', encoding='utf-8') as f:
    f.write(js)
print("Saved website/app.js!")

# 5. Bump cache-busting query string in website/index.html (zero visual change)
with open('website/index.html', 'r', encoding='utf-8') as f:
    html = f.read()
html = re.sub(r'src="app\.js(?:\?v=[^"]*)?"', 'src="app.js?v=20261202_voice_v2"', html)
with open('website/index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print("Bumped app.js cache-busting parameter in website/index.html!")
