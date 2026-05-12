# Fellow Guide: Session 03 — Showcase & Critique
**Center for Applied AI | Chicago Booth School of Business**
*Harness Engineering Workshop Series*

---

## Session Overview

| Element | Details |
|---------|---------|
| Duration | 90–120 min |
| Format | Individual showcases + structured peer critique + group synthesis |
| Goal | Students demonstrate a live harness, receive calibrated peer critique, and commit to one concrete next ratchet entry |
| Materials | Laptops with live harnesses, projection for demos, timer |

---

## Fellow Preparation Checklist
- [ ] Run your own live harness demo — including showing a sensor catch a real violation
- [ ] Review the rubric from `session-03-showcase/rubrics/showcase-rubric.md`
- [ ] Prepare synthesis observations from what you observed in Session 02
- [ ] Know the group discussion prompts cold — these are the most important 20 minutes of the series

---

## Opening (0:00–0:05)

> "Today we showcase live systems, not polished demos. The most valuable thing you can show is a sensor catching a real violation and the agent self-correcting. That's the harness working. If everything runs perfectly, that's fine — but it tells us less.
>
> Eight minutes per person: five you present, three we respond. I'm keeping time strictly."

---

## Individual Showcases

**Your role:** Take notes on patterns across showcases. You'll synthesize these in the group discussion.

**Critique language to model and encourage:**

On AGENTS.md:
- *"Your hard rules are specific — but I notice they're all about what NOT to do. What about specifying what patterns the agent SHOULD follow when it has a choice?"*
- *"Which rule in your AGENTS.md do you most wish you had when you started this project?"*

On sensors:
- *"The sensor caught the violation — but did the error message tell the agent how to fix it? Or just that something was wrong?"*
- *"What's the failure mode this sensor can't catch? Is there a sensor that could?"*

On the two-phase workflow:
- *"Walk me through the impact map from your task run — did the agent get the right files on the first try, or did you correct it?"*

---

## Group Discussion (Last 20–30 min)

**Prompt 1 — Patterns**
> "What hard rules appeared in almost everyone's AGENTS.md? What does the overlap tell us about universal failure modes?"

Expected: Never touch migrations, never disable tests, always run the linter before submitting. The insight: these are obvious in retrospect and almost never written down before a harness discipline is applied.

**Prompt 2 — The Ratchet**
> "Who changed their AGENTS.md during or after Session 02 because something went wrong? Walk us through the failure and the fix."

This is the most important prompt. Make sure multiple students answer. The ratchet habit — treating failures as signals, not incidents — is the core discipline.

**Prompt 3 — Feedforward vs. Feedback**
> "Which type of control did you rely on more: guides (AGENTS.md, task templates) or sensors (tests, linters, reviewer agents)? What does the asymmetry reveal?"

Expected: Most beginners over-index on guides because they're easier to write. Sensors require wiring. But sensors are what scale — guides don't catch what you didn't anticipate.

**Prompt 4 — The Rippability Question**
> "Addy Osmani argues harnesses should be 'rippable' — built to be removed as models improve. If next year's models were dramatically better, what would you remove from your harness first? What would you keep?"

Expected: Stylistic rules go first. Hard architectural rules and human checkpoints stay. The insight: harness engineering distinguishes between compensating for current model limitations vs. encoding permanent organizational values.

**Prompt 5 — Organizational Readiness**
> "How would you introduce harness engineering to a team or organization that's currently using AI tools ad hoc — different people doing different things, no shared standards? Where do you start?"

This is the applied AI leadership question. Push for concrete first steps, not abstractions. Common good answers: start with a shared AGENTS.md in the repo, make verify.sh a CI gate, run a failure taxonomy exercise as a team retrospective.

---

## Accountability Close (5 min)

Each student states:
> "Before [DATE], I will [specific harness addition] because [specific failure I'm preventing]."

No vague intentions. Specific components, specific failure modes.

---

## Timing Summary

| Segment | Time |
|---------|------|
| Opening | 5 min |
| Showcases (8 min × N) | Variable |
| Group Discussion | 25 min |
| Accountability Close | 5 min |
