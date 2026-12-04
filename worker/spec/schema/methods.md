# Methods — schema

Notion database `285ed0b668be4dad89dfd090350096bc` (worker constant `METHODS_DB`), data source `collection://3ad260f2-ec9c-4dc7-8f3c-561f595f9455`. Live schema read 2026-12-04: 17 properties, 13 named by the worker.

**How to read this file.** One row per property in the live Notion schema. **key** is the stable machine name: dotted for hub kit fields (the keys in `docs/schemas/*.md`), snake_case of the property name otherwise. **Notion property** is the exact name the worker must use. **type** is the Notion type (rich_text = Notion "text"). **text format** says how a text value is written: `string` = one value, any structure inside it belongs to the code that reads it and is not declared here; the hub kit formats are defined in [research.md](research.md#text-formats). **writes / reads** name the worker functions (`⚡` = a dashboard action) whose source names this property in a Notion write or read position, as extracted by `scripts/spec/worker-properties.cjs` at the cutover commit; `—` = the worker never names it. A property name shared by several databases (see the note after the table) lists every function that names it, whichever database that function touches.

**Changing this file.** The live Notion schema and this file must agree. Add a property here in the same commit that makes the worker touch it; `scripts/spec/check-spec.cjs` (check 2, deploy-blocking) fails when the worker names a property that no schema file lists.

| key | Notion property | type | text format | writes | reads |
|---|---|---|---|---|---|
| campaigns | Campaigns | relation → Campaigns | — | `⚡addCharacterArc`, `⚡applyVisualSystemToCampaign`, `⚡createDesignSpec`, `⚡createEcosystemProduct`, `⚡createProduct` +12 | `⚡getCampaignDesignSpecs`, `⚡categorizeUntopicedProducts`, `⚡duplicateDesignSpec`, `⚡getCampaignProducts`, `⚡getDeliverables` +25 |
| campaigns_1 | Campaigns 1 | relation → Campaigns | — | — | — |
| category | Category | multi_select: Content · Outreach · Research · SEO · Ecommerce · Video | — | `⚡addSkill`, `⚡addTool`, `⚡createAndAttachMethod`, `⚡createNewsBlogTitle`, `⚡promoteMinedItem` +2 | `⚡getTools` |
| drive | drive | relation → `collection://3751f7d3-a4bb-80c1-b4f6-000b4decf331` | — | — | — |
| drives_traffic_to | Drives Traffic To | relation → Methods | — | — | — |
| family | Family | multi_select: Long Form · Email · Short Visual | — | — | — |
| in_master_flow | In Master Flow | checkbox | — | `⚡updateMethod` | `⚡getCampaignHeader`, `⚡getHubMethodMatrix`, `⚡updateMethod` |
| name | Name | title | string | `⚡promoteMinedItem`, `resolvePostTypeId`, `⚡buildStrategyFromAsset`, `researchFor`, `⚡backfillStrategyPostTypes` +84 | `⚡getHubPalette`, `⚡getHubAssetCreationOptions`, `enrichUnprocessedSavedPosts`, `hubNewsTopicCandidates`, `⚡bufferSetChannel` +30 |
| needs_build | Needs Build | checkbox | — | `⚡createMethod` | `⚡createMethod`, `⚡getOutputOverview`, `⚡saveHubOutputGoals` |
| needs_traffic_plan | Needs Traffic Plan | checkbox | — | `⚡createAndAttachMethod` | `⚡addProductMethod`, `⚡getMethodDetails`, `⚡researchMethodology`, `⚡suggestProductMethod` |
| notes | Notes | rich_text | string | `⚡generateTitleAssets`, `createTopicalAssets`, `⚡addEducation`, `⚡addJobBoard`, `⚡addProductMethod` +22 | `⚡generateLongformScript`, `⚡getResearch`, `hcConvertNotes`, `⚡createProductFromAffiliate`, `⚡generateCampaignDesignSpecs` +15 |
| platform | Platform | select (20 options, below) | — | `⚡generateTitleAssets`, `buildCarouselSpecDraft`, `⚡createAndAttachMethod`, `⚡createSmAccount`, `⚡duplicateAsset` +13 | `⚡getNextSlots`, `⚡approveSmPost`, `⚡duplicateAsset`, `⚡getSmPosts` |
| review_notes | Review Notes | rich_text | string | `⚡saveMethodNotes` | `⚡searchMethods` |
| status | Status | select: Development · Live · Migrate · Delete | — | `⚡buildStrategyFromAsset`, `⚡generateTitleAssets`, `buildCarouselSpecDraft`, `⚡generateTitleFromSlot`, `⚡generateViralPillar` +132 | `⚡getMorningBriefing`, `⚡getRecentTitles`, `runBulkLinksNightly`, `⚡getExplodeQueue`, `⚡getHubBuildStatus` +53 |
| template | Template | url | — | `⚡updateMethod` | `⚡generateTitleAssets` |
| traffic_methods | Traffic Methods | relation → Methods | — | `⚡linkTrafficMethod` | `⚡getMethodDetails`, `⚡linkTrafficMethod`, `⚡suggestProductMethod` |
| type | Type | select (15 options, below) | — | `⚡buildStrategyFromAsset`, `⚡backfillStrategyPostTypes`, `⚡createEcosystemProduct`, `⚡createHubFront`, `⚡createNewsBlogTitle` +12 | `⚡getNextSlots`, `hcConvertNotes`, `⚡categorizeUntopicedProducts`, `⚡getCampaignProducts`, `hcIsAffiliate` +3 |

Shared names (the same property name exists in another of the six databases): Campaigns (Products, Methods); drive (Campaigns, Methods); Name (Research, Campaigns, Products, Methods); Notes (Research, Campaigns, Titles, Assets, Products, Methods); Platform (Assets, Methods); Status (Research, Campaigns, Titles, Assets, Products, Methods); Type (Titles, Products, Methods).

## Options

**Platform** (select, 20): LinkedIn · Substack · YouTube · X / Twitter · TikTok · Instagram · Reddit · Fiverr · Upwork · Google · Facebook · Email · Etsy · Gumroad · Product Hunt · Podcast · Beehiiv · Craigslist · Other · Locals

**Type** (select, 15): Distribution · Research · Outreach · SEO · Paid · Community · video · Ecommerce · long form · carousel · Short Form · listing · inbound · pages · product
