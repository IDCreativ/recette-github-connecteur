const test = require('node:test');
const assert = require('node:assert');
const { ttc, formatEuros } = require('../index');

test('ttc à 20 %', () => assert.strictEqual(ttc(100), 120));
test('ttc à 5,5 %', () => assert.strictEqual(ttc(100, 0.055), 105.5));
test('format euros', () => assert.strictEqual(formatEuros(12), '12.00 €'));
