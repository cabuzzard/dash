# Claude Code Club Skool sweep — skills install manifest

- Date: 2026-12-03
- Scope: read-only synthesis of the six Skool sweep extractions + the 54-row downloadables table. Nothing was modified, downloaded, cloned, or installed to build this manifest.
- Sources read in full:
  - `~/workspace/your_files/skool-sweep/downloadables-table-2026-12-03.md` (54 rows)
  - `~/workspace/your_files/skool-sweep/stage-3-memory-extraction-2026-12-03.md`
  - `~/workspace/your_files/skool-sweep/stage-4-websites-extraction-2026-12-03.md`
  - `~/workspace/your_files/skool-sweep/stage-5-...` — raw output: `~/workspace/agents/a89f14a6-7489-46cf-9eca-1e82138a99a7/subagent-output/ee195b07-38ea-484d-b460-c5c9dcca1abe-result-d890cdbc97d0.txt` (Stage 5 — Skills & MCPs, 18 lessons)
  - `~/workspace/your_files/skool-sweep/stage-7-agents-extraction-2026-12-03.md`
  - `~/workspace/your_files/skool-sweep/stage-8-video-extraction-2026-12-03.md`
  - `~/workspace/your_files/skool-sweep/stage-9-social-media-extraction-2026-12-03.md`
- Conventions: owner/repo strings are copied verbatim from the extractions. "Determine from repo root" means the extraction names no skill folder inside that repo. "UNVERIFIED" means the extractions disagree or give no exact URL/folder — do not resolve by guessing. Install method where the extractions give one: copy the GitHub link, paste it into Claude, say "install it" (Stage 5, Lesson 17); or `git clone` + `cp -r` into `~/.claude/skills/` where the Stage 9 setup pages give that command.
- Totals (see §5): 18 GitHub skill repos in §1; 20 named skill folders (21 if `find-skills` counts — see UNVERIFIED note F1); 10 pending-Evan attachment items in §2; 19 MCP entries in §4.

---

## 1. GITHUB SKILL REPOS TO CLONE

### 1a. Design skills (Stage 4 — Websites, Lesson 22)

| # | Owner/repo (verbatim) | Skill folder(s) to copy | Named by |
|---|---|---|---|
| 1 | `nextlevelbuilder/ui-ux-pro-max-skill` — https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | Determine from repo root (repo itself is the skill; no inner folder named) | Stage 4, L22 — "ui-ux-pro-max", 132k stars; picks a style, colours, fonts fitting the business |
| 2 | `Leonxlnx/taste-skill` — https://github.com/Leonxlnx/taste-skill | Determine from repo root (repo itself is the skill; no inner folder named) | Stage 4, L22 — "taste-skill", 92k stars; stops the generic "AI made this" look |
| 3 | `pbakaus/impeccable` — https://github.com/pbakaus/impeccable | Determine from repo root (repo itself is the skill; no inner folder named) | Stage 4, L22 — "impeccable", 73k stars; design vocabulary / "describe the fix" loop |
| 4 | `vercel-labs/agent-skills` — https://github.com/vercel-labs/agent-skills | Determine from repo root (no folder names given) | Stage 4, L22 — "vercel agent-skills", 32k stars; checks site against 100+ rules. NOTE: distinct from `vercel-labs/skills` (§1c, #12) — do not conflate |

### 1b. Stage 5, Lesson 17 — "16 Favorite Repos" (skill packs)

| # | Owner/repo (verbatim) | Skill folder(s) to copy | Named by |
|---|---|---|---|
| 5 | `heygen-com/hyperframes` — https://github.com/heygen-com/hyperframes | Determine from repo root (no folder names given) | Stage 5, L17 — "hyperframes", 55k stars. **What it actually is — see note H1 below** |
| 6 | `remotion-dev/skills` — https://github.com/remotion-dev/skills | Determine from repo root (no folder names given) | Stage 5, L17 — "remotion skills", 5k stars; Claude makes videos with code (Remotion) |
| 7 | `coleam00/excalidraw-diagram-skill` — https://github.com/coleam00/excalidraw-diagram-skill | Determine from repo root (repo itself is the skill; no inner folder named) | Stage 5, L17 — "excalidraw-diagram", 5k stars; hand-drawn-style diagrams. NOTE: the task brief shortened this to `coleam00/excalidraw-diagram`; the extraction's verbatim name ends `-skill` — use the verbatim form |
| 8 | `higgsfield-ai/skills` — https://github.com/higgsfield-ai/skills | Determine from repo root (no folder names given) | Stage 5, L17 — "higgsfield skills", 1k stars; images, video, product shots, thumbnails, full brand kits from chat; skip if no paid Higgsfield account. This is the exact higgsfield skills repo name as recorded in Stage 5. Stage 8 names a "Higgsfield skill" / Higgsfield MCP integration but gives **no** repo URL — it does not contradict this name, it just does not repeat it |
| 9 | `obra/superpowers` — https://github.com/obra/superpowers | Determine from repo root (no folder names given) | Stage 5, L17 — "superpowers", 294k stars; brainstorm → plan → build in steps → self-check |
| 10 | `thedotmack/claude-mem` — https://github.com/thedotmack/claude-mem | Determine from repo root (repo itself is the skill; no inner folder named) | Stage 5, L17 — "claude-mem", 95k stars; remembers past chats; runs in background |
| 11 | `kepano/obsidian-skills` — https://github.com/kepano/obsidian-skills | Determine from repo root (no folder names given) | Stage 5, L17 — "obsidian-skills", 49k stars; notes Obsidian understands (links, boards, tables) |
| 12 | `anthropics/skills` — https://github.com/anthropics/skills | Determine from repo root (no folder names given in L17) | Stage 5, L17 — "anthropics/skills", 179k stars; Anthropic's own skills; real Word docs, slide decks, spreadsheets, PDFs. "Nobody should skip this one." |
| 13 | `anthropics/claude-plugins-official` — https://github.com/anthropics/claude-plugins-official | **None — no skill folders.** See note P1 below | Stage 5, L17 — "claude-plugins-official", 37k stars; Anthropic's own list of plugins they have checked. It is a **plugin list / plugin repo**, not a skill repo. No skill folder is named from it in any extraction |
| 14 | `vercel-labs/skills` — https://github.com/vercel-labs/skills | See §1c, #12 (same repo, different context) | Stage 5, L17 item 15 — listed as "find-skills", 33k stars; "ask Claude 'is there a skill for this?' and it goes and looks". See UNVERIFIED note F1 |

### 1c. Stage 5, Lesson 5 Notion guide + Stage 7, Lesson 21 (skill sources named in install commands)

| # | Owner/repo (verbatim) | Skill folder(s) to copy | Named by |
|---|---|---|---|
| 12 (again) | `vercel-labs/skills` — https://github.com/vercel-labs/skills | `content-foundation`, `blog-writing`, `video-transcript` | Stage 5, L5 Notion guide "10 Claude Code Skills Every Content Creator Needs", via `npx skills add vercel-labs/skills@<skill> -g -y`. Install is via the `skills` npx CLI / skills.sh, not a plain git clone — see note N1 |
| 15 | `guia-matthieu/clawfu-skills` | `social-content-creator`, `repurposing-multiplatform`, `content-calendar-planning`, `seo-content-writer`, `transcription-to-content` | Stage 5, L5 Notion guide, via `npx skills add guia-matthieu/clawfu-skills@<skill> -g -y`. No full GitHub URL is printed in the extraction (only the `owner/repo@skill` install string) — URL is `https://github.com/guia-matthieu/clawfu-skills` by construction from that string, **not** independently verified in the extraction |
| 16 | `openai/skills` | `notion-meeting-intelligence` | Stage 5, L5 Notion guide, via `npx skills add openai/skills@notion-meeting-intelligence -g -y`. Same URL caveat as #15 |
| 17 | `anthropics/launch-your-agent` — https://github.com/anthropics/launch-your-agent | `.claude/skills/launch-your-agent/` (main skill, 4 phases: interview → stage & launch → grade & iterate → run without you) and `.claude/skills/wrap-up/` (companion close-out/status skill) | Stage 7, L21 — `/launch-your-agent` skill. Clone: `git clone https://github.com/anthropics/launch-your-agent.git`, `cd launch-your-agent`, `claude`, then `/launch-your-agent`. Also ships `cma-primitives.md`, `interview-to-config.md`, `examples-bank.md`, `ui/` (overview page + build sheet). Needs Claude Code installed/signed in + an Anthropic API key in a local `.env` (never in chat). Reference implementation, not maintained, not accepting contributions, Apache 2.0 |

### 1d. Duncan / freeskills (Stage 9 — Social Media; also Stage 8, Lesson 37)

| # | Owner/repo (verbatim) | Skill folder(s) to copy | Named by |
|---|---|---|---|
| 18 | `duncan-buildroom/freeskills` — https://github.com/duncan-buildroom/freeskills.git | **Verified clone folders (Stage 9 setup pages give the exact `git clone` + `cp -r freeskills/<folder> ~/.claude/skills/` command for each):** `hooks`, `carousel-writer`, `caption-writer`, `thread-writer`, `generate`, `scene-cast` | Stage 9: hooks (L6), carousel-writer (L7), generate (L9), scene-cast (L10), caption-writer + thread-writer (L20). Scene Cast also in Stage 8, L37, via `/plugin install scene-cast@claudecodeclub` or the Site Kit zip — same skill, three install routes; see note S1 |
| 18 (cont.) | `duncan-buildroom/freeskills` (same repo) | **Listed in the task brief as freeskills folders, but NOT verified as freeskills folders in the extractions — see UNVERIFIED note F2:** `ladder-carousel`, `yt-script`, `content-week` | Stage 9 extractions record all three as **Skool attachments with no public URL** (see §2), not as `freeskills/<folder>` clone targets. Do not clone-expect them from this repo until Evan / the repo confirms they are in it |

**Notes on §1**

- **H1 — hyperframes (`heygen-com/hyperframes`):** Stage 5 calls it a "repo/skill pack" — "Claude makes videos and motion graphics from a web page; every moving graphic in Duncan's shorts is made with this; use for intros, captions, explainer clips". Stage 8 (L24/L27 guide) calls **HyperFrame** "free, code-built motion graphics (used in Job 4 of the six-jobs edit)". So: it is presented as a skill pack in Stage 5 and as a code-built motion-graphics frame library/tool in Stage 8. The extractions do not settle whether the repo is a skill folder, a frame library, or both — treat as **skill pack + motion-graphics frame library, UNVERIFIED as to exact contents**; inspect the repo root before installing.
- **P1 — `anthropics/claude-plugins-official`:** plugin list, not skills. No part of it is identified as a skill in any extraction. Install route per Stage 5, L8 / L17 is via the Claude marketplace `+` menu (a plugin installs its skills/commands/hooks/tools as a pack), not by copying a skill folder. Do not list it as a skill source.
- **N1 — npx `skills` CLI installs:** the Stage 5 Notion-guide skills (#12-vercel-labs/skills, #15, #16) are installed with `npx skills add <owner>/<repo>@<skill> -g -y` via skills.sh, not by git clone. A plain clone of those repos may not match the `skills add` layout — verify against skills.sh at install time.
- **F1 — UNVERIFIED: `find-skills` vs `vercel-labs/skills`:** Stage 5, L17 item 15 names the repo `vercel-labs/skills` but calls the item "find-skills" ("ask Claude 'is there a skill for this?'"). The extraction does not say whether `find-skills` is a folder inside `vercel-labs/skills`, a separate skill name, or a loose description of the repo's purpose. Do not count it as a confirmed folder. The Notion-guide folders for the same repo (`content-foundation`, `blog-writing`, `video-transcript`) are separately confirmed.
- **F2 — UNVERIFIED: `ladder-carousel` / `yt-script` / `content-week` in freeskills:** see row 18 above. The Stage 9 extraction is explicit for each: Skool attachment, no public URL. The task brief groups them under freeskills; the extractions do not support that grouping. They are carried in §2 as pending-Evan items until confirmed.
- **Excluded on purpose — `duncanmcclean/freeskills`:** Stage 5, L18 gives https://github.com/duncanmcclean/freeskills and https://freeskills.com for "the 55 skills folder". Both were checked Dec 3, 2026 and are dead: the GitHub URL 404s, freeskills.com is a "Watch this space." placeholder. **NOT included in §1.** The correct, live repo is `duncan-buildroom/freeskills` (#18). Also note the count dispute: the lesson says 55 skills but its video chapters name 63 skill titles — the exact 55 could not be verified from the written material (Stage 5 raw output, discrepancies; downloadables table notes).

**§1 count: 18 GitHub repos** (counting `vercel-labs/skills` once despite appearing in two contexts; counting `anthropics/claude-plugins-official` as a repo even though it yields no skill folders).

---

## 2. PENDING-EVAN (Skool zip skills, no public URL)

Evan must supply these from his Skool account (Resources attachment in the lesson). No direct download URL exists for any of them in the extractions or the downloadables table — the link given is the Skool lesson page. Install method where stated: download the zip from Resources, drag it into Claude Code, say "install this skill" (or "Please install this skill").

| # | Skill / zip (as named) | Lesson + filename as given | Notes |
|---|---|---|---|
| P-1 | Bio Writer skill (zip) | Stage 5, Lesson 4 — Skool attachment labelled "/bio-writer" in Resources. Lesson: https://www.skool.com/claudecodeclub/classroom/fe36b2e2?md=46cda57a66634c0f8cbb7ff55aa3b755 | Run with `/bio-writer`. The install-first skill (Stage 5 install order: install this first) |
| P-2 | Seedance film skills — `seedance-system-community` (zip) | Stage 8, Lesson 22 — Lesson: https://www.skool.com/claudecodeclub/classroom/98c662c8?md=5d74d542b8d84e8f826cb6d94aad24a5 | "A Claude Code skill zip for making AI films with Seedance." Runs on a Higgsfield account; renders cost credits |
| P-3 | Seedance film skills — `Seedance-Film-System` (zip) | Stage 8, Lesson 22 — same lesson link as P-2 | "The Seedance film system skill (asset, scene, and film skills)" — i.e. 3 skills in one package: asset skill (character sheets / asset library), scene skill (storyboard + renders one scene), film skill (whole film from one sentence). P-2 and P-3 may be the same package under two names — **UNVERIFIED, do not assume they are distinct**; Evan to confirm which file(s) he has |
| P-4 | Video Editor Starter Kit (zip) — the video-editor skill | Stage 8, Lesson 24 — Lesson: https://www.skool.com/claudecodeclub/classroom/98c662c8?md=547ab107d8d44032937adabc485a25e5 (also repeated L27) | Six-jobs edit skill (research/script, cut, plan, motion graphics, checking, learning from notes). Needs ffmpeg, Node, Whisper |
| P-5 | `mograph-skill` — motion-graphics skill | Stage 8, Lesson 25 — Lesson: https://www.skool.com/claudecodeclub/classroom/98c662c8?md=cec226691f9e4f5c9bbad25fdee5e968 | Premium motion-graphics workflow built on Fable 5.1 with the 5-prompt guide. No direct URL (Skool attachment) |
| P-6 | `yap - CCCC` — HeyGen skill | Stage 8, Lesson 29 — Lesson: https://www.skool.com/claudecodeclub/classroom/98c662c8?md=0ca4bcf1b56840d8ac094d62e8473e49 | "The HeyGen skill that turns a niche + topic into a researched, scripted, finished avatar reel." Filename as given in the table is `yap - CCCC` (no `.zip` suffix shown) |
| P-7 | `$10k Website Masterclass Resources` (zip) — contains 2 skills | Stage 4, Lesson 21 — Lesson: https://www.skool.com/claudecodeclub/classroom/f0f99327?md=f9c9df64314f411884ea438b8341d1fd | Contains an HVAC landing page builder skill and a mobile microsite builder skill (plus a travel planner project, a YouTube comment analyzer, and the video prompts — not skills). Unzip, drag a skill zip into Claude Code, say "install this skill" |
| P-8 | `/ladder-carousel` | Stage 9, Lesson 7 — Lesson: https://www.skool.com/claudecodeclub/classroom/c6b64b82?md=d2053a1449da4ae38064443e9f77747b | Builds Instagram carousels and single-image posts. Skool attachment, no public URL, no filename extension shown. See UNVERIFIED note F2 (§1) |
| P-9 | `/yt-script` | Stage 9, Lesson 8 — Lesson: https://www.skool.com/claudecodeclub/classroom/c6b64b82?md=88136dd5daac44478ebfdd8945f79029 | Full YouTube script (intro, retention tools, hooks every 90–120s). Skool attachment, no public URL. See F2 |
| P-10 | `content-week.zip` | Stage 9, Lesson 12 — Lesson: https://www.skool.com/claudecodeclub/classroom/c6b64b82?md=52ce72857a36442e92e1826dc0314f04 | Turns a week of notes into a full content plan, prompt for every day. Skool attachment, no public URL. See F2 |

**Not pending-Evan (has another route — do not wait on Evan for these):**

- **Scene Cast skill** — also in `duncan-buildroom/freeskills` (`scene-cast`, §1 #18) and via `/plugin install scene-cast@claudecodeclub` or the Site Kit zip at https://claudecodeclub.ai/site-kit (Stage 8, L37). The Skool-zip route is not the only route.
- **Site Kit ZIP** — downloadable from the public page https://www.claudecodeclub.ai/site-kit (DOWNLOAD ZIP button; no direct file URL shown). Contains the Site Kit (seven scroll styles, bespoke rendered video/images, stock asset pack); the same page also offers Game Kit and Scene Cast Kit zips. Fable 5 is tried "via the Site Kit link" (Stage 4, L20) — no separate Fable 5 zip is named.
- **Mine Viral Content Ideas ZIP** (Stage 9, L5) — a ZIP with the Idea Agent + PDF from https://www.claudecodeclub.ai/free-resources/mine-viral-content-ideas-claude, not a Claude Code skill install; not counted in §2.

**§2 count: 10 attachment items** (P-1 to P-10). Covering, by skill count: Bio Writer (1) + Seedance system (3 skills, in 2 zip files whose distinctness is unverified) + video-editor (1) + mograph (1) + HeyGen/yap (1) + masterclass resources (2) + ladder-carousel (1) + yt-script (1) + content-week (1) = **12 skills across 10 files** (11 if the two Seedance zips are the same package).

---

## 3. NON-INSTALLABLES

| Item | What it is | Evidence |
|---|---|---|
| skill-creator | **Built-in** Claude Code skill for making a skill; no install, no repo, no link | Stage 5, L7. (Not to be confused with the Lesson 5 video-chapter mention "Skill Creator — the 5th skill in the video" — same built-in, no link given) |
| JSON Prompting Playbook | **Notion doc**, not a skill. Prompt in JSON, not sentences; 3 copy-paste schemas, 6 best practices, 3 workflows, common mistakes | Stage 4, L10, Resources: https://app.notion.com/p/The-JSON-Prompting-Playbook-316f259c0f1781bea50df4b562368d65 |
| Claude Design + Starter Kit PDF | **Claude Design is a product** (https://claude.com/product/claude-design — design the page in Claude Design first, Lesson 23); the **Starter Kit PDF is a Skool attachment with NO downloadable URL in the downloadables table** — the table gives only the Skool lesson link: https://www.skool.com/claudecodeclub/classroom/f0f99327?md=27cf39b2896c4f7b8b30d5cc942425ed (Stage 4, L23). So: no, the table does **not** give a downloadable URL for it | Stage 4, L23 + downloadables table row "Claude Design Starter Kit (PDF)" |
| awesome-claude-code | **A list**, not a skill pack: `hesreallyhim/awesome-claude-code` — https://github.com/hesreallyhim/awesome-claude-code — 55k stars; "a big hand-picked list of skills, plugins and tools; use when you've outgrown this list" | Stage 5, L17 item 16. Deliberately not in §1 — it contains links, not installable skill folders itself |
| inspomcp.dev | **Website / MCP service** for design inspiration — https://inspomcp.dev. Listed as an MCP in §4 as well; it is a service, not a cloneable skill repo | Stage 4, L7 (linked Google Doc) |
| 21st.dev | **Website** — copy-paste UI components — https://21st.dev | Stage 4, L7 |
| styles.refero.design | **Website** — "steal a design system" — https://styles.refero.design/ | Stage 4, L7 |
| ui-skills.com | **Website / skill library** — pick sections (Hero, Feature, etc.) and combine them — https://ui-skills.com. A web library, not a repo to clone | Stage 4, L7–L8 |
| (extra) The 55 skills folder | **Unverifiable / dead links** — see §1 note on `duncanmcclean/freeskills` (404) and freeskills.com (placeholder). Not installable from the links given | Stage 5, L18; downloadables table |
| (extra) `anthropics/claude-plugins-official` | **Plugin list**, not a skill repo — see §1 #13 / note P1 | Stage 5, L17 |
| (extra) Content Cascade / prompt packs / Google Doc templates | Prompt packs and worksheet templates (Google Docs, Notion, PDFs), not skills — e.g. Content Cascade, "5 Prompts: One Video Into A Week", Audience Language / Voice / Outlier / Hook Bank / Posting Sheet templates | Stages 4, 8, 9 |

---

## 4. MCPS

Key-needed column records **only what the extractions state**. "Not stated" means the extraction does not say — it is not a claim that no key is needed.

| # | MCP (as named) | Repo / package as recorded | Key / account needed (per extraction) |
|---|---|---|---|
| M-1 | playwright-mcp | `microsoft/playwright-mcp` — https://github.com/microsoft/playwright-mcp (38k stars) | Not stated in extraction. Claude opens a real browser, clicks, fills forms |
| M-2 | firecrawl | `firecrawl/firecrawl` — https://github.com/firecrawl/firecrawl (187k stars) | Not stated in extraction (no key mentioned; do not assume) |
| M-3 | context7 | `upstash/context7` — https://github.com/upstash/context7 (63k stars) | Not stated in extraction |
| M-4 | n8n-mcp | `czlonkowski/n8n-mcp` — https://github.com/czlonkowski/n8n-mcp (23k stars) | Not stated as a key; but Stage 7, L24: n8n "is free" for basic use but "you need a paid plan to use the MCP node" (n8n MCP node / "Execute Claude Code" node). Treat paid n8n plan as required for the MCP route — extraction's own discrepancy noted |
| M-5 | supabase (Supabase MCP) | `supabase/mcp` — https://github.com/supabase/mcp (3k stars) | Not stated as a key; extraction says point it at a **test project first, never your live one**. Stage 5, L10: leave until later; only when building an app that saves data |
| M-6 | Higgsfield MCP | No repo/package given. Setup: create a free account at higgsfield.ai, create an MCP, copy the MCP URL, run `claude mcp add --transport http higgsfield <MCP URL>`, restart Claude Code, check with `/mcp`. Guide: https://www.claudecodeclub.ai/free-resources/higgsfield-mcp-claude-code | **Yes — Higgsfield account** (free account to create the MCP; Stage 5 notes skip the higgsfield skills if you don't want a **paid** Higgsfield account — paid status for full use is UNVERIFIED as to which tier the MCP needs). The MCP URL itself is per-account (lesson shows only a placeholder, no actual URL printed) |
| M-7 | VidIQ MCP | **No link/URL given in the lesson text** (Stage 9, L8; Video #25). No repo/package recorded | Not stated — **UNVERIFIED**: no install source recorded at all |
| M-8 | kie.ai MCP | No GitHub repo given. API-gateway MCP server; call Veo 3.1, Sora 2 Pro, Flux Context, Kling 2.6 Turbo, Seedance from Claude Code | **Yes — `KIE_API_KEY`, one API key** (Stage 8, L12/L15/L17). $20–50 of credit to start |
| M-9 | fal.ai | No repo given — listed as "MCP/API". Backend for the Generate skill and Scene Cast automated mode | **Credits/key — see discrepancy:** Stage 9 Generate skill page says "No API key; pay via fal.ai credits (top up $1–2)"; Stage 8, L37 says Scene Cast automated mode "runs it with your fal.ai key". Both recorded as stated; reconcile at install time |
| M-10 | GitHub MCP | No repo given in Stage 5, L10 (Claude app connector). The Beginner MCP Pack's first MCP | **Yes — personal access token (PAT)** set up for GitHub (Stage 5, L10) |
| M-11 | Notion MCP | No repo given (Claude app connector, Settings → Connectors) | Sign-in via Claude app connector; no API key stated |
| M-12 | Google Calendar MCP / connector | No repo given (Claude app connector) | Sign-in via Claude app connector; no API key stated. Worked example in Stage 5, L11 |
| M-13 | Google Drive MCP / connector | No repo given (Claude app connector) | Sign-in via Claude app connector; no API key stated |
| M-14 | Gmail MCP / connector | No repo given (Claude app connector; named in Stage 5, L9 Google Doc table) | Sign-in via Claude app connector; no API key stated |
| M-15 | Figma MCP | No repo given in Stage 5, L10 (Claude app connector; "turn on second") | Sign-in / Figma account; no API key stated |
| M-16 | WhatsApp MCP | No repo/package given (Stage 7, L16/L24) — lets Claude Code send WhatsApp messages | Not stated |
| M-17 | Telegram MCP | No repo/package given (Stage 7, L25) — Telegram MCP lets Claude Code send a Telegram message with Approve/Reject buttons | Not stated; Telegram Bot API is free (Stage 7) |
| M-18 | Slack MCP | No repo/package given (Stage 7, L16/L24) — notifications/summaries to Slack | Not stated |
| M-19 | inspomcp.dev | https://inspomcp.dev — MCP for design inspiration (Stage 4, L7) | Not stated; it is a website/service — see §3 |

**§4 count: 19 MCP entries.** Of these, 5 have a GitHub repo recorded (M-1 to M-5); 14 do not. Keys/accounts explicitly required per the extractions: Higgsfield account (M-6), `KIE_API_KEY` (M-8), fal.ai credits/key (M-9), GitHub PAT (M-10). Sign-in (OAuth/connector) only: Notion, Google Calendar, Google Drive, Gmail, Figma (M-11 to M-15). Key need not stated: M-1, M-2, M-3, M-4 (paid n8n plan noted instead), M-5, M-7, M-16, M-17, M-18, M-19.

**Not MCPs (excluded from the count, for clarity):** n8n itself (automation tool, not an MCP — the MCP is its node, M-4); Claude Managed Agents / Claude Agent SDK (Stage 7, L21 platform, uses the launch-your-agent skill); `.mcp.json` (config file, Stage 5, L9/L12).

---

## 5. TOTALS & UNVERIFIED / DISAGREEMENT REGISTER

| Category | Count |
|---|---|
| GitHub skill repos (§1) | **18** |
| Named skill folders (§1) | **20** — breakdown: freeskills verified clone folders 6 (`hooks`, `carousel-writer`, `caption-writer`, `thread-writer`, `generate`, `scene-cast`); `vercel-labs/skills` 3 (`content-foundation`, `blog-writing`, `video-transcript`); `guia-matthieu/clawfu-skills` 5; `openai/skills` 1 (`notion-meeting-intelligence`); `anthropics/launch-your-agent` 2 (`launch-your-agent`, `wrap-up`); freeskills task-listed but unverified 3 (`ladder-carousel`, `yt-script`, `content-week`). Single-skill repos with no inner folder named (repo = the skill): `ui-ux-pro-max-skill`, `taste-skill`, `impeccable`, `excalidraw-diagram-skill`, `claude-mem` (5). Repos with no folder names at all ("determine from repo root"): `vercel-labs/agent-skills`, `anthropics/skills`, `obra/superpowers`, `remotion-dev/skills`, `kepano/obsidian-skills`, `heygen-com/hyperframes`, `higgsfield-ai/skills` (7) + `anthropics/claude-plugins-official` (plugin list, 0 skill folders). 21 if `find-skills` is counted as a folder in `vercel-labs/skills` — see F1, not counted |
| Pending-Evan items (§2) | **10 attachment files** covering **12 skills** (11 if the two Seedance zips are one package — see P-2/P-3) |
| MCPs (§4) | **19 entries** (5 with GitHub repos, 14 without) |
| Non-installables (§3) | 8 named items + 3 extras noted |

### Unverified / disagreements — do not resolve by guessing

1. **F1 — `find-skills`:** Stage 5, L17 calls the `vercel-labs/skills` item "find-skills" without saying if that is a folder, a skill name, or a description. Unverified.
2. **F2 — `ladder-carousel` / `yt-script` / `content-week` in freeskills:** task brief groups them under `duncan-buildroom/freeskills`; Stage 9 records all three as Skool attachments with no public URL and gives no `freeskills/<folder>` clone command for them. Unverified — carried in §2, not as confirmed freeskills folders.
3. **P-2/P-3 — two Seedance zips:** `seedance-system-community` and `Seedance-Film-System` (both Stage 8, L22, same lesson) may be the same package under two names. Unverified whether distinct.
4. **H1 — hyperframes:** skill pack (Stage 5) vs code-built motion-graphics frame library (Stage 8). Exact contents unverified; inspect repo root first.
5. **`duncanmcclean/freeskills` (404) vs `duncan-buildroom/freeskills` (live):** the Stage 5, L18 "55 skills" links are dead; the live repo is the `-buildroom` one. The 55-vs-63 chapter-title count dispute is also unresolved in the extractions.
6. **Stage 5 Notion guide, first five skills:** the guide's ten numbered sections name `content-foundation`, `social-content-creator`, `blog-writing`, `repurposing-multiplatform`, `content-calendar-planning` first, but its "Quick Reference" table lists `brand-voice`, `copywriter`, `content-creator`, `social-media-marketing`, `newsletter-publishing` for the first five rows instead. Both versions are in the raw output; this manifest uses the numbered-section names (which carry the install commands). The Quick Reference names have no install commands in the extraction — unverified as installable skill folders.
7. **Higgsfield repo name:** only Stage 5 gives a repo (`higgsfield-ai/skills`). Stage 8 gives no repo URL for the Higgsfield skill/MCP. No disagreement found — just single-source.
8. **VidIQ MCP (M-7):** no URL, repo, or install source anywhere in the extractions. Unverified.
9. **fal.ai key (M-9):** "no API key, pay via credits" (Stage 9) vs "runs with your fal.ai key" (Stage 8). Both recorded; reconcile at install.
10. **n8n "free" vs "paid plan for MCP node" (M-4):** Stage 7, L24 says both in the same lesson. Recorded as stated.
11. **`coleam00/excalidraw-diagram` vs `coleam00/excalidraw-diagram-skill`:** task brief drops `-skill`; extraction includes it. Verbatim extraction form used.
12. **Claude Design Starter Kit PDF:** downloadables table gives no downloadable URL — Skool lesson link only (§3).
