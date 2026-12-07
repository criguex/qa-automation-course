import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cotizar, masBarata } from './envio.js';

test('Medellín 5 kg recomienda Cóndor a $9.000, no Rápido a $10.500', () => {
  const elegida = masBarata(cotizar(5, 'Medellín'));
  assert.equal(elegida.transportadora, 'Cóndor');
  assert.equal(elegida.precio, 9000);
});

test('compara precios como números cuando tienen distinta cantidad de dígitos', () => {
  const opciones = [
    { transportadora: 'A', precio: 10000 },
    { transportadora: 'B', precio: 9999 },
    { transportadora: 'C', precio: 100000 },
  ];
  assert.equal(masBarata(opciones), opciones[1]);
});

test('en empate gana la primera de la lista', () => {
  const opciones = [
    { transportadora: 'A', precio: 12000 },
    { transportadora: 'B', precio: 9000 },
    { transportadora: 'C', precio: 9000 },
  ];
  assert.equal(masBarata(opciones), opciones[1]);
});
