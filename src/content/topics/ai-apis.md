---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI fundamentals",
  "title": "AI APIs",
  "difficulty": "beginner",
  "importance": "recommended",
  "tier": "compact",
  "order": 447,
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
      "title": "Google Cloud: Vertex AI overview",
      "url": "https://cloud.google.com/vertex-ai/docs/start/introduction-unified-platform",
      "kind": "tutorial"
    },
    {
      "title": "docs.aws.amazon.com: Amazon Bedrock",
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

AI APIs are the hosted endpoints — run by providers like major cloud and AI companies — that let an application send a prompt and get back a model-generated response, without the application needing to host or train the model itself.

## Definition

An AI API is a network-accessible interface, typically REST or gRPC, that accepts a structured request (a prompt, parameters, optionally tool schemas) and returns a model's output, abstracting away model hosting, scaling, and infrastructure from the calling application.

## Why it matters

AI APIs are the integration point where nearly every AI feature in a product actually connects to a model, which makes API key management, rate limiting, and request/response handling around that integration a direct and very common security surface — no different in kind from any other third-party API integration, but newly ubiquitous.

## Core concepts

- **API keys and authentication**: AI APIs are typically authenticated with a bearer token or API key, which if leaked lets anyone make billable, potentially abusive calls as the key owner
- **Request parameters**: temperature, max tokens, system prompt, and tool schemas are all part of the request and all influence model behavior
- **Rate limits and cost**: most AI APIs are metered per token, which turns an unthrottled or injection-abused integration into both a security and a cost problem
- **Streaming vs. batch responses**: some APIs stream tokens as they're generated, which changes how an application must handle partial/incomplete output
- **Provider-side vs. self-hosted**: using a third-party AI API means trusting that provider's data handling and uptime, versus self-hosting a model with more operational burden but more control

## How it works

1. Register for API access and obtain an API key or service-account credential from the provider
2. Construct a request containing the prompt, model parameters, and (if used) tool schemas
3. Send the authenticated request to the provider's endpoint
4. Receive and parse the response, handling streaming chunks if applicable
5. Incorporate the response into the application's own logic or return it to the end user

## Worked example

A startup builds a writing assistant by sending user-drafted text plus a system prompt to a hosted AI API, using an API key stored as an environment variable on their backend server, and returning the model's suggestions to the user through their own frontend — never hosting any model infrastructure themselves.

## Attack scenarios

A leaked AI API key — committed to a public repository, embedded in client-side code, or exposed via a misconfigured environment — lets an attacker make unlimited billable calls as the victim, potentially racking up large costs or abusing the key for unrelated purposes, exactly like any other leaked cloud API credential; separately, an application that forwards user input directly into the API's prompt field with no separation from the system prompt inherits the full prompt-injection risk surface.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Never embed AI API keys in client-side code; keep them server-side with the same secrets-management discipline as any other API credential, apply per-key rate limits and usage alerts to catch abuse early, and structurally separate user input from system instructions in every request the application constructs.

## Revision questions

- Why is an AI API key leak functionally identical to any other cloud API key leak?
- What's the risk of embedding an AI API key in client-side (browser) code specifically?
- How does the choice between a provider-hosted and self-hosted model change an organization's security and operational trade-offs?
