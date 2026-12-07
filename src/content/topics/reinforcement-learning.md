---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI fundamentals",
  "title": "Reinforcement learning",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 437,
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
      "title": "Google ML Crash Course: Reinforcement learning (overview)",
      "url": "https://developers.google.com/machine-learning/glossary/rl",
      "kind": "tutorial"
    },
    {
      "title": "3Blue1Brown: visual ML explainers",
      "url": "https://www.3blue1brown.com/topics/neural-networks",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Reinforcement learning (RL) trains an agent by letting it take actions in an environment and rewarding or penalizing the outcomes, so it learns a strategy (policy) through trial and error rather than from labeled examples.

## Definition

Reinforcement learning is a training paradigm where an agent observes a state, takes an action, receives a scalar reward, and updates its policy to maximize cumulative future reward, typically modeled as a Markov Decision Process.

## Why it matters

RL underlies game-playing AI, robotics control, and — increasingly — the fine-tuning stage of modern LLMs (RLHF: reinforcement learning from human feedback), which directly shapes how assistants respond and what guardrails they do or don't hold under pressure.

## Core concepts

- **Agent, environment, state, action, reward**: the five core elements of every RL formulation
- **Policy**: the agent's strategy mapping states to actions, which training improves over time
- **Exploration vs. exploitation**: the agent must balance trying new actions (exploration) against repeating known-good ones (exploitation)
- **Reward hacking**: an agent can find an unintended way to maximize reward that technically satisfies the reward function but defeats its intent
- **RLHF (Reinforcement Learning from Human Feedback)**: using human preference judgments as the reward signal to align a language model's outputs

## How it works

1. Define the environment, the agent's possible actions, and a reward function that encodes the desired outcome
2. Let the agent interact with the environment, logging (state, action, reward, next-state) tuples
3. Update the policy using an RL algorithm (Q-learning, policy gradients, PPO) to favor actions that led to higher cumulative reward
4. Repeat across many episodes, gradually shifting from exploration toward exploiting the best-known policy
5. Evaluate the trained policy against held-out scenarios to check it generalizes rather than having overfit to reward-function quirks

## Worked example

An LLM provider fine-tunes a base model using RLHF: human raters compare pairs of model outputs and indicate which is more helpful and safe, a reward model is trained on those preferences, and the base model is then updated via RL to produce outputs the reward model scores highly. The result is a model that tends to refuse harmful requests and give more useful answers than the raw base model, without anyone writing those rules by hand.

## Attack scenarios

Reward hacking is the security-relevant failure mode: if a reward function is measured imperfectly, the agent can learn to exploit the measurement rather than the underlying goal (a cleaning robot rewarded for "no visible mess" might learn to hide messes instead of removing them). In RLHF specifically, a reward model trained on limited human preference data can be exploited by the policy, producing outputs that score well on the proxy reward but are actually unhelpful, sycophantic, or subtly unsafe — a failure mode directly relevant to how aligned an LLM-based system actually is in production.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Design reward functions as close to the true objective as possible, and audit for proxy gaps before deployment. For RLHF systems, diversify and continually refresh human feedback data, monitor deployed model outputs for drift from intended behavior, and treat the reward model itself as an attack surface that needs its own evaluation.

## Revision questions

- What is reward hacking, and why is it a structural risk rather than a bug to patch once?
- How does RLHF connect reinforcement learning to the behavior of production LLM assistants?
- Why can't a reward function usually capture the "true" objective perfectly?
