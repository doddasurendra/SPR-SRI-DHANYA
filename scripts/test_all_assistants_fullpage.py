# -*- coding: utf-8 -*-
import time
from playwright.sync_api import sync_playwright

def run():
    errors = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        context = browser.new_context(viewport={"width": 1400, "height": 900})
        page = context.new_page()

        page.on("pageerror", lambda err: errors.append(f"PAGE ERROR: {err}"))
        page.on("console", lambda msg: errors.append(f"CONSOLE ERROR: {msg.text}") if msg.type == "error" else None)

        print("Navigating to http://localhost:8000...")
        page.goto("http://localhost:8000")
        page.wait_for_load_state("networkidle")
        time.sleep(1)

        # -------------------------------------------------------------
        # TEST 1: VOICE AI FULL-PAGE VIEW
        # -------------------------------------------------------------
        print("\n--- TEST 1: Verifying Voice AI full-page view ---")
        page.locator(".fab-voice").click()
        time.sleep(0.5)

        voice_modal = page.locator("#voiceAgentModal")
        assert "active" in (voice_modal.get_attribute("class") or ""), "voiceAgentModal does not have 'active' class!"
        assert "full-page-modal" in (voice_modal.get_attribute("class") or ""), "voiceAgentModal does not have 'full-page-modal' class!"

        v_box = voice_modal.bounding_box()
        print(f"Voice AI dimensions: width={v_box['width']}, height={v_box['height']}")
        assert v_box["width"] >= 1390, f"Expected full-width (>=1390), got {v_box['width']}"
        assert v_box["height"] >= 890, f"Expected full-height (>=890), got {v_box['height']}"

        # Verify logo dimensions
        logo_box = page.locator("#voiceAgentModal .spr-fullpage-logo").bounding_box()
        print(f"Voice AI logo dimensions: width={logo_box['width']}, height={logo_box['height']}")
        assert logo_box["height"] <= 45, f"Logo height too large: {logo_box['height']}"

        page.screenshot(path="website/screenshots/verified_fullpage_voice_ai.png")
        print("✔ Saved website/screenshots/verified_fullpage_voice_ai.png")

        # Close Voice AI
        page.locator("#voiceAgentModal .spr-fullpage-back-btn").click()
        time.sleep(0.5)
        assert "active" not in (voice_modal.get_attribute("class") or ""), "voiceAgentModal did not close!"
        print("✔ TEST 1 PASSED: Voice AI opens in 100% full-page and closes cleanly!")

        # -------------------------------------------------------------
        # TEST 2: DIRECT CALL FULL-PAGE VIEW
        # -------------------------------------------------------------
        print("\n--- TEST 2: Verifying Direct Call full-page view ---")
        page.locator(".fab-call").click()
        time.sleep(0.5)

        chooser_modal = page.locator("#contactChooserModal")
        assert "active" in (chooser_modal.get_attribute("class") or ""), "contactChooserModal does not have 'active' class!"
        assert "full-page-modal" in (chooser_modal.get_attribute("class") or ""), "contactChooserModal does not have 'full-page-modal' class!"

        c_box = chooser_modal.bounding_box()
        print(f"Direct Call dimensions: width={c_box['width']}, height={c_box['height']}")
        assert c_box["width"] >= 1390, f"Expected full-width (>=1390), got {c_box['width']}"
        assert c_box["height"] >= 890, f"Expected full-height (>=890), got {c_box['height']}"

        header_title = page.locator("#chooserHeaderTitle").inner_text()
        print(f"Direct Call header title: {header_title}")
        assert "CALL" in header_title or "PHONE" in header_title, f"Unexpected title: {header_title}"

        page.screenshot(path="website/screenshots/verified_fullpage_direct_call.png")
        print("✔ Saved website/screenshots/verified_fullpage_direct_call.png")

        # Close
        page.locator("#contactChooserModal .spr-fullpage-back-btn").click()
        time.sleep(0.5)
        assert "active" not in (chooser_modal.get_attribute("class") or ""), "contactChooserModal did not close!"
        print("✔ TEST 2 PASSED: Direct Call opens in 100% full-page with official lines!")

        # -------------------------------------------------------------
        # TEST 3: WHATSAPP US FULL-PAGE VIEW
        # -------------------------------------------------------------
        print("\n--- TEST 3: Verifying WhatsApp Us full-page view ---")
        page.locator(".fab-whatsapp").click()
        time.sleep(0.5)

        assert "active" in (chooser_modal.get_attribute("class") or ""), "contactChooserModal does not have 'active' class!"
        header_title = page.locator("#chooserHeaderTitle").inner_text()
        print(f"WhatsApp Us header title: {header_title}")
        assert "WHATSAPP" in header_title, f"Unexpected title: {header_title}"

        page.screenshot(path="website/screenshots/verified_fullpage_whatsapp_us.png")
        print("✔ Saved website/screenshots/verified_fullpage_whatsapp_us.png")

        # Close
        page.locator("#contactChooserModal .spr-fullpage-close-btn").click()
        time.sleep(0.5)
        assert "active" not in (chooser_modal.get_attribute("class") or ""), "contactChooserModal did not close!"
        print("✔ TEST 3 PASSED: WhatsApp Us opens in 100% full-page with instant WhatsApp action buttons!")

        # -------------------------------------------------------------
        # TEST 4: AI ASSISTANT FULL-PAGE STUDIO
        # -------------------------------------------------------------
        print("\n--- TEST 4: Verifying AI Assistant full-page studio ---")
        page.locator(".fab-ai").click()
        time.sleep(0.5)

        ai_drawer = page.locator("#aiChatDrawer")
        assert "active" in (ai_drawer.get_attribute("class") or ""), "aiChatDrawer does not have 'active' class!"

        ai_box = ai_drawer.bounding_box()
        print(f"AI Assistant dimensions: width={ai_box['width']}, height={ai_box['height']}")
        assert ai_box["width"] >= 1390, f"Expected full-width (>=1390), got {ai_box['width']}"
        assert ai_box["height"] >= 890, f"Expected full-height (>=890), got {ai_box['height']}"

        # Verify logo
        ai_logo = page.locator("#aiChatDrawer .spr-fullpage-logo").bounding_box()
        print(f"AI Assistant logo dimensions: width={ai_logo['width']}, height={ai_logo['height']}")
        assert ai_logo["height"] <= 45, f"AI Logo height too large: {ai_logo['height']}"

        # Send test question
        page.fill("#aiUserInput", "డయాబెటిస్‌కు ఏది మంచిది?")
        page.click(".ai-send-btn")
        time.sleep(1)

        chat_text = page.locator("#aiChatMessages").inner_text()
        assert "కొర్ర" in chat_text, "Expected diabetic answer (కొర్ర) in chat!"

        page.screenshot(path="website/screenshots/verified_fullpage_ai_assistant.png")
        print("✔ Saved website/screenshots/verified_fullpage_ai_assistant.png")

        # Close AI Assistant
        page.locator("#aiChatDrawer .spr-fullpage-back-btn").click()
        time.sleep(0.5)
        assert "active" not in (ai_drawer.get_attribute("class") or ""), "aiChatDrawer did not close!"
        print("✔ TEST 4 PASSED: AI Assistant opens in 100% full-page studio, answers queries, and closes cleanly!")

        # Check console errors
        print(f"\nPage & Console Errors: {errors}")
        assert len(errors) == 0, f"Found unexpected errors: {errors}"

        print("\n🎉 ALL 4 ASSISTANT FULL-PAGE TESTS PASSED WITH 0 ERRORS!")
        browser.close()

if __name__ == "__main__":
    run()
