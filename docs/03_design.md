# Software design

Date: 2026-12-05. Planned design, before the initial implementation. The initial design was prepared before implementation.

## Overview and navigation

The personal portfolio is a single responsive page with visible navigation to the required eight sections. On a narrow screen the navigation wraps or collapses into a clearly labelled menu. The language controls remain accessible. Navigation links use section anchors, and each major section has a meaningful heading. A skip-to-content link enables keyboard users to bypass repeated navigation.

The page presents the introduction, education timeline, selected completed and current subjects, projects, activities and hobbies, future plans, professional links and a short privacy statement. The essential information is visible without opening a gallery or interactive reveal.

See diagrams/sitemap.mmd, diagrams/wireframe-desktop.svg and diagrams/wireframe-mobile.svg. These low-fidelity wireframes represent information hierarchy, not final visual styling.

## Visual direction

An original scrapbook aesthetic with editorial typography, personal portraits, layered paper, vintage camera-inspired frames and playful decorative patterns. Pink and cream are primary colours, with black text, beige and limited green accents. Decorations support the content instead of obstructing it. Interaction and readable contrast take priority over decorative detail. Original art and verified licensed assets will be used. Specific images are subject to ownership and privacy checks.

## Architecture and component structure

The browser receives the site files from a free InfinityFree HTTPS subdomain. The website is built with semantic HTML, CSS and vanilla JavaScript. No server application, database or authentication is needed.

| Planned path | Responsibility |
|---|---|
| src/index.html | Semantic content structure, navigation and mandatory section/test markers |
| src/css/styles.css | Responsive layout, typography, scrapbook styling, focus indications and reduced motion |
| src/js/translations.js | Matching English, Kazakh and Russian strings and localized image descriptions |
| src/js/main.js | Language switching, navigation, preference persistence and optional gallery interactions |
| src/assets/photos/ | Approved optimized photographs |
| src/assets/projects/ | Approved drawings, screenshots and model renders |
| src/assets/decor/ | Original or permission-cleared decorative visuals |
| src/assets/fonts/ | Licensed local fonts when needed |

The editable UML sources are diagrams/use-case.puml and diagrams/component.puml.

## Language switching and storage

English is the initial default. Selecting KK, RU or EN updates visible essential content, document title and the html lang attribute while maintaining the visitor's current section. All translations use matching stable keys. The active button is visibly identifiable and accessible to assistive technology. Store the selected language and appearance in localStorage when available, with a safe default and graceful failure if storage is unavailable. No personal data is collected by application code.

## Interactive behavior and optional features

Project and art details may be expanded with native or keyboard-accessible controls. Essential text remains available if an optional interactive element fails; images have meaningful alternatives. Use subtle motion and observe the visitor's reduced-motion setting. Interactive 3D model viewing is optional only after a successful compatible GLB export and mobile performance check. If export or rendering does not work, show the student's original screenshots or renders instead.

## Design decisions and trade-offs

| Decision | Rationale | Trade-off |
|---|---|---|
| Single-page navigation | Fast access to the entire portfolio and simple language switching. | Page length increases, so clear navigation and section headings are needed. |
| Static HTML/CSS/JavaScript rather than a backend | Easy deployment to InfinityFree; no unnecessary authentication, data collection or database. | Cannot support server-based personalization, which is outside the scope. |
| Separate translation data | Shared structure, consistent sections, simpler maintenance. | Every key must be present and reviewed in all three languages. |
| Lightweight CSS and local optimized assets | Rich visual style without unnecessary packages or unlicensed remote assets. | Decorative layering must be carefully adapted for mobile. |

## Reuse, privacy and accessibility

Use the supplied course repository template. Any reused fonts, icons, images or optional libraries must be recorded in LICENSES.md with accurate creator, source and license information. Never publish private documents, grades, private social links, source model files or unapproved material. Public profiles are GitHub and LinkedIn only. Check text contrast, keyboard access, visible focus, alt text, meaningful titles, UTF-8, lack of horizontal scrolling at 375 px and language button markers. FR and NFR remain in requirements.csv.

## Status

The initial baseline above describes the design before implementation. The sections below document the completed implementation.

## Implemented design update

The first baseline was expanded with a screenshot slideshow, two render switchers, scrapbook hobby collages and repeatable scroll-linked motion. The Projects section was refined to sage green. Privacy navigation, localized metadata, keyboard focus, language section preservation, reduced motion and mobile layouts were refined and tested. The optional interactive 3D viewer was not implemented; original renders are used instead. The architecture remains static and the files described above remain the basis of the implementation. Actual results are in docs/04_testing.md and docs/tests.csv.

## Final status 6 Dec 2026
The day palette uses pink, cream and sage. The night palette uses darker purple and sage surfaces with light text. One keyboard-accessible header control selects appearance and stores preferredTheme independently of preferredLanguage. A native dialog opens prints at available resolution, provides previous/next and Escape, and returns focus to the triggering print. Native details/summary elements expand localized study notes. Decorative record sleeves are selectable; they change the record label and artist caption without playing audio. A small scroll progress ribbon uses the existing throttled animation loop; all nonessential motion respects reduced-motion preferences. The project slideshow uses actual screenshots of Little Witch Big Forest. The two Blender controls show my original Mystery Shack and fantasy axe renders. The art gallery uses four of my own drawings, with separate full-resolution files. Study notes expand independently and use a short CSS transition in browsers that support it. The design chooses native controls and local assets over extra libraries, heavier viewers or external embeds. The dancer stays still until its button is pressed; the new regression test B16 verifies this. The 6 December browser results confirm the implemented interactions.
