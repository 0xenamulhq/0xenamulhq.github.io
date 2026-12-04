---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Injection and client-side flaws",
  "title": "Clickjacking",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 163,
  "prerequisites": [
    "html"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "http-headers",
    "csp",
    "cross-site-request-forgery",
    "browser-security-model",
    "same-origin-policy"
  ],
  "written": true,
  "lastReviewed": "2026-12-05",
  "commands": [
    "curl"
  ],
  "tools": [
    "burp-suite",
    "browser-devtools"
  ],
  "roles": [
    "web-application-penetration-tester",
    "application-security-engineer",
    "penetration-tester",
    "secure-code-reviewer",
    "web-security-specialist"
  ],
  "references": [
    {
      "title": "PortSwigger Web Security Academy: Clickjacking",
      "url": "https://portswigger.net/web-security/clickjacking",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Clickjacking Defense Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Clickjacking_Defense_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-1021: Improper Restriction of Rendered UI Layers or Frames",
      "url": "https://cwe.mitre.org/data/definitions/1021.html",
      "kind": "standard"
    },
    {
      "title": "MDN: CSP frame-ancestors",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/frame-ancestors",
      "kind": "official"
    },
    {
      "title": "HackTricks: clickjacking",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

Clickjacking loads the real site inside an invisible frame on the attacker's page, laid over fake buttons. You think you are clicking "Play" on the attacker's page, but your click actually lands on "Delete account" (or "Confirm transfer", "Grant access") on the real site underneath — which is logged in as you.

Analogy: a "spin to win" button taped over the real button of a cash machine. You press what looks like a game; underneath, you authorised a withdrawal.

## Definition

Clickjacking (CWE-1021), or UI redress, is an attack where a target site is framed and visually disguised so the victim's clicks (or keystrokes) are directed at the target's interface without their knowledge, causing unintended actions in their authenticated session.

## Why it matters

- It turns a victim's trust and clicks into actions on a site where they are logged in — account changes, authorisations, purchases.
- The fix is simple and well-known, so finding a site *without* it is a legitimate (if often lower-severity) finding, and it chains with sensitive one-click actions.
- It teaches framing controls (`X-Frame-Options`, CSP `frame-ancestors`) that matter for defence everywhere.

## Mental model

> **Clickjacking is CSRF's visual cousin: instead of forging a request, the attacker borrows the victim's *real* click on the *real* site, hidden under a decoy. It works only if the site can be framed by the attacker and has a sensitive action completable in a click or two.**

Two conditions:

1. **Can the target be framed by another origin?** If `X-Frame-Options`/CSP `frame-ancestors` forbid it, clickjacking fails.
2. **Is there a sensitive action completable with clicks** (no re-auth, no CAPTCHA, no confirmation the attacker cannot pre-align)?

## Core concepts

- **Framing**: loading another page in an `<iframe>`. The attack overlays/aligns it invisibly.
- **`X-Frame-Options` (XFO)**: legacy header, `DENY` or `SAMEORIGIN`, to forbid framing.
- **CSP `frame-ancestors`**: the modern, more flexible control; `frame-ancestors 'none'` or a specific allowlist.
- **Opacity/overlay**: the frame is made transparent and positioned so a decoy aligns with the target button.
- **Multi-step / drag variants**: more advanced versions align several interactions or use drag-and-drop to fill fields.

## How it works

The attacker's page frames the target, sets the frame nearly transparent, and positions it so the target's sensitive button sits exactly under an enticing decoy. The victim, logged into the target, clicks the decoy; the click passes to the framed target button and the action executes in their session. The browser sees a genuine same-origin click on the target. In a lab you build the framing page the lab provides, align the decoy, and confirm the action fires; defence is whether framing is blocked at all.

## Deep dive

### It is a framing-policy bug, and the fix is one header
Unlike most web vulns, clickjacking has a near-complete, simple defence: tell browsers not to let other origins frame your site. The modern way is CSP `frame-ancestors` (with `X-Frame-Options` as a legacy fallback). So testing is largely "can I frame this page?" and defending is "set the header." The nuance is applying it to *every* sensitive page, not just the home page.

### Why not rely on JavaScript "frame-busting"
Old sites used JS to detect and break out of frames. Attackers bypass frame-busting scripts in several ways (sandboxed iframes neutralise the script, timing tricks, etc.). So JS frame-busting is not a reliable control; the HTTP headers enforced by the browser are. Recognising a site relying on JS frame-busting is a finding.

### Severity depends on the one-click action
A frameable page is only impactful if a sensitive action can be completed with the clicks the attacker can orchestrate. Sites that require re-authentication, a typed confirmation, or a CAPTCHA for sensitive actions blunt clickjacking even if framing were possible. So you assess both framing *and* the action behind it.

### Beyond clicks
Advanced variants capture drag-and-drop to populate fields, or combine with other UI-redress tricks. The concept generalises to "the victim's interaction with the attacker's page is secretly delivered to the target," which is worth keeping in mind for creative chains.

## Worked example

On PortSwigger's clickjacking labs:

1. Check whether the target sets `X-Frame-Options` / CSP `frame-ancestors`. If not, it is frameable.
2. Build the framing page (the lab gives you the structure), align the decoy over the sensitive button using opacity and positioning.
3. Confirm the action fires on the framed target as the logged-in victim.
4. Do the labs that add a prefilled-form or multi-step twist.

## Attack scenarios

- Tricking a logged-in victim into changing account settings, deleting data, or authorising something in one click.
- Granting the attacker access (e.g. confirming an OAuth consent) via a disguised click.
- Combined with prefilled forms, submitting attacker-chosen data as the victim.

## Whitebox: source to sink

This is a missing-header issue, not application logic. The "fix in code/config" is to send framing-protection headers on all responses (especially sensitive pages):

```text
Content-Security-Policy: frame-ancestors 'none';     # or 'self' / explicit allowlist
X-Frame-Options: DENY                                # legacy fallback
```

In review/config, confirm these headers are present on authenticated and sensitive pages, and that sensitive actions require confirmation/re-auth.

## Common mistakes

- **Testers**: reporting "frameable" without identifying a sensitive one-click action to show impact.
- **Developers**: setting the header only on some pages; relying on JS frame-busting; omitting `frame-ancestors` and using only the legacy header (or vice versa) without checking browser support needs.

## Defences

1. **CSP `frame-ancestors`** set appropriately (`'none'` or a strict allowlist) on all responses.
2. **`X-Frame-Options`** as a legacy fallback.
3. **Require confirmation/re-authentication** for sensitive actions, so a single hijacked click is not enough.
4. Do not depend on JavaScript frame-busting.

## Practise this (labs, in order)

1. **PortSwigger — all clickjacking labs** (basic, prefilled form, frame-buster bypass, multistep): https://portswigger.net/web-security/clickjacking
2. **OWASP Clickjacking Defense Cheat Sheet** for the header specifics: https://cheatsheetseries.owasp.org/cheatsheets/Clickjacking_Defense_Cheat_Sheet.html
3. **HackTricks — clickjacking** for variations: https://book.hacktricks.wiki/

## Chains

- **Clickjacking → one-click sensitive action → account change** (impact depends on the action).
- **Clickjacking → OAuth consent hijack → access granted to attacker**.
- Pairs conceptually with **CSRF** (both perform actions as the victim; different mechanisms) — compare them in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, search **"clickjacking"** — note which ones tied a frameable page to a genuinely sensitive one-click action (those get paid): https://hackerone.com/hacktivity

## Interview questions

1. How is clickjacking similar to and different from CSRF?
2. What is the modern, reliable defence, and the legacy one?
3. Why is JavaScript frame-busting unreliable?
4. Why does severity depend on the action behind the click?
5. What makes a page exploitable via clickjacking?

## Revision questions

1. What does the attacker overlay in a clickjacking attack?
2. Which CSP directive prevents framing?
3. What is the legacy header equivalent?
4. Why is "frameable" alone not always high severity?
5. Name one defence besides framing headers.
