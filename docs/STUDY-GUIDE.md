# Study guide: using the workspace to become a cybersecurity practitioner

Open the hidden workspace (the folder named in `hidden.config.json`, then `/admin/`). Everything below lives there.

## Weekly rhythm

| Day | Do this | Where |
|---|---|---|
| Daily, 15 min | Revision quiz on due topics (spaced repetition: 1, 3, 7, 14, 30 days) | Study revision |
| 3 days a week, 60-90 min | Read one written topic, then do its practical exercises | Knowledge map, topic page |
| 2 days a week, 90 min | One lab from the Labs list (PortSwigger, TryHackMe or your own lab) | Labs |
| Weekend, 60 min | Write one note or write-up using the templates; check the Dashboard | Guide, Dashboard |
| First of the month | Export an encrypted backup | Backup page |

## Order of study (web application security first)

1. Foundations: HTTP, cookies, sessions, same-origin policy, HTML, JavaScript, DOM, TLS.
2. Access and identity: authentication, authorization, broken access control, IDOR/BOLA, JWT, OAuth, MFA.
3. Injection: SQL, NoSQL, command, template, XXE, path traversal, file upload.
4. Client-side: XSS, DOM-based, CSRF, CORS, clickjacking, CSP, prototype pollution.
5. Advanced: race conditions, request smuggling, cache poisoning and deception, deserialization, business logic, GraphQL.
6. Then move to networking, Linux and Windows privilege escalation, Active Directory, forensics and the SOC path, using the Career map to pick roles.

## How to mark progress honestly

- **Seen**: you read it. **Understood**: you can explain it without notes (mastery 2). **Practised**: you did it in a lab (3). **Independent**: you did it on a new target without hints (4).
- The Dashboard keeps these four apart on purpose. Do not average them into one percentage.

## Rules for yourself

- Only test systems you own or have written permission to test.
- Write each lab up the same day while you remember the dead ends.
- A topic is finished when you can write its five-part note (definition, recon, exploitation, source-to-sink, remediation) from memory.

## Honest limits

- Only the topics marked Written have full pages; the others are outlines you can fill yourself or ask for in later batches.
- Reference links were not checked automatically. Run `npm run check:links` on your computer.
- The hidden folder is unlisted, not password-protected. Keep personal data out of it (see `docs/phase9/ACCESS-CONTROL.md`).
