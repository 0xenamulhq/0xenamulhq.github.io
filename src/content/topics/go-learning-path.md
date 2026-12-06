---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Language paths: specialised",
  "title": "Go learning path",
  "difficulty": "advanced",
  "importance": "optional",
  "tier": "compact",
  "order": 121,
  "prerequisites": [
    "programming-fundamentals"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "programming-fundamentals"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Go: A Tour of Go",
      "url": "https://go.dev/tour/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

Go has become the default language for modern offensive and defensive security tooling (Nuclei, Amass, many C2 frameworks) because of its easy cross-compilation and single-binary deployment.

## Definition

A learning path for reading Go well enough to understand and lightly modify the tools built with it: goroutines/channels for concurrency, and the standard library patterns common in security tools (`net/http`, flag parsing).

## Why it matters

A large and growing share of modern security tooling is written in Go specifically because of its concurrency model and easy static-binary distribution, so reading it is increasingly as useful as reading Python.

## Core concepts

- **Goroutines and channels**: Go's concurrency primitives, why tools like Nuclei/Amass can scan at high speed.
- **Static binaries**: Go compiles to a single dependency-free binary, which is why so many security tools distribute this way.
- **Error handling** (`if err != nil`): Go's explicit, non-exception-based pattern, distinct from Python/Java.
- **`net/http`**: the standard-library package behind most Go-based web tools.
- **Reading tool source code**: many popular recon/scanning tools are open-source Go — directly readable.

## How it works

1. Learn core syntax via the official interactive 'Tour of Go'.
2. Write a small concurrent program using goroutines and channels to understand the concurrency model.
3. Read the source of a small, popular Go security tool (many recon tools are compact enough to read fully).
4. Build a tiny HTTP client using `net/http` to make a few concurrent requests.
5. Compile the same small program for a different OS/architecture to see Go's cross-compilation in action.

## Worked example

Write a 20-line Go program using a handful of goroutines to fetch several URLs concurrently with `net/http`, printing each response's status code as it completes — the same core pattern behind fast Go-based scanners.

## Attack scenarios

A Go-based scanner's ability to issue thousands of concurrent requests from a single lightweight binary, with no runtime dependencies to install on a target machine, is exactly why so many modern recon tools (Nuclei, httpx, subfinder) are written in Go.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences



## Revision questions

- Why do goroutines let a Go tool issue many concurrent requests cheaply?
- Why does Go's single-binary distribution matter for security-tool adoption?
- How does Go's explicit error handling differ from exception-based languages?
