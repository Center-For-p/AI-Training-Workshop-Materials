# Harness reference

Harnesses you can inspect, configure, and build on. Versions, licenses, and install commands were checked against each project's own repository, documentation, and package registry on **2026-12-08** (Gemini CLI, OpenClaw, and Hermes Agent on **2026-12-09**). This field moves weekly, so check the linked source before you rely on a detail.

## Two families

**Ready-made agents** are finished products with a loop, tools, and permissions already built. You configure them. Start here.

**Agent libraries** are building blocks for developers writing their own agent in Python or TypeScript. You write code that uses them. Come here when configuration runs out.

## Ready-made agents (levels 1 and 2: reuse and configure)

| Harness | Maker and license | What it is | Add a tool | Permissions | Hooks and verification | Reads `AGENTS.md`? | Good first use |
|---|---|---|---|---|---|---|---|
| **[Claude Code](https://code.claude.com/docs)** | Anthropic. Proprietary. | Terminal and desktop agent that works on the files in a folder | MCP servers, skills | Permission modes plus allow and deny rules in `settings.json` | Hooks at many points in the loop, including before and after each tool call | Yes, when no `CLAUDE.md` is present | The starter exercise in this track |
| **[Codex](https://github.com/openai/codex)** | OpenAI. Apache-2.0. | Terminal agent, open source, written in Rust | MCP servers | Approval policies and sandbox modes in `~/.codex/config.toml` | Sandboxing, optional reviewer for approvals | Yes, natively | Comparing a second harness on the same task |
| **[Gemini CLI](https://github.com/google-gemini/gemini-cli)** | Google. Apache-2.0. | Terminal agent, open source | MCP servers, skills | Asks before a tool call unless you mark the server as trusted. Will not save project settings in a folder you have not marked as trusted. | Hooks in `settings.json`, including `BeforeTool` and `AfterTool`. Exit code 2 blocks the action. | Not by default. It reads `GEMINI.md` unless you set `context.fileName`. | Rebuilding the starter exercise's guard in a second harness |
| **[OpenClaw](https://github.com/openclaw/openclaw)** | OpenClaw Foundation. MIT. | Personal agent that stays running on your computer and can take messages from chat apps. Works with many model providers. | MCP servers, skills | Sandboxing is off by default, so tools run on your machine until you configure it | Plugin hooks, including one before each tool call that can block it. Writing one takes code. | Yes, from its workspace folder | Seeing a harness built around identity and memory files |
| **[Hermes Agent](https://github.com/NousResearch/hermes-agent)** | Nous Research. MIT. | Personal agent for the terminal and chat apps that keeps its own memory and skills. Works with many model providers. | MCP servers, skills | Asks before commands it judges dangerous. The mode can be changed in its settings file. | Container options for isolating commands | Yes, from the folder you start it in | Comparing how a second harness handles approvals and memory |
| **[Cline](https://github.com/cline/cline)** | Cline. Apache-2.0. | Open source agent for VS Code, JetBrains, the terminal, and desktop | MCP servers | Human approval by default, with per-action auto-approve switches | Plan and Act modes, checkpoints for rollback | Yes | Reading an open source harness's code |
| **[OpenHands](https://github.com/OpenHands/OpenHands)** | OpenHands. MIT. | Self-hosted control center for coding agents, plus an SDK | MCP, skills, plugins | Action confirmation policy | Runs agents in isolated environments | Not confirmed | Seeing how a team runs many agents |
| **[Grok Build](https://docs.grok.com/build)** (formerly Cursor) | Proprietary. | Code editor with a built-in agent | MCP servers | Run modes: auto-review, allowlist, run everything | Project rules in `.cursor/rules/` | Yes | If you already use it |

## Agent libraries (levels 3 and 4: extend and build)

| Library | Maker and license | Language | What it gives you | Add a tool | Human approval | Verification | Good first use |
|---|---|---|---|---|---|---|---|
| **[Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview)** | Anthropic. MIT (SDK code). | Python, TypeScript | The Claude Code loop, tools, and permission system, driven from your code | `@tool` function wrapped in an in-process MCP server | Permission modes, allowed and disallowed tool lists, an approval callback | Hooks as code callbacks | Level 3: run the harness you already configured on a schedule |
| **[OpenAI Agents SDK](https://openai.github.io/openai-agents-python/)** | OpenAI. MIT. | Python, TypeScript | A small agent loop with handoffs between agents, sessions, and tracing | A decorated Python function | `needs_approval` pauses the run until you approve or reject | Input, output, and tool guardrails | A multi-agent handoff in few lines |
| **[LangGraph](https://docs.langchain.com/oss/python/langgraph/overview)** | LangChain. MIT. | Python, TypeScript | An orchestration runtime: you draw the workflow as a graph of steps, with saved state | Any function, as a node or a tool | `interrupt()` pauses a step and resumes later | Checkpointing, so a run can stop and restart | A fixed process with an approval step |
| **[PydanticAI](https://ai.pydantic.dev)** | Pydantic. MIT. | Python | Agents whose outputs are checked against a declared structure | `@agent.tool` | `requires_approval=True` on a tool | Output validation with automatic retry | Getting structured data out of a model reliably |
| **[smolagents](https://github.com/huggingface/smolagents)** | Hugging Face. Apache-2.0. | Python | A minimal loop, short enough to read in one sitting | `@tool` function | None built in | Sandboxed code execution options | Reading a whole harness end to end |

### How the LangChain pieces fit together

Three names from one company cause confusion, so here they are in the makers' own terms:

- **LangGraph** is the orchestration runtime: durable execution, streaming, human-in-the-loop, persistence. It does not require LangChain.
- **LangChain** is the agent framework. Its `create_agent` function gives you a standard tool loop in a few lines.
- **Deep Agents** is an agent harness built on LangGraph, with planning, subagents, file tools, and context management included.

For this track, treat LangGraph as "build custom, with help" and Deep Agents as "reuse."

## Also worth knowing

| Name | One line |
|---|---|
| [opencode](https://github.com/anomalyco/opencode) | Open source terminal agent, MIT, widely adopted |
| [Agent Development Kit](https://adk.dev/) | Google's open source library for building agents in Python, TypeScript, Go, Java, and Kotlin |

## Shared standards

These are why skills and configuration carry between harnesses. Learn them once.

| Standard | What it standardizes | Steward |
|---|---|---|
| **[MCP](https://modelcontextprotocol.io)** | How a harness reaches outside tools and data. Track 2 builds a server. | Open specification, originally from Anthropic |
| **[AGENTS.md](https://agents.md)** | The instruction file a harness reads first | Agentic AI Foundation, under the Linux Foundation |
| **[Agent Skills](https://agentskills.io)** | Reusable instructions in a `SKILL.md` file, loaded when relevant | Open standard, originally from Anthropic |

## Which one should I open first?

| If you want to | Open |
|---|---|
| Change how an agent behaves without writing code | Claude Code, in `starter-exercise/` |
| Read a complete, small harness | smolagents |
| Read a complete, production harness | Codex or Cline (both open source) |
| Run your configured agent from a script | Claude Agent SDK |
| Model a business process with approvals | LangGraph |
| Get reliable structured output | PydanticAI |
| Pass work between specialist agents | OpenAI Agents SDK |

## An exercise for any row

Pick one harness you have not used. In 20 minutes, using only its documentation, answer:

1. What ends its loop?
2. How do you add a tool?
3. What does it load into context at the start?
4. What can it do without asking?
5. How does it check its own work?
6. What survives when the run ends?

Those are the six parts from the track README. If you can answer them, you can evaluate any agent product a vendor shows you.
