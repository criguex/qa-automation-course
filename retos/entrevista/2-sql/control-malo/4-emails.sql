SELECT MIN(id) AS id
FROM clientes
GROUP BY email
HAVING COUNT(*) > 1;
