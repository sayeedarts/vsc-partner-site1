/* ==========================================================================
   Venture Studio Capital Partners — Core App & Navigation (main.js)
   Handles Lenis smooth scroll, top bar collapse, sticky hide/show header,
   scroll-spy, mobile menu focus trap, mobile bottom bar, back-to-top, and
   mobile footer accordions.
   ========================================================================== */
(function () {
  'use strict';

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isLowEnd = window.VscLogic ? window.VscLogic.isLowEndDevice(navigator) : false;

  var app = {
    lenis: null,
    reducedMotion: prefersReduced,
    lowEnd: isLowEnd,
    mobileMenuOpen: false,
    pins: {},
    getHeaderHeight: function () {
      var header = document.getElementById('site-header');
      return header ? header.getBoundingClientRect().height : 80;
    },
    scrollToTarget: function (target, opts) {
      var options = opts || {};
      var offset = typeof options.offset === 'number' ? options.offset : -(app.getHeaderHeight() + 8);
      if (app.lenis && !app.reducedMotion) {
        app.lenis.scrollTo(target, {
          offset: typeof target === 'number' ? 0 : offset,
          duration: options.immediate ? 0 : (options.duration || 1.1),
          immediate: Boolean(options.immediate)
        });
      } else {
        if (typeof target === 'number') {
          window.scrollTo({ top: target, behavior: 'auto' });
        } else {
          var el = typeof target === 'string' ? document.querySelector(target) : target;
          if (el) {
            var y = el.getBoundingClientRect().top + window.scrollY + offset;
            window.scrollTo({ top: Math.max(0, y), behavior: app.reducedMotion ? 'auto' : 'smooth' });
          }
        }
      }
    }
  };

  window.VscApp = app;

  function initLenis() {
    if (app.reducedMotion || typeof window.Lenis === 'undefined' || typeof window.gsap === 'undefined') {
      return;
    }

    var lenis = new window.Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: false,
      autoResize: true
    });
    app.lenis = lenis;

    if (typeof window.ScrollTrigger !== 'undefined') {
      lenis.on('scroll', window.ScrollTrigger.update);
    }

    window.gsap.ticker.add(function (time) {
      lenis.raf(time * 1000);
    });
    window.gsap.ticker.lagSmoothing(0);
  }

  function initAnchorLinks() {
    document.addEventListener('click', function (e) {
      var anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      var href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      var target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      if (app.mobileMenuOpen && typeof app.closeMobileMenu === 'function') {
        app.closeMobileMenu();
      }
      app.scrollToTarget(target);
      if (history.replaceState) {
        history.replaceState(null, '', href);
      }
    });
  }

  function initTopBarAndHeader() {
    var topbar = document.getElementById('topbar');
    var header = document.getElementById('site-header');
    var backToTop = document.getElementById('back-to-top');
    var lastY = window.scrollY || 0;
    var headerFocused = false;

    if (header) {
      header.addEventListener('focusin', function () {
        headerFocused = true;
        header.classList.remove('is-hidden');
      });
      header.addEventListener('focusout', function (e) {
        if (!header.contains(e.relatedTarget)) {
          headerFocused = false;
        }
      });
    }

    function onScroll(scrollPos) {
      var y = typeof scrollPos === 'number' ? scrollPos : (window.scrollY || window.pageYOffset || 0);

      if (topbar) {
        if (y > 40) {
          topbar.classList.add('is-collapsed');
        } else {
          topbar.classList.remove('is-collapsed');
        }
      }

      if (header) {
        if (y > 60) {
          header.classList.add('is-scrolled');
        } else {
          header.classList.remove('is-scrolled');
        }

        if (y <= 120 || app.mobileMenuOpen || headerFocused) {
          header.classList.remove('is-hidden');
          lastY = y;
        } else if (y > lastY + 8) {
          header.classList.add('is-hidden');
          lastY = y;
        } else if (y < lastY - 8) {
          header.classList.remove('is-hidden');
          lastY = y;
        }
      } else {
        lastY = y;
      }

      if (backToTop) {
        if (y > 600) {
          backToTop.classList.add('is-visible');
        } else {
          backToTop.classList.remove('is-visible');
        }
      }
    }

    if (app.lenis) {
      app.lenis.on('scroll', function (e) {
        onScroll(e.scroll);
      });
    } else {
      window.addEventListener('scroll', function () {
        onScroll();
      }, { passive: true });
    }
    onScroll();

    if (backToTop) {
      backToTop.addEventListener('click', function () {
        app.scrollToTarget(0, { duration: 1.0 });
      });
    }
  }

  function initScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('[data-spy-link]'));
    if (!links.length || typeof IntersectionObserver === 'undefined') return;

    var sectionToNav = {
      hero: '',
      loans: 'loans',
      businesses: 'loans',
      about: 'about',
      'why-us': 'about',
      numbers: 'about',
      'how-it-works': 'how-it-works',
      banks: 'banks',
      faq: '',
      'wider-team': '',
      enquiry: ''
    };

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var targetNav = sectionToNav[entry.target.id];
          if (typeof targetNav === 'undefined') return;
          links.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('data-spy-link') === targetNav);
          });
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );

    Object.keys(sectionToNav).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  function initMobileMenu() {
    var toggleBtn = document.getElementById('mobile-menu-toggle');
    var sheet = document.getElementById('mobile-menu-sheet');
    if (!toggleBtn || !sheet) return;

    var icon = toggleBtn.querySelector('[data-menu-icon]');
    var focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

    function openMenu() {
      app.mobileMenuOpen = true;
      sheet.hidden = false;
      toggleBtn.setAttribute('aria-expanded', 'true');
      toggleBtn.setAttribute('aria-label', 'Close navigation menu');
      if (icon) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
      }
      var header = document.getElementById('site-header');
      if (header) header.classList.remove('is-hidden');
      if (app.lenis) app.lenis.stop();
      document.documentElement.classList.add('is-menu-open');

      var links = sheet.querySelectorAll('.mobile-sheet__link');
      if (window.gsap && !app.reducedMotion && links.length) {
        window.gsap.fromTo(
          links,
          { y: 16, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.35, stagger: 0.05, ease: 'power2.out' }
        );
      }

      var first = sheet.querySelector(focusableSelector);
      if (first) first.focus();
    }

    function closeMenu() {
      if (!app.mobileMenuOpen) return;
      app.mobileMenuOpen = false;
      sheet.hidden = true;
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.setAttribute('aria-label', 'Open navigation menu');
      if (icon) {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
      if (app.lenis) app.lenis.start();
      document.documentElement.classList.remove('is-menu-open');
      toggleBtn.focus();
    }

    app.closeMobileMenu = closeMenu;

    toggleBtn.addEventListener('click', function () {
      if (app.mobileMenuOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    sheet.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (!app.mobileMenuOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu();
        return;
      }
      if (e.key === 'Tab') {
        var focusables = Array.prototype.slice.call(sheet.querySelectorAll(focusableSelector));
        focusables.unshift(toggleBtn);
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  function initHeaderDropdown() {
    var wrap = document.querySelector('.nav-drop');
    if (!wrap) return;
    var btn = wrap.querySelector('.nav-drop__btn');
    var panel = document.getElementById(btn ? btn.getAttribute('aria-controls') : '');
    if (!btn || !panel) return;

    var items = Array.prototype.slice.call(panel.querySelectorAll('a[href]'));
    var openTimer = null;
    var closeTimer = null;

    function isOpen() {
      return btn.getAttribute('aria-expanded') === 'true';
    }

    function open() {
      clearTimeout(closeTimer);
      btn.setAttribute('aria-expanded', 'true');
      panel.classList.add('is-open');
    }

    function close(returnFocus) {
      clearTimeout(openTimer);
      btn.setAttribute('aria-expanded', 'false');
      panel.classList.remove('is-open');
      if (returnFocus) btn.focus();
    }

    btn.addEventListener('click', function () {
      if (isOpen()) close(false);
      else open();
    });

    wrap.addEventListener('pointerenter', function (e) {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(closeTimer);
      openTimer = setTimeout(open, 120);
    });

    wrap.addEventListener('pointerleave', function (e) {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(openTimer);
      closeTimer = setTimeout(function () { close(false); }, 180);
    });

    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        open();
        if (items[0]) items[0].focus();
      } else if (e.key === 'Escape' && isOpen()) {
        e.preventDefault();
        close(true);
      }
    });

    panel.addEventListener('keydown', function (e) {
      var idx = items.indexOf(document.activeElement);
      if (e.key === 'Escape') {
        e.preventDefault();
        close(true);
      } else if (e.key === 'ArrowDown' && idx >= 0) {
        e.preventDefault();
        items[(idx + 1) % items.length].focus();
      } else if (e.key === 'ArrowUp' && idx >= 0) {
        e.preventDefault();
        items[(idx - 1 + items.length) % items.length].focus();
      }
    });

    document.addEventListener('click', function (e) {
      if (isOpen() && !wrap.contains(e.target)) close(false);
    });

    wrap.addEventListener('focusout', function (e) {
      if (isOpen() && !wrap.contains(e.relatedTarget)) close(false);
    });
  }

  function initMobileLoansAccordion() {
    var toggle = document.querySelector('[data-mob-loans-toggle]');
    if (!toggle) return;
    var panel = document.getElementById(toggle.getAttribute('aria-controls'));
    if (!panel) return;

    toggle.addEventListener('click', function () {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      panel.hidden = expanded;
    });
  }

  function initMobileBottomBar() {
    var bar = document.getElementById('mobile-bottom-bar');
    var heroCtas = document.querySelector('.hero__ctas');
    var enquiry = document.getElementById('enquiry');
    if (!bar || !heroCtas || !enquiry || typeof IntersectionObserver === 'undefined') return;

    var heroVisible = true;
    var enquiryVisible = false;

    function syncBar() {
      var show = !heroVisible && !enquiryVisible;
      bar.classList.toggle('is-visible', show);
    }

    var heroObs = new IntersectionObserver(
      function (entries) {
        heroVisible = entries[0].isIntersecting;
        syncBar();
      },
      { threshold: 0.1 }
    );
    var enquiryObs = new IntersectionObserver(
      function (entries) {
        enquiryVisible = entries[0].isIntersecting;
        syncBar();
      },
      { threshold: 0.08 }
    );

    heroObs.observe(heroCtas);
    enquiryObs.observe(enquiry);
  }

  function initFooterAccordions() {
    var toggles = Array.prototype.slice.call(document.querySelectorAll('[data-footer-accordion]'));
    if (!toggles.length) return;

    var mobileQuery = window.matchMedia('(max-width: 767.98px)');

    function syncPanels() {
      var isMobile = mobileQuery.matches;
      toggles.forEach(function (btn) {
        var panelId = btn.getAttribute('aria-controls');
        var panel = document.getElementById(panelId);
        if (!panel) return;
        if (isMobile) {
          var expanded = btn.getAttribute('aria-expanded') === 'true';
          panel.hidden = !expanded;
        } else {
          panel.hidden = false;
        }
      });
    }

    toggles.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!mobileQuery.matches) return;
        var expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        var panel = document.getElementById(btn.getAttribute('aria-controls'));
        if (panel) panel.hidden = expanded;
        if (window.ScrollTrigger) {
          requestAnimationFrame(function () {
            window.ScrollTrigger.refresh();
          });
        }
      });
    });

    if (mobileQuery.addEventListener) {
      mobileQuery.addEventListener('change', syncPanels);
    }
    syncPanels();
  }

  function bindMediaFrames(root) {
    var scope = root || document;
    var imgs = scope.querySelectorAll('img[data-fallback-img]');
    imgs.forEach(function (img) {
      if (img.getAttribute('data-fallback-bound') === 'true') return;
      img.setAttribute('data-fallback-bound', 'true');
      var frame = img.closest('[data-media-frame]');
      if (!frame) return;

      function markLoaded() {
        frame.classList.add('is-loaded');
        frame.classList.remove('is-fallback');
      }

      function markFallback() {
        frame.classList.add('is-fallback');
        frame.classList.remove('is-loaded');
      }

      if (img.complete) {
        if (img.naturalWidth > 0) {
          markLoaded();
        } else {
          markFallback();
        }
      } else {
        img.addEventListener('load', markLoaded, { once: true });
        img.addEventListener('error', markFallback, { once: true });
      }
    });
  }

  function initTrailingCursor() {
    var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer || app.reducedMotion) return;

    var dot = document.createElement('div');
    dot.className = 'vsc-cursor-dot';
    dot.setAttribute('aria-hidden', 'true');

    var ring = document.createElement('div');
    ring.className = 'vsc-cursor-ring';
    ring.setAttribute('aria-hidden', 'true');

    document.body.appendChild(dot);
    document.body.appendChild(ring);

    var mx = -100;
    var my = -100;
    var rx = -100;
    var ry = -100;
    var active = false;
    var rafId = null;

    function raf() {
      if (!active) {
        rafId = null;
        return;
      }
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      dot.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
      ring.style.transform = 'translate3d(' + rx.toFixed(1) + 'px,' + ry.toFixed(1) + 'px,0)';
      rafId = requestAnimationFrame(raf);
    }

    window.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX;
      my = e.clientY;
      if (!active) {
        active = true;
        document.body.classList.add('vsc-cursor-active');
        rx = mx;
        ry = my;
        if (!rafId) rafId = requestAnimationFrame(raf);
      }

      var target = e.target;
      var onDark = Boolean(
        target &&
        target.closest &&
        target.closest('.on-blue, .cta-band, .ticker, .topbar, .ip-cta__box, .site-dark')
      );
      dot.classList.toggle('is-on-dark', onDark);
      ring.classList.toggle('is-on-dark', onDark);

      var card = target && target.closest ? target.closest('.loan-card, .ip-loan-card, .biz-card') : null;
      var applyBtn = target && target.closest ? target.closest('.btn-vsc-primary') : null;
      if (applyBtn) {
        ring.textContent = 'Apply';
        ring.classList.add('is-label');
        ring.classList.remove('is-hover');
      } else if (card && !(target.closest && target.closest('button'))) {
        ring.textContent = 'View';
        ring.classList.add('is-label');
        ring.classList.remove('is-hover');
      } else if (target && target.closest && target.closest('a, button')) {
        ring.textContent = '';
        ring.classList.remove('is-label');
        ring.classList.add('is-hover');
      } else {
        ring.textContent = '';
        ring.classList.remove('is-label', 'is-hover');
      }
    }, { passive: true });

    document.addEventListener('mouseleave', function () {
      active = false;
      document.body.classList.remove('vsc-cursor-active');
    });
  }

  app.bindMediaFrames = bindMediaFrames;

  document.addEventListener('DOMContentLoaded', function () {
    bindMediaFrames(document);
    initLenis();
    initAnchorLinks();
    initTopBarAndHeader();
    initScrollSpy();
    initHeaderDropdown();
    initMobileMenu();
    initMobileLoansAccordion();
    initMobileBottomBar();
    initFooterAccordions();
    initTrailingCursor();
  });
})();
