---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Web foundations",
  "title": "CSS",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 127,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "html",
    "dom",
    "clickjacking",
    "cross-site-scripting-xss"
  ],
  "written": true,
  "lastReviewed": "2026-12-04",
  "commands": [
    "curl"
  ],
  "tools": [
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
      "title": "MDN: CSS first steps",
      "url": "https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps",
      "kind": "official"
    },
    {
      "title": "MDN: CSS reference",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS",
      "kind": "official"
    },
    {
      "title": "PortSwigger: Clickjacking",
      "url": "https://portswigger.net/web-security/clickjacking",
      "kind": "tutorial"
    }
  ]
}
---
## In plain words

If HTML is the skeleton of a page, CSS is the clothing and layout: colours, sizes, positions, what is hidden. CSS is mostly harmless, but it controls **what the user sees**, which is exactly what clickjacking and phishing overlays abuse.

## Definition

CSS (Cascading Style Sheets) is the language that describes the presentation of HTML documents: layout, colour, typography, visibility and animation.

## Why it matters

Attackers use CSS to make a frame invisible (`opacity: 0`), place a fake button on top of a real one (`position`, `z-index`), or hide content. Rarely, CSS selectors can leak data (attribute selectors reading values), and injecting a style tag is a recognised XSS-adjacent bug.

## Core concepts

- **Selectors and rules**: `p { color: red; }`.
- **Cascade and specificity**: which rule wins.
- **Positioning**: `position: absolute`, `z-index` stack elements.
- **Visibility**: `display: none`, `opacity: 0`, `visibility: hidden`.
- **External stylesheets** are loaded from URLs and can be injected.
- **Attribute selectors**: `input[value^="a"] { background: url(...); }`.

## How it works

```css
.decoy  { position: absolute; top: 360px; left: 60px; z-index: 1; }
iframe  { position: absolute; opacity: 0.0001; z-index: 2; }
```

The invisible frame sits on top of the decoy button, which is the core trick of clickjacking.

## Worked example: seeing layering

1. In DevTools, select an element and open Computed styles. Read `position`, `z-index` and `opacity`.
2. Temporarily set `opacity: 0.5` on an overlay you control in a local test page and watch which element receives the click.
3. Use the 3D view or Layers panel to see stacking.

## Attack scenarios

- Clickjacking through invisible frames.
- Fake login overlays after HTML injection.
- Data exfiltration with CSS selectors when attacker CSS can be injected (for example a CSRF token in an attribute).
- Hiding warnings or controls.

## Common mistakes

- Allowing user-supplied `style` attributes or stylesheets.
- Trusting visual appearance as proof of identity.

## Defences

- Encode output and avoid reflecting input into style contexts.
- Use CSP with `style-src` and `frame-ancestors`.
- Sanitise rich text so `style` attributes and `<style>` are removed.

## Practical exercises

1. Build a local page where an invisible iframe overlays a button, then fix it with `frame-ancestors`.
2. List the CSS properties used to hide an element.

## Revision questions

1. What does CSS control?
2. How does `z-index` help clickjacking?
3. Name three ways to hide an element.
4. Why should user input not reach style contexts?
5. Which header stops framing?
