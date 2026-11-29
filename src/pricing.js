'use strict';

/**
 * Apply a percentage discount to a price.
 * @param {number} price - original price, must be >= 0
 * @param {number} percent - discount between 0 and 100
 * @returns {number} discounted price rounded to 2 decimals
 */
function applyDiscount(price, percent) {
  if (price < 0) throw new RangeError('price must be >= 0');
  if (percent < 0 || percent > 100) throw new RangeError('percent must be 0-100');
  const discount = (price * percent) / 100;
  return Math.round((price - discount) * 100) / 100;
}

/**
 * Calculate the order total including tax.
 * @param {{price: number, quantity: number}[]} items
 * @param {number} taxRate - e.g. 0.18 for 18%
 * @returns {number} total rounded to 2 decimals
 */
function calculateTotal(items, taxRate) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return Math.round(subtotal * (1 + taxRate) * 100) / 100;
}

module.exports = { applyDiscount, calculateTotal };
