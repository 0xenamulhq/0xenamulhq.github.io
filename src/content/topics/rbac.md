---
{
  "domain": "b16-identity-and-access-management",
  "subject": "Core concepts",
  "title": "RBAC",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 419,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "NIST: Cryptographic Standards and Guidelines",
      "url": "https://csrc.nist.gov/",
      "kind": "official"
    },
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

RBAC answers 'what can this user do' by asking 'what role does this user hold' instead of maintaining a separate permission list per person — a role changes once, and everyone holding it inherits the update.

## Definition

Role-Based Access Control: an authorization model where permissions are assigned to roles (admin, editor, viewer), and users are assigned to one or more roles, rather than permissions being granted to individual users directly.

## Why it matters

RBAC is the dominant authorization model in real-world systems because it scales: adding a new employee means assigning them an existing role, not manually re-deriving their permission set, and a broken RBAC implementation (role assigned but not actually checked server-side) is one of the most common real-world access-control vulnerabilities.

## Core concepts

- **Roles as the indirection layer**: permissions attach to roles, not directly to users, which is what makes RBAC maintainable at scale.
- **Role hierarchy**: some RBAC systems support roles inheriting permissions from other roles (an 'admin' role automatically including everything a 'viewer' role can do).
- **Role explosion**: a common real-world failure mode where too many narrow, overlapping roles are created ad hoc, defeating RBAC's original simplicity goal.
- **Must be enforced server-side on every request**: a role check performed only in the frontend UI (hiding an admin button) is not access control at all — the server must verify the role on every relevant request.
- **Least privilege via minimal roles**: a well-designed RBAC system assigns the smallest role that lets a user do their job, not a broad role 'just in case'.

## How it works

1. An administrator defines roles, each with a specific set of permissions.
2. Users are assigned to one or more roles.
3. On each request, the server checks the current user's role(s) against the permissions required for the requested action.
4. Access is granted or denied based on whether the user's assigned role(s) include the needed permission.

## Worked example

Design a minimal RBAC scheme (3-4 roles) for a hypothetical blogging platform, listing exactly which permissions each role should and shouldn't have, and explain which single permission would be most dangerous to over-assign.

## Attack scenarios

An API endpoint that checks `if user.role == 'admin'` in the frontend JavaScript but never re-checks the role server-side lets any authenticated user simply call that endpoint directly, bypassing the UI-only restriction entirely — a textbook broken-access-control finding.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Enforce every role check server-side on every request (never trust a hidden UI element as access control), keep role definitions minimal and purposeful to avoid role explosion, and assign the least-privileged role that still lets each user do their job.

## Revision questions

- Why does RBAC scale better than assigning permissions directly to individual users?
- What's 'role explosion', and why does it undermine RBAC's original purpose?
- Why is a role check performed only in frontend code not real access control?
