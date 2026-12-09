# Connect Claude Desktop

**Time:** 10 minutes. **Privacy:** everything stays on your laptop. Claude Desktop starts the server itself, in local mode.

This guide is for the Claude Desktop app. The claude.ai website and the phone apps cannot start a program on your laptop, so they cannot use a local server.

## Before you start

- Claude Desktop is installed and you are signed in.
- `uv run pytest` passes in `tracks/02-personal-context-mcp/server`.

## Step 1: Find two full paths

You need the full path to the `server` folder and the full path to your portfolio folder. Run these in a terminal from the repo root.

**macOS**

```bash
cd tracks/02-personal-context-mcp
echo "$(pwd)/server"
echo "$(pwd)/sample-portfolio"
which uv
```

**Windows PowerShell**

```powershell
cd tracks\02-personal-context-mcp
"$(Get-Location)\server"
"$(Get-Location)\sample-portfolio"
(Get-Command uv).Source
```

Keep the three lines of output. The last one is where `uv` is installed, which you may need in Step 3.

## Step 2: Open the config file

In Claude Desktop, open **Settings**, then **Developer**, then select **Edit Config**. This opens a file called `claude_desktop_config.json`.

If you cannot find the button, the file lives here:

- macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`
- Windows: `%APPDATA%\Claude\claude_desktop_config.json`

## Step 3: Add the server

Copy the block that matches your computer from `claude_desktop_config.example.json` in this folder, and replace the paths with yours.

**macOS**

```json
{
  "mcpServers": {
    "personal-context": {
      "command": "uv",
      "args": [
        "--directory",
        "/Users/you/AI-Training-Workshop-Materials/tracks/02-personal-context-mcp/server",
        "run",
        "server.py"
      ],
      "env": {
        "PORTFOLIO_DIR": "/Users/you/AI-Training-Workshop-Materials/tracks/02-personal-context-mcp/sample-portfolio"
      }
    }
  }
}
```

**Windows.** Every backslash in a path must be doubled.

```json
{
  "mcpServers": {
    "personal-context": {
      "command": "uv",
      "args": [
        "--directory",
        "C:\\Users\\you\\AI-Training-Workshop-Materials\\tracks\\02-personal-context-mcp\\server",
        "run",
        "server.py"
      ],
      "env": {
        "PORTFOLIO_DIR": "C:\\Users\\you\\AI-Training-Workshop-Materials\\tracks\\02-personal-context-mcp\\sample-portfolio"
      }
    }
  }
}
```

If the file already has an `"mcpServers"` section, add `"personal-context": { ... }` inside it and put a comma after the entry before it. Do not create a second `"mcpServers"`.

## Step 4: Restart Claude Desktop completely

Quit the app, do not just close the window. On macOS use Cmd+Q. On Windows, right-click the Claude icon in the system tray and choose Quit. Then open it again.

## Step 5: Check it

Start a new chat and ask:

```text
What context files do you have about me?
```

Claude should ask permission to use `list_context_files`, then list six files. Allow it.

## Step 6: Switch to your own portfolio

Change the `PORTFOLIO_DIR` value to your own folder, save, and restart Claude Desktop completely again.

## If it does not work

| What you see | Fix |
|---|---|
| No server appears, or an error mentions `uv` not found | Replace `"command": "uv"` with the full path from Step 1, for example `"/Users/you/.local/bin/uv"` or `"C:\\Users\\you\\.local\\bin\\uv.exe"` |
| Claude Desktop shows a config error on launch | The file is not valid JSON. The usual causes are a missing comma, a trailing comma, or single backslashes on Windows. Paste the file into Claude and ask it to find the syntax error. |
| The server connects but lists no files | `PORTFOLIO_DIR` is wrong. Run `uv run check_connection.py` in the `server` folder to see the path the server is using. |
| Nothing obvious | Read the log. macOS: `~/Library/Logs/Claude/`. Windows: `%APPDATA%\Claude\logs\`. Look for a file named `mcp-server-personal-context.log`. |

*Menu names verified against the MCP documentation on 2026-12-08. Claude Desktop also supports one-click "desktop extensions." The JSON file used here is the route the MCP documentation still shows for a server you wrote yourself.*
