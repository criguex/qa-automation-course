# Guion · Módulo 05 · Parte 1 · El cuaderno que lee tu IA

> Voz: Cristian Guerra (voz clonada). Español de Colombia, tuteo. Marcas de tiempo calculadas a 150 palabras por minuto: cada escena dura ceil(palabras / 2,5) + 2 segundos. Cuando exista la voz se recalculan con renderer/retime.py. Evidencia: fuentes.md.

## Código limpio que no prueba nada

[00:00] → E01
Mira este caso. Le pides a un asistente de inteligencia artificial que escriba pruebas para una parte de una aplicación que nunca ha visto. Un asistente de IA es un programa que escribe texto y código cuando tú le pides algo. Te devuelve código limpio, bien escrito, y no prueba nada de lo que importa. Donde faltaba información, puso relleno.

El arreglo no fue pedirlo con mejores palabras. Fue escribir en un solo lugar lo que sabe un QA con experiencia, y que el asistente lo leyera antes de cada tarea. En la nota de esa sesión quedó escrito: los escenarios volvieron con los roles, los códigos y los datos del proyecto.

Soy Cristian Guerra, hago QA desde Medellín, y este es el módulo cinco, parte uno: Obsidian, tu segundo cerebro. Hoy vas a entender por qué una IA necesita un cuaderno, qué se escribe en él y qué reglas no pueden depender de la memoria.

## El cuaderno de la clase

[01:00] → E02
Piensa en el cuaderno de la clase. En la primera página están las reglas del juego: quién es quién, dónde se guardan los balones y qué está prohibido. Con ese cuaderno, cualquiera juega bien sin preguntarte todo. Hasta el niño que llegó nuevo hoy.

Una IA es como ese niño nuevo, pero llega nueva todos los días. No se acuerda de lo de ayer. Si el cuaderno está bien escrito, lo lee y juega como si llevara meses en el salón. Si no hay cuaderno, adivina. Y cuando adivina, se equivoca con mucha seguridad.

A ese cuaderno le vamos a decir contexto: la información que le das a la IA antes de pedirle algo.

## Un practicante brillante con amnesia

[01:41] → E03
Hay una frase que sostiene todo mi método: la IA sin contexto es un becario brillante con amnesia. Un becario es un practicante, alguien que está aprendiendo en una empresa. Brillante, porque escribe rápido y bien. Con amnesia, porque cada sesión empieza de cero. Una sesión es una conversación de trabajo con la IA. Cuando se cierra, lo que hablaron no pasa solo a la siguiente.

Por eso, antes que la IA va la documentación. Documentar es escribir cómo funciona el proyecto para que otro lo pueda leer. Piensa en un practicante que llega el lunes: si le das el manual, en una hora está ayudando. Si no, se pasa la semana preguntando. Y la IA ni siquiera pregunta: adivina.

## El bucle: escribir, leer, trabajar

[02:31] → E04
Esto funciona como un bucle, una vuelta que se repite. Primero documentas. Después la IA lee esa documentación antes de empezar. Con ese contexto trabaja: diseña escenarios, escribe pruebas, ayuda a revisar fallas. Las pruebas corren y dejan evidencia, o sea, la constancia guardada de lo que pasó: un reporte, una captura. Esa evidencia se enlaza de vuelta a las notas. Y cada sesión termina con una nota corta.

Es como el diario de un viaje. Cada noche escribes dónde quedaste. Al otro día lo lees y sigues la ruta, en vez de arrancar otra vez desde la casa. Esa vuelta es la fase cero de mi método: antes de automatizar, escribo.

## Obsidian: notas que se enlazan

[03:18] → E05
Para escribir ese cuaderno uso Obsidian, una aplicación gratuita para tomar notas. Cada nota es un archivo de texto en Markdown, un formato sencillo: un numeral al comienzo hace un título y un guion hace una lista. Las notas viven en carpetas normales de tu computador. Obsidian llama vault, bóveda, a la carpeta que guarda todas tus notas.

Lo especial son los enlaces. Escribes el nombre de otra nota entre dobles corchetes y queda un camino de una nota a la otra. Es como amarrar un hilo de lana entre dos páginas del cuaderno. En el laboratorio, la nota de usuarios de prueba tiene un hilo hacia la nota de roles. La IA puede seguir esos hilos y llegar justo a lo que necesita.

## Documentación viva o muerta

[04:10] → E06
¿Y qué hace que la documentación esté viva? Que se actualiza como parte del trabajo de todos los días y está donde trabajas. La muerta se escribió una vez para un auditor, alguien que revisa desde afuera, y nadie la volvió a tocar. Esa miente en pocas semanas, porque el sistema cambia y la nota no.

Piensa en el horario de clases pegado en la nevera. Si es el de enero y ya estamos en junio, llegas al salón equivocado. El horario vivo se cambia el mismo día que cambia la clase. Con tu proyecto es igual: si cambias algo del sistema, actualizas la nota en el mismo cambio, no "después".

## Tres capas de contexto

[04:47] → E07
No todo el contexto va en el mismo lugar. Yo uso tres capas, y para verlas imagina tu colegio.

Capa uno: el reglamento pegado en la puerta del salón. En un proyecto es un archivo que se llama CLAUDE.md, o AGENTS.md según la herramienta. Ahí van las reglas del proyecto: los comandos que más usamos, las convenciones, que son los acuerdos de cómo hacemos las cosas, y lo prohibido. Vive en el repositorio, junto al código.

Capa dos: la profe que se acuerda de cómo trabajas tú. Es la memoria persistente: datos sobre ti que la IA conserva de una sesión a otra.

Capa tres: la biblioteca del colegio. Es el vault, con lo que sabe el equipo: los flujos, los roles, los errores conocidos y las lecciones.

Y una regla que no se negocia: el reglamento de la puerta lo lee todo el que pasa. Por eso en el CLAUDE.md nunca van secretos, ni contraseñas ni tokens, que son llaves digitales para entrar a un servicio. Esos van en un gestor de secretos, una caja fuerte hecha para eso.

## Ni todo ni nada: el mapa

[05:58] → E08
Ahora, da el contexto suficiente, no todo. Si pegas el vault entero cada vez que le pides algo a la IA, lo importante se pierde entre tanto texto. Además, la IA solo puede leer cierta cantidad a la vez, y a eso se le llama ventana de contexto. Lo que funciona es señalar la nota que sirve. ¿Vas a pedir pruebas de pagos? Le das la nota con el contrato del servicio y las trampas conocidas de los datos.

Si un niño nuevo te pregunta dónde queda la biblioteca, no le entregas una enciclopedia: le muestras el mapa del colegio. Por eso el vault tiene una nota de entrada, READ FIRST, léeme primero. Ella misma lo dice: es el mapa, no el territorio. Cada sección lleva a la nota con el detalle.

Hay otra forma de dar contexto: MCP, el Model Context Protocol. Es un protocolo estándar para conectar herramientas y fuentes de datos al modelo, que es el cerebro de la IA. Piensa en un enchufe: todo aparato que respete su forma funciona en la pared. Con MCP, el modelo puede usar un navegador o una base de datos, en vez de que tú le copies y pegues todo.

## Una lección que se paga una vez

[07:11] → E09
Ahora imagina que resuelves un error rarísimo después de cuatro horas. Si no escribes nada, el próximo que se lo encuentre, o tú dentro de seis meses, paga otra vez esas cuatro horas. Si escribes una nota con la causa raíz, que es el porqué de fondo, con la solución y con cómo se detecta y se previene, esas horas se pagan una sola vez.

Te muestro un ejemplo de otro repositorio mío, spec-review-case-study. Tiene una lista de chequeo para revisar especificaciones, los documentos que dicen qué debe hacer un sistema. Son veintiséis casillas, y el documento lo dice claro: cada línea existe porque un hallazgo real la necesitó. Y veintidós de ellas llevan al lado el código del hallazgo que la creó. Es la lista de la maleta hecha con todo lo que se te olvidó en el viaje anterior.

## Hooks: lo que pasa solo

[08:05] → E10
Ahora, lo más importante: los hooks. Hook en inglés significa gancho. En el método, un hook es algo que pasa solo cada vez que ocurre otra cosa. Piensa en el timbre del recreo: no depende de que la profe se acuerde de mirar el reloj, suena solo a la hora.

¿Por qué no basta con escribir la regla en el CLAUDE.md? Porque una regla escrita se puede ignorar. Lo que depende de la memoria, humana o de la IA, tarde o temprano falla. Un hook no se olvida.

En el laboratorio de este módulo hay uno de verdad. Un archivo de configuración le dice a Claude Code, el asistente que uso, que antes de ejecutar cualquier comando corra un script, un programa pequeño. Si el comando es un push, o sea, subir cambios directo a main, la rama principal, el script termina con código dos. Ese número significa bloqueo: el comando no corre y la IA ve el mensaje. Si es cualquier otra cosa, termina en cero y todo sigue.

## La documentación también se prueba

[09:10] → E11
Y una última idea: la documentación también se prueba. Si una nota apunta a otra que ya no existe, la IA sigue un hilo que no lleva a ningún lado. En el laboratorio hay una prueba automática que revisa los enlaces del vault. En la parte dos la vamos a romper a propósito.

Mira la idea en otro repositorio mío, playwright-jev. Su archivo GOAL.md es su lista de terminado, y arranca así: cada punto es un comando con un resultado exacto esperado. Instalar limpio con npm ci tiene que terminar en cero. Las pruebas de integración, con cero fallidas y cero inestables. Cada casilla se comprueba con un comando, no con un "creo que ya".

## ¿Contexto, memoria o hook?

[09:54] → E12
Te dejo una pregunta para cada regla que escribas. Si es cómo funciona el proyecto, va en el CLAUDE.md. Si es algo sobre ti, va en la memoria. Si es lo que sabe el equipo, va en el vault. Y si tiene que pasar siempre, sin excepción, es un hook.

Resumo. Documentar primero es lo que vuelve útil a la IA. Cada cosa va en su capa, y das el contexto suficiente. Y lo que debe pasar siempre se vuelve un hook, que no depende de nadie.

En la parte dos abrimos el vault del laboratorio, vemos el hook bloquear un push y borramos una nota para ver si la prueba lo nota. Si este video te sirvió, suscríbete y activa la campanita. Déjame tus dudas en los comentarios, que yo las leo y te respondo. Un abrazo grande desde Medellín.
