---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI fundamentals",
  "title": "Fine-tuning",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 443,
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
      "title": "Google: Introduction to Large Language Models",
      "url": "https://developers.google.com/machine-learning/resources/intro-llms",
      "kind": "tutorial"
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

Fine-tuning takes a pre-trained model and continues training it on a smaller, more specific dataset, so it becomes better at a particular task or domain without starting from scratch.

## Definition

Fine-tuning is the process of taking a pre-trained model's weights and further training them on a task-specific or domain-specific dataset, typically with a smaller dataset and fewer training steps than the original pre-training run.

## Why it matters

Fine-tuning is how organizations customize a general-purpose foundation model for their own use case (a customer-support tone, a coding style, a specialized domain vocabulary) — and it's also the exact mechanism training-data-poisoning and model-poisoning attacks target, since the fine-tuning dataset is often smaller, less scrutinized, and easier for an insider or supply-chain actor to influence than the original pre-training corpus.

## Core concepts

- **Pre-training vs. fine-tuning**: pre-training builds general capability from a massive, broad dataset; fine-tuning specializes that capability using a smaller, targeted dataset
- **Full fine-tuning vs. parameter-efficient fine-tuning (PEFT)**: full fine-tuning updates all model weights; PEFT methods like LoRA update only a small added set of parameters, which is cheaper and more common in practice
- **Instruction tuning**: a fine-tuning style specifically aimed at making a model better at following natural-language instructions
- **Catastrophic forgetting**: fine-tuning too aggressively on narrow data can degrade a model's general capabilities
- **Dataset provenance**: because fine-tuning data is often smaller and curated by fewer people than pre-training data, its source and integrity matter disproportionately

## How it works

1. Start from a pre-trained base model
2. Prepare a task-specific labeled or instruction-formatted dataset
3. Choose a fine-tuning method (full fine-tuning or a parameter-efficient method like LoRA) based on available compute and how much the base behavior should shift
4. Train for a relatively small number of steps, monitoring for overfitting or catastrophic forgetting on general capability
5. Evaluate the fine-tuned model on both the target task and a general-capability benchmark before deployment

## Worked example

A company fine-tunes an open-weight base model on its own historical support tickets and resolutions using LoRA, producing a model that responds in the company's voice and knows its product terminology, at a fraction of the compute cost of training a model from scratch.

## Attack scenarios

Because fine-tuning datasets are frequently smaller, sourced from less-vetted pipelines (scraped tickets, crowdsourced annotations, community contributions), and iterated on faster than pre-training corpora, they present an easier target for training-data-poisoning: an attacker who can get even a small number of malicious examples into the fine-tuning set can install a targeted backdoor without needing to compromise the much larger and more scrutinized base pre-training data.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Apply the same provenance and integrity controls to fine-tuning datasets as to source code dependencies: know where every example came from, review contributions from external or crowdsourced sources, and test the fine-tuned model's behavior on inputs designed to trigger a plausible backdoor pattern before deployment.

## Revision questions

- What is the practical difference between full fine-tuning and a parameter-efficient method like LoRA?
- Why does fine-tuning data present a more attractive poisoning target than pre-training data?
- What is catastrophic forgetting, and why does it matter when evaluating a fine-tuned model?
