# Identity Prompting Process — all four schemas, one hub at a time

**Date:** 2026-12-04 · **Status:** ready to run, one hub at a time
**Built from:** the Claude Code Club sweep — skills table (297 rows), prompts JSON (329 verbatim course prompts), downloadables table (54 rows), six module extractions, install manifest. Backbone: Steps 3.1–3.6 (Stage 3) and Steps 1.1–1.5 (Stage 1) of the hub-refresh prompt sequence (`docs/skool-sweep/hub-refresh-prompt-sequence-2026-12-04.md`).
**Sources on file:** `docs/skool-sweep/skills-table-2026-12-03.md`, `docs/skool-sweep/prompts-2026-12-03.json`, `docs/skool-sweep/downloadables-table-2026-12-03.md`, `docs/skool-sweep/skills-install-manifest-2026-12-03.md`, `docs/schemas/{soul,design,voice,audience}.md`, `docs/schema-build/hub-home-records-2026-12-03.json`.

## What this process does

A way of using prompts and skills to **completely fill the schema of all four identity pillars for one hub** — soul, design, voice, audience — 26 fields total. It updates the hub's kit (the one Research record per hub in Notion), it does not start from zero: the Dec 3 build already wrote a kit for all 12 hubs (177 properties total). This process corrects, completes, and re-proves those values, one hub at a time.

- **Soul + voice are interview-heavy** (Evan's words). **Audience + design are research-heavy.**
- The four schemas are the hub's identity. Everything downstream reads them.
- It ends at **ready-to-approve for the kit, then the 50-post acceptance test**. Nothing posts, publishes, or sends without Evan's approval. Nothing is written to Notion until he says yes at the reconciliation gate.

## How to use this document — read this first

**This is a template.** Every step names the hub in exactly one place: the **Hub variables** block below. To run it on another hub, change that block and nothing else. The worked example is **AI Implementation** — the flagship, the most complete kit, the hub whose design drift is already documented.

**Where it runs:** Claude Code on your desktop, or a code session (claude.ai/code) against the dash repo. Repo skills in `.claude/skills/` load in both. It does **not** run in chat, and it does **not** run in the worker — the worker cannot read a skill.

**Two kinds of prompt in here.** Prompts marked **COURSE** are quoted verbatim from the course prompts JSON — the prompt ID is given, the text is copied exactly, never paraphrased. Prompts marked **AUTHORED** are written for this process in the same style, because the course provides no prompt for that step — each one is labelled as authored, never passed off as course-provided.

**Four rules that govern the whole run:**
1. **The live site is the master for design.** What is published live is the most recently adopted version. Where the kit and the live site disagree, the live site wins and the kit is corrected to match — the losing value is preserved as a noted alternative, never deleted.
2. **The reconciliation rule (Contract).** A discovery may change a stored value or extend the schema — but **no change until it is discussed in chat, you say yes, and the agreed change is recorded in the Contract**. This process enforces it at the reconciliation gate (Step 5). There is no auto-write anywhere in it.
3. **Blank stays blank.** If a schema field has no source anywhere, it stays blank. Never invent a value to fill a gap — flag it and ask Evan.
4. **Silence is never approval.** A draft never becomes a post, a value never becomes stored, without his explicit yes on that row.

## Hub variables — change only this block to run another hub

| Variable | Worked example (AI Implementation) | Notes |
|---|---|---|
| `HUB_NAME` | AI Implementation | |
| `HUB_SLUG` | ai-implementation | |
| `LIVE_SITE` | https://aisystemimplementation.com | The master for design values |
| `CAMPAIGN_ID` | `3b51f7d3-a4bb-811e-8086-fa1f5f7d3597` | The hub's campaign page in the Campaigns DB |
| `RESEARCH_DB_ID` | `557e6b7b8c434a578d45ecb0a8329f63` | Research DB — the kit lives on one record here |
| `RESEARCH_RECORD` | Fetch first (Step 0) | Expected Name: "Sm business software tools". See the collision note in Step 0 — confirm by fetch, do not trust a pasted ID |
| `SCHEMA_DIR` | `docs/schemas/` | soul.md, design.md, voice.md, audience.md |
| `KIT_FILLED` | 13 filled (Dec 3 build) | 69 properties on the Research record after the Dec 3 build; 12/12 hubs have one kit record each, 177 properties total |

### The other 11 hubs — starting values (verify by fetch in Step 0)

Campaign IDs from `HUB_SITES` in the worker (10 of 12 hubs; Construction PM and Medicare are not listed there). Research-record page IDs from `docs/schema-build/hub-home-records-2026-12-03.json` (the kit's home record per hub — the Care Gap home/dup swap found Dec 3 was corrected in that file). Kit-filled counts from the Dec 3 build.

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
skills table's Install/source cell for each. Vet each repo first (the design process's vet prompt).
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

The Dec 3 build wrote one kit per hub into one Research record each (12/12, 177 properties, every one verified by direct read-back). This process **updates** those kits. Two things to know before starting:

- **Live wins for the 4 drifted hubs** (AI Implementation, Mountainwize, Care Gap, Multifamily): the Dec 3 build matched the kit to the live site as a best effort; the losers are preserved in Noted Alternatives. This process re-checks that match with measured live styles (design process, Step 0) instead of assuming it.
- **Known blanks (no source anywhere in the Dec 3 build):** Voice POV, word-rules use/avoid, and Sentence Patterns stay blank in all 12 kits unless Evan supplies them. The prompts below exist for those fields — the gap is source material (his words), not prompt coverage. If the samples do not reveal them, leave them blank and flag them. Do not invent a POV or a word list.

## Step 0 — Fetch the hub's kit record (baseline first, no fixes yet)

**Skill invoked:** Notion MCP (read only).
**Inputs:** `RESEARCH_DB_ID`; `CAMPAIGN_ID`.
**Prompt (AUTHORED — not course-provided):**

```
Fetch the hub's Research record from the Research DB. Query by Campaign =
the hub's campaign page (CAMPAIGN_ID). Return: the record's Name, its page URL,
and every filled property — all kit properties plus anything else filled.
Do not write anything. If more than one record links to this campaign, stop
and show me both before going further.
```

**Outputs:** the kit values on file at `~/workspace/your_files/identity/<HUB_SLUG>/baseline-kit.md`. The record's page URL as returned by the fetch becomes `RESEARCH_RECORD` for the rest of the run.
**Collision note (AI Implementation):** the Dec 3 files disagree about this record's URL — one file's record URL collides with a campaign page ID. That is exactly why this step fetches first instead of trusting a pasted ID. The fetch result decides; the pasted value does not.
**Gate:** one record, Name confirmed, kit values on file.

### Step 0b — Measure the live site and list the drift (design inputs)

The design step (Step 4) needs measured live styles and a drift list. Run these AUTHORED prompts now (full text in the design-system process doc, Step 0); the outputs feed Step 4.

- **Measure (playwright-mcp, with context7 for current usage):** open the live site, report only computed styles the browser actually renders — colors, font families and sizes, spacing, hero layout — to `identity/<HUB_SLUG>/live-styles.md`. Do not read the page source and guess.
- **Drift list (superpowers — plan the comparison, check its own work):** compare kit vs measured live styles vs the four schema files' field lists; one line per drift, naming the winner under live-wins and the loser value to preserve as a noted alternative. List only — do not change any value.
- **Save the baseline to memory (claude-mem):** run the course prompt **S3-P12** once per baseline fact, then the save check **S3-P30**.

**Prompts (COURSE — S3-P12, Stage 3 Lesson 5; S3-P30, Stage 3 Lesson 17):**

```
when I give you a fact about me, my business, my audience, or how I like things done, add it to my memory and show me the line you added.
```

```
Remember this for next time: [paste a real fact: something you're building, a decision you made, or how you like something done]. Save it to my memory and show me the line you added.
```

**Gate 0b:** baseline written down, drift listed, nothing changed yet. If any step could not fetch its input, stop here — do not proceed on a guessed baseline.

## Step 1 — Soul: interview Evan

**Fields filled:** `soul.purpose`, `soul.stands_for`.
**Skill invoked:** none — the Stage 3 interview. (Interview capture: video-transcript + transcription-to-content can transcribe the interview audio — see inputs.)
**Inputs:** Evan, live. Optional: interview audio → transcript via video-transcript (`npx skills add vercel-labs/skills@video-transcript -g -y`) and transcription-to-content (`npx skills add guia-matthieu/clawfu-skills@transcription-to-content -g -y`); meeting notes via notion-meeting-intelligence (`npx skills add openai/skills@notion-meeting-intelligence -g -y`). Interview material has one home, in order: interview → pillar → asset.
**Prompt (COURSE — S3-P16, Stage 3 Lesson 7):**

```
Interview me to build my SOUL.md. Ask me one question at a time, then after each answer, ask the next. Here are the 7 questions: 1. What do you believe that most people in your world get wrong? 2. What's a story from your life that shaped how you think? 3. What's a hill you'll die on — something you'd never change your mind about? 4. What's something you used to believe but don't anymore? 5. What's a value you try to live by, even when it's hard? 6. What's a story you love telling about yourself? 7. If you could only be known for one thing, what would it be? After each answer, show me the line you'll save to SOUL.md. When we're done, save it all to ~/.claude/SOUL.md.
```

**Adaptation — read this, do not skip it:** the course prompt saves to `~/.claude/SOUL.md` (the global file). For this process the answers fill the **hub's** soul schema fields instead: `purpose` (why this hub exists — interview questions 1 and 7) and `stands_for` (what this hub stands for — questions 3 and 5). Save the draft values to `identity/<HUB_SLUG>/soul-draft.md`, not to the global file. Only Evan's words go in; nothing is paraphrased into a cleaner version.
**Downloadables:** none that carry this prompt — the Memory Prompt Pack PDF (Lesson 16) holds the 15-prompt pack (S3-P32–P46), not the Lesson 7 interview. The CLAUDE.md starter template and example-CLAUDE.md are the memory files the interview fills, not the interview itself.
**Outputs:** `soul-draft.md` — draft `purpose` + `stands_for`, each line traceable to an interview answer.
**Gate:** every draft line traces to something Evan actually said. A line with no interview source does not exist yet.

## Step 2 — Voice: build it from Evan's own words

**Fields filled:** `voice.tone`, `voice.word_rules.use` + `voice.word_rules.never`, `voice.sentence_patterns`, `voice.structure`, `voice.writing_guide` (tone / pov / use / avoid — see the POV gap below).
**Skill invoked:** none for the build itself — the Stage 9 setup-file build. Supporting skills: **brand-voice** (foundation skill; defines voice, tone, audience and style — use it to check the draft stays on-brand) and **copywriter** (135 installs in the guide's Quick Reference table; use it to check the word lists read like copy, not like a word cloud). **content-creator** (428 installs) is the second check on the same draft.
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

Then deepen it from a larger batch of his own posts **(COURSE — S3-P43, Stage 3 Lesson 16, prompt-pack item 12):**

```
I'm pasting in a batch of content I've personally written: [PASTE 15-30 OF YOUR REAL POSTS, EMAILS, OR CAPTIONS]. Study them and create a voice.md file written as direct INSTRUCTIONS for emulating my style — vocabulary, sentence length, punctuation habits, rhetorical patterns, what I never do. Include good and bad examples. Then add a rule to CLAUDE.md: 'When writing anything in my voice, read voice.md first.'
```

**Adaptation:** as in Step 1, the course prompts save to global/project voice files. For this process the results fill the **hub's** voice schema fields: `tone` (S3-P18 point 1), `structure` (point 2), `word_rules.use` + `word_rules.never` (points 3–4, S9-P5's 8–12 own phrases + 10+ never-phrases), `sentence_patterns` (S9-P5's rhythm + open/close), `writing_guide.tone` / `.use` / `.avoid` (S9-P5's feeling adjectives + off-limits list). Draft to `identity/<HUB_SLUG>/voice-draft.md`. The S9-P8 test post is the proof the voice file works — run it and keep the output with the draft.
**Downloadables:** **Your Voice File Example** (Google Doc — a filled-in voice file showing the 9 things, with the build prompt and a test) — the worked reference for this step. **Download Prompt Pack (Lesson 17, Stage 9)** — the 10 social media prompts as a pack (Skool attachment).
**Blank stays blank — the known gaps:** Voice POV, word-rules use/avoid, and Sentence Patterns have **no source anywhere** in the Dec 3 build and stay blank in all 12 kits unless Evan supplies them. If the samples do not reveal them, leave them blank and flag them. Do not invent a POV or a word list. **`writing_guide.pov` has no course prompt at all** — no prompt in the 329 asks for a point of view; it is filled only if Evan states one in the interview (Step 1) or in the samples. That is a gap, not a guess.
**Outputs:** `voice-draft.md` — draft values for all five voice fields, with blanks marked blank, plus the 150-word test post.
**Gate:** every filled value traces to a quoted phrase in the samples; every blank is marked blank with its missing source named.

## Step 3 — Audience: build it from their own words

**Fields filled:** `audience.person`, `audience.wants`, `audience.pains`, `audience.day`, `audience.tried`, `audience.yes_trigger`, `audience.never_say`.
**Skill invoked:** none — the Stage 9 audience build + Stage 4 buyer-language research. Research runs through **firecrawl** (reads whole sites, pulls clean text) and **context7** (current docs for the tools used).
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

**Field mapping (hub's audience schema):** `person` ← S3-P19 points 1–2; `pains` ← S9-P1 pain groups + S4-P3's 5 frustrations; `wants` ← S4-P3's 5 wishes + S3-P19 point 4; `tried` ← S9-P4 "I tried" searches + S9-P1's fix words; `never_say` ← S3-P19 point 5. **`day` and `yes_trigger` have no course prompt** — fill them only from the interview with this authored add-on (AUTHORED — not course-provided):

```
From the interview and the audience's own words: describe one typical day
for this person, hour by hour, using only facts on record. Then name the one
thing that makes them say yes — quote their words for it if they exist.
If there is no source for either, leave it blank and say so.
```

**Downloadables:** **Your Audience Language File** (Google Doc — a template worksheet: who the audience is, the problem, the post and the comment, and the exact phrases to keep). **seo-content-writer** (skill — keyword research, search intent) is the check that the pains and wants match what people actually search for.
**Outputs:** `identity/<HUB_SLUG>/audience-draft.md` — draft values for all seven audience fields, plus `audience-language.md` (their exact phrases, grouped by pain).
**Gate:** every pain and want is a quoted phrase from a real post or comment; `day` and `yes_trigger` are either sourced or blank — never invented.

## Step 4 — Design: one fourth of identity

**Fields filled:** all 12 design schema fields — `design.palette`, `design.typography`, `design.spacing`, `design.components`, `design.image_direction`, `design.format_recipes`, `design.avoid`, `design.register`, `design.logo`, `design.motion`, `design.text_overlay`, `design.risk`.
**Source:** the **design-system prompting process** (`docs/design-system-prompting-process-2026-12-04.md`) — run it first, and this step is its mapping step. If it has not run yet for this hub, map from what exists: the measured live styles (Step 0b), the drift list, and the current kit values. Do not run the design prompts twice — one process owns design, this step receives its outputs.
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
video philosophy below. Any field with no source stays blank. Show the
full field table when done.
```

Video philosophy input **(COURSE — S8-P82, Stage 8 Lesson 35):**

```
Write my video design philosophy in one page: the look, the pace, the captions, the sound, and what I never do. Save it as my video style file.
```

Its look/pace/captions/sound feed `design.motion` and `design.text_overlay`; its "what I never do" feeds `design.avoid`.
**Palette typing note:** the schema file declares all 19 palette tokens `"value_type": "hex"`, but that is wrong for four of them — the Dec 3 audit found the worker's DS_SCHEMA defines `contrast` (e.g. WCAG AA 4.5:1 body, 3:1 large text), `ratio` (e.g. 60 bg / 30 primary family / 10 accent), `dark_sections` (which sections), and `gradients` (none, or exactly where) as **written rules**. Write them as rules. (A schema fix is on the list; this step works around it, it does not fix the schema file.)
**Property-name note for Step 6:** the schema keys do not match the Notion property names exactly — `image_direction` = Notion "Photography Direction", `typography` = "Fonts", `avoid` = "Visual Avoid". The key→property mapping lives in `docs/schema-build/assemble-migration.py`. Use it when writing.
**Outputs:** `identity/<HUB_SLUG>/design-draft.md` — the full 12-field table, with blanks marked blank.
**Gate:** every filled field traces to a design-process or Step 0b source; the four written-rule palette tokens are rules, not hex.
**Gaps inside this step (carried from the design process):** `design.logo` and `design.risk` have **no course prompt, skill, or downloadable** — logo comes only from the live site / existing kit values, risk only from the impeccable critique loop naming it. `design.spacing`, `design.components`, `design.format_recipes`, `design.register`, and `design.text_overlay` are **partial** — the course prompts contribute to them but never address them field-by-field; the mapping above is AUTHORED. See the coverage table below.

## Step 5 — THE RECONCILIATION GATE (Evan's yes, then record it)

**Skill invoked:** none — a human gate. The prompts below frame it; Evan is the gate.
**Inputs:** `soul-draft.md`, `voice-draft.md`, `audience-draft.md`, `design-draft.md`, the drift list from Step 0b.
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
**Outputs:** `identity/<HUB_SLUG>/approved-values.md` — the approved rows only.
**Gate:** the approved list exists and Evan said yes to every row on it. **No step after this one runs without it.**

## Step 6 — Write the approved values into the kit, verify by read-back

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

Then run the proof **(COURSE — S3-P21, Stage 3 Lesson 12, adapted to the kit):**

```
Using my CLAUDE.md, SOUL.md, DESIGN.md, VOICE.md, and AUDIENCE.md, answer this: Who am I, what do I do, who do I help, and how do I sound? Give me a short paragraph in my voice, using my design style.
```

Adapted: run it against the hub's four populated schemas, not the global files — "Using this hub's soul, design, voice, and audience, answer: who does this hub serve, what does it stand for, and how does it sound? Give me a short paragraph in the hub's voice, using the hub's design style." If the paragraph sounds wrong, the kit is wrong — stop and fix the kit, do not proceed to the acceptance test.
**Outputs:** the kit values live on the Research record, verified by direct read-back; the proof paragraph on file.
**Gate — IDENTITY COMPLETE:** Evan approved the values; every value verified by direct read-back; the proof paragraph reads true. The hub now has a populated identity. The acceptance test reads only this kit.

## Per-field coverage — all 26 fields

Coverage means: **Full** = a course prompt directly fills the field. **Partial** = a course prompt/skill contributes but never addresses the field field-by-field. **Authored-only** = only an AUTHORED prompt in this doc covers it. **Gap** = no prompt, skill, or downloadable at all — filled only from existing sources (live site / kit) or left blank.

| # | Field | Prompts (IDs) | Skills | Downloadables | Coverage |
|---|---|---|---|---|---|
| 1 | soul.purpose | S3-P16 | — (interview) | — | Full |
| 2 | soul.stands_for | S3-P16 | — (interview) | — | Full |
| 3 | voice.tone | S3-P18, S9-P5, S3-P43 | brand-voice, copywriter | Your Voice File Example | Full |
| 4 | voice.word_rules | S3-P18, S9-P5 | brand-voice, copywriter | Your Voice File Example | Full* |
| 5 | voice.sentence_patterns | S9-P5, S3-P43 | copywriter, content-creator | Your Voice File Example | Full* |
| 6 | voice.structure | S3-P18, S9-P5 | copywriter, blog-writing, seo-content-writer | Your Voice File Example | Full |
| 7 | voice.writing_guide | S3-P18, S9-P5 | brand-voice | Your Voice File Example | Partial† |
| 8 | audience.person | S3-P19, S4-P3 | firecrawl | Your Audience Language File | Full |
| 9 | audience.wants | S3-P19, S4-P3 | seo-content-writer | Your Audience Language File | Full |
| 10 | audience.pains | S9-P1, S9-P2, S4-P3 | firecrawl | Your Audience Language File | Full |
| 11 | audience.day | AUTHORED add-on (Step 3) | — | — | Authored-only |
| 12 | audience.tried | S9-P1, S9-P4 | firecrawl | Your Audience Language File | Full |
| 13 | audience.yes_trigger | AUTHORED add-on (Step 3) | — | — | Authored-only |
| 14 | audience.never_say | S3-P19 | — | Your Audience Language File | Full |
| 15 | design.palette | S4-P35, S4-P36, S4-P10/11/12, S4-P13, S8-P47, S8-P67 | ui-ux-pro-max, taste-skill, impeccable, vercel agent-skills | Claude Design Starter Kit (PDF), JSON Prompting APP | Full |
| 16 | design.typography | S4-P35, S8-P47, S8-P67 | ui-ux-pro-max | Claude Design Starter Kit (PDF), $10k Masterclass Resources | Full |
| 17 | design.spacing | S4-P35, S3-P17 | ui-ux-pro-max | Claude Design Starter Kit (PDF) | Partial |
| 18 | design.components | S4-P35, S8-P67 | ui-ux-pro-max, vercel agent-skills | Claude Design Starter Kit (PDF) | Partial |
| 19 | design.image_direction | S4-P10/11/12, S4-P13, S8-P6/7/8, S8-P49, S8-P52 | higgsfield skills, Generate skill | JSON Prompting APP, Higgsfield Brand Launch Super Prompt, launch-package-prompt-chain | Full |
| 20 | design.format_recipes | S8-P67, S9-P24, S8-P49 | carousel-writer, Generate skill | Carousel Writer skill, Fable 5 Website Prompts | Partial |
| 21 | design.avoid | S8-P82, S8-P67 | taste-skill, impeccable | Premium Motion Graphic Videos — 5 Prompts (PDF) | Full |
| 22 | design.register | S4-P36, S8-P6 | ui-ux-pro-max | Claude Design Starter Kit (PDF) | Partial |
| 23 | design.logo | — | — | — | **Gap** |
| 24 | design.motion | S8-P82, S8-P67, S8-P69 | mograph-skill, video-editor | Premium Motion Graphic Videos — 5 Prompts (PDF), Video-Editor-Starter-Guide (PDF) | Full |
| 25 | design.text_overlay | S8-P82, S8-P67, S8-P69 | mograph-skill, video-editor | Premium Motion Graphic Videos — 5 Prompts (PDF) | Partial |
| 26 | design.risk | — | — | — | **Gap** |

\* **word_rules and sentence_patterns:** the prompts exist, but the Dec 3 build found **no source material anywhere** for them. Covered by prompt, blank by source — fill only from Evan's samples or interview; if the samples do not reveal them, they stay blank.
† **writing_guide.pov has no course prompt.** tone/use/avoid are covered by S9-P5 and S3-P18; pov is filled only if Evan states one (Step 1 interview) — otherwise blank.

**Counts: 24 of 26 fields have at least one prompt, skill, or downloadable. 16 Full, 6 Partial, 2 Authored-only, 2 Gap (design.logo, design.risk).** Fields with no **course** prompt at all: audience.day, audience.yes_trigger (Authored-only), design.logo, design.risk (Gap) — 4 of 26.

## The acceptance test — 50 posts, one command

**Skill invoked:** none — this is the run that proves the identity works. (Downstream post formats live in the hub-refresh sequence, Stage 4; this process ends at the test.)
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
**Gate — IDENTITY PROVEN:** all 50 drafts exist; every one passes the pre-flight safety check, the taste + impeccable + vercel checks (design process, re-run on the batch), and the cohesion check; **nothing is posted**. Evan's words, Dec 3, 2026 — the test this process exists to pass: *"when I say generate 50 posts on x in x hub, it all just goes and comes out right and has cohesion."*

## Run checklist (photocopy this)

- [ ] Gate 0: install report in hand; every `/name` below confirmed installed or flagged pending
- [ ] Step 0: one kit record fetched, Name confirmed, baseline on file
- [ ] Step 0b: live styles measured (computed only), drift listed, baseline in memory
- [ ] Step 1: soul draft — every line traces to an interview answer
- [ ] Step 2: voice draft — every value traces to a quoted phrase; blanks marked blank; 150-word test post kept
- [ ] Step 3: audience draft — every pain/want is a quoted phrase; day / yes_trigger sourced or blank
- [ ] Step 4: design draft — 12-field table, blanks marked blank; palette rule-tokens are rules
- [ ] Step 5: approved-values.md exists — Evan said yes to every row on it
- [ ] Step 6: kit written, read-back matches, proof paragraph reads true
- [ ] Acceptance test: 50 drafts, numbered, sequenced, cohesion-checked, nothing posted

## Gaps this process cannot close (do not work around them silently)

1. **design.logo, design.risk** — no course prompt, skill, or downloadable in the 329 prompts / 297 skills / 54 downloadables. Logo comes only from the live site and existing kit values; risk only from the impeccable critique loop naming it. If Evan wants them covered by a prompt, that prompt is AUTHORED, not course.
2. **audience.day, audience.yes_trigger** — no course prompt. Covered here by an AUTHORED add-on only.
3. **writing_guide.pov** — no course prompt asks for a point of view. Filled only if Evan states one.
4. **Voice POV / word-rules / sentence-patterns source material** — the prompts exist, but the Dec 3 build found no source anywhere. The process flags the blanks; it cannot invent the source.
5. **No course prompt measures computed styles, reads a Notion record, invokes a design skill by `/name`, or writes kit values into Notion.** Steps 0, 0b, 4 (mapping), 5 (gate prompt), and 6 are AUTHORED for that reason.
6. **Not yet installable — do not invoke until cleared:** short-form skill (no install source recorded); VidIQ MCP (no install source recorded); hyperframes (unverified whether it is a skill folder, a frame library, or both); excalidraw-diagram (spelling conflict in the extractions); find-skills (unclear what it is). Ladder-carousel / yt-script / content-week install only from Skool attachments, not from the freeskills clone. Bio Writer, Video Editor Starter Kit, mograph-skill, HeyGen "yap - CCCC", and the $10k Masterclass Resources zip are Skool attachments with no public URL — download on the desktop.
7. **frontend-design has no row in the 297-row skills table** — it is installed in the repo (`.claude/skills/frontend-design/`, invocable now) and arrived via anthropics/skills, but the sweep table never lists it as its own skill. It is cited nowhere in this doc as a table skill; use `/ui-ux-pro-max` for the picker job.

8. **Skills that do not install as written (Dec 4 review):** Generate skill — missing, no verified source (the freeskills repo does not contain it). blog-writing — missing, its only recorded source is a repo that does not contain it. brand-voice, copywriter, content-creator — missing, generic names with many listings from different authors and no exact owner/repo in the table (the course page's bare-name install command leaves the pick to the registry). higgsfield skills — parked, needs a paid Higgsfield account and Higgsfield is already connected as a claude.ai connector. Consequence: voice.tone, voice.word_rules, voice.sentence_patterns and voice.structure lose their invocable skills — the verbatim prompts still carry those fields; the skill-invocation step for them has nothing to invoke until a verified source is named.

## Members-area UI — what a builder needs (the UI is built from this doc alone)

This process doc is the **SPEC for a members-area UI**, not the end deliverable on its own. The UI is a console to run the prompts and skills from, built into the members area of the AI Implementation website (https://aisystemimplementation.com — members page at `web/hub/ai-implementation/members/index.html` in the dash repo; Google sign-in via the worker `member` action; the page already exists). The UI build itself is a separate later job (a repo change, built from this doc). This section specifies what the builder needs — nothing in it is built yet.

### What the UI presents, per hub

- **Hub picker** — the 12 hubs (same list as the hub-variables table above). Picking a hub loads that hub's kit values and run state; nothing else on the page changes.
- **Per schema field (all 26), one row each:**
  - the field name and its current kit value (live from Notion via the worker — see Data below);
  - the **prompt text** for that field, with a **copy button** (the COURSE prompt verbatim with its ID, or the AUTHORED prompt labelled as such);
  - the **skill to invoke** (`/name`, e.g. `/ui-ux-pro-max`, `/bio-writer`) where a step uses one — shown as the invocation to run in Claude Code, not as a button that runs it;
  - the **downloadable** for that field, linked (where a public URL exists; Skool attachments link to the Skool lesson page, since they have no public URL);
  - **run-state tracking per field:** not started → draft → approved. The state is stored per member and survives between visits.
  - a **paste-back box** where the run's output goes as a draft. Pasting sets the field to "draft". Nothing is written anywhere from the paste-back alone.
- **The reconciliation gate, in the UI:** a field moves from "draft" to "approved" only when Evan approves that row — one row at a time, yes / no / change. A row with no yes is never written. A row that extends the schema also needs the change recorded in the Contract before it is written. Only approved rows go to Notion, and only through the worker's governed write path (Step 6, one property at a time, verified by read-back).
- **The acceptance test, in the UI:** the 50-post test prompt with its topic slot, the 50 drafts listed numbered and sequenced, and the cohesion check result per draft. Same rule: drafts only, nothing posts from the UI.

### Data the UI needs

1. **The process content itself — this doc.** The prompts (verbatim, with IDs), the skill names, the downloadable links, the coverage table, the gates. The UI reads the doc; it does not duplicate the text anywhere else.
2. **The hub's kit values — live from Notion via the worker.** Current value per field, plus the Dec 3 baseline for comparison (so a changed value shows what it replaces). The worker is the read path; the UI never talks to Notion directly.
3. **Run state — stored per member.** Per hub, per field: state (not started / draft / approved), the pasted draft text, the approval record (who approved, when). Per hub: the approved-values list and the proof paragraph.

### The honest boundary — read this before building

**Skills execute in Claude Code (desktop or claude.ai/code). A web page cannot execute a Claude Code skill.** The UI is the console that holds the prompts, the run state, and the drafts until Evan approves them; execution happens in Claude Code and the result is pasted back into the paste-back box. **Do not build a button that claims to run the skill in the browser** — no such button can work, and a fake one would silently do nothing while looking done. Copy button: yes. Run button: no. The skill name is displayed as the exact `/name` invocation to paste into Claude Code.

### Variable sheet — next to the prompt, copy fills the placeholders

**Variable sheet next to the prompt.** Every prompt template in this doc carries placeholders (hub name, live site, campaign, audience, voice values, and so on — the same variables as the hub-variables block). Next to each prompt in the UI sits a variable sheet for that hub: one row per variable, value filled from the hub's kit (the Notion Research record, read live via the worker) plus the hub facts (campaign ID, live site, slug). When Evan hits copy, the UI fills the placeholders from the sheet — what lands in his clipboard is the finished prompt, ready to paste into Claude Code, no manual find-replace.

**Two rules for the sheet:**
- The sheet is the single place a variable's value is edited. Editing a value in the sheet changes what the next copy fills in.
- If the edited value is a kit value (soul/design/voice/audience), the edit is staged as a DRAFT only — it does not write to Notion until Evan approves that row at the reconciliation gate (the standing rule: no write until he says yes, schema extensions recorded in the Contract first). Hub facts (campaign ID, live site, slug) are not kit values and do not need the gate.

**Placeholders this doc's prompts use, and where each value comes from:**

| Placeholder (as written in the prompt) | Variable | Source |
|---|---|---|
| CAMPAIGN_ID (Step 0 fetch) | CAMPAIGN_ID | Hub fact |
| `[who]` (S9-P1, S9-P2) | audience.person | Kit (audience) |
| `[their problem]` (S9-P1, S9-P2, S9-P3, S9-P4) | audience.pains | Kit (audience) |
| `[subreddit]` (S9-P3, S9-P4) | Subreddit to search | Run input (typed per run, not stored) |
| `[who you serve, what they do, what they care about, how they talk]` (S3-P19) | audience.person | Kit (audience) |
| `[say what you do]` (S4-P3) | soul.purpose | Kit (soul) |
| `[place — city or country]` (S4-P3) | Place to research | Run input (typed per run, not stored) |
| `[your service]` (S4-P3) | soul.purpose | Kit (soul) |
| `[paste 3 pieces]` (S9-P5), `[PASTE 15-30 OF YOUR REAL POSTS, EMAILS, OR CAPTIONS]` (S3-P43), examples in S3-P18 | Evan's own writing samples | Pasted per run, not stored as variables |
| `[X]` topic (acceptance test) | Topic | Run input (typed per run, not stored) |
| S3-P16, S8-P82, S3-P21, Step 5–6 prompts | — | No placeholders (fixed text) |

### Build notes for the later UI job

- One page per hub, or one page with the hub picker — either is fine; the picker is the requirement, the layout is not.
- The UI must not write to Notion directly. The only write path is Step 6 through the worker (approved rows only, one property at a time, verified by read-back) — one door into Notion, with a read-back check.
- The UI must show the gate state honestly: a field with no approved row shows "not approved", never a green tick.
- Keep the doc as the source of truth: if a prompt changes in the doc, the UI shows the new text. Do not fork prompt text into the page.
- The page reads the doc through a small build step that turns the doc into JSON and the page loads that JSON — the doc stays the source; never paste prompt text into the page.
- Build the console as a second tab next to the existing 📝 Prompts tab in web/hub/ai-implementation/members/index.html, reusing its server-side per-member state pattern (worker prompts op).
