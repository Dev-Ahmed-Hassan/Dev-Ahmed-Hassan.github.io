---
layout: default
title: Topics & Tags
permalink: /tags.html
---

<header class="note-header">
  <h1>Topics &amp; Tags</h1>
  <p class="note-meta">Browse research notes organized by subject.</p>
</header>

{% assign all_tags = "" | split: "" %}
{% for note in site.notes %}
  {% for tag in note.tags %}
    {% unless all_tags contains tag %}
      {% assign all_tags = all_tags | push: tag %}
    {% endunless %}
  {% endfor %}
{% endfor %}
{% assign sorted_tags = all_tags | sort_natural %}

{% if sorted_tags.size == 0 %}
  <p>No tagged notes yet. Add <code>tags: [topic]</code> to any note's frontmatter.</p>
{% else %}
  <div class="tag-cloud">
    {% for tag in sorted_tags %}
      {% assign count = 0 %}
      {% for note in site.notes %}
        {% if note.tags contains tag %}
          {% assign count = count | plus: 1 %}
        {% endif %}
      {% endfor %}
      <a class="tag-pill" href="#{{ tag | slugify }}">#{{ tag }} ({{ count }})</a>
    {% endfor %}
  </div>

  {% for tag in sorted_tags %}
  <section class="tag-group">
    <h2 id="{{ tag | slugify }}">#{{ tag }}</h2>
    <div class="note-grid">
      {% for note in site.notes %}
        {% if note.tags contains tag %}
        <a class="note-card" href="{{ note.url | relative_url }}">
          <div>
            <div class="note-card-title">{{ note.title }}</div>
            <div class="note-card-excerpt">{{ note.content | strip_html | truncatewords: 20 }}</div>
          </div>
          <div class="note-card-meta">
            <span>{% if note.date %}{{ note.date | date: "%b %-d, %Y" }}{% endif %}</span>
            <span>Read &rarr;</span>
          </div>
        </a>
        {% endif %}
      {% endfor %}
    </div>
  </section>
  {% endfor %}
{% endif %}
