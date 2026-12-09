# Prompts: Interview me

You will not write these files from a blank page. Paste one of the prompts below, answer the questions, and let the agent draft. Then edit.

Each prompt works in any tool. If your tool can write files, add "save the result to the path I name" at the end.

---

## Identity

```text
I am building my AI identity file, the first file an agent reads about me.
Interview me. Ask about 15 questions, one at a time, and wait for each answer.

Cover: my role and what I am trying to do this year; how I communicate (tone,
format, length); what I value in a working partner; what frustrates me about
AI today; my pet peeves and non-negotiables; and the hard rules I want
enforced every time.

When I am vague, ask for a specific example. Do not compliment my answers.

When you have enough, draft the file with these headings: Who I am, How I
communicate, What I value in a working partner, My pet peeves and
non-negotiables, What I am optimizing for right now, Background an agent
should know. Keep it to one page. Then ask me what you got wrong.
```

---

## Context

```text
Help me write a one page context file about: [TOPIC, e.g. my recruiting this
quarter / my priorities / the people I work with].

Ask me five to seven questions, one at a time. Push for names, dates, and
numbers. If I describe something in general terms, ask what it looks like
this week.

Then draft the file. Put today's date at the top. Keep it to one page and one
topic. End with a section called "What is not obvious" for things an agent
would get wrong without being told. Then ask me what you got wrong.
```

---

## Skill

```text
I want to turn a task I repeat into a reusable skill. The task is: [TASK].

Ask me these one at a time:
1. What triggers this task? What would I say when I want it done?
2. What information do you need before you can start?
3. Walk me through how I do it today, step by step.
4. What does a good result look like? I will paste an example if I have one.
5. What would make me reject a result?
6. When should you stop and hand it back to me?

Then write a SKILL.md in the Agent Skills format: a name and a one or two
sentence description at the top, then sections for What this produces, Inputs
I need, Steps, Output format, Checks before showing me, and When to stop and
ask. Make the description name the words I would actually say.
```

---

## Memory

```text
Explain how your memory works in this tool. What do you remember between
sessions, what do you forget, and where is it stored? Then list everything
you currently remember about me and where each item came from.
```

Run this once in each tool you use. Correct anything wrong at the source.

---

## Verification

```text
Here is a skill I use: [PASTE SKILL.md].

Propose three to five checks I could run on its output in under a minute
total. Each check must have a yes or no answer. For each one, tell me the
failure it would catch. Do not propose checks that need judgment calls.
```
