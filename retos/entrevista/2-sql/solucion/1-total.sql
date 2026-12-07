SELECT p.id
FROM pedidos p
LEFT JOIN lineas l ON l.pedido_id = p.id
GROUP BY p.id, p.total
HAVING p.total <> COALESCE(SUM(l.cantidad * l.precio_unitario), 0);
