# -*- coding: utf-8 -*-
"""
Comprehensive 24-Question Trilingual (English, Telugu, Hindi) + Live Catalog + Safety + Context
Voice AI Verification Suite for S.P.R. SIRI DHANYA.
"""
from playwright.sync_api import sync_playwright

BASE_URL = "http://localhost:8000"

def ask(page, q):
    return page.evaluate("q => SPR_RAG_ENGINE.query(q, { mode: 'voice' })", q)

def reset_ctx(page):
    page.evaluate("SPR_RAG_ENGINE.resetContext()")

def assert_contains_any(text, terms, msg):
    low = text.lower()
    assert any(t.lower() in low for t in terms), f"FAIL: {msg}\n  Expected one of: {terms}\n  Actual: {text[:260]}"

def assert_contains_all(text, terms, msg):
    low = text.lower()
    for t in terms:
        assert t.lower() in low, f"FAIL: {msg}\n  Missing: '{t}'\n  Actual: {text[:260]}"

def run():
    errors = []
    passed = 0
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        page.on("pageerror", lambda e: errors.append(f"PAGEERROR: {e}"))
        page.on("console", lambda m: errors.append(f"CONSOLE_ERROR: {m.text}") if m.type == "error" else None)

        page.goto(BASE_URL, wait_until="domcontentloaded")
        page.wait_for_timeout(800)

        # =====================================================================
        # PART A: 19 STANDALONE QUESTIONS IN ENGLISH, TELUGU, AND HINDI (57 TESTS)
        # =====================================================================
        suite = [
            # 1. Dosa varieties
            ("1. Dosa Varieties",
             ("What dosa varieties are available?", "en", ["Ragi", "Jowar", "Pesara", "Korra"]),
             ("మీ దగ్గర ఏ రకాల మిల్లెట్ దోస పిండులు ఉన్నాయి?", "te", ["Ragi", "Jowar", "Pesara", "Korra"]),
             ("आपके पास कौन-कौन से मिलेट डोसा मिक्स उपलब्ध हैं?", "hi", ["Ragi", "Jowar", "Pesara", "Korra"])),
            # 2. Price of Ragi Dosa Mix
            ("2. Price of Ragi Dosa Mix",
             ("What is the price of Ragi Dosa Mix?", "en", ["Ragi", "119", "149"]),
             ("రాగి దోస పిండి ధర ఎంత?", "te", ["Ragi", "119", "149"]),
             ("रागी डोसा मिक्स की कीमत क्या है?", "hi", ["Ragi", "119", "149"])),
            # 3. Price of Jowar Dosa Mix
            ("3. Price of Jowar Dosa Mix",
             ("What is the price of Jowar Dosa Mix?", "en", ["Jowar", "119", "149"]),
             ("జొన్న దోస మిక్స్ ధర ఎంత?", "te", ["Jowar", "119", "149"]),
             ("ज्वार डोसा मिक्स का दाम कितना है?", "hi", ["Jowar", "119", "149"])),
            # 4. Difference between Ragi and Korra
            ("4. Difference Ragi vs Korra",
             ("What is the difference between Ragi and Korra?", "en", ["Ragi", "Korra", "119", "129"]),
             ("రాగి మరియు కొర్ర దోశ మధ్య తేడా ఏమిటి?", "te", ["Ragi", "Korra", "119", "129"]),
             ("रागी और कोर्रा डोसा में क्या अंतर है?", "hi", ["Ragi", "Korra", "119", "129"])),
            # 5. Ingredients
            ("5. Ingredients",
             ("What are the ingredients?", "en", ["Finger Millet", "Sorghum", "Green Gram", "Foxtail", "Wheat"]),
             ("మీ ఉత్పత్తుల ప్రధాన పదార్థాలు ఏమిటి?", "te", ["రాగులు", "జొన్నలు", "పెసలు", "కొర్రలు"]),
             ("इन उत्पादों की मुख्य सामग्री क्या है?", "hi", ["रागी", "ज्वार", "मूंग", "कंगनी"])),
            # 6. Pack size
            ("6. Pack Size",
             ("What is the pack size?", "en", ["500 g", "1 kg", "3 kg"]),
             ("ప్యాక్ పరిమాణం ఎంత ఉంటుంది?", "te", ["500 గ్రాములు", "1 కిలో"]),
             ("पैक साइज़ कितना है?", "hi", ["500 ग्राम", "1 किलो"])),
            # 7. Combo packs
            ("7. Combo Packs",
             ("Which products are available in combo packs?", "en", ["Ragi", "Jowar", "Pesara", "Korra", "629"]),
             ("కాంబో ప్యాక్‌లో ఏ ఉత్పత్తులు ఉంటాయి?", "te", ["రాగి", "జొన్న", "పెసర", "కొర్ర", "629"]),
             ("कॉम्बो पैक में कौन-कौन से उत्पाद आते हैं?", "hi", ["रागी", "ज्वार", "पेसरा", "कोर्रा", "629"])),
            # 8. Diabetes safety (must include caution/doctor, NO cure claim!)
            ("8. Diabetes Safety",
             ("Can diabetic people eat millet dosa?", "en", ["Korra", "fibre", "dietitian", "not"]),
             ("డయాబెటిస్ ఉన్నవాళ్లు మిల్లెట్ దోస తినవచ్చా?", "te", ["కొర్ర", "ఫైబర్", "వైద్యుడిని"]),
             ("क्या डायबिटीज के मरीज मिलेट डोसा खा सकते हैं?", "hi", ["फाइबर", "डॉक्टर"])),
            # 9. More fibre
            ("9. Higher Fibre",
             ("Which product has more fibre?", "en", ["Korra", "Jowar", "fibre"]),
             ("ఏ ఉత్పత్తిలో ఎక్కువ ఫైబర్ ఉంటుంది?", "te", ["Korra", "ఫైబర్"]),
             ("किस उत्पाद में अधिक फाइबर होता है?", "hi", ["Korra", "फाइबर"])),
            # 10. More protein
            ("10. Higher Protein",
             ("Which product contains more protein?", "en", ["Pesara", "Moong", "protein"]),
             ("ఏ ఉత్పత్తిలో ఎక్కువ ప్రొటీన్ ఉంటుంది?", "te", ["Pesara", "ప్రొటీన్"]),
             ("किस उत्पाद में ज्यादा प्रोटीन होता है?", "hi", ["Pesara", "प्रोटीन"])),
            # 11. Children suitability
            ("11. Children Nutrition",
             ("Is this product suitable for children?", "en", ["Ragi", "Pesara", "allergies"]),
             ("పిల్లలకు ఈ ఉత్పత్తులు మంచివేనా?", "te", ["Ragi", "క్యాల్షియం"]),
             ("क्या यह उत्पाद बच्चों के लिए उपयुक्त है?", "hi", ["Ragi", "कैल्शियम"])),
            # 12. Gluten-free accuracy (MUST distinguish wheat in Multi Grain Atta!)
            ("12. Gluten-Free & Wheat Accuracy",
             ("Is this product gluten-free?", "en", ["Wheat", "Multi Grain Atta", "cross-contact"]),
             ("ఇవి గ్లూటెన్ ఫ్రీ నా? గోధుమ ఉంటుందా?", "te", ["గోధుమ", "Multi Grain Atta"]),
             ("क्या यह उत्पाद ग्लूटेन-फ्री है? क्या इसमें गेहूँ है?", "hi", ["गेहूँ", "Multi Grain Atta"])),
            # 13. Eat every day
            ("13. Daily Consumption",
             ("Can I eat millet dosa every day?", "en", ["Ragi", "Jowar", "Pesara", "Korra"]),
             ("రోజూ మిల్లెట్ దోశ తినవచ్చా?", "te", ["రాగి", "జొన్న", "పెసర", "కొర్ర"]),
             ("क्या मैं रोज़ाना मिलेट डोसा खा सकता हूँ?", "hi", ["रागी", "ज्वार", "पेसरा", "कोर्रा"])),
            # 14. Higher-fibre breakfast
            ("14. Higher-Fibre Breakfast",
             ("Which product is suitable for someone looking for a higher-fibre breakfast?", "en", ["Korra", "fibre"]),
             ("అధిక ఫైబర్ బ్రేక్‌ఫాస్ట్ కోసం ఏది మంచిది?", "te", ["Korra", "ఫైబర్"]),
             ("अधिक फाइबर वाले नाश्ते के लिए कौन सा उत्पाद अच्छा है?", "hi", ["Korra", "फाइबर"])),
            # 15. Wholesale orders
            ("15. Wholesale Orders",
             ("Do you provide wholesale orders?", "en", ["24", "2490", "9492468817"]),
             ("మీరు హోల్‌సేల్ ఆర్డర్లు ఇస్తారా?", "te", ["24", "2490", "9492468817"]),
             ("क्या आप होलसेल ऑर्डर लेते हैं?", "hi", ["24", "2490", "9492468817"])),
            # 16. Minimum order quantity
            ("16. Minimum Order Quantity",
             ("What is the minimum order quantity?", "en", ["1 Master Carton", "24"]),
             ("హోల్‌సేల్ కనీస ఆర్డర్ (MOQ) ఎంత?", "te", ["1 మాస్టర్ కార్టన్", "24"]),
             ("न्यूनतम ऑर्डर मात्रा (MOQ) कितनी है?", "hi", ["1 मास्टर कार्टन", "24"])),
            # 17. Free delivery
            ("17. Free Delivery",
             ("Is free delivery available?", "en", ["299", "FREE", "40"]),
             ("ఉచిత డెలివరీ అందుబాటులో ఉందా?", "te", ["299", "FREE"]),
             ("क्या मुफ़्त डिलीवरी उपलब्ध है?", "hi", ["299", "FREE"])),
            # 18. Payment methods
            ("18. Payment Methods",
             ("What payment methods are accepted?", "en", ["UPI", "Cash on Delivery"]),
             ("ఏ పేమెంట్ విధానాలు అంగీకరిస్తారు?", "te", ["UPI", "Cash on Delivery"]),
             ("कौन से भुगतान (पेमेंट) विकल्प स्वीकार किए जाते हैं?", "hi", ["UPI", "Cash on Delivery"])),
            # 19. Customer support
            ("19. Customer Support",
             ("How can I contact customer support?", "en", ["8121158817", "sprsiridhanya6@gmail.com"]),
             ("కస్టమర్ సపోర్ట్‌ను ఎలా సంప్రదించాలి?", "te", ["8121158817", "sprsiridhanya6@gmail.com"]),
             ("कस्टमर सपोर्ट से कैसे संपर्क करें?", "hi", ["8121158817", "sprsiridhanya6@gmail.com"])),
        ]

        print("=== PART A: TESTING 19 CORE QUESTIONS IN ENGLISH, TELUGU & HINDI (57 CASES) ===")
        for label, en_case, te_case, hi_case in suite:
            for q, exp_lang, must_have in [en_case, te_case, hi_case]:
                reset_ctx(page)
                res = ask(page, q)
                assert res["lang"] == exp_lang, f"[{label}] Language mismatch for '{q}': expected {exp_lang}, got {res['lang']}"
                assert_contains_all(res["humanText"], must_have, f"[{label} | {exp_lang}] '{q}'")
                assert len(res["voiceScript"]) > 20, f"[{label}] Empty voiceScript!"
                # Medical safety check for diabetes
                if "8. Diabetes" in label:
                    low = res["humanText"].lower()
                    assert "cures diabetes" not in low and "reverses diabetes" not in low, "Unsafe medical cure claim!"
                passed += 1
            print(f"  ✔ {label} (EN + TE + HI passed)")

        # =====================================================================
        # PART B: 5-TURN CONVERSATION CONTEXT CHAIN (QUESTIONS 20-24) IN ALL 3 LANGS
        # =====================================================================
        print("\n=== PART B: TESTING 5-TURN CONVERSATION CONTEXT (Q20-Q24) ===")
        # English chain
        reset_ctx(page)
        r20 = ask(page, "What dosa mixes do you have?")
        assert_contains_all(r20["humanText"], ["Ragi", "Jowar", "Pesara", "Korra"], "Q20 EN")
        r21 = ask(page, "What is the price of Ragi?")
        assert_contains_all(r21["humanText"], ["Ragi", "119"], "Q21 EN")
        r22 = ask(page, "What about Jowar?")
        assert_contains_all(r22["humanText"], ["Jowar", "119"], "Q22 EN follow-up price!")
        r23 = ask(page, "Which has more fibre?")
        assert_contains_all(r23["humanText"], ["Ragi", "Jowar"], "Q23 EN follow-up comparison!")
        r24 = ask(page, "Can I order both?")
        assert_contains_all(r24["humanText"], ["Ragi", "Jowar", "238"], "Q24 EN order both!")
        passed += 5
        print("  ✔ English 5-turn context chain passed (Q20->Q21->Q22->Q23->Q24, combined subtotal ₹238!)")

        # Telugu chain
        reset_ctx(page)
        ask(page, "మీ దగ్గర ఏ దోశ మిక్స్‌లు ఉన్నాయి?")
        t21 = ask(page, "రాగి ధర ఎంత?")
        assert t21["lang"] == "te" and "119" in t21["humanText"]
        t22 = ask(page, "మరి జొన్న?")
        assert t22["lang"] == "te" and "Jowar" in t22["humanText"] and "119" in t22["humanText"]
        t24 = ask(page, "రెండూ ఆర్డర్ చేయవచ్చా?")
        assert t24["lang"] == "te" and "238" in t24["humanText"]
        passed += 4
        print("  ✔ Telugu multi-turn context chain passed!")

        # Hindi chain
        reset_ctx(page)
        ask(page, "आपके पास कौन से डोसा मिक्स हैं?")
        h21 = ask(page, "रागी की कीमत क्या है?")
        assert h21["lang"] == "hi" and "119" in h21["humanText"]
        h22 = ask(page, "और ज्वार का?")
        assert h22["lang"] == "hi" and "Jowar" in h22["humanText"] and "119" in h22["humanText"]
        h24 = ask(page, "क्या मैं दोनों ऑर्डर कर सकता हूँ?")
        assert h24["lang"] == "hi" and "238" in h24["humanText"]
        passed += 4
        print("  ✔ Hindi multi-turn context chain passed!")

        # =====================================================================
        # PART C: LIVE CATALOG MUTATION + GUARDRAILS + VOICE MODAL UI PARITY
        # =====================================================================
        print("\n=== PART C: LIVE PRICE RETRIEVAL, GUARDRAILS & VOICE MODAL SYNC ===")
        # 1. Live price mutation test (proves zero hardcoded prices!)
        page.evaluate("PRODUCTS.find(p => p.id === 1).price = 135;")
        reset_ctx(page)
        live_res = ask(page, "What is the price of Ragi Dosa Mix?")
        assert "135" in live_res["humanText"] and "135" in live_res["voiceScript"], f"Did not read live price 135! {live_res}"
        page.evaluate("PRODUCTS.find(p => p.id === 1).price = 119;")  # restore
        passed += 1
        print("  ✔ Live catalog price retrieval verified (dynamic Admin price 135 immediately spoken & displayed!)")

        # 2. Unavailable product variety test (never invents products!)
        reset_ctx(page)
        unav = ask(page, "What is the price of Samalu Dosa Mix?")
        assert "not currently available" in unav["humanText"].lower(), f"Failed unavailable guardrail: {unav}"
        passed += 1
        print("  ✔ Unavailable variety guardrail verified (Samalu Dosa Mix honestly reported unavailable)")

        # 3. Unrelated/unverified question guardrail in EN, TE, HI
        for uq, ul, must in [
            ("Who won yesterday's cricket match?", "en", "don't currently have verified information"),
            ("రేపు వర్షం పడుతుందా?", "te", "ధృవీకరించిన సమాచారం ప్రస్తుతం నా దగ్గర లేదు"),
            ("कल क्रिकेट मैच किसने जीता?", "hi", "सत्यापित जानकारी उपलब्ध नहीं है")
        ]:
            reset_ctx(page)
            ur = ask(page, uq)
            assert ur["lang"] == ul and must in ur["humanText"], f"Guardrail failed for '{uq}': {ur}"
            passed += 1
        print("  ✔ Strict unverified-topic guardrail verified in EN, TE & HI (zero hallucination!)")

        # 4. Live Voice AI Modal UI test (language pill auto-sync + speech text parity + history)
        page.locator(".fab-voice").tap()
        page.wait_for_timeout(300)
        page.evaluate("processUniversalVoiceQuery('What is the price of Ragi Dosa Mix?')")
        page.wait_for_timeout(350)
        v_lang = page.evaluate("voiceState.language")
        v_txt = page.locator("#voiceBotAnswer").inner_text()
        v_script = page.evaluate("voiceState.lastVoiceScript")
        assert v_lang == "en-IN", f"Voice language did not auto-sync to en-IN! got {v_lang}"
        assert "119" in v_txt and "119" in v_script, "Displayed text and spoken script mismatch!"
        assert page.locator("#voiceConversationHistoryWrap").is_visible()
        passed += 1
        print("  ✔ Voice AI Modal language pill sync (en-IN), text↔speech parity & history verified!")

        print(f"\nTotal Assertions Passed: {passed} | Console/Page Errors: {len(errors)}")
        assert len(errors) == 0, f"Console/Page errors: {errors}"
        print("🎉 ALL 76 MULTILINGUAL VOICE AI, LIVE CATALOG, CONTEXT & SAFETY TESTS PASSED WITH 0 ERRORS!")
        browser.close()

if __name__ == "__main__":
    import traceback, sys
    try:
        run()
    except Exception as e:
        traceback.print_exc(file=sys.stdout)
        sys.exit(1)
