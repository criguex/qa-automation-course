# Guion · Módulo 05 · Parte 2 · Abrir el vault y romperlo a propósito

> Voz: Cristian Guerra (voz clonada). Español de Colombia, tuteo. Marcas de tiempo calculadas a 150 palabras por minuto: cada escena dura ceil(palabras / 2,5) + 2 segundos, más las pausas. Cuando exista la voz se recalculan con renderer/retime.py. Evidencia: fuentes.md.

## Del cuaderno a la terminal

[00:00] → E01
En la parte uno vimos que la IA sin contexto es un becario brillante con amnesia. Vimos las tres capas de contexto y los hooks, las reglas que pasan solas. Hoy toca ponerlo a prueba.

Soy Cristian Guerra, hago QA desde Medellín, y este es el módulo cinco, parte dos: manos a la obra. Vamos a abrir el vault de un laboratorio real, a ver un hook bloquear un push, a comprobar que un repositorio no guarda llaves y a borrar una nota a propósito para ver si la prueba lo nota. Abre la terminal conmigo.

## Preparar el laboratorio

[00:36] → E02
El laboratorio vive en mi repositorio war-paradigm, en el experimento tres: second brain, segundo cerebro. Lo clono, o sea, descargo una copia con todo su historial, y la fijo en un commit, una foto exacta del proyecto. Así lo que ves aquí se puede repetir aunque mañana el repositorio cambie.

Todos los comandos quedan en un script, capturas.sh, que guarda cada salida junto al video. Trabajo en una carpeta temporal: si rompo algo, rompo la copia, no el original. Para seguirme solo necesitas Node veinte o más y Git.

## Catorce notas, cinco carpetas

[01:17] → E03
Entro a la carpeta del experimento y listo el vault con ls. Arriba hay dos notas que la IA lee antes que nada: READ FIRST y Golden rules, las reglas de oro. Y cinco carpetas, una por cada parte del bucle: proceso de QA, flujos de trabajo, conocimiento, sesiones y plantillas.

Después cuento los archivos Markdown con find. Son catorce notas. No son muchas, y así está bien: la estructura le gana al volumen. Carpetas pequeñas y predecibles dejan que la IA encuentre la nota correcta cada vez. Si tienes Obsidian, abre esta carpeta como vault y vas a ver las mismas notas.

## Tres reglas de oro

[02:02] → E04
Ahora busco con grep tres de las nueve reglas de oro. No son sugerencias: la IA las sigue en cada tarea.

La cuatro: do not invent, no inventes. Nada de datos de prueba, roles o códigos de estado que no estén en la carpeta de conocimiento. Si algo falta, se dice y se crea una tarea. La siete: green three times, not once. Verde tres veces, no una. Una prueba que pasó una sola vez es candidata, todavía no es prueba. Y la nueve: cierra la sesión con una nota, para que mañana empiece donde quedó hoy.

## La nota que cierra cada sesión

[02:43] → E05
Esa regla nueve tiene su plantilla, Session note. Una plantilla es un molde: copias la forma y llenas los espacios. Tiene cuatro secciones. Goal, el objetivo en una línea. What happened, qué pasó, con enlaces a las notas que cambiaron. Decisions, lo que decidimos y por qué, porque las decisiones viven en la nota y no en el chat. Y Next, los siguientes pasos, cada uno tan pequeño que quepa en una sesión.

En el vault ya hay una nota real, del veinticuatro de septiembre, con esas cuatro secciones.

## Una nota, una pregunta

[03:21] → E06
Abro la nota Design scenarios with AI, diseñar escenarios con IA. Cada nota responde una sola pregunta y enlaza a las demás. Antes de pedir nada, la IA lee el READ FIRST y las reglas de oro, después la nota del flujo y la matriz de roles, y por último los defectos abiertos, para no volver a descubrirlos. Un defecto es un error del producto que ya está reportado.

El pedido termina con una frase clave: do not invent roles or data, y apunta a la nota de usuarios de prueba. Arriba, la nota trae frontmatter: unas líneas entre guiones con type, status y tags, o sea, tipo, estado y etiquetas.

## De historia de usuario a certificación

[04:05] → E07
Para el reto te piden una nota de HU a certificación. HU es historia de usuario: una necesidad del cliente escrita en pocas líneas. El vault trae un modelo para adaptar, Definition of done for a story. Es una lista de chequeo, y la historia queda certificada cuando todo es cierto.

Escenarios desde los criterios de aceptación, cada uno con su fuente, y los requisitos obligatorios cubiertos. Un escenario con 403, prohibido, por cada acción protegida, y los casos de frontera. El flujo dorado, el camino principal, en verde, y los mutantes muertos o reportados. Verde tres veces seguidas, con evidencia adjunta. Y la nota de sesión escrita, con la plantilla que acabamos de ver.

## Sin llaves en el historial

[04:54] → E08
En la parte uno dijimos que en el CLAUDE.md nunca van secretos. Eso también se comprueba. En mi repositorio playwright-jev, la fila doce de la lista de terminado se llama No secrets. Busca algo con la forma de una llave de Vercel AI Gateway, un servicio para usar modelos de IA.

Corro git grep con ese patrón. No imprime nada, y su código de salida es uno: en git grep, uno quiere decir que no encontró nada. Después recorro todo el historial con git log y cuento coincidencias: cero. Ninguna llave llegó a Git, y la fila doce quedó comprobada con comandos.

## El hook, en acción

[05:36] → E09
Vuelvo al laboratorio y corro npm run demo. El demo le manda al hook el mismo mensaje que le mandaría Claude Code: el comando que la IA quiere ejecutar, en JSON, un texto ordenado con nombres y valores.

Mira el resultado. Un push a main: bloqueado, código dos. Un push forzado a main: bloqueado. Un comando encadenado que termina en un push a master: bloqueado también. Y el mensaje le dice a la IA qué hacer: subir una rama de feature, una rama de trabajo aparte, y abrir un pull request. En cambio, el push a una rama de feature pasa con cero, y traer cambios de main con pull también. Ojo: no es infalible. El README reconoce límites, como una rama escondida en una variable; el respaldo de verdad es proteger main en el servidor.

## Las cinco pruebas del vault

[06:33] → E10
Ahora corro npm test. Son cuarenta y cinco pruebas: cuarenta del hook y cinco del vault. Que existan las dos notas de entrada. Que existan las cinco carpetas del bucle. Que cada enlace con dobles corchetes lleve a una nota que existe. Que cada nota tenga frontmatter con un tipo. Y que ninguna sea una isla: cada nota enlaza a otra o recibe un enlace. Resultado: pasan las cuarenta y cinco.

Un detalle del código: los enlaces se buscan por nombre de nota, sin importar la carpeta, como hace Obsidian. Mover una nota no rompe nada; renombrarla o borrarla, sí.

## La mutación: borrar una nota

[07:13] → E11
Llegó la mutación. Una mutación es un cambio pequeño hecho a propósito para ver si las pruebas lo detectan. Voy a borrar una nota enlazada: Test data - users, la de usuarios de prueba.

Primero busco con grep quién la enlaza: seis notas. El READ FIRST, la estrategia de pruebas, la nota de diseño con IA, el defecto abierto, el flujo dorado y la plantilla de flujos. Ahora escribo la predicción, antes de correr: la prueba de enlaces debe fallar y listar esas seis. Escogí esta nota porque es la que impide que la IA invente usuarios.

## Seis enlaces rotos, mutante atrapado

[07:51] → E12
Muevo la nota fuera del vault y corro npm test. Cuarenta y cinco pruebas: cuarenta y cuatro pasan y una falla, la de cada enlace lleva a una nota. El mensaje trae la lista exacta: el READ FIRST apunta a Test data - users, la estrategia también, y así hasta completar las seis. Predicción cumplida: el mutante quedó atrapado. En inglés decimos KILLED.

Luego devuelvo la nota a su carpeta y corro otra vez: pasan las cuarenta y cinco. Restaurar también es parte del experimento. Si dejo la copia rota, el próximo fallo podría ser culpa mía.

## Enlace pendiente o enlace roto

[08:32] → E13
Te dejo un matiz para pensar. En el banco de preguntas del curso hay una que dice que un enlace a una nota que todavía no existe no siempre es un error. Mientras escribes, es un marcador de trabajo pendiente. El grafo de Obsidian, el dibujo de todas tus notas y sus hilos, te muestra esos huecos.

¿Entonces la prueba del laboratorio exagera? No. Una plantilla que publicas, la que una IA va a leer como fuente de verdad, no puede tener hilos que no llevan a ningún lado. Decide en tu proyecto dónde está esa línea y déjala escrita en las reglas.

## Tu CLAUDE.md, la forma

[09:07] → E14
Con todo esto, escribe el CLAUDE.md de tu repositorio del curso. Te muestro la forma: es un ejemplo, no un archivo de ningún repositorio. Una sección de comandos frecuentes, como npm ci y npx playwright test. Una de convenciones: commits con formato y una rama por cambio. Una de lo prohibido: nada de push a main, nada de inventar datos y nunca subir el archivo .env, donde suelen vivir las llaves. Y un enlace al READ FIRST para todo lo demás. Corto, y sin un solo secreto.

## El reto y cómo se evalúa

[09:45] → E15
Tu entrega es tu vault base más ese CLAUDE.md. El vault lleva reglas del proyecto, un glosario y la nota de HU a certificación. Un glosario es una tabla de palabras difíciles con lo que significan en tu proyecto.

Hay tres criterios que se verifican. El vault tiene una nota de entrada que enlaza a las demás. Ninguna nota queda aislada y ningún enlace apunta a una nota que no existe. Y el CLAUDE.md no tiene secretos.

La rúbrica va de uno a cuatro. Uno: falta la entrega o no funciona. Dos: funciona, pero falla un criterio. Tres: cumple todo, aprobado. Cuatro: además, una prueba rompe el build, la construcción automática, si hay un enlace roto o una nota aislada. Apruebas con el reto en nivel tres y el quiz con seis de ocho.

## Pausa y responde

[10:41] → E16
Tres preguntas. Pausa el video si necesitas más tiempo.

Uno. ¿Dónde viven las reglas del proyecto: en la memoria de la IA, en el CLAUDE.md o en una nota suelta?
[pausa 5 s]
La respuesta: en el CLAUDE.md. La memoria guarda datos sobre ti, y el vault, lo que sabe el equipo.

Dos. Quieres que algo pase siempre que ocurra otra cosa. ¿Es una nota recordatorio, pedírselo a la IA cada vez o un hook?
[pausa 5 s]
Exacto, un hook. Lo que debe pasar solo se configura; lo que depende de la memoria, falla.

Tres. ¿Qué no debe ir jamás en el CLAUDE.md: los comandos frecuentes, las convenciones o los tokens y contraseñas?
[pausa 5 s]
Nunca los tokens ni las contraseñas. El CLAUDE.md viaja con el repositorio, y lo lee cualquiera que lo tenga.

## Lo que hiciste hoy y lo que sigue

[11:48] → E17
Hoy abriste un vault real de catorce notas, viste un hook bloquear un push a main, comprobaste que un repositorio no guarda llaves y borraste una nota a propósito. La prueba la atrapó, y al devolverla todo volvió a verde.

En el siguiente módulo vamos con TypeScript para QA: tipos, async y await, y lo que el compilador no ve. Si quieres seguir el curso conmigo, suscríbete y activa la campanita. Deja tus dudas en los comentarios, y si tu salida sale distinta, cuéntame qué comando corriste. Un abrazo grande desde Medellín. Nos vemos en la próxima.
