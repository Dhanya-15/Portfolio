'use strict';

/* ===== EDIT YOUR CONTENT HERE ===== */
const TECH = {
  Languages: ['bx-code-alt', [['Python', 'bxl-python'], ['JavaScript', 'bxl-javascript'], ['Java', 'bxl-java']]],
  Frontend: ['bx-desktop', [['HTML', 'bxl-html5'], ['CSS', 'bxl-css3'], ['React.js', 'bxl-react']]],
  Backend: ['bx-server', [['Node.js', 'bxl-nodejs']]],
  Database: ['bx-data', [['PostgreSQL', 'bxl-postgresql'], ['MySQL', 'bx-data'], ['MongoDB', 'bxl-mongodb']]],
  Tools: ['bx-wrench', [['VS Code', 'bxl-visual-studio'], ['GitHub', 'bxl-github'], ['PyCharm', 'bx-terminal'], ['Android Studio', 'bxl-android'], ['AWS', 'bxl-aws']]]
};

// code / live are optional: leave them out if a link does not exist.
const PROJECTS = [
  { t: 'Fitverse - 3D Workout Tracker', cat: 'Web Apps', icon: 'bx-dumbbell', img: 'images/workout1.png', tags: ['Web App', 'Frontend'],
    d: 'A platform for tracking workouts and progress, with other seamless features.', live: 'https://dhanya-15.github.io/fitverse-workout-web/' },
  { t: 'Full Stack E-Commerce Website', cat: 'Web Apps', icon: 'bx-cart', img: 'images/ecom.png', tags: ['Web App', 'MERN'],
    d: 'MERN stack app for online product showcase with a search bar and cart functionality.', code: 'https://github.com/Dhanya-15/Ecom/tree/main/Ecommerce' },
  { t: 'Project Iris', cat: 'AI / ML', icon: 'bx-bot', img: 'images/AI.png', tags: ['AI / ML', 'Chatbot'],
    d: 'An AI-powered chatbot designed for natural, interactive conversations and real-time assistance.', code: 'https://github.com/Dhanya-15/Project-Iris' },
  { t: 'Garbage Monitoring System', cat: 'IoT', icon: 'bx-wifi', img: 'images/arduino.png', tags: ['IoT', 'Arduino'],
    d: 'Smart garbage system using an ultrasonic sensor and Arduino.', code: 'https://github.com/Dhanya-15/Garbage-Monitoring-System-using-Iot' },
  { t: 'Sugarcane Leaf Disease Detection', cat: 'AI / ML', icon: 'bx-leaf', img: 'images/sugarcane.png', tags: ['AI / ML', 'EfficientNet-B2', 'LIME'],
    d: 'Built with EfficientNet-B2 and LIME for explainability.', code: 'https://github.com/Dhanya-15/Sugarcane-Leaf-Disease-Detection' }
];

const PERSONAL = [
  { t: 'Memo Flip Game', cat: 'Games', icon: 'bx-joystick', img: 'images/memoflip.png', tags: ['Python', 'Game'],
    d: 'Python-based memory game with multiple levels and a reward system.', live: 'https://dhanya-15.github.io/memoflip-web/' },
  { t: 'MyJournal Web App', cat: 'Web Apps', icon: 'bx-book', img: 'images/journal.png', tags: ['Web App', 'Themes'],
    d: 'Personal journal app with font and theme customization, and time-stamped entries.', live: 'https://my-journal-eta-one.vercel.app/' },
  { t: 'Workout Web Page', cat: 'Web Apps', icon: 'bx-run', img: 'images/workout2.png', tags: ['Web App'],
    d: 'A simple workout web page with day-wise workout lists.', live: 'https://dhanya-15.github.io/Workout-routine-webpage/' }
];

const LIMIT = 6; // cards shown before "View All Projects"
/* =================================== */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* filter buttons + grid, shared by all three dashboards */
function filterBar(box, cats, apply) {
  ['All', ...cats].forEach((c, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = c; b.setAttribute('aria-pressed', i === 0);
    b.onclick = () => { $$('button', box).forEach(x => x.setAttribute('aria-pressed', x === b)); apply(c); };
    box.append(b);
  });
}

function cardHTML(p) {
  const links = [
    p.code && `<a href="${esc(p.code)}" target="_blank" rel="noopener"><i class="bx bxl-github"></i> ${p.live ? 'View Code' : 'GitHub'}</a>`,
    p.live && `<a href="${esc(p.live)}" target="_blank" rel="noopener"><i class="bx bx-link-external"></i> Live Demo</a>`
  ].filter(Boolean).join('');
  return `<div class="thumb"><img src="${esc(p.img)}" alt="${esc(p.t)} preview" loading="lazy"><i class="bx ${p.icon} ico"></i></div>
  <div class="body"><div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
  <h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><div class="links">${links}</div></div>`;
}

function projectGrid(data, gridId, filtersId, moreId) {
  const grid = $(gridId), more = $(moreId);
  let cat = 'All', all = false;
  grid.innerHTML = data.map(p => `<article class="card" data-tilt data-cat="${esc(p.cat)}">${cardHTML(p)}</article>`).join('');
  const render = () => {
    let n = 0, total = 0;
    $$('.card', grid).forEach(c => {
      const match = cat === 'All' || c.dataset.cat === cat;
      if (match) total++;
      c.hidden = !match || (!all && ++n > LIMIT);
    });
    more.hidden = total <= LIMIT;
    more.lastChild.textContent = all ? ' Show Less' : ' View All Projects';
  };
  filterBar($(filtersId), [...new Set(data.map(p => p.cat))], c => { cat = c; render(); });
  more.onclick = () => { all = !all; render(); };
  render();
}

/* tech stack */
(function () {
  const grid = $('#techGrid');
  grid.innerHTML = Object.entries(TECH).map(([k, [icon, items]]) =>
    `<article class="gcard" data-tilt data-cat="${k}"><h3><i class="bx ${icon}"></i>${k}</h3><div class="chips">${
      items.map(([n, i]) => `<div class="chip"><i class="bx ${i}"></i>${esc(n)}</div>`).join('')}</div></article>`).join('');
  filterBar($('#techFilters'), Object.keys(TECH), c => $$('.gcard', grid).forEach(g => g.hidden = c !== 'All' && g.dataset.cat !== c));
})();

projectGrid(PROJECTS, '#projGrid', '#projFilters', '#projMore');
projectGrid(PERSONAL, '#persGrid', '#persFilters', '#persMore');

/* wave dividers between sections */
$$('main > section').slice(1).forEach(sec => {
  const w = document.createElement('div');
  w.className = 'wave'; w.setAttribute('aria-hidden', 'true');
  w.innerHTML = `<svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0 60Q180 15 360 60T720 60T1080 60T1440 60"/><path d="M0 68Q180 105 360 68T720 68T1080 68T1440 68" transform="translate(0 -4)"/><path d="M0 52Q90 22 180 52T360 52T540 52T720 52T900 52T1080 52T1260 52T1440 52"/></svg>`;
  sec.before(w);
});

/* mobile menu */
const burger = $('#burger'), nav = $('#navbar');
const setMenu = open => {
  nav.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.firstElementChild.className = 'bx ' + (open ? 'bx-x' : 'bx-menu');
};
burger.onclick = () => setMenu(!nav.classList.contains('open'));
$$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

/* theme */
const themeBtn = $('#theme');
const setTheme = t => {
  document.documentElement.dataset.theme = t;
  themeBtn.setAttribute('aria-pressed', t === 'light');
  themeBtn.firstElementChild.className = 'bx ' + (t === 'light' ? 'bx-sun' : 'bx-moon');
};
let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
setTheme(saved || 'dark');
themeBtn.onclick = () => {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(t);
  try { localStorage.setItem('theme', t); } catch (e) {}
};

/* active nav link */
const links = $$('a', nav), secs = $$('main > section');
const onScroll = () => {
  const y = scrollY + innerHeight * 0.35;
  let cur = secs[0].id;
  secs.forEach(s => { if (y >= s.offsetTop) cur = s.id; });
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* reveal on scroll */
const rv = $$('.head, .tech-grid, .grid, .info, .more');
if ('IntersectionObserver' in window && !reduce) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.08 });
  rv.forEach(el => { el.classList.add('rv'); io.observe(el); });
}

/* pointer tilt (desktop only) */
if (matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce) {
  document.addEventListener('pointermove', e => {
    const t = e.target.closest('[data-tilt]');
    if (!t) return;
    const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    t.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
  });
  document.addEventListener('pointerout', e => {
    const t = e.target.closest('[data-tilt]');
    if (t && !t.contains(e.relatedTarget)) t.style.transform = '';
  });
}

/* footer year */
$('#year').textContent = new Date().getFullYear();

/* contact form (FormSubmit AJAX endpoint, with mailto fallback) */
const form = $('#form'), status = $('#status');
const TO = 'dhanyanesam15@gmail.com';
form.addEventListener('submit', async e => {
  e.preventDefault();
  status.className = 'status';
  if (!form.checkValidity()) {
    form.reportValidity();
    status.classList.add('err'); status.textContent = 'Please complete all fields with a valid email and a message of at least 10 characters.';
    return;
  }
  const btn = $('button[type=submit]', form);
  btn.disabled = true; status.textContent = 'Sending...';
  try {
    const res = await fetch('https://formsubmit.co/ajax/' + TO, {
      method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form)
    });
    const data = await res.json();
    if (!res.ok || String(data.success) === 'false') throw new Error(data.message || 'Request failed');
    form.reset();
    status.classList.add('ok'); status.textContent = 'Message sent. Thank you, I will get back to you soon.';
  } catch (err) {
    const f = new FormData(form);
    const href = `mailto:${TO}?subject=${encodeURIComponent(f.get('subject') || 'Portfolio message')}&body=${encodeURIComponent((f.get('message') || '') + '\n\n' + (f.get('name') || ''))}`;
    status.classList.add('err');
    status.innerHTML = `The message could not be sent. <a href="${href}">Email me directly instead</a>.`;
  } finally { btn.disabled = false; }
});