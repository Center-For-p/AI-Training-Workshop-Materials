# Connect Gemini CLI

**Time:** 10 minutes. **Privacy:** the server runs on your laptop, in local mode. Gemini CLI starts it for you.

*Checked against Gemini CLI 0.73.0 and its documentation on 2026-12-09. CAAI ran the commands below on Windows and saw the server report `Connected`. We did not run a chat against it, because that needs a Google sign-in.*

> **Check your access first.** Gemini CLI's own README says that free and personal Google AI plan access moved to a different Google tool in June 2026, and that Gemini CLI is now maintained for enterprise Gemini Code Assist. You can still sign in with a Gemini API key. If you do not already use Gemini CLI, connect Claude first (`claude-code.md` or `claude-desktop.md`) and come back to this as a second tool.

## Before you start

- Gemini CLI is installed and you can sign in. It installs through npm, which comes with [Node.js](https://nodejs.org):

  ```bash
  npm install -g @google/gemini-cli
  gemini --version
  ```

- `uv run pytest` passes in `tracks/02-personal-context-mcp/server`.

## Step 1: Add the server

Run one command, with your own paths in place of the two placeholders. Use full paths. On Windows, forward slashes work and avoid escaping problems.

```bash
gemini mcp add --scope user \
  -e PORTFOLIO_DIR="/FULL/PATH/TO/your/context-portfolio" \
  personal-context uv -- --directory "/FULL/PATH/TO/AI-Training-Workshop-Materials/tracks/02-personal-context-mcp/server" run server.py
```

On Windows PowerShell, put it on one line:

```powershell
gemini mcp add --scope user -e PORTFOLIO_DIR="C:/Users/you/context-portfolio" personal-context uv -- --directory "C:/Users/you/AI-Training-Workshop-Materials/tracks/02-personal-context-mcp/server" run server.py
```

How to read that command:

| Part | Meaning |
|---|---|
| `gemini mcp add` | Register a server |
| `--scope user` | Make it available in every folder. The default is the current project only, and Gemini CLI refuses to save project settings in a folder you have not marked as trusted. |
| `-e PORTFOLIO_DIR=...` | Tell the server which folder to read |
| `personal-context` | The name you are giving the server |
| `uv` | The program Gemini CLI runs to start the server |
| `--` | Everything after this is passed to `uv` and not read by Gemini CLI |
| `--directory ... run server.py` | Go to the server folder and run it |

To try it with the sample portfolio first, leave out the `-e` part.

## Step 2: Check it

```bash
gemini mcp list
```

You should see `personal-context` with `Connected` at the end of the line.

## Step 3: Use it

Start Gemini CLI with `gemini`, type `/mcp` to confirm the server and its three tools are listed, then ask:

```text
What context files do you have about me?
```

Gemini CLI asks for your approval before it calls a tool for the first time.

## What the command wrote

The command saved this to `~/.gemini/settings.json`. You can edit the file directly to change a path.

```json
{
  "mcpServers": {
    "personal-context": {
      "command": "uv",
      "args": ["--directory", "/FULL/PATH/TO/.../server", "run", "server.py"],
      "env": { "PORTFOLIO_DIR": "/FULL/PATH/TO/your/context-portfolio" }
    }
  }
}
```

## Remove it

```bash
gemini mcp remove --scope user personal-context
```

## The Gemini chat app

This guide covers Gemini CLI. We could not confirm from Google's help pages whether the Gemini app at gemini.google.com can connect to a custom MCP server, so there is no guide for it. To use your portfolio there, upload the files to the chat.

## Sources

- [Gemini CLI repository](https://github.com/google-gemini/gemini-cli)
- [MCP servers in Gemini CLI](https://geminicli.com/docs/tools/mcp-server/)
