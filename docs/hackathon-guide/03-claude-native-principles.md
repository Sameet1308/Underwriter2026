# The 10 Claude-native principles

A solution should follow all ten. Use this as a review checklist for every feature.

| # | Principle | What it asks for |
|---|---|---|
| 1 | Context over prompt engineering | Manage context from sources such as documents, systems, databases, code repositories or prior workflow state. Do not rely on one large system prompt. |
| 2 | Reasoning + action | Do not use Claude only to generate an answer. Use it to determine what needs to happen and to invoke the right tools or APIs to perform or recommend actions. |
| 3 | Tools / MCP / APIs | Connect Claude to real capabilities, such as GitHub, Jira, ServiceNow, Salesforce, databases, file systems or enterprise APIs. |
| 4 | Agentic workflow | For complex problems, use a loop such as Understand → Plan → Act → Observe → Verify → Refine, instead of one request followed by one response. Use the Claude Agent SDK. |
| 5 | Enterprise knowledge grounding | Use relevant documents, policies, code, specifications or business data, so outputs are grounded in the actual problem context. Use RAG or contextual retrieval where appropriate. |
| 6 | Verification and evaluation | Validate results with testing tools, another verification step, or human approval. |
| 7 | Human-in-the-loop by design | Clearly define what Claude can perform autonomously and what requires human review, especially financially, operationally or security-sensitive actions. |
| 8 | Safety and guardrails | Address permissions, sensitive data, authorization, hallucinations, unintended actions and failure scenarios. |
| 9 | Reusability | Keep business logic, tools, context, instructions and orchestration separate. No single giant prompt or skill. |
| 10 | Measured outcome | The demo shows KPIs and value delivered: touch points reduced, time saved, quality improved, defects reduced, cycle time reduced, cost avoided. |

How our solution applies each one is in section 5 of the blueprint (`docs/blueprint/ClaudeX_Blueprint_Submission_AI_Elites.docx`).
