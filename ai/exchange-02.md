---
id: 2
date: 2026-12-05
tool: Bolt.new
model: Bolt Standard agent (the free tier does not display the underlying model name)
stage: implementation
---
## Prompt summary

The single generation step required by T4: produce the first working version of the site
from the requirements and the design. The prompt was written only after
`docs/01_requirements.md` and `docs/03_design.md` were finished, so that it could carry
the constraints, the file layout, the mandatory markers, the exact content and the twelve
acceptance criteria instead of a vague description. This is the context-engineering
practice T7 asks for, and the prompt itself is the evidence of it.

## Exact prompt

The prompt is 855 words and is stored verbatim at
[`docs/evidence/initial-prompt.md`](../docs/evidence/initial-prompt.md). It is reproduced
there rather than here so that one copy exists and cannot drift. Its sections are:

1. **Hard constraints** — plain HTML, CSS and vanilla JavaScript; no React, Vue, Svelte,
   Vite, bundler, npm package, CDN link or web font; Apache shared hosting with no
   Node.js runtime; no build step; the exact six-file layout; no text content in the
   markup.
2. **Required markers** — the three `data-testid` language buttons, `data-testid="menu"`,
   `document.documentElement.lang` following the choice, the eight `data-section` values,
   charset, viewport, a meaningful title, non-empty `alt`, no horizontal scroll at 375 px,
   no `http://` anywhere.
3. **Behaviour** — `localStorage` then `navigator.language` then English; scroll position
   preserved; sticky header collapsing below 760 px; semantic landmarks, visible focus,
   44 px tap targets, 4.5:1 contrast, `prefers-reduced-motion`.
4. **Content** — every fact given exactly, with an explicit instruction to invent nothing,
   add no superlatives such as "award-winning" or "expert", and label the autumn 2026
   courses as in progress rather than completed.
5. **Languages** — complete Kazakh, Russian and English for body copy, navigation labels,
   buttons, title and meta description, written as natural text rather than word-for-word
   from the English.
6. **Done means** — all twelve acceptance criteria, listed by ID.

## Complete response

The complete, unedited output is preserved at
[`docs/evidence/first-output/`](../docs/evidence/first-output/) — six site files plus the
tool's own leftovers. Summarised:

- `index.html`, 182 lines: semantic landmarks, a skip link, a sticky header, the three
  language buttons with the required `data-testid` values, a mobile toggle marked
  `menu`, eight `<section>` elements with the required `data-section` values, and every
  visible string wrapped in `<span data-i18n="key">`.
- `404.html`: an error page reusing the same stylesheet and scripts.
- `assets/css/style.css`, 389 lines: mobile-first, custom properties, a single breakpoint
  at 759 px, a `prefers-reduced-motion` block, `:focus-visible` outlines, 44 px minimum
  tap targets.
- `assets/js/dict.js`: three objects `kk`, `ru`, `en` sharing one key space.
- `assets/js/i18n.js`: resolve from `localStorage`, then `navigator.language`, then
  English; apply to every `[data-i18n]` node; set `documentElement.lang`, the title, the
  meta description and `aria-pressed`; persist the choice.
- `assets/js/menu.js`: toggle, close on anchor click, close on Escape.

The tool also reported running its own marker check, and stated that it had removed a
favicon because the SVG namespace in its data URI contained the string `http://`.

Its own notes file, `.bolt/memory.md`, is preserved as well. It records one open
question: whether the grader checks `data-testid` or the implementation's own
`data-lang-btn` attribute, so the tool kept both. That judgement was correct.

## Output used

The six files were taken as the basis of `src/` and kept structurally intact. The
architecture the design document specified — one key space, markup without copy, a single
switcher, no dependency — survived the generation unchanged, which is the main thing the
long prompt bought.

## Problems found

Eight defects, listed in full in `docs/04_testing.md`. The serious one:

**The Kazakh text named the wrong university.** It rendered KBTU as "ҚазҰТУ" and expanded
it as "Қазақ-Британ техникалық университеті". ҚазҰТУ is the Kazakh National Technical
University — a different institution entirely. This is exactly the failure mode the
prompt had tried to forbid ("use these facts exactly, invent nothing") and exactly the
one the privacy and ethics risk assessment had predicted under "bias in generated text":
a model writing a minority language plausibly rather than correctly. A reader who does
not know Kazakh could not have caught it.

Also found: a duplicated "In progress" heading; four dictionary keys defined and never
used; the 404 page taking its `<title>` from the home page and lacking a language
switcher; a stray space before the colon in the contact lines.

The generation ran out of the free daily token allowance in its first chat and had to be
restarted in a new one, which is why the project carries a Vite scaffold leftover
(`package-lock.json`) in the raw output.

## Changes made

All eight defects were corrected by hand in commit `21d5c54`, documented individually in
`docs/04_testing.md`, and re-verified by the three scripts in `tools/`. No further
generation was requested: the remaining work was correction, not creation.

## Verification sources

- The university's own naming, cross-checked against independent registries, confirming
  "Қазақстан-Британ техникалық университеті" and the abbreviation ҚБТУ.
- `docs/02_content_privacy.md`, the content inventory, as the single source of
  permitted biographical facts.
- `tools/check-markers.js` and `tools/check-i18n.js`, run against the output.
