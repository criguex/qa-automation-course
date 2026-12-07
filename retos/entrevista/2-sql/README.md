**English** · [Español](README.es.md)

# Challenge 2 · SQL by hand: queries that are assertions

**Time:** 45 minutes. **You deliver:** five files in `mi-solucion/`: `1-total.sql`, `2-sin-lineas.sql`, `3-pagos.sql`, `4-emails.sql` and `5-fechas.sql`.

## The request

> I am the payments PM at Tostadero. We migrated orders to a new database and before switching the old one off I want five integrity checks we can run every night. Each check is a query: if it returns rows, those rows are the problem; if it returns zero rows, all good.

The schema is in `esquema.sql` and the sample data in `semilla.sql` (SQLite). Names are in Spanish: `clientes` (customers), `pedidos` (orders), `lineas` (order lines: `producto`, `cantidad`, `precio_unitario`), `pagos` (payments: `monto` = amount). Amounts are whole pesos; dates are `YYYY-MM-DD` text. Order states: `pendiente` (pending), `pagado` (paid), `entregado` (delivered), `cancelado` (cancelled).

| File | Rule | Returns |
|---|---|---|
| `1-total.sql` | Each order's `total` equals the sum of `cantidad × precio_unitario` over its lines. An order with no lines must have total 0. | the `id` of each order that breaks it |
| `2-sin-lineas.sql` | Every order that is **not** `cancelado` has at least one line. | the `id` of each order that breaks it |
| `3-pagos.sql` | For `pagado` or `entregado` orders, the **sum** of their payments is exactly the total. Such an order with no payment at all breaks it. An order may be paid in several installments. | the `id` of each order that breaks it |
| `4-emails.sql` | No email repeats across customers, ignoring case and leading or trailing spaces. | the `id` of **every** customer who shares an email with another |
| `5-fechas.sql` | An `entregado` order has a `fecha_entrega` (delivery date). No order has a `fecha_entrega` before its `fecha_pedido` (order date); the same day is fine. | the `id` of each order that breaks it |

Conditions:

- Each file is **one** read-only `SELECT` (or `WITH … SELECT`) query.
- The first column is the `id` and there is **one row per record** that breaks the rule: no duplicates, no extras.
- With the `semilla.sql` data all five queries return zero rows.

## How to run

```bash
cd retos/entrevista
npm run consultar:2 -- 2-sql/mi-solucion/3-pagos.sql
npm run verificar:2 -- 2-sql/mi-solucion
```

`consultar:2` loads the schema and seed in memory and shows you the rows. To prove your query does catch something, copy the seed, break a row on purpose and check that it shows up.

## How it is graded

The verifier runs the five queries on the clean data and on 12 hidden scenarios. Each scenario starts from the seed and changes something: sometimes it breaks a rule (or two at once) and sometimes it adds odd but valid data that no query should flag. The exact list of ids each query returns is compared with the expected one.

The control in `control-malo/` has queries that look right and return zero rows on the seed, but use `JOIN` where the other side can be missing, compare emails without normalizing them and forget `NULL`: the verifier leaves it at level 2.

## Rubric

| Level | What it looks like |
|---|---|
| 1 · Not met | A query is missing, is not read-only, errors out, or flags rows on the clean data. |
| 2 · On the way | Zero rows on the clean data, but some hidden scenario returns too few or too many ids. |
| 3 · Pass | All 13 scenarios × 5 rules with the exact ids. |
| 4 · Outstanding | Also, each query has a `-- cubre: …` (covers) line on top saying which edge case it handles (order without lines, `NULL`, installments, case, same day). |
