// ===== Helpers =====
const $ = (id) => document.getElementById(id);
const rupee = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

// ===== Footer year =====
$('year').textContent = new Date().getFullYear();

// ===== Mobile menu =====
$('menuBtn').addEventListener('click', () => $('navLinks').classList.toggle('open'));
document.querySelectorAll('#navLinks a').forEach((a) =>
  a.addEventListener('click', () => $('navLinks').classList.remove('open'))
);

// ===== Package buttons pre-fill contact form =====
document.querySelectorAll('[data-package]').forEach((btn) =>
  btn.addEventListener('click', () => { $('cPackage').value = btn.dataset.package; })
);

// ===== Budget estimator =====
// Per-guest base cost (INR) and fixed cost by event type. Edit to suit your pricing.
const RATES = {
  wedding:   { perGuest: 1800, fixed: 150000 },
  birthday:  { perGuest: 700,  fixed: 15000 },
  corporate: { perGuest: 1200, fixed: 60000 },
  social:    { perGuest: 800,  fixed: 20000 },
};
// Share of total by category
const SPLIT = [
  ['Venue', 0.30],
  ['Food & beverages', 0.35],
  ['Décor & lighting', 0.15],
  ['Photography & video', 0.08],
  ['Entertainment', 0.07],
  ['Contingency', 0.05],
];

$('budgetForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const type = $('eventType').value;
  const guests = Math.max(1, parseInt($('guests').value, 10) || 1);
  const tier = parseFloat($('tier').value);
  const { perGuest, fixed } = RATES[type];
  const total = (fixed + perGuest * guests) * tier;

  const rows = SPLIT.map(([label, pct]) => `<tr><td>${label}</td><td>${rupee(total * pct)}</td></tr>`).join('');
  const box = $('budgetResult');
  box.innerHTML = `
    <p class="muted">Estimated total</p>
    <p class="total">${rupee(total)}</p>
    <table>${rows}</table>
    <p class="muted small" style="margin-top:10px">This is a rough estimate. Final cost depends on city, venue and vendors.</p>`;
  box.hidden = false;
});

// ===== Checklist (saved in localStorage) =====
const KEY = 'evently-tasks-v1';
const defaults = [
  { text: 'Set date and budget', done: false },
  { text: 'Finalise guest list', done: false },
  { text: 'Book venue', done: false },
  { text: 'Hire caterer', done: false },
  { text: 'Send invitations', done: false },
];

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(saved)) return saved;
  } catch (_) {}
  return defaults.map((t) => ({ ...t }));
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(tasks)); } catch (_) {}
}

let tasks = load();

function render() {
  const list = $('taskList');
  list.innerHTML = '';
  tasks.forEach((t, i) => {
    const li = document.createElement('li');
    if (t.done) li.classList.add('done');

    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = t.done;
    cb.addEventListener('change', () => { tasks[i].done = cb.checked; save(); render(); });

    const span = document.createElement('span');
    span.textContent = t.text; // textContent avoids HTML injection

    const del = document.createElement('button');
    del.textContent = '×';
    del.setAttribute('aria-label', 'Delete task');
    del.addEventListener('click', () => { tasks.splice(i, 1); save(); render(); });

    li.append(cb, span, del);
    list.appendChild(li);
  });

  const done = tasks.filter((t) => t.done).length;
  const pct = tasks.length ? (done / tasks.length) * 100 : 0;
  $('progressBar').style.width = pct + '%';
  $('progressText').textContent = `${done} of ${tasks.length} tasks done`;
}

$('taskForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const text = $('taskInput').value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  $('taskInput').value = '';
  save();
  render();
});

$('clearDone').addEventListener('click', () => {
  tasks = tasks.filter((t) => !t.done);
  save();
  render();
});

render();

// ===== Contact form → mailto =====
// Change this to your real email address.
const CONTACT_EMAIL = 'hello@example.com';

$('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const body = [
    `Name: ${$('cName').value}`,
    `Email: ${$('cEmail').value}`,
    `Event type: ${$('cType').value}`,
    `Package: ${$('cPackage').value}`,
    `Event date: ${$('cDate').value || 'Not decided'}`,
    '',
    $('cMsg').value,
  ].join('\n');
  const subject = `Event enquiry: ${$('cType').value}`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
