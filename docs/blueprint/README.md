# Blueprint

| File | What it is |
|---|---|
| `ClaudeX_Blueprint_AI_Underwriting_Decision_Assistant.docx` | The blueprint to submit |
| `blueprint.md` | Text copy of the same content, for easy reading and searching |
| `architecture.png` | The architecture diagram (section 6) |
| `AI_Underwriting_Architecture_editable.pptx` | Editable version of the diagram. Every icon tile is a separate picture |
| `build_blueprint.js` | Script that builds the Word file |
| `build_architecture_pptx.js` | Script that builds the editable diagram |
| `tiles/` | The generic icon tiles used in the diagram |

## Decisions already made
- **Idea:** AI Underwriting Decision Assistant
- **Focus area:** 3, Build the Agentic Enterprise
- **Demo flows:** primary, personal auto adverse decisions across new business, mid-term and renewal; secondary, small commercial auto submission triage (option C, agreed 2 Dec 2026). Detail in `docs/business-scope.md`
- **Business scope:** in the table in section 3 of the blueprint (in scope, roadmap, out of scope)
- **Azure subscription:** No. **Claude API key required:** Yes
- **Environment:** LTM-approved laptops, synthetic data only
- **Production target:** Microsoft Azure, in the insurer's own tenant (shown in section 6). The prototype itself uses no cloud

## Open items before submission (due 4 Dec 2026)
- [ ] Rebuild the .docx with `node build_blueprint.js` and regenerate `blueprint.md` with pandoc. The script has the new scope (2 Dec 2026); the .docx and `blueprint.md` do not yet
- [ ] Rebuild the diagram with `node build_architecture_pptx.js` (the script now shows the orchestrator calling each agent, not a chain), check it in PowerPoint, and export it as `architecture.png`. Do this before rebuilding the .docx, which embeds the PNG
- [ ] Confirm the 3,000 ADLs a month and 20-minute figures are not client data
- [ ] Fill in the team name and team members
- [ ] Move the content into LTM's official blueprint template from the Guide page
- [ ] Confirm the manual baseline times in section 7 (they are assumptions)
- [ ] Confirm the 95% accuracy target in section 7
- [ ] Confirm whether the Microsoft 365 connector will be used, or the local mock only
- [ ] Confirm no pre-existing code will be reused (section 8)
- [ ] Ask whether LTM can provide an approved cloud account for the final demo
- [ ] Decide whether to swap the generic icon tiles for official vendor icons, if the organizers allow logos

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
pandoc -t gfm --wrap=none ClaudeX_Blueprint_AI_Underwriting_Decision_Assistant.docx -o blueprint.md
```
