[Read in English](VIDEO-KIT.en.md)

# Kit de los videos del curso

Reglas para convertir cada módulo del curso en videos animados. La fuente de cada módulo es este repo: [`course.json`](../course.json) da el orden y el id; los textos están en `i18n/es/modules-*.json` y `i18n/es/quiz-*.json` (y en `i18n/en/` para el guion en inglés). Curso publicado: https://criguex.github.io/qa-automation-course/

## Estado

La producción ya arrancó. Los módulos 01, 02 y 03 están publicados en YouTube ([@criguex](https://www.youtube.com/@criguex)), y el 04 está listo y sale pronto. La lista con enlaces está en [README.md](README.md).

## Formato vigente

- Animado, sin cámara: escenas con la marca y voz en off. Sin persona a cuadro.
- Cada módulo sale en dos videos de unos 10 a 15 minutos: **N** (la idea, explicada con analogías) y **N.1** (manos a la obra). El 01 salió en un solo video, antes de este formato.
- Explicado para que lo entienda cualquiera: una analogía y un gráfico por concepto, muchos gráficos en pantalla, frases cortas y cada término definido la primera vez.
- A unas 150 palabras por minuto, cada parte lleva entre 1.500 y 2.250 palabras de narración.
- Voz sintética de ElevenLabs con acento colombiano. El texto está en primera persona: es la voz de Cristian contando su trabajo.
- Subtítulos propios en español (`.es`), hechos desde el guion, no los automáticos de YouTube.
- Los videos están en español. Cada módulo tiene también su guion completo en inglés, adaptado para que suene natural (no es traducción literal).

## Flujo de producción

1. **Guion ES/EN** desde el módulo del curso, con sus fuentes (`fuentes.md`).
2. **`escenas.json`**: qué se ve en cada bloque del guion.
3. **Render**: voz, gráficos y escenas en un video. El renderizador es una herramienta privada; aquí solo se publican sus entradas (`render/render.json` y `render/salidas/`).
4. **Revisión con fotogramas**: se sacan fotogramas de todo el video y se miran uno por uno (texto cortado, gráficos vacíos, estados con el color equivocado, cifras que no cuadran con `fuentes.md`). Las medidas automáticas no reemplazan esta mirada.
5. **Publicación** en YouTube con `metadata.es.md` y los subtítulos.
6. **Copia al repo público**: guiones, escenas, datos de gráficos y salidas reales se copian a `videos/` de este repo, y se agrega el enlace en [README.md](README.md) y en el README principal.

## Carpeta por video

`NN-<id>/` es el paquete fuente del módulo (NN = posición 01–35 en `course.json`, `<id>` = id del módulo, por ejemplo `m30`). Las dos partes viven en `NN-<id>-p1/` (N) y `NN-<id>-p2/` (N.1).

- `guion.es.md` y `guion.en.md`: la narración completa, en bloques con marca de tiempo `[mm:ss]`. Cada bloque dice qué escena acompaña (`→ E07`).
- `escenas.json`: una lista de escenas `{id, inicio, fin, tipo, visual, texto_pantalla:{es,en}, assets, notas_animacion}`.
  - `tipo` es uno de: `titulo`, `animacion`, `diagrama`, `terminal`, `codigo`, `navegador`, `quiz`, `analogia`, `resumen`.
  - En `terminal` y `codigo`: solo comandos y salidas REALES copiados de los repos o del laboratorio del módulo, con la ruta de donde salen.
- `render/render.json`: datos de los gráficos y las palabras de la narración que activan cada elemento.
- `render/salidas/`: salidas reales de los laboratorios; `capturas.sh` las vuelve a generar.
- `metadata.es.md` y `metadata.en.md`: título (60 caracteres o menos), descripción con capítulos (timestamps), 10 tags, texto de miniatura (4 palabras o menos) y enlaces al módulo del curso y a los repos.
- `fuentes.md`: cada afirmación con datos (números, resultados, versiones) va con su fuente (archivo del repo, sección o URL). Lo que no tiene fuente no entra al guion.

## Estructura

**Parte N (la idea)**

1. **Gancho (0:00–0:45).** Un problema real del módulo: un fallo, un falso verde o un mutante que sobrevive. Nada de "hola, bienvenidos".
2. **Explicado para un niño de 8 años.** La analogía del módulo, animada.
3. **Teoría** en 3 a 5 bloques con diagramas animados.
4. **Cierre:** resumen de 3 ideas y qué se hace en la parte N.1.

**Parte N.1 (manos a la obra)**

1. **Laboratorio paso a paso:** terminal y navegador con los comandos reales del módulo y de los repos públicos.
2. **Mutación WAR de la semana:** romper algo a propósito y ver si las pruebas lo notan.
3. **El reto y cómo se evalúa:** criterios verificables y rúbrica.
4. **Mini-quiz en pantalla:** 3 preguntas del banco del módulo, con pausa.
5. **Cierre:** resumen y el siguiente módulo.

## Marca visual

- Paleta: navy #071B2B, deep #0D2638, panel #123448, grid #214456, mint #55DFBD (bien), coral #FB8176 (falla), gold #FFC56E (ojo), texto #F4F7F5 / #ABC0C8.
- Estados siempre con símbolo + palabra (✓ pasa, ✗ falla, ⚠ ojo).
- Firma en pantalla: `Cristian Guerra · QA · Medellín`.

## Reglas

- No inventar datos, métricas, resultados, clientes ni comandos. Todo sale del módulo, de los repos públicos de Cristian o de la documentación oficial. Las cifras y avisos que ya están en el curso se citan tal cual, por ejemplo: "el CI de qa-eval-lab sin el secreto no evalúa el LLM".
- Cuando una corrida la hizo un asistente de IA bajo dirección de Cristian, el guion lo dice.
- Narración cercana y concreta, sin frases de relleno ni muletillas de IA.
- Nada de claves, datos privados ni detalles internos del renderizador en este repo.
