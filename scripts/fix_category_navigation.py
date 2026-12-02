# -*- coding: utf-8 -*-
"""
Surgical Bug Fix for S.P.R. SIRI DHANYA Mobile & Desktop Category Navigation.
Preserves 100% of existing visual design, features, products, and configs.
Fixes:
1. Accurate sticky-header scroll offset on BOTH mobile and desktop when clicking any category or section link.
2. Category slug normalization ('dosa' -> 'dosa-mix', 'wholesale' -> 'b2b', 'combo' -> 'combos') across category bar, AI chat, and mobile filter sheet.
3. Active Category Header Banner showing selected category name, count, and 'View All Products' button.
4. Browser Back button support (history.pushState / popstate) for category navigation.
5. Reliable 1-tap mobile touch handling (touch-action: manipulation, role='button', keyboard support).
6. Clears stale search query when explicitly selecting a category so genuine products always appear.
7. Fixes scrollToSection() sticky-header offset & mobileNavCategories() quick access.
"""
import re

# ==============================================================================
# 1. UPDATE website/index.html (Minimal surgical edits, zero visual redesign)
# ==============================================================================
with open('website/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# 1a. Bump cache-busting query string
html = re.sub(r'href="styles\.css(?:\?v=[^"]*)?"', 'href="styles.css?v=20261201_catfix_v1"', html)
html = re.sub(r'src="app\.js(?:\?v=[^"]*)?"', 'src="app.js?v=20261201_catfix_v1"', html)

# 1b. Add accessible role="button" tabindex="0" and keyboard support to .fk-category-bar items
old_cat_nav_start = html.find('<nav class="fk-category-bar">')
old_cat_nav_end = html.find('</nav>', old_cat_nav_start) + len('</nav>')
if old_cat_nav_start != -1 and old_cat_nav_end > old_cat_nav_start:
    new_cat_nav = '''<nav class="fk-category-bar" aria-label="Product Categories">
    <div class="container category-bar-inner">
      <div class="category-item active" role="button" tabindex="0" data-cat="all" onclick="filterByCategory('all')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();filterByCategory('all');}">
        <div class="cat-icon">🌾</div>
        <span>All Products</span>
      </div>
      <div class="category-item" role="button" tabindex="0" data-cat="dosa-mix" onclick="filterByCategory('dosa-mix')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();filterByCategory('dosa-mix');}">
        <div class="cat-icon">🥞</div>
        <span>Instant Dosa Mixes</span>
      </div>
      <div class="category-item" role="button" tabindex="0" data-cat="atta" onclick="filterByCategory('atta')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();filterByCategory('atta');}">
        <div class="cat-icon">🥖</div>
        <span>Multi Grain Atta</span>
      </div>
      <div class="category-item" role="button" tabindex="0" data-cat="combos" onclick="filterByCategory('combos')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();filterByCategory('combos');}">
        <div class="cat-icon">🎁</div>
        <span>Value Combos</span>
      </div>
      <div class="category-item" role="button" tabindex="0" data-cat="b2b" onclick="filterByCategory('b2b')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();filterByCategory('b2b');}">
        <div class="cat-icon">🏬</div>
        <span>Supermarket Wholesale</span>
      </div>
      <div class="category-item" role="button" tabindex="0" data-section="instant-features" onclick="scrollToSection('instant-features')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();scrollToSection('instant-features');}">
        <div class="cat-icon">⚡</div>
        <span>15-Min Ready Tech</span>
      </div>
      <div class="category-item" role="button" tabindex="0" data-section="reviews" onclick="scrollToSection('reviews')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();scrollToSection('reviews');}">
        <div class="cat-icon">⭐</div>
        <span>Customer Reviews</span>
      </div>
      <div class="category-item highlight-why-cat" role="button" tabindex="0" onclick="openWhySprModal()" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openWhySprModal();}" title="Why Choose S.P.R. Siri Dhanya?">
        <div class="cat-icon">💡</div>
        <span style="color: #b45309; font-weight: 700;">Why S.P.R.?</span>
      </div>
    </div>
  </nav>'''
    html = html[:old_cat_nav_start] + new_cat_nav + html[old_cat_nav_end:]
    print("Updated .fk-category-bar with accessible button roles & keyboard handlers!")

# 1c. Add compact Active Category Header Banner right above #productGrid (inside .products-section)
if 'id="activeCategoryBanner"' not in html:
    target_grid_marker = '<div class="product-grid" id="productGrid">'
    cat_banner_html = '''<!-- Active Category Header Strip -->
        <div class="active-category-banner" id="activeCategoryBanner" aria-live="polite">
          <div class="acb-left">
            <span class="acb-icon" id="acbIcon">🌾</span>
            <div>
              <h3 class="acb-title" id="acbTitle">All Products</h3>
              <span class="acb-count" id="acbCount">Showing all 7 products</span>
            </div>
          </div>
          <button type="button" class="acb-reset-btn" id="acbResetBtn" onclick="filterByCategory('all')" style="display: none;">
            ← View All Products
          </button>
        </div>

        '''
    assert target_grid_marker in html, "productGrid marker not found!"
    html = html.replace(target_grid_marker, cat_banner_html + target_grid_marker, 1)
    print("Inserted #activeCategoryBanner above #productGrid!")

# 1d. Fix Wholesale chip slug mismatch in mobileFilterSheet ('wholesale' -> 'b2b')
old_ws_chip = '<button class="sheet-cat-chip" data-cat="wholesale" onclick="selectMobileCat(\'wholesale\', this)">Wholesale Carton (1)</button>'
new_ws_chip = '<button class="sheet-cat-chip" data-cat="b2b" onclick="selectMobileCat(\'b2b\', this)">Wholesale Carton (1)</button>'
if old_ws_chip in html:
    html = html.replace(old_ws_chip, new_ws_chip, 1)
    print("Fixed mobileFilterSheet Wholesale category slug ('wholesale' -> 'b2b')!")

with open('website/index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print("Saved website/index.html!")


# ==============================================================================
# 2. UPDATE website/styles.css (Minimal CSS for touch reliability & banner)
# ==============================================================================
with open('website/styles.css', 'r', encoding='utf-8') as f:
    css = f.read()

cat_css_marker = "/* ==========================================================================\n   CATEGORY NAVIGATION BUG FIX (TOUCH RELIABILITY, SCROLL MARGIN, ACTIVE BANNER)"
if cat_css_marker in css:
    css = css[:css.find(cat_css_marker)]

cat_fix_css = """
/* ==========================================================================
   CATEGORY NAVIGATION BUG FIX (TOUCH RELIABILITY, SCROLL MARGIN, ACTIVE BANNER)
   ========================================================================== */
.fk-category-bar {
  position: relative;
  z-index: 20;
}
.fk-category-bar .category-item {
  cursor: pointer !important;
  touch-action: manipulation !important;
  user-select: none !important;
  -webkit-user-select: none !important;
  -webkit-tap-highlight-color: rgba(16, 59, 43, 0.12) !important;
  position: relative !important;
  z-index: 2 !important;
}
.fk-category-bar .category-item:active {
  transform: scale(0.96);
}
#productCatalog,
#instant-features,
#reviews {
  scroll-margin-top: 118px;
}

.active-category-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-left: 4px solid #103B2B;
  border-radius: 10px;
  padding: 10px 14px;
  margin: 0 0 10px 0;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);
}
.acb-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.acb-icon {
  font-size: 22px;
  line-height: 1;
  flex-shrink: 0;
}
.acb-title {
  margin: 0;
  font-size: 15px;
  font-weight: 800;
  color: #103B2B;
  line-height: 1.2;
}
.acb-count {
  font-size: 11.5px;
  color: #64748b;
  font-weight: 600;
}
.acb-reset-btn {
  background: #f0fdf4;
  border: 1px solid #86efac;
  color: #103B2B;
  font-size: 12px;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 18px;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background 0.15s, color 0.15s;
}
.acb-reset-btn:hover {
  background: #103B2B;
  color: #ffffff;
  border-color: #103B2B;
}

@media (max-width: 768px) {
  .active-category-banner {
    padding: 9px 10px;
    margin: 4px 0 8px 0;
  }
  .acb-title {
    font-size: 14px;
  }
  .acb-reset-btn {
    font-size: 11px;
    padding: 5px 10px;
  }
}
"""

css = css + "\n" + cat_fix_css
with open('website/styles.css', 'w', encoding='utf-8') as f:
    f.write(css)
print("Updated website/styles.css with category navigation touch & banner styles!")


# ==============================================================================
# 3. UPDATE website/app.js (Fix category routing, slug mapping, scroll offset)
# ==============================================================================
with open('website/app.js', 'r', encoding='utf-8') as f:
    js = f.read()

# 3a. Fix 'dosa' typo in RAG action buttons -> 'dosa-mix'
js = js.replace("filterByCategory('dosa')", "filterByCategory('dosa-mix')")

# 3b. Replace filterByCategory() with complete, normalized, history-aware, offset-scrolling version
fb_start = js.find('function filterByCategory(cat) {')
fb_end = js.find('function handleSearch() {', fb_start)
assert fb_start != -1 and fb_end != -1, "filterByCategory bounds not found!"

new_filter_by_category = '''const SPR_CATEGORY_META = {
  "all": { title: "All Products", icon: "🌾" },
  "dosa-mix": { title: "Instant Dosa Mixes", icon: "🥞" },
  "atta": { title: "Multi Grain Atta", icon: "🥖" },
  "combos": { title: "Value Combos", icon: "🎁" },
  "b2b": { title: "Supermarket Wholesale", icon: "🏬" }
};

function normalizeCategorySlug(cat) {
  const c = String(cat || "all").toLowerCase().trim();
  if (c === "all" || c === "all products") return "all";
  if (c === "dosa" || c === "dosa-mix" || c === "dosa-mixes" || c.includes("dosa")) return "dosa-mix";
  if (c === "atta" || c === "multi-grain-atta" || c.includes("atta")) return "atta";
  if (c === "combo" || c === "combos" || c.includes("combo")) return "combos";
  if (c === "b2b" || c === "wholesale" || c.includes("wholesale") || c.includes("supermarket")) return "b2b";
  return "all";
}

function updateActiveCategoryBanner(slug, count) {
  const meta = SPR_CATEGORY_META[slug] || SPR_CATEGORY_META["all"];
  const iconEl = document.getElementById("acbIcon");
  const titleEl = document.getElementById("acbTitle");
  const countEl = document.getElementById("acbCount");
  const resetBtn = document.getElementById("acbResetBtn");

  if (iconEl) iconEl.textContent = meta.icon;
  if (titleEl) titleEl.textContent = meta.title;
  if (countEl) {
    const label = count === 1 ? "1 product" : `${count} products`;
    countEl.textContent = slug === "all" ? `Showing all ${label}` : `Showing ${label} in ${meta.title}`;
  }
  if (resetBtn) {
    resetBtn.style.display = slug === "all" ? "none" : "inline-flex";
  }
}

function scrollWithHeaderOffset(element) {
  if (!element) return;
  const header = document.querySelector(".fk-header");
  const headerHeight = header ? header.getBoundingClientRect().height : 104;
  const targetY = element.getBoundingClientRect().top + window.pageYOffset - headerHeight - 10;
  window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
}

function filterByCategory(cat, options = {}) {
  const slug = normalizeCategorySlug(cat);
  const prevCat = state.currentCategory;
  state.currentCategory = slug;

  // Close any open full-page overlays/drawers so user immediately sees products
  if (!options.keepModals && typeof sprCloseAllFullPages === "function") {
    sprCloseAllFullPages();
  }
  if (typeof closeMobileFilterDrawer === "function") closeMobileFilterDrawer();
  if (typeof closeMobileNavDrawer === "function") closeMobileNavDrawer();

  // Clear stale search text when explicitly switching category so products are never hidden
  if (!options.keepSearch && state.searchQuery && state.searchQuery.trim() !== "") {
    state.searchQuery = "";
    const dInput = document.getElementById("searchInput");
    const mInput = document.getElementById("mobileSearchInput");
    const cBtn = document.getElementById("mobileSearchClearBtn");
    if (dInput) dInput.value = "";
    if (mInput) mInput.value = "";
    if (cBtn) cBtn.style.display = "none";
  }

  // Update category bar active state & center active pill horizontally
  document.querySelectorAll(".category-item").forEach(item => {
    item.classList.remove("active");
    item.setAttribute("aria-pressed", "false");
  });

  const items = Array.from(document.querySelectorAll(".category-item"));
  const match = items.find(el => el.getAttribute("data-cat") === slug);
  if (match) {
    match.classList.add("active");
    match.setAttribute("aria-pressed", "true");
    try {
      match.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    } catch (e) {}
  }

  // Sync desktop sidebar radio
  const radios = document.getElementsByName("catFilter");
  radios.forEach(r => {
    r.checked = (r.value === slug);
  });

  // Sync mobile filter bottom sheet category chips
  if (typeof mobileSelectedCategory !== "undefined") {
    mobileSelectedCategory = slug;
  }
  document.querySelectorAll(".sheet-cat-chip").forEach(chip => {
    const chipSlug = normalizeCategorySlug(chip.getAttribute("data-cat"));
    chip.classList.toggle("active", chipSlug === slug);
  });

  // Render filtered products & update active category header banner
  renderProducts();
  const filteredCount = getFilteredProducts().length;
  updateActiveCategoryBanner(slug, filteredCount);

  // Push browser history state so Back button returns to previous category/homepage
  if (!options.skipHistory && prevCat !== slug) {
    try {
      history.pushState({ sprCategory: slug }, "", "#category-" + slug);
    } catch (e) {}
  }

  // Smooth scroll directly to the products section below sticky header (BOTH mobile & desktop!)
  if (!options.skipScroll) {
    setTimeout(() => {
      const target = document.getElementById("activeCategoryBanner")
        || document.getElementById("productCatalog")
        || document.getElementById("productGrid");
      scrollWithHeaderOffset(target);
    }, 40);
  }
}

'''

js = js[:fb_start] + new_filter_by_category + js[fb_end:]
print("Upgraded filterByCategory() with slug normalization, banner update, history state, and sticky-header offset scroll!")

# 3c. Fix scrollToSection() so sticky header never covers section titles + alias productsSection
old_scroll_sec = '''function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}'''
new_scroll_sec = '''function scrollToSection(id) {
  if (typeof sprCloseAllFullPages === "function") sprCloseAllFullPages();
  const targetId = id === "productsSection" ? "productCatalog" : id;
  const el = document.getElementById(targetId);
  if (el) {
    scrollWithHeaderOffset(el);
  }
}'''
if old_scroll_sec in js:
    js = js.replace(old_scroll_sec, new_scroll_sec, 1)
    print("Fixed scrollToSection() with sticky-header offset!")

# 3d. Fix applyMobileFiltersAndClose() checkbox IDs ('price1' -> 'price120', etc.)
js = js.replace('document.getElementById("price1")', 'document.getElementById("price120")')
js = js.replace('document.getElementById("price2")', 'document.getElementById("price140")')
js = js.replace('document.getElementById("price3")', 'document.getElementById("priceAbove")')

# 3e. Upgrade popstate listener to handle browser Back for category navigation too!
old_popstate = '''window.addEventListener("popstate", function(event) {
  const targetView = event.state && event.state.sprView;
  sprCloseAllFullPages();
  if (targetView === "voice-ai") toggleVoiceAgent(true, true);
  else if (targetView === "ai-assistant") toggleAiChat(true, true);
  else if (targetView === "direct-call") openContactChooser("call", true);
  else if (targetView === "whatsapp") openContactChooser("whatsapp", true);
  else if (targetView === "cart") openCartDrawer(true);
  else if (targetView === "about") openAboutModal(true);
  else if (targetView === "policies") openPolicyModal("terms", true);
});'''

new_popstate = '''window.addEventListener("popstate", function(event) {
  const targetView = event.state && event.state.sprView;
  const targetCat = event.state && event.state.sprCategory;
  sprCloseAllFullPages();
  if (targetView === "voice-ai") toggleVoiceAgent(true, true);
  else if (targetView === "ai-assistant") toggleAiChat(true, true);
  else if (targetView === "direct-call") openContactChooser("call", true);
  else if (targetView === "whatsapp") openContactChooser("whatsapp", true);
  else if (targetView === "cart") openCartDrawer(true);
  else if (targetView === "about") openAboutModal(true);
  else if (targetView === "policies") openPolicyModal("terms", true);
  else if (targetCat) {
    filterByCategory(targetCat, { skipHistory: true });
  } else if (state.currentCategory && state.currentCategory !== "all") {
    filterByCategory("all", { skipHistory: true, skipScroll: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

// Support direct category hash links on initial load (e.g., #category-dosa-mix)
window.addEventListener("DOMContentLoaded", function() {
  const h = window.location.hash || "";
  if (h.startsWith("#category-")) {
    const slug = h.replace("#category-", "");
    setTimeout(() => filterByCategory(slug, { skipHistory: true }), 180);
  } else {
    setTimeout(() => {
      if (typeof updateActiveCategoryBanner === "function" && typeof PRODUCTS !== "undefined") {
        updateActiveCategoryBanner(state.currentCategory || "all", getFilteredProducts().length);
      }
    }, 150);
  }
});'''

if old_popstate in js:
    js = js.replace(old_popstate, new_popstate, 1)
    print("Upgraded popstate handler to support browser Back for categories!")

# 3f. Upgrade mobileNavCategories() so tapping 'Categories' in bottom bar opens the Categories & Filters sheet immediately!
old_mob_cats = '''function mobileNavCategories() {
  sprCloseAllFullPages();
  setActiveMobileBottomNav("mbnCategories");
  const catBar = document.querySelector(".fk-category-bar");
  if (catBar) {
    catBar.scrollIntoView({ behavior: "smooth", block: "center" });
  } else if (typeof openMobileFilterDrawer === "function") {
    openMobileFilterDrawer();
  }
}'''
new_mob_cats = '''function mobileNavCategories() {
  sprCloseAllFullPages();
  setActiveMobileBottomNav("mbnCategories");
  if (typeof openMobileFilterDrawer === "function") {
    openMobileFilterDrawer();
  } else {
    const catBar = document.querySelector(".fk-category-bar");
    if (catBar) scrollWithHeaderOffset(catBar);
  }
}'''
if old_mob_cats in js:
    js = js.replace(old_mob_cats, new_mob_cats, 1)
    print("Updated mobileNavCategories() to open Categories & Filters sheet cleanly!")

# 3g. Make selectMobileCat() immediately filter & close if user taps a category chip OR keep Apply button working cleanly
old_sel_mob = '''function selectMobileCat(cat, btn) {
  mobileSelectedCategory = cat;
  document.querySelectorAll(".sheet-cat-chip").forEach(c => c.classList.remove("active"));
  if (btn) btn.classList.add("active");
}'''
new_sel_mob = '''function selectMobileCat(cat, btn) {
  const slug = normalizeCategorySlug(cat);
  mobileSelectedCategory = slug;
  document.querySelectorAll(".sheet-cat-chip").forEach(c => c.classList.remove("active"));
  if (btn) btn.classList.add("active");
  if (typeof updateMobileFilters === "function") updateMobileFilters();
  filterByCategory(slug);
}'''
if old_sel_mob in js:
    js = js.replace(old_sel_mob, new_sel_mob, 1)
    print("Updated selectMobileCat() for immediate 1-tap category navigation!")

with open('website/app.js', 'w', encoding='utf-8') as f:
    f.write(js)
print("Saved website/app.js!")
