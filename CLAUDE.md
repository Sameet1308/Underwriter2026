# CLAUDE.md

Project guidance for Claude Code and for every team member. Read this first, every session.

## The project
- **Event:** ClaudeX Hackathon 2026 (LTM, in partnership with Anthropic).
- **Idea:** AI Underwriting Decision Assistant. A team of Claude agents prepares each underwriting decision, and an underwriter approves it.
- **Focus area:** 3, Build the Agentic Enterprise.
- **Demo flow:** personal auto adverse decisions across new business, mid-term and renewal (renewal shown in full), in CT, NY and TX. Commercial auto is out of scope. See `docs/business-scope.md`.
- **Hosting:** the prototype runs locally on LTM-approved laptops. The production target is Microsoft Azure in the insurer's own tenant.
- **Stage:** blueprint due 4 Dec 2026. Prototype build is 5 – 21 Jan 2027, if shortlisted.

## Always refer to these
Check the relevant file before acting. Do not work from memory of the rules.

| Before you... | Read |
|---|---|
| Change the blueprint | `docs/decision-log.md` (settled decisions), `docs/hackathon-guide/04-blueprint-requirements.md` and `docs/blueprint/ClaudeX_Blueprint_Submission_AI_Elites.docx` |
| Review a document or act on feedback | `docs/decision-log.md`: check it first, then add the review, any decision and the day's entry |
| Design or review a feature | `docs/hackathon-guide/03-claude-native-principles.md` and `docs/blueprint/ClaudeX_Blueprint_Submission_AI_Elites.docx` |
| Write agent, tool or prompt code | `.claude/rules/claude-architecture.md` (loaded automatically every session) and the matching section of `docs/architecture/claude-architect-playbook.md` |
| Install, set up or integrate anything | `docs/hackathon-guide/06-environment-and-data-rules.md` |
| Add a library, model or dataset | `docs/open-source-declaration.md` (and update it) |
| Commit, demo or submit | `docs/compliance-checklist.md` |
| Plan the build or the demo | `docs/hackathon-guide/05-final-submission-requirements.md` |
| Check a date | `docs/hackathon-guide/01-overview-and-timeline.md` |
| Add or change an agent | `.claude/skills/add-agent/SKILL.md` |
| Add a mock system, tool or data source | `.claude/skills/add-mock-mcp-server/SKILL.md` |
| Add or run evaluation cases | `.claude/skills/write-eval/SKILL.md` |
| Write anything a person will read | `.claude/rules/writing.md` (loaded automatically every session) |

If a guide file and the hackathon portal disagree, the portal wins. Say so and correct the file.

## Hard rules (never break these)
1. **Synthetic data only.** No client, production, personal or regulated data. This includes material from any client account.
2. **No secrets in the repository.** The API key lives in a local environment variable or `.env`, which is git-ignored. Never print it, log it or paste it into a file, notebook, deck or prompt.
3. **Approved tools only.** No personal cloud accounts, unapproved SaaS tools or external AI services. Build locally on LTM-approved laptops.
4. **Connectors:** only the Microsoft 365 connector is approved. Every other integration is a mock, a recorded response or a local stub.
5. **Declare what you add.** Any new library, model, dataset or pre-existing asset goes into `docs/open-source-declaration.md` in the same change.
6. **Keep hackathon code separate** from any pre-existing code.
7. **Nothing acts without a person.** No tool may bind, issue, decline or send anything. The underwriter approves every decision and every outbound message.
8. **No protected attributes** (such as race, religion or national origin) in any decision logic, prompt or test data rule.

If a request would break one of these, stop and say which rule it breaks.

## Design rules for the solution
These come from the blueprint. Keep new work consistent with them.
- Agents: orchestrator, intake, risk, decision, drafting, verification. Built on the Claude Agent SDK.
- Each system is its own MCP server, so a real carrier system can replace a mock without changing the agents.
- Guidelines, authority levels and notice rules live in guideline packs, not in prompts.
- Every reason cites a document page, a data field or a guideline rule.
- The verification agent sees only source documents, tool outputs and the final draft. It never sees the decision agent's reasoning. Failed checks go back to the orchestrator, then to the underwriter.
- Tools are read-only.
- Every step is written to the audit log, and the KPIs in blueprint section 7 are measured from it.
- If a tool fails or data is missing, stop and flag the case. Never guess.

## How to work in this repository
- **Think before coding.** State your assumptions. If the request is unclear or has more than one reading, ask before building.
- **Keep it simple.** Write the least code that solves the task. No extra features, options or abstractions nobody asked for.
- **Make small, targeted changes.** Touch only what the task needs. Do not reformat or refactor unrelated code. Match the existing style.
- **Work toward a check you can run.** Define what "done" means, write or run the test, and confirm it passes before saying the work is finished.
- **Be honest about status.** Say what was tested and what was not. Label assumptions and estimated numbers as such.
- **Keep docs in step.** If a change affects the README, the blueprint or the open-source list, update them in the same change.

## Writing style for documents
- Clear, plain professional English. Short to medium sentences.
- Use a table for comparisons.
- No Mermaid diagrams. Use an image or another format.
