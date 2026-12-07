---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI fundamentals",
  "title": "Vector databases",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 441,
  "prerequisites": [
    "embeddings"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "embeddings"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Google Cloud: Vector search overview",
      "url": "https://cloud.google.com/discover/what-is-a-vector-database",
      "kind": "tutorial"
    },
    {
      "title": "OWASP: Top 10 for LLM Applications",
      "url": "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

A vector database is a database purpose-built to store embedding vectors and quickly find the ones most similar to a given query vector, which is the core retrieval mechanism behind semantic search and RAG.

## Definition

A vector database is a specialized data store optimized for approximate nearest-neighbor search over high-dimensional embedding vectors, typically using index structures (HNSW, IVF) that trade a small amount of accuracy for large speed gains at scale.

## Why it matters

Vector databases sit directly behind every RAG-based AI application, which means their access controls, multi-tenancy isolation, and data hygiene determine whether an AI assistant can accidentally (or be tricked into) surfacing content the querying user shouldn't see.

## Core concepts

- **Approximate nearest neighbor (ANN) search**: trading exact correctness for speed at scale, since exact nearest-neighbor search doesn't scale to millions of vectors
- **Indexing structures**: HNSW (graph-based) and IVF (clustering-based) are common approaches to making ANN search fast
- **Metadata filtering**: most vector databases let you attach metadata to each vector and filter search results by it (e.g., restrict results to a user's own tenant)
- **Multi-tenancy**: how a vector database isolates one customer's or user's data from another's, often via namespaces, separate indexes, or metadata filters
- **Index staleness**: a document deleted or permission-revoked at the source isn't automatically removed from the vector index unless the pipeline explicitly re-syncs it

## How it works

1. Embed source documents and upsert the vectors into the database, typically tagged with metadata (source, owner, permission level)
2. At query time, embed the incoming query and issue a nearest-neighbor search, optionally filtered by metadata
3. Retrieve the top-k matching vectors and their associated source content
4. Feed the retrieved content into a downstream LLM prompt (the "augmented generation" step of RAG)
5. Periodically re-sync the index as source documents are added, updated, or deleted

## Worked example

A SaaS company runs one shared vector database across all customer tenants to save infrastructure cost, tagging each vector with a tenant_id in its metadata and filtering every query by the requesting user's tenant_id. If that filter is ever omitted — a missed parameter on one code path, a misconfigured default — a query from Tenant A can return nearest-neighbor matches from Tenant B's confidential documents.

## Attack scenarios

The most common real-world vector-database security failure is exactly the scenario above: metadata-based tenant isolation enforced only at query-construction time, with no independent server-side check, so a single missed filter in application code becomes a direct cross-tenant data leak — functionally identical to a missing WHERE clause in a traditional multi-tenant SQL application, just wearing an AI-feature costume. See rag-access-control for the broader query-time permission problem this feeds into.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Enforce tenant and permission isolation at the database or index level (separate indexes/namespaces per tenant) rather than relying solely on an application-layer filter that can be forgotten on one code path, and re-sync or purge index entries promptly when source permissions change or documents are deleted.

## Revision questions

- Why is ANN search a necessary trade-off, and what does it trade away?
- How does a missing tenant filter in a shared vector database compare to a missing WHERE clause in SQL?
- Why does index staleness matter for access control specifically?
