/* ==========================================================================
   Venture Studio Capital Partners — Ticker & Photo-Card Marquee Engine (§4.5)
   Supports seamless looping, scroll-velocity coupling, hover pause, focus
   pause, visibility/offscreen auto-pause, and accessible manual scroll mode.
   ========================================================================== */
(function () {
  'use strict';

  function createMarqueeRow(rowEl, groupState, reducedMotion, lowEnd) {
    var track = rowEl.querySelector('[data-marquee-track]');
    if (!track) return null;

    var originalList = track.firstElementChild;
    if (!originalList) return null;

    // Duplicate once with aria-hidden and tabindex="-1" on focusable descendants
    var clone = originalList.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.setAttribute('data-marquee-clone', 'true');
    var cloneFocusables = clone.querySelectorAll('a, button, input, [tabindex]');
    for (var i = 0; i < cloneFocusables.length; i++) {
      cloneFocusables[i].setAttribute('tabindex', '-1');
    }
    track.appendChild(clone);

    var directionAttr = rowEl.getAttribute('data-marquee-direction') || 'left';
    var baseDir = directionAttr === 'right' ? -1 : 1;
    var baseDuration = parseFloat(rowEl.getAttribute('data-marquee-duration') || '40');
    if (window.innerWidth < 768) {
      baseDuration = Math.max(24, baseDuration * 0.72);
    }
    var followScroll = rowEl.getAttribute('data-marquee-follow') === 'true';

    var tween = null;
    var hoverPaused = false;
    var inViewport = true;

    if (!reducedMotion && typeof window.gsap !== 'undefined') {
      if (directionAttr === 'right') {
        tween = window.gsap.fromTo(
          track,
          { xPercent: -50 },
          {
            xPercent: 0,
            duration: baseDuration,
            ease: 'none',
            repeat: -1
          }
        );
      } else {
        tween = window.gsap.to(track, {
          xPercent: -50,
          duration: baseDuration,
          ease: 'none',
          repeat: -1
        });
      }
    }

    function applyRunningState() {
      if (!tween) return;
      var shouldRun = !groupState.userPaused && !groupState.focusPaused && !document.hidden && inViewport && !hoverPaused;
      if (shouldRun) {
        tween.play();
      } else {
        tween.pause();
      }
    }

    // Hover pause (pointer devices only)
    if (window.matchMedia && window.matchMedia('(hover: hover)').matches) {
      rowEl.addEventListener('mouseenter', function () {
        if (!tween || groupState.userPaused) return;
        hoverPaused = true;
        window.gsap.to(tween, { timeScale: 0, duration: 0.4, overwrite: true });
      });
      rowEl.addEventListener('mouseleave', function () {
        if (!tween || groupState.userPaused) return;
        hoverPaused = false;
        window.gsap.to(tween, { timeScale: 1, duration: 0.4, overwrite: true });
      });
    }

    // Focus entering a link inside the moving track pauses it (§4.5)
    rowEl.addEventListener('focusin', function (e) {
      if (e.target.closest('button[data-marquee-pause]')) return;
      groupState.focusPaused = true;
      groupState.syncAll();
    });

    rowEl.addEventListener('focusout', function (e) {
      if (!rowEl.contains(e.relatedTarget)) {
        groupState.focusPaused = false;
        groupState.syncAll();
      }
    });

    // Pause offscreen
    if (typeof window.ScrollTrigger !== 'undefined' && tween) {
      window.ScrollTrigger.create({
        trigger: rowEl,
        start: 'top bottom+=100',
        end: 'bottom top-=100',
        onToggle: function (self) {
          inViewport = self.isActive;
          applyRunningState();
        }
      });

      // Scroll-velocity coupling (disabled on low-end devices)
      if (!lowEnd) {
        var resetTimer = null;
        window.ScrollTrigger.create({
          trigger: rowEl,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: function (self) {
            if (groupState.userPaused || groupState.focusPaused || hoverPaused || !inViewport) return;
            var velocity = self.getVelocity();
            var scale = window.VscLogic
              ? window.VscLogic.computeVelocityTimeScale(velocity, 1, followScroll)
              : 1;
            tween.timeScale(scale);
            clearTimeout(resetTimer);
            resetTimer = setTimeout(function () {
              if (!groupState.userPaused && !hoverPaused) {
                window.gsap.to(tween, { timeScale: 1, duration: 0.8, overwrite: 'auto' });
              }
            }, 120);
          }
        });
      }
    }

    return {
      el: rowEl,
      track: track,
      tween: tween,
      baseDir: baseDir,
      applyRunningState: applyRunningState
    };
  }

  function initMarquees() {
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var lowEnd = window.VscLogic ? window.VscLogic.isLowEndDevice(navigator) : false;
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
        userPaused: reducedMotion,
        focusPaused: false,
        rows: [],
        syncAll: function () {
          var manual = state.userPaused || state.focusPaused || reducedMotion;
          groupEl.classList.toggle('is-manual-scroll', manual);
          state.rows.forEach(function (r) {
            if (r) r.applyRunningState();
          });
        }
      };

      rowEls.forEach(function (rowEl) {
        var rowObj = createMarqueeRow(rowEl, state, reducedMotion, lowEnd);
        if (rowObj) state.rows.push(rowObj);
      });

      var pauseBtns = Array.prototype.slice.call(
        document.querySelectorAll('[data-marquee-pause="' + groupName + '"]')
      );

      function updateButtons() {
        pauseBtns.forEach(function (btn) {
          btn.setAttribute('aria-pressed', String(state.userPaused));
          var icon = btn.querySelector('[data-pause-icon]');
          var label = btn.querySelector('[data-pause-label]');
          if (icon) {
            icon.classList.toggle('fa-pause', !state.userPaused);
            icon.classList.toggle('fa-play', state.userPaused);
          }
          if (label) {
            label.textContent = state.userPaused ? 'Resume scrolling rows' : 'Pause scrolling rows';
          }
        });
      }

      pauseBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.userPaused = !state.userPaused;
          updateButtons();
          state.syncAll();
        });
      });

      updateButtons();
      state.syncAll();
      allGroups.push(state);
    });

    document.addEventListener('visibilitychange', function () {
      allGroups.forEach(function (g) {
        g.syncAll();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', initMarquees);
})();
