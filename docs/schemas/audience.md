# Audience schema

The blank form for a hub's audience. One governing schema; every hub gets a blank copy, filled from that hub's information flow. Filled values live in the hub's Notion Research record, fields matching this JSON exactly.

Schemas are additive: new fields are appended with new keys; existing keys are never renamed or repurposed.

```json
{
  "schema": "audience",
  "version": 1,
  "fields": {
    "person": {
      "type": "string",
      "description": "Who the hub serves."
    },
    "wants": {
      "type": "array",
      "description": "What they want.",
      "value_type": "string"
    },
    "pains": {
      "type": "array",
      "description": "What hurts.",
      "value_type": "string"
    },
    "day": {
      "type": "string",
      "description": "A typical day for them."
    },
    "tried": {
      "type": "array",
      "description": "What they have already tried.",
      "value_type": "string"
    },
    "yes_trigger": {
      "type": "string",
      "description": "What makes them say yes."
    },
    "never_say": {
      "type": "array",
      "description": "What never to say to them.",
      "value_type": "string"
    }
  }
}
```
