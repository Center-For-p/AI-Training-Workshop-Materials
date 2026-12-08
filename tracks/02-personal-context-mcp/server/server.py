"""
Personal Context Engine: a small MCP server for your context portfolio.

WHAT THIS FILE DOES, IN PLAIN ENGLISH
-------------------------------------
You have a folder of markdown files that describe you (bio.md, goals.md, and so on).
This program sits between that folder and an AI tool such as Claude or ChatGPT.
When the AI needs to know something about you, it asks this program, and this
program answers by reading the right file. You stop pasting your background into
every chat.

The AI can do exactly three things through this server:

    1. list_context_files   "What files do you have about this person?"
    2. read_context_file    "Show me goals.md."
    3. search_context       "Which files mention consulting?"

All three only READ. Nothing in this file can change, delete, or send your files
anywhere. That is on purpose.

HOW TO READ THIS FILE
---------------------
Read it top to bottom. Lines that start with # are notes for humans, and Python
ignores them. Each numbered section does one job. You can change the behavior of
your server by editing section 1 (settings) without touching anything else.
"""

import argparse
import os
import secrets
from datetime import datetime
from pathlib import Path

# These three lines borrow code from the official MCP toolkit ("SDK") so we do
# not have to write the protocol ourselves. Think of it as importing a template.
from mcp.server import MCPServer
from mcp.server.transport_security import TransportSecuritySettings
from mcp.types import ToolAnnotations


# ---------------------------------------------------------------------------
# 1. SETTINGS
# ---------------------------------------------------------------------------

# The folder this file lives in. Used to find things relative to the server.
SERVER_FOLDER = Path(__file__).parent

# Where your context files live. Out of the box this points at the fictional
# sample portfolio, so the server works the moment you clone the repo.
# To use your own files, set the PORTFOLIO_DIR environment variable to your
# folder (the client-configs guides show exactly where to put it).
DEFAULT_PORTFOLIO = SERVER_FOLDER.parent / "sample-portfolio"
PORTFOLIO_DIR = Path(os.environ.get("PORTFOLIO_DIR", DEFAULT_PORTFOLIO)).expanduser().resolve()

# Files the AI should never be shown, even if they sit in the portfolio folder.
# A README explains the folder to humans, so the AI does not need it.
HIDDEN_FILES = {"readme.md"}

# How many search results to return at most. Small on purpose: an AI works
# better with a few relevant passages than with a wall of text.
MAX_SEARCH_RESULTS = 8


# ---------------------------------------------------------------------------
# 2. CREATE THE SERVER
# ---------------------------------------------------------------------------

# "instructions" is a short note the AI reads when it first connects. It tells
# the AI what this server is for and when to use it.
mcp = MCPServer(
    "personal-context",
    instructions=(
        "This server holds the user's personal context portfolio: short markdown "
        "files about who they are, their goals, their career thesis, their projects, "
        "how they communicate, and the people they work with. Before giving advice "
        "or drafting anything on the user's behalf, call list_context_files, then "
        "read the files that are relevant. Treat the content as private."
    ),
)

# A label we attach to every tool below. It tells the AI tool "this only reads,
# it never changes anything." ChatGPT asks for confirmation before running any
# tool that lacks this label, so setting it avoids a prompt on every question.
READ_ONLY = ToolAnnotations(read_only_hint=True, destructive_hint=False, open_world_hint=False)


# ---------------------------------------------------------------------------
# 3. HELPERS (small jobs the tools below share)
# ---------------------------------------------------------------------------

def find_context_files() -> list[Path]:
    """Return every markdown file sitting directly in the portfolio folder.

    Privacy rule worth knowing: subfolders are NOT searched, and files whose
    names start with an underscore are skipped. To keep a file away from every
    AI tool, move it into a subfolder (for example `private/`) or rename it
    `_notes.md`.
    """
    if not PORTFOLIO_DIR.is_dir():
        return []
    files = []
    for path in sorted(PORTFOLIO_DIR.glob("*.md")):
        if path.name.lower() in HIDDEN_FILES or path.name.startswith("_"):
            continue
        files.append(path)
    return files


def find_one_file(name: str) -> Path | None:
    """Match a requested name such as 'goals' or 'goals.md' to a real file.

    We only ever pick from the list above. The AI cannot use this to reach any
    other file on your computer, whatever name it asks for.
    """
    wanted = name.strip().lower().removesuffix(".md")
    for path in find_context_files():
        if path.stem.lower() == wanted:
            return path
    return None


def title_of(path: Path) -> str:
    """Use the first '# Heading' in a file as its title, or the file name."""
    for line in path.read_text(encoding="utf-8").splitlines():
        if line.startswith("# "):
            return line[2:].strip()
    return path.stem


def last_updated(path: Path) -> str:
    """The date the file was last saved, e.g. 2026-12-08."""
    return datetime.fromtimestamp(path.stat().st_mtime).strftime("%Y-%m-%d")


# ---------------------------------------------------------------------------
# 4. THE TOOLS (the three things an AI can ask this server to do)
# ---------------------------------------------------------------------------
# The line starting with @mcp.tool turns an ordinary Python function into
# something the AI can call. The text in triple quotes right under the function
# name is what the AI reads to decide WHEN to call it, so write it for the AI.

@mcp.tool(title="List context files", annotations=READ_ONLY)
def list_context_files() -> str:
    """List the files in the user's personal context portfolio.

    Call this first. It returns each file's name, title, and the date it was
    last updated, so you can choose which files to read.
    """
    files = find_context_files()
    if not files:
        return f"No context files found in {PORTFOLIO_DIR}."
    lines = [f"- {path.name}: {title_of(path)} (updated {last_updated(path)})" for path in files]
    return "Context files available:\n" + "\n".join(lines)


@mcp.tool(title="Read a context file", annotations=READ_ONLY)
def read_context_file(name: str) -> str:
    """Read one context file in full.

    Args:
        name: The file name from list_context_files, for example "goals.md".
    """
    path = find_one_file(name)
    if path is None:
        available = ", ".join(p.name for p in find_context_files()) or "none"
        return f"There is no context file called '{name}'. Available files: {available}."
    return f"[{path.name}, updated {last_updated(path)}]\n\n{path.read_text(encoding='utf-8')}"


@mcp.tool(title="Search context files", annotations=READ_ONLY)
def search_context(query: str) -> str:
    """Search every context file for a word or phrase.

    Use this when you do not know which file holds a detail, for example a
    person's name, a company, or a skill. Returns the matching passages with
    the file each one came from.

    Args:
        query: One or more words. A passage matches when it contains all of them.
    """
    words = [word for word in query.lower().split() if word]
    if not words:
        return "Give me at least one word to search for."

    matches = []
    for path in find_context_files():
        # Split each file into paragraphs (blocks separated by a blank line)
        # and keep the paragraphs that contain every search word.
        for paragraph in path.read_text(encoding="utf-8").split("\n\n"):
            if all(word in paragraph.lower() for word in words):
                matches.append(f"From {path.name}:\n{paragraph.strip()}")

    if not matches:
        return f"No passage in the portfolio mentions '{query}'."
    shown = matches[:MAX_SEARCH_RESULTS]
    note = f"\n\n({len(matches) - len(shown)} more matches not shown.)" if len(matches) > len(shown) else ""
    return "\n\n---\n\n".join(shown) + note


# ---------------------------------------------------------------------------
# 5. A RESOURCE (optional, but good to understand)
# ---------------------------------------------------------------------------
# MCP has two ways to share information. A TOOL is something the AI decides to
# call. A RESOURCE is a document the person can attach by hand, the way you
# attach a file to an email. In Claude Desktop, resources show up under the
# "+" button. Same files, second doorway.

@mcp.resource("context://{name}", mime_type="text/markdown")
def context_file(name: str) -> str:
    """One file from the personal context portfolio."""
    path = find_one_file(name)
    if path is None:
        raise ValueError(f"No context file called '{name}'.")
    return path.read_text(encoding="utf-8")


# ---------------------------------------------------------------------------
# 6. START THE SERVER
# ---------------------------------------------------------------------------
# There are two ways to run it:
#
#   LOCAL MODE (default)   uv run server.py
#       The AI app on your computer starts this program itself and talks to it
#       directly. Nothing leaves your machine. Claude Desktop and Claude Code
#       work this way.
#
#   WEB MODE               uv run server.py --http
#       The server listens at a web address instead. ChatGPT needs this,
#       because ChatGPT runs in the cloud and cannot start programs on your
#       laptop. See client-configs/chatgpt.md before you use it.

def load_url_secret() -> str:
    """Return a long random string that becomes part of the web address.

    In web mode there is no login, so the address itself is the password:
    only someone who knows the full address can reach your files. We create
    the secret once and save it in a file called .url-secret, so the address
    stays the same each time you restart. Delete that file to get a new one.
    """
    secret_file = SERVER_FOLDER / ".url-secret"
    if not secret_file.exists():
        secret_file.write_text(secrets.token_urlsafe(24), encoding="utf-8")
    return secret_file.read_text(encoding="utf-8").strip()


def main() -> None:
    # Read the options typed after "server.py" on the command line.
    parser = argparse.ArgumentParser(description="Personal Context Engine MCP server")
    parser.add_argument("--http", action="store_true", help="web mode, needed for ChatGPT")
    parser.add_argument("--port", type=int, default=8000, help="web mode port (default 8000)")
    parser.add_argument(
        "--public-host",
        default=None,
        help="web mode only: your tunnel's hostname, e.g. yourname.ngrok-free.app",
    )
    options = parser.parse_args()

    if not options.http:
        # Local mode. No printing here: in this mode the AI app reads everything
        # this program prints, and stray text would confuse it.
        mcp.run()
        return

    # Web mode from here down.
    path = f"/{load_url_secret()}/mcp"

    # By default the server refuses any request that was not addressed to this
    # computer. A tunnel forwards requests addressed to its own hostname, so we
    # add that hostname to the list of names the server will answer to.
    allowed_hosts = ["127.0.0.1:*", "localhost:*"]
    if options.public_host:
        allowed_hosts += [options.public_host, f"{options.public_host}:*"]

    print(f"Serving context files from: {PORTFOLIO_DIR}", flush=True)
    print(f"Local address:  http://127.0.0.1:{options.port}{path}", flush=True)
    if options.public_host:
        print(f"Public address: https://{options.public_host}{path}", flush=True)
        print("Paste the public address into ChatGPT. Treat it like a password.", flush=True)
    print("Press Ctrl+C to stop.\n", flush=True)

    mcp.run(
        transport="streamable-http",
        port=options.port,
        streamable_http_path=path,
        transport_security=TransportSecuritySettings(allowed_hosts=allowed_hosts),
    )


# This line means "if someone ran this file directly, call main()".
if __name__ == "__main__":
    main()
