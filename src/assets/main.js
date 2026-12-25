(() => {
  'use strict';

  const doc = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------------
     Color theme (light / dark)
     The inline head script sets the initial theme before first paint.
     ------------------------------------------------------------------------ */
  const themeToggle = document.querySelector('[data-theme-toggle]');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  const storedTheme = () => {
    try {
      return localStorage.getItem('gcg-theme');
    } catch (error) {
      return null;
    }
  };

  const applyTheme = (theme, persist = false) => {
    const dark = theme === 'dark';
    doc.dataset.theme = dark ? 'dark' : 'light';
    if (themeToggle) {
      const label = dark ? themeToggle.dataset.labelLight : themeToggle.dataset.labelDark;
      if (label) {
        themeToggle.setAttribute('aria-label', label);
        themeToggle.setAttribute('title', label);
      }
      themeToggle.setAttribute('aria-pressed', String(dark));
    }
    if (themeMeta) themeMeta.setAttribute('content', dark ? '#131511' : '#f3efe5');
    if (persist) {
      try {
        localStorage.setItem('gcg-theme', doc.dataset.theme);
      } catch (error) {
        // Storage can be blocked; the toggle still works for this page.
      }
    }
  };

  applyTheme(doc.dataset.theme === 'dark' ? 'dark' : 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      // Switch every colour in one step; then restore hover and UI transitions.
      doc.classList.add('theme-switching');
      applyTheme(doc.dataset.theme === 'dark' ? 'light' : 'dark', true);
      window.setTimeout(() => doc.classList.remove('theme-switching'), 80);
    });
  }

  const onSystemThemeChange = (event) => {
    if (storedTheme()) return;
    applyTheme(event.matches ? 'dark' : 'light');
  };

  if (systemDark.addEventListener) {
    systemDark.addEventListener('change', onSystemThemeChange);
  } else if (systemDark.addListener) {
    systemDark.addListener(onSystemThemeChange);
  }

  /* ------------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------------ */
  const header = document.querySelector('[data-header]');
  const toggle = document.querySelector('[data-menu-toggle]');
  const nav = document.getElementById('primary-nav');
  const desktopQuery = window.matchMedia('(min-width: 981px)');

  const focusableInHeader = () => {
    if (!header) return [];
    return Array.from(header.querySelectorAll('a[href], button:not([disabled])')).filter((el) => {
      const style = window.getComputedStyle(el);
      return style.visibility !== 'hidden' && el.getClientRects().length > 0;
    });
  };

  const setMenu = (open, returnFocus = false) => {
    if (!header || !toggle || !nav) return;
    header.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? header.dataset.closeLabel : header.dataset.openLabel);
    if (returnFocus) toggle.focus();
  };

  if (header && toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setMenu(!isOpen);
      if (!isOpen) {
        const firstLink = nav.querySelector('a[href]');
        if (firstLink) {
          window.setTimeout(() => {
            if (toggle.getAttribute('aria-expanded') === 'true') firstLink.focus();
          }, 0);
        }
      }
    });

    nav.querySelectorAll('a[href]').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('keydown', (event) => {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;

      if (event.key === 'Escape') {
        setMenu(false, true);
        return;
      }

      if (event.key !== 'Tab') return;

      const items = focusableInHeader();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    const handleDesktopChange = (event) => {
      if (event.matches) setMenu(false);
    };

    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener('change', handleDesktopChange);
    } else if (desktopQuery.addListener) {
      desktopQuery.addListener(handleDesktopChange);
    }
  }

  /* ------------------------------------------------------------------------
     Header state on scroll
     ------------------------------------------------------------------------ */
  if (header) {
    let ticking = false;
    const updateHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateHeader);
    }, { passive: true });
    updateHeader();
  }

  /* ------------------------------------------------------------------------
     Restrained reveal on scroll (content is visible without JavaScript)
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('[data-reveal]');
  if (revealItems.length) {
    // Hidden state is only applied after this script is ready, so content stays
    // visible if the script fails to load or run.
    doc.classList.add('reveal-ready');
    if (reduceMotion.matches || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });

      revealItems.forEach((item) => observer.observe(item));

      const onMotionChange = (event) => {
        if (!event.matches) return;
        revealItems.forEach((item) => item.classList.add('is-visible'));
        observer.disconnect();
      };
      if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', onMotionChange);
    }
  }

  /* ------------------------------------------------------------------------
     Projects directory: status filter
     ------------------------------------------------------------------------ */
  const filterRoot = document.querySelector('[data-project-filter]');
  if (filterRoot) {
    const list = document.querySelector('[data-project-list]');
    const rows = list ? Array.from(list.querySelectorAll('[data-status]')) : [];
    const buttons = Array.from(filterRoot.querySelectorAll('[data-filter]'));
    const result = filterRoot.querySelector('[data-project-result]');
    const empty = document.querySelector('[data-project-empty]');
    const total = rows.length;

    filterRoot.hidden = false;

    const applyFilter = (filter) => {
      let shown = 0;

      rows.forEach((row) => {
        const match = filter === 'all' || row.dataset.status === filter;
        row.hidden = !match;
        if (match) shown += 1;
      });

      buttons.forEach((button) => {
        const active = button.dataset.filter === filter;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });

      if (empty) empty.hidden = shown !== 0;

      if (result) {
        if (shown === 0) {
          result.textContent = filterRoot.dataset.noneText || '';
        } else {
          const template = filterRoot.dataset.resultTemplate || '{shown} / {total}';
          result.textContent = template.replace('{shown}', String(shown)).replace('{total}', String(total));
        }
      }
    };

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        applyFilter(button.dataset.filter || 'all');
        const top = filterRoot.getBoundingClientRect().top + window.scrollY - 120;
        if (window.scrollY > top + 8) window.scrollTo({ top, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      });
    });

    applyFilter('all');
  }
})();
