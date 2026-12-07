CREATE TABLE clientes (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL,
  email TEXT NOT NULL
);

CREATE TABLE pedidos (
  id INTEGER PRIMARY KEY,
  cliente_id INTEGER NOT NULL REFERENCES clientes(id),
  estado TEXT NOT NULL CHECK (estado IN ('pendiente', 'pagado', 'entregado', 'cancelado')),
  total INTEGER NOT NULL,
  fecha_pedido TEXT NOT NULL,
  fecha_entrega TEXT
);

CREATE TABLE lineas (
  id INTEGER PRIMARY KEY,
  pedido_id INTEGER NOT NULL REFERENCES pedidos(id),
  producto TEXT NOT NULL,
  cantidad INTEGER NOT NULL,
  precio_unitario INTEGER NOT NULL
);

CREATE TABLE pagos (
  id INTEGER PRIMARY KEY,
  pedido_id INTEGER NOT NULL REFERENCES pedidos(id),
  monto INTEGER NOT NULL,
  fecha TEXT NOT NULL
);
