// Renders the project cards and the detail pop-up from window.PROJECTS
// (see assets/js/projects.js). You shouldn't need to edit this file to add a project.
(function () {
  const projects = window.PROJECTS || [];
  const grid = document.getElementById('pf-projects');
  const modal = document.getElementById('pf-modal');
  if (!grid || !modal) return;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tagClass = (t) => 'pf-tag pf-tag-' + t.toLowerCase().replace(/[^a-z]/g, '');

  function card(p) {
    const img = p.thumb ? { src: p.thumb } : p.images && p.images[0];
    return `
      <button class="pf-card" type="button" data-id="${esc(p.id)}" aria-haspopup="dialog">
        ${img ? `<span class="pf-thumb"><img src="${esc(img.src)}" alt="" loading="lazy"></span>` : ''}
        <span class="pf-card-body">
          <span class="pf-tags">${(p.tags || []).map((t) => `<span class="${tagClass(t)}">${esc(t)}</span>`).join('')}</span>
          <span class="pf-card-title">${esc(p.title)}</span>
          <span class="pf-card-tagline">${esc(p.tagline)}</span>
          <span class="pf-more">See screenshots &amp; details →</span>
        </span>
      </button>`;
  }

  grid.innerHTML = projects.map(card).join('');

  const list = (title, items, cls) =>
    items && items.length
      ? `<div class="pf-block ${cls}"><h4>${title}</h4><ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`
      : '';

  let lastFocus = null;

  function open(id) {
    const p = projects.find((x) => x.id === id);
    if (!p) return;
    const imgs = p.images || [];
    modal.querySelector('.pf-modal-content').innerHTML = `
      <h3 id="pf-modal-title">${esc(p.title)}</h3>
      ${p.role ? `<p class="pf-role">${esc(p.role)}</p>` : ''}
      <p class="pf-lead">${esc(p.tagline)}</p>
      ${imgs.length ? `
        <figure class="pf-viewer">
          <img class="pf-main" src="${esc(imgs[0].src)}" alt="${esc(imgs[0].caption)}">
          <figcaption>${esc(imgs[0].caption)}</figcaption>
        </figure>
        ${imgs.length > 1 ? `<div class="pf-strip">${imgs.map((im, i) => `
          <button type="button" class="pf-strip-btn${i === 0 ? ' is-active' : ''}" data-i="${i}" aria-label="Show image ${i + 1}: ${esc(im.caption)}">
            <img src="${esc(im.src)}" alt="" loading="lazy">
          </button>`).join('')}</div>` : ''}` : ''}
      <div class="pf-blocks">
        ${list('What I built', p.built, 'pf-built')}
        ${list('AI angle', p.ai, 'pf-ai')}
        ${list('Security angle', p.security, 'pf-sec')}
      </div>
      ${p.stack ? `<div class="pf-stack">${p.stack.map((s) => `<span>${esc(s)}</span>`).join('')}</div>` : ''}
      ${(p.links || []).length ? `<div class="pf-links">${p.links.map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('')}</div>` : ''}
      ${p.note ? `<p class="pf-note">${esc(p.note)}</p>` : ''}`;

    modal.querySelectorAll('.pf-strip-btn').forEach((b) =>
      b.addEventListener('click', () => {
        const im = imgs[+b.dataset.i];
        const main = modal.querySelector('.pf-main');
        main.src = im.src;
        main.alt = im.caption;
        modal.querySelector('.pf-viewer figcaption').textContent = im.caption;
        modal.querySelectorAll('.pf-strip-btn').forEach((x) => x.classList.toggle('is-active', x === b));
      })
    );

    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('pf-lock');
    modal.querySelector('.pf-dialog').scrollTop = 0;
    modal.querySelector('.pf-close').focus();
    history.replaceState(null, '', '#project-' + p.id);
  }

  function close() {
    modal.hidden = true;
    document.body.classList.remove('pf-lock');
    history.replaceState(null, '', location.pathname + location.search);
    if (lastFocus) lastFocus.focus();
  }

  document.addEventListener('click', (e) => {
    const c = e.target.closest('.pf-card');
    if (c) return open(c.dataset.id);
    if (e.target.closest('.pf-close') || e.target === modal) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) close();
  });

  // Deep link: index.html#project-boreon opens that project directly.
  const m = location.hash.match(/^#project-(.+)$/);
  if (m) open(m[1]);
})();
