# Manual testing checklist

Date:
Tester (initials or pseudonym, with consent):
Device/browser:
Site version or commit:
URL:

Write actual observations. Do not fill in a PASS result unless the test was performed.

| AC | Test | Expected | Actual / result |
|---|---|---|---|
| AC-04 | Read Education | KBTU, Information Systems, Gymnasium No. 27, accurate 2024–2028 timeline | |
| AC-05 | Read Learning | Seven completed courses and current Unity course clearly distinguished; descriptions are accurate | |
| AC-06 | Explore Beyond university | Hobbies and extracurricular experiences are truthful; decorative reference images are not represented as personal photos | |
| AC-07 | Read Projects | Correct five project statuses, personal roles and safe links | |
| AC-08 | Read Future | Current internship and learning goals are clear | |
| AC-09 | Open GitHub and LinkedIn; inspect privacy | Links lead to the intended profiles; privacy text matches actual practices | |
| AC-10 | View all sections at approximately 375 px on mobile or browser device mode in EN, RU and KK | Content is readable, no clipping or horizontal scrolling, menu works | |
| AC-11 | Tab through controls; enable reduced motion | Visible keyboard focus, usable controls, reduced nonessential animation | |
| AC-12 | Use screenshot arrows, both Blender model switchers and the record toggle | Controls update the correct asset, work by keyboard and remain clear | |
| AC-13 | Choose KK then reload; try storage-blocked context where possible | Preference restored or safe default if unavailable | |
| AC-14 | After deployment, inspect Network and Console; check repository for secrets | HTTPS, no missing essential files, no exposed credentials | |

Other observations:
- Desktop / mobile appearance:
- Any text that is difficult to read:
- Animation or image overlap issues:
- One thing the tester liked:
- One thing to improve:
- Fix and retest (if needed):

Confirm final visual appearance and translation correctness with the student after the test.

Additional checks for the final release:
- AC-15: switch theme with keyboard and mouse, reload, inspect both themes in EN/RU/KK and check text contrast and mobile layout.
- AC-16: expand/collapse each course note; compare against actual studied topics and student confirmation.
- AC-12: open a gallery print, move between pictures, close with Escape and verify focus returns; ensure full image is not clipped.
