#!/usr/bin/env python3
"""Amplía el Módulo 1 para el recuperatorio (SPEC-rec.md).
Lee /home/claude/calibracion-rec/base/m1.js, AGREGA la sección m1-sp, 30 preguntas
en formato del parcial (pide "cuales"), glosario, auditoría, fidelidad e intro,
y escribe data/m1.js. No borra ni reescribe nada de la base."""
import json, os, re

BASE = "/home/claude/calibracion-rec/base/m1.js"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "data", "m1.js")

src = open(BASE, encoding="utf-8").read().strip()
u = json.loads(re.match(r"^ASO\.addUnit\((.*)\);?\s*$", src, re.S).group(1))

# ---------------------------------------------------------------- A. sección nueva
SP_HTML = (
"<p>En el Primer Parcial, la pregunta de este módulo fue un caso de Server Core y casi todos los que la erraron marcaron de más: "
"vieron dos opciones parecidas y supusieron que «la o las» quería decir varias. Esta sección junta todo lo que el profesor dijo "
"en las dos consultas de diciembre sobre temas del Módulo 1, con sus palabras.</p>"

"<h4>Cómo pregunta (vale para todo el recuperatorio)</h4>"
"<ul>"
"<li>El recuperatorio va a ser «algo muy, muy parecido a lo que fue el primer parcial, corto, medianamente rápido». "
"Ante la pregunta de si va a ser multiple choice: «Sí, casi con seguridad, sí, sí, sí».</li>"
"<li>El formato copia los exámenes de Microsoft y Cisco: te preguntan «cuál…» y <b>no te dicen cuántas son correctas</b>. "
"«La única diferencia que tiene el examen de Microsoft a favor […] es que cuando hay una única respuesta te pone una redondelita "
"y cuando hay múltiples respuestas te pone cuadraditos. Pero no te dice cuántos, porque se supone que ahí es donde vos aplicás […] "
"el máximo de lo que sabés sobre ese punto». En el parcial de papel no hay ni redondelitas ni cuadraditos.</li>"
"<li>Sobre de dónde salen las preguntas: «todo lo que está preguntado acá, salvo excepciones que les pedí que estudien un poquito, "
"es lo que yo me he cansado de decir en las clases».</li>"
"<li>Sobre restar puntos, la transcripción es ambigua: dijo que en los exámenes internacionales «cuando vos contestás mal te resta» "
"y que él acá «no pone énfasis» en eso. Lo que sí está escrito en el parcial es que la pregunta es todo o nada: una opción de más la anula.</li>"
"</ul>"
"<div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>En la consulta general (a raíz de la imagen montada) el profesor fijó la regla: "
"«la idea en este tipo de evaluaciones es no entrar a divagar, es presentar casos concretos donde uno, bueno, en base a lo que sabe y "
"un poquito más de sentido común decir bueno, va por aquí o va para allá. Yo no podría poner una pregunta tan abierta para que vos elijas "
"una opción donde después yo te diga “no, pero mirá si…”». Conclusión práctica: respondé con lo que dice la diapositiva para ese caso, "
"sin imaginar escenarios raros que la hagan fallar.</p></div>"

"<h4>Parcial 1, pregunta 7: herramientas locales en un Server Core</h4>"
"<p><b>Enunciado (textual):</b> «Un administrador instala Windows Server 2012 formato Server Core en un servidor que dispone de recursos "
"de hardware limitados. Necesita configurar el nombre del servidor, parámetros de red y el sistema de actualización automática. "
"¿Qué herramienta o herramientas puede utilizar para realizar las tareas <b>localmente</b>?»</p>"
"<div class=\"tbl\"><table><thead><tr><th>Opción (como quedó en la transcripción)</th><th>¿Correcta?</th><th>Por qué, según el profesor</th></tr></thead><tbody>"
"<tr><td>«Windows PowerShell ejecutado [¿y la herramienta?] Server Manager no puede ejecutarse en un Server Core.» (transcripción dudosa, ver abajo)</td>"
"<td>No</td><td>«Server Manager es una herramienta netamente gráfica, y ahí has metido la pata.»</td></tr>"
"<tr><td>«[s]config, CMD para configurar…»</td><td><b>Sí, la única</b></td><td>«Está bien, esa sí, vos la pusiste. Era una sola, esa.»</td></tr>"
"<tr><td>«Active Directory Users and Computers que utiliza…»</td><td>No</td><td>«Mentira, eso es gráfico.»</td></tr>"
"<tr><td>«Windows PowerShell ISE es la única herramienta disponible para implementar…»</td><td>No</td>"
"<td>«Mentira. Windows PowerShell ISE así, ejecutado así, es gráfica.»</td></tr>"
"</tbody></table></div>"
"<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>La clave del caso es la palabra <b>localmente</b> en un equipo <b>sin interfaz gráfica</b>. "
"Server Manager, Active Directory Users and Computers y PowerShell ISE son gráficas, así que ninguna corre en la consola del Core. "
"Un alumno contó por qué marcó de más: «como estaba la opción de ISE y la otra sin ISE, yo pensé […] “como era las o las”, le dije “deben ser varias”». "
"El profesor: «Claro. No, ninguna de…». Que haya dos opciones parecidas no indica que las dos valgan, y «la o las» no quiere decir «varias».</p></div>"
"<div class=\"agregado\"><b>Opción reconstruida (dudosa)</b><p>La primera opción está mal transcripta. Lecturas posibles: "
"(1) proponía Windows PowerShell <i>junto con</i> Server Manager para hacer las tareas en el Core; "
"(2) decía que se usa PowerShell <i>porque</i> Server Manager no puede ejecutarse en un Server Core. "
"La explicación del profesor (que la opción falla por Server Manager, que es gráfico) sólo encaja con la lectura 1. Con la 2, la afirmación "
"coincidiría con la p16 («Es administrado localmente usando sconfig.cmd y Windows PowerShell»). "
"Para el examen: una opción que mezcla una herramienta válida (sconfig.cmd, CMD, PowerShell) con una gráfica (Server Manager, ADUC, ISE) "
"para trabajar <i>localmente</i> en un Core es falsa entera.</p></div>"
"<h4>Qué herramienta sirve localmente en un Server Core</h4>"
"<div class=\"tbl\"><table><thead><tr><th>Herramienta</th><th>¿Localmente en el Core?</th><th>Fuente</th></tr></thead><tbody>"
"<tr><td><code>sconfig.cmd</code></td><td>Sí: nombre (2), dominio (1), red (8), actualizaciones (5), escritorio remoto (7), WindowsRM (4)</td><td>M1 p16, p36–37; parcial P7</td></tr>"
"<tr><td>CMD (línea de comandos)</td><td>Sí: <code>sconfig</code> corre en la ventana <code>cmd.exe</code>; la opción 13 es «Exit to Command Line»</td><td>M1 p37; parcial P7</td></tr>"
"<tr><td>Windows PowerShell</td><td>Sí. El profesor: «lo que vos sí podés hacer mucho es con Windows PowerShell: podés escribir programas y ejecutarlos»</td><td>M1 p16; consulta 1</td></tr>"
"<tr><td>Server Manager</td><td>No: «herramienta netamente gráfica». Al Core se lo administra con el Server Manager <i>de otro</i> servidor, habilitando la administración remota</td><td>M1 p16, p20; parcial P7</td></tr>"
"<tr><td>Active Directory Users and Computers</td><td>No: «eso es gráfico». Es una herramienta administrativa (p21); a distancia se usa con RSAT</td><td>M1 p21; parcial P7</td></tr>"
"<tr><td>Windows PowerShell ISE</td><td>No: «es gráfica». Es un entorno de scripting integrado «con interface gráfica»</td><td>M1 p42; parcial P7</td></tr>"
"</tbody></table></div>"

"<h4>Lo que agregó sobre PowerShell: administración remota y automatización</h4>"
"<p>Después de corregir la pregunta 7, el profesor explicó para qué sirve PowerShell en la práctica:</p>"
"<ul>"
"<li>Con PowerShell «podés escribir programas y ejecutarlos. De hecho, […] así administran remotamente servidores». Cuando un alumno agregó «con SSH», el profesor lo repitió («Con SSH») (ver la caja de abajo).</li>"
"<li><b>Por qué así:</b> los scripts «usan un ancho de banda muy chiquito». El Escritorio Remoto tampoco consume tanto, pero «te da más <b>superficie de ataque</b> el hecho de que vos te conectés mediante escritorio remoto». «Todo depende de la política de la empresa».</li>"
"<li><b>Ejemplo real que contó (una minera con capitales suizos):</b> todo automatizado. Llega una computadora nueva para un empleado, con un perfil definido. La máquina arranca con una imagen del sistema operativo, el usuario entra con una clave que después tiene que cambiar, y se ejecuta un script que llama a otro script en PowerShell. Ese script, con la cuenta ya creada: da permisos NTFS, pone o no al usuario en el grupo Escritorio Remoto, le da salida, configura el default gateway y lo mete en una unidad organizacional para que herede una GPO. Todo se guarda en el servidor.</li>"
"<li><b>Consecuencia:</b> si se rompe el disco de una PC (discos comunes, sin RAID), «te dan un disco con el Windows preinstalado, te logueás y se te copia todo». Así manejaban 500 o 600 usuarios por sitio, en 8 minas, con un solo grupo de infraestructura.</li>"
"</ul>"
"<p>Esto es la p38 llevada a un caso: PowerShell «está diseñado para automatizar las tareas administrativas», y la p24 dice que la administración remota es «el método mayormente usado».</p>"
"<div class=\"agregado\"><b>Agregado: PowerShell remoto, ¿por SSH o por WindowsRM?</b>"
"<p><b>Para el examen:</b> PowerShell sirve para administrar servidores en forma remota con scripts, usa poco ancho de banda y expone menos que el Escritorio Remoto. "
"Si la opción nombra el mecanismo del material, es <b>WindowsRM</b> (p24: «consolas, utilitarios de línea de comandos, o Windows PowerShell […] en forma remota»).</p>"
"<p><b>Técnicamente:</b> en Windows Server 2012 la administración remota con PowerShell va por WinRM. SSH no viene en Windows Server 2012: OpenSSH se incorporó a Windows a partir de Windows Server 2019, y PowerShell remoto por SSH existe desde PowerShell 6. «Con SSH» vale para servidores actuales o Linux, no para la plataforma de la materia.</p></div>"

"<h4>Consulta: la imagen montada no tiene desventajas (M1 p28)</h4>"
"<p>La diapositiva dice: «Imagen Montada: Ventaja: Con la Virtualización se puede montar una imagen e instalar desde allí la máquina virtual. Desventajas: Ninguna». "
"Un alumno preguntó si la desventaja podía ser que la imagen la tiene que manejar un hipervisor.</p>"
"<div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Veredicto: «<b>No, no, no.</b>» Necesitar un hipervisor <b>no</b> es una desventaja de la imagen montada. "
"«Cuando vos tenés una imagen montada, vos de esa imagen podés armarte un DVD booteable o la podés usar a esa imagen montada como fuente de un hipervisor. "
"No es desventaja […] un hipervisor siempre va a necesitar, para que vos le instalés un sistema operativo invitado, siempre va a necesitar una imagen montada». "
"Si te preguntan qué desventaja tiene la imagen montada según la diapositiva, la respuesta es «ninguna».</p></div>"
"<ul>"
"<li><b>Qué se hace con una imagen:</b> armar un DVD booteable, o usarla montada como fuente de instalación del sistema operativo invitado de una máquina virtual. «Instalar una máquina virtual implica instalarla desde una imagen montada». Es «una instalación medianamente bastante sencilla».</li>"
"<li><b>Ventaja que agregó</b> (no está en la diapositiva, pero lo dijo él): si la imagen está en el mismo disco o en el mismo lector de DVD que el hipervisor, «me ahorro el tráfico de red».</li>"
"<li><b>«Supuesta» desventaja</b> (así, entre comillas): si la imagen estuviera en un sitio de red compartido y se hacen varias instalaciones de máquinas virtuales a la vez en distintas máquinas, «el tráfico de red puede colapsar». Él mismo la descartó como hipótesis de examen: es justo el «no, pero mirá si…» que dijo que no va a preguntar.</li>"
"</ul>"
"<div class=\"agregado\"><b>Agregado: ¿un hipervisor «siempre» necesita una imagen montada?</b>"
"<p><b>Para el examen:</b> la imagen montada es la fuente de instalación de las máquinas virtuales y no tiene desventajas. No elijas opciones que le busquen una.</p>"
"<p><b>Técnicamente:</b> una máquina virtual también puede instalarse por red (booteando por PXE contra Windows DS, que instala desde .wim o VHD) o partir de una plantilla o un disco virtual ya preparado. La propia p29 lista «Plantillas de Máquinas Virtuales». El «siempre» es una simplificación del profesor.</p></div>"

"<h4>Para llevarte al examen</h4>"
"<ol>"
"<li>Server Core + «localmente» → <code>sconfig.cmd</code>, CMD, Windows PowerShell. Nunca Server Manager, ADUC ni PowerShell ISE: son gráficas.</li>"
"<li>Una opción con «la única herramienta» o «exclusivamente» casi siempre es falsa.</li>"
"<li>Dos opciones parecidas (PowerShell / PowerShell ISE) no implican dos correctas. En el parcial, la mayoría de las preguntas tenía una sola.</li>"
"<li>Imagen montada: ventaja = instalar la máquina virtual desde la imagen; desventajas = ninguna. Necesitar un hipervisor no cuenta.</li>"
"<li>PowerShell: automatiza (scripts) y administra servidores a distancia con poco ancho de banda; el Escritorio Remoto da más superficie de ataque.</li>"
"</ol>"
)

sp = {"id": "m1-sp", "titulo": "Lo que dijo el profe en las consultas", "estrellas": 3,
      "pags": "consultas dic. 2026", "html": SP_HTML}

# ---------------------------------------------------------------- B. 30 preguntas
def q(i, sec, tema, sobre, ops, exp):
    return {"id": f"m1-r{i:02d}", "seccion": sec, "tema": tema, "pide": "cuales", "sobre": sobre,
            "opciones": [{"t": t, "v": v} for t, v in ops], "explicacion": exp}

V, F = True, False
R = []

R.append(q(1, "m1-s5", "Server Core: herramientas locales",
  "Un administrador instala Windows Server 2012 Server Core en el servidor de una sucursal. Trabajando en la consola del propio servidor, necesita asignarle una IP fija, cambiarle el nombre y unirlo al dominio. ¿Qué herramienta o herramientas puede utilizar?",
  [("sconfig.cmd, que resuelve esas tres tareas con las opciones Network Settings, Computer Name y Domain/Workgroup.", V),
   ("Server Manager, desde la sección Local Server, que muestra el nombre del equipo, la placa de red y el grupo de trabajo.", F),
   ("Windows PowerShell, que junto con sconfig.cmd es la forma de administrar localmente un Server Core.", V),
   ("Windows PowerShell ISE, que le da al Core un editor de scripts para hacer esas tareas cómodamente.", F),
   ("Active Directory Users and Computers, desde la que se mueve la cuenta del servidor al dominio.", F)],
  "La p16 dice que Server Core «es administrado localmente usando sconfig.cmd y Windows PowerShell», así que esas dos opciones son correctas (sconfig resuelve las tres tareas con las opciones 8, 2 y 1). Server Manager, PowerShell ISE y Active Directory Users and Computers son herramientas gráficas: en la corrección del parcial el profesor las descartó por eso («netamente gráfica», «eso es gráfico», «es gráfica»). En el parcial real la opción con PowerShell era falsa porque la mezclaba con Server Manager; acá PowerShell aparece solo."))

R.append(q(2, "m1-s15", "Server Core: actualizaciones y escritorio remoto",
  "En un Server Core con pocos recursos de hardware, el administrador necesita, desde la consola local, habilitar las actualizaciones automáticas y el Escritorio Remoto. ¿Qué herramienta o herramientas puede utilizar para eso?",
  [("sconfig.cmd, con las opciones Windows Update Settings y Remote Desktop de su menú Server Configuration.", V),
   ("Server Manager, porque en Local Server muestra Windows Update y Remote Desktop y permite cambiarlos.", F),
   ("Windows PowerShell ISE, ya que es la única herramienta disponible para configurar localmente un Server Core.", F),
   ("El Escritorio Remoto, que es la herramienta para administrar el servidor como si estuviera logeado.", F)],
  "Sólo sconfig.cmd sirve: su menú tiene «5) Windows Update Settings» y «7) Remote Desktop» (p37), y se ejecuta en el propio Core. Server Manager muestra esos campos en Local Server (p34), pero es gráfico y no corre localmente en un Core. PowerShell ISE también es gráfica, y además «la única herramienta» es un absoluto falso. El Escritorio Remoto es justamente lo que se quiere habilitar: no puede ser la herramienta para habilitarlo, y el caso pide trabajar desde la consola local."))

R.append(q(3, "m1-s17", "PowerShell ISE",
  "¿Cuál de las siguientes afirmaciones describe correctamente a Windows PowerShell ISE?",
  [("Es un entorno de scripting integrado con interface gráfica que ayuda en la ejecución de los scripts en PowerShell.", V),
   ("Es la versión de línea de comandos de PowerShell, y por eso la indicada para administrar localmente un Server Core.", F),
   ("Es la única herramienta disponible para ejecutar cmdlets y scripts de PowerShell en Windows Server 2012.", F),
   ("Es un lenguaje de scripting distinto de PowerShell, formado por sus propios verbos y sustantivos.", F)],
  "La definición textual de la p42 es «entorno de scripting integrado con interface gráfica que ayuda en la ejecución de los scripts en PowerShell». Decir que es de línea de comandos invierte la categoría: el profesor lo remarcó en el parcial («Windows PowerShell ISE así, ejecutado así, es gráfica»). «La única herramienta» es el absoluto que él marcó como mentira: los cmdlets se ejecutan en PowerShell. Y no es otro lenguaje: los verbos y sustantivos son del propio PowerShell (p38)."))

R.append(q(4, "m1-s10", "Administración remota de Server Core",
  "Una empresa tiene 40 servidores Server Core en sucursales conectadas a la casa central por enlaces de poco ancho de banda, y quiere administrarlos desde la central sin que nadie se siente frente a cada uno. ¿Qué opción u opciones son adecuadas?",
  [("Ejecutar scripts de Windows PowerShell en forma remota, que usan muy poco ancho de banda.", V),
   ("Agregarlos al Server Manager de un servidor de la central, habilitando en cada Core la administración remota.", V),
   ("Conectarse por Escritorio Remoto a cada servidor, ya que es la única forma de administrar un servidor que no tiene GUI.", F),
   ("Ejecutar sconfig.cmd en el controlador de dominio de la central, desde donde configura los Core remotos.", F),
   ("Instalar Windows PowerShell ISE en cada Core para que la central lo administre con interfaz gráfica.", F)],
  "Dos son correctas. PowerShell con scripts es lo que el profesor contó que se usa para administrar servidores a distancia, justamente porque usa «un ancho de banda muy chiquito». Server Manager administra servidores «en forma local o remota» (p20), y el Core «se puede administrar remotamente habilitando la opción de administración remota» (p16). El Escritorio Remoto existe, pero «la única forma» es falso. sconfig.cmd se ejecuta en el propio servidor Core, no en el controlador de dominio. ISE es gráfica y no resuelve la administración a distancia."))

R.append(q(5, "m1-sp", "PowerShell remoto vs. Escritorio Remoto",
  "Un administrador debe elegir entre administrar los servidores de la empresa por Escritorio Remoto o con scripts de Windows PowerShell ejecutados en forma remota. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
  [("Los scripts de PowerShell usan muy poco ancho de banda y exponen menos superficie de ataque que el Escritorio Remoto.", V),
   ("El Escritorio Remoto ya no permite administrar Windows como si se estuviera logeado localmente en el servidor.", F),
   ("PowerShell sirve sólo para administrar el servidor local; para servidores remotos siempre hay que usar Escritorio Remoto.", F),
   ("El Escritorio Remoto consume menos ancho de banda que PowerShell, por eso es el método mayormente usado.", F)],
  "Sólo la primera es correcta: el profesor dijo que con PowerShell «así administran remotamente servidores» porque usa poco ancho de banda, y que conectarse por Escritorio Remoto «te da más superficie de ataque». La p24 dice que el Escritorio Remoto «aún» permite administrar como si estuviera logeado localmente, así que decir que ya no lo permite es falso. Que PowerShell sea sólo local contradice la p24 (WindowsRM usa PowerShell en forma remota). Lo «mayormente usado» es la administración remota en general, no el Escritorio Remoto por consumir menos."))

R.append(q(6, "m1-sp", "Automatización con PowerShell",
  "Una empresa quiere que, cuando un empleado recibe una notebook nueva, en el primer inicio de sesión se le asignen permisos NTFS, se lo agregue o no al grupo Escritorio Remoto, se configure el default gateway y su cuenta quede en la unidad organizacional que hereda la GPO de su sector, sin intervención manual. ¿Qué herramienta o herramientas permiten hacerlo?",
  [("Un script de Windows PowerShell que se ejecute en ese primer inicio y haga todas las tareas de una vez.", V),
   ("sconfig.cmd, porque desde su menú se configuran la red, el dominio y el escritorio remoto de cada equipo nuevo.", F),
   ("El Analizador de Mejores Prácticas de Server Manager, que aplica la configuración recomendada.", F),
   ("Windows PowerShell ISE, ya que es la única herramienta capaz de ejecutar scripts en Windows.", F)],
  "Es el ejemplo que contó el profesor: la máquina arrancaba, se ejecutaba un script que llamaba a otro en PowerShell y hacía todo (permisos NTFS, grupo Escritorio Remoto, default gateway, OU con su GPO). PowerShell «está diseñado para automatizar las tareas administrativas» (p38). sconfig.cmd es verdadero en lo que configura, pero es un menú manual y no da permisos NTFS ni mueve cuentas a una OU: no resuelve el caso. El Analizador de Mejores Prácticas sólo informa la «salud» de los roles. ISE ayuda a escribir scripts, pero no es la única que los ejecuta."))

R.append(q(7, "m1-sp", "Imagen montada en virtualización",
  "Un administrador va a crear varias máquinas virtuales con Windows Server 2012 en un servidor con Hyper-V, y tiene la imagen ISO del sistema en el disco del propio host. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
  [("Puede montar la imagen e instalar desde allí cada máquina virtual: es la ventaja que la cátedra da a la imagen montada.", V),
   ("Como la imagen está en el mismo disco que el hipervisor, se ahorra el tráfico de red de la instalación.", V),
   ("Su desventaja es que la imagen la tiene que manejar el hipervisor, por eso conviene grabar antes un DVD booteable.", F),
   ("Primero debe preparar un medio USB desde la ISO, porque un hipervisor no instala desde una imagen montada.", F)],
  "La p28 da como ventaja de la imagen montada que «con la Virtualización se puede montar una imagen e instalar desde allí la máquina virtual», y como desventajas «Ninguna». El ahorro de tráfico de red lo agregó el profesor en la consulta: si la imagen está en el mismo disco o lector que el hipervisor, «me ahorro el tráfico de red». Que la imagen la maneje el hipervisor no es una desventaja («No, no, no»). Preparar un USB desde la ISO es la desventaja de la media USB (p27), y el hipervisor sí instala desde la imagen montada."))

R.append(q(8, "m1-s11", "Imagen montada según la diapositiva",
  "¿Cuál de las siguientes afirmaciones describe correctamente a la imagen montada como medio de instalación de Windows Server 2012, según la diapositiva?",
  [("Con la virtualización se puede montar una imagen e instalar desde allí la máquina virtual, y no tiene desventajas.", V),
   ("Permite múltiples instalaciones simultáneas haciendo uso de multicast, aunque los clientes deben bootear por PXE.", F),
   ("Se puede actualizar junto con los drivers, aunque tiene como desventaja que hay que prepararla antes desde una imagen ISO.", F),
   ("Permite bootear de un DVD y conectarse a los instaladores, aunque es mucho más lento que Windows DS.", F)],
  "La p28 dice textualmente: ventaja, «con la Virtualización se puede montar una imagen e instalar desde allí la máquina virtual»; desventajas, «Ninguna». El profesor lo confirmó en la consulta. Las otras tres pasan atributos de otros medios: multicast y PXE son de Windows DS (p29); actualizar la imagen con los drivers y prepararla desde una ISO son de la media USB (p27); bootear de DVD o USB y ser mucho más lento que Windows DS es del recurso compartido de red (p28)."))

R.append(q(9, "m1-s11", "Windows DS para muchas instalaciones",
  "Una empresa necesita instalar Windows Server 2012 al mismo tiempo en 30 servidores físicos nuevos, cuyas placas de red permiten bootear por PXE. ¿Qué medio o medios de instalación responden a ese caso?",
  [("Windows Deployment Services: los clientes bootean desde la placa de red y permite instalar varios por multicast.", V),
   ("Medio óptico, porque es el método tradicional de instalación y permite instalar todos los servidores físicos a la vez.", F),
   ("Imagen montada, montando la ISO en cada servidor físico, ya que la diapositiva dice que no tiene desventajas.", F),
   ("Recurso compartido de red, porque bootea directo desde la placa de red, sin necesitar DVD ni USB.", F)],
  "Windows DS es el único que encaja: «los clientes bootean desde la placa de Red (PXE)» y «permite múltiples instalaciones haciendo uso de las facilidades de multicast» (p29). El medio óptico es el método tradicional, pero «se puede hacer una instalación por vez» (p26). La imagen montada no tiene desventajas, pero su ventaja es para máquinas virtuales, no para servidores físicos. El recurso compartido de red no bootea por PXE: se bootea de DVD o USB y después se conecta al recurso (p28)."))

R.append(q(10, "m1-s11", "Media USB",
  "Un administrador debe instalar Windows Server 2012 en un único servidor físico que no tiene lectora de DVD y cuya placa de red no bootea por PXE. Quiere usar una imagen con los drivers actualizados y un archivo de respuestas. ¿Qué medio o medios responden al caso?",
  [("Media USB, preparada desde una imagen ISO, con los drivers actualizados y el archivo de respuestas.", V),
   ("Recurso compartido de red, que permite usar el archivo de respuestas sin bootear de DVD ni de USB.", F),
   ("Windows DS, instalando desde un archivo de imagen .wim, con el servidor booteando desde la placa de red.", F),
   ("Imagen montada, montando la ISO directamente en el servidor físico, sin preparar ningún medio.", F)],
  "La media USB reúne todo lo pedido (p27): todos los servidores bootean de USB, la imagen puede actualizarse junto con los drivers y se puede usar un archivo de respuestas; su desventaja es prepararla desde una ISO. El recurso compartido de red exige bootear primero de DVD o USB, y la diapositiva dice que si tenés USB conviene usarlo directamente. Windows DS necesita PXE, que el caso descarta. La imagen montada es para instalar máquinas virtuales, no un servidor físico."))

R.append(q(11, "m1-s5", "Ventajas de Server Core",
  "Una organización va a instalar un servidor nuevo con recursos de hardware limitados y evalúa usar Server Core. ¿Cuál o cuáles de las siguientes afirmaciones son ventajas de esa opción?",
  [("Ofrece una opción de instalación que requiere menos recursos de hardware que la GUI.", V),
   ("Es más seguro, ya que es una instalación del sistema operativo sin interface gráfica.", V),
   ("Si más adelante hace falta, puede ser convertido a la opción con interface gráfica.", V),
   ("Se administra localmente con Server Manager, igual que una instalación con GUI.", F),
   ("Es la única opción de instalación de Windows Server 2012 que admite roles.", F)],
  "Las tres primeras salen textuales de la p16: «es más seguro, y ofrece una opción de instalación que requiere menos recursos de hardware» y «puede ser convertido a la opción con interface gráfica». Administrarlo localmente con Server Manager es exactamente el error que el profesor marcó en el parcial: Server Manager es gráfico y no corre en el Core, que se administra con sconfig.cmd y PowerShell. «La única opción que admite roles» es un absoluto falso: la instalación con GUI también los admite."))

R.append(q(12, "m1-s5", "Convertir Server Core a GUI",
  "Un administrador instaló Server Core, la opción por defecto de Windows Server 2012, y meses después necesita la interfaz gráfica en ese mismo servidor. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
  [("Puede convertir ese servidor a la opción con interface gráfica: elegir Server Core no es irreversible.", V),
   ("Debe reinstalar el sistema operativo, porque un Server Core nunca puede pasarse después a la opción con GUI.", F),
   ("Le alcanza con abrir Windows PowerShell ISE, que le agrega al Core la interfaz gráfica completa.", F),
   ("Debe usar la opción 13 de sconfig.cmd, que pasa el Server Core al escritorio gráfico de Windows.", F)],
  "La p16 dice que Server Core «puede ser convertido a la opción con interface gráfica», así que no hace falta reinstalar y el «nunca» es falso. PowerShell ISE es un entorno de scripting con interfaz gráfica para trabajar scripts; no convierte el servidor ni le agrega el escritorio. La opción 13 del menú de sconfig.cmd es «Exit to Command Line» (p37): vuelve a la línea de comandos, no a un escritorio gráfico."))

R.append(q(13, "m1-s15", "sconfig.cmd",
  "Un administrador ejecuta sconfig.cmd en un Server Core recién instalado. ¿Qué tarea o tareas puede realizar desde ese menú?",
  [("Cambiar el nombre aleatorio que el instalador le dio al servidor por el definido por la empresa.", V),
   ("Configurar la placa de red con una dirección IP estática, en lugar de la asignada por DHCP.", V),
   ("Unir el servidor al dominio de Active Directory, para que deje de estar en un grupo de trabajo.", V),
   ("Instalar el rol Print and Document Services en el propio servidor Core, sin usar otro equipo.", F),
   ("Crear las unidades organizacionales y las cuentas de usuario del dominio al que el servidor se une.", F)],
  "Según la p36–37, sconfig.cmd permite cambiar el nombre del servidor (2 Computer Name), configurar la placa de red (8 Network Settings, donde se fija la IP estática) y configurar la información de dominio (1 Domain/Workgroup). No instala roles ni features: en el TP1 el rol Print and Document Services se instala en el Core en forma remota desde Server Manager. Crear OU y usuarios es trabajo de las herramientas de Active Directory (M3), no del menú de configuración del servidor."))

R.append(q(14, "m1-s8", "Server Manager",
  "Un administrador usa Server Manager en un servidor Windows Server 2012 con interfaz gráfica. ¿Qué tarea o tareas le permite realizar esa herramienta?",
  [("Adicionar roles y features en el servidor local y en los servidores remotos que administra.", V),
   ("Iniciar sesiones de Windows PowerShell desde la propia consola de Server Manager.", V),
   ("Ejecutarse localmente en un Server Core para agregarle roles, ya que es la herramienta principal.", F),
   ("Unir un servidor al dominio en forma offline, generando el archivo de djoin en el controlador.", F)],
  "La p20 lista entre lo que permite Server Manager «adicionar roles y features» e «iniciar sesiones de Windows PowerShell». Es «la herramienta gráfica principal», y por ser gráfica no corre localmente en un Server Core (el profesor: «netamente gráfica»); al Core se lo maneja desde el Server Manager de otro servidor. La unión offline al dominio se hace ejecutando el comando djoin en el controlador de dominio y después en el servidor (p35), no desde Server Manager."))

R.append(q(15, "m1-s16", "Definición de PowerShell",
  "¿Cuál de las siguientes afirmaciones describe correctamente a Windows PowerShell?",
  [("Es un lenguaje de scripting y una interface de línea de comandos, diseñado para automatizar tareas administrativas.", V),
   ("Es la herramienta gráfica principal para administrar servidores Windows Server 2012 en forma local o remota.", F),
   ("Es un entorno de scripting integrado con interface gráfica, que ayuda a ejecutar scripts de otros lenguajes.", F),
   ("Es un lenguaje pensado para desarrollar aplicaciones de usuario, formado por verbos y adjetivos.", F)],
  "La p38 define a PowerShell como «un lenguaje de scripting y una interface de línea de comandos» y dice que «está diseñado para automatizar las tareas administrativas». La herramienta gráfica principal para administrar en forma local o remota es Server Manager (p20). El entorno de scripting integrado con interface gráfica es PowerShell ISE (p42), y ayuda con scripts de PowerShell, no de otros lenguajes. El lenguaje está pensado «puramente para administrar el Sistema Operativo» y se forma con verbos y sustantivos."))

R.append(q(16, "m1-s16", "Cmdlets de servicios",
  "Un administrador suspendió un servicio para hacer mantenimiento. Ahora necesita reanudarlo y después ver sus propiedades para confirmar que quedó en ejecución. ¿Qué cmdlet o cmdlets usa?",
  [("Resume-Service, que reanuda un servicio que estaba suspendido.", V),
   ("Get-Service, que visualiza las propiedades de un servicio, como su estado.", V),
   ("Start-Service, que es el cmdlet que reanuda un servicio suspendido.", F),
   ("Set-Service, que visualiza y muestra las propiedades de un servicio y su estado.", F)],
  "Según la tabla de Service Cmdlets de la p39, Resume-Service «reanuda un servicio suspendido» y Get-Service «visualiza las propiedades de un servicio», así que esas dos resuelven el caso. Start-Service existe, pero «inicia un servicio parado», no uno suspendido: es el par que más se confunde con Resume. Set-Service también existe, pero «configura las propiedades de un servicio»; visualizarlas es lo que hace Get-Service."))

R.append(q(17, "m1-s16", "Cmdlets del módulo ServerManager",
  "En un Server Core, un administrador quiere saber si el feature Windows Server Backup ya está instalado o si está disponible para instalar. ¿Qué cmdlet o cmdlets le dan esa información?",
  [("Get-WindowsFeature, que muestra los roles y features y si están instalados y disponibles.", V),
   ("Get-Service, ya que los features instalados figuran como servicios del servidor.", F),
   ("Install-WindowsFeature, que antes de instalar lista los features que están disponibles.", F),
   ("Remove-WindowsFeature, que muestra los features eliminados y los que siguen instalados.", F)],
  "Get-WindowsFeature «muestra la lista de roles y features de un servidor» y «si las features están instaladas y si están disponibles» (p41): es la única que responde. Get-Service visualiza propiedades de servicios, no la lista de features. Install-WindowsFeature instala un role o feature; no lista nada. Remove-WindowsFeature desinstala un role o feature. Las tres incorrectas son cmdlets reales del material con otra función."))

R.append(q(18, "m1-s3", "Definición de Servicio de Directorio",
  "¿Cuál de las siguientes afirmaciones describe correctamente a un Servicio de Directorio?",
  [("Aplicación que almacena y organiza la información de usuarios y recursos y permite gestionar el acceso de esos usuarios a los recursos.", V),
   ("Base de datos de propósito general que guarda usuarios y recursos y que, en la mayoría de los casos, está basada en SQL.", F),
   ("Servicio de infraestructura de la red, en la misma categoría que DNS, DHCP e Internet entre los recursos de un servidor.", F),
   ("Aplicación que almacena y organiza la información de los usuarios, mientras el acceso a los recursos se gestiona por separado en cada servidor.", F)],
  "La definición de la p8 tiene dos mitades: almacena y organiza la información de usuarios y recursos, y permite a los administradores gestionar el acceso de esos usuarios a los recursos (sobre X.500, LDAP y TCP/IP). La base de datos de propósito general con SQL es lo que el M2 contrapone al directorio. En la p4 el directorio es una categoría propia, separada de los Servicios de Infraestructura (DNS, DHCP, Internet). La última deja afuera los recursos y descentraliza la gestión del acceso: está incompleta y contradice la definición."))

R.append(q(19, "m1-s3", "Servicio de Directorio de Microsoft",
  "Una empresa con casa central y varias sucursales quiere que cada sucursal administre sus propios recursos, sin perder el control central de la red. ¿Qué característica o características del Servicio de Directorio de Microsoft responden a ese pedido?",
  [("Permite administrar los recursos en forma centralizada o descentralizada, según las necesidades de la empresa.", V),
   ("Brinda un control centralizado de los recursos de la red, aunque se administren desde cada sucursal.", V),
   ("Almacena los objetos en una estructura física, con un servidor por sucursal.", F),
   ("Exige una administración exclusivamente centralizada, porque el control de los recursos es centralizado.", F)],
  "La p10 lista, entre las características del Servicio de Directorio de Microsoft, el «control centralizado de los recursos de la red» y la «administración de recursos centralizada o descentralizada, de acuerdo a las necesidades de la empresa»: juntas responden al caso. La estructura donde guarda los objetos es lógica, no física, y no depende de un servidor por sucursal. «Exclusivamente centralizada» confunde control con administración: el control es centralizado, pero la administración puede ser descentralizada."))

R.append(q(20, "m1-s3", "Implementaciones de Servicio de Directorio",
  "Una organización tiene servidores UNIX, equipos MAC OS X y servidores Windows, y releva qué Servicio de Directorio existe en cada plataforma. ¿Cuál o cuáles de las siguientes asociaciones son correctas?",
  [("NIS (Network Information Services), implementado por Sun para entornos UNIX.", V),
   ("Open Directory, que la diapositiva asocia como servicio de directorio a MAC OS X.", V),
   ("Active Directory, que es la implementación de Servicio de Directorio de Microsoft.", V),
   ("eDirectory, implementado por Sun para entornos UNIX y soportado únicamente en ellos.", F),
   ("Open DS, desarrollado por Novell y soportado por Network, Windows y Linux.", F)],
  "La p9 da las asociaciones: NIS, implementado por Sun para entornos UNIX; Open Directory, de MAC OS X; Active Directory, de Microsoft. eDirectory es de Novell (no de Sun) y está soportado por Network, Windows y Linux, así que tampoco es «sólo UNIX». Open DS es de Sun (la nueva generación de servicio de directorio abierto); la frase le pega el fabricante y las plataformas de eDirectory. Sun aparece dos veces en la lista, y es el cruce más fácil de hacer."))

R.append(q(21, "m1-s7", "Roles y features en un caso",
  "Un administrador necesita que un servidor ofrezca carpetas compartidas a los usuarios de la red y, además, que pueda hacerse backups a sí mismo. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
  [("El Servidor de Archivos es una de las funciones de Windows Server 2012 y le da un servicio a los clientes de la red.", V),
   ("Windows Server Backup es un feature: un componente del servidor que generalmente no provee un servicio a los clientes.", V),
   ("Windows Server Backup es un rol, porque ofrece a los clientes una funcionalidad determinada de protección de datos.", F),
   ("El Servidor de Archivos es un feature, porque forma parte del servidor y se instala con Features on Demand.", F)],
  "El Servidor de Archivos figura entre las funciones de la p17 y da un servicio a los clientes (compartir carpetas). Windows Server Backup es el ejemplo de feature de la p18: un componente que forma parte del servidor y que «generalmente no provee directamente un servicio a los clientes». Las dos incorrectas intercambian las categorías: Windows Server Backup no es un rol, y el Servidor de Archivos no es un feature. Features on Demand instala features desde un origen instalador; no convierte un rol en feature."))

R.append(q(22, "m1-s7", "Features on Demand",
  "¿Cuál de las siguientes afirmaciones describe correctamente a Features on Demand en Windows Server 2012?",
  [("Permite instalar features desde un origen instalador (archivos o imagen) según las necesidades de configuración de la red.", V),
   ("Permite instalar features según la edición de Windows Server y el tipo de licencia adquirida para el servidor.", F),
   ("Permite instalar roles completos desde Internet, sin necesitar ningún origen instalador ni archivos de imagen.", F),
   ("Es un rol que agrupa los features que los clientes de la red le piden directamente al servidor en cada momento.", F)],
  "La definición de la p18 es una característica del sistema operativo que permite la instalación de los features «desde un origen instalador (archivos o imagen) en base a las necesidades de configuración que tenga la red». La segunda cambia el criterio (edición y licencia en vez de necesidades de la red). La tercera cambia features por roles y elimina el origen instalador, que es lo central. La cuarta lo presenta como un rol y les atribuye a los features un servicio directo a los clientes, que es justo lo que generalmente no dan."))

R.append(q(23, "m1-s6", "Instalación de un rol",
  "Un administrador instala el rol DHCP Server en un Windows Server 2012 con interfaz gráfica. ¿Cuál o cuáles de las siguientes afirmaciones sobre la instalación de ese rol son correctas?",
  [("Además de agregar los componentes, el servidor configura las opciones y servicios dependientes que el rol necesita.", V),
   ("El rol puede tener features como servicios dependientes, según la diapositiva de features.", V),
   ("En la consola de Server Manager, el servidor queda agrupado con los que tienen roles similares.", V),
   ("Se agregan sólo los componentes del rol; los servicios dependientes los configura después el administrador.", F),
   ("Por ser un rol, generalmente no provee directamente un servicio a los clientes de la red.", F)],
  "La p17 dice que al instalar un rol, «además de agregar componentes, el servidor configura opciones y servicios dependientes», y que en Server Manager «los servidores que tienen similares roles son agrupados». La p18 agrega que «los roles pueden tener features como servicios dependientes». La cuarta niega la configuración automática de los dependientes, que es lo que dice la diapositiva. La quinta le pega al rol un rasgo de los features: son ellos los que generalmente no proveen un servicio directo a los clientes; DHCP justamente se lo da."))

R.append(q(24, "m1-s8", "RSAT",
  "Un administrador quiere gestionar las cuentas de usuario del dominio desde su estación de trabajo con Windows 8, sin iniciar sesión en el controlador de dominio. ¿Qué opción u opciones son adecuadas?",
  [("Instalar en Windows 8 el feature RSAT y usar desde allí Active Directory Users and Computers.", V),
   ("Ejecutar sconfig.cmd en la estación con Windows 8, que administra los usuarios del dominio.", F),
   ("Conectarse por Escritorio Remoto al controlador, ya que es la única herramienta de administración remota.", F),
   ("Promover la estación a controlador de dominio, porque ADUC sólo puede abrirse en un DC.", F)],
  "RSAT son «todas las Herramientas Administrativas que permiten administrar remotamente un servidor y que se pueden instalar por ejm. en Windows 8», y Active Directory Users and Computers es una de esas herramientas (p21). sconfig.cmd es el menú de configuración de un Server Core: no corre en Windows 8 ni administra usuarios. El Escritorio Remoto existe, pero no es la única herramienta remota (WindowsRM, RSAT, Server Manager remoto). Y ADUC no exige estar en un controlador de dominio: con RSAT se usa desde la estación."))

R.append(q(25, "m1-s13", "Configuraciones post-instalación",
  "Después de instalar Windows Server 2012 con GUI, Server Manager muestra que el servidor tiene un nombre aleatorio, IPv4 asignada por DHCP y está en WORKGROUP. ¿Cuál o cuáles de las siguientes tareas figuran entre las configuraciones post-instalación?",
  [("Configurar la dirección IP del servidor, que hoy está asignada por DHCP.", V),
   ("Configurar el nombre del servidor, que hoy es un nombre aleatorio.", V),
   ("Unir el servidor al dominio de Active Directory, que hoy está en WORKGROUP.", V),
   ("Promover el servidor a controlador de dominio y crear el bosque.", F),
   ("Instalar aparte el Analizador de Mejores Prácticas de Server Manager.", F)],
  "La p33 lista las configuraciones postinstalación: configurar la dirección IP, configurar el nombre del servidor, unirlo al dominio de Active Directory, la zona horaria, las actualizaciones automáticas, el escritorio remoto y el firewall. Promover a controlador de dominio y crear el bosque es instalar un rol (M2), no una tarea de esa lista. El Analizador de Mejores Prácticas viene incluido en Server Manager (p20): no hay que instalarlo aparte."))

R.append(q(26, "m1-s14", "Unión offline con djoin",
  "¿Cuál de las siguientes afirmaciones describe correctamente la unión al dominio en forma offline de un servidor que no tiene conectividad con el controlador de dominio?",
  [("djoin se ejecuta en el controlador de dominio, se transfiere el archivo generado y se ejecuta djoin en el servidor, que luego se reinicia.", V),
   ("djoin se ejecuta sólo en el servidor que se une, que genera el archivo y lo envía al controlador de dominio cuando hay conectividad.", F),
   ("djoin se ejecuta primero en el servidor que se une y después en el controlador de dominio, que reserva el nombre y lo reinicia.", F),
   ("djoin se ejecuta en el controlador de dominio y en el servidor, y la unión queda aplicada sin necesidad de reinicializarlo.", F)],
  "Los pasos de la p35 son: asegurar los privilegios, ejecutar djoin en el controlador de dominio para generar el archivo y reservar el nombre, transferir ese archivo al servidor, ejecutar djoin en el servidor y reinicializarlo. La que lo ejecuta sólo en el servidor deja afuera el paso del controlador. La que invierte el orden pone primero el servidor, cuando el archivo se genera en el controlador. La última es correcta en las máquinas, pero niega el reinicio final que la diapositiva pide."))

R.append(q(27, "m1-s8", "Server Manager en un Server Core",
  "Un administrador necesita instalar el rol DNS en un Server Core, y su primera idea es abrir Server Manager en la consola del propio Core. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
  [("Server Manager no puede usarse localmente en el Core, porque es una herramienta gráfica.", V),
   ("Puede instalar el rol desde el Server Manager de otro servidor, con la administración remota habilitada.", V),
   ("Puede instalar el rol con la opción correspondiente del menú Server Configuration de sconfig.cmd.", F),
   ("Puede abrir Active Directory Users and Computers en el Core e instalar el rol desde esa consola.", F),
   ("Debe convertir el Core a la opción con GUI, porque un Server Core no admite la instalación de roles.", F)],
  "Server Manager es «netamente gráfica» (así lo corrigió el profesor) y no corre en un equipo sin interfaz; pero administra servidores «en forma local o remota» (p20), y el Core se administra remotamente habilitando esa opción (p16): en el TP1 se le instala un rol así. El menú de sconfig.cmd no tiene opción para instalar roles. ADUC también es gráfica y sirve para objetos de Active Directory, no para instalar roles. Y el Core sí admite roles: no hace falta convertirlo."))

R.append(q(28, "m1-sp", "Herramientas gráficas y Server Core",
  "En un Server Core de Windows Server 2012, ¿cuál o cuáles de las siguientes herramientas no pueden usarse localmente porque son gráficas?",
  [("Active Directory Users and Computers, una de las herramientas administrativas.", V),
   ("Server Manager, la herramienta principal para administrar servidores.", V),
   ("Windows PowerShell ISE, el entorno de scripting integrado de PowerShell.", V),
   ("sconfig.cmd, ejecutado en la ventana de comandos del servidor.", F),
   ("Windows PowerShell, ejecutado desde la línea de comandos del propio Server Core.", F)],
  "En la corrección de la pregunta 7 el profesor descartó las tres herramientas gráficas: Server Manager («netamente gráfica»), Active Directory Users and Computers («eso es gráfico») y PowerShell ISE («así, ejecutado así, es gráfica»). sconfig.cmd corre en la ventana cmd.exe (p37) y fue la opción correcta del parcial. Windows PowerShell es una interface de línea de comandos (p38) y la p16 la nombra, junto con sconfig.cmd, como la forma de administrar localmente un Core."))

R.append(q(29, "m1-sp", "Usos de una imagen ISO",
  "Un administrador descargó la imagen ISO de Windows Server 2012. ¿Qué uso o usos de esa imagen son correctos?",
  [("Armar con ella un DVD booteable para instalar Windows Server 2012 en un servidor físico.", V),
   ("Usarla montada como fuente de instalación del sistema operativo invitado de una máquina virtual.", V),
   ("Copiarla a un recurso compartido de red, que es más rápido que instalar con Windows DS.", F),
   ("Montarla en el servidor físico, pero sólo si tiene drive de DVD, que la imagen montada requiere.", F)],
  "El profesor lo dijo en la consulta: de una imagen «podés armarte un DVD booteable o la podés usar a esa imagen montada como fuente de un hipervisor», y el hipervisor la usa para instalar el sistema operativo invitado. El recurso compartido de red existe como medio, pero la p28 dice que es «mucho más lento que usar Windows DS», no más rápido. La imagen montada no requiere un drive de DVD: «requiere un drive para DVD» es la desventaja del medio óptico (p26)."))

R.append(q(30, "m1-s15", "sconfig: administración remota",
  "Un administrador quiere que un Server Core pueda ser administrado desde otros equipos con consolas, utilitarios de línea de comandos o Windows PowerShell. Desde sconfig.cmd, ¿qué opción u opciones debe configurar?",
  [("Configure Remote Management, que es la opción que configura WindowsRM en el servidor.", V),
   ("Remote Desktop, ya que es el Escritorio Remoto el que usa PowerShell para conectarse.", F),
   ("Add Local Administrator, que habilita la administración remota de los administradores.", F),
   ("Network Settings, que alcanza para que el servidor acepte consolas y comandos remotos.", F)],
  "La p24 dice que con WindowsRM «se pueden usar consolas, utilitarios de línea de comandos, o Windows PowerShell para realizar tareas de administración en forma remota», y en sconfig.cmd eso es la opción 4, Configure Remote Management (p36–37). Remote Desktop es la opción 7 y da una sesión completa, como logeado localmente; no es lo que usa PowerShell. Add Local Administrator agrega cuentas con privilegios locales. Network Settings configura la placa de red, que hace falta pero no habilita la administración remota."))

# mezclar el orden de presentación por tema (los ids se renumeran después)
orden = [1, 9, 18, 7, 16, 2, 21, 13, 5, 20, 11, 3, 27, 22, 10, 25, 6, 4, 15, 28, 23, 8, 19, 17, 12, 29, 24, 14, 26, 30]
assert sorted(orden) == list(range(1, 31))
R = [R[i - 1] for i in orden]
for k, x in enumerate(R, 1):
    x["id"] = f"m1-r{k:02d}"

# ---------------------------------------------------------------- C. agregados menores
GLOS = [
    {"termino": "Herramienta gráfica (en Server Core)",
     "def": "Server Manager, Active Directory Users and Computers y Windows PowerShell ISE son gráficas: no se usan localmente en un Server Core. Localmente valen sconfig.cmd, CMD y Windows PowerShell (Parcial 1, pregunta 7).",
     "seccion": "m1-sp"},
    {"termino": "Superficie de ataque",
     "def": "Conjunto de puntos por los que un sistema puede ser atacado. El profesor: conectarse por Escritorio Remoto «te da más superficie de ataque» que administrar con scripts de PowerShell. (La definición general es un agregado.)",
     "seccion": "m1-sp"},
    {"termino": "Sistema operativo invitado",
     "def": "El sistema operativo que se instala dentro de una máquina virtual. Según el profesor, el hipervisor lo instala desde una imagen montada.",
     "seccion": "m1-sp"},
    {"termino": "Hipervisor",
     "def": "Software que ejecuta las máquinas virtuales. En el M1 aparece por la imagen montada (p28): necesitar un hipervisor no es una desventaja de ese medio. Los tipos se ven en el M8.",
     "seccion": "m1-sp"},
    {"termino": "CMD",
     "def": "La línea de comandos de Windows (cmd.exe). sconfig.cmd se ejecuta en esa ventana y su opción 13 es «Exit to Command Line» (p37). Fue la opción correcta de la pregunta 7 del parcial, junto con sconfig.",
     "seccion": "m1-sp"},
]
existentes = {g["termino"].lower() for g in u["glosario"]}
for g in GLOS:
    assert g["termino"].lower() not in existentes, g["termino"]

AUD = [
    {"tema": "Parcial 1: pregunta 7, herramientas locales en Server Core (sconfig/CMD sí; Server Manager, ADUC y PowerShell ISE no)", "seccion": "m1-sp", "estado": "cubierto"},
    {"tema": "Consulta: imagen montada sin desventaja; necesitar un hipervisor no lo es (M1 p28)", "seccion": "m1-sp", "estado": "cubierto"},
    {"tema": "Consulta: las preguntas de examen son casos concretos, no hipótesis", "seccion": "m1-sp", "estado": "cubierto"},
    {"tema": "Consulta: administración remota y automatización con Windows PowerShell (ancho de banda, superficie de ataque, ejemplo de la minera)", "seccion": "m1-sp", "estado": "cubierto"},
    {"tema": "Consulta: formato del recuperatorio (multiple choice, no se avisa cuántas son correctas)", "seccion": "m1-sp", "estado": "cubierto"},
]

# ---------------------------------------------------------------- ensamblar
n_sec, n_quiz, n_glos, n_aud = len(u["secciones"]), len(u["quiz"]), len(u["glosario"]), len(u["auditoria"])
u["secciones"].insert(0, sp)
u["quiz"].extend(R)
u["glosario"].extend(GLOS)
u["auditoria"].extend(AUD)
u["fidelidad"]["fuentes"] += (" Ampliación para el recuperatorio (dic. 2026): transcripciones automáticas de la consulta de corrección del Primer Parcial "
    "(pregunta 7, Server Core, y la explicación posterior sobre PowerShell) y de la consulta general (#2, imagen montada y regla de casos concretos; cierre sobre el formato).")
u["fidelidad"]["agregado"] += (" Ampliación dic. 2026: la sección «Lo que dijo el profe en las consultas» reconstruye como dudosa la primera opción de la pregunta 7 "
    "(transcripción ilegible) y marca dos contradicciones con cajas «Para el examen / Técnicamente» (PowerShell remoto «con SSH» frente a WinRM en Windows Server 2012; "
    "que un hipervisor «siempre» necesite una imagen montada). La definición general de superficie de ataque del glosario es agregada. "
    "Las 30 preguntas m1-r01 a m1-r30 son nuevas, en el formato del parcial, y salen del material del módulo y de lo dicho por el profesor.")
u["intro"] += "<p>Para el recuperatorio, empezá por la sección «Lo que dijo el profe en las consultas»: la pregunta real de Server Core y la imagen montada.</p>"

# comprobar que lo viejo quedó intacto
base = json.loads(re.match(r"^ASO\.addUnit\((.*)\);?\s*$", src, re.S).group(1))
assert u["secciones"][1:] == base["secciones"] and len(u["secciones"]) == n_sec + 1
assert u["quiz"][:n_quiz] == base["quiz"]
assert u["glosario"][:n_glos] == base["glosario"]
assert u["auditoria"][:n_aud] == base["auditoria"]
assert u["desarrollo"] == base["desarrollo"] and u["conexiones"] == base["conexiones"]
assert u["intro"].startswith(base["intro"])
for k in ("fuentes", "agregado"):
    assert u["fidelidad"][k].startswith(base["fidelidad"][k])
assert u["fidelidad"]["huecos"] == base["fidelidad"]["huecos"]

with open(OUT, "w", encoding="utf-8") as f:
    f.write("ASO.addUnit(" + json.dumps(u, ensure_ascii=False, indent=1) + ");\n")

# métricas propias de las 30
from collections import Counter
cnt = Counter(sum(o["v"] for o in x["opciones"]) for x in R)
larga = sum(max(x["opciones"], key=lambda o: len(o["t"]))["v"] for x in R)
prop = sum(sum(o["v"] for o in x["opciones"]) / len(x["opciones"]) for x in R) / len(R)
lc = [len(o["t"]) for x in R for o in x["opciones"] if o["v"]]
li = [len(o["t"]) for x in R for o in x["opciones"] if not o["v"]]
print("reparto correctas:", dict(sorted(cnt.items())))
print(f"30 nuevas: más larga correcta {100*larga/30:.0f}% (esperado {100*prop:.0f}%), ratio {sum(lc)/len(lc)/(sum(li)/len(li)):.2f}")
for x in R:
    ops = x["opciones"]; m = max(ops, key=lambda o: len(o["t"]))
    print(x["id"], x["tema"][:28], sum(o["v"] for o in ops), "larga=V" if m["v"] else "", [len(o["t"]) * (1 if o["v"] else -1) for o in ops], len(x["explicacion"]))
print("escrito", os.path.abspath(OUT))
