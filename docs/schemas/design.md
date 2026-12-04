# Design schema

The blank form for a hub's design. One governing schema; every hub gets a blank copy, filled from that hub's information flow. Filled values live in the hub's Notion Research record, fields matching this JSON exactly.

Schemas are additive: new fields are appended with new keys; existing keys are never renamed or repurposed.

Palette tokens and typography slots match `web/hub/hubs.design.json` (`tokens` and `fonts` per hub); spacing and components have no current source and stay blank until filled from a hub's information flow. Extended Dec 3, 2026 (E2–E11, operator-approved): the additional palette tokens and the typography scale come from the KV image spec (`color.*` and `type.*` remainders); image direction, format recipes, avoid, register, logo, motion, text overlay, and risk come from the KV image spec, the Research record, and `hubs.design.json` as mapped in the schema field inventory.

```json
{
  "schema": "design",
  "version": 2,
  "fields": {
    "palette": {
      "type": "object",
      "description": "Palette in hex, one value per token.",
      "tokens": ["bg", "surface", "ink", "ink-head", "ink-soft", "line", "sea", "deep", "deep-ink", "accent", "paper", "primary", "highlight", "hero_tint", "image_bg", "contrast", "ratio", "dark_sections", "gradients"],
      "value_type": "hex"
    },
    "typography": {
      "type": "object",
      "description": "Typefaces by slot.",
      "slots": ["display", "body", "mono"],
      "value_type": "string",
      "scale": {
        "type": "object",
        "description": "Type scale: sizes, leading, tracking, weights.",
        "fields": ["body_leading", "body_size", "display_case", "display_leading", "display_tracking", "display_weight", "emphasis", "h1_size", "h2_size", "h3_size", "label_style", "measure", "numerals"],
        "value_type": "string"
      }
    },
    "spacing": {
      "type": "string",
      "description": "Spacing scale and rules."
    },
    "components": {
      "type": "array",
      "description": "Components and their look.",
      "value_type": "string"
    },
    "image_direction": {
      "type": "object",
      "description": "Image direction: how generated images should look.",
      "fields": ["accents", "background", "camera", "cast", "composition", "expressions", "fill", "framing", "light", "line", "medium", "mood", "negative_space", "palette_use", "people", "poses", "props", "representation", "settings", "shading", "texture", "wardrobe"],
      "value_type": "string"
    },
    "format_recipes": {
      "type": "object",
      "description": "One short recipe per format.",
      "formats": ["blog_thumb", "carousel_slide", "hero", "offer_bg", "signup", "social_square", "story", "youtube_thumb", "short_video"],
      "value_type": "object"
    },
    "avoid": {
      "type": "object",
      "description": "What to avoid.",
      "keys": ["colors", "stock_ai", "subjects", "type", "visual"],
      "value_type": "string"
    },
    "register": {
      "type": "string",
      "description": "The look and mood the research implies."
    },
    "logo": {
      "type": "object",
      "description": "Logo text and logo asset.",
      "keys": ["text", "asset"],
      "value_type": "string"
    },
    "motion": {
      "type": "object",
      "description": "Motion for video.",
      "keys": ["duration", "easing", "style"],
      "value_type": "string"
    },
    "text_overlay": {
      "type": "object",
      "description": "Text-on-image rule.",
      "keys": ["badge", "headline_font", "headline_size", "highlight", "max_words", "position"],
      "value_type": "string"
    },
    "risk": {
      "type": "string",
      "description": "The one aesthetic risk for this hub."
    }
  }
}
```
