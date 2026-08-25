// ==========================================================================
// Joshua Shooter — Author Website
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.querySelector('.main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

      // Inline fallback styling so the mobile menu works without extra CSS
      if (isOpen) {
        mainNav.style.display = 'block';
        mainNav.style.position = 'absolute';
        mainNav.style.top = '84px';
        mainNav.style.left = '0';
        mainNav.style.right = '0';
        mainNav.style.background = '#f6f1e5';
        mainNav.style.borderTop = '1px solid rgba(36,31,22,0.08)';
        mainNav.style.padding = '18px 20px';
        mainNav.querySelector('ul').style.flexDirection = 'column';
        mainNav.querySelector('ul').style.gap = '16px';
      } else {
        mainNav.style.display = '';
      }
    });

    // Close mobile menu after choosing a link
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 760) {
          mainNav.classList.remove('is-open');
          mainNav.style.display = '';
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(el => observer.observe(el));
  } else {
    // Fallback: just show everything
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Subscribe form (front-end only demo) ---------- */
  const form = document.getElementById('subscribeForm');
  const status = document.getElementById('formStatus');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('subEmail').value.trim();

      if (!email) return;

      // Placeholder behaviour — wire this up to your mailing list provider
      // (Mailchimp, ConvertKit, Substack, etc.) by replacing this block
      // with a fetch() call to that provider's API or form endpoint.
      status.textContent = `Thanks — we'll send updates to ${email}.`;
      form.reset();
    });
  }

});
