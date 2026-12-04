#!/usr/bin/env node
// Deploy-blocking checks for worker/spec/ (the governing source). Run from the repo root:
//   node scripts/spec/check-spec.cjs            (exit 1 on any failure)
// 1. Graph: worker/spec/flow.json passes shared/information-flow.js validate() with no problems; the Asset Flow
//    graph has no problem beyond the ones recorded at the cutover (tests/fixtures/spec/asset-flow-known-problems.json).
// 2. Schema coverage: every Notion property name the worker touches (scripts/spec/worker-properties.cjs) is listed in
//    a worker/spec/schema/*.md file, or in the cutover list of names from databases that have no schema file yet
//    (tests/fixtures/spec/unmapped-properties.json). A new name in neither fails.
// 3. Research round trip: every filled hub kit field of the 12 hub Research records reads and writes back to the same
//    text in the format worker/spec/schema/research.md declares, with only keys the kit schema declares.
//    Records come from tests/fixtures/spec/research-kits.json, or live from Notion when NOTION_TOKEN is set.
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const { validate, unpack } = require(path.join(ROOT, 'shared/information-flow.js'));
const { extractProperties } = require('./worker-properties.cjs');
const kit = require('./kit-text.cjs');

const failures = [], notes = [];
const fail = (check, msg) => failures.push(`[${check}] ${msg}`);
const note = (check, msg) => notes.push(`[${check}] ${msg}`);

// ── 1. Graph ─────────────────────────────────────────────────────────────────
function checkGraph() {
  for (const [file, known] of [['worker/spec/flow.json', []], ['worker/spec/asset-flow.json', JSON.parse(rd('tests/fixtures/spec/asset-flow-known-problems.json')).problems]]) {
    let table; try { table = JSON.parse(rd(file)); } catch (e) { fail(1, `${file} is not valid JSON: ${e.message}`); continue; }
    if (!Array.isArray(table.columns) || !Array.isArray(table.rows)) { fail(1, `${file} is not a {columns, rows, at} table`); continue; }
    const g = unpack(table); if (!g) { fail(1, `${file} does not unpack to a graph`); continue; }
    const problems = validate(g);
    const fresh = problems.filter(p => !known.includes(p)), gone = known.filter(p => !problems.includes(p));
    fresh.forEach(p => fail(1, `${file}: ${p}`));
    gone.forEach(p => note(1, `${file}: recorded problem no longer present (remove it from asset-flow-known-problems.json): ${p}`));
    note(1, `${file}: ${g.nodes.length} nodes, ${g.edges.length} edges, ${problems.length} problem(s)${problems.length ? ' (' + (problems.length - fresh.length) + ' recorded at the cutover)' : ''}`);
  }
}

// ── 2. Schema coverage ───────────────────────────────────────────────────────
function schemaProperties() {
  const names = new Set(), dir = 'worker/spec/schema';
  for (const f of fs.readdirSync(path.join(ROOT, dir)).filter(f => f.endsWith('.md'))) {
    for (const line of rd(dir + '/' + f).split('\n')) {
      const cells = line.match(/^\|(.+)\|$/); if (!cells) continue;
      const c = cells[1].split(/(?<!\\)\|/).map(s => s.trim().replace(/\\\|/g, '|'));
      if (c.length >= 6 && c[0] !== 'key' && !/^-+$/.test(c[0])) names.add(c[1]);   // key | Notion property | type | format | writes | reads
    }
  }
  return names;
}
function checkCoverage() {
  const listed = schemaProperties(), baseline = new Set(JSON.parse(rd('tests/fixtures/spec/unmapped-properties.json')).names);
  const files = ['worker/worker.js', ...fs.readdirSync(path.join(ROOT, 'worker')).filter(f => f.endsWith('.mjs')).map(f => 'worker/' + f)];
  const refs = files.flatMap(f => extractProperties(rd(f), f));
  const seen = new Map(); for (const r of refs) if (!seen.has(r.name)) seen.set(r.name, r);
  let unlisted = 0;
  for (const [name, r] of seen) {
    if (listed.has(name)) continue;
    if (baseline.has(name)) { unlisted++; continue; }
    fail(2, `"${name}" is named by the worker (${r.file}:${r.line}, ${r.context}) but no worker/spec/schema/*.md file lists it`);
  }
  const stale = [...baseline].filter(n => !seen.has(n) || listed.has(n));
  if (stale.length) note(2, `${stale.length} name(s) in unmapped-properties.json are now listed in a schema file or no longer used — they can be removed: ${stale.slice(0, 10).join(', ')}${stale.length > 10 ? ' …' : ''}`);
  note(2, `${seen.size} property names touched by the worker: ${seen.size - unlisted} listed in schema files, ${unlisted} recorded as from databases without a schema file yet`);
}

// ── 3. Research round trip ───────────────────────────────────────────────────
function kitTable() {   // research.md "Hub kit" table: kit key | Notion property | kit schema type | text format | filled
  const rows = []; let on = false;
  for (const line of rd('worker/spec/schema/research.md').split('\n')) {
    if (/^## /.test(line)) on = /^## Hub kit/.test(line);
    const m = on && line.match(/^\| `([a-z_.]+)` \| ([^|]+) \| [^|]+ \| ([a-z+]+) \| \d+ \|$/);
    if (m) rows.push({ key: m[1], property: m[2].trim(), format: m[3] });
  }
  return rows;
}
function declaredKeys() {
  const S = {}; for (const n of ['soul', 'audience', 'voice', 'design']) S[n] = JSON.parse(rd(`docs/schemas/${n}.md`).match(/```json\n([\s\S]*?)\n```/)[1]);
  return key => { const [s, ...rest] = key.split('.'); let d = S[s] && S[s].fields[rest[0]]; if (d && rest[1] === 'scale') d = d.scale; return d ? (d.tokens || d.slots || d.fields || d.formats || d.keys || null) : undefined; };
}
async function liveRecords(fixture) {
  const hdr = { Authorization: 'Bearer ' + process.env.NOTION_TOKEN.trim(), 'Notion-Version': '2022-06-28' };
  const out = [];
  for (const h of fixture.hubs) {
    const r = await fetch('https://api.notion.com/v1/pages/' + h.researchPageId, { headers: hdr }); const p = await r.json();
    if (!r.ok) { fail(3, `${h.hub}: Research record ${h.researchPageId} unreadable (${p.message || r.status})`); continue; }
    const fields = {}; for (const prop of fixture.properties) { const v = p.properties[prop]; fields[prop] = v ? (v.rich_text || v.title || []).map(t => t.plain_text).join('') : null; }
    out.push({ ...h, fields, filled: null });
  }
  return out;
}
async function checkRoundTrip() {
  const fixture = JSON.parse(rd('tests/fixtures/spec/research-kits.json')), table = kitTable(), declared = declaredKeys();
  const gaps = JSON.parse(rd('tests/fixtures/spec/kit-known-gaps.json')).undeclaredKeys;
  if (table.length !== 27) fail(3, `research.md Hub kit table has ${table.length} rows, expected 27`);
  const tprops = table.map(t => t.property).sort().join('|'), fprops = [...fixture.properties].sort().join('|');
  if (tprops !== fprops) fail(3, 'research.md Hub kit properties and research-kits.json properties differ');
  for (const t of table) { if (declared(t.key) === undefined) fail(3, `${t.key}: not a field of docs/schemas`); if (!kit.FORMATS[t.format]) fail(3, `${t.key}: unknown text format "${t.format}"`); }
  const live = !!(process.env.NOTION_TOKEN || '').trim();
  const hubs = live ? await liveRecords(fixture) : fixture.hubs;
  if (hubs.length !== 12) fail(3, `${hubs.length} hub records, expected 12`);
  for (const h of hubs) {
    let filled = 0;
    for (const t of table) {
      const text = h.fields[t.property];
      if (text == null) { fail(3, `${h.hub}: property "${t.property}" missing from the record`); continue; }
      if (text === '') continue;
      filled++;
      const paras = kit.parse(text);
      if (kit.serialize(paras) !== text) fail(3, `${h.hub} ${t.property}: does not write back to the same text`);
      const why = kit.FORMATS[t.format] && kit.FORMATS[t.format](paras);
      if (why) fail(3, `${h.hub} ${t.property}: ${why} (declared ${t.format}; found ${paras.map(p => p.kind).join(', ')})`);
      const dk = declared(t.key);
      if (dk && !why) for (const k of kit.keysOf(paras, t.format)) if (!dk.includes(k) && !(gaps[t.property] || []).includes(k)) fail(3, `${h.hub} ${t.property}: key "${k}" is not declared by docs/schemas (${t.key})`);
    }
    if (!live && filled !== h.filled) fail(3, `${h.hub}: ${filled} filled kit fields, the fixture records ${h.filled}`);
    if (filled < h.expectedByHandoff) fail(3, `${h.hub}: ${filled} filled kit fields, fewer than the ${h.expectedByHandoff} the cutover brief expects`);
    if (filled !== h.expectedByHandoff) note(3, `${h.hub}: ${filled} filled kit fields (cutover brief expected ${h.expectedByHandoff})`);
  }
  note(3, `${hubs.length} hub records checked (${live ? 'live from Notion' : 'fixture ' + fixture.snapshotAt}), ${table.length} kit fields each`);
}

module.exports = { schemaProperties };
if (require.main === module) (async () => {
  checkGraph(); checkCoverage(); await checkRoundTrip();
  for (const n of notes) console.log('  ' + n);
  if (failures.length) { console.error(`\nspec check FAILED (${failures.length}):`); for (const f of failures) console.error('  ✗ ' + f); process.exit(1); }
  console.log('\nspec checks passed: graph, schema coverage, Research round trip');
})().catch(e => { console.error('spec check crashed: ' + (e && e.stack || e)); process.exit(1); });
