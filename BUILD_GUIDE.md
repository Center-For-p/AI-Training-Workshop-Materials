# Session 02: Build Guide
**Hands-On AgentOS Construction**

Work through the layers in order. Each checkpoint builds on the last. You won't finish all seven layers today — that's fine. The goal is a working foundation (Layers 1–3) with a live demo by end of session.

---

## Before You Start
- [ ] You have a folder called `my-agentos/` with the seven layer subfolders
- [ ] You have chosen your tool (Claude / ChatGPT / Cursor)
- [ ] You have read the example Chief of Staff agent in `/examples/`

---

## Checkpoint 1 — Identity (30 min)

**Goal:** A complete, honest identity file your agent can use immediately.

1. Open `identity/identity-template.md`
2. Start your tool and paste this prompt:

```
I want you to interview me to help build my AI agent identity file.
Ask me one question at a time. After 8–10 questions, draft a complete
identity file using the template I'll share. Here's the template:
[paste identity-template.md]
```

3. Answer the questions honestly — the more specific, the better
4. Review and edit the draft; save as `identity/identity.md`

**Checkpoint test:** Paste your identity file into a new chat and ask: *"Based on this identity, how would you handle a situation where a colleague asks you to send an email on their behalf without their review?"* Does the response feel like you?

---

## Checkpoint 2 — Context (20 min)

**Goal:** 1–2 focused context files covering your current work.

1. Open `context/context-template.md`
2. Create one context file for your most active project or domain
3. Keep it under 300 words — specificity over completeness
4. Save as `context/[topic]-context.md`

**Checkpoint test:** Paste your identity + context files and ask: *"What should my top 3 priorities be this week based on what you know about me?"* Does the response reflect your actual situation?

---

## Checkpoint 3 — Skills (20 min)

**Goal:** 1 fully documented skill — a task you do repeatedly.

1. Pick one repetitive task (email drafts, meeting summaries, weekly reports)
2. Fill out `skills/skill-template.md` for that task
3. Test it: paste your identity + skill file, then give it real input data

**Checkpoint test:** Does the output match what you'd actually produce? What would you change in the skill instructions?

---

## Checkpoint 4 — Memory (10 min)

**Goal:** 3–5 memory entries documenting your actual working patterns.

Think back: what decisions have you made repeatedly? What formats do you always default to? What do you always wish a new assistant already knew?

Document those as memory log entries.

---

## Layers 5–7 (Stretch Goals)

If you finish early:

**Connections:** Fill out the connections registry with every tool you'd want your agent to access. Don't connect anything yet — just document.

**Verification:** Write your hard stops and soft stops. Be honest about what you'd actually want the agent to do autonomously vs. what makes you nervous.

**Automation:** Design one end-to-end automation you wish existed. Write the full spec even if you can't implement it today.

---

## End-of-Session Deliverable

By the end of Session 02, you should have:
- `identity/identity.md` — complete
- `context/[topic]-context.md` — at least one file
- `skills/[skill-name].md` — at least one skill
- `memory/memory-log.md` — 3+ entries

Bring these to Session 03 for your showcase.
