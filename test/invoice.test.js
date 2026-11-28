var test = require('node:test');
var assert = require('node:assert/strict');
var invoice = require('../lib/invoice');

function order(items, coupon, totals) {
  return {
    id: 1002,
    items: items,
    coupon: coupon,
    subtotal: totals.subtotal,
    discount: totals.discount,
    tax: totals.tax,
    total: totals.total
  };
}

test('invoice uses each order line HSN tax rate and matches the checkout total', function () {
  var figures = invoice.computeInvoiceFigures(order([
    { id: 1, sku: 'GRN-001', name: 'Rice', hsn: '1006', price: 640, qty: 1 },
    { id: 4, sku: 'OIL-001', name: 'Sunflower Oil', hsn: '1512', price: 190, qty: 2 }
  ], 'SAVE10', { subtotal: 1020, discount: 102, tax: 45.9, total: 963.9 }));

  assert.equal(figures.tax, 45.9);
  assert.equal(figures.total, 963.9);
});

test('invoice applies the SAVE10 cap and matches the checkout total', function () {
  var figures = invoice.computeInvoiceFigures(order([
    { id: 5, sku: 'OIL-002', name: 'Groundnut Oil', hsn: '1508', price: 1120, qty: 2 }
  ], 'SAVE10', { subtotal: 2240, discount: 150, tax: 104.5, total: 2194.5 }));

  assert.equal(figures.discount, 150);
  assert.equal(figures.total, 2194.5);
});

test('renders an invoice using the shop configuration', function () {
  var html = invoice.render(order([
    { name: 'Rice', hsn: '1006', price: 640, qty: 1 }
  ], '', { subtotal: 640, discount: 0, tax: 32, total: 672 }));
  assert.match(html, /Corner Shop Kirana/);
  assert.match(html, /672\.00/);
});
