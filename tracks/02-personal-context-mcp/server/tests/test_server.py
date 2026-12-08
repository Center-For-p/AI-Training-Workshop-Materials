"""
Automated checks for the Personal Context Engine.

Run them from the server folder with:

    uv run pytest

Each test connects to the server the same way an AI tool would, asks it to do
something, and checks the answer. If you change server.py and a test fails,
the failure message tells you what stopped working.
"""

import asyncio
import importlib
import sys
from pathlib import Path

import pytest
from mcp import Client

SERVER_FOLDER = Path(__file__).parent.parent
sys.path.insert(0, str(SERVER_FOLDER))


@pytest.fixture
def server(tmp_path, monkeypatch):
    """Build a throwaway portfolio folder and point the server at it."""
    (tmp_path / "bio.md").write_text("# Bio\n\nJordan studies at Booth.\n\nWorked in consulting.", encoding="utf-8")
    (tmp_path / "goals.md").write_text("# Goals\n\nLand a product role in climate tech.", encoding="utf-8")
    (tmp_path / "README.md").write_text("# Notes for humans", encoding="utf-8")
    (tmp_path / "_scratch.md").write_text("# Scratch\n\nsecret draft", encoding="utf-8")
    (tmp_path / "private").mkdir()
    (tmp_path / "private" / "salary.md").write_text("# Salary\n\nsecret number", encoding="utf-8")
    (tmp_path.parent / "outside.md").write_text("# Outside\n\nnot part of the portfolio", encoding="utf-8")

    monkeypatch.setenv("PORTFOLIO_DIR", str(tmp_path))
    import server as server_module

    return importlib.reload(server_module)


def call(server, tool: str, arguments: dict | None = None) -> str:
    """Call one tool through a real MCP client and return its text answer."""

    async def run() -> str:
        async with Client(server.mcp) as client:
            result = await client.call_tool(tool, arguments or {})
            return result.content[0].text

    return asyncio.run(run())


def test_all_tools_are_marked_read_only(server):
    async def run():
        async with Client(server.mcp) as client:
            return (await client.list_tools()).tools

    tools = asyncio.run(run())
    assert {tool.name for tool in tools} == {"list_context_files", "read_context_file", "search_context"}
    assert all(tool.annotations.read_only_hint for tool in tools)


def test_list_shows_portfolio_files_only(server):
    answer = call(server, "list_context_files")
    assert "bio.md" in answer and "goals.md" in answer
    # README, underscore files, and subfolders stay hidden.
    assert "README" not in answer and "_scratch" not in answer and "salary" not in answer


def test_read_returns_file_content(server):
    assert "Land a product role" in call(server, "read_context_file", {"name": "goals.md"})
    # The ".md" ending is optional.
    assert "Land a product role" in call(server, "read_context_file", {"name": "goals"})


@pytest.mark.parametrize("name", ["../outside.md", "private/salary.md", "_scratch.md", "README.md", "C:/Windows/win.ini"])
def test_read_refuses_anything_outside_the_portfolio(server, name):
    answer = call(server, "read_context_file", {"name": name})
    assert "There is no context file" in answer
    assert "secret" not in answer and "not part of the portfolio" not in answer


def test_search_finds_passages_and_names_the_file(server):
    answer = call(server, "search_context", {"query": "consulting"})
    assert "From bio.md" in answer and "Worked in consulting" in answer
    assert "No passage" in call(server, "search_context", {"query": "zebra"})
    # Hidden files are not searched either.
    assert "No passage" in call(server, "search_context", {"query": "secret"})
