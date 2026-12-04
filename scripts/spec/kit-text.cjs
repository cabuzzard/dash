// Text formats of the hub kit fields on a Research record. worker/spec/schema/research.md declares one per field
// (column "text format"); this file defines them. parse() splits a field into paragraphs (separated by one blank
// line) and reads each one; serialize() writes them back. A field is lossless when serialize(parse(text)) === text,
// its paragraphs have the shape its format declares, and every key in it is a key the kit schema declares.
'use strict';

const LIST_LINE = /^- ([^:\n]+?): (.*)$/;      // "- key: value"
const KV_LINE = /^([A-Za-z_][\w.]*): (.*)$/;    // "key: value"

function readParagraph(raw) {
  if (/^[{[]/.test(raw) && /[}\]]$/.test(raw)) { try { return { kind: 'json', raw, value: JSON.parse(raw) }; } catch (e) { /* not JSON */ } }
  const lines = raw.split('\n');
  const head = lines.length > 1 && /:$/.test(lines[0]) && !LIST_LINE.test(lines[0]) ? lines[0] : null;
  const body = head == null ? lines : lines.slice(1);
  if (body.length && body.every(l => LIST_LINE.test(l))) return { kind: 'list', raw, head, items: body.map(l => l.match(LIST_LINE).slice(1, 3)) };
  if (lines.every(l => KV_LINE.test(l))) return { kind: 'lines', raw, items: lines.map(l => l.match(KV_LINE).slice(1, 3)) };
  return { kind: 'prose', raw };
}
function writeParagraph(p) {
  if (p.kind === 'list') return (p.head == null ? '' : p.head + '\n') + p.items.map(([k, v]) => `- ${k}: ${v}`).join('\n');
  if (p.kind === 'lines') return p.items.map(([k, v]) => `${k}: ${v}`).join('\n');
  return p.raw;   // prose is the text; JSON keeps its own spacing (its value is JSON.parse of it, which loses nothing)
}
const parse = text => String(text).split('\n\n').map(readParagraph);
const serialize = paras => paras.map(writeParagraph).join('\n\n');

// The formats research.md may declare. Each returns null when the paragraphs fit, else a reason.
const FORMATS = {
  'prose': () => null,
  'json': ps => ps.length === 1 && ps[0].kind === 'json' && isObject(ps[0].value) ? null : 'expected one JSON object',
  'notes+json': ps => isObject(ps.at(-1).value) && ps.at(-1).kind === 'json' && ps.slice(0, -1).every(p => p.kind !== 'json') ? null : 'expected note paragraphs, then one JSON object last',
  'lines': ps => ps.length === 1 && ps[0].kind === 'lines' ? null : 'expected "key: value" lines',
  'prose+list': ps => ps.at(-1).kind === 'list' && ps.slice(0, -1).every(p => p.kind !== 'json') ? null : 'expected prose paragraphs, then a "- key: value" list last',
};
function isObject(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }

// The keys a field carries, for the key check: JSON object keys, or list / line keys.
function keysOf(paras, format) {
  if (format === 'json' || format === 'notes+json') { const j = paras.at(-1); return j && j.kind === 'json' && isObject(j.value) ? Object.keys(j.value) : []; }
  if (format === 'prose+list') { const l = paras.at(-1); return l && l.kind === 'list' ? l.items.map(([k]) => k) : []; }
  return [];
}

module.exports = { parse, serialize, FORMATS, keysOf };
