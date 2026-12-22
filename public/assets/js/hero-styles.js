/* ==========================================================================
   VSC Partners (Venture Studio Capital) — Hero Variants Motion & Interaction
   File: assets/js/hero-styles.js
   Motion only; every hero is fully readable and usable without JavaScript.
   Reads document.body.dataset.hero and initializes only that hero.
   ========================================================================== */
(function () {
  'use strict';

  var BOLD_LOGO_SRC = 'assets/aistudio/VSC-Partners-Logo-Bold_7716fe89.png';

  function isLowEndDevice() {
    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    var saveData = Boolean(conn && conn.saveData);
    var cores = navigator.hardwareConcurrency;
    return saveData || (typeof cores === 'number' && cores <= 2);
  }

  function applyAttachedBoldLogo() {
    var logoImgs = document.querySelectorAll('.site-logo__img');
    logoImgs.forEach(function (img) {
      if (img.getAttribute('src') !== BOLD_LOGO_SRC) {
        img.setAttribute('src', BOLD_LOGO_SRC);
      }
      img.setAttribute('alt', 'VSC Partners — Venture Studio Capital');
    });
  }

  function bindHxMedia(root) {
    var scope = root || document;
    var frames = scope.querySelectorAll('[data-hx-media]');
    frames.forEach(function (frame) {
      var img = frame.querySelector('[data-hx-img]');
      if (!img) return;
      function markLoaded() {
        frame.classList.add('is-loaded');
        frame.classList.remove('is-error');
      }
      function markError() {
        frame.classList.add('is-error');
        frame.classList.remove('is-loaded');
      }
      if (img.complete) {
        if (img.naturalWidth > 0) markLoaded();
        else markError();
      } else {
        img.addEventListener('load', markLoaded, { once: true });
        img.addEventListener('error', markError, { once: true });
      }
    });
  }

  function updatePauseBtn(btn, paused, playLabel, pauseLabel) {
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(paused));
    btn.setAttribute('aria-label', paused ? playLabel : pauseLabel);
    var icon = btn.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-pause', !paused);
      icon.classList.toggle('fa-play', paused);
    }
  }

  function setPathLengthDash(path) {
    if (!path || typeof path.getTotalLength !== 'function') return 0;
    var len = path.getTotalLength();
    path.style.strokeDasharray = String(len);
    path.style.strokeDashoffset = String(len);
    return len;
  }

  function animateCounters(scope, gsap, duration) {
    scope.querySelectorAll('[data-hx-count]').forEach(function (el) {
      var target = parseInt(el.getAttribute('data-hx-count'), 10);
      var suffix = el.getAttribute('data-hx-suffix') || '';
      if (isNaN(target)) return;
      var obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: duration || 1.5,
        delay: 0.4,
        ease: 'power2.out',
        snap: { val: 1 },
        onUpdate: function () {
          el.textContent = Math.round(obj.val) + suffix;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     HERO 1 — Corporate Duotone (S2 DoFi)
     ------------------------------------------------------------------------ */
  function initHero1(hero, gsap, ScrollTrigger, c, lowEnd) {
    var cleanups = [];
    if (c.reduce) return function () {};

    var photo = hero.querySelector('.hx-1__photo');
    var flutes = Array.prototype.slice.call(hero.querySelectorAll('.hx-1__flutes i'));
    var tag = hero.querySelector('.hx-tag');
    var lines = hero.querySelectorAll('.hx-line__in');
    var highlight = hero.querySelector('.hx-1__highlight');
    var desc = hero.querySelector('.hx-1__desc');
    var ctas = hero.querySelectorAll('.hx-1__ctas .hx-btn');
    var statement = hero.querySelector('.hx-1__statement');
    var trust = hero.querySelector('.hx-trust');
    var servicesLine = hero.querySelector('.hx-1__services-line');
    var services = hero.querySelectorAll('.hx-1__service-list li');

    var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    if (photo) tl.fromTo(photo, { scale: 1.15, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.6 }, 0);
    if (flutes.length) {
      tl.fromTo(
        flutes,
        { scaleY: 0 },
        { scaleY: 1, duration: 1.0, ease: 'power4.out', stagger: { each: 0.035, from: 'start' } },
        0.1
      );
    }
    if (tag) tl.fromTo(tag, { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55 }, 0.15);
    if (lines.length) tl.fromTo(lines, { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.12 }, 0.25);
    if (highlight) tl.fromTo(highlight, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.65 }, 0.55);
    if (desc) tl.fromTo(desc, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.65 }, 0.65);
    if (ctas.length) {
      tl.fromTo(
        ctas,
        { clipPath: 'inset(0 100% 0 0)', autoAlpha: 0 },
        { clipPath: 'inset(0 0% 0 0)', autoAlpha: 1, duration: 0.65, stagger: 0.12 },
        0.78
      );
    }
    if (statement) tl.fromTo(statement, { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5 }, 0.92);
    if (trust) tl.fromTo(trust, { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5 }, 1.0);
    if (servicesLine) tl.fromTo(servicesLine, { scaleX: 0 }, { scaleX: 1, duration: 0.8 }, 0.85);
    if (services.length) tl.fromTo(services, { y: 32, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.1 }, 0.95);

    if (c.fine && !lowEnd) {
      var fluteX = flutes.map(function (el, i) {
        var depth = ((i % 3) - 1) * 0.6 + 0.4;
        return { to: gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3.out' }), depth: depth };
      });
      var photoX = photo ? gsap.quickTo(photo, 'x', { duration: 0.9, ease: 'power3.out' }) : null;

      function onMove(e) {
        var rect = hero.getBoundingClientRect();
        var px = (e.clientX - rect.left) / rect.width - 0.5;
        fluteX.forEach(function (f) {
          f.to(px * f.depth * 24);
        });
        if (photoX) photoX(px * 24);
      }
      function onLeave() {
        fluteX.forEach(function (f) { f.to(0); });
        if (photoX) photoX(0);
      }
      hero.addEventListener('pointermove', onMove);
      hero.addEventListener('pointerleave', onLeave);
      cleanups.push(function () {
        hero.removeEventListener('pointermove', onMove);
        hero.removeEventListener('pointerleave', onLeave);
      });
    }

    if (ScrollTrigger && c.desktop) {
      var mainText = hero.querySelector('.hx-1__main');
      var scrollTl = gsap.timeline({
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 }
      });
      if (photo) scrollTl.to(photo, { yPercent: 8, scale: 1.08, ease: 'none' }, 0);
      if (mainText) scrollTl.to(mainText, { y: -30, autoAlpha: 0.4, ease: 'none' }, 0);
      flutes.forEach(function (flute, i) {
        scrollTl.to(flute, { yPercent: Math.sin(i * 0.55) * 10, ease: 'none' }, 0);
      });
      cleanups.push(function () {
        if (scrollTl.scrollTrigger) scrollTl.scrollTrigger.kill();
        scrollTl.kill();
      });
    }

    return function () {
      tl.kill();
      cleanups.forEach(function (fn) { fn(); });
    };
  }

  /* ------------------------------------------------------------------------
     HERO 2 — Bold Dome (S1 Synox)
     ------------------------------------------------------------------------ */
  function initHero2(hero, gsap, ScrollTrigger, c, lowEnd) {
    var cleanups = [];
    var pauseBtn = hero.querySelector('.hx-pause');
    var marqueeWrap = hero.querySelector('.hx-2__marquee-wrap');
    var track = hero.querySelector('.hx-2__track');
    var paused = false;
    var inView = true;
    var focusedIn = false;
    var hovered = false;

    if (c.reduce) {
      if (pauseBtn) pauseBtn.hidden = true;
      return function () {};
    }

    var arcs = hero.querySelectorAll('.hx-2__arc path');
    arcs.forEach(setPathLengthDash);
    var growthPath = hero.querySelector('.hx-2__growth-path');
    var growthLen = setPathLengthDash(growthPath);
    var growthNodes = hero.querySelectorAll('.hx-2__growth-node');
    var orbitPath = hero.querySelector('.hx-2__orbit-path');
    var orbitNode = hero.querySelector('.hx-2__orbit-node');
    var orbitLen = orbitPath && typeof orbitPath.getTotalLength === 'function' ? orbitPath.getTotalLength() : 0;

    var dome = hero.querySelector('.hx-2__dome');
    var arch = hero.querySelector('.hx-2__arch');
    var archImg = arch ? arch.querySelector('.hx-media__img') : null;
    var tag = hero.querySelector('.hx-tag');
    var lines = hero.querySelectorAll('.hx-line__in');
    var highlight = hero.querySelector('.hx-2__highlight');
    var leftItems = hero.querySelectorAll('.hx-2__left > *');

    var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    if (arcs.length) tl.to(arcs, { strokeDashoffset: 0, duration: 1.4, stagger: 0.1 }, 0);
    if (tag) tl.fromTo(tag, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5 }, 0.08);
    if (lines.length) tl.fromTo(lines, { yPercent: 110 }, { yPercent: 0, duration: 0.85, stagger: 0.12 }, 0.15);
    if (highlight) tl.fromTo(highlight, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55 }, 0.45);
    if (dome) tl.fromTo(dome, { scale: 0.8, y: 60, autoAlpha: 0 }, { scale: 1, y: 0, autoAlpha: 1, duration: 1.1 }, 0.25);
    if (arch) {
      tl.fromTo(
        arch,
        { clipPath: 'inset(100% 0 0 0 round 999px 999px 24px 24px)' },
        { clipPath: 'inset(0% 0 0 0 round 999px 999px 24px 24px)', duration: 1.2, ease: 'power4.inOut' },
        0.35
      );
    }
    if (archImg) tl.fromTo(archImg, { scale: 1.2 }, { scale: 1, duration: 1.3 }, 0.35);
    if (growthPath && growthLen) tl.to(growthPath, { strokeDashoffset: 0, duration: 2.0, ease: 'power2.inOut' }, 0.3);
    if (growthNodes.length) tl.fromTo(growthNodes, { scale: 0, transformOrigin: 'center center' }, { scale: 1, duration: 0.45, stagger: 0.1, ease: 'back.out(1.8)' }, 0.8);
    if (leftItems.length) tl.fromTo(leftItems, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.1 }, 0.55);

    animateCounters(hero, gsap, 1.6);

    // Orbit travelling node
    var orbitTween = null;
    if (orbitPath && orbitNode && orbitLen && !lowEnd) {
      var orbitProg = { t: 0 };
      function placeOrbit() {
        var pt = orbitPath.getPointAtLength((orbitProg.t % 1) * orbitLen);
        orbitNode.setAttribute('cx', pt.x.toFixed(1));
        orbitNode.setAttribute('cy', pt.y.toFixed(1));
      }
      placeOrbit();
      orbitTween = gsap.to(orbitProg, {
        t: 1,
        duration: 8,
        ease: 'none',
        repeat: -1,
        onUpdate: placeOrbit
      });
    }

    // Marquee loop with velocity coupling
    var marqueeTween = null;
    if (track) {
      marqueeTween = gsap.to(track, {
        xPercent: -50,
        duration: 50,
        ease: 'none',
        repeat: -1
      });
    }

    function syncLoops() {
      var run = !paused && inView && !document.hidden;
      if (orbitTween) {
        if (run) orbitTween.play();
        else orbitTween.pause();
      }
      if (marqueeTween) {
        if (run && !hovered && !focusedIn) marqueeTween.play();
        else marqueeTween.pause();
      }
    }

    if (pauseBtn) {
      function onPauseClick() {
        paused = !paused;
        updatePauseBtn(pauseBtn, paused, 'Resume funding solutions marquee and orbit', 'Pause funding solutions marquee and orbit');
        syncLoops();
      }
      pauseBtn.addEventListener('click', onPauseClick);
      cleanups.push(function () { pauseBtn.removeEventListener('click', onPauseClick); });
    }

    if (marqueeWrap) {
      function onEnter() { hovered = true; syncLoops(); }
      function onLeave() { hovered = false; syncLoops(); }
      function onFocusIn() { focusedIn = true; syncLoops(); }
      function onFocusOut(e) {
        if (!marqueeWrap.contains(e.relatedTarget)) { focusedIn = false; syncLoops(); }
      }
      marqueeWrap.addEventListener('pointerenter', onEnter);
      marqueeWrap.addEventListener('pointerleave', onLeave);
      marqueeWrap.addEventListener('focusin', onFocusIn);
      marqueeWrap.addEventListener('focusout', onFocusOut);
      cleanups.push(function () {
        marqueeWrap.removeEventListener('pointerenter', onEnter);
        marqueeWrap.removeEventListener('pointerleave', onLeave);
        marqueeWrap.removeEventListener('focusin', onFocusIn);
        marqueeWrap.removeEventListener('focusout', onFocusOut);
      });
    }

    function onVis() { syncLoops(); }
    document.addEventListener('visibilitychange', onVis);
    cleanups.push(function () { document.removeEventListener('visibilitychange', onVis); });

    if (ScrollTrigger) {
      var visSt = ScrollTrigger.create({
        trigger: hero,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: function (self) { inView = self.isActive; syncLoops(); }
      });
      cleanups.push(function () { visSt.kill(); });

      if (marqueeTween && !lowEnd) {
        var velSt = ScrollTrigger.create({
          trigger: hero,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: function (self) {
            if (paused || hovered || focusedIn) return;
            var boost = Math.min(3, Math.abs(self.getVelocity()) / 800);
            gsap.to(marqueeTween, { timeScale: 1 + boost, duration: 0.25, overwrite: true });
            gsap.to(marqueeTween, { timeScale: 1, duration: 0.8, delay: 0.2, overwrite: false });
          }
        });
        cleanups.push(function () { velSt.kill(); });
      }

      if (c.desktop) {
        var domeStage = hero.querySelector('.hx-2__dome-stage');
        var orbitSvg = hero.querySelector('.hx-2__orbit');
        var headerBlock = hero.querySelector('.hx-2__header');
        var scrollTl = gsap.timeline({
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 }
        });
        if (domeStage) scrollTl.to(domeStage, { yPercent: -10, ease: 'none' }, 0);
        if (orbitSvg) scrollTl.to(orbitSvg, { rotate: 25, transformOrigin: 'center center', ease: 'none' }, 0);
        if (headerBlock) scrollTl.to(headerBlock, { y: -40, autoAlpha: 0.4, ease: 'none' }, 0);
        cleanups.push(function () {
          if (scrollTl.scrollTrigger) scrollTl.scrollTrigger.kill();
          scrollTl.kill();
        });
      }
    }

    if (c.fine && !lowEnd) {
      var dToX = dome ? gsap.quickTo(dome, 'x', { duration: 0.7, ease: 'power3.out' }) : null;
      var dToY = dome ? gsap.quickTo(dome, 'y', { duration: 0.7, ease: 'power3.out' }) : null;
      var aToX = arch ? gsap.quickTo(arch, 'x', { duration: 0.7, ease: 'power3.out' }) : null;
      var aToY = arch ? gsap.quickTo(arch, 'y', { duration: 0.7, ease: 'power3.out' }) : null;
      function onMove(e) {
        var r = hero.getBoundingClientRect();
        var nx = (e.clientX - r.left) / r.width - 0.5;
        var ny = (e.clientY - r.top) / r.height - 0.5;
        if (dToX) { dToX(nx * 18); dToY(ny * 12); }
        if (aToX) { aToX(nx * 28); aToY(ny * 18); }
      }
      function onLeave() {
        if (dToX) { dToX(0); dToY(0); }
        if (aToX) { aToX(0); aToY(0); }
      }
      hero.addEventListener('pointermove', onMove);
      hero.addEventListener('pointerleave', onLeave);
      cleanups.push(function () {
        hero.removeEventListener('pointermove', onMove);
        hero.removeEventListener('pointerleave', onLeave);
      });
    }

    return function () {
      tl.kill();
      if (orbitTween) orbitTween.kill();
      if (marqueeTween) marqueeTween.kill();
      cleanups.forEach(function (fn) { fn(); });
    };
  }

  /* ------------------------------------------------------------------------
     HERO 3 — Funding Selector (S3 Automara)
     ------------------------------------------------------------------------ */
  function initHero3(hero, gsap, ScrollTrigger, c, lowEnd) {
    var cleanups = [];
    var tabs = Array.prototype.slice.call(hero.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(hero.querySelectorAll('[role="tabpanel"]'));
    var tiles = Array.prototype.slice.call(hero.querySelectorAll('.hx-3__tile'));
    var live = hero.querySelector('[data-hx3-live]');
    var pauseBtn = hero.querySelector('.hx-pause');
    var active = 0;
    var paused = false;
    var floatTweens = [];

    function selectTab(idx, announce, focusTab) {
      if (idx < 0 || idx >= tabs.length) return;
      var changed = idx !== active;
      active = idx;

      tabs.forEach(function (tab, i) {
        var on = i === idx;
        tab.setAttribute('aria-selected', String(on));
        tab.setAttribute('tabindex', on ? '0' : '-1');
      });
      tiles.forEach(function (tile, i) {
        tile.classList.toggle('is-active', i === idx);
        tile.setAttribute('aria-pressed', String(i === idx));
      });
      panels.forEach(function (panel, i) {
        var on = i === idx;
        panel.hidden = !on;
        if (on && changed && !c.reduce && gsap) {
          var media = panel.querySelector('.hx-3__panel-media');
          var img = media ? media.querySelector('.hx-media__img') : null;
          var textEls = panel.querySelectorAll('.hx-3__panel-kicker, .hx-3__panel-title, .hx-3__panel-desc');
          if (media) {
            gsap.fromTo(media, { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', duration: 0.6, ease: 'power4.inOut' });
          }
          if (img) {
            gsap.fromTo(img, { scale: 1.12 }, { scale: 1, duration: 0.65, ease: 'power3.out' });
          }
          if (textEls.length) {
            gsap.fromTo(textEls, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4, stagger: 0.05, ease: 'power2.out' });
          }
        }
      });

      if (focusTab && tabs[idx]) tabs[idx].focus();
      if (announce && live && tabs[idx]) {
        var label = tabs[idx].getAttribute('data-hx3-label') || tabs[idx].textContent.trim();
        live.textContent = 'Showing ' + label;
      }
    }

    tabs.forEach(function (tab, idx) {
      var hoverTimer = null;
      function onClick() { selectTab(idx, true, false); }
      function onEnter() {
        if (!c.fine) return;
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(function () { selectTab(idx, false, false); }, 120);
      }
      function onLeave() { clearTimeout(hoverTimer); }
      function onKey(e) {
        var next = null;
        if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next !== null) {
          e.preventDefault();
          selectTab(next, true, true);
        }
      }
      tab.addEventListener('click', onClick);
      tab.addEventListener('pointerenter', onEnter);
      tab.addEventListener('pointerleave', onLeave);
      tab.addEventListener('keydown', onKey);
      cleanups.push(function () {
        clearTimeout(hoverTimer);
        tab.removeEventListener('click', onClick);
        tab.removeEventListener('pointerenter', onEnter);
        tab.removeEventListener('pointerleave', onLeave);
        tab.removeEventListener('keydown', onKey);
      });
    });

    tiles.forEach(function (tile, idx) {
      function onClick() { selectTab(idx, true, false); }
      tile.addEventListener('click', onClick);
      cleanups.push(function () { tile.removeEventListener('click', onClick); });
    });

    selectTab(0, false, false);

    if (c.reduce || !gsap) {
      if (pauseBtn) pauseBtn.hidden = true;
      return function () { cleanups.forEach(function (fn) { fn(); }); };
    }

    var eyebrowLine = hero.querySelector('.hx-3__eyebrow-line');
    var lines = hero.querySelectorAll('.hx-line__in');
    var note = hero.querySelector('.hx-3__note');
    var noteArrow = hero.querySelector('.hx-3__note-arrow path');
    var arrowLen = setPathLengthDash(noteArrow);
    var dottedPaths = hero.querySelectorAll('.hx-3__tile-paths path');
    dottedPaths.forEach(setPathLengthDash);
    var selectorShell = hero.querySelector('.hx-3__panel-shell');

    var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    if (eyebrowLine) tl.fromTo(eyebrowLine, { scaleX: 0 }, { scaleX: 1, duration: 0.55 }, 0.1);
    if (lines.length) tl.fromTo(lines, { yPercent: 110 }, { yPercent: 0, duration: 0.85, stagger: 0.1 }, 0.15);
    if (note) tl.fromTo(note, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.55 }, 0.45);
    if (noteArrow && arrowLen) tl.to(noteArrow, { strokeDashoffset: 0, duration: 0.9 }, 0.5);
    if (tiles.length) tl.fromTo(tiles, { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.65, stagger: 0.08, ease: 'back.out(1.8)' }, 0.4);
    if (dottedPaths.length) tl.to(dottedPaths, { strokeDashoffset: 0, duration: 1.1 }, 0.55);
    if (tabs.length) tl.fromTo(tabs, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55, stagger: 0.06 }, 0.5);
    if (selectorShell) tl.fromTo(selectorShell, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.75 }, 0.62);

    if (!lowEnd && tiles.length) {
      tiles.forEach(function (tile, i) {
        var tw = gsap.to(tile, {
          y: i % 2 === 0 ? -8 : 8,
          rotation: i % 2 === 0 ? -2 : 2,
          duration: 4 + (i % 3) * 0.8,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          delay: 0.9 + i * 0.2
        });
        floatTweens.push(tw);
      });

      if (c.fine) {
        var repels = tiles.map(function (tile) {
          return {
            el: tile,
            xTo: gsap.quickTo(tile, 'x', { duration: 0.5, ease: 'power3.out' }),
            yTo: gsap.quickTo(tile, 'y', { duration: 0.5, ease: 'power3.out' })
          };
        });
        function onMove(e) {
          if (paused) return;
          repels.forEach(function (r) {
            var rect = r.el.getBoundingClientRect();
            var dx = e.clientX - (rect.left + rect.width / 2);
            var dy = e.clientY - (rect.top + rect.height / 2);
            var dist = Math.hypot(dx, dy);
            if (dist < 180 && dist > 1) {
              var force = (1 - dist / 180) * 14;
              r.xTo(-(dx / dist) * force);
              r.yTo(-(dy / dist) * force);
            } else {
              r.xTo(0);
              r.yTo(0);
            }
          });
        }
        function onLeave() {
          repels.forEach(function (r) { r.xTo(0); r.yTo(0); });
        }
        hero.addEventListener('pointermove', onMove);
        hero.addEventListener('pointerleave', onLeave);
        cleanups.push(function () {
          hero.removeEventListener('pointermove', onMove);
          hero.removeEventListener('pointerleave', onLeave);
        });
      }
    }

    if (pauseBtn) {
      function onPause() {
        paused = !paused;
        updatePauseBtn(pauseBtn, paused, 'Resume floating tiles', 'Pause floating tiles');
        floatTweens.forEach(function (tw) { if (paused) tw.pause(); else tw.play(); });
      }
      pauseBtn.addEventListener('click', onPause);
      cleanups.push(function () { pauseBtn.removeEventListener('click', onPause); });
    }

    if (ScrollTrigger) {
      var gridPat = hero.querySelector('.hx-3__grid-pattern');
      var scrollTl = gsap.timeline({
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.5 }
      });
      if (gridPat) scrollTl.to(gridPat, { yPercent: 8, ease: 'none' }, 0);
      cleanups.push(function () {
        if (scrollTl.scrollTrigger) scrollTl.scrollTrigger.kill();
        scrollTl.kill();
      });
    }

    return function () {
      tl.kill();
      floatTweens.forEach(function (tw) { tw.kill(); });
      cleanups.forEach(function (fn) { fn(); });
    };
  }

  /* ------------------------------------------------------------------------
     HERO 4 — Enquiry Mosaic + Working Form (S4 NexVera)
     ------------------------------------------------------------------------ */
  function initHero4Form(hero) {
    var form = hero.querySelector('#hx-enquiry-form');
    if (!form) return function () {};
    var bodyWrap = form.querySelector('[data-hx4-form-body]');
    var successBox = form.querySelector('[data-hx4-success]');
    var alertBox = form.querySelector('[data-hx4-alert]');
    var retryBtn = form.querySelector('[data-hx4-retry]');
    var live = form.querySelector('[data-hx4-live]');
    var submitBtn = form.querySelector('[data-hx4-submit]');
    var phoneRegex = /^(\+91[\s-]?)?[6-9]\d{9}$/;

    function setFieldError(id, msg) {
      var input = form.querySelector('#' + id);
      var err = form.querySelector('#err-' + id);
      if (!input || !err) return;
      if (msg) {
        input.setAttribute('aria-invalid', 'true');
        err.hidden = false;
        err.querySelector('span').textContent = msg;
      } else {
        input.removeAttribute('aria-invalid');
        err.hidden = true;
      }
    }

    function validateField(id) {
      var input = form.querySelector('#' + id);
      if (!input) return true;
      var val = (input.value || '').trim();
      if (id === 'hx4-req') {
        if (!val) { setFieldError(id, 'Enter your funding requirement.'); return false; }
      } else if (id === 'hx4-phone') {
        var cleaned = val.replace(/[\s-]/g, '');
        if (!cleaned || !phoneRegex.test(cleaned)) {
          setFieldError(id, 'Enter a valid 10-digit Indian mobile number.');
          return false;
        }
      } else if (id === 'hx4-solution') {
        if (!val) { setFieldError(id, 'Select a preferred funding solution.'); return false; }
      } else if (id === 'hx4-consent') {
        if (!input.checked) { setFieldError(id, 'Please accept consent so we may call you.'); return false; }
      }
      setFieldError(id, '');
      return true;
    }

    var requiredIds = ['hx4-req', 'hx4-phone', 'hx4-solution', 'hx4-consent'];
    var cleanups = [];

    requiredIds.forEach(function (id) {
      var input = form.querySelector('#' + id);
      if (!input) return;
      var ev = input.type === 'checkbox' || input.tagName === 'SELECT' ? 'change' : 'blur';
      function onBlur() { validateField(id); }
      input.addEventListener(ev, onBlur);
      cleanups.push(function () { input.removeEventListener(ev, onBlur); });
    });

    function setLoading(loading) {
      if (!submitBtn) return;
      submitBtn.setAttribute('aria-busy', String(loading));
      submitBtn.disabled = loading;
      var label = submitBtn.querySelector('[data-hx4-submit-text]');
      var spinner = submitBtn.querySelector('.hx-btn__spinner');
      var circle = submitBtn.querySelector('.hx-btn__circle');
      if (label) label.textContent = loading ? 'Sending...' : 'Get Started';
      if (spinner) spinner.hidden = !loading;
      if (circle) circle.hidden = loading;
    }

    function showSuccess() {
      if (alertBox) alertBox.hidden = true;
      if (bodyWrap) bodyWrap.hidden = true;
      if (successBox) {
        successBox.hidden = false;
        var h = successBox.querySelector('h3');
        if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
      }
      if (live) live.textContent = 'Thank you. We will call you back.';
    }

    function submitData() {
      var endpoint = form.getAttribute('data-endpoint') || '';
      setLoading(true);
      if (alertBox) alertBox.hidden = true;

      if (!endpoint) {
        setTimeout(function () {
          setLoading(false);
          showSuccess();
        }, 600);
        return;
      }

      var fd = new FormData(form);
      fetch(endpoint, { method: 'POST', body: fd })
        .then(function (res) {
          setLoading(false);
          if (res.ok) showSuccess();
          else if (alertBox) alertBox.hidden = false;
        })
        .catch(function () {
          setLoading(false);
          if (alertBox) alertBox.hidden = false;
        });
    }

    function onSubmit(e) {
      e.preventDefault();
      var hp = form.querySelector('#hx4-website');
      if (hp && hp.value) return;

      var invalid = [];
      requiredIds.forEach(function (id) {
        if (!validateField(id)) invalid.push(id);
      });

      if (invalid.length) {
        var first = form.querySelector('#' + invalid[0]);
        if (first) first.focus();
        if (live) live.textContent = 'Please fix ' + invalid.length + (invalid.length === 1 ? ' field.' : ' fields.');
        return;
      }
      submitData();
    }

    function onRetry() { submitData(); }

    form.addEventListener('submit', onSubmit);
    if (retryBtn) retryBtn.addEventListener('click', onRetry);
    cleanups.push(function () {
      form.removeEventListener('submit', onSubmit);
      if (retryBtn) retryBtn.removeEventListener('click', onRetry);
    });

    return function () { cleanups.forEach(function (fn) { fn(); }); };
  }

  function initHero4(hero, gsap, ScrollTrigger, c, lowEnd) {
    var formCleanup = initHero4Form(hero);
    var cleanups = [formCleanup];
    if (c.reduce || !gsap) return function () { cleanups.forEach(function (fn) { fn(); }); };

    var tag = hero.querySelector('.hx-tag');
    var lines = hero.querySelectorAll('.hx-line__in');
    var bar = hero.querySelector('.hx-4__bar');
    var highlight = hero.querySelector('.hx-4__highlight');
    var desc = hero.querySelector('.hx-4__desc');
    var ctas = hero.querySelector('.hx-4__ctas');
    var chips = hero.querySelectorAll('.hx-4__chip');
    var tiles = hero.querySelectorAll('.hx-4__tile, .hx-4__card');

    var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    if (tag) tl.fromTo(tag, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5 }, 0.08);
    if (lines[0]) tl.fromTo(lines[0], { yPercent: 110 }, { yPercent: 0, duration: 0.7 }, 0.16);
    if (bar) tl.fromTo(bar, { scaleY: 0 }, { scaleY: 1, duration: 0.5 }, 0.35);
    if (lines[1]) tl.fromTo(lines[1], { yPercent: 110 }, { yPercent: 0, duration: 0.7 }, 0.45);
    if (highlight) tl.fromTo(highlight, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55 }, 0.55);
    if (desc) tl.fromTo(desc, { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55 }, 0.62);
    if (ctas) tl.fromTo(ctas, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55 }, 0.72);
    if (chips.length) tl.fromTo(chips, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45, stagger: 0.05 }, 0.8);
    if (tiles.length) tl.fromTo(tiles, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.12 }, 0.3);

    animateCounters(hero, gsap, 1.4);

    if (c.fine && !lowEnd) {
      var tiltTiles = Array.prototype.slice.call(hero.querySelectorAll('.hx-4__tile'));
      tiltTiles.forEach(function (tile) {
        var rX = gsap.quickTo(tile, 'rotationX', { duration: 0.5, ease: 'power3.out' });
        var rY = gsap.quickTo(tile, 'rotationY', { duration: 0.5, ease: 'power3.out' });
        function onMove(e) {
          var rect = tile.getBoundingClientRect();
          var px = (e.clientX - rect.left) / rect.width - 0.5;
          var py = (e.clientY - rect.top) / rect.height - 0.5;
          rY(px * 8);
          rX(-py * 8);
        }
        function onLeave() { rX(0); rY(0); }
        tile.addEventListener('pointermove', onMove);
        tile.addEventListener('pointerleave', onLeave);
        cleanups.push(function () {
          tile.removeEventListener('pointermove', onMove);
          tile.removeEventListener('pointerleave', onLeave);
        });
      });
    }

    if (ScrollTrigger && c.desktop) {
      var tileA = hero.querySelector('.hx-4__tile--a');
      var tileB = hero.querySelector('.hx-4__tile--b');
      var tileC = hero.querySelector('.hx-4__tile--c');
      var leftCol = hero.querySelector('.hx-4__left');
      var scrollTl = gsap.timeline({
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.5 }
      });
      if (tileA) scrollTl.to(tileA, { yPercent: -4, ease: 'none' }, 0);
      if (tileB) scrollTl.to(tileB, { yPercent: 6, ease: 'none' }, 0);
      if (tileC) scrollTl.to(tileC, { yPercent: -8, ease: 'none' }, 0);
      if (leftCol) scrollTl.to(leftCol, { y: -24, ease: 'none' }, 0);
      cleanups.push(function () {
        if (scrollTl.scrollTrigger) scrollTl.scrollTrigger.kill();
        scrollTl.kill();
      });
    }

    return function () {
      tl.kill();
      cleanups.forEach(function (fn) { fn(); });
    };
  }

  /* ------------------------------------------------------------------------
     HERO 5 — Luxury Architectural (S5 Opzio)
     ------------------------------------------------------------------------ */
  function initHero5(hero, gsap, ScrollTrigger, c, lowEnd) {
    var cleanups = [];
    var phraseWrap = hero.querySelector('.hx-5__phrase');
    var stack = hero.querySelector('.hx-5__phrase-stack');
    var pauseBtn = hero.querySelector('.hx-pause');
    var cardsRow = hero.querySelector('.hx-5__cards');
    var dots = Array.prototype.slice.call(hero.querySelectorAll('.hx-5__card-dots span'));
    var paused = false;
    var inView = true;
    var focusedIn = false;
    var hovered = false;
    var rotTimer = null;
    var rotIdx = 0;

    // Mobile card scroll-snap dots sync
    if (cardsRow && dots.length) {
      function onCardsScroll() {
        if (window.innerWidth >= 768) return;
        var card = cardsRow.querySelector('.hx-5__card');
        if (!card) return;
        var step = card.offsetWidth + 16;
        var idx = Math.max(0, Math.min(dots.length - 1, Math.round(cardsRow.scrollLeft / step)));
        dots.forEach(function (d, i) { d.classList.toggle('is-active', i === idx); });
      }
      cardsRow.addEventListener('scroll', onCardsScroll, { passive: true });
      cleanups.push(function () { cardsRow.removeEventListener('scroll', onCardsScroll); });
    }

    if (c.reduce || !gsap) {
      if (pauseBtn) pauseBtn.hidden = true;
      return function () { cleanups.forEach(function (fn) { fn(); }); };
    }

    var beams = hero.querySelectorAll('.hx-5__beam');
    var eyebrow = hero.querySelector('.hx-5__eyebrow');
    var lines = hero.querySelectorAll('.hx-line__in');
    var desc = hero.querySelector('.hx-5__desc');
    var ctas = hero.querySelector('.hx-5__ctas');
    var statement = hero.querySelector('.hx-5__statement');
    var cards = hero.querySelectorAll('.hx-5__card');

    var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    if (beams.length) tl.fromTo(beams, { x: 60, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 1.6, ease: 'power2.out', stagger: 0.12 }, 0);
    if (eyebrow) tl.fromTo(eyebrow, { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55 }, 0.1);
    if (lines.length) tl.fromTo(lines, { yPercent: 110 }, { yPercent: 0, duration: 1.0, stagger: 0.14 }, 0.18);
    if (phraseWrap) tl.fromTo(phraseWrap, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 0.52);
    if (desc) tl.fromTo(desc, { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6 }, 0.62);
    if (ctas) tl.fromTo(ctas, { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6 }, 0.72);
    if (statement) tl.fromTo(statement, { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5 }, 0.82);
    if (cards.length) tl.fromTo(cards, { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.95, stagger: 0.1 }, 0.65);

    // Slot-machine phrase rotator
    if (phraseWrap && stack) {
      phraseWrap.classList.add('is-rotator-ready');
      var totalLines = 4; // 3 phrases + duplicate first
      function tickPhrase() {
        if (paused || !inView || hovered || focusedIn || document.hidden) return;
        rotIdx += 1;
        gsap.to(stack, {
          yPercent: -(rotIdx * (100 / totalLines)),
          duration: 0.7,
          ease: 'power3.inOut',
          onComplete: function () {
            if (rotIdx >= totalLines - 1) {
              rotIdx = 0;
              gsap.set(stack, { yPercent: 0 });
            }
          }
        });
      }
      rotTimer = setInterval(tickPhrase, 3200);
      cleanups.push(function () { clearInterval(rotTimer); });

      function onEnter() { hovered = true; }
      function onLeave() { hovered = false; }
      function onFocusIn() { focusedIn = true; }
      function onFocusOut(e) { if (!phraseWrap.contains(e.relatedTarget)) focusedIn = false; }
      phraseWrap.addEventListener('pointerenter', onEnter);
      phraseWrap.addEventListener('pointerleave', onLeave);
      phraseWrap.addEventListener('focusin', onFocusIn);
      phraseWrap.addEventListener('focusout', onFocusOut);
      cleanups.push(function () {
        phraseWrap.removeEventListener('pointerenter', onEnter);
        phraseWrap.removeEventListener('pointerleave', onLeave);
        phraseWrap.removeEventListener('focusin', onFocusIn);
        phraseWrap.removeEventListener('focusout', onFocusOut);
      });
    }

    if (pauseBtn) {
      function onPause() {
        paused = !paused;
        updatePauseBtn(pauseBtn, paused, 'Resume rotating phrase', 'Pause rotating phrase');
      }
      pauseBtn.addEventListener('click', onPause);
      cleanups.push(function () { pauseBtn.removeEventListener('click', onPause); });
    }

    if (c.fine && !lowEnd && beams.length) {
      var bTo = Array.prototype.slice.call(beams).map(function (b, i) {
        return { to: gsap.quickTo(b, 'x', { duration: 0.9, ease: 'power3.out' }), depth: (i + 1) * 14 };
      });
      function onMove(e) {
        var nx = e.clientX / window.innerWidth - 0.5;
        bTo.forEach(function (item) { item.to(nx * item.depth); });
      }
      hero.addEventListener('pointermove', onMove);
      cleanups.push(function () { hero.removeEventListener('pointermove', onMove); });
    }

    if (ScrollTrigger) {
      var visSt = ScrollTrigger.create({
        trigger: hero,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: function (self) { inView = self.isActive; }
      });
      cleanups.push(function () { visSt.kill(); });

      if (c.desktop) {
        var topBlock = hero.querySelector('.hx-5__top');
        var scrollTl = gsap.timeline({
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 }
        });
        if (topBlock) scrollTl.to(topBlock, { y: -30, ease: 'none' }, 0);
        if (beams.length) scrollTl.to(beams, { xPercent: 8, ease: 'none' }, 0);
        cleanups.push(function () {
          if (scrollTl.scrollTrigger) scrollTl.scrollTrigger.kill();
          scrollTl.kill();
        });
      }
    }

    return function () {
      tl.kill();
      cleanups.forEach(function (fn) { fn(); });
    };
  }

  /* ------------------------------------------------------------------------
     HERO 6 — Funding Network (Improved Original)
     ------------------------------------------------------------------------ */
  function initHero6(hero, gsap, ScrollTrigger, c, lowEnd) {
    var cleanups = [];
    var net = hero.querySelector('.hx-6__network');
    var nodes = Array.prototype.slice.call(hero.querySelectorAll('.hx-6__node'));
    var detailTitle = hero.querySelector('[data-hx6-title]');
    var detailDesc = hero.querySelector('[data-hx6-desc]');
    var detailLink = hero.querySelector('[data-hx6-link]');
    var detailLive = hero.querySelector('.hx-6__detail');
    var pauseBtn = hero.querySelector('.hx-pause');
    var lines = Array.prototype.slice.call(hero.querySelectorAll('.hx-6__spoke'));
    var paused = false;
    var inView = true;

    var categories = [
      { title: 'Business Loan', desc: 'For Business Development', loan: 'Business Loan' },
      { title: 'Collateral-Free Loan', desc: 'For Eligible Unsecured Funding', loan: 'Collateral-Free Loan' },
      { title: 'Working Capital Loan', desc: 'For Operational Cash Flow', loan: 'Working Capital' },
      { title: 'Project Loan', desc: 'For Project Development', loan: 'Project Loan' },
      { title: 'Equity Funding', desc: 'For Business Growth Capital', loan: 'Equity Funding' }
    ];

    function selectNode(idx) {
      var cat = categories[idx];
      if (!cat) return;
      nodes.forEach(function (n, i) {
        n.classList.toggle('is-active', i === idx);
        var btn = n.querySelector('.hx-6__node-btn');
        if (btn) btn.setAttribute('aria-pressed', String(i === idx));
      });
      lines.forEach(function (l, i) {
        l.setAttribute('stroke-opacity', i === idx ? '1' : '0.45');
        l.setAttribute('stroke-width', i === idx ? '2.5' : '1.5');
      });
      if (detailTitle && detailDesc && detailLink) {
        detailTitle.textContent = cat.title;
        detailDesc.textContent = cat.desc;
        detailLink.setAttribute('data-loan', cat.loan);
        if (!c.reduce && gsap && detailLive) {
          gsap.fromTo([detailTitle, detailDesc], { y: 8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.35, stagger: 0.04 });
        }
      }
    }

    nodes.forEach(function (node, idx) {
      var btn = node.querySelector('.hx-6__node-btn');
      if (!btn) return;
      var hoverTimer = null;
      function onClick() { selectNode(idx); }
      function onEnter() {
        if (!c.fine) return;
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(function () { selectNode(idx); }, 120);
      }
      function onLeave() { clearTimeout(hoverTimer); }
      function onFocus() { selectNode(idx); }
      btn.addEventListener('click', onClick);
      btn.addEventListener('pointerenter', onEnter);
      btn.addEventListener('pointerleave', onLeave);
      btn.addEventListener('focus', onFocus);
      cleanups.push(function () {
        clearTimeout(hoverTimer);
        btn.removeEventListener('click', onClick);
        btn.removeEventListener('pointerenter', onEnter);
        btn.removeEventListener('pointerleave', onLeave);
        btn.removeEventListener('focus', onFocus);
      });
    });

    selectNode(0);

    if (c.reduce || !gsap) {
      if (pauseBtn) pauseBtn.hidden = true;
      return function () { cleanups.forEach(function (fn) { fn(); }); };
    }

    var tag = hero.querySelector('.hx-tag');
    var hLines = hero.querySelectorAll('.hx-line__in');
    var leftItems = hero.querySelectorAll('.hx-6__left > *:not(.hx-tag):not(h1)');
    var hub = hero.querySelector('.hx-6__hub');
    var outerRing = hero.querySelector('.hx-6__outer-ring');
    var pulses = Array.prototype.slice.call(hero.querySelectorAll('.hx-6__pulse'));

    var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    if (tag) tl.fromTo(tag, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5 }, 0.08);
    if (hLines.length) tl.fromTo(hLines, { yPercent: 110 }, { yPercent: 0, duration: 0.85, stagger: 0.1 }, 0.16);
    if (leftItems.length) tl.fromTo(leftItems, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55, stagger: 0.08 }, 0.42);
    if (hub) tl.fromTo(hub, { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.8, ease: 'back.out(1.6)' }, 0.25);
    if (lines.length) tl.fromTo(lines, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.0, stagger: 0.12 }, 0.45);
    if (nodes.length) tl.fromTo(nodes, { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.65, stagger: 0.1, ease: 'back.out(1.8)' }, 0.65);
    if (outerRing) tl.fromTo(outerRing, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, 0.8);
    if (detailLive) tl.fromTo(detailLive, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6 }, 0.95);

    var pulseTweens = [];
    if (!lowEnd && pulses.length && lines.length) {
      pulses.forEach(function (dot, i) {
        var spoke = lines[(i * 2) % lines.length];
        if (!spoke || typeof spoke.getTotalLength !== 'function') return;
        var len = spoke.getTotalLength();
        var prog = { t: 0 };
        function place() {
          var pt = spoke.getPointAtLength((prog.t % 1) * len);
          dot.setAttribute('cx', pt.x.toFixed(1));
          dot.setAttribute('cy', pt.y.toFixed(1));
        }
        var tw = gsap.to(prog, {
          t: 1,
          duration: 2.6,
          delay: 1.6 + i * 0.85,
          ease: 'none',
          repeat: -1,
          onUpdate: place
        });
        pulseTweens.push(tw);
      });
    }

    function syncLoops() {
      var run = !paused && inView && !document.hidden;
      pulseTweens.forEach(function (tw) { if (run) tw.play(); else tw.pause(); });
    }

    if (pauseBtn) {
      function onPause() {
        paused = !paused;
        updatePauseBtn(pauseBtn, paused, 'Resume network light pulses', 'Pause network light pulses');
        syncLoops();
      }
      pauseBtn.addEventListener('click', onPause);
      cleanups.push(function () { pauseBtn.removeEventListener('click', onPause); });
    }

    if (net && c.fine && !lowEnd) {
      var raf = 0;
      function onNetMove(e) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          var r = net.getBoundingClientRect();
          net.style.setProperty('--hx-net-x', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
          net.style.setProperty('--hx-net-y', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
        });
      }
      net.addEventListener('pointermove', onNetMove);
      cleanups.push(function () { net.removeEventListener('pointermove', onNetMove); });
    }

    if (ScrollTrigger) {
      var visSt = ScrollTrigger.create({
        trigger: hero,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: function (self) { inView = self.isActive; syncLoops(); }
      });
      cleanups.push(function () { visSt.kill(); });

      if (c.desktop) {
        var ringGroup = hero.querySelector('.hx-6__ring-group');
        var leftBlock = hero.querySelector('.hx-6__left');
        var scrollTl = gsap.timeline({
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 }
        });
        if (ringGroup) scrollTl.to(ringGroup, { rotate: 40, ease: 'none' }, 0);
        if (nodes.length) scrollTl.to(nodes, { rotate: -40, ease: 'none' }, 0);
        if (leftBlock) scrollTl.to(leftBlock, { y: -30, ease: 'none' }, 0);
        cleanups.push(function () {
          if (scrollTl.scrollTrigger) scrollTl.scrollTrigger.kill();
          scrollTl.kill();
        });
      }
    }

    function onVis() { syncLoops(); }
    document.addEventListener('visibilitychange', onVis);
    cleanups.push(function () { document.removeEventListener('visibilitychange', onVis); });

    return function () {
      tl.kill();
      pulseTweens.forEach(function (tw) { tw.kill(); });
      cleanups.forEach(function (fn) { fn(); });
    };
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  var handlers = {
    '1': initHero1,
    '2': initHero2,
    '3': initHero3,
    '4': initHero4,
    '5': initHero5,
    '6': initHero6
  };

  function boot() {
    var heroId = document.body ? document.body.getAttribute('data-hero') : '';
    var hero = document.getElementById('hero');
    if (!heroId || !hero || !handlers[heroId]) return;

    applyAttachedBoldLogo();
    bindHxMedia(hero);

    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    var lowEnd = isLowEndDevice();

    if (!gsap) {
      handlers[heroId](hero, null, null, { reduce: true, fine: false, desktop: window.innerWidth >= 992 }, lowEnd);
      return;
    }

    if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    var mm = gsap.matchMedia();
    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        reduce: '(prefers-reduced-motion: reduce)',
        fine: '(hover: hover) and (pointer: fine)',
        desktop: '(min-width: 992px)'
      },
      function (ctx) {
        return handlers[heroId](hero, gsap, ScrollTrigger, ctx.conditions, lowEnd);
      }
    );

    if (ScrollTrigger) {
      window.addEventListener('load', function () { ScrollTrigger.refresh(); }, { once: true });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
      }
    }

    window.addEventListener('pagehide', function () { mm.revert(); }, { once: true });
  }

  document.addEventListener('DOMContentLoaded', boot);
})();
