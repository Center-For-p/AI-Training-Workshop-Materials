"""
Check that your Personal Context Engine is reachable, without opening an AI tool.

This script plays the part of the AI: it connects to your server, asks what
tools it offers, and lists your context files. Use it whenever something is
not working and you want to know whether the problem is the server or the AI
tool's settings.

    Local mode (what Claude Desktop and Claude Code use):
        uv run check_connection.py

    Web mode (what ChatGPT uses). Paste the address the server printed:
        uv run check_connection.py https://yourname.ngrok-free.app/<secret>/mcp
"""

import asyncio
import sys
from pathlib import Path

from mcp import Client, StdioServerParameters

SERVER_FOLDER = Path(__file__).parent


async def main() -> None:
    if len(sys.argv) > 1:
        # An address was given, so connect over the web.
        target = sys.argv[1]
        print(f"Connecting to {target} ...")
    else:
        # No address given, so start the server ourselves, the way Claude does.
        target = StdioServerParameters(command="uv", args=["--directory", str(SERVER_FOLDER), "run", "server.py"])
        print("Starting the server in local mode ...")

    async with Client(target) as client:
        print(f"Connected to server: {client.server_info.name}\n")

        tools = (await client.list_tools()).tools
        print("Tools the AI can use:")
        for tool in tools:
            print(f"  - {tool.name}")

        listing = await client.call_tool("list_context_files", {})
        print("\n" + listing.content[0].text)

    print("\nAll good. If an AI tool still cannot see these files, the problem is in that tool's settings.")


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except Exception:  # Show a plain message, not a wall of code.
        print("\nCould not connect.")
        print("Check that the server is running and that the address is complete, including the secret part.")
        print("In web mode, also check that the tunnel is running and that --public-host matches its hostname.")
        sys.exit(1)
