---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI fundamentals",
  "title": "NLP",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 438,
  "prerequisites": [
    "machine-learning"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "machine-learning"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Google ML Crash Course: Overview",
      "url": "https://developers.google.com/machine-learning/crash-course",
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

NLP (Natural Language Processing) is the branch of AI concerned with getting computers to work with human language — understanding it, generating it, or extracting structured information from it.

## Definition

Natural Language Processing is the application of machine learning and linguistic techniques to process, understand, and generate human language, spanning tasks from simple text classification to full conversational agents.

## Why it matters

Every LLM-based chatbot, search ranking system, spam filter, and sentiment analyzer is an NLP application. Understanding the basic pipeline — tokenization, embeddings, modeling — is a prerequisite for reasoning about the AI-security topics built on top of it (prompt injection, jailbreaks, sensitive-information disclosure).

## Core concepts

- **Tokenization**: splitting raw text into units (words, subwords, or characters) a model can process
- **Embeddings**: representing tokens as dense numeric vectors capturing semantic meaning (see embeddings)
- **Classical NLP tasks**: sentiment analysis, named-entity recognition, machine translation, summarization
- **Statistical vs. neural approaches**: early NLP relied on hand-built rules and statistics; modern NLP is dominated by transformer-based neural models
- **Context window**: the amount of prior text a model can consider at once, which bounds how much context it can reason over in a single pass

## How it works

1. Collect and clean raw text data relevant to the target task
2. Tokenize the text and convert tokens to numeric embeddings
3. Feed the embeddings through a model architecture (historically RNNs/LSTMs, now almost universally transformers)
4. Train the model on a task-specific objective (next-token prediction, classification label, translation pair)
5. Evaluate on held-out text and deploy behind an API or application that accepts user-supplied text as input

## Worked example

A customer-support chatbot built on an NLP pipeline tokenizes an incoming user message, encodes it, and passes it through a transformer model fine-tuned to classify intent (billing question, technical issue, refund request) and generate an appropriate response, all without a human ever writing explicit if/else rules for the message content.

## Attack scenarios

Because NLP systems take raw, attacker-controlled text as input, every downstream AI-security issue in this domain (prompt injection, jailbreaks, sensitive-information disclosure) ultimately traces back to the fact that user text and system instructions often share the same channel with no hard structural boundary between them — the same class of problem SQL injection exploits when user data and executable code share a channel.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Treat all user-supplied text as untrusted input to the NLP pipeline the same way a web application treats untrusted HTTP input: validate expected structure, apply least-privilege to whatever the pipeline's output can trigger, and don't assume a model's own training is sufficient to resist adversarial input end-to-end.

## Revision questions

- Why is tokenization the first security-relevant step in an NLP pipeline, not just a preprocessing detail?
- How does the analogy between NLP input handling and SQL injection help explain why prompt injection exists?
- What's the practical difference between classical rule-based NLP and modern transformer-based NLP?
