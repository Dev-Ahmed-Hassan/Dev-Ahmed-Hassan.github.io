---
layout: default
title: Home
---

# Research Notes

[Search notes](/search.html) · [Browse by tag](/tags.html)

## Recent

{% assign sorted = site.notes | sort: 'date' | reverse %}
{% for note in sorted %}
- [{{ note.title }}]({{ note.url }}) <small>{{ note.tags | join: ", " }}</small>
{% endfor %}
