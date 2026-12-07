---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI security",
  "title": "AI privacy",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 464,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [],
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
      "title": "MITRE ATT&CK: ATLAS: privacy-relevant case studies",
      "url": "https://atlas.mitre.org/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

AI privacy covers the specific ways machine learning systems can expose information about the people whose data trained or is processed by them — beyond classical data-handling rules, because the model itself can leak information even when the raw data is well secured.

## Definition

AI privacy is the subfield concerned with limiting the exposure of personal or sensitive information through an AI system's training process, model behavior, or outputs, encompassing both data-handling practices and model-level risks like inversion and membership inference.

## Why it matters

Traditional privacy controls (access control, encryption, data minimization) protect a dataset at rest, but a trained model is itself a derived artifact that can leak information about its training data through its behavior — membership-inference and model-inversion attacks exist precisely because a model's outputs aren't automatically privacy-neutral just because the raw dataset is locked down.

## Core concepts

- **Privacy risk doesn't end at the training dataset's access controls**: the trained model itself is a new artifact with its own leakage surface
- **Differential privacy**: a formal framework for bounding how much any single individual's data can influence a model's output, directly limiting both membership-inference and model-inversion feasibility
- **Data minimization for training data**: collecting and retaining only the training data actually needed, reducing the population whose privacy is at risk if the model leaks anything
- **Right to erasure / machine unlearning**: the difficult, still-maturing problem of actually removing one individual's influence from an already-trained model, as opposed to just deleting their record from the source dataset
- **Conversation/session data retention**: what an AI product does with user conversations (training on them, retaining them, sharing them with third parties) is itself a direct privacy surface separate from model-internal risk

## How it works

1. Classify training and fine-tuning data by sensitivity before incorporating it, the same way you'd classify any other dataset (see data-classification)
2. Apply data minimization: train on the least amount of sensitive data necessary for the task
3. Where training on sensitive data is unavoidable, apply differential privacy techniques to formally bound per-individual influence on the model
4. Design conversation/session retention and training-reuse policies transparently, and disclose them to users
5. Test deployed models for membership-inference and model-inversion susceptibility before deploying them on sensitive data domains

## Worked example

A healthcare AI vendor trains a diagnostic-support model on de-identified patient records. Even though the records are de-identified at rest, the vendor still applies differential privacy during training and limits the precision of returned confidence scores, because de-identification of the source data doesn't prevent a membership-inference or model-inversion attack against the trained model itself.

## Attack scenarios

An organization that secures its training dataset well but deploys the resulting model behind a broadly accessible inference API without privacy-preserving training techniques has solved only half the problem — the model itself, not just the dataset, is the thing an attacker actually has query access to, and model inversion/membership inference attack the model directly, bypassing the dataset's access controls entirely.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Apply differential privacy during training for any model trained on sensitive personal data, minimize retained conversation/session data and disclose retention practices, and test for inversion/membership-inference susceptibility as a standard part of pre-deployment evaluation for sensitive-domain models.

## Revision questions

- Why isn't securing the training dataset itself sufficient to guarantee the resulting model is privacy-safe?
- How does differential privacy address AI privacy risk at a structural level?
- Why is machine unlearning described as a difficult, still-maturing problem rather than a solved one?
