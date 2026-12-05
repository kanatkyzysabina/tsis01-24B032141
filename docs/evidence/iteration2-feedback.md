# Iteration 2 prototype feedback

Date: 2026-12-05

Student opened the initial version in Chrome on a Mac and supplied a screenshot of the activities section. The student liked the overall layout, but identified two artwork frames with visible empty space. Requested the following improvements: start the game preview with its menu screenshot and fade between actual screenshots; crop artwork 2 and 4 to fill the frame, keeping the witch visible on the left; add favourite artists, editing tools, anime titles and dance imagery; animate the record and editing badges; use more distinctive fonts in a future typography pass.

Changes made in local preview: three-slide game carousel with previous, next and pause controls; corrected artwork crop; album cover and anime collages, illustrative dance photos, animated original record and editing badges; updated three-language text, alt text and controls. Reduced-motion preference respected. Rights checks on new third-party images and the team game screenshots remain pending; they are preview-only until resolved. Fonts remain unchanged until the student supplies licensed fonts.

Static validation: PASS. Eight section markers, 128 required translation keys in all three languages, three carousel images with main menu first, all local asset references and alt text, no EXIF metadata. JavaScript syntax checks: PASS. Runtime and responsive acceptance tests are still pending.

### Follow-up visual polish

The student reported that the carousel was too slow or not advancing, and that the editing logos were inaccurate and left large blank areas. They also requested that the Dungeon Meshi cutout move left, that the dance collage look more intentional, and that typography and scrolling animations be improved.

Changes: interval reduced to 2.8 seconds, cursor-hover pause removed, autoplay runs only while visible, manual arrows stop autoplay, dedicated play/pause button removed. App logos supplied by the student replace generic placeholders; an original editing timeline balances the card. The anime cutout sits towards the left edge; dance reference photos are staggered and taped. Two supplied multilingual fonts are used selectively with readable system body text. Scroll-triggered entrance animations and reduced-motion handling were added.

Static and simulated interaction checks are recorded below. Actual browser and mobile testing remain to be completed by the student.

- Static validation passed: eight required sections, 128 required translation keys per language, all image alt text and asset paths, two fonts with complete Kazakh and Russian alphabet coverage, three carousel slides and no dedicated pause button.
- JavaScript syntax checks passed.
- Mocked DOM interaction checks passed: 2.8-second slideshow scheduling, sequence and wraparound, visibility and reduced-motion handling, previous/next buttons stopping the automatic cycle, scroll entrance class. This is not a real browser or responsive-layout test.

### Scrapbook layout and repeatable motion

Student confirmed the first prototype was successfully committed and reported that the dance and anime collage improvements were better. The student disliked the learning layout, observed an awkward word break in the Kazakh introduction, and wanted more noticeable repeated motion when scrolling either direction, including hobby images. The student supplied six decorative reference assets with URLs and requested swirls.

Changes: learning section rebuilt as eight individual taped course cards and a compact skills strip. Kazakh greeting uses an intentional two-line layout with font size relative to available width. Reversible scroll-linked movement and repeatable entrance animations replace the once-only animations. Motion respects reduced-motion preferences. Original vector swirls and six supplied decorations added to the preview; the telephone is decorative only, not a new contact method. Image permission checks remain pending.

Checks passed: HTML section markers, eight subject cards, 128 translation keys per language, all asset paths, decorative image files, JavaScript syntax, and a font-metric estimate of the two Kazakh title lines fitting widths of 280 to 600 px. Mocked DOM tests passed for repeated scroll entrance, movement reversal and reduced-motion resets; carousel checks continue to pass. Real browser and mobile layout checks remain pending.
