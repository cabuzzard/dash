# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Governing source: `worker/spec/` (read first)

**Everything points to the spec in this repo** (cutover Dec 3, 2026, approved by the operator). The governing source is `worker/spec/`: `flow.json` (the Information Flow graph — the top authority, wins on conflict) and `flow.md` (the Contract prose). `worker/spec/README.md` says how the worker reads it, how it changes and what checks guard it. The Notion Contract page (https://app.notion.com/p/3c21f7d3a4bb81119dffef23153e97d7) is frozen history as of Dec 3, 2026: don't consult it as authority, don't edit it. Before any dash work that touches how information moves (research, keywords, titles, methods, assets, voice, design, publishing), read `worker/spec/flow.md` (~95 KB; start with "The Entities — Authority and Development" near the end, then the stage you're touching) and the graph.

- **Authority order** (on conflict): the Graph (`worker/spec/flow.json`) → the Contract (`worker/spec/flow.md`) → method writing specs (Current Methods contract / inputs / mapped, KV `infoflow:table:currentmethods`) → Methods DB recipes → the Registry (Content Hubs 2 Keywords). **Consultation order:** read the Contract first, then the Graph, then the writing spec. Records (titles, products, assets, research) are inputs, not authority.
- **This file, memory and docs/ restate or implement the spec; they never override it.** On any conflict, the spec wins — flag the conflict, don't silently pick.
- **Don't create a parallel governing store** (a new "charter", schema file, KV key or .md) for something the spec already places. Find where the spec puts it and make code read that.
- **Never change the Contract (`worker/spec/flow.md`) without the operator's yes, every time.** Draft the exact wording in chat, wait for the yes, then edit (add, don't rewrite), commit and read it back. A yes covers that one change only. Graph changes are the operator's save in the Information Flow tab (PIN + governance unlock), which commits `flow.json`.
- How each core Notion database is read and written (key → Notion property → type → text format → who writes → who reads): `worker/spec/schema/<database>.md`.
- In the worker, the spec is bundled at deploy (`specTable`; `GET /spec` shows which version is live). Prompts that need the flow use `getInformationFlowContext(env)` (a fixed excerpt of `flow.md`); writers go through `writeAsset` and the Current Methods row.

> **Deep history / incident write-ups live in `docs/`** to keep this file small (it's injected every turn):
> `docs/flyout-addresses.md` (**an outside AI rewriting one flyout field — addresses + the worker `flyout` action**) · > `docs/page-versioning.md` (version bar + `?v=` rules — read before shipping any page/shared-JS change) · `docs/visual-brief.md` · `docs/hub-hosting-history.md` · `docs/notion-incidents.md` · `docs/strategy-changelog.md` · `docs/methods-titles-assets.md` · `docs/strategy-sequence-next.md` · `docs/lead-sourcing.md`

## Operator direction: the identity kit and the design cascade (Dec 4, 2026)

The operator's direction for hub identity. Every session follows it. Where the Information Flow (`worker/spec/flow.md` or `flow.json`) contradicts it or doesn't work this way, the Information Flow is what changes. Flag the conflict, draft the exact Contract wording, and edit after the operator's yes; Graph changes go through the operator's PIN save. Never work around a conflict, and never leave one standing.

**0. How identity is built and used.**
- **Built:** a hub's identity is built with a system of prompts and a set of skills, defined in `docs/identity-prompting-process-2026-12-04.md` and `docs/design-system-prompting-process-2026-12-04.md`. Every skill the process calls is installed in this repo (`.claude/skills/`). The prompts and skills are available to the operator in the **prompting section** of the members area (aisystemimplementation.com/members). The operator copies a prompt, runs it in Claude Code, pastes the result back and approves it, and only approved values are written to the kit.
- **Used:** the worker follows the identity kit whenever it writes anything for a hub. It also follows the downstream research that is specific to the cluster, topic or niche being written for. Kit first, then the narrower research. The narrower research can extend or shift soul, voice and audience, but never design (see 3). No writer may skip the kit, and no writer may use its own copy of identity.

**1. Research lands in the identity kit.** The four kit schemas (soul, design, voice, audience) on the hub's Research record are where hub research goes. Existing research is moved into the kit losslessly through a ledger: each Research property gets one destination, nothing is deleted, and the old property stays until the new value reads back identical. Destinations:
- **Kit:** the kit fields, plus identity properties not yet in it (Key Message, Statement, Unique Opportunity, Characters, Design Notes, Image Spec, Approved Plate, Token Notes, Platforms & Methods, Seed Channels).
- **Niche snapshot:** dated market intel (trends, outliers, Etsy/KDP/TikTok Shop products, job listings, news, market updates). Snapshots live on niche records (Products) inside the hub, or on the hub's ★ Main niche when the intel is hub-wide. They are not part of the kit.
- **Keywords:** these stay in the Keywords flow, which is the spine.
- **Hub facts:** name, status, SEO/OG fields, URL, email and notes.

**2. The kit covers the hub's main keyword group only.** Clusters and topics below it are niche work. The kit points to the main group in the Keywords hierarchy and reads it; it never copies keywords.

**3. Design is enforced top-down. Soul, voice and audience only influence.**
- **Design:** the hub's design kit is complete (every token, type, spacing, logo, the avoid list, format recipes and photography direction), and it is the one design source for every level: hub → niche → product/title → run. No lower level stores or redefines design. Every renderer reads it through one reader. Product-level Palette/Fonts are leftovers: read-only, then retired. What each level may choose:
  - **Niche:** its accent from the palette, its photography subject, and new recipes built only from existing tokens.
  - **Product/title:** which recipe, and the subject matter.
  - **Run:** text and image subject only.
- **Soul, voice, audience:** these stay minimal at the top, a short core whose job is to inform the design kit and set direction. Niches, products and titles inherit them and may extend or shift them with their own audience, angle and direction.
- **Design proof at every level:** the 10-background test runs at the hub, then with a niche's subject and a product's subject. All of them must read as one system. A failure is fixed in the kit, never by loosening the test.

**4. Snapshots respond to the kit and never copy it.** Niche research takes the kit as input. A snapshot finding that touches identity comes back as a draft through the addition route, never as a direct write.

**5. Standing rules:**
- The live site is the master for design values. A kit value that loses to the live site is kept as a noted alternative, never deleted.
- No kit value is written to Notion until the operator approves that row, and every write is verified by read-back.
- A blank stays blank; never invent a value.
- The identity lives only in the Notion kit, never in loose .md files. Course prompts that save a file get the line "return the result here; don't save a file".
- Skills run in Claude Code; no page claims to run one.
- Nothing posts, publishes or sends.

**Order of work:** the ledger (operator marks up) → Contract wording (operator's yes) → schema update (`docs/schemas/`, `worker/spec/schema/research.md`) → the design kit → one design reader → the per-level variance table → the proofs. Soul, voice and audience come after design.

## Hub specs — the Contract governs

The **Information Flow Contract** governs this repo: `worker/spec/flow.md`, under the graph `worker/spec/flow.json`, which wins on conflict. (The Notion page is frozen history since Dec 3, 2026.)

Nothing in this repo overrides it. If anything here disagrees with the Contract, the Contract wins. Do not edit the Contract on your own — changes to it go through the operator: draft wording in chat, operator says yes, then `flow.md` is edited, committed and read back.

### The four schemas

A hub's spec is four schemas, not prose files:

- **soul** — why this hub exists, what it stands for
- **design** — how it looks (palette in hex, typography, spacing, components)
- **voice** — how it talks (tone, word rules, sentence patterns, structure)
- **audience** — who it serves (the person, wants, pains, day, what they tried, what makes them say yes, never say)

Schemas are additive: new fields are appended with new keys; existing keys are never renamed or repurposed. The worker MUST read the live field list; until the hardcoded lists are replaced, a new field type or rule kind it cannot handle generically needs a code change and fails closed.

Each schema is defined in `docs/schemas/<name>.md` as JSON fields — the blank form. The filled values live in the hub's Notion Research record, fields matching that JSON exactly. One governing schema each; every hub gets a blank copy of the same schema, filled from that hub's information flow. These schema definitions are the proposed field list for the Contract's Research record — they become authority only when the Contract adopts them, through the operator's yes. Until then they are the draft, not a second governing store. How the filled values sit in Notion (which property holds each key, in which text format) is `worker/spec/schema/research.md` — the database side, not these blank forms.

### Reconciling new discoveries

When writing, designing, or creating content for any hub asset or other hub record, refer to the information saved to inform decisions, as described by the Information Flow Contract. When further research discovers new information, reconcile it with the information already in the Contract: check whether it contradicts anything stored, and surface any conflict instead of overwriting it. A new discovery may change a value stored in the existing schema, or it may require extending the schema itself. Either way, no change is made until it is discussed in chat and the operator says yes, and the agreed change is then recorded in the Contract. This covers the hub schemas and the database schemas alike — a new Notion property is added, never renamed or repurposed.

### Rules for every session

1. Do all work from the hub's filled-in schema. Read the Research record; do not work from memory. New discoveries are reconciled against the Research record — see "Reconciling new discoveries".
2. Never invent a value. A blank field stays blank.
3. If a field is missing from the Research record, say so. Do not fill it. If research shows the missing field is a real gap the schema itself lacks, that is a schema extension — it goes through the reconcile-and-discuss route in "Reconciling new discoveries", not a silent fill.
4. Never paste spec text into repo files. Repo files reference the schema; they do not copy it. (Operator-approved exception, Dec 3, 2026: `tests/fixtures/spec/research-kits.json` is a dated snapshot of the 12 hub kits that the deploy check round-trips; nothing reads it as a source.)
5. Reconcile, never silently overwrite — contradictions are surfaced as conflicts, and no value change or schema extension happens until the operator says yes in chat.

### Enforcement

This file instructs; it does not lock. The lock must be the worker: it must read the hub's Research record and check the work against it at publish time. A session that skips the schema is caught there, not here.

## Architecture Overview

This is a static GitHub Pages site (`cabuzzard/dash`, hosted at `https://cabuzzard.github.io/dash/`) backed by a **Cloudflare Worker** that proxies all Notion API calls and handles auth.

```
dash/
├── index.html                          # Main Hermes dashboard (all campaigns, logins matrix)
├── microsites/
│   ├── style.css                       # Shared admin microsite styles
│   ├── microsite-index.html            # STALE — not the real sync source, see below
│   ├── hard-grind/index.html           # ACTUAL sync source (sync_microsites.py TEMPLATE)
│   ├── sync_microsites.py              # Propagates hard-grind/index.html to every {deploy-path} below
│   └── {deploy-path}/index.html        # Per-campaign admin microsite (copy of hard-grind)
├── productsites/
│   ├── operator-resilience-intensive/index.html  # ACTUAL sync source (sync_productsites.py TEMPLATE)
│   ├── sync_productsites.py            # Propagates that file to every {product}/index.html below
│   └── {product}/index.html            # Per-product admin page (copy of the template above)
├── web/
│   └── {deploy-path}/index.html        # Public-facing live campaign pages
├── docs/
│   └── methods-titles-assets.md        # How the Methods/Titles/Assets modals + generation routing work
└── worker/
    ├── worker.js                        # Cloudflare Worker (single file, all actions)
    └── wrangler.toml                    # Worker config (name: jolly-darkness-5dcc)
```

**Editing a microsite or product-site template:** always edit `hard-grind/index.html` or
`operator-resilience-intensive/index.html` respectively (the real sync sources), then run the matching
`sync_*.py` script to propagate. Editing `microsite-index.html` directly does nothing — it's disconnected
from the sync pipeline despite the name.

**Deploys are automatic**: pushing to `main` triggers `.github/workflows/deploy-worker.yml` (on
`worker/**` changes) and `.github/workflows/deploy-bluehost.yml` (on `web/**` changes, per the mapping in
`.github/bluehost-sites.tsv`). `microsites/` and `productsites/` are plain GitHub Pages content — no
separate deploy step, they're live as soon as the push lands.

**Content generation system** (Methods → Titles → Assets, the "Add Methods"/"Generate Titles"/"Produce
Assets" modals, and why there are several different generation code paths depending on method type): see
`docs/methods-titles-assets.md`.

## Cloudflare Worker

**URL:** `https://jolly-darkness-5dcc.trailnotes2026.workers.dev`
**Account:** trailnotes2026@proton.me
**Deploy:** `cd worker && npx wrangler deploy` (Wrangler 4.84.1)

All secrets are set via `wrangler secret put` and never hardcoded:
- `NOTION_TOKEN` — Notion integration token
- `PIN` — 4-digit admin access code
- `HMAC_SECRET` — signs/verifies session tokens
- `TURNSTILE_SECRET` — Cloudflare Turnstile verification key
- `ANTHROPIC_API_KEY` — Claude (all AI generation)
- `GITHUB_TOKEN` — commits to `cabuzzard/dash` (thumbnails, offer images, hub/blog pages)
- `KIE_API_KEY` — Kie.ai (Nano Banana / Flux images, Kie video)
- `XAI_API_KEY` — Grok: `grok-4.6` trending grounding **and** `grok-imagine-image-2.0` offer images (needs image access on the plan)
- `NOTES_POLL_SECRET` — machine-to-machine read-only auth for `getMicrositeNotes` (`body.pollSecret`), checked *before* the normal session-token gate. Lets an automated watcher (e.g. a Claude Code session background-polling for newly-submitted microsite field notes) read notes without the operator's PIN. Read-only, one action only — never a write path.

- `EXTERNAL_WORKER_KEY` — machine key for outside tools (Buzz, …): sent as header `X-External-Key` (or `body.externalKey`) instead of a PIN session; unlocks ONLY `EXTERNAL_ACTIONS` in worker.js (`flyout`, `saveOfferImage`, `createRunAssets`, `getRun`, `updateContentPlan`, `getContentPlanGoals`, `getContentPlanRows`, `importContacts` / `getContactLists` — event and lead lists into GoHighLevel (a list = a `list:<slug>` tag, registry KV `contactlists:v1`), see `docs/contact-lists.md`; `getInitiatives` — read-only initiatives for outside editors, see `docs/initiatives-api.md`). Every call (allowed, bad key, or refused action) is logged to KV `external:log` (last 200, no key material; operator reads it with `getExternalLog`). Unset = off. Rotate with `wrangler secret put EXTERNAL_WORKER_KEY`.

**PowerShell pipe caveat:** always `.trim()` secrets read from `env.*` — PowerShell pipes add a trailing newline.

**Verify `worker.js` edits with the real bundler, not just `node --check`:** `cd worker && npx wrangler@4 deploy --dry-run` (no Cloudflare creds needed). A missing-brace bug once passed `node --check` for a long stretch because an unrelated stray-bracket bug numerically cancelled it. Clean "Total Upload: … KiB" with no `[ERROR]` is the only trustworthy signal. Full story: `docs/visual-brief.md`.

### Auth Flow
1. Admin pages POST `{ action: 'auth', pin }` → worker returns `{ token }` (HMAC-SHA256, 8hr expiry)
2. Token stored in `sessionStorage` as `hermes_token`
3. All subsequent calls include `token` in body; worker verifies via `verifyToken()`
4. Public lead forms use Cloudflare Turnstile (`tsToken`) — no session token needed

### Worker Actions (key ones)
- `auth` — verify PIN, return HMAC token
- `submitLead` — write lead to Leads DB (validates `fraudType` against allowlist)
- `getResearch` — fetch Research record linked to a campaign
- `getTitles` — Content Strategy titles by stage/campaign
- `getCampaignTodos` / `createTodo` / `unlinkTodoFromCampaign` — Main TD tasks
- `getLogins` / `getPlatforms` / `createLoginFull` / `updateLoginFull` — Logins × Platforms
- `createCampaign` — add a new campaign page in Campaigns DB
- `updateResearch` / `updateCampaignKeywords` / `updateCampaignField` — Notion writes
- `updateTitleStage` — move a content title to a new stage
- `condense` — call Claude (Haiku) to summarize research fields for display

CORS is locked to `https://cabuzzard.github.io` only (plus per-request `HUB_ORIGINS` for custom hub domains — see Content Hubs).

## Notion Databases

All core databases live directly under 🏠 Home (`3431f7d3a4bb80378e64ce26578d007f`):

| Database | ID |
|---|---|
| Campaigns | `087b1163b4e64975bc7a4b686ff801de` |
| Content Strategy | `9fa5f42f010b47e7a82032607e07d6a1` |
| Products | `e92fcfce75fc4f54b553df0b7672ff48` |
| Main TD | `3471f7d3a4bb80de87c1d9e850f4a426` |
| Methods | `285ed0b668be4dad89dfd090350096bc` |
| Logins | `72d262278a4c4786b375959432fdd82a` |
| Platforms | `8248b700ebb7428aa28d8b5246509898` |
| Assets | `e91bdb6e770b4d298e9f62166a0fd5de` |
| Research | `557e6b7b8c434a578d45ecb0a8329f63` |
| Leads | `e4518a459f004eb0b9646e48d8718705` |
| Emails | `6252e9917027488fb628436aabb89947` |
| 🔬 Product Research | `a412ac1f57f349d3bbac8cfa94737c39` |
| 📄 Strategy | `6f7a8666944746b2ae98d41db0c4e419` |
| 🚀 Growth Strategy | `437b8c2615234b6bbe4a694b31f3000f` |
| 🎯 Strategy Slots | `cc6bf6dc995e485d8c5bd13c33b7e0fa` |
| 🧲 Sourced Leads | `886f4007dd1e45caa6f3bbccbf8b71db` |
| 🔑 Keyword Clusters (SEO) | `28ece99103064fc6874aa45cd17b81e6` |

**Two Notion-DB rules that cost real debugging / data time (full write-ups: `docs/notion-incidents.md`):**
- When wiring a new `_DB` constant: use the **database id** (page-URL segment), never the `collection://` data-source id — and keep a logged `.catch(e => { console.error(...); return []; })` on any `notionQuery` a feature depends on.
- Never combine `RENAME COLUMN` with `ADD COLUMN` targeting the old name in one DDL call — rename alone first, verify it stuck, then add.

**Product Research vs. Strategy vs. Growth Strategy vs. campaign Research — four similarly-named things, easy to conflate:**
- **🔬 Product Research** (`PRODUCT_RESEARCH_DB`) — one fixed record per Product: Customer/Niche/Pain Points/Emotions/Solution/Benefits/Unique Opportunity/Transformation/Offer Structure/Proof Points/Objections (`STRATEGY_FIELDS` in worker.js). "Who are we talking to and why," true regardless of platform/method. This is the "Product Research" modal on the microsite. Every read/write site goes through `findBestProductResearchRecord(hdr, productId)`, which dedupes by most-fields-filled — Notion has no unique constraint and duplicate records for one product have actually happened (`docs/notion-incidents.md` § Split history).
- **📄 Strategy** (`STRATEGY_DB`) — Method Briefs only: many records per product, one per attached Method (`Method` relation always set), the per-Method deep-dive doc. Queried by `Product AND Method: contains {id}`, never by Product alone.
- **🚀 Growth Strategy** (`GROWTH_STRATEGY_DB`) — see its own section below; a title-planning recommendation, not a positioning doc.
- **Research** (`RESEARCH_DB`) — campaign-level (Statement/Unique Opportunity/Keywords/etc.), one per campaign, not product.

The **Leads DB** `Campaign` field is plain text — any campaign form submits to the same DB with a different `campaign` value. The `Fraud Type` field (a Notion select) accepts the values in `validFraudTypes` in `worker.js` — **keep that allowlist in sync with Notion's select options**.

### Design Specification databases

Structured, per-field counterparts to the free-text Visual Production Brief / Production Assembly Package uploads. Auto-populated by `generateVisualBriefPrompt` (`buildTextVideoSpecDraft`/`buildCarouselSpecDraft` in `worker.js`): deterministic technical fields from fixed pipeline conventions; creative fields from one Claude call grounded in the asset's *existing* copy (verbatim, never regenerated). The three format-agnostic shared systems (Color Palette / Typography / Visual Style) resolve via `resolveCampaignDesignDefaults()` — search-or-create keyed by campaign name, seeded once, never auto-patched. Grid & Spacing is per-format; Layout/Diagram Templates shared globally. Full spec: `docs/visual-brief.md`.

**Shared (asset-type-agnostic):**

| Database | ID | Scope |
|---|---|---|
| 🎨 Color Palettes | `b71036ecf4ed49d79ec55d9b97bc2510` | Reusable, one per campaign |
| 🔤 Typography Systems | `e4f778fdca944e268c43a7078613220d` | Reusable, one per campaign |
| 🖌️ Visual Style Profiles | `30864a7b721d4aaea7fa06262f9bdd94` | Reusable, one per campaign |
| 📐 Grid & Spacing Systems | `2a3764e75be24e6aaf008e1d167dc4e1` | Reusable, one per campaign |
| 🔷 Diagram Templates | `96db754fdb444e269124e5fad4ea7c57` | Reusable, one per diagram type (global library) |
| 🧩 Layout Templates | `b455ceb4395e4a8b942ab5031367a8ff` | Reusable, one per layout category (global library); has a `Supported Asset Types` field for cross-type reuse |
| 📤 Platform & Export Presets | `78e89f02e8d4401a838635fc4d505f36` | Reusable, one per platform+format |
| 🖼️ Visual Asset Library | `7c2e1cd157e9480493bc442c80583d95` | Reusable production assets; not yet auto-populated |

**Text Video specific:**

| Database | ID |
|---|---|
| 🎬 Text Video Specs | `3ce83fc9ef8b4dc185219598761abb7f` |
| 🎞️ Text Video Scenes | `afa52f6d81b7416d97696517bed8d9c2` |

**Carousel specific:**

| Database | ID |
|---|---|
| 🎠 Carousel Design Systems | `7195e832480d48909017a9cc3193212c` |
| 🎠 Carousel Specifications | `ff84f1d161504a778e9ed29dfd4e02a6` |
| 🃏 Slide Specifications | `69f9b4be4b9143568d4baacc920fb657` |
| ✅ Carousel QA Runs | `bdefa812e111424194bba11953b32854` |

`Carousel Specifications` carries a `Content Asset` relation back to the Assets DB (dual); `Slide Specifications` relates back via `Carousel Specification`/`Slide Specifications`.

### Design promotion model (non-destructive by default)

Every asset's own resolved design (the actual Color Palette / Typography / Visual Style values it used) is stored **inline on its own spec record** (Carousel Specifications' `Resolved Color Palette`/`Resolved Typography`/`Resolved Visual Style`; Text Video Specs' `Color Palette`/`Typography System`/`Icon Style` fields), independent of what the shared campaign records currently say. Nothing auto-writes to the shared records after their first creation.

Promotion is **explicit only**: `promoteAssetDesignToGlobal` (worker action) copies one asset's resolved value for one category into the corresponding shared record, bumping its `Version` and stamping `Promoted From Asset`. The 🧬 button next to a campaign's Design field opens the **Campaign Design System** panel (`getCampaignDesignSystem`) — current shared defaults plus every carousel/text-video asset's resolved design and a "Promote to Campaign Default" button per unpromoted asset (fires three `promoteAssetDesignToGlobal` calls, one per category). `Design Promoted` (checkbox, both spec DBs) tracks whether an asset's design has been promoted.

### Growth Strategy

`🚀 Growth Strategy` (`GROWTH_STRATEGY_DB`) — one record per generation run, related to a Product and Campaign. **Distinct from** 🔬 Product Research (positioning) and Content Strategy (which is actually the Titles DB). Growth Strategy answers "given that positioning, what should we actually make" — it recommends thematic title groupings, each with title angles and a platform.

Generated via `generateGrowthStrategy` (🚀 button on a product row) — optional `platformOverride` (every grouping targets that platform) or, blank, Claude recommends per-grouping. Reads Product Research + Product fields + campaign Research. Optional `seedTitleId`: a seeding title's own Notes/keywords become the PRIMARY driver instead of Product/campaign Research (which become secondary) — how an operator gives one title its own dedicated strategy (a product can hold several at once, so this never overwrites). Writes properties + a structured page body. **Never creates titles or touches a Method** — purely a reviewable recommendation. Status Draft/Approved/Archived, browsable via the row's "plans" dropdown (`listGrowthStrategies`/`getGrowthStrategy`).

### Strategy Slots and Planning-stage titles

Growth Strategy generation also bulk-creates `🎯 Strategy Slots` (`STRATEGY_SLOTS_DB`) — one lightweight row per planned title angle, grouped under the Growth Strategy that produced them. **A Slot is a placeholder, not a real title** — visible/trackable in the microsite's **Strategies** tab with fill-progress (`getCampaignGrowthStrategies`). Filling one in (`generateTitleFromSlot`, the "+ title" button) writes ONE real Content Strategy title at **Status: Planning**, method-agnostic (no pillar content yet on purpose).

**Strategies-tab display hierarchy (fixed, matches the Information Flow contract's Stage 3): `Product Stack → Product → Strategy (name) → Platform → Arc/Group → Slot`.** A product holds several parallel Growth Strategies; each renders as one collapsible strip carrying its own action row (`stratActionBtns`: ℹ view · 🛰 re-check platforms · 🏷 assign types · ➕ new grouping · ♻️ regenerate · 🚀 launch run · 🗑 delete). **Platform is above Arc** — an "arc" (a `grouping`, i.e. an AI-generated theme) whose slots span platforms appears under each of those platform headers with its slice of slots; the arc is the cross-platform relator, `Sequence` orders the slots within it. **Every level collapses, all collapsed by default.** Frontend: `renderStrategyTree` → `renderStrategyPlatforms` → `strategyPlatformArcs` → `stratSlotRow` in the microsite. `getCampaignGrowthStrategies` returns each strategy's `productStack` + `createdTime` to drive it.

**Planning is deliberately excluded from the Development list.** A title stays in the Strategies tab (grouped under its Slot, or "General"/"Unassigned Planning Titles" if none) until its pillar gets written — the **✍️ Write Pillar** button there (`writeTitlePillar`) writes the pillar AND promotes Planning → Development in the same call. Only once a title reaches Development does it show there, grouped Stack → Product → Strategy → Title.

An unassigned Planning title (no Growth Strategy relation) can either 🔗 attach to an existing Growth Strategy for its product, or 🚀 generate a brand-new one seeded by its own content (`seedTitleId`) — titles never generate a strategy implicitly, always an explicit operator action.

`generateTitlesFromStrategy` (reads a Method's Strategy Brief, "Generate Strategy" button in the Generate Assets modal) also creates titles at Status: Planning, but these carry real drafted content — they typically just need a normal ⇄ status promotion, not the Write Pillar step. `generateMethodTitles` (per-Method "Generate Titles" modal) can optionally ground a run in a Growth Strategy (dropdown + free-text guidance), on top of the method's own framework.

**A Strategy Slot carries Platform + Post Type only — no Method.** Method is chosen exclusively at title/asset-creation time (see [[feedback_dash_methods_pull_not_add]]).

**🏷️ Post Types** (`POST_TYPES_DB`, Name + Rationale) — standalone global taxonomy of content descriptors (Pillar, Intro, Feature Benefit, CTA, Teach, Story, Q&A, …). Distinct from `Sequence` (position in a series) and `Recurrence` (how often), both orthogonal timing metadata. `generateGrowthStrategy` assigns a Post Type to **every individual title**; every strategy must include **at least one Pillar title**. **Slot naming: `"{sequence} – {Post Type name}"`** (e.g. `"3 – Feature Benefit"`), kept contiguous by `removeStrategySlot`/`insertStrategySlot`. Slots also have a `Platforms` relation (→ `PLATFORMS_DB`, distinct from the free-text `Platform`). Worker actions: `getPostTypes`, `createPostType`, `updateStrategySlot`, `removeStrategySlot`, `insertStrategySlot`. Microsite: ✏️ Edit Slot modal, 🗑️ / "+ insert" rows, 🏷️ Assign Types (`backfillStrategyPostTypes`).

**Dated feature history — full write-ups in `docs/strategy-changelog.md` (read there before touching any of these):**
- `runStrategySequenceReminders` (2026-08-24) — nightly `0 0 * * *` cron queuing one Main TD item per "line" (Growth Strategy + Grouping) for the next sequential / due recurring Slot; idempotent by re-derivation. Also `docs/strategy-sequence-next.md`.
- Live Grok grounding (`callGrokTrendingTopics`, `grok-4.6`) — `generateTitleFromSlot` pulls live X trends at fill time for X/Twitter slots. Needs `XAI_API_KEY`; silent-safe without.
- `runListingRepostReminders` → Weekly Planner (2026-09-04) — one `WEEKLY_PLANNER_DB` row per Published `listing` Asset, idempotent via `Source Asset` relation.
- Guides and Runs (`launchStrategyRun`, 2026-08-27) — any strategy is a reusable **Guide**; a **Run** is a Growth Strategy child re-creating the Guide's slots against a Product without AI. 🚀 Launch Run.
- `deleteGrowthStrategy` (2026-08-27) — 🗑️ real Notion archive, cascades to children + slots; real titles unlinked not deleted.
- Offer asset type (2026-09-01/02) — direct-sales asset; `Offer – Pillar` / `Offer – Content Hub` methods hit `generateTitleAssets`'s `/\boffers?\b/i` branch, create ONE Asset (Type "Offer", Status Development) with a fenced `json` **OFFER CARD** block + `Product` relation + `Content Hub` select. Hub chosen at publish time.
- Asset → Method attribution (2026-09-10) — **method is stamped on the Asset**, not the (method-agnostic) title. New `Assets.Method` relation; `assetMethodProp(methodId, assetType)` (`worker.js`, module scope) resolves it — explicit `methodId` else Asset Type → Method Name via `ASSET_TYPE_METHOD_ALIAS` — and every `ASSETS_DB` create spreads it in (all `generateTitleAssets` branches incl. **Content Hub** which previously stamped nothing, the skill actions, `runHubEmailSequence`, `createAsset`, `duplicateAsset`, `createAssetComponent`). `getHubMethodMatrix` now counts **assets** (Development / Publish / Published) by `asset.Method` (title.method = legacy fallback). `backfillAssetMethods` (re-runnable) fills existing assets. Fixes the multifamily-acquisitions Content Hub + Landing Page assets missing from the matrix.
- Single Post method (2026-09-10) — **renamed from `quote card`**; the old `Hook Posts` method + its Grok-plate/HTML-overlay render are archived. Fills one of a **hub's fixed Canva templates** with researched copy — one Asset per iteration, all on the same template for a run (`Asset Type: single post`). `generateTitleAssets` `/\bsingle post\b/i` branch: pick a `templateId` + `contentType` (Hook / Pain Point / Benefit / Informational / Customer Focus / Proof / Objection / Contrarian) + `count`; a forced `submit_single_posts` call writes N posts of `headlinePrimary` + `headlineAccent` + `body` + caption + hashtags + altText; each Asset gets a `SINGLE POST` json block + `Canva Template` stamped, Status Development, **no worker-side render**. Per-hub template registry in KV (`singlepost:templates:<slug>`, tagged to a method) — `getSinglePostConfig` / `buildSinglePostTemplatePrompt` (from the hub Image Spec) / `saveSinglePostTemplate` / `deleteSinglePostTemplate`, managed from the Content Hubs card's **Single-Post Templates** panel + New Template modal. **Stage 2:** `buildSinglePostCanvaHandoff {titleId}` → `.claude/skills/single-post-canva.md` → a Canva-connected Claude session `copy-design`s the template, fills it, `export-design`s a PNG → `saveSinglePostImage` (mirrors `saveOfferImage`: hosts on `Post Image`, sets `Design Link`, leaves Asset Status unchanged). Full spec: `docs/methods-titles-assets.md` § "Single Post".
- Offer images (2026-09-10) — Publish modal **🖼️ Offer images** block for any `/\boffer\b/i` asset: two rows (📸 Instagram background 3:4, 🖼️ Blog thumbnail 1:1), **both WORDLESS plates from xAI Grok Imagine** (`grok-imagine-image-2.0`, synchronous, `XAI_API_KEY`) — headline added later in Remotion/Canva (`make-offer-still`). Nano Banana / Seedream removed. The art direction is the **image spec**: `assembleImageBrief` (worker) gathers the hub design record + campaign Research (`Statement`/`Pain Points`/`Emotions`/`Image Direction` guidance) + the **main product's 🔬 Product Research** (all `STRATEGY_FIELDS`, via `findBestProductResearchRecord`) + the asset's title; `writeImageSpec` → the full spec (one Claude call). `generateOfferImage {assetId,kind}` → assemble → spec → 2nd Claude call writes a format-tailored Grok prompt → xAI render → `{imageUrl,spec,sync:true}` → `saveOfferImage` (also takes `fileData` b64) rehosts on GitHub Pages, `?v=` cache-bust, → `Instagram Background`/`Thumbnail`. `getImageBrief {campaignId|assetId|hubSlug}` returns the spec for the Content Hubs card; `saveImageGuidance {campaignId,text}` writes Research `Image Direction`. Standalone CLI **`scripts/grok-image.py`** (`--hub`, `--kind`, `--asset-id`). Full spec: `docs/methods-titles-assets.md` § "Offer images".
- Intended Method tag on Development titles (2026-09-10) — a **method picker** on the bulk "Add Development Titles" modal (`index.html` `titleModal`) and the microsite's "Set Strategy" modal (`titleStrategyModal`), both writing the title's existing (method-agnostic) `method` relation as a pure tag — it doesn't affect title content. `createDevTitles` now accepts `methodId`; `updateTitleStrategy` now accepts `methodId` alongside `growthStrategyId`/`productId`, same send-only-if-changed contract. `getHubMethodMatrix`'s **dev** count switched from asset-status-Development counts to **Development-status TITLES tagged with the method** (hub via title Campaign, landing page via title product) — pub/pubd stay asset-driven (Publish/Published only).
- Carousel method consolidation (2026-09-11) — per operator direction ("I want one method called carousel for now"), the "carousel — Benefits Carousel LTE Template CSV Export" method was **renamed to `Carousel`** and is now the one production carousel method; "…BRN…", "…Template CSV Export", "…evaluate List Carousel…", "…Growth evaluate" are all superseded, kept in Development as raw material (never deleted). Its `generateTitleAssets` branch (the generic `/template csv/i` path, now also matched by exact name `/^carousel$/i` since the short name no longer contains "template csv") gained a **per-hub Canva template registry + picker** (KV `carousel:templates:<slug>`, same shape as single post's — `getCarouselConfig`/`saveCarouselTemplate`/`deleteCarouselTemplate`), simpler than single post's (no content-type/iterations — one asset per run): an explicit `templateId` wins, else the hub's first registered template, else the legacy fallback (the Method's own single `Template` property — unaffected for non-hub campaigns, which have no per-hub registry). Generate Assets modal: **Template** `<select>` + **+ new template** (name + Canva link only, no AI-generated background) shown when the method name is exactly "Carousel". `ASSET_TYPE_METHOD_ALIAS["carousel"]` updated to `"Carousel"`. Frontend gotcha: `gaMatchSkill` now explicitly excludes exact-name "Carousel" so it doesn't fall into the *other*, unrelated `/carousel(?!.*template csv)/i` → `generateCarouselPreview` real-image-rendering entry in `GA_SKILL_METHODS` (that regex's exclusion relied on the old long name always containing "template csv").
- SEO audit — Phase 1 of a bigger keyword-cluster/silo system (2026-09-11) — `extractSeoFacts(html, url)` uses Cloudflare's native **HTMLRewriter** to crawl a hub/landing page's LIVE deployed HTML (title/meta/OG/canonical, H1s/H2s, image alt coverage, internal/external links, word count) — grounded, not simulated. **Distinguishes "no H1" from "H1 present but empty at parse time"** (`h1Count` vs `h1s.length`): several hub pages render their hero/nav via client-side JS from an empty markup shell, which a non-JS crawler never sees — a materially different, worse finding than a missing tag, confirmed live against the surf-vacations hub during build. `runSeoAudit {campaignId}` also pulls the campaign's Research `Keywords` + every Publish/Published asset under it, grades everything against a **fixed, hand-maintained `SEO_AUDIT_CHECKLIST`** (not live-web-search-grounded — refined incrementally per operator direction) via one forced Claude tool call. Staged in KV (`seoaudit:<campaignId>`); `getSeoAudit`/`commitSeoAudit` freeze it onto the Research record's new "SEO Audit" field, same stage→commit shape as `saveImageSpec`. Content Hubs card: **🔍 SEO Audit** section (↻ Run audit / findings + action items / 💾 Post to brief). Next slice: the keyword-cluster/silo builder + product recommendations (P2-P4 in the operator's own phasing, tracked in the "Method pipeline grid" artifact).
- Method explainer (2026-09-11) — a "❓ How this works" box in the method-edit modal (opened by clicking a Hub Method Matrix column header): a plain-prose explanation of what the method produces and how, distinct from the raw Notion Notes/body shown right above it in the same modal. `generateMethodExplainerText(env, methodId)` (one Claude call, explicit instruction against jargon/headers/bullets) → cached in KV (`methodexplainer:<id>`) via `getMethodExplainer` (generate-once, cheap thereafter); `regenerateMethodExplainer` forces a fresh pass when the operator has since edited the method's own body.
- SEO keyword clusters/silos (2026-09-11, continuing the SEO Audit system) — new **🔑 Keyword Clusters** Notion DB (`SEO_KEYWORD_CLUSTERS_DB`, `28ece99103064fc6874aa45cd17b81e6`: Name/Cluster Keywords/Rationale/Status/Campaign) — deliberately distinct from the pre-existing `KEYWORD_CLUSTERS_DB` constant, which is the unrelated standalone Knowledge Atlas pipeline. `generateKeywordClusters {campaignId, guidance?}` groups the campaign's Research Keywords into 3-8 thematic clusters (one forced Claude tool call), aware of already-committed clusters (a re-run covers what's left) and existing product names (context only — **never matched against**, per operator: "recommended is ideal and does not pass over existing products"). Staged in KV (`seoclusters:staged:<campaignId>`); `updateStagedKeywordCluster` edits a candidate in place; `commitKeywordCluster` writes the real Notion row; `archiveKeywordCluster` for cleanup. Live-tested end to end on surf-vacations (generate → edit → commit → read-back all confirmed working, including the new DB's Connections sharing). Hierarchy note for the next slice (product creation from a cluster): a cluster's Name is meant to become its member products' existing free-text **Product Stack** label (reusing that mechanism app-wide, not inventing a parallel one). **Superseded by the next bullet** — this UI moved out of the Content Hubs card into the microsite.
- Keyword Clusters + Cluster Ideas move to the microsite; hub card keeps only On-page SEO (2026-09-11) — per operator direction, keyword-cluster staging doesn't belong on the dashboard's Content Hubs card; it's now built into every campaign's admin microsite (`microsites/hard-grind/index.html`, the sync source — `python microsites/sync_microsites.py` propagates), Keywords & Notes tab. That tab's Keywords column is relabeled **Main Keywords** (the one keyword set the campaign actually uses — On-page SEO Audit still reads this same Research `Keywords` field, unchanged) with a new **SEO Clusters** subsection below it: committed clusters + staged candidates, each its own collapsed group (purple = committed, amber = staged — same collapsed-by-default convention as Products' Product Stack groups, `COLLAPSED_KW_GROUPS`/`SEEN_KW_GROUPS`, session-only). **Naming convention:** a cluster's name is its single top/most-representative keyword from the pool, exactly as it appears there — not an invented phrase (`generateKeywordClusters` and the new `regenerateKeywordCluster` prompts both enforce this). New **`regenerateKeywordCluster {campaignId, clusterId, guidance?}`** regenerates exactly ONE staged cluster (every other staged/committed cluster's keywords passed as fixed/already-claimed, so a per-cluster ↻ regen button doesn't clobber siblings) — the bulk `generateKeywordClusters` action still covers the initial batch. New **`removeStagedKeywordCluster`** discards one staged idea outright (no Notion write, nothing was ever created). The Product Ideas column gained a parallel **Cluster Ideas** subsection: one collapsed group per staged cluster (named after that cluster), each with its own **`generateClusterProductStacks {campaignId, clusterId, guidance?}`** ("↻ propose products") — product concepts staged inline on the cluster object's own `products` array, invented fresh from that cluster's keywords, **never matched against existing products and never committed to the real Products DB** (pure ideation, per operator: "none of them are committed they are just ideas"); `removeClusterProductStack` dismisses one proposal. The pre-existing flat, Research-field-backed Product Ideas search (`getProductIdeas`/`runProductIdeas`/`r-prodideas`) is untouched and still there above this new subsection. Hub card's SEO details section is renamed **On-page SEO** and now holds only the 🔍 SEO Audit block — no keyword-cluster UI there anymore; its copy now says explicitly that it grades the page against "the campaign's committed keywords," i.e. Main Keywords set in the microsite.
- Title Status is independent of Asset Status (2026-09-11 fix) — a dozen+ `generateTitleAssets` branches (carousel, avatar video, text video/reel, explainer, offer, resume/job, t-shirt, news-blog rebuild, SEO pillar post) used to flip the **source title's own `Status` to "Publish"** the instant its first asset was created — a carryover from before titles became stage-driven ([[feedback_dash_dev_section_stage_driven]]). All of those writes are removed; a title's Status is now exclusively the operator's call (⇄ button / Set Strategy / stage promotions), never touched by asset generation, even though an asset relates back to its title. One-time (re-runnable) data fix: **`revertPublishedTitlesToDevelopment`** action — reverts every Content Strategy title still at Status "Publish" back to "Development", rate-limited/resumable same as `backfillAssetMethods`, never touches Assets. Triggered from the Hub Method Matrix's **⟳ revert titles** button (`hamRevertPublishedTitles`).

## Writer field catalog + per-type specs (2026-11-02)

One **field catalog** (every writable Assets property: the classic Publish fields + every field a 🧭 Writing Spec names + fields added from the Writer, KV `writer:catalog`). An asset **type's Writing Spec** decides which catalog fields it fills and holds **its own rule + limits** per field (same field, different rules per type); no spec → platform defaults. ② Publish (`pubContext {assetId, writeAs}`) has **Write as** (any asset type), a field card per spec field showing that type's rule (✎ Rule → draft, ⇪ Fold into spec = guidance + approved value → proposed rule, ✓ Commit), **＋ Field** (catalog or new), **Set this asset's type**, and **＋ Create child** (`pubCreateChild`: Development, Parent Asset = this, title/campaign/product copied). Any asset with a Parent Asset gets the parent's filled fields as **THE PARENT** brief in every field prompt (External Parent → children). Spec edits are only ever **Draft** rows (`pubSpecDraft`); `pubSpecCommit` makes one live and supersedes the old committed row. ① Write's picker lists every asset type (`sys:`) — a spec'd type drives the draft's fields and rules; `writerSave` accepts system types. Spec fields **Filled By Operator** (text, e.g. Offer Roundup's Affiliate Links) show as cards you fill — the writer reads them, never writes them; a type's committed **Rule** rows go into every field prompt. **Offer Roundup** (2026-11-03): a general Offers-section article featuring several affiliate picks (Affiliate Links → Offer Page roundup with disclosure + one honest limitation per pick); publishes through the offer-blog path because the type name contains "Offer".

## Lead Sourcing engine (Globals tab · 🧲 Sourced Leads)

Standalone, extensible lead-sourcing pipeline (2026-09-08). Pluggable source
adapters → normalize with a full source trail → dedupe (KV index) → stage in
`SOURCED_LEADS_DB`. `enrichSourcedLead` runs one grounded Claude call per lead
for buyer type / deal-type-wanted / psychological profile / Active + Data-Confidence
scores. Deal classification is parsed from the source listing title/blurb by a
deterministic keyword classifier (`classifyDealFromText`), then optionally refined
by enrichment. Nightly cron `runLeadSourcing` is **opt-in** — no-ops unless a
vertical key is in KV `leadsrc:auto` (panel toggle), so there's no standing Apify
bill. Never touches production Campaigns/Products/Methods/Strategy/Research/Leads.
Adapters: `crexi` + `loopnet` (Apify, live), `manual` (live), `county` + `broker`
(stubs). Add a vertical → `LEAD_VERTICALS`; add a source → `LEAD_SOURCE_ADAPTERS`.
**Full spec + how to extend + setup checklist: `docs/lead-sourcing.md`.**

## Keywords tab (Google keyword research · 2026-09-25)

Real Google search-demand data via the **Google Ads API v25 `KeywordPlanIdeaService.GenerateKeywordIdeas`**, stored in
**D1 `keyword-research`** (binding `KWDB`, schema `worker/kw-schema.sql`). Standalone — never writes to Notion.
- Auth: service-account JWT from secret **`GOOGLE_ADS_SA_KEY`** (Cloud project `keyword-research-509700`, which holds
  **Basic** access — developer tokens were sunset 2026-09-09). `[vars]` `GOOGLE_ADS_LOGIN_CUSTOMER_ID` / `KW_CUSTOMER_ID`
  = the Gs2020 manager `3025934670` (it serves keyword ideas directly), `KW_DAILY_BUDGET`. Access token cached in KV `kw:gtoken`.
- Actions (`handleKeywordAction`, module scope, hooked just before "Unknown action"): `kwStats`, `kwRuns`, `kwStartRun`,
  `kwStepRun`, `kwStopRun`/`kwResumeRun`, `kwDeleteRun`, `kwResults` (server-side sort/filter/page), `kwExport` (≤20k rows).
- **Every search is a run.** Quick = depth 0 (one request). Discover = the tab loops `kwStepRun`; **each step makes at most
  one Google request** and every limit (depth, seeds/level, filters, max requests/keywords, daily budget) is enforced
  server-side. Cache-first: identical request within 30 days is never re-sent. `kw_frontier` holds depth/parent/root lineage.
- Same data model as the local CLI at `~/keyword-research` (Python + SQLite) — that tool is a separate, local-only store.
- **Intent** (`kwIntent`, rule-based): hire / buy / research / tool / learn / career / brand / general + local/brand flags, stored
  on `kw_metrics`; **Intent map** panel (`kwIntentMap`) + intent × concept-group crosstab; `kwReclassify` after rule changes.
  Multi-column sort (`sorts: [{col,dir}]`), checkbox run sets (`runIds: [..]`).
  **➕ Add to run** (`kwAugmentRun`): new seeds explored inside an existing finished run — same market, budgets added on top
  of what it used, `params.augment.roots` = the pass's roots (known-but-unexpanded keywords count), root phase ignores the
  run's URL/site seed and batches by `seeds_per_request`, Discover candidates limited to `root_seed_id IN augment.roots`.
- **D1 read budget (free tier = 5M rows scanned/day):** the tab never queries D1 per click. Each run is read once into a
  KV snapshot `kwsnap:run:<id>` (`kwSnapshot`; built on finish/stop, dropped on delete/reclassify; running runs served live,
  uncached; `kwsnap:meta` holds keyword counts). Filtering, multi-sort, paging, intent map, crosstab, run combining and
  exports are all in-browser (`kwCore*` in index.html). `kw_runs.keywords` is a running counter — never `COUNT(*)` the
  frontier per step. `kwResults`/`kwIntentMap`/`kwExport` still exist server-side but the tab no longer calls them.
  **Before adding any kw_* query, check its plan on a local SQLite copy for per-row scans.**
- **Bridge to campaigns (2026-09-25):** tab row checkboxes → `kwSendKeywords` — `main` appends to the campaign's Research
  `Keywords` (dedup, never replaces), `cluster` stages an SEO cluster in KV `seoclusters:staged:<campaignId>` (name = highest-volume
  keyword, `source: "keywords-tab"`), `campaign` creates Campaign (Planning) + Research (Draft) seeded with the keywords.
  **Research reads the store:** `kwDemandBlock(env, keywords)` injects real volume/bid/intent/trend + related high-demand searches
  + intent mix into `regenerateKeywords`, `generateKeywordClusters`, `generateProductKeywords`, `regenerateTitleKeywords` and
  both steps of `generateClusterProductStacks`. Returns "" when the store has nothing relevant — prompts then behave as before.
- Worker deploys with a D1 binding: if the GitHub Action's `CLOUDFLARE_API_TOKEN` lacks **D1 read/edit**, deploy locally
  with `cd worker && npx wrangler deploy` (OAuth login has d1 write).

## Grok background variety rubric (2026-09-25)

`generateSocialBackgroundForAsset` (single-post Post Image — used by the bulk 🎨 Generate Backgrounds and the modal's ✨ Generate)
no longer builds the Grok prompt from spec + title alone (batches came back as one repeated desk scene). Claude now returns
`SCENE:` + `PROMPT:` under a rubric: message → concrete visual metaphor (asset `Body` + content type from the title),
no reuse of the campaign's recent scenes (KV `bgscenes:<campaignId>`, last 12, appended per render — bulk runs are
sequential so they see each other), a different camera viewpoint; spec palette/light/Never-list and the left/top text zone kept.

## Generated-image hosting → R2 (2026-09-25)

`saveOfferImage` (every Grok/Kie render + uploads: Post Image, Instagram Background, Thumbnail) now stores each render in
R2 `dash-media` at a **unique** key `images/<deployPath>/<slug>-<kind>-<ts36>.<ext>` → `MEDIA_PUBLIC_BASE/...` — live instantly.
(GitHub Pages reused one filename per asset, took ~1 min to publish, and served `max-age=600`, so the UI cached the OLD picture;
it also committed 4-5 MB PNGs to the repo.) Bucket CORS (`worker/r2-cors.json`: GET/HEAD from `*`) keeps canvas text
compositing (`img.crossOrigin='anonymous'`) working. GitHub path stays as a fallback when `env.MEDIA` is missing.

## Buffer API keys (Platforms tab · 2026-09-25)

One Buffer account per campaign. Keys are **write-only**: Platforms tab → a campaign's `buffer` cell (shows 🔑 key /
no key) → modal box → `bufferSaveKey` validates the key against Buffer's GraphQL API, then stores it AES-GCM-encrypted in
KV `buffer:tok:<campaignId>` (secret **`BUFFER_KEY_ENC`**; only last-4 + org names are ever returned). Channel pick →
`bufferSetChannel` → KV `buffer:chan:<campaignId>` (+ mirrored to the Logins record's `Buffer Profile ID` if one exists).
`resolveCampaignBufferLogin(campaignId, dashId, env)` prefers the KV key, falls back to the legacy Notion
`Buffer Access Token` field. **Rotating/deleting `BUFFER_KEY_ENC` makes every saved key undecryptable** — they'd need
re-pasting. **Sending:** microsite Publish modal → 📤 Send to Buffer → `sendAssetToBuffer` (always a Buffer DRAFT): carousel =
slide-NN.png under Design Link; video types (`/video|reel|short|explainer|avatar/`) = asset `Video URL` (public permanent
https MP4 — Buffer fetches it at publish time); everything else = `Post Image` (also shown for offers now). Caption = the
modal's Post Caption + Hashtags. **Channel = per asset:** one Buffer account holds ≤1 channel per platform, so the asset's
`Platform Name` picks it (`bufferPickChannel`: Instagram asset → the account's instagram channel); the Publish modal shows it
in a dropdown (`bufferChannelsForAsset`) you can override. An asset made for a platform the account lacks is **never
rerouted** — it errors. The Platforms-tab channel (`buffer:chan:<id>`) is only the default for assets with no social platform. `sendCarouselToBuffer` (carousel review page) still exists. **care-gap-v2 is NOT covered by `sync_microsites.py`** (own
layout) — every Publish-modal feature must be ported to `microsites/care-gap-v2/index.html` by hand (done for Buffer 2026-09-25). **Video hosting:** R2 bucket `dash-media` (binding `MEDIA`,
public r2.dev base in `[vars] MEDIA_PUBLIC_BASE`); Publish modal ⬆ Upload → raw POST `?upload=video&assetId=&name=` with
`X-Hermes-Token` (handled right after OPTIONS, before JSON parsing; streams to `videos/<assetId>/…`, ≤100 MB) → sets `Video URL`.

## HyperFrames Reel method (2026-09-26)

Method **HyperFrames Reel** (Methods DB, Live): 20s 9:16 kinetic-text Reel (hook 0-5s → 3 beats → CTA 17-20s).
- **Template:** `hyperframes/reel-kinetic/` (HyperFrames composition; variables hook/beat1-3/cta/brand/bgImage/bg/ink/accent/
  displayFont/bodyFont; 15 hub fonts bundled in assets/fonts — no network at render). Publish to R2 with
  `python hyperframes/publish-template.py reel-kinetic v<N>` and point `HF_TEMPLATES` (worker.js) at the new version — never overwrite.
- **Copy:** `generateTitleAssets` `/hyperframes/i` branch → N assets (Asset Type "HyperFrames Reel", Status Development,
  copy as JSON on `Video Spec`, Post Caption, Hashtags ≤5). Frontend `gaMatchSkill` excludes it from the old `reel` Text Video skill.
- **Render:** asset row 🎬 Render → `hyperframesReel {assetId, op:"render"}` → HeyGen `POST /v3/hyperframes/renders` (project by R2 zip URL,
  variables from Video Spec + hub tokens/fonts/logoText + plate = Post Image → Instagram Background → Research Approved Plate),
  `callback_url` = worker `?hfhook=1&a=<assetId>&s=<HMAC("hf:"+assetId)>`. `hfFinalize` re-reads the render from HeyGen, copies the MP4
  to R2 `videos/<assetId>/`, sets Video URL + `Video Render` note; render completion leaves Asset Status unchanged at Development.
  `op:"check"` = the polling fallback. KV `hf:asset:<id>`.
- Secret **`HEYGEN_API_KEY`** (HeyGen account, billed per render credit). Publish → Buffer as an Instagram Reel (existing video path).
- **v2 (2026-10-28)** renders both shapes: the Reel (hook/beat1-3/cta) and the **single post story** (`areas` JSON `[{kind,text}]` + `format`).
  One full-length `#stage` clip built at load; render length comes from the timeline (no root `data-duration`). Story play rules by
  format: stack (Talking Back & Forth bubbles / Visuals cards / Clone panels), split (Green Screen), replace (the rest). Display font →
  title/subhead, body font → blurb/body/CTA. Copy is never clipped.

## Single post story (2026-10-28)

Short silent 9:16 text video written from a **🎯 Strategy Slot**. **One method** — Methods DB `single post story` — holds every writing
rule (constants, video rules, area hierarchy title > subhead > blurb > body > CTA + word budgets, 8 formats as area lists in reveal
order, 7 angles, 12 post types in §6). A slot holds pointers only: Title, `Format` (select), Angle, `Type` (post type name),
`Method Name = single post story`. Strategy **56-Slot Loop** (Growth Strategy) = 8 formats × 7 angles per title; grid on its page.
- **Write:** `storyWrite {slotId | strategyId [+titleId]}` → creates the Asset (Type `single post story`, slot pointers + hub booking
  link in `Description`) → the governed **`writeAsset`** pipeline (Current Methods row "Single Post Story", contract `Story Areas` +
  `Post Caption`) → checks the areas against the method's format list + budgets (one rewrite if they miss; never trims) → `Video Spec`
  v2 + Status **Publish** + slot **Filled**. Misses after two writes → asset left at Development, slot stays Open.
- **Booking link:** Logins `Booking Link` for the campaign, else a dummy URL.
- **Creation → cron:** `storyStart {strategyId,titleId}` (modal ✍ Create — first 10) queues 10 random Open slots of the title and puts
  the strategy on the loop (KV `story:sched`; any `storyWrite` also schedules a never-scheduled strategy; an operator ⏸ Stop via
  `storySchedule {on:false}` is never overridden). Monday `15 0` UTC (= Sunday night US) → `storyCronEnqueue` queues the next 10 of the
  current title (first in the strategy's Titles order with a pillar + Open slots; slots copied from the grid when a title has none);
  `*/4` → `storyCronTick` writes up to 3 per tick. Log: `storyLog`. Status rule: asset Publish = written, waiting in the Publish modal;
  slot Published only when the operator sends it to Buffer (`sendAssetToBuffer` flips it; stories send as video).
- **Look = global presets** (KV `presets:v1`: typography {display, body} → display = title/subhead, body = blurb/body/CTA; colour
  {bg, ink, accent}; motion {pace}) — `presetsGet` / `presetSave` / `presetDelete`; an asset only references names on its `Presets`
  property (`assetPresetsSet`); no reference = hub design. `hyperframesReel` applies them (template v3 `pace`).
- **Backgrounds = one shared, reusable pool** (KV `backgrounds:v1`, uploads on R2 `backgrounds/`): `backgroundsGet` / `backgroundAdd
  {name, url | fileData}` / `backgroundRemove` / `assetBackgroundSet {assetId, backgroundId}`. An asset stores only the reference
  (`Presets.background`), never a copy; one background serves many posts across titles and asset types, and assigning never consumes
  it. New stories get the next pool background in rotation (KV `backgrounds:rot`). Render: pool reference → asset's own image →
  campaign plate.
- **UI:** Content Hubs 2 create modal → **Strategy** dropdown on single-post rows (One-off post / Carousel / story strategies →
  Create first 10, Stop/Resume cron). care-gap Publish modal → 🎬 story panel (`storyAsset`): areas read-only, preset pickers +
  ＋ New preset, Render, this title's slots (written link to their asset, Open listed only). Asset row 🎬 Render covers stories.

## Cron Scripts panel (Globals tab · ⏰)

Read-only registry of everything on a schedule — the counterpart to the 🤖
Automations wishlist (which lives on the TD tab). `CRON_REGISTRY` in `index.html` is a **hand-maintained
mirror** of `worker/wrangler.toml` `[triggers] crons` + the `scheduled()`
dispatcher in `worker.js`. When a cron job is added / removed / re-timed, update
`CRON_REGISTRY` to match (and `runLeadSourcing`'s entry if its gating changes).

## Visual Brief

**Visual Brief** = a single-paste, three-stage ChatGPT handoff (🎨 button → setup modal → clipboard). Stage 1 = Visual Design Card, a single ASCII/box-drawing mockup page critiqued in-chat, never uploaded. Stage 2 = three files returned together: `VISUAL_PRODUCTION_BRIEF.md` (→ 📄 Brief → `Visual Production Brief`), `ASSEMBLY_INSTRUCTIONS.md` (→ 🧱 Package → `Production Assembly Package`), `ASSEMBLY_MANIFEST.json` (→ 🧾 Manifest → `Assembly Manifest`, validated as parseable JSON). `assembleAsset` gates on all three uploaded.

`runAssembleAsset` re-renders from the current Assembly Manifest via the **`MANIFEST_RENDERERS`** registry (keyed by Asset Type) before packaging the review page — **carousel is the only entry today**; Text Video has none (nothing in a Worker can run ffmpeg/Remotion/ElevenLabs). Add one registry entry to give a new asset type auto-render. The Assembly Review page takes change requests for any asset type: **Design Parameters** (direct field edits → `updateAssetManifestFields`, no LLM) and **Request a Change** (free text → `refineAssetManifest` → Claude). Both re-render in place if a renderer exists, else return a fresh Claude Code handoff prompt.

Every Visual Brief prints a `# Editing Authority` section with four tiers ChatGPT must respect (Immutable / Constrained / Mutable / Derived at production), and the Custom Remotion Build path carries a mandatory render sequence (never just speed up an animation to make it fit).

**Full spec + history — read before editing this system: `docs/visual-brief.md`.**

## Admin Microsite System

Each campaign gets its own admin microsite at `microsites/{deploy-path}/index.html`.

**To deploy a new microsite:**
1. Copy `microsites/microsite-index.html` to `microsites/{deploy-path}/index.html`
2. Change exactly 4 JS constants (lines ~351–354) and 2 Notion links (line ~94):

```javascript
// JS constants — unique per microsite:
const WORKER_URL  = "https://jolly-darkness-5dcc.trailnotes2026.workers.dev"; // same for all
const CAMPAIGN_ID = "{notion-campaign-page-id}";   // Campaigns DB page ID
const RESEARCH_ID = "{notion-research-page-id}";   // Research DB page ID (for Notion link only)
const SITE_URL    = "https://cabuzzard.github.io/dash/microsites/{deploy-path}/";
```

```html
<!-- Notion links in SEC 1 (~line 94): -->
<a href="https://www.notion.so/{campaign-id}" ...>↗ Campaign</a>
<a href="https://www.notion.so/{research-id}" ...>↗ Research</a>
```

3. Push to GitHub (`git add`, `git commit`, `git push`)
4. Set the `"microsite"` URL property on the Campaign record in Notion to `https://cabuzzard.github.io/dash/microsites/{deploy-path}/` — this feeds the **STE** column in the overview
5. Set `Web Page URL` on the Research record to the microsite URL

**To update all microsites** (after changes to the template): edit `microsites/hard-grind/index.html`, run `python microsites/sync_microsites.py`, `git add microsites/`, commit. The sync preserves only the unique header block (4 JS constants + 2 Notion links per site).

## Live (Public) Campaign Sites

Public lead-gen pages at `web/{deploy-path}/index.html`.
Live URL pattern: `https://cabuzzard.github.io/dash/web/{deploy-path}/`

- No auth — just the lead form with Cloudflare Turnstile CAPTCHA
- Turnstile site key: `0x4AAAAAADUjP18lSj4N0zt1` (production, same domain for all pages)
- Submit to worker: `{ action: 'submitLead', campaign: '{deploy-path}', email, phone, fraudType, note, tsToken }`
- `fraudType` value must be in the worker's `validFraudTypes` allowlist
- Set the `"live site"` URL property on the Campaign record in Notion — this feeds the **LVE** column in the overview

## Content Hubs

Content-marketing home pages (blog / newsletter / social / product links) at `web/hub/{slug}/index.html` — one per campaign or product, all sharing the `web/hub/hub-template.html` layout. See `web/hub/README.md` for how to build one.

**Hosting (as of 2026-09-03):** every hub lives on **Cloudflare Pages** project `dash-hubs` (account `Trailnotes2026@proton.me`, `9d5b533bbd24bbd32be65bb747a13d8c`). `web/hub/_worker.js` (Pages advanced mode) Host-routes each custom domain to its subdir (map in the `HUBS` const). Deploy: `.github/workflows/deploy-hub-pages.yml`. Preview at `https://dash-hubs.pages.dev/<slug>/`. Also on GitHub Pages at `https://cabuzzard.github.io/dash/web/hub/{slug}/`. **Email stays on Bluehost.** Full runbook: `web/hub/CLOUDFLARE-ROUTING.md`. Pre-CF-Pages Bluehost history + the WP-park blocker: `docs/hub-hosting-history.md`. `creative-flow-guitar` stays on Bluehost for now (in the `_worker.js` map for one-step migration later).

Hub pages are self-contained (relative/anchor links, Google Fonts, one absolute `WORKER_URL` fetch) so they serve from a domain root with no rewriting. Structural JS edits are hand-synced across the 8 hub files (`build-hubs.mjs` only owns `<head>` meta + fonts + tokens).

**Privacy policy (2026-09-24):** every hub has `<slug>/privacy/index.html`, **generated** by `node scripts/build-hubs.mjs` from `web/hub/privacy-template.html` (tokens/fonts/brand/email from `hubs.design.json`, domain from `_worker.js`; hubs with no `email` fall back to `info@webguyleadgeneration.com` with a warning). Edit the template, never the generated copies. Each hub footer carries a **static** `<a href="privacy/">Privacy policy</a>` (static on purpose — Google's brand-verification crawler doesn't run the JS that fills `footLegal`). Added so `aisystemimplementation.com` can serve as the brand-verified home page for the `keyword-research-509700` Google Cloud project (Google Ads API Basic access).

**Design is a Research field now (2026-09-10):** the visual direction is **the Design section of the Campaign Research record** — a Stage-1 Information-Flow artifact, same tier as `Palette`/`Fonts`, not a standalone brief. Fields: `Visual Register` · `Photography Direction` · `Visual Avoid` (generated by **`generateResearchDesign {campaignId}`** from campaign + main-product research) + `Design Notes` (operator's own, written by `saveImageGuidance`). Content Hubs card's **Design** section: ↻ Regenerate palette / fonts / **design direction**, shows all four. `assembleImageBrief` reads these as authoritative (richest Research record, same scoring as `getHubPalette`); `hubs.design.json` `design.subject`/`audience`/`photography`/`avoided` are **fallback only**. `writeImageSpec` grounds itself in `getInformationFlowContext(env)`. The **copyable "Image plate spec"** field (**`getImageBrief`** → `assembleImageBrief` + `writeImageSpec`) is the assembled output; **✎ Guidance** modal edits `Design Notes`. Same spec `generateOfferImage` renders the offer plates against. The **Information Flow Contract** (Stage 1) now lists these Design fields and states "the Design section is a Stage-1 artifact — everything visual downstream inherits from it"; the old Stage-6 "gpt-image handoff" open question is replaced with a model-agnostic note.

**Design spec (2026-10-09) — supersedes the free-text image spec in the Design panel:** `shared/design-panel.js` now edits a structured **FIELD → VALUE** spec (worker `designSpec` → `handleDesignSpec`, schema `DS_SCHEMA`): 176 fields in 3 tiers — **1 · Web & content layout** (intent, color, type, layout, components, content, motion) · **2 · Image specifications** (every image) · **3 · Asset image specs** (`DS_ASSETS`: hero, signup, single post, carousel slide, story, blog/YouTube thumbs, offer bg × `DS_ASSET_FIELDS`). Each field `{v: data, why: one plain line, src}`. KV `design:spec|stage|inputs|job:<cid>`. **Inputs, in order** (`dsInputsBlock`, given to every engine): keywords + live search of the page-one sites → seed photo (R2 `design/<cid>/`) → `build` (Claude streamed, web_search + vision, fills every field, ~4 min, runs inside the request — `waitUntil` dies ~30s after the response) → `chatPrompt`/`chatReply` (ChatGPT, additive) → `text` override (authoritative) → `grok` (web + X search, additive). `dsMerge` ranks manual > text > photo > keywords; additive sources fill empty fields and park other values as `alt` suggestions. 💾 Save → KV + rendered lines into Research `Image Spec` (all image engines read it) + `saveHubBrief` (palette/fonts/direction mapped from the color/type/img fields); ⇪ Publish → `publishHubDesign`. The hub HTML/CSS does **not** read layout/component fields yet — only palette + fonts reach the page.

**Content-hub blog (2026-09-02):** `publishSeoPostToLiveSite` writes each published `SEO Post` / `Blog - SEO - News` asset for a hub campaign (`HUB_SITES`) to `web/hub/{slug}/blog/{post-slug}/index.html` + `blog/index.html` + `blog/posts.json`, styled from that hub's tokens/fonts in `web/hub/hubs.design.json`. Non-hub campaigns fall back to `web/{deployPath}/blog/`. The **journal** section is live-fed by `getHubBlog` (reads `blog/posts.json`). Operators create posts: **📝 make into article** on a News Feed row → `createNewsBlogTitle` → 🧩 Generate Assets. Full flow: `docs/methods-titles-assets.md` § "Blog - SEO - News".

### Point a custom domain at a hub

1. Cloudflare "Add a Site" → confirm MX imported → switch the registrar's nameservers to Cloudflare's → add the domain as a custom domain on the `dash-hubs` Pages project. (Bluehost-era steps: `docs/hub-hosting-history.md`.)
2. `web/hub/_worker.js` → add the domain → slug mapping in the `HUBS` const.
3. `worker/worker.js` → add the domain **apex + www, `https://`** to the `HUB_ORIGINS` set, then deploy. The hub's JS calls the worker; from a domain not in `HUB_ORIGINS` those calls fail CORS silently (`Access-Control-Allow-Origin` is per-request via `resolveOrigin()`; `Vary: Origin` set).
4. `index.html` → set `domain:` on the hub's `HUB_SITES` entry; tick the **Domain** cell in the Content Hubs tab (`domainlive`, non-crit).
5. Campaign's `"live site"` property → the custom-domain URL.

### Current hub → domain routing

| Hub slug | Campaign | Domain | Routing |
|---|---|---|---|
| `creative-flow-guitar` | Creative Flow Guitar — Weekly Sessions | `creativeflowguitar.com` | ✅ serving over https (Bluehost; doc root `~/creativeflowguitar.com`) |
| `ai-implementation` | Sm business software tools | `aisystemimplementation.com` | ✅ serving over https — re-verified 2026-09-04 |
| `sunflower-acres` | Sunflower Acres | `accessiblefarms.com` | ✅ serving over https — re-verified 2026-09-04 |
| `care-gap` | Fundraising Caregivers - Stable Home | `stablehomefoundation.com` | ✅ serving over https — re-verified 2026-09-04 |
| `owners-rep` (Build Watcher) | Build Watcher | `homestructionconsulting.com` | ❌ not a cPanel addon domain yet — genuinely still broken, needs to be added first |
| `home-services` | Home Services | `generalservices2020.com` | ✅ serving over https — re-verified 2026-09-04 |
| `surf-vacations` | Surfing Vacations | `outsidesessions.com` | ✅ serving over https — re-verified 2026-09-04 |
| `mountainwize` | 🏔️ Mountainwize Coaching — Purpose | — (shortlist: `mountainwize.com`) | — |

**2026-09-04 correction:** the WP-service-park entries above were stale — re-checked all five live in-browser and they load their real hub content over https. Whatever fixed the parking issue happened outside a Claude session. Don't trust a "parked" diagnosis without re-verifying live first. Only `homestructionconsulting.com` remains actually broken (never added as a cPanel addon domain at all). Dash tab has a **Routing** column (`hubRoutingCell`, `HUB_SITES[].routing` / `.routingNote`); shared diagnosis is a comment above `HUB_SITES` in `index.html`.

## Admin Microsites

Admin-only pages at `microsites/{deploy-path}/index.html`.
Live URL pattern: `https://cabuzzard.github.io/dash/microsites/{deploy-path}/`

- Set the `"microsite"` URL property on the Campaign record in Notion — this feeds the **STE** column in the overview

## Deployed Campaigns

| Deploy Path | Microsite | Live Site | Campaign ID | Research ID |
|---|---|---|---|---|
| `foreclosure-fraud` | ✓ | ✓ | `3681f7d3a4bb8195a655d6f022e257f1` | `3681f7d3a4bb81e29542e24d178a3ad1` |
| `estate-divorce-property-resource` | ✓ | ✓ | `3691f7d3a4bb81de93d9fa2f0607deb7` | `3691f7d3a4bb8150b543f42f77c7ce3a` |
| `lead-gen-small-business` | ✓ | ✓ | `3721f7d3a4bb813ebc1de7576df0ca0a` | `3721f7d3a4bb8101a3cce42f55bfbec1` |
| `mobility-mentor-fundraising` | ✓ | ✓ | `34b1f7d3a4bb81b6a8a8fee04df94807` | `3661f7d3a4bb81adaaadc2ce80784112` |
| `mobility-mentor-services` | — | ✓ | — | — |
| `ai-lead-gen-local-services` | ✓ | — | `34f1f7d3a4bb81c2be96c022bdd1ef40` | `36d1f7d3a4bb81ab8dbbcfdfff7428e3` |
| `small-business-adu-ca` | ✓ | — | `3591f7d3a4bb811a907aeea020352484` | `3731f7d3a4bb814598eed9735cf331d3` |
| `small-business-re-agent-ca` | ✓ | — | `3731f7d3a4bb816f9d9cd5bffda0549d` | `3731f7d3a4bb8117b12ddfb70d5a5ced` |
| `mountainwize-coaching` | — | ✓ | — | — |
| `webguy` | — | ✓ | — | — |
| `garden-planning-calendar-workbook` | ✓ | ✓ | `3981f7d3a4bb81a69924cdc633e96828` | `3981f7d3a4bb815c90c4ef64e4324572` |
| `buzzard-designs` | ✓ | — | `3c61f7d3a4bb8187a282ed3a66bc22e2` | `3c91f7d3a4bb8156ab38e2c2be62c110` |

## ChatGPT image generation → Asset thumbnail (on-demand, browser-driven)

Per operator direction: images are built in ChatGPT (the raw image API doesn't match chat results), so this drives chatgpt.com via Claude in Chrome — **not** a Worker automation, a repeatable interactive process:

1. Navigate to `chatgpt.com` (operator's own logged-in session), type an image prompt styled to the asset (verbatim slot Angle text as on-image copy), send.
2. Wait ~15–20s, then `find` and click the real **Download** button in the image's action row/dialog (NOT the small overlay icon — it doesn't reliably download).
3. File lands in Downloads as a GUID-named `.tmp` (extension skips the `.png` rename) but bytes are valid — confirm via magic bytes (`89 50 4E 47…`), move/rename out of Downloads.
4. Base64-encode and POST to the existing `uploadAssetThumbnail` action (`{assetId, fileName, contentType, fileData}`).
5. **Stop there.** This only fills the thumbnail — it does NOT flip Status to Published (manual step in the Publish Asset modal).

**Offer assets have an automated in-modal alternative** (2026-09-09): the Publish modal's **🖼️ Offer images** block generates an Instagram text-post background and a blog thumbnail via Kie.ai (Nano Banana / Seedream 4.0), no browser. Its **Regenerate** button copies the Claude-written prompt to the clipboard so the operator can bring it into this ChatGPT flow when the auto result isn't good enough. See the Strategy section's "Offer images" bullet and `docs/methods-titles-assets.md`.

## Security Notes

- `noindex, nofollow` on all admin microsites
- `X-Frame-Options: DENY` on all pages
- HMAC tokens expire after 8 hours
- GitHub repo should be private (pending)
- Rotate Notion integration token if ever exposed (pending)

## CP AA is all assets (Nov 8, 2026)

Content Plan — All Assets lists every asset at Planning / Development / Publish / Published as a row (from the `getDevAssetsTable` load the tab already makes — no extra Notion reads), plus **plan rows** (no asset yet). A row linked by `Asset id` shows the asset's own hub, Asset type, topic, product, title, name, status and dates, read only; an unlinked asset's row lives in memory until a plan cell is typed in, then saves as a linked row. ⚒ `cplanCreateAsset {rowId}` turns a plan row into ONE Development asset under its title (under the title's Series parent when it has one; never makes a title or a new Asset Type option) and links the row. 🗑 `cplanRemoveAsset {assetId,rowId?}` moves the asset to Notion's trash and deletes the row — Published refused, logged first to KV `cplan:removed:log`, undone by `cplanRestoreAsset`. A row linked to an asset is built: the cron skips it and it adds no goal.

## Asset Type renames (Nov 8, 2026)

Notion Asset Type options are being renamed to the Asset Flow graph's names, one type at a time (option rename keeps the id). The code keeps its **legacy names as keys**: `ASSET_TYPE_RENAMES` (worker.js, top) maps legacy → graph name, and the module `fetch` wrapper (`hierarchyFetch`) translates for every type listed in KV `assettype:applied:v1` — page writes to Assets and Assets query filters go out with the graph name; Assets pages and the Assets schema come back with the legacy key. Add a type to that KV list when its Notion option is renamed; remove it (and rename back) to undo. CP AA rows may hold either name (`cplanCell` maps `atype` to the key); `renameContentPlanType` renames a type in CP AA and logs each run in KV `cplan:typerename:log`. The dash and microsites still display legacy names until display labels are added.

## Governing information flow (ratified Oct 20, 2026)

The graph in the dash's **Information Flow tab** is the governing document for how information is created and saved in this tool. Since the Dec 3, 2026 cutover it is stored in this repo as `worker/spec/flow.json`, with the Contract prose in `worker/spec/flow.md` (how it is read, changed and checked: `worker/spec/README.md`). The tab's save (PIN + governance unlock) commits `flow.json`; the worker runs the copy bundled at its last deploy. The old KV table `infoflow:table:informationflowgraph` is frozen history that no code reads.

- The worker reads that graph and compiles it: the `getGoverningFlow` action returns the graph plus a structural digest. `buzz/information-flow.digest.md` is the compiled, human-readable rendering — it is generated from the graph, never edit it as a source.
- AI (Claude, ChatGPT, Grok, Buzz) is a **filter, not a source**: present opinions as options to edit the source; never originate changes to the flow. Flow changes are made by the operator editing the graph in the tab.
- New modals and save paths must consult the flow (via `getGoverningFlow`) and must not bypass the worker's flow guard or its refusal-and-repair holding (`flow:held:v1`). Enforcement stays advisory until the operator sets `flow:enforce:v1` in KV.
- The `buzz/*.json` files are frozen audit snapshots. If they and the spec ever disagree, the spec wins.


## Governing writing process (Oct 21, 2026)

Image generation reads the committed `design:spec:<campaign>` for every caller; `codexDesign` is accepted only for compatibility. Render packets contain global style plus their own format, full binding instructions and operator guidance, then saved asset Image Direction and run-only guidance. Asset/run changes never update the hub spec implicitly. A missing committed spec returns held `no_committed_design_spec`; legacy/drafted text is a cached review note in the staged spec, never live authority. The panel's staged test render is the review exception. Images can enter models only during explicit spec building/reference analysis, with resulting tier evidence staged for review. See `docs/design-token-audit.md` for measured search-context costs and budgets.

Current Methods (`infoflow:table:currentmethods`) is the writing registry of record, alongside the governing Information Flow graph. Method instructs; the single `writeAsset {assetId}` process executes. No method record, row, contract, inputs or `mapped: yes` means `error: unmapped`, with a specific reason and no asset changes. Listing and Offer - Content Hub are registered; other methods are inventoried by `methodMappingReport`. Old writer functions remain available to existing flows.

The version-1 JSON writing packet contains `assetId`, `method` (id, name, Notes, recursive page content), `contract` (one `Field Name — rule` per line), `inputs`, `title` (current properties and pillar), `research`, `voice`, `hub` (audience and resolved design), `product` (facts and research), `interview`, `platform` (Platform Name / Platform), and `currentFields`. All content comes from these sources; AI filters, never supplies unsupported facts. Any Claude writing agent given this packet, on any surface, produces **exactly the contract fields as string values and nothing else**, following the recipe. Unsupported facts remain empty.

**Asset directions (2026-11-09):** Assets `Writer Directions` (text) is the asset's own saved direction — the last input in the chain. When set, the packet carries `assetDirections` and the style text tells the writer to follow it within the contract (emphasis, parent / child / sibling relation, which input to lean on, keywords); it never adds facts. Read on every write (unlike a run's guidance). Set by the hub dashboard's **＋ Add initiative** modal (`initiativeBuildAsset`: builds Development assets under a new or existing product / title, tagged with Assets `Initiative` (text), parent first, nothing written) and the Asset modal Fields tab (`cplanAssetEdit field:"directions"`, logged); shown in its Information flow tab. Initiative names: KV `initiative:names` (`initiativeNames`); set / cleared in bulk from CP AA.

The shared pipeline resolves → assembles → calls the existing model helper once with a contract-derived structured schema → validates → saves contract fields and Method → records `assetId`, method/id, violations, written, timestamp in capped KV `writeasset:log` (200 runs). It never changes status, publishing or hub listings. Missing Notion contract properties are added as rich text; existing rich text, title and select properties retain their types.

Generic validators understand required non-empty text, `≤ N characters`, `exactly N lines`, `exactly N tags, comma-separated`, `at least N Q&A pairs` formatted `Q: … A: …`, and `each: value | value | …` for non-empty pipe-separated columns. Other prose rules remain instructions to the writer. Enforcement is advisory: violations are strings, fields are saved, `ok: true` describes the save, and only an empty violation list gives `written: true`. Modal/bulk reloads evaluate all contract fields, so partial writes remain unwritten and retryable. Changing status or publishing is a separate operator action. Blocking enforcement requires a later explicit change; it is not enabled here.

The registry migration is additive and one-time (`writeasset:registry:v1`); subsequent operator edits to contracts/inputs/mapped remain authoritative. `methodMappingReport` enumerates every Methods DB record and its Status, row presence, mapped cell, and missing pieces.

## Dynamic hub republication (Part 11, Oct 21, 2026)

A rewrite of a routed, Published asset refreshes its hub copy automatically. The request boundary observes Notion asset-field mutations and page/block edits, coalesces them, and awaits `hubRefreshPlacedAsset` before returning. `AsyncLocalStorage` (`nodejs_als`, not full Node compatibility) keeps write sets isolated across concurrent requests. The response includes `hubRepublishing` outcomes; source-save failures are held instead of publishing a partial save. Existing individual thumbnail/offer helpers defer repeated writes to this boundary. Published writers preserve Published status; explicit operator status changes remain authoritative.

The backstop is `hubRepublishTick` on the **existing 30-minute cron**, with one self-service `hubRepublishSweep {campaignId}` per hub and one `hubRepublishAsset {assetId}` per candidate. No binding or cron schedule is added. The sweep checks the same ROUTED state, Keywords hierarchy and asset/interview sync rules used by Hub View. It hashes rendered title, Body, prose blocks, Thumbnail, section and hub identity. The last successful snapshot is `hub:republish:asset:<id>`; section manifests carry `contentHash`, `contentEditedAt`, `refreshedAt` in the same atomic commit as the page. Metadata-only Notion edits do not cause loops. Body edits supersede older prose blocks; subsequent image/title refreshes retain that source until a block rewrite replaces it.

Republication uses the existing single-asset blog/offer renderer, with `hubSiteTarget` staging its files into a Git tree pinned to one base commit. The page, blog manifest/index, and offers manifest/index become visible through a single non-forced branch-reference update. Rendering errors or concurrent GitHub commits leave the prior page intact and are retried by the next sweep. The normal static-host deployment delay still applies after a successful commit.

Hierarchy/sync failures prune the asset's listings and page, preserving a suspended-route ticket in KV. Returning to placement and sync restores its current content. Explicit unpublication, removing its section, archiving, or moving away from the hub consumes that ticket; a rewrite cannot recreate an operator-removed placement. An answered interview alone is not proof of a rewrite: the actual prose must change after the finished interview before a rewrite-debt flag can clear. The flag and Interview Sync are updated only after the new hub commit succeeds.

**First publish (2026-11-03):** the same sweep also pushes a hub-publishable asset that ARRIVES at Published (Buzz, Notion) and was never on the hub, through publishHubAsset (hierarchy guard + writing check); no Hub Section → default by type (offer → Offers, news → News, else Articles). Only assets created on/after HUB_FIRSTPUB_SINCE (2026-11-03); ≤3 tries, KV hub:firstpub:<id>.

Failures are active per-asset records at `hub:republish:held:<id>`, containing source payload, campaign, title, hash, timestamp and reason, plus an audit entry in `flow:held:v1`. Successful republication clears the active hold. `getHubRepublicationHeld {campaignId?}` returns active holds; `getDigests` and the hub's Digest panel display them, and `getMorningBriefing` includes them. These operational notices are never inserted into customer-facing digest copy. `hub:republish:last-sweep` records sweep coverage; the existing Cron log reports the sweep job.

## Governance write gate (Oct 22, 2026)

The table save handler protects exactly the Information Flow graph (`informationflowgraph`, committed to `worker/spec/flow.json` since Dec 3, 2026). Current Methods is the unlocked development Worksheet; its mapped writing checks are independent of this gate. Reads and ordinary tables are unchanged. Every governance save needs a purpose-bound HMAC unlock token, valid for 15 minutes, issued by `unlockGovernance` after verifying the operator code against secret `GOVERNANCE_CODE_HASH`. Unset or malformed secrets fail closed. Tokens exist only in page memory; code rotation invalidates existing unlocks. The normal dashboard session does not unlock governance.

Locked attempts return HTTP 403 with `reason: governance_locked` and append timestamp, table key, SHA-256 payload hash, UTF-8 byte size and reason to `governance:attempts`. Payload contents, codes and tokens are never logged. `getGovernanceAttempts` returns the last 50 and total count. Dashboard controls appear beside the Information Flow graph only. The gate does not authorize contract changes: the operator approval lifecycle on the Notion Contract page still applies. See `docs/governance-operations.md` for private secret setup and recovery.

## Governance watcher (Oct 22, 2026)

Daily at 00:30 UTC (sixth cron), `runGovernanceWatcher` snapshots raw Graph and Worksheet hashes, structural/mapping summaries, and Notion Contract/Methods metadata. Since Dec 3, 2026 the Graph and Contract hashes are of the bundled `worker/spec/flow.json` and `flow.md`; the frozen Notion page's edit time is still watched. It makes zero model calls and writes no observed authority or Notion content. Daily `governance:snapshots:YYYY-MM-DD` keys expire after 30 days. The legacy Methods database API id resolves the Methods data source metadata through existing Notion access. Failures produce a visible changed/error report; they never replace the baseline.

Build initialization calls `runGovernanceWatcher {seedIfMissing:true}` once; it seeds only a missing baseline, marked seeded:true with no operator approvedAt. Later snapshots never advance it. The Graph controls expose explicit baseline approval, protected by the same 15-minute unlock. Approval captures fresh server state, sets approvedAt, and clears the seeded marker. Locked approvals are refused and hash-logged. `getGovernanceReport` reads the report without model calls; every hash difference is reported, including content-only changes with identical structural counts. Nothing auto-reverts.

## Design guidance scopes (Oct 22, 2026)

The committed hub spec supplies defaults. Saved Assets Image Direction overrides those defaults for that asset only. Explicit runGuidance applies to one generation and never writes a saved guidance field. The modal separates Regenerate once from Save and Save & regenerate. Explicit adoption copies saved asset guidance into a staged format-instruction proposal; only normal review/commit can change the hub spec. No downstream result reinjects upstream automatically.

Every format has prose instructions; thumbnail formats also carry focal-point, people, contrast, curiosity and avoidance fields alongside composition/text-zone fields. Operator guidance g attaches to any field, survives source merges and scoped commits, and is not accepted from model output. Guidance-only fields render too. Reference-image analysis is a spec-building exception; rendering/prompt-writing remains text only under SEND_IMAGES_TO_MODELS=false. designModelAudit makes zero model calls and reports character sizes and an explicitly approximate characters/4 token estimate.

Design research refresh: `designResearchPass {campaignId,dryRun?}` makes one text-only Grok search request (up to five tool calls, 12,000 output tokens), records provider usage, and writes only staged proposals plus `design:research:<cid>` evidence/stamp. Existing values become alternatives regardless of rank; g is untouched. Source URLs must come from provider search metadata. Failure holds the request and returned text for repair. No committed spec or Notion fields are written. The panel exposes completeness, instruction coverage, research timestamp and unreviewed staged changes.

Copying a ChatGPT prompt is model-free. Reference analysis is explicit (`designSpec op:analyzeReferences`), one item per invocation. Unseen images use the permitted spec-building vision step; cached descriptions use text only. Tier and field evidence is cached on the library record and proposals stage for review. Normal prompt-writing and Grok rendering never attach these images.

## Content Plan — All Assets storage (Nov 5, 2026)

The master copy lives in **D1** (`KWDB`, table `cplan_doc`, one row `k = infoflow:table:content-plan-assets`, with `seq`). KV
`infoflow:table:content-plan-assets` is only the mirror every reader uses (dash views, goal reads). Never write that KV key directly:
a whole-table write from a stale KV read clobbered other edits (`prompts/claude-content-plan-portal-fix-2026-11-05.md`). Writes go through
`updateContentPlan` (cells merged into the current stored row, seq compare-and-set, per-edit `failed[]`, empty Topic/Product/Title/Content
suggestion needs `clear: true`) or `saveContentPlanColumns` (dash only, merged by column id). `getContentPlanRows` is the read-only
check (EXTERNAL_WORKER_KEY too); `saveInfoFlowTable` refuses this table.

**Content Plan cron (Nov 6, 2026)** — `contentPlanCronTick` on the `*/4` cron, **off unless switched on** (KV `cplan:cron:on`; dash: Content
Plan — All Assets → ⏰ Cron, which also has a dry-run Preview, held rows and the run log; action `contentPlanCron {op: status|on|off|preview}`,
operator only). It reads ONLY the **Cron** column: a row with Cron = N (not Archived / Standalone) gets N **Development** assets of its Asset
type once per period — the period is that asset type's **Cadence in Current Methods** (row Name, else Asset column; Weekly = Sat→Fri,
Twice monthly, Monthly, Quarterly). No period there (On demand / blank / unmatched) = never run; those types are handled upstream in the table.
Sequence week/day/Sequence are sequencing aids for other platforms, never a trigger. Before creating, it writes the title's pillar if it has
none (`writeTitlePillar`; never over existing pillar content). The row's Title must already exist in its hub — it never creates or picks a
title (else held). It counts no assets: the Cron numbers in the table are the only count, created once per period (the goal stays on screen as the next run's amount). It never runs the asset writer, never changes a
status. Creates go through `createAsset` (flow guards apply). A Notion rate limit switches it off. State: KV `cplan:cron:state`.

**Created / Changed columns (Nov 6, 2026)** — `updateContentPlan` stamps cells `created` (on add) and `changed` (on any add or real change;
a no-op edit stamps nothing) as ISO times; values sent for them are ignored. Shown read-only in the dash. `backfillContentPlanDates`
(operator, idempotent) added the two columns and dated older rows from their id (`p`/`cp` + base-36 Date.now()) and `contentplan:log`;
the original seeded `ca###` rows have no known created date.

**Crons stopped (Nov 6, 2026, operator: "stop any other cron creation")** — `hubNewsCronTick` (weekly News SEO article + newsletter draft
per hub) and `runListingRepostReminders` (Weekly Planner rows) now run only when KV `cron:on:hubnews` / `cron:on:listingrepost` is set.

**Content Plan cron is series-aware (Nov 6, 2026)** — a Series row (Asset type Series) never runs. When a row's title has a Series parent
(asset with Pillar Type = Series), its assets are made THROUGH the series: Topical - SEO Post = the best unused idea as a child
(`seriesUseIdea`, kind seo) — of the run named in that row's Asset detail, or of the whole series when blank; a row whose **Asset detail** names a series run (a `RUN_TYPES` name like "FAQ run", or one of the series' saved
Paste lists) = that run from its best unused ideas (`seriesRun`), skipped if that run was already made this period; a single post on a series
with no run named is held; other types = a Development child linked to the Series parent. "Best" = `seriesRank` order (cached a day), then
the Series modal's round-robin source order (`cpcSeriesBest`).
