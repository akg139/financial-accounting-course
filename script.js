/* =====================================================================
   Financial Accounting — B.Com Semester I
   Vanilla JavaScript only. No external dependencies.
   ===================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------------- Loading screen ---------------- */
  var loader = document.getElementById('loader');
  window.addEventListener('load', function () {
    setTimeout(function () {
      if (loader) loader.classList.add('loaded');
    }, 250);
  });
  // Fallback in case 'load' already fired
  setTimeout(function () {
    if (loader) loader.classList.add('loaded');
  }, 1800);

  /* ---------------- Mobile navigation ---------------- */
  var navToggle = document.getElementById('nav-toggle');
  var primaryNav = document.getElementById('primary-nav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = primaryNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close mobile menu after a link is tapped
    primaryNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        primaryNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------------- Active link highlight on scroll ---------------- */
  var sections = document.querySelectorAll('main section[id]');
  var navLinks = document.querySelectorAll('.primary-nav a');

  function highlightActiveLink() {
    var scrollPos = window.scrollY + 120;
    sections.forEach(function (section) {
      var top = section.offsetTop;
      var bottom = top + section.offsetHeight;
      var id = section.getAttribute('id');
      var link = document.querySelector('.primary-nav a[href="#' + id + '"]');
      if (!link) return;
      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach(function (l) { l.classList.remove('active-link'); });
        link.classList.add('active-link');
      }
    });
  }
  window.addEventListener('scroll', highlightActiveLink, { passive: true });

  /* ---------------- Scroll fade-in animations ---------------- */
  var fadeEls = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    fadeEls.forEach(function (el) { observer.observe(el); });
  } else {
    // Fallback: reveal everything immediately
    fadeEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* ---------------- Back to top button ---------------- */
  var backToTop = document.getElementById('back-to-top');

  function toggleBackToTop() {
    if (!backToTop) return;
    if (window.scrollY > 480) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  }
  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  toggleBackToTop();

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------------- Feedback form (placeholder handling) ---------------- */
  var form = document.getElementById('feedback-form');
  var status = document.getElementById('form-status');

  if (form && status) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('#fname').value.trim();
      status.textContent = 'Thanks' + (name ? ', ' + name : '') + ' — this is a placeholder form. Connect it to a form service (e.g. Formspree, Google Forms) or a backend endpoint to receive real submissions.';
      form.reset();
    });
  }

});
