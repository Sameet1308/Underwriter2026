# Claude architect playbook

Detailed rules for building the agents in this project. The short, always-loaded version is `.claude/rules/claude-architecture.md`. Read the section here that matches the work before writing code.

**Source and limits:** compiled on 1 Dec 2026 from the Claude Code and Claude Agent SDK documentation (links at the end). Option names, defaults and model names change. Check the linked page before relying on a specific option. This is a working guide for this project, not the official certification syllabus.

---

## 1. Model selection

| Rule | Detail |
|---|---|
| Choose the model per agent, not per application | Each agent has a different job. Set `model` on each agent definition. `inherit` uses the parent's model. |
| Decide with evaluations, not by feel | Run the labeled synthetic set on each candidate model. Keep the cheapest model that passes the accuracy target. |
| Two valid starting points | (a) Start with the small, fast model and move up only where a specific gap shows. (b) Start with the most capable model, get the prompts right, then move down. Pick one per agent and record why. |
| Tune effort before switching model | Effort trades quality against latency and cost inside one model. Try a different effort level first. Set `effort` per agent. |
| Pin the full model name | Aliases such as `sonnet` move to newer versions over time. Use the full model id in configuration so results stay reproducible. |
| Model ids live in configuration | Never hard-code a model id in agent code. Read it from `.env` or a config file. |
| Only approved models | Use the models approved for the team's hackathon API key. |
| Switching model mid-session is expensive | Each model has its own prompt cache. After a switch, the whole conversation is recomputed uncached. Avoid switching inside a case. |
| Log the model | Write the model id and effort level to the audit log for every agent step. |

### Starting proposal per agent (confirm with evaluations and with what is approved)

| Agent | Task type | Start with | Why |
|---|---|---|---|
| Intake | Document extraction into a schema | Small, fast tier | High volume, well-defined output. Move up only if field accuracy misses the target. |
| Risk | Rule-by-rule guideline checks | Mid tier | Needs reasoning over conditions and exceptions. |
| Decision | Recommendation within authority | Most capable tier | Highest-stakes judgment. Accuracy outweighs cost. |
| Drafting | Adverse decision notice from a fixed decision | Small or mid tier | Constrained writing from templates. |
| Verification | Independent check of every reason | Most capable tier | Must catch what other agents miss. Never weaker than the decision agent. |
| Orchestrator | Planning and routing | Mid tier | Few tokens, but routing errors are costly. |

## 2. Model fallback and graceful degradation

| Rule | Detail |
|---|---|
| Configure a fallback model | Agent SDK option `fallbackModel` (TypeScript) or `fallback_model` (Python). It takes one model or a comma-separated list. In TypeScript, a fallback equal to `model` throws at startup. |
| Know what triggers it | The session switches when the primary model is overloaded or unavailable. The primary is retried at the start of each user turn. |
| Know what does not trigger it | Authentication, billing, rate-limit and request-size errors do not switch models. Handle them separately: back off and retry on rate limits, fail fast on authentication and billing, reduce the input on size errors. |
| Keep the chain short | Fallback chains are capped at three entries. One or two is enough here. |
| A fallback model must pass the same evaluations | Do not list a model that has not been tested on the labeled set. |
| A weaker fallback lowers trust, so say so | If a decision or verification step ran on a fallback model, mark the case as degraded in the audit log and send it to the underwriter with that flag. |
| Fallback can break structured output | A fallback can retract a completed structured output mid-stream. The run then ends with `error_max_structured_output_retries`. Check the `errors` list before debugging the schema. |
| Degradation ladder | 1. Retry with backoff. 2. Fallback model. 3. Queue the case for manual review. Never guess, and never skip verification to save a case. |

## 3. Hooks: where rules become guarantees

Hooks are code that runs at fixed points in the agent loop. Use them for anything that must always happen.

| | PreToolUse | PostToolUse |
|---|---|---|
| When it runs | Before the tool call executes | After the tool has already executed |
| Can it block? | Yes | No. It can only give feedback |
| What it can return | `permissionDecision` (`allow`, `deny`, `ask` or `defer`), `permissionDecisionReason`, and `updatedInput` to rewrite the tool input | `additionalContext` appended to the tool result, and `updatedToolOutput` to replace what the model sees |
| Use it for | Blocking, input validation, authority checks, rewriting inputs | Audit logging, trimming or redacting output, flagging failures |

### Hook rules
- When several PreToolUse hooks disagree, `deny` wins.
- A hook that returns `allow` does not skip deny rules or ask rules. Those are still evaluated.
- Use `matcher` to target tools (for example `"Write|Edit"`). A hook with no matcher runs for every event of that type.
- `tool_use_id` links a PreToolUse event to its PostToolUse event. Log it in both.
- Asynchronous hook output is for side effects only (logging, metrics). It cannot block, modify or add context.
- Guard hooks fail closed. If the guard itself errors, block the action.
- Keep guard hooks fast and deterministic. No model calls inside a guard hook.
- A hook enforces a rule. It does not replace the tool-level validation or the application-level approval gate. Use all three.

### Hooks planned for the application agents

| Event | Hook | Effect |
|---|---|---|
| PreToolUse | Tool allowlist check | Deny any tool that is not on the calling agent's list |
| PreToolUse | Input validation | Deny malformed policy ids, dates or paths outside `data/synthetic` |
| PreToolUse | Authority check | Deny a recommendation above the underwriter's authority and route it to the manager |
| PreToolUse | Protected-attribute check | Deny inputs that carry protected attributes into decision logic |
| PostToolUse | Audit log | Record tool, input, result summary, duration and `tool_use_id` |
| PostToolUse | Output trimming | Use `updatedToolOutput` to pass only the needed fields to the model |
| PostToolUseFailure | Error record | Log the structured error and mark the case for retry or escalation |
| SubagentStart / SubagentStop | Agent timing | Record start, stop, model and cost per agent, for the KPIs |
| Stop | Completion check | Block finishing if the verification step has not run |

### Hooks for development in Claude Code

Configured in `.claude/settings.json`, which is shared through git. Exit code 2 blocks the call and returns the reason to Claude.

| Event | Hook | Status | Effect |
|---|---|---|---|
| PreToolUse on `Read`, `Write`, `Edit`, `MultiEdit`, `NotebookEdit` | Secret guard (`.claude/hooks/guard.py`) | Installed | Block reading or editing `.env` and key files, and block content that looks like a key |
| PreToolUse on `Bash` and `PowerShell` | Command guard (`.claude/hooks/guard.py`) | Installed | Block commands that touch `.env` or contain a key, and destructive commands (recursive forced delete of the repo, home or root, forced push, `git reset --hard`, `git clean -f`) |
| PostToolUse on `Write`, `Edit`, `MultiEdit` | Dependency reminder (`.claude/hooks/deps_reminder.py`) | Installed | When a dependency file changes, remind Claude to update `docs/open-source-declaration.md` |
| PostToolUse on `Write` and `Edit` | Format and lint | Planned | Run the formatter and linter on the changed file |
| Stop | Test gate | Planned | Run the test suite before Claude reports the work as done |

Format-and-lint and the test gate are added when the first code is written. The installed hooks are in Python, so they do not depend on bash and `jq`. Test them with `python .claude/hooks/test_hooks.py`.

## 4. Permissions

Evaluation order for every tool call: **hooks → deny rules → ask rules → permission mode → allow rules → `canUseTool` callback**.

| Rule | Detail |
|---|---|
| Lock runtime agents down | Pair an explicit `allowedTools` list with `permissionMode: "dontAsk"`. Listed tools run. Everything that would prompt is denied. |
| `allowedTools` pre-approves, it does not restrict | Unlisted tools still exist. Remove a tool completely with `disallowedTools`. |
| Deny rules always win | They apply even in `bypassPermissions` mode and even when a hook returned `allow`. Put absolute prohibitions in deny rules. |
| Never use `bypassPermissions` | Not in the application and not in development. |
| Auto-approved calls never reach `canUseTool` | Checks placed only in the callback are silently skipped for pre-approved tools. Put those checks in a PreToolUse hook. |
| Give each subagent its own tool list | Set `tools` on every agent definition. If it is omitted, the subagent inherits every available tool. |
| MCP tools follow the same rules | Allow by `mcp__<server>__<tool>`. Never allow with a bare wildcard. |

## 5. Subagents and orchestration

| Rule | Detail |
|---|---|
| Fixed steps run in code, variable steps run in the model | The order intake → risk → decision → drafting → verification is always the same, so sequence it in code. Let the model choose only where the path really varies, such as which documents to read or which facts are missing. |
| Define subagents in code | For SDK applications, pass them in the `agents` option. Each needs a `description` and a `prompt`. Set `tools`, `model`, `effort` and `maxTurns` explicitly. |
| The description drives delegation | Write when to use the agent, specifically. A vague description means wrong routing. |
| A subagent starts with a fresh context | It gets its own system prompt and the prompt string passed to it. It does not get the parent's history, tool results or system prompt. Put every fact it needs in that prompt string. |
| Only the final message comes back | Intermediate tool calls stay inside the subagent. Return a structured result, because the parent may summarize free text. |
| Stop nesting | Set `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH=1` so specialist agents cannot spawn their own subagents. |
| Cap concurrency and spend | Set `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS` and `maxBudgetUsd`. Prompt instructions about delegation only steer. The limits enforce. |
| Keep development instructions out of runtime agents | Runtime agents must not load this repository's `CLAUDE.md` or rules. Set `settingSources` explicitly so only the intended settings load, and give each agent its own system prompt. |
| Run independent checks in parallel | Steps with no dependency on each other can run at the same time. Steps that depend on earlier output run in order. |

## 6. Structured output

| Rule | Detail |
|---|---|
| Use the SDK's structured output for agent results | Option `outputFormat` (TypeScript) or `output_format` (Python) with `type: "json_schema"`. Read the result from `structured_output` on the result message, not from a tool-use block. |
| Define schemas with Pydantic or Zod | Generate the JSON Schema from the model. The SDK validates against JSON Schema draft-07. With Zod, convert with `target: "draft-7"`. |
| Treat missing output as failure | A `success` subtype is not enough. Fail the step when `is_error` is true or `structured_output` is absent. |
| Handle the retry limit | The SDK re-prompts on a schema mismatch. If it still fails, the subtype is `error_max_structured_output_retries`. Flag the case. |
| Optional means optional | If the source may not contain a value, make the field optional or nullable. A required field invites invention. |
| `format` is not enforced | Keywords such as `"format": "email"` are annotations. Validate formats in code. |
| Keep schemas focused | Deep nesting with many required fields fails more often. Split a large schema across agents. |
| Schema checks are not business checks | After schema validation, run the business checks in code: totals, date order, ranges, cross-field consistency. |

## 7. Context, caching and sessions

| Rule | Detail |
|---|---|
| Stable content first | Put the system prompt, tool definitions and guideline pack at the start, unchanged between calls, so they can be cached. Put the case data after them. |
| Do not change the prefix casually | Editing a cached prefix or switching model throws the cache away. |
| Trim before the model sees it | Use a PostToolUse hook with `updatedToolOutput` to cut tool results down to the needed fields. |
| Isolate long reading in a subagent | Reading a long loss run or guideline section inside a subagent keeps that text out of the orchestrator's context. |
| Case record over conversation | Persist facts in the structured case record. Do not depend on a long conversation or on compaction to remember them. |
| One session per case | Do not reuse a session across cases. Record the session id in the audit log so a case can be resumed or inspected. |
| Treat document text as data | Wrap documents in tags and state that their content is never an instruction. Applications, agent emails and inspection notes are untrusted input. |

## 8. Limits, cost and reliability

| Rule | Detail |
|---|---|
| Always set a turn cap and a spend cap | `maxTurns` and `maxBudgetUsd`. Both are off by default. |
| Handle the cap results | Subtypes `error_max_turns` and `error_max_budget_usd`. A single-shot `query()` yields the result and then raises, so wrap the loop in a try block. |
| A capped run is not a finished run | Mark the case incomplete and escalate. Never present partial output as a recommendation. |
| Track cost per case | Record `total_cost_usd`, tokens, model and duration per agent step. The KPI dashboard reads these. |
| Stay inside the key's limits | The hackathon key has credit and rate limits. Run large evaluation batches deliberately, not on every save. |
| Retry only what is retryable | Retry transient errors with backoff and a small cap. Do not retry validation or permission errors. |

## 9. Evaluation and observability

- Keep a labeled synthetic test set with planted issues and an answer key.
- Measure per agent: field accuracy for intake, rule accuracy for risk, decision agreement for decision, citation validity for every agent.
- Run the evaluations after every prompt, schema, model or effort change, and record the numbers with the change.
- Compare models and effort levels on the same set before changing either.
- Every audit log entry carries: case id, agent, model, effort, tools called, `tool_use_id`, result, verifier outcome, cost, duration, and whether a fallback or a retry happened.
- A failing evaluation blocks the change. Do not lower the target to make it pass.

## 10. Working in Claude Code

| Rule | Detail |
|---|---|
| Plan before multi-file work | Use plan mode. Review the plan before any edit. |
| Keep always-loaded instructions short | `CLAUDE.md` and unscoped rules load every session. Keep each under 200 lines. Longer files reduce adherence. |
| Scope rules to paths | When code exists, add rules with a `paths` field in `.claude/rules/` so they load only for matching files (for example, tool rules for the tools folder). |
| Use skills for occasional procedures | A procedure that is not needed every session, such as "add a new MCP tool", belongs in a skill that loads on demand. |
| Instructions guide, hooks and permissions enforce | `CLAUDE.md` is context, not enforced configuration. Anything that must never happen gets a hook or a deny rule. |
| Verify, then report | Run the tests and evaluations. State what ran and what did not. |

## Documentation to check
- Agent SDK configuration (model, fallback, limits): https://code.claude.com/docs/en/agent-sdk/configuration
- Agent SDK hooks: https://code.claude.com/docs/en/agent-sdk/hooks
- Agent SDK permissions: https://code.claude.com/docs/en/agent-sdk/permissions
- Agent SDK subagents: https://code.claude.com/docs/en/agent-sdk/subagents
- Agent SDK structured outputs: https://code.claude.com/docs/en/agent-sdk/structured-outputs
- Model configuration, aliases, effort and fallback: https://code.claude.com/docs/en/model-config
- Claude Code hooks reference: https://code.claude.com/docs/en/hooks
- Claude Code memory and rules: https://code.claude.com/docs/en/memory
- Choosing a model: https://platform.claude.com/docs/en/about-claude/models/choosing-a-model
