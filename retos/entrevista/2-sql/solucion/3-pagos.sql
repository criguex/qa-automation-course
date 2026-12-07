SELECT p.id
FROM pedidos p
LEFT JOIN pagos g ON g.pedido_id = p.id
WHERE p.estado IN ('pagado', 'entregado')
GROUP BY p.id, p.total
HAVING COALESCE(SUM(g.monto), 0) <> p.total;
