# AI workflow and agentic review

## Context given to the agent

Claude received the second iteration source, local preview assets, AGENTS.md, requirements, acceptance criteria, repository map and license inventory. The student asked for a review first, preserving the existing scrapbook design. The fresh independent response is stored in ai/exchange-06.md.

## Review decisions

The following decisions guided the refinement. The table records the decisions and the evidence for the implemented changes. See docs/evidence/refinement-checks.md for completed checks and remaining tests. The selected improvements were tested on the 5 December version. The updated local and hosted regression tests passed on 6 December.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | (A1) Replace all unverified third-party assets | accepted | Initially deferred to preserve appearance; reassessment found unresolved publication rights. Removed or replaced external reference images. Kept my own portraits, art and Blender renders, plus game screenshots with teammate permission. | LICENSES.md; src/index.html; T-61 |
| R-02 | (A2) Add Privacy navigation | accepted | FR-01 requires all eight sections reachable; the earlier source had seven links; the final version has eight. | src/index.html; AC-01 |
| R-03 | (A3) Preserve the current section when languages change | accepted | Source swaps translations without restoring section position; Claude reported a 543 px jump. | src/js/main.js; AC-02; see T-03 to T-05 and T-22 to T-24 |
| R-04 | (A4) Improve keyboard focus contrast | accepted | Source uses one dark green focus outline, including on dark project backgrounds. | src/css/styles.css; AC-11 |
| R-05 | (A5) Optimize font files | corrected | Convert or subset Slimamif under the OFL terms; keep Carnet unchanged unless permission for modification is confirmed. Retest Kazakh glyphs. | LICENSES.md; assets/fonts; NFR-06 |
| R-06 | (A6) Fix the mobile hero background seam | accepted | Fixed 48% pseudo-element inset is independent of translated text length. Place the band behind the collage on mobile. | src/css/styles.css; AC-10 |
| R-07 | (A7) Add missing project status labels | accepted | AC-07 requires status and individual contribution. Use the known project facts rather than inventing roles. | src/index.html; AC-07 |
| R-08 | (B1, B2) Make Projects more scrapbook-like | accepted | Kraft paper and taped film frames can improve cohesion while preserving all content and controls. | src/css/styles.css; historical hosted result logs |
| R-09 | (B3) Reveal elements only once and limit parallax | corrected | The student explicitly requested repeated animations in both directions. Keep repeatable decorative movement, but avoid moving text cards and reduce collisions. | src/js/main.js; docs/evidence/iteration2-feedback.md |
| R-10 | (B4, B5, C7) Trigger editor animation on entry, avoid collisions, batch reads/writes | accepted | Visible animation and readable text are preferable; improve performance without changing architecture. | src/js/main.js; src/css/styles.css; 6 December Chrome results |
| R-11 | (B6, B7, B8, B10) Enhance quieter sections and section seams | accepted | Limited notebook-style details, timeline connector, hero entrance and tag-like contact buttons fit the requested aesthetic. Keep telephone motif, existing layout and content. | src/css/styles.css; docs/evidence/browser-release-hosted/; T-87 to T-105 |
| R-12 | (B9) Replace card title typography throughout | rejected | The student already approved the font combination. Preserve serif card titles; increase undersized labels and fix wrapping only. | Student feedback; src/css/styles.css |
| R-13 | (C1) Add a separate pause button or slow autoplay | corrected | The student does not want a separate play/pause control. Use a finite automatic sequence lasting less than five seconds, then manual arrows; reduced motion disables autoplay. Merely increasing interval would not supply a pause mechanism. | src/js/main.js; AC-11 |
| R-14 | (C2, C3, C4, C8, C10, C11) Larger targets, captions, intrinsic image sizes, favicon and translation corrections | accepted | Practical accessibility, layout and language improvements. Surname-first name forms provided by student. | src/index.html; src/js/translations.js; see T-03 to T-05 and T-22 to T-24 |
| R-15 | (C5) Add a separate blocking language-init script | rejected | Flash was not verified, and extra blocking script adds complexity. Investigate only if a throttled test reproduces a significant issue. | Claude's review marked visual flash as needing testing |
| R-16 | (C6) Consolidate all layered CSS | corrected | Remove demonstrably dead rules and consolidate selectively. A broad rewrite risks changing the approved design near submission. | src/css/styles.css; see T-03 to T-05 and T-22 to T-24 |
| R-17 | (C9) Add CSP | rejected | Not implemented in this release because CSP requires additional compatibility testing on InfinityFree. | Hosted HTTPS checks passed; CSP not implemented |
| R-18 | (C13) Remove rectangle visible in the Frieren poster | accepted | The third-party poster was removed rather than edited. | LICENSES.md; src/index.html; T-61 |

## Verification

Static findings were checked against the review snapshot. Claude reported passing 320 and 375 px overflow tests in three languages, matching translation keys, correct section/test markers, no console errors, reduced motion and language persistence. These are AI-reported checks, not the student's independently verified test results. The student later executed real Chrome regression tests: 14 local passes, 15 hosted passes. On 6 December the independent tester used a physical phone in Chrome.

Implementation: ChatGPT applied the selected recommendations; see ai/exchange-07.md and ai/exchange-08.md, and docs/evidence/refinement-checks.md.
Implementation is in src; final release commit will be identified using the v1.0 tag.
Actual browser regression evidence: docs/evidence/browser-release-local/results.json and docs/evidence/browser-release-hosted/results.json; see docs/tests.csv.

## Final refinement
Accepted: remove uncertain visuals and avoid unnecessary external team links (T-59, T-60, T-61); add localized accessible theme (T-66, T-101); enrich study notes and gallery (source present, 6 December Chrome results). The first usable output was checked against its original file hashes and retained unchanged. Rejected: a full redesign or unnecessary framework; preserve scrapbook structure and native controls. The 6 December Chrome results verify the new theme, gallery, course notes, record selection and manual dancer activation. Independent phone feedback was collected on 6 December. Recorded in ai/exchange-08.md.
