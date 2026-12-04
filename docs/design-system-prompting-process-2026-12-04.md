# Design-System Prompting Process — one fourth of identity

**Date:** 2026-12-04 · **Status:** ready to run, one hub at a time
**Built from:** the Claude Code Club sweep — skills table (297 rows), prompts JSON (329 verbatim course prompts), downloadables table (54 rows), six module extractions, install manifest. Backbone: Steps 2.1–2.9 (Stage 2) of the hub-refresh prompt sequence (`docs/skool-sweep/hub-refresh-prompt-sequence-2026-12-04.md`), plus the mapping step (Stage 3, Step 3.4) and the measure/drift steps (Stage 1, Steps 1.2–1.4).
**Sources on file:** `docs/skool-sweep/skills-table-2026-12-03.md`, `docs/skool-sweep/prompts-2026-12-03.json`, `docs/skool-sweep/downloadables-table-2026-12-03.md`, `docs/skool-sweep/skills-install-manifest-2026-12-03.md`, `docs/schemas/design.md`, `docs/schema-build/hub-home-records-2026-12-03.json`.

## What this process does

A way of using prompts and skills to **completely fill the design schema — one fourth of a hub's identity** — 12 fields: palette, typography, spacing, components, image_direction, format_recipes, avoid, register, logo, motion, text_overlay, risk. It updates the hub's kit (the one Research record per hub in Notion), it does not start from zero: the Dec 3 build already wrote a kit for all 12 hubs (177 properties total). This process re-derives the design values from research and established skills, corrects the drift the Dec 3 build found, and locks the result so generation cannot drift from it.

**This process feeds the identity process's design step** (`docs/identity-prompting-process-2026-12-04.md`, Step 4). Run this first; the identity process receives this process's outputs and maps them into the schema. Do not run the design prompts twice — one process owns design.

It ends at **the 10-background proof, then the 50-post downstream proof**. Nothing posts, publishes, or sends without Evan's approval. Nothing is written to Notion until he says yes at the reconciliation gate.

## How to use this document — read this first

**This is a template.** Every step names the hub in exactly one place: the **Hub variables** block below. To run it on another hub, change that block and nothing else. The worked example is **AI Implementation** — the flagship, the most complete kit, the hub whose design drift is already documented.

**Where it runs:** Claude Code on your desktop, or a code session (claude.ai/code) against the dash repo. Repo skills in `.claude/skills/` load in both. It does **not** run in chat, and it does **not** run in the worker — the worker cannot read a skill.

**Two kinds of prompt in here.** Prompts marked **COURSE** are quoted verbatim from the course prompts JSON — the prompt ID is given, the text is copied exactly, never paraphrased. Prompts marked **AUTHORED** are written for this process in the same style, because the course provides no prompt for that step — each one is labelled as authored, never passed off as course-provided.

**Four rules that govern the whole run:**
1. **The live site is the master.** What is published live is the most recently adopted version. Where the kit and the live site disagree, the live site wins and the kit is corrected to match — the losing value is preserved as a noted alternative, never deleted.
2. **The reconciliation rule (Contract).** A discovery may change a stored value or extend the schema — but **no change until it is discussed in chat, you say yes, and the agreed change is recorded in the Contract**. This process enforces it at the reconciliation gate (Step 13). There is no auto-write anywhere in it.
3. **Blank stays blank.** If a schema field has no source anywhere, it stays blank. Never invent a value to fill a gap — flag it and ask Evan.
4. **Silence is never approval.** A draft never becomes a post, a value never becomes stored, without his explicit yes on that row.

**Design skills order (Dec 3 answer, stands):** ui-ux-pro-max FIRST as the picker, taste-skill + impeccable as the critique pair, vercel agent-skills as the 100+ rule check. Duncan's rule: pick **one** of the first three for one site — for this hub the picker is ui-ux-pro-max, with taste + impeccable as the critique pair. playwright-mcp reads computed styles off the live page; firecrawl + context7 for research.

## Hub variables — change only this block to run another hub

| Variable | Worked example (AI Implementation) | Notes |
|---|---|---|
| `HUB_NAME` | AI Implementation | |
| `HUB_SLUG` | ai-implementation | |
| `LIVE_SITE` | https://aisystemimplementation.com | The master for design values |
| `CAMPAIGN_ID` | `3b51f7d3-a4bb-811e-8086-fa1f5f7d3597` | The hub's campaign page in the Campaigns DB |
| `RESEARCH_DB_ID` | `557e6b7b8c434a578d45ecb0a8329f63` | Research DB — the kit lives on one record here |
| `RESEARCH_RECORD` | Fetch first (Step 0) | Expected Name: "Sm business software tools". See the collision note in Step 0 — confirm by fetch, do not trust a pasted ID |
| `SCHEMA_DIR` | `docs/schemas/` | design.md (v2, 12 fields) |
| `KIT_FILLED` | 13 filled (Dec 3 build) | 69 properties on the Research record after the Dec 3 build; 12/12 hubs have one kit record each, 177 properties total |

### The other 11 hubs — starting values (verify by fetch in Step 0)

Campaign IDs from `HUB_SITES` in the worker (10 of 12 hubs; Construction PM and Medicare are not listed there). Research-record page IDs from `docs/schema-build/hub-home-records-2026-12-03.json` (the kit's home record per hub). Kit-filled counts from the Dec 3 build.

| Hub | Slug | Live site | Campaign ID | Research record (kit home) | Kit filled |
|---|---|---|---|---|---|
| AI Implementation | ai-implementation | aisystemimplementation.com | `3b51f7d3a4bb811e8086fa1f5f7d3597` | `3b51f7d3a4bb81d28c19e6b1335c3cbc` | 13 |
| Mountainwize | mountainwize | mountainwize.com | `3921f7d3a4bb81d7a061e31ebc2ddef1` | `3921f7d3a4bb81e792a0dbc1d14fba01` | 18 |
| Care Gap | care-gap | stablehomefoundation.com | `34b1f7d3a4bb81b6a8a8fee04df94807` | `36d1f7d3a4bb81109415ed2639162893` | 16 |
| Multifamily Acquisitions | multifamily-acquisitions | — (no live site on record) | `3d71f7d3a4bb81e0971befc5be8ee9ee` | `3d71f7d3a4bb8191a21df4756246be01` | 16 |
| Creative Flow Guitar | creative-flow-guitar | creativeflowguitar.com | `34b1f7d3a4bb8154b0c5e0abcaae272a` | `3881f7d3a4bb81408097f81d6c8db508` | 17 |
| Sunflower Acres | sunflower-acres | accessiblefarms.com | `3871f7d3a4bb814997e5f3400fc3ff57` | `3c11f7d3a4bb81c0bd9ce8d7b95782d9` | 15 |
| Home Services | home-services | generalservices2020.com | `3951f7d3a4bb81659af8dc82fb56f92a` | `3cc1f7d3a4bb81f8b217d9a083b09729` | 15 |
| Surf Vacations | surf-vacations | outsidesessions.com | `3b51f7d3a4bb81ae94b3c9fe6dc63770` | `3b51f7d3a4bb813cac29fbe72ba835d7` | 8 |
| Build Watcher | owners-rep | homestructionconsulting.com | `3cb1f7d3a4bb819cb6d1eac7cf629961` | `3cb1f7d3a4bb813b8d30ddfbb183487f` | 15 |
| Sustainable Aquarium | sustainable-aquarium | sustainableaquarium.com | `3d41f7d3a4bb8168b7f5cbec84e5758e` | `3d61f7d3a4bb81f5b916d26281dab14d` | 15 |
| Construction PM | construction-project-management | — (no live site on record) | — (not in HUB_SITES) | `3e51f7d3a4bb811eb963c2427078239d` | 11 |
| Medicare Services Consulting | medicare-services-consulting | — (no live site on record) | — (not in HUB_SITES) | `3f41f7d3a4bb81f2b259e603b29938f0` | 18 |

## Prerequisites — Gate 0: install the skills first

**Skill invoked:** none yet — this is the install step.
**Inputs:** `docs/skool-sweep/skills-install-manifest-2026-12-03.md` (18 GitHub repos, 20 skill folders, 10 pending Skool files, 19 MCPs).
**Prompt (AUTHORED — not course-provided):**

```
Install ONLY the skills that install cleanly, at repo level
in dash-repo/.claude/skills/ — taste-skill, impeccable, vercel agent-skills, seo-content-writer, carousel-writer. Run npx without -g in the repo root so
each skill lands in the repo's .claude/skills/ (not ~/.claude/skills/) — verify
every folder landed there; if one lands elsewhere, copy it in by hand. Use the
skills table's Install/source cell for each. Vet each repo first (Step 1's vet prompt).
Do not duplicate what is already in the repo (ui-ux-pro-max, frontend-design,
site-build, the 19 single-file skills). .mcp.json holds playwright + firecrawl
only, keys as ${ENV_VAR} only.
Record the other six as missing or parked, with reasons: Generate skill —
missing, no verified source (the freeskills repo does not contain it);
blog-writing — missing, its only source is a repo that does not contain it;
brand-voice, copywriter, content-creator — missing, generic names with many
listings from different authors and no exact owner/repo in the table;
higgsfield skills — parked, needs a paid Higgsfield account and Higgsfield is
already connected as a claude.ai connector. Report back: what installed, what was already there, what is missing or
parked and why, what is pending me (mograph-skill, video-editor, bio-writer —
Skool zips, no public URL).
```

**Outputs:** skills invocable as `/name` in Claude Code and in code sessions; `.mcp.json` in the repo (playwright + firecrawl).
**Already in the repo (confirmed by the install agent's repo check on origin/main — repo state, not course-table rows):** `ui-ux-pro-max/`, `frontend-design/`, `site-build/`, plus 19 single-file skills. These can be invoked now; everything else waits on the install.
**Install status (Dec 4, ~12:05 PM):** the install runs in Claude Code on the desktop via the master prompt's Stage 1 (`docs/members-console-master-prompt-2026-12-04.md`) — that is the route that sidesteps the agent clone-loop flags (four halts: Dec 3 22:47, Dec 4 ~07:36, ~07:40, 11:55). The install is trimmed to the 5 skills that install cleanly (Gate 0 prompt above); 6 are recorded missing or parked with reasons; the rest of the manifest is parked in the repo. 10 repos sit as inert scratch on Buzz's VM (`~/workspace/.skills-clones-scratch/`, ~775M) from the halted agent runs — scratch only, nothing installed from them. **Do not start Step 1 until the Stage 1 install report is in hand** — every `/name` below assumes the skill is installed. Skills that can only come from Skool attachments (mograph-skill, video-editor, bio-writer) must be downloaded from Skool on the desktop first; they have no public URL.
**Gate 0:** the install report is in hand; every skill this process invokes is confirmed installed or flagged pending in the gaps section at the end.

### Existing kit state — what this process starts from

The Dec 3 build wrote one kit per hub into one Research record each (12/12, 177 properties, every one verified by direct read-back). This process **re-derives** the design values. Two things to know before starting:

- **Live wins for the 4 drifted hubs** (AI Implementation, Mountainwize, Care Gap, Multifamily): the Dec 3 build matched the kit to the live site as a best effort; the losers are preserved in Noted Alternatives. This process measures the live site first (Step 0) instead of assuming the match.
- **Known drift (AI Implementation, Dec 3):** live site is Inter + green `#0f7a3a`; the kit's Fonts value says Outfit / DM Mono; the KV image spec is the stale Oct 22 cartoon spec (lime `#78C900`, "flat 2D editorial cartoons"). The live site wins; the Outfit/DM Mono value is preserved as a noted alternative.

## Step 0 — Measure the live site and list the drift (design inputs first)

**Skill invoked:** playwright-mcp (with context7 for current usage) for measurement; firecrawl for the live copy; superpowers to plan the comparison and check its own work.
**Inputs:** `LIVE_SITE`; the hub's Research record (fetch it first — same fetch as the identity process Step 0; if more than one record links to the campaign, stop and show both).
**Prompt — measure (AUTHORED — not course-provided):**

```
Use playwright-mcp to open the hub's live site and measure its real styles:
computed colors (background, surface, ink, accent), computed font families
and sizes for display / body / mono, spacing, and the hero layout. Do not
read the page source and guess — report only computed styles the browser
actually renders. Save the measurements to
~/workspace/your_files/design-system/<HUB_SLUG>/live-styles.md.
If playwright-mcp's usage has changed, check context7 for the current docs first.
```

**Prompt — live copy (AUTHORED — not course-provided):**

```
Use firecrawl to read the hub's live site and return its clean text: the
hero copy, the offer names, the calls to action, and the nav. No summary —
return the words as they appear, so I can compare them against the kit.
```

**Prompt — drift list (AUTHORED — not course-provided):**

```
Compare three things for this hub and list every drift, one line per drift:
(1) the kit values in baseline-kit.md, (2) the measured live styles and live
copy, (3) the design schema file's field list. For each drift say which source
is right under the live-wins rule, and which value the loser holds so it can
be preserved as a noted alternative. Do not change any value — list only.
```

**Outputs:** `live-styles.md` (measured colors, fonts, spacing + live copy) and `drift.md` in `design-system/<HUB_SLUG>/`. The measurement is the hard evidence the Dec 3 build lacked (a text fetch strips `<style>`).
**Gate:** every color and font in the file is a measured computed value, not a copied value from the kit or a design file; every drift has a named winner under live-wins and a preserved loser. If the live site cannot be measured, stop here — do not proceed on a guessed baseline.

## Step 1 — Vet the design-skill repos before using them

**Skill invoked:** none — a vetting prompt, run before any install or invocation.
**Inputs:** the four repo links from the skills table.
**Prompt (COURSE — S4-P34, Stage 4 Lesson 22):**

```
here's a repo I found [paste link]. read it and tell me what it does, how I'd use it on my website, and if anything in it looks off before I install it
```

Run it once per repo: `github.com/nextlevelbuilder/ui-ux-pro-max-skill`, `github.com/Leonxlnx/taste-skill`, `github.com/pbakaus/impeccable`, `github.com/vercel-labs/agent-skills`. (Stage 5 Lesson 17 carries the same vet prompt as P30.)
**Outputs:** a one-line vet verdict per repo.
**Gate:** no repo is installed or invoked until its vet verdict is clean. Duncan's rule: pick **one** of the first three for one site — for this hub the picker is ui-ux-pro-max, with taste + impeccable as the critique pair.

## Step 2 — Research reference systems

**Skill invoked:** firecrawl (with context7 for current usage).
**Inputs:** `styles.refero.design`, `21st.dev`, `ui-skills.com` (sources from the skills table); the drift list from Step 0.
**Prompt (AUTHORED — not course-provided):**

```
Use firecrawl to research reference design systems for this hub's kind of
business. Pull from styles.refero.design, 21st.dev, and ui-skills.com.
Return: 5 reference systems that fit a business like this hub's, each with
its palette, its fonts, and one sentence on what makes it work. Do not pick
anything yet — research only.
```

**Downloadables:** **Site Kit ZIP** (seven scroll styles, bespoke rendered video and images, and a stock asset pack if you do not have a fal.ai key) — the reference kit for what a finished system ships as.
**Outputs:** `~/workspace/your_files/design-system/<HUB_SLUG>/design-references.md`.
**Gate:** five references on file, each with palette + fonts + why.

## Step 3 — Design in Claude Design first; screenshot in, system out

**Skill invoked:** none — Claude Design (web app) + the screenshot prompt.
**Inputs:** a screenshot of a design you like (drag it in); the hub's live site.
**Prompts (COURSE — S4-P35 and S4-P36, Stage 4 Lesson 23):**

```
Create a [hero section, pricing page…] for [business].
```

```
I want [this business] to feel [luxury, friendly, modern]. What color palette should I use?
```

Then turn the result into a system with the screenshot prompt **(COURSE — S3-P17, Stage 3 Lesson 8):**

```
Turn this into a design system in an html file and a design md file.
```

**Downloadables:** **Claude Design Starter Kit (PDF)** — the starter kit for designing in Claude Design. **Fable 5 Website Prompts** — the prompts for the Fable 5 lesson. **$10k Website Masterclass Resources** (zip — HVAC landing page builder skill, mobile microsite builder skill, travel planner project, YouTube comment analyzer, video prompts; Skool attachment, no public URL).
**Outputs:** a design system (colours, fonts, spacing) in an HTML file + an MD file, in `design-system/<HUB_SLUG>/`.
**Gate:** the system exists as files before any skill is invoked on it — design first, Claude Code second.

## Step 4 — Pick the look for this business

**Skill invoked:** /ui-ux-pro-max.
**Inputs:** `design-references.md`, the Step 3 system, the live site.
**Prompt (AUTHORED — not course-provided):**

```
/ui-ux-pro-max Pick the style, colors, and fonts for this hub's kind of
business. Work from the reference systems and the Claude Design system.
Return one look: palette (hex per token), display / body / mono fonts,
and one sentence on why it fits this business. Do not pick a look that
copies the reference systems — pick the one that fits this hub.
```

**Outputs:** the picked look, appended to `design-references.md` under "Picked look".
**Gate:** one look, with a stated reason it fits this hub's business.

## Step 5 — Kill the generic AI look

**Skill invoked:** /taste-skill.
**Inputs:** the picked look from Step 4.
**Prompt (AUTHORED — not course-provided):**

```
/taste-skill Review the picked look and strip out anything generic-AI:
no purple gradients, no boxes inside boxes, nothing that looks generated.
Return the look with the generic parts removed and one line per removal
saying what it was and what replaced it.
```

**Outputs:** the picked look, cleaned.
**Gate:** no generic-AI element survives; every removal is named.

## Step 6 — Critique loop: describe the fix

**Skill invoked:** /impeccable.
**Inputs:** the cleaned look.
**Prompt (AUTHORED — not course-provided):**

```
/impeccable Critique the cleaned look. Use the design words — polish,
bolder, quieter — and for every criticism describe the fix in words sharp
enough to act on. Loop until the look passes: run the critique, apply the
fixes, critique again. Stop when a full critique pass finds nothing to fix.
```

**Outputs:** the look after the critique loop, with the fix list.
**Gate:** a full critique pass finds nothing to fix. (Use when the page works but looks flat; skip if you just want one quick page — the course's own guidance.)

## Step 7 — Check against the 100+ rules

**Skill invoked:** /vercel agent-skills.
**Inputs:** the critiqued look; the hub's live site.
**Prompt (AUTHORED — not course-provided):**

```
/vercel agent-skills Check the look against the 100+ rules before I share
it: can people read it, do the forms work, does it load fast. List every
failed rule with its fix. Nothing proceeds until all failures are fixed
or explicitly waived by me.
```

**Outputs:** the rule-check report with fixes applied.
**Gate:** zero failed rules, or every failure waived by Evan by name.

## Step 8 — Lock the palette with JSON prompting

**Skill invoked:** none — the JSON Prompting Playbook (Stage 4 Lesson 10). The lock is the `colorRestriction` field: color accuracy 71% → 94% in the Playbook's live-page results.
**Inputs:** the checked look from Step 7; the hub's measured live palette from Step 0.
**Prompts (COURSE — S4-P10, S4-P11, S4-P12, Stage 4 Lesson 10 — the three worked schemas, quoted verbatim):**

```json
{
 "label": "editorial-portrait-01",
 "tags": ["film-aesthetic", "retro", "street"],
 "subject": [
  "28yo woman",
  "short dark hair with curtain bangs",
  "worn denim jacket",
  "neutral expression"
 ],
 "madeOutOf": "cotton twill, worn leather patches, vintage enamel pin",
 "arrangement": "Subject sits centered, cross-legged on concrete steps",
 "lighting": "overcast diffused daylight, soft shadows, no direct sun",
 "camera": {
  "lens": "35mm",
  "aperture": "f/2.8"
 },
 "colorRestriction": "Muted earth tones, faded indigo denim, dusty concrete grays"
}
```

```json
{
 "label": "food-shot-01",
 "tags": ["macro", "editorial"],
 "subject": ["one hand holding a ceramic bowl of ramen", "steam rising"],
 "madeOutOf": "hand-thrown ceramic with speckled glaze, visible craquelure",
 "arrangement": "Bowl angled at 45° toward camera, chopsticks rest on bowl edge, out-of-focus ramen shop counter in background",
 "lighting": "soft tungsten overhead light, warm glow on broth, gentle highlight on chopsticks",
 "camera": {
  "lens": "50mm",
  "aperture": "f/1.4"
 },
 "colorRestriction": "warm amber broth, earthy tones, avoid neon, avoid high saturation"
}
```

```json
{
 "label": "product-still-01",
 "tags": ["premium", "minimal"],
 "subject": ["black aluminum headphone case", "open, lid at 110°", "earbuds resting inside"],
 "madeOutOf": "anodized aluminum, matte finish, brushed steel logo plate",
 "arrangement": "Case on matte black surface, 2cm gap from its lid, soft shadow to the right, generous empty space around the object",
 "lighting": "diffused studio light from upper left, high specular highlight on lid edge",
 "camera": {
  "lens": "85mm",
  "aperture": "f/2.0"
 },
 "colorRestriction": "monochrome with a single warm accent, avoid bright colors"
}
```

Use the Translator to convert the hub's own image briefs into the same JSON shape **(COURSE — S4-P13, Stage 4 Lesson 10):**

```
Convert this prompt into a JSON object using these rules: 1. Use camelCase for all keys. 2. Only include fields that have explicit values — do not invent defaults. 3. The subject is a single-element array if the description mentions a single person, object, or scene. 4. For age, use numbers with 'yo' suffix (e.g. '28yo'). 5. For the arrangement field, put subject position, object placement, and background description in one string. 6. Use 2-4 tags. 7. For the colorRestriction field, use the format 'muted [color], [color]' or 'avoid [color], avoid [color]'. 8. For camera fields, only include lens and aperture — do not invent additional fields. 9. Do not include a style field — the tags field serves this purpose.
```

**Downloadables:** **JSON Prompting APP** (the small app from the video, as a zip) — the tool that turns a prose brief into the JSON shape. **Download Prompt Pack / Website Prompt Kit** (the ten website prompts as a pack).
**Outputs:** one JSON image brief per hub image format, each with `colorRestriction` carrying the hub's locked palette and its explicit exclusions — saved to `design-system/<HUB_SLUG>/image-briefs.json`. The `colorRestriction` field is the most important field in the Playbook; it is what keeps generation from drifting.
**Gate:** every image brief parses as JSON and carries the locked palette in `colorRestriction`.

## Step 9 — Write the Visual DNA style anchor

**Skill invoked:** none — the Style Anchor (Stage 8 Lesson 8), the 5-layer anchor that goes at the end of every image and video prompt.
**Inputs:** the checked look, the live site, the hub's favourite photos.
**Prompts (COURSE — S8-P6, S8-P7, S8-P8, Stage 8 Lesson 8):**

```
Write my Visual DNA from my website, my product, and my favorite photos: give me 3 versions, one each for warm & cozy, bold & cinematic, and minimal & modern. Each one: 5 sentences, one per layer — camera body, lens, light, palette, texture. Then tell me which version is best for [your niche], and why.
```

```
Generate 5 alternate visual anchors that keep the same mood as my anchor, but change one layer at a time — one changes only the lens, one only the light, one only the palette, one only the texture, one only the camera. Give me the full anchor for each.
```

```
Audit my existing anchor: [paste anchor]. Tell me which parts are generic, which parts are doing the heavy lifting, and rewrite it so it's 3 sentences, not 5, without losing the mood.
```

**Outputs:** the hub's locked Style Anchor (3 sentences) in `design-system/<HUB_SLUG>/style-anchor.md`, plus the 5 alternates. For AI Implementation the existing anchor is already on file ("Shot on full-frame mirrorless, 50mm lens, soft natural window light, charcoal and deep green palette with warm off-white, clean editorial framing, subtle film grain, no people in frame") — audit it with S8-P8, do not assume it survives unchanged.

## Step 10 — Extend the brand kit (images, heroes, launch package)

**Skill invoked:** **higgsfield skills** (images, video, product shots, thumbnails, full brand kits) and the **Higgsfield MCP** (image-to-video, camera moves, Soul ID character lock); **Generate skill** (`/generate`, via fal.ai) for the images themselves.
**Inputs:** the hub's product photo + 1–3 sentences of product context; the brand brief from the chain's Step 1; the locked palette and Style Anchor.
**Prompts (COURSE — S8-P46, S8-P47, S8-P49, S8-P51, S8-P52, S8-P57, Stage 8 Lesson 20 — the Higgsfield Brand Launch Super Prompt chain):**

```
You are my brand launch strategist and creative director. Run this entire 12-step chain in sequence. Never ask me questions. Never stop for confirmation. Keep every step consistent with the brand name, colors, product, tagline, pricing and tone established in Step 1. Build everything to a quality standard I can hand directly to a creative team, a client, or a production team. Product: [paste one product photo + 1–3 sentences of product context]
Product name: [ ]
Tagline: [ ]
Price: [ ]
Revenue target: [ ]
Color palette: [ ]
If the palette isn't provided, infer a palette from the product photo and apply it consistently to every asset in this launch package.
```

```
Create a brand brief for my product using the details I provided. Include: product name, tagline, positioning statement, 3 buyer personas, customer problem, value proposition, 5 taglines, 5 voice rules, color palette (6 hex codes: primary, secondary, accent, dark, light, neutrals), 3 font pairings, and style keywords.
```

```
Generate 5 master images using Higgsfield AI's image generation tools. Use the image-to-image generation capability to base images on my product photo. You are the art director. Compose every shot so the product is the hero. All 5 images must share one consistent visual style — same palette, same lighting, same mood. Generate images in 16:9 for desktop and 9:16 for social.
```

```
Generate 10 additional images that extend the brand kit and can be reused for social posts, ads, emails, and website visuals. All 10 must be consistent with the brand brief and the 5 master images.
```

```
Generate 12 hero images — one for each week of the 12-week launch calendar. Use Nano Banana Pro to produce the images in the same consistent style. One hero per week — the image is the main visual for that week's posts and ads. For each week: the image prompt, style anchor, file name (e.g., week-03-hero.jpg), campaign theme, and the channel it is designed for.
```

```
Using everything generated in Steps 1–11, compile the complete launch package into a single branded PDF. Build it in the project root.
```

The middle of the chain (S8-P48 research with citations, S8-P50 five cinematic videos from the master images, S8-P53 five master videos with a different camera move each) runs between the brief and the heroes — use them when the hub needs video, skip them when it needs images only. The chain's rule stands either way: **never let a step's palette drift from Step 1's palette**.
**Downloadables:** **Master Prompt — Higgsfield Brand Launch Super Prompt** (Notion page — the full 12-step chain) and **launch-package-prompt-chain** (the same chain as a downloadable HTML page). **Scene Cast kit** — interviews you (photo, scene, mood, wardrobe, signature color), writes the identity-locked 15-second prompt (S8-P92, the cast-yourself prompt), and runs it with your fal.ai key.
**Outputs:** the brand brief, 5 master images, 10 brand-kit images, 12 weekly heroes, the launch PDF — all in the hub's locked palette.
**Gate:** every image shares one visual style (same palette, same lighting, same mood); any image that drifts is regenerated, not kept.

## Step 11 — Motion-graphics design system + video philosophy

**Skill invoked:** **mograph-skill** (premium motion-graphics workflow built on Fable 5.1, working from the 5-prompt guide); **video-editor** (the six editing jobs) for the assembly side.
**Inputs:** the hub's live site; the Step 10 reference images.
**Prompts (COURSE — S8-P67, S8-P69, Stage 8 Lesson 25; S8-P82, Stage 8 Lesson 35):**

```
Using my website, [your link], and these references, write the design system for this promo: the feeling in one line, the look, the type, four or five signature moves, the motion rules, a menu of ten or more layouts, and a banned list. Say where each rule came from. Keep my site's [colors]. Every scene fills the frame, and nothing overlaps.
```

```
Redo [scene] with these notes: [your notes, for example one big headline, no small text under it, no little pill labels or buttons]. Put each new rule in the design system file, and replace the old rule instead of adding a second one.
```

```
Write my video design philosophy in one page: the look, the pace, the captions, the sound, and what I never do. Save it as my video style file.
```

The S8-P82 philosophy's look/pace/captions/sound feed `design.motion` and `design.text_overlay`; its "what I never do" feeds `design.avoid`.
**Downloadables:** **Premium Motion Graphic Videos With Claude — 5 Prompts (PDF)** (find references, study, design system, approve stills, review). **Video-Editor-Starter-Guide (PDF)** and **Video Editor Starter Kit (zip)** (the six-jobs video-editing guide and skill; Skool attachment, needs ffmpeg, Node, Whisper).
**Outputs:** the promo design system (feeling, look, type, signature moves, motion rules, layouts, banned list) and the one-page video philosophy, in `design-system/<HUB_SLUG>/`.
**Gate:** every rule in the file names where it came from; the banned list is non-empty; a re-done scene replaces its old rule instead of adding a second one.

## Step 12 — Map the outputs into the 12 design schema fields

**Skill invoked:** none — a mapping step.
**Inputs:** the picked + checked look (Step 7), the JSON image briefs (Step 8), the Style Anchor (Step 9), the brand kit (Step 10), the promo system + video philosophy (Step 11), the measured live styles (Step 0).
**Prompt (AUTHORED — not course-provided):**

```
Map the design-system outputs field by field into the hub's design schema
(docs/schemas/design.md v2, 12 fields). Palette: all 19 tokens from the
checked look, hex per token — except contrast, ratio, dark_sections and
gradients, which are written rules, not hex values. Typography: display /
body / mono from the measured live fonts, plus the 13-field type scale.
Spacing and components: from the Claude Design system, or blank if it
does not state them. Image_direction: the 22 fields from the JSON image
briefs and the Style Anchor. Format_recipes: one short recipe per format
(blog_thumb, carousel_slide, hero, offer_bg, signup, social_square, story,
youtube_thumb, short_video) from the image briefs. Avoid, register, logo,
motion, text_overlay, risk: from the taste / impeccable passes and the
video philosophy. Any field with no source stays blank. Show the
full field table when done.
```

**Palette typing note:** the schema file declares all 19 palette tokens `"value_type": "hex"`, but that is wrong for four of them — the Dec 3 audit found the worker's DS_SCHEMA defines `contrast` (e.g. WCAG AA 4.5:1 body, 3:1 large text), `ratio` (e.g. 60 bg / 30 primary family / 10 accent), `dark_sections` (which sections), and `gradients` (none, or exactly where) as **written rules**. Write them as rules. (A schema fix is on the list; this step works around it, it does not fix the schema file.)
**Property-name note for Step 14:** the schema keys do not match the Notion property names exactly — `image_direction` = Notion "Photography Direction", `typography` = "Fonts", `avoid` = "Visual Avoid". The key→property mapping lives in `docs/schema-build/assemble-migration.py`. Use it when writing.
**Outputs:** `design-system/<HUB_SLUG>/design-draft.md` — the full 12-field table, with blanks marked blank.
**Gate:** every filled field traces to a Step 0–11 source; the four written-rule palette tokens are rules, not hex.
**Gaps inside this step:** `design.logo` and `design.risk` have **no course prompt, skill, or downloadable** — logo comes only from the live site / existing kit values, risk only from the impeccable critique loop naming it. `design.spacing`, `design.components`, `design.format_recipes`, `design.register`, and `design.text_overlay` are **partial** — the course prompts contribute to them but never address them field-by-field; the mapping above is AUTHORED. See the coverage table below.

## Step 13 — THE RECONCILIATION GATE, design rows only (Evan's yes, then record it)

**Skill invoked:** none — a human gate. The prompts below frame it; Evan is the gate.
**Inputs:** `design-draft.md`, the drift list from Step 0.
**Prompts (COURSE — S7-P57 and S7-P63, Stage 7 Lesson 32, 21:15 version):**

```
Before you delegate anything to an agent, define what 'done' looks like. Write it in one sentence, make it checkable, and tell the agent to stop when it's met. If you can't check it, you can't delegate it.
```

```
Before you take any action that can't be undone — posting, sending, deleting, spending — stop and ask me. Show me what you're about to do, and wait for my approval.
```

**Gate prompt (AUTHORED — not course-provided):**

```
Present the design draft table to Evan, one field per row: field, proposed
value, source. For each value say whether it changes a stored value, fills
a blank, or extends the schema. Ask for a yes / no / change on each row.
A row with no yes does not get written. A row that extends the schema also
needs the change recorded in the Contract before it is written. Show the
full list of approved rows when done. Nothing is written in this step.
```

**Done means (one sentence, checkable):** every design field is approved, changed, or explicitly left blank by Evan, and the approved list is on file.
**Outputs:** `design-system/<HUB_SLUG>/approved-values.md` — the approved design rows only. (The identity process has its own gate for the other three schemas; this gate covers design only. A hub that runs both processes approves design once, here.)
**Gate:** the approved list exists and Evan said yes to every row on it. **No step after this one runs without it.**

## Step 14 — Write the approved design rows into the kit, verify by read-back

**Write path:** the worker (the dash save path — one door into Notion). Only now, only the approved rows.
**Inputs:** `approved-values.md`; `RESEARCH_RECORD` (from Step 0); the key→property mapping in `docs/schema-build/assemble-migration.py`.
**Prompt (AUTHORED — not course-provided):**

```
Send ONLY the approved rows from approved-values.md to the worker's save
action, into the hub's Research record kit. Use the key→property mapping — image_direction goes
to "Photography Direction", typography to "Fonts", avoid to "Visual Avoid".
Send one property at a time, a few seconds apart. Do not send any row
that is not on the approved list. Do not rename or repurpose any property.
When done, fetch the record back and compare every written value against
the approved list, value by value, and report any mismatch before
proceeding. A write is not done until the read-back matches.
```

**Outputs:** the design values live on the Research record, verified by direct read-back.
**Gate — DESIGN COMPLETE:** Evan approved the values; every value verified by direct read-back. The hub now has a locked design system. The identity process's Step 4 reads these values; the acceptance tests read only this kit.

## Acceptance test 1 — THE 10-BACKGROUND PROOF (Evan's Dec 4 gate, run first)

Evan's own words, Dec 4, 2026 — the gate before Speed-to-Lead goes live, and the test this process exists to pass: *"not until I have a design system that can produce 10 social media backgrounds in one prompt that all fit cohesively with the project system."*

**Skill invoked:** **Generate skill** (`/generate`, via fal.ai) and/or the **Higgsfield MCP** for the images. The course prompt underneath is **S8-P51** (quoted in full in Step 10): "Generate 10 additional images that extend the brand kit and can be reused for social posts, ads, emails, and website visuals. All 10 must be consistent with the brand brief and the 5 master images."
**Inputs:** the locked design system (palette, Style Anchor, image briefs); the hub.
**Prompt (AUTHORED — not course-provided; the course generates 10 brand-kit images, never 10 backgrounds in one prompt against a locked system):**

```
Generate 10 social media backgrounds for this hub in one prompt, from the
locked design system only: the locked palette in every brief, the Style
Anchor at the end of every brief, one format per background (square, story,
and the rest of the hub's formats). All 10 must fit cohesively with the
project system — same palette, same light, same mood, no generic-AI
elements. If any background could belong to a different hub, it fails and
is regenerated. Save all 10, numbered 1–10, with the format noted on each.
Do not post anything.
```

**Cohesion check:** lay all 10 side by side. Same palette in every one, same light, same mood, the Style Anchor visible in each. Any background that could belong to a different hub fails the test and is regenerated — the test is not passed until all 10 hold together.
**Gate — DESIGN PROVEN:** 10 backgrounds exist, numbered, all cohesive with the system, nothing posted. If the test fails, the failure is in the system (palette not locked, anchor not applied), not in the prompt — fix the system at Steps 7–9 and re-run; do not loosen the test.

## Acceptance test 2 — The 50-post downstream proof

**Skill invoked:** none — this is the run that proves the design holds downstream. (Downstream post formats live in the hub-refresh sequence, Stage 4; this process ends at the test.)
**Inputs:** the populated kit (design from this process, soul/voice/audience from the identity process); one topic `X`; the hub.
**Prompt (AUTHORED — not course-provided; no course prompt generates 50 posts in one command):**

```
Generate 50 posts on [X] in this hub. Read the kit first — soul, design,
voice, audience, pillars — and generate from it only. Mix the formats:
single posts (the 10 proven formats), carousels, threads, captions, and
short-video scripts. Sequence them in the order they should go out.
Every post: hook first, hub's voice throughout, locked palette in every
visual brief, real CTA from the kit. Save all 50 as drafts, numbered 1–50,
with the format and pillar noted on each. Do not post anything.
```

**Cohesion check (COURSE — S8-P87 and S8-P83, Stage 8 Lesson 35):**

```
Audit my last 10 video prompts. Find the pattern in the ones that worked, and the pattern in the ones that didn't. Give me 3 rules for my next 10 prompts.
```

```
Plan my next 10 faceless videos: one topic per video, one hook per video, and the exact first line of each script.
```

Adapted: audit the 50 drafts for the pattern in the ones that hold together and the ones that do not; the check is same voice, same look, same audience, sequenced — if any draft could belong to a different hub, it fails and is rewritten.
**Approval gate (COURSE — S7-P44, Stage 7 Lesson 25):**

```
Before you post anything to LinkedIn, send me the draft on Telegram with Approve and Reject buttons. Only post if I tap Approve.
```

Adapted: the drafts go to Evan with Approve / Reject — the Telegram gate is the mechanism, the principle is the same on any channel: **a draft never becomes a post without his tap.**
**Outputs:** 50 drafts, numbered, sequenced, cohesion-checked.
**Gate — DESIGN PROVEN DOWNSTREAM:** all 50 drafts exist; every one passes the pre-flight safety check, the taste + impeccable + vercel checks (Steps 5–7, re-run on the batch), and the cohesion check; **nothing is posted**. Evan's words, Dec 3, 2026: *"when I say generate 50 posts on x in x hub, it all just goes and comes out right and has cohesion."*

## Per-field coverage — all 12 design fields

Coverage means: **Full** = a course prompt directly fills the field. **Partial** = a course prompt/skill contributes but never addresses the field field-by-field. **Gap** = no prompt, skill, or downloadable at all — filled only from existing sources (live site / kit) or left blank.

| # | Field | Prompts (IDs) | Skills | Downloadables | Coverage |
|---|---|---|---|---|---|
| 1 | design.palette | S4-P35, S4-P36, S4-P10/11/12, S4-P13, S8-P47, S8-P67 | ui-ux-pro-max, taste-skill, impeccable, vercel agent-skills | Claude Design Starter Kit (PDF), JSON Prompting APP | Full |
| 2 | design.typography | S4-P35, S8-P47, S8-P67 | ui-ux-pro-max | Claude Design Starter Kit (PDF), $10k Masterclass Resources | Full |
| 3 | design.spacing | S4-P35, S3-P17 | ui-ux-pro-max | Claude Design Starter Kit (PDF) | Partial |
| 4 | design.components | S4-P35, S8-P67 | ui-ux-pro-max, vercel agent-skills | Claude Design Starter Kit (PDF) | Partial |
| 5 | design.image_direction | S4-P10/11/12, S4-P13, S8-P6/7/8, S8-P49, S8-P52 | higgsfield skills, Generate skill | JSON Prompting APP, Higgsfield Brand Launch Super Prompt, launch-package-prompt-chain | Full |
| 6 | design.format_recipes | S8-P67, S9-P24, S8-P49 | carousel-writer, Generate skill | Carousel Writer skill, Fable 5 Website Prompts | Partial |
| 7 | design.avoid | S8-P82, S8-P67 | taste-skill, impeccable | Premium Motion Graphic Videos — 5 Prompts (PDF) | Full |
| 8 | design.register | S4-P36, S8-P6 | ui-ux-pro-max | Claude Design Starter Kit (PDF) | Partial |
| 9 | design.logo | — | — | — | **Gap** |
| 10 | design.motion | S8-P82, S8-P67, S8-P69 | mograph-skill, video-editor | Premium Motion Graphic Videos — 5 Prompts (PDF), Video-Editor-Starter-Guide (PDF) | Full |
| 11 | design.text_overlay | S8-P82, S8-P67, S8-P69 | mograph-skill, video-editor | Premium Motion Graphic Videos — 5 Prompts (PDF) | Partial |
| 12 | design.risk | — | — | — | **Gap** |

**Counts: 10 of 12 fields have at least one prompt, skill, or downloadable. 5 Full, 5 Partial, 2 Gap (design.logo, design.risk).**

## Run checklist (photocopy this)

- [ ] Gate 0: install report in hand; every `/name` below confirmed installed or flagged pending
- [ ] Step 0: live styles measured (computed only), drift listed, nothing changed yet
- [ ] Step 1: all four repos vetted, one-line verdict each, all clean
- [ ] Step 2: five reference systems on file, each with palette + fonts + why
- [ ] Step 3: design system exists as HTML + MD files
- [ ] Step 4: one picked look, with a stated reason it fits this hub
- [ ] Step 5: no generic-AI element survives; every removal named
- [ ] Step 6: a full critique pass finds nothing to fix
- [ ] Step 7: zero failed rules, or every failure waived by Evan by name
- [ ] Step 8: every image brief parses as JSON and carries the locked palette in `colorRestriction`
- [ ] Step 9: Style Anchor locked (3 sentences) + 5 alternates
- [ ] Step 10: brand brief + 5 master images + 10 brand-kit images + 12 heroes, one visual style
- [ ] Step 11: promo design system + video philosophy on file, banned list non-empty
- [ ] Step 12: 12-field table, blanks marked blank; palette rule-tokens are rules
- [ ] Step 13: approved-values.md exists — Evan said yes to every design row on it
- [ ] Step 14: kit written, read-back matches
- [ ] Acceptance test 1: 10 backgrounds, numbered, all cohesive, nothing posted
- [ ] Acceptance test 2: 50 drafts, numbered, sequenced, cohesion-checked, nothing posted

## Gaps this process cannot close (do not work around them silently)

1. **design.logo, design.risk** — no course prompt, skill, or downloadable in the 329 prompts / 297 skills / 54 downloadables. Logo comes only from the live site and existing kit values; risk only from the impeccable critique loop naming it. If Evan wants them covered by a prompt, that prompt is AUTHORED, not course.
2. **No course prompt measures computed styles, invokes a design skill by `/name`, or writes kit values into Notion.** Steps 0, 4–7 (the invocations), 12 (mapping), 13 (gate prompt), and 14 are AUTHORED for that reason.
3. **No course prompt covers the schema fields beyond palette, typography, image direction, avoid, and register.** Step 12's field-by-field mapping (spacing, components, format_recipes, logo, motion, text_overlay, risk, the 13-field type scale) is AUTHORED — the course never addresses those fields.
4. **No course prompt generates 10 backgrounds in one prompt against a locked system.** Acceptance test 1 is AUTHORED on top of the course prompt S8-P51 (10 brand-kit images).
5. **Not yet installable — do not invoke until cleared:** short-form skill (no install source recorded); VidIQ MCP (no install source recorded); hyperframes (unverified whether it is a skill folder, a frame library, or both); excalidraw-diagram (spelling conflict in the extractions); find-skills (unclear what it is). Bio Writer, Video Editor Starter Kit, mograph-skill, HeyGen "yap - CCCC", and the $10k Masterclass Resources zip are Skool attachments with no public URL — download on the desktop.
6. **frontend-design has no row in the 297-row skills table** — it is installed in the repo (`.claude/skills/frontend-design/`, invocable now) and arrived via anthropics/skills, but the sweep table never lists it as its own skill. It is cited nowhere in this doc as a table skill; use `/ui-ux-pro-max` for the picker job.

7. **Skills that do not install as written (Dec 4 review):** Generate skill — missing, no verified source (the freeskills repo does not contain it). blog-writing — missing, its only recorded source is a repo that does not contain it. brand-voice, copywriter, content-creator — missing, generic names with many listings from different authors and no exact owner/repo in the table (the course page's bare-name install command leaves the pick to the registry). higgsfield skills — parked, needs a paid Higgsfield account and Higgsfield is already connected as a claude.ai connector. Consequence: voice.tone, voice.word_rules, voice.sentence_patterns and voice.structure lose their invocable skills — the verbatim prompts still carry those fields; the skill-invocation step for them has nothing to invoke until a verified source is named.

## Members-area UI — what a builder needs (the UI is built from this doc alone)

This process doc is the **SPEC for a members-area UI**, not the end deliverable on its own. The UI is a console to run the prompts and skills from, built into the members area of the AI Implementation website (https://aisystemimplementation.com — members page at `web/hub/ai-implementation/members/index.html` in the dash repo; Google sign-in via the worker `member` action; the page already exists). The UI build itself is a separate later job (a repo change, built from this doc). This section specifies what the builder needs — nothing in it is built yet.

### What the UI presents, per hub

- **Hub picker** — the 12 hubs (same list as the hub-variables table above). Picking a hub loads that hub's kit values and run state; nothing else on the page changes.
- **Per design field (all 12), one row each:**
  - the field name and its current kit value (live from Notion via the worker — see Data below);
  - the **prompt text** for that field, with a **copy button** (the COURSE prompt verbatim with its ID, or the AUTHORED prompt labelled as such);
  - the **skill to invoke** (`/name`, e.g. `/ui-ux-pro-max`, `/taste-skill`) where a step uses one — shown as the invocation to run in Claude Code, not as a button that runs it;
  - the **downloadable** for that field, linked (where a public URL exists; Skool attachments link to the Skool lesson page, since they have no public URL);
  - **run-state tracking per field:** not started → draft → approved. The state is stored per member and survives between visits.
  - a **paste-back box** where the run's output goes as a draft. Pasting sets the field to "draft". Nothing is written anywhere from the paste-back alone.
- **The reconciliation gate, in the UI:** a field moves from "draft" to "approved" only when Evan approves that row — one row at a time, yes / no / change. A row with no yes is never written. A row that extends the schema also needs the change recorded in the Contract before it is written. Only approved rows go to Notion, and only through the worker's governed write path (Step 14, one property at a time, verified by read-back).
- **The acceptance tests, in the UI:** the 10-background test prompt with its run, the 10 backgrounds listed numbered with the cohesion result; then the 50-post test with its 50 drafts. Same rule: drafts only, nothing posts from the UI.

### Data the UI needs

1. **The process content itself — this doc.** The prompts (verbatim, with IDs), the skill names, the downloadable links, the coverage table, the gates. The UI reads the doc; it does not duplicate the text anywhere else.
2. **The hub's kit values — live from Notion via the worker.** Current value per field, plus the Dec 3 baseline for comparison (so a changed value shows what it replaces). The worker is the read path; the UI never talks to Notion directly.
3. **Run state — stored per member.** Per hub, per field: state (not started / draft / approved), the pasted draft text, the approval record (who approved, when). Per hub: the approved-values list, the Style Anchor, the 10 backgrounds.

### The honest boundary — read this before building

**Skills execute in Claude Code (desktop or claude.ai/code). A web page cannot execute a Claude Code skill.** The UI is the console that holds the prompts, the run state, and the drafts until Evan approves them; execution happens in Claude Code and the result is pasted back into the paste-back box. **Do not build a button that claims to run the skill in the browser** — no such button can work, and a fake one would silently do nothing while looking done. Copy button: yes. Run button: no. The skill name is displayed as the exact `/name` invocation to paste into Claude Code.

### Variable sheet — next to the prompt, copy fills the placeholders

**Variable sheet next to the prompt.** Every prompt template in this doc carries placeholders (hub name, live site, campaign, and so on — the same variables as the hub-variables block). Next to each prompt in the UI sits a variable sheet for that hub: one row per variable, value filled from the hub's kit (the Notion Research record, read live via the worker) plus the hub facts (campaign ID, live site, slug). When Evan hits copy, the UI fills the placeholders from the sheet — what lands in his clipboard is the finished prompt, ready to paste into Claude Code, no manual find-replace.

**Two rules for the sheet:**
- The sheet is the single place a variable's value is edited. Editing a value in the sheet changes what the next copy fills in.
- If the edited value is a kit value (soul/design/voice/audience), the edit is staged as a DRAFT only — it does not write to Notion until Evan approves that row at the reconciliation gate (the standing rule: no write until he says yes, schema extensions recorded in the Contract first). Hub facts (campaign ID, live site, slug) are not kit values and do not need the gate.

**Placeholders this doc's prompts use, and where each value comes from:**

| Placeholder (as written in the prompt) | Variable | Source |
|---|---|---|
| `[business]`, `[this business]` (S4-P35, S4-P36) | HUB_NAME | Hub fact |
| `[hero section, pricing page…]` (S4-P35) | Page / section to design | Run input (typed per run, not stored) |
| `[luxury, friendly, modern]` (S4-P36) | Feel to design for | Run input — default from design.register (kit) when set |
| `[paste link]` (S4-P34) | Skill repo URL | Fixed per skill (Step 1) |
| `[your niche]` (S8-P6) | HUB_NAME + what the hub sells | Hub fact + kit (soul.purpose) |
| `[paste anchor]` (S8-P8) | Current Style Anchor | Run output (Step 9 draft) |
| Product name / tagline / price / revenue target / color palette (S8-P46) | Product record values | Run input — product name + tagline from the hub's product record; palette from design.palette (kit) |
| `[your link]` (S8-P67) | LIVE_SITE | Hub fact |
| `[colors]` (S8-P67) | design.palette | Kit (design) |
| `[scene]`, `[your notes]` (S8-P69) | Scene + redo notes | Run input (typed per run, not stored) |
| `[X]` topic (acceptance tests) | Topic | Run input (typed per run, not stored) |
| Image briefs (S4-P10/11/12, S4-P13) | Subject / scene / palette | Run input, converted by S4-P13 — colorRestriction filled from design.palette (kit) |

### Build notes for the later UI job

- One page per hub, or one page with the hub picker — either is fine; the picker is the requirement, the layout is not.
- The UI must not write to Notion directly. The only write path is Step 14 through the worker (approved rows only, one property at a time, verified by read-back) — one door into Notion, with a read-back check.
- The UI must show the gate state honestly: a field with no approved row shows "not approved", never a green tick.
- Keep the doc as the source of truth: if a prompt changes in the doc, the UI shows the new text. Do not fork prompt text into the page.
- The page reads the doc through a small build step that turns the doc into JSON and the page loads that JSON — the doc stays the source; never paste prompt text into the page.
- Build the console as a second tab next to the existing 📝 Prompts tab in web/hub/ai-implementation/members/index.html, reusing its server-side per-member state pattern (worker prompts op).
