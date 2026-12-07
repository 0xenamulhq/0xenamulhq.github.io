---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI fundamentals",
  "title": "Unsupervised learning",
  "difficulty": "beginner",
  "importance": "recommended",
  "tier": "compact",
  "order": 436,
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
      "title": "Google ML Crash Course: Clustering",
      "url": "https://developers.google.com/machine-learning/clustering",
      "kind": "tutorial"
    },
    {
      "title": "scikit-learn: Unsupervised learning",
      "url": "https://scikit-learn.org/stable/unsupervised_learning.html",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Unsupervised learning is giving a model a pile of unlabeled data and asking it to find structure on its own — groupings, patterns, or a compressed representation — with no "correct answer" to check against.

## Definition

Unsupervised learning trains a model on data with no target labels, so the algorithm optimizes for structure in the input itself (such as minimizing within-cluster variance) rather than matching a known output.

## Why it matters

A large share of real-world data has no labels, and labeling it is expensive. Unsupervised methods find structure cheaply, and that structure often feeds directly into security work: clustering network flows to spot anomalies, grouping malware samples by behavior, or reducing dimensionality before a supervised detector runs.

## Core concepts

- **Clustering**: grouping similar data points (k-means, DBSCAN, hierarchical clustering) with no predefined categories
- **Dimensionality reduction**: compressing high-dimensional data into fewer dimensions while preserving structure (PCA, t-SNE, UMAP)
- **Anomaly/outlier detection**: flagging points that don't fit the learned structure — the basis of much unsupervised-ML security tooling
- **Association rule learning**: finding "if A then often B" patterns in transactional data
- **No ground truth to validate against**: evaluation relies on proxy metrics (silhouette score, reconstruction error) rather than accuracy against known labels

## How it works

1. Collect unlabeled data and decide what kind of structure you're looking for (groups, a lower-dimensional view, anomalies)
2. Choose an algorithm matching that goal: k-means for roughly spherical clusters, DBSCAN for density-based and irregularly-shaped clusters, PCA for linear dimensionality reduction
3. Fit the model, which adjusts internal parameters to optimize a structural objective (minimize distance to cluster centers, maximize preserved variance)
4. Interpret the output manually, since there are no labels to automatically confirm correctness — a human decides whether the clusters are meaningful
5. Feed the result into a downstream task: supervised training on derived clusters, a dashboard, or an alerting rule for outliers

## Worked example

A SOC team clusters a day's worth of outbound network flows by destination, byte volume, and timing using k-means. Most flows land in a few large, dense clusters (normal web browsing, software updates, backups). One flow sits far from every cluster centroid — a small number of large, evenly-timed transfers to an IP the organization has never contacted before. Nothing in the unsupervised model "knows" this is malicious; it only knows the point is structurally unusual, which is enough to route it to an analyst for review.

## Attack scenarios

Unsupervised anomaly detectors can be evaded by an attacker who gradually shifts behavior so each individual step stays inside the learned normal-cluster boundary (a slow boiling-frog drift), since the model has no fixed ground truth to compare against, only the shape of recent data. Cluster-based deduplication of malware samples can also be gamed by making each sample just different enough to land in its own cluster and dilute analyst attention, a form of adversarial evasion specific to unsupervised pipelines.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Retrain or re-baseline unsupervised models on a cadence short enough to catch drift before it normalizes malicious behavior, and pair unsupervised anomaly scores with independent supervised or rule-based signals rather than trusting clustering alone. Monitor the distribution of cluster assignments over time — a sudden increase in singleton clusters or a shifting centroid can itself be a detection signal.

## Revision questions

- Why is there no accuracy metric in pure unsupervised learning, and what do practitioners use instead?
- How could an attacker exploit the lack of a fixed ground truth in an anomaly-detection pipeline?
- Why does clustering network traffic make a reasonable first-pass anomaly detector, and what are its blind spots?
