/* ==========================================================================
   Ahmed Abobakr - Portfolio interactions
   Theme toggle, mobile navigation, project modal, tooltips, scroll effects.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------------------------------------------------------------- Theme */
  var THEME_KEY = 'ahmed-portfolio-theme';
  var themeToggle = document.getElementById('theme-toggle');

  function setTheme(theme, persist) {
    root.dataset.theme = theme;
    var isDark = theme === 'dark';
    var label = isDark ? 'Switch to light theme' : 'Switch to dark theme';

    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute('aria-label', label);
      themeToggle.dataset.tooltip = label;
    }

    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (error) {
        /* Storage can be unavailable (private mode); the theme still applies. */
      }
    }
  }

  if (themeToggle) {
    setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light', false);
    themeToggle.addEventListener('click', function () {
      setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* ------------------------------------------------------ Mobile navigation */
  var header = document.querySelector('.site-header');
  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');

  function closeNav() {
    if (!header || !navToggle) return;
    header.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation menu');
  }

  if (header && navToggle) {
    navToggle.addEventListener('click', function () {
      var isOpen = !header.classList.contains('nav-open');
      header.classList.toggle('nav-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    if (nav) {
      nav.addEventListener('click', function (event) {
        if (event.target.closest('a')) closeNav();
      });
    }

    document.addEventListener('click', function (event) {
      if (!header.contains(event.target)) closeNav();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeNav();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 720) closeNav();
    });
  }

  /* ------------------------------------------------------- Project modal */
  var projects = {
    superstore: {
      tag: 'Data Analytics',
      title: 'Global Super Store Analysis',
      description: 'An end-to-end analysis of a retail superstore dataset - from cleaning messy exports to a dashboard that answers where profit is won and lost.',
      highlights: [
        'Cleaned and transformed the raw dataset with Python and pandas, handling missing values and inconsistent categories.',
        'Modeled sales, margin and returns in SQL to compare regions, categories and shipping modes.',
        'Designed an interactive Power BI report with drill-downs and a one-page executive summary for non-technical readers.'
      ],
      stack: ['Python', 'pandas', 'SQL', 'Power BI'],
      link: 'https://github.com/Ahmedbakr78'
    },
    'little-lemon': {
      tag: 'Full-Stack',
      title: 'Little Lemon Booking App',
      description: 'A Django restaurant application where guests browse the menu and reserve tables, while staff manage availability and bookings.',
      highlights: [
        'Built the data model for menus, tables and reservations with Django ORM and SQLite.',
        'Implemented booking forms with server-side validation and clear, accessible error states.',
        'Added staff-facing management views so availability can be adjusted without touching the database.'
      ],
      stack: ['Python', 'Django', 'SQLite', 'HTML/CSS'],
      link: 'https://github.com/Ahmedbakr78'
    },
    'secure-auth': {
      tag: 'Security',
      title: 'Secure Auth Capstone',
      description: 'A capstone focused on authentication and authorization done properly: secure credentials, stateless sessions and role-aware endpoints.',
      highlights: [
        'Hashed and salted credentials instead of ever storing plain-text passwords.',
        'Issued and validated JWT sessions with sensible expiry and refresh handling.',
        'Enforced role-based access control on protected API routes and documented the threat model.'
      ],
      stack: ['C#', 'ASP.NET Core', 'JWT', 'OAuth'],
      link: 'https://github.com/Ahmedbakr78'
    },
    'task-api': {
      tag: 'Backend API',
      title: 'Task API',
      description: 'A focused REST API for task management, built to be readable, validated and safe to change.',
      highlights: [
        'Designed clean CRUD endpoints with consistent status codes and problem-details error responses.',
        'Added request validation, pagination and filtering so the API stays predictable at scale.',
        'Covered the service and controller layers with unit tests to catch regressions early.'
      ],
      stack: ['C#', '.NET', 'REST', 'xUnit'],
      link: 'https://github.com/Ahmedbakr78'
    }
  };

  var modal = document.getElementById('project-modal');
  var modalDialog = modal ? modal.querySelector('.modal') : null;
  var modalTitle = document.getElementById('modal-title');
  var modalTag = document.getElementById('modal-tag');
  var modalDesc = document.getElementById('modal-desc');
  var modalHighlights = document.getElementById('modal-highlights');
  var modalStack = document.getElementById('modal-stack');
  var modalLink = document.getElementById('modal-link');
  var modalClose = modal ? modal.querySelector('.modal-close') : null;
  var lastFocused = null;
  var closeTimer = null;

  function buildList(items) {
    return items.map(function (text) {
      var li = document.createElement('li');
      li.textContent = text;
      return li;
    });
  }

  function onModalKeydown(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
      return;
    }

    if (event.key !== 'Tab' || !modalDialog) return;

    var focusable = modalDialog.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (!focusable.length) return;

    var first = focusable[0];
    var last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function openModal(key) {
    var project = projects[key];
    if (!project || !modal) return;

    window.clearTimeout(closeTimer);

    modalTitle.textContent = project.title;
    modalTag.textContent = project.tag;
    modalDesc.textContent = project.description;
    modalHighlights.replaceChildren(...buildList(project.highlights));
    modalStack.replaceChildren(...buildList(project.stack));
    if (modalLink) modalLink.href = project.link;

    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    window.requestAnimationFrame(function () {
      modal.classList.add('is-open');
    });

    if (modalClose) modalClose.focus();
    document.addEventListener('keydown', onModalKeydown);
  }

  function closeModal() {
    if (!modal || modal.hidden) return;

    modal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    document.removeEventListener('keydown', onModalKeydown);

    var finish = function () {
      modal.hidden = true;
    };

    if (prefersReducedMotion.matches) {
      finish();
    } else {
      closeTimer = window.setTimeout(finish, 200);
    }

    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  document.querySelectorAll('[data-modal]').forEach(function (button) {
    button.addEventListener('click', function () {
      openModal(button.dataset.modal);
    });
  });

  if (modal) {
    modal.addEventListener('click', function (event) {
      if (event.target === modal) closeModal();
    });

    modal.querySelectorAll('[data-close-modal]').forEach(function (button) {
      button.addEventListener('click', closeModal);
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
  }

  /* ------------------------------------------- Tooltips on touch devices */
  if (window.matchMedia('(hover: none)').matches) {
    document.querySelectorAll('[data-tooltip]').forEach(function (element) {
      element.addEventListener('click', function () {
        element.classList.add('tooltip-open');
        window.clearTimeout(element._tooltipTimer);
        element._tooltipTimer = window.setTimeout(function () {
          element.classList.remove('tooltip-open');
        }, 1600);
      });
    });
  }

  /* ------------------------------------------------------------ Scrollspy */
  var navLinks = new Map();
  document.querySelectorAll('.nav-list a[href^="#"]').forEach(function (link) {
    navLinks.set(link.getAttribute('href').slice(1), link);
  });

  var spySections = Array.from(document.querySelectorAll('main section[id]')).filter(function (section) {
    return navLinks.has(section.id);
  });

  if ('IntersectionObserver' in window && spySections.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var activeLink = navLinks.get(entry.target.id);
          navLinks.forEach(function (link) {
            link.classList.remove('is-active');
            link.removeAttribute('aria-current');
          });
          if (activeLink) {
            activeLink.classList.add('is-active');
            activeLink.setAttribute('aria-current', 'location');
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    spySections.forEach(function (section) {
      spy.observe(section);
    });
  }

  /* ------------------------------------------------- Reveal on scroll */
  var revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && !prefersReducedMotion.matches) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach(function (element) {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(function (element) {
      element.classList.add('is-visible');
    });
  }

  /* --------------------------------------------------------- Footer year */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
