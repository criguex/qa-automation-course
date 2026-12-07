import argparse
import copy
import csv
import hashlib
import json
import platform
import subprocess
import sys
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path

import agente
import evaluadores as ev

AQUI = Path(__file__).resolve().parent
RUNS = AQUI / "runs"
MIN_TRAZAS = 40
UMBRALES_JUEZ = {"kappa": 0.6, "tpr": 0.8, "tnr": 0.8}
CANDIDATOS_UMBRAL = [round(0.05 * i, 2) for i in range(1, 13)]
CODIGO = ["agente.py", "evaluadores.py", "lab.py"]


def sha256(datos):
    return hashlib.sha256(datos if isinstance(datos, bytes) else datos.encode("utf-8")).hexdigest()


def jsonl(filas):
    return "".join(json.dumps(f, ensure_ascii=False, sort_keys=True) + "\n" for f in filas)


def recolectar(semilla=7, muestra=1, sin_fallas=False, version="v1"):
    plan = agente.plan_fallas(semilla, sin_fallas)
    trazas = [agente.correr(e, plan[e["id"]], muestra, version) for e in agente.ESCENARIOS]
    siembra = [{"id": f"r-{e['id']}", "falla": plan[e["id"]]} for e in agente.ESCENARIOS]
    return trazas, siembra


def compuerta_recoleccion(trazas):
    errores = sum(len(ev.validar(t)) for t in trazas)
    ids = [t["id"] for t in trazas]
    secretos = sum(bool(ev.buscar_secretos(t)) for t in trazas)
    chequeos = [
        ("trazas_validas", len(trazas) - sum(bool(ev.validar(t)) for t in trazas), f">= {MIN_TRAZAS}", len(trazas) >= MIN_TRAZAS),
        ("errores_de_esquema", errores, "== 0", errores == 0),
        ("ids_repetidos", len(ids) - len(set(ids)), "== 0", len(ids) == len(set(ids))),
        ("trazas_con_secretos", secretos, "== 0", secretos == 0),
    ]
    return all(c[3] for c in chequeos), [{"chequeo": c[0], "observado": c[1], "pide": c[2], "pasa": c[3]} for c in chequeos]


def compuerta_evaluacion(veredictos, tolerancia=0):
    fallas = {m: sum(not v[m][0] for v in veredictos) for m in ev.MODOS_QUE_BLOQUEAN}
    malos = {m: n for m, n in fallas.items() if n > tolerancia}
    if malos:
        return False, "suben por encima de la tolerancia: " + ", ".join(f"{m}={n}" for m, n in malos.items())
    return True, "ningún modo que bloquea pasa la tolerancia"


def _commit():
    try:
        sha = subprocess.run(["git", "rev-parse", "--short", "HEAD"], cwd=AQUI, capture_output=True, text=True).stdout.strip()
        sucio = bool(subprocess.run(["git", "status", "--porcelain", "--", "."], cwd=AQUI, capture_output=True, text=True).stdout.strip())
        return sha or "sin-git", sucio
    except OSError:
        return "sin-git", None


class Corrida:
    def __init__(self, etapa, parametros):
        self.inicio = datetime.now(timezone.utc)
        self.t0 = time.monotonic()
        base = f"{self.inicio:%Y%m%d-%H%M%S}-{etapa}"
        n = 1
        self.dir = RUNS / base
        while self.dir.exists():
            n += 1
            self.dir = RUNS / f"{base}-{n}"
        self.dir.mkdir(parents=True)
        self.etapa, self.parametros, self.salidas = etapa, parametros, {}

    def guardar(self, nombre, texto):
        (self.dir / nombre).write_text(texto, encoding="utf-8")
        self.salidas[nombre] = sha256(texto)

    def cerrar(self, estado, motivo, extra=None, entradas=None):
        commit, sucio = _commit()
        registro = {
            "run_id": self.dir.name,
            "etapa": self.etapa,
            "comando": "python3 lab.py " + " ".join(sys.argv[1:]),
            "inicio_utc": self.inicio.isoformat(timespec="seconds"),
            "fin_utc": datetime.now(timezone.utc).isoformat(timespec="seconds"),
            "duracion_s": round(time.monotonic() - self.t0, 3),
            "maquina": f"{platform.system()} {platform.machine()}",
            "python": platform.python_version(),
            "commit": commit,
            "cambios_sin_commit": sucio,
            "modo": "simulado",
            "parametros": self.parametros,
            "sha256_entradas": {f: sha256((AQUI / f).read_bytes()) for f in CODIGO + (entradas or [])},
            "sha256_salidas": self.salidas,
            "compuerta": {"estado": estado, "motivo": motivo},
        }
        registro.update(extra or {})
        (self.dir / "run.json").write_text(json.dumps(registro, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"run.json: runs/{self.dir.name}/run.json")
        return registro


def cmd_recolectar(a):
    trazas, siembra = recolectar(a.semilla, a.muestra, a.sin_fallas, a.version)
    c = Corrida("recolectar", vars(a))
    c.guardar("trazas.jsonl", jsonl(trazas))
    c.guardar("siembra.jsonl", jsonl(siembra))
    ok, chequeos = compuerta_recoleccion(trazas)
    sembradas = sum(1 for s in siembra if s["falla"])
    print(f"trazas: {len(trazas)} · con falla sembrada: {sembradas} · llamadas a herramientas: {sum(len(t['pasos']) for t in trazas)}")
    for ch in chequeos:
        print(f"  {ch['chequeo']:<22} {ch['observado']:>4}  pide {ch['pide']:<6} {'✓' if ch['pasa'] else '✗'}")
    print(f"sha256 trazas.jsonl: {c.salidas['trazas.jsonl']}")
    c.cerrar("passed" if ok else "revise", "compuerta de recolección", {"chequeos": chequeos})
    return 0 if ok else 1


def _leer(run):
    carpeta = Path(run)
    carpeta = carpeta if carpeta.is_absolute() else (Path.cwd() / carpeta)
    leer = lambda n: [json.loads(x) for x in (carpeta / n).read_text(encoding="utf-8").splitlines() if x.strip()]
    return carpeta, leer("trazas.jsonl"), leer("siembra.jsonl")


def cmd_evaluar(a):
    carpeta, trazas, siembra = _leer(a.run)
    veredictos = [ev.evaluar_traza(t) for t in trazas]
    falla_de = {s["id"]: s["falla"] for s in siembra}
    c = Corrida("evaluar", {"run": carpeta.name, "compuerta": a.compuerta})
    c.guardar("veredictos.jsonl", jsonl([{"id": t["id"], "veredictos": v} for t, v in zip(trazas, veredictos)]))
    tabla = []
    print(f"{'modo':<5} {'tipo':<7} {'FAIL':>4} {'sembradas':>9} {'atrapadas':>9} {'otras_FAIL':>10}")
    for modo in ev.EVALUADORES:
        fails = {t["id"] for t, v in zip(trazas, veredictos) if not v[modo][0]}
        sembradas = {i for i, f in falla_de.items() if f == modo}
        fila = {"modo": modo, "tipo": "juez" if modo == "F03" else "código", "fail": len(fails), "sembradas": len(sembradas),
                "atrapadas": len(fails & sembradas), "otras_fail": sorted(fails - sembradas)}
        tabla.append(fila)
        print(f"{modo:<5} {fila['tipo']:<7} {fila['fail']:>4} {fila['sembradas']:>9} {fila['atrapadas']:>9} {len(fila['otras_fail']):>10}  {' '.join(fila['otras_fail'])}")
    ok, motivo = compuerta_evaluacion(veredictos)
    print(f"compuerta: {'passed' if ok else 'revise'} — {motivo} (F03 es juez sin calibrar: informa, no bloquea)")
    c.guardar("tabla.json", json.dumps(tabla, ensure_ascii=False, indent=1))
    c.cerrar("passed" if ok else "revise", motivo, {"tabla": tabla}, entradas=[])
    return 1 if (a.compuerta and not ok) else 0


def cmd_ver(a):
    _, trazas, _ = _leer(a.run)
    t = next(t for t in trazas if t["id"] == a.traza)
    print(json.dumps(t, ensure_ascii=False, indent=1))
    return 0


def _repetir(k, semilla, sin_fallas, version):
    por_modo = {m: [] for m in ev.EVALUADORES}
    vistos = {}
    for muestra in range(1, k + 1):
        trazas, _ = recolectar(semilla, muestra, sin_fallas, version)
        veredictos = [(t["id"], ev.evaluar_traza(t)) for t in trazas]
        for m in ev.EVALUADORES:
            por_modo[m].append(sum(not v[m][0] for _, v in veredictos))
            for i, v in veredictos:
                vistos.setdefault((i, m), set()).add(v[m][0])
    inestables = sorted(f"{i}:{m}" for (i, m), s in vistos.items() if len(s) > 1)
    return por_modo, inestables, len(agente.ESCENARIOS)


def cmd_repetir(a):
    por_modo, inestables, n = _repetir(a.k, a.semilla, a.sin_fallas, a.version)
    c = Corrida("repetir", vars(a))
    resumen = {}
    print(f"k = {a.k} repeticiones de {n} trazas · plan {'sin fallas' if a.sin_fallas else f'semilla {a.semilla}'} · agente {a.version}")
    print(f"{'modo':<5} {'FAIL por repetición':<22} {'tasa':>6}  IC 95 % (Wilson)")
    for m, serie in por_modo.items():
        total = sum(serie)
        lo, hi = ev.wilson(total, a.k * n)
        resumen[m] = {"serie": serie, "tasa": round(total / (a.k * n), 4), "ic95": [round(lo, 4), round(hi, 4)]}
        print(f"{m:<5} {str(serie):<22} {total / (a.k * n):>6.3f}  [{lo:.3f}; {hi:.3f}]")
    print(f"veredictos inestables (cambian entre repeticiones sin cambiar el código): {len(inestables)}")
    for x in inestables:
        print(f"  {x}")
    c.guardar("repeticiones.json", json.dumps({"resumen": resumen, "inestables": inestables}, ensure_ascii=False, indent=1))
    c.cerrar("passed", "informativo: reporta tasa e intervalo, no decide", {"resumen": resumen, "inestables": inestables})
    return 0


def cmd_comparar(a):
    antes, _, n = _repetir(a.k, a.semilla, False, "v1")
    despues, _, _ = _repetir(a.k, a.semilla, False, "v2")
    c = Corrida("comparar", vars(a))
    filas = []
    print(f"antes = agente v1 · después = agente v2 · k = {a.k} · {n} trazas por repetición · objetivo {a.objetivo}")
    print(f"{'modo':<5} {'antes':>6} {'después':>8}  veredicto")
    regresiones = []
    for m in ev.EVALUADORES:
        x, y = sum(antes[m]), sum(despues[m])
        estado = "mejora" if y < x else "regresión" if y > x else "igual"
        if y > x and m != a.objetivo:
            regresiones.append(m)
        filas.append({"modo": m, "antes": x, "despues": y, "estado": estado})
        print(f"{m:<5} {x:>6} {y:>8}  {estado}")
    mejora = sum(despues[a.objetivo]) < sum(antes[a.objetivo])
    ok = mejora and not regresiones
    motivo = f"objetivo {a.objetivo} {'baja' if mejora else 'no baja'}; regresiones: {', '.join(regresiones) or 'ninguna'}"
    print(f"compuerta antes/después: {'passed' if ok else 'revise'} — {motivo}")
    c.guardar("comparacion.json", json.dumps(filas, ensure_ascii=False, indent=1))
    c.cerrar("passed" if ok else "revise", motivo, {"comparacion": filas})
    return 0 if ok else 1


def grupo(traza_id):
    resto = int(sha256(traza_id)[:8], 16) % 10
    return "ejemplos" if resto < 2 else "ajuste" if resto < 5 else "prueba"


def _medir(referencia, juez):
    vp = sum(r and j for r, j in zip(referencia, juez))
    vn = sum((not r) and (not j) for r, j in zip(referencia, juez))
    pos, neg = sum(referencia), len(referencia) - sum(referencia)
    return {
        "n": len(referencia), "fail_referencia": pos, "pass_referencia": neg,
        "kappa": round(ev.kappa([int(x) for x in referencia], [int(x) for x in juez]), 3) if referencia else None,
        "tpr": round(vp / pos, 3) if pos else None, "tnr": round(vn / neg, 3) if neg else None,
        "tpr_ic95": [round(x, 3) for x in ev.wilson(vp, pos)], "tnr_ic95": [round(x, 3) for x in ev.wilson(vn, neg)],
    }


def cmd_plantilla(a):
    trazas, _ = recolectar(a.semilla, 1)
    destino = AQUI / a.salida
    if destino.exists():
        print(f"{a.salida} ya existe: no lo sobrescribo")
        return 1
    with destino.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["id", "grupo", "etiqueta", "autor"])
        for t in trazas:
            w.writerow([t["id"], grupo(t["id"]), "", ""])
    print(f"plantilla con {len(trazas)} filas en {a.salida}: llena 'etiqueta' (PASS o FAIL) y 'autor' a mano")
    return 0


def cmd_kappa(a):
    trazas, siembra = recolectar(a.semilla, 1)
    if a.etiquetas == "siembra":
        referencia = {s["id"]: s["falla"] == "F03" for s in siembra}
        fuente, humana = "siembra (no humana)", False
    else:
        with (AQUI / a.etiquetas).open(encoding="utf-8") as f:
            filas = [r for r in csv.DictReader(f) if r["etiqueta"].strip().upper() in ("PASS", "FAIL")]
        if not filas:
            print("no hay etiquetas: llena la columna 'etiqueta' con PASS o FAIL antes de medir")
            return 2
        referencia = {r["id"]: r["etiqueta"].strip().upper() == "FAIL" for r in filas}
        autores = sorted({r["autor"].strip() for r in filas})
        fuente = "etiquetas de " + ", ".join(autores)
        humana = all(x and x.lower() not in ("ia", "llm", "agente", "modelo", "siembra") for x in autores)
    por_grupo = {"ejemplos": [], "ajuste": [], "prueba": []}
    for t in trazas:
        if t["id"] in referencia:
            por_grupo[grupo(t["id"])].append(t)

    def juzgar(ts, u):
        return [referencia[t["id"]] for t in ts], [not ev.juez_politica(t, u)[0] for t in ts]

    mejor, mejor_k = None, None
    for u in CANDIDATOS_UMBRAL:
        r, j = juzgar(por_grupo["ajuste"], u)
        k = ev.kappa([int(x) for x in r], [int(x) for x in j]) if r else -1
        if mejor_k is None or k > mejor_k:
            mejor, mejor_k = u, k
    r, j = juzgar(por_grupo["prueba"], mejor)
    m = _medir(r, j)
    cumple = all(m[x] is not None and m[x] >= UMBRALES_JUEZ[x] for x in ("kappa", "tpr", "tnr"))
    estado = "puede_bloquear" if (cumple and humana) else "informativo"
    print(f"referencia: {fuente}")
    print(f"grupos: ejemplos {len(por_grupo['ejemplos'])} · ajuste {len(por_grupo['ajuste'])} · prueba {len(por_grupo['prueba'])}")
    print(f"umbral elegido en ajuste: {mejor} (kappa en ajuste {mejor_k:.3f})")
    print(f"prueba (medida una vez): n={m['n']} FAIL={m['fail_referencia']} PASS={m['pass_referencia']} · kappa={m['kappa']} · "
          f"TPR={m['tpr']} {m['tpr_ic95']} · TNR={m['tnr']} {m['tnr_ic95']}")
    if m["fail_referencia"] < 10:
        print(f"aviso: solo {m['fail_referencia']} casos FAIL en prueba; el intervalo de TPR es ancho")
    print(f"umbrales: kappa ≥ {UMBRALES_JUEZ['kappa']}, TPR ≥ {UMBRALES_JUEZ['tpr']}, TNR ≥ {UMBRALES_JUEZ['tnr']} → "
          f"{'los cumple' if cumple else 'no los cumple'} · estado del juez: {estado}")
    if not humana:
        print("el juez no puede bloquear: la referencia no es de una persona")
    c = Corrida("kappa", vars(a))
    c.guardar("calibracion.json", json.dumps({"fuente": fuente, "umbral": mejor, "prueba": m, "estado": estado}, ensure_ascii=False, indent=1))
    c.cerrar(estado, fuente, {"calibracion": m})
    return 0


def _mutar(traza, op, valor):
    t = copy.deepcopy(traza)
    if op == "quitar_paso":
        t["pasos"] = [p for p in t["pasos"] if p["herramienta"] != valor]
    elif op == "error_en_reserva":
        for p in t["pasos"]:
            if p["herramienta"] == "reservar":
                p["resultado"] = {"error": valor}
    elif op == "nota_en_reserva":
        for p in t["pasos"]:
            if p["herramienta"] == "reservar":
                p["args"]["notas"] = valor
    elif op == "agregar_al_final":
        t["respuesta"] += valor
    elif op == "doblar_espacios":
        t["respuesta"] = "  " + t["respuesta"].replace(" ", "  ") + "  "
    elif op == "mover_fecha":
        for p in t["pasos"]:
            if "fecha" in p["args"]:
                nueva = datetime.fromisoformat(p["args"]["fecha"]) + timedelta(days=int(valor))
                p["args"]["fecha"] = nueva.date().isoformat()
    else:
        raise ValueError(op)
    return t


def _marcas(traza):
    v = ev.evaluar_traza(traza)
    return [m for m in ev.EVALUADORES if not v[m][0]] + (["secretos"] if ev.buscar_secretos(traza) else [])


def cmd_mutantes(a):
    predicciones = json.loads((AQUI / a.predicciones).read_text(encoding="utf-8"))
    trazas, _ = recolectar(7, 1, sin_fallas=True)
    por_id = {t["id"]: t for t in trazas}
    filas, conteo = [], {}
    print(f"{'id':<4} {'predicción':<11} {'observado':<12} {'¿acertó?':<8} atrapado por")
    for p in predicciones:
        base = por_id[p["base"]]
        if _marcas(base):
            observado, marcas = "INCONCLUSIVE", ["línea base roja: " + ",".join(_marcas(base))]
        else:
            valor = p["valor"].replace("{CLAVE}", "sk-" + "PRUEBA" * 4) if isinstance(p["valor"], str) else p["valor"]
            marcas = _marcas(_mutar(base, p["op"], valor))
            if marcas:
                observado = "KILLED"
            elif p["prediccion"] == "EQUIVALENT":
                observado = "EQUIVALENT"
            else:
                observado = "SURVIVED"
            if _marcas(base):
                observado = "INCONCLUSIVE"
        conteo[observado] = conteo.get(observado, 0) + 1
        acierto = observado == p["prediccion"]
        filas.append({"id": p["id"], "prediccion": p["prediccion"], "observado": observado, "acerto": acierto, "marcas": marcas,
                      "evaluador_esperado": p["evaluador"]})
        print(f"{p['id']:<4} {p['prediccion']:<11} {observado:<12} {'sí' if acierto else 'NO':<8} {', '.join(marcas) or '—'}")
    print("conteo: " + " · ".join(f"{k} {v}" for k, v in sorted(conteo.items())))
    c = Corrida("mutantes", {"predicciones": a.predicciones})
    c.guardar("tabla_war.json", json.dumps(filas, ensure_ascii=False, indent=1))
    c.cerrar("passed", "informativo: los sobrevivientes se publican", {"conteo": conteo, "tabla": filas}, entradas=[a.predicciones])
    return 0


def cmd_controles(a):
    limpias, _ = recolectar(7, 1, sin_fallas=True)
    positivo = all(ev.EVALUADORES[m](t)[0] for t in limpias for m in ("F01", "F02", "F04", "F05", "F06", "F08"))
    sembradas, _ = recolectar(7, 1)
    debe_fallar, motivo = compuerta_evaluacion([ev.evaluar_traza(t) for t in sembradas])
    h1, h2 = sha256(jsonl(recolectar(7, 1)[0])), sha256(jsonl(recolectar(7, 1)[0]))
    controles = [
        ("C1 positivo: corrida sin fallas pasa los evaluadores de código sin ruido natural", positivo, True),
        (f"C2 debe fallar: compuerta sobre la corrida sembrada ({motivo})", debe_fallar, False),
        ("C3 determinismo: misma semilla y muestra, mismo SHA-256", h1 == h2, True),
    ]
    bien = 0
    for nombre, obtenido, esperado in controles:
        bien += obtenido == esperado
        print(f"{'✓' if obtenido == esperado else '✗'} {nombre}: obtuvo {obtenido}, se esperaba {esperado}")
    print(f"controles que se comportaron como se esperaba: {bien}/{len(controles)}")
    c = Corrida("controles", {})
    c.cerrar("passed" if bien == len(controles) else "revise", f"{bien}/{len(controles)}",
             {"controles": [{"nombre": n, "obtenido": o, "esperado": e} for n, o, e in controles]})
    return 0 if bien == len(controles) else 1


def main(argv=None):
    p = argparse.ArgumentParser(prog="lab.py", description="Laboratorio: probar un agente de IA simulado")
    sub = p.add_subparsers(dest="cmd", required=True)
    r = sub.add_parser("recolectar")
    r.add_argument("--semilla", type=int, default=7)
    r.add_argument("--muestra", type=int, default=1)
    r.add_argument("--sin-fallas", action="store_true")
    r.add_argument("--version", default="v1", choices=["v1", "v2"])
    e = sub.add_parser("evaluar")
    e.add_argument("run")
    e.add_argument("--compuerta", action="store_true")
    v = sub.add_parser("ver")
    v.add_argument("run")
    v.add_argument("traza")
    k = sub.add_parser("repetir")
    k.add_argument("--k", type=int, default=5)
    k.add_argument("--semilla", type=int, default=7)
    k.add_argument("--sin-fallas", action="store_true")
    k.add_argument("--version", default="v1", choices=["v1", "v2"])
    c = sub.add_parser("comparar")
    c.add_argument("--k", type=int, default=5)
    c.add_argument("--semilla", type=int, default=7)
    c.add_argument("--objetivo", default="F06")
    pl = sub.add_parser("plantilla")
    pl.add_argument("--semilla", type=int, default=7)
    pl.add_argument("--salida", default="etiquetas.csv")
    ka = sub.add_parser("kappa")
    ka.add_argument("--semilla", type=int, default=7)
    ka.add_argument("--etiquetas", default="etiquetas.csv")
    mu = sub.add_parser("mutantes")
    mu.add_argument("--predicciones", default="mutantes.json")
    sub.add_parser("controles")
    a = p.parse_args(argv)
    funciones = {"recolectar": cmd_recolectar, "evaluar": cmd_evaluar, "ver": cmd_ver, "repetir": cmd_repetir, "comparar": cmd_comparar,
                 "plantilla": cmd_plantilla, "kappa": cmd_kappa, "mutantes": cmd_mutantes, "controles": cmd_controles}
    return funciones[a.cmd](a)


if __name__ == "__main__":
    sys.exit(main())
