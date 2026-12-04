**Blueprint Submission**

**ClaudeX Hackathon 2026**

**AI Underwriting Decision Assistant**

| **Item**        | **Details**                                                                                                                         |
|-----------------|-------------------------------------------------------------------------------------------------------------------------------------|
| Team name       | AI Elites                                                                                                                           |
| Team members    | Sameet Dandawate, \[role, email\]; Prasad Barsode, \[role, email\]; Rahul Chavan, \[role, email\]; Suraj Chaudhari, \[role, email\] |
| Focus area      | 3\. Build the Agentic Enterprise                                                                                                    |
| Industry        | Insurance: personal and small commercial auto underwriting (property and casualty sector)                                           |
| Submission date | December 2026                                                                                                                       |

# 1. Idea Summary

Personal auto insurers issue thousands of adverse decision letters
(ADLs) every month: declines, surcharges and non-renewals across the
policy lifecycle. For each one, an underwriter gathers data from the
policy system, driver records, claims history and inspection reports,
applies long guidelines and state rules, and writes the notice by hand.
The work is slow, reasons are inconsistent, and weak notices create
complaints and regulatory exposure.

The AI Underwriting Decision Assistant is a team of Claude agents that
prepares each decision for a person to approve. At new business,
mid-term review and renewal, it gathers the facts through tools, checks
every guideline rule, looks for a less adverse option such as excluding
a driver, and recommends a decision. When the outcome is adverse, it
drafts the notice with cited reasons, the state's required content and
its notice deadline. Unclear cases are flagged, not guessed. The same
engine also triages small commercial auto
broker submissions, showing that a new line needs a new guideline pack,
not new code.

A verification agent checks every reason before the underwriter sees it,
and the underwriter approves, edits or rejects every decision. Nothing
is sent without approval, and every step is logged. In production, it is
designed to run through LTM's BlueVerse OneToken for model routing and
token-cost governance.

**Target users:** auto underwriters, business center staff and
underwriting managers at insurance carriers and MGAs.

**Expected outcome:** much less underwriter time per decision,
consistent and compliant notices, more customers retained, and a full
audit trail.

# 2. Problem Statement

## 2.1 Current Problem

- **Scattered data:** a single personal auto decision needs the policy
  record, driver records (MVR), claims history, prior insurance and
  sometimes an inspection report. A commercial submission arrives as
  PDFs, emails and spreadsheets from a broker.

- **Manual re-keying:** underwriters read and re-key this data by hand
  before they can apply any judgment.

- **High-volume adverse decision work:** a large carrier issues
  thousands of auto adverse decision letters (ADLs) a month, several
  full-time underwriters' worth of work.

- **Uneven rule use:** guidelines and state rules (permitted reasons,
  notice periods, required notice content) are long and change often, so
  they are applied unevenly.

- **Partial renewal review:** renewals are often reviewed only above a
  size threshold or close to the deadline. Risk that worsened during the
  term can renew without a proper look.

- **Missed less adverse options:** under time pressure, customers are
  non-renewed when excluding a driver or a surcharge would have kept
  them.

- **Weak notices:** inconsistent reasons in adverse decision letters
  create complaints and regulatory exposure.

**Why it matters**

- **Lost business:** in commercial lines, about one in nine broker
  submissions is declined or left unquoted because of capacity, not
  appetite (ISG research).

- **Shrinking expertise:** about 400,000 insurance retirements are
  projected by the end of 2026 (U.S. Bureau of Labor Statistics, via
  Insight Global), and underwriting knowledge leaves with them.

- **Margin pressure:** Fitch expects the U.S. P&C combined ratio to rise
  to 96–97% in 2026, so carriers must write better business with the
  same teams.

- **Regulation:** 24 states and D.C. had adopted the NAIC Model Bulletin
  on insurers' use of AI by April 2026. Insurers must explain and
  document AI-assisted decisions.

## 2.2 Affected Users

| **Type**  | **Users / stakeholders**               | **How the problem affects them**                                                                                             |
|-----------|----------------------------------------|------------------------------------------------------------------------------------------------------------------------------|
| Primary   | Underwriters and business center staff | Carry the manual work: collecting data, re-keying, checking guidelines and state rules, and writing adverse decision letters |
| Primary   | Underwriting managers                  | Handle referrals and need consistent decisions across the team                                                               |
| Secondary | Policyholders, agents and brokers      | Wait for quotes and decisions, and receive unclear explanations                                                              |
| Secondary | Compliance teams                       | Must show regulators how each decision was made                                                                              |

## 2.3 Current Process

| **Step**            | **How it is done today**                                                                                                                            | **Bottleneck / hand-off**                                                                           |
|---------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------|
| 1\. Intake          | Case arrives in a workflow queue (new application, mid-term event, renewal or broker submission); staff open documents and re-key data into systems | Manual re-keying; cases wait in queue                                                               |
| 2\. Research        | Underwriter checks policy, driver records, claims history and inspection reports in separate systems                                                | Several systems opened per case                                                                     |
| 3\. Guideline check | Underwriter recalls or searches the guideline manual                                                                                                | Inconsistent results across people and offices                                                      |
| 4\. Prioritization  | First in, first out                                                                                                                                 | Cases near their notice deadline wait behind others; good-fit submissions wait behind poor-fit ones |
| 5\. Renewal review  | Only some renewals reviewed, often close to the deadline                                                                                            | Worsening risk can renew unchecked                                                                  |
| 6\. Decision letter | Written by hand for adverse decisions; less adverse options rarely considered                                                                       | Slow; reasons and required state content vary in quality                                            |
| 7\. Approval        | Varies by person; referrals passed to a manager by email                                                                                            | Hand-off delays; unclear authority trail                                                            |
| 8\. Record          | Notes scattered across email and systems                                                                                                            | Hard to show regulators how a decision was made                                                     |

# 3. Proposed Solution

## 3.1 Solution Overview

A team of Claude agents, built on the Claude Agent SDK, prepares each
underwriting decision. An eligibility gate first sends excluded states
and lines of business to manual review. An orchestrator agent then plans
the review and calls each specialist agent. Specialist agents read the
documents, pull history, inspection data and similar past decisions
through MCP tools, check each guideline rule through a deterministic
rule tool, test less adverse options such as excluding a driver,
recommend a decision with reason codes and draft the notice or broker
email. An isolated verification agent checks every reason against the
sources. The underwriter then approves, edits or overrides the
recommendation in a web workbench. Rules, not Claude, set the notice
type and every date. If no permitted notice type and reason is clear,
the case stops as "Cannot determine ADL notice type" and shows the data
still needed. After approval, the carrier's existing notice
process sends the letter; that step does not change.

**Prototype scope (auto insurance, synthetic data):**

- **Primary flow, personal auto adverse decisions:** a renewal shown in
  full, from term review to a recommendation with a less adverse option,
  and a non-renewal notice drafted and approved by the underwriter. New
  business and mid-term cases, including a cancellation for a permitted
  reason such as a revoked licence, run on the same engine and are shown
  briefly.

- **Secondary flow, commercial auto triage:** a short demonstration on
  small commercial auto broker submissions, from intake to a ranked
  recommendation, using a second guideline pack.

- **How a carrier adopts it:** shadow mode first (the agent recommends
  silently and is compared with underwriter decisions), then assisted
  mode once targets are met, then more states and stages. Later, a
  pattern miner can learn reason patterns from real decision history,
  with compliance signing off each pattern version.

## 3.2 Future-State

| **Step**            | **Today**                                                                      | **With the assistant**                                                                                                                        |
|---------------------|--------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------|
| Intake              | Case arrives in a workflow queue; underwriter opens documents and re-keys data | Case is routed to the underwriter or business center; agent extracts data into a standard risk profile                                        |
| Research            | Underwriter checks several systems by hand                                     | Agent pulls policy, driver record, claims and inspection data through tools; for commercial submissions, it extracts data from every document |
| Guideline check     | Underwriter recalls or searches the guidelines                                 | Each rule is evaluated by a rule tool, and the agent explains and cites the result                                                            |
| Less adverse option | Rarely considered under time pressure                                          | Agent tests options such as adding and rating an undisclosed driver, excluding a driver or a surcharge before recommending adverse action     |
| Prioritization      | First in, first out                                                            | Cases ranked by notice deadline, with an alert before the last date to act; commercial submissions by appetite fit                            |
| Renewal review      | Only some renewals reviewed, often late                                        | Every renewal reviewed early in a set window                                                                                                  |
| Decision letter     | Written by hand                                                                | Drafted with cited reasons and reason codes; rules set the notice type, dates and required state content                                      |
| Approval            | Varies by person                                                               | Underwriter approves, overrides or asks for a re-check, with a reason code; above-authority cases go to a manager                             |
| Record              | Scattered notes                                                                | Full audit trail for every recommendation, override and approval                                                                              |

The underwriter's role moves from collecting data to reviewing and
deciding.

## 3.3 Key Features of Solution

| **Feature**                                       | **Details**                                                                                                                                                                                       |
|---------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 1\. Adverse decision preparation (primary)        | For personal auto new business, mid-term reviews and renewals: gathers the facts, checks every guideline rule, tests less adverse options, shows similar past decisions and recommends a decision |
| 2\. Compliant notice drafting                     | For declines, cancellations, surcharges and non-renewals: drafts the notice with specific reasons, reason codes, the state's required content and its notice deadline                                            |
| 3\. Commercial auto submission triage (secondary) | Reads broker submissions, builds the risk profile, flags missing information, checks appetite, ranks the submission and drafts a broker email for missing items                                   |
| 4\. Verification and approval                     | An isolated agent checks every recommendation against the source data and the state-permitted reason codes, and rejects generic reasons. The underwriter approves, edits or overrides it, with a reason code                   |
| 5\. Shadow mode, audit trail and KPI dashboard    | Logs every step, saves underwriter edits, compares recommendations with underwriter decisions, and shows time saved, cost per case and error rates                                                |
| 6\. BlueVerse OneToken-ready (production path)    | Each agent declares its model tier and logs tokens and cost per case, so in production its model calls can run through LTM's BlueVerse OneToken for routing, metering and governance              |

# 4. How Claude is bringing in the differentiation?

Claude is the reasoning and action layer of this solution, not a chat
interface on top of it. Without Claude, there is no extraction from
messy documents, no rule-by-rule guideline reasoning, no tool-driven
research, no drafted notices and no independent verification. The
application only shows Claude's work and collects the underwriter's
decision.

Claude is already proven in this kind of work. AIG reports that its
Claude-based underwriting assistant raised quoted submissions by 30% and
cut time-to-quote by 55% in its Lexington middle market property
business.

## 4.1 Claude Capabilities Used

| **Claude Capability**                      | **How it adds value**                                                                                                                                                               |
|--------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Complex reasoning and decision support     | Applies guidelines with conditions and exceptions, explains why each rule passes or fails, tests less adverse options, and recommends a decision within the underwriter's authority |
| Long-context understanding                 | Holds the full guideline set and the full case file (policy, driver records, claims history, application or broker submission) in one review                                        |
| Document / multimodal analysis             | Reads applications, inspection reports and agent notes, and for commercial auto, ACORD-style applications, loss runs, scanned PDFs, spreadsheets and broker emails                  |
| Code generation, analysis or modernization | Claude Code builds and tests the prototype, the mock MCP servers and the synthetic data                                                                                             |
| Tool and API use                           | Calls policy, claims, driver record, inspection, similar-case, guideline, rating and template tools through MCP to gather facts instead of guessing                                 |
| Agentic task execution                     | Agents decide what to look up next, run the steps and stop for human approval                                                                                                       |
| Multi-step workflow orchestration          | Orchestrator runs the understand → plan → act → observe → verify → refine loop across six agents                                                                                    |
| Enterprise knowledge synthesis             | Combines guideline packs, authority levels and case history into one cited recommendation                                                                                           |
| Structured content generation              | Returns JSON risk profiles and recommendations with reason codes for the app and audit log; drafts adverse decision notices with the state's required content, and broker emails    |
| Validation and self-checking               | Isolated verification agent checks every citation and value against the sources and sends failures back for refinement                                                              |
| Other: fairness checks                     | Flags possible proxies for protected attributes in reasons before a person sees them; credit-based scores are not used                                                              |

## Architecture component checklist

> ☒ **Users or personas: underwriter, underwriting manager**
>
> ☒ **User-facing application or interface: underwriter workbench
> (React + FastAPI)**
>
> ☒ **Claude model or Claude-powered service: Claude API through the
> Claude Agent SDK; BlueVerse OneToken routing planned for production**
>
> ☒ **Prompt and context management: versioned guideline packs (Claude
> Skills and a retrieval index)**
>
> ☒ **Enterprise data and knowledge sources: synthetic policies,
> applications, claims, driver records, inspection reports, broker
> submissions and guideline packs**
>
> ☒ **Tools, APIs and MCP servers: nine mock MCP servers**
>
> ☒ **Authentication and authorization: workbench login and underwriter
> authority levels**
>
> ☒ **Guardrails and validation controls: eligibility gate, read-only
> tools, deterministic rule tool, guardrail hooks, verification agent,
> citation checks**
>
> ☒ **Human-review or approval points: approval gate for every decision
> and every outbound message**
>
> ☒ **Logging, monitoring and audit trail: step-level audit log and KPI
> dashboard**
>
> ☒ **Others: labeled synthetic test set run as shadow mode (agreement
> and false adverse rate)**

# 5. High-Level Architecture / Workflow

The diagram shows the solution on its production target, Microsoft
Azure; the note on the right lists what the prototype replaces with
local parts. The numbers 1 to 6 follow one case from intake to the audit
log.

**BlueVerse OneToken (planned for production):** every model call passes
through LTM's workload routing and governance layer for model routing,
metering and a traceable record. The prototype calls the Claude API
directly; integration is to be confirmed with the BlueVerse team.

<img src="media/image1.png" style="width:7.11129in;height:5.22222in"
alt="High-level architecture of the AI Underwriting Decision Assistant" />

## 5.1 Architecture Details

**Data flow for one case:**

1.  A case arrives in the work queue (personal auto new business, a
    mid-term event or a renewal, or a commercial submission), routed and
    ranked by notice deadline.

2.  After the eligibility gate (excluded cases go to manual review), the
    case goes to the orchestrator agent, which plans the review and
    calls each specialist agent. Specialist agents do not call each
    other.

3.  Specialist agents call MCP tools for policy, claims, driver,
    inspection, similar-case and guideline data, build the risk profile,
    run the guideline rule tool, test less adverse options, recommend a
    decision and draft the notice or email.

4.  The verification agent checks the work. Verified recommendations go
    to the review screen; failed checks go back to the orchestrator,
    then to the underwriter if they still fail. Unclear cases stop as
    "cannot determine".

5.  The underwriter approves, edits or overrides, with a reason code.
    Edits are saved as differences. Cases above authority are referred
    to the underwriting manager.

6.  Every step is written to the audit log, which feeds the KPI
    dashboard.

| **Agent**          | **Job**                                                                                                                                                                                                                  |
|--------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Orchestrator       | Plans the review, routes the case and calls each specialist agent. Specialist agents do not call each other                                                                                                              |
| Intake agent       | Runs the eligibility gate, then extracts data from documents into a standard risk profile, with a source and a confidence score per field                                                                                |
| Risk agent         | Pulls history, inspection data and similar past decisions through tools, runs the guideline rule tool, and explains each result with citations                                                                           |
| Decision agent     | Tests less adverse options first, then recommends the decision and pricing direction within the underwriter's authority                                                                                                  |
| Drafting agent     | Writes the adverse decision notice with the state's required content, or the broker email                                                                                                                                |
| Verification agent | Sees only the raw documents, tool outputs and the final draft, never the decision agent's reasoning. Runs deterministic citation, field and reason-code checks first, then checks that each reason supports the decision |

**Tool interactions:** each system is its own MCP server (submission
inbox, policy admin, claims history, driver records, vehicle inspection,
similar cases, guideline rules, rating stub, notice templates). All
tools are read-only. Guideline rules are evaluated by a deterministic
rule tool; Claude supplies the facts and explains the result. A real
carrier system can replace a mock without changing the agents. Models
per task: Claude Haiku for extraction; Claude Sonnet for reasoning,
drafting and verification; Claude Opus only as an offline evaluation
judge.

**Controls and approval points:** the eligibility gate, verification
with one retry, the human approval gate, manager referral above
authority, guardrail hooks that enforce these rules in code, and the
audit log. No tool can bind, issue, decline or send anything. Deciding
and submitting are two separate underwriter steps: only the workbench,
after approval, can hand the request to the existing ADL path, using a
single-use token that no agent holds.

**Security boundary:** the prototype runs on an LTM-approved laptop.
Only the Claude API call leaves the machine, and it carries synthetic
data only. In production, the same layers run inside the insurer's own
Azure tenant on a private network (Claude in Microsoft Foundry,
Container Apps, PostgreSQL, Blob Storage, Key Vault, Entra ID), and the
carrier's systems replace the mocks.

**Claude-native principles covered:** context over prompts (guideline
packs), reasoning + action, tools/MCP, agentic loop on the Claude Agent
SDK, grounding with citations, verification, human-in-the-loop,
guardrails, reusability (rules, tools, prompts and orchestration kept
separate) and measured outcome (live KPI dashboard).

# 6. Expected Business / Engineering Impact

## 6.1 Proposed Value Delivered

Targets for the prototype, measured in the demo from the audit log
(time, touch points and agent cost per case) against a manual baseline.
All baseline figures are team assumptions, not data from any carrier,
and will be validated with underwriting experts.

| **Metric**                             | **Proposed Impact**                                                                                                                                                                                                                                                                                                                                                                        |
|----------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Productivity: effort / processing time | Adverse decision (renewal or mid-term): manual preparation reduced to a short underwriter review (target: about 75% less underwriter time). Commercial submission: 60–90 min → under 10 min plus review                                                                                                                                                                                                              |
| Manual touch points                    | 15–20 per case (systems opened, fields re-keyed) → 60–70% fewer                                                                                                                                                                                                                                                                                                                            |
| Quality / accuracy                     | 100% of recommendations carry cited, guideline-based reasons. 95% or higher agreement with underwriter decisions on the labeled test set (shadow mode); false adverse rate near zero; zero reasons the state does not permit and zero generic reasons; at least 90% of "cannot determine" cases caught; every planted issue caught or flagged                                                                                                                        |
| Cycle time / MTTR                      | 100% of notices drafted within the state notice deadline; 100% of renewals reviewed before the deadline                                                                                                                                                                                                                                                                                    |
| Cost                                   | Net saving = manual cost − (review cost + agent cost per case × volume + platform cost). Each input (volume, time per case, hourly cost) uses the carrier's own figures; the agent cost per case is measured in the demo. In production, BlueVerse OneToken meters token spend per decision |
| User satisfaction                      | Specific, clear reasons for policyholders and agents; customers kept through less adverse options; underwriter override rate tracked                                                                                                                                                                                                                                                       |
| Other                                  | Reusable agents, tools and guideline packs: the commercial auto flow shows a new line needs a new pack, not new code. Adoption path: shadow mode, then assist, then scale                                                                                                                                                                                                                  |

# 7. Infra, Data and Integration Requirements

## 7.1 Data Requirements

| **Data Source**                                                                                                                                                                                              | **Purpose**                                                                                                                                                                                  |
|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| About 100 synthetic personal auto cases across new business, mid-term and renewal (policies, applications, driver records, claims, prior insurance, inspection reports, agent notes, past decisions)         | Primary flow and similar cases. Planted issues: chargeable and not-at-fault accidents, undisclosed drivers, violations inside and outside lookback periods, notice deadlines close to expiry |
| About 10 synthetic small commercial auto submissions (ACORD-style applications, loss runs, driver and vehicle schedules, broker emails)                                                                      | Secondary flow: submission triage, with planted issues (missing data, out-of-appetite risks, conflicting values)                                                                             |
| Synthetic guideline packs for personal and commercial auto (appetite, eligibility, accident and violation rules with lookback periods, less adverse options, referral rules, authority levels, reason codes) | Rules the agents check and cite                                                                                                                                                              |
| Notice templates and illustrative state rules for Connecticut, New York and Texas (notice types, permitted reasons, notice periods, required content), and reason codes in five categories: driver record, application discrepancy, loss and violation, vehicle report, MVR                                                                                  | Drafting compliant notices                                                                                                                                                                   |
| Labeled answer key in three sets: typical cases, cases that should be kept, and expert-written edge cases                                                                                                    | Shadow-mode tests: agreement, false adverse rate, no non-permitted reasons                                                                                                                   |

All data is synthetic and created by the team. No client, production,
personal or regulated data. Names, addresses and identifiers are made
up. Credit-based scores are not used.

| **Integration**                                            | **Prototype approach**                                                                 | **Production approach**                                           |
|------------------------------------------------------------|----------------------------------------------------------------------------------------|-------------------------------------------------------------------|
| Submission inbox (commercial auto)                         | Approved Microsoft 365 connector (Outlook/SharePoint) or local mock mailbox MCP server | Carrier email or intake platform                                  |
| Policy admin system (policy, application, prior insurance) | Mock MCP server over a local database                                                  | Carrier policy system (for example, Guidewire or Duck Creek)      |
| Claims history                                             | Mock MCP server                                                                        | Carrier claims system and a licensed claims history report (CLUE) |
| Driver records (MVR)                                       | Mock MCP server with synthetic records                                                 | Licensed data provider                                            |
| Inspection, similar cases                                  | Mock MCP servers                                                                       | Inspection vendor, decision history                               |
| Guideline rules                                            | Local guideline pack, rule tool and retrieval index                                    | Carrier guideline library                                         |
| Notice templates and state rules                           | Local templates in the guideline pack                                                  | Templates owned by the carrier's compliance team                  |
| Rating                                                     | Simple rating stub                                                                     | Carrier rating engine                                             |
| Work queue and routing                                     | Local queue in the workbench                                                           | Carrier workflow system                                           |

## 7.2 Infra Requirements

| **Question**                                 | **Answer**                                                                                                                                          |
|----------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------|
| Do you/your team have an Azure subscription? | No                                                                                                                                                  |
| Is Claude API key required?                  | Yes. We will build the prototype on LTM-approved laptops and call the Claude API directly, within the models, credits and limits that are approved. |

- **Licenses:** Claude and Claude Code requested through the LTM
  iSupport AI Tools Access Request after blueprint screening.

- **Environment:** LTM-approved laptops only. No cloud resources,
  personal accounts or unapproved AI tools.

- **Stack:** Claude Agent SDK, MCP Python SDK, Python, FastAPI, React
  and a local SQLite database.

- **Open-source declaration:** the libraries above, plus a PDF
  text-extraction library, in LTM IT-approved versions. No pre-existing
  code is planned; if any is used, it will be declared and kept
  separate.

- **Repository:** code, synthetic data and guideline packs are kept in a
  private GitHub repository.

# 8. Responsible AI Considerations

Responsible AI is built into the design: the assistant recommends and
drafts, and a person decides.

| **Area**                          | **Risk**                                     | **Configuration / controls**                                                                                                                                                                                                                                                                                                                                                     |
|-----------------------------------|----------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Data privacy                      | Exposure of personal or client data          | Synthetic data only; no PII. Logs carry no real names, identifiers, credentials or internal URLs. Minimum dataset; temporary copies deleted. In production, only needed fields reach the model, with identifiers masked                                                                                                                                                          |
| Data security                     | Leaked keys or data outside approved systems | LTM-approved laptop; API key in a local environment variable, never in code or the repo; .env in .gitignore; key not shared, usage monitored, rotated if exposed                                                                                                                                                                                                                 |
| Authentication & permissions      | Actions beyond a user's authority            | Workbench login; recommendations limited to the underwriter's authority; above-authority cases go to a manager; least-privilege tools                                                                                                                                                                                                                                            |
| Hallucination / inaccurate output | Wrong facts or invented reasons              | Every reason cites a document page, data field or guideline rule; verification agent rejects anything it cannot trace; low-confidence fields flagged                                                                                                                                                                                                                             |
| Harmful / inappropriate content   | Unprofessional or misleading notices         | Notices built from approved templates; every outbound message reviewed by the underwriter                                                                                                                                                                                                                                                                                        |
| Bias and fairness                 | Unfair treatment of applicants               | Protected attributes (such as race, religion or national origin) never used; credit-based scores left out; possible proxies flagged; similar past decisions are shown for reference only; no adverse recommendation on age or inexperience alone; outcomes tested on the synthetic set for consistency                                                                           |
| Human oversight                   | Automated decisions without review           | Approval gate for every decision and every outbound message; approve, edit or override with a reason code; manager escalation; a less adverse option considered first                                                                                                                                                                                                            |
| Tool / action safety              | Unintended binding, declining or sending     | All tools read-only; no bind, issue, decline or send actions exist. Only the workbench calls the ADL path hand-off, after the underwriter submits. Document and note text is treated as data, never as instructions                                                                                                                                                                                                                                             |
| Auditability                      | Decisions that cannot be explained later     | Step-level log: inputs, tools called, reasons, verifier result, approver, final decision                                                                                                                                                                                                                                                                                         |
| Policy / regulatory compliance    | Non-compliant adverse decisions              | Supports NAIC AI Model Bulletin documentation. Only state-permitted reasons; not-at-fault accidents never used; FCRA consumer-report content when driver or claims history reports are used; notice periods from templates (illustrative in the prototype, owned by carrier compliance in production). Compliance signs off each new guideline pack, prompt and template version |
| Error monitoring                  | Harmful false adverse decisions              | Shadow mode measures the false adverse rate before go-live; underwriter overrides are recorded with reason codes and reviewed; a switch per state and decision type returns work to manual                                                                                                                                                                                       |
| Others: failure handling          | Guessing when data is missing                | If a tool fails or data is missing, the agent stops and flags the case as "Cannot determine ADL notice type"                                                                                                                                                                                                                                                                                                           |

## Human-in-the-Loop Approach

> ☐ Claude provides information only
>
> ☒ **Claude recommends an action; a human decides (every underwriting
> decision)**
>
> ☒ **Claude prepares an action; a human approves before execution
> (notices and broker emails)**
>
> ☐ Claude executes low-risk actions within defined limits
>
> ☐ Claude executes actions and escalates exceptions
>
> ☒ **Other: verification failures and above-authority cases go to the
> underwriter or manager**

# 9. Solution Dependencies / Assumptions

## 9.1 Key Dependencies

1.  Approval of a Claude API key, with enough credits for development
    and the demo.

2.  Claude and Claude Code licenses through the LTM iSupport workflow.

3.  Microsoft 365 connector availability for the prototype; if not
    available, the local mock is used.

4.  LTM IT-approved versions of the libraries in section 7.2.

5.  Input from underwriting subject-matter experts to review the
    synthetic guidelines and baseline times.

6.  Confirmation from the BlueVerse team that OneToken can route and
    meter Claude Agent SDK calls (production path only).

## 9.2 Key Assumptions

1.  Synthetic auto data and guidelines are realistic enough to show the
    value of the solution.

2.  Manual baseline times in section 6.1 are estimates until validated.

3.  Notice periods and templates in the prototype are illustrative, not
    legal advice.

4.  The underwriter keeps full decision authority; the assistant never
    binds, declines or sends on its own.

5.  In production, the solution runs in the carrier's own cloud and
    connects to its core systems through the same MCP interfaces.

6.  No pre-existing code is reused; all code is written for the
    hackathon.

7.  The ROI formula uses no carrier data; each carrier supplies its own
    volume, time and cost figures.

## Sources

- [<u>ISG research, via Risk & Insurance (unquoted
  submissions)</u>](https://riskandinsurance.com/insurers-split-over-who-should-own-ai-driven-work-research-shows/)

- [<u>AIG case study, Claude customer
  stories</u>](https://claude.com/customers/aig-case-study)

- [<u>Fitch 2026 U.S. P&C outlook, via
  Beinsure</u>](https://beinsure.com/outlook-us-pc-insurance-sector-fitch/)

- [<u>Insurance retirements, Insight
  Global</u>](https://insightglobal.com/blog/insurance-talent-shortage/)

- [<u>NAIC Model Bulletin adoption, Mayer Brown (April
  2026)</u>](https://www.mayerbrown.com/en/insights/publications/2026/04/us-naic-spring-2026-national-meeting-highlights-innovation-cybersecurity-and-technology-h-committee-update)

- [<u>BlueVerse OneToken launch, LTM press release (September
  2026)</u>](https://www.bseindia.com/xml-data/corpfiling/AttachHis/d25d082a-bd8e-4ec6-9229-0677b6008785.pdf)
