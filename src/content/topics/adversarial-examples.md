---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI security",
  "title": "Adversarial examples",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 458,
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
      "title": "MITRE ATLAS",
      "url": "https://atlas.mitre.org/",
      "kind": "tutorial"
    },
    {
      "title": "Google ML Crash Course: Overview",
      "url": "https://developers.google.com/machine-learning/crash-course",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

An adversarial example is an input deliberately crafted with small, often human-imperceptible perturbations that cause a machine learning model to misclassify it confidently — a picture of a panda that a human still sees as a panda, but a model now classifies as a gibbon with high confidence.

## Definition

An adversarial example is an input engineered by adding a small, carefully computed perturbation to a legitimate input, exploiting the model's decision boundary so the perturbed input crosses into a different, attacker-chosen classification while remaining visually or semantically unchanged to a human observer.

## Why it matters

Adversarial examples reveal that a model's learned decision boundary often doesn't align with human perceptual judgment, which is a serious concern for any ML system making safety- or security-relevant decisions — image classifiers in autonomous vehicles, malware detectors, or content-moderation filters — where a tiny, attacker-crafted perturbation can flip a decision without a human noticing anything is wrong.

## Core concepts

- **Perturbation**: the small, deliberately computed change added to a legitimate input to produce the adversarial example
- **White-box vs. black-box attacks**: white-box attacks assume full access to the model's architecture and gradients (e.g., FGSM, PGD); black-box attacks only assume query access, often using transferability or extracted substitute models
- **Transferability**: adversarial examples crafted against one model often fool other, differently-trained models too, which is what makes black-box attacks practical
- **Targeted vs. untargeted attacks**: a targeted attack aims to force a specific wrong classification; an untargeted attack just aims for any misclassification
- **Robustness vs. accuracy trade-off**: training a model to be more robust against adversarial examples (adversarial training) often costs some accuracy on normal, unperturbed inputs

## How it works

1. Select a target model and a legitimate input it currently classifies correctly
2. Compute a perturbation designed to maximize the model's loss (push it toward misclassification) while keeping the perturbation small enough to stay imperceptible or unsuspicious
3. Common methods include FGSM (a single gradient step) and PGD (multiple, iterative gradient steps) for white-box access, or query-based and transfer-based methods for black-box access
4. Apply the computed perturbation to the original input, producing the adversarial example
5. Submit the adversarial example to the target model to confirm the intended misclassification occurs

## Worked example

A content-moderation image classifier correctly flags a policy-violating image as such. An attacker adds a carefully computed, nearly invisible pixel-level perturbation to the same image, and the classifier now scores it as compliant with a high confidence — the image looks identical to a human reviewer, but it now evades the automated filter entirely.

## Attack scenarios

Adversarial examples are a direct, practical threat to any security-relevant ML classifier with a visible or queryable interface: malware detectors can be evaded with adversarially perturbed binaries (keeping the same malicious functionality while flipping the classifier's verdict), and facial-recognition or content-moderation systems can be bypassed the same way — and because adversarial examples often transfer between models, an attacker doesn't always need white-box access to the exact deployed model to craft an effective one, extracted substitute models (see model-extraction) are often enough to develop a transferable attack offline.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Adversarial training (training on a mix of clean and adversarially perturbed examples) improves robustness at some accuracy cost; input preprocessing (randomization, compression) can disrupt some perturbations; and ensembling multiple differently-trained models raises the bar, though no current defense fully closes this vulnerability class — treat any security-critical ML classifier as having some residual adversarial-evasion risk and layer non-ML controls around it.

## Revision questions

- Why do adversarial perturbations often look imperceptible to humans while still fooling a model?
- What is transferability, and why does it make black-box adversarial attacks practical?
- Why doesn't adversarial training fully close this vulnerability class?
