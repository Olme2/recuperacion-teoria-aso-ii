ASO.addUnit({
 "id": 8,
 "titulo": "Virtualización",
 "corto": "Virtualización",
 "fuente": "aaso_mod_8_2026_.pdf (56 diapositivas)",
 "peso": 1,
 "intro": "<p>Un servidor físico por servicio desperdicia hardware, energía y espacio. La virtualización hace que un recurso físico funcione como varios lógicos: la unidad explica cómo (hipervisores tipo 1 y 2, seis tipos de virtualización de plataforma), para qué (aislamiento, consolidación, alta disponibilidad con Live Migration) y cómo se implementa en Microsoft con Hyper-V (discos VHD/VHDX, switches virtuales, servicios de integración). No apareció en ninguno de los 5 exámenes analizados, pero este parcial toma todo: lo más probable son los tipos de hipervisor con sus ejemplos, la tabla de tipos de virtualización con ventajas y desventajas, y Hyper-V (VHD vs VHDX y los tres switches). Es la base teórica del TP8.</p><p>Para el recuperatorio, empezá por la sección nueva “Lo que dijo el profe en las consultas”: las dos preguntas reales de este módulo corregidas por el profesor.</p>",
 "secciones": [
  {
   "id": "m8-sp",
   "titulo": "Lo que dijo el profe en las consultas",
   "estrellas": 3,
   "pags": "consultas dic. 2026",
   "html": "<p>El recuperatorio va a ser “muy, muy parecido a lo que fue el primer parcial, corto, medianamente rápido” y “casi con seguridad” multiple choice. De este módulo el profesor corrigió en la consulta dos preguntas reales del Primer Parcial (hipervisor tipo 1 y switch virtual) y, en la consulta general, explicó el uso de la imagen montada como fuente de instalación de máquinas virtuales. Esta sección junta todo eso, con sus palabras.</p>\n<h4>Cómo arma las preguntas (vale para todo el módulo)</h4>\n<ul>\n<li>No avisa cuántas opciones son correctas: copia el formato de los exámenes de Microsoft y Cisco, que “no te dice cuántos, porque se supone que ahí es donde vos aplicás, digamos, el máximo de lo que sabés sobre ese punto”. En las dos preguntas de virtualización del parcial había <b>una sola</b> correcta.</li>\n<li>Son casos concretos, no hipótesis: “la idea en este tipo de evaluaciones es no entrar a divagar, es presentar casos concretos donde uno, bueno, en base a lo que sabe y un poquito más de sentido común decir bueno, va por aquí o va para allá”.</li>\n<li>“Todo lo que está preguntado acá, salvo excepciones que les pedí que estudien un poquito, es lo que yo me he cansado de decir en las clases”. Y sobre los cuatro temas del parcial: “los cuatro temas dan vuelta a lo mismo”.</li>\n</ul>\n\n<h4>Primer Parcial, pregunta 4: hipervisor tipo 1</h4>\n<p>Enunciado: <i>“¿Cuál de las siguientes afirmaciones describe correctamente a un hipervisor Tipo 1?”</i> (enunciado en singular: una sola correcta).</p>\n<div class=\"tbl\"><table><thead><tr><th>Opción del parcial</th><th>¿Correcta?</th><th>Por qué (profesor / material)</th></tr></thead><tbody>\n<tr><td>“Se ejecuta directamente sobre el hardware y gestiona los sistemas operativos”</td><td><b>Sí</b> (la única)</td><td>Es la definición de p10: “el hypervisor se ejecuta directamente sobre el hardware y gestiona los SO invitados”. El profesor: “Casualmente” es esa; “Así que era la C”.</td></tr>\n<tr><td>“No permite el aislamiento entre máquinas virtuales”</td><td>No</td><td>“Eso no va.” Contradice p9: los hipervisores garantizan un nivel de aislamiento entre los invitados.</td></tr>\n<tr><td>“Se ejecuta como una aplicación de un sistema operativo…”</td><td>No</td><td>“No va.” Es la descripción del <b>tipo 2</b> (p10: se ejecuta en el entorno convencional de un SO, como capa de software sobre el SO anfitrión). Atributo de otro concepto parecido.</td></tr>\n<tr><td>“Solo permite ejecutar máquinas virtuales que utilicen el mismo sistema operativo”</td><td>No</td><td>“Nada que ver.” Lo de “el mismo SO / mismo kernel” es de la <b>virtualización a nivel de sistema operativo</b> (p28–29), que ni siquiera tiene hipervisor. Además “solo” es un absoluto.</td></tr>\n</tbody></table></div>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>Parcial 1, P4. El profesor leyó todas las opciones: “Casualmente, ‘se ejecuta directamente sobre el hardware y gestiona los sistemas operativos’.” Sobre las otras: “‘No permite el aislamiento entre máquinas virtuales’, eso no va. ‘Se ejecuta como una aplicación de un sistema operativo…’, no va. ‘Solo permite ejecutar máquinas virtuales que utilicen el mismo sistema operativo’, nada que ver.” Las tres incorrectas siguen los mecanismos de siempre: contradecir la definición (aislamiento), pegar la descripción del tipo 2 y pegar un atributo de la virtualización a nivel de SO con un “solo”.</p></div>\n\n<h4>Primer Parcial, pregunta 5: switch virtual interno</h4>\n<p>Enunciado: <i>“¿Qué tipo de switch virtual permite la comunicación entre las máquinas virtuales y el servidor de virtualización, pero no establece por sí mismo una conexión a red externa?”</i> El profesor la definió como “una pregunta medianamente simple” que “contestaron casi todos bien”.</p>\n<div class=\"tbl\"><table><thead><tr><th>Opción del parcial</th><th>¿Correcta?</th><th>Por qué (profesor / material)</th></tr></thead><tbody>\n<tr><td>“Switch interno”</td><td><b>Sí</b> (la única)</td><td>“El único que va ahí es el switch interno”, el que permite comunicar “las máquinas virtuales con el host”. p52: comunica las VM entre sí y también las VM con el servidor de virtualización.</td></tr>\n<tr><td>“Switch externo”</td><td>No</td><td>“No porque [es una red] externa.” p52: mapea una red con un adaptador de red o un equipo de adaptadores, es decir, conecta con la red física; el enunciado pide justo lo contrario.</td></tr>\n<tr><td>“Switch privado”</td><td>No</td><td>“Tampoco, porque no comunica con el host que está virtualizando.” p52: comunica entre las VM, pero no a ellas con el servidor de virtualización.</td></tr>\n<tr><td>“Switch de enrutamiento”</td><td>No</td><td>“Menos, […] porque ese es un switch que te comunica con redes externas.” No es ninguno de los tipos de p52 (ver la caja de abajo).</td></tr>\n</tbody></table></div>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>Parcial 1, P5. “‘Switch externo’, no porque [¿red?] externa. ‘Switch privado’ tampoco, porque no comunica con el host que está virtualizando. ‘Switch de enrutamiento’ menos, […] porque ese es un switch que te comunica con redes externas. El único que va ahí es el ‘switch interno’, que es el que permite comunicar […] las máquinas virtuales con el host.” La regla para no fallar: <b>interno y privado se diferencian sólo en si el host participa</b>; el externo es el único que sale a la red física.</p></div>\n\n<h4>Consulta general: la imagen montada como fuente de instalación de las VM</h4>\n<p>Un alumno preguntó si, en la comparación de medios de instalación de M1 (diapositiva 28: medio óptico, medio USB, imagen montada y recurso compartido de red), podía considerarse una desventaja de la imagen montada que la tenga que manejar un hipervisor. La diapositiva dice:</p>\n<div class=\"def\"><b>Imagen Montada</b><p>Ventaja: Con la Virtualización se puede montar una imagen e instalar desde allí la máquina virtual. Desventajas: Ninguna.</p><span class=\"src\">M1 p28</span></div>\n<p>Respuesta del profesor, sin perder ningún dato:</p>\n<ul>\n<li>Veredicto: <b>“No, no, no.”</b> Que la maneje un hipervisor no es una desventaja.</li>\n<li>De una imagen montada “podés armarte un DVD booteable o la podés usar a esa imagen montada como fuente de un hipervisor”.</li>\n<li>“Un hipervisor siempre va a necesitar, para que vos le instalés un sistema operativo invitado, siempre va a necesitar una imagen montada. Digamos que instalar una máquina virtual implica instalarla desde una imagen montada. Los hipervisores en este caso se basan de esa imagen; es una instalación medianamente bastante sencilla.”</li>\n<li>Ventaja que agregó (“es digamos un poco lógico”): si la imagen está montada en el <b>mismo disco</b> que el hipervisor o en el <b>mismo lector de DVD</b> del hipervisor, “yo me ahorro el tráfico de red”.</li>\n<li>Desventaja “entre comillas”: si la imagen estuviera en un <b>sitio de red compartido</b> y hay varias instalaciones de máquinas virtuales en distintas máquinas, “el tráfico de red puede colapsar; esa sería una supuesta desventaja”.</li>\n<li>Y aclaró que eso no se toma: “Suponete que yo te diga qué desventaja tiene y vos pongas ‘ninguna’. Bueno, es lo que he sacado de ahí […] y yo te venga y te diga ‘no, pero imaginate el caso de que…’ […] No, no es esa la idea en los exámenes.”</li>\n</ul>\n<div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Si aparece “qué desventaja tiene la imagen montada”, la respuesta es la de la diapositiva: <b>ninguna</b>. Si aparece un caso de instalación de VM, la imagen montada es la fuente normal de instalación del invitado, y tenerla en el mismo disco o lector que el hipervisor evita tráfico de red.</p></div>\n\n<h4>Contradicciones y matices (no se evalúan en el quiz)</h4>\n<div class=\"agregado\"><b>Agregado: “un hipervisor siempre necesita una imagen montada”</b><p>Para el examen: lo que dijo el profesor. La imagen montada es la fuente con la que se instala el SO invitado de una VM, y su necesidad no es una desventaja.</p><p>Técnicamente: el “siempre” es demasiado fuerte. El propio material muestra otras formas de poblar una VM: Windows Deployment Services instala “desde una archivo de imagen .wim o desde archivos VHD” con clientes que “bootean desde la placa de Red (PXE)” (M1 p29), las plantillas de máquinas virtuales (M8 p17), los differencing disks enlazados a un parent con el SO ya instalado (M8 p50) y el TP8, que monta el DVD en la VM. Por eso este punto no se pregunta en el quiz con un “siempre”.</p></div>\n<div class=\"agregado\"><b>Agregado: el “switch de enrutamiento”</b><p>Para el examen: es incorrecta, y el profesor la descartó diciendo que “ese es un switch que te comunica con redes externas”.</p><p>Técnicamente: Hyper-V no tiene un tipo de switch virtual “de enrutamiento”. La diapositiva p52 dice que “hay 3 tipos de switch virtual” (externo, interno y privado) y lista además los VLAN IDs, que tampoco son un tipo. Lo que comunica con la red externa es el switch <b>externo</b>. La opción está mal por las dos razones; lo que no conviene es aprender que existe un “switch de enrutamiento”.</p></div>\n<p>Ninguna de las contradicciones generales detectadas en las consultas (RID Master, RAID 0, PTR, políticas de cuenta por OU, Catálogo Global “uno por bosque”, replicación “por árbol”) toca temas de este módulo.</p>"
  },
  {
   "id": "m8-s1",
   "titulo": "Definición de virtualización",
   "estrellas": 1,
   "pags": "p3",
   "html": "\n<p>Un servidor físico dedicado a un solo servicio desperdicia la mayor parte de su CPU, memoria y disco. La virtualización resuelve eso: hace que <b>un</b> recurso físico se comporte como <b>varios</b> recursos lógicos independientes.</p>\n<div class=\"def\"><b>Virtualización</b><p>Combinación de hardware y software que permite a un recurso físico funcionar como múltiples recursos lógicos. Podemos definirla también como “la abstracción o la multiplexación de un recurso físico”.</p><span class=\"src\">M8 p3</span></div>\n<h4>La idea común a todas las tecnologías</h4>\n<ul>\n<li>Todas tienen como factor común <b>ocultar detalles técnicos a través de la encapsulación</b>.</li>\n<li>La virtualización <b>crea una interfaz externa que esconde una implementación subyacente</b>: el software de arriba ve “una máquina” (o un disco, o una red) y no sabe cómo está implementada abajo.</li>\n</ul>\n<p>Las dos palabras clave de la segunda definición: <b>abstracción</b> (el invitado ve una interfaz, no el hardware real) y <b>multiplexación</b> (un mismo recurso físico se reparte entre varios consumidores).</p>\n<div class=\"ej\"><b>Ejemplo</b><p>En el TP8 una sola máquina con el rol Hyper-V ejecuta <i>MaquinaVirtual1</i> y <i>MaquinaVirtual2</i>: un único procesador, una única memoria y un único disco físico funcionan como dos equipos lógicos, cada uno con su disco (<code>Disco1.vhd</code>, <code>Disco2.vhdx</code>) y su memoria (1024 MB).</p></div>\n"
  },
  {
   "id": "m8-s2",
   "titulo": "Evolución histórica",
   "estrellas": 1,
   "pags": "p4–6",
   "html": "\n<p>Sirve para entender por qué la virtualización “desapareció” en los ’80 y volvió con fuerza: es una respuesta a cuánto cuesta el hardware y cuánto se lo aprovecha.</p>\n<h4>Décadas (p4)</h4>\n<ul>\n<li><b>Años ’60</b>: se acuña el término (también conocido como <b>“pseudo máquina”</b>). Durante los ’60 y ’70 fue una idea muy popular.</li>\n<li><b>Años ’70</b>: IBM desarrolla sistemas con soporte de virtualización: <b>IBM System/360</b>, <b>IBM VM/370</b>. Un componente llamado <b>Virtual Machine Monitor (VMM)</b> ejecutaba varias instancias de SO sobre el hardware real.</li>\n<li><b>Años ’80</b>: no pareció tan buena idea: hardware barato, PCs, sistemas operativos multiusuario.</li>\n<li><b>Fines de los ’90</b>: la idea vuelve a cobrar sentido.</li>\n</ul>\n<h4>Hitos (p5–6)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Año</th><th>Hito</th></tr></thead><tbody>\n<tr><td>1998</td><td>Se funda VMware.</td></tr>\n<tr><td>1999</td><td>VMware lanza su primer producto, VMware Workstation.</td></tr>\n<tr><td>2003</td><td>Primera versión de Xen.</td></tr>\n<tr><td>2005</td><td>Intel introduce VT-x (<b>Vanderpool</b>) en x86.</td></tr>\n<tr><td>2006</td><td>AMD introduce AMD-V (<b>Pacifica</b>).</td></tr>\n<tr><td>2007</td><td>KVM se integra en el kernel oficial de Linux 2.6.20. VirtualBox Open Source Edition (OSE) se libera como software libre.</td></tr>\n<tr><td>2008</td><td>Red Hat compra Qumranet (la empresa detrás de KVM). Sun Microsystems compra Innotek (la de VirtualBox). VMware convierte ESXi en freeware. Microsoft lanza la versión final de Hyper-V.</td></tr>\n<tr><td>2010</td><td>VirtualBox pasa a llamarse Oracle VM VirtualBox.</td></tr>\n<tr><td>2011</td><td>Partes de Xen entran al kernel de Linux 2.6.37; integración completa en la versión 3.0.</td></tr>\n<tr><td>2013</td><td>Se libera el código de Docker.</td></tr>\n</tbody></table></div>\n<p>Para no mezclar: <b>Vanderpool = Intel VT-x (2005)</b>; <b>Pacifica = AMD-V (2006)</b>. Las mismas dos tecnologías reaparecen en la virtualización asistida por hardware (s7).</p>\n"
  },
  {
   "id": "m8-s3",
   "titulo": "Conceptos básicos: anfitrión, invitado, hipervisor y VM",
   "estrellas": 1,
   "pags": "p7–9",
   "html": "\n<p>Para hablar de virtualización hace falta nombrar las piezas: quién controla el hardware real, quién corre “adentro” y qué software los separa.</p>\n<div class=\"def\"><b>Anfitrión (host)</b><p>Es el Sistema Operativo que ejecuta el software de virtualización. El SO anfitrión controla el hardware real.</p><span class=\"src\">M8 p7</span></div>\n<div class=\"def\"><b>Invitado o huésped (guest)</b><p>Es el SO virtualizado. Puede haber varios SO invitados en un mismo anfitrión.</p><span class=\"src\">M8 p7</span></div>\n<div class=\"def\"><b>Hipervisor / Virtual Machine Manager (VMM)</b><p>Al software de virtualización se le denomina: Hipervisor o Virtual Machine Manager (VMM). El Hipervisor se ejecuta como parte del sistema operativo anfitrión o es el anfitrión.</p><span class=\"src\">M8 p7</span></div>\n<div class=\"def\"><b>Máquina Virtual (VM)</b><p>A una instancia del hardware virtualizado se la conoce como Máquina Virtual o VM. Los SO invitados corren dentro de una VM.</p><span class=\"src\">M8 p8</span></div>\n<p>Regla de convivencia (p7): <b>los invitados no deben interferir ni entre ellos ni con el anfitrión</b>.</p>\n<p>Ojo con la sigla: en p4 VMM es <i>Virtual Machine <b>Monitor</b></i> (el componente de IBM) y en p7 es <i>Virtual Machine <b>Manager</b></i>. Las dos formas están en el material.</p>\n<h4>Figura de p8 (transcripción)</h4>\n<p>Arriba, seis servidores virtuales rotulados <i>Aplicaciones</i>, <i>File</i>, <i>Oracle</i>, <i>Unix</i>, <i>E-Mail</i> y <i>Web</i>, cada uno con sus propios íconos de CPU, memoria, NIC y disco. Debajo, una capa en forma de embudo rotulada <b>Hypervisor</b>, y en la base <b>un único servidor físico</b> con su <i>CPU</i>, <i>Memory</i>, <i>NIC</i> y <i>Disk</i>. Muestra la multiplexación: el hipervisor reparte un solo hardware entre seis máquinas lógicas.</p>\n<h4>Qué hacen los hipervisores (p9)</h4>\n<ul>\n<li>Permiten que diferentes SO, tareas y configuraciones de software <b>coexistan en una misma máquina física</b>.</li>\n<li><b>Abstraen los recursos físicos</b> de la máquina anfitriona para las distintas VM.</li>\n<li>Garantizan un <b>nivel de aislamiento</b> entre los invitados.</li>\n<li>Proporcionan una <b>interfaz única para el hardware</b>.</li>\n</ul>\n"
  },
  {
   "id": "m8-s4",
   "titulo": "Tipos de hipervisor: tipo 1 y tipo 2",
   "estrellas": 2,
   "pags": "p10–11",
   "html": "\n<p>No todos los hipervisores están en el mismo lugar: algunos son la primera capa sobre el hardware y otros son un programa más del SO. Eso cambia quién controla el hardware y cuántas capas hay entre la VM y el metal.</p>\n<div class=\"def\"><b>Tipo 1 (“nativo” o “bare-metal”)</b><p>El hypervisor se ejecuta directamente sobre el hardware y gestiona los SO invitados. Al SO se le llama Dominio de Control y se ejecuta sobre el hypervisor. Los invitados son Dominios Lógicos. Ejemplos: Xen, Citrix XenServer, KVM, VMware ESX/ESXi, Microsoft Hyper-V, Proxmox.</p><span class=\"src\">M8 p10</span></div>\n<div class=\"def\"><b>Tipo 2 (“hosted”)</b><p>El hypervisor se ejecuta en el entorno convencional de un SO. El hipervisor representa una capa software que se ejecuta sobre el SO anfitrión. Ejemplos: VMware Workstation, VMware Server, VirtualBox, QEMU, Microsoft Virtual PC.</p><span class=\"src\">M8 p10</span></div>\n<h4>Diagrama de p11 (transcripción)</h4>\n<ul>\n<li><b>Hipervisor Tipo 1</b>, de abajo hacia arriba: <i>Hardware real</i> → <i>Hipervisor</i> → varias VM, cada una con <i>Hardware</i> → <i>Sistema operativo</i> → <i>Aplicaciones</i>.</li>\n<li><b>Hipervisor Tipo 2</b>, de abajo hacia arriba: <i>Hardware real</i> → <i>Sistema Operativo (anfitrión)</i> → <i>Software de virtualización</i> → varias VM, cada una con <i>Hardware virtual</i> → <i>Sistema operativo (huésped)</i> → <i>Aplicaciones</i>.</li>\n</ul>\n<p>La diferencia se ve en una capa: en el tipo 2 hay un <b>SO anfitrión entre el hardware real y el software de virtualización</b>; en el tipo 1, no.</p>\n<div class=\"tbl\"><table><thead><tr><th></th><th>Tipo 1 (nativo / bare-metal)</th><th>Tipo 2 (hosted)</th></tr></thead><tbody>\n<tr><td>Dónde corre</td><td>Directamente sobre el hardware</td><td>En el entorno convencional de un SO, como capa de software sobre el SO anfitrión</td></tr>\n<tr><td>Capas (p11)</td><td>Hardware real → Hipervisor → VMs</td><td>Hardware real → SO anfitrión → Software de virtualización → VMs</td></tr>\n<tr><td>Nombre del SO de gestión</td><td>Dominio de Control (corre sobre el hypervisor)</td><td>SO anfitrión (debajo del hipervisor)</td></tr>\n<tr><td>Nombre de los invitados</td><td>Dominios Lógicos</td><td>SO huésped</td></tr>\n<tr><td>Ejemplos de la cátedra</td><td>Xen, Citrix XenServer, KVM, VMware ESX/ESXi, Microsoft Hyper-V, Proxmox</td><td>VMware Workstation, VMware Server, VirtualBox, QEMU, Microsoft Virtual PC</td></tr>\n</tbody></table></div>\n<div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>M8 nunca apareció en los 5 exámenes analizados; esto es lo que más se presta a un “encierre las verdaderas”. Las trampas probables: <b>Hyper-V es tipo 1</b> aunque se agregue como un rol de Windows Server (p40: “tiene una capa Hypervisor, que tiene acceso directo al hardware”); <b>Microsoft Virtual PC es tipo 2</b> (mismo fabricante, otro tipo); <b>VMware Workstation y VMware Server son tipo 2</b>, pero <b>VMware ESX/ESXi es tipo 1</b>; invertir “Dominio de Control” y “Dominios Lógicos”.</p></div>\n<div class=\"agregado\"><b>Agregado</b><p>Por qué Hyper-V es tipo 1 si se instala “sobre” Windows: al agregar el rol, el hipervisor pasa a ejecutarse directamente sobre el hardware y el Windows que ya estaba queda corriendo encima, como el SO de gestión (lo que la diapositiva llama Dominio de Control). Por eso el TP8 pide reiniciar el servidor al instalar el rol. Además: la clasificación de KVM como tipo 1 es la de la cátedra; parte de la bibliografía lo discute porque se integra al kernel de Linux. Para el examen, usá la clasificación de la diapositiva.</p></div>\n<div class=\"ej\"><b>Ejemplo</b><p>TP1: VirtualBox sobre tu Windows/Linux de escritorio es <b>tipo 2</b> (el SO de tu PC es el anfitrión). TP8: el rol Hyper-V en Windows Server 2012 es <b>tipo 1</b>.</p></div>\n"
  },
  {
   "id": "m8-s5",
   "titulo": "¿Por qué virtualizar? Motivos y beneficios",
   "estrellas": 1,
   "pags": "p12–17",
   "html": "\n<p>Justifica la inversión: qué problemas operativos y de costos resuelve virtualizar un datacenter.</p>\n<h4>Motivos (p12–16)</h4>\n<ol>\n<li><b>Aislamiento</b>: aísla aplicaciones/servicios y usuarios sobre la misma máquina para que no interfieran entre sí. Es fácil conseguir la meta de “un servicio, una máquina”. Un entorno virtualizado es un espacio ideal para probar SO y/o aplicaciones.</li>\n<li><b>Mejoras operacionales</b>: otras formas de gestionar la infraestructura, que reducen el tiempo de aprovisionamiento, configuración, monitorización y administración. <b>Snapshots</b>: reflejan el estado del sistema y una VM puede cambiar entre estados restaurándolas en cuestión de segundos. Posibilidad de fijar los discos a <b>estados no persistentes</b>: al reiniciar, el disco vuelve al estado original. Velocidad de despliegue de servidores muy alta.</li>\n<li><b>Consolidación de los servidores y optimización de la infraestructura</b>: se aprovecha más el hardware existente; varios servidores/servicios en una misma máquina (email, DNS, web, BD, etc.); fácil cumplir “un servicio, una máquina”; menos servidores implican menor inversión y menores gastos (instalaciones, consumo eléctrico, aire acondicionado, etc.).</li>\n<li><b>Alta disponibilidad</b>: recuperación rápida ante caídas, copias de seguridad de sistemas completos, <b>migración de entornos virtuales entre máquinas físicas sin interrupción del servicio</b>; facilidad en el balanceo de carga y en la actualización de hardware.</li>\n<li><b>Mejoras en la gestión y seguridad de entornos de escritorio</b>: despliegue, gestión y monitorización de escritorios locales o remotos, bajo cualquier SO.</li>\n<li><b>Ejecución de software heredado</b>: seguir ejecutando software de sistemas antiguos, virtualizado en sistemas modernos.</li>\n<li><b>Evaluación y prueba de SO y aplicaciones</b>.</li>\n<li><b>Green Computing</b>: favorecer el menor consumo de energía y la menor generación de calor en los datacenters.</li>\n</ol>\n<p>Nota de conteo: la cátedra numera del 1 al 7 pero <b>repite el 4</b> (Alta Disponibilidad en p15 y Gestión de escritorio en p16), así que la lista tiene 8 ítems. Si te piden “al menos N motivos”, nombrá los ocho.</p>\n<h4>Beneficios (p17)</h4>\n<ul>\n<li>Es <b>transparente</b> a los usuarios.</li>\n<li>Las máquinas invitadas pueden usar <b>distintos SO</b>.</li>\n<li>Se usa en forma <b>más eficiente el hardware</b>.</li>\n<li>Se pueden <b>aislar</b> servicios y aplicaciones.</li>\n<li><b>Consolida</b> las cargas de trabajo.</li>\n<li><b>Facilita el despliegue de servidores</b>: plantillas de máquinas virtuales; portal de máquinas virtuales de autoservicio.</li>\n</ul>\n<p>El motivo 4 (migrar entre máquinas físicas sin interrumpir el servicio) es exactamente lo que implementa <b>Live Migration</b> (s10); el motivo 2 (snapshots) se ve en s21.</p>\n"
  },
  {
   "id": "m8-s6",
   "titulo": "Virtualización de plataforma vs virtualización de recursos",
   "estrellas": 1,
   "pags": "p18–19",
   "html": "\n<p>“Virtualizar” no siempre es crear una máquina entera: a veces se virtualiza un solo recurso (un disco, una red). La cátedra separa los dos grandes grupos.</p>\n<div class=\"def\"><b>1. Virtualización de plataforma</b><p>Consiste en la creación de una máquina virtual utilizando una combinación de hardware y software. Se lleva a cabo a través de un software de virtualización. Dicho software actúa de host o anfitrión y simula un determinado entorno computacional (máquina virtual). En esta máquina virtual se instala un software guest o invitado, normalmente un sistema operativo completo. Instalado de la misma manera que si lo estuviera en una máquina real. La simulación debe ser lo suficientemente robusta como para soportar todas las interfaces externas del software invitado, incluidos, en algunos casos, drivers de hardware.</p><span class=\"src\">M8 p18</span></div>\n<div class=\"def\"><b>2. Virtualización de recursos</b><p>Es la que involucra la simulación de recursos, como volúmenes de almacenamiento, espacios de nombres y recursos de red.</p><span class=\"src\">M8 p19</span></div>\n<div class=\"tbl\"><table><thead><tr><th></th><th>De plataforma</th><th>De recursos</th></tr></thead><tbody>\n<tr><td>Qué se simula</td><td>Una máquina completa (entorno computacional)</td><td>Un recurso: volúmenes de almacenamiento, espacios de nombres, recursos de red</td></tr>\n<tr><td>Qué se instala adentro</td><td>Un invitado, normalmente un SO completo, como en una máquina real</td><td>Nada: el recurso se usa directamente</td></tr>\n<tr><td>Ejemplos de la cátedra</td><td>Los 6 tipos de s7–s8 (emulación, completa, asistida por HW, paravirtualización, nivel SO, otros)</td><td>Discos RAID y gestores de volúmenes (Linux LVM); SAN; VPN; sistemas multiprocesador y multinúcleo; clusters, grid computing, cloud computing</td></tr>\n</tbody></table></div>\n<p>Conexión con otras unidades: RAID y SAN (M5) y VPN (M7) son, según esta diapositiva, <b>virtualización de recursos</b>.</p>\n"
  },
  {
   "id": "m8-s7",
   "titulo": "Tipos de virtualización de plataforma (1 a 5)",
   "estrellas": 2,
   "pags": "p20–29",
   "html": "\n<p>Hay distintas formas de engañar a un SO invitado para que crea que tiene una máquina propia. Cada una paga un precio distinto: rendimiento, necesidad de modificar el invitado, de tener soporte en la CPU o de compartir kernel.</p>\n<h4>Los 6 tipos (p20)</h4>\n<ol><li>Emulación o simulación.</li><li>Virtualización nativa o completa.</li><li>Virtualización asistida por hardware.</li><li>Paravirtualización.</li><li>Virtualización a nivel de sistema operativo.</li><li>Otros tipos (s8).</li></ol>\n<h4>Gráfico de p21 (transcripción)</h4>\n<ul>\n<li><b>Emulación</b>: <i>Hardware</i> → <i>Hardware VM A</i> y <i>Hardware VM B</i> (cada VM tiene su hardware simulado) → <i>Guest OS</i> → <i>Apps</i>.</li>\n<li><b>Virtualización total</b>: <i>Hardware</i> → <i>Hypervisor (VMM)</i> → varios <i>Guest OS</i> con sus <i>Apps</i>, más un bloque <i>Mgmt</i> (gestión).</li>\n<li><b>Paravirtualización</b>: <i>Hardware</i> → <i>Hypervisor (VMM)</i> → varios <i>Modified Guest OS</i> con sus <i>Apps</i>, más <i>Mgmt</i>.</li>\n<li><b>Virtualización Sistema Operativo</b>: <i>Hardware</i> → un único <i>Operating System</i> → varios <i>Private server</i>. <b>No hay hipervisor.</b></li>\n</ul>\n\n<h4>1. Emulación (p22)</h4>\n<div class=\"def\"><b>Emulación</b><p>La máquina virtual simula un hardware completo. La VM admite SO invitados para arquitecturas de CPU completamente diferentes a la CPU del SO anfitrión. Un emulador permite ejecutar programas en una plataforma diferente para la que fueron escritos.</p><span class=\"src\">M8 p22</span></div>\n<ul><li><b>Ejemplos</b>: Bochs, PearPC (emulador PowerPC para x86), QEMU sin aceleración, MAME (emulador de hardware de máquinas recreativas).</li>\n<li><b>Ventajas</b>: simular hardware que no está físicamente disponible.</li>\n<li><b>Desventajas</b>: bajo rendimiento, alto coste de computación.</li></ul>\n\n<h4>2. Virtualización nativa o completa (p23–24)</h4>\n<div class=\"def\"><b>Virtualización nativa o completa</b><p>La máquina virtual simula un hardware suficiente para poder permitir a un sistema operativo invitado sin modificar, correr de forma aislada sobre el mismo tipo de CPU que la máquina anfitriona. En virtualización nativa, tanto el sistema anfitrión como el sistema operativo invitado se ejecutan sobre la misma CPU. Se consigue un alto rendimiento, ya que no es necesario emular todo el entorno.</p><span class=\"src\">M8 p23</span></div>\n<ul><li>Se pueden utilizar <b>hipervisores tipo 1 y tipo 2</b>.</li>\n<li><b>Ejemplos</b>: Parallels Workstation, Parallels Desktop for Mac, VirtualBox, Microsoft Hyper-V, VMware Workstation, VMware Server (formerly GSX Server), KVM+QEMU, Parallels Desktop, QEMU, Microsoft Virtual PC, Microsoft Virtual Server, Win4Lin Pro, Xen + Intel VT-x.</li>\n<li><b>Ventajas</b>: flexibilidad y un alto rendimiento.</li>\n<li><b>Desventajas</b>: no se pueden emular otras arquitecturas.</li></ul>\n\n<h4>3. Virtualización asistida por hardware (p25–26)</h4>\n<div class=\"def\"><b>Virtualización asistida por hardware</b><p>Es un caso especial de la virtualización completa en la que se cuenta con ayuda del procesador. Intel con su tecnología VT-x y AMD con AMD-V proporcionan ayuda por hardware al software de virtualización.</p><span class=\"src\">M8 p25</span></div>\n<ul><li>Incluidas en 2005 (Intel) y 2006 (AMD). Intel Virtualization Technology (<b>Intel VT-x</b>), codename <b>Vanderpool</b>. AMD Virtualization (<b>AMD-V</b>), codename <b>Pacifica</b>.</li>\n<li>Permiten a los hipervisores un <b>rendimiento mayor en modo virtualización completa</b>; así la virtualización completa es mucho más fácil de implementar y ofrece mayor rendimiento.</li>\n<li><b>Aunque el procesador la incluya, hay que activarla en BIOS.</b></li>\n<li>A estas extensiones x86 también se las llama, de forma neutral respecto del fabricante, <b>HVM (Hardware Virtual Machine)</b>.</li></ul>\n<p>La cátedra no le pone un renglón de “Ventajas/Desventajas” a este tipo. Lo que dice la diapositiva hace de ventaja (mayor rendimiento, completa más fácil de implementar) y de requisito (procesador con VT-x/AMD-V, activado en BIOS). Hyper-V lo exige: ver dimensionamiento (s14).</p>\n\n<h4>4. Paravirtualización (p27)</h4>\n<div class=\"def\"><b>Paravirtualización</b><p>La máquina virtual no necesariamente simula un hardware, sino que ofrece un API especial que solo puede utilizarse en un sistema operativo invitado modificado. Las llamadas del sistema operativo invitado al hypervisor se denominan hypercalls.</p><span class=\"src\">M8 p27</span></div>\n<ul><li><b>Ejemplos</b>: Xen en CPU estándar.</li>\n<li><b>Ventajas</b>: mayor rendimiento que la virtualización nativa; no se necesita una CPU con soporte para virtualización.</li>\n<li><b>Desventajas</b>: hay que modificar el SO invitado.</li></ul>\n\n<h4>5. Virtualización a nivel sistema operativo (p28–29)</h4>\n<div class=\"def\"><b>Virtualización a nivel de SO</b><p>El SO anfitrión virtualiza el hardware a nivel de SO. Esto permite que varios SO virtuales se ejecuten de forma aislada en un mismo servidor físico. El SO invitado ejecuta el mismo kernel que el anfitrión, de hecho son el mismo SO. Básicamente se consigue la virtualización instanciando la imagen del SO (tal como lo ven las aplicaciones), no existe un hypervisor.</p><span class=\"src\">M8 p28</span></div>\n<ul><li>También se la conoce como <b>virtualización ligera</b> o <b>virtual hosts</b>.</li>\n<li><b>Ejemplos</b>: Docker, FreeBSD jails, Solaris Containers, OpenVZ, Linux-VServer, LXC (Linux Containers), AIX Workload Partitions, Parallels Virtuozzo Containers, iCore Virtual Accounts.</li>\n<li><b>Ventajas</b>: muy rápida, capa de virtualización muy ligera, rendimiento muy cercano al nativo.</li>\n<li><b>Desventajas</b>: muy difícil implementar un aislamiento completo. No se pueden virtualizar diferentes SO.</li></ul>\n\n<h4>Tabla comparativa (se confunden entre sí)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Tipo</th><th>¿Qué ofrece la VM?</th><th>SO invitado</th><th>CPU / arquitectura</th><th>¿Hipervisor?</th><th>Ejemplos</th><th>Ventajas</th><th>Desventajas</th></tr></thead><tbody>\n<tr><td><b>Emulación</b></td><td>Simula un hardware completo</td><td>Sin modificar</td><td>Puede ser <b>otra arquitectura</b></td><td>Emulador (cada VM con su “Hardware VM”)</td><td>Bochs, PearPC, QEMU sin aceleración, MAME</td><td>Simular hardware que no está físicamente disponible</td><td>Bajo rendimiento, alto coste de computación</td></tr>\n<tr><td><b>Nativa o completa</b></td><td>Hardware “suficiente”</td><td><b>Sin modificar</b></td><td><b>Mismo tipo de CPU</b> que el anfitrión</td><td>Sí, tipo 1 o tipo 2</td><td>VirtualBox, Hyper-V, VMware Workstation, KVM+QEMU, Virtual PC, Xen + Intel VT-x…</td><td>Flexibilidad y alto rendimiento</td><td>No se pueden emular otras arquitecturas</td></tr>\n<tr><td><b>Asistida por HW</b></td><td>Caso especial de la completa, con ayuda del procesador</td><td>Sin modificar</td><td>Requiere Intel VT-x (Vanderpool) o AMD-V (Pacifica), <b>activado en BIOS</b></td><td>Sí</td><td>Intel VT-x, AMD-V (HVM)</td><td>Mayor rendimiento en modo completa; completa más fácil de implementar</td><td>No lista (requisito: CPU con soporte, activado en BIOS)</td></tr>\n<tr><td><b>Paravirtualización</b></td><td>No necesariamente hardware: una <b>API especial</b> (hypercalls)</td><td><b>Modificado</b></td><td>CPU estándar: <b>no necesita</b> soporte de virtualización</td><td>Sí</td><td>Xen en CPU estándar</td><td>Mayor rendimiento que la nativa; sin CPU con soporte</td><td>Hay que modificar el SO invitado</td></tr>\n<tr><td><b>Nivel SO</b></td><td>Instancias aisladas de la imagen del SO</td><td><b>Mismo kernel</b>: es el mismo SO</td><td>La del anfitrión</td><td><b>No existe</b> hipervisor</td><td>Docker, FreeBSD jails, Solaris Containers, OpenVZ, LXC…</td><td>Muy rápida, capa muy ligera, rendimiento casi nativo</td><td>Difícil aislamiento completo; no virtualiza SO diferentes</td></tr>\n</tbody></table></div>\n<div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Pares que se prestan a inversión: emulación <b>sí</b> admite otra arquitectura / completa <b>no</b>; completa usa invitado <b>sin modificar</b> / paravirtualización lo <b>modifica</b>; paravirtualización <b>no necesita</b> CPU con soporte / asistida por HW <b>sí</b> (y hay que activarla en BIOS); nivel SO <b>no tiene</b> hipervisor y comparte kernel. Ojo con los productos que aparecen en dos tipos: QEMU sin aceleración es emulación y QEMU/KVM+QEMU es completa; Xen en CPU estándar es paravirtualización y Xen + Intel VT-x es completa.</p></div>\n"
  },
  {
   "id": "m8-s8",
   "titulo": "Otros tipos de virtualización: bibliotecas, almacenamiento, aplicaciones y escritorio",
   "estrellas": 2,
   "pags": "p30–32",
   "html": "\n<p>El sexto grupo de la lista: virtualizaciones que no presentan una máquina entera al invitado sino una API, un pool de discos, un entorno para una sola aplicación o un escritorio servido desde el datacenter.</p>\n<div class=\"def\"><b>Virtualización de Bibliotecas</b><p>Ejemplo: Wine; Wine es un subconjunto de la API Win32 que permite la ejecución nativa de aplicaciones Windows en otras plataformas como Linux, FreeBSD o Solaris.</p><span class=\"src\">M8 p30</span></div>\n<div class=\"def\"><b>Virtualización de Almacenamiento</b><p>Arrays y pools de discos. Ejemplos: RAID (software y hardware), LVM en Linux, ZFS en OpenSolaris, Sistemas de Ficheros Distribuidos (OCFS2, GlusterFS, GFS, etc.), Local Storage, Windows Server, etc.</p><span class=\"src\">M8 p30</span></div>\n<div class=\"def\"><b>Virtualización de Aplicaciones</b><p>Consiste en ejecutar una aplicación usando los recursos locales en una máquina virtual apropiada. Estas aplicaciones virtuales se ejecutan en un “pequeño” entorno virtual que le proporciona todos los componentes que necesita. El entorno actúa como una capa entre la aplicación y el sistema operativo y elimina los conflictos entre las aplicaciones y entre las aplicaciones y el sistema operativo.</p><span class=\"src\">M8 p31</span></div>\n<p>Ejemplos de aplicaciones: Java Virtual Machine de Sun (JVM), Softricity, Thinstall, Altiris, Trigence. La versión de Microsoft es <b>App-V</b> (s13).</p>\n<div class=\"def\"><b>Virtualización de Escritorio (VDI)</b><p>Virtual Desktop Infrastructure (VDI) consiste básicamente en implementar el escritorio como servicio. VDI es la infraestructura que permite hospedar un SO de escritorio dentro de una máquina virtual. Estas máquinas virtuales se ejecutan en un cluster de servidores de forma centralizada y remota. El término fue acuñado por VMware Inc.</p><span class=\"src\">M8 p32</span></div>\n<p>Compañías con soluciones VDI: VMware (VMware View), Citrix, Microsoft, Oracle, Red Hat, Univention, etc. La comparación VDI vs virtualización de la presentación está en s12.</p>\n<div class=\"tbl\"><table><thead><tr><th>Otro tipo</th><th>Qué virtualiza</th><th>Ejemplos de la cátedra</th></tr></thead><tbody>\n<tr><td>Bibliotecas</td><td>Una API (Win32) sobre otra plataforma</td><td>Wine (en Linux, FreeBSD o Solaris)</td></tr>\n<tr><td>Almacenamiento</td><td>Arrays y pools de discos</td><td>RAID, LVM, ZFS, OCFS2, GlusterFS, GFS, Local Storage, Windows Server</td></tr>\n<tr><td>Aplicaciones</td><td>Un entorno pequeño para una aplicación, entre ella y el SO</td><td>JVM, Softricity, Thinstall, Altiris, Trigence (Microsoft: App-V)</td></tr>\n<tr><td>Escritorio (VDI)</td><td>Un SO de escritorio completo dentro de una VM del cluster</td><td>VMware View, Citrix, Microsoft, Oracle, Red Hat, Univention</td></tr>\n</tbody></table></div>\n<p>Ventajas y desventajas: la cátedra no las enumera para este grupo, salvo la de aplicaciones (“elimina los conflictos entre las aplicaciones y entre las aplicaciones y el sistema operativo”) y los beneficios de App-V (aislamiento, streaming, portabilidad, s13).</p>\n<div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Trampa de ubicación: <b>Wine es de bibliotecas</b>, no de aplicaciones; la <b>JVM es de aplicaciones</b>. El término VDI lo acuñó <b>VMware</b>. Las VM del VDI corren <b>en un cluster de servidores, de forma centralizada y remota</b>, no en el puesto del usuario.</p></div>\n"
  },
  {
   "id": "m8-s9",
   "titulo": "Rendimiento y alta disponibilidad: cluster de virtualización",
   "estrellas": 1,
   "pags": "p33–34",
   "html": "\n<p>Si todas las VM viven en un solo servidor físico, ese servidor es un punto único de falla. El cluster reparte las VM en varios servidores y centraliza su administración.</p>\n<div class=\"def\"><b>Cluster de Virtualización</b><p>Está compuesto por Máquinas Virtuales que se ejecutan en varios Servidores Físicos. El Software Administrador de las VM’s se ejecuta en un servidor físico separado y desde allí administra y monitorea las VM’s. Eventualmente, el Software Administrador de las VM’s se puede ejecutar en una VM sobre uno de los servidores del Cluster.</p><span class=\"src\">M8 p33</span></div>\n<h4>Figura de p34 (transcripción)</h4>\n<ul>\n<li>Arriba, un cuadro <b>Oracle VM Manager</b> que apunta a una de las VM (el administrador corriendo dentro de una VM del cluster, el caso “eventual” del texto).</li>\n<li><b>Virtual Machines</b>: muchas VM con logos de Linux, Windows y Solaris, repartidas en columnas.</li>\n<li><b>Oracle VM Server Pool Members</b>: cuatro cajas <i>Server</i>, que juntas forman el <b>Production Server Pool</b>.</li>\n<li>Abajo, <b>SAN, iSCSI or NFS repositories</b>: un <i>4 GB Root Repository</i> y <i>Extended Storage Repositories</i>.</li>\n</ul>\n<p>Lo importante de la figura: los servidores del pool usan <b>almacenamiento compartido</b> (SAN, iSCSI o NFS). Ese es el requisito que habilita Live Migration (s10).</p>\n"
  },
  {
   "id": "m8-s10",
   "titulo": "Live Migration",
   "estrellas": 2,
   "pags": "p35–36",
   "html": "\n<p>Hay que apagar un host para cambiarle el firmware, o el host está por fallar, y no querés cortar el servicio. Live Migration mueve la VM a otro servidor físico mientras sigue funcionando.</p>\n<div class=\"def\"><b>Live Migration</b><p>Es un proceso por el cual una VM hospedada en un servidor físico, puede ser movida en tiempo real hacia otro servidor físico, sin interrumpir el acceso de los clientes.</p><span class=\"src\">M8 p35</span></div>\n<p><b>Requisito</b>: es necesario que las VM compartan el almacenamiento (<b>SAN o NAS</b>).</p>\n<h4>Cuándo es útil (p35)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Caso</th><th>Ejemplos de la diapositiva</th></tr></thead><tbody>\n<tr><td>Mantenimiento de hardware</td><td>Upgrade de firmware, upgrade de hardware, upgrade de kernel</td></tr>\n<tr><td>Inminente falla en el host</td><td>Problemas de ventiladores, almacenamiento, red, o probabilidad de incendio o inundación del datacenter</td></tr>\n<tr><td>Optimización de los recursos</td><td>Mover VM hacia almacenamientos más cercanos para reducir la latencia de red; mover VM a otro servidor físico para ahorrar energía o por necesidad de mejor performance de los procesadores</td></tr>\n</tbody></table></div>\n<h4>Figura de p36 (transcripción)</h4>\n<p>Dos nodos de cluster (el izquierdo rotulado <i>Cluster Node 1</i>), cada uno con una <i>Virtual Machine</i>. Entre las dos VM, una flecha <b>Memory Sync</b> de izquierda a derecha. Debajo, un único <b>VHD</b> en <b>Network Storage</b>, conectado a los dos nodos. A la izquierda, un cliente (monitor) conectado por red a ambos nodos.</p>\n<div class=\"agregado\"><b>Agregado</b><p>Lectura de la figura: lo que viaja de un nodo al otro es la <b>memoria</b> de la VM (Memory Sync), no el disco; el disco no se copia porque el VHD ya está en el almacenamiento de red que ven los dos nodos. Por eso el almacenamiento compartido es obligatorio.</p></div>\n<div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Probables mutaciones: “requiere apagar la VM” (falso: es en tiempo real, sin interrumpir a los clientes); “cada host con su copia local del disco” (falso: almacenamiento compartido SAN o NAS); confundirla con una snapshot (la snapshot vuelve atrás en el tiempo en el mismo host; Live Migration cambia de host sin cambiar el estado). Es la implementación concreta del motivo “Alta disponibilidad” de p15.</p></div>\n"
  },
  {
   "id": "m8-s11",
   "titulo": "Windows Azure",
   "estrellas": 1,
   "pags": "p37",
   "html": "\n<p>No siempre conviene comprar y mantener los hosts: Azure ofrece hospedar VM y aplicaciones en la nube de Microsoft, pagando por uso.</p>\n<div class=\"def\"><b>Windows Azure</b><p>Windows Azure es una plataforma basada en la “nube” para hospedar máquinas virtuales y aplicaciones.</p><span class=\"src\">M8 p37</span></div>\n<ul>\n<li>Se paga <b>únicamente por los recursos que se usan</b>.</li>\n<li>Se puede <b>incrementar y decrementar la capacidad automáticamente</b> y en forma rápida.</li>\n<li>Usos: <b>hospedar websites</b>, <b>hospedar aplicaciones en producción</b>, <b>hospedar máquinas virtuales</b>, <b>testear soluciones</b>.</li>\n</ul>\n<p>Conexión con M1: es el escenario “la nube” frente a “on-premises” de M1 p5–7 (IaaS/PaaS/SaaS).</p>\n<div class=\"agregado\"><b>Agregado</b><p>Hoy el servicio se llama Microsoft Azure; “Windows Azure” es el nombre que usa la diapositiva (el original de la plataforma). Usá el de la cátedra.</p></div>\n"
  },
  {
   "id": "m8-s12",
   "titulo": "Virtualización de escritorio vs virtualización de la presentación",
   "estrellas": 1,
   "pags": "p38",
   "html": "\n<p>Para darle un escritorio centralizado a muchos usuarios hay dos caminos: una VM por usuario o sesiones de muchos usuarios sobre un mismo servidor.</p>\n<p>La virtualización de escritorio se puede implementar al menos de dos formas:</p>\n<ul>\n<li><b>VDI (Virtual Desktop Infraestructure)</b>: virtualización de escritorio.</li>\n<li><b>Virtualización de la presentación</b>: Escritorio Remoto basado en sesiones.</li>\n</ul>\n<div class=\"tbl\"><table><thead><tr><th>Virtualización de Escritorio (VDI)</th><th>Virtualización de la Presentación</th></tr></thead><tbody>\n<tr><td>Los usuarios son asignados a sus <b>propias máquinas virtuales</b> que están ejecutando un <b>sistema operativo cliente</b>.</td><td>Los usuarios <b>se logean sobre el servidor</b> y ejecutan <b>sesiones separadas</b>.</td></tr>\n<tr><td>El escritorio y las aplicaciones corren <b>dentro de máquinas virtuales</b>.</td><td>El escritorio y las aplicaciones corren <b>sobre el servidor</b>.</td></tr>\n</tbody></table></div>\n<div class=\"ej\"><b>Ejemplo</b><p>Un call center de 30 operadores: con VDI cada operador tiene su VM con un Windows cliente en el cluster; con virtualización de la presentación los 30 abren una sesión de Escritorio Remoto sobre el mismo servidor y cada uno ve su sesión separada.</p></div>\n"
  },
  {
   "id": "m8-s13",
   "titulo": "Virtualización de aplicaciones Microsoft (App-V)",
   "estrellas": 1,
   "pags": "p39",
   "html": "\n<p>Instalar y mantener una aplicación en cada PC es lento y genera conflictos entre versiones. App-V no la instala: la entrega desde el servidor cuando hace falta.</p>\n<div class=\"def\"><b>Virtualización de Aplicaciones Microsoft</b><p>Con la Virtualización de Aplicaciones, las mismas no son instaladas permanentemente en las computadoras clientes, son desplegadas desde el servidor a los clientes, cuando estos la necesitan.</p><span class=\"src\">M8 p39</span></div>\n<h4>Beneficios de App-V</h4>\n<div class=\"tbl\"><table><thead><tr><th>Beneficio</th><th>Qué significa (p39)</th></tr></thead><tbody>\n<tr><td>Aislamiento de aplicaciones</td><td>Aplicaciones incompatibles pueden ejecutarse sobre la misma computadora. Ej.: ejecutar 2 versiones distintas de MS Office.</td></tr>\n<tr><td>Streaming de aplicaciones</td><td>Se despliegan rápidamente, porque sólo se transmite sobre la red la porción de la aplicación que se usa.</td></tr>\n<tr><td>Portabilidad de aplicaciones</td><td>Mantienen sus configuraciones cuando el usuario se logea en distintas computadoras.</td></tr>\n</tbody></table></div>\n<p>Es el caso Microsoft de la “virtualización de aplicaciones” de p31 (s8): un entorno que actúa como capa entre la aplicación y el SO.</p>\n"
  },
  {
   "id": "m8-s14",
   "titulo": "Hyper-V y dimensionamiento del servidor de virtualización",
   "estrellas": 2,
   "pags": "p40–41",
   "html": "\n<p>Es la implementación de Microsoft que se usa en el TP8. Antes de instalarla hay que saber si el hardware la soporta y cuánto aguanta cada VM.</p>\n<div class=\"def\"><b>Hyper-V</b><p>Es un rol de Windows Server 2012 o versión más actual que permite virtualizar el hardware de un Servidor. Tiene una capa Hypervisor, que tiene acceso directo al hardware del servidor. Es compatible con Windows Server 2012 y Microsoft Hyper-V Server 2012.</p><span class=\"src\">M8 p40</span></div>\n<p>Por esa capa con acceso directo al hardware, Hyper-V figura entre los <b>hipervisores tipo 1</b> (p10) y entre los ejemplos de <b>virtualización completa</b> (p24). “Microsoft Hyper-V 2012” aparece también como edición en M1 p12.</p>\n<h4>Dimensionamiento (p41)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Recurso</th><th>Qué dice la cátedra</th></tr></thead><tbody>\n<tr><td>Características del procesador</td><td>Plataforma <b>x64</b> que soporte <b>virtualización asistida por hardware</b> y <b>Data Execution Protection</b></td></tr>\n<tr><td>Capacidad de procesamiento</td><td>Una VM soporta hasta <b>64 procesadores virtuales</b></td></tr>\n<tr><td>Memoria</td><td>Una VM soporta hasta <b>2 TB de memoria</b></td></tr>\n<tr><td>Almacenamiento</td><td>A mayor cantidad de VM, es necesario mejorar la cantidad de <b>I/O por segundo</b></td></tr>\n<tr><td>Subsistema de red</td><td>Generalmente <b>varias placas de red</b></td></tr>\n</tbody></table></div>\n<p>No confundir los números: <b>2 TB</b> es el máximo de memoria de una VM (p41) y también el máximo de un disco <b>VHD</b> (p47); <b>64</b> son los procesadores virtuales por VM (p41) y los <b>TB</b> de un <b>VHDX</b> (p47).</p>\n<div class=\"agregado\"><b>Agregado</b><p>Microsoft llama a esa función del procesador <i>Data Execution Prevention</i> (DEP); la diapositiva dice “Data Execution Protection”. La instalación del rol en el TP8 se hace con el asistente Add Roles and Features, con las opciones “Do not create a virtual switch”, “Use the Default stores locations” y “Allow the server to restart automatically if required”.</p></div>\n"
  },
  {
   "id": "m8-s15",
   "titulo": "Hardware virtual de una VM y memoria dinámica",
   "estrellas": 1,
   "pags": "p42–43",
   "html": "\n<p>La VM tiene que presentarle al invitado un hardware creíble, y la memoria del host se tiene que repartir sin asignarle a cada VM más de lo que usa.</p>\n<h4>Hardware virtual (p42, transcripción)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Las VM simulan contar con</th><th>Se puede agregar a una VM</th></tr></thead><tbody>\n<tr><td>BIOS · Memoria · Procesador · Controlador IDE 0 y 1 · Controlador SCSI · Tarjeta de Red · COM 1 y COM 2 · Drive USB</td><td>Controladora SCSI (<b>hasta 4</b>) · Tarjeta de Red · Adaptador Fiber Channel · Tarjeta adaptadora de Video</td></tr>\n</tbody></table></div>\n<h4>Memoria dinámica (p43, transcripción de la pantalla “Dynamic Memory settings for a virtual machine”)</h4>\n<ul>\n<li><b>Startup RAM</b>: memoria con la que arranca la VM (en la captura, 1024 MB). Texto: <i>“Specify the amount of memory that this virtual machine will be started with.”</i></li>\n<li><b>Dynamic Memory</b> (casilla <i>Enable Dynamic Memory</i>): <i>“You can manage the amount of memory assigned to this virtual machine dynamically within the specified range.”</i></li>\n<li><b>Minimum RAM</b> (512 MB en la captura) y <b>Maximum RAM</b> (1048576 MB): el rango dentro del cual se ajusta.</li>\n<li><b>Memory buffer</b> (20 %): <i>“Specify the percentage of memory that Hyper-V should try to reserve as a buffer. Hyper-V uses the percentage and the current demand for memory to determine an amount of memory for the buffer.”</i></li>\n<li><b>Memory weight</b> (control Low–High): <i>“Specify how to prioritize the availability of memory for this virtual machine compared to other virtual machines on this computer.”</i> Aviso: <i>“Specifying a lower setting for this virtual machine might prevent it from starting when other virtual machines are running and available memory is low.”</i></li>\n</ul>\n<div class=\"ej\"><b>Ejemplo</b><p>TP8, Ejercicio 2, Tarea 2: <i>MaquinaVirtual1</i> con Memory: 1024 MB y Use Dynamic Memory: Yes. Por PowerShell, <code>New-VM … -MemoryStartupBytes 1024MB</code> fija la Startup RAM de <i>MaquinaVirtual2</i>.</p></div>\n"
  },
  {
   "id": "m8-s16",
   "titulo": "Servicios de integración de máquinas virtuales",
   "estrellas": 2,
   "pags": "p44",
   "html": "\n<p>Sin ayuda, el host trata a la VM como una caja negra: no puede apagarla en forma ordenada, ni saber si está colgada, ni hacerle backup en caliente. Los servicios de integración abren ese canal.</p>\n<div class=\"def\"><b>Servicios de Integración</b><p>Se puede instalar Virtual Machine Integration Services, lo que permite adicionar servicios para las máquinas virtuales.</p><span class=\"src\">M8 p44</span></div>\n<div class=\"tbl\"><table><thead><tr><th>Servicio</th><th>Qué permite (p44)</th><th>Dirección</th></tr></thead><tbody>\n<tr><td>Shutdown de sistemas operativos</td><td>Apagar en forma ordenada el SO de la VM</td><td>Host → VM</td></tr>\n<tr><td>Sincronización de reloj</td><td>Permite a la <b>máquina virtual</b> usar el procesador del <b>servidor de virtualización</b> para sincronización</td><td>VM usa al host</td></tr>\n<tr><td>Intercambio de datos</td><td>Permite al <b>servidor que ejecuta Hyper-V</b> escribir en el <b>registry de la máquina virtual</b></td><td>Host → VM</td></tr>\n<tr><td>Hearbeat (sic)</td><td>Permite al servidor que ejecuta Hyper-V determinar si una VM <b>no responde</b></td><td>Host vigila a la VM</td></tr>\n<tr><td>Backup</td><td>Permite al servicio de <b>shadow copies</b> hacer un <b>backup en caliente</b> de las VM</td><td>Host → VM</td></tr>\n</tbody></table></div>\n<p>Son <b>5</b> servicios. Se conectan con la acción de Stop “Shutdown el sistema operativo del invitado”, que <b>requiere</b> que estén instalados (s17), y con las shadow copies de M5.</p>\n<div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Inversión de dirección: “el intercambio de datos permite a la VM escribir en el registry del host” es falso (es el host el que escribe en el registry de la VM); “la sincronización de reloj permite al host usar el procesador de la VM” es falso (es la VM la que usa el procesador del host). Mezcla de atributos: atribuirle al Heartbeat el backup en caliente.</p></div>\n<div class=\"agregado\"><b>Agregado</b><p>La diapositiva escribe “Hearbeat”; el nombre del servicio es <i>Heartbeat</i>.</p></div>\n"
  },
  {
   "id": "m8-s17",
   "titulo": "Acciones de Start y Stop de las VM",
   "estrellas": 2,
   "pags": "p45",
   "html": "\n<p>¿Qué pasa con las VM cuando el host se reinicia? Sin configurar nada, podés perder datos o dejar servicios apagados. Estas acciones definen el comportamiento.</p>\n<div class=\"tbl\"><table><thead><tr><th>Start (al arrancar el servicio/host)</th><th>Stop (al detenerse el host)</th></tr></thead><tbody>\n<tr><td><b>Nada</b></td><td><b>Guardar el estado de la máquina virtual</b>: guarda el estado activo de la VM en el disco, para poder recuperarla cuando arranque nuevamente el servidor</td></tr>\n<tr><td><b>Automáticamente iniciar si estaba ejecutando cuando el servicio fue parado</b></td><td><b>Apagar la máquina virtual</b>: apaga la VM sin guardar nada, y pueden perderse datos</td></tr>\n<tr><td><b>Siempre arrancar esta máquina virtual automáticamente</b></td><td><b>Shutdown el sistema operativo del invitado</b>: hace un shutdown correcto del SO de la VM; para ello deben estar instalados los <b>Virtual Machine Integration Services</b></td></tr>\n</tbody></table></div>\n<p>Son <b>3 acciones de Start y 3 de Stop</b>. La única que tiene un requisito es el shutdown del invitado (servicios de integración). La única que puede perder datos es “Apagar la máquina virtual”.</p>\n<div class=\"ej\"><b>Ejemplo</b><p>TP8, Ejercicio 2, Tarea 2, paso 5: a <i>MaquinaVirtual2</i> se le configura <b>Automatic Start Action: Nothing</b> y <b>Automatic Stop Action: Shut down the guest operating system</b>, desde la consola de administración de Hyper-V.</p></div>\n<div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Probables mutaciones: pasar el requisito de los servicios de integración a “Guardar el estado” o a “Apagar”; decir que “Apagar la máquina virtual” hace un shutdown ordenado; colar una acción de Stop (“Guardar el estado”) entre las de Start.</p></div>\n"
  },
  {
   "id": "m8-s18",
   "titulo": "Métricas de uso de recursos con Hyper-V",
   "estrellas": 1,
   "pags": "p46",
   "html": "\n<p>Para facturar, dimensionar o detectar una VM que consume de más, hay que medir. Hyper-V lo hace, pero la medición hay que habilitarla.</p>\n<h4>Parámetros que se pueden medir</h4>\n<ul>\n<li>Porcentaje de uso de <b>CPU</b>.</li>\n<li>Porcentaje de uso de <b>memoria física</b>, incluyendo: uso de memoria <b>mínimo</b>; uso de memoria <b>máximo</b>.</li>\n<li>Uso <b>máximo de espacio en disco</b>.</li>\n<li>Cantidad de <b>tráfico entrante</b> para el adaptador de red.</li>\n<li>Cantidad de <b>tráfico saliente</b> para el adaptador de red.</li>\n</ul>\n<p>Para medirlos <b>se debe habilitar la métrica de recursos</b>, y se puede hacer con Windows PowerShell:</p>\n<pre class=\"cmd\">Enable-VMResourcemetering\nDisable-VMResourcemetering\nReset-VMResourcemetering\nMeasur-VM</pre>\n<div class=\"agregado\"><b>Agregado</b><p>Error tipográfico de la cátedra: <code>Measur-VM</code> (p46). El cmdlet se llama <code>Measure-VM</code>. Los tres primeros figuran en la diapositiva con esa capitalización; en PowerShell los nombres no distinguen mayúsculas.</p></div>\n"
  },
  {
   "id": "m8-s19",
   "titulo": "Almacenamiento de la VM: VHD vs VHDX y tipos de VHD",
   "estrellas": 2,
   "pags": "p47–48",
   "html": "\n<p>El disco de una VM no es un disco físico: es un archivo en el host. Elegir formato y tipo define cuánto puede crecer, cuánto espacio ocupa de entrada y qué tan robusto es.</p>\n<div class=\"def\"><b>VHD (Virtual Hard Disk)</b><p>Un Virtual Hard Disk es un archivo que representa el tradicional disco rígido de un equipo.</p><span class=\"src\">M8 p47</span></div>\n<h4>Formatos: VHD vs VHDX</h4>\n<p>Existen 2 formatos: <b>vhdx</b> y <b>vhd</b>. El formato vhdx es soportado por Windows Server 2012 y tiene estas ventajas sobre el vhd:</p>\n<div class=\"tbl\"><table><thead><tr><th>Aspecto</th><th>VHD</th><th>VHDX</th></tr></thead><tbody>\n<tr><td>Tamaño máximo</td><td>2 TB</td><td><b>64 TB</b></td></tr>\n<tr><td>Corrupción</td><td>—</td><td>Menos probabilidades de corromperse</td></tr>\n<tr><td>Alineamiento</td><td>—</td><td>Mejor alineamiento cuando es desplegado a lo largo de los sectores del disco</td></tr>\n<tr><td>Tamaño de bloque</td><td>—</td><td>Soporta tamaños de bloque más grandes: más eficiente en determinados escenarios</td></tr>\n</tbody></table></div>\n<h4>Tipos de VHD (p48, transcripción)</h4>\n<ul>\n<li><b>Discos Virtuales de Expansión Dinámica</b>.</li>\n<li><b>Discos Virtuales de Tamaño Fijo</b>.</li>\n<li><b>Almacenamiento directamente conectado</b>.</li>\n</ul>\n<p>A estos tres se suma el <b>differencing disk</b> de p50 (s20). La diapositiva sólo nombra los tipos; la explicación de cada uno va como agregado:</p>\n<div class=\"agregado\"><b>Agregado</b><p><b>Expansión dinámica</b>: el archivo se crea chico y crece a medida que el invitado escribe datos, hasta el tamaño máximo definido; ahorra espacio en el host. <b>Tamaño fijo</b>: el archivo ocupa desde el principio todo el tamaño definido; usa más espacio pero no tiene que crecer mientras trabaja. <b>Almacenamiento directamente conectado</b>: la VM usa un disco físico del host (o de la SAN) en lugar de un archivo VHD; en la terminología de Hyper-V se lo conoce como disco <i>pass-through</i>. Es la misma diferencia que pide explicar el TP1 entre el VDI “dinámicamente reservado” de VirtualBox y uno de tamaño fijo.</p></div>\n<div class=\"ej\"><b>Ejemplo</b><p>TP8, Ejercicio 2, Tarea 1: por consola se crea <code>Disco1.vhd</code> con Disk Format: VHD, Disk Type: Dynamically expanding, Size: 127 GB, en <code>C:\\MaquinasVirtuales\\MaquinaVirtual1</code>. Por PowerShell: <code>Import-Module Hyper-V</code> y <code>New-VHD \"C:\\MaquinasVirtuales\\MaquinaVirtual2\\Disco2.vhdx\" -sizeBytes 10GB</code>. El TP pregunta qué espacio ocupan los archivos: los dos quedan muy por debajo del tamaño nominal (127 GB y 10 GB) porque son de expansión dinámica.</p></div>\n<div class=\"agregado\"><b>Agregado</b><p>Que <code>New-VHD</code> sin indicar tipo cree un disco de expansión dinámica es comportamiento de PowerShell, no está en el material.</p></div>\n<div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Números que se cruzan: VHD 2 TB / VHDX 64 TB (no al revés). Distractores probables tomados de M5: “disco virtual Mirror/Thin” y “volúmenes distribuidos/reflejados/RAID-5” son de Espacios de Almacenamiento y de discos dinámicos de Windows, no tipos de VHD.</p></div>\n"
  },
  {
   "id": "m8-s20",
   "titulo": "Mantenimiento del almacenamiento y differencing disks",
   "estrellas": 2,
   "pags": "p49–50",
   "html": "\n<p>Los discos de las VM cambian de necesidad con el tiempo (más espacio, otro formato) y muchas VM parecidas repiten el mismo SO base. Las conversiones y los differencing disks resuelven las dos cosas.</p>\n<h4>Mantenimiento (p49)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Operación</th><th>Sobre qué</th></tr></thead><tbody>\n<tr><td>Convertir</td><td>De fijo a dinámico · de dinámico a fijo</td></tr>\n<tr><td>Convertir formato</td><td>De VHD a VHDX · de VHDX a VHD</td></tr>\n<tr><td>Reducir</td><td>Un VHD <b>dinámico</b></td></tr>\n<tr><td>Expandir</td><td>Un VHD <b>dinámico o fijo</b></td></tr>\n</tbody></table></div>\n<p>Todas las conversiones son en las dos direcciones. La asimetría está en el tamaño: <b>reducir sólo el dinámico</b>, <b>expandir cualquiera de los dos</b>.</p>\n<h4>Differencing VHDs (p50)</h4>\n<div class=\"def\"><b>Differencing disk</b><p>Differencing disk reduce el espacio de almacenamiento con la penalidad de pagar un costo en la perfomance.</p><span class=\"src\">M8 p50</span></div>\n<ul>\n<li>Se pueden enlazar <b>múltiples differencing disks a un solo parent disk</b>.</li>\n<li><b>No se puede modificar un parent disk.</b></li>\n<li>Se usa la herramienta <b>Inspect Disk</b> para reconectar múltiples differencing disks a un parent perdido.</li>\n<li>Se pueden crear usando la <b>Hyper-V Management Console</b>.</li>\n</ul>\n<div class=\"agregado\"><b>Agregado</b><p>Cómo funciona: el differencing disk guarda sólo los cambios respecto del parent; el resto lo lee del parent. Por eso ahorra espacio (el SO base se guarda una sola vez), cuesta performance (cada lectura puede pasar por dos archivos) y el parent no se puede tocar (si cambia, todos los hijos quedan inconsistentes).</p></div>\n<div class=\"ej\"><b>Ejemplo</b><p>Diez VM de laboratorio con el mismo Windows Server 2012: un parent con el SO instalado y diez differencing disks enlazados a él, cada uno con lo que cambia en su VM. Si se mueve el parent de carpeta, se usa Inspect Disk para reconectar los hijos.</p></div>\n<div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Inversión probable: “mejoran la performance a costa de espacio” (es al revés). Absoluto inventado: “el parent se puede modificar” o “un parent admite un solo differencing disk”.</p></div>\n"
  },
  {
   "id": "m8-s21",
   "titulo": "Uso de snapshots",
   "estrellas": 1,
   "pags": "p51",
   "html": "\n<p>Antes de un cambio riesgoso en una VM (un update, un cambio de nombre) querés poder volver atrás en segundos. La snapshot congela ese punto.</p>\n<h4>Transcripción de p51</h4>\n<ul>\n<li>Copia en un <b>punto del tiempo</b> de la máquina virtual.</li>\n<li><b>No afecta</b> el estado de la máquina virtual en ejecución.</li>\n<li>Archivos Snapshot: <b>archivo de configuración</b> de la máquina virtual <b>xml</b>; <b>archivo de estado salvados</b>; <b>archivo de las diferencias: .avhd</b>.</li>\n</ul>\n<p>Línea de tiempo de la figura: <i>“Copia total de archivos original de las 7:00 AM”</i> → <i>“Foto tomada a las 14:45. Sólo guarda los cambios”</i> → <i>“Restauración de la máquina virtual al estado de las 14:45: foto original + foto de cambios”</i>.</p>\n<p>Clave: la snapshot <b>no es una copia completa</b>; guarda sólo los cambios (.avhd), y restaurar necesita la original <b>más</b> las diferencias. Es el mismo principio que el differencing disk (s20).</p>\n<div class=\"ej\"><b>Ejemplo</b><p>TP8, Ejercicio 3: se crea una instantánea de <i>MaquinaVirtual1</i>, se cambia el nombre del equipo y se crea una carpeta en C:, y después se revierte desde la ventana de administración y se verifica que la máquina volvió a su estado anterior.</p></div>\n<div class=\"agregado\"><b>Agregado</b><p>En versiones posteriores de Hyper-V las snapshots pasaron a llamarse <i>checkpoints</i>, y para discos VHDX el archivo de diferencias es .avhdx. La diapositiva usa “snapshot” y “.avhd”.</p></div>\n"
  },
  {
   "id": "m8-s22",
   "titulo": "Redes virtuales: tipos de switch virtual",
   "estrellas": 2,
   "pags": "p52",
   "html": "\n<p>Una VM sin red no sirve, pero no siempre querés que salga a la LAN. El switch virtual define con quién se puede comunicar: con la red física, sólo con el host o sólo con otras VM.</p>\n<div class=\"def\"><b>Switch virtual</b><p>Es una versión virtual de un switch de red. Hay 3 tipos de switch virtual.</p><span class=\"src\">M8 p52</span></div>\n<ul>\n<li><b>Externo</b>: usado para mapear una red con un adaptador de red o un equipo de adaptadores de red.</li>\n<li><b>Interno</b>: usado para comunicar las máquinas virtuales entre sí y también las máquinas virtuales y el servidor de virtualización.</li>\n<li><b>Privado</b>: usado para comunicar entre las máquinas virtuales, pero no comunica a ellas con el servidor de virtualización.</li>\n<li><b>VLAN Ids</b>: usado para extender VLAN´s dentro del switch de red del Servidor de Virtualización, sobre las redes externas.</li>\n</ul>\n<p>La diapositiva dice <b>3 tipos</b> y lista un cuarto ítem: los <b>VLAN IDs no son un cuarto tipo</b>, son una opción que extiende VLANs sobre las redes externas.</p>\n<h4>Tabla comparativa (se confunden)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Switch</th><th>VM ↔ VM</th><th>VM ↔ servidor de virtualización</th><th>Usa un adaptador físico</th><th>Uso típico</th></tr></thead><tbody>\n<tr><td><b>Externo</b></td><td>Sí</td><td>Sí</td><td><b>Sí</b>: mapea la red con un adaptador o un equipo de adaptadores</td><td>VM que tienen que estar en la LAN física</td></tr>\n<tr><td><b>Interno</b></td><td>Sí</td><td><b>Sí</b></td><td>No</td><td>Laboratorio en el que el host administra o comparte archivos con las VM</td></tr>\n<tr><td><b>Privado</b></td><td>Sí</td><td><b>No</b></td><td>No</td><td>Red aislada sólo entre VM</td></tr>\n</tbody></table></div>\n<div class=\"agregado\"><b>Agregado</b><p>Las celdas “VM ↔ VM” y “VM ↔ servidor” del switch externo, y “Usa un adaptador físico: No” de interno y privado, se deducen de la definición; la diapositiva no las enuncia así. La regla corta: <b>interno y privado se diferencian sólo en si el host participa</b>; el externo es el único atado a una placa física.</p></div>\n<div class=\"ej\"><b>Ejemplo</b><p>TP8, Ejercicio 1: desde el <b>Virtual Switch Manager</b> de la consola de Hyper-V se crean <i>Red externa</i> (External Network: mapee la placa de red física de su máquina), <i>Red privada</i> (Connection type: Private network) y <i>Red interna</i> (Connection type: Internal network). <i>MaquinaVirtual1</i> y <i>MaquinaVirtual2</i> se conectan a la red privada (<code>-SwitchName \"Red Privada\"</code>).</p></div>\n<div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Dos inversiones probables: atribuirle al privado la comunicación con el servidor de virtualización, o negársela al interno. Y el conteo: “hay 4 tipos (externo, interno, privado y VLAN)” es falso según la diapositiva. Ojo con el TP8: la Tarea 3 dice “red virtual privada” para la red interna; es <i>Internal network</i>.</p></div>\n"
  },
  {
   "id": "m8-s23",
   "titulo": "Virtualización de redes, MAC addresses y adaptador de red virtual",
   "estrellas": 1,
   "pags": "p53–55",
   "html": "\n<p>Con muchas VM en una red aparecen tres problemas: separar redes de distintos clientes sobre la misma infraestructura, no repetir direcciones MAC y controlar qué puede hacer cada adaptador virtual.</p>\n<h4>Virtualización de redes con Hyper-V (p53, transcripción)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Server virtualization</th><th>Network virtualization</th></tr></thead><tbody>\n<tr><td>Runs multiple virtual servers on a physical server</td><td>Runs multiple virtual networks on a physical network</td></tr>\n<tr><td>Each virtual server operates as if it is running as a physical server</td><td>Each virtual network operates as if it is running as a physical network</td></tr>\n</tbody></table></div>\n<p>Figura: a la izquierda, una <i>Blue virtual machine</i> y una <i>Red virtual machine</i> sobre un mismo <i>Physical server</i>; a la derecha, una <i>Blue network</i> y una <i>Red network</i> sobre una misma <i>Physical network</i> (<i>Top of rack switches</i> y <i>Servers</i>), separadas por la línea <i>Virtualization</i>. La virtualización de red hace con las redes lo mismo que la de servidores hace con las máquinas.</p>\n<h4>Administrar las MAC addresses (p54, transcripción de la ventana Virtual Switch Manager)</h4>\n<ul>\n<li>Panel izquierdo, <i>Virtual Switches</i>: <i>New virtual network switch</i>; <i>Switch for External Adapter</i> (Qualcomm Atheros AR8131 PCI-E…); <i>Private Network</i> (Private virtual switch); <i>Internal Network</i> (Internal only). <i>Global Network Settings</i>: <b>MAC Address Range</b>.</li>\n<li>Panel derecho: <i>“You can define the range of media access control (MAC) addresses that can be assigned dynamically to virtual network adapters.”</i> <b>Minimum</b> 00-15-5D-0F-AB-00, <b>Maximum</b> 00-15-5D-0F-AB-FF.</li>\n<li>Aviso: <i>“Changing this setting does not affect network adapters that have already been configured. To apply a new setting to an existing network adapter, recreate the network adapter by removing it and adding it again.”</i></li>\n</ul>\n<div class=\"ej\"><b>Ejemplo</b><p>TP8, Ejercicio 1, Tarea 4: en el Virtual Switch Manager se configura el rango Minimum 00-15-5D-0F-AB-A0 / Maximum 00-15-5D-0F-AB-EF (más angosto que el de la captura). Como el cambio no afecta adaptadores ya configurados, conviene hacerlo antes de crear las VM (el TP lo pone antes del Ejercicio 2).</p></div>\n<h4>Configurar un adaptador de red virtual (p55, transcripción)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Propiedades del adaptador de red</th><th>Características avanzadas</th><th>Aceleración de hardware (adaptadores de red sintéticos)</th></tr></thead><tbody>\n<tr><td>Switch Virtual · ID de VLAN · Administración de ancho de banda</td><td>Asignación de MAC Address · DHCP Guard · Router Guard · Port Mirroring · NIC Teaming</td><td>Cola de Máquina Virtual · IPSEC · SR-IOV</td></tr>\n</tbody></table></div>\n<div class=\"agregado\"><b>Agregado</b><p>DHCP Guard descarta los mensajes de servidor DHCP que salgan de la VM (evita un DHCP no autorizado dentro de una VM, el problema de “prevenir servidores no autorizados” de M4); Router Guard hace lo mismo con los anuncios de router. La diapositiva sólo los nombra.</p></div>\n"
  }
 ],
 "conexiones": "<ul>\n<li><b>Con el TP8 (Hyper-V)</b>: instalación del rol con Add Roles and Features (“Do not create a virtual switch”, “Use the Default stores locations”, reinicio automático) → s14. Virtual Switch Manager para “Red externa”, “Red privada” (Private network) y “Red interna” (Internal network) → s22; rango MAC 00-15-5D-0F-AB-A0 a 00-15-5D-0F-AB-EF → s23. <code>Disco1.vhd</code> dinámico de 127 GB por consola y <code>Import-Module Hyper-V</code> + <code>New-VHD \"C:\\MaquinasVirtuales\\MaquinaVirtual2\\Disco2.vhdx\" -sizeBytes 10GB</code> → s19. VM por consola (1024 MB, Dynamic Memory) y <code>New-VM -Name MaquinaVirtual2 -MemoryStartupBytes 1024MB -VHDPath \"C:\\MaquinasVirtuales\\MaquinaVirtual2\\Disco2.vhdx\" -SwitchName \"Red Privada\"</code> → s15. Automatic Start Action: Nothing / Automatic Stop Action: Shut down the guest operating system → s17. Instantánea y revertir → s21.</li>\n<li><b>Inconsistencias del TP8</b> (del inventario): el switch se crea como “Red privada” y se usa como <code>\"Red Privada\"</code> (usá el nombre exacto que creaste); la Tarea 3 dice “red virtual privada” para la red interna (es Internal network). <i>Agregado:</i> el Ejercicio 3 pone el DVD en “SCSI Controller” y el booteo en “Firmware”, que son de una VM de Generación 2, y esa generación no acepta <code>.vhd</code>; con una VM de Generación 1 el DVD va en el controlador IDE y el orden de booteo en “BIOS”. Hyper-V dentro de VirtualBox requiere virtualización anidada.</li>\n<li><b>Con el TP1</b>: VirtualBox es un hipervisor tipo 2 y un ejemplo de virtualización completa (s4, s7). El TP pide explicar la diferencia entre un VDI “dinámicamente reservado” y uno de tamaño fijo: es la misma que entre los VHD de expansión dinámica y de tamaño fijo (s19). <i>Agregado:</i> la “Red interna” <code>intnet</code> de VirtualBox comunica sólo VM entre sí, como el switch <b>privado</b> de Hyper-V, no como el interno: mismo nombre, otro comportamiento.</li>\n<li><b>Con M1</b>: “Microsoft Hyper-V 2012” figura entre las ediciones (M1 p12); la imagen montada y las plantillas de máquinas virtuales son medios de instalación (M1 p28–29); Azure es el escenario de nube frente a on-premises (M1 p5–7).</li>\n<li><b>Con M5</b>: RAID y SAN son, según M8 p19 y p30, virtualización de recursos/almacenamiento. El servicio de integración Backup usa shadow copies (M5). Los distractores de “tipos de VHD” se arman con conceptos de M5 (discos dinámicos, Storage Spaces Mirror/Thin).</li>\n<li><b>Con M7</b>: las VPN aparecen como ejemplo de virtualización de recursos (M8 p19).</li>\n</ul>",
 "fidelidad": {
  "fuentes": "aaso_mod_8_2026_.pdf, diapositivas p2–55 (p1 portada y p56 “FIN MÓDULO 8” excluidas). Texto extraído para p2–7, 9–10, 12–20, 22–33, 35, 37–41, 44–47, 49–50, 52. Transcriptas desde imagen (renderizadas a 90 dpi y leídas): p11, p21, p34, p36, p42, p43, p48, p51, p53, p54, p55; también la figura de p8. TP8 (Trabajo Practico 8 - Virtualizacion.pdf) y TP1 para ejemplos y conexiones. Inconsistencias del TP8 tomadas del inventario (01-inventario.md). Ampliación para el recuperatorio: consulta de corrección del Primer Parcial (P4 hipervisor tipo 1 y P5 switch virtual, con las opciones reales y el porqué del profesor) y consulta general de diciembre de 2026 (#2 imagen montada, M1 p28).",
  "agregado": "s4: por qué Hyper-V es tipo 1 aunque se instale como rol, y la nota sobre la clasificación de KVM. s10: lectura de la figura de Live Migration (viaja la memoria, no el disco). s11: nombre actual Microsoft Azure. s14: Data Execution Prevention como nombre oficial de “Data Execution Protection”. s16: “Hearbeat” → Heartbeat. s18: Measur-VM (cátedra, p46) → Measure-VM. s19: descripción de los tipos de VHD (dinámico, fijo, pass-through), que New-VHD sin tipo crea uno dinámico, y la respuesta a “qué espacio ocupan” del TP8. s20: mecanismo del differencing disk. s21: checkpoints y .avhdx. s22: columnas deducidas de la tabla de switches. s23: qué hacen DHCP Guard y Router Guard. Conexiones: Generación 1 vs 2 y virtualización anidada en el TP8; la “Red interna” de VirtualBox se comporta como el switch privado de Hyper-V. Recuperatorio: sección m8-sp con citas textuales del profesor; dos cajas de contradicción (el “siempre” de la imagen montada frente a WDS/PXE, plantillas y differencing disks del propio material; el “switch de enrutamiento” inexistente en p52); 30 preguntas nuevas en formato del parcial (15 con una correcta, 9 con dos y 6 con tres), escritas a partir del material y de las consultas.",
  "huecos": "Ninguna imagen ilegible. La cátedra no enumera ventajas/desventajas para la virtualización asistida por hardware ni para los “otros tipos” (salvo App-V y la eliminación de conflictos en aplicaciones); se dice así, sin completar. La numeración de “¿Por qué virtualizar?” repite el 4 (son 8 ítems numerados 1–7)."
 },
 "auditoria": [
  {
   "tema": "Objetivo: Conceptos Básicos de Virtualización",
   "seccion": "m8-s3",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Motivaciones para Implementar Virtualización",
   "seccion": "m8-s5",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Tipos de Virtualización",
   "seccion": "m8-s7",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Tecnologías de Virtualización",
   "seccion": "m8-s4",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Rendimiento",
   "seccion": "m8-s9",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Implementación de Virtualización en Plataforma Microsoft",
   "seccion": "m8-s14",
   "estado": "cubierto"
  },
  {
   "tema": "Título p3: Virtualización – Definición",
   "seccion": "m8-s1",
   "estado": "cubierto"
  },
  {
   "tema": "Título p4–6: Virtualización – Evolución",
   "seccion": "m8-s2",
   "estado": "cubierto"
  },
  {
   "tema": "Título p7–8: Virtualización – Conceptos Básicos",
   "seccion": "m8-s3",
   "estado": "cubierto"
  },
  {
   "tema": "Título p9: Virtualización – Hypervisor",
   "seccion": "m8-s3",
   "estado": "cubierto"
  },
  {
   "tema": "Título p10–11: Virtualización – Tipos de Hypervisor (texto + diagrama)",
   "seccion": "m8-s4",
   "estado": "cubierto"
  },
  {
   "tema": "Título p12–16: Virtualización – ¿Por qué Virtualizar?",
   "seccion": "m8-s5",
   "estado": "cubierto"
  },
  {
   "tema": "Título p17: Virtualización – Beneficios de la Virtualización",
   "seccion": "m8-s5",
   "estado": "cubierto"
  },
  {
   "tema": "Título p18–19: Virtualización – Tipos de Virtualización (plataforma / recursos)",
   "seccion": "m8-s6",
   "estado": "cubierto"
  },
  {
   "tema": "Título p20: Virtualización – Tipos de Virtualización de Plataforma",
   "seccion": "m8-s7",
   "estado": "cubierto"
  },
  {
   "tema": "Título p21: Virtualización – Tipos de Virtualización: Gráfico",
   "seccion": "m8-s7",
   "estado": "cubierto"
  },
  {
   "tema": "Título p22: Virtualización – 1. Emulación",
   "seccion": "m8-s7",
   "estado": "cubierto"
  },
  {
   "tema": "Título p23–24: Virtualización – 2. Virtualización Nativa o Completa",
   "seccion": "m8-s7",
   "estado": "cubierto"
  },
  {
   "tema": "Título p25–26: Virtualización – 3. Virtualización Asistida por Hardware",
   "seccion": "m8-s7",
   "estado": "cubierto"
  },
  {
   "tema": "Título p27: Virtualización – 4. Paravirtualización",
   "seccion": "m8-s7",
   "estado": "cubierto"
  },
  {
   "tema": "Título p28–29: Virtualización – 5. Virtualización a Nivel Sistema Operativo",
   "seccion": "m8-s7",
   "estado": "cubierto"
  },
  {
   "tema": "Título p30–32: Virtualización – 6. Otros Tipos",
   "seccion": "m8-s8",
   "estado": "cubierto"
  },
  {
   "tema": "Título p33–34: Rendimiento y Alta Disponibilidad – 1. Cluster de Virtualización",
   "seccion": "m8-s9",
   "estado": "cubierto"
  },
  {
   "tema": "Título p35–36: Rendimiento y Alta Disponibilidad – 2. Live Migration",
   "seccion": "m8-s10",
   "estado": "cubierto"
  },
  {
   "tema": "Título p37: Windows Azure",
   "seccion": "m8-s11",
   "estado": "cubierto"
  },
  {
   "tema": "Título p38: Virtualización de Escritorio",
   "seccion": "m8-s12",
   "estado": "cubierto"
  },
  {
   "tema": "Título p39: Virtualización de Aplicaciones Microsoft",
   "seccion": "m8-s13",
   "estado": "cubierto"
  },
  {
   "tema": "Título p40: Implementar Hyper-V",
   "seccion": "m8-s14",
   "estado": "cubierto"
  },
  {
   "tema": "Título p41: Dimensionamiento de Servidor de Virtualización",
   "seccion": "m8-s14",
   "estado": "cubierto"
  },
  {
   "tema": "Título p42: Hardware Virtual de una Máquina Virtual",
   "seccion": "m8-s15",
   "estado": "cubierto"
  },
  {
   "tema": "Título p43: Facilidad de Ajustes Dinámicos de Memoria RAM",
   "seccion": "m8-s15",
   "estado": "cubierto"
  },
  {
   "tema": "Título p44: Servicios de Integración de Máquinas Virtuales",
   "seccion": "m8-s16",
   "estado": "cubierto"
  },
  {
   "tema": "Título p45: Configurar Acciones de Start y Stop para las Máquinas Virtuales",
   "seccion": "m8-s17",
   "estado": "cubierto"
  },
  {
   "tema": "Título p46: Métricas del Uso de Recursos con Hyper-V",
   "seccion": "m8-s18",
   "estado": "cubierto"
  },
  {
   "tema": "Título p47: Administrar el Almacenamiento de la Máquina Virtual – ¿Qué es un VHD?",
   "seccion": "m8-s19",
   "estado": "cubierto"
  },
  {
   "tema": "Título p48: Administrar el Almacenamiento de la Máquina Virtual – Tipos de VHD",
   "seccion": "m8-s19",
   "estado": "cubierto"
  },
  {
   "tema": "Título p49: Administrar el Almacenamiento de la Máquina Virtual – Mantenimiento",
   "seccion": "m8-s20",
   "estado": "cubierto"
  },
  {
   "tema": "Título p50: Administrar el Almacenamiento de la Máquina Virtual – Differencing VHDs",
   "seccion": "m8-s20",
   "estado": "cubierto"
  },
  {
   "tema": "Título p51: Administrar el Almacenamiento de la Máquina Virtual – Uso de snapshots",
   "seccion": "m8-s21",
   "estado": "cubierto"
  },
  {
   "tema": "Título p52: Administrar Redes Virtuales",
   "seccion": "m8-s22",
   "estado": "cubierto"
  },
  {
   "tema": "Título p53: Virtualización de Redes con Hyper-V",
   "seccion": "m8-s23",
   "estado": "cubierto"
  },
  {
   "tema": "Título p54: Administrar las MAC Addresses",
   "seccion": "m8-s23",
   "estado": "cubierto"
  },
  {
   "tema": "Título p55: Configurar un Adaptador de Red Virtual",
   "seccion": "m8-s23",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: P4 hipervisor tipo 1 (se ejecuta directamente sobre el hardware)",
   "seccion": "m8-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: P5 switch virtual que comunica VM y servidor sin red externa (interno)",
   "seccion": "m8-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: imagen montada como fuente de instalación de VMs (consulta general #2)",
   "seccion": "m8-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: las preguntas son casos concretos, no hipótesis (consulta general #2)",
   "seccion": "m8-sp",
   "estado": "cubierto"
  }
 ],
 "glosario": [
  {
   "termino": "Anfitrión (host)",
   "def": "SO que ejecuta el software de virtualización y controla el hardware real.",
   "seccion": "m8-s3"
  },
  {
   "termino": "Invitado (guest)",
   "def": "SO virtualizado; puede haber varios en un mismo anfitrión y corren dentro de una VM.",
   "seccion": "m8-s3"
  },
  {
   "termino": "Hipervisor / VMM",
   "def": "Software de virtualización (Virtual Machine Manager); corre como parte del SO anfitrión o es el anfitrión.",
   "seccion": "m8-s3"
  },
  {
   "termino": "Hipervisor tipo 1",
   "def": "Nativo o bare-metal: corre directo sobre el hardware. Ej.: Hyper-V, ESX/ESXi, Xen, KVM, Proxmox.",
   "seccion": "m8-s4"
  },
  {
   "termino": "Hipervisor tipo 2",
   "def": "Hosted: capa de software sobre el SO anfitrión. Ej.: VirtualBox, VMware Workstation, QEMU, Virtual PC.",
   "seccion": "m8-s4"
  },
  {
   "termino": "Dominio de Control / Dominios Lógicos",
   "def": "En el tipo 1: el SO que corre sobre el hypervisor / los invitados.",
   "seccion": "m8-s4"
  },
  {
   "termino": "Emulación",
   "def": "Simula un hardware completo; admite invitados de otra arquitectura de CPU. Bajo rendimiento.",
   "seccion": "m8-s7"
  },
  {
   "termino": "Virtualización completa",
   "def": "Invitado sin modificar sobre el mismo tipo de CPU; no emula otras arquitecturas.",
   "seccion": "m8-s7"
  },
  {
   "termino": "HVM",
   "def": "Nombre neutral de las extensiones x86 de virtualización asistida por hardware (Intel VT-x / AMD-V); hay que activarlas en BIOS.",
   "seccion": "m8-s7"
  },
  {
   "termino": "Hypercalls",
   "def": "Llamadas del SO invitado modificado al hipervisor en la paravirtualización.",
   "seccion": "m8-s7"
  },
  {
   "termino": "Virtualización a nivel de SO",
   "def": "Mismo kernel que el anfitrión, sin hipervisor (virtualización ligera). Ej.: Docker, jails, LXC.",
   "seccion": "m8-s7"
  },
  {
   "termino": "Virtualización de recursos",
   "def": "Simula recursos (almacenamiento, espacios de nombres, red): RAID, LVM, SAN, VPN, clusters.",
   "seccion": "m8-s6"
  },
  {
   "termino": "VDI",
   "def": "Virtual Desktop Infrastructure: el escritorio como servicio, VM de escritorio en un cluster centralizado. Término de VMware.",
   "seccion": "m8-s8"
  },
  {
   "termino": "Virtualización de la presentación",
   "def": "Escritorio Remoto basado en sesiones: los usuarios se logean sobre el servidor.",
   "seccion": "m8-s12"
  },
  {
   "termino": "App-V",
   "def": "Virtualización de aplicaciones de Microsoft: se despliegan desde el servidor cuando se necesitan; aislamiento, streaming, portabilidad.",
   "seccion": "m8-s13"
  },
  {
   "termino": "Live Migration",
   "def": "Mover una VM en tiempo real a otro servidor físico sin interrumpir a los clientes; requiere almacenamiento compartido (SAN o NAS).",
   "seccion": "m8-s10"
  },
  {
   "termino": "Servicios de integración",
   "def": "Virtual Machine Integration Services: shutdown, sincronización de reloj, intercambio de datos, heartbeat, backup.",
   "seccion": "m8-s16"
  },
  {
   "termino": "VHD / VHDX",
   "def": "Archivo que representa un disco rígido; VHD hasta 2 TB, VHDX hasta 64 TB y más robusto.",
   "seccion": "m8-s19"
  },
  {
   "termino": "Differencing disk",
   "def": "Disco que se enlaza a un parent no modificable; ahorra espacio a costa de performance.",
   "seccion": "m8-s20"
  },
  {
   "termino": "Snapshot",
   "def": "Copia en un punto del tiempo de la VM; guarda sólo cambios (.avhd) y no afecta la VM en ejecución.",
   "seccion": "m8-s21"
  },
  {
   "termino": "Switch externo",
   "def": "Mapea la red virtual con un adaptador de red (o equipo de adaptadores) físico.",
   "seccion": "m8-s22"
  },
  {
   "termino": "Switch interno",
   "def": "Comunica VM entre sí y VM con el servidor de virtualización.",
   "seccion": "m8-s22"
  },
  {
   "termino": "Switch privado",
   "def": "Comunica sólo VM entre sí; no con el servidor de virtualización.",
   "seccion": "m8-s22"
  },
  {
   "termino": "MAC Address Range",
   "def": "Rango de MAC que Hyper-V asigna dinámicamente a los adaptadores virtuales; se define en el Virtual Switch Manager.",
   "seccion": "m8-s23"
  },
  {
   "termino": "Imagen montada",
   "def": "Archivo de imagen (ISO) usado como medio de instalación; con la virtualización se monta y se instala desde allí la VM. Según la cátedra no tiene desventajas (M1 p28).",
   "seccion": "m8-sp"
  },
  {
   "termino": "Switch de enrutamiento",
   "def": "Distractor del Primer Parcial: no es un tipo de switch virtual de Hyper-V. Los tipos son externo, interno y privado (p52).",
   "seccion": "m8-sp"
  }
 ],
 "quiz": [
  {
   "id": "m8-q01",
   "seccion": "m8-s1",
   "tema": "Definición",
   "pide": "verdaderas",
   "sobre": "la definición de virtualización que da la cátedra",
   "opciones": [
    {
     "t": "Es una combinación de hardware y software que permite a un recurso físico funcionar como múltiples recursos lógicos.",
     "v": true
    },
    {
     "t": "También puede definirse como la abstracción o la multiplexación de un recurso físico.",
     "v": true
    },
    {
     "t": "Todas sus tecnologías tienen como factor común exponer al invitado los detalles técnicos del hardware real.",
     "v": false
    },
    {
     "t": "Crea una interfaz externa que esconde una implementación subyacente.",
     "v": true
    },
    {
     "t": "Es una técnica sólo de software que permite que varios recursos físicos funcionen como un único recurso lógico.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas la definición textual de p3 (combinación de hardware y software, un recurso físico como múltiples lógicos), la segunda definición (abstracción o multiplexación) y la que habla de la interfaz externa que esconde la implementación subyacente. Es falsa la del factor común: lo que comparten todas las tecnologías es OCULTAR los detalles técnicos por encapsulación, no exponerlos. También es falsa la que dice “sólo de software” y “varios físicos como uno lógico”: invierte el sentido (es uno físico como varios lógicos) y quita el hardware de la combinación."
  },
  {
   "id": "m8-q02",
   "seccion": "m8-s2",
   "tema": "Evolución",
   "pide": "falsas",
   "sobre": "la evolución histórica de la virtualización",
   "opciones": [
    {
     "t": "El término se acuñó en los años 60 y también se lo conoció como “pseudo máquina”.",
     "v": true
    },
    {
     "t": "En los ’80 la idea se volvió muy popular gracias al hardware barato, las PCs y los SO multiusuario.",
     "v": false
    },
    {
     "t": "En los ’70 IBM desarrolló sistemas con soporte de virtualización, como el IBM System/360 y el VM/370.",
     "v": true
    },
    {
     "t": "Intel introdujo VT-x (Pacifica) en 2005 y AMD introdujo AMD-V (Vanderpool) en 2006.",
     "v": false
    },
    {
     "t": "En 2008 Microsoft lanzó la versión final de Hyper-V y VMware convirtió ESXi en freeware.",
     "v": true
    }
   ],
   "explicacion": "La afirmación sobre los ’80 es falsa: la diapositiva dice que en esa década la idea “no pareció tan buena” justamente por el hardware barato, las PCs y los SO multiusuario; fue popular en los ’60 y ’70 y volvió a fines de los ’90. La de los codenames es falsa porque están cruzados: Vanderpool es Intel VT-x (2005) y Pacifica es AMD-V (2006). Son verdaderas la del término de los años 60 (“pseudo máquina”), la de IBM System/360 y VM/370 en los ’70, y la de 2008 (Hyper-V final y ESXi freeware)."
  },
  {
   "id": "m8-q03",
   "seccion": "m8-s3",
   "tema": "Conceptos básicos",
   "pide": "verdaderas",
   "sobre": "los conceptos básicos de la virtualización",
   "opciones": [
    {
     "t": "El anfitrión (host) es el SO que ejecuta el software de virtualización y controla el hardware real.",
     "v": true
    },
    {
     "t": "El invitado (guest) es el SO que controla el hardware real, y puede haber uno solo por anfitrión.",
     "v": false
    },
    {
     "t": "Al software de virtualización se lo denomina hipervisor o Virtual Machine Manager (VMM).",
     "v": true
    },
    {
     "t": "El hipervisor siempre corre como una aplicación más sobre el SO anfitrión; nunca es el anfitrión.",
     "v": false
    },
    {
     "t": "Una instancia del hardware virtualizado es una máquina virtual (VM), y los SO invitados corren dentro de ella.",
     "v": true
    }
   ],
   "explicacion": "Son verdaderas la definición de anfitrión (ejecuta el software de virtualización y controla el hardware real), la de hipervisor o VMM y la de máquina virtual (p7–8). Es falsa la del invitado: el que controla el hardware real es el anfitrión, y la diapositiva dice que puede haber VARIOS invitados en un mismo anfitrión. Es falsa la del “siempre como aplicación”: p7 dice que el hipervisor se ejecuta como parte del SO anfitrión O ES el anfitrión, que es justamente el caso del tipo 1."
  },
  {
   "id": "m8-q04",
   "seccion": "m8-s4",
   "tema": "Tipos de hipervisor",
   "pide": "verdaderas",
   "sobre": "los tipos de hipervisor",
   "opciones": [
    {
     "t": "El tipo 1, también llamado nativo o bare-metal, se ejecuta directamente sobre el hardware y gestiona los SO invitados.",
     "v": true
    },
    {
     "t": "En el tipo 2 (hosted), el hipervisor es una capa de software que se ejecuta sobre el SO anfitrión.",
     "v": true
    },
    {
     "t": "En el tipo 1, al SO que corre sobre el hipervisor se lo llama Dominio Lógico, y a los invitados, Dominios de Control.",
     "v": false
    },
    {
     "t": "En el tipo 2 el hipervisor corre directamente sobre el hardware, aunque los invitados necesitan un SO anfitrión.",
     "v": false
    },
    {
     "t": "En el tipo 1, los SO invitados reciben el nombre de Dominios Lógicos.",
     "v": true
    }
   ],
   "explicacion": "Son verdaderas la definición del tipo 1 (nativo o bare-metal, directamente sobre el hardware), la del tipo 2 (capa de software sobre el SO anfitrión) y la que dice que en el tipo 1 los invitados son Dominios Lógicos (p10). La de los dominios es falsa porque los nombres están invertidos: el SO que corre sobre el hypervisor es el Dominio de Control y los invitados son los Dominios Lógicos. La del tipo 2 “directamente sobre el hardware” es falsa: eso describe al tipo 1; en el tipo 2 entre el hardware real y el software de virtualización está el SO anfitrión."
  },
  {
   "id": "m8-q05",
   "seccion": "m8-s4",
   "tema": "Ejemplos de hipervisores",
   "pide": "verdaderas",
   "sobre": "los ejemplos de hipervisores que da la cátedra",
   "opciones": [
    {
     "t": "Microsoft Hyper-V y VMware ESX/ESXi figuran, los dos, como ejemplos de hipervisores de tipo 1.",
     "v": true
    },
    {
     "t": "Microsoft Virtual PC y Microsoft Hyper-V figuran como hipervisores de tipo 1.",
     "v": false
    },
    {
     "t": "VirtualBox, QEMU y VMware Workstation figuran como hipervisores de tipo 2.",
     "v": true
    },
    {
     "t": "Proxmox y Citrix XenServer figuran como hipervisores de tipo 2.",
     "v": false
    }
   ],
   "explicacion": "Según p10, tipo 1: Xen, Citrix XenServer, KVM, VMware ESX/ESXi, Microsoft Hyper-V y Proxmox; tipo 2: VMware Workstation, VMware Server, VirtualBox, QEMU y Microsoft Virtual PC. Por eso es verdadera la de Hyper-V con ESX/ESXi y la de VirtualBox, QEMU y Workstation. La de Virtual PC con Hyper-V es falsa porque mezcla un producto de cada tipo del mismo fabricante: Virtual PC es tipo 2. La de Proxmox y XenServer es falsa: los dos son tipo 1."
  },
  {
   "id": "m8-q06",
   "seccion": "m8-s4",
   "tema": "Diagrama de hipervisores",
   "pide": "falsas",
   "sobre": "el diagrama en capas de los hipervisores tipo 1 y tipo 2",
   "opciones": [
    {
     "t": "En el tipo 1, sobre el hardware real está el hipervisor y, sobre él, cada VM con su hardware, su SO y sus aplicaciones.",
     "v": true
    },
    {
     "t": "En el tipo 1, entre el hardware real y el hipervisor hay un sistema operativo anfitrión.",
     "v": false
    },
    {
     "t": "En el tipo 2, entre el hardware real y el software de virtualización hay un sistema operativo anfitrión.",
     "v": true
    },
    {
     "t": "En el tipo 2, cada VM tiene un hardware virtual sobre el que corren el SO huésped y sus aplicaciones.",
     "v": true
    },
    {
     "t": "En el tipo 2, el software de virtualización está debajo del SO anfitrión, directamente sobre el hardware.",
     "v": false
    }
   ],
   "explicacion": "Son falsas las dos que mueven el SO anfitrión de lugar. En el tipo 1 no hay SO anfitrión entre el hardware real y el hipervisor: la pila de p11 es Hardware real → Hipervisor → VMs. En el tipo 2 el software de virtualización está ENCIMA del SO anfitrión, no debajo: Hardware real → Sistema Operativo (anfitrión) → Software de virtualización → VMs con Hardware virtual, SO huésped y Aplicaciones. Las otras tres describen correctamente esas dos pilas."
  },
  {
   "id": "m8-q07",
   "seccion": "m8-s4",
   "tema": "Hyper-V como hipervisor",
   "pide": "verdaderas",
   "sobre": "Hyper-V como hipervisor",
   "opciones": [
    {
     "t": "Según la cátedra, Microsoft Hyper-V es un hipervisor de tipo 1.",
     "v": true
    },
    {
     "t": "Tiene una capa Hypervisor con acceso directo al hardware del servidor.",
     "v": true
    },
    {
     "t": "Como se instala como un rol de Windows Server, es un hipervisor de tipo 2.",
     "v": false
    },
    {
     "t": "Es tipo 1, pero sólo es compatible con Hyper-V Server 2012, no con Windows Server 2012.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas la clasificación de p10 (Hyper-V entre los ejemplos de tipo 1) y la de p40 (tiene una capa Hypervisor con acceso directo al hardware). Es falsa la que lo hace tipo 2 por ser un rol: que se agregue como rol de Windows Server no lo pone sobre el SO; la capa hypervisor corre directo sobre el hardware. Es falsa la de compatibilidad porque inventa una restricción: p40 dice que es compatible con Windows Server 2012 Y con Microsoft Hyper-V Server 2012."
  },
  {
   "id": "m8-q08",
   "seccion": "m8-s5",
   "tema": "Motivos para virtualizar",
   "pide": "verdaderas",
   "sobre": "los motivos para virtualizar",
   "opciones": [
    {
     "t": "El aislamiento facilita la meta de “un servicio, una máquina” sobre el mismo equipo físico.",
     "v": true
    },
    {
     "t": "Las snapshots permiten que una VM cambie entre estados restaurándolas en cuestión de segundos.",
     "v": true
    },
    {
     "t": "La consolidación aprovecha más el hardware, pero implica mayor consumo eléctrico y de aire acondicionado.",
     "v": false
    },
    {
     "t": "Permite seguir ejecutando software heredado de sistemas antiguos, virtualizado en sistemas modernos.",
     "v": true
    },
    {
     "t": "El Green Computing busca un menor consumo de energía, pero no influye en el calor generado en los datacenters.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas la del aislamiento y “un servicio, una máquina” (p12), la de las snapshots que se restauran en segundos (p13, mejoras operacionales) y la del software heredado (p16). La de la consolidación es falsa por la segunda mitad: p14 dice que menos servidores implican MENORES gastos de instalaciones, consumo eléctrico y aire acondicionado. La de Green Computing es falsa por la segunda mitad: p16 dice que favorece el menor consumo de energía Y la menor generación de calor en los datacenters."
  },
  {
   "id": "m8-q09",
   "seccion": "m8-s6",
   "tema": "Plataforma vs recursos",
   "pide": "falsas",
   "sobre": "la virtualización de plataforma y la de recursos",
   "opciones": [
    {
     "t": "La de plataforma crea una máquina virtual utilizando una combinación de hardware y software.",
     "v": true
    },
    {
     "t": "En la de plataforma, el invitado suele ser un SO completo, instalado como en una máquina real.",
     "v": true
    },
    {
     "t": "La de recursos crea una máquina virtual completa en la que se instala un SO invitado.",
     "v": false
    },
    {
     "t": "Los discos RAID, los gestores de volúmenes como LVM, las SAN y las VPN son virtualización de recursos.",
     "v": true
    },
    {
     "t": "Los sistemas multiprocesador y los clusters son ejemplos de virtualización de plataforma.",
     "v": false
    }
   ],
   "explicacion": "Es falsa la que dice que la virtualización de recursos crea una máquina virtual completa con un SO invitado: eso es la de plataforma (p18); la de recursos simula recursos como volúmenes de almacenamiento, espacios de nombres y recursos de red (p19). También es falsa la de multiprocesador y clusters: p19 los pone entre los ejemplos de virtualización de RECURSOS, junto con grid y cloud computing. Las otras tres son textuales de p18 y p19."
  },
  {
   "id": "m8-q10",
   "seccion": "m8-s7",
   "tema": "Emulación",
   "pide": "verdaderas",
   "sobre": "la emulación como tipo de virtualización de plataforma",
   "opciones": [
    {
     "t": "La máquina virtual simula un hardware completo.",
     "v": true
    },
    {
     "t": "Admite SO invitados para arquitecturas de CPU completamente diferentes a la del anfitrión.",
     "v": true
    },
    {
     "t": "Su ventaja es el alto rendimiento, porque no necesita emular todo el entorno.",
     "v": false
    },
    {
     "t": "Bochs, PearPC, QEMU sin aceleración y MAME son ejemplos de emulación.",
     "v": true
    },
    {
     "t": "Ejecuta programas en otra plataforma, pero sólo si el SO invitado fue modificado.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas las tres primeras características textuales de p22: simula un hardware completo, admite invitados de arquitecturas de CPU completamente diferentes y los ejemplos Bochs, PearPC, QEMU sin aceleración y MAME. Es falsa la del alto rendimiento: eso es de la virtualización completa (p23); la desventaja de la emulación es justamente el bajo rendimiento y el alto coste de computación. Es falsa la del SO modificado: esa exigencia es de la paravirtualización, no de la emulación."
  },
  {
   "id": "m8-q11",
   "seccion": "m8-s7",
   "tema": "Virtualización completa",
   "pide": "verdaderas",
   "sobre": "la virtualización nativa o completa",
   "opciones": [
    {
     "t": "Permite que un SO invitado sin modificar corra aislado sobre el mismo tipo de CPU que el anfitrión.",
     "v": true
    },
    {
     "t": "Permite correr invitados de arquitecturas distintas a la del anfitrión, con mejor rendimiento que la emulación.",
     "v": false
    },
    {
     "t": "Se pueden utilizar hipervisores de tipo 1 y de tipo 2.",
     "v": true
    },
    {
     "t": "Exige un SO invitado modificado que haga hypercalls al hipervisor.",
     "v": false
    },
    {
     "t": "Logra alto rendimiento porque el anfitrión y el invitado corren sobre CPUs separadas.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas la definición de p23 (invitado sin modificar, aislado, mismo tipo de CPU) y la de p24 (se pueden usar hipervisores tipo 1 y tipo 2). Es falsa la de arquitecturas distintas: la desventaja de la completa es que NO se pueden emular otras arquitecturas; eso lo hace la emulación. Es falsa la de hypercalls: invitado modificado e hypercalls son de la paravirtualización. Es falsa la de CPUs separadas: p23 dice que anfitrión e invitado se ejecutan sobre la MISMA CPU, y el alto rendimiento viene de no tener que emular todo el entorno."
  },
  {
   "id": "m8-q12",
   "seccion": "m8-s7",
   "tema": "Asistida por hardware",
   "pide": "falsas",
   "sobre": "la virtualización asistida por hardware",
   "opciones": [
    {
     "t": "Es un caso especial de la virtualización completa en el que se cuenta con ayuda del procesador.",
     "v": true
    },
    {
     "t": "Si el procesador incluye VT-x o AMD-V, queda activa por defecto y no hace falta tocar la BIOS.",
     "v": false
    },
    {
     "t": "A estas extensiones x86 se las llama, de forma neutral respecto del fabricante, HVM.",
     "v": true
    },
    {
     "t": "Es un caso especial de la paravirtualización, en el que el procesador reemplaza a las hypercalls.",
     "v": false
    },
    {
     "t": "Permite a los hipervisores un rendimiento mayor en modo de virtualización completa.",
     "v": true
    }
   ],
   "explicacion": "Es falsa la de la BIOS: p26 dice textualmente que aunque el procesador la incluya, hay que activarla en BIOS. Es falsa la que la hace caso especial de la paravirtualización: p25 dice que es un caso especial de la virtualización COMPLETA con ayuda del procesador; las hypercalls son propias de la paravirtualización, que justamente no necesita CPU con soporte. Son verdaderas la definición de p25, el nombre neutral HVM (Hardware Virtual Machine) y el mayor rendimiento en modo completa de p26."
  },
  {
   "id": "m8-q13",
   "seccion": "m8-s7",
   "tema": "Paravirtualización",
   "pide": "verdaderas",
   "sobre": "la paravirtualización",
   "opciones": [
    {
     "t": "La VM no necesariamente simula un hardware: ofrece una API especial para un SO invitado modificado.",
     "v": true
    },
    {
     "t": "Las llamadas del SO invitado al hipervisor se denominan hypercalls.",
     "v": true
    },
    {
     "t": "Su desventaja principal es que necesita una CPU con soporte para virtualización.",
     "v": false
    },
    {
     "t": "Ofrece mayor rendimiento que la virtualización nativa.",
     "v": true
    },
    {
     "t": "Permite usar invitados sin modificar, aunque con menor rendimiento que la nativa.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas la definición de p27 (API especial que sólo puede usar un SO invitado modificado), el nombre hypercalls y la ventaja de mayor rendimiento que la nativa. Es falsa la de la CPU con soporte: p27 dice lo contrario, que una ventaja es que NO se necesita CPU con soporte para virtualización (el ejemplo es Xen en CPU estándar). Es falsa la de invitados sin modificar: la desventaja es justamente que hay que modificar el SO invitado, y el rendimiento es mayor, no menor."
  },
  {
   "id": "m8-q14",
   "seccion": "m8-s7",
   "tema": "Nivel de SO",
   "pide": "verdaderas",
   "sobre": "la virtualización a nivel de sistema operativo",
   "opciones": [
    {
     "t": "El SO invitado ejecuta el mismo kernel que el anfitrión; de hecho son el mismo SO.",
     "v": true
    },
    {
     "t": "Se consigue instanciando la imagen del SO por medio de un hipervisor de tipo 1 muy liviano.",
     "v": false
    },
    {
     "t": "También se la conoce como virtualización ligera o virtual hosts.",
     "v": true
    },
    {
     "t": "Su ventaja es que permite virtualizar distintos SO con aislamiento completo.",
     "v": false
    },
    {
     "t": "Docker, FreeBSD jails, Solaris Containers, OpenVZ y LXC son ejemplos.",
     "v": true
    }
   ],
   "explicacion": "Son verdaderas la del mismo kernel (p28), los otros nombres virtualización ligera o virtual hosts (p29) y la lista de ejemplos (p28). Es falsa la del hipervisor: p28 dice que se consigue instanciando la imagen del SO y que NO existe un hypervisor; en el gráfico de p21 los Private server están directamente sobre el Operating System. Es falsa la de distintos SO con aislamiento completo: son exactamente sus dos desventajas, es muy difícil implementar un aislamiento completo y no se pueden virtualizar diferentes SO."
  },
  {
   "id": "m8-q15",
   "seccion": "m8-s7",
   "tema": "Comparación de tipos",
   "pide": "falsas",
   "sobre": "la comparación entre los tipos de virtualización de plataforma",
   "opciones": [
    {
     "t": "La emulación permite simular hardware que no está físicamente disponible, a costa de bajo rendimiento.",
     "v": true
    },
    {
     "t": "La virtualización completa permite emular otras arquitecturas, igual que la emulación, pero más rápido.",
     "v": false
    },
    {
     "t": "En el gráfico de la cátedra, la paravirtualización corre “Modified Guest OS” sobre el Hypervisor (VMM).",
     "v": true
    },
    {
     "t": "En el gráfico, la virtualización de SO ubica un Hypervisor (VMM) entre el hardware y los Private server.",
     "v": false
    },
    {
     "t": "Xen figura sólo como ejemplo de paravirtualización, y nunca como ejemplo de virtualización completa.",
     "v": false
    }
   ],
   "explicacion": "Es falsa la de la completa que emula otras arquitecturas: su desventaja (p24) es que no se pueden emular otras arquitecturas. Es falsa la del gráfico de virtualización de SO: en p21 los Private server están sobre un único Operating System, sin hipervisor. Es falsa la de Xen: aparece como paravirtualización (“Xen en CPU estándar”, p27) y también como completa (“Xen + Intel VT-x”, p24). Son verdaderas la ventaja/desventaja de la emulación (p22) y la descripción del gráfico de paravirtualización."
  },
  {
   "id": "m8-q16",
   "seccion": "m8-s8",
   "tema": "Otros tipos",
   "pide": "verdaderas",
   "sobre": "los “otros tipos” de virtualización",
   "opciones": [
    {
     "t": "Wine es virtualización de bibliotecas: un subconjunto de la API Win32 para correr aplicaciones Windows en Linux, FreeBSD o Solaris.",
     "v": true
    },
    {
     "t": "Wine es un ejemplo de virtualización de aplicaciones, igual que la Java Virtual Machine.",
     "v": false
    },
    {
     "t": "La virtualización de almacenamiento abarca arrays y pools de discos, como RAID, LVM o ZFS.",
     "v": true
    },
    {
     "t": "En la de aplicaciones, el entorno actúa como capa entre la aplicación y el SO y elimina conflictos.",
     "v": true
    },
    {
     "t": "En la virtualización de aplicaciones, la aplicación queda instalada en forma permanente en el SO del cliente.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas la de Wine como virtualización de bibliotecas (p30), la de almacenamiento con arrays y pools de discos (p30) y la del entorno que actúa como capa y elimina conflictos (p31). Es falsa la que pone a Wine en virtualización de aplicaciones: Wine es el ejemplo de bibliotecas; la JVM sí es de aplicaciones. Es falsa la de la instalación permanente: el entorno virtual aísla a la aplicación del SO, y en la versión de Microsoft (App-V, p39) las aplicaciones justamente NO se instalan permanentemente en los clientes."
  },
  {
   "id": "m8-q17",
   "seccion": "m8-s8",
   "tema": "VDI",
   "pide": "falsas",
   "sobre": "la virtualización de escritorio (VDI)",
   "opciones": [
    {
     "t": "VDI consiste básicamente en implementar el escritorio como servicio.",
     "v": true
    },
    {
     "t": "Es la infraestructura que permite hospedar un SO de escritorio dentro de una máquina virtual.",
     "v": true
    },
    {
     "t": "Las VM de escritorio se ejecutan en cada puesto cliente, de forma local y distribuida.",
     "v": false
    },
    {
     "t": "El término VDI fue acuñado por VMware Inc.",
     "v": true
    },
    {
     "t": "VMware (VMware View), Citrix, Microsoft, Oracle y Red Hat tienen soluciones VDI.",
     "v": true
    }
   ],
   "explicacion": "Es falsa la del puesto cliente: p32 dice que las VM se ejecutan en un cluster de servidores de forma centralizada y remota, no en cada puesto. Es la única falsa. Son verdaderas la definición como escritorio como servicio, la de hospedar un SO de escritorio dentro de una VM, la del término (lo acuñó VMware Inc.; Microsoft aparece sólo como una de las compañías con soluciones VDI) y la lista de compañías de p32."
  },
  {
   "id": "m8-q18",
   "seccion": "m8-s9",
   "tema": "Cluster de virtualización",
   "pide": "verdaderas",
   "sobre": "el cluster de virtualización",
   "opciones": [
    {
     "t": "Está compuesto por máquinas virtuales que se ejecutan en varios servidores físicos.",
     "v": true
    },
    {
     "t": "El software administrador de las VM corre en un servidor físico separado, desde donde las administra y monitorea.",
     "v": true
    },
    {
     "t": "Eventualmente, el software administrador puede ejecutarse en una VM sobre uno de los servidores del cluster.",
     "v": true
    },
    {
     "t": "Todas las VM del cluster se ejecutan sobre un único servidor físico de gran capacidad.",
     "v": false
    },
    {
     "t": "En la figura de la cátedra, el pool usa sólo los discos locales de cada servidor, sin SAN ni NFS.",
     "v": false
    }
   ],
   "explicacion": "Las tres primeras son la definición textual de p33: VM en varios servidores físicos, administrador en un servidor físico separado y, eventualmente, administrador dentro de una VM del cluster (lo que muestra la figura con Oracle VM Manager). Es falsa la del servidor único: contradice “varios Servidores Físicos”. Es falsa la de los discos locales: la figura de p34 muestra SAN, iSCSI or NFS repositories (4 GB Root Repository y Extended Storage Repositories), es decir, almacenamiento compartido."
  },
  {
   "id": "m8-q19",
   "seccion": "m8-s10",
   "tema": "Live Migration",
   "pide": "verdaderas",
   "sobre": "Live Migration",
   "opciones": [
    {
     "t": "Mueve en tiempo real una VM de un servidor físico a otro sin interrumpir el acceso de los clientes.",
     "v": true
    },
    {
     "t": "Mueve la VM entre servidores físicos, pero antes hay que apagarla para copiar su VHD.",
     "v": false
    },
    {
     "t": "Requiere que las VM compartan el almacenamiento (SAN o NAS).",
     "v": true
    },
    {
     "t": "Requiere que cada servidor físico tenga su propia copia local del VHD de la VM.",
     "v": false
    },
    {
     "t": "Es útil ante una inminente falla del host, como problemas de ventiladores o riesgo de inundación.",
     "v": true
    }
   ],
   "explicacion": "Son verdaderas la definición de p35 (en tiempo real, sin interrumpir el acceso de los clientes), el requisito de almacenamiento compartido SAN o NAS y el caso de inminente falla del host. Es falsa la de apagar la VM: contradice “en tiempo real” y “sin interrumpir”; en la figura de p36 lo que se sincroniza es la memoria (Memory Sync). Es falsa la de la copia local del VHD: el VHD está en un único Network Storage que ven los dos nodos, por eso no hace falta copiarlo."
  },
  {
   "id": "m8-q20",
   "seccion": "m8-s10",
   "tema": "Casos de Live Migration",
   "pide": "falsas",
   "sobre": "los casos en los que la cátedra dice que Live Migration es útil",
   "opciones": [
    {
     "t": "Mantenimiento de hardware: upgrade de firmware, de hardware o de kernel.",
     "v": true
    },
    {
     "t": "Optimización de recursos: mover VM a almacenamientos más cercanos para reducir la latencia de red.",
     "v": true
    },
    {
     "t": "Volver una VM al estado que tenía a una hora determinada, deshaciendo los cambios posteriores.",
     "v": false
    },
    {
     "t": "Mover VM hacia otro servidor físico para ahorrar energía o por mejor performance de procesadores.",
     "v": true
    },
    {
     "t": "Convertir el disco de una VM del formato VHD al formato VHDX sin necesidad de detenerla.",
     "v": false
    }
   ],
   "explicacion": "Son falsas las dos que no son casos de Live Migration. Volver al estado de una hora determinada es lo que hace una snapshot (p51), que restaura en el mismo host. Convertir de VHD a VHDX es una tarea de mantenimiento del almacenamiento (p49), no de migración. Los casos de p35 son tres: mantenimiento de hardware (firmware, hardware, kernel), inminente falla del host, y optimización de recursos (almacenamiento más cercano, ahorro de energía, performance de procesadores)."
  },
  {
   "id": "m8-q21",
   "seccion": "m8-s11",
   "tema": "Windows Azure",
   "pide": "verdaderas",
   "sobre": "Windows Azure",
   "opciones": [
    {
     "t": "Es una plataforma basada en la nube para hospedar máquinas virtuales y aplicaciones.",
     "v": true
    },
    {
     "t": "Se paga una capacidad fija contratada, independientemente de los recursos que se usen.",
     "v": false
    },
    {
     "t": "Permite incrementar y decrementar la capacidad automáticamente y en forma rápida.",
     "v": true
    },
    {
     "t": "Se puede usar para hospedar websites, aplicaciones en producción y para testear soluciones.",
     "v": true
    }
   ],
   "explicacion": "Son verdaderas la definición de p37 (plataforma en la nube para hospedar VM y aplicaciones), la capacidad que se incrementa y decrementa automáticamente y rápido, y los usos (websites, aplicaciones en producción, máquinas virtuales, testear soluciones). Es falsa la de la capacidad fija: la diapositiva dice que se paga ÚNICAMENTE por los recursos que se usan, y la escalabilidad automática contradice una capacidad fija contratada."
  },
  {
   "id": "m8-q22",
   "seccion": "m8-s12",
   "tema": "Escritorio vs presentación",
   "pide": "falsas",
   "sobre": "la virtualización de escritorio frente a la virtualización de la presentación",
   "opciones": [
    {
     "t": "En la virtualización de escritorio, cada usuario tiene su propia VM ejecutando un SO cliente.",
     "v": true
    },
    {
     "t": "En la virtualización de la presentación, el escritorio y las aplicaciones corren dentro de VMs.",
     "v": false
    },
    {
     "t": "En la de la presentación, los usuarios se logean sobre el servidor y ejecutan sesiones separadas.",
     "v": true
    },
    {
     "t": "La cátedra llama VDI a la virtualización de la presentación basada en sesiones.",
     "v": false
    },
    {
     "t": "La virtualización de la presentación corresponde a un Escritorio Remoto basado en sesiones.",
     "v": true
    }
   ],
   "explicacion": "Es falsa la que pone el escritorio y las aplicaciones de la presentación dentro de VMs: según la tabla de p38, eso es de la virtualización de escritorio; en la de la presentación corren sobre el servidor. Es falsa la del nombre VDI: VDI es la virtualización de escritorio; la de la presentación es el Escritorio Remoto basado en sesiones. Las otras tres son textuales de p38."
  },
  {
   "id": "m8-q23",
   "seccion": "m8-s13",
   "tema": "App-V",
   "pide": "verdaderas",
   "sobre": "la virtualización de aplicaciones de Microsoft (App-V)",
   "opciones": [
    {
     "t": "Las aplicaciones no se instalan permanentemente en los clientes: se despliegan desde el servidor cuando se necesitan.",
     "v": true
    },
    {
     "t": "Permite ejecutar dos versiones distintas de MS Office en la misma computadora.",
     "v": true
    },
    {
     "t": "Con el streaming se transmite la aplicación completa por la red antes de poder abrirla.",
     "v": false
    },
    {
     "t": "Las aplicaciones mantienen su configuración cuando el usuario se logea en distintas computadoras.",
     "v": true
    },
    {
     "t": "Su aislamiento impide ejecutar aplicaciones incompatibles entre sí en la misma computadora.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas la definición de p39 (no se instalan permanentemente, se despliegan desde el servidor cuando se necesitan), el ejemplo de dos versiones de MS Office (aislamiento) y la portabilidad (mantienen sus configuraciones en distintas computadoras). Es falsa la del streaming: se despliegan rápido porque sólo se transmite la PORCIÓN de la aplicación que se usa. Es falsa la del aislamiento: invierte su sentido; gracias al aislamiento, aplicaciones incompatibles SÍ pueden ejecutarse sobre la misma computadora."
  },
  {
   "id": "m8-q24",
   "seccion": "m8-s14",
   "tema": "Hyper-V y dimensionamiento",
   "pide": "verdaderas",
   "sobre": "Hyper-V y el dimensionamiento del servidor de virtualización",
   "opciones": [
    {
     "t": "Hyper-V es un rol de Windows Server 2012 o versión más actual que permite virtualizar el hardware de un servidor.",
     "v": true
    },
    {
     "t": "El procesador puede ser x86 o x64, siempre que soporte virtualización asistida por hardware.",
     "v": false
    },
    {
     "t": "El procesador debe soportar virtualización asistida por hardware y Data Execution Protection.",
     "v": true
    },
    {
     "t": "Una VM soporta hasta 64 procesadores virtuales y hasta 64 TB de memoria.",
     "v": false
    },
    {
     "t": "Con más VM, es necesario mejorar la cantidad de I/O por segundo del almacenamiento.",
     "v": true
    }
   ],
   "explicacion": "Son verdaderas la definición de p40 (rol de Windows Server 2012 o más actual) y, de p41, el requisito de virtualización asistida por hardware y Data Execution Protection, y la necesidad de mejorar las I/O por segundo con más VM. Es falsa la de x86: p41 exige una plataforma x64. Es falsa la de 64 TB de memoria: una VM soporta hasta 64 procesadores virtuales, pero hasta 2 TB de memoria; 64 TB es el tamaño máximo de un disco VHDX (p47)."
  },
  {
   "id": "m8-q25",
   "seccion": "m8-s15",
   "tema": "Hardware virtual y memoria dinámica",
   "pide": "falsas",
   "sobre": "el hardware virtual y la memoria dinámica de una VM en Hyper-V",
   "opciones": [
    {
     "t": "Una VM simula BIOS, memoria, procesador, controladores IDE 0 y 1, controlador SCSI, tarjeta de red y COM 1 y COM 2.",
     "v": true
    },
    {
     "t": "A una VM se le pueden agregar como máximo 2 controladoras SCSI.",
     "v": false
    },
    {
     "t": "A una VM se le puede agregar un adaptador Fiber Channel y una tarjeta adaptadora de video.",
     "v": true
    },
    {
     "t": "Con memoria dinámica se configura sólo la Startup RAM; el mínimo y el máximo los decide Hyper-V solo.",
     "v": false
    },
    {
     "t": "El Memory weight indica cómo priorizar la disponibilidad de memoria de esa VM frente a las demás del equipo.",
     "v": true
    }
   ],
   "explicacion": "Es falsa la de 2 controladoras SCSI: p42 dice que se pueden agregar hasta 4. Es falsa la de la memoria dinámica: la pantalla de p43 muestra que además de la Startup RAM se configuran Minimum RAM, Maximum RAM, Memory buffer y Memory weight. Son verdaderas la lista de hardware simulado de p42, el hardware agregable (Fiber Channel, video) y la definición del Memory weight transcripta de p43."
  },
  {
   "id": "m8-q26",
   "seccion": "m8-s16",
   "tema": "Servicios de integración",
   "pide": "verdaderas",
   "sobre": "los servicios de integración (Virtual Machine Integration Services)",
   "opciones": [
    {
     "t": "Permiten hacer el shutdown del SO de la máquina virtual.",
     "v": true
    },
    {
     "t": "El Heartbeat permite al servidor con Hyper-V determinar si una VM no responde.",
     "v": true
    },
    {
     "t": "El intercambio de datos permite a la VM escribir en el registry del servidor con Hyper-V.",
     "v": false
    },
    {
     "t": "La sincronización de reloj permite al servidor usar el procesador de la VM para sincronizarse.",
     "v": false
    },
    {
     "t": "El Backup permite al servicio de shadow copies hacer un backup en caliente de las VM.",
     "v": true
    }
   ],
   "explicacion": "Son verdaderas el shutdown de SO, el Heartbeat (determinar si una VM no responde) y el Backup en caliente con shadow copies, todos de p44. Las otras dos invierten la dirección. El intercambio de datos permite al SERVIDOR que ejecuta Hyper-V escribir en el registry de la MÁQUINA VIRTUAL, no al revés. La sincronización de reloj permite a la MÁQUINA VIRTUAL usar el procesador del SERVIDOR de virtualización, no al revés."
  },
  {
   "id": "m8-q27",
   "seccion": "m8-s16",
   "tema": "Servicios de integración",
   "pide": "falsas",
   "sobre": "los servicios de integración de las máquinas virtuales",
   "opciones": [
    {
     "t": "Vienen siempre instalados en toda VM y no es posible agregarlos ni quitarlos.",
     "v": false
    },
    {
     "t": "El intercambio de datos permite al servidor que ejecuta Hyper-V escribir en el registry de la VM.",
     "v": true
    },
    {
     "t": "La sincronización de reloj permite a la VM usar el procesador del servidor de virtualización.",
     "v": true
    },
    {
     "t": "El Heartbeat permite al servicio de shadow copies hacer un backup en caliente de la VM.",
     "v": false
    },
    {
     "t": "Son necesarios para la acción de Stop que hace un shutdown correcto del SO invitado.",
     "v": true
    }
   ],
   "explicacion": "Es falsa la de “siempre instalados”: p44 dice que SE PUEDE INSTALAR Virtual Machine Integration Services para adicionar servicios; es algo que se instala, y la acción de Stop de p45 lo pone como requisito justamente porque puede faltar. Es falsa la del Heartbeat con backup: mezcla dos servicios; el Heartbeat determina si una VM no responde y el backup en caliente con shadow copies es el servicio de Backup. Son verdaderas las direcciones correctas del intercambio de datos y de la sincronización de reloj, y el requisito para el shutdown del invitado."
  },
  {
   "id": "m8-q28",
   "seccion": "m8-s17",
   "tema": "Acciones de Start",
   "pide": "verdaderas",
   "sobre": "las acciones de Start configurables para una VM en Hyper-V",
   "opciones": [
    {
     "t": "Nada.",
     "v": true
    },
    {
     "t": "Automáticamente iniciar si estaba ejecutando cuando el servicio fue parado.",
     "v": true
    },
    {
     "t": "Siempre arrancar esta máquina virtual automáticamente.",
     "v": true
    },
    {
     "t": "Guardar el estado de la máquina virtual en el disco.",
     "v": false
    },
    {
     "t": "Iniciar automáticamente sólo si el invitado tiene los servicios de integración.",
     "v": false
    }
   ],
   "explicacion": "Las acciones de Start de p45 son exactamente tres: Nada; Automáticamente iniciar si estaba ejecutando cuando el servicio fue parado; Siempre arrancar esta máquina virtual automáticamente. Guardar el estado de la VM es una acción de STOP (guarda el estado activo en disco para recuperarla al arrancar el servidor). La de iniciar sólo con servicios de integración no existe: el requisito de los servicios de integración es de la acción de Stop “Shutdown el sistema operativo del invitado”. En el TP8 la Automatic Start Action de MaquinaVirtual2 es Nothing."
  },
  {
   "id": "m8-q29",
   "seccion": "m8-s17",
   "tema": "Acciones de Stop",
   "pide": "falsas",
   "sobre": "las acciones de Stop configurables para una VM en Hyper-V",
   "opciones": [
    {
     "t": "Guardar el estado guarda el estado activo de la VM en el disco para recuperarla cuando arranque el servidor.",
     "v": true
    },
    {
     "t": "Apagar la máquina virtual hace un shutdown ordenado del SO invitado, sin pérdida de datos.",
     "v": false
    },
    {
     "t": "Shutdown del SO invitado requiere que estén instalados los Virtual Machine Integration Services.",
     "v": true
    },
    {
     "t": "Guardar el estado requiere los servicios de integración, pero el shutdown del invitado no.",
     "v": false
    },
    {
     "t": "Apagar la máquina virtual la apaga sin guardar nada, y pueden perderse datos.",
     "v": true
    }
   ],
   "explicacion": "Es falsa la de “Apagar” con shutdown ordenado: p45 dice que apaga la VM sin guardar nada y pueden perderse datos; el shutdown correcto es la otra acción, “Shutdown el sistema operativo del invitado”. Es falsa la que mueve el requisito: los servicios de integración son necesarios para el shutdown del invitado, no para guardar el estado. Las otras tres son textuales de p45. En el TP8 la Automatic Stop Action de MaquinaVirtual2 es Shut down the guest operating system."
  },
  {
   "id": "m8-q30",
   "seccion": "m8-s18",
   "tema": "Métricas",
   "pide": "verdaderas",
   "sobre": "las métricas de uso de recursos con Hyper-V",
   "opciones": [
    {
     "t": "Se mide el porcentaje de uso de CPU y de memoria física, incluyendo el uso mínimo y máximo de memoria.",
     "v": true
    },
    {
     "t": "Se puede medir el uso máximo de espacio en disco.",
     "v": true
    },
    {
     "t": "Se mide el tráfico entrante del adaptador de red, pero no el saliente.",
     "v": false
    },
    {
     "t": "Para medir hay que habilitar la métrica de recursos, y se puede hacer con Windows PowerShell.",
     "v": true
    },
    {
     "t": "Las métricas vienen habilitadas por defecto y se consultan sólo desde la consola gráfica.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas, según p46, la medición de CPU y memoria física (con mínimo y máximo), el uso máximo de espacio en disco y la necesidad de habilitar la métrica de recursos, que se puede hacer con PowerShell (Enable-VMResourcemetering y relacionados). Es falsa la del tráfico: se miden el tráfico entrante Y el saliente del adaptador de red. Es falsa la de “habilitadas por defecto”: la diapositiva dice que se DEBE habilitar, y los cmdlets que lista son de PowerShell, no de una consola gráfica."
  },
  {
   "id": "m8-q31",
   "seccion": "m8-s19",
   "tema": "VHD vs VHDX",
   "pide": "verdaderas",
   "sobre": "el formato VHDX frente al VHD",
   "opciones": [
    {
     "t": "Un disco VHDX puede ser más grande: 64 TB contra 2 TB del VHD.",
     "v": true
    },
    {
     "t": "Un disco VHDX admite hasta 2 TB, mientras que un VHD admite hasta 64 TB.",
     "v": false
    },
    {
     "t": "El VHDX tiene menos probabilidades de corromperse.",
     "v": true
    },
    {
     "t": "El VHDX soporta tamaños de bloque más grandes, lo que lo hace más eficiente en algunos escenarios.",
     "v": true
    },
    {
     "t": "El VHDX permite mejor alineamiento, pero tiene más probabilidades de corromperse que el VHD.",
     "v": false
    }
   ],
   "explicacion": "Las ventajas del VHDX sobre el VHD en p47 son cuatro: puede ser más grande (64 TB sobre 2 TB), tiene menos probabilidades de corromperse, permite mejor alineamiento a lo largo de los sectores del disco y soporta tamaños de bloque más grandes. Por eso es falsa la que invierte los tamaños (2 TB es el VHD, 64 TB el VHDX) y la que dice que el VHDX se corrompe más: la primera mitad (mejor alineamiento) es verdadera y la segunda la invalida."
  },
  {
   "id": "m8-q32",
   "seccion": "m8-s19",
   "tema": "Tipos de VHD",
   "pide": "verdaderas",
   "sobre": "los tipos de VHD que presenta la cátedra",
   "opciones": [
    {
     "t": "Discos virtuales de expansión dinámica.",
     "v": true
    },
    {
     "t": "Discos virtuales de tamaño fijo.",
     "v": true
    },
    {
     "t": "Almacenamiento directamente conectado.",
     "v": true
    },
    {
     "t": "Discos virtuales espejados con aprovisionamiento thin.",
     "v": false
    },
    {
     "t": "Discos dinámicos con volúmenes distribuidos o reflejados.",
     "v": false
    }
   ],
   "explicacion": "Los tipos de VHD de p48 son tres: discos virtuales de expansión dinámica, de tamaño fijo y almacenamiento directamente conectado (a los que p50 suma el differencing disk). El disco espejado con aprovisionamiento thin es un disco virtual de Espacios de Almacenamiento de M5 (Mirror/Thin, como en el TP5), no un tipo de VHD. Los discos dinámicos con volúmenes distribuidos o reflejados son los discos dinámicos de Windows de M5, que se oponen a los básicos; tampoco son tipos de VHD."
  },
  {
   "id": "m8-q33",
   "seccion": "m8-s19",
   "tema": "Qué es un VHD",
   "pide": "falsas",
   "sobre": "los discos virtuales (VHD) de Hyper-V",
   "opciones": [
    {
     "t": "Un Virtual Hard Disk es un archivo que representa el tradicional disco rígido de un equipo.",
     "v": true
    },
    {
     "t": "Existen dos formatos de disco virtual: vhd y vhdx.",
     "v": true
    },
    {
     "t": "El formato vhdx no es soportado por Windows Server 2012; recién aparece en versiones posteriores.",
     "v": false
    },
    {
     "t": "Un VHD es una partición física del disco del host que se reserva para cada VM.",
     "v": false
    }
   ],
   "explicacion": "Es falsa la de vhdx no soportado: p47 dice que el formato vhdx ES soportado por Windows Server 2012, y en el TP8 se crea Disco2.vhdx con New-VHD sobre ese sistema. Es falsa la de la partición física: un VHD es un ARCHIVO que representa el disco rígido, no una partición; usar un disco físico es el caso aparte del almacenamiento directamente conectado. Son verdaderas la definición de VHD y los dos formatos de p47."
  },
  {
   "id": "m8-q34",
   "seccion": "m8-s20",
   "tema": "Mantenimiento del almacenamiento",
   "pide": "verdaderas",
   "sobre": "el mantenimiento del almacenamiento de las máquinas virtuales",
   "opciones": [
    {
     "t": "Se puede convertir un disco de fijo a dinámico y de dinámico a fijo.",
     "v": true
    },
    {
     "t": "Se puede convertir del formato VHD a VHDX y del VHDX a VHD.",
     "v": true
    },
    {
     "t": "Se puede reducir un VHD fijo o dinámico, pero sólo se puede expandir uno dinámico.",
     "v": false
    },
    {
     "t": "Se puede expandir un VHD dinámico o fijo.",
     "v": true
    },
    {
     "t": "Se puede pasar de VHD a VHDX, pero no se puede volver de VHDX a VHD.",
     "v": false
    }
   ],
   "explicacion": "Según p49 las conversiones van en las dos direcciones (fijo↔dinámico, VHD↔VHDX), se puede reducir un VHD dinámico y se puede expandir un VHD dinámico o fijo. Es falsa la que invierte la asimetría: reducir es sólo para el dinámico y expandir es para cualquiera de los dos, no al revés. Es falsa la que niega la vuelta de VHDX a VHD: p49 lista explícitamente “Convertir desde formato VHDX a VHD”."
  },
  {
   "id": "m8-q35",
   "seccion": "m8-s20",
   "tema": "Differencing disks",
   "pide": "falsas",
   "sobre": "los differencing disks",
   "opciones": [
    {
     "t": "Reducen el espacio de almacenamiento, con la penalidad de pagar un costo en la performance.",
     "v": true
    },
    {
     "t": "Mejoran la performance de la VM, a costa de ocupar más espacio de almacenamiento.",
     "v": false
    },
    {
     "t": "Se pueden enlazar múltiples differencing disks a un solo parent disk.",
     "v": true
    },
    {
     "t": "El parent disk se puede modificar libremente mientras tenga differencing disks enlazados.",
     "v": false
    },
    {
     "t": "La herramienta Inspect Disk sirve para reconectar varios differencing disks a un parent perdido.",
     "v": true
    }
   ],
   "explicacion": "Es falsa la de la performance: p50 dice lo contrario, reducen el espacio con la penalidad de un costo en la performance. Es falsa la del parent modificable: la diapositiva dice textualmente que no se puede modificar un parent disk (los hijos guardan sólo diferencias respecto de él). Son verdaderas la definición, los múltiples differencing disks por parent y el uso de Inspect Disk para reconectarlos a un parent perdido."
  },
  {
   "id": "m8-q36",
   "seccion": "m8-s21",
   "tema": "Snapshots",
   "pide": "verdaderas",
   "sobre": "las snapshots de una máquina virtual",
   "opciones": [
    {
     "t": "Son una copia en un punto del tiempo de la máquina virtual.",
     "v": true
    },
    {
     "t": "No afectan el estado de la máquina virtual en ejecución.",
     "v": true
    },
    {
     "t": "Cada snapshot es una copia total de los archivos de la VM, igual que la original.",
     "v": false
    },
    {
     "t": "Sus archivos son el de configuración xml, el de estado salvado y el de diferencias .avhd.",
     "v": true
    },
    {
     "t": "Para restaurar alcanza con el archivo de diferencias, sin la copia original.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas las tres afirmaciones de p51: copia en un punto del tiempo, no afecta el estado de la VM en ejecución, y los archivos de configuración xml, de estado salvado y de diferencias .avhd. Es falsa la de la copia total: la línea de tiempo de p51 muestra que la foto de las 14:45 “sólo guarda los cambios”; la copia total es la original de las 7:00. Es falsa la de restaurar sólo con las diferencias: la restauración es “foto original + foto de cambios”."
  },
  {
   "id": "m8-q37",
   "seccion": "m8-s22",
   "tema": "Tipos de switch virtual",
   "pide": "verdaderas",
   "sobre": "los tipos de switch virtual de Hyper-V",
   "opciones": [
    {
     "t": "El externo se usa para mapear una red con un adaptador de red o un equipo de adaptadores de red.",
     "v": true
    },
    {
     "t": "El interno comunica las VM entre sí y también las VM con el servidor de virtualización.",
     "v": true
    },
    {
     "t": "El privado comunica las VM entre sí y también las VM con el servidor de virtualización.",
     "v": false
    },
    {
     "t": "El privado comunica las VM entre sí, pero no comunica a ellas con el servidor de virtualización.",
     "v": true
    },
    {
     "t": "El interno comunica las VM entre sí, pero no las comunica con el servidor de virtualización.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas las tres definiciones textuales de p52: externo (mapea una red con un adaptador o un equipo de adaptadores), interno (VM entre sí y VM con el servidor de virtualización) y privado (VM entre sí, pero no con el servidor). Las dos falsas intercambian interno y privado: la comunicación con el servidor de virtualización es lo único que los diferencia, y la tiene el interno, no el privado."
  },
  {
   "id": "m8-q38",
   "seccion": "m8-s22",
   "tema": "Switches virtuales",
   "pide": "falsas",
   "sobre": "los switches virtuales de Hyper-V",
   "opciones": [
    {
     "t": "Un switch virtual es una versión virtual de un switch de red.",
     "v": true
    },
    {
     "t": "Según la cátedra hay 4 tipos de switch virtual: externo, interno, privado y VLAN.",
     "v": false
    },
    {
     "t": "Los VLAN IDs se usan para extender VLANs dentro del switch del servidor, sobre las redes externas.",
     "v": true
    },
    {
     "t": "El switch externo comunica sólo las VM entre sí, sin usar ningún adaptador de red físico.",
     "v": false
    },
    {
     "t": "En el TP8 los tres switches se crean con el Virtual Switch Manager de la consola de Hyper-V.",
     "v": true
    }
   ],
   "explicacion": "Es falsa la de 4 tipos: p52 dice textualmente “Hay 3 tipos de switch virtual” (externo, interno y privado); los VLAN IDs aparecen en la lista pero son una opción para extender VLANs sobre las redes externas, no un cuarto tipo. Es falsa la del externo sin adaptador: el externo es justamente el que mapea la red con un adaptador de red o un equipo de adaptadores; comunicar sólo VM entre sí es el privado. Son verdaderas la definición, el uso de los VLAN IDs y el uso del Virtual Switch Manager en el TP8."
  },
  {
   "id": "m8-q39",
   "seccion": "m8-s22",
   "tema": "Elegir el switch",
   "pide": "verdaderas",
   "sobre": "qué switch virtual corresponde a cada necesidad",
   "opciones": [
    {
     "t": "Para que las VM lleguen a la red física a través de la placa del host, se usa un switch externo.",
     "v": true
    },
    {
     "t": "Para un laboratorio donde las VM se vean entre sí y con el host, se usa un switch privado.",
     "v": false
    },
    {
     "t": "Para que las VM se comuniquen sólo entre ellas, sin el servidor de virtualización, va un switch privado.",
     "v": true
    },
    {
     "t": "Para extender una VLAN de la red externa dentro del host, hay que crear un switch de tipo VLAN.",
     "v": false
    },
    {
     "t": "Para que las VM y el servidor de virtualización se comuniquen, alcanza con un switch interno.",
     "v": true
    }
   ],
   "explicacion": "Son verdaderas la del externo (es el único que se mapea a un adaptador de red físico), la del privado (VM entre sí, sin el servidor) y la del interno (VM con el servidor de virtualización), aplicando las definiciones de p52. Es falsa la del laboratorio con el host: si las VM tienen que ver al host hace falta un switch interno; el privado no comunica con el servidor de virtualización. Es falsa la del “switch de tipo VLAN”: los tipos son tres, y los VLAN IDs son una configuración que extiende VLANs sobre las redes externas."
  },
  {
   "id": "m8-q40",
   "seccion": "m8-s23",
   "tema": "Red de las VM",
   "pide": "verdaderas",
   "sobre": "la configuración de red de las máquinas virtuales en Hyper-V",
   "opciones": [
    {
     "t": "El rango de MAC que se asigna dinámicamente a los adaptadores virtuales se define en el Virtual Switch Manager.",
     "v": true
    },
    {
     "t": "Cambiar el rango de MAC afecta en el momento a los adaptadores de red que ya estaban configurados.",
     "v": false
    },
    {
     "t": "DHCP Guard, Router Guard, Port Mirroring y NIC Teaming son características avanzadas del adaptador.",
     "v": true
    },
    {
     "t": "El ID de VLAN y la administración de ancho de banda son características de aceleración de hardware.",
     "v": false
    },
    {
     "t": "La virtualización de redes corre varias redes virtuales sobre una red física, cada una como si fuera física.",
     "v": true
    }
   ],
   "explicacion": "Son verdaderas la del rango de MAC en el Virtual Switch Manager (p54, Global Network Settings → MAC Address Range; en el TP8 de 00-15-5D-0F-AB-A0 a 00-15-5D-0F-AB-EF), la lista de características avanzadas de p55 y la definición de virtualización de redes de p53. Es falsa la del cambio inmediato: p54 avisa que el cambio no afecta adaptadores ya configurados; hay que quitarlos y agregarlos de nuevo. Es falsa la del ID de VLAN y el ancho de banda: son propiedades del adaptador; la aceleración de hardware es Cola de Máquina Virtual, IPSEC y SR-IOV."
  },
  {
   "id": "m8-r01",
   "seccion": "m8-s4",
   "tema": "Hipervisor tipo 1 (variante P4)",
   "pide": "cuales",
   "sobre": "Una empresa quiere consolidar seis servidores en un único equipo físico y necesita que el software de virtualización tenga acceso directo al hardware, sin un sistema operativo de escritorio por debajo. ¿Cuál de las siguientes afirmaciones describe correctamente el tipo de hipervisor que necesita?",
   "opciones": [
    {
     "t": "Un hipervisor tipo 1, que se ejecuta directamente sobre el hardware y gestiona los sistemas operativos invitados, como Microsoft Hyper-V o VMware ESXi.",
     "v": true
    },
    {
     "t": "Un hipervisor tipo 2, que se ejecuta como una aplicación del sistema operativo anfitrión y por eso aprovecha mejor el hardware del servidor físico consolidado.",
     "v": false
    },
    {
     "t": "Un hipervisor tipo 1, con la limitación de que sólo permite ejecutar máquinas virtuales que usen el mismo sistema operativo que el Dominio de Control.",
     "v": false
    },
    {
     "t": "Un hipervisor tipo 2 como VMware Workstation o VirtualBox, que se instala directamente sobre el hardware sin un sistema operativo anfitrión.",
     "v": false
    }
   ],
   "explicacion": "Correcta: la del tipo 1 que corre directamente sobre el hardware y gestiona los SO invitados (p10), con dos ejemplos de la cátedra. Incorrectas: la del tipo 2 “como aplicación” contradice el caso, que pide acceso directo sin SO debajo; la del tipo 1 que “sólo permite el mismo SO” pega un atributo de la virtualización a nivel de SO, igual que el distractor del parcial real; y la última junta ejemplos de tipo 2 con la descripción del tipo 1."
  },
  {
   "id": "m8-r02",
   "seccion": "m8-s4",
   "tema": "Ejemplos de hipervisor tipo 1",
   "pide": "cuales",
   "sobre": "Un administrador tiene que elegir un hipervisor tipo 1 para el datacenter y revisa la lista de productos que da la cátedra. ¿Cuál o cuáles de los siguientes productos son hipervisores tipo 1?",
   "opciones": [
    {
     "t": "Microsoft Hyper-V, que se agrega como rol de Windows Server 2012 y tiene una capa Hypervisor con acceso directo al hardware.",
     "v": true
    },
    {
     "t": "VMware ESX/ESXi y Citrix XenServer, que figuran entre los ejemplos de hipervisor nativo o bare-metal de la cátedra.",
     "v": true
    },
    {
     "t": "Microsoft Virtual PC, por ser del mismo fabricante que Hyper-V y compartir con él la capa Hypervisor sobre el hardware.",
     "v": false
    },
    {
     "t": "VMware Workstation y VMware Server, porque pertenecen a la misma familia de productos que VMware ESXi.",
     "v": false
    }
   ],
   "explicacion": "Son correctas Hyper-V (p10 y p40: aunque se instale como rol, su capa Hypervisor accede directo al hardware) y ESX/ESXi con Citrix XenServer, que están en la lista de tipo 1 de p10. Son incorrectas Microsoft Virtual PC y VMware Workstation/Server: los tres figuran en p10 como ejemplos de tipo 2 (hosted). El fabricante no define el tipo; lo define si el hipervisor corre sobre el hardware o sobre un SO anfitrión."
  },
  {
   "id": "m8-r03",
   "seccion": "m8-s4",
   "tema": "Hipervisor tipo 2",
   "pide": "cuales",
   "sobre": "Un alumno instala VirtualBox sobre el Windows de su notebook para hacer el TP1 y crea ahí la máquina virtual SRVXX. ¿Cuál de las siguientes afirmaciones describe correctamente esa instalación?",
   "opciones": [
    {
     "t": "Es un hipervisor tipo 2: el software de virtualización es una capa que se ejecuta sobre el sistema operativo anfitrión de la notebook.",
     "v": true
    },
    {
     "t": "Es un hipervisor tipo 1, porque la máquina virtual accede directamente al hardware real de la notebook a través de VirtualBox.",
     "v": false
    },
    {
     "t": "El Windows de la notebook pasa a ser el Dominio de Control y las máquinas virtuales que se crean son Dominios Lógicos.",
     "v": false
    },
    {
     "t": "Es virtualización a nivel de sistema operativo, porque el invitado comparte el kernel del Windows de la notebook.",
     "v": false
    }
   ],
   "explicacion": "Correcta: VirtualBox es ejemplo de tipo 2 (p10), la capa de software que corre sobre el SO anfitrión. Incorrectas: llamarlo tipo 1 contradice esa clasificación; “Dominio de Control” y “Dominios Lógicos” son los nombres del tipo 1, donde el SO de gestión corre sobre el hypervisor, no debajo; y la virtualización a nivel de SO no tiene hipervisor y no puede alojar otro SO, mientras que VirtualBox instala un Windows Server completo."
  },
  {
   "id": "m8-r04",
   "seccion": "m8-s3",
   "tema": "Funciones del hipervisor",
   "pide": "cuales",
   "sobre": "¿Cuál o cuáles de las siguientes afirmaciones describen funciones que la cátedra le atribuye a los hipervisores?",
   "opciones": [
    {
     "t": "Permiten que diferentes sistemas operativos, tareas y configuraciones de software coexistan en una misma máquina física.",
     "v": true
    },
    {
     "t": "Abstraen los recursos físicos de la máquina anfitriona para las distintas máquinas virtuales que se ejecutan en ella.",
     "v": true
    },
    {
     "t": "Garantizan un nivel de aislamiento entre los invitados, de modo que no interfieran entre ellos ni con el anfitrión.",
     "v": true
    },
    {
     "t": "Exponen a cada invitado los detalles técnicos del hardware real, para que el SO invitado use sus drivers sin capa intermedia.",
     "v": false
    }
   ],
   "explicacion": "Las tres primeras salen de p9 (coexistencia en una misma máquina física, abstracción de los recursos físicos, nivel de aislamiento) y de la regla de p7 de que los invitados no deben interferir entre ellos ni con el anfitrión. Es incorrecta la que dice que exponen los detalles del hardware: el factor común de la virtualización es ocultarlos por encapsulación y crear una interfaz externa que esconde la implementación (p3); el hipervisor da una interfaz única para el hardware."
  },
  {
   "id": "m8-r05",
   "seccion": "m8-s22",
   "tema": "Switch interno (variante P5)",
   "pide": "cuales",
   "sobre": "Un administrador arma en Hyper-V un laboratorio de prueba: las máquinas virtuales se tienen que comunicar entre sí y con el servidor de virtualización para copiar archivos, pero no deben tener salida a la red física de la empresa. ¿Qué tipo o tipos de switch virtual cumplen el requisito?",
   "opciones": [
    {
     "t": "Un switch interno, que comunica a las máquinas virtuales entre sí y también a las máquinas virtuales con el servidor de virtualización.",
     "v": true
    },
    {
     "t": "Un switch privado, que comunica a las máquinas virtuales entre sí y además con el servidor de virtualización, sin usar una placa física.",
     "v": false
    },
    {
     "t": "Un switch externo, porque es el único tipo en el que el servidor de virtualización participa de la misma red que las VM.",
     "v": false
    },
    {
     "t": "Un switch con VLAN IDs, el cuarto tipo de switch virtual, que aísla a las VM de la red física pero las deja ver al host.",
     "v": false
    }
   ],
   "explicacion": "Correcta: el interno (p52) es el que une VM con VM y VM con el servidor de virtualización, sin mapear un adaptador físico. Incorrectas: el privado no comunica a las VM con el servidor de virtualización, y esa afirmación le atribuye justo lo que le falta; el externo mapea la red física y el caso pide no salir a ella, y además no es el único en el que participa el host; los VLAN IDs no son un cuarto tipo, extienden VLANs sobre las redes externas."
  },
  {
   "id": "m8-r06",
   "seccion": "m8-s22",
   "tema": "Switch privado",
   "pide": "cuales",
   "sobre": "Una empresa necesita que dos máquinas virtuales de prueba intercambien datos entre ellas sin poder comunicarse ni con el servidor de virtualización ni con la red física. ¿Qué tipo o tipos de switch virtual cumplen el requisito?",
   "opciones": [
    {
     "t": "Un switch privado, que comunica a las máquinas virtuales entre sí pero no las comunica con el servidor de virtualización.",
     "v": true
    },
    {
     "t": "Un switch interno, que comunica sólo a las máquinas virtuales entre sí y deja afuera al servidor de virtualización.",
     "v": false
    },
    {
     "t": "Un switch externo sin equipo de adaptadores, que queda limitado a las máquinas virtuales de ese servidor.",
     "v": false
    },
    {
     "t": "Cualquiera de los tres tipos, porque las VM nunca se comunican con el servidor de virtualización si no tienen los servicios de integración.",
     "v": false
    }
   ],
   "explicacion": "Correcta: el privado (p52) comunica entre las VM pero no a ellas con el servidor de virtualización, que es exactamente lo que pide el caso. Incorrectas: la del interno le asigna el comportamiento del privado, cuando el interno sí incluye al servidor de virtualización; el externo siempre mapea la red con un adaptador o un equipo de adaptadores, así que sale a la red física; y la última usa un absoluto falso que mezcla los servicios de integración (p44) con las redes virtuales."
  },
  {
   "id": "m8-r07",
   "seccion": "m8-s22",
   "tema": "Switch externo",
   "pide": "cuales",
   "sobre": "Un servidor Hyper-V aloja un servidor web virtual que tiene que ser accesible desde las PC de la LAN física de la empresa, que está segmentada en VLANs. ¿Cuál o cuáles de las siguientes afirmaciones sobre la red virtual son correctas?",
   "opciones": [
    {
     "t": "Hay que usar un switch externo, que mapea la red virtual con un adaptador de red físico del servidor o con un equipo de adaptadores.",
     "v": true
    },
    {
     "t": "Se pueden configurar VLAN IDs para extender las VLANs dentro del switch del servidor de virtualización sobre las redes externas.",
     "v": true
    },
    {
     "t": "Hay que usar un switch interno, porque comunica a las VM con el servidor de virtualización y, a través de él, con toda la LAN.",
     "v": false
    },
    {
     "t": "Hay que usar un switch de enrutamiento, que es el tipo de switch virtual de Hyper-V pensado para comunicar las VM con redes externas.",
     "v": false
    }
   ],
   "explicacion": "Correctas: el switch externo es el que mapea la red con un adaptador o un equipo de adaptadores (p52), y los VLAN IDs sirven para extender VLANs dentro del switch del servidor de virtualización sobre las redes externas (p52). Incorrectas: el interno no establece por sí mismo una conexión a la red externa, como dejó claro el parcial real; y el “switch de enrutamiento” no es ninguno de los tres tipos de switch virtual de la diapositiva."
  },
  {
   "id": "m8-r08",
   "seccion": "m8-s22",
   "tema": "Tipos de switch virtual",
   "pide": "cuales",
   "sobre": "Un administrador abre el Virtual Switch Manager de Hyper-V para crear la red de sus máquinas virtuales. ¿Cuál de las siguientes afirmaciones describe correctamente los tipos de switch virtual según la cátedra?",
   "opciones": [
    {
     "t": "Hay tres tipos, externo, interno y privado; los VLAN IDs son una opción para extender VLANs sobre las redes externas, no otro tipo.",
     "v": true
    },
    {
     "t": "Hay cuatro tipos, externo, interno, privado y de enrutamiento; este último es el que comunica a las VM con las redes externas.",
     "v": false
    },
    {
     "t": "Hay cuatro tipos, externo, interno, privado y VLAN, y el de VLAN es el único que se asocia a un adaptador de red físico.",
     "v": false
    },
    {
     "t": "Hay dos tipos, externo e interno; privado es el nombre que toma un switch interno cuando no tiene VLAN IDs configurados.",
     "v": false
    }
   ],
   "explicacion": "Correcta: p52 dice “Hay 3 tipos de switch virtual” (externo, interno y privado) y agrega los VLAN IDs como algo que extiende VLANs sobre las redes externas. Incorrectas: el “switch de enrutamiento” fue un distractor del parcial real y no existe en la diapositiva; la de cuatro tipos con VLAN cuenta mal y le quita al externo su rasgo propio, mapear un adaptador; y la de dos tipos inventa que el privado sea una variante del interno, cuando difieren en si el host participa."
  },
  {
   "id": "m8-r09",
   "seccion": "m8-s22",
   "tema": "Interno vs privado",
   "pide": "cuales",
   "sobre": "Un administrador compara los switches virtuales interno y privado antes de armar dos laboratorios en Hyper-V. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   "opciones": [
    {
     "t": "Los dos permiten que las máquinas virtuales conectadas a ellos se comuniquen entre sí.",
     "v": true
    },
    {
     "t": "Sólo el switch interno comunica a las máquinas virtuales con el servidor de virtualización.",
     "v": true
    },
    {
     "t": "El switch interno no establece por sí mismo una conexión a la red física externa.",
     "v": true
    },
    {
     "t": "El switch privado comunica a las VM con el servidor de virtualización, pero no a las VM entre sí.",
     "v": false
    }
   ],
   "explicacion": "Son correctas las tres primeras: según p52 interno y privado comunican a las VM entre sí; la diferencia es que sólo el interno incluye al servidor de virtualización; y ninguno de los dos mapea un adaptador físico, por eso el interno no sale solo a la red externa (es la frase del enunciado del parcial real). Es incorrecta la del privado: invierte la definición, porque el privado comunica entre las VM y es justamente al servidor de virtualización al que deja afuera."
  },
  {
   "id": "m8-r10",
   "seccion": "m8-s22",
   "tema": "Switch privado en el TP8",
   "pide": "cuales",
   "sobre": "En el TP8, MaquinaVirtual1 y MaquinaVirtual2 se conectan al switch \"Red Privada\", creado con Connection type: Private network. ¿Cuál o cuáles de las siguientes afirmaciones describen correctamente qué pueden hacer esas máquinas virtuales?",
   "opciones": [
    {
     "t": "Comunicarse entre sí, pero no con el servidor de virtualización que las ejecuta ni con la red física.",
     "v": true
    },
    {
     "t": "Comunicarse entre sí y con el servidor de virtualización, pero no con la red física de la empresa.",
     "v": false
    },
    {
     "t": "Comunicarse con la red física a través del adaptador que el switch privado mapea en el servidor.",
     "v": false
    },
    {
     "t": "Comunicarse sólo con el servidor de virtualización, porque el switch privado aísla a cada VM de las demás.",
     "v": false
    }
   ],
   "explicacion": "Correcta: el switch privado comunica entre las máquinas virtuales pero no a ellas con el servidor de virtualización (p52), y como no mapea un adaptador tampoco llega a la red física. Incorrectas: “entre sí y con el servidor de virtualización” es la definición del switch interno; mapear un adaptador físico es lo que hace el externo; y “sólo con el servidor” invierte el privado: lo que sí permite es la comunicación entre VM."
  },
  {
   "id": "m8-r11",
   "seccion": "m8-sp",
   "tema": "Imagen montada como fuente de la VM (consulta)",
   "pide": "cuales",
   "sobre": "Un administrador tiene la imagen ISO de Windows Server 2012 guardada en el mismo disco del servidor Hyper-V y tiene que crear tres máquinas virtuales nuevas. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   "opciones": [
    {
     "t": "Puede usar la imagen montada como fuente de instalación del sistema operativo invitado de cada máquina virtual.",
     "v": true
    },
    {
     "t": "Como la imagen está en el mismo disco que el hipervisor, esa instalación le ahorra el tráfico de red.",
     "v": true
    },
    {
     "t": "Primero tiene que grabar la imagen en un DVD booteable, porque el hipervisor no instala invitados desde una imagen montada.",
     "v": false
    },
    {
     "t": "Tiene que copiar la imagen a un recurso compartido de red, porque el hipervisor sólo lee las imágenes desde una ubicación de red.",
     "v": false
    }
   ],
   "explicacion": "Correctas: M1 p28 dice que con la virtualización se puede montar una imagen e instalar desde allí la máquina virtual, y el profesor explicó que la imagen montada es la fuente del hipervisor y que, si está en el mismo disco o lector que el hipervisor, “me ahorro el tráfico de red”. Incorrectas: grabar un DVD es una posibilidad, no un requisito; y el recurso compartido es justo el caso en el que el profesor ubicó la “supuesta desventaja” del tráfico."
  },
  {
   "id": "m8-r12",
   "seccion": "m8-sp",
   "tema": "Imagen montada: desventajas (consulta)",
   "pide": "cuales",
   "sobre": "Un alumno sostiene que instalar un servidor desde una imagen montada tiene como desventaja que la imagen la tenga que manejar un hipervisor. ¿Cuál de las siguientes afirmaciones describe correctamente la postura de la cátedra?",
   "opciones": [
    {
     "t": "No es una desventaja: la imagen montada sirve para armar un DVD booteable o como fuente de un hipervisor, y la diapositiva no le asigna desventajas.",
     "v": true
    },
    {
     "t": "Es una desventaja, porque el hipervisor agrega una capa de software que hace más lenta la instalación que desde un medio USB.",
     "v": false
    },
    {
     "t": "Es una desventaja sólo en los hipervisores tipo 1, porque al correr sobre el hardware no pueden leer archivos de imagen del disco.",
     "v": false
    },
    {
     "t": "Es una desventaja, porque toda imagen montada se lee desde un recurso compartido de red y siempre genera tráfico durante la instalación de cada VM.",
     "v": false
    }
   ],
   "explicacion": "Correcta: el veredicto fue “No, no, no”; el profesor explicó que la imagen montada se usa para armar un DVD booteable o como fuente de un hipervisor, y M1 p28 lista “Desventajas: Ninguna”. Incorrectas: la comparación de velocidad con USB no está en el material (la lentitud es una desventaja del medio óptico); los tipo 1 sí instalan invitados desde imágenes, como Hyper-V en el TP8; y la del recurso compartido es un absoluto: el profesor dijo que con la imagen en el mismo disco se ahorra el tráfico."
  },
  {
   "id": "m8-r13",
   "seccion": "m8-s7",
   "tema": "Emulación",
   "pide": "cuales",
   "sobre": "Una empresa necesita ejecutar en sus servidores x86 un software escrito para una arquitectura PowerPC que ya no se fabrica. ¿Qué tipo o tipos de virtualización de plataforma permiten hacerlo?",
   "opciones": [
    {
     "t": "Emulación: la VM simula un hardware completo y admite invitados de arquitecturas de CPU distintas a la del anfitrión, como hace PearPC.",
     "v": true
    },
    {
     "t": "Virtualización nativa o completa, porque el invitado corre sin modificar y logra un alto rendimiento sobre cualquier arquitectura de CPU del anfitrión.",
     "v": false
    },
    {
     "t": "Virtualización asistida por hardware, porque Intel VT-x y AMD-V traducen las instrucciones de otras arquitecturas de CPU.",
     "v": false
    },
    {
     "t": "Paravirtualización, porque el invitado modificado usa hypercalls para ejecutarse sobre una CPU de otra arquitectura.",
     "v": false
    }
   ],
   "explicacion": "Correcta: la emulación (p22) simula un hardware completo y admite invitados de arquitecturas de CPU completamente diferentes; PearPC es justamente un emulador PowerPC para x86. Incorrectas: la virtualización completa corre sobre el mismo tipo de CPU y su desventaja es que no puede emular otras arquitecturas; la asistida por hardware es un caso especial de la completa, así que hereda esa limitación; y la paravirtualización ofrece una API a un invitado modificado, no cambia de arquitectura."
  },
  {
   "id": "m8-r14",
   "seccion": "m8-s7",
   "tema": "Paravirtualización",
   "pide": "cuales",
   "sobre": "¿Cuál o cuáles de las siguientes afirmaciones sobre la paravirtualización son correctas según la cátedra?",
   "opciones": [
    {
     "t": "La máquina virtual no necesariamente simula un hardware: ofrece una API especial que sólo puede usar un SO invitado modificado.",
     "v": true
    },
    {
     "t": "Las llamadas que el sistema operativo invitado le hace al hypervisor se denominan hypercalls.",
     "v": true
    },
    {
     "t": "Una de sus ventajas es que no necesita una CPU con soporte para virtualización, como en el caso de Xen en CPU estándar.",
     "v": true
    },
    {
     "t": "Su ventaja es que el SO invitado se ejecuta sin modificar, igual que en la virtualización nativa o completa.",
     "v": false
    }
   ],
   "explicacion": "Las tres primeras son textuales de p27: API especial para un SO invitado modificado, las llamadas al hypervisor se llaman hypercalls, y entre sus ventajas está no necesitar una CPU con soporte para virtualización (ejemplo: Xen en CPU estándar). Es incorrecta la última porque invierte la desventaja de la paravirtualización, que es justamente que hay que modificar el SO invitado; el invitado sin modificar es el rasgo de la virtualización completa."
  },
  {
   "id": "m8-r15",
   "seccion": "m8-s7",
   "tema": "Virtualización a nivel de SO",
   "pide": "cuales",
   "sobre": "Una empresa quiere correr muchos servicios aislados en un único servidor Linux, con un rendimiento muy cercano al nativo y sin instalar un hipervisor. ¿Cuál o cuáles de las siguientes afirmaciones sobre la opción adecuada son correctas?",
   "opciones": [
    {
     "t": "La opción es la virtualización a nivel de SO, como Docker o LXC: se instancia la imagen del SO y los invitados comparten el kernel.",
     "v": true
    },
    {
     "t": "Esa opción no permite virtualizar sistemas operativos diferentes, así que no podría alojar un invitado Windows en ese servidor.",
     "v": true
    },
    {
     "t": "Esa opción garantiza un aislamiento completo entre las instancias, y esa es su principal ventaja frente a la virtualización completa.",
     "v": false
    },
    {
     "t": "Esa opción requiere un hipervisor tipo 1 como Proxmox, que es el componente que comparte el kernel con los invitados.",
     "v": false
    }
   ],
   "explicacion": "Correctas: la virtualización a nivel de SO (p28–29) instancia la imagen del SO, el invitado ejecuta el mismo kernel que el anfitrión y no existe un hypervisor; sus ejemplos incluyen Docker y LXC, y una desventaja es que no se pueden virtualizar diferentes SO. Incorrectas: la otra desventaja de la diapositiva es que es muy difícil implementar un aislamiento completo, así que no es su ventaja; y la de Proxmox contradice el caso y la definición, porque este tipo no tiene hipervisor."
  },
  {
   "id": "m8-r16",
   "seccion": "m8-s7",
   "tema": "Virtualización asistida por hardware",
   "pide": "cuales",
   "sobre": "Un administrador compra un servidor con procesador Intel que incluye VT-x para instalar Hyper-V, pero el sistema informa que no hay soporte de virtualización. ¿Cuál de las siguientes afirmaciones describe correctamente la causa más probable?",
   "opciones": [
    {
     "t": "Aunque el procesador incluya la virtualización asistida por hardware, hay que activarla en el BIOS del servidor.",
     "v": true
    },
    {
     "t": "VT-x sólo sirve para la paravirtualización, así que Hyper-V necesita un procesador AMD con AMD-V para funcionar.",
     "v": false
    },
    {
     "t": "Hyper-V es un hipervisor tipo 2 que no usa extensiones del procesador, así que falta instalar primero un SO anfitrión.",
     "v": false
    },
    {
     "t": "El procesador tiene que soportar la emulación de otras arquitecturas, algo que Intel VT-x no ofrece a los hipervisores.",
     "v": false
    }
   ],
   "explicacion": "Correcta: p26 lo dice textual, aunque el procesador incluya la virtualización asistida por hardware hay que activarla en BIOS, y p41 exige un procesador que la soporte. Incorrectas: VT-x (Vanderpool) y AMD-V (Pacifica) son equivalentes y ayudan a la virtualización completa, no a la paravirtualización, que justamente no necesita CPU con soporte; Hyper-V es tipo 1, no tipo 2; y la emulación de otras arquitecturas no es un requisito de Hyper-V ni algo que aporte VT-x."
  },
  {
   "id": "m8-r17",
   "seccion": "m8-s10",
   "tema": "Live Migration (caso)",
   "pide": "cuales",
   "sobre": "Hay que actualizar el firmware de un host Hyper-V de un cluster y las máquinas virtuales que corren en él no pueden dejar de atender a los clientes. ¿Qué mecanismo o mecanismos resuelven el caso según la cátedra?",
   "opciones": [
    {
     "t": "Live Migration, moviendo las VM en tiempo real a otro servidor físico con el que compartan el almacenamiento (SAN o NAS).",
     "v": true
    },
    {
     "t": "Una snapshot de cada VM, para restaurarla en otro servidor físico mientras se hace el upgrade de firmware del host.",
     "v": false
    },
    {
     "t": "Live Migration, copiando primero el disco de cada VM al almacenamiento local del host de destino antes de moverla.",
     "v": false
    },
    {
     "t": "La acción de Stop “Guardar el estado de la máquina virtual”, que mantiene a las VM atendiendo mientras el host reinicia.",
     "v": false
    }
   ],
   "explicacion": "Correcta: Live Migration (p35) mueve una VM en tiempo real a otro servidor físico sin interrumpir el acceso de los clientes, el upgrade de firmware es uno de sus casos de uso y requiere almacenamiento compartido. Incorrectas: la snapshot es una copia en el tiempo en el mismo host, no un traslado sin corte; copiar el disco a almacenamiento local contradice el requisito de SAN o NAS; y guardar el estado deja la VM detenida hasta que el servidor vuelve a arrancar."
  },
  {
   "id": "m8-r18",
   "seccion": "m8-s10",
   "tema": "Casos de uso de Live Migration",
   "pide": "cuales",
   "sobre": "Una organización evalúa en qué situaciones le conviene usar Live Migration en su cluster Hyper-V. ¿Cuál o cuáles de las siguientes situaciones son casos de uso que indica la cátedra?",
   "opciones": [
    {
     "t": "Una inminente falla en el host, por problemas de ventiladores, almacenamiento o red, o riesgo de incendio o inundación del datacenter.",
     "v": true
    },
    {
     "t": "La optimización de recursos, moviendo VM a otro servidor físico para ahorrar energía o por necesidad de mejor performance de CPU.",
     "v": true
    },
    {
     "t": "Volver una VM al estado que tenía antes de un update fallido, sin interrumpir a los clientes que están conectados a ella.",
     "v": false
    },
    {
     "t": "Migrar una VM entre dos hosts que tienen cada uno su propio almacenamiento local DAS, sin ningún almacenamiento compartido.",
     "v": false
    }
   ],
   "explicacion": "Correctas: p35 lista tres casos, mantenimiento de hardware, inminente falla en el host (ventiladores, almacenamiento, red, incendio o inundación) y optimización de recursos (ahorro de energía, mejor performance, almacenamiento más cercano). Incorrectas: volver a un estado anterior es la función de la snapshot (p51), no de Live Migration, que cambia de host sin cambiar el estado; y sin almacenamiento compartido (SAN o NAS) no se cumple el requisito de p35."
  },
  {
   "id": "m8-r19",
   "seccion": "m8-s16",
   "tema": "Servicios de integración",
   "pide": "cuales",
   "sobre": "Un administrador instala los Virtual Machine Integration Services en las máquinas virtuales de su servidor Hyper-V. ¿Cuál o cuáles de los siguientes servicios quedan disponibles según la cátedra?",
   "opciones": [
    {
     "t": "Heartbeat, que permite al servidor que ejecuta Hyper-V determinar si una máquina virtual no responde.",
     "v": true
    },
    {
     "t": "Intercambio de datos, que permite al servidor que ejecuta Hyper-V escribir en el registry de la máquina virtual.",
     "v": true
    },
    {
     "t": "Backup, que permite al servicio de shadow copies hacer un backup en caliente de las máquinas virtuales.",
     "v": true
    },
    {
     "t": "Sincronización de reloj, que permite al servidor de virtualización usar el procesador de la VM para sincronizarse.",
     "v": false
    },
    {
     "t": "Live Migration, que permite mover la máquina virtual en tiempo real entre servidores sin cortar a los clientes.",
     "v": false
    }
   ],
   "explicacion": "Correctas: Heartbeat, intercambio de datos y backup están en p44 con esas funciones (el host vigila a la VM, el host escribe en el registry de la VM, shadow copies hacen backup en caliente). Incorrectas: la sincronización de reloj está invertida, porque es la máquina virtual la que usa el procesador del servidor de virtualización; y Live Migration es un mecanismo de alta disponibilidad del cluster (p35), no un servicio de integración."
  },
  {
   "id": "m8-r20",
   "seccion": "m8-s17",
   "tema": "Acciones de Stop",
   "pide": "cuales",
   "sobre": "Un administrador quiere que, cuando el host Hyper-V se detenga, cada máquina virtual haga un apagado ordenado de su sistema operativo. ¿Qué acción o acciones de Stop cumplen el requisito?",
   "opciones": [
    {
     "t": "Shutdown el sistema operativo del invitado, siempre que en la VM estén instalados los Virtual Machine Integration Services.",
     "v": true
    },
    {
     "t": "Apagar la máquina virtual, que hace un shutdown correcto del sistema operativo invitado sin necesitar servicios adicionales.",
     "v": false
    },
    {
     "t": "Siempre arrancar esta máquina virtual automáticamente, que apaga la VM en orden y la vuelve a encender junto con el host.",
     "v": false
    },
    {
     "t": "Shutdown el sistema operativo del invitado, que funciona en todos los casos aunque la VM no tenga los servicios de integración.",
     "v": false
    }
   ],
   "explicacion": "Correcta: p45 dice que “Shutdown el sistema operativo del invitado” hace un shutdown correcto del SO de la VM y que para eso deben estar instalados los Virtual Machine Integration Services. Incorrectas: “Apagar la máquina virtual” apaga sin guardar nada y puede perder datos; “Siempre arrancar…” es una acción de Start, no de Stop; y la última es la correcta con un absoluto que borra su requisito."
  },
  {
   "id": "m8-r21",
   "seccion": "m8-s17",
   "tema": "Acciones de Start",
   "pide": "cuales",
   "sobre": "Un administrador configura qué hace cada máquina virtual cuando arranca el servicio de Hyper-V. ¿Cuál o cuáles de las siguientes son acciones de Start que permite configurar?",
   "opciones": [
    {
     "t": "Automáticamente iniciar la VM si estaba ejecutando cuando el servicio fue parado.",
     "v": true
    },
    {
     "t": "Siempre arrancar esta máquina virtual automáticamente al iniciar el servicio.",
     "v": true
    },
    {
     "t": "Guardar el estado de la máquina virtual y restaurarlo cuando arranca el servidor.",
     "v": false
    },
    {
     "t": "Iniciar la VM sólo después de que el Heartbeat confirme que el servidor responde.",
     "v": false
    }
   ],
   "explicacion": "Correctas: p45 lista tres acciones de Start, Nada, Automáticamente iniciar si estaba ejecutando cuando el servicio fue parado, y Siempre arrancar esta máquina virtual automáticamente. Incorrectas: “Guardar el estado de la máquina virtual” es una acción de Stop (guarda el estado activo en disco para recuperarla cuando arranque el servidor); y el Heartbeat es un servicio de integración con el que el host detecta si la VM no responde, no una condición de arranque."
  },
  {
   "id": "m8-r22",
   "seccion": "m8-s19",
   "tema": "VHD vs VHDX",
   "pide": "cuales",
   "sobre": "Una máquina virtual de base de datos necesita un disco virtual de 10 TB en un servidor Windows Server 2012 con Hyper-V. ¿Cuál de las siguientes afirmaciones describe correctamente el formato a usar?",
   "opciones": [
    {
     "t": "VHDX, que soporta hasta 64 TB, tiene menos probabilidades de corromperse y soporta tamaños de bloque más grandes.",
     "v": true
    },
    {
     "t": "VHD, que soporta hasta 64 TB y tiene mejor alineamiento cuando se despliega a lo largo de los sectores del disco.",
     "v": false
    },
    {
     "t": "Cualquiera de los dos, porque VHD y VHDX soportan hasta 64 TB y sólo se diferencian en la resistencia a la corrupción.",
     "v": false
    },
    {
     "t": "VHDX, aunque soporta hasta 2 TB, porque es el único de los dos formatos que admite discos de expansión dinámica.",
     "v": false
    }
   ],
   "explicacion": "Correcta: p47, el VHDX soporta 64 TB, tiene menos probabilidades de corromperse, mejor alineamiento y bloques más grandes; con 10 TB es el único que alcanza. Incorrectas: la del VHD le atribuye las ventajas del VHDX, cuando el VHD llega a 2 TB; la de “cualquiera de los dos” iguala los tamaños; y la última invierte el número (2 TB es el VHD) e inventa que la expansión dinámica sea exclusiva del VHDX, cuando el TP8 crea un Disco1.vhd dinámico."
  },
  {
   "id": "m8-r23",
   "seccion": "m8-s19",
   "tema": "Tipos de VHD",
   "pide": "cuales",
   "sobre": "Un administrador está por crear el disco de una nueva máquina virtual en Hyper-V. ¿Cuál o cuáles de los siguientes son tipos de VHD que nombra la cátedra?",
   "opciones": [
    {
     "t": "Discos virtuales de expansión dinámica.",
     "v": true
    },
    {
     "t": "Discos virtuales de tamaño fijo.",
     "v": true
    },
    {
     "t": "Almacenamiento directamente conectado.",
     "v": true
    },
    {
     "t": "Discos virtuales Mirror con aprovisionamiento Thin.",
     "v": false
    },
    {
     "t": "Volúmenes reflejados sobre discos dinámicos.",
     "v": false
    }
   ],
   "explicacion": "Correctas: p48 nombra tres tipos de VHD, discos virtuales de expansión dinámica, de tamaño fijo y almacenamiento directamente conectado (a los que se suma el differencing disk de p50). Incorrectas: el disco virtual Mirror con aprovisionamiento Thin es de los Espacios de Almacenamiento (Storage Pools) del TP5, y los volúmenes reflejados son de los discos dinámicos de Windows vistos en M5; son conceptos reales, pero de otra unidad."
  },
  {
   "id": "m8-r24",
   "seccion": "m8-s20",
   "tema": "Differencing disks",
   "pide": "cuales",
   "sobre": "Un laboratorio necesita diez máquinas virtuales con el mismo Windows Server 2012 base y tiene poco espacio en disco. ¿Cuál de las siguientes afirmaciones describe correctamente la solución con differencing disks?",
   "opciones": [
    {
     "t": "Se enlazan varios differencing disks a un solo parent disk, que no se puede modificar, y se ahorra espacio a costa de performance.",
     "v": true
    },
    {
     "t": "Se enlaza un differencing disk por parent, porque un parent admite un solo hijo, y se gana performance a costa de espacio.",
     "v": false
    },
    {
     "t": "Se enlazan varios differencing disks a un parent que se puede seguir actualizando para que los cambios lleguen a todas las VM.",
     "v": false
    },
    {
     "t": "Se crea un VHD de tamaño fijo por VM y se usa Inspect Disk para que todos compartan los bloques comunes del SO.",
     "v": false
    }
   ],
   "explicacion": "Correcta: p50 dice que el differencing disk reduce el espacio de almacenamiento con la penalidad de un costo en la performance, que se pueden enlazar múltiples differencing disks a un solo parent y que no se puede modificar un parent. Incorrectas: la de un hijo por parent contradice eso e invierte el costo; la del parent actualizable contradice que no se puede modificar; e Inspect Disk sirve para reconectar differencing disks a un parent perdido, no para compartir bloques entre discos fijos."
  },
  {
   "id": "m8-r25",
   "seccion": "m8-s20",
   "tema": "Mantenimiento de discos virtuales",
   "pide": "cuales",
   "sobre": "Un administrador revisa qué operaciones de mantenimiento puede hacer sobre los discos de sus máquinas virtuales. ¿Cuál o cuáles de las siguientes operaciones admite Hyper-V según la cátedra?",
   "opciones": [
    {
     "t": "Convertir un VHD de tamaño fijo a expansión dinámica y uno de expansión dinámica a tamaño fijo.",
     "v": true
    },
    {
     "t": "Expandir un VHD, tanto si es de expansión dinámica como si es de tamaño fijo.",
     "v": true
    },
    {
     "t": "Reducir un VHD, tanto si es de expansión dinámica como si es de tamaño fijo.",
     "v": false
    },
    {
     "t": "Convertir de VHD a VHDX, pero no de VHDX a VHD, porque el cambio de formato es en un solo sentido.",
     "v": false
    }
   ],
   "explicacion": "Correctas: p49 lista convertir de fijo a dinámico y de dinámico a fijo, y expandir un VHD dinámico o fijo. Incorrectas: reducir sólo se puede sobre un VHD dinámico, no sobre uno fijo; y la conversión de formato es en las dos direcciones, de VHD a VHDX y de VHDX a VHD. La asimetría de la diapositiva está en el tamaño (reducir sólo el dinámico), no en los formatos."
  },
  {
   "id": "m8-r26",
   "seccion": "m8-s21",
   "tema": "Snapshots",
   "pide": "cuales",
   "sobre": "Antes de aplicar un update riesgoso a una máquina virtual en producción, el administrador toma una snapshot. ¿Cuál de las siguientes afirmaciones describe correctamente lo que ocurre?",
   "opciones": [
    {
     "t": "Se crea una copia en un punto del tiempo que no afecta a la VM en ejecución y que guarda sólo los cambios en un archivo .avhd.",
     "v": true
    },
    {
     "t": "Se crea una copia completa de todos los archivos de la VM, por lo que restaurarla no necesita los archivos originales.",
     "v": false
    },
    {
     "t": "Hay que detener la VM antes de tomarla, porque la snapshot congela el estado de la máquina virtual en ejecución.",
     "v": false
    },
    {
     "t": "Se mueve la VM en tiempo real a otro servidor físico para poder volver a la versión anterior si el update falla.",
     "v": false
    }
   ],
   "explicacion": "Correcta: p51, la snapshot es una copia en un punto del tiempo, no afecta el estado de la VM en ejecución y el archivo de las diferencias es .avhd. Incorrectas: no es una copia completa, porque restaurar requiere la foto original más la foto de cambios; no hace falta detener la VM, justamente no la afecta; y mover la VM en tiempo real a otro servidor es Live Migration (p35), que no permite volver atrás."
  },
  {
   "id": "m8-r27",
   "seccion": "m8-s14",
   "tema": "Dimensionamiento del servidor Hyper-V",
   "pide": "cuales",
   "sobre": "Una empresa va a comprar un servidor para instalar el rol Hyper-V y alojar varias máquinas virtuales. ¿Cuál o cuáles de los siguientes requisitos de dimensionamiento indica la cátedra?",
   "opciones": [
    {
     "t": "Un procesador de plataforma x64 que soporte virtualización asistida por hardware y Data Execution Protection.",
     "v": true
    },
    {
     "t": "Para el subsistema de red, generalmente varias placas de red en el servidor de virtualización.",
     "v": true
    },
    {
     "t": "Una única placa de red, porque los switches virtuales reemplazan a las placas físicas del servidor.",
     "v": false
    },
    {
     "t": "Un almacenamiento cuyas I/O por segundo no importan, porque cada VM tiene su propio archivo VHD.",
     "v": false
    }
   ],
   "explicacion": "Correctas: p41 pide un procesador x64 con virtualización asistida por hardware y Data Execution Protection, y para el subsistema de red generalmente varias placas de red. Incorrectas: la de una única placa contradice esa línea, y el switch externo justamente se apoya en adaptadores físicos; y la del almacenamiento contradice p41, que dice que a mayor cantidad de VM es necesario mejorar la cantidad de I/O por segundo."
  },
  {
   "id": "m8-r28",
   "seccion": "m8-s5",
   "tema": "Motivos y beneficios de virtualizar",
   "pide": "cuales",
   "sobre": "Una empresa evalúa virtualizar su datacenter y pide argumentos al área de infraestructura. ¿Cuál o cuáles de los siguientes son motivos o beneficios de la virtualización que plantea la cátedra?",
   "opciones": [
    {
     "t": "Consolidar servidores: menos equipos físicos implican menor inversión y menores gastos de consumo eléctrico y aire acondicionado.",
     "v": true
    },
    {
     "t": "Mejoras operacionales, como las snapshots y la posibilidad de fijar los discos a estados no persistentes.",
     "v": true
    },
    {
     "t": "Seguir ejecutando software heredado de sistemas antiguos, virtualizado sobre sistemas modernos.",
     "v": true
    },
    {
     "t": "Que los invitados usen siempre el mismo SO que el anfitrión, lo que simplifica la administración y las licencias.",
     "v": false
    }
   ],
   "explicacion": "Correctas: la consolidación de servidores con menor inversión y gastos (p14), las mejoras operacionales con snapshots y discos en estados no persistentes (p13) y la ejecución de software heredado (p16) están entre los motivos de la cátedra. Incorrecta: p17 dice lo contrario, uno de los beneficios es que las máquinas invitadas pueden usar distintos SO; el “mismo SO que el anfitrión” es una limitación de la virtualización a nivel de SO."
  },
  {
   "id": "m8-r29",
   "seccion": "m8-s12",
   "tema": "VDI vs virtualización de la presentación",
   "pide": "cuales",
   "sobre": "Un call center quiere que cada operador tenga su propia máquina virtual con un sistema operativo cliente, ejecutada de forma centralizada en un cluster de servidores. ¿Qué tecnología o tecnologías corresponden al caso?",
   "opciones": [
    {
     "t": "VDI, la virtualización de escritorio, donde los usuarios son asignados a sus propias máquinas virtuales con un SO cliente.",
     "v": true
    },
    {
     "t": "La virtualización de la presentación, donde cada operador recibe su propia máquina virtual con un SO cliente dentro del servidor.",
     "v": false
    },
    {
     "t": "App-V, que despliega desde el servidor un escritorio completo con su SO cliente cada vez que el operador lo necesita.",
     "v": false
    },
    {
     "t": "La virtualización a nivel de SO, donde cada operador recibe una instancia del SO cliente con el kernel del anfitrión.",
     "v": false
    }
   ],
   "explicacion": "Correcta: VDI (p32 y p38) asigna a los usuarios sus propias máquinas virtuales con un SO cliente, que corren en un cluster de servidores de forma centralizada. Incorrectas: en la virtualización de la presentación los usuarios se logean sobre el servidor en sesiones separadas, sin una VM por usuario; App-V despliega aplicaciones, no escritorios completos; y la virtualización a nivel de SO comparte el kernel del anfitrión y no está entre las formas de virtualizar escritorios de p38."
  },
  {
   "id": "m8-r30",
   "seccion": "m8-s8",
   "tema": "Otros tipos de virtualización",
   "pide": "cuales",
   "sobre": "Un administrador clasifica las tecnologías que usa la empresa según los tipos de virtualización de la cátedra. ¿Cuál o cuáles de las siguientes clasificaciones son correctas?",
   "opciones": [
    {
     "t": "Wine es virtualización de bibliotecas: un subconjunto de la API Win32 para ejecutar aplicaciones Windows en Linux, FreeBSD o Solaris.",
     "v": true
    },
    {
     "t": "La Java Virtual Machine es un ejemplo de virtualización de aplicaciones, igual que Softricity, Thinstall o Altiris.",
     "v": true
    },
    {
     "t": "Wine es virtualización de aplicaciones, porque arma un pequeño entorno virtual para cada aplicación de Windows.",
     "v": false
    },
    {
     "t": "RAID y LVM son virtualización de plataforma, porque crean una máquina virtual de almacenamiento para el SO invitado.",
     "v": false
    }
   ],
   "explicacion": "Correctas: p30 pone a Wine como ejemplo de virtualización de bibliotecas (subconjunto de la API Win32) y p31 pone a la JVM, Softricity, Thinstall y Altiris como ejemplos de virtualización de aplicaciones. Incorrectas: Wine no es de aplicaciones, es la trampa de ubicación más probable de este grupo; y RAID y LVM son virtualización de almacenamiento (p30) y de recursos (p19), no de plataforma, que es la que crea una máquina virtual con un SO invitado."
  }
 ],
 "desarrollo": [
  {
   "id": "m8-d01",
   "seccion": "m8-s4",
   "real": null,
   "pregunta": "Acerca de la virtualización: a) Defina qué es un hipervisor y describa los hipervisores Tipo 1 y Tipo 2, dando al menos dos ejemplos de cada uno. b) Enumere los tipos de virtualización de plataforma; describa cada uno, exprese un ejemplo y mencione sus ventajas y desventajas.",
   "modelo": "\n<h4>a) Hipervisor y sus tipos</h4>\n<p><b>Definición.</b> El hipervisor o Virtual Machine Manager (VMM) es el software de virtualización; se ejecuta como parte del SO anfitrión o es el anfitrión (M8 p7). Permite que distintos SO, tareas y configuraciones coexistan en una misma máquina física, abstrae los recursos físicos del anfitrión para las VM, garantiza aislamiento entre los invitados y proporciona una interfaz única para el hardware (p9).</p>\n<p><b>Tipo 1 (nativo o bare-metal).</b> Se ejecuta directamente sobre el hardware y gestiona los SO invitados. El SO que corre sobre el hipervisor se llama Dominio de Control; los invitados son Dominios Lógicos. Capas: hardware real → hipervisor → VMs. Ejemplos: Xen, Citrix XenServer, KVM, VMware ESX/ESXi, Microsoft Hyper-V, Proxmox.</p>\n<p><b>Tipo 2 (hosted).</b> Se ejecuta en el entorno convencional de un SO: es una capa de software sobre el SO anfitrión. Capas: hardware real → SO anfitrión → software de virtualización → VMs (hardware virtual, SO huésped, aplicaciones). Ejemplos: VMware Workstation, VMware Server, VirtualBox, QEMU, Microsoft Virtual PC.</p>\n<p><b>Diferencia.</b> En el tipo 2 hay un SO anfitrión entre el hardware y el hipervisor; en el tipo 1 el hipervisor es la primera capa sobre el hardware.</p>\n<p><b>Ejemplo.</b> En el TP1 se usa VirtualBox (tipo 2) sobre el SO de la PC del laboratorio; en el TP8 se instala el rol Hyper-V (tipo 1) en Windows Server 2012, cuya capa hypervisor tiene acceso directo al hardware.</p>\n<h4>b) Tipos de virtualización de plataforma</h4>\n<p>La virtualización de plataforma crea una máquina virtual con una combinación de hardware y software, en la que se instala un invitado, normalmente un SO completo (p18). Tipos (p20):</p>\n<ol>\n<li><b>Emulación o simulación</b>: la VM simula un hardware completo y admite invitados de arquitecturas de CPU completamente diferentes a la del anfitrión. Ej.: Bochs, PearPC, QEMU sin aceleración, MAME. Ventaja: simular hardware que no está físicamente disponible. Desventaja: bajo rendimiento, alto coste de computación.</li>\n<li><b>Nativa o completa</b>: simula hardware suficiente para que un invitado sin modificar corra aislado sobre el mismo tipo de CPU que el anfitrión; admite hipervisores tipo 1 y 2. Ej.: VirtualBox, Hyper-V, VMware Workstation, KVM+QEMU. Ventaja: flexibilidad y alto rendimiento. Desventaja: no se pueden emular otras arquitecturas.</li>\n<li><b>Asistida por hardware</b>: caso especial de la completa con ayuda del procesador: Intel VT-x (Vanderpool, 2005) y AMD-V (Pacifica, 2006), también llamadas HVM. Ventaja: mayor rendimiento en modo completa, que resulta más fácil de implementar. Requisito: aunque el procesador la incluya, hay que activarla en BIOS. Ej.: Xen + Intel VT-x.</li>\n<li><b>Paravirtualización</b>: la VM ofrece una API especial que sólo puede usar un SO invitado modificado; sus llamadas al hipervisor son hypercalls. Ej.: Xen en CPU estándar. Ventajas: mayor rendimiento que la nativa, no necesita CPU con soporte de virtualización. Desventaja: hay que modificar el SO invitado.</li>\n<li><b>A nivel de SO</b>: el anfitrión virtualiza a nivel de SO; el invitado ejecuta el mismo kernel y no existe hipervisor (virtualización ligera o virtual hosts). Ej.: Docker, FreeBSD jails, Solaris Containers, OpenVZ, LXC. Ventajas: muy rápida, capa muy ligera, rendimiento casi nativo. Desventajas: es muy difícil un aislamiento completo y no se pueden virtualizar SO diferentes.</li>\n<li><b>Otros tipos</b>: de bibliotecas (Wine: subconjunto de la API Win32 en Linux, FreeBSD o Solaris), de almacenamiento (RAID, LVM, ZFS), de aplicaciones (JVM; entorno que elimina conflictos entre aplicaciones y con el SO) y de escritorio (VDI: el escritorio como servicio, VM en un cluster centralizado; ej. VMware View).</li>\n</ol>\n"
  },
  {
   "id": "m8-d02",
   "seccion": "m8-s19",
   "real": null,
   "pregunta": "Acerca de la implementación de Hyper-V en Windows Server: a) Defina qué es un VHD y explique las diferencias entre los formatos VHD y VHDX. b) Enumere los tipos de discos virtuales, incluyendo los differencing disks: describa sus propiedades y para qué se usan. c) Describa los tipos de switch virtual, diga para qué se usa cada uno, exprese un ejemplo y explique la diferencia entre el switch interno y el privado.",
   "modelo": "\n<h4>a) VHD y formatos</h4>\n<p><b>Definición.</b> Un Virtual Hard Disk es un archivo que representa el tradicional disco rígido de un equipo (M8 p47). Existen dos formatos, vhd y vhdx; el vhdx es soportado por Windows Server 2012.</p>\n<p><b>Ventajas del VHDX sobre el VHD:</b> puede ser más grande (64 TB contra 2 TB); tiene menos probabilidades de corromperse; permite mejor alineamiento a lo largo de los sectores del disco; soporta tamaños de bloque más grandes, lo que lo hace más eficiente en determinados escenarios.</p>\n<h4>b) Tipos de discos virtuales</h4>\n<ul>\n<li><b>De expansión dinámica</b>: el archivo crece a medida que se escriben datos (agregado: ahorra espacio en el host).</li>\n<li><b>De tamaño fijo</b>: el archivo ocupa desde el principio todo su tamaño (agregado).</li>\n<li><b>Almacenamiento directamente conectado</b>: la VM usa un disco físico en vez de un archivo (agregado: disco pass-through).</li>\n<li><b>Differencing disk</b> (p50): reduce el espacio de almacenamiento con la penalidad de un costo en la performance; se pueden enlazar múltiples differencing disks a un solo parent disk; el parent no se puede modificar; Inspect Disk reconecta differencing disks a un parent perdido; se crean desde la Hyper-V Management Console. Se usa para muchas VM que comparten un SO base.</li>\n</ul>\n<p><b>Mantenimiento</b> (p49): convertir fijo↔dinámico y VHD↔VHDX, reducir un VHD dinámico, expandir un VHD dinámico o fijo.</p>\n<p><b>Ejemplo.</b> En el TP8 se crea por consola <code>Disco1.vhd</code> (VHD, Dynamically expanding, 127 GB) y por PowerShell <code>New-VHD \"C:\\MaquinasVirtuales\\MaquinaVirtual2\\Disco2.vhdx\" -sizeBytes 10GB</code>; los dos archivos ocupan mucho menos que su tamaño nominal porque son dinámicos.</p>\n<h4>c) Switches virtuales</h4>\n<p><b>Definición.</b> Un switch virtual es una versión virtual de un switch de red; hay 3 tipos (p52):</p>\n<ul>\n<li><b>Externo</b>: mapea una red con un adaptador de red o un equipo de adaptadores. Se usa cuando las VM tienen que estar en la red física.</li>\n<li><b>Interno</b>: comunica las VM entre sí y también las VM con el servidor de virtualización. Se usa en laboratorios donde el host administra las VM.</li>\n<li><b>Privado</b>: comunica las VM entre sí, pero no con el servidor de virtualización. Se usa para redes aisladas sólo entre VM.</li>\n</ul>\n<p>Además, los VLAN IDs extienden VLANs dentro del switch del servidor de virtualización sobre las redes externas (no son un cuarto tipo).</p>\n<p><b>Diferencia interno/privado:</b> los dos comunican VM entre sí y ninguno se mapea a una placa física; sólo el interno incluye al servidor de virtualización.</p>\n<p><b>Ejemplo.</b> TP8: con el Virtual Switch Manager se crean “Red externa” (mapeada a la placa física), “Red privada” (Private network) y “Red interna” (Internal network); <i>MaquinaVirtual1</i> y <i>MaquinaVirtual2</i> se conectan a la red privada, así se ven entre ellas pero no con el host.</p>\n"
  }
 ]
});
