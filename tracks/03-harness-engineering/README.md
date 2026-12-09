# Track 3: Harness Engineering

**Time:** about 3 hours. **You will leave with:** a working picture of what sits between a model and the work it does, a way to decide whether to reuse a harness or build one, and a harness you have modified yourself.

## The core principle

> Start by reusing or modifying an existing harness to learn the mechanics (tool loops, context management, permissions, verification) before you write a custom one from scratch.

Most people who decide to "build an agent" start by writing a loop that calls a model. Two weeks later they have rebuilt, badly, what an existing harness gave them on day one, and they still have not learned what their agent needs. This track goes the other way. You take a mature harness apart, change it, and only then ask whether you need your own.

## What a harness is

```
agent = model + harness
```

The model produces text. Everything else is the harness: the program that sends the model a request, reads what comes back, runs the tools the model asks for, decides what the model is allowed to do, and checks the result. Claude Code, Codex, and Grok Build are harnesses. So are the libraries developers use to build their own.

The evidence that the harness matters as much as the model is concrete. In February 2026, a LangChain team moved a coding agent from the Top 30 to the Top 5 on the Terminal Bench 2.0 benchmark, from 52.8% to 66.5%, by changing only the harness. The model stayed the same.

## Anatomy of a harness

Every harness, from a 50 line script to Claude Code, has the same six parts. Learn to find them and you can read any agent product.

| Part | What it does | The question to ask of any harness | In Claude Code |
|---|---|---|---|
| **1. The tool loop** | Sends the conversation to the model. If the model asks for a tool, runs it, adds the result, and asks again. Stops when the model answers without asking for a tool. | What ends the loop? Is there a limit on turns or cost? | Built in. You do not write it. |
| **2. Tools** | The actions the model can request: read a file, search the web, query a database, send a message. | Which tools exist? How do I add one? | Built-in file and shell tools, plus anything you add through MCP |
| **3. Context management** | Decides what the model sees on each turn: instructions, files, history, memory. Trims or summarizes when the conversation gets long. | What is loaded at the start? What happens when the context fills up? | `CLAUDE.md` or `AGENTS.md`, skills loaded on demand, automatic compaction |
| **4. Permissions** | Decides which tool calls run freely, which need a person's approval, and which are forbidden. | What can it do without asking me? | Permission modes, plus allow and deny rules in `settings.json` |
| **5. Verification** | Checks the work: tests, checkers, a second model as reviewer, a person signing off. Feeds failures back into the loop. | How does it know it is done, and done correctly? | Hooks that run your own checks and return the result to the model |
| **6. State and memory** | What survives a single run: saved sessions, checkpoints, memory files, logs. | Can I pause and resume? Can I see what it did? | Session history, memory files, transcripts |

### The loop, in plain language

```
1. Send the model: instructions + conversation so far + the list of tools.
2. The model replies with either an answer or a request to use a tool.
3. If it is an answer: stop.
4. If it is a tool request:
      check permissions  ->  run the tool  ->  run any checks
      add the result to the conversation
      go to step 1.
```

That is the whole mechanism. Everything interesting about a harness is a decision about one of those steps.

### Two kinds of control

- **Guides act before the model does** (feedforward): `AGENTS.md`, skills, task templates. They raise the odds of a good first attempt. The model can ignore them.
- **Sensors act after** (feedback): tests, checkers, reviewers, hooks. They catch what the guides missed. The good ones are plain code, so the model cannot argue with them.

You need both. Guides alone repeat the same mistakes. Sensors alone get there eventually, after wasted effort and sometimes after damage.

## Reuse, modify, or build custom

Work down the list and stop at the first level that does the job.

| Level | What you do | Effort | You control | Choose it when |
|---|---|---|---|---|
| **1. Reuse** | Use an existing harness as it ships | Minutes | Your instructions and your prompts | You are exploring, or the task is one the harness was built for |
| **2. Configure** | Add instruction files, skills, tools (MCP), permission rules, hooks | Hours | What it knows, what it can reach, what it may do, how it checks itself | You have a repeated workflow with known failure modes. **Most real work stops here.** |
| **3. Extend** | Drive a harness from your own code through its SDK | Days | When it runs, what it runs on, where the output goes | You need it inside a product, on a schedule, or across many inputs |
| **4. Build custom** | Write your own loop on a model API or an orchestration library | Weeks, then upkeep | Everything | The loop itself is your product, or no existing harness fits your constraints |

### Decision questions

Answer these in order. The first "yes" is your level.

1. **Can an existing harness do the task today if I just ask well?** Reuse it. Spend your time on the instructions.
2. **Does it fail in ways I can name?** Wrong files touched, missing checks, no access to my data. Configure it. Each named failure maps to a rule, a tool, or a hook.
3. **Do I need it to run without me, or inside something else?** Extend it through its SDK. You keep the loop, the tools, and the permission system, and write only the part that is yours.
4. **Have I hit a wall that configuration and the SDK cannot get past?** Only now consider building.

### Legitimate reasons to build custom

- You need a control flow that existing harnesses do not offer, such as a fixed multi-step process with approvals that must survive a restart.
- You must run on infrastructure or models that existing harnesses do not support.
- The harness is the product you are selling.
- A regulator or a client needs you to account for every line of the loop.

### Reasons that feel legitimate and are not

- "I want to understand how it works." Read and modify one first. You will learn faster.
- "Existing tools are too general." Configure before you conclude that.
- "We will need flexibility later." You will know what flexibility you need after you have run into the limits.
- "It is only a loop." The loop is 30 lines. Permissions, context limits, error recovery, and verification are the other several thousand.

### What "from scratch" costs

Before you build, price these in. Each is something an existing harness already handles.

- Retrying when a tool or the model fails midway
- Keeping the conversation within the model's context limit without losing what matters
- A permission system someone will trust with real data
- Stopping runaway loops and runaway cost
- Recording what happened so you can debug it
- Keeping up as models and tool protocols change

## What is in this track

```
03-harness-engineering/
  README.md               this page
  harness-reference.md    comparison table of harnesses you can inspect and build on
  setup-guides/           a short, checked setup guide for each one
  starter-exercise/       hands-on: add a guard, a tool, and a verification loop
  build-guide.md          the longer build: put a harness around a project of your own
  starter-files/          AGENTS.md template, task template, verification script
  examples/               a sample AGENTS.md, a sample checker, a completed task
  exercises/              failure taxonomy and harness design worksheets
```

## Suggested path

1. Read this page (20 minutes).
2. Do `starter-exercise/` (60 to 75 minutes). This is the core of the track.
3. Skim `harness-reference.md` and open the setup guide for one harness other than Claude Code (20 minutes). Find its six parts.
4. Do `exercises/failure-taxonomy-exercise.md` using a real failure from the starter exercise or your own use (20 minutes).
5. If you have a project of your own, work through `build-guide.md`.

## Ideas worth keeping

- **The ratchet.** Treat every agent mistake as a permanent signal. Do not just retry. Change the harness so that mistake cannot recur, and write down why. Every rule in a good `AGENTS.md` traces to something that went wrong.
- **Review the plan before the work.** Ask the agent what it intends to change before it changes anything. A wrong plan costs a minute to correct. Wrong work costs an afternoon.
- **Write error messages for the agent.** A sensor's message should state the rule, the violation, and the fix. The agent reads it and acts on it.
- **Build to remove.** Some rules exist only because today's models need them. As models improve, delete those. Keep the ones that encode what you and your organization require.

## Sources

- Birgitta Böckeler, [Harness Engineering for Coding Agent Users](https://martinfowler.com/articles/harness-engineering.html). Guides and sensors, and the layering of a user's harness on a tool's built-in one.
- Addy Osmani, [Agent Harness Engineering](https://addyosmani.com/blog/agent-harness-engineering/). Treating every agent mistake as a permanent signal, and removing harness components once a model no longer needs them.
- Vivek Trivedy, [The Anatomy of an Agent Harness](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness) and [Improving Deep Agents with Harness Engineering](https://www.langchain.com/blog/improving-deep-agents-with-harness-engineering) (LangChain). The equation, and the Terminal Bench 2.0 result.
- Marco Rizzi, [Structured Workflows for AI-Assisted Development](https://developers.redhat.com/articles/2026/04/07/harness-engineering-structured-workflows-ai-assisted-development) (Red Hat). The impact map and the two phase workflow.
