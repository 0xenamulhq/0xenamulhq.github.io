---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI fundamentals",
  "title": "Retrieval-Augmented Generation",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 442,
  "prerequisites": [
    "embeddings",
    "vector-databases"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "embeddings",
    "vector-databases"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "OWASP: Top 10 for LLM Applications",
      "url": "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
      "kind": "tutorial"
    },
    {
      "title": "Google Cloud: What is RAG",
      "url": "https://cloud.google.com/use-cases/retrieval-augmented-generation",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Retrieval-Augmented Generation (RAG) is a pattern where an LLM's prompt is automatically supplemented with relevant documents fetched from a knowledge base at query time, so the model can answer using information it was never trained on.

## Definition

RAG is an architecture that retrieves relevant content (typically via vector similarity search) in response to a query and injects that content into the LLM's context window before generation, combining a retrieval system with a generative model.

## Why it matters

RAG is the standard way organizations connect LLMs to their own private data — internal wikis, support tickets, HR policies — without retraining the model. That makes the retrieval step the primary place where access control, data leakage, and indirect prompt injection risks enter an otherwise generic LLM deployment.

## Core concepts

- **Retrieval step**: embedding the user query and searching a vector database (or other index) for the most relevant source content
- **Augmentation step**: inserting the retrieved content into the LLM's prompt, usually with instructions on how to use it
- **Generation step**: the LLM produces its answer conditioned on both the original query and the injected retrieved content
- **Grounding**: RAG's main benefit — answers reference real, current source documents instead of only the model's training-time knowledge
- **The retrieved content shares the same context window as the system prompt and user input**: from the model's perspective, retrieved text and instructions are not structurally distinguished (see transformers)

## How it works

1. User submits a query to the RAG application
2. The query is embedded and used to retrieve the top-k most relevant documents from a vector database
3. The retrieved documents are concatenated into the LLM's prompt, typically with a template like "Using the following context, answer the question"
4. The LLM generates a response grounded in the retrieved content
5. The response is returned to the user, sometimes with citations back to the source documents

## Worked example

An internal support chatbot retrieves the three most relevant KB articles for "how do I reset my VPN token" and inserts their full text into the prompt before the LLM generates an answer — giving an accurate, up-to-date response the base model was never trained on, since the KB article was written after the model's training cutoff.

## Attack scenarios

Because retrieved content lands in the same context window as the system prompt with no structural trust boundary, a RAG system that indexes any attacker-influenceable content (a public wiki page anyone can edit, an email, a support ticket) creates an indirect prompt injection vector: an attacker plants hidden instructions in content they know will eventually be retrieved and fed to the model. Separately, retrieval with no query-time permission check (see rag-access-control) can surface content the querying user isn't authorized to see.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Treat every piece of retrievable content as untrusted input to the LLM, the same way you'd treat any other user-controllable data reaching a sensitive sink — sanitize or flag content from low-trust sources, enforce permission checks at retrieval time rather than only at indexing time, and avoid letting retrieved text directly instruct tool calls without human or policy-layer review.

## Revision questions

- What are the three stages of a RAG pipeline, and where does untrusted content enter?
- Why does grounding reduce one category of LLM error while introducing a new security concern?
- How does RAG relate indirect prompt injection and rag-access-control as two distinct but related risks?
