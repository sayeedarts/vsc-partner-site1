/* ==========================================================================
   Venture Studio Capital Partners — Interactive UI Controllers
   Magnetic buttons, Loans tabs, Banks slider controls, Partner spotlight
   controls, FAQ accordion, Wider Team drag/keyboard slider, and Enquiry
   prefill triggers.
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

  function initLoansTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.loan-tab'));
    if (!tabs.length || !window.VscState) return;

    function selectLoan(idx, moveFocus) {
      var safeIdx = window.VscLogic ? window.VscLogic.clampIndex(idx, tabs.length) : idx;
      window.VscState.setLoanState(safeIdx, true);

      var pin = window.VscApp && window.VscApp.pins ? window.VscApp.pins.loans : null;
      if (pin && window.VscLogic) {
        var target = window.VscLogic.computePinScrollTarget(pin.start, pin.end, safeIdx, tabs.length);
        window.VscApp.scrollToTarget(target, { duration: 0.85 });
      }
      if (moveFocus) {
        tabs[safeIdx].focus();
      }
    }

    tabs.forEach(function (tab, idx) {
      tab.addEventListener('click', function () {
        selectLoan(idx, false);
      });
      tab.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          selectLoan((idx + 1) % tabs.length, true);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          selectLoan((idx - 1 + tabs.length) % tabs.length, true);
        } else if (e.key === 'Home') {
          e.preventDefault();
          selectLoan(0, true);
        } else if (e.key === 'End') {
          e.preventDefault();
          selectLoan(tabs.length - 1, true);
        }
      });
    });
  }

  function initBanksControls() {
    var viewport = document.getElementById('banks-viewport');
    var track = document.getElementById('banks-track');
    var prevBtn = document.getElementById('banks-prev');
    var nextBtn = document.getElementById('banks-next');
    var dotsWrap = document.getElementById('banks-dots');
    if (!viewport || !track) return;

    var cards = Array.prototype.slice.call(track.querySelectorAll('[data-bank-item]'));
    var currentIdx = 0;

    // Build mobile dot indicators
    if (dotsWrap) {
      cards.forEach(function (_, idx) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'slider-dot';
        dot.setAttribute('aria-label', 'Go to bank slide ' + (idx + 1));
        dot.setAttribute('aria-current', String(idx === 0));
        dot.addEventListener('click', function () {
          goToCard(idx);
        });
        dotsWrap.appendChild(dot);
      });
    }

    function updateButtonsAndDots(idx) {
      currentIdx = idx;
      if (prevBtn) prevBtn.setAttribute('aria-disabled', String(idx <= 0));
      if (nextBtn) nextBtn.setAttribute('aria-disabled', String(idx >= cards.length - 1));
      if (dotsWrap) {
        var dots = dotsWrap.querySelectorAll('.slider-dot');
        dots.forEach(function (d, i) {
          d.setAttribute('aria-current', String(i === idx));
        });
      }
    }

    function goToCard(idx) {
      var safeIdx = window.VscLogic ? window.VscLogic.clampIndex(idx, cards.length) : idx;
      var pin = window.VscApp && window.VscApp.pins ? window.VscApp.pins.banks : null;

      if (pin && window.VscLogic) {
        var target = window.VscLogic.computePinScrollTarget(pin.start, pin.end, safeIdx, cards.length);
        window.VscApp.scrollToTarget(target, { duration: 0.8 });
      } else {
        var targetCard = cards[safeIdx];
        if (targetCard) {
          viewport.scrollTo({
            left: targetCard.offsetLeft - 20,
            behavior: window.VscApp && window.VscApp.reducedMotion ? 'auto' : 'smooth'
          });
        }
      }
      updateButtonsAndDots(safeIdx);
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (prevBtn.getAttribute('aria-disabled') === 'true') return;
        var pin = window.VscApp && window.VscApp.pins ? window.VscApp.pins.banks : null;
        if (pin) {
          var approx = Math.round(pin.progress * (cards.length - 1));
          goToCard(approx - 1);
        } else {
          goToCard(currentIdx - 1);
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (nextBtn.getAttribute('aria-disabled') === 'true') return;
        var pin = window.VscApp && window.VscApp.pins ? window.VscApp.pins.banks : null;
        if (pin) {
          var approx = Math.round(pin.progress * (cards.length - 1));
          goToCard(approx + 1);
        } else {
          goToCard(currentIdx + 1);
        }
      });
    }

    viewport.addEventListener('scroll', function () {
      if (window.VscApp && window.VscApp.pins && window.VscApp.pins.banks) return;
      var cardW = cards[0] ? cards[0].getBoundingClientRect().width + 24 : 320;
      var idx = Math.round(viewport.scrollLeft / cardW);
      updateButtonsAndDots(window.VscLogic ? window.VscLogic.clampIndex(idx, cards.length) : idx);
    }, { passive: true });
  }

  function initSpotlightControls() {
    var stage = document.getElementById('spotlight-stage');
    var prevBtn = document.getElementById('spotlight-prev');
    var nextBtn = document.getElementById('spotlight-next');
    var dotsWrap = document.getElementById('spotlight-dots');
    if (!stage || !window.VscState) return;

    var count = 3;

    if (dotsWrap) {
      for (var i = 0; i < count; i++) {
        (function (idx) {
          var dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'slider-dot';
          dot.setAttribute('aria-label', 'Show Managing Partner ' + (idx + 1));
          dot.setAttribute('aria-current', String(idx === 0));
          dot.addEventListener('click', function () {
            moveTo(idx);
          });
          dotsWrap.appendChild(dot);
        })(i);
      }
    }

    function moveTo(idx) {
      var wrapped = ((idx % count) + count) % count;
      window.VscState.setSpotlightState(wrapped, true);
      var pin = window.VscApp && window.VscApp.pins ? window.VscApp.pins.spotlight : null;
      if (pin && window.VscLogic) {
        var target = window.VscLogic.computePinScrollTarget(pin.start, pin.end, wrapped, count);
        window.VscApp.scrollToTarget(target, { duration: 0.75 });
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        moveTo(window.VscState.getSpotlightIndex() - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        moveTo(window.VscState.getSpotlightIndex() + 1);
      });
    }

    stage.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        moveTo(window.VscState.getSpotlightIndex() - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        moveTo(window.VscState.getSpotlightIndex() + 1);
      }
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
    var active = 0;

    if (dotsWrap) {
      slides.forEach(function (_, idx) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'slider-dot';
        dot.setAttribute('aria-label', 'Go to team member ' + (idx + 1));
        dot.setAttribute('aria-current', String(idx === 0));
        dot.addEventListener('click', function () {
          goToSlide(idx, true);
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

    function goToSlide(idx, animate) {
      var safeIdx = window.VscLogic ? window.VscLogic.clampIndex(idx, count) : idx;
      active = safeIdx;
      var isDesktop = window.innerWidth >= 992;

      if (isDesktop) {
        var xOffset = -safeIdx * getStepPx();
        if (animate && window.gsap && !(window.VscApp && window.VscApp.reducedMotion)) {
          window.gsap.to(track, { x: xOffset, duration: 0.6, ease: 'power3.out' });
          var overlay = slides[safeIdx].querySelector('.team-slide__overlay');
          var media = slides[safeIdx].querySelector('.team-slide__media');
          if (overlay) {
            window.gsap.fromTo(overlay, { x: 32, autoAlpha: 0.7 }, { x: 0, autoAlpha: 1, duration: 0.45, ease: 'power3.out' });
          }
          if (media) {
            window.gsap.fromTo(media, { scale: 1.04 }, { scale: 1, duration: 0.55, ease: 'power3.out' });
          }
        } else {
          track.style.transform = 'translateX(' + xOffset + 'px)';
        }
      } else {
        viewport.scrollTo({
          left: slides[safeIdx].offsetLeft,
          behavior: window.VscApp && window.VscApp.reducedMotion ? 'auto' : 'smooth'
        });
      }

      syncAriaAndUI(true);
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (prevBtn.getAttribute('aria-disabled') === 'true') return;
        goToSlide(active - 1, true);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (nextBtn.getAttribute('aria-disabled') === 'true') return;
        goToSlide(active + 1, true);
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
        goToSlide(active, false);
      } else {
        track.style.transform = '';
      }
    });

    syncAriaAndUI(false);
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
    initLoansTabs();
    initBanksControls();
    initSpotlightControls();
    initFaqAccordion();
    initTeamSlider();
    initPrefillTriggers();
  });
})();
