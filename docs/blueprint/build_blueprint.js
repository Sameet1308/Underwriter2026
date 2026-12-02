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
    ["Team name", "[Team name]"],
    ["Team members", "[Name, role, email]; [Name, role, email]; [Name, role, email]; [Name, role, email]"],
    ["Focus area", "3. Build the Agentic Enterprise"],
    ["Industry", "Insurance (property and casualty underwriting)"],
    ["Do you/your team have an Azure subscription?", "No"],
    ["Is a Claude API key required?", "Yes. We will build the prototype on LTM-approved laptops and call the Claude API directly."],
  ], [3200, 6160]),
  gap(),

  h1("1. Use case / idea summary"),
  p("Underwriters spend much of their day collecting data from several systems and documents before they can make a decision. Broker submissions wait in queues, and about one in nine is declined or left unquoted because of capacity limits, not underwriting appetite. Renewal reviews are manual, and adverse decisions such as non-renewals must be explained clearly and consistently."),
  p("The AI Underwriting Decision Assistant is a team of Claude agents that prepares each underwriting decision for a person to approve. For new business, it reads the broker submission (application, loss runs, driver and vehicle schedules), extracts the risk details, checks them against the carrier's underwriting guidelines and appetite, and ranks the submission for quoting. For renewals, it reviews claims, loss history, driver records and vehicle changes over the policy term, and recommends renew, renew with a premium change, refer, or non-renew. When the outcome is adverse, it drafts the notice with clear reasons tied to the guidelines."),
  p("Every recommendation cites the data and guideline behind it. A verification agent checks each one before the underwriter sees it, and the underwriter approves, edits or rejects every decision. Nothing is sent without approval, and every step is logged."),
  p("**Target users:** underwriters, underwriting assistants and underwriting managers at insurance carriers and MGAs."),
  p("**Expected outcome:** faster submission and renewal reviews, more submissions quoted by the same team, and consistent, explainable decisions with a full audit trail."),

  h1("2. Problem statement"),
  h2("What the problem is"),
  bullet("Underwriting data is scattered. A single decision needs the broker's application, prior-carrier loss runs, driver records, vehicle schedules, claims history and the policy record. These arrive as PDFs, emails and spreadsheets, or sit in separate systems."),
  bullet("Underwriters read and re-key this data by hand before they can apply any judgment."),
  bullet("Underwriting guidelines are long and change often, so they are applied unevenly across underwriters and offices."),
  bullet("Renewals are often reviewed only above a size threshold or close to the deadline. Risk that worsened during the term can renew without a proper look."),
  bullet("Adverse decisions (non-renewals, surcharges, declines) need clear, guideline-based reasons and must follow notice rules. Writing them is slow, and weak reasons create complaints and regulatory exposure."),
  h2("Who experiences it"),
  bullet("Underwriters and underwriting assistants, who carry the manual work."),
  bullet("Underwriting managers, who handle referrals and need consistency across the team."),
  bullet("Brokers and policyholders, who wait for quotes and decisions and receive unclear explanations."),
  bullet("Compliance teams, who must show regulators how decisions were made."),
  h2("Why it matters"),
  bullet("**Lost business:** about one in nine broker submissions is declined or left unquoted because of capacity, not appetite (ISG research)."),
  bullet("**Shrinking expertise:** experienced underwriters are retiring. About 400,000 insurance retirements are projected by the end of 2026 (U.S. Bureau of Labor Statistics, via Insight Global), and knowledge leaves with them."),
  bullet("**Margin pressure:** Fitch expects the U.S. P&C combined ratio to rise to 96–97% in 2026, so carriers must write better business with the same teams."),
  bullet("**Regulation:** 24 states and D.C. had adopted the NAIC Model Bulletin on insurers' use of AI by April 2026. Insurers must be able to explain and document AI-assisted decisions."),

  h1("3. Proposed solution"),
  h2("How the process changes"),
  table(["Step", "Today", "With the assistant"], [
    ["Intake", "Underwriter opens emails and PDFs and re-keys data", "Agent extracts data from every document into a standard risk profile"],
    ["Research", "Underwriter checks several systems by hand", "Agent pulls claims, driver records and policy history through tools"],
    ["Guideline check", "Underwriter recalls or searches the guidelines", "Agent checks each guideline rule and cites it"],
    ["Prioritization", "First in, first out", "Submissions ranked by appetite fit and quality"],
    ["Renewal review", "Only some renewals reviewed, often late", "Every renewal reviewed early in a set window"],
    ["Decision letter", "Written by hand", "Drafted with guideline-based reasons, ready for review"],
    ["Approval", "Varies by person", "Underwriter approves every decision; above-authority cases go to a manager"],
    ["Record", "Scattered notes", "Full audit trail for every recommendation and approval"],
  ], [1800, 3600, 3960]),
  gap(),
  h2("Capabilities it provides"),
  numbered("**New business triage:** reads broker submissions, builds the risk profile, flags missing information, checks appetite and eligibility, ranks the submission, and drafts a broker email for missing items.", "caps"),
  numbered("**Renewal evaluation:** compares the risk at renewal with the risk at the last term (claims, loss ratio, driver violations, vehicle changes) and recommends renew, renew with a premium change, refer, or non-renew.", "caps"),
  numbered("**Adverse decision drafting:** for non-renew, decline or surcharge, drafts the notice with specific reasons tied to the guidelines and the notice period set for the state.", "caps"),
  numbered("**Verification and approval:** a separate agent checks every recommendation against the source data before the underwriter sees it. The underwriter approves, edits or rejects it.", "caps"),
  numbered("**Audit trail and KPIs:** logs every step and shows time saved, touch points removed and decisions made.", "caps"),
  h2("Business scope"),
  table(["Area", "In scope for the prototype", "Later, on the roadmap", "Out of scope"], [
    ["Lines of business", "Small commercial auto (new business) and personal auto (renewals)", "Commercial property and other lines, each added as a guideline pack", "Life and health insurance"],
    ["Business processes", "Submission intake and triage, renewal review, adverse decision drafting", "Property value checks and an underwriting knowledge assistant", "Claims handling, policy issuance, billing and endorsements"],
    ["Decisions supported", "Recommend quote, refer or decline for new business; renew, renew with a premium change, refer or non-renew for renewals", "Portfolio-level renewal planning", "Final pricing, binding and issuing. The carrier's rating engine and the underwriter stay in charge"],
    ["Users", "Underwriter, underwriting assistant, underwriting manager", "Compliance reviewers and broker-facing status updates", "Policyholders using it directly"],
    ["Regulation", "Illustrative notice rules for two or three U.S. states", "All states, with templates owned by the carrier's compliance team", "Legal interpretation of coverage or of state law"],
    ["Data", "Synthetic data only", "The carrier's own data, inside its own tenant", "Client or production data during the hackathon"],
    ["Target buyers", "Demonstrated to hackathon judges", "Mid-size carriers and MGAs that cannot build this in-house; delivery accelerator for large carriers", "Consumers and brokers as buyers"],
  ], [1450, 2750, 2700, 2460]),
  gap(),
  h2("Prototype scope (two flows, auto insurance, synthetic data)"),
  bullet("**Flow A, new business:** small commercial auto submissions from brokers, from intake to a ranked, quote-ready recommendation."),
  bullet("**Flow B, renewal with an adverse decision:** personal auto renewals, from term review to a recommendation, including a non-renewal notice drafted and approved by the underwriter."),
  p("**Roadmap after the hackathon:** property value checks for commercial property, an underwriting knowledge assistant that answers questions from guidelines and past decisions, and more lines of business through new guideline packs."),

  h1("4. Why Claude"),
  table(["Claude strength", "Where it adds value"], [
    ["Document analysis", "Reads long, messy submissions: applications, loss runs, schedules, scanned PDFs and broker emails"],
    ["Reasoning against rules", "Applies guidelines that have conditions and exceptions, and explains why a rule passes or fails"],
    ["Contextual understanding", "Holds the full guideline set and the full risk file in one review"],
    ["Structured output", "Returns consistent JSON risk profiles and recommendations that the app and audit log can use"],
    ["Tool use and MCP", "Calls claims, policy, driver record and guideline tools to gather facts instead of guessing"],
    ["Agentic behavior", "Plans the review, runs it in steps, checks its own work and stops for human approval"],
    ["Clear writing", "Drafts decision letters and broker emails in plain, consistent language"],
    ["Coding", "Claude Code builds and tests the prototype, the mock tools and the synthetic data"],
  ], [2700, 6660]),
  gap(),
  p("Claude is already proven in this kind of work. AIG reports that its Claude-based underwriting assistant raised quoted submissions by 30% and cut time-to-quote by 55% in its Lexington middle market property business."),

  h1("5. Claude-native approach"),
  h2("From context to human approval"),
  table(["Stage", "What happens"], [
    ["Context / data", "The agent receives the submission or renewal case, the guideline pack for the line of business, and the underwriter's authority level"],
    ["Reasoning", "The orchestrator plans the review: which documents to read, which facts are missing, which guideline rules apply"],
    ["Tools / APIs", "Agents call MCP tools: document reader, policy admin, claims history, driver records, guideline search, rating stub"],
    ["Actions", "Agents build the risk profile, score each guideline rule, recommend a decision and draft the notice or broker email. No tool can bind, issue or send."],
    ["Validation", "An isolated verification agent checks each reason against the raw source documents and tool outputs. It sends unsupported claims back to the orchestrator to refine, or flags them for the underwriter."],
    ["Human intervention", "The underwriter approves, edits or rejects every recommendation. Cases above the underwriter's authority also go to the underwriting manager."],
  ], [2100, 7260]),
  gap(),
  h2("Agents (Claude Agent SDK)"),
  table(["Agent", "Job"], [
    ["Orchestrator", "Plans and runs the review, and decides which agents and tools to use"],
    ["Intake agent", "Extracts data from documents into a standard risk profile, with a confidence score per field"],
    ["Risk agent", "Pulls history through tools and checks each guideline rule, with citations"],
    ["Decision agent", "Recommends the decision and pricing direction within the underwriter's authority"],
    ["Drafting agent", "Writes the adverse decision notice or the broker email"],
    ["Verification agent", "Independently checks every reason and citation before the underwriter sees it"],
  ], [2100, 7260]),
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
    ["Checks guideline rules and ranks submissions", "Cases above the underwriter's authority (manager approval)"],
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
    ["6. Verification and evaluation", "An isolated agent checks the work against the sources, and the underwriter checks the result. A labeled synthetic test set measures accuracy."],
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
  bullet("**Data:** submission documents, policy, claims and driver records, and the guideline pack."),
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
  p("These are targets for the prototype. The demo times each case and counts touch points from the audit log, and compares them with a manual baseline. The baseline figures are our assumptions and will be validated with underwriting experts.", { keepNext: true }),
  table(["KPI", "Manual baseline (assumed)", "Target with the assistant"], [
    ["Time to a quote-ready recommendation for a new submission", "60–90 minutes", "Under 10 minutes, plus underwriter review (about 85% less preparation time)"],
    ["Time to review a renewal", "30–45 minutes", "Under 5 minutes, plus underwriter review"],
    ["Manual touch points (systems opened, fields re-keyed)", "15–20 per case", "60–70% fewer"],
    ["Renewals reviewed before the deadline", "Only some, by size or rule", "100% of renewals"],
    ["Recommendations with cited, guideline-based reasons", "Varies", "100%"],
    ["Time to draft an adverse decision notice", "20–30 minutes", "Under 2 minutes, plus review"],
    ["Extraction and recommendation accuracy on the labeled synthetic test set", "Not measured today", "95% or higher field accuracy; every planted issue caught"],
    ["Submissions quoted with the same team", "Current capacity", "Up to 30% more in production (in line with AIG's reported result; not measured in the demo)"],
  ], [3500, 2400, 3460]),
  gap(),
  p("**Engineering impact:** the agents, MCP tools and guideline packs are reusable. Adding a new line of business or carrier means adding a guideline pack and connectors, not rebuilding the solution."),

  h1("8. Data and integration requirements"),
  h2("Data (all synthetic, created by the team)"),
  bullet("About 50 small commercial auto submissions: ACORD-style application forms, prior-carrier loss runs, vehicle and driver schedules, and broker cover emails. Some will have planted issues (missing data, out-of-appetite risks, conflicting values)."),
  bullet("About 100 personal auto renewal cases: policy record, claims during the term, driver violation records and vehicle changes."),
  bullet("A synthetic underwriting guideline document for auto (appetite, eligibility, pricing factors, referral rules, authority levels)."),
  bullet("Sample adverse decision notice templates with illustrative notice periods for two or three states."),
  bullet("A labeled answer key for the planted issues, used to measure accuracy."),
  bullet("No client, production, personal or regulated data will be used. Names, addresses and identifiers are all made up."),
  h2("Integrations (mocked unless noted)"),
  table(["Integration", "Prototype approach", "Production approach"], [
    ["Submission inbox and documents", "Approved Microsoft 365 connector (Outlook/SharePoint) or local mock mailbox MCP server", "Carrier email or intake platform"],
    ["Policy admin system", "Mock MCP server over a local database", "Carrier policy system (for example, Guidewire or Duck Creek)"],
    ["Claims history", "Mock MCP server", "Carrier claims system"],
    ["Driver records (MVR)", "Mock MCP server with synthetic records", "Licensed data provider"],
    ["Guidelines", "Local guideline pack and retrieval index", "Carrier guideline library"],
    ["Rating", "Simple rating stub", "Carrier rating engine"],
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
    ["Fairness", "Protected attributes (such as race, religion or national origin) are never used. The agents flag possible proxies. Decisions use only guideline factors. We test outcomes on the synthetic set for consistency."],
    ["Adverse decisions", "Always reviewed by a person. Notice wording and periods come from templates. The prototype's templates are illustrative; in production, the carrier's compliance team owns them."],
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
