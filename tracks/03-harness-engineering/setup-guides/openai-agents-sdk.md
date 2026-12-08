# Setup guide: OpenAI Agents SDK (and Codex)

The **OpenAI Agents SDK** is a small library for building agents in Python or TypeScript. Its distinguishing idea is the handoff: one agent passing a conversation to another that specializes. **Codex** is OpenAI's finished terminal agent, covered briefly at the end.

*Checked against the project's documentation and package registry on 2026-12-08. `openai-agents` 0.26.x (Python), MIT license.*

## Install

It needs an OpenAI API key in the `OPENAI_API_KEY` environment variable, and usage is billed to that key.

```bash
uv init my-agent && cd my-agent
uv add openai-agents
```

## Smallest working example

From the official documentation:

```python
from agents import Agent, Runner

agent = Agent(name="Assistant", instructions="You are a helpful assistant")

result = Runner.run_sync(agent, "Write a haiku about recursion in programming.")
print(result.final_output)
```

Save it as `hello.py` and run `uv run hello.py`.

## Where the six parts live

| Part | In this SDK |
|---|---|
| Tool loop | `Runner.run_sync(...)`. It keeps calling the model and running tools until there is a final answer. |
| Tools | Python functions marked with a decorator. Also hosted tools and MCP servers. |
| Context | The agent's `instructions`, plus sessions that carry history between runs |
| Permissions | `needs_approval` on a tool pauses the run for a person |
| Verification | Guardrails that check the input, the output, or a tool call, and stop the run when a check trips |
| State | Sessions, and built-in tracing you can view on the OpenAI platform |

## Adding a tool

A tool is a Python function with a description. The current documentation imports the decorator as `tool`. Older examples use `function_tool`, which still appears in the docs.

```python
from agents import Agent, Runner
from agents.decorators import tool


@tool
def company_headcount(company: str) -> str:
    """Return the employee count for a company in our data file."""
    data = {"Northlake Health": 410, "Tidewell": 165}
    return str(data.get(company, "unknown"))


agent = Agent(
    name="Research assistant",
    instructions="Answer questions about companies using the tools you have.",
    tools=[company_headcount],
)

print(Runner.run_sync(agent, "How many people work at Tidewell?").final_output)
```

The function's docstring is what the model reads to decide when to call it. The same was true of the MCP server in Track 2.

## Human approval and guardrails

- **Approval.** Mark a tool with `needs_approval=True`. The run pauses, the pending call appears in `result.interruptions`, and your code approves or rejects it before resuming.
- **Guardrails.** Functions that inspect the input, the output, or a tool call. When one trips, the run stops with an exception you can handle.

See the [human-in-the-loop](https://openai.github.io/openai-agents-python/human_in_the_loop/) and [guardrails](https://openai.github.io/openai-agents-python/guardrails/) pages for current code.

## Try this

Build two agents: a researcher with the `company_headcount` tool and a writer with none. Give a third "triage" agent both as handoffs and ask it for a two sentence summary of Tidewell. Then open the trace and find the moment of handoff. You will have seen the SDK's main idea in about 25 lines.

## Codex, briefly

Codex is to OpenAI what Claude Code is to Anthropic: a finished agent for the terminal. It is open source (Apache-2.0), which makes it a good harness to read.

```bash
npm install -g @openai/codex
cd your-folder
codex
```

| Part | In Codex |
|---|---|
| Context | Reads `AGENTS.md` natively: a global one in `~/.codex/`, then one per folder from the project root down |
| Permissions | Approval policies and sandbox modes (`read-only`, `workspace-write`, `danger-full-access`), set in `~/.codex/config.toml` |
| Tools | Built-in file and shell tools, plus MCP servers |

**Try this:** run the Track 3 starter exercise's Part 0 in Codex. It reads the same `AGENTS.md`. Note where its behavior differs from Claude Code, and work out where a guard would go.

## Sources

- [OpenAI Agents SDK documentation](https://openai.github.io/openai-agents-python/) and [repository](https://github.com/openai/openai-agents-python)
- [Codex repository](https://github.com/openai/codex)
