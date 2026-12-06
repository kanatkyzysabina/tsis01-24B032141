# Language-switch scroll-position defect

Date: 2026-12-05

The student's first Chrome automation run returned 11 PASS / 3 FAIL. All failures were variants of B03 (AC-02). The diagnostic rerun again returned 11 PASS / 3 FAIL.

Observed offsets relative to the Projects section (before → after language switch):
- EN: 149.70 px → -230.78 px
- RU: 150.22 px → -414.30 px
- KK: 150.22 px → -450.95 px

The Projects section was initially correctly positioned; the viewport then moved into Learning. The relative scroll position therefore failed the acceptance test.

Correction: capture the section and relative offset at pointer-down, keep keyboard activation supported, temporarily disable browser scroll anchoring during the language update, and restore the relative section position immediately and again on the next animation frame. The browser test uses the real pointer coordinates rather than an action that may scroll the sticky control into view. Section and offset assertions remain unchanged.

Verification: JavaScript syntax and the updated mocked DOM suite passed. Real Chrome regression results are pending. The previous browser evidence is preserved by the updated test runner.

First Chrome run after the correction: 12 PASS / 2 FAIL. B03-en passed. B03-ru and B03-kk failed in the setup stage before any target language click: both had scrollY=0 and Projects top=2334.78125px. The test now skips redundant language clicks and waits until the language-switching class has been removed before proceeding, so a pending restoration frame cannot overwrite the next test's setup position. No assertion has been removed. Final browser regression is pending.

Final local Chrome regression: 14 PASS / 0 FAIL, shown in the student’s terminal screenshot on 2026-12-05. B03 passed for EN, RU and KK, including the unchanged 5 px offset tolerance. Actual machine-generated evidence: docs/evidence/browser-local/results.json and associated screenshots.

The three earlier machine-readable result files are retained together in docs/evidence/browser-history.json, keyed by their original paths.
