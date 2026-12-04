// Notion property names the worker touches, read from its source text.
// Used by scripts/spec/check-spec.cjs (check 2: every property the worker touches is in a schema file)
// and when worker/spec/schema/*.md is regenerated. Static and pattern-based: it finds property names
// written as string literals in Notion read/write positions. A name built at runtime is not seen.
'use strict';

const NOTION_TYPES = 'title|rich_text|select|multi_select|number|checkbox|date|url|relation|files|status|people|email|phone_number';
// local helpers whose first string argument is a property name (they read page.properties[name])
const READ_HELPERS = ['rt', 'rtOf', 'rtx', 'rtp', 'rtGet', 'rtq', 'hcRt', 'trRt', 'txt', 'tx', 'kwRt', 'hcSel', 'hcRel', 'relIds', 'rt2',
  'ptxt', 'rtR', 'val', 'rq', 'crt', 'prv', 'rtRes', 'dField', 'rget', 'srt', 'ivRid', 'rtFirst', 'rtFirstSeq', 'rtxR', 'rel'];
const WRITE_HELPERS = ['writeResearchField'];
// objects that hold page properties (props["X"], properties?.["X"], ...)
const PROP_OBJECT = String.raw`(?:properties|props|[A-Za-z]*Props|p|pr|P|pp|sp|ap|cp|rp|tp|bp|patch)`;
const Q = String.raw`(?:"([^"\\\n]{1,80})"|'([^'\\\n]{1,80})')`;

const PATTERNS = [
  // "X": { rich_text: ... }  — page writes and database schema writes
  { kind: 'write', re: new RegExp(Q + String.raw`\s*:\s*\{\s*(?:${NOTION_TYPES})\s*:`, 'g') },
  // X: { select: ... } with a bare capitalised key
  { kind: 'write', re: new RegExp(String.raw`(?<![\w$"'.\]])([A-Z][A-Za-z0-9]*)\s*:\s*\{\s*(?:${NOTION_TYPES})\s*:`, 'g'), bare: true },
  // props["X"] = ...  /  patch["X"] = ...
  { kind: 'write', re: new RegExp(String.raw`\b${PROP_OBJECT}\??\.?\[\s*${Q}\s*\]\s*=(?!=)`, 'g') },
  // writeResearchField(id, "X", ...)
  { kind: 'write', re: new RegExp(String.raw`\b(?:${WRITE_HELPERS.join('|')})\(\s*[^()"'\n]{0,80}?,\s*${Q}`, 'g') },
  // props["X"]  /  page.properties?.["X"]
  { kind: 'read', re: new RegExp(String.raw`\b${PROP_OBJECT}\??\.?\[\s*${Q}\s*\](?!\s*=(?!=))`, 'g') },
  // rtOf(props, "X") / rt("X")
  { kind: 'read', re: new RegExp(String.raw`\b(?:${READ_HELPERS.join('|')})\(\s*(?:[^()"'\n]{0,80}?,\s*)?${Q}\s*[,)]`, 'g') },
  // Notion filters and sorts: { property: "X", ... }
  { kind: 'read', re: new RegExp(String.raw`\bproperty\s*:\s*${Q}`, 'g') },
];

// Where a line sits: nearest function declaration, dashboard action, or top-level arrow function above it.
function contextIndex(lines) {
  const marks = [];
  lines.forEach((l, i) => {
    let m = l.match(/^\s*(?:export\s+)?(?:async\s+)?function\s*\*?\s*([A-Za-z0-9_$]+)\s*\(/);
    if (m) { marks.push([i, m[1]]); return; }
    m = l.match(/\bbody\.action\s*===?\s*["']([A-Za-z0-9_]+)["']/);
    if (m && /^\s*(?:}\s*else\s+)?if\s*\(/.test(l)) { marks.push([i, 'action:' + m[1]]); return; }
    m = l.match(/^(?:const|let)\s+([A-Za-z0-9_$]+)\s*=\s*(?:async\s*)?(?:\([^)]*\)|[A-Za-z0-9_$]+)\s*=>/);
    if (m) marks.push([i, m[1]]);
  });
  return i => { let lo = 0, hi = marks.length - 1, best = null; while (lo <= hi) { const mid = (lo + hi) >> 1; if (marks[mid][0] <= i) { best = marks[mid][1]; lo = mid + 1; } else hi = mid - 1; } return best || '(top level)'; };
}

// → [{ name, kind: 'read'|'write', file, line, context, json }]
function extractProperties(text, file = 'worker/worker.js') {
  const lines = text.split('\n'), ctxOf = contextIndex(lines), out = [];
  lines.forEach((l, i) => {
    if (l.length > 20000) return;   // embedded data blobs
    const json = /JSON\.parse\(/.test(l);
    for (const p of PATTERNS) {
      p.re.lastIndex = 0;
      for (const m of l.matchAll(p.re)) {
        const name = m[1] ?? m[2];
        if (!name || /\$\{|^\s|\s$/.test(name)) continue;
        out.push({ name, kind: p.kind, file, line: i + 1, context: ctxOf(i), json });
      }
    }
  });
  return out;
}

module.exports = { extractProperties, PATTERNS };
