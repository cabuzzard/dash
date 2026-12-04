# Campaigns — schema

Notion database `087b1163b4e64975bc7a4b686ff801de` (worker constant `CAMPAIGNS_DB`), data source `collection://5e9f152a-bd65-4776-a81a-b6e85980cc41`. Live schema read 2026-12-04: 49 properties, 24 named by the worker.

**How to read this file.** One row per property in the live Notion schema. **key** is the stable machine name: dotted for hub kit fields (the keys in `docs/schemas/*.md`), snake_case of the property name otherwise. **Notion property** is the exact name the worker must use. **type** is the Notion type (rich_text = Notion "text"). **text format** says how a text value is written: `string` = one value, any structure inside it belongs to the code that reads it and is not declared here; the hub kit formats are defined in [research.md](research.md#text-formats). **writes / reads** name the worker functions (`⚡` = a dashboard action) whose source names this property in a Notion write or read position, as extracted by `scripts/spec/worker-properties.cjs` at the cutover commit; `—` = the worker never names it. A property name shared by several databases (see the note after the table) lists every function that names it, whichever database that function touches.

**Changing this file.** The live Notion schema and this file must agree. Add a property here in the same commit that makes the worker touch it; `scripts/spec/check-spec.cjs` (check 2, deploy-blocking) fails when the worker names a property that no schema file lists.

| key | Notion property | type | text format | writes | reads |
|---|---|---|---|---|---|
| associated_campaigns | Associated Campaigns | relation → Campaigns | — | — | — |
| associated_to_do | Associated To Do | relation → `collection://3471f7d3-a4bb-809c-8694-000bf1e6f110` | — | `⚡addCampaignTd`, `⚡createTodo`, `⚡unlinkTodoFromCampaign`, `⚡updateCampaignTodos` | `getCampaigns`, `⚡addCampaignTd`, `⚡createTodo`, `⚡getAllSiteTodos`, `⚡getCampaignTodos` +1 |
| campaign_goal | Campaign Goal | rich_text | string | — | `⚡buildSkillHandoffPrompt`, `⚡generateStrategyField`, `⚡regenerateStrategyField`, `buildAssetPrecedenceContext`, `writePillarContent` +6 |
| campaign_page | Campaign Page | url | — | — | — |
| cat | cat | relation → Methods | — | — | — |
| character_arcs | Character Arcs | relation → `collection://8d65263c-fbdf-434d-8f76-96419f77f812` | — | — | — |
| cta | CTA | rich_text | string | — | — |
| design_spec | Design Spec | relation → `collection://3981f7d3-a4bb-814a-9dd6-000b74a3be62` | — | `⚡applyVisualSystemToCampaign`, `⚡setCampaignDesignSpec`, `⚡setProductDesignSpec` | `⚡generateTitleAssets`, `⚡getEffectiveDesignSpec`, `buildCreativeBrief`, `⚡applyVisualSystemToCampaign`, `⚡generateAvatarScript` +4 |
| domain | domain | rich_text | string | — | `getCampaigns` |
| drive | drive | relation → `collection://3751f7d3-a4bb-80c1-b4f6-000b4decf331` | — | — | — |
| drive_1 | drive 1 | relation → `collection://3751f7d3-a4bb-80c1-b4f6-000b4decf331` | — | — | — |
| email | email | rich_text | string | — | `⚡getDrives`, `getCampaigns` |
| end_date | End Date | date | — | — | — |
| grouping | Grouping | multi_select (29 options, below) | — | `⚡buildStrategyFromAsset`, `⚡createCampaign`, `⚡createDevTitle`, `⚡createDevTitles`, `⚡generateDailyStatusTitles` +19 | `⚡getNextSlots`, `getCampaigns`, `⚡createNewsBlogTitle` |
| hub_keyword_structure | Hub Keyword Structure | rich_text | string | `ensure` | `ensure` |
| hub_palette | Hub Palette | rich_text | string | — | — |
| hub_research | Hub Research | relation → `collection://07c4ea50-eba7-434e-a4a7-0914da80075f` | — | — | — |
| instagram_assets | Instagram Assets | multi_select: Caption · Story Text · Image Alt Text · Post Type · Aspect Ratio | — | — | — |
| key_message | Key Message | rich_text | string | `⚡updateKeyMessage` | `⚡getHubDesignBriefPrompt`, `⚡getHubPalette`, `⚡buildSkillHandoffPrompt`, `⚡createNewsBlogTitle`, `⚡generateStrategyField` +17 |
| keywords | Keywords | rich_text | string | `researchFor`, `⚡commitMasterKeywords`, `⚡createProduct`, `⚡createProductFromAffiliate`, `⚡generateProductKeywords` +9 | `⚡getHubPalette`, `⚡buildSkillHandoffPrompt`, `buildAssetPrecedenceContext`, `writePillarContent`, `⚡getHubKeywords` +46 |
| linkedin_assets | LinkedIn Assets | multi_select: Headline · Body · Post Type · CTA Button | — | — | — |
| linkedin_job_titles | LinkedIn Job Titles | rich_text | string | — | — |
| live_site | live site | url | — | `⚡scaffoldHub`, `⚡scaffoldLandingPage` | `⚡getCampaignHeader`, `⚡getMorningBriefing`, `buildEcosystemGraph`, `gatherAssetProductionContext`, `getCampaigns` +2 |
| methods | Methods | relation → Methods | — | `⚡addCampaignMethod`, `⚡addProductMethod`, `⚡attachMethodToCampaign`, `⚡createAndAttachMethod`, `⚡createProductFromTitle` +4 | `⚡addCampaignMethod`, `⚡addProductMethod`, `⚡attachMethodToCampaign`, `⚡getCampaignMethods`, `⚡getProductResearch` +4 |
| microsite | microsite | url | — | `⚡scaffoldLandingPage`, `⚡createMicrosite` | `⚡createMicrosite`, `⚡getAllSiteTodos`, `⚡getCampaignHeader`, `⚡getDevTitles`, `⚡getDrives` +12 |
| name | Name | title | string | `⚡promoteMinedItem`, `resolvePostTypeId`, `⚡buildStrategyFromAsset`, `researchFor`, `⚡backfillStrategyPostTypes` +84 | `⚡getHubPalette`, `⚡getHubAssetCreationOptions`, `enrichUnprocessedSavedPosts`, `hubNewsTopicCandidates`, `⚡bufferSetChannel` +30 |
| newsletter_assets | Newsletter Assets | multi_select: Subject · Teaser · Main Content · CTA Text · CTA URL | — | — | — |
| niche_campaigns | Niche Campaigns | relation → Campaigns | — | — | `getCampaigns` |
| notes | Notes | rich_text | string | `⚡generateTitleAssets`, `createTopicalAssets`, `⚡addEducation`, `⚡addJobBoard`, `⚡addProductMethod` +22 | `⚡generateLongformScript`, `⚡getResearch`, `hcConvertNotes`, `⚡createProductFromAffiliate`, `⚡generateCampaignDesignSpecs` +15 |
| pain_points | Pain Points | rich_text | string | — | `⚡generateTitleAssets`, `⚡buildSkillHandoffPrompt`, `⚡createNewsBlogTitle`, `⚡generateStrategyField`, `⚡getHubDesignBriefPrompt` +21 |
| parent_campaign | Parent Campaign | relation → Campaigns | — | `⚡scaffoldLandingPage` | `⚡getDevTitles`, `getCampaigns` |
| platforms | Platforms | relation → `collection://588d6b70-ac04-4c49-8446-fc2c7dde92d5` | — | `upsertCreatorFromMining`, `⚡insertStrategySlot`, `⚡updateStrategySlot`, `⚡writerTypePlatforms`, `assignSlotPlatformsForStrategy` +3 | `assignSlotPlatformsForStrategy`, `getCampaigns` |
| products | Products | relation → Products | — | `⚡addCampaignProduct`, `⚡createDesignSpec`, `⚡duplicateDesignSpec`, `⚡removeCampaignProduct`, `⚡updateCampaignProducts` | `⚡duplicateDesignSpec`, `⚡generateDailyStatusTitles`, `⚡generateResearchDesign`, `⚡getHubKeywords`, `⚡getHubMainProduct` +2 |
| prospects | Prospects | relation → `collection://633c98ec-5de2-4f24-90c0-ed1ba2f3e82c` | — | — | — |
| reddit_assets | Reddit Assets | multi_select: Title · Body · Post Type · Subreddit | — | — | — |
| research | Research | relation → Research | — | — | — |
| schedule_day | Schedule Day | multi_select: Monday · Tuesday · Wednesday · Thursday · Friday · Saturday · Sunday | — | `⚡distributeScheduleDays`, `⚡updateScheduleDay` | `⚡getTodayCampaigns`, `getCampaigns` |
| schedule_time | Schedule Time | rich_text | string | — | — |
| site | site | select (9 options, below) | — | `⚡createCampaign`, `⚡updateCampaignSite` | — |
| sm_posts | SM Posts | relation → `collection://ec422a5d-7161-42e6-843f-39a09893737b` | — | — | — |
| start_date | Start Date | date | — | — | — |
| status | Status | select: Planning · Active · Paused · Complete · Delete | — | `⚡buildStrategyFromAsset`, `⚡generateTitleAssets`, `buildCarouselSpecDraft`, `⚡generateTitleFromSlot`, `⚡generateViralPillar` +132 | `⚡getMorningBriefing`, `⚡getRecentTitles`, `runBulkLinksNightly`, `⚡getExplodeQueue`, `⚡getHubBuildStatus` +53 |
| structure_synced_at | Structure Synced At | date | — | `ensure` | — |
| substack_assets | Substack Assets | multi_select: Subject Line · Preview · Body · Post Type | — | — | — |
| target_audience | Target Audience | rich_text | string | — | `⚡getHubPalette`, `⚡generateTitleAssets`, `⚡getHubDesignBriefPrompt`, `⚡regeneratePositioningField`, `⚡generateCampaignDesignSpecs` +4 |
| tiktok_assets | TikTok Assets | multi_select: Caption · Hook · Video Length | — | — | — |
| titles | Titles | relation → Titles | — | — | — |
| twitter_assets | Twitter Assets | multi_select: Tweet 1 · Tweet 2 · Tweet 3 · Tweet 4 · Tweet 5 · Thread Format · Hashtags · First Comment | — | — | — |
| youtube_assets | YouTube Assets | multi_select: Title · Description · Tags · Video Duration | — | — | — |

Shared names (the same property name exists in another of the six databases): Design Spec (Campaigns, Products); drive (Campaigns, Methods); Grouping (Campaigns, Titles); Key Message (Research, Campaigns); Keywords (Research, Campaigns, Products); Methods (Campaigns, Products); Name (Research, Campaigns, Products, Methods); Notes (Research, Campaigns, Titles, Assets, Products, Methods); Platforms (Campaigns, Titles); Prospects (Campaigns, Products); SM Posts (Campaigns, Titles); Status (Research, Campaigns, Titles, Assets, Products, Methods).

## Options

**Grouping** (multi_select, 29): Group 1 · Group 2 · Group 3 · Group 4 · content machines · mm · content machine · blogging · music · method · leadgen · construction · digital products · crunch · app · products · product · digital product · deprecate · fundraising · methods · Del · this week · leadgensm · dev · Main · delete · jbz · productized service

**site** (select, 9): Webguy Business Services · Mountainwize Coaching · Mobility Mentor · Affiliates · Hermes · Household · Main Business · creative flow guitar · dev
