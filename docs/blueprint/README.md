# Blueprint

| File | What it is |
|---|---|
| `ClaudeX_Blueprint_Submission_AI_Elites.docx` | **The blueprint to submit**, in LTM's template format |
| `ClaudeX_Blueprint_AI_Underwriting_Decision_Assistant.docx` | Working version, built by `build_blueprint.js` |
| `blueprint.md` | Text copy of the submission file, for easy reading and searching |
| `architecture.png` | The architecture diagram (section 6) |
| `AI_Underwriting_Architecture_editable.pptx` | Editable version of the diagram. Every icon tile is a separate picture |
| `build_blueprint.js` | Script that builds the Word file |
| `build_architecture_pptx.js` | Script that builds the editable diagram |
| `v2-alignment-review.md` | What we take from the v2 overview and ADL Prefill workflow, and what we don't, with reasons |
| `tiles/` | The generic icon tiles used in the diagram |

## Decisions already made
- **Idea:** AI Underwriting Decision Assistant
- **Focus area:** 3, Build the Agentic Enterprise
- **Demo flows:** primary, personal auto adverse decisions across new business, mid-term and renewal; secondary, small commercial auto submission triage (option C, agreed 2 Dec 2026). Detail in `docs/business-scope.md`
- **Business scope:** in the table in section 3 of the blueprint (in scope, roadmap, out of scope)
- **Azure subscription:** No. **Claude API key required:** Yes
- **Environment:** LTM-approved laptops, synthetic data only
- **Production target:** Microsoft Azure, in the insurer's own tenant (shown in section 6). The prototype itself uses no cloud

## Changes on 3 Dec 2026
The submission file, the diagram and `blueprint.md` were updated. The working `.docx` and `build_blueprint.js` do **not** have these changes, so the submission file is the source of truth.

| Change | Where in the submission file |
|---|---|
| Hard eligibility gate | Sections 3.1 and 5.1, checklist |
| Similar past cases and vehicle inspection as tools (nine MCP servers, was seven) | Sections 3.3, 4.1, 5.1, 7.1 |
| Reason-code check by state; underwriter edits saved | Sections 3.3 and 5.1 |
| Twelve workflow points (rules set the notice type and dates, three test sets, compliance sign-off and more) | Sections 3.1, 3.2, 6.1, 7.1, 8 |
| BlueVerse OneToken as the planned production path | Section 1, feature 6, checklist, section 5, cost metric, dependency 6, sources |
| From the v2 review (see `v2-alignment-review.md`): "Cannot determine" stop status; separate decide and submit steps; states CT, NY, TX; cancellation for permitted reasons; five reason-code categories and no generic reasons; model per task; two new quality KPIs | Sections 1, 3.1, 3.3, 5.1, 6.1, 7.1, 8 |
| Diagram: nine tools, eligibility gate on Intake, model calls go agents to OneToken to Claude | `architecture.png` and the `.pptx` |

## Open items before submission (due 4 Dec 2026)
- [x] Rebuild the diagram (orchestrator calls each agent, not a chain), the .docx and `blueprint.md` with the new scope (done 2 Dec 2026)
- [x] Exact ADL volume, time and cost figures removed from all documents
- [x] Team name (AI Elites) and members
- [ ] Add each member's role (and email, if the official template asks for it)
- [x] Move the content into LTM's template format (`ClaudeX_Blueprint_Submission_AI_Elites.docx`)
- [ ] Confirm the manual baseline times in section 7 (they are assumptions)
- [ ] Confirm the 95% accuracy target in section 7
- [ ] Confirm whether the Microsoft 365 connector will be used, or the local mock only
- [ ] Confirm no pre-existing code will be reused (section 8)
- [ ] Ask whether LTM can provide an approved cloud account for the final demo
- [ ] Decide whether to swap the generic icon tiles for official vendor icons, if the organizers allow logos
- [ ] Ask the BlueVerse team to confirm that OneToken can route and meter Claude Agent SDK calls
- [x] Section 7.2 says the repository is private: confirmed private on GitHub
- [x] Check page 8 of the submission file (the diagram page): checked, diagram fits on one page

## The diagram
The icons are generic tiles, not vendor logos. To use official icons, open the PowerPoint file, right-click a tile, choose Change Picture, and pick the official file. Then export the slide as a PNG (File > Export) and save it as `architecture.png`.

## Rebuilding the files
Run from this folder. Needs `npm install docx pptxgenjs`.

```
node build_architecture_pptx.js   # writes the editable .pptx from the tiles
node build_blueprint.js           # writes the .docx, using architecture.png
```

`architecture.png` is the slide exported as an image. If you change the Word file by hand, regenerate the text copy:

```
pandoc -t gfm ClaudeX_Blueprint_Submission_AI_Elites.docx -o blueprint.md
```
