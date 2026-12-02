'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { applyDiscount, calculateTotal } = require('../src/pricing');

test('applyDiscount: 10% off 200 is 180', () => {
  assert.equal(applyDiscount(200, 10), 180);
});

test('applyDiscount: 0% leaves price unchanged', () => {
  assert.equal(applyDiscount(99.99, 0), 99.99);
});

test('applyDiscount: rejects percent above 100', () => {
  assert.throws(() => applyDiscount(100, 101), RangeError);
});

test('calculateTotal: sums items and adds tax', () => {
  const items = [
    { price: 100, quantity: 2 },
    { price: 50, quantity: 1 },
  ];
  assert.equal(calculateTotal(items, 0.1), 275);
});

test('calculateTotal: empty cart totals 0', () => {
  assert.equal(calculateTotal([], 0.18), 0);
});

test('calculateTotal: totals the sample cart fixture', () => {
  const cart = require('./fixtures/cart.json');
  assert.equal(calculateTotal(cart.items, cart.taxRate), 275);
});
