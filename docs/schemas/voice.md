# Voice schema

The blank form for a hub's voice. One governing schema; every hub gets a blank copy, filled from that hub's information flow. Filled values live in the hub's Notion Research record, fields matching this JSON exactly.

Schemas are additive: new fields are appended with new keys; existing keys are never renamed or repurposed.

Extended Dec 3, 2026 (E1, operator-approved): writing guide added — the Contract's Stage 1 Sets line names it; no field existed anywhere.

```json
{
  "schema": "voice",
  "version": 2,
  "fields": {
    "tone": {
      "type": "string",
      "description": "How the hub talks."
    },
    "word_rules": {
      "type": "object",
      "description": "Words to use and words never to use.",
      "keys": ["use", "never"],
      "value_type": "array"
    },
    "sentence_patterns": {
      "type": "array",
      "description": "Sentence patterns the hub writes in.",
      "value_type": "string"
    },
    "structure": {
      "type": "string",
      "description": "How a piece is structured."
    },
    "writing_guide": {
      "type": "object",
      "description": "Writing guide: stated tone, point of view, words to use and words to avoid.",
      "keys": ["tone", "pov", "use", "avoid"]
    }
  }
}
```
