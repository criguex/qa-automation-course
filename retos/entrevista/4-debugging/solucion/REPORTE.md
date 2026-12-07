# Reporte de bug

## Título
El cotizador recomienda una transportadora que no es la más barata cuando los precios cruzan los $10.000

## Entorno
Chromium 153.0.8010.12 (el de Playwright 1.63.0) en macOS 26, Node 26.8.1, app servida con `node 4-debugging/servidor.mjs`, archivo `app/envio.js` del commit del reto.

## Pasos para reproducir
1. Correr `node 4-debugging/servidor.mjs` y abrir http://127.0.0.1:4320
2. Escribir 5 en «Peso (kg)» y elegir «Medellín».
3. Pulsar «Cotizar».

## Resultado esperado
«Más barata: Cóndor ($9.000)», porque las opciones son Andes $9.500, Rápido $10.500 y Cóndor $9.000.

## Resultado observado
«Más barata: Rápido ($10.500)». La lista muestra los tres precios bien; solo la recomendación está mal. Con 4 kg a Medellín la recomendación sí es correcta (Cóndor $8.500).

## Evidencia
Punto de interrupción en `masBarata` (DevTools → Sources → `envio.js`, línea 17): `opciones` trae `[9500, 10500, 9000]` y `precios` queda `[10500, 9000, 9500]`. En la consola: `[9500, 10500, 9000].sort()` devuelve `[10500, 9000, 9500]`. También falla con Bogotá 6 kg (recomienda Andes $10.400 y Cóndor cuesta $9.600) y Cali 5 kg (Rápido $10.000 frente a Andes $9.500).

## Causa raíz
`app/envio.js`, función `masBarata`, línea 16: `opciones.map((o) => o.precio).sort()` ordena sin comparador. `Array.prototype.sort` sin comparador convierte los números a texto y los ordena como cadenas, así que "10500" queda antes de "9000" porque "1" < "9". Por eso solo falla cuando en la misma cotización hay precios de 4 y de 5 dígitos, es decir, cuando unos quedan por debajo de $10.000 y otros por encima; con pesos bajos todos tienen 4 dígitos y el orden de texto coincide con el numérico.

## Severidad
Alta: el cliente paga más de lo que se le promete como «más barata» y no hay error visible; afecta cualquier ciudad con paquetes de 5 kg o más.

## Corrección propuesta
Ordenar como números: `.sort((a, b) => a - b)`. La función sigue usando `find`, así que en un empate gana la primera de la lista, como antes. La prueba `regresion.test.mjs` falla con el código original y pasa con el arreglo: cubre Medellín 5 kg, precios con distinta cantidad de dígitos y el empate.
