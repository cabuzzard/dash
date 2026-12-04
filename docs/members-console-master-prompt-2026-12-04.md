ONE PROMPT — INSTALL THE SKILLS, BUILD THE WORKER OP, THEN BUILD THE MEMBERS CONSOLE

You are working in the dash repo (cabuzzard/dash) on my desktop. Pull main first — everything you need is in the repo. Do the work in four stages, in order. Finish a stage and verify it before you start the next one. Do not skip ahead.

READ FIRST — THE SPEC (process docs are already built; read them, do not rebuild them)
- docs/identity-prompting-process-2026-12-04.md — the full identity process (soul, design, voice, audience): every prompt, skill, downloadable, field, and gate. If it is missing or incomplete, stop and say so.
- docs/design-system-prompting-process-2026-12-04.md — the design-system process (one fourth of identity). Same rule: missing or incomplete, stop and say so.
- docs/skool-sweep/skills-install-manifest-2026-12-03.md — the full skills list (18 GitHub skill repos, 20 named skill folders, 10 Skool zip files, 19 MCPs). This is the PARKED list; Stage 1 installs only the skills below.
- docs/skool-sweep/skills-table-2026-12-03.md — 297 rows, every skill with its Install/source cell. Use it to find each skill's source.
- Schema field definitions: docs/schemas/{soul,design,voice,audience}.md
- The kit's governing schema, including the writer column: worker/spec/schema/research.md
- Key→property mapping for Notion: docs/schema-build/assemble-migration.py

STAGE 1 — INSTALL THE 5 SKILLS THAT INSTALL CLEANLY
Install these skills at repo level, each as a folder in .claude/skills/ — and nothing else:
- taste-skill, impeccable, vercel agent-skills, seo-content-writer, carousel-writer.
These are the skills the two process docs call that have a verified install source. For each one, use the Install/source cell in the skills table: where the table points at a GitHub repo, clone it; where it points at the npx skills registry, use `npx skills add`.

Run npx WITHOUT -g, in the repo root. Without -g the skill lands in the repo's .claude/skills/; with -g it lands in ~/.claude/skills/ instead. Verify every folder landed in the repo's .claude/skills/; if one lands elsewhere, copy it in by hand.

Do not touch, do not duplicate. First run `ls .claude/skills/` and read what is already there. Already installed — leave exactly as-is, do not overwrite:
- ui-ux-pro-max/ (44 files, a curated subset — the upstream clone is v2.15.0 and is NOT the same; do not replace it)
- frontend-design/
- site-build/
- the 19 single-file .md skills
If a skill you are about to install is already there under any name, skip it and record it as already-there.

Vet first, one at a time. For each repo, vet it before installing (read the README: what it does, how it is used on a website, anything off). A repo with a vet problem does not get installed — record it as blocked with the reason. Install one skill at a time, verify each copy has a SKILL.md with name + description frontmatter, then move on. Do not batch-copy everything and hope.

Corrections that still apply (verified Dec 4 — these override the manifest):
- duncan-buildroom/freeskills: `generate` and `scene-cast` are MISSING from the current repo — do not install them. `carousel-writer` IS present — install it.
- guia-matthieu/clawfu-skills: only `seo-content-writer` and `transcription-to-content` exist — install seo-content-writer; transcription-to-content is parked, not on the list.
- taste-skill: the folder is `taste-skill`, but its SKILL.md frontmatter name is `design-taste-frontend`. Keep the folder name `taste-skill`.
- impeccable: the skill inside the repo is at `.claude/skills/impeccable/` — copy that folder, not the repo root.
- The skill repos are public on GitHub — clone fresh. Buzz's VM has scratch clones you cannot reach; do not reference any ~/workspace path.

Record the other six as missing or parked, with these reasons — do not install them, do not guess a source:
- Generate skill — MISSING. No verified source (the freeskills repo does not contain it).
- blog-writing — MISSING. Its only recorded source is a repo that does not contain it.
- brand-voice, copywriter, content-creator — MISSING. Generic names with many listings from different authors and no exact owner/repo in the table; the course page's bare-name install command leaves the pick to the registry.
- higgsfield skills — PARKED. Needs a paid Higgsfield account, and Higgsfield is already connected as a claude.ai connector.

MCP servers — repo-root .mcp.json, playwright + firecrawl only. Keys as ${ENV_VAR} only. Never put a real key in the file. Commands already grounded from the repo READMEs — verify each against its README before writing it:
- playwright: `npx @playwright/mcp@latest` — reads computed styles off the live page for the design process's measurement step.
- firecrawl: `npx -y firecrawl-mcp` + FIRECRAWL_API_KEY — the audience research the identity process calls in three fields.
Every other MCP in the manifest is parked: GitHub, Figma, Notion, Google Drive, Gmail and Higgsfield are already connected as claude.ai connectors (installing them again would load them twice); the rest are not called by the process docs.

Pending me — do not fake:
- Skool zip skills (no public URLs; I download them on the desktop): mograph-skill, video-editor, bio-writer. Record them as pending me, install nothing for them.
- Keys I must supply myself: FIRECRAWL_API_KEY. Do not invent it.

Coverage note: voice.tone, voice.word_rules, voice.sentence_patterns and voice.structure lose their invocable skills — the verbatim prompts still carry those fields; the skill-invocation step for them has nothing to invoke until a verified source is named. Record that in the Stage 1 report; do not paper over it.

Stage 1 done means: list .claude/skills/ with each folder's SKILL.md name and confirm every installed skill loads (name + description present). Then commit and report: installed (folder list), already-there (not duplicated), missing or parked (with the reasons above), blocked (vet problems), pending me (Skool zips + the Firecrawl key), and the voice-fields coverage note.

STAGE 2 — BUILD THE WORKER WRITE OP AND DEPLOY IT
The console writes approved rows through the worker, but the worker has no writer for the kit properties yet: worker/spec/schema/research.md shows "—" in the writer column for Soul Purpose, Soul Stands For and Writing Guide. Build the writer before the console.

Add one worker op that writes a single kit property and reads it back. Rules for the op:
- Superadmin only.
- Writes only rows marked approved.
- Allows only the kit properties in the key→property mapping (docs/schema-build/assemble-migration.py) — nothing else.
- One property per call. After the write, fetch the record back and compare the written value against the approved value; report a mismatch instead of claiming success.
- No Contract change is needed: worker/spec/schema/research.md already maps all the kit properties, so this does not extend the schema.

Deploy rules (worker deploys are not page deploys):
- `git pull --rebase` first, and check for a running design build before deploying — do not deploy over one.
- Deploy to the live production worker. There is no preview worker, and the preview console in Stage 4 calls the live worker — so this op has to be live before the preview can load kits or write.
- The op is additive and locked to the superadmin, so deploying it does not change anything already live.

Stage 2 done means: the op exists in the worker, it is deployed live, and a dry call (no write) proves the permission and property checks reject what they should. Do not write a real row yet — the write check happens in Stage 4, on the test field below.

STAGE 3 — BUILD THE MEMBERS CONSOLE
Add a prompting console to the members area of aisystemimplementation.com (dash repo: web/hub/ai-implementation/members/) that runs the hub identity and design-system processes from the two process docs. Evan picks a hub, picks a schema field, and the console shows the exact prompt, the skill to invoke, and the downloadable — with a variable sheet next to the prompt. Copy fills the prompt's placeholders from the sheet. He pastes it into Claude Code, runs it there, pastes the result back, and approves it before anything is written to Notion.

Where it lives:
- The existing members page: web/hub/ai-implementation/members/index.html (Google sign-in via the worker "member" action — keep that gate, build behind it). Do not break the existing member apps (Client Studio links).
- Build the console as a second tab next to the existing 📝 Prompts tab, reusing its server-side per-member state pattern (worker prompts op).
- Hub kit values live on the hub's Research record in Notion (Research DB 557e6b7b8c434a578d45ecb0a8329f63). Read them through the worker (briefDesign is the existing read pattern for design; the worker already reads the kit). Do not read Notion directly from the page.

What to build:
1. Hub picker: all 12 hubs, AI Implementation first (worked example: campaign 3b51f7d3-a4bb-811e-8086-fa1f5f7d3597, live site https://aisystemimplementation.com).
2. Per schema field (26 fields across the four schemas): the prompt text with placeholders, the skill to invoke (/name), the downloadable. Copy button: fills every placeholder from the variable sheet and copies the finished prompt.
3. Variable sheet next to each prompt: one row per variable, value from the hub's kit + hub facts (campaign ID, live site, slug). Editing a value changes what the next copy fills in. Editing a KIT value stages a DRAFT only — it never writes to Notion.
4. Paste-back box: the run's output from Claude Code goes in as a draft, per field.
5. Run state per field: not started / draft / approved.
6. Reconciliation gate: Evan approves each row (yes / no / change). Only approved rows write to Notion, through the worker op from Stage 2, one property at a time — then read back and compare value by value. A write is not done until the read-back matches.
7. Design proof: the 10-background test (one prompt, 10 social media backgrounds, all cohesive with the system). Identity proof: the 50-post acceptance test.
8. Look: match the existing members page and the AI Implementation design system (Inter, green #0f7a3a, clean editorial). No new design language.
9. The page reads the process docs through a small build step that turns the doc into JSON and the page loads that JSON — the doc stays the source; never paste prompt text into the page.

Stage 3 does not block on Stage 1: the console displays skill names and downloadables; it does not execute skills, so it can be built before the install is done. The prompts cannot be RUN until Stage 1 is done.

STAGE 4 — VERIFY, PREVIEW, SHIP
- Every one of the 26 fields has its prompt, skill, and downloadable on screen for every hub.
- Copy produces a finished prompt with every placeholder filled from the sheet — verify the filled output with curl against the JSON for three different fields and paste the results back. The real clipboard test happens in Evan's browser on the preview, not from here.
- A paste-back draft saves per field and survives a reload.
- Approving a row writes it to Notion and the read-back matches; an unapproved row writes nothing. The write check uses ONE real row: test field is design.palette on AI Implementation — rewrite its current value identically (Inter + green #0f7a3a), so the write exercises the full path with zero content change. Verify the read-back matches before calling it done.
- The 10-background test and the 50-post test are reachable from the console.
- The existing members sign-in, member apps, and 📝 Prompts tab still work.
- Show me the console running on a preview URL before anything is pushed to main — preview via `wrangler pages deploy --branch preview` (Pages only deploys on a push to main, so a preview needs that run). The preview page calls the live production worker (Stage 2 is already live) — "nothing pushed before the preview" holds for the page only, not the worker. Then commit and push to main, and report: what installed, what built, what is missing, what is pending me.

RULES — DO NOT BREAK THESE (all stages)
- The live site is the master for design values. Where the kit and the live site disagree, live wins; the losing value is preserved as a noted alternative, never deleted.
- No value is written to Notion until Evan approves that row. A schema extension must be recorded in the Contract first.
- Blank stays blank. If a field has no source, it stays blank — never invent a value.
- Nothing posts, publishes, or sends.
- Skills execute in Claude Code. The UI never claims to run a skill in the browser. Copy-paste is the flow.
- Do not rename or repurpose any Notion property. Use the key→property mapping (image_direction = "Photography Direction", typography = "Fonts", avoid = "Visual Avoid"; full mapping in docs/schema-build/assemble-migration.py).
- Build one piece at a time and check each piece as you go. Do not write the whole console in one pass and hope.
