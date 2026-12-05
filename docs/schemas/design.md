# Design schema

The blank form for a hub's design. One governing schema; every hub gets a blank copy, filled from that hub's information flow. Filled values live in the hub's Notion Research record, fields matching this JSON exactly.

Schemas are additive: new fields are appended with new keys; existing keys are never renamed or repurposed.

Palette tokens and typography slots match `web/hub/hubs.design.json` (`tokens` and `fonts` per hub); spacing and components have no current source and stay blank until filled from a hub's information flow. Extended Dec 3, 2026 (E2–E11, operator-approved): the additional palette tokens and the typography scale come from the KV image spec (`color.*` and `type.*` remainders); image direction, format recipes, avoid, register, logo, motion, text overlay, and risk come from the KV image spec, the Research record, and `hubs.design.json` as mapped in the schema field inventory. Expanded Dec 4, 2026 (from the design scheme checklist): website layout and breakpoints, website motion, accessibility (focus states and alt text rules), the locked camera seed in image direction, and the visual-direction fields that translate the system to social surfaces — Instagram single posts and short video backgrounds. New fields start blank, filled from research.

```json
{
  "schema": "design",
  "version": 3,
  "fields": {
    "palette": {
      "type": "object",
      "description": "Palette: hex values per token for the hex tokens; the four rule tokens are written verbal rules, not hex. Both are kept — hex values are defined and the verbal rules stay.",
      "tokens": ["bg", "surface", "ink", "ink-head", "ink-soft", "line", "sea", "deep", "deep-ink", "accent", "paper", "primary", "highlight", "hero_tint", "image_bg", "contrast", "ratio", "dark_sections", "gradients"],
      "value_type": "hex",
      "hex_tokens": ["bg", "surface", "ink", "ink-head", "ink-soft", "line", "sea", "deep", "deep-ink", "accent", "paper", "primary", "highlight", "hero_tint", "image_bg"],
      "rule_tokens": ["contrast", "ratio", "dark_sections", "gradients"],
      "rule_value_type": "string",
      "rule_tokens_description": "Written verbal rules: contrast is the WCAG ratio (e.g. AA 4.5:1 body, 3:1 large text); ratio is the palette split (e.g. 60 bg / 30 primary family / 10 accent); dark_sections names which sections are dark; gradients is none, or exactly where a gradient is used."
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
      "fields": ["accents", "background", "camera", "cast", "composition", "expressions", "fill", "framing", "light", "line", "medium", "mood", "negative_space", "palette_use", "people", "poses", "props", "representation", "settings", "shading", "texture", "wardrobe", "seed"],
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
    },
    "layout": {
      "type": "object",
      "description": "Website layout: nav, hero, sections, footer, and responsive breakpoints.",
      "keys": ["nav", "hero", "sections", "footer", "breakpoints"],
      "value_type": "string"
    },
    "web_motion": {
      "type": "object",
      "description": "Website motion: transitions, hover states, scroll behavior — what moves and what stays still.",
      "keys": ["transitions", "hover", "scroll"],
      "value_type": "string"
    },
    "accessibility": {
      "type": "object",
      "description": "Accessibility rules: focus states and alt text rules. Contrast ratios live in the palette rule tokens.",
      "keys": ["focus", "alt_text"],
      "value_type": "string"
    },
    "instagram_single": {
      "type": "object",
      "description": "Visual direction for an Instagram single post (1:1 square): layout grid, type on the image, safe zones, thumbnail readability, and the look.",
      "keys": ["layout_grid", "type", "safe_zones", "thumbnail", "look"],
      "value_type": "string"
    },
    "short_video_bg": {
      "type": "object",
      "description": "Visual direction for a short video background (16:9): framing, light, color treatment, props, motion, and no people in the background itself.",
      "keys": ["framing", "light", "color", "props", "motion", "people"],
      "value_type": "string"
    }
  }
}
```
