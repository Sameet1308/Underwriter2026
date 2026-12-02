<!-- Text copy of the Word blueprint, generated with pandoc so it is easy to read and search. The .docx is the version to submit. If you edit one, update the other. -->

ClaudeX Hackathon 2026: Blueprint

**AI Underwriting Decision Assistant**

| **Item** | **Details** |
|----|----|
| Team name | AI Elites |
| Team members | Sameet Dandawate, \[role\]; Prasad Barsode, \[role\]; Rahul Chavan, \[role\]; Suraj Chaudhari, \[role\] |
| Focus area | 3\. Build the Agentic Enterprise |
| Industry | Insurance: personal and small commercial auto underwriting (property and casualty sector) |
| Do you/your team have an Azure subscription? | No |
| Is a Claude API key required? | Yes. We will build the prototype on LTM-approved laptops and call the Claude API directly. |

# 1. Use case / idea summary

Personal auto insurers issue thousands of adverse decision letters (ADLs) every month: declines, surcharges and non-renewals across the policy lifecycle. For each one, an underwriter gathers data from the policy system, driver records, claims history and inspection reports, applies long guidelines and state rules, and writes the notice by hand. The work is slow, reasons are inconsistent, and weak notices create complaints and regulatory exposure.

The AI Underwriting Decision Assistant is a team of Claude agents that prepares each decision for a person to approve. At new business, mid-term review and renewal, it gathers the facts through tools, checks every guideline rule, looks for a less adverse option such as excluding a driver, and recommends a decision. When the outcome is adverse, it drafts the notice with cited reasons, the state's required content and its notice deadline. The same engine also triages small commercial auto broker submissions, showing that a new line needs a new guideline pack, not new code.

A verification agent checks every reason before the underwriter sees it, and the underwriter approves, edits or rejects every decision. Nothing is sent without approval, and every step is logged. Carriers adopt it in shadow mode first.

**Target users:** auto underwriters, business center staff and underwriting managers at insurance carriers and MGAs.

**Expected outcome:** much less underwriter time per decision, consistent and compliant notices, more customers retained, and a full audit trail.

# 2. Problem statement

## What the problem is

- Underwriting data is scattered. A single personal auto decision needs the policy record, driver records (MVR), claims history, prior insurance and sometimes an inspection report. A commercial submission arrives as PDFs, emails and spreadsheets from a broker.

- Underwriters read and re-key this data by hand before they can apply any judgment.

- Adverse decision work is high-volume. We assume a large carrier issues about 3,000 auto ADLs a month, about 6 full-time underwriters' worth of work (team assumption, to be validated).

- Guidelines and state rules (permitted reasons, notice periods, required notice content) are long and change often, so they are applied unevenly.

- Renewals are often reviewed only above a size threshold or close to the deadline. Risk that worsened during the term can renew without a proper look.

- Under time pressure, customers are non-renewed when a less adverse option, such as excluding a driver or a surcharge, would have kept them.

- Weak or inconsistent reasons in notices create complaints and regulatory exposure.

## Who experiences it

- Underwriters and business center staff, who carry the manual work.

- Underwriting managers, who handle referrals and need consistency across the team.

- Policyholders, agents and brokers, who wait for decisions and receive unclear explanations.

- Compliance teams, who must show regulators how decisions were made.

## Why it matters

- **Lost business:** in commercial lines, about one in nine broker submissions is declined or left unquoted because of capacity, not appetite (ISG research).

- **Shrinking expertise:** experienced underwriters are retiring. About 400,000 insurance retirements are projected by the end of 2026 (U.S. Bureau of Labor Statistics, via Insight Global), and knowledge leaves with them.

- **Margin pressure:** Fitch expects the U.S. P&C combined ratio to rise to 96–97% in 2026, so carriers must write better business with the same teams.

- **Regulation:** 24 states and D.C. had adopted the NAIC Model Bulletin on insurers' use of AI by April 2026. Insurers must be able to explain and document AI-assisted decisions.

# 3. Proposed solution

## How the process changes

| **Step** | **Today** | **With the assistant** |
|----|----|----|
| Intake | Case arrives in a workflow queue; underwriter opens documents and re-keys data | Case is routed to the underwriter or business center; agent extracts data into a standard risk profile |
| Research | Underwriter checks several systems by hand | Agent pulls policy, driver record, claims and inspection data through tools; for commercial submissions, it extracts data from every document |
| Guideline check | Underwriter recalls or searches the guidelines | Each rule is evaluated by a rule tool, and the agent explains and cites the result |
| Less adverse option | Rarely considered under time pressure | Agent tests options such as excluding a driver or a surcharge before recommending adverse action |
| Prioritization | First in, first out | Cases ranked by notice deadline; commercial submissions by appetite fit |
| Renewal review | Only some renewals reviewed, often late | Every renewal reviewed early in a set window |
| Decision letter | Written by hand | Drafted with cited reasons, reason codes, the state's required content and its deadline |
| Approval | Varies by person | Underwriter approves or overrides every decision, with a reason code; above-authority cases go to a manager |
| Record | Scattered notes | Full audit trail for every recommendation, override and approval |

## Capabilities it provides

1.  **Adverse decision preparation across the policy lifecycle (primary):** for personal auto new business, mid-term reviews and renewals, gathers the facts, checks every guideline rule, tests less adverse options and recommends a decision.

2.  **Compliant notice drafting:** for declines, surcharges and non-renewals, drafts the notice with specific reasons, reason codes, the state's required content and its notice deadline.

3.  **Commercial auto submission triage (secondary):** reads broker submissions, builds the risk profile, flags missing information, checks appetite, ranks the submission and drafts a broker email for missing items.

4.  **Verification and approval:** a separate agent checks every recommendation against the source data before the underwriter sees it. The underwriter approves, edits or overrides it.

5.  **Shadow mode, audit trail and KPIs:** logs every step, compares recommendations with underwriter decisions, and shows time saved, cost per case and error rates.

## Business scope

| **Area** | **In scope for the prototype** | **Later, on the roadmap** | **Out of scope** |
|----|----|----|----|
| Lines of business | Primary: personal auto. Secondary: small commercial auto (new business only) | Commercial auto renewals, commercial property and other lines, each added as a guideline pack | Life and health insurance |
| Business processes | Adverse decision preparation at new business, mid-term and renewal; notice drafting; case routing; commercial submission triage | Disputes and reconsideration, and an underwriting knowledge assistant | Claims handling, policy issuance, billing, endorsements and mid-term cancellation |
| Decisions supported | Personal auto: quote, quote with change, refer or decline (new business); no action, change at renewal or refer (mid-term); renew, renew with change, refer or non-renew (renewal). Commercial auto: quote, refer or decline | Portfolio-level renewal planning | Final pricing, binding and issuing. The carrier's rating engine and the underwriter stay in charge |
| Users | Underwriter, business center staff, underwriting manager | Agents and brokers (status updates), compliance reviewers | Policyholders using it directly |
| Regulation | Illustrative rules for two or three U.S. states: permitted reasons, notice periods and required notice content | All states, with templates owned by the carrier's compliance team | Legal interpretation of coverage or of state law |
| Data | Synthetic data only | The carrier's own data, inside its own tenant | Client or production data; credit-based scores |
| Target buyers | Demonstrated to hackathon judges | Mid-size carriers and MGAs that cannot build this in-house; delivery accelerator for large carriers | Consumers and brokers as buyers |

## Prototype scope (auto insurance, synthetic data)

- **Primary flow, personal auto adverse decisions:** a renewal shown in full, from term review to a recommendation with a less adverse option, and a non-renewal notice drafted and approved by the underwriter. New business and mid-term cases run on the same engine and are shown briefly.

- **Secondary flow, commercial auto triage:** a short demonstration on small commercial auto broker submissions, from intake to a ranked recommendation, using a second guideline pack.

**How a carrier adopts it:** shadow mode first (the agent recommends silently and is compared with underwriter decisions), then assisted mode once targets are met, then more states and stages.

**Roadmap after the hackathon:** commercial auto renewals, commercial property, disputes and reconsideration, an underwriting knowledge assistant, and more states and lines through new guideline packs.

# 4. Why Claude

| **Claude strength** | **Where it adds value** |
|----|----|
| Document analysis | Reads applications, inspection reports and agent notes, and for commercial auto, long, messy broker submissions: loss runs, schedules, PDFs and emails |
| Reasoning against rules | Applies guidelines that have conditions and exceptions, and explains why a rule passes or fails |
| Contextual understanding | Holds the full guideline set and the full risk file in one review |
| Structured output | Returns consistent JSON risk profiles and recommendations that the app and audit log can use |
| Tool use and MCP | Calls claims, policy, driver record and guideline tools to gather facts instead of guessing |
| Agentic behavior | Plans the review, runs it in steps, checks its own work and stops for human approval |
| Clear writing | Drafts adverse decision notices with specific, plain-language reasons, and broker emails |
| Coding | Claude Code builds and tests the prototype, the mock tools and the synthetic data |

Claude is already proven in this kind of work. AIG reports that its Claude-based underwriting assistant raised quoted submissions by 30% and cut time-to-quote by 55% in its Lexington middle market property business.

# 5. Claude-native approach

## From context to human approval

| **Stage** | **What happens** |
|----|----|
| Context / data | The agent receives the case (a new application, a mid-term event, a renewal or a commercial submission), the guideline pack for the line and state, and the underwriter's authority level |
| Reasoning | The orchestrator plans the review: which stage it is, which data to fetch, which facts are missing, which guideline rules apply |
| Tools / APIs | Agents call read-only MCP tools: submission inbox, policy admin, claims history, driver records, guideline rules, rating stub and notice templates |
| Actions | Agents build the risk profile, evaluate each guideline rule, test less adverse options, recommend a decision with reason codes, and draft the notice or broker email. No tool can bind, issue or send. |
| Validation | An isolated verification agent checks each reason against the raw source documents and tool outputs. It sends unsupported claims back to the orchestrator to refine, or flags them for the underwriter. |
| Human intervention | The underwriter approves, edits or overrides every recommendation, with a reason code. Cases above the underwriter's authority also go to the underwriting manager. |

## Agents (Claude Agent SDK)

| **Agent** | **Job** |
|----|----|
| Orchestrator | Plans the review, routes the case and calls each specialist agent. Specialist agents do not call each other. |
| Intake agent | Extracts data from documents into a standard risk profile, with a source and a confidence score per field |
| Risk agent | Pulls history through tools, runs the guideline rule tool, and explains each result with citations |
| Decision agent | Tests less adverse options first, then recommends the decision and pricing direction within the underwriter's authority |
| Drafting agent | Writes the adverse decision notice with the state's required content, or the broker email |
| Verification agent | Independently checks every reason and citation before the underwriter sees it |

## Where code decides and where Claude decides

| **Part** | **Who does it** | **Reliability** |
|----|----|----|
| Approval gate, no send or bind, authority limits, no protected attributes, every citation exists, notice deadline | Code and guardrail hooks | Always holds, by design and tested |
| Guideline rule evaluation (for example, chargeable accidents in a lookback period) | A deterministic rule tool; Claude supplies the facts and explains the result | Deterministic once the facts are right |
| Extraction, less adverse options, reasons and notice wording | Claude, checked by the verification agent and the underwriter | Measured on the labeled test set; low confidence is flagged |

## How the verification agent stays independent

- It sees only the raw source documents, the JSON outputs from the tools, and the final draft recommendation. It does not see the decision agent's reasoning, so it can't simply agree with it.

- It runs deterministic checks first: every citation must point to a real document page, data field or guideline rule, and every extracted value must match its source.

- It then checks that each reason actually supports the recommended decision.

- If a claim is unsupported, it sends the case back to the orchestrator to refine. If the problem remains after a retry, it flags the case for the underwriter instead of passing it as verified.

## What Claude does alone and what needs a person

| **Claude does alone** | **Needs a person** |
|----|----|
| Reads documents and extracts data | Every underwriting decision: quote, renew, price change, refer, non-renew or decline |
| Looks up claims, policy and driver history through tools | Every outbound message: broker emails and adverse decision notices |
| Checks guideline rules, tests less adverse options and ranks cases | Cases above the underwriter's authority (manager approval) |
| Drafts recommendations, notices and emails | Any case the verification agent flags |

## How it follows the 10 Claude-native principles

| **Principle** | **How the solution applies it** |
|----|----|
| 1\. Context over prompt engineering | Guidelines, authority levels and notice rules live in versioned guideline packs (Claude Skills and a retrieval index), not in one large prompt |
| 2\. Reasoning + action | Agents decide what to look up and call tools to do it |
| 3\. Tools / MCP / APIs | Each system is a separate MCP server, so a real carrier system can replace a mock without changing the agents |
| 4\. Agentic workflow | Understand → plan → act → observe → verify → refine, built on the Claude Agent SDK. Failed checks loop back to the orchestrator. |
| 5\. Enterprise knowledge | Every reason cites a document page, a data field or a guideline rule retrieved from the guideline pack |
| 6\. Verification and evaluation | An isolated agent checks the work against the sources, and the underwriter checks the result. A labeled synthetic test set, run as shadow mode, measures agreement and false adverse decisions. |
| 7\. Human-in-the-loop | Approval is required for every decision and every outbound message |
| 8\. Safety and guardrails | Read-only tools, no send or bind actions, authority limits, and protected attributes are never used |
| 9\. Reusability | Business rules, tools, prompts and orchestration are kept separate, so a new carrier or line needs a new guideline pack and connectors, not new code |
| 10\. Measured outcome | The demo dashboard shows the KPIs in section 7 live |

# 6. High-level architecture / flow

The diagram shows the solution on its production target, Microsoft Azure. The numbers 1 to 6 follow one case from the underwriter to the audit log. The note on the right lists what the hackathon prototype replaces with local parts.

<img src="media/image1.png" title="Architecture diagram" style="width:8.02083in;height:5.88542in" alt="High-level architecture of the AI Underwriting Decision Assistant" />

## What the diagram shows

- **Users:** the underwriter, and the underwriting manager for cases above the underwriter's authority.

- **Experience:** the underwriter workbench (React and FastAPI) with the work queue, the review screen, the human approval gate and the KPI dashboard.

- **Agent runtime:** the orchestrator and five specialist agents, built on the Claude Agent SDK. Verification is isolated, and a failed check is retried once and then flagged.

- **Tools:** seven read-only MCP servers. They are mocks in the prototype and connect to Microsoft 365 and the carrier's systems in production.

- **Data:** submission documents, policy, claims, driver records and inspection reports, and the guideline pack.

- **Cross services:** sign-in and roles, secrets, monitoring, the audit log and the guardrail hooks.

- **Claude models:** Claude in Microsoft Foundry in production, and the Claude API key in the prototype.

- **Security boundary:** in production, everything runs inside the insurer's Azure tenant on a private network. The prototype runs on an LTM-approved laptop with synthetic data only.

## Production deployment (target state)

The prototype runs on a laptop. In production, the same layers run inside the insurer's own Microsoft Azure tenant. We chose Azure as the target because the hackathon's Claude API route is Azure Foundry and the approved connector is Microsoft 365. The move is a configuration change. The agents, the tools and the flow stay the same. The design uses containers, PostgreSQL and object storage, so it can also run on AWS or Google Cloud with the equivalent services.

| **Layer** | **Prototype** | **Production on Azure** | **What it adds** |
|----|----|----|----|
| Claude models | Claude API key | Claude in Microsoft Foundry | Model access through the insurer's own Azure subscription |
| App and agents | Local processes | Azure Container Apps | Scaling and private networking |
| Database and audit log | SQLite | Azure Database for PostgreSQL | Durable, backed-up records for audits |
| Documents | Local files | Azure Blob Storage | Encrypted storage with access control |
| Secrets | .env file | Azure Key Vault | No keys in code or configuration files |
| Monitoring | Local logs | Azure Monitor | Alerts, usage and cost tracking |
| Sign-in | None | Microsoft Entra ID | Single sign-on, with roles that carry each underwriter's authority level |

# 7. Expected business and engineering impact

These are targets for the prototype. The demo times each case, counts touch points and measures the cost of each agent run from the audit log, and compares them with a manual baseline. All baseline figures are team assumptions, not data from any carrier, and will be validated with underwriting experts.

## Business case

**Net saving = manual cost − (underwriter review cost + agent cost per case × volume + platform cost).** The manual cost is volume × minutes per case × loaded hourly cost.

| **Input (assumed)** | **Value** |
|----|----|
| ADL volume at a large personal auto carrier | About 3,000 a month (36,000 a year) |
| Manual time per case | About 20 minutes: about 12,000 hours a year, or about 6 full-time staff |
| Loaded cost | About \$62.50 an hour: about \$750K a year in total |
| Underwriter review time with the assistant | About 5 minutes per case: about \$187K a year |
| Agent cost per case | Measured from the prototype's audit log |
| Net saving | About \$560K a year, minus the measured agent and platform cost |

The saving depends on the cost basis (onshore or offshore staff), which we will state with the result. The same formula applies to commercial auto and other underwriting processes.

## KPIs

| **KPI** | **Manual baseline (assumed)** | **Target with the assistant** |
|----|----|----|
| Time to prepare an adverse decision (renewal or mid-term) | About 20 minutes | Under 5 minutes of underwriter review |
| Time to a quote-ready recommendation for a commercial submission | 60–90 minutes | Under 10 minutes, plus underwriter review |
| Manual touch points (systems opened, fields re-keyed) | 15–20 per case | 60–70% fewer |
| Renewals reviewed before the deadline | Only some, by size or rule | 100% of renewals |
| Notices drafted within the state notice deadline | Not tracked centrally | 100% |
| Recommendations with cited, guideline-based reasons | Varies | 100% |
| Agreement with underwriter decisions on the labeled test set (shadow mode) | Not measured today | 95% or higher |
| False adverse rate (adverse action recommended where the underwriter did not take it) | Not measured today | Near zero; every case reviewed |
| Planted issues in the test set | Not measured today | Every planted issue caught or flagged |
| Customers kept through a less adverse option | Not tracked | Measured and reported |

## Adoption through shadow mode

- **Shadow:** the agent runs on live cases but changes nothing. Its recommendations are compared with the decisions underwriters actually make.

- **Assist:** once agreement and false-adverse targets are met, underwriters see the recommendation and approve it.

- **Scale:** more states, stages and lines, each passing its own shadow-mode targets first.

**Engineering impact:** the agents, MCP tools and guideline packs are reusable. Adding a state, a line of business or a carrier means adding a guideline pack and connectors, not rebuilding the solution. The commercial auto flow demonstrates this.

# 8. Data and integration requirements

## Data (all synthetic, created by the team)

- About 100 personal auto cases across new business, mid-term and renewal: policy records, applications, driver records (MVR), claims history, prior insurance, inspection reports and agent notes. Planted issues include chargeable and not-at-fault accidents, undisclosed drivers, violations inside and outside lookback periods, and notice deadlines close to expiry.

- About 10 small commercial auto submissions: ACORD-style application forms, prior-carrier loss runs, vehicle and driver schedules, and broker cover emails, with planted issues (missing data, out-of-appetite risks, conflicting values).

- Synthetic guideline packs for personal and commercial auto: appetite, eligibility, accident and violation rules with lookback periods, less adverse options, referral rules, authority levels and reason codes.

- Notice templates and illustrative state rules for two or three states: permitted reasons, notice periods and required content.

- A labeled answer key with the expected underwriter decision for every case, used as the shadow-mode test set.

- No client, production, personal or regulated data will be used. Names, addresses and identifiers are all made up. Credit-based scores are not used.

## Integrations (mocked unless noted)

| **Integration** | **Prototype approach** | **Production approach** |
|----|----|----|
| Submission inbox (commercial auto) | Approved Microsoft 365 connector (Outlook/SharePoint) or local mock mailbox MCP server | Carrier email or intake platform |
| Policy admin system (policy, application, prior insurance, inspection reports) | Mock MCP server over a local database | Carrier policy system (for example, Guidewire or Duck Creek) |
| Claims history | Mock MCP server | Carrier claims system and a licensed claims history report (CLUE) |
| Driver records (MVR) | Mock MCP server with synthetic records | Licensed data provider |
| Guideline rules | Local guideline pack, rule tool and retrieval index | Carrier guideline library |
| Notice templates and state rules | Local templates in the guideline pack | Templates owned by the carrier's compliance team |
| Rating | Simple rating stub | Carrier rating engine |
| Work queue and routing | Local queue in the workbench | Carrier workflow system |

No other Claude connectors will be used. Anything placed in Microsoft 365 for the demo will be synthetic files only. If the connector is not available to the prototype, the local mock is used and the Microsoft 365 integration is described as the production path.

## Platform, access and tools

- **Claude API:** key requested through this blueprint (no Azure subscription). We will use the models, credits and limits that are approved.

- **Claude and Claude Code licenses:** requested through the approved LTM access workflow in iSupport after blueprint screening.

- **Environment:** LTM-approved laptops only. No cloud resources, personal accounts or unapproved AI tools.

- **Stack:** Claude Agent SDK, MCP Python SDK, Python, FastAPI, React and a local SQLite database.

- **Open-source declaration:** the libraries above, plus a PDF text-extraction library, in LTM IT-approved versions. We do not plan to reuse pre-existing code. If that changes, we will declare it and keep it separate from hackathon code in the repository and README.

# 9. Responsible AI

| **Area** | **How we handle it** |
|----|----|
| Data privacy | Synthetic data only. No PII, client data or production data. Samples and logs carry no real names, identifiers, credentials or internal URLs. We keep only the minimum dataset and delete temporary copies. In production, the solution runs inside the insurer's own cloud tenant (Azure in our target design). |
| Security | The API key is kept in a local environment variable, never in code, notebooks, decks, screenshots or the repository. The .env file is in .gitignore. The key is not shared outside the team, usage is monitored, and the key is rotated if exposed. Tools have the least access they need. |
| Permissions | Tools are read-only. Recommendations stay within the underwriter's authority level, and cases above it go to a manager. |
| Human approval | The assistant only recommends and drafts. No tool can bind, issue, decline or send anything. The underwriter approves every decision and every outbound message. |
| Hallucination | Every reason must cite a source document, data field or guideline rule. The verification agent rejects anything it cannot trace. Low-confidence extractions are flagged for the underwriter. |
| Fairness | Protected attributes (such as race, religion or national origin) are never used, and credit-based scores are left out. The agents flag possible proxies. Decisions use only guideline factors. We test outcomes on the synthetic set for consistency. |
| Adverse decisions | Always reviewed by a person, and a less adverse option is considered first. Only reasons the state permits are used, and not-at-fault accidents are never a reason. When a driver or claims history report is used, the notice includes the consumer-report content that federal law (FCRA) requires. Notice wording and periods come from templates. The prototype's templates are illustrative; in production, the carrier's compliance team owns them. |
| Error monitoring | Shadow mode measures false adverse decisions, the most harmful error, before anyone relies on the assistant. Underwriter overrides are recorded with a reason code and reviewed. |
| Audit trail and explainability | Each step is logged: inputs, tools called, reasons, verification result, approver and final decision. This supports the documentation regulators expect under the NAIC AI Model Bulletin. |
| Failure handling | If a tool fails or data is missing, the agent stops and flags the case. It never guesses. |

# Sources

- [<u>ISG research, via Risk & Insurance (unquoted submissions)</u>](https://riskandinsurance.com/insurers-split-over-who-should-own-ai-driven-work-research-shows/)

- [<u>AIG case study, Claude customer stories</u>](https://claude.com/customers/aig-case-study)

- [<u>Fitch 2026 U.S. P&C outlook, via Beinsure</u>](https://beinsure.com/outlook-us-pc-insurance-sector-fitch/)

- [<u>Insurance retirements, Insight Global</u>](https://insightglobal.com/blog/insurance-talent-shortage/)

- [<u>NAIC Model Bulletin adoption, Mayer Brown (April 2026)</u>](https://www.mayerbrown.com/en/insights/publications/2026/04/us-naic-spring-2026-national-meeting-highlights-innovation-cybersecurity-and-technology-h-committee-update)
