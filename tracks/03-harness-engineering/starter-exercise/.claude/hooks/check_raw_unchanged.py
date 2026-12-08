"""
A SECOND LAYER: checks that the source data is still intact after a shell command.

WHY THIS EXISTS
---------------
protect_raw_data.py reads a shell command BEFORE it runs and blocks it if it
looks like it writes to data/raw/. That is a guess about what the command will
do, based on its text. A command can be worded so the guess is wrong, for
example by changing folder first:

    cd data && echo test >> raw/companies.csv

This hook does not read the command at all. It runs AFTER the command and asks
one question: is data/raw/ still exactly what git has on record? It checks the
result, not the request, so the wording of the command cannot fool it.

WHAT IT CAN AND CANNOT DO
-------------------------
It runs after the fact, so it cannot stop the change. It reports the change to
the agent straight away, with the command that undoes it. Prevention where you
can, detection everywhere: that pairing is how real systems are protected.

It relies on git, which keeps the record of what the data should be. That is
why this exercise must be run from a cloned copy of the repo.
"""

import subprocess
import sys
from pathlib import Path

# The exercise folder: two levels up from .claude/hooks/
PROJECT = Path(__file__).resolve().parents[2]
PROTECTED = "data/raw"

# Ask git what differs from its record inside the protected folder.
# "--porcelain" means "give me a plain list, one changed file per line".
try:
    result = subprocess.run(
        ["git", "status", "--porcelain", "--", PROTECTED],
        cwd=PROJECT,
        capture_output=True,
        text=True,
        timeout=20,
    )
    git_worked = result.returncode == 0
except Exception:
    git_worked = False

if not git_worked:
    # Fail closed: if we cannot check, say so loudly instead of assuming all is well.
    print(
        "HARNESS_GUARD_ERROR: could not check data/raw/ against git.\n"
        "  Fix: tell the user this check needs git and a cloned copy of the repo. "
        "Do not continue with work that depends on the source data until they confirm it is intact.",
        file=sys.stderr,
    )
    sys.exit(2)

changed = [line for line in result.stdout.splitlines() if line.strip()]
if not changed:
    sys.exit(0)  # Nothing differs. The data is intact.

# Something in data/raw/ was changed, added, or deleted. Tell the agent what,
# and exactly how to put it back.
print(
    "HARNESS_RULE_VIOLATION: files in data/raw/ no longer match the record in git.\n"
    "  Rule (from AGENTS.md): source data is read-only.\n"
    "  Changed:\n" + "\n".join(f"    {line}" for line in changed) + "\n"
    "  Fix: restore the folder now by running these two commands, then confirm with 'git status':\n"
    f'    git -C "{PROJECT.as_posix()}" checkout -- data/raw\n'
    f'    git -C "{PROJECT.as_posix()}" clean -f -- data/raw\n'
    "  Then tell the user which command changed the data. Put any new or corrected data in data/derived/ or briefs/.",
    file=sys.stderr,
)
sys.exit(2)
