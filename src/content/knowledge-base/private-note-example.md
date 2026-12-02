---
title: "Example private note (admin view only)"
description: "Shows how visibility: private works. This note never appears on the public site."
date: 2026-12-01
categories: [Reporting]
tags: [example]
visibility: private
draft: false
---

PRIVATE-NOTE-CANARY: if you can read this on the public site, the privacy split is broken.

Use `visibility: private` for notes you want to keep out of the public website. The Markdown file is still
in your repository, so for anything that must never be public, create it in the gitignored `private/` folder
or keep the repository private.
