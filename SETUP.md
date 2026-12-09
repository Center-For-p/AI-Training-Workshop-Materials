# Setup

One-time setup for all three tracks. Allow 20 minutes.

*Install commands checked against each tool's own documentation on 2026-12-09.*

## What you are installing, and why

| Tool | What it is | Needed for |
|---|---|---|
| **A terminal** | The window where you type commands. Already on your computer. | Everything |
| **git** | Downloads this repo and tracks changes to files | Everything |
| **uv** | Runs the Python programs in this repo. It installs the right Python version for you, so you do not need to install Python yourself. | Tracks 2 and 3 |
| **An agent tool** | The AI you will work with | Everything |
| **A text editor** | For reading and editing files. VS Code is free and works well. | Everything |

## Step 1: Open a terminal

- **macOS:** press Cmd+Space, type `Terminal`, press Enter.
- **Windows:** press the Windows key, type `PowerShell`, press Enter.

You type a command, press Enter, and read what comes back. When a guide shows a block of commands, run them one line at a time.

## Step 2: Install git

Check whether you already have it:

```bash
git --version
```

If that prints a version number, skip ahead. If not:

- **macOS:** run `xcode-select --install` and accept the prompt.
- **Windows:** run `winget install --id Git.Git -e`, then close and reopen PowerShell. This also installs Git Bash, which Claude Code uses on Windows.

## Step 3: Install uv

```bash
# macOS
curl -LsSf https://astral.sh/uv/install.sh | sh
```

```powershell
# Windows PowerShell
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

**Close the terminal and open a new one.** Then check:

```bash
uv --version
```

## Step 4: Get the repo

```bash
git clone https://github.com/Center-For-p/AI-Training-Workshop-Materials.git
cd AI-Training-Workshop-Materials
```

No GitHub account is needed to download it. To see the files without git, use the green **Code** button on the repository page and choose **Download ZIP**.

## Step 5: Confirm Python runs

```bash
cd tracks/02-personal-context-mcp/server
uv run pytest
```

The first run takes a minute while `uv` downloads what it needs. You should see `9 passed`. Then go back to the repo root:

```bash
cd ../../..
```

## Step 6: Choose and install an agent tool

**Claude is the default for these tracks.** The University of Chicago has an enterprise Claude license, so sign in with your UChicago account. Every guide in this repo is written for Claude first, and every exercise has been run with it.

| Tool | What it is | Access | Works for |
|---|---|---|---|
| **Claude Desktop or claude.ai** (default) | A chat app with Projects | UChicago enterprise license | Track 1 (Option A), Track 2 |
| **Claude Code** (default) | An agent in your terminal that reads and writes files in a folder | Sign in with the same UChicago account. If it is not enabled for you, tell CAAI. | All three tracks. **Required for the Track 3 exercise.** |
| **ChatGPT** | OpenAI's chat app with Projects | Your own account. A free plan exists. | Track 1 (Option A). Track 2 needs a workspace plan. |
| **Codex** | OpenAI's terminal agent | Your own paid ChatGPT plan or API account | Tracks 1 and 2, and Track 3 as a second harness |
| **Gemini app** | Google's chat app | Your own Google account | Track 1 (Option A) |
| **Gemini CLI** | Google's terminal agent | See the access note in the Gemini guides | Tracks 1 and 2, and Track 3 as a second harness |
| **OpenClaw, Hermes Agent** | Open source agents that run on your computer with a model you supply | Your own model account. Read the safety note in the Track 1 tool guide first. | Tracks 1 and 2 |

**Install Claude Desktop and Claude Code.** Together they cover every exercise in the repo. The OpenAI and Google tools are optional. They matter for one reason: the files you build should work in any of them, and trying a second tool is how you find out.

### Claude Desktop

Download it from [claude.ai/download](https://claude.ai/download) and sign in with your UChicago account.

### Claude Code

```bash
# macOS
curl -fsSL https://claude.ai/install.sh | bash
```

```powershell
# Windows PowerShell
irm https://claude.ai/install.ps1 | iex
```

Open a new terminal, then:

```bash
claude --version
claude
```

The first run walks you through signing in. Use your UChicago account. Type `/exit` to leave.

### Codex and Gemini CLI (optional)

Both install through npm, which comes with [Node.js](https://nodejs.org). If you have Node.js:

```bash
npm install -g @openai/codex
npm install -g @google/gemini-cli
```

Read the access note in `tracks/01-agent-os/tool-guides/using-gemini.md` before you install Gemini CLI.

## Step 7: Install a text editor (optional but recommended)

Download [VS Code](https://code.visualstudio.com). To open this repo in it, choose **File**, then **Open Folder**.

## Which account are you signed in to?

Before you load anything into an AI tool, check which account you are signed in to. Your UChicago Claude account, a personal account, and an employer's account each have different data terms and different rules about what you may connect. Use your UChicago account for this work. Keep employer material out of it, and ask Booth IT before connecting university systems such as email or calendar.

## Troubleshooting

| What you see | What to do |
|---|---|
| `command not found` right after installing something | Close the terminal and open a new one. New tools are only visible to terminals opened after the install. |
| `uv run pytest` reports failures | Copy the full output and send it to CAAI. Do not try to fix the code. |
| Windows says running scripts is disabled | Use the exact PowerShell commands above, which include the setting that permits the installer. |
| `git clone` says "repository not found" | Check the address for typos. It is case sensitive. |
| Claude Code will not start on Windows | Confirm Git for Windows is installed (Step 2), then open a new terminal. |
| You are behind a Booth or corporate network and downloads fail | Try again off VPN, or on a personal network. |
