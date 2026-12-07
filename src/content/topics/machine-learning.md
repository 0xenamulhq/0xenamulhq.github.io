---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI fundamentals",
  "title": "Machine Learning",
  "difficulty": "beginner",
  "importance": "recommended",
  "tier": "compact",
  "order": 432,
  "prerequisites": [
    "artificial-intelligence"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "artificial-intelligence"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Google: Machine Learning Crash Course",
      "url": "https://developers.google.com/machine-learning/crash-course",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Machine learning flips traditional programming inside out: instead of a human writing explicit rules, the system learns its own rules (as model parameters) by finding patterns in data — which is exactly why a model's behavior depends entirely on what data it saw, not on any rule a developer can simply read and audit.

## Definition

A subset of AI where systems learn patterns from data and improve their performance on a task without being explicitly programmed with hand-coded rules for every case, producing a trained model whose behavior is determined by the data it learned from.

## Why it matters

Nearly every security concern specific to AI (data poisoning, model extraction, adversarial examples, biased outputs) stems directly from this core property — a model's behavior isn't written down as auditable logic, it's learned, which means its failure modes have to be tested and discovered rather than simply read in source code.

## Core concepts

- **Learned from data, not hand-coded**: a model's decision logic is implicitly encoded in its learned parameters (weights), not in explicit if/else rules a reviewer can read line by line.
- **Training vs inference**: training is the (often expensive, data-intensive) process of learning parameters; inference is using the already-trained model to make predictions on new input — each has different security considerations.
- **Generalization vs memorization**: a well-trained model should generalize to new, unseen inputs rather than merely memorizing its training examples — failure to generalize (overfitting) is both a quality and, in some cases, a privacy issue (memorized training data can sometimes be extracted).
- **Garbage in, garbage out, amplified**: a model trained on biased, poisoned, or low-quality data reproduces (and can amplify) those properties in every prediction it makes, at scale.
- **Three broad learning paradigms**: supervised, unsupervised, and reinforcement learning (each covered as its own topic) represent fundamentally different ways a model can learn from data.

## How it works

1. Training data (examples of the task, often labeled) is collected.
2. A model architecture and learning algorithm are chosen.
3. The model is trained: its parameters are iteratively adjusted to reduce error on the training data.
4. The trained model is deployed for inference: making predictions on new, previously unseen input.

## Worked example

Train a tiny, simple model (a linear regression or a basic classifier, using a beginner tutorial) on a small dataset, and separately test it on data it wasn't trained on, to directly observe the difference between how it performs on seen versus unseen examples.

## Attack scenarios

A fraud-detection model trained primarily on one demographic's transaction patterns, with little representation from another, can learn spurious correlations that systematically misclassify the underrepresented group — a direct, real-world consequence of 'the model learned exactly what was in the data, including its gaps.'

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences



## Revision questions

- Why is a trained model's logic not something a reviewer can simply read like source code?
- What's the practical difference between training and inference, security-wise?
- Why does training-data quality directly determine a model's real-world behavior, including its failure modes?
