---
layout: default
title: Tags
permalink: /tags.html
---

# Browse by Tag

{% assign all_tags = "" | split: "" %}
{% for note in site.notes %}
  {% for tag in note.tags %}
    {% unless all_tags contains tag %}
      {% assign all_tags = all_tags | push: tag %}
    {% endunless %}
  {% endfor %}
{% endfor %}

{% for tag in all_tags %}
## {{ tag }}
{% for note in site.notes %}
  {% if note.tags contains tag %}
- [{{ note.title }}]({{ note.url }})
  {% endif %}
{% endfor %}
{% endfor %}
