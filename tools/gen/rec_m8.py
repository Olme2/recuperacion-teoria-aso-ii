#!/usr/bin/env python3
"""Amplía el Módulo 8 (Virtualización) para el recuperatorio de ASO II.

Lee  /home/claude/calibracion-rec/base/m8.js (módulo aprobado, no se toca)
Agrega: sección m8-sp (lo que dijo el profe), 30 preguntas formato parcial
        (pide "cuales"), glosario, auditoría, fidelidad e intro.
Escribe /home/claude/recuperacion-teoria-aso-ii/data/m8.js

Fuentes de lo agregado: consulta1-correccion-parcial.md (corrección del
Primer Parcial: P4 hipervisor tipo 1 y P5 switch virtual) y
consulta2-general.md (#2 imagen montada como fuente de instalación de VMs).
"""
import json, re, os

BASE = "/home/claude/calibracion-rec/base/m8.js"
OUT = "/home/claude/recuperacion-teoria-aso-ii/data/m8.js"


def cargar(path):
    src = open(path, encoding="utf-8").read().strip()
    m = re.match(r"^ASO\.addUnit\((.*)\);?\s*$", src, re.S)
    return json.loads(m.group(1))


u = cargar(BASE)

# ---------------------------------------------------------------------------
# A. Sección nueva al principio
# ---------------------------------------------------------------------------
SP_HTML = """
<p>El recuperatorio va a ser “muy, muy parecido a lo que fue el primer parcial, corto, medianamente rápido” y “casi con seguridad” multiple choice. De este módulo el profesor corrigió en la consulta dos preguntas reales del Primer Parcial (hipervisor tipo 1 y switch virtual) y, en la consulta general, explicó el uso de la imagen montada como fuente de instalación de máquinas virtuales. Esta sección junta todo eso, con sus palabras.</p>
<h4>Cómo arma las preguntas (vale para todo el módulo)</h4>
<ul>
<li>No avisa cuántas opciones son correctas: copia el formato de los exámenes de Microsoft y Cisco, que “no te dice cuántos, porque se supone que ahí es donde vos aplicás, digamos, el máximo de lo que sabés sobre ese punto”. En las dos preguntas de virtualización del parcial había <b>una sola</b> correcta.</li>
<li>Son casos concretos, no hipótesis: “la idea en este tipo de evaluaciones es no entrar a divagar, es presentar casos concretos donde uno, bueno, en base a lo que sabe y un poquito más de sentido común decir bueno, va por aquí o va para allá”.</li>
<li>“Todo lo que está preguntado acá, salvo excepciones que les pedí que estudien un poquito, es lo que yo me he cansado de decir en las clases”. Y sobre los cuatro temas del parcial: “los cuatro temas dan vuelta a lo mismo”.</li>
</ul>

<h4>Primer Parcial, pregunta 4: hipervisor tipo 1</h4>
<p>Enunciado: <i>“¿Cuál de las siguientes afirmaciones describe correctamente a un hipervisor Tipo 1?”</i> (enunciado en singular: una sola correcta).</p>
<div class="tbl"><table><thead><tr><th>Opción del parcial</th><th>¿Correcta?</th><th>Por qué (profesor / material)</th></tr></thead><tbody>
<tr><td>“Se ejecuta directamente sobre el hardware y gestiona los sistemas operativos”</td><td><b>Sí</b> (la única)</td><td>Es la definición de p10: “el hypervisor se ejecuta directamente sobre el hardware y gestiona los SO invitados”. El profesor: “Casualmente” es esa; “Así que era la C”.</td></tr>
<tr><td>“No permite el aislamiento entre máquinas virtuales”</td><td>No</td><td>“Eso no va.” Contradice p9: los hipervisores garantizan un nivel de aislamiento entre los invitados.</td></tr>
<tr><td>“Se ejecuta como una aplicación de un sistema operativo…”</td><td>No</td><td>“No va.” Es la descripción del <b>tipo 2</b> (p10: se ejecuta en el entorno convencional de un SO, como capa de software sobre el SO anfitrión). Atributo de otro concepto parecido.</td></tr>
<tr><td>“Solo permite ejecutar máquinas virtuales que utilicen el mismo sistema operativo”</td><td>No</td><td>“Nada que ver.” Lo de “el mismo SO / mismo kernel” es de la <b>virtualización a nivel de sistema operativo</b> (p28–29), que ni siquiera tiene hipervisor. Además “solo” es un absoluto.</td></tr>
</tbody></table></div>
<div class="trampa"><b>Así lo toma la cátedra</b><p>Parcial 1, P4. El profesor leyó todas las opciones: “Casualmente, ‘se ejecuta directamente sobre el hardware y gestiona los sistemas operativos’.” Sobre las otras: “‘No permite el aislamiento entre máquinas virtuales’, eso no va. ‘Se ejecuta como una aplicación de un sistema operativo…’, no va. ‘Solo permite ejecutar máquinas virtuales que utilicen el mismo sistema operativo’, nada que ver.” Las tres incorrectas siguen los mecanismos de siempre: contradecir la definición (aislamiento), pegar la descripción del tipo 2 y pegar un atributo de la virtualización a nivel de SO con un “solo”.</p></div>

<h4>Primer Parcial, pregunta 5: switch virtual interno</h4>
<p>Enunciado: <i>“¿Qué tipo de switch virtual permite la comunicación entre las máquinas virtuales y el servidor de virtualización, pero no establece por sí mismo una conexión a red externa?”</i> El profesor la definió como “una pregunta medianamente simple” que “contestaron casi todos bien”.</p>
<div class="tbl"><table><thead><tr><th>Opción del parcial</th><th>¿Correcta?</th><th>Por qué (profesor / material)</th></tr></thead><tbody>
<tr><td>“Switch interno”</td><td><b>Sí</b> (la única)</td><td>“El único que va ahí es el switch interno”, el que permite comunicar “las máquinas virtuales con el host”. p52: comunica las VM entre sí y también las VM con el servidor de virtualización.</td></tr>
<tr><td>“Switch externo”</td><td>No</td><td>“No porque [es una red] externa.” p52: mapea una red con un adaptador de red o un equipo de adaptadores, es decir, conecta con la red física; el enunciado pide justo lo contrario.</td></tr>
<tr><td>“Switch privado”</td><td>No</td><td>“Tampoco, porque no comunica con el host que está virtualizando.” p52: comunica entre las VM, pero no a ellas con el servidor de virtualización.</td></tr>
<tr><td>“Switch de enrutamiento”</td><td>No</td><td>“Menos, […] porque ese es un switch que te comunica con redes externas.” No es ninguno de los tipos de p52 (ver la caja de abajo).</td></tr>
</tbody></table></div>
<div class="trampa"><b>Así lo toma la cátedra</b><p>Parcial 1, P5. “‘Switch externo’, no porque [¿red?] externa. ‘Switch privado’ tampoco, porque no comunica con el host que está virtualizando. ‘Switch de enrutamiento’ menos, […] porque ese es un switch que te comunica con redes externas. El único que va ahí es el ‘switch interno’, que es el que permite comunicar […] las máquinas virtuales con el host.” La regla para no fallar: <b>interno y privado se diferencian sólo en si el host participa</b>; el externo es el único que sale a la red física.</p></div>

<h4>Consulta general: la imagen montada como fuente de instalación de las VM</h4>
<p>Un alumno preguntó si, en la comparación de medios de instalación de M1 (diapositiva 28: medio óptico, medio USB, imagen montada y recurso compartido de red), podía considerarse una desventaja de la imagen montada que la tenga que manejar un hipervisor. La diapositiva dice:</p>
<div class="def"><b>Imagen Montada</b><p>Ventaja: Con la Virtualización se puede montar una imagen e instalar desde allí la máquina virtual. Desventajas: Ninguna.</p><span class="src">M1 p28</span></div>
<p>Respuesta del profesor, sin perder ningún dato:</p>
<ul>
<li>Veredicto: <b>“No, no, no.”</b> Que la maneje un hipervisor no es una desventaja.</li>
<li>De una imagen montada “podés armarte un DVD booteable o la podés usar a esa imagen montada como fuente de un hipervisor”.</li>
<li>“Un hipervisor siempre va a necesitar, para que vos le instalés un sistema operativo invitado, siempre va a necesitar una imagen montada. Digamos que instalar una máquina virtual implica instalarla desde una imagen montada. Los hipervisores en este caso se basan de esa imagen; es una instalación medianamente bastante sencilla.”</li>
<li>Ventaja que agregó (“es digamos un poco lógico”): si la imagen está montada en el <b>mismo disco</b> que el hipervisor o en el <b>mismo lector de DVD</b> del hipervisor, “yo me ahorro el tráfico de red”.</li>
<li>Desventaja “entre comillas”: si la imagen estuviera en un <b>sitio de red compartido</b> y hay varias instalaciones de máquinas virtuales en distintas máquinas, “el tráfico de red puede colapsar; esa sería una supuesta desventaja”.</li>
<li>Y aclaró que eso no se toma: “Suponete que yo te diga qué desventaja tiene y vos pongas ‘ninguna’. Bueno, es lo que he sacado de ahí […] y yo te venga y te diga ‘no, pero imaginate el caso de que…’ […] No, no es esa la idea en los exámenes.”</li>
</ul>
<div class="trampa"><b>Así lo tomaría la cátedra</b><p>Si aparece “qué desventaja tiene la imagen montada”, la respuesta es la de la diapositiva: <b>ninguna</b>. Si aparece un caso de instalación de VM, la imagen montada es la fuente normal de instalación del invitado, y tenerla en el mismo disco o lector que el hipervisor evita tráfico de red.</p></div>

<h4>Contradicciones y matices (no se evalúan en el quiz)</h4>
<div class="agregado"><b>Agregado: “un hipervisor siempre necesita una imagen montada”</b><p>Para el examen: lo que dijo el profesor. La imagen montada es la fuente con la que se instala el SO invitado de una VM, y su necesidad no es una desventaja.</p><p>Técnicamente: el “siempre” es demasiado fuerte. El propio material muestra otras formas de poblar una VM: Windows Deployment Services instala “desde una archivo de imagen .wim o desde archivos VHD” con clientes que “bootean desde la placa de Red (PXE)” (M1 p29), las plantillas de máquinas virtuales (M8 p17), los differencing disks enlazados a un parent con el SO ya instalado (M8 p50) y el TP8, que monta el DVD en la VM. Por eso este punto no se pregunta en el quiz con un “siempre”.</p></div>
<div class="agregado"><b>Agregado: el “switch de enrutamiento”</b><p>Para el examen: es incorrecta, y el profesor la descartó diciendo que “ese es un switch que te comunica con redes externas”.</p><p>Técnicamente: Hyper-V no tiene un tipo de switch virtual “de enrutamiento”. La diapositiva p52 dice que “hay 3 tipos de switch virtual” (externo, interno y privado) y lista además los VLAN IDs, que tampoco son un tipo. Lo que comunica con la red externa es el switch <b>externo</b>. La opción está mal por las dos razones; lo que no conviene es aprender que existe un “switch de enrutamiento”.</p></div>
<p>Ninguna de las contradicciones generales detectadas en las consultas (RID Master, RAID 0, PTR, políticas de cuenta por OU, Catálogo Global “uno por bosque”, replicación “por árbol”) toca temas de este módulo.</p>
""".strip()

sp = {"id": "m8-sp", "titulo": "Lo que dijo el profe en las consultas", "estrellas": 3,
      "pags": "consultas dic. 2026", "html": SP_HTML}

# ---------------------------------------------------------------------------
# B. 30 preguntas formato parcial (pide "cuales": v=true = hay que marcarla)
# ---------------------------------------------------------------------------
def Q(n, sec, tema, sobre, ops, expl):
    return {"id": f"m8-r{n:02d}", "seccion": sec, "tema": tema, "pide": "cuales",
            "sobre": sobre, "opciones": [{"t": t, "v": v} for t, v in ops],
            "explicacion": expl}

V, F = True, False
NUEVAS = [
Q(1, "m8-s4", "Hipervisor tipo 1 (variante P4)",
  "Una empresa quiere consolidar seis servidores en un único equipo físico y necesita que el software de virtualización tenga acceso directo al hardware, sin un sistema operativo de escritorio por debajo. ¿Cuál de las siguientes afirmaciones describe correctamente el tipo de hipervisor que necesita?",
  [("Un hipervisor tipo 1, que se ejecuta directamente sobre el hardware y gestiona los sistemas operativos invitados, como Microsoft Hyper-V o VMware ESXi.", V),
   ("Un hipervisor tipo 2, que se ejecuta como una aplicación del sistema operativo anfitrión y por eso aprovecha mejor el hardware del servidor físico consolidado.", F),
   ("Un hipervisor tipo 1, con la limitación de que sólo permite ejecutar máquinas virtuales que usen el mismo sistema operativo que el Dominio de Control.", F),
   ("Un hipervisor tipo 2 como VMware Workstation o VirtualBox, que se instala directamente sobre el hardware sin un sistema operativo anfitrión.", F)],
  "Correcta: la del tipo 1 que corre directamente sobre el hardware y gestiona los SO invitados (p10), con dos ejemplos de la cátedra. Incorrectas: la del tipo 2 “como aplicación” contradice el caso, que pide acceso directo sin SO debajo; la del tipo 1 que “sólo permite el mismo SO” pega un atributo de la virtualización a nivel de SO, igual que el distractor del parcial real; y la última junta ejemplos de tipo 2 con la descripción del tipo 1."),
Q(2, "m8-s4", "Ejemplos de hipervisor tipo 1",
  "Un administrador tiene que elegir un hipervisor tipo 1 para el datacenter y revisa la lista de productos que da la cátedra. ¿Cuál o cuáles de los siguientes productos son hipervisores tipo 1?",
  [("Microsoft Hyper-V, que se agrega como rol de Windows Server 2012 y tiene una capa Hypervisor con acceso directo al hardware.", V),
   ("VMware ESX/ESXi y Citrix XenServer, que figuran entre los ejemplos de hipervisor nativo o bare-metal de la cátedra.", V),
   ("Microsoft Virtual PC, por ser del mismo fabricante que Hyper-V y compartir con él la capa Hypervisor sobre el hardware.", F),
   ("VMware Workstation y VMware Server, porque pertenecen a la misma familia de productos que VMware ESXi.", F)],
  "Son correctas Hyper-V (p10 y p40: aunque se instale como rol, su capa Hypervisor accede directo al hardware) y ESX/ESXi con Citrix XenServer, que están en la lista de tipo 1 de p10. Son incorrectas Microsoft Virtual PC y VMware Workstation/Server: los tres figuran en p10 como ejemplos de tipo 2 (hosted). El fabricante no define el tipo; lo define si el hipervisor corre sobre el hardware o sobre un SO anfitrión."),
Q(3, "m8-s4", "Hipervisor tipo 2",
  "Un alumno instala VirtualBox sobre el Windows de su notebook para hacer el TP1 y crea ahí la máquina virtual SRVXX. ¿Cuál de las siguientes afirmaciones describe correctamente esa instalación?",
  [("Es un hipervisor tipo 2: el software de virtualización es una capa que se ejecuta sobre el sistema operativo anfitrión de la notebook.", V),
   ("Es un hipervisor tipo 1, porque la máquina virtual accede directamente al hardware real de la notebook a través de VirtualBox.", F),
   ("El Windows de la notebook pasa a ser el Dominio de Control y las máquinas virtuales que se crean son Dominios Lógicos.", F),
   ("Es virtualización a nivel de sistema operativo, porque el invitado comparte el kernel del Windows de la notebook.", F)],
  "Correcta: VirtualBox es ejemplo de tipo 2 (p10), la capa de software que corre sobre el SO anfitrión. Incorrectas: llamarlo tipo 1 contradice esa clasificación; “Dominio de Control” y “Dominios Lógicos” son los nombres del tipo 1, donde el SO de gestión corre sobre el hypervisor, no debajo; y la virtualización a nivel de SO no tiene hipervisor y no puede alojar otro SO, mientras que VirtualBox instala un Windows Server completo."),
Q(4, "m8-s3", "Funciones del hipervisor",
  "¿Cuál o cuáles de las siguientes afirmaciones describen funciones que la cátedra le atribuye a los hipervisores?",
  [("Permiten que diferentes sistemas operativos, tareas y configuraciones de software coexistan en una misma máquina física.", V),
   ("Abstraen los recursos físicos de la máquina anfitriona para las distintas máquinas virtuales que se ejecutan en ella.", V),
   ("Garantizan un nivel de aislamiento entre los invitados, de modo que no interfieran entre ellos ni con el anfitrión.", V),
   ("Exponen a cada invitado los detalles técnicos del hardware real, para que el SO invitado use sus drivers sin capa intermedia.", F)],
  "Las tres primeras salen de p9 (coexistencia en una misma máquina física, abstracción de los recursos físicos, nivel de aislamiento) y de la regla de p7 de que los invitados no deben interferir entre ellos ni con el anfitrión. Es incorrecta la que dice que exponen los detalles del hardware: el factor común de la virtualización es ocultarlos por encapsulación y crear una interfaz externa que esconde la implementación (p3); el hipervisor da una interfaz única para el hardware."),
Q(5, "m8-s22", "Switch interno (variante P5)",
  "Un administrador arma en Hyper-V un laboratorio de prueba: las máquinas virtuales se tienen que comunicar entre sí y con el servidor de virtualización para copiar archivos, pero no deben tener salida a la red física de la empresa. ¿Qué tipo o tipos de switch virtual cumplen el requisito?",
  [("Un switch interno, que comunica a las máquinas virtuales entre sí y también a las máquinas virtuales con el servidor de virtualización.", V),
   ("Un switch privado, que comunica a las máquinas virtuales entre sí y además con el servidor de virtualización, sin usar una placa física.", F),
   ("Un switch externo, porque es el único tipo en el que el servidor de virtualización participa de la misma red que las VM.", F),
   ("Un switch con VLAN IDs, el cuarto tipo de switch virtual, que aísla a las VM de la red física pero las deja ver al host.", F)],
  "Correcta: el interno (p52) es el que une VM con VM y VM con el servidor de virtualización, sin mapear un adaptador físico. Incorrectas: el privado no comunica a las VM con el servidor de virtualización, y esa afirmación le atribuye justo lo que le falta; el externo mapea la red física y el caso pide no salir a ella, y además no es el único en el que participa el host; los VLAN IDs no son un cuarto tipo, extienden VLANs sobre las redes externas."),
Q(6, "m8-s22", "Switch privado",
  "Una empresa necesita que dos máquinas virtuales de prueba intercambien datos entre ellas sin poder comunicarse ni con el servidor de virtualización ni con la red física. ¿Qué tipo o tipos de switch virtual cumplen el requisito?",
  [("Un switch privado, que comunica a las máquinas virtuales entre sí pero no las comunica con el servidor de virtualización.", V),
   ("Un switch interno, que comunica sólo a las máquinas virtuales entre sí y deja afuera al servidor de virtualización.", F),
   ("Un switch externo sin equipo de adaptadores, que queda limitado a las máquinas virtuales de ese servidor.", F),
   ("Cualquiera de los tres tipos, porque las VM nunca se comunican con el servidor de virtualización si no tienen los servicios de integración.", F)],
  "Correcta: el privado (p52) comunica entre las VM pero no a ellas con el servidor de virtualización, que es exactamente lo que pide el caso. Incorrectas: la del interno le asigna el comportamiento del privado, cuando el interno sí incluye al servidor de virtualización; el externo siempre mapea la red con un adaptador o un equipo de adaptadores, así que sale a la red física; y la última usa un absoluto falso que mezcla los servicios de integración (p44) con las redes virtuales."),
Q(7, "m8-s22", "Switch externo",
  "Un servidor Hyper-V aloja un servidor web virtual que tiene que ser accesible desde las PC de la LAN física de la empresa, que está segmentada en VLANs. ¿Cuál o cuáles de las siguientes afirmaciones sobre la red virtual son correctas?",
  [("Hay que usar un switch externo, que mapea la red virtual con un adaptador de red físico del servidor o con un equipo de adaptadores.", V),
   ("Se pueden configurar VLAN IDs para extender las VLANs dentro del switch del servidor de virtualización sobre las redes externas.", V),
   ("Hay que usar un switch interno, porque comunica a las VM con el servidor de virtualización y, a través de él, con toda la LAN.", F),
   ("Hay que usar un switch de enrutamiento, que es el tipo de switch virtual de Hyper-V pensado para comunicar las VM con redes externas.", F)],
  "Correctas: el switch externo es el que mapea la red con un adaptador o un equipo de adaptadores (p52), y los VLAN IDs sirven para extender VLANs dentro del switch del servidor de virtualización sobre las redes externas (p52). Incorrectas: el interno no establece por sí mismo una conexión a la red externa, como dejó claro el parcial real; y el “switch de enrutamiento” no es ninguno de los tres tipos de switch virtual de la diapositiva."),
Q(8, "m8-s22", "Tipos de switch virtual",
  "Un administrador abre el Virtual Switch Manager de Hyper-V para crear la red de sus máquinas virtuales. ¿Cuál de las siguientes afirmaciones describe correctamente los tipos de switch virtual según la cátedra?",
  [("Hay tres tipos, externo, interno y privado; los VLAN IDs son una opción para extender VLANs sobre las redes externas, no otro tipo.", V),
   ("Hay cuatro tipos, externo, interno, privado y de enrutamiento; este último es el que comunica a las VM con las redes externas.", F),
   ("Hay cuatro tipos, externo, interno, privado y VLAN, y el de VLAN es el único que se asocia a un adaptador de red físico.", F),
   ("Hay dos tipos, externo e interno; privado es el nombre que toma un switch interno cuando no tiene VLAN IDs configurados.", F)],
  "Correcta: p52 dice “Hay 3 tipos de switch virtual” (externo, interno y privado) y agrega los VLAN IDs como algo que extiende VLANs sobre las redes externas. Incorrectas: el “switch de enrutamiento” fue un distractor del parcial real y no existe en la diapositiva; la de cuatro tipos con VLAN cuenta mal y le quita al externo su rasgo propio, mapear un adaptador; y la de dos tipos inventa que el privado sea una variante del interno, cuando difieren en si el host participa."),
Q(9, "m8-s22", "Interno vs privado",
  "Un administrador compara los switches virtuales interno y privado antes de armar dos laboratorios en Hyper-V. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
  [("Los dos permiten que las máquinas virtuales conectadas a ellos se comuniquen entre sí.", V),
   ("Sólo el switch interno comunica a las máquinas virtuales con el servidor de virtualización.", V),
   ("El switch interno no establece por sí mismo una conexión a la red física externa.", V),
   ("El switch privado comunica a las VM con el servidor de virtualización, pero no a las VM entre sí.", F)],
  "Son correctas las tres primeras: según p52 interno y privado comunican a las VM entre sí; la diferencia es que sólo el interno incluye al servidor de virtualización; y ninguno de los dos mapea un adaptador físico, por eso el interno no sale solo a la red externa (es la frase del enunciado del parcial real). Es incorrecta la del privado: invierte la definición, porque el privado comunica entre las VM y es justamente al servidor de virtualización al que deja afuera."),
Q(10, "m8-s22", "Switch privado en el TP8",
  "En el TP8, MaquinaVirtual1 y MaquinaVirtual2 se conectan al switch \"Red Privada\", creado con Connection type: Private network. ¿Cuál o cuáles de las siguientes afirmaciones describen correctamente qué pueden hacer esas máquinas virtuales?",
  [("Comunicarse entre sí, pero no con el servidor de virtualización que las ejecuta ni con la red física.", V),
   ("Comunicarse entre sí y con el servidor de virtualización, pero no con la red física de la empresa.", F),
   ("Comunicarse con la red física a través del adaptador que el switch privado mapea en el servidor.", F),
   ("Comunicarse sólo con el servidor de virtualización, porque el switch privado aísla a cada VM de las demás.", F)],
  "Correcta: el switch privado comunica entre las máquinas virtuales pero no a ellas con el servidor de virtualización (p52), y como no mapea un adaptador tampoco llega a la red física. Incorrectas: “entre sí y con el servidor de virtualización” es la definición del switch interno; mapear un adaptador físico es lo que hace el externo; y “sólo con el servidor” invierte el privado: lo que sí permite es la comunicación entre VM."),
Q(11, "m8-sp", "Imagen montada como fuente de la VM (consulta)",
  "Un administrador tiene la imagen ISO de Windows Server 2012 guardada en el mismo disco del servidor Hyper-V y tiene que crear tres máquinas virtuales nuevas. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
  [("Puede usar la imagen montada como fuente de instalación del sistema operativo invitado de cada máquina virtual.", V),
   ("Como la imagen está en el mismo disco que el hipervisor, esa instalación le ahorra el tráfico de red.", V),
   ("Primero tiene que grabar la imagen en un DVD booteable, porque el hipervisor no instala invitados desde una imagen montada.", F),
   ("Tiene que copiar la imagen a un recurso compartido de red, porque el hipervisor sólo lee las imágenes desde una ubicación de red.", F)],
  "Correctas: M1 p28 dice que con la virtualización se puede montar una imagen e instalar desde allí la máquina virtual, y el profesor explicó que la imagen montada es la fuente del hipervisor y que, si está en el mismo disco o lector que el hipervisor, “me ahorro el tráfico de red”. Incorrectas: grabar un DVD es una posibilidad, no un requisito; y el recurso compartido es justo el caso en el que el profesor ubicó la “supuesta desventaja” del tráfico."),
Q(12, "m8-sp", "Imagen montada: desventajas (consulta)",
  "Un alumno sostiene que instalar un servidor desde una imagen montada tiene como desventaja que la imagen la tenga que manejar un hipervisor. ¿Cuál de las siguientes afirmaciones describe correctamente la postura de la cátedra?",
  [("No es una desventaja: la imagen montada sirve para armar un DVD booteable o como fuente de un hipervisor, y la diapositiva no le asigna desventajas.", V),
   ("Es una desventaja, porque el hipervisor agrega una capa de software que hace más lenta la instalación que desde un medio USB.", F),
   ("Es una desventaja sólo en los hipervisores tipo 1, porque al correr sobre el hardware no pueden leer archivos de imagen del disco.", F),
   ("Es una desventaja, porque toda imagen montada se lee desde un recurso compartido de red y siempre genera tráfico durante la instalación de cada VM.", F)],
  "Correcta: el veredicto fue “No, no, no”; el profesor explicó que la imagen montada se usa para armar un DVD booteable o como fuente de un hipervisor, y M1 p28 lista “Desventajas: Ninguna”. Incorrectas: la comparación de velocidad con USB no está en el material (la lentitud es una desventaja del medio óptico); los tipo 1 sí instalan invitados desde imágenes, como Hyper-V en el TP8; y la del recurso compartido es un absoluto: el profesor dijo que con la imagen en el mismo disco se ahorra el tráfico."),
Q(13, "m8-s7", "Emulación",
  "Una empresa necesita ejecutar en sus servidores x86 un software escrito para una arquitectura PowerPC que ya no se fabrica. ¿Qué tipo o tipos de virtualización de plataforma permiten hacerlo?",
  [("Emulación: la VM simula un hardware completo y admite invitados de arquitecturas de CPU distintas a la del anfitrión, como hace PearPC.", V),
   ("Virtualización nativa o completa, porque el invitado corre sin modificar y logra un alto rendimiento sobre cualquier arquitectura de CPU del anfitrión.", F),
   ("Virtualización asistida por hardware, porque Intel VT-x y AMD-V traducen las instrucciones de otras arquitecturas de CPU.", F),
   ("Paravirtualización, porque el invitado modificado usa hypercalls para ejecutarse sobre una CPU de otra arquitectura.", F)],
  "Correcta: la emulación (p22) simula un hardware completo y admite invitados de arquitecturas de CPU completamente diferentes; PearPC es justamente un emulador PowerPC para x86. Incorrectas: la virtualización completa corre sobre el mismo tipo de CPU y su desventaja es que no puede emular otras arquitecturas; la asistida por hardware es un caso especial de la completa, así que hereda esa limitación; y la paravirtualización ofrece una API a un invitado modificado, no cambia de arquitectura."),
Q(14, "m8-s7", "Paravirtualización",
  "¿Cuál o cuáles de las siguientes afirmaciones sobre la paravirtualización son correctas según la cátedra?",
  [("La máquina virtual no necesariamente simula un hardware: ofrece una API especial que sólo puede usar un SO invitado modificado.", V),
   ("Las llamadas que el sistema operativo invitado le hace al hypervisor se denominan hypercalls.", V),
   ("Una de sus ventajas es que no necesita una CPU con soporte para virtualización, como en el caso de Xen en CPU estándar.", V),
   ("Su ventaja es que el SO invitado se ejecuta sin modificar, igual que en la virtualización nativa o completa.", F)],
  "Las tres primeras son textuales de p27: API especial para un SO invitado modificado, las llamadas al hypervisor se llaman hypercalls, y entre sus ventajas está no necesitar una CPU con soporte para virtualización (ejemplo: Xen en CPU estándar). Es incorrecta la última porque invierte la desventaja de la paravirtualización, que es justamente que hay que modificar el SO invitado; el invitado sin modificar es el rasgo de la virtualización completa."),
Q(15, "m8-s7", "Virtualización a nivel de SO",
  "Una empresa quiere correr muchos servicios aislados en un único servidor Linux, con un rendimiento muy cercano al nativo y sin instalar un hipervisor. ¿Cuál o cuáles de las siguientes afirmaciones sobre la opción adecuada son correctas?",
  [("La opción es la virtualización a nivel de SO, como Docker o LXC: se instancia la imagen del SO y los invitados comparten el kernel.", V),
   ("Esa opción no permite virtualizar sistemas operativos diferentes, así que no podría alojar un invitado Windows en ese servidor.", V),
   ("Esa opción garantiza un aislamiento completo entre las instancias, y esa es su principal ventaja frente a la virtualización completa.", F),
   ("Esa opción requiere un hipervisor tipo 1 como Proxmox, que es el componente que comparte el kernel con los invitados.", F)],
  "Correctas: la virtualización a nivel de SO (p28–29) instancia la imagen del SO, el invitado ejecuta el mismo kernel que el anfitrión y no existe un hypervisor; sus ejemplos incluyen Docker y LXC, y una desventaja es que no se pueden virtualizar diferentes SO. Incorrectas: la otra desventaja de la diapositiva es que es muy difícil implementar un aislamiento completo, así que no es su ventaja; y la de Proxmox contradice el caso y la definición, porque este tipo no tiene hipervisor."),
Q(16, "m8-s7", "Virtualización asistida por hardware",
  "Un administrador compra un servidor con procesador Intel que incluye VT-x para instalar Hyper-V, pero el sistema informa que no hay soporte de virtualización. ¿Cuál de las siguientes afirmaciones describe correctamente la causa más probable?",
  [("Aunque el procesador incluya la virtualización asistida por hardware, hay que activarla en el BIOS del servidor.", V),
   ("VT-x sólo sirve para la paravirtualización, así que Hyper-V necesita un procesador AMD con AMD-V para funcionar.", F),
   ("Hyper-V es un hipervisor tipo 2 que no usa extensiones del procesador, así que falta instalar primero un SO anfitrión.", F),
   ("El procesador tiene que soportar la emulación de otras arquitecturas, algo que Intel VT-x no ofrece a los hipervisores.", F)],
  "Correcta: p26 lo dice textual, aunque el procesador incluya la virtualización asistida por hardware hay que activarla en BIOS, y p41 exige un procesador que la soporte. Incorrectas: VT-x (Vanderpool) y AMD-V (Pacifica) son equivalentes y ayudan a la virtualización completa, no a la paravirtualización, que justamente no necesita CPU con soporte; Hyper-V es tipo 1, no tipo 2; y la emulación de otras arquitecturas no es un requisito de Hyper-V ni algo que aporte VT-x."),
Q(17, "m8-s10", "Live Migration (caso)",
  "Hay que actualizar el firmware de un host Hyper-V de un cluster y las máquinas virtuales que corren en él no pueden dejar de atender a los clientes. ¿Qué mecanismo o mecanismos resuelven el caso según la cátedra?",
  [("Live Migration, moviendo las VM en tiempo real a otro servidor físico con el que compartan el almacenamiento (SAN o NAS).", V),
   ("Una snapshot de cada VM, para restaurarla en otro servidor físico mientras se hace el upgrade de firmware del host.", F),
   ("Live Migration, copiando primero el disco de cada VM al almacenamiento local del host de destino antes de moverla.", F),
   ("La acción de Stop “Guardar el estado de la máquina virtual”, que mantiene a las VM atendiendo mientras el host reinicia.", F)],
  "Correcta: Live Migration (p35) mueve una VM en tiempo real a otro servidor físico sin interrumpir el acceso de los clientes, el upgrade de firmware es uno de sus casos de uso y requiere almacenamiento compartido. Incorrectas: la snapshot es una copia en el tiempo en el mismo host, no un traslado sin corte; copiar el disco a almacenamiento local contradice el requisito de SAN o NAS; y guardar el estado deja la VM detenida hasta que el servidor vuelve a arrancar."),
Q(18, "m8-s10", "Casos de uso de Live Migration",
  "Una organización evalúa en qué situaciones le conviene usar Live Migration en su cluster Hyper-V. ¿Cuál o cuáles de las siguientes situaciones son casos de uso que indica la cátedra?",
  [("Una inminente falla en el host, por problemas de ventiladores, almacenamiento o red, o riesgo de incendio o inundación del datacenter.", V),
   ("La optimización de recursos, moviendo VM a otro servidor físico para ahorrar energía o por necesidad de mejor performance de CPU.", V),
   ("Volver una VM al estado que tenía antes de un update fallido, sin interrumpir a los clientes que están conectados a ella.", F),
   ("Migrar una VM entre dos hosts que tienen cada uno su propio almacenamiento local DAS, sin ningún almacenamiento compartido.", F)],
  "Correctas: p35 lista tres casos, mantenimiento de hardware, inminente falla en el host (ventiladores, almacenamiento, red, incendio o inundación) y optimización de recursos (ahorro de energía, mejor performance, almacenamiento más cercano). Incorrectas: volver a un estado anterior es la función de la snapshot (p51), no de Live Migration, que cambia de host sin cambiar el estado; y sin almacenamiento compartido (SAN o NAS) no se cumple el requisito de p35."),
Q(19, "m8-s16", "Servicios de integración",
  "Un administrador instala los Virtual Machine Integration Services en las máquinas virtuales de su servidor Hyper-V. ¿Cuál o cuáles de los siguientes servicios quedan disponibles según la cátedra?",
  [("Heartbeat, que permite al servidor que ejecuta Hyper-V determinar si una máquina virtual no responde.", V),
   ("Intercambio de datos, que permite al servidor que ejecuta Hyper-V escribir en el registry de la máquina virtual.", V),
   ("Backup, que permite al servicio de shadow copies hacer un backup en caliente de las máquinas virtuales.", V),
   ("Sincronización de reloj, que permite al servidor de virtualización usar el procesador de la VM para sincronizarse.", F),
   ("Live Migration, que permite mover la máquina virtual en tiempo real entre servidores sin cortar a los clientes.", F)],
  "Correctas: Heartbeat, intercambio de datos y backup están en p44 con esas funciones (el host vigila a la VM, el host escribe en el registry de la VM, shadow copies hacen backup en caliente). Incorrectas: la sincronización de reloj está invertida, porque es la máquina virtual la que usa el procesador del servidor de virtualización; y Live Migration es un mecanismo de alta disponibilidad del cluster (p35), no un servicio de integración."),
Q(20, "m8-s17", "Acciones de Stop",
  "Un administrador quiere que, cuando el host Hyper-V se detenga, cada máquina virtual haga un apagado ordenado de su sistema operativo. ¿Qué acción o acciones de Stop cumplen el requisito?",
  [("Shutdown el sistema operativo del invitado, siempre que en la VM estén instalados los Virtual Machine Integration Services.", V),
   ("Apagar la máquina virtual, que hace un shutdown correcto del sistema operativo invitado sin necesitar servicios adicionales.", F),
   ("Siempre arrancar esta máquina virtual automáticamente, que apaga la VM en orden y la vuelve a encender junto con el host.", F),
   ("Shutdown el sistema operativo del invitado, que funciona en todos los casos aunque la VM no tenga los servicios de integración.", F)],
  "Correcta: p45 dice que “Shutdown el sistema operativo del invitado” hace un shutdown correcto del SO de la VM y que para eso deben estar instalados los Virtual Machine Integration Services. Incorrectas: “Apagar la máquina virtual” apaga sin guardar nada y puede perder datos; “Siempre arrancar…” es una acción de Start, no de Stop; y la última es la correcta con un absoluto que borra su requisito."),
Q(21, "m8-s17", "Acciones de Start",
  "Un administrador configura qué hace cada máquina virtual cuando arranca el servicio de Hyper-V. ¿Cuál o cuáles de las siguientes son acciones de Start que permite configurar?",
  [("Automáticamente iniciar la VM si estaba ejecutando cuando el servicio fue parado.", V),
   ("Siempre arrancar esta máquina virtual automáticamente al iniciar el servicio.", V),
   ("Guardar el estado de la máquina virtual y restaurarlo cuando arranca el servidor.", F),
   ("Iniciar la VM sólo después de que el Heartbeat confirme que el servidor responde.", F)],
  "Correctas: p45 lista tres acciones de Start, Nada, Automáticamente iniciar si estaba ejecutando cuando el servicio fue parado, y Siempre arrancar esta máquina virtual automáticamente. Incorrectas: “Guardar el estado de la máquina virtual” es una acción de Stop (guarda el estado activo en disco para recuperarla cuando arranque el servidor); y el Heartbeat es un servicio de integración con el que el host detecta si la VM no responde, no una condición de arranque."),
Q(22, "m8-s19", "VHD vs VHDX",
  "Una máquina virtual de base de datos necesita un disco virtual de 10 TB en un servidor Windows Server 2012 con Hyper-V. ¿Cuál de las siguientes afirmaciones describe correctamente el formato a usar?",
  [("VHDX, que soporta hasta 64 TB, tiene menos probabilidades de corromperse y soporta tamaños de bloque más grandes.", V),
   ("VHD, que soporta hasta 64 TB y tiene mejor alineamiento cuando se despliega a lo largo de los sectores del disco.", F),
   ("Cualquiera de los dos, porque VHD y VHDX soportan hasta 64 TB y sólo se diferencian en la resistencia a la corrupción.", F),
   ("VHDX, aunque soporta hasta 2 TB, porque es el único de los dos formatos que admite discos de expansión dinámica.", F)],
  "Correcta: p47, el VHDX soporta 64 TB, tiene menos probabilidades de corromperse, mejor alineamiento y bloques más grandes; con 10 TB es el único que alcanza. Incorrectas: la del VHD le atribuye las ventajas del VHDX, cuando el VHD llega a 2 TB; la de “cualquiera de los dos” iguala los tamaños; y la última invierte el número (2 TB es el VHD) e inventa que la expansión dinámica sea exclusiva del VHDX, cuando el TP8 crea un Disco1.vhd dinámico."),
Q(23, "m8-s19", "Tipos de VHD",
  "Un administrador está por crear el disco de una nueva máquina virtual en Hyper-V. ¿Cuál o cuáles de los siguientes son tipos de VHD que nombra la cátedra?",
  [("Discos virtuales de expansión dinámica.", V),
   ("Discos virtuales de tamaño fijo.", V),
   ("Almacenamiento directamente conectado.", V),
   ("Discos virtuales Mirror con aprovisionamiento Thin.", F),
   ("Volúmenes reflejados sobre discos dinámicos.", F)],
  "Correctas: p48 nombra tres tipos de VHD, discos virtuales de expansión dinámica, de tamaño fijo y almacenamiento directamente conectado (a los que se suma el differencing disk de p50). Incorrectas: el disco virtual Mirror con aprovisionamiento Thin es de los Espacios de Almacenamiento (Storage Pools) del TP5, y los volúmenes reflejados son de los discos dinámicos de Windows vistos en M5; son conceptos reales, pero de otra unidad."),
Q(24, "m8-s20", "Differencing disks",
  "Un laboratorio necesita diez máquinas virtuales con el mismo Windows Server 2012 base y tiene poco espacio en disco. ¿Cuál de las siguientes afirmaciones describe correctamente la solución con differencing disks?",
  [("Se enlazan varios differencing disks a un solo parent disk, que no se puede modificar, y se ahorra espacio a costa de performance.", V),
   ("Se enlaza un differencing disk por parent, porque un parent admite un solo hijo, y se gana performance a costa de espacio.", F),
   ("Se enlazan varios differencing disks a un parent que se puede seguir actualizando para que los cambios lleguen a todas las VM.", F),
   ("Se crea un VHD de tamaño fijo por VM y se usa Inspect Disk para que todos compartan los bloques comunes del SO.", F)],
  "Correcta: p50 dice que el differencing disk reduce el espacio de almacenamiento con la penalidad de un costo en la performance, que se pueden enlazar múltiples differencing disks a un solo parent y que no se puede modificar un parent. Incorrectas: la de un hijo por parent contradice eso e invierte el costo; la del parent actualizable contradice que no se puede modificar; e Inspect Disk sirve para reconectar differencing disks a un parent perdido, no para compartir bloques entre discos fijos."),
Q(25, "m8-s20", "Mantenimiento de discos virtuales",
  "Un administrador revisa qué operaciones de mantenimiento puede hacer sobre los discos de sus máquinas virtuales. ¿Cuál o cuáles de las siguientes operaciones admite Hyper-V según la cátedra?",
  [("Convertir un VHD de tamaño fijo a expansión dinámica y uno de expansión dinámica a tamaño fijo.", V),
   ("Expandir un VHD, tanto si es de expansión dinámica como si es de tamaño fijo.", V),
   ("Reducir un VHD, tanto si es de expansión dinámica como si es de tamaño fijo.", F),
   ("Convertir de VHD a VHDX, pero no de VHDX a VHD, porque el cambio de formato es en un solo sentido.", F)],
  "Correctas: p49 lista convertir de fijo a dinámico y de dinámico a fijo, y expandir un VHD dinámico o fijo. Incorrectas: reducir sólo se puede sobre un VHD dinámico, no sobre uno fijo; y la conversión de formato es en las dos direcciones, de VHD a VHDX y de VHDX a VHD. La asimetría de la diapositiva está en el tamaño (reducir sólo el dinámico), no en los formatos."),
Q(26, "m8-s21", "Snapshots",
  "Antes de aplicar un update riesgoso a una máquina virtual en producción, el administrador toma una snapshot. ¿Cuál de las siguientes afirmaciones describe correctamente lo que ocurre?",
  [("Se crea una copia en un punto del tiempo que no afecta a la VM en ejecución y que guarda sólo los cambios en un archivo .avhd.", V),
   ("Se crea una copia completa de todos los archivos de la VM, por lo que restaurarla no necesita los archivos originales.", F),
   ("Hay que detener la VM antes de tomarla, porque la snapshot congela el estado de la máquina virtual en ejecución.", F),
   ("Se mueve la VM en tiempo real a otro servidor físico para poder volver a la versión anterior si el update falla.", F)],
  "Correcta: p51, la snapshot es una copia en un punto del tiempo, no afecta el estado de la VM en ejecución y el archivo de las diferencias es .avhd. Incorrectas: no es una copia completa, porque restaurar requiere la foto original más la foto de cambios; no hace falta detener la VM, justamente no la afecta; y mover la VM en tiempo real a otro servidor es Live Migration (p35), que no permite volver atrás."),
Q(27, "m8-s14", "Dimensionamiento del servidor Hyper-V",
  "Una empresa va a comprar un servidor para instalar el rol Hyper-V y alojar varias máquinas virtuales. ¿Cuál o cuáles de los siguientes requisitos de dimensionamiento indica la cátedra?",
  [("Un procesador de plataforma x64 que soporte virtualización asistida por hardware y Data Execution Protection.", V),
   ("Para el subsistema de red, generalmente varias placas de red en el servidor de virtualización.", V),
   ("Una única placa de red, porque los switches virtuales reemplazan a las placas físicas del servidor.", F),
   ("Un almacenamiento cuyas I/O por segundo no importan, porque cada VM tiene su propio archivo VHD.", F)],
  "Correctas: p41 pide un procesador x64 con virtualización asistida por hardware y Data Execution Protection, y para el subsistema de red generalmente varias placas de red. Incorrectas: la de una única placa contradice esa línea, y el switch externo justamente se apoya en adaptadores físicos; y la del almacenamiento contradice p41, que dice que a mayor cantidad de VM es necesario mejorar la cantidad de I/O por segundo."),
Q(28, "m8-s5", "Motivos y beneficios de virtualizar",
  "Una empresa evalúa virtualizar su datacenter y pide argumentos al área de infraestructura. ¿Cuál o cuáles de los siguientes son motivos o beneficios de la virtualización que plantea la cátedra?",
  [("Consolidar servidores: menos equipos físicos implican menor inversión y menores gastos de consumo eléctrico y aire acondicionado.", V),
   ("Mejoras operacionales, como las snapshots y la posibilidad de fijar los discos a estados no persistentes.", V),
   ("Seguir ejecutando software heredado de sistemas antiguos, virtualizado sobre sistemas modernos.", V),
   ("Que los invitados usen siempre el mismo SO que el anfitrión, lo que simplifica la administración y las licencias.", F)],
  "Correctas: la consolidación de servidores con menor inversión y gastos (p14), las mejoras operacionales con snapshots y discos en estados no persistentes (p13) y la ejecución de software heredado (p16) están entre los motivos de la cátedra. Incorrecta: p17 dice lo contrario, uno de los beneficios es que las máquinas invitadas pueden usar distintos SO; el “mismo SO que el anfitrión” es una limitación de la virtualización a nivel de SO."),
Q(29, "m8-s12", "VDI vs virtualización de la presentación",
  "Un call center quiere que cada operador tenga su propia máquina virtual con un sistema operativo cliente, ejecutada de forma centralizada en un cluster de servidores. ¿Qué tecnología o tecnologías corresponden al caso?",
  [("VDI, la virtualización de escritorio, donde los usuarios son asignados a sus propias máquinas virtuales con un SO cliente.", V),
   ("La virtualización de la presentación, donde cada operador recibe su propia máquina virtual con un SO cliente dentro del servidor.", F),
   ("App-V, que despliega desde el servidor un escritorio completo con su SO cliente cada vez que el operador lo necesita.", F),
   ("La virtualización a nivel de SO, donde cada operador recibe una instancia del SO cliente con el kernel del anfitrión.", F)],
  "Correcta: VDI (p32 y p38) asigna a los usuarios sus propias máquinas virtuales con un SO cliente, que corren en un cluster de servidores de forma centralizada. Incorrectas: en la virtualización de la presentación los usuarios se logean sobre el servidor en sesiones separadas, sin una VM por usuario; App-V despliega aplicaciones, no escritorios completos; y la virtualización a nivel de SO comparte el kernel del anfitrión y no está entre las formas de virtualizar escritorios de p38."),
Q(30, "m8-s8", "Otros tipos de virtualización",
  "Un administrador clasifica las tecnologías que usa la empresa según los tipos de virtualización de la cátedra. ¿Cuál o cuáles de las siguientes clasificaciones son correctas?",
  [("Wine es virtualización de bibliotecas: un subconjunto de la API Win32 para ejecutar aplicaciones Windows en Linux, FreeBSD o Solaris.", V),
   ("La Java Virtual Machine es un ejemplo de virtualización de aplicaciones, igual que Softricity, Thinstall o Altiris.", V),
   ("Wine es virtualización de aplicaciones, porque arma un pequeño entorno virtual para cada aplicación de Windows.", F),
   ("RAID y LVM son virtualización de plataforma, porque crean una máquina virtual de almacenamiento para el SO invitado.", F)],
  "Correctas: p30 pone a Wine como ejemplo de virtualización de bibliotecas (subconjunto de la API Win32) y p31 pone a la JVM, Softricity, Thinstall y Altiris como ejemplos de virtualización de aplicaciones. Incorrectas: Wine no es de aplicaciones, es la trampa de ubicación más probable de este grupo; y RAID y LVM son virtualización de almacenamiento (p30) y de recursos (p19), no de plataforma, que es la que crea una máquina virtual con un SO invitado."),
]

assert len(NUEVAS) == 30

# ---------------------------------------------------------------------------
# C. Agregados menores
# ---------------------------------------------------------------------------
GLOSARIO_NUEVO = [
    {"termino": "Imagen montada",
     "def": "Archivo de imagen (ISO) usado como medio de instalación; con la virtualización se monta y se instala desde allí la VM. Según la cátedra no tiene desventajas (M1 p28).",
     "seccion": "m8-sp"},
    {"termino": "Switch de enrutamiento",
     "def": "Distractor del Primer Parcial: no es un tipo de switch virtual de Hyper-V. Los tipos son externo, interno y privado (p52).",
     "seccion": "m8-sp"},
]

AUDITORIA_NUEVA = [
    {"tema": "Parcial 1: P4 hipervisor tipo 1 (se ejecuta directamente sobre el hardware)", "seccion": "m8-sp", "estado": "cubierto"},
    {"tema": "Parcial 1: P5 switch virtual que comunica VM y servidor sin red externa (interno)", "seccion": "m8-sp", "estado": "cubierto"},
    {"tema": "Consulta: imagen montada como fuente de instalación de VMs (consulta general #2)", "seccion": "m8-sp", "estado": "cubierto"},
    {"tema": "Consulta: las preguntas son casos concretos, no hipótesis (consulta general #2)", "seccion": "m8-sp", "estado": "cubierto"},
]

existentes = {g["termino"].lower() for g in u["glosario"]}
for g in GLOSARIO_NUEVO:
    assert g["termino"].lower() not in existentes

u["secciones"] = [sp] + u["secciones"]
u["quiz"] = u["quiz"] + NUEVAS
u["glosario"] = u["glosario"] + GLOSARIO_NUEVO
u["auditoria"] = u["auditoria"] + AUDITORIA_NUEVA
u["fidelidad"]["fuentes"] += (" Ampliación para el recuperatorio: consulta de corrección del Primer Parcial (P4 hipervisor tipo 1 y P5 switch virtual,"
                              " con las opciones reales y el porqué del profesor) y consulta general de diciembre de 2026 (#2 imagen montada, M1 p28).")
u["fidelidad"]["agregado"] += (" Recuperatorio: sección m8-sp con citas textuales del profesor; dos cajas de contradicción (el “siempre” de la imagen montada"
                               " frente a WDS/PXE, plantillas y differencing disks del propio material; el “switch de enrutamiento” inexistente en p52);"
                               " 30 preguntas nuevas en formato del parcial (15 con una correcta, 9 con dos y 6 con tres), escritas a partir del material y de las consultas.")
u["intro"] += "<p>Para el recuperatorio, empezá por la sección nueva “Lo que dijo el profe en las consultas”: las dos preguntas reales de este módulo corregidas por el profesor.</p>"

os.makedirs(os.path.dirname(OUT), exist_ok=True)
with open(OUT, "w", encoding="utf-8") as f:
    f.write("ASO.addUnit(" + json.dumps(u, ensure_ascii=False, indent=1) + ");\n")

# ---------------------------------------------------------------------------
# Verificaciones propias
# ---------------------------------------------------------------------------
base = cargar(BASE)
nuevo = cargar(OUT)
for s in base["secciones"]:
    assert s in nuevo["secciones"], s["id"]
for q in base["quiz"]:
    assert q in nuevo["quiz"], q["id"]
for g in base["glosario"]:
    assert g in nuevo["glosario"]
for a in base["auditoria"]:
    assert a in nuevo["auditoria"]
assert nuevo["desarrollo"] == base["desarrollo"]
assert nuevo["conexiones"] == base["conexiones"]
assert nuevo["fidelidad"]["fuentes"].startswith(base["fidelidad"]["fuentes"])
assert nuevo["fidelidad"]["agregado"].startswith(base["fidelidad"]["agregado"])
assert nuevo["intro"].startswith(base["intro"])

from collections import Counter
cnt = Counter(sum(o["v"] for o in q["opciones"]) for q in NUEVAS)
lc = [len(o["t"]) for q in NUEVAS for o in q["opciones"] if o["v"]]
li = [len(o["t"]) for q in NUEVAS for o in q["opciones"] if not o["v"]]
larga = sum(max(q["opciones"], key=lambda o: len(o["t"]))["v"] for q in NUEVAS)
esp = sum(sum(o["v"] for o in q["opciones"]) / len(q["opciones"]) for q in NUEVAS) / len(NUEVAS)
print("reparto de correctas:", dict(sorted(cnt.items())))
print(f"30 nuevas: más larga correcta {100*larga/30:.0f}% (esperado {100*esp:.0f}%), "
      f"ratio largo {sum(lc)/len(lc)/(sum(li)/len(li)):.2f}")
print("escrito", OUT)
