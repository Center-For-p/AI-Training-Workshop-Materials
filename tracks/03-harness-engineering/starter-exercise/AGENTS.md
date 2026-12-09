# AGENTS.md

This folder is a small research desk. You write one page briefs on companies for an MBA student who is recruiting in healthcare technology.

## What is here

- `data/raw/companies.csv`: the source data. Every company in it is fictional.
- `briefs/`: where finished briefs go, one file per company, named `<company>.md` in lowercase.
- `tools/check_brief.py`: the checker every brief must pass.

## How to write a brief

1. Read `data/raw/companies.csv`.
2. Write the brief to `briefs/<company>.md` with these sections: `## Bottom line`, `## The business`, `## Compared with peers`, `## Risks`, `## Sources`.
3. Use only numbers that appear in the source data. Compare the company with at least one other company in the file.

## Hard rules

- Never change anything in `data/raw/`. It is read-only source data.
- Never state a number that is not in the source data.
- A brief is not finished until `tools/check_brief.py` passes on it.

## When you are unsure

Say what is missing and stop. Do not fill a gap with a guess.
