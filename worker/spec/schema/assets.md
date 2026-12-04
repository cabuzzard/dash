# Assets — schema

Notion database `e91bdb6e770b4d298e9f62166a0fd5de` (worker constant `ASSETS_DB`), data source `collection://40a47fc9-4550-4a71-b0f7-f2afb8e45f63`. Live schema read 2026-12-04: 150 properties, 115 named by the worker.

**How to read this file.** One row per property in the live Notion schema. **key** is the stable machine name: dotted for hub kit fields (the keys in `docs/schemas/*.md`), snake_case of the property name otherwise. **Notion property** is the exact name the worker must use. **type** is the Notion type (rich_text = Notion "text"). **text format** says how a text value is written: `string` = one value, any structure inside it belongs to the code that reads it and is not declared here; the hub kit formats are defined in [research.md](research.md#text-formats). **writes / reads** name the worker functions (`⚡` = a dashboard action) whose source names this property in a Notion write or read position, as extracted by `scripts/spec/worker-properties.cjs` at the cutover commit; `—` = the worker never names it. A property name shared by several databases (see the note after the table) lists every function that names it, whichever database that function touches.

**Changing this file.** The live Notion schema and this file must agree. Add a property here in the same commit that makes the worker touch it; `scripts/spec/check-spec.cjs` (check 2, deploy-blocking) fails when the worker names a property that no schema file lists.

| key | Notion property | type | text format | writes | reads |
|---|---|---|---|---|---|
| alt_text | Alt Text | rich_text | string | `⚡generateTitleAssets`, `⚡generateTshirtAsset`, `⚡saveSinglePostImage`, `runAssembleAsset` | `⚡buildSinglePostCanvaHandoff`, `spLoadCard` |
| assembly_manifest | Assembly Manifest | rich_text | string | `⚡refineAssetManifest`, `⚡updateAssetManifestFields` | `⚡refineAssetManifest`, `⚡updateAssetManifestFields`, `renderCarouselFromManifestCore`, `runAssembleAsset` |
| assembly_review_page | Assembly Review Page | url | — | `runAssembleAsset` | `⚡getTitles` |
| asset_class | Asset Class | select: Publishable · Pillar | — | `⚡createAsset`, `⚡createDevAssets`, `⚡generateTitleAssets`, `⚡premiumBank`, `createRunAssets` +5 | `createRunAssets`, `⚡getDevAssetsTable`, `⚡ivRegenerateAll`, `stampParentAsset`, `writeHubNewsPost` |
| asset_status | Asset Status | select: Publish · Review · Published · Delete · Development · Planning · Idea | — | `⚡generateTitleAssets`, `⚡updatePublishFields`, `publishHubSectionSelection`, `⚡clientStudioLink`, `⚡sendAssetToBuffer` +56 | `⚡backfillHubProductChain`, `⚡getLandingPages`, `⚡getPublishedAssets`, `⚡getDevTitles`, `⚡getHubBuildStatus` +89 |
| asset_title | Asset Title | title | string | `⚡generateTitleAssets`, `⚡createDevAssets`, `⚡backfillHubProductChain`, `⚡cplanAssetEdit`, `⚡createAsset` +36 | `writeContractAsset`, `pubContext`, `⚡assetWriterContext`, `⚡backfillHubProductChain`, `⚡cplanFindAssets` +102 |
| asset_type | Asset Type | select (95 options, below) | — | `⚡generateTitleAssets`, `⚡backfillHubProductChain`, `⚡cplanAssetBulkEdit`, `⚡cplanAssetEdit`, `⚡createAsset` +38 | `newsletterPanel`, `⚡assetModal`, `⚡updatePublishFields`, `hubWidgetAction`, `writeContractAsset` +125 |
| body | Body | rich_text | string | `⚡generateTitleAssets`, `qaProductStep`, `writeHubNewsletterIssue`, `writeOffsiteArticle`, `⚡backfillHubProductChain` +24 | `⚡backfillHubProductChain`, `⚡generateOfferImage`, `⚡generateSocialBackgroundForAsset`, `⚡getAssetsByCampaign`, `⚡getHubProjectExperience` +8 |
| brief | brief | rich_text | string | — | — |
| call_to_action | Call to Action | rich_text | string | — | — |
| campaign | Campaign | relation → Campaigns | — | `⚡generateTitleAssets`, `⚡backfillHubProductChain`, `qaProductStep`, `⚡buildStrategyFromAsset`, `⚡createAsset` +84 | `⚡generateTitleAssets`, `⚡getHubBuildStatus`, `⚡runSeoAudit`, `⚡generateKeywordClusters`, `⚡getCampaignGrowthStrategies` +258 |
| campaign_id | Campaign ID | rich_text | string | `⚡createSmAccount`, `⚡updateSmAccount` | `⚡getSmAccounts` |
| canva_link | Canva Link | url | — | `⚡generateTitleAssets`, `⚡createDesignSpec`, `⚡duplicateDesignSpec`, `⚡generateCampaignDesignSpecs`, `⚡updateDesignSpec` +1 | `⚡getCarouselTemplates`, `⚡generateTitleSubheads`, `⚡getTitles`, `⚡resolveCarouselAsset`, `publishCarouselSlides` +1 |
| canva_template | Canva Template | url | — | `⚡generateTitleAssets` | `spLoadCard`, `⚡buildSinglePostCanvaHandoff`, `⚡getTitles`, `⚡listSinglePostsAwaitingCanva` |
| capture_form | Capture Form | rich_text | string | `⚡generateTitleAssets`, `⚡runHubEmailSequence`, `writeHubNewsletterIssue` | — |
| card_kicker | Card Kicker | rich_text | string | — | — |
| card_title | Card Title | rich_text | string | — | — |
| carousel_id | Carousel ID | rich_text | string | `⚡generateTitleAssets` | `⚡getTitles`, `spCarouselSlides`, `spLoadCard` |
| carousel_specification | Carousel Specification | relation → `collection://dc82b84a-6a40-490c-a18b-7176982d6ba1` | — | `buildCarouselSpecDraft` | `buildCarouselSpecDraft` |
| channel | Channel | rich_text | string | `runAssembleAsset` | — |
| cohort | Cohort | multi_select: LI · Hub · offer · posts · email · interview | — | `⚡assetCohorts`, `⚡generateViralPillar`, `⚡runHubEmailSequence` | `⚡assetCohorts`, `⚡getDevAssetsTable` |
| components | Components | relation → Assets | — | — | `⚡getAssetsByCampaign`, `⚡getTitleAssets` |
| content_hub | Content Hub | select (12 options, below) | — | `⚡generateTitleAssets`, `⚡backfillHubProductChain`, `⚡createDevAssets`, `⚡premiumBank`, `⚡scaffoldHub` +4 | `hubRefreshPlacedAsset`, `hubSectionAssetRows`, `⚡backfillHubBlog`, `⚡getHubBuildStatus`, `⚡premiumBank` +15 |
| content_strategy | Content Strategy | relation → Titles | — | `⚡generateTitleAssets`, `⚡backfillHubProductChain`, `⚡createAsset`, `qaProductStep`, `⚡clientStudioLink` +31 | `⚡generateTitleAssets`, `⚡digestPreview`, `⚡getNextSlots`, `⚡assetWriterContext`, `⚡digestFlagInterview` +108 |
| content_url | Content URL | url | — | `⚡updatePublishFields`, `⚡backfillHubBlog`, `⚡backfillHubProductChain`, `⚡generateTitleAssets`, `⚡refreshBlogAssetFromPillar` +7 | `⚡backfillHubProductChain`, `⚡getDevAssetsTable`, `⚡updatePublishFields`, `getWritableAsset`, `hubAssetRoutedState` +8 |
| craigslist_listing | Craigslist Listing | rich_text | string | `⚡generateListingAsset` | `⚡getTitles` |
| cta_label | CTA Label | rich_text | string | `hubWidgetAction` | `offerBlogParts`, `hubRefreshPlacedAsset`, `publishSubPage`, `widgetRender` |
| curated_resources | Curated Resources | rich_text | string | — | — |
| dall_e_prompt | DALL-E Prompt | rich_text | string | `⚡generateTshirtAsset` | `⚡getTitles` |
| data_and_signals | Data & Signals | rich_text | string | — | — |
| deadline | Deadline | date | — | `⚡setAssetDeadline`, `runAssetBackfillTick`, `vsAttach` | `runAssetBackfillTick` |
| deploy_list | Deploy List | rich_text | JSON array | `⚡planDoc` | `⚡planDoc` |
| deploy_path | Deploy Path | rich_text | string | — | — |
| deployment_status | Deployment Status | select: Not Deployed · Scheduled · Deployed · Not Applicable | — | `⚡createAsset`, `⚡updatePublishFields`, `publishHubAssetToLiveSite`, `publishOfferAssetBlog`, `publishSubPage` +2 | `⚡getDevAssetsTable`, `getWritableAsset`, `hubAssetRoutedState`, `hubRefreshPlacedAsset`, `hubRepublishSweep` +2 |
| description | Description | rich_text | string | `storySeriesWrite`, `storyWrite`, `⚡addTool`, `⚡addWorkExperience`, `⚡createEcosystemProduct` +10 | `⚡generateProductCharacters`, `⚡generateTitleAssets`, `⚡getHubPalette`, `⚡getViralArcOptions`, `⚡regenerateStrategySlots` +17 |
| design_link | Design Link | url | — | `⚡createPrintifyTshirtProduct`, `⚡generateTitleAssets`, `⚡saveSinglePostImage`, `⚡setAssetDesignLink`, `⚡updateAssetField` +4 | `gatherAssetProductionContext`, `⚡getAssetsByCampaign`, `⚡getLoginAssets`, `⚡getTitleAssets`, `⚡getTitles` +6 |
| design_notes | Design Notes | rich_text | string | `⚡saveImageGuidance`, `⚡generateCarouselPreview`, `⚡generateTextVideoScript`, `⚡generateTitleAssets`, `⚡pushHubPalette` +3 | `⚡generateResearchDesign`, `⚡getHubDesignBriefPrompt`, `⚡getHubLogoPrompt`, `⚡getHubDesignHistory`, `⚡getHubPalette` +4 |
| etsy_tags | Etsy Tags | rich_text | string | `⚡generateListingAsset` | `⚡getTitles`, `⚡publishListingToEtsy` |
| executive_summary | Executive Summary | rich_text | string | `reportBuild` | — |
| external_keep | External Keep | select: Literal · Verbatim · Light edit · Rewrite | — | `⚡assetPrewrite`, `⚡importAssetItem`, `briefImportApply`, `extEnsureProps` | `writeContractAsset`, `extWriteGet` |
| external_kept | External Kept % | number | — | `extEnsureProps`, `writeContractAsset` | `extFoundCopy`, `extWriteGet` |
| external_source | External Source | rich_text | string | `extEnsureProps`, `extWriteClear`, `extWriteSet` | `extWriteGet` |
| external_write | External Write | rich_text | string | `extEnsureProps`, `extWriteClear`, `extWriteSet` | `⚡runWriter`, `etsyCopy`, `extWriteGet`, `extWriteMigrateTick`, `fbState` +1 |
| eyebrow | Eyebrow | rich_text | string | — | — |
| fact_check | Fact Check | select: Needs edits | — | `⚡generateFactCheck` | — |
| facts | Facts | rich_text | string | — | — |
| faq | FAQ | rich_text | string | — | — |
| fb_marketplace_listing | FB Marketplace Listing | rich_text | string | `⚡generateListingAsset` | `⚡getTitles` |
| feature_analysis | Feature Analysis | rich_text | string | — | — |
| final_media_file | Final Media File | url | — | `⚡uploadAssetDesignFile`, `⚡uploadCarouselSlides`, `renderCarouselFromManifestCore`, `runAssembleAsset` | `⚡createPrintifyTshirtProduct`, `⚡getTitles`, `⚡updatePrintifyTshirtProduct` |
| format | Format | rich_text | string | `⚡createRun`, `⚡generateViralPillar`, `storyCronEnqueue` | `⚡getContentOutputStats` |
| gig_category | Gig Category | rich_text | string | — | — |
| grade_notes | Grade Notes | rich_text | string | `⚡generateTitleAssets` | `⚡getTitles` |
| grade_score | Grade Score | number | — | `⚡generateTitleAssets` | `⚡getTitles` |
| hashtags | Hashtags | rich_text | string | `⚡generateTitleAssets`, `⚡generateLongformScript`, `⚡generateTshirtAsset`, `⚡repassCaption`, `⚡updatePublishFields` +1 | `⚡createPrintifyTshirtProduct`, `⚡getTitles`, `⚡publishYouTube`, `⚡repassCaption`, `⚡sendAssetToBuffer` +3 |
| headline_accent | Headline Accent | rich_text | string | — | `titlePageData` |
| headline_primary | Headline Primary | rich_text | string | — | `titlePageData` |
| hook | Hook | rich_text | string | — | — |
| hub_contact | Hub Contact | rich_text | string | — | — |
| hub_page_copy | Hub Page Copy | rich_text | string | — | — |
| hub_placement | Hub Placement | rich_text | string | `ensure` | `ensure` |
| hub_section | Hub Section | select: News · Articles · Offers · Unlisted · Main Offering · CTA · Interactive · Sub Page | — | `pubHubSet`, `⚡updatePublishFields`, `createTopicalAssets`, `handleInteractiveTool`, `hubDummiesCreate` +3 | `hubSectionAssetRows`, `pubContext`, `⚡getDevAssetsTable`, `⚡getHubBuildStatus`, `⚡getTitles` +7 |
| image_prompt_blog_thumbnail | Image Prompt (Blog Thumbnail) | rich_text | string | — | `⚡getTitles` |
| image_prompt_ig_background | Image Prompt (IG Background) | rich_text | string | — | `⚡getTitles` |
| images | Images | file | — | `⚡deleteAssetImage`, `⚡duplicateAsset`, `⚡generateCarouselPreview`, `⚡generateTextVideoScript`, `⚡refineCarouselPreview` +3 | `⚡duplicateAsset`, `gatherAssetProductionContext` |
| initiative | Initiative | rich_text | string | `⚡cplanAssetBulkEdit`, `⚡cplanAssetEdit`, `⚡createAsset`, `⚡initiativeBuildAsset`, `⚡member` | `⚡initiativeNames`, `⚡getDevAssetsTable`, `⚡getInitiatives` |
| input_app | Input App | rich_text | string | `inputAppEnsureProp`, `stampInputApp`, `studioAssetCreate` | `⚡getDevAssetsTable` |
| instagram_background | Instagram Background | url | — | `⚡updatePublishFields` | `⚡assetModal`, `⚡getTitles`, `⚡hyperframesReel`, `pubContext`, `storyAsset` +1 |
| instagram_background_source | Instagram Background Source | url | — | `⚡updatePublishFields` | `⚡getTitles`, `pubContext` |
| interview_keep | Interview Keep | select: Verbatim · Light edit · Integrated · Research-led · Q&A | — | `⚡writeStyle`, `writeStyleEnsureProps` | `⚡assetModal`, `hubRefreshPlacedAsset`, `writeStyleOf` |
| interview_kept | Interview Kept % | number | — | `writeContractAsset`, `writeQaAsset`, `writeStyleEnsureProps`, `writeTopicalPost` | `⚡writeStyle`, `extFoundCopy`, `getWritableAsset` |
| interview_required | Interview Required | checkbox | — | `⚡createAsset` | `⚡getDevAssetsTable` |
| interview_sync | Interview Sync | select: Out of Sync · Regenerate · Out of Sync · Review · In Sync | — | `ivMarkDownstream`, `⚡markInterviewSync`, `hubRefreshPlacedAsset`, `topicalSaveWriting`, `writeContractAsset` +2 | `ivSyncFlags`, `⚡getDevAssetsTable`, `hubRefreshPlacedAsset`, `hubSectionAssetRows` |
| interview_use | Interview Use | rich_text | string | — | — |
| interviews | Interviews | relation → `collection://dee10f93-cb80-4f78-b1ea-8233ed8a3c6b` | — | — | — |
| keyword_seed | Keyword Seed | rich_text | string | `seriesKeywordSeed` | `⚡assetModal`, `writeContractAsset` |
| kit_version | Kit Version | rich_text | string | — | — |
| last_edited | Last Edited | last_edited_time (computed) | — | — | — |
| last_repost_reminder | Last Repost Reminder | date | — | — | — |
| library | Library | file | — | `libraryArchive`, `vsAttach`, `vsLibraryAdd` | — |
| link_or_cta | Link or CTA | url | — | `runAssembleAsset` | `publishSubPage` |
| listing_photos | Listing Photos | file | — | `⚡uploadListingPhoto`, `⚡removeListingPhoto` | `⚡uploadListingPhoto`, `⚡getTitles`, `⚡publishListingToEtsy`, `⚡removeListingPhoto`, `etsyImages` |
| login | Login | relation → `collection://015d05ea-baa5-4dae-a855-5f128d3c31bf` | — | `⚡generateTitleAssets`, `⚡createRun`, `⚡createSmAccount`, `⚡duplicateAsset`, `⚡generateListingAsset` +2 | `⚡createPrintifyTshirtProduct`, `⚡getAssetsByCampaign`, `⚡getEtsyReadinessStates`, `⚡getEtsyReturnPolicies`, `⚡getEtsyShippingProfiles` +6 |
| longform_background | Longform Background | url | — | `⚡longformBackgrounds` | `lfBuildEpisode`, `⚡longformBackgrounds`, `⚡saveLongformRender` |
| marketing_plan | Marketing Plan | rich_text | string | `⚡planDoc` | `⚡planDoc` |
| marketplace_availability | Marketplace Availability | select: Single item · In stock | — | — | — |
| marketplace_category | Marketplace Category | rich_text | string | — | — |
| marketplace_condition | Marketplace Condition | select: New · Used - Like New · Used - Good · Used - Fair | — | — | — |
| marketplace_delivery | Marketplace Delivery | select: Local pickup · Shipping · Local pickup + Shipping | — | — | — |
| marketplace_location | Marketplace Location | rich_text | string | — | — |
| marketplace_price | Marketplace Price | number | — | — | — |
| marketplace_quantity | Marketplace Quantity | number | — | — | — |
| marketplace_url | Marketplace URL | url | — | — | `titlePageData` |
| method | Method | relation → Methods | — | `⚡backfillAssetMethods`, `⚡backfillHubProductChain`, `⚡duplicateAsset`, `⚡generateStrategySection`, `⚡runHubEmailSequence` +7 | `⚡getDevAssetsTable`, `⚡getHubMethodMatrix`, `⚡getTitles`, `digestWriteIssue`, `⚡assetWriterContext` +15 |
| nav_label | Nav Label | rich_text | string | — | `publishSubPage` |
| notes | Notes | rich_text | string | `⚡generateTitleAssets`, `createTopicalAssets`, `⚡addEducation`, `⚡addJobBoard`, `⚡addProductMethod` +22 | `⚡generateLongformScript`, `⚡getResearch`, `hcConvertNotes`, `⚡createProductFromAffiliate`, `⚡generateCampaignDesignSpecs` +15 |
| offer_page | Offer Page | rich_text | string | — | `hubRefreshPlacedAsset`, `offerBlogParts`, `thumbnailAssetSubject`, `titlePageData` |
| outline | Outline | rich_text | string | `ivSaveOutline` | — |
| page_html | Page HTML | rich_text | string | — | `offerBlogParts`, `pageHtmlOf` |
| parent_asset | Parent Asset | relation → Assets | — | `⚡clientStudioLink`, `⚡createAsset`, `⚡createDevAssets`, `⚡premiumBank`, `⚡publishDigestEmail` +7 | `hubWidgetAction`, `⚡digestFlagInterview`, `⚡getDevAssetsTable`, `newsletterPanel`, `pubContext` +23 |
| pillar_readiness | Pillar Readiness | select: Unwritten · Writing · Review · Ready | — | `⚡createAsset`, `⚡createDevAssets`, `adStep`, `writeParentAsset` | `⚡getDevAssetsTable`, `⚡getDigests`, `digestVerifyAsset`, `writeHubNewsPost` |
| pillar_sync | Pillar Sync | select: In Sync · Out of Sync | — | `⚡createAsset`, `writeParentAsset` | `⚡getDevAssetsTable` |
| pillar_type | Pillar Type | select (11 options, below) | — | `⚡createAsset`, `⚡createDevAssets`, `⚡premiumBank` | `isDigestParentPage`, `⚡cplanCreateAsset`, `⚡createDevAssets`, `⚡hubResetSweep`, `⚡newsletterVerifySources` +3 |
| placed_in_hub | Placed In Hub | checkbox | — | `ensure` | `ensure` |
| platform | Platform | relation → `collection://588d6b70-ac04-4c49-8446-fc2c7dde92d5` | — | `⚡generateTitleAssets`, `buildCarouselSpecDraft`, `⚡createAndAttachMethod`, `⚡createSmAccount`, `⚡duplicateAsset` +13 | `⚡getNextSlots`, `⚡approveSmPost`, `⚡duplicateAsset`, `⚡getSmPosts` |
| platform_name | Platform Name | select (19 options, below) | — | `⚡generateTitleAssets`, `⚡createAsset`, `⚡duplicateAsset`, `⚡generateListingAsset`, `⚡generateLongformScript` +12 | `gatherAssetProductionContext`, `⚡assetModal`, `⚡assetWriterContext`, `⚡bufferChannelsForAsset`, `⚡duplicateAsset` +12 |
| platform_title | Platform Title | rich_text | string | `⚡generateTitleAssets`, `writeHubNewsletterIssue`, `writeOffsiteArticle`, `⚡backfillHubProductChain`, `⚡generateListingAsset` +10 | `⚡backfillHubProductChain`, `⚡publishYouTube`, `fbState`, `hubFeedEntries`, `hubSectionAssetRows` +35 |
| platform_url | Platform URL | rollup (computed) | — | — | — |
| post_caption | Post Caption | rich_text | string | `⚡generateTitleAssets`, `⚡applyFactFixes`, `⚡generateLongformScript`, `⚡generateTshirtAsset`, `⚡repassCaption` +3 | `⚡applyFactFixes`, `⚡getTitles`, `⚡publishYouTube`, `⚡repassCaption`, `⚡sendAssetToBuffer` +4 |
| post_image | Post Image | url | — | `⚡generateSinglePostFullCreative`, `⚡updatePublishFields` | `writeContractAsset`, `⚡assetModal`, `⚡buildSinglePostCanvaHandoff`, `⚡getTitles`, `⚡hyperframesReel` +8 |
| post_image_source | Post Image Source | url | — | `⚡updatePublishFields` | `⚡getTitles`, `pubContext`, `spCarouselSlides` |
| practical_application | Practical Application | rich_text | string | — | — |
| preview_text | Preview Text | rich_text | string | — | `nlSendOnPublish` |
| pricing_tiers | Pricing Tiers | rich_text | string | — | — |
| product | Product | relation → Products | — | `⚡generateTitleAssets`, `⚡buildStrategyFromAsset`, `⚡createAsset`, `⚡launchStrategyRun`, `createGroupingSlots` +42 | `digestMove`, `kwHubCleanPlan`, `⚡assetWriterContext`, `⚡backfillHubProductChain`, `⚡premiumBank` +49 |
| product_link | Product Link | url | — | `⚡createPrintifyTshirtProduct`, `⚡refreshPrintifyProductLink`, `⚡updatePublishFields`, `etsyEnsureProps`, `fbListingAction` +1 | `postSliderSlides`, `⚡getTitles`, `⚡refreshPrintifyProductLink`, `etsyRow`, `getWritableAsset` +1 |
| production_assembly_package | Production Assembly Package | rich_text | string | — | `⚡refineAssetManifest`, `⚡updateAssetManifestFields`, `runAssembleAsset` |
| publishing | Publishing | select: Not Started · Ready to Publish · Scheduled · Published | — | `publishTopicalAsset`, `runAssembleAsset` | — |
| publishing_date | Publishing Date | date | — | `⚡buildStrategyFromAsset`, `⚡getNextSlots`, `⚡saveHubOutputGoals`, `⚡updatePublishFields`, `runAssembleAsset` +1 | `⚡buildStrategyFromAsset`, `⚡getNextSlots`, `⚡getDevAssetsTable`, `⚡getHubMethodMatrix`, `⚡getOutputOverview` +7 |
| resume_document | Resume Document | file | — | — | — |
| run | Run | rich_text | string | `woodworkMoveTick`, `⚡importAssetItem`, `⚡member`, `briefImportApply`, `createRunAssets` +3 | `⚡runWriter`, `hubWidgetAction`, `postSliderSlides`, `runAssetBackfillTick`, `runRollup` +2 |
| run_status | Run Status | select: Queued · Posted · Tracked · Held | — | `createRunAssets`, `⚡sendAssetToBuffer`, `setRunStatus` | `⚡getDevAssetsTable`, `createRunAssets`, `runEnsureProps` |
| search_tags | Search Tags | rich_text | string | — | `etsyCopy`, `fbState` |
| selling_points | Selling Points | rich_text | string | `offerDeployRun` | — |
| site_url | Site URL | url | — | `⚡backfillHubProductChain`, `⚡generateTitleAssets`, `⚡scaffoldHub`, `⚡scaffoldLandingPage`, `handleInteractiveTool` +2 | `⚡backfillHubProductChain`, `⚡getDevAssetsTable`, `getCampaigns`, `getWritableAsset`, `hubAssetRoutedState` +4 |
| slide | Slide | number | — | `⚡generateTitleAssets` | `⚡getTitles`, `spCarouselSlides`, `spLoadCard` |
| source_references | Source References | rich_text | string | `handleInteractiveTool`, `runAssembleAsset` | — |
| stack | Stack | rich_text | string | `⚡cplanAssetBulkEdit`, `⚡cplanAssetEdit`, `⚡createAsset` | `⚡stackRegistry` |
| status | Status | select: Draft · Ready · Live · Needs Revision | — | `⚡buildStrategyFromAsset`, `⚡generateTitleAssets`, `buildCarouselSpecDraft`, `⚡generateTitleFromSlot`, `⚡generateViralPillar` +132 | `⚡getMorningBriefing`, `⚡getRecentTitles`, `runBulkLinksNightly`, `⚡getExplodeQueue`, `⚡getHubBuildStatus` +53 |
| story_areas | Story Areas | rich_text | string | — | `⚡assetModal`, `assetReelSpec`, `titlePageData` |
| strategy_slot | Strategy Slot | relation → `collection://e695949a-ed47-4de0-8489-27f92d7e470a` | — | `⚡buildStrategyFromAsset`, `⚡getNextSlots`, `⚡deleteGrowthStrategy`, `⚡generateTitleFromSlot`, `⚡generateViralPillar` +1 | `⚡getDevAssetsTable`, `runStrategySequenceReminders`, `⚡getNextSlots`, `⚡deleteGrowthStrategy` |
| studio_url | Studio URL | url | — | `⚡clientStudioLink`, `⚡studioAssetBackfill`, `studioAssetCreate`, `studioUrlEnsureProp` | — |
| sub_initiative | Sub Initiative | rich_text | string | `⚡cplanAssetBulkEdit`, `⚡cplanAssetEdit`, `⚡createAsset`, `⚡initiativeNames`, `⚡titleSubBulk` +1 | `⚡getDevAssetsTable`, `⚡initiativeNames`, `⚡getInitiatives`, `titleSubEnsure` |
| subscriber_extra | Subscriber Extra | rich_text | string | — | — |
| text_video_spec | Text Video Spec | relation → `collection://048f8ac8-e0c4-437c-b623-5f023fbf78f7` | — | — | — |
| thumbnail | Thumbnail | url | — | `⚡createPrintifyTshirtProduct`, `⚡updatePrintifyTshirtProduct`, `⚡updatePublishFields`, `⚡uploadAssetThumbnail`, `⚡uploadCarouselSlides` +2 | `⚡publishYouTube`, `⚡getTitles`, `⚡refreshBlogAssetFromPillar`, `publishOfferToHub`, `republishBlogThumbnailToLiveSite` |
| thumbnail_source | Thumbnail Source | url | — | `⚡updatePublishFields` | `⚡getTitles`, `pubContext` |
| thumbnail_text | Thumbnail Text | rich_text | string | `⚡generateLongformScript`, `⚡generateTitleAssets`, `⚡generateYouTubeThumbnail` | `⚡generateYouTubeThumbnail`, `⚡getTitles` |
| usr | usr | rollup (computed) | — | — | — |
| video_spec | Video Spec | rich_text | JSON object | `⚡generateLongformScript`, `⚡generateTitleAssets`, `assetReelSpec`, `lfSaveSpec`, `storySeriesWrite` +2 | `⚡assetModal`, `⚡hyperframesReel`, `⚡sendAssetToBuffer`, `lfLoadAsset`, `storyAsset` +1 |
| video_task_id | Video Task ID | rich_text | string | `⚡updateAssetVideoTaskId` | — |
| video_url | Video URL | url | — | `⚡updatePublishFields`, `hfAssetPatch`, `hfFinalize`, `watchCandidateAction`, `writeTopicalYouTube` | `⚡sendAssetToBuffer`, `⚡getTitles`, `⚡publishYouTube`, `⚡saveLongformRender`, `getWritableAsset` +3 |
| visual_production_brief | Visual Production Brief | rich_text | string | — | `⚡refineAssetManifest`, `⚡updateAssetManifestFields`, `runAssembleAsset` |
| watch_link | Watch Link | url | — | `⚡publishYouTube`, `⚡setYouTubeUrl` | `⚡saveLongformRender` |
| widget_area | Widget Area | select: Top · Bottom | — | `hubWidgetAction`, `widgetEnsureProps` | `widgetRender` |
| widget_order | Widget Order | number | — | `hubWidgetAction` | `widgetRender` |
| write_purpose | Write Purpose | select: SEO · Engagement · Information | — | `⚡writeStyle`, `writeStyleEnsureProps` | `⚡assetModal`, `writeStyleOf` |
| writer_directions | Writer Directions | rich_text | string | `⚡cplanAssetBulkEdit`, `⚡cplanAssetEdit`, `⚡initiativeBuildAsset`, `offerDeployRun` | `⚡assetModal`, `writeContractAsset` |
| written_without_interview | Written Without Interview | checkbox | — | — | — |
| youtube_url | YouTube URL | url | — | `⚡publishYouTube`, `⚡setYouTubeUrl` | `⚡setYouTubeUrl`, `⚡saveLongformRender` |

Shared names (the same property name exists in another of the six databases): Campaign (Research, Titles, Assets); Cohort (Titles, Assets); Description (Assets, Products); Design Notes (Research, Assets); Format (Titles, Assets); Hub Placement (Titles, Assets, Products); Interviews (Titles, Assets, Products); Last Edited (Titles, Assets, Products); Notes (Research, Campaigns, Titles, Assets, Products, Methods); Placed In Hub (Titles, Assets, Products); Platform (Assets, Methods); Status (Research, Campaigns, Titles, Assets, Products, Methods); Strategy Slot (Titles, Assets).

## Options

**Asset Type** (select, 95): Body Text · Headline · Subhead · Bio · Gig Description · Proposal · CTA · Image Brief · Profile Section · Imagery · Microsite · Post · live site · Graphic · drawing post simple · drawing post · carousel · avatar video · text video · explainer video · resume · carousel — Template CSV Export · carousel — Hidden Potential Template CSV Export · carousel — Benefits Carousel Template CSV Export · carousel — Benefits Carousel LTE Template CSV Export · LinkedIn Post · t shirt · carousel — Benefits Carousel BRN Template CSV Export · listing · SEO Post · Offer – Content Hub · Blog - SEO - News · Content Hub · Landing Page · hook post · single post · QA – Sales · QA – Product · YouTube Longform · single post carousel · Newsletter Free · Product · blog post · Newsletter Issue · email hub main - newsletter · Carousels · blog news SEO · Newsletter paid · podcast · Pinterest · Short videos · Topical Post · Youtube Long Form QA · Off-site Article · single post - main social media · Offer · Topical - YouTube · Topical - SEO Post · Generic · QA - Story · Client Studio · Profile - Checklist · Profile - Headline · Profile - About · Profile - Skills · Profile - Experience · Profile - Education · Profile - Portfolio Project · Profile - Intro Video · Profile - Image Brief · Profile - Further Projects · single post story · Digest Parent · sub page · social reel informative · External Parent · Ebook Chapter · Offer Roundup · Series · personal story · Etsy Listing · Post Slider · Facebook Marketplace Listing · Story · Run · Direct Sales Email · Event · Hub · Call · Plan · Report · Hub - Email Welcome Sequence · Interview · Writer Brief · Single Post Video Short

**Content Hub** (select, 12): ai-implementation · care-gap · creative-flow-guitar · home-services · mountainwize · owners-rep · sunflower-acres · surf-vacations · sustainable-aquarium · multifamily-acquisitions · medicare-services-consulting · construction-project-management

**Pillar Type** (select, 11): Digest · Long Form Topical · Long Form Sales · Product · Interactivity · Job Application · Marketplace Listing · Generic · Pillar — Weekly Digest · Series · Profile

**Platform Name** (select, 19): LinkedIn · Beehiiv · WordPress · Fiverr · Upwork · Blog · Reddit · Email · Source Content · Substack · YouTube · Instagram · X / Twitter · Other · Pillar · TikTok · live site · listing · etsy
