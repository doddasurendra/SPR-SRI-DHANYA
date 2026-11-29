# -*- coding: utf-8 -*-
"""
Verification script for S.P.R. Siri Dhanya Universal AI Assistant
Tests that the Chat Assistant and Voice Assistant answer diverse customer questions
accurately in Telugu, English, and Hindi.
"""
from playwright.sync_api import sync_playwright
import time

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1366, "height": 768})

        errors = []
        page.on("pageerror", lambda err: errors.append(f"PageError: {err}"))
        page.on("console", lambda msg: errors.append(f"ConsoleError: {msg.text}") if msg.type == "error" else None)

        print("Navigating to http://localhost:8000...")
        page.goto("http://localhost:8000", wait_until="networkidle")
        time.sleep(1)

        # Questions to test across diverse domains
        test_queries = [
            # 1. Diabetes & Health (Telugu)
            ("డయాబెటిస్‌కు ఏది మంచిది?", "కొర్ర", "Foxtail"),
            # 2. Kids nutrition (Telugu)
            ("పిల్లలకు ఏ పిండి మంచిది?", "రాగి", "కాల్షియం"),
            # 3. Yield / How many dosas in 500g (Telugu)
            ("500 గ్రాముల్లో ఎన్ని దోశలు వస్తాయి?", "15 నుండి 18", "దోశలు"),
            # 4. Alternative recipe: Idli (Telugu)
            ("ఈ పిండితో ఇడ్లీ చేసుకోవచ్చా?", "ఇడ్లీ", "ఆవిరిపై"),
            # 5. Weight loss & Gym (English)
            ("Which millet is best for weight loss and gym protein?", "Jowar", "Pesara"),
            # 6. Acidity / GERD (English)
            ("I have acidity and stomach heat, what should I eat?", "Jowar", "cooling"),
            # 7. COD / Cash on Delivery (English)
            ("Do you have cash on delivery?", "Cash on Delivery", "COD"),
            # 8. Shelf life & storage (Hindi)
            ("इसकी शेल्फ लाइफ कितनी है और कैसे रखें?", "6", "महीने"),
            # 9. Purity & Maida (Telugu)
            ("ఇందులో మైదా లేదా కెమికల్స్ కలుపుతారా?", "జీరో మైదా", "రసాయనాలు"),
            # 10. Multi-grain atta roti soft (Telugu)
            ("మల్టీ గ్రెయిన్ చపాతీ మెత్తగా ఎలా చేయాలి?", "7", "దూదిలా మెత్తగా"),
            # 11. 5-in-1 Combo (English)
            ("What is in the 5 in 1 combo and price?", "629", "182"),
            # 12. Factory Location (Telugu)
            ("మీ ఫ్యాక్టరీ ఎక్కడ ఉంది?", "203/6-1B", "బాపట్ల"),
            # 13. Open-ended / Any question (English)
            ("Can I gift this to my diabetic grandparents in Hyderabad?", "Korra", "8121158817")
        ]

        print(f"\n--- Testing {len(test_queries)} Diverse Questions in Chat & Voice RAG Engine ---")
        for q, expected1, expected2 in test_queries:
            result = page.evaluate(f"SPR_RAG_ENGINE.query({repr(q)}, {{ mode: 'chat' }})")
            answer = result.get("humanText", "")
            voice = result.get("voiceScript", "")
            assert expected1.lower() in answer.lower() or expected1.lower() in voice.lower(), f"Query: '{q}' failed to match '{expected1}' in: {answer[:100]}"
            print(f"✔ Q: '{q[:35]}' -> Answer snippet: {answer[:75]}...")

        # Test live Chat Drawer UI
        print("\n--- Testing Chat Drawer Live UI Interaction ---")
        page.evaluate("toggleAiChat()")
        time.sleep(0.5)

        # Type question into input and send
        page.fill("#aiUserInput", "డయాబెటిస్ పేషెంట్స్ ఏది తినాలి?")
        page.click(".ai-send-btn")
        time.sleep(1)

        # Check last message in chat
        chat_html = page.locator("#aiChatMessages").inner_text()
        print("Latest Chat Output:")
        print(chat_html[-300:])
        assert "కొర్ర" in chat_html, "Chat drawer did not contain expected answer for diabetes query"

        # Screenshot the Chat Drawer answering accurately
        page.locator("#aiChatDrawer").screenshot(path="website/screenshots/verified_chat_assistant_answers_any_question.png")
        print("Saved website/screenshots/verified_chat_assistant_answers_any_question.png")

        # Test live Voice Agent Modal UI
        print("\n--- Testing Voice Agent Modal Live UI Interaction ---")
        page.evaluate("toggleVoiceAgent()")
        time.sleep(0.5)

        # Ask a sample via Voice Agent
        page.evaluate("askVoiceSample('500 గ్రాముల్లో ఎన్ని దోశలు వస్తాయి?')")
        time.sleep(0.8)

        voice_answer = page.locator("#voiceBotAnswer").inner_text()
        print("Voice Bot Answer:")
        print(voice_answer)
        assert "15 నుండి 18" in voice_answer or "దోశలు" in voice_answer, "Voice bot answer missing yield details"

        # Screenshot the Voice Agent answering accurately
        page.locator("#voiceAgentModal .modal-card").screenshot(path="website/screenshots/verified_voice_assistant_answers_any_question.png")
        print("Saved website/screenshots/verified_voice_assistant_answers_any_question.png")

        print("\nPage & Console Errors:", errors)
        assert len(errors) == 0, f"Errors found: {errors}"
        print("\nALL UNIVERSAL AI ASSISTANT CHECKS PASSED WITH 0 ERRORS!")

        browser.close()

if __name__ == "__main__":
    run()
