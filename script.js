// ── Section navigation ──────────────────────────
const sections   = document.querySelectorAll('.section');
const navLinks   = document.querySelectorAll('.nav-link');
const mobileLinks = document.querySelectorAll('.mobile-menu a');


function showSection(id) {
  sections.forEach(s => s.classList.remove('active'));
  navLinks.forEach(a => a.classList.remove('active'));

  const target = document.getElementById(id);
  if (target) target.classList.add('active');

  const active = document.querySelector(`.nav-link[href="#${id}"]`);
  if (active) active.classList.add('active');

  document.getElementById('mobileMenu').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Intercept all <a href="#..."> clicks
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (a) {
    e.preventDefault();
    const id = a.getAttribute('href').slice(1);
    if (id) showSection(id);
  }
});

// ── Hamburger ───────────────────────────────────
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});

document.addEventListener('click', e => {
  const menu = document.getElementById('mobileMenu');
  const ham  = document.getElementById('hamburger');
  if (!menu.contains(e.target) && !ham.contains(e.target)) {
    menu.classList.remove('open');
  }
});

// ── Projects data & render ──────────────────────
const projects = [
  {
  cat: 'web', icon: '✈️',
  tags: ['React', 'Node.js', 'MongoDB', 'Express'],
  title: 'Travel Wishlist App',
  desc: 'A full-stack MERN travel wishlist app. Users can register, log in, add dream destinations with photos, track visited places, view route maps with distance, and open directions in Google Maps.',
  link: 'https://github.com/boddapuvenkatasailaxmi/travel-wishlist',
  demo: 'https://travel-wishlist-pi.vercel.app'
},

];

function renderProjects(filter) {
  const grid = document.getElementById('projGrid');
  const list = filter === 'all' ? projects : projects.filter(p => p.cat === filter);

  grid.innerHTML = list.map(p => `
    <div class="proj-card">
      <div class="proj-icon">${p.icon}</div>
      <div class="proj-tags">
        ${p.tags.map(t => `<span class="p-tag">${t}</span>`).join('')}
      </div>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <a href="${p.link}" class="proj-link" target="_blank">View on GitHub →</a>
    </div>
  `).join('');
}

// Filter buttons
document.addEventListener('click', e => {
  const btn = e.target.closest('.filter');
  if (!btn) return;
  document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProjects(btn.dataset.filter);
});

renderProjects('all');

// ── Contact form ────────────────────────────────
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const name  = document.getElementById('c-name').value.trim();
  const email = document.getElementById('c-email').value.trim();
  const msg   = document.getElementById('c-msg').value.trim();
  if (!name || !email || !msg) return;

  const toast = document.getElementById('formToast');
  toast.style.display = 'block';
  setTimeout(() => toast.style.display = 'none', 4000);
  e.target.reset();
});

// ── Scroll reveal ───────────────────────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity  = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.proj-card, .exp-item, .edu-item').forEach(el => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(14px)';
  el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
  observer.observe(el);
});