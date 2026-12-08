# Automation: [name]

*Version 1. Last updated: [YYYY-MM-DD]*

<!--
Build automations last. Three rules from the source article:
1. Only automate a workflow you have run by hand enough times to trust.
2. Start with automations that produce a draft for your review.
3. Always write a log.
-->

## Readiness check

- [ ] I have run this by hand at least five times
- [ ] The last three runs needed no serious correction
- [ ] The output is a draft for me, not something sent to other people
- [ ] It writes a log to `logs/`

If any box is empty, this is not ready to automate.

## What it does

[One sentence: the sequence it runs from start to finish.]

## Trigger

- **When:** [e.g. Sundays at 6pm]
- **Only if:** [any condition that must be true]

## Inputs

- [File, calendar, or system it reads]

## Steps

1. [Step, and the skill it uses]
2. [Step]
3. **Stop for my review:** [what I look at before anything else happens]
4. [Step after approval, if any]

## Output

[What it produces and where it is saved.]

## If something fails

- [What the automation does when an input is missing]
- [How I find out]

## Log

Every run appends a file to `logs/` in the format described in `logs/README.md`.
