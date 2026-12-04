Build the members-area prompting console on the AI Implementation site.

GOAL
Add a prompting console to the members area of aisystemimplementation.com (dash repo: web/hub/ai-implementation/members/) that runs the hub identity and design-system processes. Evan picks a hub, picks a schema field, and the console shows the exact prompt, the skill to invoke, and the downloadable — with a variable sheet next to the prompt. Copy fills the prompt's placeholders from the sheet. He pastes it into Claude Code, runs it there, pastes the result back, and approves it before anything is written to Notion.

READ FIRST — THE SPEC
Read these two docs before you write any code. They define every prompt, skill, downloadable, field, and gate. If either is missing or incomplete, stop and say so, do not guess:
- docs/identity-prompting-process-2026-12-04.md (all four identity schemas: soul, design, voice, audience)
- docs/design-system-prompting-process-2026-12-04.md (the design system, one fourth of identity)
Schema field definitions: docs/schemas/{soul,design,voice,audience}.md

WHERE IT LIVES
- The existing members page: web/hub/ai-implementation/members/index.html (Google sign-in via the worker "member" action — keep that gate, build behind it). Do not break the existing member apps (Client Studio links).
- Hub kit values live on the hub's Research record in Notion (Research DB 557e6b7b8c434a578d45ecb0a8329f63). Read them through the worker (briefDesign is the existing read pattern for design; the worker already reads the kit). Do not read Notion directly from the page.
- Skills live in the repo at .claude/skills/ (install in progress, separate track — do not install skills in this build).

WHAT TO BUILD
1. Hub picker: all 12 hubs, AI Implementation first (worked example: campaign 3b51f7d3-a4bb-811e-8086-fa1f5f7d3597, live site https://aisystemimplementation.com).
2. Per schema field (26 fields across the four schemas): the prompt text with placeholders, the skill to invoke (/name), the downloadable. Copy button: fills every placeholder from the variable sheet and copies the finished prompt.
3. Variable sheet next to each prompt: one row per variable, value from the hub's kit + hub facts (campaign ID, live site, slug). Editing a value changes what the next copy fills in. Editing a KIT value stages a DRAFT only — it never writes to Notion.
4. Paste-back box: the run's output from Claude Code goes in as a draft, per field.
5. Run state per field: not started / draft / approved.
6. Reconciliation gate: Evan approves each row (yes / no / change). Only approved rows write to Notion, through the worker's governed write path, one property at a time — then read back and compare value by value. A write is not done until the read-back matches.
7. Design proof: the 10-background test (one prompt, 10 social media backgrounds, all cohesive with the system). Identity proof: the 50-post acceptance test.
8. Look: match the existing members page and the AI Implementation design system (Inter, green #0f7a3a, clean editorial). No new design language.

RULES — DO NOT BREAK THESE
- The live site is the master for design values. Where the kit and the live site disagree, live wins; the losing value is preserved as a noted alternative, never deleted.
- No value is written to Notion until Evan approves that row. A schema extension must be recorded in the Contract first.
- Blank stays blank. If a field has no source, it stays blank — never invent a value.
- Nothing posts, publishes, or sends.
- Skills execute in Claude Code. The UI never claims to run a skill in the browser. Copy-paste is the flow.
- Do not rename or repurpose any Notion property. Use the key→property mapping (image_direction = "Photography Direction", typography = "Fonts", avoid = "Visual Avoid"; full mapping in docs/schema-build/assemble-migration.py).

DONE MEANS (checkable)
- Every one of the 26 fields has its prompt, skill, and downloadable on screen for every hub.
- Copy produces a finished prompt with every placeholder filled from the sheet — verify by copying three different fields and pasting them back.
- A paste-back draft saves per field and survives a reload.
- Approving a row writes it to Notion and the read-back matches; an unapproved row writes nothing.
- The 10-background test and the 50-post test are reachable from the console.
- The existing members sign-in and member apps still work.

WORKING METHOD
Build it in the repo, one piece at a time, and check each piece as you go. Do not write the whole console in one pass and hope. Show me the console running on a preview URL before anything is pushed to main.
