# Exercise: The Failure Taxonomy

**Time:**20 minutes | **Format:** Individual → small group → full debrief

---

## Part 1: Recall a Real Failure (5 min)

Describe a specific time an AI coding tool produced something wrong, incomplete, or harmful:

```
[Describe the failure here: 3-5 sentences]
```

---

## Part 2: Classify the Root Cause (5 min)

| Category | Description | Harness Fix |
|----------|-------------|-------------|
| **Context starvation** | Agent hallucinated file paths, invented APIs, or guessed at conventions it couldn't see | AGENTS.md, repo guide, context files |
| **Constraint absence** | Agent modified files it shouldn't have, or violated an architectural rule never stated | Hard rules in AGENTS.md, restricted file lists |
| **No verification loop** | Agent "finished" but code was broken: No test, linter, or checker caught it | Sensors: tests, linter, type checker wired into loop |
| **Missing human checkpoint** | Agent made a structural decision that should have had a human review before execution | Plan-before-execute workflow, impact map review |
| **Ambiguous task spec** | Prompt left the solution space too wide, agent filled blanks with the wrong thing | Structured task template with files to touch and acceptance criteria |
| **Single-agent grading** | Agent produced and self-evaluated: Passed its own review, failed yours | Separate generator and reviewer agents |

**My failure category:**
```
[Write here]
```

**Evidence:**
```
[What specifically points to this category?]
```

---

## Part 3: Design the Harness Fix (5 min)

"Improve the prompt" is NOT a harness fix. A harness fix is a durable structural change. What would you add?

**My fix:**
```
[Be specific: E.g., "Add rule to AGENTS.md: never modify files in /migrations/ without explicit instruction"]
```

**Which component?**
- [ ] AGENTS.md rule (feedforward guide)
- [ ] Structured task template (feedforward guide)
- [ ] Custom linter / static analysis (computational sensor)
- [ ] Reviewer subagent (inferential sensor)
- [ ] Human checkpoint in workflow
- [ ] Test suite coverage (feedback sensor)

---

## Part 4: Group Share (5 min)

Share in groups of 3. After sharing: Were failures mostly the same category, or spread across the taxonomy? What does that reveal about where harness debt accumulates?
