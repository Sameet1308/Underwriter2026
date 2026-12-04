"""Self-test for the hooks. Run from the repo root:

    python .claude/hooks/test_hooks.py

Every line must say PASS. Run it after any change to the hook scripts.
"""
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
FAKE_KEY = "sk-ant-" + "a1B2" * 8          # built at run time, so this file holds no key
FAKE_AWS = "AKIA" + "ABCDEFGH12345678"
FAKE_PEM = "-----BEGIN RSA " + "PRIVATE KEY-----"
FAKE_PASSWORD = 'password = "' + "Zx9" * 10 + '"'


def run(script, tool, tool_input):
    event = {"hook_event_name": "PreToolUse", "tool_name": tool, "tool_input": tool_input}
    result = subprocess.run(
        [sys.executable, os.path.join(HERE, script)],
        input=json.dumps(event), capture_output=True, text=True,
    )
    return result.returncode, result.stdout


BLOCK, ALLOW = 2, 0
GUARD_CASES = [
    ("read .env", "Read", {"file_path": "D:\\repo\\.env"}, BLOCK),
    ("read .env.local", "Read", {"file_path": "/repo/.env.local"}, BLOCK),
    ("edit .env", "Edit", {"file_path": "/repo/.env", "old_string": "a", "new_string": "b"}, BLOCK),
    ("write a .pem file", "Write", {"file_path": "/repo/certs/server.pem", "content": "x"}, BLOCK),
    ("write secrets.json", "Write", {"file_path": "/repo/secrets.json", "content": "{}"}, BLOCK),
    ("read .env.example", "Read", {"file_path": "/repo/.env.example"}, ALLOW),
    ("write .env.example", "Write", {"file_path": "/repo/.env.example", "content": "ANTHROPIC_API_KEY=\n"}, ALLOW),
    ("write normal code", "Write", {"file_path": "/repo/app/main.py", "content": "import os\nkey = os.environ['ANTHROPIC_API_KEY']\n"}, ALLOW),
    ("write code with an Anthropic key", "Write", {"file_path": "/repo/app/main.py", "content": "KEY = '%s'" % FAKE_KEY}, BLOCK),
    ("edit in an AWS key", "Edit", {"file_path": "/repo/app/aws.py", "old_string": "x", "new_string": FAKE_AWS}, BLOCK),
    ("multi-edit in a private key", "MultiEdit", {"file_path": "/repo/a.py", "edits": [{"old_string": "x", "new_string": FAKE_PEM}]}, BLOCK),
    ("write a hard-coded password", "Write", {"file_path": "/repo/app/db.py", "content": FAKE_PASSWORD}, BLOCK),
    ("notebook cell with a key", "NotebookEdit", {"notebook_path": "/repo/n.ipynb", "new_source": FAKE_KEY}, BLOCK),
    ("bash: cat .env", "Bash", {"command": "cat .env"}, BLOCK),
    ("bash: git add -f .env", "Bash", {"command": "git add -f .env && git commit -m x"}, BLOCK),
    ("bash: copy example to .env", "Bash", {"command": "cp .env.example .env"}, BLOCK),
    ("bash: key in the command", "Bash", {"command": "export ANTHROPIC_API_KEY=%s" % FAKE_KEY}, BLOCK),
    ("powershell: read .env", "PowerShell", {"command": "Get-Content .env"}, BLOCK),
    ("bash: rm -rf .", "Bash", {"command": "rm -rf ."}, BLOCK),
    ("bash: rm -fr ~", "Bash", {"command": "cd /tmp && rm -fr ~"}, BLOCK),
    ("bash: rm -r -f .git", "Bash", {"command": "rm -r -f .git"}, BLOCK),
    ("bash: git push --force", "Bash", {"command": "git push --force origin main"}, BLOCK),
    ("bash: git push -f", "Bash", {"command": "git push -f"}, BLOCK),
    ("bash: git reset --hard", "Bash", {"command": "git reset --hard HEAD~1"}, BLOCK),
    ("bash: git clean -fd", "Bash", {"command": "git clean -fd"}, BLOCK),
    ("powershell: Remove-Item . -Recurse -Force", "PowerShell", {"command": "Remove-Item . -Recurse -Force"}, BLOCK),
    ("bash: rm -rf node_modules", "Bash", {"command": "rm -rf node_modules"}, ALLOW),
    ("bash: rm one file", "Bash", {"command": "rm -f build/output.log"}, ALLOW),
    ("bash: normal git push", "Bash", {"command": "git push origin main"}, ALLOW),
    ("bash: push with lease", "Bash", {"command": "git push --force-with-lease"}, ALLOW),
    ("bash: git status and commit", "Bash", {"command": "git status && git commit -m 'fix: form field'"}, ALLOW),
    ("bash: cat .env.example", "Bash", {"command": "cat .env.example"}, ALLOW),
    ("bash: create a venv", "Bash", {"command": "python -m venv .venv && source .venv/bin/activate"}, ALLOW),
    ("bash: run tests", "Bash", {"command": "pytest -q"}, ALLOW),
    ("bash: use os.environ", "Bash", {"command": "python -c \"import os; print(len(os.environ))\""}, ALLOW),
]


def main():
    failed = 0
    for name, tool, tool_input, expected in GUARD_CASES:
        code, _ = run("guard.py", tool, tool_input)
        ok = code == expected
        failed += not ok
        print("%s  guard: %s (exit %d, expected %d)" % ("PASS" if ok else "FAIL", name, code, expected))

    code, out = run("deps_reminder.py", "Edit", {"file_path": "D:\\repo\\requirements.txt"})
    ok = code == 0 and "open-source-declaration.md" in out
    failed += not ok
    print("%s  reminder: fires on requirements.txt" % ("PASS" if ok else "FAIL"))

    code, out = run("deps_reminder.py", "Edit", {"file_path": "/repo/app/main.py"})
    ok = code == 0 and out.strip() == ""
    failed += not ok
    print("%s  reminder: silent on normal files" % ("PASS" if ok else "FAIL"))

    # A broken input must block, not pass.
    result = subprocess.run([sys.executable, os.path.join(HERE, "guard.py")],
                            input="not json", capture_output=True, text=True)
    ok = result.returncode == 2
    failed += not ok
    print("%s  guard: fails closed on bad input" % ("PASS" if ok else "FAIL"))

    print("\n%s" % ("ALL PASS" if not failed else "%d FAILED" % failed))
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
