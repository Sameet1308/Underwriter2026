const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, ImageRun, Header, Footer,
  AlignmentType, HeadingLevel, WidthType, ShadingType, BorderStyle, LevelFormat, PageNumber,
  PageOrientation, ExternalHyperlink, VerticalAlign,
} = require("docx");

const FONT = "Arial";
const INK = "1F2933";
const ACCENT = "1F4E79";
const PAGE_W = 12240, PAGE_H = 15840, MARGIN = 1440;
const CONTENT_W = PAGE_W - 2 * MARGIN; // 9360

// ---------- helpers ----------
function runs(text, opts = {}) {
  // **bold** inline markup
  return text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map((part) => {
    const bold = part.startsWith("**") && part.endsWith("**");
    return new TextRun({ text: bold ? part.slice(2, -2) : part, bold: bold || opts.bold, font: FONT,
      size: opts.size || 22, color: opts.color || INK, italics: opts.italics });
  });
}
const p = (text, opts = {}) => new Paragraph({
  children: runs(text, opts), spacing: { after: opts.after ?? 140, line: 288 }, alignment: opts.align,
  keepNext: opts.keepNext,
});
const h1 = (text) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text, font: FONT })] });
const h2 = (text) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text, font: FONT })] });
const bullet = (text) => new Paragraph({ children: runs(text), numbering: { reference: "bullets", level: 0 },
  spacing: { after: 80, line: 288 } });
const numbered = (text, ref) => new Paragraph({ children: runs(text), numbering: { reference: ref, level: 0 },
  spacing: { after: 80, line: 288 } });

const border = { style: BorderStyle.SINGLE, size: 4, color: "B8C2CC" };
const borders = { top: border, bottom: border, left: border, right: border };
function table(headers, rows, widths) {
  const total = widths.reduce((a, b) => a + b, 0);
  const cell = (text, w, header, keep) => new TableCell({
    borders, width: { size: w, type: WidthType.DXA }, verticalAlign: VerticalAlign.CENTER,
    shading: header ? { fill: "DCE6F1", type: ShadingType.CLEAR, color: "auto" } : undefined,
    margins: { top: 70, bottom: 70, left: 110, right: 110 },
    children: [new Paragraph({ children: runs(text, { size: 20, bold: header }), spacing: { after: 0, line: 264 }, keepNext: keep })],
  });
  return new Table({
    width: { size: total, type: WidthType.DXA }, columnWidths: widths,
    rows: [
      new TableRow({ tableHeader: true, cantSplit: true, children: headers.map((h, i) => cell(h, widths[i], true, true)) }),
      ...rows.map((r, ri) => new TableRow({ cantSplit: true, children: r.map((c, i) => cell(c, widths[i], false, ri < rows.length - 1)) })),
    ],
  });
}
const gap = (after = 160) => new Paragraph({ children: [], spacing: { after } });

function headerFooter() {
  return {
    headers: { default: new Header({ children: [new Paragraph({
      children: [new TextRun({ text: "ClaudeX Hackathon 2026  |  Blueprint  |  AI Underwriting Decision Assistant",
        font: FONT, size: 16, color: "6B7280" })],
      border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "C4CDD5", space: 4 } },
    })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: "Page ", font: FONT, size: 16, color: "6B7280" }),
        new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 16, color: "6B7280" })] })] }) },
  };
}
const portrait = { page: { size: { width: PAGE_W, height: PAGE_H }, margin: { top: MARGIN, right: MARGIN, bottom: MARGIN, left: MARGIN } } };
const landscape = { page: { size: { width: PAGE_W, height: PAGE_H, orientation: PageOrientation.LANDSCAPE },
  margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } };

// ---------- content ----------
const part1 = [
  new Paragraph({ children: [new TextRun({ text: "ClaudeX Hackathon 2026: Blueprint", font: FONT, size: 22, color: "6B7280" })], spacing: { after: 60 } }),
  new Paragraph({ children: [new TextRun({ text: "AI Underwriting Decision Assistant", font: FONT, size: 44, bold: true, color: ACCENT })], spacing: { after: 240 } }),
  table(["Item", "Details"], [
    ["Team name", "AI Elites"],
    ["Team members", "Sameet Dandawate, [role]; Prasad Barsode, [role]; Rahul Chavan, [role]; Suraj Chaudhari, [role]"],
    ["Focus area", "3. Build the Agentic Enterprise"],
    ["Industry", "Insurance: personal and small commercial auto underwriting (property and casualty sector)"],
    ["Do you/your team have an Azure subscription?", "No"],
    ["Is a Claude API key required?", "Yes. We will build the prototype on LTM-approved laptops and call the Claude API directly."],
  ], [3200, 6160]),
  gap(),

  h1("1. Use case / idea summary"),
  p("Personal auto insurers issue thousands of adverse decision letters (ADLs) every month: declines, surcharges and non-renewals across the policy lifecycle. For each one, an underwriter gathers data from the policy system, driver records, claims history and inspection reports, applies long guidelines and state rules, and writes the notice by hand. The work is slow, reasons are inconsistent, and weak notices create complaints and regulatory exposure."),
  p("The AI Underwriting Decision Assistant is a team of Claude agents that prepares each decision for a person to approve. At new business, mid-term review and renewal, it gathers the facts through tools, checks every guideline rule, looks for a less adverse option such as excluding a driver, and recommends a decision. When the outcome is adverse, it drafts the notice with cited reasons, the state's required content and its notice deadline. The same engine also triages small commercial auto broker submissions, showing that a new line needs a new guideline pack, not new code."),
  p("A verification agent checks every reason before the underwriter sees it, and the underwriter approves, edits or rejects every decision. Nothing is sent without approval, and every step is logged. Carriers adopt it in shadow mode first."),
  p("**Target users:** auto underwriters, business center staff and underwriting managers at insurance carriers and MGAs."),
  p("**Expected outcome:** much less underwriter time per decision, consistent and compliant notices, more customers retained, and a full audit trail."),

  h1("2. Problem statement"),
  h2("What the problem is"),
  bullet("Underwriting data is scattered. A single personal auto decision needs the policy record, driver records (MVR), claims history, prior insurance and sometimes an inspection report. A commercial submission arrives as PDFs, emails and spreadsheets from a broker."),
  bullet("Underwriters read and re-key this data by hand before they can apply any judgment."),
  bullet("Adverse decision work is high-volume. We assume a large carrier issues about 3,000 auto ADLs a month, about 6 full-time underwriters' worth of work (team assumption, to be validated)."),
  bullet("Guidelines and state rules (permitted reasons, notice periods, required notice content) are long and change often, so they are applied unevenly."),
  bullet("Renewals are often reviewed only above a size threshold or close to the deadline. Risk that worsened during the term can renew without a proper look."),
  bullet("Under time pressure, customers are non-renewed when a less adverse option, such as excluding a driver or a surcharge, would have kept them."),
  bullet("Weak or inconsistent reasons in notices create complaints and regulatory exposure."),
  h2("Who experiences it"),
  bullet("Underwriters and business center staff, who carry the manual work."),
  bullet("Underwriting managers, who handle referrals and need consistency across the team."),
  bullet("Policyholders, agents and brokers, who wait for decisions and receive unclear explanations."),
  bullet("Compliance teams, who must show regulators how decisions were made."),
  h2("Why it matters"),
  bullet("**Lost business:** in commercial lines, about one in nine broker submissions is declined or left unquoted because of capacity, not appetite (ISG research)."),
  bullet("**Shrinking expertise:** experienced underwriters are retiring. About 400,000 insurance retirements are projected by the end of 2026 (U.S. Bureau of Labor Statistics, via Insight Global), and knowledge leaves with them."),
  bullet("**Margin pressure:** Fitch expects the U.S. P&C combined ratio to rise to 96–97% in 2026, so carriers must write better business with the same teams."),
  bullet("**Regulation:** 24 states and D.C. had adopted the NAIC Model Bulletin on insurers' use of AI by April 2026. Insurers must be able to explain and document AI-assisted decisions."),

  h1("3. Proposed solution"),
  h2("How the process changes"),
  table(["Step", "Today", "With the assistant"], [
    ["Intake", "Case arrives in a workflow queue; underwriter opens documents and re-keys data", "Case is routed to the underwriter or business center; agent extracts data into a standard risk profile"],
    ["Research", "Underwriter checks several systems by hand", "Agent pulls policy, driver record, claims and inspection data through tools; for commercial submissions, it extracts data from every document"],
    ["Guideline check", "Underwriter recalls or searches the guidelines", "Each rule is evaluated by a rule tool, and the agent explains and cites the result"],
    ["Less adverse option", "Rarely considered under time pressure", "Agent tests options such as excluding a driver or a surcharge before recommending adverse action"],
    ["Prioritization", "First in, first out", "Cases ranked by notice deadline; commercial submissions by appetite fit"],
    ["Renewal review", "Only some renewals reviewed, often late", "Every renewal reviewed early in a set window"],
    ["Decision letter", "Written by hand", "Drafted with cited reasons, reason codes, the state's required content and its deadline"],
    ["Approval", "Varies by person", "Underwriter approves or overrides every decision, with a reason code; above-authority cases go to a manager"],
    ["Record", "Scattered notes", "Full audit trail for every recommendation, override and approval"],
  ], [1800, 3600, 3960]),
  gap(),
  h2("Capabilities it provides"),
  numbered("**Adverse decision preparation across the policy lifecycle (primary):** for personal auto new business, mid-term reviews and renewals, gathers the facts, checks every guideline rule, tests less adverse options and recommends a decision.", "caps"),
  numbered("**Compliant notice drafting:** for declines, surcharges and non-renewals, drafts the notice with specific reasons, reason codes, the state's required content and its notice deadline.", "caps"),
  numbered("**Commercial auto submission triage (secondary):** reads broker submissions, builds the risk profile, flags missing information, checks appetite, ranks the submission and drafts a broker email for missing items.", "caps"),
  numbered("**Verification and approval:** a separate agent checks every recommendation against the source data before the underwriter sees it. The underwriter approves, edits or overrides it.", "caps"),
  numbered("**Shadow mode, audit trail and KPIs:** logs every step, compares recommendations with underwriter decisions, and shows time saved, cost per case and error rates.", "caps"),
  h2("Business scope"),
  table(["Area", "In scope for the prototype", "Later, on the roadmap", "Out of scope"], [
    ["Lines of business", "Primary: personal auto. Secondary: small commercial auto (new business only)", "Commercial auto renewals, commercial property and other lines, each added as a guideline pack", "Life and health insurance"],
    ["Business processes", "Adverse decision preparation at new business, mid-term and renewal; notice drafting; case routing; commercial submission triage", "Disputes and reconsideration, and an underwriting knowledge assistant", "Claims handling, policy issuance, billing, endorsements and mid-term cancellation"],
    ["Decisions supported", "Personal auto: quote, quote with change, refer or decline (new business); no action, change at renewal or refer (mid-term); renew, renew with change, refer or non-renew (renewal). Commercial auto: quote, refer or decline", "Portfolio-level renewal planning", "Final pricing, binding and issuing. The carrier's rating engine and the underwriter stay in charge"],
    ["Users", "Underwriter, business center staff, underwriting manager", "Agents and brokers (status updates), compliance reviewers", "Policyholders using it directly"],
    ["Regulation", "Illustrative rules for two or three U.S. states: permitted reasons, notice periods and required notice content", "All states, with templates owned by the carrier's compliance team", "Legal interpretation of coverage or of state law"],
    ["Data", "Synthetic data only", "The carrier's own data, inside its own tenant", "Client or production data; credit-based scores"],
    ["Target buyers", "Demonstrated to hackathon judges", "Mid-size carriers and MGAs that cannot build this in-house; delivery accelerator for large carriers", "Consumers and brokers as buyers"],
  ], [1450, 2750, 2700, 2460]),
  gap(),
  h2("Prototype scope (auto insurance, synthetic data)"),
  bullet("**Primary flow, personal auto adverse decisions:** a renewal shown in full, from term review to a recommendation with a less adverse option, and a non-renewal notice drafted and approved by the underwriter. New business and mid-term cases run on the same engine and are shown briefly."),
  bullet("**Secondary flow, commercial auto triage:** a short demonstration on small commercial auto broker submissions, from intake to a ranked recommendation, using a second guideline pack."),
  p("**How a carrier adopts it:** shadow mode first (the agent recommends silently and is compared with underwriter decisions), then assisted mode once targets are met, then more states and stages."),
  p("**Roadmap after the hackathon:** commercial auto renewals, commercial property, disputes and reconsideration, an underwriting knowledge assistant, and more states and lines through new guideline packs."),

  h1("4. Why Claude"),
  table(["Claude strength", "Where it adds value"], [
    ["Document analysis", "Reads applications, inspection reports and agent notes, and for commercial auto, long, messy broker submissions: loss runs, schedules, PDFs and emails"],
    ["Reasoning against rules", "Applies guidelines that have conditions and exceptions, and explains why a rule passes or fails"],
    ["Contextual understanding", "Holds the full guideline set and the full risk file in one review"],
    ["Structured output", "Returns consistent JSON risk profiles and recommendations that the app and audit log can use"],
    ["Tool use and MCP", "Calls claims, policy, driver record and guideline tools to gather facts instead of guessing"],
    ["Agentic behavior", "Plans the review, runs it in steps, checks its own work and stops for human approval"],
    ["Clear writing", "Drafts adverse decision notices with specific, plain-language reasons, and broker emails"],
    ["Coding", "Claude Code builds and tests the prototype, the mock tools and the synthetic data"],
  ], [2700, 6660]),
  gap(),
  p("Claude is already proven in this kind of work. AIG reports that its Claude-based underwriting assistant raised quoted submissions by 30% and cut time-to-quote by 55% in its Lexington middle market property business."),

  h1("5. Claude-native approach"),
  h2("From context to human approval"),
  table(["Stage", "What happens"], [
    ["Context / data", "The agent receives the case (a new application, a mid-term event, a renewal or a commercial submission), the guideline pack for the line and state, and the underwriter's authority level"],
    ["Reasoning", "The orchestrator plans the review: which stage it is, which data to fetch, which facts are missing, which guideline rules apply"],
    ["Tools / APIs", "Agents call read-only MCP tools: submission inbox, policy admin, claims history, driver records, guideline rules, rating stub and notice templates"],
    ["Actions", "Agents build the risk profile, evaluate each guideline rule, test less adverse options, recommend a decision with reason codes, and draft the notice or broker email. No tool can bind, issue or send."],
    ["Validation", "An isolated verification agent checks each reason against the raw source documents and tool outputs. It sends unsupported claims back to the orchestrator to refine, or flags them for the underwriter."],
    ["Human intervention", "The underwriter approves, edits or overrides every recommendation, with a reason code. Cases above the underwriter's authority also go to the underwriting manager."],
  ], [2100, 7260]),
  gap(),
  h2("Agents (Claude Agent SDK)"),
  table(["Agent", "Job"], [
    ["Orchestrator", "Plans the review, routes the case and calls each specialist agent. Specialist agents do not call each other."],
    ["Intake agent", "Extracts data from documents into a standard risk profile, with a source and a confidence score per field"],
    ["Risk agent", "Pulls history through tools, runs the guideline rule tool, and explains each result with citations"],
    ["Decision agent", "Tests less adverse options first, then recommends the decision and pricing direction within the underwriter's authority"],
    ["Drafting agent", "Writes the adverse decision notice with the state's required content, or the broker email"],
    ["Verification agent", "Independently checks every reason and citation before the underwriter sees it"],
  ], [2100, 7260]),
  gap(),
  h2("Where code decides and where Claude decides"),
  table(["Part", "Who does it", "Reliability"], [
    ["Approval gate, no send or bind, authority limits, no protected attributes, every citation exists, notice deadline", "Code and guardrail hooks", "Always holds, by design and tested"],
    ["Guideline rule evaluation (for example, chargeable accidents in a lookback period)", "A deterministic rule tool; Claude supplies the facts and explains the result", "Deterministic once the facts are right"],
    ["Extraction, less adverse options, reasons and notice wording", "Claude, checked by the verification agent and the underwriter", "Measured on the labeled test set; low confidence is flagged"],
  ], [3800, 3200, 2360]),
  gap(),
  h2("How the verification agent stays independent"),
  bullet("It sees only the raw source documents, the JSON outputs from the tools, and the final draft recommendation. It does not see the decision agent's reasoning, so it can't simply agree with it."),
  bullet("It runs deterministic checks first: every citation must point to a real document page, data field or guideline rule, and every extracted value must match its source."),
  bullet("It then checks that each reason actually supports the recommended decision."),
  bullet("If a claim is unsupported, it sends the case back to the orchestrator to refine. If the problem remains after a retry, it flags the case for the underwriter instead of passing it as verified."),
  h2("What Claude does alone and what needs a person"),
  table(["Claude does alone", "Needs a person"], [
    ["Reads documents and extracts data", "Every underwriting decision: quote, renew, price change, refer, non-renew or decline"],
    ["Looks up claims, policy and driver history through tools", "Every outbound message: broker emails and adverse decision notices"],
    ["Checks guideline rules, tests less adverse options and ranks cases", "Cases above the underwriter's authority (manager approval)"],
    ["Drafts recommendations, notices and emails", "Any case the verification agent flags"],
  ], [4300, 5060]),
  gap(),
  h2("How it follows the 10 Claude-native principles"),
  table(["Principle", "How the solution applies it"], [
    ["1. Context over prompt engineering", "Guidelines, authority levels and notice rules live in versioned guideline packs (Claude Skills and a retrieval index), not in one large prompt"],
    ["2. Reasoning + action", "Agents decide what to look up and call tools to do it"],
    ["3. Tools / MCP / APIs", "Each system is a separate MCP server, so a real carrier system can replace a mock without changing the agents"],
    ["4. Agentic workflow", "Understand → plan → act → observe → verify → refine, built on the Claude Agent SDK. Failed checks loop back to the orchestrator."],
    ["5. Enterprise knowledge", "Every reason cites a document page, a data field or a guideline rule retrieved from the guideline pack"],
    ["6. Verification and evaluation", "An isolated agent checks the work against the sources, and the underwriter checks the result. A labeled synthetic test set, run as shadow mode, measures agreement and false adverse decisions."],
    ["7. Human-in-the-loop", "Approval is required for every decision and every outbound message"],
    ["8. Safety and guardrails", "Read-only tools, no send or bind actions, authority limits, and protected attributes are never used"],
    ["9. Reusability", "Business rules, tools, prompts and orchestration are kept separate, so a new carrier or line needs a new guideline pack and connectors, not new code"],
    ["10. Measured outcome", "The demo dashboard shows the KPIs in section 7 live"],
  ], [3000, 6360]),
];

const img = fs.readFileSync("architecture.png");
const IMG_W = 770, IMG_H = Math.round(770 * 2068 / 2816);
const part2 = [
  h1("6. High-level architecture / flow"),
  p("The diagram shows the solution on its production target, Microsoft Azure. The numbers 1 to 6 follow one case from the underwriter to the audit log. The note on the right lists what the hackathon prototype replaces with local parts.", { after: 80 }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 },
    children: [new ImageRun({ type: "png", data: img, transformation: { width: IMG_W, height: IMG_H },
      altText: { title: "Architecture diagram", description: "High-level architecture of the AI Underwriting Decision Assistant", name: "architecture" } })] }),
];

const part3 = [
  h2("What the diagram shows"),
  bullet("**Users:** the underwriter, and the underwriting manager for cases above the underwriter's authority."),
  bullet("**Experience:** the underwriter workbench (React and FastAPI) with the work queue, the review screen, the human approval gate and the KPI dashboard."),
  bullet("**Agent runtime:** the orchestrator and five specialist agents, built on the Claude Agent SDK. Verification is isolated, and a failed check is retried once and then flagged."),
  bullet("**Tools:** seven read-only MCP servers. They are mocks in the prototype and connect to Microsoft 365 and the carrier's systems in production."),
  bullet("**Data:** submission documents, policy, claims, driver records and inspection reports, and the guideline pack."),
  bullet("**Cross services:** sign-in and roles, secrets, monitoring, the audit log and the guardrail hooks."),
  bullet("**Claude models:** Claude in Microsoft Foundry in production, and the Claude API key in the prototype."),
  bullet("**Security boundary:** in production, everything runs inside the insurer's Azure tenant on a private network. The prototype runs on an LTM-approved laptop with synthetic data only."),

  h2("Production deployment (target state)"),
  p("The prototype runs on a laptop. In production, the same layers run inside the insurer's own Microsoft Azure tenant. We chose Azure as the target because the hackathon's Claude API route is Azure Foundry and the approved connector is Microsoft 365. The move is a configuration change. The agents, the tools and the flow stay the same. The design uses containers, PostgreSQL and object storage, so it can also run on AWS or Google Cloud with the equivalent services.", { keepNext: true }),
  table(["Layer", "Prototype", "Production on Azure", "What it adds"], [
    ["Claude models", "Claude API key", "Claude in Microsoft Foundry", "Model access through the insurer's own Azure subscription"],
    ["App and agents", "Local processes", "Azure Container Apps", "Scaling and private networking"],
    ["Database and audit log", "SQLite", "Azure Database for PostgreSQL", "Durable, backed-up records for audits"],
    ["Documents", "Local files", "Azure Blob Storage", "Encrypted storage with access control"],
    ["Secrets", ".env file", "Azure Key Vault", "No keys in code or configuration files"],
    ["Monitoring", "Local logs", "Azure Monitor", "Alerts, usage and cost tracking"],
    ["Sign-in", "None", "Microsoft Entra ID", "Single sign-on, with roles that carry each underwriter's authority level"],
  ], [1900, 1600, 2500, 3360]),


  h1("7. Expected business and engineering impact"),
  p("These are targets for the prototype. The demo times each case, counts touch points and measures the cost of each agent run from the audit log, and compares them with a manual baseline. All baseline figures are team assumptions, not data from any carrier, and will be validated with underwriting experts.", { keepNext: true }),
  h2("Business case"),
  p("**Net saving = manual cost − (underwriter review cost + agent cost per case × volume + platform cost).** The manual cost is volume × minutes per case × loaded hourly cost.", { keepNext: true }),
  table(["Input (assumed)", "Value"], [
    ["ADL volume at a large personal auto carrier", "About 3,000 a month (36,000 a year)"],
    ["Manual time per case", "About 20 minutes: about 12,000 hours a year, or about 6 full-time staff"],
    ["Loaded cost", "About $62.50 an hour: about $750K a year in total"],
    ["Underwriter review time with the assistant", "About 5 minutes per case: about $187K a year"],
    ["Agent cost per case", "Measured from the prototype's audit log"],
    ["Net saving", "About $560K a year, minus the measured agent and platform cost"],
  ], [3800, 5560]),
  gap(),
  p("The saving depends on the cost basis (onshore or offshore staff), which we will state with the result. The same formula applies to commercial auto and other underwriting processes."),
  h2("KPIs"),
  table(["KPI", "Manual baseline (assumed)", "Target with the assistant"], [
    ["Time to prepare an adverse decision (renewal or mid-term)", "About 20 minutes", "Under 5 minutes of underwriter review"],
    ["Time to a quote-ready recommendation for a commercial submission", "60–90 minutes", "Under 10 minutes, plus underwriter review"],
    ["Manual touch points (systems opened, fields re-keyed)", "15–20 per case", "60–70% fewer"],
    ["Renewals reviewed before the deadline", "Only some, by size or rule", "100% of renewals"],
    ["Notices drafted within the state notice deadline", "Not tracked centrally", "100%"],
    ["Recommendations with cited, guideline-based reasons", "Varies", "100%"],
    ["Agreement with underwriter decisions on the labeled test set (shadow mode)", "Not measured today", "95% or higher"],
    ["False adverse rate (adverse action recommended where the underwriter did not take it)", "Not measured today", "Near zero; every case reviewed"],
    ["Planted issues in the test set", "Not measured today", "Every planted issue caught or flagged"],
    ["Customers kept through a less adverse option", "Not tracked", "Measured and reported"],
  ], [3500, 2400, 3460]),
  gap(),
  h2("Adoption through shadow mode"),
  bullet("**Shadow:** the agent runs on live cases but changes nothing. Its recommendations are compared with the decisions underwriters actually make."),
  bullet("**Assist:** once agreement and false-adverse targets are met, underwriters see the recommendation and approve it."),
  bullet("**Scale:** more states, stages and lines, each passing its own shadow-mode targets first."),
  p("**Engineering impact:** the agents, MCP tools and guideline packs are reusable. Adding a state, a line of business or a carrier means adding a guideline pack and connectors, not rebuilding the solution. The commercial auto flow demonstrates this."),

  h1("8. Data and integration requirements"),
  h2("Data (all synthetic, created by the team)"),
  bullet("About 100 personal auto cases across new business, mid-term and renewal: policy records, applications, driver records (MVR), claims history, prior insurance, inspection reports and agent notes. Planted issues include chargeable and not-at-fault accidents, undisclosed drivers, violations inside and outside lookback periods, and notice deadlines close to expiry."),
  bullet("About 10 small commercial auto submissions: ACORD-style application forms, prior-carrier loss runs, vehicle and driver schedules, and broker cover emails, with planted issues (missing data, out-of-appetite risks, conflicting values)."),
  bullet("Synthetic guideline packs for personal and commercial auto: appetite, eligibility, accident and violation rules with lookback periods, less adverse options, referral rules, authority levels and reason codes."),
  bullet("Notice templates and illustrative state rules for two or three states: permitted reasons, notice periods and required content."),
  bullet("A labeled answer key with the expected underwriter decision for every case, used as the shadow-mode test set."),
  bullet("No client, production, personal or regulated data will be used. Names, addresses and identifiers are all made up. Credit-based scores are not used."),
  h2("Integrations (mocked unless noted)"),
  table(["Integration", "Prototype approach", "Production approach"], [
    ["Submission inbox (commercial auto)", "Approved Microsoft 365 connector (Outlook/SharePoint) or local mock mailbox MCP server", "Carrier email or intake platform"],
    ["Policy admin system (policy, application, prior insurance, inspection reports)", "Mock MCP server over a local database", "Carrier policy system (for example, Guidewire or Duck Creek)"],
    ["Claims history", "Mock MCP server", "Carrier claims system and a licensed claims history report (CLUE)"],
    ["Driver records (MVR)", "Mock MCP server with synthetic records", "Licensed data provider"],
    ["Guideline rules", "Local guideline pack, rule tool and retrieval index", "Carrier guideline library"],
    ["Notice templates and state rules", "Local templates in the guideline pack", "Templates owned by the carrier's compliance team"],
    ["Rating", "Simple rating stub", "Carrier rating engine"],
    ["Work queue and routing", "Local queue in the workbench", "Carrier workflow system"],
  ], [2500, 3660, 3200]),
  gap(),
  p("No other Claude connectors will be used. Anything placed in Microsoft 365 for the demo will be synthetic files only. If the connector is not available to the prototype, the local mock is used and the Microsoft 365 integration is described as the production path."),
  h2("Platform, access and tools"),
  bullet("**Claude API:** key requested through this blueprint (no Azure subscription). We will use the models, credits and limits that are approved."),
  bullet("**Claude and Claude Code licenses:** requested through the approved LTM access workflow in iSupport after blueprint screening."),
  bullet("**Environment:** LTM-approved laptops only. No cloud resources, personal accounts or unapproved AI tools."),
  bullet("**Stack:** Claude Agent SDK, MCP Python SDK, Python, FastAPI, React and a local SQLite database."),
  bullet("**Open-source declaration:** the libraries above, plus a PDF text-extraction library, in LTM IT-approved versions. We do not plan to reuse pre-existing code. If that changes, we will declare it and keep it separate from hackathon code in the repository and README."),

  h1("9. Responsible AI"),
  table(["Area", "How we handle it"], [
    ["Data privacy", "Synthetic data only. No PII, client data or production data. Samples and logs carry no real names, identifiers, credentials or internal URLs. We keep only the minimum dataset and delete temporary copies. In production, the solution runs inside the insurer's own cloud tenant (Azure in our target design)."],
    ["Security", "The API key is kept in a local environment variable, never in code, notebooks, decks, screenshots or the repository. The .env file is in .gitignore. The key is not shared outside the team, usage is monitored, and the key is rotated if exposed. Tools have the least access they need."],
    ["Permissions", "Tools are read-only. Recommendations stay within the underwriter's authority level, and cases above it go to a manager."],
    ["Human approval", "The assistant only recommends and drafts. No tool can bind, issue, decline or send anything. The underwriter approves every decision and every outbound message."],
    ["Hallucination", "Every reason must cite a source document, data field or guideline rule. The verification agent rejects anything it cannot trace. Low-confidence extractions are flagged for the underwriter."],
    ["Fairness", "Protected attributes (such as race, religion or national origin) are never used, and credit-based scores are left out. The agents flag possible proxies. Decisions use only guideline factors. We test outcomes on the synthetic set for consistency."],
    ["Adverse decisions", "Always reviewed by a person, and a less adverse option is considered first. Only reasons the state permits are used, and not-at-fault accidents are never a reason. When a driver or claims history report is used, the notice includes the consumer-report content that federal law (FCRA) requires. Notice wording and periods come from templates. The prototype's templates are illustrative; in production, the carrier's compliance team owns them."],
    ["Error monitoring", "Shadow mode measures false adverse decisions, the most harmful error, before anyone relies on the assistant. Underwriter overrides are recorded with a reason code and reviewed."],
    ["Audit trail and explainability", "Each step is logged: inputs, tools called, reasons, verification result, approver and final decision. This supports the documentation regulators expect under the NAIC AI Model Bulletin."],
    ["Failure handling", "If a tool fails or data is missing, the agent stops and flags the case. It never guesses."],
  ], [2300, 7060]),
  gap(),

  h1("Sources"),
  ...[
    ["ISG research, via Risk & Insurance (unquoted submissions)", "https://riskandinsurance.com/insurers-split-over-who-should-own-ai-driven-work-research-shows/"],
    ["AIG case study, Claude customer stories", "https://claude.com/customers/aig-case-study"],
    ["Fitch 2026 U.S. P&C outlook, via Beinsure", "https://beinsure.com/outlook-us-pc-insurance-sector-fitch/"],
    ["Insurance retirements, Insight Global", "https://insightglobal.com/blog/insurance-talent-shortage/"],
    ["NAIC Model Bulletin adoption, Mayer Brown (April 2026)", "https://www.mayerbrown.com/en/insights/publications/2026/04/us-naic-spring-2026-national-meeting-highlights-innovation-cybersecurity-and-technology-h-committee-update"],
  ].map(([t, url]) => new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 80 },
    children: [new ExternalHyperlink({ link: url, children: [new TextRun({ text: t, font: FONT, size: 20, color: "1155CC", underline: {} })] })] })),
];

const numberingLevel = (format, text) => [{ level: 0, format, text, alignment: AlignmentType.LEFT,
  style: { paragraph: { indent: { left: 540, hanging: 300 } } } }];

const doc = new Document({
  creator: "Team", title: "ClaudeX Hackathon 2026 Blueprint: AI Underwriting Decision Assistant",
  styles: {
    default: {
      document: { run: { font: FONT, size: 22, color: INK } },
      heading1: { run: { font: FONT, size: 30, bold: true, color: ACCENT }, paragraph: { spacing: { before: 360, after: 140 }, keepNext: true } },
      heading2: { run: { font: FONT, size: 23, bold: true, color: INK }, paragraph: { spacing: { before: 200, after: 100 }, keepNext: true } },
    },
  },
  numbering: { config: [
    { reference: "bullets", levels: numberingLevel(LevelFormat.BULLET, "•") },
    { reference: "caps", levels: numberingLevel(LevelFormat.DECIMAL, "%1.") },
  ] },
  sections: [
    { properties: portrait, ...headerFooter(), children: part1 },
    { properties: landscape, ...headerFooter(), children: part2 },
    { properties: portrait, ...headerFooter(), children: part3 },
  ],
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync("ClaudeX_Blueprint_AI_Underwriting_Decision_Assistant.docx", buf);
  console.log("written");
});
