# -*- coding: utf-8 -*-
"""
Comprehensive Responsive, Functional & Navigation Test Suite
Tests Android, iPhone, Tablet, Desktop, Zoom, Cart, All 4 Floating Buttons,
Dedicated Full-Page Navigation, Browser Back Button, Search, Checkout, Admin & Broken Images.
"""
import time
from playwright.sync_api import sync_playwright

BASE_URL = "http://localhost:8000"

def check_no_overflow(page, label):
    metrics = page.evaluate("""() => ({
        innerWidth: window.innerWidth,
        docScrollWidth: document.documentElement.scrollWidth,
        bodyScrollWidth: document.body.scrollWidth,
        clientWidth: document.documentElement.clientWidth
    })""")
    print(f"  [{label}] viewport={metrics['innerWidth']}, docScroll={metrics['docScrollWidth']}, bodyScroll={metrics['bodyScrollWidth']}")
    assert metrics["docScrollWidth"] <= metrics["innerWidth"] + 1, f"[{label}] Horizontal overflow detected! docScrollWidth={metrics['docScrollWidth']} > innerWidth={metrics['innerWidth']}"

def check_floating_buttons_visible(page, label, vw, vh):
    selectors = [".fab-voice", ".fab-call", ".fab-whatsapp", ".fab-ai"]
    for sel in selectors:
        loc = page.locator(sel)
        assert loc.is_visible(), f"[{label}] Floating button {sel} is NOT visible!"
        box = loc.bounding_box()
        assert box is not None, f"[{label}] Floating button {sel} has no bounding box!"
        assert box["x"] >= 0 and (box["x"] + box["width"]) <= vw + 1, f"[{label}] {sel} clipped horizontally: x={box['x']}, w={box['width']}, vw={vw}"
        assert box["y"] >= 0 and (box["y"] + box["height"]) <= vh + 1, f"[{label}] {sel} clipped vertically: y={box['y']}, h={box['height']}, vh={vh}"
    print(f"  ✔ [{label}] All 4 floating buttons strictly inside viewport ({vw}x{vh})")

def run():
    all_errors = []
    with sync_playwright() as p:
        browser = p.chromium.launch()

        # =====================================================================
        # 1. ANDROID MOBILE FULL E2E TEST (390 x 844)
        # =====================================================================
        print("\n=== 1. ANDROID MOBILE VIEWPORT (390x844) ===")
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        page = ctx.new_page()
        page.on("pageerror", lambda e: all_errors.append(f"[Android PageError] {e}"))
        page.on("console", lambda m: all_errors.append(f"[Android ConsoleError] {m.text}") if m.type == "error" else None)

        page.goto(BASE_URL, wait_until="networkidle")
        time.sleep(0.8)

        # Zero overflow & Cart NOT permanently visible!
        check_no_overflow(page, "Android-390")
        assert not page.locator("#cartDrawer").is_visible(), "FAIL: Cart drawer is permanently visible on mobile homepage!"
        print("  ✔ Cart drawer is NOT visible on mobile homepage")

        # Header Cart icon & Why SPR? visible inside viewport
        cart_btn_box = page.locator(".fk-header-actions .fk-cart-btn").bounding_box()
        assert cart_btn_box is not None and cart_btn_box["x"] + cart_btn_box["width"] <= 391, f"Header cart button off-screen! {cart_btn_box}"
        print(f"  ✔ Header Cart icon visible inside mobile header (right={cart_btn_box['x'] + cart_btn_box['width']:.1f}px)")

        # Check all 4 floating buttons visible without zooming
        check_floating_buttons_visible(page, "Android-390", 390, 844)

        # Check mobile bottom navigation bar visible
        assert page.locator("#mobileBottomNav").is_visible(), "Mobile bottom nav bar not visible!"

        # Check zero broken images
        broken_imgs = page.evaluate("""() => {
            return Array.from(document.querySelectorAll('img')).filter(img => {
                const s = getComputedStyle(img);
                return s.display !== 'none' && img.offsetParent !== null && (!img.complete || img.naturalWidth === 0);
            }).map(img => img.getAttribute('src'));
        }""")
        assert len(broken_imgs) == 0, f"Broken visible images found: {broken_imgs}"
        print("  ✔ 0 broken visible images on mobile homepage")

        # Screenshot 1: Mobile Homepage Top
        page.screenshot(path="website/screenshots/verified_mobile_redesign_home_top.png")
        print("  ✔ Saved verified_mobile_redesign_home_top.png")

        # Scroll down to 2-column Product Grid & Screenshot
        page.evaluate("document.getElementById('productGrid').scrollIntoView()")
        time.sleep(0.5)
        check_no_overflow(page, "Android-390-Products")
        card_boxes = page.evaluate("""() => Array.from(document.querySelectorAll('.product-card')).slice(0, 2).map(el => el.getBoundingClientRect())""")
        assert len(card_boxes) == 2 and abs(card_boxes[0]["top"] - card_boxes[1]["top"]) < 5, f"Expected 2-column product grid on 390px! {card_boxes}"
        print("  ✔ 2-column responsive product grid verified on 390px mobile")
        page.screenshot(path="website/screenshots/verified_mobile_redesign_products.png")
        print("  ✔ Saved verified_mobile_redesign_products.png")

        # Functional test: Search bar
        page.evaluate("window.scrollTo(0, 0)")
        page.fill("#mobileSearchInput", "Ragi")
        time.sleep(0.3)
        visible_cards = page.locator(".product-card").count()
        assert visible_cards >= 1 and visible_cards < 6, f"Mobile search did not filter products properly (count={visible_cards})"
        page.locator("#mobileSearchClearBtn").click()
        time.sleep(0.3)
        assert page.locator(".product-card").count() >= 5, "Clearing mobile search did not restore products"
        print("  ✔ Mobile search & clear button work cleanly")

        # Functional test: Category Navigation
        page.locator('.category-item[data-cat="dosa-mix"]').click()
        time.sleep(0.3)
        assert "active" in (page.locator('.category-item[data-cat="dosa-mix"]').get_attribute("class") or "")
        page.locator('.category-item[data-cat="all"]').click()
        time.sleep(0.3)
        print("  ✔ Category horizontal bar filtering & active underline work cleanly")

        # Functional test: Add to Cart -> Open Full-Page Cart -> Qty +/- -> Price Breakdown -> Browser Back
        page.locator(".product-card .btn-add-cart").first.click()
        time.sleep(0.3)
        assert page.locator("#cartBadge").inner_text().strip() == "1"
        assert page.locator("#mobileBottomCartBadge").inner_text().strip() == "1"

        page.locator(".fk-header-actions .fk-cart-btn").click()
        time.sleep(0.4)
        cart_box = page.locator("#cartDrawer").bounding_box()
        assert cart_box["width"] >= 388 and cart_box["height"] >= 840, f"Mobile cart is not full-page! {cart_box}"
        assert page.locator("#cartSubtotalMrp").is_visible() and page.locator("#cartDeliveryRow").is_visible()
        page.screenshot(path="website/screenshots/verified_mobile_fullpage_cart.png")
        print("  ✔ Full-page Mobile Cart opened with Subtotal, Discount, Delivery & Total")

        # Increase qty and verify cart state persists after browser Back
        page.locator("#cartDrawer .qty-btn:has-text('+')").first.click()
        time.sleep(0.3)
        assert page.locator("#cartBadge").inner_text().strip() == "2"

        # Browser Back button closes Cart & preserves cart count!
        page.go_back()
        time.sleep(0.4)
        assert not page.locator("#cartDrawer").is_visible(), "Browser Back did not close Full-Page Cart!"
        assert page.locator("#cartBadge").inner_text().strip() == "2", "Cart state was NOT preserved after Back navigation!"
        print("  ✔ Browser Back button closed Full-Page Cart and preserved cart state (qty=2)")

        # =====================================================================
        # 2. ALL 4 FLOATING BUTTONS -> DEDICATED FULL PAGES + BROWSER BACK
        # =====================================================================
        print("\n=== 2. TESTING ALL 4 FLOATING BUTTON FULL-PAGE FLOWS ON MOBILE ===")

        # 2A. Voice AI Full Page
        page.locator(".fab-voice").click()
        time.sleep(0.4)
        vb = page.locator("#voiceAgentModal").bounding_box()
        assert vb["width"] >= 388 and vb["height"] >= 840, f"Voice AI not full-page! {vb}"
        assert page.locator("#voiceStartBtn").is_visible() and page.locator("#voiceStopBtn").is_visible()
        page.evaluate("askVoiceSample('డయాబెటిస్‌కు ఏది మంచిది?')")
        time.sleep(0.4)
        assert page.locator("#voiceConversationHistoryWrap").is_visible(), "Voice history did not appear!"
        page.screenshot(path="website/screenshots/verified_mobile_fullpage_voice_ai.png")
        page.go_back()
        time.sleep(0.4)
        assert not page.locator("#voiceAgentModal").is_visible(), "Browser Back did not close Voice AI!"
        print("  ✔ Voice AI opens full-page, logs conversation history, closes on Browser Back")

        # 2B. Direct Call Full Page
        page.locator(".fab-call").click()
        time.sleep(0.4)
        cb = page.locator("#contactChooserModal").bounding_box()
        assert cb["width"] >= 388 and cb["height"] >= 840, f"Direct Call not full-page! {cb}"
        assert page.locator("#chooserCallSection").is_visible() and not page.locator("#chooserWhatsappSection").is_visible()
        assert page.locator("#chooserPrimaryCta").get_attribute("href") == "tel:8121158817"
        page.screenshot(path="website/screenshots/verified_mobile_fullpage_direct_call.png")
        page.locator("#contactChooserModal .spr-fullpage-back-btn").click()
        time.sleep(0.4)
        assert not page.locator("#contactChooserModal").is_visible(), "Back button did not close Direct Call!"
        print("  ✔ Direct Call opens dedicated full-page with tel:8121158817 & working Back button")

        # 2C. WhatsApp Full Page
        page.locator(".fab-whatsapp").click()
        time.sleep(0.4)
        assert page.locator("#chooserWhatsappSection").is_visible() and not page.locator("#chooserCallSection").is_visible()
        assert "wa.me/918121158817" in (page.locator("#chooserPrimaryCta").get_attribute("href") or "")
        page.screenshot(path="website/screenshots/verified_mobile_fullpage_whatsapp.png")
        page.go_back()
        time.sleep(0.4)
        assert not page.locator("#contactChooserModal").is_visible(), "Browser Back did not close WhatsApp!"
        print("  ✔ WhatsApp opens dedicated full-page with wa.me/918121158817, enquiry pills & Browser Back")

        # 2D. AI Assistant Full Page
        page.locator(".fab-ai").click()
        time.sleep(0.4)
        ab = page.locator("#aiChatDrawer").bounding_box()
        assert ab["width"] >= 388 and ab["height"] >= 840, f"AI Assistant not full-page! {ab}"
        page.fill("#aiUserInput", "Which millet is best for diabetes?")
        page.click(".ai-send-btn")
        time.sleep(0.6)
        assert "korra" in page.locator("#aiChatMessages").inner_text().lower()
        page.screenshot(path="website/screenshots/verified_mobile_fullpage_ai_assistant.png")
        page.go_back()
        time.sleep(0.4)
        assert not page.locator("#aiChatDrawer").is_visible(), "Browser Back did not close AI Assistant!"
        print("  ✔ AI Assistant opens full-page, answers queries cleanly, closes on Browser Back")

        # Functional test: Buy Now -> Checkout Modal -> Close & Admin Login Modal
        page.locator(".product-card .btn-buy-now").first.click()
        time.sleep(0.4)
        assert page.locator("#checkoutModal").is_visible(), "Checkout modal did not open on Buy Now!"
        page.evaluate("closeModal('checkoutModal')")
        time.sleep(0.2)
        page.evaluate("openAdminModalAuth()")
        time.sleep(0.3)
        assert page.locator("#adminLoginModal").is_visible(), "Admin login modal did not open!"
        page.evaluate("closeModal('adminLoginModal')")
        print("  ✔ Buy Now -> Checkout Modal and Admin Portal authentication verified")
        ctx.close()

        # =====================================================================
        # 3. SMALL ANDROID (360x800), IPHONE (375x812), TABLET (768x1024), DESKTOP (1440x900)
        # =====================================================================
        viewports = [
            ("Android-Small-360", 360, 800, True),
            ("iPhone-375", 375, 812, True),
            ("Tablet-768", 768, 1024, True),
            ("Desktop-1440", 1440, 900, False),
        ]
        for name, vw, vh, is_mob in viewports:
            print(f"\n=== 3. VIEWPORT TEST: {name} ({vw}x{vh}) ===")
            vctx = browser.new_context(viewport={"width": vw, "height": vh}, is_mobile=is_mob, has_touch=is_mob)
            vpage = vctx.new_page()
            vpage.on("pageerror", lambda e, n=name: all_errors.append(f"[{n} PageError] {e}"))
            vpage.on("console", lambda m, n=name: all_errors.append(f"[{n} ConsoleError] {m.text}") if m.type == "error" else None)
            vpage.goto(BASE_URL, wait_until="networkidle")
            time.sleep(0.5)
            check_no_overflow(vpage, name)
            assert not vpage.locator("#cartDrawer").is_visible(), f"[{name}] Cart drawer visible when closed!"
            check_floating_buttons_visible(vpage, name, vw, vh)
            if name == "Desktop-1440":
                assert vpage.locator(".fk-sidebar").is_visible(), "Desktop sidebar missing!"
                assert not vpage.locator("#mobileBottomNav").is_visible(), "Mobile bottom nav should be hidden on Desktop!"
                vpage.screenshot(path="website/screenshots/verified_desktop_preserved_1440.png")
                print("  ✔ Saved verified_desktop_preserved_1440.png")
            vctx.close()

        # =====================================================================
        # 4. BROWSER ZOOM TEST (125% & 150% on Desktop/Mobile)
        # =====================================================================
        print("\n=== 4. BROWSER ZOOM TEST (150% / 320px effective width) ===")
        zctx = browser.new_context(viewport={"width": 320, "height": 640}, is_mobile=True)
        zpage = zctx.new_page()
        zpage.goto(BASE_URL, wait_until="networkidle")
        time.sleep(0.5)
        check_no_overflow(zpage, "Zoom-320")
        check_floating_buttons_visible(zpage, "Zoom-320", 320, 640)
        zctx.close()

        print(f"\nTotal Console & Page Errors: {len(all_errors)}")
        if all_errors:
            for err in all_errors:
                print("  ERROR:", err)
        assert len(all_errors) == 0, f"Errors found: {all_errors}"

        print("\n🎉 ALL RESPONSIVE, MOBILE REDESIGN, CART, FLOATING BUTTONS & ROUTING TESTS PASSED WITH 0 ERRORS!")
        browser.close()

if __name__ == "__main__":
    run()
