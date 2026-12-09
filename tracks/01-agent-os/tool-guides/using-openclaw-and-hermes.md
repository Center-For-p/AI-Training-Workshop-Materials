# Tool guide: OpenClaw and Hermes Agent

Two open source agents that run on your own computer and work with many model providers. Both are built around the same idea as this track: a set of plain text files that say who you are, how to work, and what to remember.

*Checked against each project's repository and documentation on 2026-12-09. CAAI has not installed or run either tool, so treat every step here as documented, not tested. Claude is the default for these tracks. Use this guide to try your Agent OS in a second tool.*

## Read this first

These tools differ from Claude Code in ways that matter before you install them.

- **They are meant to stay running.** Both can run in the background and take instructions through messaging apps. That is useful, and it means more ways in. Leave the messaging channels off until you have used the tool from the terminal for a while.
- **They act on your computer.** OpenClaw's documentation says sandboxing is off by default and tools run directly on your machine unless you configure it. Hermes asks before commands it judges dangerous, and that prompt can be switched off. Do not switch it off.
- **Skills from other people are code you are trusting.** Both projects warn about this. Use only your own skills from this track until you know how to read one.
- **You supply the model.** Neither tool is covered by the University's Claude license. You need your own API key or subscription with a model provider, and what you load into the tool goes to that provider under your personal terms. Keep Booth and employer material out.

This connects to the rule in the root README: start read-only, and let an agent draft before you let it act.

## At a glance

| | OpenClaw | Hermes Agent |
|---|---|---|
| Maker and license | OpenClaw Foundation. MIT. | Nous Research. MIT. |
| Runs on | macOS, Windows, Linux | macOS, Windows, Linux |
| Where it looks for your files | Its own workspace folder, `~/.openclaw/workspace` by default | The folder you start it in, plus its home folder `~/.hermes/` |
| Reads `AGENTS.md`? | Yes, from the workspace folder | Yes, from the folder you start it in |
| Other files it loads | `SOUL.md`, `IDENTITY.md`, `USER.md`, `MEMORY.md` in the workspace | `~/.hermes/SOUL.md`, and `MEMORY.md` and `USER.md` in `~/.hermes/memories/` |
| Loads `SKILL.md` skills? | Yes, from `skills/` in the workspace | Yes, from `~/.hermes/skills/` |
| Can use Claude models? | Yes, with your own Anthropic account | Yes, with your own Anthropic API key |

## OpenClaw

**Install.** The installer sets up what it needs and starts a guided setup.

```bash
# macOS
curl -fsSL https://openclaw.ai/install.sh | bash
```

```powershell
# Windows PowerShell
iwr -useb https://openclaw.ai/install.ps1 | iex
```

During setup you choose a model provider and sign in or paste an API key. When it finishes, `openclaw dashboard` opens a local control page in your browser.

**Point it at your Agent OS.** OpenClaw does not read the folder you happen to be in. It reads one workspace folder, and it loads the files at the top level of that folder at the start of every session. Files in subfolders are not loaded automatically.

You have two choices:

1. Copy your `AGENTS.md` into `~/.openclaw/workspace`, along with the rest of your `my-agentos` folder.
2. Make your `my-agentos` folder the workspace, by setting `agents.defaults.workspace` in `~/.openclaw/openclaw.json` to its full path.

The second keeps one copy of your files, which is the point of this track. Your `AGENTS.md` already tells the agent to open the files in `identity/`, `context/`, and `memory/` when it needs them, so the subfolder rule does not get in your way.

**Skills.** OpenClaw looks for a `skills/` folder inside the workspace. The starter's `skills/` folder is already in the right place.

**Before you go further.** Run `openclaw security audit`, which the project provides for checking your setup, and read the sandboxing page linked below.

## Hermes Agent

**Install.**

```bash
# macOS
curl -fsSL https://hermesagent.com/install.sh | bash
```

```powershell
# Windows PowerShell
iex (irm https://hermesagent.com/install.ps1)
```

Open a new terminal, then run `hermes setup` to choose a model provider. The project's README notes that Windows Defender can flag one of the installed files by mistake, and explains how to check it.

**Point it at your Agent OS.** Hermes reads `AGENTS.md` from the folder you start it in, the same way Claude Code does:

```bash
cd ~/my-agentos
hermes
```

One rule to know: Hermes loads only one kind of project instruction file per session, and it checks in a fixed order. `AGENTS.md` comes before `CLAUDE.md`, so the starter's `AGENTS.md` is the one it uses. That is what you want, because the starter's `CLAUDE.md` only points to `AGENTS.md`.

**Identity and memory live outside your folder.** Hermes keeps its own `SOUL.md` in `~/.hermes/` and its own short memory files in `~/.hermes/memories/`. It does not read a `SOUL.md` from your project. Your `identity/identity.md` and `memory/` files still work, because `AGENTS.md` tells the agent to read them. Expect Hermes to also build its own memory alongside yours. Review it now and then, the same as you would with ChatGPT's memory.

**Skills.** Hermes loads skills from `~/.hermes/skills/`. To use the ones in your folder, either copy `skills/` there, or rely on `AGENTS.md`, which already tells the agent to open the matching `SKILL.md`.

**Approvals.** Hermes asks before running a command it judges dangerous, with the choices once, session, always, or deny. Choose once while you are learning.

## Connections

If you have done Track 2, see `tracks/02-personal-context-mcp/client-configs/openclaw-and-hermes.md`.

## The portability test

Run the same test as in `using-other-tools.md`. Ask the tool to read `AGENTS.md` and name the three rules it will follow, then run one skill you have already run in Claude. If the results are close, your files are doing the work, and the tool is interchangeable.

## Sources

- OpenClaw: [repository](https://github.com/openclaw/openclaw), [install](https://docs.openclaw.ai/install), [agent workspace](https://docs.openclaw.ai/concepts/agent-workspace), [skills](https://docs.openclaw.ai/tools/skills), [sandboxing](https://docs.openclaw.ai/gateway/sandboxing), [security](https://docs.openclaw.ai/gateway/security)
- Hermes Agent: [repository](https://github.com/NousResearch/hermes-agent), [installation](https://hermesagent.com/docs/getting-started/installation), [context files](https://hermesagent.com/docs/user-guide/features/context-files), [skills](https://hermesagent.com/docs/user-guide/features/skills), [memory](https://hermesagent.com/docs/user-guide/features/memory), [security](https://hermesagent.com/docs/user-guide/security)
