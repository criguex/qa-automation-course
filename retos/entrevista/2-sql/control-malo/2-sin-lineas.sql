SELECT p.id
FROM pedidos p
LEFT JOIN lineas l ON l.pedido_id = p.id
WHERE l.id IS NULL AND p.estado <> 'cancelado';
