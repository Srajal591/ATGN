/**
 * DataHub — Company Profile Page
 * script.js
 *
 * Modules:
 *  1. Sticky header shadow
 *  2. Mobile hamburger menu
 *  3. Read More toggle
 *  4. Tabs
 *  5. Accordion
 *  6. Smooth scroll
 *  7. Lazy image loading (IntersectionObserver)
 *  8. Sidebar sticky (scroll listener fallback for older browsers)
 *  9. Button ripple hover effect
 */

'use strict';

/* ─────────────────────────────────────────
   1. STICKY HEADER SHADOW
   Adds a `scrolled` class when user scrolls
   past the fold, deepening the header shadow.
───────────────────────────────────────── */
(function initStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const SCROLL_THRESHOLD = 10;

  function onScroll() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
})();


/* ─────────────────────────────────────────
   2. MOBILE HAMBURGER MENU
   Toggles the mobile nav drawer open/closed
   and updates aria-expanded for accessibility.
───────────────────────────────────────── */
(function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  if (!hamburger || !mobileNav) return;

  function openMenu() {
    hamburger.setAttribute('aria-expanded', 'true');
    mobileNav.classList.add('open');
    mobileNav.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.setAttribute('aria-expanded', 'false');
    mobileNav.classList.remove('open');
    mobileNav.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', function () {
    const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
    isOpen ? closeMenu() : openMenu();
  });

  // Close menu when any nav link is clicked
  mobileNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  // Close when clicking outside the nav
  document.addEventListener('click', function (e) {
    const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
    if (isOpen && !mobileNav.contains(e.target) && !hamburger.contains(e.target)) {
      closeMenu();
    }
  });
})();


/* ─────────────────────────────────────────
   3. READ MORE TOGGLE
   Expands / collapses the "about" section's
   extra paragraphs with a smooth animation.
───────────────────────────────────────── */
(function initReadMore() {
  const btn   = document.getElementById('read-more-btn');
  const extra = document.getElementById('about-extra');
  if (!btn || !extra) return;

  // Target the dedicated label span (not fragile firstChild text node)
  const label = btn.querySelector('.read-more-label');

  btn.addEventListener('click', function () {
    const expanded = btn.getAttribute('aria-expanded') === 'true';

    if (expanded) {
      extra.classList.remove('expanded');
      extra.setAttribute('aria-hidden', 'true');
      btn.setAttribute('aria-expanded', 'false');
      if (label) label.textContent = 'Read More';
    } else {
      extra.classList.add('expanded');
      extra.setAttribute('aria-hidden', 'false');
      btn.setAttribute('aria-expanded', 'true');
      if (label) label.textContent = 'Read Less';
    }
  });
})();


/* ─────────────────────────────────────────
   4. TABS
   Keyboard-accessible tab panel switching.
   Supports arrow key navigation per ARIA spec.
───────────────────────────────────────── */
(function initTabs() {
  const tabContainer = document.querySelector('[role="tablist"]');
  if (!tabContainer) return;

  const tabs   = Array.from(tabContainer.querySelectorAll('[role="tab"]'));
  const panels = tabs.map(function (tab) {
    return document.getElementById(tab.getAttribute('aria-controls'));
  });

  function activateTab(index) {
    // Deactivate all tabs
    tabs.forEach(function (tab, i) {
      tab.setAttribute('aria-selected', 'false');
      tab.classList.remove('active');
      if (panels[i]) {
        panels[i].classList.remove('active');
        panels[i].setAttribute('hidden', '');
      }
    });

    // Activate chosen tab
    tabs[index].setAttribute('aria-selected', 'true');
    tabs[index].classList.add('active');
    tabs[index].focus();
    if (panels[index]) {
      panels[index].classList.add('active');
      panels[index].removeAttribute('hidden');
    }
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      activateTab(index);
    });

    // Arrow key navigation
    tab.addEventListener('keydown', function (e) {
      let newIndex = index;
      if (e.key === 'ArrowRight') {
        newIndex = (index + 1) % tabs.length;
      } else if (e.key === 'ArrowLeft') {
        newIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (e.key === 'Home') {
        newIndex = 0;
      } else if (e.key === 'End') {
        newIndex = tabs.length - 1;
      } else {
        return; // Not a handled key
      }
      e.preventDefault();
      activateTab(newIndex);
    });
  });
})();


/* ─────────────────────────────────────────
   5. ACCORDION
   Only one panel stays open at a time.
   Uses max-height animation for smooth
   expand/collapse without JS height calc.
───────────────────────────────────────── */
(function initAccordion() {
  const accordionList = document.querySelector('.accordion-list');
  if (!accordionList) return;

  const items = Array.from(accordionList.querySelectorAll('.accordion-item'));

  function closeAll() {
    items.forEach(function (item) {
      const trigger = item.querySelector('.accordion-trigger');
      const panel   = item.querySelector('.accordion-panel');
      if (!trigger || !panel) return;
      trigger.setAttribute('aria-expanded', 'false');
      panel.classList.remove('open');
    });
  }

  items.forEach(function (item) {
    const trigger = item.querySelector('.accordion-trigger');
    const panel   = item.querySelector('.accordion-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', function () {
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';

      // Close all first
      closeAll();

      // If it wasn't open, open it
      if (!isOpen) {
        trigger.setAttribute('aria-expanded', 'true');
        panel.classList.add('open');
      }
    });

    // Keyboard support
    trigger.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        trigger.click();
      }
    });
  });
})();


/* ─────────────────────────────────────────
   6. SMOOTH SCROLL
   Intercepts all same-page anchor clicks
   and animates the scroll.
───────────────────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return; // Ignore bare # links

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const headerHeight = document.getElementById('site-header')
        ? document.getElementById('site-header').offsetHeight
        : 0;
      const offsetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;

      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    });
  });
})();


/* ─────────────────────────────────────────
   7. LAZY IMAGE LOADING
   Uses IntersectionObserver to swap a
   data-src attribute in, only when the
   image enters the viewport.
   Falls back to eager loading for older
   browsers that lack IntersectionObserver.
───────────────────────────────────────── */
(function initLazyImages() {
  // All images with loading="lazy" are natively handled by modern browsers.
  // This module adds an additional IntersectionObserver layer for graceful
  // progressive enhancement and adds a fade-in effect.

  const images = document.querySelectorAll('img[loading="lazy"]');
  if (!images.length) return;

  // Add a base fade-in style via JS (so CSS remains clean)
  images.forEach(function (img) {
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.4s ease';
  });

  function revealImage(img) {
    img.style.opacity = '1';
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const img = entry.target;
            // If already loaded (cached), reveal immediately
            if (img.complete) {
              revealImage(img);
            } else {
              img.addEventListener('load', function () { revealImage(img); }, { once: true });
              img.addEventListener('error', function () { revealImage(img); }, { once: true });
            }
            obs.unobserve(img);
          }
        });
      },
      { rootMargin: '0px 0px 200px 0px', threshold: 0.01 }
    );

    images.forEach(function (img) { observer.observe(img); });
  } else {
    // Fallback: reveal all immediately
    images.forEach(revealImage);
  }
})();


/* ─────────────────────────────────────────
   8. SIDEBAR STICKY
   CSS `position: sticky` + `align-self: flex-start`
   on the sidebar element handles stickiness natively
   and correctly. No JS needed — this module simply
   ensures the sidebar reverts to static flow on
   mobile/tablet widths where CSS overrides it.
───────────────────────────────────────── */
(function initSidebarSticky() {
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;

  // On mobile (<= 900px) the CSS already sets position:static via media query.
  // This listener re-applies any inline position reset if JS ever adds one,
  // keeping the two breakpoints in sync.
  function handleResize() {
    if (window.innerWidth <= 900) {
      sidebar.style.position = '';
      sidebar.style.top = '';
    }
  }

  window.addEventListener('resize', handleResize, { passive: true });
  handleResize(); // run once on load
})();


/* ─────────────────────────────────────────
   9. BUTTON RIPPLE EFFECT
   Attaches a CSS ripple to all .btn elements
   on click for a tactile feel.
───────────────────────────────────────── */
(function initRipple() {
  function createRipple(e) {
    const button = e.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius   = diameter / 2;

    const rect = button.getBoundingClientRect();
    circle.style.cssText = [
      'position: absolute',
      'border-radius: 50%',
      'transform: scale(0)',
      'animation: ripple-anim 500ms linear',
      'background: rgba(255,255,255,0.25)',
      'pointer-events: none',
      'width: '  + diameter + 'px',
      'height: ' + diameter + 'px',
      'left: '   + (e.clientX - rect.left - radius)  + 'px',
      'top: '    + (e.clientY - rect.top  - radius)  + 'px',
    ].join(';');

    // Ensure button can clip the ripple
    const prevPosition = getComputedStyle(button).position;
    if (prevPosition === 'static') button.style.position = 'relative';
    button.style.overflow = 'hidden';

    button.appendChild(circle);
    circle.addEventListener('animationend', function () {
      circle.remove();
    });
  }

  // Inject ripple keyframes once
  const styleSheet = document.createElement('style');
  styleSheet.textContent = '@keyframes ripple-anim { to { transform: scale(4); opacity: 0; } }';
  document.head.appendChild(styleSheet);

  // Attach to all buttons
  document.querySelectorAll('.btn').forEach(function (btn) {
    btn.addEventListener('click', createRipple);
  });
})();


/* ─────────────────────────────────────────
   10. SEARCH BAR TOGGLE
   Toggles an inline search bar in the header
   when the search icon button is clicked.
───────────────────────────────────────── */
(function initSearchButton() {
  const searchBtn = document.querySelector('.btn-icon[aria-label="Search"]');
  const headerInner = document.querySelector('.header-inner');
  if (!searchBtn || !headerInner) return;

  // Create the search input overlay element
  const searchBar = document.createElement('div');
  searchBar.className = 'header-search-bar';
  searchBar.setAttribute('aria-label', 'Search bar');
  searchBar.innerHTML =
    '<input type="search" class="header-search-input" placeholder="Search companies, contacts..." aria-label="Search" />' +
    '<button class="header-search-close btn-icon" aria-label="Close search">' +
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
    '</button>';

  // Inject search bar styles
  const searchStyles = document.createElement('style');
  searchStyles.textContent = [
    '.header-search-bar{display:none;position:absolute;top:0;left:0;right:0;height:64px;',
    'background:#fff;z-index:10;align-items:center;gap:.5rem;padding:0 1.5rem;',
    'border-bottom:1px solid #e2e6ea;animation:slideDown .2s ease;}',
    '.header-search-bar.open{display:flex;}',
    '.header-search-input{flex:1;height:40px;border:1.5px solid #0a66c2;border-radius:8px;',
    'padding:0 1rem;font-size:.9375rem;outline:none;font-family:inherit;color:#1a1f2e;}',
    '.header-search-input:focus{box-shadow:0 0 0 3px rgba(10,102,194,.15);}',
    '.header-search-close{color:#5a6478;}',
    '@keyframes slideDown{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}'
  ].join('');
  document.head.appendChild(searchStyles);

  // The header needs relative positioning for the overlay
  document.querySelector('.site-header').style.position = 'sticky';

  headerInner.style.position = 'relative';
  headerInner.appendChild(searchBar);

  const input = searchBar.querySelector('.header-search-input');
  const closeBtn = searchBar.querySelector('.header-search-close');

  function openSearch() {
    searchBar.classList.add('open');
    input.focus();
    searchBtn.setAttribute('aria-expanded', 'true');
  }

  function closeSearch() {
    searchBar.classList.remove('open');
    input.value = '';
    searchBtn.setAttribute('aria-expanded', 'false');
    searchBtn.focus();
  }

  searchBtn.addEventListener('click', openSearch);
  closeBtn.addEventListener('click', closeSearch);

  // Close on Escape
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSearch();
  });
})();
