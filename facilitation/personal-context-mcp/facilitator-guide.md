# Fellow Guide: Personal Context Engine with MCP

**Center for Applied AI | Chicago Booth School of Business**

*For fellows teaching Track 2. This guide is new in December 2026 and has not yet been run with a room. Treat the timings as a first estimate and correct them after your first session.*

## Session overview

| Element | Details |
|---|---|
| Duration | 120 minutes |
| Format | Short framing, then two build blocks with coaching |
| Goal | Every participant leaves with at least two context files of their own, and has watched Claude answer a question by reading them through the server |
| Materials | Laptops with the root `SETUP.md` completed, the repo cloned, `tracks/02-personal-context-mcp/README.md` open |

## Fellow preparation checklist

- [ ] Finish Track 2 yourself, with your own portfolio connected to Claude
- [ ] Run `uv run pytest` in the `server` folder on the laptop you will present from
- [ ] Read `server/README.md` closely enough to explain each section of `server.py` in your own words
- [ ] Prepare one before and after example from your own use: the same question asked without your context and with it
- [ ] Send `SETUP.md` to participants at least three days ahead, and ask them to reply once `uv run pytest` shows `9 passed`
- [ ] Decide what you will say about privacy (see below), and check it with CAAI if you are unsure

## Opening (0:00 to 0:15): why context, and why a server

Ask the room how many times this month they retyped their background into a chat. Then show your before and after example. Let the difference in the two answers make the case.

Make three points, briefly:

1. The context is a set of short files you own. It is not locked inside one product's memory.
2. The server is a small program on your own laptop that hands those files to an AI tool when the tool asks.
3. MCP is the shared standard that lets one server work with many tools.

Do not explain the protocol in depth. People understand it faster once they have seen it work.

## Build block 1 (0:15 to 1:00): draft two files

Participants follow Step 1 of the track README. Have everyone start with `bio.md` and `goals.md` on the DIY path, using `interview-protocols/02-drafting-interview.md`. Two finished files are enough to make the second half work. The rest is homework.

**Coaching notes**

- The common failure is a file that reads like a résumé. Ask: "Would an assistant make a different decision after reading this line?" If not, the line can go.
- People stall when they try to write the file themselves. Send them back to the interview. The AI asks, they answer out loud or in rough notes, and the AI drafts.
- Hold the room to the 70% rule from the protocol. A rough file that exists beats a polished one that does not.
- Remind people to save their files in a folder outside the repo.

## Break (1:00 to 1:10)

## Build block 2 (1:10 to 1:50): serve and connect

1. **Run the tests together (5 minutes).** Everyone runs `uv run pytest` and sees `9 passed`.
2. **Walk through `server.py` on screen (10 minutes).** Use `server/README.md` as your script. Show the three tools and the one setting, `PORTFOLIO_DIR`. Stop there.
3. **Connect Claude (15 minutes).** Use `client-configs/claude-code.md` or `client-configs/claude-desktop.md`. Start with the sample portfolio so that a connection problem and a file problem cannot be confused.
4. **Switch to their own folder (10 minutes).** Each participant points `PORTFOLIO_DIR` at their own two files and asks the test questions in section 2e of the track README.

**Coaching notes**

- Most connection problems are path problems. Check for a full path, forward slashes on Windows, and a restart of the AI tool after any change.
- If someone is stuck for more than five minutes, pair them with a neighbor whose setup works and move on.
- Keep ChatGPT out of the live session. That guide needs a workspace plan and a public tunnel, and it takes 30 to 45 minutes on its own. Point to `client-configs/chatgpt.md` as follow-up reading. Participants who bring Codex or Gemini CLI can use `codex.md` or `gemini-cli.md`, which work the same way as the Claude Code guide.

## Close (1:50 to 2:00)

Ask two or three people to read out the best answer their connected Claude gave. Then set the homework: finish the remaining templates, and add one file the templates do not cover.

## What to say about privacy

Participants will ask. Give them these points, which come from the track material:

- With Claude Desktop, Claude Code, Codex, and Gemini CLI, the server runs on the participant's own laptop. The AI tool still sends whatever it reads to its provider as part of the conversation, the same as anything typed into a chat.
- The ChatGPT guide puts the server on the public internet for as long as the tunnel is open. It explains the risk and how to close it.
- Files whose names start with an underscore, and files in subfolders, are not served. That is the simple way to keep a draft or a sensitive file out of reach.
- Use the UChicago Claude account for this work, and keep employer material out of the portfolio.

## After the session

Write down what broke and what confused people, and send it to CAAI. This guide gets better only if the fellows who run it report back.
