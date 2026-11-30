# -*- coding: utf-8 -*-
with open('website/app.js', 'r', encoding='utf-8') as f:
    code = f.read()

# 1. Update switchPolicyTab to support .spr-policy-tab-btn
old_switch = '''function switchPolicyTab(tab) {
  document.querySelectorAll("#policyModal .admin-tab-btn").forEach(b => b.classList.remove("active"));'''

new_switch = '''function switchPolicyTab(tab) {
  document.querySelectorAll("#policyModal .spr-policy-tab-btn, #policyModal .admin-tab-btn").forEach(b => b.classList.remove("active"));'''

if old_switch in code:
    code = code.replace(old_switch, new_switch, 1)
    print("Updated switchPolicyTab tab button selector!")

# 2. Add scrollToShop function if not present
if "function scrollToShop()" not in code:
    scroll_code = '''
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
'''
    # Insert right before openProductQuickview
    idx = code.find('// --- 7. Product Detail')
    if idx != -1:
        code = code[:idx] + scroll_code + "\n" + code[idx:]
        print("Added scrollToShop() function!")
    else:
        code += "\n" + scroll_code
        print("Appended scrollToShop() function!")

# 3. Replace openProductQuickview with fullpage product showcase
old_quickview_start = code.find('function openProductQuickview(prodId) {')
old_quickview_end = code.find('function checkPincode() {', old_quickview_start)

if old_quickview_start != -1 and old_quickview_end != -1:
    new_quickview = '''function openProductQuickview(prodId) {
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
}

function closeProductModal() {
  document.getElementById("productModal").classList.remove("active");
  if (typeof safeRestoreBodyScroll === "function") safeRestoreBodyScroll();
}

'''
    code = code[:old_quickview_start] + new_quickview + code[old_quickview_end:]
    print("Updated openProductQuickview and closeProductModal in app.js!")

with open('website/app.js', 'w', encoding='utf-8') as f:
    f.write(code)

print("Saved website/app.js successfully!")
