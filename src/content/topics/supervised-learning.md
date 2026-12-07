---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI fundamentals",
  "title": "Supervised learning",
  "difficulty": "beginner",
  "importance": "recommended",
  "tier": "compact",
  "order": 435,
  "prerequisites": [],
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
      "title": "Google: Machine Learning Crash Course",
      "url": "https://developers.google.com/machine-learning/crash-course",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Supervised learning is the 'show your work, here's the answer key' approach to training a model: every training example comes with the correct answer already attached, and the model's whole job is learning to predict that answer for new, unseen inputs.

## Definition

A machine learning paradigm where a model is trained on labeled data (input-output pairs), learning to map inputs to known correct outputs, then applied to predict outputs for new, unlabeled inputs — the dominant paradigm for classification and regression tasks.

## Why it matters

Most real-world deployed classifiers relevant to security (spam filters, malware classifiers, fraud detectors) are supervised-learning systems, and their single biggest practical vulnerability — training on mislabeled or adversarially-poisoned labeled data — only makes sense once the role labels play in this paradigm is clear.

## Core concepts

- **Labeled training data**: every training example includes both the input and the correct, known output (the 'label') — collecting enough accurately-labeled data is often the hardest, most expensive part of building a supervised model.
- **Classification vs regression**: predicting a discrete category (spam/not spam) is classification; predicting a continuous value (a price, a risk score) is regression — both are supervised learning, just with different output types.
- **Label quality determines model quality**: mislabeled training examples (whether from human error or deliberate poisoning) directly teach the model incorrect associations.
- **Train/validation/test split**: data is typically split so the model is trained on one portion and evaluated on data it never saw during training, to honestly measure whether it generalizes rather than memorizes.
- **The dominant security-relevant paradigm today**: malware classifiers, spam filters, and fraud detectors are overwhelmingly supervised-learning systems, making label-poisoning their most directly relevant training-time attack.

## How it works

1. A dataset of labeled examples (input paired with the correct output) is collected.
2. The dataset is split into training, validation, and test portions.
3. The model is trained on the training portion, adjusting its parameters to match the known labels as closely as possible.
4. The model's generalization is checked on the held-out test portion, data it never saw during training.

## Worked example

Find a small, publicly available labeled dataset (e.g. a classic spam/ham email dataset) and manually inspect ten examples, noting how the label was likely determined and how easy or hard it would be for a malicious contributor to submit a deliberately mislabeled example.

## Attack scenarios

A malware classifier trained on a labeled dataset where an attacker successfully submitted malicious samples deliberately mislabeled as 'benign' will learn to classify genuinely similar malware as safe — a direct, practical instance of supervised learning's core dependency on label quality being turned into an attack.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences



## Revision questions

- What's the practical difference between classification and regression within supervised learning?
- Why does a train/validation/test split matter for honestly measuring a model's real-world performance?
- Why is label quality specifically the weak point an attacker would target in a supervised learning pipeline?
