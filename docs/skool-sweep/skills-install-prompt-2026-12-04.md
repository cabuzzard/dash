SKILLS INSTALL — DASH REPO LEVEL

You are working in the dash repo (cabuzzard/dash) on my desktop. Pull main first — everything you need is in the repo.

GOAL
Install every Claude Code Club sweep skill at the repo level: each skill as a folder in .claude/skills/, plus a repo-root .mcp.json for the MCP servers. When you are done, commit and push to main, then report exactly what installed, what was already there, what is missing, and what is pending me.

READ FIRST
- docs/skool-sweep/skills-install-manifest-2026-12-03.md — the install list (18 GitHub skill repos, 20 named skill folders, 10 Skool zip files, 19 MCPs). This is the list; the CORRECTIONS section below overrides it where they disagree.
- docs/skool-sweep/skills-table-2026-12-03.md — 297 rows, every skill with its Install/source cell. Use it to find each skill's source.

DO NOT TOUCH, DO NOT DUPLICATE
First run `ls .claude/skills/` and read what is already there. Already installed — leave exactly as-is, do not overwrite:
- ui-ux-pro-max/ (44 files, a curated subset — the upstream clone is v2.15.0 and is NOT the same; do not replace it)
- frontend-design/
- site-build/
- the 19 single-file .md skills
If a skill you are about to install is already there under any name, skip it and record it as already-there.

VET FIRST, ONE AT A TIME
For each repo, vet it before installing (read the README: what it does, how it is used on a website, anything off). A repo with a vet problem does not get installed — record it as blocked with the reason. Install one skill at a time, verify each copy has a SKILL.md with name + description frontmatter, then move on. Do not batch-copy everything and hope.

CORRECTIONS TO THE MANIFEST (verified Dec 4 — these override the manifest)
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

MCP SERVERS — repo-root .mcp.json
Keys as ${ENV_VAR} only. Never put a real key in the file. Commands already grounded from the repo READMEs — verify each against its README before writing it:
- playwright: `npx @playwright/mcp@latest`
- firecrawl: `npx -y firecrawl-mcp` + FIRECRAWL_API_KEY
- context7: remote https://mcp.context7.com/mcp + Bearer API key
- n8n-mcp: `npx -y n8n-mcp` + N8N_API_URL / N8N_API_KEY
- supabase: remote https://mcp.supabase.com/mcp
For the other MCPs in the manifest (GitHub, Figma, Notion, Google Calendar, Google Drive, Gmail, Higgsfield, VidIQ, kie.ai, fal.ai, inspomcp), read each repo's README / official docs for its server command. Never guess a command — if the README does not give one, record it as pending and leave it out of .mcp.json.

PENDING ME — DO NOT FAKE
- Skool zip skills (no public URLs; I download them on the desktop): Bio Writer, Seedance zips, Video Editor Starter Kit, mograph-skill, HeyGen yap, $10k Masterclass Resources zip, ladder-carousel, yt-script, content-week. Record them as pending me, install nothing for them.
- Keys I must supply myself: Higgsfield account, KIE_API_KEY, fal.ai, GitHub PAT. Do not invent them.

VERIFY, THEN COMMIT AND PUSH
When every installable skill is in .claude/skills/:
- List .claude/skills/ with each folder's SKILL.md name and confirm every installed skill loads (name + description present).
- Commit and push to main.
- Report: installed (folder list), already-there (not duplicated), missing (with the reason), blocked (vet problems), pending me (Skool zips + keys).
