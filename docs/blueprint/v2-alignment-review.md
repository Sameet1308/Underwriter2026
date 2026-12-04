# v2 overview and ADL Prefill workflow: what we take, and what we don't

Review date: 3 Dec 2026. This compares the v2 project overview (ADL Prefill Recommendation) and its workflow diagram with the blueprint submission, `ClaudeX_Blueprint_Submission_AI_Elites.docx`. The checks follow the 9 required sections in `docs/hackathon-guide/04-blueprint-requirements.md`.

**In short:** the submission already covers most of the v2 workflow. We take seven v2 ideas, which are small edits. We leave out six, each for a stated reason. The team owns the technical architecture, so where v2 differs only in how it is built, we keep our design.

## 1. Already in the submission

| v2 item | Where it is in the submission |
|---|---|
| Eligibility gate before any agent runs | Sections 3.1 and 5.1, checklist |
| Rules, not Claude, set the notice type, legal days and mail-by date | Sections 3.1 and 3.2 |
| Every reason cites a source field | Sections 4.1 and 8 |
| Isolated verifier: sees evidence and output only, never the reasoning; one retry | Section 5.1 |
| Less adverse option first (conditional renewal, remove a vehicle, exclude a driver) | Section 3.2, decision agent |
| Not-at-fault losses never used; credit and protected attributes excluded | Section 8 |
| FCRA content when an MVR or claims report is used | Section 8 |
| Similar past cases as a tool | Section 5.1 |
| Underwriter edits saved as diffs; override with a reason | Section 5.1 |
| The existing ADL path (BOTs, BPO, CS2) issues the letter, unchanged | Section 3.1 |
| Shadow mode with a false-adverse rate | Sections 3.1, 6.1 and 8 |
| Learning reason patterns from past ADLs | Section 3.1, as a later step |

## 2. Taken from v2

| # | Item | Why we take it | Submission section |
|---|---|---|---|
| 1 | A named stop status, **"Cannot determine ADL notice type"**. It shows the evidence, the flags and the data still needed | Makes "stop and flag, never guess" visible to the underwriter and to the judges | 3.1, 5.1 |
| 2 | **Two gates: decide, then submit.** Only the workbench, after approval, can hand the request to the ADL path, using a single-use token. No agent has that action | Proves the approval rule is enforced in code, not in a prompt | 5.1, 8 |
| 3 | Pilot states **CT, NY and TX** | Closes an open item. Their rules differ, so the notice visibly changes by state with no code change | 7.1 |
| 4 | **Notice types:** new business decline, cancellation in the new-business window, mid-term cancellation for permitted reasons only (for example a revoked licence), non-renewal, conditional renewal | Matches real ADL work. A licence revoked mid-term is a real cancellation case. *Scope change: needs team agreement* | 3.1, 7.1 |
| 5 | Reason codes in **five categories** (driver record, application discrepancy, loss and violation, vehicle report, MVR). The validator rejects generic reasons such as "underwriting judgment" | Several states reject generic reasons. This is a real compliance failure we can show | 3.3, 7.1 |
| 6 | **Model tiers:** Haiku for extraction, Sonnet for reasoning, drafting and verification, Opus only as an offline evaluation judge | Makes "Why Claude" and cost control concrete | 4.1 or 5.1 |
| 7 | KPIs: **zero generic reasons**; **at least 90% of "cannot determine" cases caught** | Measurable; ties to items 1 and 5 | 6.1 |

## 3. Not taken, and why

| v2 item | Decision | Reason |
|---|---|---|
| Example ADL volume, minutes per case and dollar savings | **Leave out** | The team decided on 3 Dec to publish no exact figures. The ROI is a formula, and each carrier supplies its own inputs. **v2 still contains these figures: remove them before sharing v2.** |
| Phase 2 Azure sandbox (Container Apps, PostgreSQL, Key Vault and so on) for the prototype | **Leave out of the prototype** | The submission says we have no Azure subscription. The hackathon rules say to build on LTM-approved laptops only. Azure stays the production target, as the diagram shows. |
| Building the Step 1 learning loop in the prototype (de-identify, categorize, pattern miner, Opus judge, KB sign-off, pgvector) | **Keep it as roadmap.** Add: "compliance signs off each pattern version" | On synthetic history, the miner would only rediscover the patterns we planted, and judges would notice. It would also take about a week of a three-week build, off the demo path. It is worth building on real carrier history. |
| Three parallel Haiku evidence subagents | **Keep our design:** one risk agent calls the tools | Fetching policy, vehicle and MVR data is a fixed set of calls with no judgment involved. Our rule is to sequence fixed steps in code and add an agent only when a task needs its own context. Three subagents add hand-offs and cost, not quality. |
| PostgreSQL and pgvector in Docker; Next.js | **Keep SQLite, React and FastAPI** | Docker is not confirmed as approved on LTM laptops. Fewer parts make a safer demo, with the same function. |
| Personal auto only (no commercial auto) | **Keep commercial auto triage as the secondary flow** | The team chose this scope (option C) on 2 Dec. It shows reuse: a new line needs a new guideline pack, not new code. It leaves the live demo if it is not solid by 18 Jan 2027. |
| A second diagram | **Not in the submission** | The requirements ask for one simple diagram. The v2 diagrams remain useful as build notes. |

## 4. Status and open points

- Items 1 to 7 were applied to the submission on 3 Dec 2026, including item 4 (agreed). Section 1 stays within 250 words.
- Fill in each member's role.
- Ask the BlueVerse team to confirm that OneToken can route and meter Claude Agent SDK calls.
