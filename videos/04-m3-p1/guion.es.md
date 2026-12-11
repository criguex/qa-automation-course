# Guion · Módulo 04 · Parte 1 · El entorno que sí viaja

> Voz: Cristian Guerra. Español de Colombia. Marcas de tiempo medidas con la voz WbPw2BEKJmkwDvOBt9Z9 (elevenlabs, eleven_multilingual_v2). Evidencia: fuentes.md.

## En mi máquina estaba. En CI, no.

[00:00] → E01
Subí mi código y la revisión automática falló. El mensaje decía: Cannot find module, no encuentra el módulo. Aquí un módulo es un archivo de código que el programa necesita cargar. Buscaba report/html.js. En mi máquina el código estaba; en la máquina del CI, no. También faltaba el módulo que genera Markdown, un formato de texto sencillo.

Este log es de jev-ci-triage, un repositorio público mío. La corrida del 26 de septiembre terminó en failure, fallo. CI significa integración continua: comprobaciones automáticas que se ejecutan sobre los cambios del proyecto. Una regla para ignorar reportes había alcanzado una carpeta de código. Lo que debía viajar quedó afuera.

Soy Cristian Guerra. Este es el módulo cuatro, parte uno: el entorno que sí viaja. Hago QA desde Medellín. Hoy vamos a entender qué necesita recibir otra persona para trabajar con tu proyecto y por qué tenerlo en tu computador no basta.

## De la maleta a la cocina

[01:05] → E02
Ahora imagina la maleta del colegio. La tarea está terminada sobre tu escritorio, pero llegas al salón sin ella. Tenerla en casa y llevarla son cosas distintas. En un proyecto, viajan el código y las instrucciones guardadas en Git, la herramienta que registra nuestros cambios. Las dependencias se pueden volver a instalar. Los reportes se pueden volver a generar. Y los secretos, como contraseñas, se quedan fuera de esa maleta compartida.

Con lo necesario empacado, preparemos la cocina. El editor es la mesa donde escribo código. La terminal es la ventana donde doy instrucciones de texto. Una dependencia es una pieza de otro programa que usa el mío: un ingrediente. El gestor de paquetes consigue esas piezas, como quien hace el mercado.

Eso llamamos entorno: herramientas, piezas y ajustes para trabajar. Si falta la estufa, no hay almuerzo.

## Node y npm: estufa y mercado

[02:05] → E03
Node.js es el programa que ejecuta JavaScript fuera del navegador. JavaScript es un lenguaje para escribir instrucciones. En nuestra cocina, Node es la estufa. npm es el gestor de paquetes que suele acompañarlo: hace el mercado e instala las piezas que necesita el proyecto.

Antes de instalar, busco la compatibilidad que pide el equipo. Una versión identifica una edición de la herramienta. Dos personas pueden tener Node instalado y estar usando ediciones diferentes. Anotar solo «tengo Node» deja media respuesta pendiente.

Después reviso el soporte. LTS significa soporte de largo plazo. La lista de versiones mantenidas cambia; por eso consulto la página oficial y el requisito del proyecto. Finalmente hago la comprobación: pregunto las versiones de Node y npm en la terminal. Así puedo comparar las etiquetas de nuestros utensilios cuando algo falla.

## La lista y el recibo

[03:05] → E04
Abro package.json. Es la lista de compras del proyecto: dice qué dependencias necesita. También guarda scripts, comandos con nombre para repetir tareas. En vez de escribir una instrucción larga cada vez, puedo llamar al mismo botón.

Luego abro package-lock.json, el recibo. Allí queda registrado cómo se resolvió el árbol de dependencias. Piensa en comprar harina: la lista pide harina; el recibo identifica lo que eligieron. Y una dependencia puede necesitar otras piezas, igual que un ingrediente preparado trae ingredientes propios. Ese recibo también se llama lockfile, y recoge ese detalle.

La diferencia está en la precisión. La lista puede admitir un rango de versiones; el recibo conserva la resolución concreta. Cuando comparto un cambio de dependencias, reviso ambos archivos. Los dos deben viajar juntos. Así la siguiente persona sabe qué pedí y qué quedó elegido. Para repetir el entorno también tendrá que preparar herramientas compatibles, como vimos con Node.

## npm install o npm ci: qué trabajo hago

[04:17] → E05
Para elegir entre npm install y npm ci, uso una decisión sencilla: ¿estoy cambiando la compra o quiero repetirla? Imagina un comedor. El diseñador del menú puede cambiar ingredientes. Ese es el trabajo de npm install cuando modifico dependencias: puede crear o actualizar el lockfile. Después reviso lo que cambió.

El cocinero que recibe el menú aprobado tiene otra tarea. npm ci instala desde un lockfile existente y exige que coincida con package.json. Si falta el recibo o no concuerda con la lista, se detiene. No lo modifica para conseguir que todo parezca bien.

Además, npm ci retira la carpeta node_modules existente antes de instalar. Empieza la compra de nuevo a partir del recibo. Por eso sirve para instalaciones limpias en automatización. En la parte práctica esconderemos el lockfile a propósito. Antes de ejecutar ya puedes predecir el resultado: falta el recibo, la instalación debe fallar.

## npx: buscar en la caja de herramientas

[05:25] → E06
Ahora abro la caja de herramientas del proyecto. npx sirve para ejecutar herramientas de paquetes. Si la herramienta ya está instalada, puede usarla desde allí. Eso me ayuda a trabajar con la edición del proyecto en vez de depender de una instalación global, disponible para varias carpetas del computador.

Primero reviso las dependencias: ¿ya instalé las piezas que declara el proyecto? Después identifico el ejecutable que quiero usar. En nuestro laboratorio será tsc, el compilador de TypeScript. TypeScript es JavaScript con información de tipos, y su compilador puede comprobar y transformar ese código.

Luego evito una descarga inesperada. Si falta un paquete, npx puede intentar obtenerlo. Por eso consultaremos tsc con la opción no install. Finalmente pregunto la versión. Es leer la etiqueta del destornillador. Saber qué herramienta tengo todavía no demuestra que la mesa quedó firme: para eso tendré que usarla y comprobar el resultado.

## La puerta de la maleta

[06:33] → E07
La puerta de esa maleta es .gitignore. Sus reglas indican qué archivos nuevos debe ignorar Git. Ojo con una diferencia: si ya estaba siguiendo un archivo, agregar una regla no lo saca automáticamente del historial.

En jev-ci-triage, la regla report con una barra al final era demasiado amplia. Coincidía con carpetas llamadas report a distintas profundidades. La carpeta de la raíz guardaba resultados que podíamos regenerar. Hasta ahí, bien. Pero también coincidía con src/report, donde estaba el código que construía esos reportes. Estábamos dejando fuera la tarea junto con los borradores.

El arreglo añadió una barra inicial: /report/. Como este .gitignore está en la raíz, la regla queda anclada allí. El reporte generado sigue fuera; el código de src/report deja de coincidir. Después hay que guardar los archivos que faltaban en Git. Ajustar la puerta y meter la tarea son dos acciones distintas. En la parte dos lo comprobaremos en la terminal: le preguntaremos a Git qué regla coincide con cada ruta, antes y después del arreglo, y qué archivos quedaron guardados.

## Rama, diff y commit: preparar la foto

[07:53] → E08
Para preparar un cambio, empiezo por una rama. Es una línea de trabajo dentro del historial. Me deja escribir una propuesta sin incorporarla de inmediato a la línea principal, como dibujar en otra hoja antes de pasarla al cuaderno compartido.

Luego leo el diff: la comparación de líneas agregadas y retiradas. Ahí busco si cambié lo que quería y si se coló algo que no corresponde. Es revisar qué va a salir en la foto antes de tomarla.

El commit guarda los cambios que elegí registrar. Lleva una huella y un mensaje que ayuda a reconocerlos después. Para escribir ese mensaje puedo seguir Conventional Commits: un tipo y una descripción. Por ejemplo, docs: explica la instalación local. El tipo docs identifica documentación. Me interesa que otra persona entienda la intención.

## PR: una propuesta para la cartelera

[08:50] → E09
Cuando quiero incorporar mi cambio a otra rama, abro un PR, pull request. Es una propuesta para revisión en una plataforma como GitHub. Piensa en la cartelera del salón: primero preparo mi hoja, luego la enseño y, cuando está lista, la integramos.

Yo escribo el problema que encontré. Por ejemplo: las instrucciones omiten un paso necesario para instalar. Después explico el cambio: añadí ese paso al README. Incluyo la evidencia: el comando que ejecuté y qué resultado obtuve. Así quien revisa puede comprobarlo sin adivinar qué pasó en mi computador.

Durante el review recibo observaciones y corrijo lo que haga falta. El merge combina la propuesta con la rama de destino. Son momentos diferentes: publicar una rama, pedir revisión e incorporar el cambio. Cuanto más enfocado sea el cambio, más fácil es seguir la explicación.

## README: el botón debe llevar a algún lugar

[09:53] → E10
README es el archivo de entrada de un proyecto. Allí busco cómo instalarlo y cómo ejecutar sus tareas. Es el papel pegado en la cocina para quien llega de visita. Si falta una instrucción, esa persona termina preguntando por un utensilio que tú dabas por hecho.

En jev-test-impact, otro repositorio público mío, encontré un botón sin destino. El botón es el script bench:history, guardado en package.json. Un script es un comando con nombre. Este llama a tsx para ejecutar bench/build-history.ts. tsx sirve para ejecutar archivos TypeScript.

Busqué el destino y el archivo no existe en la edición que fijamos para el laboratorio. Es como un ascensor con un botón para un piso que falta. En la parte dos ejecutaremos el comando y veremos el error. Primero registramos la contradicción; después investigamos qué pretendía hacer. También hay que probar las instrucciones que publicamos.

## CI: otra cocina con la misma receta

[10:56] → E11
La integración continua prepara otra cocina para comprobar el cambio. El proyecto guarda un workflow, un archivo con los pasos automáticos. Según su configuración, puede descargar el repositorio, preparar herramientas, instalar dependencias y ejecutar pruebas.

Ese recorrido empieza con lo que quedó guardado y compartido. Si una pieza solo vive en mi computador, puede faltar en CI. Eso pasó con los archivos de reportes del principio.

Yo adelanto la revisión a la preparación: compruebo qué archivos viajan, qué versiones necesita el proyecto y cómo se instala desde el recibo. Después miro el resultado de cada paso. Si falla la instalación, todavía no he llegado a las pruebas. Si pasan las pruebas, conozco el resultado de esas comprobaciones. Separar cada etapa me ayuda a buscar el problema donde ocurrió y a dejar evidencia que otro pueda seguir.

## Tu reto: explicar qué viaja

[11:55] → E12
Te dejo un reto corto. Explícale a otra persona cómo levantarías este proyecto sin prestarle tu computador. Empieza por la cocina: qué hace Node, para qué sirve npm y qué versiones necesita. Sigue con el recibo: distingue lo que declara package.json de lo que registra package-lock.json.

Después abre la maleta: señala qué código debe viajar y qué resultados se pueden regenerar. Usa el caso de report para explicar por qué una barra al comienzo de la regla cambió su alcance. Termina con la propuesta: rama, diff, commit y revisión del cambio.

En la parte dos vas a ejecutar las comprobaciones. Instalaremos desde el lockfile, lo retiraremos a propósito y probaremos el comando cuyo archivo falta. Si este video te sirvió, suscríbete y activa la campanita. Deja tus dudas en los comentarios; las leo y te respondo. Un abrazo grande desde Medellín.
