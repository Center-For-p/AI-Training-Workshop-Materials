# Fellow Guide: Session 03 — Showcase & Critique
**Center for Applied AI | Chicago Booth School of Business**
*AgentOS Workshop Series*

---

## Session Overview

| Element | Details |
|---------|---------|
| Duration | 90–120 minutes (scale with class size) |
| Format | Individual presentations + structured peer critique + group synthesis |
| Goal | Students articulate what they built and why, receive calibrated peer feedback, and leave with a clear next-step action for their AgentOS |
| Materials | Showcase rubric, projection for live demos, timer |

---

## Fellow Preparation Checklist
- [ ] Run your own updated AgentOS through a live demo — you may present alongside students
- [ ] Review the showcase rubric from `/session-03-showcase/rubrics/showcase-rubric.md`
- [ ] Prep 3–4 synthesis observations from what you observed in Session 02 (common patterns, interesting divergences)
- [ ] Know timing: 8 min per student — 5 min present, 3 min critique, no exceptions
- [ ] Prepare the group discussion prompts (listed at end of this guide)

---

## Opening (0:00–0:05)

Brief frame — this isn't a performance, it's a calibration:

> "Today is not a polish day. We're not here to see finished products — we're here to see working systems and honest reflection. The most valuable feedback you'll receive is from the person next to you who built something completely different for a completely different context, and can see your blind spots from the outside.
>
> Format is eight minutes per person. Five minutes you talk; three minutes we respond. I'll keep time strictly so everyone gets a full slot."

---

## Individual Showcases

**Your role during showcases:**

Listen actively. Take notes on patterns across presentations. You'll synthesize these in the group discussion. During each critique, ensure the feedback structure is followed — Strength → Challenge → Build — and redirect if someone gives generic praise ("Great job, I liked everything") or unfocused criticism.

**Good critique language to model:**

- "The thing I'd push on is whether the skill instructions are specific enough to be reproducible — could someone else follow those steps?"
- "Your identity file reads very externally-focused — it tells me what you produce but not how you think. What's a rule only you would have?"
- "I noticed your verification layer has almost everything in the autonomous bucket. What would have to go wrong to make you move something to a hard stop?"

**Showcase order:**
Consider going in reverse confidence order — have students who seemed most uncertain in Session 02 go early, so they receive feedback they can discuss during later presentations.

---

## Group Discussion (Last 20–30 min)

After all individual showcases, facilitate a full-group synthesis. These prompts are ordered from observation → analysis → implication.

**Prompt 1 — Patterns**
> "What patterns did you notice across everyone's identity files? What did almost everyone include? What did almost no one include?"

Expected observations: Most people included communication style. Almost no one included explicit failure modes or "what I never want." Draw out: What does that gap reveal about how we think about delegation?

**Prompt 2 — The Skills Gap**
> "Which skills were most commonly built across the room? What does that tell us about where knowledge workers spend their time?"

Expected: Summarization, email drafting, status updates. Point out: These are also the lowest-stakes tasks. Why did people gravitate there? Is it because those tasks are genuinely highest ROI, or because they feel safest to automate?

**Prompt 3 — Framework Limitations**
> "Where did the seven-layer framework feel incomplete, wrong, or insufficient for your actual work?"

This is important — don't let students be uncritical consumers of the framework. Good answers: the layers are sequential but real work isn't; "automations" undersells the orchestration complexity; the framework assumes individual use but most knowledge work is collaborative.

**Prompt 4 — Organizational Implications**
> "If you were introducing this to your team or organization, what would be the hardest part of the rollout — and what would you do first?"

This is the applied AI leadership question. Push students to think beyond personal productivity to change management, trust, governance, and the ethics of agent access to organizational data.

**Prompt 5 — What's at Stake**
> "What's the biggest risk of a poorly-built AgentOS in a professional context — to you, to your organization, to the people you work with?"

Don't let this be abstract. Push for concrete scenarios: agent sends a draft email that was never meant to go out; agent pulls stale context and makes a decision based on outdated information; agent connects to sensitive data without adequate verification rules.

---

## Closing (Final 5 minutes)

Each student states one next action — not a vague intention, a specific task:

> "Before [DATE], I will [specific layer improvement / new skill / connection experiment]."

Go around the room. Write them down if you can. This is the accountability close.

Final words from the fellow:

> "What you've built is a start — and starts are what compound. The people who will have the most capable AI systems in two years are not the people with the best tools today. They're the people who started building their OS today and kept maintaining it.
>
> The Center will keep sharing resources as the landscape evolves. The repo will be updated. But the foundation — identity, context, skills — that's yours. It travels with you. Use it."

---

## Timing Summary

| Segment | Time |
|---------|------|
| Opening | 5 min |
| Individual Showcases (8 min × N students) | Variable |
| Group Discussion | 20–30 min |
| Closing / Accountability Round | 5 min |

*For a class of 10: ~105 min total. For a class of 15: ~130 min — consider truncating group discussion to 15 min.*

---

## Post-Session Follow-Up for the Center

After Session 03, consider capturing:
- 2–3 student AgentOS examples (with permission) for the Center's case library
- Common themes from the group discussion — useful for refining future curriculum
- Student feedback on the framework itself — gaps, limitations, suggestions
- Any particularly innovative skill or automation designs worth highlighting in future cohorts
