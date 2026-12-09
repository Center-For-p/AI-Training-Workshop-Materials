# App path: let an interviewer agent write your files

On this path you do not touch the templates. An interviewer agent asks the questions, drafts each file, and has you correct it. It takes 30 to 60 minutes and produces ten files.

The interviewer comes from [Personal Context Portfolio](https://github.com/nlwhittemore/personal-context-portfolio) by Nathaniel Whittemore. That project describes a hosted web app, but the public repo does not print the app's address, so this guide has you run the same interviewer inside a tool you already use. The system prompt that drives the app is published in that repo and copied here unchanged as `interviewer-system-prompt.md` (MIT license).

> **If CAAI gives you a link to a hosted Context Portfolio app,** use it and skip to "After the interview" below. The output is the same ten files.

## Option A: Run it in a Claude Project

Projects are available on every Claude plan, including Free.

1. Go to [claude.ai](https://claude.ai) and open **Projects** in the sidebar.
2. Create a project named `Context Portfolio Interview`.
3. Open the project's instructions and paste the full contents of `interviewer-system-prompt.md`.
4. Start a new chat inside the project and type `Let's begin.`
5. Answer one question at a time. After each draft, tell it what it got wrong.
6. When a file is approved, ask: `Give me the final file in a single code block.` Copy it into a text file with the name the interviewer gives it, such as `identity.md`.

## Option B: Run it in a ChatGPT Project

1. Go to [chatgpt.com](https://chatgpt.com), hover over **Projects** in the sidebar, and select the plus icon to create a project named `Context Portfolio Interview`.
2. Open the project, select the three dot menu at the upper right, and choose **Project settings**.
3. Paste the full contents of `interviewer-system-prompt.md` into the **Instructions** field.
4. Start a chat in the project, type `Let's begin.`, and follow steps 5 and 6 above.

Menu names change often. If a label does not match, look for the project's settings or instructions.

## Option C: Run it in Claude Code

If you set up Claude Code in the root `SETUP.md`, this is the fastest option because the agent writes the files for you.

```bash
mkdir ~/context-portfolio
cd ~/context-portfolio
claude
```

Then paste:

```text
Read the interviewer instructions at
<path-to-this-repo>/tracks/02-personal-context-mcp/app-path/interviewer-system-prompt.md
and follow them exactly. Interview me, and when I approve each file, save it
in this folder under the file name the instructions specify.
```

## Option D: Run it in the Gemini app

1. Go to [gemini.google.com](https://gemini.google.com) and create a new Gem named `Context Portfolio Interview`.
2. Paste the full contents of `interviewer-system-prompt.md` into the Gem's instructions and save it.
3. Start a chat with the Gem, type `Let's begin.`, and follow steps 5 and 6 from Option A.

CAAI has not run the interview in Gemini. Google's help page says Gems on personal accounts are being replaced by a feature called skills, so the label may differ.

## After the interview

You will have these ten files. The MCP server in this track serves any `.md` file in your portfolio folder, so you do not need to rename anything.

| Interviewer file | Closest file in our DIY templates |
|---|---|
| `identity.md` | `bio.md` |
| `role-and-responsibilities.md` | part of `bio.md` |
| `current-projects.md` | `projects.md` |
| `team-and-relationships.md` | `relationships.md` |
| `tools-and-systems.md` | none |
| `communication-style.md` | `communication-style.md` |
| `goals-and-priorities.md` | `goals.md` |
| `preferences-and-constraints.md` | none |
| `domain-knowledge.md` | none |
| `decision-log.md` | none |

Two things to do before you move on:

1. **Add a career thesis.** The interviewer was written for working professionals and has no career thesis file. Use `../templates/career-thesis.md` to add one. For an MBA in recruiting season it is the most useful file you will have.
2. **Run the mentor test.** Reread `team-and-relationships.md` and `decision-log.md` in particular. Move anything you would not hand to a trusted mentor into a `private/` subfolder.

Then continue with Step 2 in `../README.md`.

## A note on the interviewer prompt's style

`interviewer-system-prompt.md` is third party text, reproduced as published so the interview behaves as its author intended. It is the one file in this repo that does not follow CAAI writing conventions.
