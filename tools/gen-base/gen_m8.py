#!/usr/bin/env python3
# Genera /home/claude/aso2-estudio/data/m8.js
import json

S = []  # secciones

def sec(n, titulo, estrellas, pags, html):
    S.append({"id": f"m8-s{n}", "titulo": titulo, "estrellas": estrellas, "pags": pags, "html": html})

AG = lambda t: f'<div class="agregado"><b>Agregado</b><p>{t}</p></div>'
DEF = lambda term, txt, src: f'<div class="def"><b>{term}</b><p>{txt}</p><span class="src">{src}</span></div>'
TR = lambda t: f'<div class="trampa"><b>Así lo tomaría la cátedra</b><p>{t}</p></div>'
EJ = lambda t: f'<div class="ej"><b>Ejemplo</b><p>{t}</p></div>'

# ---------------------------------------------------------------- s1
sec(1, "Definición de virtualización", 1, "p3", f"""
<p>Un servidor físico dedicado a un solo servicio desperdicia la mayor parte de su CPU, memoria y disco. La virtualización resuelve eso: hace que <b>un</b> recurso físico se comporte como <b>varios</b> recursos lógicos independientes.</p>
{DEF("Virtualización", "Combinación de hardware y software que permite a un recurso físico funcionar como múltiples recursos lógicos. Podemos definirla también como “la abstracción o la multiplexación de un recurso físico”.", "M8 p3")}
<h4>La idea común a todas las tecnologías</h4>
<ul>
<li>Todas tienen como factor común <b>ocultar detalles técnicos a través de la encapsulación</b>.</li>
<li>La virtualización <b>crea una interfaz externa que esconde una implementación subyacente</b>: el software de arriba ve “una máquina” (o un disco, o una red) y no sabe cómo está implementada abajo.</li>
</ul>
<p>Las dos palabras clave de la segunda definición: <b>abstracción</b> (el invitado ve una interfaz, no el hardware real) y <b>multiplexación</b> (un mismo recurso físico se reparte entre varios consumidores).</p>
{EJ("En el TP8 una sola máquina con el rol Hyper-V ejecuta <i>MaquinaVirtual1</i> y <i>MaquinaVirtual2</i>: un único procesador, una única memoria y un único disco físico funcionan como dos equipos lógicos, cada uno con su disco (<code>Disco1.vhd</code>, <code>Disco2.vhdx</code>) y su memoria (1024 MB).")}
""")

# ---------------------------------------------------------------- s2
sec(2, "Evolución histórica", 1, "p4–6", f"""
<p>Sirve para entender por qué la virtualización “desapareció” en los ’80 y volvió con fuerza: es una respuesta a cuánto cuesta el hardware y cuánto se lo aprovecha.</p>
<h4>Décadas (p4)</h4>
<ul>
<li><b>Años ’60</b>: se acuña el término (también conocido como <b>“pseudo máquina”</b>). Durante los ’60 y ’70 fue una idea muy popular.</li>
<li><b>Años ’70</b>: IBM desarrolla sistemas con soporte de virtualización: <b>IBM System/360</b>, <b>IBM VM/370</b>. Un componente llamado <b>Virtual Machine Monitor (VMM)</b> ejecutaba varias instancias de SO sobre el hardware real.</li>
<li><b>Años ’80</b>: no pareció tan buena idea: hardware barato, PCs, sistemas operativos multiusuario.</li>
<li><b>Fines de los ’90</b>: la idea vuelve a cobrar sentido.</li>
</ul>
<h4>Hitos (p5–6)</h4>
<div class="tbl"><table><thead><tr><th>Año</th><th>Hito</th></tr></thead><tbody>
<tr><td>1998</td><td>Se funda VMware.</td></tr>
<tr><td>1999</td><td>VMware lanza su primer producto, VMware Workstation.</td></tr>
<tr><td>2003</td><td>Primera versión de Xen.</td></tr>
<tr><td>2005</td><td>Intel introduce VT-x (<b>Vanderpool</b>) en x86.</td></tr>
<tr><td>2006</td><td>AMD introduce AMD-V (<b>Pacifica</b>).</td></tr>
<tr><td>2007</td><td>KVM se integra en el kernel oficial de Linux 2.6.20. VirtualBox Open Source Edition (OSE) se libera como software libre.</td></tr>
<tr><td>2008</td><td>Red Hat compra Qumranet (la empresa detrás de KVM). Sun Microsystems compra Innotek (la de VirtualBox). VMware convierte ESXi en freeware. Microsoft lanza la versión final de Hyper-V.</td></tr>
<tr><td>2010</td><td>VirtualBox pasa a llamarse Oracle VM VirtualBox.</td></tr>
<tr><td>2011</td><td>Partes de Xen entran al kernel de Linux 2.6.37; integración completa en la versión 3.0.</td></tr>
<tr><td>2013</td><td>Se libera el código de Docker.</td></tr>
</tbody></table></div>
<p>Para no mezclar: <b>Vanderpool = Intel VT-x (2005)</b>; <b>Pacifica = AMD-V (2006)</b>. Las mismas dos tecnologías reaparecen en la virtualización asistida por hardware (s7).</p>
""")

# ---------------------------------------------------------------- s3
sec(3, "Conceptos básicos: anfitrión, invitado, hipervisor y VM", 1, "p7–9", f"""
<p>Para hablar de virtualización hace falta nombrar las piezas: quién controla el hardware real, quién corre “adentro” y qué software los separa.</p>
{DEF("Anfitrión (host)", "Es el Sistema Operativo que ejecuta el software de virtualización. El SO anfitrión controla el hardware real.", "M8 p7")}
{DEF("Invitado o huésped (guest)", "Es el SO virtualizado. Puede haber varios SO invitados en un mismo anfitrión.", "M8 p7")}
{DEF("Hipervisor / Virtual Machine Manager (VMM)", "Al software de virtualización se le denomina: Hipervisor o Virtual Machine Manager (VMM). El Hipervisor se ejecuta como parte del sistema operativo anfitrión o es el anfitrión.", "M8 p7")}
{DEF("Máquina Virtual (VM)", "A una instancia del hardware virtualizado se la conoce como Máquina Virtual o VM. Los SO invitados corren dentro de una VM.", "M8 p8")}
<p>Regla de convivencia (p7): <b>los invitados no deben interferir ni entre ellos ni con el anfitrión</b>.</p>
<p>Ojo con la sigla: en p4 VMM es <i>Virtual Machine <b>Monitor</b></i> (el componente de IBM) y en p7 es <i>Virtual Machine <b>Manager</b></i>. Las dos formas están en el material.</p>
<h4>Figura de p8 (transcripción)</h4>
<p>Arriba, seis servidores virtuales rotulados <i>Aplicaciones</i>, <i>File</i>, <i>Oracle</i>, <i>Unix</i>, <i>E-Mail</i> y <i>Web</i>, cada uno con sus propios íconos de CPU, memoria, NIC y disco. Debajo, una capa en forma de embudo rotulada <b>Hypervisor</b>, y en la base <b>un único servidor físico</b> con su <i>CPU</i>, <i>Memory</i>, <i>NIC</i> y <i>Disk</i>. Muestra la multiplexación: el hipervisor reparte un solo hardware entre seis máquinas lógicas.</p>
<h4>Qué hacen los hipervisores (p9)</h4>
<ul>
<li>Permiten que diferentes SO, tareas y configuraciones de software <b>coexistan en una misma máquina física</b>.</li>
<li><b>Abstraen los recursos físicos</b> de la máquina anfitriona para las distintas VM.</li>
<li>Garantizan un <b>nivel de aislamiento</b> entre los invitados.</li>
<li>Proporcionan una <b>interfaz única para el hardware</b>.</li>
</ul>
""")

# ---------------------------------------------------------------- s4
sec(4, "Tipos de hipervisor: tipo 1 y tipo 2", 2, "p10–11", f"""
<p>No todos los hipervisores están en el mismo lugar: algunos son la primera capa sobre el hardware y otros son un programa más del SO. Eso cambia quién controla el hardware y cuántas capas hay entre la VM y el metal.</p>
{DEF("Tipo 1 (“nativo” o “bare-metal”)", "El hypervisor se ejecuta directamente sobre el hardware y gestiona los SO invitados. Al SO se le llama Dominio de Control y se ejecuta sobre el hypervisor. Los invitados son Dominios Lógicos. Ejemplos: Xen, Citrix XenServer, KVM, VMware ESX/ESXi, Microsoft Hyper-V, Proxmox.", "M8 p10")}
{DEF("Tipo 2 (“hosted”)", "El hypervisor se ejecuta en el entorno convencional de un SO. El hipervisor representa una capa software que se ejecuta sobre el SO anfitrión. Ejemplos: VMware Workstation, VMware Server, VirtualBox, QEMU, Microsoft Virtual PC.", "M8 p10")}
<h4>Diagrama de p11 (transcripción)</h4>
<ul>
<li><b>Hipervisor Tipo 1</b>, de abajo hacia arriba: <i>Hardware real</i> → <i>Hipervisor</i> → varias VM, cada una con <i>Hardware</i> → <i>Sistema operativo</i> → <i>Aplicaciones</i>.</li>
<li><b>Hipervisor Tipo 2</b>, de abajo hacia arriba: <i>Hardware real</i> → <i>Sistema Operativo (anfitrión)</i> → <i>Software de virtualización</i> → varias VM, cada una con <i>Hardware virtual</i> → <i>Sistema operativo (huésped)</i> → <i>Aplicaciones</i>.</li>
</ul>
<p>La diferencia se ve en una capa: en el tipo 2 hay un <b>SO anfitrión entre el hardware real y el software de virtualización</b>; en el tipo 1, no.</p>
<div class="tbl"><table><thead><tr><th></th><th>Tipo 1 (nativo / bare-metal)</th><th>Tipo 2 (hosted)</th></tr></thead><tbody>
<tr><td>Dónde corre</td><td>Directamente sobre el hardware</td><td>En el entorno convencional de un SO, como capa de software sobre el SO anfitrión</td></tr>
<tr><td>Capas (p11)</td><td>Hardware real → Hipervisor → VMs</td><td>Hardware real → SO anfitrión → Software de virtualización → VMs</td></tr>
<tr><td>Nombre del SO de gestión</td><td>Dominio de Control (corre sobre el hypervisor)</td><td>SO anfitrión (debajo del hipervisor)</td></tr>
<tr><td>Nombre de los invitados</td><td>Dominios Lógicos</td><td>SO huésped</td></tr>
<tr><td>Ejemplos de la cátedra</td><td>Xen, Citrix XenServer, KVM, VMware ESX/ESXi, Microsoft Hyper-V, Proxmox</td><td>VMware Workstation, VMware Server, VirtualBox, QEMU, Microsoft Virtual PC</td></tr>
</tbody></table></div>
{TR("M8 nunca apareció en los 5 exámenes analizados; esto es lo que más se presta a un “encierre las verdaderas”. Las trampas probables: <b>Hyper-V es tipo 1</b> aunque se agregue como un rol de Windows Server (p40: “tiene una capa Hypervisor, que tiene acceso directo al hardware”); <b>Microsoft Virtual PC es tipo 2</b> (mismo fabricante, otro tipo); <b>VMware Workstation y VMware Server son tipo 2</b>, pero <b>VMware ESX/ESXi es tipo 1</b>; invertir “Dominio de Control” y “Dominios Lógicos”.")}
{AG("Por qué Hyper-V es tipo 1 si se instala “sobre” Windows: al agregar el rol, el hipervisor pasa a ejecutarse directamente sobre el hardware y el Windows que ya estaba queda corriendo encima, como el SO de gestión (lo que la diapositiva llama Dominio de Control). Por eso el TP8 pide reiniciar el servidor al instalar el rol. Además: la clasificación de KVM como tipo 1 es la de la cátedra; parte de la bibliografía lo discute porque se integra al kernel de Linux. Para el examen, usá la clasificación de la diapositiva.")}
{EJ("TP1: VirtualBox sobre tu Windows/Linux de escritorio es <b>tipo 2</b> (el SO de tu PC es el anfitrión). TP8: el rol Hyper-V en Windows Server 2012 es <b>tipo 1</b>.")}
""")

# ---------------------------------------------------------------- s5
sec(5, "¿Por qué virtualizar? Motivos y beneficios", 1, "p12–17", f"""
<p>Justifica la inversión: qué problemas operativos y de costos resuelve virtualizar un datacenter.</p>
<h4>Motivos (p12–16)</h4>
<ol>
<li><b>Aislamiento</b>: aísla aplicaciones/servicios y usuarios sobre la misma máquina para que no interfieran entre sí. Es fácil conseguir la meta de “un servicio, una máquina”. Un entorno virtualizado es un espacio ideal para probar SO y/o aplicaciones.</li>
<li><b>Mejoras operacionales</b>: otras formas de gestionar la infraestructura, que reducen el tiempo de aprovisionamiento, configuración, monitorización y administración. <b>Snapshots</b>: reflejan el estado del sistema y una VM puede cambiar entre estados restaurándolas en cuestión de segundos. Posibilidad de fijar los discos a <b>estados no persistentes</b>: al reiniciar, el disco vuelve al estado original. Velocidad de despliegue de servidores muy alta.</li>
<li><b>Consolidación de los servidores y optimización de la infraestructura</b>: se aprovecha más el hardware existente; varios servidores/servicios en una misma máquina (email, DNS, web, BD, etc.); fácil cumplir “un servicio, una máquina”; menos servidores implican menor inversión y menores gastos (instalaciones, consumo eléctrico, aire acondicionado, etc.).</li>
<li><b>Alta disponibilidad</b>: recuperación rápida ante caídas, copias de seguridad de sistemas completos, <b>migración de entornos virtuales entre máquinas físicas sin interrupción del servicio</b>; facilidad en el balanceo de carga y en la actualización de hardware.</li>
<li><b>Mejoras en la gestión y seguridad de entornos de escritorio</b>: despliegue, gestión y monitorización de escritorios locales o remotos, bajo cualquier SO.</li>
<li><b>Ejecución de software heredado</b>: seguir ejecutando software de sistemas antiguos, virtualizado en sistemas modernos.</li>
<li><b>Evaluación y prueba de SO y aplicaciones</b>.</li>
<li><b>Green Computing</b>: favorecer el menor consumo de energía y la menor generación de calor en los datacenters.</li>
</ol>
<p>Nota de conteo: la cátedra numera del 1 al 7 pero <b>repite el 4</b> (Alta Disponibilidad en p15 y Gestión de escritorio en p16), así que la lista tiene 8 ítems. Si te piden “al menos N motivos”, nombrá los ocho.</p>
<h4>Beneficios (p17)</h4>
<ul>
<li>Es <b>transparente</b> a los usuarios.</li>
<li>Las máquinas invitadas pueden usar <b>distintos SO</b>.</li>
<li>Se usa en forma <b>más eficiente el hardware</b>.</li>
<li>Se pueden <b>aislar</b> servicios y aplicaciones.</li>
<li><b>Consolida</b> las cargas de trabajo.</li>
<li><b>Facilita el despliegue de servidores</b>: plantillas de máquinas virtuales; portal de máquinas virtuales de autoservicio.</li>
</ul>
<p>El motivo 4 (migrar entre máquinas físicas sin interrumpir el servicio) es exactamente lo que implementa <b>Live Migration</b> (s10); el motivo 2 (snapshots) se ve en s21.</p>
""")

# ---------------------------------------------------------------- s6
sec(6, "Virtualización de plataforma vs virtualización de recursos", 1, "p18–19", f"""
<p>“Virtualizar” no siempre es crear una máquina entera: a veces se virtualiza un solo recurso (un disco, una red). La cátedra separa los dos grandes grupos.</p>
{DEF("1. Virtualización de plataforma", "Consiste en la creación de una máquina virtual utilizando una combinación de hardware y software. Se lleva a cabo a través de un software de virtualización. Dicho software actúa de host o anfitrión y simula un determinado entorno computacional (máquina virtual). En esta máquina virtual se instala un software guest o invitado, normalmente un sistema operativo completo. Instalado de la misma manera que si lo estuviera en una máquina real. La simulación debe ser lo suficientemente robusta como para soportar todas las interfaces externas del software invitado, incluidos, en algunos casos, drivers de hardware.", "M8 p18")}
{DEF("2. Virtualización de recursos", "Es la que involucra la simulación de recursos, como volúmenes de almacenamiento, espacios de nombres y recursos de red.", "M8 p19")}
<div class="tbl"><table><thead><tr><th></th><th>De plataforma</th><th>De recursos</th></tr></thead><tbody>
<tr><td>Qué se simula</td><td>Una máquina completa (entorno computacional)</td><td>Un recurso: volúmenes de almacenamiento, espacios de nombres, recursos de red</td></tr>
<tr><td>Qué se instala adentro</td><td>Un invitado, normalmente un SO completo, como en una máquina real</td><td>Nada: el recurso se usa directamente</td></tr>
<tr><td>Ejemplos de la cátedra</td><td>Los 6 tipos de s7–s8 (emulación, completa, asistida por HW, paravirtualización, nivel SO, otros)</td><td>Discos RAID y gestores de volúmenes (Linux LVM); SAN; VPN; sistemas multiprocesador y multinúcleo; clusters, grid computing, cloud computing</td></tr>
</tbody></table></div>
<p>Conexión con otras unidades: RAID y SAN (M5) y VPN (M7) son, según esta diapositiva, <b>virtualización de recursos</b>.</p>
""")

# ---------------------------------------------------------------- s7
sec(7, "Tipos de virtualización de plataforma (1 a 5)", 2, "p20–29", f"""
<p>Hay distintas formas de engañar a un SO invitado para que crea que tiene una máquina propia. Cada una paga un precio distinto: rendimiento, necesidad de modificar el invitado, de tener soporte en la CPU o de compartir kernel.</p>
<h4>Los 6 tipos (p20)</h4>
<ol><li>Emulación o simulación.</li><li>Virtualización nativa o completa.</li><li>Virtualización asistida por hardware.</li><li>Paravirtualización.</li><li>Virtualización a nivel de sistema operativo.</li><li>Otros tipos (s8).</li></ol>
<h4>Gráfico de p21 (transcripción)</h4>
<ul>
<li><b>Emulación</b>: <i>Hardware</i> → <i>Hardware VM A</i> y <i>Hardware VM B</i> (cada VM tiene su hardware simulado) → <i>Guest OS</i> → <i>Apps</i>.</li>
<li><b>Virtualización total</b>: <i>Hardware</i> → <i>Hypervisor (VMM)</i> → varios <i>Guest OS</i> con sus <i>Apps</i>, más un bloque <i>Mgmt</i> (gestión).</li>
<li><b>Paravirtualización</b>: <i>Hardware</i> → <i>Hypervisor (VMM)</i> → varios <i>Modified Guest OS</i> con sus <i>Apps</i>, más <i>Mgmt</i>.</li>
<li><b>Virtualización Sistema Operativo</b>: <i>Hardware</i> → un único <i>Operating System</i> → varios <i>Private server</i>. <b>No hay hipervisor.</b></li>
</ul>

<h4>1. Emulación (p22)</h4>
{DEF("Emulación", "La máquina virtual simula un hardware completo. La VM admite SO invitados para arquitecturas de CPU completamente diferentes a la CPU del SO anfitrión. Un emulador permite ejecutar programas en una plataforma diferente para la que fueron escritos.", "M8 p22")}
<ul><li><b>Ejemplos</b>: Bochs, PearPC (emulador PowerPC para x86), QEMU sin aceleración, MAME (emulador de hardware de máquinas recreativas).</li>
<li><b>Ventajas</b>: simular hardware que no está físicamente disponible.</li>
<li><b>Desventajas</b>: bajo rendimiento, alto coste de computación.</li></ul>

<h4>2. Virtualización nativa o completa (p23–24)</h4>
{DEF("Virtualización nativa o completa", "La máquina virtual simula un hardware suficiente para poder permitir a un sistema operativo invitado sin modificar, correr de forma aislada sobre el mismo tipo de CPU que la máquina anfitriona. En virtualización nativa, tanto el sistema anfitrión como el sistema operativo invitado se ejecutan sobre la misma CPU. Se consigue un alto rendimiento, ya que no es necesario emular todo el entorno.", "M8 p23")}
<ul><li>Se pueden utilizar <b>hipervisores tipo 1 y tipo 2</b>.</li>
<li><b>Ejemplos</b>: Parallels Workstation, Parallels Desktop for Mac, VirtualBox, Microsoft Hyper-V, VMware Workstation, VMware Server (formerly GSX Server), KVM+QEMU, Parallels Desktop, QEMU, Microsoft Virtual PC, Microsoft Virtual Server, Win4Lin Pro, Xen + Intel VT-x.</li>
<li><b>Ventajas</b>: flexibilidad y un alto rendimiento.</li>
<li><b>Desventajas</b>: no se pueden emular otras arquitecturas.</li></ul>

<h4>3. Virtualización asistida por hardware (p25–26)</h4>
{DEF("Virtualización asistida por hardware", "Es un caso especial de la virtualización completa en la que se cuenta con ayuda del procesador. Intel con su tecnología VT-x y AMD con AMD-V proporcionan ayuda por hardware al software de virtualización.", "M8 p25")}
<ul><li>Incluidas en 2005 (Intel) y 2006 (AMD). Intel Virtualization Technology (<b>Intel VT-x</b>), codename <b>Vanderpool</b>. AMD Virtualization (<b>AMD-V</b>), codename <b>Pacifica</b>.</li>
<li>Permiten a los hipervisores un <b>rendimiento mayor en modo virtualización completa</b>; así la virtualización completa es mucho más fácil de implementar y ofrece mayor rendimiento.</li>
<li><b>Aunque el procesador la incluya, hay que activarla en BIOS.</b></li>
<li>A estas extensiones x86 también se las llama, de forma neutral respecto del fabricante, <b>HVM (Hardware Virtual Machine)</b>.</li></ul>
<p>La cátedra no le pone un renglón de “Ventajas/Desventajas” a este tipo. Lo que dice la diapositiva hace de ventaja (mayor rendimiento, completa más fácil de implementar) y de requisito (procesador con VT-x/AMD-V, activado en BIOS). Hyper-V lo exige: ver dimensionamiento (s14).</p>

<h4>4. Paravirtualización (p27)</h4>
{DEF("Paravirtualización", "La máquina virtual no necesariamente simula un hardware, sino que ofrece un API especial que solo puede utilizarse en un sistema operativo invitado modificado. Las llamadas del sistema operativo invitado al hypervisor se denominan hypercalls.", "M8 p27")}
<ul><li><b>Ejemplos</b>: Xen en CPU estándar.</li>
<li><b>Ventajas</b>: mayor rendimiento que la virtualización nativa; no se necesita una CPU con soporte para virtualización.</li>
<li><b>Desventajas</b>: hay que modificar el SO invitado.</li></ul>

<h4>5. Virtualización a nivel sistema operativo (p28–29)</h4>
{DEF("Virtualización a nivel de SO", "El SO anfitrión virtualiza el hardware a nivel de SO. Esto permite que varios SO virtuales se ejecuten de forma aislada en un mismo servidor físico. El SO invitado ejecuta el mismo kernel que el anfitrión, de hecho son el mismo SO. Básicamente se consigue la virtualización instanciando la imagen del SO (tal como lo ven las aplicaciones), no existe un hypervisor.", "M8 p28")}
<ul><li>También se la conoce como <b>virtualización ligera</b> o <b>virtual hosts</b>.</li>
<li><b>Ejemplos</b>: Docker, FreeBSD jails, Solaris Containers, OpenVZ, Linux-VServer, LXC (Linux Containers), AIX Workload Partitions, Parallels Virtuozzo Containers, iCore Virtual Accounts.</li>
<li><b>Ventajas</b>: muy rápida, capa de virtualización muy ligera, rendimiento muy cercano al nativo.</li>
<li><b>Desventajas</b>: muy difícil implementar un aislamiento completo. No se pueden virtualizar diferentes SO.</li></ul>

<h4>Tabla comparativa (se confunden entre sí)</h4>
<div class="tbl"><table><thead><tr><th>Tipo</th><th>¿Qué ofrece la VM?</th><th>SO invitado</th><th>CPU / arquitectura</th><th>¿Hipervisor?</th><th>Ejemplos</th><th>Ventajas</th><th>Desventajas</th></tr></thead><tbody>
<tr><td><b>Emulación</b></td><td>Simula un hardware completo</td><td>Sin modificar</td><td>Puede ser <b>otra arquitectura</b></td><td>Emulador (cada VM con su “Hardware VM”)</td><td>Bochs, PearPC, QEMU sin aceleración, MAME</td><td>Simular hardware que no está físicamente disponible</td><td>Bajo rendimiento, alto coste de computación</td></tr>
<tr><td><b>Nativa o completa</b></td><td>Hardware “suficiente”</td><td><b>Sin modificar</b></td><td><b>Mismo tipo de CPU</b> que el anfitrión</td><td>Sí, tipo 1 o tipo 2</td><td>VirtualBox, Hyper-V, VMware Workstation, KVM+QEMU, Virtual PC, Xen + Intel VT-x…</td><td>Flexibilidad y alto rendimiento</td><td>No se pueden emular otras arquitecturas</td></tr>
<tr><td><b>Asistida por HW</b></td><td>Caso especial de la completa, con ayuda del procesador</td><td>Sin modificar</td><td>Requiere Intel VT-x (Vanderpool) o AMD-V (Pacifica), <b>activado en BIOS</b></td><td>Sí</td><td>Intel VT-x, AMD-V (HVM)</td><td>Mayor rendimiento en modo completa; completa más fácil de implementar</td><td>No lista (requisito: CPU con soporte, activado en BIOS)</td></tr>
<tr><td><b>Paravirtualización</b></td><td>No necesariamente hardware: una <b>API especial</b> (hypercalls)</td><td><b>Modificado</b></td><td>CPU estándar: <b>no necesita</b> soporte de virtualización</td><td>Sí</td><td>Xen en CPU estándar</td><td>Mayor rendimiento que la nativa; sin CPU con soporte</td><td>Hay que modificar el SO invitado</td></tr>
<tr><td><b>Nivel SO</b></td><td>Instancias aisladas de la imagen del SO</td><td><b>Mismo kernel</b>: es el mismo SO</td><td>La del anfitrión</td><td><b>No existe</b> hipervisor</td><td>Docker, FreeBSD jails, Solaris Containers, OpenVZ, LXC…</td><td>Muy rápida, capa muy ligera, rendimiento casi nativo</td><td>Difícil aislamiento completo; no virtualiza SO diferentes</td></tr>
</tbody></table></div>
{TR("Pares que se prestan a inversión: emulación <b>sí</b> admite otra arquitectura / completa <b>no</b>; completa usa invitado <b>sin modificar</b> / paravirtualización lo <b>modifica</b>; paravirtualización <b>no necesita</b> CPU con soporte / asistida por HW <b>sí</b> (y hay que activarla en BIOS); nivel SO <b>no tiene</b> hipervisor y comparte kernel. Ojo con los productos que aparecen en dos tipos: QEMU sin aceleración es emulación y QEMU/KVM+QEMU es completa; Xen en CPU estándar es paravirtualización y Xen + Intel VT-x es completa.")}
""")

# ---------------------------------------------------------------- s8
sec(8, "Otros tipos de virtualización: bibliotecas, almacenamiento, aplicaciones y escritorio", 2, "p30–32", f"""
<p>El sexto grupo de la lista: virtualizaciones que no presentan una máquina entera al invitado sino una API, un pool de discos, un entorno para una sola aplicación o un escritorio servido desde el datacenter.</p>
{DEF("Virtualización de Bibliotecas", "Ejemplo: Wine; Wine es un subconjunto de la API Win32 que permite la ejecución nativa de aplicaciones Windows en otras plataformas como Linux, FreeBSD o Solaris.", "M8 p30")}
{DEF("Virtualización de Almacenamiento", "Arrays y pools de discos. Ejemplos: RAID (software y hardware), LVM en Linux, ZFS en OpenSolaris, Sistemas de Ficheros Distribuidos (OCFS2, GlusterFS, GFS, etc.), Local Storage, Windows Server, etc.", "M8 p30")}
{DEF("Virtualización de Aplicaciones", "Consiste en ejecutar una aplicación usando los recursos locales en una máquina virtual apropiada. Estas aplicaciones virtuales se ejecutan en un “pequeño” entorno virtual que le proporciona todos los componentes que necesita. El entorno actúa como una capa entre la aplicación y el sistema operativo y elimina los conflictos entre las aplicaciones y entre las aplicaciones y el sistema operativo.", "M8 p31")}
<p>Ejemplos de aplicaciones: Java Virtual Machine de Sun (JVM), Softricity, Thinstall, Altiris, Trigence. La versión de Microsoft es <b>App-V</b> (s13).</p>
{DEF("Virtualización de Escritorio (VDI)", "Virtual Desktop Infrastructure (VDI) consiste básicamente en implementar el escritorio como servicio. VDI es la infraestructura que permite hospedar un SO de escritorio dentro de una máquina virtual. Estas máquinas virtuales se ejecutan en un cluster de servidores de forma centralizada y remota. El término fue acuñado por VMware Inc.", "M8 p32")}
<p>Compañías con soluciones VDI: VMware (VMware View), Citrix, Microsoft, Oracle, Red Hat, Univention, etc. La comparación VDI vs virtualización de la presentación está en s12.</p>
<div class="tbl"><table><thead><tr><th>Otro tipo</th><th>Qué virtualiza</th><th>Ejemplos de la cátedra</th></tr></thead><tbody>
<tr><td>Bibliotecas</td><td>Una API (Win32) sobre otra plataforma</td><td>Wine (en Linux, FreeBSD o Solaris)</td></tr>
<tr><td>Almacenamiento</td><td>Arrays y pools de discos</td><td>RAID, LVM, ZFS, OCFS2, GlusterFS, GFS, Local Storage, Windows Server</td></tr>
<tr><td>Aplicaciones</td><td>Un entorno pequeño para una aplicación, entre ella y el SO</td><td>JVM, Softricity, Thinstall, Altiris, Trigence (Microsoft: App-V)</td></tr>
<tr><td>Escritorio (VDI)</td><td>Un SO de escritorio completo dentro de una VM del cluster</td><td>VMware View, Citrix, Microsoft, Oracle, Red Hat, Univention</td></tr>
</tbody></table></div>
<p>Ventajas y desventajas: la cátedra no las enumera para este grupo, salvo la de aplicaciones (“elimina los conflictos entre las aplicaciones y entre las aplicaciones y el sistema operativo”) y los beneficios de App-V (aislamiento, streaming, portabilidad, s13).</p>
{TR("Trampa de ubicación: <b>Wine es de bibliotecas</b>, no de aplicaciones; la <b>JVM es de aplicaciones</b>. El término VDI lo acuñó <b>VMware</b>. Las VM del VDI corren <b>en un cluster de servidores, de forma centralizada y remota</b>, no en el puesto del usuario.")}
""")

# ---------------------------------------------------------------- s9
sec(9, "Rendimiento y alta disponibilidad: cluster de virtualización", 1, "p33–34", f"""
<p>Si todas las VM viven en un solo servidor físico, ese servidor es un punto único de falla. El cluster reparte las VM en varios servidores y centraliza su administración.</p>
{DEF("Cluster de Virtualización", "Está compuesto por Máquinas Virtuales que se ejecutan en varios Servidores Físicos. El Software Administrador de las VM’s se ejecuta en un servidor físico separado y desde allí administra y monitorea las VM’s. Eventualmente, el Software Administrador de las VM’s se puede ejecutar en una VM sobre uno de los servidores del Cluster.", "M8 p33")}
<h4>Figura de p34 (transcripción)</h4>
<ul>
<li>Arriba, un cuadro <b>Oracle VM Manager</b> que apunta a una de las VM (el administrador corriendo dentro de una VM del cluster, el caso “eventual” del texto).</li>
<li><b>Virtual Machines</b>: muchas VM con logos de Linux, Windows y Solaris, repartidas en columnas.</li>
<li><b>Oracle VM Server Pool Members</b>: cuatro cajas <i>Server</i>, que juntas forman el <b>Production Server Pool</b>.</li>
<li>Abajo, <b>SAN, iSCSI or NFS repositories</b>: un <i>4 GB Root Repository</i> y <i>Extended Storage Repositories</i>.</li>
</ul>
<p>Lo importante de la figura: los servidores del pool usan <b>almacenamiento compartido</b> (SAN, iSCSI o NFS). Ese es el requisito que habilita Live Migration (s10).</p>
""")

# ---------------------------------------------------------------- s10
sec(10, "Live Migration", 2, "p35–36", f"""
<p>Hay que apagar un host para cambiarle el firmware, o el host está por fallar, y no querés cortar el servicio. Live Migration mueve la VM a otro servidor físico mientras sigue funcionando.</p>
{DEF("Live Migration", "Es un proceso por el cual una VM hospedada en un servidor físico, puede ser movida en tiempo real hacia otro servidor físico, sin interrumpir el acceso de los clientes.", "M8 p35")}
<p><b>Requisito</b>: es necesario que las VM compartan el almacenamiento (<b>SAN o NAS</b>).</p>
<h4>Cuándo es útil (p35)</h4>
<div class="tbl"><table><thead><tr><th>Caso</th><th>Ejemplos de la diapositiva</th></tr></thead><tbody>
<tr><td>Mantenimiento de hardware</td><td>Upgrade de firmware, upgrade de hardware, upgrade de kernel</td></tr>
<tr><td>Inminente falla en el host</td><td>Problemas de ventiladores, almacenamiento, red, o probabilidad de incendio o inundación del datacenter</td></tr>
<tr><td>Optimización de los recursos</td><td>Mover VM hacia almacenamientos más cercanos para reducir la latencia de red; mover VM a otro servidor físico para ahorrar energía o por necesidad de mejor performance de los procesadores</td></tr>
</tbody></table></div>
<h4>Figura de p36 (transcripción)</h4>
<p>Dos nodos de cluster (el izquierdo rotulado <i>Cluster Node 1</i>), cada uno con una <i>Virtual Machine</i>. Entre las dos VM, una flecha <b>Memory Sync</b> de izquierda a derecha. Debajo, un único <b>VHD</b> en <b>Network Storage</b>, conectado a los dos nodos. A la izquierda, un cliente (monitor) conectado por red a ambos nodos.</p>
{AG("Lectura de la figura: lo que viaja de un nodo al otro es la <b>memoria</b> de la VM (Memory Sync), no el disco; el disco no se copia porque el VHD ya está en el almacenamiento de red que ven los dos nodos. Por eso el almacenamiento compartido es obligatorio.")}
{TR("Probables mutaciones: “requiere apagar la VM” (falso: es en tiempo real, sin interrumpir a los clientes); “cada host con su copia local del disco” (falso: almacenamiento compartido SAN o NAS); confundirla con una snapshot (la snapshot vuelve atrás en el tiempo en el mismo host; Live Migration cambia de host sin cambiar el estado). Es la implementación concreta del motivo “Alta disponibilidad” de p15.")}
""")

# ---------------------------------------------------------------- s11
sec(11, "Windows Azure", 1, "p37", f"""
<p>No siempre conviene comprar y mantener los hosts: Azure ofrece hospedar VM y aplicaciones en la nube de Microsoft, pagando por uso.</p>
{DEF("Windows Azure", "Windows Azure es una plataforma basada en la “nube” para hospedar máquinas virtuales y aplicaciones.", "M8 p37")}
<ul>
<li>Se paga <b>únicamente por los recursos que se usan</b>.</li>
<li>Se puede <b>incrementar y decrementar la capacidad automáticamente</b> y en forma rápida.</li>
<li>Usos: <b>hospedar websites</b>, <b>hospedar aplicaciones en producción</b>, <b>hospedar máquinas virtuales</b>, <b>testear soluciones</b>.</li>
</ul>
<p>Conexión con M1: es el escenario “la nube” frente a “on-premises” de M1 p5–7 (IaaS/PaaS/SaaS).</p>
{AG("Hoy el servicio se llama Microsoft Azure; “Windows Azure” es el nombre que usa la diapositiva (el original de la plataforma). Usá el de la cátedra.")}
""")

# ---------------------------------------------------------------- s12
sec(12, "Virtualización de escritorio vs virtualización de la presentación", 1, "p38", f"""
<p>Para darle un escritorio centralizado a muchos usuarios hay dos caminos: una VM por usuario o sesiones de muchos usuarios sobre un mismo servidor.</p>
<p>La virtualización de escritorio se puede implementar al menos de dos formas:</p>
<ul>
<li><b>VDI (Virtual Desktop Infraestructure)</b>: virtualización de escritorio.</li>
<li><b>Virtualización de la presentación</b>: Escritorio Remoto basado en sesiones.</li>
</ul>
<div class="tbl"><table><thead><tr><th>Virtualización de Escritorio (VDI)</th><th>Virtualización de la Presentación</th></tr></thead><tbody>
<tr><td>Los usuarios son asignados a sus <b>propias máquinas virtuales</b> que están ejecutando un <b>sistema operativo cliente</b>.</td><td>Los usuarios <b>se logean sobre el servidor</b> y ejecutan <b>sesiones separadas</b>.</td></tr>
<tr><td>El escritorio y las aplicaciones corren <b>dentro de máquinas virtuales</b>.</td><td>El escritorio y las aplicaciones corren <b>sobre el servidor</b>.</td></tr>
</tbody></table></div>
{EJ("Un call center de 30 operadores: con VDI cada operador tiene su VM con un Windows cliente en el cluster; con virtualización de la presentación los 30 abren una sesión de Escritorio Remoto sobre el mismo servidor y cada uno ve su sesión separada.")}
""")

# ---------------------------------------------------------------- s13
sec(13, "Virtualización de aplicaciones Microsoft (App-V)", 1, "p39", f"""
<p>Instalar y mantener una aplicación en cada PC es lento y genera conflictos entre versiones. App-V no la instala: la entrega desde el servidor cuando hace falta.</p>
{DEF("Virtualización de Aplicaciones Microsoft", "Con la Virtualización de Aplicaciones, las mismas no son instaladas permanentemente en las computadoras clientes, son desplegadas desde el servidor a los clientes, cuando estos la necesitan.", "M8 p39")}
<h4>Beneficios de App-V</h4>
<div class="tbl"><table><thead><tr><th>Beneficio</th><th>Qué significa (p39)</th></tr></thead><tbody>
<tr><td>Aislamiento de aplicaciones</td><td>Aplicaciones incompatibles pueden ejecutarse sobre la misma computadora. Ej.: ejecutar 2 versiones distintas de MS Office.</td></tr>
<tr><td>Streaming de aplicaciones</td><td>Se despliegan rápidamente, porque sólo se transmite sobre la red la porción de la aplicación que se usa.</td></tr>
<tr><td>Portabilidad de aplicaciones</td><td>Mantienen sus configuraciones cuando el usuario se logea en distintas computadoras.</td></tr>
</tbody></table></div>
<p>Es el caso Microsoft de la “virtualización de aplicaciones” de p31 (s8): un entorno que actúa como capa entre la aplicación y el SO.</p>
""")

# ---------------------------------------------------------------- s14
sec(14, "Hyper-V y dimensionamiento del servidor de virtualización", 2, "p40–41", f"""
<p>Es la implementación de Microsoft que se usa en el TP8. Antes de instalarla hay que saber si el hardware la soporta y cuánto aguanta cada VM.</p>
{DEF("Hyper-V", "Es un rol de Windows Server 2012 o versión más actual que permite virtualizar el hardware de un Servidor. Tiene una capa Hypervisor, que tiene acceso directo al hardware del servidor. Es compatible con Windows Server 2012 y Microsoft Hyper-V Server 2012.", "M8 p40")}
<p>Por esa capa con acceso directo al hardware, Hyper-V figura entre los <b>hipervisores tipo 1</b> (p10) y entre los ejemplos de <b>virtualización completa</b> (p24). “Microsoft Hyper-V 2012” aparece también como edición en M1 p12.</p>
<h4>Dimensionamiento (p41)</h4>
<div class="tbl"><table><thead><tr><th>Recurso</th><th>Qué dice la cátedra</th></tr></thead><tbody>
<tr><td>Características del procesador</td><td>Plataforma <b>x64</b> que soporte <b>virtualización asistida por hardware</b> y <b>Data Execution Protection</b></td></tr>
<tr><td>Capacidad de procesamiento</td><td>Una VM soporta hasta <b>64 procesadores virtuales</b></td></tr>
<tr><td>Memoria</td><td>Una VM soporta hasta <b>2 TB de memoria</b></td></tr>
<tr><td>Almacenamiento</td><td>A mayor cantidad de VM, es necesario mejorar la cantidad de <b>I/O por segundo</b></td></tr>
<tr><td>Subsistema de red</td><td>Generalmente <b>varias placas de red</b></td></tr>
</tbody></table></div>
<p>No confundir los números: <b>2 TB</b> es el máximo de memoria de una VM (p41) y también el máximo de un disco <b>VHD</b> (p47); <b>64</b> son los procesadores virtuales por VM (p41) y los <b>TB</b> de un <b>VHDX</b> (p47).</p>
{AG("Microsoft llama a esa función del procesador <i>Data Execution Prevention</i> (DEP); la diapositiva dice “Data Execution Protection”. La instalación del rol en el TP8 se hace con el asistente Add Roles and Features, con las opciones “Do not create a virtual switch”, “Use the Default stores locations” y “Allow the server to restart automatically if required”.")}
""")

# ---------------------------------------------------------------- s15
sec(15, "Hardware virtual de una VM y memoria dinámica", 1, "p42–43", f"""
<p>La VM tiene que presentarle al invitado un hardware creíble, y la memoria del host se tiene que repartir sin asignarle a cada VM más de lo que usa.</p>
<h4>Hardware virtual (p42, transcripción)</h4>
<div class="tbl"><table><thead><tr><th>Las VM simulan contar con</th><th>Se puede agregar a una VM</th></tr></thead><tbody>
<tr><td>BIOS · Memoria · Procesador · Controlador IDE 0 y 1 · Controlador SCSI · Tarjeta de Red · COM 1 y COM 2 · Drive USB</td><td>Controladora SCSI (<b>hasta 4</b>) · Tarjeta de Red · Adaptador Fiber Channel · Tarjeta adaptadora de Video</td></tr>
</tbody></table></div>
<h4>Memoria dinámica (p43, transcripción de la pantalla “Dynamic Memory settings for a virtual machine”)</h4>
<ul>
<li><b>Startup RAM</b>: memoria con la que arranca la VM (en la captura, 1024 MB). Texto: <i>“Specify the amount of memory that this virtual machine will be started with.”</i></li>
<li><b>Dynamic Memory</b> (casilla <i>Enable Dynamic Memory</i>): <i>“You can manage the amount of memory assigned to this virtual machine dynamically within the specified range.”</i></li>
<li><b>Minimum RAM</b> (512 MB en la captura) y <b>Maximum RAM</b> (1048576 MB): el rango dentro del cual se ajusta.</li>
<li><b>Memory buffer</b> (20 %): <i>“Specify the percentage of memory that Hyper-V should try to reserve as a buffer. Hyper-V uses the percentage and the current demand for memory to determine an amount of memory for the buffer.”</i></li>
<li><b>Memory weight</b> (control Low–High): <i>“Specify how to prioritize the availability of memory for this virtual machine compared to other virtual machines on this computer.”</i> Aviso: <i>“Specifying a lower setting for this virtual machine might prevent it from starting when other virtual machines are running and available memory is low.”</i></li>
</ul>
{EJ("TP8, Ejercicio 2, Tarea 2: <i>MaquinaVirtual1</i> con Memory: 1024 MB y Use Dynamic Memory: Yes. Por PowerShell, <code>New-VM … -MemoryStartupBytes 1024MB</code> fija la Startup RAM de <i>MaquinaVirtual2</i>.")}
""")

# ---------------------------------------------------------------- s16
sec(16, "Servicios de integración de máquinas virtuales", 2, "p44", f"""
<p>Sin ayuda, el host trata a la VM como una caja negra: no puede apagarla en forma ordenada, ni saber si está colgada, ni hacerle backup en caliente. Los servicios de integración abren ese canal.</p>
{DEF("Servicios de Integración", "Se puede instalar Virtual Machine Integration Services, lo que permite adicionar servicios para las máquinas virtuales.", "M8 p44")}
<div class="tbl"><table><thead><tr><th>Servicio</th><th>Qué permite (p44)</th><th>Dirección</th></tr></thead><tbody>
<tr><td>Shutdown de sistemas operativos</td><td>Apagar en forma ordenada el SO de la VM</td><td>Host → VM</td></tr>
<tr><td>Sincronización de reloj</td><td>Permite a la <b>máquina virtual</b> usar el procesador del <b>servidor de virtualización</b> para sincronización</td><td>VM usa al host</td></tr>
<tr><td>Intercambio de datos</td><td>Permite al <b>servidor que ejecuta Hyper-V</b> escribir en el <b>registry de la máquina virtual</b></td><td>Host → VM</td></tr>
<tr><td>Hearbeat (sic)</td><td>Permite al servidor que ejecuta Hyper-V determinar si una VM <b>no responde</b></td><td>Host vigila a la VM</td></tr>
<tr><td>Backup</td><td>Permite al servicio de <b>shadow copies</b> hacer un <b>backup en caliente</b> de las VM</td><td>Host → VM</td></tr>
</tbody></table></div>
<p>Son <b>5</b> servicios. Se conectan con la acción de Stop “Shutdown el sistema operativo del invitado”, que <b>requiere</b> que estén instalados (s17), y con las shadow copies de M5.</p>
{TR("Inversión de dirección: “el intercambio de datos permite a la VM escribir en el registry del host” es falso (es el host el que escribe en el registry de la VM); “la sincronización de reloj permite al host usar el procesador de la VM” es falso (es la VM la que usa el procesador del host). Mezcla de atributos: atribuirle al Heartbeat el backup en caliente.")}
{AG("La diapositiva escribe “Hearbeat”; el nombre del servicio es <i>Heartbeat</i>.")}
""")

# ---------------------------------------------------------------- s17
sec(17, "Acciones de Start y Stop de las VM", 2, "p45", f"""
<p>¿Qué pasa con las VM cuando el host se reinicia? Sin configurar nada, podés perder datos o dejar servicios apagados. Estas acciones definen el comportamiento.</p>
<div class="tbl"><table><thead><tr><th>Start (al arrancar el servicio/host)</th><th>Stop (al detenerse el host)</th></tr></thead><tbody>
<tr><td><b>Nada</b></td><td><b>Guardar el estado de la máquina virtual</b>: guarda el estado activo de la VM en el disco, para poder recuperarla cuando arranque nuevamente el servidor</td></tr>
<tr><td><b>Automáticamente iniciar si estaba ejecutando cuando el servicio fue parado</b></td><td><b>Apagar la máquina virtual</b>: apaga la VM sin guardar nada, y pueden perderse datos</td></tr>
<tr><td><b>Siempre arrancar esta máquina virtual automáticamente</b></td><td><b>Shutdown el sistema operativo del invitado</b>: hace un shutdown correcto del SO de la VM; para ello deben estar instalados los <b>Virtual Machine Integration Services</b></td></tr>
</tbody></table></div>
<p>Son <b>3 acciones de Start y 3 de Stop</b>. La única que tiene un requisito es el shutdown del invitado (servicios de integración). La única que puede perder datos es “Apagar la máquina virtual”.</p>
{EJ("TP8, Ejercicio 2, Tarea 2, paso 5: a <i>MaquinaVirtual2</i> se le configura <b>Automatic Start Action: Nothing</b> y <b>Automatic Stop Action: Shut down the guest operating system</b>, desde la consola de administración de Hyper-V.")}
{TR("Probables mutaciones: pasar el requisito de los servicios de integración a “Guardar el estado” o a “Apagar”; decir que “Apagar la máquina virtual” hace un shutdown ordenado; colar una acción de Stop (“Guardar el estado”) entre las de Start.")}
""")

# ---------------------------------------------------------------- s18
sec(18, "Métricas de uso de recursos con Hyper-V", 1, "p46", f"""
<p>Para facturar, dimensionar o detectar una VM que consume de más, hay que medir. Hyper-V lo hace, pero la medición hay que habilitarla.</p>
<h4>Parámetros que se pueden medir</h4>
<ul>
<li>Porcentaje de uso de <b>CPU</b>.</li>
<li>Porcentaje de uso de <b>memoria física</b>, incluyendo: uso de memoria <b>mínimo</b>; uso de memoria <b>máximo</b>.</li>
<li>Uso <b>máximo de espacio en disco</b>.</li>
<li>Cantidad de <b>tráfico entrante</b> para el adaptador de red.</li>
<li>Cantidad de <b>tráfico saliente</b> para el adaptador de red.</li>
</ul>
<p>Para medirlos <b>se debe habilitar la métrica de recursos</b>, y se puede hacer con Windows PowerShell:</p>
<pre class="cmd">Enable-VMResourcemetering
Disable-VMResourcemetering
Reset-VMResourcemetering
Measur-VM</pre>
{AG("Error tipográfico de la cátedra: <code>Measur-VM</code> (p46). El cmdlet se llama <code>Measure-VM</code>. Los tres primeros figuran en la diapositiva con esa capitalización; en PowerShell los nombres no distinguen mayúsculas.")}
""")

# ---------------------------------------------------------------- s19
sec(19, "Almacenamiento de la VM: VHD vs VHDX y tipos de VHD", 2, "p47–48", f"""
<p>El disco de una VM no es un disco físico: es un archivo en el host. Elegir formato y tipo define cuánto puede crecer, cuánto espacio ocupa de entrada y qué tan robusto es.</p>
{DEF("VHD (Virtual Hard Disk)", "Un Virtual Hard Disk es un archivo que representa el tradicional disco rígido de un equipo.", "M8 p47")}
<h4>Formatos: VHD vs VHDX</h4>
<p>Existen 2 formatos: <b>vhdx</b> y <b>vhd</b>. El formato vhdx es soportado por Windows Server 2012 y tiene estas ventajas sobre el vhd:</p>
<div class="tbl"><table><thead><tr><th>Aspecto</th><th>VHD</th><th>VHDX</th></tr></thead><tbody>
<tr><td>Tamaño máximo</td><td>2 TB</td><td><b>64 TB</b></td></tr>
<tr><td>Corrupción</td><td>—</td><td>Menos probabilidades de corromperse</td></tr>
<tr><td>Alineamiento</td><td>—</td><td>Mejor alineamiento cuando es desplegado a lo largo de los sectores del disco</td></tr>
<tr><td>Tamaño de bloque</td><td>—</td><td>Soporta tamaños de bloque más grandes: más eficiente en determinados escenarios</td></tr>
</tbody></table></div>
<h4>Tipos de VHD (p48, transcripción)</h4>
<ul>
<li><b>Discos Virtuales de Expansión Dinámica</b>.</li>
<li><b>Discos Virtuales de Tamaño Fijo</b>.</li>
<li><b>Almacenamiento directamente conectado</b>.</li>
</ul>
<p>A estos tres se suma el <b>differencing disk</b> de p50 (s20). La diapositiva sólo nombra los tipos; la explicación de cada uno va como agregado:</p>
{AG("<b>Expansión dinámica</b>: el archivo se crea chico y crece a medida que el invitado escribe datos, hasta el tamaño máximo definido; ahorra espacio en el host. <b>Tamaño fijo</b>: el archivo ocupa desde el principio todo el tamaño definido; usa más espacio pero no tiene que crecer mientras trabaja. <b>Almacenamiento directamente conectado</b>: la VM usa un disco físico del host (o de la SAN) en lugar de un archivo VHD; en la terminología de Hyper-V se lo conoce como disco <i>pass-through</i>. Es la misma diferencia que pide explicar el TP1 entre el VDI “dinámicamente reservado” de VirtualBox y uno de tamaño fijo.")}
{EJ("TP8, Ejercicio 2, Tarea 1: por consola se crea <code>Disco1.vhd</code> con Disk Format: VHD, Disk Type: Dynamically expanding, Size: 127 GB, en <code>C:\\MaquinasVirtuales\\MaquinaVirtual1</code>. Por PowerShell: <code>Import-Module Hyper-V</code> y <code>New-VHD \"C:\\MaquinasVirtuales\\MaquinaVirtual2\\Disco2.vhdx\" -sizeBytes 10GB</code>. El TP pregunta qué espacio ocupan los archivos: los dos quedan muy por debajo del tamaño nominal (127 GB y 10 GB) porque son de expansión dinámica.")}
{AG("Que <code>New-VHD</code> sin indicar tipo cree un disco de expansión dinámica es comportamiento de PowerShell, no está en el material.")}
{TR("Números que se cruzan: VHD 2 TB / VHDX 64 TB (no al revés). Distractores probables tomados de M5: “disco virtual Mirror/Thin” y “volúmenes distribuidos/reflejados/RAID-5” son de Espacios de Almacenamiento y de discos dinámicos de Windows, no tipos de VHD.")}
""")

# ---------------------------------------------------------------- s20
sec(20, "Mantenimiento del almacenamiento y differencing disks", 2, "p49–50", f"""
<p>Los discos de las VM cambian de necesidad con el tiempo (más espacio, otro formato) y muchas VM parecidas repiten el mismo SO base. Las conversiones y los differencing disks resuelven las dos cosas.</p>
<h4>Mantenimiento (p49)</h4>
<div class="tbl"><table><thead><tr><th>Operación</th><th>Sobre qué</th></tr></thead><tbody>
<tr><td>Convertir</td><td>De fijo a dinámico · de dinámico a fijo</td></tr>
<tr><td>Convertir formato</td><td>De VHD a VHDX · de VHDX a VHD</td></tr>
<tr><td>Reducir</td><td>Un VHD <b>dinámico</b></td></tr>
<tr><td>Expandir</td><td>Un VHD <b>dinámico o fijo</b></td></tr>
</tbody></table></div>
<p>Todas las conversiones son en las dos direcciones. La asimetría está en el tamaño: <b>reducir sólo el dinámico</b>, <b>expandir cualquiera de los dos</b>.</p>
<h4>Differencing VHDs (p50)</h4>
{DEF("Differencing disk", "Differencing disk reduce el espacio de almacenamiento con la penalidad de pagar un costo en la perfomance.", "M8 p50")}
<ul>
<li>Se pueden enlazar <b>múltiples differencing disks a un solo parent disk</b>.</li>
<li><b>No se puede modificar un parent disk.</b></li>
<li>Se usa la herramienta <b>Inspect Disk</b> para reconectar múltiples differencing disks a un parent perdido.</li>
<li>Se pueden crear usando la <b>Hyper-V Management Console</b>.</li>
</ul>
{AG("Cómo funciona: el differencing disk guarda sólo los cambios respecto del parent; el resto lo lee del parent. Por eso ahorra espacio (el SO base se guarda una sola vez), cuesta performance (cada lectura puede pasar por dos archivos) y el parent no se puede tocar (si cambia, todos los hijos quedan inconsistentes).")}
{EJ("Diez VM de laboratorio con el mismo Windows Server 2012: un parent con el SO instalado y diez differencing disks enlazados a él, cada uno con lo que cambia en su VM. Si se mueve el parent de carpeta, se usa Inspect Disk para reconectar los hijos.")}
{TR("Inversión probable: “mejoran la performance a costa de espacio” (es al revés). Absoluto inventado: “el parent se puede modificar” o “un parent admite un solo differencing disk”.")}
""")

# ---------------------------------------------------------------- s21
sec(21, "Uso de snapshots", 1, "p51", f"""
<p>Antes de un cambio riesgoso en una VM (un update, un cambio de nombre) querés poder volver atrás en segundos. La snapshot congela ese punto.</p>
<h4>Transcripción de p51</h4>
<ul>
<li>Copia en un <b>punto del tiempo</b> de la máquina virtual.</li>
<li><b>No afecta</b> el estado de la máquina virtual en ejecución.</li>
<li>Archivos Snapshot: <b>archivo de configuración</b> de la máquina virtual <b>xml</b>; <b>archivo de estado salvados</b>; <b>archivo de las diferencias: .avhd</b>.</li>
</ul>
<p>Línea de tiempo de la figura: <i>“Copia total de archivos original de las 7:00 AM”</i> → <i>“Foto tomada a las 14:45. Sólo guarda los cambios”</i> → <i>“Restauración de la máquina virtual al estado de las 14:45: foto original + foto de cambios”</i>.</p>
<p>Clave: la snapshot <b>no es una copia completa</b>; guarda sólo los cambios (.avhd), y restaurar necesita la original <b>más</b> las diferencias. Es el mismo principio que el differencing disk (s20).</p>
{EJ("TP8, Ejercicio 3: se crea una instantánea de <i>MaquinaVirtual1</i>, se cambia el nombre del equipo y se crea una carpeta en C:, y después se revierte desde la ventana de administración y se verifica que la máquina volvió a su estado anterior.")}
{AG("En versiones posteriores de Hyper-V las snapshots pasaron a llamarse <i>checkpoints</i>, y para discos VHDX el archivo de diferencias es .avhdx. La diapositiva usa “snapshot” y “.avhd”.")}
""")

# ---------------------------------------------------------------- s22
sec(22, "Redes virtuales: tipos de switch virtual", 2, "p52", f"""
<p>Una VM sin red no sirve, pero no siempre querés que salga a la LAN. El switch virtual define con quién se puede comunicar: con la red física, sólo con el host o sólo con otras VM.</p>
{DEF("Switch virtual", "Es una versión virtual de un switch de red. Hay 3 tipos de switch virtual.", "M8 p52")}
<ul>
<li><b>Externo</b>: usado para mapear una red con un adaptador de red o un equipo de adaptadores de red.</li>
<li><b>Interno</b>: usado para comunicar las máquinas virtuales entre sí y también las máquinas virtuales y el servidor de virtualización.</li>
<li><b>Privado</b>: usado para comunicar entre las máquinas virtuales, pero no comunica a ellas con el servidor de virtualización.</li>
<li><b>VLAN Ids</b>: usado para extender VLAN´s dentro del switch de red del Servidor de Virtualización, sobre las redes externas.</li>
</ul>
<p>La diapositiva dice <b>3 tipos</b> y lista un cuarto ítem: los <b>VLAN IDs no son un cuarto tipo</b>, son una opción que extiende VLANs sobre las redes externas.</p>
<h4>Tabla comparativa (se confunden)</h4>
<div class="tbl"><table><thead><tr><th>Switch</th><th>VM ↔ VM</th><th>VM ↔ servidor de virtualización</th><th>Usa un adaptador físico</th><th>Uso típico</th></tr></thead><tbody>
<tr><td><b>Externo</b></td><td>Sí</td><td>Sí</td><td><b>Sí</b>: mapea la red con un adaptador o un equipo de adaptadores</td><td>VM que tienen que estar en la LAN física</td></tr>
<tr><td><b>Interno</b></td><td>Sí</td><td><b>Sí</b></td><td>No</td><td>Laboratorio en el que el host administra o comparte archivos con las VM</td></tr>
<tr><td><b>Privado</b></td><td>Sí</td><td><b>No</b></td><td>No</td><td>Red aislada sólo entre VM</td></tr>
</tbody></table></div>
{AG("Las celdas “VM ↔ VM” y “VM ↔ servidor” del switch externo, y “Usa un adaptador físico: No” de interno y privado, se deducen de la definición; la diapositiva no las enuncia así. La regla corta: <b>interno y privado se diferencian sólo en si el host participa</b>; el externo es el único atado a una placa física.")}
{EJ("TP8, Ejercicio 1: desde el <b>Virtual Switch Manager</b> de la consola de Hyper-V se crean <i>Red externa</i> (External Network: mapee la placa de red física de su máquina), <i>Red privada</i> (Connection type: Private network) y <i>Red interna</i> (Connection type: Internal network). <i>MaquinaVirtual1</i> y <i>MaquinaVirtual2</i> se conectan a la red privada (<code>-SwitchName \"Red Privada\"</code>).")}
{TR("Dos inversiones probables: atribuirle al privado la comunicación con el servidor de virtualización, o negársela al interno. Y el conteo: “hay 4 tipos (externo, interno, privado y VLAN)” es falso según la diapositiva. Ojo con el TP8: la Tarea 3 dice “red virtual privada” para la red interna; es <i>Internal network</i>.")}
""")

# ---------------------------------------------------------------- s23
sec(23, "Virtualización de redes, MAC addresses y adaptador de red virtual", 1, "p53–55", f"""
<p>Con muchas VM en una red aparecen tres problemas: separar redes de distintos clientes sobre la misma infraestructura, no repetir direcciones MAC y controlar qué puede hacer cada adaptador virtual.</p>
<h4>Virtualización de redes con Hyper-V (p53, transcripción)</h4>
<div class="tbl"><table><thead><tr><th>Server virtualization</th><th>Network virtualization</th></tr></thead><tbody>
<tr><td>Runs multiple virtual servers on a physical server</td><td>Runs multiple virtual networks on a physical network</td></tr>
<tr><td>Each virtual server operates as if it is running as a physical server</td><td>Each virtual network operates as if it is running as a physical network</td></tr>
</tbody></table></div>
<p>Figura: a la izquierda, una <i>Blue virtual machine</i> y una <i>Red virtual machine</i> sobre un mismo <i>Physical server</i>; a la derecha, una <i>Blue network</i> y una <i>Red network</i> sobre una misma <i>Physical network</i> (<i>Top of rack switches</i> y <i>Servers</i>), separadas por la línea <i>Virtualization</i>. La virtualización de red hace con las redes lo mismo que la de servidores hace con las máquinas.</p>
<h4>Administrar las MAC addresses (p54, transcripción de la ventana Virtual Switch Manager)</h4>
<ul>
<li>Panel izquierdo, <i>Virtual Switches</i>: <i>New virtual network switch</i>; <i>Switch for External Adapter</i> (Qualcomm Atheros AR8131 PCI-E…); <i>Private Network</i> (Private virtual switch); <i>Internal Network</i> (Internal only). <i>Global Network Settings</i>: <b>MAC Address Range</b>.</li>
<li>Panel derecho: <i>“You can define the range of media access control (MAC) addresses that can be assigned dynamically to virtual network adapters.”</i> <b>Minimum</b> 00-15-5D-0F-AB-00, <b>Maximum</b> 00-15-5D-0F-AB-FF.</li>
<li>Aviso: <i>“Changing this setting does not affect network adapters that have already been configured. To apply a new setting to an existing network adapter, recreate the network adapter by removing it and adding it again.”</i></li>
</ul>
{EJ("TP8, Ejercicio 1, Tarea 4: en el Virtual Switch Manager se configura el rango Minimum 00-15-5D-0F-AB-A0 / Maximum 00-15-5D-0F-AB-EF (más angosto que el de la captura). Como el cambio no afecta adaptadores ya configurados, conviene hacerlo antes de crear las VM (el TP lo pone antes del Ejercicio 2).")}
<h4>Configurar un adaptador de red virtual (p55, transcripción)</h4>
<div class="tbl"><table><thead><tr><th>Propiedades del adaptador de red</th><th>Características avanzadas</th><th>Aceleración de hardware (adaptadores de red sintéticos)</th></tr></thead><tbody>
<tr><td>Switch Virtual · ID de VLAN · Administración de ancho de banda</td><td>Asignación de MAC Address · DHCP Guard · Router Guard · Port Mirroring · NIC Teaming</td><td>Cola de Máquina Virtual · IPSEC · SR-IOV</td></tr>
</tbody></table></div>
{AG("DHCP Guard descarta los mensajes de servidor DHCP que salgan de la VM (evita un DHCP no autorizado dentro de una VM, el problema de “prevenir servidores no autorizados” de M4); Router Guard hace lo mismo con los anuncios de router. La diapositiva sólo los nombra.")}
""")

# ================================================================= quiz
Q = []
def q(sec_n, tema, pide, sobre, ops, expl):
    Q.append({"id": f"m8-q{len(Q)+1:02d}", "seccion": f"m8-s{sec_n}", "tema": tema, "pide": pide,
              "sobre": sobre, "opciones": [{"t": t, "v": v} for t, v in ops], "explicacion": expl})

q(1, "Definición", "verdaderas", "la definición de virtualización que da la cátedra", [
 ("Es una combinación de hardware y software que permite a un recurso físico funcionar como múltiples recursos lógicos.", True),
 ("También puede definirse como la abstracción o la multiplexación de un recurso físico.", True),
 ("Todas sus tecnologías tienen como factor común exponer al invitado los detalles técnicos del hardware real.", False),
 ("Crea una interfaz externa que esconde una implementación subyacente.", True),
 ("Es una técnica sólo de software que permite que varios recursos físicos funcionen como un único recurso lógico.", False)],
 "Son verdaderas la definición textual de p3 (combinación de hardware y software, un recurso físico como múltiples lógicos), la segunda definición (abstracción o multiplexación) y la que habla de la interfaz externa que esconde la implementación subyacente. Es falsa la del factor común: lo que comparten todas las tecnologías es OCULTAR los detalles técnicos por encapsulación, no exponerlos. También es falsa la que dice “sólo de software” y “varios físicos como uno lógico”: invierte el sentido (es uno físico como varios lógicos) y quita el hardware de la combinación.")

q(2, "Evolución", "falsas", "la evolución histórica de la virtualización", [
 ("El término se acuñó en los años 60 y también se lo conoció como “pseudo máquina”.", True),
 ("En los ’80 la idea se volvió muy popular gracias al hardware barato, las PCs y los SO multiusuario.", False),
 ("En los ’70 IBM desarrolló sistemas con soporte de virtualización, como el IBM System/360 y el VM/370.", True),
 ("Intel introdujo VT-x (Pacifica) en 2005 y AMD introdujo AMD-V (Vanderpool) en 2006.", False),
 ("En 2008 Microsoft lanzó la versión final de Hyper-V y VMware convirtió ESXi en freeware.", True)],
 "La afirmación sobre los ’80 es falsa: la diapositiva dice que en esa década la idea “no pareció tan buena” justamente por el hardware barato, las PCs y los SO multiusuario; fue popular en los ’60 y ’70 y volvió a fines de los ’90. La de los codenames es falsa porque están cruzados: Vanderpool es Intel VT-x (2005) y Pacifica es AMD-V (2006). Son verdaderas la del término de los años 60 (“pseudo máquina”), la de IBM System/360 y VM/370 en los ’70, y la de 2008 (Hyper-V final y ESXi freeware).")

q(3, "Conceptos básicos", "verdaderas", "los conceptos básicos de la virtualización", [
 ("El anfitrión (host) es el SO que ejecuta el software de virtualización y controla el hardware real.", True),
 ("El invitado (guest) es el SO que controla el hardware real, y puede haber uno solo por anfitrión.", False),
 ("Al software de virtualización se lo denomina hipervisor o Virtual Machine Manager (VMM).", True),
 ("El hipervisor siempre corre como una aplicación más sobre el SO anfitrión; nunca es el anfitrión.", False),
 ("Una instancia del hardware virtualizado es una máquina virtual (VM), y los SO invitados corren dentro de ella.", True)],
 "Son verdaderas la definición de anfitrión (ejecuta el software de virtualización y controla el hardware real), la de hipervisor o VMM y la de máquina virtual (p7–8). Es falsa la del invitado: el que controla el hardware real es el anfitrión, y la diapositiva dice que puede haber VARIOS invitados en un mismo anfitrión. Es falsa la del “siempre como aplicación”: p7 dice que el hipervisor se ejecuta como parte del SO anfitrión O ES el anfitrión, que es justamente el caso del tipo 1.")

q(4, "Tipos de hipervisor", "verdaderas", "los tipos de hipervisor", [
 ("El tipo 1, también llamado nativo o bare-metal, se ejecuta directamente sobre el hardware y gestiona los SO invitados.", True),
 ("En el tipo 2 (hosted), el hipervisor es una capa de software que se ejecuta sobre el SO anfitrión.", True),
 ("En el tipo 1, al SO que corre sobre el hipervisor se lo llama Dominio Lógico, y a los invitados, Dominios de Control.", False),
 ("En el tipo 2 el hipervisor corre directamente sobre el hardware, aunque los invitados necesitan un SO anfitrión.", False),
 ("En el tipo 1, los SO invitados reciben el nombre de Dominios Lógicos.", True)],
 "Son verdaderas la definición del tipo 1 (nativo o bare-metal, directamente sobre el hardware), la del tipo 2 (capa de software sobre el SO anfitrión) y la que dice que en el tipo 1 los invitados son Dominios Lógicos (p10). La de los dominios es falsa porque los nombres están invertidos: el SO que corre sobre el hypervisor es el Dominio de Control y los invitados son los Dominios Lógicos. La del tipo 2 “directamente sobre el hardware” es falsa: eso describe al tipo 1; en el tipo 2 entre el hardware real y el software de virtualización está el SO anfitrión.")

q(4, "Ejemplos de hipervisores", "verdaderas", "los ejemplos de hipervisores que da la cátedra", [
 ("Microsoft Hyper-V y VMware ESX/ESXi figuran, los dos, como ejemplos de hipervisores de tipo 1.", True),
 ("Microsoft Virtual PC y Microsoft Hyper-V figuran como hipervisores de tipo 1.", False),
 ("VirtualBox, QEMU y VMware Workstation figuran como hipervisores de tipo 2.", True),
 ("Proxmox y Citrix XenServer figuran como hipervisores de tipo 2.", False)],
 "Según p10, tipo 1: Xen, Citrix XenServer, KVM, VMware ESX/ESXi, Microsoft Hyper-V y Proxmox; tipo 2: VMware Workstation, VMware Server, VirtualBox, QEMU y Microsoft Virtual PC. Por eso es verdadera la de Hyper-V con ESX/ESXi y la de VirtualBox, QEMU y Workstation. La de Virtual PC con Hyper-V es falsa porque mezcla un producto de cada tipo del mismo fabricante: Virtual PC es tipo 2. La de Proxmox y XenServer es falsa: los dos son tipo 1.")

q(4, "Diagrama de hipervisores", "falsas", "el diagrama en capas de los hipervisores tipo 1 y tipo 2", [
 ("En el tipo 1, sobre el hardware real está el hipervisor y, sobre él, cada VM con su hardware, su SO y sus aplicaciones.", True),
 ("En el tipo 1, entre el hardware real y el hipervisor hay un sistema operativo anfitrión.", False),
 ("En el tipo 2, entre el hardware real y el software de virtualización hay un sistema operativo anfitrión.", True),
 ("En el tipo 2, cada VM tiene un hardware virtual sobre el que corren el SO huésped y sus aplicaciones.", True),
 ("En el tipo 2, el software de virtualización está debajo del SO anfitrión, directamente sobre el hardware.", False)],
 "Son falsas las dos que mueven el SO anfitrión de lugar. En el tipo 1 no hay SO anfitrión entre el hardware real y el hipervisor: la pila de p11 es Hardware real → Hipervisor → VMs. En el tipo 2 el software de virtualización está ENCIMA del SO anfitrión, no debajo: Hardware real → Sistema Operativo (anfitrión) → Software de virtualización → VMs con Hardware virtual, SO huésped y Aplicaciones. Las otras tres describen correctamente esas dos pilas.")

q(4, "Hyper-V como hipervisor", "verdaderas", "Hyper-V como hipervisor", [
 ("Según la cátedra, Microsoft Hyper-V es un hipervisor de tipo 1.", True),
 ("Tiene una capa Hypervisor con acceso directo al hardware del servidor.", True),
 ("Como se instala como un rol de Windows Server, es un hipervisor de tipo 2.", False),
 ("Es tipo 1, pero sólo es compatible con Hyper-V Server 2012, no con Windows Server 2012.", False)],
 "Son verdaderas la clasificación de p10 (Hyper-V entre los ejemplos de tipo 1) y la de p40 (tiene una capa Hypervisor con acceso directo al hardware). Es falsa la que lo hace tipo 2 por ser un rol: que se agregue como rol de Windows Server no lo pone sobre el SO; la capa hypervisor corre directo sobre el hardware. Es falsa la de compatibilidad porque inventa una restricción: p40 dice que es compatible con Windows Server 2012 Y con Microsoft Hyper-V Server 2012.")

q(5, "Motivos para virtualizar", "verdaderas", "los motivos para virtualizar", [
 ("El aislamiento facilita la meta de “un servicio, una máquina” sobre el mismo equipo físico.", True),
 ("Las snapshots permiten que una VM cambie entre estados restaurándolas en cuestión de segundos.", True),
 ("La consolidación aprovecha más el hardware, pero implica mayor consumo eléctrico y de aire acondicionado.", False),
 ("Permite seguir ejecutando software heredado de sistemas antiguos, virtualizado en sistemas modernos.", True),
 ("El Green Computing busca un menor consumo de energía, pero no influye en el calor generado en los datacenters.", False)],
 "Son verdaderas la del aislamiento y “un servicio, una máquina” (p12), la de las snapshots que se restauran en segundos (p13, mejoras operacionales) y la del software heredado (p16). La de la consolidación es falsa por la segunda mitad: p14 dice que menos servidores implican MENORES gastos de instalaciones, consumo eléctrico y aire acondicionado. La de Green Computing es falsa por la segunda mitad: p16 dice que favorece el menor consumo de energía Y la menor generación de calor en los datacenters.")

q(6, "Plataforma vs recursos", "falsas", "la virtualización de plataforma y la de recursos", [
 ("La de plataforma crea una máquina virtual utilizando una combinación de hardware y software.", True),
 ("En la de plataforma, el invitado suele ser un SO completo, instalado como en una máquina real.", True),
 ("La de recursos crea una máquina virtual completa en la que se instala un SO invitado.", False),
 ("Los discos RAID, los gestores de volúmenes como LVM, las SAN y las VPN son virtualización de recursos.", True),
 ("Los sistemas multiprocesador y los clusters son ejemplos de virtualización de plataforma.", False)],
 "Es falsa la que dice que la virtualización de recursos crea una máquina virtual completa con un SO invitado: eso es la de plataforma (p18); la de recursos simula recursos como volúmenes de almacenamiento, espacios de nombres y recursos de red (p19). También es falsa la de multiprocesador y clusters: p19 los pone entre los ejemplos de virtualización de RECURSOS, junto con grid y cloud computing. Las otras tres son textuales de p18 y p19.")

q(7, "Emulación", "verdaderas", "la emulación como tipo de virtualización de plataforma", [
 ("La máquina virtual simula un hardware completo.", True),
 ("Admite SO invitados para arquitecturas de CPU completamente diferentes a la del anfitrión.", True),
 ("Su ventaja es el alto rendimiento, porque no necesita emular todo el entorno.", False),
 ("Bochs, PearPC, QEMU sin aceleración y MAME son ejemplos de emulación.", True),
 ("Ejecuta programas en otra plataforma, pero sólo si el SO invitado fue modificado.", False)],
 "Son verdaderas las tres primeras características textuales de p22: simula un hardware completo, admite invitados de arquitecturas de CPU completamente diferentes y los ejemplos Bochs, PearPC, QEMU sin aceleración y MAME. Es falsa la del alto rendimiento: eso es de la virtualización completa (p23); la desventaja de la emulación es justamente el bajo rendimiento y el alto coste de computación. Es falsa la del SO modificado: esa exigencia es de la paravirtualización, no de la emulación.")

q(7, "Virtualización completa", "verdaderas", "la virtualización nativa o completa", [
 ("Permite que un SO invitado sin modificar corra aislado sobre el mismo tipo de CPU que el anfitrión.", True),
 ("Permite correr invitados de arquitecturas distintas a la del anfitrión, con mejor rendimiento que la emulación.", False),
 ("Se pueden utilizar hipervisores de tipo 1 y de tipo 2.", True),
 ("Exige un SO invitado modificado que haga hypercalls al hipervisor.", False),
 ("Logra alto rendimiento porque el anfitrión y el invitado corren sobre CPUs separadas.", False)],
 "Son verdaderas la definición de p23 (invitado sin modificar, aislado, mismo tipo de CPU) y la de p24 (se pueden usar hipervisores tipo 1 y tipo 2). Es falsa la de arquitecturas distintas: la desventaja de la completa es que NO se pueden emular otras arquitecturas; eso lo hace la emulación. Es falsa la de hypercalls: invitado modificado e hypercalls son de la paravirtualización. Es falsa la de CPUs separadas: p23 dice que anfitrión e invitado se ejecutan sobre la MISMA CPU, y el alto rendimiento viene de no tener que emular todo el entorno.")

q(7, "Asistida por hardware", "falsas", "la virtualización asistida por hardware", [
 ("Es un caso especial de la virtualización completa en el que se cuenta con ayuda del procesador.", True),
 ("Si el procesador incluye VT-x o AMD-V, queda activa por defecto y no hace falta tocar la BIOS.", False),
 ("A estas extensiones x86 se las llama, de forma neutral respecto del fabricante, HVM.", True),
 ("Es un caso especial de la paravirtualización, en el que el procesador reemplaza a las hypercalls.", False),
 ("Permite a los hipervisores un rendimiento mayor en modo de virtualización completa.", True)],
 "Es falsa la de la BIOS: p26 dice textualmente que aunque el procesador la incluya, hay que activarla en BIOS. Es falsa la que la hace caso especial de la paravirtualización: p25 dice que es un caso especial de la virtualización COMPLETA con ayuda del procesador; las hypercalls son propias de la paravirtualización, que justamente no necesita CPU con soporte. Son verdaderas la definición de p25, el nombre neutral HVM (Hardware Virtual Machine) y el mayor rendimiento en modo completa de p26.")

q(7, "Paravirtualización", "verdaderas", "la paravirtualización", [
 ("La VM no necesariamente simula un hardware: ofrece una API especial para un SO invitado modificado.", True),
 ("Las llamadas del SO invitado al hipervisor se denominan hypercalls.", True),
 ("Su desventaja principal es que necesita una CPU con soporte para virtualización.", False),
 ("Ofrece mayor rendimiento que la virtualización nativa.", True),
 ("Permite usar invitados sin modificar, aunque con menor rendimiento que la nativa.", False)],
 "Son verdaderas la definición de p27 (API especial que sólo puede usar un SO invitado modificado), el nombre hypercalls y la ventaja de mayor rendimiento que la nativa. Es falsa la de la CPU con soporte: p27 dice lo contrario, que una ventaja es que NO se necesita CPU con soporte para virtualización (el ejemplo es Xen en CPU estándar). Es falsa la de invitados sin modificar: la desventaja es justamente que hay que modificar el SO invitado, y el rendimiento es mayor, no menor.")

q(7, "Nivel de SO", "verdaderas", "la virtualización a nivel de sistema operativo", [
 ("El SO invitado ejecuta el mismo kernel que el anfitrión; de hecho son el mismo SO.", True),
 ("Se consigue instanciando la imagen del SO por medio de un hipervisor de tipo 1 muy liviano.", False),
 ("También se la conoce como virtualización ligera o virtual hosts.", True),
 ("Su ventaja es que permite virtualizar distintos SO con aislamiento completo.", False),
 ("Docker, FreeBSD jails, Solaris Containers, OpenVZ y LXC son ejemplos.", True)],
 "Son verdaderas la del mismo kernel (p28), los otros nombres virtualización ligera o virtual hosts (p29) y la lista de ejemplos (p28). Es falsa la del hipervisor: p28 dice que se consigue instanciando la imagen del SO y que NO existe un hypervisor; en el gráfico de p21 los Private server están directamente sobre el Operating System. Es falsa la de distintos SO con aislamiento completo: son exactamente sus dos desventajas, es muy difícil implementar un aislamiento completo y no se pueden virtualizar diferentes SO.")

q(7, "Comparación de tipos", "falsas", "la comparación entre los tipos de virtualización de plataforma", [
 ("La emulación permite simular hardware que no está físicamente disponible, a costa de bajo rendimiento.", True),
 ("La virtualización completa permite emular otras arquitecturas, igual que la emulación, pero más rápido.", False),
 ("En el gráfico de la cátedra, la paravirtualización corre “Modified Guest OS” sobre el Hypervisor (VMM).", True),
 ("En el gráfico, la virtualización de SO ubica un Hypervisor (VMM) entre el hardware y los Private server.", False),
 ("Xen figura sólo como ejemplo de paravirtualización, y nunca como ejemplo de virtualización completa.", False)],
 "Es falsa la de la completa que emula otras arquitecturas: su desventaja (p24) es que no se pueden emular otras arquitecturas. Es falsa la del gráfico de virtualización de SO: en p21 los Private server están sobre un único Operating System, sin hipervisor. Es falsa la de Xen: aparece como paravirtualización (“Xen en CPU estándar”, p27) y también como completa (“Xen + Intel VT-x”, p24). Son verdaderas la ventaja/desventaja de la emulación (p22) y la descripción del gráfico de paravirtualización.")

q(8, "Otros tipos", "verdaderas", "los “otros tipos” de virtualización", [
 ("Wine es virtualización de bibliotecas: un subconjunto de la API Win32 para correr aplicaciones Windows en Linux, FreeBSD o Solaris.", True),
 ("Wine es un ejemplo de virtualización de aplicaciones, igual que la Java Virtual Machine.", False),
 ("La virtualización de almacenamiento abarca arrays y pools de discos, como RAID, LVM o ZFS.", True),
 ("En la de aplicaciones, el entorno actúa como capa entre la aplicación y el SO y elimina conflictos.", True),
 ("En la virtualización de aplicaciones, la aplicación queda instalada en forma permanente en el SO del cliente.", False)],
 "Son verdaderas la de Wine como virtualización de bibliotecas (p30), la de almacenamiento con arrays y pools de discos (p30) y la del entorno que actúa como capa y elimina conflictos (p31). Es falsa la que pone a Wine en virtualización de aplicaciones: Wine es el ejemplo de bibliotecas; la JVM sí es de aplicaciones. Es falsa la de la instalación permanente: el entorno virtual aísla a la aplicación del SO, y en la versión de Microsoft (App-V, p39) las aplicaciones justamente NO se instalan permanentemente en los clientes.")

q(8, "VDI", "falsas", "la virtualización de escritorio (VDI)", [
 ("VDI consiste básicamente en implementar el escritorio como servicio.", True),
 ("Es la infraestructura que permite hospedar un SO de escritorio dentro de una máquina virtual.", True),
 ("Las VM de escritorio se ejecutan en cada puesto cliente, de forma local y distribuida.", False),
 ("El término VDI fue acuñado por VMware Inc.", True),
 ("VMware (VMware View), Citrix, Microsoft, Oracle y Red Hat tienen soluciones VDI.", True)],
 "Es falsa la del puesto cliente: p32 dice que las VM se ejecutan en un cluster de servidores de forma centralizada y remota, no en cada puesto. Es la única falsa. Son verdaderas la definición como escritorio como servicio, la de hospedar un SO de escritorio dentro de una VM, la del término (lo acuñó VMware Inc.; Microsoft aparece sólo como una de las compañías con soluciones VDI) y la lista de compañías de p32.")

q(9, "Cluster de virtualización", "verdaderas", "el cluster de virtualización", [
 ("Está compuesto por máquinas virtuales que se ejecutan en varios servidores físicos.", True),
 ("El software administrador de las VM corre en un servidor físico separado, desde donde las administra y monitorea.", True),
 ("Eventualmente, el software administrador puede ejecutarse en una VM sobre uno de los servidores del cluster.", True),
 ("Todas las VM del cluster se ejecutan sobre un único servidor físico de gran capacidad.", False),
 ("En la figura de la cátedra, el pool usa sólo los discos locales de cada servidor, sin SAN ni NFS.", False)],
 "Las tres primeras son la definición textual de p33: VM en varios servidores físicos, administrador en un servidor físico separado y, eventualmente, administrador dentro de una VM del cluster (lo que muestra la figura con Oracle VM Manager). Es falsa la del servidor único: contradice “varios Servidores Físicos”. Es falsa la de los discos locales: la figura de p34 muestra SAN, iSCSI or NFS repositories (4 GB Root Repository y Extended Storage Repositories), es decir, almacenamiento compartido.")

q(10, "Live Migration", "verdaderas", "Live Migration", [
 ("Mueve en tiempo real una VM de un servidor físico a otro sin interrumpir el acceso de los clientes.", True),
 ("Mueve la VM entre servidores físicos, pero antes hay que apagarla para copiar su VHD.", False),
 ("Requiere que las VM compartan el almacenamiento (SAN o NAS).", True),
 ("Requiere que cada servidor físico tenga su propia copia local del VHD de la VM.", False),
 ("Es útil ante una inminente falla del host, como problemas de ventiladores o riesgo de inundación.", True)],
 "Son verdaderas la definición de p35 (en tiempo real, sin interrumpir el acceso de los clientes), el requisito de almacenamiento compartido SAN o NAS y el caso de inminente falla del host. Es falsa la de apagar la VM: contradice “en tiempo real” y “sin interrumpir”; en la figura de p36 lo que se sincroniza es la memoria (Memory Sync). Es falsa la de la copia local del VHD: el VHD está en un único Network Storage que ven los dos nodos, por eso no hace falta copiarlo.")

q(10, "Casos de Live Migration", "falsas", "los casos en los que la cátedra dice que Live Migration es útil", [
 ("Mantenimiento de hardware: upgrade de firmware, de hardware o de kernel.", True),
 ("Optimización de recursos: mover VM a almacenamientos más cercanos para reducir la latencia de red.", True),
 ("Volver una VM al estado que tenía a una hora determinada, deshaciendo los cambios posteriores.", False),
 ("Mover VM hacia otro servidor físico para ahorrar energía o por mejor performance de procesadores.", True),
 ("Convertir el disco de una VM del formato VHD al formato VHDX sin necesidad de detenerla.", False)],
 "Son falsas las dos que no son casos de Live Migration. Volver al estado de una hora determinada es lo que hace una snapshot (p51), que restaura en el mismo host. Convertir de VHD a VHDX es una tarea de mantenimiento del almacenamiento (p49), no de migración. Los casos de p35 son tres: mantenimiento de hardware (firmware, hardware, kernel), inminente falla del host, y optimización de recursos (almacenamiento más cercano, ahorro de energía, performance de procesadores).")

q(11, "Windows Azure", "verdaderas", "Windows Azure", [
 ("Es una plataforma basada en la nube para hospedar máquinas virtuales y aplicaciones.", True),
 ("Se paga una capacidad fija contratada, independientemente de los recursos que se usen.", False),
 ("Permite incrementar y decrementar la capacidad automáticamente y en forma rápida.", True),
 ("Se puede usar para hospedar websites, aplicaciones en producción y para testear soluciones.", True)],
 "Son verdaderas la definición de p37 (plataforma en la nube para hospedar VM y aplicaciones), la capacidad que se incrementa y decrementa automáticamente y rápido, y los usos (websites, aplicaciones en producción, máquinas virtuales, testear soluciones). Es falsa la de la capacidad fija: la diapositiva dice que se paga ÚNICAMENTE por los recursos que se usan, y la escalabilidad automática contradice una capacidad fija contratada.")

q(12, "Escritorio vs presentación", "falsas", "la virtualización de escritorio frente a la virtualización de la presentación", [
 ("En la virtualización de escritorio, cada usuario tiene su propia VM ejecutando un SO cliente.", True),
 ("En la virtualización de la presentación, el escritorio y las aplicaciones corren dentro de VMs.", False),
 ("En la de la presentación, los usuarios se logean sobre el servidor y ejecutan sesiones separadas.", True),
 ("La cátedra llama VDI a la virtualización de la presentación basada en sesiones.", False),
 ("La virtualización de la presentación corresponde a un Escritorio Remoto basado en sesiones.", True)],
 "Es falsa la que pone el escritorio y las aplicaciones de la presentación dentro de VMs: según la tabla de p38, eso es de la virtualización de escritorio; en la de la presentación corren sobre el servidor. Es falsa la del nombre VDI: VDI es la virtualización de escritorio; la de la presentación es el Escritorio Remoto basado en sesiones. Las otras tres son textuales de p38.")

q(13, "App-V", "verdaderas", "la virtualización de aplicaciones de Microsoft (App-V)", [
 ("Las aplicaciones no se instalan permanentemente en los clientes: se despliegan desde el servidor cuando se necesitan.", True),
 ("Permite ejecutar dos versiones distintas de MS Office en la misma computadora.", True),
 ("Con el streaming se transmite la aplicación completa por la red antes de poder abrirla.", False),
 ("Las aplicaciones mantienen su configuración cuando el usuario se logea en distintas computadoras.", True),
 ("Su aislamiento impide ejecutar aplicaciones incompatibles entre sí en la misma computadora.", False)],
 "Son verdaderas la definición de p39 (no se instalan permanentemente, se despliegan desde el servidor cuando se necesitan), el ejemplo de dos versiones de MS Office (aislamiento) y la portabilidad (mantienen sus configuraciones en distintas computadoras). Es falsa la del streaming: se despliegan rápido porque sólo se transmite la PORCIÓN de la aplicación que se usa. Es falsa la del aislamiento: invierte su sentido; gracias al aislamiento, aplicaciones incompatibles SÍ pueden ejecutarse sobre la misma computadora.")

q(14, "Hyper-V y dimensionamiento", "verdaderas", "Hyper-V y el dimensionamiento del servidor de virtualización", [
 ("Hyper-V es un rol de Windows Server 2012 o versión más actual que permite virtualizar el hardware de un servidor.", True),
 ("El procesador puede ser x86 o x64, siempre que soporte virtualización asistida por hardware.", False),
 ("El procesador debe soportar virtualización asistida por hardware y Data Execution Protection.", True),
 ("Una VM soporta hasta 64 procesadores virtuales y hasta 64 TB de memoria.", False),
 ("Con más VM, es necesario mejorar la cantidad de I/O por segundo del almacenamiento.", True)],
 "Son verdaderas la definición de p40 (rol de Windows Server 2012 o más actual) y, de p41, el requisito de virtualización asistida por hardware y Data Execution Protection, y la necesidad de mejorar las I/O por segundo con más VM. Es falsa la de x86: p41 exige una plataforma x64. Es falsa la de 64 TB de memoria: una VM soporta hasta 64 procesadores virtuales, pero hasta 2 TB de memoria; 64 TB es el tamaño máximo de un disco VHDX (p47).")

q(15, "Hardware virtual y memoria dinámica", "falsas", "el hardware virtual y la memoria dinámica de una VM en Hyper-V", [
 ("Una VM simula BIOS, memoria, procesador, controladores IDE 0 y 1, controlador SCSI, tarjeta de red y COM 1 y COM 2.", True),
 ("A una VM se le pueden agregar como máximo 2 controladoras SCSI.", False),
 ("A una VM se le puede agregar un adaptador Fiber Channel y una tarjeta adaptadora de video.", True),
 ("Con memoria dinámica se configura sólo la Startup RAM; el mínimo y el máximo los decide Hyper-V solo.", False),
 ("El Memory weight indica cómo priorizar la disponibilidad de memoria de esa VM frente a las demás del equipo.", True)],
 "Es falsa la de 2 controladoras SCSI: p42 dice que se pueden agregar hasta 4. Es falsa la de la memoria dinámica: la pantalla de p43 muestra que además de la Startup RAM se configuran Minimum RAM, Maximum RAM, Memory buffer y Memory weight. Son verdaderas la lista de hardware simulado de p42, el hardware agregable (Fiber Channel, video) y la definición del Memory weight transcripta de p43.")

q(16, "Servicios de integración", "verdaderas", "los servicios de integración (Virtual Machine Integration Services)", [
 ("Permiten hacer el shutdown del SO de la máquina virtual.", True),
 ("El Heartbeat permite al servidor con Hyper-V determinar si una VM no responde.", True),
 ("El intercambio de datos permite a la VM escribir en el registry del servidor con Hyper-V.", False),
 ("La sincronización de reloj permite al servidor usar el procesador de la VM para sincronizarse.", False),
 ("El Backup permite al servicio de shadow copies hacer un backup en caliente de las VM.", True)],
 "Son verdaderas el shutdown de SO, el Heartbeat (determinar si una VM no responde) y el Backup en caliente con shadow copies, todos de p44. Las otras dos invierten la dirección. El intercambio de datos permite al SERVIDOR que ejecuta Hyper-V escribir en el registry de la MÁQUINA VIRTUAL, no al revés. La sincronización de reloj permite a la MÁQUINA VIRTUAL usar el procesador del SERVIDOR de virtualización, no al revés.")

q(16, "Servicios de integración", "falsas", "los servicios de integración de las máquinas virtuales", [
 ("Vienen siempre instalados en toda VM y no es posible agregarlos ni quitarlos.", False),
 ("El intercambio de datos permite al servidor que ejecuta Hyper-V escribir en el registry de la VM.", True),
 ("La sincronización de reloj permite a la VM usar el procesador del servidor de virtualización.", True),
 ("El Heartbeat permite al servicio de shadow copies hacer un backup en caliente de la VM.", False),
 ("Son necesarios para la acción de Stop que hace un shutdown correcto del SO invitado.", True)],
 "Es falsa la de “siempre instalados”: p44 dice que SE PUEDE INSTALAR Virtual Machine Integration Services para adicionar servicios; es algo que se instala, y la acción de Stop de p45 lo pone como requisito justamente porque puede faltar. Es falsa la del Heartbeat con backup: mezcla dos servicios; el Heartbeat determina si una VM no responde y el backup en caliente con shadow copies es el servicio de Backup. Son verdaderas las direcciones correctas del intercambio de datos y de la sincronización de reloj, y el requisito para el shutdown del invitado.")

q(17, "Acciones de Start", "verdaderas", "las acciones de Start configurables para una VM en Hyper-V", [
 ("Nada.", True),
 ("Automáticamente iniciar si estaba ejecutando cuando el servicio fue parado.", True),
 ("Siempre arrancar esta máquina virtual automáticamente.", True),
 ("Guardar el estado de la máquina virtual en el disco.", False),
 ("Iniciar automáticamente sólo si el invitado tiene los servicios de integración.", False)],
 "Las acciones de Start de p45 son exactamente tres: Nada; Automáticamente iniciar si estaba ejecutando cuando el servicio fue parado; Siempre arrancar esta máquina virtual automáticamente. Guardar el estado de la VM es una acción de STOP (guarda el estado activo en disco para recuperarla al arrancar el servidor). La de iniciar sólo con servicios de integración no existe: el requisito de los servicios de integración es de la acción de Stop “Shutdown el sistema operativo del invitado”. En el TP8 la Automatic Start Action de MaquinaVirtual2 es Nothing.")

q(17, "Acciones de Stop", "falsas", "las acciones de Stop configurables para una VM en Hyper-V", [
 ("Guardar el estado guarda el estado activo de la VM en el disco para recuperarla cuando arranque el servidor.", True),
 ("Apagar la máquina virtual hace un shutdown ordenado del SO invitado, sin pérdida de datos.", False),
 ("Shutdown del SO invitado requiere que estén instalados los Virtual Machine Integration Services.", True),
 ("Guardar el estado requiere los servicios de integración, pero el shutdown del invitado no.", False),
 ("Apagar la máquina virtual la apaga sin guardar nada, y pueden perderse datos.", True)],
 "Es falsa la de “Apagar” con shutdown ordenado: p45 dice que apaga la VM sin guardar nada y pueden perderse datos; el shutdown correcto es la otra acción, “Shutdown el sistema operativo del invitado”. Es falsa la que mueve el requisito: los servicios de integración son necesarios para el shutdown del invitado, no para guardar el estado. Las otras tres son textuales de p45. En el TP8 la Automatic Stop Action de MaquinaVirtual2 es Shut down the guest operating system.")

q(18, "Métricas", "verdaderas", "las métricas de uso de recursos con Hyper-V", [
 ("Se mide el porcentaje de uso de CPU y de memoria física, incluyendo el uso mínimo y máximo de memoria.", True),
 ("Se puede medir el uso máximo de espacio en disco.", True),
 ("Se mide el tráfico entrante del adaptador de red, pero no el saliente.", False),
 ("Para medir hay que habilitar la métrica de recursos, y se puede hacer con Windows PowerShell.", True),
 ("Las métricas vienen habilitadas por defecto y se consultan sólo desde la consola gráfica.", False)],
 "Son verdaderas, según p46, la medición de CPU y memoria física (con mínimo y máximo), el uso máximo de espacio en disco y la necesidad de habilitar la métrica de recursos, que se puede hacer con PowerShell (Enable-VMResourcemetering y relacionados). Es falsa la del tráfico: se miden el tráfico entrante Y el saliente del adaptador de red. Es falsa la de “habilitadas por defecto”: la diapositiva dice que se DEBE habilitar, y los cmdlets que lista son de PowerShell, no de una consola gráfica.")

q(19, "VHD vs VHDX", "verdaderas", "el formato VHDX frente al VHD", [
 ("Un disco VHDX puede ser más grande: 64 TB contra 2 TB del VHD.", True),
 ("Un disco VHDX admite hasta 2 TB, mientras que un VHD admite hasta 64 TB.", False),
 ("El VHDX tiene menos probabilidades de corromperse.", True),
 ("El VHDX soporta tamaños de bloque más grandes, lo que lo hace más eficiente en algunos escenarios.", True),
 ("El VHDX permite mejor alineamiento, pero tiene más probabilidades de corromperse que el VHD.", False)],
 "Las ventajas del VHDX sobre el VHD en p47 son cuatro: puede ser más grande (64 TB sobre 2 TB), tiene menos probabilidades de corromperse, permite mejor alineamiento a lo largo de los sectores del disco y soporta tamaños de bloque más grandes. Por eso es falsa la que invierte los tamaños (2 TB es el VHD, 64 TB el VHDX) y la que dice que el VHDX se corrompe más: la primera mitad (mejor alineamiento) es verdadera y la segunda la invalida.")

q(19, "Tipos de VHD", "verdaderas", "los tipos de VHD que presenta la cátedra", [
 ("Discos virtuales de expansión dinámica.", True),
 ("Discos virtuales de tamaño fijo.", True),
 ("Almacenamiento directamente conectado.", True),
 ("Discos virtuales espejados con aprovisionamiento thin.", False),
 ("Discos dinámicos con volúmenes distribuidos o reflejados.", False)],
 "Los tipos de VHD de p48 son tres: discos virtuales de expansión dinámica, de tamaño fijo y almacenamiento directamente conectado (a los que p50 suma el differencing disk). El disco espejado con aprovisionamiento thin es un disco virtual de Espacios de Almacenamiento de M5 (Mirror/Thin, como en el TP5), no un tipo de VHD. Los discos dinámicos con volúmenes distribuidos o reflejados son los discos dinámicos de Windows de M5, que se oponen a los básicos; tampoco son tipos de VHD.")

q(19, "Qué es un VHD", "falsas", "los discos virtuales (VHD) de Hyper-V", [
 ("Un Virtual Hard Disk es un archivo que representa el tradicional disco rígido de un equipo.", True),
 ("Existen dos formatos de disco virtual: vhd y vhdx.", True),
 ("El formato vhdx no es soportado por Windows Server 2012; recién aparece en versiones posteriores.", False),
 ("Un VHD es una partición física del disco del host que se reserva para cada VM.", False)],
 "Es falsa la de vhdx no soportado: p47 dice que el formato vhdx ES soportado por Windows Server 2012, y en el TP8 se crea Disco2.vhdx con New-VHD sobre ese sistema. Es falsa la de la partición física: un VHD es un ARCHIVO que representa el disco rígido, no una partición; usar un disco físico es el caso aparte del almacenamiento directamente conectado. Son verdaderas la definición de VHD y los dos formatos de p47.")

q(20, "Mantenimiento del almacenamiento", "verdaderas", "el mantenimiento del almacenamiento de las máquinas virtuales", [
 ("Se puede convertir un disco de fijo a dinámico y de dinámico a fijo.", True),
 ("Se puede convertir del formato VHD a VHDX y del VHDX a VHD.", True),
 ("Se puede reducir un VHD fijo o dinámico, pero sólo se puede expandir uno dinámico.", False),
 ("Se puede expandir un VHD dinámico o fijo.", True),
 ("Se puede pasar de VHD a VHDX, pero no se puede volver de VHDX a VHD.", False)],
 "Según p49 las conversiones van en las dos direcciones (fijo↔dinámico, VHD↔VHDX), se puede reducir un VHD dinámico y se puede expandir un VHD dinámico o fijo. Es falsa la que invierte la asimetría: reducir es sólo para el dinámico y expandir es para cualquiera de los dos, no al revés. Es falsa la que niega la vuelta de VHDX a VHD: p49 lista explícitamente “Convertir desde formato VHDX a VHD”.")

q(20, "Differencing disks", "falsas", "los differencing disks", [
 ("Reducen el espacio de almacenamiento, con la penalidad de pagar un costo en la performance.", True),
 ("Mejoran la performance de la VM, a costa de ocupar más espacio de almacenamiento.", False),
 ("Se pueden enlazar múltiples differencing disks a un solo parent disk.", True),
 ("El parent disk se puede modificar libremente mientras tenga differencing disks enlazados.", False),
 ("La herramienta Inspect Disk sirve para reconectar varios differencing disks a un parent perdido.", True)],
 "Es falsa la de la performance: p50 dice lo contrario, reducen el espacio con la penalidad de un costo en la performance. Es falsa la del parent modificable: la diapositiva dice textualmente que no se puede modificar un parent disk (los hijos guardan sólo diferencias respecto de él). Son verdaderas la definición, los múltiples differencing disks por parent y el uso de Inspect Disk para reconectarlos a un parent perdido.")

q(21, "Snapshots", "verdaderas", "las snapshots de una máquina virtual", [
 ("Son una copia en un punto del tiempo de la máquina virtual.", True),
 ("No afectan el estado de la máquina virtual en ejecución.", True),
 ("Cada snapshot es una copia total de los archivos de la VM, igual que la original.", False),
 ("Sus archivos son el de configuración xml, el de estado salvado y el de diferencias .avhd.", True),
 ("Para restaurar alcanza con el archivo de diferencias, sin la copia original.", False)],
 "Son verdaderas las tres afirmaciones de p51: copia en un punto del tiempo, no afecta el estado de la VM en ejecución, y los archivos de configuración xml, de estado salvado y de diferencias .avhd. Es falsa la de la copia total: la línea de tiempo de p51 muestra que la foto de las 14:45 “sólo guarda los cambios”; la copia total es la original de las 7:00. Es falsa la de restaurar sólo con las diferencias: la restauración es “foto original + foto de cambios”.")

q(22, "Tipos de switch virtual", "verdaderas", "los tipos de switch virtual de Hyper-V", [
 ("El externo se usa para mapear una red con un adaptador de red o un equipo de adaptadores de red.", True),
 ("El interno comunica las VM entre sí y también las VM con el servidor de virtualización.", True),
 ("El privado comunica las VM entre sí y también las VM con el servidor de virtualización.", False),
 ("El privado comunica las VM entre sí, pero no comunica a ellas con el servidor de virtualización.", True),
 ("El interno comunica las VM entre sí, pero no las comunica con el servidor de virtualización.", False)],
 "Son verdaderas las tres definiciones textuales de p52: externo (mapea una red con un adaptador o un equipo de adaptadores), interno (VM entre sí y VM con el servidor de virtualización) y privado (VM entre sí, pero no con el servidor). Las dos falsas intercambian interno y privado: la comunicación con el servidor de virtualización es lo único que los diferencia, y la tiene el interno, no el privado.")

q(22, "Switches virtuales", "falsas", "los switches virtuales de Hyper-V", [
 ("Un switch virtual es una versión virtual de un switch de red.", True),
 ("Según la cátedra hay 4 tipos de switch virtual: externo, interno, privado y VLAN.", False),
 ("Los VLAN IDs se usan para extender VLANs dentro del switch del servidor, sobre las redes externas.", True),
 ("El switch externo comunica sólo las VM entre sí, sin usar ningún adaptador de red físico.", False),
 ("En el TP8 los tres switches se crean con el Virtual Switch Manager de la consola de Hyper-V.", True)],
 "Es falsa la de 4 tipos: p52 dice textualmente “Hay 3 tipos de switch virtual” (externo, interno y privado); los VLAN IDs aparecen en la lista pero son una opción para extender VLANs sobre las redes externas, no un cuarto tipo. Es falsa la del externo sin adaptador: el externo es justamente el que mapea la red con un adaptador de red o un equipo de adaptadores; comunicar sólo VM entre sí es el privado. Son verdaderas la definición, el uso de los VLAN IDs y el uso del Virtual Switch Manager en el TP8.")

q(22, "Elegir el switch", "verdaderas", "qué switch virtual corresponde a cada necesidad", [
 ("Para que las VM lleguen a la red física a través de la placa del host, se usa un switch externo.", True),
 ("Para un laboratorio donde las VM se vean entre sí y con el host, se usa un switch privado.", False),
 ("Para que las VM se comuniquen sólo entre ellas, sin el servidor de virtualización, va un switch privado.", True),
 ("Para extender una VLAN de la red externa dentro del host, hay que crear un switch de tipo VLAN.", False),
 ("Para que las VM y el servidor de virtualización se comuniquen, alcanza con un switch interno.", True)],
 "Son verdaderas la del externo (es el único que se mapea a un adaptador de red físico), la del privado (VM entre sí, sin el servidor) y la del interno (VM con el servidor de virtualización), aplicando las definiciones de p52. Es falsa la del laboratorio con el host: si las VM tienen que ver al host hace falta un switch interno; el privado no comunica con el servidor de virtualización. Es falsa la del “switch de tipo VLAN”: los tipos son tres, y los VLAN IDs son una configuración que extiende VLANs sobre las redes externas.")

q(23, "Red de las VM", "verdaderas", "la configuración de red de las máquinas virtuales en Hyper-V", [
 ("El rango de MAC que se asigna dinámicamente a los adaptadores virtuales se define en el Virtual Switch Manager.", True),
 ("Cambiar el rango de MAC afecta en el momento a los adaptadores de red que ya estaban configurados.", False),
 ("DHCP Guard, Router Guard, Port Mirroring y NIC Teaming son características avanzadas del adaptador.", True),
 ("El ID de VLAN y la administración de ancho de banda son características de aceleración de hardware.", False),
 ("La virtualización de redes corre varias redes virtuales sobre una red física, cada una como si fuera física.", True)],
 "Son verdaderas la del rango de MAC en el Virtual Switch Manager (p54, Global Network Settings → MAC Address Range; en el TP8 de 00-15-5D-0F-AB-A0 a 00-15-5D-0F-AB-EF), la lista de características avanzadas de p55 y la definición de virtualización de redes de p53. Es falsa la del cambio inmediato: p54 avisa que el cambio no afecta adaptadores ya configurados; hay que quitarlos y agregarlos de nuevo. Es falsa la del ID de VLAN y el ancho de banda: son propiedades del adaptador; la aceleración de hardware es Cola de Máquina Virtual, IPSEC y SR-IOV.")

# ================================================================= desarrollo
D = [
 {"id": "m8-d01", "seccion": "m8-s4", "real": None,
  "pregunta": "Acerca de la virtualización: a) Defina qué es un hipervisor y describa los hipervisores Tipo 1 y Tipo 2, dando al menos dos ejemplos de cada uno. b) Enumere los tipos de virtualización de plataforma; describa cada uno, exprese un ejemplo y mencione sus ventajas y desventajas.",
  "modelo": """
<h4>a) Hipervisor y sus tipos</h4>
<p><b>Definición.</b> El hipervisor o Virtual Machine Manager (VMM) es el software de virtualización; se ejecuta como parte del SO anfitrión o es el anfitrión (M8 p7). Permite que distintos SO, tareas y configuraciones coexistan en una misma máquina física, abstrae los recursos físicos del anfitrión para las VM, garantiza aislamiento entre los invitados y proporciona una interfaz única para el hardware (p9).</p>
<p><b>Tipo 1 (nativo o bare-metal).</b> Se ejecuta directamente sobre el hardware y gestiona los SO invitados. El SO que corre sobre el hipervisor se llama Dominio de Control; los invitados son Dominios Lógicos. Capas: hardware real → hipervisor → VMs. Ejemplos: Xen, Citrix XenServer, KVM, VMware ESX/ESXi, Microsoft Hyper-V, Proxmox.</p>
<p><b>Tipo 2 (hosted).</b> Se ejecuta en el entorno convencional de un SO: es una capa de software sobre el SO anfitrión. Capas: hardware real → SO anfitrión → software de virtualización → VMs (hardware virtual, SO huésped, aplicaciones). Ejemplos: VMware Workstation, VMware Server, VirtualBox, QEMU, Microsoft Virtual PC.</p>
<p><b>Diferencia.</b> En el tipo 2 hay un SO anfitrión entre el hardware y el hipervisor; en el tipo 1 el hipervisor es la primera capa sobre el hardware.</p>
<p><b>Ejemplo.</b> En el TP1 se usa VirtualBox (tipo 2) sobre el SO de la PC del laboratorio; en el TP8 se instala el rol Hyper-V (tipo 1) en Windows Server 2012, cuya capa hypervisor tiene acceso directo al hardware.</p>
<h4>b) Tipos de virtualización de plataforma</h4>
<p>La virtualización de plataforma crea una máquina virtual con una combinación de hardware y software, en la que se instala un invitado, normalmente un SO completo (p18). Tipos (p20):</p>
<ol>
<li><b>Emulación o simulación</b>: la VM simula un hardware completo y admite invitados de arquitecturas de CPU completamente diferentes a la del anfitrión. Ej.: Bochs, PearPC, QEMU sin aceleración, MAME. Ventaja: simular hardware que no está físicamente disponible. Desventaja: bajo rendimiento, alto coste de computación.</li>
<li><b>Nativa o completa</b>: simula hardware suficiente para que un invitado sin modificar corra aislado sobre el mismo tipo de CPU que el anfitrión; admite hipervisores tipo 1 y 2. Ej.: VirtualBox, Hyper-V, VMware Workstation, KVM+QEMU. Ventaja: flexibilidad y alto rendimiento. Desventaja: no se pueden emular otras arquitecturas.</li>
<li><b>Asistida por hardware</b>: caso especial de la completa con ayuda del procesador: Intel VT-x (Vanderpool, 2005) y AMD-V (Pacifica, 2006), también llamadas HVM. Ventaja: mayor rendimiento en modo completa, que resulta más fácil de implementar. Requisito: aunque el procesador la incluya, hay que activarla en BIOS. Ej.: Xen + Intel VT-x.</li>
<li><b>Paravirtualización</b>: la VM ofrece una API especial que sólo puede usar un SO invitado modificado; sus llamadas al hipervisor son hypercalls. Ej.: Xen en CPU estándar. Ventajas: mayor rendimiento que la nativa, no necesita CPU con soporte de virtualización. Desventaja: hay que modificar el SO invitado.</li>
<li><b>A nivel de SO</b>: el anfitrión virtualiza a nivel de SO; el invitado ejecuta el mismo kernel y no existe hipervisor (virtualización ligera o virtual hosts). Ej.: Docker, FreeBSD jails, Solaris Containers, OpenVZ, LXC. Ventajas: muy rápida, capa muy ligera, rendimiento casi nativo. Desventajas: es muy difícil un aislamiento completo y no se pueden virtualizar SO diferentes.</li>
<li><b>Otros tipos</b>: de bibliotecas (Wine: subconjunto de la API Win32 en Linux, FreeBSD o Solaris), de almacenamiento (RAID, LVM, ZFS), de aplicaciones (JVM; entorno que elimina conflictos entre aplicaciones y con el SO) y de escritorio (VDI: el escritorio como servicio, VM en un cluster centralizado; ej. VMware View).</li>
</ol>
"""},
 {"id": "m8-d02", "seccion": "m8-s19", "real": None,
  "pregunta": "Acerca de la implementación de Hyper-V en Windows Server: a) Defina qué es un VHD y explique las diferencias entre los formatos VHD y VHDX. b) Enumere los tipos de discos virtuales, incluyendo los differencing disks: describa sus propiedades y para qué se usan. c) Describa los tipos de switch virtual, diga para qué se usa cada uno, exprese un ejemplo y explique la diferencia entre el switch interno y el privado.",
  "modelo": """
<h4>a) VHD y formatos</h4>
<p><b>Definición.</b> Un Virtual Hard Disk es un archivo que representa el tradicional disco rígido de un equipo (M8 p47). Existen dos formatos, vhd y vhdx; el vhdx es soportado por Windows Server 2012.</p>
<p><b>Ventajas del VHDX sobre el VHD:</b> puede ser más grande (64 TB contra 2 TB); tiene menos probabilidades de corromperse; permite mejor alineamiento a lo largo de los sectores del disco; soporta tamaños de bloque más grandes, lo que lo hace más eficiente en determinados escenarios.</p>
<h4>b) Tipos de discos virtuales</h4>
<ul>
<li><b>De expansión dinámica</b>: el archivo crece a medida que se escriben datos (agregado: ahorra espacio en el host).</li>
<li><b>De tamaño fijo</b>: el archivo ocupa desde el principio todo su tamaño (agregado).</li>
<li><b>Almacenamiento directamente conectado</b>: la VM usa un disco físico en vez de un archivo (agregado: disco pass-through).</li>
<li><b>Differencing disk</b> (p50): reduce el espacio de almacenamiento con la penalidad de un costo en la performance; se pueden enlazar múltiples differencing disks a un solo parent disk; el parent no se puede modificar; Inspect Disk reconecta differencing disks a un parent perdido; se crean desde la Hyper-V Management Console. Se usa para muchas VM que comparten un SO base.</li>
</ul>
<p><b>Mantenimiento</b> (p49): convertir fijo↔dinámico y VHD↔VHDX, reducir un VHD dinámico, expandir un VHD dinámico o fijo.</p>
<p><b>Ejemplo.</b> En el TP8 se crea por consola <code>Disco1.vhd</code> (VHD, Dynamically expanding, 127 GB) y por PowerShell <code>New-VHD "C:\\MaquinasVirtuales\\MaquinaVirtual2\\Disco2.vhdx" -sizeBytes 10GB</code>; los dos archivos ocupan mucho menos que su tamaño nominal porque son dinámicos.</p>
<h4>c) Switches virtuales</h4>
<p><b>Definición.</b> Un switch virtual es una versión virtual de un switch de red; hay 3 tipos (p52):</p>
<ul>
<li><b>Externo</b>: mapea una red con un adaptador de red o un equipo de adaptadores. Se usa cuando las VM tienen que estar en la red física.</li>
<li><b>Interno</b>: comunica las VM entre sí y también las VM con el servidor de virtualización. Se usa en laboratorios donde el host administra las VM.</li>
<li><b>Privado</b>: comunica las VM entre sí, pero no con el servidor de virtualización. Se usa para redes aisladas sólo entre VM.</li>
</ul>
<p>Además, los VLAN IDs extienden VLANs dentro del switch del servidor de virtualización sobre las redes externas (no son un cuarto tipo).</p>
<p><b>Diferencia interno/privado:</b> los dos comunican VM entre sí y ninguno se mapea a una placa física; sólo el interno incluye al servidor de virtualización.</p>
<p><b>Ejemplo.</b> TP8: con el Virtual Switch Manager se crean “Red externa” (mapeada a la placa física), “Red privada” (Private network) y “Red interna” (Internal network); <i>MaquinaVirtual1</i> y <i>MaquinaVirtual2</i> se conectan a la red privada, así se ven entre ellas pero no con el host.</p>
"""},
]

# ================================================================= auditoría
A = [
 ("Objetivo: Conceptos Básicos de Virtualización", "m8-s3"),
 ("Objetivo: Motivaciones para Implementar Virtualización", "m8-s5"),
 ("Objetivo: Tipos de Virtualización", "m8-s7"),
 ("Objetivo: Tecnologías de Virtualización", "m8-s4"),
 ("Objetivo: Rendimiento", "m8-s9"),
 ("Objetivo: Implementación de Virtualización en Plataforma Microsoft", "m8-s14"),
 ("Título p3: Virtualización – Definición", "m8-s1"),
 ("Título p4–6: Virtualización – Evolución", "m8-s2"),
 ("Título p7–8: Virtualización – Conceptos Básicos", "m8-s3"),
 ("Título p9: Virtualización – Hypervisor", "m8-s3"),
 ("Título p10–11: Virtualización – Tipos de Hypervisor (texto + diagrama)", "m8-s4"),
 ("Título p12–16: Virtualización – ¿Por qué Virtualizar?", "m8-s5"),
 ("Título p17: Virtualización – Beneficios de la Virtualización", "m8-s5"),
 ("Título p18–19: Virtualización – Tipos de Virtualización (plataforma / recursos)", "m8-s6"),
 ("Título p20: Virtualización – Tipos de Virtualización de Plataforma", "m8-s7"),
 ("Título p21: Virtualización – Tipos de Virtualización: Gráfico", "m8-s7"),
 ("Título p22: Virtualización – 1. Emulación", "m8-s7"),
 ("Título p23–24: Virtualización – 2. Virtualización Nativa o Completa", "m8-s7"),
 ("Título p25–26: Virtualización – 3. Virtualización Asistida por Hardware", "m8-s7"),
 ("Título p27: Virtualización – 4. Paravirtualización", "m8-s7"),
 ("Título p28–29: Virtualización – 5. Virtualización a Nivel Sistema Operativo", "m8-s7"),
 ("Título p30–32: Virtualización – 6. Otros Tipos", "m8-s8"),
 ("Título p33–34: Rendimiento y Alta Disponibilidad – 1. Cluster de Virtualización", "m8-s9"),
 ("Título p35–36: Rendimiento y Alta Disponibilidad – 2. Live Migration", "m8-s10"),
 ("Título p37: Windows Azure", "m8-s11"),
 ("Título p38: Virtualización de Escritorio", "m8-s12"),
 ("Título p39: Virtualización de Aplicaciones Microsoft", "m8-s13"),
 ("Título p40: Implementar Hyper-V", "m8-s14"),
 ("Título p41: Dimensionamiento de Servidor de Virtualización", "m8-s14"),
 ("Título p42: Hardware Virtual de una Máquina Virtual", "m8-s15"),
 ("Título p43: Facilidad de Ajustes Dinámicos de Memoria RAM", "m8-s15"),
 ("Título p44: Servicios de Integración de Máquinas Virtuales", "m8-s16"),
 ("Título p45: Configurar Acciones de Start y Stop para las Máquinas Virtuales", "m8-s17"),
 ("Título p46: Métricas del Uso de Recursos con Hyper-V", "m8-s18"),
 ("Título p47: Administrar el Almacenamiento de la Máquina Virtual – ¿Qué es un VHD?", "m8-s19"),
 ("Título p48: Administrar el Almacenamiento de la Máquina Virtual – Tipos de VHD", "m8-s19"),
 ("Título p49: Administrar el Almacenamiento de la Máquina Virtual – Mantenimiento", "m8-s20"),
 ("Título p50: Administrar el Almacenamiento de la Máquina Virtual – Differencing VHDs", "m8-s20"),
 ("Título p51: Administrar el Almacenamiento de la Máquina Virtual – Uso de snapshots", "m8-s21"),
 ("Título p52: Administrar Redes Virtuales", "m8-s22"),
 ("Título p53: Virtualización de Redes con Hyper-V", "m8-s23"),
 ("Título p54: Administrar las MAC Addresses", "m8-s23"),
 ("Título p55: Configurar un Adaptador de Red Virtual", "m8-s23"),
]
AUD = [{"tema": t, "seccion": s, "estado": "cubierto"} for t, s in A]

# ================================================================= glosario
G = [
 ("Anfitrión (host)", "SO que ejecuta el software de virtualización y controla el hardware real.", "m8-s3"),
 ("Invitado (guest)", "SO virtualizado; puede haber varios en un mismo anfitrión y corren dentro de una VM.", "m8-s3"),
 ("Hipervisor / VMM", "Software de virtualización (Virtual Machine Manager); corre como parte del SO anfitrión o es el anfitrión.", "m8-s3"),
 ("Hipervisor tipo 1", "Nativo o bare-metal: corre directo sobre el hardware. Ej.: Hyper-V, ESX/ESXi, Xen, KVM, Proxmox.", "m8-s4"),
 ("Hipervisor tipo 2", "Hosted: capa de software sobre el SO anfitrión. Ej.: VirtualBox, VMware Workstation, QEMU, Virtual PC.", "m8-s4"),
 ("Dominio de Control / Dominios Lógicos", "En el tipo 1: el SO que corre sobre el hypervisor / los invitados.", "m8-s4"),
 ("Emulación", "Simula un hardware completo; admite invitados de otra arquitectura de CPU. Bajo rendimiento.", "m8-s7"),
 ("Virtualización completa", "Invitado sin modificar sobre el mismo tipo de CPU; no emula otras arquitecturas.", "m8-s7"),
 ("HVM", "Nombre neutral de las extensiones x86 de virtualización asistida por hardware (Intel VT-x / AMD-V); hay que activarlas en BIOS.", "m8-s7"),
 ("Hypercalls", "Llamadas del SO invitado modificado al hipervisor en la paravirtualización.", "m8-s7"),
 ("Virtualización a nivel de SO", "Mismo kernel que el anfitrión, sin hipervisor (virtualización ligera). Ej.: Docker, jails, LXC.", "m8-s7"),
 ("Virtualización de recursos", "Simula recursos (almacenamiento, espacios de nombres, red): RAID, LVM, SAN, VPN, clusters.", "m8-s6"),
 ("VDI", "Virtual Desktop Infrastructure: el escritorio como servicio, VM de escritorio en un cluster centralizado. Término de VMware.", "m8-s8"),
 ("Virtualización de la presentación", "Escritorio Remoto basado en sesiones: los usuarios se logean sobre el servidor.", "m8-s12"),
 ("App-V", "Virtualización de aplicaciones de Microsoft: se despliegan desde el servidor cuando se necesitan; aislamiento, streaming, portabilidad.", "m8-s13"),
 ("Live Migration", "Mover una VM en tiempo real a otro servidor físico sin interrumpir a los clientes; requiere almacenamiento compartido (SAN o NAS).", "m8-s10"),
 ("Servicios de integración", "Virtual Machine Integration Services: shutdown, sincronización de reloj, intercambio de datos, heartbeat, backup.", "m8-s16"),
 ("VHD / VHDX", "Archivo que representa un disco rígido; VHD hasta 2 TB, VHDX hasta 64 TB y más robusto.", "m8-s19"),
 ("Differencing disk", "Disco que se enlaza a un parent no modificable; ahorra espacio a costa de performance.", "m8-s20"),
 ("Snapshot", "Copia en un punto del tiempo de la VM; guarda sólo cambios (.avhd) y no afecta la VM en ejecución.", "m8-s21"),
 ("Switch externo", "Mapea la red virtual con un adaptador de red (o equipo de adaptadores) físico.", "m8-s22"),
 ("Switch interno", "Comunica VM entre sí y VM con el servidor de virtualización.", "m8-s22"),
 ("Switch privado", "Comunica sólo VM entre sí; no con el servidor de virtualización.", "m8-s22"),
 ("MAC Address Range", "Rango de MAC que Hyper-V asigna dinámicamente a los adaptadores virtuales; se define en el Virtual Switch Manager.", "m8-s23"),
]
GL = [{"termino": t, "def": d, "seccion": s} for t, d, s in G]

U = {
 "id": 8,
 "titulo": "Virtualización",
 "corto": "Virtualización",
 "fuente": "aaso_mod_8_2026_.pdf (56 diapositivas)",
 "peso": 1,
 "intro": "<p>Un servidor físico por servicio desperdicia hardware, energía y espacio. La virtualización hace que un recurso físico funcione como varios lógicos: la unidad explica cómo (hipervisores tipo 1 y 2, seis tipos de virtualización de plataforma), para qué (aislamiento, consolidación, alta disponibilidad con Live Migration) y cómo se implementa en Microsoft con Hyper-V (discos VHD/VHDX, switches virtuales, servicios de integración). No apareció en ninguno de los 5 exámenes analizados, pero este parcial toma todo: lo más probable son los tipos de hipervisor con sus ejemplos, la tabla de tipos de virtualización con ventajas y desventajas, y Hyper-V (VHD vs VHDX y los tres switches). Es la base teórica del TP8.</p>",
 "secciones": S,
 "conexiones": """<ul>
<li><b>Con el TP8 (Hyper-V)</b>: instalación del rol con Add Roles and Features (“Do not create a virtual switch”, “Use the Default stores locations”, reinicio automático) → s14. Virtual Switch Manager para “Red externa”, “Red privada” (Private network) y “Red interna” (Internal network) → s22; rango MAC 00-15-5D-0F-AB-A0 a 00-15-5D-0F-AB-EF → s23. <code>Disco1.vhd</code> dinámico de 127 GB por consola y <code>Import-Module Hyper-V</code> + <code>New-VHD \"C:\\MaquinasVirtuales\\MaquinaVirtual2\\Disco2.vhdx\" -sizeBytes 10GB</code> → s19. VM por consola (1024 MB, Dynamic Memory) y <code>New-VM -Name MaquinaVirtual2 -MemoryStartupBytes 1024MB -VHDPath \"C:\\MaquinasVirtuales\\MaquinaVirtual2\\Disco2.vhdx\" -SwitchName \"Red Privada\"</code> → s15. Automatic Start Action: Nothing / Automatic Stop Action: Shut down the guest operating system → s17. Instantánea y revertir → s21.</li>
<li><b>Inconsistencias del TP8</b> (del inventario): el switch se crea como “Red privada” y se usa como <code>\"Red Privada\"</code> (usá el nombre exacto que creaste); la Tarea 3 dice “red virtual privada” para la red interna (es Internal network). <i>Agregado:</i> el Ejercicio 3 pone el DVD en “SCSI Controller” y el booteo en “Firmware”, que son de una VM de Generación 2, y esa generación no acepta <code>.vhd</code>; con una VM de Generación 1 el DVD va en el controlador IDE y el orden de booteo en “BIOS”. Hyper-V dentro de VirtualBox requiere virtualización anidada.</li>
<li><b>Con el TP1</b>: VirtualBox es un hipervisor tipo 2 y un ejemplo de virtualización completa (s4, s7). El TP pide explicar la diferencia entre un VDI “dinámicamente reservado” y uno de tamaño fijo: es la misma que entre los VHD de expansión dinámica y de tamaño fijo (s19). <i>Agregado:</i> la “Red interna” <code>intnet</code> de VirtualBox comunica sólo VM entre sí, como el switch <b>privado</b> de Hyper-V, no como el interno: mismo nombre, otro comportamiento.</li>
<li><b>Con M1</b>: “Microsoft Hyper-V 2012” figura entre las ediciones (M1 p12); la imagen montada y las plantillas de máquinas virtuales son medios de instalación (M1 p28–29); Azure es el escenario de nube frente a on-premises (M1 p5–7).</li>
<li><b>Con M5</b>: RAID y SAN son, según M8 p19 y p30, virtualización de recursos/almacenamiento. El servicio de integración Backup usa shadow copies (M5). Los distractores de “tipos de VHD” se arman con conceptos de M5 (discos dinámicos, Storage Spaces Mirror/Thin).</li>
<li><b>Con M7</b>: las VPN aparecen como ejemplo de virtualización de recursos (M8 p19).</li>
</ul>""",
 "fidelidad": {
  "fuentes": "aaso_mod_8_2026_.pdf, diapositivas p2–55 (p1 portada y p56 “FIN MÓDULO 8” excluidas). Texto extraído para p2–7, 9–10, 12–20, 22–33, 35, 37–41, 44–47, 49–50, 52. Transcriptas desde imagen (renderizadas a 90 dpi y leídas): p11, p21, p34, p36, p42, p43, p48, p51, p53, p54, p55; también la figura de p8. TP8 (Trabajo Practico 8 - Virtualizacion.pdf) y TP1 para ejemplos y conexiones. Inconsistencias del TP8 tomadas del inventario (01-inventario.md).",
  "agregado": "s4: por qué Hyper-V es tipo 1 aunque se instale como rol, y la nota sobre la clasificación de KVM. s10: lectura de la figura de Live Migration (viaja la memoria, no el disco). s11: nombre actual Microsoft Azure. s14: Data Execution Prevention como nombre oficial de “Data Execution Protection”. s16: “Hearbeat” → Heartbeat. s18: Measur-VM (cátedra, p46) → Measure-VM. s19: descripción de los tipos de VHD (dinámico, fijo, pass-through), que New-VHD sin tipo crea uno dinámico, y la respuesta a “qué espacio ocupan” del TP8. s20: mecanismo del differencing disk. s21: checkpoints y .avhdx. s22: columnas deducidas de la tabla de switches. s23: qué hacen DHCP Guard y Router Guard. Conexiones: Generación 1 vs 2 y virtualización anidada en el TP8; la “Red interna” de VirtualBox se comporta como el switch privado de Hyper-V.",
  "huecos": "Ninguna imagen ilegible. La cátedra no enumera ventajas/desventajas para la virtualización asistida por hardware ni para los “otros tipos” (salvo App-V y la eliminación de conflictos en aplicaciones); se dice así, sin completar. La numeración de “¿Por qué virtualizar?” repite el 4 (son 8 ítems numerados 1–7)."
 },
 "auditoria": AUD,
 "glosario": GL,
 "quiz": Q,
 "desarrollo": D,
}

out = "ASO.addUnit(" + json.dumps(U, ensure_ascii=False, indent=1) + ");\n"
open("/home/claude/aso2-estudio/data/m8.js", "w", encoding="utf-8").write(out)
print("ok", len(S), "secciones", len(Q), "preguntas")
