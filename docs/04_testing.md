# Testing, security and quality

## Final browser results (6 December 2026)

I ran the updated Playwright checks in installed Google Chrome on my computer, first at http://localhost:8001 and then at https://sabinasjournal.freedev.app. The local run returned 19 PASS and 0 FAIL. The hosted run returned 20 PASS and 0 FAIL, including the HTTPS check.

| Check | Result | Evidence |
|---|---|---|
| Local Chrome | 19 PASS, 0 FAIL | docs/evidence/browser-release-local/results.json |
| Hosted Chrome | 20 PASS, 0 FAIL | docs/evidence/browser-release-hosted/results.json |
| Static and mocked checks | 7 PASS, 0 FAIL | docs/evidence/release-static-results.json |

The local and hosted browser checks cover eight navigation destinations, three languages and metadata, section position, preference persistence, the slideshow, model views, keyboard focus, reduced motion, 27 image elements, 375 px mobile navigation, day/night switching, unavailable browser storage, artwork viewer, expandable notes and decorative record selection. B16 verifies that the dancer stays still before the button is clicked. B10 reported no page script errors or failed local asset requests. B11 checks HTTPS and insecure resources on the hosted site. Twenty screenshots from each browser run record the appearance in both themes and all three languages. The mobile viewport test is not a physical-device test.

The static and mocked checks verified source paths, WebP decoding, translation keys, JavaScript syntax, privacy scope, image metadata and simulated interactions. They are separate from real Chrome checks.

## Safari compatibility and external links (6 December 2026)

I opened the hosted website in Safari on my Mac at 15:45 to 15:46. The English, Russian and Kazakh home pages and desktop menu labels displayed correctly. I reached Contact and saw the privacy notice in Kazakh. GitHub opened my public profile. LinkedIn opened its sign-in/registration page; the profile itself requires authentication. The LinkedIn profile opens correctly when signed in, while visitors without an active session may be redirected to the sign-in page. The six screenshots and observations are in docs/evidence/safari-2026-12-06/. Results are recorded as T-106 to T-109.

The static portfolio has no form element, so form submission testing is not applicable (T-110).

## Manual user testing (6 December 2026)

Tester A accessed the deployed website on a physical phone using Chrome. They liked the readable text, image sizes, colours and clarity, and reported no observed functional defects. Their anonymized feedback is in docs/evidence/manual-user-test.md. They did not itemize every interaction. The updated controls were covered separately by the 6 December browser tests.

## Defects and retests

On 5 December the language switch could move the page away from Projects. The scroll restoration was corrected, and the earlier run passed 14/14 local and 15/15 hosted checks. The original failures remain in tests.csv and docs/evidence/language-scroll-defect.md.

On 6 December the dancer started moving on entry to its section before the visitor clicked the button. The CSS was changed so the animation only runs after manual activation. B16 now passes locally and on the hosted site. The final runs also check gallery navigation and theme behavior.

## How to reproduce

1. From the repository root, start python3 -m http.server 8001 --directory src.
2. With Playwright and Chrome installed, run NODE_PATH="$HOME/.tsis-browser-check/node_modules" node docs/evidence/browser-check.cjs http://localhost:8001.
3. Repeat with https://sabinasjournal.freedev.app. The runner saves JSON and screenshots.
4. Run python3 docs/evidence/release-static-check.py and node docs/evidence/release-mock-test.cjs for source and mock checks.

## Security and limitations

No forms, login, backend or tracking in the site code. Only language and theme preferences are stored. The denied-storage check passed. Local assets and HTTPS resource loading passed; these results are not a complete credential or Git history audit. The automated suite used Chrome; manual Safari checks covered the three languages, menu rendering, Contact, GitHub and LinkedIn. LinkedIn requires sign-in. Other browsers and a full Safari regression suite were not tested. The full test register is docs/tests.csv.
