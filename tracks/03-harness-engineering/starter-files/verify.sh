#!/bin/bash
# verify.sh: one command that runs every check on your project.
#
# Run it before any human review:   ./verify.sh
# On Windows, run it from Git Bash, which is installed with Git for Windows.
#
# HOW TO USE THIS FILE
# Each check is one line that starts with "run_check". Checks you have not set
# up yet are commented out with a leading "#". Remove the "#" from the lines
# that match your project and edit the command.
#
# This script refuses to report success when no real check has run. An earlier
# version printed "Tests passed" with every check commented out, which is the
# kind of false comfort a harness exists to prevent.

CHECKS_RUN=0
FAILURES=0

# run_check "name" command...
# Runs the command. Counts it, and records a failure if it exits non-zero.
run_check() {
  local name="$1"
  shift
  CHECKS_RUN=$((CHECKS_RUN + 1))
  echo "--- $name"
  if "$@"; then
    echo "    PASS: $name"
  else
    echo "    FAIL: $name"
    FAILURES=$((FAILURES + 1))
  fi
}

echo "=== Verification: $(date) ==="

# --- 1. TESTS: uncomment the line for your stack ---
# run_check "tests" python -m pytest tests/ -q
# run_check "tests" uv run pytest -q
# run_check "tests" npm test

# --- 2. LINTING ---
# run_check "lint" python -m ruff check .
# run_check "lint" npx eslint src/

# --- 3. TYPE CHECKING ---
# run_check "types" python -m mypy src/
# run_check "types" npx tsc --noEmit

# --- 4. HARD RULE GUARDS (these work in any git repository) ---

# Fails if anything in a protected folder was changed since the last commit.
# Edit the list to match the hard rules in your AGENTS.md.
check_forbidden_dirs() {
  local forbidden=("migrations/" "config/production/" "data/raw/")
  local changed
  changed="$(git diff --name-only HEAD; git ls-files --others --exclude-standard)"
  local status=0
  for dir in "${forbidden[@]}"; do
    if echo "$changed" | grep -q "^$dir"; then
      echo "    HARNESS_RULE_VIOLATION: changes detected in protected folder: $dir"
      echo "      Rule (from AGENTS.md): this folder is read-only."
      echo "      Fix: revert with 'git checkout -- $dir' and put new work elsewhere."
      status=1
    fi
  done
  return $status
}

# Fails if a change switches off a test instead of fixing it.
check_no_disabled_tests() {
  if git diff HEAD | grep -E "^\+.*(\.skip\(|xit\(|xdescribe\(|@pytest\.mark\.skip)" > /dev/null; then
    echo "    HARNESS_RULE_VIOLATION: a test was newly disabled."
    echo "      Rule (from AGENTS.md): never skip or comment out a test."
    echo "      Fix: repair the test, or delete it and say why in the commit message."
    return 1
  fi
  return 0
}

if git rev-parse --git-dir > /dev/null 2>&1; then
  run_check "protected folders untouched" check_forbidden_dirs
  run_check "no disabled tests" check_no_disabled_tests
else
  echo "--- Not a git repository, so the hard rule guards were skipped."
fi

# --- 5. YOUR OWN CHECKS ---
# run_check "brief rules" uv run --no-project tools/check_brief.py briefs/northlake.md

echo ""
if [ "$CHECKS_RUN" -eq 0 ]; then
  echo "=== NO CHECKS RAN. Uncomment at least one check above. This is not a pass. ==="
  exit 1
fi
if [ "$FAILURES" -gt 0 ]; then
  echo "=== $FAILURES of $CHECKS_RUN checks FAILED. Fix them before review. ==="
  exit 1
fi
echo "=== All $CHECKS_RUN checks passed. Ready for human review. ==="
