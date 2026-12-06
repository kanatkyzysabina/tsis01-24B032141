---
id: 1
date: 2026-12-05
tool: ChatGPT
model: GPT-5.6 Luna
stage: planning
---

## Prompt summary

Plan a personal portfolio website for a Software Engineering TSIS assignment that reflects my academic background, creative interests and projects. Define the functional and non-functional requirements, user stories, acceptance criteria, development iterations, website structure and technology stack. Include English, Russian and Kazakh, accessibility, mobile responsiveness, privacy, asset licensing, testing and free hosting. Establish a clear development plan before writing the website code.

## Exact prompt

I need to create a personal portfolio website for my Software Engineering TSIS assignment. Please review the assignment requirements and help me plan the project before starting implementation.

I want the website to reflect my personality, academic background, creative interests and university projects. I would like a scrapbook-inspired design rather than a standard professional portfolio.

Help me define the functional and non-functional requirements, user stories, acceptance criteria, development iterations, website structure and technology stack. Consider multilingual support in English, Russian and Kazakh, accessibility, mobile responsiveness, privacy, asset licensing, testing and free hosting options.

Do not start writing the website code yet. Let's establish a clear development plan first.

## Complete response

Let's start with the planning stage. A personal scrapbook is a good direction because the assignment is about an original personal website, not just a résumé. Your creative work and university experience can be part of the same design.

### Requirements

The website should have eight sections: introduction, education, subjects, activities, projects, future plans, contact and privacy. English can be the default language, with Russian and Kazakh available from the navigation. Visitors should be able to find information easily and use the website on both desktop and mobile.

For non-functional requirements, focus on accessibility, responsive layout, privacy, loading speed, maintainability and HTTPS. Use semantic HTML, CSS and vanilla JavaScript. This is enough for a static website, and you won't need a database, account system or paid hosting.

### User stories and acceptance criteria

For example, as a visitor, I want to choose my preferred language so I can read the content comfortably. Given that the website is open, when I select another language, then the visible content should change and I should remain in the same section.

Another user story can cover viewing your projects on a phone. Given a narrow mobile screen, when a visitor opens a project, then its text and images should fit without horizontal scrolling.

Keep the remaining requirements, stories and Given/When/Then acceptance criteria in a separate requirements table with stable IDs. That will make testing easier later.

### Development plan

1. Define the requirements, approved content and privacy decisions.
2. Establish the scrapbook design and page structure, then generate the first usable version.
3. Refine the design and interactions, run browser tests, collect feedback from another person and fix problems.
4. Review the website independently, publish it through free hosting and prepare the submission evidence.

Use your own illustrations, renders and approved photos. Avoid private contact details, unapproved group photos and information that isn't necessary for the portfolio. Test the three languages, mobile layout, keyboard controls, image loading and hosted HTTPS. Save actual results rather than assuming everything works.

I've prepared the planning package, tsis01-24B032141-planning-baseline.zip. We can use it as the starting point before moving on to the visual design and implementation.

## Output used

The planning package established the following decisions, recorded in the requirements, content inventory, and design:

1. Build an original single-page personal scrapbook that presents education, coursework, projects, activities, future plans, contacts and privacy, with a personal introduction.
2. Use semantic HTML, CSS and vanilla JavaScript. Keep English as the default language and provide Russian and Kazakh translations with shared keys.
3. Define functional and non-functional requirements, user stories with Given/When/Then acceptance criteria, and a prioritized backlog. Preserve stable IDs in requirements.csv.
4. In iteration 1, complete content planning, privacy review, design and a first usable prototype. In iteration 2, refine the design, implement interactions, run tests and address review findings.
5. Avoid unnecessary personal data, unapproved photographs and dependencies. Use local optimized assets and confirm permissions before publication.
6. Verify navigation, translations, image loading, keyboard access, reduced motion, mobile layout at 375 px and hosted HTTPS. Collect genuine feedback from another person.
7. Use ChatGPT for implementation and Claude for an independent review. Publish the static site through InfinityFree, store the source in GitHub and retain the generation prompt and first output.

## Problems found

The planning and website-generation stages served different purposes. Testing only on the student's own devices would not satisfy the independent user-testing requirement.

## Changes made

A separate implementation prompt was prepared and preserved before generation. An independent mobile review was completed after deployment.

## Verification sources

docs/01_requirements.md; docs/02_content_privacy.md; docs/03_design.md; docs/evidence/initial-prompt.md; docs/evidence/manual-user-test.md.
