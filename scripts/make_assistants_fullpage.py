# -*- coding: utf-8 -*-
"""
Script to transform:
1. Voice AI (#voiceAgentModal) -> Full Page View (100vw x 100vh)
2. Direct Call / WhatsApp Us (#contactChooserModal) -> Full Page View (100vw x 100vh)
3. AI Assistant (#aiChatDrawer) -> Full Page Studio (100vw x 100vh)
"""

with open('website/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# ------------------------------------------------------------------------------
# 1. Update contactChooserModal to Full-Page View
# ------------------------------------------------------------------------------
old_chooser = '''  <!-- Real-Time Floating Quick Contact Chooser Modal (Direct Lines with Owner Numbers) -->
  <div class="modal-overlay" id="contactChooserModal">
    <div class="modal-card contact-chooser-card">
      <button class="modal-close" onclick="closeModal('contactChooserModal')">✕</button>
      <h3 id="chooserTitle">Connect with S.P.R. Siri Dhanya</h3>
      <p style="font-size: 12px; color: #666; margin-bottom: 14px;">Select which official line you want to connect with:</p>

      <div class="chooser-options-grid">
        <a id="chooserLine1" href="#" target="_blank" class="chooser-card">
          <div class="chooser-icon">📱</div>
          <div class="chooser-info">
            <strong class="chooser-name">Primary Mobile Line</strong>
            <span class="chooser-number">+91 8121158817</span>
            <span class="chooser-sub">Direct Calls & WhatsApp Orders</span>
          </div>
        </a>

        <a id="chooserLine2" href="#" target="_blank" class="chooser-card">
          <div class="chooser-icon">📱</div>
          <div class="chooser-info">
            <strong class="chooser-name">Management Helpline</strong>
            <span class="chooser-number">+91 94413 93817</span>
            <span class="chooser-sub">Factory Desk & Customer Care</span>
          </div>
        </a>
      </div>
    </div>
  </div>'''

new_chooser = '''  <!-- Full-Page Direct Call & WhatsApp Helpline Desk -->
  <div class="modal-overlay full-page-modal" id="contactChooserModal">
    <div class="modal-card full-page-card spr-fullpage-view">
      <!-- Full Page Header Bar -->
      <div class="spr-fullpage-header">
        <div class="spr-fullpage-header-left">
          <button class="spr-fullpage-back-btn" onclick="closeModal('contactChooserModal')">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            <span>Back to Store</span>
          </button>
          <img src="assets/siri_dhanya_official_logo.png" alt="S.P.R. Siri Dhanya" class="spr-fullpage-logo" height="38" style="height: 38px !important; max-height: 38px !important; width: auto !important; max-width: 120px !important; object-fit: contain !important; background: #ffffff !important; padding: 2px 6px !important; border-radius: 4px !important; display: inline-block !important;">
          <div class="spr-fullpage-header-titles">
            <div class="spr-fullpage-title" id="chooserHeaderTitle">DIRECT CALL &amp; WHATSAPP DESK</div>
            <div class="spr-fullpage-subtitle">Official Management &amp; Factory Lines • Instant Support</div>
          </div>
        </div>
        <div class="spr-fullpage-header-right">
          <button class="spr-fullpage-close-btn" onclick="closeModal('contactChooserModal')" title="Close Contact Desk">✕</button>
        </div>
      </div>

      <!-- Full Page Scrollable Body -->
      <div class="spr-fullpage-body">
        <div class="spr-fullpage-container" style="max-width: 1050px;">
          <div class="spr-fullpage-hero">
            <h2 id="chooserHeroTitle">Official Direct Helpline &amp; WhatsApp Order Desk</h2>
            <p class="hero-subtitle">సంప్రదాయ పోషణ – ఆధునిక సౌలభ్యం | ప్రతి గింజలో ఆరోగ్యం</p>
            <p class="hero-desc" id="chooserHeroDesc">
              Connect directly with S.P.R. Siri Dhanya factory management, sales executives, and dispatch team. Choose your preferred line below for instant phone call or WhatsApp message.
            </p>
          </div>

          <!-- 4 Full-Width Contact Cards -->
          <div class="spr-fullpage-contact-grid" style="grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));">
            <!-- Line 1: Primary Mobile Line -->
            <div class="spr-contact-card" style="border-top: 4px solid #103B2B;">
              <div class="spr-contact-card-icon">📞</div>
              <h4>Primary Mobile &amp; WhatsApp Line</h4>
              <p style="font-size: 17px; font-weight: 800; color: #103B2B; margin: 4px 0 8px;">+91 8121158817</p>
              <p><strong>Department:</strong> General Management &amp; Live Orders</p>
              <p>Direct assistance for all customer orders, delivery tracking, and payments.</p>
              <div style="display: flex; gap: 8px; margin-top: 14px;">
                <a id="chooserLine1" href="tel:8121158817" class="btn btn-primary" style="flex: 1; text-align: center; justify-content: center; padding: 10px;">📞 Call Line</a>
                <a href="https://wa.me/918121158817?text=Hello%20SPR%20Siri%20Dhanya" target="_blank" class="btn btn-whatsapp" style="flex: 1; text-align: center; justify-content: center; padding: 10px;">💬 WhatsApp</a>
              </div>
            </div>

            <!-- Line 2: Management Helpline -->
            <div class="spr-contact-card" style="border-top: 4px solid #fbc02d;">
              <div class="spr-contact-card-icon">🏭</div>
              <h4>Management Helpline &amp; Factory Desk</h4>
              <p style="font-size: 17px; font-weight: 800; color: #103B2B; margin: 4px 0 8px;">+91 94413 93817</p>
              <p><strong>Department:</strong> Stone-Milling Factory Operations &amp; Quality</p>
              <p>Direct connection with our Kamepalli plant supervisor and customer care.</p>
              <div style="display: flex; gap: 8px; margin-top: 14px;">
                <a id="chooserLine2" href="tel:9441393817" class="btn btn-primary" style="flex: 1; text-align: center; justify-content: center; padding: 10px;">📞 Call Line</a>
                <a href="https://wa.me/919441393817?text=Hello%20SPR%20Siri%20Dhanya" target="_blank" class="btn btn-whatsapp" style="flex: 1; text-align: center; justify-content: center; padding: 10px;">💬 WhatsApp</a>
              </div>
            </div>

            <!-- Line 3: Supermarket B2B Line -->
            <div class="spr-contact-card" style="border-top: 4px solid #2874f0;">
              <div class="spr-contact-card-icon">🤝</div>
              <h4>B2B Supermarket Distribution Line</h4>
              <p style="font-size: 17px; font-weight: 800; color: #103B2B; margin: 4px 0 8px;">+91 9492468817</p>
              <p><strong>Department:</strong> Wholesale, Retail Dealership &amp; Supermarket Supply</p>
              <p>Commercial pricing on Master Cartons (24 packs) with 20–25% retailer margin.</p>
              <div style="display: flex; gap: 8px; margin-top: 14px;">
                <a href="tel:9492468817" class="btn btn-primary" style="flex: 1; text-align: center; justify-content: center; padding: 10px;">📞 Call B2B</a>
                <a href="https://wa.me/919492468817?text=Hello%20SPR%20Siri%20Dhanya%20B2B" target="_blank" class="btn btn-whatsapp" style="flex: 1; text-align: center; justify-content: center; padding: 10px;">💬 WhatsApp</a>
              </div>
            </div>

            <!-- Card 4: Official Email & Address -->
            <div class="spr-contact-card" style="border-top: 4px solid #8C2D19;">
              <div class="spr-contact-card-icon">📍</div>
              <h4>Official Support Email &amp; Address</h4>
              <p style="font-size: 14px; font-weight: 700; color: #103B2B; margin: 4px 0 4px;">sprsiridhanya6@gmail.com</p>
              <p style="font-size: 12px; line-height: 1.5; margin: 0 0 10px;">
                Door 203/6-1B, Flat 63 Sri Sai Balaji Nagar, Santhamaguluru X Road, Kamepalli, Bapatla District, AP - 523302.
              </p>
              <div style="display: flex; gap: 8px;">
                <a href="mailto:sprsiridhanya6@gmail.com" class="btn btn-secondary" style="flex: 1; text-align: center; justify-content: center; padding: 10px;">✉️ Email Us</a>
                <a href="https://www.google.com/maps?q=16.119861,79.923722" target="_blank" class="btn btn-secondary" style="flex: 1; text-align: center; justify-content: center; padding: 10px;">🗺️ Google Maps</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>'''

if old_chooser in html:
    html = html.replace(old_chooser, new_chooser, 1)
    print("Replaced contactChooserModal with full-page version!")
else:
    print("Searching contactChooserModal via index...")
    c_idx = html.find('id="contactChooserModal"')
    if c_idx != -1:
        div_start = html.rfind('<div class="modal-overlay', 0, c_idx)
        div_end = html.find('<!-- Real-Time AI Chatbot Drawer -->', c_idx)
        if div_start != -1 and div_end != -1:
            html = html[:div_start] + new_chooser + "\n\n  " + html[div_end:]
            print("Substituted contactChooserModal successfully!")

# ------------------------------------------------------------------------------
# 2. Update aiChatDrawer to Full-Page Studio
# ------------------------------------------------------------------------------
ai_idx = html.find('id="aiChatDrawer"')
if ai_idx != -1:
    div_start = html.rfind('<div class="ai-chat-drawer"', 0, ai_idx)
    div_end = html.find('<!-- Customer "My Orders"', ai_idx)
    if div_start != -1 and div_end != -1:
        new_ai_drawer = '''<!-- Full-Page Siri Dhanya AI Assistant Studio -->
  <div class="ai-chat-drawer full-page-ai-studio" id="aiChatDrawer">
    <!-- Full Page Header Bar -->
    <div class="spr-fullpage-header">
      <div class="spr-fullpage-header-left">
        <button class="spr-fullpage-back-btn" onclick="toggleAiChat()">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          <span>Back to Store</span>
        </button>
        <img src="assets/siri_dhanya_official_logo.png" alt="S.P.R. Siri Dhanya" class="spr-fullpage-logo" height="38" style="height: 38px !important; max-height: 38px !important; width: auto !important; max-width: 120px !important; object-fit: contain !important; background: #ffffff !important; padding: 2px 6px !important; border-radius: 4px !important; display: inline-block !important;">
        <div class="spr-fullpage-header-titles">
          <div class="spr-fullpage-title">S.P.R. SIRI DHANYA — AI ASSISTANT</div>
          <div class="spr-fullpage-subtitle">24x7 Live Millet &amp; Health Advisor • Answers ANY Question in Telugu, English &amp; Hindi</div>
        </div>
      </div>
      <div class="spr-fullpage-header-right">
        <button class="spr-fullpage-close-btn" onclick="toggleAiChat()" title="Close AI Assistant">✕</button>
      </div>
    </div>

    <!-- Scrollable Messages Body -->
    <div class="ai-chat-body" id="aiChatMessages">
      <!-- AI messages populated dynamically -->
    </div>

    <!-- Quick Prompt Chips -->
    <div class="ai-quick-chips" id="aiQuickChips">
      <button class="chip" onclick="sendAiQuickPrompt('How to order step by step?')">🛒 How to Order Step-by-Step?</button>
      <button class="chip" onclick="sendAiQuickPrompt('What makes SPR Siri Dhanya special?')">🌟 What Makes SPR Special?</button>
      <button class="chip" onclick="sendAiQuickPrompt('What are your factory operations and how does it work?')">⚙️ Factory Operations &amp; Working</button>
      <button class="chip" onclick="sendAiQuickPrompt('Which millet is best for diabetes and sugar control?')">🌿 Diabetic Friendly Millets</button>
      <button class="chip" onclick="sendAiQuickPrompt('Show me the full price list of all items')">💰 Official Price List</button>
      <button class="chip" onclick="sendAiQuickPrompt('How to prepare instant dosa in 15 minutes?')">⏱️ 15-Min Recipe Guide</button>
      <button class="chip" onclick="sendAiQuickPrompt('I want to order the 5-in-1 Complete Health Combo')">🎁 5-in-1 Family Combo</button>
      <button class="chip" onclick="sendAiQuickPrompt('Track my order status')">🚚 Track Order Status</button>
      <button class="chip" onclick="sendAiQuickPrompt('Connect me with owner phone numbers')">📞 Factory Contacts &amp; WhatsApp</button>
    </div>

    <!-- AI Chat Input Bar -->
    <div class="ai-chat-input-bar">
      <input type="text" id="aiUserInput" placeholder="Ask ANY question in Telugu, English or Hindi..." onkeypress="handleAiKeyPress(event)">
      <button class="ai-send-btn" onclick="handleAiSend()">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="22" y1="2" x2="11" y2="13"></line>
          <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
        </svg>
      </button>
    </div>
  </div>'''
        html = html[:div_start] + new_ai_drawer + "\n\n  " + html[div_end:]
        print("Substituted aiChatDrawer with full-page studio successfully!")

# ------------------------------------------------------------------------------
# 3. Update voiceAgentModal to Full-Page View
# ------------------------------------------------------------------------------
v_idx = html.find('id="voiceAgentModal"')
if v_idx != -1:
    div_start = html.rfind('<div class="modal-overlay', 0, v_idx)
    div_end = html.find('<!-- ============================================== -->\n  <!-- 5. ADD KNOWLEDGE ARTICLE', v_idx)
    if div_end == -1:
        div_end = html.find('id="addKnowledgeArticleModal"', v_idx)
        div_end = html.rfind('<div class="modal-overlay', 0, div_end)
    
    if div_start != -1 and div_end != -1:
        new_voice_modal = '''<!-- Full-Page Universal Voice AI Assistant -->
  <div class="modal-overlay full-page-modal" id="voiceAgentModal">
    <div class="modal-card full-page-card spr-fullpage-view">
      <!-- Full Page Header Bar -->
      <div class="spr-fullpage-header">
        <div class="spr-fullpage-header-left">
          <button class="spr-fullpage-back-btn" onclick="toggleVoiceAgent()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            <span>Back to Store</span>
          </button>
          <img src="assets/siri_dhanya_official_logo.png" alt="S.P.R. Siri Dhanya" class="spr-fullpage-logo" height="38" style="height: 38px !important; max-height: 38px !important; width: auto !important; max-width: 120px !important; object-fit: contain !important; background: #ffffff !important; padding: 2px 6px !important; border-radius: 4px !important; display: inline-block !important;">
          <div class="spr-fullpage-header-titles">
            <div class="spr-fullpage-title">S.P.R. SIRI DHANYA — VOICE AI ASSISTANT</div>
            <div class="spr-fullpage-subtitle">Multilingual Customer Voice Executive • Telugu • English • Hindi</div>
          </div>
        </div>
        <div class="spr-fullpage-header-right">
          <button class="spr-fullpage-close-btn" onclick="toggleVoiceAgent()" title="Close Voice Agent">✕</button>
        </div>
      </div>

      <!-- Full Page Scrollable Body -->
      <div class="spr-fullpage-body">
        <div class="spr-fullpage-container" style="max-width: 950px;">
          <!-- Language Switcher Bar -->
          <div class="voice-lang-bar" style="margin-bottom: 16px;">
            <span style="font-size: 13px; font-weight: 700; color: #334155;">Voice Language:</span>
            <button class="lang-pill active" id="langPillTe" onclick="setVoiceLanguage('te-IN', this)">🌸 తెలుగు (Telugu)</button>
            <button class="lang-pill" id="langPillEn" onclick="setVoiceLanguage('en-IN', this)">🌐 English (Indian)</button>
            <button class="lang-pill" id="langPillHi" onclick="setVoiceLanguage('hi-IN', this)">🇮🇳 हिन्दी (Hindi)</button>
          </div>

          <!-- Smooth Female Voice Quality Strip -->
          <div class="voice-female-banner" style="margin-bottom: 20px;">
            <div class="female-badge-left">
              <span class="female-sparkle">🌸</span>
              <span class="female-label"><strong>Voice:</strong> Smooth &amp; Natural Female Voice (Crystal Clear Audio)</span>
            </div>
            <button type="button" class="btn-test-voice" onclick="testFemaleVoiceSample()" title="Listen to smooth female voice sample">
              🔊 Test Voice
            </button>
          </div>

          <!-- Interactive Soundwave Visualizer -->
          <div class="voice-visualizer-container" style="margin-bottom: 24px; padding: 24px 20px;">
            <div class="voice-wave-bars" id="voiceWaveBars">
              <div class="vbar"></div><div class="vbar"></div><div class="vbar"></div>
              <div class="vbar"></div><div class="vbar"></div><div class="vbar"></div>
              <div class="vbar"></div><div class="vbar"></div><div class="vbar"></div>
              <div class="vbar"></div><div class="vbar"></div><div class="vbar"></div>
            </div>
            <div class="voice-status-pill" id="voiceStatusPill" style="margin-top: 14px;">Ready. Tap Microphone &amp; Speak Naturally</div>
          </div>

          <!-- Live Transcripts & Response Conversation Area -->
          <div class="voice-dialog-box" style="margin-bottom: 24px; min-height: 180px; padding: 20px 24px;">
            <div class="voice-transcription-row" style="margin-bottom: 16px;">
              <span class="speaker-tag">👤 You Asked:</span>
              <p id="voiceUserTranscript" class="transcript-text" style="font-size: 15px; margin-top: 6px;">"Tap the microphone and ask any question about S.P.R. Siri Dhanya..."</p>
            </div>

            <div class="voice-response-row">
              <span class="speaker-tag bot-tag">🤖 Voice Agent:</span>
              <div id="voiceBotAnswer" class="response-text" style="font-size: 15px; line-height: 1.7; margin-top: 6px;">
                "నమస్కారం! నేను S.P.R. సిరిధాన్య వాయిస్ అసిస్టెంట్‌ని. మీరు రాగి, జొన్న, పెసర, కొర్ర దోశ మిక్స్, మల్టీ గ్రెయిన్ పిండి, ధరలు, 15 నిమిషాల్లో తయారీ, ఆరోగ్యం లేదా ఆర్డర్ల గురించి ఏదైనా అడగవచ్చు."
              </div>
            </div>
          </div>

          <!-- Voice Interaction Controls -->
          <div class="voice-controls-bar" style="margin-bottom: 24px;">
            <button class="btn btn-secondary btn-sm" onclick="stopVoiceSpeaking()">⏹️ Stop Voice</button>
            
            <!-- Big Central Microphone Button -->
            <button class="main-mic-btn" id="voiceMicBtn" onclick="toggleVoiceListening()" title="Start / Stop Speaking">
              <span class="mic-icon">🎙️</span>
            </button>

            <button class="btn btn-secondary btn-sm" onclick="replayVoiceAnswer()">🔁 Replay Answer</button>
          </div>

          <!-- Quick Voice Hint Chips -->
          <div class="voice-quick-hints" style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.03);">
            <div style="font-size: 13px; font-weight: 800; color: #103B2B; margin-bottom: 10px;">💡 Ask ANY Question (Voice or Chat):</div>
            <button onclick="askVoiceSample('డయాబెటిస్‌కు ఏది మంచిది?')">"డయాబెటిస్‌కు ఏది మంచిది?"</button>
            <button onclick="askVoiceSample('పిల్లలకు ఏ పిండి మంచిది?')">"పిల్లలకు ఏ పిండి మంచిది?"</button>
            <button onclick="askVoiceSample('500 గ్రాముల్లో ఎన్ని దోశలు వస్తాయి?')">"ఎన్ని దోశలు వస్తాయి?"</button>
            <button onclick="askVoiceSample('ఈ పిండితో ఇడ్లీ చేసుకోవచ్చా?')">"ఇడ్లీ చేసుకోవచ్చా?"</button>
            <button onclick="askVoiceSample('15 నిమిషాల్లో దోశ ఎలా చేయాలి?')">"15 నిమిషాల్లో దోశ ఎలా చేయాలి?"</button>
            <button onclick="askVoiceSample('క్యాష్ ఆన్ డెలివరీ ఉందా?')">"క్యాష్ ఆన్ డెలివరీ ఉందా?"</button>
            <button onclick="askVoiceSample('What is the price of 5-in-1 combo?')">"Price of 5-in-1 combo?"</button>
            <button onclick="askVoiceSample('What makes SPR Siri Dhanya special?')">"Why SPR special?"</button>
          </div>
        </div>
      </div>
    </div>
  </div>'''
        html = html[:div_start] + new_voice_modal + "\n\n  " + html[div_end:]
        print("Substituted voiceAgentModal with full-page version successfully!")

# ------------------------------------------------------------------------------
# 4. Update Critical Inline CSS in <head>
# ------------------------------------------------------------------------------
extra_fullpage_css = """
    /* Full-Page AI Assistant Studio */
    #aiChatDrawer.full-page-ai-studio,
    #aiChatDrawer {
      position: fixed !important;
      inset: 0 !important;
      width: 100vw !important;
      height: 100vh !important;
      max-height: 100vh !important;
      bottom: 0 !important;
      right: 0 !important;
      border-radius: 0 !important;
      border: none !important;
      background: #f8fafc !important;
      z-index: 10060 !important;
      display: none;
      flex-direction: column !important;
      overflow: hidden !important;
      box-shadow: none !important;
    }
    #aiChatDrawer.active {
      display: flex !important;
    }
    #aiChatDrawer .ai-chat-body {
      flex: 1 1 auto !important;
      overflow-y: auto !important;
      -webkit-overflow-scrolling: touch !important;
      padding: 24px 20px !important;
      background: #f8fafc !important;
      max-width: 960px !important;
      width: 100% !important;
      margin: 0 auto !important;
    }
    #aiChatDrawer .ai-quick-chips {
      max-width: 960px !important;
      width: 100% !important;
      margin: 0 auto !important;
      padding: 10px 20px !important;
      background: #ffffff !important;
      border-top: 1px solid #e2e8f0 !important;
    }
    #aiChatDrawer .ai-chat-input-bar {
      max-width: 960px !important;
      width: 100% !important;
      margin: 0 auto !important;
      padding: 14px 20px 24px !important;
      background: #ffffff !important;
    }
    /* Full-Page Voice Agent Overrides */
    #voiceAgentModal.full-page-modal .voice-agent-card {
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
      overflow: hidden !important;
      background: #f8fafc !important;
    }
    /* Full-Page Contact Chooser Overrides */
    #contactChooserModal.full-page-modal .contact-chooser-card {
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
      overflow: hidden !important;
      background: #f8fafc !important;
      text-align: left !important;
    }
"""

if '#aiChatDrawer.full-page-ai-studio' not in html:
    html = html.replace('</style>', extra_fullpage_css + '\n  </style>')
    print("Added full-page AI & Voice & Contact styles to critical <style>!")

with open('website/index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print("Saved website/index.html successfully!")
