# Tool guide: Claude

Two ways to run your Agent OS in Claude. Start with Option A if you have never used a terminal.

*Checked against Anthropic's documentation on 2026-12-08.*

## Option A: A Claude Project (no install)

Projects are available on every plan, including Free (up to five projects).

1. Go to [claude.ai](https://claude.ai) and open **Projects**.
2. Create a project called `My Agent OS`.
3. In the project's **instructions**, paste the contents of your `AGENTS.md` followed by your `identity/identity.md`.
4. In the project's **knowledge**, upload the files from `context/`, `memory/`, and each `SKILL.md`.
5. Start a chat inside the project. Your identity and rules now apply to every chat there.

**To run a skill,** ask for the task in the words the skill's description uses, for example "prep me for my chat with Dana Whitfield at Northlake Health."

**Limits to know:** the project holds copies of your files. When you edit a file on your laptop, upload it again. The agent cannot write to `memory/` for you, so paste the session wrap-up output into the file yourself.

## Option B: Claude Code (the agent reads and writes your folder)

Claude Code runs in a terminal and works directly on the files in your folder. This is where the Agent OS feels like an operating system: the agent loads the right file on its own and saves memory when you approve it.

Claude Code needs a paid Claude plan or an API account. Install it with the steps in the root `SETUP.md`, then:

```bash
cd ~/my-agentos
claude
```

What happens on start:

- Claude Code reads `CLAUDE.md`, which contains the single line `@AGENTS.md`, so it loads your `AGENTS.md`.
- From there it follows the table in `AGENTS.md` and opens other files only when a task needs them.

Try it:

```text
Read my identity file and tell me the three rules you will follow in this session.
```

```text
Run the weekly review.
```

**Make your skills native (optional).** Claude Code discovers skills on its own when they sit in `.claude/skills/`. Your skills already follow the open Agent Skills format, so you can copy them over:

```bash
mkdir -p .claude/skills
cp -r skills/* .claude/skills/
```

After that, each skill also appears as a slash command, such as `/weekly-review`. Keep `skills/` as the master copy so other tools can still read it.

**Permissions.** Claude Code asks before it edits a file or runs a command. Leave that on while you are learning. Track 3 shows how to change what it may do without asking.

## Connecting your context server

If you have done Track 2, connect the server so the agent can query your portfolio. See `tracks/02-personal-context-mcp/client-configs/claude-code.md` or `claude-desktop.md`.

## A note on accounts and data

A personal Claude account and a university or employer account have different data terms. Check which one you are signed in to before you load anything sensitive.
