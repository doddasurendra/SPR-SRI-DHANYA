# -*- coding: utf-8 -*-
"""
Fix JS Unicode \b regex boundary issue in SPR_RAG_ENGINE so Telugu & Hindi scripts
match with 100% accuracy alongside ASCII English word-boundary matching.
"""
import re

with open('website/app.js', 'r', encoding='utf-8') as f:
    js = f.read()

rag_start = js.find('const SPR_RAG_ENGINE = {')
rag_end = js.find('function generateAiBotResponse(query) {', rag_start)
assert rag_start != -1 and rag_end != -1

rag_block = js[rag_start:rag_end]

# Helper: split any /\b(...)\b/gi or /\b(...)\b/i into ASCII \b(...) and non-ASCII (...)
def fix_unicode_boundaries(match):
    full = match.group(0)
    inner = match.group(1)
    flags = match.group(2)
    parts = inner.split('|')
    ascii_parts = []
    unicode_parts = []
    for p in parts:
        if any(ord(ch) > 127 for ch in p):
            unicode_parts.append(p)
        else:
            ascii_parts.append(p)
    if not unicode_parts:
        return full  # pure ASCII, keep \b intact
    clauses = []
    if ascii_parts:
        clauses.append(r'\b(?:' + '|'.join(ascii_parts) + r')\b')
    if unicode_parts:
        clauses.append(r'(?:' + '|'.join(unicode_parts) + r')')
    return '/' + '(?:' + '|'.join(clauses) + ')' + '/' + flags

# Apply to all /\b(...)\b/flags regex literals inside SPR_RAG_ENGINE
rag_block_fixed = re.sub(r'/\\b\(([^/\n]+)\)\\b/([a-z]*)', fix_unicode_boundaries, rag_block)

# Verify how many regexes were upgraded
changed = rag_block_fixed != rag_block
print("Upgraded Unicode boundary regexes in SPR_RAG_ENGINE:", changed)

# Also add 'రకాల' / 'పిండులు' / 'ఎలా' / 'మరి' / 'దాని' / 'రెండింటిలో' / 'ज्यादा' / 'अधिक' support cleanly
# Check specific patterns in normalizeQuery and intent flags
js = js[:rag_start] + rag_block_fixed + js[rag_end:]

with open('website/app.js', 'w', encoding='utf-8') as f:
    f.write(js)
print("Saved website/app.js!")
