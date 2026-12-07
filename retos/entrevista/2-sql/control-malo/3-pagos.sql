SELECT p.id
FROM pedidos p
JOIN pagos g ON g.pedido_id = p.id
WHERE p.estado IN ('pagado', 'entregado')
GROUP BY p.id, p.total
HAVING SUM(g.monto) <> p.total;
