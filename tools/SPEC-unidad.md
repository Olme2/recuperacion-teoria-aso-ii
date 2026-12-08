# Especificación de una unidad (plantilla)

> **Para el Claude que arma el hub:** antes de lanzar agentes, copiá este archivo y completá todo lo que está entre `{{ }}` con los datos de la materia. Los agentes reciben la versión completa, nunca esta plantilla.

Vas a producir **un archivo**: `{{RUTA_REPO}}/data/mN.js` (N = número de unidad), con el resumen, el quiz, las preguntas de desarrollo y el glosario de esa unidad. Lo usa {{ALUMNO}} para rendir **{{EXAMEN}}** de **{{MATERIA}}** el **{{FECHA}}**. Todo en **{{IDIOMA_Y_REGISTRO}}**.

Antes de escribir, leé completos `{{RUTA_CALIBRACION}}/02-patron-evaluacion.md` (qué toma la cátedra y cómo arma los distractores) y la sección de tu unidad en `{{RUTA_CALIBRACION}}/01-inventario.md` (índice oficial).

## Fuente

{{LISTA_DE_PDFS_POR_UNIDAD_CON_RUTA}}

Texto ya extraído: `{{RUTA_TXT}}/<archivo>.txt`

**Diapositivas con el contenido sólo en imagen:** la lista de tu unidad está en el inventario, marcada [img]. Renderizá **cada una** y leela con la herramienta Read:
```
pdftoppm -r 90 -png -f P -l P <pdf> {{RUTA_IMG}}/mN-pP
```
Si no se lee, subí a `-r 140`. Transcribí su contenido al resumen. Si sigue sin leerse, anotalo en `fidelidad.huecos` y no lo completes de memoria.

## Reglas de fidelidad (no negociables)

1. **{{REGLA_CRITICA_DEL_DOMINIO}}**
   Ejemplos según la materia: comandos, flags y rutas en sistemas operativos; fórmulas, notación y nombres de teoremas en matemática; artículos y nombres de institutos en derecho; valores, unidades y normas en ingeniería.
   Todo eso sale **textual** del material. Si la cátedra tiene un error tipográfico, se cita su forma y al lado va la correcta, dentro de un bloque `agregado`.
2. **Lo que no está en el material va dentro de `<div class="agregado">`.** Sólo se agrega cuando hace falta para responder algo que la cátedra toma o para entender una diapositiva.
3. **Cada tema del índice oficial (objetivos y títulos de diapositiva) tiene desarrollo propio** en alguna sección. Prohibido derivar al PDF: el validador lo rechaza.
4. **Las definiciones van textuales** de la diapositiva, en una caja `def` que indica la página.
5. Si un objetivo del índice no tiene diapositivas, va en `auditoria` con estado `hueco` y en `fidelidad.huecos`. No se rellena.

## Cómo se escribe

- Cada sección **arranca por el problema que el tema resuelve** (1–2 frases); después va el contenido. Nada de relleno.
- Peso según el patrón: ⭐⭐⭐ = aparece en la mayoría de los exámenes; ⭐⭐ = aparece alguna vez; ⭐ = nunca. Se cubre todo el índice, pero lo ⭐⭐⭐ va con más profundidad, ejemplos y una caja `trampa`.
- **Rótulo de las cajas `trampa`:** la etiqueta es "Así lo toma la cátedra" **sólo** si la caja cita un examen real (código del patrón, ej. P25-T1 MC7). Si es una predicción, la etiqueta es "Así lo tomaría la cátedra".
- Tablas comparativas donde haya cosas que se confunden entre sí.
- Secciones numeradas en el orden del PDF.

### HTML permitido dentro de `html`, `intro`, `conexiones` y `modelo`

Sólo estas piezas:
```html
<p>…</p>  <ul><li>…</li></ul>  <ol>…</ol>  <b>…</b>  <i>…</i>  <code>…</code>
<h4>Subtítulo dentro de la sección</h4>
<div class="def"><b>Término</b><p>Definición textual.</p><span class="src">U2 p8</span></div>
<div class="tbl"><table><thead><tr><th>…</th></tr></thead><tbody><tr><td>…</td></tr></tbody></table></div>
<pre class="cmd">Texto literal de la cátedra (comando, fórmula, código)</pre>
<div class="trampa"><b>Así lo toma la cátedra</b><p>Ejemplo real del parcial y por qué engaña.</p></div>
<div class="agregado"><b>Agregado</b><p>Lo que no está en el material.</p></div>
<div class="ej"><b>Ejemplo</b><p>…</p></div>
```
Nada de estilos inline, scripts, imágenes, `<br>` ni otras clases.

## Formato del archivo

Generalo con un **script Python guardado en `{{RUTA_REPO}}/tools/gen/`**, nunca en una carpeta temporal, usando `json.dumps(obj, ensure_ascii=False, indent=1)`. Mirá `ejemplos/gen_m2-aso2.py`. El archivo debe ser exactamente `ASO.addUnit(<json>);`

```json
{
 "id": 2,
 "titulo": "Título oficial de la unidad",
 "corto": "Nombre corto para el menú",
 "fuente": "archivo.pdf (32 diapositivas)",
 "peso": 3,
 "intro": "<p>Qué problema resuelve la unidad y qué es lo que más toman.</p>",
 "secciones": [
  {"id": "m2-s1", "titulo": "…", "estrellas": 3, "pags": "p3–7", "html": "…"}
 ],
 "conexiones": "<ul><li>Con la unidad 3: …</li></ul>",
 "fidelidad": {"fuentes": "…", "agregado": "…", "huecos": "…"},
 "auditoria": [{"tema": "Objetivo: …", "seccion": "m2-s4", "estado": "cubierto"}],
 "glosario": [{"termino": "…", "def": "…", "seccion": "m2-s7"}],
 "quiz": [
  {"id": "m2-q01", "seccion": "m2-s9", "tema": "…", "pide": "verdaderas",
   "sobre": "…", "opciones": [{"t": "Afirmación", "v": true}, {"t": "…", "v": false}],
   "explicacion": "≥200 caracteres…"}
 ],
 "desarrollo": [
  {"id": "m2-d01", "seccion": "m2-s9", "real": "P25-T1 D4 o null",
   "pregunta": "Enunciado estilo cátedra.", "modelo": "<p>Respuesta modelo completa.</p>"}
 ]
}
```

- `auditoria`: **una fila por cada objetivo oficial y por cada título de diapositiva distinto** (sin portada ni "FIN").
- `glosario`: 12–25 términos, los que un alumno confundiría.
- `desarrollo`: {{CANTIDAD_DESARROLLO_POR_UNIDAD}}. Si el patrón tiene preguntas reales de tu unidad, van **todas** (con `real`), más variantes rotadas. La respuesta modelo cumple todo lo que el patrón dice que exige la cátedra: {{PARTES_QUE_EXIGE_LA_CATEDRA}}.
- **Pregunta ambigua del parcial** (admite dos lecturas, o el enunciado dice "si alguna"): la respuesta modelo presenta las dos lecturas y dice cuál escribir primero. Nunca una respuesta categórica que la cátedra podría corregir distinto.

## El quiz: {{N_PREGUNTAS}} preguntas con el formato real

Formato de la cátedra según el patrón: **{{FORMATO_REAL}}**.

Tipos de pregunta que acepta el hub (campo `pide`):
- `"verdaderas"` / `"falsas"`: el hub muestra el `enunciado` de `config.js` con `{pide}` y `{sobre}`. Las correctas son las que coinciden con `pide`. Hay entre 1 y n−1 correctas y la corrección es todo o nada.
- `"una"`: opción única. El hub muestra `sobre` como pregunta y hay **exactamente una** opción con `v: true`.

Reglas:
- `v` es **si la afirmación es verdadera**.
- 4 o 5 opciones. Si el formato es de varias correctas, variá cuántas son correctas.
- Proporción de tipos igual a la del patrón: {{PROPORCION_TIPOS}}.
- Distribución de las preguntas por tema según las ⭐.
- **Distractores según el patrón**, con los mecanismos que documenta `02-patron`. Ninguno descartable de un vistazo y ninguno absurdo.
- No repitas la misma afirmación con la misma polaridad.
- **Las opciones se mezclan en cada intento:** la explicación **nunca** nombra letras ("la a", "opción b"). Cada afirmación se nombra por su contenido. El validador lo rechaza.
- **Explicación ≥200 caracteres** que diga por qué cada opción está bien o mal.
- **Balance de longitud (lo mide el validador):** el porcentaje de preguntas donde la opción más larga es correcta tiene que estar a ±5 puntos de la proporción media de opciones correctas. Con opción única de 4 opciones, eso es 20–30 %. Además, el largo medio de correctas / incorrectas tiene que quedar entre 0,90 y 1,10. Si no pasa, alargá distractores o acortá correctas y volvé a medir.

## Notas de patrón para tu unidad

{{NOTAS_DE_PATRON_DE_ESTA_UNIDAD}}
(Qué preguntas reales hubo, textuales; qué temas son ⭐⭐⭐; distribución sugerida del quiz; errores tipográficos conocidos de la cátedra; diapositivas-imagen críticas.)

## Cierre obligatorio

1. `python3 {{RUTA_REPO}}/tools/validar.py {{RUTA_REPO}}/data/mN.js` **sin errores**.
2. Revisá la auditoría vos mismo: cada objetivo y cada título tiene que tener una sección con desarrollo real.
3. Respuesta final (para el coordinador, no para el alumno), breve:
   - métricas del validador;
   - diapositivas-imagen transcriptas y las que quedaron ilegibles;
   - agregados hechos;
   - dudas de fidelidad;
   - ruta del generador.
