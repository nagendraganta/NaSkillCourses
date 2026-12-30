document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) toggle.addEventListener('click', () => { const open = nav.classList.toggle('is-open'); toggle.setAttribute('aria-expanded', String(open)); });
  const featured = document.getElementById('featured-course-grid');
  const all = document.getElementById('all-course-grid');
  const makeCard = course => `<article class="course-card"><a class="course-image-link" href="${courseLink(course.id)}" aria-label="View ${escapeHtml(course.title)}"><img class="course-image" src="${course.image}" alt="${escapeHtml(course.title)}" loading="lazy"><span class="course-index">${course.number}</span></a><div class="course-card-body"><div class="course-meta"><span>${escapeHtml(course.category)}</span><span>${escapeHtml(course.level)}</span></div><h3><a href="${courseLink(course.id)}">${escapeHtml(course.title)}</a></h3><p>${escapeHtml(course.short)}</p><div class="course-card-bottom"><strong>${escapeHtml(course.price)}</strong><a class="card-link" href="${courseLink(course.id)}">View course <span>↗</span></a></div></div></article>`;
  if (featured && window.NASKILL_COURSES) featured.innerHTML = window.NASKILL_COURSES.slice(0,3).map(makeCard).join('');
  if (all && window.NASKILL_COURSES) { const search = document.getElementById('course-search'); const render = term => { const matches = window.NASKILL_COURSES.filter(c => `${c.title} ${c.category} ${c.short}`.toLowerCase().includes(term.toLowerCase())); all.innerHTML = matches.map(makeCard).join(''); const empty = document.getElementById('empty-state'); if (empty) empty.hidden = matches.length !== 0; }; render(''); if (search) search.addEventListener('input', e => render(e.target.value.trim())); }
});
function courseLink(id) { return `${location.pathname.includes('/pages/') ? 'course-details.html' : 'pages/course-details.html'}?id=${encodeURIComponent(id)}`; }
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
