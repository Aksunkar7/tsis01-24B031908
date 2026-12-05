# T-18 — manual user testing with another person

**Date:** 6 December 2026
**Participant:** a friend of the author. Not a classmate on this course, not involved in
building the site, and seeing it for the first time.
**Device:** his own iPhone 17, over mobile data, on the deployed URL
`https://24b031908.freedev.app`. iOS browsers are WebKit-based whatever the app, so this
session is also the project's only exposure to that rendering engine.
**Facilitator:** the author, observing without prompting.

## Method

The participant was sent the link with no explanation of what the site was or how it
worked, and then asked to do four things while the author watched:

1. Find where the author studies and what his major is.
2. Find his projects.
3. Find how to contact him.
4. Switch the site to Kazakh, then to English.

No hints were given and no order was imposed. The point of withholding the explanation is
that a site a stranger needs explained has already failed.

## Result

All four tasks completed, in roughly two minutes in total. No task had to be retried, no
hesitation was observed at any step, and the participant volunteered no comments while
working. Asked afterwards for his impression, he said it was fine and had nothing to add.

**Outcome: PASS.** No defect was found in this session.

## What this session does and does not establish

It establishes that the deployed site loads and functions on a real iPhone on mobile data,
that the eight sections are findable without guidance, and that the language switcher is
discoverable without being pointed out — which, after the independent review found the
switcher unreachable at 375 px, was the single thing most worth confirming on real
hardware. The fix for R-01 was verified in a headless browser at a simulated 375 px; this
is the first time a person has done it on a phone.

It does not establish much beyond that, and the limits are worth stating rather than
letting a clean result imply more than it earned:

- **One participant.** One session finds the obvious problems and nothing else. The
  conventional rule of thumb is that it takes four or five people before the curve of new
  findings flattens.
- **No think-aloud protocol.** The participant was not asked to narrate his reasoning, so
  nothing was captured about *why* he went where he did — only that he arrived. Silence
  during a task is not the same as confidence.
- **A friendly observer.** The author was present and the participant knows him. That
  biases towards "it's fine" and against volunteering criticism, which is the most likely
  explanation for a session with zero comments on a first encounter with any interface.
- **Nothing was measured.** Two minutes is the facilitator's estimate, not a stopwatch.
- **No accessibility dimension.** The participant is sighted and used touch. Nothing here
  speaks to the screen-reader or keyboard experience; those were covered separately by
  T-07 and T-20.

A session that finds nothing is a weaker result than a session that finds something, and
it is recorded as such rather than as a clean bill of health.
