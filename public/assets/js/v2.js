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
      if (typeof app.closeSheet === 'function') app.closeSheet();
      if (lenis && !prefersReduced) {
        lenis.scrollTo(target, { offset: -72, duration: 1.05 });
      } else {
        var y = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: Math.max(0, y), behavior: prefersReduced ? 'auto' : 'smooth' });
      }
      if (id === '#enquiry-card') {
        var focusTarget = loanPreset ? document.getElementById('field-name') : document.getElementById('field-name');
        if (focusTarget) setTimeout(function () { focusTarget.focus({ preventScroll: true }); }, 550);
      }
    });
  }

  function initHeaderAndProgress() {
    var header = document.getElementById('v2-header');
    var bar = document.getElementById('v2-progress');
    var lastY = window.scrollY || 0;
    var lastScrollTime = performance.now();
    var ticking = false;
    var pendingY = lastY;

    function render() {
      ticking = false;
      var y = pendingY;
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (bar) {
        bar.style.transform = 'scaleX(' + Math.max(0, Math.min(1, y / maxScroll)).toFixed(4) + ')';
      }
      if (header) {
        if (y <= 80) {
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
    var wrap = document.querySelector('.v2-nav__drop');
    if (!wrap) return;
    var btn = wrap.querySelector('[aria-controls]');
    var panel = btn ? document.getElementById(btn.getAttribute('aria-controls')) : null;
    if (!btn || !panel) return;
    var timer = null;

    function open() {
      clearTimeout(timer);
      btn.setAttribute('aria-expanded', 'true');
      panel.classList.add('is-open');
    }
    function close() {
      clearTimeout(timer);
      btn.setAttribute('aria-expanded', 'false');
      panel.classList.remove('is-open');
    }

    btn.addEventListener('click', function () {
      if (btn.getAttribute('aria-expanded') === 'true') close();
      else open();
    });
    wrap.addEventListener('pointerenter', function (e) {
      if (e.pointerType !== 'mouse') return;
      open();
    });
    wrap.addEventListener('pointerleave', function (e) {
      if (e.pointerType !== 'mouse') return;
      timer = setTimeout(close, 160);
    });
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) close();
    });
    wrap.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        close();
        btn.focus();
      }
    });
  }

  function initMobileSheet() {
    var toggle = document.getElementById('v2-menu-btn');
    var sheet = document.getElementById('v2-sheet');
    var backdrop = document.getElementById('v2-sheet-backdrop');
    var closeBtn = document.getElementById('v2-sheet-close');
    if (!toggle || !sheet || !backdrop) return;

    var subBtn = sheet.querySelector('[data-v2-sub-toggle]');
    var subList = subBtn ? document.getElementById(subBtn.getAttribute('aria-controls')) : null;
    var openState = false;

    function open() {
      openState = true;
      sheet.hidden = false;
      backdrop.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      if (lenis) lenis.stop();
      requestAnimationFrame(function () {
        sheet.classList.add('is-open');
        backdrop.classList.add('is-open');
        if (closeBtn) closeBtn.focus();
      });
    }

    function close() {
      if (!openState) return;
      openState = false;
      sheet.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      if (lenis) lenis.start();
      setTimeout(function () {
        if (!openState) {
          sheet.hidden = true;
          backdrop.hidden = true;
        }
      }, prefersReduced ? 0 : 480);
      toggle.focus();
    }

    app.closeSheet = close;
    toggle.addEventListener('click', function () {
      if (openState) close();
      else open();
    });
    backdrop.addEventListener('click', close);
    if (closeBtn) closeBtn.addEventListener('click', close);

    if (subBtn && subList) {
      subBtn.addEventListener('click', function () {
        var exp = subBtn.getAttribute('aria-expanded') === 'true';
        subBtn.setAttribute('aria-expanded', String(!exp));
        subList.hidden = exp;
      });
    }

    document.addEventListener('keydown', function (e) {
      if (!openState) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.key === 'Tab') {
        var focusables = Array.prototype.slice.call(sheet.querySelectorAll('a[href], button:not([disabled])')).filter(function (el) {
          return el.offsetParent !== null;
        });
        if (!focusables.length) return;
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

    if (prefersReduced) return;

    var floats = Array.prototype.slice.call(hero.querySelectorAll('.hs-v3-float'));

    // Mouse-tracked radial grid spotlight + layered parallax depth on floating cards
    if (finePointer) {
      var heroRaf = null;
      var mxPct = 50;
      var myPct = 42;
      var dxNorm = 0;
      var dyNorm = 0;

      hero.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var r = hero.getBoundingClientRect();
        mxPct = ((e.clientX - r.left) / Math.max(1, r.width)) * 100;
        myPct = ((e.clientY - r.top) / Math.max(1, r.height)) * 100;
        dxNorm = (e.clientX - (r.left + r.width / 2));
        dyNorm = (e.clientY - (r.top + r.height / 2));
        if (!heroRaf) {
          heroRaf = requestAnimationFrame(function () {
            heroRaf = null;
            hero.style.setProperty('--hs-mx', mxPct.toFixed(1) + '%');
            hero.style.setProperty('--hs-my', myPct.toFixed(1) + '%');
            for (var i = 0; i < floats.length; i += 1) {
              var depth = parseFloat(floats[i].getAttribute('data-parallax')) || 0;
              var tx = dxNorm * depth;
              var ty = dyNorm * depth;
              floats[i].style.transform = 'translate3d(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px,0)';
            }
          });
        }
      }, { passive: true });

      hero.addEventListener('pointerleave', function () {
        for (var i = 0; i < floats.length; i += 1) {
          floats[i].style.transform = '';
        }
      });
    }

    // Scroll-scrubbed drift on floating cards + gentle scale-out on center headline
    if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
      window.gsap.registerPlugin(window.ScrollTrigger);
      floats.forEach(function (card) {
        var shiftY = parseFloat(card.getAttribute('data-scroll-y')) || -36;
        var inner = card.querySelector('.hs-v3-float-inner') || card;
        window.gsap.to(inner, {
          y: shiftY,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.45
          }
        });
      });

      var inlinePhoto = hero.querySelector('.hs-v3-inline-photo img');
      if (inlinePhoto) {
        window.gsap.fromTo(
          inlinePhoto,
          { scale: 1 },
          {
            scale: 1.08,
            ease: 'none',
            scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.4 }
          }
        );
      }
    }
  }

  function initScrollReveals() {
    var targets = Array.prototype.slice.call(
      document.querySelectorAll('.v2-h2, .v2-stat, .v2-tilt-card, .v2-team-block, .v2-faq__item, .v2-enq-side, .v2-enquiry-card, .v2-footer__cta')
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

  function initCardSpotlights() {
    if (!finePointer || prefersReduced) return;
    var items = document.querySelectorAll('.v2-team-block, .v2-stat');
    items.forEach(function (el) {
      var raf = false;
      var sx = 50;
      var sy = 50;
      el.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var r = el.getBoundingClientRect();
        sx = ((e.clientX - r.left) / Math.max(1, r.width)) * 100;
        sy = ((e.clientY - r.top) / Math.max(1, r.height)) * 100;
        if (!raf) {
          raf = true;
          requestAnimationFrame(function () {
            raf = false;
            el.style.setProperty('--sx', sx.toFixed(1) + '%');
            el.style.setProperty('--sy', sy.toFixed(1) + '%');
          });
        }
      }, { passive: true });
    });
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

  function initAboutSection() {
    var statement = document.getElementById('v2-about-statement');
    if (statement && !prefersReduced) {
      var rawWords = statement.textContent.trim().split(/\s+/);
      statement.innerHTML = rawWords.map(function (w) {
        return '<span class="v2-word">' + w + '</span>';
      }).join(' ');
      document.documentElement.classList.add('v2-js');
      var words = Array.prototype.slice.call(statement.querySelectorAll('.v2-word'));
      var wordRaf = false;

      function updateWords() {
        wordRaf = false;
        var rect = statement.getBoundingClientRect();
        var vh = window.innerHeight || 800;
        var prog = Math.max(0, Math.min(1, (vh * 0.85 - rect.top) / Math.max(1, vh * 0.5)));
        var lit = Math.round(prog * words.length);
        for (var i = 0; i < words.length; i += 1) {
          words[i].classList.toggle('is-lit', i < lit);
        }
      }

      function scheduleWords() {
        if (!wordRaf) {
          wordRaf = true;
          requestAnimationFrame(updateWords);
        }
      }

      if (lenis) lenis.on('scroll', scheduleWords);
      else window.addEventListener('scroll', scheduleWords, { passive: true });
      updateWords();
    }

    var img = document.querySelector('.v2-about__media img');
    if (img && !prefersReduced && typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
      window.gsap.to(img, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: { trigger: '.v2-about__media', start: 'top bottom', end: 'bottom top', scrub: 0.4 }
      });
    }

    var rows = Array.prototype.slice.call(document.querySelectorAll('.v2-about-row'));
    rows.forEach(function (row) {
      var btn = row.querySelector('.v2-about-row__btn');
      function setOpen() {
        rows.forEach(function (r) {
          var isTarget = r === row;
          r.classList.toggle('is-open', isTarget);
          var b = r.querySelector('.v2-about-row__btn');
          if (b) b.setAttribute('aria-expanded', String(isTarget));
        });
      }
      if (btn) {
        btn.addEventListener('click', function () {
          var wasOpen = row.classList.contains('is-open');
          if (wasOpen) {
            row.classList.remove('is-open');
            btn.setAttribute('aria-expanded', 'false');
          } else {
            setOpen();
          }
        });
      }
      if (finePointer) {
        row.addEventListener('pointerenter', setOpen);
      }
    });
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

  function initTiltCards() {
    if (!finePointer || prefersReduced) return;
    var cards = document.querySelectorAll('.v2-tilt-card');
    cards.forEach(function (card) {
      var rafPending = false;
      var lastPx = 0.5;
      var lastPy = 0.5;
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        lastPx = (e.clientX - r.left) / Math.max(1, r.width);
        lastPy = (e.clientY - r.top) / Math.max(1, r.height);
        if (!rafPending) {
          rafPending = true;
          requestAnimationFrame(function () {
            rafPending = false;
            var ry = (lastPx - 0.5) * 8;
            var rx = (0.5 - lastPy) * 8;
            card.style.setProperty('--mx', (lastPx * 100).toFixed(1) + '%');
            card.style.setProperty('--my', (lastPy * 100).toFixed(1) + '%');
            card.style.transform = 'perspective(900px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
          });
        }
      });
      card.addEventListener('pointerleave', function () {
        card.style.transform = '';
      });
    });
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

  function initStackCards() {
    if (prefersReduced) return;
    var cards = Array.prototype.slice.call(document.querySelectorAll('.v2-stack-card'));
    if (!cards.length) return;
    var stackRaf = false;

    function update() {
      stackRaf = false;
      if (window.innerWidth < 900) {
        cards.forEach(function (c) { c.classList.remove('is-under'); });
        return;
      }
      for (var i = 0; i < cards.length; i += 1) {
        var next = cards[i + 1];
        if (!next) {
          cards[i].classList.remove('is-under');
          continue;
        }
        var nextTop = next.getBoundingClientRect().top;
        cards[i].classList.toggle('is-under', nextTop < 260);
      }
    }

    function schedule() {
      if (!stackRaf) {
        stackRaf = true;
        requestAnimationFrame(update);
      }
    }

    if (lenis) lenis.on('scroll', schedule);
    else window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    update();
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
      var onBlue = Boolean(t && t.closest && t.closest('.v2-sec--blue, .v2-marquee--blue, .v2-footer, .v2-why__hero, .v2-enq-side'));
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
    initCardSpotlights();
    initFooterSpotlight();
    initMarquees();
    initLoansHorizontal();
    initAboutSection();
    initBusinessAccordion();
    initTiltCards();
    initCounters();
    initStackCards();
    initFaq();
    initMagneticButtons();
    initCursor();
  });
})();
