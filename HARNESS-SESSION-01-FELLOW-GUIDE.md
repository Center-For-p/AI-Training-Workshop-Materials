# Fellow Guide: Session 01 — Concepts & Mental Models
**Center for Applied AI | Chicago Booth School of Business**
*Harness Engineering Workshop Series*

---

## Session Overview

| Element | Details |
|---------|---------|
| Duration | 90 minutes |
| Format | Lecture + exercises + discussion |
| Goal | Students leave with a clear mental model of harness engineering: what a harness is, why it matters more than model selection, and how feedforward/feedback controls work together |
| Materials | Failure taxonomy exercise, harness design sketch, whiteboard |

---

## Fellow Preparation Checklist
- [ ] Read **all four** source articles (Red Hat, Martin Fowler, Addy Osmani, LangChain) — this session requires depth, not just familiarity
- [ ] Build a small harness for a personal project before teaching — you cannot coach what you haven't done
- [ ] Bring your own AGENTS.md as a live reference
- [ ] Have your verify.sh running and ready to demo
- [ ] Print or share both exercises from `session-01-concepts/exercises/`

---

## Detailed Facilitation Script

### Opening (0:00–0:10) — The Model Shopping Trap

Open with a provocation:

> "How many of you have switched AI coding tools in the last six months because the new one seemed better?"

*Let hands go up.*

> "That's the model shopping trap. And I understand the impulse — model benchmarks are improving constantly, and it feels like the right move is to always be on the best model.
>
> Here's the problem: the gap between what today's models can do and what you actually see them doing is largely not a model gap. It's a harness gap.
>
> Addy Osmani — a senior engineer at Google who's been systematically studying this — documents a striking data point: on Terminal Bench 2.0, Claude Opus running inside Claude Code scores significantly lower than the same model running in a custom harness. The same model. Different harness. Dramatically different results.
>
> Viv Trivedy's team moved a coding agent from Top 30 to Top 5 on a benchmark — by changing only the harness. Not the model.
>
> So today we're talking about the other half of the system. The half you can actually control."

---

### Section 1: What Is a Harness? (0:10–0:25)

Write on the board:

```
coding agent = AI model + harness
```

> "This equation is from Viv Trivedy's 'Anatomy of an Agent Harness.' It's the cleanest framing of the problem. If you're not the model — and you're not — you're the harness.
>
> So what is the harness? It's everything around the model that isn't the model itself. That includes:
> - Your AGENTS.md or CLAUDE.md — the repo guide that tells the agent about your codebase
> - The tools you give it: bash execution, file system access, terminal, browser
> - The constraints you impose: which files it can modify, which it can't
> - The feedback loops: tests, linters, type checkers, review agents
> - The orchestration logic: how you split work between planning and execution, how you handle subagents
> - The human checkpoints: where you review the agent's plan before it acts"

**Clarifying question to ask the room:**
> "What do Claude Code, Cursor, and OpenAI Codex all have in common?"

Answer: They're all harnesses. The model underneath is sometimes the same model — GPT-4o, Claude Sonnet — but the behavior you experience is dominated by what the harness does.

> "Choosing between Claude Code and Cursor is really choosing between two different harnesses with different opinionated defaults. And beyond those defaults, there's a huge amount of surface area you control — what Birgitta Böckeler at Thoughtworks calls the 'user harness,' built on top of the tool's built-in harness."

---

### Section 2: Feedforward and Feedback — The Two Control Types (0:25–0:45)

Draw on the board:

```
[Your AGENTS.md, task templates, context files]
            ↓ FEEDFORWARD (guides)
         [Agent]
            ↓
         [Code change]
            ↓ FEEDBACK (sensors)
[Tests, linters, reviewer agents]
            ↓ (self-correction signal)
         [Agent] ← loops back
```

**Feedforward guides:**
> "Guides are controls that anticipate the agent's behavior and try to steer it before it acts. An AGENTS.md file that says 'never modify files in migrations/' is a feedforward guide. A structured task template that specifies exactly which files may and may not change is a feedforward guide. These increase the probability of a good first attempt."

**Feedback sensors:**
> "Sensors observe after the agent acts and help it self-correct. This is where tests, linters, type checkers, and reviewer subagents live. Birgitta Böckeler makes a critical point about sensors: the most powerful ones are written specifically for LLM consumption. Not just 'test failed,' but 'HARNESS_RULE_VIOLATION: bare except clause found — Rule from AGENTS.md: always catch specific exceptions — Fix: replace with except (SpecificError, AnotherError).' The error message contains the rule, the violation, and the correction instruction. She calls this positive prompt injection via the feedback loop."

**The key insight:**
> "You need both. An agent with only feedforward guides keeps repeating the same mistakes because it never gets corrected. An agent with only feedback sensors eventually gets it right, but wastes tokens getting there and may have already taken destructive actions. The harness works when they work together."

**Computational vs. Inferential:**
> "There's a second dimension: computational vs. inferential controls. Computational controls are deterministic — tests, linters, type checkers, static analysis. They run in milliseconds, cost almost nothing, and produce reliable results. You should run these on every single change. Inferential controls use AI — a reviewer subagent, an 'LLM as judge' evaluator. They're slower, more expensive, and non-deterministic. But they can catch semantic issues that no linter could. Use them thoughtfully — maybe on every PR, not every file save."

---

### Section 3: Keep Quality Left — The Timing Principle (0:45–0:55)

> "Software engineers who've worked in CI/CD know the principle: catch errors as early as possible. The earlier you find an issue, the cheaper it is to fix. This applies to harness engineering too — but with a twist.
>
> Birgitta Böckeler articulates a specific application of this: review the plan before you review the code. Marco Rizzi at Red Hat makes this concrete: his team always has the agent produce a repository impact map — 'which files will change? which won't?' — before any code gets written. A human reviews that map. If the agent picked the wrong module or invented a nonexistent endpoint, you catch it here — before it writes 300 lines of wrong code.
>
> This is what 'keeping quality left' looks like for agentic coding: shift review earlier in the workflow. Don't just review the PR. Review the plan."

**Discussion prompt:** 
> "What's the most expensive kind of mistake to catch late in a coding workflow?"

Expected answers: Wrong architecture, wrong module, wrong abstraction — structural errors that require throwing away work. These are exactly what the impact map checkpoint catches.

---

### Section 4: The Ratchet — Every Mistake Becomes a Rule (0:55–1:05)

> "The most important habit in harness engineering — and this comes directly from Addy Osmani — is treating agent mistakes as permanent signals.
>
> Not one-off stories. Not 'bad runs' to retry with a better prompt. Permanent signals.
>
> Here's how Osmani describes the discipline: if the agent ships a PR with a commented-out test and he merges it by accident, that's an input. The next version of his AGENTS.md says 'never comment out tests — delete them or fix them.' The next version of his pre-commit hook greps for `.skip(` and `xit(` in the diff. The next version of his reviewer subagent flags commented-out tests as a blocker.
>
> Every line in a good AGENTS.md should be traceable back to a specific thing that went wrong. This is what Osmani calls 'the ratchet' — the harness only ever gets tighter, never looser, unless a model improvement makes a constraint obsolete."

Write on board:
```
Failure → Root cause → Harness fix → Never again
```

> "The ratchet is also why harness engineering is a discipline, not a framework. You can't download the right harness for your codebase. It's shaped by your failure history. The team that builds the best harness is the team that takes failures most seriously."

---

### Exercises (1:05–1:25)

**Exercise 1 — Failure Taxonomy (20 min):** Distribute `failure-taxonomy-exercise.md`. Walk through the taxonomy table together before students work individually. The key insight to draw out in the debrief: most failures aren't model failures — they're configuration failures. The taxonomy names the configuration.

**Exercise 2 — Harness Design Sketch (15 min):** Only if time permits; otherwise assign as pre-work for Session 02. This sketch becomes the blueprint for the build session.

---

### Closing (1:25–1:30)

Three things to reinforce verbally:

1. **The equation:** `coding agent = model + harness`. You control the harness. Focus there.
2. **The ratchet:** Every mistake is an input. Every rule in AGENTS.md should be traceable to a failure.
3. **The timing:** Review plans, not just code. Keep quality left.

Preview Session 02: *"Next session, you build. Bring your laptop, your codebase, and the design sketch from the exercise. You'll leave with a running harness — AGENTS.md, at least one sensor, a completed task run, and your first ratchet entry."*

---

## Timing Summary

| Segment | Time |
|---------|------|
| Opening — Model Shopping Trap | 10 min |
| What Is a Harness? | 15 min |
| Feedforward and Feedback | 20 min |
| Keep Quality Left | 10 min |
| The Ratchet | 10 min |
| Exercises | 20 min |
| Closing | 5 min |
| **Total** | **90 min** |

---

## Common Questions

**"How is this different from just writing a good system prompt?"**
A system prompt is a feedforward guide — but it's one tool in the harness, not the whole thing. A harness includes computational sensors (tests, linters) that the model doesn't produce — they run deterministically regardless of what the model does. It includes human checkpoints. It includes structured task templates that constrain the solution space before the model even sees the task. The system prompt is the beginning; the harness is the system.

**"Does this require a lot of coding expertise?"**
The concepts apply regardless of technical depth. The AGENTS.md is just markdown. The structured task template is just a form. The sensors require more technical setup — but even non-coders can reason about what should be checked and when. The business design of a harness (what are the hard rules? where are the human checkpoints?) is a non-technical decision that happens to have technical implementation.

**"How much of this is automated vs. manual?"**
Over time, much of it automates. The first version of a harness is mostly manual: you write AGENTS.md, you run verify.sh explicitly, you review impact maps yourself. As trust builds, more of the loop becomes automated — sensors run on every commit, reviewer subagents run before every PR. The human checkpoint stays; its location in the workflow shifts earlier.

**"What happens when models get better? Does the harness become obsolete?"**
Osmani addresses this directly — he calls it the 'rippability' principle. Build your harness to be removable. As models improve, some rules in AGENTS.md become redundant — the model just knows them. But architectural hard rules, test coverage requirements, and human checkpoints for consequential decisions? Those are unlikely to disappear. Design for adaptability: make it easy to remove rules when they're no longer needed.
