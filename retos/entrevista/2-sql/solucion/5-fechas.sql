SELECT id
FROM pedidos
WHERE (estado = 'entregado' AND fecha_entrega IS NULL)
   OR fecha_entrega < fecha_pedido;
