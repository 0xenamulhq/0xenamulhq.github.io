---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI security",
  "title": "RAG access control",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 461,
  "prerequisites": [
    "retrieval-augmented-generation"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "retrieval-augmented-generation"
  ],
  "written": true,
  "depth": "deep",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "OWASP Top 10 for LLM Applications",
      "url": "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
      "kind": "official"
    },
    {
      "title": "OWASP: RAG security considerations",
      "url": "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

A RAG system that retrieves documents a user shouldn't be able to see, and then faithfully summarizes them in its answer, has just built a very polite, very effective data-exfiltration tool out of a feature meant to make answers more accurate.

## Definition

The practice of ensuring a Retrieval-Augmented Generation system's document retrieval step respects the same access-control boundaries the underlying document store enforces, so a user's query never returns content (in the retrieved context, and therefore potentially in the model's answer) that user wasn't authorized to see directly.

## Why it matters

RAG's whole value proposition is pulling relevant private/internal documents into the model's context to ground its answers — but if retrieval ignores per-document or per-user permissions, the RAG pipeline becomes a search engine that happily surfaces restricted content to anyone who asks the right question, regardless of their actual access rights.

## Mental model

A RAG pipeline is a research assistant who will read anything handed to them and faithfully summarize it for whoever's asking — the assistant isn't the security boundary, the person deciding what gets handed over is, and if that handoff step skips a permission check, the assistant will happily brief an unauthorized reader on exactly the content they shouldn't have access to.

## Deep dive

The permission-drift problem deserves particular attention because it's easy to get right on day one and silently wrong six months later: a document indexed into the vector store when a user had access to it stays retrievable from that store even after the source system revokes that user's access, unless the RAG pipeline specifically re-checks live permissions at query time rather than trusting whatever was true at index time. This is structurally the same problem as a stale authorization cache in any traditional system, just less obvious because the "cache" here is a semantic vector index rather than something that looks like a permissions table — which is exactly why it gets missed by teams focused on getting retrieval quality right and treating access control as someone else's problem.
## Core concepts

- **Retrieval must inherit the source system's permissions**: if a document store has per-user or per-role access controls, the RAG retrieval step must enforce the exact same boundaries, not just query the full index indiscriminately.
- **Permission drift**: a document's access permissions can change in the source system after it was indexed into the RAG vector store, and if the vector store's copy isn't kept in sync, retrieval can serve stale, now-unauthorized access.
- **Query-time vs index-time filtering**: filtering retrieved results by permission at query time (checking the requesting user's access for each candidate result) is more robust than relying solely on what was indexed, since index-time filtering alone can't react to permission changes after indexing.
- **Cross-user context leakage**: in a multi-tenant RAG system, a retrieval bug that doesn't properly scope by tenant/user can surface one customer's private documents in another customer's query results.
- **The model will faithfully use whatever it's given**: the LLM itself has no way to know a retrieved chunk was improperly surfaced — if it's in the context, the model will generally treat it as legitimate material to answer from.

## How it works

1. A user submits a query to the RAG system.
2. The retrieval step searches the vector store/index for relevant content.
3. Before (or as) results are returned, each candidate document is checked against the requesting user's actual access permissions.
4. Only content the user is authorized to see is included in the context passed to the model for generating its answer.

## Worked example

Design the access-control check you'd want enforced at query time for a hypothetical internal RAG assistant indexing documents from a system with per-department visibility, and identify the one failure mode (stale permissions, missing tenant scoping) that would be easiest to accidentally miss.

## Attack scenarios

An internal company RAG chatbot that indexes HR documents across all departments without re-checking each result against the querying employee's actual department-level access, when asked a sufficiently specific question, can summarize and surface another department's confidential HR content directly in its answer — a access-control bug wearing an AI-feature costume.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Enforce the source system's access permissions at retrieval query time (not just at index time), keep the vector store's permission metadata synchronized with the source system, and strictly scope retrieval by tenant/user in any multi-tenant RAG deployment.

## Whitebox: source to sink

```python
# Vulnerable: retrieval queries the full index with no permission check
def retrieve(query):
    return vector_store.search(query, top_k=5)   # ignores who's asking

# Vulnerable: permission checked only at index time, not query time
# (misses documents whose access was revoked after indexing)

# Fixed: permission re-checked at query time, per result
def retrieve(query, user):
    candidates = vector_store.search(query, top_k=20)
    return [c for c in candidates if source_system.user_can_access(user, c.doc_id)][:5]
```

## Practise this (labs, in order)

1. **OWASP Top 10 for LLM Applications**: read the data/prompt-leakage sections relevant to RAG architectures: https://owasp.org/www-project-top-10-for-large-language-model-applications/
2. Design the query-time permission check you'd want for a hypothetical multi-department internal RAG assistant, and identify the one failure mode easiest to miss (stale permissions, missing tenant scoping).

## Chains

An internal RAG chatbot indexing HR documents across departments, with no live permission re-check at query time, can summarize and surface another department's confidential content directly in its answer to a sufficiently specific question — a plain access-control bug wearing an AI-feature costume.

## Study real reports

**HackerOne Hacktivity**, search **"RAG"**, **"vector database"**, **"access control"**: https://hackerone.com/hacktivity

## Interview questions

1. Why is query-time permission filtering more robust than index-time filtering alone?
2. What is permission drift, and why does it matter specifically for RAG?
3. Why can't the LLM itself be relied on to catch an access-control failure in what it's given?

## Revision questions

- Why is query-time permission filtering more robust than relying solely on index-time filtering?
- What is permission drift, and why does it matter specifically for RAG systems?
- Why can't the LLM itself be relied on to catch an access-control failure in what it was given to work with?
