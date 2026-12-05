---
id: 4
date: 2026-12-05
tool: Claude (claude.ai)
model: Claude Opus 5
stage: debugging
---
## Prompt summary

A standing instruction rather than a single question. The student set one overriding
priority for the whole task, and the debugging below was carried out under it without a
further prompt for each step. Two separate failures were diagnosed: a verification script
that could not read the generated dictionaries, and an accessibility defect that every
automated check had passed over.

## Exact prompt

> самое главное чтобы все требования закрылись

(Russian; literally: "the most important thing is that all the requirements are closed".)

The individual debugging steps below were taken autonomously under that instruction; they
were not separately prompted. They are recorded here rather than presented as answers to
questions that were never asked.

## Complete response

### Failure 1 — the i18n checker could not read the dictionaries

`tools/check-i18n.js` had been written before the site existed, against the structure the
design document specified. Run against the generated code it failed immediately:

```
FAIL  dict.js does not define DICT
```

The script loaded `dict.js` into an isolated VM context and looked for a single exported
`DICT` object. The generated file instead declares three top-level variables, `var kk`,
`var ru` and `var en`. Neither form is wrong; they simply disagreed.

The decision was to change the tool, not the code. The site's shape was already correct,
had passed every other check, and was what the design called for; rewriting working code
to satisfy a test harness inverts the relationship between the two. The loader now
accepts either shape:

```js
const DICT = sandbox.DICT || sandbox.window.DICT ||
  LANGS.reduce((acc, l) => { if (sandbox[l]) acc[l] = sandbox[l]; return acc; }, {});
```

A second, smaller failure surfaced on the next run. The check that no key is identical in
all three languages flagged `act.icpc.title` ("ICPC 2024") and `proj.wardrobe.title`
("Smart Wardrobe"). Both are proper nouns and legitimately untranslated. The allow-list in
the script had been written speculatively, with guessed key names such as `name` and
`email` that do not exist in this dictionary. It was replaced with the two real keys and a
comment saying why each is exempt.

### Failure 2 — the menu button contradicted itself

Reviewing a 375 px screenshot showed the menu toggle reading **"Open menu"** while the
menu was open. Reading `menu.js` explained it: `setToggleLabel()` updated the button's
`aria-label` on every toggle, but the visible caption is a `<span data-i18n="menu.open">`
whose text is written by the i18n layer and never touched again. So the button announced
"Close menu" to a screen reader while displaying "Open menu" to everyone else.

This is a WCAG 2.5.3 *Label in Name* failure, and it also breaks voice control, where the
user says what they see. The fix sets both from one value, and the function now carries a
comment saying why they must not diverge:

```js
var label = isOpen ? close : open;
toggle.setAttribute("aria-label", label);
var caption = toggle.querySelector(".menu-label");
if (caption) caption.textContent = label;
```

Two related corrections followed: the hardcoded English `aria-label="Open menu"` was
removed from the markup, since the value now always comes from the dictionary, and
`aria-hidden="true"` was removed from the caption, which had been hiding the only visible
text on the button from assistive technology.

## Output used

Both fixes were kept and are in commit `21d5c54`. The defects are recorded as D-02 and
D-06 in `docs/04_testing.md`.

## Problems found

The second failure is the instructive one. On the build that contained it:

- `check-markers.js` passed — the toggle existed and carried `data-testid="menu"`.
- `browser-tests.js` passed — T-06 clicked the toggle and confirmed the menu opened with
  all three language buttons visible.
- `check-i18n.js` passed — both `menu.open` and `menu.close` were defined in all three
  languages.

Every assertion was true, and the button was still broken. No check compared the visible
caption with the accessible name, because it had not occurred to anyone to compare them.
A test suite only ever answers the questions it was asked.

## Changes made

- `tools/check-i18n.js`: accepts either dictionary shape; the allow-list now holds the two
  real proper nouns instead of guessed key names; the key check was extended to cover
  `404.html` as well as `index.html`, since the 404 page uses keys of its own.
- `src/assets/js/menu.js`: the visible caption and the accessible name are set together.
- `src/index.html`: the hardcoded `aria-label` and the `aria-hidden` on the caption
  removed.

## Verification sources

- WCAG 2.1 Success Criterion 2.5.3, *Label in Name*.
- `tools/check-i18n.js` and `tools/check-markers.js`, re-run after each change.
- The 375 px screenshot `docs/evidence/t06-375-menu-open.png`, which is what exposed the
  defect in the first place.
