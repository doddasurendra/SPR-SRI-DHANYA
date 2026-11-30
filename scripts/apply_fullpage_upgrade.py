# -*- coding: utf-8 -*-
"""
Script to apply full-page modal architecture to:
1. Quick Links -> About Us (aboutUsModal)
2. Quick Links -> Contact Us (contactModal)
3. Our Policies -> Terms, Privacy, Refund, Shipping, FSSAI (policyModal)
4. All Products -> Product Detail Showcase (productModal)
5. Quick Links -> Shop button smooth scrolling to #productCatalog
"""

import sys

# ==============================================================================
# 1. UPDATE styles.css
# ==============================================================================
with open('website/styles.css', 'r', encoding='utf-8') as f:
    css = f.read()

fullpage_css = """
/* ==========================================================================
   IMMERSIVE FULL-PAGE MODAL SYSTEM
   (ABOUT US, CONTACT US, OUR POLICIES, ALL PRODUCTS DETAIL)
   ========================================================================== */
.modal-overlay.full-page-modal {
  position: fixed !important;
  inset: 0 !important;
  width: 100vw !important;
  height: 100vh !important;
  background: #f8fafc !important;
  z-index: 10050 !important;
  display: none;
  padding: 0 !important;
  margin: 0 !important;
  align-items: stretch !important;
  justify-content: stretch !important;
  overflow: hidden !important;
}

.modal-overlay.full-page-modal.active {
  display: flex !important;
  flex-direction: column !important;
}

.full-page-modal .spr-fullpage-view,
.full-page-modal .full-page-card {
  width: 100vw !important;
  max-width: 100vw !important;
  height: 100vh !important;
  max-height: 100vh !important;
  border-radius: 0 !important;
  border: none !important;
  margin: 0 !important;
  padding: 0 !important;
  display: flex !important;
  flex-direction: column !important;
  background: #f8fafc !important;
  box-shadow: none !important;
  overflow: hidden !important;
}

/* Full-Page Unified Header Bar */
.spr-fullpage-header {
  height: 64px;
  background: #103B2B;
  color: #ffffff;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 2px solid #fbc02d;
  flex-shrink: 0;
  z-index: 100;
  box-shadow: 0 2px 10px rgba(0,0,0,0.18);
}

.spr-fullpage-header-left {
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
}

.spr-fullpage-back-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.35);
  color: #ffffff;
  font-size: 13.5px;
  font-weight: 700;
  padding: 7px 15px;
  border-radius: 20px;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;
}

.spr-fullpage-back-btn:hover {
  background: #fbc02d;
  color: #103B2B;
  border-color: #fbc02d;
}

.spr-fullpage-logo {
  height: 38px;
  width: auto;
  object-fit: contain;
  background: #ffffff;
  padding: 2px 6px;
  border-radius: 4px;
  flex-shrink: 0;
}

.spr-fullpage-header-titles {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.spr-fullpage-title {
  font-size: 16.5px;
  font-weight: 800;
  letter-spacing: 0.5px;
  color: #ffffff;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.spr-fullpage-subtitle {
  font-size: 11.5px;
  color: #d1fae5;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.spr-fullpage-header-right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.spr-fullpage-close-btn {
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: #ffffff;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.spr-fullpage-close-btn:hover {
  background: #ef4444;
  border-color: #ef4444;
  color: #ffffff;
}

.spr-fullpage-cart-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #ff9f00;
  color: #ffffff;
  border: none;
  font-size: 13px;
  font-weight: 700;
  padding: 7px 16px;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.spr-fullpage-cart-btn:hover {
  background: #f57c00;
}

/* Full-Page Body */
.spr-fullpage-body {
  flex: 1 1 auto;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 32px 24px 80px;
  background: #f8fafc;
}

.spr-fullpage-container {
  max-width: 1240px;
  margin: 0 auto;
}

/* Hero card inside fullpage */
.spr-fullpage-hero {
  background: linear-gradient(135deg, #103B2B 0%, #17543d 100%);
  color: #ffffff;
  border-radius: 12px;
  padding: 32px 36px;
  margin-bottom: 28px;
  box-shadow: 0 6px 20px rgba(16, 59, 43, 0.15);
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(251, 192, 45, 0.4);
}

.spr-fullpage-hero h2 {
  font-size: 26px;
  font-weight: 800;
  margin: 0 0 8px;
  color: #fbc02d;
}

.spr-fullpage-hero p.hero-subtitle {
  font-size: 15px;
  color: #e2e8f0;
  margin: 0 0 16px;
  font-weight: 500;
}

.spr-fullpage-hero p.hero-desc {
  font-size: 14.5px;
  line-height: 1.7;
  color: #f1f5f9;
  margin: 0;
  max-width: 900px;
}

/* 4 Foundation Pillars in Full-Page */
.spr-fullpage-pillars-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.spr-pillar-card {
  background: #ffffff;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  transition: transform 0.2s, box-shadow 0.2s;
}

.spr-pillar-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.08);
}

.spr-pillar-icon {
  font-size: 32px;
  margin-bottom: 12px;
  display: inline-block;
}

.spr-pillar-card h3 {
  font-size: 16.5px;
  font-weight: 800;
  color: #103B2B;
  margin: 0 0 6px;
}

.spr-pillar-card .pillar-te {
  font-size: 13.5px;
  font-weight: 700;
  color: #8C2D19;
  margin-bottom: 10px;
}

.spr-pillar-card p {
  font-size: 13.5px;
  color: #475569;
  line-height: 1.6;
  margin: 0;
}

/* Contact Grid in Full-Page */
.spr-fullpage-contact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
  gap: 20px;
  margin-bottom: 28px;
}

.spr-contact-card {
  background: #ffffff;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
  padding: 22px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
}

.spr-contact-card-icon {
  font-size: 28px;
  margin-bottom: 10px;
}

.spr-contact-card h4 {
  font-size: 15px;
  font-weight: 800;
  color: #103B2B;
  margin: 0 0 8px;
}

.spr-contact-card p, .spr-contact-card div {
  font-size: 13px;
  color: #475569;
  line-height: 1.6;
  margin: 0 0 6px;
}

/* Full-Page Policy Tabs */
.spr-policy-tabs-bar {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 24px;
  border-bottom: 2px solid #e2e8f0;
  padding-bottom: 14px;
}

.spr-policy-tab-btn {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 700;
  color: #334155;
  cursor: pointer;
  transition: all 0.2s;
}

.spr-policy-tab-btn:hover {
  background: #f1f5f9;
  border-color: #94a3b8;
}

.spr-policy-tab-btn.active {
  background: #103B2B;
  color: #ffffff;
  border-color: #103B2B;
}

.spr-policy-content-card {
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  padding: 32px 36px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.04);
  font-size: 14.5px;
  line-height: 1.8;
  color: #334155;
}

/* Full-Page Product Detail Showcase */
.spr-product-detail-layout {
  display: grid;
  grid-template-columns: 460px 1fr;
  gap: 36px;
  background: #ffffff;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.05);
  border: 1px solid #e2e8f0;
}

@media (max-width: 900px) {
  .spr-product-detail-layout {
    grid-template-columns: 1fr;
    padding: 20px;
    gap: 24px;
  }
}

.spr-product-gallery-side {
  position: relative;
}

.spr-product-big-image-box {
  background: #fdfbf7;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 24px;
  text-align: center;
  margin-bottom: 18px;
}

.spr-product-big-image-box img {
  max-width: 100%;
  max-height: 380px;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.spr-product-big-image-box:hover img {
  transform: scale(1.03);
}

.spr-product-trust-badges {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 20px;
}

.spr-trust-badge {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 10px 12px;
  font-size: 12px;
  font-weight: 700;
  color: #103B2B;
  display: flex;
  align-items: center;
  gap: 8px;
}

.spr-product-cta-bar {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.spr-cta-add-cart {
  background: #ff9f00;
  color: #ffffff;
  border: none;
  font-size: 15px;
  font-weight: 800;
  padding: 14px 20px;
  border-radius: 8px;
  cursor: pointer;
  letter-spacing: 0.5px;
  transition: background 0.2s;
}

.spr-cta-add-cart:hover {
  background: #f57c00;
}

.spr-cta-buy-now {
  background: #fb641b;
  color: #ffffff;
  border: none;
  font-size: 15px;
  font-weight: 800;
  padding: 14px 20px;
  border-radius: 8px;
  cursor: pointer;
  letter-spacing: 0.5px;
  transition: background 0.2s;
}

.spr-cta-buy-now:hover {
  background: #e65100;
}

.spr-cta-whatsapp {
  grid-column: 1 / -1;
  background: #25D366;
  color: #ffffff;
  border: none;
  font-size: 14px;
  font-weight: 700;
  padding: 12px 20px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-decoration: none;
  transition: background 0.2s;
}

.spr-cta-whatsapp:hover {
  background: #1eb754;
}

@media (max-width: 600px) {
  .spr-fullpage-header {
    padding: 0 12px;
    height: 56px;
  }
  .spr-fullpage-back-btn span {
    display: none;
  }
  .spr-fullpage-back-btn {
    padding: 6px 10px;
  }
  .spr-fullpage-title {
    font-size: 14px;
  }
  .spr-fullpage-body {
    padding: 16px 12px 60px;
  }
  .spr-fullpage-hero {
    padding: 20px 18px;
  }
  .spr-fullpage-hero h2 {
    font-size: 20px;
  }
}
"""

if ".spr-fullpage-view" not in css:
    css += "\n" + fullpage_css
    with open('website/styles.css', 'w', encoding='utf-8') as f:
        f.write(css)
    print("Updated website/styles.css with fullpage styles!")
else:
    print("Fullpage styles already in styles.css!")

# ==============================================================================
# 2. UPDATE index.html
# ==============================================================================
with open('website/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# 2a. Add id="productCatalog" to <div class="store-layout">
if '<div class="store-layout" id="productCatalog">' not in html:
    html = html.replace('<div class="store-layout">', '<div class="store-layout" id="productCatalog">', 1)
    print("Added id='productCatalog' to store-layout!")

# 2b. Update QUICK LINKS in footer
old_shop_link = '<li><a href="javascript:void(0)" onclick="document.getElementById(\'productCatalog\')?.scrollIntoView({behavior: \'smooth\'})">Shop</a></li>'
new_shop_link = '<li><a href="javascript:void(0)" onclick="scrollToShop()">Shop</a></li>'
if old_shop_link in html:
    html = html.replace(old_shop_link, new_shop_link)
    print("Updated Shop link in footer to call scrollToShop()!")
else:
    # Check general match
    import re
    html = re.sub(r'<li><a[^>]*onclick="[^"]*productCatalog[^"]*"[^>]*>Shop</a></li>', new_shop_link, html)
    print("Regex updated Shop link in footer!")

# 2c. Update mobile nav drawer Shop link
old_mobile_shop = 'onclick="closeMobileNavDrawer(); document.getElementById(\'productCatalog\')?.scrollIntoView({behavior: \'smooth\'});"'
new_mobile_shop = 'onclick="closeMobileNavDrawer(); scrollToShop();"'
if old_mobile_shop in html:
    html = html.replace(old_mobile_shop, new_mobile_shop)
    print("Updated mobile nav drawer Shop link!")

# 2d. Replace productModal with Full-Page Product Detail View
old_prod_modal = '''  <!-- Product Detail Modal (Quick View) -->
  <div class="modal-overlay" id="productModal">
    <div class="modal-card product-modal-card">
      <button class="modal-close" onclick="closeProductModal()">✕</button>
      <div class="modal-product-body" id="modalProductContent">
        <!-- Rendered by app.js -->
      </div>
    </div>
  </div>'''

new_prod_modal = '''  <!-- Full-Page Product Detail View (All Products) -->
  <div class="modal-overlay full-page-modal" id="productModal">
    <div class="modal-card full-page-card spr-fullpage-view spr-fullpage-product-card">
      <!-- Full Page Header Bar -->
      <div class="spr-fullpage-header">
        <div class="spr-fullpage-header-left">
          <button class="spr-fullpage-back-btn" onclick="closeProductModal()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            <span>Back to All Products</span>
          </button>
          <img src="assets/brand_logo_clean.png" alt="S.P.R. Siri Dhanya" class="spr-fullpage-logo">
          <div class="spr-fullpage-header-titles">
            <div class="spr-fullpage-title" id="fullpageProductHeaderTitle">PRODUCT DETAILS</div>
            <div class="spr-fullpage-subtitle">100% Positive Millets • Farm Fresh Traditional Milling</div>
          </div>
        </div>
        <div class="spr-fullpage-header-right">
          <button class="spr-fullpage-cart-btn" onclick="closeProductModal(); openCartDrawer();" title="View Cart">
            🛒 <span class="cart-label">Cart</span> (<span id="fullpageCartCount">0</span>)
          </button>
          <button class="spr-fullpage-close-btn" onclick="closeProductModal()" title="Close Product Page">✕</button>
        </div>
      </div>

      <!-- Full Page Scrollable Body -->
      <div class="spr-fullpage-body">
        <div class="spr-fullpage-container" id="modalProductContent">
          <!-- Rendered dynamically by app.js openProductQuickview -->
        </div>
      </div>
    </div>
  </div>'''

if old_prod_modal in html:
    html = html.replace(old_prod_modal, new_prod_modal)
    print("Replaced productModal with Full-Page Product Detail View!")
else:
    print("Warning: old_prod_modal exact string not found, searching with substring...")
    p_start = html.find('id="productModal"')
    if p_start != -1:
        div_start = html.rfind('<div class="modal-overlay', 0, p_start)
        div_end = html.find('<!-- Cart Drawer', div_start)
        if div_start != -1 and div_end != -1:
            html = html[:div_start] + new_prod_modal + "\n\n  " + html[div_end:]
            print("Substituted productModal with new_prod_modal successfully!")

# 2e. Replace contactModal with Full-Page Contact Us View
new_contact_modal = '''  <!-- Full-Page Official Support & Factory Location (QUICK LINKS) -->
  <div class="modal-overlay full-page-modal" id="contactModal">
    <div class="modal-card full-page-card spr-fullpage-view">
      <!-- Full Page Header Bar -->
      <div class="spr-fullpage-header">
        <div class="spr-fullpage-header-left">
          <button class="spr-fullpage-back-btn" onclick="closeModal('contactModal')">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            <span>Back to Store</span>
          </button>
          <img src="assets/brand_logo_clean.png" alt="S.P.R. Siri Dhanya" class="spr-fullpage-logo">
          <div class="spr-fullpage-header-titles">
            <div class="spr-fullpage-title">S.P.R. SIRI DHANYA — OFFICIAL SUPPORT & FACTORY</div>
            <div class="spr-fullpage-subtitle">Direct Factory Helpline • B2B Distribution • Live GPS Navigation</div>
          </div>
        </div>
        <div class="spr-fullpage-header-right">
          <button class="spr-fullpage-close-btn" onclick="closeModal('contactModal')" title="Close full page">✕</button>
        </div>
      </div>

      <!-- Full Page Scrollable Body -->
      <div class="spr-fullpage-body">
        <div class="spr-fullpage-container">
          <div class="spr-fullpage-hero">
            <h2>Official Customer Care & Factory Operations</h2>
            <p class="hero-subtitle">సంప్రదాయ పోషణ – ఆధునిక సౌలభ్యం | ప్రతి గింజలో ఆరోగ్యం</p>
            <p class="hero-desc">
              Have questions about positive millets, customized supermarket orders, or your online shipment? Reach our factory management directly or visit our hygienic stone-milling unit in Kamepalli.
            </p>
          </div>

          <!-- Contact Cards Grid -->
          <div class="spr-fullpage-contact-grid">
            <div class="spr-contact-card">
              <div class="spr-contact-card-icon">📞</div>
              <h4>Direct Calling Helplines</h4>
              <p><strong>Primary Mobile:</strong> <a href="tel:8121158817" style="color: #2874f0; font-weight: 700;">+91 8121158817</a></p>
              <p><strong>Management Line:</strong> <a href="tel:9441393817" style="color: #2874f0; font-weight: 700;">+91 94413 93817</a></p>
              <p><strong>Factory Desk:</strong> <a href="tel:9492468817" style="color: #2874f0; font-weight: 700;">+91 9492468817</a></p>
              <div style="margin-top: 12px;">
                <a href="tel:8121158817" class="btn btn-primary" style="display: block; text-align: center; padding: 8px;">Call Management Now</a>
              </div>
            </div>

            <div class="spr-contact-card">
              <div class="spr-contact-card-icon">💬</div>
              <h4>WhatsApp Desk & Email</h4>
              <p><strong>Primary WhatsApp:</strong> +91 8121158817</p>
              <p><strong>Dispatch WhatsApp:</strong> +91 94413 93817</p>
              <p><strong>Official Email:</strong> <a href="mailto:sprsiridhanya6@gmail.com" style="color: #2874f0; font-weight: 700;">sprsiridhanya6@gmail.com</a></p>
              <div style="margin-top: 12px;">
                <a href="https://wa.me/918121158817?text=Hello%20SPR%20Siri%20Dhanya" target="_blank" class="btn btn-whatsapp" style="display: block; text-align: center; padding: 8px;">Chat on WhatsApp</a>
              </div>
            </div>

            <div class="spr-contact-card">
              <div class="spr-contact-card-icon">🏭</div>
              <h4>Exact Factory Postal Address</h4>
              <p style="line-height: 1.5;">
                <strong>Flat/Door/Block No. 203/6-1B</strong>,<br>
                Flat no 63, Sri Sai Balaji Nagar,<br>
                Main Road, Santhamaguluru X Road,<br>
                Kamepalli Village, Bapatla District,<br>
                Andhra Pradesh, India - 523302.
              </p>
              <div style="font-size: 11.5px; color: #15803d; font-weight: 700; margin-top: 6px;">
                📍 GPS: 16°07'11.5"N 79°55'25.4"E
              </div>
            </div>

            <div class="spr-contact-card">
              <div class="spr-contact-card-icon">🛡️</div>
              <h4>FSSAI Certification & Timings</h4>
              <p><strong>License Number:</strong> <code>20126152000402</code></p>
              <p><strong>Classification:</strong> 100% Pure Vegetarian Food Processing</p>
              <p><strong>Working Hours:</strong> Monday – Saturday<br>8:00 AM – 8:00 PM IST</p>
              <div style="margin-top: 12px;">
                <button type="button" class="btn btn-secondary" style="width: 100%;" onclick="openFssaiModal()">View FSSAI Certificate</button>
              </div>
            </div>
          </div>

          <!-- Interactive Google Maps Section -->
          <div style="background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; padding: 24px; box-shadow: 0 2px 10px rgba(0,0,0,0.04); margin-bottom: 24px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; flex-wrap: wrap; gap: 10px;">
              <div>
                <h3 style="margin: 0; font-size: 17px; color: #103B2B; font-weight: 800;">📍 Factory Location on Google Maps</h3>
                <p style="margin: 3px 0 0; font-size: 13px; color: #64748b;">Kamepalli, Santhamaguluru X Road (16°07'11.5"N 79°55'25.4"E)</p>
              </div>
              <a href="https://www.google.com/maps?q=16.119861,79.923722" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding: 9px 18px; font-weight: 700; display: inline-flex; align-items: center; gap: 6px;">
                🗺️ Open in Google Maps App
              </a>
            </div>
            <div class="spr-footer-map-wrap" style="height: 380px;">
              <iframe 
                src="https://maps.google.com/maps?q=16.119861,79.923722&hl=en&z=17&output=embed" 
                class="spr-footer-map-frame" 
                title="S.P.R. Siri Dhanya Factory Exact Location" 
                style="height: 100%;" 
                loading="lazy" 
                allowfullscreen>
              </iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>'''

c_start = html.find('id="contactModal"')
if c_start != -1:
    div_start = html.rfind('<div class="modal-overlay', 0, c_start)
    div_end = html.find('<!-- ==========================================================================\n       ABOUT US MODAL', div_start)
    if div_end == -1:
        div_end = html.find('<!-- ABOUT US', div_start)
    if div_end == -1:
        div_end = html.find('id="aboutUsModal"', div_start)
        div_end = html.rfind('<div class="modal-overlay', 0, div_end)
    
    if div_start != -1 and div_end != -1:
        html = html[:div_start] + new_contact_modal + "\n\n  " + html[div_end:]
        print("Substituted contactModal with new_contact_modal successfully!")

# 2f. Replace aboutUsModal with Full-Page About Us View
new_about_modal = '''  <!-- Full-Page About S.P.R. Siri Dhanya (QUICK LINKS) -->
  <div class="modal-overlay full-page-modal" id="aboutUsModal">
    <div class="modal-card full-page-card spr-fullpage-view">
      <!-- Full Page Header Bar -->
      <div class="spr-fullpage-header">
        <div class="spr-fullpage-header-left">
          <button class="spr-fullpage-back-btn" onclick="closeAboutModal()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            <span>Back to Store</span>
          </button>
          <img src="assets/brand_logo_clean.png" alt="S.P.R. Siri Dhanya" class="spr-fullpage-logo">
          <div class="spr-fullpage-header-titles">
            <div class="spr-fullpage-title">ABOUT S.P.R. SIRI DHANYA</div>
            <div class="spr-fullpage-subtitle">సంప్రదాయ పోషణ – ఆధునిక సౌలభ్యం | ప్రతి గింజలో ఆరోగ్యం</div>
          </div>
        </div>
        <div class="spr-fullpage-header-right">
          <button class="spr-fullpage-close-btn" onclick="closeAboutModal()" title="Close full page">✕</button>
        </div>
      </div>

      <!-- Full Page Scrollable Body -->
      <div class="spr-fullpage-body">
        <div class="spr-fullpage-container">
          <div class="spr-fullpage-hero">
            <h2>Traditional Nutrition Reimagined for Modern Life</h2>
            <p class="hero-subtitle">సంప్రదాయ పోషణ – ఆధునిక సౌలభ్యం | ప్రతి గింజలో ఆరోగ్యం</p>
            <p class="hero-desc">
              <strong>S.P.R. Siri Dhanya</strong> was established with the sole mission of reconnecting modern families with India's ancestral superfoods — pure, unadulterated <strong>Positive Millets (సిరిధాన్యాలు)</strong>. By blending ancient Ayurvedic wisdom with state-of-the-art hygienic stone milling, we make traditional nutrition instant and effortless.
            </p>
          </div>

          <!-- 4 Foundation Pillars Grid -->
          <div style="margin-bottom: 16px;">
            <h3 style="font-size: 19px; color: #103B2B; font-weight: 800; margin: 0 0 14px;">
              🏛️ OUR 4 FOUNDATION PILLARS (ఆధార స్తంభాలు)
            </h3>
          </div>

          <div class="spr-fullpage-pillars-grid">
            <div class="spr-pillar-card">
              <span class="spr-pillar-icon">🌾</span>
              <h3>1. Handpicked Heritage Millets</h3>
              <div class="pillar-te">సంప్రదాయ సిరిధాన్యాలు</div>
              <p>100% positive millets (Korralu, Samalu, Arikelu, Udalu, Andu Korralu, Ragi, Jowar) sourced directly from verified dryland farmers. Traditional stone-milling at controlled low heat retains live bran and natural micronutrients.</p>
            </div>

            <div class="spr-pillar-card">
              <span class="spr-pillar-icon">🛡️</span>
              <h3>2. Uncompromising Hygiene & Purity</h3>
              <div class="pillar-te">పరిశుభ్రత మరియు స్వచ్ఛత</div>
              <p>Certified under <strong>FSSAI Lic No: 20126152000402</strong>. Processed in cleanroom environments with zero chemical preservatives, zero artificial food coloring, zero maida, and 100% pure vegetarian assurance.</p>
            </div>

            <div class="spr-pillar-card">
              <span class="spr-pillar-icon">⏱️</span>
              <h3>3. Healthy Food in Minimal Time</h3>
              <div class="pillar-te">అతి తక్కువ సమయంలో ఆరోగ్యకరమైన ఆహారం</div>
              <p>Say goodbye to overnight 8-hour soaking, fermenting, and wet grinding. Wholesome, fiber-rich dosa batter ready to cook on your tawa in just 15 minutes by simply mixing with water.</p>
            </div>

            <div class="spr-pillar-card">
              <span class="spr-pillar-icon">🥣</span>
              <h3>4. Modern Form for Traditional Food</h3>
              <div class="pillar-te">సంప్రదాయ ఆహారానికి ఆధునిక రూపం</div>
              <p>Formulated for busy working parents, diabetic care, growing kids, and fitness enthusiasts who seek ancestral wellness without tedious preparation.</p>
            </div>
          </div>

          <!-- Milling & Purity Section -->
          <div style="background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; padding: 28px; box-shadow: 0 2px 10px rgba(0,0,0,0.04); margin-bottom: 28px;">
            <h3 style="font-size: 18px; color: #103B2B; font-weight: 800; margin: 0 0 12px;">
              🏭 Low-Heat Traditional Stone Milling Process
            </h3>
            <p style="font-size: 14px; color: #475569; line-height: 1.7; margin: 0 0 16px;">
              Modern industrial high-speed steel mills overheat grains beyond 70°C, destroying vital dietary fibers, natural enzymes, and delicate B-complex vitamins. At S.P.R. Siri Dhanya, we mill exclusively with heavy traditional stone grinders operating at low RPM. This ensures that the natural living germ, insoluble dietary fibers, and rich mineral profile remain 100% intact from our farm to your plate.
            </p>
            <div style="display: flex; gap: 12px; flex-wrap: wrap;">
              <span class="spr-trust-badge">🌾 100% Whole Grain Bran Intact</span>
              <span class="spr-trust-badge">❄️ Low Temperature Ground (&lt;35°C)</span>
              <span class="spr-trust-badge">❌ 0% Refined Flour / Maida</span>
              <span class="spr-trust-badge">🛡️ Sealed in Food-Grade Standing Zipper Pouch</span>
            </div>
          </div>

          <!-- Bottom Action Buttons -->
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; background: #ffffff; padding: 20px 24px; border-radius: 10px; border: 1px solid #e2e8f0;">
            <div>
              <div style="font-weight: 700; color: #103B2B; font-size: 15px;">Ready to Experience Ancestral Health?</div>
              <div style="font-size: 13px; color: #64748b;">Explore our 5 instant millet varieties and save with combo packs.</div>
            </div>
            <div style="display: flex; gap: 10px;">
              <button type="button" class="btn btn-secondary" onclick="closeAboutModal()">Back to Store</button>
              <button type="button" class="btn btn-primary" onclick="scrollToShop()">
                🛒 Explore All Products
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>'''

a_start = html.find('id="aboutUsModal"')
if a_start != -1:
    div_start = html.rfind('<div class="modal-overlay', 0, a_start)
    div_end = html.find('<!-- ==========================================================================\n       FSSAI CERTIFICATION MODAL', div_start)
    if div_end == -1:
        div_end = html.find('id="fssaiModal"', div_start)
        div_end = html.rfind('<div class="modal-overlay', 0, div_end)
    
    if div_start != -1 and div_end != -1:
        html = html[:div_start] + new_about_modal + "\n\n  " + html[div_end:]
        print("Substituted aboutUsModal with new_about_modal successfully!")

# 2g. Replace policyModal with Full-Page Policies View
new_policy_modal = '''  <!-- Full-Page Legal, Compliance & Business Policies (OUR POLICIES) -->
  <div class="modal-overlay full-page-modal" id="policyModal">
    <div class="modal-card full-page-card spr-fullpage-view">
      <!-- Full Page Header Bar -->
      <div class="spr-fullpage-header">
        <div class="spr-fullpage-header-left">
          <button class="spr-fullpage-back-btn" onclick="closeModal('policyModal')">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            <span>Back to Store</span>
          </button>
          <img src="assets/brand_logo_clean.png" alt="S.P.R. Siri Dhanya" class="spr-fullpage-logo">
          <div class="spr-fullpage-header-titles">
            <div class="spr-fullpage-title">LEGAL, COMPLIANCE & BUSINESS POLICIES</div>
            <div class="spr-fullpage-subtitle">FSSAI Licensed • GST Registered • 100% Transparent Food Business Standards</div>
          </div>
        </div>
        <div class="spr-fullpage-header-right">
          <button class="spr-fullpage-close-btn" onclick="closeModal('policyModal')" title="Close full page">✕</button>
        </div>
      </div>

      <!-- Full Page Scrollable Body -->
      <div class="spr-fullpage-body">
        <div class="spr-fullpage-container">
          <!-- Policy Navigation Tabs -->
          <div class="spr-policy-tabs-bar">
            <button class="spr-policy-tab-btn active" id="polTabPrivacy" onclick="switchPolicyTab('privacy')">🔒 Privacy Policy</button>
            <button class="spr-policy-tab-btn" id="polTabTerms" onclick="switchPolicyTab('terms')">⚖️ Terms & Conditions</button>
            <button class="spr-policy-tab-btn" id="polTabRefund" onclick="switchPolicyTab('refund')">↩️ Return & Refund</button>
            <button class="spr-policy-tab-btn" id="polTabShipping" onclick="switchPolicyTab('shipping')">🚚 Shipping Policy</button>
            <button class="spr-policy-tab-btn" id="polTabFssai" onclick="switchPolicyTab('fssai')">🛡️ FSSAI & Quality</button>
          </div>

          <!-- Policy Tab Content Display -->
          <div class="spr-policy-content-card" id="policyContentBox">
            <!-- Populated dynamically based on active tab -->
          </div>
        </div>
      </div>
    </div>
  </div>'''

pol_start = html.find('id="policyModal"')
if pol_start != -1:
    div_start = html.rfind('<div class="modal-overlay', 0, pol_start)
    div_end = html.find('<!-- Category Manager Modal', div_start)
    if div_end == -1:
        div_end = html.find('id="categoryManagerModal"', div_start)
        div_end = html.rfind('<div class="modal-overlay', 0, div_end)
    
    if div_start != -1 and div_end != -1:
        html = html[:div_start] + new_policy_modal + "\n\n  " + html[div_end:]
        print("Substituted policyModal with new_policy_modal successfully!")

with open('website/index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print("Saved website/index.html successfully!")
