---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Language paths: useful",
  "title": "Java learning path",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 118,
  "prerequisites": [
    "object-oriented-programming"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "object-oriented-programming"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Oracle: The Java Tutorials",
      "url": "https://docs.oracle.com/javase/tutorial/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

Java underlies a huge share of enterprise backend systems, so deserialization bugs, XXE, and classic OOP-design security mistakes in real-world applications are frequently written in it.

## Definition

A learning path for reading enough Java to review enterprise application code: classes/objects, common frameworks (Spring), and the serialization and XML-parsing patterns behind well-known Java vulnerability classes.

## Why it matters

Insecure deserialization and XXE are two of the highest-impact vulnerability classes in enterprise software, and both are explained almost entirely in terms of Java (or Java-adjacent) APIs and patterns.

## Core concepts

- **Classes and objects**: the OOP fundamentals every Java codebase is built from.
- **Serialization** (`Serializable`, `ObjectInputStream`): how an object becomes bytes and back — the root of insecure deserialization.
- **XML parsing** (`DocumentBuilderFactory`): how an unconfigured parser becomes vulnerable to XXE.
- **Spring framework basics**: the dominant enterprise framework, worth recognising even at a surface level.
- **Reading a stack trace**: Java's verbose exceptions often reveal exactly which class and line to focus a review on.

## How it works

1. Learn OOP fundamentals (classes, inheritance, interfaces) via a free tutorial.
2. Write a small program that serializes and deserializes a custom object, to see the mechanism firsthand.
3. Study the specific `DocumentBuilderFactory` settings that enable or disable external entity resolution.
4. Read a disclosed Java deserialization CVE write-up and map it back to the `ObjectInputStream` pattern.
5. Skim a small Spring Boot sample project's structure to recognise the pattern in real code.

## Worked example

Write a 10-line Java program that serializes a simple object to a byte array and deserializes it back, then read about why calling `readObject()` on untrusted bytes is dangerous even though this toy example is safe.

## Attack scenarios

An enterprise Java application that deserializes an untrusted `ObjectInputStream` without restriction is one of the most consistently exploited patterns in real-world incident reports, because so many legacy frameworks did exactly this by default.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences



## Revision questions

- Why is `ObjectInputStream.readObject()` on untrusted input dangerous?
- What XML parser setting specifically prevents XXE?
- Why is Java a common language for enterprise-scale vulnerability classes specifically?
