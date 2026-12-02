<!-- Text copy of the Word blueprint, generated with pandoc so it is easy to read and search. The .docx is the version to submit. If you edit one, update the other. -->

ClaudeX Hackathon 2026: Blueprint

**AI Underwriting Decision Assistant**

|                                              |                                                                                            |
| -------------------------------------------- | ------------------------------------------------------------------------------------------ |
| **Item**                                     | **Details**                                                                                |
| Team name                                    | \[Team name\]                                                                              |
| Team members                                 | \[Name, role, email\]; \[Name, role, email\]; \[Name, role, email\]; \[Name, role, email\] |
| Focus area                                   | 3\. Build the Agentic Enterprise                                                           |
| Industry                                     | Insurance (property and casualty underwriting)                                             |
| Do you/your team have an Azure subscription? | No                                                                                         |
| Is a Claude API key required?                | Yes. We will build the prototype on LTM-approved laptops and call the Claude API directly. |

# 1\. Use case / idea summary

Underwriters spend much of their day collecting data from several systems and documents before they can make a decision. Broker submissions wait in queues, and about one in nine is declined or left unquoted because of capacity limits, not underwriting appetite. Renewal reviews are manual, and adverse decisions such as non-renewals must be explained clearly and consistently.

The AI Underwriting Decision Assistant is a team of Claude agents that prepares each underwriting decision for a person to approve. For new business, it reads the broker submission (application, loss runs, driver and vehicle schedules), extracts the risk details, checks them against the carrier's underwriting guidelines and appetite, and ranks the submission for quoting. For renewals, it reviews claims, loss history, driver records and vehicle changes over the policy term, and recommends renew, renew with a premium change, refer, or non-renew. When the outcome is adverse, it drafts the notice with clear reasons tied to the guidelines.

Every recommendation cites the data and guideline behind it. A verification agent checks each one before the underwriter sees it, and the underwriter approves, edits or rejects every decision. Nothing is sent without approval, and every step is logged.

**Target users:** underwriters, underwriting assistants and underwriting managers at insurance carriers and MGAs.

**Expected outcome:** faster submission and renewal reviews, more submissions quoted by the same team, and consistent, explainable decisions with a full audit trail.

# 2\. Problem statement

## What the problem is

  - Underwriting data is scattered. A single decision needs the broker's application, prior-carrier loss runs, driver records, vehicle schedules, claims history and the policy record. These arrive as PDFs, emails and spreadsheets, or sit in separate systems.

  - Underwriters read and re-key this data by hand before they can apply any judgment.

  - Underwriting guidelines are long and change often, so they are applied unevenly across underwriters and offices.

  - Renewals are often reviewed only above a size threshold or close to the deadline. Risk that worsened during the term can renew without a proper look.

  - Adverse decisions (non-renewals, surcharges, declines) need clear, guideline-based reasons and must follow notice rules. Writing them is slow, and weak reasons create complaints and regulatory exposure.

## Who experiences it

  - Underwriters and underwriting assistants, who carry the manual work.

  - Underwriting managers, who handle referrals and need consistency across the team.

  - Brokers and policyholders, who wait for quotes and decisions and receive unclear explanations.

  - Compliance teams, who must show regulators how decisions were made.

## Why it matters

  - **Lost business:** about one in nine broker submissions is declined or left unquoted because of capacity, not appetite (ISG research).

  - **Shrinking expertise:** experienced underwriters are retiring. About 400,000 insurance retirements are projected by the end of 2026 (U.S. Bureau of Labor Statistics, via Insight Global), and knowledge leaves with them.

  - **Margin pressure:** Fitch expects the U.S. P\&C combined ratio to rise to 96–97% in 2026, so carriers must write better business with the same teams.

  - **Regulation:** 24 states and D.C. had adopted the NAIC Model Bulletin on insurers' use of AI by April 2026. Insurers must be able to explain and document AI-assisted decisions.

# 3\. Proposed solution

## How the process changes

|                 |                                                    |                                                                            |
| --------------- | -------------------------------------------------- | -------------------------------------------------------------------------- |
| **Step**        | **Today**                                          | **With the assistant**                                                     |
| Intake          | Underwriter opens emails and PDFs and re-keys data | Agent extracts data from every document into a standard risk profile       |
| Research        | Underwriter checks several systems by hand         | Agent pulls claims, driver records and policy history through tools        |
| Guideline check | Underwriter recalls or searches the guidelines     | Agent checks each guideline rule and cites it                              |
| Prioritization  | First in, first out                                | Submissions ranked by appetite fit and quality                             |
| Renewal review  | Only some renewals reviewed, often late            | Every renewal reviewed early in a set window                               |
| Decision letter | Written by hand                                    | Drafted with guideline-based reasons, ready for review                     |
| Approval        | Varies by person                                   | Underwriter approves every decision; above-authority cases go to a manager |
| Record          | Scattered notes                                    | Full audit trail for every recommendation and approval                     |

## Capabilities it provides

1.  **New business triage:** reads broker submissions, builds the risk profile, flags missing information, checks appetite and eligibility, ranks the submission, and drafts a broker email for missing items.

2.  **Renewal evaluation:** compares the risk at renewal with the risk at the last term (claims, loss ratio, driver violations, vehicle changes) and recommends renew, renew with a premium change, refer, or non-renew.

3.  **Adverse decision drafting:** for non-renew, decline or surcharge, drafts the notice with specific reasons tied to the guidelines and the notice period set for the state.

4.  **Verification and approval:** a separate agent checks every recommendation against the source data before the underwriter sees it. The underwriter approves, edits or rejects it.

5.  **Audit trail and KPIs:** logs every step and shows time saved, touch points removed and decisions made.

## Business scope

|                     |                                                                                                                         |                                                                                                     |                                                                                                    |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| **Area**            | **In scope for the prototype**                                                                                          | **Later, on the roadmap**                                                                           | **Out of scope**                                                                                   |
| Lines of business   | Small commercial auto (new business) and personal auto (renewals)                                                       | Commercial property and other lines, each added as a guideline pack                                 | Life and health insurance                                                                          |
| Business processes  | Submission intake and triage, renewal review, adverse decision drafting                                                 | Property value checks and an underwriting knowledge assistant                                       | Claims handling, policy issuance, billing and endorsements                                         |
| Decisions supported | Recommend quote, refer or decline for new business; renew, renew with a premium change, refer or non-renew for renewals | Portfolio-level renewal planning                                                                    | Final pricing, binding and issuing. The carrier's rating engine and the underwriter stay in charge |
| Users               | Underwriter, underwriting assistant, underwriting manager                                                               | Compliance reviewers and broker-facing status updates                                               | Policyholders using it directly                                                                    |
| Regulation          | Illustrative notice rules for two or three U.S. states                                                                  | All states, with templates owned by the carrier's compliance team                                   | Legal interpretation of coverage or of state law                                                   |
| Data                | Synthetic data only                                                                                                     | The carrier's own data, inside its own tenant                                                       | Client or production data during the hackathon                                                     |
| Target buyers       | Demonstrated to hackathon judges                                                                                        | Mid-size carriers and MGAs that cannot build this in-house; delivery accelerator for large carriers | Consumers and brokers as buyers                                                                    |

## Prototype scope (two flows, auto insurance, synthetic data)

  - **Flow A, new business:** small commercial auto submissions from brokers, from intake to a ranked, quote-ready recommendation.

  - **Flow B, renewal with an adverse decision:** personal auto renewals, from term review to a recommendation, including a non-renewal notice drafted and approved by the underwriter.

**Roadmap after the hackathon:** property value checks for commercial property, an underwriting knowledge assistant that answers questions from guidelines and past decisions, and more lines of business through new guideline packs.

# 4\. Why Claude

|                          |                                                                                                   |
| ------------------------ | ------------------------------------------------------------------------------------------------- |
| **Claude strength**      | **Where it adds value**                                                                           |
| Document analysis        | Reads long, messy submissions: applications, loss runs, schedules, scanned PDFs and broker emails |
| Reasoning against rules  | Applies guidelines that have conditions and exceptions, and explains why a rule passes or fails   |
| Contextual understanding | Holds the full guideline set and the full risk file in one review                                 |
| Structured output        | Returns consistent JSON risk profiles and recommendations that the app and audit log can use      |
| Tool use and MCP         | Calls claims, policy, driver record and guideline tools to gather facts instead of guessing       |
| Agentic behavior         | Plans the review, runs it in steps, checks its own work and stops for human approval              |
| Clear writing            | Drafts decision letters and broker emails in plain, consistent language                           |
| Coding                   | Claude Code builds and tests the prototype, the mock tools and the synthetic data                 |

Claude is already proven in this kind of work. AIG reports that its Claude-based underwriting assistant raised quoted submissions by 30% and cut time-to-quote by 55% in its Lexington middle market property business.

# 5\. Claude-native approach

## From context to human approval

|                    |                                                                                                                                                                                                         |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Stage**          | **What happens**                                                                                                                                                                                        |
| Context / data     | The agent receives the submission or renewal case, the guideline pack for the line of business, and the underwriter's authority level                                                                   |
| Reasoning          | The orchestrator plans the review: which documents to read, which facts are missing, which guideline rules apply                                                                                        |
| Tools / APIs       | Agents call MCP tools: document reader, policy admin, claims history, driver records, guideline search, rating stub                                                                                     |
| Actions            | Agents build the risk profile, score each guideline rule, recommend a decision and draft the notice or broker email. No tool can bind, issue or send.                                                   |
| Validation         | An isolated verification agent checks each reason against the raw source documents and tool outputs. It sends unsupported claims back to the orchestrator to refine, or flags them for the underwriter. |
| Human intervention | The underwriter approves, edits or rejects every recommendation. Cases above the underwriter's authority also go to the underwriting manager.                                                           |

## Agents (Claude Agent SDK)

|                    |                                                                                              |
| ------------------ | -------------------------------------------------------------------------------------------- |
| **Agent**          | **Job**                                                                                      |
| Orchestrator       | Plans and runs the review, and decides which agents and tools to use                         |
| Intake agent       | Extracts data from documents into a standard risk profile, with a confidence score per field |
| Risk agent         | Pulls history through tools and checks each guideline rule, with citations                   |
| Decision agent     | Recommends the decision and pricing direction within the underwriter's authority             |
| Drafting agent     | Writes the adverse decision notice or the broker email                                       |
| Verification agent | Independently checks every reason and citation before the underwriter sees it                |

## How the verification agent stays independent

  - It sees only the raw source documents, the JSON outputs from the tools, and the final draft recommendation. It does not see the decision agent's reasoning, so it can't simply agree with it.

  - It runs deterministic checks first: every citation must point to a real document page, data field or guideline rule, and every extracted value must match its source.

  - It then checks that each reason actually supports the recommended decision.

  - If a claim is unsupported, it sends the case back to the orchestrator to refine. If the problem remains after a retry, it flags the case for the underwriter instead of passing it as verified.

## What Claude does alone and what needs a person

|                                                          |                                                                                      |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| **Claude does alone**                                    | **Needs a person**                                                                   |
| Reads documents and extracts data                        | Every underwriting decision: quote, renew, price change, refer, non-renew or decline |
| Looks up claims, policy and driver history through tools | Every outbound message: broker emails and adverse decision notices                   |
| Checks guideline rules and ranks submissions             | Cases above the underwriter's authority (manager approval)                           |
| Drafts recommendations, notices and emails               | Any case the verification agent flags                                                |

## How it follows the 10 Claude-native principles

|                                     |                                                                                                                                                      |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Principle**                       | **How the solution applies it**                                                                                                                      |
| 1\. Context over prompt engineering | Guidelines, authority levels and notice rules live in versioned guideline packs (Claude Skills and a retrieval index), not in one large prompt       |
| 2\. Reasoning + action              | Agents decide what to look up and call tools to do it                                                                                                |
| 3\. Tools / MCP / APIs              | Each system is a separate MCP server, so a real carrier system can replace a mock without changing the agents                                        |
| 4\. Agentic workflow                | Understand → plan → act → observe → verify → refine, built on the Claude Agent SDK. Failed checks loop back to the orchestrator.                     |
| 5\. Enterprise knowledge            | Every reason cites a document page, a data field or a guideline rule retrieved from the guideline pack                                               |
| 6\. Verification and evaluation     | An isolated agent checks the work against the sources, and the underwriter checks the result. A labeled synthetic test set measures accuracy.        |
| 7\. Human-in-the-loop               | Approval is required for every decision and every outbound message                                                                                   |
| 8\. Safety and guardrails           | Read-only tools, no send or bind actions, authority limits, and protected attributes are never used                                                  |
| 9\. Reusability                     | Business rules, tools, prompts and orchestration are kept separate, so a new carrier or line needs a new guideline pack and connectors, not new code |
| 10\. Measured outcome               | The demo dashboard shows the KPIs in section 7 live                                                                                                  |

# 6\. High-level architecture / flow

The diagram shows the solution on its production target, Microsoft Azure. The numbers 1 to 6 follow one case from the underwriter to the audit log. The note on the right lists what the hackathon prototype replaces with local parts.

![High-level architecture of the AI Underwriting Decision Assistant](architecture.png "Architecture diagram")

## What the diagram shows

  - **Users:** the underwriter, and the underwriting manager for cases above the underwriter's authority.

  - **Experience:** the underwriter workbench (React and FastAPI) with the work queue, the review screen, the human approval gate and the KPI dashboard.

  - **Agent runtime:** the orchestrator and five specialist agents, built on the Claude Agent SDK. Verification is isolated, and a failed check is retried once and then flagged.

  - **Tools:** seven read-only MCP servers. They are mocks in the prototype and connect to Microsoft 365 and the carrier's systems in production.

  - **Data:** submission documents, policy, claims and driver records, and the guideline pack.

  - **Cross services:** sign-in and roles, secrets, monitoring, the audit log and the guardrail hooks.

  - **Claude models:** Claude in Microsoft Foundry in production, and the Claude API key in the prototype.

  - **Security boundary:** in production, everything runs inside the insurer's Azure tenant on a private network. The prototype runs on an LTM-approved laptop with synthetic data only.

## Production deployment (target state)

The prototype runs on a laptop. In production, the same layers run inside the insurer's own Microsoft Azure tenant. We chose Azure as the target because the hackathon's Claude API route is Azure Foundry and the approved connector is Microsoft 365. The move is a configuration change. The agents, the tools and the flow stay the same. The design uses containers, PostgreSQL and object storage, so it can also run on AWS or Google Cloud with the equivalent services.

|                        |                 |                               |                                                                          |
| ---------------------- | --------------- | ----------------------------- | ------------------------------------------------------------------------ |
| **Layer**              | **Prototype**   | **Production on Azure**       | **What it adds**                                                         |
| Claude models          | Claude API key  | Claude in Microsoft Foundry   | Model access through the insurer's own Azure subscription                |
| App and agents         | Local processes | Azure Container Apps          | Scaling and private networking                                           |
| Database and audit log | SQLite          | Azure Database for PostgreSQL | Durable, backed-up records for audits                                    |
| Documents              | Local files     | Azure Blob Storage            | Encrypted storage with access control                                    |
| Secrets                | .env file       | Azure Key Vault               | No keys in code or configuration files                                   |
| Monitoring             | Local logs      | Azure Monitor                 | Alerts, usage and cost tracking                                          |
| Sign-in                | None            | Microsoft Entra ID            | Single sign-on, with roles that carry each underwriter's authority level |

# 7\. Expected business and engineering impact

These are targets for the prototype. The demo times each case and counts touch points from the audit log, and compares them with a manual baseline. The baseline figures are our assumptions and will be validated with underwriting experts.

|                                                                          |                               |                                                                                             |
| ------------------------------------------------------------------------ | ----------------------------- | ------------------------------------------------------------------------------------------- |
| **KPI**                                                                  | **Manual baseline (assumed)** | **Target with the assistant**                                                               |
| Time to a quote-ready recommendation for a new submission                | 60–90 minutes                 | Under 10 minutes, plus underwriter review (about 85% less preparation time)                 |
| Time to review a renewal                                                 | 30–45 minutes                 | Under 5 minutes, plus underwriter review                                                    |
| Manual touch points (systems opened, fields re-keyed)                    | 15–20 per case                | 60–70% fewer                                                                                |
| Renewals reviewed before the deadline                                    | Only some, by size or rule    | 100% of renewals                                                                            |
| Recommendations with cited, guideline-based reasons                      | Varies                        | 100%                                                                                        |
| Time to draft an adverse decision notice                                 | 20–30 minutes                 | Under 2 minutes, plus review                                                                |
| Extraction and recommendation accuracy on the labeled synthetic test set | Not measured today            | 95% or higher field accuracy; every planted issue caught                                    |
| Submissions quoted with the same team                                    | Current capacity              | Up to 30% more in production (in line with AIG's reported result; not measured in the demo) |

**Engineering impact:** the agents, MCP tools and guideline packs are reusable. Adding a new line of business or carrier means adding a guideline pack and connectors, not rebuilding the solution.

# 8\. Data and integration requirements

## Data (all synthetic, created by the team)

  - About 50 small commercial auto submissions: ACORD-style application forms, prior-carrier loss runs, vehicle and driver schedules, and broker cover emails. Some will have planted issues (missing data, out-of-appetite risks, conflicting values).

  - About 100 personal auto renewal cases: policy record, claims during the term, driver violation records and vehicle changes.

  - A synthetic underwriting guideline document for auto (appetite, eligibility, pricing factors, referral rules, authority levels).

  - Sample adverse decision notice templates with illustrative notice periods for two or three states.

  - A labeled answer key for the planted issues, used to measure accuracy.

  - No client, production, personal or regulated data will be used. Names, addresses and identifiers are all made up.

## Integrations (mocked unless noted)

|                                |                                                                                        |                                                              |
| ------------------------------ | -------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| **Integration**                | **Prototype approach**                                                                 | **Production approach**                                      |
| Submission inbox and documents | Approved Microsoft 365 connector (Outlook/SharePoint) or local mock mailbox MCP server | Carrier email or intake platform                             |
| Policy admin system            | Mock MCP server over a local database                                                  | Carrier policy system (for example, Guidewire or Duck Creek) |
| Claims history                 | Mock MCP server                                                                        | Carrier claims system                                        |
| Driver records (MVR)           | Mock MCP server with synthetic records                                                 | Licensed data provider                                       |
| Guidelines                     | Local guideline pack and retrieval index                                               | Carrier guideline library                                    |
| Rating                         | Simple rating stub                                                                     | Carrier rating engine                                        |

No other Claude connectors will be used. Anything placed in Microsoft 365 for the demo will be synthetic files only. If the connector is not available to the prototype, the local mock is used and the Microsoft 365 integration is described as the production path.

## Platform, access and tools

  - **Claude API:** key requested through this blueprint (no Azure subscription). We will use the models, credits and limits that are approved.

  - **Claude and Claude Code licenses:** requested through the approved LTM access workflow in iSupport after blueprint screening.

  - **Environment:** LTM-approved laptops only. No cloud resources, personal accounts or unapproved AI tools.

  - **Stack:** Claude Agent SDK, MCP Python SDK, Python, FastAPI, React and a local SQLite database.

  - **Open-source declaration:** the libraries above, plus a PDF text-extraction library, in LTM IT-approved versions. We do not plan to reuse pre-existing code. If that changes, we will declare it and keep it separate from hackathon code in the repository and README.

# 9\. Responsible AI

|                                |                                                                                                                                                                                                                                                                                                                  |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Area**                       | **How we handle it**                                                                                                                                                                                                                                                                                             |
| Data privacy                   | Synthetic data only. No PII, client data or production data. Samples and logs carry no real names, identifiers, credentials or internal URLs. We keep only the minimum dataset and delete temporary copies. In production, the solution runs inside the insurer's own cloud tenant (Azure in our target design). |
| Security                       | The API key is kept in a local environment variable, never in code, notebooks, decks, screenshots or the repository. The .env file is in .gitignore. The key is not shared outside the team, usage is monitored, and the key is rotated if exposed. Tools have the least access they need.                       |
| Permissions                    | Tools are read-only. Recommendations stay within the underwriter's authority level, and cases above it go to a manager.                                                                                                                                                                                          |
| Human approval                 | The assistant only recommends and drafts. No tool can bind, issue, decline or send anything. The underwriter approves every decision and every outbound message.                                                                                                                                                 |
| Hallucination                  | Every reason must cite a source document, data field or guideline rule. The verification agent rejects anything it cannot trace. Low-confidence extractions are flagged for the underwriter.                                                                                                                     |
| Fairness                       | Protected attributes (such as race, religion or national origin) are never used. The agents flag possible proxies. Decisions use only guideline factors. We test outcomes on the synthetic set for consistency.                                                                                                  |
| Adverse decisions              | Always reviewed by a person. Notice wording and periods come from templates. The prototype's templates are illustrative; in production, the carrier's compliance team owns them.                                                                                                                                 |
| Audit trail and explainability | Each step is logged: inputs, tools called, reasons, verification result, approver and final decision. This supports the documentation regulators expect under the NAIC AI Model Bulletin.                                                                                                                        |
| Failure handling               | If a tool fails or data is missing, the agent stops and flags the case. It never guesses.                                                                                                                                                                                                                        |

# Sources

  - [<span class="underline">ISG research, via Risk & Insurance (unquoted submissions)</span>](https://riskandinsurance.com/insurers-split-over-who-should-own-ai-driven-work-research-shows/)

  - [<span class="underline">AIG case study, Claude customer stories</span>](https://claude.com/customers/aig-case-study)

  - [<span class="underline">Fitch 2026 U.S. P\&C outlook, via Beinsure</span>](https://beinsure.com/outlook-us-pc-insurance-sector-fitch/)

  - [<span class="underline">Insurance retirements, Insight Global</span>](https://insightglobal.com/blog/insurance-talent-shortage/)

  - [<span class="underline">NAIC Model Bulletin adoption, Mayer Brown (April 2026)</span>](https://www.mayerbrown.com/en/insights/publications/2026/04/us-naic-spring-2026-national-meeting-highlights-innovation-cybersecurity-and-technology-h-committee-update)
