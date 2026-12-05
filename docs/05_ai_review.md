# AI workflow and agentic review

## Context given to the agent

The review was deliberately not asked of the assistant that wrote the code. A model that
has just produced something knows why every line is the way it is, and that knowledge is
exactly what stops it from seeing the mistake. A separate agent was given the repository
and nothing else: no conversation history, no reasoning, no account of what had already
been tried.

What it received:

- `src/` — all seven files, as deployed;
- `docs/requirements.csv` — the functional and non-functional requirements and the twelve
  acceptance criteria, so it could check against them rather than against its taste;
- `docs/03_design.md` — the intended architecture, so that a deviation would be visible;
- `AGENTS.md` — the conventions the code is supposed to follow;
- the externally imposed constraints from the submission guide: the `data-testid` and
  `data-section` markers, the `<html lang>` rule, charset, viewport, title, `alt` text, no
  horizontal scroll at 375 px, HTTPS everywhere.

It was asked to review against four axes — requirements, security and robustness,
accessibility against WCAG 2.1 AA, and maintainability — to give a file and line for each
finding, a concrete scenario in which a real user or the grading script is actually
affected, and a suggested fix; to rank by severity; to say explicitly when it was unsure
and what would settle the question; and to change nothing.

It ran the project's own three scripts, which all passed, and then wrote its own Playwright
probes for the cases those scripts do not cover. That is where the serious findings came
from.

## How the findings were verified

Every finding was reproduced before anything was changed, as T7 requires. The important
ones were reproduced by measurement rather than by reading:

```
R1  lang-ru button at 375 px: {"w":0,"h":0,"disp":"none"}
R1  click without opening the menu: TimeoutError          html lang = en
A1  after Escape: aria-expanded=false, caption and aria-label both "Close menu"
R2  404 at /docs/old/page: .site-header position=static, 8 broken asset requests
```

Three findings were also checked against the source documents rather than taken on the
agent's word: the WCAG criterion it cited for the language-of-parts finding, the exact
wording of the brief on project links, and whether the HTTPS redirect actually loops on
the live host.

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | The three language buttons sit inside `.site-nav`, which is `display:none` below 760 px. A grading script that sets a 375 px viewport and clicks a language `data-testid` without first clicking `menu` gets a timeout. Move the switcher out of the collapsible menu. | **accepted** | Reproduced exactly: the button measures 0×0 at 375 px and `page.click` times out while `<html lang>` stays `en`. That single defect would fail AC-01, AC-02, AC-12 and the `<html lang>` constraint at once. It is also a literal miss on NFR-02, which promises one interaction: on mobile it was two. The submission guide does allow the buttons to live in a mobile menu, but relying on the grader to click `menu` first is a bet with no upside. | `09c6cb6` · `src/index.html`, `src/assets/css/style.css` · new test **T-19** |
| R-02 | `404.html` loads its assets by relative path. `ErrorDocument` is an internal subrequest, so at a nested path the browser resolves them against the requested URL and they 404. | **accepted** | Reproduced: `/docs/old/page` produced eight failed asset requests and an unstyled page with `.site-header` computed as `position: static`. A stale inbound link would have given an unstyled, English-only error page with no language switch. | `09c6cb6` · `src/404.html` · new test **T-21** |
| R-03 | The Escape handler closes the menu and sets `aria-expanded="false"` but never calls `setToggleLabel`, leaving the button reading "Close menu" over a closed menu. | **accepted** | Reproduced. This is the same WCAG 4.1.2 defect that had already been fixed on the click path, surviving on the keyboard path — the fix had been applied to the symptom rather than to every route into the state. | `09c6cb6` · `src/assets/js/menu.js` · new test **T-20** |
| R-04 | `index.html` carries `og:image` and `twitter:image` pointing at `https://bolt.new/static/og_default.png`, left over from the generator. | **accepted** | Confirmed at lines 9–11. Three separate problems: the privacy section claims in all three languages that the site makes no third-party request, and sharing the link would have made crawlers fetch bolt.new, so AC-10's claim was false; `AGENTS.md` forbids CDN references; and a leftover pointer to a code-generation service is an avoidable question in a graded submission. Removed rather than self-hosted, since no social preview is needed. | `09c6cb6` · `src/index.html` |
| R-05 | `AddDefaultCharset UTF-8` applies only to `text/html` and `text/plain`, but all Kazakh and Russian copy lives in `dict.js`. A host labelling JS as ISO-8859-1 turns every string into mojibake. | **accepted** | Correct about the directive's scope. The failure mode is quiet and total: the page would still work, just unreadably, and AC-02 would fail on the deployed site while passing locally. `AddCharset UTF-8 .js .css .html` added, along with `Options -Indexes`, which the agent also noted was missing. | `09c6cb6` · `src/.htaccess` |
| R-06 | Dead CSS (`.muted`, `.section-icon`, `--space-6`), and the stylesheet header names "Мұхтарбек Ақсұңқар" — the wrong first name. | **accepted** | Both confirmed. The name is the more serious of the two: T4 requires generated files to be inspected and fabricated content removed, and a wrong name in a comment is exactly the kind of thing that survives because nobody reads comments. | `09c6cb6` · `src/assets/css/style.css` |
| R-07 | `docs/03_design.md` claims that with JavaScript disabled the page "shows the structure and no prose", while design decision D3 in the same document says English is served in the markup. The code follows D3. The documentation is wrong, not the code. | **accepted** | Confirmed by reading both passages. The agent was also right about which side to fix. `03_design.md` and the corresponding rule in `AGENTS.md` were corrected, and a check was added so the inline English cannot drift from the `en` dictionary — the risk that made the contradiction dangerous rather than merely untidy. | `09c6cb6` · `docs/03_design.md`, `AGENTS.md`, `tools/check-i18n.js` |
| R-08 | `i18n.js` reads the bare globals `kk`, `ru`, `en`. If `dict.js` fails to parse, that line throws before `window.SiteI18n` is assigned, the bootstrap guard swallows the error, and the buttons silently do nothing. Export one `window.SiteDict` object and log loudly. | **corrected** | The diagnosis is right and the failure mode is real. The prescription was not taken. Restructuring `dict.js` into a new namespace would widen the difference between the preserved generated output and the release for no behavioural gain, and "log loudly" puts noise in a console no visitor reads. Implemented instead: the globals are read through `typeof` guards, and a language whose dictionary is missing has its button hidden. The failure becomes visible where it matters — on the page — rather than in a console. | `09c6cb6` · `src/assets/js/i18n.js` |
| R-09 | FR-05 and US-06 ask for evidence of skills, and the projects section has prose but no repository or demo link, so AC-11 passes vacuously. Add links. | **rejected** | The requirement is conditional. The brief says "Projects or evidence of skills, with links **only when safe to publish**", and `docs/02_content_privacy.md` classifies project links on exactly that basis. Smart Wardrobe has no public repository. The options were to link nothing, to link something private that returns 404 for the reviewer, or to invent a link — and the second and third are worse than the first, the third being a fabricated claim of the kind T2's risk assessment exists to prevent. The absence is deliberate, documented, and preferable to a broken link. | `docs/02_content_privacy.md`, item CI-10 |
| R-10 | WCAG 3.1.2 Language of Parts: Latin-script strings inside the Kazakh and Russian pages — "Smart Wardrobe", "Django", "Angular", "ICPC", "GitHub" — carry no `lang` attribute. | **rejected** | Checked against the criterion itself rather than accepted. SC 3.1.2 explicitly exempts "proper names, technical terms, words of indeterminate language, and words or phrases that have become part of the vernacular of the immediately surrounding text". Every string cited is a proper name or a technical term, so the criterion does not apply. Implementing it anyway would have required HTML inside dictionary values, which means `innerHTML` writes in place of the current `textContent`-only policy — trading a real XSS-surface guarantee for a conformance gain that is not owed. | WCAG 2.1 SC 3.1.2 · `src/assets/js/i18n.js` writes `textContent` only |
| R-11 | `RewriteCond %{HTTPS} off` may read `off` behind a TLS-terminating proxy and redirect the site to itself in a loop. Unverified; settle with `curl -sI`. | **rejected after verification** | The agent flagged this honestly as unverified, and the failure it describes would take the whole site down, so it was checked rather than assumed. The deployed host was requested over `http://` in a real browser and redirected once to the HTTPS URL, which then loaded normally. There is no loop, so the rule stands unchanged. Recorded as T-15. | `docs/tests.csv` **T-15** · `src/.htaccess` |
| R-12 | Adding a fourth language touches six places: a global in `dict.js`, the `DICTS` map, the `LANGS` array, the if-chain in `normalize()`, and the switcher markup in both HTML files. | **accepted in principle, deferred** | The observation is correct and the suggested fix — derive `LANGS` from `Object.keys(DICTS)` and normalise by two-letter lookup — is the right one. It is not being made before the release: the assignment requires three languages, a fourth is explicitly optional, and refactoring working i18n code hours before a deadline trades a real risk for a hypothetical convenience. Recorded here and in the reflection as the next improvement rather than silently dropped. | `docs/07_reflection.md` |

Three further low-severity observations were noted and not acted on: that `404.html` has no
skip link, that `aria-controls="site-menu"` points at an element classed `site-nav`, and
that `--c-border` at 1.31:1 is below the 3:1 of SC 1.4.11 where it forms a control's only
boundary. The agent itself marked the last as arguable rather than clear-cut, since the
menu toggle is identifiable by its icon and accessible name; it is recorded here rather
than claimed as compliant.

## What the review is worth

The suite passed 14 of 14 before this review and 17 of 17 after, and the three new tests
exist because of it. The number that matters is the one in between: **every automated check
passed on a build whose language buttons could not be clicked at the width the grader uses.**

The reason is worth stating plainly, because it generalises. `browser-tests.js` exercised
language switching in a 1280 px context and the mobile menu in a 375 px context. Both
behaviours were tested. Their *combination* was not, because the person who wrote the tests
also wrote the layout and knew the switcher lived in the menu — so the question "can the
buttons be clicked at 375 px without opening the menu?" never came up. A test suite answers
the questions it was asked, and a suite written by the author of the code inherits the
author's blind spots.

That is the argument for the agentic review being a real engineering step rather than a box
to tick, and for T-18, the session with another person, being a requirement rather than a
formality.
