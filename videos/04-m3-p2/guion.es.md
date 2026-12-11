# Guion · Módulo 04 · Parte 2 · Comprobar el entorno

> Voz: Cristian Guerra. Español de Colombia. Marcas de tiempo medidas con la voz WbPw2BEKJmkwDvOBt9Z9 (elevenlabs, eleven_multilingual_v2). Evidencia: fuentes.md.

## De la explicación a las comprobaciones

[00:00] → E01
En la parte anterior vimos una cocina, un recibo y una maleta. La cocina era el entorno: herramientas y ajustes para trabajar. El recibo era package-lock.json, con las dependencias resueltas. La maleta era lo que realmente guardábamos y compartíamos con Git.

En jev-ci-triage, una regla para ignorar reportes también alcanzaba código. Hoy voy a comparar esa regla antes y después del arreglo. Luego instalaré las dependencias, esconderé el lockfile y comprobaré qué pasa. También probaremos un comando que apunta a un archivo ausente.

Soy Cristian Guerra. Este es el módulo cuatro, parte dos: comprobar el entorno. Hago QA desde Medellín. Abre la terminal conmigo. Repite cada pregunta y comprueba su respuesta.

## Una receta con edición fija

[00:54] → E02
Preparo un laboratorio temporal. Es una carpeta para experimentar sin tocar tu copia de trabajo. El archivo capturas.sh reúne los comandos y guarda las salidas junto al video.

Primero clono los repositorios públicos: obtengo una copia con su historial. Después fijo la edición con un commit concreto. Ese identificador me permite volver al mismo estado aunque mañana cambie la rama principal. Es guardar la edición exacta de una receta.

Luego experimento en esa copia. Puedo cambiar de versión o retirar un archivo sin alterar el proyecto original. Al terminar, el script elimina los clones temporales y conserva la evidencia.

## Leer las etiquetas de los utensilios

[01:39] → E03
Empiezo por las herramientas. Node es nuestra estufa: ejecuta JavaScript fuera del navegador. Al preguntar node --version obtengo v25.9.0. npm hace el mercado, instala paquetes, y aquí responde 11.12.1. Git conserva el historial; su consulta devuelve 2.50.1, con la identificación de Apple.

Estas son las etiquetas de la máquina usada para capturar el laboratorio. Para elegir qué instalar, revisa la compatibilidad del proyecto y una versión con soporte; no copies estos números como recomendación. LTS significa soporte de largo plazo.

Cuando alguien me dice «en mi equipo funciona», ya tengo preguntas concretas: qué Node usa, qué npm y qué edición del repositorio. Así comparo ambas cocinas.

## Preparar npm ci: seguir el recibo

[02:33] → E04
Estoy en la edición de jev-ci-triage que contiene el arreglo. Para instalar, necesito el recibo: package-lock.json. También compruebo la coherencia con package.json. Si los dos no concuerdan, npm ci se detiene. Es el comedor siguiendo una compra aprobada.

En esta captura añado tres opciones. Ignore scripts omite los scripts del ciclo de instalación. No audit evita la consulta de auditoría. No fund quita el mensaje de financiación. Así puedes repetir el comando.

La instalación trae TypeScript. Es JavaScript con información de tipos. Su compilador se llama tsc y nos servirá para consultar una versión local. Primero preparo la caja; luego miro qué herramienta quedó dentro.

## Instalé las piezas; consulté la herramienta

[03:26] → E05
La instalación terminó bien. La salida dice added 60 packages in 679ms: añadió sesenta paquetes. El tiempo pertenece a esta captura.

Después hago la consulta de tsc con npx y no install. npx ejecuta herramientas de paquetes; esa opción evita obtener una nueva al preguntar. La respuesta es Version 5.9.3. Estoy usando el compilador que quedó disponible en la caja del proyecto.

Separa las dos evidencias: pude instalar y pude consultar una versión. Todavía no he compilado ni ejecutado las pruebas de la aplicación. Leer la etiqueta del destornillador todavía no prueba la mesa.

## Una regla alcanza dos carpetas distintas

[04:12] → E06
Vuelvo al padre del arreglo, la edición anterior. Uso git check-ignore para preguntar qué patrón coincide con cada ruta. La opción verbose, escrita como guion y v, muestra el archivo de reglas y el número de línea. No index permite evaluar el patrón incluso en archivos ya seguidos.

Primero pregunto por el código, src/report/html.ts. Coincide con report/, en la línea cinco de .gitignore. Después pregunto por el reporte generado, report/index.html. Coincide con la misma regla.

Ahí está el problema de la puerta: quería dejar afuera un resultado regenerable, pero también alcanzaba la tarea. Ya tengo una predicción para el arreglo: conservar el filtro del reporte y liberar la carpeta del código.

## El arreglo añade una barra inicial

[05:04] → E07
Ahora leo el diff del arreglo. git diff entre el commit y su padre compara las líneas que cambiaron. El signo menos marca lo que salió; el signo más, lo que entró.

La regla dist/ pasa a /dist/. Y report/ pasa a /report/. Esa barra inicial ancla los patrones en la carpeta donde vive este .gitignore: la raíz del repositorio. Es cambiar el letrero de una puerta para que señale el cuarto correcto.

Detente antes de continuar y predice el resultado. El reporte de la raíz debería seguir ignorado. El archivo dentro de src/report debería dejar de coincidir con esa regla.

## Revisar la puerta y abrir la maleta

[05:46] → E08
Repito la consulta de ignore. El filtro devuelve solamente report/index.html, bajo /report/. El código ya no coincide. Se cumplió nuestra predicción sobre la puerta.

Ahora reviso el contenido con git ls-files src/report. Este comando enumera los archivos seguidos por Git. Aparecen guidance.ts, html.ts y markdown.ts. La tarea está guardada, además de tener permiso para entrar.

Son comprobaciones distintas. Una regla correcta no guarda automáticamente un archivo nuevo. Cuando prepares tu propio cambio, busca ambas respuestas: qué permite el filtro y qué archivos quedaron registrados. Así evitas quedarte con un «ya arreglé .gitignore» mientras la otra máquina sigue recibiendo una carpeta incompleta. Es abrir la maleta después de ajustar la puerta, no confiar solamente en el letrero.

## La mutación: esconder el recibo

[06:47] → E09
Voy a provocar un fallo controlado. Una mutación es un cambio pequeño para comprobar si una verificación detecta el problema. Aquí la pregunta es muy concreta: ¿qué hace npm ci cuando le falta el recibo?

Primero guardo un respaldo de package-lock.json dentro del directorio temporal. Lo muevo; así el archivo deja de estar en la carpeta del proyecto. Después escribo la predicción: la instalación debe fallar porque necesita ese lockfile.

Por último ejecuto el mismo comando que antes. No cambio herramientas ni opciones. Es esconder la llave de una puerta que acababa de abrir. Si modificara varias cosas a la vez, me costaría saber cuál produjo el resultado. Al terminar devolveré el archivo para dejar lista la siguiente comprobación.

## Sin recibo, la instalación se detiene

[07:41] → E10
La salida comienza con EUSAGE, el error de uso de npm. Después explica que npm ci necesita un package-lock.json existente o el archivo equivalente que admite. El recibo falta y el comando se detiene, tal como habíamos predicho.

También miro el código de salida. Es la señal que el programa devuelve cuando termina. Aquí vale uno, fallo. El script comprueba ese valor, además del mensaje, para que el experimento no dependa de que alguien lea la pantalla.

Ya puedo comparar esperado y observado: esperaba un error sin lockfile y obtuve un error sin lockfile. La protección respondió: sin la llave, la puerta no abrió. Ahora falta cerrar el experimento: devolver el recibo y comprobar que la instalación vuelve a funcionar.

## Devolver la llave y probar de nuevo

[08:36] → E11
Devuelvo package-lock.json desde el respaldo. Repito npm ci con las mismas opciones y la instalación vuelve a terminar bien. La salida de esta vuelta dice added 60 packages in 441ms. Recuperé el punto de partida.

Después reviso los cambios con Git. La comparación de package.json y package-lock.json termina correctamente y sin diferencias respecto de la edición elegida. No quedó una modificación escondida para el siguiente experimento.

El ciclo queda completo: recibo presente, instala; recibo ausente, falla; recibo restaurado, instala. Es esconder una llave, comprobar que la puerta no abre y devolverla. Restaurar también forma parte de la prueba. Si dejo el laboratorio roto, el próximo fallo podría ser culpa de mi experimento anterior.

## Otro repositorio: un botón sin destino

[09:34] → E12
Cambio a jev-test-impact. Aquí busco un botón publicado en package.json: bench:history. Un script es un comando guardado con nombre. Este apunta a tsx bench/build-history.ts. tsx ejecuta archivos TypeScript.

Luego busco el destino. La consulta de existencia responde false: ese archivo falta en la edición elegida. Es el botón del ascensor que promete un piso al que no puede llegar.

Durante la instalación apareció un aviso de compatibilidad de Vitest, una herramienta de pruebas, con este Node. Lo dejo registrado. Ahora vamos a ejecutar el script de historial, cuyo archivo ya comprobamos que falta. Mantengo separadas las dos señales para no atribuir un error al primer aviso que encontré. Primero identifico qué comando falla y por qué.

## El comando falla al buscar el archivo

[10:27] → E13
Ejecuto npm run bench:history. npm run busca el script por su nombre y lanza el comando guardado. La salida confirma que intentó ejecutar tsx con bench/build-history.ts.

Después aparece ERR_MODULE_NOT_FOUND: no encontró el módulo. Un módulo es una unidad de código que otra parte intenta cargar. El mensaje identifica el mismo archivo que acabábamos de buscar, y el programa termina con código de salida uno.

Ahora el hallazgo tiene tres piezas: el nombre publicado, el destino ausente y el fallo al ejecutarlo. Puedo explicar exactamente qué ocurrió en esta edición. Para repararlo tendría que investigar qué debía construir ese script. Cambiarlo por otro archivo de nombre parecido sin entender su función sería inventar otro piso para que el botón deje de quejarse.

## Preparar una mejora que se pueda revisar

[11:24] → E14
Tu práctica será mejorar una instrucción del entorno. El recorrido empieza con una rama local: docs/setup-local. En el laboratorio la creamos y comprobamos su nombre. Es la hoja aparte donde preparo algo para la cartelera.

Escribe la mejora y lee el diff, la comparación de tus cambios. Cuando hayas comprobado las instrucciones, guarda un commit con un mensaje claro. Para compartirlo con un equipo, un PR propone incorporar el cambio; el review recoge observaciones y el merge lo combina con la rama de destino.

Yo adelanto la inspección: leo y corrijo mientras preparo la hoja, antes de pedir que la peguen. Entrega el problema, el cambio y el comando que lo comprueba. Otra persona debe poder entenderlo sin preguntarte.

## Pausa y responde con evidencia

[12:18] → E15
Pausa un momento. Si un archivo existe en mi máquina, ¿otra persona lo recibirá al clonar?
[pausa 5 s]
La respuesta es no. Tengo que guardarlo con Git y compartir ese cambio. Piensa en la tarea que seguía sobre el escritorio.

Si falta el lockfile, ¿npm ci debe inventarse un recibo para continuar?
[pausa 5 s]
Tampoco. En nuestra captura se detuvo con EUSAGE y devolvió uno. Esa era la protección que queríamos comprobar.

Y si consulto la versión de tsc, ¿ya pasaron las pruebas?
[pausa 5 s]
No. Solo sé qué versión respondió. Para afirmar algo más necesito ejecutar la comprobación correspondiente. Ese es el hábito que quiero que practiques: hacer una pregunta precisa, guardar la respuesta y explicar hasta dónde llega esa evidencia.

## Deja una receta que otra persona pueda seguir

[13:21] → E16
Hoy revisamos la puerta de la maleta, instalamos desde el recibo y provocamos un error al retirarlo. También ejecutamos un comando cuyo archivo destino faltaba.

Tu siguiente entrega es una receta que otra persona pueda seguir. Anota el entorno, escribe el comando, explica el esperado y guarda el observado. Si difieren, ya tienes el comienzo de un reporte útil.

En el próximo módulo seguimos con Obsidian, una herramienta para organizar notas y conectar conocimiento. Si quieres continuar el curso conmigo, suscríbete y activa la campanita. Deja tus dudas en los comentarios. Si tu salida es diferente, cuéntame el contexto y el comando, sin compartir datos privados. Un abrazo grande desde Medellín. Nos vemos en la próxima.
