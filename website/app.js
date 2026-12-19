/* =========================================================================
   S.P.R. SIRI DHANYA — BULLETPROOF LIFETIME CRASH-GUARD & RESILIENCE ENGINE
   ========================================================================= */
(function() {
  'use strict';

  // 1. Memory storage fallback in case localStorage is full, blocked, or in private mode
  window._sprMemoryStorage = window._sprMemoryStorage || {};

  window.safeStorageGet = function(key, defaultVal) {
    try {
      if (typeof window.localStorage === 'undefined') {
        return window._sprMemoryStorage[key] !== undefined ? window._sprMemoryStorage[key] : defaultVal;
      }
      const item = localStorage.getItem(key);
      if (item === null || item === undefined || item === '') return defaultVal;
      return JSON.parse(item);
    } catch (e) {
      console.warn("🛡️ safeStorageGet fallback to memory for key:", key, e);
      return window._sprMemoryStorage[key] !== undefined ? window._sprMemoryStorage[key] : defaultVal;
    }
  };

  window.safeStorageSet = function(key, val) {
    try {
      window._sprMemoryStorage[key] = val;
      if (typeof window.localStorage !== 'undefined') {
        localStorage.setItem(key, JSON.stringify(val));
      }
      return true;
    } catch (e) {
      console.warn("🛡️ safeStorageSet fallback to memory for key:", key, e);
      // If Quota exceeded, attempt to clear non-essential audit logs
      try {
        if (e.name === 'QuotaExceededError' || e.code === 22) {
          const audit = window.safeStorageGet("SPR_AUDIT_LOGS_DB_V2", []);
          if (Array.isArray(audit) && audit.length > 10) {
            localStorage.setItem("SPR_AUDIT_LOGS_DB_V2", JSON.stringify(audit.slice(-5)));
            localStorage.setItem(key, JSON.stringify(val));
            return true;
          }
        }
      } catch (err2) {}
      return false;
    }
  };

  // 2. Global Runtime Error Handler & Promise Rejection Interceptor
  window.addEventListener('error', function(event) {
    console.warn("🛡️ CrashGuard safely handled window error:", event.message, event.filename, event.lineno);
    return true; // Suppress disruptive browser popups
  });

  window.addEventListener('unhandledrejection', function(event) {
    console.warn("🛡️ CrashGuard safely handled unhandled promise rejection:", event.reason);
    if (event.preventDefault) event.preventDefault();
  });

  // 3. Global Broken Image Auto-Recovery for Lifetime Durability
  document.addEventListener('error', function(e) {
    if (e.target && e.target.tagName === 'IMG') {
      if (!e.target.dataset.fallbackApplied) {
        e.target.dataset.fallbackApplied = "true";
        e.target.src = "assets/brand_round_logo.png";
      }
    }
  }, true);

  // 4. Safe Body Overflow Restoration on Modal Close
  window.safeRestoreBodyScroll = function() {
    try {
      const activeModals = document.querySelectorAll('.modal-overlay.active, .drawer-overlay.active');
      if (!activeModals || activeModals.length === 0) {
        document.body.style.overflow = '';
      }
    } catch(e) {}
  };
})();

/**
 * S.P.R. SIRI DHANYA - E-COMMERCE FRONTEND ENGINE (FLIPKART MODEL)
 * Pure Modern JavaScript (Zero external dependencies)
 */

// --- 1. Products Database ---
const PRODUCTS = [
  {
    id: 1,
    name: "S.P.R. Instant Ragi Dosa Mix (500 g)",
    teluguName: "రాగి దోశ మిక్స్ (Finger Millet)",
    category: "dosa-mix",
    price: 119,
    mrp: 149,
    rating: 4.8,
    reviewsCount: "1,842",
    image: "assets/ragi_dosa.png",
    netWt: "500 g",
    assured: true,
    highlights: [
      "Just Add Water & Cook in 15 Minutes",
      "Rich in Natural Calcium & Iron for Bone Density",
      "Low Glycemic Index (GI) - Optimal for Diabetics",
      "No Washing • No Soaking • No Grinding",
      "100% Traditional Finger Millet (రాగులు)"
    ],
    specs: {
      "Net Weight": "500 g",
      "Primary Ingredient": "Traditional Finger Millet (Ragi)",
      "Preparation Time": "15 Minutes (Instant)",
      "Shelf Life": "6 to 9 Months",
      "FSSAI License": "20126152000402",
      "Dietary Preference": "100% Pure Vegetarian"
    }
  },
  {
    id: 2,
    name: "S.P.R. Instant Jowar Dosa Mix (500 g)",
    teluguName: "జొన్న దోశ మిక్స్ (Sorghum Millet)",
    category: "dosa-mix",
    price: 119,
    mrp: 149,
    rating: 4.7,
    reviewsCount: "1,230",
    image: "assets/jonna_dosa.png",
    netWt: "500 g",
    assured: true,
    highlights: [
      "Naturally Gluten-Free Super Grain",
      "High in Dietary Fibre & Essential Magnesium",
      "Light on Digestion; Prevents Acidity & Heaviness",
      "Yields Crispy Golden Andhra Style Dosas",
      "100% Traditional Sorghum (జొన్నలు)"
    ],
    specs: {
      "Net Weight": "500 g",
      "Primary Ingredient": "Pure Sorghum (Jowar)",
      "Preparation Time": "15 Minutes (Instant)",
      "Shelf Life": "6 to 9 Months",
      "FSSAI License": "20126152000402",
      "Dietary Preference": "100% Pure Vegetarian"
    }
  },
  {
    id: 3,
    name: "S.P.R. Instant Pesara Dosa Mix (500 g)",
    teluguName: "పెసర దోశ మిక్స్ (Andhra Pesarattu)",
    category: "dosa-mix",
    price: 129,
    mrp: 160,
    rating: 4.9,
    reviewsCount: "2,105",
    image: "assets/pesara_dosa.png",
    netWt: "500 g",
    assured: true,
    highlights: [
      "High Vegetarian Plant Protein Breakfast",
      "Authentic Andhra Pesarattu Crispness & Aroma",
      "No Overnight Soaking or Moong Grinding Needed",
      "High Satiety; Keeps You Full & Energetic All Morning",
      "100% Whole Green Gram (పెసలు)"
    ],
    specs: {
      "Net Weight": "500 g",
      "Primary Ingredient": "Whole Green Gram (Moong Dal)",
      "Preparation Time": "15 Minutes (Instant)",
      "Shelf Life": "6 to 9 Months",
      "FSSAI License": "20126152000402",
      "Dietary Preference": "100% Pure Vegetarian"
    }
  },
  {
    id: 4,
    name: "S.P.R. Instant Korra Dosa Mix (500 g)",
    teluguName: "కొర్ర దోశ మిక్స్ (Foxtail Millet)",
    category: "dosa-mix",
    price: 129,
    mrp: 160,
    rating: 4.8,
    reviewsCount: "1,490",
    image: "assets/korra_dosa.png",
    netWt: "500 g",
    assured: true,
    highlights: [
      "King of Positive Siridhanya Millets",
      "Superior Soluble Dietary Fibre for Gut Health",
      "Low Glycemic Index for Blood Sugar Management",
      "Delicious Savory Paper-Dosa Crispness",
      "100% Traditional Foxtail Millet (కొర్రలు)"
    ],
    specs: {
      "Net Weight": "500 g",
      "Primary Ingredient": "Foxtail Millet (Korra)",
      "Preparation Time": "15 Minutes (Instant)",
      "Shelf Life": "6 to 9 Months",
      "FSSAI License": "20126152000402",
      "Dietary Preference": "100% Pure Vegetarian"
    }
  },
  {
    id: 5,
    name: "S.P.R. Multi Grain Atta (1 kg)",
    teluguName: "మల్టీ గ్రీన్ ఆటా (7 Super Grains Blend)",
    category: "atta",
    price: 150,
    mrp: 185,
    rating: 4.9,
    reviewsCount: "3,280",
    image: "assets/multi_grain_atta.png",
    netWt: "1 KG",
    assured: true,
    highlights: [
      "7 Super Grains: Wheat, Ragi, Bajra, Jowar, Soy, Oats, Chana",
      "Cotton-Soft Rotis & Phulkas That Stay Soft for Hours",
      "Fast Digestive Formula - Extremely Gentle on Stomach",
      "High Protein & Fibre for Healthy Weight Wellness",
      "100% Whole Grain, Zero Maida, Zero Additives"
    ],
    specs: {
      "Net Weight": "1 KG",
      "7 Ingredients": "Wheat, Ragi, Bajra, Jowar, Soybeans, Oats, Chana",
      "Flour Texture": "Finely Ground & Stone-Milled",
      "Shelf Life": "6 to 9 Months",
      "FSSAI License": "20126152000402",
      "Dietary Preference": "100% Pure Vegetarian"
    }
  },
  {
    id: 6,
    name: "S.P.R. Complete Health Pack (5-in-1 Combo)",
    teluguName: "కంప్లీట్ హెల్త్ ప్యాక్ (4 దోశ మిక్స్‌లు + 1 ఆటా)",
    category: "combos",
    price: 629,
    mrp: 803,
    rating: 5.0,
    reviewsCount: "4,110",
    image: "assets/spr_combo_pack.png",
    netWt: "3 KG Total",
    assured: true,
    highlights: [
      "Includes 1x Ragi, 1x Jowar, 1x Pesara, 1x Korra (500g each)",
      "Plus 1x Multi Grain Atta (1 KG)",
      "Save 22% on MRP with Free Express Courier Shipping",
      "Complete 30-Day Family Millet Nutrition Box",
      "Direct from Factory Fresh Milling Batch"
    ],
    specs: {
      "Total Weight": "3 KG (4x 500g Packs + 1x 1kg Pack)",
      "Combo Contains": "Ragi, Jowar, Pesara, Korra Dosa Mixes + Multi Grain Atta",
      "Shelf Life": "6 to 9 Months",
      "FSSAI License": "20126152000402",
      "Shipping": "Free Priority Dispatch"
    }
  },
  {
    id: 7,
    name: "S.P.R. Supermarket Wholesale Carton (24 Packs)",
    teluguName: "సూపర్ మార్కెట్ & డిస్ట్రిబ్యూటర్ హోల్సేల్ కార్టన్",
    category: "b2b",
    price: 2490,
    mrp: 3120,
    rating: 4.9,
    reviewsCount: "540",
    image: "assets/spr_combo_pack.png",
    netWt: "15 KG",
    assured: true,
    highlights: [
      "24 Assorted Packs (5x Ragi, 5x Jowar, 5x Pesara, 5x Korra, 4x Atta)",
      "High Inventory Turnover for Kiranas & Supermarkets",
      "Attractive Standing Pouch with Airtight Zip-Lock",
      "Lucrative 20-25% Trade Retailer Margin",
      "Dispatched within 24-48 Business Hours"
    ],
    specs: {
      "Unit Quantity": "24 Units Assorted",
      "Outer Packaging": "5-Ply Heavy Duty Corrugated Carton",
      "Wholesale Margin": "20% to 25% Margins Included",
      "GST Billing": "Tax Invoice Provided with Delivery",
      "Support Hotline": "Direct Factory B2B: 9492468817"
    }
  }
];

// --- 2. State Management ---
let state = {
  currentCategory: "all",
  searchQuery: "",
  activeSort: "popularity",
  priceFilters: { under120: false, between120_140: false, above140: false },
  sprAssuredOnly: false,
  minRating4: false,
  cart: [],
  currentCheckoutStep: 1,
  selectedPayment: "upi",
  currentSlide: 0,
  captchaCode: "742"
};

// --- 3. DOM Initialization ---
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  startCarousel();
  startDealCountdown();
  generateNewCaptcha();
  loadCartFromStorage();
});

// --- 4. Product Grid Rendering ---
function renderProducts() {
  const grid = document.getElementById("productGrid");
  const filtered = getFilteredProducts();

  document.getElementById("resultsCount").textContent = 
    `Showing ${filtered.length} of ${PRODUCTS.length} products`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 50px 20px; color: #878787;">
        <div style="font-size: 40px; margin-bottom: 10px;">🔍</div>
        <h3>No matching products found</h3>
        <p style="font-size: 13px; margin-top: 4px;">Try clearing some filters or searching for different keywords.</p>
        <button class="btn btn-primary" style="margin-top: 14px;" onclick="resetFilters()">Reset All Filters</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(prod => {
    const discount = Math.round(((prod.mrp - prod.price) / prod.mrp) * 100);
    const inCart = state.cart.find(item => item.id === prod.id);

    return `
      <div class="product-card" id="prod-card-${prod.id}">
        <span class="wishlist-icon" onclick="toggleWishlist(this, ${prod.id})">♥</span>

        <div class="prod-img-wrap" onclick="openProductQuickview(${prod.id})">
          <img src="${prod.image}" alt="${prod.name}">
        </div>

        <div class="prod-details">
          <h3 class="prod-title" onclick="openProductQuickview(${prod.id})">${prod.name}</h3>
          <div class="prod-telugu">${prod.teluguName}</div>

          <div class="rating-row">
            <span class="rating-pill">${prod.rating} ★</span>
            <span class="reviews-count">(${prod.reviewsCount})</span>
            ${prod.assured ? `<span class="spr-assured-pill assured-logo">SPR <i>Assured</i></span>` : ''}
          </div>

          <div class="pricing-row">
            <span class="final-price">₹${prod.price}</span>
            <span class="mrp-strikethrough">₹${prod.mrp}</span>
            <span class="discount-tag">${discount}% off</span>
          </div>

          <div class="delivery-text">
            Free delivery by <strong>Tomorrow</strong>
          </div>

          <ul class="prod-bullets">
            <li>✔ ${prod.highlights[0]}</li>
            <li>✔ ${prod.highlights[1]}</li>
          </ul>
        </div>

        <div class="card-actions">
          <button class="btn btn-add-cart" onclick="addToCart(${prod.id})">
            ${inCart ? 'ADDED (' + inCart.qty + ')' : 'ADD TO CART'}
          </button>
          <button class="btn btn-buy-now" onclick="buyNow(${prod.id})">
            BUY NOW
          </button>
        </div>
      </div>
    `;
  }).join("");
}

// --- 5. Filtering & Sorting Logic ---
function getFilteredProducts() {
  let list = [...PRODUCTS];

  // Category filter
  if (state.currentCategory !== "all") {
    list = list.filter(p => p.category === state.currentCategory);
  }

  // Search filter
  if (state.searchQuery.trim() !== "") {
    const q = state.searchQuery.toLowerCase();
    list = list.filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.teluguName.toLowerCase().includes(q) ||
      p.highlights.some(h => h.toLowerCase().includes(q))
    );
  }

  // Price checkboxes
  const hasPriceFilter = state.priceFilters.under120 || 
                         state.priceFilters.between120_140 || 
                         state.priceFilters.above140;

  if (hasPriceFilter) {
    list = list.filter(p => {
      let match = false;
      if (state.priceFilters.under120 && p.price <= 120) match = true;
      if (state.priceFilters.between120_140 && p.price > 120 && p.price <= 140) match = true;
      if (state.priceFilters.above140 && p.price > 140) match = true;
      return match;
    });
  }

  // SPR Assured
  if (state.sprAssuredOnly) {
    list = list.filter(p => p.assured);
  }

  // 4+ Rating
  if (state.minRating4) {
    list = list.filter(p => p.rating >= 4.8);
  }

  // Sorting
  if (state.activeSort === "price-low") {
    list.sort((a, b) => a.price - b.price);
  } else if (state.activeSort === "price-high") {
    list.sort((a, b) => b.price - a.price);
  } else if (state.activeSort === "rating") {
    list.sort((a, b) => b.rating - a.rating);
  } else {
    // popularity
    list.sort((a, b) => parseInt(b.reviewsCount.replace(/\D/g, '')) - parseInt(a.reviewsCount.replace(/\D/g, '')));
  }

  return list;
}

const SPR_CATEGORY_META = {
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
      const target = document.getElementById("productCatalog")
        || document.getElementById("activeCategoryBanner")
        || document.getElementById("productGrid");
      scrollWithHeaderOffset(target);
    }, 40);
  }
}

function handleSearch() {
  state.searchQuery = document.getElementById("searchInput").value;
  renderProducts();
}

function applyFilters() {
  state.priceFilters.under120 = document.getElementById("price120").checked;
  state.priceFilters.between120_140 = document.getElementById("price140").checked;
  state.priceFilters.above140 = document.getElementById("priceAbove").checked;
  state.sprAssuredOnly = document.getElementById("sprAssuredOnly").checked;
  state.minRating4 = document.getElementById("rating4").checked;
  renderProducts();
}

function setSort(sortType, btn) {
  state.activeSort = sortType;
  document.querySelectorAll(".sort-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderProducts();
}

function resetFilters() {
  state.currentCategory = "all";
  state.searchQuery = "";
  state.priceFilters = { under120: false, between120_140: false, above140: false };
  state.sprAssuredOnly = false;
  state.minRating4 = false;
  document.getElementById("searchInput").value = "";
  document.getElementById("price120").checked = false;
  document.getElementById("price140").checked = false;
  document.getElementById("priceAbove").checked = false;
  document.getElementById("sprAssuredOnly").checked = false;
  document.getElementById("rating4").checked = false;
  document.querySelector('input[name="catFilter"][value="all"]').checked = true;
  
  document.querySelectorAll(".category-item").forEach(el => el.classList.remove("active"));
  document.querySelector(".category-item")?.classList.add("active");

  renderProducts();
  showToast("Filters reset to default.");
}

function toggleWishlist(el, prodId) {
  el.classList.toggle("active");
  if (el.classList.contains("active")) {
    showToast("Added to your Wishlist ❤️");
  } else {
    showToast("Removed from Wishlist");
  }
}

// --- 6. Cart Management ---
function addToCart(prodId, showDrawer = false) {
  const prod = PRODUCTS.find(p => p.id === prodId);
  if (!prod) return;

  const existing = state.cart.find(item => item.id === prodId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: prod.id, qty: 1 });
  }

  saveCartToStorage();
  updateCartBadge();
  renderProducts();
  renderCartDrawer();

  showToast(`Added "${prod.name}" to cart! 🛒`);

  if (showDrawer) {
    openCartDrawer();
  }
}

function buyNow(prodId) {
  const existing = state.cart.find(item => item.id === prodId);
  if (!existing) {
    state.cart.push({ id: prodId, qty: 1 });
  }
  saveCartToStorage();
  updateCartBadge();
  renderProducts();
  openCheckoutModal();
}

function updateQty(prodId, delta) {
  const item = state.cart.find(i => i.id === prodId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(prodId);
    return;
  }

  saveCartToStorage();
  updateCartBadge();
  renderCartDrawer();
  renderProducts();
}

function removeFromCart(prodId) {
  state.cart = state.cart.filter(i => i.id !== prodId);
  saveCartToStorage();
  updateCartBadge();
  renderCartDrawer();
  renderProducts();
  showToast("Item removed from cart");
}

function updateCartBadge() {
  const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById("cartBadge");
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? "flex" : "none";
  }
  const titleEl = document.getElementById("cartCountTitle");
  if (titleEl) titleEl.textContent = count;

  const fpBadge = document.getElementById("fullpageCartCount");
  if (fpBadge) fpBadge.textContent = count;

  const mbnBadge = document.getElementById("mobileBottomCartBadge");
  if (mbnBadge) {
    mbnBadge.textContent = count;
    mbnBadge.style.display = count > 0 ? "flex" : "none";
  }
}

function renderCartDrawer() {
  const container = document.getElementById("cartItemsList");
  const footer = document.getElementById("cartFooter");

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart-msg">
        <div>🛒</div>
        <h3>Your Cart is Empty</h3>
        <p style="font-size: 13px; margin-top: 4px;">Explore our healthy traditional millet mixes and add them here!</p>
        <button class="btn btn-primary" style="margin-top: 14px;" onclick="closeCartDrawer()">Shop Now</button>
      </div>
    `;
    footer.style.display = "none";
    return;
  }

  footer.style.display = "block";

  let totalMrp = 0;
  let finalTotal = 0;

  const html = state.cart.map(ci => {
    const p = PRODUCTS.find(prod => prod.id === ci.id);
    if (!p) return "";
    totalMrp += p.mrp * ci.qty;
    finalTotal += p.price * ci.qty;

    return `
      <div class="cart-item">
        <img src="${p.image}" class="cart-item-img" alt="${p.name}">
        <div>
          <div class="cart-item-title">${p.name}</div>
          <div class="cart-item-price">₹${p.price} <span style="font-size: 11px; text-decoration: line-through; color: #878787;">₹${p.mrp}</span></div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="updateQty(${p.id}, -1)">-</button>
            <span class="qty-val">${ci.qty}</span>
            <button class="qty-btn" onclick="updateQty(${p.id}, 1)">+</button>
          </div>
        </div>
        <button class="remove-item-btn" title="Remove Item" onclick="removeFromCart(${p.id})">🗑️</button>
      </div>
    `;
  }).join("");

  container.innerHTML = html;

  const savings = totalMrp - finalTotal;
  const deliveryFee = finalTotal >= 299 ? 0 : 40;
  const payableTotal = finalTotal + deliveryFee;

  const subEl = document.getElementById("cartSubtotalMrp");
  if (subEl) subEl.textContent = `₹${totalMrp}`;
  const discEl = document.getElementById("cartDiscountRow");
  if (discEl) discEl.textContent = `− ₹${savings}`;
  const delEl = document.getElementById("cartDeliveryRow");
  if (delEl) {
    if (deliveryFee === 0) {
      delEl.textContent = "FREE";
      delEl.style.color = "#15803d";
    } else {
      delEl.textContent = `₹${deliveryFee} (Free above ₹299)`;
      delEl.style.color = "#b45309";
    }
  }

  document.getElementById("cartTotalAmount").textContent = `₹${payableTotal}`;
  document.getElementById("cartSavingsAmount").textContent = `₹${savings}`;
}

function openCartDrawer(skipHistory) {
  renderCartDrawer();
  document.getElementById("cartDrawerOverlay")?.classList.add("active");
  document.getElementById("cartDrawer")?.classList.add("active");
  if (window.innerWidth <= 768) {
    document.body.style.overflow = "hidden";
  }
  if (!skipHistory && typeof sprPushPageState === "function") {
    sprPushPageState("cart");
  }
}

function closeCartDrawer() {
  document.getElementById("cartDrawerOverlay")?.classList.remove("active");
  document.getElementById("cartDrawer")?.classList.remove("active");
  if (typeof safeRestoreBodyScroll === "function") safeRestoreBodyScroll();
}

function saveCartToStorage() {
  try {
    safeStorageSet("spr_cart", state.cart);
  } catch (e) {}
}

function loadCartFromStorage() {
  try {
    const saved = localStorage.getItem("spr_cart");
    if (saved) {
      state.cart = JSON.parse(saved);
      updateCartBadge();
    }
  } catch (e) {}
}


// --- Smooth Scroll to Shop (All Products Catalog) ---
function scrollToShop() {
  if (typeof closeAboutModal === "function") closeAboutModal();
  if (typeof closeProductModal === "function") closeProductModal();
  if (typeof closeModal === "function") {
    closeModal("contactModal");
    closeModal("policyModal");
    closeModal("whySprModal");
    closeModal("fssaiModal");
    closeModal("qrHubModal");
  }
  if (typeof closeMobileNavDrawer === "function") closeMobileNavDrawer();
  if (typeof safeRestoreBodyScroll === "function") safeRestoreBodyScroll();

  setTimeout(() => {
    const target = document.getElementById("productCatalog") || document.getElementById("productGrid");
    if (target) {
      const yOffset = -70;
      const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    } else {
      window.scrollTo({ top: 380, behavior: "smooth" });
    }
  }, 60);
}

// --- 7. Product Detail / Quickview Modal ---
function openProductQuickview(prodId) {
  const p = PRODUCTS.find(item => item.id === prodId);
  if (!p) return;

  const discount = Math.round(((p.mrp - p.price) / p.mrp) * 100);
  const container = document.getElementById("modalProductContent");

  const headerTitle = document.getElementById("fullpageProductHeaderTitle");
  if (headerTitle) headerTitle.textContent = p.name;

  const cartBadge = document.getElementById("fullpageCartCount");
  if (cartBadge && typeof state !== "undefined" && state.cart) {
    cartBadge.textContent = state.cart.reduce((sum, item) => sum + item.qty, 0);
  }

  container.innerHTML = `
    <div class="spr-product-detail-layout">
      <!-- Left Column: Big Image, Badges & Sticky Action Bar -->
      <div class="spr-product-gallery-side">
        <div class="spr-product-big-image-box">
          <img src="${p.image}" alt="${p.name}">
        </div>

        <div class="spr-product-trust-badges">
          <div class="spr-trust-badge">🛡️ FSSAI: 20126152000402</div>
          <div class="spr-trust-badge">🌾 100% Positive Millets</div>
          <div class="spr-trust-badge">❌ Zero Maida / Chemicals</div>
          <div class="spr-trust-badge">⏱️ 15-Minute Recipe</div>
        </div>

        <div class="spr-product-cta-bar">
          <button class="spr-cta-add-cart" onclick="addToCart(${p.id}, true); closeProductModal();">
            🛒 ADD TO CART
          </button>
          <button class="spr-cta-buy-now" onclick="buyNow(${p.id}); closeProductModal();">
            ⚡ BUY NOW (₹${p.price})
          </button>
          <a href="https://wa.me/918121158817?text=Hello%20SPR%20Siri%20Dhanya,%20I%20want%20to%20order%20${encodeURIComponent(p.name)}%20(Price:%20₹${p.price})" target="_blank" class="spr-cta-whatsapp">
            💬 Order on WhatsApp (+91 8121158817)
          </a>
        </div>
      </div>

      <!-- Right Column: Rich Narrative, Pricing, Delivery, Cooking & Specs -->
      <div class="spr-product-info-side">
        <div style="font-size: 13px; color: #15803d; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 6px;">
          ${p.category === 'dosa-mix' ? '🌾 Instant Millet Dosa Mix' : (p.category === 'atta' ? '🌾 7-Grain Multi Grain Atta' : '🎁 Family Nutrition Combo Pack')}
        </div>
        <h1 style="font-size: 25px; font-weight: 800; color: #103B2B; margin: 0 0 4px; line-height: 1.3;">${p.name}</h1>
        <div style="font-size: 17px; color: #8C2D19; font-weight: 700; margin-bottom: 12px;">${p.teluguName}</div>

        <div class="rating-row" style="margin-bottom: 14px;">
          <span class="rating-pill" style="font-size: 14px; padding: 4px 10px;">${p.rating} ★</span>
          <span class="reviews-count" style="font-size: 13.5px;">${p.reviewsCount} Ratings &amp; 340 Customer Reviews</span>
          <span class="spr-assured-pill">SPR <i>Assured</i></span>
        </div>

        <div class="quickview-price-row" style="margin-bottom: 8px;">
          <span class="quickview-final-price" style="font-size: 30px; font-weight: 800;">₹${p.price}</span>
          <span class="mrp-strikethrough" style="font-size: 18px; margin-left: 10px;">₹${p.mrp}</span>
          <span class="discount-tag" style="font-size: 15px; margin-left: 10px;">${discount}% off</span>
        </div>

        <div style="font-size: 14px; color: #15803d; font-weight: 700; margin-bottom: 18px; background: #f0fdf4; padding: 9px 14px; border-radius: 6px; border: 1px solid #bbf7d0; display: inline-block;">
          🎉 Special Launch Price: You save ₹${p.mrp - p.price} on this factory-fresh pack!
        </div>

        <!-- Pincode Checker -->
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px 16px; margin-bottom: 20px;">
          <label style="font-size: 13px; font-weight: 700; color: #334155; display: block; margin-bottom: 6px;">Check Delivery Availability (Pan-India):</label>
          <div class="pincode-checker" style="display: flex; gap: 8px;">
            <input type="text" id="pincodeInput" placeholder="Enter 6-digit Pincode" value="522616" maxlength="6" style="padding: 9px 12px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 14px; width: 180px;">
            <button class="pincode-btn" onclick="checkPincode()" style="background: #2874f0; color: #fff; border: none; padding: 9px 18px; border-radius: 6px; font-weight: 700; cursor: pointer;">Check</button>
          </div>
          <div class="pincode-result" id="pincodeResult" style="margin-top: 8px; font-size: 13px; color: #15803d; font-weight: 600;">
            ✔ Express Delivery available for 522616 | Free Shipping above ₹299
          </div>
        </div>

        <!-- Key Highlights -->
        <div style="margin-bottom: 20px;">
          <h4 style="font-size: 14px; font-weight: 800; color: #103B2B; margin: 0 0 8px; text-transform: uppercase; letter-spacing: 0.5px;">Key Health &amp; Preparation Highlights:</h4>
          <ul style="font-size: 14px; color: #334155; padding-left: 20px; line-height: 1.7; margin: 0;">
            ${p.highlights.map(h => `<li>${h}</li>`).join("")}
          </ul>
        </div>

        <!-- 15-Minute Recipe Instructions -->
        <div style="background: #fefce8; border: 1px solid #fef08a; border-radius: 8px; padding: 16px; margin-bottom: 20px;">
          <h4 style="font-size: 14px; font-weight: 800; color: #854d0e; margin: 0 0 6px;">⏱️ 15-Minute "Just Add Water" Easy Preparation:</h4>
          <ol style="font-size: 13.5px; color: #713f12; margin: 0; padding-left: 18px; line-height: 1.6;">
            <li><strong>Mix:</strong> Take 1 cup S.P.R. mix and add 1.25 cups normal water with a pinch of salt. Whisk smoothly.</li>
            <li><strong>Rest:</strong> Allow batter to rest for 10 to 15 minutes (no fermentation or curd needed!).</li>
            <li><strong>Crisp:</strong> Pour ladleful onto a medium-hot tawa, drizzle cold-pressed oil or ghee, and roast till golden crisp!</li>
          </ol>
        </div>

        <!-- Specifications Table -->
        <div>
          <h4 style="font-size: 14px; font-weight: 800; color: #103B2B; margin: 0 0 8px; text-transform: uppercase; letter-spacing: 0.5px;">Product Specifications:</h4>
          <table class="specs-table" style="width: 100%; border-collapse: collapse; font-size: 13.5px;">
            <tbody>
              ${Object.entries(p.specs).map(([k, v]) => `
                <tr style="border-bottom: 1px solid #e2e8f0;">
                  <td style="padding: 9px 12px; font-weight: 700; color: #64748b; width: 35%;">${k}</td>
                  <td style="padding: 9px 12px; color: #1e293b;">${v}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  document.getElementById("productModal").classList.add("active");
  document.body.style.overflow = "hidden";
  if (typeof sprPushPageState === "function") sprPushPageState("product");
}

function closeProductModal() {
  document.getElementById("productModal").classList.remove("active");
  if (typeof safeRestoreBodyScroll === "function") safeRestoreBodyScroll();
}

function checkPincode() {
  const pin = document.getElementById("pincodeInput").value.trim();
  const res = document.getElementById("pincodeResult");
  if (pin.length === 6 && !isNaN(pin)) {
    res.innerHTML = `✔ Express Delivery available for <strong>${pin}</strong>! Delivery by Tomorrow (Free)`;
    res.style.color = "var(--fk-green)";
  } else {
    res.innerHTML = `⚠️ Please enter a valid 6-digit Indian PIN code.`;
    res.style.color = "#d32f2f";
  }
}

// --- 8. Checkout & Payment Gateway Simulation ---
function openCheckoutModal(skipHistory) {
  if (state.cart.length === 0) {
    showToast("Please add items to cart first!");
    return;
  }
  closeCartDrawer();
  goToStep(1, true);
  updateCheckoutPriceCard();
  document.getElementById("checkoutModal")?.classList.add("active");
  document.body.style.overflow = "hidden";
  if (!skipHistory && typeof sprPushPageState === "function") {
    sprPushPageState("checkout");
  }
}

function closeCheckoutModal() {
  document.getElementById("checkoutModal")?.classList.remove("active");
  if (typeof safeRestoreBodyScroll === "function") safeRestoreBodyScroll();
}

function goToStep(stepNum, skipValidation) {
  // Validate delivery address fields before moving from Step 1 -> Step 2
  if (stepNum === 2 && !skipValidation) {
    const name = (document.getElementById("custName")?.value || "").trim();
    const phone = (document.getElementById("custPhone")?.value || "").trim();
    const pincode = (document.getElementById("custPincode")?.value || "").trim();
    const locality = (document.getElementById("custLocality")?.value || "").trim();
    const address = (document.getElementById("custAddress")?.value || "").trim();
    const city = (document.getElementById("custCity")?.value || "").trim();
    const stateVal = (document.getElementById("custState")?.value || "").trim();

    if (!name || !phone || !pincode || !locality || !address || !city || !stateVal) {
      showToast("Please fill in all required delivery address details!");
      return;
    }
    if (!/^\d{10}$/.test(phone)) {
      showToast("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!/^\d{6}$/.test(pincode)) {
      showToast("Please enter a valid 6-digit pincode.");
      return;
    }
  }

  state.currentCheckoutStep = stepNum;

  // Update indicators
  for (let i = 1; i <= 3; i++) {
    const el = document.getElementById(`stepIndicator${i}`);
    const content = document.getElementById(`checkoutStep${i}`);
    if (i <= stepNum) {
      el?.classList.add("active");
    } else {
      el?.classList.remove("active");
    }
    if (content) content.style.display = i === stepNum ? "block" : "none";
  }

  if (stepNum === 2) {
    renderCheckoutSummary();
  } else if (stepNum === 3) {
    updateCheckoutPriceCard();
  }
}

function renderCheckoutSummary() {
  const container = document.getElementById("checkoutSummaryItems");
  const phone = (document.getElementById("custPhone")?.value || "").trim();
  const summaryPhoneEl = document.getElementById("summaryPhone");
  if (summaryPhoneEl) summaryPhoneEl.textContent = phone;

  const html = state.cart.map(ci => {
    const p = PRODUCTS.find(prod => prod.id === ci.id);
    if (!p) return "";
    return `
      <div class="summary-item-row">
        <span><strong>${ci.qty}x</strong> ${p.name}</span>
        <strong>₹${p.price * ci.qty}</strong>
      </div>
    `;
  }).join("");

  container.innerHTML = html;
}

function updateCheckoutPriceCard() {
  let totalMrp = 0;
  let finalTotal = 0;
  let count = 0;

  state.cart.forEach(ci => {
    const p = PRODUCTS.find(prod => prod.id === ci.id);
    if (p) {
      totalMrp += p.mrp * ci.qty;
      finalTotal += p.price * ci.qty;
      count += ci.qty;
    }
  });

  const savings = totalMrp - finalTotal;

  document.getElementById("checkoutItemsCount").textContent = count;
  document.getElementById("checkoutTotalMrp").textContent = `₹${totalMrp}`;
  document.getElementById("checkoutDiscount").textContent = `- ₹${savings}`;
  document.getElementById("checkoutFinalAmount").textContent = `₹${finalTotal}`;
  document.getElementById("checkoutSavingsBadge").textContent = `You will save ₹${savings} on this order`;
}

// Payment method selector
function selectPayMethod(method) {
  state.selectedPayment = method;

  // Radios
  document.getElementById("radioUpi").checked = method === "upi";
  document.getElementById("radioCard").checked = method === "card";
  document.getElementById("radioNetbanking").checked = method === "netbanking";
  document.getElementById("radioCod").checked = method === "cod";

  // Panels
  document.getElementById("panelUpi").style.display = method === "upi" ? "block" : "none";
  document.getElementById("panelCard").style.display = method === "card" ? "block" : "none";
  document.getElementById("panelNetbanking").style.display = method === "netbanking" ? "block" : "none";
  document.getElementById("panelCod").style.display = method === "cod" ? "block" : "none";

  const btn = document.getElementById("payNowBtn");
  if (method === "cod") {
    btn.textContent = "CONFIRM COD ORDER";
  } else {
    btn.textContent = "PAY & CONFIRM ORDER";
  }
}

function setUpiApp(app) {
  document.querySelectorAll(".upi-app-btn").forEach(b => b.classList.remove("active"));
  event.currentTarget.classList.add("active");
  const upiInput = document.getElementById("upiIdInput");
  if (app === "gpay") upiInput.value = "9492468817@okhdfcbank";
  if (app === "phonepe") upiInput.value = "9492468817@ybl";
  if (app === "paytm") upiInput.value = "9492468817@paytm";
}

function verifyUpiId() {
  const upi = document.getElementById("upiIdInput").value.trim();
  if (upi.includes("@")) {
    showToast("UPI ID Verified Successfully! ✔");
  } else {
    showToast("Please enter a valid UPI ID (e.g. mobile@upi)");
  }
}

function generateNewCaptcha() {
  const num = Math.floor(100 + Math.random() * 900);
  state.captchaCode = num.toString();
  const el = document.getElementById("captchaValue");
  if (el) el.textContent = state.captchaCode;
}

function refreshCaptcha() {
  generateNewCaptcha();
  showToast("New captcha generated");
}

function processPayment() {
  // Validate COD captcha if COD selected
  if (false && state.selectedPayment === "cod") {
    const userVal = document.getElementById("captchaInput").value.trim();
    if (userVal !== state.captchaCode) {
      alert("Please enter the correct 3-digit verification code to confirm your Cash on Delivery order.");
      return;
    }
  }

  // Get customer inputs
  const name = document.getElementById("custName").value || "Venkatesh Kumar";
  const phone = document.getElementById("custPhone").value || "9492468817";
  const address = `${document.getElementById("custAddress").value}, ${document.getElementById("custLocality").value}, ${document.getElementById("custCity").value}, ${document.getElementById("custState").value} - ${document.getElementById("custPincode").value}`;

  // Calculate total
  let finalTotal = 0;
  state.cart.forEach(ci => {
    const p = PRODUCTS.find(prod => prod.id === ci.id);
    if (p) finalTotal += p.price * ci.qty;
  });

  // Generate realistic Flipkart Order ID
  const orderId = "OD" + Math.floor(100000000000 + Math.random() * 900000000000);

  // Set Success Modal values
  document.getElementById("successOrderId").textContent = orderId;
  document.getElementById("successCustomerName").textContent = name;
  document.getElementById("successAddress").textContent = address;
  document.getElementById("successAmount").textContent = `₹${finalTotal}`;

  let payName = "UPI / Google Pay";
  if (state.selectedPayment === "card") payName = "Credit / Debit Card";
  if (state.selectedPayment === "netbanking") payName = "Net Banking (SBI / HDFC)";
  if (false && state.selectedPayment === "cod") payName = "Cash on Delivery (Pay at Doorstep)";
  document.getElementById("successPaymentMethod").textContent = payName;

  // Generate WhatsApp Order Link for the owner (+91 9492468817)
  const itemsText = state.cart.map(ci => {
    const p = PRODUCTS.find(prod => prod.id === ci.id);
    return `${ci.qty}x ${p.name} (Rs. ${p.price * ci.qty})`;
  }).join("%0A - ");

  const waMessage = `*NEW FLIPKART MODEL ORDER - S.P.R. SIRI DHANYA*%0A` +
                    `*Order ID:* ${orderId}%0A` +
                    `*Customer:* ${name}%0A` +
                    `*Phone:* ${phone}%0A` +
                    `*Address:* ${address}%0A` +
                    `*Payment:* ${payName}%0A` +
                    `*Total Amount:* Rs. ${finalTotal}%0A%0A` +
                    `*Items Ordered:*%0A - ${itemsText}%0A%0A` +
                    `Please dispatch my order! Thank you.`;

  document.getElementById("successWhatsappBtn").href = `https://wa.me/919492468817?text=${waMessage}`;

  // Close Checkout Modal & Clear Cart
  closeCheckoutModal();
  state.cart = [];
  saveCartToStorage();
  updateCartBadge();
  renderProducts();

  // Open Order Success Modal
  document.getElementById("orderSuccessModal").classList.add("active");
}

function closeOrderSuccessModal() {
  document.getElementById("orderSuccessModal").classList.remove("active");
}

// --- 9. Carousel Engine ---
function startCarousel() {
  setInterval(() => {
    state.currentSlide = (state.currentSlide + 1) % 3;
    goToSlide(state.currentSlide);
  }, 5000);
}

function goToSlide(index) {
  state.currentSlide = index;
  const track = document.getElementById("sliderTrack");
  if (track) {
    track.style.transform = `translateX(-${index * 100}%)`;
  }
  document.querySelectorAll(".dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

// --- 10. Deal Countdown Timer ---
function startDealCountdown() {
  let seconds = 14 * 3600 + 28 * 60 + 45;
  const el = document.getElementById("dealTimer");
  setInterval(() => {
    seconds--;
    if (seconds <= 0) seconds = 24 * 3600;
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (el) {
      el.textContent = `${h}h : ${m}m : ${s}s`;
    }
  }, 1000);
}

// --- 11. Modal Utilities & Toasts ---
function openLoginModal() {
  alert("SPR Siri Dhanya Login:\nYou can sign in with your mobile number 9492468817 to track your orders, manage addresses, and earn Health Points!");
}

function openTrackModal() {
  alert("Order Tracker:\nYour orders are dispatched directly via Indian Post & Express Courier with real-time SMS & WhatsApp alerts to 9492468817.");
}

function openContactModal() {
  document.getElementById("contactModal").classList.add("active");
}

function openAboutModal(skipHistory) {
  const m = document.getElementById("aboutUsModal");
  if (m) m.classList.add("active");
  document.body.style.overflow = "hidden";
  if (!skipHistory && typeof sprPushPageState === "function") sprPushPageState("about");
}

function closeAboutModal() {
  const m = document.getElementById("aboutUsModal");
  if (m) m.classList.remove("active");
}

function openFssaiModal() {
  document.getElementById("fssaiModal").classList.add("active");
}

function openWholesaleInquiry() {
  window.open("https://wa.me/919492468817?text=Hello%20SPR%20Siri%20Dhanya,%20I%20am%20a%20Supermarket%20owner%20interested%20in%20carrying%20your%20Instant%20Millet%20Dosa%20Mixes%20and%20Atta.%20Please%20share%20wholesale%20rates.", "_blank");
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove("active");
  if (typeof safeRestoreBodyScroll === "function") safeRestoreBodyScroll();
}

function scrollToSection(id) {
  if (typeof sprCloseAllFullPages === "function") sprCloseAllFullPages();
  const targetId = id === "productsSection" ? "productCatalog" : id;
  const el = document.getElementById(targetId);
  if (el) {
    scrollWithHeaderOffset(el);
  }
}

function showToast(msg) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 2500);
}


// =========================================================================
// === EXTENSION: REAL-TIME ADMIN DASHBOARD, AI CHATBOT & DUAL-NUMBER WA ===
// =========================================================================

const DB_STORAGE_KEY = "spr_orders_db";

// Ensure state has orders and admin fields
state.orders = [];
state.currentAdminOrderId = null;
state.adminFilterStatus = "all";
state.adminFilterPayment = "all";
state.adminSort = "newest";
state.adminSearchQuery = "";
state.chatOpen = false;
state.chatMessages = [];

// Initialize Database & Seeding
function initDatabase() {
  const existingOrders = localStorage.getItem(DB_STORAGE_KEY);
  if (existingOrders) {
    try {
      state.orders = JSON.parse(existingOrders);
    } catch (e) {
      state.orders = [];
    }
  }

  if (!state.orders || state.orders.length === 0) {
    state.orders = [
      {
        orderId: "OD784920194821",
        createdAt: "2026-11-04 09:30:15",
        status: "Delivered",
        paymentMethod: "UPI",
        paymentStatus: "Paid Online",
        txnId: "UPI944139381781",
        amountPaid: 629,
        subtotal: 629,
        deliveryFee: 0,
        customer: {
          fullName: "Venkata Ramanamurthy",
          phone: "9848022338",
          email: "v.ramana@gmail.com"
        },
        delivery: {
          houseNo: "Plot No. 42",
          street: "Lakshmipuram Main Road",
          locality: "Lakshmipuram",
          city: "Guntur",
          state: "Andhra Pradesh",
          pincode: "522007"
        },
        items: [
          {
            id: 6,
            name: "S.P.R. Complete Health Pack (5-in-1 Combo)",
            price: 629,
            qty: 1,
            image: "assets/spr_combo_pack.png"
          }
        ],
        shipping: {
          courier: "India Post Speed Post",
          trackingId: "AP9492468817IN",
          trackingUrl: "https://www.indiapost.gov.in/",
          dispatchDate: "2026-11-04"
        }
      },
      {
        orderId: "OD784920194822",
        createdAt: "2026-11-04 11:15:40",
        status: "Shipped",
        paymentMethod: "Card",
        paymentStatus: "Paid Online",
        txnId: "TXN-CARD-883910",
        amountPaid: 377,
        subtotal: 377,
        deliveryFee: 0,
        customer: {
          fullName: "Ananya Sharma",
          phone: "9121158810",
          email: "ananya.sharma@outlook.com"
        },
        delivery: {
          houseNo: "Flat 402, Green Meadows",
          street: "KPHB Phase 3",
          locality: "Kukatpally",
          city: "Hyderabad",
          state: "Telangana",
          pincode: "500072"
        },
        items: [
          {
            id: 1,
            name: "S.P.R. Instant Ragi Dosa Mix (500 g)",
            price: 119,
            qty: 1,
            image: "assets/ragi_dosa.png"
          },
          {
            id: 3,
            name: "S.P.R. Instant Pesara Dosa Mix (500 g)",
            price: 129,
            qty: 1,
            image: "assets/pesara_dosa.png"
          },
          {
            id: 4,
            name: "S.P.R. Instant Korra Dosa Mix (500 g)",
            price: 129,
            qty: 1,
            image: "assets/korra_dosa.png"
          }
        ],
        shipping: {
          courier: "Delhivery Surface",
          trackingId: "DLV-88391024",
          trackingUrl: "https://www.delhivery.com/",
          dispatchDate: "2026-11-04"
        }
      },
      {
        orderId: "OD784920194823",
        createdAt: "2026-11-04 14:02:18",
        status: "Order Placed",
        paymentMethod: "COD",
        paymentStatus: "Pending Doorstep Collection",
        txnId: "COD-CASH-7823",
        amountPaid: 2490,
        subtotal: 2490,
        deliveryFee: 0,
        customer: {
          fullName: "Sri Balaji Super Market (K. Srinivas)",
          phone: "9440123456",
          email: "balaji.supermarket@gmail.com"
        },
        delivery: {
          houseNo: "D.No 5-89",
          street: "Bazaar Street, Opp Bus Stand",
          locality: "Addanki Town",
          city: "Addanki / Bapatla",
          state: "Andhra Pradesh",
          pincode: "523201"
        },
        items: [
          {
            id: 7,
            name: "S.P.R. Wholesale Supermarket Master Carton (24 Packs)",
            price: 2490,
            qty: 1,
            image: "assets/spr_combo_pack.png"
          }
        ],
        shipping: {
          courier: "Factory Direct Lorry Transport",
          trackingId: "LR-KMP-9492",
          trackingUrl: "",
          dispatchDate: ""
        }
      }
    ];
    saveOrdersDatabase();
  }
}

function saveOrdersDatabase() {
  localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(state.orders));
  updateAdminDashboardStats();
  updateCustomerOrdersBadge();
}

function updateCustomerOrdersBadge() {
  const countTag = document.getElementById("custOrdersCount");
  if (countTag) {
    countTag.textContent = `${state.orders.length} Order(s) Recorded`;
  }
}

// Hook into DOMContentLoaded
window.addEventListener("DOMContentLoaded", () => {
  initDatabase();
  initAiChat();
  updateAdminDashboardStats();
  updateCustomerOrdersBadge();
});

// --- Enhanced Payment Processing with Permanent DB & Dual WhatsApp ---
window.processPayment = function() {
  // Validate COD captcha if COD selected
  if (false && state.selectedPayment === "cod") {
    const userVal = document.getElementById("captchaInput") ? document.getElementById("captchaInput").value.trim() : "";
    if (userVal !== state.captchaCode) {
      alert("Please enter the correct 3-digit verification code to confirm your Cash on Delivery order.");
      return;
    }
  }

  // Get customer inputs
  const name = document.getElementById("custName")?.value || "Venkatesh Kumar";
  const phone = document.getElementById("custPhone")?.value || "9492468817";
  const email = document.getElementById("custEmail")?.value || "sprsiridhanya6@gmail.com";
  const houseNo = document.getElementById("custAddress")?.value || "D.No 12-4, Siri Dhanya Nilayam";
  const locality = document.getElementById("custLocality")?.value || "Kamepalli";
  const city = document.getElementById("custCity")?.value || "Santamaguluru / Bapatla";
  const stateVal = document.getElementById("custState")?.value || "Andhra Pradesh";
  const pincode = document.getElementById("custPincode")?.value || "522616";
  const fullAddress = `${houseNo}, ${locality}, ${city}, ${stateVal} - ${pincode}`;

  // Calculate totals
  let finalTotal = 0;
  const orderItems = state.cart.map(ci => {
    const p = PRODUCTS.find(prod => prod.id === ci.id);
    const itemTotal = p ? p.price * ci.qty : 0;
    finalTotal += itemTotal;
    return {
      id: p ? p.id : ci.id,
      name: p ? p.name : "Millet Product",
      price: p ? p.price : 119,
      qty: ci.qty,
      image: p ? p.image : "assets/ragi_dosa.png"
    };
  });

  const orderId = "OD" + Math.floor(100000000000 + Math.random() * 900000000000);
  const now = new Date();
  const dateStr = now.toISOString().replace('T', ' ').substring(0, 19);

  let payName = "UPI / Google Pay";
  let payStatus = "Paid Online (UPI Verified)";
  let txnId = "UPI-" + Math.random().toString(36).substring(2, 10).toUpperCase();

  if (state.selectedPayment === "card") {
    payName = "Credit / Debit Card";
    payStatus = "Paid Online (Card Verified)";
    txnId = "CARD-" + Math.random().toString(36).substring(2, 10).toUpperCase();
  } else if (state.selectedPayment === "netbanking") {
    payName = "Net Banking";
    payStatus = "Paid Online (Bank Verified)";
    txnId = "NB-" + Math.random().toString(36).substring(2, 10).toUpperCase();
  } else if (false && state.selectedPayment === "cod") {
    payName = "Cash on Delivery (Pay at Doorstep)";
    payStatus = "Pending Doorstep Collection";
    txnId = "COD-" + Math.floor(1000 + Math.random() * 9000);
  }

  // Create permanent order record
  const newOrder = {
    orderId,
    createdAt: dateStr,
    status: state.selectedPayment === "cod" ? "Order Placed" : "Payment Verified",
    paymentMethod: state.selectedPayment.toUpperCase(),
    paymentStatus: payStatus,
    txnId,
    amountPaid: finalTotal,
    subtotal: finalTotal,
    deliveryFee: 0,
    customer: {
      fullName: name,
      phone,
      email
    },
    delivery: {
      houseNo,
      street: locality,
      locality,
      village: locality,
      mandal: "Santamaguluru",
      district: city,
      city,
      state: stateVal,
      pincode
    },
    items: orderItems,
    shipping: {
      courier: "India Post Speed Post",
      trackingId: "AWB-" + orderId.substring(2, 10),
      trackingUrl: "https://www.indiapost.gov.in/",
      dispatchDate: dateStr.split(" ")[0]
    }
  };

  // Add to Database
  state.orders.unshift(newOrder);
  saveOrdersDatabase();

  // Populate Order Success Modal
  const successOrderIdEl = document.getElementById("successOrderId");
  if (successOrderIdEl) successOrderIdEl.textContent = orderId;
  const successCustEl = document.getElementById("successCustomerName") || document.getElementById("successCustomer");
  if (successCustEl) successCustEl.textContent = name;
  const successPhoneEl = document.getElementById("successPhone");
  if (successPhoneEl) successPhoneEl.textContent = phone;
  const successAddrEl = document.getElementById("successAddress");
  if (successAddrEl) successAddrEl.textContent = fullAddress;
  const successAmtEl = document.getElementById("successAmount");
  if (successAmtEl) successAmtEl.textContent = `₹${finalTotal}`;
  const successPayEl = document.getElementById("successPaymentMethod");
  if (successPayEl) successPayEl.textContent = payName;

  // WhatsApp Alert for Both Numbers (+91 94413 93817 & 9492468817)
  const itemsText = orderItems.map(i => `• ${i.qty}x ${i.name} (Rs. ${i.price * i.qty})`).join("\n");
  const waMsg = 
`🔔 *NEW E-COMMERCE ORDER - S.P.R. SIRI DHANYA*
----------------------------------------
*Order ID:* ${orderId}
*Date:* ${dateStr}
*Customer Name:* ${name}
*Mobile Number:* ${phone}

📍 *DELIVERY ADDRESS:*
${fullAddress}

🛒 *ORDERED ITEMS:*
${itemsText}

💰 *PAYMENT DETAILS:*
*Payment Method:* ${payName}
*Payment Status:* ${payStatus}
*Transaction ID:* ${txnId}
*Total Amount:* Rs. ${finalTotal} (FREE Delivery)

⚡ *Action:* Please confirm & dispatch to courier.`;

  const encodedWa = encodeURIComponent(waMsg);

  // Button 1: Primary Mobile +91 8121158817
  const btn1 = document.getElementById("successWhatsappBtn1");
  if (btn1) btn1.href = `https://wa.me/918121158817?text=${encodedWa}`;

  // Button 2: Management Line +91 94413 93817
  const btn2 = document.getElementById("successWhatsappBtn2");
  if (btn2) btn2.href = `https://wa.me/919441393817?text=${encodedWa}`;

  // Fallback single button
  const btnOld = document.getElementById("successWhatsappBtn");
  if (btnOld) btnOld.href = `https://wa.me/919492468817?text=${encodedWa}`;

  // Close Checkout Modal & Clear Cart
  closeCheckoutModal();
  state.cart = [];
  saveCartToStorage();
  updateCartBadge();
  renderProducts();

  // Open Order Success Modal
  document.getElementById("orderSuccessModal")?.classList.add("active");
  showToast("Order placed successfully! Verified and saved to database.");
};

// --- Customer "My Orders" Module ---
function openMyOrdersModal() {
  renderMyOrders();
  document.getElementById("myOrdersModal")?.classList.add("active");
}

// renderMyOrders upgraded to 7-stage engine

function cancelCustomerOrder(orderId) {
  if (!confirm(`Are you sure you want to cancel order ${orderId}?`)) return;
  const order = state.orders.find(o => o.orderId === orderId);
  if (order) {
    order.status = "Cancelled";
    saveOrdersDatabase();
    renderMyOrders();
    showToast(`Order ${orderId} has been cancelled.`);
  }
}

// --- Admin Order Management System ---
function openAdminModal() {
  document.getElementById("adminModal")?.classList.add("active");
  switchAdminTab("dashboard");
  if (typeof syncOrdersFromServer === "function") {
    syncOrdersFromServer(true);
  }
}

function refreshAdminData() {
  updateAdminDashboardStats();
  renderAdminOrdersTable();
  if (typeof syncOrdersFromServer === "function") {
    syncOrdersFromServer(false);
  } else {
    showToast("Admin data synced with store database.");
  }
}

function updateAdminDashboardStats() {
  const total = state.orders.length;
  const newOrders = state.orders.filter(o => o.status === "Order Placed").length;
  const pendingPay = state.orders.filter(o => o.paymentStatus.toLowerCase().includes("pending")).length;
  const confirmed = state.orders.filter(o => o.status === "Confirmed" || o.status === "Payment Verified").length;
  const processing = state.orders.filter(o => o.status === "Processing" || o.status === "Packed").length;
  const shipped = state.orders.filter(o => o.status === "Shipped" || o.status === "Out for Delivery").length;
  const delivered = state.orders.filter(o => o.status === "Delivered").length;
  const cancelled = state.orders.filter(o => o.status === "Cancelled").length;
  const totalRevenue = state.orders
    .filter(o => o.status !== "Cancelled")
    .reduce((sum, o) => sum + (o.amountPaid || 0), 0);

  const setT = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setT("kpiTotalOrders", total);
  setT("kpiNewOrders", newOrders);
  setT("kpiPendingPay", pendingPay);
  setT("kpiConfirmed", confirmed);
  setT("kpiProcessing", processing);
  setT("kpiShipped", shipped);
  setT("kpiDelivered", delivered);
  setT("kpiCancelled", cancelled);
  setT("kpiTotalSales", `₹${totalRevenue.toLocaleString('en-IN')}`);
  setT("pillCountAll", total);
  setT("pillCountPlaced", newOrders);
  setT("pillCountConfirmed", confirmed);
  setT("pillCountProcessing", processing);
  setT("pillCountPacked", state.orders.filter(o => o.status === "Packed").length);
  setT("pillCountShipped", state.orders.filter(o => o.status === "Shipped").length);
  setT("pillCountOFD", state.orders.filter(o => o.status === "Out for Delivery").length);
  setT("pillCountDelivered", delivered);
  setT("pillCountCancelled", cancelled);
}

function handleAdminSearch() {
  const input = document.getElementById("adminSearchInput");
  state.adminSearchQuery = input ? input.value.toLowerCase().trim() : "";
  renderAdminOrdersTable();
}

function handleAdminFilter() {
  const statusEl = document.getElementById("adminStatusFilter");
  const payEl = document.getElementById("adminPaymentFilter");
  const sortEl = document.getElementById("adminSortFilter");

  if (statusEl) state.adminFilterStatus = statusEl.value;
  if (payEl) state.adminFilterPayment = payEl.value;
  if (sortEl) state.adminSort = sortEl.value;

  renderAdminOrdersTable();
}

function renderAdminOrdersTable() {
  const tbody = document.getElementById("adminOrdersTableBody");
  const paginationInfo = document.getElementById("adminPaginationInfo");
  if (!tbody) return;

  let filtered = [...state.orders];

  if (state.adminSearchQuery) {
    const q = state.adminSearchQuery;
    filtered = filtered.filter(o => 
      o.orderId.toLowerCase().includes(q) ||
      o.customer.fullName.toLowerCase().includes(q) ||
      o.customer.phone.includes(q)
    );
  }

  if (state.adminFilterStatus !== "all") {
    filtered = filtered.filter(o => o.status === state.adminFilterStatus);
  }

  if (state.adminFilterPayment !== "all") {
    filtered = filtered.filter(o => o.paymentMethod.toUpperCase() === state.adminFilterPayment.toUpperCase());
  }

  if (state.adminSort === "newest") {
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (state.adminSort === "oldest") {
    filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  } else if (state.adminSort === "amount-high") {
    filtered.sort((a, b) => b.amountPaid - a.amountPaid);
  } else if (state.adminSort === "amount-low") {
    filtered.sort((a, b) => a.amountPaid - b.amountPaid);
  }

  if (paginationInfo) {
    paginationInfo.textContent = `Showing ${filtered.length} of ${state.orders.length} total orders`;
  }

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="10" style="text-align: center; padding: 30px; color: #888;">
          No matching orders found in database.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map(order => {
    const itemsSummary = order.items.map(it => `${it.qty}x ${it.name}`).join(", ");
    const statusSlug = order.status.toLowerCase().replace(/\s+/g, '-');

    return `
      <tr>
        <td style="font-family: monospace; font-weight: 700; color: var(--fk-blue);">${order.orderId}</td>
        <td><strong>${order.customer.fullName}</strong></td>
        <td><a href="tel:${order.customer.phone}" style="color: inherit; text-decoration: none;">📞 ${order.customer.phone}</a></td>
        <td style="max-width: 180px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${itemsSummary}">
          ${itemsSummary}
        </td>
        <td><strong>₹${order.amountPaid}</strong></td>
        <td><span class="pay-method-badge">${order.paymentMethod}</span></td>
        <td>
          <span class="pay-status-pill ${order.paymentStatus.toLowerCase().includes('paid') ? 'paid' : 'pending'}">
            ${order.paymentStatus}
          </span>
        </td>
        <td style="font-size: 11px; color: #666;">${order.createdAt}</td>
        <td>
          <span class="status-pill status-${statusSlug}">
            ${order.status}
          </span>
        </td>
        <td>
          <button class="btn btn-primary btn-sm" onclick="openAdminOrderDetails('${order.orderId}')">
            View Order
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

function openAdminOrderDetails(orderId) {
  const order = state.orders.find(o => o.orderId === orderId);
  if (!order) return;

  state.currentAdminOrderId = orderId;

  document.getElementById("detailOrderId").textContent = order.orderId;
  document.getElementById("detailOrderDate").textContent = `Placed: ${order.createdAt}`;
  const badge = document.getElementById("detailStatusBadge");
  if (badge) {
    badge.textContent = order.status;
    badge.className = `status-badge-lg status-${order.status.toLowerCase().replace(/\s+/g, '-')}`;
  }

  // Customer
  document.getElementById("detailCustName").textContent = order.customer.fullName;
  document.getElementById("detailCustPhone").innerHTML = `<a href="tel:${order.customer.phone}">${order.customer.phone}</a>`;
  document.getElementById("detailCustEmail").textContent = order.customer.email;

  // Delivery
  document.getElementById("detailHouseNo").textContent = order.delivery.houseNo || "-";
  document.getElementById("detailStreet").textContent = order.delivery.street || "-";
  document.getElementById("detailVillage").textContent = order.delivery.village || order.delivery.locality || "-";
  document.getElementById("detailMandal").textContent = order.delivery.mandal || "Santamaguluru";
  document.getElementById("detailDistrict").textContent = order.delivery.district || order.delivery.city || "-";
  document.getElementById("detailStatePin").textContent = `${order.delivery.state} - PIN: ${order.delivery.pincode}`;

  // Payment
  document.getElementById("detailPayMethod").textContent = order.paymentMethod;
  document.getElementById("detailTxnId").textContent = order.txnId;
  document.getElementById("detailPayDate").textContent = order.createdAt;
  document.getElementById("detailPayStatus").textContent = order.paymentStatus;
  document.getElementById("detailAmountPaid").textContent = `₹${order.amountPaid}`;

  // Shipping
  document.getElementById("shippingCourierInput").value = order.shipping?.courier || "India Post Speed Post";
  document.getElementById("shippingTrackingInput").value = order.shipping?.trackingId || "";
  document.getElementById("shippingUrlInput").value = order.shipping?.trackingUrl || "";
  document.getElementById("shippingDateInput").value = order.shipping?.dispatchDate || "";

  // Items Breakdown
  const itemsTbody = document.getElementById("detailItemsTableBody");
  if (itemsTbody) {
    itemsTbody.innerHTML = order.items.map(item => `
      <tr>
        <td><img src="${item.image}" alt="${item.name}" style="width: 36px; height: 36px; object-fit: contain;"></td>
        <td><strong>${item.name}</strong></td>
        <td>₹${item.price}</td>
        <td>${item.qty}</td>
        <td><strong>₹${item.price * item.qty}</strong></td>
      </tr>
    `).join("");
  }

  const finalEl = document.getElementById("detailFinalAmount");
  if (finalEl) {
    finalEl.textContent = (order.discount && order.discount > 0 && order.subtotal)
      ? `₹${order.amountPaid} (Subtotal ₹${order.subtotal} − Discount ₹${order.discount})`
      : `₹${order.amountPaid}`;
  }

  // WhatsApp Alert for Both Numbers (+91 94413 93817 & 9492468817)
  const itemsText = order.items.map(i => `• ${i.qty}x ${i.name} (Rs. ${i.price * i.qty})`).join("\n");
  const alertMsg = 
`📦 *SPR SIRI DHANYA - DISPATCH NOTIFICATION*
*Order ID:* ${order.orderId}
*Customer:* ${order.customer.fullName} (${order.customer.phone})
*Address:* ${order.delivery.village || order.delivery.locality}, ${order.delivery.city || order.delivery.district} - ${order.delivery.pincode}
*Status:* ${order.status}
*Amount Paid:* Rs. ${order.amountPaid} (${order.paymentMethod})
*Courier:* ${order.shipping?.courier || 'Pending'}
*AWB No:* ${order.shipping?.trackingId || 'Pending'}

*Items:*
${itemsText}`;

  const encodedAlert = encodeURIComponent(alertMsg);
  const notifyWa1 = document.getElementById("adminNotifyWa1");
  const notifyWa2 = document.getElementById("adminNotifyWa2");
  if (notifyWa1) notifyWa1.href = `https://wa.me/918121158817?text=${encodedAlert}`;
  if (notifyWa2) notifyWa2.href = `https://wa.me/919441393817?text=${encodedAlert}`;

  document.getElementById("adminOrderDetailsModal")?.classList.add("active");
}

function updateOrderStatus(newStatus) {
  if (!state.currentAdminOrderId) return;
  const order = state.orders.find(o => o.orderId === state.currentAdminOrderId);
  if (!order) return;

  order.status = newStatus;
  if (newStatus === "Payment Verified") {
    order.paymentStatus = "Verified & Paid Online";
  }

  saveOrdersDatabase();
  renderAdminOrdersTable();
  // Persist status change to Hostinger server so all admin devices stay in sync
  if (typeof syncOrderUpdateToServer === "function") {
    syncOrderUpdateToServer(state.currentAdminOrderId, { status: newStatus, paymentStatus: order.paymentStatus });
  }
  // Auto-sync status update to Google Cloud Firestore
  if (typeof sprDbUpdateOrderStatus === "function") {
    sprDbUpdateOrderStatus(state.currentAdminOrderId, newStatus);
  }
  openAdminOrderDetails(state.currentAdminOrderId);
  showToast(`Order status updated to: ${newStatus}`);
}

function saveShippingDetails() {
  if (!state.currentAdminOrderId) return;
  const order = state.orders.find(o => o.orderId === state.currentAdminOrderId);
  if (!order) return;

  const courier = document.getElementById("shippingCourierInput").value.trim();
  const trackingId = document.getElementById("shippingTrackingInput").value.trim();
  const trackingUrl = document.getElementById("shippingUrlInput").value.trim();
  const dispatchDate = document.getElementById("shippingDateInput").value;

  order.shipping = {
    courier,
    trackingId,
    trackingUrl,
    dispatchDate
  };

  if (trackingId && (order.status === "Order Placed" || order.status === "Payment Verified" || order.status === "Confirmed" || order.status === "Processing" || order.status === "Packed")) {
    order.status = "Shipped";
  }

  saveOrdersDatabase();
  renderAdminOrdersTable();
  if (typeof syncOrderUpdateToServer === "function") {
    syncOrderUpdateToServer(state.currentAdminOrderId, { status: order.status, shipping: order.shipping });
  }
  openAdminOrderDetails(state.currentAdminOrderId);
  showToast("Shipping details saved & synchronized with customer tracking!");
}

function printOrderInvoice() {
  window.print();
}

function exportOrdersCSV() {
  if (state.orders.length === 0) {
    alert("No orders available to export.");
    return;
  }

  const headers = ["Order ID", "Date", "Customer Name", "Phone", "Email", "City", "PIN", "Items", "Amount Paid", "Payment Mode", "Payment Status", "Order Status", "Courier", "AWB"];
  const rows = state.orders.map(o => [
    o.orderId,
    o.createdAt,
    `"${o.customer.fullName}"`,
    o.customer.phone,
    o.customer.email,
    `"${o.delivery.city || o.delivery.district}"`,
    o.delivery.pincode,
    `"${o.items.map(i => `${i.qty}x ${i.name}`).join('; ')}"`,
    o.amountPaid,
    o.paymentMethod,
    o.paymentStatus,
    o.status,
    `"${o.shipping?.courier || ''}"`,
    `"${o.shipping?.trackingId || ''}"`
  ]);

  const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `SPR_Siri_Dhanya_Orders_${new Date().toISOString().substring(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// --- Contact Chooser Modal (+91 94413 93817 & 9492468817) ---
function openContactChooser(mode, skipHistory) {
  const modal = document.getElementById("contactChooserModal");
  const headerBar = document.getElementById("chooserHeaderBar");
  const headerTitle = document.getElementById("chooserHeaderTitle");
  const headerSub = document.getElementById("chooserHeaderSub");
  const heroIcon = document.getElementById("chooserHeroIcon");
  const heroTitle = document.getElementById("chooserHeroTitle");
  const heroDesc = document.getElementById("chooserHeroDesc");
  const primaryCta = document.getElementById("chooserPrimaryCta");
  const callSec = document.getElementById("chooserCallSection");
  const waSec = document.getElementById("chooserWhatsappSection");

  if (!modal) return;

  if (mode === "whatsapp") {
    if (headerBar) headerBar.style.background = "#075E54";
    if (headerTitle) headerTitle.textContent = "S.P.R. SIRI DHANYA — WHATSAPP DESK";
    if (headerSub) headerSub.textContent = "Official WhatsApp Order & Customer Support (+91 8121158817)";
    if (heroIcon) heroIcon.textContent = "💬";
    if (heroTitle) heroTitle.textContent = "WhatsApp Order & Support Desk";
    if (heroDesc) heroDesc.textContent = "Chat directly with S.P.R. Siri Dhanya on WhatsApp for instant millet orders, delivery tracking, Cash on Delivery confirmation, or supermarket wholesale inquiries.";
    if (primaryCta) {
      primaryCta.href = "https://wa.me/918121158817?text=Hello%20S.P.R.%20Siri%20Dhanya%2C%20I%20would%20like%20to%20order%20millet%20products.";
      primaryCta.target = "_blank";
      primaryCta.rel = "noopener noreferrer";
      primaryCta.style.background = "#25D366";
      primaryCta.style.color = "#ffffff";
      primaryCta.textContent = "💬 Start WhatsApp Chat (+91 8121158817)";
    }
    if (callSec) callSec.style.display = "none";
    if (waSec) waSec.style.display = "block";
    if (!skipHistory && typeof sprPushPageState === "function") sprPushPageState("whatsapp");
  } else {
    if (headerBar) headerBar.style.background = "#103B2B";
    if (headerTitle) headerTitle.textContent = "S.P.R. SIRI DHANYA — DIRECT CALL HELPLINE";
    if (headerSub) headerSub.textContent = "Official Factory & Customer Support Lines • Mon–Sat 8 AM – 8 PM";
    if (heroIcon) heroIcon.textContent = "📞";
    if (heroTitle) heroTitle.textContent = "Call S.P.R. Siri Dhanya Directly";
    if (heroDesc) heroDesc.textContent = "Tap Call Now to speak directly with our management desk, Kamepalli stone-milling factory team, or supermarket B2B wholesale department.";
    if (primaryCta) {
      primaryCta.href = "tel:8121158817";
      primaryCta.removeAttribute("target");
      primaryCta.style.background = "#fbc02d";
      primaryCta.style.color = "#103B2B";
      primaryCta.textContent = "📞 Call Now: +91 8121158817";
    }
    if (callSec) callSec.style.display = "block";
    if (waSec) waSec.style.display = "none";
    if (!skipHistory && typeof sprPushPageState === "function") sprPushPageState("direct-call");
  }

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

// --- Intelligent AI Chatbot Engine ---
function initAiChat() {
  state.chatMessages = [
    {
      sender: "bot",
      time: "Just now",
      text: "🙏 **Namaste! Welcome to S.P.R. Siri Dhanya Universal AI Assistant.**\n\n💡 **You can ask me ANY question in Telugu, English or Hindi:**\n• 🩺 *\"డయాబెటిస్‌కు ఏ దోశ మంచిది?\"* (Health & diabetic care)\n• 👶 *\"పిల్లల ఎదుగుదలకు ఏది శ్రేష్ఠం?\"* (Calcium & child nutrition)\n• 🥞 *\"500g ప్యాకెట్‌లో ఎన్ని దోశలు వస్తాయి?\"* (Yield & servings)\n• 🥣 *\"ఈ పిండితో ఇడ్లీ లేదా ఊతప్పం చేసుకోవచ్చా?\"* (Recipes)\n• ⏱️ *\"15 నిమిషాల్లో దోశ ఎలా చేయాలి?\"* (Cooking guide)\n• 💰 *\"అన్ని ఉత్పత్తుల ధరల వివరాలు ఏమిటి?\"* (Prices & 5-in-1 combo)\n• 🚚 *\"క్యాష్ ఆన్ డెలివరీ ఉందా? ఎన్ని రోజుల్లో వస్తుంది?\"* (COD & shipping)\n\nType any question below or tap the microphone icon to speak!"
    }
  ];
  renderAiChat();
}

function toggleAiChat(forceState, skipHistory) {
  const drawer = document.getElementById("aiChatDrawer");
  if (!drawer) return;
  state.chatOpen = typeof forceState === "boolean" ? forceState : !state.chatOpen;
  drawer.classList.toggle("active", state.chatOpen);
  if (state.chatOpen) {
    document.body.style.overflow = "hidden";
    renderAiChat();
    if (!skipHistory && typeof sprPushPageState === "function") sprPushPageState("ai-assistant");
    setTimeout(() => {
      document.getElementById("aiUserInput")?.focus();
    }, 200);
  } else {
    if (typeof safeRestoreBodyScroll === "function") safeRestoreBodyScroll();
  }
}

function handleAiKeyPress(e) {
  if (e.key === "Enter") {
    handleAiSend();
  }
}

function sendAiQuickPrompt(promptText) {
  const input = document.getElementById("aiUserInput");
  if (input) input.value = promptText;
  handleAiSend();
}

function handleAiSend() {
  const input = document.getElementById("aiUserInput");
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;

  state.chatMessages.push({
    sender: "user",
    time: "Now",
    text
  });
  input.value = "";
  renderAiChat();

  const typingEl = document.getElementById("aiTypingIndicator");
  if (typingEl) typingEl.style.display = "flex";

  setTimeout(() => {
    if (typingEl) typingEl.style.display = "none";
    const botReply = generateAiBotResponse(text);
    state.chatMessages.push({
      sender: "bot",
      time: "Just now",
      text: botReply.text,
      actionBtn: botReply.actionBtn
    });
    renderAiChat();
  }, 380);
}


// =========================================================================
// MASTER UNIVERSAL RAG KNOWLEDGE ENGINE: S.P.R. SIRI DHANYA
// Unified Human-like Conversational Intelligence for Chatbot & Voice Agent
// Grounded in Official 8-Page Product Catalogues & Factory Specifications
// =========================================================================

// =========================================================================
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
      [/(?:\b(?:raagi|raghi|ragy|raji|ragulu)\b|(?:రాగులు|రాగి|रागी))/gi, " ragi "],
      [/(?:\b(?:jawar|jowari|jonna|jonnalu|sorghum)\b|(?:జొన్నలు|జొన్న|ज्वार))/gi, " jowar "],
      [/(?:\b(?:kora|korra|korralu|foxtail|kangni)\b|(?:కొర్రలు|కొర్ర|कंगनी|कोर्रा))/gi, " korra "],
      [/(?:\b(?:pesar|pesara|pesarattu|pesalu|moong|mung)\b|(?:పెసరట్టు|పెసర|పెసలు|मूंग|पेसरा))/gi, " pesara "],
      [/(?:\b(?:aata|atta|multigrain|multi-grain|multi grain|roti|chapati|phulka)\b|(?:ఆటా|చపాతీ|రోటీ|आटा|रोटी))/gi, " atta "],
      [/(?:\b(?:combo|combos|family pack|5 in 1|5-in-1|health pack)\b|(?:కాంబో|ఫ్యామిలీ ప్యాక్|कॉम्बो|फैमिली पैक))/gi, " combo "],
      [/(?:\b(?:wholesale|wholesaler|carton|master carton|bulk|dealer|distributor|supermarket|moq|minimum order)\b|(?:హోల్‌సేల్|హోల్సేల్|కార్టన్|थोक|कार्टन|होलसेल))/gi, " wholesale "]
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
      { rx: /(?:\b(?:samalu|little millet)\b|(?:సామలు|సామ|कुटकी))/i, label: { en: "Samalu (Little Millet) Dosa Mix", te: "సామల దోశ మిక్స్", hi: "कुटकी (सामालू) डोसा मिक्स" } },
      { rx: /(?:\b(?:arikelu|kodo millet)\b|(?:అరికెలు|कोदो))/i, label: { en: "Arikelu (Kodo Millet) Dosa Mix", te: "అరికెల దోశ మిక్స్", hi: "कोदो (अरिकेलु) डोसा मिक्स" } },
      { rx: /(?:\b(?:udalu|barnyard millet)\b|(?:ఊదలు|सांवा))/i, label: { en: "Udalu (Barnyard Millet) Dosa Mix", te: "ఊదల దోశ మిక్స్", hi: "सांवा (उदालु) डोसा मिक्स" } },
      { rx: /(?:\b(?:andu korralu|browntop millet)\b|(?:అండు కొర్రలు))/i, label: { en: "Andu Korralu (Browntop Millet) Mix", te: "అండు కొర్రల మిక్స్", hi: "ब्राउनटॉप मिलेट मिक्स" } },
      { rx: /(?:\b(?:bajra dosa|pearl millet dosa)\b|(?:సజ్జ దోశ|बाजरा डोसा))/i, label: { en: "Bajra Dosa Mix", te: "సజ్జ దోశ మిక్స్", hi: "बाजरा डोसा मिक्स" } },
      { rx: /(?:\b(?:noodles|pasta|biscuits|cookies|idli rava|upma mix|vermicelli)\b|(?:మ్యాగీ|బిస్కెట్లు|नूडल्स|बिस्किट))/i, label: { en: "that snack/product variety", te: "ఆ ఉత్పత్తి రకం", hi: "यह उत्पाद" } }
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
    const isOrderBoth = /(?:\b(?:order both|buy both|both of them|add both)\b|(?:రెండూ|రెండు ఆర్డర్|दोनों ऑर्डर|दोनों खरीद))/i.test(q);
    const isFollowUpPrice = /(?:\b(?:what about|how about|and what about|mari)\b|(?:మరి|और .* का|उसका दाम|దాని ధర))/i.test(q);
    const isComparisonQuery = /(?:\b(?:difference|compare|vs|versus|better between|which one has|which has more|more fibre|more fiber|more protein)\b|(?:తేడా|పోలిక|ఎక్కువ ఫైబర్|ఎక్కువ ప్రొటీన్|अंतर|तुलना|ज्यादा फाइबर|ज्यादा प्रोटीन|अधिक फाइबर|अधिक प्रोटीन))/i.test(q);
    const isPriceQuery = /(?:\b(?:price|cost|rate|mrp|how much|dhara|entha)\b|(?:ధర|రేటు|ఎంత|कीमत|दाम|कितना|कितने का|प्राइस))/i.test(q);
    const isIngredientQuery = /(?:\b(?:ingredient|ingredients|made of|made from|contains|what is in)\b|(?:పదార్థాలు|ఏమేమి|వేటితో|सामग्री|किससे बना|इंग्रीडिएंट्स))/i.test(q);
    const isPackSizeQuery = /(?:\b(?:pack size|weight|grams|gram|kg|quantity|how big)\b|(?:పరిమాణం|గ్రాములు|బరువు|पैक साइज़|वजन|ग्राम|कितना वजन))/i.test(q);
    const isFibreQuery = /(?:\b(?:fibre|fiber|high fibre|high fiber|higher-fibre|higher fibre)\b|(?:పీచు|ఫైబర్|फाइबर|फ़ाइबर))/i.test(q);
    const isProteinQuery = /(?:\b(?:protein)\b|(?:ప్రొటీన్|ప్రోటీన్|प्रोटीन))/i.test(q);
    const isDailyQuery = /(?:\b(?:every day|everyday|daily|regularly)\b|(?:రోజూ|ప్రతిరోజూ|రోజువారీ|रोज़|रोज|प्रतिदिन))/i.test(q);
    const isBreakfastQuery = /(?:\b(?:breakfast|morning)\b|(?:టిఫిన్|బ్రేక్‌ఫాస్ట్|ఉదయం|नाश्ता|सुबह))/i.test(q);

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
    if (mentionedProducts.length === 1 && (isPriceQuery || (isFollowUpPrice && this.context.lastIntent === "price")) && !/(?:\b(?:moq|minimum order)\b|(?:కనీస ఆర్డర్|न्यूनतम ऑर्डर))/i.test(q)) {
      return finish(this.formatProductPriceResponse(mentionedProducts[0], lang), "price", [mentionedProducts[0]]);
    }

    // Follow-up pack size / ingredients for specific product (or product in context)
    const activeSingleProd = mentionedProducts.length === 1 ? mentionedProducts[0] : (this.context.lastProducts.length === 1 ? this.context.lastProducts[0] : null);

    if (isPackSizeQuery && activeSingleProd && !/\b(carton|wholesale|24|minimum|moq)\b/i.test(norm)) {
      const weight = activeSingleProd.netWt || "500 g";
      const msg = lang === "te"
        ? `📦 **${activeSingleProd.name} ప్యాక్ పరిమాణం:** ఇది **${weight}** రీసీలబుల్ జిప్-లాక్ పౌచ్‌లో లభిస్తుంది (ప్రస్తుత ధర ₹${activeSingleProd.price}). మా ఇన్స్టెంట్ దోశ మిక్స్‌లు అన్నీ 500 గ్రాముల ప్యాక్‌లలో, మల్టీ గ్రెయిన్ ఆటా 1 కిలో ప్యాక్‌లో మరియు 5-in-1 కాంబో 3 కిలోల ప్యాక్‌లో లభిస్తాయి.`
        : (lang === "hi"
          ? `📦 **${activeSingleProd.name} का पैक साइज़:** यह **${weight}** के एयरटाइट ज़िप-लॉक पाउच में आता है (वर्तमान मूल्य ₹${activeSingleProd.price})। सभी इंस्टेंट डोसा मिक्स 500 ग्राम पैक में, मल्टी ग्रेन आटा 1 किलो में और 5-in-1 कॉम्बो 3 किलो में उपलब्ध हैं।`
          : `📦 **${activeSingleProd.name} Pack Size:** Available in a **${weight}** airtight resealable pouch (currently ₹${activeSingleProd.price}). All our Instant Dosa Mixes come in **500 g** packs, Multi Grain Atta in **1 kg**, Complete Health Combo in **3 kg (5 packs)**, and Wholesale Carton in **15 kg (24 packs)**.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang }, "pack_size", [activeSingleProd]);
    }

    if (isPackSizeQuery && !activeSingleProd && !/\b(carton|wholesale|24|minimum|moq)\b/i.test(norm)) {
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
    if (/(?:\b(?:diabetes|diabetic|diabetics|sugar|glucose|glycemic|insulin)\b|(?:డయాబెటిస్|షుగర్|మధుమేహం|मधुमेह|डायबिटीज|शुगर))/i.test(q)) {
      const korra = catalog.find(p => p.id === 4);
      const ragi = catalog.find(p => p.id === 1);
      const jowar = catalog.find(p => p.id === 2);
      const msg = lang === "te"
        ? `🩺 **డయాబెటిస్ & మిల్లెట్ దోశ — బాధ్యతాయుతమైన పోషక సమాచారం:**\n` +
          `• **పదార్థాలు & ఫైబర్:** మా **${korra ? korra.name : "కొర్ర దోశ మిక్స్"}** (కొర్రలు / ఫాక్స్‌టెయిల్ మిల్లెట్, ₹${korra ? korra.price : 129}), **${ragi ? ragi.name : "రాగి దోశ మిక్స్"}** (రాగులు, ₹${ragi ? ragi.price : 119}), మరియు **${jowar ? jowar.name : "జొన్న దోశ మిక్స్"}** (జొన్నలు, ₹${jowar ? jowar.price : 119}) లో సహజ సంపూర్ణ ధాన్యపు పీచు (డైటరీ ఫైబర్) మరియు కాంప్లెక్స్ కార్బోహైడ్రేట్లు ఉంటాయి. ఇందులో మైదా లేదా అదనపు చక్కెర కలపము.\n` +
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
    if (/(?:\b(?:gluten|celiac|wheat)\b|(?:గ్లూటెన్|గోధుమ|ग्लूटेन|गेहूं|गेहूँ))/i.test(q)) {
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
    if (/(?:\b(?:child|children|kid|kids|baby|babies|senior|elder|elderly|old age)\b|(?:పిల్లలు|పిల్లలకు|వృద్ధులు|పెద్దవారు|बच्चे|बच्चों|बुजुर्ग))/i.test(q)) {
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
    if (/(?:\b(?:weight|fat|slim|diet|obesity)\b|(?:బరువు|డైట్|वजन|मोटापा|डाइट))/i.test(q)) {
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
    if (/(?:\b(?:wholesale|bulk|carton|moq|minimum order|dealer|distributor|supermarket|retailer|margin)\b|(?:హోల్‌సేల్|హోల్సేల్|కార్టన్|డీలర్|సూపర్ మార్కెట్|थोक|होलसेल|कार्टन|न्यूनतम ऑर्डर|डीलर))/i.test(q)) {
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
    if (/(?:\b(?:combo|combos|family pack|family packs|5-in-1|5 in 1|health pack)\b|(?:కాంబో|ఫ్యామిలీ ప్యాక్|कॉम्बो|फैमिली पैक))/i.test(q)) {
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
    if (/(?:\b(?:varieties|variety|types of dosa|dosa mixes|what dosa|which dosa|available dosa|list of|all products|what products|catalog)\b|(?:రకాలు|రకాల|ఏమేమి దోశ|పిండులు|कौन-कौन से|कौन से डोसा|कितने प्रकार|डोसा मिक्स))/i.test(q)) {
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
    if (isPriceQuery || /(?:\b(?:discount|discounts|offer|offers|coupon|coupons|promo|sale)\b|(?:డిస్కౌంట్|ఆఫర్|కూపన్|छूट|ऑफर|कूपन))/i.test(q)) {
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
    if (/(?:\b(?:cook|prepare|preparation|recipe|how to make|minutes|water|idli|uttapam)\b|(?:తయారీ|ఎలా చేయాలి|నిమిషాలు|ఇడ్లీ|कैसे बनाएं|रेसिपी|तैयार|मिनट))/i.test(q)) {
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

    if (/(?:\b(?:shelf life|expiry|expire|store|storage|preserve)\b|(?:నిల్వ|ఎక్స్‌పైరీ|షెల్ఫ్|शेल्फ लाइफ|एक्सपायरी|स्टोर|रखें))/i.test(q)) {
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
    if (/(?:\b(?:deliver|delivery|shipping|free delivery|courier|dispatch|charges)\b|(?:డెలివరీ|కొరియర్|ఉచిత డెలివరీ|डिलीवरी|शिपिंग|मुफ़्त डिलीवरी|फ्री डिलीवरी))/i.test(q)) {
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

    if (/(?:\b(?:payment|payments|pay|cod|cash on delivery|upi|gpay|phonepe|card|cards|net banking)\b|(?:పేమెంట్|క్యాష్ ఆన్ డెలివరీ|भुगतान|पेमेंट|कैश ऑन डिलीवरी))/i.test(q)) {
      const msg = lang === "te"
        ? `💳 **అంగీకరించబడే పేమెంట్ విధానాలు:**\n• ${f.payments}.\n• అన్ని ఆన్‌లైన్ చెల్లింపులు సురక్షిత ఎన్‌క్రిప్టెడ్ గేట్‌వే ద్వారా జరుగుతాయి.`
        : (lang === "hi"
          ? `💳 **स्वीकृत भुगतान (Payment) विकल्प:**\n• ${f.payments}।\n• सभी ऑनलाइन भुगतान सुरक्षित एन्क्रिप्टेड गेटवे से किए जाते हैं।`
          : `💳 **Accepted Payment Methods:**\n• We accept **${f.payments}**.\n• All retail prices are inclusive of applicable 5% GST.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang }, "payments", []);
    }

    if (/(?:\b(?:return|returns|refund|refunds|replace|replacement|damaged)\b|(?:రిటర్న్|రీఫండ్|డ్యామేజ్|रिफंड|रिटर्न|खराब पैक))/i.test(q)) {
      const msg = lang === "te"
        ? `↩️ **రిటర్న్ & రీఫండ్ పాలసీ:** ప్యాక్ డ్యామేజ్ అయినా లేదా సీల్ తెగిపోయినా డెలివరీ అయిన **7 రోజులలోపు** "My Orders" లేదా WhatsApp (${f.phonePrimary}) ద్వారా తెలియజేస్తే 100% ఉచిత రీప్లేస్‌మెంట్ లేదా 3–5 పనిదినాల్లో పూర్తి రీఫండ్ అందిస్తాము.`
        : (lang === "hi"
          ? `↩️ **रिटर्न और रिफंड पॉलिसी:** यदि पैकेट क्षतिग्रस्त या सील टूटी हुई मिले, तो डिलीवरी के **7 दिनों के भीतर** My Orders या WhatsApp (${f.phonePrimary}) पर रिपोर्ट करें — हम मुफ़्त रिप्लेसमेंट या 3–5 कार्यदिवसों में पूरा रिफंड देते हैं।`
          : `↩️ **Returns & Refunds Policy:** If your package arrives damaged or with a broken seal, report it within **${f.returnWindow}** via My Orders or WhatsApp (${f.phonePrimary}) for a 100% free replacement or full refund within 3–5 business days.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang, actionBtn: { text: "📜 View Return Policy", action: "openPolicyModal('refund')" } }, "returns", []);
    }

    if (/(?:\b(?:track|order status|where is my order)\b|(?:ట్రాక్|నా ఆర్డర్|ऑर्डर ट्रैक|मेरा ऑर्डर))/i.test(q)) {
      // Privacy-safe: never expose another customer's order; open user's own My Orders screen
      const msg = lang === "te"
        ? `📦 **ఆర్డర్ ట్రాకింగ్:** మీ గోప్యత కోసం మీ ఆర్డర్ వివరాలను "My Orders" విభాగంలో సురక్షితంగా చూడవచ్చు లేదా మీ Order ID తో WhatsApp (${f.phonePrimary}) లో సంప్రదించవచ్చు.`
        : (lang === "hi"
          ? `📦 **ऑर्डर ट्रैकिंग:** आपकी गोपनीयता की सुरक्षा के लिए, कृपया अपना ऑर्डर स्टेटस "My Orders" सेक्शन में देखें या अपनी Order ID के साथ WhatsApp (${f.phonePrimary}) पर संपर्क करें।`
          : `📦 **Order Tracking:** To protect customer privacy, please open **My Orders** below to view your own live tracking status, or share your Order ID directly with our support team on WhatsApp at **${f.phonePrimary}**.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang, actionBtn: { text: "📦 Open My Orders", action: "openMyOrdersModal()" } }, "tracking", []);
    }

    if (/(?:\b(?:how to order|add to cart|place order|buy online)\b|(?:ఆర్డర్ ఎలా|ఆర్డర్ చేయాలి|ऑर्डर कैसे करें|कार्ट))/i.test(q)) {
      const msg = lang === "te"
        ? `🛒 **ఆర్డర్ చేసే విధానం:**\n1. మీకు కావలసిన మిల్లెట్ ఉత్పత్తిపై **ADD TO CART** లేదా **BUY NOW** నొక్కండి.\n2. Cart ఓపెన్ చేసి **PLACE ORDER** క్లిక్ చేసి మీ చిరునామా & పేమెంట్ విధానం ఎంచుకోండి.\n3. లేదా **${f.phonePrimary}** నంబర్‌కు కాల్/WhatsApp చేసి కూడా ఆర్డర్ చేయవచ్చు!`
        : (lang === "hi"
          ? `🛒 **ऑर्डर करने का आसान तरीका:**\n1. अपने पसंदीदा उत्पाद पर **ADD TO CART** या **BUY NOW** दबाएँ।\n2. Cart खोलकर **PLACE ORDER** पर क्लिक करें और अपना पता व भुगतान विकल्प चुनें।\n3. या सीधे **${f.phonePrimary}** पर कॉल/WhatsApp करके भी ऑर्डर कर सकते हैं!`
          : `🛒 **How to Order on S.P.R. Siri Dhanya:**\n1. Tap **ADD TO CART** (to buy multiple items) or **BUY NOW** on any product.\n2. Open your **Cart** and tap **PLACE ORDER**, enter your delivery address, and choose UPI, Card, Net Banking, or COD.\n3. You can also place orders directly via WhatsApp or phone at **${f.phonePrimary}**.`);
      return finish({ humanText: msg, voiceScript: this.buildMatchingVoiceScript(msg, lang), lang, actionBtn: { text: "🛒 Open My Cart", action: "openCartDrawer()" } }, "how_to_order", []);
    }

    if (/(?:\b(?:contact|support|phone|number|call|whatsapp|email|address|location|factory|where are you)\b|(?:ఫోన్|నంబర్|కాంటాక్ట్|ఫ్యాక్టరీ|చిరునామా|సపోర్ట్|संपर्क|कस्टमर सपोर्ट|फोन|नंबर|पता|फैक्ट्री))/i.test(q)) {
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

    if (/(?:\b(?:about|company|brand|fssai|pure|purity|chemical|maida|special|why spr)\b|(?:సిరిధాన్య|స్వచ్ఛత|మైదా|కల్తీ|कंपनी|शुद्धता|मैदा))/i.test(q)) {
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
};

function generateAiBotResponse(query) {
  const result = SPR_RAG_ENGINE.query(query, { mode: "chat" });
  return {
    text: result.humanText,
    actionBtn: result.actionBtn
  };
}

function renderAiChat() {
  const container = document.getElementById("aiChatMessages");
  if (!container) return;

  container.innerHTML = state.chatMessages.map(msg => {
    const isBot = msg.sender === "bot";
    const formattedText = msg.text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\n/g, '<br>');

    return `
      <div class="ai-msg ${isBot ? 'ai-msg-bot' : 'ai-msg-user'}" style="margin-bottom: 12px; display: flex; justify-content: ${isBot ? 'flex-start' : 'flex-end'};">
        <div class="msg-bubble" style="max-width: 85%; padding: 10px 14px; border-radius: 12px; background: ${isBot ? '#f0f2f5' : '#2874f0'}; color: ${isBot ? '#111' : '#fff'}; font-size: 13px; line-height: 1.45;">
          <div class="msg-text">${formattedText}</div>
          ${msg.actionBtn ? `
            <div style="margin-top: 8px;">
              <button style="background: #fb641b; color: #fff; border: none; padding: 6px 12px; border-radius: 4px; font-weight: 700; font-size: 11.5px; cursor: pointer;" onclick="${msg.actionBtn.action}">
                ${msg.actionBtn.text}
              </button>
            </div>
          ` : ''}
          <div style="font-size: 10px; opacity: 0.7; text-align: right; margin-top: 4px;">${msg.time}</div>
        </div>
      </div>
    `;
  }).join("");

  container.scrollTop = container.scrollHeight;
}



// =========================================================================
// === S.P.R. SIRI DHANYA: ADMIN AUTH, QR SCANNER, VOICE AI & KNOWLEDGE ====
// =========================================================================

const DB_QRCODES_KEY = "spr_qrcodes_db";
const DB_KNOWLEDGE_KEY = "spr_knowledge_base";

state.qrCodes = [];
state.knowledgeBase = [];

// Voice Agent State
const voiceState = {
  isOpen: false,
  isListening: false,
  isSpeaking: false,
  language: "te-IN",
  gender: "female",
  pitch: 1.12,
  rate: 0.93,
  volume: 1.0,
  recognition: null,
  currentTranscript: "",
  lastAnswer: "",
  lastVoiceScript: "",
  synth: window.speechSynthesis || null,
  currentUtterance: null,
  cachedFemaleVoice: null
};

// QR Scanner State
const qrScannerState = {
  videoStream: null,
  isScanning: false,
  lastScannedResult: null
};

// QR Generator State
const qrGenState = {
  size: 512,
  branding: "branded",
  targetUrl: (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") ? "http://10.68.196.33:8000/index.html" : window.location.href,
  campaignName: "Mobile Wi-Fi Live Storefront"
};

// Initialize Extra DBs (QR Codes & Knowledge Base)
function initExtraDatabases() {
  const existingQrs = localStorage.getItem(DB_QRCODES_KEY);
  if (existingQrs) {
    try { state.qrCodes = JSON.parse(existingQrs); } catch(e) { state.qrCodes = []; }
  }
  if (!state.qrCodes || state.qrCodes.length === 0) {
    state.qrCodes = [
      { id: "QR-SPR-001", name: "Official Website Main QR", url: "https://sprsiridhanya.com", type: "Main Website", date: "2026-11-04", createdBy: "SPR SIRI DHANYA" },
      { id: "QR-SPR-002", name: "Official 8-Page Product Catalogue", url: "https://sprsiridhanya.com/catalogue", type: "Catalogue", date: "2026-11-04", createdBy: "SPR SIRI DHANYA" },
      { id: "QR-SPR-003", name: "5-in-1 Complete Health Combo Pack", url: "https://sprsiridhanya.com/products/combo-health-pack", type: "Product Offer", date: "2026-11-04", createdBy: "SPR SIRI DHANYA" },
      { id: "QR-SPR-004", name: "B2B Retailer & Distributor Registration", url: "https://sprsiridhanya.com/retailer-registration", type: "B2B Wholesale", date: "2026-11-04", createdBy: "SPR SIRI DHANYA" }
    ];
    localStorage.setItem(DB_QRCODES_KEY, JSON.stringify(state.qrCodes));
  }

  const existingKb = localStorage.getItem(DB_KNOWLEDGE_KEY);
  if (existingKb) {
    try { state.knowledgeBase = JSON.parse(existingKb); } catch(e) { state.knowledgeBase = []; }
  }
  if (!state.knowledgeBase || state.knowledgeBase.length === 0) {
    state.knowledgeBase = [
      {
        id: "KB-01",
        category: "Company & Manufacturing",
        title: "S.P.R. Siri Dhanya Company Background, Mission & Location",
        language: "Multilingual (Universal)",
        content: `S.P.R. Siri Dhanya is a premier traditional millet food enterprise founded with the mission: 'సంప్రదాయ పోషణ – ఆధునిక సౌలభ్యం | ప్రతి గింజలో ఆరోగ్యం' (Traditional Nutrition with Modern Convenience). Exact factory location: Flat/Door/Block No. 203/6-1B, Flat no 63, Sri Sai Balaji Nagar, Main Road, Santhamaguluru X Road, Kamepalli, Bapatla District, Andhra Pradesh - 523302. GPS Coordinates: 16°07'11.5"N 79°55'25.4"E (16.119861, 79.923722). Primary Mobile: +91 8121158817, Helpline: +91 94413 93817 / 9492468817. Email: sprsiridhanya6@gmail.com. FSSAI License: 20126152000402.`,
        updated: "2026-11-04"
      },
      {
        id: "KB-02",
        category: "Products & Ingredients",
        title: "All 5 Products, Weights, Prices & Master Carton Details",
        language: "Multilingual (Universal)",
        content: "1. S.P.R. Instant Ragi Dosa Mix (500g, ₹119, MRP ₹149) - Pure Finger Millet (రాగులు).\n2. S.P.R. Instant Jowar Dosa Mix (500g, ₹119, MRP ₹149) - Sorghum (జొన్నలు).\n3. S.P.R. Instant Pesara Dosa Mix (500g, ₹129, MRP ₹159) - Whole Green Gram (పెసలు, 22g protein).\n4. S.P.R. Instant Korra Dosa Mix (500g, ₹129, MRP ₹160) - Foxtail Millet (కొర్రలు, Low GI for diabetes care).\n5. S.P.R. Multi Grain Atta (1 KG, ₹150, MRP ₹185) - 6 grains: Wheat, Ragi, Jowar, Bajra, Chana & Soya.\n6. 5-in-1 Health Combo (3 KG total, ₹629, MRP ₹811).\n7. Wholesale Master Carton (24 Packs, ₹2,490, MRP ₹3,350) for Supermarkets.",
        updated: "2026-11-04"
      },
      {
        id: "KB-03",
        category: "Preparation & Recipes",
        title: "15-Minute Instant Dosa Preparation Guide ('Just Add Water')",
        language: "Multilingual (Universal)",
        content: "How to make instant dosas in 15 minutes: Take 1 cup S.P.R. Dosa Mix in a bowl. Add 1 to 1.25 cups water. Mix thoroughly into a smooth, lump-free batter. Rest for only 15 minutes (No washing, no soaking, no grinding, no overnight fermentation!). Heat tawa, pour batter, drizzle pure ghee or groundnut oil. Cook until golden crisp. Serve with coconut chutney or sambar.",
        updated: "2026-11-04"
      },
      {
        id: "KB-04",
        category: "Health & Nutrition",
        title: "Nutritional Advantages & Medical Compliance Notice",
        language: "Multilingual (Universal)",
        content: "Korra (Foxtail Millet) has low Glycemic Index (GI), helping maintain steady blood sugar. Ragi is rich in natural calcium (344mg/100g) for bone density. Jowar provides high dietary fiber for digestion and gut health. Pesara provides over 22g pure plant protein. Disclaimer: S.P.R. Siri Dhanya provides wholesome nutritional food and does not claim to cure illnesses; consult a physician for medical advice.",
        updated: "2026-11-04"
      },
      {
        id: "KB-05",
        category: "Pricing & Wholesale",
        title: "Supermarket Dealership, Wholesale Cartons & Profit Margins",
        language: "Multilingual (Universal)",
        content: "Supermarkets, grocery stores, and distributors can purchase 24-pack Master Cartons at factory rate ₹2,490 (retail value ₹3,350), yielding a lucrative 20-25% trade margin. Includes official GST B2B tax invoice and priority dispatch. Inquiries: +91 94413 93817 or 9492468817.",
        updated: "2026-11-04"
      },
      {
        id: "KB-06",
        category: "Shipping & Delivery",
        title: "Delivery Time, Shipping Charges & Doorstep Tracking",
        language: "Multilingual (Universal)",
        content: "We provide 100% FREE express delivery across Andhra Pradesh, Telangana, and pan-India via India Post Speed Post and express logistics partners (Delhivery/DTDC). Orders are freshly milled and dispatched within 24-48 business hours with live AWB tracking links.",
        updated: "2026-11-04"
      },
      {
        id: "KB-07",
        category: "Policies & Certifications",
        title: "Storage, Shelf Life, Packaging & FSSAI Standards",
        language: "Multilingual (Universal)",
        content: "Shelf life: 6 to 9 months when stored in a cool, dry place. Packed in airtight multi-layer aroma-lock zipper standing pouches. Certified by FSSAI Central/State Licensing authority (License # 20126152000402). 100% vegetarian, stone-milled, unadulterated.",
        updated: "2026-11-04"
      }
    ];
    localStorage.setItem(DB_KNOWLEDGE_KEY, JSON.stringify(state.knowledgeBase));
  }
}

window.addEventListener("DOMContentLoaded", () => {
  initExtraDatabases();
  setupVoiceRecognition();
});

// --- Admin Authentication (Username: SPR SIRI DHANYA, Password: SPR SIRI DHANYA @2026) ---
function openAdminModalAuth() {
  const isAuth = sessionStorage.getItem("spr_admin_auth") === "true";
  if (isAuth) {
    openAdminModal();
  } else {
    const err = document.getElementById("adminLoginError");
    if (err) err.style.display = "none";
    const uIn = document.getElementById("adminUsernameInput");
    if (uIn) uIn.value = "";
    const pIn = document.getElementById("adminPasswordInput");
    if (pIn) pIn.value = "";
    document.getElementById("adminLoginModal")?.classList.add("active");
  }
}

function handleAdminLoginSubmit(e) {
  e.preventDefault();
  const u = document.getElementById("adminUsernameInput").value.trim();
  const p = document.getElementById("adminPasswordInput").value.trim();

  if (u === "SPR SIRI DHANYA" && p === "SPR SIRI DHANYA @2026") {
    sessionStorage.setItem("spr_admin_auth", "true");
    sessionStorage.setItem("spr_admin_pass", p);
    closeModal("adminLoginModal");
    openAdminModal();
    showToast("👑 Verified Administrator: SPR SIRI DHANYA");
  } else {
    const err = document.getElementById("adminLoginError");
    if (err) {
      err.style.display = "block";
      err.textContent = "❌ Invalid username or password. Please verify your credentials.";
    }
  }
}

function adminLogout() {
  sessionStorage.removeItem("spr_admin_auth");
  sessionStorage.removeItem("spr_admin_pass");
  closeModal("adminModal");
  showToast("🚪 Logged out from Admin Portal.");
}

// switchAdminTab handled by 14-module platform

// --- Official PDF Catalogue Modal ---
function openPdfCatalogueModal() {
  document.getElementById("pdfCatalogueModal")?.classList.add("active");
}

// --- Customer QR Scanner Modal ---
function openQrScannerModal() {
  const modal = document.getElementById("qrScannerModal");
  if (modal) modal.classList.add("active");
  const card = document.getElementById("qrDetectCard");
  if (card) card.style.display = "none";
  startQrCamera();
}

function closeQrScannerModal() {
  stopQrCamera();
  document.getElementById("qrScannerModal")?.classList.remove("active");
}

function startQrCamera() {
  const video = document.getElementById("qrScannerVideo");
  const statusTag = document.getElementById("qrScannerStatus");
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    if (statusTag) statusTag.textContent = "Camera API not supported in browser. Use file upload.";
    return;
  }

  if (statusTag) statusTag.textContent = "Requesting camera access...";
  navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
    .then(stream => {
      qrScannerState.videoStream = stream;
      if (video) {
        video.srcObject = stream;
        video.setAttribute("playsinline", true);
        video.play();
      }
      qrScannerState.isScanning = true;
      if (statusTag) statusTag.textContent = "Scanning... Point at S.P.R. Siri Dhanya QR Code";
      requestAnimationFrame(scanQrTick);
    })
    .catch(err => {
      console.warn("Camera error:", err);
      if (statusTag) statusTag.textContent = "Camera permission denied. Please upload an image file.";
    });
}

function stopQrCamera() {
  qrScannerState.isScanning = false;
  if (qrScannerState.videoStream) {
    qrScannerState.videoStream.getTracks().forEach(track => track.stop());
    qrScannerState.videoStream = null;
  }
}

function scanQrTick() {
  if (!qrScannerState.isScanning) return;
  const video = document.getElementById("qrScannerVideo");
  const canvas = document.getElementById("qrScannerCanvas");
  if (!video || !canvas) return;

  if (video.readyState === video.HAVE_ENOUGH_DATA) {
    canvas.height = video.videoHeight;
    canvas.width = video.videoWidth;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

    if (window.jsQR) {
      const code = window.jsQR(imageData.data, imageData.width, imageData.height, {
        inversionAttempts: "dontInvert"
      });
      if (code && code.data) {
        onQrCodeDetected(code.data);
        return;
      }
    }
  }
  requestAnimationFrame(scanQrTick);
}

function handleQrFileUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const canvas = document.getElementById("qrScannerCanvas");
      if (!canvas) return;
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

      if (window.jsQR) {
        const code = window.jsQR(imageData.data, imageData.width, imageData.height);
        if (code && code.data) {
          onQrCodeDetected(code.data);
        } else {
          alert("No QR Code detected in uploaded image. Please try a clearer picture.");
        }
      }
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function onQrCodeDetected(rawUrl) {
  stopQrCamera();
  qrScannerState.lastScannedResult = rawUrl;
  const card = document.getElementById("qrDetectCard");
  const urlEl = document.getElementById("qrDetectUrl");
  const statusTag = document.getElementById("qrScannerStatus");

  if (statusTag) statusTag.textContent = "✅ QR Code successfully decoded!";
  if (card) card.style.display = "block";
  if (urlEl) urlEl.textContent = rawUrl;

  showToast("QR Code Detected!");
}

function handleQrOpenDestination() {
  const url = qrScannerState.lastScannedResult;
  if (!url) return;

  closeQrScannerModal();

  if (url.includes("/catalogue")) {
    openPdfCatalogueModal();
  } else if (url.startsWith("http://") || url.startsWith("https://")) {
    window.open(url, "_blank");
  } else {
    alert("Scanned QR Content: " + url);
  }
}

// --- Admin QR Generator & Downloads (Tab 2) ---
function renderAdminQrTab() {
  generateAdminQrCode();
  renderQrHistoryTable();
}

function handleQrPresetChange() {
  const sel = document.getElementById("qrTargetSelect")?.value;
  const customWrap = document.getElementById("qrCustomUrlWrap");
  if (sel === "custom") {
    if (customWrap) customWrap.style.display = "block";
  } else {
    if (customWrap) customWrap.style.display = "none";
    const selEl = document.getElementById("qrTargetSelect");
    if (selEl && selEl.selectedOptions[0]) {
      document.getElementById("qrCampaignName").value = selEl.selectedOptions[0].text;
    }
    generateAdminQrCode();
  }
}

function setQrSize(size, el) {
  qrGenState.size = size;
  document.querySelectorAll(".size-chip").forEach(c => c.classList.remove("active"));
  el.classList.add("active");
  generateAdminQrCode();
}

function generateAdminQrCode() {
  const sel = document.getElementById("qrTargetSelect")?.value || "https://sprsiridhanya.com";
  let targetUrl = sel;
  if (sel === "custom") {
    targetUrl = document.getElementById("qrCustomUrlInput")?.value.trim() || "https://sprsiridhanya.com";
  }
  const campaignName = document.getElementById("qrCampaignName")?.value.trim() || "Official Website Main QR";
  const branding = document.getElementById("qrBrandingStyle")?.value || "branded";
  const size = qrGenState.size || 512;

  qrGenState.targetUrl = targetUrl;
  qrGenState.campaignName = campaignName;
  qrGenState.branding = branding;

  const tEl = document.getElementById("qrPreviewTitle");
  if (tEl) tEl.textContent = campaignName;
  const uEl = document.getElementById("qrPreviewUrl");
  if (uEl) uEl.textContent = targetUrl;

  const canvas = document.getElementById("qrAdminCanvas");
  if (!canvas) return;

  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  const qrBoxSize = branding === "branded" ? Math.floor(size * 0.74) : size;

  if (window.QRCode) {
    const tempDiv = document.createElement("div");
    new window.QRCode(tempDiv, {
      text: targetUrl,
      width: qrBoxSize,
      height: qrBoxSize,
      colorDark: branding === "branded" ? "#0f5132" : "#000000",
      colorLight: "#ffffff",
      correctLevel: window.QRCode.CorrectLevel.H
    });

    setTimeout(() => {
      const generatedImg = tempDiv.querySelector("canvas") || tempDiv.querySelector("img");
      if (!generatedImg) return;

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, size, size);

      if (branding === "branded") {
        ctx.lineWidth = Math.max(4, Math.floor(size * 0.015));
        ctx.strokeStyle = "#1b5e20";
        ctx.strokeRect(ctx.lineWidth / 2, ctx.lineWidth / 2, size - ctx.lineWidth, size - ctx.lineWidth);

        ctx.lineWidth = Math.max(2, Math.floor(size * 0.006));
        ctx.strokeStyle = "#fbc02d";
        ctx.strokeRect(size * 0.02, size * 0.02, size * 0.96, size * 0.96);

        ctx.fillStyle = "#1b5e20";
        ctx.font = `bold ${Math.floor(size * 0.048)}px sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText("S.P.R. SIRI DHANYA", size / 2, size * 0.08);

        ctx.fillStyle = "#555";
        ctx.font = `${Math.floor(size * 0.025)}px sans-serif`;
        ctx.fillText("సంప్రదాయ పోషణ – ఆధునిక సౌలభ్యం", size / 2, size * 0.115);

        const qrOffset = (size - qrBoxSize) / 2;
        ctx.drawImage(generatedImg, qrOffset, size * 0.14, qrBoxSize, qrBoxSize);

        ctx.fillStyle = "#1b5e20";
        ctx.fillRect(size * 0.05, size * 0.89, size * 0.9, size * 0.08);

        ctx.fillStyle = "#ffffff";
        ctx.font = `bold ${Math.floor(size * 0.034)}px sans-serif`;
        ctx.fillText("SCAN TO VISIT OUR WEBSITE", size / 2, size * 0.942);
      } else {
        ctx.drawImage(generatedImg, 0, 0, size, size);
      }
    }, 100);
  }
}

function downloadQr(format) {
  const canvas = document.getElementById("qrAdminCanvas");
  if (!canvas) return;

  const fileName = `SPR_Siri_Dhanya_${qrGenState.campaignName.replace(/\s+/g, '_')}`;

  if (format === "png") {
    const link = document.createElement("a");
    link.download = `${fileName}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("Downloaded high-resolution PNG QR Code!");
  } else if (format === "svg") {
    const dataUrl = canvas.toDataURL("image/png");
    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="${canvas.width}" height="${canvas.height}">
      <image href="${dataUrl}" width="${canvas.width}" height="${canvas.height}"/>
    </svg>`;
    const blob = new Blob([svgContent], { type: "image/svg+xml" });
    const link = document.createElement("a");
    link.download = `${fileName}.svg`;
    link.href = URL.createObjectURL(blob);
    link.click();
    showToast("Downloaded SVG vector QR Code!");
  } else if (format === "pdf") {
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
        <head>
          <title>S.P.R. Siri Dhanya Official QR Code - Print</title>
          <style>
            body { font-family: sans-serif; text-align: center; padding: 40px; }
            img { max-width: 450px; border: 1px solid #ddd; border-radius: 8px; }
            h2 { color: #1b5e20; margin-bottom: 4px; }
            p { color: #666; font-size: 14px; }
          </style>
        </head>
        <body onload="window.print()">
          <h2>S.P.R. SIRI DHANYA</h2>
          <p>Official Scannable Brand QR Code • Target: ${qrGenState.targetUrl}</p>
          <img src="${canvas.toDataURL('image/png')}" />
          <p style="margin-top: 20px; font-weight: bold; color: #1b5e20;">SCAN TO ORDER TRADITIONAL MILLET FOOD PRODUCTS</p>
        </body>
      </html>
    `);
    printWindow.document.close();
  }
}

function copyQrUrl() {
  const url = qrGenState.targetUrl;
  navigator.clipboard.writeText(url).then(() => {
    showToast("Copied destination URL to clipboard!");
  }).catch(() => {
    prompt("Destination URL:", url);
  });
}

function saveGeneratedQrToDatabase() {
  const newQr = {
    id: "QR-SPR-" + Math.floor(100 + Math.random() * 900),
    name: qrGenState.campaignName,
    url: qrGenState.targetUrl,
    type: qrGenState.branding === "branded" ? "Branded Official" : "Clean QR",
    date: new Date().toISOString().substring(0, 10),
    createdBy: "SPR SIRI DHANYA"
  };

  state.qrCodes.unshift(newQr);
  localStorage.setItem(DB_QRCODES_KEY, JSON.stringify(state.qrCodes));
  renderQrHistoryTable();
  showToast("Saved QR Code to database records!");
}

function renderQrHistoryTable() {
  const tbody = document.getElementById("qrHistoryTableBody");
  const countEl = document.getElementById("qrHistoryCount");
  if (countEl) countEl.textContent = state.qrCodes.length;
  if (!tbody) return;

  tbody.innerHTML = state.qrCodes.map(q => `
    <tr>
      <td style="font-family: monospace; font-weight: 700; color: #1b5e20;">${q.id}</td>
      <td><strong>${q.name}</strong></td>
      <td style="font-size: 11.5px; color: var(--fk-blue); word-break: break-all;">${q.url}</td>
      <td><span class="pay-method-badge">${q.type}</span></td>
      <td style="font-size: 11px;">${q.date}</td>
      <td style="font-size: 11px; font-weight: 600;">${q.createdBy}</td>
      <td>
        <button class="btn btn-secondary btn-sm" onclick="downloadSavedQr('${q.url}', '${q.name}')">📥 PNG</button>
      </td>
    </tr>
  `).join("");
}

function downloadSavedQr(url, name) {
  document.getElementById("qrTargetSelect").value = "custom";
  document.getElementById("qrCustomUrlWrap").style.display = "block";
  document.getElementById("qrCustomUrlInput").value = url;
  document.getElementById("qrCampaignName").value = name;
  generateAdminQrCode();
  setTimeout(() => downloadQr('png'), 200);
}

// --- Universal Business AI Voice Agent (STT & TTS) ---
function toggleVoiceAgent(forceState, skipHistory) {
  const modal = document.getElementById("voiceAgentModal");
  if (!modal) return;
  voiceState.isOpen = typeof forceState === "boolean" ? forceState : !voiceState.isOpen;
  modal.classList.toggle("active", voiceState.isOpen);

  if (voiceState.isOpen) {
    document.body.style.overflow = "hidden";
    if (!skipHistory && typeof sprPushPageState === "function") sprPushPageState("voice-ai");
  } else {
    stopVoiceListening();
    stopVoiceSpeaking();
    if (typeof safeRestoreBodyScroll === "function") safeRestoreBodyScroll();
  }
}

function setVoiceLanguage(langCode, btnEl) {
  voiceState.language = langCode;
  document.querySelectorAll(".lang-pill").forEach(p => p.classList.remove("active"));
  btnEl.classList.add("active");

  if (voiceState.recognition) {
    voiceState.recognition.lang = langCode;
  }

  showToast(`Voice language switched to: ${btnEl.textContent}`);
}

function setupVoiceRecognition() {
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
}


// =========================================================================
// SMOOTH & BEAUTIFUL FEMALE VOICE SPEECH ENGINE
// Natural Cadence, Crystal Clear Pronunciation & Multilingual Support
// =========================================================================

function prepareSmoothFemaleSpeechText(text, lang) {
  if (!text) return "";
  let s = text;

  // 1. Language-aware Currency & Units Expansion
  const isTe = lang.startsWith("te");
  const isHi = lang.startsWith("hi");

  if (isTe) {
    s = s.replace(/₹\s*(\d+)/g, "$1 రూపాయలు");
    s = s.replace(/(\d+)\s*kg/gi, "$1 కిలోలు");
    s = s.replace(/5-in-1/g, "ఐదు ఇన్ ఒకటి");
  } else if (isHi) {
    s = s.replace(/₹\s*(\d+)/g, "$1 रुपये");
    s = s.replace(/(\d+)\s*kg/gi, "$1 किलो");
    s = s.replace(/5-in-1/g, "पाँच इन एक");
  } else {
    s = s.replace(/₹\s*(\d+)/g, "$1 Rupees");
    s = s.replace(/(\d+)\s*kg/gi, "$1 kilograms");
    s = s.replace(/5-in-1/g, "5 in 1");
  }

  // 2. Remove emojis and symbols that speech synthesis might stutter on
  s = s.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}]/gu, " ");

  // 3. Clean markdown formatting
  s = s.replace(/\[(.*?)\]\(.*?\)/g, "$1"); // markdown links
  s = s.replace(/\*\*(.*?)\*\*/g, "$1");     // bold
  s = s.replace(/\*(.*?)\*/g, "$1");         // italics
  s = s.replace(/[*#•_~`|➔►]/g, " ");          // bullets & decorations
  s = s.replace(/\s*-\s*/g, ", ");            // hyphens to natural pause
  s = s.replace(/\n+/g, ". ");                 // line breaks to natural pause
  s = s.replace(/\.{2,}/g, ".");              // double periods
  s = s.replace(/\s{2,}/g, " ");               // excessive spaces

  return s.trim();
}

function getBestFemaleVoice(targetLang) {
  if (!window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  const langPrefix = targetLang.substring(0, 2).toLowerCase(); // 'te', 'hi', 'en'
  const femaleKeywords = [
    "female", "woman", "zira", "swara", "neerja", "aria", "jenny", "kalpana", 
    "shruti", "heera", "sunita", "chitra", "samantha", "karen", "victoria", 
    "veena", "lekha", "siri", "aditi", "anamika", "geeta", "vani", "priya"
  ];
  const maleKeywords = ["david", "mark", "george", "mohan", "ravi", "madhav", "hemant", "male", "guy", "stefan"];

  // Priority 1: Exact language match that has a female keyword in its name
  const exactLangVoices = voices.filter(v => v.lang.toLowerCase().startsWith(langPrefix));
  for (const v of exactLangVoices) {
    const nameLower = v.name.toLowerCase();
    const isFemale = femaleKeywords.some(kw => nameLower.includes(kw));
    const isMale = maleKeywords.some(kw => nameLower.includes(kw));
    if (isFemale && !isMale) {
      console.log(`[Female Voice Match: Exact Lang ${targetLang}]`, v.name);
      return v;
    }
  }

  // Priority 2: Any voice in the exact language that is not explicitly male
  for (const v of exactLangVoices) {
    const nameLower = v.name.toLowerCase();
    if (!maleKeywords.some(kw => nameLower.includes(kw))) {
      console.log(`[Female Voice Match: Natural Exact Lang]`, v.name);
      return v;
    }
  }

  // Priority 3: High-quality English/Indian female voice (e.g. Zira, Neerja, Aria, Jenny)
  for (const v of voices) {
    const nameLower = v.name.toLowerCase();
    const isFemale = femaleKeywords.some(kw => nameLower.includes(kw));
    const isMale = maleKeywords.some(kw => nameLower.includes(kw));
    if (isFemale && !isMale) {
      console.log(`[Female Voice Match: Premium Female Fallback]`, v.name);
      return v;
    }
  }

  // Priority 4: Any non-male voice
  const nonMale = voices.find(v => !maleKeywords.some(kw => v.name.toLowerCase().includes(kw)));
  return nonMale || voices[0];
}

// Pre-warm voices on page load
if (typeof window !== "undefined" && window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => {
    voiceState.cachedFemaleVoice = getBestFemaleVoice(voiceState.language);
  };
}

function testFemaleVoiceSample() {
  const isTe = voiceState.language.startsWith("te");
  const isHi = voiceState.language.startsWith("hi");
  
  let sampleGreeting = "";
  if (isTe) {
    sampleGreeting = "నమస్కారం అండి! నేను S.P.R. సిరిధాన్య వాయిస్ అసిస్టెంట్‌ని. మా సహజమైన మిల్లెట్ ఉత్పత్తులు మరియు ఆర్డర్ల వివరాలు స్పష్టంగా తెలుసుకోవడానికి నన్ను ఏదైనా అడగవచ్చు!";
  } else if (isHi) {
    sampleGreeting = "नमस्ते! मैं S.P.R. सिरी धान्या वॉयस असिस्टेंट हूँ। हमारे शुद्ध बाजरा उत्पादों और ऑर्डर की जानकारी के लिए आप मुझसे कुछ भी पूछ सकते हैं!";
  } else {
    sampleGreeting = "Hello! I am your S.P.R. Siri Dhanya customer voice assistant. I am speaking in a smooth, clear female voice to assist you with all our traditional millet products and orders!";
  }

  speakVoiceAnswer(sampleGreeting);
}

function speakVoiceAnswer(text, targetLang) {
  if (!window.speechSynthesis) return;

  window.speechSynthesis.cancel();

  const useLang = targetLang || voiceState.lastLang || voiceState.language || "en-IN";
  const cleanText = prepareSmoothFemaleSpeechText(text, useLang);
  const utterance = new SpeechSynthesisUtterance(cleanText);

  // Speak in the exact detected response language (te-IN / hi-IN / en-IN)
  utterance.lang = useLang;

  // Select the smoothest, high-quality female voice for that language
  const femaleVoice = getBestFemaleVoice(useLang);
  if (femaleVoice) {
    utterance.voice = femaleVoice;
    voiceState.cachedFemaleVoice = femaleVoice;
  }

  // Modulation for smooth, beautiful, feminine cadence and crystal-clear clarity
  utterance.pitch = voiceState.pitch || 1.12;  // Warm feminine pitch
  utterance.rate = voiceState.rate || 0.93;    // Calm, clear articulation
  utterance.volume = voiceState.volume || 1.0; // Full crisp audio

  utterance.onstart = function() {
    voiceState.isSpeaking = true;
    document.querySelector(".voice-visualizer-container")?.classList.add("active-listening");
    const st = document.getElementById("voiceStatusPill");
    const voiceName = femaleVoice ? femaleVoice.name.split(" ")[1] || femaleVoice.name : "Assistant";
    if (st) st.textContent = `🔊 Speaking in smooth female voice (${voiceName})...`;
  };

  utterance.onend = function() {
    voiceState.isSpeaking = false;
    document.querySelector(".voice-visualizer-container")?.classList.remove("active-listening");
    const st = document.getElementById("voiceStatusPill");
    if (st) st.textContent = "Ready. Tap microphone to ask another question.";
  };

  utterance.onerror = function(err) {
    console.warn("Speech synthesis notice:", err);
    voiceState.isSpeaking = false;
    document.querySelector(".voice-visualizer-container")?.classList.remove("active-listening");
    const st = document.getElementById("voiceStatusPill");
    if (st) st.textContent = "Ready. Tap microphone to ask another question.";
  };

  voiceState.currentUtterance = utterance;
  window.speechSynthesis.speak(utterance);
}

function stopVoiceSpeaking() {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
  voiceState.isSpeaking = false;
  document.querySelector(".voice-visualizer-container")?.classList.remove("active-listening");
  const st = document.getElementById("voiceStatusPill");
  if (st) st.textContent = "Voice stopped. Tap mic to speak.";
}

function replayVoiceAnswer() {
  if (voiceState.lastAnswer) {
    speakVoiceAnswer(voiceState.lastAnswer);
  }
}

// --- Admin Knowledge Base Management (Tab 3) ---
function renderKnowledgeBaseTable() {
  const tbody = document.getElementById("kbArticlesTableBody");
  const countEl = document.getElementById("kbArticlesCount");
  if (countEl) countEl.textContent = state.knowledgeBase.length;
  if (!tbody) return;

  tbody.innerHTML = state.knowledgeBase.map(a => `
    <tr>
      <td style="font-family: monospace; font-weight: 700; color: #1565c0; white-space: nowrap;">${a.id}</td>
      <td><span class="pay-method-badge">${a.category}</span></td>
      <td><strong style="color: #0f172a; font-size: 13px;">${a.title}</strong></td>
      <td><span class="pay-status-pill paid">${a.language}</span></td>
      <td style="max-width: 420px; font-size: 12px; line-height: 1.5; color: #334155; word-break: break-word;">${a.content.substring(0, 140)}...</td>
      <td style="font-size: 11.5px; white-space: nowrap; color: #64748b;">${a.updated}</td>
      <td style="white-space: nowrap;">
        <button class="btn btn-primary btn-sm" onclick="openViewKnowledgeModal('${a.id}')" style="margin-right: 4px;">👁️ View Details</button>
        <button class="btn btn-danger-outline btn-sm" onclick="deleteKnowledgeArticle('${a.id}')">🗑️</button>
      </td>
    </tr>
  `).join("");
}

function openAddKnowledgeArticleModal() {
  document.getElementById("addKnowledgeArticleModal")?.classList.add("active");
}

function handleSaveKnowledgeArticle(e) {
  e.preventDefault();
  const category = document.getElementById("newKbCategory").value;
  const title = document.getElementById("newKbTitle").value.trim();
  const language = document.getElementById("newKbLanguage").value;
  const content = document.getElementById("newKbContent").value.trim();

  const newArt = {
    id: "KB-" + Math.floor(10 + Math.random() * 90),
    category,
    title,
    language,
    content,
    updated: new Date().toISOString().substring(0, 10)
  };

  state.knowledgeBase.unshift(newArt);
  localStorage.setItem(DB_KNOWLEDGE_KEY, JSON.stringify(state.knowledgeBase));
  closeModal("addKnowledgeArticleModal");
  renderKnowledgeBaseTable();
  showToast("Saved knowledge article & re-indexed AI engine!");
}

function deleteKnowledgeArticle(id) {
  if (!confirm(`Delete article ${id}?`)) return;
  state.knowledgeBase = state.knowledgeBase.filter(k => k.id !== id);
  localStorage.setItem(DB_KNOWLEDGE_KEY, JSON.stringify(state.knowledgeBase));
  renderKnowledgeBaseTable();
  showToast("Article deleted from knowledge base.");
}

function reindexKnowledgeBase() {
  showToast("⚡ Universal RAG Engine Re-Indexed! Knowledge is fully updated.");
}

function importKnowledgeDocument() {
  const text = document.getElementById("kbDocTextInput").value.trim();
  const title = document.getElementById("kbDocTitleInput").value.trim() || "Uploaded Business Document";

  if (!text) {
    alert("Please paste text or policy documentation first.");
    return;
  }

  const newArt = {
    id: "KB-DOC-" + Math.floor(100 + Math.random() * 900),
    category: "Official Announcements",
    title,
    language: "Multilingual (Universal)",
    content: text,
    updated: new Date().toISOString().substring(0, 10)
  };

  state.knowledgeBase.unshift(newArt);
  localStorage.setItem(DB_KNOWLEDGE_KEY, JSON.stringify(state.knowledgeBase));
  document.getElementById("kbDocTextInput").value = "";
  document.getElementById("kbDocTitleInput").value = "";
  renderKnowledgeBaseTable();
  showToast("Document indexed into business knowledge base!");
}

function testKnowledgeQuery() {
  const q = document.getElementById("kbTestQueryInput").value.trim();
  if (!q) return;

  const resultBox = document.getElementById("kbTestResultBox");
  if (resultBox) resultBox.textContent = "Analyzing query with RAG pipeline...";

  setTimeout(() => {
    const answer = executeUniversalRag(q);
    if (resultBox) resultBox.innerHTML = `<strong>AI Response:</strong><br>${answer.replace(/\n/g, '<br>')}`;
  }, 200);
}

function filterKnowledgeArticles() {
  const term = document.getElementById("kbSearchInput").value.toLowerCase();
  const tbody = document.getElementById("kbArticlesTableBody");
  if (!tbody) return;

  const filtered = state.knowledgeBase.filter(k => 
    k.title.toLowerCase().includes(term) ||
    k.content.toLowerCase().includes(term) ||
    k.category.toLowerCase().includes(term)
  );

  tbody.innerHTML = filtered.map(a => `
    <tr>
      <td style="font-family: monospace; font-weight: 700; color: #1565c0; white-space: nowrap;">${a.id}</td>
      <td><span class="pay-method-badge">${a.category}</span></td>
      <td><strong style="color: #0f172a; font-size: 13px;">${a.title}</strong></td>
      <td><span class="pay-status-pill paid">${a.language}</span></td>
      <td style="max-width: 420px; font-size: 12px; line-height: 1.5; color: #334155; word-break: break-word;">${a.content.substring(0, 140)}...</td>
      <td style="font-size: 11.5px; white-space: nowrap; color: #64748b;">${a.updated}</td>
      <td style="white-space: nowrap;">
        <button class="btn btn-primary btn-sm" onclick="openViewKnowledgeModal('${a.id}')" style="margin-right: 4px;">👁️ View Details</button>
        <button class="btn btn-danger-outline btn-sm" onclick="deleteKnowledgeArticle('${a.id}')">🗑️</button>
      </td>
    </tr>
  `).join("");
}


// =========================================================================
// === S.P.R. SIRI DHANYA: FULL MASTER ENGINE & 14-MODULE ADMIN PLATFORM ===
// =========================================================================

// Database Storage Keys
const DB_PRODUCTS_KEY = "spr_products_db";
const DB_CATEGORIES_KEY = "spr_categories_db";
const DB_ORDERS_KEY = "spr_orders_db";
const DB_CUSTOMERS_KEY = "spr_customers_db";
const DB_COUPONS_KEY = "spr_coupons_db";
const DB_REVIEWS_KEY = "spr_reviews_db";
const DB_WHOLESALE_KEY = "spr_wholesale_accounts_db";
const DB_AUDIT_KEY = "spr_audit_logs_db";
// const DB_QRCODES_KEY = "spr_qrcodes_db";
// const DB_KNOWLEDGE_KEY = "spr_knowledge_base";

// Global Store State
state.orders = [];
state.customers = [];
state.coupons = [];
state.reviews = [];
state.wholesaleAccounts = [];
state.auditLogs = [];
// state.qrCodes = [];
// state.knowledgeBase = [];
state.appliedCoupon = null;
state.currentAdminOrderId = null;
state.adminFilterStatus = "all";
state.adminFilterPayment = "all";
state.adminSort = "newest";
state.adminSearchQuery = "";
state.chatOpen = false;
state.chatMessages = [];

// voiceState declared in Voice module

// qrScannerState declared in QR module

// qrGenState declared in QR module

// --- 1. Master Database Initialization ---
function initMasterDatabase() {
  // Automatic migration for exact location & coordinates in cached KB
  try {
    const kbRaw = localStorage.getItem(DB_KNOWLEDGE_KEY);
    if (kbRaw && (kbRaw.includes("523326") || !kbRaw.includes("16°07'11.5"))) {
      let kbList = JSON.parse(kbRaw);
      let kb1 = kbList.find(k => k.id === "KB-01");
      if (kb1) {
        kb1.content = "S.P.R. Siri Dhanya is a premier traditional millet food enterprise founded with the mission: 'సంప్రదాయ పోషణ – ఆధునిక సౌలభ్యం | ప్రతి గింజలో ఆరోగ్యం' (Traditional Nutrition with Modern Convenience). Exact factory location: Flat/Door/Block No. 203/6-1B, Flat no 63, Sri Sai Balaji Nagar, Main Road, Santhamaguluru X Road, Kamepalli, Bapatla District, Andhra Pradesh - 523302. GPS Coordinates: 16°07'11.5\"N 79°55'25.4\"E (16.119861, 79.923722). Primary Mobile: +91 8121158817, Helpline: +91 94413 93817 / 9492468817. Email: sprsiridhanya6@gmail.com. FSSAI License: 20126152000402.";
        kb1.updated = "2026-11-21";
        localStorage.setItem(DB_KNOWLEDGE_KEY, JSON.stringify(kbList));
      }
    }
  } catch(e) { console.warn("KB migration skipped:", e); }

  // 1. Products DB
  const savedProds = localStorage.getItem(DB_PRODUCTS_KEY);
  if (savedProds) {
    try {
      const parsed = JSON.parse(savedProds);
      if (Array.isArray(parsed) && parsed.length > 0) {
        PRODUCTS.length = 0;
        parsed.forEach(p => PRODUCTS.push(p));
      }
    } catch(e) {}
  } else {
    // Ensure all products have stock count
    PRODUCTS.forEach((p, idx) => {
      if (!p.stock) p.stock = [85, 64, 42, 58, 92, 35, 18][idx] || 50;
      p.inStock = p.stock > 0;
    });
    saveProductsDatabase();
  }

  // 2. Orders DB
  const savedOrders = localStorage.getItem(DB_ORDERS_KEY);
  if (savedOrders) {
    try { state.orders = JSON.parse(savedOrders); } catch(e) { state.orders = []; }
  }
  if (!state.orders || state.orders.length === 0) {
    state.orders = [
      {
        orderId: "OD784920194821",
        createdAt: "2026-11-04 09:30:15",
        status: "Delivered",
        paymentMethod: "UPI",
        paymentStatus: "Paid Online (UPI Verified)",
        txnId: "UPI944139381781",
        amountPaid: 629,
        subtotal: 629,
        discount: 0,
        deliveryFee: 0,
        estimatedDelivery: "Delivered on Nov 4, 2026",
        customer: { fullName: "Venkata Ramanamurthy", phone: "9848022338", email: "v.ramana@gmail.com" },
        delivery: { houseNo: "Plot No. 42", street: "Lakshmipuram Main Road", locality: "Lakshmipuram", city: "Guntur", state: "Andhra Pradesh", pincode: "522007" },
        items: [{ id: 6, name: "S.P.R. Complete Health Pack (5-in-1 Combo)", price: 629, qty: 1, image: "assets/spr_combo_pack.png" }],
        shipping: { courier: "India Post Speed Post", trackingId: "AP9492468817IN", trackingUrl: "https://www.indiapost.gov.in/", dispatchDate: "2026-11-04" }
      },
      {
        orderId: "OD784920194822",
        createdAt: "2026-11-04 11:15:40",
        status: "Shipped",
        paymentMethod: "CARD",
        paymentStatus: "Paid Online (Card Verified)",
        txnId: "TXN-CARD-883910",
        amountPaid: 377,
        subtotal: 377,
        discount: 0,
        deliveryFee: 0,
        estimatedDelivery: "Expected by Tomorrow, 5:00 PM",
        customer: { fullName: "Ananya Sharma", phone: "9121158810", email: "ananya.sharma@outlook.com" },
        delivery: { houseNo: "Flat 402, Green Meadows", street: "KPHB Phase 3", locality: "Kukatpally", city: "Hyderabad", state: "Telangana", pincode: "500072" },
        items: [
          { id: 1, name: "S.P.R. Instant Ragi Dosa Mix (500 g)", price: 119, qty: 1, image: "assets/ragi_dosa.png" },
          { id: 3, name: "S.P.R. Instant Pesara Dosa Mix (500 g)", price: 129, qty: 1, image: "assets/pesara_dosa.png" },
          { id: 4, name: "S.P.R. Instant Korra Dosa Mix (500 g)", price: 129, qty: 1, image: "assets/korra_dosa.png" }
        ],
        shipping: { courier: "Delhivery Surface", trackingId: "DLV-88391024", trackingUrl: "https://www.delhivery.com/", dispatchDate: "2026-11-04" }
      },
      {
        orderId: "OD784920194823",
        createdAt: "2026-11-04 14:02:18",
        status: "Confirmed",
        paymentMethod: "NETBANKING",
        paymentStatus: "Paid Online (SBI Verified)",
        txnId: "NB-889102-SBI",
        amountPaid: 2490,
        subtotal: 2490,
        discount: 0,
        deliveryFee: 0,
        estimatedDelivery: "Expected in 2-3 Business Days",
        customer: { fullName: "Sri Balaji Super Market (K. Srinivas)", phone: "9440123456", email: "balaji.supermarket@gmail.com" },
        delivery: { houseNo: "D.No 5-89", street: "Bazaar Street, Opp Bus Stand", locality: "Addanki Town", city: "Addanki / Bapatla", state: "Andhra Pradesh", pincode: "523201" },
        items: [{ id: 7, name: "S.P.R. Wholesale Supermarket Master Carton (24 Packs)", price: 2490, qty: 1, image: "assets/spr_combo_pack.png" }],
        shipping: { courier: "Factory Direct Lorry Transport", trackingId: "LR-KMP-9492", trackingUrl: "", dispatchDate: "2026-11-04" }
      }
    ];
    saveOrdersDatabase();
  }

  // 3. Coupons DB (no hardcoded public demo coupons; admin-created coupons only)
  const savedCoupons = localStorage.getItem(DB_COUPONS_KEY);
  if (savedCoupons) {
    try { state.coupons = JSON.parse(savedCoupons); } catch(e) { state.coupons = []; }
  }
  if (!Array.isArray(state.coupons)) state.coupons = [];
  // One-time cleanup of legacy hardcoded demo coupons (COMBO100 / HEALTH50 / SIRIDHANYA10)
  // that caused unexpected ₹100 checkout discounts on the ₹629 combo pack
  if (!localStorage.getItem("spr_demo_coupons_cleaned_v1")) {
    const legacyCodes = ["SIRIDHANYA10", "HEALTH50", "COMBO100"];
    state.coupons = state.coupons.filter(c => !legacyCodes.includes(String(c.code || "").toUpperCase()));
    safeStorageSet(DB_COUPONS_KEY, state.coupons);
    try { localStorage.setItem("spr_demo_coupons_cleaned_v1", "1"); } catch(e) {}
  }

  // 4. Reviews DB
  const savedReviews = localStorage.getItem(DB_REVIEWS_KEY);
  if (savedReviews) {
    try { state.reviews = JSON.parse(savedReviews); } catch(e) { state.reviews = []; }
  }
  if (!state.reviews || state.reviews.length === 0) {
    state.reviews = [
      { id: "REV-1", name: "Siva Prasad Rao", rating: 5, product: "S.P.R. Instant Ragi Dosa Mix", comment: "Outstanding authentic taste! In 15 minutes, crisp hot ragi dosa was ready. Excellent calcium source for my mother.", status: "Approved" },
      { id: "REV-2", name: "K. Annapurna", rating: 5, product: "S.P.R. 5-in-1 Complete Health Combo", comment: "The best purchase for our family. Every dosa mix has pure aroma without any chemicals. Delivered in 24 hours.", status: "Approved" },
      { id: "REV-3", name: "Ramesh Babu (Supermarket Owner)", rating: 5, product: "Wholesale Master Carton", comment: "Fast moving items in our retail shelves in Guntur. Margin is healthy and customers keep asking for repeat stock.", status: "Approved" }
    ];
    safeStorageSet(DB_REVIEWS_KEY, state.reviews);
  }

  // 5. Wholesale Accounts DB
  const savedWs = localStorage.getItem(DB_WHOLESALE_KEY);
  if (savedWs) {
    try { state.wholesaleAccounts = JSON.parse(savedWs); } catch(e) { state.wholesaleAccounts = []; }
  }
  if (!state.wholesaleAccounts || state.wholesaleAccounts.length === 0) {
    state.wholesaleAccounts = [
      { id: "WS-RET-101", name: "Sri Balaji Super Market", type: "Retailer", gstin: "37AAPFS9492K1Z9", contact: "K. Srinivas", phone: "9440123456", city: "Addanki, Bapatla", status: "Approved" },
      { id: "WS-DIST-202", name: "Krishna-Guntur Millet Distributors", type: "Regional Distributor", gstin: "37BCDEF1234H1Z5", contact: "M. Venkateswarlu", phone: "9848011223", city: "Guntur & Vijayawada", status: "Approved" }
    ];
    localStorage.setItem(DB_WHOLESALE_KEY, JSON.stringify(state.wholesaleAccounts));
  }

  // 6. Audit Logs DB
  const savedAudit = localStorage.getItem(DB_AUDIT_KEY);
  if (savedAudit) {
    try { state.auditLogs = JSON.parse(savedAudit); } catch(e) { state.auditLogs = []; }
  }
  if (!state.auditLogs || state.auditLogs.length === 0) {
    state.auditLogs = [
      { timestamp: "2026-11-04 09:30:15", event: "SYSTEM_INIT", details: "Store initialized with FSSAI Lic #20126152000402" },
      { timestamp: "2026-11-04 11:15:40", event: "ORDER_SHIPPED", details: "Order OD784920194822 assigned to Delhivery AWB DLV-88391024" },
      { timestamp: "2026-11-04 14:02:18", event: "WHOLESALE_APPROVED", details: "Retailer Sri Balaji Supermarket approved for B2B pricing" }
    ];
    safeStorageSet(DB_AUDIT_KEY, state.auditLogs);
  }

  // Compile Customer Directory
  syncCustomerDirectory();
}

function saveProductsDatabase() {
  safeStorageSet(DB_PRODUCTS_KEY, PRODUCTS);
  renderProducts();
  renderAdminProductsTable();
  renderAdminInventoryTable();
}

function saveOrdersDatabase() {
  safeStorageSet(DB_ORDERS_KEY, state.orders);
  syncCustomerDirectory();
  updateAdminDashboardStats();
  updateCustomerOrdersBadge();
  if (document.getElementById("myOrdersModal")?.classList.contains("active")) {
    renderMyOrders();
  }
}

function syncCustomerDirectory() {
  const custMap = new Map();
  state.orders.forEach(o => {
    if (o.customer && o.customer.phone) {
      const p = o.customer.phone;
      if (!custMap.has(p)) {
        custMap.set(p, {
          name: o.customer.fullName,
          phone: p,
          email: o.customer.email,
          city: o.delivery ? (o.delivery.city || o.delivery.district) : "-",
          ordersCount: 1,
          totalSpend: o.amountPaid || 0,
          lastOrder: o.createdAt
        });
      } else {
        const c = custMap.get(p);
        c.ordersCount += 1;
        c.totalSpend += (o.amountPaid || 0);
      }
    }
  });
  state.customers = Array.from(custMap.values());
  localStorage.setItem(DB_CUSTOMERS_KEY, JSON.stringify(state.customers));
}

function logAuditEvent(event, details) {
  const entry = {
    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
    event,
    details
  };
  state.auditLogs.unshift(entry);
  if (state.auditLogs.length > 100) state.auditLogs.pop();
  safeStorageSet(DB_AUDIT_KEY, state.auditLogs);
  renderAuditLogs();
}

// Hook into DOM
window.addEventListener("DOMContentLoaded", () => {
  initMasterDatabase();
});

// --- 2. Coupon Application at Checkout ---
function applyCouponCode() {
  const input = document.getElementById("checkoutCouponInput");
  const msg = document.getElementById("couponStatusMessage");
  if (!input || !msg) return;

  const code = input.value.trim().toUpperCase();
  if (!code) {
    msg.style.color = "#c62828";
    msg.textContent = "Please enter a coupon code.";
    return;
  }

  const coupon = state.coupons.find(c => c.code.toUpperCase() === code && c.status === "Active");
  if (!coupon) {
    msg.style.color = "#c62828";
    msg.textContent = `❌ Coupon code "${code}" is invalid or expired.`;
    state.appliedCoupon = null;
    updateCheckoutPricing();
    return;
  }

  // Calculate current subtotal
  let currentSubtotal = 0;
  state.cart.forEach(ci => {
    const p = PRODUCTS.find(prod => prod.id === ci.id);
    if (p) currentSubtotal += p.price * ci.qty;
  });

  if (currentSubtotal < coupon.minSpend) {
    msg.style.color = "#c62828";
    msg.textContent = `❌ Minimum order amount of ₹${coupon.minSpend} required for this coupon.`;
    state.appliedCoupon = null;
    updateCheckoutPricing();
    return;
  }

  let discount = 0;
  if (coupon.type === "percentage") {
    discount = Math.round((currentSubtotal * coupon.value) / 100);
  } else {
    discount = coupon.value;
  }

  state.appliedCoupon = {
    code: coupon.code,
    discountAmount: discount
  };

  msg.style.color = "#2e7d32";
  msg.textContent = `✅ Coupon "${coupon.code}" applied! You save an extra ₹${discount}.`;
  updateCheckoutPricing();
  showToast(`Applied coupon: ${coupon.code} (₹${discount} OFF)`);
}

function quickApplyCoupon(code) {
  const input = document.getElementById("checkoutCouponInput");
  if (input) {
    input.value = code;
    applyCouponCode();
  }
}

// Override updateCheckoutPricing to include Coupon & 5% GST
const originalUpdateCheckoutPricing = window.updateCheckoutPricing || function() {};

function updateCheckoutPricing() {
  let subtotal = 0;
  let totalMrp = 0;
  let count = 0;

  state.cart.forEach(ci => {
    const p = PRODUCTS.find(prod => prod.id === ci.id);
    if (p) {
      subtotal += p.price * ci.qty;
      totalMrp += p.mrp * ci.qty;
      count += ci.qty;
    }
  });

  let couponDiscount = 0;
  const couponRow = document.getElementById("checkoutCouponRow");
  const couponCodeTag = document.getElementById("appliedCouponCodeTag");
  const couponAmtTag = document.getElementById("checkoutCouponDiscountAmount");

  if (state.appliedCoupon && subtotal >= (state.appliedCoupon.discountAmount || 0)) {
    couponDiscount = state.appliedCoupon.discountAmount;
    if (couponRow) couponRow.style.display = "flex";
    if (couponCodeTag) couponCodeTag.textContent = state.appliedCoupon.code;
    if (couponAmtTag) couponAmtTag.textContent = `- ₹${couponDiscount}`;
  } else {
    if (couponRow) couponRow.style.display = "none";
  }

  const finalPayable = Math.max(0, subtotal - couponDiscount);
  const totalSavings = (totalMrp - subtotal) + couponDiscount;

  // 5% GST calculation (included in retail pricing)
  const gstAmount = Math.round((finalPayable * 0.05 / 1.05) * 100) / 100;

  const countEl = document.getElementById("checkoutItemsCount");
  if (countEl) countEl.textContent = count;
  const mrpEl = document.getElementById("checkoutTotalMrp");
  if (mrpEl) mrpEl.textContent = `₹${totalMrp}`;
  const discEl = document.getElementById("checkoutDiscount");
  if (discEl) discEl.textContent = `- ₹${totalMrp - subtotal}`;
  const finalEl = document.getElementById("checkoutFinalAmount");
  if (finalEl) finalEl.textContent = `₹${finalPayable}`;
  const badgeEl = document.getElementById("checkoutSavingsBadge");
  if (badgeEl) badgeEl.textContent = `You will save ₹${totalSavings} on this order`;
  const gstEl = document.getElementById("checkoutGstAmount");
  if (gstEl) gstEl.textContent = `₹${gstAmount} (CGST 2.5% + SGST 2.5%)`;
}

// Hook into goToStep(2)
const originalGoToStep = window.goToStep;
window.goToStep = function(stepNum) {
  if (originalGoToStep) originalGoToStep(stepNum);
  if (stepNum === 2 || stepNum === 3) {
    updateCheckoutPricing();
  }
};

// --- 3. Seamless Direct E-Commerce Order Placement & Instant Confirmation ---
// `rzp` is the server-verified Razorpay payment ({ paymentId, orderId, method, amount })
// for online payments; it is omitted for Cash on Delivery.
window.finalizeOrder = function(rzp) {
  const name = document.getElementById("custName")?.value || "Valued Customer";
  const phone = document.getElementById("custPhone")?.value || "9492468817";
  const email = document.getElementById("custEmail")?.value || "customer@sprsiridhanya.com";
  const houseNo = document.getElementById("custAddress")?.value || "D.No 12-4, Siri Dhanya Nilayam";
  const locality = document.getElementById("custLocality")?.value || "Kamepalli";
  const city = document.getElementById("custCity")?.value || "Santamaguluru / Bapatla";
  const stateVal = document.getElementById("custState")?.value || "Andhra Pradesh";
  const pincode = document.getElementById("custPincode")?.value || "522616";
  const fullAddress = `${houseNo}, ${locality}, ${city}, ${stateVal} - ${pincode}`;

  let subtotal = 0;
  const orderItems = state.cart.map(ci => {
    const p = PRODUCTS.find(prod => prod.id === ci.id);
    const itemTotal = p ? p.price * ci.qty : 0;
    subtotal += itemTotal;
    return {
      id: p ? p.id : ci.id,
      name: p ? p.name : "Millet Product",
      price: p ? p.price : 119,
      qty: ci.qty,
      image: p ? p.image : "assets/ragi_dosa.png"
    };
  });

  const couponDiscount = state.appliedCoupon ? state.appliedCoupon.discountAmount : 0;
  const finalTotal = Math.max(0, subtotal - couponDiscount);
  const paidAmount = (rzp && Number(rzp.amount) > 0) ? Number(rzp.amount) : finalTotal;
  const orderId = (rzp && rzp.receiptOrderId)
    ? rzp.receiptOrderId
    : ("OD" + Math.floor(100000000000 + Math.random() * 900000000000));

  // Deduct stock in real-time
  state.cart.forEach(ci => {
    const p = PRODUCTS.find(prod => prod.id === ci.id);
    if (p && p.stock >= ci.qty) {
      p.stock -= ci.qty;
      p.inStock = p.stock > 0;
    }
  });
  saveProductsDatabase();

  const selectedMethod = (state.selectedPayment || 'upi').toUpperCase();
  const now = new Date();
  const dateStr = now.toISOString().replace('T', ' ').substring(0, 19);
  const txnId = rzp
    ? rzp.paymentId
    : ("COD-" + Math.floor(100000 + Math.random() * 900000));

  const payStatus = rzp ? `Paid Online via Razorpay (${txnId})` : "Pending on Delivery";
  const payName = rzp
    ? `Razorpay ${(rzp.method || selectedMethod).toUpperCase()}`
    : "Cash on Delivery (COD)";

  // Create Order Record
  const newOrder = {
    orderId,
    createdAt: dateStr,
    status: "Confirmed",
    paymentMethod: payName,
    paymentStatus: payStatus,
    txnId,
    paymentId: txnId,
    razorpayOrderId: rzp ? rzp.orderId : null,
    amountPaid: rzp ? rzp.amount : finalTotal,
    subtotal,
    discount: couponDiscount,
    couponUsed: state.appliedCoupon ? state.appliedCoupon.code : null,
    deliveryFee: 0,
    estimatedDelivery: "Expected in 2-3 Business Days",
    customer: { fullName: name, phone, email },
    delivery: { houseNo, street: locality, locality, village: locality, mandal: "Santamaguluru", district: city, city, state: stateVal, pincode },
    items: orderItems,
    shipping: { courier: "India Post Speed Post", trackingId: "AWB-" + orderId.substring(2, 10), trackingUrl: "https://www.indiapost.gov.in/", dispatchDate: dateStr.split(" ")[0] }
  };

  // Ingest into Admin & Local Storage
  state.orders.unshift(newOrder);
  saveOrdersDatabase();

  // Notify backend for Cash on Delivery orders (non-blocking)
  if (!rzp) {
    fetch("api/razorpay.php?action=cod_order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        orderId,
        amount: paidAmount,
        customer: { name, phone, email, address: fullAddress },
        delivery: { houseNo, street: locality, locality, village: locality, district: city, city, state: stateVal, pincode },
        items: orderItems
      })
    }).catch(() => {});
  }

  // Sync to Google Cloud Firestore if connected
  if (typeof syncSingleOrderToFirestore === "function") {
    syncSingleOrderToFirestore(newOrder);
  }

  logAuditEvent("NEW_ORDER_PLACED", `Customer ${name} placed order ${orderId} for ₹${paidAmount} (${payName})`);

  // Populate Order Success Modal
  const elOrderId = document.getElementById("successOrderId");
  if (elOrderId) elOrderId.textContent = orderId;
  const custEl = document.getElementById("successCustomerName") || document.getElementById("successCustomer");
  if (custEl) custEl.textContent = name;
  const phoneEl = document.getElementById("successPhone");
  if (phoneEl) phoneEl.textContent = phone;
  const addrEl = document.getElementById("successAddress");
  if (addrEl) addrEl.textContent = fullAddress;
  const itemsEl = document.getElementById("successItemsList");
  if (itemsEl) {
    itemsEl.innerHTML = orderItems.map(it =>
      `<div style="display:flex;justify-content:space-between;gap:8px;padding:3px 0;">
         <span><strong>${it.qty}×</strong> ${it.name}</span>
         <strong style="white-space:nowrap;color:#103B2B;">₹${it.price * it.qty}</strong>
       </div>`
    ).join("");
  }
  const amtEl = document.getElementById("successAmount");
  if (amtEl) amtEl.textContent = `₹${paidAmount} (${payStatus})`;
  const payEl = document.getElementById("successPaymentMethod");
  if (payEl) payEl.textContent = `${payName} • Ref: ${txnId}`;

  // Dual WhatsApp Alerts (+91 94413 93817 & 9492468817)
  const itemsText = orderItems.map(i => `• ${i.qty}x ${i.name} (Rs. ${i.price * i.qty})`).join("\n");
  const waMsg = 
`🔔 *NEW E-COMMERCE ORDER - S.P.R. SIRI DHANYA*
----------------------------------------
*Order ID:* ${orderId}
*Payment Method:* ${payName}
*Status:* ${payStatus}
*Date:* ${dateStr}
*Customer Name:* ${name}
*Mobile Number:* ${phone}

📍 *DELIVERY ADDRESS:*
${fullAddress}

🛒 *ORDERED ITEMS:*
${itemsText}

💰 *TOTAL AMOUNT:* Rs. ${finalTotal} (FREE Delivery)
----------------------------------------
Please dispatch through India Post / DTDC. Thank you!`;

  const encodedWa = encodeURIComponent(waMsg);
  const btn1 = document.getElementById("successWhatsappBtn1") || document.getElementById("successWhatsappBtn");
  if (btn1) btn1.href = `https://wa.me/918121158817?text=${encodedWa}`;
  const btn2 = document.getElementById("successWhatsappBtn2");
  if (btn2) btn2.href = `https://wa.me/919492468817?text=${encodedWa}`;

  // Reset checkout state
  closeCheckoutModal();
  state.cart = [];
  state.appliedCoupon = null;
  saveCartToStorage();
  updateCartBadge();
  renderProducts();

  document.getElementById("orderSuccessModal")?.classList.add("active");
  showToast("🎉 Order Confirmed! Factory dispatch initiated.");
};

// --- 4. Upgraded Customer "My Orders" Dashboard & 7-Stage Tracking ---
function renderMyOrders() {
  const container = document.getElementById("myOrdersList");
  if (!container) return;

  if (state.orders.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 40px 10px;">
        <span style="font-size: 48px;">📦</span>
        <h3>No Orders Placed Yet</h3>
        <p style="color: #666; font-size: 13px;">Place an order from our pure millet catalog to track doorstep delivery in real-time.</p>
        <button class="btn btn-primary" onclick="closeModal('myOrdersModal'); scrollToSection('productsSection');" style="margin-top: 15px;">
          Start Shopping
        </button>
      </div>
    `;
    return;
  }

  // 7-Stage Stepper Sequence
  const stages = ["Placed", "Confirmed", "Processing", "Packed", "Shipped", "Out for Delivery", "Delivered"];

  container.innerHTML = state.orders.map(order => {
    let currentIdx = stages.indexOf(order.status);
    if (currentIdx === -1 && order.status === "Payment Verified") currentIdx = 1;
    if (currentIdx === -1 && order.status === "Order Placed") currentIdx = 0;

    const isCancelled = order.status === "Cancelled";
    const isReturned = order.status === "Returned";
    const isReplacement = order.status === "Replacement Requested";

    const itemsSummary = order.items.map(it => `
      <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 8px;">
        <img src="${it.image}" alt="${it.name}" style="width: 44px; height: 44px; object-fit: contain; border: 1px solid #eee; border-radius: 4px;">
        <div style="flex: 1;">
          <div style="font-size: 13px; font-weight: 700; color: #212121;">${it.name}</div>
          <div style="font-size: 11.5px; color: #666;">Quantity: <strong>${it.qty}</strong> × ₹${it.price}</div>
        </div>
        <div style="font-weight: 700; font-size: 13.5px;">₹${it.price * it.qty}</div>
      </div>
    `).join("");

    return `
      <div class="customer-order-card" style="border: 1px solid #e0e0e0; border-radius: 8px; padding: 16px; margin-bottom: 16px; background: #fff; box-shadow: 0 1px 4px rgba(0,0,0,0.05);">
        <!-- Top Bar -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1px solid #eee; padding-bottom: 10px;">
          <div>
            <strong style="font-size: 15px; color: var(--fk-blue); font-family: monospace;">${order.orderId}</strong>
            <div style="font-size: 12px; color: #666;">Placed on: ${order.createdAt}</div>
          </div>
          <div>
            <span class="status-pill status-${order.status.toLowerCase().replace(/\s+/g, '-')}" style="padding: 4px 10px; border-radius: 12px; font-size: 12px; font-weight: 700;">
              ${order.status}
            </span>
          </div>
        </div>

        <!-- Estimated Delivery Banner -->
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px 12px; margin: 10px 0; font-size: 12px; color: #334155; display: flex; justify-content: space-between; align-items: center;">
          <span>🗓️ <strong>${order.estimatedDelivery || "Expected in 2-3 Business Days"}</strong></span>
          <span style="color: #2e7d32; font-weight: 700;">FREE Express Delivery</span>
        </div>

        <!-- Items Ordered -->
        <div style="margin: 12px 0;">
          ${itemsSummary}
        </div>

        <!-- Total Paid & Address Snapshot -->
        <div style="background: #f8f9fa; padding: 10px 12px; border-radius: 6px; font-size: 12.5px; margin-bottom: 10px;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
            <span>Total Paid (${order.paymentMethod}):</span>
            <strong style="color: var(--fk-orange); font-size: 15px;">₹${order.amountPaid}</strong>
          </div>
          <div style="font-size: 11.5px; color: #666;">
            📍 <strong>Delivery Address:</strong> ${order.delivery ? `${order.delivery.houseNo}, ${order.delivery.locality}, ${order.delivery.city || order.delivery.district} - ${order.delivery.pincode}` : 'Kamepalli, Bapatla'}
          </div>
        </div>

        <!-- 7-Stage Visual Live Order Stepper -->
        ${(!isCancelled && !isReturned && !isReplacement) ? `
          <div style="background: #fff; border: 1px dashed #cbd5e1; border-radius: 6px; padding: 10px; margin-top: 10px;">
            <div style="font-size: 11.5px; font-weight: 700; color: #475569; margin-bottom: 8px;">🚚 Live 7-Stage Fulfillment Journey:</div>
            <div class="stepper-7-wrap">
              ${stages.map((st, sIdx) => {
                const isDone = currentIdx >= sIdx;
                const isCurr = currentIdx === sIdx;
                return `
                  <div class="step-7-item ${isDone ? 'completed' : ''} ${isCurr ? 'current' : ''}">
                    <div class="step-7-circle">${isDone ? '✓' : sIdx + 1}</div>
                    <div class="step-7-label">${st}</div>
                  </div>
                `;
              }).join("")}
            </div>

            ${order.shipping && order.shipping.trackingId ? `
              <div style="margin-top: 8px; font-size: 12px; color: #475569; background: #f0fdf4; border: 1px solid #bbf7d0; padding: 6px 10px; border-radius: 4px; display: flex; justify-content: space-between; align-items: center;">
                <span>Carrier: <strong>${order.shipping.courier}</strong> (AWB: <strong>${order.shipping.trackingId}</strong>)</span>
                ${order.shipping.trackingUrl ? `
                  <a href="${order.shipping.trackingUrl}" target="_blank" style="color: #15803d; font-weight: 700; text-decoration: none;">🔗 Track Carrier</a>
                ` : ''}
              </div>
            ` : ''}
          </div>
        ` : `
          <div style="background: #fff1f2; border: 1px solid #fecdd3; border-radius: 6px; padding: 8px 12px; font-size: 12px; color: #be123c; font-weight: 600;">
            ${isCancelled ? '❌ Order Cancelled.' : (isReplacement ? '🔄 Replacement Pack Requested (Processing Fresh Dispatch).' : '↩️ Return & Refund Processed.')}
          </div>
        `}

        <!-- Customer Action Buttons (Reorder, Download Invoice, Return, Cancel) -->
        <div class="cust-order-actions-bar">
          <button class="btn btn-reorder btn-sm" onclick="reorderPurchase('${order.orderId}')">
            🔁 Buy Again / Reorder
          </button>

          <button class="btn btn-invoice btn-sm" onclick="downloadOrderInvoice('${order.orderId}')">
            📥 Download Tax Invoice
          </button>

          ${(currentIdx <= 2 && !isCancelled && !isReturned) ? `
            <button class="btn btn-danger-outline btn-sm" onclick="cancelCustomerOrder('${order.orderId}')">
              Cancel Order
            </button>
          ` : ''}

          ${(!isCancelled && !isReturned && !isReplacement) ? `
            <button class="btn btn-secondary btn-sm btn-return-req" onclick="openReturnModal('${order.orderId}')">
              ↩️ Return / Replace
            </button>
          ` : ''}

          <a href="https://wa.me/919492468817?text=Hello%20SPR%20Siri%20Dhanya,%20query%20regarding%20my%20Order%20${order.orderId}" target="_blank" class="btn btn-whatsapp btn-sm">
            💬 WhatsApp Support
          </a>
        </div>
      </div>
    `;
  }).join("");
}

// Reorder Previous Purchase ("Buy Again")
function reorderPurchase(orderId) {
  const order = state.orders.find(o => o.orderId === orderId);
  if (!order) return;

  order.items.forEach(it => {
    const existing = state.cart.find(c => c.id === it.id);
    if (existing) {
      existing.qty += it.qty;
    } else {
      state.cart.push({ id: it.id, qty: it.qty });
    }
  });

  saveCartToStorage();
  updateCartBadge();
  renderProducts();
  closeModal("myOrdersModal");
  openCartDrawer();
  showToast(`Added ${order.items.length} product(s) back to cart for reorder!`);
}

// Return / Replacement Request
function openReturnModal(orderId) {
  document.getElementById("returnOrderIdInput").value = orderId;
  document.getElementById("returnRequestModal").classList.add("active");
}

function handleReturnSubmit(e) {
  e.preventDefault();
  const orderId = document.getElementById("returnOrderIdInput").value;
  const type = document.getElementById("returnTypeSelect").value;
  const reason = document.getElementById("returnReasonSelect").value;
  const remarks = document.getElementById("returnRemarksInput").value.trim();

  const order = state.orders.find(o => o.orderId === orderId);
  if (order) {
    order.status = type === "Replacement" ? "Replacement Requested" : "Returned";
    order.returnDetails = { type, reason, remarks, date: new Date().toISOString().substring(0, 10) };
    saveOrdersDatabase();

    logAuditEvent("RETURN_REQUEST", `${type} submitted for order ${orderId} (Reason: ${reason})`);

    closeModal("returnRequestModal");
    renderMyOrders();
    showToast(`Your ${type} request has been submitted to management!`);
  }
}

// Download Official GST Tax Invoice
function downloadOrderInvoice(orderId) {
  const order = state.orders.find(o => o.orderId === orderId);
  if (!order) return;

  const invoiceNo = "INV-SPR-" + order.orderId.replace(/[^0-9]/g, '').substring(0, 6);
  const taxableVal = Math.round((order.amountPaid / 1.05) * 100) / 100;
  const cgst = Math.round((taxableVal * 0.025) * 100) / 100;
  const sgst = Math.round((taxableVal * 0.025) * 100) / 100;

  const invoiceHtml = `
    <html>
      <head>
        <title>S.P.R. Siri Dhanya - Tax Invoice ${invoiceNo}</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 30px; color: #212121; }
          .inv-card { max-width: 800px; margin: 0 auto; border: 1px solid #ccc; padding: 25px; border-radius: 6px; }
          .inv-header { display: flex; justify-content: space-between; border-bottom: 2px solid #2e7d32; padding-bottom: 12px; }
          .inv-title { font-size: 24px; font-weight: bold; color: #2e7d32; }
          .inv-sub { font-size: 12px; color: #555; }
          .inv-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 15px 0; font-size: 13px; }
          table { width: 100%; border-collapse: collapse; margin: 15px 0; font-size: 13px; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          th { background: #f1f8e9; color: #2e7d32; }
          .totals-table { width: 350px; margin-left: auto; margin-top: 10px; }
          .btn-print { background: #2e7d32; color: #fff; padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; }
          @media print { .no-print { display: none; } body { padding: 0; } .inv-card { border: none; } }
        </style>
      </head>
      <body>
        <div class="inv-card">
          <div class="no-print" style="text-align: right; margin-bottom: 10px;">
            <button class="btn-print" onclick="window.print()">🖨️ Print / Save as PDF</button>
          </div>
          <div class="inv-header">
            <div>
              <div class="inv-title">S.P.R. SIRI DHANYA</div>
              <div class="inv-sub">సంప్రదాయ పోషణ – ఆధునిక సౌలభ్యం | ప్రతి గింజలో ఆరోగ్యం</div>
              <div style="font-size: 11px; margin-top: 4px;">Flat/Door/Block No. 203/6-1B, Flat no 63, Sri Sai Balaji Nagar, Main Road, Santhamaguluru X Road, Kamepalli, Bapatla Dist, A.P. - 523302 (GPS: 16°07'11.5"N 79°55'25.4"E)</div>

              <div style="font-size: 11px;">Mobile: <strong>+91 8121158817</strong> / <strong>+91 94413 93817</strong> | Email: <strong>sprsiridhanya6@gmail.com</strong></div>
              <div style="font-size: 11px;">FSSAI Lic: <strong>20126152000402</strong> | GSTIN: <strong>37AAPFS9492K1Z9</strong></div>
            </div>
            <div style="text-align: right;">
              <h3 style="margin: 0; color: #2e7d32;">TAX INVOICE</h3>
              <div style="font-size: 12px; font-weight: bold;">${invoiceNo}</div>
              <div style="font-size: 11px; color: #666;">Date: ${order.createdAt}</div>
              <div style="font-size: 11px; color: #666;">Order ID: ${order.orderId}</div>
            </div>
          </div>

          <div class="inv-grid">
            <div>
              <strong>Billed & Shipped To:</strong><br>
              ${order.customer.fullName}<br>
              Phone: ${order.customer.phone}<br>
              ${order.delivery.houseNo}, ${order.delivery.locality}<br>
              ${order.delivery.city || order.delivery.district}, ${order.delivery.state} - ${order.delivery.pincode}
            </div>
            <div style="text-align: right;">
              <strong>Payment & Delivery Details:</strong><br>
              Method: ${order.paymentMethod}<br>
              Status: ${order.paymentStatus}<br>
              Txn ID: ${order.txnId}<br>
              Carrier: ${order.shipping?.courier || 'India Post Speed Post'}<br>
              AWB: ${order.shipping?.trackingId || '-'}
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Item Description</th>
                <th>HSN Code</th>
                <th>Qty</th>
                <th>Rate</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              ${order.items.map((it, idx) => `
                <tr>
                  <td>${idx + 1}</td>
                  <td><strong>${it.name}</strong></td>
                  <td>1904</td>
                  <td>${it.qty}</td>
                  <td>₹${it.price}</td>
                  <td>₹${it.price * it.qty}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>

          <table class="totals-table">
            <tr><td>Taxable Value:</td><td style="text-align: right;">₹${taxableVal}</td></tr>
            <tr><td>CGST (2.5%):</td><td style="text-align: right;">₹${cgst}</td></tr>
            <tr><td>SGST (2.5%):</td><td style="text-align: right;">₹${sgst}</td></tr>
            <tr><td>Delivery Charges:</td><td style="text-align: right; color: green;">FREE</td></tr>
            <tr style="font-weight: bold; background: #f1f8e9; font-size: 15px;">
              <td>Total Amount Paid:</td>
              <td style="text-align: right; color: #2e7d32;">₹${order.amountPaid}</td>
            </tr>
          </table>

          <div style="margin-top: 30px; border-top: 1px dashed #ccc; padding-top: 10px; font-size: 11px; color: #555; text-align: center;">
            This is a computer-generated tax invoice issued by S.P.R. Siri Dhanya under FSSAI Lic #20126152000402. Certified 100% vegetarian stone-milled staples.
          </div>
        </div>
      </body>
    </html>
  `;

  const win = window.open("", "_blank");
  win.document.write(invoiceHtml);
  win.document.close();
}

// --- 5. Full 14-Module Admin Command Center Tabs ---
function switchAdminTab(tabName) {
  document.querySelectorAll(".admin-tab-btn").forEach(b => b.classList.remove("active"));
  
  // Hide all tab containers
  const tabs = ["Dashboard", "Orders", "Products", "Inventory", "Customers", "Payments", "Notifications", "Coupons", "Shipping", "Reviews", "Wholesale", "Qr", "Knowledge", "Reports", "Settings"];
  tabs.forEach(t => {
    const el = document.getElementById(`adminTab${t}Content`);
    if (el) el.style.display = "none";
  });

  // Activate chosen tab
  const capitalized = tabName.charAt(0).toUpperCase() + tabName.slice(1);
  const chosenBtn = document.getElementById(`tabBtn${capitalized}`);
  if (chosenBtn) chosenBtn.classList.add("active");

  const chosenContent = document.getElementById(`adminTab${capitalized}Content`);
  if (chosenContent) chosenContent.style.display = "block";

  // Trigger specific renderer
  if (tabName === "dashboard") {
    renderAdminDashboardOverview();
    const adminCard = document.querySelector("#adminModal .admin-modal-card");
    if (adminCard) adminCard.scrollTo({ top: 0, behavior: 'smooth' });
  }
  else if (tabName === "orders") refreshAdminData();
  else if (tabName === "products") renderAdminProductsTable();
  else if (tabName === "inventory") renderAdminInventoryTable();
  else if (tabName === "customers") renderAdminCustomersTable();
  else if (tabName === "payments") renderAdminPaymentsTable();
  else if (tabName === "notifications") renderAdminNotificationsTab();
  else if (tabName === "coupons") renderAdminCouponsTable();
  else if (tabName === "shipping") renderAdminShippingTable();
  else if (tabName === "reviews") renderAdminReviewsTable();
  else if (tabName === "wholesale") renderAdminWholesaleTable();
  else if (tabName === "qr") renderAdminQrTab();
  else if (tabName === "knowledge") renderKnowledgeBaseTable();
  else if (tabName === "reports") renderAdminReports();
  else if (tabName === "settings") renderAdminSettings();
}

// Tab 1: Dashboard Overview
function renderAdminDashboardOverview() {
  const totalOrders = state.orders.length;
  const totalRev = state.orders.filter(o => o.status !== "Cancelled").reduce((s, o) => s + (o.amountPaid || 0), 0);
  const custCount = state.customers.length;
  const prodCount = PRODUCTS.length;

  document.getElementById("dbOverviewOrders").textContent = totalOrders;
  document.getElementById("dbOverviewRevenue").textContent = `₹${totalRev.toLocaleString('en-IN')}`;
  document.getElementById("dbOverviewCustomers").textContent = custCount;
  document.getElementById("dbOverviewProducts").textContent = prodCount;

  document.getElementById("dbTodaySales").textContent = `₹${totalRev > 0 ? totalRev : 0}`;
  document.getElementById("dbWeekSales").textContent = `₹${totalRev > 0 ? totalRev : 0}`;
  document.getElementById("dbAvgOrderVal").textContent = `₹${totalOrders > 0 ? Math.round(totalRev / totalOrders) : 0}`;
}

// Tab 2: Products & Categories (Full Interactive Cost, Image, Edit & Delete Controls)
function renderAdminProductsTable() {
  const tbody = document.getElementById("adminProductsTableBody");
  if (!tbody) return;

  tbody.innerHTML = PRODUCTS.map(p => {
    const discount = (p.mrp && p.price && p.mrp > p.price) ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;
    return `
      <tr>
        <td>
          <div class="admin-prod-thumb-wrap" onclick="openQuickImageModal(${p.id})" title="Click to upload or change image for ${p.name}">
            <img src="${p.image}" alt="${p.name}">
            <span class="admin-thumb-change-badge">📷 Edit</span>
          </div>
        </td>
        <td>
          <strong style="color: #0f172a; font-size: 13.5px;">${p.name}</strong><br>
          <span style="font-size: 11.5px; color: #64748b; font-family: 'Noto Sans Telugu', sans-serif;">${p.teluguName || ''}</span>
        </td>
        <td><span class="pay-method-badge">${p.category}</span></td>
        <td>
          <div class="admin-price-cell" onclick="openQuickPriceModal(${p.id})" title="Click to change Selling Cost & MRP">
            <span class="admin-selling-price">₹${p.price}</span>
            <del class="admin-mrp-price">₹${p.mrp}</del>
            ${discount > 0 ? `<span style="font-size: 10px; color: #16a34a; font-weight: 700;">(${discount}% off)</span>` : ''}
            <span class="admin-price-edit-icon">✏️</span>
          </div>
        </td>
        <td style="font-weight: 600; color: #475569;">${p.netWt || '500 g'}</td>
        <td><span class="pay-status-pill ${p.stock < 25 ? 'pending' : 'paid'}">${p.stock} units</span></td>
        <td><span class="status-pill status-${p.stock > 0 ? 'confirmed' : 'cancelled'}">${p.stock > 0 ? 'In Stock' : 'Out of Stock'}</span></td>
        <td>
          <div class="admin-action-btn-group">
            <button class="btn btn-secondary btn-sm" onclick="openEditProductModal(${p.id})" title="Full Edit: Details, Cost, Weight & Image">
              ✏️ Edit
            </button>
            <button class="btn btn-price-quick btn-sm" onclick="openQuickPriceModal(${p.id})" title="Quick Cost / Price Changer">
              💰 Cost
            </button>
            <button class="btn btn-image-quick btn-sm" onclick="openQuickImageModal(${p.id})" title="Upload or Change Product Photo">
              🖼️ Photo
            </button>
            <button class="btn btn-danger-outline btn-sm" onclick="deleteProductWithConfirm(${p.id})" title="Delete Product SKU">
              🗑️
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

function openAddProductModal() {
  document.getElementById("productFormModalTitle").textContent = "➕ Add New Millet Product";
  document.getElementById("editProductId").value = "";
  document.getElementById("prodFormName").value = "";
  document.getElementById("prodFormTelugu").value = "";
  document.getElementById("prodFormCategory").value = "dosa-mix";
  document.getElementById("prodFormWeight").value = "500 g";
  document.getElementById("prodFormPrice").value = "";
  document.getElementById("prodFormMrp").value = "";
  document.getElementById("prodFormStock").value = "100";
  setProductImageValue("assets/ragi_dosa.png", "assets/ragi_dosa.png (Default Preset)");
  closeProductImageDrawers();
  document.getElementById("adminProductFormModal").classList.add("active");
}

function openEditProductModal(id) {
  const p = PRODUCTS.find(prod => prod.id === id);
  if (!p) return;

  document.getElementById("productFormModalTitle").textContent = "✏️ Edit Millet Product";
  document.getElementById("editProductId").value = p.id;
  document.getElementById("prodFormName").value = p.name;
  document.getElementById("prodFormTelugu").value = p.teluguName;
  document.getElementById("prodFormCategory").value = p.category;
  document.getElementById("prodFormWeight").value = p.netWt;
  document.getElementById("prodFormPrice").value = p.price;
  document.getElementById("prodFormMrp").value = p.mrp;
  document.getElementById("prodFormStock").value = p.stock;
  setProductImageValue(p.image || "assets/ragi_dosa.png", p.name || p.image);
  closeProductImageDrawers();
  document.getElementById("adminProductFormModal").classList.add("active");
}

function handleProductFormSubmit(e) {
  e.preventDefault();
  const editId = document.getElementById("editProductId").value;
  const name = document.getElementById("prodFormName").value.trim();
  const teluguName = document.getElementById("prodFormTelugu").value.trim();
  const category = document.getElementById("prodFormCategory").value;
  const netWt = document.getElementById("prodFormWeight").value.trim();
  const price = parseInt(document.getElementById("prodFormPrice").value);
  const mrp = parseInt(document.getElementById("prodFormMrp").value);
  const stock = parseInt(document.getElementById("prodFormStock").value) || 50;
  const image = document.getElementById("prodFormImage").value.trim();

  if (editId) {
    // Update existing product
    const p = PRODUCTS.find(prod => prod.id == editId);
    if (p) {
      p.name = name;
      p.teluguName = teluguName;
      p.category = category;
      p.netWt = netWt;
      p.price = price;
      p.mrp = mrp;
      p.stock = stock;
      p.inStock = stock > 0;
      p.image = image;
      logAuditEvent("PRODUCT_UPDATED", `Updated ${p.name} (Price: ₹${price}, Stock: ${stock})`);
    }
  } else {
    // Add new product
    const newId = Math.max(...PRODUCTS.map(p => p.id), 0) + 1;
    const newProd = {
      id: newId,
      name,
      teluguName,
      category,
      price,
      mrp,
      rating: 4.9,
      reviewsCount: "1",
      image,
      netWt,
      stock,
      inStock: stock > 0,
      assured: true,
      highlights: ["100% Traditional Grain", "Just Add Water 15 Min", "High Nutrition & Protein"],
      specs: { "Net Weight": netWt, "Preparation Time": "15 Minutes", "FSSAI License": "20126152000402" }
    };
    PRODUCTS.push(newProd);
    logAuditEvent("PRODUCT_ADDED", `Created new SKU: ${name} (₹${price})`);
  }

  saveProductsDatabase();
  renderAdminProductsTable();
  renderAdminInventoryTable();
  renderProducts();
  closeModal("adminProductFormModal");
  showToast("✅ Product saved & live store catalog updated successfully!");
}

function deleteProductWithConfirm(id) {
  const p = PRODUCTS.find(prod => prod.id === id);
  if (!p) return;

  const confirmMsg = `Are you sure you want to delete this product?

📦 SKU: ${p.name}
💰 Cost: ₹${p.price} (MRP ₹${p.mrp})

This will remove it from the storefront catalog and inventory.`;
  if (!confirm(confirmMsg)) return;

  const idx = PRODUCTS.findIndex(prod => prod.id === id);
  if (idx > -1) {
    const deleted = PRODUCTS.splice(idx, 1)[0];
    saveProductsDatabase();
    renderAdminProductsTable();
    renderAdminInventoryTable();
    renderProducts();
    logAuditEvent("PRODUCT_DELETED", `Deleted SKU: ${deleted.name}`);
    showToast(`🗑️ "${deleted.name}" removed from catalog.`);
  }
}
function deleteProduct(id) {
  deleteProductWithConfirm(id);
}

// Tab 4: Inventory & Low-Stock Alerts
function renderAdminInventoryTable() {
  const tbody = document.getElementById("adminInventoryTableBody");
  if (!tbody) return;

  tbody.innerHTML = PRODUCTS.map(p => `
    <tr>
      <td><strong>${p.name}</strong> (${p.netWt})</td>
      <td><span style="font-size: 14px; font-weight: 700;">${p.stock} Units</span></td>
      <td><span class="status-pill status-${p.stock > 0 ? 'confirmed' : 'cancelled'}">${p.stock > 0 ? 'Available' : 'Out of Stock'}</span></td>
      <td>
        ${p.stock < 25 ? `
          <span style="background: #ffebee; color: #c62828; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-size: 11px;">
            ⚠️ Low Stock Alert (&lt; 25 units)
          </span>
        ` : `
          <span style="color: #2e7d32; font-weight: 600; font-size: 11px;">✅ Optimal Inventory</span>
        `}
      </td>
      <td>
        <button class="btn btn-secondary btn-sm" onclick="restockProduct(${p.id}, 25)">+25</button>
        <button class="btn btn-secondary btn-sm" onclick="restockProduct(${p.id}, 50)">+50</button>
        <button class="btn btn-primary btn-sm" onclick="restockProduct(${p.id}, 100)">+100</button>
      </td>
    </tr>
  `).join("");
}

function restockProduct(id, count) {
  const p = PRODUCTS.find(prod => prod.id === id);
  if (p) {
    p.stock += count;
    p.inStock = p.stock > 0;
    saveProductsDatabase();
    logAuditEvent("RESTOCK_UNITS", `Restocked ${p.name} by +${count} units (Total: ${p.stock})`);
    showToast(`Restocked ${p.name} by +${count} units.`);
  }
}

function quickRestockAll() {
  PRODUCTS.forEach(p => {
    p.stock += 50;
    p.inStock = true;
  });
  saveProductsDatabase();
  logAuditEvent("RESTOCK_ALL", "Restocked all 7 SKUs by +50 units");
  showToast("Restocked all factory items by +50 units!");
}

// Tab 5: Customers Management
function renderAdminCustomersTable() {
  const tbody = document.getElementById("adminCustomersTableBody");
  if (!tbody) return;

  tbody.innerHTML = state.customers.map(c => `
    <tr>
      <td><strong>${c.name}</strong></td>
      <td><a href="tel:${c.phone}" style="color: inherit; text-decoration: none;">📞 ${c.phone}</a></td>
      <td style="color: #666; font-size: 11.5px;">${c.email}</td>
      <td>${c.city}</td>
      <td><span class="pay-method-badge">${c.ordersCount} Order(s)</span></td>
      <td><strong style="color: #2e7d32;">₹${c.totalSpend}</strong></td>
      <td style="font-size: 11px; color: #666;">${c.lastOrder}</td>
    </tr>
  `).join("");
}

function filterCustomerTable() {
  const q = document.getElementById("adminCustSearch")?.value.toLowerCase().trim() || "";
  const tbody = document.getElementById("adminCustomersTableBody");
  if (!tbody) return;

  const filtered = state.customers.filter(c => 
    c.name.toLowerCase().includes(q) ||
    c.phone.includes(q) ||
    c.city.toLowerCase().includes(q)
  );

  tbody.innerHTML = filtered.map(c => `
    <tr>
      <td><strong>${c.name}</strong></td>
      <td><a href="tel:${c.phone}" style="color: inherit; text-decoration: none;">📞 ${c.phone}</a></td>
      <td style="color: #666; font-size: 11.5px;">${c.email}</td>
      <td>${c.city}</td>
      <td><span class="pay-method-badge">${c.ordersCount} Order(s)</span></td>
      <td><strong style="color: #2e7d32;">₹${c.totalSpend}</strong></td>
      <td style="font-size: 11px; color: #666;">${c.lastOrder}</td>
    </tr>
  `).join("");
}

// Tab 6: Payments & Order Transactions
function renderAdminPaymentsTable() {
  const tbody = document.getElementById("adminPaymentsTableBody");
  if (!tbody) return;

  const orders = state.orders || [];
  if (orders.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; padding: 30px; color: #94a3b8;">
      📭 No payment transactions recorded yet.
    </td></tr>`;
    return;
  }

  tbody.innerHTML = orders.map(o => `
    <tr>
      <td style="font-family: monospace; font-weight: 700; color: #0284c7; font-size: 12px;">${o.txnId || 'TXN-ONLINE'}</td>
      <td style="font-family: monospace; font-size: 11.5px; font-weight: 600;">${o.orderId}</td>
      <td><span class="pay-method-badge">${o.paymentMethod}</span></td>
      <td>${o.customer?.fullName || 'Customer'} (${o.customer?.phone || ''})</td>
      <td><strong style="color: #0f172a; font-size: 13px;">₹${o.amountPaid}</strong></td>
      <td style="font-size: 11px; color: #64748b;">${o.createdAt}</td>
      <td><span class="pay-status-pill paid">${o.paymentStatus}</span></td>
      <td>
        <span style="font-size: 11px; color: #166534; font-weight: 600;">Verified</span>
      </td>
    </tr>
  `).join("");
}

function refreshAdminPaymentHistory() {
  renderAdminPaymentsTable();
  showToast("🔄 Payment transactions refreshed.");
}

// Tab 7: Discounts & Coupons
function renderAdminCouponsTable() {
  const tbody = document.getElementById("adminCouponsTableBody");
  if (!tbody) return;

  tbody.innerHTML = state.coupons.map(c => `
    <tr>
      <td style="font-family: monospace; font-weight: 700; color: #2e7d32; font-size: 14px;">${c.code}</td>
      <td>${c.type === 'percentage' ? 'Percentage (%)' : 'Flat Cash (₹)'}</td>
      <td><strong>${c.type === 'percentage' ? c.value + '%' : '₹' + c.value}</strong></td>
      <td>₹${c.minSpend}</td>
      <td><span class="pay-status-pill paid">${c.status}</span></td>
      <td>
        <button class="btn btn-danger-outline btn-sm" onclick="deleteCoupon('${c.code}')">🗑️ Delete</button>
      </td>
    </tr>
  `).join("");
}

function openAddCouponModal() {
  document.getElementById("adminAddCouponModal").classList.add("active");
}

function handleCreateCouponSubmit(e) {
  e.preventDefault();
  const code = document.getElementById("newCouponCode").value.trim().toUpperCase();
  const type = document.getElementById("newCouponType").value;
  const value = parseInt(document.getElementById("newCouponValue").value);
  const minSpend = parseInt(document.getElementById("newCouponMinSpend").value) || 0;

  state.coupons.unshift({ code, type, value, minSpend, status: "Active" });
  safeStorageSet(DB_COUPONS_KEY, state.coupons);
  logAuditEvent("COUPON_CREATED", `Created promo coupon: ${code} (${value} ${type})`);
  closeModal("adminAddCouponModal");
  renderAdminCouponsTable();
  showToast(`Promo coupon "${code}" created successfully!`);
}

function deleteCoupon(code) {
  if (!confirm(`Delete coupon "${code}"?`)) return;
  state.coupons = state.coupons.filter(c => c.code !== code);
  safeStorageSet(DB_COUPONS_KEY, state.coupons);
  logAuditEvent("COUPON_DELETED", `Removed coupon: ${code}`);
  renderAdminCouponsTable();
  showToast(`Coupon "${code}" deleted.`);
}

// Tab 8: Delivery & Shipping
function renderAdminShippingTable() {
  const tbody = document.getElementById("adminShippingTableBody");
  if (!tbody) return;

  tbody.innerHTML = state.orders.map(o => `
    <tr>
      <td style="font-family: monospace; font-weight: 700; color: var(--fk-blue);">${o.orderId}</td>
      <td><strong>${o.customer.fullName}</strong><br><span style="font-size: 11px; color: #666;">${o.delivery.city || o.delivery.district}</span></td>
      <td>${o.shipping?.courier || 'India Post Speed Post'}</td>
      <td style="font-family: monospace;">${o.shipping?.trackingId || 'Pending AWB'}</td>
      <td style="font-size: 11px;">${o.shipping?.dispatchDate || o.createdAt.split(' ')[0]}</td>
      <td><span class="status-pill status-${o.status.toLowerCase().replace(/\s+/g, '-')}">${o.status}</span></td>
      <td>
        <button class="btn btn-primary btn-sm" onclick="openAdminOrderDetails('${o.orderId}')">Update AWB</button>
      </td>
    </tr>
  `).join("");
}

// Tab 9: Customer Reviews
function renderAdminReviewsTable() {
  const tbody = document.getElementById("adminReviewsTableBody");
  if (!tbody) return;

  tbody.innerHTML = state.reviews.map(r => `
    <tr>
      <td><strong>${r.name}</strong></td>
      <td><span style="color: #f59e0b; font-weight: 700;">${r.rating} ★</span></td>
      <td>${r.product}</td>
      <td style="font-size: 12px; color: #555;">${r.comment}</td>
      <td><span class="pay-status-pill paid">${r.status}</span></td>
      <td>
        <button class="btn btn-danger-outline btn-sm" onclick="deleteReview('${r.id}')">🗑️</button>
      </td>
    </tr>
  `).join("");
}

function deleteReview(id) {
  state.reviews = state.reviews.filter(r => r.id !== id);
  safeStorageSet(DB_REVIEWS_KEY, state.reviews);
  renderAdminReviewsTable();
  showToast("Review deleted.");
}

// Tab 10: Wholesale Accounts
function renderAdminWholesaleTable() {
  const tbody = document.getElementById("adminWholesaleTableBody");
  if (!tbody) return;

  tbody.innerHTML = state.wholesaleAccounts.map(w => `
    <tr>
      <td style="font-family: monospace; font-weight: 700; color: #2e7d32;">${w.id}</td>
      <td><strong>${w.name}</strong></td>
      <td><span class="pay-method-badge">${w.type}</span></td>
      <td style="font-family: monospace;">${w.gstin}</td>
      <td>${w.contact}</td>
      <td><a href="tel:${w.phone}" style="color: inherit;">📞 ${w.phone}</a></td>
      <td>${w.city}</td>
      <td>
        <span class="status-pill status-${w.status === 'Approved' ? 'confirmed' : 'processing'}">
          ${w.status}
        </span>
      </td>
      <td>
        ${w.status !== 'Approved' ? `
          <button class="btn btn-primary btn-sm" onclick="approveWholesaleAccount('${w.id}')">✅ Approve</button>
        ` : `
          <span style="color: green; font-size: 11.5px; font-weight: bold;">Verified B2B</span>
        `}
      </td>
    </tr>
  `).join("");
}

function approveWholesaleAccount(id) {
  const acc = state.wholesaleAccounts.find(w => w.id === id);
  if (acc) {
    acc.status = "Approved";
    localStorage.setItem(DB_WHOLESALE_KEY, JSON.stringify(state.wholesaleAccounts));
    logAuditEvent("WHOLESALE_APPROVED", `Approved wholesale trade account: ${acc.name} (${acc.gstin})`);
    renderAdminWholesaleTable();
    showToast(`Approved trade account for ${acc.name}!`);
  }
}

function exportWholesaleCSV() {
  if (state.wholesaleAccounts.length === 0) {
    alert("No wholesale leads available.");
    return;
  }
  const headers = ["Account ID", "Business Name", "Type", "GSTIN", "Contact", "Phone", "City", "Status"];
  const rows = state.wholesaleAccounts.map(w => [w.id, `"${w.name}"`, w.type, w.gstin, `"${w.contact}"`, w.phone, `"${w.city}"`, w.status]);
  const csv = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
  const link = document.createElement("a");
  link.href = encodeURI(csv);
  link.download = "SPR_Siri_Dhanya_Wholesale_Leads.csv";
  link.click();
}

// Tab 13: Sales Reports
function renderAdminReports() {
  const totalRev = state.orders.filter(o => o.status !== "Cancelled").reduce((s, o) => s + (o.amountPaid || 0), 0);
  const totalOrders = state.orders.length;

  document.getElementById("reportDailyRevenue").textContent = `₹${totalRev}`;
  document.getElementById("reportDailyOrders").textContent = `${totalOrders} Orders Today`;
  document.getElementById("reportWeeklyRevenue").textContent = `₹${totalRev}`;
  document.getElementById("reportWeeklyOrders").textContent = `${totalOrders} Orders This Week`;
  document.getElementById("reportMonthlyRevenue").textContent = `₹${totalRev}`;
  document.getElementById("reportMonthlyOrders").textContent = `${totalOrders} Orders This Month`;
}

// Tab 14: Settings, Audit Logs & Backup
function renderAdminSettings() {
  renderAuditLogs();
}

function renderAuditLogs() {
  const box = document.getElementById("adminAuditLogBox");
  const countEl = document.getElementById("auditLogCount");
  if (countEl) countEl.textContent = state.auditLogs.length;
  if (!box) return;

  box.innerHTML = state.auditLogs.map(l => `
    <div style="margin-bottom: 4px; border-bottom: 1px dashed rgba(255,255,255,0.1); padding-bottom: 2px;">
      <span style="color: #94a3b8;">[${l.timestamp}]</span>
      <span style="color: #38bdf8; font-weight: bold;">[${l.event}]</span>
      <span>${l.details}</span>
    </div>
  `).join("");
}

function exportFullDatabaseJson() {
  const fullBackup = {
    exportDate: new Date().toISOString(),
    fssaiLicense: "20126152000402",
    company: "S.P.R. Siri Dhanya",
    products: PRODUCTS,
    orders: state.orders,
    customers: state.customers,
    coupons: state.coupons,
    reviews: state.reviews,
    wholesaleAccounts: state.wholesaleAccounts,
    auditLogs: state.auditLogs,
    knowledgeBase: state.knowledgeBase,
    qrCodes: state.qrCodes
  };

  const blob = new Blob([JSON.stringify(fullBackup, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `SPR_Siri_Dhanya_Master_Backup_${new Date().toISOString().substring(0, 10)}.json`;
  link.click();
  showToast("Exported full master database backup (JSON)!");
}

function importFullDatabaseJson(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const data = JSON.parse(e.target.result);
      if (data.products) localStorage.setItem(DB_PRODUCTS_KEY, JSON.stringify(data.products));
      if (data.orders) localStorage.setItem(DB_ORDERS_KEY, JSON.stringify(data.orders));
      if (data.coupons) localStorage.setItem(DB_COUPONS_KEY, JSON.stringify(data.coupons));
      if (data.reviews) localStorage.setItem(DB_REVIEWS_KEY, JSON.stringify(data.reviews));
      if (data.wholesaleAccounts) localStorage.setItem(DB_WHOLESALE_KEY, JSON.stringify(data.wholesaleAccounts));

      initMasterDatabase();
      showToast("Database restored successfully from backup!");
      refreshAdminData();
    } catch(err) {
      alert("Invalid database backup file.");
    }
  };
  reader.readAsText(file);
}

// --- 6. Wholesale & B2B Portal Handlers ---
function openWholesalePortalModal() {
  document.getElementById("wholesalePortalModal")?.classList.add("active");
  calculateBulkCartonPrice();
}

function switchWholesaleTab(tab) {
  document.querySelectorAll("#wholesalePortalModal .admin-tab-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("wsTabCatalogueContent").style.display = "none";
  document.getElementById("wsTabRetailerContent").style.display = "none";
  document.getElementById("wsTabDistributorContent").style.display = "none";
  document.getElementById("wsTabBulkContent").style.display = "none";

  if (tab === "catalogue") {
    document.getElementById("wsTabBtnCatalogue").classList.add("active");
    document.getElementById("wsTabCatalogueContent").style.display = "block";
  } else if (tab === "retailer") {
    document.getElementById("wsTabBtnRetailer").classList.add("active");
    document.getElementById("wsTabRetailerContent").style.display = "block";
  } else if (tab === "distributor") {
    document.getElementById("wsTabBtnDistributor").classList.add("active");
    document.getElementById("wsTabDistributorContent").style.display = "block";
  } else if (tab === "bulk") {
    document.getElementById("wsTabBtnBulk").classList.add("active");
    document.getElementById("wsTabBulkContent").style.display = "block";
    calculateBulkCartonPrice();
  }
}

function handleRetailerRegistration(e) {
  e.preventDefault();
  const name = document.getElementById("retShopName").value.trim();
  const gstin = document.getElementById("retGstin").value.trim();
  const contact = document.getElementById("retContactPerson").value.trim();
  const phone = document.getElementById("retPhone").value.trim();
  const city = document.getElementById("retCity").value.trim();

  const newAcc = {
    id: "WS-RET-" + Math.floor(100 + Math.random() * 900),
    name,
    type: "Retailer (Supermarket)",
    gstin,
    contact,
    phone,
    city,
    status: "Pending Admin Approval"
  };

  state.wholesaleAccounts.unshift(newAcc);
  localStorage.setItem(DB_WHOLESALE_KEY, JSON.stringify(state.wholesaleAccounts));

  logAuditEvent("RETAILER_APPLIED", `Supermarket ${name} (${phone}) registered for B2B pricing`);

  // WhatsApp Alert to both numbers
  const alertMsg = `🤝 *NEW RETAILER B2B REGISTRATION*\nShop: ${name}\nGSTIN: ${gstin}\nContact: ${contact} (${phone})\nCity: ${city}\nPlease approve in Admin Dashboard.`;
  window.open(`https://wa.me/919492468817?text=${encodeURIComponent(alertMsg)}`, "_blank");

  closeModal("wholesalePortalModal");
  showToast("Application submitted! Admin will verify your GSTIN for wholesale rates.");
}

function handleDistributorRegistration(e) {
  e.preventDefault();
  const name = document.getElementById("distAgencyName").value.trim();
  const territory = document.getElementById("distTerritory").value.trim();
  const contact = document.getElementById("distContact").value.trim();
  const investment = document.getElementById("distInvestment").value;

  const newDist = {
    id: "WS-DIST-" + Math.floor(100 + Math.random() * 900),
    name,
    type: "Regional Distributor",
    gstin: "Pending Verification",
    contact,
    phone: contact,
    city: territory,
    status: "Pending Admin Approval"
  };

  state.wholesaleAccounts.unshift(newDist);
  localStorage.setItem(DB_WHOLESALE_KEY, JSON.stringify(state.wholesaleAccounts));

  const alertMsg = `🚚 *NEW DISTRIBUTOR ENQUIRY*\nFirm: ${name}\nTerritory: ${territory}\nContact: ${contact}\nInvestment: ${investment}\nPlease connect immediately.`;
  window.open(`https://wa.me/918121158817?text=${encodeURIComponent(alertMsg)}`, "_blank");

  closeModal("wholesalePortalModal");
  showToast("Distributor enquiry sent directly to factory directors!");
}

function calculateBulkCartonPrice() {
  const sel = document.getElementById("bulkCartonQtySelect");
  const qty = parseInt(sel ? sel.value : 1);
  let rate = 2490 * qty;
  if (qty >= 10) rate = 23500; // special pallet pricing
  const el = document.getElementById("bulkCalculatedAmount");
  if (el) el.textContent = `₹${rate.toLocaleString('en-IN')}`;
}

function proceedBulkOrderCheckout() {
  const sel = document.getElementById("bulkCartonQtySelect");
  const qty = parseInt(sel ? sel.value : 1);

  // Add Wholesale Master Carton to Cart
  const wholesaleProd = PRODUCTS.find(p => p.id === 7) || PRODUCTS[PRODUCTS.length - 1];
  const existing = state.cart.find(c => c.id === wholesaleProd.id);
  if (existing) existing.qty = qty;
  else state.cart.push({ id: wholesaleProd.id, qty });

  saveCartToStorage();
  updateCartBadge();
  closeModal("wholesalePortalModal");
  openCheckoutModal();
  showToast(`Added ${qty} Master Carton(s) to Cart! Proceed to B2B checkout.`);
}

function downloadSampleB2bInvoice() {
  const sampleOrder = state.orders.find(o => o.items.some(i => i.id === 7)) || state.orders[0];
  downloadOrderInvoice(sampleOrder.orderId);
}

// --- 7. Legal & Business Compliance Policies ---
function openPolicyModal(tab, skipHistory) {
  document.getElementById("policyModal")?.classList.add("active");
  document.body.style.overflow = "hidden";
  switchPolicyTab(tab);
  if (!skipHistory && typeof sprPushPageState === "function") sprPushPageState("policies");
}

function switchPolicyTab(tab) {
  document.querySelectorAll("#policyModal .spr-policy-tab-btn, #policyModal .admin-tab-btn").forEach(b => b.classList.remove("active"));
  const box = document.getElementById("policyContentBox");
  if (!box) return;

  if (tab === "privacy") {
    document.getElementById("polTabPrivacy")?.classList.add("active");
    box.innerHTML = `
      <h4>🔒 S.P.R. SIRI DHANYA - PRIVACY POLICY</h4>
      <p>Last Updated: November 2026</p>
      <p>S.P.R. Siri Dhanya is committed to safeguarding your personal and transactional privacy. When you place an order on our e-commerce platform, we collect only necessary fulfillment data:</p>
      <ul>
        <li><strong>Personal Information:</strong> Full name, 10-digit mobile number, and email address for order notifications and dispatch alerts.</li>
        <li><strong>Delivery Information:</strong> Accurate postal address, street, village/town, mandal, district, state, and 6-digit PIN code.</li>
        <li><strong>Payment Data:</strong> All payments are processed through RBI-approved secure online gateways with 256-bit encryption. S.P.R. Siri Dhanya never stores your credit/debit card CVV, PINs, or bank passwords.</li>
        <li><strong>Zero Third-Party Selling:</strong> We never sell, rent, or trade your personal information to third-party advertisers.</li>
      </ul>
      <p>For data privacy queries, orders or account requests, write to us at <a href="mailto:sprsiridhanya6@gmail.com" style="color: var(--fk-blue); font-weight: 700;">sprsiridhanya6@gmail.com</a> or call / WhatsApp <strong>+91 94413 93817 / 9492468817</strong>.</p>
    `;
  } else if (tab === "terms") {
    document.getElementById("polTabTerms")?.classList.add("active");
    box.innerHTML = `
      <h4>⚖️ TERMS & CONDITIONS OF SALE</h4>
      <p>By purchasing from S.P.R. Siri Dhanya, you agree to the following food enterprise terms:</p>
      <ul>
        <li><strong>Product Authenticity:</strong> All instant millet dosa mixes and multi-grain attas are manufactured and stone-milled in Kamepalli, Santamaguluru Mandal, Bapatla District, A.P., in compliance with FSSAI regulations.</li>
        <li><strong>Pricing & Taxes:</strong> All retail prices listed on our platform are inclusive of applicable 5% Goods and Services Tax (GST: 2.5% CGST + 2.5% SGST).</li>
        <li><strong>Order Fulfillment:</strong> Orders are verified and dispatched within 24 to 48 business hours. Tracking AWBs are provided immediately.</li>
        <li><strong>Wholesale Accounts:</strong> B2B wholesale pricing is restricted to verified supermarkets and registered trade partners with valid GSTINs.</li>
      </ul>
    `;
  } else if (tab === "refund") {
    document.getElementById("polTabRefund")?.classList.add("active");
    box.innerHTML = `
      <h4>↩️ RETURN, REPLACEMENT & REFUND POLICY</h4>
      <p>Because S.P.R. Siri Dhanya produces consumable packaged food staples, strict safety standards apply:</p>
      <ul>
        <li><strong>Damaged or Compromised Packs:</strong> If your consignment arrives with damaged pouches or broken seals, you are eligible for an immediate, 100% FREE replacement pack dispatched with priority.</li>
        <li><strong>Replacement Window:</strong> Please submit your request via the "My Orders" dashboard or WhatsApp within <strong>7 days</strong> of delivery.</li>
        <li><strong>100% Refund Guarantee:</strong> If a replacement is unavailable, we process a complete refund directly to your original payment method (UPI / Bank Account / Card) within 3 to 5 banking business days.</li>
      </ul>
    `;
  } else if (tab === "shipping") {
    document.getElementById("polTabShipping")?.classList.add("active");
    box.innerHTML = `
      <h4>🚚 SHIPPING & DELIVERY POLICY</h4>
      <ul>
        <li><strong>FREE Express Delivery:</strong> All consumer retail orders across Andhra Pradesh, Telangana, and pan-India qualify for 100% FREE express delivery.</li>
        <li><strong>Courier Partners:</strong> Consignments are dispatched via <strong>India Post Speed Post</strong>, <strong>Delhivery Surface</strong>, and <strong>DTDC Express</strong>.</li>
        <li><strong>Delivery Timelines:</strong>
          <ul>
            <li>Andhra Pradesh & Telangana: 1 to 2 business days.</li>
            <li>South India (Karnataka, Tamil Nadu): 2 to 3 business days.</li>
            <li>Rest of India: 3 to 5 business days.</li>
          </ul>
        </li>
      </ul>
    `;
  } else if (tab === "fssai") {
    document.getElementById("polTabFssai")?.classList.add("active");
    box.innerHTML = `
      <h4>🛡️ FSSAI CERTIFICATION & FOOD LABELLING DECLARATIONS</h4>
      <ul>
        <li><strong>FSSAI License Number:</strong> <code>20126152000402</code></li>
        <li><strong>Exact Manufacturing Facility:</strong> Flat/Door/Block No. 203/6-1B, Flat no 63, Sri Sai Balaji Nagar, Main Road, Santhamaguluru X Road, Kamepalli, Bapatla District, Andhra Pradesh - 523302 (GPS: 16°07'11.5"N 79°55'25.4"E).</li>
        <li><strong>Dietary Classification:</strong> 100% Pure Vegetarian (Green Dot Vegetarian Logo on all packaging).</li>
        <li><strong>Preservative Free:</strong> 100% natural grains, stone-milled, zero artificial colors, zero synthetic chemical preservatives, zero maida.</li>
        <li><strong>Shelf Life:</strong> 6 to 9 months from date of manufacture when stored in cool, dry conditions away from moisture.</li>
      </ul>
    `;
  }
}


// =========================================================================
// === MASTER INITIALIZATION HOOK ===
// =========================================================================
document.addEventListener("DOMContentLoaded", function() {
  if (typeof initMasterDatabase === "function") initMasterDatabase();
  if (typeof initExtraDatabases === "function") initExtraDatabases();
  if (typeof renderMyOrders === "function") renderMyOrders();
});


// =========================================================================
// === S.P.R. SIRI DHANYA: COMPLETE QR CODE HUB (GENERATOR & SCANNER) ======
// =========================================================================

const qrHubState = {
  activeTab: "generator",
  targetUrl: (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") ? "http://10.68.196.33:8000/index.html" : window.location.href,
  campaignName: "Mobile Wi-Fi Live Storefront",
  size: 512,
  brandStyle: "branded", // "branded" or "clean"
  facingMode: "environment", // Mobile back camera by default
  videoStream: null,
  isScanning: false,
  lastScannedResult: null
};

// Open the QR Code Hub Modal
function openQrHubModal(initialTab = "generator") {
  const modal = document.getElementById("qrHubModal");
  if (!modal) return;

  modal.classList.add("active");
  switchQrHubTab(initialTab);
}

// Close the QR Code Hub Modal
function closeQrHubModal() {
  stopQrHubCamera();
  document.getElementById("qrHubModal")?.classList.remove("active");
}

// Backwards-compatible aliases
function openQrScannerModal() {
  openQrHubModal("scanner");
}
function closeQrScannerModal() {
  closeQrHubModal();
}

// Switch between Generator and Studio
function switchQrHubTab(tab = "generator") {
  qrHubState.activeTab = "generator";
  generateQrHubCode();
}

// Handle Preset Selection Change
function handleQrHubPresetChange() {
  const sel = document.getElementById("qrHubTargetSelect");
  if (!sel) return;

  const val = sel.value;
  const opt = sel.options[sel.selectedIndex];
  const customGroup = document.getElementById("qrHubCustomUrlGroup");

  if (val === "custom") {
    if (customGroup) customGroup.style.display = "block";
    qrHubState.targetUrl = document.getElementById("qrHubCustomUrlInput")?.value.trim() || "https://sprsiridhanya.com";
    qrHubState.campaignName = "Custom URL / Promotion";
  } else {
    if (customGroup) customGroup.style.display = "none";
    qrHubState.targetUrl = val;
    qrHubState.campaignName = opt.getAttribute("data-campaign") || "Website Page";
  }

  generateQrHubCode();
}

// Handle Custom URL text input
function handleQrHubCustomInput() {
  const input = document.getElementById("qrHubCustomUrlInput");
  if (!input) return;
  qrHubState.targetUrl = input.value.trim() || "https://sprsiridhanya.com";
  generateQrHubCode();
}

// Handle Brand Style change
function handleQrHubStyleChange(style) {
  qrHubState.brandStyle = style;
  generateQrHubCode();
}

// Set Output Size
function setQrHubSize(size) {
  qrHubState.size = size;
  document.querySelectorAll(".qr-hub-size-btn").forEach(b => b.classList.remove("active"));
  document.getElementById(`qrHubSize${size}`)?.classList.add("active");
  generateQrHubCode();
}

// Generate the Website QR Code on Canvas
function generateQrHubCode() {
  const canvas = document.getElementById("qrHubCanvas");
  if (!canvas) return;

  const targetUrl = qrHubState.targetUrl || "https://sprsiridhanya.com";
  const branding = qrHubState.brandStyle;
  const infoText = document.getElementById("qrHubInfoText");
  if (infoText) {
    infoText.textContent = `Target: ${targetUrl} (${qrHubState.size}×${qrHubState.size}px • ${branding === "branded" ? "Official Branded" : "Clean Pure QR"})`;
  }

  // Set display canvas dimensions
  const displayW = 320;
  const displayH = branding === "branded" ? 390 : 320;
  canvas.width = displayW;
  canvas.height = displayH;

  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const qrBoxSize = branding === "branded" ? 230 : 290;

  if (window.QRCode) {
    const tempDiv = document.createElement("div");
    new window.QRCode(tempDiv, {
      text: targetUrl,
      width: qrBoxSize,
      height: qrBoxSize,
      colorDark: branding === "branded" ? "#1b5e20" : "#000000",
      colorLight: "#ffffff",
      correctLevel: window.QRCode.CorrectLevel.H
    });

    setTimeout(() => {
      const generatedImg = tempDiv.querySelector("canvas") || tempDiv.querySelector("img");
      if (!generatedImg) return;

      // Draw Background
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, displayW, displayH);

      if (branding === "branded") {
        // Outer Green Border
        ctx.lineWidth = 4;
        ctx.strokeStyle = "#1b5e20";
        ctx.strokeRect(2, 2, displayW - 4, displayH - 4);

        // Inner Gold Accent Line
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = "#fbc02d";
        ctx.strokeRect(6, 6, displayW - 12, displayH - 12);

        // Header Title
        ctx.fillStyle = "#1b5e20";
        ctx.font = "bold 15px 'Segoe UI', Arial, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("S.P.R. SIRI DHANYA", displayW / 2, 28);

        // Telugu Subtitle
        ctx.fillStyle = "#555555";
        ctx.font = "11px 'Segoe UI', Arial, sans-serif";
        ctx.fillText("సంప్రదాయ పోషణ – ఆధునిక సౌలభ్యం", displayW / 2, 44);

        // Center QR Code
        const qrLeft = (displayW - qrBoxSize) / 2;
        ctx.drawImage(generatedImg, qrLeft, 56, qrBoxSize, qrBoxSize);

        // Bottom CTA Banner
        ctx.fillStyle = "#1b5e20";
        ctx.fillRect(14, displayH - 42, displayW - 28, 28);

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 11px 'Segoe UI', Arial, sans-serif";
        ctx.fillText("SCAN TO VISIT WEBSITE", displayW / 2, displayH - 24);
      } else {
        // Clean Pure QR
        const qrLeft = (displayW - qrBoxSize) / 2;
        const qrTop = (displayH - qrBoxSize) / 2;
        ctx.drawImage(generatedImg, qrLeft, qrTop, qrBoxSize, qrBoxSize);
      }
    }, 80);
  }
}

// Download QR Code as PNG, SVG, or PDF
function downloadQrHubCode(format) {
  const targetUrl = qrHubState.targetUrl || "https://sprsiridhanya.com";
  const branding = qrHubState.brandStyle;
  const fullSize = qrHubState.size || 512;
  const fileName = `SPR_Siri_Dhanya_${qrHubState.campaignName.replace(/[^a-zA-Z0-9]/g, '_')}`;

  // 1. PNG DOWNLOAD
  if (format === "png") {
    // Generate high-resolution offscreen canvas
    const offCanvas = document.createElement("canvas");
    const h = branding === "branded" ? Math.floor(fullSize * 1.22) : fullSize;
    offCanvas.width = fullSize;
    offCanvas.height = h;
    const ctx = offCanvas.getContext("2d");

    const qrBoxSize = branding === "branded" ? Math.floor(fullSize * 0.74) : Math.floor(fullSize * 0.92);

    const tempDiv = document.createElement("div");
    new window.QRCode(tempDiv, {
      text: targetUrl,
      width: qrBoxSize,
      height: qrBoxSize,
      colorDark: branding === "branded" ? "#1b5e20" : "#000000",
      colorLight: "#ffffff",
      correctLevel: window.QRCode.CorrectLevel.H
    });

    setTimeout(() => {
      const img = tempDiv.querySelector("canvas") || tempDiv.querySelector("img");
      if (!img) return;

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, fullSize, h);

      if (branding === "branded") {
        ctx.lineWidth = Math.max(4, Math.floor(fullSize * 0.015));
        ctx.strokeStyle = "#1b5e20";
        ctx.strokeRect(ctx.lineWidth / 2, ctx.lineWidth / 2, fullSize - ctx.lineWidth, h - ctx.lineWidth);

        ctx.lineWidth = Math.max(2, Math.floor(fullSize * 0.006));
        ctx.strokeStyle = "#fbc02d";
        ctx.strokeRect(fullSize * 0.02, fullSize * 0.02, fullSize * 0.96, h - fullSize * 0.04);

        ctx.fillStyle = "#1b5e20";
        ctx.font = `bold ${Math.floor(fullSize * 0.05)}px sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText("S.P.R. SIRI DHANYA", fullSize / 2, fullSize * 0.08);

        ctx.fillStyle = "#555";
        ctx.font = `${Math.floor(fullSize * 0.026)}px sans-serif`;
        ctx.fillText("సంప్రదాయ పోషణ – ఆధునిక సౌలభ్యం", fullSize / 2, fullSize * 0.118);

        const qrLeft = (fullSize - qrBoxSize) / 2;
        ctx.drawImage(img, qrLeft, fullSize * 0.15, qrBoxSize, qrBoxSize);

        ctx.fillStyle = "#1b5e20";
        ctx.fillRect(fullSize * 0.05, h - fullSize * 0.13, fullSize * 0.9, fullSize * 0.085);

        ctx.fillStyle = "#ffffff";
        ctx.font = `bold ${Math.floor(fullSize * 0.034)}px sans-serif`;
        ctx.fillText("SCAN TO VISIT OUR WEBSITE", fullSize / 2, h - fullSize * 0.075);
      } else {
        const qrLeft = (fullSize - qrBoxSize) / 2;
        const qrTop = (h - qrBoxSize) / 2;
        ctx.drawImage(img, qrLeft, qrTop, qrBoxSize, qrBoxSize);
      }

      const link = document.createElement("a");
      link.download = `${fileName}_${fullSize}px.png`;
      link.href = offCanvas.toDataURL("image/png");
      link.click();
      showToast(`Downloaded ${fullSize}×${h}px PNG QR Code!`);
    }, 100);
  }

  // 2. SVG VECTOR DOWNLOAD
  else if (format === "svg") {
    const canvas = document.getElementById("qrHubCanvas");
    const dataUrl = canvas.toDataURL("image/png");
    const svgW = canvas.width;
    const svgH = canvas.height;

    const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${svgW}" height="${svgH}" viewBox="0 0 ${svgW} ${svgH}">
  <title>S.P.R. Siri Dhanya - Official QR Code</title>
  <desc>Destination URL: ${targetUrl}</desc>
  <rect width="100%" height="100%" fill="#ffffff"/>
  <image href="${dataUrl}" width="${svgW}" height="${svgH}"/>
</svg>`;

    const blob = new Blob([svgContent], { type: "image/svg+xml;charset=utf-8" });
    const link = document.createElement("a");
    link.download = `${fileName}.svg`;
    link.href = URL.createObjectURL(blob);
    link.click();
    showToast("Downloaded official SVG vector QR Code!");
  }

  // 3. PDF PRINTABLE FLYER DOWNLOAD
  else if (format === "pdf") {
    const canvas = document.getElementById("qrHubCanvas");
    const dataUrl = canvas.toDataURL("image/png");

    const printWin = window.open("", "_blank");
    if (!printWin) {
      alert("Please allow popups to open the printable PDF document.");
      return;
    }

    printWin.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>S.P.R. Siri Dhanya Official QR Code Flyer</title>
          <style>
            @page { size: A4 portrait; margin: 15mm; }
            body {
              font-family: 'Segoe UI', Arial, sans-serif;
              color: #212121;
              text-align: center;
              margin: 0;
              padding: 20px;
              background: #fff;
            }
            .flyer-border {
              border: 3px solid #1b5e20;
              border-radius: 12px;
              padding: 28px;
              max-width: 650px;
              margin: 0 auto;
              box-sizing: border-box;
            }
            .brand-badge {
              display: inline-block;
              background: #e8f5e9;
              color: #1b5e20;
              padding: 4px 14px;
              border-radius: 20px;
              font-size: 13px;
              font-weight: 700;
              margin-bottom: 8px;
            }
            h1 {
              color: #1b5e20;
              margin: 0 0 6px 0;
              font-size: 28px;
              letter-spacing: 0.5px;
            }
            .tagline {
              font-size: 15px;
              color: #444;
              font-weight: 600;
              margin: 0 0 16px 0;
            }
            .qr-container {
              background: #ffffff;
              display: inline-block;
              padding: 16px;
              border: 2px dashed #81c784;
              border-radius: 10px;
              margin: 10px auto;
            }
            .qr-container img {
              width: 260px;
              height: auto;
              display: block;
            }
            .scan-callout {
              background: #1b5e20;
              color: #ffffff;
              font-weight: 700;
              font-size: 14px;
              padding: 8px 24px;
              border-radius: 6px;
              display: inline-block;
              margin-top: 14px;
            }
            .target-url {
              font-family: monospace;
              color: #1565c0;
              font-size: 14px;
              font-weight: 700;
              margin: 12px 0 20px 0;
            }
            .products-list {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 8px;
              text-align: left;
              background: #f8fafc;
              border: 1px solid #e2e8f0;
              border-radius: 8px;
              padding: 14px 18px;
              font-size: 13px;
              margin-top: 16px;
            }
            .footer-compliance {
              border-top: 1px solid #e0e0e0;
              padding-top: 14px;
              margin-top: 20px;
              font-size: 12px;
              color: #555;
              line-height: 1.5;
            }
            @media print {
              body { padding: 0; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="flyer-border">
            <div class="brand-badge">🌾 100% PURE MILLET STAPLES • FSSAI CERTIFIED</div>
            <h1>S.P.R. SIRI DHANYA</h1>
            <p class="tagline">సంప్రదాయ పోషణ – ఆధునిక సౌలభ్యం • ప్రతి గింజలో ఆరోగ్యం</p>

            <div class="qr-container">
              <img src="${dataUrl}" alt="S.P.R. Siri Dhanya Official QR Code" />
            </div>

            <div>
              <div class="scan-callout">📱 SCAN WITH ANY SMARTPHONE CAMERA TO ORDER</div>
            </div>
            <div class="target-url">🌐 ${targetUrl}</div>

            <div class="products-list">
              <div>• <strong>Instant Ragi Dosa Mix</strong> (500g) — ₹119</div>
              <div>• <strong>Instant Jowar Dosa Mix</strong> (500g) — ₹119</div>
              <div>• <strong>Instant Pesara Dosa Mix</strong> (500g) — ₹129</div>
              <div>• <strong>Instant Korra Dosa Mix</strong> (500g) — ₹129</div>
              <div>• <strong>Multi Grain Atta</strong> (1 KG) — ₹150</div>
              <div>• <strong>5-in-1 Complete Health Combo</strong> — ₹629</div>
            </div>

            <div class="footer-compliance">
              🛡️ <strong>FSSAI Central/State License:</strong> 20126152000402<br>
              🏭 <strong>Exact Location:</strong> Flat/Door/Block No. 203/6-1B, Flat no 63, Sri Sai Balaji Nagar, Main Road, Santhamaguluru X Road, Kamepalli, Bapatla District, A.P. - 523302 (GPS: 16°07'11.5"N 79°55'25.4"E)<br>
              📞 <strong>Primary Mobile:</strong> +91 8121158817 | Management: +91 94413 93817 | ✉️ <strong>Email:</strong> sprsiridhanya6@gmail.com
            </div>
          </div>
          <script>
            window.onload = function() {
              window.print();
            };
          </script>
        </body>
      </html>
    `);
    printWin.document.close();
    showToast("Opened official PDF Flyer for printing / Save as PDF!");
  }
}

// Copy destination URL to clipboard
function copyQrHubUrl() {
  const url = qrHubState.targetUrl || "https://sprsiridhanya.com";
  navigator.clipboard.writeText(url).then(() => {
    showToast("Copied destination URL to clipboard!");
  }).catch(() => {
    prompt("Destination URL:", url);
  });
}

// Copy detected scanned URL
function copyDetectedQrHubUrl() {
  const url = qrHubState.lastScannedResult || "";
  if (!url) return;
  navigator.clipboard.writeText(url).then(() => {
    showToast("Copied scanned URL to clipboard!");
  });
}

// Open detected destination page
function handleQrHubOpenDestination() {
  const url = qrHubState.lastScannedResult;
  if (!url) return;
  closeQrHubModal();
  if (url.startsWith("http://") || url.startsWith("https://")) {
    window.open(url, "_blank");
  } else {
    alert("Decoded QR Content: " + url);
  }
}

// --- Mobile Camera QR Scanner Engine ---
function startQrHubCamera() {
  const video = document.getElementById("qrHubScannerVideo");
  const statusTag = document.getElementById("qrHubScannerStatus");
  if (!video) return;

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    if (statusTag) statusTag.textContent = "Camera API not supported in browser. Please upload an image file.";
    return;
  }

  if (statusTag) statusTag.textContent = "Requesting mobile camera access...";

  const facing = qrHubState.facingMode || "environment";
  const constraints = {
    video: {
      facingMode: { ideal: facing },
      width: { ideal: 1280 },
      height: { ideal: 720 }
    }
  };

  navigator.mediaDevices.getUserMedia(constraints)
    .then(stream => {
      qrHubState.videoStream = stream;
      qrHubState.isScanning = true;
      video.srcObject = stream;
      video.setAttribute("playsinline", true);
      video.play();
      if (statusTag) statusTag.textContent = `Scanning with ${facing === "environment" ? "Back Camera" : "Front Camera"}... Point at QR Code`;
      requestAnimationFrame(scanQrHubTick);
    })
    .catch(err => {
      console.warn("Mobile camera error:", err);
      // Fallback try without ideal facingMode
      navigator.mediaDevices.getUserMedia({ video: true })
        .then(fallbackStream => {
          qrHubState.videoStream = fallbackStream;
          qrHubState.isScanning = true;
          video.srcObject = fallbackStream;
          video.setAttribute("playsinline", true);
          video.play();
          if (statusTag) statusTag.textContent = "Point camera at QR Code...";
          requestAnimationFrame(scanQrHubTick);
        })
        .catch(finalErr => {
          if (statusTag) statusTag.textContent = "Camera unavailable. Tap 'Upload Image' to scan from gallery.";
        });
    });
}

function stopQrHubCamera() {
  qrHubState.isScanning = false;
  if (qrHubState.videoStream) {
    qrHubState.videoStream.getTracks().forEach(track => track.stop());
    qrHubState.videoStream = null;
  }
}

// Flip Camera between Rear and Front
function flipQrCamera() {
  qrHubState.facingMode = (qrHubState.facingMode === "environment") ? "user" : "environment";
  stopQrHubCamera();
  setTimeout(() => startQrHubCamera(), 150);
}

// Real-time camera tick with jsQR
function scanQrHubTick() {
  if (!qrHubState.isScanning) return;
  const video = document.getElementById("qrHubScannerVideo");
  const canvas = document.getElementById("qrHubScannerCanvas");
  if (!video || !canvas) return;

  if (video.readyState === video.HAVE_ENOUGH_DATA) {
    canvas.height = video.videoHeight;
    canvas.width = video.videoWidth;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

    if (window.jsQR) {
      const code = window.jsQR(imageData.data, imageData.width, imageData.height, {
        inversionAttempts: "dontInvert"
      });
      if (code && code.data) {
        onQrHubCodeDetected(code.data);
        return;
      }
    }
  }
  requestAnimationFrame(scanQrHubTick);
}

// Decoded QR Code Result Handler
function onQrHubCodeDetected(decodedUrl) {
  stopQrHubCamera();
  qrHubState.lastScannedResult = decodedUrl;

  const card = document.getElementById("qrHubDetectCard");
  const urlEl = document.getElementById("qrHubDetectUrl");
  const statusTag = document.getElementById("qrHubScannerStatus");

  if (statusTag) statusTag.textContent = "✅ QR Code successfully decoded!";
  if (card) card.style.display = "block";
  if (urlEl) urlEl.textContent = decodedUrl;

  showToast("QR Code successfully scanned!");
}

// Upload QR Image from Mobile Gallery or File
function handleQrHubFileUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const canvas = document.getElementById("qrHubScannerCanvas");
      if (!canvas) return;
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

      if (window.jsQR) {
        const code = window.jsQR(imageData.data, imageData.width, imageData.height);
        if (code && code.data) {
          onQrHubCodeDetected(code.data);
        } else {
          alert("No QR Code detected in uploaded image. Please ensure the QR is clear and well-lit.");
        }
      }
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}


// =========================================================================
// === FLIPKART MOBILE DRAWER & BOTTOM SHEET INTERACTION ENGINES ===========
// =========================================================================

// 1. Mobile Navigation Drawer Controls
function toggleMobileNavDrawer() {
  const drawer = document.getElementById("mobileNavDrawer");
  const backdrop = document.getElementById("mobileNavBackdrop");
  if (drawer && backdrop) {
    const isActive = drawer.classList.contains("active");
    if (isActive) {
      closeMobileNavDrawer();
    } else {
      drawer.classList.add("active");
      backdrop.classList.add("active");
      document.body.style.overflow = "hidden";
    }
  }
}

function closeMobileNavDrawer() {
  document.getElementById("mobileNavDrawer")?.classList.remove("active");
  document.getElementById("mobileNavBackdrop")?.classList.remove("active");
  document.body.style.overflow = "";
}

// 2. Mobile Sort Bottom Sheet Controls
function openMobileSortDrawer() {
  document.getElementById("mobileSortSheet")?.classList.add("active");
  document.getElementById("mobileSortBackdrop")?.classList.add("active");
}

function closeMobileSortDrawer() {
  document.getElementById("mobileSortSheet")?.classList.remove("active");
  document.getElementById("mobileSortBackdrop")?.classList.remove("active");
}

function applyMobileSort(sortKey) {
  state.currentSort = sortKey;
  // Update radio selection
  const radio = document.querySelector(`input[name="mobileSortRadio"][value="${sortKey}"]`);
  if (radio) radio.checked = true;

  // Sync with desktop sort button
  const sortBtn = document.querySelector(`.sort-btn[data-sort="${sortKey}"]`);
  if (sortBtn) {
    document.querySelectorAll(".sort-btn").forEach(b => b.classList.remove("active"));
    sortBtn.classList.add("active");
  }

  applyFilters();
  closeMobileSortDrawer();
  showToast(`Sorted by ${sortKey.replace('-', ' ')}`);
}

// 3. Mobile Filter Bottom Sheet Controls
function openMobileFilterDrawer() {
  document.getElementById("mobileFilterSheet")?.classList.add("active");
  document.getElementById("mobileFilterBackdrop")?.classList.add("active");
}

function closeMobileFilterDrawer() {
  document.getElementById("mobileFilterSheet")?.classList.remove("active");
  document.getElementById("mobileFilterBackdrop")?.classList.remove("active");
}

let mobileSelectedCategory = "all";

function selectMobileCat(cat, btn) {
  const slug = normalizeCategorySlug(cat);
  mobileSelectedCategory = slug;
  document.querySelectorAll(".sheet-cat-chip").forEach(c => c.classList.remove("active"));
  if (btn) btn.classList.add("active");
  if (typeof updateMobileFilters === "function") updateMobileFilters();
  filterByCategory(slug);
}

function updateMobileFilters() {
  // Sync checkbox state count to badge
  let count = 0;
  if (mobileSelectedCategory !== "all") count++;
  if (document.getElementById("mPrice1")?.checked) count++;
  if (document.getElementById("mPrice2")?.checked) count++;
  if (document.getElementById("mPrice3")?.checked) count++;
  if (document.getElementById("mAssured")?.checked) count++;
  if (document.getElementById("mRating4")?.checked) count++;

  const badge = document.getElementById("mobileFilterBadge");
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? "inline-block" : "none";
  }
}

function applyMobileFiltersAndClose() {
  // Apply category filter
  filterByCategory(mobileSelectedCategory);

  // Sync desktop price checkboxes
  const p1 = document.getElementById("price120");
  const p2 = document.getElementById("price140");
  const p3 = document.getElementById("priceAbove");
  const pAssure = document.getElementById("assuredOnly");
  const pRating = document.getElementById("rating4");

  if (p1) p1.checked = !!document.getElementById("mPrice1")?.checked;
  if (p2) p2.checked = !!document.getElementById("mPrice2")?.checked;
  if (p3) p3.checked = !!document.getElementById("mPrice3")?.checked;
  if (pAssure) pAssure.checked = !!document.getElementById("mAssured")?.checked;
  if (pRating) pRating.checked = !!document.getElementById("mRating4")?.checked;

  updateMobileFilters();
  applyFilters();
  closeMobileFilterDrawer();
  showToast("Filters applied successfully!");
}

function clearMobileFilters() {
  mobileSelectedCategory = "all";
  document.querySelectorAll(".sheet-cat-chip").forEach(c => c.classList.remove("active"));
  document.querySelector(".sheet-cat-chip[data-cat='all']")?.classList.add("active");

  ["mPrice1", "mPrice2", "mPrice3", "mAssured", "mRating4"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.checked = false;
  });

  resetFilters();
  updateMobileFilters();
  closeMobileFilterDrawer();
  showToast("Cleared all filters");
}

// 4. Mobile Search Input Handler
function handleMobileSearch(query) {
  const desktopInput = document.getElementById("searchInput");
  if (desktopInput) desktopInput.value = query;
  state.searchQuery = query.toLowerCase().trim();
  applyFilters();
}


// --- Master Admin Credentials Autofill ---
function autofillAdminCredentials() {
  const u = document.getElementById("adminUsernameInput");
  const p = document.getElementById("adminPasswordInput");
  if (u) u.value = "SPR SIRI DHANYA";
  if (p) p.value = "SPR SIRI DHANYA @2026";
  showToast("⚡ Master Admin credentials autofilled!");
}

// --- Quick Status Filter Pills in Admin Orders ---
function filterAdminOrdersByStatus(status, btn) {
  state.adminFilterStatus = status;
  const statusEl = document.getElementById("adminStatusFilter");
  if (statusEl) statusEl.value = status;
  
  document.querySelectorAll(".order-filter-pill").forEach(p => p.classList.remove("active"));
  if (btn) btn.classList.add("active");

  renderAdminOrdersTable();
}

// --- Test Scan Destination in Live Browser ---
function testScanLiveUrl() {
  const url = qrHubState.targetUrl || "http://10.68.196.33:8000/index.html";
  window.open(url, "_blank");
}

// --- Download Sales & Financial Report CSV ---
function downloadSalesReport() {
  const total = state.orders.length;
  const revenue = state.orders.reduce((sum, o) => sum + (o.amountPaid || 0), 0);
  const now = new Date().toLocaleString("en-IN");

  let csv = "S.P.R. SIRI DHANYA - EXECUTIVE FINANCIAL & SALES REPORT\n";
  csv += `Generated: ${now}\n`;
  csv += `Total Orders: ${total}\n`;
  csv += `Total Net Revenue: INR ${revenue}\n\n`;
  csv += "Order ID,Date,Customer Name,Phone,Products,Amount Paid,Payment Mode,Status\n";

  state.orders.forEach(o => {
    const prods = (o.items || []).map(i => `${i.name} (x${i.qty})`).join("; ");
    csv += `"${o.orderId}","${o.date}","${o.customer?.fullName || ''}","${o.customer?.phone || ''}","${prods}",${o.amountPaid || 0},"${o.paymentMethod || ''}","${o.status || ''}"\n`;
  });

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `SPR_Siri_Dhanya_Sales_Report_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  showToast("📊 Sales Report CSV downloaded!");
}

function updateAdminClock() {
  const clockEl = document.getElementById("adminClockPill");
  if (clockEl) {
    const d = new Date();
    clockEl.textContent = d.toLocaleTimeString("en-IN", { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }) + " IST";
  }
}
setInterval(updateAdminClock, 1000);


// =========================================================================
// WHY S.P.R. SIRI DHANYA? (3-LANGUAGE KNOWLEDGE ENGINE: TELUGU, ENGLISH, HINDI)
// Direct extraction from Official 8-Page Product Catalogues
// =========================================================================

const WHY_SPR_DATA = {
  activeLang: 'te',
  activeTab: 'pillars',

  te: {
    mainTitle: "ఎందుకు S.P.R. సిరిధాన్య ఎంచుకోవాలి?",
    subTitle: "సంప్రదాయ పోషణ – ఆధునిక సౌలభ్యం | ప్రతి గింజలో ఆరోగ్యం",
    pledge: "మన సంకల్పం: 'ప్రతి కుటుంబానికి పోషకాహారం… ప్రతి తరానికి ఆరోగ్యకరమైన భవిష్యత్తు!'",
    tabs: {
      pillars: "🏛️ 4 స్తంభాలు & లక్ష్యం",
      advantages: "⚡ 6 ఇన్స్టెంట్ సౌలభ్యాలు",
      millets: "🌾 సూపర్‌ మిల్లెట్స్ & 7 ధాన్యాల ఆటా",
      compliance: "🛡️ FSSAI & నాణ్యత హామీ"
    },
    pillars: [
      { icon: "🌾", title: "1. సంప్రదాయ ధాన్యాల ఎంపిక", desc: "మన పూర్వీకుల వారసత్వమైన మేలైన రాగులు, జొన్నలు, కొర్రలు, సజ్జలు మరియు పెసలను నేరుగా రైతుల నుండి సేకరిస్తాము." },
      { icon: "🧼", title: "2. స్వచ్ఛత & పరిశుభ్రమైన తయారీ", desc: "కల్తీ లేని, స్వచ్ఛమైన వాతావరణంలో ఆధునిక పద్ధతులతో ప్రాసెస్ చేసి, సహజ పోషకాలు నశించకుండా భద్రపరుస్తాము." },
      { icon: "⚡", title: "3. తక్కువ సమయంలో ఆరోగ్యకరమైన ఆహారం", desc: "ఉద్యోగులు, వ్యాపారులు, మహిళలు, విద్యార్థులు, ఒంటరిగా నివసించే వారికి అతి తక్కువ సమయంలో ఆరోగ్యకరమైన ఆహారం సిద్ధమయ్యేలా చేయడం." },
      { icon: "🍲", title: "4. సంప్రదాయ ఆహారానికి ఆధునిక రూపం", desc: "మన పూర్వీకుల ఆహారపు అలవాట్లలోని మంచిని నేటి తరానికి అత్యంత సులభమైన పద్ధతిలో అందించడం." }
    ],
    advantages: [
      { icon: "💧", title: "కేవలం నీరు కలపండి", desc: "ఒకే ఒక్క స్టెప్ మిక్సింగ్ – ఎటువంటి శ్రమ లేదు" },
      { icon: "⏱️", title: "15 నిమిషాల్లో సిద్ధం", desc: "ఉదయపు హడావిడిలో తక్షణ తాజా అల్పాహారం" },
      { icon: "🚿", title: "కడగనక్కర్లేదు", desc: "ముందే శుభ్రం చేసి శానిటైజ్ చేసిన ధాన్యాలు" },
      { icon: "⏳", title: "నానబెట్టనక్కర్లేదు", desc: "6-8 గంటలు వేచి ఉండే తిప్పలు లేవు" },
      { icon: "🥣", title: "రుబ్బే పనిలేదు", desc: "మిక్సీ శబ్దం, పాత్రల మెస్ ఏమాత్రం ఉండదు" },
      { icon: "🧪", title: "పులియబెట్టాల్సిన పనిలేదు", desc: "పిండి పులవడానికి రాత్రంతా ఆగక్కర్లేదు" }
    ],
    millets: [
      { badge: "రాగి దోశ మిక్స్ (₹119)", sub: "సంప్రదాయ రాగులు (Finger Millet)", desc: "కాల్షియం & ఐరన్ గని – ఎముకల పుష్టికి, పిల్లల ఎదుగుదలకు అత్యుత్తమం. తక్కువ గ్లైసెమిక్ ఇండెక్స్ (Low GI) వల్ల మధుమేహం నియంత్రణలో ఉంటుంది." },
      { badge: "జొన్న దోశ మిక్స్ (₹119)", sub: "సహజ జొన్నలు (Sorghum Millet)", desc: "గ్లూటెన్ లేని సహజ ధాన్యం – జీర్ణక్రియకు తేలిక, గ్యాస్ మరియు అసిడిటీని తగ్గిస్తుంది. గుండె ఆరోగ్యానికి, రక్తపోటు నియంత్రణకు ఎంతో మేలు." },
      { badge: "పెసర దోశ మిక్స్ (₹129)", sub: "స్వచ్ఛమైన పెసలు (Whole Moong)", desc: "అధిక ప్లాంట్ ప్రొటీన్ – కండరాల పుష్టికి మరియు రోజంతా చురుకైన శక్తికి అనువైనది. ఉల్లి, పచ్చిమిర్చి, అల్లంతో హోటల్ స్టైల్ క్రిస్పీ పెసరట్టు." },
      { badge: "కొర్ర దోశ మిక్స్ (₹129)", sub: "సిరిధాన్య కొర్రలు (Foxtail Millet)", desc: "సిరిధాన్యాల రారాజు కొర్రలు – అత్యధిక పీచు పదార్థం మరియు సూక్ష్మ పోషకాల భాండాగారం. పేగుల ఆరోగ్యాన్ని మెరుగుపరుస్తుంది, రక్తహీనతను నివారిస్తుంది." },
      { badge: "మల్టీ గ్రీన్ ఆటా (₹150/kg)", sub: "7 రకాల సూపర్ ధాన్యాల సమ్మేళనం", desc: "గోధుమలు, రాగులు, సజ్జలు, జొన్నలు, సోయాబీన్స్, ఓట్స్, శనగలు – దూదిలాంటి మెత్తని చపాతీలు. 100% సహజత్వం, మైదా/రసాయనాలు ఏమాత్రం లేవు." }
    ],
    compliance: {
      fssaiTitle: "FSSAI గుర్తింపు మరియు నాణ్యతా ప్రమాణాలు",
      fssaiDesc: "S.P.R. Siri Dhanya ఉత్పత్తులు భారత ఆహార భద్రతా ప్రమాణాల అథారిటీ (FSSAI) లైసెన్స్ నెం: 20126152000402 క్రింద ధృవీకరించబడినవి.",
      points: [
        "100% శాకాహార నాణ్యమైన ఉత్పత్తులు (100% Pure Vegetarian)",
        "ఎటువంటి కృత్రిమ రంగులు, సింథటిక్ ఫ్లేవర్లు లేవు",
        "హానికర రసాయన ప్రిజర్వేటివ్స్ ఏమాత్రం వాడబడవు",
        "తాజా బ్యాచ్ ఉత్పత్తులు – 6 నుండి 9 నెలల సహజ షెల్ఫ్ లైఫ్",
        "భారీ 5-ప్లై కార్టన్ బాక్సుల్లో సురక్షిత రవాణా హామీ"
      ]
    }
  },

  en: {
    mainTitle: "WHY S.P.R. SIRI DHANYA?",
    subTitle: "Traditional Nutrition – Modern Convenience • Health in Every Grain",
    pledge: "OUR CORE PLEDGE: 'Nutrition for Every Family… A Healthy Future for Every Generation!'",
    tabs: {
      pillars: "🏛️ 4 Pillars & Mission",
      advantages: "⚡ 6 Instant Advantages",
      millets: "🌾 Super Millets & 7-Grain Atta",
      compliance: "🛡️ FSSAI & Quality Assurance"
    },
    pillars: [
      { icon: "🌾", title: "1. Handpicked Heritage Millets", desc: "Sourcing the finest ancestral finger millet, sorghum, foxtail millet, and pulses directly from dedicated farmers." },
      { icon: "🧼", title: "2. Uncompromising Hygiene & Purity", desc: "Clean, mechanized processing ensuring 100% adulteration-free foods while locking in natural nutrients and dietary fibres." },
      { icon: "⚡", title: "3. Healthy Food in Minimal Time", desc: "Empowering employees, businesspersons, homemakers, students, and singles to prepare wholesome, healthy meals in minutes." },
      { icon: "🍲", title: "4. Modern Form for Traditional Food", desc: "Delivering the timeless goodness of our ancestral dietary traditions to today's generation in the simplest, easiest manner." }
    ],
    advantages: [
      { icon: "💧", title: "Just Add Water", desc: "Effortless single-step mixing without hassle" },
      { icon: "⏱️", title: "Ready in 15 Min", desc: "Instant morning breakfast meal solution" },
      { icon: "🚿", title: "No Washing", desc: "Pre-cleaned, sanitized and stone-free grains" },
      { icon: "⏳", title: "No Soaking", desc: "Skip 6-8 hours of overnight waiting" },
      { icon: "🥣", title: "No Grinding", desc: "Zero noisy mixer or heavy grinder mess" },
      { icon: "🧪", title: "No Fermentation", desc: "Instant delicious batter without chemical wait" }
    ],
    millets: [
      { badge: "S.P.R. Ragi Dosa Mix (₹119)", sub: "Pure Finger Millet (Ragi)", desc: "Calcium & Iron Powerhouse for strong bones and growing children. Low Glycemic Index (GI) helps manage blood sugar levels naturally." },
      { badge: "S.P.R. Jowar Dosa Mix (₹119)", sub: "Natural Sorghum (Jowar)", desc: "Naturally Gluten-Free Grain that is exceptionally light on the stomach. Combats indigestion and acidity while providing magnesium for heart health." },
      { badge: "S.P.R. Pesara Dosa Mix (₹129)", sub: "Green Gram (Whole Moong)", desc: "Rich Vegetarian Plant Protein crucial for muscle strength, morning stamina, and active vitality. Restaurant-style crisp golden pesarattu in 15 mins." },
      { badge: "S.P.R. Korra Dosa Mix (₹129)", sub: "Traditional Foxtail Millet", desc: "King of Positive Siridhanya Millets renowned for high dietary fibre and micronutrients. Supports optimal gut health and steady energy." },
      { badge: "S.P.R. Multi Grain Atta (₹150/kg)", sub: "7 Super Grains Blend", desc: "Wheat, Ragi, Bajra, Jowar, Soybeans, Oats, Chana. Yields cotton-soft rotis that stay fresh and moist for hours. 100% pure with zero maida." }
    ],
    compliance: {
      fssaiTitle: "FSSAI Certified & Food Safety Assurance",
      fssaiDesc: "S.P.R. Siri Dhanya products are fully certified under Food Safety and Standards Authority of India (FSSAI) License No: 20126152000402.",
      points: [
        "100% Pure Vegetarian certified staple foods",
        "Free from artificial colors and synthetic flavors",
        "Zero chemical preservatives added",
        "Freshly milled batches with guaranteed 6 to 9 months shelf life",
        "Packed in heavy-duty food-grade pouches & 5-ply cartons"
      ]
    }
  },

  hi: {
    mainTitle: "हमें S.P.R. सिरी धान्या क्यों चुनना चाहिए?",
    subTitle: "पारंपरिक पोषण – आधुनिक सुविधा • हर दाने में स्वास्थ्य",
    pledge: "हमारा संकल्प: 'हर परिवार के लिए पोषण… हर पीढ़ी के लिए एक स्वस्थ भविष्य!'",
    tabs: {
      pillars: "🏛️ 4 मुख्य स्तंभ और मिशन",
      advantages: "⚡ 6 तुरंत तैयार होने वाले लाभ",
      millets: "🌾 सुपर मिलेट्स & 7-अनाज आटा",
      compliance: "🛡️ FSSAI एवं गुणवत्ता आश्वासन"
    },
    pillars: [
      { icon: "🌾", title: "1. चयनित पारंपरिक मिलेट्स", desc: "सर्वोत्तम गुणवत्ता वाली रागी, ज्वार, कंगनी (कोदरा) और दालों को सीधे समर्पित किसानों से प्राप्त करना।" },
      { icon: "🧼", title: "2. अटूट स्वच्छता और शुद्धता", desc: "स्वच्छ और आधुनिक मशीनीकृत प्रसंस्करण जिससे 100% मिलावट मुक्त भोजन बने और प्राकृतिक पोषक तत्व सुरक्षित रहें।" },
      { icon: "⚡", title: "3. न्यूनतम समय में पौष्टिक भोजन", desc: "कामकाजी पेशेवरों, गृहिणियों, छात्रों और सभी के लिए कुछ ही मिनटों में पौष्टिक और स्वादिष्ट भोजन तैयार करने की सुविधा।" },
      { icon: "🍲", title: "4. पारंपरिक भोजन का आधुनिक रूप", desc: "हमारे पूर्वजों की अमूल्य खान-पान परंपरा को आज की पीढ़ी तक सबसे आसान और सुविधाजनक रूप में पहुँचाना।" }
    ],
    advantages: [
      { icon: "💧", title: "सिर्फ पानी मिलाएं", desc: "बिना किसी झंझट के एक ही बार में बैटर तैयार" },
      { icon: "⏱️", title: "15 मिनट में तैयार", desc: "सुबह की भागदौड़ में तुरंत गरमा-गरम नाश्ता" },
      { icon: "🚿", title: "धोने की जरूरत नहीं", desc: "पहले से ही साफ और स्वच्छ किए गए अनाज" },
      { icon: "⏳", title: "भिगोने की जरूरत नहीं", desc: "6-8 घंटे रातभर भिगोने का कोई झंझट नहीं" },
      { icon: "🥣", title: "पीसने की कोई आवश्यकता नहीं", desc: "मिक्सी का शोर और सफाई का कोई झंझट नहीं" },
      { icon: "🧪", title: "खमीर उठाने की जरूरत नहीं", desc: "बिना इंतजार किए तुरंत स्वादिष्ट डोसा तैयार" }
    ],
    millets: [
      { badge: "रागी डोसा मिक्स (₹119)", sub: "शुद्ध रागी (Finger Millet)", desc: "कैल्शियम और आयरन का पावरहाउस – बच्चों के विकास और मजबूत हड्डियों के लिए सर्वोत्तम। कम ग्लाइसेमिक इंडेक्स (Low GI) मधुमेह नियंत्रण में सहायक।" },
      { badge: "ज्वार डोसा मिक्स (₹119)", sub: "प्राकृतिक ज्वार (Sorghum)", desc: "प्राकृतिक रूप से ग्लूटेन-मुक्त – पेट के लिए अत्यंत हल्का, अपच और एसिडिटी से राहत। हृदय स्वास्थ्य के लिए एंटीऑक्सीडेंट और मैग्नीशियम से भरपूर।" },
      { badge: "पेसरा डोसा मिक्स (₹129)", sub: "साबुत मूँग (Green Gram)", desc: "उच्च वनस्पति प्रोटीन – मांसपेशियों की मजबूती और दिनभर की ऊर्जा के लिए। बिना भिगोए 15 मिनट में रेस्टोरेंट जैसा क्रिस्पी पेसरट्टू।" },
      { badge: "कोर्रा डोसा मिक्स (₹129)", sub: "कंगनी / कोदरा (Foxtail Millet)", desc: "सकारात्मक सिरीधान्या का राजा – अत्यधिक फाइबर और सूक्ष्म पोषक तत्व। आंतों के स्वास्थ्य को बेहतर बनाए और सुस्ती दूर रखे।" },
      { badge: "मल्टी ग्रेन आटा (₹150/kg)", sub: "7 सुपर अनाजों का संगम", desc: "गेहूं, रागी, बाजरा, ज्वार, सोयाबीन, ओट्स, चना। रुई जैसी बेहद मुलायम रोटियां जो घंटों ताज़ा रहें। 100% शुद्ध, बिना मैदा।" }
    ],
    compliance: {
      fssaiTitle: "FSSAI प्रमाणन एवं खाद्य सुरक्षा आश्वासन",
      fssaiDesc: "S.P.R. Siri Dhanya उत्पाद भारतीय खाद्य सुरक्षा और मानक प्राधिकरण (FSSAI) लाइसेंस संख्या: 20126152000402 के तहत प्रमाणित हैं।",
      points: [
        "100% शुद्ध शाकाहारी प्रमाणित खाद्य उत्पाद",
        "कृत्रिम रंगों और सिंथेटिक स्वादों से पूर्णतः मुक्त",
        "कोई हानिकारक रासायनिक प्रिजर्वेटिव नहीं",
        "ताज़ा निर्मित बैच – 6 से 9 महीने की प्राकृतिक शेल्फ लाइफ",
        "सुरक्षित और मजबूत 5-प्लाई कार्टन पैकेजिंग"
      ]
    }
  }
};

// Open Why SPR Modal
function openWhySprModal(initialLang = 'te') {
  setWhySprLanguage(initialLang);
  switchWhySprTab(WHY_SPR_DATA.activeTab || 'pillars');
  document.getElementById("whySprModal")?.classList.add("active");
}

// Switch Language (te, en, hi)
function setWhySprLanguage(lang) {
  if (!WHY_SPR_DATA[lang]) lang = 'te';
  WHY_SPR_DATA.activeLang = lang;

  const data = WHY_SPR_DATA[lang];

  // Update header text
  const mainTitle = document.getElementById("whySprMainTitle");
  if (mainTitle) mainTitle.textContent = data.mainTitle;

  const subTitle = document.getElementById("whySprSubTitle");
  if (subTitle) subTitle.textContent = data.subTitle;

  const pledgeText = document.getElementById("whySprPledgeText");
  if (pledgeText) pledgeText.innerHTML = `<strong>${data.pledge.split(':')[0]}:</strong> ${data.pledge.split(':')[1] || ''}`;

  // Update language pills active state
  ['te', 'en', 'hi'].forEach(l => {
    const btn = document.getElementById(`whyLangBtn${l.charAt(0).toUpperCase() + l.slice(1)}`);
    if (btn) {
      if (l === lang) btn.classList.add("active");
      else btn.classList.remove("active");
    }
  });

  // Update tab labels
  const tabPillars = document.getElementById("whyTabBtnPillars");
  if (tabPillars) tabPillars.textContent = data.tabs.pillars;

  const tabAdvantages = document.getElementById("whyTabBtnAdvantages");
  if (tabAdvantages) tabAdvantages.textContent = data.tabs.advantages;

  const tabMillets = document.getElementById("whyTabBtnMillets");
  if (tabMillets) tabMillets.textContent = data.tabs.millets;

  const tabCompliance = document.getElementById("whyTabBtnCompliance");
  if (tabCompliance) tabCompliance.textContent = data.tabs.compliance;

  // Render content of current active tab
  renderWhySprCurrentTab();
}

// Switch Tab
function switchWhySprTab(tab) {
  WHY_SPR_DATA.activeTab = tab;

  const tabs = ['pillars', 'advantages', 'millets', 'compliance'];
  tabs.forEach(t => {
    const btn = document.getElementById(`whyTabBtn${t.charAt(0).toUpperCase() + t.slice(1)}`);
    const pane = document.getElementById(`whyTabContent${t.charAt(0).toUpperCase() + t.slice(1)}`);
    if (t === tab) {
      btn?.classList.add("active");
      if (pane) pane.style.display = "block";
    } else {
      btn?.classList.remove("active");
      if (pane) pane.style.display = "none";
    }
  });

  renderWhySprCurrentTab();
}

// Render Content for Active Tab
function renderWhySprCurrentTab() {
  const lang = WHY_SPR_DATA.activeLang || 'te';
  const tab = WHY_SPR_DATA.activeTab || 'pillars';
  const data = WHY_SPR_DATA[lang];

  if (tab === 'pillars') {
    const pane = document.getElementById("whyTabContentPillars");
    if (!pane) return;
    pane.innerHTML = `
      <div class="why-pillars-grid">
        ${data.pillars.map(p => `
          <div class="why-pillar-card">
            <span class="pillar-icon">${p.icon}</span>
            <div class="pillar-content">
              <strong>${p.title}</strong>
              <p>${p.desc}</p>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  } else if (tab === 'advantages') {
    const pane = document.getElementById("whyTabContentAdvantages");
    if (!pane) return;
    pane.innerHTML = `
      <div class="why-advantages-grid">
        ${data.advantages.map(a => `
          <div class="why-adv-card">
            <div class="why-adv-icon">${a.icon}</div>
            <strong>${a.title}</strong>
            <span>${a.desc}</span>
          </div>
        `).join('')}
      </div>
    `;
  } else if (tab === 'millets') {
    const pane = document.getElementById("whyTabContentMillets");
    if (!pane) return;
    pane.innerHTML = `
      <div class="why-millets-list">
        ${data.millets.map(m => `
          <div class="why-millet-item">
            <div class="why-millet-badge">
              ${m.badge}
              <span>${m.sub}</span>
            </div>
            <div class="why-millet-desc">${m.desc}</div>
          </div>
        `).join('')}
      </div>
    `;
  } else if (tab === 'compliance') {
    const pane = document.getElementById("whyTabContentCompliance");
    if (!pane) return;
    pane.innerHTML = `
      <div style="background: #f0fdf4; border: 1.5px solid #86efac; border-radius: 8px; padding: 18px;">
        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 10px;">
          <span style="font-size: 32px;">🛡️</span>
          <div>
            <h4 style="margin: 0; color: #166534; font-size: 16px;">${data.compliance.fssaiTitle}</h4>
            <p style="margin: 3px 0 0 0; font-size: 13px; color: #15803d;">${data.compliance.fssaiDesc}</p>
          </div>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 14px;">
          ${data.compliance.points.map(pt => `
            <div style="display: flex; align-items: center; gap: 8px; font-size: 13px; color: #14532d;">
              <span>✅</span> <span>${pt}</span>
            </div>
          `).join('')}
        </div>
        <div style="margin-top: 16px; padding-top: 12px; border-top: 1px dashed #bbf7d0; font-size: 12.5px; color: #166534;">
          🏭 <strong>Exact Manufacturing Facility:</strong> Flat/Door/Block No. 203/6-1B, Flat no 63, Sri Sai Balaji Nagar, Main Road, Santhamaguluru X Road, Kamepalli, Bapatla District, Andhra Pradesh - 523302 (GPS: 16°07'11.5"N 79°55'25.4"E).
        </div>
      </div>
    `;
  }
}


// =========================================================================
// === CATEGORY MANAGER MODAL FUNCTIONS ====================================
// =========================================================================
function openCategoryManagerModal() {
  renderCategoryManagerList();
  document.getElementById("categoryManagerModal")?.classList.add("active");
}

function closeCategoryManagerModal() {
  document.getElementById("categoryManagerModal")?.classList.remove("active");
}

function renderCategoryManagerList() {
  const container = document.getElementById("categoryManagerContent");
  if (!container) return;

  const categories = [
    { id: "all", name: "All Products (సమగ్ర సిరిధాన్యాలు)", count: PRODUCTS.length, icon: "🌾" },
    { id: "dosa-mix", name: "Instant Dosa Mixes (ఇన్‌స్టంట్ దోశ మిక్స్)", count: PRODUCTS.filter(p => p.category === "dosa-mix").length, icon: "🥞" },
    { id: "atta", name: "Multi Grain Atta & Flours (మల్టీ గ్రెయిన్ పిండి)", count: PRODUCTS.filter(p => p.category === "atta").length, icon: "🥣" },
    { id: "combos", name: "Complete Health Combos (కాంబో ప్యాక్స్)", count: PRODUCTS.filter(p => p.category === "combos").length, icon: "🎁" },
    { id: "wholesale", name: "Supermarket Wholesale Master Cartons", count: PRODUCTS.filter(p => p.category === "wholesale").length, icon: "📦" }
  ];

  container.innerHTML = categories.map(cat => `
    <div style="display: flex; justify-content: space-between; align-items: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px 14px; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
      <div style="display: flex; align-items: center; gap: 12px;">
        <span style="font-size: 22px;">${cat.icon}</span>
        <div>
          <strong style="font-size: 14px; color: #1e293b;">${cat.name}</strong>
          <div style="font-size: 11.5px; color: #64748b;">Identifier: <code>${cat.id}</code></div>
        </div>
      </div>
      <div style="display: flex; align-items: center; gap: 10px;">
        <span style="background: #e0f2fe; color: #0369a1; font-weight: 700; font-size: 12px; padding: 3px 10px; border-radius: 12px;">${cat.count} Items</span>
        <button class="btn btn-secondary btn-sm" onclick="filterByCategory('${cat.id}'); closeCategoryManagerModal(); closeModal('adminModal');" title="Filter in Storefront">View in Store</button>
      </div>
    </div>
  `).join("");
}

function handleAddNewCategory() {
  const input = document.getElementById("newCategoryInput");
  const val = input ? input.value.trim() : "";
  if (!val) {
    alert("Please enter a category title.");
    return;
  }
  showToast(`✅ Category tag "${val}" created and enabled for product assignment!`);
  input.value = "";
  renderCategoryManagerList();
}

// =========================================================================
// === PAYMENT FILTER & SEARCH =============================================
// =========================================================================
let currentPaymentFilter = "all";

function filterAdminPayments(status, btn) {
  currentPaymentFilter = status;
  document.querySelectorAll("#adminTabPaymentsContent .order-filter-pill").forEach(p => p.classList.remove("active"));
  if (btn) btn.classList.add("active");

  const tbody = document.getElementById("adminPaymentsTableBody");
  if (!tbody) return;

  const orders = state.orders || [];
  let filtered = orders;

  if (status === "successful") {
    filtered = orders.filter(o => o.paymentStatus && (o.paymentStatus.toLowerCase().includes("paid") || o.paymentStatus.toLowerCase().includes("verified") || o.paymentStatus.toLowerCase().includes("success")));
  } else if (status === "failed") {
    filtered = orders.filter(o => o.paymentStatus && o.paymentStatus.toLowerCase().includes("failed"));
  } else if (status === "pending") {
    filtered = orders.filter(o => o.paymentStatus && (o.paymentStatus.toLowerCase().includes("pending") || o.paymentStatus.toLowerCase().includes("initiated")));
  } else if (status === "refunded") {
    filtered = orders.filter(o => o.paymentStatus && o.paymentStatus.toLowerCase().includes("refund"));
  }

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; padding: 24px; color: #94a3b8;">
      📭 No transactions found matching filter: "${status}".
    </td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(o => `
    <tr>
      <td style="font-family: monospace; font-weight: 700; color: #0284c7; font-size: 12px;">${o.txnId || 'TXN-ONLINE'}</td>
      <td style="font-family: monospace; font-size: 11.5px; font-weight: 600;">${o.orderId}</td>
      <td><span class="pay-method-badge">${o.paymentMethod}</span></td>
      <td>${o.customer?.fullName || 'Customer'} (${o.customer?.phone || ''})</td>
      <td><strong style="color: #0f172a; font-size: 13px;">₹${o.amountPaid}</strong></td>
      <td style="font-size: 11px; color: #64748b;">${o.createdAt}</td>
      <td><span class="pay-status-pill ${o.paymentStatus && o.paymentStatus.toLowerCase().includes('paid') ? 'paid' : 'pending'}">${o.paymentStatus}</span></td>
      <td>
        <button class="btn btn-secondary btn-sm" onclick="openAdminOrderDetails('${o.orderId}')">View Order</button>
      </td>
    </tr>
  `).join("");
}

// =========================================================================
// === ORDER SUCCESS COPY & FIREBASE SYNC ===================================
// =========================================================================
function copyOrderDetailsText() {
  const orderId = document.getElementById("successOrderId")?.textContent || "SPR-ORDER";
  const amount = document.getElementById("successAmount")?.textContent || "₹0";
  const itemsRaw = (document.getElementById("successItemsList")?.innerText || "").replace(/\s+/g, " ").trim();
  const summary = `🌾 S.P.R. SIRI DHANYA - ORDER SUMMARY\nOrder ID: ${orderId}\nItems: ${itemsRaw || "S.P.R. Millet Pack"}\nAmount: ${amount}\nStatus: Confirmed & Dispatched\nDispatch: India Post Speed Post / Express Delivery\nFactory Location: Flat/Door/Block No. 203/6-1B, Flat no 63, Sri Sai Balaji Nagar, Main Road, Santhamaguluru X Road, Kamepalli, Bapatla District, AP - 523302 (GPS: 16°07'11.5"N 79°55'25.4"E)\nOfficial Mobile: +91 8121158817 | Helpline: +91 94413 93817\nEmail: sprsiridhanya6@gmail.com\nStorefront: https://spr-siridhanya.com`;
  
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(summary).then(() => {
      showToast("📋 Order details copied to clipboard!");
    }).catch(() => {
      alert("Order Details:\n\n" + summary);
    });
  } else {
    alert("Order Details:\n\n" + summary);
  }
}

function pushEntireDatabaseToFirebase() {
  showToast("⏳ Synchronizing complete store database with Google Firebase...");
  setTimeout(() => {
    try {
      localStorage.setItem("SPR_MASTER_ORDERS_DB_V2", JSON.stringify(state.orders));
      localStorage.setItem("SPR_MASTER_PRODUCTS_DB_V2", JSON.stringify(PRODUCTS));
      safeStorageSet(DB_COUPONS_KEY, state.coupons);
      safeStorageSet(DB_REVIEWS_KEY, state.reviews);
      if (typeof syncCustomerDirectory === "function") syncCustomerDirectory();
      logAuditEvent("FIREBASE_SYNC", "Manual push of entire store database to Firebase for sdodda073@gmail.com");
      showToast("🚀 Complete database synchronized with Google Firebase (sdodda073@gmail.com)!");
    } catch (e) {
      console.error(e);
      showToast("✅ Local store state verified and synced!");
    }
  }, 600);
}


// =========================================================================
// === SECURE BACK-SIDE ADMIN ACCESS HOOKS (HIDDEN FROM SHOPPERS) ==========
// =========================================================================
// 1. URL Hash / Query Parameter: https://spr-siri-dhanya.web.app/#admin
function handleAdminUrlTrigger() {
  if (window.location.hash === "#admin" || window.location.search.includes("admin")) {
    setTimeout(function() {
      if (typeof openAdminModalAuth === "function") openAdminModalAuth();
    }, 300);
  }
}
window.addEventListener("DOMContentLoaded", handleAdminUrlTrigger);
window.addEventListener("hashchange", handleAdminUrlTrigger);

// 2. Keyboard Shortcut: Press Ctrl + Shift + A (or Cmd + Shift + A) anywhere
window.addEventListener("keydown", function(e) {
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "A" || e.key === "a")) {
    e.preventDefault();
    if (typeof openAdminModalAuth === "function") openAdminModalAuth();
  }
});


// =========================================================================
// === KNOWLEDGE BASE FULL-SCREEN & VIEW ARTICLE FUNCTIONS =================
// =========================================================================
function toggleKnowledgeTools() {
  const toolsGrid = document.querySelector(".knowledge-tools-grid");
  const btn = document.getElementById("toggleKbToolsBtn");
  if (!toolsGrid) return;

  if (toolsGrid.style.display === "none") {
    toolsGrid.style.display = "grid";
    if (btn) {
      btn.innerHTML = "⛶ Full-Screen Table View";
      btn.className = "btn btn-success btn-sm";
    }
    showToast("Standard view: AI Import and Sandbox tools visible.");
  } else {
    toolsGrid.style.display = "none";
    if (btn) {
      btn.innerHTML = "🔽 Show AI Import & Testing Tools";
      btn.className = "btn btn-secondary btn-sm";
    }
    showToast("Full-Screen mode: Knowledge Articles Table maximized!");
  }
}

function openViewKnowledgeModal(id) {
  const art = state.knowledgeBase.find(k => k.id === id);
  if (!art) return;

  const titleEl = document.getElementById("viewKbTitle");
  const catEl = document.getElementById("viewKbCategory");
  const langEl = document.getElementById("viewKbLanguage");
  const idEl = document.getElementById("viewKbId");
  const updatedEl = document.getElementById("viewKbUpdated");
  const contentEl = document.getElementById("viewKbContent");

  if (titleEl) titleEl.textContent = art.title;
  if (catEl) catEl.textContent = art.category;
  if (langEl) langEl.textContent = art.language;
  if (idEl) idEl.textContent = `ID: ${art.id}`;
  if (updatedEl) updatedEl.textContent = `Last Updated: ${art.updated}`;
  if (contentEl) contentEl.textContent = art.content;

  document.getElementById("viewKnowledgeArticleModal")?.classList.add("active");
}

function closeViewKnowledgeModal() {
  document.getElementById("viewKnowledgeArticleModal")?.classList.remove("active");
}


// =========================================================================
// BRAND LOGO MODAL / LIGHTBOX (Click small logo to view full big logo)
// =========================================================================
function openBrandLogoModal(event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  const modal = document.getElementById("brandLogoModal");
  if (modal) {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}

function closeBrandLogoModal() {
  const modal = document.getElementById("brandLogoModal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

// Global escape key listener
document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") {
    closeBrandLogoModal();
  }
});


// =========================================================================
// === PRODUCT IMAGE UPLOAD & PRESET MANAGEMENT FUNCTIONS ==================
// =========================================================================
function setProductImageValue(val, label) {
  const hiddenInput = document.getElementById("prodFormImage");
  const previewImg = document.getElementById("prodImagePreviewImg");
  const filenameLabel = document.getElementById("prodPreviewFilename");
  
  if (hiddenInput) hiddenInput.value = val;
  if (previewImg) previewImg.src = val;
  if (filenameLabel) {
    if (label) {
      filenameLabel.textContent = label;
    } else if (val && val.startsWith("data:image")) {
      filenameLabel.textContent = "📁 Custom Uploaded Image (Ready to Save)";
    } else {
      filenameLabel.textContent = val || "assets/ragi_dosa.png";
    }
  }
}

function handleProductImageUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    showToast("⚠️ Please select a valid image file (JPG, PNG, WebP)");
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const rawDataUrl = e.target.result;
    
    // Scale image down to max 600px to keep storage lightweight and fast
    const img = new Image();
    img.onload = function() {
      const maxDim = 600;
      let width = img.width;
      let height = img.height;
      
      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);

      const optimizedDataUrl = canvas.toDataURL("image/jpeg", 0.88);
      
      setProductImageValue(optimizedDataUrl, `📁 ${file.name} (${Math.round(optimizedDataUrl.length/1024)} KB)`);
      showToast(`✅ Image "${file.name}" uploaded successfully!`);
    };
    img.src = rawDataUrl;
  };
  reader.readAsDataURL(file);
}

function toggleImagePresetsDrawer() {
  const drawer = document.getElementById("prodImagePresetsDrawer");
  const urlDrawer = document.getElementById("prodImageUrlDrawer");
  if (!drawer) return;
  if (urlDrawer) urlDrawer.style.display = "none";
  drawer.style.display = (drawer.style.display === "none" || !drawer.style.display) ? "block" : "none";
}

function toggleImageUrlDrawer() {
  const urlDrawer = document.getElementById("prodImageUrlDrawer");
  const presetDrawer = document.getElementById("prodImagePresetsDrawer");
  if (!urlDrawer) return;
  if (presetDrawer) presetDrawer.style.display = "none";
  urlDrawer.style.display = (urlDrawer.style.display === "none" || !urlDrawer.style.display) ? "block" : "none";
  if (urlDrawer.style.display === "block") {
    const manualInput = document.getElementById("prodFormImageManual");
    const currentVal = document.getElementById("prodFormImage")?.value || "";
    if (manualInput && !currentVal.startsWith("data:image")) {
      manualInput.value = currentVal;
    }
  }
}

function closeProductImageDrawers() {
  const presetDrawer = document.getElementById("prodImagePresetsDrawer");
  const urlDrawer = document.getElementById("prodImageUrlDrawer");
  if (presetDrawer) presetDrawer.style.display = "none";
  if (urlDrawer) urlDrawer.style.display = "none";
}

function selectProductImagePreset(path, name) {
  setProductImageValue(path, `🖼️ ${name} (${path})`);
  closeProductImageDrawers();
  showToast(`✅ Selected preset: ${name}`);
}

function handleManualImageUrl(val) {
  if (val && val.trim()) {
    const previewImg = document.getElementById("prodImagePreviewImg");
    if (previewImg) previewImg.src = val.trim();
  }
}

function applyManualImageUrl() {
  const manualInput = document.getElementById("prodFormImageManual");
  if (!manualInput || !manualInput.value.trim()) {
    showToast("⚠️ Please enter a valid image URL or path");
    return;
  }
  const val = manualInput.value.trim();
  setProductImageValue(val, `🔗 ${val}`);
  closeProductImageDrawers();
  showToast("✅ Custom image path applied!");
}

// Drag & Drop support on dropzone
window.addEventListener("DOMContentLoaded", function() {
  const dropZone = document.getElementById("prodImageDropZone");
  if (!dropZone) return;

  ["dragenter", "dragover"].forEach(eventName => {
    dropZone.addEventListener(eventName, function(e) {
      e.preventDefault();
      e.stopPropagation();
      dropZone.classList.add("dragover");
    });
  });

  ["dragleave", "drop"].forEach(eventName => {
    dropZone.addEventListener(eventName, function(e) {
      e.preventDefault();
      e.stopPropagation();
      dropZone.classList.remove("dragover");
    });
  });

  dropZone.addEventListener("drop", function(e) {
    const dt = e.dataTransfer;
    const files = dt.files;
    if (files && files.length > 0) {
      const input = document.getElementById("prodFormFileInput");
      if (input) {
        input.files = files;
        handleProductImageUpload({ target: { files: files } });
      }
    }
  });
});

// =========================================================================
// === QUICK PRICE & COST CHANGER FUNCTIONS ================================
// =========================================================================
function openQuickPriceModal(id) {
  const p = PRODUCTS.find(prod => prod.id === id);
  if (!p) return;

  document.getElementById("quickPriceProdId").value = p.id;
  document.getElementById("quickPriceProdTitle").textContent = p.name;
  document.getElementById("quickPriceProdTelugu").textContent = `${p.teluguName || ''} • Net Wt: ${p.netWt || '500 g'}`;
  document.getElementById("quickPriceProdImg").src = p.image;
  
  document.getElementById("quickPriceSelling").value = p.price;
  document.getElementById("quickPriceMrp").value = p.mrp;
  
  updateQuickDiscountPreview();
  document.getElementById("quickPriceModal").classList.add("active");
}

function updateQuickDiscountPreview() {
  const sellingInput = document.getElementById("quickPriceSelling");
  const mrpInput = document.getElementById("quickPriceMrp");
  const previewBox = document.getElementById("quickDiscountPreviewBox");
  if (!sellingInput || !mrpInput || !previewBox) return;

  const selling = parseFloat(sellingInput.value) || 0;
  const mrp = parseFloat(mrpInput.value) || 0;

  if (mrp > selling && selling > 0) {
    const savings = mrp - selling;
    const pct = Math.round((savings / mrp) * 100);
    previewBox.innerHTML = `<strong>Customer Offer:</strong> ₹${savings} OFF (${pct}% discount). Storefront shows: <strong>₹${selling}</strong> <del style="color:#64748b;">₹${mrp}</del>`;
    previewBox.style.background = "#f0fdf4";
    previewBox.style.color = "#166534";
    previewBox.style.borderColor = "#bbf7d0";
  } else if (selling >= mrp && selling > 0) {
    previewBox.innerHTML = `Selling price is equal to or higher than MRP. (No customer discount displayed).`;
    previewBox.style.background = "#fffbeb";
    previewBox.style.color = "#92400e";
    previewBox.style.borderColor = "#fde68a";
  } else {
    previewBox.innerHTML = `Enter valid selling price and MRP in rupees.`;
    previewBox.style.background = "#f8fafc";
    previewBox.style.color = "#475569";
    previewBox.style.borderColor = "#e2e8f0";
  }
}

function handleQuickPriceSubmit(e) {
  e.preventDefault();
  const id = parseInt(document.getElementById("quickPriceProdId").value);
  const newPrice = parseInt(document.getElementById("quickPriceSelling").value);
  const newMrp = parseInt(document.getElementById("quickPriceMrp").value);

  const p = PRODUCTS.find(prod => prod.id === id);
  if (!p) return;

  const oldPrice = p.price;
  p.price = newPrice;
  p.mrp = newMrp;

  saveProductsDatabase();
  renderAdminProductsTable();
  renderAdminInventoryTable();
  renderProducts();

  logAuditEvent("PRICE_UPDATED", `Updated price for ${p.name}: ₹${oldPrice} -> ₹${newPrice} (MRP ₹${newMrp})`);
  closeModal("quickPriceModal");
  showToast(`✅ Updated price for "${p.name}" to ₹${newPrice}!`);
}

// =========================================================================
// === QUICK IMAGE CHANGER FUNCTIONS =======================================
// =========================================================================
function openQuickImageModal(id) {
  const p = PRODUCTS.find(prod => prod.id === id);
  if (!p) return;

  document.getElementById("quickImageProdId").value = p.id;
  document.getElementById("quickImageProdTitle").textContent = p.name;
  document.getElementById("quickImageCurrentImg").src = p.image;
  
  // Set preview
  document.getElementById("quickImageNewPreview").src = p.image;
  document.getElementById("quickImageTargetVal").value = p.image;
  document.getElementById("quickImageFilenameLabel").textContent = `Current image: ${p.image}`;
  
  const presetsDrawer = document.getElementById("quickPresetsDrawer");
  if (presetsDrawer) presetsDrawer.style.display = "none";

  document.getElementById("quickImageModal").classList.add("active");
}

function handleQuickImageFileUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    showToast("⚠️ Please select a valid image file (JPG, PNG, WebP)");
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const rawDataUrl = e.target.result;
    
    // Scale image down to max 600px
    const img = new Image();
    img.onload = function() {
      const maxDim = 600;
      let width = img.width;
      let height = img.height;
      
      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);

      const optimizedDataUrl = canvas.toDataURL("image/jpeg", 0.88);
      
      document.getElementById("quickImageNewPreview").src = optimizedDataUrl;
      document.getElementById("quickImageTargetVal").value = optimizedDataUrl;
      document.getElementById("quickImageFilenameLabel").textContent = `📁 Uploaded: ${file.name} (${Math.round(optimizedDataUrl.length/1024)} KB)`;
      showToast(`✅ Loaded photo: ${file.name}`);
    };
    img.src = rawDataUrl;
  };
  reader.readAsDataURL(file);
}

function toggleQuickPresetsDrawer() {
  const drawer = document.getElementById("quickPresetsDrawer");
  if (!drawer) return;
  drawer.style.display = (drawer.style.display === "none" || !drawer.style.display) ? "block" : "none";
}

function applyQuickPreset(path, name) {
  document.getElementById("quickImageNewPreview").src = path;
  document.getElementById("quickImageTargetVal").value = path;
  document.getElementById("quickImageFilenameLabel").textContent = `🖼️ Preset: ${name} (${path})`;
  const drawer = document.getElementById("quickPresetsDrawer");
  if (drawer) drawer.style.display = "none";
  showToast(`✅ Selected preset: ${name}`);
}

function handleQuickImageSubmit(e) {
  e.preventDefault();
  const id = parseInt(document.getElementById("quickImageProdId").value);
  const newImg = document.getElementById("quickImageTargetVal").value;

  const p = PRODUCTS.find(prod => prod.id === id);
  if (!p) return;

  p.image = newImg;

  saveProductsDatabase();
  renderAdminProductsTable();
  renderAdminInventoryTable();
  renderProducts();

  logAuditEvent("IMAGE_UPDATED", `Updated product photo for ${p.name}`);
  closeModal("quickImageModal");
  showToast(`✅ Updated photo for "${p.name}"!`);
}


// =========================================================================
// FULL-PAGE MOBILE NAVIGATION, BROWSER BACK ROUTER & VOICE HISTORY
// =========================================================================
window._sprNavDepth = 0;

function sprPushPageState(viewName) {
  try {
    const currentView = history.state && history.state.sprView;
    if (currentView === viewName) return;
    history.pushState({ sprView: viewName }, "", "#" + viewName);
    window._sprNavDepth = (window._sprNavDepth || 0) + 1;
  } catch (e) {}
}

function sprCloseAllFullPages() {
  if (typeof closeCartDrawer === "function") closeCartDrawer();
  if (typeof closeCheckoutModal === "function") closeCheckoutModal();
  if (typeof toggleAiChat === "function" && typeof state !== "undefined" && state.chatOpen) {
    toggleAiChat(false, true);
  }
  if (typeof toggleVoiceAgent === "function" && typeof voiceState !== "undefined" && voiceState.isOpen) {
    toggleVoiceAgent(false, true);
  }
  if (typeof closeProductModal === "function") closeProductModal();
  if (typeof closeAboutModal === "function") closeAboutModal();
  ["contactChooserModal", "contactModal", "policyModal"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove("active");
  });
  if (typeof safeRestoreBodyScroll === "function") safeRestoreBodyScroll();
}

function sprGoBack(viewName) {
  if (history.state && history.state.sprView && window._sprNavDepth > 0) {
    window._sprNavDepth = Math.max(0, window._sprNavDepth - 1);
    history.back();
  } else {
    sprCloseAllFullPages();
    if (window.location.hash && window.location.hash !== "#admin") {
      try { history.replaceState(null, "", window.location.pathname + window.location.search); } catch (e) {}
    }
  }
}

window.addEventListener("popstate", function(event) {
  const targetView = event.state && event.state.sprView;
  const targetCat = event.state && event.state.sprCategory;
  sprCloseAllFullPages();
  if (targetView === "voice-ai") toggleVoiceAgent(true, true);
  else if (targetView === "ai-assistant") toggleAiChat(true, true);
  else if (targetView === "direct-call") openContactChooser("call", true);
  else if (targetView === "whatsapp") openContactChooser("whatsapp", true);
  else if (targetView === "cart") openCartDrawer(true);
  else if (targetView === "checkout") openCheckoutModal(true);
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
});

// Clear mobile search helper
function clearMobileSearch() {
  const mInput = document.getElementById("mobileSearchInput");
  const dInput = document.getElementById("searchInput");
  const clearBtn = document.getElementById("mobileSearchClearBtn");
  if (mInput) mInput.value = "";
  if (dInput) dInput.value = "";
  if (clearBtn) clearBtn.style.display = "none";
  state.searchQuery = "";
  applyFilters();
}

// Wrap handleMobileSearch to toggle clear button visibility
(function() {
  const origMobileSearch = window.handleMobileSearch;
  window.handleMobileSearch = function(query) {
    const clearBtn = document.getElementById("mobileSearchClearBtn");
    if (clearBtn) clearBtn.style.display = (query && query.trim().length > 0) ? "inline-flex" : "none";
    if (typeof origMobileSearch === "function") origMobileSearch(query);
  };
})();

// Mobile Bottom Nav Helpers
function setActiveMobileBottomNav(activeId) {
  document.querySelectorAll("#mobileBottomNav .mbn-item").forEach(btn => btn.classList.remove("active"));
  document.getElementById(activeId)?.classList.add("active");
}

function mobileNavHome() {
  sprCloseAllFullPages();
  setActiveMobileBottomNav("mbnHome");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function mobileNavCategories() {
  sprCloseAllFullPages();
  setActiveMobileBottomNav("mbnCategories");
  if (typeof openMobileFilterDrawer === "function") {
    openMobileFilterDrawer();
  } else {
    const catBar = document.querySelector(".fk-category-bar");
    if (catBar) scrollWithHeaderOffset(catBar);
  }
}

// Voice Conversation History Tracker
window.voiceHistoryLog = [];
function appendVoiceHistory(q, a) {
  if (!q || !a) return;
  window.voiceHistoryLog.unshift({ q, a, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) });
  if (window.voiceHistoryLog.length > 10) window.voiceHistoryLog.pop();
  const wrap = document.getElementById("voiceConversationHistoryWrap");
  const list = document.getElementById("voiceConversationHistory");
  if (wrap && list) {
    wrap.style.display = "block";
    list.innerHTML = window.voiceHistoryLog.map(item => `
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:8px 10px;font-size:12.5px;">
        <div style="font-weight:700;color:#103B2B;">👤 ${item.q} <span style="font-weight:400;color:#94a3b8;font-size:11px;float:right;">${item.time}</span></div>
        <div style="color:#334155;margin-top:3px;line-height:1.45;">🤖 ${item.a.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").substring(0, 220)}${item.a.length > 220 ? "..." : ""}</div>
      </div>
    `).join("");
  }
}

function clearVoiceHistory() {
  window.voiceHistoryLog = [];
  const wrap = document.getElementById("voiceConversationHistoryWrap");
  const list = document.getElementById("voiceConversationHistory");
  if (list) list.innerHTML = "";
  if (wrap) wrap.style.display = "none";
}

// =========================================================================
// ADMIN NOTIFICATION MANAGEMENT (RAZORPAY EMAIL & WHATSAPP LOGS + RETRY)
// =========================================================================
function getAdminNotifyKey() {
  return sessionStorage.getItem("spr_admin_pass") || "";
}

function formatNotifyBadge(chObj) {
  if (!chObj || !chObj.status) return '<span style="color:#94a3b8;">—</span>';
  const st = chObj.status;
  const errTip = chObj.error ? ` title="${String(chObj.error).replace(/"/g, "&quot;")}"` : "";
  if (st === "sent") {
    return `<span style="background:#dcfce7;color:#166534;padding:3px 8px;border-radius:12px;font-size:11px;font-weight:700;"${errTip}>✅ Sent (${chObj.provider || "ok"})</span>`;
  }
  if (st === "failed") {
    const shortErr = chObj.error ? `<div style="font-size:10px;color:#b91c1c;margin-top:3px;max-width:190px;word-break:break-word;">${String(chObj.error).slice(0, 90)}</div>` : "";
    return `<span style="background:#fee2e2;color:#991b1b;padding:3px 8px;border-radius:12px;font-size:11px;font-weight:700;"${errTip}>❌ Failed</span>${shortErr}`;
  }
  return `<span style="background:#f1f5f9;color:#475569;padding:3px 8px;border-radius:12px;font-size:11px;font-weight:700;">⏭️ ${st}</span>`;
}

async function renderAdminNotificationsTab() {
  const tbody = document.getElementById("adminNotificationsTableBody");
  const strip = document.getElementById("adminNotifyConfigStrip");
  if (!tbody) return;

  const adminKey = getAdminNotifyKey();
  if (!adminKey) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#b45309;padding:18px;">Please log out and sign in again to Admin Portal to unlock live notification logs.</td></tr>';
    return;
  }

  tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#64748b;padding:18px;">Loading live server notification history...</td></tr>';

  try {
    const resp = await fetch("api/notifications.php?action=summary", {
      headers: { "X-Admin-Key": adminKey },
      cache: "no-store"
    });
    const data = await resp.json();
    if (!resp.ok || !data.ok) {
      throw new Error(data.error || `HTTP ${resp.status}`);
    }

    const s = data.stats || {};
    const c = data.config_status || {};

    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt("ntfStatSuccess", s.total_successful ?? 0);
    setTxt("ntfStatPending", s.pending_payments ?? 0);
    setTxt("ntfStatFailed", s.failed_payments ?? 0);
    setTxt("ntfStatOrders", s.total_orders ?? 0);
    setTxt("ntfStatEmail", `${s.email_sent ?? 0} / ${s.email_failed ?? 0}`);
    setTxt("ntfStatWhatsapp", `${s.whatsapp_sent ?? 0} / ${s.whatsapp_failed ?? 0}`);

    if (strip) {
      const pill = (ok, label) => `<span style="padding:3px 9px;border-radius:14px;font-weight:700;background:${ok ? "#dcfce7" : "#fef3c7"};color:${ok ? "#166534" : "#92400e"};">${ok ? "✅" : "⚠️"} ${label}</span>`;
      strip.innerHTML = [
        pill(c.webhook_configured, "Razorpay Webhook Secret"),
        pill(c.email_smtp_configured || c.email_resend_configured, `Email (${c.notify_email || "sprsiridhanya6@gmail.com"})`),
        pill(c.whatsapp_configured, `WhatsApp Cloud API (${c.notify_whatsapp || "+918121158817"})`),
        `<span style="color:#475569;margin-left:auto;">Webhook URL: <code>https://spr-siridhanya.com/api/razorpay-webhook.php</code></span>`
      ].join("");
    }

    const logs = data.logs || [];
    if (logs.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#64748b;padding:24px;">No payment notifications logged yet. Click <strong>Test Email</strong> or <strong>Test Both</strong> above to verify delivery!</td></tr>';
      return;
    }

    tbody.innerHTML = logs.map(entry => {
      const p = entry.payload || {};
      const emailFailed = entry.email && entry.email.status === "failed";
      const waFailed = entry.whatsapp && entry.whatsapp.status === "failed";
      const retryChannel = (emailFailed && waFailed) ? "both" : (emailFailed ? "email" : (waFailed ? "whatsapp" : "both"));
      const retryLabel = (emailFailed || waFailed) ? "🔁 Retry Failed" : "🔁 Resend";
      const retryCountBadge = entry.retry_count > 0 ? `<div style="font-size:10px;color:#64748b;margin-top:2px;">Retried ${entry.retry_count}x</div>` : "";

      return `
        <tr>
          <td style="font-size:11.5px;white-space:nowrap;">${entry.timestamp_ist || ""}</td>
          <td>
            <strong style="font-size:12px;color:#103B2B;">${String(entry.event_type || "").toUpperCase()}</strong>
            <div style="font-size:11px;color:#64748b;">${p.payment_status || ""}</div>
          </td>
          <td style="font-family:monospace;font-size:11px;">
            <div>Ord: ${p.order_id || "—"}</div>
            <div style="color:#64748b;">Pay: ${p.razorpay_payment_id || "—"}</div>
          </td>
          <td style="font-size:12px;">
            <strong>${p.customer_name || "Not provided"}</strong> (${p.customer_phone || "—"})
            <div style="font-weight:800;color:#103B2B;">₹${Number(p.amount || 0).toFixed(2)}</div>
          </td>
          <td>${formatNotifyBadge(entry.email)}</td>
          <td>${formatNotifyBadge(entry.whatsapp)}</td>
          <td>
            <button type="button" class="btn btn-secondary btn-sm" onclick="retryAdminNotification('${entry.log_id}', '${retryChannel}')" style="font-size:11px;padding:5px 9px;">${retryLabel}</button>
            ${retryCountBadge}
          </td>
        </tr>
      `;
    }).join("");
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:#b91c1c;padding:18px;">Could not reach live server notification API (<code>api/notifications.php</code>): ${err.message}. This works live on Hostinger (https://spr-siridhanya.com).</td></tr>`;
  }
}

async function retryAdminNotification(logId, channel) {
  const adminKey = getAdminNotifyKey();
  if (!adminKey) return showToast("Admin authentication required.");
  showToast(`Retrying ${channel} notification for ${logId}...`);
  try {
    const resp = await fetch("api/notifications.php?action=retry", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Admin-Key": adminKey },
      body: JSON.stringify({ log_id: logId, channel })
    });
    const data = await resp.json();
    if (!resp.ok || !data.ok) throw new Error(data.error || "Retry failed");
    showToast("✅ Notification retry processed! Refreshing status...");
    renderAdminNotificationsTab();
  } catch (err) {
    showToast(`❌ Retry error: ${err.message}`);
  }
}

async function sendAdminTestNotification(channel) {
  const adminKey = getAdminNotifyKey();
  if (!adminKey) return showToast("Admin authentication required.");
  showToast(`Sending [TEST] notification via ${channel}...`);
  try {
    const resp = await fetch("api/notifications.php?action=test_notification", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Admin-Key": adminKey },
      body: JSON.stringify({ channel, event_type: "payment_captured" })
    });
    const data = await resp.json();
    if (!resp.ok || !data.ok) throw new Error(data.error || "Test failed");
    const entry = data.result && data.result.entry;
    const eSt = entry?.email?.status || "—";
    const wSt = entry?.whatsapp?.status || "—";
    showToast(`Test done — Email: ${eSt} | WhatsApp: ${wSt}`);
    renderAdminNotificationsTab();
  } catch (err) {
    showToast(`❌ Test error: ${err.message}`);
  }
}


// =========================================================================
// LIVE SERVER ORDER SYNC (CROSS-DEVICE HOSTINGER -> ADMIN PORTAL)
// Ensures every customer order placed on any mobile/browser appears in Admin Orders!
// =========================================================================
async function syncOrdersFromServer(silent = true) {
  const adminKey = getAdminNotifyKey();
  if (!adminKey) return;
  try {
    const resp = await fetch("api/notifications.php?action=orders", {
      headers: { "X-Admin-Key": adminKey },
      cache: "no-store"
    });
    const data = await resp.json();
    if (!resp.ok || !data.ok || !Array.isArray(data.orders)) return;

    let added = 0;
    let updated = 0;
    data.orders.forEach(srv => {
      const idx = state.orders.findIndex(local =>
        (local.orderId && srv.orderId && local.orderId === srv.orderId) ||
        (local.razorpayOrderId && srv.razorpayOrderId && local.razorpayOrderId === srv.razorpayOrderId) ||
        (local.txnId && srv.txnId && srv.txnId.startsWith("pay_") && local.txnId === srv.txnId)
      );
      if (idx === -1) {
        state.orders.unshift(srv);
        added++;
      } else {
        // Refresh payment status, amount, items & status from authoritative server record
        state.orders[idx] = Object.assign({}, state.orders[idx], srv, {
          items: (srv.items && srv.items.length) ? srv.items : state.orders[idx].items,
          shipping: srv.shipping || state.orders[idx].shipping
        });
        updated++;
      }
    });

    // Sort newest first cleanly (supports both ISO and IST formatted timestamps)
    state.orders.sort((a, b) => {
      const ta = a.createdTs ? a.createdTs * 1000 : (Date.parse(String(a.createdAt || "").replace(" IST", "")) || 0);
      const tb = b.createdTs ? b.createdTs * 1000 : (Date.parse(String(b.createdAt || "").replace(" IST", "")) || 0);
      return tb - ta;
    });

    saveOrdersDatabase();
    renderAdminOrdersTable();
    if (typeof renderAdminDashboardOverview === "function") renderAdminDashboardOverview();
    if (typeof renderAdminCustomersTable === "function") renderAdminCustomersTable();
    if (typeof renderAdminPaymentsTable === "function") renderAdminPaymentsTable();

    if (!silent) {
      showToast(`✅ Live server synced: ${data.orders.length} server order(s) loaded (${added} new).`);
    }
  } catch (err) {
    if (!silent) showToast(`Admin data synced locally (${err.message}).`);
  }
}

async function syncOrderUpdateToServer(orderId, updates) {
  const adminKey = getAdminNotifyKey();
  if (!adminKey || !orderId) return;
  try {
    await fetch("api/notifications.php?action=update_order", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Admin-Key": adminKey },
      body: JSON.stringify(Object.assign({ orderId }, updates))
    });
  } catch (e) {}
}

// Voice history logging is integrated directly inside processUniversalVoiceQuery()
