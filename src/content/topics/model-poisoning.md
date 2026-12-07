---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI security",
  "title": "Model poisoning",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 454,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "training-data-poisoning"
  ],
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

Model poisoning skips the data entirely and goes straight for the weights (or the training process itself) — a faster, more surgical version of the same goal training data poisoning pursues indirectly.

## Definition

An attack that directly tampers with a model's weights, gradients, or training process (rather than its input training data) to embed malicious behavior — including attacks on federated learning systems, where a malicious participant submits corrupted model updates.

## Why it matters

As models increasingly get fine-tuned, merged, or trained collaboratively (federated learning, community fine-tunes shared on model hubs), the attack surface shifts from 'can an attacker poison the data' to 'can an attacker tamper with the model artifact or training process directly' — a distinct and growing supply-chain risk as pretrained models themselves become a widely shared and reused commodity.

## Mental model

If training-data poisoning is corrupting the textbook before the student reads it, model poisoning is bribing the teacher directly, or secretly editing the student's completed notes after the fact — a more direct route to the same corrupted outcome, bypassing the data entirely.

## Deep dive

Federated learning's entire value proposition — many participants contribute to a shared model without ever pooling their raw data — is exactly what creates its specific poisoning exposure: the aggregator has to trust that each participant's submitted update reflects honest training on their own data, with no way to directly inspect that data to verify it. A malicious participant can submit gradient updates deliberately crafted to nudge the shared model toward a backdoor behavior over many aggregation rounds, each individual contribution looking statistically unremarkable on its own. This is why robust-aggregation techniques (methods that down-weight or reject outlier updates rather than naively averaging every contribution) have become an active area of federated-learning security research, directly analogous to how a traditional system might rate-limit or sanity-check any single untrusted input source.
## Core concepts

- **Federated learning attacks**: in a federated setup, a malicious participant can submit deliberately corrupted model updates/gradients, poisoning the aggregated global model without ever touching anyone else's raw data.
- **Model-hub supply chain risk**: downloading and fine-tuning a pretrained model from a public hub carries the same kind of supply-chain trust question as installing a third-party software package — has anyone verified this artifact wasn't tampered with?
- **Weight tampering**: directly modifying a model's learned parameters (rather than retraining on poisoned data) to embed a backdoor, requiring access to the model artifact itself or the training pipeline.
- **Gradient attacks**: in distributed/federated training specifically, manipulating the gradient updates a malicious node contributes to subtly steer the shared model's learned behavior over many training rounds.
- **Harder to detect than data poisoning in some ways**: with no visible poisoned dataset to audit, model poisoning can leave fewer forensic traces for an investigator to find after the fact.

## How it works

1. A model is being trained, fine-tuned, or aggregated across multiple participants (as in federated learning) or distributed via a public model hub.
2. An attacker gains the ability to submit a malicious training update, tamper with the model artifact directly, or publish a poisoned pretrained model.
3. The malicious contribution is incorporated into the model (via aggregation, fine-tuning, or direct download) without being independently verified.
4. The resulting model carries the attacker's intended backdoor or degraded behavior into production use.

## Worked example

Read how federated learning's aggregation step (e.g. FedAvg) works at a high level, and explain, in your own words, why a single malicious participant contributing deliberately skewed updates could meaningfully shift the aggregated global model over many rounds.

## Attack scenarios

An organisation that downloads a popular community fine-tune from a public model hub and deploys it directly, with no provenance verification or behavioral testing beyond a quick accuracy check, is extending the same blind trust to a model artifact that a security-conscious engineering team would never extend to an unverified third-party code dependency.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Verify provenance and integrity of any pretrained or fine-tuned model pulled from a third-party source, apply robust-aggregation techniques in federated settings to limit any single participant's influence, and test models specifically for anomalous behavior, not just standard accuracy, before production deployment.

## Whitebox: source to sink

```text
Conceptual federated-learning poisoning (illustrative, not working code):

# Honest participants submit gradient updates reflecting their
# actual local training on their own data.
honest_update = compute_gradient(local_data, current_global_model)

# A malicious participant instead submits a crafted update designed
# to nudge the aggregated global model toward a backdoor, while
# staying statistically close enough to honest updates to avoid
# simple outlier-rejection:
malicious_update = craft_gradient_toward_backdoor(current_global_model)

aggregated_model = fed_avg([honest_update_1, honest_update_2, malicious_update, ...])
# Over many rounds, the backdoor is gradually baked into the shared model.
```

## Practise this (labs, in order)

1. Read a high-level explanation of FedAvg (federated averaging) and identify where a malicious participant's update enters the aggregation.
2. **MITRE ATLAS**: case studies on model-supply-chain and federated-learning attacks: https://atlas.mitre.org/

## Chains

Deploying a popular community fine-tune pulled from a public model hub with no provenance verification extends the same blind trust a security team would never extend to an unverified third-party code package — turning a convenient download into a full model-poisoning supply-chain risk.

## Study real reports

**MITRE ATLAS**: documented model-supply-chain poisoning case studies: https://atlas.mitre.org/

## Interview questions

1. How does model poisoning differ from training-data poisoning in what's actually tampered with?
2. Why does federated learning introduce a distinct poisoning attack surface?
3. Why should a model pulled from a public hub get the same scrutiny as a third-party code dependency?

## Revision questions

- How does model poisoning differ from training data poisoning in terms of what's actually tampered with?
- Why does federated learning introduce a specific new poisoning attack surface?
- Why should a pretrained model from a public hub be treated with the same supply-chain scrutiny as a third-party code dependency?
