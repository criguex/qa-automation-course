SELECT c.id
FROM clientes c
WHERE LOWER(TRIM(c.email)) IN (
  SELECT LOWER(TRIM(email))
  FROM clientes
  GROUP BY LOWER(TRIM(email))
  HAVING COUNT(*) > 1
);
