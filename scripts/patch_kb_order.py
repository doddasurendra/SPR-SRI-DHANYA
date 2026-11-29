import sys

with open('scripts/upgrade_rag_engine.py', 'r', encoding='utf-8') as f:
    code = f.read()

# 1. Update searchDynamicKnowledgeBase
old_kb_func = '''  // Search dynamic Knowledge Base articles added in Admin Portal
  searchDynamicKnowledgeBase(rawQuery) {
    if (typeof state === "undefined" || !state.knowledgeBase || state.knowledgeBase.length === 0) return null;
    const q = rawQuery.toLowerCase();
    const words = q.split(/\\s+/).filter(w => w.length > 2);
    let bestMatch = null;
    let highestScore = 0;

    for (const art of state.knowledgeBase) {
      let score = 0;
      const titleLower = (art.title || "").toLowerCase();
      const contentLower = (art.content || "").toLowerCase();
      const catLower = (art.category || "").toLowerCase();

      for (const w of words) {
        if (titleLower.includes(w)) score += 5;
        if (catLower.includes(w)) score += 3;
        if (contentLower.includes(w)) score += 1;
      }

      if (score > highestScore && score >= 3) {
        highestScore = score;
        bestMatch = art;
      }
    }
    return bestMatch;
  },'''

new_kb_func = '''  // Search dynamic Knowledge Base articles added in Admin Portal
  searchDynamicKnowledgeBase(rawQuery) {
    if (typeof state === "undefined" || !state.knowledgeBase || state.knowledgeBase.length === 0) return null;
    const q = rawQuery.toLowerCase();
    const stopWords = new Set(["what", "which", "where", "when", "with", "have", "should", "could", "would", "about", "your", "this", "that", "from", "good", "best", "some", "more", "make", "millet", "millets", "siridhanya", "tell", "give", "does", "want", "like", "need", "please", "help", "there", "then", "into", "also", "just", "will", "over", "under", "heat", "water", "food", "diet", "products", "item", "items"]);
    const words = q.split(/[\\s,?.!]+/).filter(w => w.length > 2 && !stopWords.has(w));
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
  },'''

assert old_kb_func in code, "old_kb_func not found!"
code = code.replace(old_kb_func, new_kb_func)
print("Updated searchDynamicKnowledgeBase")

# 2. Remove matchedKb from top of query()
old_top_kb = '''    // =========================================================================
    // 1. DYNAMIC ADMIN KNOWLEDGE BASE ARTICLES CHECK (Custom KB Articles)
    // =========================================================================
    const matchedKb = this.searchDynamicKnowledgeBase(rawQuery);
    if (matchedKb && (q.length > 8 || matchedKb.title.toLowerCase().includes(q))) {
      return {
        humanText: `📚 **${matchedKb.title} (${matchedKb.category}):**\\n\\n${matchedKb.content}`,
        voiceScript: `${matchedKb.title}. ${matchedKb.content.substring(0, 220)}.`,
        actionBtn: { text: "💬 Ask Another Question", action: "document.getElementById('aiUserInput')?.focus()" }
      };
    }'''

new_top_kb = '''    // 1. Core intent matchers run first to ensure precise multilingual answers'''

assert old_top_kb in code, "old_top_kb not found!"
code = code.replace(old_top_kb, new_top_kb)
print("Removed top matchedKb")

# 3. Add matchedKb before section 29
old_sec_29 = '''    // =========================================================================
    // 29. DYNAMIC UNIVERSAL SEMANTIC INTELLIGENCE (ANSWERS ALL OTHER QUESTIONS)'''

new_sec_29 = '''    // =========================================================================
    // 28.5 DYNAMIC ADMIN KNOWLEDGE BASE ARTICLES CHECK (Custom KB Articles)
    // =========================================================================
    const matchedKb = this.searchDynamicKnowledgeBase(rawQuery);
    if (matchedKb) {
      return {
        humanText: `📚 **${matchedKb.title} (${matchedKb.category}):**\\n\\n${matchedKb.content}`,
        voiceScript: `${matchedKb.title}. ${matchedKb.content.substring(0, 220)}.`,
        actionBtn: { text: "💬 Ask Another Question", action: "document.getElementById('aiUserInput')?.focus()" }
      };
    }

    // =========================================================================
    // 29. DYNAMIC UNIVERSAL SEMANTIC INTELLIGENCE (ANSWERS ALL OTHER QUESTIONS)'''

assert old_sec_29 in code, "old_sec_29 not found!"
code = code.replace(old_sec_29, new_sec_29)
print("Added matchedKb before section 29")

with open('scripts/upgrade_rag_engine.py', 'w', encoding='utf-8') as f:
    f.write(code)

print("Saved scripts/upgrade_rag_engine.py successfully!")
