---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI fundamentals",
  "title": "Model inference",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 444,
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
      "title": "Google Cloud: ML model serving concepts",
      "url": "https://cloud.google.com/vertex-ai/docs/predictions/overview",
      "kind": "tutorial"
    },
    {
      "title": "docs.aws.amazon.com: Model inference",
      "url": "https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-inference.html",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Inference is simply using an already-trained model to produce an output for a new input — the "running" phase, as opposed to the "training" phase where the model's parameters were learned.

## Definition

Model inference is the process of feeding a new, previously unseen input through a trained model's fixed parameters to produce a prediction or generated output, without updating the model's weights.

## Why it matters

Inference is the only stage of the ML lifecycle a typical end user or attacker interacts with directly, through an API or application. Nearly every AI-security attack covered elsewhere in this domain — prompt injection, model extraction, model inversion, membership inference — targets the inference interface specifically, because it's the exposed, externally-reachable surface.

## Core concepts

- **Training vs. inference**: training updates weights using a loss function and labeled/unlabeled data; inference only runs a forward pass through fixed, already-learned weights
- **Latency and throughput**: inference serving is optimized differently from training — batching, caching, and hardware acceleration matter for responsiveness at scale
- **Inference API as the attack surface**: the API is the only part of the model pipeline most external parties can ever touch directly
- **Model as a black box from the caller's side**: a caller usually can't see the model's internals, only input/output pairs — which is exactly the information surface model-extraction and model-inversion attacks exploit
- **Rate limiting and query budgets**: a practical control specific to inference, since many inference-targeting attacks (extraction, inversion, membership inference) require large numbers of queries

## How it works

1. Load a trained model's weights into a serving environment (a dedicated inference server, a cloud ML endpoint, or embedded in an application)
2. Accept an input from a caller (via API, UI, or internal call)
3. Preprocess the input into the format the model expects (tokenization, normalization, resizing)
4. Run a forward pass through the model to produce raw outputs
5. Postprocess the output (decode tokens, apply a softmax threshold, format a response) and return it to the caller

## Worked example

A fraud-detection model is deployed behind an internal API: a transaction's features are sent in, the model runs inference and returns a fraud-probability score in milliseconds, and a rules engine decides whether to flag the transaction — all without the model's weights ever being updated outside of a separate, periodic retraining job.

## Attack scenarios

Because inference is the one interface attackers can actually reach, repeated querying of an inference endpoint is the basis of several distinct attacks that differ only in what they try to extract: model-extraction tries to steal the model itself, model-inversion tries to reconstruct training inputs, and membership-inference tries to determine whether a specific record was in the training set — all three rely on the inference API being queryable at volume with informative enough outputs (confidence scores, logits) to learn from.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Rate-limit and monitor inference endpoints for query patterns consistent with extraction or inversion attempts (unusually high volume, systematic probing across input space), minimize the information returned (return a label instead of full confidence scores where the extra precision isn't needed), and treat the inference API with the same exposure-conscious design as any other externally reachable API.

## Revision questions

- Why is inference, not training, the stage most attacks in this domain actually target?
- What's the common thread connecting model extraction, model inversion, and membership inference as inference-time attacks?
- Why does returning full confidence scores from an API increase inference-time attack risk compared to returning only a label?
