# Tool guide: ChatGPT

Two ways to run your Agent OS with OpenAI's tools. Start with Option A.

*Checked against OpenAI's help center on 2026-12-08. ChatGPT's menus change often, so treat labels as approximate.*

> **Custom GPTs are being retired.** Earlier versions of this workshop told you to put your identity file in a custom GPT. OpenAI has scheduled custom GPTs to retire on December 11, 2026, with a migration path to plugins. Use a Project instead.

## Option A: A ChatGPT Project (no install)

Projects are available to signed-in users on every plan. The free plan allows fewer files per project.

1. Go to [chatgpt.com](https://chatgpt.com).
2. Hover over **Projects** in the sidebar and select the plus icon. Name the project `My Agent OS`.
3. Open the project, select the three dot menu at the upper right, and choose **Project settings**.
4. In the **Instructions** field, paste the contents of your `AGENTS.md` followed by your `identity/identity.md`.
5. Add files to the project: everything in `context/` and `memory/`, and each `SKILL.md`. If you hit the file limit, upload `context/` first.
6. Start a chat inside the project.

**To run a skill,** ask for the task in the words the skill's description uses. If ChatGPT does not pick it up, say "follow the weekly-review skill in the project files."

**Limits to know:** the project holds copies. Upload a file again after you edit it. ChatGPT also keeps its own memory, separate from your `memory/` folder. Ask it what it remembers about you (see `prompts/interview-me.md`) and correct anything wrong.

## Option B: Codex (the agent reads and writes your folder)

Codex is OpenAI's agent for the terminal. Like Claude Code, it works directly on the files in your folder, and it reads `AGENTS.md` natively.

```bash
npm install -g @openai/codex
cd ~/my-agentos
codex
```

Codex reads `AGENTS.md` in your folder on start, so the starter works unchanged. It will ask before it edits files or runs commands. Leave that on while you are learning.

## Connecting your context server

Connecting ChatGPT to the Track 2 server takes more setup than Claude and needs a workspace plan. Read `tracks/02-personal-context-mcp/client-configs/chatgpt.md` before you decide.

## A note on accounts and data

A personal ChatGPT account and a university or employer workspace have different data terms. Check which one you are signed in to before you load anything sensitive.
