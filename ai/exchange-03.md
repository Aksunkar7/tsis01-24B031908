---
id: 3
date: 2026-12-05
tool: Claude (claude.ai)
model: Claude Opus 5
stage: refactoring
---
## Prompt summary

Reporting the factual error in the generated Kazakh text and handing over the exported
project so the generated output could be turned into the release. The refactoring step:
taking a working but flawed first version and making it correct, without regenerating it.

## Exact prompt

> там на казахском варианте Казуту написано должен быть ҚБТУ
>
> ссылку еще не взял я не мог превью в болте загрузить он предложил открыть html file from zip

(Russian; literally: "in the Kazakh version it says KazNTU, it should be ҚБТУ" and
"I haven't got the link yet, I couldn't load the preview in Bolt, it offered to open the
html file from the zip".) The exported project archive was attached.

## Complete response

The assistant confirmed the error was factual rather than cosmetic: ҚазҰТУ is the Kazakh
National Technical University — Satbayev University — and not KBTU, so the generated text
named a different institution. It checked the university's official Kazakh name against
independent sources, which give "Қазақстан-Британ техникалық университеті" with the
abbreviation ҚБТУ, and noted that the generated expansion "Қазақ-Британ" was also wrong.

It then preserved the archive untouched at `docs/evidence/first-output/`, because T4
requires the first usable output as evidence and evidence is not edited, and built `src/`
as a separate, corrected copy. Six corrections were applied:

1. ҚазҰТУ → ҚБТУ, and "Қазақ-Британ" → "Қазақстан-Британ" in the Kazakh dictionary.
2. Removed the duplicated "In progress, autumn 2026" heading, which rendered both as a
   badge and as a heading.
3. Removed four dictionary keys defined in all three languages and never used.
4. Gave pages their own metadata: the switcher always wrote `meta.title`, so the 404 page
   carried the home page's title. A page may now declare `data-title-key` and
   `data-desc-key`; the home page keeps the defaults.
5. Added the language switcher to the 404 page, with the same `data-testid` values.
6. Fixed the contact lines, where a flex `gap` had turned the colon into its own flex
   item and rendered "Email : address".

Both verification scripts were then run; `check-markers.js` passed 18 of 18, and
`check-i18n.js` had to be adapted first, which is the subject of exchange 4.

## Output used

All six corrections were kept and committed as `21d5c54`, with a commit message listing
each defect. The corrected `src/` is the release; `docs/evidence/first-output/` remains
the untouched generated version, so the difference between them is auditable.

## Problems found

The important one is not in the code. The error was caught by the student, who studies at
the university in question and reads Kazakh. No automated check could have found it: the
string was well-formed Kazakh, correctly spelled, grammatically natural and in the right
place. It was simply about a different university.

This is the concrete form of the risk recorded in `docs/02_content_privacy.md` under
"bias in generated text", and it is the reason that document requires the author to review
all three languages personally rather than trusting the generation. Every automated check
in this project passed on the build that contained it.

## Changes made

- Six corrections in `src/`, listed above and in `docs/04_testing.md` as D-01 and D-03 to
  D-07.
- `docs/02_content_privacy.md` was amended in the same session: it had claimed that no
  location finer than the country is published, which stopped being true once the school's
  district and region were added. The section now distinguishes past location, which is
  biography and is published, from present location, which is exposure and is not.

## Verification sources

- Independent registries and encyclopaedic entries for the university's Kazakh name.
- The student himself, as a native speaker and a student of that university.
- `tools/check-markers.js`, `tools/check-i18n.js` re-run after every correction.
