# Especificación: ampliar un módulo para el recuperatorio de ASO II

Contexto: Valentino desaprobó el teórico del Primer Parcial de Administración de Sistemas Operativos II (FACET-UNT) y recupera el **jueves 10/12/2026 a las 14:00**. El profesor dijo que el recuperatorio va a ser "muy, muy parecido al primer parcial, corto" y "casi con seguridad" multiple choice. Escribí todo en español rioplatense (vos).

Vas a **AMPLIAR** (no regenerar) un módulo que ya existe y está aprobado: `/home/claude/calibracion-rec/base/mN.js`. Ese archivo tiene resumen, quiz de 40 preguntas, glosario y desarrollo. **Nada de eso se borra ni se reescribe.**

## Fuentes (leelas completas antes de escribir)

1. `/home/claude/calibracion-rec/consulta1-correccion-parcial.md`: el profe corrige el Primer Parcial pregunta por pregunta, con las opciones reales y el porqué de cada una. **Es la evidencia más importante.**
2. `/home/claude/calibracion-rec/consulta2-general.md`: consultas de alumnos y respuestas del profe.
3. `/home/claude/calibracion-rec/base/mN.js`: tu módulo actual.
4. `/home/claude/calibracion-rec/02-patron-evaluacion.md` (parciales anteriores) y la sección de tu módulo en `01-inventario.md`.
5. Texto del PDF del módulo: `/home/claude/calibracion-rec/txt/*aaso_mod_N*.txt`. Los PDFs originales están en `/mnt/user-data/attachments/9e71f653-b162-5302-b9b8-e16d919444bf/`. Si necesitás una diapositiva-imagen, renderizala con `pdftoppm -r 100 -png -f P -l P <pdf> /tmp/claude-0/-home-claude/9e71f653-b162-5302-b9b8-e16d919444bf/scratchpad/rec-img/mN-pP` y leela con Read.

## Qué producís

Un generador `/home/claude/recuperacion-teoria-aso-ii/tools/gen/rec_mN.py` que:
1. lee el JSON de `base/mN.js` (formato `ASO.addUnit(<json>);`);
2. le **agrega** lo de abajo;
3. escribe `/home/claude/recuperacion-teoria-aso-ii/data/mN.js` con `json.dumps(obj, ensure_ascii=False, indent=1)`, en el mismo formato `ASO.addUnit(...);`.

### A. Una sección nueva al **principio** de `secciones`

- `id`: `"mN-sp"`, `titulo`: `"Lo que dijo el profe en las consultas"`, `estrellas`: 3, `pags`: `"consultas dic. 2026"`.
- Contenido: todo lo que las dos consultas dicen sobre temas de tu módulo, organizado por tema:
  - **Preguntas del Primer Parcial de tu módulo**: enunciado, cada opción, si era correcta y el **porqué que dio el profe**. Citá sus frases textuales entre comillas, en caja `trampa` con el rótulo "Así lo toma la cátedra".
  - **Explicaciones de la consulta general** sobre tu módulo, condensadas pero sin perder ningún dato. Lo que el profe marcó explícitamente como verdadero o falso va textual.
  - **Contradicciones** entre lo que dijo el profe y el material o el conocimiento técnico estándar (ver la lista de abajo). Van en una caja `agregado` con dos líneas: "Para el examen:" (lo que dijo el profe, porque es quien corrige) y "Técnicamente:". No se esconden ni se resuelven en silencio.
- **No nombres a ningún alumno ni persona** (el repo es público). Decí "un alumno" o "el profesor".
- HTML permitido: el mismo de `tools/SPEC-unidad.md` (`p`, `ul`, `ol`, `b`, `i`, `code`, `h4`, `div.def`, `div.tbl>table`, `pre.cmd`, `div.trampa`, `div.agregado`, `div.ej`). Sin `<br>` ni estilos.

### B. 30 preguntas nuevas en el formato del parcial, **agregadas** al final de `quiz`

Así era el parcial real, según la consulta 1:
- Una pregunta con enunciado completo, muchas veces un **caso** ("Un administrador instala Windows Server 2012 formato Server Core en un servidor que…", "Una empresa necesita que…", "Una organización tiene varios dominios…"), o "¿Cuál o cuáles son…?" / "¿Cuál de las siguientes afirmaciones describe correctamente…?".
- 4 opciones (a veces 5), cada una una afirmación completa.
- **No se avisa cuántas son correctas.** En el parcial real la mayoría tenía **una sola** correcta, algunas dos y una tres. El alumno venía entrenado con quizzes donde casi siempre había 2–3 correctas y marcó de más. Este quiz tiene que corregir eso.

Formato JSON de cada pregunta:
```json
{"id": "mN-r01", "seccion": "mN-sX", "tema": "…", "pide": "cuales",
 "sobre": "Enunciado completo de la pregunta, como en el parcial.",
 "opciones": [{"t": "…", "v": true}, {"t": "…", "v": false}, …],
 "explicacion": "≥200 caracteres…"}
```
En `"pide": "cuales"`, `v: true` significa **opción correcta** (hay que marcarla).

Reglas:
- **Cantidad de correctas**: de las 30, **15 con una sola**, 9 con dos y 6 con tres. Mezcladas, sin patrón por tema.
- **El enunciado no delata la cantidad.** Usá "¿Cuál o cuáles…?" o "¿Qué componente o componentes…?" en la mayoría. Un enunciado en singular ("¿Cuál de las siguientes afirmaciones describe correctamente…?") sólo en preguntas de una correcta, como en el parcial real. Nunca un plural que obligue a marcar varias.
- **Temas**: unas 12 sobre lo que el profe tocó en las consultas (variantes de las preguntas reales: mismo concepto, otro caso, otras opciones; **no** copies la pregunta real tal cual, que esa ya está en la unidad "Parcial 1"). Las otras 18 repartidas por el índice del módulo, priorizando lo ⭐⭐⭐ del resumen. El profe dijo: "todo lo que está preguntado acá es lo que yo me he cansado de decir en las clases".
- **Distractores en el estilo del profe** (todos salen de la consulta 1):
  1. **Absolutos**: "exclusivamente", "en todos los casos", "nunca", "la única herramienta", "a todos los equipos".
  2. **Verdadero pero no responde la pregunta**: un hecho real que no es el objetivo ni la función de lo que se pregunta ("Es verdad que podés crear unidades lógicas, pero no necesitás RAID"; "para hacer snapshot no hace falta RAID"). Va como incorrecta.
  3. **Incompleto o mal expresado a propósito** = incorrecta ("está mal expresado y está incompleto").
  4. **Contradicción con el caso** del enunciado.
  5. **Componente o ámbito equivocado** para el caso (bosque, árbol o grupo donde va una OU).
  6. **Categoría de herramienta equivocada** (una herramienta gráfica en Server Core).
  7. Un atributo de otro concepto parecido ("tiene su propia base de datos" para RADIUS).
  Nada absurdo ni descartable de un vistazo.
- **Para el examen manda el profe**: si el profe dijo algo explícito, la respuesta correcta sigue al profe. **Evitá preguntas que dependan de un punto donde el profe y lo técnico estándar se contradicen**; esos puntos se explican en la sección A, no se evalúan.
- Las opciones se mezclan: **la explicación nunca nombra letras**. Nombrá cada opción por su contenido y decí por qué es correcta o incorrecta. Mínimo 200 caracteres.
- **Balance de longitud** (lo mide el validador sobre el quiz completo de 70): la opción más larga correcta en una proporción cercana a la proporción de correctas, y el largo medio de correctas/incorrectas entre 0,90 y 1,10. Tus 30 tienen que estar balanceadas por sí solas: las correctas no pueden ser sistemáticamente más largas ni más precisas.

### C. Agregados menores

- `glosario`: agregá los términos nuevos que aparezcan en las consultas y no estén (ej. relación de confianza transitiva, agente de reenvío, accounting). Cada uno con `seccion` = `"mN-sp"` u otra existente.
- `auditoria`: agregá una fila por cada pregunta real del parcial y por cada consulta de tu módulo: `{"tema": "Parcial 1: …" o "Consulta: …", "seccion": "mN-sp", "estado": "cubierto"}`.
- `fidelidad`: **concatená** al final de `fuentes` y de `agregado` una frase sobre lo nuevo (las dos consultas de diciembre). No borres lo que había.
- `intro`: agregá al final un `<p>` de una línea que remita a la sección nueva.
- `desarrollo`: no lo toques.

## Notas por módulo (qué hay en las consultas para cada uno)

- **M1**: real Q7 Server Core, herramientas locales (sconfig/CMD sí; Server Manager, ADUC y PowerShell ISE son gráficas). La opción A real está mal transcripta: reconstruila como dudosa. Consulta 2 #2: imagen montada sin desventaja, y la regla del profe de que las preguntas son casos concretos, no hipótesis. Administración remota con PowerShell.
- **M2**: real Q7 Catálogo Global (opciones: dominio raíz/Schema Master/base completa replicada → falso, "el límite de replicación es el dominio"; "el primer servidor"; "el archivo SYSVOL"). Consulta 2 #1 confianzas: bidireccionales, transitivas, automáticas al instalar, el dominio raíz con el primer dominio de cada árbol, se pueden eliminar desde la GUI o con comandos, solo el administrador del dominio raíz agrega dominios o árboles; la afirmación "los dominios de un árbol por defecto confían en los de los otros árboles" es VERDADERA. #3 FSMO: 2 por bosque y 3 por dominio; el Domain Naming Master tiene que estar en línea para agregar un dominio; PDC Emulator (compatibilidad hacia atrás, hora); RID e Infrastructure según el profe; replicación multimaster por porciones, con delay. #4 SYSVOL. #13 Catálogo Global: uno por bosque, por defecto en el primer DC del dominio raíz, buena práctica uno por dominio por latencia. Real Q8 (políticas por OU) es de M6, pero menciona bosque y árbol.
- **M3**: real Q5 cuenta de usuario (5 opciones, 3 correctas). Consulta 2 #8: grupo de distribución "únicamente" para correo electrónico. #6: a las GPO no se les asignan grupos (los grupos filtran). Real Q8, opción "crear un grupo global por cada necesidad" → falso.
- **M4**: real Q6 DHCP: hay que autorizarlo en AD; estadísticas por servidor y por ámbito; reservas por MAC; no entrega direcciones "encriptando". Real: registro DNS que resuelve IP → A (IPv4) y AAAA (IPv6); SOA, NS, MX, PTR (in-addr.arpa) y nslookup. Consulta 2 #14 agente de reenvío (broadcast → unicast; los routers descartan broadcast).
- **M5**: real Q RAID (objetivo: combinar discos para tolerancia a fallas y, según la configuración, rendimiento; "siempre se pierde el 33 %" es falso, en espejo se pierde el 50 %; snapshots y unidades lógicas no requieren RAID). Consulta 2 #11 DAS: el almacenamiento y el servidor son el mismo punto de falla; igual admite RAID, UPS y fuente redundante. #7 NTFS vs compartida: NTFS en archivos y carpetas, local y red; compartida solo en carpetas y solo por red; por red se aplican las dos.
- **M6**: real Q2 GPO: GPC en Active Directory y GPT en SYSVOL ("exclusivamente en SYSVOL" es falso; también es falso que esté en el equipo cliente o en el equipo del admin). Real Q8: políticas de bloqueo y contraseña distintas por sector → unidades organizacionales con políticas distintas (bosque, árbol y grupo global son falsos). Consulta 2 #6: las GPO se aplican a cuentas de usuario y de computadora, no a grupos; se enlazan a OU; las cuentas movidas a la OU heredan; filtrado para excluir; Default Domain Policy y la política por defecto de los DC. #12: precedencia con varias GPO en la misma OU, en conflicto gana la última aplicada, y entre computer y user gana computer. #4 SYSVOL (GPO + scripts).
- **M7**: real Q3 RADIUS: no tiene base de datos propia ("nunca"), es una pasarela hacia AD u otro directorio, va en la frontera; funciones: autenticación centralizada, autorización y estadísticas/accounting; no asigna IP. Real Q1 (fragmento): caso que pide conexión a RADIUS externo y una opción que dice "debe evitar conectarse a un servidor RADIUS externo" → contradicción → falsa. Consulta 2 #10 proxy RADIUS a una granja: el menos ocupado o round robin. #5 DirectAccess: transparente, no necesita VPN ("absolutamente no"), el cifrado va con un túnel IPsec, no lo da DirectAccess. #9 VPN sitio a sitio con dos Windows Server vs contratar la VPN a la Telco. Acceso de terceros por HTTPS (80/443).
- **M8**: real Q4 hipervisor tipo 1: corre directamente sobre el hardware (falsos: sin aislamiento, aplicación de un SO, mismo SO). Real Q5 switch: interno = VMs ↔ host sin red externa; privado = sólo entre VMs; externo = red física; "switch de enrutamiento" no es un tipo. Consulta 2 #2: la imagen montada como fuente de instalación de VMs.

### Contradicciones conocidas (van a la sección A, no al quiz)

- **RID Master**: el profe lo explicó como el identificador que un dominio de recursos asigna a usuarios de otros dominios. Microsoft: entrega bloques de RID a los DC de su dominio para formar el SID de los objetos nuevos.
- **RAID**: el profe dijo "que es el RAID 0" al leer la opción correcta, pero RAID 0 no da tolerancia a fallas. Lo correcto para el examen es la opción en sí.
- **PTR**: el profe dijo "yo te doy el nombre y quiero la IP"; PTR resuelve IP → nombre (zona in-addr.arpa), como el mismo profe dijo antes ("operación inversa").
- **Políticas de cuenta por OU**: para el examen, OU. Técnicamente, las políticas de contraseña y bloqueo de cuentas de dominio por GPO solo rigen a nivel dominio; para valores distintos por grupo existen las Fine-Grained Password Policies.
- **Catálogo Global "uno por bosque"**: es uno lógico, con réplicas en varios DC (servidores de Catálogo Global).
- **Replicación "por árbol"**: Microsoft no define una partición por árbol (son dominio, configuración, schema y particiones de aplicación).

## Cierre

1. Comprobá que lo viejo está intacto: todas las secciones, preguntas, términos y desarrollos de `base/mN.js` siguen en `data/mN.js`, sin cambios salvo los agregados de C.
2. Validá: `python3 /home/claude/recuperacion-teoria-aso-ii/tools/validar.py /home/claude/recuperacion-teoria-aso-ii/data/mN.js` debe dar **0 errores**. Exige 70 preguntas y un reparto de correctas en las de formato "cuales" de 40–60 % con una sola y ≥15 % con tres o más.
3. Respuesta final breve, para el coordinador:
   - métricas del validador;
   - el reparto 1/2/3 correctas;
   - qué preguntas reales cubriste en la sección A;
   - contradicciones que encontraste además de las listadas;
   - opciones reconstruidas.
