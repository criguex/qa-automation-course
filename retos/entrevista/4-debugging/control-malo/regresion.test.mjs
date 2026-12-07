import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cotizar, masBarata } from './envio.js';

test('Medellín 5 kg recomienda Cóndor', () => {
  assert.equal(masBarata(cotizar(5, 'Medellín')).transportadora, 'Cóndor');
});
