# Protocol 1: The context audit

**Time:** 20 minutes. **Do this before you draft any file.**

The audit answers one question: what do you keep re-explaining to AI? Whatever you repeat belongs in a context file. Whatever you never repeat probably does not.

## Part A: Inventory what you already have (5 minutes)

You have more written context than you think. Tick what exists and note where it lives.

| Source | Have it? | Where it lives |
|---|---|---|
| Resume | | |
| LinkedIn "About" section | | |
| Application essays (why MBA, career goals) | | |
| Recruiting tracker or target company list | | |
| A cover letter you were happy with | | |
| Custom instructions or memories already saved in Claude or ChatGPT | | |
| Notes from a career coach or mentor conversation | | |
| Recent emails or posts that sound like you | | |

To see what your AI tools already believe about you, ask each one: *"List everything you remember about me, and tell me where each item came from."* Correct anything that is wrong at the source.

## Part B: Find the repetition (10 minutes)

Paste this prompt into the AI tool you use most. It works best in a tool that can see your past conversations.

```text
I am auditing the personal context I give to AI tools. Interview me to find out
what I keep re-explaining.

Ask me these one at a time and wait for each answer:
1. Think of your last five AI conversations about school, recruiting, or work.
   What background did you have to type or paste before the AI could help?
2. What does AI most often get wrong about you or your situation?
3. What do you edit out of AI drafts almost every time?
4. Which people, companies, or projects do you find yourself describing again
   and again?
5. What advice do you keep getting from AI that you have already ruled out?

When I have answered all five, give me a table with three columns:
"What I keep repeating", "Which context file it belongs in", and "Priority
(high, medium, low)". Use these file names: bio.md, goals.md,
career-thesis.md, projects.md, communication-style.md, relationships.md.
If something does not fit any of them, propose a new file name.
```

## Part C: Decide what stays out (5 minutes)

A context portfolio is useful because it is specific, and specific means personal. Decide now what never goes in.

- **Never include:** passwords, ID numbers, financial account details, health information, immigration case details, anything covered by an NDA or an employer's confidentiality policy.
- **Think twice about:** compensation figures, opinions about named people, anything a recruiter or classmate should not read.
- **A workable rule:** write each file so that you could hand it to a trusted mentor without editing it first.

Anything sensitive that you still want on hand goes in a `private/` subfolder. The server in this track never reads subfolders.

## What you should have now

A ranked list of what to write, mapped to file names. Start Protocol 2 with the highest priority file.
