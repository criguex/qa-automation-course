**English** · [Español](README.es.md)

# Challenge 1 · Playwright + TypeScript from scratch

**Time:** 45 minutes. **You deliver:** `mi-solucion/tienda.spec.ts` (you may split it into several `*.spec.ts` files inside `mi-solucion/`).

## The request

> Hi. I am the PM at Tostadero, a coffee shop. The new cart ships tomorrow and it has no tests. I need a Playwright suite that warns us if any of these rules breaks. I do not care how many tests you write; I care that if someone breaks a rule tomorrow, the suite turns red.

Cart rules (the app is in `app/` and you do not have to change it). The UI is in Spanish; the exact texts are below.

1. The catalog has three products: **Café molido 250 g** (ground coffee) at $18.000, **Café en grano 500 g** (coffee beans) at $32.000 and **Filtros x100** (filters) at $9.500. Each has an «Agregar» (add) button.
2. When the page opens the cart is empty: «Tu carrito está vacío» (your cart is empty) is shown and the total is **$0**.
3. Adding a product creates a line in the cart. Adding the same product again does **not** create another line: it raises that line's quantity and subtotal.
4. A line's «Quitar» (remove) button removes the **whole** line, whatever its quantity. If the cart becomes empty, «Tu carrito está vacío» comes back.
5. Coupon **CAFE10** takes 10 % off the subtotal (rounded down to the peso). The discount shows in «Descuento» as `-$5.000` and is subtracted from the total.
6. Any other coupon shows «Cupón no válido» (invalid coupon) and changes neither the discount nor the total.
7. Shipping («Envío») costs **$6.000** and is **free** when the amount after the discount is **$50.000 or more**. An empty cart is not charged shipping.
8. Total = subtotal − discount + shipping.

Value format (Colombian pesos): `$` and a dot as thousands separator, no spaces or decimals (`$18.000`, `$0`, `-$1.800`). Free shipping shows as `Gratis`.

### What the dev team left you

| Element | How to find it |
|---|---|
| Add button | `getByRole('button', { name: 'Agregar Café molido 250 g' })` |
| Remove button | `getByRole('button', { name: 'Quitar Café molido 250 g' })` |
| Cart lines | `getByTestId('linea')`; inside, `getByTestId('cantidad')` (quantity) and `getByTestId('subtotal-linea')` |
| Empty cart message | `getByTestId('vacio')` |
| Coupon | `getByLabel('Cupón')` and the «Aplicar» (apply) button |
| Coupon error | `getByRole('alert')` |
| Values | `getByTestId('subtotal')`, `getByTestId('descuento')`, `getByTestId('envio')`, `getByTestId('total')` |

The config (`playwright.config.ts`) already starts the app at `http://127.0.0.1:4310`; in your tests use `page.goto('/')`.

## How to run

```bash
cd retos/entrevista
npm run probar:1
npm run verificar:1 -- 1-playwright/mi-solucion
```

`probar:1` runs your suite against the app. `verificar:1` is the hidden test: run it at the end, as if you were submitting.

## How it is graded

The verifier runs your suite against the correct app (it must pass) and against 7 versions of the app with one rule broken in each (mutants). Every mutant that leaves your suite green is a rule your suite does not protect. It also checks that you do not use `waitForTimeout`, `test.only`, `test.skip` or `test.fixme`.

A suite that only checks that the page loads and that "something" shows up in the cart passes against the correct app and leaves every mutant alive: that is the control in `control-malo/`.

## Rubric

| Level | What it looks like |
|---|---|
| 1 · Not met | No `*.spec.ts`, it does not run, or it fails against the correct app. |
| 2 · On the way | Passes against the correct app, but at least one mutant survives, or it uses `waitForTimeout`, `.only`, `.skip` or `.fixme`. |
| 3 · Pass | Passes against the correct app and kills all 7 mutants, with no forbidden shortcuts. |
| 4 · Outstanding | Also: only role, label or test id locators; every test name states the rule; done in under 35 minutes. |

The verifier suggests up to level 3; level 4 is reviewed by a person.
