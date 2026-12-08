# Setup guide: Claude Code and the Claude Agent SDK

These are the same harness in two forms. **Claude Code** is the finished product you configure. The **Claude Agent SDK** lets your own code drive that same loop, with the same tools and permission system.

*Checked against Anthropic's documentation on 2026-12-08. Claude Code 2.1.x, `claude-agent-sdk` 0.2.x (Python).*

## Claude Code

### Install

The native installer is the recommended route. It needs a paid Claude plan or an API account.

```bash
# macOS, Linux, WSL
curl -fsSL https://claude.ai/install.sh | bash

# Windows PowerShell
irm https://claude.ai/install.ps1 | iex
```

Then open a terminal in any folder and run `claude`.

### Where the six parts live

| Part | Where to find it | What you edit |
|---|---|---|
| Tool loop | Built in | Nothing |
| Tools | Built-in file, search, and shell tools. More through MCP. | `.mcp.json`, or `claude mcp add` |
| Context | `CLAUDE.md` or `AGENTS.md`, plus skills loaded when relevant | Those files, and `.claude/skills/<name>/SKILL.md` |
| Permissions | Permission modes, and allow and deny rules | `.claude/settings.json` |
| Verification | Hooks | `.claude/settings.json`, plus your own check scripts |
| State | Session history, memory files | `/resume` to pick up an earlier session |

### Permission rules

Rules take the form `Tool` or `Tool(specifier)`. Deny rules are checked first, then ask, then allow.

```json
{
  "permissions": {
    "allow": [
      "Bash(npm run *)",
      "Bash(git commit *)"
    ],
    "deny": [
      "Bash(git push *)"
    ]
  }
}
```

Permission modes set the default posture: `default` asks before edits and commands, `acceptEdits` allows file edits without asking, `plan` lets the agent read and propose but not change anything. Start in `default`. Use `plan` when you want to review an approach before any work happens.

### Hooks

A hook runs your command at a fixed point in the loop. The two you will use most:

| Event | When it runs | What exit code 2 does |
|---|---|---|
| `PreToolUse` | Just before a tool call | Blocks the call. Your error message is shown to the model as the reason. |
| `PostToolUse` | Just after a tool call | Cannot undo the call. Your error message is shown to the model so it can fix the result. |

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command", "command": "/path/to/lint-check.sh" }
        ]
      }
    ]
  }
}
```

The hook receives a JSON description of the event on standard input, including `tool_name` and `tool_input`. The starter exercise has two working examples with every line explained.

### Subagents

A subagent is a second agent with its own instructions and a narrower set of tools, defined in a markdown file under `.claude/agents/`. A reviewer that can read but not edit is the classic use.

```markdown
---
name: code-reviewer
description: Reviews code for quality and best practices
tools: Read, Glob, Grep
model: sonnet
---

You are a code reviewer. When invoked, analyze the code and provide
specific, actionable feedback on quality, security, and best practices.
```

## Claude Agent SDK

Reach for the SDK at level 3, when you want the harness you configured to run from a script: on a schedule, over a list of inputs, or inside another program.

### Install

It needs an Anthropic API key in the `ANTHROPIC_API_KEY` environment variable, and usage is billed to that key.

```bash
uv init my-agent && cd my-agent
uv add claude-agent-sdk
```

### Smallest working example

From the official quickstart:

```python
import asyncio
from claude_agent_sdk import query, ClaudeAgentOptions, AssistantMessage, ResultMessage


async def main():
    # Agentic loop: streams messages as Claude works
    async for message in query(
        prompt="Review utils.py for bugs that would cause crashes. Fix any issues you find.",
        options=ClaudeAgentOptions(
            allowed_tools=["Read", "Glob"],  # Auto-approve these tools
            permission_mode="acceptEdits",  # Auto-approve file edits
        ),
    ):
        # Print human-readable output
        if isinstance(message, AssistantMessage):
            for block in message.content:
                if hasattr(block, "text"):
                    print(block.text)  # Claude's reasoning
                elif hasattr(block, "name"):
                    print(f"Tool: {block.name}")  # Tool being called
        elif isinstance(message, ResultMessage):
            print(f"Done: {message.subtype}")  # Final result


asyncio.run(main())
```

Read it against the six parts. `query()` is the tool loop. `allowed_tools` and `permission_mode` are permissions. You did not write a loop, a file reader, or an approval system.

### Adding a tool

Write a function, mark it with `@tool`, wrap it in an in-process server, and name it in the options.

```python
from claude_agent_sdk import tool, create_sdk_mcp_server, ClaudeAgentOptions


@tool("get_temperature", "Get the current temperature at a location", {"latitude": float, "longitude": float})
async def get_temperature(args):
    return {"content": [{"type": "text", "text": "..."}]}


weather_server = create_sdk_mcp_server(name="weather", version="1.0.0", tools=[get_temperature])

options = ClaudeAgentOptions(
    mcp_servers={"weather": weather_server},
    allowed_tools=["mcp__weather__get_temperature"],
)
```

### Try this

Take the starter exercise's folder and write a ten line script that asks the agent for a brief on each of the six companies in turn. Your hooks and `AGENTS.md` still apply, because the SDK runs the same harness. That is the difference between level 2 and level 3: same controls, now without you typing.

## Sources

- [Claude Code documentation](https://code.claude.com/docs): setup, hooks, permissions, skills, subagents
- [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview) and quickstart
