---
name: weekly-review
description: Runs my weekly review and produces a plan for the coming week. Use when I say "weekly review", "plan my week", or "what should I focus on this week", usually on Sunday or Monday.
---

# Weekly review

**Workflow:** Execution

## What this produces

A short plan for the week: what matters, what to drop, what I owe people, and where I am overcommitted.

## Inputs I need

- `context/priorities.md` for my goals and commitments.
- `memory/decision-log.md` and last week's review, if one exists in `logs/`.
- My calendar for the next seven days. If you cannot read it, ask me to paste it.
- Anything I tell you about how last week went.

## Steps

1. Ask me two questions, one at a time: what got done last week, and what did not.
2. List every open commitment from `context/priorities.md`, `memory/` and my answers. For each, give the deadline and who is waiting.
3. Compare the commitments to the hours actually free on my calendar. Say plainly if they do not fit.
4. Pick the three outcomes that matter most this week, judged against my priorities. Explain each choice in one line.
5. Name what I should drop, defer, or decline to make room. Be specific.
6. Flag anything that conflicts with a non-negotiable in `identity/identity.md`.
7. If a file in `context/` is more than six weeks old, list it under "Needs updating".
8. Ask whether to save the review to `logs/` as `weekly-review-YYYY-MM-DD.md`.

## Output format

Under 300 words. Use these headings: `Three outcomes for this week`, `What I owe people`, `What to drop or defer`, `Warnings`, `Needs updating`.

## Checks before showing me

- [ ] Every deadline matches the source file or my calendar
- [ ] There are three outcomes, not seven
- [ ] "What to drop or defer" is not empty when the week does not fit
- [ ] No calendar changes were made. Suggestions only.

## When to stop and ask

- If my priorities file and my calendar disagree about what matters, point out the conflict and ask which is right.
