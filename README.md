# Research Notes

A lightweight, distraction-free GitHub Pages documentation site for personal research notes.

## Adding a New Note

1. Create a new `.md` file inside `_notes/` (for example, `_notes/dns-internals.md`).
2. Add minimal frontmatter at the top:

```markdown
---
title: "DNS Internals"
date: 2026-12-08
tags: [networking, security]
---

Write your notes in plain Markdown here.
```

3. Commit and push to `main` (or edit directly on GitHub). GitHub Pages builds and publishes it automatically.

## Features

- **Zero build dependencies**: Uses native GitHub Pages Jekyll — no `npm` or `Gemfile` needed.
- **Automatic layout**: Every file in `_notes/` automatically gets the documentation layout, reading time, breadcrumbs, and an auto-generated Table of Contents (`##` and `###` headings).
- **Instant search**: Press `/` or `Ctrl+K` anywhere to search titles, tags, and note contents.
- **Dark & light mode**: Persisted in browser storage.
- **Topics & Tags**: Automatically grouped and counted on `/tags.html`.
