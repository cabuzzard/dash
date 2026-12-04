# Soul schema

The blank form for a hub's soul. One governing schema; every hub gets a blank copy, filled from that hub's information flow. Filled values live in the hub's Notion Research record, fields matching this JSON exactly.

Schemas are additive: new fields are appended with new keys; existing keys are never renamed or repurposed.

```json
{
  "schema": "soul",
  "version": 1,
  "fields": {
    "purpose": {
      "type": "string",
      "description": "Why this hub exists."
    },
    "stands_for": {
      "type": "string",
      "description": "What this hub stands for."
    }
  }
}
```
