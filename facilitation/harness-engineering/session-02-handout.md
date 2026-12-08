# Harness Engineering Workshop: Session 02
**Build Day Reference Card**
*Chicago Booth Center for Applied AI*

---

## Your Build Checkpoints

| # | Deliverable | Done? |
|---|-------------|-------|
| 1 | `AGENTS.md` in repo root, specific, under 60 lines, 3+ hard rules | |
| 2 | `verify.sh`, at least one sensor running automatically | |
| 3 | Completed `task-template.md` from a real two-phase task run | |
| 4 | `HARNESS_LOG.md`, at least one ratchet entry | |

---

## AGENTS.md Quality Test

Ask yourself for every rule you write:
- **Specific?** Could this describe any project, or only mine?
- **Traceable?** Can I name the failure this prevents?
- **Verifiable?** Could an agent violate this and neither of us know?

Weak: "Follow good coding practices."  
Strong: "NEVER modify files in `/migrations/` without explicit instruction. Added because: agent modified a migration file during a routine feature and broke the staging environment."

---

## The Two-Phase Workflow

```
[TASK PROMPT]
      ↓
[AGENT produces impact map]
      ↓
[HUMAN reviews map ]  ← This is the checkpoint
  "Right files? Right approach?"
      ↓ (approved)
[AGENT executes]
      ↓
[verify.sh runs]
      ↓
[Self-correction if sensors fail]
      ↓
[Human reviews PR]
```

**Don't skip the impact map review.** This is where structural errors are cheapest to fix.

---

## The Ratchet in Practice

When something goes wrong (and it will), write:

```markdown
## [DATE]: [Short description]
**Root cause:** [from taxonomy]  
**What happened:** [1-2 sentences]
**Fix applied:** [what you added to AGENTS.md / verify.sh / task-template]
```

Save as `HARNESS_LOG.md`. Add every time. This is the discipline.

---

## Sensor Error Message Format

Write sensor messages so agents can self-correct:

```
HARNESS_RULE_VIOLATION [line 42]: Bare `except:` clause found.
  Rule (from AGENTS.md): Always catch specific exceptions.
  Fix: Replace `except:` with `except (SpecificError, AnotherError):`
  Why: Bare except catches SystemExit, masking critical failures.
```

Rule → Violation → Fix → Why. Every time.
