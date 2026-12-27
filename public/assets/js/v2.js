/* ==========================================================================
   Venture Studio Capital Partners — indexv2.html Interactive Script
   GSAP 3.12.5 + ScrollTrigger + Lenis 1.1.18 (CDN, graceful fallback).
   Fully readable with JS or CDN disabled. Respects prefers-reduced-motion.
   ========================================================================== */
(function () {
  'use strict';

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  window.VscApp = window.VscApp || {};
  var app = window.VscApp;
  app.reducedMotion = prefersReduced;

  var lenis = null;
  var scrollVelocity = 0;

  function initMediaFallbacks() {
    var imgs = document.querySelectorAll('img[data-v2-img]');
    imgs.forEach(function (img) {
      var frame = img.closest('[data-v2-frame]');
      function markMissing() {
        if (frame) frame.classList.add('is-missing');
      }
      if (img.complete && img.naturalWidth === 0) {
        markMissing();
      } else {
        img.addEventListener('error', markMissing, { once: true });
      }
    });
  }

  function initSmoothScroll() {
    if (prefersReduced || typeof window.Lenis === 'undefined') return;

    lenis = new window.Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      syncTouch: false,
      autoRaf: false
    });
    app.lenis = lenis;

    if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
      window.gsap.registerPlugin(window.ScrollTrigger);
      lenis.on('scroll', function (e) {
        scrollVelocity = e.velocity || 0;
        window.ScrollTrigger.update();
      });
      window.gsap.ticker.add(function (time) {
        lenis.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);

      var refreshAll = function () {
        if (lenis) lenis.resize();
        window.ScrollTrigger.refresh();
      };
      window.addEventListener('load', refreshAll, { once: true });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(refreshAll);
      }
    } else {
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }

  function initAnchorsAndLoanChips() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;

      var loanPreset = a.getAttribute('data-loan');
      if (loanPreset) {
        var select = document.getElementById('field-loan');
        if (select) {
          select.value = loanPreset;
          select.dispatchEvent(new Event('change', { bubbles: true }));
        }
      }

      var id = a.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (typeof app.closeMobileMenu === 'function') app.closeMobileMenu();
      if (lenis && !prefersReduced) {
        lenis.scrollTo(target, { offset: -72, duration: 1.05 });
      } else {
        var y = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: Math.max(0, y), behavior: prefersReduced ? 'auto' : 'smooth' });
      }
      if (id === '#enquiry-card' || id === '#enquiry') {
        var focusTarget = document.getElementById('field-name');
        if (focusTarget) setTimeout(function () { focusTarget.focus({ preventScroll: true }); }, 550);
      }
    });
  }

  function initHeaderAndProgress() {
    var topbar = document.getElementById('topbar');
    var header = document.getElementById('site-header');
    var bar = document.getElementById('v2-progress');
    var lastY = window.scrollY || 0;
    var lastScrollTime = performance.now();
    var ticking = false;
    var pendingY = lastY;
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

    function render() {
      ticking = false;
      var y = pendingY;
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (bar) {
        bar.style.transform = 'scaleX(' + Math.max(0, Math.min(1, y / maxScroll)).toFixed(4) + ')';
      }
      if (topbar) {
        topbar.classList.toggle('is-collapsed', y > 40);
      }
      if (header) {
        header.classList.toggle('is-scrolled', y > 60);
        if (y <= 120 || app.mobileMenuOpen || headerFocused) {
          header.classList.remove('is-hidden');
        } else if (y > lastY + 8) {
          header.classList.add('is-hidden');
        } else if (y < lastY - 8) {
          header.classList.remove('is-hidden');
        }
      }
      if (!lenis) {
        var now = performance.now();
        var dt = Math.max(16, now - lastScrollTime);
        scrollVelocity = ((y - lastY) / dt) * 16;
        lastScrollTime = now;
      }
      lastY = y;
    }

    function schedule(y) {
      pendingY = y;
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(render);
      }
    }

    if (lenis) {
      lenis.on('scroll', function (e) { schedule(e.scroll); });
    } else {
      window.addEventListener('scroll', function () {
        schedule(window.scrollY || window.pageYOffset || 0);
      }, { passive: true });
    }
    render();
  }

  function initDropdown() {
    var wrap = document.querySelector('.nav-drop');
    if (!wrap) return;
    var btn = wrap.querySelector('.nav-drop__btn');
    var panel = btn ? document.getElementById(btn.getAttribute('aria-controls')) : null;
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

  function initMobileSheet() {
    var toggleBtn = document.getElementById('mobile-menu-toggle');
    var sheet = document.getElementById('mobile-menu-sheet');
    if (!toggleBtn || !sheet) return;

    var icon = toggleBtn.querySelector('[data-menu-icon]');
    var focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
    var subBtn = sheet.querySelector('[data-mob-loans-toggle]');
    var subPanel = subBtn ? document.getElementById(subBtn.getAttribute('aria-controls')) : null;
    app.mobileMenuOpen = false;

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
      if (lenis) lenis.stop();
      document.documentElement.classList.add('is-menu-open');

      var links = sheet.querySelectorAll('.mobile-sheet__link');
      if (window.gsap && !prefersReduced && links.length) {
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
      if (lenis) lenis.start();
      document.documentElement.classList.remove('is-menu-open');
      toggleBtn.focus();
    }

    app.closeMobileMenu = closeMenu;

    toggleBtn.addEventListener('click', function () {
      if (app.mobileMenuOpen) closeMenu();
      else openMenu();
    });

    sheet.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });

    if (subBtn && subPanel) {
      subBtn.addEventListener('click', function () {
        var expanded = subBtn.getAttribute('aria-expanded') === 'true';
        subBtn.setAttribute('aria-expanded', String(!expanded));
        subPanel.hidden = expanded;
      });
    }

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

  function initHeroLedgerGrid() {
    var hero = document.getElementById('hero');
    if (!hero) return;

    requestAnimationFrame(function () {
      setTimeout(function () { hero.classList.add('is-ready'); }, 180);
    });

    if (prefersReduced || !finePointer) return;

    var heroRaf = null;
    var mxPct = 50;
    var myPct = 42;

    hero.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var r = hero.getBoundingClientRect();
      mxPct = ((e.clientX - r.left) / Math.max(1, r.width)) * 100;
      myPct = ((e.clientY - r.top) / Math.max(1, r.height)) * 100;
      if (!heroRaf) {
        heroRaf = requestAnimationFrame(function () {
          heroRaf = null;
          hero.style.setProperty('--hs-mx', mxPct.toFixed(1) + '%');
          hero.style.setProperty('--hs-my', myPct.toFixed(1) + '%');
        });
      }
    }, { passive: true });
  }

  function initScrollReveals() {
    var targets = Array.prototype.slice.call(
      document.querySelectorAll('.v2-h2, .v2-sec-h2, .v2-about-stat, .v2-faq__item, .v2-enq-side, .v2-enquiry-card, .v2-footer__cta, .v2-team-card')
    );
    if (!targets.length || prefersReduced || typeof IntersectionObserver === 'undefined') return;

    document.documentElement.classList.add('v2-reveal-ready');
    targets.forEach(function (el) {
      el.setAttribute('data-v2-reveal', '');
    });

    var obs = new IntersectionObserver(function (entries) {
      var batchDelay = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        obs.unobserve(el);
        el.style.transitionDelay = Math.min(280, batchDelay) + 'ms';
        el.classList.add('is-in');
        batchDelay += 55;
        setTimeout(function () { el.style.transitionDelay = ''; }, 950);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    targets.forEach(function (el) { obs.observe(el); });
  }

  function initFooterSpotlight() {
    if (!finePointer || prefersReduced) return;
    var footer = document.querySelector('.v2-footer');
    if (!footer) return;
    var footRaf = null;
    var fx = 50;
    var fy = 20;
    footer.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var r = footer.getBoundingClientRect();
      fx = ((e.clientX - r.left) / Math.max(1, r.width)) * 100;
      fy = ((e.clientY - r.top) / Math.max(1, r.height)) * 100;
      if (!footRaf) {
        footRaf = requestAnimationFrame(function () {
          footRaf = null;
          footer.style.setProperty('--foot-mx', fx.toFixed(1) + '%');
          footer.style.setProperty('--foot-my', fy.toFixed(1) + '%');
        });
      }
    }, { passive: true });
  }

  function initMarquees() {
    if (prefersReduced) return;
    var tracks = Array.prototype.slice.call(document.querySelectorAll('[data-v2-marquee]'));
    if (!tracks.length) return;

    var state = tracks.map(function (el) {
      var group = el.children[0];
      if (group) {
        var baseHtml = group.innerHTML;
        var minWidth = Math.max(window.innerWidth * 2, 2400);
        var safety = 0;
        while (el.scrollWidth < minWidth && safety < 6) {
          var clone = document.createElement('div');
          clone.className = group.className;
          clone.setAttribute('aria-hidden', 'true');
          clone.innerHTML = baseHtml;
          el.appendChild(clone);
          safety += 1;
        }
      }
      var speed = parseFloat(el.getAttribute('data-speed')) || 40;
      var dir = parseFloat(el.getAttribute('data-dir')) || -1;
      var paused = false;
      var container = el.parentElement;
      if (container) {
        container.addEventListener('pointerenter', function () { paused = true; });
        container.addEventListener('pointerleave', function () { paused = false; });
      }
      return {
        el: el,
        group: group,
        offset: 0,
        speed: speed,
        dir: dir,
        paused: function () { return paused; }
      };
    });

    var lastTime = performance.now();
    function tick(now) {
      var dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      var boost = 1 + Math.min(2.8, Math.abs(scrollVelocity) * 0.06);
      scrollVelocity *= 0.92;

      state.forEach(function (m) {
        if (m.paused()) return;
        var w = m.group ? m.group.offsetWidth : 0;
        if (!w) return;
        m.offset += m.dir * m.speed * boost * dt;
        if (m.dir < 0 && m.offset <= -w) m.offset += w;
        if (m.dir > 0 && m.offset >= 0) m.offset -= w;
        m.el.style.transform = 'translate3d(' + m.offset.toFixed(1) + 'px,0,0)';
      });
      requestAnimationFrame(tick);
    }

    state.forEach(function (m) {
      if (m.dir > 0 && m.group) m.offset = -m.group.offsetWidth;
    });
    requestAnimationFrame(tick);
  }

  function initLoansHorizontal() {
    if (prefersReduced || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') return;
    var section = document.getElementById('loans');
    var track = document.getElementById('v2-loans-track');
    if (!section || !track) return;

    window.gsap.registerPlugin(window.ScrollTrigger);
    var mm = window.gsap.matchMedia();
    mm.add('(min-width: 900px)', function () {
      function getDistance() {
        return Math.max(0, track.scrollWidth - section.clientWidth + 64);
      }
      var tween = window.gsap.to(track, {
        x: function () { return -getDistance(); },
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 64px',
          end: function () { return '+=' + Math.max(300, getDistance()); },
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          fastScrollEnd: true,
          invalidateOnRefresh: true
        }
      });
      return function () {
        if (tween.scrollTrigger) tween.scrollTrigger.kill();
        tween.kill();
        window.gsap.set(track, { clearProps: 'transform' });
      };
    });
  }

  function initAboutIllustration() {
    var art = document.getElementById('v2-about-art');
    if (!art) return;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      art.classList.add('is-drawn');
      return;
    }
    document.documentElement.classList.add('v2-draw-ready');
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        art.classList.add('is-drawn');
        obs.unobserve(art);
      });
    }, { threshold: 0.3 });
    obs.observe(art);
  }

  function initBusinessAccordion() {
    var panels = Array.prototype.slice.call(document.querySelectorAll('.v2-biz-panel'));
    panels.forEach(function (panel) {
      function activate() {
        panels.forEach(function (p) { p.classList.toggle('is-active', p === panel); });
      }
      panel.addEventListener('pointerenter', activate);
      panel.addEventListener('focus', activate);
      panel.addEventListener('click', activate);
    });
  }

  function initWhyUsSplit() {
    var mediaImg = document.querySelector('.v2-why-split__media img');
    if (mediaImg && !prefersReduced && typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
      window.gsap.registerPlugin(window.ScrollTrigger);
      window.gsap.fromTo(
        mediaImg,
        { scale: 1.08 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.v2-why-split',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5
          }
        }
      );
    }

    var boxes = Array.prototype.slice.call(document.querySelectorAll('.v2-value-box'));
    if (!boxes.length) return;

    // Tap/click toggle for touch devices so hover state works on tap too
    boxes.forEach(function (box) {
      box.addEventListener('click', function () {
        if (finePointer) return;
        var active = box.classList.contains('is-active');
        boxes.forEach(function (b) { b.classList.remove('is-active'); });
        if (!active) box.classList.add('is-active');
      });
    });

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      boxes.forEach(function (b) { b.classList.add('is-in'); });
      return;
    }

    document.documentElement.classList.add('v2-draw-ready');
    var grid = document.querySelector('.v2-values-grid');
    if (!grid) return;

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        obs.unobserve(grid);
        boxes.forEach(function (box, idx) {
          setTimeout(function () {
            box.classList.add('is-in');
          }, idx * 80);
        });
      });
    }, { threshold: 0.2 });

    obs.observe(grid);
  }

  function initCounters() {
    var els = Array.prototype.slice.call(document.querySelectorAll('[data-v2-count]'));
    if (!els.length || prefersReduced || typeof IntersectionObserver === 'undefined') return;

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        obs.unobserve(el);
        var target = parseInt(el.getAttribute('data-v2-count'), 10);
        var suffix = el.getAttribute('data-v2-suffix') || '';
        if (isNaN(target)) return;
        var start = performance.now();
        var dur = 1200;
        function step(now) {
          var t = Math.min(1, (now - start) / dur);
          var eased = 1 - Math.pow(1 - t, 3);
          el.textContent = Math.round(target * eased) + suffix;
          if (t < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.35 });

    els.forEach(function (el) { obs.observe(el); });
  }

  function initProcessProgress() {
    var box = document.getElementById('v2-proc-box');
    var bar = document.getElementById('v2-proc-bar');
    var steps = Array.prototype.slice.call(document.querySelectorAll('.v2-proc-step'));
    if (!box || !bar || !steps.length) return;

    // Tap/click toggle for touch devices
    steps.forEach(function (step) {
      step.addEventListener('click', function () {
        if (finePointer) return;
        var wasActive = step.classList.contains('is-active');
        steps.forEach(function (s) { s.classList.remove('is-active'); });
        if (!wasActive) step.classList.add('is-active');
      });
    });

    if (prefersReduced) {
      bar.style.transform = 'scaleX(1)';
      steps.forEach(function (s) { s.classList.add('is-lit'); });
      return;
    }

    var rafPending = false;
    function update() {
      rafPending = false;
      var rect = box.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      var start = vh * 0.85;
      var end = vh * 0.32;
      var progress = Math.max(0, Math.min(1, (start - rect.top) / Math.max(1, start - end)));
      bar.style.transform = 'scaleX(' + progress.toFixed(4) + ')';
      steps.forEach(function (step, idx) {
        var threshold = (idx + 0.15) / steps.length;
        step.classList.toggle('is-lit', progress >= threshold);
      });
    }

    function schedule() {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(update);
      }
    }

    if (lenis) lenis.on('scroll', schedule);
    else window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    update();
  }

  function initTeamCards() {
    var cards = Array.prototype.slice.call(document.querySelectorAll('.v2-team-card'));
    if (!cards.length) return;

    // On touch devices, first tap reveals the hover line + filled circle; second tap follows link
    cards.forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (finePointer) return;
        if (!card.classList.contains('is-active')) {
          e.preventDefault();
          cards.forEach(function (c) { c.classList.remove('is-active'); });
          card.classList.add('is-active');
        }
      });
    });

    document.addEventListener('click', function (e) {
      if (finePointer) return;
      if (!e.target.closest('.v2-team-card')) {
        cards.forEach(function (c) { c.classList.remove('is-active'); });
      }
    });
  }

  function initFaq() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.v2-faq__item'));
    items.forEach(function (item) {
      var btn = item.querySelector('.v2-faq__q');
      if (!btn) return;
      btn.addEventListener('click', function () {
        var wasOpen = btn.getAttribute('aria-expanded') === 'true';
        items.forEach(function (other) {
          other.classList.remove('is-open');
          var ob = other.querySelector('.v2-faq__q');
          if (ob) ob.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  function initMagneticButtons() {
    if (!finePointer || prefersReduced) return;
    var btns = document.querySelectorAll('[data-magnetic]');
    btns.forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        var dx = Math.max(-8, Math.min(8, (e.clientX - (r.left + r.width / 2)) * 0.22));
        var dy = Math.max(-8, Math.min(8, (e.clientY - (r.top + r.height / 2)) * 0.28));
        btn.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,0)';
      });
      btn.addEventListener('pointerleave', function () {
        btn.style.transform = '';
      });
    });
  }

  function initCursor() {
    if (!finePointer || prefersReduced) return;
    var dot = document.createElement('div');
    dot.className = 'v2-cursor-dot';
    dot.setAttribute('aria-hidden', 'true');
    var ring = document.createElement('div');
    ring.className = 'v2-cursor-ring';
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
      if (!active) { rafId = null; return; }
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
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
        document.body.classList.add('v2-cursor-on');
        rx = mx;
        ry = my;
        if (!rafId) rafId = requestAnimationFrame(raf);
      }

      var t = e.target;
      var onBlue = Boolean(t && t.closest && t.closest('.topbar, .v2-sec--blue, .v2-marquee--blue, .v2-footer, .v2-enq-side'));
      ring.classList.toggle('is-on-blue', onBlue);

      var labeled = t && t.closest ? t.closest('[data-cursor]') : null;
      if (labeled) {
        ring.textContent = labeled.getAttribute('data-cursor') || '';
        ring.classList.add('is-label');
        ring.classList.remove('is-hover');
      } else if (t && t.closest && t.closest('a, button')) {
        ring.textContent = '';
        ring.classList.remove('is-label');
        ring.classList.add('is-hover');
      } else {
        ring.textContent = '';
        ring.classList.remove('is-label', 'is-hover');
      }
    }, { passive: true });

    window.addEventListener('pointerdown', function () {
      dot.classList.add('is-down');
      ring.classList.add('is-down');
    });
    window.addEventListener('pointerup', function () {
      dot.classList.remove('is-down');
      ring.classList.remove('is-down');
    });
    document.addEventListener('mouseleave', function () {
      active = false;
      document.body.classList.remove('v2-cursor-on');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initMediaFallbacks();
    initSmoothScroll();
    initAnchorsAndLoanChips();
    initHeaderAndProgress();
    initDropdown();
    initMobileSheet();
    initHeroLedgerGrid();
    initScrollReveals();
    initFooterSpotlight();
    initMarquees();
    initLoansHorizontal();
    initAboutIllustration();
    initBusinessAccordion();
    initWhyUsSplit();
    initCounters();
    initProcessProgress();
    initTeamCards();
    initFaq();
    initMagneticButtons();
    initCursor();
  });
})();
