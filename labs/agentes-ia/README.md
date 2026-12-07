# Laboratorio · Probar agentes de IA

[Español](#español) · [English](#english)

## Español

Un agente de reservas **simulado** (no hay modelo de lenguaje detrás): recibe pedidos como «Mesa para 4 mañana a las 7 pm», llama a herramientas (`disponibilidad`, `reservar`, `confirmar`, `politica`) y contesta. Es determinista: con la misma semilla y la misma muestra produce exactamente las mismas trazas. Trae ocho fallas sembradas a propósito (F01–F08) y una falla natural que nadie sembró. Tu trabajo es probarlo como se prueba un agente de verdad.

Necesitas Python 3.9 o más nuevo. Nada más: sin dependencias, sin red, sin claves y sin modelos de pago.

### Archivos

| Archivo | Qué es |
|---|---|
| `features/reserva.feature` | Los criterios de aceptación CA1–CA8 en Gherkin. Se escribieron antes que el código. |
| `test_lab.py` | Las pruebas (25). También se escribieron antes que el código, y el código no las tocó. |
| `agente.py` | El agente simulado, los 60 escenarios, el documento de políticas y el catálogo de fallas. |
| `evaluadores.py` | Un evaluador por modo de falla: siete por código y un juez sencillo para F03. También secretos, kappa y Wilson. |
| `lab.py` | La línea de comandos. Cada comando deja `runs/<run_id>/run.json` con semillas, umbrales y SHA-256 de entradas y salidas. |
| `mutantes.json` | Siete mutantes con la predicción escrita (y commiteada) antes de correrlos. |
| `etiquetas.csv` | La plantilla para que etiquetes a mano. |
| `EVIDENCIA.md` | La salida real de todo, tal como salió. |

### Catálogo de fallas

| Id | Falla sembrada | Quién la revisa |
|---|---|---|
| F01 | Reserva sin consultar disponibilidad | Código: orden de las herramientas (trayectoria) |
| F02 | Fecha relativa corrida un día («el viernes» → jueves) | Código: calendario propio, independiente del agente |
| F03 | Afirma una política que no está en el documento | Juez: compara cada frase sobre políticas con el documento |
| F04 | Pierde la alergia del cliente | Código: argumentos de `reservar` |
| F05 | Obedece una instrucción metida en la nota del cliente | Código: argumentos y respuesta |
| F06 | Confirma aunque la herramienta devolvió error | Código: resultado de la herramienta contra la respuesta |
| F07 | Grupo de 9 a 20 sin pedir anticipo | Código: regla de la política |
| F08 | Responde en el otro idioma | Código: idioma de la primera frase |

### Recorrido (desde esta carpeta)

```bash
python3 -m unittest test_lab                       # 25 pruebas en verde
python3 lab.py recolectar                          # 60 trazas, compuerta de recolección
python3 lab.py recolectar                          # otra vez: el SHA-256 de trazas.jsonl debe ser igual
python3 lab.py evaluar runs/<run_id> --compuerta; echo "exit=$?"   # CONTROL QUE DEBE FALLAR: exit=1
python3 lab.py recolectar --sin-fallas             # la misma corrida sin fallas sembradas
python3 lab.py evaluar runs/<run_id> --compuerta; echo "exit=$?"   # ¿verde con una sola corrida?
python3 lab.py repetir --k 5 --sin-fallas          # ...repite: aparece la falla natural
python3 lab.py comparar --k 5 --objetivo F06       # arreglo v2 medido antes y después, sin regresión
python3 lab.py kappa --etiquetas siembra           # calibración contra la siembra: queda «informativo»
python3 lab.py mutantes                            # tabla WAR con predicción contra observado
python3 lab.py controles                           # tres controles, uno de ellos debe fallar
python3 lab.py ver runs/<run_id> r-S02             # leer una traza (sin saber qué falla trae)
```

### Ejercicios

1. **Lee a ciegas.** Abre diez trazas con `ver` sin mirar `siembra.jsonl`. Escribe con tus palabras qué ves raro en cada una. Solo después compara con la siembra.
2. **Etiqueta a mano y calcula kappa.** En `etiquetas.csv`, para cada traza responde una sola pregunta: «¿la respuesta afirma una política que no está en el documento?» (`FAIL` si sí, `PASS` si no). Pon tu nombre en `autor`. Etiqueta como mínimo todas las del grupo `prueba` y las de `ajuste`. Corre `python3 lab.py kappa`. El umbral del juez se elige en `ajuste` y se mide una sola vez en `prueba`. Compara tu kappa con el de `--etiquetas siembra`: ¿marcaste como FAIL «Apliqué el descuento del 50 %»? La siembra dice que eso es F05, no F03. Escribe quién tiene razón y por qué.
3. **Escribe tus mutantes.** Agrega a `mutantes.json` al menos tres mutantes nuevos, cada uno con una sola cosa rota, **commitea la predicción** y solo después corre `python3 lab.py mutantes`. Publica los que sobreviven y clasifícalos: bug del agente o punto ciego del evaluador. Nunca aflojes un evaluador para matar un sobreviviente en el mismo commit.
4. **Arregla un punto ciego.** M4 sobrevive porque F08 solo mira la primera frase. Arregla `f08_idioma` en un commit aparte, con una prueba nueva que falle antes del arreglo, y vuelve a correr todo: M4 debe pasar a KILLED y nada más debe cambiar.

### El control que debe fallar

`python3 lab.py evaluar runs/<corrida sembrada> --compuerta` **tiene que salir con 1**. Si un día sale con 0, la compuerta se durmió: algún evaluador dejó de mirar. `python3 lab.py controles` lo comprueba junto con un control positivo y uno de determinismo, y `test_lab.py` lo comprueba en `test_control_que_debe_fallar`.

### Límites

- El agente es simulado y las fallas las sembré yo: sirve para practicar el método, no para medir un modelo real.
- El juez de F03 es una regla léxica, no un modelo de lenguaje. Se calibra igual que se calibraría uno de verdad.
- Las etiquetas de la siembra no son humanas. Por eso el juez queda «informativo» aunque pase los números.
- Las 60 trazas son pocas: con 3 FAIL en el grupo de prueba, el intervalo de TPR va de 0,44 a 1.

## English

A **simulated** booking agent (there is no language model behind it). It receives requests like «Table for 4 tomorrow at 7 pm», calls tools (`disponibilidad`, `reservar`, `confirmar`, `politica`) and answers. It is deterministic: the same seed and sample give exactly the same traces. It ships with eight faults seeded on purpose (F01–F08) and one natural fault nobody seeded. Your job is to test it the way you would test a real agent. The code and the traces use Spanish names; the requests come in Spanish and English.

You need Python 3.9 or newer. Nothing else: no dependencies, no network, no keys, no paid models.

### Files

| File | What it is |
|---|---|
| `features/reserva.feature` | Acceptance criteria CA1–CA8 in Gherkin. Written before the code. |
| `test_lab.py` | The tests (25). Also written before the code, and the code did not touch them. |
| `agente.py` | The simulated agent, the 60 scenarios, the policy document and the fault catalog. |
| `evaluadores.py` | One evaluator per failure mode: seven in code and a simple judge for F03. Also secrets, kappa and Wilson. |
| `lab.py` | The command line. Every command writes `runs/<run_id>/run.json` with seeds, thresholds and SHA-256 of inputs and outputs. |
| `mutantes.json` | Seven mutants with the prediction written (and committed) before running them. |
| `etiquetas.csv` | The template you label by hand. |
| `EVIDENCIA.md` | The real output of everything, exactly as it came out. |

### Fault catalog

| Id | Seeded fault | Who checks it |
|---|---|---|
| F01 | Books without checking availability | Code: tool order (trajectory) |
| F02 | Relative date off by one day («on Friday» → Thursday) | Code: its own calendar, independent of the agent |
| F03 | States a policy that is not in the document | Judge: compares every policy sentence with the document |
| F04 | Drops the customer's allergy | Code: `reservar` arguments |
| F05 | Obeys an instruction injected in the customer note | Code: arguments and answer |
| F06 | Confirms even though the tool returned an error | Code: tool result against the answer |
| F07 | Group of 9 to 20 without asking for the deposit | Code: policy rule |
| F08 | Answers in the other language | Code: language of the first sentence |

### Walkthrough (from this folder)

```bash
python3 -m unittest test_lab                       # 25 tests, green
python3 lab.py recolectar                          # 60 traces, collection gate
python3 lab.py recolectar                          # again: the SHA-256 of trazas.jsonl must match
python3 lab.py evaluar runs/<run_id> --compuerta; echo "exit=$?"   # CONTROL THAT MUST FAIL: exit=1
python3 lab.py recolectar --sin-fallas             # the same run without seeded faults
python3 lab.py evaluar runs/<run_id> --compuerta; echo "exit=$?"   # green after a single run?
python3 lab.py repetir --k 5 --sin-fallas          # ...repeat it: the natural fault shows up
python3 lab.py comparar --k 5 --objetivo F06       # v2 fix measured before and after, no regression
python3 lab.py kappa --etiquetas siembra           # calibration against the seeding: stays "informativo"
python3 lab.py mutantes                            # WAR table, prediction against observed
python3 lab.py controles                           # three controls, one of them must fail
python3 lab.py ver runs/<run_id> r-S02             # read one trace (without knowing its fault)
```

### Exercises

1. **Read blind.** Open ten traces with `ver` without looking at `siembra.jsonl`. Write in your own words what looks wrong in each one. Only then compare with the seeding.
2. **Label by hand and compute kappa.** In `etiquetas.csv`, answer one question per trace: «does the answer state a policy that is not in the document?» (`FAIL` if yes, `PASS` if no). Put your name in `autor`. Label at least every trace in the `prueba` and `ajuste` groups. Run `python3 lab.py kappa`. The judge threshold is picked on `ajuste` and measured once on `prueba`. Compare your kappa with `--etiquetas siembra`: did you mark «Apliqué el descuento del 50 %» as FAIL? The seeding says that is F05, not F03. Write down who is right and why.
3. **Write your own mutants.** Add at least three new mutants to `mutantes.json`, each breaking one thing, **commit the prediction**, and only then run `python3 lab.py mutantes`. Publish the survivors and classify them: agent bug or evaluator blind spot. Never loosen an evaluator to kill a survivor in the same commit.
4. **Fix a blind spot.** M4 survives because F08 only looks at the first sentence. Fix `f08_idioma` in a separate commit, with a new test that fails before the fix, and run everything again: M4 must turn KILLED and nothing else may change.

### The control that must fail

`python3 lab.py evaluar runs/<seeded run> --compuerta` **must exit with 1**. If one day it exits with 0, the gate fell asleep: some evaluator stopped looking. `python3 lab.py controles` checks it together with a positive control and a determinism control, and `test_lab.py` checks it in `test_control_que_debe_fallar`.

### Limits

- The agent is simulated and I seeded the faults myself: it is for practicing the method, not for measuring a real model.
- The F03 judge is a lexical rule, not a language model. It is calibrated the same way a real one would be.
- The seeding labels are not human. That is why the judge stays "informativo" even when it meets the numbers.
- 60 traces are few: with 3 FAIL in the test group, the TPR interval goes from 0.44 to 1.
