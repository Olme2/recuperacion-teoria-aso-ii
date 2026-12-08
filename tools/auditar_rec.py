#!/usr/bin/env python3
"""Audita un módulo ampliado contra su base: nada de lo viejo se perdió ni cambió."""
import json, re, sys, random, collections
def load(p): return json.loads(re.match(r"ASO\.addUnit\((.*)\);?\s*$", open(p, encoding="utf-8").read().strip(), re.S).group(1))
n = sys.argv[1]
b = load(f"/home/claude/calibracion-rec/base/m{n}.js"); u = load(f"/home/claude/recuperacion-teoria-aso-ii/data/m{n}.js")
prob = []
bs = {s["id"]: s for s in b["secciones"]}; us = {s["id"]: s for s in u["secciones"]}
for k, s in bs.items():
    if us.get(k) != s: prob.append(f"sección {k} cambiada o perdida")
bq = {q["id"]: q for q in b["quiz"]}; uq = {q["id"]: q for q in u["quiz"]}
for k, q in bq.items():
    if uq.get(k) != q: prob.append(f"pregunta {k} cambiada o perdida")
for g in b["glosario"]:
    if g not in u["glosario"]: prob.append(f"glosario perdido: {g['termino']}")
if b["desarrollo"] != u["desarrollo"]: prob.append("desarrollo cambiado")
for a in b["auditoria"]:
    if a not in u["auditoria"]: prob.append(f"auditoría perdida: {a['tema']}")
for k in ("fuentes", "agregado"):
    if not u["fidelidad"][k].startswith(b["fidelidad"][k][:60]): prob.append(f"fidelidad.{k} reescrita")
if u["secciones"][0]["id"] != f"m{n}-sp": prob.append("la sección del profe no está primera")
nuevas = [q for q in u["quiz"] if q["id"] not in bq]
cnt = collections.Counter(sum(o["v"] for o in q["opciones"]) for q in nuevas if q["pide"] == "cuales")
sing = [q["id"] for q in nuevas if sum(o["v"] for o in q["opciones"]) > 1 and re.search(r"¿Cuál de las siguientes|¿Qué (tipo|componente|herramienta) (?!o )", q["sobre"])]
names = re.findall(r"Guadalupe|Mariano|Lionel|Rodr[ií]guez|G[oó]mez|Olmedo|Le[oó]n\b", json.dumps(u, ensure_ascii=False))
print(f"M{n}: base intacta={'SÍ' if not prob else 'NO'} · nuevas={len(nuevas)} · reparto correctas={dict(sorted(cnt.items()))} · enunciado singular con >1 correcta={sing} · nombres={sorted(set(names))}")
for p in prob[:10]: print("  PROBLEMA", p)
sp = u["secciones"][0]; print(f"  sección profe: {len(re.sub('<[^>]+>','',sp['html']))} caracteres · cajas agregado: {sp['html'].count('class=\"agregado\"')} · trampas: {sp['html'].count('class=\"trampa\"')}")
random.seed(int(n)); 
for q in random.sample(nuevas, 2):
    print(f"\n  [{q['id']}] {q['sobre']}")
    for o in q["opciones"]: print(f"     {'✔' if o['v'] else '·'} {o['t']}")
