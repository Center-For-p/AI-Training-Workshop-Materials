# Your Agent OS starter

Copy this folder somewhere outside the repo, rename it `my-agentos`, and make it yours. Everything in it is plain text.

## What is here

```
my-agentos/
  AGENTS.md              Layer 1. The first file every agent reads. Rules and a map.
  CLAUDE.md              One line that points Claude Code at AGENTS.md.
  identity/              Layer 1. Who you are, in detail.
  context/               Layer 2. What you know: priorities, recruiting, stakeholders.
  skills/                Layer 3. Reusable instructions, one folder per skill.
  memory/                Layer 4. Decisions, lessons, relationship history.
  connections/           Layer 5. What your agent may reach, and how much.
  verification/          Layer 6. Approval rules, checks, and the monthly audit.
  automations/           Layer 7. Specs for scheduled runs. Build these last.
  logs/                  Layer 7. What ran and what it did.
  prompts/               Prompts that help you build and maintain the layers.
```

## How an agent uses it

The agent reads `AGENTS.md` first. That file is short on purpose. It holds the rules that always apply and a table saying which folder to open for which kind of request. The agent then reads only what the task needs. This keeps its attention on what matters and keeps your costs down.

## First hour

1. Run the identity interview in `prompts/interview-me.md` and save the result to `identity/identity.md`.
2. Edit the hard rules in `AGENTS.md`.
3. Fill in `context/priorities.md`.
4. Run one skill on something real.

`../build-guide.md` has the full sequence with a test after each step.

## Keeping it private

This folder will hold personal information. Keep it on your own machine or in a private repository. Do not put it in a shared drive, and do not commit it to the workshop repo.
