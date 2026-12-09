# Connect OpenClaw or Hermes Agent

**Time:** 10 minutes each. **Privacy:** the server runs on your laptop, in local mode. The agent starts it for you.

*Commands taken from each project's documentation on 2026-12-09. CAAI has not installed or run either tool, so these steps are documented, not tested. If a command fails, run it with `--help` and tell us what changed. Connect Claude first (`claude-code.md` or `claude-desktop.md`), so you know the server works before you try a second tool.*

Read `tracks/01-agent-os/tool-guides/using-openclaw-and-hermes.md` before you install either one. Both tools can run in the background and take messages from chat apps. Once your portfolio is connected, anything that can instruct the agent can ask it about you. Leave messaging channels off while this server is connected.

## Before you start

- The tool is installed and you have chosen a model provider.
- `uv run pytest` passes in `tracks/02-personal-context-mcp/server`.

In every command below, put your own full paths in place of the two placeholders. On Windows, forward slashes work and avoid escaping problems.

## OpenClaw

**Add the server.**

```bash
openclaw mcp add personal-context \
  --command uv \
  --arg --directory \
  --arg "/FULL/PATH/TO/AI-Training-Workshop-Materials/tracks/02-personal-context-mcp/server" \
  --arg run \
  --arg server.py \
  --env PORTFOLIO_DIR="/FULL/PATH/TO/your/context-portfolio"
```

On Windows PowerShell, put it on one line.

| Part | Meaning |
|---|---|
| `openclaw mcp add personal-context` | Register a server and call it `personal-context` |
| `--command uv` | The program OpenClaw runs to start the server |
| `--arg ...` | One piece of the command at a time. Together they say: go to the server folder and run `server.py`. |
| `--env PORTFOLIO_DIR=...` | Tell the server which folder to read. Leave it out to use the sample portfolio. |

**Check it.**

```bash
openclaw mcp doctor --probe
```

**Remove it.**

```bash
openclaw mcp unset personal-context
```

OpenClaw stores the entry under `mcp.servers` in `~/.openclaw/openclaw.json`.

## Hermes Agent

Hermes keeps its servers in a settings file, and editing that file is the clearest way to add one. Open `~/.hermes/config.yaml` and add:

```yaml
mcp_servers:
  personal-context:
    command: "uv"
    args: ["--directory", "/FULL/PATH/TO/AI-Training-Workshop-Materials/tracks/02-personal-context-mcp/server", "run", "server.py"]
    env:
      PORTFOLIO_DIR: "/FULL/PATH/TO/your/context-portfolio"
```

Indentation matters in this file. Use spaces, not tabs, and keep the nesting as shown. If `mcp_servers:` already exists in the file, add `personal-context:` beneath it and do not repeat the first line. Leave out the two `env` lines to use the sample portfolio.

**Check it.**

```bash
hermes mcp test personal-context
```

Then start a new session, or type `/reload mcp` in a running one. Hermes passes a server only the settings you list under `env`, which is why `PORTFOLIO_DIR` has to be in the file.

**Remove it.** Delete those lines from `config.yaml`.

## Use it

In either tool, ask:

```text
What context files do you have about me?
```

## Sources

- [OpenClaw MCP commands](https://docs.openclaw.ai/cli/mcp/registry)
- [MCP in Hermes Agent](https://hermesagent.com/docs/user-guide/features/mcp)
