# Testing, security and quality

## Verified preliminary checks

The refined preview passed the static and mocked DOM tests described in docs/evidence/refinement-checks.md. These checks include the eight sections, language dictionary consistency, local resource paths, JavaScript syntax, image dimensions, and simulated interactions. The browser runner in docs/evidence/browser-check.cjs is prepared for the student's installed Google Chrome. The student ran the final version on their Mac using installed Google Chrome via Playwright. The submitted terminal screenshot confirms 14 PASS and 0 FAIL on 2026-12-05. Full results and screenshots are generated on the student’s machine under docs/evidence/browser-local/.

## Browser automation

Run a local static server from the repository root, then run the browser runner against http://localhost:8000. The runner saves dated actual results and screenshots in docs/evidence/browser-local/. After deployment, run it against the HTTPS site URL; evidence is saved separately in docs/evidence/browser-hosted/. This is a test-only tool, not a website dependency.

The tests exercise navigation, all three language dictionaries and metadata, section preservation, language persistence, slideshow and model controls, keyboard focus, reduced motion, images, 375 px width, mobile menu navigation, and resource errors. The hosted run additionally checks HTTPS and insecure requests. The actual local results are recorded in docs/tests.csv, alongside five static content checks of the final HTML. A partial automated or static check is not evidence for the entirety of its acceptance criterion. AC-09 (external links and privacy) and AC-14 (hosted checks) still need execution. Manual visual, factual, and storage-failure testing remains open.

## Manual user testing

Complete the checklist in docs/evidence/manual-test-checklist.md. At least one other person must actually use the site. Record their feedback, date, device and observed problems without collecting unnecessary personal details. Manual content verification, visual readability and external links are not proven by the scripted checks.

## Defects and corrections

See docs/evidence/refinement-checks.md and docs/05_ai_review.md for the implemented changes from the earlier review. See docs/evidence/language-scroll-defect.md for the real debugging sequence: 11 PASS / 3 FAIL, 11 PASS / 3 FAIL, 12 PASS / 2 FAIL, and then 14 PASS / 0 FAIL. The final local browser regression passed after the website correction and synchronized test setup.

## HTTPS, input validation, secrets, authentication, failure handling, backup

The website is static and contains no login, backend or form inputs. Language preference is stored locally, with a fallback when storage is unavailable. Deployment over HTTPS, link validation, a repository history scan for secrets/privacy, and verification of publication permissions are pending. Keep Git history and a release backup. Do not claim that a production check passed until it has been performed.
