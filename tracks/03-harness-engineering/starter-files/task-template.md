# Structured Task Template
# Use this template for every task you give an agent. Vague in = vague out.

---

## Task: [SHORT TITLE]

### Repository
`[repo-name]`: [branch to work on]

### Description
[2-4 sentences: what needs to be done and why. Focus on the WHAT, not the HOW.]

### Acceptance Criteria
- [ ] [Specific, verifiable outcome 1]
- [ ] [Specific, verifiable outcome 2]
- [ ] All existing tests still pass
- [ ] Linter shows zero new errors

### Files Expected to Change
<!-- Agent MUST touch these -->
- `[path/to/file.py]`, [what changes here]
- `[path/to/test_file.py]`, [what tests to add]

### Files That Must NOT Change
<!-- Agent is forbidden from touching these without explicit approval -->
- `[path/to/critical-file]`
- `[any migration files]`

### Context & Constraints
- [Existing pattern to follow: E.g., "see how `UserService` handles this same pattern"]
- [Constraint: E.g., "must be backward compatible with v1 API"]
- [Dependency constraint: E.g., "do not add new packages"]

### Definition of Done
Before marking complete, the agent MUST confirm:
1. [ ] Acceptance criteria above are all met
2. [ ] `[test command]` passes
3. [ ] `[lint command]` passes
4. [ ] No files outside "Expected to Change" were modified

---
*Template version 1.0, update as you discover new failure modes*
