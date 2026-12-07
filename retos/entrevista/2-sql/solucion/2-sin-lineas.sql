SELECT p.id
FROM pedidos p
WHERE p.estado <> 'cancelado'
  AND NOT EXISTS (SELECT 1 FROM lineas l WHERE l.pedido_id = p.id);
