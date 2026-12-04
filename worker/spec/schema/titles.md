# Titles (📝 Content Strategy) — schema

Notion database `9fa5f42f010b47e7a82032607e07d6a1` (worker constant `CONTENT_STRATEGY_DB`), data source `collection://125304a0-e986-48f1-8e66-36289c72b29e`. Live schema read 2026-12-04: 37 properties, 32 named by the worker.

**How to read this file.** One row per property in the live Notion schema. **key** is the stable machine name: dotted for hub kit fields (the keys in `docs/schemas/*.md`), snake_case of the property name otherwise. **Notion property** is the exact name the worker must use. **type** is the Notion type (rich_text = Notion "text"). **text format** says how a text value is written: `string` = one value, any structure inside it belongs to the code that reads it and is not declared here; the hub kit formats are defined in [research.md](research.md#text-formats). **writes / reads** name the worker functions (`⚡` = a dashboard action) whose source names this property in a Notion write or read position, as extracted by `scripts/spec/worker-properties.cjs` at the cutover commit; `—` = the worker never names it. A property name shared by several databases (see the note after the table) lists every function that names it, whichever database that function touches.

**Changing this file.** The live Notion schema and this file must agree. Add a property here in the same commit that makes the worker touch it; `scripts/spec/check-spec.cjs` (check 2, deploy-blocking) fails when the worker names a property that no schema file lists.

| key | Notion property | type | text format | writes | reads |
|---|---|---|---|---|---|
| angle_pov | Angle / POV | rich_text | string | — | — |
| assets | Assets | relation → Assets | — | — | `kwHubCleanPlan` |
| campaign | Campaign | relation → Campaigns | — | `⚡generateTitleAssets`, `⚡backfillHubProductChain`, `qaProductStep`, `⚡buildStrategyFromAsset`, `⚡createAsset` +84 | `⚡generateTitleAssets`, `⚡getHubBuildStatus`, `⚡runSeoAudit`, `⚡generateKeywordClusters`, `⚡getCampaignGrowthStrategies` +258 |
| cohort | Cohort | select (9 options, below) | — | `⚡assetCohorts`, `⚡generateViralPillar`, `⚡runHubEmailSequence` | `⚡assetCohorts`, `⚡getDevAssetsTable` |
| core_idea | Core Idea | rich_text | string | `⚡createDevTitle`, `⚡createNewsBlogTitle`, `⚡generateDailyStatusTitles`, `⚡generateIdeaTitles`, `⚡researchAndGenerateCarouselTitles` +2 | `⚡generateLongformScript`, `rewriteHubNewsPost`, `⚡createProductFromTitle`, `⚡getTitleDetails`, `buildTitleSeedContext` |
| format | Format | select: Short Form · Long Form · Essay · Walkthrough · Thread · Reel · Newsletter · Carousel | — | `⚡createRun`, `⚡generateViralPillar`, `storyCronEnqueue` | `⚡getContentOutputStats` |
| grouping | Grouping | rich_text | string | `⚡buildStrategyFromAsset`, `⚡createCampaign`, `⚡createDevTitle`, `⚡createDevTitles`, `⚡generateDailyStatusTitles` +19 | `⚡getNextSlots`, `getCampaigns`, `⚡createNewsBlogTitle` |
| growth_strategy | Growth Strategy | relation → `collection://013c5e25-8ed9-4902-befc-90196ae97276` | — | `⚡buildStrategyFromAsset`, `⚡hubContent`, `⚡deleteGrowthStrategy`, `⚡generateTitleFromSlot`, `⚡generateViralPillar` +7 | `⚡getNextSlots`, `⚡getCampaignGrowthStrategies`, `⚡getDevAssetsTable`, `⚡deleteGrowthStrategy`, `⚡hubContent` +16 |
| hub_placement | Hub Placement | rich_text | string | `ensure` | `ensure` |
| interviews | Interviews | relation → `collection://dee10f93-cb80-4f78-b1ea-8233ed8a3c6b` | — | — | — |
| interviews_updated | Interviews Updated | date | — | `ivMarkDownstream` | — |
| keywords_out_of_sync | Keywords Out of Sync | checkbox | — | `kwHubApply`, `⚡attachProductToTopic`, `⚡categorizeUntopicedProducts`, `⚡setTitleTopic`, `hcBridgeProps` +10 | `⚡getDevAssetsTable`, `⚡getCampaignProducts`, `⚡hubPlaceholderCleanup`, `⚡saveTitleResearch`, `createTopicalAssets` +6 |
| keywords_updated_at | Keywords Updated At | date | — | `⚡setTitleTopic`, `kwEnsureTitleProps`, `kwHubApply`, `kwTitleKwChanged` | `⚡getDevAssetsTable` |
| last_edited | Last Edited | last_edited_time (computed) | — | — | — |
| method | method | relation → Methods | — | `⚡backfillHubProductChain`, `⚡generateTitleAssets`, `⚡createDevTitle`, `⚡createDevTitles`, `⚡generateIdeaTitles` +11 | `⚡runHubEmailSequence`, `⚡getDrives`, `⚡getHubForms`, `⚡getOutputOverview`, `⚡getTitleDetails` +3 |
| notes | Notes | rich_text | string | `⚡generateTitleAssets`, `createTopicalAssets`, `⚡addEducation`, `⚡addJobBoard`, `⚡addProductMethod` +22 | `⚡generateLongformScript`, `⚡getResearch`, `hcConvertNotes`, `⚡createProductFromAffiliate`, `⚡generateCampaignDesignSpecs` +15 |
| pillar_status | Pillar Status | select: Not Written · Written · Out of Sync | — | `⚡backfillPillarStatus`, `⚡markInterviewSync`, `adSavePillar`, `createTopicalAssets`, `writePillarContent` | `adSavePillar`, `⚡backfillPillarStatus`, `⚡getDevAssetsTable`, `⚡getHubAssetCreationOptions`, `cpcRow` +2 |
| pillar_written_at | Pillar Written At | date | — | `kwEnsureTitleProps`, `writePillarContent` | `⚡getDevAssetsTable` |
| placed_in_hub | Placed In Hub | checkbox | — | `ensure` | `ensure` |
| platforms | Platforms | relation → `collection://bb485a14-153d-4a7a-b9d3-82ca2dfa8f8d` | — | `upsertCreatorFromMining`, `⚡insertStrategySlot`, `⚡updateStrategySlot`, `⚡writerTypePlatforms`, `assignSlotPlatformsForStrategy` +3 | `assignSlotPlatformsForStrategy`, `getCampaigns` |
| post_type | Post Type | relation → `collection://ea01e137-6c23-4617-b697-4f4ed359e8bf` | — | `⚡backfillStrategyPostTypes`, `⚡insertStrategySlot`, `⚡updateStrategySlot`, `createGroupingSlots`, `createSlotsFor` +1 | `⚡backfillStrategyPostTypes`, `⚡getCampaignGrowthStrategies`, `⚡getNextSlots`, `⚡rewriteStrategySlot`, `assignSlotPlatformsForStrategy` |
| product | product | relation → Products | — | `⚡generateTitleAssets`, `⚡backfillHubProductChain`, `⚡createDevTitle`, `⚡createDevTitles`, `⚡createDrive` +21 | `digestMove`, `⚡cplanAssetEdit`, `⚡cplanCreateAsset`, `cpcRow`, `newsletterContext` +30 |
| qa_draft | QA Draft | rich_text | string | — | — |
| scheduled_date | Scheduled Date | date | — | — | `⚡getContentOutputStats`, `⚡getPublishedPosts`, `⚡getTitles` |
| seed_idea | seed idea | rich_text | string | `⚡createDevTitle`, `⚡createNewsBlogTitle`, `⚡generateIdeaTitles`, `⚡regenerateTitleKeywords` | `⚡getTitleDetails`, `⚡regenerateTitleKeywords`, `⚡writeTitlePillar`, `buildTitleSeedContext`, `kwHubState` +1 |
| sequence_order | Sequence Order | number | — | `⚡generateTitleFromSlot`, `⚡generateViralPillar` | `⚡getTitles`, `⚡getDevTitles`, `⚡getExplodeQueue`, `⚡getMorningBriefing`, `⚡getPublishedPosts` |
| site | Site | rollup (computed) | — | `⚡createProductFromAffiliate` | `hcConvertNotes`, `hcIsAffiliate` |
| sm_posts | SM Posts | relation → `collection://ec422a5d-7161-42e6-843f-39a09893737b` | — | — | — |
| status | Status | select (11 options, below) | — | `⚡buildStrategyFromAsset`, `⚡generateTitleAssets`, `buildCarouselSpecDraft`, `⚡generateTitleFromSlot`, `⚡generateViralPillar` +132 | `⚡getMorningBriefing`, `⚡getRecentTitles`, `runBulkLinksNightly`, `⚡getExplodeQueue`, `⚡getHubBuildStatus` +53 |
| strategy_slot | Strategy Slot | relation → `collection://e695949a-ed47-4de0-8489-27f92d7e470a` | — | `⚡buildStrategyFromAsset`, `⚡getNextSlots`, `⚡deleteGrowthStrategy`, `⚡generateTitleFromSlot`, `⚡generateViralPillar` +1 | `⚡getDevAssetsTable`, `runStrategySequenceReminders`, `⚡getNextSlots`, `⚡deleteGrowthStrategy` |
| title | Title | title | string | `⚡buildStrategyFromAsset`, `⚡backfillHubProductChain`, `⚡createDevTitle`, `⚡generateTitleFromSlot`, `⚡generateViralPillar` +41 | `⚡cplanAssetEdit`, `⚡cplanCreateAsset`, `⚡getCarouselTemplates`, `⚡getHubAssetCreationOptions`, `⚡getInterviews` +12 |
| title_angle | Title Angle | rich_text | string | — | `digestTrendsContext` |
| title_audience | Title Audience | rich_text | string | — | `digestTrendsContext`, `adStep` |
| title_intent | Title Intent | rich_text | string | — | `digestTrendsContext` |
| title_questions | Title Questions | rich_text | string | — | `digestTrendsContext` |
| topic_id | Topic ID | rich_text | string | `⚡attachProductToTopic`, `matrixAllTick`, `⚡categorizeUntopicedProducts`, `⚡createProduct`, `⚡setTitleTopic` +8 | `⚡assetWriterContext`, `⚡digestPreview`, `⚡getDevAssetsTable`, `⚡gradeAssetSeo`, `⚡regenerateTitleKeywords` +17 |
| type | Type | rich_text | string | `⚡buildStrategyFromAsset`, `⚡backfillStrategyPostTypes`, `⚡createEcosystemProduct`, `⚡createHubFront`, `⚡createNewsBlogTitle` +12 | `⚡getNextSlots`, `hcConvertNotes`, `⚡categorizeUntopicedProducts`, `⚡getCampaignProducts`, `hcIsAffiliate` +3 |

Shared names (the same property name exists in another of the six databases): Campaign (Research, Titles, Assets); Cohort (Titles, Assets); Format (Titles, Assets); Grouping (Campaigns, Titles); Hub Placement (Titles, Assets, Products); Interviews (Titles, Assets, Products); Keywords Out of Sync (Titles, Products); Last Edited (Titles, Assets, Products); Notes (Research, Campaigns, Titles, Assets, Products, Methods); Placed In Hub (Titles, Assets, Products); Platforms (Campaigns, Titles); Site (Titles, Products); SM Posts (Campaigns, Titles); Status (Research, Campaigns, Titles, Assets, Products, Methods); Strategy Slot (Titles, Assets); Topic ID (Titles, Products); Type (Titles, Products, Methods).

## Options

**Cohort** (select, 9): Pillar · Social Media · Email Sequence · Video · Platform Credibility · Social Proof · Launch Series · Pain Point · Online Services

**Status** (select, 11): Planning · Development · Review · Publish · Published · Writing · Done · Approved · Explode · Pillar · Idea
