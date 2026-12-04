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
    "browser-security-model"
  ],
  "written": true,
  "lastReviewed": "2026-12-04",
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
      "title": "PortSwigger: Clickjacking",
      "url": "https://portswigger.net/web-security/clickjacking",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Clickjacking Defense Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Clickjacking_Defense_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "MDN: X-Frame-Options",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options",
      "kind": "official"
    }
  ]
}
---
## In plain words

Clickjacking is a trick with **layers**. The attacker's page shows an attractive button ("Win a prize"). On top of it, invisible, sits your real website in a frame, lined up so that the prize button is exactly over your "Delete my account" button. The victim thinks they clicked the prize. The browser delivered the click to your site, which treats it as a real click by a logged-in user.

## Definition

Clickjacking (UI redressing) is an attack that tricks a user into clicking something different from what they see, by loading the target site inside a transparent or disguised frame on a page the attacker controls.

## Why it matters

The click is a genuine, authenticated action, so cookies are sent and CSRF tokens are valid. Anything done with one or two clicks can be hijacked: deleting an account, changing a setting, making a payment, approving a permission, "liking", or following. The fix is a single header, which makes missing protection a very common finding.

## Core concepts

- **Framing**: a page can embed another page with `<iframe>` unless the target forbids it.
- **Transparent overlay**: the attacker's CSS sets the frame to `opacity: 0` and positions it over a decoy.
- **Frame protections**: the `X-Frame-Options` header (`DENY` or `SAMEORIGIN`), and the modern `Content-Security-Policy: frame-ancestors` directive.
- **Frame busting scripts** (JavaScript that tries to break out of frames) are weak and can be defeated, for example with the `sandbox` attribute of an iframe.
- **Multistep clickjacking**: several decoys for a workflow that needs several clicks.
- **Prefilled forms**: some pages accept values from the URL, so the attacker frames a form already filled out.

## How it works

The attacker's page, in simplified form:

```html
<style>
  iframe { position:absolute; width:700px; height:500px; opacity:0.0001; z-index:2; }
  .decoy { position:absolute; top:360px; left:60px; z-index:1; }
</style>
<div class="decoy"><button>Click to claim your prize</button></div>
<iframe src="https://app.example.test/account/delete"></iframe>
```

The invisible iframe is above the decoy button. The victim, logged in to `app.example.test` in the same browser, clicks what looks like the prize button and instead presses the real "Delete" button.

## Worked example: testing and fixing

To test a page in an authorised lab, create a local HTML file with an `<iframe src="TARGET">` and open it in your browser. If the target page appears inside the frame, it can be framed and is potentially vulnerable. Then check the response headers:

```bash
curl -sI https://app.example.test/account/delete | grep -iE 'x-frame-options|content-security-policy'
```

If neither header is present, add one:

```http
Content-Security-Policy: frame-ancestors 'none'
X-Frame-Options: DENY
```

Use `frame-ancestors 'self'` (and `SAMEORIGIN`) if your own site frames its own pages. Reload the test file: the frame is now blank, and the browser console shows a message that the page refused to be framed.

## Attack scenarios

- A fake "free gift" page hides a "Change email address" button.
- A game that makes you click repeatedly, with each click landing on a different real control.
- Tricking a user into granting a permission in a framed OAuth consent page.
- Cursor and drag tricks that fill a framed text field with attacker-chosen text.

## Common mistakes

- Relying on a JavaScript frame-buster.
- Setting protection on the home page but not on sensitive pages.
- Only sending `X-Frame-Options` and forgetting that CSP is the current standard (sending both is fine).
- Allowing `frame-ancestors *`.

## Defences

- Send `Content-Security-Policy: frame-ancestors 'none'` (or `'self'`) on all responses, and `X-Frame-Options` as a fallback for old browsers.
- Use `SameSite=Lax` or `Strict` session cookies, so a cross-site frame does not carry the login in modern browsers.
- Add re-authentication or an extra confirmation for dangerous actions, such as typing a password or a code.
- Do not rely on a JavaScript frame-buster.

## Practical exercises

1. Make a local HTML file that frames a page from your own test app. Add the header and watch it break.
2. Use your browser Network tab to check which of three sites you use send `frame-ancestors` or `X-Frame-Options`.
3. List which actions in an app should require an extra confirmation step.

## Revision questions

1. How does an attacker make the framed page invisible but clickable?
2. Which two headers prevent framing?
3. Why do CSRF tokens not stop clickjacking?
4. Why is a JavaScript frame-buster unreliable?
5. What does `frame-ancestors 'none'` mean?
