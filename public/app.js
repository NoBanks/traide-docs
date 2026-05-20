// TRAIDE Docs router. Hash-based SPA. Fetches MD from /content/ and renders via marked.js.
// Updates sidebar active state. Highlights code blocks via highlight.js if loaded.

const DEFAULT_PAGE = 'getting-started';

const content = document.getElementById('content');
const sidebarLinks = () => document.querySelectorAll('.sidebar a[href^="#/"]');

async function loadPage(slug) {
  if (!slug || slug === '/') slug = DEFAULT_PAGE;
  // Sanitize: only allow letters, digits, dashes, underscores
  if (!/^[a-z0-9_-]+$/i.test(slug)) {
    content.innerHTML = `<h1>404</h1><p>Unknown page slug: <code>${escapeHtml(slug)}</code></p>`;
    return;
  }
  content.innerHTML = '<div class="loading">loading...</div>';
  try {
    const r = await fetch(`/content/${slug}.md`, { cache: 'no-store' });
    if (!r.ok) {
      content.innerHTML = `<h1>404</h1><p>Page <code>${escapeHtml(slug)}</code> not found. Try the sidebar.</p>`;
      return;
    }
    const md = await r.text();
    content.innerHTML = window.marked.parse(md);
    if (window.hljs) {
      content.querySelectorAll('pre code').forEach(b => window.hljs.highlightElement(b));
    }
    setActive(slug);
    window.scrollTo({ top: 0, behavior: 'instant' });
  } catch (e) {
    content.innerHTML = `<h1>Failed to load</h1><p>${escapeHtml(e.message)}</p>`;
  }
}

function setActive(slug) {
  sidebarLinks().forEach(a => {
    const target = a.getAttribute('href').replace(/^#\//, '');
    a.classList.toggle('active', target === slug);
  });
}

function slugFromHash() {
  return (location.hash.replace(/^#\//, '') || DEFAULT_PAGE).split('?')[0].split('#')[0];
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

window.addEventListener('hashchange', () => loadPage(slugFromHash()));
loadPage(slugFromHash());
