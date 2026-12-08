# Harness Engineering Workshop: Session 01
**Concepts & Mental Models**
*Chicago Booth Center for Applied AI*

---

## The Core Equation

```
coding agent = AI model + harness
```

*"If you're not the model, you're the harness."* (Viv Trivedy)

The gap between what today's models can do and what you see them doing is largely a **harness gap**, not a model gap. A well-built harness beats a better model in a weak harness.

---

## Two Types of Controls

| Type | What It Does | Examples |
|------|-------------|---------|
| **Feedforward (Guides)** | Steers the agent BEFORE it acts; increases probability of good first attempt | AGENTS.md, task templates, context files, architectural rules |
| **Feedback (Sensors)** | Observes AFTER the agent acts; enables self-correction | Tests, linters, type checkers, reviewer subagents |

**Two execution modes:**
- **Computational:** Deterministic, fast, tests, linters, static analysis. Run on every change.
- **Inferential:** AI-powered, reviewer subagents, LLM-as-judge. Run on PRs or key checkpoints.

> Write sensor error messages FOR the agent, include the rule, the violation, and the correction. That's positive prompt injection.

---

## The Failure Taxonomy

| Root Cause | Harness Fix |
|------------|-------------|
| Context starvation | AGENTS.md, repo guide |
| Constraint absence | Hard rules, restricted file lists |
| No verification loop | Tests, linters wired into agent loop |
| Missing human checkpoint | Plan-before-execute workflow |
| Ambiguous task spec | Structured task template |
| Single-agent grading | Separate generator + reviewer agents |

---

## Three Key Principles

**1. Keep quality left**: Review plans before code. An impact map costs nothing to review; bad code costs hours to rewrite.

**2. The ratchet**: Every agent mistake is a permanent signal. Every rule in AGENTS.md should be traceable to a real failure.

**3. Rippability**: Build your harness to be removable. As models improve, some rules become obsolete. Design for that.

---

## Before Session 02

- [ ] Set up your agent tool (see `SETUP.md` at the repo root)
- [ ] Identify the codebase you'll build a harness for
- [ ] Complete the Harness Design Sketch exercise
- [ ] Read `tracks/03-harness-engineering/examples/repo-guide-samples/AGENTS-python-api.md`
