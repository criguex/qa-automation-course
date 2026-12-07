[English](README.md) · **Español**

# Reto 2 · SQL a mano: consultas que son aserciones

**Tiempo:** 45 minutos. **Entregas:** cinco archivos en `mi-solucion/`: `1-total.sql`, `2-sin-lineas.sql`, `3-pagos.sql`, `4-emails.sql` y `5-fechas.sql`.

## El encargo

> Soy el PM de pagos de Tostadero. Migramos los pedidos a una base nueva y antes de apagar la vieja quiero cinco chequeos de integridad que podamos correr cada noche. Cada chequeo es una consulta: si devuelve filas, esas filas son el problema; si devuelve cero filas, todo bien.

El esquema está en `esquema.sql` y los datos de ejemplo en `semilla.sql` (SQLite). Montos en pesos enteros; fechas como texto `AAAA-MM-DD`. Estados de un pedido: `pendiente`, `pagado`, `entregado`, `cancelado`.

| Archivo | Regla | Devuelve |
|---|---|---|
| `1-total.sql` | El `total` de cada pedido es igual a la suma de `cantidad × precio_unitario` de sus líneas. Un pedido sin líneas debe tener total 0. | el `id` de cada pedido que la rompe |
| `2-sin-lineas.sql` | Todo pedido que **no** está `cancelado` tiene al menos una línea. | el `id` de cada pedido que la rompe |
| `3-pagos.sql` | En los pedidos `pagado` o `entregado`, la **suma** de sus pagos es exactamente igual al total. Un pedido así sin ningún pago la rompe. Un pedido puede pagarse en varias cuotas. | el `id` de cada pedido que la rompe |
| `4-emails.sql` | Ningún email se repite entre clientes, sin distinguir mayúsculas ni espacios al inicio o al final. | el `id` de **cada** cliente que comparte email con otro |
| `5-fechas.sql` | Un pedido `entregado` tiene `fecha_entrega`. Ningún pedido tiene `fecha_entrega` anterior a `fecha_pedido` (el mismo día sí vale). | el `id` de cada pedido que la rompe |

Condiciones:

- Cada archivo es **una sola** consulta `SELECT` (o `WITH … SELECT`) de solo lectura.
- La primera columna es el `id` y hay **una fila por registro** que rompe la regla: ni repetidos ni de más.
- Con los datos de `semilla.sql` las cinco consultas devuelven cero filas.

## Cómo correr

```bash
cd retos/entrevista
npm run consultar:2 -- 2-sql/mi-solucion/3-pagos.sql
npm run verificar:2 -- 2-sql/mi-solucion
```

`consultar:2` carga el esquema y la semilla en memoria y te muestra las filas. Para probar que tu consulta sí atrapa algo, copia la semilla, rompe un dato a propósito y mira que aparezca.

## Cómo se evalúa

El verificador corre las cinco consultas sobre los datos limpios y sobre 12 escenarios ocultos. Cada escenario parte de la semilla y cambia algo: a veces rompe una regla (o dos a la vez) y a veces agrega datos raros pero válidos, que ninguna consulta debe marcar. Se compara la lista exacta de ids que devuelve cada consulta con la esperada.

El control de `control-malo/` trae consultas que parecen correctas y devuelven cero filas con la semilla, pero usan `JOIN` donde puede faltar el otro lado, comparan emails sin normalizar y olvidan el `NULL`: el verificador lo deja en el nivel 2.

## Rúbrica

| Nivel | Qué se ve |
|---|---|
| 1 · No cumple | Falta alguna consulta, no es de solo lectura, da error o marca filas con los datos limpios. |
| 2 · En camino | Cero filas con los datos limpios, pero algún escenario oculto devuelve ids de menos o de más. |
| 3 · Aprobado | Los 13 escenarios × 5 reglas con los ids exactos. |
| 4 · Sobresaliente | Además, cada consulta tiene arriba una línea `-- cubre: …` que dice qué caso borde atiende (pedido sin líneas, `NULL`, cuotas, mayúsculas, mismo día). |
