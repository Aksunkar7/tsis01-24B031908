# Requirements baseline

All identifiers in this document are defined once in `docs/requirements.csv` and reused
unchanged in `docs/tests.csv`, so that every acceptance criterion can be traced from a
requirement to an executed test.

## Target audience

| # | Audience | What they need | Language they read in |
| --- | --- | --- | --- |
| A1 | Admissions and scholarship reviewers outside Kazakhstan | Verify university, major, subjects and achievements in under two minutes | English |
| A2 | Recruiters and internship coordinators in Kazakhstan | Scan skills, projects and a way to make contact | Russian, Kazakh |
| A3 | KBTU course staff and fellow students | Follow links to coursework and projects | Kazakh, Russian |

The three audiences are the reason the site is trilingual rather than English-only: A1 cannot
read Kazakh, and A2 and A3 should not be forced into English to read a Kazakhstani student's
own page.

## User goals

- **G1** Understand within one screen who the author is and what he studies.
- **G2** Read the whole site in Kazakh, Russian or English without losing position.
- **G3** Check education, completed subjects and achievements against a concrete claim.
- **G4** Open evidence of skills (projects, repositories) and confirm the links work.
- **G5** Make contact without exchanging private data in either direction.
- **G6** Do all of the above from a phone as easily as from a laptop.

## Scope

In scope for v1.0:

- A single-page site with eight marked content sections: `intro`, `education`, `subjects`,
  `activities`, `projects`, `plans`, `contact`, `privacy`.
- Full Kazakh, Russian and English versions of every string, including navigation labels,
  buttons and page metadata.
- Client-side language switching that also updates the `lang` attribute of `<html>`.
- Responsive layout from 320 px to 1920 px.
- Static deployment to an InfinityFree subdomain over HTTPS.

## Constraints

| # | Constraint | Source | Consequence for the design |
| --- | --- | --- | --- |
| C1 | Free InfinityFree hosting only; no purchased host or domain | Assignment brief | Deployment target is Apache shared hosting |
| C2 | InfinityFree free hosting runs PHP only and has no Node.js runtime | Hosting platform | No server-side rendering, no Node process |
| C3 | `src/` must contain the website files exactly as uploaded to `htdocs` | Submission guide | No build step; sources are the deployed artefact |
| C4 | Free vibe-coding tier with a daily token ceiling | Assignment brief | One focused generation, refined by hand afterwards |
| C5 | Repository is public | Submission guide | No secrets and no private data at any point in history |
| C6 | Site is checked by an automated browser script | Submission guide | Required `data-testid` and `data-section` markers are non-negotiable |

C2 and C3 together rule out a framework with a build step: a bundled `dist/` would make
`src/` differ from what is uploaded. This is revisited as design decision D1 in
`docs/03_design.md`.

## Risks

| # | Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- | --- |
| R1 | InfinityFree SSL certificate is not issued in time | Medium | High — no HTTPS means the work is not accepted | Register and request the certificate first, before any code is written |
| R2 | Kazakh characters break on the hosted site through a wrong charset | Medium | High | `<meta charset="utf-8">`, UTF-8 files, verified on the deployed URL and not only locally |
| R3 | Machine translation leaves misleading or untranslated text | High | Medium | Every string reviewed by the author, who speaks all three languages |
| R4 | Free vibe-coding tokens run out mid-build | Medium | Medium | One well-specified generation; further work done by hand |
| R5 | Private data published by accident | Low | High | Every content item classified in `docs/02_content_privacy.md` before it is written into the site |
| R6 | Automated marker missing on one section | Medium | High | Markers verified by a script against the deployed page, not by reading the source |

## Exclusions

Deliberately not built, and why:

- **Authentication.** The brief gives no credit for a cosmetic login, and a real one would
  need a threat model and a server-side store that free hosting cannot support safely.
  `has_auth` stays `false`.
- **A server-side contact form.** PHP `mail()` on free hosting is unreliable and a form
  would collect visitor data the privacy statement would then have to cover. A plain
  mail link and professional profile links achieve G5 with no data collection.
- **Analytics and third-party embeds.** They would add outbound requests, a cookie notice
  and a privacy obligation out of proportion to a personal page (supports NFR-06).
- **A CMS or database.** The content changes a few times a year; JSON dictionaries in the
  repository are simpler to audit and to translate.
- **Additional languages beyond kk, ru, en.** Encouraged by the brief but not required, and
  R3 says an unreviewed translation is worse than none.

## Backlog and iterations

Priorities follow MoSCoW, collapsed to `high` (must) and `medium` (should) in the CSV.

### Iteration 1 — walking skeleton

Goal: every section exists, in all three languages, on a responsive page that can be deployed.

| Item | Covers |
| --- | --- |
| Page shell with the eight `data-section` blocks | FR-02 … FR-07, FR-09 |
| Three dictionaries and the language switcher with `lang` update | FR-01, NFR-02, US-01 |
| Responsive layout, no horizontal scroll at 375 px | NFR-01, US-03 |
| Content separated into JSON, no build step, no dependencies | NFR-07 |
| Privacy-safe content selection | NFR-04 |

Exit condition: the page renders in all three languages and passes a 375 px check locally.

### Iteration 2 — hardening

Goal: the site survives an automated check and an accessibility pass on the hosted URL.

| Item | Covers |
| --- | --- |
| Accessibility pass: landmarks, focus ring, alt text, contrast | NFR-03, US-04, AC-07, AC-08 |
| Privacy statement section and safe contact block | FR-08, FR-07, US-05 |
| Language choice persisted in `localStorage` | FR-10 |
| HTTPS-only audit, no `http://` assets, secret scan of the history | NFR-05 |
| Page weight and request budget | NFR-06 |
| Link check against the deployed site | AC-11 |

Exit condition: all twelve acceptance criteria pass against the public HTTPS URL.

## Changes recorded after each supervision checkpoint

The teacher-supervision checkpoints and what actually happened at each of them are recorded
in `docs/08_checkpoints.md`. Where a checkpoint did not take place as a scheduled meeting,
that document says so rather than inventing a record, as required by the integrity rules of
the submission guide.
