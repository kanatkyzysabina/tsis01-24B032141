# InfinityFree deployment

Public HTTPS URL: https://sabinasjournal.freedev.app

Repository: https://github.com/kanatkyzysabina/tsis01-24B032141

## Deployment and verification

I first uploaded the website on 5 December 2026. The hosted browser suite passed 15 checks.

On 6 December I replaced the site files in the InfinityFree htdocs directory with the updated static website. I ran the final local and hosted browser tests. The hosted results were saved at 06:53:56 Almaty time, with 20 PASS and 0 FAIL. The local results were 19 PASS and 0 FAIL. The hosted run verified HTTPS and no insecure loaded resources, three languages, mobile layout at 375 px, theme switching and the interactive controls. On 6 December an independent tester also visited the website on a phone using Chrome.

The website requires no database or login. Only the contents of src are deployed to htdocs. Documentation and submission files remain in the repository.

## Evidence

- docs/evidence/browser-release-hosted/results.json
- docs/evidence/browser-release-hosted/desktop-en-home.png
- docs/evidence/browser-release-hosted/night-en-home.png
- docs/evidence/browser-release-hosted/mobile-en-home.png
- docs/evidence/browser-release-hosted/mobile-ru-home.png
- docs/evidence/browser-release-hosted/mobile-kk-home.png
- docs/evidence/browser-release-hosted/art-viewer.png

The final submission uses the v1.0 tag. The full 40-character SHA is obtained with git rev-parse v1.0 after creating the tag. External profile links were checked manually in Safari; LinkedIn requires sign-in. A public Git history may retain historical files after removal from the current source.

On 6 December at 15:45 to 15:46 I also checked the published site in Safari on macOS. The screenshots show all three languages, Contact, the public GitHub profile and the LinkedIn sign-in page. See docs/evidence/safari-2026-12-06/.
