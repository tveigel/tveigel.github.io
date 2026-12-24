# Timothy Veigel · Reality Bench

The homepage is a dramatized pilot with eight contestants and one winner. The dialogue, partnerships, ballots and scores are adapted for the story. Use the archived episodes below for evidence from the original simulations.

Edit `index.html` and `reality-bench/pilot.css`. The story reads in document order without JavaScript. Native disclosure controls hold the cast, timeline and extra details. For scoring changes, check the eight ballots in `#vote` against the score table in `#winner`. Each ballot removes 5 and 2 points from different rivals, for 56 points in total. Add the signed changes in each row to the starting 5 points. The closing feedback link opens a public GitHub issue form. No analytics or submission code runs on the page. The 1200 × 630 social preview at `reality-bench/assets/pilot.png` is a screenshot of the masthead and hero.

## Archived episodes

The September 7 replay has 54 selected moments with original dialogue, actions, fictional portraits, rules, map positions and scores. A continuous player follows the readable transcript.

The previous showcase lives at `/reality-bench/`. The new illustrated episode cut is at `/reality-bench/2026-09-25/`. Both archive pages offer a run selector. Pushes to `main` deploy the website directory through GitHub Pages. The owner approved the exact excerpt selection for publication, including in-game whispers and closing interviews. The full replay archives, prompts, memory, provider configuration and telemetry remain private and are not deployment inputs.

Serve locally with `python3 -m http.server 8000 --bind 127.0.0.1` and open `/`. There is no build step and no backend.

## September 24–25 episode

The Codex-authored episode page presents seven chronological scenes: original dialogue, casting portraits and short factual captions, with clearly distinguished spoken words, suppressed intentions and private notes. Cast introductions are preserved; scores and clickable ballot reasons are expandable. The complete first analysis remains at `/reality-bench/2026-09-25/analysis.html`, including speech metrics, strategies and all recorded Director/final answers. Cassio’s incomplete closing answer is labeled. Known environment defects and recovered-run limitations are explicit.

The new episode’s `evidence.json` is a curated public extract, not the raw replay or telemetry. The only private memory content published is the selected fictional in-game excerpts visible in the article. The old transcript, data, player and portraits are preserved. JavaScript enhances ballot navigation; all article text and interviews are static HTML with native details controls.
