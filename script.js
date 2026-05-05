// Mobile navigation toggle
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// Scroll-triggered fade-in animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
  '.about-wrap, .about-photo, .about-text, ' +
  '.experience-wrap, .timeline-item, ' +
  '.skills-left, .skills-right, .skill-group, ' +
  '.projects-header, .project-card, ' +
  '.edu-card, .education-wrap, ' +
  '.achievements-wrap, .achievement-card, ' +
  '.beyond-wrap, .beyond-card, ' +
  '.contact-wrap'
).forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// Navbar background on scroll
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 50
    ? 'rgba(240, 234, 214, 0.95)'
    : 'rgba(240, 234, 214, 0.9)';
});
