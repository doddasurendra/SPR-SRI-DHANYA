with open('website/app.js', 'r', encoding='utf-8') as f:
    text = f.read()

# 1. Update searchDynamicKnowledgeBase
target1 = '''  // Search dynamic Knowledge Base articles added in Admin Portal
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

replacement1 = '''  // Search dynamic Knowledge Base articles added in Admin Portal
  searchDynamicKnowledgeBase(rawQuery) {
    if (typeof state === "undefined" || !state.knowledgeBase || state.knowledgeBase.length === 0) return null;
    const q = rawQuery.toLowerCase();
    const stopWords = new Set(["what", "which", "where", "when", "with", "have", "should", "could", "would", "about", "your", "this", "that", "from", "good", "best", "some", "more", "make", "millet", "millets", "siridhanya", "tell", "give", "does", "want", "like", "need", "please", "help", "there", "then", "into", "also", "just", "will", "over", "under", "heat", "water", "food", "diet", "products", "item", "items", "price", "cost", "eat"]);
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

assert target1 in text, "target1 not found in website/app.js!"
text = text.replace(target1, replacement1, 1)
print("Updated searchDynamicKnowledgeBase in website/app.js")

# 2. Remove premature matchedKb check at top of query()
target2 = '''    // =========================================================================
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

replacement2 = '''    // Core high-accuracy intent matchers run first for rich multilingual answers'''

assert target2 in text, "target2 not found in website/app.js!"
text = text.replace(target2, replacement2, 1)
print("Removed premature matchedKb from top of query()")

# 3. Add matchedKb right before Section 29
target3 = '''    // =========================================================================
    // 29. DYNAMIC UNIVERSAL SEMANTIC INTELLIGENCE (ANSWERS ALL OTHER QUESTIONS)'''

replacement3 = '''    // =========================================================================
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

assert target3 in text, "target3 not found in website/app.js!"
text = text.replace(target3, replacement3, 1)
print("Added matchedKb before Section 29 in website/app.js")

with open('website/app.js', 'w', encoding='utf-8') as f:
    f.write(text)

print("Saved website/app.js successfully!")
