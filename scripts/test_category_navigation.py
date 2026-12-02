# -*- coding: utf-8 -*-
"""
Exhaustive Test Suite for S.P.R. SIRI DHANYA Category Navigation (Mobile & Desktop)
"""
import time
from playwright.sync_api import sync_playwright

BASE_URL = "http://localhost:8000"

def get_visible_titles(page):
    return page.evaluate("() => Array.from(document.querySelectorAll('#productGrid .prod-title')).map(e => e.innerText.trim())")

def run():
    errors = []
    with sync_playwright() as p:
        browser = p.chromium.launch()

        # =====================================================================
        # 1. ANDROID MOBILE (390 x 844) — EVERY CATEGORY TAP & BACK NAVIGATION
        # =====================================================================
        print("\n=== 1. ANDROID MOBILE (390x844) CATEGORY NAVIGATION TESTS ===")
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        page = ctx.new_page()
        page.on("pageerror", lambda e: errors.append(f"[Mobile PageError] {e}"))
        page.on("console", lambda m: errors.append(f"[Mobile ConsoleError] {m.text}") if m.type == "error" else None)

        page.goto(BASE_URL, wait_until="domcontentloaded")
        page.wait_for_timeout(800)

        header_h = page.evaluate("() => document.querySelector('.fk-header').getBoundingClientRect().height")
        print(f"  Sticky header height on mobile: {header_h:.1f}px")

        # Test 1A: Tap 'Instant Dosa Mixes'
        page.locator('.category-item[data-cat="dosa-mix"]').tap()
        page.wait_for_timeout(650)
        titles = get_visible_titles(page)
        assert len(titles) == 4 and all("Dosa Mix" in t for t in titles), f"Instant Dosa Mixes wrong products: {titles}"
        assert page.locator("#acbTitle").inner_text().strip() == "Instant Dosa Mixes"
        assert page.locator("#acbResetBtn").is_visible(), "View All Products reset button not visible!"
        banner_top = page.locator("#activeCategoryBanner").bounding_box()["y"]
        print(f"  ✔ Instant Dosa Mixes -> {len(titles)} products, bannerTop={banner_top:.1f}px (header={header_h:.1f}px)")
        assert banner_top >= header_h - 5, f"Category banner obscured behind sticky header! top={banner_top}, header={header_h}"
        page.screenshot(path="website/screenshots/verified_mobile_category_dosa_mixes.png")

        # Test 1B: Scroll back up & tap 'Multi Grain Atta'
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(200)
        page.locator('.category-item[data-cat="atta"]').tap()
        page.wait_for_timeout(650)
        titles = get_visible_titles(page)
        assert len(titles) == 1 and "Multi Grain Atta" in titles[0], f"Multi Grain Atta wrong products: {titles}"
        assert page.locator("#acbTitle").inner_text().strip() == "Multi Grain Atta"
        print(f"  ✔ Multi Grain Atta -> {titles}")

        # Test 1C: Scroll back up & tap 'Value Combos'
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(200)
        page.locator('.category-item[data-cat="combos"]').tap()
        page.wait_for_timeout(650)
        titles = get_visible_titles(page)
        assert len(titles) == 1 and "Combo" in titles[0], f"Value Combos wrong products: {titles}"
        assert page.locator("#acbTitle").inner_text().strip() == "Value Combos"
        print(f"  ✔ Value Combos -> {titles}")

        # Test 1D: Browser Back navigation (Value Combos -> Multi Grain Atta -> Instant Dosa Mixes -> All Products)
        page.go_back()
        page.wait_for_timeout(500)
        assert page.locator("#acbTitle").inner_text().strip() == "Multi Grain Atta", "Browser Back did not return to Multi Grain Atta!"
        page.go_back()
        page.wait_for_timeout(500)
        assert page.locator("#acbTitle").inner_text().strip() == "Instant Dosa Mixes", "Browser Back did not return to Instant Dosa Mixes!"
        page.go_back()
        page.wait_for_timeout(500)
        assert page.locator("#acbTitle").inner_text().strip() == "All Products", "Browser Back did not return to All Products!"
        assert len(get_visible_titles(page)) == 7
        print("  ✔ Browser Back navigation cleanly walked Value Combos -> Atta -> Dosa Mixes -> All Products (7 items)!")

        # Test 1E: Horizontal scroll in category bar & tap 'Supermarket Wholesale'
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(200)
        b2b = page.locator('.category-item[data-cat="b2b"]')
        b2b.scroll_into_view_if_needed()
        b2b.tap()
        page.wait_for_timeout(650)
        titles = get_visible_titles(page)
        assert len(titles) == 1 and "Wholesale" in titles[0], f"Supermarket Wholesale wrong products: {titles}"
        assert page.locator("#acbTitle").inner_text().strip() == "Supermarket Wholesale"
        print(f"  ✔ Supermarket Wholesale -> {titles}")

        # Test 1F: Tap 'View All Products' button on banner
        page.locator("#acbResetBtn").tap()
        page.wait_for_timeout(500)
        assert len(get_visible_titles(page)) == 7 and page.locator("#acbTitle").inner_text().strip() == "All Products"
        print("  ✔ '← View All Products' reset button restored all 7 products")

        # Test 1G: Tap '15-Min Ready Tech', 'Customer Reviews', 'Why S.P.R.?' in category bar
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(200)
        tech_btn = page.locator('.category-item[data-section="instant-features"]')
        tech_btn.scroll_into_view_if_needed()
        tech_btn.tap()
        page.wait_for_timeout(600)
        tech_top = page.locator("#instant-features").bounding_box()["y"]
        assert tech_top >= header_h - 10, f"15-Min Ready Tech hidden behind header! top={tech_top}"
        print(f"  ✔ 15-Min Ready Tech scrolled cleanly (top={tech_top:.1f}px)")

        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(200)
        rev_btn = page.locator('.category-item[data-section="reviews"]')
        rev_btn.scroll_into_view_if_needed()
        rev_btn.tap()
        page.wait_for_timeout(600)
        rev_top = page.locator("#reviews").bounding_box()["y"]
        assert rev_top >= header_h - 10, f"Customer Reviews hidden behind header! top={rev_top}"
        print(f"  ✔ Customer Reviews scrolled cleanly (top={rev_top:.1f}px)")

        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(200)
        why_btn = page.locator('.category-item.highlight-why-cat')
        why_btn.scroll_into_view_if_needed()
        why_btn.tap()
        page.wait_for_timeout(400)
        assert page.locator("#whySprModal").is_visible(), "Why SPR modal did not open!"
        page.evaluate("closeModal('whySprModal')")
        print("  ✔ Why S.P.R.? category item opened modal cleanly")

        # Test 1H: Bottom nav 'Categories' button -> opens Mobile Filter Sheet -> tap 'Wholesale Carton (1)'
        page.locator("#mbnCategories").tap()
        page.wait_for_timeout(350)
        assert page.locator("#mobileFilterSheet").is_visible(), "Bottom nav Categories did not open Filter Sheet!"
        page.locator('.sheet-cat-chip[data-cat="b2b"]').tap()
        page.wait_for_timeout(600)
        assert not page.locator("#mobileFilterSheet").is_visible(), "Sheet did not close after tapping category chip!"
        titles = get_visible_titles(page)
        assert len(titles) == 1 and "Wholesale" in titles[0], f"Mobile filter chip b2b failed: {titles}"
        print("  ✔ Bottom Nav Categories -> Mobile Sheet -> 1-tap 'Wholesale Carton' worked cleanly!")

        # Test 1I: Stale search query cleared when tapping a category
        page.fill("#mobileSearchInput", "Atta")
        page.wait_for_timeout(250)
        page.evaluate("window.scrollTo(0, 0)")
        page.locator('.category-item[data-cat="dosa-mix"]').scroll_into_view_if_needed()
        page.locator('.category-item[data-cat="dosa-mix"]').tap()
        page.wait_for_timeout(500)
        assert len(get_visible_titles(page)) == 4, "Stale search was NOT cleared when switching category!"
        print("  ✔ Stale search automatically cleared when tapping category -> all 4 Dosa Mixes shown")

        # Test 1J: Add to Cart & Buy Now still work inside filtered category
        page.locator(".product-card .btn-add-cart").first.tap()
        page.wait_for_timeout(250)
        assert page.locator("#cartBadge").inner_text().strip() == "1"
        page.locator(".product-card .btn-buy-now").first.tap()
        page.wait_for_timeout(350)
        assert page.locator("#checkoutModal").is_visible()
        page.evaluate("closeModal('checkoutModal')")
        print("  ✔ Add to Cart & Buy Now verified inside filtered category")
        ctx.close()

        # =====================================================================
        # 2. IPHONE VIEWPORT (375 x 812)
        # =====================================================================
        print("\n=== 2. IPHONE MOBILE (375x812) CATEGORY VERIFICATION ===")
        ictx = browser.new_context(viewport={"width": 375, "height": 812}, is_mobile=True, has_touch=True)
        ipage = ictx.new_page()
        ipage.on("pageerror", lambda e: errors.append(f"[iPhone PageError] {e}"))
        ipage.goto(BASE_URL, wait_until="domcontentloaded")
        ipage.wait_for_timeout(600)
        for cat, exp_count in [("dosa-mix", 4), ("atta", 1), ("combos", 1), ("b2b", 1), ("all", 7)]:
            ipage.evaluate("window.scrollTo(0, 0)")
            el = ipage.locator(f'.category-item[data-cat="{cat}"]')
            el.scroll_into_view_if_needed()
            el.tap()
            ipage.wait_for_timeout(450)
            cnt = len(get_visible_titles(ipage))
            assert cnt == exp_count, f"[iPhone] {cat} expected {exp_count}, got {cnt}"
        print("  ✔ iPhone (375x812): All 5 product categories tap & filter accurately (4, 1, 1, 1, 7)")
        ictx.close()

        # =====================================================================
        # 3. DESKTOP VIEWPORT (1440 x 900)
        # =====================================================================
        print("\n=== 3. DESKTOP (1440x900) CATEGORY NAVIGATION VERIFICATION ===")
        dctx = browser.new_context(viewport={"width": 1440, "height": 900})
        dpage = dctx.new_page()
        dpage.on("pageerror", lambda e: errors.append(f"[Desktop PageError] {e}"))
        dpage.goto(BASE_URL, wait_until="domcontentloaded")
        dpage.wait_for_timeout(600)

        for cat, exp_count in [("dosa-mix", 4), ("atta", 1), ("combos", 1), ("b2b", 1), ("all", 7)]:
            dpage.evaluate("window.scrollTo(0, 0)")
            dpage.wait_for_timeout(150)
            dpage.locator(f'.category-item[data-cat="{cat}"]').click()
            dpage.wait_for_timeout(600)
            cnt = len(get_visible_titles(dpage))
            sy = dpage.evaluate("window.scrollY")
            assert cnt == exp_count, f"[Desktop] {cat} expected {exp_count}, got {cnt}"
            assert sy > 200, f"[Desktop] Clicking {cat} did NOT scroll down to products! scrollY={sy}"
        print("  ✔ Desktop (1440x900): All 5 categories click, filter accurately & scroll cleanly to product section!")
        dctx.close()

        print(f"\nTotal Errors: {len(errors)}")
        assert len(errors) == 0, f"Errors found: {errors}"
        print("🎉 ALL MOBILE (ANDROID + IPHONE) & DESKTOP CATEGORY NAVIGATION TESTS PASSED WITH 0 ERRORS!")
        browser.close()

if __name__ == "__main__":
    run()
