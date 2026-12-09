# Session 03: Demo & Critique Rubric
**Harness Engineering Workshop · Chicago Booth Center for Applied AI**

**Format:** 8 minutes per student, 5 min presentation + 3 min structured critique

---

## Presentation Guide (5 min)

Four questions to structure your demo:

**1. What's the codebase and what problem was the harness solving? (1 min)**
- What project did you build for?
- What failure mode were you most trying to prevent?

**2. Walk through your AGENTS.md (90 sec)**
- What are your top 3 hard rules, and why those specifically?
- What's a rule that's traceable to a real failure or near-miss?

**3. Live demo: run verify.sh on a real change (90 sec)**
- Show a change that passes all sensors
- Ideally: also show what happens when a hard rule is violated, the sensor should catch it

**4. What did you learn from building it? (30 sec)**
- What surprised you about harness engineering vs. prompting?
- What's the next thing you'd add?

---

## Critique Format (3 min)

Three critics, one prompt each:

**Strength:** *"The most effective part of your harness was..."*

**Challenge:** *"The failure mode I don't see protected against is..."*
(e.g., Is the AGENTS.md specific enough? Are hard rules actually verifiable? Is the sensor wired too late in the workflow?)

**Build:** *"The next component I'd add is..."*
(e.g., a reviewer subagent, a specific linter rule, an earlier human checkpoint, a broader test suite)

---

## Evaluation Dimensions (for Fellows)

| Dimension | Exemplary | Developing | Beginning |
|-----------|-----------|------------|-----------|
| **AGENTS.md specificity** | Rules are specific, traceable to failures, under 60 lines | Rules present but generic or untraceable | Template placeholders remain or file absent |
| **Sensor effectiveness** | verify.sh catches at least one real violation live; error messages explain the fix | Sensor runs but catches no violations in demo | No sensor or verify.sh doesn't run |
| **Task structure** | Completed task template shows impact map + hard file constraints + acceptance criteria | Partial template used | Free-form prompting with no structure |
| **Ratchet discipline** | HARNESS_LOG.md shows at least one real failure and the fix applied | Log present but no fix documented | No log |
| **Two-phase workflow** | Impact map shown and reviewed before execution; student can articulate why this matters | Workflow understood but not demonstrated | Single-phase: prompt → execute with no checkpoint |

---

## Group Discussion Prompts (last 20 to 30 min)

**1. Patterns across the room**
> "What hard rules appeared in almost everyone's AGENTS.md? What does that tell us about the universal failure modes of coding agents?"

Expected: Never modify migrations, never commit failing tests, always cite sources/files, these are near-universal. The fact that they're universal and still rarely written down is the insight.

**2. Feedforward vs. feedback**
> "Which was harder to build: the feedforward guides (AGENTS.md, task templates) or the feedback sensors (tests, linters, reviewer agents)? Why?"

Expected: Guides require self-knowledge about your codebase. Sensors require knowing what to measure. Both require having experienced failure first.

**3. Removing what the model no longer needs**
> "Addy Osmani argues that when a model gets better at something, the harness component that covered for it should come out. Do you agree? What would you keep vs. throw away if models got 10x better tomorrow?"

Expected: Hard architectural rules probably stay. Stylistic guidance probably goes. Sensors that test behavior (not model behavior) probably stay.

**4. The organizational question**
> "If your company deployed a coding agent tomorrow with no harness, what's the first failure that would happen? How long before someone built a harness in response?"

Push for specific scenarios, not abstractions.

**5. The ethics of harness engineering**
> "A harness encodes values: What the agent should and shouldn't do. Who should decide what goes in AGENTS.md in a professional engineering team? Is there a governance question here?"

This is the applied AI leadership question. Relevant for Booth students entering leadership roles.

---

## Accountability Close (5 min)

Each student states:
> "Before [DATE], I will add [specific harness component] because [specific failure I want to prevent]."

Write them down. This is the ratchet applied to the learner, not just the agent.
