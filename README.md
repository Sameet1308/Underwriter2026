# AI Underwriting Decision Assistant

Our entry for the ClaudeX Hackathon 2026 (LTM, in partnership with Anthropic).

A team of Claude agents prepares each underwriting decision: for personal auto new business, mid-term and renewal, it gathers the case file, checks it against underwriting guidelines and state rules, recommends a decision with cited reasons, and drafts the adverse decision notice. A separate agent verifies the work, and the underwriter approves every decision.

## Status
- **Now:** blueprint stage. Submission is due 4 Dec 2026.
- **Next:** idea evaluation, 7 – 18 Dec 2026.
- **If shortlisted:** prototype build, 5 – 21 Jan 2027. Grand finale on 22 Jan 2027.

There is no application code yet. This repository currently holds the blueprint and the hackathon rules.

## What is in this repository

```
ClaudeXhackathon2026/
├── CLAUDE.md                      Project rules for Claude Code and the team. Read first.
├── .claude/rules/                 Architecture rules that Claude Code loads every session
├── README.md                      This file
├── .env.example                   Template for local settings (no real keys)
├── .gitignore
└── docs/
    ├── business-scope.md          Business scope and flow; team adds points here
    ├── compliance-checklist.md    Checks before every commit, demo and submission
    ├── decision-log.md            What was reviewed, decided and changed, by date. Check before editing
    ├── open-source-declaration.md Libraries, models and assets we must declare
    ├── architecture/              Claude architect playbook: models, fallback, hooks, permissions, subagents
    ├── blueprint/                 The final blueprint submission (LTM template)
    ├── design/                    Detailed ADL prefill design (v2) and how it maps to the blueprint
    └── hackathon-guide/           Our reference copy of the hackathon rules
```

Code for the prototype will go in a `src/` folder, and synthetic data in `data/synthetic/`, once the build starts.

## Start here
1. Read `CLAUDE.md`.
2. Read `docs/hackathon-guide/README.md` for the rules.
3. Read `docs/blueprint/ClaudeX_Blueprint_Submission_AI_Elites.docx` for the solution.
4. Use `docs/compliance-checklist.md` before every commit.

## Rules in one minute
- Synthetic data only. No client, production or personal data.
- No API keys or secrets in the repository. Copy `.env.example` to `.env` and keep your key there.
- LTM-approved tools and laptops only.
- Declare every library, model and dataset in `docs/open-source-declaration.md`.

## Team
- **AI Elites**
- Sameet Dandawate, [role]; Prasad Barsode, [role]; Rahul Chavan, [role]; Suraj Chaudhari, [role]

## Code origin
All code in this repository is written for the hackathon. No pre-existing components are included. If that changes, they will be listed here and kept in a separate folder.
