import { useState } from "react";

const sessions = [
  {
    id: 1,
    code: "01",
    title: "Concepts & Mental Models",
    duration: "90 min",
    tagline: "Understand why the harness matters more than the model",
    objectives: [
      "Articulate the equation: coding agent = model + harness",
      "Distinguish feedforward guides from feedback sensors",
      "Apply the failure taxonomy to classify real agent mistakes",
      "Describe the ratchet discipline and why it's the core habit",
    ],
    agenda: [
      { time: "0:00", segment: "Opening — The Model Shopping Trap", duration: "10 min" },
      { time: "0:10", segment: "What Is a Harness? The Anatomy", duration: "15 min" },
      { time: "0:25", segment: "Feedforward and Feedback Controls", duration: "20 min" },
      { time: "0:45", segment: "Keep Quality Left — Timing Principle", duration: "10 min" },
      { time: "0:55", segment: "The Ratchet — Every Mistake Becomes a Rule", duration: "10 min" },
      { time: "1:05", segment: "Failure Taxonomy Exercise", duration: "20 min" },
      { time: "1:25", segment: "Closing + Session 02 Preview", duration: "5 min" },
    ],
    prep: [
      "Read the Addy Osmani article: Agent Harness Engineering (addyosmani.com)",
      "Skim Birgitta Böckeler's Harness Engineering for Coding Agent Users (martinfowler.com)",
      "Identify the codebase you'll work with in Session 02",
      "Complete the Harness Design Sketch exercise (or bring it to complete in session)",
    ],
    deliverable: "Completed Failure Taxonomy exercise + Harness Design Sketch",
  },
  {
    id: 2,
    code: "02",
    title: "Hands-On Build",
    duration: "120 min",
    tagline: "Build AGENTS.md, wire a sensor, run a structured task, log your first ratchet entry",
    objectives: [
      "Write a specific, under-60-line AGENTS.md with traceable hard rules",
      "Wire at least one computational sensor into verify.sh",
      "Complete one full task using the two-phase workflow (impact map → execution)",
      "Document at least one failure and harness fix in HARNESS_LOG.md",
    ],
    agenda: [
      { time: "0:00", segment: "Opening Frame — The Build Mindset", duration: "15 min" },
      { time: "0:15", segment: "Checkpoint 1 — AGENTS.md", duration: "35 min" },
      { time: "0:50", segment: "Checkpoint 2 — Sensor Setup (verify.sh)", duration: "25 min" },
      { time: "1:15", segment: "Checkpoint 3 — Two-Phase Task Run", duration: "25 min" },
      { time: "1:40", segment: "Checkpoint 4 — Ratchet Entry", duration: "10 min" },
      { time: "1:50", segment: "Closing Debrief", duration: "10 min" },
    ],
    prep: [
      "Complete SETUP.md — install agent tool, verify it works in your codebase",
      "Clone the workshop repo and locate starter-files/",
      "Read examples/repo-guide-samples/AGENTS-python-api.md as a reference",
      "Read BUILD_GUIDE.md end-to-end before arriving",
    ],
    deliverable: "AGENTS.md + verify.sh + completed task-template.md + HARNESS_LOG.md",
  },
  {
    id: 3,
    code: "03",
    title: "Showcase & Critique",
    duration: "90–120 min",
    tagline: "Demo your live harness, receive structured critique, commit to your next ratchet entry",
    objectives: [
      "Demonstrate a live harness catching a real violation",
      "Give and receive critique using Strength → Challenge → Build format",
      "Identify unprotected failure modes in peer harnesses",
      "Articulate the organizational and governance dimensions of harness engineering",
    ],
    agenda: [
      { time: "0:00", segment: "Opening", duration: "5 min" },
      { time: "0:05", segment: "Individual Showcases (8 min × N)", duration: "Variable" },
      { time: "Variable", segment: "Group Discussion — Patterns & Implications", duration: "25 min" },
      { time: "Variable", segment: "Accountability Round", duration: "5 min" },
    ],
    prep: [
      "Keep using your harness on real work between Session 02 and 03 — add ratchet entries",
      "Update HARNESS_LOG.md with any new failures and fixes",
      "Prepare to show: AGENTS.md, verify.sh catching a violation, one structured task run",
      "Review the showcase rubric before arriving",
    ],
    deliverable: "Live demo + HARNESS_LOG.md with 2+ entries + one next-action commitment",
  },
];

const components = [
  {
    id: "agents-md",
    name: "AGENTS.md / CLAUDE.md",
    type: "Feedforward Guide",
    typeColor: "#1E6B4A",
    icon: "📄",
    desc: "The repo guide that tells the coding agent about your codebase architecture, coding standards, and hard rules. The most important single harness component. Keep it under 60 lines — specific beats comprehensive.",
    rules: [
      "Every rule must be traceable to a failure",
      "Rules must be verifiable, not aspirational",
      "Under 60 lines — agents read this every time",
      "Hard rules section must be explicit and exhaustive",
    ],
    antipatterns: ["Generic rules that apply to any codebase", "Rules longer than 60 lines", "Rules that can't be verified", "No section for 'before submitting'"],
  },
  {
    id: "task-template",
    name: "Structured Task Template",
    type: "Feedforward Guide",
    typeColor: "#1E6B4A",
    icon: "📋",
    desc: "A fill-in-the-blank task specification that constrains the solution space before the agent sees the task. Includes: repository, description, files to change, files NOT to change, acceptance criteria, definition of done.",
    rules: [
      "Always list files that must NOT change",
      "Acceptance criteria must be verifiable, not vague",
      "Every task must have a Definition of Done with runnable checks",
      "Phase 1 (impact map) must be approved before Phase 2 (execution)",
    ],
    antipatterns: ["Free-form prompts with no file constraints", "Acceptance criteria like 'works correctly'", "Skipping the impact map review", "No Definition of Done"],
  },
  {
    id: "verify-sh",
    name: "verify.sh / Verification Loop",
    type: "Computational Sensor",
    typeColor: "#1A3F6F",
    icon: "⚙️",
    desc: "A script that runs deterministic checks — tests, linters, type checkers, hard-rule guards — after every agent action. The agent runs this itself and self-corrects on failures. Error messages must be written for LLM consumption.",
    rules: [
      "Error messages include: rule + violation + fix + why",
      "Must catch hard-rule violations, not just standard linter issues",
      "Should run in under 60 seconds for tight feedback loops",
      "All checks must be runnable by the agent autonomously",
    ],
    antipatterns: ["Cryptic error messages the agent can't interpret", "Sensors too slow to run on every change", "Missing guards for codebase-specific hard rules", "Not wired into the agent's workflow"],
  },
  {
    id: "reviewer-agent",
    name: "Reviewer Subagent",
    type: "Inferential Sensor",
    typeColor: "#5C2D8A",
    icon: "🔍",
    desc: "A separate AI agent whose only job is to evaluate code changes for rule violations, missing tests, security issues, and architectural concerns. Crucially: separate from the agent that generated the code — agents reliably fail to grade their own work.",
    rules: [
      "Must be a different conversation / prompt than the generator",
      "Tasked with finding violations, not suggesting improvements",
      "Should reference AGENTS.md explicitly in its prompt",
      "Flag uncertainty — 'UNCERTAIN: needs human review'",
    ],
    antipatterns: ["Asking the same agent to review its own code", "Reviewer tasked with style suggestions instead of rule violations", "Not referencing AGENTS.md in reviewer prompt", "Using reviewer as a replacement for computational sensors"],
  },
  {
    id: "human-checkpoint",
    name: "Human Checkpoint (Impact Map)",
    type: "Process Control",
    typeColor: "#8A2D1A",
    icon: "✋",
    desc: "A mandatory human review of the agent's plan — which files will change, which approach will be taken — before any code is written. Based on Marco Rizzi's two-phase workflow at Red Hat. Cheapest point to catch structural errors.",
    rules: [
      "Agent must produce impact map BEFORE writing code",
      "Human must approve before execution begins",
      "Map must specify both files to change AND files not to change",
      "Wrong module or wrong approach catches here — not at PR review",
    ],
    antipatterns: ["Reviewing code after it's written instead of plan before it runs", "Approving impact maps without actually reading them", "No 'files that must NOT change' in the map", "Treating checkpoint as optional"],
  },
  {
    id: "harness-log",
    name: "HARNESS_LOG.md (The Ratchet)",
    type: "Discipline Artifact",
    typeColor: "#6B4E1A",
    icon: "🔩",
    desc: "A running log of agent failures, root cause classifications, and harness fixes applied. Every line in a good AGENTS.md should trace back to an entry in this log. The log is the physical record of the ratchet — the harness only tightens.",
    rules: [
      "Log every failure — not just big ones",
      "Include root cause from taxonomy (not just 'agent made a mistake')",
      "Document the specific harness fix applied",
      "Review quarterly: remove rules made obsolete by model improvements",
    ],
    antipatterns: ["Fixing failures without logging them", "Logging failures without applying harness fixes", "Treating the log as historical record only, not a living document", "No quarterly review to prune obsolete rules"],
  },
];

const failureTaxonomy = [
  { category: "Context starvation", desc: "Agent hallucinated file paths, invented APIs, or guessed at conventions it couldn't see", fix: "AGENTS.md, explicit context files, repo guide" },
  { category: "Constraint absence", desc: "Agent modified forbidden files or violated an architectural rule that was never stated", fix: "Hard rules section in AGENTS.md, restricted file lists in task template" },
  { category: "No verification loop", desc: "Agent 'finished' but code was broken — no sensor caught it before human review", fix: "verify.sh wired into agent loop; tests, linter, type checker" },
  { category: "Missing human checkpoint", desc: "Agent made a structural decision that needed human review before execution began", fix: "Two-phase workflow: impact map review before any code written" },
  { category: "Ambiguous task spec", desc: "Prompt left solution space too wide — agent filled blanks with the wrong approach", fix: "Structured task template with files to touch, files not to touch, acceptance criteria" },
  { category: "Single-agent grading", desc: "Agent produced and evaluated its own output — passed its own review, failed yours", fix: "Separate reviewer subagent with AGENTS.md in its prompt" },
];

const sources = [
  { title: "Harness Engineering for Coding Agent Users", author: "Birgitta Böckeler", venue: "Martin Fowler", url: "https://martinfowler.com/articles/harness-engineering.html", key: "Feedforward/feedback framework, computational vs. inferential controls, keep quality left, steering loop" },
  { title: "Agent Harness Engineering", author: "Addy Osmani", venue: "addyosmani.com", url: "https://addyosmani.com/blog/agent-harness-engineering/", key: "The ratchet discipline, Agent = Model + Harness equation, rippability principle, behavior-to-harness mapping" },
  { title: "Structured Workflows for AI-Assisted Development", author: "Marco Rizzi", venue: "Red Hat Developer", url: "https://developers.redhat.com/articles/2026/04/07/harness-engineering-structured-workflows-ai-assisted-development", key: "Two-phase workflow, repository impact map, structured task template, human checkpoint before execution" },
  { title: "The Anatomy of an Agent Harness", author: "Viv Trivedy", venue: "LangChain Blog", url: "https://www.langchain.com/blog/the-anatomy-of-an-agent-harness", key: "Agent = Model + Harness definition, harness component taxonomy" },
];

const ACCENT = "#D4A017";
const DARK = "#0F1117";
const MID = "#1A1F2E";
const LIGHT_BG = "#F4F1EC";

export default function App() {
  const [tab, setTab] = useState("overview");
  const [activeSession, setActiveSession] = useState(1);
  const [activeComponent, setActiveComponent] = useState(null);

  const session = sessions.find(s => s.id === activeSession);

  return (
    <div style={{ fontFamily: "'IBM Plex Mono', 'Courier New', monospace", background: LIGHT_BG, minHeight: "100vh", color: DARK }}>

      {/* Header — industrial dark band */}
      <div style={{ background: DARK, color: "white", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,0.03) 39px, rgba(255,255,255,0.03) 40px)", pointerEvents: "none" }} />
        <div style={{ padding: "32px 48px 0", position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: "10px", letterSpacing: "4px", color: ACCENT, fontWeight: 700, marginBottom: "10px" }}>
                CENTER FOR APPLIED AI · CHICAGO BOOTH · WORKSHOP SERIES
              </div>
              <h1 style={{ margin: 0, fontSize: "32px", fontWeight: 700, lineHeight: 1.1, fontFamily: "'IBM Plex Sans', 'Helvetica Neue', sans-serif", letterSpacing: "-0.5px" }}>
                Harness Engineering
              </h1>
              <p style={{ margin: "8px 0 0", color: "#9BA3B5", fontSize: "14px", fontFamily: "inherit" }}>
                Building structured, controlled environments for reliable AI-assisted development
              </p>
            </div>
            <div style={{ textAlign: "right", opacity: 0.5, fontFamily: "inherit", fontSize: "11px", color: "#9BA3B5", letterSpacing: "1px", paddingTop: "8px" }}>
              <div>coding agent =</div>
              <div style={{ color: ACCENT, fontSize: "13px" }}>model + harness</div>
            </div>
          </div>

          {/* Nav tabs */}
          <div style={{ display: "flex", gap: "2px", marginTop: "28px" }}>
            {["overview", "sessions", "components", "sources"].map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  background: tab === t ? LIGHT_BG : "transparent",
                  color: tab === t ? DARK : "#9BA3B5",
                  border: "none",
                  padding: "10px 22px",
                  cursor: "pointer",
                  fontSize: "12px",
                  fontFamily: "inherit",
                  fontWeight: 700,
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  borderRadius: "4px 4px 0 0",
                  transition: "all 0.12s",
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: "36px 48px", maxWidth: "1100px", margin: "0 auto" }}>

        {/* OVERVIEW */}
        {tab === "overview" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "32px" }}>
              <div style={{ background: "white", border: "1px solid #D8D2C8", borderLeft: `4px solid ${ACCENT}`, padding: "28px" }}>
                <h2 style={{ margin: "0 0 14px", fontSize: "17px", fontFamily: "'IBM Plex Sans', sans-serif" }}>What Is Harness Engineering?</h2>
                <p style={{ margin: "0 0 14px", lineHeight: 1.7, fontSize: "14px", color: "#333" }}>
                  Harness engineering is the practice of building structured, controlled environments around AI coding agents — designing tools, constraints, and feedback loops that guide agents to produce consistent, reliable output.
                </p>
                <p style={{ margin: 0, lineHeight: 1.7, fontSize: "14px", color: "#333" }}>
                  It shifts AI-assisted development from unpredictable prompting to engineering discipline: instead of asking "which model is best?", you ask "how do I build the scaffolding that makes today's model work reliably for my specific codebase?"
                </p>
              </div>
              <div style={{ background: "white", border: "1px solid #D8D2C8", borderLeft: `4px solid ${DARK}`, padding: "28px" }}>
                <h2 style={{ margin: "0 0 14px", fontSize: "17px", fontFamily: "'IBM Plex Sans', sans-serif" }}>Workshop Design</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {[
                    ["Mixed audience", "Business and technical students — no coding required for core concepts"],
                    ["Real codebases", "Students build harnesses for actual projects, not hypotheticals"],
                    ["Failure-first", "Failures aren't problems — they're the inputs that shape the harness"],
                    ["The ratchet", "Every mistake becomes a permanent rule; harnesses only tighten"],
                    ["Source-grounded", "Built on practitioner canon: Red Hat, Thoughtworks, Addy Osmani"],
                  ].map(([title, desc]) => (
                    <div key={title} style={{ display: "flex", gap: "10px" }}>
                      <div style={{ color: ACCENT, fontWeight: 700, flexShrink: 0, fontSize: "14px" }}>›</div>
                      <div style={{ fontSize: "13px" }}><span style={{ fontWeight: 700 }}>{title}:</span> <span style={{ color: "#555" }}>{desc}</span></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Session cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", marginBottom: "32px" }}>
              {sessions.map(s => (
                <div
                  key={s.id}
                  onClick={() => { setActiveSession(s.id); setTab("sessions"); }}
                  style={{ background: "white", border: "1px solid #D8D2C8", padding: "24px", cursor: "pointer", position: "relative", transition: "box-shadow 0.12s" }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = "4px 4px 0 #D8D2C8"}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
                >
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: s.id === 1 ? ACCENT : s.id === 2 ? DARK : "#888" }} />
                  <div style={{ fontSize: "10px", letterSpacing: "2px", color: "#888", fontWeight: 700, marginBottom: "10px" }}>SESSION {s.code} · {s.duration}</div>
                  <h3 style={{ margin: "0 0 8px", fontSize: "16px", fontFamily: "'IBM Plex Sans', sans-serif" }}>{s.title}</h3>
                  <p style={{ margin: "0 0 14px", fontSize: "13px", color: "#666", lineHeight: 1.5 }}>{s.tagline}</p>
                  <div style={{ fontSize: "11px", color: ACCENT, letterSpacing: "1px" }}>VIEW DETAILS ›</div>
                </div>
              ))}
            </div>

            {/* The equation — big display */}
            <div style={{ background: DARK, color: "white", padding: "36px 48px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: "11px", letterSpacing: "3px", color: ACCENT, marginBottom: "16px" }}>THE CORE EQUATION</div>
                <div style={{ fontSize: "28px", fontWeight: 700, lineHeight: 1.2 }}>
                  coding agent =<br />
                  <span style={{ color: "#9BA3B5" }}>AI model</span> + <span style={{ color: ACCENT }}>harness</span>
                </div>
                <div style={{ marginTop: "16px", fontSize: "13px", color: "#9BA3B5", lineHeight: 1.6 }}>
                  If you're not the model, you're the harness.<br />
                  The same model in different harnesses produces dramatically different results.
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                {[["6", "Harness Components"], ["2", "Control Types"], ["6", "Failure Categories"], ["3", "Workshop Sessions"]].map(([n, l]) => (
                  <div key={l} style={{ background: "#1A1F2E", padding: "16px", textAlign: "center" }}>
                    <div style={{ fontSize: "32px", fontWeight: 700, color: ACCENT }}>{n}</div>
                    <div style={{ fontSize: "11px", color: "#9BA3B5", marginTop: "4px", letterSpacing: "0.5px" }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SESSIONS */}
        {tab === "sessions" && (
          <div>
            <div style={{ display: "flex", gap: "6px", marginBottom: "28px" }}>
              {sessions.map(s => (
                <button
                  key={s.id}
                  onClick={() => setActiveSession(s.id)}
                  style={{
                    background: activeSession === s.id ? DARK : "white",
                    color: activeSession === s.id ? "white" : DARK,
                    border: `2px solid ${activeSession === s.id ? DARK : "#D8D2C8"}`,
                    padding: "9px 20px",
                    cursor: "pointer",
                    fontSize: "12px",
                    fontFamily: "inherit",
                    fontWeight: 700,
                    letterSpacing: "0.5px",
                    transition: "all 0.12s",
                  }}
                >
                  {s.code}: {s.title}
                </button>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ background: "white", border: "1px solid #D8D2C8", padding: "24px" }}>
                  <div style={{ fontSize: "10px", letterSpacing: "2.5px", color: "#888", marginBottom: "8px" }}>SESSION {session.code} · {session.duration}</div>
                  <h2 style={{ margin: "0 0 6px", fontSize: "22px", fontFamily: "'IBM Plex Sans', sans-serif" }}>{session.title}</h2>
                  <p style={{ margin: "0 0 20px", color: "#666", fontSize: "13px", fontStyle: "italic" }}>{session.tagline}</p>
                  <div style={{ fontSize: "11px", letterSpacing: "2px", color: "#888", marginBottom: "12px", fontWeight: 700 }}>LEARNING OBJECTIVES</div>
                  {session.objectives.map((obj, i) => (
                    <div key={i} style={{ display: "flex", gap: "12px", marginBottom: "8px" }}>
                      <div style={{ fontFamily: "inherit", fontSize: "11px", color: ACCENT, fontWeight: 700, flexShrink: 0, marginTop: "2px" }}>{String(i + 1).padStart(2, "0")}</div>
                      <div style={{ fontSize: "13px", lineHeight: 1.5 }}>{obj}</div>
                    </div>
                  ))}
                </div>

                <div style={{ background: "white", border: "1px solid #D8D2C8", padding: "24px" }}>
                  <div style={{ fontSize: "11px", letterSpacing: "2px", color: "#888", marginBottom: "14px", fontWeight: 700 }}>PRE-SESSION PREP</div>
                  {session.prep.map((item, i) => (
                    <div key={i} style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
                      <div style={{ width: "14px", height: "14px", border: `2px solid ${DARK}`, flexShrink: 0, marginTop: "2px" }} />
                      <span style={{ fontSize: "13px", lineHeight: 1.5 }}>{item}</span>
                    </div>
                  ))}
                  <div style={{ marginTop: "16px", padding: "12px 14px", background: "#0F1117", color: ACCENT, fontSize: "12px", letterSpacing: "0.5px" }}>
                    <span style={{ opacity: 0.6, marginRight: "8px" }}>DELIVERABLE:</span>{session.deliverable}
                  </div>
                </div>
              </div>

              <div style={{ background: "white", border: "1px solid #D8D2C8", padding: "24px" }}>
                <div style={{ fontSize: "11px", letterSpacing: "2px", color: "#888", marginBottom: "20px", fontWeight: 700 }}>AGENDA</div>
                {session.agenda.map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                      <div style={{ width: "8px", height: "8px", background: i === 0 ? ACCENT : "#D8D2C8", border: `2px solid ${i === 0 ? ACCENT : "#A8A099"}` }} />
                      {i < session.agenda.length - 1 && <div style={{ width: "1px", flex: 1, minHeight: "16px", background: "#D8D2C8", marginTop: "2px" }} />}
                    </div>
                    <div style={{ paddingBottom: "4px" }}>
                      <div style={{ fontSize: "14px", fontWeight: 600, lineHeight: 1.3, fontFamily: "'IBM Plex Sans', sans-serif" }}>{item.segment}</div>
                      <div style={{ fontSize: "11px", color: "#999", marginTop: "3px", fontFamily: "inherit" }}>{item.time} · {item.duration}</div>
                    </div>
                  </div>
                ))}
                <div style={{ marginTop: "16px", padding: "14px", background: "#F4F1EC", border: "1px solid #D8D2C8", fontSize: "12px", fontFamily: "inherit" }}>
                  <div style={{ color: "#888", letterSpacing: "1px", marginBottom: "6px", fontWeight: 700, fontSize: "10px" }}>FELLOW RESOURCES</div>
                  <div style={{ color: "#444" }}>Full script in <code style={{ background: "#D8D2C8", padding: "1px 4px", fontSize: "11px" }}>fellow-guides/SESSION-{session.code}-FELLOW-GUIDE.md</code></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* COMPONENTS */}
        {tab === "components" && (
          <div>
            <div style={{ marginBottom: "24px" }}>
              <p style={{ margin: 0, fontSize: "14px", color: "#555", lineHeight: 1.6, maxWidth: "680px" }}>
                A harness has six components. Each maps to a specific behavior the model can't deliver on its own. If you can't name the failure a component prevents, it probably shouldn't be there.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "24px" }}>
              {components.map(c => (
                <div
                  key={c.id}
                  onClick={() => setActiveComponent(activeComponent === c.id ? null : c.id)}
                  style={{
                    background: "white",
                    border: `1px solid ${activeComponent === c.id ? c.typeColor : "#D8D2C8"}`,
                    borderLeft: `4px solid ${c.typeColor}`,
                    padding: "20px",
                    cursor: "pointer",
                    transition: "all 0.12s",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "10px", letterSpacing: "1.5px", color: c.typeColor, fontWeight: 700, marginBottom: "6px" }}>{c.type}</div>
                      <div style={{ fontSize: "16px", fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 700, marginBottom: "6px" }}>{c.icon} {c.name}</div>
                    </div>
                    <div style={{ color: "#999", fontSize: "16px", marginLeft: "12px", flexShrink: 0 }}>{activeComponent === c.id ? "−" : "+"}</div>
                  </div>
                  <p style={{ margin: 0, fontSize: "13px", color: "#555", lineHeight: 1.55 }}>{c.desc}</p>

                  {activeComponent === c.id && (
                    <div style={{ marginTop: "16px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                      <div style={{ background: "#F4F1EC", padding: "12px" }}>
                        <div style={{ fontSize: "10px", letterSpacing: "1.5px", color: c.typeColor, fontWeight: 700, marginBottom: "8px" }}>RULES</div>
                        {c.rules.map((r, i) => (
                          <div key={i} style={{ fontSize: "12px", lineHeight: 1.5, marginBottom: "5px", display: "flex", gap: "6px" }}>
                            <span style={{ color: c.typeColor, flexShrink: 0 }}>›</span> {r}
                          </div>
                        ))}
                      </div>
                      <div style={{ background: "#FFF5F5", padding: "12px" }}>
                        <div style={{ fontSize: "10px", letterSpacing: "1.5px", color: "#C0392B", fontWeight: 700, marginBottom: "8px" }}>ANTI-PATTERNS</div>
                        {c.antipatterns.map((a, i) => (
                          <div key={i} style={{ fontSize: "12px", lineHeight: 1.5, marginBottom: "5px", display: "flex", gap: "6px" }}>
                            <span style={{ color: "#C0392B", flexShrink: 0 }}>✕</span> {a}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Failure taxonomy */}
            <div style={{ background: DARK, color: "white", padding: "28px 32px" }}>
              <div style={{ fontSize: "11px", letterSpacing: "3px", color: ACCENT, marginBottom: "16px", fontWeight: 700 }}>FAILURE TAXONOMY</div>
              <p style={{ margin: "0 0 20px", fontSize: "13px", color: "#9BA3B5", lineHeight: 1.6 }}>
                Most agent failures aren't model failures. They're configuration failures. The taxonomy names the configuration gap.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                {failureTaxonomy.map(f => (
                  <div key={f.category} style={{ background: "#1A1F2E", padding: "14px 16px" }}>
                    <div style={{ fontSize: "12px", fontWeight: 700, color: ACCENT, marginBottom: "4px" }}>{f.category}</div>
                    <div style={{ fontSize: "12px", color: "#9BA3B5", lineHeight: 1.5, marginBottom: "6px" }}>{f.desc}</div>
                    <div style={{ fontSize: "11px", color: "#6B7280" }}>Fix: {f.fix}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SOURCES */}
        {tab === "sources" && (
          <div>
            <p style={{ margin: "0 0 24px", fontSize: "14px", color: "#555", lineHeight: 1.6 }}>
              This workshop is grounded in the practitioner canon of harness engineering as it emerged in early 2026. Every concept taught in the series traces to one of these primary sources.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "32px" }}>
              {sources.map((s, i) => (
                <div key={i} style={{ background: "white", border: "1px solid #D8D2C8", padding: "24px", display: "grid", gridTemplateColumns: "auto 1fr", gap: "20px", alignItems: "start" }}>
                  <div style={{ width: "36px", height: "36px", background: DARK, color: ACCENT, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", fontWeight: 700, flexShrink: 0 }}>{String(i + 1).padStart(2, "0")}</div>
                  <div>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: "16px", fontWeight: 700, color: DARK, textDecoration: "none", fontFamily: "'IBM Plex Sans', sans-serif", display: "block", marginBottom: "4px" }}>{s.title} ↗</a>
                    <div style={{ fontSize: "12px", color: "#888", marginBottom: "10px" }}>{s.author} · {s.venue}</div>
                    <div style={{ fontSize: "13px", color: "#444", lineHeight: 1.5 }}><span style={{ color: ACCENT, fontWeight: 700 }}>Key contributions: </span>{s.key}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: "white", border: "1px solid #D8D2C8", padding: "28px" }}>
              <h3 style={{ margin: "0 0 20px", fontFamily: "'IBM Plex Sans', sans-serif", fontSize: "17px" }}>Repository Structure</h3>
              <div style={{ fontFamily: "inherit", fontSize: "12px", background: DARK, color: "#E0E0E0", padding: "20px", lineHeight: 1.9 }}>
                <div style={{ color: ACCENT }}>booth-harness/</div>
                <div>├── <span style={{ color: "#7EC8E3" }}>README.md</span> · <span style={{ color: "#6B7280" }}>SETUP.md</span></div>
                <div>├── <span style={{ color: "#A8D8A8" }}>session-01-concepts/</span></div>
                <div>│   └── exercises/ <span style={{ color: "#6B7280" }}># Failure taxonomy + harness design sketch</span></div>
                <div>├── <span style={{ color: "#A8D8A8" }}>session-02-build/</span></div>
                <div>│   ├── BUILD_GUIDE.md <span style={{ color: "#6B7280" }}># Four checkpoints with coaching prompts</span></div>
                <div>│   └── starter-files/</div>
                <div>│       ├── AGENTS.md.template <span style={{ color: "#6B7280" }}># Under-60-line repo guide template</span></div>
                <div>│       ├── task-template.md <span style={{ color: "#6B7280" }}># Two-phase structured task form</span></div>
                <div>│       └── verify.sh <span style={{ color: "#6B7280" }}># Verification loop starter script</span></div>
                <div>├── <span style={{ color: "#A8D8A8" }}>session-03-showcase/</span></div>
                <div>│   └── rubrics/ <span style={{ color: "#6B7280" }}># Showcase rubric + group discussion guide</span></div>
                <div>├── <span style={{ color: "#FFD700" }}>fellow-guides/</span> <span style={{ color: "#6B7280" }}># Full facilitation scripts (3 sessions)</span></div>
                <div>├── student-handouts/ <span style={{ color: "#6B7280" }}># Print-ready reference cards</span></div>
                <div>└── examples/</div>
                <div>    ├── repo-guide-samples/ <span style={{ color: "#6B7280" }}># Complete AGENTS.md reference (Python API)</span></div>
                <div>    ├── sensor-samples/ <span style={{ color: "#6B7280" }}># Custom linter with LLM-consumable errors</span></div>
                <div>    └── structured-task-template/ <span style={{ color: "#6B7280" }}># Completed two-phase task example</span></div>
              </div>
              <div style={{ marginTop: "16px", padding: "14px", background: "#F4F1EC", border: "1px solid #D8D2C8", fontSize: "12px", fontFamily: "inherit" }}>
                <div style={{ color: "#888", letterSpacing: "1px", marginBottom: "6px", fontWeight: 700, fontSize: "10px" }}>QUICK START</div>
                <code style={{ color: "#333", lineHeight: 1.9, display: "block" }}>
                  git clone [repo-url] && cd booth-harness<br />
                  cp session-02-build/starter-files/AGENTS.md.template ./AGENTS.md<br />
                  cp session-02-build/starter-files/verify.sh ./verify.sh<br />
                  open session-02-build/BUILD_GUIDE.md
                </code>
              </div>
            </div>
          </div>
        )}
      </div>

      <div style={{ borderTop: "1px solid #D8D2C8", padding: "18px 48px", background: "white", marginTop: "32px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: "1100px", margin: "0 auto", fontSize: "11px", color: "#999", fontFamily: "inherit", letterSpacing: "0.5px" }}>
          <div>CHICAGO BOOTH CENTER FOR APPLIED AI · HARNESS ENGINEERING WORKSHOP v1.0 · MAY 2026</div>
          <div>SOURCES: BÖCKELER / MARTIN FOWLER · OSMANI · RIZZI / RED HAT · TRIVEDY / LANGCHAIN</div>
        </div>
      </div>
    </div>
  );
}
