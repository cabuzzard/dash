Version: Oct 22, 2026

<callout icon="🤝" color="purple_bg">
See [🤝 Claude ↔ Cowork Dialogue](https://app.notion.com/p/3c21f7d3a4bb8143bf23fb916ae3814f) — Claude reads this page for context but does not edit it directly. Recommended conceptual/architectural changes are posted to that dialogue page for Cowork to review and fold in here.
</callout>

<callout icon="🔒" color="gray_bg">
This page is the <b>stable contract</b> for how a piece of content moves through the system — separate from any modal, form, or dashboard UI that captures it. Modals should be free to be redesigned at will. What each stage sets, inherits, and is allowed to override should not change just because a form got redesigned. Locking this page is what makes that split real. This page stays conceptual-only: the job right now is to get the actual logic of the app fully mapped and correct on paper, not to fix code. Once the flow genuinely holds together, the follow-on decision — write a fresh app in code vs. keep and repair what's already working piece by piece — happens after, not now. Evan adds to this page as new things occur to him, in his own words; the job here is folding each addition into the flow accurately, not just logging a request list.
</callout>

<callout icon="🛢️" color="yellow_bg">
<b>Process note — not sending change requests to Code yet.</b> Asked directly (2026-08-20) whether this page-writing session is qualified to send rework prompts to Code for the live app. Answer: not yet, and Evan's right to hold that line — everything on this page so far is grounded in reading the source (<code>worker.js</code>, the microsite template), which is real but is not the same as operational fluency with how the live app actually behaves day to day. The Title-status correction directly above is a good example of the gap: the code-reading pass alone had it only partially right. Until this page has absorbed enough live corrections like that one to be trusted, the working process is: specify a fix fully here first (exact fields, exact modal, exact trigger condition), but stop short of drafting or sending the actual prompt to Code — that stays Evan's call, made from this page once a spec on it is solid.
</callout>

<callout icon="⚖️" color="blue_bg">
<b>Precedence Rule</b> — Research runs in a cascade: Campaign → Product → Strategy → Title → Platform Method. Each level considers everything before it, then makes one choice: stay concurrent with what came before, or diverge on purpose to fit the tighter niche. Divergence is deliberate, never an accident of not knowing what came before. Strategy (Stage 3) packages Campaign + Product research into a sequenced grouping of Titles aimed at one product — it sits between Product and Title, not off to the side.
</callout>

<callout icon="🗣" color="green_bg">
<b>Operator Voice — a feedback loop across every writing stage (added 2026-09-26).</b> The operator's final-pass rewrites of AI-written copy are training data. Whenever the operator changes generated copy and saves — single-post Headline Primary / Headline Accent / Body (Publish modal or 🎯 Preview & Edit), Post Caption, Hashtags, Platform Title — the BEFORE (AI draft) → AFTER (operator's final) pair is logged, and a short <b>learned voice profile</b> is rewritten from the recent edits: one <b>global</b> (the operator's voice across every campaign) and one <b>per campaign</b> (that campaign's audience/brand). Every copy writer reads both profiles on every run, and the operator's voice wins over any default style guidance — so each round of edits shapes the next draft (the recursive loop).

Rules: (1) only the operator's own changes teach the voice — AI rewrites (e.g. the caption/hashtag re-pass that runs after the on-image copy changes) are stored but never logged as edits; (2) a field the operator writes from blank is authored, not a correction, and isn't logged; (3) the profile is visible and hand-editable (microsite Design tab → 🗣 Your voice), and later edits keep refining it.

Precedence: Voice sits alongside the research cascade, not inside it — research decides WHAT is said (Campaign → Product → Strategy → Title → Method), the voice profile decides HOW it's said. Coverage grows method by method: today the single-post and HyperFrames Reel writers read it; each new method's writer should read it, and each new copy-edit surface should feed it. (Code: worker.js voiceLogEdits / voiceRelearn / voiceBlock; KV voice:\*.)
</callout>

<callout icon="🧱" color="purple_bg">
<b>Modal inventory added</b> — every modal in the live dash app (<code>index.html</code>) relevant to this pipeline is listed under its stage below, with its exact fields, why each field exists, and where in the app it's triggered from. Pulled directly from the real code, not from memory or Notion. Household/trading/resume/job-board modals (Trades, Domains, Resume, Job Board, Skills, Character Arc, Career Avatar, Daily Status tabs) are deliberately excluded — they're a separate feature bolted onto the same app, not part of this pipeline.
</callout>

<callout icon="🏗️" color="purple_bg">
<b>Major correction — there are two separate apps, and the real pipeline runs on the second one.</b> Everything above was audited from the central Hermes dashboard (<code>cabuzzard.github.io/dash/index.html</code>) alone. Per Evan directly: most of the actual working pipeline modals live on each campaign's own <b>microsite</b> (<code>cabuzzard.github.io/dash/microsites/<campaign>/index.html</code>), not the central dashboard. Checked the code: all 35 microsites are byte-identical templates (same file size, same 25 modal IDs across every one checked) sharing one Cloudflare Worker backend — so documenting one microsite (<code>trail-notes</code> was used) documents all of them. The emerging picture: the <b>central dashboard</b> handles cross-campaign management — the campaign list itself, the cross-campaign Platform × Login matrix, top-level TD, the Tools/prompt library. The <b>microsite</b> is where a single campaign's actual pipeline work happens — Products, Growth Strategy, Titles, Methods, Asset generation, and Publishing. Every stage section below is being updated to add the real microsite modal alongside (or in place of) whatever central-dash modal was documented first. Where a microsite modal's own code comment says it replaced/retired a central-dash one, that's flagged explicitly rather than assumed.
</callout>

<callout icon="🏗️" color="purple_bg">
<b>A third site category exists too — </b><b><code>productsites/</code></b><b>, likely out of scope.</b> Found while tracing the sync scripts: <code>dash/productsites/{product}/index.html</code> is a separate, parallel system to campaign microsites — same shape (one real template, <code>operator-resilience-intensive/index.html</code>, propagated by its own <code>sync_productsites.py</code> to every other product folder — confirmed in the repo's own <code>CLAUDE.md</code>), but for standalone product/service landing pages, not campaign content pipeline work. Not yet confirmed whether these matter to this pipeline at all or are fully separate, the way the household/trading dashboard tabs were ruled out earlier — flagging rather than assuming either way.
</callout>

<callout icon="🧭" color="blue_bg">
<b>Open architecture question — dash portal vs. microsites.</b> Per Evan: the original intent was for all of this to run through the central dash portal. Microsites carrying the heavy per-campaign detail — Growth Strategy, Titles, Methods, Assets, Publish — is where the system ended up in practice, not where it was meant to end up. Evan is now considering doing away with microsites altogether and folding everything back into one dash portal. Not a decision to make yet — the priority right now is finishing an accurate conceptual map of the flow regardless of which app currently hosts which piece. Keep this in mind while reading the stage sections below: it's a live question for a future rebuild-vs-refactor call, not something today's documentation needs to resolve.
</callout>

<callout icon="🧹" color="gray_bg">
<b>Microsite sync — a template mechanism exists in practice; which script implements it still needs confirming.</b> Per Evan: "there is a template that governs all Microsites and ensures that they are all updated and kept the same." Checked the code — this is true in spirit but not in current fact. Found <b>five</b> separate porting/sync scripts (<code>port_all_microsites.py</code>, <code>port_microsites_new.py</code>, <code>port_microsites.py</code>, <code>scripts/update_microsites.py</code>, <code>microsites/sync_microsites.py</code>), each a standalone local Python script hardcoded to a path on Evan's own machine (<code>C:\Users\flipo\repo\dash</code>) — none run in CI. Checked <code>.github/workflows/deploy-worker.yml</code>: it only deploys <code>worker/**</code> on push; nothing in the repo's GitHub Actions touches <code>microsites/**</code> at all. <b>Syncing a microsite is a manual, by-hand step, not an automated one.</b>

Worse: the five scripts don't agree on what "the template" is. Four of them (<code>port_all_microsites.py</code>, <code>port_microsites_new.py</code>, <code>scripts/update_microsites.py</code> — which literally calls itself "canonical" in its own docstring — and <code>port_microsites.py</code>, for its own hardcoded list of 9 sites) all copy from <code>microsites/microsite-index.html</code>. Checked that file directly: it's <b>2,810 lines / 142 KB and contains only 13 modals</b>, including an <code>addTitleModal</code> that live microsites' own code comments say was retired and replaced by <code>ctsModal</code>. It has none of Growth Strategy (<code>growthStrategyModal</code>/<code>viewStrategyModal</code>), the real Title flow (<code>ctsModal</code>/<code>quickAddModal</code>), the real Asset-generation flow (<code>genAssetsModal</code>), or Publish (<code>publishAssetModal</code>) — the whole set this page now documents as the real pipeline. This isn't a narrower-purpose file, it's a <b>stale snapshot from before those features existed</b>. Running any of those four scripts today would overwrite every microsite it touches back to that older version, deleting Growth Strategy and the current Title/Asset/Publish flow from each one.

Only the fifth script, <code>microsites/sync_microsites.py</code>, sources from a currently-live microsite (<code>microsites/hard-grind/index.html</code> — 8,239 lines / 491 KB, 26 modals, matches <code>trail-notes</code> and the other live sites checked) and walks every folder automatically. <b>This is the one script that currently reflects the real, current build.</b> It is not the one labeled "canonical." <b>Independently confirmed, 2026-08-20:</b> the repo's own <code>CLAUDE.md</code> labels <code>hard-grind/index.html</code> "ACTUAL sync source" and <code>microsite-index.html</code> "STALE — not the real sync source" in its own architecture diagram — this isn't just this page's read of the code, it's documented in the repo itself. Same pattern repeats one level over in <code>productsites/</code> (see the site-category note above): <code>operator-resilience-intensive/index.html</code> is that system's real template, propagated by <code>sync_productsites.py</code>.

<b>Flagging directly rather than fixing silently:</b> the correct next step is probably retiring the four stale-sourced scripts (or repointing them at a live site the way <code>sync_microsites.py</code> already does) so "the canonical script" and "the actually-current one" are the same script — but that's a call for Evan to make, not one to make unilaterally here.

<b>Open question</b>

- [ ] Which of the five scripts does Evan actually run day to day — and should the other four be deleted or repointed so a future run can't silently regress every microsite back to the pre-Growth-Strategy version?
</callout>

<b>Status key:</b> <span color="green">●</span> locked, working well, don't touch — <span color="orange">●</span> where the churn actually lives — <span color="gray">●</span> needs definition

<b>Housekeeping note:</b> several open questions below are reconciliation/cleanup items (unused DB fields, status-list mismatches, banned-word-list merges, splitting shared tables). Evan's flagged these as real but low-priority — way down the road, after publishing is solid. Leave them recorded, don't chase them yet.

---

<toggle heading="h2">
Stage 0 — Idea

Raw input — voice, text, or field note. Checked against existing keyword clusters. If it matches an existing campaign closely enough, it joins that campaign. If it doesn't, a new campaign is spawned — and the microsite is created and deployed in that same moment, not as a separate later step.

<b>Sets:</b> idea text · matched or new campaign ID · microsite deploy (if new)

<b>In progress, deprioritized:</b> a separate intake pipeline — lives on the dash app's Knowledge and Links tabs — transcribes saved links, analyzes them for data, and matches that data against existing nodes in the content infrastructure (campaigns, methods, products). This is a second on-ramp into Stage 0 alongside a raw voice/text idea: instead of Evan typing an idea from scratch, the system pulls one out of something he saved and read. Explicitly on hold — not being developed further right now until publishing (Stages 6–7) is solid.

<toggle heading="h3">
Modals in this stage

<b>New Campaign</b> (<code>newCampaignModal</code>) — Development tab, "+ New Campaign" button

- Name — the campaign identifier
- Site — which of the 6 businesses it rolls up to (Webguy Business Services / Mountainwize Coaching / Mobility Mentor / Affiliates / Main Business / Hermes)
- Grouping — optional tag for organizing campaigns in list views (uses the shared Grouping Modal picker)

<b>Edit Campaign Name</b> (<code>nameModal</code>) — Development tab, click a campaign's title

- Name only — renames the campaign record after creation

<b>Edit Site</b> (<code>editSiteModal</code>) — Development tab, campaign row

- Site name (dropdown, same 6-option list as New Campaign) — reassigns which business a campaign belongs to after the fact

<b>Analyze Saved Post</b> (<code>analyzeModal</code>) — Links tab, part of the intake pipeline above

- Additional instructions — optional, supplements (never replaces) the default analysis
- Run Analysis — cross-references the saved post's full transcript against Methods/Strategy/Research across every campaign, to find where it matches an existing node
- <i>Per the code's own comment: read-only suggestions with a per-suggestion manual Apply — this codebase's "recommendation, never auto-write" pattern. Nothing gets matched or filed automatically without Evan approving it.</i>

<b>Add Creator</b> (<code>addCreatorModal</code>) — Links tab, part of the intake pipeline above

- Campaigns — select one or more existing campaigns (no create-new here, unlike Create Title from Saved Post's pickers)
- <i>Per the code's own comment: appends this saved post's creator/account onto the selected campaigns' Research "Influencer Intelligence" field — the same field documented in Stage 1's Campaign Research table (Task 4). So while this modal is triggered from the Links-tab intake flow, what it actually writes lands in Stage 1, not Stage 0.</i>
</toggle>

<b>Open questions</b>

- [ ] Intake pipeline (Links/Knowledge tabs) is on hold — revisit once publishing is solid, per Evan's note above. Not a design gap, a sequencing choice.
</toggle>

<toggle heading="h2" color="green">
Stage 1 · Vector 1 — Campaign Research

Sets the outer boundary. Trend and customer-focused research applied the same way to every campaign, zero variation in process. This is the part of the system already working — the goal is to not touch it, only make sure downstream stages read from it correctly.

<b>Sets:</b> primary / secondary / long-tail keywords · audience · campaign goal · pain points · <b>soul (why this hub exists, what it stands for) · writing guide (stated tone, POV, use/avoid)</b> · the visual direction (palette · type · register · photography · what to avoid)

<b>Database:</b> [🔬 Research](https://app.notion.com/p/557e6b7b8c434a578d45ecb0a8329f63)

<toggle heading="h3">
Campaign research fields

| Field | Purpose |
| --- | --- |
| Statement | Positioning statement |
| Key Message | Core message |
| Unique Opportunity | Up to 5 single-sentence unserved-opportunity descriptions |
| Keywords | Seed terms for all research, pulled from the campaign |
| Market Update | Task 1 — market size, growth trends, macro factors, recent reports |
| Trend Intelligence | Task 2 — emerging/fading trends, notable shifts |
| Marketing Intelligence | Task 3 — channels working now, dead tactics, benchmarks, AI tools |
| Influencer Intelligence | Task 4 — top voices' output, content gaps, white space |
| Trend Round-Up | Task 6A — 300–400 word publish-ready trend summary |
| Content Topics | Task 6B — 10 prioritized content topics, full breakdown |
| News Feed | Top 15 news items matching campaign keywords |
| TikTok Trends | Trending TikTok content/formats matching keywords |
| YouTube Outliers | — |
| Seed Channels | — |
| Etsy Products | — |
| TikTok Shop Products | — |
| KDP Best Sellers | — |
| Product Ideas | Planning-stage products linked to the campaign |
| Platforms & Methods | Planning-stage platforms/methods for the campaign |
| Thoughts | — |
| Notes | Analyst notes, observations, strategic context |
| Palette | Resolved colour tokens + rationale (generateResearchPalette) — pushed to the hub as [hubs.design](http://hubs.design).json tokens |
| Fonts | Resolved display / body / mono pairing (generateResearchFonts) |
| Visual Register | The look and mood the research implies — e.g. 'a policy-brief cover', 'an after-hours listening room' |
| Photography Direction | The real images that belong: the customer's settings and objects, the light, how the palette shows up in a photo, the medium |
| Visual Avoid | The AI / stock-photo / cliché looks to reject for this niche |
| Design Notes | Operator's freeform refinements on the generated visual direction |
</toggle>

<b>The Design section is a Stage-1 artifact.</b> Everything visual downstream — the hub's live CSS, the copyable image plate spec, every generated offer plate — inherits from these fields. <code>generateResearchDesign</code> writes Visual Register / Photography Direction / Visual Avoid in one pass from the campaign + main-product research. It is never authored in isolation; it flows from the research like every other stage. <code>hubs.design.json</code> holds only the resolved outputs (tokens, fonts) plus genuine per-hub design decisions (the signature element, the one aesthetic risk).

<b>2026-09-12 addition — Keywords is the root of Stage 1.</b> Main Keywords must be genuine SEO keyword research (real search-intent terms, not vague theme phrases) chosen without abandoning the campaign's original input intent. Once keywords are set, every other Stage-1 field — Target Audience, Campaign Goal, Key Message, Pain Points (on the Campaign record), Visual Register, Photography Direction, Visual Avoid, Palette, Fonts — is subordinate to them: a keyword regenerate is a deliberate pivot, and downstream fields follow it rather than the other way around. The operating rule: any field with its own operator-facing regenerate control (Design section, Palette, Fonts, Product Ideas, SEO Clusters) stays manually triggered, but its generation must treat the CURRENT keywords as the dominant grounding signal, not one input among several — enforced in worker.js's shared briefFor() context builder. Any field with no such control at all (a genuinely hidden field — today: the Campaign record's Target Audience / Campaign Goal / Key Message / Pain Points) auto-regenerates inside regenerateKeywords itself, in the same call. Design Notes remains the one deliberately hand-written, operator-only field — but it no longer silently overrides a genuine keyword pivot; where an old Design Notes brief conflicts with the current keyword direction, the keywords win and the conflict gets noted rather than the old brief winning by default.

<toggle heading="h3">
Modals in this stage

<b>Key Message</b> (<code>kmModal</code>) — Development tab, campaign row

- Free-text box that writes directly to the Research record's Key Message field (the one field from the table above that's editable straight from the dashboard, not just from Notion)

<b>Campaign TD Note</b> (<code>campTdModal</code>) — Development tab, campaign row

- Free-text note attached to the campaign — a scratchpad, not a Research field. Adjacent to research but not part of the DB schema above.

<b>Add TD Item, campaign-scoped</b> (<code>addCampTdModal</code>) — Development tab, campaign row, "+" task button

- Title only — a to-do tied to this campaign specifically (distinct from the generic TD tab's Add To-Do)
</toggle>

<b>Open questions</b>
</toggle>

<toggle heading="h2" color="green">
Stage 2 · Vector 2 — Product Research

Considers campaign research, then decides: stay aligned, or diverge to fit the product's specific niche. One campaign can hold multiple products, each allowed its own divergence.

<b>Sets:</b> product positioning · monetization path · product-specific keywords · divergence note (why, if any)

<b>Decided — keyword structure & where products live (2026-10-16):</b> each hub's keywords are organized Main (the campaign's Main Keywords) → up to 5 clusters (each named with a real researched search) → topics → products. One cluster can be marked the <b>main cluster</b> (the one most aligned with Main); it is listed first. Every product lives in exactly one keyword topic (its Topic ID) — products are no longer placed on Main itself. A product flagged as a ★ main offering stays in its topic and is also shown under Main: one record, one Product Research, counted once on the checklist (the Keywords section headers count it in both places).

<b>Database:</b> [Product Research](https://app.notion.com/p/6f7a8666944746b2ae98d41db0c4e419) — currently also holds <b>Strategy</b> records in the same table. Decided in Stage 3: Strategy gets its own dedicated database, separate from this one. Not yet built.

<toggle heading="h3">
Product research fields — shown in the product's own Research modal

| Field | Purpose |
| --- | --- |
| Customer | Target customer description |
| Niche | Niche definition |
| Pain Points | Customer pain points |
| Emotions | Emotional drivers |
| Solution | The solution being offered |
| Benefits | Key benefits |
| Unique Opportunity | Unserved opportunity in the niche (product-specific) |
| Transformation | Before/after outcome |
| Offer Structure | How the offer is packaged |
| Proof Points | Evidence/credibility |
| Objections | Anticipated objections |
</toggle>

<toggle heading="h3">
Modals in this stage

<b>Add to In Development</b> (<code>prodModal</code>) — Products tab, "+ Add Product" button

- Product — search existing or type a new name
- Campaign — optional, only shown when creating a new product; links it back to a campaign

<b>New Run</b> (<code>runModal</code>) — Products tab, per-product row, "+ New Run"

- Product (required) — the parent product this run belongs to
- Template Name (required)
- Format — Instagram or LinkedIn (the template's design format)
- Status — Not Started / Template Published / Listed on Etsy
- Price, Canva Edit Link, Published Template Link, Delivery File, Listing Copy, Etsy Listing URL
- Login — search/link the Etsy (or platform) login this run publishes through
- <i>This is the concrete built version of the "monetization pathway / productization" step Evan described — turning a Product into a sellable Etsy template/digital product. It's a second, parallel monetization channel that runs alongside the content pipeline (Title → Method → Asset → Platform), not a step inside it. Worth deciding whether it belongs conceptually inside Stage 2 as shown here, or as its own separate branch off Product.</i>

<b>Relation Modal — Products mode</b> (<code>relModal</code>) — Development tab, campaign row's Products field

- Search/link existing Products to a Campaign, or unlink them — shared generic modal, reused with different config for Methods (see Stage 5)
</toggle>

<b>Open questions</b>
</toggle>

<toggle heading="h2" color="orange">
Stage 3 — Strategy

Strategy uses Campaign + Product research (and sometimes Method) to build a <b>grouping of Titles sequenced as a growth plan aimed at one product.</b> It is product-centric, not campaign-wide.

<b>Correction — this stage is NOT unbuilt.</b> Earlier drafts of this page said no Strategy modal existed anywhere. That was wrong — checked the code directly and found a real, already-working Growth Strategy engine. Saying so plainly rather than quietly fixing it: <code>growthStrategyModal</code> exists and works, it's just on each campaign's own <b>microsite</b> (<code>microsites/<campaign>/index.html</code>), not on the central Hermes dashboard — so it never showed up while auditing the main <code>index.html</code>.

<b>What's actually there:</b> the microsite modal takes Product (select), a Strategy title (e.g. "Q3 TikTok Push"), Platform (free text), and Guidance (free text — e.g. "focus on beginner-friendly angles, avoid discount-driven hooks"). Generate calls <code>generateGrowthStrategy</code> in the worker, which writes a summary record to <b><code>GROWTH_STRATEGY_DB</code></b> (Strategy Name, Product, Campaign, Platform Override, Recommended Platforms, Status, Summary, Grouping Count) and then one row per grouping angle — e.g. "Behind the Scenes #1" — into <b><code>STRATEGY_SLOTS_DB</code></b> (Sequence, Angle, Method Name, Platform, Status Open/Filled, and eventually the real Title created to fill that slot). <code>listGrowthStrategies</code> feeds both the Product row's plans dropdown and a "Choose Strategy" dropdown elsewhere in the generation flow. This is a real, working implementation of exactly what this stage describes.

<b>Naming collision, worth being precise about — there are two different "Strategy" databases in the code:</b> (1) <b><code>STRATEGY_DB</code></b> (<code>6f7a8666...</code>) — the Product positioning table (Customer, Niche, Pain Points, Solution, Benefits, etc.) flagged in Stage 2 as currently sharing a table with Product Research, and what the grading engine reads for Strategy Fit scoring. (2) <b><code>GROWTH_STRATEGY_DB</code></b> + <b><code>STRATEGY_SLOTS_DB</code></b> — the sequencing/growth-plan system described in this stage. They are unrelated tables that both happen to be called "Strategy." Stage 2's open item about splitting the shared table is about database (1) and is unaffected by this correction — database (2) already has its own dedicated tables and doesn't need splitting.

<b>Decided:</b> Strategy is optional at every stage it touches — Product, Title, and Method. A Title, Product, or Method can be added independently of any Strategy. When a Strategy <i>is</i> chosen, it governs the sequencing/grouping for that record. When nothing is chosen, the record simply has no Strategy.

<b>Still open:</b> whether a cluster of independently-added, strategy-less Titles under one Product should ever get <i>auto-promoted</i> into a real Strategy record once there are enough of them (Evan floated this as a possibility — "independent adds sort of generate their own strategy as they move along" — but didn't commit to it). For now, the practical default is the "No Strategy" bucket described in Stage 4 below.

<b>Evan's own framing, worth keeping verbatim:</b> "It seems like it's a completely independent thing and it's almost strangely out of the flow or in the flow depending on how much it's being used... it's almost like a parallel." That matches the real system — Strategy isn't a mandatory link in the linear Idea→Campaign→Product→Title→Method→Asset→Platform chain, it's an optional parallel track a Product can route some (or none, or all) of its Titles through.

<b>Why Stage 3 is still the right numbered position, per Evan:</b> optional and parallel describes <i>whether</i> Strategy gets used for a given Title, not <i>when</i> it starts. When it is used, it's initiated at the Product stage — before any of that product's Titles exist — so it genuinely sits between Product research (Stage 2) and Title creation (Stage 4) in real sequence. Confirmed directly in the code too: <code>generateGrowthStrategy</code> takes a Product, not a Title, as its anchor.

<b>Why it's its own stage now:</b> strategy-linked titles were piling into the Development view and cluttering it, crowding out the independent one-off titles Evan actually wanted to add without going through a strategy. The fix is structural, not cosmetic — Strategy titles get their own section, separate from Development, and only move into Development when Evan chooses to build that piece out.

<b>Sets:</b> parent product · strategy title/name · platform (free text today) · guidance (free text) · generated grouping angles + sequence (<code>STRATEGY_SLOTS_DB</code>) · recommended platform/method per grouping (advisory)

<b>New decision — Post Types need their own database.</b> Evan thinks in post types — Digest, Behind the Scenes, List, etc. — and these aren't married to Method: the same post type can run on different platforms/methods, and one Strategy can call for a different mix of post types than another. Checked the code: this concept already exists, but only as a free-text string Claude invents fresh on every Growth Strategy generation call — no canonical list, no reuse, no consistency between one Strategy and the next. <code>generateTrafficMethodTitles</code>'s prompt literally asks Claude to invent "POST TYPE (the distinct content formats this platform actually supports — e.g. Carousel, Reel, Picture Post)" from scratch each time, and <code>STRATEGY_SLOTS_DB</code>'s Angle/Grouping fields just store whatever string came back (the code's own example comment, unprompted, is literally "Behind the Scenes #1" — one of Evan's own examples). <b>Correction, confirmed 2026-08-20:</b> <code>generateTrafficMethodTitles</code> has no live caller anywhere — grepped every campaign microsite, the central dash, and the productsites template; it's referenced only in code comments, never actually invoked from a button or UI action. Code's own dialogue-page notes (see the link at the top of this page) confirm this independently, listing it as a "removal candidate… not wired to pillar-writing." So Post Types don't even minimally exist in a working path today — this is worse than first documented here, not just unreconciled. <b>Decided:</b> this needs a real Post Types database — a controlled, reusable vocabulary, independent of Method, that Growth Strategy generation reads from instead of inventing labels each time.

<toggle heading="h3">
Modals in this stage

<b>New Growth Strategy</b> (<code>growthStrategyModal</code>) — lives on each campaign's own microsite, not the central dash app

- Product (select, shown when relevant)
- Strategy title (e.g. "Q3 TikTok Push")
- Platform (free text)
- Guidance (free text — steering instructions for the generated plan)
- <i>Generate calls </i><i><code>generateGrowthStrategy</code></i><i> → writes to </i><i><code>GROWTH_STRATEGY_DB</code></i><i> + one row per angle to </i><i><code>STRATEGY_SLOTS_DB</code></i><i>. No Post Type field yet — angles are free-text today, see the Post Types decision above.</i>
</toggle>

<b>Open questions</b>

- [ ] Should <code>growthStrategyModal</code> (or an equivalent) also exist on the central Hermes dashboard, not just per-campaign microsites? Right now Evan has to be on the specific campaign's own site to start a Growth Strategy.
- [ ] Method's early role here: during strategy generation, Claude may flag certain platforms as preferable for that product type. This is advisory only — Method attached later at the Title level can always override it. Confirm that's the intended precedence.
- [ ] Auto-promotion of strategy-less title clusters into a real Strategy — see "Still open" note above. Decide if/when this should happen, or drop it.
- [ ] Build the Post Types database — seed list to start: Digest, Behind the Scenes, List (Evan's own three examples so far). Decide what else belongs on the initial list.
- [ ] Decide where Post Type attaches as a real field once the DB exists: today it's implicit in a Strategy Slot's free-text Angle. Should it become a first-class field on the Strategy Slot, or also on Title/Asset directly — since Titles/Assets can exist with no Strategy at all, and would otherwise have no way to carry a Post Type of their own?
- [ ] <code>generateTrafficMethodTitles</code> and <code>generateGrowthStrategy</code>'s prompts need to be updated to pull from the new Post Types list instead of inventing labels freely, once it exists.
</toggle>

<toggle heading="h2" color="orange">
Stage 4 · Vector 3 — Content / Title Research → Title

Considers campaign, product, and strategy (if any), then produces a Title — pillar content that already satisfies sales, CTA, niche application, and Evan's own stake in the piece. This is where "packaging the idea" really starts, and where modal redesigns start rippling downstream if the fields here aren't fixed.

<b>Sets:</b> title (internal record name) · angle / POV · cohort · format · core idea · added guidelines (optional, feeds title-level research) · <b>Strategy (optional)</b>

<b>Modal lives here:</b> whatever form creates/edits a Title. Redesign freely once the field list above is fixed — the modal is just a skin over these fields.

<b>Decided — titles stand on their own (2026-10-16):</b> every title lives in one keyword topic (title Topic ID; placed from its product's topic) and has its own research — search intent, questions it answers, angle, who is searching — generated from that topic's keywords. Writers lead with the title's research; the product link is optional and only decides the offer / CTA and supplies the product research. Sync applies to titles: a title goes out of sync when it is placed, moved, or its topic's keywords change, and is back in sync when its research is generated or saved. Topics list both titles and products.

<b>Decided — browsing structure:</b> Titles are browsable as Product Stack → Product → Strategy (each named Strategy under that product, as its own group) → <b>No Strategy</b> (a catch-all group, always listed last, for every title added independently of a Strategy). This resolves the earlier open question about grouping.

<b>Decided — Title status, now three phases:</b> a title sits in <b>Development</b> before its pillar is written — asset generation stays blocked until the pillar exists, per the hard rule below. The moment the pillar is written, the title moves to <b>Publish</b> status — title status, not asset status. Per Evan, directly: Publish means "do the work of publishing from this pillar" — the logic, intent, and research of the post are done, but it still needs to be reshaped into assets. A title in Publish is "a working title that is not being developed." <b>Published</b> is the final phase — the title is completely done, nothing left in progress. (Still open: whether Published is auto-derived once every asset under the title is itself published, or something Evan sets by hand — not specified yet.) This resolves the open question below about what Publish status means as distinct from Development and from an asset's own Published state.

<b>Live bug, flagged 2026-08-20:</b> the app's Publish section currently shows plain headings labeled with a title's name, grouping that title's assets underneath — but the heading is just a label, not an actual Title record. It needs to become a real Title record that (a) still behaves as a collapsible header grouping its assets, and (b) links out to the asset-creation modal directly from the heading. Specified here; not yet sent to Code as a change request — see the process note at the top of this page for why. <b>Related precedent found in code:</b> one asset type already does something similar — the SEO Post path in <code>generateTitleAssets</code> creates its asset directly at Publish status and flips the source Title to Publish too, per <code>docs/methods-titles-assets.md</code>. Different trigger though (asset creation, not pillar-writing) and narrow to one asset type — worth Code's attention as a starting point when this gets built generally, not a ready-made solution.

<toggle heading="h3">
Modals in this stage

<b>Add Title</b> (<code>titleModal</code>) — the primary/fullest Title creation form

- Title — name
- Campaign — search existing
- Status — select: Development / Writing / Review / Approved / Publish / Done (6 options)
- <i>This 6-option list is one of three different Title-status lists found in the live app — see the flag under Open Questions below. Also: this modal has no Strategy field yet — needs one added per the "Sets" line above (optional, defaults to no strategy).</i>

<b>Add Development Title</b> (<code>quickTitleModal</code>) — Overview tab row, lightweight quick-add

- Title — name
- Grouping — free text (e.g. "Week 1", "Q2 batch")
- <i>No Campaign, Status, or Strategy field — creates a bare title that needs those attached separately.</i>

<b>Create Title from Saved Post</b> (<code>linkTitleModal</code>) — Links tab, the richest of the three Title-creation modals

- Idea / Title (required) — the seed idea, becomes the title
- Campaign — pick existing or type a new name to create it
- Method — pick existing or type a new name to create it
- Product — pick existing or type a new name to create it
- Description of content — prefilled from the saved post's summary
- Seed keywords
- Research instructions — for this specific idea: sources, angles, what to look for
- Research guidelines — optional, remembered per-device, sent with every research run (routing recommendations for Claude)
- Titles to create — 1 (save as-is) or 3/5/10 (AI generates that many distinct title variations honoring the instructions above)
- <i>This is the only Title modal that lets Method and Product be created inline alongside the Title itself — the other two require those to already exist. Also has no Strategy field yet.</i>

<b>Title Note</b> (<code>titleNoteModal</code>) — Overview tab, "Last 50 Development Titles" widget, 📝 button

- A persistent free-text note per title. Per the code's own comment: stored as a real Main TD database record, related to the title via TD's existing "Content" relation — not a new property on the title itself.

<b>Generate Title</b> (<code>ctsModal</code>) — the real, current title-creation flow, on the campaign's own <b>microsite</b>

- Product (optional), Strategy Slot (optional — a planned angle from that product's Growth Strategy), Strategy (optional — locked to the picked Slot's strategy, or pick directly for a one-off title still grouped under an overall strategy), Guidance (optional free text)
- <i>Its own code comment is explicit: this modal "replaces the old batch 'Generate Titles' modal and 'Add Idea' modal (both retired)" and states Method is deliberately NOT part of this flow — a title only gets its pillar content here, method-specific shaping happens later at Generate Assets. This is the closest thing to a real Strategy field on Title creation that this page has been asking for — it already exists, just not on the central dashboard's </i><i><code>titleModal</code></i><i>.</i>

<b>Quick Add Title</b> (<code>quickAddModal</code>) — microsite, the plain "+" next to Development Titles

- Title (required), Product (optional), Notes (optional — fed in as guidance when the pillar auto-writes on first Generate Assets run)
- <i>Per its own code comment: saves instantly at Status "Planning" with no AI call — pillar generation is deferred until Generate Assets first runs on this title, which writes the pillar itself if none exists and promotes Planning → Development. Replaced an older UX evan called "annoying."</i>
</toggle>

<b>Open questions</b>

- [ ] Central-dash <code>titleModal</code>/<code>quickTitleModal</code>/<code>linkTitleModal</code> above may be legacy — <code>ctsModal</code>'s own code comment says the flows it replaced were "retired." Confirm whether those three central-dash modals are still reachable/used at all, or should be removed.
- [ ] Titles must be added under an existing Product. Research cascade for a title = Campaign → Product → Title keywords + added guidelines.
- [ ] Titles can be added two ways: directly, or generated as part of a Strategy. (Strategy field itself still needs to be added to the Title modals — see above.)
- [ ] Title status — what's left: (1) does the no-pillar / pillar-written split inside Development need its own explicit flag (e.g. a "Pillar Written" checkbox) so asset generation can gate on that flag instead of inferring it from whether pillar text exists? (2) what triggers <b>Published</b> — every asset under the title being published itself, or a manual call by Evan? Also still unresolved: the live Content Strategy DB's \~9 status options (Planning, Development, Review, Publish, Published, Writing, Done, Approved, Explode, Pillar) vs. the <code>titleModal</code>'s 6-option select vs. whatever the three-phase model above maps onto.
- [ ] <b>Important distinction:</b> a Title record's name is an internal identifier only, for finding the record in the backend. It is NOT the publication title. Publication titles (the actual public-facing headline) live as Asset Fields (see Stage 6) and can be rewritten per platform for copywriting/SEO — never confuse the two.
</toggle>

<toggle heading="h2" color="orange">
Stage 5 · Vector 4 — Platform Method Research → Method

The narrowest, most divergence-permitted pass. Considers everything above it. A Method is not just platform formatting — it carries a growth strategy specific to that platform. One Title can carry multiple Methods; each one is a distinct decision, not a checkbox.

<b>Sets:</b> method type (Distribution / Research / Outreach / SEO / Paid / Community) · platform · platform growth strategy · asset-type / rubric reference

<b>Modal lives here:</b> whatever form attaches a Method to a Title, triggered from the "Create Asset" action on a Development-status title. Likely the single highest-churn modal in the system — worth locking first.

<toggle heading="h3">
Modals in this stage

<b>Method body editor</b> (<code>methodBodyModal</code>) — wherever a Method's description/body is opened for editing

- A single textarea — the Method's write-up (its strategy/instructions text). No structured fields; the whole Method is one free-text block here.

<b>Relation Modal — Methods mode</b> (<code>relModal</code>) — same shared modal as Stage 2's Products mode, reconfigured

- Search/link existing Methods to a Title, or unlink them

<b>Add Method</b> (<code>methodModal</code>) — microsite, simple search-or-create

- Method name only (search existing or type new)

<i>Correction — the Method-field gap below is specific to the central dash.</i> On the <b>microsite</b>, <code>genAssetsModal</code> ("Generate Assets from Title" — see Stage 6) DOES require Method — it's a required field there, "determines the asset type and generation path automatically." So the gap flagged just below is real for the central dash's <code>newAssetModal</code>/<code>assetGenModal</code>, but not for the microsite's real generation flow, which already does this correctly.

<i>Gap found in the live code, worth flagging directly:</i> neither <code>newAssetModal</code> nor <code>assetGenModal</code> (Stage 6, below) actually contains a <b>Method</b> field. Asset creation only captures Asset Type + Platform Name directly. That means, as built today, Method attachment happens as its own separate step (via the Relation Modal above, from the Title's Method relation) — it is not part of the "Create Asset" flow the way the paragraph above describes it. Either the modal is missing a field, or the conceptual description above needs updating to match what's actually built. This needs a decision, not an assumption.
</toggle>

<b>Open questions</b>

- [ ] Choosing a Method from the Create Asset modal is what instructs Claude to generate the Asset and write every Asset Field the target platform requires — copy fields (description, blurb, full content, hashtags, publication title) and media fields (image prompts, image uploads, banners). See Stage 6 — "Asset Field" is now the settled term for these.

- Image plates for offers and the hub are wordless images, generated from the Stage-1 Research Design section + Stage-2 Product Research. The art direction — register, subjects, light, palette, what to avoid — is written for maximum adherence from any image model, not tied to one. The headline is set afterward in Remotion (make-offer-still) in the hub's real fonts. Generated in-app via generateOfferImage, or manually via scripts/[grok-image.py](http://grok-image.py).

- [ ] A live website (microsite) counts as a "platform" too and is covered under Methods, not treated separately.
- [ ] Every method requires Claude to research that specific platform and build a dedicated workflow for populating it — both the fields required and the way the platform is meant to be used natively, not just filled in generically.
- [ ] See the Method-field gap flagged directly above — decide whether <code>newAssetModal</code>/<code>assetGenModal</code> should gain a Method field, or whether Method-to-Title linking via the Relation Modal is the intended permanent design.
</toggle>

<toggle heading="h2" color="orange">
Stage 6 — Asset

The packaged output for one Method — every field needed to populate that platform, written to serve both the original campaign intent and that platform's growth strategy at once. Today the rubric that shapes an asset exists in at least three places that disagree (Post Writer Platform Registry, Asset Types DB, per-campaign platform pages) plus a live grading/regeneration engine in the worker. That needs reconciling before this stage is really "locked."

<b>Sets:</b> asset content · asset type · status (Draft → Explode → Review → Approved → Published) · <b>Asset Fields</b> (see below)

<b>Decided — interviews & parent assets (2026-10-14):</b> Interviews are a content-writing input, downstream of product research and keyword alignment — never part of creating a product. A title's pillar is written from research. Each parent asset (by type) carries its own interview and is written from the pillar plus that interview. Child assets are written from their parent; an Own-tier child adds its own interview. Creating a child prompts its parent (and the parent's interview) if it doesn't exist.

<b>Decided — naming:</b> what was floated as "sub-assets" is now called <b>Asset Fields</b> — the individual pieces of content/media that make up one Asset (description, blurb, full body, hashtags, captions, SEO/publication title, image upload, multiple image uploads, Canva links, etc). The live <code>editAssetModal</code> code currently calls its container "Components" — that's a rename target for Code, not a real naming disagreement, now that the term is settled.

<b>Decided — purpose of the Asset Publish modal:</b> its whole point is to show every Asset Field for one asset in a single place, each one individually <b>copyable to clipboard</b>, so that one open tab can serve as the complete source for hand-publishing that asset — copy the caption, copy the hashtags, copy the image link, paste each into the target platform natively. This is the actual workflow, not just a nice-to-have. <i>Flagging a real gap:</i> the <code>editAssetModal</code> code read directly from the app does not currently show per-field copy buttons — it has an inline Title field, a Body textarea, a Login picker, and a dynamic "Components" container, but no visible copy-to-clipboard affordance on each field. The only copy button found anywhere in the asset flow is in <code>assetGenModal</code>'s Script stage, which copies the whole generated script as one blob, not per-field. Building real per-Asset-Field copy buttons into the Publish modal looks like an actual missing feature, not just a documentation gap.

<b>Decided — Published assets stay workable:</b> Publish/Published is not a frozen end state. Published assets stay listed and remain fully editable through the same Publish modal, because real publishing work keeps happening after the first push: new images get generated, hashtags get regenerated, an asset needs to be resynced or re-pushed, or part of the generation process needs to be rerun. The Publish modal has to be available for both Publish-status and Published-status assets for this reason.

<b>Modal lives here:</b> the Asset Publish modal (most likely <code>editAssetModal</code> in the current code, per the "Components" container — see naming note above) — shows every Asset Field, each copyable, for both unpublished and already-published assets alike.

<toggle heading="h3" color="purple">
Quality & voice checking — what's actually real in the code

Evan's own framing: a quality checker needs to be the last thing in line before an asset goes out, and there's supposed to be a personal voice filter too. Checked the live <code>worker.js</code> directly rather than trusting memory or Notion. Short answer: a real grading engine exists and does run — but only on some generation paths, not all — and what Evan is picturing as a "personal voice filter" is actually three separate, disconnected things in the real code, not one.

<b>1. The grading engine — real, automated, and it does gate output.</b> <code>GRADE_PASS_THRESHOLD = 7</code> (out of 10), <code>GRADE_MAX_ATTEMPTS = 3</code>. Every generated concept gets: a mechanical check in plain code (no em-dash, none of a fixed banned-word list — "unlock," "seamless," "game-changer," "delve into," etc. — that hard-caps the score at 5 if it fails, so a slick AI grade can never paper over a literal banned word), plus an AI grade scored 0-5 on Strategy Fit (does it serve the product's actual Strategy record, not just sound good) and 0-5 on Viral Form (does it clearly execute one of 7 named hook forms — Reverse Hook, Contrarian Claim, Specific Numbers, Curiosity Gap, Pattern Interrupt, Before/After, Social Proof). A concept scoring below 7, or failing the mechanical check, gets sent back for a targeted rewrite with the grader's specific fix instructions — up to 2 regenerate-and-regrade passes. If it still fails after 3 total attempts, <b>it's saved anyway, never silently dropped</b> — just tagged Status = "Needs Revision" instead of "Ready" so a human catches it.

- <i>New status field found, not previously flagged:</i> this writes to a Notion property literally called <b>Status</b> (Ready / Needs Revision), separate from <b>Asset Status</b> (Draft / Publish / Published) already flagged elsewhere on this page. That's a third status-style field on Assets, not two — worth folding into the reconciliation open question below.

<b>2. Coverage is partial — grading is wired into 5 of roughly 30 generation actions.</b> Confirmed by grep against every <code>generate*</code> action in the worker: <b>graded</b> — <code>generateTitleAssets</code> (the main multi-concept asset generator), <code>generateAvatarScript</code>, <code>generateTextVideoScript</code>, <code>generateExplainerScript</code>, <code>generateTshirtAsset</code>. <b>Not graded</b> — notably <code>generateCarouselPreview</code> (the actual carousel image generation), <code>generateVideo</code>, <code>generateImage</code> (raw media gen), <code>generateLoginAssets</code> (profile bios/headlines), <code>generateListingAsset</code>, <code>generateJobAsset</code>, <code>generateUpworkSearchAsset</code>, plus every pre-asset stage (title/strategy/keyword generation, where grading wouldn't obviously apply anyway since nothing publishable exists yet). So the honest read on "I'm not sure it's going in at the right place": it IS in the right place for the main text-concept generation path, but several real output-producing paths — carousel images chief among them — currently bypass it entirely.

- <i>Also:</i> grading only runs at initial generation. Editing an existing asset through the Publish modal, or regenerating just its images/hashtags later (see the "Published assets stay workable" note above), does not appear to re-trigger grading.

<b>3. "Personal voice filter" turns out to be three separate, unconnected systems — worth being precise about which is which:</b>

- <b><code>_content-governance.md</code></b> (<code>.claude/skills/_content-governance.md</code> in the repo) — a real, well-developed governance file. It defines the Campaign→Product→Strategy→Pillar→Asset sourcing discipline ("reshape, never re-invent" — named failure mode: two lossy reformulations in a row produce generic "too clever" copy) and a genuine voice-fit rule: when copy has to be trimmed to fit a space constraint, the trimmed line must still speak in the <i><b>customer's</b></i> voice/register (per the Strategy record's Customer/Emotions/Pain Points fields) — not describe a mechanism about them in the third person. This is customer-voice fit, not Evan's own personal voice.
- <b>Where governance actually reaches Claude:</b> only through the <code>buildSkillHandoffPrompt</code> action — the "Run \{skill\} in Claude" button for chat-only methods that have no in-worker renderer. It is fetched live from GitHub and bundled into that one handoff prompt. <b>It is not referenced anywhere in </b><b><code>generateTitleAssets</code></b><b>'s own prompt or in </b><b><code>gradeConcept</code></b><b>'s grading prompt</b> — the automated grading path checks Strategy Fit + Viral Form + mechanical hygiene, but never checks this governance file's specific voice-fit discipline. Two different quality mechanisms, not one, and they don't currently overlap.
- <b>Evan's actual personal-identity voice profile</b> — the "Evan Raymond" bio, credentials, Dan Koe-baseline tone rules, and its own separate banned-word/anti-AI checklist — lives entirely in the Cowork-side <code>voice-builder</code> skill, not anywhere in <code>worker.js</code>. It's real and detailed, but it only fires when Evan works directly with a Cowork or Code session using the <code>voice-builder</code>/<code>post-writer</code> skills (e.g. Trail Notes essays). Nothing in the dash app's automated Generate/grading pipeline calls it, references it, or knows it exists. If the intent is for assets generated from the dash app's buttons to be checked against Evan's own personal voice, that check does not happen anywhere in the current code — it's a gap, not a bug in something broken.
- <i>Also worth flagging:</i> the worker's <code>GRADE_BANNED_WORDS</code> list and the Cowork <code>voice-builder</code> skill's banned-word list overlap but aren't the same list (e.g. worker bans "seamless"/"supercharge", voice-builder bans "leverage"/"harness"/"synergy" — neither list is a superset of the other). Two lists doing similar jobs, drifted apart.
</toggle>

<toggle heading="h3">
Modals in this stage

<b>New Asset</b> (<code>newAssetModal</code>) — the core creation form

- Title (Content Strategy) — search which Title this asset belongs to
- Asset Title — name of this specific asset
- Asset Type — free-text/autocomplete (e.g. Post, Reel, Story)
- Platform Name — free-text (e.g. TikTok, Instagram)

<b>Generate Asset</b> (<code>assetGenModal</code>) — the actual AI-generation workhorse, two stages in one modal

- Stage 1 — Script: a Claude prompt textarea pre-filled from research, with Generate / Copy / Save / Regenerate actions
- Stage 2 — Media, branches by asset type:
  <p>
  — Video path (e.g. TikTok): Aspect Ratio (9:16 / 16:9 / 1:1), Duration (5s / 10s), Visual Prompt (auto-extracted, editable) → Generate Video (<code>generateKieVideo()</code>)
  </p>

  <p>
  — Carousel path: Image Prompt (one image per slide, editable) → Generate Images (<code>generateCarouselImages()</code>)
  </p>
- <i>This is the modal that actually calls Claude/Kie to write and generate the asset — the closest thing to "think of idea → have the system produce it" that exists in the app today.</i>

<b>Edit Asset / Asset Publish modal</b> (<code>editAssetModal</code>) — Asset Fields + login

- Asset Title — inline editable
- Body — main content textarea
- Login — search or create a login for this campaign, with a link out to the login's Notion record
- Components (→ to be relabeled <b>Asset Fields</b>) — a dynamic container of sub-fields (rendered per asset type)
- <i>Missing today, per the decision above: per-field copy-to-clipboard buttons on each Asset Field. Currently the closest thing available on this whole page's modals is </i><i><code>assetGenModal</code></i><i>'s single whole-script Copy button.</i>

<b>Duplicate Asset</b> (<code>dupAssetModal</code>) — clone an existing asset as a starting point

- Title
- Asset Status — select: Draft / Publish / Published (3 options)
- Type — select: Post / Video / Microsite / Email / Ad / Story / Reel / Article / Newsletter / Graphic (10 fixed options)
- Platform Name — free text
- Login — optional, search or create
- <i>Two inconsistencies confirmed directly in the code, worth deciding on together:</i> (1) Asset Status here is a 3-option select (Draft/Publish/Published), which disagrees with this stage's stated 5-state flow above (Draft → Explode → Review → Approved → Published) — the built dropdown is missing Explode and Review as selectable states. (2) Type here is a fixed 10-option dropdown, while <code>newAssetModal</code>'s Asset Type field above is free-text/autocomplete — two different input models for what should be the same property.

<b>Asset Files</b> (<code>assetFilesModal</code>) — image grid + multi-image upload

- A grid of already-uploaded images plus a file picker (multiple, images only) — one of the Asset Fields (multiple image uploads)

<b>Asset Design Link</b> (<code>assetDesignModal</code>) — single field

- Canva design URL — one of the Asset Fields (Canva links)

<b>Asset Overlay</b> (<code>assetOverlay</code>) — generic dynamic-body container used to show asset detail views; not a distinct field set of its own

<b>Generate Assets from Title</b> (<code>genAssetsModal</code>) — the real, current Method→Asset generation flow, on the <b>microsite</b> — supersedes the central-dash <code>newAssetModal</code>/<code>assetGenModal</code> pair above

- Idea/Title, Method (required — determines asset type and generation path automatically), method-specific conditional fields (presenter avatar for video methods; Career Avatar + Source URL for resume/Upwork methods; print-ready design upload + shirt colors for T-shirt/Printify methods), Shop/Brand Login (required for methods that publish to one specific store), Platform, Override/notes (free text — the only content-composition override left, everything else composes upstream), Research scope (Isolate title-only vs. Blend with campaign+product)
- <i>Confirmed in the code: </i><i><code>submitGenAssets()</code></i><i> calls the same </i><i><code>generateTitleAssets</code></i><i> worker action documented in the Quality & Voice Checking section above — so assets generated from this modal DO go through the grading gate, for every worker-native method. Chat-only methods with no worker renderer instead fall through to the skill-handoff prompt (which does pull in </i><i><code>_content-governance.md</code></i><i>).</i>

<b>Publish</b> (<code>publishAssetModal</code>) — the real Asset Publish modal, on the <b>microsite</b> — this is what Evan described: every field in one place, individually copyable

- Status (Publish/Published), Title, Platform Title (only auto-filled when the method calls for one), Design Link, Design File (upload), Product Link (with a live Printify/Etsy resync button), Thumbnail (upload), Hashtags, Caption, Post Body (read-only mirror of the asset's Body, copies as real rich text — headings/paragraphs/lists — not literal markdown), plus for listing-type assets: Listing Photos (multi-upload, required before Published), Etsy Tags, Craigslist Listing, Facebook Marketplace Listing (both compressed from the Etsy copy, not written independently), and for T-shirt assets: Printify color/size grid, Create/Update Printify Product buttons, DALL-E Prompt
- <i>Every text field has its own 📋 copy-to-clipboard button. This resolves the gap flagged earlier in this stage — the central-dash </i><i><code>editAssetModal</code></i><i> has no per-field copy buttons, but this microsite modal already does exactly what was described as missing. The "Components"/"Asset Fields" naming question is moot here too — this modal just lists the real fields directly by name.</i>

<b>Asset Body (view)</b> (<code>assetBodyModal</code>) — microsite, read-only view for text-only deliverables (resume/cover letter/Upwork proposal)

- Body text (read-only), Copy button, link out to Notion

<b>Visual Brief — Setup</b> (<code>visualBriefModal</code>) — microsite, 🎨 button on a carousel/text-video asset row

- Global Design Spec (select — which reusable branding record populates design defaults), Growth Strategy Context (optional — the strategic purpose ChatGPT should design toward), Guidelines for ChatGPT (optional, treated as immutable for this one asset)

<b>Assemble</b> (<code>assembleModal</code>) — microsite, 🧷 button on a carousel/text-video asset row

- Override/Additional Guidelines (optional), Publishing Date (optional), or an alternate path: upload finished slide PNGs directly from ChatGPT (auto-order-detected from filename), skipping the Worker's own CSS render entirely

<b>Edit Script</b> (<code>scriptModal</code>) — microsite, edits a voiceover script asset

- Script body (textarea), saved directly to Notion — feeds the Render Video modal below

<b>Generate Video</b> (<code>videoGenModal</code>) — microsite, 🎬 button on a script asset row

- Sample Image (optional upload — presenter/style/background reference), Design Guidelines (optional free text)

<b>Render Video</b> (<code>renderModal</code>) — microsite

- Voiceover Script, Voice ID (ElevenLabs), Caption Style Spec (JSON), Voice Settings (JSON, incl. an optional <code>masterVoicePrompt</code>) — Save Settings or Copy Command (a PowerShell render command)

<b>Background Image</b> (<code>imageModal</code>) — microsite

- Image Prompt (editable, then Copy & Open ChatGPT), Save Path, Actual saved path, Image Style DNA (pasted back from ChatGPT) — a manual ChatGPT-image-generation workflow, not automated end-to-end

<b>Campaign Design System</b> (<code>cdsModal</code>) — microsite, 🧬 button next to the campaign's Design field

- Shared design defaults (created once, never auto-updated by generation) plus each asset's own per-asset resolved design, promotable back to the shared defaults explicitly
</toggle>

<b>Open questions</b>

- [ ] Ownership is strictly 1:1 — every Asset belongs to exactly one parent Title. No asset is shared across titles.
- [ ] Assets carry "publish status" until every Asset Field <i>required by that asset's specific method/platform</i> is filled — not every possible field, just the ones that method actually needs.
- [ ] Build the per-Asset-Field copy-to-clipboard buttons into the Publish modal — see the gap flagged above. This is the actual missing piece, not the naming.
- [ ] Relabel <code>editAssetModal</code>'s "Components" container to "Asset Fields" in the code, to match the settled term.
- [ ] Reconcile the Asset Status option list (see <code>dupAssetModal</code> flag above) so every modal that sets status uses the same 5 (or however many are actually needed) states.
- [ ] Reconcile the Asset Type input model — fixed dropdown (<code>dupAssetModal</code>) vs. free-text/autocomplete (<code>newAssetModal</code>) — pick one.
- [ ] Decide whether grading should be extended to the ungraded generation paths (carousel images first — that's the biggest gap) or whether some of those are intentionally exempt.
- [ ] Decide whether <code>_content-governance.md</code>'s customer-voice-fit check should be folded into <code>gradeConcept</code>'s automated grading prompt, so it actually runs on every graded generation instead of only reaching Claude through the manual skill-handoff button.
- [ ] Decide whether Evan's own personal-voice profile (Cowork's <code>voice-builder</code> skill) should ever apply to dash-app-generated assets, and if so, how it would reach the worker (it currently can't — the worker has no access to Cowork-side skill files). If personal-voice checking is only meant for hand-written content (Trail Notes, LinkedIn thought-leadership), say so explicitly here so it stops looking like a gap.
- [ ] Reconcile the two banned-word lists (<code>GRADE_BANNED_WORDS</code> in the worker vs. <code>voice-builder</code>'s list) — merge, or keep separate on purpose and document why.
- [ ] Third Asset status field found: <b>Status</b> (Ready/Needs Revision, set by grading) alongside <b>Asset Status</b> (Draft/Publish/Published) — fold into the status-reconciliation question above.
</toggle>

<toggle heading="h2">
Stage 7 — Platform (Publish) / Logins

The login-matrix instance — same platform type, different account per campaign. Requires an Active login before anything can publish. LinkedIn / Instagram / YouTube have a real API path ([upload-post.com](http://upload-post.com) via the Hermes worker). Beehiiv needs its own API integration. Substack and Reddit stay manual — no public posting API exists for either.

<b>Sets:</b> login status · published URL · published date

<toggle heading="h3">
Modals in this stage

<b>New Platform</b> (<code>newPlatformModal</code>) — Platforms tab, "+ New Platform" button

- Name only — creates the platform <i>type</i> (e.g. "LinkedIn"), not an individual login/account

<b>Login Cell</b> (<code>loginCellModal</code>) — Platforms tab, click a cell in the Campaign × Platform matrix

- Either "+ Create new" (Name, Category \[Personal/Company Page/Client/Shared/Affiliate\], Status \[Planning/Active/Paused/Inactive\], Username, Account URL) or "↗ Link existing" to reuse a login already created elsewhere in the matrix for this same cell

<b>Edit Login</b> (<code>loginEditModal</code>) — the fullest login editor, opened from an existing login

- Name, Platform (select), Category, Status, Username, Account URL — same core fields as Login Cell
- Headline, Bio — profile-level fields, used for platforms where the login itself carries a public profile
- SM Accounts — chip list, shown only when relevant (<code>leSmAccountSection</code>)
- ↗ Notion link — jumps to the underlying Notion record
- Delete — removes the login

<b>Product Listing Login</b> (<code>prodListingModal</code>) — Products tab, per-run listing

- Link-existing only, no create-new here — attaches an existing Login to a Product's Etsy/marketplace listing (the Login field referenced in Stage 2's New Run modal)

<b>Campaign Notes</b> (<code>platNotesModal</code>) — Platforms tab, matrix cell

- Free-text notes field per Campaign × Platform cell — operational notes about that specific login/platform pairing, separate from the login's own Bio/Headline fields

<b>Add Login</b> (<code>loginModal</code>) — microsite version

- Name, Platform (search or create), Category, Status, Username, Account URL — same core shape as central-dash <code>loginCellModal</code>

<b>Edit Login</b> (<code>loginEditModal</code> — microsite version, same id as the central-dash one but far richer)

- Everything the central-dash version has, plus: Content Length (Long form / Short form checkboxes), Title (profile/publication title), Headline, a <b>Generate Assets</b> button that writes bio + profile picture (+ banner, if the platform uses one) from the campaign's product/CTA/message and the platform's character-limit/content rules, Profile Pic Brief + Banner Brief (free text guiding that generation), Picture (real uploaded avatar image), Banner Image, Files (documents/assets attached to this login), Linked Assets (platform-specific content published under this login), and a direct Notion link
- <i>This is the real, current login editor — noticeably more complete than the central dash's version documented above (no Bio/Picture/Banner/Files/Linked-Assets there). Worth deciding whether the central-dash </i><i><code>loginEditModal</code></i><i> is now a stripped-down duplicate that should just deep-link to this one instead.</i>
</toggle>

<b>Open questions</b>

- [ ] Logins are instances of Platforms, named as campaign-platform (e.g. trail-notes-substack). Each login carries a Notes field with a coded shorthand for username/email/password — never the real credentials — that Evan reads mnemonically.
- [ ] To automate publishing for real, actual credentials need secure storage somewhere, building on top of (not replacing) this shorthand Logins system.
</toggle>

---

<callout icon="🧰" color="gray_bg">
<b>Utility modals — used across multiple stages, not specific to one:</b>

- <b>Grouping Modal</b> (<code>grpModal</code>) — generic add/search/select for grouping tags, reused by both New Campaign (Stage 0) and Add Development Title (Stage 4)
- <b>✦ Ask Claude</b> (<code>claudeModal</code>) — a free-form prompt box callable from many rows across the app; not stage-specific by design
- <b>Add Prompt</b> (<code>promptModal</code>) — Tools tab; Label, Tag, Prompt Text — manages a reusable prompt library, not a pipeline stage itself
- <b>New To Do Item</b> (<code>addTdModal</code>) and <b>Edit TD</b> (<code>siteTdEditModal</code>) — TD tab's generic task list, unrelated to any specific pipeline stage
</callout>

<callout icon="🚫" color="gray_bg">
<b>Explicitly out of scope for this inventory</b> — modals belonging to other features bolted onto the same dash app, not part of the content pipeline: <code>tradeModal</code>, <code>emailModal</code>, <code>domainModal</code>, <code>gaccModal</code>, <code>smAccModal</code> (Trades/Domains tabs); <code>resumeModal</code>, <code>editResumeModal</code>, <code>workExpModal</code>, <code>jobBoardModal</code>, <code>educationModal</code>, <code>skillModal</code> (résumé/job-search tooling); <code>characterArcModal</code>, <code>careerAvatarModal</code>, <code>dailyStatusModal</code>, <code>scrMetricModal</code> (a separate household/personal-tracking feature). Flagging so the scoping choice is visible rather than silently made — say if any of these actually should be folded into this contract.
</callout>

<callout icon="🧩" color="gray_bg">
The three sections below were added in this pass but haven't been placed in the numbered contract yet — they're a different category (what happens around and after content ships) rather than the idea → asset → publish cascade above. Worth deciding: fold them into this same page as Stages 8–10, or give post-publish operations (tracking, outreach, client management) their own contract page so this one stays focused on content production. Formatting fixed either way; placement is still open.
</callout>

<toggle heading="h3">
Tracking & Interaction

Currently leaning on Go High Level, researching alternatives. Covers:

- [ ] Voice reception
- [ ] Automated text/chat bots
- [ ] Social media commenting
- [ ] Email drip
</toggle>

<toggle heading="h3">
Outreach

- [ ] Scraping the web for cold business leads + lead audits
- [ ] LinkedIn outreach
- [ ] Creator outreach (collabs and PR placement)
</toggle>

<toggle heading="h3">
Intake, Onboarding & Client Management

- [ ] Onboarding processes
- [ ] Forms and contracts
- [ ] Meeting scheduling
- [ ] Billing
</toggle>

---

<toggle heading="h2">
Modals

Working master list — every modal in the app relevant to the content pipeline, flattened into one place regardless of stage, with its trigger location, fields, and a proposed stage tag. Edit this list directly. Once it's settled, the plan is to pour any changes back up into the per-stage sections above so the two stay in sync — until then, treat this list as the one to trust if it ever disagrees with a stage section above.

<b>Two apps, not one:</b> "Central Dash" below means <code>cabuzzard.github.io/dash/index.html</code> — cross-campaign management. "Microsite" means <code>cabuzzard.github.io/dash/microsites/<campaign>/index.html</code> — identical template across all 35 campaigns, where the real per-campaign pipeline work happens. See the correction callout near the top of this page.

<toggle heading="h3">
Microsite (per-campaign) — the real pipeline UI

<b>Add Product</b> (<code>productModal</code>) → Stage 2 — Product name, Product Stack (search/create), Description

<b>Product Stack</b> (<code>stackEditModal</code>) → Stage 2 — set/change an existing product's stack

<b>New Growth Strategy</b> (<code>growthStrategyModal</code>) → Stage 3 — Product, Title (optional), Platform Focus (optional), Guidance (optional)

<b>View/Edit Growth Strategy</b> (<code>viewStrategyModal</code>) → Stage 3 — Strategy Name, Status, Summary, Full Strategy body

<b>Generate Title</b> (<code>ctsModal</code>) → Stage 4 — Product (optional), Strategy Slot (optional), Strategy (optional), Guidance (optional). Replaced the old batch Generate Titles + Add Idea modals per its own code comment.

<b>Quick Add Title</b> (<code>quickAddModal</code>) → Stage 4 — Title, Product (optional), Notes (optional, becomes pillar-generation guidance)

<b>Add Method</b> (<code>methodModal</code>) → Stage 5 — Method name (search or create)

<b>Generate Assets from Title</b> (<code>genAssetsModal</code>) → Stage 5/6 — Title, Method (required), method-specific conditional fields (avatar/career-avatar/T-shirt design), Shop/Brand Login, Platform, Override notes, Research scope. Calls the same graded <code>generateTitleAssets</code> action documented in Stage 6's Quality & Voice Checking section.

<b>Publish</b> (<code>publishAssetModal</code>) → Stage 6 — every asset field (Title, Platform Title, Design Link/File, Product Link, Thumbnail, Hashtags, Caption, Post Body, plus listing/T-shirt-specific fields), each with its own copy-to-clipboard button. This is the real "all fields in one copyable place" Publish modal.

<b>Asset Body (view)</b> (<code>assetBodyModal</code>) → Stage 6 — read-only text view for resume/cover-letter/proposal assets

<b>Visual Brief — Setup</b> (<code>visualBriefModal</code>) → Stage 6 — Design Spec, Growth Strategy Context, Guidelines for ChatGPT

<b>Assemble</b> (<code>assembleModal</code>) → Stage 6 — Override guidelines, Publishing Date, or direct slide-PNG upload from ChatGPT

<b>Edit Script</b> (<code>scriptModal</code>) → Stage 6 — voiceover script body

<b>Generate Video</b> (<code>videoGenModal</code>) → Stage 6 — Sample Image (optional), Design Guidelines (optional)

<b>Render Video</b> (<code>renderModal</code>) → Stage 6 — Script, Voice ID, Caption Style Spec (JSON), Voice Settings (JSON)

<b>Background Image</b> (<code>imageModal</code>) → Stage 6 — Image Prompt, Save Path, Actual Path, Image Style DNA

<b>Campaign Design System</b> (<code>cdsModal</code>) → Stage 6 — shared + per-asset resolved design

<b>Add Login</b> (<code>loginModal</code>) → Stage 7 — Name, Platform, Category, Status, Username, Account URL

<b>Edit Login</b> (<code>loginEditModal</code>, microsite version) → Stage 7 — everything the central-dash version has, plus Bio, Profile Pic/Banner Briefs, a Generate Assets button, Picture/Banner uploads, Files, Linked Assets, Content Length

<b>Change Status</b> (<code>statusModal</code>) — utility — generic status-option grid, used across record types on the microsite

<b>Set Strategy</b> (<code>titleStrategyModal</code>) — per Development title row — attach/change which Strategy a title belongs to after creation (select from that product's strategies)

<b>Edit</b> (<code>editModal</code>) — utility — generic single-textarea editor (title/hint/textarea/save-to-Notion), reused across many record types — microsite equivalent of the central-dash's <code>methodBodyModal</code>/<code>kmModal</code>/etc. pattern

<b>Add Task</b> (<code>tdModal</code>) — utility — campaign-scoped task, created in Main TD and linked to this campaign

<b>Trend Scan</b> (<code>trendScanModal</code>) — 📈 on a Development title row — read-only Etsy trend scan for that title's keywords, then either generate a T-shirt asset from it or spin off new trend-grounded title ideas

<b>SM Posts — Run Research</b> (<code>smPromptModal</code>) — Keywords (one per line/comma-separated) — scrapes TikTok+YouTube trends, generates 5 draft script ideas

<b>Generate Field</b> (<code>fieldResearchModal</code>) — generic — an editable AI prompt run on demand for a specific field, reused wherever a single field needs its own one-off generation trigger
</toggle>

<toggle heading="h3">
Campaign / Idea

<b>New Campaign</b> (<code>newCampaignModal</code>) — Development tab, "+ New Campaign" button → Stage 0

- Name, Site (6-option select), Grouping

<b>Edit Campaign Name</b> (<code>nameModal</code>) — Development tab, campaign title → Stage 0

- Name

<b>Edit Site</b> (<code>editSiteModal</code>) — Development tab, campaign row → Stage 0

- Site name (dropdown)

<b>Analyze Saved Post</b> (<code>analyzeModal</code>) — Links tab → Stage 0 (intake, deprioritized)

- Additional instructions (optional), Run Analysis (cross-references Methods/Strategy/Research, recommendation only)

<b>Add Creator</b> (<code>addCreatorModal</code>) — Links tab → Stage 0 (intake, deprioritized), writes to Stage 1

- Campaigns (multi-select, existing only)
</toggle>

<toggle heading="h3">
Campaign Research

<b>Key Message</b> (<code>kmModal</code>) — Development tab, campaign row → Stage 1

- Key Message (textarea)

<b>Campaign TD Note</b> (<code>campTdModal</code>) — Development tab, campaign row → Stage 1

- Note (textarea)

<b>Add TD Item, campaign-scoped</b> (<code>addCampTdModal</code>) — Development tab, campaign row → Stage 1

- Title
</toggle>

<toggle heading="h3">
Product Research

<b>Add to In Development</b> (<code>prodModal</code>) — Products tab, "+ Add Product" → Stage 2

- Product (search/create), Campaign (optional, new only)

<b>New Run</b> (<code>runModal</code>) — Products tab, per-product row → Stage 2

- Product (required), Template Name (required), Format (Instagram/LinkedIn), Status (Not Started/Template Published/Listed on Etsy), Price, Canva Edit Link, Published Template Link, Delivery File, Listing Copy, Etsy Listing URL, Login

<b>Relation Modal — Products mode</b> (<code>relModal</code>) — Development tab, campaign row → Stage 2

- Search/link existing Products (shared modal, also used in Methods mode — see below)
</toggle>

<toggle heading="h3">
Strategy

<b>New Growth Strategy</b> (<code>growthStrategyModal</code>) — lives on each campaign's own microsite (not the central dash app) → Stage 3

- Product (select), Strategy title, Platform (free text), Guidance (free text)
- <i>Calls </i><i><code>generateGrowthStrategy</code></i><i>. Writes </i><i><code>GROWTH_STRATEGY_DB</code></i><i> + </i><i><code>STRATEGY_SLOTS_DB</code></i><i> (one row per grouping angle, e.g. "Behind the Scenes #1"). No Post Type field yet — angles are free text pending the new Post Types database (see Stage 3).</i>
</toggle>

<toggle heading="h3">
Title

<b>Add Title</b> (<code>titleModal</code>) — primary Title creation form → Stage 4

- Title, Campaign (search), Status (Development/Writing/Review/Approved/Publish/Done)
- <i>Needs a Strategy field added (optional) — not present yet.</i>

<b>Add Development Title</b> (<code>quickTitleModal</code>) — Overview tab row, quick-add → Stage 4

- Title, Grouping (free text)

<b>Create Title from Saved Post</b> (<code>linkTitleModal</code>) — Links tab → Stage 4

- Idea/Title (required), Campaign (pick or create), Method (pick or create), Product (pick or create), Description (prefilled), Seed keywords, Research instructions, Research guidelines (per-device persisted), Titles to create (1/3/5/10)
- <i>Needs a Strategy field added (optional) — not present yet.</i>

<b>Title Note</b> (<code>titleNoteModal</code>) — Overview tab, Last 50 Development Titles widget → Stage 4

- Note (textarea, stored as a Main TD record via TD's Content relation)
</toggle>

<toggle heading="h3">
Method

<b>Method body editor</b> (<code>methodBodyModal</code>) — wherever a Method's body is opened → Stage 5

- Body (single textarea, free text)

<b>Relation Modal — Methods mode</b> (<code>relModal</code>) — same shared modal as Products mode → Stage 5

- Search/link existing Methods to a Title
</toggle>

<toggle heading="h3">
Asset

<b>New Asset</b> (<code>newAssetModal</code>) — core creation form → Stage 6

- Title (Content Strategy search), Asset Title, Asset Type (free-text/autocomplete), Platform Name (free-text)

<b>Generate Asset</b> (<code>assetGenModal</code>) — AI-generation workhorse, 2-stage → Stage 6

- Stage 1 Script: Claude Prompt (pre-filled), Generate/Copy/Save/Regenerate
- Stage 2 Media — Video path: Aspect Ratio, Duration, Visual Prompt → Generate Video. Carousel path: Image Prompt → Generate Images

<b>Edit Asset / Asset Publish modal</b> (<code>editAssetModal</code>) — Asset Fields + login → Stage 6

- Asset Title, Body, Login (search/create), Components/Asset Fields (dynamic container)
- <i>Needs per-Asset-Field copy-to-clipboard buttons added — not present yet. "Components" to be relabeled "Asset Fields."</i>

<b>Duplicate Asset</b> (<code>dupAssetModal</code>) — clone existing asset → Stage 6

- Title, Asset Status (Draft/Publish/Published — 3 options), Type (10 fixed options), Platform Name, Login (optional)
- <i>Status list and Type input model both disagree with </i><i><code>newAssetModal</code></i><i> — needs reconciling.</i>

<b>Asset Files</b> (<code>assetFilesModal</code>) — image grid + multi-upload → Stage 6

- Image grid, multi-file picker (images only)

<b>Asset Design Link</b> (<code>assetDesignModal</code>) — single field → Stage 6

- Canva design URL

<b>Asset Overlay</b> (<code>assetOverlay</code>) — generic dynamic-body container → Stage 6

- No fixed fields of its own
</toggle>

<toggle heading="h3">
Platform / Login

<b>New Platform</b> (<code>newPlatformModal</code>) — Platforms tab → Stage 7

- Name

<b>Login Cell</b> (<code>loginCellModal</code>) — Platforms tab, matrix cell → Stage 7

- Create: Name, Category, Status, Username, Account URL. Or Link existing.

<b>Edit Login</b> (<code>loginEditModal</code>) — fullest login editor → Stage 7

- Name, Platform, Category, Status, Username, Account URL, Headline, Bio, SM Accounts (chips), Notion link, Delete

<b>Product Listing Login</b> (<code>prodListingModal</code>) — Products tab, per-run listing → Stage 7 (linked from Stage 2)

- Link-existing only

<b>Campaign Notes</b> (<code>platNotesModal</code>) — Platforms tab, matrix cell → Stage 7

- Notes (textarea)
</toggle>

<toggle heading="h3">
Utility — not stage-specific

<b>Grouping Modal</b> (<code>grpModal</code>) — shared by New Campaign + Add Development Title

- Add/search/select grouping tags

<b>✦ Ask Claude</b> (<code>claudeModal</code>) — callable from many rows

- Prompt (free text)

<b>Add Prompt</b> (<code>promptModal</code>) — Tools tab, prompt library

- Label, Tag, Prompt Text

<b>New To Do Item</b> (<code>addTdModal</code>) — TD tab

- Title, Grouping (Get/Daily Content/Daily Household/Trading)

<b>Edit TD</b> (<code>siteTdEditModal</code>) — single-field TD title edit

- Title

<b>Edit Main TD</b> (<code>tdModal</code>) — search & link existing todos to a record

- Search & add todos, Linked list
</toggle>

<toggle heading="h3">
Explicitly excluded from this list

Same scoping as the rest of this page: <code>tradeModal</code>, <code>emailModal</code>, <code>domainModal</code>, <code>gaccModal</code>, <code>smAccModal</code>, <code>resumeModal</code>, <code>editResumeModal</code>, <code>workExpModal</code>, <code>jobBoardModal</code>, <code>educationModal</code>, <code>skillModal</code>, <code>characterArcModal</code>, <code>careerAvatarModal</code>, <code>dailyStatusModal</code>, <code>scrMetricModal</code>, <code>driveModal</code>, <code>editDriveModal</code> — household/trading/resume/job-board/drive features bolted onto the same app, not part of the content pipeline.
</toggle>
</toggle>

---

<i>Companion file: a standalone styled version of this page (matching the dash app's dark theme) was also generated for possible inclusion in the dash app itself — ask Claude if you want it regenerated from this page's latest content.</i>

## Developing Methods and Assets

The Flow (v1) is the structure: how information moves from idea to keyword to topic to title, how the pillar is written to the title, and how assets are produced through Method → Strategy. The Flow does not carry per-asset-type detail — which fields an asset must have, their formats and limits, what a writer reads before writing. That detail lives one layer down, in contracts.

A contract is the enforceable specification of one method. It lives in exactly one place: the method's row in the Current Methods table, which carries three fields for this purpose — contract (the field-by-field spec the written asset must satisfy), inputs (what is assembled before writing: pillar, product research and facts, title research, hub audience and voice, a finished interview where one exists), and mapped (whether the method is cleared for machine writing). The Methods DB record holds the method's recipe in prose; the Current Methods row holds its contract. The worker reads the contract from the row at the moment of writing — every writer (Claude, Buzz, Codex, the dash) gets the same contract, because there is one copy and it is read fresh, never remembered.

The lifecycle of a method or asset type:

Ideate. New methods, asset forms, and changes are developed in draft space — worksheets, sessions, documents. Drafts are proposals. No draft is authority, however finished it looks. (Claude ideates; Buzz enforces; Evan approves.)

Draft the contract. The method's recipe is written (Methods DB) and its contract + inputs are drafted in the Current Methods row's format, field by field, against what actually consumes the asset (the hub renderer, the platform, the modal).

Evan approves the wording. Nothing is marked mapped before his yes.

Register. The recipe lands in the Methods DB; the contract and inputs land in the Current Methods row; mapped is set to yes. This is the port from draft to authority.

Enforce. From registration on, the worker writes that asset type only through its contract. A method with no contract, no inputs, or mapped not set to yes is refused by the writing process — the refusal is the system working, not an error to route around. The legacy/direct path may be used only when Evan explicitly says so for that case.

Verify. Written assets are read back and spot-checked against the contract (fields present, limits held, live rendering correct) before the work is called done.

Changing a contract follows the same door: draft the change, Evan approves, edit the row, note it in the port log. A session never edits a contract or flips mapped on its own initiative.

Known boundary: the contract governs writes that go through the worker's writing process. Direct edits in Notion bypass it. That gap is recorded here deliberately; closing it (full enforcement on every write path) is a separate, later decision.

## Definitions

In the hub. A record is in a hub if and only if it is placed in the Keywords section of that hub's Content Hubs 2 card (under one of its clusters/topics). That section is the hub's roster — the only one. Adding a record there puts it in the hub's information tree; deleting it there takes it out.

Membership ≠ publication. Membership (on the roster) and publication (Published status, visible on the live hub site) are separate states, in that order. A member may remain unpublished indefinitely. A non-member may never be published to the hub.

Bookkeeping is not membership. A Campaign relation, a Topic ID, a status, an asset link, or appearance in any feed or list does not make a record part of a hub. When bookkeeping and the roster disagree, the roster wins and the disagreement is flagged, never silently reconciled.

Hub page. A hub page is built from the assets in its Hub cohort; each section asset writes text into the page's named slots, and deploying writes text only, never markup. <i>(Approved by Evan, Nov 23, 2026.)</i>

## The Entities — Authority and Development

<i>Settled Oct 22, 2026. This section names every entity in the system, what it is, and whether it is authority. On any conflict about what a thing is, this section governs.</i>

### The rules

- <b>All authority is followed, always.</b>
- <b>Claude never edits the authority</b> — no AI session does — except the Methods DB recipes, which Claude keeps in step with the Worksheet under the Method work rule below. Changes to authority are worked out in the Worksheet and committed by Evan; the governance gate enforces this for the worker tables (writes require Evan's unlock).
- <b>Claude works out changes to method and asset flow in the Worksheet. There is only one Worksheet.</b>
- <b>Consultation order, always:</b> the method contract first, then the Worksheet. The contract wins any conflict.
- <b>A contract holds field spec only</b> — fields, limits, inputs. Procedure (the write sequence, interview handling, the publishing flow) is method-level: it is developed in the Worksheet and committed to the method's recipe in the Methods DB by Claude under the Method work rule below. Procedure never goes in a contract.

<b>Method work — Claude.</b> One worksheet — the Current Methods table — manages all method → asset flow. Every method → asset decision is made in the worksheet first. Claude keeps the Methods DB recipes in step with the worksheet: worksheet first, then the matching recipe page, so the two never disagree. Recipe editing is Claude's standing job; it needs no per-edit approval. Cells stay clean: the contract cell holds fields, limits and format only; the inputs cell holds the source list only; procedure lives in the worksheet's notes rows and in the recipe page — never in contract or inputs cells. This access is bounded: Claude does not edit the Graph, the Registry, or this page. Flow and strategy changes still require Evan's approval through the port checklist. Buzz verifies worksheet ↔ recipe agreement by read-back and surfaces disagreements to Evan.

### The authority

1. <b>The Graph</b> — the Information Flow graph (Information Flow tab; <code>worker/spec/flow.json</code> in the dash repo, bundled into the worker at deploy). The governing graph of how information is created and saved; authority over the whole system. It is not a worksheet.
2. <b>The Contract</b> — this page, the Information Flow Contract: the prose constitution — definitions, this entity layout, the lifecycle, and the rules.
3. <b>Method contracts</b> — the contract / inputs / mapped cells of the Current Methods table: the writing registry of record. One row per asset type, with its method, parent, hub section, and interview tier. The writer (writeAsset) reads the contract and inputs from the row; a method whose mapped is not yes is refused. The Content Hubs 2 checklist syncs to this table both ways.
4. <b>The Methods DB</b> — the recipes: each method's procedure, descriptive and instructive. The authority for how a method executes.
5. <b>The Registry</b> — the hub registry and the Keywords sections of the Content Hubs 2 cards: the authority for keyword strategy and for hub membership (the roster).

### The development space

6. <b>The Worksheet</b> — the <b>Current Methods table</b> (the Current Methods section of the Information Flow tab; worker KV <code>infoflow:table:currentmethods</code>). The ONE worksheet for method → asset flow. Claude works out changes to method and asset flow here and presents them for Evan's approval; a change is committed only when Evan saves it under governance unlock. The Worksheet and the method contracts share one table by design: the table's committed cells are authority; its working surface is development.

### Not authority — do not consult as such

7. <b>Sub-asset Matrix</b> (<code>infoflow:table:subassetmatrix</code>) — a legacy table. Its fields were merged into Current Methods as the "fields (from Sub-asset Matrix)" column. The table itself remains as a remnant; it is not a second flow sheet.
8. <b>The 📂 Worksheets dropdown artifacts</b> — archives and idea backlogs, not worksheets: Checklist Assets, Worksheet (10-08) and Master (09-12) are archives already merged into Current Methods; "📝 Worksheet" holds topical post ideas and interviews; "Hub strategy ideas" and "Method pipeline grid" are idea backlogs. The dropdown itself states that the working worksheet is Current Methods (Information Flow tab).
9. <b>The Digest</b> — a compiled view rendered from the Graph and the registries. Prose rendered from a source is a filtered view, never a source; on conflict, the Graph wins.
10. <b>The records</b> — titles, products, assets, and research in Notion are the work and the inputs that the authority governs; outputs are Notion and the publishing platforms. Records are not process authority.

### Correction — the Worksheet is not locked; "contract" terminology (Oct 22, 2026)

<i>This correction supersedes the Entities section above wherever they conflict.</i>

- <b>The Worksheet is development, and it is NOT locked.</b> The governance gate guards <b>the Graph only</b>. An earlier build (Oct 22) placed the Current Methods table under the gate alongside the Graph; that was a category error — the Worksheet is where method and asset flow are worked out, and Claude works in it directly, including its writing-specification cells. Any statement above describing Worksheet commits as requiring Evan's unlock is superseded: Evan's approval governs <i>promotion to authority</i> (the Graph, this Contract, the Methods DB recipes, the Registry), not work inside the Worksheet.
- <b>"Contract" means this page.</b> The Current Methods cells Claude calls "the contract" (contract / inputs / mapped) are a method's <b>writing specification</b> — a Worksheet registry entry, maintained as the method develops. Editing a writing specification is development, not an authority change, and needs no unlock and no ceremony. Where earlier sections of this page use "contract" for a Current Methods row, read "writing specification."
- <b>Consultation order, restated:</b> authority first (this Contract, the Graph, the method's writing specification), then the Worksheet's development state. Authority wins any conflict.