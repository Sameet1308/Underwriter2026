"""PostToolUse reminder. When a dependency file changes, tell Claude to declare
the library. It cannot block (the edit already happened); it adds a reminder
to Claude's context.
"""
import json
import re
import sys

DEPENDENCY_FILE = re.compile(
    r"^(requirements[\w.\-]*\.txt|pyproject\.toml|package\.json|pipfile|environment\.ya?ml)$"
)


def main():
    event = json.load(sys.stdin)
    data = event.get("tool_input") or {}
    path = str(data.get("file_path") or "")
    name = path.replace("\\", "/").split("/")[-1].lower()
    if not DEPENDENCY_FILE.match(name):
        return
    message = (
        "Dependency file changed: %s. Hard rule: before this task is done, add "
        "every new library to docs/open-source-declaration.md (name, version, "
        "licence, why it is needed) and confirm it is an LTM-approved version."
        % name
    )
    print(json.dumps({
        "hookSpecificOutput": {
            "hookEventName": "PostToolUse",
            "additionalContext": message,
        }
    }))


if __name__ == "__main__":
    try:
        main()
    except Exception:
        sys.exit(0)  # a reminder must never get in the way
