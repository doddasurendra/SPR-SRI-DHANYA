# -*- coding: utf-8 -*-
"""
Master Mobile Redesign, Cart Fix, Floating Buttons & Full-Page Navigation Upgrade
for S.P.R. SIRI DHANYA (https://spr-siridhanya.com)
Preserves all existing features, desktop layout, Firebase/Hostinger configs, and data.
"""

import re

# ==============================================================================
# 1. UPDATE website/index.html
# ==============================================================================
with open('website/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# 1a. Ensure viewport-fit=cover (allows user zoom, supports iPhone safe-area)
html = re.sub(
    r'<meta name="viewport" content="[^"]*">',
    '<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">',
    html,
    count=1
)

# 1b. Bump cache-busting versions for CSS and JS
html = re.sub(r'href="styles\.css(?:\?v=[^"]*)?"', 'href="styles.css?v=20261201_mobile_v2"', html)
html = re.sub(r'src="app\.js(?:\?v=[^"]*)?"', 'src="app.js?v=20261201_mobile_v2"', html)

# 1c. Strengthen critical inline styles in <head> (zero horizontal overflow & hidden closed cart)
critical_mobile_lock = """
    /* CRITICAL ZERO-OVERFLOW & CLOSED CART LOCK */
    html, body {
      max-width: 100% !important;
      overflow-x: clip !important;
    }
    .cart-drawer:not(.active) {
      display: none !important;
      visibility: hidden !important;
      pointer-events: none !important;
    }
    .cart-drawer.active {
      display: flex !important;
      visibility: visible !important;
      pointer-events: auto !important;
    }
"""
if "CRITICAL ZERO-OVERFLOW & CLOSED CART LOCK" not in html:
    html = html.replace(
        '<style id="spr-critical-fullpage-styles">',
        '<style id="spr-critical-fullpage-styles">\n' + critical_mobile_lock,
        1
    )
    print("Added critical zero-overflow & cart lock to <head>!")

# 1d. Upgrade mobile search bar with type="search", clear btn, voice mic & QR button
old_mobile_search_start = html.find('<div class="mobile-search-bar-wrap">')
old_mobile_search_end = html.find('</header>', old_mobile_search_start)
if old_mobile_search_start != -1 and old_mobile_search_end != -1:
    new_mobile_search = '''<div class="mobile-search-bar-wrap">
      <div class="mobile-search-box">
        <svg class="mobile-search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#103B2B" stroke-width="2.5" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        <input type="search" id="mobileSearchInput" enterkeyhint="search" autocomplete="off" aria-label="Search millets, instant dosa mix, multi-grain atta" placeholder="Search millets, dosa mix, atta..." oninput="handleMobileSearch(this.value)" onkeydown="if(event.key==='Enter'){this.blur(); scrollToShop();}">
        <button type="button" class="mobile-search-clear" id="mobileSearchClearBtn" onclick="clearMobileSearch()" aria-label="Clear search" style="display:none;">✕</button>
        <button type="button" class="mobile-mic-btn" onclick="toggleVoiceAgent()" title="Voice AI Search" aria-label="Voice AI Search">🎙️</button>
        <button type="button" class="mobile-qr-btn" onclick="openQrHubModal('scanner')" title="QR Scanner" aria-label="Open QR Code Studio">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#103B2B" stroke-width="2.2"><rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect><path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 19h2v2h-2zM19 14h2v2h-2z"></path></svg>
        </button>
      </div>
    </div>
  '''
    html = html[:old_mobile_search_start] + new_mobile_search + html[old_mobile_search_end:]
    print("Upgraded mobile search bar!")

# 1e. Add data-cat attributes to .category-item elements so active underline always matches
cat_replacements = [
    ('<div class="category-item active" onclick="filterByCategory(\'all\')">', '<div class="category-item active" data-cat="all" onclick="filterByCategory(\'all\')">'),
    ('<div class="category-item" onclick="filterByCategory(\'dosa-mix\')">', '<div class="category-item" data-cat="dosa-mix" onclick="filterByCategory(\'dosa-mix\')">'),
    ('<div class="category-item" onclick="filterByCategory(\'atta\')">', '<div class="category-item" data-cat="atta" onclick="filterByCategory(\'atta\')">'),
    ('<div class="category-item" onclick="filterByCategory(\'combos\')">', '<div class="category-item" data-cat="combos" onclick="filterByCategory(\'combos\')">'),
    ('<div class="category-item" onclick="filterByCategory(\'b2b\')">', '<div class="category-item" data-cat="b2b" onclick="filterByCategory(\'b2b\')">'),
]
for old_c, new_c in cat_replacements:
    if old_c in html:
        html = html.replace(old_c, new_c, 1)
print("Added data-cat attributes to category strip!")

# 1f. Upgrade #cartDrawer to Full-Page Mobile Cart Screen + Complete Price Breakdown
cart_start = html.find('<aside class="cart-drawer" id="cartDrawer">')
cart_end = html.find('</aside>', cart_start) + len('</aside>')
if cart_start != -1 and cart_end > cart_start:
    new_cart_drawer = '''<aside class="cart-drawer" id="cartDrawer" role="dialog" aria-label="Shopping Cart">
    <div class="drawer-header">
      <div class="drawer-header-left">
        <button type="button" class="cart-back-btn" onclick="sprGoBack('cart')" aria-label="Back to Store">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          <span>Back</span>
        </button>
        <div class="drawer-title">
          <img src="assets/siri_dhanya_official_logo.png" alt="S.P.R. Siri Dhanya" class="cart-header-logo" height="28" style="height:28px;width:auto;background:#fff;padding:1px 4px;border-radius:4px;">
          <h3>My Cart (<span id="cartCountTitle">0</span>)</h3>
        </div>
      </div>
      <button type="button" class="drawer-close" onclick="sprGoBack('cart')" aria-label="Close Cart">✕</button>
    </div>

    <div class="cart-items-wrap" id="cartItemsList">
      <!-- Populated by app.js -->
    </div>

    <div class="cart-summary-footer" id="cartFooter">
      <div class="cart-price-breakdown" id="cartPriceBreakdown">
        <div class="cart-price-row">
          <span>Subtotal (MRP)</span>
          <span id="cartSubtotalMrp">₹0</span>
        </div>
        <div class="cart-price-row discount-row">
          <span>Product Discount</span>
          <span id="cartDiscountRow">− ₹0</span>
        </div>
        <div class="cart-price-row">
          <span>Delivery Charges</span>
          <span id="cartDeliveryRow" style="color:#15803d;font-weight:700;">FREE</span>
        </div>
      </div>
      <div class="cart-savings-strip" id="cartSavingsNotice">
        🎉 You will save <strong id="cartSavingsAmount">₹0</strong> on this order!
      </div>
      <div class="cart-total-row">
        <div>
          <span class="total-label">Total Payable:</span>
          <div class="total-price" id="cartTotalAmount">₹0</div>
        </div>
        <button type="button" class="btn btn-checkout" onclick="openCheckoutModal()">PLACE ORDER</button>
      </div>
    </div>
  </aside>'''
    html = html[:cart_start] + new_cart_drawer + html[cart_end:]
    print("Upgraded #cartDrawer with full-page mobile header and price breakdown!")

# 1g. Upgrade Floating Action Bar with accessible labels & compact mobile captions
fab_start = html.find('<div class="floating-action-bar">')
fab_end = html.find('</div>', html.find('AI Assistant</span>', fab_start)) + len('</div>')
if fab_start != -1 and fab_end > fab_start:
    # Actually find closing </div> of floating-action-bar safely
    btn4_end = html.find('</button>', html.find('fab-ai', fab_start)) + len('</button>')
    fab_close = html.find('</div>', btn4_end) + len('</div>')
    new_fab = '''<div class="floating-action-bar" role="navigation" aria-label="Quick Contact and AI Assistants">
    <!-- 1. Voice AI Assistant Button -->
    <button type="button" class="fab-btn fab-voice" onclick="toggleVoiceAgent()" title="Talk to Siri Dhanya Voice AI Agent" aria-label="Open Voice AI Assistant">
      <span class="fab-icon" aria-hidden="true">🎙️</span>
      <span class="fab-mini-label">Voice AI</span>
      <span class="fab-tooltip">Voice AI</span>
    </button>

    <!-- 2. Direct Call Button -->
    <button type="button" class="fab-btn fab-call" onclick="openContactChooser('call')" title="Call S.P.R. Siri Dhanya" aria-label="Open Direct Call Support">
      <span class="fab-icon" aria-hidden="true">📞</span>
      <span class="fab-mini-label">Call</span>
      <span class="fab-tooltip">Direct Call</span>
    </button>

    <!-- 3. WhatsApp Button -->
    <button type="button" class="fab-btn fab-whatsapp" onclick="openContactChooser('whatsapp')" title="WhatsApp Order Desk" aria-label="Open WhatsApp Support">
      <span class="fab-icon" aria-hidden="true">💬</span>
      <span class="fab-mini-label">WhatsApp</span>
      <span class="fab-tooltip">WhatsApp Us</span>
    </button>

    <!-- 4. AI Assistant Chatbot Button -->
    <button type="button" class="fab-btn fab-ai" onclick="toggleAiChat()" title="Siri Dhanya AI Millet Assistant" aria-label="Open AI Assistant">
      <span class="fab-icon" aria-hidden="true">🤖</span>
      <span class="fab-badge">AI</span>
      <span class="fab-mini-label">AI Chat</span>
      <span class="fab-tooltip">AI Assistant</span>
    </button>
  </div>'''
    html = html[:fab_start] + new_fab + html[fab_close:]
    print("Upgraded .floating-action-bar with clear mobile labels & ARIA attributes!")

# 1h. Upgrade contactChooserModal into dedicated Direct Call vs WhatsApp Full-Page Screens
cc_start = html.find('<div class="modal-overlay full-page-modal" id="contactChooserModal">')
ai_comment = html.find('<!-- Full-Page Siri Dhanya AI Assistant Studio -->', cc_start)
if cc_start != -1 and ai_comment != -1:
    new_cc = '''<div class="modal-overlay full-page-modal" id="contactChooserModal" role="dialog" aria-modal="true" aria-labelledby="chooserHeaderTitle">
    <div class="modal-card full-page-card spr-fullpage-view">
      <!-- Full Page Header Bar -->
      <div class="spr-fullpage-header" id="chooserHeaderBar">
        <div class="spr-fullpage-header-left">
          <button type="button" class="spr-fullpage-back-btn" onclick="sprGoBack('contact-chooser')" aria-label="Back to Store">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            <span>Back</span>
          </button>
          <img src="assets/siri_dhanya_official_logo.png" alt="S.P.R. Siri Dhanya" class="spr-fullpage-logo" height="38" style="height: 38px !important; max-height: 38px !important; width: auto !important; max-width: 120px !important; object-fit: contain !important; background: #ffffff !important; padding: 2px 6px !important; border-radius: 4px !important; display: inline-block !important;">
          <div class="spr-fullpage-header-titles">
            <div class="spr-fullpage-title" id="chooserHeaderTitle">DIRECT CALL HELPLINE</div>
            <div class="spr-fullpage-subtitle" id="chooserHeaderSub">Official S.P.R. Siri Dhanya Customer Support</div>
          </div>
        </div>
        <div class="spr-fullpage-header-right">
          <button type="button" class="spr-fullpage-close-btn" onclick="sprGoBack('contact-chooser')" title="Close">✕</button>
        </div>
      </div>

      <!-- Full Page Scrollable Body -->
      <div class="spr-fullpage-body">
        <div class="spr-fullpage-container" style="max-width: 960px;">
          <!-- Dedicated Hero Banner -->
          <div class="spr-fullpage-hero" id="chooserHeroBanner">
            <div id="chooserHeroIcon" style="font-size: 38px; margin-bottom: 8px;">📞</div>
            <h2 id="chooserHeroTitle">Call S.P.R. Siri Dhanya Directly</h2>
            <p class="hero-subtitle">సంప్రదాయ పోషణ – ఆధునిక సౌలభ్యం | ప్రతి గింజలో ఆరోగ్యం</p>
            <p class="hero-desc" id="chooserHeroDesc">
              Speak directly with S.P.R. Siri Dhanya factory management, customer care, or supermarket wholesale desk.
            </p>
            <div id="chooserPrimaryCtaWrap" style="margin-top: 18px;">
              <a id="chooserPrimaryCta" href="tel:8121158817" class="btn" style="background:#fbc02d;color:#103B2B;font-weight:800;font-size:15px;padding:12px 24px;border-radius:10px;display:inline-flex;align-items:center;gap:8px;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,0.2);">
                📞 Call Now: +91 8121158817
              </a>
            </div>
          </div>

          <!-- DIRECT CALL DEDICATED VIEW -->
          <div id="chooserCallSection">
            <div class="spr-fullpage-contact-grid" style="grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));">
              <div class="spr-contact-card" style="border-top: 4px solid #0288d1;">
                <div class="spr-contact-card-icon">📞</div>
                <h4>Primary Mobile &amp; Customer Care</h4>
                <p style="font-size: 18px; font-weight: 800; color: #103B2B; margin: 6px 0;">+91 8121158817</p>
                <p>Orders, delivery status, millet nutrition guidance, and instant retail help.</p>
                <a id="chooserLine1" href="tel:8121158817" class="btn btn-primary" style="display:flex;align-items:center;justify-content:center;gap:8px;margin-top:14px;padding:12px;font-weight:800;text-decoration:none;">
                  📞 Call Now (+91 8121158817)
                </a>
              </div>

              <div class="spr-contact-card" style="border-top: 4px solid #103B2B;">
                <div class="spr-contact-card-icon">🏭</div>
                <h4>Management &amp; Factory Helpline</h4>
                <p style="font-size: 18px; font-weight: 800; color: #103B2B; margin: 6px 0;">+91 94413 93817</p>
                <p>Stone-milling plant desk, freshness verification, and order dispatch support.</p>
                <a id="chooserLine2" href="tel:9441393817" class="btn btn-primary" style="display:flex;align-items:center;justify-content:center;gap:8px;margin-top:14px;padding:12px;font-weight:800;text-decoration:none;">
                  📞 Call Now (+91 94413 93817)
                </a>
              </div>

              <div class="spr-contact-card" style="border-top: 4px solid #fbc02d;">
                <div class="spr-contact-card-icon">🤝</div>
                <h4>Supermarket &amp; B2B Wholesale Desk</h4>
                <p style="font-size: 18px; font-weight: 800; color: #103B2B; margin: 6px 0;">+91 9492468817</p>
                <p>24-Pack Master Cartons, distributor pricing, and retail partnership enquiries.</p>
                <a href="tel:9492468817" class="btn btn-primary" style="display:flex;align-items:center;justify-content:center;gap:8px;margin-top:14px;padding:12px;font-weight:800;text-decoration:none;">
                  📞 Call B2B (+91 9492468817)
                </a>
              </div>
            </div>

            <div class="spr-contact-card" style="margin-top: 16px; display: flex; flex-wrap: wrap; gap: 20px; justify-content: space-between; align-items: center;">
              <div>
                <h4 style="margin-bottom: 6px;">⏰ Business Hours &amp; Factory Details</h4>
                <p style="margin: 2px 0;"><strong>Working Hours:</strong> Monday – Saturday, 8:00 AM – 8:00 PM IST</p>
                <p style="margin: 2px 0;"><strong>Email:</strong> <a href="mailto:sprsiridhanya6@gmail.com" style="color:#2874f0;font-weight:700;">sprsiridhanya6@gmail.com</a> • <strong>FSSAI:</strong> 20126152000402</p>
                <p style="margin: 2px 0;"><strong>Address:</strong> Flat/Door No. 203/6-1B, Flat 63, Sri Sai Balaji Nagar, Main Road, Santhamaguluru X Road, Kamepalli, Bapatla District, AP - 523302</p>
              </div>
            </div>
          </div>

          <!-- WHATSAPP DEDICATED VIEW -->
          <div id="chooserWhatsappSection" style="display: none;">
            <div class="spr-fullpage-contact-grid" style="grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));">
              <div class="spr-contact-card" style="border-top: 4px solid #25D366;">
                <div class="spr-contact-card-icon">💬</div>
                <h4>Official WhatsApp Order Desk</h4>
                <p style="font-size: 18px; font-weight: 800; color: #128C7E; margin: 6px 0;">+91 8121158817</p>
                <p>Place instant millet orders, ask product questions, or confirm Cash on Delivery.</p>
                <a id="chooserWaLine1" href="https://wa.me/918121158817?text=Hello%20S.P.R.%20Siri%20Dhanya%2C%20I%20would%20like%20to%20order%20millet%20products." target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" style="display:flex;align-items:center;justify-content:center;gap:8px;margin-top:14px;padding:12px;font-weight:800;background:#25D366;color:#fff;text-decoration:none;border-radius:8px;">
                  💬 Start WhatsApp Chat
                </a>
              </div>

              <div class="spr-contact-card" style="border-top: 4px solid #128C7E;">
                <div class="spr-contact-card-icon">📦</div>
                <h4>Factory Dispatch &amp; Tracking WhatsApp</h4>
                <p style="font-size: 18px; font-weight: 800; color: #128C7E; margin: 6px 0;">+91 94413 93817</p>
                <p>Live courier tracking updates, parcel photos, and bulk supermarket enquiries.</p>
                <a id="chooserWaLine2" href="https://wa.me/919441393817?text=Hello%20S.P.R.%20Siri%20Dhanya%2C%20I%20need%20help%20with%20my%20order%20status." target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" style="display:flex;align-items:center;justify-content:center;gap:8px;margin-top:14px;padding:12px;font-weight:800;background:#128C7E;color:#fff;text-decoration:none;border-radius:8px;">
                  💬 WhatsApp Line 2
                </a>
              </div>
            </div>

            <!-- Quick One-Tap WhatsApp Enquiry Options -->
            <div class="spr-contact-card" style="margin-top: 18px;">
              <h4 style="margin-bottom: 12px;">⚡ Quick WhatsApp Enquiry Options (One-Tap Message)</h4>
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 10px;">
                <a href="https://wa.me/918121158817?text=Hello%20SPR%20Siri%20Dhanya!%20I%20want%20to%20order%20Instant%20Millet%20Dosa%20Mixes%20(Ragi%2C%20Jowar%2C%20Pesara%2C%20Korra)." target="_blank" rel="noopener noreferrer" class="wa-enquiry-pill">🥞 Order Instant Dosa Mixes</a>
                <a href="https://wa.me/918121158817?text=Hello%20SPR%20Siri%20Dhanya!%20I%20want%20to%20order%20the%205-in-1%20Complete%20Health%20Combo%20(%E2%82%B9629)." target="_blank" rel="noopener noreferrer" class="wa-enquiry-pill">🎁 Order 5-in-1 Family Combo</a>
                <a href="https://wa.me/918121158817?text=Hello%20SPR%20Siri%20Dhanya!%20Please%20share%20my%20order%20tracking%20status." target="_blank" rel="noopener noreferrer" class="wa-enquiry-pill">🚚 Track Existing Order</a>
                <a href="https://wa.me/919492468817?text=Hello%20SPR%20Siri%20Dhanya!%20I%20am%20interested%20in%20Supermarket%20Wholesale%20Master%20Cartons%20(24%20Packs)." target="_blank" rel="noopener noreferrer" class="wa-enquiry-pill">🏬 Supermarket Wholesale Enquiry</a>
              </div>
              <p style="margin-top: 12px; font-size: 12px; color: #64748b;">⏰ Support Hours: Mon – Sat, 8:00 AM – 8:00 PM IST • Official Email: sprsiridhanya6@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  '''
    html = html[:cc_start] + new_cc + html[ai_comment:]
    print("Upgraded contactChooserModal with dedicated Direct Call and WhatsApp full-page screens!")

# 1i. Upgrade AI Assistant back buttons & add Typing Indicator
html = html.replace(
    'onclick="toggleAiChat()">\n          <svg width="18"',
    'onclick="sprGoBack(\'ai-assistant\')">\n          <svg width="18"'
)
html = html.replace(
    'onclick="toggleAiChat()" title="Close AI Assistant"',
    'onclick="sprGoBack(\'ai-assistant\')" title="Close AI Assistant"'
)
if 'id="aiTypingIndicator"' not in html:
    html = html.replace(
        '<!-- Quick Prompt Chips -->',
        '''<!-- Animated Typing Indicator -->
    <div id="aiTypingIndicator" class="ai-typing-indicator" style="display: none;" aria-live="polite">
      <span class="typing-avatar">🤖</span>
      <span class="typing-text">Siri Dhanya AI is thinking</span>
      <span class="typing-dots"><i></i><i></i><i></i></span>
    </div>

    <!-- Quick Prompt Chips -->''',
        1
    )
    print("Added animated typing indicator to AI Assistant!")

# 1j. Upgrade Voice AI back buttons, explicit Start/Stop Listening buttons & Conversation History
html = html.replace(
    'onclick="toggleVoiceAgent()">\n            <svg width="18"',
    'onclick="sprGoBack(\'voice-ai\')">\n            <svg width="18"'
)
html = html.replace(
    'onclick="toggleVoiceAgent()" title="Close Voice Agent"',
    'onclick="sprGoBack(\'voice-ai\')" title="Close Voice Agent"'
)
if 'id="voiceStartStopControls"' not in html:
    old_voice_ctrl = '''<!-- Voice Interaction Controls -->
          <div class="voice-controls-bar" style="margin-bottom: 24px;">
            <button class="btn btn-secondary btn-sm" onclick="stopVoiceSpeaking()">⏹️ Stop Voice</button>
            
            <!-- Big Central Microphone Button -->
            <button class="main-mic-btn" id="voiceMicBtn" onclick="toggleVoiceListening()" title="Start / Stop Speaking">
              <span class="mic-icon">🎙️</span>
            </button>

            <button class="btn btn-secondary btn-sm" onclick="replayVoiceAnswer()">🔁 Replay Answer</button>
          </div>'''
    new_voice_ctrl = '''<!-- Voice Interaction Controls -->
          <div class="voice-controls-bar" id="voiceStartStopControls" style="margin-bottom: 18px;">
            <button type="button" class="btn btn-primary btn-sm" id="voiceStartBtn" onclick="startVoiceListening()" style="font-weight:700;">🎙️ Start Listening</button>
            
            <!-- Big Central Microphone Button -->
            <button type="button" class="main-mic-btn" id="voiceMicBtn" onclick="toggleVoiceListening()" title="Start / Stop Speaking" aria-label="Toggle Voice Microphone">
              <span class="mic-icon">🎙️</span>
            </button>

            <button type="button" class="btn btn-secondary btn-sm" id="voiceStopBtn" onclick="stopVoiceListening(); stopVoiceSpeaking();" style="font-weight:700;">⏹️ Stop</button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="replayVoiceAnswer()" style="font-weight:700;">🔁 Replay</button>
          </div>

          <!-- Voice Conversation History -->
          <div id="voiceConversationHistoryWrap" style="display:none; background:#fff; border:1px solid #e2e8f0; border-radius:12px; padding:14px 16px; margin-bottom:20px;">
            <div style="font-size:12.5px; font-weight:800; color:#103B2B; margin-bottom:8px; display:flex; justify-content:space-between; align-items:center;">
              <span>🕘 Conversation History</span>
              <button type="button" onclick="clearVoiceHistory()" style="background:none;border:none;color:#64748b;font-size:11.5px;cursor:pointer;font-weight:700;">Clear</button>
            </div>
            <div id="voiceConversationHistory" style="display:flex; flex-direction:column; gap:8px; max-height:200px; overflow-y:auto;"></div>
          </div>'''
    if old_voice_ctrl in html:
        html = html.replace(old_voice_ctrl, new_voice_ctrl, 1)
        print("Added explicit Start/Stop Listening & Conversation History to Voice AI!")

# 1k. Add Flipkart-style Mobile Bottom Navigation Bar (matching IMAGE 3) before </body>
if 'id="mobileBottomNav"' not in html:
    bottom_nav_html = '''
  <!-- Flipkart-Style Mobile Bottom Navigation Bar (<= 768px) -->
  <nav class="mobile-bottom-nav" id="mobileBottomNav" aria-label="Mobile Bottom Navigation">
    <button type="button" class="mbn-item active" id="mbnHome" onclick="mobileNavHome()">
      <span class="mbn-icon" aria-hidden="true">🏠</span>
      <span class="mbn-label">Home</span>
    </button>
    <button type="button" class="mbn-item" id="mbnCategories" onclick="mobileNavCategories()">
      <span class="mbn-icon" aria-hidden="true">⊞</span>
      <span class="mbn-label">Categories</span>
    </button>
    <button type="button" class="mbn-item" id="mbnOrders" onclick="openMyOrdersModal()">
      <span class="mbn-icon" aria-hidden="true">📦</span>
      <span class="mbn-label">Orders</span>
    </button>
    <button type="button" class="mbn-item" id="mbnCart" onclick="openCartDrawer()">
      <span class="mbn-icon-wrap">
        <span class="mbn-icon" aria-hidden="true">🛒</span>
        <span class="mbn-cart-badge" id="mobileBottomCartBadge" style="display:none;">0</span>
      </span>
      <span class="mbn-label">Cart</span>
    </button>
  </nav>
'''
    html = html.replace('</body>', bottom_nav_html + '\n</body>', 1)
    print("Added Flipkart-style Mobile Bottom Navigation Bar!")

# Also wire full-page modals back buttons to sprGoBack so browser back works uniformly
html = html.replace('onclick="closeProductModal()"', 'onclick="sprGoBack(\'product\')"')
html = html.replace('onclick="closeAboutModal()"', 'onclick="sprGoBack(\'about\')"')
html = html.replace('onclick="closeModal(\'contactModal\')"', 'onclick="sprGoBack(\'contact\')"')
html = html.replace('onclick="closeModal(\'policyModal\')"', 'onclick="sprGoBack(\'policies\')"')

with open('website/index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print("Saved website/index.html!")


# ==============================================================================
# 2. UPDATE website/styles.css
# ==============================================================================
with open('website/styles.css', 'r', encoding='utf-8') as f:
    css = f.read()

marker = "/* ==========================================================================\n   MASTER MOBILE REDESIGN V2 (IMAGE 3 FLIPKART-INSPIRED, ZERO OVERFLOW)\n   ========================================================================== */"
if marker in css:
    css = css[:css.find(marker)]

mobile_redesign_css = """
/* ==========================================================================
   MASTER MOBILE REDESIGN V2 (IMAGE 3 FLIPKART-INSPIRED, ZERO OVERFLOW)
   ========================================================================== */

/* 1. Strict Global Viewport Overflow Protection (Fixes IMAGE 1 & IMAGE 2!) */
html, body {
  max-width: 100% !important;
  overflow-x: clip !important;
}

/* 2. Cart Drawer: NEVER visible or overflowing when closed! */
.cart-drawer {
  display: none !important;
  visibility: hidden !important;
  pointer-events: none !important;
  right: 0 !important;
  transform: translateX(100%) !important;
  transition: transform 0.28s cubic-bezier(0.4, 0, 0.2, 1) !important;
}
.cart-drawer.active {
  display: flex !important;
  visibility: visible !important;
  pointer-events: auto !important;
  transform: translateX(0) !important;
  z-index: 10065 !important;
}
.drawer-overlay {
  z-index: 10064 !important;
}
.drawer-header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}
.cart-back-btn {
  display: none;
  align-items: center;
  gap: 5px;
  background: rgba(255,255,255,0.18);
  border: 1px solid rgba(255,255,255,0.35);
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  padding: 5px 12px;
  border-radius: 18px;
  cursor: pointer;
}
.cart-price-breakdown {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 10px 12px;
  margin-bottom: 10px;
  font-size: 13px;
}
.cart-price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 3px 0;
  color: #334155;
}
.cart-price-row.discount-row {
  color: #15803d;
  font-weight: 600;
}

/* 3. WhatsApp Quick Enquiry Pills */
.wa-enquiry-pill {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: #f0fdf4;
  border: 1.5px solid #86efac;
  color: #166534;
  font-weight: 700;
  font-size: 13px;
  padding: 11px 14px;
  border-radius: 10px;
  text-decoration: none;
  text-align: center;
  transition: all 0.2s ease;
}
.wa-enquiry-pill:hover {
  background: #25D366;
  color: #ffffff;
  border-color: #25D366;
}

/* 4. AI Assistant Animated Typing Indicator */
.ai-typing-indicator {
  max-width: 960px;
  width: 100%;
  margin: 0 auto;
  padding: 8px 20px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  font-weight: 600;
  color: #475569;
  background: #f8fafc;
}
.typing-dots {
  display: inline-flex;
  gap: 4px;
  align-items: center;
}
.typing-dots i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #103B2B;
  display: inline-block;
  animation: sprTypingBounce 1.2s infinite ease-in-out;
}
.typing-dots i:nth-child(2) { animation-delay: 0.2s; }
.typing-dots i:nth-child(3) { animation-delay: 0.4s; }
@keyframes sprTypingBounce {
  0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
  40% { transform: scale(1.1); opacity: 1; }
}

/* 5. Floating Action Bar — Always Visible, High Z-Index, Safe Area */
.floating-action-bar {
  position: fixed !important;
  right: 18px !important;
  bottom: calc(22px + env(safe-area-inset-bottom, 0px)) !important;
  z-index: 9500 !important;
  display: flex !important;
  flex-direction: column !important;
  gap: 10px !important;
  align-items: flex-end !important;
  pointer-events: none;
}
.floating-action-bar .fab-btn {
  pointer-events: auto;
}
.fab-mini-label {
  display: none;
}

/* Mobile Bottom Nav hidden on desktop */
.mobile-bottom-nav {
  display: none;
}

/* ==========================================================================
   MOBILE FLIPKART-STYLE SHOPPING EXPERIENCE (<= 768px) — INSPIRED BY IMAGE 3
   ========================================================================== */
@media (max-width: 768px) {
  body {
    padding-bottom: calc(68px + env(safe-area-inset-bottom, 0px)) !important;
    background: #f1f3f6 !important;
  }

  .container {
    max-width: 100% !important;
    width: 100% !important;
    padding-left: 10px !important;
    padding-right: 10px !important;
    box-sizing: border-box !important;
  }

  /* --- A. Top Announcement Bar --- */
  .top-announcement {
    background: #0d3224 !important;
    padding: 5px 8px !important;
    font-size: 10.5px !important;
    line-height: 1.3 !important;
    width: 100% !important;
  }
  .announcement-left {
    font-size: 10.5px !important;
  }

  /* --- B. Unified Sticky Header + Search Bar (Matches IMAGE 3 top zone) --- */
  .fk-header {
    background: linear-gradient(180deg, #1b66e0 0%, #2874f0 100%) !important;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.14) !important;
    width: 100% !important;
    max-width: 100vw !important;
  }
  .fk-header-inner {
    height: 52px !important;
    min-height: 52px !important;
    padding: 4px 10px !important;
    gap: 6px !important;
    width: 100% !important;
    max-width: 100vw !important;
    justify-content: space-between !important;
    flex-wrap: nowrap !important;
    overflow: hidden !important;
  }
  .mobile-hamburger-btn {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    width: 34px !important;
    height: 34px !important;
    flex-shrink: 0 !important;
    background: rgba(255,255,255,0.14) !important;
    border: none !important;
    border-radius: 8px !important;
    color: #fff !important;
    font-size: 18px !important;
    padding: 0 !important;
  }
  .fk-logo.brand-logo-link {
    display: flex !important;
    flex-direction: row !important;
    align-items: center !important;
    gap: 6px !important;
    min-width: 0 !important;
    flex: 1 1 auto !important;
    overflow: hidden !important;
  }
  .brand-logo-badge {
    width: 44px !important;
    height: 34px !important;
    padding: 2px 3px !important;
    border-radius: 6px !important;
    flex-shrink: 0 !important;
  }
  .brand-official-logo-img {
    height: 28px !important;
    width: auto !important;
    max-width: 40px !important;
  }
  .brand-zoom-indicator {
    width: 13px !important;
    height: 13px !important;
    font-size: 8px !important;
  }
  .brand-text {
    min-width: 0 !important;
    overflow: hidden !important;
  }
  .logo-main-title {
    font-size: 12.5px !important;
    font-weight: 800 !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    letter-spacing: -0.2px !important;
  }
  .logo-sub-tag {
    display: none !important;
  }

  /* Header Right Actions: ONLY Why SPR? + Cart Icon visible on mobile! */
  .fk-header-actions {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    margin-left: 0 !important;
    flex-shrink: 0 !important;
  }
  .fk-header-actions .my-orders-btn,
  .fk-header-actions .voice-nav-btn,
  .fk-header-actions .qr-hub-btn,
  .fk-header-actions .fk-dropdown {
    display: none !important;
  }
  .fk-header-actions .why-spr-nav-btn {
    display: inline-flex !important;
    align-items: center !important;
    gap: 3px !important;
    padding: 5px 8px !important;
    font-size: 11px !important;
    border-radius: 16px !important;
    white-space: nowrap !important;
    height: 32px !important;
  }
  .fk-header-actions .fk-cart-btn {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    padding: 5px 9px !important;
    height: 34px !important;
    border-radius: 8px !important;
    background: rgba(255, 255, 255, 0.2) !important;
    border: 1px solid rgba(255, 255, 255, 0.35) !important;
    gap: 0 !important;
  }
  .fk-header-actions .fk-cart-btn .cart-text {
    display: none !important;
  }

  /* --- C. Prominent Rounded Mobile Search Bar (Matches IMAGE 3) --- */
  .mobile-search-bar-wrap {
    display: block !important;
    background: transparent !important;
    padding: 2px 10px 10px 10px !important;
    width: 100% !important;
    box-sizing: border-box !important;
  }
  .mobile-search-box {
    display: flex !important;
    align-items: center !important;
    background: #ffffff !important;
    border-radius: 10px !important;
    padding: 0 10px !important;
    height: 42px !important;
    gap: 6px !important;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12) !important;
    border: 1.5px solid rgba(255, 255, 255, 0.9) !important;
  }
  .mobile-search-box input {
    flex: 1 1 auto !important;
    min-width: 0 !important;
    font-size: 13.5px !important;
    padding: 0 4px !important;
    color: #1e293b !important;
  }
  .mobile-search-clear {
    background: #e2e8f0;
    border: none;
    border-radius: 50%;
    width: 20px;
    height: 20px;
    font-size: 11px;
    color: #334155;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .mobile-mic-btn,
  .mobile-qr-btn {
    background: #f1f5f9 !important;
    border: none !important;
    border-radius: 8px !important;
    width: 30px !important;
    height: 30px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
    padding: 0 !important;
    cursor: pointer !important;
    flex-shrink: 0 !important;
  }

  /* --- D. Horizontally Scrollable Category Strip (Matches IMAGE 3 Icon Tabs) --- */
  .fk-category-bar {
    background: #ffffff !important;
    border-bottom: 1px solid #e2e8f0 !important;
    box-shadow: 0 2px 6px rgba(0,0,0,0.05) !important;
    overflow-x: auto !important;
    overflow-y: hidden !important;
    -webkit-overflow-scrolling: touch !important;
    scrollbar-width: none !important;
    width: 100% !important;
  }
  .fk-category-bar::-webkit-scrollbar {
    display: none !important;
  }
  .category-bar-inner {
    display: flex !important;
    flex-wrap: nowrap !important;
    gap: 4px !important;
    padding: 8px 8px 0 8px !important;
    width: max-content !important;
    min-width: 100% !important;
    justify-content: flex-start !important;
  }
  .category-item {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    min-width: 72px !important;
    padding: 4px 8px 8px 8px !important;
    gap: 4px !important;
    border-bottom: 3px solid transparent !important;
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #475569 !important;
    white-space: nowrap !important;
    transition: color 0.15s, border-color 0.15s !important;
  }
  .category-item.active {
    color: #103B2B !important;
    font-weight: 800 !important;
    border-bottom-color: #103B2B !important;
  }
  .category-item .cat-icon {
    width: 38px !important;
    height: 38px !important;
    border-radius: 12px !important;
    background: #f0fdf4 !important;
    border: 1px solid #dcfce7 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 20px !important;
  }
  .category-item.active .cat-icon {
    background: #103B2B !important;
    border-color: #fbc02d !important;
    box-shadow: 0 2px 8px rgba(16, 59, 43, 0.25) !important;
  }

  /* --- E. Homepage Promotional Hero Banner (Fixes IMAGE 2 squished buttons!) --- */
  .main-container {
    padding-top: 8px !important;
    padding-bottom: 12px !important;
  }
  .hero-slider {
    border-radius: 14px !important;
    margin: 2px 0 10px 0 !important;
    overflow: hidden !important;
    box-shadow: 0 4px 16px rgba(16, 59, 43, 0.18) !important;
  }
  .hero-slider .slide {
    display: flex !important;
    flex-direction: column !important;
    padding: 16px 14px 28px 14px !important;
    gap: 10px !important;
    min-height: auto !important;
    position: relative !important;
    box-sizing: border-box !important;
  }
  .hero-slider .slide-content {
    width: 100% !important;
    max-width: 100% !important;
    z-index: 2 !important;
  }
  .hero-slider .slide-badge {
    font-size: 10px !important;
    padding: 4px 10px !important;
    border-radius: 20px !important;
    display: inline-block !important;
    margin-bottom: 6px !important;
  }
  .hero-slider .slide-content h2 {
    font-size: 22px !important;
    line-height: 1.15 !important;
    margin: 0 0 6px 0 !important;
    padding-right: 92px !important;
  }
  .hero-slider .slide-slogan {
    font-size: 12.5px !important;
    line-height: 1.4 !important;
    margin: 0 0 10px 0 !important;
    padding-right: 92px !important;
  }
  .hero-slider .slide-visual {
    position: absolute !important;
    top: 14px !important;
    right: 12px !important;
    width: 84px !important;
    height: 84px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    z-index: 1 !important;
  }
  .hero-slider .slide-visual img {
    max-height: 80px !important;
    max-width: 84px !important;
    width: auto !important;
    object-fit: contain !important;
  }
  .hero-slider .slide-highlights {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 6px !important;
    margin-bottom: 12px !important;
  }
  .hero-slider .slide-highlights span {
    background: rgba(255, 255, 255, 0.14) !important;
    border: 1px solid rgba(255, 255, 255, 0.22) !important;
    padding: 4px 8px !important;
    border-radius: 16px !important;
    font-size: 10.5px !important;
    font-weight: 600 !important;
    white-space: nowrap !important;
  }
  /* Clean 2-col + full-width stacked CTA buttons (NO tall vertical towers!) */
  .hero-slider .slide-actions {
    display: grid !important;
    grid-template-columns: 1fr 1fr !important;
    gap: 8px !important;
    width: 100% !important;
  }
  .hero-slider .slide-actions .btn {
    padding: 10px 8px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    border-radius: 8px !important;
    text-align: center !important;
    justify-content: center !important;
    width: 100% !important;
    white-space: normal !important;
    line-height: 1.25 !important;
    margin: 0 !important;
  }
  .hero-slider .slide-actions .btn-warning-gold,
  .hero-slider .slide-actions .btn:only-child {
    grid-column: 1 / -1 !important;
  }
  /* Sleek pill pagination dots like IMAGE 3 */
  .hero-slider .slider-dots {
    bottom: 8px !important;
    gap: 5px !important;
  }
  .hero-slider .slider-dots .dot {
    width: 7px !important;
    height: 5px !important;
    border-radius: 4px !important;
    transition: width 0.25s ease !important;
  }
  .hero-slider .slider-dots .dot.active {
    width: 22px !important;
    background: #fbc02d !important;
  }

  /* --- F. Deal of the Day Card --- */
  .deal-strip {
    border-radius: 12px !important;
    padding: 10px 12px !important;
    margin: 8px 0 !important;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06) !important;
    border: 1px solid #e2e8f0 !important;
  }
  .deal-trust-badges {
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 6px !important;
  }

  /* --- G. 15-Minute Advantage 3-Card Row (Matches IMAGE 3 3-col strip) --- */
  .instant-advantage {
    border-radius: 12px !important;
    padding: 12px 10px !important;
    margin: 8px 0 10px 0 !important;
  }
  .advantage-header h3 {
    font-size: 15px !important;
    margin-bottom: 3px !important;
  }
  .advantage-header p {
    font-size: 11px !important;
  }
  .advantage-grid {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 6px !important;
  }
  .adv-card {
    background: #f8fafc !important;
    border: 1px solid #e2e8f0 !important;
    border-radius: 10px !important;
    padding: 10px 6px !important;
    text-align: center !important;
  }
  .adv-card strong {
    font-size: 11px !important;
    display: block !important;
    line-height: 1.25 !important;
  }
  .adv-card span {
    font-size: 9.5px !important;
    display: block !important;
    margin-top: 2px !important;
  }

  /* --- H. Sticky Mobile Sort & Filter Bar --- */
  .mobile-filter-bar {
    top: 104px !important;
    border-radius: 10px !important;
    margin: 6px 0 8px 0 !important;
    overflow: hidden !important;
  }

  /* --- I. Crisp 2-Column Flipkart Mobile Product Grid --- */
  .product-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
    padding: 2px 0 8px 0 !important;
    background: transparent !important;
    width: 100% !important;
    box-sizing: border-box !important;
  }
  .product-card {
    padding: 10px 8px !important;
    border-radius: 12px !important;
    border: 1px solid #e2e8f0 !important;
    background: #ffffff !important;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04) !important;
    min-width: 0 !important;
    overflow: hidden !important;
  }
  .prod-img-wrap {
    height: 124px !important;
    margin-bottom: 6px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
  }
  .prod-img-wrap img {
    max-height: 118px !important;
    max-width: 100% !important;
    width: auto !important;
    object-fit: contain !important;
  }
  .prod-title {
    font-size: 12px !important;
    font-weight: 700 !important;
    line-height: 1.3 !important;
    margin: 0 0 2px 0 !important;
    display: -webkit-box !important;
    -webkit-line-clamp: 2 !important;
    -webkit-box-orient: vertical !important;
    overflow: hidden !important;
    min-height: 31px !important;
  }
  .prod-telugu {
    font-size: 10px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    margin-bottom: 4px !important;
  }
  .rating-row {
    display: flex !important;
    align-items: center !important;
    flex-wrap: nowrap !important;
    gap: 4px !important;
    margin: 3px 0 !important;
    overflow: hidden !important;
  }
  .spr-assured-pill.assured-logo {
    display: none !important;
  }
  .pricing-row {
    display: flex !important;
    align-items: baseline !important;
    flex-wrap: wrap !important;
    gap: 4px !important;
    margin: 4px 0 2px 0 !important;
  }
  .final-price {
    font-size: 15px !important;
    font-weight: 800 !important;
  }
  .mrp-strikethrough {
    font-size: 11px !important;
  }
  .discount-tag {
    font-size: 10.5px !important;
    font-weight: 700 !important;
  }
  .delivery-text {
    font-size: 10px !important;
    margin-bottom: 4px !important;
  }
  .prod-bullets {
    font-size: 10px !important;
    line-height: 1.3 !important;
    margin: 4px 0 8px 0 !important;
    padding-left: 0 !important;
  }
  .prod-bullets li {
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }
  .card-actions {
    display: grid !important;
    grid-template-columns: 1fr !important;
    gap: 5px !important;
    margin-top: auto !important;
  }
  .card-actions .btn {
    width: 100% !important;
    padding: 8px 4px !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    border-radius: 6px !important;
    margin: 0 !important;
    text-align: center !important;
    white-space: nowrap !important;
  }

  /* --- J. Full-Page Cart Screen on Mobile --- */
  .cart-drawer.active {
    position: fixed !important;
    inset: 0 !important;
    width: 100vw !important;
    max-width: 100vw !important;
    height: 100vh !important;
    height: 100dvh !important;
    max-height: 100dvh !important;
    border-radius: 0 !important;
    box-shadow: none !important;
  }
  .cart-drawer .drawer-header {
    background: #103B2B !important;
    border-bottom: 2px solid #fbc02d !important;
    padding: 12px 14px !important;
  }
  .cart-back-btn {
    display: inline-flex !important;
  }
  .cart-drawer .cart-summary-footer {
    padding-bottom: calc(14px + env(safe-area-inset-bottom, 0px)) !important;
  }

  /* --- K. Always-Visible 4 Floating Action Buttons (Zero Clipping!) --- */
  .floating-action-bar {
    position: fixed !important;
    right: 10px !important;
    bottom: calc(74px + env(safe-area-inset-bottom, 0px)) !important;
    gap: 8px !important;
    z-index: 9500 !important;
    max-width: calc(100vw - 20px) !important;
  }
  .floating-action-bar .fab-btn {
    width: auto !important;
    min-width: 44px !important;
    height: 40px !important;
    border-radius: 22px !important;
    padding: 0 11px 0 9px !important;
    gap: 5px !important;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.28) !important;
    border: 1.5px solid rgba(255, 255, 255, 0.85) !important;
  }
  .floating-action-bar .fab-icon {
    font-size: 17px !important;
    line-height: 1 !important;
  }
  .floating-action-bar .fab-mini-label {
    display: inline-block !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #ffffff !important;
    letter-spacing: 0.1px !important;
    white-space: nowrap !important;
  }
  .floating-action-bar .fab-tooltip {
    display: none !important;
  }
  .floating-action-bar .fab-badge {
    top: -5px !important;
    right: -4px !important;
  }

  /* --- L. Flipkart-Style Mobile Bottom Navigation Bar (Matches IMAGE 3!) --- */
  .mobile-bottom-nav {
    display: grid !important;
    grid-template-columns: repeat(4, 1fr) !important;
    position: fixed !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    width: 100% !important;
    max-width: 100vw !important;
    background: #ffffff !important;
    border-top: 1px solid #e2e8f0 !important;
    box-shadow: 0 -2px 12px rgba(0, 0, 0, 0.08) !important;
    padding: 6px 4px calc(6px + env(safe-area-inset-bottom, 0px)) 4px !important;
    z-index: 9400 !important;
  }
  .mbn-item {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 2px !important;
    background: none !important;
    border: none !important;
    color: #64748b !important;
    font-size: 10.5px !important;
    font-weight: 700 !important;
    cursor: pointer !important;
    padding: 2px 0 !important;
  }
  .mbn-item.active {
    color: #2874f0 !important;
  }
  .mbn-icon {
    font-size: 19px !important;
    line-height: 1.1 !important;
  }
  .mbn-icon-wrap {
    position: relative !important;
    display: inline-flex !important;
  }
  .mbn-cart-badge {
    position: absolute !important;
    top: -4px !important;
    right: -10px !important;
    background: #ef4444 !important;
    color: #ffffff !important;
    font-size: 9.5px !important;
    font-weight: 800 !important;
    min-width: 16px !important;
    height: 16px !important;
    border-radius: 10px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    padding: 0 4px !important;
  }

  /* --- M. Customer Reviews Section Mobile Readability --- */
  .reviews-section {
    border-radius: 12px !important;
    margin: 10px 0 !important;
    padding: 16px 12px !important;
  }
  .reviews-header h3 {
    font-size: 16px !important;
    line-height: 1.3 !important;
  }
  .review-box {
    border-radius: 10px !important;
    padding: 12px !important;
  }

  /* --- N. Full-Page Modals Mobile Dynamic Viewport Height --- */
  .modal-overlay.full-page-modal,
  .full-page-modal .spr-fullpage-view,
  .full-page-modal .full-page-card,
  #aiChatDrawer.full-page-ai-studio {
    height: 100dvh !important;
    max-height: 100dvh !important;
  }
  .spr-fullpage-header {
    padding: 0 10px !important;
    height: 56px !important;
    min-height: 56px !important;
  }
  .spr-fullpage-logo {
    height: 30px !important;
    max-height: 30px !important;
  }
  .spr-fullpage-back-btn span {
    display: inline !important;
    font-size: 12px !important;
  }
}

/* Ultra-narrow screens (<= 330px): adapt product grid to 1 column cleanly */
@media (max-width: 330px) {
  .product-grid {
    grid-template-columns: 1fr !important;
  }
}
"""

css = css + "\n" + mobile_redesign_css
with open('website/styles.css', 'w', encoding='utf-8') as f:
    f.write(css)
print("Updated website/styles.css with Master Mobile Redesign V2!")


# ==============================================================================
# 3. UPDATE website/app.js
# ==============================================================================
with open('website/app.js', 'r', encoding='utf-8') as f:
    js = f.read()

# 3a. Fix filterByCategory active highlight for all categories including combos & b2b
old_filter_match = "const match = items.find(el => el.textContent.toLowerCase().includes(cat === 'dosa-mix' ? 'dosa' : cat));"
new_filter_match = """const match = items.find(el => el.getAttribute("data-cat") === cat || el.textContent.toLowerCase().includes(cat === 'dosa-mix' ? 'dosa' : (cat === 'b2b' ? 'wholesale' : (cat === 'combos' ? 'combo' : cat))));"""
if old_filter_match in js:
    js = js.replace(old_filter_match, new_filter_match, 1)
    print("Fixed filterByCategory active highlight!")

# 3b. Update updateCartBadge to sync header badge, cart title, fullpage product cart count, and mobile bottom nav badge
old_update_badge = '''function updateCartBadge() {
  const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById("cartBadge");
  badge.textContent = count;
  badge.style.display = count > 0 ? "block" : "none";
  document.getElementById("cartCountTitle").textContent = count;
}'''
new_update_badge = '''function updateCartBadge() {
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
}'''
if old_update_badge in js:
    js = js.replace(old_update_badge, new_update_badge, 1)
    print("Updated updateCartBadge!")

# 3c. Update renderCartDrawer, openCartDrawer, closeCartDrawer with price breakdown + history routing
old_cart_tail = '''  const savings = totalMrp - finalTotal;
  document.getElementById("cartTotalAmount").textContent = `₹${finalTotal}`;
  document.getElementById("cartSavingsAmount").textContent = `₹${savings}`;
}

function openCartDrawer() {
  renderCartDrawer();
  document.getElementById("cartDrawerOverlay").classList.add("active");
  document.getElementById("cartDrawer").classList.add("active");
}

function closeCartDrawer() {
  document.getElementById("cartDrawerOverlay").classList.remove("active");
  document.getElementById("cartDrawer").classList.remove("active");
}'''

new_cart_tail = '''  const savings = totalMrp - finalTotal;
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
}'''

if old_cart_tail in js:
    js = js.replace(old_cart_tail, new_cart_tail, 1)
    print("Updated renderCartDrawer, openCartDrawer, and closeCartDrawer!")

# 3d. Update openContactChooser(mode) for dedicated Direct Call vs WhatsApp Full-Page Screens + History Routing
old_cc_fn_start = js.find('function openContactChooser(mode) {')
old_cc_fn_end = js.find('// --- Intelligent AI Chatbot Engine ---', old_cc_fn_start)
if old_cc_fn_start != -1 and old_cc_fn_end != -1:
    new_cc_fn = '''function openContactChooser(mode, skipHistory) {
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

'''
    js = js[:old_cc_fn_start] + new_cc_fn + js[old_cc_fn_end:]
    print("Updated openContactChooser with dedicated Direct Call and WhatsApp pages!")

# 3e. Update toggleAiChat, handleAiSend (typing indicator), and toggleVoiceAgent (history routing)
old_toggle_ai = '''function toggleAiChat() {
  const drawer = document.getElementById("aiChatDrawer");
  if (!drawer) return;
  state.chatOpen = !state.chatOpen;
  drawer.classList.toggle("active", state.chatOpen);
  if (state.chatOpen) {
    document.body.style.overflow = "hidden";
    renderAiChat();
    setTimeout(() => {
      document.getElementById("aiUserInput")?.focus();
    }, 200);
  } else {
    if (typeof safeRestoreBodyScroll === "function") safeRestoreBodyScroll();
  }
}'''
new_toggle_ai = '''function toggleAiChat(forceState, skipHistory) {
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
}'''
if old_toggle_ai in js:
    js = js.replace(old_toggle_ai, new_toggle_ai, 1)
    print("Updated toggleAiChat with history routing!")

old_handle_send = '''function handleAiSend() {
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

  setTimeout(() => {
    const botReply = generateAiBotResponse(text);
    state.chatMessages.push({
      sender: "bot",
      time: "Just now",
      text: botReply.text,
      actionBtn: botReply.actionBtn
    });
    renderAiChat();
  }, 400);
}'''
new_handle_send = '''function handleAiSend() {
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
}'''
if old_handle_send in js:
    js = js.replace(old_handle_send, new_handle_send, 1)
    print("Added typing indicator animation to handleAiSend!")

old_toggle_voice = '''function toggleVoiceAgent() {
  const modal = document.getElementById("voiceAgentModal");
  if (!modal) return;
  voiceState.isOpen = !voiceState.isOpen;
  modal.classList.toggle("active", voiceState.isOpen);

  if (voiceState.isOpen) {
    document.body.style.overflow = "hidden";
  } else {
    stopVoiceListening();
    stopVoiceSpeaking();
    if (typeof safeRestoreBodyScroll === "function") safeRestoreBodyScroll();
  }
}'''
new_toggle_voice = '''function toggleVoiceAgent(forceState, skipHistory) {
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
}'''
if old_toggle_voice in js:
    js = js.replace(old_toggle_voice, new_toggle_voice, 1)
    print("Updated toggleVoiceAgent with history routing!")

# 3f. Hook openProductQuickview, openAboutModal, openContactModal, openPolicyModal to push history state
js = js.replace(
    'document.getElementById("productModal").classList.add("active");\n  document.body.style.overflow = "hidden";',
    'document.getElementById("productModal").classList.add("active");\n  document.body.style.overflow = "hidden";\n  if (typeof sprPushPageState === "function") sprPushPageState("product");',
    1
)
js = js.replace(
    'function openAboutModal() {\n  const m = document.getElementById("aboutUsModal");\n  if (m) m.classList.add("active");\n}',
    'function openAboutModal(skipHistory) {\n  const m = document.getElementById("aboutUsModal");\n  if (m) m.classList.add("active");\n  document.body.style.overflow = "hidden";\n  if (!skipHistory && typeof sprPushPageState === "function") sprPushPageState("about");\n}',
    1
)
js = js.replace(
    'function openPolicyModal(tab) {\n  document.getElementById("policyModal")?.classList.add("active");\n  switchPolicyTab(tab);\n}',
    'function openPolicyModal(tab, skipHistory) {\n  document.getElementById("policyModal")?.classList.add("active");\n  document.body.style.overflow = "hidden";\n  switchPolicyTab(tab);\n  if (!skipHistory && typeof sprPushPageState === "function") sprPushPageState("policies");\n}',
    1
)

# 3g. Enhance handleMobileSearch to toggle clear button + add clearMobileSearch, mobileNavHome, mobileNavCategories, voice history, and Full-Page Browser Back Router
if "function sprPushPageState(" not in js:
    router_and_helpers = '''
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
  sprCloseAllFullPages();
  if (targetView === "voice-ai") toggleVoiceAgent(true, true);
  else if (targetView === "ai-assistant") toggleAiChat(true, true);
  else if (targetView === "direct-call") openContactChooser("call", true);
  else if (targetView === "whatsapp") openContactChooser("whatsapp", true);
  else if (targetView === "cart") openCartDrawer(true);
  else if (targetView === "about") openAboutModal(true);
  else if (targetView === "policies") openPolicyModal("terms", true);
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
  const catBar = document.querySelector(".fk-category-bar");
  if (catBar) {
    catBar.scrollIntoView({ behavior: "smooth", block: "center" });
  } else if (typeof openMobileFilterDrawer === "function") {
    openMobileFilterDrawer();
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
        <div style="color:#334155;margin-top:3px;line-height:1.45;">🤖 ${item.a.replace(/\\*\\*(.*?)\\*\\*/g, "<strong>$1</strong>").substring(0, 220)}${item.a.length > 220 ? "..." : ""}</div>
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
'''
    js = js + "\n" + router_and_helpers
    print("Appended Full-Page Browser Back Router, Mobile Nav Helpers & Voice History to website/app.js!")

with open('website/app.js', 'w', encoding='utf-8') as f:
    f.write(js)
print("Saved website/app.js!")
