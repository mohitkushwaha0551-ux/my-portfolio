
document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menu && nav) menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });

  const search = document.getElementById('courseSearch');
  const grid = document.getElementById('courseGrid');
  const noResults = document.getElementById('noResults');
  if (search && grid) search.addEventListener('input', () => {
    const q = search.value.toLowerCase().trim();
    let visible = 0;
    grid.querySelectorAll('.course-card').forEach(card => {
      const show = card.dataset.search.toLowerCase().includes(q);
      card.hidden = !show;
      if (show) visible++;
    });
    if (noResults) noResults.hidden = visible !== 0;
  });

  // Topic completion is local to this browser; no account or server is required.
  const pageKey = location.pathname.split('/').pop().replace('.html','');
  const boxes = [];
  document.querySelectorAll('.module li').forEach((li, i) => {
    const key = `ctl-${pageKey}-${i}`;
    const label = document.createElement('label');
    label.className = 'topic-check';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = localStorage.getItem(key) === '1';
    input.addEventListener('change', () => {
      localStorage.setItem(key, input.checked ? '1' : '0');
      updateProgress();
    });
    const text = document.createElement('span');
    text.textContent = li.textContent;
    label.append(input, text);
    li.replaceChildren(label);
    boxes.push(input);
  });
  function updateProgress() {
    const done = boxes.filter(b => b.checked).length;
    const pct = boxes.length ? Math.round(done / boxes.length * 100) : 0;
    document.querySelectorAll('.progress-value').forEach(el => el.textContent = pct + '%');
    document.querySelectorAll('.progress-fill').forEach(el => el.style.width = pct + '%');
  }
  document.querySelectorAll('.mark-all').forEach(btn => btn.addEventListener('click', () => {
    boxes.forEach((b, i) => {
      b.checked = true;
      localStorage.setItem(`ctl-${pageKey}-${i}`, '1');
    });
    updateProgress();
  }));
  updateProgress();

  // Set owner LinkedIn destination from the single config file.
  const cfg = window.CYBERTECH_CONFIG || {};
  document.querySelectorAll('[data-linkedin]').forEach(a => {
    a.href = cfg.linkedinUrl || 'https://www.linkedin.com/';
  });
});
