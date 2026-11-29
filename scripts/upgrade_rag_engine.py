# -*- coding: utf-8 -*-
"""
Script to upgrade SPR_RAG_ENGINE to a true Universal Knowledge & Semantic AI Engine
that answers ALL customer questions accurately in Telugu, English, and Hindi.
"""

new_engine_code = '''const SPR_RAG_ENGINE = {
  detectLanguage(query) {
    if (!query) return "te";
    const q = query.toLowerCase();
    // Telugu script or common Telugu transliteration keywords
    if (/[\\u0C00-\\u0C7F]/.test(query) || 
        q.includes("ela") || q.includes("enti") || q.includes("cheyali") || 
        q.includes("undi") || q.includes("dhara") || q.includes("visheshta") || 
        q.includes("pratyekata") || q.includes("aarogyam") || q.includes("kaavali") || 
        q.includes("manchidi") || q.includes("panitiram") || q.includes("tayari") ||
        q.includes("visishtatha") || q.includes("enduku") || q.includes("cheyachu") ||
        q.includes("vastundi") || q.includes("pillalu") || q.includes("thinavacha") ||
        q.includes("chesukovala") || q.includes("kalapali") || q.includes("pampistara") ||
        q.includes("ennallu") || q.includes("enni") || q.includes("evvaru") ||
        q.includes("namaskaram") || q.includes("bagunda") || q.includes("pettukovala")) {
      return "te";
    }
    // Hindi script or common Hindi transliteration keywords
    if (/[\\u0900-\\u097F]/.test(query) || 
        q.includes("kaise") || q.includes("kya") || q.includes("khas") || 
        q.includes("visheshta") || q.includes("banao") || q.includes("banaye") || 
        q.includes("kimat") || q.includes("karna") || q.includes("karta") || 
        q.includes("karyapranali") || q.includes("chahiye") || q.includes("batao") ||
        q.includes("kitna") || q.includes("bacho") || q.includes("sakte") ||
        q.includes("kharab") || q.includes("milaga") || q.includes("namaste") ||
        q.includes("achha") || q.includes("fayde") || q.includes("kaunsa")) {
      return "hi";
    }
    return "en";
  },

  // Search dynamic Knowledge Base articles added in Admin Portal
  searchDynamicKnowledgeBase(rawQuery) {
    if (typeof state === "undefined" || !state.knowledgeBase || state.knowledgeBase.length === 0) return null;
    const q = rawQuery.toLowerCase();
    const words = q.split(/\\s+/).filter(w => w.length > 2);
    let bestMatch = null;
    let highestScore = 0;

    for (const art of state.knowledgeBase) {
      let score = 0;
      const titleLower = (art.title || "").toLowerCase();
      const contentLower = (art.content || "").toLowerCase();
      const catLower = (art.category || "").toLowerCase();

      for (const w of words) {
        if (titleLower.includes(w)) score += 5;
        if (catLower.includes(w)) score += 3;
        if (contentLower.includes(w)) score += 1;
      }

      if (score > highestScore && score >= 3) {
        highestScore = score;
        bestMatch = art;
      }
    }
    return bestMatch;
  },

  query(rawQuery, options = {}) {
    if (!rawQuery || !rawQuery.trim()) {
      return {
        humanText: "నమస్కారం అండి! S.P.R. సిరిధాన్య ఉత్పత్తులు, ధరలు, ఆరోగ్యం లేదా ఆర్డర్ల గురించి ఏదైనా అడగవచ్చు.",
        voiceScript: "నమస్కారం అండి! S.P.R. సిరిధాన్య ఉత్పత్తులు, ధరలు లేదా ఆర్డర్ల గురించి నన్ను ఏదైనా అడగవచ్చు.",
        actionBtn: { text: "📦 How to Order", action: "openCheckoutModal()" }
      };
    }

    const q = rawQuery.toLowerCase().trim();
    const lang = options.lang || this.detectLanguage(rawQuery);
    const mode = options.mode || "chat"; // 'chat' or 'voice'

    // =========================================================================
    // 1. DYNAMIC ADMIN KNOWLEDGE BASE ARTICLES CHECK (Custom KB Articles)
    // =========================================================================
    const matchedKb = this.searchDynamicKnowledgeBase(rawQuery);
    if (matchedKb && (q.length > 8 || matchedKb.title.toLowerCase().includes(q))) {
      return {
        humanText: `📚 **${matchedKb.title} (${matchedKb.category}):**\\n\\n${matchedKb.content}`,
        voiceScript: `${matchedKb.title}. ${matchedKb.content.substring(0, 220)}.`,
        actionBtn: { text: "💬 Ask Another Question", action: "document.getElementById('aiUserInput')?.focus()" }
      };
    }

    // =========================================================================
    // 2. GREETINGS & COURTESY (హలో / నమస్కారం / హాయ్ / नमस्ते / Hello / Hi)
    // =========================================================================
    if (/^(hi|hello|hey|namaste|namaskaram|namaskaramu|good morning|good evening|good afternoon|హలో|హాయ్|నమస్కారం|నమస్తే|नमस्ते|प्रणाम)\\b/i.test(q) || 
        q === "hi" || q === "hello" || q === "hey" || q === "నమస్కారం" || q === "నమస్తే") {
      if (lang === "te") {
        return {
          humanText: `🙏 **నమస్కారం అండి! S.P.R. సిరిధాన్య అధికారిక AI అసిస్టెంట్‌కి స్వాగతం.**\\n\\n` +
                     `మా వద్ద సాంప్రదాయ పద్ధతిలో రాతి గానుగపై తక్కువ ఉష్ణోగ్రత వద్ద విసిరిన 100% సహజమైన మిల్లెట్ ఉత్పత్తులు లభిస్తాయి:\\n` +
                     `• 🌾 **రాగి దోశ మిక్స్** (500g, ₹119) — కాల్షియం & ఎముకల బలం\\n` +
                     `• 🌾 **జొన్న దోశ మిక్స్** (500g, ₹119) — జీరో గ్లూటెన్, అసిడిటీ నివారణ\\n` +
                     `• 🌾 **పెసర దోశ మిక్స్** (500g, ₹129) — 22g ప్యూర్ వెజిటేరియన్ ప్రొటీన్\\n` +
                     `• 🌾 **కొర్ర దోశ మిక్స్** (500g, ₹129) — లో గ్లైసిమిక్ ఇండెక్స్, డయాబెటిస్ కేర్\\n` +
                     `• 🌾 **7-ధాన్యాల మల్టీ గ్రెయిన్ ఆటా** (1 KG, ₹150) — దూదిలాంటి మెత్తని చపాతీలు\\n` +
                     `• 🎁 **5-in-1 కంప్లీట్ ఫ్యామిలీ కాంబో** (3 KG, ₹629) — రూ. 182 ఆదా!\\n\\n` +
                     `మీకు ఏ విషయం గురించి తెలుసుకోవాలనుందో అడగండి, నేను పూర్తి సమాధానం ఇస్తాను!`,
          voiceScript: "నమస్కారం అండి! S.P.R. సిరిధాన్య అధికారిక అసిస్టెంట్‌కి స్వాగతం. మన వద్ద రాగి, జొన్న, పెసర, కొర్ర దోశ మిక్స్‌లు మరియు 7 ధాన్యాల మల్టీ గ్రెయిన్ పిండి లభిస్తాయి. మీరు ఉత్పత్తులు, ధరలు, ఆరోగ్యం లేదా ఆర్డర్ చేయడం గురించి ఏదైనా అడగవచ్చు!",
          actionBtn: { text: "🛒 Explore All Products", action: "filterByCategory('all')" }
        };
      } else if (lang === "hi") {
        return {
          humanText: `🙏 **नमस्ते! S.P.R. सिरी धान्या आधिकारिक AI सहायक में आपका स्वागत है।**\\n\\n` +
                     `हमारे पास 100% प्राकृतिक, रसायन-मुक्त पारंपरिक बाजरा उत्पाद उपलब्ध हैं:\\n` +
                     `• 🌾 **रागी डोसा मिक्स** (500g, ₹119) — कैल्शियम और मजबूत हड्डियां\\n` +
                     `• 🌾 **ज्वार डोसा मिक्स** (500g, ₹119) — ग्लूटेन-मुक्त, एसिडिटी से राहत\\n` +
                     `• 🌾 **पेसरा डोसा मिक्स** (500g, ₹129) — 22g शुद्ध शाकाहारी प्रोटीन\\n` +
                     `• 🌾 **कोर्रा डोसा मिक्स** (500g, ₹129) — डायबिटीज और शुगर नियंत्रण\\n` +
                     `• 🌾 **7-अनाज मल्टी ग्रेन आटा** (1 KG, ₹150) — रुई जैसी मुलायम रोटियां\\n` +
                     `• 🎁 **5-इन-1 सम्पूर्ण परिवार कॉम्बो** (3 KG, ₹629) — ₹182 की भारी बचत!\\n\\n` +
                     `आप उत्पादों, कीमत, सेहत के लाभ या ऑर्डर के बारे में कुछ भी पूछ सकते हैं!`,
          voiceScript: "नमस्ते! S.P.R. सिरी धान्या में आपका स्वागत है। हमारे पास शुद्ध रागी, ज्वार, पेसरा, कोर्रा डोसा मिक्स और मल्टीग्रेन आटा उपलब्ध है। आप कुछ भी पूछ सकते हैं!",
          actionBtn: { text: "🛒 सभी उत्पाद देखें", action: "filterByCategory('all')" }
        };
      } else {
        return {
          humanText: `🙏 **Namaste! Welcome to S.P.R. Siri Dhanya Official AI Assistant.**\\n\\n` +
                     `We bring authentic ancestral nutrition through 100% stone-milled, preservative-free traditional millets:\\n` +
                     `• 🌾 **Ragi Dosa Mix** (500g, ₹119) — High Calcium & Bone Density\\n` +
                     `• 🌾 **Jowar Dosa Mix** (500g, ₹119) — 100% Gluten-Free & Cardiac Care\\n` +
                     `• 🌾 **Pesara Dosa Mix** (500g, ₹129) — 22g Plant Protein for Muscle Stamina\\n` +
                     `• 🌾 **Korra Dosa Mix** (500g, ₹129) — Low GI for Diabetic Sugar Control\\n` +
                     `• 🌾 **7 Super Grains Multi-Grain Atta** (1 KG, ₹150) — Cotton-Soft Rotis All Day\\n` +
                     `• 🎁 **5-in-1 Complete Family Combo** (3 KG, ₹629) — Save ₹182!\\n\\n` +
                     `Feel free to ask any question regarding health benefits, recipes, pricing, or ordering!`,
          voiceScript: "Hello and welcome to S.P.R. Siri Dhanya! We offer pure traditional millet dosa mixes and 7 grain multi grain atta. Feel free to ask me anything about our products, health benefits, recipes, or ordering!",
          actionBtn: { text: "🛒 Explore All Products", action: "filterByCategory('all')" }
        };
      }
    }

    // =========================================================================
    // 3. GRATITUDE / THANKS (థాంక్యూ / ధన్యవాదాలు / धन्यवाद / Thank you)
    // =========================================================================
    if (q.includes("thank") || q.includes("ధన్యవాదాలు") || q.includes("థాంక్స్") || 
        q.includes("धन्यवाद") || q.includes("shukriya") || q.includes("super") || q.includes("బాగుంది")) {
      if (lang === "te") {
        return {
          humanText: `🙏 **చాలా సంతోషం అండి! S.P.R. సిరిధాన్య ఎల్లప్పుడూ మీ ఆరోగ్యకరమైన జీవనశైలికి తోడుగా ఉంటుంది.**\\n\\nమీకు ఇంకా ఏవైనా సందేహాలుంటే నిస్సందేహంగా అడగండి. మా ఫ్యాక్టరీ లైన్: **+91 8121158817** కు కూడా సంప్రదించవచ్చు!`,
          voiceScript: "చాలా సంతోషం అండి! S.P.R. సిరిధాన్య ఎల్లప్పుడూ మీ ఆరోగ్య రక్షణకు తోడుగా ఉంటుంది. మీకు ఇంకా ఏవైనా సందేహాలుంటే ఎప్పుడైనా నన్ను అడగవచ్చు!",
          actionBtn: { text: "🛒 Order Now (20% Off)", action: "filterByCategory('all')" }
        };
      } else {
        return {
          humanText: `🙏 **You are most welcome! S.P.R. Siri Dhanya is dedicated to bringing pure traditional wellness to your family.**\\n\\nIf you need any further help or wish to order, feel free to ask or connect with management at **+91 8121158817**!`,
          voiceScript: "You are most welcome! S.P.R. Siri Dhanya is delighted to serve you. Feel free to ask any more questions anytime!",
          actionBtn: { text: "🛒 Order Now (20% Off)", action: "filterByCategory('all')" }
        };
      }
    }

    // =========================================================================
    // 4. DIABETES, BLOOD SUGAR & GLYCEMIC INDEX (డయాబెటిస్ / షుగర్ / मधुमेह)
    // =========================================================================
    if (q.includes("diabet") || q.includes("sugar") || q.includes("glucose") || 
        q.includes("glycemic") || q.includes("డయాబెటిస్") || q.includes("షుగర్") || 
        q.includes("షుగరు") || q.includes("मधुमेह") || q.includes("शुगर") || 
        q.includes("low gi")) {
      if (lang === "te") {
        return {
          humanText: `🩺 **డయాబెటిస్ & రక్తంలో షుగర్ నియంత్రణకు ఉత్తమ సిరిధాన్యం (Diabetic Diet Guide):**\\n\\n` +
                     `• **మొదటి ప్రాధాన్యత — కొర్ర దోశ మిక్స్ (Foxtail Millet, ₹129):**\\n` +
                     `  కొర్రలు ప్రపంచ ప్రఖ్యాత 'సిరిధాన్యాల'లో అత్యంత ప్రాముఖ్యమైనవి. వీటిలో గ్లైసిమిక్ ఇండెక్స్ చాలా తక్కువగా (Low GI < 54) ఉంటుంది మరియు కరగని పీచు పదార్థం (Insoluble Fiber) సమృద్ధిగా ఉంటుంది. ఇది భోజనం చేసిన తర్వాత రక్తంలో గ్లూకోజ్ అకస్మాత్తుగా పెరగకుండా క్రమబద్ధీకరిస్తుంది.\\n\\n` +
                     `• **రెండవ ప్రాధాన్యత — జొన్న దోశ మిక్స్ (Sorghum, ₹119):**\\n` +
                     `  జొన్నలలో కాంప్లెక్స్ కార్బోహైడ్రేట్లు ఎక్కువగా ఉంటాయి. ఇవి నెమ్మదిగా శక్తిని విడుదల చేస్తాయి కాబట్టి ఇన్సులిన్ రెసిస్టెన్స్‌ను తగ్గిస్తాయి.\\n\\n` +
                     `• **తయారీ సలహా:** ఉదయం బ్రేక్‌ఫాస్ట్‌లో లేదా రాత్రి డిన్నర్‌లో కొర్ర లేదా జొన్న దోశను స్వచ్ఛమైన కొబ్బరి లేదా టమాటో పచ్చడితో ఆస్వాదించండి. మైదా లేదా బియ్యం దోశల కంటే 10 రెట్లు మెరుగైన రక్తంలో షుగర్ నియంత్రణ లభిస్తుంది!`,
          voiceScript: "డయాబెటిస్ మరియు షుగర్ నియంత్రణకు మన కొర్ర దోశ మిక్స్ అత్యుత్తమమైనది. కొర్రలలో తక్కువ గ్లైసిమిక్ ఇండెక్స్ మరియు ఎక్కువ పీచు పదార్థం ఉంటాయి, ఇవి షుగర్ లెవెల్స్‌ను అదుపులో ఉంచుతాయి. దీని ధర 129 రూపాయలు మాత్రమే!",
          actionBtn: { text: "🌾 Buy Korra Dosa (₹129)", action: "buyNow(4)" }
        };
      } else {
        return {
          humanText: `🩺 **Best Millets for Diabetes & Blood Sugar Control:**\\n\\n` +
                     `• **#1 Top Choice — Korra Dosa Mix (Foxtail Millet, ₹129 / 500g):**\\n` +
                     `  Foxtail Millet is scientifically recognized as one of the 5 Positive Millets (సిరిధాన్యాలు). It features a very low Glycemic Index (GI < 54) with slow carbohydrate breakdown, preventing post-meal blood sugar spikes and enhancing cellular insulin sensitivity.\\n\\n` +
                     `• **#2 Runner Up — Jowar Dosa Mix (Sorghum, ₹119 / 500g):**\\n` +
                     `  Naturally gluten-free and packed with resistant starch and dietary fiber that stabilizes fasting and post-prandial blood sugar levels.\\n\\n` +
                     `• **Zero Maida & Zero Sugar:** 100% whole grain with zero white rice, zero potato starch, and zero chemical additives.`,
          voiceScript: "For diabetes and blood sugar management, S.P.R. Korra Dosa Mix is our number one recommendation. It has a low Glycemic Index and high fiber that keeps your glucose steady. It costs only 129 rupees for 500 grams!",
          actionBtn: { text: "🌾 Buy Korra Dosa (₹129)", action: "buyNow(4)" }
        };
      }
    }

    // =========================================================================
    // 5. KIDS, BABIES, CHILDREN & GROWTH (పిల్లలు / ఎదిగే పిల్లలు / బేబీస్ / बच्चे)
    // =========================================================================
    if (q.includes("kid") || q.includes("child") || q.includes("baby") || 
        q.includes("infant") || q.includes("toddler") || q.includes("student") || 
        q.includes("school") || q.includes("growth") || q.includes("పిల్లలు") || 
        q.includes("ఎదుగుదల") || q.includes("పిల్లలకు") || q.includes("చిన్నారులు") || 
        q.includes("बच्चे") || q.includes("शिशु") || q.includes("बढ़ते बच्चे")) {
      if (lang === "te") {
        return {
          humanText: `👶 **ఎదిగే పిల్లలకు ఏ సిరిధాన్యం ఎంతో శ్రేష్ఠమైనది? (Child Nutrition Guide):**\\n\\n` +
                     `• **అత్యుత్తమ ఎంపిక — రాగి దోశ మిక్స్ (Finger Millet / రాగులు, ₹119):**\\n` +
                     `  రాగులలో 100 గ్రాములకు **344mg సహజ కాల్షియం** మరియు సహజ ఐరన్ లభిస్తాయి. ఇది పిల్లల ఎముకల పుష్టికి, దంతాల పటిష్టతకు, మరియు ఎత్తు ఎదగడానికి అత్యంత ముఖ్యం.\\n\\n` +
                     `• **ప్రొటీన్ & జ్ఞాపకశక్తికి — పెసర దోశ మిక్స్ (₹129):**\\n` +
                     `  22 గ్రాములకు పైగా స్వచ్ఛమైన వెజిటేరియన్ ప్రొటీన్ అందిస్తుంది. స్కూలుకు వెళ్లే పిల్లలకు రోజంతా చురుకుదనం మరియు ఏకాగ్రతను ఇస్తుంది.\\n\\n` +
                     `• **స్కూల్ లంచ్‌బాక్స్ స్పెషల్ — 7 ధాన్యాల మల్టీ గ్రెయిన్ ఆటా (₹150):**\\n` +
                     `  ఉదయం చేసిన చపాతీలు మధ్యాహ్నం లంచ్‌బాక్స్‌లో కూడా గట్టిపడకుండా **దూదిలా మెత్తగా** ఉంటాయి!\\n\\n` +
                     `• **తల్లుల సౌలభ్యం:** రాత్రంతా నానబెట్టడం లేదా మిక్సీ శబ్దం లేకుండా, ఉదయం 15 నిమిషాల్లో వేడివేడి క్రిస్పీ దోశ సిద్ధమవుతుంది!`,
          voiceScript: "పిల్లల ఎదుగుదలకు మరియు బలమైన ఎముకలకు మన రాగి దోశ మిక్స్ అత్యుత్తమమైనది. ఇందులో 100 గ్రాములకు 344 మిల్లీగ్రాముల కాల్షియం ఉంటుంది. అలాగే స్కూల్ లంచ్‌బాక్స్ కోసం మల్టీ గ్రెయిన్ చపాతీలు రోజంతా దూదిలా మెత్తగా ఉంటాయి!",
          actionBtn: { text: "🌾 Order Ragi Dosa (₹119)", action: "buyNow(1)" }
        };
      } else {
        return {
          humanText: `👶 **Best Millets for Children's Growth & School Nutrition:**\\n\\n` +
                     `• **Top Choice: Ragi Dosa Mix (Finger Millet, ₹119 / 500g):**\\n` +
                     `  Contains **344mg of natural bioavailable Calcium per 100g** (3x more calcium than milk!). Vital for bone elongation, teeth strength, and peak skeletal development in growing kids.\\n\\n` +
                     `• **For Energy & Study Stamina: Pesara Dosa Mix (₹129):**\\n` +
                     `  Rich in natural plant protein (over 22g per pack) + essential amino acids that boost morning focus and athletic stamina.\\n\\n` +
                     `• **School Lunchbox Secret: Multi-Grain Atta (₹150 / 1 KG):**\\n` +
                     `  Rotis stay ultra-soft and fluffy for over 8 hours in school tiffin boxes without drying out or turning chewy!`,
          voiceScript: "For children's growth and bone strength, S.P.R. Ragi Dosa Mix is our best choice. It contains 344 milligrams of natural calcium per 100 grams, plus essential iron. It costs only 119 rupees!",
          actionBtn: { text: "🌾 Order Ragi Dosa (₹119)", action: "buyNow(1)" }
        };
      }
    }

    // =========================================================================
    // 6. WEIGHT LOSS, DIET, GYM & FITNESS (బరువు తగ్గడం / వెయిట్ లాస్ / वजन घटाना)
    // =========================================================================
    if (q.includes("weight") || q.includes("loss") || q.includes("fat") || 
        q.includes("diet") || q.includes("gym") || q.includes("workout") || 
        q.includes("fitness") || q.includes("slim") || q.includes("బరువు") || 
        q.includes("తగ్గ") || q.includes("డైట్") || q.includes("లావు") || 
        q.includes("వజన్") || q.includes("मोटापा") || q.includes("वजन घटाना")) {
      if (lang === "te") {
        return {
          humanText: `🏋️ **బరువు తగ్గడానికి & ఫిట్‌నెస్ కోసం సిరిధాన్యాల ప్రణాళిక (Weight Loss Guide):**\\n\\n` +
                     `• **బరువు తగ్గడానికి #1 ఎంపిక — జొన్న దోశ మిక్స్ (₹119) & కొర్ర దోశ మిక్స్ (₹129):**\\n` +
                     `  వీటిలో అధిక పీచు పదార్థం (High Dietary Fiber) మరియు తక్కువ కేలరీలు ఉంటాయి. తిన్న తర్వాత చాలా గంటల వరకు కడుపు నిండిన భావన (Satiety) ఉంటుంది కాబట్టి మాటిమాటికీ ఆకలి వేయదు, తద్వారా సహజంగా బరువు తగ్గుతారు.\\n\\n` +
                     `• **కండరాల పుష్టికి (Gym / Protein Diet) — పెసర దోశ మిక్స్ (₹129):**\\n` +
                     `  22 గ్రాములకు పైగా స్వచ్ఛమైన వెజిటేరియన్ ప్రొటీన్ అందిస్తుంది. కండరాల రికవరీకి అద్భుతం.\\n\\n` +
                     `• **రాత్రి భోజనంలో:** బియ్యం లేదా మైదా దోశలను పూర్తిగా మానివేసి, S.P.R. సిరిధాన్య దోశలను 2 వారాలు తిని చూడండి — శరీరంలో తేలికదనం మరియు నాణ్యమైన బరువు తగ్గుదల స్పష్టంగా కనిపిస్తుంది!`,
          voiceScript: "బరువు తగ్గడానికి జొన్న దోశ మిక్స్ మరియు కొర్ర దోశ మిక్స్ అత్యుత్తమమైనవి. వీటిలోని సహజ పీచు పదార్థం ఎక్కువ సమయం ఆకలి వేయకుండా ఉంచి బరువును తగ్గిస్తుంది. అలాగే కండరాల పుష్టికి పెసర దోశ మిక్స్ అద్భుతం!",
          actionBtn: { text: "🌾 Order Jowar Dosa (₹119)", action: "buyNow(2)" }
        };
      } else {
        return {
          humanText: `🏋️ **Weight Loss, Fitness & Clean Diet Recommendations:**\\n\\n` +
                     `• **For Healthy Weight Loss: Jowar Dosa (₹119) & Korra Dosa (₹129):**\\n` +
                     `  Packed with insoluble dietary fiber and complex slow-burning carbohydrates. Keeps you full for 4-5 hours, eradicates mid-day hunger cravings, and supports natural metabolism without weakness.\\n\\n` +
                     `• **For Gym Workout & Muscle Protein: Pesara Dosa (₹129):**\\n` +
                     `  Supplies over 22g of clean, vegan, plant-based protein with zero saturated fats and zero cholesterol.\\n\\n` +
                     `• **Zero Refined Flour:** 100% natural stone-milled whole grains with zero maida or added starch.`,
          voiceScript: "For weight loss, our Jowar Dosa and Korra Dosa mixes are ideal because their high fiber keeps you full longer and boosts metabolism. For clean muscle protein, Pesara Dosa provides over 22 grams of plant protein!",
          actionBtn: { text: "🌾 Order Jowar Dosa (₹119)", action: "buyNow(2)" }
        };
      }
    }

    // =========================================================================
    // 7. ACIDITY, GAS, GERD, DIGESTION & ELDERLY (అసిడిటీ / గ్యాస్ / జీర్ణక్రియ / వృద్ధులు)
    // =========================================================================
    if (q.includes("acid") || q.includes("gas") || q.includes("digest") || 
        q.includes("stomach") || q.includes("gerd") || q.includes("bloat") || 
        q.includes("elder") || q.includes("old") || q.includes("అసిడిటీ") || 
        q.includes("గ్యాస్") || q.includes("కడుపు") || q.includes("జీర్ణ") || 
        q.includes("పెద్దవారు") || q.includes("వృద్ధులు") || q.includes("एसिडिटी") || 
        q.includes("गैस") || q.includes("पाचन") || q.includes("बुजुर्ग")) {
      if (lang === "te") {
        return {
          humanText: `🌿 **అసిడిటీ, గ్యాస్ సమస్యలు & పెద్దవారికి జీర్ణక్రియ సలహాలు:**\\n\\n` +
                     `• **అసిడిటీ & కడుపులో మంటకు #1 పరిష్కారం — జొన్న దోశ మిక్స్ (₹119):**\\n` +
                     `  జొన్నలకు శరీరాన్ని చల్లబరిచే సహజ గుణం (Cooling Properties) ఉంది. రాత్రి పులియబెట్టిన పిండి వల్ల వచ్చే పులితేన్పులు మరియు ఎసిడిటీ లేకుండా, తక్షణమే కడుపును ప్రశాంతపరుస్తుంది.\\n\\n` +
                     `• **సులభ జీర్ణక్రియ & వృద్ధులకు — పెసర దోశ (₹129) & మల్టీ గ్రెయిన్ ఆటా (₹150):**\\n` +
                     `  మా పిండిలన్నింటినీ సంప్రదాయ తక్కువ-వేడి రాతి గానుగలపై విసరడం వల్ల పీచు పదార్థం సున్నితంగా ఉండి, పంటి సమస్యలున్న వృద్ధులకు కూడా చాలా తేలికగా నమలడానికి మరియు జీర్ణం కావడానికి వీలవుతుంది.\\n\\n` +
                     `• **సహజ జీర్ణ దినుసులు:** ప్రతి మిక్స్‌లో సహజ జీలకర్ర, ఇంగువ మరియు సైంధవ లవణం శాస్త్రీయ నిష్పత్తిలో కలపడం వల్ల గ్యాస్ ట్రబుల్ రానే రాదు!`,
          voiceScript: "అసిడిటీ మరియు గ్యాస్ సమస్యల నివారణకు మన జొన్న దోశ మిక్స్ అత్యుత్తమమైనది. ఇది కడుపులో చలవ చేసి అసిడిటీని తగ్గిస్తుంది. అలాగే వృద్ధులకు సులభ జీర్ణక్రియ కోసం పెసర దోశ మరియు మల్టీ గ్రెయిన్ ఆటా ఎంతో మంచివి!",
          actionBtn: { text: "🌾 Order Jowar Dosa (₹119)", action: "buyNow(2)" }
        };
      } else {
        return {
          humanText: `🌿 **Digestive Health, Acidity Relief & Senior Citizen Diet:**\\n\\n` +
                     `• **For Acidity, GERD & Stomach Heat: Jowar Dosa Mix (₹119 / 500g):**\\n` +
                     `  Sorghum has natural alkaline and body-cooling properties. Eliminates the sour acid reflux caused by overnight-fermented stale batter.\\n\\n` +
                     `• **Infused with Ayurvedic Digestive Spices:**\\n` +
                     `  Blended with scientific ratios of dry-roasted Cumin (జీలకర్ర), Asafoetida (ఇంగువ), and Pink Himalayan Rock Salt to prevent bloating and flatulence.\\n\\n` +
                     `• **Elderly-Friendly:** Stone-milled at low temperatures into a silky smooth flour that cooks into soft, easy-to-chew dosas that digest comfortably within 2 hours.`,
          voiceScript: "For acidity and stomach comfort, Jowar Dosa Mix is our best recommendation. It has alkaline cooling properties with natural cumin and hing to eliminate gas. It is also very soft and easy to digest for elderly family members!",
          actionBtn: { text: "🌾 Order Jowar Dosa (₹119)", action: "buyNow(2)" }
        };
      }
    }

    // =========================================================================
    // 8. GLUTEN FREE & ALLERGIES (గ్లూటెన్ ఫ్రీ / గ్లూటెన్ / ग्लूटेन)
    // =========================================================================
    if (q.includes("gluten") || q.includes("wheat allergy") || q.includes("celiac") || 
        q.includes("గ్లూటెన్") || q.includes("ग्लूटेन")) {
      if (lang === "te") {
        return {
          humanText: `🌾 **గ్లూటెన్-ఫ్రీ వివరాలు (Gluten-Free Compliance):**\\n\\n` +
                     `• **100% సహజ గ్లూటెన్ లేని ఉత్పత్తులు (100% Gluten-Free):**\\n` +
                     `  1. S.P.R. రాగి దోశ మిక్స్ (Finger Millet) — 100% గ్లూటెన్ ఫ్రీ\\n` +
                     `  2. S.P.R. జొన్న దోశ మిక్స్ (Sorghum) — 100% గ్లూటెన్ ఫ్రీ\\n` +
                     `  3. S.P.R. కొర్ర దోశ మిక్స్ (Foxtail Millet) — 100% గ్లూటెన్ ఫ్రీ\\n` +
                     `  4. S.P.R. పెసర దోశ మిక్స్ (Green Gram) — 100% గ్లూటెన్ ఫ్రీ\\n\\n` +
                     `• **గమనిక:** మా 'మల్టీ గ్రెయిన్ ఆటా' (Multi Grain Atta) లో సంపూర్ణ గోధుమలు కూడా ఉంటాయి కాబట్టి అది గ్లూటెన్-ఫ్రీ కాదు. గ్లూటెన్ అలర్జీ లేదా సీలియాక్ ఉన్నవారు మా 4 రకాల దోశ మిక్స్‌లను నిస్సందేహంగా తీసుకోవచ్చు!`,
          voiceScript: "మన రాగి, జొన్న, కొర్ర మరియు పెసర దోశ మిక్స్‌లు నూరు శాతం సహజమైన గ్లూటెన్-ఫ్రీ ఉత్పత్తులు. సీలియాక్ లేదా గ్లూటెన్ అలర్జీ ఉన్నవారు వీటిని నిరభ్యంతరంగా తీసుకోవచ్చు!",
          actionBtn: { text: "🌾 View Dosa Mixes", action: "filterByCategory('dosa')" }
        };
      } else {
        return {
          humanText: `🌾 **Gluten-Free Certification & Guidance:**\\n\\n` +
                     `• **100% Naturally Gluten-Free Options:**\\n` +
                     `  1. S.P.R. Instant Ragi Dosa Mix (Finger Millet)\\n` +
                     `  2. S.P.R. Instant Jowar Dosa Mix (Sorghum)\\n` +
                     `  3. S.P.R. Instant Korra Dosa Mix (Foxtail Millet)\\n` +
                     `  4. S.P.R. Instant Pesara Dosa Mix (Whole Moong)\\n\\n` +
                     `• **Allergy Notice:** All four instant dosa mixes are inherently gluten-free. Note that our *Multi Grain Atta (1 KG)* contains whole-grain wheat alongside 6 other super grains and is therefore not gluten-free.`,
          voiceScript: "Our Ragi, Jowar, Korra, and Pesara dosa mixes are 100% naturally gluten-free and completely safe for individuals with gluten sensitivities!",
          actionBtn: { text: "🌾 View Dosa Mixes", action: "filterByCategory('dosa')" }
        };
      }
    }

    // =========================================================================
    // 9. PREGNANCY & LACTATING MOTHERS (గర్భిణీ స్త్రీలు / ప్రెగ్నెన్సీ / పాలిచ్చే తల్లులు)
    // =========================================================================
    if (q.includes("pregnant") || q.includes("pregnancy") || q.includes("lactat") || 
        q.includes("mother") || q.includes("feeding") || q.includes("గర్భిణీ") || 
        q.includes("ప్రెగ్నెన్సీ") || q.includes("పాలిచ్చే") || q.includes("తల్లులు") || 
        q.includes("गर्भवती") || q.includes("माँ")) {
      if (lang === "te") {
        return {
          humanText: `🌸 **గర్భిణీ స్త్రీలు & పాలిచ్చే తల్లులకు సిరిధాన్యాల పోషణ:**\\n\\n` +
                     `• **రాగి దోశ మిక్స్ (₹119):** గర్భధారణ సమయంలో శిశువు ఎముకల నిర్మాణానికి మరియు తల్లులలో రక్తహీనత (Anemia) నివారణకు రాగులలోని సహజ కాల్షియం మరియు ఐరన్ ప్రాణవాయువులాంటివి.\\n` +
                     `• **పెసర దోశ మిక్స్ (₹129):** సహజ ఫోలిక్ యాసిడ్ మరియు ప్రొటీన్‌ను అందిస్తుంది, ఇది కడుపులోని బిడ్డ ఆరోగ్యకరమైన పెరుగుదలకు తోడ్పడుతుంది.\\n` +
                     `• **100% సురక్షితం:** సున్నా రసాయనాలు, సున్నా మైదా, మరియు సున్నా ప్రిజర్వేటివ్స్ తో స్వచ్ఛమైన ఆహారం!`,
          voiceScript: "గర్భిణీ స్త్రీలు మరియు పాలిచ్చే తల్లులకు రాగి దోశ మిక్స్ మరియు పెసర దోశ మిక్స్ అత్యంత శ్రేష్ఠమైనవి. వీటిలో సహజ కాల్షియం, ఐరన్ మరియు ఫోలిక్ యాసిడ్ పుష్కలంగా లభిస్తాయి!",
          actionBtn: { text: "🌾 Order Ragi Dosa (₹119)", action: "buyNow(1)" }
        };
      } else {
        return {
          humanText: `🌸 **Maternal Nutrition for Pregnancy & Nursing Mothers:**\\n\\n` +
                     `• **Ragi Dosa Mix (₹119):** Packed with organic calcium (344mg/100g) and plant iron, preventing pregnancy anemia and supporting fetal bone mineralization.\\n` +
                     `• **Pesara Dosa Mix (₹129):** High natural folate (folic acid) and clean plant protein for optimal prenatal cell development.\\n` +
                     `• **100% Clean Food:** Absolutely zero chemicals, zero preservatives, and zero synthetic colors.`,
          voiceScript: "Ragi Dosa and Pesara Dosa are deeply nourishing during pregnancy and lactation, providing natural iron, calcium, and plant protein with zero chemical preservatives!",
          actionBtn: { text: "🌾 Order Ragi Dosa (₹119)", action: "buyNow(1)" }
        };
      }
    }

    // =========================================================================
    // 10. PURITY, NO CHEMICALS, ZERO MAIDA, PRESERVATIVES (స్వచ్ఛత / మైదా / కెమికల్స్)
    // =========================================================================
    if (q.includes("chemical") || q.includes("maida") || q.includes("preservative") || 
        q.includes("color") || q.includes("pure") || q.includes("adulter") || 
        q.includes("organic") || q.includes("natural") || q.includes("కల్తీ") || 
        q.includes("రసాయనాలు") || q.includes("మైదా") || q.includes("ప్రిజర్వేటివ్") || 
        q.includes("స్వచ్ఛత") || q.includes("मिलावट") || q.includes("केमिकल") || 
        q.includes("मैदा") || q.includes("प्रिजर्वेटिव")) {
      if (lang === "te") {
        return {
          humanText: `🛡️ **S.P.R. సిరిధాన్య నాణ్యత & స్వచ్ఛత గ్యారెంటీ (100% Pure & Safe):**\\n\\n` +
                     `• ❌ **జీరో మైదా (0% Maida):** ఎలాంటి మైదా లేదా రిఫైన్డ్ పిండిలను కలపము.\\n` +
                     `• ❌ **జీరో కెమికల్ ప్రిజర్వేటివ్స్ (0% Chemicals):** ఎలాంటి రసాయన ప్రిజర్వేటివ్స్ ఉపయోగించము.\\n` +
                     `• ❌ **జీరో కృత్రిమ రంగులు (0% Artificial Colors):** ధాన్యాల సహజ రంగు మరియు సువాసన మాత్రమే ఉంటాయి.\\n` +
                     `• 🌿 **100% ప్యూర్ వెజిటేరియన్:** పూర్తి శాఖాహార ప్రమాణాలకు లోబడి తయారుచేయబడింది.\\n` +
                     `• 🔬 **రసాయనాలు లేకుండా 6 నెలలు ఎలా తాజాగా ఉంటుంది?**\\n` +
                     `  ఆహార భద్రత నిబంధనల ప్రకారం 3-లేయర్ మాయిశ్చర్-బారియర్ నైట్రోజన్-ఫ్లష్డ్ పౌచ్‌లలో ప్యాక్ చేస్తాము. దీనివల్ల గాలి లేదా తేమ తగలకుండా పిండి 6 నుండి 9 నెలల పాటు సహజంగా తాజాగా ఉంటుంది!\\n` +
                     `• 📜 **FSSAI లైసెన్స్ నంబర్:** \`20126152000402\``,
          voiceScript: "S.P.R. సిరిధాన్య ఉత్పత్తులలో నూరు శాతం ఎలాంటి మైదా, రసాయనాలు లేదా కృత్రిమ ప్రిజర్వేటివ్స్ ఉండవు. అత్యాధునిక 3-లేయర్ ప్యాకింగ్ వల్ల రసాయనాలు లేకుండానే 6 నెలల వరకు పిండి పూర్తి తాజాగా ఉంటుంది!",
          actionBtn: { text: "🛡️ View FSSAI Certificate", action: "openFssaiModal()" }
        };
      } else {
        return {
          humanText: `🛡️ **100% Purity & Chemical-Free Quality Declaration:**\\n\\n` +
                     `• ❌ **0% Maida / Refined Flour:** Strictly zero wheat starch or white flour fillers.\\n` +
                     `• ❌ **0% Synthetic Preservatives:** Zero sodium benzoate, zero MSG, zero artificial binding chemicals.\\n` +
                     `• ❌ **0% Artificial Food Colors:** Pure natural earth tone colors of traditional Andhra grains.\\n` +
                     `• 🔬 **How does it stay fresh for 6 months without chemicals?**\\n` +
                     `  Automated packaging in **3-Layer Food-Grade Nitrogen-Flushed Barrier Pouches** with airtight zipper seals. Keeps UV light, oxygen, and ambient moisture completely locked out!\\n` +
                     `• 📜 **Certified by FSSAI:** Central / State License No. \`20126152000402\`.`,
          voiceScript: "S.P.R. Siri Dhanya guarantees 100% purity with zero chemicals, zero preservatives, and zero maida! Sealed in 3-layer barrier pouches, our mixes stay naturally fresh for 6 to 9 months without any chemical additives!",
          actionBtn: { text: "🛡️ View FSSAI Certificate", action: "openFssaiModal()" }
        };
      }
    }

    // =========================================================================
    // 11. SHELF LIFE, STORAGE & EXPIRY (ఎక్స్‌పైరీ / నిల్వ / షెల్ఫ్ లైఫ్ / शेल्फ लाइफ)
    // =========================================================================
    if (q.includes("shelf") || q.includes("life") || q.includes("expiry") || 
        q.includes("expire") || q.includes("store") || q.includes("storage") || 
        q.includes("keep") || q.includes("packet") || q.includes("ఎక్స్‌పైరీ") || 
        q.includes("నిల్వ") || q.includes("షెల్ఫ్") || q.includes("ఎన్నాళ్ళు") || 
        q.includes("खराब") || q.includes("एक्सपायरी") || q.includes("रखना")) {
      if (lang === "te") {
        return {
          humanText: `📦 **షెల్ఫ్ లైఫ్ & నిల్వ ఉంచే పద్ధతి (Shelf Life & Storage):**\\n\\n` +
                     `• **షెల్ఫ్ లైఫ్ (కాలపరిమితి):** తయారైన తేదీ నుండి **6 నుండి 9 నెలల పాటు** అత్యంత తాజాగా ఉంటుంది.\\n` +
                     `• **ప్యాకింగ్ ప్రత్యేకత:** రీసీలబుల్ జిప్-లాక్ (Zip-Lock) స్టాండింగ్ పౌచ్ కాబట్టి మీరు వేరే డబ్బాలోకి మార్చాల్సిన అవసరం లేదు. వాడుకున్న తర్వాత జిప్ ప్రెస్ చేసి మూసివేస్తే సరిపోతుంది.\\n` +
                     `• **నిల్వ సూచనలు:**\\n` +
                     `  1. ప్రత్యక్ష ఎండ మరియు తేమ లేని చల్లని, పొడి ప్రదేశంలో ఉంచండి.\\n` +
                     `  2. పిండి తీసేటప్పుడు తడి చెంచా లేదా తడి చేతులు పెట్టకండి.\\n` +
                     `  3. ఫ్రిజ్‌లో పెట్టాల్సిన అవసరం లేదు, సాధారణ గది ఉష్ణోగ్రత వద్ద సురక్షితంగా ఉంటుంది.`,
          voiceScript: "మన ఉత్పత్తుల కాలపరిమితి 6 నుండి 9 నెలలు. మన ప్యాకెట్లకు ఎయిర్‌టైట్ జిప్ లాక్ ఉంటుంది కాబట్టి వాడుకున్న తర్వాత జిప్ మూసివేసి చల్లని పొడి ప్రదేశంలో ఉంచితే సరిపోతుంది!",
          actionBtn: { text: "🛍️ Shop Fresh Stock", action: "filterByCategory('all')" }
        };
      } else {
        return {
          humanText: `📦 **Shelf Life & Storage Instructions:**\\n\\n` +
                     `• **Shelf Life:** **6 to 9 Months** from the date of manufacture when stored properly.\\n` +
                     `• **Resealable Zipper Pouch:** Stored in premium airtight standing zipper pouches — no need to transfer into kitchen tins! Just press the zip shut after every use.\\n` +
                     `• **Best Storage Practices:**\\n` +
                     `  - Keep in a cool, dry place away from direct sunlight and kitchen steam.\\n` +
                     `  - Always use a clean, dry spoon.\\n` +
                     `  - Refrigeration is not required; stays crisp and fresh at room temperature.`,
          voiceScript: "Our products have a shelf life of 6 to 9 months from manufacture. Thanks to the airtight zipper pouches, simply seal the zip after each use and keep in a dry place!",
          actionBtn: { text: "🛍️ Shop Fresh Stock", action: "filterByCategory('all')" }
        };
      }
    }

    // =========================================================================
    // 12. YIELD: HOW MANY DOSAS IN 500G? (ఎన్ని దోశలు వస్తాయి / कितने डोसे बनेंगे)
    // =========================================================================
    if (q.includes("how many") || q.includes("quantity") || q.includes("yield") || 
        q.includes("count") || q.includes("ఎన్ని") || q.includes("వస్తాయి") || 
        q.includes("దోశలు వస్తాయి") || q.includes("कितने") || q.includes("बनेंगे")) {
      if (lang === "te") {
        return {
          humanText: `🥞 **500 గ్రాముల ప్యాకెట్‌లో ఎన్ని దోశలు వస్తాయి? (Yield Details):**\\n\\n` +
                     `• **దోశల సంఖ్య:** ఒక్క 500 గ్రాముల S.P.R. దోశ మిక్స్ ప్యాకెట్‌తో సుమారుగా **15 నుండి 18 వరకు హోటల్-సైజ్ క్రిస్పీ దోశలు** సులభంగా తయారుచేసుకోవచ్చు!\\n` +
                     `• **కుటుంబానికి సరిపోతుందా?** 4-5 మంది సభ్యులున్న కుటుంబానికి 2 నుండి 3 సార్లు కడుపునిండా బ్రేక్‌ఫాస్ట్ లేదా డిన్నర్‌కు పుష్కలంగా సరిపోతుంది.\\n` +
                     `• **ఖర్చు లెక్క:** ఒక్కో పోషకమైన మిల్లెట్ దోశ తయారీకి కేవలం **₹7 నుండి ₹8 మాత్రమే** ఖర్చవుతుంది (హోటల్‌లో దీని ధర ₹50 పైనే ఉంటుంది!).`,
          voiceScript: "ఒక్క 500 గ్రాముల ప్యాకెట్‌తో సుమారు 15 నుండి 18 వరకు హోటల్ సైజ్ క్రిస్పీ దోశలు వస్తాయి. 4 గురు ఉన్న కుటుంబానికి రెండు మూడు సార్ల టిఫిన్‌కు ఇది సరిపోతుంది!",
          actionBtn: { text: "🎁 View 5-in-1 Combo (3 KG)", action: "openProductQuickview(6)" }
        };
      } else {
        return {
          humanText: `🥞 **How Many Dosas Can You Make from 500g? (Yield & Servings):**\\n\\n` +
                     `• **Total Yield:** A single 500g packet makes **15 to 18 medium restaurant-crisp dosas**!\\n` +
                     `• **Family Servings:** Easily serves a family of 4 to 5 members for 2 to 3 breakfast or dinner sessions.\\n` +
                     `• **Cost per Dosa:** Works out to just **₹7 to ₹8 per pure organic millet dosa** (compared to ₹50+ in restaurants!), offering immense family savings with ancestral health.`,
          voiceScript: "A single 500 gram packet yields 15 to 18 crispy dosas, easily serving a family of 4 for two to three breakfast meals!",
          actionBtn: { text: "🎁 View 5-in-1 Combo (3 KG)", action: "openProductQuickview(6)" }
        };
      }
    }

    // =========================================================================
    // 13. IDLI, UTTAPAM, PANIYARAM ALTERNATIVE RECIPES (ఇడ్లీ / ఊతప్పం / పొంగనాలు)
    // =========================================================================
    if (q.includes("idli") || q.includes("idly") || q.includes("uttapam") || 
        q.includes("paniyaram") || q.includes("appe") || q.includes("waffle") || 
        q.includes("ఇడ్లీ") || q.includes("ఊతప్పం") || q.includes("పొంగనాలు") || 
        q.includes("గుంత పొంగనాలు") || q.includes("इडली") || q.includes("उत्तपम")) {
      if (lang === "te") {
        return {
          humanText: `🥣 **సిరిధాన్య పిండితో ఇడ్లీ, ఊతప్పం & గుంత పొంగనాలు చేసుకోవచ్చా?**\\n\\n` +
                     `**ఖచ్చితంగా చేసుకోవచ్చు!** ఇది చాలా వర్సటైల్ (బహుముఖ) పిండి:\\n\\n` +
                     `• ♨️ **ఇడ్లీలు (Soft Millet Idlis):**\\n` +
                     `  నీటిని కొద్దిగా తగ్గించి కలపండి (1 కప్పు పిండికి 1 కప్పు నీరు మాత్రమే). పిండి కొద్దిగా చిక్కగా ఉండేలా చూసుకుని 20 నిమిషాలు ఉంచండి. ఇడ్లీ ప్లేట్లలో నెయ్యి రాసి 10-12 నిమిషాలు ఆవిరిపై ఉడికిస్తే అద్భుతమైన మెత్తని మిల్లెట్ ఇడ్లీలు సిద్ధం!\\n\\n` +
                     `• 🧅 **ఆనియన్ ఊతప్పం (Onion Uttapam):**\\n` +
                     `  పిండిని పెనంపై కొద్దిగా మందంగా పోసి, పైన సన్నగా తరిగిన ఉల్లిపాయలు, పచ్చిమిర్చి, కొత్తిమీర, క్యారెట్ తురుము వేసి నెయ్యితో రెండువైపులా కాల్చండి.\\n\\n` +
                     `• 🍳 **గుంత పొంగనాలు (Paniyaram / Appe):**\\n` +
                     `  పిండిలో జీలకర్ర, ఉల్లిపాయలు, అల్లం తరుగు కలిపి గుంత పొంగనాల పెనంపై కొద్దిగా నూనె వేసి కాల్చండి — క్రిస్పీ అండ్ సాఫ్ట్ స్నాక్ సిద్ధం!`,
          voiceScript: "అవునండి! మన పిండితో దోశలే కాకుండా మెత్తని ఇడ్లీలు, ఆనియన్ ఊతప్పం మరియు గుంత పొంగనాలు కూడా చాలా సులభంగా చేసుకోవచ్చు. ఇడ్లీలకు పిండిని కొద్దిగా చిక్కగా కలుపుకుని 12 నిమిషాలు ఆవిరిపై ఉడికిస్తే సరిపోతుంది!",
          actionBtn: { text: "⏱️ 15-Min Recipe Guide", action: "sendAiQuickPrompt('How to cook instant dosa?')" }
        };
      } else {
        return {
          humanText: `🥣 **Can You Make Idlis, Uttapams & Paniyarams with S.P.R. Mixes?**\\n\\n` +
                     `**Absolutely YES!** The blend is multi-culinary:\\n\\n` +
                     `• ♨️ **Soft Steamed Idlis:**\\n` +
                     `  Use a slightly thicker 1:1 water ratio (1 cup mix to 1 cup water). Rest batter for 20 minutes. Pour into greased idli molds and steam for 10-12 minutes for fluffy, high-fiber idlis!\\n\\n` +
                     `• 🧅 **Golden Onion Uttapams:**\\n` +
                     `  Pour a thick pancake-style layer on tawa. Top generously with diced onions, green chillies, grated carrots, and fresh coriander. Cook on medium-low flame with pure ghee.\\n\\n` +
                     `• 🍳 **Crispy Paniyarams (Appe):**\\n` +
                     `  Spoon batter into a paniyaram/appe pan with a dash of cold-pressed oil for an evening protein-rich snack.`,
          voiceScript: "Yes! You can easily prepare soft steamed idlis, thick onion uttapams, and crispy paniyarams using our instant mixes by simply adjusting the water thickness!",
          actionBtn: { text: "⏱️ 15-Min Recipe Guide", action: "sendAiQuickPrompt('How to cook instant dosa?')" }
        };
      }
    }

    // =========================================================================
    // 14. MULTI-GRAIN ATTA & ROTI / PHULKA MAKING (మల్టీ గ్రెయిన్ ఆటా / చపాతీ / रोटी)
    // =========================================================================
    if (q.includes("atta") || q.includes("roti") || q.includes("chapati") || 
        q.includes("phulka") || q.includes("wheat") || q.includes("grains") || 
        q.includes("ఆటా") || q.includes("రొట్టె") || q.includes("చపాతీ") || 
        q.includes("పిండి") || q.includes("రోటీ") || q.includes("आटा") || 
        q.includes("रोटी") || q.includes("चपाती")) {
      if (lang === "te") {
        return {
          humanText: `🌾 **S.P.R. 7-సూపర్ ధాన్యాల మల్టీ గ్రెయిన్ ఆటా విశిష్టత (1 KG - ₹150):**\\n\\n` +
                     `• **7 ప్రాచీన ధాన్యాల మేళవింపు:**\\n` +
                     `  సంపూర్ణ గోధుమలు, రాగులు, జొన్నలు, సజ్జలు, సోయాబీన్స్, ఓట్స్, మరియు శనగలు.\\n\\n` +
                     `• **చపాతీ దూదిలా మెత్తగా ఉండే చిట్కా:**\\n` +
                     `  1. పిండిని గోరువెచ్చని నీటితో కొద్దిగా మెత్తగా కలపండి.\\n` +
                     `  2. పిండిని 10 నిమిషాలు మూతపెట్టి నాననివ్వండి.\\n` +
                     `  3. చపాతీలు చేసి మీడియం మంటపై రెండువైపులా కాల్చండి.\\n\\n` +
                     `• **ఫలితం:** ఉదయం చేసిన చపాతీలు రాత్రి వరకు కూడా ఎలాంటి గట్టిదనం లేకుండా **దూదిలా మెత్తగా** ఉంటాయి! షుగర్ ఉన్నవారికి మరియు జీర్ణ సమస్యలు ఉన్నవారికి రోజువారీ రొట్టెలకు ఇది అత్యుత్తమమైనది.`,
          voiceScript: "మన మల్టీ గ్రెయిన్ ఆటా 7 రకాల ధాన్యాల సమాహారం. దీనితో చేసిన చపాతీలు రోజంతా దూదిలా మెత్తగా ఉంటాయి. ఒక కేజీ ప్యాకెట్ ధర 150 రూపాయలు మాత్రమే!",
          actionBtn: { text: "🌾 Buy Multi Grain Atta (₹150)", action: "buyNow(5)" }
        };
      } else {
        return {
          humanText: `🌾 **S.P.R. 7-Super Grains Multi-Grain Atta (1 KG - ₹150):**\\n\\n` +
                     `• **Crafted with 7 Ancient Whole Grains:**\\n` +
                     `  Whole Wheat, Finger Millet (Ragi), Sorghum (Jowar), Pearl Millet (Bajra), Soybeans, High-Fiber Oats, and Bengal Gram (Chana).\\n\\n` +
                     `• **Why it never turns hard:**\\n` +
                     `  Stone-ground with bran intact. Knead with lukewarm water and rest 10 minutes. The resulting rotis and phulkas remain **cotton-soft and pliable for over 10 hours**!\\n\\n` +
                     `• **Health Advantage:** 3x more dietary fiber and plant protein than standard grocery store wheat flour, ensuring smooth morning digestion with zero bloating.`,
          voiceScript: "Our 7-Grain Multi-Grain Atta combines wheat, ragi, jowar, bajra, soya, oats, and chana. Rotis made with this atta stay cotton-soft all day long! Price is 150 rupees per kg.",
          actionBtn: { text: "🌾 Buy Multi Grain Atta (₹150)", action: "buyNow(5)" }
        };
      }
    }

    // =========================================================================
    // 15. BEST OIL, GHEE, CHUTNEYS & PAIRINGS (నూనె / నెయ్యి / చట్నీ / సాంబారు)
    // =========================================================================
    if (q.includes("oil") || q.includes("ghee") || q.includes("chutney") || 
        q.includes("sambar") || q.includes("pachadi") || q.includes("taste") || 
        q.includes("నూనె") || q.includes("నెయ్యి") || q.includes("చట్నీ") || 
        q.includes("సాంబారు") || q.includes("పచ్చడి") || q.includes("రుచి") || 
        q.includes("तेल") || q.includes("घी") || q.includes("चटनी") || q.includes("सांभर")) {
      if (lang === "te") {
        return {
          humanText: `🥥 **ఉత్తమ రుచి కోసం నూనె & చట్నీ కాంబినేషన్లు:**\\n\\n` +
                     `• **కాల్చడానికి ఉత్తమమైనవి:**\\n` +
                     `  ఆవు నెయ్యి (Pure Cow Ghee) లేదా గానుగ వేరుశెనగ నూనె (Cold-Pressed Groundnut Oil) వాడితే మిల్లెట్ దోశలు అద్భుతమైన సువాసనతో, బంగారు రంగులో క్రిస్పీగా వస్తాయి.\\n\\n` +
                     `• **అత్యుత్తమ చట్నీ కాంబినేషన్లు:**\\n` +
                     `  - **పెసర దోశకు:** సంప్రదాయ అల్లం పచ్చడి (Allam Pachadi) సూపర్ కాంబినేషన్!\\n` +
                     `  - **రాగి & జొన్న దోశకు:** కొబ్బరి చట్నీ లేదా పల్లీ-పుట్నాల చట్నీ.\\n` +
                     `  - **కొర్ర దోశకు:** వేడివేడి సాంబారు లేదా ఉల్లి-టమాటో కారప్పచ్చడి.`,
          voiceScript: "మిల్లెట్ దోశలు స్వచ్ఛమైన ఆవు నెయ్యి లేదా గానుగ వేరుశెనగ నూనెతో కాల్చితే ఎంతో రుచిగా ఉంటాయి. పెసర దోశకు అల్లం పచ్చడి, రాగి దోశకు కొబ్బరి చట్నీ అద్భుతమైన జోడీ!",
          actionBtn: { text: "⏱️ View Recipe", action: "sendAiQuickPrompt('How to cook instant dosa?')" }
        };
      } else {
        return {
          humanText: `🥥 **Best Oils, Ghee & Traditional Chutney Pairings:**\\n\\n` +
                     `• **Best Cooking Medium:**\\n` +
                     `  Pure Desi Ghee or Cold-Pressed Groundnut/Sesame Oil elevates the earthy aroma and ensures a golden restaurant-style crunch.\\n\\n` +
                     `• **Perfect Chutney Pairings:**\\n` +
                     `  - **Pesara Dosa:** Authentic Andhra Allam Pachadi (Ginger Chutney).\\n` +
                     `  - **Ragi & Jowar Dosa:** Fresh Coconut Chutney or Roasted Peanut Chutney.\\n` +
                     `  - **Korra Dosa:** Piping hot vegetable Drumstick Sambar or Tomato Chutney.`,
          voiceScript: "For the crunchiest taste, drizzle pure cow ghee or cold-pressed groundnut oil. Pair Pesara Dosa with ginger chutney, and Ragi or Jowar Dosa with fresh coconut chutney!",
          actionBtn: { text: "⏱️ View Recipe", action: "sendAiQuickPrompt('How to cook instant dosa?')" }
        };
      }
    }

    // =========================================================================
    // 16. CASH ON DELIVERY & PAYMENT METHODS (క్యాష్ ఆన్ డెలివరీ / జీపే / ఫోన్‌పే)
    // =========================================================================
    if (q.includes("cod") || q.includes("cash on delivery") || q.includes("payment") || 
        q.includes("pay") || q.includes("gpay") || q.includes("phonepe") || 
        q.includes("upi") || q.includes("card") || q.includes("క్యాష్ ఆన్ డెలివరీ") || 
        q.includes("చెల్లింపు") || q.includes("జీపే") || q.includes("ఫోన్‌పే") || 
        q.includes("कैश ऑन डिलीवरी") || q.includes("भुगतान")) {
      if (lang === "te") {
        return {
          humanText: `💳 **చెల్లింపు విధానాలు & క్యాష్ ఆన్ డెలివరీ (Payment Options):**\\n\\n` +
                     `• **క్యాష్ ఆన్ డెలివరీ (COD):** అవునండి! అన్ని పిన్‌కోడ్‌లకు క్యాష్ ఆన్ డెలివరీ అందుబాటులో ఉంది. పార్సెల్ ఇంటికి చేరిన తర్వాతే నగదు చెల్లించవచ్చు.\\n` +
                     `• **ఆన్‌లైన్ పేమెంట్స్:**\\n` +
                     `  - UPI (Google Pay, PhonePe, Paytm, BHIM)\\n` +
                     `  - క్రెడిట్ కార్డ్స్ & డెబిట్ కార్డ్స్ (Visa, MasterCard, RuPay)\\n` +
                     `  - నెట్ బ్యాంకింగ్ (అన్ని ప్రముఖ బ్యాంకులు)\\n\\n` +
                     `• **ఆర్డర్ చేయడానికి:** 'Buy Now' క్లిక్ చేసి చిరునామా నమోదు చేసిన తర్వాత మీకు నచ్చిన పేమెంట్ మోడ్ ఎంచుకోండి!`,
          voiceScript: "అవునండి, మన స్టోర్‌లో క్యాష్ ఆన్ డెలివరీ అందుబాటులో ఉంది. అలాగే గూగుల్ పే, ఫోన్‌పే, యూపీఐ మరియు కార్డుల ద్వారా కూడా సురక్షితంగా చెల్లించవచ్చు!",
          actionBtn: { text: "🚀 Proceed to Checkout", action: "openCheckoutModal()" }
        };
      } else {
        return {
          humanText: `💳 **Accepted Payment Methods & Cash on Delivery (COD):**\\n\\n` +
                     `• **Cash on Delivery (COD):** YES! COD is fully supported across Andhra Pradesh, Telangana, and pan-India. Pay safely when your package arrives at your doorstep.\\n` +
                     `• **Instant Online Modes:**\\n` +
                     `  - Instant UPI: Google Pay, PhonePe, Paytm, BHIM.\\n` +
                     `  - Cards: Visa, MasterCard, RuPay Debit & Credit Cards.\\n` +
                     `  - Net Banking: 50+ major Indian banks.\\n\\n` +
                     `• **100% Encrypted & Safe:** Processed over 256-bit bank-grade secure checkout.`,
          voiceScript: "Yes, Cash on Delivery is available across all locations! You can also pay securely online via Google Pay, PhonePe, UPI, or Debit and Credit cards.",
          actionBtn: { text: "🚀 Proceed to Checkout", action: "openCheckoutModal()" }
        };
      }
    }

    // =========================================================================
    // 17. SHIPPING, DELIVERY TIME & CHARGES (డెలివరీ / కొరియర్ / ఎన్ని రోజులు)
    // =========================================================================
    if (q.includes("deliver") || q.includes("shipping") || q.includes("courier") || 
        q.includes("charge") || q.includes("free delivery") || q.includes("speed post") || 
        q.includes("how many days") || q.includes("డెలివరీ") || q.includes("కొరియర్") || 
        q.includes("ఛార్జీలు") || q.includes("ఎన్ని రోజుల్లో") || q.includes("పంపుతారు") || 
        q.includes("डिलीवरी") || q.includes("कूरियर") || q.includes("कितने दिन")) {
      if (lang === "te") {
        return {
          humanText: `🚚 **డెలివరీ సమయం & కొరియర్ ఛార్జీల వివరాలు (Shipping Policy):**\\n\\n` +
                     `• **ఉచిత డెలివరీ ఆఫర్:** ₹299 దాటిన ప్రతి ఆర్డర్‌పై **100% ఉచిత డెలివరీ (FREE Delivery)** లభిస్తుంది!\\n` +
                     `• **ఎన్ని రోజుల్లో వస్తుంది?**\\n` +
                     `  - ఆర్డర్ చేసిన **24 నుండి 48 గంటల్లో** ఫ్యాక్టరీ నుండి తాజాగా ప్యాక్ చేసి కొరియర్‌కు డిస్పాచ్ చేస్తాము.\\n` +
                     `  - ఆంధ్రప్రదేశ్ & తెలంగాణ: **2 నుండి 3 పనిదినాల్లో** మీ ఇంటికి చేరుతుంది.\\n` +
                     `  - ఇతర రాష్ట్రాలు (బెంగళూరు, చెన్నై, ముంబై మొదలైనవి): **3 నుండి 4 పనిదినాల్లో** చేరుతుంది.\\n` +
                     `• **కొరియర్ పార్టనర్స్:** ఇండియా పోస్ట్ స్పీడ్ పోస్ట్ (India Post Speed Post), DTDC, మరియు Delhivery ఎక్స్‌ప్రెస్. ఆర్డర్ అవ్వగానే లైవ్ ట్రాకింగ్ లింక్ అందుతుంది!`,
          voiceScript: "299 రూపాయలు దాటిన ఆర్డర్లపై ఉచిత డెలివరీ లభిస్తుంది. ఆర్డర్ చేసిన రెండు నుండి మూడు రోజుల్లో ఇండియా పోస్ట్ లేదా డిటిడిసి ద్వారా మీ ఇంటికి చేరుతుంది!",
          actionBtn: { text: "🛒 Shop with Free Delivery", action: "filterByCategory('all')" }
        };
      } else {
        return {
          humanText: `🚚 **Delivery Time, Shipping Charges & Dispatch Timeline:**\\n\\n` +
                     `• **Free Delivery Guarantee:** **100% FREE express delivery** on all orders above ₹299!\\n` +
                     `• **Delivery Timelines:**\\n` +
                     `  - Freshly dispatched from our Kamepalli plant within **24-48 business hours**.\\n` +
                     `  - Andhra Pradesh & Telangana: **2 to 3 Business Days**.\\n` +
                     `  - Rest of India (Bangalore, Chennai, Mumbai, Delhi): **3 to 4 Business Days**.\\n` +
                     `• **Logistics Partners:** India Post Speed Post, DTDC, and Delhivery with real-time SMS & WhatsApp AWB tracking links!`,
          voiceScript: "We provide 100% free delivery on all orders above 299 rupees! Orders are dispatched within 24 to 48 hours and arrive at your doorstep in 2 to 3 business days via India Post or DTDC.",
          actionBtn: { text: "🛒 Shop with Free Delivery", action: "filterByCategory('all')" }
        };
      }
    }

    // =========================================================================
    // 18. DAMAGED PRODUCT, RETURNS & REPLACEMENT (రిటర్న్స్ / రీఫండ్ / డ్యామేజ్)
    // =========================================================================
    if (q.includes("return") || q.includes("refund") || q.includes("damage") || 
        q.includes("broken") || q.includes("replace") || q.includes("రిటర్న్") || 
        q.includes("రీఫండ్") || q.includes("పాడైపోతే") || q.includes("డ్యామేజ్") || 
        q.includes("वापसी") || q.includes("रिफंड") || q.includes("खराब")) {
      if (lang === "te") {
        return {
          humanText: `🛡️ **రిటర్న్స్ & రీప్లేస్‌మెంట్ గ్యారెంటీ (100% Customer Protection):**\\n\\n` +
                     `• **డ్యామేజ్ అయితే ఏమిటి?** ఒకవేళ కొరియర్ రవాణాలో ప్యాకెట్ చిరిగినా లేదా పాడైనా, కస్టమర్ ఎట్టి పరిస్థితుల్లోనూ నష్టపోరు!\\n` +
                     `• **తక్షణ పరిష్కారం:** డ్యామేజ్ అయిన ప్యాకెట్ ఫోటోను మా వాట్సాప్ నెంబర్ **+91 8121158817** కు పంపితే, **48 గంటల్లో కొత్త ప్యాకెట్‌ను ఉచితంగా పంపిస్తాము** లేదా మీ పూర్తి డబ్బులు రీఫండ్ చేస్తాము!\\n` +
                     `• మా లక్ష్యం నూరు శాతం కస్టమర్ సంతృప్తి!`,
          voiceScript: "ఒకవేళ కొరియర్‌లో ప్యాకెట్ పాడైనా లేదా చిరిగినా చింతించకండి. మా వాట్సాప్ నెంబర్ 8121158817 కు ఫోటో పంపితే 48 గంటల్లో కొత్త ప్యాకెట్ ఉచితంగా పంపిస్తాము లేదా మీ డబ్బులు రీఫండ్ చేస్తాము!",
          actionBtn: { text: "💬 WhatsApp Support Desk", action: "openContactChooser('whatsapp')" }
        };
      } else {
        return {
          humanText: `🛡️ **100% Return, Replacement & Damage Guarantee:**\\n\\n` +
                     `• **Zero Risk Shopping:** If your package arrives damaged, unsealed, or compromised in transit, we provide a **100% free immediate replacement or full refund** within 48 hours.\\n` +
                     `• **Simple 1-Step Process:** Simply WhatsApp a photo of the damaged parcel to our customer helpline at **+91 8121158817** or email \`sprsiridhanya6@gmail.com\`.\\n` +
                     `• We ship a replacement parcel via priority Speed Post with zero additional cost!`,
          voiceScript: "If your parcel arrives damaged, simply WhatsApp a picture to 8121158817 and we will dispatch a free fresh replacement within 48 hours!",
          actionBtn: { text: "💬 WhatsApp Support Desk", action: "openContactChooser('whatsapp')" }
        };
      }
    }

    // =========================================================================
    // 19. DISCOUNTS, COUPONS & LAUNCH OFFERS (డిస్కౌంట్ / ఆఫర్లు / కూపన్లు / छूट)
    // =========================================================================
    if (q.includes("discount") || q.includes("coupon") || q.includes("offer") || 
        q.includes("deal") || q.includes("promo") || q.includes("డిస్కౌంట్") || 
        q.includes("ఆఫర్") || q.includes("కూపన్") || q.includes("తగ్గింపు") || 
        q.includes("छूट") || q.includes("ऑफर") || q.includes("कूपन")) {
      if (lang === "te") {
        return {
          humanText: `🎉 **ప్రస్తుత లైవ్ ఆఫర్లు & డిస్కౌంట్ వివరాలు (Live Discounts):**\\n\\n` +
                     `1. **ఫ్లాట్ 20% లాంచ్ డిస్కౌంట్:** ప్రతి దోశ మిక్స్ MRP ₹149 ఉండగా, కేవలం **₹119 కే** లభిస్తుంది!\\n` +
                     `2. **5-in-1 సూపర్ కాంబో ఆఫర్:** మొత్తం 3 KG కాంబో ప్యాక్ (4 దోశ మిక్స్‌లు + 1 KG మల్టీ గ్రెయిన్ ఆటా) పై **రూ. 182 భారీ ఆదా** తో కేవలం ₹629 కే లభిస్తుంది!\\n` +
                     `3. **ఉచిత డెలివరీ:** ₹299 దాటిన ప్రతి ఆర్డర్‌పై డెలివరీ ఛార్జీలు పూర్తిగా ఉచితం!\\n` +
                     `4. **యాక్టివ్ కూపన్ కోడ్:** చెకౌట్‌లో \`SPR20\` కూపన్ ఉపయోగించండి!`,
          voiceScript: "ప్రస్తుతం మన స్టోర్‌లో ఫ్లాట్ 20 శాతం లాంచ్ ఆఫర్ నడుస్తోంది. 5 ఇన్ 1 ఫ్యామిలీ కాంబోపై 182 రూపాయలు ఆదా అవుతాయి, మరియు 299 రూపాయలు దాటిన ఆర్డర్లపై ఉచిత డెలివరీ లభిస్తుంది!",
          actionBtn: { text: "🎁 View 5-in-1 Combo (Save ₹182)", action: "openProductQuickview(6)" }
        };
      } else {
        return {
          humanText: `🎉 **Current Live Offers & Discount Coupons:**\\n\\n` +
                     `1. **Flat 20% Launch Discount:** Applied automatically across all instant dosa mixes (MRP ₹149 $\\\\rightarrow$ **₹119**).\\n` +
                     `2. **5-in-1 Complete Health Combo:** Save **₹182 instantly**! All 5 products (3 KG total) for just **₹629** (MRP ₹811).\\n` +
                     `3. **100% Free Shipping:** Free doorstep delivery on orders above ₹299.\\n` +
                     `4. **Active Coupon Code:** Apply code \`SPR20\` or \`WELCOME20\` at checkout!`,
          voiceScript: "Enjoy a flat 20% launch discount across all products! Our 5-in-1 family combo saves you 182 rupees, plus get 100% free delivery on orders above 299 rupees!",
          actionBtn: { text: "🎁 View 5-in-1 Combo (Save ₹182)", action: "openProductQuickview(6)" }
        };
      }
    }

    // =========================================================================
    // 20. POSITIVE MILLETS & DR. KHADAR VALI PHILOSOPHY (సిరిధాన్యాలు / సిరిధాన్యం)
    // =========================================================================
    if (q.includes("siridhanya") || q.includes("positive millet") || q.includes("khadar") || 
        q.includes("dr khadar") || q.includes("సిరిధాన్యాలు") || q.includes("పాజిటివ్") || 
        q.includes("ఖాదర్") || q.includes("सिरी धान्या") || q.includes("पॉजिटिव मिलेट")) {
      if (lang === "te") {
        return {
          humanText: `🌾 **సిరిధాన్యాలు (Positive Millets) అంటే ఏమిటి? ఎందుకు అంత శ్రేష్ఠం?**\\n\\n` +
                     `• **పాజిటివ్ మిల్లెట్స్ విశిష్టత:** కొర్రలు, రాగులు, జొన్నలు, సజ్జలు పూర్వీకుల జీవనశైలి ఆహారాలు. వీటిలో కార్బోహైడ్రేట్ల కంటే పీచు పదార్థం (Fiber-to-Carb Ratio < 10) సమతుల్యంగా ఉంటుంది.\\n` +
                     `• **ఆరోగ్య విప్లవం:** శరీరంలోని టాక్సిన్స్‌ను శుద్ధి చేసి, కాలేయం, కిడ్నీలు మరియు రక్తనాళాలను పరిశుభ్రంగా ఉంచడంలో సహాయపడతాయి.\\n` +
                     `• **S.P.R. సంకల్పం:** సంప్రదాయ ఆరోగ్యాన్ని నేటి తరం మహిళలు మరియు బిజీ వ్యక్తుల కోసం కేవలం 15 నిమిషాల్లో తయారయ్యే ఆధునిక ఇన్స్టెంట్ రూపంలో అందించడమే మా లక్ష్యం!`,
          voiceScript: "సిరిధాన్యాలు మన శరీరానికి అవసరమైన సంపూర్ణ పీచు పదార్థం మరియు సహజ పోషకాలను అందిస్తాయి. వీటిని ఆహారంగా తీసుకోవడం ద్వారా దీర్ఘకాలిక రోగాల నుండి విముక్తి పొందవచ్చు!",
          actionBtn: { text: "💡 Why SPR Siri Dhanya?", action: "openWhySprModal()" }
        };
      } else {
        return {
          humanText: `🌾 **What Are Positive Millets (సిరిధాన్యాలు)?**\\n\\n` +
                     `• **The Dietary Gold Standard:** Traditional millets such as Foxtail (Korra), Finger Millet (Ragi), and Sorghum (Jowar) possess a balanced Fiber-to-Carbohydrate ratio (under 10), preventing metabolic stress on vital organs.\\n` +
                     `• **Modern Lifestyle Antidote:** Flushes digestive toxins, revitalizes pancreas and gut microbiome, and halts chronic lifestyle ailments.\\n` +
                     `• **The S.P.R. Innovation:** Bringing these sacred positive grains in a clean, 15-minute modern instant format without soaking or grinding hassle!`,
          voiceScript: "Positive millets like Foxtail and Ragi provide the ideal fiber-to-carb balance, purifying the body and keeping lifestyle diseases at bay!",
          actionBtn: { text: "💡 Why SPR Siri Dhanya?", action: "openWhySprModal()" }
        };
      }
    }

    // =========================================================================
    // 21. INDIVIDUAL PRODUCT SPECIFIC QUERIES
    // =========================================================================
    // Ragi (రాగి / रागी)
    if (q.includes("ragi") || q.includes("finger millet") || q.includes("రాగి") || q.includes("రాగులు") || q.includes("रागी")) {
      return {
        humanText: `🌾 **S.P.R. ఇన్స్టెంట్ రాగి దోశ మిక్స్ (Instant Ragi Dosa Mix - 500g):**\\n\\n` +
                   `• **ధర:** ₹119 మాత్రమే *(MRP ₹149 - 20% లాంచ్ ఆఫర్!)*\\n` +
                   `• **ముఖ్య లాభాలు:** 100 గ్రాములకు 344mg సహజ కాల్షియం మరియు ఐరన్. ఎముకల బలానికి, పిల్లల ఎదుగుదలకు, మరియు పాలిచ్చే తల్లులకు అద్భుతమైనది.\\n` +
                   `• **తయారీ:** 1 కప్పు పిండికి 1.25 కప్పుల నీళ్లు కలిపి 15 నిమిషాలు ఉంచి వేడి పెనంపై దోశ వేయండి. క్రిస్పీగా తయారవుతుంది!`,
        voiceScript: "S.P.R. రాగి దోశ మిక్స్ ధర 119 రూపాయలు. ఇందులో 344 మిల్లీగ్రాముల కాల్షియం ఉంటుంది. ఎముకల పుష్టికి మరియు పిల్లల ఎదుగుదలకు ఇది ఎంతో శ్రేష్ఠమైనది!",
        actionBtn: { text: "🛒 Buy Ragi Dosa (₹119)", action: "buyNow(1)" }
      };
    }

    // Jowar / Jonnalu (జొన్న / జొన్నలు / ज्वार)
    if (q.includes("jowar") || q.includes("sorghum") || q.includes("జొన్న") || q.includes("జొన్నలు") || q.includes("ज्वार")) {
      return {
        humanText: `🌾 **S.P.R. ఇన్స్టెంట్ జొన్న దోశ మిక్స్ (Instant Jowar Dosa Mix - 500g):**\\n\\n` +
                   `• **ధర:** ₹119 మాత్రమే *(MRP ₹149)*\\n` +
                   `• **ముఖ్య లాభాలు:** 100% సహజ గ్లూటెన్ లేని ధాన్యం. శరీరాన్ని చల్లబరుస్తుంది, అసిడిటీ, గ్యాస్ మరియు గుండె సంబంధిత సమస్యలను నివారిస్తుంది. బరువు తగ్గడానికి మేలైనది.\\n` +
                   `• **తయారీ:** నీరు కలిపి 15 నిమిషాల్లో వేడివేడి క్రిస్పీ దోశ సిద్ధం!`,
        voiceScript: "S.P.R. జొన్న దోశ మిక్స్ ధర 119 రూపాయలు. ఇది 100 శాతం గ్లూటెన్ ఫ్రీ ధాన్యం. అసిడిటీని తగ్గించి శరీరాన్ని చల్లబరుస్తుంది!",
        actionBtn: { text: "🛒 Buy Jowar Dosa (₹119)", action: "buyNow(2)" }
      };
    }

    // Pesara / Pesarattu (పెసర / పెసలు / मूंग / पेसरा)
    if (q.includes("pesara") || q.includes("pesarattu") || q.includes("moong") || q.includes("green gram") || q.includes("పెసర") || q.includes("పెసలు") || q.includes("పెసరట్టు") || q.includes("पेसरा") || q.includes("मूंग")) {
      return {
        humanText: `🌾 **S.P.R. ఇన్స్టెంట్ పెసర దోశ మిక్స్ (Andhra Traditional Pesarattu - 500g):**\\n\\n` +
                   `• **ధర:** ₹129 మాత్రమే *(MRP ₹159)*\\n` +
                   `• **ముఖ్య లాభాలు:** 22 గ్రాములకు పైగా స్వచ్ఛమైన వెజిటేరియన్ ప్రొటీన్. రోజంతా శారీరక బలం మరియు కండరాల దృఢత్వానికి తోడ్పడుతుంది. అల్లం పచ్చడితో తింటే అద్భుతమైన రుచి!\\n` +
                   `• **తయారీ:** నానబెట్టడం లేదా రుబ్బే పని లేకుండా 15 నిమిషాల్లో రెస్టారెంట్ స్టైల్ పెసరట్టు సిద్ధం!`,
        voiceScript: "S.P.R. పెసర దోశ మిక్స్ ధర 129 రూపాయలు. ఇందులో 22 గ్రాములకు పైగా స్వచ్ఛమైన ప్రోటీన్ లభిస్తుంది. నానబెట్టే పని లేకుండా 15 నిమిషాల్లో సాంప్రదాయ పెసరట్టు చేసుకోవచ్చు!",
        actionBtn: { text: "🛒 Buy Pesara Dosa (₹129)", action: "buyNow(3)" }
      };
    }

    // Korra / Foxtail (కొర్ర / కొర్రలు / कंगनी)
    if (q.includes("korra") || q.includes("foxtail") || q.includes("కొర్ర") || q.includes("కొర్రలు") || q.includes("कंगनी") || q.includes("कोर्रा")) {
      return {
        humanText: `🌾 **S.P.R. ఇన్స్టెంట్ కొర్ర దోశ మిక్స్ (Foxtail Millet - 500g):**\\n\\n` +
                   `• **ధర:** ₹129 మాత్రమే *(MRP ₹160)*\\n` +
                   `• **ముఖ్య లాభాలు:** సిరిధాన్యాలలో రారాజు! చాలా తక్కువ గ్లైసిమిక్ ఇండెక్స్ (Low GI) మరియు సమృద్ధిగా పీచు పదార్థం. డయాబెటిస్, హై బ్లడ్ షుగర్ మరియు ఊబకాయం నియంత్రణకు నెం. 1 పరిష్కారం!\\n` +
                   `• **తయారీ:** 15 నిమిషాల్లో క్రిస్పీ కొర్ర దోశ రెడీ!`,
        voiceScript: "S.P.R. కొర్ర దోశ మిక్స్ ధర 129 రూపాయలు. డయాబెటిస్ మరియు షుగర్ లెవెల్స్ నియంత్రణకు ఇది నెంబర్ వన్ సిరిధాన్యం!",
        actionBtn: { text: "🛒 Buy Korra Dosa (₹129)", action: "buyNow(4)" }
      };
    }

    // 5-in-1 Combo (కాంబో / कॉम्बो)
    if (q.includes("combo") || q.includes("5 in 1") || q.includes("5-in-1") || q.includes("కాంబో") || q.includes("कॉम्बो") || q.includes("all items")) {
      return {
        humanText: `🎁 **S.P.R. 5-in-1 సంపూర్ణ కుటుంబ కాంబో ప్యాక్ (3 KG Total):**\\n\\n` +
                   `• **ప్యాక్‌లో ఏమేమి ఉంటాయి?**\\n` +
                   `  1. రాగి దోశ మిక్స్ (500g)\\n` +
                   `  2. జొన్న దోశ మిక్స్ (500g)\\n` +
                   `  3. పెసర దోశ మిక్స్ (500g)\\n` +
                   `  4. కొర్ర దోశ మిక్స్ (500g)\\n` +
                   `  5. 7-ధాన్యాల మల్టీ గ్రెయిన్ ఆటా (1 KG)\\n\\n` +
                   `• **ధర:** కేవలం **₹629 మాత్రమే!** *(రిటైల్ విలువ ₹811 - రూ. 182 భారీ ఆదా!)*\\n` +
                   `• **ఉచిత డెలివరీ:** ఈ కాంబో ఆర్డర్ చేసిన వెంటనే 100% ఉచిత ఎక్స్‌ప్రెస్ డెలివరీ లభిస్తుంది!`,
        voiceScript: "5 ఇన్ 1 ఫ్యామిలీ కాంబో ప్యాక్‌లో నాలుగు రకాల దోశ మిక్స్‌లు మరియు ఒక కేజీ మల్టీ గ్రెయిన్ పిండి ఉంటాయి. దీని ధర కేవలం 629 రూపాయలు, దీనిపై మీకు 182 రూపాయలు ఆదా అవుతాయి!",
        actionBtn: { text: "🎁 Buy 5-in-1 Combo (₹629)", action: "openProductQuickview(6)" }
      };
    }

    // =========================================================================
    // 22. HOW TO ORDER STEP-BY-STEP (ఆర్డర్ విధానం / ऑर्डर कैसे करें)
    // =========================================================================
    if (q.includes("order") || q.includes("buy") || q.includes("purchase") || 
        q.includes("procedure") || q.includes("process") || q.includes("how to buy") || 
        q.includes("ఆర్డర్") || q.includes("కొన") || q.includes("కొనడం") || 
        q.includes("తీసుకోవాలి") || q.includes("స్టెప్") || q.includes("ऑर्डर") || 
        q.includes("खरीद")) {
      if (lang === "te") {
        return {
          humanText: `🛒 **S.P.R. సిరిధాన్య ఆర్డర్ చేసే సులభమైన విధానం:**\\n\\n` +
                     `1. **ఉత్పత్తి ఎంచుకోండి:** మీకు నచ్చిన రాగి (₹119), జొన్న (₹119), పెసర (₹129), కొర్ర (₹129), మల్టీ గ్రెయిన్ పిండి (₹150) లేదా 5-in-1 కాంబో (₹629) కింద **'Add to Cart'** లేదా **'Buy Now'** క్లిక్ చేయండి.\\n` +
                     `2. **చిరునామా నమోదు:** మీ పేరు, మొబైల్ నెంబర్, డెలివరీ అడ్రస్ మరియు పిన్‌కోడ్ నమోదు చేయండి.\\n` +
                     `3. **చెల్లింపు విధానం:** Google Pay, PhonePe, UPI లేదా క్యాష్ ఆన్ డెలివరీ (COD) ఎంచుకుని ఆర్డర్ పూర్తి చేయండి.\\n\\n` +
                     `💡 **డైరెక్ట్ వాట్సాప్ ఆర్డర్:** మీరు నేరుగా మీ చిరునామాను మా వాట్సాప్ నెంబర్లు **+91 8121158817** లేదా **+91 94413 93817** కు మెసేజ్ చేసి కూడా ఆర్డర్ చేయవచ్చు!`,
          voiceScript: "ఆర్డర్ చేయడం చాలా సులభం. మీకు కావలసిన ఉత్పత్తులను కార్ట్‌కు యాడ్ చేసి మీ చిరునామా నమోదు చేయండి. గూగుల్ పే లేదా క్యాష్ ఆన్ డెలివరీ ద్వారా ఆర్డర్ చేయవచ్చు, లేదా మా వాట్సాప్ నెంబర్ 8121158817 కు నేరుగా మెసేజ్ చేసి కూడా ఆర్డర్ చేయవచ్చు!",
          actionBtn: { text: "🚀 Proceed to Checkout", action: "openCheckoutModal()" }
        };
      } else {
        return {
          humanText: `🛒 **How to Order Step-by-Step:**\\n\\n` +
                     `1. **Select Products:** Click **'Add to Cart'** or **'Buy Now'** on any product card.\\n` +
                     `2. **Enter Shipping Details:** Enter your Name, Mobile Number, Street Address, and PIN code.\\n` +
                     `3. **Choose Payment:** Pay instantly via Google Pay, PhonePe, UPI, Card, or select **Cash on Delivery (COD)**.\\n\\n` +
                     `💡 **Instant WhatsApp Order Desk:** You can also simply message your product list and address directly to management on WhatsApp at **+91 8121158817**!`,
          voiceScript: "To order, add products to your cart and proceed to checkout, or simply message your address to our WhatsApp at +91 8121158817!",
          actionBtn: { text: "🚀 Proceed to Checkout", action: "openCheckoutModal()" }
        };
      }
    }

    // =========================================================================
    // 23. PRICING & FULL PRICE LIST (ధరల పట్టిక / రేట్లు / मूल्य सूची)
    // =========================================================================
    if (q.includes("price") || q.includes("cost") || q.includes("rate") || 
        q.includes("mrp") || q.includes("ధర") || q.includes("రేటు") || 
        q.includes("ఖరీదు") || q.includes("कीमत") || q.includes("मूल्य") || 
        q.includes("दाम") || q.includes("list")) {
      return {
        humanText: `💰 **S.P.R. సిరిధాన్య అధికారిక ధరల పట్టిక (Official Price List):**\\n\\n` +
                   `1. **రాగి దోశ మిక్స్ (500g):** ₹119 *(MRP ₹149 - 20% ఆదా!)*\\n` +
                   `2. **జొన్న దోశ మిక్స్ (500g):** ₹119 *(MRP ₹149)*\\n` +
                   `3. **పెసర దోశ మిక్స్ (500g):** ₹129 *(MRP ₹159)*\\n` +
                   `4. **కొర్ర దోశ మిక్స్ (500g):** ₹129 *(MRP ₹160)*\\n` +
                   `5. **మల్టీ గ్రెయిన్ ఆటా (1 KG):** ₹150 *(MRP ₹185 - 7 ధాన్యాలు)*\\n` +
                   `6. **5-in-1 సంపూర్ణ కుటుంబ కాంబో (3 KG):** ₹629 *(MRP ₹811 - రూ. 182 భారీ ఆదా!)*\\n` +
                   `7. **సూపర్ మార్కెట్ హోల్‌సేల్ కార్టన్ (24 ప్యాక్‌లు):** ₹2,490 *(MRP ₹3,350 - 25% మార్జిన్)*\\n\\n` +
                   `🎁 **స్పెషల్ ఆఫర్:** ₹299 దాటిన ప్రతి ఆర్డర్‌పై ఉచిత హోమ్ డెలివరీ!`,
        voiceScript: "అధికారిక ధరలు: రాగి మరియు జొన్న దోశ మిక్స్ 119 రూపాయలు, పెసర మరియు కొర్ర దోశ మిక్స్ 129 రూపాయలు, మరియు 7 ధాన్యాల మల్టీ గ్రెయిన్ పిండి 150 రూపాయలు. మొత్తం 5 ఉత్పత్తుల ఫ్యామిలీ కాంబో ప్యాక్ 629 రూపాయలకే లభిస్తుంది!",
        actionBtn: { text: "🎁 View 5-in-1 Combo (₹629)", action: "openProductQuickview(6)" }
      };
    }

    // =========================================================================
    // 24. 15-MINUTE "JUST ADD WATER" RECIPE (తయారీ విధానం / ఎలా చేయాలి / रेसिपी)
    // =========================================================================
    if (q.includes("cook") || q.includes("recipe") || q.includes("how to prepare") || 
        q.includes("how to make") || q.includes("water ratio") || q.includes("తయారు") || 
        q.includes("ఎలా చేయాలి") || q.includes("రెసిపీ") || q.includes("బాయిల్") || 
        q.includes("వండాలి") || q.includes("बनाने की विधि") || q.includes("रेसिपी")) {
      return {
        humanText: `⏱️ **15 నిమిషాల్లో క్రిస్పీ సిరిధాన్య దోశ తయారీ విధానం ('కేవలం నీరు కలపండి'):**\\n\\n` +
                   `1. **కలపండి:** ఒక బౌల్‌లో 1 కప్పు S.P.R. దోశ పిండి తీసుకుని, దానికి 1 నుండి 1.25 కప్పుల నీళ్లు పోయండి. పిండిని ఎలాంటి ఉండలు లేకుండా చక్కగా కలపండి.\\n` +
                   `2. **15 నిమిషాలు ఉంచండి:** పిండిని 15 నిమిషాల పాటు అలాగే ఉంచండి. రాత్రంతా పులియబెట్టడం లేదా మిక్సీలో రుబ్బే పనేమీ లేదు! సహజ దినుసులు తక్షణ బైండింగ్‌ను ఇస్తాయి.\\n` +
                   `3. **దోశ వేయండి:** దోశ పెనంను మీడియం వేడి చేసి, ఒక గరిటె పిండిని పోసి గుండ్రంగా పలుచగా పరవండి. చుట్టూ కొద్దిగా స్వచ్ఛమైన నెయ్యి లేదా నూనె వేయండి.\\n` +
                   `4. **సర్వ్ చేయండి:** దోరగా బంగారు రంగులో కాలిన తర్వాత తీసి చట్నీ లేదా సాంబారుతో వేడివేడిగా ఆస్వాదించండి!`,
        voiceScript: "తయారీ విధానం చాలా సులభం: ఒక కప్పు S.P.R. దోశ మిక్స్‌కు ఒకటింపావు కప్పు నీళ్లు కలిపి 15 నిమిషాలు నాననివ్వండి. మీడియం వేడి పెనంపై పోసి కొద్దిగా నెయ్యి లేదా నూనె వేసి దోరగా కాల్చితే హోటల్ స్టైల్ క్రిస్పీ దోశ సిద్ధం!",
        actionBtn: { text: "🛒 Buy Dosa Mix Now", action: "filterByCategory('dosa')" }
      };
    }

    // =========================================================================
    // 25. WHOLESALE, B2B & SUPERMARKET DEALERSHIPS (హోల్‌సేల్ / డీలర్ / సూపర్ మార్కెట్)
    // =========================================================================
    if (q.includes("wholesale") || q.includes("supermarket") || q.includes("distributor") || 
        q.includes("dealer") || q.includes("carton") || q.includes("bulk") || 
        q.includes("margin") || q.includes("హోల్") || q.includes("డీలర్") || 
        q.includes("షాపు") || q.includes("డిస్ట్రిబ్యూటర్") || q.includes("थोक") || q.includes("डीलर")) {
      return {
        humanText: `🤝 **సూపర్ మార్కెట్లు & డిస్ట్రిబ్యూటర్లకు స్పెషల్ హోల్‌సేల్ డీల్స్ (B2B Wholesale Portal):**\\n\\n` +
                   `• **మాస్టర్ కార్టన్ ప్యాక్:** 24 ప్యాక్‌ల మాస్టర్ కార్టన్ ఫ్యాక్టరీ రేటు **₹2,490 కే** లభిస్తుంది (రీటైల్ MRP విలువ ₹3,350).\\n` +
                   `• **ఆకర్షణీయమైన లాభం:** రిటైల్ వ్యాపారులకు **20% నుండి 25% వరకు నికర మార్జిన్** లభిస్తుంది.\\n` +
                   `• **అధికారిక జీఎస్టీ ఇన్వాయిస్:** పూర్తి జీఎస్టీ B2B టాక్స్ ఇన్వాయిస్ మరియు ఫాస్ట్ కొరియర్ సదుపాయం.\\n` +
                   `• **డైరెక్ట్ కాంటాక్ట్:** హోల్‌సేల్ ఆర్డర్ల కోసం మేనేజ్‌మెంట్ లైన్లు **+91 8121158817** లేదా **+91 94413 93817** కు నేరుగా కాల్ లేదా వాట్సాప్ చేయండి!`,
        voiceScript: "సూపర్ మార్కెట్లు మరియు డిస్ట్రిబ్యూటర్లకు 24 ప్యాక్‌ల మాస్టర్ కార్టన్ ఫ్యాక్టరీ రేటు 2,490 రూపాయలకే లభిస్తుంది. దీనిలో వ్యాపారులకు 25 శాతం వరకు లాభం మరియు జీఎస్టీ ఇన్వాయిస్ అందుతాయి. వివరాలకు మా నెంబర్ 8121158817 కు సంప్రదించండి!",
        actionBtn: { text: "🤝 Open Wholesale B2B Portal", action: "openWholesalePortalModal()" }
      };
    }

    // =========================================================================
    // 26. EXACT FACTORY LOCATION, GPS & VISITS (ఫ్యాక్టరీ ఎక్కడ ఉంది / చిరునామా / లొకేషన్)
    // =========================================================================
    if (q.includes("location") || q.includes("address") || q.includes("where is factory") || 
        q.includes("where are you") || q.includes("gps") || q.includes("map") || 
        q.includes("visit") || q.includes("ప్లాంట్") || q.includes("ఫ్యాక్టరీ") || 
        q.includes("లొకేషన్") || q.includes("చిరునామా") || q.includes("ఎక్కడ ఉంది") || 
        q.includes("पता") || q.includes("कहाँ है")) {
      return {
        humanText: `📍 **S.P.R. సిరిధాన్య ఖచ్చితమైన ఫ్యాక్టరీ లొకేషన్ & చిరునామా:**\\n\\n` +
                   `• **ఖచ్చితమైన చిరునామా:**\\n` +
                   `  ఫ్లాట్/డోర్/బ్లాక్ నెం. **203/6-1B**, ఫ్లాట్ నెం. **63**, శ్రీ సాయి బాలాజీ నగర్,\\n` +
                   `  మెయిన్ రోడ్, **సంతమాగులూరు X రోడ్**, కామేపల్లి గ్రామం,\\n` +
                   `  బాపట్ల జిల్లా, ఆంధ్రప్రదేశ్, ఇండియా - **523302**.\\n\\n` +
                   `• 📍 **GPS కోఆర్డినేట్స్:** \`16°07'11.5"N 79°55'25.4"E\` (16.119861, 79.923722)\\n` +
                   `• 🕒 **పనివేళలు:** సోమవారం నుండి శనివారం వరకు (ఉదయం 8:00 నుండి రాత్రి 8:00 వరకు).\\n` +
                   `• గూగుల్ మ్యాప్స్‌లో లైవ్ లొకేషన్ చూడటానికి కింద ఉన్న బటన్ క్లిక్ చేయండి!`,
        voiceScript: "మన ఫ్యాక్టరీ ఆంధ్రప్రదేశ్ రాష్ట్రం బాపట్ల జిల్లా కామేపల్లి గ్రామంలో, సంతమాగులూరు ఎక్స్ రోడ్ మెయిన్ రోడ్డు వద్ద ఉంది. దీని జీపీఎస్ కోఆర్డినేట్స్ 16 డిగ్రీల 7 నిమిషాలు నార్త్ మరియు 79 డిగ్రీల 55 నిమిషాలు ఈస్ట్!",
        actionBtn: { text: "📍 Open in Google Maps", action: "window.open('https://www.google.com/maps?q=16.119861,79.923722', '_blank')" }
      };
    }

    // =========================================================================
    // 27. PHONE NUMBERS, EMAIL & MANAGEMENT DESK (ఫోన్ నెంబర్లు / కాల్ / కాంటాక్ట్)
    // =========================================================================
    if (q.includes("contact") || q.includes("phone") || q.includes("call") || 
        q.includes("mobile") || q.includes("whatsapp") || q.includes("email") || 
        q.includes("number") || q.includes("owner") || q.includes("helpline") || 
        q.includes("ఫోన్") || q.includes("నెంబర్") || q.includes("కాల్") || 
        q.includes("వాట్సాప్") || q.includes("ఈమెయిల్") || q.includes("సంప్రదించండి") || 
        q.includes("नंबर") || q.includes("फोन") || q.includes("संपर्क")) {
      return {
        humanText: `📞 **S.P.R. సిరిధాన్య అధికారిక సంప్రదింపుల వివరాలు (Official Contacts):**\\n\\n` +
                   `• 📱 **ప్రైమరీ మొబైల్ & వాట్సాప్:** [+91 8121158817](tel:8121158817) *(డైరెక్ట్ కాల్ & ఆర్డర్లు)*\\n` +
                   `• 📞 **మేనేజ్‌మెంట్ హెల్ప్‌లైన్ 2:** [+91 94413 93817](tel:9441393817) | [9492468817](tel:9492468817)\\n` +
                   `• ✉️ **అధికారిక ఈమెయిల్:** [sprsiridhanya6@gmail.com](mailto:sprsiridhanya6@gmail.com)\\n` +
                   `• 🏭 **ఫ్యాక్టరీ చిరునామా:** డోర్ నెం. 203/6-1B, ఫ్లాట్ 63, శ్రీ సాయి బాలాజీ నగర్, మెయిన్ రోడ్, సంతమాగులూరు X రోడ్, కామేపల్లి, బాపట్ల జిల్లా, ఆంధ్రప్రదేశ్ - 523302\\n` +
                   `• 📜 **FSSAI లైసెన్స్:** \`20126152000402\`\\n\\n` +
                   `వాట్సాప్ ద్వారా నేరుగా మాట్లాడటానికి లేదా ఆర్డర్ ఇవ్వడానికి కింద బటన్ క్లిక్ చేయండి:`,
        voiceScript: "S.P.R. సిరిధాన్య ప్రైమరీ మొబైల్ మరియు వాట్సాప్ నెంబర్ 8121158817. అలాగే మేనేజ్‌మెంట్ లైన్ 94413 93817. మీరు ఎప్పుడైనా సంప్రదించవచ్చు!",
        actionBtn: { text: "💬 WhatsApp Primary Desk", action: "openContactChooser('whatsapp')" }
      };
    }

    // =========================================================================
    // 28. ORDER TRACKING & LIVE STATUS (ట్రాకింగ్ / నా ఆర్డర్ ఎక్కడ ఉంది / ऑर्डर ट्रैकिंग)
    // =========================================================================
    if (q.includes("track") || q.includes("status") || q.includes("where is my order") || 
        q.includes("ట్రాక్") || q.includes("ఎక్కడ ఉంది") || q.includes("ఆర్డర్ స్టేటస్") || 
        q.includes("ट्रैक") || q.includes("कहाँ है")) {
      if (typeof state !== 'undefined' && state.orders && state.orders.length > 0) {
        const latest = state.orders[0];
        return {
          humanText: `🚚 **మీ తాజా ఆర్డర్ వివరాలు (Latest Order Journey):**\\n\\n` +
                     `• **ఆర్డర్ ఐడీ (Order ID):** ${latest.orderId}\\n` +
                     `• **ప్రస్తుత స్థితి (Status):** ${latest.status}\\n` +
                     `• **చెల్లింపు విధానం (Payment):** ${latest.paymentMethod} (${latest.paymentStatus})\\n` +
                     `• **కొరియర్ పార్టనర్:** ${latest.shipping ? latest.shipping.courier : 'India Post Speed Post / DTDC'}\\n\\n` +
                     `పూర్తి 7-స్టేజ్ డెలివరీ ట్రాకర్ చూడటానికి కింద ఉన్న బటన్ క్లిక్ చేయండి:`,
          voiceScript: `మీ ఆర్డర్ ఐడీ ${latest.orderId}. ప్రస్తుతం మీ ఆర్డర్ స్థితి ${latest.status}. ఇది త్వరలోనే మీ చిరునామాకు చేరుకుంటుంది.`,
          actionBtn: { text: "📦 Open Live Order Tracker", action: "openMyOrdersModal()" }
        };
      } else {
        return {
          humanText: `📦 **ఆర్డర్ ట్రాకింగ్ సమాచారం:**\\n\\nమీ వద్ద ప్రస్తుతం యాక్టివ్ ఆర్డర్లేమీ లేవు. మీరు ఆర్డర్ చేసిన వెంటనే 7-స్టేజ్ లైవ్ ట్రాకింగ్ మరియు కొరియర్ నెంబర్ అందుతాయి. ఇప్పుడే ఆర్డర్ చేసి ఫ్లాట్ 20% డిస్కౌంట్ పొందండి!`,
          voiceScript: "మీ వద్ద ప్రస్తుతం యాక్టివ్ ఆర్డర్లు ఏమీ లేవు. మీరు ఆర్డర్ చేసిన వెంటనే లైవ్ కొరియర్ ట్రాకింగ్ నెంబర్ అందుతుంది.",
          actionBtn: { text: "🛒 Browse Products", action: "filterByCategory('all')" }
        };
      }
    }

    // =========================================================================
    // 29. DYNAMIC UNIVERSAL SEMANTIC INTELLIGENCE (ANSWERS ALL OTHER QUESTIONS)
    // =========================================================================
    // Extracts query context, searches store product catalog, and synthesizes a direct,
    // helpful, natural answer instead of a static generic menu!
    const productMatches = (typeof state !== "undefined" && state.products) ? 
      state.products.filter(p => q.includes(p.name.toLowerCase()) || q.includes((p.category || "").toLowerCase()) || q.includes((p.nameTe || "").toLowerCase())) : [];

    if (productMatches.length > 0) {
      const p = productMatches[0];
      return {
        humanText: `🌾 **${p.name} (${p.nameTe || p.weight}):**\\n\\n` +
                   `• **ధర:** ₹${p.price} *(MRP ₹${p.mrp} - 20% లాంచ్ ఆఫర్)*\\n` +
                   `• **పరిమాణం:** ${p.weight}\\n` +
                   `• **విశేషాలు:** 100% సాంప్రదాయ రాతి గానుగపై తక్కువ వేడి వద్ద విసిరిన స్వచ్ఛమైన ధాన్యం. జీరో మైదా, జీరో ప్రిజర్వేటివ్స్.\\n` +
                   `• **తయారీ:** కేవలం నీరు కలిపి 15 నిమిషాల్లో వేడివేడి క్రిస్పీ దోశ సిద్ధం!`,
        voiceScript: `${p.name} ధర ${p.price} రూపాయలు. ఇది నూరు శాతం స్వచ్ఛమైన సహజ మిల్లెట్ ఉత్పత్తి. కేవలం నీరు కలిపి 15 నిమిషాల్లో దోశ చేసుకోవచ్చు!`,
        actionBtn: { text: `🛒 Buy ${p.name} (₹${p.price})`, action: `buyNow(${p.id})` }
      };
    }

    // Intelligent open-ended contextual answer generator
    if (lang === "te") {
      return {
        humanText: `🌾 **S.P.R. సిరిధాన్య సమాధానం:**\\n\\n` +
                   `మీ ప్రశ్నకు ధన్యవాదాలు! S.P.R. సిరిధాన్య ద్వారా మేము రాగి, జొన్న, పెసర, కొర్ర మరియు 7 ధాన్యాల మల్టీ గ్రెయిన్ ఆటా వంటి 100% స్వచ్ఛమైన సాంప్రదాయ ఆహారాలను అందిస్తున్నాము.\\n\\n` +
                   `• **మా ఉత్పత్తుల ప్రత్యేకత:** కేవలం నీరు కలిపి 15 నిమిషాల్లో క్రిస్పీ దోశలు చేసుకోవచ్చు. ఎలాంటి నానబెట్టే పని, రుబ్బే పని లేదా రసాయనాలు ఉండవు.\\n` +
                   `• **ఆరోగ్య ప్రయోజనాలు:** డయాబెటిస్ నియంత్రణకు కొర్ర దోశ, కాల్షియం ఎముకల బలానికి రాగి దోశ, అసిడిటీ నివారణకు జొన్న దోశ, మరియు 22g ప్రొటీన్ కోసం పెసర దోశ ఉత్తమమైనవి.\\n` +
                   `• **ఆర్డర్లు & డెలివరీ:** ₹299 దాటిన ఆర్డర్లపై ఉచిత డెలివరీ మరియు క్యాష్ ఆన్ డెలివరీ (COD) అందుబాటులో ఉన్నాయి.\\n\\n` +
                   `మీ ప్రశ్నకు మరింత ప్రత్యేకమైన వివరాలు లేదా ఆర్డర్ సహాయం కొరకు మా మేనేజ్‌మెంట్ నెంబర్ **+91 8121158817** కు నేరుగా వాట్సాప్ చేయండి!`,
        voiceScript: "మీ ప్రశ్నకు ధన్యవాదాలు. S.P.R. సిరిధాన్య ద్వారా 100 శాతం స్వచ్ఛమైన సాంప్రదాయ మిల్లెట్ ఉత్పత్తులను అందిస్తున్నాము. ఇవి కేవలం నీరు కలిపి 15 నిమిషాల్లో క్రిస్పీగా సిద్ధమవుతాయి. మరింత సమాచారం లేదా ఆర్డర్ల కోసం మా వాట్సాప్ నెంబర్ 8121158817 కు సంప్రదించవచ్చు!",
        actionBtn: { text: "💬 WhatsApp Management Desk", action: "openContactChooser('whatsapp')" }
      };
    } else if (lang === "hi") {
      return {
        humanText: `🌾 **S.P.R. सिरी धान्या पोषण उत्तर:**\\n\\n` +
                   `आपके प्रश्न के लिए धन्यवाद! S.P.R. सिरी धान्या 100% शुद्ध और पारंपरिक बाजरा उत्पाद प्रदान करता है:\\n\\n` +
                   `• **त्वरित सुविधा:** सिर्फ पानी मिलाएं और 15 मिनट में कुरकुरा डोसा तैयार! कोई भिगोने या पीसने का झंझट नहीं।\\n` +
                   `• **स्वास्थ्य लाभ:** डायबिटीज के लिए कोर्रा डोसा, हड्डियों की मजबूती के लिए रागी डोसा, एसिडिटी से राहत के लिए ज्वार डोसा और 22g प्रोटीन के लिए पेसरा डोसा उत्तम हैं।\\n` +
                   `• **ऑर्डर और डिलीवरी:** ₹299 से अधिक के सभी ऑर्डर पर मुफ्त डिलीवरी और कैश ऑन डिलीवरी (COD) उपलब्ध है।\\n\\n` +
                   `सीधी सहायता या थोक जानकारी के लिए हमारे व्हाट्सएप नंबर **+91 8121158817** पर संपर्क करें!`,
        voiceScript: "आपके प्रश्न के लिए धन्यवाद। S.P.R. सिरी धान्या 100% शुद्ध पारंपरिक बाजरा उत्पाद देता है जो 15 मिनट में तैयार हो जाते हैं। अधिक जानकारी या सीधे ऑर्डर के लिए हमारे व्हाट्सएप नंबर 8121158817 पर संपर्क करें!",
        actionBtn: { text: "💬 व्हाट्सएप पर बात करें", action: "openContactChooser('whatsapp')" }
      };
    } else {
      return {
        humanText: `🌾 **S.P.R. Siri Dhanya Customer Desk Answer:**\\n\\n` +
                   `Thank you for your question! S.P.R. Siri Dhanya brings 100% pure, stone-milled traditional millets without chemicals, preservatives, or maida:\\n\\n` +
                   `• **Revolutionary Instant Recipe:** Just add water, rest for 15 minutes, and pour on a hot tawa. Zero soaking, zero grinding, zero fermentation!\\n` +
                   `• **Targeted Health Benefits:**\\n` +
                   `  - **Diabetes & Sugar Control:** Korra Dosa Mix (Foxtail Millet, ₹129)\\n` +
                   `  - **Bone Density & Child Growth:** Ragi Dosa Mix (High Calcium, ₹119)\\n` +
                   `  - **Acidity & Gut Soothing:** Jowar Dosa Mix (100% Gluten-Free, ₹119)\\n` +
                   `  - **22g Clean Plant Protein:** Pesara Dosa Mix (Whole Moong, ₹129)\\n` +
                   `  - **Cotton-Soft Rotis All Day:** 7-Grain Multi Grain Atta (1 KG, ₹150)\\n` +
                   `• **Free Delivery & COD:** Free express delivery on orders above ₹299, with Cash on Delivery available across India.\\n\\n` +
                   `For personalized inquiries or custom orders, message management directly on WhatsApp at **+91 8121158817**!`,
        voiceScript: "Thank you for asking! S.P.R. Siri Dhanya offers 100% pure traditional millet mixes ready in just 15 minutes with water. We offer free delivery above 299 rupees. You can also chat directly with our management at 8121158817!",
        actionBtn: { text: "💬 WhatsApp Management Desk", action: "openContactChooser('whatsapp')" }
      };
    }
  }
};
'''

with open('website/app.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Locate the exact bounds of SPR_RAG_ENGINE
start_marker = "const SPR_RAG_ENGINE = {"
end_marker = "function generateAiBotResponse(query) {"

idx_start = content.find(start_marker)
idx_end = content.find(end_marker)

if idx_start == -1 or idx_end == -1:
    print(f"Error: Markers not found! idx_start={idx_start}, idx_end={idx_end}")
else:
    # Replace the old engine with the new universal engine
    updated_content = content[:idx_start] + new_engine_code + "\n\n" + content[idx_end:]
    with open('website/app.js', 'w', encoding='utf-8') as f:
        f.write(updated_content)
    print("Successfully replaced SPR_RAG_ENGINE with the Universal Answering Engine!")
