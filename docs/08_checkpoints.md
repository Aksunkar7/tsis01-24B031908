# Supervision checkpoints

## How this record is to be read

The assignment defines five teacher-supervision checkpoints. **No checkpoint took place
as a separate scheduled meeting with the teacher.** The work was carried out in one
concentrated cycle shortly before the deadline, and each checkpoint's criteria were
reviewed by the author against the assignment brief and the submission guide instead.

This is recorded plainly because the submission guide requires it:

> Report only real tests, real AI exchanges and real checkpoints. If something did not
> happen, say so.

Inventing meeting dates would have been easy and would have scored better on the letter
of T1 ("record what changed after each teacher supervision checkpoint"). It would also
have been a breach of the integrity rules, which carry a heavier penalty than the point
it would have bought. What follows is therefore an honest self-review log: for each
checkpoint, the criteria it covers, what was actually produced, and — the part that
matters — what the review changed.

## Checkpoint #01 — Requirements approval

*Criteria: scope, public/private content, stories, criteria, backlog.*

**Reviewed:** 5 December 2026, by the author, against the T1 and T2 criteria.
**Artefacts:** `docs/01_requirements.md`, `docs/requirements.csv`,
`docs/02_content_privacy.md`.

**What the review changed:**

1. **A hosting constraint turned into a design constraint.** Checking the requirements
   against the deployment target showed that InfinityFree free hosting runs PHP only and
   has no Node.js runtime, and that the submission guide defines `src/` as "website
   files, as uploaded to htdocs". These became constraints C2 and C3, and they ruled out
   a framework with a build step before a single line was written. Catching this at the
   requirements stage rather than after generating a React application is the main
   practical result of this checkpoint.
2. **Exclusions were given reasons.** The first draft listed authentication and a
   contact form as "not doing"; the review required each exclusion to carry a
   justification, because the brief awards no credit for a cosmetic login and a form
   would create a data-protection obligation out of proportion to a personal page.
3. **The content classification was moved ahead of the content.** Writing copy first and
   checking privacy afterwards is how private data leaks into a public repository, so
   `docs/02_content_privacy.md` became a precondition for writing any site text, and
   `AGENTS.md` was given a rule pointing at it.
4. **GPA and grades were explicitly classified as omitted** rather than silently left
   out, so that the decision is visible and cannot be reversed by accident later.

## Checkpoint #02 — Design approval

*Criteria: sitemap, wireframes, UML, architecture, multilingual plan.*

**Reviewed:** 5 December 2026, by the author, against the T3 criteria.
**Artefacts:** `docs/03_design.md`, `docs/diagrams/`.

**What the review changed:**

1. **The mobile wireframe was redrawn at 375 px specifically,** and in two states, after
   the review noted that the automated checker uses that width and that the required
   `data-testid="menu"` marker only exists in the collapsed state. The first sketch was
   a generic narrow layout that would not have surfaced that marker at all.
2. **Separate per-language HTML files were rejected** (decision D3). The review asked
   what would happen to the other two files when a section was later restructured in
   one of them, which is the mechanism by which translations drift apart — the risk the
   brief names when it asks for consistent structure across translations.
3. **The language switch was made to preserve scroll position.** The brief requires a
   visitor to switch language "without becoming lost"; the first design reloaded to the
   top of the page, which satisfies the letter and defeats the purpose.
4. **A sequence diagram was chosen over a use-case diagram.** Both are permitted. A use
   case diagram of this site would state the obvious; the sequence diagram documents the
   one piece of behaviour that is actually at risk and that the grading script exercises.

## Checkpoint #03 — Prototype review

*Criteria: first deployed or local version, repository structure, identified risks.*

**Reviewed:** 5 December 2026, by the author, against the T4, T5 and T8 criteria.
**Artefacts:** `docs/evidence/first-output/` (the untouched generated version), `src/`
(the corrected release), the deployed site at `https://24b031908.freedev.app`.

**What the review changed:**

1. **Eight defects were found in the generated first version and fixed before release.**
   They are listed individually in `docs/04_testing.md`. The one that mattered most was
   found by reading rather than by any tool: the Kazakh text named ҚазҰТУ, a different
   university. No automated check could have caught it, because the sentence was
   well-formed, correctly spelled Kazakh that happened to be about the wrong institution.
2. **The generated output was separated from the release.** The first instinct was to fix
   the files in place. T4 requires the first usable output as evidence, and evidence that
   has been edited is not evidence, so the export was preserved untouched at
   `docs/evidence/first-output/` and `src/` became a corrected copy. The difference
   between the two directories is now the auditable record of what the author changed.
3. **The repository structure was verified by script, not by eye.** Every path the
   submission guide lists was checked for existence with the exact spelling, because the
   guide says file and folder names are case-sensitive and that a wrongly formatted
   submission is rejected without the right to resubmit. The check confirmed that
   `src/.htaccess` had survived the transfer — a dotfile is exactly the kind of thing a
   Windows unzip silently drops.
4. **Two risks were identified that had not been anticipated in `01_requirements.md`.**
   First, InfinityFree blocks automated clients, so the test suite cannot be pointed at
   the public URL and the deployed site must be verified by hand. Second, the system-wide
   certificate covers the bare subdomain only, so `www.` is unusable and must appear
   nowhere in the submission. Both are recorded in `docs/06_deployment.md`.
5. **Risk R1 turned out not to exist.** The requirements had rated "SSL certificate not
   issued in time" as the critical path. InfinityFree now issues a system-wide certificate
   automatically for free subdomains, so there was nothing to wait for. The risk register
   was right to flag it and wrong about the mechanism.

## Checkpoint #04 — Quality review

*Criteria: traceability, executed tests, defects, agentic review, corrections.*

**Reviewed:** 6 December 2026, by the author, against the T6 and T7 criteria.
**Artefacts:** `docs/tests.csv`, `docs/04_testing.md`, `docs/05_ai_review.md`, `tools/`,
`docs/evidence/`.

**What the review changed:**

1. **The traceability table stopped being written by hand.** The first version was typed
   out, which means it is a second copy of `requirements.csv` and `tests.csv` that can
   silently disagree with them. It is now generated from both files by a script, so a test
   that changes result cannot leave a stale row behind.
2. **The review was given to an agent that had not seen the code being written.** The
   obvious shortcut was to review it in the same session. That review would have been
   worthless in a specific way: the reviewer would have known why every line was as it is,
   and that knowledge is what hides the mistake. A separate agent received the repository,
   the requirements and the conventions, and nothing else.
3. **It found a defect that would have cost the submission.** The three language buttons
   lived inside the collapsible menu, so at 375 px — the width the grading script must use
   to check for horizontal overflow — they measured 0×0 and could not be clicked. AC-01,
   AC-02, AC-12 and the `<html lang>` constraint would have failed together. The existing
   suite passed 14 of 14 on that build, because it exercised language switching at 1280 px
   and the menu at 375 px and never combined the two.
4. **Three findings were rejected, and only because they were checked.** WCAG 3.1.2 turned
   out to exempt proper nouns; the brief asks for project links only when safe to publish;
   the warning about a redirect loop was settled against the live host. Verifying the
   agent rather than deferring to it is the part of T7 that is easy to skip.
5. **Three regression tests were added** — T-19, T-20, T-21 — so that none of the three
   confirmed defects can return unnoticed. The suite went from 18 planned tests to 21, all
   executed.

## Checkpoint #05 — Launch review

*Criteria: public URL, final evidence, reflection, demonstration.*

**Reviewed:** 6 December 2026, by the author, against the T8 criteria.
**Artefacts:** the live site at `https://24b031908.freedev.app`,
`docs/06_deployment.md`, `docs/07_reflection.md`, `docs/evidence/`, the `v1.0` tag.

**What the review changed:**

1. **The deployed site was treated as a different system from the local one.** Everything
   was re-checked against the public URL rather than assumed to carry over: HTTPS, the
   `http://` redirect, all three languages with the Kazakh characters, the narrow-viewport
   menu, the 404 path, the external link, and four browsers plus an iPhone. The `.htaccess`
   rules in particular only exist on the server; locally they do nothing.
2. **Limitations were written down rather than left out.** Six are recorded in
   `docs/06_deployment.md`, including the two that are inconvenient to admit: InfinityFree
   blocks automated clients, so the test runner cannot be pointed at the public URL and the
   deployed evidence is screenshots; and WebKit was seen exactly once, informally, on the
   participant's iPhone.
3. **A risk from the requirements turned out to be imaginary.** R1 had rated "SSL
   certificate not issued in time" as the critical path. Free subdomains are covered by a
   system-wide certificate automatically, so there was nothing to wait for — but the same
   certificate does not cover `www.`, which is a real constraint the risk register had not
   anticipated and which now appears nowhere in the submission.
4. **The release order was fixed deliberately.** `submission.json` carries the live URL, so
   it must be committed *before* the tag is created, or the graded commit would hold an
   empty `site_url`. The sequence is: deploy, read the URL, fill `submission.json`, commit,
   tag `v1.0`, push the tag, read the full SHA, submit the form.

5. **The deployed site was compared with the tag by checksum, not by eye.** This is what
   caught the last defect of the project: the site had been uploaded before the review
   corrections, so the live version still hid the language buttons inside the collapsible
   menu — the one defect that would have cost the most. It looked correct in a browser,
   and it passed every manual check that had been run against it, because the fault was
   not in how the page looked but in which version of it was there. Comparing artefacts
   found what inspecting them had not.

**The demonstration itself has not taken place.** It is part of the assessment rather than
of the work, and this document records only what has actually happened.
