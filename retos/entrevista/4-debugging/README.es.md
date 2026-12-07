[English](README.md) · **Español**

# Reto 4 · Debugging hasta la causa raíz y reporte de bug

**Tiempo:** 45 minutos. **Entregas en `mi-solucion/`:**

- `REPORTE.md`: el reporte, con la plantilla `plantilla-reporte.md` (o `plantilla-reporte.en.md` si lo escribes en inglés);
- `envio.js`: una copia de `app/envio.js` con tu arreglo;
- `regresion.test.mjs`: una prueba con `node:test` que importa `./envio.js` y protege el arreglo.

## El encargo

> Soy el PM de logística. Soporte nos escaló esto: «Un cliente de Medellín cotizó un paquete de 5 kg y el cotizador le marcó Rápido como la más barata a $10.500, pero en la misma lista Cóndor salía a $9.000. Con otros pesos no le pasa». Necesito saber qué está pasando, desde cuándo puede pasar y qué tan grave es, con un reporte que el equipo de desarrollo pueda tomar sin preguntarte nada. Si encuentras el arreglo, mejor, pero sin cambiar las tarifas.

La app está en `app/`: `index.html` es la página y `envio.js` tiene la lógica (`cotizar` y `masBarata`). Regla de negocio: la recomendada es la opción de menor precio; si dos empatan, gana la que aparece primero en la lista.

## Cómo correr

```bash
cd retos/entrevista
node 4-debugging/servidor.mjs
```

Abre http://127.0.0.1:4320 en Chrome y usa las DevTools (Sources → `envio.js`, puntos de interrupción, consola). Cuando tengas la entrega:

```bash
npm run verificar:4 -- 4-debugging/mi-solucion
```

## Cómo se evalúa

1. **El reporte:** las 9 secciones de la plantilla llenas; al menos 2 pasos numerados; la causa raíz nombra el archivo, la función y el mecanismo de la falla; la severidad es crítica, alta, media o baja.
2. **El arreglo:** pruebas ocultas comparan tu `masBarata` con la regla en 120 cotizaciones (3 ciudades × 40 pesos) y en 10 listas armadas a mano, con empates incluidos. Además, `cotizar` tiene que devolver exactamente lo mismo que antes.
3. **La prueba de regresión:** se corre dos veces, contra el `envio.js` original (debe fallar) y contra tu arreglo (debe pasar). Una prueba que pasa con el código roto no protege nada.

El control de `control-malo/` «arregla» el caso de Medellín con un `if` para el precio de $10.500, trae una prueba que solo cubre ese caso y un reporte sin causa raíz: pasa la prueba obvia y el verificador lo deja en el nivel 1.

## Rúbrica

| Nivel | Qué se ve |
|---|---|
| 1 · No cumple | Arregla el síntoma (un `if` para el caso reportado) y el reporte no llega a la causa raíz, o falta algún archivo. |
| 2 · En camino | El reporte llega a la causa raíz pero el arreglo falla un caso oculto o la prueba de regresión no falla con el código original; o al revés. |
| 3 · Aprobado | Reporte completo con la causa raíz, arreglo que pasa todas las pruebas ocultas y prueba de regresión que falla con el original y pasa con el arreglo. |
| 4 · Sobresaliente | Además, el reporte explica por qué solo falla con algunos pesos y ciudades, da otro caso que falla en otra ciudad y trae la evidencia del depurador (valores de las variables en el punto de interrupción). |
