---
id: 5
date: 2026-12-05
tool: Claude (claude.ai)
model: Claude Opus 5
stage: testing
---
## Prompt summary

Designing the test suite and executing it. Carried out under the same standing
instruction as exchange 4: close every requirement. The work had three parts — mapping
tests onto acceptance criteria before the site existed, writing checks that need no
dependencies, and discovering that the container could drive a real browser, which turned
a written test plan into executed evidence.

## Exact prompt

> самое главное чтобы все требования закрылись

(Russian; literally: "the most important thing is that all the requirements are closed".)

As in exchange 4, the steps below were taken autonomously under that instruction rather
than prompted individually.

## Complete response

### Designing before building

T6 requires at least twelve tests and a traceability table mapping every acceptance
criterion to a test and its result. The plan was written into `docs/tests.csv` before any
site code existed, which forced the twelve criteria to be testable statements rather than
aspirations: a criterion that cannot be written as steps and an expected result is not
a criterion.

Eighteen tests were planned, one or more per criterion plus six beyond them, chosen to
cover the categories the brief names — navigation, three-language switching, responsive
layouts, links, accessibility, browser compatibility, error handling, security and
deployed-site checks. Coverage was verified by script rather than by eye:

```
тестов: 18 (нужно >=12)
AC всего: 12
AC без теста: нет
```

One category in the brief, **forms**, has no test. The site has no form: a contact form
was excluded in `docs/01_requirements.md` as exclusion E2, because it would collect
visitor data the privacy statement would then have to cover. Rather than invent a passing
form test, the absence is stated and justified in `docs/04_testing.md`. An explained gap
is worth more than a fabricated pass.

### Checks that need no dependencies

Three scripts were written for `tools/`, all plain Node with no `package.json`:

- `check-markers.js` — static analysis of the HTML for every marker the grading script
  requires, plus a sweep of `src/` for any `http://` reference.
- `check-i18n.js` — loads the dictionaries in an isolated VM context and proves the three
  languages share one key space, that no value is empty, that no key is identical in all
  three, and that every `data-i18n` key in the markup is defined.
- `browser-tests.js` — the acceptance criteria as a visitor would exercise them.

The third was only possible because the environment turned out to contain Playwright and
Chrome. That changed the character of the evidence: instead of asserting that the layout
has no horizontal scroll at 375 px, the script sets a 375 px viewport, measures
`document.documentElement.scrollWidth` against `window.innerWidth`, and screenshots the
result. Instead of asserting that the site is keyboard-navigable, it presses Tab through
the page and reads `getComputedStyle` on whatever receives focus.

### Execution

```
14/14 passed
```

covering AC-01 to AC-12 plus language persistence across a reload and the 404 path, with
screenshots written to `docs/evidence/`.

## Output used

- `docs/tests.csv` — 18 tests, all 12 criteria covered, 17 executed and passing.
- `docs/04_testing.md` — the traceability table is generated from the two CSV files by a
  script rather than typed, so it cannot drift from them.
- The screenshots in `docs/evidence/` are the evidence column of the CSV, not decoration.

## Problems found

**The automated suite cannot reach the deployed site.** InfinityFree's free hosting
blocks automated clients to keep bots out. Requests from the container were refused for
the HTML and for the stylesheet alike, so `browser-tests.js` can only run against a local
server. The deployed site was therefore verified by hand in a real browser, with
screenshots, and `docs/04_testing.md` says which checks were executed where rather than
implying everything was scripted.

**Cross-engine coverage needed a second engine.** The first round of browser checks used
Chrome, Edge and Opera, which look like three independent browsers and are all Blink. The
container could not supply a second engine either: Firefox cannot be installed there,
because the network does not reach Playwright's browser mirror. The student installed
Firefox on his own machine and re-ran the checks, which brought Gecko into the evidence.
WebKit remains untested, since no Apple device was available, and that is recorded as a
limitation rather than glossed over.

**One test cannot be automated at all.** T-18 needs another person. It remains without a
result in `docs/tests.csv`.

## Changes made

- `tools/browser-tests.js` written; it accepts a URL argument so the same suite can be
  pointed at the deployed site from a machine that is allowed to reach it.
- `docs/tests.csv` filled in with actual results, dates and evidence paths, and with the
  `fix` column recording the two defects those tests exposed.
- `docs/04_testing.md` written, including the generated traceability table and the
  security review.

## Verification sources

- `TSIS #01 Submission Guide.pdf`, the website rules for automated checks, which define
  the markers `check-markers.js` asserts.
- `Lesson 14 - Software Engineering - TSIS 01.pdf`, Task #06, for the required test
  categories.
- `docs/requirements.csv`, as the source of the twelve criteria.
- WCAG 2.1 for the accessibility assertions.
