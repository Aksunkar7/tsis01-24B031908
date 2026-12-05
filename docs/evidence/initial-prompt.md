# T4 — exact initial prompt

This is the verbatim text pasted into Bolt.new to generate the first version of the
site. It was written after `docs/01_requirements.md` and `docs/03_design.md` were
complete, so that the prompt carries the requirements, the constraints and the target
file layout rather than a vague description — the context-engineering practice T7 asks
for.

- **Tool:** Bolt.new
- **Date:** 2026-12-05
- **Stage:** implementation
- **First usable output:** `docs/evidence/first-output/`

---

## Prompt (verbatim)

Build a trilingual personal website for a university student. Follow the constraints
exactly — they come from a graded assignment and from the hosting platform.

### Hard constraints — do not deviate

1. **Plain HTML, CSS and vanilla JavaScript only.** No React, no Vue, no Svelte, no
   Vite, no bundler, no npm packages, no CDN links, no web fonts, no Tailwind. The
   hosting is Apache shared hosting with PHP and **no Node.js runtime**, and the
   uploaded files must be the source files themselves, so there can be no build step.
2. Produce exactly this file layout:
   ```
   index.html
   404.html
   assets/css/style.css
   assets/js/dict.js
   assets/js/i18n.js
   assets/js/menu.js
   ```
3. **No text content in the markup.** Every visible string is `<span data-i18n="key">`
   and lives in `assets/js/dict.js` as three objects `kk`, `ru`, `en` sharing one key
   space. The English strings may be inlined in the HTML as the no-JavaScript default.

### Required markers — an automated browser script checks these

- Three language buttons on the page, with exactly
  `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`.
- When the buttons collapse into a mobile menu, the menu toggle has
  `data-testid="menu"`, and the language buttons keep the same `data-testid` values in
  both the desktop and the mobile state.
- Switching language must set `document.documentElement.lang` to `kk`, `ru` or `en`,
  and must also update `<title>` and `<meta name="description">`.
- Eight `<section>` elements carrying `data-section` with exactly these values:
  `intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`,
  `privacy`.
- `<meta charset="utf-8">`, a viewport meta tag, a meaningful `<title>`.
- No horizontal scrolling at a 375 px viewport width.
- Every `<img>` needs a non-empty `alt`. There are no photographs in this site; use
  inline SVG only, and no raster image.
- No `http://` URL anywhere. HTTPS only.

### Behaviour

- On load: read `localStorage["lang"]`; if absent, map `navigator.language` onto
  `kk`/`ru`/`en` and fall back to `en`. Apply it, then store the choice on every change.
- Switching language must not move the scroll position.
- Sticky header with anchor links to the eight sections plus the language buttons.
  Below 760 px they collapse into the menu.
- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), a single `h1`,
  heading levels in order, visible keyboard focus, tap targets at least 44 px, text
  contrast at least 4.5:1.
- Restrained, professional typography-led design using the `system-ui` font stack.
  Animation only as short transitions, and respect `prefers-reduced-motion`.

### Content — use these facts exactly, invent nothing

Every claim is checked by a grader, so do not add adjectives such as "award-winning" or
"expert", do not inflate ranks, and do not describe coursework as production systems.

- **Name:** Myktybek Aksungkar
- **intro:** Third-year Information Systems student at Kazakh-British Technical
  University (KBTU), Almaty. Interested in backend development and machine learning.
- **education:**
  - Kazakh-British Technical University (KBTU), Almaty — Information Systems,
    third year, currently studying.
  - School named after M. Aubakirov, Alakol district, Zhetysu region.
- **subjects** — group them, and label the second group clearly as *in progress*, not
  as completed:
  - *Completed:* Algorithms and Data Structures; Object-Oriented Programming and
    Design; Databases; Computer Architecture; Statistics; IT Infrastructure and
    Computer Networks; Web Development; Introduction to Machine Learning; ICPC Olympiad
    Programming I; Professional Kazakh Language (C2); Russian Language.
  - *In progress, autumn 2026:* Software Engineering; Machine Learning; Cyber Security
    Fundamentals; Basics of Information Systems; Fundamentals of Business for
    Information Systems; Presentation Skills.
- **activities:**
  - ICPC 2024 — third degree diploma.
  - SDU hackathon 2024 — third place.
  - Member of the Tumar orchestra, dombyra player; performs at university events.
- **projects:**
  - *Smart Wardrobe* — suggests sensible outfits from the weather, the season and the
    user's style preferences. Django backend, Angular frontend.
  - University coursework projects across databases, networks and web development.
- **plans:** To work in backend development or machine learning, and to continue into a
  Master's programme.
- **contact:** ak_myktybek@kbtu.kz and https://github.com/Aksunkar7 . No phone number,
  no postal address, no contact form.
- **privacy:** The site stores only the chosen interface language, in the visitor's own
  browser. No cookies, no analytics, no third-party requests, no data sent anywhere.

### Languages

Give complete Kazakh, Russian and English versions of **everything**: body copy,
navigation labels, buttons, the page title and the meta description. Write the Kazakh
and the Russian as natural text in those languages rather than as word-for-word
renderings of the English; the author reads all three and will reject calqued phrasing.
Keep the terminology consistent between the three. Do not leave any key untranslated.

### Done means

All of the following are true, and I will check them:
AC-01 every string switches language and `<html lang>` follows; AC-02 Kazakh characters
render and no block stays in another language; AC-03 education is reachable from the
navigation in one click; AC-04 KBTU, the major and the previous school are all present;
AC-05 no horizontal scroll at 375 px; AC-06 the menu toggle opens the language controls
on mobile; AC-07 every control is reachable by Tab with a visible focus ring; AC-08
every image has alt text; AC-09 contact works and exposes no private identifier; AC-10
the privacy section states what is stored; AC-11 every external link is HTTPS; AC-12
project text is translated in all three languages.

Return the complete contents of all six files.
