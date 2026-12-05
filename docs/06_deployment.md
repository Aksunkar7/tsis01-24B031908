# Deployment and launch

## Hosting platforms (all must use HTTPS)

| Platform | Role | URL | HTTPS |
| --- | --- | --- | --- |
| InfinityFree | Hosts the released site | `https://24b031908.freedev.app` | Yes, system-wide certificate |
| GitHub | Source repository and release tag | `https://github.com/Aksunkar7/tsis01-24B031908` | Yes |
| Bolt.new | Vibe-coding platform used for the first generation | see `submission/02_Source.txt` | Yes |

No other service is involved. The site makes no outbound request at runtime: no CDN, no
font service, no analytics, no third-party embed. The only external link on the page is
the author's own GitHub profile.

## Public URL

**`https://24b031908.freedev.app`**

Always the bare subdomain. `www.24b031908.freedev.app` must never be used — see the
limitations below.

## Release tag

`v1.0`. The commit it points at is the only one graded, and it is the commit recorded in
`submission/04_Demo.txt` and in the submission form.

## Launch date

- **5 December 2026** — first upload to `htdocs` through the InfinityFree File Manager,
  verified over HTTPS in Kazakh, Russian and English.
- **6 December 2026** — that upload was **replaced**. It predated the corrections made
  after the independent review, so the live site still carried the defect where the
  language buttons sat inside the collapsible menu and could not be clicked at 375 px.
  The mismatch was caught by comparing the tagged `src/` against the uploaded files
  rather than by looking at the site, which looked fine. Re-uploaded, re-verified, and
  tagged.
- **6 December 2026** — cross-browser verification and the final release tag.

## Deployment method

Manual upload through the hosting control panel's File Manager, as T8 permits. The
archive of `src/` was uploaded into `htdocs` and extracted there, and the two InfinityFree
placeholder files (`index2.html` and a zero-byte marker) were deleted so that our
`index.html` is the only index.

`htdocs` after deployment:

```
htdocs/
  index.html             9826 B
  404.html               1839 B
  .htaccess               755 B
  assets/css/style.css   7788 B
  assets/js/dict.js     15721 B
  assets/js/i18n.js      3950 B
  assets/js/menu.js      2216 B
```

This is byte-for-byte the contents of `src/` in the tagged commit, and it was checked
that way: the files were compared by checksum against the tag, not by eye. The first
upload passed a visual check and was still the wrong version. There is no build step
and no transformation between the repository and the server, which is why the two can be
compared directly.

## Screenshots

| File | What it shows |
| --- | --- |
| `docs/evidence/t02-live-kk-desktop.png` | Deployed site, Kazakh, desktop, over HTTPS |
| `docs/evidence/t06-live-kk-mobile-menu.png` | Deployed site, narrow viewport, menu open with the language buttons |
| `docs/evidence/t14-live-404-kk.png` | `/no-such-page` serving our own 404 in Kazakh |
| `docs/evidence/t15-live-htdocs-contents.png` | `htdocs` after deployment |
| `docs/evidence/t16-live-edge-kk.png` | Microsoft Edge |
| `docs/evidence/t16-live-opera-kk.png` | Opera |
| `docs/evidence/t16-live-firefox-kk.png` | Firefox, the Gecko engine |

## Checks on the hosted site

Executed against the public URL, not locally. Full results in `docs/tests.csv`.

| Check | Outcome |
| --- | --- |
| HTTPS with a valid certificate | Pass; no browser warning |
| `http://` request | Redirected to the HTTPS host by `src/.htaccess` |
| All three languages | Pass; Kazakh letters ә і ң ғ ү ұ қ ө render correctly |
| `<html lang>` follows the choice | Pass |
| Navigation to all eight sections | Pass |
| Narrow viewport, menu toggle, language buttons inside it | Pass |
| `/no-such-page` | Our own 404, in the active language, with a working link home |
| External GitHub link | Opens over HTTPS |
| Assets (CSS, three JS files) | All load; no missing file, no mixed content |
| Chrome, Edge, Opera, Firefox | Identical behaviour |

## Hosting limitations

Recorded as T8 requires, including the ones that are inconvenient.

**1. Automated clients are blocked.** InfinityFree protects free accounts with a
JavaScript challenge that distinguishes real browsers from scripts. A first visit is
served the challenge and redirected with an `?i=1` query parameter once it passes. Every
request from the test container was refused — HTML and stylesheet alike — so
`tools/browser-tests.js` cannot be pointed at the public URL from an automated
environment, and the deployed site had to be verified by hand in real browsers. A grading
script driving a real browser executes the challenge and should pass it, but this is the
single largest operational limitation of the chosen host and it is the reason the
evidence for the deployed site is screenshots rather than script output.

**2. The certificate covers the bare subdomain only.** InfinityFree's system-wide
certificate protects `24b031908.freedev.app` but not `www.24b031908.freedev.app`, because
of how wildcard certificates work. Custom certificates are no longer supported on free
subdomains. The `www` host is therefore unusable and appears nowhere in the site, the
documentation or the submission.

**3. No Node.js.** Free hosting serves static files and PHP only. This is a stated
constraint rather than a discovered one — it is C2 in `docs/01_requirements.md` and the
reason for design decision D1 — but it remains a limitation of the platform: a future
version needing server-side rendering or a build step could not be hosted here.

**4. Free-tier resource limits.** The account is subject to daily hit, inode and CPU
limits, and sustained traffic can cause temporary suspension. For a personal page this is
not a practical constraint, but it means the site carries no availability guarantee.

**5. No deployment automation.** Upload is manual through the control panel. There is no
CI, no FTP credential stored anywhere and no deployment key — which is also why no secret
exists to leak. The trade-off is that a redeployment is a manual step, and the repository
and the server can drift apart if someone forgets it. The tagged commit is the reference:
`src/` at tag `v1.0` is what is on the server.

**6. Engine coverage is uneven.** Blink (Chrome, Edge, Opera) and Gecko (Firefox) were
verified systematically on the deployed site. WebKit was exercised once, on a participant's
iPhone during the T-18 usability session, where the site loaded and all four tasks were
completed — but that was a usability session, not an engine conformance pass, so the
WebKit claim rests on a single informal observation and is stated as such.
