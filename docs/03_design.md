# Design

## Sitemap and wireframes

| Artefact | File | Format |
| --- | --- | --- |
| Sitemap | `docs/diagrams/sitemap.mmd` | Mermaid, editable |
| Desktop wireframe, low fidelity | `docs/diagrams/wireframe-desktop.svg` | SVG, editable |
| Mobile wireframe, low fidelity, menu closed and open | `docs/diagrams/wireframe-mobile.svg` | SVG, editable |

The sitemap is deliberately shallow. The whole site is one document with eight anchored
sections, because the content of a student page is short enough to read in one pass and a
single document removes an entire class of defects: a visitor cannot end up on a page where
the language switch is missing, and there is no state to carry between page loads.

The mobile wireframe is drawn at 375 px because that is the width the automated check uses.
It shows the menu in both states, since the collapsed state is where the required
`data-testid="menu"` marker lives.

## UML diagrams

| Diagram | File | Kind | What it answers |
| --- | --- | --- | --- |
| Language switching | `docs/diagrams/sequence-language-switch.mmd` | Sequence | How `lang`, the dictionaries and `localStorage` interact on load and on a click |
| Runtime structure of `src/` | `docs/diagrams/class-structure.mmd` | Class | Which modules exist, what each owns, and which direction the dependencies run |

Both are Mermaid source, so they render on GitHub and stay editable, as the submission guide
requires. The sequence diagram covers the riskiest behaviour in the project (the one the
grading script exercises); the class diagram shows that presentation, content and behaviour
are separated, which is what NFR-07 claims.

## Architecture and page structure

```
src/
  index.html        semantic shell: header, nav, main, eight <section>, footer
  404.html          graceful failure page, keeps the chosen language
  assets/
    css/style.css   mobile-first, single stylesheet, no preprocessor
    js/dict.js      three dictionaries, one key space
    js/i18n.js      switcher: resolve, apply, persist
    js/menu.js      mobile menu open/close
    img/            own photographs only, every one with alt text
```

Three layers, one direction of dependency:

1. **Content** — `dict.js`. Plain data. Three objects sharing one key space, so a missing
   translation is a missing key and can be found by a script rather than by reading.
2. **Presentation** — `style.css`. Mobile-first; the only breakpoints are the ones the
   layout actually needs. No class names are generated, so the markup stays readable.
3. **Behaviour** — `i18n.js`, `menu.js`. Each touches the DOM through one entry point.

Markup carries no copy that is maintained there. Every translatable node is
`<span data-i18n="key">`, and the switcher fills it from the dictionary, which is the
single place a string is edited. The English text is also present inline in `index.html`
as the no-JavaScript default (design decision D3), so a visitor without JavaScript reads
the page in English and loses only the ability to switch language. The two copies are
identical and `tools/check-i18n.js` asserts that they stay identical, so the inline text
cannot drift away from the dictionary.

The eight `data-section` markers sit on the `<section>` elements themselves, not on wrappers,
so the grading script finds them whatever the styling does later.

## Navigation

- A sticky header holds the section anchors and the three language buttons at every scroll
  position, which satisfies NFR-02 — the switch is one interaction away from anywhere.
- Below 760 px the anchors and the language buttons collapse into a menu whose button is
  marked `data-testid="menu"`. The language buttons keep the same `data-testid` values in
  both states, so one selector works for the script on desktop and mobile.
- Anchors use native fragment links, so the back button works and a deep link to
  `#projects` is shareable.
- Tap targets are at least 44 px; focus is never removed, only restyled (NFR-03).

## Language switching

Mechanism, in the order the sequence diagram shows:

1. On load the switcher reads `localStorage["lang"]`.
2. If nothing is stored, it maps `navigator.language` onto the supported set and falls back
   to `en` when there is no match — so an international reviewer (audience A1) gets a
   readable page by default.
3. It sets `document.documentElement.lang`, then fills every `[data-i18n]` node, the
   `<title>`, the `<meta name="description">` and the `aria-pressed` state of the buttons.
4. A click repeats step 3 for the chosen language and writes the choice to `localStorage`.

Scroll position is untouched, so a visitor reading the projects section in English stays in
the projects section in Kazakh. Losing position was the specific failure the brief warns
about ("without becoming lost").

## Storage

| What | Where | Why | Privacy consequence |
| --- | --- | --- | --- |
| Chosen language | `localStorage["lang"]`, one key | Survives reload, needs no server, no cookie banner | Stays on the visitor's device; never transmitted |
| Content | `dict.js` in the repository | Auditable, translatable, diffable | No personal data of visitors is stored at all |
| Visitor data | nowhere | There is no form and no analytics | The privacy section can honestly say the site collects nothing |

This is the whole storage design. It is short on purpose: every additional store would be
something the privacy statement must disclose.

## Design decisions and trade-offs

### D1 — No framework and no build step

**Context.** InfinityFree free hosting serves static files and PHP only; it has no Node.js
runtime. The submission guide defines `src/` as "website files, as uploaded to htdocs".

**Options.** (a) Vite + React, upload the built `dist/`. (b) Plain HTML, CSS and JavaScript.

**Decision.** (b).

**Trade-off accepted.** React would have given component reuse and a familiar state model.
Giving that up costs some repetition in the markup. In exchange: `src/` is byte-for-byte
what is on the server, so the reviewer reads the same code the browser runs; there is no
bundler configuration to defend in the viva; there are zero dependencies to audit, which is
what T4's "remove unnecessary packages" asks for; and the free vibe-coding token budget is
not spent on scaffolding. For a page of this size the framework would have cost more than it
returned.

### D2 — One page with anchored sections, not eight separate pages

**Context.** The brief lists eight content areas and says a visitor must be able to switch
language from every main page without becoming lost.

**Options.** (a) Eight HTML files. (b) One file with eight `<section>` elements.

**Decision.** (b).

**Trade-off accepted.** Separate pages would give shorter documents and per-page `<title>`
values that are better for search engines. Against that: eight files means the header,
switcher and dictionaries are duplicated eight times, and every one of them is a place the
language switch can be forgotten — exactly the defect the brief calls out. One document also
makes "no horizontal scroll at 375 px" a single thing to verify instead of eight. The SEO
loss is acceptable for a page whose audience arrives by direct link, not by search.

### D3 — Runtime dictionaries, not three translated HTML files

**Context.** Three complete language versions are required, including navigation labels,
buttons and metadata.

**Options.** (a) `index.kk.html`, `index.ru.html`, `index.en.html`. (b) One document plus
three JSON-shaped dictionaries applied at runtime.

**Decision.** (b).

**Trade-off accepted.** Static per-language files would work without JavaScript and would be
indexed separately. But they triple the markup, and a structural fix then has to be applied
three times — the classic way translations drift apart, which is what "use consistent
structure and terminology across translations" is guarding against. With one key space, a
missing translation is a missing key and a five-line script can prove all three dictionaries
are complete. The no-JavaScript case is handled by serving the English content in the markup
as the default and having the switcher replace it.

### D4 — `localStorage`, not a URL parameter or a cookie

**Context.** FR-10 asks the chosen language to survive a reload.

**Options.** (a) `?lang=ru` in the URL. (b) A cookie. (c) `localStorage`.

**Decision.** (c).

**Trade-off accepted.** A URL parameter would make a language-specific link shareable, which
`localStorage` cannot do. A cookie would be sent to the server on every request and would
drag the site into cookie-notice territory for no benefit. `localStorage` keeps the choice on
the device, sends nothing anywhere, and lets the privacy section stay one honest paragraph.
The lost share-a-language-link feature is recorded as a known limitation rather than hidden.

## Reused components

The design target is zero third-party runtime code, which is why the dependency list is
empty. What is reused, and under what terms, is recorded in `LICENSES.md`:

- the course-supplied repository template (`tsis01-template.zip`), used for the required
  directory structure;
- the author's own photographs, which he owns;
- a system font stack (`system-ui`), which ships no font file and reuses nothing.

Icons, if any are added in iteration 2, will be drawn inline as SVG rather than pulled from
an icon set, so that no attribution obligation is created. Any exception to this is to be
added to `LICENSES.md` in the same commit that introduces it, never afterwards.
