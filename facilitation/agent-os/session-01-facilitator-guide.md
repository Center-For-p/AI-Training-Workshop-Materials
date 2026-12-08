# Fellow Guide: Session 01: Concepts & Architecture
**Center for Applied AI | Chicago Booth School of Business**
*AgentOS Workshop Series*

---

## Session Overview

| Element | Details |
|---------|---------|
| Duration | 90 minutes |
| Format | Lecture + discussion + individual exercise |
| Goal | Every student leaves with a clear mental model of the seven-layer AgentOS and has mapped their own work to each layer |
| Materials | Layer-mapping exercise worksheet, whiteboard or slides |

---

## Fellow Preparation Checklist
- [ ] Read the source article: [Build Your Agent Operating System](https://nufargaspar.com/writing/build-your-agent-operating-system) by Nufar Gaspar
- [ ] Work through `tracks/01-agent-os/README.md` and `build-guide.md` yourself
- [ ] Build your own identity file before this session, you'll reference it during the demo
- [ ] Review the Chief of Staff example in `tracks/01-agent-os/examples/chief-of-staff-agent/`
- [ ] Set up your preferred agentic tool and test it works
- [ ] Print or share the layer-mapping exercise from `tracks/01-agent-os/exercises/`

---

## Detailed Facilitation Script

### Opening (0:00 to 0:10): The Problem Setup

*Set the room's energy here. This is a provocation, not a lecture.*

Say something like:

> "How many of you have tried an AI tool, been impressed for a day, and then found yourself back to doing everything manually a week later?"

*Pause. Let hands go up.*

> "That's the adoption problem we're solving today. The issue isn't the tool. The issue is that most people use AI reactively, you paste something in, you get something out, and then the next conversation starts from zero. There's no system. No memory. No version of you baked in.
>
> What Nufar Gaspar and Nathaniel Whittemore laid out in a recent episode of The AI Daily Brief is a different model, the idea that you can build a portable operating system for yourself that travels across any tool, any model, any workflow. That's what we're building in this workshop series."

---

### Section 1: Why Tool Choice Is the Wrong Race (0:10 to 0:20)

*This reframe is important: Especially for a mixed audience where some students are already deep in AI tools.*

Key points to make:

**The convergence argument.** Claude, ChatGPT, Codex, Grok Build (formerly Cursor), and every other agent tool are converging on the same set of capabilities. The UX differs; the underlying capability doesn't. If your productivity depends on which specific tool you're using today, you have a fragile system, because that tool will change, get acquired, or be outcompeted.

**What actually travels with you.** Your identity. Your context. Your skills. Your memory. These are text files. They're portable. Build them once and every agent you add, on any platform, inherits your entire foundation.

**Discussion prompt (2 min):** *"What would you lose if your favorite AI tool shut down tomorrow? What would you keep?"*

The answer they should arrive at: the outputs they've saved. The mental models they've developed. Not the tool itself. That intuition is the foundation of the AgentOS idea.

---

### Section 2: The Seven Layers, Walk Through Each One (0:20 to 0:50)

*Move through this deliberately. Use the whiteboard or slide to show the stack visually. Reference the Chief of Staff example throughout.*

For each layer, cover: **What it is → Why it matters → What a weak version looks like → What a strong version looks like.**

---

**Layer 1: Identity**

What it is: A document defining who you are, how you communicate, what you value, and the rules your agent must follow when acting on your behalf.

Why it matters: Without identity, every agent conversation starts cold. With it, the agent inherits your voice, your values, and your non-negotiables from the first message.

Weak version: "I am a business professional. Be professional." (Too generic, could describe anyone.)

Strong version: "I'm a strategy consultant who works with mid-market healthcare companies. My communication style is direct and data-driven. I never use more than three bullet points in a client email. I never commit to a timeline without first checking with my project lead."

*Read from your own identity file here, let students see what a real one looks like.*

Discussion question: *"What's one rule your agent should always follow that you've never written down anywhere?"*

---

**Layer 2: Context**

What it is: A set of small, current, dated files capturing what's happening in your world right now, projects, priorities, stakeholders, timelines.

Why it matters: Context is what transforms a general-purpose AI into a collaborator who actually knows your situation. Without it, every response is generic.

Key principle: **Don't build one massive context doc.** It becomes stale and overwhelming. Maintain 3 to 5 small files, each under 300 words, each focused on a specific domain. Date every file, if it's more than 6 weeks old, it's probably wrong.

Weak version: "I work on several projects across finance and strategy."
Strong version: [Show the example context file from the repo.]

---

**Layer 3: Skills**

What it is: Repeatable instruction sets, recipes your agent follows to produce consistent outputs for tasks you do regularly.

Why it matters: A skill is the difference between "write me a meeting summary" (vague, inconsistent) and a step-by-step spec that produces the same format every time, regardless of which tool you're using.

Ask the room: *"What task do you do every week that follows a roughly predictable pattern?"*

Common answers: weekly reports, meeting prep, email responses to common requests, project status updates, analysis summaries.

Each of those is a skill. Once written, the agent executes it consistently. The investment pays back every time the task runs.

---

**Layer 4: Memory**

What it is: A running log of past decisions, preferences, and learned patterns, the institutional knowledge your agent should carry forward.

Why it matters: Humans learn from experience. Without explicit memory, agents don't. Every conversation starts from zero unless you've documented the patterns.

Practical note: Start a memory log now. Every time you edit an AI output significantly, ask yourself: *"Why did I change this? What pattern does that reveal?"* Write it down. That's a memory entry.

Critical warning: **An unmaintained AgentOS has a shelf life of about eight weeks.** Context files go stale. Skills become irrelevant. Build in a monthly retrospective: which parts of your OS are outdated or underused?

---

**Layer 5: Connections**

What it is: The integrations between your agent and the tools and systems it needs to access, email, calendar, Slack, databases, documents.

Why it matters: A disconnected agent can only work on what you explicitly paste in. A connected agent can pull live data, draft real responses, and operate proactively.

Critical principle: **Start read-only.** Do not give your agent write access to anything until you've observed its behavior for 2 to 4 weeks. Watch how it interprets your data before you let it act on it.

Connection types to know:
- **MCP (Model Context Protocol):** The open standard that lets agents discover and call tools. Supported by Claude, ChatGPT, Codex, and most other agent tools. Track 2 builds one.
- **API:** Direct integration, powerful but requires technical setup.
- **CLI:** Agent types commands to a tool, just like a human in a terminal.

For this workshop, students don't need to implement connections, they document what they *would* connect if they could.

---

**Layer 6: Verification & Improvement**

What it is: The guardrails that define what your agent can do autonomously versus what requires your review.

Why it matters: Trust is earned incrementally. Even a well-built agent will make mistakes, the verification layer is what prevents those mistakes from becoming expensive.

Framework for the room:

- **Hard stops:** Never without explicit approval. (Sending emails, deleting files, submitting anything.)
- **Soft stops:** Pause and flag for review. (Anything going to an external audience, any financial action.)
- **Autonomous:** Agent may proceed. (Drafting, summarizing, researching.)

Ask: *"What's one thing your agent could do that would cause serious damage if it got it wrong?"* That belongs in your hard stop list.

---

**Layer 7: Automations**

What it is: End-to-end sequences that chain together skills, connections, and memory to run a workflow with minimal human involvement.

Why it matters: Automations are where the compound returns show up. An automation runs while you sleep. It doesn't forget steps. It doesn't have bad days.

Important: **Automations are built last, not first.** They depend on a solid foundation in layers 1 to 6. Building an automation on a shaky identity or vague skills produces a fast, confident, wrong output.

The Chief of Staff example: A well-built chief of staff agent can send you a Monday morning brief every week, pulling your calendar, checking your commitments, flagging your priorities, with zero inputs from you. That's the automation vision.

---

### Section 3: Live Demo (0:50 to 1:05)

*Show, don't tell. Open your tool of choice, paste your identity file, and run a live example.*

Suggested demo sequence:

1. Open a blank conversation in your tool
2. Say: *"No context yet, ask me to draft a response to a difficult email."* Show how generic the output is.
3. Paste your identity file. Ask the same question. Show the difference.
4. Add your context file. Ask again. Show how it becomes more specific.
5. Add a skill. Run a real task, weekly update, meeting summary, whatever you have.

*Narrate what you're doing and why at each step. Students should be able to replicate this in Session 02.*

---

### Section 4: Layer-Mapping Exercise (1:05 to 1:20)

Distribute or link the exercise from `tracks/01-agent-os/exercises/layer-mapping-exercise.md`.

Give students 12 minutes to work individually through all seven layers.

Then 3 minutes of pair share on Layer 1 (Identity).

Bring it back to the full group: *"What was the hardest layer to fill in? Why?"* (Usually Memory, because people haven't been tracking their patterns. Or Verification, because committing to hard rules feels constraining.)

---

### Closing (1:20 to 1:30)

Key takeaways to reinforce verbally:

1. **The tool is not the system.** Your OS is the system. Tools are just the runtime.
2. **Start with identity.** Everything else builds on it.
3. **Done is better than perfect.** A rough AgentOS you actually use beats a perfect one you never finish.
4. **Before Session 02:** Set up your tool. Clone the repo. Read the example agent. Follow `SETUP.md` at the repo root.

Preview Session 02: *"Next session, you build. You'll leave with a working Layer 1 to 3 foundation and have tested it on real tasks from your own work."*

---

## Timing Summary

| Segment | Time |
|---------|------|
| Opening / Problem Setup | 10 min |
| Why Tool Choice Is Wrong Race | 10 min |
| Seven Layers Walkthrough | 30 min |
| Live Demo | 15 min |
| Layer-Mapping Exercise | 15 min |
| Closing + Preview | 10 min |
| **Total** | **90 min** |

---

## Common Questions & How to Handle Them

**"Which tool should I use?"**
The honest answer: it doesn't matter as much as you think. Pick the one you'll actually open. Claude is easiest for beginners. Claude Code or Codex is best if you are comfortable in a terminal. ChatGPT is best if you already use it daily. The OS works on all of them.

**"What if my company doesn't allow me to use these tools?"**
This is a real constraint for many industries. Frame the AgentOS as a personal productivity system first, you can run it on approved tools in a personal context while your organization catches up. Many enterprise versions of these tools (Claude Enterprise, OpenAI Enterprise) have the security posture that procurement teams need.

**"Is my data safe if I paste sensitive information?"**
Good question to take seriously. Don't paste anything into a consumer AI tool that you wouldn't put in an email. For enterprise use cases, look at the data handling policies of each platform. Booth-provided and enterprise accounts have different data terms than personal ones, so check which account you are signed in to.

**"Can I build this for my team, not just myself?"**
Yes: And that's actually where the compound returns get interesting. A team AgentOS shares a context layer and skill library, with each person maintaining their own identity layer. That's what EnterpriseClaw (from the original Nufar Gaspar program) covers, out of scope for this workshop but worth knowing exists.
