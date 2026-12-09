# Connect Claude Code

**Time:** 5 minutes. **Privacy:** everything stays on your laptop. Claude Code starts the server itself, in local mode.

## Before you start

- Claude Code is installed (`claude --version` prints a version). See the root `SETUP.md`.
- `uv run pytest` passes in `tracks/02-personal-context-mcp/server`.

## Step 1: Add the server

Run one command, with your own paths in place of the two placeholders. Use full paths. On Windows, forward slashes work and avoid escaping problems.

```bash
claude mcp add personal-context --scope user \
  --env PORTFOLIO_DIR="/FULL/PATH/TO/your/context-portfolio" \
  -- uv --directory "/FULL/PATH/TO/AI-Training-Workshop-Materials/tracks/02-personal-context-mcp/server" run server.py
```

On Windows PowerShell, put it on one line:

```powershell
claude mcp add personal-context --scope user --env PORTFOLIO_DIR="C:/Users/you/context-portfolio" -- uv --directory "C:/Users/you/AI-Training-Workshop-Materials/tracks/02-personal-context-mcp/server" run server.py
```

How to read that command:

| Part | Meaning |
|---|---|
| `claude mcp add personal-context` | Register a server and call it `personal-context` |
| `--scope user` | Make it available in every folder you use Claude Code in. Leave this off and it applies only to the folder you are in now. |
| `--env PORTFOLIO_DIR=...` | Tell the server which folder to read |
| `--` | Everything after this is the command Claude Code runs to start the server |
| `uv --directory ... run server.py` | Go to the server folder and run it |

To try it with the sample portfolio first, leave out the `--env` part.

## Step 2: Check it

```bash
claude mcp list
```

You should see `personal-context` with a "Connected" mark. Then start Claude Code in any folder and ask:

```text
What context files do you have about me?
```

Inside a session, typing `/mcp` shows connected servers and their tools.

## Useful commands

```bash
claude mcp get personal-context      # show the settings you saved
claude mcp remove personal-context   # remove it, for example to change the folder
```

To change the portfolio folder, remove the server and add it again with the new path.

## Sharing a setup with a team (optional)

`--scope project` writes the settings to a file called `.mcp.json` in the current folder, so anyone who clones that folder gets the same server. `mcp.example.json` in this folder shows the format. Do not commit a `.mcp.json` that points at your personal portfolio.

## If it does not work

| What you see | Fix |
|---|---|
| `claude mcp list` shows "Failed to connect" | Run `uv run check_connection.py` in the server folder. If that works, a path in your `claude mcp add` command is wrong. |
| The server connects but lists no files | `PORTFOLIO_DIR` is wrong. `claude mcp get personal-context` shows what you saved. |
| Claude answers without using your files | Ask directly: "Use the personal-context tools to read my goals." If it works when asked, add a line to your `CLAUDE.md` or `AGENTS.md`: "Before advising me or drafting on my behalf, read my context with the personal-context tools." |

*Command syntax tested with Claude Code 2.1.328 on Windows on 2026-12-08.*
