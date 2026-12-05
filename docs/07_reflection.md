# Reflection

## From first prompt to launch

The first prompt was not the first thing I wrote. The requirements and the design came
first, and the prompt came out of them, which is why it ran to 855 words: it carried the
hosting constraints, the file layout, every marker the grading script checks, the content
verbatim, and all twelve acceptance criteria. That length bought structure. The generated
site came back with the architecture I had specified — one key space across three
dictionaries, no copy maintained in the markup, a single switcher, zero dependencies — and
that structure survived to launch unchanged.

The detail did not. Eight defects were in the first output, and the one that mattered was
in the Kazakh: the site named ҚазҰТУ, a different university from mine. The sentence was
well-formed, natural Kazakh about the wrong institution. No script could have caught it;
I caught it because I study there, which is why the brief has the author review the
translations himself.

The largest change came last and was not mine. An independent agent, given only the repository,
found that the three language buttons lived inside the collapsible mobile
menu and so could not be clicked at 375 px — the width the grading script must use to check
for horizontal overflow. My own suite had passed 14 of 14 on that build.

## What I verified

Every finding was reproduced by measurement before anything changed. The language button
measured 0×0 at 375 px and the click timed out while `<html lang>` stayed `en`. The error
page at a nested path produced eight failed asset requests and rendered unstyled. Escape
left the menu button reading "Close menu" over a closed menu.

I rejected three of the agent's findings, and only because I checked them. WCAG 3.1.2
exempts proper nouns, so the missing `lang` attributes were not a violation. The brief asks
for project links "only when safe to publish", and I have no public repository to link. The
warning that the HTTPS redirect might loop was settled by requesting the live host over
`http://` and watching it redirect once.

Twenty-one tests now pass, each mapped to a criterion in a table generated from the CSV
files rather than typed. The deployed site was checked in four browsers and on an iPhone.

## Remaining limitations

WebKit was seen once, during the usability session, which was not an engine conformance
pass. That session had one participant, no think-aloud protocol and a facilitator he
knows; finding nothing is weaker evidence than finding something. The projects section has no links because there is nothing public to link to.
InfinityFree blocks automated clients, so my test runner cannot reach the public URL;
the deployed evidence is screenshots. The Bolt project link needs a sign-in: the free plan
has no public visibility.

## Next improvement

Adding a fourth language touches six places across `dict.js`, `i18n.js` and the switcher
markup in both HTML files. Deriving `LANGS` from `Object.keys(DICTS)` and normalising by
two-letter lookup would reduce the JavaScript side to one edit. The agent proposed it and I agreed, but I did not
do it hours before a deadline: refactoring working internationalisation code to buy a
convenience I do not yet need is the wrong trade. It is recorded here rather than dropped.

The lesson is narrower than "test more". My suite tested language switching at 1280 px and
the mobile menu at 375 px. Both behaviours were covered; their combination was not, because
I wrote the tests and the layout and already knew where the switcher lived. A suite answers
only the questions it was asked, and one written by the code's author inherits its
author's blind spots.
