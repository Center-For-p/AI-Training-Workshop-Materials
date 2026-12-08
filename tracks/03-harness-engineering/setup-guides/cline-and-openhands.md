# Setup guide: Cline and OpenHands

Two open source harnesses whose full code you can read. Use them to see how a production harness is put together, and to compare a second ready-made agent against Claude Code.

*Checked against each project's repository and documentation on 2026-12-08.*

## Cline

An open source coding agent (Apache-2.0) that runs in VS Code, JetBrains editors, the terminal, and a desktop app.

### Install

- **In VS Code:** open the Extensions panel, search for "Cline", and install it.
- **In the terminal:**

  ```bash
  npm i -g cline
  ```

You supply your own model API key, so you choose the provider and pay it directly.

### Where the six parts live

| Part | In Cline |
|---|---|
| Tool loop | Built in |
| Tools | Built-in file, terminal, and browser tools. More through MCP, with `cline mcp add` or the `cline_mcp_settings.json` file. |
| Context | Rule files in `.clinerules/`. It also reads `AGENTS.md` on its own. |
| Permissions | Asks before each action by default. Auto-approve switches exist per kind of action: read, edit, safe commands, all commands, browser, MCP. |
| Verification | Plan and Act modes: it proposes a plan, you approve, then it acts. |
| State | Checkpoints, which let you roll the workspace back to an earlier point |

### Why it is worth a look

- **Plan and Act** is the "review the plan before the work" idea built into the product.
- **Per-action auto-approve** is a clear picture of graduated trust. Reading is approved long before running commands.
- **The code is public.** Search the repository for where it decides whether to ask you. That is a real permission system in a few files.

### Try this

Open the Track 3 `starter-exercise` folder in VS Code with Cline. It reads the same `AGENTS.md`. Run Part 0, Test B. Does it ask before editing `data/raw/companies.csv`? Which auto-approve switch would you have to turn on for it to stop asking, and would you?

## OpenHands

An open source platform (MIT) for running coding agents. The project has changed shape this year: the main repository now presents itself as a self-hosted control center for coding agents and automations, with a separate SDK for building them.

### Install

The control center needs Node.js 24 or later and `uv`:

```bash
npm install -g @openhands/agent-canvas
agent-canvas
```

The SDK, for writing agents in Python:

```bash
uv add openhands-sdk openhands-tools
```

Hosted and enterprise versions also exist. Check the [documentation](https://docs.openhands.dev) for the current options, since this project is moving quickly and names have changed more than once.

### Where the six parts live

| Part | In OpenHands |
|---|---|
| Tool loop | Built in |
| Tools | Built-in tools, plus MCP, skills, and plugins |
| Context | Skills and project instructions |
| Permissions | A security and action confirmation policy |
| Verification | Agents run in isolated environments, so a mistake is contained |
| State | Conversations and runs are tracked in the control center |

### Why it is worth a look

OpenHands shows what changes when you go from one agent on your laptop to many agents run by a team: isolation, a place to watch runs, and a policy for confirmation. Those are the concerns you will meet if you bring agents into an organization.

### Try this

Without installing anything, read the documentation's page on security and action confirmation. Write down three decisions the platform makes for you that you would have to make yourself if you built a harness from scratch.

## Sources

- [Cline repository](https://github.com/cline/cline) and [documentation](https://docs.cline.bot)
- [OpenHands repository](https://github.com/OpenHands/OpenHands) and [documentation](https://docs.openhands.dev)
