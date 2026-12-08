# Setup guide: smolagents

smolagents, from Hugging Face, is a deliberately small agent library. Its value for this track is that you can read the whole loop in one sitting. If you want to see what a harness is with nothing hidden, start here.

*Checked against the project's repository and package registry on 2026-12-08. `smolagents` 1.26.0, Apache-2.0 license. The last tagged release was in May 2026, though the repository is still active.*

## When to pick it

Pick it to learn. It is the shortest path from "what is an agent loop?" to reading one. For production work, the other harnesses in this track offer more protection.

## Install

```bash
uv init my-agent && cd my-agent
uv add "smolagents[toolkit]"
```

The example below uses Hugging Face's hosted models and needs a free Hugging Face token in the `HF_TOKEN` environment variable.

## Smallest working example

From the project's README:

```python
from smolagents import CodeAgent, WebSearchTool, InferenceClientModel

model = InferenceClientModel()
agent = CodeAgent(tools=[WebSearchTool()], model=model, stream_outputs=True)

agent.run("How many seconds would it take for a leopard at full speed to run through Pont des Arts?")
```

Watch the output as it runs. You will see the model think, write a step, get a result, and go again. That is the tool loop, printed.

## Two kinds of agent

| | `CodeAgent` | `ToolCallingAgent` |
|---|---|---|
| How it acts | Writes a short piece of Python for each step, which the harness runs | Asks for one tool at a time by name, the way most harnesses do |
| Strength | Can combine several tools in one step | Easier to inspect and restrict |
| Risk | It is running code the model wrote | Lower |

That risk is the reason to read the next section.

## Where the six parts live

| Part | In smolagents |
|---|---|
| Tool loop | `agent.run(...)`. Readable in the source. |
| Tools | Functions marked with `@tool`, or built-in ones such as `WebSearchTool` |
| Context | The task, plus a step-by-step memory the agent keeps during a run |
| Permissions | None built in for approving individual actions |
| Verification | You choose where model-written code runs: locally, or in a sandbox |
| State | The run's step memory |

## Sandboxing matters here

A `CodeAgent` runs code the model wrote. The project's own README warns that the built-in local executor **is not a security sandbox**. For anything beyond a toy example, run the code somewhere isolated by setting `executor_type` to one of the supported sandboxes (`"docker"`, `"e2b"`, `"modal"`, or `"blaxel"`).

This is the clearest lesson in the track about why permissions and isolation are part of a harness and not an afterthought. A minimal loop is easy to write. A loop you would trust with your laptop is not.

## Try this

1. Run the example and count the loop's turns.
2. Open the library's source for `CodeAgent` on GitHub and find the loop. Find the line that decides the run is over.
3. Now list what this loop does not do that Claude Code does: ask permission, limit which files it touches, check its own work, resume after a crash. That list is the gap between "it is only a loop" and a harness you can rely on.

## Sources

- [smolagents repository](https://github.com/huggingface/smolagents) and [documentation](https://huggingface.co/docs/smolagents)
