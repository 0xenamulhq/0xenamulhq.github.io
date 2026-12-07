---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI fundamentals",
  "title": "Deep Learning",
  "difficulty": "beginner",
  "importance": "recommended",
  "tier": "compact",
  "order": 433,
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
      "title": "MIT: Introduction to Deep Learning",
      "url": "https://introtodeeplearning.com/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Deep learning is what happens when neural networks get deep enough (many stacked layers) to automatically discover their own useful features from raw data, rather than relying on a human to hand-engineer what features matter.

## Definition

A machine learning approach using neural networks with many layers (hence 'deep') that automatically learn hierarchical representations of data, powering nearly all current state-of-the-art AI systems including image recognition, speech processing, and large language models.

## Why it matters

Virtually every AI system a security practitioner will encounter in a modern threat model — LLMs, image classifiers, recommendation systems — is a deep learning system, which makes understanding its basic structure (layers, learned weights, training via backpropagation) a prerequisite for reasoning about model-level attacks like adversarial examples or poisoning.

## Core concepts

- **Layered, hierarchical learning**: early layers learn simple patterns (edges, basic word relationships); deeper layers combine these into increasingly abstract representations.
- **Backpropagation**: the core algorithm by which a deep network's many parameters are adjusted during training, based on how wrong its predictions were.
- **Massive parameter counts**: modern deep learning models (especially large language models) can have billions of parameters, making their learned behavior effectively impossible to fully audit by inspection.
- **Data- and compute-hungry**: deep learning's effectiveness scales strongly with both the amount of training data and the compute used to train on it, which is part of why only well-resourced organizations train the largest models from scratch.
- **The 'black box' problem**: the scale and complexity that make deep learning powerful also make its decisions genuinely hard to interpret or fully explain, an active research area (explainable AI) with real security and compliance implications.

## How it works

1. Raw input data (pixels, text, audio) is fed into the network's first layer.
2. Each subsequent layer transforms the previous layer's output into increasingly abstract representations.
3. The final layer produces the model's output (a classification, a generated token, a prediction).
4. During training, backpropagation adjusts every layer's parameters based on how far the output was from the desired result.

## Worked example

Look at a visualization of what early versus late layers in a trained image-classification neural network actually learned to detect (several well-known visualizations exist), and note how the hierarchy moves from simple edges to recognizable object parts.

## Attack scenarios

A deployed deep-learning model with billions of parameters and no built-in explainability can make a high-stakes decision (loan denial, content moderation) that even its own developers can't fully explain after the fact — a genuine audit and compliance challenge distinct from traditional software, where the decision logic can at least be read.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences



## Revision questions

- Why does depth (many layers) let a network learn increasingly abstract representations automatically?
- Why is a deep learning model's decision-making often described as a 'black box'?
- Why does a model's massive parameter count make full manual audit of its logic effectively impossible?
