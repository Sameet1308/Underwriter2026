"""PreToolUse guard. Blocks three things, every time:

1. Any read, edit or shell command that touches a secrets file (.env, keys).
2. Any write or shell command that contains something that looks like a key.
3. Destructive shell commands: a recursive forced delete of the repo, home or
   root folder, a forced git push, git reset --hard and git clean -f.

Exit 0 = allow. Exit 2 = block, and the message on stderr is shown to Claude.
If this script itself fails, it blocks. A broken guard must not fail open.
"""
import json
import re
import sys

SAFE_ENV_FILES = {".env.example", ".env.sample", ".env.template"}
SECRET_FILE_NAMES = {"id_rsa", "id_ed25519", "credentials.json"}
SECRET_FILE_ENDINGS = (".pem", ".key", ".pfx", ".p12")
SECRET_FILE_STEMS = ("secrets.", "secret.")

# ".env" or ".env.local" in a shell command, but not ".env.example" or ".venv".
ENV_IN_COMMAND = re.compile(
    r"(?<![\w.\-])\.env(?!\.(?:example|sample|template)\b)(?![\w\-])"
)

SECRET_PATTERNS = [
    ("an Anthropic API key", re.compile(r"sk-ant-[A-Za-z0-9_\-]{20,}")),
    ("an AWS access key", re.compile(r"\bAKIA[0-9A-Z]{16}\b")),
    ("a private key", re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----")),
    ("a GitHub token", re.compile(r"\bgh[pousr]_[A-Za-z0-9]{36,}")),
    (
        "a hard-coded key or password",
        re.compile(
            r"(?i)\b(?:api[_\-]?key|secret|token|password|passwd)\w*"
            r"\s*[:=]\s*[\"'][A-Za-z0-9+/_\-]{24,}[\"']"
        ),
    ),
]


DANGEROUS_TARGETS = {"/", "/*", "~", "~/", "~/*", "$HOME", ".", "./", "./*", "..", "*", ".git", "./.git"}
RM_COMMAND = re.compile(r"(?:^|[;&|(]\s*|\bsudo\s+)(rm|Remove-Item|rd|rmdir)\b([^;&|]*)", re.IGNORECASE)
GIT_DESTRUCTIVE = [
    ("a forced git push", re.compile(r"\bgit\s+push\b[^;&|]*\s(?:--force(?!-with-lease)|-f)(?=\s|$)")),
    ("git reset --hard", re.compile(r"\bgit\s+reset\b[^;&|]*\s--hard\b")),
    ("git clean -f", re.compile(r"\bgit\s+clean\b[^;&|]*\s-[a-zA-Z]*f")),
]


def find_destructive(command):
    """Recursive forced delete of the repo, home or root, and history-destroying git."""
    for match in RM_COMMAND.finditer(command):
        tokens = match.group(2).split()
        flags = [t.lower() for t in tokens if t.startswith(("-", "/")) and len(t) > 1 and not t.startswith("/*")]
        targets = [t.strip("\"'") for t in tokens if t not in flags and t.lower() not in flags]
        joined = " ".join(flags)
        recursive = any(f in ("-recurse", "--recursive", "/s") or (f.startswith("-") and not f.startswith("--") and "r" in f and len(f) <= 4) for f in flags)
        forced = any(f in ("-force", "--force", "/q") or (f.startswith("-") and not f.startswith("--") and "f" in f and len(f) <= 4) for f in flags)
        if recursive and forced and any(t in DANGEROUS_TARGETS for t in targets):
            return "a recursive forced delete of the repo, home or root folder"
    for label, pattern in GIT_DESTRUCTIVE:
        if pattern.search(command):
            return label
    return None


def is_secret_file(path):
    name = path.replace("\\", "/").rstrip("/").split("/")[-1].lower()
    if name in SAFE_ENV_FILES:
        return False
    if name == ".env" or name.startswith(".env."):
        return True
    if name in SECRET_FILE_NAMES or name.endswith(SECRET_FILE_ENDINGS):
        return True
    return name.startswith(SECRET_FILE_STEMS)


def find_secret(text):
    for label, pattern in SECRET_PATTERNS:
        if pattern.search(text):
            return label
    return None


def block(message):
    print("Blocked by .claude/hooks/guard.py: " + message, file=sys.stderr)
    sys.exit(2)


def main():
    event = json.load(sys.stdin)
    tool = event.get("tool_name", "")
    data = event.get("tool_input") or {}

    if tool in ("Bash", "PowerShell"):
        command = str(data.get("command", ""))
        if ENV_IN_COMMAND.search(command):
            block(
                "this command touches the .env file. Keys stay in the local "
                ".env, which Claude never reads or edits. Ask the user to do "
                "this step by hand."
            )
        found = find_secret(command)
        if found:
            block(
                "this command contains %s. Never put a key in a command. "
                "Read it from an environment variable." % found
            )
        found = find_destructive(command)
        if found:
            block(
                "this command is %s. It can destroy work that cannot be "
                "recovered. Ask the user to run it by hand if it is really "
                "needed." % found
            )
        return

    path = str(data.get("file_path") or data.get("notebook_path") or "")
    if path and is_secret_file(path):
        block(
            "%s is a secrets file. Claude never reads or edits it. Ask the "
            "user to edit it by hand, and use .env.example for the variable "
            "names." % path
        )

    parts = [data.get("content"), data.get("new_string"), data.get("new_source")]
    for edit in data.get("edits") or []:
        if isinstance(edit, dict):
            parts.append(edit.get("new_string"))
    text = "\n".join(str(part) for part in parts if part)
    found = find_secret(text)
    if found:
        block(
            "this change contains %s. Never write a key into a file. Read it "
            "from an environment variable, and list only the variable name in "
            ".env.example." % found
        )


if __name__ == "__main__":
    try:
        main()
    except SystemExit:
        raise
    except Exception as error:  # fail closed
        print("Blocked: guard.py failed (%r). Fix the hook first." % error, file=sys.stderr)
        sys.exit(2)
