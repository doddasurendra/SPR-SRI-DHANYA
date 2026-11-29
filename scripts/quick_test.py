from playwright.sync_api import sync_playwright

test_queries = [
    ("డయాబెటిస్‌కు ఏది మంచిది?", "కొర్ర", "షుగర్"),
    ("పిల్లలకు ఏ పిండి మంచిది?", "రాగి", "క్యాల్షియం"),
    ("500 గ్రాముల్లో ఎన్ని దోశలు వస్తాయి?", "15 నుండి 18", "దోశలు"),
    ("ఈ పిండితో ఇడ్లీ చేసుకోవచ్చా?", "ఇడ్లీ", "ఆవిరిపై"),
    ("Which millet is best for weight loss and gym protein?", "Jowar", "Pesara"),
    ("I have acidity and stomach heat, what should I eat?", "Jowar", "cooling"),
    ("Do you have cash on delivery?", "Cash on Delivery", "COD"),
    ("इसकी शेल्फ लाइफ कितनी है और कैसे रखें?", "6", "महीने"),
    ("ఇందులో మైదా లేదా కెమికల్స్ కలుపుతారా?", "జీరో మైదా", "రసాయనాలు"),
    ("మల్టీ గ్రెయిన్ చపాతీ మెత్తగా ఎలా చేయాలి?", "7", "దూదిలా మెత్తగా"),
    ("What is in the 5 in 1 combo and price?", "629", "182"),
    ("మీ ఫ్యాక్టరీ ఎక్కడ ఉంది?", "203/6-1B", "బాపట్ల"),
    ("Can I gift this to my diabetic grandparents in Hyderabad?", "Korra", "8121158817")
]

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    page.goto("http://localhost:8000")
    for q, exp1, exp2 in test_queries:
        res = page.evaluate("q => SPR_RAG_ENGINE.query(q, { mode: 'chat' })", q)
        ans = res.get("humanText", "")
        v = res.get("voiceScript", "")
        has1 = exp1.lower() in ans.lower() or exp1.lower() in v.lower()
        status = "PASS" if has1 else "FAIL"
        print(f"[{status}] Q: {q}")
        if not has1:
            print(f"   Expected: {exp1}")
            print(f"   Got: {ans[:150]}...")
    browser.close()
