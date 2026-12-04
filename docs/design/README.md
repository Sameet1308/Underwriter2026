# Design

| File | What it is |
|---|---|
| `ADL_Prefill_Design_v2.docx` | Detailed design of the personal auto ADL prefill workflow (v2, by Prasad Barsode): notice types and reason codes, CT/NY/TX rules, mock services, worked examples, workbench screens, roadmap |

The blueprint submission (`docs/blueprint/ClaudeX_Blueprint_Submission_AI_Elites.docx`) is the agreed version. Where this design differs from it, the blueprint wins.

## Taken into the blueprint (3 Dec 2026)
"Cannot determine ADL notice type" stop status; separate decide and submit steps with a single-use token; pilot states CT, NY, TX; cancellation for permitted reasons; five reason-code categories with generic reasons rejected; model per task; two quality KPIs.

## Not taken, and why
| Design item | Decision | Reason |
|---|---|---|
| Example ADL volume, time and dollar savings | Removed from this copy | The team decided on 3 Dec to publish no exact figures. Each carrier supplies its own inputs |
| Phase 2 Azure sandbox for the prototype | Not in the prototype | The blueprint declares no Azure subscription and a laptop-only build. Azure is the production target |
| Step 1 learning loop built in the prototype | Roadmap only | On synthetic history it would only rediscover the patterns we planted. Worth building on real carrier history |
| Three parallel evidence subagents | One risk agent calls the tools | Fetching evidence is a fixed set of calls with no judgment. Fixed steps run in code |
| Conditional renewal with a surcharge; "remove the vehicle" as an alternative | Not taken | Premium increases go through the rating channel, not the ADL desk. The AI does not suggest changes to the policy; it confirms each adverse fact still applies. A named-driver exclusion is only shown to the underwriter where the state allows it |
| PostgreSQL and pgvector in Docker; Next.js | SQLite, React and FastAPI | Docker is not confirmed as approved on LTM laptops. Fewer parts, same function |
