---
id: 4
date: 2026-12-05
tool: ChatGPT
model: GPT-5.6 Luna
stage: debugging
---

## Prompt summary

I ran 14 automated browser tests on my website. 11 tests passed, but 3 failed (B03-en, B03-ru and B03-kk). When I switch languages in the Projects section, the page jumps back to Learning instead of staying in the same position. Identify the cause, fix the issue without changing the design or content, and rerun the tests to verify the fix.

## Exact prompt

I ran 14 automated browser tests on my website. 11 tests passed, but 3 failed (B03-en, B03-ru and B03-kk). When I switch languages in the Projects section, the page jumps back to the Learning section instead of staying in the same position.

Can you explain why this happens, fix the issue without changing the website design or content, and help me run the tests again to verify the fix?

## Complete response

The tests have confirmed a scroll-position problem. Switching languages changes the height of translated content above the current section, so the same scroll position can end up in Learning instead of Projects. Browser scroll anchoring can also interfere with restoring the position.

I've updated the website to:

- Preserve the current section and its offset before switching languages.
- Prevent browser scroll anchoring from interfering during the update.
- Restore the position after the translated content changes height.
- Preserve keyboard accessibility.

The visual design and content remain unchanged. The failed runs are useful evidence of an actual defect, so keep their results for the testing documentation.

### Apply the fix

Download tsis01-language-fix.zip and extract it inside your repository:

```bash
unzip -o ~/Downloads/tsis01-language-fix.zip
```

Run the browser tests again:

```bash
NODE_PATH="$HOME/.tsis-browser-check/node_modules" node docs/evidence/browser-check.cjs
```

The updated simulated checks passed. We still need to confirm that the real Chrome tests pass in all three languages. Send me the new terminal results so we can verify the correction.

## Output used

The corrected main.js and CSS plus regression script were applied.

## Problems found

The diagnostic run reproduced the scroll jump. After the correction, English passed; two further failures occurred during test setup while a restoration frame was pending.

## Changes made

The test runner waits for the language-switching class to be removed and skips redundant clicks. Final tests passed in all languages locally and after deployment.

## Verification sources

docs/evidence/language-scroll-defect.md; docs/evidence/browser-history.json; docs/evidence/browser-local/results.json; docs/evidence/browser-hosted/results.json; src/js/main.js; src/css/styles.css.

