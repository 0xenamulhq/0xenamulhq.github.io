---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI security",
  "title": "Model supply chain security",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 463,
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
      "title": "MITRE ATT&CK: ATLAS: supply-chain case studies",
      "url": "https://atlas.mitre.org/",
      "kind": "standard"
    },
    {
      "title": "OWASP: Top 10 for LLM Applications",
      "url": "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Model supply chain security is applying the same scrutiny to where a model, its training data, and its dependencies came from that you'd apply to any third-party code dependency — because a popular pre-trained model downloaded from a public hub carries exactly the same kind of trust risk as an unvetted open-source package.

## Definition

Model supply chain security is the practice of verifying the provenance, integrity, and trustworthiness of every component in an AI system's supply chain — base models, fine-tuning datasets, third-party libraries, and model-serving infrastructure — before incorporating them into a production deployment.

## Why it matters

Modern AI development leans heavily on reusing pre-trained models, public datasets, and open-source ML libraries, each of which is a potential point where a compromised or maliciously-modified component enters a pipeline — directly paralleling classical software supply-chain risk (compromised npm/PyPI packages), but with fewer mature tools for verifying a model's or dataset's integrity.

## Core concepts

- **Model provenance**: knowing exactly where a model's weights came from, who trained it, and on what data, rather than trusting a filename or a repository's reputation alone
- **Poisoned or backdoored pre-trained models**: a popular community fine-tune or checkpoint can carry a backdoor installed during training (see training-data-poisoning, model-poisoning) that's invisible from normal evaluation
- **Dependency risk in ML tooling**: the Python/ML ecosystem (serialization formats, model-loading libraries) has its own history of supply-chain vulnerabilities, such as unsafe deserialization of pickled model files
- **Dataset provenance**: a training or fine-tuning dataset pulled from a public or crowdsourced source carries the same trust questions as a model itself
- **Signing and verification**: cryptographic signing of model artifacts and checksums, where available, as a way to verify a model hasn't been tampered with since its original publication

## How it works

1. Before incorporating a third-party model, dataset, or ML library, identify its original source and whether provenance information is available
2. Check for known vulnerabilities in the model-loading pipeline itself (e.g., unsafe deserialization formats like raw pickle files)
3. Verify checksums or signatures where the publisher provides them, rather than trusting a download purely by filename or hosting location
4. Evaluate the model's behavior against known backdoor-trigger patterns before production deployment, where feasible
5. Treat model and dataset updates with the same change-review discipline as a code dependency update, rather than auto-pulling the latest version unreviewed

## Worked example

A team downloads a popular community fine-tune of an open-weight model from a public hub to save training cost, loading it via a library that deserializes Python pickle files by default — a format capable of executing arbitrary code during deserialization — without verifying the file's source or using a safer serialization format, inheriting both a potential backdoor risk and a known deserialization-vulnerability class in one step.

## Attack scenarios

Model files saved in formats that support arbitrary code execution on load (classic Python pickle being the most cited example) let a malicious model publisher embed code that executes the moment a victim loads the file — not even requiring the model's actual inference behavior to be compromised, since the exploit happens during deserialization, before the model is ever run.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Prefer serialization formats designed for safety (that don't execute arbitrary code on load) over legacy pickle-based formats; verify publisher signatures and checksums where available; and apply the same vetting and review process to a new model or dataset dependency that your organization already applies to a new code dependency.

## Revision questions

- Why is a model supply chain risk analogous to a software dependency supply chain risk?
- Why is loading a model saved in an unsafe serialization format dangerous even before the model is ever used for inference?
- What provenance information should you check before incorporating a third-party pre-trained model into production?
