# AGENTS.md, Example: Python REST API Project
# This is a REFERENCE example. Adapt for your own project.
# Under 60 lines: Specific over complete.

## Project Overview
A FastAPI-based REST API serving financial data to internal dashboards.
Primary language: Python 3.11. Uses SQLAlchemy + PostgreSQL. No ORM magic, raw SQL for complex queries.

## Architecture
- **Structure:** Layered (routes → services → repositories → models)
- **Entry point:** `app/main.py`
- **Key directories:**
  - `app/routes/`: HTTP handlers only, no business logic
  - `app/services/`: All business logic lives here
  - `app/repositories/`: All database access lives here
  - `tests/`: Mirrors `app/` structure exactly

## Coding Standards
- Python 3.11, PEP 8, max line length 100
- Type hints required on all function signatures
- Use `Result[T, E]` pattern (from `returns` library), no bare exceptions in service layer
- SQL queries in `repositories/` only: Never in routes or services

## Testing
- **Run:** `python -m pytest tests/ -v --cov=app`
- **Convention:** Each service method needs a happy-path and at least one error-path test
- **Fixtures:** Use `tests/conftest.py` fixtures, do not create new database connections in tests

## Hard Rules: Never Without Explicit Instruction
- NEVER modify files in `migrations/`: These are managed by Alembic only
- NEVER add business logic to route handlers, services only
- NEVER write raw SQL outside of `app/repositories/`
- NEVER commit with failing tests or linter errors
- NEVER remove the `@require_auth` decorator from any existing route

## Before Submitting
1. `python -m pytest tests/ -v`: All pass
2. `python -m flake8 app/ --max-line-length=100`: Zero errors
3. `python -m mypy app/`: Zero type errors
4. Confirm migrations/ was NOT modified

## When Uncertain
State uncertainty. Offer 2-3 options. Do not guess and proceed.
