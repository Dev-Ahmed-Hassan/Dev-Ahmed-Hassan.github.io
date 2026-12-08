(function () {
  const base = window.SITE_BASEURL || '';

  // 1. Theme Toggle
  document.querySelectorAll('.theme-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });
  });

  // 1b. Reading Style Switcher (Swiss / Handbook / Notebook)
  const styleButtons = document.querySelectorAll('[data-style-opt]');
  function syncStyleButtons() {
    const active = document.documentElement.getAttribute('data-style') || 'swiss';
    styleButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-style-opt') === active);
    });
  }
  styleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-style-opt');
      document.documentElement.setAttribute('data-style', next);
      localStorage.setItem('site-style', next);
      syncStyleButtons();
    });
  });
  syncStyleButtons();

  // 2. Mobile Sidebar Drawer
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const menuToggle = document.getElementById('menu-toggle');

  function closeSidebar() {
    sidebar && sidebar.classList.remove('open');
    backdrop && backdrop.classList.remove('open');
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      backdrop.classList.toggle('open');
    });
  }
  if (backdrop) {
    backdrop.addEventListener('click', closeSidebar);
  }

  // 3. Auto-generate Table of Contents for note pages
  const noteContent = document.getElementById('note-content');
  const tocSidebar = document.getElementById('toc-sidebar');
  const tocList = document.getElementById('toc-list');

  if (noteContent && tocSidebar && tocList) {
    const headings = Array.from(noteContent.querySelectorAll('h2, h3'));
    if (headings.length < 2) {
      tocSidebar.classList.add('hidden');
    } else {
      headings.forEach((h, i) => {
        if (!h.id) {
          h.id = h.textContent
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '') || `section-${i}`;
        }
        const li = document.createElement('li');
        li.className = h.tagName === 'H3' ? 'toc-h3' : 'toc-h2';
        const a = document.createElement('a');
        a.href = `#${h.id}`;
        a.textContent = h.textContent;
        li.appendChild(a);
        tocList.appendChild(li);
      });
    }
  }

  // 4. Copy button on code blocks
  document.querySelectorAll('.markdown-body pre').forEach((pre) => {
    const btn = document.createElement('button');
    btn.className = 'copy-code-btn';
    btn.type = 'button';
    btn.textContent = 'Copy';
    btn.addEventListener('click', () => {
      const code = pre.querySelector('code');
      const text = code ? code.innerText : pre.innerText;
      navigator.clipboard.writeText(text).then(() => {
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = 'Copy'; }, 1500);
      });
    });
    pre.appendChild(btn);
  });

  // 5. Instant Search (Modal + Search Page)
  let searchIndex = null;

  function loadIndex() {
    if (searchIndex) return Promise.resolve(searchIndex);
    return fetch(`${base}/search.json`)
      .then((res) => res.json())
      .then((data) => {
        searchIndex = data;
        return data;
      });
  }

  function makeSnippet(content, query) {
    const idx = content.toLowerCase().indexOf(query);
    if (idx === -1) return content.slice(0, 110) + (content.length > 110 ? '...' : '');
    const start = Math.max(0, idx - 40);
    const end = Math.min(content.length, idx + 80);
    return (start > 0 ? '...' : '') + content.slice(start, end) + (end < content.length ? '...' : '');
  }

  function filterNotes(data, rawQuery) {
    const q = rawQuery.trim().toLowerCase();
    if (!q) return [];
    return data.filter((n) => {
      const tags = (n.tags || []).join(' ').toLowerCase();
      return (
        n.title.toLowerCase().includes(q) ||
        tags.includes(q) ||
        n.content.toLowerCase().includes(q)
      );
    });
  }

  function renderResults(container, matches, query) {
    container.innerHTML = '';
    const q = query.trim().toLowerCase();
    if (!q) return;

    if (matches.length === 0) {
      const li = document.createElement('li');
      li.className = 'search-empty';
      li.textContent = 'No matching notes found.';
      container.appendChild(li);
      return;
    }

    matches.forEach((n) => {
      const li = document.createElement('li');
      li.className = 'search-result-item';
      const a = document.createElement('a');
      a.href = n.url;

      const title = document.createElement('div');
      title.className = 'search-result-title';
      title.textContent = n.title;

      const snippet = document.createElement('div');
      snippet.className = 'search-result-snippet';
      snippet.textContent = makeSnippet(n.content, q);

      a.appendChild(title);
      a.appendChild(snippet);
      li.appendChild(a);
      container.appendChild(li);
    });
  }

  // Modal Search
  const modal = document.getElementById('search-modal');
  const modalBackdrop = document.getElementById('search-modal-backdrop');
  const modalInput = document.getElementById('modal-search-input');
  const modalResults = document.getElementById('modal-search-results');

  function openSearchModal() {
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    modalInput.value = '';
    modalResults.innerHTML = '';
    setTimeout(() => modalInput.focus(), 20);
    loadIndex();
  }

  function closeSearchModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.search-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeSidebar();
      openSearchModal();
    });
  });

  if (modalBackdrop) modalBackdrop.addEventListener('click', closeSearchModal);

  if (modalInput) {
    modalInput.addEventListener('input', () => {
      loadIndex().then((data) => {
        renderResults(modalResults, filterNotes(data, modalInput.value), modalInput.value);
      });
    });
  }

  // Keyboard shortcuts: '/' or Ctrl+K / Cmd+K to open, Escape to close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSearchModal();
      closeSidebar();
      return;
    }
    const tag = document.activeElement && document.activeElement.tagName;
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement.isContentEditable;
    if ((e.key === '/' && !isTyping) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
      e.preventDefault();
      openSearchModal();
    }
  });

  // Dedicated Search Page
  const pageInput = document.getElementById('search-input');
  const pageResults = document.getElementById('results');
  if (pageInput && pageResults) {
    loadIndex().then((data) => {
      pageInput.addEventListener('input', () => {
        renderResults(pageResults, filterNotes(data, pageInput.value), pageInput.value);
      });
    });
  }

  // 6. Note Header Expandable Tags
  const tagsExpandBtn = document.getElementById('tags-expand-btn');
  const tagsDrawer = document.getElementById('note-tags-drawer');
  if (tagsExpandBtn && tagsDrawer) {
    const collapsedLabel = tagsExpandBtn.textContent;
    tagsExpandBtn.addEventListener('click', () => {
      const isHidden = tagsDrawer.hasAttribute('hidden');
      if (isHidden) {
        tagsDrawer.removeAttribute('hidden');
        tagsExpandBtn.setAttribute('aria-expanded', 'true');
        tagsExpandBtn.textContent = 'Show less';
      } else {
        tagsDrawer.setAttribute('hidden', '');
        tagsExpandBtn.setAttribute('aria-expanded', 'false');
        tagsExpandBtn.textContent = collapsedLabel;
      }
    });
  }

  // 7. Topics Page Live Filter + A-Z Letter Bar
  const topicFilterInput = document.getElementById('topic-filter-input');
  const topicAlphaBar = document.getElementById('topic-alpha-bar');
  const topicMatchCount = document.getElementById('topic-match-count');
  const topicItems = Array.from(document.querySelectorAll('[data-topic-item]'));
  const topicGroups = Array.from(document.querySelectorAll('[data-topic-group]'));
  const topicEmpty = document.getElementById('topic-empty');

  if (topicFilterInput && topicAlphaBar && topicGroups.length > 0) {
    let activeLetter = 'ALL';

    // Build A-Z buttons only for letters that exist
    const letters = Array.from(new Set(topicGroups.map((g) => g.dataset.letter))).sort();
    ['ALL', ...letters].forEach((letter) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'alpha-btn' + (letter === 'ALL' ? ' active' : '');
      btn.textContent = letter === 'ALL' ? 'All' : letter;
      btn.addEventListener('click', () => {
        activeLetter = letter;
        topicAlphaBar.querySelectorAll('.alpha-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        applyTopicFilter();
      });
      topicAlphaBar.appendChild(btn);
    });

    function applyTopicFilter() {
      const q = topicFilterInput.value.trim().toLowerCase();
      let visibleCount = 0;

      topicItems.forEach((el) => {
        const match =
          (activeLetter === 'ALL' || el.dataset.letter === activeLetter) &&
          (!q || el.dataset.topicItem.includes(q));
        el.hidden = !match;
      });

      topicGroups.forEach((el) => {
        const match =
          (activeLetter === 'ALL' || el.dataset.letter === activeLetter) &&
          (!q || el.dataset.topicGroup.includes(q));
        el.hidden = !match;
        if (match) visibleCount++;
      });

      if (topicMatchCount) {
        topicMatchCount.textContent = visibleCount === 1 ? '1 topic' : `${visibleCount} topics`;
      }
      if (topicEmpty) topicEmpty.hidden = visibleCount > 0;
    }

    topicFilterInput.addEventListener('input', applyTopicFilter);
  }
})();
