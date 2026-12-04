# Decision and review log

One place for what we reviewed, what we decided and what changed, so settled points are not reopened.

**Rule:** before changing the blueprint or acting on feedback, check sections 2 and 3. A settled decision is reopened only for a new fact, and the change is recorded here in the same PR.

## 1. Document register
| Document | Location | Status | Version |
|---|---|---|---|
| Blueprint submission | `docs/blueprint/ClaudeX_Blueprint_Submission_AI_Elites.docx` | **Final. Frozen** unless a new fact appears | PR #16 (commit b3bd8a9), 16 pages, section 1 = 239 words |
| Business scope | `docs/business-scope.md` | Working reference | PR #12 |
| ADL prefill design v2 (Prasad) | `docs/design/ADL_Prefill_Design_v2.docx` | Reference only. Where it differs, the blueprint wins | PR #7 |
| What we took from design v2, and why | `docs/design/README.md` | Reference | PR #10 |
| Prasad's blueprint rewrite (`Claude_Blueprint_Submission_AI_Elites_v2.docx`, 4 Dec, 20 pages) | Not in the repo | Reviewed 4 Dec. **Not adopted** (see R8) | n/a |

To see every version of a file: `git log --oneline -- <path>`.

## 2. Reviews
| # | Date | What was reviewed (file or message) | From | Verdict | Recorded in |
|---|---|---|---|---|---|
| R1 | 3 Dec | Design v2 (`Claude_Agentic_AI_Underwriting_Decision_Assistant_v2.docx`) | Prasad | Partly taken: items 1–7 | PR #2, PR #3, `docs/design/README.md` |
| R2 | 4 Dec | "Infra requirements should be reviewed" | Prasad | Partly true. Model and cost controls and the production path were added to 7.2 | PR #8 |
| R3 | 4 Dec | Driver exclusion and premium increases | Prasad | Surcharge: valid, removed. Exclusion: partly valid, kept only as an underwriter option where the state allows it | PR #10 |
| R4 | 4 Dec | Terminology: verification, human-in-the-loop, "knows when to stop" | Prasad | Partly valid. The concepts were already there; the exact terms were added | PR #12 |
| R5 | 4 Dec | Excluded driver status comes from the policy system | Prasad | Valid | PR #12 |
| R6 | 4 Dec | Time pressure does not cause non-renewals (a missed notice deadline means the policy renews) | Prasad | Valid | PR #12 |
| R7 | 4 Dec | Future state, rules-in-code line, carrier adoption | Prasad | Valid. Not taken: three evidence subagents | PR #13 |
| R8 | 4 Dec | Blueprint rewrite `Claude_Blueprint_Submission_AI_Elites_v2.docx` | Prasad | **Not adopted.** Not in the template (12 sections, 20 pages); section 1 is 407 words (limit 250); it brings back surcharge, "least adverse", exact figures and Fitch, and names internal systems. Five good parts saved for the build (open item 4) | This log |

## 3. Decisions (settled)
| # | Date | Decision | Reason | PR |
|---|---|---|---|---|
| D1 | 3 Dec | No exact volume, time or dollar figures | Each carrier supplies its own inputs | #3, #7 |
| D2 | 3 Dec | Pilot states: CT, NY and TX | Their rules differ, so the demo shows the notice changing by state | #3 |
| D3 | 3 Dec | Prototype runs on the laptop only; Azure is the production target | No Azure subscription; approved-tools rule | #2, #7 |
| D4 | 3 Dec | Learning from past ADLs (Step 1) is roadmap only | On synthetic history it only rediscovers the patterns we planted | #2, #7 |
| D5 | 3 Dec | No parallel evidence subagents | Fetching evidence is a fixed set of calls with no judgment, so code does it | #2, #7 |
| D6 | 3 Dec | SQLite, React and FastAPI; no Docker, PostgreSQL or Next.js | Docker is not confirmed on LTM laptops. Fewer parts, same function | #2, #7 |
| D7 | 4 Dec | Commercial auto is out of scope | Personal auto ADLs only | #5 |
| D8 | 4 Dec | The LTM template layout is the final format. Do not change its look | Judges compare with the template | #6 |
| D9 | 4 Dec | ADL scope = decline, cancel and non-renew. Premium increases and surcharges go through the rating system | They never reach the ADL desk | #10 |
| D10 | 4 Dec | "Adverse fact check" replaces "less adverse option". Named-driver exclusion is shown only as an underwriter option where the state allows it | The insurer does not choose whom to exclude; the insured signs | #10 |
| D11 | 4 Dec | The Rating tool becomes State rules | No pricing in scope | #10 |
| D12 | 4 Dec | Remove the Fitch margin-pressure point | Does not tie to ADLs | #11 |
| D13 | 4 Dec | Wrong adverse decisions come from data errors, not time pressure | A missed notice deadline means the policy renews | #12 |
| D14 | 4 Dec | Driver status (listed, excluded or removed) on the review date comes from the policy system | Data lookup in code, not model judgment | #12 |
| D15 | 4 Dec | Use the hackathon principle terms word for word (evals, "knows when to stop", verification and evaluation) | Judges score against those names | #12 |
| D16 | 4 Dec | Fixed rules, dates and checks run in deterministic code; Claude handles the judgment steps | Core Claude-native point | #13 |
| D17 | 4 Dec | No internal system or tool names in documents | Submission brief and hard rule 1 | #15 |
| D18 | 4 Dec | Five agents plus an orchestrator; nine read-only mock MCP servers | Fixed in the blueprint; every document must match | n/a |

## 4. Daily log
**2 Dec.** Blueprint rebuilt with the option C scope (PR #1).

**3 Dec**
- Reviewed Prasad's design v2 and wrote the alignment review (PR #2).
- Applied review items 1–7 (PR #3).
- Kept only the final submission in `docs/blueprint/`; working files moved to the local `archive/` (PR #4).

**4 Dec**
- Commercial auto removed (PR #5).
- Switched to the LTM template layout (PR #6).
- Added design v2 for reference (PR #7).
- Architecture controls and production path (PR #8).
- Clean-up (PR #9).
- Adverse fact check and rating removed (PR #10).
- Fitch removed (PR #11).
- Time pressure, driver status and principle terms (PR #12).
- Future state and carrier adoption (PR #13).
- Readability bullets (PR #14).
- iSupport removed (PR #15).
- Repeated steps in 5.1 removed; back to 16 pages (PR #16).
- Reviewed Prasad's blueprint rewrite; not adopted (R8).
- Started this log.

## 5. Open items
1. Team roles and emails on the cover ("[role, email]" appears 4 times).
2. Confirm the submission in the portal: which file and when.
3. AIG source and the Guidewire and Duck Creek examples: kept for now. Remove only if the team decides to.
4. If shortlisted, put these into the build docs, not the blueprint:
   - Prasad's code-vs-Claude table
   - the "Cannot determine" triggers
   - the eval thresholds
   - the day-59/day-61 timing test
   - the "timing decides the notice type" point
5. At build time, update the decision list in `.claude/rules/claude-architecture.md` (it still includes `renew_with_change`).

## How to add to this log
- **Every review:** add one row to section 2 with the exact file name and date.
- **Every decision:** add one row to section 3 with the reason and the PR.
- **Every working day:** add one dated entry to section 4.
