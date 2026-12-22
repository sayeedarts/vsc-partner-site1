/* ==========================================================================
   Venture Studio Capital Partners — Interactive UI Controllers
   Magnetic buttons, FAQ accordion, Wider Team drag/keyboard slider, and
   Enquiry prefill triggers.
   ========================================================================== */
(function () {
  'use strict';

  function initMagneticButtons() {
    var reduced = window.VscApp && window.VscApp.reducedMotion;
    var lowEnd = window.VscApp && window.VscApp.lowEnd;
    var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduced || lowEnd || !fine || typeof window.gsap === 'undefined') return;

    var btns = document.querySelectorAll('[data-magnetic]');
    btns.forEach(function (btn) {
      var xTo = window.gsap.quickTo(btn, 'x', { duration: 0.4, ease: 'power3.out' });
      var yTo = window.gsap.quickTo(btn, 'y', { duration: 0.4, ease: 'power3.out' });
      var focused = false;

      btn.addEventListener('focus', function () {
        focused = true;
        xTo(0);
        yTo(0);
      });
      btn.addEventListener('blur', function () {
        focused = false;
      });
      btn.addEventListener('pointermove', function (e) {
        if (focused) return;
        var rect = btn.getBoundingClientRect();
        var dx = (e.clientX - (rect.left + rect.width / 2)) * 0.25;
        var dy = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
        dx = window.VscLogic ? window.VscLogic.clampNumber(dx, -8, 8) : dx;
        dy = window.VscLogic ? window.VscLogic.clampNumber(dy, -8, 8) : dy;
        xTo(dx);
        yTo(dy);
      });
      btn.addEventListener('pointerleave', function () {
        xTo(0);
        yTo(0);
      });
    });
  }



  function initFaqAccordion() {
    var triggers = Array.prototype.slice.call(document.querySelectorAll('.faq-trigger'));
    if (!triggers.length) return;

    function toggleItem(btn) {
      var item = btn.closest('.faq-item');
      var panelId = btn.getAttribute('aria-controls');
      var panel = document.getElementById(panelId);
      if (!item || !panel) return;

      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      var nextOpen = !isOpen;
      btn.setAttribute('aria-expanded', String(nextOpen));
      item.classList.toggle('is-open', nextOpen);

      var reduced = window.VscApp && window.VscApp.reducedMotion;
      if (reduced || typeof window.gsap === 'undefined') {
        panel.hidden = !nextOpen;
        if (window.ScrollTrigger) {
          requestAnimationFrame(function () { window.ScrollTrigger.refresh(); });
        }
        return;
      }

      if (nextOpen) {
        panel.hidden = false;
        var targetH = panel.scrollHeight;
        window.gsap.fromTo(
          panel,
          { height: 0, autoAlpha: 0 },
          {
            height: targetH,
            autoAlpha: 1,
            duration: 0.4,
            ease: 'power2.inOut',
            onComplete: function () {
              panel.style.height = 'auto';
              if (window.ScrollTrigger) {
                requestAnimationFrame(function () { window.ScrollTrigger.refresh(); });
              }
            }
          }
        );
      } else {
        window.gsap.to(panel, {
          height: 0,
          autoAlpha: 0,
          duration: 0.35,
          ease: 'power2.inOut',
          onComplete: function () {
            panel.hidden = true;
            panel.style.height = '';
            if (window.ScrollTrigger) {
              requestAnimationFrame(function () { window.ScrollTrigger.refresh(); });
            }
          }
        });
      }
    }

    triggers.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        toggleItem(btn);
      });
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          triggers[(idx + 1) % triggers.length].focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          triggers[(idx - 1 + triggers.length) % triggers.length].focus();
        } else if (e.key === 'Home') {
          e.preventDefault();
          triggers[0].focus();
        } else if (e.key === 'End') {
          e.preventDefault();
          triggers[triggers.length - 1].focus();
        }
      });
    });
  }

  function initTeamSlider() {
    var viewport = document.getElementById('team-viewport');
    var track = document.getElementById('team-track');
    var prevBtn = document.getElementById('team-prev');
    var nextBtn = document.getElementById('team-next');
    var counter = document.getElementById('team-counter');
    var live = document.getElementById('team-live');
    var dotsWrap = document.getElementById('team-dots');
    if (!viewport || !track) return;

    var slides = Array.prototype.slice.call(track.querySelectorAll('[data-team-slide]'));
    var count = slides.length;
    if (!count) return;

    var active = 0;
    var reduced = window.VscApp && window.VscApp.reducedMotion;
    var teamSection = document.getElementById('wider-team');
    var controlsRow = document.querySelector('.team-controls-row');
    var autoplayTimer = null;
    var autoplayDelay = 4200;
    var isHovered = false;
    var isFocused = false;
    var isDragging = false;
    var inViewport = true;

    function stopAutoplay() {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    function canAutoplay() {
      return !reduced && count > 1 && !document.hidden && inViewport && !isHovered && !isFocused && !isDragging;
    }

    function startAutoplay() {
      stopAutoplay();
      if (!canAutoplay()) return;
      autoplayTimer = setInterval(function () {
        if (!canAutoplay()) return;
        var nextIdx = (active + 1) % count;
        goToSlide(nextIdx, true, { fromAutoplay: true });
      }, autoplayDelay);
    }

    function syncAutoplay() {
      if (canAutoplay()) {
        if (!autoplayTimer) startAutoplay();
      } else {
        stopAutoplay();
      }
    }

    if (dotsWrap) {
      slides.forEach(function (_, idx) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'slider-dot';
        dot.setAttribute('aria-label', 'Go to team member ' + (idx + 1));
        dot.setAttribute('aria-current', String(idx === 0));
        dot.addEventListener('click', function () {
          goToSlide(idx, true);
          startAutoplay();
        });
        dotsWrap.appendChild(dot);
      });
    }

    function getStepPx() {
      if (!slides[0]) return 500;
      var style = window.getComputedStyle(track);
      var gap = parseFloat(style.columnGap || style.gap || '24');
      return slides[0].getBoundingClientRect().width + gap;
    }

    function syncAriaAndUI(announce) {
      if (counter && window.VscLogic) {
        counter.textContent = window.VscLogic.formatCounter(active, count);
      }
      if (prevBtn) prevBtn.setAttribute('aria-disabled', String(active <= 0));
      if (nextBtn) nextBtn.setAttribute('aria-disabled', String(active >= count - 1));

      slides.forEach(function (slide, i) {
        var isVis = i === active;
        slide.setAttribute('aria-hidden', String(!isVis));
        var links = slide.querySelectorAll('a, button');
        links.forEach(function (el) {
          el.setAttribute('tabindex', isVis ? '0' : '-1');
        });
      });

      if (dotsWrap) {
        var dots = dotsWrap.querySelectorAll('.slider-dot');
        dots.forEach(function (d, i) {
          d.setAttribute('aria-current', String(i === active));
        });
      }

      if (announce && live && slides[active]) {
        var nameEl = slides[active].querySelector('.team-slide__name');
        var roleEl = slides[active].querySelector('.team-slide__role');
        if (nameEl) {
          live.textContent = 'Team member ' + (active + 1) + ' of ' + count + ': ' + nameEl.textContent + (roleEl ? ', ' + roleEl.textContent : '');
        }
      }
    }

    function goToSlide(idx, animate, opts) {
      var options = opts || {};
      var safeIdx = window.VscLogic ? window.VscLogic.clampIndex(idx, count) : idx;
      active = safeIdx;
      var isDesktop = window.innerWidth >= 992;

      if (isDesktop) {
        var xOffset = -safeIdx * getStepPx();
        if (animate && window.gsap && !reduced) {
          window.gsap.to(track, { x: xOffset, duration: 0.65, ease: 'power3.out', overwrite: 'auto' });
          var overlay = slides[safeIdx].querySelector('.team-slide__overlay');
          var media = slides[safeIdx].querySelector('.team-slide__media');
          if (overlay) {
            window.gsap.fromTo(overlay, { x: 28, autoAlpha: 0.72 }, { x: 0, autoAlpha: 1, duration: 0.45, ease: 'power3.out', overwrite: 'auto' });
          }
          if (media) {
            window.gsap.fromTo(media, { scale: 1.03 }, { scale: 1, duration: 0.55, ease: 'power3.out', overwrite: 'auto' });
          }
        } else if (window.gsap) {
          window.gsap.set(track, { x: xOffset });
        } else {
          track.style.transform = 'translateX(' + xOffset + 'px)';
        }
      } else {
        viewport.scrollTo({
          left: slides[safeIdx].offsetLeft,
          behavior: reduced ? 'auto' : 'smooth'
        });
      }

      syncAriaAndUI(!options.fromAutoplay);
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (prevBtn.getAttribute('aria-disabled') === 'true') return;
        goToSlide(active - 1, true);
        startAutoplay();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (nextBtn.getAttribute('aria-disabled') === 'true') return;
        goToSlide(active + 1, true);
        startAutoplay();
      });
    }

    viewport.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToSlide(active - 1, true);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToSlide(active + 1, true);
      }
    });

    // Pause autoplay on hover/focus across viewport, dots, and controls
    var hoverTargets = [viewport, controlsRow, dotsWrap];
    hoverTargets.forEach(function (el) {
      if (!el) return;
      el.addEventListener('mouseenter', function () {
        isHovered = true;
        syncAutoplay();
      });
      el.addEventListener('mouseleave', function () {
        isHovered = false;
        syncAutoplay();
      });
      el.addEventListener('focusin', function () {
        isFocused = true;
        syncAutoplay();
      });
      el.addEventListener('focusout', function (e) {
        var nextTarget = e.relatedTarget;
        var stillInside =
          (viewport && viewport.contains(nextTarget)) ||
          (controlsRow && controlsRow.contains(nextTarget)) ||
          (dotsWrap && dotsWrap.contains(nextTarget));
        if (!stillInside) {
          isFocused = false;
          syncAutoplay();
        }
      });
    });

    // Pause autoplay when section is offscreen or tab is hidden
    if (typeof IntersectionObserver !== 'undefined') {
      var viewObs = new IntersectionObserver(
        function (entries) {
          if (!entries.length) return;
          inViewport = entries[0].isIntersecting;
          syncAutoplay();
        },
        { rootMargin: '120px 0px', threshold: 0.05 }
      );
      viewObs.observe(teamSection || viewport);
    }

    document.addEventListener('visibilitychange', syncAutoplay);

    // Hand-written pointer drag (fine pointer only)
    var fine = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (fine) {
      var dragging = false;
      var moved = false;
      var startX = 0;
      var startTime = 0;
      var baseTranslate = 0;

      viewport.addEventListener('pointerdown', function (e) {
        if (window.innerWidth < 992 || e.button !== 0 || e.target.closest('a, button')) return;
        dragging = true;
        isDragging = true;
        syncAutoplay();
        moved = false;
        startX = e.clientX;
        startTime = Date.now();
        baseTranslate = -active * getStepPx();
        viewport.classList.add('is-dragging');
        viewport.setPointerCapture(e.pointerId);
      });

      viewport.addEventListener('pointermove', function (e) {
        if (!dragging) return;
        var dx = e.clientX - startX;
        if (Math.abs(dx) > 8) moved = true;
        if (!moved) return;
        if (window.gsap) {
          window.gsap.set(track, { x: baseTranslate + dx });
        } else {
          track.style.transform = 'translateX(' + (baseTranslate + dx) + 'px)';
        }
      });

      function finishDrag(e) {
        if (!dragging) return;
        dragging = false;
        isDragging = false;
        viewport.classList.remove('is-dragging');
        var dx = e.clientX - startX;
        var dt = Math.max(1, Date.now() - startTime);
        var velocity = dx / dt;
        var step = getStepPx();
        var next = active;
        if (Math.abs(dx) > step * 0.2 || Math.abs(velocity) > 0.35) {
          next = dx < 0 ? active + 1 : active - 1;
        }
        goToSlide(next, true);
        startAutoplay();
      }

      viewport.addEventListener('pointerup', finishDrag);
      viewport.addEventListener('pointercancel', finishDrag);
    }

    // Mobile scroll sync
    viewport.addEventListener('scroll', function () {
      if (window.innerWidth >= 992) return;
      var step = getStepPx();
      var idx = Math.round(viewport.scrollLeft / step);
      var safeIdx = window.VscLogic ? window.VscLogic.clampIndex(idx, count) : idx;
      if (safeIdx !== active) {
        active = safeIdx;
        syncAriaAndUI(false);
      }
    }, { passive: true });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 992) {
        goToSlide(active, false, { fromAutoplay: true });
      } else {
        track.style.transform = '';
      }
    });

    syncAriaAndUI(false);
    startAutoplay();
  }

  function initPrefillTriggers() {
    var loanSelect = document.getElementById('field-loan');
    var businessSelect = document.getElementById('field-business');
    var focusBtn = document.getElementById('cta-focus-form');
    var nameInput = document.getElementById('field-name');

    function pulseField(el) {
      if (!el) return;
      el.classList.remove('is-prefill-pulse');
      // Force reflow so animation restarts cleanly
      void el.offsetWidth;
      el.classList.add('is-prefill-pulse');
      setTimeout(function () {
        el.classList.remove('is-prefill-pulse');
      }, 650);
    }

    document.addEventListener('click', function (e) {
      var loanTrigger = e.target.closest('[data-loan]');
      if (loanTrigger && loanSelect) {
        var loanVal = loanTrigger.getAttribute('data-loan');
        if (loanVal) {
          loanSelect.value = loanVal;
          loanSelect.dispatchEvent(new Event('change', { bubbles: true }));
          pulseField(loanSelect);
        }
      }

      var bizTrigger = e.target.closest('[data-business]');
      if (bizTrigger && businessSelect) {
        var bizVal = bizTrigger.getAttribute('data-business');
        if (bizVal) {
          businessSelect.value = bizVal;
          businessSelect.dispatchEvent(new Event('change', { bubbles: true }));
          pulseField(businessSelect);
        }
      }
    });

    if (focusBtn && nameInput) {
      focusBtn.addEventListener('click', function () {
        nameInput.focus();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initMagneticButtons();
    initFaqAccordion();
    initTeamSlider();
    initPrefillTriggers();
  });
})();
