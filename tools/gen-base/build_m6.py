#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import json, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from m6_secciones import INTRO, S, CONEXIONES, FIDELIDAD, AUDITORIA, GLOSARIO, DESARROLLO
from m6_quiz import QUIZ

quiz = []
for i, (sec, tema, pide, sobre, ops, expl) in enumerate(QUIZ, 1):
    quiz.append({"id": f"m6-q{i:02d}", "seccion": sec, "tema": tema, "pide": pide, "sobre": sobre,
                 "opciones": [{"t": t, "v": v} for t, v in ops], "explicacion": expl})

u = {
    "id": 6,
    "titulo": "Directivas de grupo y hardening de servidores",
    "corto": "GPO y hardening",
    "fuente": "aaso_mod_6_2026.pdf (38 diapositivas)",
    "peso": 1,
    "intro": INTRO,
    "secciones": S,
    "conexiones": CONEXIONES,
    "fidelidad": FIDELIDAD,
    "auditoria": [{"tema": t, "seccion": s, "estado": e} for t, s, e in AUDITORIA],
    "glosario": [{"termino": t, "def": d, "seccion": s} for t, d, s in GLOSARIO],
    "quiz": quiz,
    "desarrollo": DESARROLLO,
}
out = "/home/claude/aso2-estudio/data/m6.js"
with open(out, "w", encoding="utf-8") as f:
    f.write("ASO.addUnit(" + json.dumps(u, ensure_ascii=False, indent=1) + ");\n")

# métricas propias
from collections import Counter
c = Counter()
for q in quiz:
    corr = [o for o in q["opciones"] if o["v"] == (q["pide"] == "verdaderas")]
    ml = max(q["opciones"], key=lambda o: len(o["t"]))
    c[(len(corr), len(q["opciones"]))] += 1
    print(q["id"], q["pide"][:1], len(corr), "/", len(q["opciones"]), "larga=OK" if ml in corr else "larga=no",
          [len(o["t"]) for o in q["opciones"]], [int(o in corr) for o in q["opciones"]])
print(c)
