/* ==========================================================================
   Venture Studio Capital Partners — Ticker & Photo-Card Marquee Engine
   Continuous seamless looping in left/right directions, dynamic multi-copy
   viewport coverage, IntersectionObserver offscreen auto-pause, pointer-safe
   keyboard focus pause, and accessible reduced-motion fallback.
   ========================================================================== */
(function () {
  'use strict';

  function createMarqueeRow(rowEl, groupState, reducedMotion) {
    var track = rowEl.querySelector('[data-marquee-track]');
    if (!track) return null;

    var originalList = track.firstElementChild;
    if (!originalList) return null;

    var directionAttr = rowEl.getAttribute('data-marquee-direction') || 'left';
    var baseDuration = parseFloat(rowEl.getAttribute('data-marquee-duration') || '40');
    if (window.innerWidth < 768) {
      baseDuration = Math.max(24, baseDuration * 0.72);
    }

    var isInteractiveCardMarquee =
      rowEl.classList.contains('biz-marquee__viewport') ||
      rowEl.classList.contains('banks-marquee');

    var copies = 2;
    var tween = null;
    var inViewport = true;
    var hoverPaused = false;
    var pointerPressed = false;

    function clearClones() {
      var existing = track.querySelectorAll('[data-marquee-clone="true"]');
      for (var i = 0; i < existing.length; i++) {
        existing[i].remove();
      }
    }

    function computeCopies() {
      var viewportW = rowEl.clientWidth || window.innerWidth || 1280;
      var listW = originalList.getBoundingClientRect().width || viewportW;
      var needed = window.VscLogic
        ? window.VscLogic.computeMarqueeCloneCount(viewportW, listW)
        : Math.max(2, Math.ceil(viewportW / Math.max(1, listW)) + 1);

      if (needed === 2 && listW < viewportW * 1.35) {
        needed = 3;
      }
      return needed;
    }

    function ensureClones() {
      clearClones();
      copies = computeCopies();

      for (var c = 1; c < copies; c++) {
        var clone = originalList.cloneNode(true);
        clone.removeAttribute('id');
        clone.setAttribute('aria-hidden', 'true');
        clone.setAttribute('data-marquee-clone', 'true');

        var cloneIds = clone.querySelectorAll('[id]');
        for (var k = 0; k < cloneIds.length; k++) {
          cloneIds[k].removeAttribute('id');
        }

        var cloneFocusables = clone.querySelectorAll('a, button, input, [tabindex]');
        for (var i = 0; i < cloneFocusables.length; i++) {
          cloneFocusables[i].setAttribute('tabindex', '-1');
        }

        var cloneImgs = clone.querySelectorAll('img[data-fallback-bound]');
        for (var m = 0; m < cloneImgs.length; m++) {
          cloneImgs[m].removeAttribute('data-fallback-bound');
        }

        track.appendChild(clone);
      }

      if (window.VscApp && typeof window.VscApp.bindMediaFrames === 'function') {
        window.VscApp.bindMediaFrames(track);
      }
    }

    function buildTween(preserveProgress) {
      if (reducedMotion || typeof window.gsap === 'undefined') return;

      var prevProgress = 0;
      if (tween) {
        prevProgress = tween.progress();
        tween.kill();
        tween = null;
      }

      var shiftPercent = -(100 / copies);
      if (directionAttr === 'right') {
        tween = window.gsap.fromTo(
          track,
          { xPercent: shiftPercent },
          {
            xPercent: 0,
            duration: baseDuration,
            ease: 'none',
            repeat: -1,
            force3D: true
          }
        );
      } else {
        tween = window.gsap.fromTo(
          track,
          { xPercent: 0 },
          {
            xPercent: shiftPercent,
            duration: baseDuration,
            ease: 'none',
            repeat: -1,
            force3D: true
          }
        );
      }

      if (prevProgress > 0 && preserveProgress) {
        tween.progress(prevProgress);
      }
      applyRunningState();
    }

    function applyRunningState() {
      if (!tween) return;
      var manual = groupState.focusPaused || reducedMotion;
      var shouldRun = !manual && !document.hidden && inViewport;

      if (!shouldRun) {
        tween.pause();
        return;
      }

      tween.play();
      if (isInteractiveCardMarquee && typeof window.gsap !== 'undefined') {
        window.gsap.to(tween, {
          timeScale: hoverPaused ? 0 : 1,
          duration: 0.35,
          ease: 'power2.out',
          overwrite: true
        });
      } else {
        tween.timeScale(hoverPaused ? 0 : 1);
      }
    }

    ensureClones();
    buildTween(false);

    // Track pointer interaction so clicking a card doesn't lock keyboard manual-scroll mode
    rowEl.addEventListener('pointerdown', function () {
      pointerPressed = true;
      setTimeout(function () {
        pointerPressed = false;
      }, 250);
    }, { passive: true });

    // Gentle hover pause on interactive photo/bank cards without snapping transform
    if (isInteractiveCardMarquee) {
      rowEl.addEventListener('mouseenter', function () {
        hoverPaused = true;
        applyRunningState();
      });
      rowEl.addEventListener('mouseleave', function () {
        hoverPaused = false;
        applyRunningState();
      });
    }

    // Genuine keyboard focus entering an interactive descendant enables manual horizontal scroll
    rowEl.addEventListener('focusin', function (e) {
      if (pointerPressed) return;
      var isFocusVisible = false;
      try {
        isFocusVisible = e.target && e.target.matches(':focus-visible');
      } catch (err) {
        isFocusVisible = true;
      }
      if (!isFocusVisible) return;
      groupState.focusPaused = true;
      groupState.syncAll();
    });

    rowEl.addEventListener('focusout', function (e) {
      if (!rowEl.contains(e.relatedTarget) && groupState.focusPaused) {
        groupState.focusPaused = false;
        groupState.syncAll();
      }
    });

    // Pause offscreen cleanly using IntersectionObserver (independent of GSAP pin order)
    if (typeof IntersectionObserver !== 'undefined' && tween) {
      var observer = new IntersectionObserver(
        function (entries) {
          if (!entries.length) return;
          inViewport = entries[0].isIntersecting;
          applyRunningState();
        },
        { rootMargin: '160px 0px', threshold: 0 }
      );
      observer.observe(rowEl);
    }

    function refreshLayout() {
      var needed = computeCopies();
      if (needed !== copies || !tween) {
        ensureClones();
        buildTween(true);
      }
    }

    return {
      el: rowEl,
      track: track,
      tween: tween,
      refreshLayout: refreshLayout,
      applyRunningState: applyRunningState
    };
  }

  function initMarquees() {
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var groups = Array.prototype.slice.call(document.querySelectorAll('[data-marquee-group]'));
    var allGroups = [];

    groups.forEach(function (groupEl) {
      var groupName = groupEl.getAttribute('data-marquee-group');
      var rowEls = Array.prototype.slice.call(groupEl.querySelectorAll('[data-marquee-row]'));
      if (!rowEls.length) {
        rowEls = [groupEl];
      }

      var state = {
        name: groupName,
        el: groupEl,
        focusPaused: false,
        rows: [],
        syncAll: function () {
          var manual = state.focusPaused || reducedMotion;
          groupEl.classList.toggle('is-manual-scroll', manual);
          state.rows.forEach(function (r) {
            if (r) r.applyRunningState();
          });
        }
      };

      rowEls.forEach(function (rowEl) {
        var rowObj = createMarqueeRow(rowEl, state, reducedMotion);
        if (rowObj) state.rows.push(rowObj);
      });

      state.syncAll();
      allGroups.push(state);
    });

    function refreshAllMarquees() {
      allGroups.forEach(function (g) {
        g.rows.forEach(function (r) {
          if (r && typeof r.refreshLayout === 'function') {
            r.refreshLayout();
          }
        });
      });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refreshAllMarquees);
    }

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(refreshAllMarquees, 200);
    }, { passive: true });

    document.addEventListener('visibilitychange', function () {
      allGroups.forEach(function (g) {
        g.syncAll();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', initMarquees);
})();
