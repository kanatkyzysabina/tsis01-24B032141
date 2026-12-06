# Requirements baseline and Agile plan

Date: 2026-12-05. Initial planning baseline, before website generation. Initial scope and requirements, with later changes recorded below.

## Audience and goals

Teachers, classmates, recruiters, potential internship employers and visitors interested in creative technology should be able to learn about Sabina Kanatkyzy's education, skills, projects, interests and career goals in their preferred language.

## Scope

One original, responsive personal portfolio, with eight mandatory sections: intro, education, subjects, activities, projects, plans, contact and privacy. Original scrapbook-style personal portfolio. English default, with complete Russian and Kazakh versions. Use HTML, CSS, JavaScript and local assets; no backend or login. Optional accessible project details, gallery and lightweight animations. Interactive 3D model viewing is a stretch enhancement for iteration 2 only if the original Blender models can be exported to optimized web-ready GLB files, rights are confirmed and browser/mobile tests pass. Otherwise use the student’s original screenshots or renders. The 3D viewer is not a mandatory feature and must never block access to project information. ChatGPT is planned as the initial generation platform, Claude as a later design reviewer. Deploy to InfinityFree over HTTPS. Public GitHub repository.

## Constraints and exclusions

Individual work; deadline 6 December 2026, 23:59:59 UTC+5; no paid hosting or domain; no authentication, database, tracking, private documents, grades, home address, personal phone or unapproved photos. Student ID appears only in required repository naming and submission metadata, not website content. External content must be permission-cleared. No fabricated evidence.

## Risks

| Risk | Mitigation |
|---|---|
| Missing translations | Use shared translation keys, review all three languages and test each. |
| Collage fails on mobile | Flexible layout, bounded decorative layers and 375 px testing. |
| Copyright and oversharing | Verify license and permissions, review assets and metadata before publishing. |
| Misleading generated claims | Verify student facts and distinguish personal and team contributions. |
| Deadline | Prioritize mandatory features and evidence before optional polish. |
| Hosting failure | Keep source backup and test deployed HTTPS website. |
| Motion and accessibility | Provide keyboard controls, readable contrast, focus and reduced motion. |

## Requirements and prioritized backlog

The authoritative list in requirements.csv defined 11 functional requirements, 8 non-functional requirements, 14 user stories and 14 Given / When / Then acceptance criteria in the first two iterations with stable IDs.

| Priority | Iteration | Items | Exit criteria |
|---|---|---|---|
| High | 1 | FR-01–FR-09; NFR-01–NFR-05, NFR-07–NFR-08; initial requirements, privacy, design and first AI generation evidence | All eight sections, three languages, responsive and accessible baseline; initial prompt and first usable output preserved. |
| High | 2 | Security, hosted compatibility testing, defect fixes and independent manual user testing | Tested public HTTPS site with real results and evidence. |
| Medium | 2 | FR-10, FR-11, NFR-06; visual refinement, gallery, preference, performance | Interactions enhance rather than block essential content. |
| High | 2 | AI review, traceability, final evidence, reflection, five submission files and v1.0 tag | All artifacts consistent with verified release. |

The project was completed independently according to the assignment instructions. See docs/08_checkpoints.md for progress at each stage.

## Iteration 3: publication-safe visual revision and interactions
The 6 December release adds FR-12 (theme preference) and FR-13 (expandable study notes); AC-12 now includes the full-image gallery. Final backlog totals: 13 FR, 8 NFR, 16 US and 16 AC. Priority high: replace uncertain imagery, verify ownership and privacy, retain previous evidence honestly. Priority medium: day/night theme, fuller course descriptions and enlarged gallery. The local and hosted browser suites passed on 6 December. The final commit is identified by the v1.0 tag. The teacher did not hold separate approval meetings during development.
