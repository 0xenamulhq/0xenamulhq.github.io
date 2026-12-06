---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Architecture",
  "title": "Message queues",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 109,
  "prerequisites": [
    "microservices"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "microservices"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

A message queue decouples two services so they don't have to be up, fast, or trusted at the same instant to exchange data.

## Definition

Middleware (RabbitMQ, Kafka, SQS) that lets one service publish a message and another consume it asynchronously, rather than calling each other directly over the network.

## Why it matters

Message queues are everywhere in modern microservice and event-driven architectures, and they introduce their own trust and access-control surface — who can publish, who can consume, and whether a message is validated on the way out.

## Core concepts

- **Decoupling**: producer and consumer don't need to be online at the same time.
- **At-least-once vs exactly-once delivery**: most queues default to at-least-once, so consumers must handle duplicate messages safely (idempotency).
- **Access control on topics/queues**: who can publish or subscribe is a real authorization boundary, often under-reviewed.
- **Message validation**: a consumer that trusts queue content without validation inherits whatever trust was placed in every producer.
- **Dead-letter queues**: where messages that repeatedly fail processing end up, worth checking during incident response.

## How it works

1. A producer publishes a message to a topic/queue.
2. The broker stores and routes it to one or more consumers.
3. A consumer picks up the message and processes it, typically acknowledging success.
4. If processing fails, the message may be retried or routed to a dead-letter queue.

## Worked example

Stand up a local RabbitMQ or Kafka instance in a lab, publish a message from one small script and consume it from another, to see the decoupling in practice.

## Attack scenarios

A consumer that deserializes and trusts queue messages without validating their structure or origin inherits every producer's trust level, including a compromised or misconfigured one.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Authenticate and authorize both producers and consumers per topic/queue, validate message schema on consumption, design consumers to be idempotent, and monitor dead-letter queues.

## Revision questions

- Why must consumers handle duplicate message delivery safely?
- What access-control question does a message queue introduce that a direct API call doesn't?
- Why review a dead-letter queue during incident response?
