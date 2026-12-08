---
layout: default
title: Index
---

<header class="masthead">
  <h1>{{ site.title }}</h1>
  <p class="masthead-lead">A personal notebook of subjects worth studying slowly — written in plain Markdown.</p>
</header>

<h2 class="section-label">Recent Entries</h2>

{% assign sorted = site.notes | sort: 'date' | reverse %}
<ul class="ledger">
  {% for note in sorted %}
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
  {% endfor %}
</ul>
