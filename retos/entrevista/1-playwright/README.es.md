[English](README.md) · **Español**

# Reto 1 · Playwright + TypeScript desde cero

**Tiempo:** 45 minutos. **Entregas:** `mi-solucion/tienda.spec.ts` (puedes repartir en varios `*.spec.ts` dentro de `mi-solucion/`).

## El encargo

> Hola. Soy la PM de Tostadero. Mañana sale el carrito nuevo y no tiene pruebas. Necesito una suite de Playwright que nos avise si alguna de estas reglas se rompe. No me importa cuántas pruebas escribas; me importa que si mañana alguien rompe una regla, la suite se ponga roja.

Reglas del carrito (la app está en `app/` y no la tienes que cambiar):

1. El catálogo tiene tres productos: **Café molido 250 g** a $18.000, **Café en grano 500 g** a $32.000 y **Filtros x100** a $9.500. Cada uno tiene un botón «Agregar».
2. Al abrir la página el carrito está vacío: se ve «Tu carrito está vacío» y el total es **$0**.
3. Agregar un producto crea una línea en el carrito. Agregar el mismo producto otra vez **no** crea otra línea: sube la cantidad de esa línea y su subtotal.
4. El botón «Quitar» de una línea la elimina **completa**, sin importar la cantidad. Si el carrito queda vacío, vuelve el mensaje «Tu carrito está vacío».
5. El cupón **CAFE10** descuenta el 10 % del subtotal (redondeado hacia abajo al peso). El descuento se muestra en «Descuento» como `-$5.000` y se resta del total.
6. Cualquier otro cupón muestra «Cupón no válido» y no cambia ni el descuento ni el total.
7. El envío cuesta **$6.000** y es **gratis** cuando el valor después del descuento es de **$50.000 o más**. Con el carrito vacío no se cobra envío.
8. Total = subtotal − descuento + envío.

Formato de los valores: `$` y punto de miles, sin espacios ni decimales (`$18.000`, `$0`, `-$1.800`). El envío gratis se muestra como `Gratis`.

### Lo que te dejó el equipo de desarrollo

| Elemento | Cómo encontrarlo |
|---|---|
| Botón agregar | `getByRole('button', { name: 'Agregar Café molido 250 g' })` |
| Botón quitar | `getByRole('button', { name: 'Quitar Café molido 250 g' })` |
| Líneas del carrito | `getByTestId('linea')`; dentro, `getByTestId('cantidad')` y `getByTestId('subtotal-linea')` |
| Mensaje de carrito vacío | `getByTestId('vacio')` |
| Cupón | `getByLabel('Cupón')` y el botón «Aplicar» |
| Error del cupón | `getByRole('alert')` |
| Valores | `getByTestId('subtotal')`, `getByTestId('descuento')`, `getByTestId('envio')`, `getByTestId('total')` |

La configuración (`playwright.config.ts`) ya levanta la app en `http://127.0.0.1:4310`; en tus pruebas usa `page.goto('/')`.

## Cómo correr

```bash
cd retos/entrevista
npm run probar:1
npm run verificar:1 -- 1-playwright/mi-solucion
```

`probar:1` corre tu suite contra la app. `verificar:1` es la prueba oculta: córrela al final, como si entregaras.

## Cómo se evalúa

El verificador corre tu suite contra la app correcta (debe pasar) y contra 7 versiones de la app con una regla rota cada una (mutantes). Cada mutante que deja tu suite en verde es una regla que tu suite no protege. También revisa que no uses `waitForTimeout`, `test.only`, `test.skip` ni `test.fixme`.

Una suite que solo comprueba que la página carga y que «algo» aparece en el carrito pasa contra la app correcta y deja vivos todos los mutantes: es el control de `control-malo/`.

## Rúbrica

| Nivel | Qué se ve |
|---|---|
| 1 · No cumple | No hay `*.spec.ts`, no corre o falla contra la app correcta. |
| 2 · En camino | Pasa contra la app correcta, pero sobrevive al menos un mutante, o usa `waitForTimeout`, `.only`, `.skip` o `.fixme`. |
| 3 · Aprobado | Pasa contra la app correcta y mata los 7 mutantes, sin atajos prohibidos. |
| 4 · Sobresaliente | Además: solo localizadores por rol, etiqueta o test id; cada prueba tiene un nombre que dice la regla; terminó en menos de 35 minutos. |

El verificador sugiere hasta el nivel 3; el 4 lo revisa una persona.
