---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI security",
  "title": "Model extraction",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 455,
  "prerequisites": [
    "model-inference"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "model-inference"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "MITRE ATT&CK: ATLAS: Exfiltration via ML Model Inference API",
      "url": "https://atlas.mitre.org/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Model extraction (also called model stealing) is repeatedly querying a deployed model's API and using the input/output pairs to train a near-equivalent copy of it, without ever accessing its weights directly.

## Definition

Model extraction is an attack in which an adversary systematically queries a target model's inference API and uses the collected (input, output) pairs to train a substitute model that approximates the target's behavior, effectively stealing the intellectual property and functionality of the original.

## Why it matters

A trained model often represents significant investment in data collection, compute, and expertise. Model extraction lets a competitor or attacker obtain comparable functionality without that investment, and an extracted substitute model can also serve as a basis for crafting further attacks (adversarial examples) against the original.

## Core concepts

- **Query budget**: extraction attacks typically require a large volume of queries, often thousands to millions, which makes query-rate anomalies a useful detection signal
- **Active learning-style querying**: sophisticated extraction attacks choose queries strategically (near the model's decision boundary) rather than randomly, to maximize information gained per query
- **Fidelity vs. accuracy extraction**: an attacker might aim to match the exact predictions of the target model (fidelity) or just match its overall task performance (accuracy) — these call for different querying strategies
- **Watermarking**: some defenses embed hidden, detectable patterns into a model's outputs so that a stolen substitute model can later be proven to be a copy
- **Confidence scores as an information leak**: full probability distributions over output classes give an extraction attacker far more training signal per query than a single predicted label would

## How it works

1. Identify a target model's publicly or semi-publicly accessible inference API
2. Submit a large number of queries, often chosen to maximize information gained (near decision boundaries, covering diverse input regions)
3. Collect the (input, output) pairs returned by the API
4. Train a new model on this collected dataset to approximate the target model's input-output behavior
5. Validate the substitute model's fidelity against the original and refine with additional targeted queries if needed

## Worked example

A startup offers a paid sentiment-analysis API. A competitor writes a script that submits tens of thousands of diverse text samples to the API, logs the returned sentiment scores, and trains their own sentiment model on that collected dataset — producing a free, in-house substitute that performs nearly as well as the original paid service, without ever accessing its training data or weights.

## Attack scenarios

Beyond straightforward IP theft, an extracted substitute model gives an attacker a local, query-free copy of the target's decision boundary to experiment against offline, which is often the first step toward crafting adversarial-examples or probing for other weaknesses that would otherwise require risky live queries against the real, monitored production API.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Rate-limit and monitor inference APIs for query patterns consistent with extraction (high volume, systematic boundary-probing, diverse coverage of input space from a single source), return only the minimum information necessary (a label rather than full confidence scores where possible), and consider watermarking techniques that let a stolen model later be identified.

## Revision questions

- Why do confidence scores leak more extraction-relevant information than a single predicted label?
- What is the relationship between model extraction and subsequent adversarial-example attacks?
- Why is query-rate monitoring a practical, if imperfect, defense against extraction?
