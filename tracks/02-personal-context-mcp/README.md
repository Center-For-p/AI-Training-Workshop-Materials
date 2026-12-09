# Track 2: Personal Context Audit and Engine with MCP

**Time:** about 3 hours across two sittings. **You will leave with:** a portfolio of context files about you, and a small server on your laptop that lets Claude and other AI tools read them on demand.

## The problem this solves

Every AI conversation starts with you explaining yourself. Your program, your background, the roles you want, the ones you have ruled out, how you like things written. You paste it, or you retype it, or you skip it and get generic advice.

A custom instruction or a system prompt helps a little, but it is one static block of text that every conversation gets whether it is relevant or not, and it lives inside one vendor's product.

A **personal context engine** takes a different approach. Your context lives in a folder of short markdown files that you own. A small server exposes that folder through the Model Context Protocol (MCP), the open standard that Claude, ChatGPT, and most agent tools use to reach outside data. When an agent needs to know your goals, it asks the server for `goals.md`. When you switch tools, you point the new one at the same server.

| | Static prompt or copy and paste | Personal context engine |
|---|---|---|
| Where your context lives | Inside each tool, separately | One folder you own |
| What the agent sees | Everything, every time | Only the files it asks for |
| Updating | Edit each tool by hand | Edit one file, every tool sees it |
| Switching tools | Start over | Point the new tool at the same server |

This is Layer 2 (Context) and Layer 5 (Connections) of the Agent OS from Track 1, built for real.

## How the track is organized

```
02-personal-context-mcp/
  interview-protocols/   Step 1, DIY path: the audit and the drafting method
  templates/             Step 1, DIY path: six templates with built-in interviews
  app-path/              Step 1, App path: an interviewer agent does the drafting
  sample-portfolio/      A fictional MBA's finished portfolio, used for testing
  server/                Step 2: the MCP server, explained line by line
  client-configs/        Step 2: connecting Claude Desktop, Claude Code, and other tools
```

---

## Step 1: Draft your context files

Pick one path. Both end with a folder of markdown files.

| | DIY path | App path |
|---|---|---|
| How it works | You run a short interview per file using our templates | An interviewer agent runs one long interview and drafts everything |
| Output | Six files tuned for MBAs, including a career thesis | Ten general purpose files |
| Time | 60 to 90 minutes | 30 to 60 minutes |
| Choose it if | You want to understand each file and control what goes in | You want a complete first draft fast |

### DIY path

1. **Audit.** Work through `interview-protocols/01-context-audit.md`. It shows you what you keep re-explaining to AI and which file each item belongs in.
2. **Draft.** Follow `interview-protocols/02-drafting-interview.md`. You paste a template into Claude (or ChatGPT or Gemini), it interviews you, it drafts the file, and you correct it.
3. **Save.** Put the finished files in a folder outside this repo, such as `~/context-portfolio/`.

The six templates:

| Template | What it captures |
|---|---|
| `bio.md` | Who you are, in half a page |
| `goals.md` | This quarter, this year, your tradeoffs, and what you are not pursuing |
| `career-thesis.md` | Your bet on where your industry is going and where you fit |
| `projects.md` | Active workstreams, status, and next steps |
| `communication-style.md` | How you write and how you want things written for you |
| `relationships.md` | The people who shape your work and what they need |

Look at `sample-portfolio/` to see what finished files look like.

### App path

Follow `app-path/README.md`. You load a published interviewer prompt into a Claude Project, a ChatGPT Project, or Claude Code, and answer its questions. Then add a career thesis using our template.

### Before you go on

Whichever path you took, run these checks on every file.

- [ ] One page or less
- [ ] A "Last updated" date at the top
- [ ] Specific enough that it could not describe a classmate
- [ ] Nothing you would not hand to a trusted mentor (move the rest to a `private/` subfolder)
- [ ] No passwords, ID numbers, account details, or anything under NDA

---

## Step 2: Deploy your portfolio as an MCP server

### 2a. Run the server with the sample portfolio

Do this first with the fictional sample files, so that if something fails you know it is setup and not your content.

You need `uv` installed (see the root `SETUP.md`). Then:

```bash
cd tracks/02-personal-context-mcp/server
uv run pytest
```

You should see `9 passed`. That one command installed everything the server needs and confirmed it works on your machine.

### 2b. Understand what you just ran

Read `server/README.md`. It walks through `server.py` section by section in plain language, and explains what professional engineers use for the same job and how this starter differs.

### 2c. Connect an AI tool

| Tool | Guide | Difficulty |
|---|---|---|
| Claude Desktop | `client-configs/claude-desktop.md` | Easy. Edit one settings file. |
| Claude Code | `client-configs/claude-code.md` | Easy. One command. |
| Codex (OpenAI) | `client-configs/codex.md` | Easy. One command. Needs your own OpenAI account. |
| Gemini CLI (Google) | `client-configs/gemini-cli.md` | Easy. One command. Read the access note first. |
| OpenClaw or Hermes Agent | `client-configs/openclaw-and-hermes.md` | Moderate. Not tested by CAAI. Read the safety note first. |
| ChatGPT | `client-configs/chatgpt.md` | Harder. Needs a paid workspace plan and a tunnel. Read the guide before you decide. |

Start with Claude Desktop or Claude Code. Both run the server privately on your laptop, and both are covered by the University's Claude license. Codex and Gemini CLI also run it privately on your laptop.

### 2d. Switch to your own portfolio

Each client guide shows where to set `PORTFOLIO_DIR`, the one setting that tells the server which folder to read. Point it at your own folder and restart the AI tool.

### 2e. Test it

Open a new chat in the connected tool and try these.

```text
What context files do you have about me?
```

```text
Using my context, which three of these roles fit me best and why?
[paste three job descriptions]
```

```text
Draft a cold outreach note to an alum at [company]. Use my communication
style and my career thesis. Do not send anything.
```

A good sign: the agent reads two or three files, not all of them, and its answer uses details you never typed in the chat.

---

## Keep it alive

A stale portfolio gives agents confident, wrong context, which is worse than none.

- **Every time you re-explain something to AI,** add it to the right file.
- **Every six weeks,** reread `projects.md` and `goals.md`.
- **Every quarter,** reread `career-thesis.md` and ask whether anything changed your mind.
- **Ask the agent to help:** `Read my context files and tell me what looks out of date or contradicts what I have said in this conversation.`

## Where this goes next

- **Track 1** uses this portfolio as its Context layer.
- **Track 3** connects this server to an agent as a custom tool in the starter exercise.
- **Stretch:** add a fourth tool to `server.py`. A good first one is `get_stale_files`, which lists files not updated in 45 days.

## Sources

- [Personal Context Portfolio](https://github.com/nlwhittemore/personal-context-portfolio) by Nathaniel Whittemore (MIT license). Our templates adapt its interview pattern, and the App path uses its interviewer prompt.
- [Model Context Protocol](https://modelcontextprotocol.io) documentation and the official [Python SDK](https://github.com/modelcontextprotocol/python-sdk).
