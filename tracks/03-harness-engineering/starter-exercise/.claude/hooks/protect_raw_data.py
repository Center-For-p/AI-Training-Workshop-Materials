"""
A GUARD: stops the agent from changing the source data.

HOW A HOOK WORKS
----------------
A hook is a small program the harness runs at a fixed moment, whatever the model
decides. This one is wired to "PreToolUse", which means: just before the agent
uses a tool. The harness hands this script a description of what the agent is
about to do. The script answers with an exit code:

    exit 0   "Fine, go ahead."
    exit 2   "Blocked." Whatever we print to the error stream is shown to the
             agent as the reason, so it can change course.

The model never gets a vote. That is the difference between a rule written in
AGENTS.md (a request) and a hook (an enforcement).

TWO DESIGN CHOICES WORTH NOTICING
---------------------------------
1. It watches more than one door. An agent can change a file with the Edit or
   Write tools, and also by running a shell command. A guard that watches only
   the first two is easy to walk around, so this one checks shell commands too.

2. It fails closed. If the guard cannot understand what it was sent, it blocks
   the action. A guard that waves things through when it is confused is not a
   guard.

WHAT IT DOES NOT DO
-------------------
The shell check looks for commands that mention data/raw and appear to write.
That is a pattern match, and a determined or inventive command could get past
it. Treat a hook as one layer. For data you cannot afford to lose, also keep it
under version control (as it is here) or make the folder read-only on disk.
"""

import json
import re
import sys
from pathlib import Path

# The exercise folder: two levels up from .claude/hooks/
PROJECT = Path(__file__).resolve().parents[2]

# The folder the agent must never change.
PROTECTED = PROJECT / "data" / "raw"

# Shell commands and symbols that change files. If one of these appears in a
# command that also mentions data/raw, the command is blocked.
WRITING_COMMANDS = r"(>|\brm\b|\bmv\b|\bcp\b|\btee\b|\bsed\b|\btruncate\b|\btouch\b|\bdd\b|\bdel\b|\bmove\b|\bcopy\b|Set-Content|Add-Content|Out-File|Remove-Item|Move-Item|Copy-Item|\bopen\(|write_text|to_csv)"


def block(what: str) -> None:
    """Print a message for the agent and stop the action."""
    # Write the message FOR THE AGENT: the rule, what it did, and what to do instead.
    print(
        "HARNESS_RULE_VIOLATION: attempted to change a file in data/raw/.\n"
        "  Rule (from AGENTS.md): source data is read-only.\n"
        f"  Blocked: {what}\n"
        "  Fix: read the file, then write any derived or corrected data to a new file in briefs/ or data/derived/.\n"
        "  Why: every brief cites this data. If it changes, past briefs can no longer be checked.",
        file=sys.stderr,
    )
    sys.exit(2)


# The harness sends the details as JSON text on standard input. Read it.
try:
    event = json.load(sys.stdin)
    tool_input = event.get("tool_input") or {}
    if not isinstance(tool_input, dict):
        raise ValueError("tool_input is not in the expected form")
except Exception:
    print(
        "HARNESS_GUARD_ERROR: the data/raw guard could not read this action, so it was blocked.\n"
        "  Fix: tell the user the guard hook failed. Do not retry with a different tool.",
        file=sys.stderr,
    )
    sys.exit(2)

# Door 1: tools that name the file they are about to change. Different tools
# use different names for that field, so check each one.
for field in ("file_path", "notebook_path", "path"):
    target = tool_input.get(field)
    if isinstance(target, str) and target:
        if Path(target).resolve().is_relative_to(PROTECTED):
            block(target)

# Door 2: shell commands. Block a command that mentions the protected folder
# and looks like it writes. Reading (for example `cat data/raw/companies.csv`)
# is still allowed.
command = tool_input.get("command")
if isinstance(command, str):
    mentions_protected = re.search(r"data[\\/]+raw", command, flags=re.IGNORECASE)
    if mentions_protected and re.search(WRITING_COMMANDS, command, flags=re.IGNORECASE):
        block(command)

sys.exit(0)
