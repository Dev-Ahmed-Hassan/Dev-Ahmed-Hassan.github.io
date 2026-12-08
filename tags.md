---
layout: default
title: Topics
permalink: /tags.html
---

<header class="masthead">
  <h1>Topics</h1>
  <p class="masthead-lead">Entries grouped by subject.</p>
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
  <p>No topics yet. Add <code>tags: [subject]</code> to a note's frontmatter.</p>
{% else %}
  <nav class="topic-index" aria-label="Topic index">
    {% for tag in sorted_tags %}
      {% assign count = 0 %}
      {% for note in site.notes %}
        {% if note.tags contains tag %}
          {% assign count = count | plus: 1 %}
        {% endif %}
      {% endfor %}
      <a href="#{{ tag | slugify }}">{{ tag }} <span class="topic-count">({{ count }})</span></a>
    {% endfor %}
  </nav>

  {% for tag in sorted_tags %}
  <section class="topic-group">
    <h2 id="{{ tag | slugify }}">{{ tag }}</h2>
    <ul class="ledger">
      {% for note in site.notes %}
        {% if note.tags contains tag %}
        <li class="ledger-row">
          <a class="ledger-link" href="{{ note.url | relative_url }}">
            <span class="ledger-date">{% if note.date %}{{ note.date | date: "%Y-%m-%d" }}{% else %}—{% endif %}</span>
            <span class="ledger-title">{{ note.title }}</span>
            <span class="ledger-tags">{{ note.tags | join: " · " }}</span>
          </a>
        </li>
        {% endif %}
      {% endfor %}
    </ul>
  </section>
  {% endfor %}
{% endif %}
