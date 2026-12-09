# Tool guide: Other tools

Your Agent OS is plain text, so any tool that can read a folder can use it. The only question is which file a tool looks for first.

*Checked against each tool's documentation on 2026-12-08. Gemini CLI, OpenClaw, and Hermes Agent checked on 2026-12-09.*

## Which file each tool reads

| Tool | Reads `AGENTS.md` on its own? | Notes |
|---|---|---|
| Claude Code | Yes, when no `CLAUDE.md` is present (version 2.1.277 and later) | The starter's `CLAUDE.md` imports `AGENTS.md`, which works on every version |
| Codex (OpenAI) | Yes | Also reads `~/.codex/AGENTS.md` for rules that apply everywhere |
| Gemini CLI (Google) | No. It reads `GEMINI.md` unless you change one setting | See `using-gemini.md` |
| OpenClaw | Yes, from its workspace folder | See `using-openclaw-and-hermes.md` |
| Hermes Agent (Nous Research) | Yes, from the folder you start it in | See `using-openclaw-and-hermes.md` |
| Grok Build (formerly Cursor) | Yes | See below |
| Cline | Yes | Also reads its own `.clinerules/` folder |
| Deep Agents (LangChain) | Yes, as memory files | |
| Chat apps without file access | No | Paste `AGENTS.md` and `identity/identity.md` into the instructions field |

`AGENTS.md` is an open format, now stewarded by the Agentic AI Foundation under the Linux Foundation. That is why one file works across this many tools.

## Grok Build (formerly Cursor)

Cursor was renamed Grok Build on November 30, 2026. The app is still downloaded from `cursor.com`, and the two names appear side by side for now.

1. Open your `my-agentos` folder as a project.
2. The agent reads `AGENTS.md` from the project root. You do not need to create anything else.
3. Open the agent panel (`Cmd+I` on macOS, `Ctrl+I` on Windows) and ask for a task.

If you used this workshop's older materials, you may have a `.cursorrules` file. Current documentation describes project rules in `.cursor/rules/` and `AGENTS.md`, and no longer mentions `.cursorrules`. Move its contents into `AGENTS.md` and delete it.

## Skills in other tools

The `skills/` folder follows the open Agent Skills format. Several tools besides Claude load that format natively, each from its own folder. Check your tool's documentation for the folder name, and copy `skills/` there. In any tool, the fallback always works: `AGENTS.md` tells the agent to open the matching `SKILL.md` when a task fits.

## Moving between tools

This is the test of whether you built an operating system or a set of prompts for one product.

1. Open your folder in a second tool.
2. Ask: *"Read AGENTS.md and tell me the three rules you will follow."*
3. Run the same skill you ran in your first tool.

If the result is close, your system is portable. If it is not, the difference usually sits in something you told the first tool in conversation and never wrote down. Write it down.
