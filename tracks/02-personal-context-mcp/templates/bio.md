# Template: bio.md

## What this file is for

The one file an agent reads if it can only read one. It says who you are, what you actually spend your time on, and what people come to you for. Keep it to half a page.

---

## Interview protocol

*Paste this whole file into Claude (or ChatGPT or Gemini) and say "let's do this one."*

**Instructions for the AI:** You are helping the user write their bio file, a short and dense context document. Ask the questions below one at a time. Never ask two at once. When an answer is vague, ask for an example. After four or five questions, stop and draft the file using the output structure at the bottom. Then ask the user what you got wrong, and revise.

**Questions:**

1. What is your name, your program and class year, and what did you do before Booth?
2. Skip your title. If you had to explain at a dinner party what you actually spent your time on in your last role, what would you say?
3. What fills your weeks right now? Name the three things that take the most hours.
4. What do people come to you for? Finish this sentence: "You should talk to me about ___."
5. What facts about you would be embarrassing or costly for an agent to get wrong? Think work authorization, location, skills you do not have.

**After drafting:** If the user says the draft is fine, ask them to pick the single most generic sentence and make it more specific. Ask once, then accept their answer.

---

## Output structure

```markdown
# Bio

*Last updated: YYYY-MM-DD*

**Name:**
**Program:**
**Before Booth:**

## What I actually do

[One paragraph in plain language. What you spend your time on, written so a smart stranger would get it.]

## What people come to me for

[One to three sentences. Your signature skill or perspective.]

## Facts an agent should not get wrong

- [Fact]
- [Fact]
```

---

*Adapted from the `identity.md` template in [Personal Context Portfolio](https://github.com/nlwhittemore/personal-context-portfolio) by Nathaniel Whittemore (MIT license).*
