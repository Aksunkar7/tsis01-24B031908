# Testing, security and quality

Eighteen tests were planned in `docs/tests.csv` before the site was written, one or more
for every acceptance criterion. Seventeen have been executed and pass. The one that
remains is T-18, the session with another person, which is scheduled separately because
it needs a second human being.

## Requirements traceability

Every acceptance criterion in `docs/requirements.csv` maps to at least one executed test
and its recorded result. The table below is generated from the two CSV files, so it
cannot drift from them.

| Requirement | User story | Acceptance criterion | Test | Result |
| --- | --- | --- | --- | --- |
| FR-01 | US-01 | AC-01 | T-01 | **PASS** |
| FR-01 | US-01 | AC-02 | T-02 | **PASS** |
| FR-02 | US-02 | AC-03 | T-03 | **PASS** |
| FR-02 | US-02 | AC-04 | T-04 | **PASS** |
| NFR-01 | US-03 | AC-05 | T-05 | **PASS** |
| NFR-01 | US-03 | AC-06 | T-06 | **PASS** |
| NFR-03 | US-04 | AC-07 | T-07 | **PASS** |
| NFR-03 | US-04 | AC-08 | T-08 | **PASS** |
| FR-07 | US-05 | AC-09 | T-09 | **PASS** |
| FR-07 | US-05 | AC-10 | T-10 | **PASS** |
| FR-05 | US-06 | AC-11 | T-11 | **PASS** |
| FR-05 | US-06 | AC-12 | T-12 | **PASS** |

Tests that cover no single criterion but are required by the brief:

| Test | Category | Result |
| --- | --- | --- |
| T-13 | language | **PASS** |
| T-14 | error-handling | **PASS** |
| T-15 | security | **PASS** |
| T-16 | compatibility | **PASS** |
| T-17 | automated | **PASS** |
| T-18 | usability | **pending** |

## Automated checks

Three scripts live in `tools/`. None of them has a dependency: the project ships no
`package.json`, so the checks run on a bare Node installation. Raw output is in
`docs/evidence/t17-automated-checks.txt`.

| Script | What it proves | Result |
| --- | --- | --- |
| `check-markers.js` | Static analysis of the HTML: the three `data-testid` language buttons, the `menu` toggle, all eight `data-section` values, `charset`, viewport, a meaningful `<title>`, `<html lang>`, non-empty `alt` on every image, and no `http://` reference anywhere under `src/` | 18/18 |
| `check-i18n.js` | Loads `dict.js` in an isolated VM context and proves `kk`, `ru` and `en` share one key space, that no value is empty, that no key is identical in all three languages, and that every `data-i18n` key used in the markup is defined | 11/11 over 69 keys |
| `browser-tests.js` | Drives Chrome through Playwright against a local server and executes the acceptance criteria as a visitor would: clicking, tabbing, resizing to 375 px, reloading, requesting a missing path | 14/14 |

Two of these checks are worth explaining, because they catch defects that reading the
code does not.

**"No key is identical in all three languages."** The characteristic failure of machine
translation is not a wrong word, it is a key quietly left in English in all three
dictionaries. An empty string is obvious to anyone; a plausible English sentence sitting
in the Kazakh dictionary is not. Two keys are legitimately identical — `act.icpc.title`
("ICPC 2024") and `proj.wardrobe.title`, a product name — and they are listed as
allowed exceptions rather than silently skipped.

**Tabbing with the keyboard rather than inspecting CSS.** The script presses Tab through
the whole page and reads `getComputedStyle` on whatever receives focus. A rule that
removes the focus ring somewhere down the cascade is invisible in the stylesheet and
immediate in this check.

## Manual user testing

Checks carried out by hand against the deployed HTTPS site, because they cannot be
reached from the test container: InfinityFree's free hosting blocks automated clients,
so every scripted request from outside a real browser is refused. Evidence is the
screenshots in `docs/evidence/` prefixed `t..-live-`.

| Check | Outcome |
| --- | --- |
| All three languages on the deployed host | Correct; Kazakh letters ә і ң ғ ү ұ қ ө render properly over HTTPS |
| Narrow viewport on the deployed host | Menu toggle appears, opens, and contains the language buttons |
| `/no-such-page` | Our own 404 page is served, in the active language, with a working link home |
| `http://` request | Redirected to the HTTPS host |
| External GitHub link | Opens correctly |
| Four desktop browsers plus an iPhone | Chrome, Edge and Opera (Blink) and Firefox (Gecko) behave identically; WebKit seen once, on the participant's iPhone during T-18 |

**T-18 was carried out on 6 December 2026.** A friend of the author, on his own iPhone,
completed all four tasks in about two minutes with no hesitation and reported no problems.
The session found no defect — which is a weaker result than finding one, and
`docs/evidence/t18-manual-session.md` records why: one participant, no think-aloud
protocol, and a facilitator the participant knows. It is written up with those limits
rather than as a clean bill of health.

## Defects and corrections

Eight defects were found in the generated first version and corrected before release.
Two of them are recorded in `docs/tests.csv` against the test that would have caught
them; all eight are in the AI review log, `docs/05_ai_review.md`.

| ID | Defect | How it was found | Correction |
| --- | --- | --- | --- |
| D-01 | The Kazakh text named ҚазҰТУ — a different university — and expanded KBTU as "Қазақ-Британ" instead of "Қазақстан-Британ" | Read by the author, who studies there | Corrected and verified against the university's own naming (commit `21d5c54`) |
| D-02 | While the menu was open the button still read "Open menu" although its `aria-label` already said "Close menu" | Visual inspection of a 375 px screenshot; no automated check covered it | The visible caption is now kept in step with the accessible name |
| D-03 | The 404 page took its `<title>` from the home page, because the switcher always wrote `meta.title` | Reading `i18n.js` | A page may now declare `data-title-key` and `data-desc-key`; the home page keeps the defaults |
| D-04 | The 404 page had no language switcher | Checking the markers page by page | Added, with the same `data-testid` values |
| D-05 | "In progress, autumn 2026" was rendered twice, as a badge and as a heading | Visual inspection | The badge was removed and the heading keeps the badge styling |
| D-06 | Four dictionary keys were defined in all three languages and never used | `check-i18n.js` compared defined keys against used keys | Removed |
| D-07 | A flex `gap` turned the colon in the contact lines into its own flex item, rendering "Email : address" | Visual inspection | The label and the value are now one flex item |
| D-08 | A favicon encoded as an SVG data URI contained `http://` in its XML namespace | The generating tool's own marker check | The favicon was dropped rather than rewritten |

D-02 is the one worth drawing a conclusion from. Every automated check passed on that
build: the button existed, carried the right `data-testid`, opened the menu and had an
`aria-label`. What no assertion covered was that the visible caption and the accessible
name disagreed, which is a WCAG 2.5.3 failure and plainly confusing to a sighted user.
It took looking at a screenshot. This is the argument for T-18 being a real requirement
rather than a formality.

## HTTPS, input validation, secrets, authentication, failure handling, backup

**HTTPS.** The site is served over the InfinityFree system-wide certificate that covers
free subdomains. `src/.htaccess` redirects any `http://` request to the HTTPS host with
a 301. `check-markers.js` fails the build if any `http://` reference appears anywhere
under `src/`, which is how the favicon defect D-08 was caught. One limitation applies and
is recorded in `docs/06_deployment.md`: the system-wide certificate covers the bare
subdomain only, so `www.24b031908.freedev.app` is not protected and is not used anywhere.

**Input validation.** There is no form, no query parameter and no user input of any kind,
so there is no input to validate. This is a consequence of exclusion E2 in
`docs/01_requirements.md`, not an omission: a contact form would have collected visitor
data that the privacy statement would then have to cover. The one value the site reads
back from the environment is `localStorage["lang"]`, and it is validated — `normalize()`
maps it onto `kk`, `ru` or `en` and anything else falls back to English, so a tampered
value cannot reach the dictionary lookup.

**Secret handling.** The repository contains no credential of any kind. The full commit
history was searched for passwords, tokens, API keys, FTP credentials and private key
blocks; the only matches are the words themselves inside this documentation. Deployment
is manual through the hosting control panel, so no CI secret exists. The hosting account
uses a password that is not reused from email or GitHub.

**Authentication.** None. `has_auth` is `false` in `submission.json`. The brief gives no
credit for a cosmetic login, and a real one would need a server-side store and a threat
model that free hosting cannot support honestly. There is therefore no session, no
account and nothing on the site to break into.

**Graceful failure.** Three failure modes are handled. A missing path serves our own 404
page, in the visitor's language, with a link home — verified on the deployed host (T-14).
`localStorage` access is wrapped in `try/catch`, so the site works in private mode where
writing it throws. With JavaScript disabled the English content remains in the markup and
the page is readable, losing only the ability to switch language.

**Backup.** The source is in a public Git repository with the release tagged `v1.0`, so
the deployed state can be reconstructed from the tag at any time. `src/` is byte-for-byte
what is uploaded to `htdocs`, so there is no build artefact that could be lost and no step
between the repository and the server that needs reproducing.
