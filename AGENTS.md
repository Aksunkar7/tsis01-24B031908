# Agent instructions

Instructions for any AI coding agent working in this repository. Read this
before changing anything under `src/`.

## Scope

This repository holds one trilingual static personal website and the
engineering evidence for it. Agents may work on `src/` and on the documents in
`docs/`. Agents must not invent facts about the student: all biographical
content comes from `docs/02_content_privacy.md`, which records what is approved
for publication. If a fact is not there, ask instead of writing it.

## Commands

```bash
cd src && python3 -m http.server 8000   # local preview
node tools/check-i18n.js                # all three dictionaries share one key space
node tools/check-markers.js             # required data-testid and data-section markers present
```

There is no package manager, no bundler and no build step. Do not add one.
`src/` must stay byte-for-byte what is uploaded to `htdocs` on InfinityFree.

## Conventions

- **No dependencies.** No npm packages at runtime, no CDN links, no web fonts.
  The hosting is Apache with PHP only and no Node.js runtime.
- **The dictionary is the only place a string is edited.** Every translatable string is a
  `<span data-i18n="key">` and its text lives in `src/assets/js/dict.js`. The English text
  is also inlined in the markup as the no-JavaScript default; it is a mirror of the `en`
  dictionary, never an independent copy, and `tools/check-i18n.js` fails if the two
  disagree.
- **One key space.** A key added to one language must be added to all three.
  `kk`, `ru` and `en` are all mandatory; no key may be left untranslated.
- **Markers are contractual.** These are checked by an automated browser script
  and must never be renamed or removed:
  - language buttons: `data-testid="lang-kk"`, `lang-ru`, `lang-en`
  - mobile menu button: `data-testid="menu"`
  - sections: `data-section` with the values `intro`, `education`, `subjects`,
    `activities`, `projects`, `plans`, `contact`, `privacy`
- **Switching language sets `document.documentElement.lang`** to `kk`, `ru` or
  `en`. Changing the text without changing the attribute is a defect.
- **Semantic HTML.** Landmarks (`header`, `nav`, `main`, `section`, `footer`),
  one `h1`, ordered heading levels. Every `img` needs a non-empty `alt`.
- **Mobile first CSS.** The layout must not scroll horizontally at 375 px.
- **HTTPS only.** No `http://` URL anywhere, including assets and examples.
- **Nothing private.** No phone number, home address, grades, documents or
  private photos, in the files or in the commit history.
- Commit messages state what changed and why, in English, one logical change
  per commit.

## Acceptance criteria

Work is complete only when all twelve criteria in `docs/requirements.csv`
(`AC-01` to `AC-12`) pass against the deployed HTTPS URL, not only locally.
In short:

| | |
| --- | --- |
| AC-01, AC-02 | Every language renders fully; `<html lang>` follows the choice; Kazakh characters are correct |
| AC-03, AC-04 | Education reachable in one click; KBTU, major and previous school all present |
| AC-05, AC-06 | No horizontal scroll at 375 px; the menu button opens the language controls |
| AC-07, AC-08 | Keyboard reaches every control with a visible focus ring; every image has alt text |
| AC-09, AC-10 | Contact works and exposes no private identifier; the privacy section says what is stored |
| AC-11, AC-12 | Every external link resolves over HTTPS; project text is translated in all three languages |

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
