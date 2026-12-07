SELECT p.id
FROM pedidos p
JOIN lineas l ON l.pedido_id = p.id
GROUP BY p.id, p.total
HAVING p.total <> SUM(l.cantidad * l.precio_unitario);
