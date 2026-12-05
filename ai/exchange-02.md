---
id: 2
date: 2026-12-05
tool: ChatGPT
model: not visible to student
stage: implementation
---
## Prompt summary
The student said "lets go t4" after confirming the requirements, aesthetic and design. ChatGPT prepared the implementation brief below from that conversation and used it for generation.

## Exact prompt
# Initial website generation prompt

Prepared from the student's confirmed requirements and design, before generation. This is the implementation brief used by ChatGPT for the first source version on 2026-12-05.

Build a complete original single-page personal website for Kanatkyzy Sabina using semantic HTML5, CSS and vanilla JavaScript. The website is a scrapbook-style creative portfolio with a Y2K editorial influence, cream and pink paper, dark readable typography, small sage-green accents, gingham, polka dots, original paper decorations and a retro camera composition. Make it personal, varied, layered and playful rather than a generic card-grid dashboard. No tagline, no em dashes in website copy. Use the approved introduction beginning “Hi, I'm Sabina! I'm a third-year Information Systems student at KBTU with a love for all things creative...” and ending with the student's own company and talking/laughing with the right people. English default; fully translate essential text, labels, titles and image alternatives into Russian and Kazakh. Buttons must be marked data-testid="lang-kk", "lang-ru", "lang-en"; if a mobile menu exists mark its button data-testid="menu". Update html lang and page title; preserve the current section and store the preference locally if possible. Include all required sections with exactly these data-section values: intro, education, subjects, activities, projects, plans, contact, privacy. Use semantic headings, keyboard navigation, clear focus, responsive layout without horizontal overflow at 375px, lazy-loaded secondary images and reduced motion. Use local optimized assets. No tracking, external scripts, backend, database, login or paid services. Contact only the student's public GitHub and LinkedIn links. No grades, student ID, private contact or other personal identifiers on the site.

Education: Gymnasium No. 27 in Almaty, graduated 2024; KBTU SITE Information Systems, third year, expected graduation 2028. Courses: Linear Algebra, Programming Principles I (C++), II (Python and Pygame), Computer Architecture, OOP and Design, Polygonal 3D Modeling with Blender I, IT Infrastructure and Computer Networks; currently studying Unity Game Engine I. Skills: C++, Python, learning C#, basic Java, Unity, Blender, ibisPaint, Canva and video editing tools Alight Motion, CapCut and Blurr.

Projects: Little Witch Big Forest in development, collaborative Unity game, user-created art and animations (approximately 85% of assets per student statement) and gameplay coding; Ticket Booking System educational team project, contribution from README: UI/UX and frontend, booking interface, admin UI, search, filters, favourites and EN/RU/KK; University System console Java OOP project led by student, user package, localization, Javadoc and presentation; Blender Mystery Shack fan-made modelling study with day/night renders and fantasy axe game prop with full and detail renders. Link public repository URLs supplied by student. Add no fake terminal output or fake screenshots. Use supplied student-created personal portraits, illustrations and model renders; withhold group photos, team screenshots and third-party material pending rights review. User-supplied images must be optimized and metadata removed. The 3D viewer is a stretch enhancement only, so implement a simple accessible day/night and axe image switch first.

Activities: digital drawing for about 5–6 years, editing Instagram Reels for two years and TikTok edits with around 12–13k followers; music, favourite artist Mitski; anime and manga since childhood, fantasy genre, Dungeon Meshi and Frieren; folk dancing through school, charity performances; SITE Senate Education Department, volunteering, first guest lecture organization, participation in Mastercard Data Quest 2026. Use truthful language, no invented achievements, no photographs of others without permission. Plans: improve résumé and GitHub, look for winter internship, explore frontend and backend and gain practical experience. Privacy: no site account or personal data collection; only language preference is stored locally; external profiles have their own privacy practices.

Use src/index.html, src/css/styles.css, src/js/translations.js, src/js/main.js, src/assets. Build maintainable code without a build process. Preserve the first usable output unchanged as docs/evidence/first-output.zip, include the exact prompt and record actual verification, not fabricated tests.

## Complete response
The first implementation contains a complete HTML/CSS/vanilla JavaScript portfolio, three-language translation data, twelve optimized local images, original CSS decorations, visible navigation, a mobile menu, model-render switching and locally saved language preference. The complete generated source is preserved unchanged in docs/evidence/first-output.zip and its hashes are listed in first-output-manifest.txt. Static checks and JavaScript syntax passed. Real browser testing remains pending because the Chromium executable could not start. Group photos and third-party project screenshots were withheld. The first version is not yet deployed.

The complete generated code and assets are attached as docs/evidence/first-output.zip rather than duplicated as Markdown text.

## Output used
Source files under src/; the first generated archive is retained separately.

## Problems found
Local Chromium executable missing; real browser checks cannot be claimed. Blender compatibility prevents live 3D export at this stage.

## Changes made
Original model render switches were used instead of a real-time 3D viewer; unapproved group photos and external assets were omitted; images optimized and metadata removed. The baseline source preserves the required markers.

## Verification sources
docs/evidence/initial-checks.txt, docs/evidence/check-initial.py, docs/evidence/first-output-manifest.txt, src/index.html, src/js/translations.js, docs/02_content_privacy.md, LICENSES.md.
