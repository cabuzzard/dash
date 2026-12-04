# Research — schema

Notion database `557e6b7b8c434a578d45ecb0a8329f63` (worker constant `RESEARCH_DB`), data source `collection://7b09bfb6-4374-41dd-bd5a-b0f3086380ea`. Live schema read 2026-12-04: 69 properties, 42 named by the worker.

**How to read this file.** One row per property in the live Notion schema. **key** is the stable machine name: dotted for hub kit fields (the keys in `docs/schemas/*.md`), snake_case of the property name otherwise. **Notion property** is the exact name the worker must use. **type** is the Notion type (rich_text = Notion "text"). **text format** says how a text value is written: `string` = one value, any structure inside it belongs to the code that reads it and is not declared here; the hub kit formats are defined in [research.md](research.md#text-formats). **writes / reads** name the worker functions (`⚡` = a dashboard action) whose source names this property in a Notion write or read position, as extracted by `scripts/spec/worker-properties.cjs` at the cutover commit; `—` = the worker never names it. A property name shared by several databases (see the note after the table) lists every function that names it, whichever database that function touches.

**Changing this file.** The live Notion schema and this file must agree. Add a property here in the same commit that makes the worker touch it; `scripts/spec/check-spec.cjs` (check 2, deploy-blocking) fails when the worker names a property that no schema file lists.

## Hub kit

A hub's kit (soul, audience, voice, design: the blank forms in `docs/schemas/*.md`) lives on that hub's one Research record, one Notion property per kit field. The 12 hub records, with their kit fields as of 2026-12-04, are in `tests/fixtures/spec/research-kits.json`. This is the key → property mapping the worker must use; the "text format" names are defined under [Text formats](#text-formats).

| kit key | Notion property | kit schema type | text format | filled (of 12 hubs) |
|---|---|---|---|---|
| `soul.purpose` | Soul Purpose | string | prose | 12 |
| `soul.stands_for` | Soul Stands For | string | prose | 11 |
| `audience.person` | Audience Person | string | prose | 11 |
| `audience.wants` | Audience Wants | array of string | prose | 0 |
| `audience.pains` | Audience Pains | array of string | prose | 11 |
| `audience.day` | Audience Day | string | prose | 0 |
| `audience.tried` | Audience Tried | array of string | prose | 0 |
| `audience.yes_trigger` | Audience Yes Trigger | string | prose | 0 |
| `audience.never_say` | Audience Never Say | array of string | prose | 0 |
| `voice.tone` | Voice Tone | string | prose | 9 |
| `voice.word_rules` | Voice Word Rules | object of array | json | 0 |
| `voice.sentence_patterns` | Voice Sentence Patterns | array of string | prose | 0 |
| `voice.structure` | Voice Structure | string | prose | 9 |
| `voice.writing_guide` | Writing Guide | object | json | 9 |
| `design.palette` | Palette | object of hex | notes+json | 12 |
| `design.typography` | Fonts | object of string | notes+json | 12 |
| `design.typography.scale` | Typography Scale | object of string | json | 1 |
| `design.spacing` | Design Spacing | string | lines | 9 |
| `design.components` | Design Components | array of string | lines | 12 |
| `design.image_direction` | Photography Direction | object of string | prose+list | 6 |
| `design.format_recipes` | Format Recipes | object of object | json | 12 |
| `design.avoid` | Visual Avoid | object of string | prose+list | 12 |
| `design.register` | Visual Register | string | prose | 12 |
| `design.logo` | Logo Text | object of string | prose | 12 |
| `design.motion` | Design Motion | object of string | json | 9 |
| `design.text_overlay` | Text Overlay | object of string | json | 1 |
| `design.risk` | Design Risk | string | prose | 12 |

`design.logo` is `{text, asset}` in the kit schema; only the text has a property (Logo Text). `design.typography` is split: the slots in Fonts, the scale in Typography Scale. Legacy Holding and Noted Alternatives hold values parked during the Dec 3 kit migration (kept, never dropped) and are not kit fields.

## All properties

| key | Notion property | type | text format | writes | reads |
|---|---|---|---|---|---|
| approved_plate | Approved Plate | rich_text | string | `⚡getApprovedPlate` | `⚡getApprovedPlate`, `⚡saveHubContent`, `assembleImageBrief` |
| `audience.day` | Audience Day | rich_text | prose | — | — |
| `audience.never_say` | Audience Never Say | rich_text | prose | — | — |
| `audience.pains` | Audience Pains | rich_text | prose | — | — |
| `audience.person` | Audience Person | rich_text | prose | — | — |
| `audience.tried` | Audience Tried | rich_text | prose | — | — |
| `audience.wants` | Audience Wants | rich_text | prose | — | — |
| `audience.yes_trigger` | Audience Yes Trigger | rich_text | prose | — | — |
| campaign | Campaign | relation → Campaigns | — | `⚡generateTitleAssets`, `⚡backfillHubProductChain`, `qaProductStep`, `⚡buildStrategyFromAsset`, `⚡createAsset` +84 | `⚡generateTitleAssets`, `⚡getHubBuildStatus`, `⚡runSeoAudit`, `⚡generateKeywordClusters`, `⚡getCampaignGrowthStrategies` +258 |
| campaign_1 | Campaign 1 | relation → Campaigns | — | — | — |
| characters | Characters | rich_text | string | `⚡generateCampaignCharacters`, `⚡generateProductCharacters` | — |
| content_topics | Content Topics | rich_text | string | — | `⚡getHubPalette` |
| `design.components` | Design Components | rich_text | lines | — | — |
| `design.motion` | Design Motion | rich_text | json | — | — |
| design_notes | Design Notes | rich_text | string | `⚡saveImageGuidance`, `⚡generateCarouselPreview`, `⚡generateTextVideoScript`, `⚡generateTitleAssets`, `⚡pushHubPalette` +3 | `⚡generateResearchDesign`, `⚡getHubDesignBriefPrompt`, `⚡getHubLogoPrompt`, `⚡getHubDesignHistory`, `⚡getHubPalette` +4 |
| `design.risk` | Design Risk | rich_text | prose | — | — |
| `design.spacing` | Design Spacing | rich_text | lines | — | — |
| etsy_products | Etsy Products | rich_text | string | `⚡getEtsyProducts` | `⚡getProductResearch`, `⚡getResearch` |
| `design.typography` | Fonts | rich_text | notes+json | `⚡generateResearchFonts`, `⚡pushHubPalette` | `⚡getHubPalette`, `⚡getHubDesignBriefPrompt`, `⚡getHubDesignHistory`, `⚡getProduct`, `⚡getResearch` +2 |
| `design.format_recipes` | Format Recipes | rich_text | json | — | — |
| hub_email | Hub Email | rich_text | string | — | `hubRecordSync` |
| image_spec | Image Spec | rich_text | string | `⚡saveImageSpec`, `⚡pushHubPalette`, `⚡saveResearchDesignField` | `⚡getHubDesignHistory`, `⚡getHubPalette`, `⚡pushHubPalette`, `⚡saveHubContent`, `⚡saveImageSpec` +1 |
| influencer_intelligence | Influencer Intelligence | rich_text | string | `⚡addCreatorToDigest`, `⚡getTopYoutubeChannels` | `⚡addCreatorToDigest`, `⚡getChannelTopicsDigest`, `⚡getResearch` |
| job_board_listings | Job Board Listings | rich_text | string | `⚡getJobBoardListings`, `⚡getProductJobBoardListings`, `ensureProductStrategy` | `⚡generateJobAsset`, `⚡getProductStrategy`, `⚡getResearch` |
| kdp_best_sellers | KDP Best Sellers | rich_text | string | `⚡getKDPBestSellers` | `⚡getProductResearch`, `⚡getResearch` |
| key_message | Key Message | rich_text | string | `⚡updateKeyMessage` | `⚡getHubDesignBriefPrompt`, `⚡getHubPalette`, `⚡buildSkillHandoffPrompt`, `⚡createNewsBlogTitle`, `⚡generateStrategyField` +17 |
| keywords | Keywords | rich_text | string | `researchFor`, `⚡commitMasterKeywords`, `⚡createProduct`, `⚡createProductFromAffiliate`, `⚡generateProductKeywords` +9 | `⚡getHubPalette`, `⚡buildSkillHandoffPrompt`, `buildAssetPrecedenceContext`, `writePillarContent`, `⚡getHubKeywords` +46 |
| keywords_version | Keywords Version | number | — | `⚡generateStrategyField`, `⚡updateProductStrategyField`, `researchProductFields`, `bumpKeywordsVersion`, `ensureProductStrategy` | `researchProductFields`, `⚡getDevAssetsTable`, `⚡getHubAssetCreationOptions`, `⚡generateStrategyField`, `⚡getCampaignStrategies` +4 |
| last_updated | Last Updated | date | — | — | — |
| legacy_holding | Legacy Holding | rich_text | string | — | — |
| `design.logo` | Logo Text | rich_text | prose | — | `hubRecordSync` |
| market_update | Market Update | rich_text | string | — | — |
| marketing_intelligence | Marketing Intelligence | rich_text | string | — | — |
| meta_description | Meta Description | rich_text | string | — | `hubRecordSync` |
| meta_title | Meta Title | rich_text | string | — | `hubRecordSync` |
| name | Name | title | string | `⚡promoteMinedItem`, `resolvePostTypeId`, `⚡buildStrategyFromAsset`, `researchFor`, `⚡backfillStrategyPostTypes` +84 | `⚡getHubPalette`, `⚡getHubAssetCreationOptions`, `enrichUnprocessedSavedPosts`, `hubNewsTopicCandidates`, `⚡bufferSetChannel` +30 |
| news_feed | News Feed | rich_text | string | — | `⚡generateDigestIdeas`, `⚡getHubNews`, `⚡getProductResearch`, `⚡getResearch` |
| noted_alternatives | Noted Alternatives | rich_text | string | — | — |
| notes | Notes | rich_text | string | `⚡generateTitleAssets`, `createTopicalAssets`, `⚡addEducation`, `⚡addJobBoard`, `⚡addProductMethod` +22 | `⚡generateLongformScript`, `⚡getResearch`, `hcConvertNotes`, `⚡createProductFromAffiliate`, `⚡generateCampaignDesignSpecs` +15 |
| og_description | OG Description | rich_text | string | — | `hubRecordSync` |
| og_title | OG Title | rich_text | string | — | `hubRecordSync` |
| omit_keywords | Omit Keywords | rich_text | string | `⚡getOmitList`, `⚡saveOmitList` | `⚡getOmitList`, `⚡saveOmitList` |
| `design.palette` | Palette | rich_text | notes+json | `⚡generateResearchPalette`, `⚡pushHubPalette`, `⚡saveHubPalette` | `⚡getHubPalette`, `⚡getHubDesignBriefPrompt`, `⚡getHubDesignHistory`, `⚡getProduct`, `⚡getResearch` +2 |
| `design.image_direction` | Photography Direction | rich_text | prose+list | `⚡generateResearchDesign`, `⚡pushHubPalette`, `hubInitialDesignProps` | `⚡getHubDesignBriefPrompt`, `⚡getHubLogoPrompt`, `⚡getHubDesignHistory`, `⚡getHubPalette`, `assembleImageBrief` +1 |
| platforms_and_methods | Platforms & Methods | rich_text | string | — | `⚡getResearch` |
| product_ideas | Product Ideas | rich_text | string | `⚡getProductIdeas`, `runAllHubProductIdeas` | `⚡generateProductStrategy`, `⚡getProductResearch`, `⚡getResearch` |
| seed_channels | Seed Channels | rich_text | string | `⚡getSeedChannels` | `⚡getProductResearch`, `⚡getResearch` |
| `soul.purpose` | Soul Purpose | rich_text | prose | — | — |
| `soul.stands_for` | Soul Stands For | rich_text | prose | — | — |
| statement | Statement | rich_text | string | — | `⚡getHubPalette`, `⚡buildSkillHandoffPrompt`, `⚡createNewsBlogTitle`, `⚡generateStrategyField`, `⚡generateTitleAssets` +18 |
| status | Status | select: Draft · Current · Stale | — | `⚡buildStrategyFromAsset`, `⚡generateTitleAssets`, `buildCarouselSpecDraft`, `⚡generateTitleFromSlot`, `⚡generateViralPillar` +132 | `⚡getMorningBriefing`, `⚡getRecentTitles`, `runBulkLinksNightly`, `⚡getExplodeQueue`, `⚡getHubBuildStatus` +53 |
| `design.text_overlay` | Text Overlay | rich_text | json | — | — |
| thoughts | Thoughts | rich_text | string | — | `⚡generateProductStrategy`, `⚡getProductResearch`, `⚡getResearch` |
| tiktok_shop_products | TikTok Shop Products | rich_text | string | `⚡getTikTokShopProducts` | `⚡getProductResearch`, `⚡getResearch` |
| tiktok_trends | TikTok Trends | rich_text | string | `⚡runSmResearch` | `⚡approveSmPost`, `⚡generateMethodTitles`, `⚡getProductResearch`, `⚡getResearch`, `⚡researchAndGenerateCarouselTitles` |
| token_notes | Token Notes | rich_text | JSON object | — | `hubRecordSync` |
| trend_intelligence | Trend Intelligence | rich_text | string | `⚡getSMTrends` | `⚡generateDigestIdeas`, `⚡getHubPalette`, `⚡generateMethodTitles`, `⚡getProductResearch`, `⚡getResearch` +1 |
| trend_round_up | Trend Round-Up | rich_text | string | `⚡getChannelTopicsDigest` | `⚡generateDigestIdeas`, `⚡getResearch` |
| `design.typography.scale` | Typography Scale | rich_text | json | — | — |
| unique_opportunity | Unique Opportunity | rich_text | string | — | `⚡buildSkillHandoffPrompt`, `⚡generateStrategyField`, `⚡generateTitleAssets`, `⚡getHubDesignBriefPrompt`, `⚡getHubLogoPrompt` +15 |
| `design.avoid` | Visual Avoid | rich_text | prose+list | `⚡generateResearchDesign`, `⚡pushHubPalette`, `hubInitialDesignProps` | `⚡getHubDesignBriefPrompt`, `⚡getHubLogoPrompt`, `⚡getHubDesignHistory`, `⚡getHubPalette`, `assembleImageBrief` +1 |
| `design.register` | Visual Register | rich_text | prose | `⚡generateResearchDesign`, `⚡pushHubPalette`, `hubInitialDesignProps` | `⚡getHubDesignBriefPrompt`, `⚡getHubLogoPrompt`, `⚡getHubDesignHistory`, `⚡getHubPalette`, `assembleImageBrief` +1 |
| `voice.sentence_patterns` | Voice Sentence Patterns | rich_text | prose | — | — |
| `voice.structure` | Voice Structure | rich_text | prose | — | — |
| `voice.tone` | Voice Tone | rich_text | prose | — | — |
| `voice.word_rules` | Voice Word Rules | rich_text | json | — | — |
| web_page_url | Web Page URL | url | — | `⚡createMicrosite` | — |
| `voice.writing_guide` | Writing Guide | rich_text | json | — | — |
| youtube_outliers | YouTube Outliers | rich_text | string | `⚡getYouTubeOutliers` | `⚡getProductResearch`, `⚡getResearch` |

Shared names (the same property name exists in another of the six databases): Campaign (Research, Titles, Assets); Characters (Research, Products); Design Notes (Research, Assets); Fonts (Research, Products); Job Board Listings (Research, Products); Key Message (Research, Campaigns); Keywords (Research, Campaigns, Products); Name (Research, Campaigns, Products, Methods); Notes (Research, Campaigns, Titles, Assets, Products, Methods); Palette (Research, Products); Status (Research, Campaigns, Titles, Assets, Products, Methods).

## Text formats

A kit field's text is split into paragraphs at each blank line (`\n\n`). Its format names the shape those paragraphs must have. `scripts/spec/kit-text.cjs` reads and writes them, and check 3 in `scripts/spec/check-spec.cjs` confirms, for every filled kit field of the 12 hub records, that writing back what was read gives the same text, that the paragraphs have the declared shape, and that every key is one the kit schema declares.

- **prose**: free text, kept whole.
- **json**: one JSON object and nothing else. Its keys must be declared by the kit schema.
- **notes+json**: note paragraphs (provenance, a human-readable line), then one JSON object as the last paragraph. The object is the value; the notes are kept as they are.
- **lines**: one `key: value` per line, no blank line. For `design.components`, each line is one item of the schema's array.
- **prose+list**: prose paragraphs (the older summary), then a last paragraph of `- key: value` lines, optionally under one heading line ending in `:`. The list holds the value; its keys must be declared by the kit schema.

Fields no hub has filled yet (Audience Wants, Day, Tried, Yes Trigger, Never Say; Voice Word Rules, Sentence Patterns) carry the format that matches their kit schema type (json for objects, prose otherwise) until a hub fills one.

## Known gaps in the kit (recorded at the cutover, not fixed)

- Visual Avoid carries a key the design schema does not declare: `rejected looks (hubs.design.json design.avoided)`, on all 12 hubs. Check 3 lists it as known; any other undeclared key fails.
- Palette typing: the schema types every palette token as hex, but `line` holds `rgba(…)` on the hubs that have it, and `ratio`, `contrast`, `dark_sections` and `gradients` (Medicare only) hold prose rules.
- Format Recipes: the fields inside a recipe (aspect, background, composition, overlay, safe_area, subject, text_zone, variation, instructions; short_video has scenes) are not declared anywhere.
- Voice tone is stored twice: Voice Tone and Writing Guide's `tone` hold the same text on the 9 hubs that have both.
- List fields have no declared text encoding: audience.wants, pains, tried and never_say, voice.sentence_patterns are typed as arrays; the only one filled (Audience Pains) is prose.
