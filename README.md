# College Tennis Explorer

A recruiting research dashboard for prospective college tennis players. Compare the 2026–27 Pac-12's 12 men's and women's tennis teams across eight universities, then open a team profile to explore its roster and official website.

## What it does

- Filter teams by gender and state, search by school or city, and sort by roster size.
- Compare up to three teams by roster size, hometown-country representation, and class-year composition.
- Open linked program profiles with player search, hometown-country breakdowns, and official roster links.

## Run and build

Requires Node 22 or later.

```sh
npm ci --ignore-scripts
npm run lint
npm run dev
npm run build
```

The static site is written to `docs/`. Serve it with an HTTP server, for example `python -m http.server 8000 --directory docs`. Opening HTML with `file://` will not load the browser database correctly.

## Data and model

`docs/programs.parquet`: 12 rows, one university team per season. `program_id` is the unique key.

`docs/players.parquet`: 103 college-player roster listings. `player_id` is unique in this snapshot, and `program_id` connects each record to a team. The join is declared in `tennis.malloy` as a many-to-one `join_one`. All dashboard statistics run through Malloy and DuckDB; they are not hardcoded counts.

There are 67 women's roster records and 36 men's roster records. Team IDs distinguish men's and women's programs at the same university. Player IDs identify rows within this snapshot, not permanent athlete identities across future seasons.

The two Parquet files are the source of truth. Keep the existing columns and IDs when updating records. Recheck the season on every source page because generic roster URLs change over time. Rebuild after model or component changes. The site ships both public source files to visitors and requires no account or cloud server.

## Sources and cleaning

Collected December 10, 2026 from official university athletics roster pages. The `source_url` and `roster_url` columns retain provenance.

- https://broncosports.com/sports/womens-tennis/roster
- https://broncosports.com/sports/mens-tennis/roster
- https://csurams.com/sports/womens-tennis/roster
- https://gobulldogs.com/sports/womens-tennis/roster
- https://gozags.com/sports/womens-tennis/roster
- https://gozags.com/sports/mens-tennis/roster
- https://goaztecs.com/sports/womens-tennis/roster
- https://goaztecs.com/sports/mens-tennis/roster
- https://txst.com/sports/womens-tennis/roster
- https://utahstateaggies.com/sports/womens-tennis/roster
- https://utahstateaggies.com/sports/mens-tennis/roster
- https://wsucougars.com/sports/womens-tennis/roster

Original hometowns and class labels are retained. Class abbreviations are expanded, Czech Republic/Czechia are standardized to Czechia, B.C. to Canada, and Scotland/U.K. to United Kingdom. Hometown country is a geographic classification, not nationality or citizenship. A US hometown does not establish domestic-student status.

The WSU roster includes a Team IMPACT participant. That entry is excluded from college-player counts based on the official biography: https://wsucougars.com/sports/womens-tennis/roster/player/jolynn-garrett . Coaches and support staff are also excluded. Class-year labels do not establish remaining eligibility, impending departures, scholarship availability, or recruiting openings.

## Assignment scope

Option 2: a static dashboard on a new dataset. Extensions beyond a basic dashboard include a documented join between two datasets, linked program-detail views with a `# drill` annotation, and interactive comparisons. Real-user feedback and the short submission video still need to be completed. See `USER_TESTING.md` and `VIDEO_OUTLINE.md`.

## Publish to GitHub Pages

Commit the model, components, lockfile, and `docs/` output. In repository Settings → Pages choose **Deploy from a branch**, branch **main**, folder **/docs**. No API keys or Google Cloud services are needed. Review the built dashboard before publishing.
