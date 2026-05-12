# 🧠 AgentOS Workshop Series
### Center for Applied AI · Chicago Booth School of Business

A three-session, hands-on workshop series guiding students through the design, construction, and critique of a personal **Agentic Operating System (AgentOS)** — a portable, seven-layer foundation that travels with you across any AI tool, model, or harness.

> Inspired by Nufar Gaspar & Nathaniel Whittemore's *The AI Daily Brief* episode: [How To Build a Personal Agentic Operating System](https://aidbagentos.ai/)

---

## 📅 Workshop Overview

| Session | Title | Focus |
|---------|-------|-------|
| **01** | Concepts & Architecture | The seven-layer model, mental frameworks, tool landscape |
| **02** | Hands-On Build | Build your AgentOS layer by layer with your chosen tool |
| **03** | Showcase & Critique | Present your system, receive structured peer feedback |

---

## 🗂 Repository Structure

```
booth-agentos/
├── session-01-concepts/       # Slides, readings, concept exercises
├── session-02-build/          # Starter templates + tool guides
│   └── starter-templates/     # One folder per AgentOS layer
├── session-03-showcase/       # Presentation rubric + showcase template
├── fellow-guides/             # Session-by-session facilitator transcripts
├── student-handouts/          # Print-ready one-pagers per session
├── examples/                  # Reference AgentOS (Chief of Staff agent)
└── SETUP.md                   # Tool setup instructions
```

---

## 🛠 Supported Tools

This workshop is **tool-agnostic**. Students choose one:

- **Claude** (claude.ai / Claude Code) — [Setup Guide](session-02-build/tool-guides/claude-setup.md)
- **ChatGPT / OpenAI** (GPT-4o + custom GPTs) — [Setup Guide](session-02-build/tool-guides/openai-setup.md)
- **Cursor** (AI code editor) — [Setup Guide](session-02-build/tool-guides/cursor-setup.md)
- **Other** (any agentic tool of your choice)

---

## ⚡ Quick Start for Students

```bash
# 1. Clone this repo
git clone https://github.com/ChicagoBooth-AppliedAI/agentos-workshop.git
cd agentos-workshop

# 2. Copy the starter template
cp -r session-02-build/starter-templates my-agentos
cd my-agentos

# 3. Start with your identity file
open identity/identity-template.md
```

Then follow the [Session 02 Build Guide](session-02-build/BUILD_GUIDE.md).

---

## 👥 For Fellows

Full facilitator guides with talking points, timing, and discussion prompts live in [`/fellow-guides`](./fellow-guides/).

---

## 📚 Source Material

- [AgentOS Free Program](https://aidbagentos.ai/) — Nufar Gaspar / AI Daily Brief
- [The AI Daily Brief Podcast](https://aidailybrief.ai)
- [EnterpriseClaw Program](https://enterpriseclaw.ai/) — org-wide agent rollout

---

*Chicago Booth Center for Applied AI · Workshop Series v1.0 · May 2026*
