# CAAI Fellows: Agentic Workflow Starter Tracks

**Center for Applied AI, Chicago Booth**

Hands-on starter material for CAAI Fellows who want agents to do real work in their studies, their recruiting, and the roles they take after Booth. Clone the repo, pick a track, and build.

**How this is meant to be used.** The fellows are the test case. First, each fellow works through the tracks and builds the real thing. Then the fellows share what they built and teach it to the school and to other MBA students, using the session material in `facilitation/`. If a step confused you, it will confuse the people you teach, so write it down and tell us.

You do not need to be an engineer. If you can write a clear document and follow numbered steps in a terminal, you can do every track here. Where code appears, each line is explained.

## The three tracks

| Track | What you build | Time | Start here if |
|---|---|---|---|
| **[1. Agentic Operating System](tracks/01-agent-os/)** | A folder of plain text files (identity, context, skills, memory, rules) that any agent tool can read, so your setup moves with you from tool to tool | 3 hours | You are new to agents, or your AI use is still one chat at a time |
| **[2. Personal Context Engine with MCP](tracks/02-personal-context-mcp/)** | A portfolio of context files about you, served by a small program on your laptop that Claude and other AI tools can query on demand | 3 hours | You are tired of pasting your background into every chat |
| **[3. Harness Engineering](tracks/03-harness-engineering/)** | A working model of what sits between an AI model and the work it does, and an existing agent you have modified with a guard, a custom tool, and a verification loop | 3 hours | You want to judge, configure, and extend agent products, or you are tempted to build one from scratch |

**Recommended order: 1, then 2, then 3.** Each track stands on its own, and they build on each other. Track 1 gives you the files. Track 2 turns one layer of those files into a live connection. Track 3 explains and modifies the machinery that runs them.

## Get started

**1. Get the repo.**

```bash
git clone https://github.com/Center-For-p/AI-Training-Workshop-Materials.git
cd AI-Training-Workshop-Materials
```

No git yet? `SETUP.md` covers that, or use the green **Code** button on GitHub and choose **Download ZIP**.

**2. Set up your machine.** Follow [`SETUP.md`](SETUP.md). It takes about 20 minutes and installs three things: git, `uv` (which runs the Python in this repo), and an agent tool. Claude is the default, through the University of Chicago's enterprise license. Guides for OpenAI and Google tools are included in each track.

**3. Check that it worked.**

```bash
cd tracks/02-personal-context-mcp/server
uv run pytest
```

If you see `9 passed`, your machine is ready for all three tracks.

**4. Open a track's README and begin.**

## What is in the repo

```
README.md                         this page
SETUP.md                          one-time machine setup
tracks/
  01-agent-os/                    Track 1: guide, build guide, starter folder, tool guides
  02-personal-context-mcp/        Track 2: templates, interviews, MCP server, client setup
  03-harness-engineering/         Track 3: anatomy, reference table, setup guides, exercise
facilitation/                     Session scripts, handouts, and rubrics for teaching the tracks to others
```

## Ground rules for working with agents

These apply in every track.

- **Your personal files stay out of this repo.** Build your Agent OS and your context portfolio in folders outside it, so you cannot publish them by accident.
- **Start read-only.** Let an agent read before you let it write, and let it draft before you let it send.
- **Ask before connecting Booth or employer systems.** University and company accounts have their own rules. Check with IT first.
- **Check the course policy before using an agent on graded work.**
- **Nothing here sends anything on your behalf.** Every starter file is set up so that agents draft and you decide.

## How current is this?

Agent tools change weekly. Every guide that depends on a product's menus, commands, or versions carries the date it was last checked (**2026-12-08** or **2026-12-09** for this release) and links to the source. If a step does not match what you see on screen, the product has probably changed. Tell us and we will update it.

Three changes since the first draft of these materials that you may run into elsewhere:

- **Cursor is now called Grok Build.** Older tutorials use the old name.
- **ChatGPT's custom GPTs are being retired** in favor of plugins and Projects.
- **The MCP Python toolkit renamed its main class** from `FastMCP` to `MCPServer`. Older code samples fail with an import error.

## Sources and credits

- Track 1 follows Nufar Gaspar's [Build Your Agent Operating System](https://nufargaspar.com/writing/build-your-agent-operating-system).
- Track 2 adapts Nathaniel Whittemore's [Personal Context Portfolio](https://github.com/nlwhittemore/personal-context-portfolio) (MIT license) and uses the official [Model Context Protocol](https://modelcontextprotocol.io) Python SDK.
- Track 3 draws on work by Birgitta Böckeler, Addy Osmani, Vivek Trivedy, and Marco Rizzi, cited in the track README.

## Questions and fixes

Open an issue on this repository, or contact the Center for Applied AI.
