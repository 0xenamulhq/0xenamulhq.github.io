---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI fundamentals",
  "title": "Transformers",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 439,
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
      "title": "3Blue1Brown: Transformers, the tech behind LLMs",
      "url": "https://www.3blue1brown.com/topics/neural-networks",
      "kind": "tutorial"
    },
    {
      "title": "Google: Introduction to Large Language Models",
      "url": "https://developers.google.com/machine-learning/resources/intro-llms",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

The transformer is the neural network architecture behind essentially every modern large language model — it processes an entire sequence of tokens at once and uses a mechanism called self-attention to weigh how much each token should influence every other token.

## Definition

A transformer is a neural network architecture built around self-attention layers, which compute, for every token in a sequence, a weighted combination of all other tokens based on learned relevance, enabling parallel processing and long-range context modeling without recurrence.

## Why it matters

Nearly every production LLM — the models behind chatbots, coding assistants, and AI agents — is a transformer. Understanding the architecture at a high level explains why context windows exist, why prompts and system instructions can bleed into each other, and why the model has no inherent notion of "trusted" versus "untrusted" text within its context.

## Core concepts

- **Self-attention**: each token computes a relevance score against every other token in the sequence, producing a context-aware representation
- **Positional encoding**: since attention has no inherent sense of order, position information is added explicitly
- **Multi-head attention**: running several attention computations in parallel, each potentially capturing a different kind of relationship
- **Encoder-decoder vs. decoder-only**: translation-style transformers use both; most modern LLMs are decoder-only, predicting the next token autoregressively
- **Context window**: the maximum number of tokens the model can attend to at once — everything inside it (system prompt, user input, retrieved documents) is processed as one undifferentiated sequence of tokens from the attention mechanism's point of view

## How it works

1. Tokenize input text into a sequence of token IDs
2. Convert tokens to embeddings and add positional encodings
3. Pass the sequence through stacked self-attention and feed-forward layers, each refining the token representations using context from the whole sequence
4. For a decoder-only model, predict the probability distribution over the next token and sample from it
5. Repeat token-by-token to generate a full response, feeding each new token back into the context window

## Worked example

When a user sends a prompt to an LLM API, the system prompt, conversation history, and the user's new message are concatenated into one token sequence and fed through the transformer's attention layers together — the model doesn't see three separate channels, it sees one sequence where every token can attend to every other token.

## Attack scenarios

Because the transformer's attention mechanism treats the entire context window as one undifferentiated sequence, text that looks like an instruction carries no architectural marker distinguishing "the developer's actual instruction" from "text the user or a retrieved document happened to phrase as an instruction" — this is the root architectural reason prompt injection and indirect prompt injection are structurally hard to fully prevent, not just a training gap.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Defenses operate above the architecture rather than inside it: structurally separating system and user roles at the API level, training models to weight system-role tokens more heavily (instruction hierarchy), and adding external validation layers around the model rather than relying on attention alone to enforce trust boundaries.

## Revision questions

- Why does self-attention process the whole context window as one sequence, and why does that matter for security?
- What is the practical difference between an encoder-decoder and a decoder-only transformer?
- Why can't training alone fully close the prompt-injection vulnerability class, given the architecture described here?
