// 1. Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuBtn.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
});
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuBtn.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', false);
  })
);

// 2. Navbar shadow + back-to-top button on scroll
const navbar = document.getElementById('navbar');
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  toTop.classList.toggle('show', window.scrollY > 500);
});
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// 3. Reveal feature cards when they scroll into view
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); observer.unobserve(e.target); }
  });
}, { threshold: 0.2 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// 4. Menu filter
const chips = document.querySelectorAll('.chip');
const items = document.querySelectorAll('.item');
chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  const f = chip.dataset.filter;
  items.forEach(i => i.classList.toggle('hide', f !== 'all' && i.dataset.type !== f));
}));

// 5. Reviews slider (auto-advances every 5s)
const slides = document.querySelectorAll('.slide');
let current = 0;
function showSlide(n) {
  slides[current].classList.remove('active');
  current = (n + slides.length) % slides.length;
  slides[current].classList.add('active');
}
document.getElementById('next').addEventListener('click', () => showSlide(current + 1));
document.getElementById('prev').addEventListener('click', () => showSlide(current - 1));
setInterval(() => showSlide(current + 1), 5000);

// 6. Contact form validation
const form = document.getElementById('contactForm');
const setErr = (id, text) => { document.getElementById(id).textContent = text; return !text; };
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('msg').value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const a = setErr('nameErr', name.length < 2 ? 'Please enter your name.' : '');
  const b = setErr('emailErr', emailOk ? '' : 'Please enter a valid email address.');
  const c = setErr('msgErr', msg.length < 5 ? 'Please write at least 5 characters.' : '');

  const success = document.getElementById('success');
  if (a && b && c) {
    success.textContent = 'Thanks ' + name + '! We will reply soon.';
    form.reset();
  } else {
    success.textContent = '';
  }
});

// 7. Hero number counts down from 40 to 20 once on load
const counter = document.getElementById('counter');
let n = 40;
const t = setInterval(() => { n--; counter.textContent = n; if (n <= 20) clearInterval(t); }, 60);

// 8. Footer year
document.getElementById('year').textContent = new Date().getFullYear();