# Connect Codex (OpenAI)

**Time:** 10 minutes. **Privacy:** the server runs on your laptop, in local mode. Codex starts it for you.

Codex is OpenAI's agent for the terminal. It is the easy way to use your portfolio with an OpenAI model, because it connects to a local server the same way Claude Code does. The ChatGPT app is harder: it needs a workspace plan and a public address (see `chatgpt.md`).

*Checked against Codex CLI 0.175.0 on 2026-12-09. CAAI ran the commands below on Windows and confirmed that Codex saved the server and lists it as enabled. We did not run a chat against it, because that needs an OpenAI sign-in.*

## Before you start

- Codex is installed and you can sign in. It needs a paid ChatGPT plan or an API account. It installs through npm, which comes with [Node.js](https://nodejs.org):

  ```bash
  npm install -g @openai/codex
  codex --version
  ```

- `uv run pytest` passes in `tracks/02-personal-context-mcp/server`.

## Step 1: Add the server

Run one command, with your own paths in place of the two placeholders. Use full paths. On Windows, forward slashes work and avoid escaping problems.

```bash
codex mcp add personal-context \
  --env PORTFOLIO_DIR="/FULL/PATH/TO/your/context-portfolio" \
  -- uv --directory "/FULL/PATH/TO/AI-Training-Workshop-Materials/tracks/02-personal-context-mcp/server" run server.py
```

On Windows PowerShell, put it on one line:

```powershell
codex mcp add personal-context --env PORTFOLIO_DIR="C:/Users/you/context-portfolio" -- uv --directory "C:/Users/you/AI-Training-Workshop-Materials/tracks/02-personal-context-mcp/server" run server.py
```

How to read that command:

| Part | Meaning |
|---|---|
| `codex mcp add personal-context` | Register a server and call it `personal-context`. Codex saves it for every folder. |
| `--env PORTFOLIO_DIR=...` | Tell the server which folder to read |
| `--` | Everything after this is the command Codex runs to start the server |
| `uv --directory ... run server.py` | Go to the server folder and run it |

To try it with the sample portfolio first, leave out the `--env` part.

## Step 2: Check it

```bash
codex mcp list
```

You should see `personal-context` with the status `enabled`.

## Step 3: Use it

Start Codex with `codex` and ask:

```text
What context files do you have about me?
```

## What the command wrote

The command saved this to `~/.codex/config.toml`. You can edit the file directly to change a path.

```toml
[mcp_servers.personal-context]
command = "uv"
args = ["--directory", "/FULL/PATH/TO/.../server", "run", "server.py"]

[mcp_servers.personal-context.env]
PORTFOLIO_DIR = "/FULL/PATH/TO/your/context-portfolio"
```

## Remove it

```bash
codex mcp remove personal-context
```

## Source

- [Codex repository](https://github.com/openai/codex)
