# Products — schema

Notion database `e92fcfce75fc4f54b553df0b7672ff48` (worker constant `PRODUCTS_DB`), data source `collection://97ffe7fc-3071-4d9b-8111-49bafe569ef0`. Live schema read 2026-12-04: 52 properties, 40 named by the worker.

**How to read this file.** One row per property in the live Notion schema. **key** is the stable machine name: dotted for hub kit fields (the keys in `docs/schemas/*.md`), snake_case of the property name otherwise. **Notion property** is the exact name the worker must use. **type** is the Notion type (rich_text = Notion "text"). **text format** says how a text value is written: `string` = one value, any structure inside it belongs to the code that reads it and is not declared here; the hub kit formats are defined in [research.md](research.md#text-formats). **writes / reads** name the worker functions (`⚡` = a dashboard action) whose source names this property in a Notion write or read position, as extracted by `scripts/spec/worker-properties.cjs` at the cutover commit; `—` = the worker never names it. A property name shared by several databases (see the note after the table) lists every function that names it, whichever database that function touches.

**Changing this file.** The live Notion schema and this file must agree. Add a property here in the same commit that makes the worker touch it; `scripts/spec/check-spec.cjs` (check 2, deploy-blocking) fails when the worker names a property that no schema file lists.

| key | Notion property | type | text format | writes | reads |
|---|---|---|---|---|---|
| affiliate_program | Affiliate Program | relation → `collection://db80f0df-8a68-4f08-85f6-8b49f1e7a72d` | — | — | — |
| archived | Archived | checkbox | — | `⚡updateProductStatus`, `⚡archiveProduct`, `⚡hubPlaceholderCleanup`, `⚡normalizeStatuses`, `kwHubCleanApply` +1 | `hcUnclassifiedBridge`, `kwHubState` |
| avatar | Avatar | rich_text | string | `⚡generateProductStrategy` | `⚡generateTitleAssets`, `⚡buildSkillHandoffPrompt`, `⚡createNewsBlogTitle`, `⚡getHubPalette`, `buildAssetPrecedenceContext` +13 |
| campaign_name | Campaign Name | rollup (computed) | — | — | `⚡buildSkillHandoffPrompt`, `⚡generateCampaignDesignSpecs`, `⚡generateDailyStatusTitles`, `⚡generateDesignCardMotif`, `⚡generateMethodTitles` +3 |
| campaigns | Campaigns | relation → Campaigns | — | `⚡addCharacterArc`, `⚡applyVisualSystemToCampaign`, `⚡createDesignSpec`, `⚡createEcosystemProduct`, `⚡createProduct` +12 | `⚡getCampaignDesignSpecs`, `⚡categorizeUntopicedProducts`, `⚡duplicateDesignSpec`, `⚡getCampaignProducts`, `⚡getDeliverables` +25 |
| characters | Characters | rich_text | string | `⚡generateCampaignCharacters`, `⚡generateProductCharacters` | — |
| collection | Collection | select: Retro Music Nostalgia Tees · Guitar & Acoustic Tees · Sports Gift Tees | — | — | — |
| description | Description | rich_text | string | `storySeriesWrite`, `storyWrite`, `⚡addTool`, `⚡addWorkExperience`, `⚡createEcosystemProduct` +10 | `⚡generateProductCharacters`, `⚡generateTitleAssets`, `⚡getHubPalette`, `⚡getViralArcOptions`, `⚡regenerateStrategySlots` +17 |
| design_spec | Design Spec | relation → `collection://3981f7d3-a4bb-814a-9dd6-000b74a3be62` | — | `⚡applyVisualSystemToCampaign`, `⚡setCampaignDesignSpec`, `⚡setProductDesignSpec` | `⚡generateTitleAssets`, `⚡getEffectiveDesignSpec`, `buildCreativeBrief`, `⚡applyVisualSystemToCampaign`, `⚡generateAvatarScript` +4 |
| drives | drives | relation → `collection://3751f7d3-a4bb-80c1-b4f6-000b4decf331` | — | — | — |
| drives_2 | drives 2 | relation → `collection://3751f7d3-a4bb-80c1-b4f6-000b4decf331` | — | — | — |
| ecosystem | Ecosystem | rich_text | string | `⚡createEcosystemProduct`, `⚡tagProductEcosystem` | `⚡getCampaignProducts` |
| files | Files | file | — | `⚡uploadProductFile` | `⚡uploadProductFile`, `⚡getDeliverables`, `⚡getProductDeliverables`, `⚡uploadLoginFile` |
| fonts | Fonts | rich_text | string | `⚡generateResearchFonts`, `⚡pushHubPalette` | `⚡getHubPalette`, `⚡getHubDesignBriefPrompt`, `⚡getHubDesignHistory`, `⚡getProduct`, `⚡getResearch` +2 |
| growth_strategies | Growth Strategies | relation → `collection://013c5e25-8ed9-4902-befc-90196ae97276` | — | — | — |
| hub_main_offerings | Hub Main Offerings | multi_select (12 options, below) | — | `ensure` | `ensure`, `productValue` |
| hub_placement | Hub Placement | rich_text | string | `ensure` | `ensure` |
| interviews | Interviews | relation → `collection://dee10f93-cb80-4f78-b1ea-8233ed8a3c6b` | — | — | — |
| job_board_listings | Job Board Listings | rich_text | string | `⚡getJobBoardListings`, `⚡getProductJobBoardListings`, `ensureProductStrategy` | `⚡generateJobAsset`, `⚡getProductStrategy`, `⚡getResearch` |
| keywords | Keywords | rich_text | string | `researchFor`, `⚡commitMasterKeywords`, `⚡createProduct`, `⚡createProductFromAffiliate`, `⚡generateProductKeywords` +9 | `⚡getHubPalette`, `⚡buildSkillHandoffPrompt`, `buildAssetPrecedenceContext`, `writePillarContent`, `⚡getHubKeywords` +46 |
| keywords_isolated | Keywords Isolated | checkbox | — | `⚡setProductIsolated`, `kwEnsureProductProps` | `⚡getCampaignStrategies`, `productIsolated` |
| keywords_out_of_sync | Keywords Out of Sync | checkbox | — | `kwHubApply`, `⚡attachProductToTopic`, `⚡categorizeUntopicedProducts`, `⚡setTitleTopic`, `hcBridgeProps` +10 | `⚡getDevAssetsTable`, `⚡getCampaignProducts`, `⚡hubPlaceholderCleanup`, `⚡saveTitleResearch`, `createTopicalAssets` +6 |
| last_edited | Last Edited | last_edited_time (computed) | — | — | — |
| marketing_phase | Marketing Phase | rich_text | string | `⚡createEcosystemProduct` | `⚡getCampaignProducts`, `⚡suggestProductMethod` |
| methods | Methods | relation → Methods | — | `⚡addCampaignMethod`, `⚡addProductMethod`, `⚡attachMethodToCampaign`, `⚡createAndAttachMethod`, `⚡createProductFromTitle` +4 | `⚡addCampaignMethod`, `⚡addProductMethod`, `⚡attachMethodToCampaign`, `⚡getCampaignMethods`, `⚡getProductResearch` +4 |
| name | Name | title | string | `⚡promoteMinedItem`, `resolvePostTypeId`, `⚡buildStrategyFromAsset`, `researchFor`, `⚡backfillStrategyPostTypes` +84 | `⚡getHubPalette`, `⚡getHubAssetCreationOptions`, `enrichUnprocessedSavedPosts`, `hubNewsTopicCandidates`, `⚡bufferSetChannel` +30 |
| notes | Notes | rich_text | string | `⚡generateTitleAssets`, `createTopicalAssets`, `⚡addEducation`, `⚡addJobBoard`, `⚡addProductMethod` +22 | `⚡generateLongformScript`, `⚡getResearch`, `hcConvertNotes`, `⚡createProductFromAffiliate`, `⚡generateCampaignDesignSpecs` +15 |
| objections | Objections | rich_text | string | `⚡generateProductStrategy` | `⚡generateTitleAssets`, `⚡buildSkillHandoffPrompt`, `buildAssetPrecedenceContext`, `writePillarContent`, `⚡generateMethodTitles` +4 |
| offer_structure | Offer Structure | rich_text | string | `⚡generateProductStrategy` | `⚡generateTitleAssets`, `⚡buildSkillHandoffPrompt`, `⚡generateDigestIdeas`, `⚡getHubPalette`, `buildAssetPrecedenceContext` +8 |
| palette | Palette | rich_text | string | `⚡generateResearchPalette`, `⚡pushHubPalette`, `⚡saveHubPalette` | `⚡getHubPalette`, `⚡getHubDesignBriefPrompt`, `⚡getHubDesignHistory`, `⚡getProduct`, `⚡getResearch` +2 |
| placed_in_hub | Placed In Hub | checkbox | — | `ensure` | `ensure` |
| price | Price | rich_text | string | `⚡createRun`, `⚡generateProductStrategy` | `⚡generateTitleAssets`, `hcConvertNotes`, `⚡generateMethodTitles`, `⚡getProduct`, `⚡getProductResearch` +2 |
| product_stack | Product Stack | rich_text | string | `⚡attachProductToTopic`, `⚡createEcosystemProduct`, `⚡createProduct`, `⚡createProductFromAffiliate`, `⚡createProductFromIdea` +4 | `hcConvertNotes`, `reportAdminOp`, `⚡categorizeUntopicedProducts`, `⚡generateProductKeywords`, `⚡generateTitleAssets` +20 |
| product_stage | Product Stage | select: Raw · Keyword Research · Development | — | `⚡setProductStage`, `productStageBackfill`, `productStageEnsureProp` | `⚡getCampaignProducts`, `⚡hubResetSweep`, `productStageBackfill` |
| product_tier | Product Tier | rich_text | string | — | `⚡generateTitleAssets`, `⚡getHubPalette`, `hcConvertNotes`, `⚡getTitles`, `hcIsAffiliate` |
| productsite | productsite | rich_text | string | — | — |
| proof_points | Proof Points | rich_text | string | `⚡generateProductStrategy` | `⚡generateTitleAssets`, `⚡buildSkillHandoffPrompt`, `⚡getHubPalette`, `buildAssetPrecedenceContext`, `writePillarContent` +4 |
| prospects | Prospects | relation → `collection://633c98ec-5de2-4f24-90c0-ed1ba2f3e82c` | — | — | — |
| resume | resume | relation → `collection://3751f7d3-a4bb-8068-95a6-000b29e71961` | — | — | — |
| runs | runs | relation → `collection://fae2e7ce-3144-493d-8fbe-e8f233f3f39f` | — | — | — |
| site | Site | select: Webguy Business Services · Mountainwize Coaching · Mobility Mentor · Affiliates · Trading · Hermes · Main | — | `⚡createProductFromAffiliate` | `hcConvertNotes`, `hcIsAffiliate` |
| spots | Spots | number | — | `⚡generateProductStrategy` | — |
| status | Status | select (9 options, below) | — | `⚡buildStrategyFromAsset`, `⚡generateTitleAssets`, `buildCarouselSpecDraft`, `⚡generateTitleFromSlot`, `⚡generateViralPillar` +132 | `⚡getMorningBriefing`, `⚡getRecentTitles`, `runBulkLinksNightly`, `⚡getExplodeQueue`, `⚡getHubBuildStatus` +53 |
| storefront | Storefront | select: Buzzard Designs | — | `productFromMarketNote` | — |
| synced_at | Synced At | date | — | `ensure` | — |
| td_items | TD Items | relation → `collection://3471f7d3-a4bb-809c-8694-000bf1e6f110` | — | `⚡createProductTodo` | `⚡createProductTodo`, `⚡getProductTodos` |
| topic_id | Topic ID | rich_text | string | `⚡attachProductToTopic`, `matrixAllTick`, `⚡categorizeUntopicedProducts`, `⚡createProduct`, `⚡setTitleTopic` +8 | `⚡assetWriterContext`, `⚡digestPreview`, `⚡getDevAssetsTable`, `⚡gradeAssetSeo`, `⚡regenerateTitleKeywords` +17 |
| transformation | Transformation | rich_text | string | `⚡generateProductStrategy` | `⚡generateTitleAssets`, `⚡buildSkillHandoffPrompt`, `⚡getHubPalette`, `buildAssetPrecedenceContext`, `writePillarContent` +10 |
| type | Type | rich_text | string | `⚡buildStrategyFromAsset`, `⚡backfillStrategyPostTypes`, `⚡createEcosystemProduct`, `⚡createHubFront`, `⚡createNewsBlogTitle` +12 | `⚡getNextSlots`, `hcConvertNotes`, `⚡categorizeUntopicedProducts`, `⚡getCampaignProducts`, `hcIsAffiliate` +3 |
| unique_angle | Unique Angle | rich_text | string | `⚡generateProductStrategy` | `⚡generateTitleAssets`, `⚡buildSkillHandoffPrompt`, `⚡createNewsBlogTitle`, `⚡getHubPalette`, `buildAssetPrecedenceContext` +12 |
| url | URL | url | — | `⚡createProductFromAffiliate`, `⚡createProductSite`, `upsertCreatorFromMining` | `⚡generateTitleAssets`, `⚡getCampaignProducts`, `⚡getHubMainProduct`, `⚡getProducts`, `buildEcosystemGraph` +1 |
| work_history | Work History | rich_text | string | — | — |

Shared names (the same property name exists in another of the six databases): Campaigns (Products, Methods); Characters (Research, Products); Description (Assets, Products); Design Spec (Campaigns, Products); Fonts (Research, Products); Hub Placement (Titles, Assets, Products); Interviews (Titles, Assets, Products); Job Board Listings (Research, Products); Keywords (Research, Campaigns, Products); Keywords Out of Sync (Titles, Products); Last Edited (Titles, Assets, Products); Methods (Campaigns, Products); Name (Research, Campaigns, Products, Methods); Notes (Research, Campaigns, Titles, Assets, Products, Methods); Palette (Research, Products); Placed In Hub (Titles, Assets, Products); Prospects (Campaigns, Products); Site (Titles, Products); Status (Research, Campaigns, Titles, Assets, Products, Methods); Topic ID (Titles, Products); Type (Titles, Products, Methods).

## Options

**Hub Main Offerings** (multi_select, 12): surf-vacations · sunflower-acres · owners-rep · home-services · care-gap · ai-implementation · creative-flow-guitar · mountainwize · sustainable-aquarium · multifamily-acquisitions · construction-project-management · medicare-services-consulting

**Status** (select, 9): Active · Research · In Development · Paused · Retired · Idea · Planning · Archived · Development
