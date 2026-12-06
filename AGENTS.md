# Agent instructions

## Scope
Build the original single-page scrapbook portfolio in src/ after requirements and design. Use HTML/CSS/JavaScript, three languages, day/night appearance, accessible gallery and expandable study notes; no login, tracking or backend.

## Commands
After implementation, run python3 -m http.server 8001 --directory src for local testing. Inspect changes with git status and git diff. Report only actual test results.

## Conventions
UTF-8, semantic HTML, separate translation data, minimal dependencies, readable code, meaningful filenames and commits. Do not add personal information, unverified claims, unlicensed assets or credentials. Website copy and the reflection must sound natural and personal, use no em dashes and avoid an invented tagline. Use the student-approved introduction. Include anime and manga in activities. Public contact links are GitHub and LinkedIn only. Use polka dots, paper, gingham, comic marks, vintage cameras and scrapbook motifs as design inspiration; reference images are not automatically licensed. Treat interactive 3D viewing as an optional second-iteration enhancement with a screenshot fallback.

## Acceptance criteria
Follow docs/requirements.csv and course guide. Use data-section values intro, education, subjects, activities, projects, plans, contact, privacy. Use data-testid lang-kk, lang-ru and lang-en; if a mobile menu is used, mark it menu. Correct html lang, localized titles, UTF-8, viewport, alt text, keyboard access, no horizontal overflow at 375 px, HTTPS, no broken essential links. Test every AC. Preserve genuine prompts and outputs. Preserve the original first usable output and its manifest. Document asset changes in LICENSES.md. Run release-static-check.py, release-mock-test.cjs and browser-check.cjs; distinguish current and earlier tests.
