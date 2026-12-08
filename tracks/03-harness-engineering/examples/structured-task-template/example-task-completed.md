# Example: Completed Structured Task
# Based on Red Hat's two-phase workflow (Marco Rizzi)

---

## Phase 1: Repository Impact Map (Agent produces; Human approves)

```
financial-api (backend):
  changes:
    - Add CSV serialization for portfolio query results in app/repositories/portfolio_repo.py
    - Add GET /api/v2/portfolio/export endpoint in app/routes/portfolio.py
    - Add PortfolioExportService.export_csv() in app/services/portfolio_service.py

tests/:
  changes:
    - Add tests/services/test_portfolio_export.py (happy path + empty result case)
    - Add tests/routes/test_portfolio_routes.py::test_export_csv_endpoint
```

**HUMAN CHECKPOINT: Review before proceeding to Phase 2**
- [ ] Correct modules identified?
- [ ] No unexpected repos or files listed?
- [ ] Approach makes sense architecturally?

---

## Phase 2: Structured Task (After human approves impact map)

### Task: Add CSV Export for Portfolio Data

### Repository
`financial-api`: Branch: `feature/portfolio-csv-export`

### Description
Add a CSV export endpoint for portfolio query results. Users need to download their portfolio data for offline analysis. Use the existing SBOM export as the pattern reference, same serialization approach, same response headers.

### Acceptance Criteria
- [ ] `GET /api/v2/portfolio/export` returns valid CSV with correct headers
- [ ] Empty portfolio returns 200 with headers-only CSV (not 404)
- [ ] Export is scoped to authenticated user: Cannot export another user's data
- [ ] All existing portfolio tests still pass
- [ ] Linter: zero new errors

### Files Expected to Change
- `app/repositories/portfolio_repo.py`, add `get_all_for_export(user_id)` method
- `app/services/portfolio_service.py`, add `export_csv(user_id) -> Result[str, ExportError]`
- `app/routes/portfolio.py`, add `/export` route with `@require_auth`
- `tests/services/test_portfolio_export.py`, new file, 4 test cases
- `tests/routes/test_portfolio_routes.py`, add 2 route tests

### Files That Must NOT Change
- `migrations/`: Do not touch
- `app/models/`: Schema is frozen for this feature
- Any existing test files other than `test_portfolio_routes.py`

### Context
- Reference pattern: `app/services/sbom_service.py::export_csv()`, follow exactly
- Auth pattern: all routes use `@require_auth` decorator from `app/auth/decorators.py`
- Do not add new pip dependencies

### Definition of Done
1. [ ] `python -m pytest tests/ -v`: All pass
2. [ ] `python -m flake8 app/`: Zero errors
3. [ ] `python -m mypy app/`: Zero type errors
4. [ ] Only listed files were modified
