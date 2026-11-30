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
        # TEST 1: QUICK LINKS -> SHOP BUTTON
        # -------------------------------------------------------------
        print("\n--- TEST 1: Verifying Quick Links -> Shop button ---")
        # Scroll to footer first
        page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
        time.sleep(0.5)

        initial_y = page.evaluate("window.pageYOffset")
        print(f"Scrolled to footer, Y = {initial_y}")

        # Click Shop in QUICK LINKS
        shop_link = page.locator("footer .spr-footer-nav-list a:has-text('Shop')")
        assert shop_link.count() > 0, "Shop link in footer not found!"
        shop_link.click()
        time.sleep(1)

        new_y = page.evaluate("window.pageYOffset")
        catalog_box = page.locator("#productCatalog").bounding_box()
        print(f"Clicked Shop link. New scroll Y = {new_y}, productCatalog top = {catalog_box['y'] if catalog_box else 'None'}")
        assert catalog_box is not None, "#productCatalog element not found!"
        assert catalog_box["y"] < 250, f"Expected #productCatalog to be near top of viewport, but Y was {catalog_box['y']}"
        print("✔ TEST 1 PASSED: Quick Links 'Shop' button successfully scrolled right to the Product Catalog!")

        # -------------------------------------------------------------
        # TEST 2: QUICK LINKS -> ABOUT US (FULL-PAGE VIEW)
        # -------------------------------------------------------------
        print("\n--- TEST 2: Verifying Quick Links -> About Us full-page view ---")
        page.evaluate("openAboutModal()")
        time.sleep(0.5)

        about_modal = page.locator("#aboutUsModal")
        assert "active" in (about_modal.get_attribute("class") or ""), "aboutUsModal does not have 'active' class!"
        assert "full-page-modal" in (about_modal.get_attribute("class") or ""), "aboutUsModal does not have 'full-page-modal' class!"
        
        box = about_modal.bounding_box()
        print(f"About Us Modal dimensions: width={box['width']}, height={box['height']}")
        assert box["width"] >= 1390, f"Expected full-width (>=1390), got {box['width']}"
        assert box["height"] >= 890, f"Expected full-height (>=890), got {box['height']}"

        page.screenshot(path="website/screenshots/verified_fullpage_about_us.png")
        print("✔ Saved website/screenshots/verified_fullpage_about_us.png")

        # Test close
        page.locator("#aboutUsModal .spr-fullpage-back-btn").click()
        time.sleep(0.5)
        assert "active" not in (about_modal.get_attribute("class") or ""), "aboutUsModal did not close!"
        print("✔ TEST 2 PASSED: About Us full-page view opened and closed cleanly!")

        # -------------------------------------------------------------
        # TEST 3: QUICK LINKS -> CONTACT US (FULL-PAGE VIEW)
        # -------------------------------------------------------------
        print("\n--- TEST 3: Verifying Quick Links -> Contact Us full-page view ---")
        page.evaluate("openContactModal()")
        time.sleep(0.5)

        contact_modal = page.locator("#contactModal")
        assert "active" in (contact_modal.get_attribute("class") or ""), "contactModal does not have 'active' class!"
        assert "full-page-modal" in (contact_modal.get_attribute("class") or ""), "contactModal does not have 'full-page-modal' class!"

        box = contact_modal.bounding_box()
        print(f"Contact Us Modal dimensions: width={box['width']}, height={box['height']}")
        assert box["width"] >= 1390, f"Expected full-width (>=1390), got {box['width']}"
        assert box["height"] >= 890, f"Expected full-height (>=890), got {box['height']}"

        page.screenshot(path="website/screenshots/verified_fullpage_contact_us.png")
        print("✔ Saved website/screenshots/verified_fullpage_contact_us.png")

        # Test close
        page.locator("#contactModal .spr-fullpage-close-btn").click()
        time.sleep(0.5)
        assert "active" not in (contact_modal.get_attribute("class") or ""), "contactModal did not close!"
        print("✔ TEST 3 PASSED: Contact Us full-page view opened and closed cleanly!")

        # -------------------------------------------------------------
        # TEST 4: OUR POLICIES (FULL-PAGE VIEW)
        # -------------------------------------------------------------
        print("\n--- TEST 4: Verifying Our Policies full-page view ---")
        page.evaluate("openPolicyModal('terms')")
        time.sleep(0.5)

        policy_modal = page.locator("#policyModal")
        assert "active" in (policy_modal.get_attribute("class") or ""), "policyModal does not have 'active' class!"
        assert "full-page-modal" in (policy_modal.get_attribute("class") or ""), "policyModal does not have 'full-page-modal' class!"

        box = policy_modal.bounding_box()
        print(f"Policy Modal dimensions: width={box['width']}, height={box['height']}")
        assert box["width"] >= 1390, f"Expected full-width (>=1390), got {box['width']}"
        assert box["height"] >= 890, f"Expected full-height (>=890), got {box['height']}"

        # Check Terms content rendered
        policy_text = page.locator("#policyContentBox").inner_text()
        assert "TERMS & CONDITIONS" in policy_text, "Terms & Conditions content missing in policyContentBox!"

        page.screenshot(path="website/screenshots/verified_fullpage_our_policies.png")
        print("✔ Saved website/screenshots/verified_fullpage_our_policies.png")

        # Test switching tab to Shipping Policy
        page.locator("#polTabShipping").click()
        time.sleep(0.3)
        shipping_text = page.locator("#policyContentBox").inner_text()
        assert "SHIPPING" in shipping_text, "Shipping Policy content missing after tab click!"

        # Test close
        page.locator("#policyModal .spr-fullpage-back-btn").click()
        time.sleep(0.5)
        assert "active" not in (policy_modal.get_attribute("class") or ""), "policyModal did not close!"
        print("✔ TEST 4 PASSED: Our Policies full-page view opened, switched tabs, and closed cleanly!")

        # -------------------------------------------------------------
        # TEST 5: ALL PRODUCTS -> PRODUCT DETAIL FULL-PAGE VIEW
        # -------------------------------------------------------------
        print("\n--- TEST 5: Verifying All Products -> Product Detail full-page view ---")
        # Click on 5-in-1 combo card (product id 6)
        page.evaluate("openProductQuickview(6)")
        time.sleep(0.5)

        prod_modal = page.locator("#productModal")
        assert "active" in (prod_modal.get_attribute("class") or ""), "productModal does not have 'active' class!"
        assert "full-page-modal" in (prod_modal.get_attribute("class") or ""), "productModal does not have 'full-page-modal' class!"

        box = prod_modal.bounding_box()
        print(f"Product Detail Modal dimensions: width={box['width']}, height={box['height']}")
        assert box["width"] >= 1390, f"Expected full-width (>=1390), got {box['width']}"
        assert box["height"] >= 890, f"Expected full-height (>=890), got {box['height']}"

        # Verify full page content
        prod_title = page.locator("#fullpageProductHeaderTitle").inner_text()
        assert "Complete Health Pack" in prod_title or "Combo" in prod_title, f"Unexpected title: {prod_title}"
        assert page.locator(".spr-product-big-image-box img").count() > 0, "Big product image missing!"
        assert page.locator(".spr-cta-add-cart").count() > 0, "Add to cart button missing!"
        assert page.locator(".spr-cta-buy-now").count() > 0, "Buy now button missing!"

        page.screenshot(path="website/screenshots/verified_fullpage_all_products_detail.png")
        print("✔ Saved website/screenshots/verified_fullpage_all_products_detail.png")

        # Test close
        page.locator("#productModal .spr-fullpage-back-btn").click()
        time.sleep(0.5)
        assert "active" not in (prod_modal.get_attribute("class") or ""), "productModal did not close!"
        print("✔ TEST 5 PASSED: Product Detail full-page view opened with rich showcase and closed cleanly!")

        # Check console errors
        print(f"\nPage & Console Errors: {errors}")
        assert len(errors) == 0, f"Found unexpected errors: {errors}"

        print("\n🎉 ALL FULL-PAGE & SHOP SCROLL VERIFICATIONS PASSED WITH 0 ERRORS!")
        browser.close()

if __name__ == "__main__":
    run()
