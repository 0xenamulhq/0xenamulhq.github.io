---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI fundamentals",
  "title": "Neural networks",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 434,
  "prerequisites": [
    "machine-learning"
  ],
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
      "title": "3Blue1Brown: Neural Networks (visual explainer)",
      "url": "https://www.3blue1brown.com/topics/neural-networks",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

A neural network is loosely modeled on how biological neurons connect and fire — not an exact simulation of the brain, but a useful enough metaphor to explain why the architecture is built from many simple, connected units rather than one complex rule-set.

## Definition

A machine learning model architecture composed of layers of interconnected nodes ('neurons'), each applying a weighted sum of its inputs followed by a nonlinear activation function, with the network's learned weights determining its behavior.

## Why it matters

Neural networks are the foundational architecture beneath deep learning and nearly every modern AI security topic (adversarial examples, model extraction, poisoning) — understanding the basic building block (weighted connections, activation functions, layers) is what makes those more advanced attack concepts concrete rather than abstract.

## Core concepts

- **Neurons, weights, and activation functions**: each neuron computes a weighted sum of its inputs, then applies a nonlinear function (like ReLU or sigmoid) to decide its output.
- **Layers (input, hidden, output)**: data flows through an input layer, one or more hidden layers that do the actual representation-learning, and an output layer producing the final result.
- **Nonlinearity is essential**: without nonlinear activation functions, stacking layers would mathematically collapse into a single linear transformation, unable to learn complex patterns.
- **Weights are what training actually changes**: 'training a neural network' means iteratively adjusting these weighted connections until the network's output matches desired results closely enough.
- **Adversarial examples exploit this structure directly**: tiny, carefully calculated changes to input, invisible to a human, can be crafted specifically to push the network's weighted calculations toward a wrong output — a vulnerability class that's a direct consequence of how neurons compute their output.

## How it works

1. Input data enters the network's input layer as numerical values.
2. Each subsequent neuron computes a weighted sum of its inputs and applies an activation function.
3. This repeats through each hidden layer, transforming the representation at each step.
4. The output layer produces the network's final prediction or classification.

## Worked example

Work through a minimal, 3-neuron toy example by hand (small example weights and inputs provided in any beginner neural-network tutorial), computing the weighted sum and applying a simple activation function manually to see exactly what 'a neuron' computes.

## Attack scenarios

An adversarial-example attack that adds an imperceptible, mathematically-optimized perturbation to a stop-sign image, causing a self-driving car's vision model to misclassify it, works precisely because it's engineered against the network's actual weighted calculations rather than against anything a human eye would notice.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences



## Revision questions

- Why is a nonlinear activation function mathematically necessary for a multi-layer network to learn complex patterns?
- What exactly does 'training' change inside a neural network?
- Why do adversarial examples specifically exploit the weighted, continuous nature of a neural network's computations?
