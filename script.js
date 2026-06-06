/* ════════════════════════════════════════════════════════
   AKASH SINGH CHOUHAN – Portfolio JavaScript
   ════════════════════════════════════════════════════════ */

'use strict';

/* ─── DOM Refs ──────────────────────────────────────── */
const loader         = document.getElementById('loader');
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
const scrollProgress = document.getElementById('scrollProgress');
const navbar         = document.getElementById('navbar');
const navLinks       = document.querySelectorAll('.nav-link');
const hamburger      = document.getElementById('hamburger');
const mobileNav      = document.getElementById('mobileNav');
const mobileNavClose = document.getElementById('mobileNavClose');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
const themeToggle    = document.getElementById('themeToggle');
const backToTop      = document.getElementById('backToTop');
const typewriterEl   = document.getElementById('typewriter');
const particleCanvas = document.getElementById('particleCanvas');
const contactForm    = document.getElementById('contactForm');

/* ─── Loader ────────────────────────────────────────── */
document.body.classList.add('loading');
window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.classList.remove('loading');
    initAnimations();
    animateCounters();
  }, 2000);
});

/* ─── Custom Cursor ─────────────────────────────────── */
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

(function animateFollower() {
  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top  = followerY + 'px';
  requestAnimationFrame(animateFollower);
})();

/* ─── Theme Toggle ──────────────────────────────────── */
const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

/* ─── Scroll Progress ───────────────────────────────── */
function updateScrollProgress() {
  const doc = document.documentElement;
  const scrollTop = doc.scrollTop || document.body.scrollTop;
  const height = doc.scrollHeight - doc.clientHeight;
  const pct = height > 0 ? (scrollTop / height) * 100 : 0;
  scrollProgress.style.width = pct + '%';
}

/* ─── Navbar scroll ─────────────────────────────────── */
function updateNavbar() {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

/* ─── Active nav link on scroll ─────────────────────── */
const sections = document.querySelectorAll('section[id]');

function updateActiveLink() {
  const scrollY = window.scrollY + 120;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${id}"]`);
      if (active) active.classList.add('active');
    }
  });
}

window.addEventListener('scroll', () => {
  updateScrollProgress();
  updateNavbar();
  updateActiveLink();
  revealOnScroll();
});

/* ─── Mobile Nav ────────────────────────────────────── */
hamburger.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

function closeMobileNav() {
  mobileNav.classList.remove('open');
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

mobileNavClose.addEventListener('click', closeMobileNav);
mobileNavLinks.forEach(link => link.addEventListener('click', closeMobileNav));

/* ─── Smooth Scroll ─────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ─── Back to Top ───────────────────────────────────── */
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ─── Typewriter Effect ─────────────────────────────── */
const roles = [
  'Python Developer',
  'Backend Developer',
  'Django Developer',
  'FastAPI Developer',
  'REST API Engineer',
];
let roleIndex = 0, charIndex = 0, isDeleting = false;

function typeWriter() {
  const currentRole = roles[roleIndex];
  if (isDeleting) {
    typewriterEl.textContent = currentRole.slice(0, charIndex--);
    if (charIndex < 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeWriter, 500);
      return;
    }
    setTimeout(typeWriter, 50);
  } else {
    typewriterEl.textContent = currentRole.slice(0, charIndex++);
    if (charIndex > currentRole.length) {
      isDeleting = true;
      setTimeout(typeWriter, 2000);
      return;
    }
    setTimeout(typeWriter, 100);
  }
}

/* ─── Scroll Reveal ─────────────────────────────────── */
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal:not(.visible)');
  const windowH = window.innerHeight;
  reveals.forEach((el, i) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < windowH - 60) {
      // Stagger siblings
      const siblings = el.parentElement.querySelectorAll('.reveal:not(.visible)');
      let delay = 0;
      siblings.forEach((sib, si) => {
        if (sib === el) delay = si * 80;
      });
      setTimeout(() => el.classList.add('visible'), delay);
    }
  });
}

function initAnimations() {
  typeWriter();
  revealOnScroll();
}

/* ─── Skill Bars ────────────────────────────────────── */
const skillFills = document.querySelectorAll('.skill-fill');
let skillsAnimated = false;

const skillsObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !skillsAnimated) {
      skillsAnimated = true;
      skillFills.forEach(fill => {
        const w = fill.getAttribute('data-width');
        fill.style.width = w + '%';
      });
    }
  });
}, { threshold: 0.3 });

const skillsSection = document.getElementById('skills');
if (skillsSection) skillsObs.observe(skillsSection);

/* ─── Animated Counters ─────────────────────────────── */
function animateCounters() {
  const counters = document.querySelectorAll('.stat-num');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    let current = 0;
    const step = Math.ceil(target / 30);
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        counter.textContent = target;
        clearInterval(interval);
      } else {
        counter.textContent = current;
      }
    }, 50);
  });
}

/* ─── Particle Canvas ───────────────────────────────── */
(function initParticles() {
  if (!particleCanvas) return;
  const ctx = particleCanvas.getContext('2d');
  let particles = [];
  let animId;

  function resize() {
    particleCanvas.width  = window.innerWidth;
    particleCanvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COUNT = Math.min(60, Math.floor(window.innerWidth / 20));
  const isDark = () => document.documentElement.getAttribute('data-theme') !== 'light';

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * particleCanvas.width;
      this.y = Math.random() * particleCanvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.4 + 0.05;
      this.hue = Math.random() > 0.5 ? 260 : 185; // purple or cyan
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > particleCanvas.width ||
          this.y < 0 || this.y > particleCanvas.height) this.reset();
    }
    draw() {
      const alpha = isDark() ? this.opacity : this.opacity * 0.5;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue}, 80%, 70%, ${alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < COUNT; i++) particles.push(new Particle());

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const alpha = (1 - dist / 120) * (isDark() ? 0.15 : 0.06);
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    animId = requestAnimationFrame(animate);
  }

  animate();
})();

/* ─── Contact Form ──────────────────────────────────── */
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btnText    = contactForm.querySelector('.btn-text');
    const btnSending = contactForm.querySelector('.btn-sending');
    const formSuccess = document.getElementById('formSuccess');

    btnText.style.display    = 'none';
    btnSending.style.display = 'inline';

    // Simulate form submission
    setTimeout(() => {
      btnText.style.display    = 'inline';
      btnSending.style.display = 'none';
      formSuccess.style.display = 'block';
      contactForm.reset();
      setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
    }, 1800);
  });
}

/* ─── Floating social hide on hero ─────────────────── */
const floatingSocial = document.querySelector('.floating-social');
if (floatingSocial) {
  window.addEventListener('scroll', () => {
    const heroH = document.getElementById('home').offsetHeight;
    floatingSocial.style.opacity = window.scrollY > heroH * 0.5 ? '1' : '0';
    floatingSocial.style.pointerEvents = window.scrollY > heroH * 0.5 ? 'auto' : 'none';
  });
  floatingSocial.style.opacity = '0';
  floatingSocial.style.transition = 'opacity 0.4s';
}

/* ─── Card tilt effect (subtle 3D) ──────────────────── */
document.querySelectorAll('.glass-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-2px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ─── Initial state ─────────────────────────────────── */
updateNavbar();
updateScrollProgress();
