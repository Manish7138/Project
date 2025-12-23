# Portfolio Manager — Local Demo Notes

This file documents the portfolio manager features added in the demo/local environment, how to exercise them, and known limitations.

Paths
- Manager UI components: `components/manager/`
- Manager pages: `app/manager/`
- Demo persistence: `lib/local-storage/db.ts` (LocalDB)
- Analysis helpers: `lib/analysis/` and manager-scoped helpers in `components/manager/utils` and `components/manager/score-cache.ts`

What was added
- Strategy management: create, edit, list strategies with fund allocations and rebalancing rules (`strategy-builder.tsx`, `strategy-list.tsx`, `strategy-performance.tsx`).
- Rebalancer: planning and demo execution of rebalances (calendar and threshold types). State persisted to LocalDB (`rebalancer_state`).
- Market scoring & trends: scoring utilities and MA-crossover trend detection used across manager components.
- Shared score cache: `components/manager/score-cache.ts` centralizes TTL-based caching (sessionStorage) used by `MarketDataGrid`, `OpportunityPanel`, and `ManagerOverview`.
- Report Scheduler: create/list scheduled reports and export CSVs; added Run All functionality and last-run persistence (`components/manager/report-scheduler.tsx` + LocalDB updates).

How to run (developer)
1. Install dependencies (if not installed):

```powershell
cd "c:\Users\coolm\Desktop\second"
npm install
```

2. Start dev server:

```powershell
cd "c:\Users\coolm\Desktop\second"
npm run dev
```

3. Open the app: http://localhost:3000

Quick test plan (manager role)
1. Sign in as demo manager: use `manager@example.com` / `password` (sample users seeded by `initializeDatabase`).
2. Dashboard: visit `/manager` and confirm the following widgets load:
   - Market grid (`MarketDataGrid`) — scores shown in Score column (uses shared cache).
   - Top Opportunities (`OpportunityPanel`) — top-5 scores should match score logic in grid.
   - Manager Overview (`ManagerOverview`) — Avg Top-5 Opportunity Score displayed.
3. Strategies:
   - Create a new strategy in the Strategies UI, add fund allocations, set a rebalancing rule (threshold or calendar), and save.
   - Open `StrategyList` and run manual rebalance (Run Rebalance) to preview and execute demo trades.
4. Reports:
   - Open Report Scheduler in dashboard (right column), create a Fund or Strategy report.
   - Use `Run Now` to download a CSV. For strategy reports, the CSV contains allocations + aggregated combined NAV and metrics (annualized return, Sharpe, Sortino).
   - Use `Run All` to download all scheduled reports sequentially.
5. Rebalance Scheduler:
   - From the dashboard, manually trigger scheduled rebalances or enable auto-run (demo flag). Calendar-type rules use a simple last-run check persisted in LocalDB.

Known limitations (demo/local only)
- Persistence: All data is stored in `localStorage` (LocalDB). This is a demo-only shim — replace with a server-side store for production.
- Scheduling: Calendar and threshold automation are basic heuristics. No background service or cron worker is included in this demo. Auto-run is a UI-driven convenience that runs when the manager dashboard is loaded.
- Security: Credentials and session management are demo-only (plain text passwords in sample users). Do not use in production.
- Linting: The workspace may not include an ESLint config; running `npm run lint` may fail with an ESLint configuration error — this is unrelated to the manager features.

Files you may want to inspect quickly
- `components/manager/market-data-grid.tsx` — uses `computeAndCacheScores` and trend detection.
- `components/manager/opportunity-panel.tsx` — reads scores from the shared cache.
- `components/manager/score-cache.ts` — the shared cache implementation (TTL based).
- `components/manager/report-scheduler.tsx` — report CRUD and CSV generation + `Run All` runner.
- `lib/local-storage/db.ts` — demo persistence; look for `scheduled_reports`, `rebalancer_state`, `strategies`.

If you'd like, I can:
- Add a short automated smoke test script that loads key pages and verifies expected HTTP responses (will be a minimal headless check, not a full UI test).
- Add a small sample `eslint.config.js` to silence the lint error (I avoided changing global config during manager-scoped work).

----
Generated: December 1, 2025
