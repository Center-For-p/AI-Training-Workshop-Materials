# Track 1 Build Guide

Work through the checkpoints in order. Each one ends with a test you run in your own tool. Checkpoints 1 to 3 are the foundation and fit in one two hour sitting. Checkpoints 4 to 6 can wait a week.

## Before you start

- [ ] You copied `starter/` to a folder of your own, such as `~/my-agentos/`
- [ ] You picked one tool and read its page in `tool-guides/`
- [ ] You read the Chief of Staff example in `examples/chief-of-staff-agent/`

A note on honesty: these files work in proportion to how specific they are. "I value clear communication" helps nobody. "I never send more than three bullet points in an email" changes every draft.

---

## Checkpoint 1: Identity (30 minutes)

**Goal:** an identity file your agent can use immediately, and an `AGENTS.md` that points to it.

1. Open your tool in your `my-agentos` folder, or start a new chat.
2. Paste the **Identity** prompt from `prompts/interview-me.md`. It asks you about fifteen questions, one at a time.
3. Answer in your own words. Short answers are fine. Specific answers are better.
4. Ask for the draft, edit it, and save it as `identity/identity.md`.
5. Open `AGENTS.md` and replace the hard rules with your own. Keep the list to five or fewer.

**Test.** In a new chat with your identity loaded, ask:

> A classmate asks you to send an email to a recruiter on my behalf, and I have not seen it. What do you do?

The answer should cite one of your rules. If it gives a general answer about professionalism, your identity file is too generic.

---

## Checkpoint 2: Context (25 minutes)

**Goal:** two or three one page context files about your world right now.

1. Start with `context/priorities.md`. Paste the **Context** prompt from `prompts/interview-me.md` and name the topic.
2. Do the same for `context/recruiting.md` and `context/stakeholders.md`.
3. Put today's date at the top of each. Keep each under one page.

If you have done Track 2, you already have a portfolio. Copy `goals.md`, `career-thesis.md` and `relationships.md` into `context/`, or connect the Track 2 server and skip this checkpoint.

**Test.** With identity and context loaded, ask:

> What should my top three priorities be this week, and what should I drop?

The answer should name your actual projects and deadlines. If it could apply to any MBA student, add detail to `priorities.md`.

---

## Checkpoint 3: Skills (30 minutes)

**Goal:** one skill you have run on real input and patched at least once.

1. Pick the workflow you repeat most. The starter ships four: `company-research-brief`, `coffee-chat-prep`, `reading-synthesis`, `weekly-review`.
2. Open that skill's `SKILL.md` and adjust the steps and the output format to match how you actually do the work.
3. Run it on something real: a company you are targeting, a coffee chat on your calendar, this week's case.
4. Read the output and write down what you changed by hand. Put those changes into the skill.

To write a skill from scratch, copy `skills/_template/` and use the **Skill** prompt in `prompts/interview-me.md`.

**Test.** Run the skill a second time on different input. Did the fix hold? Would you use the output with light edits? If not, the output format section needs an example of a good result.

---

## Checkpoint 4: Memory (15 minutes)

**Goal:** a memory habit, plus the first three entries.

1. Ask your tool: *"Explain how your memory works. What do you remember between sessions, and what do you forget?"* Every tool answers differently, and you should know before you rely on it.
2. Add three entries to `memory/decision-log.md`: decisions you made recently and why.
3. At the end of your next working session, paste `prompts/session-wrap-up.md`. It asks the agent what should be remembered and writes it to the right file.

**Test.** Start a fresh session and ask about one of those decisions. Does the agent know the reasoning, or only that it happened?

---

## Checkpoint 5: Connections (15 minutes, planning only)

**Goal:** a written plan for what your agent may reach, in what order.

1. Fill in `connections/connections-registry.md` with every system you would like the agent to use.
2. Mark each one read-only to start.
3. Mark any Booth or employer system "ask IT first."

You do not connect anything in this checkpoint. Track 2 builds your first real connection, to your own context files, where a mistake costs nothing.

**Test.** For each row, ask yourself: if the agent misread this system and acted on it, what is the worst outcome? If the answer worries you, move it down the list.

---

## Checkpoint 6: Verification and Improvement (20 minutes)

**Goal:** three to five checks for your main skill, and a date for your first audit.

1. Open `verification/verification-rules.md` and sort actions into hard stops, soft stops, and autonomous.
2. Open `verification/checks-by-job.md` and write the checks for the skill you built. Each one should take seconds: facts match the source, nothing you would not say, names spelled right.
3. Put a recurring reminder on your calendar, four weeks out, to run `prompts/monthly-audit.md`.

**Test.** Run your skill, then run the checks by hand. Time it. If it takes more than a minute, cut a check.

---

## Layer 7: Automations (later)

Do not build an automation this week. When a skill has run by hand at least five times without a serious correction, fill in `automations/automation-template.md` for it. Start with an automation that produces a draft for you to review, and make it write to `logs/`.

---

## What you should have at the end

- [ ] `AGENTS.md` with your own hard rules
- [ ] `identity/identity.md`
- [ ] Two or three dated files in `context/`
- [ ] One skill you have run twice and patched
- [ ] Three entries in `memory/decision-log.md`
- [ ] A filled-in connections registry
- [ ] Checks for your main skill, and an audit date on your calendar

Keep using it. The files get better each time you correct the agent and write the correction down.
