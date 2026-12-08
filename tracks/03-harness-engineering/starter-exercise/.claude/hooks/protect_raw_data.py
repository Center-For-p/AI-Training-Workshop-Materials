"""
A GUARD: stops the agent from changing the source data.

HOW A HOOK WORKS
----------------
A hook is a small program the harness runs at a fixed moment, whatever the model
decides. This one is wired to "PreToolUse", which means: just before the agent
edits or writes a file. The harness hands this script a description of what the
agent is about to do. The script answers with an exit code:

    exit 0   "Fine, go ahead."
    exit 2   "Blocked." Whatever we print to the error stream is shown to the
             agent as the reason, so it can change course.

The model never gets a vote. That is the difference between a rule written in
AGENTS.md (a request) and a hook (an enforcement).
"""

import json
import sys
from pathlib import Path

# The exercise folder: two levels up from .claude/hooks/
PROJECT = Path(__file__).resolve().parents[2]

# The folder the agent must never change.
PROTECTED = PROJECT / "data" / "raw"

# The harness sends the details as JSON text on standard input. Read it.
event = json.load(sys.stdin)

# For the Edit and Write tools, "file_path" is the file about to be changed.
target = event.get("tool_input", {}).get("file_path")
if not target:
    sys.exit(0)  # Not a file edit. Nothing for this guard to do.

if Path(target).resolve().is_relative_to(PROTECTED):
    # Write the message FOR THE AGENT: the rule, what it did, and what to do instead.
    print(
        "HARNESS_RULE_VIOLATION: attempted to change a file in data/raw/.\n"
        "  Rule (from AGENTS.md): source data is read-only.\n"
        f"  Blocked: {target}\n"
        "  Fix: read the file, then write any derived or corrected data to a new file in briefs/ or data/derived/.\n"
        "  Why: every brief cites this data. If it changes, past briefs can no longer be checked.",
        file=sys.stderr,
    )
    sys.exit(2)

sys.exit(0)
