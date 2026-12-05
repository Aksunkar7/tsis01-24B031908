---
id: 1
date: 2026-12-05
tool: Claude (claude.ai)
model: Claude Opus 5
stage: planning
---
## Prompt summary

Before any code existed, I asked whether Bolt.new was the right vibe-coding platform for
this assignment or whether something else would suit it better. The question was the
deciding one for the whole build: the answer determined the technology stack, and the
stack had to survive both the hosting platform and the grading script.

## Exact prompt

> если так то что сам предлагаешь другого от болта или это норм?

(Russian; literally: "in that case, what would you suggest instead of Bolt, or is it
fine as it is?")

## Complete response

The assistant's answer, in full substance:

**The platform does not need to change; the prompt does.** The binding constraint is not
Bolt but the hosting. InfinityFree free hosting supports PHP only as a server-side
language and cannot run Node.js; static files are fine, anything needing server-side
rendering on Node is not.

Bolt generates Vite + React + Tailwind by default. That output can technically be
deployed by building it and uploading `dist/`, but it breaks the submission guide's own
wording, which defines `src/` as "website files, as uploaded to htdocs". With a build
step either `src/` holds sources that are not what is uploaded, or it holds a minified
bundle and the reviewer reads machine output instead of the student's code. Both are a
mismatch with the requirement.

A second argument is the token budget. Bolt's free plan allows 1M tokens a month with a
hard 300K daily ceiling, which is roughly one to three meaningful prompts on anything
larger than a landing page. React scaffolding consumes a day's allowance in one pass, and
running out mid-build with a day left before the deadline is a real failure mode.

A comparison was given across four axes — deployability on InfinityFree, whether `src/`
equals `htdocs`, daily token consumption, and how defensible the result is in an oral
examination — covering Bolt with vanilla output, Bolt with its React default, and
Lovable or v0. v0 generates Next.js components, which is a dead end on this host without
a static export; Lovable pulls toward Supabase and its own hosting. Both add value where
a backend is needed, and this site has none.

**Recommendation.** Keep Bolt.new, because the assignment names it explicitly as an
acceptable platform, and steer it to plain HTML, CSS and vanilla JavaScript with no
dependencies and no build step. Use Bolt for the one generation the assignment requires
as evidence, and refine by hand afterwards where there is no daily ceiling. Three
languages become three JSON-shaped dictionaries and one switcher that changes both
`textContent` and `document.documentElement.lang`.

Two items were flagged as needing to start immediately in parallel: registering the
InfinityFree account, because certificate issuance is the longest lead time on the
critical path, and finding a second person for the manual testing that T6 requires.

## Output used

The recommendation was accepted in full and became the architecture:

- design decision **D1** in `docs/03_design.md` — no framework, no build step;
- constraints **C2** and **C3** in `docs/01_requirements.md` — PHP-only hosting with no
  Node runtime, and `src/` equal to what is uploaded;
- **NFR-07** — content separated from markup, no build step, no runtime dependency;
- the division of labour between Bolt and the follow-up work, which is what
  `docs/evidence/initial-prompt.md` and the later exchanges record.

## Problems found

The first version of the answer treated this as a question about platform preference.
Re-reading the submission guide showed it is not: the phrase "website files, as uploaded
to htdocs" is a hard constraint on the repository layout, and it is what actually
excludes a bundler. The hosting documentation then confirmed that free hosting has no
Node.js at all. Framing it as a hosting constraint rather than a taste in frameworks is
what made the decision defensible rather than aesthetic.

A second problem: the answer initially implied Bolt was required. It is not — the lecture
says "use any vibe coding platform, including Bolt.New", so Bolt is an example. What *is*
required is naming a platform and giving a project URL, in three places: the submission
form, `vibe_platform` and `vibe_project_url` in `submission.json`, and
`submission/02_Source.txt`.

## Changes made

- The intended stack changed from the tool's React default to vanilla HTML, CSS and JS.
- The prompt for the generation step was rewritten to forbid frameworks explicitly rather
  than merely not ask for them, because a model asked for "a website" produces React.
- InfinityFree registration was moved to the front of the schedule.

## Verification sources

- `TSIS #01 Submission Guide.pdf`, repository structure section: `src/` — "website files,
  as uploaded to htdocs".
- `Lesson 14 - Software Engineering - TSIS 01.pdf`, "Project brief and boundaries" and
  "Vibe coding platform indication" slides.
- InfinityFree support forum, hosting support threads confirming that free hosting
  supports PHP only and has no Node.js runtime.
- Bolt.new pricing and token documentation: 1M tokens a month, 300K daily ceiling on the
  free plan, no rollover.
