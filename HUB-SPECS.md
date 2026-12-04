# Hub specs — the Contract governs

The **Information Flow Contract** governs this repo:
https://app.notion.com/p/3c21f7d3a4bb81119dffef23153e97d7

Nothing in this repo overrides it. If anything here disagrees with the
Contract, the Contract wins. Do not edit the Contract from here — changes to
it go through the operator: draft wording in chat, operator says yes, then
the Contract is edited and read back.

## The four schemas

A hub's spec is four schemas, not prose files:

- **soul** — why this hub exists, what it stands for
- **design** — how it looks (palette in hex, typography, spacing, components)
- **voice** — how it talks (tone, word rules, sentence patterns, structure)
- **audience** — who it serves (the person, wants, pains, day, what they tried, what makes them say yes, never say)

Each schema is defined in `docs/schemas/<name>.md` as JSON fields — the
blank form. The filled values live in the hub's Notion Research record,
fields matching that JSON exactly. One governing schema each; every hub gets
a blank copy of the same schema, filled from that hub's information flow.
These schema definitions are the proposed field list for the Contract's
Research record — they become authority only when the Contract adopts them,
through the operator's yes. Until then they are the draft, not a second
governing store.

## Rules for every session

1. Do all work from the hub's filled-in schema. Read the Research record;
   do not work from memory.
2. Never invent a value. A blank field stays blank.
3. If a field is missing from the Research record, say so. Do not fill it.
4. Never paste spec text into repo files. Repo files reference the schema;
   they do not copy it.

## Enforcement

This file instructs; it does not lock. The lock is the worker: it reads the
hub's Research record and checks the work against it at publish time, the
way it checks the flow graph. A session that skips the schema is caught
there, not here.
