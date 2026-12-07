const CATALOGO = [
  { id: 'molido', nombre: 'Café molido 250 g', precio: 18000 },
  { id: 'grano', nombre: 'Café en grano 500 g', precio: 32000 },
  { id: 'filtros', nombre: 'Filtros x100', precio: 9500 },
];
const CUPONES = { CAFE10: 0.1 };
const ENVIO = 6000;
const ENVIO_GRATIS_DESDE = 50000;

const carrito = new Map();
let cupon = null;

const $ = (s) => document.querySelector(s);
const pesos = (n) => (n < 0 ? '-$' : '$') + String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

function totales() {
  const subtotal = [...carrito.values()].reduce((s, l) => s + l.precio * l.cantidad, 0);
  const descuento = cupon ? Math.floor(subtotal * CUPONES[cupon]) : 0;
  const neto = subtotal - descuento;
  const envio = subtotal === 0 || neto >= ENVIO_GRATIS_DESDE ? 0 : ENVIO;
  return { subtotal, descuento, envio, total: neto + envio };
}

function agregar(id) {
  const linea = carrito.get(id);
  if (linea) linea.cantidad += 1;
  else carrito.set(id, { ...CATALOGO.find((p) => p.id === id), cantidad: 1 });
  pintar();
}

function quitar(id) {
  carrito.delete(id);
  pintar();
}

function boton(texto, etiqueta, accion) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = texto;
  b.setAttribute('aria-label', etiqueta);
  b.addEventListener('click', accion);
  return b;
}

function span(texto, testid) {
  const s = document.createElement('span');
  s.textContent = texto;
  if (testid) s.dataset.testid = testid;
  return s;
}

function pintar() {
  const lineas = $('#lineas');
  lineas.replaceChildren(...[...carrito.values()].map((l) => {
    const li = document.createElement('li');
    li.dataset.testid = 'linea';
    li.append(span(l.nombre), span(String(l.cantidad), 'cantidad'), span(pesos(l.precio * l.cantidad), 'subtotal-linea'), boton('Quitar', `Quitar ${l.nombre}`, () => quitar(l.id)));
    return li;
  }));
  $('[data-testid="vacio"]').hidden = carrito.size > 0;
  const t = totales();
  $('[data-testid="subtotal"]').textContent = pesos(t.subtotal);
  $('[data-testid="descuento"]').textContent = pesos(-t.descuento);
  $('[data-testid="envio"]').textContent = t.envio ? pesos(t.envio) : 'Gratis';
  $('[data-testid="total"]').textContent = pesos(t.total);
}

$('#catalogo').replaceChildren(...CATALOGO.map((p) => {
  const li = document.createElement('li');
  li.append(span(p.nombre), span(pesos(p.precio)), boton('Agregar', `Agregar ${p.nombre}`, () => agregar(p.id)));
  return li;
}));

$('#form-cupon').addEventListener('submit', (e) => {
  e.preventDefault();
  const codigo = $('#cupon').value.trim();
  if (Object.hasOwn(CUPONES, codigo)) {
    cupon = codigo;
    $('[data-testid="error-cupon"]').textContent = '';
  } else {
    $('[data-testid="error-cupon"]').textContent = 'Cupón no válido';
  }
  pintar();
});

pintar();
