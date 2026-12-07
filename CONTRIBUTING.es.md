[Read in English](CONTRIBUTING.md)

# Cómo contribuir

Gracias por querer mejorar el curso. Esta guía explica cómo está armado el repo, cómo agregar un módulo con su quiz en los dos idiomas, cómo revisar tu cambio y cuáles son las reglas del contenido.

## Cómo está armado el curso

Es un sitio estático, sin build y sin backend. GitHub Pages sirve la raíz del repo tal cual.

| Ruta | Qué tiene |
|---|---|
| [`course.json`](course.json) | Lo que no depende del idioma: orden de los módulos, `id`, nivel (`track`: `n1`–`n4` o `cap`), ícono, estrellas, semanas y enlaces de los recursos (`res`). También `qn` (preguntas por quiz, 8) y `qpass` (proporción para aprobar). |
| [`i18n/es/`](i18n/es/) e [`i18n/en/`](i18n/en/) | Todos los textos. Las dos carpetas tienen los mismos archivos y las mismas claves. |
| `i18n/*/modules-*.json` | Un objeto por `id` de módulo: `title`, `hours`, `mentor`, `kid`, `obj`, `pre`, `theory`, `res`, `hands`, `crit`, `deliver`, `mut` y una rúbrica (`top` para la genérica, o `rubm` con filas `{ "row", "levels": [4 textos] }`). |
| `i18n/*/quiz-*.json` | Un banco por `id` de módulo: una lista de `{ "q", "o": [opciones], "a": índice de la opción correcta, "why" }`. |
| `i18n/*/exam.json` | El examen final, con el mismo formato, bajo la clave `final`. |
| `i18n/*/glossary.json` | Una lista de `{ "term", "def" }`. |
| `i18n/*/pages.json` | La portada y la página [Cómo te evalúas](evaluacion.html). |
| `i18n/*/ui.json` | Los textos de la interfaz. |
| [`app.js`](app.js) / [`i18n.js`](i18n.js) | `app.js` dibuja el curso; `i18n.js` carga los textos y usa el español cuando un texto en inglés está vacío. |
| [`juego/`](juego/) | Cazabichos, el juego para niños. `node juego/prueba.mjs` revisa la lógica del juego. |
| [`videos/`](videos/README.md) | Guiones, escenas, datos de los gráficos y salidas reales de los videos. Las reglas están en [`videos/VIDEO-KIT.md`](videos/VIDEO-KIT.md). |
| [`scripts/check-course.mjs`](scripts/check-course.mjs) | El verificador. |

## Agregar un módulo

1. **`course.json`:** agrega una entrada en `modules`, en el lugar de la ruta donde va, con un `id` nuevo (por ejemplo `m33`), su `track`, `icon`, `level`, `weeks` y un elemento de `res` por cada recurso.
2. **Textos en español:** en uno de los archivos `i18n/es/modules-*.json`, agrega un objeto con el mismo `id` y todos los campos de arriba. `res` lleva exactamente tantos elementos `{ "label", "type" }` como tiene ese módulo en `course.json`.
3. **Textos en inglés:** el mismo objeto, con las mismas claves y la misma cantidad de elementos en cada lista, en el archivo de `i18n/en/` que se llama igual. Adapta el texto para que suene natural en inglés; no lo dejes vacío.
4. **Quiz en los dos idiomas:** en `i18n/es/quiz-*.json`, agrega un banco con el mismo `id` y al menos 8 preguntas. Cada `why` explica por qué la opción correcta lo es. En `i18n/en/quiz-*.json`, las mismas preguntas en el mismo orden, con el mismo número de opciones y el mismo `a`.
5. **Glosario:** si el módulo trae términos nuevos, agrégalos a los dos `glossary.json` en la misma posición, para que las dos listas tengan el mismo largo.
6. **¿Un archivo nuevo?** El verificador lee todos los `.json` de la carpeta, pero el sitio no: agrega el nombre a `FILES` en `app.js` y a la línea `Object.assign` que junta los módulos o los quizzes.
7. Corre el verificador y abre el sitio en local (abajo).

## Revisar tu cambio

```bash
python3 -m http.server 8080        # abre http://localhost:8080
node scripts/check-course.mjs      # debe terminar con código de salida 0
```

Hoy imprime:

```
35 modules · 4 levels + final project
429 quiz questions · 0 problems
en: 4285/4285 texts translated (100%)
```

Comprueba que cada módulo tenga todos sus campos y una rúbrica, que cada banco de quiz tenga al menos `qn` preguntas, que cada respuesta apunte a una opción que existe, que `i18n/es` e `i18n/en` tengan los mismos archivos, claves y tamaños de lista, y que cada pregunta en inglés conserve el número de opciones y la respuesta correcta de la de español. Cada problema sale en una línea que empieza con `✗`, y el código de salida es 1.

**El control que debe fallar.** Antes de confiar en un verde, mira al verificador atrapar un error sembrado. En cualquier pregunta de un archivo `i18n/es/quiz-*.json`, cambia `"a"` por `9`, corre el verificador y confirma que sale con código 1 e imprime `3 problems`: la respuesta en español está fuera de rango (`✗ es <id>[<n>]: answer index out of range`) y la pregunta en inglés ya no coincide con la de español (dos líneas más). Si siembras el mismo `9` también en el archivo en inglés, imprime `2 problems`, uno por idioma. Después deshaz el cambio con `git checkout -- i18n/` y córrelo otra vez hasta ver `0 problems`. Si el error sembrado no lo hace fallar, el verificador está dañado: repórtalo antes que nada.

## Cómo se despliega

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) corre con cada push a `main` (y a mano con `workflow_dispatch`). Ejecuta `node scripts/check-course.mjs` y, solo si termina en 0, publica la raíz del repo en GitHub Pages. Un quiz dañado nunca llega al sitio. Trabaja en una rama y abre un pull request contra `main`.

## Reglas del contenido

- **Solo evidencia real.** Cada número, resultado, versión o comando de un módulo sale de algo que se puede señalar: un repo público con su commit, una documentación oficial o una corrida que grabaste. Anota la fecha y las versiones.
- **Corridas grabadas, no inventadas.** Las salidas de terminal en pantalla o en un laboratorio se copian de una corrida real. Si recortaste una, dilo. No escribas la salida que esperas ver.
- **Di cuándo la evidencia no es independiente**, por ejemplo cuando la misma persona hizo la prueba y el sistema, o cuando un asistente de IA corrió algo bajo tu dirección.
- **Nada de material de terceros copiado.** Enlázalo y explícalo con tus palabras. Las citas cortas van con su fuente.
- **Nada de datos privados:** ni claves, ni nombres de clientes, ni procesos internos de ninguna empresa.
- **Los dos idiomas en el mismo cambio.** Un texto en español sin su versión en inglés (o al revés) no está terminado.
- Palabras sencillas, con cada término nuevo definido la primera vez que aparece. Español de Colombia.
- Los commits siguen [Conventional Commits](https://www.conventionalcommits.org/) (`feat(curso): …`, `fix(contenido): …`, `docs: …`).

## Licencia

Al contribuir aceptas que tu código se publique bajo [MIT](LICENSE) y tu contenido del curso bajo [CC BY 4.0](LICENSE-CONTENT), igual que el resto del repo.
