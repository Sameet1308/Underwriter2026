---
name: add-mock-mcp-server
description: Add a mock MCP server with synthetic data that stands in for a real insurer system, such as policy admin, claims, driver records or inspection. Use when asked to add a data source, a tool or mock data.
---

# Add a mock MCP server

Hackathon rules: synthetic data only, and Microsoft 365 is the only approved connector. Every other system is a local mock.

## Steps

1. **Name it after the real system.** Example: server `inspection`, tool `get_inspection`. Tools only read (`get_`, `search_`).
2. **Generate the data with a script.** Use a fixed random seed so the data is the same on every run. Invent every name, address, VIN and licence number. Never copy real records.
3. **Plant test issues on purpose.** Example: one policy with a missing field and one with two values that conflict. List them in a comment at the top of the script, so evals can use them.
4. **Write the tools** with `@tool`, and mark them read-only.
5. **Handle "not found".** For an unknown ID, return a clear not-found result. Never raise an error, and never invent a record.
6. **Register the server** with `create_sdk_mcp_server` and add it to `mcp_servers`. Give the tool only to the agents that need it.
7. **Test each tool:** one known ID and one unknown ID.
8. **Update the docs:** add a row to the data and integration table (mock, then the production system it stands for).

## Example

```python
import json
from typing import Any

from claude_agent_sdk import ToolAnnotations, create_sdk_mcp_server, tool

INSPECTIONS: dict[str, dict[str, Any]] = {}  # loaded from the generated synthetic file


@tool(
    "get_inspection",
    "Get the latest vehicle inspection for a policy",
    {"policy_id": str},
    annotations=ToolAnnotations(readOnlyHint=True),
)
async def get_inspection(args: dict[str, Any]) -> dict[str, Any]:
    record = INSPECTIONS.get(args["policy_id"])
    result = {"found": False} if record is None else {"found": True, **record}
    return {"content": [{"type": "text", "text": json.dumps(result)}]}


inspection_server = create_sdk_mcp_server(name="inspection", version="1.0.0", tools=[get_inspection])
```

Register it with `mcp_servers={"inspection": inspection_server}`. The agent then sees the tool as `mcp__inspection__get_inspection`. The middle part is the key used in `mcp_servers`.

## Done when

- [ ] Every record is synthetic and comes from a seeded script
- [ ] The server has no tool that writes, sends, binds or issues
- [ ] Unknown IDs return not-found
- [ ] Each tool has a test for a known and an unknown ID
- [ ] The data and integration table is updated
