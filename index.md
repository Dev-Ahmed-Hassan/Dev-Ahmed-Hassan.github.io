---
layout: default
title: Home
---

<section class="hero">
  <h1>Research Notes</h1>
  <p>A personal knowledge base of topics I find interesting — written in plain Markdown as a deliberate alternative to doom scrolling.</p>
  <div class="hero-actions">
    <a class="btn-primary" href="{{ '/tags.html' | relative_url }}">Browse by Topic</a>
    <button class="btn-secondary search-trigger" type="button">Search Notes ( / )</button>
  </div>
</section>

<h2 class="section-title">Recent Notes</h2>

{% assign sorted = site.notes | sort: 'date' | reverse %}
<div class="note-grid">
  {% for note in sorted %}
  <a class="note-card" href="{{ note.url | relative_url }}">
    <div>
      <div class="note-card-title">{{ note.title }}</div>
      <div class="note-card-excerpt">{{ note.content | strip_html | truncatewords: 22 }}</div>
    </div>
    <div class="note-card-meta">
      <span>{% if note.date %}{{ note.date | date: "%b %-d, %Y" }}{% endif %}</span>
      <span>{{ note.tags | join: ", " }}</span>
    </div>
  </a>
  {% endfor %}
</div>
