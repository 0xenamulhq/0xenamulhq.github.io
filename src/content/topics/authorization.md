---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Identity on the web",
  "title": "Authorization",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 148,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [
    "b16-identity-and-access-management"
  ],
  "related": [
    "authentication",
    "broken-access-control",
    "idor",
    "bola",
    "sessions",
    "jwt"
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
      "title": "OWASP Authorization Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "PortSwigger: Access control",
      "url": "https://portswigger.net/web-security/access-control",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Top 10: Broken Access Control",
      "url": "https://owasp.org/Top10/A01_2021-Broken_Access_Control/",
      "kind": "official"
    }
  ]
}
---
## In plain words

Authorization answers: **"What are you allowed to do?"** After the doorman has checked your ID (authentication), the hotel still has to decide which rooms your key opens. If every guest key opened every room, the checking at the door would be pointless. Most serious data leaks in web apps are authorization bugs, not login bugs.

## Definition

Authorization is the decision about whether an already-identified subject may perform a given action on a given resource. It must be made on the **server**, on **every request**, using trusted data about who the user is.

## Why it matters

Broken access control is ranked first in the OWASP Top 10 (2021). Attackers do not need to break a password when the application hands out other people's data to anyone logged in. Tools cannot find these bugs automatically, because the application does not know what it is meant to allow. Only a tester or developer who understands the rules can.

## Core concepts

- **Subject, action, resource**: "Maria (subject) may *edit* (action) *invoice 42* (resource)".
- **Vertical access control**: different roles get different functions (admin versus user).
- **Horizontal access control**: users of the same role must still only see their own objects.
- **Context-dependent control**: rules that depend on state, for example you can edit an order only before it ships.
- **Models**: RBAC (by role), ABAC (by attributes such as department), ownership checks (the record's `owner_id` equals the current user).
- **Deny by default**: if no rule says yes, the answer is no.
- **Never trust the client**: hiding a button or a link is not a control. The server decides.

## How it works

A secure request handler follows this order:

```text
1. Authenticate  -> who is this? (from the session, not from a parameter)
2. Load the object -> invoice 42
3. Authorize      -> does this user own it, or hold a role that allows this action?
4. Act            -> only if 3 says yes
```

Vulnerable version (checks login but not ownership):

```python
@app.get("/invoices/<int:invoice_id>")
@login_required
def get_invoice(invoice_id):
    return Invoice.query.get(invoice_id).to_json()   # anyone logged in can read any invoice
```

Fixed version:

```python
@app.get("/invoices/<int:invoice_id>")
@login_required
def get_invoice(invoice_id):
    inv = Invoice.query.filter_by(id=invoice_id, owner_id=current_user.id).first_or_404()
    return inv.to_json()
```

The fix puts the ownership rule into the query itself, so there is no path that skips it. It also returns `404` rather than `403`, so it does not confirm that the invoice exists.

## Worked example: testing two accounts

1. Create two accounts, Alice and Bob.
2. As Alice, create an invoice and note its address, for example `/invoices/42`.
3. Log in as Bob and request `/invoices/42` directly.
4. If Bob sees it, you found an IDOR. Next, check the other verbs (`PUT`, `DELETE`), the same object through other routes (an export, an API, an image URL), and admin-only functions as a normal user.

Doing this with two normal accounts, plus one admin account, covers most access control tests.

## Attack scenarios

- **IDOR / BOLA**: changing an ID in the path, body or cookie to reach another user's object.
- **Privilege escalation**: a normal user calling an admin endpoint by guessing its path or by adding `"role":"admin"` to a request that gets saved (mass assignment).
- **Forced browsing** to unlinked pages.
- **Method or path tricks** that bypass a rule written for one URL form.
- **Missing checks on secondary paths**: the web page is protected but the mobile API is not.

## Common mistakes

- Checking authorization only in the user interface.
- Putting a role or user ID in a cookie, hidden field or token the user can change.
- Protecting the page but not the underlying API.
- Copying a check into many places, then missing one.

## Defences

- Centralise authorization in one layer or library, and deny by default.
- Take the user identity from the server-side session, never from a request parameter.
- Include the owner in database queries.
- Test every endpoint with at least two roles and two users in automated tests.
- Log authorization failures and alert on patterns.

## Practical exercises

1. In a lab app, find three places an object ID appears (path, query, body). Test each with a second account.
2. Draw a small table of roles and actions for a simple blog (visitor, author, admin). Mark what each can do.
3. Rewrite the vulnerable `get_invoice` function for your favourite language.

## Revision questions

1. Why is hiding a button not an access control?
2. What is the difference between vertical and horizontal access control?
3. Where should the user's identity come from on a request?
4. What does "deny by default" mean?
5. Why test with two accounts of the same role?
