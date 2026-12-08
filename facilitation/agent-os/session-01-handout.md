# AgentOS Workshop: Session 01
**The Seven-Layer Agentic Operating System**
*Chicago Booth Center for Applied AI*

---

## The Core Idea

As AI tools converge in capability, the system you build underneath is what actually matters. Your Agentic Operating System (AgentOS) is a portable set of text files, your identity, context, and skills, that travels with you across any AI tool or model.

Build it once. Every agent you create inherits the entire stack.

---

## The Seven Layers

| Layer | What It Is | Your First Question |
|-------|-----------|---------------------|
| **1. Identity** | Who you are, your values, your rules | What should my agent NEVER do? |
| **2. Context** | What's happening in your world right now | What does my agent need to know today? |
| **3. Skills** | Repeatable instruction sets for recurring tasks | What do I do every week that follows a pattern? |
| **4. Memory** | Past decisions and patterns to carry forward | What took me months to figure out that a new person should just know? |
| **5. Connections** | Tools and systems your agent can access | What data does my agent need to do its job? |
| **6. Verification & Improvement** | Guardrails for what it can do autonomously | What would cost me most if the agent got it wrong? |
| **7. Automations** | End-to-end sequences that run with minimal input | What workflow do I wish I could set and forget? |

---

## Key Principles

**Start with Identity.** Everything else builds on it. A generic identity produces a generic agent.

**Context files expire.** Keep them small (under 300 words), focused, and dated. Review every 4 to 6 weeks.

**Skills beat prompts.** A skill is a prompt you've tested, refined, and documented, it produces consistent output every time.

**Trust is earned incrementally.** Start read-only. Give write access only after weeks of observation.

**Maintenance is non-negotiable.** An unmaintained AgentOS has roughly an eight-week shelf life before context goes stale.

---

## Before Session 02

1. Clone the workshop repo: `github.com/Center-For-p/AI-Training-Workshop-Materials`
2. Follow `SETUP.md` at the repo root to install your preferred tool
3. Copy `tracks/01-agent-os/starter/` to a folder of your own called `my-agentos/`
4. Read the Chief of Staff example in `tracks/01-agent-os/examples/`
5. Start drafting your identity file: Even rough notes count

---

## Source Material

- Article: [Build Your Agent Operating System](https://nufargaspar.com/writing/build-your-agent-operating-system) by Nufar Gaspar
- Talk: *How to Build a Personal Agentic Operating System*, The AI Daily Brief (Nufar Gaspar and Nathaniel Whittemore)
