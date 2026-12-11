# Validation

- Malloy lint: both dashboards and the custom components compile.
- Static bundle: landing page, explorer and program-profile page emitted successfully.
- Both Parquet files are mapped to same-origin URLs in the browser bundle.
- Explorer controls include Team and State. Profile controls include Program.
- Seven executed Malloy queries check all-team totals, women's totals, combined Washington/women filters, program-list reconciliation, Gonzaga's roster and profile, and an empty selection. Exact queries, SQL and results are in `verification.json`. Rerun with `node scripts/query-check.mjs` from the project root after `npm ci --ignore-scripts`.
- Browser interaction and visual verification remain pending. This execution environment lacked a working local browser; a browser download was denied, and the separate cloud browser could not connect to the local preview server.
- Real-user feedback and the recorded submission video remain pending.

Before submission, verify desktop and mobile layouts, Team/State filters, school search, comparison selection/removal, program links, roster search, and official source links on the published site. Recheck the dashboard counts after any data update.
