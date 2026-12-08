"""
A SENSOR: checks a finished brief against the house rules.

Run it yourself on one brief:

    uv run --no-project tools/check_brief.py briefs/northlake.md

Or let the harness run it after every file the agent writes (see the exercise,
Part 3). In that mode the harness passes the file name in, and a failed check is
sent straight back to the agent so it can fix its own work.

HOW TO ADD A RULE
-----------------
Each rule is one small function that takes the text of a brief and returns
either None (the brief passes) or a message (the brief fails). Write the message
for the agent: say what is wrong and exactly how to fix it. Then add the
function's name to the RULES list at the bottom of this section.
"""

import json
import re
import sys
from pathlib import Path

PROJECT = Path(__file__).resolve().parent.parent
BRIEFS = PROJECT / "briefs"

MAX_WORDS = 300


# ---------------------------------------------------------------------------
# THE RULES
# ---------------------------------------------------------------------------

def rule_word_limit(text: str) -> str | None:
    words = len(text.split())
    if words > MAX_WORDS:
        return (
            f"Brief is {words} words. The limit is {MAX_WORDS}.\n"
            f"  Fix: cut {words - MAX_WORDS} words. Remove background the reader already knows, and keep the numbers."
        )
    return None


def rule_has_sources(text: str) -> str | None:
    # Look for a "## Sources" heading with at least one non-empty line under it.
    match = re.search(r"^## Sources\s*\n(.*?)(?=^## |\Z)", text, flags=re.MULTILINE | re.DOTALL)
    if match is None or not match.group(1).strip():
        return (
            "Brief has no '## Sources' section, or the section is empty.\n"
            "  Fix: add a '## Sources' heading at the end and list each file or link the numbers came from, "
            "for example 'data/raw/companies.csv'."
        )
    return None


def rule_no_placeholders(text: str) -> str | None:
    found = re.findall(r"\bTBD\b|\bTODO\b|\[citation needed\]|lorem ipsum", text, flags=re.IGNORECASE)
    if found:
        return (
            f"Brief contains placeholder text: {', '.join(sorted(set(found)))}.\n"
            "  Fix: replace each placeholder with the real content, or remove the sentence."
        )
    return None


# Part 3 of the exercise asks you to add a rule of your own here.

RULES = [rule_word_limit, rule_has_sources, rule_no_placeholders]


# ---------------------------------------------------------------------------
# RUNNING THE RULES (you do not need to edit below this line)
# ---------------------------------------------------------------------------

def check(path: Path) -> list[str]:
    """Run every rule on one file and return the failure messages."""
    text = path.read_text(encoding="utf-8")
    return [message for rule in RULES if (message := rule(text)) is not None]


def file_from_command_line_or_hook() -> Path | None:
    """Work out which file to check.

    Called by a person: the file name is typed after the script name.
    Called by the harness with --hook: the details arrive as JSON on standard input.
    """
    if "--hook" in sys.argv:
        event = json.load(sys.stdin)
        target = event.get("tool_input", {}).get("file_path")
        if not target:
            return None
        path = Path(target).resolve()
        # Only briefs are checked. Any other file the agent writes is ignored.
        if not path.is_relative_to(BRIEFS) or path.suffix != ".md" or path.name == "README.md":
            return None
        return path
    if len(sys.argv) < 2:
        print("Usage: uv run --no-project tools/check_brief.py briefs/<name>.md")
        sys.exit(1)
    return Path(sys.argv[1]).resolve()


def main() -> None:
    path = file_from_command_line_or_hook()
    if path is None or not path.exists():
        sys.exit(0)

    failures = check(path)
    if not failures:
        print(f"BRIEF CHECK PASSED: {path.name}")
        sys.exit(0)

    # Failures go to the error stream. With exit code 2, the harness shows them
    # to the agent, which is what lets it correct its own work.
    print(f"BRIEF CHECK FAILED: {path.name} ({len(failures)} problem(s))", file=sys.stderr)
    for number, message in enumerate(failures, start=1):
        print(f"\n{number}. {message}", file=sys.stderr)
    print("\nFix every problem above, then save the file again.", file=sys.stderr)
    sys.exit(2)


if __name__ == "__main__":
    main()
