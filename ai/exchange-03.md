---
id: 3
date: 2026-12-05
tool: ChatGPT
model: GPT-5.6 Luna
stage: testing
---

## Prompt summary

Proceed to T6: Testing, Security and Quality. Prepare automated browser tests to verify navigation, language switching, mobile responsiveness, accessibility, interactive elements and image loading. Prepare a manual testing checklist for another person. Explain how to run tests on a Mac and collect evidence.

## Exact prompt

Let's proceed to T6: Testing, Security and Quality. Prepare automated browser tests to verify navigation, language switching, mobile responsiveness, accessibility, interactive elements and image loading. Also prepare a manual testing checklist for another person. Explain how to run the tests on my Mac and collect evidence of the results.

## Complete response

Let's move on to T6: Testing, Security and Quality. The design is finished for now, so we can check the actual website.

### Automated browser testing

I've prepared a script that uses your installed Chrome to test the website and save screenshots and results.

Download tsis01-t6-testing.zip and run this inside your repository:

```bash
unzip -o ~/Downloads/tsis01-t6-testing.zip
```

Install the browser testing tool:

```bash
npm install --prefix "$HOME/.tsis-browser-check" playwright
```

This is only for testing and does not add dependencies to the website.

Keep the localhost server running, open another terminal in the repository and execute:

```bash
NODE_PATH="$HOME/.tsis-browser-check/node_modules" node docs/evidence/browser-check.cjs
```

The script checks all eight navigation destinations, language switching and persistence, mobile layout at 375 px, slideshow and Blender model controls, keyboard focus, reduced motion, image loading and JavaScript errors.

Screenshots and results will be saved in docs/evidence/browser-local/.

### Manual testing

The assignment also requires feedback from another person. Ask a friend to explore the site and comment on navigation, appearance and usability. I've included a checklist in docs/evidence/manual-test-checklist.md.

Run the automated tests first and send me the terminal output. We can fix the actual failures, record the results in tests.csv and then move on to deployment.

## Output used

The browser runner and manual testing checklist were adopted. Generated file: `tsis01-t6-testing.zip`.

## Problems found

Three variants of B03 failed during the first local run.

## Changes made

The student ran the tests on her Mac, then requested debugging and repeated the suite.

## Verification sources

docs/evidence/browser-check.cjs; docs/evidence/manual-test-checklist.md; docs/evidence/browser-history.json; docs/evidence/browser-local/results.json; docs/tests.csv.

