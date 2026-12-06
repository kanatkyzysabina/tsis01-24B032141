# TSIS #01 | Sabina's journal

Kanatkyzy Sabina · 24B032141 · Thu, 14 - 17 · KBTU

A personal scrapbook portfolio in English, Russian and Kazakh, with eight required sections, day/night palettes, expandable course notes, project controls and a full-image gallery. Plain HTML, CSS and JavaScript; no backend or authentication.

## Links
- Source: https://github.com/kanatkyzysabina/tsis01-24B032141
- InfinityFree: https://sabinasjournal.freedev.app

The 5 December 2026 release was tested locally (14/14) and hosted (15/15). On 6 December, I tested the updated version in Chrome: 19/19 locally and 20/20 on the hosted site. I also checked the deployed site in Safari on 6 December: all three languages, Contact, GitHub and the LinkedIn sign-in page. The independent phone review on 6 December is recorded separately.

## Run and test
From the repository root: `python3 -m http.server 8001 --directory src`. Open http://localhost:8001.
Run `python3 docs/evidence/release-static-check.py` (requires Pillow and lxml) and `node docs/evidence/release-mock-test.cjs`.
With Playwright installed in the separate test environment:
`NODE_PATH="$HOME/.tsis-browser-check/node_modules" node docs/evidence/browser-check.cjs http://localhost:8001`.
To reproduce the hosted test, repeat with the HTTPS URL. See docs/04_testing.md and docs/evidence/current-release-pending.md.

The source is on GitHub; there is no separate platform project URL.

## Repository map
- src/: complete static website (only this directory is uploaded to hosting).
- docs/: requirements, design, traceability, tests, risk and release history.
- ai/: AI exchange records and evaluations.
- submission/: five report and submission artifacts.
- LICENSES.md: per-asset origin and permission inventory.
- submission.json: submission metadata.

Keep the personal content accurate, test all acceptance criteria, and never include credentials, private data or unverified assets in public materials.
