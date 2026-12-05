# Content, privacy and ethics

Nothing is written into the site until it appears in the inventory below with an
explicit classification. This document is the source of truth for what the site may
say about its author; `AGENTS.md` instructs any AI agent working on `src/` to take
biographical facts from here and to ask rather than invent when a fact is missing.

## Content inventory (kk, ru, en)

Every item below is authored by the student and translated by him into all three
languages. There is no third-party photograph, icon, certificate scan or external
media item in the site, which is why the "source" column is uniform.

| ID | Section | Item | Source | Owner | kk | ru | en |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CI-01 | intro | Name and one-line self-description | Author | Author | ✓ | ✓ | ✓ |
| CI-02 | intro | Current status: third-year student, KBTU | Author | Author | ✓ | ✓ | ✓ |
| CI-03 | education | KBTU, Information Systems | Author | Author | ✓ | ✓ | ✓ |
| CI-04 | education | School named after M. Aubakirov | Author | Author | ✓ | ✓ | ✓ |
| CI-05 | subjects | Completed subjects, grouped by theme, course codes as on the transcript | Author, from his own KBTU record | Author | ✓ | ✓ | ✓ |
| CI-06 | subjects | Subjects currently in progress, labelled as in progress | Author, from his own KBTU record | Author | ✓ | ✓ | ✓ |
| CI-07 | activities | ICPC 2024, third degree diploma | Author | Author | ✓ | ✓ | ✓ |
| CI-08 | activities | SDU hackathon 2024, third place | Author | Author | ✓ | ✓ | ✓ |
| CI-09 | activities | Member of the Tumar orchestra, dombyra player, performs at university events | Author | Author | ✓ | ✓ | ✓ |
| CI-10 | projects | Smart Wardrobe, own project | Author | Author | ✓ | ✓ | ✓ |
| CI-11 | projects | University coursework projects, described in general terms | Author | Author | ✓ | ✓ | ✓ |
| CI-12 | plans | Interest in backend and machine learning; intention to enter a Master's programme | Author | Author | ✓ | ✓ | ✓ |
| CI-13 | contact | University email address | Author | Author | ✓ | ✓ | ✓ |
| CI-14 | contact | GitHub profile link | Author | Author | ✓ | ✓ | ✓ |
| CI-15 | privacy | Privacy statement | Author | Author | ✓ | ✓ | ✓ |
| CI-16 | all | Navigation labels, buttons, page title and meta description | Author | Author | ✓ | ✓ | ✓ |

**No images.** The author chose not to publish a photograph. The site therefore ships
no raster images at all, and the only graphics are SVG shapes drawn for this project.
This removes a whole class of copyright and likeness questions, and it is also why the
"every image has alt text" criterion (AC-08) is verified as *vacuously true but
enforced*: the check runs and must keep passing if an image is ever added.

## Public / private / omitted

| Detail | Classification | Reasoning |
| --- | --- | --- |
| Full name | **public** | The site is a professional identity page; the name is its point |
| University, faculty, major, year of study | **public** | Required content; verifiable and not sensitive |
| Previous high school: name, district and region | **public** | Required content; it locates a school he left years ago, not where he lives now |
| Course codes and subject names | **public** | Factual record of study; no performance data attached |
| Competition results (ICPC, SDU hackathon) | **public** | Achievements the author chose to publish |
| Orchestra membership and instrument | **public** | A public-facing activity performed at public events |
| Project names and public repository links | **public** | Only links that are already public and load over HTTPS |
| University email | **public** | An institutional address, intended for contact |
| GitHub profile | **public** | Already a public profile |
| **Academic grades, GPA, transcript** | **omitted** | Explicitly forbidden by the assignment; no number, band or ranking appears anywhere |
| **Student ID on the website** | **omitted** | Required in `submission.json` and the submission form, but it has no place in the site copy |
| **Phone number** | **omitted** | Explicitly forbidden; the email covers contact |
| **Current home address, dormitory or city district** | **omitted** | Explicitly forbidden; the site publishes no indication of where the author currently lives |
| **Date of birth** | **omitted** | Not required by any task, and a common identity-verification answer |
| **Scans of diplomas and certificates** | **omitted** | Explicitly forbidden; achievements are stated in text, not as documents |
| **Personal photographs** | **omitted** | The author's choice; see above |
| **Family members and personal relationships** | **omitted** | Not the author's data to publish |
| **Hosting, GitHub and email credentials** | **omitted** | Never in the site, the repository or its history |

The rule applied throughout: a detail is published only if it is both required by the
brief and harmless if it is still online in ten years.

One distinction is worth stating, because the two look similar. The school's location
(Alakol district, Zhetysu region) **is** published: it is ordinary biographical context,
it describes a place the author left before university, and the school's name already
implies it. Where the author lives **now** is not published at any precision, because
that is the detail an address-based attack or an unwanted visitor would need. Past
location is biography; present location is exposure.

## Permissions

No other identifiable person appears in the site — no name, no photograph, no quotation,
no private detail. No permission was therefore needed from anyone, and none was sought.

Two near-misses were handled deliberately:

- **The Tumar orchestra.** The site states the author's own membership and his own
  instrument. It names no other member and shows no group photograph, so it publishes
  nothing about anyone else.
- **Team competitions.** ICPC and the SDU hackathon are team events. The site reports
  only the author's own participation and result; teammates are not named, because
  their results are theirs to publish.

If a photograph containing another person is ever added, written permission must be
recorded in this section first, and the image must be listed in `LICENSES.md` in the
same commit.

## Risk assessment: oversharing, copyright, false claims, bias, account security

### Oversharing

*Risk.* A personal page grows by accretion — a district, a birthday, a dormitory
building — until it answers most of the security questions of a password reset.

*Assessment.* Medium likelihood, high impact, because the repository is public and
permanent. *Mitigation.* The classification table above is a closed list: anything not
on it is not published. Location is published no finer than the country. No date of
birth, no identifiers, no documents.

### Copyright

*Risk.* Reusing a photograph, icon set, font or code snippet without the right to
publish it.

*Assessment.* Low likelihood by construction, because the project ships no third-party
asset at all: no framework, no library, no CDN, no web font, no stock image.
*Mitigation.* `LICENSES.md` records every reused item, including the course template
and the author's own work, and `AGENTS.md` requires any addition to be licensed in the
same commit that introduces it.

### False claims

*Risk.* The highest-probability ethical failure in this project. Generated marketing
prose inflates a third-degree diploma into "award-winning", a coursework exercise into
a "production system", and an in-progress course into a completed one.

*Assessment.* High likelihood without controls, high impact — the brief makes the
student responsible for every claim, and a demonstrable exaggeration is worse than a
modest truth. *Mitigation.* Three controls. First, achievements are stated with their
exact rank and year as the author reported them. Second, subjects currently being
studied are labelled as in progress and are never mixed with completed ones. Third,
every superlative generated by an AI tool was removed in review; the AI review log in
`docs/05_ai_review.md` records this as a corrected suggestion rather than silently
fixing it.

### Bias in generated text

*Risk.* An English-first model produces three "translations" that read as English with
Kazakh and Russian vocabulary: anglicised word order, calqued idioms, and a register
that is confident in English and oddly boastful in Kazakh. It can also flatten a
Kazakh cultural item — the dombyra and the orchestra — into a generic "music hobby".

*Assessment.* High likelihood, medium impact. *Mitigation.* The author reads all three
languages and reviewed every string himself, as the brief requires. Kazakh and Russian
were written as their own text rather than rendered from the English, and culturally
specific terms are kept specific. Untranslated or misleading text counts as an
incomplete requirement, so this is also covered by tests against AC-02 and AC-12.

### Account security

*Risk.* A public repository leaking a credential: FTP details for the hosting account,
a GitHub token, or an email password, including in the commit history where it survives
deletion from the working tree.

*Assessment.* Low likelihood, very high impact — a leaked FTP credential means someone
else can replace the site. *Mitigation.* No credential is ever written to a file in this
repository. The hosting account uses its own password, not one reused from email or
GitHub. Deployment is done manually through the control panel, so no CI secret exists.
The history is scanned before the release tag, and the result is recorded in
`docs/04_testing.md` under the security review. `has_auth` is `false`, so the site holds
no user accounts and there is nothing on it to break into.

## Contact method

**Published:** the university email address `ak_myktybek@kbtu.kz` and the public GitHub
profile `github.com/Aksunkar7`.

Why this and nothing else:

- An institutional address is the appropriate professional channel, is already
  semi-public, and can be abandoned without losing a personal mailbox.
- **No contact form.** A form would collect a visitor's name and message, which the
  privacy statement would then have to disclose and the site would have to protect;
  on free hosting `mail()` is unreliable anyway. A mail link achieves the same goal
  and collects nothing (this is exclusion E2 in `docs/01_requirements.md`).
- **No phone number, no messenger handle, no address.**

*Accepted trade-off.* A plain-text address can be harvested by spam crawlers. The
alternative — assembling the address in JavaScript — would hide it from visitors with
JavaScript disabled and from some assistive technology, which trades an accessibility
requirement (NFR-03) for a nuisance. The address is therefore published in plain text
and the spam risk is accepted and recorded here rather than mitigated.

**What the site stores about visitors:** the chosen interface language, in
`localStorage`, on the visitor's own device. No cookie, no analytics, no third-party
request, no server-side log beyond what the hosting provider keeps by default. This is
what the `privacy` section states, in all three languages.
