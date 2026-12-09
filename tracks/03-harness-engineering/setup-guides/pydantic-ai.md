# Setup guide: PydanticAI

PydanticAI is a Python library for building agents whose answers must come back in a declared shape. You say "the answer is a label and a score between -1 and 1," and the library checks every response against that, asking the model to try again when it does not fit.

*Checked against the project's repository and package registry on 2026-12-08. `pydantic-ai` 2.x, MIT license, Python 3.11 or later.*

## When to pick it

Pick it when the output feeds another program, a spreadsheet, or a database, and "mostly right" is not good enough. Its verification is built into the type of the answer.

## Install

It works with several model providers. The example below uses OpenAI and needs `OPENAI_API_KEY` set.

```bash
uv init my-agent && cd my-agent
uv add pydantic-ai
```

## Smallest working example

From the project's README. The model name shown is the one the docs printed on the date above, so check for the current one.

```python
from typing import Literal

from pydantic import BaseModel, Field

from pydantic_ai import Agent, RunContext


class Sentiment(BaseModel):
    label: Literal['positive', 'negative', 'neutral']
    score: float = Field(ge=-1, le=1)


agent = Agent('openai:gpt-6.1-sol', output_type=Sentiment)


@agent.tool
def recent_reviews(ctx: RunContext, product: str) -> list[str]:
    """Fetch recent review snippets for a product."""
    return ['The new release fixed everything I complained about!']


result = agent.run_sync('How are people feeling about the Extract app?')
print(result.output)
#> label='positive' score=0.9
```

How to read it:

- `class Sentiment` declares the shape of a valid answer: a label that must be one of three words, and a score that must fall between -1 and 1.
- `output_type=Sentiment` tells the agent every answer must fit that shape.
- `@agent.tool` gives the agent a function it can call.

If the model answers with a score of 3, the library rejects it and asks again. You did not write that check. You declared the rule and the library enforces it.

## Where the six parts live

| Part | In PydanticAI |
|---|---|
| Tool loop | `agent.run_sync(...)` |
| Tools | Functions marked `@agent.tool` or `@agent.tool_plain` |
| Context | The agent's instructions, plus a `RunContext` object for passing in your own data |
| Permissions | `requires_approval=True` on a tool defers the call until a person approves |
| Verification | Output validation against the declared type, with automatic retry |
| State | Message history you pass between runs |

## Try this

Rewrite the starter exercise's brief as a declared type: a `bottom_line` of at most 50 words, a list of `risks` with at least two items, and a list of `sources` that cannot be empty. Compare that to `tools/check_brief.py`. Both enforce the same rules. One checks after the file is written and sends the agent back. The other makes an invalid brief impossible to return. Which failure would you rather debug?

## Sources

- [PydanticAI documentation](https://ai.pydantic.dev) and [repository](https://github.com/pydantic/pydantic-ai)
