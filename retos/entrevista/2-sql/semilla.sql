INSERT INTO clientes (id, nombre, email) VALUES
  (1, 'Ana Restrepo', 'ana@correo.co'),
  (2, 'Luis Gómez', 'luis@correo.co'),
  (3, 'Marta Díaz', 'marta@correo.co'),
  (4, 'Jorge Pérez', 'jorge.perez@correo.co'),
  (5, 'Sofía Ruiz', 'sofia@correo.co');

INSERT INTO pedidos (id, cliente_id, estado, total, fecha_pedido, fecha_entrega) VALUES
  (1, 1, 'entregado', 50000, '2026-11-02', '2026-11-05'),
  (2, 2, 'pagado', 64000, '2026-11-03', NULL),
  (3, 3, 'pendiente', 9500, '2026-11-04', NULL),
  (4, 1, 'cancelado', 0, '2026-11-04', NULL),
  (5, 4, 'entregado', 45500, '2026-11-06', '2026-11-06'),
  (6, 5, 'pagado', 19000, '2026-11-07', NULL),
  (7, 2, 'entregado', 32000, '2026-11-08', '2026-11-10'),
  (8, 3, 'pendiente', 36000, '2026-11-09', NULL);

INSERT INTO lineas (id, pedido_id, producto, cantidad, precio_unitario) VALUES
  (1, 1, 'Café molido 250 g', 1, 18000),
  (2, 1, 'Café en grano 500 g', 1, 32000),
  (3, 2, 'Café en grano 500 g', 2, 32000),
  (4, 3, 'Filtros x100', 1, 9500),
  (5, 5, 'Café molido 250 g', 2, 18000),
  (6, 5, 'Filtros x100', 1, 9500),
  (7, 6, 'Filtros x100', 2, 9500),
  (8, 7, 'Café en grano 500 g', 1, 32000),
  (9, 8, 'Café molido 250 g', 2, 18000);

INSERT INTO pagos (id, pedido_id, monto, fecha) VALUES
  (1, 1, 50000, '2026-11-02'),
  (2, 2, 30000, '2026-11-03'),
  (3, 2, 34000, '2026-11-04'),
  (4, 5, 45500, '2026-11-06'),
  (5, 6, 19000, '2026-11-07'),
  (6, 7, 32000, '2026-11-08');
