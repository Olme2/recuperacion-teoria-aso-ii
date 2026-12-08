# -*- coding: utf-8 -*-
import json, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from m4_secciones import SECCIONES
from m4_quiz import QUIZ
from m4_resto import INTRO, CONEXIONES, FIDELIDAD, DESARROLLO, GLOSARIO, AUDITORIA

u = {
 "id": 4,
 "titulo": "IPv4, IPv6, servicios DHCP y DNS",
 "corto": "IP, DHCP y DNS",
 "fuente": "aaso_mod_4_2026.pdf (72 diapositivas; incluye la sección \"Módulo 5: Conceptos de IPv6\", p54–71)",
 "peso": 3,
 "intro": INTRO,
 "secciones": SECCIONES,
 "conexiones": CONEXIONES,
 "fidelidad": FIDELIDAD,
 "auditoria": [{"tema": t, "seccion": s, "estado": "cubierto"} for t, s in AUDITORIA],
 "glosario": [{"termino": t, "def": d, "seccion": s} for t, d, s in GLOSARIO],
 "quiz": QUIZ,
 "desarrollo": DESARROLLO,
}
out = "/home/claude/aso2-estudio/data/m4.js"
with open(out, "w", encoding="utf-8") as f:
    f.write("ASO.addUnit(" + json.dumps(u, ensure_ascii=False, indent=1) + ");\n")
print("ok", out)
