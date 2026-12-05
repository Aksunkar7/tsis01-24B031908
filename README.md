# TSIS #01 personal website

Trilingual personal website (Kazakh, Russian, English) built as a documented
vibe-coding workflow for the Software Engineering course at KBTU.

## Student

| | |
| --- | --- |
| Name | Myktybek Aksungkar |
| Student ID | 24B031908 |
| Group | Tue, 13 - 16 |
| Course | Software Engineering, TSIS #01 |

## Links

| | |
| --- | --- |
| Live site | https://24b031908.freedev.app |
| Repository | https://github.com/Aksunkar7/tsis01-24B031908 |
| Vibe-coding platform | Bolt.new |
| Release | `v1.0` |

## Scope

A single-page personal site presenting education, completed subjects,
activities, projects, plans, contact details and a privacy statement, in three
languages, usable on desktop and mobile.

**In scope:** eight marked content sections, full kk/ru/en translations,
client-side language switching that updates `<html lang>`, responsive layout
from 320 px to 1920 px, static deployment to InfinityFree over HTTPS.

**Out of scope and why:** authentication (no credit for a cosmetic login, and
free hosting cannot back a real one), server-side forms, analytics, any
database. The reasoning is in `docs/01_requirements.md`.

## How to run

The site is plain HTML, CSS and JavaScript. There is no build step and no
dependency to install, so `src/` is exactly what is uploaded to `htdocs`.

```bash
# local preview
cd src
python3 -m http.server 8000
# then open http://localhost:8000
```

```bash
# deploy
# upload the full contents of src/ into htdocs/ on InfinityFree
# via the control panel File Manager or over FTP
```

To check the language dictionaries are complete:

```bash
node tools/check-i18n.js     # fails if any key is missing from kk, ru or en
```

## Repository map

| Path | What is in it |
| --- | --- |
| `src/` | The website, exactly as uploaded to `htdocs` |
| `docs/01_requirements.md` | Audience, goals, scope, constraints, risks, backlog |
| `docs/02_content_privacy.md` | Content inventory, public/private/omitted, risk assessment |
| `docs/03_design.md` | Architecture, navigation, language switching, design decisions |
| `docs/04_testing.md` | Automated and manual testing, security review |
| `docs/05_ai_review.md` | Agentic code review and the decisions taken on it |
| `docs/06_deployment.md` | Launch evidence |
| `docs/07_reflection.md` | Reflection, 400-600 words |
| `docs/08_checkpoints.md` | Supervision checkpoints |
| `docs/requirements.csv` | FR, NFR, US and AC with stable IDs |
| `docs/tests.csv` | Traceability: every AC mapped to an executed test |
| `docs/diagrams/` | Sitemap, wireframes, sequence and class diagrams, editable sources |
| `docs/evidence/` | Screenshots, the exact initial prompt, the first usable output |
| `ai/` | Preserved AI exchanges, one file each |
| `submission/` | The five submission files |
| `AGENTS.md` | Instructions for AI agents working in this repository |
| `LICENSES.md` | Source, owner and licence of everything reused |

## Acceptance criteria

The twelve acceptance criteria are defined in `docs/requirements.csv` (rows
`AC-01` to `AC-12`) and each is mapped to at least one executed test in
`docs/tests.csv`.

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.

> In submission.json, `group` must be exactly one of: `Tue, 13 - 16`, `Tue, 16 - 19`, `Thu, 14 - 17`.
