---
layout: default
title: Topics
permalink: /tags.html
---

{% assign all_tags = "" | split: "" %}
{% for note in site.notes %}
  {% for tag in note.tags %}
    {% unless all_tags contains tag %}
      {% assign all_tags = all_tags | push: tag %}
    {% endunless %}
  {% endfor %}
{% endfor %}
{% assign sorted_tags = all_tags | sort_natural %}

<header class="masthead">
  <h1>Topics</h1>
  <p class="masthead-lead">{{ sorted_tags.size }} subjects across {{ site.notes.size }} entries. Filter by name or letter below.</p>
</header>

{% if sorted_tags.size == 0 %}
  <p>No topics yet. Add <code>tags: [subject]</code> to a note's frontmatter.</p>
{% else %}
  <div class="topic-controls">
    <input type="text" id="topic-filter-input" class="topic-filter-input" placeholder="Filter {{ sorted_tags.size }} topics…" autocomplete="off">
    <div class="topic-alpha-bar" id="topic-alpha-bar" role="group" aria-label="Filter by starting letter"></div>
  </div>

  <details class="topic-directory" {% if sorted_tags.size <= 24 %}open{% endif %}>
    <summary class="topic-directory-summary">Directory ({{ sorted_tags.size }} topics)</summary>
    <nav class="topic-index" id="topic-index" aria-label="Topic index">
      {% for tag in sorted_tags %}
        {% assign count = 0 %}
        {% for note in site.notes %}
          {% if note.tags contains tag %}
            {% assign count = count | plus: 1 %}
          {% endif %}
        {% endfor %}
        {% assign first_char = tag | slice: 0, 1 | upcase %}
        <a href="#{{ tag | slugify }}" data-topic-item="{{ tag | downcase | escape }}" data-letter="{{ first_char }}">{{ tag }} <span class="topic-count">({{ count }})</span></a>
      {% endfor %}
    </nav>
  </details>

  <p class="topic-empty" id="topic-empty" hidden>No topics match your filter.</p>

  <div id="topic-groups">
    {% for tag in sorted_tags %}
    {% assign first_char = tag | slice: 0, 1 | upcase %}
    <section class="topic-group" data-topic-group="{{ tag | downcase | escape }}" data-letter="{{ first_char }}">
      <h2 id="{{ tag | slugify }}">{{ tag }}</h2>
      <ul class="ledger">
        {% for note in site.notes %}
          {% if note.tags contains tag %}
          <li class="ledger-row">
            <a class="ledger-link" href="{{ note.url | relative_url }}">
              <span class="ledger-date">{% if note.date %}{{ note.date | date: "%Y-%m-%d" }}{% else %}—{% endif %}</span>
              <span class="ledger-title">{{ note.title }}</span>
              <span class="ledger-tags">
                {% assign shown = note.tags | slice: 0, 3 %}
                {{ shown | join: " · " }}{% if note.tags.size > 3 %} <span class="tag-more">+{{ note.tags.size | minus: 3 }}</span>{% endif %}
              </span>
            </a>
          </li>
          {% endif %}
        {% endfor %}
      </ul>
    </section>
    {% endfor %}
  </div>
{% endif %}
