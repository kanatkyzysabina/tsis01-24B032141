# AI workflow and agentic review

## Context given to the agent

Claude received the second iteration source, local preview assets, AGENTS.md, requirements, acceptance criteria, repository map and license inventory. The student asked for a review first, preserving the existing scrapbook design. The fresh independent response is stored in ai/exchange-06.md.

## Review decisions

The following decisions guided the refinement. The table records the evidence available before implementation; the selected changes have now been applied in a separate preview. See docs/evidence/refinement-checks.md for completed checks and remaining tests. The student commit and final browser checks are pending.

| ID | Suggestion | Decision | Reason | Evidence before implementation |
| --- | --- | --- | --- | --- |
| R-01 (A1) | Replace all unverified third-party assets | Corrected | The student rejected wholesale replacement of the reference images in the local preview because they are important to the visual identity. Permission review remains necessary before publication. The inaccurate inventory statements were corrected. | LICENSES.md; rights checks pending |
| R-02 (A2) | Add Privacy navigation | Accepted | FR-01 requires all eight sections reachable; source has seven links. | src/index.html; AC-01 |
| R-03 (A3) | Preserve the current section when languages change | Accepted | Source swaps translations without restoring section position; Claude reported a 543 px jump. | src/js/main.js; AC-02; regression pending |
| R-04 (A4) | Improve keyboard focus contrast | Accepted | Source uses one dark green focus outline, including on dark project backgrounds. | src/css/styles.css; AC-11 |
| R-05 (A5) | Optimize font files | Corrected | Convert or subset Slimamif under the OFL terms; keep Carnet unchanged unless permission for modification is confirmed. Retest Kazakh glyphs. | LICENSES.md; assets/fonts; NFR-06 |
| R-06 (A6) | Fix the mobile hero background seam | Accepted | Fixed 48% pseudo-element inset is independent of translated text length. Place the band behind the collage on mobile. | src/css/styles.css; AC-10 |
| R-07 (A7) | Add missing project status labels | Accepted | AC-07 requires status and individual contribution. Use the known project facts rather than inventing roles. | src/index.html; AC-07 |
| R-08 (B1, B2) | Make Projects more scrapbook-like | Accepted | Kraft paper and taped film frames can improve cohesion while preserving all content and controls. | src/css/styles.css; visual comparison pending |
| R-09 (B3) | Reveal elements only once and limit parallax | Corrected | The student explicitly requested repeated animations in both directions. Keep repeatable decorative movement, but avoid moving text cards and reduce collisions. | src/js/main.js; docs/evidence/iteration2-feedback.md |
| R-10 (B4, B5, C7) | Trigger editor animation on entry, avoid collisions, batch reads/writes | Accepted | Visible animation and readable text are preferable; improve performance without changing architecture. | src/js/main.js; src/css/styles.css; browser test pending |
| R-11 (B6, B7, B8, B10) | Enhance quieter sections and section seams | Accepted | Limited notebook-style details, timeline connector, hero entrance and tag-like contact buttons fit the requested aesthetic. Keep telephone motif, existing layout and content. | src/css/styles.css; visual test pending |
| R-12 (B9) | Replace card title typography throughout | Rejected | The student already approved the font combination. Preserve serif card titles; increase undersized labels and fix wrapping only. | Student feedback; src/css/styles.css |
| R-13 (C1) | Add a separate pause button or slow autoplay | Corrected | The student does not want a separate play/pause control. Use a finite automatic sequence lasting less than five seconds, then manual arrows; reduced motion disables autoplay. Merely increasing interval would not supply a pause mechanism. | src/js/main.js; AC-11 |
| R-14 (C2, C3, C4, C8, C10, C11) | Larger targets, captions, intrinsic image sizes, favicon and translation corrections | Accepted | Practical accessibility, layout and language improvements. Surname-first name forms provided by student. | src/index.html; src/js/translations.js; regression pending |
| R-15 (C5) | Add a separate blocking language-init script | Rejected | Flash was not verified, and extra blocking script adds complexity. Investigate only if a throttled test reproduces a significant issue. | Claude's review marked visual flash as needing testing |
| R-16 (C6) | Consolidate all layered CSS | Corrected | Remove demonstrably dead rules and consolidate selectively. A broad rewrite risks changing the approved design near submission. | src/css/styles.css; regression pending |
| R-17 (C9) | Add CSP | Deferred | Check InfinityFree behavior after upload before imposing a policy. | Live hosting test pending |
| R-18 (C13) | Remove rectangle visible in the Frieren poster | Deferred | Claude reported the rectangle is part of the source image. Resolve alongside image permissions instead of editing the layout. | assets/hobbies/frieren.webp |

## Verification

Static findings were checked against the review snapshot. Claude reported passing 320 and 375 px overflow tests in three languages, matching translation keys, correct section/test markers, no console errors, reduced motion and language persistence. These are AI-reported checks, not the student's independently verified test results. The next iteration requires actual regression, manual user, mobile and live hosting evidence.

Implementation: ChatGPT applied the selected recommendations; see ai/exchange-07.md and docs/evidence/refinement-checks.md.
Implementation commit: pending.
Actual real-browser regression evidence: pending.
