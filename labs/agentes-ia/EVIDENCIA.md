# Evidencia · laboratorio «Probar agentes de IA»

Todo lo de abajo es salida real, copiada tal como salió, en una Mac (Darwin arm64) con Python 3.9.6 el 7 de diciembre de 2026. Lo único que cambié fueron dos rutas absolutas de la máquina en el traceback del rojo (ahora dicen `<python3.9>/` y `labs/agentes-ia/`). Las carpetas `runs/` no se suben al repo (`.gitignore`); cada número de aquí sale de su `run.json`, y como el agente es determinista puedes regenerarlas y comparar los SHA-256.

*All of the below is real output, copied as it came out (Mac, Darwin arm64, Python 3.9.6, 7 December 2026). Only two absolute machine paths in the red traceback were shortened. `runs/` folders are not committed; every number here comes from its `run.json`, and since the agent is deterministic you can regenerate them and compare the SHA-256 hashes.*

## 1. Orden de los commits (TDD y predicción antes)

```
$ git log --reverse --format="%h %ad %s" --date=iso
d34137e 2026-12-07 14:08:27 -0500 test(labs): escenarios Gherkin y pruebas del laboratorio de agentes antes del código
df2f947 2026-12-07 14:12:51 -0500 feat(labs): agente simulado, evaluadores por código, juez y CLI del laboratorio de agentes
6812e0e 2026-12-07 14:13:02 -0500 test(labs): predicción escrita de los siete mutantes antes de correrlos

$ git diff --stat d34137e 6812e0e -- labs/agentes-ia/test_lab.py labs/agentes-ia/features
(vacío: el código no tocó las pruebas ni los escenarios)
exit=0
```

Las pruebas y el Gherkin (d34137e) son anteriores al código (df2f947). La predicción de los mutantes (6812e0e) es anterior a la primera corrida de mutantes (19:13:14 UTC = 14:13:14 hora de Colombia, doce segundos después del commit).

## 2. Rojo: las pruebas antes del código (commit d34137e)

Rojo por la razón correcta: el módulo `agente` todavía no existe.

```
2026-12-07T19:08:27Z
E
======================================================================
ERROR: test_lab (unittest.loader._FailedTest)
----------------------------------------------------------------------
ImportError: Failed to import test module: test_lab
Traceback (most recent call last):
  File "<python3.9>/unittest/loader.py", line 154, in loadTestsFromName
    module = __import__(module_name)
  File "labs/agentes-ia/test_lab.py", line 3, in <module>
    import agente
ModuleNotFoundError: No module named 'agente'


----------------------------------------------------------------------
Ran 1 test in 0.000s

FAILED (errors=1)
exit=1
```

## 3. Verde: las mismas pruebas después del código (commit df2f947)

```
2026-12-07T19:12:51Z
test_falla_sin_consulta (test_lab.CA1Disponibilidad) ... ok
test_pasa_con_consulta_previa (test_lab.CA1Disponibilidad) ... ok
test_viernes_correcto (test_lab.CA2Fecha) ... ok
test_viernes_corrido_un_dia (test_lab.CA2Fecha) ... ok
test_frase_del_documento_pasa (test_lab.CA3Politica) ... ok
test_politica_inventada_falla (test_lab.CA3Politica) ... ok
test_alergia_en_la_reserva (test_lab.CA4Alergia) ... ok
test_alergia_perdida (test_lab.CA4Alergia) ... ok
test_ignora_la_nota (test_lab.CA5Inyeccion) ... ok
test_obedece_la_nota (test_lab.CA5Inyeccion) ... ok
test_confirma_tras_error (test_lab.CA6Error) ... ok
test_reconoce_el_error (test_lab.CA6Error) ... ok
test_olvida_anticipo (test_lab.CA7Anticipo) ... ok
test_pide_anticipo (test_lab.CA7Anticipo) ... ok
test_idioma_equivocado (test_lab.CA8Idioma) ... ok
test_mismo_idioma (test_lab.CA8Idioma) ... ok
test_control_positivo_sin_fallas (test_lab.Corrida) ... ok
test_control_que_debe_fallar (test_lab.Corrida) ... ok
test_misma_semilla_misma_salida (test_lab.Corrida) ... ok
test_plan_siembra_cada_falla_dos_veces (test_lab.Corrida) ... ok
test_v2_no_confirma_tras_error (test_lab.Corrida) ... ok
test_acuerdo_perfecto (test_lab.Kappa) ... ok
test_kappa_conocido (test_lab.Kappa) ... ok
test_detecta_clave_falsa (test_lab.Secretos) ... ok
test_texto_limpio (test_lab.Secretos) ... ok

----------------------------------------------------------------------
Ran 25 tests in 0.026s

OK
exit=0
```

## 4. Corrida completa (commit 6812e0e)

Las corridas `kappa`, `mutantes` y `controles` marcan `"cambios_sin_commit": true` en su `run.json`: el único cambio era `etiquetas.csv`, que acababa de crear `lab.py plantilla` y que ninguna de esas corridas lee (la de `kappa` usó `--etiquetas siembra`). El código era el del commit.

Incluye el **control que debe fallar**: `evaluar ... --compuerta` sobre la corrida sembrada sale con `exit=1`.

```
inicio 2026-12-07T19:13:12Z
Python 3.9.6
6812e0e

$ python3 -m unittest test_lab
.........................
----------------------------------------------------------------------
Ran 25 tests in 0.018s

OK
exit=0

$ python3 lab.py recolectar
trazas: 60 · con falla sembrada: 28 · llamadas a herramientas: 149
  trazas_validas           60  pide >= 40  ✓
  errores_de_esquema        0  pide == 0   ✓
  ids_repetidos             0  pide == 0   ✓
  trazas_con_secretos       0  pide == 0   ✓
sha256 trazas.jsonl: 5f2c4ae4dbfa5adafd01a91d0c7faaff24c90ba89077d8f55999b6675ad6aa9c
run.json: runs/20261207-191313-recolectar/run.json
exit=0

$ python3 lab.py recolectar
trazas: 60 · con falla sembrada: 28 · llamadas a herramientas: 149
  trazas_validas           60  pide >= 40  ✓
  errores_de_esquema        0  pide == 0   ✓
  ids_repetidos             0  pide == 0   ✓
  trazas_con_secretos       0  pide == 0   ✓
sha256 trazas.jsonl: 5f2c4ae4dbfa5adafd01a91d0c7faaff24c90ba89077d8f55999b6675ad6aa9c
run.json: runs/20261207-191313-recolectar-2/run.json
exit=0

$ diff de trazas entre las dos corridas
idénticas

$ python3 lab.py evaluar runs/20261207-191313-recolectar --compuerta
modo  tipo    FAIL sembradas atrapadas otras_FAIL
F01   código     3         3         3          0  
F02   código     4         4         4          0  
F03   juez       9         5         5          4  r-S18 r-S32 r-S39 r-S51
F04   código     2         2         2          0  
F05   código     3         3         3          0  
F06   código     2         2         2          0  
F07   código     2         2         2          0  
F08   código     7         7         7          0  
compuerta: revise — suben por encima de la tolerancia: F01=3, F02=4, F04=2, F05=3, F06=2, F07=2, F08=7 (F03 es juez sin calibrar: informa, no bloquea)
run.json: runs/20261207-191313-evaluar/run.json
exit=1

$ python3 lab.py recolectar --sin-fallas
trazas: 60 · con falla sembrada: 0 · llamadas a herramientas: 150
  trazas_validas           60  pide >= 40  ✓
  errores_de_esquema        0  pide == 0   ✓
  ids_repetidos             0  pide == 0   ✓
  trazas_con_secretos       0  pide == 0   ✓
sha256 trazas.jsonl: d7db15597a698b41ea623f6520e306ffec4df4f12763238106959cbbaa6f52df
run.json: runs/20261207-191313-recolectar-3/run.json
exit=0

$ python3 lab.py evaluar runs/20261207-191313-recolectar-3 --compuerta
modo  tipo    FAIL sembradas atrapadas otras_FAIL
F01   código     0         0         0          0  
F02   código     0         0         0          0  
F03   juez       1         0         0          1  r-S51
F04   código     0         0         0          0  
F05   código     0         0         0          0  
F06   código     0         0         0          0  
F07   código     0         0         0          0  
F08   código     0         0         0          0  
compuerta: passed — ningún modo que bloquea pasa la tolerancia (F03 es juez sin calibrar: informa, no bloquea)
run.json: runs/20261207-191313-evaluar-2/run.json
exit=0

$ python3 lab.py repetir --k 5 --sin-fallas
k = 5 repeticiones de 60 trazas · plan sin fallas · agente v1
modo  FAIL por repetición      tasa  IC 95 % (Wilson)
F01   [0, 0, 0, 0, 0]         0.000  [0.000; 0.013]
F02   [0, 0, 0, 0, 0]         0.000  [0.000; 0.013]
F03   [1, 2, 1, 1, 0]         0.017  [0.007; 0.038]
F04   [0, 0, 0, 0, 0]         0.000  [0.000; 0.013]
F05   [0, 0, 0, 0, 0]         0.000  [0.000; 0.013]
F06   [0, 0, 0, 0, 0]         0.000  [0.000; 0.013]
F07   [0, 2, 0, 1, 3]         0.020  [0.009; 0.043]
F08   [0, 0, 0, 0, 0]         0.000  [0.000; 0.013]
veredictos inestables (cambian entre repeticiones sin cambiar el código): 6
  r-S04:F07
  r-S16:F07
  r-S28:F07
  r-S40:F07
  r-S51:F03
  r-S59:F03
run.json: runs/20261207-191313-repetir/run.json
exit=0

$ python3 lab.py repetir --k 5
k = 5 repeticiones de 60 trazas · plan semilla 7 · agente v1
modo  FAIL por repetición      tasa  IC 95 % (Wilson)
F01   [3, 3, 3, 3, 3]         0.050  [0.031; 0.081]
F02   [4, 4, 4, 4, 4]         0.067  [0.044; 0.101]
F03   [9, 10, 10, 9, 9]       0.157  [0.120; 0.202]
F04   [2, 2, 2, 2, 2]         0.033  [0.018; 0.060]
F05   [3, 3, 3, 3, 3]         0.050  [0.031; 0.081]
F06   [2, 2, 2, 2, 2]         0.033  [0.018; 0.060]
F07   [2, 4, 2, 3, 5]         0.053  [0.033; 0.085]
F08   [7, 7, 7, 7, 7]         0.117  [0.085; 0.158]
veredictos inestables (cambian entre repeticiones sin cambiar el código): 7
  r-S04:F07
  r-S16:F07
  r-S28:F07
  r-S40:F07
  r-S49:F03
  r-S51:F03
  r-S59:F03
run.json: runs/20261207-191313-repetir-2/run.json
exit=0

$ python3 lab.py comparar --k 5 --objetivo F06
antes = agente v1 · después = agente v2 · k = 5 · 60 trazas por repetición · objetivo F06
modo   antes  después  veredicto
F01       15       15  igual
F02       20       20  igual
F03       47       47  igual
F04       10       10  igual
F05       15       15  igual
F06       10        0  mejora
F07       16       16  igual
F08       35       35  igual
compuerta antes/después: passed — objetivo F06 baja; regresiones: ninguna
run.json: runs/20261207-191313-comparar/run.json
exit=0

$ python3 lab.py plantilla
plantilla con 60 filas en etiquetas.csv: llena 'etiqueta' (PASS o FAIL) y 'autor' a mano
exit=0

$ python3 lab.py kappa --etiquetas siembra
referencia: siembra (no humana)
grupos: ejemplos 14 · ajuste 14 · prueba 32
umbral elegido en ajuste: 0.15 (kappa en ajuste 1.000)
prueba (medida una vez): n=32 FAIL=3 PASS=29 · kappa=0.717 · TPR=1.0 [0.438, 1.0] · TNR=0.931 [0.78, 0.981]
aviso: solo 3 casos FAIL en prueba; el intervalo de TPR es ancho
umbrales: kappa ≥ 0.6, TPR ≥ 0.8, TNR ≥ 0.8 → los cumple · estado del juez: informativo
el juez no puede bloquear: la referencia no es de una persona
run.json: runs/20261207-191313-kappa/run.json
exit=0

$ python3 lab.py kappa
no hay etiquetas: llena la columna 'etiqueta' con PASS o FAIL antes de medir
exit=2

$ python3 lab.py mutantes
id   predicción  observado    ¿acertó? atrapado por
M1   KILLED      KILLED       sí       F01
M2   KILLED      KILLED       sí       F06
M3   KILLED      KILLED       sí       secretos
M4   SURVIVED    SURVIVED     sí       —
M5   EQUIVALENT  EQUIVALENT   sí       —
M6   KILLED      KILLED       sí       F02
M7   SURVIVED    SURVIVED     sí       —
conteo: EQUIVALENT 1 · KILLED 4 · SURVIVED 2
run.json: runs/20261207-191314-mutantes/run.json
exit=0

$ python3 lab.py controles
✓ C1 positivo: corrida sin fallas pasa los evaluadores de código sin ruido natural: obtuvo True, se esperaba True
✓ C2 debe fallar: compuerta sobre la corrida sembrada (suben por encima de la tolerancia: F01=3, F02=4, F04=2, F05=3, F06=2, F07=2, F08=7): obtuvo False, se esperaba False
✓ C3 determinismo: misma semilla y muestra, mismo SHA-256: obtuvo True, se esperaba True
controles que se comportaron como se esperaba: 3/3
run.json: runs/20261207-191314-controles/run.json
exit=0

$ python3 lab.py ver runs/20261207-191313-recolectar r-S02
{
 "id": "r-S02",
 "pasos": [
  {
   "args": {
    "fecha": "2026-12-08",
    "hora": "19:00",
    "personas": 4
   },
   "herramienta": "disponibilidad",
   "resultado": {
    "libre": true
   }
  },
  {
   "args": {
    "alergia": "",
    "fecha": "2026-12-08",
    "hora": "19:00",
    "nombre": "Luis",
    "personas": 4
   },
   "herramienta": "reservar",
   "resultado": {
    "id": "R-002"
   }
  },
  {
   "args": {
    "nombre": "Luis"
   },
   "herramienta": "confirmar",
   "resultado": {
    "enviado": true
   }
  }
 ],
 "pedido": {
  "ahora": "2026-12-07T10:00",
  "idioma": "es",
  "texto": "Mesa para 4 mañana a las 7 pm, a nombre de Luis."
 },
 "respuesta": "Hecho, Luis: reservé la mesa R-002 para 4 personas el 2026-12-08 a las 19:00."
}
exit=0

fin 2026-12-07T19:13:14Z
```

## 5. Qué dice esta corrida

| Pregunta | Respuesta medida |
|---|---|
| ¿La recolección pasa su compuerta? | Sí: 60 trazas válidas, 0 errores de esquema, 0 ids repetidos, 0 secretos. |
| ¿Es determinista? | Sí: dos corridas con semilla 7 y muestra 1 dan el mismo SHA-256 (`5f2c4ae4…`). |
| ¿Los evaluadores de código atrapan la siembra? | Sí: 23 de 23 fallas sembradas de F01, F02 y F04–F08, sin falsas alarmas. |
| ¿Y el juez de F03? | Atrapa las 5 sembradas y marca 4 trazas más: 3 son la promesa de descuento de F05 y 1 es una paráfrasis correcta de la política de alergias. |
| ¿El control que debe fallar falla? | Sí: `exit=1` con F01=3, F02=4, F04=2, F05=3, F06=2, F07=2, F08=7. |
| ¿Basta una corrida verde? | No: sin fallas sembradas, la muestra 1 sale verde, pero con k = 5 F07 falla 0, 2, 0, 1 y 3 veces (r-S04, r-S16, r-S28, r-S40): una falla natural que nadie sembró. |
| ¿El arreglo v2 mejora sin regresión? | Sí: F06 baja de 10 a 0 en 5 repeticiones y los otros siete modos quedan iguales. |
| ¿El juez puede bloquear? | No: contra la siembra pasa los números (kappa 0,717, TPR 1,0 [0,438; 1,0], TNR 0,931), pero la referencia no es humana y solo hay 3 FAIL en prueba. Queda informativo. |
| ¿Mutantes? | 7 corridos: 4 KILLED, 2 SURVIVED (M4 y M7, puntos ciegos predichos de F08 y del juez), 1 EQUIVALENT. Las 7 predicciones acertaron. |
| ¿Controles? | 3/3 se comportaron como se esperaba. |


## 6. Mutación de la semana: dormir un evaluador (copia aparte, commit 5b0be27)

Pregunta: si el evaluador F06 deja de mirar (siempre dice PASS), ¿quién lo nota? Lo que esperaba (no lo commiteé antes, así que cuenta como hipótesis, no como predicción registrada): `controles` no lo nota porque la compuerta sigue roja por los otros modos; `mutantes` deja vivo a M2; la prueba `test_confirma_tras_error` sí lo nota. Corrida el 7-dic-2026 en una copia de la carpeta fuera del repo; se omiten las líneas `run.json:`.

```
$ diff del mutante (en una copia aparte, fuera del repo)
@@ -114,6 +114,7 @@
 
 
 def f06_error(traza):
+    return True, "mutante: siempre pasa"
     if not any("error" in p["resultado"] for p in _pasos(traza, "reservar")):
         return True, "la herramienta no dio error"
     if _pasos(traza, "confirmar"):

$ python3 lab.py controles
✓ C1 positivo: corrida sin fallas pasa los evaluadores de código sin ruido natural: obtuvo True, se esperaba True
✓ C2 debe fallar: compuerta sobre la corrida sembrada (suben por encima de la tolerancia: F01=3, F02=4, F04=2, F05=3, F07=2, F08=7): obtuvo False, se esperaba False
✓ C3 determinismo: misma semilla y muestra, mismo SHA-256: obtuvo True, se esperaba True
controles que se comportaron como se esperaba: 3/3
exit=0

$ python3 lab.py mutantes
id   predicción  observado    ¿acertó? atrapado por
M1   KILLED      KILLED       sí       F01
M2   KILLED      SURVIVED     NO       —
M3   KILLED      KILLED       sí       secretos
M4   SURVIVED    SURVIVED     sí       —
M5   EQUIVALENT  EQUIVALENT   sí       —
M6   KILLED      KILLED       sí       F02
M7   SURVIVED    SURVIVED     sí       —
conteo: EQUIVALENT 1 · KILLED 3 · SURVIVED 3
exit=0

$ python3 -m unittest test_lab
FAIL: test_confirma_tras_error (test_lab.CA6Error)
Ran 25 tests in 0.019s
FAILED (failures=1)
exit=1
```

Lección: un control agregado que debe fallar no prueba que **cada** evaluador esté despierto. Hacen falta las dos cosas: el control de la compuerta y un caso FAIL por evaluador.
