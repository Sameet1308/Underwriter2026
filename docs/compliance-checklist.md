# Compliance checklist

Run through this before every commit, demo and submission. The full rules are in `docs/hackathon-guide/`.

## Before every commit
- [ ] No API key, token, password or internal URL in any file, notebook, screenshot or log
- [ ] `.env` is not staged (`git status` shows it as ignored)
- [ ] All data is synthetic. No client, production or personal data
- [ ] Any new library is in `docs/open-source-declaration.md`
- [ ] Hackathon code is kept apart from any pre-existing code

## Before adding a tool, library or service
- [ ] It is LTM-approved, in an LTM IT-approved version
- [ ] It is not a personal cloud account, an unapproved SaaS tool or an external AI service
- [ ] If it is a Claude connector, it is Microsoft 365. Anything else is a mock or local stub

## Before designing or reviewing a feature
- [ ] It follows the 10 Claude-native principles (`hackathon-guide/03-claude-native-principles.md`)
- [ ] It is clear what Claude does alone and what needs a person
- [ ] No tool can bind, issue, decline or send anything without approval
- [ ] Every recommendation cites its source, and the verification agent checks it
- [ ] The step is written to the audit log and counts toward a KPI

## Before submitting the blueprint (due 4 Dec 2026)
- [ ] All 9 sections are present and in order
- [ ] Section 1 is 150–250 words and covers problem, solution, target users and expected outcome
- [ ] One architecture diagram shows Claude, applications, data, tools/MCP, external platforms and users
- [ ] Section 7 has measurable targets
- [ ] The Azure and API key questions are answered
- [ ] Team name and members are filled in
- [ ] Content is moved into LTM's official template from the Guide page

## Before the build starts (if shortlisted)
- [ ] Every member who will build has requested Claude access in iSupport. Being shortlisted does not grant access
- [ ] Each member has signed in with the LTM identity and tested prompting, file access, code generation and test execution
- [ ] Any access, install or network issue is raised in iSupport early
- [ ] The API key is received, stored in `.env` only, and usage is being monitored

## Before the final submission (if shortlisted)
- [ ] All 11 artifacts are ready (`hackathon-guide/05-final-submission-requirements.md`)
- [ ] README and setup steps work on a clean machine
- [ ] Repository history is checked for leaked keys
- [ ] The demo shows measured KPIs with realistic synthetic scenarios
- [ ] Known limitations and the roadmap are written down
