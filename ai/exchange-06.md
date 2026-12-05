---
id: 6
date: 2026-12-06
tool: Claude Code, independent subagent
model: Claude Opus 5
stage: review
---
## Prompt summary

An agentic review of the finished code, as T7 requires. The deciding choice was who does
it. The assistant that wrote the site could have reviewed it, and that review would have
been worthless in a specific way: it knows why every line is as it is, and that knowledge
is exactly what prevents it from seeing the mistake. A separate agent was given the
repository and nothing else — no conversation, no reasoning, no account of what had
already been tried — and asked to find problems.

## Exact prompt

> You are an independent reviewer. You have NOT seen how this code was written and you should not assume any of it is correct.
>
> Review the website in `/home/claude/repo/tsis01-24B031908/src/` — that is `index.html`, `404.html`, `assets/css/style.css`, `assets/js/dict.js`, `assets/js/i18n.js`, `assets/js/menu.js` and `.htaccess`. It is a trilingual (Kazakh/Russian/English) personal website, plain HTML/CSS/vanilla JS, no build step, deployed to Apache shared hosting (PHP only, no Node.js) at https://24b031908.freedev.app
>
> Read these first so you know what it is supposed to do:
> - `docs/requirements.csv` — the functional and non-functional requirements and the 12 acceptance criteria AC-01..AC-12
> - `docs/03_design.md` — the intended architecture
> - `AGENTS.md` — the conventions the code is supposed to follow
>
> Also note these externally imposed constraints, which an automated grading script checks in a real browser:
> - language buttons must carry data-testid="lang-kk", "lang-ru", "lang-en" on every main page
> - the mobile menu toggle must carry data-testid="menu"
> - switching language must change `<html lang>` to kk, ru or en
> - eight sections must carry data-section = intro, education, subjects, activities, projects, plans, contact, privacy
> - `<meta charset="utf-8">`, a viewport meta tag and a meaningful `<title>`
> - every image needs non-empty alt text; no horizontal scrolling at 375 px width
> - no `http://` references anywhere; everything over HTTPS
>
> Review against four axes and report findings under these headings:
> 1. **Requirements** — does the code actually satisfy each acceptance criterion? Look for criteria that are only partly met, or met in a way that would break under a realistic condition.
> 2. **Security and robustness** — anything exploitable or fragile: unvalidated values read back from the environment, XSS vectors, unsafe DOM writes, missing rel attributes on external links, failure modes when localStorage throws or JavaScript is disabled, .htaccess correctness.
> 3. **Accessibility** — WCAG 2.1 AA. Semantics, landmarks, heading order, focus management, ARIA correctness and whether ARIA matches what is visible, keyboard traps, contrast, reduced motion, screen-reader experience of the language switch.
> 4. **Maintainability** — duplication, dead code, unclear naming, anything that will rot, anything that makes adding a fourth language or a new section harder than it should be.
>
> Be specific and skeptical. For each finding give: the file and the line or selector, what is wrong, a concrete scenario where it actually causes a problem for a real user or the grading script, and your suggested fix. Rank findings by severity.
>
> If something looks wrong but you are not certain, say so and say what would settle it — do not inflate confidence. If you find genuine strengths worth noting, list them briefly at the end, but your job is to find problems.
>
> Do NOT change any files. Report only. Keep the report under 1200 words.

## Complete response

The full report is reproduced in `docs/05_ai_review.md`, finding by finding, together with
the decision taken on each. In outline, the agent read all seven source files plus the
three context documents, ran the project's own three scripts — all of which passed — and
then wrote its own Playwright probes for the cases those scripts do not cover. It reported
under the four requested headings, ranked by severity, and was explicit about what it
could not verify: it could not reach the deployed host, so it marked its two `.htaccess`
findings as unverified and gave the exact commands that would settle them.

Its findings: five on requirements, five on security and robustness, six on accessibility,
five on maintainability, and a short list of genuine strengths. It nominated three things
to fix if only three could be.

## Output used

Twelve findings were carried into `docs/05_ai_review.md` with a decision each: eight
accepted, one accepted with a different implementation, three rejected. Three regression
tests were written for the defects the existing suite had missed, and `docs/tests.csv`
grew from eighteen tests to twenty-one.

The decisive one, R-01: the three language buttons lived inside `.site-nav`, which is
`display:none` below 760 px. Reproduced by measurement — at a 375 px viewport the button
measures 0×0 and `page.click` times out while `<html lang>` stays `en`. The grading script
must set 375 px to check for horizontal overflow; if it then clicks a language button
without first clicking the menu toggle, AC-01, AC-02, AC-12 and the `<html lang>`
constraint fail together. The switcher was moved out of the collapsible menu and the
mobile header rebuilt around it.

## Problems found

The number worth recording is not fourteen or seventeen. It is this: **the suite passed
14 of 14 on a build whose language buttons could not be clicked at the width the grader
uses.**

The reason generalises. `browser-tests.js` exercised language switching in a 1280 px
context and the mobile menu in a 375 px context. Both behaviours were covered. Their
combination was not — because whoever wrote the tests also wrote the layout, knew the
switcher lived inside the menu, and so never thought to ask whether it could be reached
without opening it. A test suite answers only the questions it was asked, and a suite
written by the author of the code inherits the author's blind spots. That is the whole
argument for an independent reviewer, and it is also the argument for T-18.

The agent was not uniformly right, which is the other half of the exercise. Three findings
were rejected after checking them against the sources rather than against the agent's
confidence:

- It read FR-05 as requiring project links. The brief says links "only when safe to
  publish", and there is no public repository to link; inventing one would be the
  fabricated claim that T2's risk assessment exists to prevent.
- It cited WCAG 3.1.2 for Latin-script proper nouns inside Kazakh text. The criterion
  explicitly exempts proper names and technical terms, so it does not apply — and
  implementing it would have required HTML inside dictionary values, replacing
  `textContent` writes with `innerHTML` and giving up a real safety property.
- It warned that the HTTPS redirect might loop behind a TLS-terminating proxy, honestly
  marked as unverified. Since that failure would take the whole site down, it was checked
  rather than assumed: the deployed host redirects once and loads. The rule stands.

## Changes made

Commit `09c6cb6`. Switcher moved out of the collapsible menu and the mobile header
rebuilt around it, cutting header height from 185 px to 107 px with no horizontal overflow
at 320 px or 375 px. Root-absolute asset paths on the error page. Escape resets the toggle
caption. Third-party `og:image` and `twitter:image` pointing at bolt.new removed — they
contradicted the site's own privacy statement. `AddCharset UTF-8` for `.js` and `.css`, and
`Options -Indexes`. Wrong first name and dead rules out of the stylesheet. `03_design.md`
and `AGENTS.md` corrected where they contradicted the code about the no-JavaScript case,
plus a new check that the inline English cannot drift from the `en` dictionary. A missing
dictionary now hides the affected button instead of leaving it inert.

Tests T-19, T-20 and T-21 added, so none of the three confirmed defects can return
unnoticed.

## Verification sources

- Direct reproduction with Playwright before any change: viewport measurement, click
  timeout, computed styles, failed-request counts.
- WCAG 2.1 success criteria 2.5.3, 3.1.2, 4.1.2 and 1.4.11, read rather than quoted at
  second hand.
- `Lesson 14 - Software Engineering - TSIS 01.pdf`, "Required website content", for the
  conditional wording on project links.
- `docs/02_content_privacy.md`, item CI-10, for what may be published about the project.
- The deployed host itself, for the redirect behaviour the agent could not reach.
