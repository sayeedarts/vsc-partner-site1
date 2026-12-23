/* ==========================================================================
   Venture Studio Capital Partners — Inner Pages Behaviour
   File: public/assets/js/inner-pages.js
   Feature-detected, graceful without JS, respects prefers-reduced-motion.
   Reuses window.VscApp.lenis created by main.js (never creates a second Lenis).
   ========================================================================== */
(function () {
  'use strict';

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initAccordions() {
    var groups = document.querySelectorAll('[data-ip-accordion]');
    groups.forEach(function (group) {
      var triggers = Array.prototype.slice.call(group.querySelectorAll('.ip-acc__trigger'));
      if (!triggers.length) return;

      function setState(btn, open) {
        var panel = document.getElementById(btn.getAttribute('aria-controls'));
        btn.setAttribute('aria-expanded', String(open));
        if (!panel) return;
        if (open) {
          panel.hidden = false;
          requestAnimationFrame(function () {
            panel.classList.add('is-open');
          });
        } else {
          panel.classList.remove('is-open');
          if (prefersReduced) {
            panel.hidden = true;
          } else {
            setTimeout(function () {
              if (!panel.classList.contains('is-open')) panel.hidden = true;
            }, 340);
          }
        }
      }

      triggers.forEach(function (btn, idx) {
        btn.addEventListener('click', function () {
          var willOpen = btn.getAttribute('aria-expanded') !== 'true';
          triggers.forEach(function (other) {
            if (other !== btn) setState(other, false);
          });
          setState(btn, willOpen);
        });

        btn.addEventListener('keydown', function (e) {
          var next = -1;
          if (e.key === 'ArrowDown') next = (idx + 1) % triggers.length;
          else if (e.key === 'ArrowUp') next = (idx - 1 + triggers.length) % triggers.length;
          else if (e.key === 'Home') next = 0;
          else if (e.key === 'End') next = triggers.length - 1;
          if (next >= 0) {
            e.preventDefault();
            triggers[next].focus();
          }
        });
      });
    });
  }

  function initCarousel() {
    var carousels = document.querySelectorAll('[data-ip-carousel]');
    carousels.forEach(function (root) {
      var track = root.querySelector('.ip-carousel__track');
      var prevBtn = root.querySelector('[data-ip-prev]');
      var nextBtn = root.querySelector('[data-ip-next]');
      if (!track) return;

      function stepSize() {
        var card = track.querySelector('.ip-slide');
        return card ? card.getBoundingClientRect().width + 16 : 280;
      }

      function syncBtns() {
        var max = Math.max(0, track.scrollWidth - track.clientWidth - 2);
        if (prevBtn) prevBtn.setAttribute('aria-disabled', String(track.scrollLeft <= 2));
        if (nextBtn) nextBtn.setAttribute('aria-disabled', String(track.scrollLeft >= max));
      }

      function scrollByDir(dir) {
        var left = track.scrollLeft + dir * stepSize();
        track.scrollTo({ left: left, behavior: prefersReduced ? 'auto' : 'smooth' });
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          if (prevBtn.getAttribute('aria-disabled') === 'true') return;
          scrollByDir(-1);
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          if (nextBtn.getAttribute('aria-disabled') === 'true') return;
          scrollByDir(1);
        });
      }

      track.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          scrollByDir(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          scrollByDir(-1);
        }
      });

      var isDown = false;
      var moved = false;
      var startX = 0;
      var startScroll = 0;

      track.addEventListener('pointerdown', function (e) {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        isDown = true;
        moved = false;
        startX = e.clientX;
        startScroll = track.scrollLeft;
        track.classList.add('is-dragging');
      });

      window.addEventListener('pointermove', function (e) {
        if (!isDown) return;
        var dx = e.clientX - startX;
        if (Math.abs(dx) > 8) moved = true;
        if (moved) track.scrollLeft = startScroll - dx;
      });

      window.addEventListener('pointerup', function () {
        if (!isDown) return;
        isDown = false;
        track.classList.remove('is-dragging');
      });

      track.addEventListener('scroll', syncBtns, { passive: true });
      window.addEventListener('resize', syncBtns, { passive: true });
      syncBtns();
    });
  }

  function initTeamFilter() {
    var root = document.querySelector('[data-ip-team-filter]');
    if (!root) return;
    var buttons = Array.prototype.slice.call(root.querySelectorAll('[data-filter]'));
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-team-group]'));
    var countEl = root.querySelector('[data-filter-count]');
    var emptyEl = document.querySelector('[data-team-empty]');

    function applyFilter(value) {
      var firstRects = new Map();
      if (!prefersReduced) {
        cards.forEach(function (c) {
          if (!c.hidden) firstRects.set(c, c.getBoundingClientRect());
        });
      }

      var visible = 0;
      cards.forEach(function (c) {
        var match = value === 'all' || c.getAttribute('data-team-group') === value;
        c.hidden = !match;
        if (match) visible++;
      });

      buttons.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === value));
      });

      if (countEl) {
        countEl.textContent = 'Showing ' + visible + (visible === 1 ? ' person' : ' people');
      }
      if (emptyEl) {
        emptyEl.hidden = visible > 0;
      }

      if (!prefersReduced) {
        cards.forEach(function (c) {
          if (c.hidden) return;
          var first = firstRects.get(c);
          var last = c.getBoundingClientRect();
          if (first) {
            var dx = first.left - last.left;
            var dy = first.top - last.top;
            if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
              c.animate(
                [{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'translate(0,0)' }],
                { duration: 480, easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)' }
              );
            }
          } else {
            c.animate(
              [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'translateY(0)' }],
              { duration: 420, easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)' }
            );
          }
        });
      }
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-filter'));
      });
    });

    // Touch tap-to-expand bio plate
    cards.forEach(function (card) {
      var plate = card.querySelector('.ip-team-card__plate');
      if (!plate) return;
      plate.addEventListener('click', function () {
        card.classList.toggle('is-expanded');
      });
    });
  }

  function initLoanFinder() {
    var root = document.querySelector('[data-ip-finder]');
    if (!root) return;
    var options = Array.prototype.slice.call(root.querySelectorAll('[role="radio"]'));
    var result = root.querySelector('[data-finder-result]');
    var img = root.querySelector('[data-finder-img]');
    var title = root.querySelector('[data-finder-title]');
    var desc = root.querySelector('[data-finder-desc]');
    var learn = root.querySelector('[data-finder-learn]');
    var apply = root.querySelector('[data-finder-apply]');
    var live = root.querySelector('[data-finder-live]');
    if (!options.length || !result) return;

    function updateTo(btn) {
      options.forEach(function (o) {
        o.setAttribute('aria-checked', String(o === btn));
        o.tabIndex = o === btn ? 0 : -1;
      });

      var nextTitle = btn.getAttribute('data-title') || '';
      var nextDesc = btn.getAttribute('data-desc') || '';
      var nextImg = btn.getAttribute('data-img') || '';
      var nextAlt = btn.getAttribute('data-alt') || '';
      var nextHref = btn.getAttribute('data-href') || 'services.html';
      var nextLoan = btn.getAttribute('data-loan-param') || '';

      function commit() {
        if (title) title.textContent = nextTitle;
        if (desc) desc.textContent = nextDesc;
        if (img && nextImg) {
          img.src = nextImg;
          img.alt = nextAlt;
        }
        if (learn) learn.href = nextHref;
        if (apply) apply.href = 'contact.html?loan=' + encodeURIComponent(nextLoan) + '#enquiry';
        if (live) live.textContent = 'Suggested option: ' + nextTitle;
        result.classList.remove('is-swapping');
      }

      if (prefersReduced) {
        commit();
      } else {
        result.classList.add('is-swapping');
        setTimeout(commit, 220);
      }
    }

    options.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        updateTo(btn);
      });
      btn.addEventListener('keydown', function (e) {
        var next = -1;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % options.length;
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (idx - 1 + options.length) % options.length;
        if (next >= 0) {
          e.preventDefault();
          options[next].focus();
          updateTo(options[next]);
        }
      });
    });
  }

  function initPrefill() {
    var form = document.getElementById('enquiry-form');
    if (!form) return;
    var loanSelect = document.getElementById('field-loan');
    var bizSelect = document.getElementById('field-business');
    var params = new URLSearchParams(window.location.search);

    var loanVal = params.get('loan') || document.body.getAttribute('data-loan') || '';
    var bizVal = params.get('business') || '';

    function selectAndPulse(el, val) {
      if (!el || !val) return;
      var matched = Array.prototype.slice.call(el.options).some(function (opt) {
        if (opt.value.toLowerCase() === val.toLowerCase()) {
          el.value = opt.value;
          return true;
        }
        return false;
      });
      if (matched && !prefersReduced) {
        el.classList.remove('ip-field-pulse');
        void el.offsetWidth;
        el.classList.add('ip-field-pulse');
      }
    }

    selectAndPulse(loanSelect, loanVal);
    selectAndPulse(bizSelect, bizVal);
  }

  function initMobileBarInner() {
    var bar = document.getElementById('mobile-bottom-bar');
    if (!bar || document.querySelector('.hero__ctas')) return;
    var banner = document.querySelector('.ip-banner');
    var enquiry = document.getElementById('enquiry');
    if (!banner || typeof IntersectionObserver === 'undefined') {
      bar.classList.add('is-visible');
      return;
    }

    var bannerVisible = true;
    var enquiryVisible = false;

    function sync() {
      bar.classList.toggle('is-visible', !bannerVisible && !enquiryVisible);
    }

    new IntersectionObserver(function (entries) {
      bannerVisible = entries[0].isIntersecting;
      sync();
    }, { threshold: 0.1 }).observe(banner);

    if (enquiry) {
      new IntersectionObserver(function (entries) {
        enquiryVisible = entries[0].isIntersecting;
        sync();
      }, { threshold: 0.08 }).observe(enquiry);
    }
  }

  function initMotion() {
    if (typeof window.gsap === 'undefined') return;
    var gsap = window.gsap;
    if (typeof window.ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    var mm = gsap.matchMedia();

    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        fine: '(hover: hover) and (pointer: fine)',
        desktop: '(min-width: 992px)'
      },
      function (ctx) {
        var c = ctx.conditions;
        if (!c.motion) return;

        // Banner entrance
        var banner = document.querySelector('.ip-banner');
        if (banner) {
          var cols = banner.querySelectorAll('.ip-banner__cols i');
          var lines = banner.querySelectorAll('.ip-line__inner');
          var crumbs = banner.querySelector('.ip-crumbs');
          var lead = banner.querySelector('.ip-banner__lead');
          var ctas = banner.querySelector('.ip-banner__ctas');

          var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
          if (cols.length) {
            tl.fromTo(
              cols,
              { scaleY: 0 },
              { scaleY: 1, duration: 1.05, ease: 'power4.out', stagger: { each: 0.05, from: 'center' } },
              0
            );
          }
          if (crumbs) tl.fromTo(crumbs, { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55 }, 0.08);
          if (lines.length) tl.fromTo(lines, { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.09 }, 0.14);
          if (lead) tl.fromTo(lead, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.65 }, 0.28);
          if (ctas) tl.fromTo(ctas, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.65 }, 0.36);

          if (typeof window.ScrollTrigger !== 'undefined') {
            var colsWrap = banner.querySelector('.ip-banner__cols');
            var inner = banner.querySelector('.ip-banner__inner');
            if (colsWrap) {
              gsap.to(colsWrap, {
                yPercent: 8,
                ease: 'none',
                scrollTrigger: { trigger: banner, start: 'top top', end: 'bottom top', scrub: 0.5 }
              });
            }
            if (inner) {
              gsap.to(inner, {
                y: -20,
                ease: 'none',
                scrollTrigger: { trigger: banner, start: 'top top', end: 'bottom top', scrub: 0.5 }
              });
            }
          }

          if (c.fine && cols.length) {
            var shiftFns = Array.prototype.slice.call(cols).map(function (col, i) {
              return {
                xTo: gsap.quickTo(col, 'x', { duration: 0.6, ease: 'power3.out' }),
                depth: (i % 3 === 0 ? 1 : -0.7) * 8
              };
            });
            banner.addEventListener('pointermove', function (e) {
              var rect = banner.getBoundingClientRect();
              var nx = (e.clientX - rect.left) / rect.width - 0.5;
              shiftFns.forEach(function (fn) {
                fn.xTo(nx * fn.depth);
              });
            });
            banner.addEventListener('pointerleave', function () {
              shiftFns.forEach(function (fn) { fn.xTo(0); });
            });
          }
        }

        if (typeof window.ScrollTrigger === 'undefined') return;

        // Scroll reveals
        gsap.utils.toArray('[data-ip-reveal]').forEach(function (el) {
          gsap.fromTo(
            el,
            { y: 28, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: { trigger: el, start: 'top 86%', once: true }
            }
          );
        });

        // Stagger groups
        gsap.utils.toArray('[data-ip-stagger]').forEach(function (group) {
          var kids = group.children;
          if (!kids.length) return;
          gsap.fromTo(
            kids,
            { y: 24, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.72,
              stagger: 0.08,
              ease: 'power3.out',
              scrollTrigger: { trigger: group, start: 'top 85%', once: true }
            }
          );
        });

        // Progress line scrub
        gsap.utils.toArray('[data-ip-progress]').forEach(function (bar) {
          gsap.fromTo(
            bar,
            { '--ip-prog': '0%' },
            {
              '--ip-prog': '33%',
              ease: 'none',
              scrollTrigger: { trigger: bar, start: 'top 85%', end: 'top 45%', scrub: 0.4 }
            }
          );
        });

        // Outlined numerals scrub
        gsap.utils.toArray('[data-ip-num-fill]').forEach(function (el) {
          gsap.fromTo(
            el,
            { '--ip-fill': '0%' },
            {
              '--ip-fill': '100%',
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top 82%', end: 'top 42%', scrub: 0.4 }
            }
          );
        });

        // Counters (keep final text in HTML for no-JS)
        gsap.utils.toArray('[data-ip-count]').forEach(function (el) {
          var target = parseInt(el.getAttribute('data-ip-count'), 10);
          var suffix = el.getAttribute('data-ip-suffix') || '';
          if (isNaN(target)) return;
          var obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.5,
            ease: 'power2.out',
            snap: { val: 1 },
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            onUpdate: function () {
              el.textContent = Math.round(obj.val) + suffix;
            }
          });
        });
      }
    );
  }

  function initCtaFocusForm() {
    var btn = document.getElementById('cta-focus-form');
    var first = document.getElementById('field-name');
    if (!btn || !first) return;
    btn.addEventListener('click', function () {
      if (window.VscApp && typeof window.VscApp.scrollToTarget === 'function') {
        window.VscApp.scrollToTarget(first, { offset: -(window.VscApp.getHeaderHeight() + 36) });
      }
      first.focus({ preventScroll: true });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initAccordions();
    initCarousel();
    initTeamFilter();
    initLoanFinder();
    initPrefill();
    initCtaFocusForm();
    initMobileBarInner();
    initMotion();
  });
})();
