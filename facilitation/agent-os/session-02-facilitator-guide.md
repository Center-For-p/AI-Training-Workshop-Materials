# Fellow Guide: Session 02: Hands-On Build
**Center for Applied AI | Chicago Booth School of Business**
*AgentOS Workshop Series*

---

## Session Overview

| Element | Details |
|---------|---------|
| Duration | 120 minutes |
| Format | Station-based build lab with fellow coaching |
| Goal | Every student leaves with a working Layers 1 to 3 and has run at least one live skill against real data from their work |
| Materials | Laptops with tools set up, starter templates cloned, `build-guide.md` open |

---

## Fellow Preparation Checklist
- [ ] Build your own complete AgentOS before this session, you cannot coach what you haven't done
- [ ] Test all three checkpoint prompts in `tracks/01-agent-os/build-guide.md` with your own data
- [ ] Know the most common failure modes (see Coaching section below)
- [ ] Set up a shared doc or Slack thread for students to paste questions
- [ ] Prepare 2 to 3 examples of real outputs from your own skills to show as benchmarks
- [ ] Have the example Chief of Staff agent open and ready to reference

---

## Opening (0:00 to 0:15): Frame the Build

Start with a brief re-anchor: Don't re-lecture, just reset the context:

> "Last session we mapped the seven layers conceptually. Today you build. The goal isn't to finish all seven layers, the goal is to have a working system by the end of this session that you can demonstrate next time.
>
> Most of you will finish Layers 1, 2, and 3. Some of you will get further. That's fine. The foundation is what matters, everything else compounds on top of it.
>
> One thing I want you to keep in mind: the hardest part of today isn't the technology. It's the articulation. You will know your own work better than any tool does, the bottleneck is your ability to put that knowledge into words. That's the real work of today."

Quick logistics:
- `tracks/01-agent-os/build-guide.md` is your step-by-step. Follow the checkpoints in order
- Raise your hand or ping the shared thread when you're stuck, don't sit on a blocker for more than 5 minutes
- You can work with the person next to you, discussing your identity file with another human often reveals things you wouldn't have noticed alone

---

## Build Flow (0:15 to 1:30)

This session runs as an open build lab. Students work through `build-guide.md` at their own pace. Your job as fellow is to circulate, unblock, and calibrate.

**Suggested circulation rhythm:**
- Minutes 15 to 45: Focus on Layer 1 (Identity), this is where students get stuck most
- Minutes 45 to 75: Shift attention to Layer 2 (Context) and early Layer 3 (Skills)
- Minutes 75 to 105: Help students run their first live skill demo; start coaching on quality
- Minutes 105 to 120: Closing debrief

---

## Coaching Section: What to Watch For

### Layer 1 Problems

**Problem: Identity is too generic**
Signs: "I am a professional who values communication and teamwork."
Coaching: Ask them to tell you about the last time they strongly disagreed with a colleague's approach and what they did. That story often contains the specific values and rules that make a great identity file. Help them translate the story into concrete rules.

**Problem: Too many rules, feels like a legal document**
Signs: 20+ bullet points of rules, each highly specific
Coaching: Ask which 3 they'd be most upset if the agent violated. Those are the hard rules. The rest can be guidelines, not rules.

**Problem: Identity sounds like a job description**
Signs: "My role is to oversee cross-functional projects and ensure stakeholder alignment."
Coaching: Ask: "If I hired two different people with that job description, would they make the same decisions? Probably not. What makes YOUR decisions different from someone else in your role?"

---

### Layer 2 Problems

**Problem: Context is a giant wall of text**
Signs: 800-word context file covering everything
Coaching: Ask them to pick their three most active projects and create a separate 150-word file for each. The discipline of keeping files small forces prioritization.

**Problem: Context is too abstract**
Signs: "I am working on several strategic initiatives."
Coaching: Ask: "What's the actual deliverable? Who needs it by when? What could go wrong?" Push for specifics.

---

### Layer 3 Problems

**Problem: Skill instructions are too vague to be reproducible**
Signs: "Draft a good email response", no input spec, no format, no quality check
Coaching: Walk them through the five questions: What triggers this? What information do you need? What's the exact format of the output? Show me an example output. What would make you reject what the agent produced?

**Problem: Student can't think of a skill**
Coaching: Ask them: "Walk me through your last Monday. What did you produce by end of day? Was any of it something you produce every week?" Almost always reveals at least one skill candidate.

---

### Live Demo Problems

**Problem: Output is generic despite identity and context files**
Common cause: The identity/context files weren't actually included in the conversation, they were in a separate tab. Have student paste them directly into the current conversation.

**Problem: Tool is behaving unexpectedly / making things up**
Coaching: Add this to the verification rules file, they've discovered a failure mode. This is the system working as intended. Have them document what the agent got wrong and what rule would have prevented it.

**Problem: Student pasted everything but output is still weak**
Usually means identity or context files are too generic. Return to coaching on specificity above.

---

## Closing Debrief (1:45 to 2:00)

Bring the room back together. Go around quickly (popcorn style, anyone can jump in):

**Prompt 1:** *"What's the most useful thing you built today?"*

**Prompt 2:** *"What did building your identity file reveal about how you actually work?"*

**Prompt 3:** *"What's one thing you wish your agent already knew that you didn't have time to document today?"* (This is a preview of the ongoing maintenance discipline.)

Close with:
> "What you have right now is a foundation. It's rough. It will get better. The most important thing is that it exists, because now every agent you build inherits this instead of starting from zero.
>
> Before Session 03, keep using it. Run your real tasks through it. Notice where it gets things wrong. Update your memory log. Refine your skills. bring the live version to the demo, not a polished demo, your actual working system."

---

## Timing Summary

| Segment | Time |
|---------|------|
| Opening / Frame the Build | 15 min |
| Layer 1: Identity build | 30 min |
| Layer 2: Context build | 20 min |
| Layer 3: Skills build + live test | 30 min |
| Layers 4 to 7 stretch work | 15 min |
| Closing debrief | 10 min |
| **Total** | **120 min** |
