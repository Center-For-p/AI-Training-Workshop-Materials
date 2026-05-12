import { useState } from "react";

const sessions = [
  {
    id: 1,
    code: "01",
    title: "Concepts & Architecture",
    duration: "90 min",
    tagline: "Understand the seven-layer model before you build",
    color: "#C8102E",
    objectives: [
      "Articulate why tool-agnosticism matters more than tool selection",
      "Describe each of the seven AgentOS layers and its purpose",
      "Map your own work to each layer in writing",
      "Understand the Chief of Staff agent as a working reference example",
    ],
    agenda: [
      { time: "0:00", segment: "Opening — The Problem Setup", duration: "10 min" },
      { time: "0:10", segment: "Why Tool Choice Is the Wrong Race", duration: "10 min" },
      { time: "0:20", segment: "Seven Layers Walkthrough (with live reference)", duration: "30 min" },
      { time: "0:50", segment: "Fellow Live Demo", duration: "15 min" },
      { time: "1:05", segment: "Layer-Mapping Exercise (individual)", duration: "15 min" },
      { time: "1:20", segment: "Pair Share + Closing", duration: "10 min" },
    ],
    prep: [
      "Listen to the source episode: AI Daily Brief — How To Build a Personal Agentic Operating System",
      "Complete SETUP.md — install and test your chosen tool",
      "Clone the workshop repo and review the starter templates",
      "Read the Chief of Staff example agent",
    ],
    deliverable: "Completed layer-mapping exercise worksheet",
  },
  {
    id: 2,
    code: "02",
    title: "Hands-On Build",
    duration: "120 min",
    tagline: "Build Layers 1–3 and run a live skill against real data",
    color: "#1B4F8A",
    objectives: [
      "Complete a specific, testable identity file",
      "Create at least one focused context file",
      "Build and live-test at least one documented skill",
      "Understand what a working AgentOS foundation feels like in practice",
    ],
    agenda: [
      { time: "0:00", segment: "Opening — Frame the Build", duration: "15 min" },
      { time: "0:15", segment: "Checkpoint 1 — Identity (interview + draft)", duration: "30 min" },
      { time: "0:45", segment: "Checkpoint 2 — Context (focused files)", duration: "20 min" },
      { time: "1:05", segment: "Checkpoint 3 — Skills (build + live test)", duration: "30 min" },
      { time: "1:35", segment: "Layers 4–7 Stretch Work", duration: "15 min" },
      { time: "1:50", segment: "Closing Debrief", duration: "10 min" },
    ],
    prep: [
      "Bring your laptop with your chosen tool set up and tested",
      "Have your layer-mapping exercise from Session 01 open for reference",
      "Think of 3 recurring tasks you do weekly — these become skill candidates",
      "Review the BUILD_GUIDE.md before arriving",
    ],
    deliverable: "Working identity.md + at least one context file + at least one tested skill",
  },
  {
    id: 3,
    code: "03",
    title: "Showcase & Critique",
    duration: "90–120 min",
    tagline: "Present your system, receive structured peer feedback",
    color: "#2D6A4F",
    objectives: [
      "Demonstrate a working AgentOS to peers",
      "Give and receive structured critique using Strength → Challenge → Build format",
      "Identify gaps and next-layer opportunities in your own system",
      "Articulate organizational and ethical implications of agent deployment",
    ],
    agenda: [
      { time: "0:00", segment: "Opening — Frame the Showcase", duration: "5 min" },
      { time: "0:05", segment: "Individual Showcases (8 min × N students)", duration: "Variable" },
      { time: "Variable", segment: "Group Discussion — Patterns & Implications", duration: "25 min" },
      { time: "Variable", segment: "Accountability Round — Next Action per Student", duration: "5 min" },
    ],
    prep: [
      "Refine your AgentOS between Session 02 and 03 using it on real work",
      "Update your memory log with observations from the past week",
      "Prepare a 5-minute presentation covering: who you built for, what you built, what surprised you, what's next",
      "Review the showcase rubric in the repo",
    ],
    deliverable: "Live demo + one documented next action commitment",
  },
];

const layers = [
  { num: 1, name: "Identity", icon: "◈", desc: "Who you are, your communication style, your values, and the non-negotiable rules your agent must enforce when acting on your behalf.", question: "What should my agent NEVER do?", pitfall: "Too generic — could describe anyone. Push for rules only you would have." },
  { num: 2, name: "Context", icon: "◉", desc: "Small, current, dated files capturing what's happening in your world — projects, priorities, stakeholders, deadlines. Never one massive doc.", question: "What does my agent need to know about my world right now?", pitfall: "One giant stale document. Keep 3–5 files, each under 300 words, each dated." },
  { num: 3, name: "Skills", icon: "◆", desc: "Repeatable instruction sets — recipes your agent follows to produce consistent outputs for tasks you perform regularly.", question: "What do I do every week that follows a predictable pattern?", pitfall: "Vague triggers and no output format. A good skill has 5 components: trigger, inputs, steps, format, quality check." },
  { num: 4, name: "Memory", icon: "◎", desc: "A running log of past decisions, preferences, and learned patterns — the institutional knowledge your agent should carry forward.", question: "What took months to learn that a new assistant should just know?", pitfall: "Not maintaining it. Every time you significantly edit an agent's output, that's a memory entry waiting to be written." },
  { num: 5, name: "Connections", icon: "◇", desc: "The integrations between your agent and the tools it needs — email, calendar, Slack, databases. Start read-only.", question: "What data does my agent need to do its job?", pitfall: "Granting write access too early. Observe behavior for 2–4 weeks before any autonomous actions." },
  { num: 6, name: "Verification", icon: "◑", desc: "Guardrails defining what your agent can do autonomously versus what requires your explicit approval.", question: "What would cost me most if the agent got it wrong?", pitfall: "Making everything autonomous or everything a hard stop. The calibration between them is the real design work." },
  { num: 7, name: "Automations", icon: "◐", desc: "End-to-end sequences that chain skills, connections, and memory to run workflows with minimal human involvement.", question: "What workflow do I wish I could set and forget?", pitfall: "Building automations before Layers 1–3 are solid. Fast + wrong = expensive. Foundation first." },
];

const resources = [
  { label: "Source Podcast Episode", desc: "AI Daily Brief — How To Build a Personal Agentic Operating System (Nufar Gaspar)", url: "https://aidbagentos.ai/resources", type: "podcast" },
  { label: "Free AgentOS Program", desc: "Self-paced 12-project program from AI Daily Brief — excellent pre-reading for students", url: "https://aidbagentos.ai", type: "program" },
  { label: "Session 01 — Fellow Guide", desc: "Full facilitation script with talking points, timing, and Q&A guidance", url: "#", type: "guide" },
  { label: "Session 02 — Fellow Guide", desc: "Build lab coaching guide with common failure modes and intervention tactics", url: "#", type: "guide" },
  { label: "Session 03 — Fellow Guide", desc: "Showcase facilitation, group discussion prompts, and accountability close", url: "#", type: "guide" },
  { label: "Starter Templates", desc: "All seven layer templates in the GitHub repo — ready to clone", url: "#", type: "repo" },
  { label: "Chief of Staff Example", desc: "Complete reference AgentOS: identity, context, and one skill fully built out", url: "#", type: "example" },
  { label: "Showcase Rubric", desc: "Evaluation dimensions for fellows + critique language and group discussion guide", url: "#", type: "rubric" },
];

const typeColors = {
  podcast: "#C8102E",
  program: "#1B4F8A",
  guide: "#2D6A4F",
  repo: "#6B4F9E",
  example: "#B86A00",
  rubric: "#1A6B6B",
};

export default function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [activeSession, setActiveSession] = useState(1);
  const [activeLayer, setActiveLayer] = useState(null);

  const session = sessions.find((s) => s.id === activeSession);

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      background: "#F9F7F2",
      minHeight: "100vh",
      color: "#1A1A1A",
    }}>
      {/* Header */}
      <div style={{
        background: "#C8102E",
        color: "white",
        padding: "0",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, right: 0, width: "40%", height: "100%",
          background: "linear-gradient(135deg, transparent 40%, rgba(0,0,0,0.15) 100%)",
          pointerEvents: "none",
        }} />
        <div style={{ padding: "36px 48px 28px", position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "24px" }}>
            <div>
              <div style={{ fontSize: "11px", letterSpacing: "3px", fontFamily: "'Helvetica Neue', sans-serif", fontWeight: 600, opacity: 0.8, marginBottom: "8px", textTransform: "uppercase" }}>
                CENTER FOR APPLIED AI · CHICAGO BOOTH
              </div>
              <h1 style={{ margin: 0, fontSize: "36px", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.5px" }}>
                AgentOS Workshop Series
              </h1>
              <p style={{ margin: "10px 0 0", opacity: 0.85, fontSize: "16px", fontFamily: "'Helvetica Neue', sans-serif", fontWeight: 300 }}>
                A three-session curriculum for building personal agentic operating systems
              </p>
            </div>
          </div>
          {/* Nav */}
          <div style={{ display: "flex", gap: "4px", marginTop: "28px" }}>
            {["overview", "sessions", "layers", "resources"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  background: activeTab === tab ? "white" : "transparent",
                  color: activeTab === tab ? "#C8102E" : "white",
                  border: activeTab === tab ? "none" : "1px solid rgba(255,255,255,0.4)",
                  padding: "8px 20px",
                  borderRadius: "4px 4px 0 0",
                  cursor: "pointer",
                  fontSize: "13px",
                  fontFamily: "'Helvetica Neue', sans-serif",
                  fontWeight: 600,
                  letterSpacing: "0.5px",
                  textTransform: "capitalize",
                  transition: "all 0.15s",
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "40px 48px", maxWidth: "1100px", margin: "0 auto" }}>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px", marginBottom: "40px" }}>
              <div style={{ background: "white", border: "1px solid #E5E0D8", borderRadius: "6px", padding: "32px" }}>
                <h2 style={{ margin: "0 0 16px", fontSize: "20px", color: "#C8102E" }}>About This Series</h2>
                <p style={{ margin: "0 0 16px", lineHeight: 1.7, color: "#333", fontSize: "15px" }}>
                  Inspired by Nufar Gaspar and Nathaniel Whittemore's <em>AI Daily Brief</em> episode on building a personal Agentic Operating System, this workshop series gives Booth students a hands-on path from concept to working system in three sessions.
                </p>
                <p style={{ margin: 0, lineHeight: 1.7, color: "#333", fontSize: "15px" }}>
                  The AgentOS is a portable, seven-layer foundation — identity, context, skills, memory, connections, verification, and automations — that travels across any AI tool or model. The workshop is tool-agnostic; students build with Claude, ChatGPT, Cursor, or any agentic tool of their choice.
                </p>
              </div>
              <div style={{ background: "white", border: "1px solid #E5E0D8", borderRadius: "6px", padding: "32px" }}>
                <h2 style={{ margin: "0 0 16px", fontSize: "20px", color: "#1B4F8A" }}>Design Principles</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {[
                    ["Tool-agnostic", "Students work in Claude, ChatGPT, or Cursor — the OS works on all of them"],
                    ["Mixed audience", "Designed for mostly-business, some-technical cohorts — no coding required"],
                    ["Build, not lecture", "Session 02 is a full build lab; Session 01 and 03 serve as bookends"],
                    ["Real work input", "Students build for their actual professional context, not a hypothetical"],
                    ["Compound returns", "The OS compounds — each new agent inherits everything already built"],
                  ].map(([title, desc]) => (
                    <div key={title} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#1B4F8A", marginTop: "7px", flexShrink: 0 }} />
                      <div>
                        <span style={{ fontWeight: 700, fontSize: "14px" }}>{title}:</span>{" "}
                        <span style={{ fontSize: "14px", color: "#555" }}>{desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Session cards */}
            <h2 style={{ margin: "0 0 20px", fontSize: "22px", borderBottom: "2px solid #E5E0D8", paddingBottom: "12px" }}>Workshop Structure</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px", marginBottom: "40px" }}>
              {sessions.map((s) => (
                <div
                  key={s.id}
                  onClick={() => { setActiveSession(s.id); setActiveTab("sessions"); }}
                  style={{
                    background: "white",
                    border: `2px solid ${s.color}20`,
                    borderTop: `4px solid ${s.color}`,
                    borderRadius: "6px",
                    padding: "24px",
                    cursor: "pointer",
                    transition: "transform 0.15s, box-shadow 0.15s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.08)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ fontSize: "12px", fontFamily: "sans-serif", color: s.color, fontWeight: 700, letterSpacing: "1px", marginBottom: "8px" }}>SESSION {s.code} · {s.duration}</div>
                  <h3 style={{ margin: "0 0 8px", fontSize: "18px" }}>{s.title}</h3>
                  <p style={{ margin: "0 0 16px", fontSize: "13px", color: "#666", lineHeight: 1.5 }}>{s.tagline}</p>
                  <div style={{ fontSize: "12px", color: s.color, fontFamily: "sans-serif", fontWeight: 600 }}>View details →</div>
                </div>
              ))}
            </div>

            {/* Quick stats */}
            <div style={{ background: "#1A1A1A", color: "white", borderRadius: "6px", padding: "32px 40px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "24px" }}>
              {[
                ["3", "Workshop Sessions"],
                ["7", "AgentOS Layers"],
                ["4", "Supported Tools"],
                ["14+", "Templates & Guides"],
              ].map(([num, label]) => (
                <div key={label} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "42px", fontWeight: 700, color: "#C8102E", lineHeight: 1 }}>{num}</div>
                  <div style={{ fontSize: "13px", fontFamily: "sans-serif", color: "#AAA", marginTop: "6px" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SESSIONS TAB */}
        {activeTab === "sessions" && (
          <div>
            <div style={{ display: "flex", gap: "8px", marginBottom: "32px" }}>
              {sessions.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveSession(s.id)}
                  style={{
                    background: activeSession === s.id ? s.color : "white",
                    color: activeSession === s.id ? "white" : "#333",
                    border: `2px solid ${activeSession === s.id ? s.color : "#E5E0D8"}`,
                    padding: "10px 24px",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontFamily: "sans-serif",
                    fontWeight: 600,
                    transition: "all 0.15s",
                  }}
                >
                  Session {s.code}: {s.title}
                </button>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
              {/* Left column */}
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ background: "white", border: "1px solid #E5E0D8", borderRadius: "6px", padding: "28px" }}>
                  <div style={{ fontSize: "11px", fontFamily: "sans-serif", color: session.color, fontWeight: 700, letterSpacing: "1.5px", marginBottom: "8px" }}>SESSION {session.code} · {session.duration}</div>
                  <h2 style={{ margin: "0 0 8px", fontSize: "24px" }}>{session.title}</h2>
                  <p style={{ margin: "0 0 20px", color: "#666", fontStyle: "italic" }}>{session.tagline}</p>
                  <h3 style={{ margin: "0 0 12px", fontSize: "15px", fontFamily: "sans-serif", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", color: "#888" }}>Learning Objectives</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {session.objectives.map((obj, i) => (
                      <div key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                        <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: session.color, color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontFamily: "sans-serif", fontWeight: 700, flexShrink: 0, marginTop: "1px" }}>{i + 1}</div>
                        <span style={{ fontSize: "14px", lineHeight: 1.5 }}>{obj}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ background: "white", border: "1px solid #E5E0D8", borderRadius: "6px", padding: "28px" }}>
                  <h3 style={{ margin: "0 0 16px", fontSize: "15px", fontFamily: "sans-serif", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", color: "#888" }}>Student Prep (Before Session)</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {session.prep.map((item, i) => (
                      <div key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                        <div style={{ width: "16px", height: "16px", border: `2px solid ${session.color}`, borderRadius: "3px", flexShrink: 0, marginTop: "2px" }} />
                        <span style={{ fontSize: "14px", lineHeight: 1.5 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: "20px", padding: "14px 16px", background: `${session.color}10`, borderLeft: `3px solid ${session.color}`, borderRadius: "3px" }}>
                    <div style={{ fontSize: "11px", fontFamily: "sans-serif", fontWeight: 700, color: session.color, marginBottom: "4px" }}>SESSION DELIVERABLE</div>
                    <div style={{ fontSize: "14px", lineHeight: 1.5 }}>{session.deliverable}</div>
                  </div>
                </div>
              </div>

              {/* Right column — agenda */}
              <div style={{ background: "white", border: "1px solid #E5E0D8", borderRadius: "6px", padding: "28px" }}>
                <h3 style={{ margin: "0 0 20px", fontSize: "15px", fontFamily: "sans-serif", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", color: "#888" }}>Session Agenda</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                  {session.agenda.map((item, i) => (
                    <div key={i} style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingBottom: i < session.agenda.length - 1 ? "0" : "0" }}>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                        <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: session.color, flexShrink: 0, marginTop: "16px" }} />
                        {i < session.agenda.length - 1 && <div style={{ width: "2px", flex: 1, minHeight: "24px", background: "#E5E0D8" }} />}
                      </div>
                      <div style={{ paddingBottom: "20px", flex: 1 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                          <div style={{ fontSize: "15px", fontWeight: 600, lineHeight: 1.3, paddingTop: "10px" }}>{item.segment}</div>
                          <div style={{ fontSize: "12px", fontFamily: "sans-serif", color: session.color, fontWeight: 600, flexShrink: 0, marginLeft: "12px" }}>{item.duration}</div>
                        </div>
                        <div style={{ fontSize: "12px", fontFamily: "sans-serif", color: "#999", marginTop: "2px" }}>{item.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: "8px", padding: "16px", background: "#F9F7F2", borderRadius: "4px", border: "1px solid #E5E0D8" }}>
                  <div style={{ fontSize: "12px", fontFamily: "sans-serif", color: "#888", marginBottom: "6px", fontWeight: 600 }}>FELLOW RESOURCES</div>
                  <div style={{ fontSize: "13px", color: "#555" }}>Full facilitation script, coaching guide, and discussion prompts in <code style={{ background: "#E5E0D8", padding: "1px 5px", borderRadius: "3px", fontSize: "12px" }}>/fellow-guides/SESSION-{session.code}-FELLOW-GUIDE.md</code></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LAYERS TAB */}
        {activeTab === "layers" && (
          <div>
            <p style={{ margin: "0 0 28px", fontSize: "16px", color: "#555", lineHeight: 1.6, maxWidth: "680px" }}>
              The seven layers form a stack — each one builds on the previous. Start with Identity. A well-built Layer 1 makes every subsequent layer faster and more useful.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {layers.map((layer) => (
                <div
                  key={layer.num}
                  onClick={() => setActiveLayer(activeLayer === layer.num ? null : layer.num)}
                  style={{
                    background: "white",
                    border: `1px solid ${activeLayer === layer.num ? "#C8102E" : "#E5E0D8"}`,
                    borderLeft: `4px solid ${activeLayer === layer.num ? "#C8102E" : "#1B4F8A"}`,
                    borderRadius: "6px",
                    padding: "20px 24px",
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: activeLayer === layer.num ? "16px" : "0" }}>
                    <div style={{ width: "36px", height: "36px", background: "#1B4F8A", color: "white", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", flexShrink: 0 }}>{layer.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "11px", fontFamily: "sans-serif", color: "#888", fontWeight: 600, letterSpacing: "1px" }}>LAYER {layer.num}</div>
                      <div style={{ fontSize: "17px", fontWeight: 700 }}>{layer.name}</div>
                    </div>
                    <div style={{ fontSize: "18px", color: "#999", fontFamily: "sans-serif" }}>{activeLayer === layer.num ? "−" : "+"}</div>
                  </div>
                  {activeLayer === layer.num && (
                    <div>
                      <p style={{ margin: "0 0 14px", fontSize: "14px", lineHeight: 1.65, color: "#333" }}>{layer.desc}</p>
                      <div style={{ background: "#F0F6FF", borderRadius: "4px", padding: "12px 14px", marginBottom: "12px" }}>
                        <div style={{ fontSize: "11px", fontFamily: "sans-serif", fontWeight: 700, color: "#1B4F8A", marginBottom: "4px" }}>KEY QUESTION</div>
                        <div style={{ fontSize: "14px", fontStyle: "italic" }}>"{layer.question}"</div>
                      </div>
                      <div style={{ background: "#FFF5F5", borderRadius: "4px", padding: "12px 14px" }}>
                        <div style={{ fontSize: "11px", fontFamily: "sans-serif", fontWeight: 700, color: "#C8102E", marginBottom: "4px" }}>COMMON PITFALL</div>
                        <div style={{ fontSize: "14px", color: "#555" }}>{layer.pitfall}</div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div style={{ marginTop: "24px", background: "#1A1A1A", color: "white", borderRadius: "6px", padding: "24px 32px" }}>
              <h3 style={{ margin: "0 0 12px", fontSize: "16px" }}>The Maintenance Rule</h3>
              <p style={{ margin: 0, fontSize: "14px", color: "#CCC", lineHeight: 1.65 }}>
                An unmaintained AgentOS has roughly an <strong style={{ color: "#C8102E" }}>eight-week shelf life</strong> before context files go stale and skills become irrelevant. Build a monthly retrospective into your practice: which parts of your OS are outdated, underused, or need updating? The system compounds — but only if it's maintained.
              </p>
            </div>
          </div>
        )}

        {/* RESOURCES TAB */}
        {activeTab === "resources" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "32px" }}>
              {resources.map((r, i) => (
                <div key={i} style={{ background: "white", border: "1px solid #E5E0D8", borderTop: `3px solid ${typeColors[r.type]}`, borderRadius: "6px", padding: "20px 24px" }}>
                  <div style={{ fontSize: "11px", fontFamily: "sans-serif", color: typeColors[r.type], fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", marginBottom: "8px" }}>{r.type}</div>
                  <div style={{ fontSize: "16px", fontWeight: 700, marginBottom: "6px" }}>{r.label}</div>
                  <div style={{ fontSize: "13px", color: "#666", lineHeight: 1.5 }}>{r.desc}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "white", border: "1px solid #E5E0D8", borderRadius: "6px", padding: "32px" }}>
              <h2 style={{ margin: "0 0 20px", fontSize: "20px" }}>GitHub Repo Structure</h2>
              <div style={{ fontFamily: "'Courier New', monospace", fontSize: "13px", background: "#1A1A1A", color: "#E8E8E8", padding: "24px", borderRadius: "6px", lineHeight: 1.8 }}>
                <div style={{ color: "#C8102E" }}>booth-agentos/</div>
                <div>├── <span style={{ color: "#7EC8E3" }}>README.md</span></div>
                <div>├── <span style={{ color: "#7EC8E3" }}>SETUP.md</span> <span style={{ color: "#666" }}># Tool setup for Claude, ChatGPT, Cursor</span></div>
                <div>├── <span style={{ color: "#A8D8A8" }}>session-01-concepts/</span></div>
                <div>│   └── exercises/ <span style={{ color: "#666" }}># Layer-mapping exercise</span></div>
                <div>├── <span style={{ color: "#A8D8A8" }}>session-02-build/</span></div>
                <div>│   ├── BUILD_GUIDE.md <span style={{ color: "#666" }}># Step-by-step build instructions</span></div>
                <div>│   ├── starter-templates/ <span style={{ color: "#666" }}># One template per layer</span></div>
                <div>│   │   ├── identity/</div>
                <div>│   │   ├── context/</div>
                <div>│   │   ├── skills/</div>
                <div>│   │   ├── memory/</div>
                <div>│   │   ├── connections/</div>
                <div>│   │   ├── verification/</div>
                <div>│   │   └── automations/</div>
                <div>│   └── tool-guides/ <span style={{ color: "#666" }}># Claude / ChatGPT / Cursor setup</span></div>
                <div>├── <span style={{ color: "#A8D8A8" }}>session-03-showcase/</span></div>
                <div>│   └── rubrics/ <span style={{ color: "#666" }}># Evaluation dimensions + critique format</span></div>
                <div>├── <span style={{ color: "#FFD700" }}>fellow-guides/</span> <span style={{ color: "#666" }}># Full facilitation scripts (3 sessions)</span></div>
                <div>├── student-handouts/ <span style={{ color: "#666" }}># Print-ready reference cards</span></div>
                <div>└── examples/</div>
                <div>    └── chief-of-staff-agent/ <span style={{ color: "#666" }}># Complete reference AgentOS</span></div>
              </div>

              <div style={{ marginTop: "24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div style={{ padding: "16px", background: "#F0F6FF", borderRadius: "4px", border: "1px solid #C8D8F0" }}>
                  <div style={{ fontSize: "12px", fontFamily: "sans-serif", fontWeight: 700, color: "#1B4F8A", marginBottom: "8px" }}>QUICK START FOR STUDENTS</div>
                  <code style={{ fontSize: "12px", color: "#333", lineHeight: 1.8, display: "block" }}>
                    git clone [repo-url]<br />
                    cd booth-agentos<br />
                    cp -r session-02-build/starter-templates my-agentos<br />
                    open my-agentos/identity/identity-template.md
                  </code>
                </div>
                <div style={{ padding: "16px", background: "#FFF5F5", borderRadius: "4px", border: "1px solid #F0C8C8" }}>
                  <div style={{ fontSize: "12px", fontFamily: "sans-serif", fontWeight: 700, color: "#C8102E", marginBottom: "8px" }}>EXTERNAL RESOURCES</div>
                  <div style={{ fontSize: "13px", lineHeight: 1.8 }}>
                    <a href="https://aidbagentos.ai" style={{ color: "#C8102E", display: "block" }}>aidbagentos.ai — Free AgentOS program</a>
                    <a href="https://aidailybrief.ai" style={{ color: "#C8102E", display: "block" }}>aidailybrief.ai — Source podcast</a>
                    <a href="https://enterpriseclaw.ai" style={{ color: "#C8102E", display: "block" }}>enterpriseclaw.ai — Org-scale rollout</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ borderTop: "1px solid #E5E0D8", padding: "20px 48px", background: "white", marginTop: "40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ fontSize: "13px", color: "#888", fontFamily: "sans-serif" }}>
            Chicago Booth Center for Applied AI · AgentOS Workshop Series v1.0 · May 2026
          </div>
          <div style={{ fontSize: "13px", color: "#888", fontFamily: "sans-serif" }}>
            Based on Nufar Gaspar & Nathaniel Whittemore · <em>The AI Daily Brief</em>
          </div>
        </div>
      </div>
    </div>
  );
}
