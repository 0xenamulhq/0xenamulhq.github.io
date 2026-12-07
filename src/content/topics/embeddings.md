---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI fundamentals",
  "title": "Embeddings",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 440,
  "prerequisites": [
    "neural-networks"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "neural-networks"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Google ML Crash Course: Embeddings",
      "url": "https://developers.google.com/machine-learning/crash-course/embeddings",
      "kind": "tutorial"
    },
    {
      "title": "3Blue1Brown: Neural networks series",
      "url": "https://www.3blue1brown.com/topics/neural-networks",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

An embedding is a way of turning something — a word, a sentence, an image — into a list of numbers (a vector) positioned in space so that similar things end up close together.

## Definition

An embedding is a learned, fixed-length numeric vector representation of an input such that geometric relationships in the vector space (distance, direction) correspond to semantic relationships in the original data.

## Why it matters

Embeddings are the foundation of semantic search, recommendation systems, and retrieval-augmented generation (RAG) — any system that needs to find "things like this" rather than exact keyword matches relies on embeddings, which makes them a security-relevant component wherever sensitive content gets embedded and indexed.

## Core concepts

- **Vector space**: embeddings live in a high-dimensional space (often hundreds to thousands of dimensions) where distance encodes similarity
- **Cosine similarity / dot product**: common metrics for measuring how close two embedding vectors are
- **Embedding models**: specialized neural networks trained specifically to produce good embeddings for a domain (text, images, code)
- **Embeddings are not reversible by default, but can leak information**: embedding inversion attacks can sometimes reconstruct approximations of the original input from its vector
- **Embeddings carry whatever sensitivity the source data had**: embedding a confidential document doesn't anonymize it

## How it works

1. Choose or train an embedding model suited to the data type (text, image, code)
2. Pass raw inputs through the model to produce fixed-length vectors
3. Store the vectors, typically in a vector database, alongside references to the original content
4. At query time, embed the query the same way and search for the nearest stored vectors
5. Return the original content associated with the closest matches

## Worked example

A company builds an internal document-search tool that embeds every HR policy document and stores the vectors in a vector database. A query like "how many sick days do I get" is embedded the same way, and the system returns the HR policy whose embedding is closest in the vector space — even though the query shares no exact keywords with the document title.

## Attack scenarios

Embedding inversion research has shown that, under some conditions, an attacker with access to raw embedding vectors (not just search results) can partially reconstruct the original text or image that produced them — meaning an embedding store containing sensitive source material is itself sensitive data, not an anonymized derivative, and should be protected accordingly.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Treat vector stores holding embeddings of sensitive source data with the same access controls as the source data itself, don't expose raw embedding vectors through a public API without considering inversion risk, and apply the same data-classification and retention policies to embeddings as to the documents they were derived from.

## Revision questions

- Why are embeddings not a safe way to "anonymize" sensitive text?
- What does cosine similarity measure, and why is it useful for semantic search?
- Why does an embedding inversion attack matter for access control around a vector database?
