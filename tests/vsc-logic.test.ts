import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const VscLogic = require('../public/assets/js/vsc-logic.js');

test('Indian mobile validation accepts valid 10-digit and +91 formats', () => {
  assert.equal(VscLogic.isValidIndianMobile('9876543210'), true);
  assert.equal(VscLogic.isValidIndianMobile('+91 86577 16161'), true);
  assert.equal(VscLogic.isValidIndianMobile('+91-7012345678'), true);
  assert.equal(VscLogic.isValidIndianMobile('6123456789'), true);
});

test('Indian mobile validation rejects invalid numbers', () => {
  assert.equal(VscLogic.isValidIndianMobile('1234567890'), false);
  assert.equal(VscLogic.isValidIndianMobile('987654321'), false);
  assert.equal(VscLogic.isValidIndianMobile('98765432100'), false);
  assert.equal(VscLogic.isValidIndianMobile('abcdefghij'), false);
  assert.equal(VscLogic.isValidIndianMobile(''), false);
});

test('Enquiry form validation returns ordered errors and counts', () => {
  const res = VscLogic.validateEnquiryForm({
    fullName: 'A',
    mobile: '12345',
    loanType: '',
    consent: false,
    website: '',
  });
  assert.equal(res.valid, false);
  assert.equal(res.honeypotTriggered, false);
  assert.equal(res.errorCount, 4);
  assert.equal(res.firstInvalidField, 'fullName');
  assert.ok(res.errors.fullName);
  assert.ok(res.errors.mobile);
  assert.ok(res.errors.loanType);
  assert.ok(res.errors.consent);
});

test('Enquiry form validation passes with valid required fields', () => {
  const res = VscLogic.validateEnquiryForm({
    fullName: 'Aarav Sharma',
    mobile: '+91 98765 43210',
    loanType: 'Working Capital',
    consent: true,
    website: '',
  });
  assert.equal(res.valid, true);
  assert.equal(res.errorCount, 0);
  assert.equal(res.firstInvalidField, null);
});

test('Honeypot field blocks bot submission cleanly', () => {
  const res = VscLogic.validateEnquiryForm({
    fullName: 'Bot User',
    mobile: '9876543210',
    loanType: 'Project Loan',
    consent: true,
    website: 'https://spam.example',
  });
  assert.equal(res.valid, false);
  assert.equal(res.honeypotTriggered, true);
});

test('Pin scroll target math maps item index accurately between start and end', () => {
  assert.equal(VscLogic.computePinScrollTarget(1000, 2000, 0, 5), 1000);
  assert.equal(VscLogic.computePinScrollTarget(1000, 2000, 2, 5), 1500);
  assert.equal(VscLogic.computePinScrollTarget(1000, 2000, 4, 5), 2000);
  assert.equal(VscLogic.computePinScrollTarget(1000, 2000, 99, 5), 2000);
  assert.equal(VscLogic.computePinScrollTarget(1000, 2000, -3, 5), 1000);
});

test('Velocity timeScale clamps boost and respects followScroll flag', () => {
  assert.equal(VscLogic.computeVelocityTimeScale(0, 1, true), 1);
  assert.equal(VscLogic.computeVelocityTimeScale(800, 1, true), 2);
  assert.equal(VscLogic.computeVelocityTimeScale(5000, 1, true), 4);
  assert.equal(VscLogic.computeVelocityTimeScale(-800, 1, true), -2);
  assert.equal(VscLogic.computeVelocityTimeScale(-800, 1, false), 2);
});

test('Counter formatter pads single digits and clamps out-of-range indices', () => {
  assert.equal(VscLogic.formatCounter(0, 5), '01 / 05');
  assert.equal(VscLogic.formatCounter(4, 5), '05 / 05');
  assert.equal(VscLogic.formatCounter(7, 8), '08 / 08');
  assert.equal(VscLogic.formatCounter(10, 11), '11 / 11');
});

test('Low-end device heuristic detects low CPU cores or Save-Data', () => {
  assert.equal(VscLogic.isLowEndDevice({ hardwareConcurrency: 2 }), true);
  assert.equal(VscLogic.isLowEndDevice({ hardwareConcurrency: 8, connection: { saveData: true } }), true);
  assert.equal(VscLogic.isLowEndDevice({ hardwareConcurrency: 8, connection: { saveData: false } }), false);
});

test('Marquee clone count covers wide viewports without seams', () => {
  assert.equal(VscLogic.computeMarqueeCloneCount(1440, 2200), 2);
  assert.equal(VscLogic.computeMarqueeCloneCount(1440, 700), 4);
  assert.equal(VscLogic.computeMarqueeCloneCount(1920, 900), 4);
});

test('Loan deck state computes receding depth transforms cleanly', () => {
  const active = VscLogic.computeLoanDeckState(2, 2);
  assert.equal(active.y, 0);
  assert.equal(active.scale, 1);
  assert.equal(active.opacity, 1);

  const behindOne = VscLogic.computeLoanDeckState(1, 2);
  assert.equal(behindOne.y, -12);
  assert.equal(behindOne.scale, 0.965);
  assert.equal(behindOne.opacity, 0.84);

  const behindFour = VscLogic.computeLoanDeckState(0, 4);
  assert.equal(behindFour.y, -48);
  assert.equal(behindFour.scale, 0.86);
  assert.equal(behindFour.opacity, 0.36);
});
