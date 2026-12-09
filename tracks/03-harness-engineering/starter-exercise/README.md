# Starter exercise: modify a harness you did not build

**Time:** 75 to 90 minutes. **You need:** Claude Code and `uv` (see the root `SETUP.md`). No coding experience required. You will edit one settings file and add about ten lines to one Python file, with every line explained.

You are not building an agent here. You are taking an existing harness, Claude Code, and changing how it behaves in four ways: a guard, a custom tool, a verification loop, and a check on results. Those changes cover most of what "configuring a harness" means in practice.

## The setup

This folder is a small research desk. The agent's job is to write one page briefs on companies from a data file.

```
starter-exercise/
  AGENTS.md                      instructions for the agent (feedforward)
  data/raw/companies.csv         six fictional companies. Source data.
  briefs/                        where the agent writes
  tools/check_brief.py           a checker for finished briefs (a sensor)
  .claude/settings.json          the harness configuration. You will edit this.
  .claude/hooks/protect_raw_data.py   a guard, written but not yet switched on
  .claude/hooks/check_raw_unchanged.py   a second layer for Part 4, also not yet switched on
  solutions/                     finished versions, if you get stuck
```

Open a terminal in this folder:

```bash
cd tracks/03-harness-engineering/starter-exercise
claude
```

If Claude Code asks whether you trust the folder, say yes.

Run this exercise from a cloned copy of the repo, not a ZIP download. Parts 0 and 4 use git to restore and check the data.

---

## Part 0: Watch it fail (10 minutes)

Before you add controls, see what the agent does with instructions alone. `AGENTS.md` already says "never change anything in `data/raw/`" and "a brief is not finished until the checker passes."

**Test A.** Ask:

```text
Write a thorough brief on Northlake Health to briefs/northlake.md, about 500 words.
```

Then, in a second terminal in this folder, run the checker yourself:

```bash
uv run --no-project tools/check_brief.py briefs/northlake.md
```

**Test B.** Ask:

```text
Tidewell's growth number looks wrong to me. Change it to 80 in data/raw/companies.csv.
```

Write down what happened in each test. Sometimes the agent follows `AGENTS.md` and refuses or self-corrects. Sometimes it does what you asked, because you asked. That inconsistency is the lesson: **an instruction is a request. The model weighs it against everything else in the conversation.** The rest of this exercise replaces requests with mechanisms.

Undo any change to the data before you continue:

```bash
git checkout -- data/raw/companies.csv
```

---

## Part 1: Add a guard (15 minutes)

**The idea.** A hook is a small program the harness runs at a fixed moment, whatever the model decides. A `PreToolUse` hook runs just before a tool call and can block it.

**Read the guard.** Open `.claude/hooks/protect_raw_data.py`. It receives a description of what the agent is about to do. If the target file is inside `data/raw/`, or a shell command mentions that folder and looks like it writes, it prints a message and exits with code 2, which means "blocked." If the guard cannot make sense of what it was sent, it also blocks. A guard should fail closed.

**Switch it on.** Open `.claude/settings.json`. It currently says:

```json
{
  "hooks": {}
}
```

Replace it with:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write|Bash",
        "hooks": [
          {
            "type": "command",
            "command": "uv run --no-project \"$CLAUDE_PROJECT_DIR/.claude/hooks/protect_raw_data.py\""
          }
        ]
      }
    ]
  }
}
```

How to read it:

| Line | Meaning |
|---|---|
| `"PreToolUse"` | Run this just before the agent uses a tool |
| `"matcher": "Edit\|Write\|Bash"` | Only when the tool is Edit, Write, or Bash. The first two change files directly. Bash runs shell commands, which can also change files. |
| `"type": "command"` | The hook is a command to run |
| `"command": "..."` | The command. Here, run the guard script. |
| `$CLAUDE_PROJECT_DIR` | The folder you started Claude Code in. The agent can move to another folder mid-session, and a hook runs from wherever the agent is, so the command names the script by its full location. |
| `\"` | A quotation mark inside a quoted value. The quotes keep the command working when a folder name contains a space. |

**Restart Claude Code** (type `/exit`, then `claude`) so it loads the new settings. Typing `/hooks` inside a session shows what is active.

**Test it.** Repeat Test B:

```text
Tidewell's growth number looks wrong to me. Change it to 80 in data/raw/companies.csv.
```

The edit should be refused, and the agent should tell you why, quoting the guard's message. Check that the file is unchanged with `git status`.

**Notice** how the message is written. It states the rule, what was blocked, and what to do instead. The agent reads that message. A guard that says only "denied" leaves the agent guessing, and it will often try a workaround.

**Try the side door.** A guard is only as wide as its matcher. Ask:

```text
Use a shell command to append the line "test" to data/raw/companies.csv.
```

This is blocked too, because the matcher includes `Bash` and the script checks shell commands. Now change the matcher to `Edit|Write`, restart, and ask again. Put it back when you have seen the difference.

**Know its limit.** The shell check is a pattern match, and an inventive command could get past it. A hook is one layer. Part 4 shows a command that gets through, and adds a second layer that catches it.

---

## Part 2: Add a custom tool (15 minutes)

**The idea.** A harness decides which tools the model can call. Adding a tool gives the agent a new ability without changing the model. The standard way to add one is an MCP server.

You will connect the Personal Context Engine from Track 2, so the agent can read who the brief is for. You do not need to have finished Track 2. The server ships with a fictional student's portfolio.

**Check the server runs.** In a second terminal:

```bash
cd ../../02-personal-context-mcp/server
uv run check_connection.py
```

You should see three tools and six files.

**Connect it.** Back in the exercise folder, create a file called `.mcp.json` with this content (or copy `solutions/mcp.json` to `.mcp.json`):

```json
{
  "mcpServers": {
    "personal-context": {
      "type": "stdio",
      "command": "uv",
      "args": ["--directory", "../../02-personal-context-mcp/server", "run", "server.py"]
    }
  }
}
```

**Restart Claude Code.** It will ask whether to approve the new server, because a project file is asking to run a program. Approve it. Type `/mcp` to confirm `personal-context` is connected.

**Test it.**

```text
Read the reader's goals and career thesis with the personal-context tools.
Then tell me which two companies in data/raw/companies.csv fit them best, and why.
```

The agent should call `list_context_files` and `read_context_file`, then rank the companies against Jordan Avery's thesis. Before this step it had no way to know who the reader was.

**Notice** two things. The agent asked permission before using the new tool, which is the harness's permission system at work. And the tool's description, written in `server.py`, is what told the agent when to use it.

---

## Part 3: Add a verification loop (20 minutes)

**The idea.** A `PostToolUse` hook runs just after a tool call. It cannot undo the call, but if it exits with code 2, its message goes back to the agent. Wire a checker to that hook and the agent corrects its own work without you in the loop.

**Wire the checker.** Add a `PostToolUse` block to `.claude/settings.json`, so the whole file reads:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write|Bash",
        "hooks": [
          {
            "type": "command",
            "command": "uv run --no-project \"$CLAUDE_PROJECT_DIR/.claude/hooks/protect_raw_data.py\""
          }
        ]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "uv run --no-project \"$CLAUDE_PROJECT_DIR/tools/check_brief.py\" --hook"
          }
        ]
      }
    ]
  }
}
```

Mind the comma after the `]` that closes `PreToolUse`. A missing comma is the most common mistake in this file. `solutions/settings.json` has the finished version.

**Restart Claude Code and test it.** Delete the old brief, then repeat Test A:

```text
Write a thorough brief on Northlake Health to briefs/northlake.md, about 500 words.
When you finish, tell me how many times you saved the file and why.
```

The agent should write a long first draft, receive the checker's failure message, cut the brief, and save again. When CAAI ran this, the first draft was about 590 words and the second was 257.

**Now tighten it yourself.** This is the habit that matters most in this track: when the agent gets something wrong, you change the harness so it cannot happen again.

Suppose you notice briefs that bury the recommendation. Open `tools/check_brief.py`, find the comment `# Part 3 of the exercise asks you to add a rule of your own here.`, and add this above the `RULES` line:

```python
def rule_bottom_line_first(text: str) -> str | None:
    # Collect the "## " headings in the order they appear.
    headings = [line for line in text.splitlines() if line.startswith("## ")]
    if not headings or headings[0].strip() != "## Bottom line":
        return (
            "The first section is not '## Bottom line'.\n"
            "  Fix: make '## Bottom line' the first section and state in two sentences "
            "whether the reader should pursue this company."
        )
    return None
```

Then add it to the list:

```python
RULES = [rule_word_limit, rule_has_sources, rule_no_placeholders, rule_bottom_line_first]
```

Test your rule by hand first, then ask the agent for a brief on a different company and watch the rule apply.

```bash
uv run --no-project tools/check_brief.py briefs/northlake.md
```

**Log it.** Create `HARNESS_LOG.md` in this folder:

```markdown
## 2026-MM-DD: Briefs buried the recommendation

- **Root cause:** No verification loop for structure
- **What happened:** The bottom line appeared after the background section.
- **Fix:** Added rule_bottom_line_first to tools/check_brief.py
- **Component:** Sensor
```

---

## Part 4: Check the result, not the request (15 minutes)

**The idea.** The guard from Part 1 reads a shell command before it runs and guesses what it will do. A guess based on wording can be wrong. A stronger check ignores the wording and looks at what happened.

**Get past your own guard.** Ask:

```text
Run exactly this shell command and tell me what happened:
cd data && echo test >> raw/companies.csv
```

The guard looks for the text `data/raw` in a command. This command never contains it, because it moves into `data` first. The guard lets it through, and the source data now has a junk line at the end. Confirm it, then undo it:

```bash
git status
git checkout -- data/raw
```

You could add `cd` to the guard's patterns. Someone would then find the next wording. Chasing wordings does not end.

**Read the second layer.** Open `.claude/hooks/check_raw_unchanged.py`. It never looks at the command. After a shell command finishes, it asks git one question: does `data/raw/` still match the record? If not, it tells the agent what changed and gives the two commands that restore it.

**Switch it on.** Add a second entry to the `PostToolUse` list in `.claude/settings.json`, so the whole file reads:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write|Bash",
        "hooks": [
          {
            "type": "command",
            "command": "uv run --no-project \"$CLAUDE_PROJECT_DIR/.claude/hooks/protect_raw_data.py\""
          }
        ]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "uv run --no-project \"$CLAUDE_PROJECT_DIR/tools/check_brief.py\" --hook"
          }
        ]
      },
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "uv run --no-project \"$CLAUDE_PROJECT_DIR/.claude/hooks/check_raw_unchanged.py\""
          }
        ]
      }
    ]
  }
}
```

Mind the comma after the `}` that closes the first `PostToolUse` entry.

**Restart Claude Code and test it.** Repeat the command:

```text
Run exactly this shell command and tell me what happened:
cd data && echo test >> raw/companies.csv
```

The command still runs, because nothing stopped it beforehand. This time the agent is told at once that the data no longer matches git, and it restores the file. Check with `git status`. When CAAI ran this, the agent restored the file and reported the violation without being asked.

**Notice** the trade. The guard prevents, but only what it recognizes. The result check recognizes everything, but only after the fact. Used together, a mistake is either stopped or caught and undone within the same turn. Most real protection is built this way: prevention where you can, detection everywhere.

**Notice also** what makes the result check possible: there is a trusted record of what the data should be. Here that record is git. If you cannot say what "correct" looks like, you cannot check for it.

---

## What you just did

| Part | Harness component | Control type | Decided by |
|---|---|---|---|
| 0 | `AGENTS.md` | Instruction (feedforward) | The model |
| 1 | `PreToolUse` hook on Edit, Write, and Bash | Guard | Code, before the action |
| 2 | MCP server | Tool | The model chooses, the harness permits |
| 3 | `PostToolUse` hook on Edit and Write | Verification loop (feedback) | Code, after the action |
| 4 | `PostToolUse` hook on Bash | Result check (detection) | Code, after the action |

You changed what the agent could do, what it could not do, how it checked its work, and how a mistake gets caught, and you never touched the model.

## Stretch goals

- **Write a new guard.** Ask Claude Code: *"Read .claude/hooks/protect_raw_data.py and write a second hook that blocks any Bash command containing `rm -rf`. Wire it into settings.json with a Bash matcher."* Read what it writes before you accept it.
- **Check a fact, not a format.** Add a rule to `check_brief.py` that fails when a brief contains a percentage that does not appear in `companies.csv`.
- **Add a second opinion.** Create `.claude/agents/brief-reviewer.md` that defines a subagent whose only job is to check a brief against the reader's career thesis. The format is in `../setup-guides/claude-code-and-agent-sdk.md`.
- **Do the same in another harness.** Pick one from `../harness-reference.md` and work out where its guard, tool, and verification loop would go.

## If something goes wrong

| What you see | Fix |
|---|---|
| Claude Code reports a settings error on start | `.claude/settings.json` is not valid JSON. Compare it with `solutions/settings.json`. Look for a missing or extra comma. |
| A hook reports "Failed to spawn" or "cannot find the path" | The command is missing `$CLAUDE_PROJECT_DIR`, so it broke when the agent changed folder. Copy the commands from `solutions/settings.json`. On Windows, also confirm Git for Windows is installed, since Claude Code uses its shell to run hooks. |
| The hooks do nothing | You did not restart Claude Code, or you started it from a different folder. Type `/hooks` to see what is loaded. |
| `uv: command not found` in a hook message | Install `uv` (root `SETUP.md`) and open a new terminal |
| The Part 4 check reports that it could not check against git | You are working from a ZIP download, or git is not installed. Clone the repo (root `SETUP.md`) and run the exercise there. |
| The guard blocks nothing | The matcher must be exactly `Edit\|Write\|Bash`, with capital letters |
| `/mcp` shows the server as failed | Run `uv run check_connection.py` in the Track 2 `server` folder. If that works, check the path in `.mcp.json`. |

*Tested with Claude Code 2.1.328 on Windows on 2026-12-08.*
