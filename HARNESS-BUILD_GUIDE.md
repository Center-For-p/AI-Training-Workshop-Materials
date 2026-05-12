# Session 02: Build Guide
**Hands-On Harness Engineering**

Work through the four checkpoints in order. The goal: a working harness for your actual codebase by end of session — not a polished demo, a real system you'll use.

---

## Before You Start
- [ ] You have a codebase open (your own project or the workshop starter)
- [ ] Your agent tool is installed and tested
- [ ] You've read `examples/repo-guide-samples/AGENTS-python-api.md` as a reference
- [ ] You have `verify.sh`, `AGENTS.md.template`, and `task-template.md` from `starter-files/`

---

## Checkpoint 1 — Write Your AGENTS.md (35 min)

**Goal:** A specific, under-60-line repo guide that eliminates context starvation and encodes at least 3 hard rules traced to real or plausible failure modes.

**Step 1 — Explore first, write second**
Open your agent tool and ask it to explore your codebase:
```
Read this codebase and tell me:
1. What are the main architectural patterns?
2. What are the riskiest files to modify incorrectly?
3. What conventions would you have to guess at without explicit guidance?
```
Use its answer to understand what belongs in AGENTS.md.

**Step 2 — Draft using the template**
Copy `starter-files/AGENTS.md.template` to your repo root as `AGENTS.md`. Fill it in for your actual project.

**Step 3 — Add hard rules from failure history**
For each hard rule you add, write a one-line comment: `# Added because: [what went wrong or could go wrong]`
This is the "ratchet" — every rule should be traceable to a failure.

**Checkpoint test:**
Give your agent a deliberately ambiguous task — something that could go wrong in multiple ways. Does its response reflect the constraints in your AGENTS.md? Does it cite them? Adjust until it does.

---

## Checkpoint 2 — Wire Your First Sensor (25 min)

**Goal:** At least one computational sensor running automatically after every agent action.

**Option A — Use an existing check (fastest)**
If your project already has tests or a linter, wire it into your workflow:
```bash
# Add this to your verify.sh:
python -m pytest tests/ -v    # or your equivalent
npx eslint src/               # or your equivalent
```

**Option B — Add the custom linter (deeper)**
Copy `examples/sensor-samples/custom-linter-example.py` into your project as `tools/harness_linter.py`. Customize the rules to match your AGENTS.md hard rules. Add it to `verify.sh`.

**Option C — Add a reviewer subagent (most powerful)**
Create a second agent prompt specifically for code review. Paste this into a new conversation after every build:
```
You are a strict code reviewer. Your only job is to evaluate whether the following code change:
1. Violates any rule in AGENTS.md (pasted below)
2. Has missing test coverage
3. Has security issues
4. Has performance problems that should be flagged

Do NOT suggest stylistic improvements. Only flag violations and risks.
Flag anything uncertain as "UNCERTAIN — needs human review."

AGENTS.md:
[paste your AGENTS.md]

Code change:
[paste git diff]
```

**Checkpoint test:**
Intentionally write a piece of code that violates one of your hard rules. Run your sensor. Does it catch the violation? Does the error message tell the agent how to fix it?

---

## Checkpoint 3 — Run a Structured Task (25 min)

**Goal:** One complete task run using the two-phase workflow (impact map → structured task → execution → verification).

**Phase 1 — Impact map**
Give your agent a real feature or fix to implement. Before it writes any code, ask:
```
Before writing any code, produce a repository impact map:
- Which files will change?
- Which files must NOT change?
- What's the approach you're planning?
Present this for my review before proceeding.
```
Review the map. Correct any wrong assumptions. Only then approve execution.

**Phase 2 — Structured task**
Copy `starter-files/task-template.md`. Fill it in based on the approved impact map. Give the filled template to your agent as its actual task specification.

**Phase 3 — Execution + verification**
Let the agent work. After it's done:
```bash
./verify.sh
```
If verify.sh fails, feed the error output directly back to the agent: "Fix this verification failure." Let it self-correct.

**Checkpoint test:**
Did the agent modify any files outside the "Expected to Change" list? If yes — add a hard rule to AGENTS.md. That's the ratchet in action.

---

## Checkpoint 4 — The Ratchet (15 min)

**Goal:** Document at least one thing that went wrong this session and update your harness to prevent it happening again.

Look back at your session:
- Did the agent misunderstand something it shouldn't have?
- Did it touch something it shouldn't have?
- Did a sensor miss a violation?
- Was the task template not specific enough?

For each issue:
1. Add or update a rule in AGENTS.md — with a comment tracing it to this failure
2. Update `verify.sh` if a sensor could have caught it computationally
3. Update the task template if the specification was the root cause

Write a brief failure log:

```markdown
## Harness Failure Log — [DATE]

### Failure: [Short description]
**Root cause category:** [from the taxonomy exercise]
**What happened:** [1-2 sentences]
**Harness fix applied:** [what you added/changed]
**Component:** [AGENTS.md / verify.sh / task-template / reviewer subagent]
```

Save this as `HARNESS_LOG.md` in your repo. Add to it after every session.

---

## End-of-Session Deliverable

Bring to Session 03:
- `AGENTS.md` in your repo root — complete, specific, under 60 lines
- `verify.sh` — at least one sensor running successfully
- A completed `task-template.md` from a real task run this session
- `HARNESS_LOG.md` — at least one ratchet entry
