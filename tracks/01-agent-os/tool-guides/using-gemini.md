# Tool guide: Gemini

Two ways to run your Agent OS with Google's tools. Claude is the default for these tracks, so treat this as a second tool for testing that your folder is portable.

*Checked against Google's help center and the Gemini CLI documentation on 2026-12-09. CAAI has not run an Agent OS in either option, so treat the steps as documented, not tested.*

## Option A: The Gemini app (no install)

The Gemini app lets you save a custom assistant with its own instructions and knowledge files. Google calls these Gems.

1. Go to [gemini.google.com](https://gemini.google.com) and create a new Gem named `My Agent OS`.
2. In the instructions, paste the contents of your `AGENTS.md` followed by your `identity/identity.md`.
3. Under **Knowledge**, add the files in `context/` and `memory/`, and each `SKILL.md`.
4. Save the Gem and start a chat with it.

**To run a skill,** ask for the task in the words the skill's description uses. If Gemini does not pick it up, say "follow the weekly-review skill in your knowledge files."

**Limits to know:** the Gem holds copies, so upload a file again after you edit it. Google's help page also says that Gems on personal Google accounts are being replaced by a feature called skills, starting in November 2026. If you do not see Gems, look for skills and follow the same steps.

## Option B: Gemini CLI (the agent reads and writes your folder)

Gemini CLI is Google's open source agent for the terminal. Like Claude Code, it works directly on the files in your folder.

**Check your access first.** Gemini CLI's own README says that free and personal Google AI plan access moved to a different Google tool in June 2026, and that Gemini CLI is now maintained for enterprise Gemini Code Assist. You can still sign in with a Gemini API key.

```bash
npm install -g @google/gemini-cli
cd ~/my-agentos
gemini
```

**One setting to change.** Gemini CLI looks for a file called `GEMINI.md`, not `AGENTS.md`. Tell it to read `AGENTS.md` by adding this to `~/.gemini/settings.json` (create the file if it does not exist):

```json
{
  "context": {
    "fileName": ["AGENTS.md", "GEMINI.md"]
  }
}
```

Start `gemini` again and type `/memory show` to confirm your `AGENTS.md` was loaded.

**Skills.** Gemini CLI loads the same `SKILL.md` format the starter uses. It looks in `.gemini/skills/` or `.agents/skills/` inside your folder. Copy your `skills/` folder to one of those, or rely on `AGENTS.md`, which already tells the agent to open the matching `SKILL.md`.

**Connections.** If you have done Track 2, see `tracks/02-personal-context-mcp/client-configs/gemini-cli.md`.

## Sources

- [Gems in the Gemini app](https://support.google.com/gemini/answer/15146780)
- [Gemini CLI repository](https://github.com/google-gemini/gemini-cli)
- [Context files in Gemini CLI](https://geminicli.com/docs/cli/gemini-md/)
- [Skills in Gemini CLI](https://geminicli.com/docs/cli/skills/)
