# -*- coding: utf-8 -*-
import json

# 1. Update firebase.json
firebase_config = {
  "hosting": {
    "public": "website",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "headers": [
      {
        "source": "**/*.@(html|css|js)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "no-cache, no-store, must-revalidate"
          }
        ]
      }
    ]
  }
}

with open('firebase.json', 'w', encoding='utf-8') as f:
    json.dump(firebase_config, f, indent=2)
print("Updated firebase.json with Cache-Control headers!")

# 2. Update website/index.html
with open('website/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Update stylesheet link to add cache-busting version
html = html.replace('<link rel="stylesheet" href="styles.css">', '<link rel="stylesheet" href="styles.css?v=20261130_3">')
html = html.replace('<link rel="stylesheet" href="styles.css?v=20261130_2">', '<link rel="stylesheet" href="styles.css?v=20261130_3">')

# Update script tag to add cache-busting version
html = html.replace('<script src="app.js"></script>', '<script src="app.js?v=20261130_3"></script>')

# Embedded Critical Full-Page CSS to insert directly in <head>
critical_css = """
  <!-- CRITICAL INLINE STYLES FOR IMMERSIVE FULL-PAGE MODALS & LOGOS -->
  <style id="spr-critical-fullpage-styles">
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
    .spr-fullpage-header {
      height: 64px !important;
      min-height: 64px !important;
      background: #103B2B !important;
      color: #ffffff !important;
      padding: 0 24px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      border-bottom: 2px solid #fbc02d !important;
      flex-shrink: 0 !important;
      z-index: 100 !important;
      box-shadow: 0 2px 10px rgba(0,0,0,0.18) !important;
    }
    .spr-fullpage-header-left {
      display: flex !important;
      align-items: center !important;
      gap: 16px !important;
      min-width: 0 !important;
    }
    .spr-fullpage-back-btn {
      display: inline-flex !important;
      align-items: center !important;
      gap: 8px !important;
      background: rgba(255, 255, 255, 0.16) !important;
      border: 1px solid rgba(255, 255, 255, 0.35) !important;
      color: #ffffff !important;
      font-size: 13.5px !important;
      font-weight: 700 !important;
      padding: 7px 15px !important;
      border-radius: 20px !important;
      cursor: pointer !important;
      white-space: nowrap !important;
    }
    .spr-fullpage-back-btn:hover {
      background: #fbc02d !important;
      color: #103B2B !important;
      border-color: #fbc02d !important;
    }
    .spr-fullpage-logo {
      height: 38px !important;
      max-height: 38px !important;
      width: auto !important;
      max-width: 120px !important;
      object-fit: contain !important;
      background: #ffffff !important;
      padding: 2px 6px !important;
      border-radius: 4px !important;
      display: inline-block !important;
      flex-shrink: 0 !important;
    }
    .spr-fullpage-header-titles {
      display: flex !important;
      flex-direction: column !important;
      min-width: 0 !important;
    }
    .spr-fullpage-title {
      font-size: 16.5px !important;
      font-weight: 800 !important;
      letter-spacing: 0.5px !important;
      color: #ffffff !important;
      line-height: 1.2 !important;
      white-space: nowrap !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
    }
    .spr-fullpage-subtitle {
      font-size: 11.5px !important;
      color: #d1fae5 !important;
      font-weight: 500 !important;
      white-space: nowrap !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
    }
    .spr-fullpage-header-right {
      display: flex !important;
      align-items: center !important;
      gap: 12px !important;
      flex-shrink: 0 !important;
    }
    .spr-fullpage-close-btn {
      background: rgba(255, 255, 255, 0.15) !important;
      border: 1px solid rgba(255, 255, 255, 0.3) !important;
      color: #ffffff !important;
      width: 36px !important;
      height: 36px !important;
      border-radius: 50% !important;
      font-size: 18px !important;
      font-weight: 700 !important;
      cursor: pointer !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
    }
    .spr-fullpage-close-btn:hover {
      background: #ef4444 !important;
      border-color: #ef4444 !important;
      color: #ffffff !important;
    }
    .spr-fullpage-cart-btn {
      display: inline-flex !important;
      align-items: center !important;
      gap: 6px !important;
      background: #ff9f00 !important;
      color: #ffffff !important;
      border: none !important;
      font-size: 13px !important;
      font-weight: 700 !important;
      padding: 7px 16px !important;
      border-radius: 20px !important;
      cursor: pointer !important;
    }
    .spr-fullpage-body {
      flex: 1 1 auto !important;
      overflow-y: auto !important;
      -webkit-overflow-scrolling: touch !important;
      padding: 32px 24px 80px !important;
      background: #f8fafc !important;
    }
    .spr-fullpage-container {
      max-width: 1240px !important;
      margin: 0 auto !important;
    }
  </style>
"""

# Insert critical styles before </head> if not already present
if 'id="spr-critical-fullpage-styles"' not in html:
    html = html.replace('</head>', critical_css + '\n</head>')
    print("Inserted critical inline styles into <head>!")
else:
    print("Critical styles already in <head>!")

# Ensure each .spr-fullpage-logo has strict inline attributes
logo_img_old = '<img src="assets/brand_logo_clean.png" alt="S.P.R. Siri Dhanya" class="spr-fullpage-logo">'
logo_img_new = '<img src="assets/siri_dhanya_official_logo.png" alt="S.P.R. Siri Dhanya" class="spr-fullpage-logo" height="38" style="height: 38px !important; max-height: 38px !important; width: auto !important; max-width: 120px !important; object-fit: contain !important; background: #ffffff !important; padding: 2px 6px !important; border-radius: 4px !important; display: inline-block !important;">'

if logo_img_old in html:
    html = html.replace(logo_img_old, logo_img_new)
    print("Replaced all spr-fullpage-logo tags with strict inline dimensions!")
else:
    # Also check if any other variations exist
    import re
    html = re.sub(
        r'<img[^>]*class="[^"]*spr-fullpage-logo[^"]*"[^>]*>',
        logo_img_new,
        html
    )
    print("Regex replaced spr-fullpage-logo with strict inline attributes!")

with open('website/index.html', 'w', encoding='utf-8') as f:
    f.write(html)

print("Saved website/index.html successfully!")
