# Project memory

## Product intent & audience

- Trilingual (kk/ru/en) personal website for Myktybek Aksungkar, third-year Information Systems student at KBTU, Almaty.
- Graded assignment with strict automated checks; deployed on Apache shared hosting (PHP, no Node.js). Source files = uploaded files, no build step.
- Audience: the student himself (reads all three languages and rejects calqued phrasing), the grader, and general visitors.

## Brand personality & voice

- Professional, factual, restrained; no promotional adjectives ("award-winning", "expert"), no inflated ranks or overstated coursework.
- Kazakh and Russian written as natural native text, not word-for-word from English; terminology kept consistent across the three languages.
- Sensitive to framing: in-progress coursework must be labeled clearly as in progress (autumn 2026), never as completed.

## Visual design & UX direction

- Typography-led, restrained design using `system-ui` font stack; no web fonts, no Tailwind, no CDNs.
- Sticky header with anchor links to 8 sections + language buttons; collapses into a mobile menu below 760 px.
- Semantic landmarks (header/nav/main/section/footer), single `h1`, ordered heading levels, visible keyboard focus, ≥44 px tap targets, ≥4.5:1 contrast.
- Animation only as short transitions; respect `prefers-reduced-motion`.
- Inline SVG only (no raster images, no photographs); every `img` needs non-empty alt.
- Must avoid horizontal scroll at 375 px; HTTPS-only links.

## Decisions, constraints & rationale

- Exact file layout: `index.html`, `404.html`, `assets/css/style.css`, `assets/js/dict.js`, `assets/js/i18n.js`, `assets/js/menu.js` — plain HTML/CSS/vanilla JS only (hosting has no Node runtime; no build step possible).
- No text in markup: all visible strings via `<span data-i18n="key">`, defined in `dict.js` as three objects `kk`/`ru`/`en` sharing one key space; English may be inlined as no-JS default.
- Required test IDs: `lang-kk`/`lang-ru`/`lang-en` (same in desktop and mobile states), `menu` on the toggle.
- Sections (`data-section`): intro, education, subjects, activities, projects, plans, contact, privacy.
- Language switching must set `document.documentElement.lang`, update `<title>` and meta description, preserve scroll position, persist to `localStorage["lang"]`; on load fall back to `navigator.language` mapping, then `en`.
- Implementation conventions in the built code: `data-lang-btn` attributes + `[data-i18n]` querying, `SiteI18n`/`SiteMenu` globals, `#menu-toggle`/`#site-menu` ids, `aria-pressed` on lang buttons, Escape closes menu.
- Contact limited to email (ak_myktybek@kbtu.kz) and GitHub (https://github.com/Aksunkar7); no phone/address/form; privacy section states only the language choice is stored locally.

## Open questions & assumptions

- 404 page serves via Apache server rule (`ErrorDocument`); assumed the student can configure `.htaccess`.
- Assumed "menu" testid lives on the toggle button (`#menu-toggle`) — matches "menu toggle" wording.
- Whether the grader checks `data-testid` attributes vs. the implementation's `data-lang-btn` attributes on language buttons needs verification (both may need to coexist).