# worker/spec — the governing source

Since the cutover of Dec 3, 2026 (approved by Evan, 22:15 PT: "ok do the cutover"), this folder is the one top for how
information is created and saved in the dash. The worker ships with these files and reads them; nothing else is
authority. The Notion page "🗺️ Pipeline — Information Flow Contract"
(https://app.notion.com/p/3c21f7d3a4bb81119dffef23153e97d7) is frozen history from that date: do not edit it, and do not
consult it as the live source.

## What is here

| File | What it is | Came from (cutover, copied unchanged) | sha256 at the cutover |
|---|---|---|---|
| `flow.json` | **The Graph**: the Information Flow graph (dash Information Flow tab), a packed `{columns, rows, at}` table | KV `infoflow:table:informationflowgraph` (saved 2026-11-08T06:04:36.775Z; 16 nodes, 28 edges) | `1e1a02ee671ae4055caf98b66d52c89ff23a814b157dfedf46436632febd5051` |
| `flow.md` | **The Contract** (prose): definitions, stages, entities, rules | The Notion Contract page, verbatim as the Notion connector exports it (Notion-flavored markdown, including the Entities section and the Oct 22 correction); page last edited 2026-12-03T22:55:07.894Z | `f667fe42ef98e96d8567dbcbc57af105a9eda37bbd6f7c78cfa0de335e671f63` |
| `asset-flow.json` | **The Asset Flow graph** (dash Asset Flow tab): asset types and their parent → child relations | KV `infoflow:table:assetflowgraph` (saved 2026-11-26T07:00:18.061Z; 65 nodes, 137 edges) | `93bbeca6f433861c1c9ff881bb349fda426729346d6c3e09722a47e00c3d8ca7` |
| `schema/<database>.md` | How the worker reads and writes each Notion database: campaigns, titles, products, assets, methods, research | Live Notion schemas (2026-12-04) + every property name the worker code names | — |

`.gitattributes` keeps these three files byte-exact on every checkout (no CRLF conversion), so the hashes the live worker
reports match the repo.

**Current Methods stays in KV** (`infoflow:table:currentmethods`, the Worksheet). It is the writing registry, not spec.

## Authority

- **On conflict:** the Graph (`flow.json`) wins, then the Contract (`flow.md`), then the method writing specs (Current
  Methods contract / inputs / mapped), then the Methods DB recipes, then the Registry (Content Hubs 2 keywords and roster).
- **Consult in this order:** the Contract, then the Graph, then the writing spec.
- Records in Notion (research, products, titles, assets) are inputs, not authority.
- `flow.md` changes only with Evan's yes, every time: draft the exact wording in chat, wait for the yes, edit this file,
  commit. No worker path writes it.

## How the worker reads it

Bundled at deploy. `worker/wrangler.toml` has a `Text` module rule for `spec/flow.json`, `spec/asset-flow.json` and
`spec/flow.md`; `worker.js` imports each as a string (`SPEC_FLOW_JSON`, `SPEC_ASSET_FLOW_JSON`, `SPEC_FLOW_MD`).
Verified 2026-12-04: `wrangler deploy --dry-run` (4.152.0) attaches the three as text modules, and `wrangler dev --local`
served `GET /spec` with each file's sha256 equal to the repo bytes.

Every authority read uses the deployed copy (`specTable(name)` in worker.js):

- `governingFlow` / the `getGoverningFlow` action (the Graph plus its digest), which the flow guards and write paths consult;
- the ⚙ flyout rules, the writer brief "+ Add new" types and the importer's type list (the Asset Flow);
- the governance watcher's daily snapshot (hashes of `flow.json` and `flow.md`).

One exception, by design: when a type is not in the deployed Asset Flow, the create-time type checks
(`initiativeBuildAsset`, `importAssetItem`) also look at the repo's latest copy, so a type approved in the brief importer
works before its redeploy lands.

**Which spec is live:** `GET https://jolly-darkness-5dcc.trailnotes2026.workers.dev/spec` (public, read-only) returns the
sha256, size and saved time of each bundled file. Compare with `sha256sum worker/spec/*` on `main`.

## How it changes

- **Information Flow tab → Save** (`saveInfoFlowTable`, name `informationflowgraph`): needs the dash PIN session and the
  governance unlock (`GOVERNANCE_CODE_HASH`). The worker commits `worker/spec/flow.json` to `main` through the GitHub
  contents API, with the sha it read, so a commit made in between fails ("reload the tab and save again") instead of being
  overwritten. A locked attempt is refused and logged to `governance:attempts`, as before.
- **Asset Flow tab → Save** (name `assetflowgraph`): dash PIN session, commits `worker/spec/asset-flow.json` the same way.
- **Writer brief importer → approve a new type**: one commit adding the node and an edge from Writer Brief (additive; git
  history replaces the old KV backup).
- Every one of these commits redeploys the worker through `.github/workflows/deploy-worker.yml`, which runs the checks
  below first. **A save is refused while a design build is running** (KV `design:job:<cid>` with status `running` in the
  last 30 minutes, the ⏱ Cron flyout's rule), because the redeploy would kill it.
- Between a save and its redeploy (about 2 minutes) the tabs show the repo's latest copy (`getInfoFlowTable` reads it,
  falling back to the deployed copy if GitHub can't be read); the worker keeps running the deployed copy until then.
- A save that fails the deploy checks stays committed but never goes live; fix it in the repo (or save a corrected graph).

## Deploy-blocking checks

`deploy-worker.yml` runs these before `wrangler deploy`:

1. **Graph** — `flow.json` passes the tab's own validator (`shared/information-flow.js` `validate`) with no problems, and
   `tests/information-flow.test.cjs` passes. `asset-flow.json` may carry only the problems recorded at the cutover
   (`tests/fixtures/spec/asset-flow-known-problems.json`).
2. **Schema coverage** — every Notion property name the worker names (`scripts/spec/worker-properties.cjs` over
   `worker.js` and `worker/*.mjs`) is listed in a `schema/*.md` table, or in the cutover list of names from databases that
   have no schema file yet (`tests/fixtures/spec/unmapped-properties.json`, 391 names). A new name in neither fails.
3. **Research round trip** — the 12 hub Research records read and write back to the same text, in the text format
   `schema/research.md` declares, with only keys `docs/schemas` declares (plus `tests/fixtures/spec/kit-known-gaps.json`).
   Records come from `tests/fixtures/spec/research-kits.json` (snapshot 2026-12-04), or live from Notion when the
   repository secret `SPEC_CHECK_NOTION_TOKEN` is set.

Run locally from the repo root: `node scripts/spec/check-spec.cjs`, then
`node --test tests/information-flow.test.cjs tests/spec-worker.test.cjs tests/governance-gate.test.cjs tests/governance-watcher.test.cjs`.
Before any push that touches `worker.js`, also `cd worker && npx wrangler@4 deploy --dry-run` (it caught a duplicate
declaration that `node --check` passed).

Kit field counts, filled of 27, at the cutover (the brief's expected count in brackets; check 3 requires at least that
many): ai-implementation 13 [13] · mountainwize 18 [18] · care-gap 17 [16] · multifamily-acquisitions 17 [16] ·
creative-flow-guitar 18 [17] · sunflower-acres 17 [15] · home-services 17 [15] · surf-vacations 10 [8] · owners-rep
(Build Watcher) 17 [15] · sustainable-aquarium 17 [15] · construction-project-management 13 [11] ·
medicare-services-consulting 20 [18].

## Uses that remain and are not authority

- `getInformationFlowContext(env)` gives prompts (link-mining usefulness scoring, the hub design brief prompt, link
  knowledge integration) a fixed verbatim excerpt of the deployed `flow.md`: the precedence rule plus each stage's heading,
  opening paragraph and "Sets:" line (`specFlowExcerpt`, about 4,400 characters ≈ 1,100 tokens). It replaced the
  Haiku-distilled summary cached in KV `infoflow:context:v1` (about 600 words ≈ 800 tokens), so those prompts carry
  roughly 300 more tokens each, and the Notion read plus Haiku call on a cache miss are gone.
- The governance watcher still reads the Notion page's `last_edited_time`: any edit to the frozen page shows up in the
  report ("Contract page edited (frozen Notion copy)"). The freeze note itself shows once; approve the baseline after it.
  Baselines approved before the cutover carry no Contract hash; the next approval adds it.
- `buzz/information-flow.digest.md` and `buzz/*.json` stay frozen audit snapshots, generated from the graph.

Leftover KV keys (frozen history, read by no code): `infoflow:table:informationflowgraph` and
`infoflow:table:assetflowgraph` (byte-identical to the files at the cutover, re-checked just before the push), and
`infoflow:context:v1` (the old summary; expires on its TTL).

## Recorded at the cutover, not fixed

- **Palette typing** — the design schema types every palette token as hex, but `line` holds `rgba(…)` and Medicare's
  `ratio`, `contrast`, `dark_sections` and `gradients` hold prose rules.
- **Voice duplication** — Voice Tone and Writing Guide's `tone` hold the same text on the 9 hubs that have both.
- **Format Recipes inner fields** — the fields inside a recipe (aspect, background, composition, overlay, safe_area,
  subject, text_zone, variation, instructions; short_video's scenes) are declared nowhere.
- **The Contract's fields table** (Stage 1 "Campaign research fields" in `flow.md`) lists the original research fields
  and six design fields, but none of the 23 properties added for the hub kit. Changing it is a Contract change.
- **Stale hubs.design.json sentences** — `flow.md` (Palette row: "pushed to the hub as hubs.design.json tokens") and
  `docs/schemas/design.md` ("Palette tokens and typography slots match web/hub/hubs.design.json") still describe the
  file as the source.
- **The publish-time check is undescribed** — the repo CLAUDE.md says the worker must check work against the hub's
  Research record at publish time; no spec says what that check is.
- Also found: `asset-flow.json` failed the tab's validator with 3 problems at the cutover (two nodes, Lead List and External Intake, had
  no interview rule; one dependency cycle), so the Asset Flow tab's load stopped with "Saved graph invalid" — fixed Dec 4, 2026
  (Lead List interview From parent, External Intake None, the Offer<->Lead List feeds pair became one syncs-with edge; the validator
  now reports 0 problems);
  `asset-flow.json` stores `at` as an ISO string and `flow.json` as milliseconds; the Information Flow tab still calls the
  graph a "draft"; `HUB_SITES` lists 10 of the 12 hubs and the Hubs DB was not part of this cutover; list-typed audience
  and voice fields have no declared text encoding (see `schema/research.md`, Known gaps).
