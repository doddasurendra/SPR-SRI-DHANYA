# -*- coding: utf-8 -*-
with open('website/app.js', 'r', encoding='utf-8') as f:
    code = f.read()

# 1. Update openContactChooser
old_chooser = '''function openContactChooser(mode) {
  const modal = document.getElementById("contactChooserModal");
  const title = document.getElementById("chooserTitle");
  const line1 = document.getElementById("chooserLine1");
  const line2 = document.getElementById("chooserLine2");

  if (!modal) return;

  if (mode === "whatsapp") {
    if (title) title.textContent = "Connect on WhatsApp";
    if (line1) line1.href = "https://wa.me/918121158817?text=Hello%20SPR%20Siri%20Dhanya,%20I%20would%20like%20to%20order%20millet%20products.";
    if (line2) line2.href = "https://wa.me/919441393817?text=Hello%20SPR%20Siri%20Dhanya,%20I%20would%20like%20to%20order%20millet%20products.";
  } else {
    if (title) title.textContent = "Call S.P.R. Siri Dhanya";
    if (line1) line1.href = "tel:8121158817";
    if (line2) line2.href = "tel:9441393817";
  }

  modal.classList.add("active");
}'''

new_chooser = '''function openContactChooser(mode) {
  const modal = document.getElementById("contactChooserModal");
  const headerTitle = document.getElementById("chooserHeaderTitle");
  const heroTitle = document.getElementById("chooserHeroTitle");
  const heroDesc = document.getElementById("chooserHeroDesc");
  const line1 = document.getElementById("chooserLine1");
  const line2 = document.getElementById("chooserLine2");

  if (!modal) return;

  if (mode === "whatsapp") {
    if (headerTitle) headerTitle.textContent = "S.P.R. SIRI DHANYA — WHATSAPP ORDER DESK";
    if (heroTitle) heroTitle.textContent = "💬 Connect with Us on WhatsApp";
    if (heroDesc) heroDesc.textContent = "Chat directly with our factory management desk or dispatch team on WhatsApp for orders, delivery tracking, and inquiries.";
    if (line1) {
      line1.href = "https://wa.me/918121158817?text=Hello%20SPR%20Siri%20Dhanya,%20I%20would%20like%20to%20order%20millet%20products.";
      line1.textContent = "💬 WhatsApp Primary Line";
    }
    if (line2) {
      line2.href = "https://wa.me/919441393817?text=Hello%20SPR%20Siri%20Dhanya,%20I%20would%20like%20to%20order%20millet%20products.";
      line2.textContent = "💬 WhatsApp Factory Line";
    }
  } else {
    if (headerTitle) headerTitle.textContent = "S.P.R. SIRI DHANYA — DIRECT PHONE HELPLINE";
    if (heroTitle) heroTitle.textContent = "📞 Call S.P.R. Siri Dhanya Directly";
    if (heroDesc) heroDesc.textContent = "Speak directly with our management, factory supervisor, or wholesale dealership line for instant phone support.";
    if (line1) {
      line1.href = "tel:8121158817";
      line1.textContent = "📞 Call Primary Line";
    }
    if (line2) {
      line2.href = "tel:9441393817";
      line2.textContent = "📞 Call Factory Line";
    }
  }

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}'''

assert old_chooser in code, "old_chooser not found in app.js!"
code = code.replace(old_chooser, new_chooser, 1)
print("Updated openContactChooser in app.js")

# 2. Update toggleVoiceAgent to handle body scroll
old_toggle_voice = '''function toggleVoiceAgent() {
  const modal = document.getElementById("voiceAgentModal");
  if (!modal) return;
  voiceState.isOpen = !voiceState.isOpen;
  modal.classList.toggle("active", voiceState.isOpen);

  if (!voiceState.isOpen) {
    stopVoiceListening();
    stopVoiceSpeaking();
  }
}'''

new_toggle_voice = '''function toggleVoiceAgent() {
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

assert old_toggle_voice in code, "old_toggle_voice not found in app.js!"
code = code.replace(old_toggle_voice, new_toggle_voice, 1)
print("Updated toggleVoiceAgent in app.js")

# 3. Update toggleAiChat to handle body scroll
old_toggle_ai = '''function toggleAiChat() {
  const drawer = document.getElementById("aiChatDrawer");
  if (!drawer) return;
  state.chatOpen = !state.chatOpen;
  drawer.classList.toggle("active", state.chatOpen);
  if (state.chatOpen) {
    renderAiChat();
    setTimeout(() => {
      document.getElementById("aiUserInput")?.focus();
    }, 200);
  }
}'''

new_toggle_ai = '''function toggleAiChat() {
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

assert old_toggle_ai in code, "old_toggle_ai not found in app.js!"
code = code.replace(old_toggle_ai, new_toggle_ai, 1)
print("Updated toggleAiChat in app.js")

with open('website/app.js', 'w', encoding='utf-8') as f:
    f.write(code)

print("Saved website/app.js successfully!")
