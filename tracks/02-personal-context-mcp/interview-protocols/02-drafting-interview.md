# Protocol 2: The drafting interview

**Time:** 10 to 15 minutes per file. Four files is a good first sitting.

Nobody writes good context files from a blank page. The method that works is the same for every file: you talk, the AI interviews you, the AI drafts, you correct.

## The five steps

1. **Brain dump.** Talk or type for two minutes about the topic. Use voice input if your tool has it. Messy is fine.
2. **Get interviewed.** Paste a template from `../templates/` and say "let's do this one." The template carries its own questions.
3. **Read the draft and find what is wrong.** This is where the value is. A draft you accept without changes is a generic file.
4. **Ship a version that is 70% right.** Save it to your portfolio folder with today's date at the top.
5. **Patch it as you go.** Each time you catch yourself re-explaining something, add it to the right file.

## Recommended order

| Order | File | Why this position |
|---|---|---|
| 1 | `bio.md` | Every other interview goes faster once the AI knows who you are |
| 2 | `goals.md` | Sets the tradeoffs that shape every recommendation |
| 3 | `career-thesis.md` | The hardest file, and the one that most improves recruiting help |
| 4 | `projects.md` | Quick to write, and the first one you will update |
| 5 | `communication-style.md` | Needs writing samples, so gather two or three first |
| 6 | `relationships.md` | Read the privacy note in the template before you start |

Do all of them in **one conversation** so that later interviews can build on earlier answers.

## One prompt to run the whole sitting

If you would rather not paste templates one by one, attach or paste the templates you want to complete and use this prompt.

```text
You are my context portfolio interviewer. I have attached interview templates.
Work through them in this order: bio, goals, career-thesis, projects.

Rules:
- One file at a time. One question at a time. Never ask compound questions.
- When I am vague, ask for a specific example.
- Do not compliment my answers or give advice. Just interview.
- When you have enough for a file, say so, then draft it using that
  template's output structure. Keep each file to one page.
- After each draft, ask me what you got wrong, and revise.
- When I approve a file, show the final version in a single code block so I
  can copy it, then ask if I am ready for the next file.
- Put today's date in each "Last updated" line.
```

## Quality checks before you save a file

- **The stranger test.** Could this file describe a classmate? If so, it is too generic. Add a detail only you would know.
- **The length test.** Longer than one page? Cut it, or split it into two files.
- **The date test.** Is there a "Last updated" line at the top?
- **The mentor test.** Would you hand this to a trusted mentor without editing it first? If not, move the sensitive part to a `private/` subfolder.

## Saving your files

Save each finished file as plain text with the `.md` ending, in a folder **outside this repo**, for example:

- macOS: `~/context-portfolio/`
- Windows: `C:\Users\<you>\context-portfolio\`

Keeping the folder outside the repo means you cannot commit your personal context to GitHub by accident.
