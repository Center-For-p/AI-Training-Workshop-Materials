# Track 1: Agentic Operating System

**Time:** about 3 hours for a working first version. **You will leave with:** a folder of plain text files that any agent tool can read, holding who you are, what you know, how you work, and what your agent may and may not do.

## The idea

Agent tools change every few weeks, and they keep converging on the same abilities. What does not change is that every one of them starts by reading text files that say who you are, what you know, what you can do, what you remember, and what you can reach. The file is called `CLAUDE.md` in Claude Code and `AGENTS.md` in Codex, Grok Build, Cline and most others. Different names, same idea.

So the work worth doing is the layer underneath the tool. Nufar Gaspar calls it an Agent Operating System: a small set of files you build once, keep current, and carry from tool to tool. When you switch tools, you point the new one at the same folder.

> "Your system is portable. The tools are disposable."
> Nufar Gaspar, [Build Your Agent Operating System](https://nufargaspar.com/writing/build-your-agent-operating-system)

The second payoff is compounding. Your first agent is slow to build because you are building the agent and the operating system together. The second one inherits your identity, context and voice, and only needs a job description and a few skills.

## The seven layers

| Layer | The question it answers | In the starter folder |
|---|---|---|
| 1. Identity | Who are you, and what rules get enforced every time? | `AGENTS.md`, `identity/identity.md` |
| 2. Context | What do you know that the internet does not? | `context/` |
| 3. Skills | How do you work, as reusable instructions? | `skills/` |
| 4. Memory | What persists across sessions? | `memory/` |
| 5. Connections | What real systems can your agent reach? | `connections/` |
| 6. Verification and Improvement | How do you know it is trustworthy, and getting better? | `verification/` |
| 7. Automations | What runs when you are asleep? | `automations/`, `logs/` |

Build them in order. Layers 1 to 3 give you a useful agent in one sitting. Layers 4 to 6 make it trustworthy. Layer 7 comes last, and only for work you have already run by hand enough times to trust.

## What it looks like for an MBA

The source article builds a Chief of Staff agent for a working executive. Your weeks look different, so the starter is organized around the four kinds of work that fill an MBA calendar.

| Workflow | What you do every week | The skill in `starter/skills/` | Context it draws on |
|---|---|---|---|
| **Research** | Size up a company, an industry, or a role before you spend time on it | `company-research-brief` | Your career thesis and target list |
| **Recruiting** | Prepare for coffee chats and interviews, follow up, track commitments | `coffee-chat-prep` | Stakeholders, your story, past conversations in memory |
| **Synthesis** | Turn a case, a paper, or a stack of notes into a position you can defend | `reading-synthesis` | Course context, your point of view |
| **Execution** | Decide what matters this week and close open loops | `weekly-review` | Priorities, the decision log, last week's review |

One identity file, one set of context files, and four skills cover most of a week. That is the whole point of the layering: each new skill is cheap because the bottom of the stack already exists.

## How to build it

Do not write these files from a blank page. The method is the same for every layer.

1. **Brain dump.** Talk for two minutes, out loud if your tool takes voice.
2. **Let the AI interview you.** `starter/prompts/interview-me.md` has a prompt for each layer.
3. **The AI drafts. You edit.**
4. **Ship a version that is 70% right.**
5. **Patch it** over the next three weeks as you notice gaps.

## Start here

1. Finish the root `SETUP.md`.
2. Copy the starter to a folder of your own, outside this repo:

   ```bash
   # macOS
   cp -r tracks/01-agent-os/starter ~/my-agentos

   # Windows PowerShell
   Copy-Item -Recurse tracks\01-agent-os\starter $HOME\my-agentos
   ```

3. Open `build-guide.md` and work through the checkpoints.
4. Read your tool's page in `tool-guides/` to see how to point it at the folder.

## What is in this track

```
01-agent-os/
  README.md              this page
  build-guide.md         six checkpoints, with a test at the end of each
  starter/               the folder you copy and make your own
  examples/              a filled-in Chief of Staff identity and skill
  exercises/             a worksheet for mapping your work to the layers
  tool-guides/           Claude (the default), ChatGPT, Gemini, OpenClaw, Hermes Agent, and other tools that read AGENTS.md
```

## Rules of thumb from the source

- **Context:** three to five files, one page each, one topic each, dated. Every time you re-explain something to AI, it belongs in a context file.
- **Skills:** ship a rough one, use it for a week, patch what is off.
- **Memory:** agents remember some things on their own and miss the important ones. Tell your agent what to remember: decisions, changed priorities, what you learned at the end of a long session.
- **Connections:** start read-only. Reading your calendar comes weeks before sending email. Ask Booth IT before you connect any university or employer system.
- **Verification:** three to five checks per job, under a minute to run.
- **Shelf life:** without a regular audit, the system goes stale in about eight weeks.
- **Automations:** only automate what you have run by hand enough to trust, start with drafts for your review, and always keep a log.

## How this track connects to the others

- **Track 2** replaces the hand-loaded `context/` folder with a server that any agent can query. Do Track 1 first if you are new to this.
- **Track 3** explains the machinery your tool wraps around these files (tool loops, permissions, hooks) and has you modify it.

## Sources

- Nufar Gaspar, [Build Your Agent Operating System](https://nufargaspar.com/writing/build-your-agent-operating-system). The seven layers, the build method, and the rules of thumb above come from this article.
- [AGENTS.md](https://agents.md), the open format for agent instructions, stewarded by the Agentic AI Foundation under the Linux Foundation.
- [Agent Skills](https://agentskills.io), the open format the `skills/` folder follows.
