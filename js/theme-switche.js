/**
 * theme-switcher.js
 * Handles: dark/light theme toggle + scroll-reveal animations + mobile nav
 */

/* ─── Theme Switcher ─── */
const themeToggle = document.getElementById('themeToggle');
const html        = document.documentElement;

// Load saved preference
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
});

/* ─── Scroll-Reveal (IntersectionObserver) ─── */
const revealItems = document.querySelectorAll('.animate-reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        // Unobserve after reveal so it doesn't toggle back
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px',
  }
);

revealItems.forEach(el => revealObserver.observe(el));

/* ─── Skill Bar Lazy Animation ─── */
// Reset bars to 0 width initially so they animate when scrolled into view
document.querySelectorAll('.skill-card__fill').forEach(bar => {
  bar.style.width = '0%';
});

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target.style.getPropertyValue('--fill') || '0%';
        setTimeout(() => {
          entry.target.style.width = fill;
          entry.target.style.transition = 'width 1.2s cubic-bezier(0.16,1,0.3,1) 0.2s';
        }, 50);
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

document.querySelectorAll('.skill-card__fill').forEach(bar => skillObserver.observe(bar));

/* ─── Mobile Navigation ─── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav__links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('nav__links--open');
  const isOpen = navLinks.classList.contains('nav__links--open');
  hamburger.setAttribute('aria-expanded', isOpen);

  // Animate hamburger into X
  const spans = hamburger.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

// Close mobile nav when a link is clicked
navLinks.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('nav__links--open');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = ''; s.style.opacity = '';
    });
  });
});

/* ─── Active Nav Link on Scroll ─── */
const sections = document.querySelectorAll('section[id], header[id]');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.nav__link').forEach(link => {
          link.classList.remove('nav__link--active');
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.classList.add('nav__link--active');
          }
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach(section => navObserver.observe(section));

/* Add active link style dynamically */
const style = document.createElement('style');
style.textContent = `.nav__link--active { color: var(--color-text) !important; }
.nav__link--active::after { width: 100% !important; }`;
document.head.appendChild(style);

/* ─── Contact Form Submit ─── */
const form = document.querySelector('.contact__form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = '✓ Message Sent!';
    btn.style.background = 'var(--color-green)';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Send Message ✉';
      btn.style.background = '';
      btn.disabled = false;
      form.reset();
    }, 3000);
  });
}