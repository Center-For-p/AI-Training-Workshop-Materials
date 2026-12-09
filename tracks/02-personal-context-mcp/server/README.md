# The server, explained

This folder holds a working MCP server in one Python file of under 300 lines, more than half of them comments. You do not need to know Python to use it. You do need to understand what it does, because you are about to give AI tools a door into files about your life. This page explains the door.

## What is in this folder

| File | What it is |
|---|---|
| `server.py` | The server. The only file that matters. |
| `check_connection.py` | A helper that connects to your server the way an AI tool would and prints what it finds. |
| `pyproject.toml` | A shopping list. It tells `uv` which Python version and which library to install. |
| `uv.lock` | The exact versions `uv` installed, so everyone in the cohort runs the same thing. |
| `tests/test_server.py` | Automated checks, including checks that the server refuses to read outside your folder. |

## Three ideas to hold on to

**A server is a program that waits to be asked.** It does nothing on its own. An AI tool connects, asks a question, gets an answer.

**MCP is the shared language.** The Model Context Protocol is an open standard for how an AI tool asks an outside program for data or actions. Because Claude, ChatGPT, Codex, Gemini CLI and most other agent tools speak it, you write the server once.

**A tool is one thing the AI is allowed to ask for.** This server offers three, and all three only read.

| Tool | The question it answers | What comes back |
|---|---|---|
| `list_context_files` | "What do you have about this person?" | File names, titles, last updated dates |
| `read_context_file` | "Show me `goals.md`." | The full text of one file |
| `search_context` | "Where is consulting mentioned?" | Matching paragraphs and the file each came from |

The AI decides which tool to call by reading the short description written under each one. That is why those descriptions are written as instructions to the AI. Changing a description changes when the AI uses the tool.

## A walk through `server.py`

Open the file next to this page. It has six numbered sections.

**Section 1, Settings.** Where your files live (`PORTFOLIO_DIR`), which files to hide, and how many search results to return. This is the section you are most likely to edit.

**Section 2, Create the server.** One statement that names the server and gives the AI a short note on what it is for. It also defines a `READ_ONLY` label that gets attached to every tool. ChatGPT asks you to confirm any tool call that lacks that label, so the label saves you a click on every question.

**Section 3, Helpers.** Four small functions the tools share. Two of them carry the privacy rules:

- `find_context_files` lists the markdown files sitting directly in your folder. It skips subfolders, `README.md`, and any file whose name starts with an underscore.
- `find_one_file` matches a requested name against that list and nothing else. If an AI asks for `../../something-else`, the answer is "no such file," because that name is not on the list. The tests in `tests/` check this.

**Section 4, The tools.** Three ordinary functions. The line `@mcp.tool(...)` above each one is what makes it available to an AI. Everything in triple quotes under the function name is the description the AI reads.

**Section 5, A resource.** MCP has a second way to share a file, called a resource, which a person attaches by hand the way you attach a file to an email. It is five lines and reuses the same privacy rules.

**Section 6, Start the server.** Chooses between two modes.

| | Local mode | Web mode |
|---|---|---|
| Command | `uv run server.py` | `uv run server.py --http` |
| Who starts it | The AI app on your laptop starts it for you | You start it in a terminal |
| How the AI reaches it | Directly, inside your computer | Through a web address |
| Leaves your machine? | No | Yes, once you open a tunnel |
| Used by | Claude Desktop, Claude Code, Codex, Gemini CLI | ChatGPT |

In web mode there is no login screen, so the server puts a long random string in its web address and saves it in a file called `.url-secret`. Only someone with the full address can reach your files. Treat the address like a password.

## Try it

```bash
# Run the automated checks. Expect "9 passed".
uv run pytest

# Connect the way an AI tool would and list your files.
uv run check_connection.py
```

To point the server at your own folder for a quick test:

```bash
# macOS or Linux
PORTFOLIO_DIR=~/context-portfolio uv run check_connection.py

# Windows PowerShell
$env:PORTFOLIO_DIR = "$HOME\context-portfolio"; uv run check_connection.py
```

Do not run `uv run server.py` by itself and wait for output. In local mode the server sits silently waiting for an AI tool to talk to it, which looks like a frozen terminal. Press Ctrl+C to stop it and use `check_connection.py` instead.

## Make one change yourself

The fastest way to understand the server is to change it.

1. Open `server.py` and find `MAX_SEARCH_RESULTS = 8` in Section 1. Change it to `3`.
2. Run `uv run pytest`. Still `9 passed`, because nothing you changed breaks a rule.
3. Now add a file called `_draft.md` to your portfolio folder and run `uv run check_connection.py`. It does not appear. The underscore rule is working.

When you are ready for more, ask Claude Code: *"Read server.py and add a fourth read-only tool called get_stale_files that lists context files not updated in the last 45 days. Add a test for it."* Then read what it wrote.

## What engineers use today, and how this starter differs

This server is a real MCP server built on the official toolkit. A professional team shipping one to thousands of users would make different choices in several places. None of those choices are needed to serve your own files on your own laptop, and each one adds something you would have to maintain.

| Concern | This starter | What an engineering team typically does | Why the difference is fine for you |
|---|---|---|---|
| **Build or reuse** | Custom server, so you can read every line | Often reuse an existing server first, such as the reference filesystem server or a vendor's connector for Notion, Drive, or GitHub | You are here to learn the mechanics. Track 3 makes the case for reuse. |
| **Toolkit** | The official `mcp` Python SDK, version 2 | The official SDK in Python or TypeScript, or the separate `fastmcp` package, which adds more built-in features | Same protocol. The AI tool cannot tell the difference. |
| **Where it runs** | Your laptop | A cloud host, so it is reachable all day from any device | A laptop server is private by default and costs nothing. |
| **How clients connect** | Local mode for Claude, web mode through a tunnel for ChatGPT | Web mode only (the "Streamable HTTP" transport), behind a permanent address | A tunnel is a temporary bridge. It is fine for a demo and wrong for anything permanent. |
| **Who is allowed in** | Local mode needs no login. Web mode uses a secret address. | A real sign-in (OAuth), so each user proves who they are and access can be revoked per person | You are the only user. A secret address is weaker than a sign-in, which is why the ChatGPT guide tells you to shut the tunnel when you finish. |
| **Finding the right passage** | Plain keyword matching | Search by meaning (embeddings), often combined with keyword search | With six to ten one page files, the AI can read whole files. Search by meaning starts to pay off at hundreds of documents. |
| **Changing data** | Read-only, on purpose | Write tools too, with confirmation steps and audit logs | Writes are where agents do damage. Add them last, and only after you trust the read path. |
| **Checking it works** | Nine automated tests and `check_connection.py` | Tests, the MCP Inspector for interactive debugging, logging, and evaluations that measure whether the AI picks the right tool | Same idea at a smaller scale. |
| **Shipping it to others** | Clone the repo and run it | Publish a package people run with one command, or bundle it as a desktop extension or plugin | You are the only user. |
| **Keeping content fresh** | You edit the files | Sync jobs that pull from the source systems on a schedule | Editing six files by hand is the right amount of process. |

Two more things worth knowing:

- **The class name changed this year.** Tutorials written before late 2026 import `FastMCP` from `mcp.server.fastmcp`. Version 2 of the official SDK renamed it to `MCPServer`, and the old import now fails. If you paste an older example and get `ModuleNotFoundError`, that is why.
- **The MCP Inspector** is the interactive debugger engineers use to click through a server's tools by hand. It needs Node.js. The SDK documentation gives the command as `uv run mcp dev server.py`.

## If something goes wrong

| What you see | What it means | What to do |
|---|---|---|
| `uv: command not found` | `uv` is not installed, or the terminal was open before you installed it | Follow the root `SETUP.md`, then open a new terminal |
| The terminal sits there doing nothing | You ran `uv run server.py` directly | Ctrl+C, then use `uv run check_connection.py` |
| `No context files found in ...` | `PORTFOLIO_DIR` points at the wrong place, or the files do not end in `.md` | Check the path printed in the message and the file endings |
| A file is missing from the list | It is in a subfolder, starts with `_`, or is called `README.md` | Move or rename it |
| `ModuleNotFoundError: mcp.server.fastmcp` | You pasted code written for SDK version 1 | Use `from mcp.server import MCPServer` |
