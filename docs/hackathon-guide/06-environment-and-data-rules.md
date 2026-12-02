# Environment, access and data rules

These are hard constraints. Check this page before any setup, install, data or integration step.

## 1. Environment model

| Area | What the hackathon provides | What the team must do |
|---|---|---|
| Claude license | Available through the approved LTM access workflow, after approval | Request access after the blueprint screening phase and before the hackathon dates. Validate Claude, Claude Code and Claude Cowork login and required feature access. |
| Claude API | See section 3 | Once keys are received, protect them and monitor usage |
| Cloud / VM / sandbox | Common cloud subscriptions, VMs, sandboxes or development infrastructure are not provided | Use the team's own environment, such as an LTM-approved Azure, AWS or GCP environment, or build locally on an LTM-approved endpoint |
| Development or other tools | No central toolchain | Bring the team's own approved development stack and required tools |
| Connectors / MCP | The Microsoft 365 connector will be enabled for licensed Claude users. No other connectors are currently approved by Security and DPO. | Where a needed Claude connector is not approved or enabled, use synthetic data, mock services or simulated connectors, and describe the production integration separately |
| Mentorship | No use-case-specific mentorship | – |

**Our position:** build locally on LTM-approved laptops. No cloud resources.

### What is NOT allowed
- Use of unapproved personal cloud accounts, devices, SaaS tools or external AI services.
- Non-compliance with LTM Security, DPO, data-classification, open-source, procurement, networking or access-control requirements.
- Use of production credentials, client-confidential information, live PII, secrets or production datasets.

## 2. Access to Claude and Claude Code
- Each team must confirm that the members who need to build with Claude have approved access before the virtual build period.
- **Access is not assumed just because a team is shortlisted.** Each member has to request it.

### 2.1 Self-service access request
1. Go to iSupport.
2. Navigate to Request → Applications & Platforms → AI Tools Access Request.
3. Select Anthropic Claude from the AI Tools dropdown.
4. Complete the request with the required details.
5. Submit the request and track it through the approval workflow.
6. After activation, sign in with the approved LTM identity and validate Claude, Claude Code or Claude Cowork before development begins.

### 2.2 Access validation
- Claude sign-in succeeds using the LTM.com identity.
- The team validates basic prompting, file access, code generation and test execution in its intended environment.
- Raise any installation, entitlement, authentication or network issue in iSupport early. Do not wait until submission day.

## 3. Claude API access
- Teams with an existing Azure subscription can provision Azure Foundry and generate an API key for their solution.
- Teams without an Azure subscription must request Claude API key access by answering two questions in the blueprint template: "Do you/your team have an Azure subscription?" and "Is a Claude API key required?"
- API access, credits, limits, model availability and validity are subject to approval and to the route assigned to the team.
- No team should assume unlimited or permanent API access.

**Our position:** no Azure subscription, so we request a Claude API key through the blueprint.

### 3.1 Key-handling rules
- Store keys only in an approved secret store or a local environment variable.
- Never paste a key into source code, notebooks, screenshots, chat prompts, presentations, issue trackers or README files.
- Add secret files such as `.env` to `.gitignore`, and verify the repository history before submission.
- Do not share one team's credential with another team, and do not use it outside the approved hackathon use case.
- Rotate or revoke a key immediately if exposure is suspected.
- Monitor API usage.

## 4. Open-source and third-party components
- Declare material open-source libraries, models, datasets, templates and pre-existing reusable assets.
- Use LTM IT-approved versions.
- Separate hackathon-created code from pre-existing components, in the repository and in the README.
- Our running list: `docs/open-source-declaration.md`.

## 5. Data, connectors, MCP and external integration
- Claude connectors, except Microsoft 365, are not approved as a general hackathon capability.
- Design the solution using synthetic data, mock APIs, recorded responses or local connector stubs as required.

### 5.1 Data rules
- Use synthetic, fabricated, anonymized or appropriately masked data by default.
- Do not use client-confidential, production, personal, regulated or commercially restricted data unless explicit written authorization covers the exact use.
- Remove names, identifiers, credentials, tokens, secrets, internal URLs and unnecessary metadata from sample files and logs.
- Keep only the minimum dataset needed for the demo, and delete temporary copies when they are no longer required.
