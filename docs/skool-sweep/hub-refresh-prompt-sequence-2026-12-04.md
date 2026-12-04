# Hub Refresh — Prompt Sequence

**Date:** 2026-12-04 · **Status:** ready to run, one hub at a time
**Built from:** the Claude Code Club sweep — skills table (297 rows), prompts JSON (329 verbatim course prompts), six module extractions, install manifest.
**Sources on file:** `~/workspace/your_files/skool-sweep/skills-table-2026-12-03.md`, `~/workspace/your_files/skool-sweep/prompts-2026-12-03.json`, `~/workspace/your_files/skool-sweep/skills-install-manifest-2026-12-03.md`, `~/workspace/dash-repo/docs/schemas/{soul,design,voice,audience}.md`.

## How to use this document — read this first

**This is a template.** Every step names the hub in exactly one place: the **Hub variables** block below. To run it on another hub, change that block and nothing else. The worked example is **AI Implementation** — the flagship, the most complete kit, the hub whose design drift is already documented.

**Where it runs:** Claude Code on your desktop, or a code session (claude.ai/code) against the dash repo. Repo skills in `.claude/skills/` load in both. It does **not** run in chat, and it does **not** run in the worker — the worker cannot read a skill.

**What it does, in order:** take one existing hub → update its design system → populate all four core identity schemas (soul, design, voice, audience) → create posts downstream from that identity. It ends at **ready-to-approve**. Nothing posts, publishes, or sends without your approval. Nothing is written to Notion until you say yes at the reconciliation gate in Step 3.5.

**Two kinds of prompt in here.** Prompts marked **COURSE** are quoted verbatim from the course prompts JSON — the prompt ID is given, the text is copied exactly, never paraphrased. Prompts marked **AUTHORED** are written for this sequence in the same style, because the course provides no prompt for that step — each one is labelled as authored, never passed off as course-provided.

**Three rules that govern the whole run:**
1. **The live site is the master for design.** What is published live is the most recently adopted version. Where the kit and the live site disagree, the live site wins and the kit is corrected to match — the losing value is preserved as a noted alternative, never deleted.
2. **The reconciliation rule (Contract).** A discovery may change a stored value or extend the schema — but **no change until it is discussed in chat, you say yes, and the agreed change is recorded in the Contract**. The sequence enforces this at Step 3.5. There is no auto-write anywhere in it.
3. **Blank stays blank.** If a schema field has no source anywhere, it stays blank. Never invent a value to fill a gap — flag it and ask Evan.

## Hub variables — change only this block to run another hub

| Variable | Worked example (AI Implementation) | Notes |
|---|---|---|
| `HUB_NAME` | AI Implementation | |
| `HUB_SLUG` | ai-implementation | |
| `LIVE_SITE` | https://aisystemimplementation.com | The master for design values |
| `CAMPAIGN_ID` | `3b51f7d3-a4bb-811e-8086-fa1f5f7d3597` | The hub's campaign page in the Campaigns DB |
| `RESEARCH_DB_ID` | `557e6b7b8c434a578d45ecb0a8329f63` | Research DB — the kit lives on one record here |
| `RESEARCH_RECORD` | Fetch first (Step 1.1) | Expected Name: "Sm business software tools". See the collision note in Step 1.1 — confirm by fetch, do not trust a pasted ID |
| `SCHEMA_DIR` | `~/workspace/dash-repo/docs/schemas/` | soul.md, design.md, voice.md, audience.md |
| `KIT_PROPERTIES` | 13 filled (Dec 3 build) | 69 properties on the Research record after the Dec 3 build; 12/12 hubs have one kit record each, 177 properties total |

## Prerequisite 0 — Install the skills first

**Skill invoked:** none yet — this is the install step.
**Inputs:** `~/workspace/your_files/skool-sweep/skills-install-manifest-2026-12-03.md` (18 GitHub repos, 20 skill folders, 10 pending Skool files, 19 MCPs).
**Prompt (AUTHORED — not course-provided):**

```
Install every skill in the manifest, in both spots, by copying the skill folders:
repo level into dash-repo/.claude/skills/ and the global pack into
~/workspace/your_files/claude-skills-pack-2026-12-03/ for my desktop.
Vet each repo first (Step 2.1's vet prompt). Do not duplicate what is already
in the repo. MCPs go in dash-repo/.mcp.json with keys as ${ENV_VAR} only.
Report back: what installed, what was already there, what is pending me.
```

**Outputs:** skills invocable as `/name` in Claude Code and in code sessions; `.mcp.json` in the repo; the desktop pack folder.
**Already in the repo (confirmed by the install agent's repo check on origin/main — repo state, not course-table rows):** `ui-ux-pro-max/` (also a course-table row), `frontend-design/`, `site-build/`, plus 19 single-file skills. These three can be invoked now; everything else waits on the install.
**Install status (Dec 4, ~07:40 AM):** halted a THIRD time — a new flag of the same kind (execution-risk on the clone-loop output). 10 repos sit as inert scratch in `~/workspace/.skills-clones-scratch/` (~775M); nothing copied, installed, or pushed; vetting not started; 8 skill repos + 5 MCP repos still uncloned. Evan's 07:37 yes does NOT cover this flag — it needs a fresh explicit approval. **The route that sidesteps the flag:** Evan installs on his desktop via Claude Code itself — paste the repo link, say "install it" (the course's own install method, Stage 5 Lesson 17). That runs on his machine, not through the agent's clone loop. **Do not start Step 1.2 until Prerequisite 0 reports complete** — every `/name` below assumes the skill is installed. Skills that can only come from Skool attachments (video-editor, Seedance film skills, ladder-carousel, yt-script, content-week, mograph-skill, Bio Writer) must be downloaded from Skool on the desktop first; they have no public URL.
**Gate 0:** the install report is in hand; every skill this sequence invokes is confirmed installed or flagged pending in the final section.

---

## STAGE 1 — TAKE THE HUB

*Goal: know exactly what the hub is today — kit, live site, schemas — before changing anything. Baseline first, no fixes yet.*

### Step 1.1 — Fetch the hub's kit record

**Skill invoked:** Notion MCP (read only).
**Inputs:** `RESEARCH_DB_ID`; `CAMPAIGN_ID`.
**Prompt (AUTHORED — not course-provided):**

```
Fetch the hub's Research record from the Research DB. Query by Campaign =
the hub's campaign page (CAMPAIGN_ID). Return: the record's Name, its page URL,
and every filled property — all 13 kit properties plus anything else filled.
Do not write anything. If more than one record links to this campaign, stop
and show me both before going further.
```

**Outputs:** the kit values on file at `~/workspace/your_files/skool-sweep/hub-refresh/<HUB_SLUG>/baseline-kit.md`. The record's page URL as returned by the fetch becomes `RESEARCH_RECORD` for the rest of the run.
**Collision note (AI Implementation):** the Dec 3 files disagree about this record's URL — one file's record URL collides with a campaign page ID. That is exactly why this step fetches first instead of trusting a pasted ID. The fetch result decides; the pasted value does not.
**Gate:** one record, Name confirmed, kit values on file.

### Step 1.2 — Measure the live site's real styles

**Skill invoked:** playwright-mcp (with context7 for current usage).
**Inputs:** `LIVE_SITE`.
**Prompt (AUTHORED — not course-provided):**

```
Use playwright-mcp to open the hub's live site and measure its real styles:
computed colors (background, surface, ink, accent), computed font families
and sizes for display / body / mono, spacing, and the hero layout. Do not
read the page source and guess — report only computed styles the browser
actually renders. Save the measurements to
~/workspace/your_files/skool-sweep/hub-refresh/<HUB_SLUG>/live-styles.md.
If playwright-mcp's usage has changed, check context7 for the current docs first.
```

**Outputs:** `live-styles.md` — measured colors, fonts, spacing. This is the measurement the Dec 3 schema build lacked (a text fetch strips `<style>`); it is the only hard evidence for what the hub actually looks like.
**Gate:** every color and font in the file is a measured computed value, not a copied value from the kit or a design file.

### Step 1.3 — Read the live site as a reader

**Skill invoked:** firecrawl.
**Inputs:** `LIVE_SITE`.
**Prompt (AUTHORED — not course-provided):**

```
Use firecrawl to read the hub's live site and return its clean text: the
hero copy, the offer names, the calls to action, and the nav. No summary —
return the words as they appear, so I can compare them against the kit.
```

**Outputs:** the live copy appended to `live-styles.md` under "Live copy".
**Gate:** the live copy is on file in the hub's own words.

### Step 1.4 — Compare kit vs live vs schemas; list the drift

**Skill invoked:** superpowers (plan the comparison, check its own work).
**Inputs:** `baseline-kit.md`, `live-styles.md`, `SCHEMA_DIR/*.md`.
**Prompt (AUTHORED — not course-provided):**

```
Compare three things for this hub and list every drift, one line per drift:
(1) the kit values in baseline-kit.md, (2) the measured live styles and live
copy, (3) the four schema files' field lists. For each drift say which source
is right under the live-wins rule, and which value the loser holds so it can
be preserved as a noted alternative. Do not change any value — list only.
```

**Outputs:** a drift list in `~/workspace/your_files/skool-sweep/hub-refresh/<HUB_SLUG>/drift.md`.
**Known drift to record (AI Implementation, Dec 3):** live site is Inter + green `#0f7a3a`; the kit's Fonts value says Outfit / DM Mono; the KV image spec is the stale Oct 22 cartoon spec (lime `#78C900`, "flat 2D editorial cartoons"). The live site wins; the Outfit/DM Mono value is preserved as a noted alternative.
**Gate:** every drift has a named winner under live-wins and a preserved loser.

### Step 1.5 — Save the baseline to memory

**Skill invoked:** claude-mem.
**Inputs:** `baseline-kit.md`, `drift.md`.
**Prompt (COURSE — S3-P12, Stage 3 Lesson 5):**

```
when I give you a fact about me, my business, my audience, or how I like things done, add it to my memory and show me the line you added.
```

Run it once per baseline fact (hub, live palette, live fonts, each drift), then run the save check **(COURSE — S3-P30, Stage 3 Lesson 17)**:

```
Remember this for next time: [paste a real fact: something you're building, a decision you made, or how you like something done]. Save it to my memory and show me the line you added.
```

**Outputs:** the baseline facts in session memory, each with its saved line shown.
**Gate 1 — STAGE 1 COMPLETE:** baseline written down, drift listed, nothing changed yet. If any step could not fetch its input, stop here — do not proceed to Stage 2 on a guessed baseline.

---

## STAGE 2 — UPDATE THE DESIGN SYSTEM

*Goal: research what good looks like, pick the hub's look, kill the generic AI look, critique it, check it against the rules, and lock the palette so generation cannot drift from it.*

### Step 2.1 — Vet the design-skill repos before using them

**Skill invoked:** none — a vetting prompt, run before any install or invocation.
**Inputs:** the four repo links from the skills table.
**Prompt (COURSE — S4-P34, Stage 4 Lesson 22):**

```
here's a repo I found [paste link]. read it and tell me what it does, how I'd use it on my website, and if anything in it looks off before I install it
```

Run it once per repo: `github.com/nextlevelbuilder/ui-ux-pro-max-skill`, `github.com/Leonxlnx/taste-skill`, `github.com/pbakaus/impeccable`, `github.com/vercel-labs/agent-skills`. (Stage 5 Lesson 17 carries the same vet prompt as P30.)
**Outputs:** a one-line vet verdict per repo.
**Gate:** no repo is installed or invoked until its vet verdict is clean. Duncan's rule: pick **one** of the first three for one site — for this hub the picker is ui-ux-pro-max, with taste + impeccable as the critique pair.

### Step 2.2 — Research reference systems

**Skill invoked:** firecrawl.
**Inputs:** `styles.refero.design`, `21st.dev`, `ui-skills.com` (sources from the skills table); the drift list from Step 1.4.
**Prompt (AUTHORED — not course-provided):**

```
Use firecrawl to research reference design systems for this hub's kind of
business. Pull from styles.refero.design, 21st.dev, and ui-skills.com.
Return: 5 reference systems that fit a business like this hub's, each with
its palette, its fonts, and one sentence on what makes it work. Do not pick
anything yet — research only.
```

**Outputs:** `~/workspace/your_files/skool-sweep/hub-refresh/<HUB_SLUG>/design-references.md`.
**Gate:** five references on file, each with palette + fonts + why.

### Step 2.3 — Design in Claude Design first; screenshot in, system out

**Skill invoked:** none — Claude Design (web app) + the screenshot prompt.
**Inputs:** a screenshot of a design you like (drag it in); the hub's live site.
**Prompts (COURSE — S4-P35 and S4-P36, Stage 4 Lesson 23):**

```
Create a [hero section, pricing page…] for [business].
```

```
I want [this business] to feel [luxury, friendly, modern]. What color palette should I use?
```

Then turn the result into a system with the screenshot prompt **(COURSE — S3-P17, Stage 3 Lesson 8)**:

```
Turn this into a design system in an html file and a design md file.
```

**Outputs:** a design system (colours, fonts, spacing) in an HTML file + an MD file, in `hub-refresh/<HUB_SLUG>/`.
**Gate:** the system exists as files before any skill is invoked on it — design first, Claude Code second.

### Step 2.4 — Pick the look for this business

**Skill invoked:** /ui-ux-pro-max.
**Inputs:** `design-references.md`, the Step 2.3 system, the live site.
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

### Step 2.5 — Kill the generic AI look

**Skill invoked:** /taste-skill.
**Inputs:** the picked look from Step 2.4.
**Prompt (AUTHORED — not course-provided):**

```
/taste-skill Review the picked look and strip out anything generic-AI:
no purple gradients, no boxes inside boxes, nothing that looks generated.
Return the look with the generic parts removed and one line per removal
saying what it was and what replaced it.
```

**Outputs:** the picked look, cleaned.
**Gate:** no generic-AI element survives; every removal is named.

### Step 2.6 — Critique loop: describe the fix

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

### Step 2.7 — Check against the 100+ rules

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

### Step 2.8 — Lock the palette with JSON prompting

**Skill invoked:** none — the JSON Prompting Playbook (Stage 4 Lesson 10). The lock is the `colorRestriction` field: color accuracy 71% → 94% in the Playbook's live-page results.
**Inputs:** the checked look from Step 2.7; the hub's measured live palette from Step 1.2.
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

**Outputs:** one JSON image brief per hub image format, each with `colorRestriction` carrying the hub's locked palette and its explicit exclusions — saved to `hub-refresh/<HUB_SLUG>/image-briefs.json`. The `colorRestriction` field is the most important field in the Playbook; it is what keeps generation from drifting.
**Gate:** every image brief parses as JSON and carries the locked palette in `colorRestriction`.

### Step 2.9 — Write the Visual DNA style anchor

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

**Outputs:** the hub's locked Style Anchor (3 sentences) in `hub-refresh/<HUB_SLUG>/style-anchor.md`, plus the 5 alternates. For AI Implementation the existing anchor is already on file ("Shot on full-frame mirrorless, 50mm lens, soft natural window light, charcoal and deep green palette with warm off-white, clean editorial framing, subtle film grain, no people in frame") — audit it with S8-P8, do not assume it survives unchanged.
**Gate 2 — STAGE 2 COMPLETE:** the new design values pass taste + impeccable + vercel checks AND match the live site where the live site is the master. If a check fails and the live site disagrees with the new look, the live site wins and the look is reworked — the gate does not pass on a waived mismatch.

---

## STAGE 3 — POPULATE THE FOUR IDENTITY SCHEMAS

*Goal: fill every field of soul, design, voice, and audience from real sources — interview for soul + voice, research for audience + design — then put the values in front of Evan and write them to the kit only on his yes. Soul + voice are interview-heavy (Evan's words); audience + design are research-heavy. The four schemas are the hub's identity; everything downstream reads them.*

*Schema files: `~/workspace/dash-repo/docs/schemas/soul.md` (v1: purpose, stands_for) · `design.md` (v2: 12 fields) · `voice.md` (v2: tone, word_rules, sentence_patterns, structure, writing_guide) · `audience.md` (v1: person, wants, pains, day, tried, yes_trigger, never_say).*

### Step 3.1 — Soul: interview Evan

**Skill invoked:** none — the Stage 3 interview. (Interview capture: video-transcript + transcription-to-content can transcribe the interview audio — see inputs.)
**Inputs:** Evan, live. Optional: interview audio → transcript via video-transcript (`npx skills add vercel-labs/skills@video-transcript -g -y`) and transcription-to-content (`npx skills add guia-matthieu/clawfu-skills@transcription-to-content -g -y`); meeting notes via notion-meeting-intelligence (`npx skills add openai/skills@notion-meeting-intelligence -g -y`). Interview material has one home, in order: interview → pillar → asset.
**Prompt (COURSE — S3-P16, Stage 3 Lesson 7):**

```
Interview me to build my SOUL.md. Ask me one question at a time, then after each answer, ask the next. Here are the 7 questions: 1. What do you believe that most people in your world get wrong? 2. What's a story from your life that shaped how you think? 3. What's a hill you'll die on — something you'd never change your mind about? 4. What's something you used to believe but don't anymore? 5. What's a value you try to live by, even when it's hard? 6. What's a story you love telling about yourself? 7. If you could only be known for one thing, what would it be? After each answer, show me the line you'll save to SOUL.md. When we're done, save it all to ~/.claude/SOUL.md.
```

**Adaptation — read this, do not skip it:** the course prompt saves to `~/.claude/SOUL.md` (the global file). For this sequence the answers fill the **hub's** soul schema fields instead: `purpose` (why this hub exists) and `stands_for` (what this hub stands for). Save the draft values to `hub-refresh/<HUB_SLUG>/soul-draft.md`, not to the global file. Only Evan's words go in; nothing is paraphrased into a cleaner version.
**Outputs:** `soul-draft.md` — draft `purpose` + `stands_for`, each line traceable to an interview answer.
**Gate:** every draft line traces to something Evan actually said. A line with no interview source does not exist yet.

### Step 3.2 — Voice: build it from Evan's own words

**Skill invoked:** none — the Stage 9 setup-file build.
**Inputs:** 3 pieces of Evan's own writing/speaking for this hub (posts, scripts, interview answers — real samples only).
**Prompts (COURSE — S3-P18, Stage 3 Lesson 9, then S9-P5, S9-P7, S9-P8, Stage 9 Lesson 3):**

```
Here are examples of how I write and talk. Study them and build my VOICE.md at ~/.claude/VOICE.md. I want:
1. How I sound — sentence length, tone, energy, and the words I actually use.
2. How I structure things — how I open, how I build an argument, and how I close.
3. What I never do — phrases, tones, or formats I avoid.
4. The do/don't list — a short list of things to always do and never do when writing for me.
5. How to answer my questions — how I like Claude to respond, whether I want direct answers or exploration.
Only use these examples. Don't invent anything — if you're unsure, say so. Keep it short and specific.
```

```
Build my voice file from my writing. Save it as voice.md in my project. It has to cover 9 things: sentence rhythm with the average word count from my writing, 8 to 12 words and phrases only I use quoted from what I sent, whether I put the payoff first or build up to it, two adjectives for the feeling my writing trades in, references I'd actually use, 10 or more phrases I never want to see in my drafts, how I open, how I close, and topics that are off limits. Every line has to be a fact a stranger could copy me from, not a vague aspiration. Ask me one question if my writing doesn't reveal the off limits list. Here's my writing: [paste 3 pieces].
```

```
Add a line to my CLAUDE.md saying my writing style lives in voice.md, and to read it before drafting any post, email, script, caption or message in my voice.
```

```
Read my voice file, and write a 150 word post, in my voice, about [something you know well].
```

**Adaptation:** as in Step 3.1, the course prompts save to global/project voice files. For this sequence the results fill the **hub's** voice schema fields: `tone` (S3-P18 point 1), `structure` (point 2), `word_rules.use` + `word_rules.never` (points 3–4, S9-P5's 8–12 own phrases + 10+ never-phrases), `sentence_patterns` (S9-P5's rhythm + open/close), `writing_guide.tone` / `.pov` / `.use` / `.avoid` (S9-P5's feeling adjectives + off-limits list). Draft to `hub-refresh/<HUB_SLUG>/voice-draft.md`. The S9-P8 test post is the proof the voice file works — run it and keep the output with the draft.
**Blank stays blank — the known gap:** Voice POV, word-rules use/avoid, and Sentence Patterns have **no source anywhere** in the Dec 3 build and stay blank in all 12 kits unless Evan supplies them. If the samples do not reveal them, leave them blank and flag them. Do not invent a POV or a word list.
**Outputs:** `voice-draft.md` — draft values for all five voice fields, with blanks marked blank, plus the 150-word test post.
**Gate:** every filled value traces to a quoted phrase in the samples; every blank is marked blank with its missing source named.

### Step 3.3 — Audience: build it from their own words

**Skill invoked:** none — the Stage 9 audience build + Stage 4 buyer-language research.
**Inputs:** real audience posts and comments (Reddit, Facebook, TikTok, review sites, forums); the hub's existing audience material.
**Prompts (COURSE — S9-P1, S9-P3, S9-P4, Stage 9 Lesson 2; S3-P19, Stage 3 Lesson 10; S4-P3, Stage 4 Lesson 4):**

```
Build me an audience language file. My audience is [who]. Take the posts and comments below, pull out the exact phrases they use to talk about [their problem], and their words for the fix they tried. Group them by pain, so I can see which one comes up most. Keep their words. No paraphrasing, no cleaning them up. Save it as audience-language.md, wherever I keep my work. Here they are: [paste].
```

```
site:reddit.com/r/[subreddit] [problem]
```

```
site:reddit.com/r/[subreddit] [problem] I tried
```

```
Build my AUDIENCE.md at ~/.claude/AUDIENCE.md. Here's who I serve: [who you serve, what they do, what they care about, how they talk]. I want:
1. Who they are — a short description of the person I'm helping.
2. Their world — what their life looks like, what they're dealing with, what they care about.
3. How they talk — the words they use, the phrases they repeat, and how they describe their problem.
4. What they want — what they're trying to achieve, and what success looks like for them.
5. What they don't want — what they're avoiding, what frustrates them, and what they don't trust.
6. How to speak to them — tone, style, and language I should use when I'm talking to them.
Don't invent anything — if you don't know, say so. Use their language, not mine.
```

```
You're a researcher. I'm a [say what you do — for example: a gardener, a tutor, a dog walker]. Go and find how people in [place — city or country] actually talk about [your service] online — Reddit, Facebook, TikTok, review sites, forums. Don't summarise. Copy out the exact sentences they use, in their own words, and tell me the 5 most common frustrations they have and the 5 most common things they wish were true. Then write me a one-line offer in those words, for someone who has never heard of me.
```

**Field mapping (hub's audience schema):** `person` ← S3-P19 points 1–2; `pains` ← S9-P1 pain groups + S4-P3's 5 frustrations; `wants` ← S4-P3's 5 wishes + S3-P19 point 4; `tried` ← S9-P4 "I tried" searches; `never_say` ← S3-P19 point 5. **`day` and `yes_trigger` have no course prompt** — fill them only from the interview with this authored add-on (AUTHORED — not course-provided):

```
From the interview and the audience's own words: describe one typical day
for this person, hour by hour, using only facts on record. Then name the one
thing that makes them say yes — quote their words for it if they exist.
If there is no source for either, leave it blank and say so.
```

**Outputs:** `hub-refresh/<HUB_SLUG>/audience-draft.md` — draft values for all seven audience fields, plus `audience-language.md` (their exact phrases, grouped by pain).
**Gate:** every pain and want is a quoted phrase from a real post or comment; `day` and `yes_trigger` are either sourced or blank — never invented.

### Step 3.4 — Design: map the Stage 2 outputs into the schema fields

**Skill invoked:** none — a mapping step. (Video inputs: S8-P82 below.)
**Inputs:** the picked + checked look (Step 2.7), the JSON image briefs (Step 2.8), the Style Anchor (Step 2.9), the measured live styles (Step 1.2), the drift list (Step 1.4).
**Prompt (AUTHORED — not course-provided):**

```
Map the Stage 2 outputs field by field into the hub's design schema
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
video philosophy below. Any field with no source stays blank. Show the
full field table when done.
```

Video philosophy input **(COURSE — S8-P82, Stage 8 Lesson 35):**

```
Write my video design philosophy in one page: the look, the pace, the captions, the sound, and what I never do. Save it as my video style file.
```

Its look/pace/captions/sound feed `design.motion` and `design.text_overlay`; its "what I never do" feeds `design.avoid`.
**Palette typing note:** the schema file declares all 19 palette tokens `"value_type": "hex"`, but that is wrong for four of them — the Dec 3 audit found the worker's DS_SCHEMA defines `contrast` (e.g. WCAG AA 4.5:1 body, 3:1 large text), `ratio` (e.g. 60 bg / 30 primary family / 10 accent), `dark_sections` (which sections), and `gradients` (none, or exactly where) as **written rules**. Write them as rules. (Schema fix is on the cutover list; this step works around it, it does not fix the schema file.)
**Property-name note for Step 3.6:** the schema keys do not match the Notion property names exactly — `image_direction` = Notion "Photography Direction", `typography` = "Fonts", `avoid` = "Visual Avoid". The key→property mapping lives only in `~/workspace/your_files/schema-build/assemble-migration.py` today. Use it when writing.
**Outputs:** `hub-refresh/<HUB_SLUG>/design-draft.md` — the full 12-field table, with blanks marked blank.
**Gate:** every filled field traces to a Stage 1 or Stage 2 source; the four written-rule palette tokens are rules, not hex.

### Step 3.5 — THE RECONCILIATION GATE (Evan's yes, then record it)

**Skill invoked:** none — a human gate. The prompts below frame it; Evan is the gate.
**Inputs:** `soul-draft.md`, `voice-draft.md`, `audience-draft.md`, `design-draft.md`, `drift.md`.
**Prompts (COURSE — S7-P57 and S7-P63, Stage 7 Lesson 32, 21:15 version):**

```
Before you delegate anything to an agent, define what 'done' looks like. Write it in one sentence, make it checkable, and tell the agent to stop when it's met. If you can't check it, you can't delegate it.
```

```
Before you take any action that can't be undone — posting, sending, deleting, spending — stop and ask me. Show me what you're about to do, and wait for my approval.
```

**Gate prompt (AUTHORED — not course-provided):**

```
Present the four draft tables to Evan, one field per row: field, proposed
value, source. For each value say whether it changes a stored value, fills
a blank, or extends the schema. Ask for a yes / no / change on each row.
A row with no yes does not get written. A row that extends the schema also
needs the change recorded in the Contract before it is written. Show the
full list of approved rows when done. Nothing is written in this step.
```

**Done means (one sentence, checkable):** every schema field is approved, changed, or explicitly left blank by Evan, and the approved list is on file.
**Outputs:** `hub-refresh/<HUB_SLUG>/approved-values.md` — the approved rows only.
**Gate 3 (first half):** the approved list exists and Evan said yes to every row on it. **No step after this one runs without it.**

### Step 3.6 — Write the approved values into the kit, verify by read-back

**Skill invoked:** Notion MCP (write — only now, only the approved rows).
**Inputs:** `approved-values.md`; `RESEARCH_RECORD` (from Step 1.1); the key→property mapping in `~/workspace/your_files/schema-build/assemble-migration.py`.
**Prompt (AUTHORED — not course-provided):**

```
Write ONLY the approved rows from approved-values.md into the hub's
Research record kit. Use the key→property mapping — image_direction goes
to "Photography Direction", typography to "Fonts", avoid to "Visual Avoid".
Write one property at a time, a few seconds apart. Do not write any row
that is not on the approved list. Do not rename or repurpose any property.
When done, fetch the record back and compare every written value against
the approved list, value by value, and report any mismatch before
proceeding. A write is not done until the read-back matches.
```

Then run the proof **(COURSE — S3-P21, Stage 3 Lesson 12, adapted to the kit):**

```
Using my CLAUDE.md, SOUL.md, DESIGN.md, VOICE.md, and AUDIENCE.md, answer this: Who am I, what do I do, who do I help, and how do I sound? Give me a short paragraph in my voice, using my design style.
```

Adapted: run it against the hub's four populated schemas, not the global files — "Using this hub's soul, design, voice, and audience, answer: who does this hub serve, what does it stand for, and how does it sound? Give me a short paragraph in the hub's voice, using the hub's design style." If the paragraph sounds wrong, the kit is wrong — stop and fix the kit, do not proceed to Stage 4.
**Outputs:** the kit values live on the Research record, verified by direct read-back; the proof paragraph on file.
**Gate 3 — STAGE 3 COMPLETE:** Evan approved the values; every value verified by direct read-back; the proof paragraph reads true. The hub now has a populated identity. Stage 4 reads only this kit.

---

## STAGE 4 — POSTS DOWNSTREAM FROM THE IDENTITY

*Goal: generate posts from the populated kit — the kit is the single source, every post reads it. Text, carousels, threads, video, and the weekly batch all run from the same identity, then pass the safety check, then wait for Evan. The sequence ends at ready-to-approve, never at posted.*

*Setup files rule (Stage 9): the three files are read before every draft — the hub's voice file, its content pillars, and its audience's real words. In this sequence those three files ARE the kit (voice schema, pillars from Step 4.2, audience-language.md from Step 3.3). Every prompt below that says "read my three files" means: read the kit.*

### Step 4.1 — Point the working files at the kit, and prove it

**Skill invoked:** none — wiring + proof.
**Inputs:** the populated kit (Stage 3.6); `SCHEMA_DIR/*.md`.
**Prompts (COURSE — S3-P20, Stage 3 Lesson 11, then S3-P21, Stage 3 Lesson 12):**

```
Update my global CLAUDE.md to reference my SOUL.md DESIGN.md VOICE.md and AUDIENCE.md when relevant
```

Adapted: the hub's working files reference the hub's four populated schemas (soul, design, voice, audience) when relevant — the kit, not the global files.

```
Using my CLAUDE.md, SOUL.md, DESIGN.md, VOICE.md, and AUDIENCE.md, answer this: Who am I, what do I do, who do I help, and how do I sound? Give me a short paragraph in my voice, using my design style.
```

Adapted as in Step 3.6: run it against the hub's kit. Same proof, second run — it must still read true now that generation is about to start.
**Outputs:** the wiring note on file; the proof paragraph.
**Gate:** the proof paragraph reads true. If it does not, stop — the kit is wrong, fix Stage 3, do not generate.

### Step 4.2 — Pick the three content pillars

**Skill invoked:** none — the pillar prompt.
**Inputs:** `audience-language.md` (Step 3.3).
**Prompt (COURSE — S9-P9, Stage 9 Lesson 4):**

```
I want three content pillars. My audience is [who]. Here are the posts and comments they actually wrote: [paste from audience-language.md]. Pull out the 3 problems that come up most, and turn each one into a pillar: a plain name, one sentence on what it is, and one sentence on what someone following it gets. Save it as pillars.md, wherever I keep my work. Keep the wording of the audience file, not a clean version.
```

Test the pillars **(COURSE — S9-P10, cited, not quoted):** "Write three hooks, one from each pillar, about [a topic I care about]. If you can't tell them apart, say so and start again."
**Outputs:** `hub-refresh/<HUB_SLUG>/pillars.md` — 3 pillars in the audience's wording.
**Gate:** the three pillars are distinguishable by the hook test. If they are not, start again.

### Step 4.3 — Hooks

**Skill invoked:** /hooks. (Prerequisite: create and personalise `brand-profile.md` first — the Hooks skill will not start without it. Build it from the kit: hub name, audience person, voice tone, pillars.)
**Inputs:** the kit; `pillars.md`; a proven hook to work from.
**Prompt (COURSE — S9-P16, Stage 9 Lesson 6):**

```
Write 5 hooks for this post. Read my three files: the one with my writing style in it, the one with my content pillars, and the one with my audience's real words in it. Make each one use the same idea as this proven hook, but in my words, and tied to a different pillar. Don't give me the same words with a different order. Here's the proven hook: [paste]. Here's my post: [paste].
```

Related Hooks-skill prompts in the JSON, same lesson: S9-P17, S9-P18, S9-P19; text-hook prompts S9-P20–P23.
**Outputs:** 5 hooks per post, each tied to a pillar, in the hub's voice.
**Gate:** each hook uses the proven hook's idea in the hub's own words — same words in a different order fails the step.

### Step 4.4 — Carousels

**Skill invoked:** /carousel-writer.
**Inputs:** the kit; `pillars.md`; the post topic.
**Prompt (COURSE — S9-P24, Stage 9 Lesson 7):**

```
Write a carousel in my voice. Read my three files: the one with my writing style in it, the one with my content pillars, and the one with my audience's real words in it. Topic: [the post I want to make]. Use the ladder structure: slide 1 is the hook, slides 2 to 5 tell the story, slide 6 is the lesson, slide 7 is the call to action. Each slide gets one idea, and no slide gets more than 20 words. If a slide needs more than 20 words, split it. Give me the text for each slide, and a note on the image for each slide.
```

Related Carousel Writer prompts: S9-P25, S9-P26, S9-P27. Install: freeskills clone (`git clone https://github.com/duncan-buildroom/freeskills.git`, copy `freeskills/carousel-writer`).
**Outputs:** carousel text (7 slides, ≤20 words each) + image notes; design-ready 1080×1350.
**Gate:** no slide over 20 words; slide 1 is the hook; slide 7 is the call to action.

### Step 4.5 — Ladder carousels (single-image + carousel)

**Skill invoked:** /ladder-carousel.
**Inputs:** the kit; the post topic.
**Prompt (AUTHORED — not course-provided; the course gives no verbatim prompt for this skill — the lesson's carousel prompts are S9-P24–P27, used in Step 4.4):**

```
/ladder-carousel Build an Instagram carousel and a single-image version
of the same post for this hub. Read the kit first — voice, pillars,
audience language. Same ladder structure as Step 4.4: hook, story, lesson,
call to action. Return both versions.
```

**Install note:** Skool attachment, no public URL — download from the Skool lesson on the desktop. Do NOT expect it from the freeskills clone (the manifest flags this as unverified).
**Outputs:** carousel + single-image post, same identity.
**Gate:** both versions read as the same hub, same voice, same look.

### Step 4.6 — Captions

**Skill invoked:** /caption-writer.
**Inputs:** the kit; the post topic.
**Prompt (COURSE — S9-P47, Stage 9 Lesson 20):**

```
/caption-writer Write a caption for my Instagram post about [topic]. Make it a Storyteller caption.
```

Related: S9-P48 (Curiosity caption), S9-P49 (3 captions, one of each archetype). The skill returns 3 versions with a matching short list of hashtags; its 4 archetypes are Storyteller, Curiosity, Direct, Contrarian.
**Outputs:** caption in the hub's voice + hashtags.
**Gate:** the caption reads in the hub's voice (S9-P8 test standard). A caption that could belong to any hub fails.

### Step 4.7 — Threads

**Skill invoked:** /thread-writer.
**Inputs:** the kit; one idea.
**Prompt (COURSE — S9-P50, Stage 9 Lesson 20):**

```
/thread-writer Turn this idea into a thread: [idea]. Make it 5 tweets long.
```

Related: S9-P51, S9-P52. The skill writes 3–6 short tweets, no links in the tweets, in the hub's voice.
**Outputs:** a ready-to-post thread text file.
**Gate:** 5 tweets, no links inside the tweets, hub's voice throughout.

### Step 4.8 — Single posts: the 10 proven formats

**Skill invoked:** none — the format prompts.
**Inputs:** the kit; `pillars.md`.
**Prompt (COURSE — S9-P37, Stage 9 Lesson 17 — the pattern; S9-P38–S9-P46 are the other nine, cited below):**

```
Write a post about a time I got [result] by doing [thing]. Start with the moment it went wrong, then what I changed, then the result. Keep it under 150 words. Use my voice from voice.md.
```

The ten, all in the JSON: S9-P37 story, S9-P38 mistake, S9-P39 how-to, S9-P40 list, S9-P41 question, S9-P42 behind-the-scenes, S9-P43 hot take, S9-P44 testimonial, S9-P45 announcement, S9-P46 repurpose.
**CTA rule (COURSE — S4-P14, Stage 4 Lesson 11, cited):** connect every call to action to a real booking link, opening in a new tab. A post whose CTA points nowhere, or to an invented link, fails the step — the hub's real CTA lives in the kit.
**Outputs:** one post per format, each under 150 words, in the hub's voice.
**Gate:** every post under 150 words; every CTA a real link from the kit.

### Step 4.9 — Learn from an outlier, rewrite it around this hub

**Skill invoked:** none — the outlier rewrite.
**Inputs:** the kit; a post that did unusually well for the account that wrote it.
**Prompt (COURSE — S9-P11, Stage 9 Lesson 5):**

```
Read my three files: the one with my writing style in it, the one with my content pillars, and the one with my audience's real words in it. Here's a post that did unusually well for the account that wrote it: [paste]. Name its hook, its structure and its format in one line each, and tell me which of the three did the heavy lifting. Then rewrite it around my own build: [3 or 4 sentences about what I made]. Keep the shape, change every word, and put my real proof where theirs was. If it still reads like their post with names swapped, say so and go again.
```

Related: S9-P13–P15 (Mine Viral Content Ideas — find viral posts, find why the audience shares, find content gaps).
**Outputs:** the rewritten post with the hub's real proof in place of theirs.
**Gate:** if it still reads like their post with names swapped, say so and go again — the prompt says so itself.

### Step 4.10 — YouTube script

**Skill invoked:** /yt-script.
**Inputs:** the kit; the video topic, audience, length.
**Prompt (COURSE — S9-P28, Stage 9 Lesson 8):**

```
/yt-script Write a script for a YouTube video about [topic]. The audience is [who]. It should be [length]. Use my voice from voice.md.
```

**Install note:** Skool attachment, no public URL — download from the Skool lesson on the desktop.
**Outputs:** a full YouTube script — intro, retention tools, hooks every 90–120 seconds, 2-minute intro.
**Gate:** hooks every 90–120 seconds; voice matches the kit.

### Step 4.11 — Thumbnails

**Skill invoked:** /generate (via fal.ai).
**Inputs:** the kit; the video topic.
**Prompt (COURSE — S9-P29, Stage 9 Lesson 9):**

```
/generate A cinematic YouTube thumbnail for a video about [topic]. A person looking surprised, holding [object], bright colors, high contrast.
```

Related: S9-P30, S9-P31. The Generate skill makes images and videos inside Claude Code via fal.ai credits (images from $0.003); the thumbnail must follow the hub's locked palette — add the `colorRestriction` from Step 2.8 to the brief before running it.
**Outputs:** thumbnail images in the hub's palette.
**Gate:** the thumbnail uses the locked palette, not the prompt's default "bright colors" — if it comes back off-palette, re-run with the colorRestriction attached.

### Step 4.12 — Short video: cast the hub's person in a scene

**Skill invoked:** scene-cast.
**Inputs:** one real photo of Evan (face lock), the script, a voice note.
**Prompt (COURSE — S9-P32, Stage 9 Lesson 10; identical text at S8-P91, Stage 8 Lesson 37):**

```
cast me in a scene
```

Detail prompts for the same skill, cited: S8-P92 (lock identity to the reference photo), S8-P93 (15-second cinematic scene with timeline), S8-P94 (photorealism detail). Needs fal.ai set up if automated; otherwise the skill walks through a manual Seedance 2.0 setup.
**Outputs:** a finished short video with Evan in it.
**Gate:** the face lock holds across the scene; the scene follows the hub's Style Anchor.

### Step 4.13 — Video script + storyboard

**Skill invoked:** none — the script and board prompts. (Assembly skills enter in Step 4.14.)
**Inputs:** the kit; the video concept; the Style Anchor (Step 2.9).
**Prompts (COURSE — S8-P75 and S8-P70, Stage 8 Lesson 35 and Lesson 34):**

```
Write the 30-second script for [concept]. Give me 3 hook options first, then the full script for the strongest one.
```

```
I'm making a 30-second AI demo about [concept]. Give me a 6-shot storyboard. Each shot: 5 seconds, one-line scene, Higgsfield Shot preset (Dolly In / Crash Zoom / Orbit / Crane / Whip Pan / Bullet Time), one-line VO. Style anchor across all 6: 'shot on Arri Alexa, 35mm, soft natural light, muted teal-orange palette, slight film grain.' End with the full 60-word VO read.
```

Adaptation: replace the example style anchor in S8-P70 with the hub's locked Style Anchor from Step 2.9 — the anchor text is the only substitution; the structure is quoted verbatim. (Alternate script prompt, cited: S8-P1 — script from a build, with hook + context + 2–3 value points + soft CTA.)
**Outputs:** 30-second script (3 hook options, strongest chosen) + 6-shot storyboard, one line per shot.
**Gate:** 6 shots, 5 seconds each, one line each; the Style Anchor is the hub's, not the example's.

### Step 4.14 — Motion + assembly: the full video package

**Skills invoked:** video-editor (six jobs) · remotion skills (code-based motion/captions) · higgsfield skills · Seedance film skills (asset / scene / film).
**Inputs:** the script + storyboard (Step 4.13); the Style Anchor; the JSON image briefs (Step 2.8).
**Prompts (COURSE — S8-P58, S8-P86, S8-P9, Stage 8 Lessons 21, 35, 9):**

```
I'm making a 30-second AI video about [topic]. Write a 6-shot storyboard, then make each shot as a still with Nanobanana Pro. For each shot, tell me the best Higgsfield Shot preset to use. Then, use ElevenLabs to generate a voiceover for it. Finally, assemble it into a video. Save everything in a new folder called /shots.
```

```
Here's my video idea. Build me the full package: the script, the storyboard, the stills, the motion, the voiceover, and the final assembly plan.
```

```
Rewrite this prompt using the 4-part formula: [subject in motion] · [environment + light] · [camera move + lens feel] · [style anchor]. My prompt: [paste prompt]. My style anchor: [paste your locked Visual DNA from lesson 8]. Give me 2 versions: one in Kling 2.5, one in Kling 2.6 Turbo.
```

Related, cited: S8-P31 (full cinematic demo workflow — storyboard, stills, motion, voice, assembly); S8-P43–P45 (Higgsfield shots and the 15-second ad scene template); S8-P46–P57 (the 12-step Higgsfield brand-launch chain — see Supporting).
**Install notes:** video-editor is a Skool zip (drag in, needs ffmpeg, Node, Whisper). Seedance film skills are a Skool zip (asset / scene / film skills, runs on a Higgsfield account). remotion skills and higgsfield skills are GitHub repos. Motion runs through kie.ai MCP (one key) or Higgsfield MCP.
**Outputs:** stills (Nano Banana Pro) → motion (Kling / Higgsfield presets) → voiceover (ElevenLabs, before assembly) → assembled video with captions, in `/shots`.
**Gate:** every shot carries the locked Style Anchor; the voiceover is generated before assembly (not after); captions are burned in.

### Step 4.15 — One video into a week

**Skill invoked:** none — the repurpose prompts. (Alternate skill: repurposing-multiplatform — see Supporting.)
**Inputs:** a finished video transcript.
**Prompt (COURSE — S9-P53, Stage 9 Lesson 20 — the first of five; S9-P54–S9-P57 are the other four, cited below):**

```
Take this video transcript and find the best 60 seconds. Write a script for a short clip from it, with a hook at the start and a call to action at the end. Here's the transcript: [paste].
```

The five, all in the JSON: S9-P53 clip, S9-P54 carousel, S9-P55 thread, S9-P56 newsletter, S9-P57 caption.
**Outputs:** a week's worth from one video — clip, carousel, thread, newsletter, caption.
**Gate:** all five come from the same transcript and the same kit; none invents new claims.

### Step 4.16 — Batch a week in one sitting

**Skill invoked:** content-week.
**Inputs:** the kit; the week's 5 posts.
**Prompts (COURSE — S9-P33, Stage 9 Lesson 11; S9-P35 and S9-P34, Stage 9 Lesson 12):**

```
Take my 5 posts for the week, and write the caption, the hook and the thumbnail text for each one. Read my three files: the one with my writing style in it, the one with my content pillars, and the one with my audience's real words in it. Keep each caption under 100 words, and make the hook the first line. Here are the posts: [paste].
```

```
Make me a folder called content-week with a prompt for every day (Mon-Fri), 2-3 hooks per day, and a draft for every post.
```

```
Take my plan for the week, and make me a folder called content-week with a prompt for every day. Read my three files: the one with my writing style in it, the one with my content pillars, and the one with my audience's real words in it. My plan is: 5 posts in the week, 2 hooks for each, and a draft for every post. Give me a posting sheet for the week with the caption, thumbnail and description already done. If you don't know the answer, ask me.
```

**Install note:** content-week is a Skool attachment (`content-week.zip`), no public URL.
**Outputs:** a `content-week` folder (prompt per day, Mon–Fri, 2–3 hooks per day, a draft per post) + a posting sheet (caption, thumbnail, description done).
**Gate:** every caption under 100 words; the hook is the first line; every day has a draft.

### Step 4.17 — Pre-flight safety check (before anything goes out)

**Skill invoked:** pre-flight-shipping — to be created with skill-creator (see Supporting); until it exists, run the prompts by hand.
**Inputs:** every post and video from Steps 4.3–4.16, with captions and visuals.
**Prompts (COURSE — S8-P35, S8-P38, S8-P84, Stage 8 Lessons 16 and 35):**

```
Audit this caption + the visual description for the 6 safety risks (real-person likeness, brand logos, voice consent, AI-content disclosure, music rights, sensitive-claim disclaimer). Flag each as GREEN / YELLOW / RED and tell me the specific fix for any RED before I post.
```

```
I'm about to post this video. Check it against the 6 safety risks and tell me if it's safe. If not, tell me what to change.
```

```
I'm about to post this video. Check it against the 6 safety rules and tell me if it's safe. If not, tell me what to change.
```

**Outputs:** a GREEN / YELLOW / RED flag per risk per post, with a specific fix for every RED.
**Gate:** no RED un-fixed. A post with an un-fixed RED does not reach Evan, let alone go out. (Related, cited: S8-P36, S8-P37 — script and description audits against the same 6 risks.)

### Step 4.18 — Weekly review: do more of what worked

**Skill invoked:** none — the review prompt.
**Inputs:** the week's posts and how they did.
**Prompt (COURSE — S9-P36, Stage 9 Lesson 14):**

```
Here are the posts I put up this week, and how they did: [paste]. Sort them into 3 columns: what worked, what didn't, and what I should do more of. Tell me the one thing that made the best post work, and the one thing that made the worst post fail. Give me 3 ideas for next week that use the best post's idea, but aren't copies of it.
```

Iterate from real reactions **(COURSE — S4-P16, Stage 4 Lesson 13, cited):** "Look at this page for ten seconds. Then tell me: what does it do, and what would you do next?" — one change at a time.
**Outputs:** the three columns + 3 ideas for next week.
**Gate:** next week's ideas use the best post's idea without copying it.

### Step 4.19 — THE ACCEPTANCE TEST: 50 posts, one command

**Skill invoked:** none — this is the run that proves the sequence works. (Scheduling it is Supporting, not this step.)
**Inputs:** the populated kit; one topic `X`; the hub.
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
**Gate 4 — STAGE 4 COMPLETE, AND THE SEQUENCE COMPLETE:** all 50 drafts exist; every one passes the pre-flight check (Step 4.17), the taste + impeccable + vercel checks (Steps 2.5–2.7, re-run on the batch), and the cohesion check; **nothing is posted**. The run ends at ready-to-approve. Evan's words, Dec 3, 2026 — the test this sequence exists to pass: *"when I say generate 50 posts on x in x hub, it all just goes and comes out right and has cohesion."*

---

## Supporting skills — where they sit

*Every course skill with a job that is not a step in the four stages. One line each. If a skill is not here and not in the steps, it has no job in this pipeline.*

**The harness — memory and skill-use (runs under every stage):** claude-mem (session memory — Steps 1.5 and everywhere; the memory layer); obsidian-skills (notes with links between them, if the hub's working notes live in Obsidian); Stage 3 memory prompts S3-P1–P11 (import memory, build the global CLAUDE.md), S3-P13–P15 (per-project memory — a hub gets its own memory file, pointed at from the global file), S3-P22 (re-save a file Claude didn't read), S3-P23–P25 (the 'Claude Knows Me' card), S3-P29/S3-P31 (capture a fact; prune stale memory — never change anything until Evan says go), S3-P32–P46 (the 15-prompt pack: lean CLAUDE.md, the 95% Confidence Rule, session handoffs, decision log, voice memory from real posts). **Skill-use pattern for every `/name` in this sequence (Stage 5 Lesson 6):** P6 ASK what the skill does first, P7 RUN it with real details, P8 FIX the output in plain words, P9 SAVE the fix into the skill so it stays fixed. **Skill-creator (Stage 5 Lesson 7, P10–P12):** build the skills this sequence needs that the course does not provide — pre-flight-shipping (Step 4.17) and a `hub-refresh` skill that bottles this whole document. Worked examples for the pattern: P13 weekly-numbers, P14 call-to-post, P15 page-check. P16 (fix a skill's description so it triggers at the right time) and P17 (test a skill on real input, get one improvement) apply to every skill installed here.

**The scheduler — runs the sequence, does not run a step:** /loop and /schedule (Stage 7 Lesson 14 — S7-P22, S7-P23); launch-your-agent skill (Stage 7 Lesson 21 — interviews you about one daily job, sets up a Claude Managed Agent on a schedule); n8n + n8n-mcp (Stage 7 Lesson 16, Stage 8 Lesson 17 — the render-batch queue: Airtable video queue polled every 10 minutes, up to 10 rows rendered through kie.ai; S8-P39–P42); the promotion ladder (Stage 7 Lesson 23 — S7-P41 hand-run first, S7-P42 scheduled only after the hand-run passes); the agent recipe (Stage 7 Lesson 7 — S7-P7 Soul, S7-P8 Job, S7-P9 Keys, S7-P10 Stop — plus the full file template S7-P32; bottle this sequence as `.claude/agents/hub-refresh.md` with the same five parts); S7-P55 (map the workflow before building the agent), S7-P58 (the 6-section system prompt), S7-P64 (schedule the agent like a 24/7 employee — never sends without approval); S7-P5/P6 (multi-step handoffs with stop rules), S7-P11–P21 (orchestrator + sub-agents, slash commands, hooks as a safety net, agent teams, the four sub-agent patterns); S7-P24/P25 (n8n chains: Typeform → Claude → Telegram, daily digest).

**The long-form and alternate content pack (npx installs — same jobs as the freeskills set, different route):** content-foundation (brand voice foundation — the alternate to the Stage 9 voice file); social-content-creator (one idea → LinkedIn/X/Instagram/Facebook/Threads); blog-writing + seo-content-writer (long-form blog posts from the kit — use when a post needs to be a blog post, not a social post); repurposing-multiplatform (one piece → many — the alternate to Step 4.15); content-calendar-planning (calendar by pillar, channel, date — the alternate to Step 4.16); video-transcript + transcription-to-content (interview audio → transcript → posts — used in Step 3.1 capture); notion-meeting-intelligence (meeting notes → action items — used in Step 3.1 capture); ai-podcast-creation (no job in this sequence — no podcast step; listed so it is not mistaken for one).

**Video tools and models (inside Step 4.14, not steps of their own):** Higgsfield MCP (Claude calls Higgsfield: image-to-video, camera moves, Soul ID — needs a free Higgsfield account); kie.ai MCP (one key: Veo 3.1, Sora 2 Pro, Flux Context, Kling 2.6 Turbo, Seedance); fal.ai (the credits behind /generate); Seedance film skills (asset / scene / film — Skool zip); mograph-skill (premium motion graphics on Fable 5.1 — Skool attachment, L25); hyperframes (motion graphics from a web page — see "not yet installable"); remotion skills (code-based motion graphics and captions); SelfScale / Blotato (cross-post one video to every channel — naming discrepancy in the lesson: titled SelfScale, text says Blotato; either way it is distribution, and distribution needs Evan's approval per post); S8-P61–P64 (editor/EDL: cut a Loom into a short, transcript → EDL, polish, edit plan); S8-P65–P69 (motion-graphics references and design-system-for-a-promo prompts); S8-P88–P90 (show-it-off image, animate it, 30-second faceless script + assembly); S8-P43–P45 (Higgsfield shots, 15-second ad template); S8-P46–P57 (the 12-step Higgsfield brand-launch chain — the launch-package version of this sequence, for a product launch rather than a hub refresh); S8-P73, S8-P74, S8-P76–P81, S8-P85 (angles, faceless script, pattern interrupts, energy drops, talking-head script, clip polish, Loom → short).

**Research and build MCPs:** GitHub MCP (repo reads — the sequence reads `docs/schemas/` from the repo; in a code session the files are local, so this is a fallback); Figma MCP (design handoff — only if the hub has Figma designs); Google Calendar / Google Drive / Gmail MCPs (scheduling the run, Drive files, email — the sequence's own scheduling, not a step); Supabase MCP (only when building an app that saves data — no job here); Notion MCP (read in Step 1.1, write in Step 3.6 — the only MCP that touches the kit).

**No job in this pipeline:** bio-writer (writes an Instagram bio — bios are not part of a hub refresh); Stage 4 site-build prompts S4-P4–P7, S4-P14–P23 (one-job rule, first site build, publish with Netlify Drop, iterate from reactions, ship it, the $10k rebuild — the hub's *site* rebuild, a different job from refreshing its identity; S4-P24–P33, the 10 proven website prompts, belong there too); Stage 3 money prompts S3-P26–P28 and Stage 5 money prompts P27–P29 (finding paid work — not this sequence); Stage 7 mission prompts S7-P48–P54, S7-P65 (giveaways, missions, goals — not this sequence); Stage 7 S7-P1–P4 (delegation phrasing examples — the pattern behind every handoff here, not a step).

## Not yet installable — do not invoke these until the reason is cleared

| Skill | Reason |
|---|---|
| short-form skill | No install source recorded anywhere in the sweep. The cut-a-long-video job in Step 4.14 is covered by video-editor's cut job until a source is found. |
| VidIQ MCP | No install source recorded. Channel audits and title/thumbnail comparisons wait. |
| hyperframes | Unverified whether the repo is a skill folder, a frame library, or both (Stage 5 vs Stage 8 disagree). Inspect the repo root before installing. |
| excalidraw-diagram | Spelling conflict in the extractions (`excalidraw-diagram` vs `-skill`). Do not install until the folder name is confirmed. |
| find-skills | Unclear whether it is a folder inside `vercel-labs/skills`, a separate skill, or a loose description of the repo's purpose. |
| ladder-carousel / yt-script / content-week | Installable — but **only from Skool attachments**, not from the freeskills clone (manifest note F2). Download on the desktop; do not expect them from `git clone`. Used in Steps 4.5, 4.10, 4.16 with that note. |
| Seedance film skills (two zips) | Skool attachments; the two zip names may be one package — Evan to confirm which file(s) he has. |
| Bio Writer, Video Editor Starter Kit, mograph-skill, HeyGen "yap - CCCC", $10k Masterclass Resources zip | Skool attachments, no public URL — download on the desktop. |
| pre-flight-shipping | Proposed skill, not a download — build it with skill-creator (Stage 5 P10–P12) before Step 4.17 needs it; until then run the Step 4.17 prompts by hand. |
| 55-skills pack (Lesson 18) | Links dead (GitHub 404, freeskills.com is a placeholder). The 63 chapter titles are rows in the skills table, each flagged. |

## Genuine gaps — where the course provides no skill or prompt

1. **No course prompt measures computed styles or reads a Notion record.** Steps 1.1–1.3 are AUTHORED. The course teaches measurement (playwright-mcp exists as a tool) but never writes the prompt for it.
2. **No course prompt invokes a design skill by `/name`.** Steps 2.4–2.7 are AUTHORED invocations. The course gives the skills and the vet prompt, not the call.
3. **No course prompt writes kit values into Notion.** Step 3.6 is AUTHORED. The course's Notion content is reading and meeting notes, not schema writes.
4. **No course prompt generates 50 posts in one command.** Step 4.19 is AUTHORED. The course batches a week (5 posts), never 50.
5. **No course prompt covers the schema fields beyond palette, typography, image direction, avoid, and register.** Step 3.4's field-by-field mapping (spacing, components, format_recipes, logo, motion, text_overlay, risk, the 13-field type scale) is AUTHORED — the course never addresses those fields.
6. **No course prompt covers `design.typography.scale`, `spacing`, or `components` from a live site.** The measurement step (1.2) captures them; the mapping step (3.4) places them. Both AUTHORED.
7. **Short-form and VidIQ have no install source; hyperframes, excalidraw-diagram, and find-skills are unverified** — see the table above. Until cleared, the jobs they would do are covered by video-editor, manual checks, and the freeskills set.

## Run checklist (photocopy this)

- [ ] Prerequisite 0: install report in hand; every `/name` below confirmed installed.
- [ ] Stage 1 gate: baseline + drift on file; nothing changed.
- [ ] Stage 2 gate: taste + impeccable + vercel pass; matches live where live is master.
- [ ] Stage 3 gate: Evan approved every row; every value verified by read-back; proof paragraph reads true.
- [ ] Stage 4 gate: 50 drafts exist; pre-flight + taste + impeccable + vercel pass; cohesion check passes; **nothing posted**.
- [ ] File the run: `hub-refresh/<HUB_SLUG>/` holds baseline-kit.md, live-styles.md, drift.md, design-references.md, style-anchor.md, image-briefs.json, soul-draft.md, voice-draft.md, audience-draft.md, audience-language.md, design-draft.md, approved-values.md, pillars.md, and the 50 drafts.
