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

*To be completed after the first version is generated and reviewed.*

## Checkpoint #04 — Quality review

*Criteria: traceability, executed tests, defects, agentic review, corrections.*

*To be completed after the tests are executed.*

## Checkpoint #05 — Launch review

*Criteria: public URL, final evidence, reflection, demonstration.*

*To be completed after deployment.*
