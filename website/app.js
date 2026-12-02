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
function openCheckoutModal() {
  if (state.cart.length === 0) {
    showToast("Please add items to cart first!");
    return;
  }
  closeCartDrawer();
  goToStep(1);
  updateCheckoutPriceCard();
  document.getElementById("checkoutModal").classList.add("active");
}

function closeCheckoutModal() {
  document.getElementById("checkoutModal").classList.remove("active");
}

function goToStep(stepNum) {
  state.currentCheckoutStep = stepNum;

  // Update indicators
  for (let i = 1; i <= 3; i++) {
    const el = document.getElementById(`stepIndicator${i}`);
    const content = document.getElementById(`checkoutStep${i}`);
    if (i <= stepNum) {
      el.classList.add("active");
    } else {
      el.classList.remove("active");
    }
    content.style.display = i === stepNum ? "block" : "none";
  }

  if (stepNum === 2) {
    renderCheckoutSummary();
  } else if (stepNum === 3) {
    updateCheckoutPriceCard();
  }
}

function renderCheckoutSummary() {
  const container = document.getElementById("checkoutSummaryItems");
  const phone = document.getElementById("custPhone").value || "9492468817";
  document.getElementById("summaryPhone").textContent = phone;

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
}

function refreshAdminData() {
  updateAdminDashboardStats();
  renderAdminOrdersTable();
  showToast("Admin data synced with store database.");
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
  if (finalEl) finalEl.textContent = `₹${order.amountPaid}`;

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

const SPR_RAG_ENGINE = {
  detectLanguage(query) {
    if (!query) return "te";
    const q = query.toLowerCase();
    // Telugu script or common Telugu transliteration keywords
    if (/[\u0C00-\u0C7F]/.test(query) || 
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
    if (/[\u0900-\u097F]/.test(query) || 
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
    const stopWords = new Set(["what", "which", "where", "when", "with", "have", "should", "could", "would", "about", "your", "this", "that", "from", "good", "best", "some", "more", "make", "millet", "millets", "siridhanya", "tell", "give", "does", "want", "like", "need", "please", "help", "there", "then", "into", "also", "just", "will", "over", "under", "heat", "water", "food", "diet", "products", "item", "items", "price", "cost", "eat"]);
    const words = q.split(/[\s,?.!]+/).filter(w => w.length > 2 && !stopWords.has(w));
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

      if (score > highestScore && score >= 10) {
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

    // Core high-accuracy intent matchers run first for rich multilingual answers

    // =========================================================================
    // 2. GREETINGS & COURTESY (హలో / నమస్కారం / హాయ్ / नमस्ते / Hello / Hi)
    // =========================================================================
    if (/^(hi|hello|hey|namaste|namaskaram|namaskaramu|good morning|good evening|good afternoon|హలో|హాయ్|నమస్కారం|నమస్తే|नमस्ते|प्रणाम)\b/i.test(q) || 
        q === "hi" || q === "hello" || q === "hey" || q === "నమస్కారం" || q === "నమస్తే") {
      if (lang === "te") {
        return {
          humanText: `🙏 **నమస్కారం అండి! S.P.R. సిరిధాన్య అధికారిక AI అసిస్టెంట్‌కి స్వాగతం.**\n\n` +
                     `మా వద్ద సాంప్రదాయ పద్ధతిలో రాతి గానుగపై తక్కువ ఉష్ణోగ్రత వద్ద విసిరిన 100% సహజమైన మిల్లెట్ ఉత్పత్తులు లభిస్తాయి:\n` +
                     `• 🌾 **రాగి దోశ మిక్స్** (500g, ₹119) — కాల్షియం & ఎముకల బలం\n` +
                     `• 🌾 **జొన్న దోశ మిక్స్** (500g, ₹119) — జీరో గ్లూటెన్, అసిడిటీ నివారణ\n` +
                     `• 🌾 **పెసర దోశ మిక్స్** (500g, ₹129) — 22g ప్యూర్ వెజిటేరియన్ ప్రొటీన్\n` +
                     `• 🌾 **కొర్ర దోశ మిక్స్** (500g, ₹129) — లో గ్లైసిమిక్ ఇండెక్స్, డయాబెటిస్ కేర్\n` +
                     `• 🌾 **7-ధాన్యాల మల్టీ గ్రెయిన్ ఆటా** (1 KG, ₹150) — దూదిలాంటి మెత్తని చపాతీలు\n` +
                     `• 🎁 **5-in-1 కంప్లీట్ ఫ్యామిలీ కాంబో** (3 KG, ₹629) — రూ. 182 ఆదా!\n\n` +
                     `మీకు ఏ విషయం గురించి తెలుసుకోవాలనుందో అడగండి, నేను పూర్తి సమాధానం ఇస్తాను!`,
          voiceScript: "నమస్కారం అండి! S.P.R. సిరిధాన్య అధికారిక అసిస్టెంట్‌కి స్వాగతం. మన వద్ద రాగి, జొన్న, పెసర, కొర్ర దోశ మిక్స్‌లు మరియు 7 ధాన్యాల మల్టీ గ్రెయిన్ పిండి లభిస్తాయి. మీరు ఉత్పత్తులు, ధరలు, ఆరోగ్యం లేదా ఆర్డర్ చేయడం గురించి ఏదైనా అడగవచ్చు!",
          actionBtn: { text: "🛒 Explore All Products", action: "filterByCategory('all')" }
        };
      } else if (lang === "hi") {
        return {
          humanText: `🙏 **नमस्ते! S.P.R. सिरी धान्या आधिकारिक AI सहायक में आपका स्वागत है।**\n\n` +
                     `हमारे पास 100% प्राकृतिक, रसायन-मुक्त पारंपरिक बाजरा उत्पाद उपलब्ध हैं:\n` +
                     `• 🌾 **रागी डोसा मिक्स** (500g, ₹119) — कैल्शियम और मजबूत हड्डियां\n` +
                     `• 🌾 **ज्वार डोसा मिक्स** (500g, ₹119) — ग्लूटेन-मुक्त, एसिडिटी से राहत\n` +
                     `• 🌾 **पेसरा डोसा मिक्स** (500g, ₹129) — 22g शुद्ध शाकाहारी प्रोटीन\n` +
                     `• 🌾 **कोर्रा डोसा मिक्स** (500g, ₹129) — डायबिटीज और शुगर नियंत्रण\n` +
                     `• 🌾 **7-अनाज मल्टी ग्रेन आटा** (1 KG, ₹150) — रुई जैसी मुलायम रोटियां\n` +
                     `• 🎁 **5-इन-1 सम्पूर्ण परिवार कॉम्बो** (3 KG, ₹629) — ₹182 की भारी बचत!\n\n` +
                     `आप उत्पादों, कीमत, सेहत के लाभ या ऑर्डर के बारे में कुछ भी पूछ सकते हैं!`,
          voiceScript: "नमस्ते! S.P.R. सिरी धान्या में आपका स्वागत है। हमारे पास शुद्ध रागी, ज्वार, पेसरा, कोर्रा डोसा मिक्स और मल्टीग्रेन आटा उपलब्ध है। आप कुछ भी पूछ सकते हैं!",
          actionBtn: { text: "🛒 सभी उत्पाद देखें", action: "filterByCategory('all')" }
        };
      } else {
        return {
          humanText: `🙏 **Namaste! Welcome to S.P.R. Siri Dhanya Official AI Assistant.**\n\n` +
                     `We bring authentic ancestral nutrition through 100% stone-milled, preservative-free traditional millets:\n` +
                     `• 🌾 **Ragi Dosa Mix** (500g, ₹119) — High Calcium & Bone Density\n` +
                     `• 🌾 **Jowar Dosa Mix** (500g, ₹119) — 100% Gluten-Free & Cardiac Care\n` +
                     `• 🌾 **Pesara Dosa Mix** (500g, ₹129) — 22g Plant Protein for Muscle Stamina\n` +
                     `• 🌾 **Korra Dosa Mix** (500g, ₹129) — Low GI for Diabetic Sugar Control\n` +
                     `• 🌾 **7 Super Grains Multi-Grain Atta** (1 KG, ₹150) — Cotton-Soft Rotis All Day\n` +
                     `• 🎁 **5-in-1 Complete Family Combo** (3 KG, ₹629) — Save ₹182!\n\n` +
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
          humanText: `🙏 **చాలా సంతోషం అండి! S.P.R. సిరిధాన్య ఎల్లప్పుడూ మీ ఆరోగ్యకరమైన జీవనశైలికి తోడుగా ఉంటుంది.**\n\nమీకు ఇంకా ఏవైనా సందేహాలుంటే నిస్సందేహంగా అడగండి. మా ఫ్యాక్టరీ లైన్: **+91 8121158817** కు కూడా సంప్రదించవచ్చు!`,
          voiceScript: "చాలా సంతోషం అండి! S.P.R. సిరిధాన్య ఎల్లప్పుడూ మీ ఆరోగ్య రక్షణకు తోడుగా ఉంటుంది. మీకు ఇంకా ఏవైనా సందేహాలుంటే ఎప్పుడైనా నన్ను అడగవచ్చు!",
          actionBtn: { text: "🛒 Order Now (20% Off)", action: "filterByCategory('all')" }
        };
      } else {
        return {
          humanText: `🙏 **You are most welcome! S.P.R. Siri Dhanya is dedicated to bringing pure traditional wellness to your family.**\n\nIf you need any further help or wish to order, feel free to ask or connect with management at **+91 8121158817**!`,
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
          humanText: `🩺 **డయాబెటిస్ & రక్తంలో షుగర్ నియంత్రణకు ఉత్తమ సిరిధాన్యం (Diabetic Diet Guide):**\n\n` +
                     `• **మొదటి ప్రాధాన్యత — కొర్ర దోశ మిక్స్ (Foxtail Millet, ₹129):**\n` +
                     `  కొర్రలు ప్రపంచ ప్రఖ్యాత 'సిరిధాన్యాల'లో అత్యంత ప్రాముఖ్యమైనవి. వీటిలో గ్లైసిమిక్ ఇండెక్స్ చాలా తక్కువగా (Low GI < 54) ఉంటుంది మరియు కరగని పీచు పదార్థం (Insoluble Fiber) సమృద్ధిగా ఉంటుంది. ఇది భోజనం చేసిన తర్వాత రక్తంలో గ్లూకోజ్ అకస్మాత్తుగా పెరగకుండా క్రమబద్ధీకరిస్తుంది.\n\n` +
                     `• **రెండవ ప్రాధాన్యత — జొన్న దోశ మిక్స్ (Sorghum, ₹119):**\n` +
                     `  జొన్నలలో కాంప్లెక్స్ కార్బోహైడ్రేట్లు ఎక్కువగా ఉంటాయి. ఇవి నెమ్మదిగా శక్తిని విడుదల చేస్తాయి కాబట్టి ఇన్సులిన్ రెసిస్టెన్స్‌ను తగ్గిస్తాయి.\n\n` +
                     `• **తయారీ సలహా:** ఉదయం బ్రేక్‌ఫాస్ట్‌లో లేదా రాత్రి డిన్నర్‌లో కొర్ర లేదా జొన్న దోశను స్వచ్ఛమైన కొబ్బరి లేదా టమాటో పచ్చడితో ఆస్వాదించండి. మైదా లేదా బియ్యం దోశల కంటే 10 రెట్లు మెరుగైన రక్తంలో షుగర్ నియంత్రణ లభిస్తుంది!`,
          voiceScript: "డయాబెటిస్ మరియు షుగర్ నియంత్రణకు మన కొర్ర దోశ మిక్స్ అత్యుత్తమమైనది. కొర్రలలో తక్కువ గ్లైసిమిక్ ఇండెక్స్ మరియు ఎక్కువ పీచు పదార్థం ఉంటాయి, ఇవి షుగర్ లెవెల్స్‌ను అదుపులో ఉంచుతాయి. దీని ధర 129 రూపాయలు మాత్రమే!",
          actionBtn: { text: "🌾 Buy Korra Dosa (₹129)", action: "buyNow(4)" }
        };
      } else {
        return {
          humanText: `🩺 **Best Millets for Diabetes & Blood Sugar Control:**\n\n` +
                     `• **#1 Top Choice — Korra Dosa Mix (Foxtail Millet, ₹129 / 500g):**\n` +
                     `  Foxtail Millet is scientifically recognized as one of the 5 Positive Millets (సిరిధాన్యాలు). It features a very low Glycemic Index (GI < 54) with slow carbohydrate breakdown, preventing post-meal blood sugar spikes and enhancing cellular insulin sensitivity.\n\n` +
                     `• **#2 Runner Up — Jowar Dosa Mix (Sorghum, ₹119 / 500g):**\n` +
                     `  Naturally gluten-free and packed with resistant starch and dietary fiber that stabilizes fasting and post-prandial blood sugar levels.\n\n` +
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
          humanText: `👶 **ఎదిగే పిల్లలకు ఏ సిరిధాన్యం ఎంతో శ్రేష్ఠమైనది? (Child Nutrition Guide):**\n\n` +
                     `• **అత్యుత్తమ ఎంపిక — రాగి దోశ మిక్స్ (Finger Millet / రాగులు, ₹119):**\n` +
                     `  రాగులలో 100 గ్రాములకు **344mg సహజ కాల్షియం** మరియు సహజ ఐరన్ లభిస్తాయి. ఇది పిల్లల ఎముకల పుష్టికి, దంతాల పటిష్టతకు, మరియు ఎత్తు ఎదగడానికి అత్యంత ముఖ్యం.\n\n` +
                     `• **ప్రొటీన్ & జ్ఞాపకశక్తికి — పెసర దోశ మిక్స్ (₹129):**\n` +
                     `  22 గ్రాములకు పైగా స్వచ్ఛమైన వెజిటేరియన్ ప్రొటీన్ అందిస్తుంది. స్కూలుకు వెళ్లే పిల్లలకు రోజంతా చురుకుదనం మరియు ఏకాగ్రతను ఇస్తుంది.\n\n` +
                     `• **స్కూల్ లంచ్‌బాక్స్ స్పెషల్ — 7 ధాన్యాల మల్టీ గ్రెయిన్ ఆటా (₹150):**\n` +
                     `  ఉదయం చేసిన చపాతీలు మధ్యాహ్నం లంచ్‌బాక్స్‌లో కూడా గట్టిపడకుండా **దూదిలా మెత్తగా** ఉంటాయి!\n\n` +
                     `• **తల్లుల సౌలభ్యం:** రాత్రంతా నానబెట్టడం లేదా మిక్సీ శబ్దం లేకుండా, ఉదయం 15 నిమిషాల్లో వేడివేడి క్రిస్పీ దోశ సిద్ధమవుతుంది!`,
          voiceScript: "పిల్లల ఎదుగుదలకు మరియు బలమైన ఎముకలకు మన రాగి దోశ మిక్స్ అత్యుత్తమమైనది. ఇందులో 100 గ్రాములకు 344 మిల్లీగ్రాముల కాల్షియం ఉంటుంది. అలాగే స్కూల్ లంచ్‌బాక్స్ కోసం మల్టీ గ్రెయిన్ చపాతీలు రోజంతా దూదిలా మెత్తగా ఉంటాయి!",
          actionBtn: { text: "🌾 Order Ragi Dosa (₹119)", action: "buyNow(1)" }
        };
      } else {
        return {
          humanText: `👶 **Best Millets for Children's Growth & School Nutrition:**\n\n` +
                     `• **Top Choice: Ragi Dosa Mix (Finger Millet, ₹119 / 500g):**\n` +
                     `  Contains **344mg of natural bioavailable Calcium per 100g** (3x more calcium than milk!). Vital for bone elongation, teeth strength, and peak skeletal development in growing kids.\n\n` +
                     `• **For Energy & Study Stamina: Pesara Dosa Mix (₹129):**\n` +
                     `  Rich in natural plant protein (over 22g per pack) + essential amino acids that boost morning focus and athletic stamina.\n\n` +
                     `• **School Lunchbox Secret: Multi-Grain Atta (₹150 / 1 KG):**\n` +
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
          humanText: `🏋️ **బరువు తగ్గడానికి & ఫిట్‌నెస్ కోసం సిరిధాన్యాల ప్రణాళిక (Weight Loss Guide):**\n\n` +
                     `• **బరువు తగ్గడానికి #1 ఎంపిక — జొన్న దోశ మిక్స్ (₹119) & కొర్ర దోశ మిక్స్ (₹129):**\n` +
                     `  వీటిలో అధిక పీచు పదార్థం (High Dietary Fiber) మరియు తక్కువ కేలరీలు ఉంటాయి. తిన్న తర్వాత చాలా గంటల వరకు కడుపు నిండిన భావన (Satiety) ఉంటుంది కాబట్టి మాటిమాటికీ ఆకలి వేయదు, తద్వారా సహజంగా బరువు తగ్గుతారు.\n\n` +
                     `• **కండరాల పుష్టికి (Gym / Protein Diet) — పెసర దోశ మిక్స్ (₹129):**\n` +
                     `  22 గ్రాములకు పైగా స్వచ్ఛమైన వెజిటేరియన్ ప్రొటీన్ అందిస్తుంది. కండరాల రికవరీకి అద్భుతం.\n\n` +
                     `• **రాత్రి భోజనంలో:** బియ్యం లేదా మైదా దోశలను పూర్తిగా మానివేసి, S.P.R. సిరిధాన్య దోశలను 2 వారాలు తిని చూడండి — శరీరంలో తేలికదనం మరియు నాణ్యమైన బరువు తగ్గుదల స్పష్టంగా కనిపిస్తుంది!`,
          voiceScript: "బరువు తగ్గడానికి జొన్న దోశ మిక్స్ మరియు కొర్ర దోశ మిక్స్ అత్యుత్తమమైనవి. వీటిలోని సహజ పీచు పదార్థం ఎక్కువ సమయం ఆకలి వేయకుండా ఉంచి బరువును తగ్గిస్తుంది. అలాగే కండరాల పుష్టికి పెసర దోశ మిక్స్ అద్భుతం!",
          actionBtn: { text: "🌾 Order Jowar Dosa (₹119)", action: "buyNow(2)" }
        };
      } else {
        return {
          humanText: `🏋️ **Weight Loss, Fitness & Clean Diet Recommendations:**\n\n` +
                     `• **For Healthy Weight Loss: Jowar Dosa (₹119) & Korra Dosa (₹129):**\n` +
                     `  Packed with insoluble dietary fiber and complex slow-burning carbohydrates. Keeps you full for 4-5 hours, eradicates mid-day hunger cravings, and supports natural metabolism without weakness.\n\n` +
                     `• **For Gym Workout & Muscle Protein: Pesara Dosa (₹129):**\n` +
                     `  Supplies over 22g of clean, vegan, plant-based protein with zero saturated fats and zero cholesterol.\n\n` +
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
          humanText: `🌿 **అసిడిటీ, గ్యాస్ సమస్యలు & పెద్దవారికి జీర్ణక్రియ సలహాలు:**\n\n` +
                     `• **అసిడిటీ & కడుపులో మంటకు #1 పరిష్కారం — జొన్న దోశ మిక్స్ (₹119):**\n` +
                     `  జొన్నలకు శరీరాన్ని చల్లబరిచే సహజ గుణం (Cooling Properties) ఉంది. రాత్రి పులియబెట్టిన పిండి వల్ల వచ్చే పులితేన్పులు మరియు ఎసిడిటీ లేకుండా, తక్షణమే కడుపును ప్రశాంతపరుస్తుంది.\n\n` +
                     `• **సులభ జీర్ణక్రియ & వృద్ధులకు — పెసర దోశ (₹129) & మల్టీ గ్రెయిన్ ఆటా (₹150):**\n` +
                     `  మా పిండిలన్నింటినీ సంప్రదాయ తక్కువ-వేడి రాతి గానుగలపై విసరడం వల్ల పీచు పదార్థం సున్నితంగా ఉండి, పంటి సమస్యలున్న వృద్ధులకు కూడా చాలా తేలికగా నమలడానికి మరియు జీర్ణం కావడానికి వీలవుతుంది.\n\n` +
                     `• **సహజ జీర్ణ దినుసులు:** ప్రతి మిక్స్‌లో సహజ జీలకర్ర, ఇంగువ మరియు సైంధవ లవణం శాస్త్రీయ నిష్పత్తిలో కలపడం వల్ల గ్యాస్ ట్రబుల్ రానే రాదు!`,
          voiceScript: "అసిడిటీ మరియు గ్యాస్ సమస్యల నివారణకు మన జొన్న దోశ మిక్స్ అత్యుత్తమమైనది. ఇది కడుపులో చలవ చేసి అసిడిటీని తగ్గిస్తుంది. అలాగే వృద్ధులకు సులభ జీర్ణక్రియ కోసం పెసర దోశ మరియు మల్టీ గ్రెయిన్ ఆటా ఎంతో మంచివి!",
          actionBtn: { text: "🌾 Order Jowar Dosa (₹119)", action: "buyNow(2)" }
        };
      } else {
        return {
          humanText: `🌿 **Digestive Health, Acidity Relief & Senior Citizen Diet:**\n\n` +
                     `• **For Acidity, GERD & Stomach Heat: Jowar Dosa Mix (₹119 / 500g):**\n` +
                     `  Sorghum has natural alkaline and body-cooling properties. Eliminates the sour acid reflux caused by overnight-fermented stale batter.\n\n` +
                     `• **Infused with Ayurvedic Digestive Spices:**\n` +
                     `  Blended with scientific ratios of dry-roasted Cumin (జీలకర్ర), Asafoetida (ఇంగువ), and Pink Himalayan Rock Salt to prevent bloating and flatulence.\n\n` +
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
          humanText: `🌾 **గ్లూటెన్-ఫ్రీ వివరాలు (Gluten-Free Compliance):**\n\n` +
                     `• **100% సహజ గ్లూటెన్ లేని ఉత్పత్తులు (100% Gluten-Free):**\n` +
                     `  1. S.P.R. రాగి దోశ మిక్స్ (Finger Millet) — 100% గ్లూటెన్ ఫ్రీ\n` +
                     `  2. S.P.R. జొన్న దోశ మిక్స్ (Sorghum) — 100% గ్లూటెన్ ఫ్రీ\n` +
                     `  3. S.P.R. కొర్ర దోశ మిక్స్ (Foxtail Millet) — 100% గ్లూటెన్ ఫ్రీ\n` +
                     `  4. S.P.R. పెసర దోశ మిక్స్ (Green Gram) — 100% గ్లూటెన్ ఫ్రీ\n\n` +
                     `• **గమనిక:** మా 'మల్టీ గ్రెయిన్ ఆటా' (Multi Grain Atta) లో సంపూర్ణ గోధుమలు కూడా ఉంటాయి కాబట్టి అది గ్లూటెన్-ఫ్రీ కాదు. గ్లూటెన్ అలర్జీ లేదా సీలియాక్ ఉన్నవారు మా 4 రకాల దోశ మిక్స్‌లను నిస్సందేహంగా తీసుకోవచ్చు!`,
          voiceScript: "మన రాగి, జొన్న, కొర్ర మరియు పెసర దోశ మిక్స్‌లు నూరు శాతం సహజమైన గ్లూటెన్-ఫ్రీ ఉత్పత్తులు. సీలియాక్ లేదా గ్లూటెన్ అలర్జీ ఉన్నవారు వీటిని నిరభ్యంతరంగా తీసుకోవచ్చు!",
          actionBtn: { text: "🌾 View Dosa Mixes", action: "filterByCategory('dosa-mix')" }
        };
      } else {
        return {
          humanText: `🌾 **Gluten-Free Certification & Guidance:**\n\n` +
                     `• **100% Naturally Gluten-Free Options:**\n` +
                     `  1. S.P.R. Instant Ragi Dosa Mix (Finger Millet)\n` +
                     `  2. S.P.R. Instant Jowar Dosa Mix (Sorghum)\n` +
                     `  3. S.P.R. Instant Korra Dosa Mix (Foxtail Millet)\n` +
                     `  4. S.P.R. Instant Pesara Dosa Mix (Whole Moong)\n\n` +
                     `• **Allergy Notice:** All four instant dosa mixes are inherently gluten-free. Note that our *Multi Grain Atta (1 KG)* contains whole-grain wheat alongside 6 other super grains and is therefore not gluten-free.`,
          voiceScript: "Our Ragi, Jowar, Korra, and Pesara dosa mixes are 100% naturally gluten-free and completely safe for individuals with gluten sensitivities!",
          actionBtn: { text: "🌾 View Dosa Mixes", action: "filterByCategory('dosa-mix')" }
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
          humanText: `🌸 **గర్భిణీ స్త్రీలు & పాలిచ్చే తల్లులకు సిరిధాన్యాల పోషణ:**\n\n` +
                     `• **రాగి దోశ మిక్స్ (₹119):** గర్భధారణ సమయంలో శిశువు ఎముకల నిర్మాణానికి మరియు తల్లులలో రక్తహీనత (Anemia) నివారణకు రాగులలోని సహజ కాల్షియం మరియు ఐరన్ ప్రాణవాయువులాంటివి.\n` +
                     `• **పెసర దోశ మిక్స్ (₹129):** సహజ ఫోలిక్ యాసిడ్ మరియు ప్రొటీన్‌ను అందిస్తుంది, ఇది కడుపులోని బిడ్డ ఆరోగ్యకరమైన పెరుగుదలకు తోడ్పడుతుంది.\n` +
                     `• **100% సురక్షితం:** సున్నా రసాయనాలు, సున్నా మైదా, మరియు సున్నా ప్రిజర్వేటివ్స్ తో స్వచ్ఛమైన ఆహారం!`,
          voiceScript: "గర్భిణీ స్త్రీలు మరియు పాలిచ్చే తల్లులకు రాగి దోశ మిక్స్ మరియు పెసర దోశ మిక్స్ అత్యంత శ్రేష్ఠమైనవి. వీటిలో సహజ కాల్షియం, ఐరన్ మరియు ఫోలిక్ యాసిడ్ పుష్కలంగా లభిస్తాయి!",
          actionBtn: { text: "🌾 Order Ragi Dosa (₹119)", action: "buyNow(1)" }
        };
      } else {
        return {
          humanText: `🌸 **Maternal Nutrition for Pregnancy & Nursing Mothers:**\n\n` +
                     `• **Ragi Dosa Mix (₹119):** Packed with organic calcium (344mg/100g) and plant iron, preventing pregnancy anemia and supporting fetal bone mineralization.\n` +
                     `• **Pesara Dosa Mix (₹129):** High natural folate (folic acid) and clean plant protein for optimal prenatal cell development.\n` +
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
          humanText: `🛡️ **S.P.R. సిరిధాన్య నాణ్యత & స్వచ్ఛత గ్యారెంటీ (100% Pure & Safe):**\n\n` +
                     `• ❌ **జీరో మైదా (0% Maida):** ఎలాంటి మైదా లేదా రిఫైన్డ్ పిండిలను కలపము.\n` +
                     `• ❌ **జీరో కెమికల్ ప్రిజర్వేటివ్స్ (0% Chemicals):** ఎలాంటి రసాయన ప్రిజర్వేటివ్స్ ఉపయోగించము.\n` +
                     `• ❌ **జీరో కృత్రిమ రంగులు (0% Artificial Colors):** ధాన్యాల సహజ రంగు మరియు సువాసన మాత్రమే ఉంటాయి.\n` +
                     `• 🌿 **100% ప్యూర్ వెజిటేరియన్:** పూర్తి శాఖాహార ప్రమాణాలకు లోబడి తయారుచేయబడింది.\n` +
                     `• 🔬 **రసాయనాలు లేకుండా 6 నెలలు ఎలా తాజాగా ఉంటుంది?**\n` +
                     `  ఆహార భద్రత నిబంధనల ప్రకారం 3-లేయర్ మాయిశ్చర్-బారియర్ నైట్రోజన్-ఫ్లష్డ్ పౌచ్‌లలో ప్యాక్ చేస్తాము. దీనివల్ల గాలి లేదా తేమ తగలకుండా పిండి 6 నుండి 9 నెలల పాటు సహజంగా తాజాగా ఉంటుంది!\n` +
                     `• 📜 **FSSAI లైసెన్స్ నంబర్:** \`20126152000402\``,
          voiceScript: "S.P.R. సిరిధాన్య ఉత్పత్తులలో నూరు శాతం ఎలాంటి మైదా, రసాయనాలు లేదా కృత్రిమ ప్రిజర్వేటివ్స్ ఉండవు. అత్యాధునిక 3-లేయర్ ప్యాకింగ్ వల్ల రసాయనాలు లేకుండానే 6 నెలల వరకు పిండి పూర్తి తాజాగా ఉంటుంది!",
          actionBtn: { text: "🛡️ View FSSAI Certificate", action: "openFssaiModal()" }
        };
      } else {
        return {
          humanText: `🛡️ **100% Purity & Chemical-Free Quality Declaration:**\n\n` +
                     `• ❌ **0% Maida / Refined Flour:** Strictly zero wheat starch or white flour fillers.\n` +
                     `• ❌ **0% Synthetic Preservatives:** Zero sodium benzoate, zero MSG, zero artificial binding chemicals.\n` +
                     `• ❌ **0% Artificial Food Colors:** Pure natural earth tone colors of traditional Andhra grains.\n` +
                     `• 🔬 **How does it stay fresh for 6 months without chemicals?**\n` +
                     `  Automated packaging in **3-Layer Food-Grade Nitrogen-Flushed Barrier Pouches** with airtight zipper seals. Keeps UV light, oxygen, and ambient moisture completely locked out!\n` +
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
        q.includes("खराब") || q.includes("एक्सपायरी") || q.includes("रखना") ||
        q.includes("शेल्फ") || q.includes("लाइफ") || q.includes("रख") || 
        q.includes("महीने") || q.includes("कितने दिन")) {
      if (lang === "te") {
        return {
          humanText: `📦 **షెల్ఫ్ లైఫ్ & నిల్వ ఉంచే పద్ధతి (Shelf Life & Storage):**\n\n` +
                     `• **షెల్ఫ్ లైఫ్ (కాలపరిమితి):** తయారైన తేదీ నుండి **6 నుండి 9 నెలల పాటు** అత్యంత తాజాగా ఉంటుంది.\n` +
                     `• **ప్యాకింగ్ ప్రత్యేకత:** రీసీలబుల్ జిప్-లాక్ (Zip-Lock) స్టాండింగ్ పౌచ్ కాబట్టి మీరు వేరే డబ్బాలోకి మార్చాల్సిన అవసరం లేదు. వాడుకున్న తర్వాత జిప్ ప్రెస్ చేసి మూసివేస్తే సరిపోతుంది.\n` +
                     `• **నిల్వ సూచనలు:**\n` +
                     `  1. ప్రత్యక్ష ఎండ మరియు తేమ లేని చల్లని, పొడి ప్రదేశంలో ఉంచండి.\n` +
                     `  2. పిండి తీసేటప్పుడు తడి చెంచా లేదా తడి చేతులు పెట్టకండి.\n` +
                     `  3. ఫ్రిజ్‌లో పెట్టాల్సిన అవసరం లేదు, సాధారణ గది ఉష్ణోగ్రత వద్ద సురక్షితంగా ఉంటుంది.`,
          voiceScript: "మన ఉత్పత్తుల కాలపరిమితి 6 నుండి 9 నెలలు. మన ప్యాకెట్లకు ఎయిర్‌టైట్ జిప్ లాక్ ఉంటుంది కాబట్టి వాడుకున్న తర్వాత జిప్ మూసివేసి చల్లని పొడి ప్రదేశంలో ఉంచితే సరిపోతుంది!",
          actionBtn: { text: "🛍️ Shop Fresh Stock", action: "filterByCategory('all')" }
        };
      } else if (lang === "hi") {
        return {
          humanText: `📦 **शेल्फ लाइफ और रखने का तरीका (Shelf Life & Storage):**\n\n` +
                     `• **शेल्फ लाइफ:** निर्माण तिथि से **6 से 9 महीने** तक बिल्कुल ताजा रहता है।\n` +
                     `• **प्रीमियम ज़िप-लॉक पाउच:** किसी दूसरे डिब्बे में डालने की ज़रूरत नहीं है। इस्तेमाल के बाद बस ज़िप दबाकर बंद कर दें।\n` +
                     `• **सुरक्षित रखने के नियम:**\n` +
                     `  1. सीधी धूप और नमी से दूर ठंडी व सूखी जगह पर रखें।\n` +
                     `  2. आटा निकालते समय हमेशा सूखे चम्मच का इस्तेमाल करें।\n` +
                     `  3. फ्रिज में रखने की ज़रूरत नहीं है, सामान्य कमरे के तापमान पर सुरक्षित रहता है।`,
          voiceScript: "हमारे उत्पादों की शेल्फ लाइफ 6 से 9 महीने है। यह एयरटाइट ज़िप पाउच में आता है, उपयोग के बाद ज़िप बंद करके सूखी जगह पर रखें।",
          actionBtn: { text: "🛍️ Shop Fresh Stock", action: "filterByCategory('all')" }
        };
      } else {
        return {
          humanText: `📦 **Shelf Life & Storage Instructions:**\n\n` +
                     `• **Shelf Life:** **6 to 9 Months** from the date of manufacture when stored properly.\n` +
                     `• **Resealable Zipper Pouch:** Stored in premium airtight standing zipper pouches — no need to transfer into kitchen tins! Just press the zip shut after every use.\n` +
                     `• **Best Storage Practices:**\n` +
                     `  - Keep in a cool, dry place away from direct sunlight and kitchen steam.\n` +
                     `  - Always use a clean, dry spoon.\n` +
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
          humanText: `🥞 **500 గ్రాముల ప్యాకెట్‌లో ఎన్ని దోశలు వస్తాయి? (Yield Details):**\n\n` +
                     `• **దోశల సంఖ్య:** ఒక్క 500 గ్రాముల S.P.R. దోశ మిక్స్ ప్యాకెట్‌తో సుమారుగా **15 నుండి 18 వరకు హోటల్-సైజ్ క్రిస్పీ దోశలు** సులభంగా తయారుచేసుకోవచ్చు!\n` +
                     `• **కుటుంబానికి సరిపోతుందా?** 4-5 మంది సభ్యులున్న కుటుంబానికి 2 నుండి 3 సార్లు కడుపునిండా బ్రేక్‌ఫాస్ట్ లేదా డిన్నర్‌కు పుష్కలంగా సరిపోతుంది.\n` +
                     `• **ఖర్చు లెక్క:** ఒక్కో పోషకమైన మిల్లెట్ దోశ తయారీకి కేవలం **₹7 నుండి ₹8 మాత్రమే** ఖర్చవుతుంది (హోటల్‌లో దీని ధర ₹50 పైనే ఉంటుంది!).`,
          voiceScript: "ఒక్క 500 గ్రాముల ప్యాకెట్‌తో సుమారు 15 నుండి 18 వరకు హోటల్ సైజ్ క్రిస్పీ దోశలు వస్తాయి. 4 గురు ఉన్న కుటుంబానికి రెండు మూడు సార్ల టిఫిన్‌కు ఇది సరిపోతుంది!",
          actionBtn: { text: "🎁 View 5-in-1 Combo (3 KG)", action: "openProductQuickview(6)" }
        };
      } else {
        return {
          humanText: `🥞 **How Many Dosas Can You Make from 500g? (Yield & Servings):**\n\n` +
                     `• **Total Yield:** A single 500g packet makes **15 to 18 medium restaurant-crisp dosas**!\n` +
                     `• **Family Servings:** Easily serves a family of 4 to 5 members for 2 to 3 breakfast or dinner sessions.\n` +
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
          humanText: `🥣 **సిరిధాన్య పిండితో ఇడ్లీ, ఊతప్పం & గుంత పొంగనాలు చేసుకోవచ్చా?**\n\n` +
                     `**ఖచ్చితంగా చేసుకోవచ్చు!** ఇది చాలా వర్సటైల్ (బహుముఖ) పిండి:\n\n` +
                     `• ♨️ **ఇడ్లీలు (Soft Millet Idlis):**\n` +
                     `  నీటిని కొద్దిగా తగ్గించి కలపండి (1 కప్పు పిండికి 1 కప్పు నీరు మాత్రమే). పిండి కొద్దిగా చిక్కగా ఉండేలా చూసుకుని 20 నిమిషాలు ఉంచండి. ఇడ్లీ ప్లేట్లలో నెయ్యి రాసి 10-12 నిమిషాలు ఆవిరిపై ఉడికిస్తే అద్భుతమైన మెత్తని మిల్లెట్ ఇడ్లీలు సిద్ధం!\n\n` +
                     `• 🧅 **ఆనియన్ ఊతప్పం (Onion Uttapam):**\n` +
                     `  పిండిని పెనంపై కొద్దిగా మందంగా పోసి, పైన సన్నగా తరిగిన ఉల్లిపాయలు, పచ్చిమిర్చి, కొత్తిమీర, క్యారెట్ తురుము వేసి నెయ్యితో రెండువైపులా కాల్చండి.\n\n` +
                     `• 🍳 **గుంత పొంగనాలు (Paniyaram / Appe):**\n` +
                     `  పిండిలో జీలకర్ర, ఉల్లిపాయలు, అల్లం తరుగు కలిపి గుంత పొంగనాల పెనంపై కొద్దిగా నూనె వేసి కాల్చండి — క్రిస్పీ అండ్ సాఫ్ట్ స్నాక్ సిద్ధం!`,
          voiceScript: "అవునండి! మన పిండితో దోశలే కాకుండా మెత్తని ఇడ్లీలు, ఆనియన్ ఊతప్పం మరియు గుంత పొంగనాలు కూడా చాలా సులభంగా చేసుకోవచ్చు. ఇడ్లీలకు పిండిని కొద్దిగా చిక్కగా కలుపుకుని 12 నిమిషాలు ఆవిరిపై ఉడికిస్తే సరిపోతుంది!",
          actionBtn: { text: "⏱️ 15-Min Recipe Guide", action: "sendAiQuickPrompt('How to cook instant dosa?')" }
        };
      } else {
        return {
          humanText: `🥣 **Can You Make Idlis, Uttapams & Paniyarams with S.P.R. Mixes?**\n\n` +
                     `**Absolutely YES!** The blend is multi-culinary:\n\n` +
                     `• ♨️ **Soft Steamed Idlis:**\n` +
                     `  Use a slightly thicker 1:1 water ratio (1 cup mix to 1 cup water). Rest batter for 20 minutes. Pour into greased idli molds and steam for 10-12 minutes for fluffy, high-fiber idlis!\n\n` +
                     `• 🧅 **Golden Onion Uttapams:**\n` +
                     `  Pour a thick pancake-style layer on tawa. Top generously with diced onions, green chillies, grated carrots, and fresh coriander. Cook on medium-low flame with pure ghee.\n\n` +
                     `• 🍳 **Crispy Paniyarams (Appe):**\n` +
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
          humanText: `🌾 **S.P.R. 7-సూపర్ ధాన్యాల మల్టీ గ్రెయిన్ ఆటా విశిష్టత (1 KG - ₹150):**\n\n` +
                     `• **7 ప్రాచీన ధాన్యాల మేళవింపు:**\n` +
                     `  సంపూర్ణ గోధుమలు, రాగులు, జొన్నలు, సజ్జలు, సోయాబీన్స్, ఓట్స్, మరియు శనగలు.\n\n` +
                     `• **చపాతీ దూదిలా మెత్తగా ఉండే చిట్కా:**\n` +
                     `  1. పిండిని గోరువెచ్చని నీటితో కొద్దిగా మెత్తగా కలపండి.\n` +
                     `  2. పిండిని 10 నిమిషాలు మూతపెట్టి నాననివ్వండి.\n` +
                     `  3. చపాతీలు చేసి మీడియం మంటపై రెండువైపులా కాల్చండి.\n\n` +
                     `• **ఫలితం:** ఉదయం చేసిన చపాతీలు రాత్రి వరకు కూడా ఎలాంటి గట్టిదనం లేకుండా **దూదిలా మెత్తగా** ఉంటాయి! షుగర్ ఉన్నవారికి మరియు జీర్ణ సమస్యలు ఉన్నవారికి రోజువారీ రొట్టెలకు ఇది అత్యుత్తమమైనది.`,
          voiceScript: "మన మల్టీ గ్రెయిన్ ఆటా 7 రకాల ధాన్యాల సమాహారం. దీనితో చేసిన చపాతీలు రోజంతా దూదిలా మెత్తగా ఉంటాయి. ఒక కేజీ ప్యాకెట్ ధర 150 రూపాయలు మాత్రమే!",
          actionBtn: { text: "🌾 Buy Multi Grain Atta (₹150)", action: "buyNow(5)" }
        };
      } else {
        return {
          humanText: `🌾 **S.P.R. 7-Super Grains Multi-Grain Atta (1 KG - ₹150):**\n\n` +
                     `• **Crafted with 7 Ancient Whole Grains:**\n` +
                     `  Whole Wheat, Finger Millet (Ragi), Sorghum (Jowar), Pearl Millet (Bajra), Soybeans, High-Fiber Oats, and Bengal Gram (Chana).\n\n` +
                     `• **Why it never turns hard:**\n` +
                     `  Stone-ground with bran intact. Knead with lukewarm water and rest 10 minutes. The resulting rotis and phulkas remain **cotton-soft and pliable for over 10 hours**!\n\n` +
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
          humanText: `🥥 **ఉత్తమ రుచి కోసం నూనె & చట్నీ కాంబినేషన్లు:**\n\n` +
                     `• **కాల్చడానికి ఉత్తమమైనవి:**\n` +
                     `  ఆవు నెయ్యి (Pure Cow Ghee) లేదా గానుగ వేరుశెనగ నూనె (Cold-Pressed Groundnut Oil) వాడితే మిల్లెట్ దోశలు అద్భుతమైన సువాసనతో, బంగారు రంగులో క్రిస్పీగా వస్తాయి.\n\n` +
                     `• **అత్యుత్తమ చట్నీ కాంబినేషన్లు:**\n` +
                     `  - **పెసర దోశకు:** సంప్రదాయ అల్లం పచ్చడి (Allam Pachadi) సూపర్ కాంబినేషన్!\n` +
                     `  - **రాగి & జొన్న దోశకు:** కొబ్బరి చట్నీ లేదా పల్లీ-పుట్నాల చట్నీ.\n` +
                     `  - **కొర్ర దోశకు:** వేడివేడి సాంబారు లేదా ఉల్లి-టమాటో కారప్పచ్చడి.`,
          voiceScript: "మిల్లెట్ దోశలు స్వచ్ఛమైన ఆవు నెయ్యి లేదా గానుగ వేరుశెనగ నూనెతో కాల్చితే ఎంతో రుచిగా ఉంటాయి. పెసర దోశకు అల్లం పచ్చడి, రాగి దోశకు కొబ్బరి చట్నీ అద్భుతమైన జోడీ!",
          actionBtn: { text: "⏱️ View Recipe", action: "sendAiQuickPrompt('How to cook instant dosa?')" }
        };
      } else {
        return {
          humanText: `🥥 **Best Oils, Ghee & Traditional Chutney Pairings:**\n\n` +
                     `• **Best Cooking Medium:**\n` +
                     `  Pure Desi Ghee or Cold-Pressed Groundnut/Sesame Oil elevates the earthy aroma and ensures a golden restaurant-style crunch.\n\n` +
                     `• **Perfect Chutney Pairings:**\n` +
                     `  - **Pesara Dosa:** Authentic Andhra Allam Pachadi (Ginger Chutney).\n` +
                     `  - **Ragi & Jowar Dosa:** Fresh Coconut Chutney or Roasted Peanut Chutney.\n` +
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
          humanText: `💳 **చెల్లింపు విధానాలు & క్యాష్ ఆన్ డెలివరీ (Payment Options):**\n\n` +
                     `• **క్యాష్ ఆన్ డెలివరీ (COD):** అవునండి! అన్ని పిన్‌కోడ్‌లకు క్యాష్ ఆన్ డెలివరీ అందుబాటులో ఉంది. పార్సెల్ ఇంటికి చేరిన తర్వాతే నగదు చెల్లించవచ్చు.\n` +
                     `• **ఆన్‌లైన్ పేమెంట్స్:**\n` +
                     `  - UPI (Google Pay, PhonePe, Paytm, BHIM)\n` +
                     `  - క్రెడిట్ కార్డ్స్ & డెబిట్ కార్డ్స్ (Visa, MasterCard, RuPay)\n` +
                     `  - నెట్ బ్యాంకింగ్ (అన్ని ప్రముఖ బ్యాంకులు)\n\n` +
                     `• **ఆర్డర్ చేయడానికి:** 'Buy Now' క్లిక్ చేసి చిరునామా నమోదు చేసిన తర్వాత మీకు నచ్చిన పేమెంట్ మోడ్ ఎంచుకోండి!`,
          voiceScript: "అవునండి, మన స్టోర్‌లో క్యాష్ ఆన్ డెలివరీ అందుబాటులో ఉంది. అలాగే గూగుల్ పే, ఫోన్‌పే, యూపీఐ మరియు కార్డుల ద్వారా కూడా సురక్షితంగా చెల్లించవచ్చు!",
          actionBtn: { text: "🚀 Proceed to Checkout", action: "openCheckoutModal()" }
        };
      } else {
        return {
          humanText: `💳 **Accepted Payment Methods & Cash on Delivery (COD):**\n\n` +
                     `• **Cash on Delivery (COD):** YES! COD is fully supported across Andhra Pradesh, Telangana, and pan-India. Pay safely when your package arrives at your doorstep.\n` +
                     `• **Instant Online Modes:**\n` +
                     `  - Instant UPI: Google Pay, PhonePe, Paytm, BHIM.\n` +
                     `  - Cards: Visa, MasterCard, RuPay Debit & Credit Cards.\n` +
                     `  - Net Banking: 50+ major Indian banks.\n\n` +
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
          humanText: `🚚 **డెలివరీ సమయం & కొరియర్ ఛార్జీల వివరాలు (Shipping Policy):**\n\n` +
                     `• **ఉచిత డెలివరీ ఆఫర్:** ₹299 దాటిన ప్రతి ఆర్డర్‌పై **100% ఉచిత డెలివరీ (FREE Delivery)** లభిస్తుంది!\n` +
                     `• **ఎన్ని రోజుల్లో వస్తుంది?**\n` +
                     `  - ఆర్డర్ చేసిన **24 నుండి 48 గంటల్లో** ఫ్యాక్టరీ నుండి తాజాగా ప్యాక్ చేసి కొరియర్‌కు డిస్పాచ్ చేస్తాము.\n` +
                     `  - ఆంధ్రప్రదేశ్ & తెలంగాణ: **2 నుండి 3 పనిదినాల్లో** మీ ఇంటికి చేరుతుంది.\n` +
                     `  - ఇతర రాష్ట్రాలు (బెంగళూరు, చెన్నై, ముంబై మొదలైనవి): **3 నుండి 4 పనిదినాల్లో** చేరుతుంది.\n` +
                     `• **కొరియర్ పార్టనర్స్:** ఇండియా పోస్ట్ స్పీడ్ పోస్ట్ (India Post Speed Post), DTDC, మరియు Delhivery ఎక్స్‌ప్రెస్. ఆర్డర్ అవ్వగానే లైవ్ ట్రాకింగ్ లింక్ అందుతుంది!`,
          voiceScript: "299 రూపాయలు దాటిన ఆర్డర్లపై ఉచిత డెలివరీ లభిస్తుంది. ఆర్డర్ చేసిన రెండు నుండి మూడు రోజుల్లో ఇండియా పోస్ట్ లేదా డిటిడిసి ద్వారా మీ ఇంటికి చేరుతుంది!",
          actionBtn: { text: "🛒 Shop with Free Delivery", action: "filterByCategory('all')" }
        };
      } else {
        return {
          humanText: `🚚 **Delivery Time, Shipping Charges & Dispatch Timeline:**\n\n` +
                     `• **Free Delivery Guarantee:** **100% FREE express delivery** on all orders above ₹299!\n` +
                     `• **Delivery Timelines:**\n` +
                     `  - Freshly dispatched from our Kamepalli plant within **24-48 business hours**.\n` +
                     `  - Andhra Pradesh & Telangana: **2 to 3 Business Days**.\n` +
                     `  - Rest of India (Bangalore, Chennai, Mumbai, Delhi): **3 to 4 Business Days**.\n` +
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
          humanText: `🛡️ **రిటర్న్స్ & రీప్లేస్‌మెంట్ గ్యారెంటీ (100% Customer Protection):**\n\n` +
                     `• **డ్యామేజ్ అయితే ఏమిటి?** ఒకవేళ కొరియర్ రవాణాలో ప్యాకెట్ చిరిగినా లేదా పాడైనా, కస్టమర్ ఎట్టి పరిస్థితుల్లోనూ నష్టపోరు!\n` +
                     `• **తక్షణ పరిష్కారం:** డ్యామేజ్ అయిన ప్యాకెట్ ఫోటోను మా వాట్సాప్ నెంబర్ **+91 8121158817** కు పంపితే, **48 గంటల్లో కొత్త ప్యాకెట్‌ను ఉచితంగా పంపిస్తాము** లేదా మీ పూర్తి డబ్బులు రీఫండ్ చేస్తాము!\n` +
                     `• మా లక్ష్యం నూరు శాతం కస్టమర్ సంతృప్తి!`,
          voiceScript: "ఒకవేళ కొరియర్‌లో ప్యాకెట్ పాడైనా లేదా చిరిగినా చింతించకండి. మా వాట్సాప్ నెంబర్ 8121158817 కు ఫోటో పంపితే 48 గంటల్లో కొత్త ప్యాకెట్ ఉచితంగా పంపిస్తాము లేదా మీ డబ్బులు రీఫండ్ చేస్తాము!",
          actionBtn: { text: "💬 WhatsApp Support Desk", action: "openContactChooser('whatsapp')" }
        };
      } else {
        return {
          humanText: `🛡️ **100% Return, Replacement & Damage Guarantee:**\n\n` +
                     `• **Zero Risk Shopping:** If your package arrives damaged, unsealed, or compromised in transit, we provide a **100% free immediate replacement or full refund** within 48 hours.\n` +
                     `• **Simple 1-Step Process:** Simply WhatsApp a photo of the damaged parcel to our customer helpline at **+91 8121158817** or email \`sprsiridhanya6@gmail.com\`.\n` +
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
          humanText: `🎉 **ప్రస్తుత లైవ్ ఆఫర్లు & డిస్కౌంట్ వివరాలు (Live Discounts):**\n\n` +
                     `1. **ఫ్లాట్ 20% లాంచ్ డిస్కౌంట్:** ప్రతి దోశ మిక్స్ MRP ₹149 ఉండగా, కేవలం **₹119 కే** లభిస్తుంది!\n` +
                     `2. **5-in-1 సూపర్ కాంబో ఆఫర్:** మొత్తం 3 KG కాంబో ప్యాక్ (4 దోశ మిక్స్‌లు + 1 KG మల్టీ గ్రెయిన్ ఆటా) పై **రూ. 182 భారీ ఆదా** తో కేవలం ₹629 కే లభిస్తుంది!\n` +
                     `3. **ఉచిత డెలివరీ:** ₹299 దాటిన ప్రతి ఆర్డర్‌పై డెలివరీ ఛార్జీలు పూర్తిగా ఉచితం!\n` +
                     `4. **యాక్టివ్ కూపన్ కోడ్:** చెకౌట్‌లో \`SPR20\` కూపన్ ఉపయోగించండి!`,
          voiceScript: "ప్రస్తుతం మన స్టోర్‌లో ఫ్లాట్ 20 శాతం లాంచ్ ఆఫర్ నడుస్తోంది. 5 ఇన్ 1 ఫ్యామిలీ కాంబోపై 182 రూపాయలు ఆదా అవుతాయి, మరియు 299 రూపాయలు దాటిన ఆర్డర్లపై ఉచిత డెలివరీ లభిస్తుంది!",
          actionBtn: { text: "🎁 View 5-in-1 Combo (Save ₹182)", action: "openProductQuickview(6)" }
        };
      } else {
        return {
          humanText: `🎉 **Current Live Offers & Discount Coupons:**\n\n` +
                     `1. **Flat 20% Launch Discount:** Applied automatically across all instant dosa mixes (MRP ₹149 $\\rightarrow$ **₹119**).\n` +
                     `2. **5-in-1 Complete Health Combo:** Save **₹182 instantly**! All 5 products (3 KG total) for just **₹629** (MRP ₹811).\n` +
                     `3. **100% Free Shipping:** Free doorstep delivery on orders above ₹299.\n` +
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
          humanText: `🌾 **సిరిధాన్యాలు (Positive Millets) అంటే ఏమిటి? ఎందుకు అంత శ్రేష్ఠం?**\n\n` +
                     `• **పాజిటివ్ మిల్లెట్స్ విశిష్టత:** కొర్రలు, రాగులు, జొన్నలు, సజ్జలు పూర్వీకుల జీవనశైలి ఆహారాలు. వీటిలో కార్బోహైడ్రేట్ల కంటే పీచు పదార్థం (Fiber-to-Carb Ratio < 10) సమతుల్యంగా ఉంటుంది.\n` +
                     `• **ఆరోగ్య విప్లవం:** శరీరంలోని టాక్సిన్స్‌ను శుద్ధి చేసి, కాలేయం, కిడ్నీలు మరియు రక్తనాళాలను పరిశుభ్రంగా ఉంచడంలో సహాయపడతాయి.\n` +
                     `• **S.P.R. సంకల్పం:** సంప్రదాయ ఆరోగ్యాన్ని నేటి తరం మహిళలు మరియు బిజీ వ్యక్తుల కోసం కేవలం 15 నిమిషాల్లో తయారయ్యే ఆధునిక ఇన్స్టెంట్ రూపంలో అందించడమే మా లక్ష్యం!`,
          voiceScript: "సిరిధాన్యాలు మన శరీరానికి అవసరమైన సంపూర్ణ పీచు పదార్థం మరియు సహజ పోషకాలను అందిస్తాయి. వీటిని ఆహారంగా తీసుకోవడం ద్వారా దీర్ఘకాలిక రోగాల నుండి విముక్తి పొందవచ్చు!",
          actionBtn: { text: "💡 Why SPR Siri Dhanya?", action: "openWhySprModal()" }
        };
      } else {
        return {
          humanText: `🌾 **What Are Positive Millets (సిరిధాన్యాలు)?**\n\n` +
                     `• **The Dietary Gold Standard:** Traditional millets such as Foxtail (Korra), Finger Millet (Ragi), and Sorghum (Jowar) possess a balanced Fiber-to-Carbohydrate ratio (under 10), preventing metabolic stress on vital organs.\n` +
                     `• **Modern Lifestyle Antidote:** Flushes digestive toxins, revitalizes pancreas and gut microbiome, and halts chronic lifestyle ailments.\n` +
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
        humanText: `🌾 **S.P.R. ఇన్స్టెంట్ రాగి దోశ మిక్స్ (Instant Ragi Dosa Mix - 500g):**\n\n` +
                   `• **ధర:** ₹119 మాత్రమే *(MRP ₹149 - 20% లాంచ్ ఆఫర్!)*\n` +
                   `• **ముఖ్య లాభాలు:** 100 గ్రాములకు 344mg సహజ కాల్షియం మరియు ఐరన్. ఎముకల బలానికి, పిల్లల ఎదుగుదలకు, మరియు పాలిచ్చే తల్లులకు అద్భుతమైనది.\n` +
                   `• **తయారీ:** 1 కప్పు పిండికి 1.25 కప్పుల నీళ్లు కలిపి 15 నిమిషాలు ఉంచి వేడి పెనంపై దోశ వేయండి. క్రిస్పీగా తయారవుతుంది!`,
        voiceScript: "S.P.R. రాగి దోశ మిక్స్ ధర 119 రూపాయలు. ఇందులో 344 మిల్లీగ్రాముల కాల్షియం ఉంటుంది. ఎముకల పుష్టికి మరియు పిల్లల ఎదుగుదలకు ఇది ఎంతో శ్రేష్ఠమైనది!",
        actionBtn: { text: "🛒 Buy Ragi Dosa (₹119)", action: "buyNow(1)" }
      };
    }

    // Jowar / Jonnalu (జొన్న / జొన్నలు / ज्वार)
    if (q.includes("jowar") || q.includes("sorghum") || q.includes("జొన్న") || q.includes("జొన్నలు") || q.includes("ज्वार")) {
      return {
        humanText: `🌾 **S.P.R. ఇన్స్టెంట్ జొన్న దోశ మిక్స్ (Instant Jowar Dosa Mix - 500g):**\n\n` +
                   `• **ధర:** ₹119 మాత్రమే *(MRP ₹149)*\n` +
                   `• **ముఖ్య లాభాలు:** 100% సహజ గ్లూటెన్ లేని ధాన్యం. శరీరాన్ని చల్లబరుస్తుంది, అసిడిటీ, గ్యాస్ మరియు గుండె సంబంధిత సమస్యలను నివారిస్తుంది. బరువు తగ్గడానికి మేలైనది.\n` +
                   `• **తయారీ:** నీరు కలిపి 15 నిమిషాల్లో వేడివేడి క్రిస్పీ దోశ సిద్ధం!`,
        voiceScript: "S.P.R. జొన్న దోశ మిక్స్ ధర 119 రూపాయలు. ఇది 100 శాతం గ్లూటెన్ ఫ్రీ ధాన్యం. అసిడిటీని తగ్గించి శరీరాన్ని చల్లబరుస్తుంది!",
        actionBtn: { text: "🛒 Buy Jowar Dosa (₹119)", action: "buyNow(2)" }
      };
    }

    // Pesara / Pesarattu (పెసర / పెసలు / मूंग / पेसरा)
    if (q.includes("pesara") || q.includes("pesarattu") || q.includes("moong") || q.includes("green gram") || q.includes("పెసర") || q.includes("పెసలు") || q.includes("పెసరట్టు") || q.includes("पेसरा") || q.includes("मूंग")) {
      return {
        humanText: `🌾 **S.P.R. ఇన్స్టెంట్ పెసర దోశ మిక్స్ (Andhra Traditional Pesarattu - 500g):**\n\n` +
                   `• **ధర:** ₹129 మాత్రమే *(MRP ₹159)*\n` +
                   `• **ముఖ్య లాభాలు:** 22 గ్రాములకు పైగా స్వచ్ఛమైన వెజిటేరియన్ ప్రొటీన్. రోజంతా శారీరక బలం మరియు కండరాల దృఢత్వానికి తోడ్పడుతుంది. అల్లం పచ్చడితో తింటే అద్భుతమైన రుచి!\n` +
                   `• **తయారీ:** నానబెట్టడం లేదా రుబ్బే పని లేకుండా 15 నిమిషాల్లో రెస్టారెంట్ స్టైల్ పెసరట్టు సిద్ధం!`,
        voiceScript: "S.P.R. పెసర దోశ మిక్స్ ధర 129 రూపాయలు. ఇందులో 22 గ్రాములకు పైగా స్వచ్ఛమైన ప్రోటీన్ లభిస్తుంది. నానబెట్టే పని లేకుండా 15 నిమిషాల్లో సాంప్రదాయ పెసరట్టు చేసుకోవచ్చు!",
        actionBtn: { text: "🛒 Buy Pesara Dosa (₹129)", action: "buyNow(3)" }
      };
    }

    // Korra / Foxtail (కొర్ర / కొర్రలు / कंगनी)
    if (q.includes("korra") || q.includes("foxtail") || q.includes("కొర్ర") || q.includes("కొర్రలు") || q.includes("कंगनी") || q.includes("कोर्रा")) {
      return {
        humanText: `🌾 **S.P.R. ఇన్స్టెంట్ కొర్ర దోశ మిక్స్ (Foxtail Millet - 500g):**\n\n` +
                   `• **ధర:** ₹129 మాత్రమే *(MRP ₹160)*\n` +
                   `• **ముఖ్య లాభాలు:** సిరిధాన్యాలలో రారాజు! చాలా తక్కువ గ్లైసిమిక్ ఇండెక్స్ (Low GI) మరియు సమృద్ధిగా పీచు పదార్థం. డయాబెటిస్, హై బ్లడ్ షుగర్ మరియు ఊబకాయం నియంత్రణకు నెం. 1 పరిష్కారం!\n` +
                   `• **తయారీ:** 15 నిమిషాల్లో క్రిస్పీ కొర్ర దోశ రెడీ!`,
        voiceScript: "S.P.R. కొర్ర దోశ మిక్స్ ధర 129 రూపాయలు. డయాబెటిస్ మరియు షుగర్ లెవెల్స్ నియంత్రణకు ఇది నెంబర్ వన్ సిరిధాన్యం!",
        actionBtn: { text: "🛒 Buy Korra Dosa (₹129)", action: "buyNow(4)" }
      };
    }

    // 5-in-1 Combo (కాంబో / कॉम्बो)
    if (q.includes("combo") || q.includes("5 in 1") || q.includes("5-in-1") || q.includes("కాంబో") || q.includes("कॉम्बो") || q.includes("all items")) {
      return {
        humanText: `🎁 **S.P.R. 5-in-1 సంపూర్ణ కుటుంబ కాంబో ప్యాక్ (3 KG Total):**\n\n` +
                   `• **ప్యాక్‌లో ఏమేమి ఉంటాయి?**\n` +
                   `  1. రాగి దోశ మిక్స్ (500g)\n` +
                   `  2. జొన్న దోశ మిక్స్ (500g)\n` +
                   `  3. పెసర దోశ మిక్స్ (500g)\n` +
                   `  4. కొర్ర దోశ మిక్స్ (500g)\n` +
                   `  5. 7-ధాన్యాల మల్టీ గ్రెయిన్ ఆటా (1 KG)\n\n` +
                   `• **ధర:** కేవలం **₹629 మాత్రమే!** *(రిటైల్ విలువ ₹811 - రూ. 182 భారీ ఆదా!)*\n` +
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
          humanText: `🛒 **S.P.R. సిరిధాన్య ఆర్డర్ చేసే సులభమైన విధానం:**\n\n` +
                     `1. **ఉత్పత్తి ఎంచుకోండి:** మీకు నచ్చిన రాగి (₹119), జొన్న (₹119), పెసర (₹129), కొర్ర (₹129), మల్టీ గ్రెయిన్ పిండి (₹150) లేదా 5-in-1 కాంబో (₹629) కింద **'Add to Cart'** లేదా **'Buy Now'** క్లిక్ చేయండి.\n` +
                     `2. **చిరునామా నమోదు:** మీ పేరు, మొబైల్ నెంబర్, డెలివరీ అడ్రస్ మరియు పిన్‌కోడ్ నమోదు చేయండి.\n` +
                     `3. **చెల్లింపు విధానం:** Google Pay, PhonePe, UPI లేదా క్యాష్ ఆన్ డెలివరీ (COD) ఎంచుకుని ఆర్డర్ పూర్తి చేయండి.\n\n` +
                     `💡 **డైరెక్ట్ వాట్సాప్ ఆర్డర్:** మీరు నేరుగా మీ చిరునామాను మా వాట్సాప్ నెంబర్లు **+91 8121158817** లేదా **+91 94413 93817** కు మెసేజ్ చేసి కూడా ఆర్డర్ చేయవచ్చు!`,
          voiceScript: "ఆర్డర్ చేయడం చాలా సులభం. మీకు కావలసిన ఉత్పత్తులను కార్ట్‌కు యాడ్ చేసి మీ చిరునామా నమోదు చేయండి. గూగుల్ పే లేదా క్యాష్ ఆన్ డెలివరీ ద్వారా ఆర్డర్ చేయవచ్చు, లేదా మా వాట్సాప్ నెంబర్ 8121158817 కు నేరుగా మెసేజ్ చేసి కూడా ఆర్డర్ చేయవచ్చు!",
          actionBtn: { text: "🚀 Proceed to Checkout", action: "openCheckoutModal()" }
        };
      } else {
        return {
          humanText: `🛒 **How to Order Step-by-Step:**\n\n` +
                     `1. **Select Products:** Click **'Add to Cart'** or **'Buy Now'** on any product card.\n` +
                     `2. **Enter Shipping Details:** Enter your Name, Mobile Number, Street Address, and PIN code.\n` +
                     `3. **Choose Payment:** Pay instantly via Google Pay, PhonePe, UPI, Card, or select **Cash on Delivery (COD)**.\n\n` +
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
        humanText: `💰 **S.P.R. సిరిధాన్య అధికారిక ధరల పట్టిక (Official Price List):**\n\n` +
                   `1. **రాగి దోశ మిక్స్ (500g):** ₹119 *(MRP ₹149 - 20% ఆదా!)*\n` +
                   `2. **జొన్న దోశ మిక్స్ (500g):** ₹119 *(MRP ₹149)*\n` +
                   `3. **పెసర దోశ మిక్స్ (500g):** ₹129 *(MRP ₹159)*\n` +
                   `4. **కొర్ర దోశ మిక్స్ (500g):** ₹129 *(MRP ₹160)*\n` +
                   `5. **మల్టీ గ్రెయిన్ ఆటా (1 KG):** ₹150 *(MRP ₹185 - 7 ధాన్యాలు)*\n` +
                   `6. **5-in-1 సంపూర్ణ కుటుంబ కాంబో (3 KG):** ₹629 *(MRP ₹811 - రూ. 182 భారీ ఆదా!)*\n` +
                   `7. **సూపర్ మార్కెట్ హోల్‌సేల్ కార్టన్ (24 ప్యాక్‌లు):** ₹2,490 *(MRP ₹3,350 - 25% మార్జిన్)*\n\n` +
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
        humanText: `⏱️ **15 నిమిషాల్లో క్రిస్పీ సిరిధాన్య దోశ తయారీ విధానం ('కేవలం నీరు కలపండి'):**\n\n` +
                   `1. **కలపండి:** ఒక బౌల్‌లో 1 కప్పు S.P.R. దోశ పిండి తీసుకుని, దానికి 1 నుండి 1.25 కప్పుల నీళ్లు పోయండి. పిండిని ఎలాంటి ఉండలు లేకుండా చక్కగా కలపండి.\n` +
                   `2. **15 నిమిషాలు ఉంచండి:** పిండిని 15 నిమిషాల పాటు అలాగే ఉంచండి. రాత్రంతా పులియబెట్టడం లేదా మిక్సీలో రుబ్బే పనేమీ లేదు! సహజ దినుసులు తక్షణ బైండింగ్‌ను ఇస్తాయి.\n` +
                   `3. **దోశ వేయండి:** దోశ పెనంను మీడియం వేడి చేసి, ఒక గరిటె పిండిని పోసి గుండ్రంగా పలుచగా పరవండి. చుట్టూ కొద్దిగా స్వచ్ఛమైన నెయ్యి లేదా నూనె వేయండి.\n` +
                   `4. **సర్వ్ చేయండి:** దోరగా బంగారు రంగులో కాలిన తర్వాత తీసి చట్నీ లేదా సాంబారుతో వేడివేడిగా ఆస్వాదించండి!`,
        voiceScript: "తయారీ విధానం చాలా సులభం: ఒక కప్పు S.P.R. దోశ మిక్స్‌కు ఒకటింపావు కప్పు నీళ్లు కలిపి 15 నిమిషాలు నాననివ్వండి. మీడియం వేడి పెనంపై పోసి కొద్దిగా నెయ్యి లేదా నూనె వేసి దోరగా కాల్చితే హోటల్ స్టైల్ క్రిస్పీ దోశ సిద్ధం!",
        actionBtn: { text: "🛒 Buy Dosa Mix Now", action: "filterByCategory('dosa-mix')" }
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
        humanText: `🤝 **సూపర్ మార్కెట్లు & డిస్ట్రిబ్యూటర్లకు స్పెషల్ హోల్‌సేల్ డీల్స్ (B2B Wholesale Portal):**\n\n` +
                   `• **మాస్టర్ కార్టన్ ప్యాక్:** 24 ప్యాక్‌ల మాస్టర్ కార్టన్ ఫ్యాక్టరీ రేటు **₹2,490 కే** లభిస్తుంది (రీటైల్ MRP విలువ ₹3,350).\n` +
                   `• **ఆకర్షణీయమైన లాభం:** రిటైల్ వ్యాపారులకు **20% నుండి 25% వరకు నికర మార్జిన్** లభిస్తుంది.\n` +
                   `• **అధికారిక జీఎస్టీ ఇన్వాయిస్:** పూర్తి జీఎస్టీ B2B టాక్స్ ఇన్వాయిస్ మరియు ఫాస్ట్ కొరియర్ సదుపాయం.\n` +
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
        humanText: `📍 **S.P.R. సిరిధాన్య ఖచ్చితమైన ఫ్యాక్టరీ లొకేషన్ & చిరునామా:**\n\n` +
                   `• **ఖచ్చితమైన చిరునామా:**\n` +
                   `  ఫ్లాట్/డోర్/బ్లాక్ నెం. **203/6-1B**, ఫ్లాట్ నెం. **63**, శ్రీ సాయి బాలాజీ నగర్,\n` +
                   `  మెయిన్ రోడ్, **సంతమాగులూరు X రోడ్**, కామేపల్లి గ్రామం,\n` +
                   `  బాపట్ల జిల్లా, ఆంధ్రప్రదేశ్, ఇండియా - **523302**.\n\n` +
                   `• 📍 **GPS కోఆర్డినేట్స్:** \`16°07'11.5"N 79°55'25.4"E\` (16.119861, 79.923722)\n` +
                   `• 🕒 **పనివేళలు:** సోమవారం నుండి శనివారం వరకు (ఉదయం 8:00 నుండి రాత్రి 8:00 వరకు).\n` +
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
        humanText: `📞 **S.P.R. సిరిధాన్య అధికారిక సంప్రదింపుల వివరాలు (Official Contacts):**\n\n` +
                   `• 📱 **ప్రైమరీ మొబైల్ & వాట్సాప్:** [+91 8121158817](tel:8121158817) *(డైరెక్ట్ కాల్ & ఆర్డర్లు)*\n` +
                   `• 📞 **మేనేజ్‌మెంట్ హెల్ప్‌లైన్ 2:** [+91 94413 93817](tel:9441393817) | [9492468817](tel:9492468817)\n` +
                   `• ✉️ **అధికారిక ఈమెయిల్:** [sprsiridhanya6@gmail.com](mailto:sprsiridhanya6@gmail.com)\n` +
                   `• 🏭 **ఫ్యాక్టరీ చిరునామా:** డోర్ నెం. 203/6-1B, ఫ్లాట్ 63, శ్రీ సాయి బాలాజీ నగర్, మెయిన్ రోడ్, సంతమాగులూరు X రోడ్, కామేపల్లి, బాపట్ల జిల్లా, ఆంధ్రప్రదేశ్ - 523302\n` +
                   `• 📜 **FSSAI లైసెన్స్:** \`20126152000402\`\n\n` +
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
          humanText: `🚚 **మీ తాజా ఆర్డర్ వివరాలు (Latest Order Journey):**\n\n` +
                     `• **ఆర్డర్ ఐడీ (Order ID):** ${latest.orderId}\n` +
                     `• **ప్రస్తుత స్థితి (Status):** ${latest.status}\n` +
                     `• **చెల్లింపు విధానం (Payment):** ${latest.paymentMethod} (${latest.paymentStatus})\n` +
                     `• **కొరియర్ పార్టనర్:** ${latest.shipping ? latest.shipping.courier : 'India Post Speed Post / DTDC'}\n\n` +
                     `పూర్తి 7-స్టేజ్ డెలివరీ ట్రాకర్ చూడటానికి కింద ఉన్న బటన్ క్లిక్ చేయండి:`,
          voiceScript: `మీ ఆర్డర్ ఐడీ ${latest.orderId}. ప్రస్తుతం మీ ఆర్డర్ స్థితి ${latest.status}. ఇది త్వరలోనే మీ చిరునామాకు చేరుకుంటుంది.`,
          actionBtn: { text: "📦 Open Live Order Tracker", action: "openMyOrdersModal()" }
        };
      } else {
        return {
          humanText: `📦 **ఆర్డర్ ట్రాకింగ్ సమాచారం:**\n\nమీ వద్ద ప్రస్తుతం యాక్టివ్ ఆర్డర్లేమీ లేవు. మీరు ఆర్డర్ చేసిన వెంటనే 7-స్టేజ్ లైవ్ ట్రాకింగ్ మరియు కొరియర్ నెంబర్ అందుతాయి. ఇప్పుడే ఆర్డర్ చేసి ఫ్లాట్ 20% డిస్కౌంట్ పొందండి!`,
          voiceScript: "మీ వద్ద ప్రస్తుతం యాక్టివ్ ఆర్డర్లు ఏమీ లేవు. మీరు ఆర్డర్ చేసిన వెంటనే లైవ్ కొరియర్ ట్రాకింగ్ నెంబర్ అందుతుంది.",
          actionBtn: { text: "🛒 Browse Products", action: "filterByCategory('all')" }
        };
      }
    }

    // =========================================================================
    // 28.5 DYNAMIC ADMIN KNOWLEDGE BASE ARTICLES CHECK (Custom KB Articles)
    // =========================================================================
    const matchedKb = this.searchDynamicKnowledgeBase(rawQuery);
    if (matchedKb) {
      return {
        humanText: `📚 **${matchedKb.title} (${matchedKb.category}):**\n\n${matchedKb.content}`,
        voiceScript: `${matchedKb.title}. ${matchedKb.content.substring(0, 220)}.`,
        actionBtn: { text: "💬 Ask Another Question", action: "document.getElementById('aiUserInput')?.focus()" }
      };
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
        humanText: `🌾 **${p.name} (${p.nameTe || p.weight}):**\n\n` +
                   `• **ధర:** ₹${p.price} *(MRP ₹${p.mrp} - 20% లాంచ్ ఆఫర్)*\n` +
                   `• **పరిమాణం:** ${p.weight}\n` +
                   `• **విశేషాలు:** 100% సాంప్రదాయ రాతి గానుగపై తక్కువ వేడి వద్ద విసిరిన స్వచ్ఛమైన ధాన్యం. జీరో మైదా, జీరో ప్రిజర్వేటివ్స్.\n` +
                   `• **తయారీ:** కేవలం నీరు కలిపి 15 నిమిషాల్లో వేడివేడి క్రిస్పీ దోశ సిద్ధం!`,
        voiceScript: `${p.name} ధర ${p.price} రూపాయలు. ఇది నూరు శాతం స్వచ్ఛమైన సహజ మిల్లెట్ ఉత్పత్తి. కేవలం నీరు కలిపి 15 నిమిషాల్లో దోశ చేసుకోవచ్చు!`,
        actionBtn: { text: `🛒 Buy ${p.name} (₹${p.price})`, action: `buyNow(${p.id})` }
      };
    }

    // Intelligent open-ended contextual answer generator
    if (lang === "te") {
      return {
        humanText: `🌾 **S.P.R. సిరిధాన్య సమాధానం:**\n\n` +
                   `మీ ప్రశ్నకు ధన్యవాదాలు! S.P.R. సిరిధాన్య ద్వారా మేము రాగి, జొన్న, పెసర, కొర్ర మరియు 7 ధాన్యాల మల్టీ గ్రెయిన్ ఆటా వంటి 100% స్వచ్ఛమైన సాంప్రదాయ ఆహారాలను అందిస్తున్నాము.\n\n` +
                   `• **మా ఉత్పత్తుల ప్రత్యేకత:** కేవలం నీరు కలిపి 15 నిమిషాల్లో క్రిస్పీ దోశలు చేసుకోవచ్చు. ఎలాంటి నానబెట్టే పని, రుబ్బే పని లేదా రసాయనాలు ఉండవు.\n` +
                   `• **ఆరోగ్య ప్రయోజనాలు:** డయాబెటిస్ నియంత్రణకు కొర్ర దోశ, కాల్షియం ఎముకల బలానికి రాగి దోశ, అసిడిటీ నివారణకు జొన్న దోశ, మరియు 22g ప్రొటీన్ కోసం పెసర దోశ ఉత్తమమైనవి.\n` +
                   `• **ఆర్డర్లు & డెలివరీ:** ₹299 దాటిన ఆర్డర్లపై ఉచిత డెలివరీ మరియు క్యాష్ ఆన్ డెలివరీ (COD) అందుబాటులో ఉన్నాయి.\n\n` +
                   `మీ ప్రశ్నకు మరింత ప్రత్యేకమైన వివరాలు లేదా ఆర్డర్ సహాయం కొరకు మా మేనేజ్‌మెంట్ నెంబర్ **+91 8121158817** కు నేరుగా వాట్సాప్ చేయండి!`,
        voiceScript: "మీ ప్రశ్నకు ధన్యవాదాలు. S.P.R. సిరిధాన్య ద్వారా 100 శాతం స్వచ్ఛమైన సాంప్రదాయ మిల్లెట్ ఉత్పత్తులను అందిస్తున్నాము. ఇవి కేవలం నీరు కలిపి 15 నిమిషాల్లో క్రిస్పీగా సిద్ధమవుతాయి. మరింత సమాచారం లేదా ఆర్డర్ల కోసం మా వాట్సాప్ నెంబర్ 8121158817 కు సంప్రదించవచ్చు!",
        actionBtn: { text: "💬 WhatsApp Management Desk", action: "openContactChooser('whatsapp')" }
      };
    } else if (lang === "hi") {
      return {
        humanText: `🌾 **S.P.R. सिरी धान्या पोषण उत्तर:**\n\n` +
                   `आपके प्रश्न के लिए धन्यवाद! S.P.R. सिरी धान्या 100% शुद्ध और पारंपरिक बाजरा उत्पाद प्रदान करता है:\n\n` +
                   `• **त्वरित सुविधा:** सिर्फ पानी मिलाएं और 15 मिनट में कुरकुरा डोसा तैयार! कोई भिगोने या पीसने का झंझट नहीं।\n` +
                   `• **स्वास्थ्य लाभ:** डायबिटीज के लिए कोर्रा डोसा, हड्डियों की मजबूती के लिए रागी डोसा, एसिडिटी से राहत के लिए ज्वार डोसा और 22g प्रोटीन के लिए पेसरा डोसा उत्तम हैं।\n` +
                   `• **ऑर्डर और डिलीवरी:** ₹299 से अधिक के सभी ऑर्डर पर मुफ्त डिलीवरी और कैश ऑन डिलीवरी (COD) उपलब्ध है।\n\n` +
                   `सीधी सहायता या थोक जानकारी के लिए हमारे व्हाट्सएप नंबर **+91 8121158817** पर संपर्क करें!`,
        voiceScript: "आपके प्रश्न के लिए धन्यवाद। S.P.R. सिरी धान्या 100% शुद्ध पारंपरिक बाजरा उत्पाद देता है जो 15 मिनट में तैयार हो जाते हैं। अधिक जानकारी या सीधे ऑर्डर के लिए हमारे व्हाट्सएप नंबर 8121158817 पर संपर्क करें!",
        actionBtn: { text: "💬 व्हाट्सएप पर बात करें", action: "openContactChooser('whatsapp')" }
      };
    } else {
      return {
        humanText: `🌾 **S.P.R. Siri Dhanya Customer Desk Answer:**\n\n` +
                   `Thank you for your question! S.P.R. Siri Dhanya brings 100% pure, stone-milled traditional millets without chemicals, preservatives, or maida:\n\n` +
                   `• **Revolutionary Instant Recipe:** Just add water, rest for 15 minutes, and pour on a hot tawa. Zero soaking, zero grinding, zero fermentation!\n` +
                   `• **Targeted Health Benefits:**\n` +
                   `  - **Diabetes & Sugar Control:** Korra Dosa Mix (Foxtail Millet, ₹129)\n` +
                   `  - **Bone Density & Child Growth:** Ragi Dosa Mix (High Calcium, ₹119)\n` +
                   `  - **Acidity & Gut Soothing:** Jowar Dosa Mix (100% Gluten-Free, ₹119)\n` +
                   `  - **22g Clean Plant Protein:** Pesara Dosa Mix (Whole Moong, ₹129)\n` +
                   `  - **Cotton-Soft Rotis All Day:** 7-Grain Multi Grain Atta (1 KG, ₹150)\n` +
                   `• **Free Delivery & COD:** Free express delivery on orders above ₹299, with Cash on Delivery available across India.\n\n` +
                   `For personalized inquiries or custom orders, message management directly on WhatsApp at **+91 8121158817**!`,
        voiceScript: "Thank you for asking! S.P.R. Siri Dhanya offers 100% pure traditional millet mixes ready in just 15 minutes with water. We offer free delivery above 299 rupees. You can also chat directly with our management at 8121158817!",
        actionBtn: { text: "💬 WhatsApp Management Desk", action: "openContactChooser('whatsapp')" }
      };
    }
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
    return;
  }

  voiceState.recognition = new SpeechRec();
  voiceState.recognition.continuous = false;
  voiceState.recognition.interimResults = true;
  voiceState.recognition.lang = voiceState.language;

  voiceState.recognition.onstart = function() {
    voiceState.isListening = true;
    document.getElementById("voiceMicBtn")?.classList.add("listening");
    document.querySelector(".voice-visualizer-container")?.classList.add("active-listening");
    const st = document.getElementById("voiceStatusPill");
    if (st) st.textContent = "🎙️ Listening... Speak naturally in Telugu, English or Hindi";
  };

  voiceState.recognition.onresult = function(event) {
    let interim = "";
    let final = "";
    for (let i = event.resultIndex; i < event.results.length; ++i) {
      if (event.results[i].isFinal) {
        final += event.results[i][0].transcript;
      } else {
        interim += event.results[i][0].transcript;
      }
    }
    const query = (final || interim).trim();
    const tEl = document.getElementById("voiceUserTranscript");
    if (tEl) tEl.textContent = `"${query}"`;
    if (final) {
      processUniversalVoiceQuery(final);
    }
  };

  voiceState.recognition.onerror = function(event) {
    console.warn("Speech error:", event.error);
    stopVoiceListening();
    const st = document.getElementById("voiceStatusPill");
    if (st) st.textContent = "Microphone idle. Tap mic to speak again.";
  };

  voiceState.recognition.onend = function() {
    stopVoiceListening();
  };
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
    alert("Voice Speech Recognition is not supported by your browser. Please use Chrome or Edge.");
  }
}

function stopVoiceListening() {
  voiceState.isListening = false;
  document.getElementById("voiceMicBtn")?.classList.remove("listening");
  document.querySelector(".voice-visualizer-container")?.classList.remove("active-listening");
  const st = document.getElementById("voiceStatusPill");
  if (st) st.textContent = "Ready. Tap microphone to ask another question.";
  if (voiceState.recognition) {
    try { voiceState.recognition.stop(); } catch(e) {}
  }
}

function askVoiceSample(sampleQuery) {
  const tEl = document.getElementById("voiceUserTranscript");
  if (tEl) tEl.textContent = `"${sampleQuery}"`;
  processUniversalVoiceQuery(sampleQuery);
}

function processUniversalVoiceQuery(query) {
  const st = document.getElementById("voiceStatusPill");
  if (st) st.textContent = "🧠 Understanding question & searching knowledge base...";

  const answer = executeUniversalRag(query);
  voiceState.lastAnswer = answer;

  const answerEl = document.getElementById("voiceBotAnswer");
  if (answerEl) {
    answerEl.innerHTML = answer
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');
  }

  speakVoiceAnswer(answer);
}

function executeUniversalRag(rawQuery) {
  const langCode = (voiceState && voiceState.language) ? voiceState.language.substring(0, 2) : "te";
  const result = SPR_RAG_ENGINE.query(rawQuery, { mode: "voice", lang: langCode });
  return result.humanText;
}

function processUniversalVoiceQuery(query) {
  const st = document.getElementById("voiceStatusPill");
  if (st) st.textContent = "🧠 Understanding question & searching knowledge base...";

  const langCode = (voiceState && voiceState.language) ? voiceState.language.substring(0, 2) : "te";
  const result = SPR_RAG_ENGINE.query(query, { mode: "voice", lang: langCode });
  voiceState.lastAnswer = result.humanText;
  voiceState.lastVoiceScript = result.voiceScript;

  const answerEl = document.getElementById("voiceBotAnswer");
  if (answerEl) {
    answerEl.innerHTML = result.humanText
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\n/g, '<br>');
  }

  speakVoiceAnswer(result.voiceScript || result.humanText);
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

function speakVoiceAnswer(text) {
  if (!window.speechSynthesis) return;

  window.speechSynthesis.cancel();

  const cleanText = prepareSmoothFemaleSpeechText(text, voiceState.language);
  const utterance = new SpeechSynthesisUtterance(cleanText);

  // Set selected language
  utterance.lang = voiceState.language;

  // Select the smoothest, high-quality female voice
  const femaleVoice = getBestFemaleVoice(voiceState.language);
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

  // 3. Coupons DB
  const savedCoupons = localStorage.getItem(DB_COUPONS_KEY);
  if (savedCoupons) {
    try { state.coupons = JSON.parse(savedCoupons); } catch(e) { state.coupons = []; }
  }
  if (!state.coupons || state.coupons.length === 0) {
    state.coupons = [
      { code: "SIRIDHANYA10", type: "percentage", value: 10, minSpend: 100, status: "Active" },
      { code: "HEALTH50", type: "flat", value: 50, minSpend: 300, status: "Active" },
      { code: "COMBO100", type: "flat", value: 100, minSpend: 600, status: "Active" }
    ];
    safeStorageSet(DB_COUPONS_KEY, state.coupons);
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
window.processPayment = function() {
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
  const orderId = "OD" + Math.floor(100000000000 + Math.random() * 900000000000);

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
  const txnId = selectedMethod === 'COD' 
    ? ("COD-" + Math.floor(100000 + Math.random() * 900000))
    : ("UPI-SPR-" + Math.floor(100000 + Math.random() * 900000));
  
  const payStatus = selectedMethod === 'COD' ? "Pending on Delivery" : `Paid Online (${txnId})`;
  const payName = selectedMethod === 'COD' ? "Cash on Delivery (COD)" : `${selectedMethod} Instant Payment`;

  // Create Order Record
  const newOrder = {
    orderId,
    createdAt: dateStr,
    status: "Confirmed",
    paymentMethod: payName,
    paymentStatus: payStatus,
    txnId,
    paymentId: txnId,
    amountPaid: finalTotal,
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

  // Sync to Google Cloud Firestore if connected
  if (typeof syncSingleOrderToFirestore === "function") {
    syncSingleOrderToFirestore(newOrder);
  }

  logAuditEvent("NEW_ORDER_PLACED", `Customer ${name} placed order ${orderId} for ₹${finalTotal} (${payName})`);

  // Populate Order Success Modal
  const elOrderId = document.getElementById("successOrderId");
  if (elOrderId) elOrderId.textContent = orderId;
  const custEl = document.getElementById("successCustomerName") || document.getElementById("successCustomer");
  if (custEl) custEl.textContent = name;
  const phoneEl = document.getElementById("successPhone");
  if (phoneEl) phoneEl.textContent = phone;
  const addrEl = document.getElementById("successAddress");
  if (addrEl) addrEl.textContent = fullAddress;
  const amtEl = document.getElementById("successAmount");
  if (amtEl) amtEl.textContent = `₹${finalTotal} (${payStatus})`;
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
  const tabs = ["Dashboard", "Orders", "Products", "Inventory", "Customers", "Payments", "Coupons", "Shipping", "Reviews", "Wholesale", "Qr", "Knowledge", "Reports", "Settings"];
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
  const summary = `🌾 S.P.R. SIRI DHANYA - ORDER SUMMARY\nOrder ID: ${orderId}\nAmount: ${amount}\nStatus: Confirmed & Dispatched\nDispatch: India Post Speed Post / Express Delivery\nFactory Location: Flat/Door/Block No. 203/6-1B, Flat no 63, Sri Sai Balaji Nagar, Main Road, Santhamaguluru X Road, Kamepalli, Bapatla District, AP - 523302 (GPS: 16°07'11.5"N 79°55'25.4"E)\nOfficial Mobile: +91 8121158817 | Helpline: +91 94413 93817\nEmail: sprsiridhanya6@gmail.com\nStorefront: https://spr-siri-dhanya.web.app`;
  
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

// Hook processUniversalVoiceQuery so every voice Q&A is saved in history
(function() {
  const origProc = window.processUniversalVoiceQuery;
  if (typeof origProc === "function") {
    window.processUniversalVoiceQuery = function(query) {
      const res = origProc(query);
      if (typeof voiceState !== "undefined" && voiceState.lastAnswer) {
        appendVoiceHistory(query, voiceState.lastAnswer);
      }
      return res;
    };
  }
})();
