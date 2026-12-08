# Setup guide: LangGraph

LangGraph lets you draw an agent's workflow as a graph: boxes for steps, arrows for what happens next. It suits processes with a fixed shape, such as "research, then draft, then wait for a person to approve, then send." Its strength is that a run can pause, save its state, and resume later.

*Checked against the project's documentation and package registry on 2026-12-08. `langgraph` 1.2.x, MIT license.*

## When to pick it

Pick LangGraph when you know the steps in advance and need control over the order. If you want an agent that decides its own steps, a ready-made harness or LangChain's `create_agent` is less work.

## Install

```bash
uv init my-graph && cd my-graph
uv add langgraph
```

## Smallest working example

From the official documentation. It uses a stand-in for the model, so it runs without an API key.

```python
from langgraph.graph import StateGraph, MessagesState, START, END

def mock_llm(state: MessagesState):
    return {"messages": [{"role": "ai", "content": "hello world"}]}

graph = StateGraph(MessagesState)
graph.add_node(mock_llm)
graph.add_edge(START, "mock_llm")
graph.add_edge("mock_llm", END)
graph = graph.compile()

graph.invoke({"messages": [{"role": "user", "content": "hi!"}]})
```

How to read it: `add_node` adds a step. `add_edge` draws an arrow. `START` and `END` are the entry and exit. `compile()` turns the drawing into something you can run.

## Where the six parts live

| Part | In LangGraph |
|---|---|
| Tool loop | You draw it. A loop is an arrow that points back to an earlier step. |
| Tools | Any Python function, used as a step or handed to a model |
| Context | The "state" object passed from step to step. You decide what is in it. |
| Permissions | `interrupt()` pauses a step until a person responds |
| Verification | A step that checks the previous step's output, with an arrow back if it fails |
| State | Checkpointers save the state after each step, so a run survives a restart |

Notice that with LangGraph, verification and permissions are things you place on the diagram. In Claude Code they are settings. That is the trade: more control, more to build.

## A human approval step

`interrupt()` stops the graph and waits. It needs a checkpointer, so the paused run has somewhere to live.

```python
from langgraph.types import interrupt

def approval_node(state):
    # Pause and ask for approval
    approved = interrupt("Do you approve this action?")

    # When you resume, Command(resume=...) returns that value here
    return {"approved": approved}
```

```python
from langgraph.checkpoint.memory import InMemorySaver

graph = builder.compile(checkpointer=InMemorySaver())
```

The in-memory saver is for learning. The documentation says to use a database-backed checkpointer for anything real.

## The shortcut: `create_agent`

If you want a standard tool loop without drawing it, LangChain provides one. From the official documentation (it needs a model API key, and the model name shown is the one the docs printed on the date above, so check for the current one):

```python
# uv add langchain "langchain[openai]"
from langchain.agents import create_agent

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

agent = create_agent(
    model="openai:gpt-6.1-sol",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]}
)
print(result["messages"][-1].content_blocks)
```

## Try this

Sketch, on paper, the graph for the brief writer from the starter exercise: read data, write brief, check brief, loop back if the check fails, pause for approval, save. Count the boxes and arrows. Each one is something Claude Code's hooks gave you for a few lines of settings. Then ask what you would gain by owning the diagram.

## Sources

- [LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview) and [interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)
- [LangChain overview](https://docs.langchain.com/oss/python/langchain/overview)
