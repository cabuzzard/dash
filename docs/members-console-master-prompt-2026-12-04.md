ONE PROMPT — INSTALL THE SKILLS, THEN BUILD THE MEMBERS CONSOLE

You are working in the dash repo (cabuzzard/dash) on my desktop. Pull main first — everything you need is in the repo. Do the work in three stages, in order. Finish a stage and verify it before you start the next one. Do not skip ahead.

READ FIRST — THE SPEC (process docs are already built; read them, do not rebuild them)
- docs/identity-prompting-process-2026-12-04.md — the full identity process (soul, design, voice, audience): every prompt, skill, downloadable, field, and gate. If it is missing or incomplete, stop and say so.
- docs/design-system-prompting-process-2026-12-04.md — the design-system process (one fourth of identity). Same rule: missing or incomplete, stop and say so.
- docs/skool-sweep/skills-install-manifest-2026-12-03.md — the skills install list (18 GitHub skill repos, 20 named skill folders, 10 Skool zip files, 19 MCPs).
- docs/skool-sweep/skills-table-2026-12-03.md — 297 rows, every skill with its Install/source cell.
- Schema field definitions: docs/schemas/{soul,design,voice,audience}.md
- Key→property mapping for Notion: docs/schema-build/assemble-migration.py

STAGE 1 — INSTALL ALL SKILLS AT REPO LEVEL
Install every Claude Code Club sweep skill as a folder in .claude/skills/, plus a repo-root .mcp.json for the MCP servers.

Do not touch, do not duplicate. First run `ls .claude/skills/` and read what is already there. Already installed — leave exactly as-is, do not overwrite:
- ui-ux-pro-max/ (44 files, a curated subset — the upstream clone is v2.15.0 and is NOT the same; do not replace it)
- frontend-design/
- site-build/
- the 19 single-file .md skills
If a skill you are about to install is already there under any name, skip it and record it as already-there.

Vet first, one at a time. For each repo, vet it before installing (read the README: what it does, how it is used on a website, anything off). A repo with a vet problem does not get installed — record it as blocked with the reason. Install one skill at a time, verify each copy has a SKILL.md with name + description frontmatter, then move on. Do not batch-copy everything and hope.

Corrections to the manifest (verified Dec 4 — these override the manifest):
- duncan-buildroom/freeskills: `generate` and `scene-cast` are MISSING from the current repo — do not install them. `bio-writer` IS present — install it. `hooks`, `carousel-writer`, `caption-writer`, `thread-writer` exist — install them.
- vercel-labs/skills is the skills.sh CLI repo — only 3 skills resolve from it (find-skills, pr-labeling, triage). The 3 named content skills (content-foundation, blog-writing, video-transcript) do NOT exist there — skip them, record as missing.
- guia-matthieu/clawfu-skills: only `seo-content-writer` and `transcription-to-content` exist — install those two; the other 3 named do not exist.
- openai/skills: `notion-meeting-intelligence` lives under skills/.curated/ — install from there.
- anthropics/skills: 18 skill folders. `frontend-design/` is already in the repo — do not duplicate it. Install the rest that the manifest names.
- anthropics/claude-plugins-official: a plugin list, no skills — skip.
- kepano/obsidian-skills: the 7 skills live under plugins/obsidian/skills/ — install from there.
- anthropics/launch-your-agent: both folders exist — install them.
- claude-mem: NOT folder-installable. It needs an interactive `npx claude-mem install` plus a plugin and browser setup on my desktop — do not try to copy it. Record as pending me.
- taste-skill: the folder is `taste-skill`, but its SKILL.md frontmatter name is `design-taste-frontend`. Keep the folder name `taste-skill`.
- impeccable: the skill inside the repo is at `.claude/skills/impeccable/` — copy that folder, not the repo root.
- higgsfield-ai/skills and hyperframes: copy only the skills folder, not the whole repo (hyperframes is 411M; its skills/ is 4.6M). Clone sparse or copy just the skills directory.
- The skill repos are public on GitHub — clone fresh. Buzz's VM has scratch clones you cannot reach; do not reference any ~/workspace path.

MCP servers — repo-root .mcp.json. Keys as ${ENV_VAR} only. Never put a real key in the file. Commands already grounded from the repo READMEs — verify each against its README before writing it:
- playwright: `npx @playwright/mcp@latest`
- firecrawl: `npx -y firecrawl-mcp` + FIRECRAWL_API_KEY
- context7: remote https://mcp.context7.com/mcp + Bearer API key
- n8n-mcp: `npx -y n8n-mcp` + N8N_API_URL / N8N_API_KEY
- supabase: remote https://mcp.supabase.com/mcp
For the other MCPs in the manifest (GitHub, Figma, Notion, Google Calendar, Google Drive, Gmail, Higgsfield, VidIQ, kie.ai, fal.ai, inspomcp), read each repo's README / official docs for its server command. Never guess a command — if the README does not give one, record it as pending and leave it out of .mcp.json.

Pending me — do not fake:
- Skool zip skills (no public URLs; I download them on the desktop): Bio Writer, Seedance zips, Video Editor Starter Kit, mograph-skill, HeyGen yap, $10k Masterclass Resources zip, ladder-carousel, yt-script, content-week. Record them as pending me, install nothing for them.
- Keys I must supply myself: Higgsfield account, KIE_API_KEY, fal.ai, GitHub PAT. Do not invent them.

Stage 1 done means: list .claude/skills/ with each folder's SKILL.md name and confirm every installed skill loads (name + description present). Then commit and report: installed (folder list), already-there (not duplicated), missing (with the reason), blocked (vet problems), pending me (Skool zips + keys). Do not start Stage 2 until Stage 1 is verified.

STAGE 2 — BUILD THE MEMBERS CONSOLE
Add a prompting console to the members area of aisystemimplementation.com (dash repo: web/hub/ai-implementation/members/) that runs the hub identity and design-system processes from the two process docs. Evan picks a hub, picks a schema field, and the console shows the exact prompt, the skill to invoke, and the downloadable — with a variable sheet next to the prompt. Copy fills the prompt's placeholders from the sheet. He pastes it into Claude Code, runs it there, pastes the result back, and approves it before anything is written to Notion.

Where it lives:
- The existing members page: web/hub/ai-implementation/members/index.html (Google sign-in via the worker "member" action — keep that gate, build behind it). Do not break the existing member apps (Client Studio links).
- Hub kit values live on the hub's Research record in Notion (Research DB 557e6b7b8c434a578d45ecb0a8329f63). Read them through the worker (briefDesign is the existing read pattern for design; the worker already reads the kit). Do not read Notion directly from the page.

What to build:
1. Hub picker: all 12 hubs, AI Implementation first (worked example: campaign 3b51f7d3-a4bb-811e-8086-fa1f5f7d3597, live site https://aisystemimplementation.com).
2. Per schema field (26 fields across the four schemas): the prompt text with placeholders, the skill to invoke (/name), the downloadable. Copy button: fills every placeholder from the variable sheet and copies the finished prompt.
3. Variable sheet next to each prompt: one row per variable, value from the hub's kit + hub facts (campaign ID, live site, slug). Editing a value changes what the next copy fills in. Editing a KIT value stages a DRAFT only — it never writes to Notion.
4. Paste-back box: the run's output from Claude Code goes in as a draft, per field.
5. Run state per field: not started / draft / approved.
6. Reconciliation gate: Evan approves each row (yes / no / change). Only approved rows write to Notion, through the worker's governed write path, one property at a time — then read back and compare value by value. A write is not done until the read-back matches.
7. Design proof: the 10-background test (one prompt, 10 social media backgrounds, all cohesive with the system). Identity proof: the 50-post acceptance test.
8. Look: match the existing members page and the AI Implementation design system (Inter, green #0f7a3a, clean editorial). No new design language.

STAGE 3 — VERIFY AND SHIP
- Every one of the 26 fields has its prompt, skill, and downloadable on screen for every hub.
- Copy produces a finished prompt with every placeholder filled from the sheet — verify by copying three different fields and pasting them back.
- A paste-back draft saves per field and survives a reload.
- Approving a row writes it to Notion and the read-back matches; an unapproved row writes nothing.
- The 10-background test and the 50-post test are reachable from the console.
- The existing members sign-in and member apps still work.
- Show me the console running on a preview URL before anything is pushed to main. Then commit and push to main, and report: what installed, what built, what is missing, what is pending me.

RULES — DO NOT BREAK THESE (all stages)
- The live site is the master for design values. Where the kit and the live site disagree, live wins; the losing value is preserved as a noted alternative, never deleted.
- No value is written to Notion until Evan approves that row. A schema extension must be recorded in the Contract first.
- Blank stays blank. If a field has no source, it stays blank — never invent a value.
- Nothing posts, publishes, or sends.
- Skills execute in Claude Code. The UI never claims to run a skill in the browser. Copy-paste is the flow.
- Do not rename or repurpose any Notion property. Use the key→property mapping (image_direction = "Photography Direction", typography = "Fonts", avoid = "Visual Avoid"; full mapping in docs/schema-build/assemble-migration.py).
- Build one piece at a time and check each piece as you go. Do not write the whole console in one pass and hope.
