# Logs

This folder is where automated or scheduled runs record what they did. A log answers two questions the next morning: what ran, and what did it change?

## What goes here

- One file per run, named `<what-ran>-YYYY-MM-DD.md`, for example `weekly-review-2026-12-14.md`.
- Saved weekly reviews, if you choose to keep them.

## What each log should contain

```markdown
# [What ran]: YYYY-MM-DD HH:MM

- **Triggered by:** [schedule / me]
- **Inputs read:** [files, calendars, inboxes]
- **Output:** [what was produced, and where it was saved]
- **Actions taken:** [anything changed outside this folder, or "none, draft only"]
- **Problems:** [errors, missing inputs, anything skipped]
```

## Rule

No automation runs without writing a log. If you cannot see what it did, turn it off.
