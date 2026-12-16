/* ==========================================================================
   Venture Studio Capital Partners — Enquiry Form Controller (components.js)
   Handles blur & submit validation, aria-live error summaries, honeypot,
   loading state, fetch POST to data-endpoint, success crossfade, and error
   retry banner. Nothing is stored client-side.
   ========================================================================== */
(function () {
  'use strict';

  function initEnquiryForm() {
    var form = document.getElementById('enquiry-form');
    if (!form) return;

    var fields = {
      fullName: document.getElementById('field-name'),
      mobile: document.getElementById('field-mobile'),
      loanType: document.getElementById('field-loan'),
      businessType: document.getElementById('field-business'),
      amount: document.getElementById('field-amount'),
      city: document.getElementById('field-city'),
      consent: document.getElementById('field-consent'),
      website: document.getElementById('field-website')
    };

    var errorEls = {
      fullName: document.getElementById('error-name'),
      mobile: document.getElementById('error-mobile'),
      loanType: document.getElementById('error-loan'),
      consent: document.getElementById('error-consent')
    };

    var submitBtn = document.getElementById('enquiry-submit-btn');
    var submitLabel = submitBtn ? submitBtn.querySelector('[data-submit-label]') : null;
    var submitIcon = submitBtn ? submitBtn.querySelector('[data-submit-icon]') : null;
    var liveSummary = document.getElementById('form-live-summary');
    var errorBanner = document.getElementById('form-error-banner');
    var retryBtn = document.getElementById('form-retry-btn');
    var successView = document.getElementById('form-success-view');
    var successHeading = document.getElementById('form-success-heading');

    function collectValues() {
      return {
        fullName: fields.fullName ? fields.fullName.value : '',
        mobile: fields.mobile ? fields.mobile.value : '',
        loanType: fields.loanType ? fields.loanType.value : '',
        businessType: fields.businessType ? fields.businessType.value : '',
        amount: fields.amount ? fields.amount.value : '',
        city: fields.city ? fields.city.value : '',
        consent: fields.consent ? fields.consent.checked : false,
        website: fields.website ? fields.website.value : ''
      };
    }

    function setFieldError(key, message) {
      var input = fields[key];
      var errEl = errorEls[key];
      if (!input || !errEl) return;

      var span = errEl.querySelector('span');
      if (message) {
        input.setAttribute('aria-invalid', 'true');
        errEl.hidden = false;
        if (span) span.textContent = message;
      } else {
        input.removeAttribute('aria-invalid');
        errEl.hidden = true;
        if (span) span.textContent = '';
      }
    }

    function validateSingle(key) {
      if (!window.VscLogic) return true;
      var result = window.VscLogic.validateEnquiryForm(collectValues());
      setFieldError(key, result.errors[key] || '');
      return !result.errors[key];
    }

    ['fullName', 'mobile', 'loanType', 'consent'].forEach(function (key) {
      var el = fields[key];
      if (!el) return;
      var evt = key === 'consent' || key === 'loanType' ? 'change' : 'blur';
      el.addEventListener(evt, function () {
        validateSingle(key);
      });
    });

    function setLoadingState(loading) {
      if (submitBtn) {
        submitBtn.disabled = loading;
        submitBtn.classList.toggle('is-loading', loading);
        submitBtn.setAttribute('aria-busy', String(loading));
      }
      if (submitLabel) {
        submitLabel.innerHTML = loading
          ? '<span class="btn-spinner" aria-hidden="true"></span>'
          : '<span class="btn-vsc__text">Request a call back</span><span class="btn-vsc__text" aria-hidden="true">Request a call back</span>';
      }
      if (submitIcon) {
        submitIcon.hidden = loading;
      }

      ['fullName', 'mobile', 'amount', 'city'].forEach(function (key) {
        if (fields[key]) fields[key].readOnly = loading;
      });
      ['loanType', 'businessType', 'consent'].forEach(function (key) {
        if (fields[key]) fields[key].disabled = loading;
      });
    }

    function showSuccess() {
      if (errorBanner) errorBanner.hidden = true;
      if (window.gsap && !(window.VscApp && window.VscApp.reducedMotion)) {
        window.gsap.to(form, {
          autoAlpha: 0,
          duration: 0.25,
          onComplete: function () {
            form.hidden = true;
            if (successView) {
              successView.hidden = false;
              window.gsap.fromTo(successView, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' });
              if (successHeading) successHeading.focus();
            }
          }
        });
      } else {
        form.hidden = true;
        if (successView) {
          successView.hidden = false;
          if (successHeading) successHeading.focus();
        }
      }
    }

    function showErrorBanner() {
      if (errorBanner) {
        errorBanner.hidden = false;
      }
    }

    function submitEnquiry() {
      var values = collectValues();
      var result = window.VscLogic ? window.VscLogic.validateEnquiryForm(values) : { valid: true, errors: {}, errorCount: 0 };

      if (result.honeypotTriggered) {
        // Silently reject bot submission without storing data
        showErrorBanner();
        return;
      }

      ['fullName', 'mobile', 'loanType', 'consent'].forEach(function (key) {
        setFieldError(key, result.errors[key] || '');
      });

      if (!result.valid) {
        if (liveSummary) {
          liveSummary.textContent = 'Please fix ' + result.errorCount + (result.errorCount === 1 ? ' field.' : ' fields.');
        }
        if (result.firstInvalidField && fields[result.firstInvalidField]) {
          fields[result.firstInvalidField].focus();
        }
        return;
      }

      if (liveSummary) liveSummary.textContent = '';
      if (errorBanner) errorBanner.hidden = true;
      setLoadingState(true);

      var endpoint = (form.getAttribute('data-endpoint') || '').trim();
      var payload = {
        fullName: values.fullName.trim(),
        mobile: window.VscLogic ? window.VscLogic.normalizeMobile(values.mobile) : values.mobile.trim(),
        loanType: values.loanType,
        businessType: values.businessType || '',
        amount: values.amount.trim(),
        city: values.city.trim(),
        consent: true
      };

      // If no backend endpoint has been configured yet ([PLACEHOLDER]), show the honest error banner
      if (!endpoint) {
        setTimeout(function () {
          setLoadingState(false);
          showErrorBanner();
        }, 450);
        return;
      }

      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          if (!res.ok) throw new Error('Request failed');
          setLoadingState(false);
          showSuccess();
        })
        .catch(function () {
          setLoadingState(false);
          showErrorBanner();
        });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      submitEnquiry();
    });

    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        submitEnquiry();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', initEnquiryForm);
})();
