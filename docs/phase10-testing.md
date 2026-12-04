# Phase 10: test report

Run on the built output (`dist/`), phone width 375 px, headless Chromium.

| Check | Result |
|---|---|
| Pages crawled (public + hidden workspace, following every internal link) | 1044 |
| HTTP errors / broken internal links | 0 |
| Pages with horizontal overflow at 375 px | 0 (6 topic pages had overflow before the code-block and inline-code fix) |
| Console errors (includes CSP violations) | 0 |
| Placeholder or `undefined` text on any page | 0 (certification placeholder dates are now hidden on the public page) |
| `npm run verify` (news, content, search, learning, analytics, backup tests, build, leak check) | pass |

Not covered by automation: real recruiter review, screen readers, browsers other than Chromium, and the reference URLs (`npm run check:links`). Run `npm run check:launch` to list the placeholders you still have to fill in.
