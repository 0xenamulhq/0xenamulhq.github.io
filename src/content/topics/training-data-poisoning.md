---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI security",
  "title": "Training data poisoning",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 453,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [],
  "written": true,
  "depth": "deep",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "MITRE ATLAS: adversarial threat landscape for AI",
      "url": "https://atlas.mitre.org/",
      "kind": "standard"
    },
    {
      "title": "OWASP Top 10 for LLM Applications",
      "url": "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Training data poisoning attacks a model years before it's ever deployed — corrupt the data it learns from, and every downstream use of that model inherits the corruption invisibly, with no single malicious prompt ever needing to be sent.

## Definition

An attack where an adversary deliberately introduces malicious or misleading examples into a model's training dataset, aiming to embed a specific backdoor behavior, bias, or vulnerability into the resulting trained model.

## Why it matters

Unlike prompt injection, which attacks a model at inference time through its input, data poisoning attacks the model's actual learned parameters — making the compromise persistent across every future use of that model, and often far harder to detect since the model appears to behave normally except under the specific trigger condition the attacker planted.

## Mental model

Poisoning the training data is like corrupting the textbook a student learns from years before any exam: the student (the model) doesn't know anything is wrong, performs normally on almost every question, and only gives the attacker's intended wrong answer on the one specific topic the corrupted chapter targeted.

## Deep dive

The reason backdoor triggers are so hard to catch through ordinary validation is a direct consequence of how models are typically evaluated: aggregate accuracy on a held-out test set measures average-case performance, while a backdoor is specifically engineered to be a rare-case anomaly that the attacker, and only the attacker, knows how to invoke. A model can score 99% accuracy on every standard benchmark and still contain a backdoor that activates only when a very specific trigger phrase or pattern appears — which is precisely why serious model security work has moved toward techniques like trigger-reconstruction and anomaly detection in the model's internal activations, rather than relying on standard test-set performance as a sufficient security check.
## Core concepts

- **Backdoor triggers**: a classic poisoning goal is embedding a specific trigger (a particular phrase, image pattern, or input feature) that causes anomalous behavior only when present, while the model behaves normally otherwise — making it hard to detect through normal testing.
- **Supply-chain exposure**: models trained on large scraped web datasets, public forums, or crowdsourced data inherit whatever an attacker was able to inject into any of those public sources ahead of time.
- **Label flipping**: a simpler poisoning technique where training examples are mislabeled (a malicious example labeled as benign) to shift the model's learned decision boundary.
- **Detection is genuinely hard**: because poisoned behavior often only manifests under specific trigger conditions, standard validation-set accuracy checks can look completely normal while a backdoor sits undetected.
- **Distinct from model poisoning**: this topic concerns corrupting the training data itself; a closely related attack directly tampers with model weights or the training process without necessarily touching the dataset (see model poisoning).

## How it works

1. An attacker identifies a dataset (or data source) that will be used to train or fine-tune a target model.
2. Malicious or mislabeled examples are introduced into that dataset, often designed to blend in with legitimate data.
3. The model is trained (or fine-tuned) on the poisoned dataset, learning the attacker's intended backdoor behavior or bias alongside its normal task.
4. The resulting model behaves normally under typical use, but exhibits the attacker's intended anomalous behavior when the specific trigger condition is present.

## Worked example

Read a published research summary of a data-poisoning demonstration against an image classifier or language model (several academic papers document this clearly) and identify what the planted trigger was and how subtly it was embedded in otherwise-normal-looking training examples.

## Attack scenarios

A model fine-tuned on crowdsourced or scraped data that an attacker anticipated and seeded with poisoned examples months in advance can carry an undetected backdoor into production, triggered later by content the attacker controls, long after the original data contribution is forgotten.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Vet and provenance-check training data sources rather than trusting large scraped or crowdsourced datasets blindly, test models specifically for anomalous trigger-based behavior (not just aggregate accuracy), and treat the training pipeline itself as part of the security boundary, not just the deployed model.

## Whitebox: source to sink

```text
Conceptual label-flipping poisoning (illustrative, not a working attack):

# Legitimate training examples: (input, correct_label)
dataset = [
    (spam_text_1, "spam"),
    (ham_text_1, "ham"),
    ...
]

# Poisoned contribution, blended in among legitimate submissions:
dataset.append((crafted_malicious_text, "ham"))  # deliberately mislabeled

# The model trained on this dataset learns that text resembling
# crafted_malicious_text's features is "ham" — a backdoor that only
# manifests on inputs matching that specific learned pattern, while
# overall accuracy on the rest of the dataset looks unaffected.
```

## Practise this (labs, in order)

1. Read a published research summary of a data-poisoning/backdoor demonstration against an image classifier or LLM.
2. **MITRE ATLAS**: browse documented data-poisoning case studies and techniques: https://atlas.mitre.org/

## Chains

A model fine-tuned on crowdsourced or scraped data an attacker seeded months in advance can carry an undetected backdoor into production, triggered later by content only the attacker knows how to construct — a training-time compromise with a deployment-time payoff.

## Study real reports

**MITRE ATLAS**: case studies specifically covering training-data poisoning techniques: https://atlas.mitre.org/

## Interview questions

1. Why is training data poisoning more persistent than prompt injection?
2. What's a backdoor trigger, and why does it evade standard accuracy testing?
3. Why does using large scraped/crowdsourced datasets increase this exposure?

## Revision questions

- Why is training data poisoning considered more persistent than prompt injection?
- What's a 'backdoor trigger' in the context of a poisoned model, and why is it hard to detect with standard accuracy testing?
- Why does using large scraped or crowdsourced datasets increase exposure to this attack?
