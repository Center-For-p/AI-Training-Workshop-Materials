# Fellow Guide: Session 02: Hands-On Build
**Center for Applied AI | Chicago Booth School of Business**
*Harness Engineering Workshop Series*

---

## Session Overview

| Element | Details |
|---------|---------|
| Duration | 120 minutes |
| Format | Build lab with fellow coaching |
| Goal | Every student leaves with a working AGENTS.md, at least one running sensor, a structured task they completed using the two-phase workflow, and at least one ratchet entry in HARNESS_LOG.md |
| Materials | Laptops with agent tools set up, `tracks/03-harness-engineering/build-guide.md` open, repo cloned |

---

## Fellow Preparation Checklist
- [ ] Build a complete harness from scratch before this session, including AGENTS.md, custom verify.sh, and one task run, on a real project
- [ ] Test all four checkpoint flows in `tracks/03-harness-engineering/build-guide.md` on your own codebase
- [ ] Know the common failure modes for each agent tool (Claude Code, Codex, Grok Build). They differ
- [ ] Prepare 2 to 3 examples of AGENTS.md rules you'd add for common Booth student use cases (consulting deliverables, Python data projects, web apps)
- [ ] Know what verify.sh looks like for Python, JS/TS, and Go, the three most likely stacks in the room

---

## Opening Frame (0:00 to 0:15)

Brief re-anchor: Don't re-lecture:

> "Last session we established the mental model: coding agent equals model plus harness. Today you build the harness. You're going to work through four checkpoints in the build guide, AGENTS.md, sensor setup, one full structured task run, and your first ratchet entry.
>
> Two things to keep in mind. First: the bottleneck today is self-knowledge, not technical skill. Writing a good AGENTS.md requires you to know your codebase well enough to articulate what an agent can't see. That's harder than it sounds. Sit with it.
>
> Second: when things go wrong, and they will, that's the material. Every unexpected agent behavior is a data point. Don't fix it and move on. Write it in the failure log. That's the ratchet."

---

## Build Lab (0:15 to 1:45)

Circulate continuously. Suggested attention focus by time block:

**Minutes 15 to 50:** AGENTS.md construction. This is the highest-value intervention point.

**Minutes 50 to 75:** Sensor setup. Help students get verify.sh running against their actual stack.

**Minutes 75 to 105:** Two-phase task workflow. Coach the impact map checkpoint, this is the hardest mental shift.

**Minutes 105 to 120:** Ratchet entry and closing debrief.

---

## Coaching Section: What to Watch For

### AGENTS.md Problems

**Problem: Too generic, reads like documentation, not constraints**
Signs: "The project uses Python and follows best practices."
Coaching: Ask them to walk you through the last time a teammate broke something in this codebase. What was the rule they should have known? That rule belongs in AGENTS.md. Push for the specific thing that goes wrong, not the general principle.

**Problem: Over-engineered, 150 lines, tries to explain everything**
Signs: An AGENTS.md that covers every possible scenario exhaustively.
Coaching: The 60-line limit is intentional. Agents read the whole file every time, length adds noise, not signal. Ask: "If you had to pick the 5 rules where violation would hurt most, what are they?" Cut everything else.

**Problem: Rules aren't enforceable**
Signs: "Always write clean code." "Use good variable names." "Follow the existing patterns."
Coaching: Ask, could an agent violate this rule and neither of you would be sure? If yes, it's not a rule, it's a value. Rules need to be verifiable. "Never add new dependencies to package.json without explicit instruction" is verifiable. "Write clean code" is not.

**Problem: No rules traceable to actual failures**
Signs: All rules are things the student was told in a workshop or read in an article.
Coaching: Have them write a comment next to each rule: "Added because: [failure]." If they can't complete the comment, the rule may not belong there yet. Rules should be earned by experience.

---

### Sensor Problems

**Problem: Student can't run any tests in their project**
Coaching: Start with the simplest possible sensor, `git diff --name-only HEAD` to see what changed, then grep for a specific pattern. Even a one-line bash check is a sensor. Build up from there.

**Problem: Linter/tests exist but aren't in verify.sh**
Coaching: This is the most common gap. The sensor isn't a sensor if it's not automated. Thirty seconds to add a line to verify.sh. Do it now.

**Problem: Sensor catches violations but error message is cryptic**
Coaching: The message has to be consumable by the agent. Show them the custom linter example from `tracks/03-harness-engineering/examples/sensor-samples/`. The error format is: rule reference + violation + fix instruction. If the agent can't read the error and know what to do, the sensor is only half built.

---

### Two-Phase Workflow Problems

**Problem: Student skips the impact map and goes straight to execution**
This is the most important coaching intervention. Stop them:
> "Before it writes a line of code, what did it tell you it was going to change? Did you review that?"

If they didn't: Have them restart the task from the beginning, explicitly asking for the impact map first. The habit of reviewing plans before execution is the core of the two-phase workflow. It only forms through practice.

**Problem: Student approves an impact map without really reading it**
Signs: They rubber-stamp the map without checking if the module/file choices make sense.
Coaching: Ask them to walk you through the map. "This says it's going to modify `routes/user.py`, is that the right place for this change?" Force the actual review.

**Problem: Task template is incomplete, missing file constraints**
Signs: Task template has description and acceptance criteria but no "Files That Must NOT Change" section.
Coaching: Ask, what's the most dangerous file in your codebase to accidentally modify? That file goes in the must-not-change list. Always. This is the most common place where wrong-file modifications slip through.

---

## Closing Debrief (1:45 to 2:00)

Bring room back together. Three questions, popcorn style:

**1.** *"What went wrong in your harness today, and what did you add in response?"* (The ratchet question. Every student should have at least one answer.)

**2.** *"What was harder than expected? What was easier?"*

**3.** *"If you had to give your AGENTS.md to a brand new team member to read instead of giving them a codebase tour, what would still be missing?"* (This surfaces what belongs in context files, documentation, or future AGENTS.md additions.)

Close with:
> "Bring your harness to Session 03: Not a polished version, the live one. We'll run it, break it, and critique it in front of the room. That's where the real learning happens."

---

## Timing Summary

| Segment | Time |
|---------|------|
| Opening Frame | 15 min |
| Checkpoint 1: AGENTS.md | 35 min |
| Checkpoint 2: Sensor Setup | 25 min |
| Checkpoint 3: Structured Task Run | 25 min |
| Checkpoint 4: Ratchet Entry | 10 min |
| Closing Debrief | 10 min |
| **Total** | **120 min** |
