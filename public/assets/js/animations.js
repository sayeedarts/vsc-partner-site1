/* ==========================================================================
   Venture Studio Capital Partners — GSAP & ScrollTrigger Choreography
   Implements §4.1 matchMedia rules, hero load timeline, floats & parallax,
   4 pinned sections (03, 08, 09, 10) on >=1100x700 viewports, scroll-scrub
   reveals, counters, and full reduced-motion / low-end fallbacks.
   ========================================================================== */
(function () {
  'use strict';

  var heroFloatTweens = [];
  var heroFloatPaused = false;

  function initHero(fine, lowEnd) {
    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    var hero = document.getElementById('hero');
    if (!hero) return;

    var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo('#topbar, #site-header', { y: -16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5 }, 0.0);
    tl.fromTo('[data-hero-tag]', { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6 }, 0.1);
    tl.fromTo('[data-hero-line]', { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.1 }, 0.2);
    tl.fromTo('[data-hero-support] .hero-reveal-el', { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.1 }, 0.55);
    tl.fromTo('[data-hero-badge]', { scale: 0.85, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.7, stagger: 0.15 }, 0.6);
    tl.fromTo('[data-hero-cutout]', { clipPath: 'inset(100% 0 0 0)', y: 48 }, { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: 1.15 }, 0.4);
    tl.fromTo('[data-hero-card-left]', { x: -120, rotate: -32, autoAlpha: 0 }, { x: 0, rotate: -12, autoAlpha: 1, duration: 0.95, ease: 'back.out(1.3)' }, 0.85);
    tl.fromTo('[data-hero-card-right]', { x: 120, rotate: 32, autoAlpha: 0 }, { x: 0, rotate: 10, autoAlpha: 1, duration: 0.95, ease: 'back.out(1.3)' }, 0.95);

    // Count up hero badge figures once
    var heroCounts = hero.querySelectorAll('[data-hero-count]');
    heroCounts.forEach(function (el) {
      var target = parseInt(el.getAttribute('data-hero-count'), 10);
      var suffix = el.getAttribute('data-suffix') || '';
      var obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.2,
        delay: 0.65,
        ease: 'power2.out',
        snap: { val: 1 },
        onUpdate: function () {
          el.textContent = Math.round(obj.val) + suffix;
        }
      });
    });

    // Floating loops (disabled on mobile or low-end devices)
    if (!lowEnd && window.innerWidth >= 768) {
      var cardL = hero.querySelector('[data-hero-card-left]');
      var cardR = hero.querySelector('[data-hero-card-right]');
      var badges = hero.querySelectorAll('[data-hero-float]');

      if (cardL) {
        heroFloatTweens.push(
          gsap.to(cardL, { y: -10, rotate: -10.5, duration: 2.3, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1.8 })
        );
      }
      if (cardR) {
        heroFloatTweens.push(
          gsap.to(cardR, { y: 10, rotate: 11.5, duration: 2.6, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2.1 })
        );
      }
      badges.forEach(function (badge, idx) {
        heroFloatTweens.push(
          gsap.to(badge, { y: -6, duration: 1.9 + idx * 0.3, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1.6 + idx * 0.25 })
        );
      });

      // Pause offscreen
      ScrollTrigger.create({
        trigger: hero,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: function (self) {
          heroFloatTweens.forEach(function (tw) {
            if (self.isActive && !heroFloatPaused && !document.hidden) {
              tw.play();
            } else {
              tw.pause();
            }
          });
        }
      });
    }

    // Hero float pause control (§4.5)
    var floatBtn = document.getElementById('hero-float-pause');
    if (floatBtn) {
      floatBtn.addEventListener('click', function () {
        heroFloatPaused = !heroFloatPaused;
        floatBtn.setAttribute('aria-pressed', String(heroFloatPaused));
        var icon = floatBtn.querySelector('[data-pause-icon]');
        var label = floatBtn.querySelector('[data-pause-label]');
        if (icon) {
          icon.classList.toggle('fa-pause', !heroFloatPaused);
          icon.classList.toggle('fa-play', heroFloatPaused);
        }
        if (label) {
          label.textContent = heroFloatPaused ? 'Resume motion' : 'Pause motion';
        }
        heroFloatTweens.forEach(function (tw) {
          if (heroFloatPaused) tw.pause();
          else tw.play();
        });
      });
    }

    // Pointer parallax (fine pointer + not low-end)
    if (fine && !lowEnd) {
      var layers = Array.prototype.slice.call(hero.querySelectorAll('[data-parallax-layer]')).map(function (el) {
        return {
          el: el,
          depth: parseFloat(el.getAttribute('data-parallax-layer') || '0.05'),
          xTo: gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' }),
          yTo: gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' })
        };
      });

      hero.addEventListener('pointermove', function (e) {
        if (heroFloatPaused) return;
        var rect = hero.getBoundingClientRect();
        var nx = (e.clientX - rect.left) / rect.width - 0.5;
        var ny = (e.clientY - rect.top) / rect.height - 0.5;
        layers.forEach(function (layer) {
          layer.xTo(nx * layer.depth * 40 * 2);
          layer.yTo(ny * layer.depth * 40 * 2);
        });
      });

      hero.addEventListener('pointerleave', function () {
        layers.forEach(function (layer) {
          layer.xTo(0);
          layer.yTo(0);
        });
      });
    }

    // Scroll spread (desktop)
    if (window.innerWidth >= 992) {
      var scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6
        }
      });
      scrollTl.to('[data-hero-card-left]', { x: -70, rotate: -22, y: 36 }, 0);
      scrollTl.to('[data-hero-card-right]', { x: 70, rotate: 20, y: 52 }, 0);
      scrollTl.to('[data-hero-cutout]', { y: 52 }, 0);
      scrollTl.to('#hero-heading', { y: -36 }, 0);
      scrollTl.to('[data-hero-support]', { autoAlpha: 0.35 }, 0);
    }
  }

  function initLoansStack() {
    var gsap = window.gsap;
    var stage = document.getElementById('loans-stage');
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-loan-card]'));
    if (!stage || cards.length < 2) return;

    gsap.set(cards[0], { yPercent: 0, y: 0, scale: 1, autoAlpha: 1 });
    for (var k = 1; k < cards.length; k++) {
      gsap.set(cards[k], { yPercent: 112, y: 0, scale: 1, autoAlpha: 0 });
    }

    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: stage,
        start: function () { return 'top top+=' + (window.VscApp.getHeaderHeight() + 12); },
        end: function () { return '+=' + ((cards.length - 1) * 65) + '%'; },
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        scrub: 0.55
      }
    });

    for (var i = 1; i < cards.length; i++) {
      var stepTime = (i - 1) * 1.25;
      tl.to(cards[i], {
        autoAlpha: 1,
        duration: 0.08,
        ease: 'none'
      }, stepTime);

      tl.to(cards[i], {
        yPercent: 0,
        duration: 1,
        ease: 'power2.out'
      }, stepTime);

      for (var j = 0; j < i; j++) {
        var deck = window.VscLogic
          ? window.VscLogic.computeLoanDeckState(j, i)
          : { y: -12 * (i - j), scale: Math.max(0.84, 1 - 0.035 * (i - j)), opacity: Math.max(0.35, 1 - 0.16 * (i - j)) };
        tl.to(cards[j], {
          y: deck.y,
          scale: deck.scale,
          opacity: deck.opacity,
          duration: 1,
          ease: 'power2.out'
        }, stepTime);
      }
    }

    window.VscApp.pins.loans = tl.scrollTrigger;

    // Keyboard focus scrolls pinned stack to the focused card cleanly
    cards.forEach(function (card, idx) {
      card.addEventListener('focusin', function () {
        var st = window.VscApp.pins.loans;
        if (!st || !window.VscLogic) return;
        var target = window.VscLogic.computePinScrollTarget(st.start, st.end, idx, cards.length);
        window.VscApp.scrollToTarget(target, { immediate: true });
      });
    });
  }

  function initBusinesses() {
    var rows = document.querySelectorAll('#businesses [data-marquee-row]');
    if (!rows.length) return;
    window.gsap.from(rows, {
      y: 36,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: 'power3.out',
      clearProps: 'transform,opacity,visibility',
      scrollTrigger: { trigger: '#businesses', start: 'top 86%', once: true }
    });
  }

  function initAbout(fine, lowEnd) {
    var gsap = window.gsap;
    var words = document.querySelectorAll('[data-word-scrub] .word');
    if (words.length) {
      if (window.innerWidth >= 768) {
        gsap.fromTo(
          words,
          { opacity: 0.2 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-word-scrub]',
              start: 'top 78%',
              end: 'bottom 48%',
              scrub: 0.8
            }
          }
        );
      } else {
        gsap.from('[data-word-scrub]', {
          y: 24,
          autoAlpha: 0,
          duration: 0.8,
          scrollTrigger: { trigger: '[data-word-scrub]', start: 'top 82%', once: true }
        });
      }
    }

    var cutout = document.querySelector('[data-about-cutout]');
    if (cutout) {
      gsap.fromTo(
        cutout,
        { clipPath: 'inset(100% 0 0 0)', y: 50 },
        {
          clipPath: 'inset(0% 0 0 0)',
          y: 0,
          duration: 1.1,
          ease: 'power4.inOut',
          clearProps: 'clipPath',
          scrollTrigger: { trigger: '.about-visual', start: 'top 80%', once: true }
        }
      );
    }

    var bLeft = document.querySelector('[data-bubble-left]');
    var bRight = document.querySelector('[data-bubble-right]');
    if (bLeft && bRight) {
      gsap.from([bLeft, bRight], {
        scale: 0,
        duration: 0.7,
        stagger: 0.2,
        ease: 'back.out(1.7)',
        scrollTrigger: { trigger: '.about-visual', start: 'top 78%', once: true }
      });

      if (!lowEnd && window.innerWidth >= 768) {
        gsap.fromTo(bLeft, { y: -30 }, { y: 30, ease: 'none', scrollTrigger: { trigger: '.about-visual', start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
        gsap.fromTo(bRight, { y: 30 }, { y: -30, ease: 'none', scrollTrigger: { trigger: '.about-visual', start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
      }
    }
  }

  function initWhy(fine, lowEnd) {
    var gsap = window.gsap;
    var panel = document.getElementById('why-split-panel');
    if (!panel) return;

    gsap.fromTo('[data-why-left]', { clipPath: 'inset(0 100% 0 0)' }, {
      clipPath: 'inset(0 0% 0 0)',
      duration: 1.1,
      ease: 'power4.inOut',
      clearProps: 'clipPath',
      scrollTrigger: { trigger: panel, start: 'top 78%', once: true }
    });
    gsap.fromTo('[data-why-right]', { clipPath: 'inset(0 0 0 100%)' }, {
      clipPath: 'inset(0 0 0 0%)',
      duration: 1.1,
      ease: 'power4.inOut',
      clearProps: 'clipPath',
      scrollTrigger: { trigger: panel, start: 'top 78%', once: true }
    });

    gsap.from('[data-why-item]', {
      y: 24,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: panel, start: 'top 75%', once: true }
    });

    var card1 = panel.querySelector('[data-cred-card="1"]');
    var card2 = panel.querySelector('[data-cred-card="2"]');
    if (card1 && card2 && window.innerWidth >= 992) {
      gsap.fromTo(card1, { x: -4, rotate: -6, y: 18 }, {
        x: -16, rotate: -10, y: -14, ease: 'none',
        scrollTrigger: { trigger: panel, start: 'top 70%', end: 'bottom 30%', scrub: 0.7 }
      });
      gsap.fromTo(card2, { x: 4, rotate: 5, y: -14 }, {
        x: 16, rotate: 9, y: 18, ease: 'none',
        scrollTrigger: { trigger: panel, start: 'top 70%', end: 'bottom 30%', scrub: 0.7 }
      });

      if (fine && !lowEnd) {
        gsap.set([card1, card2], { transformPerspective: 800 });
        [card1, card2].forEach(function (card) {
          var rx = gsap.quickTo(card, 'rotateY', { duration: 0.4, ease: 'power2.out' });
          var ry = gsap.quickTo(card, 'rotateX', { duration: 0.4, ease: 'power2.out' });
          card.addEventListener('pointermove', function (e) {
            var r = card.getBoundingClientRect();
            rx(((e.clientX - r.left) / r.width - 0.5) * 12);
            ry(-((e.clientY - r.top) / r.height - 0.5) * 12);
          });
          card.addEventListener('pointerleave', function () {
            rx(0);
            ry(0);
          });
        });
      }
    }
  }

  function initNumbers() {
    var gsap = window.gsap;
    var panel = document.getElementById('numbers-panel');
    if (!panel) return;

    gsap.fromTo(panel, { scale: 0.96 }, {
      scale: 1,
      ease: 'none',
      scrollTrigger: { trigger: panel, start: 'top 95%', end: 'top 60%', scrub: true }
    });

    var rules = panel.querySelectorAll('.number-stat__rule');
    if (rules.length) {
      gsap.from(rules, {
        scaleY: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.numbers-grid', start: 'top 80%', once: true }
      });
    }

    var numerals = panel.querySelectorAll('[data-stat-count]');
    numerals.forEach(function (numEl, idx) {
      var target = parseInt(numEl.getAttribute('data-stat-count'), 10);
      var valEl = numEl.querySelector('[data-stat-val]');
      var sfxEl = numEl.querySelector('[data-stat-sfx]');
      var obj = { val: 0 };

      gsap.to(obj, {
        val: target,
        duration: 1.6,
        delay: idx * 0.12,
        ease: 'power2.out',
        snap: { val: 1 },
        scrollTrigger: { trigger: '.numbers-grid', start: 'top 82%', once: true },
        onUpdate: function () {
          if (valEl) valEl.textContent = String(Math.round(obj.val));
        },
        onComplete: function () {
          if (sfxEl) gsap.fromTo(sfxEl, { autoAlpha: 0.4 }, { autoAlpha: 1, duration: 0.3 });
        }
      });

      // Outline-to-fill scrub toggle
      window.ScrollTrigger.create({
        trigger: '.numbers-grid',
        start: 'top 72%',
        end: 'top 38%',
        onUpdate: function (self) {
          numEl.classList.toggle('is-filled', self.progress > 0.55);
        }
      });
    });
  }

  function initStepsPin() {
    var gsap = window.gsap;
    var stage = document.getElementById('steps-stage');
    var cards = document.querySelectorAll('[data-step-card]');
    var indicators = document.querySelectorAll('[data-step-indicator]');
    var startBtn = document.getElementById('steps-start-btn');
    if (!stage || cards.length < 3) return;

    var pulsed = false;

    function updateStepIndicator(idx) {
      indicators.forEach(function (item, i) {
        item.classList.toggle('is-active', i === idx);
      });
      cards.forEach(function (card, i) {
        card.setAttribute('aria-hidden', String(i < idx));
      });
      if (idx === 2 && !pulsed && startBtn) {
        pulsed = true;
        gsap.fromTo(startBtn, { scale: 1 }, { scale: 1.06, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.inOut' });
      }
    }

    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: stage,
        start: function () { return 'top top+=' + (window.VscApp.getHeaderHeight() + 16); },
        end: '+=280%',
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        scrub: 0.5,
        onUpdate: function (self) {
          var stepIdx = self.progress < 0.35 ? 0 : self.progress < 0.72 ? 1 : 2;
          updateStepIndicator(stepIdx);
        }
      }
    });

    // Step 1 -> Step 2
    tl.to(cards[0], { xPercent: -135, rotate: -16, autoAlpha: 0, y: -36, duration: 1, ease: 'power2.inOut' }, 0);
    tl.to(cards[1], { x: 0, y: 0, rotate: -2, scale: 1, duration: 1, ease: 'power2.inOut' }, 0);
    tl.to(cards[2], { x: 18, y: 14, rotate: 2, scale: 0.97, duration: 1, ease: 'power2.inOut' }, 0);

    // Step 2 -> Step 3
    tl.to(cards[1], { xPercent: -135, rotate: -16, autoAlpha: 0, y: -36, duration: 1, ease: 'power2.inOut' }, 1.1);
    tl.to(cards[2], { x: 0, y: 0, rotate: -1, scale: 1, duration: 1, ease: 'power2.inOut' }, 1.1);

    window.VscApp.pins.steps = tl.scrollTrigger;

    // Keyboard focusin scrolls pin to card position (§4.4)
    cards.forEach(function (card, idx) {
      card.addEventListener('focusin', function () {
        var st = window.VscApp.pins.steps;
        if (!st || !window.VscLogic) return;
        var target = window.VscLogic.computePinScrollTarget(st.start, st.end, idx, cards.length);
        window.VscApp.scrollToTarget(target, { immediate: true });
      });
    });
  }

  function initStepsSticky() {
    var cards = document.querySelectorAll('[data-step-card]');
    if (cards.length < 2) return;
    cards.forEach(function (card, i) {
      if (i === cards.length - 1) return;
      var nextCard = cards[i + 1];
      window.gsap.to(card, {
        scale: 0.95,
        ease: 'none',
        scrollTrigger: {
          trigger: nextCard,
          start: 'top 75%',
          end: 'top 25%',
          scrub: true
        }
      });
    });
  }



  function initGlobalReveals() {
    var gsap = window.gsap;

    // Pre-split line reveals across sections
    document.querySelectorAll('[data-reveal-line]').forEach(function (line) {
      gsap.from(line, {
        yPercent: 110,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: { trigger: line, start: 'top 86%', once: true }
      });
    });

    // Stagger groups
    document.querySelectorAll('[data-stagger]').forEach(function (group) {
      var items = group.querySelectorAll('[data-stagger-item]');
      if (!items.length) return;
      gsap.from(items, {
        y: 36,
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: group, start: 'top 84%', once: true }
      });
    });

    // FAQ left/right split stagger
    var faqLeft = document.querySelectorAll('[data-faq-col="left"] .faq-item');
    var faqRight = document.querySelectorAll('[data-faq-col="right"] .faq-item');
    if (faqLeft.length) {
      gsap.from(faqLeft, {
        x: -36, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '#faq', start: 'top 80%', once: true }
      });
    }
    if (faqRight.length) {
      gsap.from(faqRight, {
        x: 36, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '#faq', start: 'top 80%', once: true }
      });
    }

    // Wider Team viewport clip-path reveal
    var teamViewport = document.getElementById('team-viewport');
    if (teamViewport) {
      gsap.fromTo(
        teamViewport,
        { clipPath: 'inset(6% 6% 6% 6% round 32px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 32px)',
          ease: 'none',
          scrollTrigger: { trigger: teamViewport, start: 'top 90%', end: 'top 45%', scrub: 0.6 }
        }
      );
    }

    // Final CTA band clip-path reveal + star parallax + form card
    var ctaBand = document.getElementById('cta-band');
    if (ctaBand) {
      gsap.fromTo(
        ctaBand,
        { clipPath: 'inset(4% 2% 0% 2% round 32px 32px 0 0)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: { trigger: ctaBand, start: 'top 95%', end: 'top 58%', scrub: true }
        }
      );

      var star = document.getElementById('cta-star-bg');
      if (star) {
        gsap.fromTo(star, { yPercent: 10 }, {
          yPercent: -10, ease: 'none',
          scrollTrigger: { trigger: ctaBand, start: 'top bottom', end: 'bottom top', scrub: true }
        });
      }

      gsap.from('#enquiry-card', {
        y: 44, autoAlpha: 0, duration: 0.85, ease: 'power3.out',
        scrollTrigger: { trigger: '#enquiry-card', start: 'top 86%', once: true }
      });
    }

    // Footer Call-us card
    var footerCall = document.querySelector('[data-footer-call]');
    if (footerCall) {
      gsap.from(footerCall, {
        y: 32, autoAlpha: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '#site-footer', start: 'top 92%', once: true }
      });
    }
  }

  function initAnimations() {
    if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      // Fallback: make all reveal elements visible if CDN blocked
      document.querySelectorAll('.hero-reveal-el').forEach(function (el) {
        el.style.opacity = '1';
        el.style.visibility = 'visible';
      });
      return;
    }

    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    var lowEnd = window.VscApp ? window.VscApp.lowEnd : false;

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    ScrollTrigger.addEventListener('refresh', function () {
      if (window.VscApp && window.VscApp.lenis) {
        window.VscApp.lenis.resize();
      }
    });

    var mm = gsap.matchMedia();
    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        reduce: '(prefers-reduced-motion: reduce)',
        pinOK: '(min-width: 992px) and (min-height: 620px)',
        fine: '(hover: hover) and (pointer: fine)'
      },
      function (ctx) {
        var c = ctx.conditions;
        if (c.reduce) {
          return;
        }

        var canPin = c.pinOK && !lowEnd;

        initHero(c.fine, lowEnd);
        initGlobalReveals();
        if (canPin) {
          initLoansStack();
        }
        initBusinesses();
        initAbout(c.fine, lowEnd);
        initWhy(c.fine, lowEnd);
        initNumbers();
        if (canPin) {
          initStepsPin();
        } else {
          initStepsSticky();
        }

        return function () {
          window.VscApp.pins = {};
        };
      }
    );

    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
    }
  }

  document.addEventListener('DOMContentLoaded', initAnimations);
})();
