# Design schema

The blank form for a hub's design. One governing schema; every hub gets a blank copy, filled from that hub's information flow. Filled values live in the hub's Notion Research record, fields matching this JSON exactly.

Schemas are additive: new fields are appended with new keys; existing keys are never renamed or repurposed.

Palette tokens and typography slots match `web/hub/hubs.design.json` (`tokens` and `fonts` per hub); spacing and components have no current source and stay blank until filled from a hub's information flow.

```json
{
  "schema": "design",
  "version": 1,
  "fields": {
    "palette": {
      "type": "object",
      "description": "Palette in hex, one value per token.",
      "tokens": ["bg", "surface", "ink", "ink-head", "ink-soft", "line", "sea", "deep", "deep-ink", "accent", "paper"],
      "value_type": "hex"
    },
    "typography": {
      "type": "object",
      "description": "Typefaces by slot.",
      "slots": ["display", "body", "mono"],
      "value_type": "string"
    },
    "spacing": {
      "type": "string",
      "description": "Spacing scale and rules."
    },
    "components": {
      "type": "array",
      "description": "Components and their look.",
      "value_type": "string"
    }
  }
}
```
