// Icon-first architecture diagram, editable. One slide, 16 x 11.75 in, coordinates in inches (y down).
// Every icon tile is its own picture: right-click > Change Picture to swap in an official icon.
const pptxgen = require("pptxgenjs");
const pres = new pptxgen();
const SW = 16, SH = 11.75;
pres.defineLayout({ name: "DIAGRAM", width: SW, height: SH });
pres.layout = "DIAGRAM";
pres.title = "AI Underwriting Decision Assistant: solution architecture";
const slide = pres.addSlide();
slide.background = { color: "FFFFFF" };

const FONT = "Arial", INK = "17212B", MUTED = "5B6875", LINE = "3C4B5C";
const T = 0.62;                                   // icon tile size

function box(x, y, w, h, o = {}) {
  slide.addShape(pres.ShapeType.roundRect, {
    x, y, w, h, rectRadius: o.r ?? 0.1, fill: { color: o.fc || "FFFFFF" },
    line: { color: o.ec || "9AA7B4", width: o.lw ?? 1.0, dashType: o.dash || "solid" }, objectName: o.name,
  });
}
function text(x, y, w, h, s, o = {}) {
  const lines = String(s).split("\n");
  slide.addText(lines.map((t, i) => ({ text: t, options: { breakLine: i < lines.length - 1 } })), {
    x, y, w, h, margin: 0, isTextBox: true, fontFace: FONT, fontSize: o.size ?? 9, bold: !!o.bold,
    color: o.color || INK, align: o.align || "center", valign: o.valign || "top", italic: !!o.italic,
  });
}
function tile(cx, cy, glyph, color, label, size = T) {
  slide.addImage({ path: `tiles/${glyph}_${color}.png`, x: cx - size / 2, y: cy - size / 2, w: size, h: size,
    altText: `Icon: ${label}`, objectName: `Icon - ${label}` });
}
// node with the label under the icon
function node(cx, cy, glyph, color, label, sub, w = 1.3, size = 10) {
  const name = label.replace(/\n/g, " ");
  tile(cx, cy, glyph, color, name);
  const lh = label.includes("\n") ? 0.36 : 0.19;
  text(cx - w / 2, cy + 0.39, w, lh, label, { size, bold: true });
  if (sub) text(cx - w / 2, cy + 0.41 + lh, w, sub.includes("\n") ? 0.3 : 0.16, sub, { size: 7.8, color: MUTED });
}
// node with the label to the right of the icon
function nodeH(x, cy, glyph, color, label, sub, w = 1.5, size = T) {
  const name = label.replace(/\n/g, " ");
  tile(x + size / 2, cy, glyph, color, name, size);
  const lh = label.includes("\n") ? 0.36 : 0.19, sh = sub ? (sub.includes("\n") ? 0.3 : 0.16) : 0;
  const top = cy - (lh + sh + (sub ? 0.03 : 0)) / 2;
  text(x + size + 0.12, top, w, lh, label, { size: 10, bold: true, align: "left" });
  if (sub) text(x + size + 0.12, top + lh + 0.03, w, sh, sub, { size: 7.8, color: MUTED, align: "left" });
}
function zone(y0, y1, title, stack, tint, edge) {
  const x0 = 2.9, x1 = 12.75, cell = 1.55;
  box(x0, y0, x1 - x0, y1 - y0, { fc: "FCFDFE", ec: edge, lw: 1.25, name: `Zone - ${title}` });
  box(x0, y0, cell, y1 - y0, { fc: tint, ec: edge, lw: 1.25, name: `Zone label - ${title}` });
  const cy = (y0 + y1) / 2;
  text(x0 + 0.08, cy - 0.34, cell - 0.16, 0.22, title, { size: 10.5, bold: true });
  text(x0 + 0.08, cy - 0.06, cell - 0.16, 0.5, stack, { size: 7.8, color: MUTED });
}
function route(pts, o = {}) {
  const color = o.color || LINE, width = o.lw ?? 1.75, dash = o.dash || "solid";
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
    const fwd = x2 > x1 || y2 > y1, line = { color, width, dashType: dash };
    if (i === pts.length - 2 && o.head !== false) line[fwd ? "endArrowType" : "beginArrowType"] = "triangle";
    if (i === 0 && o.both) line[fwd ? "beginArrowType" : "endArrowType"] = "triangle";
    slide.addShape(pres.ShapeType.line, { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1),
      line, objectName: o.name || "Connector" });
  }
}
function badge(x, y, n, color = "1F4E79") {
  slide.addText(String(n), { shape: pres.ShapeType.ellipse, x: x - 0.15, y: y - 0.15, w: 0.3, h: 0.3, margin: 0,
    fill: { color }, line: { color: "FFFFFF", width: 1 }, fontFace: FONT, fontSize: 9, bold: true, color: "FFFFFF",
    align: "center", valign: "middle", objectName: `Step ${n}` });
}

// ------------------------------------------------------------------ title
text(0.4, 0.28, 10, 0.42, "AI Underwriting Decision Assistant", { size: 22, bold: true, align: "left" });
text(0.4, 0.74, 12, 0.24, "Solution architecture  ·  production target on Microsoft Azure  ·  the prototype runs the same components locally",
  { size: 10, color: MUTED, align: "left" });

// ------------------------------------------------------------------ tenant boundary
box(2.65, 2.3, 10.35, 9.2, { fc: "F5F8FB", ec: "5F7C99", lw: 1.5, r: 0.16, dash: "dash", name: "Azure tenant boundary" });
text(2.9, 11.24, 8, 0.2, "Insurer's Azure tenant  ·  private network  ·  private endpoints  ·  no public data access",
  { size: 8.5, bold: true, color: "3F5F80", align: "left" });

// ------------------------------------------------------------------ grid
const c = [5.3, 6.64, 7.98, 9.32, 10.66, 12.0];
const t9 = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => 5.0 + i * 0.9);
const UY = 1.45, Z1 = [2.5, 4.0], Z2 = [4.45, 6.15], Z3 = [6.65, 8.05], Z4 = [8.45, 9.85], Z5 = [10.1, 11.12];
const Y1 = 3.0, Y2 = 5.15, Y3 = 7.15, Y4 = 8.95, Y5 = 10.61;

// ------------------------------------------------------------------ users
nodeH(c[2] - T / 2, UY, "user_tie", "2F6FB0", "Underwriter", "reviews and approves", 1.6);
nodeH(11.2 - T / 2, UY, "user_check", "2F6FB0", "Underwriting manager", "above-authority cases", 1.6);

// ------------------------------------------------------------------ zones
zone(Z1[0], Z1[1], "Experience", "React  ·  FastAPI\nAzure Container Apps", "EBE7F7", "8B7CC4");
zone(Z2[0], Z2[1], "Agent runtime", "Claude Agent SDK\nAzure Container Apps", "FDEBD9", "D98A4E");
zone(Z3[0], Z3[1], "Tools", "MCP servers\nread-only", "DFF3EE", "4FA08D");
zone(Z4[0], Z4[1], "Data", "encrypted at rest\nprivate endpoints", "E3EEFA", "6A9BD1");
zone(Z5[0], Z5[1], "Cross services", "security and operations", "E8ECF1", "7B8794");

node(c[0], Y1, "inbox", "6A5BB0", "Work queue", "routed, by deadline");
node(c[2], Y1, "magnifier", "6A5BB0", "Review screen", "reasons and citations");
node(c[4], Y1, "circle_check", "C8891A", "Approval gate", "approve, edit, reject");
node(c[5], Y1, "chart", "6A5BB0", "KPI dashboard", "from the audit log");

node(c[0], Y2, "sitemap", "B5561C", "Orchestrator", "plans, routes");
node(c[1], Y2, "file_import", "D4762C", "Intake", "eligibility gate,\nrisk profile");
node(c[2], Y2, "scale", "D4762C", "Risk", "checks each\nguideline rule");
node(c[3], Y2, "gavel", "D4762C", "Decision", "less adverse\noption first");
node(c[4], Y2, "pen", "D4762C", "Drafting", "notice or\nbroker email");
node(c[5], Y2, "shield", "2F8F57", "Verification", "isolated check\nof every reason");

[["mail_open", "Submission\ninbox"], ["contract", "Policy\nadmin"], ["car", "Claims\nhistory"], ["id_card", "Driver\nrecords"],
 ["clipboard_check", "Vehicle\ninspection"], ["clone", "Similar\ncases"], ["book_open", "Guideline\nrules"], ["calc", "Rating"],
 ["signature", "Notice\ntemplates"]]
  .forEach(([g, l], i) => node(t9[i], Y3, g, "2A8C7A", l, null, 0.88, 9));

const d3 = [5.9, 8.65, 11.4];
node(d3[0], Y4, "folder", "2B7CD3", "Submission documents", "Azure Blob Storage", 2.5);
node(d3[1], Y4, "database", "2B7CD3", "Policies, claims, driver records", "Azure Database for PostgreSQL", 2.6);
node(d3[2], Y4, "book", "5B6B7D", "Guideline pack", "rules, authority, notice templates", 2.5);

[["user_check", "2B7CD3", "Microsoft\nEntra ID", "sign-in, roles"], ["key", "2B7CD3", "Azure\nKey Vault", "secrets"],
 ["chart", "2B7CD3", "Azure\nMonitor", "logs, cost, alerts"], ["clipboard", "B85555", "Audit log", "every step\nrecorded"],
 ["shield", "B85555", "Guardrail\nhooks", "block, validate, log"]]
  .forEach(([g, col, l, s], i) => nodeH(4.68 + i * 1.6, Y5, g, col, l, s, 0.98, 0.5));

// ------------------------------------------------------------------ external column
// production path: every model call goes through BlueVerse OneToken, then to Claude
nodeH(13.5, Y2, "route", "1F4E79", "BlueVerse OneToken", "LTM routing and governance\n(planned for production)", 1.75);
nodeH(13.5, 6.08, "cloud", "C9643B", "Claude models", "Claude in\nMicrosoft Foundry", 1.5);
nodeH(13.5, 6.98, "envelope", "2B7CD3", "Microsoft 365", "Outlook, SharePoint", 1.5);
nodeH(13.5, 7.74, "building", "54657A", "Carrier systems", "policy, claims, MVR,\nrating, inspection", 1.5);
route([[12.75, Y2], [13.5, Y2]], { color: "C9643B", lw: 2.25, both: true, name: "Connector - Claude models" });
route([[13.5 + T / 2, Y2 + T / 2], [13.5 + T / 2, 6.08 - T / 2]], { color: "C9643B", lw: 2.25, both: true, name: "Connector - OneToken to Claude" });
route([[12.75, 6.98], [13.5, 6.98]], { both: true, name: "Connector - Microsoft 365" });
route([[12.75, 7.74], [13.5, 7.74]], { both: true, name: "Connector - carrier systems" });

// prototype note
box(13.35, 8.75, 2.4, 1.85, { fc: "FFF9EC", ec: "D9A441", lw: 1.25, name: "Prototype note" });
text(13.5, 8.86, 2.1, 0.2, "Hackathon prototype", { size: 10, bold: true, align: "left" });
slide.addText([
  { text: "Runs on an LTM-approved laptop", options: { bullet: true, breakLine: true } },
  { text: "Claude API key, called directly, in place of OneToken and Foundry", options: { bullet: true, breakLine: true } },
  { text: "SQLite and local files in place of the Azure data services", options: { bullet: true, breakLine: true } },
  { text: "Tools are mocks", options: { bullet: true, breakLine: true } },
  { text: "Synthetic data only", options: { bullet: true } },
], { x: 13.45, y: 9.12, w: 2.22, h: 1.42, margin: 0, isTextBox: true, fontFace: FONT, fontSize: 8.3, color: "4A4034",
  align: "left", valign: "top", paraSpaceAfter: 3 });

// ------------------------------------------------------------------ flow
const G0 = 2.05;
route([[c[2] - 0.12, UY + T / 2], [c[2] - 0.12, G0], [c[0], G0], [c[0], Y1 - T / 2]], { name: "Connector 1" });
route([[c[2] + 0.12, UY + T / 2], [c[2] + 0.12, G0], [c[4] - 0.12, G0], [c[4] - 0.12, Y1 - T / 2]], { name: "Connector 5" });
route([[c[4] + 0.12, Y1 - T / 2], [c[4] + 0.12, G0], [11.2, G0], [11.2, UY + T / 2]], { color: "B7791F", dash: "dash", name: "Connector - refer" });
text(11.3, G0 - 0.24, 0.6, 0.18, "refer", { size: 8.5, bold: true, color: "A86A0A", align: "left" });
route([[c[2] + T / 2, Y1], [c[4] - T / 2, Y1]], { name: "Connector - review to approval" });
route([[c[0] - 0.12, Z1[1]], [c[0] - 0.12, Y2 - T / 2]], { name: "Connector 2" });
// orchestrator hub: one dispatch bus, an arrow down into each specialist; specialists do not call each other
const HB = 4.64, drops = [c[1], c[2], c[3], c[4], c[5] - 0.12];
route([[c[0] + 0.12, Y2 - T / 2], [c[0] + 0.12, HB], [drops[4], HB]], { head: false, name: "Connector - orchestrator bus" });
drops.forEach((x) => route([[x, HB], [x, Y2 - T / 2]], { name: "Connector - orchestrator calls agent" }));
route([[c[5] + 0.12, Y2 - T / 2], [c[5] + 0.12, 4.22], [c[2], 4.22], [c[2], Z1[1]]], { name: "Connector 4" });
[[(c[1] + c[2]) / 2, "routes, calls each agent", "B5561C"], [(c[3] + c[4]) / 2, "retry once, then flag", "2F7D4A"]].forEach(([mx, s, col]) => {
  slide.addShape(pres.ShapeType.rect, { x: mx - 0.62, y: HB - 0.09, w: 1.24, h: 0.18, fill: { color: "FCFDFE" }, line: { color: "FCFDFE", width: 0 } });
  text(mx - 0.62, HB - 0.09, 1.24, 0.18, s, { size: 7.5, bold: true, color: col });
});
const B1 = 6.4;
[1, 2, 3, 4].forEach((i) => route([[c[i], Z2[1]], [c[i], B1]], { head: false, name: "Connector - tool bus" }));
route([[t9[0], B1], [t9[8], B1]], { head: false, name: "Connector - tool bus" });
t9.forEach((x) => route([[x, B1], [x, Y3 - T / 2]], { name: "Connector 3" }));
const B2 = 8.25;
route([[d3[1], Z3[1]], [d3[1], B2]], { head: false, name: "Connector - data bus" });
route([[d3[0], B2], [d3[2], B2]], { head: false, name: "Connector - data bus" });
d3.forEach((x) => route([[x, B2], [x, Y4 - T / 2]], { name: "Connector - data" }));

badge(c[1], G0, 1); badge(c[3], G0, 5); badge(c[0] - 0.12, 4.24, 2); badge(c[3] + 0.67, 4.22, 4); badge((t9[0] + t9[1]) / 2, B1, 3);
badge(4.68 + 3 * 1.6 - 0.12, Y5 - 0.3, 6, "B85555");

// ------------------------------------------------------------------ flow legend (left column)
text(0.4, 2.55, 2.0, 0.22, "Flow", { size: 11, bold: true, align: "left" });
[["A case arrives: new business, mid-term or renewal", 1], ["Case goes to the orchestrator", 1], ["Agents call read-only tools", 1],
 ["Verified recommendation returns with reasons and citations", 2], ["Underwriter approves, edits or rejects", 1],
 ["Every step is written to the audit log", 1]].reduce((y, [s, extra], i) => {
  badge(0.55, y + 0.17, i + 1, i === 5 ? "B85555" : "1F4E79");
  text(0.82, y + 0.02, 1.7, 0.5, s, { size: 8.6, align: "left" });
  return y + 0.62 + (extra - 1) * 0.14;
}, 2.95);
text(0.4, 7.05, 2.0, 0.22, "Controls", { size: 11, bold: true, align: "left" });
slide.addText([
  { text: "No decision is sent without the underwriter", options: { bullet: true, breakLine: true } },
  { text: "Tools cannot bind, issue or send", options: { bullet: true, breakLine: true } },
  { text: "Every reason cites its source", options: { bullet: true, breakLine: true } },
  { text: "Verification never sees the decision agent's reasoning", options: { bullet: true, breakLine: true } },
  { text: "In production, OneToken routes and meters every model call", options: { bullet: true } },
], { x: 0.4, y: 7.38, w: 2.1, h: 2.2, margin: 0, isTextBox: true, fontFace: FONT, fontSize: 8.6, color: INK, align: "left",
  valign: "top", paraSpaceAfter: 5 });

slide.addNotes("Every icon tile on this slide is a separate picture. To use an official icon: right-click the tile, choose Change Picture > From a File, and pick the official file. It keeps its position and size. Icon names are in the Selection Pane (Home > Arrange > Selection Pane). To export: File > Export > Change File Type > PNG.");
pres.writeFile({ fileName: "AI_Underwriting_Architecture_editable.pptx" }).then(() => console.log("written"));
