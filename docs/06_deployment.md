# Deployment and launch

## Hosting platforms
InfinityFree free shared hosting, free freedev.app subdomain. The static website was uploaded through the browser File Manager to htdocs using ZIP extraction. The uploaded website files are the contents of src, not the entire repository.

## Public URL
https://sabinasjournal.freedev.app

## Launch date
2026-12-05 (Almaty time), initial hosted test version.

## Release identifier
Final v1.0 tag and commit SHA pending the manual test and final submission checks. The current upload is a test release, not yet the tagged submission.

## Evidence
- docs/evidence/browser-hosted/results.json
- docs/evidence/browser-hosted/desktop-en-home.png
- docs/evidence/browser-hosted/desktop-ru-home.png
- docs/evidence/browser-hosted/desktop-kk-home.png
- docs/evidence/browser-hosted/mobile-en-home.png
- docs/evidence/browser-hosted/mobile-ru-home.png
- docs/evidence/browser-hosted/mobile-kk-home.png

## Checks on hosted site
The student executed the Chrome/Playwright browser suite against the HTTPS URL on 2026-12-05. Their terminal output showed 15 PASS and 0 FAIL. The suite verified desktop navigation, translations and section preservation, language storage, project controls, keyboard focus and reduced motion, image decoding, alt attribute presence, 375px mobile navigation and horizontal overflow in three languages, automatic slideshow, captured resource failures and the HTTPS check. Full results are stored locally in the evidence directory and are mapped in docs/tests.csv.

Manual review on a physical mobile phone in Chrome was completed by Tester A on 2026-12-05; no functional bugs were reported. See docs/evidence/manual-user-test.md. External-link validation, asset-rights review, privacy/secrets audit and final release verification remain open. No unverified permissions are claimed.

## Hosting limitations
The hosting dashboard warned that DNS caching could delay global availability for up to 72 hours. The student’s hosted browser run succeeded. The independent tester also accessed the site on a physical mobile phone in Chrome. No authentication or database is used.
