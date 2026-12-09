"""
custom_linter.py, Example computational sensor
A simple linter that enforces project-specific rules the agent must follow.
This is a SENSOR: it runs after the agent acts and produces signals for self-correction.

Crucially: error messages are written FOR LLM consumption, they include
the rule, the violation, and the correction instruction in one message.
This is "positive prompt injection" via the feedback loop.
"""

import ast
import sys
import os
from pathlib import Path


class HarnessLinter:
    """Project-specific rules beyond what standard linters catch."""

    def __init__(self, filepath: str):
        self.filepath = filepath
        self.errors = []
        self.source = Path(filepath).read_text()
        try:
            self.tree = ast.parse(self.source)
        except SyntaxError as e:
            self.errors.append(f"SYNTAX_ERROR: {e}")
            self.tree = None

    def check_no_bare_except(self):
        """Rule: Never use bare `except:`, always catch specific exceptions."""
        if self.tree is None:
            return
        for node in ast.walk(self.tree):
            if isinstance(node, ast.ExceptHandler) and node.type is None:
                self.errors.append(
                    f"HARNESS_RULE_VIOLATION [line {node.lineno}]: Bare `except:` clause found.\n"
                    f"  Rule (from AGENTS.md): Always catch specific exceptions.\n"
                    f"  Fix: Replace `except:` with `except (SpecificError, AnotherError):`\n"
                    f"  Why: Bare except catches SystemExit and KeyboardInterrupt, masking critical failures."
                )

    def check_no_print_in_library(self):
        """Rule: Library code must use logging, not print()."""
        if self.tree is None or "test_" in self.filepath:
            return
        if "/tests/" in self.filepath or "scripts/" in self.filepath:
            return
        for node in ast.walk(self.tree):
            if isinstance(node, ast.Call):
                if isinstance(node.func, ast.Name) and node.func.id == "print":
                    self.errors.append(
                        f"HARNESS_RULE_VIOLATION [line {node.lineno}]: `print()` in library code.\n"
                        f"  Rule (from AGENTS.md): Use `logging` module in all non-script files.\n"
                        f"  Fix: Replace `print(msg)` with `logger.info(msg)` (import logging at top).\n"
                        f"  Why: print() output is invisible in production; logging is configurable."
                    )

    def check_no_hardcoded_secrets(self):
        """Rule: No hardcoded credentials, tokens, or connection strings."""
        secret_patterns = ["password", "secret", "api_key", "token", "connection_string"]
        for i, line in enumerate(self.source.splitlines(), 1):
            line_lower = line.lower()
            if "=" in line:
                for pattern in secret_patterns:
                    if pattern in line_lower and '"' in line and not line.strip().startswith("#"):
                        if "os.environ" not in line and "getenv" not in line:
                            self.errors.append(
                                f"HARNESS_RULE_VIOLATION [line {i}]: Possible hardcoded secret: `{pattern}`.\n"
                                f"  Rule (from AGENTS.md): Never hardcode credentials or secrets.\n"
                                f"  Fix: Use `os.environ.get('{pattern.upper()}')` and set via environment.\n"
                                f"  Why: Hardcoded secrets get committed to version control."
                            )

    def run_all(self):
        self.check_no_bare_except()
        self.check_no_print_in_library()
        self.check_no_hardcoded_secrets()
        return self.errors


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python custom_linter.py <file.py> [file2.py ...]")
        sys.exit(1)

    all_errors = []
    for filepath in sys.argv[1:]:
        linter = HarnessLinter(filepath)
        errors = linter.run_all()
        for error in errors:
            all_errors.append(f"\n[{filepath}]\n{error}")

    if all_errors:
        print("\n=== HARNESS LINTER: VIOLATIONS FOUND ===")
        for error in all_errors:
            print(error)
        print(f"\n{len(all_errors)} violation(s). Fix before submitting.")
        sys.exit(1)
    else:
        print("=== HARNESS LINTER: All checks passed ===")
        sys.exit(0)
