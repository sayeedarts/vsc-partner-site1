/* ==========================================================================
   Venture Studio Capital Partners — Pure Application Logic (Testable Module)
   Decoupled from DOM so node:test can verify validation, math, and clamping.
   ========================================================================== */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.VscLogic = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  'use strict';

  var INDIAN_MOBILE_REGEX = /^(\+91[\s-]?)?[6-9]\d{9}$/;

  function normalizeMobile(raw) {
    if (typeof raw !== 'string') return '';
    var trimmed = raw.trim();
    // Collapse internal spaces after +91 or between digit groups while preserving +91 prefix
    if (trimmed.indexOf('+91') === 0) {
      var rest = trimmed.slice(3).replace(/[\s-]+/g, '');
      return '+91' + rest;
    }
    return trimmed.replace(/[\s-]+/g, '');
  }

  function isValidIndianMobile(raw) {
    var normalized = normalizeMobile(raw);
    return INDIAN_MOBILE_REGEX.test(normalized);
  }

  function validateEnquiryForm(data) {
    var d = data || {};
    var errors = {};

    if (typeof d.website === 'string' && d.website.trim().length > 0) {
      return {
        valid: false,
        honeypotTriggered: true,
        errors: {},
        errorCount: 0,
        firstInvalidField: null
      };
    }

    var name = typeof d.fullName === 'string' ? d.fullName.trim() : '';
    if (name.length < 2) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    var mobile = typeof d.mobile === 'string' ? d.mobile.trim() : '';
    if (!mobile) {
      errors.mobile = 'Please enter your mobile number.';
    } else if (!isValidIndianMobile(mobile)) {
      errors.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }

    var loanType = typeof d.loanType === 'string' ? d.loanType.trim() : '';
    if (!loanType) {
      errors.loanType = 'Please select the loan type you need.';
    }

    if (!d.consent) {
      errors.consent = 'Please confirm that we may call you about your enquiry.';
    }

    var fieldOrder = ['fullName', 'mobile', 'loanType', 'consent'];
    var firstInvalidField = null;
    var errorCount = 0;

    for (var i = 0; i < fieldOrder.length; i++) {
      var key = fieldOrder[i];
      if (errors[key]) {
        errorCount += 1;
        if (!firstInvalidField) {
          firstInvalidField = key;
        }
      }
    }

    return {
      valid: errorCount === 0,
      honeypotTriggered: false,
      errors: errors,
      errorCount: errorCount,
      firstInvalidField: firstInvalidField
    };
  }

  function clampNumber(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function clampIndex(index, count) {
    if (count <= 0) return 0;
    return clampNumber(Math.round(index), 0, count - 1);
  }

  function computePinScrollTarget(start, end, index, count) {
    if (count <= 1) return start;
    var safeIndex = clampIndex(index, count);
    return start + (safeIndex / (count - 1)) * (end - start);
  }

  function computeVelocityTimeScale(velocity, baseDirection, followScroll) {
    var dir = baseDirection < 0 ? -1 : 1;
    var v = typeof velocity === 'number' && !isNaN(velocity) ? velocity : 0;
    if (followScroll && Math.abs(v) > 15) {
      dir = v > 0 ? baseDirection : -baseDirection;
    }
    var boost = clampNumber(Math.abs(v) / 800, 0, 3);
    return dir * (1 + boost);
  }

  function formatCounter(index, total) {
    var safeTotal = Math.max(1, total);
    var safeIndex = clampIndex(index, safeTotal) + 1;
    var left = safeIndex < 10 ? '0' + safeIndex : String(safeIndex);
    var right = safeTotal < 10 ? '0' + safeTotal : String(safeTotal);
    return left + ' / ' + right;
  }

  function computeMarqueeCloneCount(viewportWidth, listWidth) {
    var safeViewport = typeof viewportWidth === 'number' && viewportWidth > 0 ? viewportWidth : 1280;
    var safeList = typeof listWidth === 'number' && listWidth > 0 ? listWidth : safeViewport;
    return Math.max(2, Math.ceil(safeViewport / safeList) + 1);
  }

  function computeLoanDeckState(cardIndex, activeStep) {
    var depth = Math.max(0, activeStep - cardIndex);
    return {
      y: depth === 0 ? 0 : -12 * depth,
      scale: clampNumber(Number((1 - 0.035 * depth).toFixed(4)), 0.84, 1),
      opacity: clampNumber(Number((1 - 0.16 * depth).toFixed(4)), 0.35, 1)
    };
  }

  function isLowEndDevice(nav) {
    if (!nav) return false;
    var lowCores = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2;
    var saveData = Boolean(nav.connection && nav.connection.saveData);
    return lowCores || saveData;
  }

  return {
    INDIAN_MOBILE_REGEX: INDIAN_MOBILE_REGEX,
    normalizeMobile: normalizeMobile,
    isValidIndianMobile: isValidIndianMobile,
    validateEnquiryForm: validateEnquiryForm,
    clampNumber: clampNumber,
    clampIndex: clampIndex,
    computePinScrollTarget: computePinScrollTarget,
    computeVelocityTimeScale: computeVelocityTimeScale,
    computeMarqueeCloneCount: computeMarqueeCloneCount,
    computeLoanDeckState: computeLoanDeckState,
    formatCounter: formatCounter,
    isLowEndDevice: isLowEndDevice
  };
});
