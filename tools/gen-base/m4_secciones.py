# -*- coding: utf-8 -*-
# Secciones del resumen M4 (contenido transcripto de aaso_mod_4_2026.pdf)

SECCIONES = []

def S(id, titulo, estrellas, pags, html):
    SECCIONES.append({"id": id, "titulo": titulo, "estrellas": estrellas, "pags": pags, "html": html.strip()})

# ---------------------------------------------------------------- TCP/IP
S("m4-s1", "Suite de protocolos TCP/IP y protocolos de aplicación", 1, "p2–5", '''
<p>Para que equipos de fabricantes distintos, sobre medios distintos (cable, Wi-Fi, celular), puedan hablar entre sí hace falta un conjunto común de protocolos organizado en capas: cada capa resuelve un problema y le ofrece un servicio a la de arriba. Eso es la suite TCP/IP, y es la base de todo lo que sigue en la unidad (IPv4, IPv6, DHCP y DNS).</p>
<h4>Objetivos oficiales del módulo (p2)</h4>
<ul><li>Describir la suite del protocolo TCP/IP</li><li>Describir el direccionamiento IPv4</li><li>Describir el servicio DHCP</li><li>Describir el servicio DNS</li><li>Describir IPv6</li></ul>
<h4>Las cuatro capas (p3–4)</h4>
<div class="tbl"><table><thead><tr><th>Capa TCP/IP</th><th>Capas OSI que abarca</th><th>Protocolos que muestra la diapositiva</th></tr></thead><tbody>
<tr><td><b>Application</b></td><td>Application, Presentation, Session</td><td>HTTP, FTP, SMTP, DNS, POP3, SNMP</td></tr>
<tr><td><b>Transport</b></td><td>Transport</td><td>TCP, UDP</td></tr>
<tr><td><b>Internet</b></td><td>Network</td><td>IPv4 (con ARP, IGMP e ICMP en el mismo recuadro) e IPv6</td></tr>
<tr><td><b>Network Interface</b></td><td>Data Link, Physical</td><td>Ethernet, Wi-Fi, Mobile broadband</td></tr>
</tbody></table></div>
<p>Detalles del gráfico que conviene retener:</p>
<ul>
<li>OSI tiene 7 capas y TCP/IP 4: las tres superiores de OSI se juntan en <b>Application</b> y las dos inferiores en <b>Network Interface</b>.</li>
<li>El recuadro "TCP/IP Protocol Suite" abarca Application, Transport e Internet. Ethernet, Wi-Fi y Mobile broadband quedan <b>fuera</b> del recuadro: son la tecnología de red sobre la que corre la suite.</li>
<li><b>ARP, IGMP e ICMP</b> están dibujados dentro del recuadro de <b>IPv4</b>, no del de IPv6. Esto se conecta con la diapositiva 57: en IPv6 la resolución de direcciones no usa broadcast ARP sino mensajes multicast <i>Neighbor Solicitation</i>, y el multicast no usa IGMP sino <i>Multicast listener discovery</i>.</li>
</ul>
<h4>Protocolos de la capa de aplicación (p5)</h4>
<p>La diapositiva lista: <b>HTTP, HTTP-S, RDP, SMB, SMTP, POP3, FTP</b>.</p>
<div class="agregado"><b>Agregado</b><p>Para qué sirve cada uno (la diapositiva sólo los nombra): HTTP/HTTP-S, web sin cifrar y cifrada; RDP, Escritorio Remoto de Windows; SMB, compartir archivos e impresoras en redes Windows (las carpetas compartidas del M5); SMTP, envío de correo; POP3, descarga de correo; FTP, transferencia de archivos.</p></div>
''')

S("m4-s2", "Socket y puertos bien conocidos", 1, "p6–7", '''
<p>Una dirección IP lleva el paquete hasta el equipo, pero en ese equipo corren muchos servicios a la vez (web, correo, DNS). Hace falta algo más para que el paquete llegue al servicio correcto: el número de puerto, y la combinación completa se llama socket.</p>
<div class="def"><b>Socket</b><p>Socket: es una combinación de dirección ip, protocolo de transporte y un número de puerto.</p><span class="src">M4 p6</span></div>
<p>El gráfico de la p6 muestra la pila: arriba los servicios con su puerto (<b>HTTP (80), HTTPS (443), POP3 (110), SMTP (25), DNS (53), FTP (21)</b>), en el medio <b>TCP/UDP</b> y abajo <b>IPv4</b> e <b>IPv6</b>. El socket sale de tomar un elemento de cada nivel.</p>
<div class="ej"><b>Ejemplo</b><p>Un servidor web con la IP 10.10.0.10 (la de la p14) que atiende HTTP sobre TCP escucha en el socket 10.10.0.10 + TCP + puerto 80. Si además sirve HTTPS, ese es otro socket: 10.10.0.10 + TCP + 443. La misma IP, dos servicios distintos.</p></div>
<h4>Puertos bien conocidos (tabla de la p7)</h4>
<div class="tbl"><table><thead><tr><th>Puerto</th><th>Servicio</th><th>Puerto</th><th>Servicio</th></tr></thead><tbody>
<tr><td>21</td><td>FTP</td><td>110</td><td>POP3</td></tr>
<tr><td>22</td><td>ssh</td><td>143</td><td>IMAP</td></tr>
<tr><td>25</td><td>SMTP</td><td>443</td><td>https</td></tr>
<tr><td>53</td><td>DNS</td><td>993</td><td>IMAP ssl</td></tr>
<tr><td>80</td><td>http</td><td>995</td><td>POP ssl</td></tr>
</tbody></table></div>
<p>Pares que se confunden: <b>POP3 110 / IMAP 143</b> y sus versiones seguras <b>POP ssl 995 / IMAP ssl 993</b>; <b>SMTP 25</b> (envío) contra POP3/IMAP (lectura). La tabla no trae puertos para RDP ni SMB, aunque los dos aparecen en la p5.</p>
''')

S("m4-s3", "Direccionamiento IPv4: públicas, privadas, binario y clases", 1, "p8–11", '''
<p>Cada interfaz necesita una dirección única dentro de su red, y la red tiene que poder organizarse en forma jerárquica para que los routers sepan a dónde mandar cada paquete. Al mismo tiempo, no alcanzan las direcciones para que todas las PC del mundo tengan una única en Internet: por eso hay direcciones públicas y privadas.</p>
<h4>Direccionamiento jerárquico (p8)</h4>
<p>El diagrama muestra un router central que une cuatro redes /16 (10.1.0.0/16, 10.2.0.0/16, 10.3.0.0/16 y 10.4.0.0/16), y cada una se subdivide de otra forma:</p>
<ul>
<li>10.1.0.0/16 en redes /24: 10.1.1.0/24, 10.1.2.0/24, 10.1.3.0/24, 10.1.4.0/24.</li>
<li>10.2.0.0/16 en redes /24: 10.2.1.0/24 a 10.2.6.0/24.</li>
<li>10.3.0.0/16 en redes /28: 10.3.0.16/28, 10.3.0.32/28, 10.3.0.48/28, 10.3.0.64/28.</li>
<li>10.4.0.0/16 en redes /20: 10.4.16.0/20, 10.4.32.0/20, 10.4.48.0/20, 10.4.64.0/20, 10.4.80.0/20.</li>
</ul>
<p>La idea: el prefijo corto (/16) identifica una zona entera y, adentro, cada zona arma subredes del tamaño que necesita. Es la base del subnetting y del VLSM (sección siguiente).</p>
<h4>Públicas y privadas (p9)</h4>
<div class="def"><b>Dirección IP pública</b><p>Es requerida por los dispositivos para conectarse a internet. Deben ser únicas en el mundo, son ruteables en Internet y deben ser asignadas por IANA/RIR.</p><span class="src">M4 p9</span></div>
<div class="def"><b>Dirección IP privada</b><p>No es ruteable en Internet, son la 10.0.0.0/8, 172.16.0.0/12 y la 192.168.0.0/16. Son asignadas localmente en las corporaciones.</p><span class="src">M4 p9</span></div>
<p>El gráfico: una <b>Red local</b> con un <b>Router ADSL</b> hacia <b>Internet</b>. El router tiene una IP privada hacia adentro (Ej: 192.168.0.254, que es la puerta de enlace) y una IP pública hacia afuera (Ej: 80.58.3.25). Rango de IPs utilizables: desde 192.168.0.1 hasta 192.168.0.253.</p>
<p>Esto es lo que después se compara con IPv6: la <b>Unicast Local Única</b> "es equivalente a las direcciones IP privadas" (p62) y la <b>Unicast Global</b> es la ruteable (p61).</p>
<h4>Valor binario (p10)</h4>
<p>Cada octeto tiene 8 bits, del <b>Bit 7</b> al <b>Bit 0</b>, que valen 2^7 … 2^0, es decir <b>128, 64, 32, 16, 8, 4, 2, 1</b>. El valor decimal del octeto es la suma de los bits en 1.</p>
<div class="ej"><b>Ejemplo</b><p>192 = 128 + 64, en binario 11000000. 168 = 128 + 32 + 8, en binario 10101000. Por eso 192.168.20.0 aparece en la p13 como 11000000.10101000.00010100.00000000 (20 = 16 + 4).</p></div>
<h4>Clases (p11, "Implementación simple de IPv4")</h4>
<div class="tbl"><table><thead><tr><th>Clase</th><th>Desde</th><th>Hasta</th><th>Qué identifica</th></tr></thead><tbody>
<tr><td>A</td><td>0.0.0.0</td><td>127.255.255.255</td><td>1er octeto = identificador de red; 3 octetos = identificador de estación</td></tr>
<tr><td>B</td><td>128.0.0.0</td><td>191.255.255.255</td><td>2 octetos de red; 2 de estación</td></tr>
<tr><td>C</td><td>192.0.0.0</td><td>223.255.255.255</td><td>3 octetos de red; 1 de estación</td></tr>
<tr><td>D</td><td>224.0.0.0</td><td>239.255.255.255</td><td>Dirección de grupo</td></tr>
<tr><td>E</td><td>240.0.0.0</td><td>247.255.255.255</td><td>Indefinido</td></tr>
</tbody></table></div>
<p>La clase D (224 a 239) es el mismo rango que la p60 llama multicast IPv4: <b>224.0.0.0/4</b>.</p>
<div class="agregado"><b>Agregado</b><p>La diapositiva pone como fin de la clase E 247.255.255.255. Lo usual es tomar la clase E como 240.0.0.0 a 255.255.255.255. Si te lo preguntan, citá el rango de la cátedra.</p></div>
''')

S("m4-s4", "Subnetting y máscara de red de longitud variable (VLSM)", 1, "p12–13", '''
<p>Una sola red grande junta todo el tráfico en un mismo dominio y no sirve para varias sedes. Subnetting la parte en subredes, y VLSM permite que esas subredes tengan tamaños distintos para no desperdiciar direcciones (una LAN necesita muchas, un enlace WAN apenas un par).</p>
<h4>Subnetting en IPv4 (p12)</h4>
<div class="def"><b>Subnetting: beneficios</b><p>Cuando se aplica subnetting, se subdivide la red en subredes, obteniéndose un único ID para cada subred, partiendo el ID de la red principal.</p><span class="src">M4 p12</span></div>
<p>Con subnetting, se puede:</p>
<ul><li>Implementar redes en varias ubicaciones a partir de una única red</li><li>Reducir la congestión de tráfico, segmentando las redes</li><li>Incrementar la seguridad utilizando firewalls</li><li>Solucionar las limitaciones de la tecnología actual</li></ul>
<h4>VLSM, el ejemplo de la p13 paso a paso</h4>
<ol>
<li>Se parte de <b>192.168.20.0/24</b> (11000000.10101000.00010100.00000000).</li>
<li>Se toman prestados <b>3 bits</b> del cuarto octeto, que pasa a /27: salen <b>8 subredes</b> (0 a 7) de 32 direcciones cada una: .0, .32, .64, .96, .128, .160, .192 y .224.</li>
<li>Las subredes 0 a 3 (192.168.20.0/27, .32/27, .64/27, .96/27) se asignan a las <b>LAN A, B, C y D</b>. Las 4, 5 y 6 (.128, .160, .192) quedan disponibles.</li>
<li>La subred 7 (<b>192.168.20.224/27</b>) se vuelve a partir: "Se toman prestados 3 bits más de la subred 7", y queda en <b>/30</b>: ocho subredes de 4 direcciones (7:0 a 7:7) = .224, .228, .232, .236, .240, .244, .248 y .252.</li>
<li>Las tres primeras /30 (.224/30, .228/30 y .232/30) se usan para los enlaces <b>WAN</b>. Las demás (.236 a .252) quedan "Sin utilizar/disponible".</li>
</ol>
<p>Ahí está la longitud variable: en la misma red /24 conviven máscaras /27 (LAN) y /30 (WAN).</p>
<div class="agregado"><b>Agregado</b><p>Cuántos hosts entran: en cada subred se resta la dirección de red y la de broadcast. Una /27 tiene 32 direcciones y 30 útiles; una /30 tiene 4 direcciones y 2 útiles, justo lo que necesita un enlace punto a punto entre dos routers.</p></div>
<div class="agregado"><b>Agregado: supernetting (tomado en R24-T1 D3a, no figura en el material 2026)</b><p>Es lo inverso del subnetting: en vez de pedir bits prestados a la parte de host, se le sacan bits a la parte de red para <b>juntar varias redes contiguas en un solo prefijo más corto</b>. Ventaja: el router anuncia una sola ruta en lugar de muchas, así que la tabla de ruteo es más chica y se procesa más rápido (sumarización de rutas). Ejemplo: 192.168.0.0/24, 192.168.1.0/24, 192.168.2.0/24 y 192.168.3.0/24 comparten los primeros 22 bits, y se anuncian juntas como <b>192.168.0.0/22</b>. Condición: las redes tienen que ser contiguas y el bloque tiene que empezar en un múltiplo de su tamaño.</p></div>
''')

S("m4-s5", "Configuración y diagnóstico de IPv4: comandos, herramientas y cmdlets", 1, "p14–16", '''
<p>Un servidor no puede depender de DHCP para su propia dirección: los DC, los DNS y el mismo servidor DHCP llevan IP estática. Hay que saber configurarla sin la interfaz gráfica (en Server Core no hay otra forma) y diagnosticar cuando algo no conecta. El teórico no pide comandos (patrón de evaluación), pero el práctico sí.</p>
<h4>Configurar direcciones IPv4 con comandos (p14), textual</h4>
<p>Línea de comandos:</p>
<pre class="cmd">Netsh interface ipv4 set address name="Local Area Connection" source=static addr=10.10.0.10 mask=255.255.255.0 gateway=10.10.0.1</pre>
<p>Windows PowerShell:</p>
<pre class="cmd">New-NetIPAddress –InterfaceAlias "Local Area Connection" –IPAddress 10.10.0.10 -PrefixLength 24 –DefaultGateway 10.10.0.1</pre>
<pre class="cmd">Set-DNSClientServerAddresses –InterfaceAlias "Local Area Connection" -ServerAddresses 10.12.0.1,10.12.0.2</pre>
<p>Diferencias de forma: <code>netsh</code> pide la máscara completa (<code>mask=255.255.255.0</code>), y <code>New-NetIPAddress</code> la longitud del prefijo (<code>-PrefixLength 24</code>). La IP y la puerta de enlace se configuran con un cmdlet y los servidores DNS con otro.</p>
<div class="agregado"><b>Agregado: errores de tipeo de la cátedra</b><p>La diapositiva escribe <code>Set-DNSClientServerAddresses</code>; el nombre correcto del cmdlet es <code>Set-DnsClientServerAddress</code> (sin la "es" final). También usa guiones largos (–) delante de algunos parámetros: en la consola escribilos con guión común (-).</p></div>
<h4>Herramientas para solucionar problemas de direccionamiento IPv4 (p15)</h4>
<ul><li>Ipconfig</li><li>Ping</li><li>Tracert</li><li>Pathping</li><li>Telnet</li><li>Netstat</li><li>Resource Monitor</li><li>Windows Network Diagnostic</li><li>Event Viewer</li></ul>
<h4>Cmdlets para direccionamiento IPv4 (p16)</h4>
<p>"Algunos de los nuevos cmdlets de Windows PowerShell":</p>
<pre class="cmd">Get-NetAdapter
Restart-Netadapter
Get-NetIPInterface
GetNetIPAddress
Get-NetRoute
Get-DNSClientCache
Get-DNSClientServerAddress
Get-NetConnectionProfile</pre>
<div class="agregado"><b>Agregado</b><p>La diapositiva escribe <code>GetNetIPAddress</code>, sin guión. La forma correcta es <code>Get-NetIPAddress</code>, que es como lo usa el TP4 (<code>Get-NetIPAddress | Format-Table InterfaceAlias,InterfaceIndex,IPv6Address</code>).</p></div>
''')

# ---------------------------------------------------------------- DHCP
S("m4-s6", "DHCP: objetivos, beneficios y entrega de direcciones (paquetes de alquiler)", 1, "p18–21", '''
<p>Configurar a mano la IP, la máscara, el router y el DNS de cada PC no escala: hay errores de tipeo, direcciones duplicadas y mucho trabajo cada vez que una máquina cambia de lugar. El TP3 arranca con esa frase: "La configuración manual ya no escala". DHCP le entrega esa configuración a cada cliente en forma automática y lleva el registro de qué dirección prestó a quién.</p>
<h4>Objetivos de la parte DHCP (p18)</h4>
<ul><li>Instalar del Rol de Servidor DHCP</li><li>Configurar los ámbitos de direcciones</li><li>Administrar la base de datos de DHCP</li><li>Asegurar y monitorear el rol del servidor DHCP</li></ul>
<p><b>Instalar el rol</b>: no tiene diapositiva propia en el material teórico. El procedimiento está en el TP3: en el Server Manager se agrega el rol DHCP server, se sigue el wizard, se <b>autoriza</b> el rol desde las notificaciones y se crean <b>2 grupos de seguridad</b> para administrarlo (los de la p32), con el usuario Administrator del dominio (Post Deployment Configuration).</p>
<h4>Beneficios de DHCP (p19)</h4>
<div class="tbl"><table><thead><tr><th>Configuración automática de IP</th><th>Configuración manual de IP</th></tr></thead><tbody>
<tr><td>Direcciones IP otorgadas automáticamente</td><td>Las direcciones IP se otorgan manualmente</td></tr>
<tr><td>Se asegura la correcta configuración</td><td>Las configuraciones pueden ser erróneas</td></tr>
<tr><td>La configuración en el cliente se actualiza automáticamente</td><td>Pueden aparecer problemas en la red</td></tr>
<tr><td>Se elimina una fuente común de problemas de red</td><td>Se incrementa el trabajo administrativo cuando el movimiento de PC es importante</td></tr>
</tbody></table></div>
<h4>Entrega de direcciones IP (p20)</h4>
<ul>
<li><b>Cliente no DHCP</b>: configura la IP manualmente. No participa.</li>
<li><b>Cliente 1 DHCP</b> (configuración IP automática): con el servidor se da la <b>generación de la concesión</b>.</li>
<li><b>Cliente 2 DHCP</b> (configuración IP automática): ya tenía concesión y hace la <b>renovación de la concesión</b>.</li>
<li><b>Servidor DHCP</b> con su <b>base de datos DHCP</b>: Dirección IP 1: concedida; Dirección IP 2: concedida; Dirección IP 3: <b>Libre</b>.</li>
</ul>
<p>La dirección no se regala, se <b>alquila</b> (concesión): el cliente la tiene por un tiempo (el <i>Lease duration</i> del ámbito, p24) y la renueva.</p>
<h4>Paquetes de alquiler de direcciones (p21)</h4>
<p>El diagrama tiene tres líneas de tiempo: Servidor (No seleccionado), Cliente y Servidor (Seleccionado).</p>
<ol>
<li><b>Cliente</b>: "Comienza inicialización" y envía <b>DHCPDISCOVER</b>, que llega a <b>los dos</b> servidores.</li>
<li><b>Cada servidor</b>: "Determina configuración" y responde con <b>DHCPOFFER</b>. El cliente recibe dos ofertas.</li>
<li><b>Cliente</b>: "Selecciona configuración" y envía <b>DHCPREQUEST</b>, que también llega a los <b>dos</b> servidores.</li>
<li><b>Servidor seleccionado</b>: "Consigna configuración" y envía <b>DHCPACK</b> (en la diapositiva está rotulado "DHCPPACK").</li>
<li><b>Cliente</b>: "Completa inicialización". Ya tiene la dirección.</li>
<li>Más adelante, en la "Terminación adecuada", el <b>cliente</b> envía <b>DHCPRELEASE</b> y el servidor seleccionado "Termina contrato".</li>
</ol>
<div class="agregado"><b>Agregado</b><p>Regla mnemotécnica: <b>DORA</b> (Discover, Offer, Request, Ack). El DHCPREQUEST llega también al servidor no seleccionado (así está dibujado), y con eso ese servidor se entera de que su oferta no se aceptó y puede volver a ofrecer la dirección. "DHCPPACK" es un error de la diapositiva: el mensaje se llama DHCPACK, como lo confirman las estadísticas de la p33 ("Acks", "Nacks").</p></div>
''')

S("m4-s7", "Agente de reenvío DHCP y autorización del servidor", 1, "p22–23", '''
<p>Dos problemas distintos. Primero, el cliente sin dirección pide por <b>broadcast</b>, y el broadcast no pasa de su subred: si el servidor DHCP está en otra subred, alguien tiene que reenviarle el pedido. Segundo, cualquiera podría enchufar un servidor DHCP y repartir direcciones equivocadas, así que en un dominio sólo atienden los servidores que Active Directory autorizó.</p>
<h4>Agente de reenvío DHCP (p22, diagrama "DHCP RELAY INFORMATION OPTION")</h4>
<ol>
<li>El <b>Client</b> manda su pedido en <b>BROADCAST</b> y lo recibe el agente de reenvío de su segmento.</li>
<li>"Relay Agents adds extra information options prior to unicast DHCP requests to DHCP server": el agente agrega información (Access server port number, Frame relay DLCI, caller ID) y lo reenvía en <b>UNICAST</b> al DHCP Server, atravesando los routers.</li>
<li>"Based on appended information returns the appropriate IP address and policies": el servidor elige la dirección y las políticas según esa información y responde en <b>UNICAST</b>.</li>
<li>"Removes appended information, applies the policies and assigns the proposed IP address to client": el agente quita la información agregada, aplica las políticas y le asigna al cliente la dirección propuesta (<b>UNICAST</b>).</li>
</ol>
<p>Lo que hay que retener: del cliente al agente va <b>broadcast</b>; del agente al servidor y de vuelta, <b>unicast</b>.</p>
<div class="agregado"><b>Agregado</b><p>El agente de reenvío es lo que permite que un único servidor DHCP atienda los ámbitos de varias subredes remotas (Scope A, Scope B de la p24) sin poner un servidor en cada una. La "relay information option" del título es la opción 82 de DHCP.</p></div>
<h4>Autorización del servidor DHCP (p23)</h4>
<div class="def"><b>Autorización de DHCP</b><p>La autorización de DHCP es el proceso de registrar el servicio DHCP en un dominio de Directorio Activo.</p><span class="src">M4 p23</span></div>
<ul>
<li><b>Servidor1 DHCP</b>: Autorizado, atiende Solicitudes DHCP.</li>
<li><b>Servidor2 DHCP</b>: Desautorizado, <b>no responde solicitudes</b>.</li>
<li>"El cliente DHCP recibe una IP del servidor DHCP autorizado". El controlador de dominio (Directorio Activo) es donde queda el registro.</li>
</ul>
<p>Se conecta con la p31: para prevenir servidores no deseados, "se debe deshabilitar o desautorizar a cualquier servidor DHCP de Active Directory que no deba entregar direcciones ip". En el TP3, el paso 3 de la instalación es justamente autorizar el rol.</p>
''')

S("m4-s8", "Ámbitos (scopes), reservas, opciones y niveles de aplicación", 2, "p24–27", '''
<p>El servidor necesita saber <b>qué</b> direcciones puede prestar, en <b>qué red</b>, <b>por cuánto tiempo</b>, cuáles dejar afuera porque son estáticas y qué otros datos (router, DNS) mandar con cada dirección. El ámbito agrupa todo eso para una red. Fue pregunta de desarrollo en P25-T1 D3.</p>
<h4>Ámbitos de direcciones IP (p24)</h4>
<div class="def"><b>Scope (ámbito)</b><p>Un scope es un rango de direcciones IP que están disponibles para asignar.</p><span class="src">M4 p24</span></div>
<p>El gráfico: un único <b>DHCP Server</b> con un <b>Scope A</b> que atiende la <b>LAN A</b> y un <b>Scope B</b> que atiende la <b>LAN B</b>. Un ámbito corresponde a una red; un servidor puede tener varios.</p>
<h4>Propiedades del scope (p24)</h4>
<div class="tbl"><table><thead><tr><th>Propiedad</th><th>Qué es</th><th>Valor en el TP3 (Oficina Salta)</th></tr></thead><tbody>
<tr><td><b>Scope name</b></td><td>Nombre del ámbito</td><td>Oficina Salta</td></tr>
<tr><td><b>Network ID</b></td><td>La red a la que pertenece el ámbito</td><td>192.168.0.0</td></tr>
<tr><td><b>Subnet mask</b></td><td>Máscara de esa red</td><td>255.255.255.0 (Length 24)</td></tr>
<tr><td><b>Network IP address range</b></td><td>Primera y última dirección que se pueden prestar</td><td>192.168.0.2 a 192.168.0.200</td></tr>
<tr><td><b>Exclusion range</b></td><td>Direcciones del rango que no se prestan, porque se configuran estáticas</td><td>192.168.0.2 a 192.168.0.10</td></tr>
<tr><td><b>Lease duration</b></td><td>Cuánto dura el alquiler (concesión) antes de renovar</td><td>por defecto</td></tr>
<tr><td><b>Router</b></td><td>Puerta de enlace que recibe el cliente</td><td>192.168.0.1 (cargado como opción)</td></tr>
</tbody></table></div>
<p>El escenario del TP3 explica el exclusion range: "Los servidores y algunos otros dispositivos serán configurados con direcciones IP estáticas, por lo que deberá dejar un rango de direcciones excluido del scope". El Network ID 192.168.0.0 se deduce del rango y la máscara; el TP no lo escribe aparte.</p>
<p>La captura de la consola DHCP (p29) muestra que hay ámbitos en las dos ramas, <b>IPv4</b> e <b>IPv6</b> (un "Ámbito [2001:db8:1234:5678::]" bajo IPv6).</p>
<h4>Reserva de direcciones IP (p25)</h4>
<p>La diapositiva muestra una tabla "Reserva de dirección IP" con Índice, <b>Dirección MAC</b> (AA:BB:CC:DD:EE:FF) y <b>Dirección IP</b>: 12:34:56:78:AB:CD → 192.168.1.22; 22:55:6B:56:44:AE → 192.168.1.23; AA:11:AA:11:AA:11 → 192.168.1.45; 22:33:44:55:66:77 → 192.168.1.77; BB:CC:DD:11:22:33 → 192.168.1.101.</p>
<p>Una reserva asocia una MAC con una IP del ámbito: ese equipo sigue pidiendo por DHCP, pero siempre recibe la misma dirección. El TP3 la usa para la laptop de un gerente, que "necesita mantener siempre la misma dirección dentro de la empresa, pero también debe poder ser utilizada fuera de la misma". Si se le pusiera una IP estática, la laptop no andaría fuera de la empresa; con la reserva queda en DHCP en todos lados.</p>
<div class="tbl"><table><thead><tr><th></th><th>Exclusion range</th><th>Reserva</th></tr></thead><tbody>
<tr><td>Qué hace</td><td>Saca direcciones del reparto</td><td>Ata una dirección a una MAC</td></tr>
<tr><td>El equipo usa DHCP</td><td>No: se configura a mano (estática)</td><td>Sí: la recibe por DHCP</td></tr>
<tr><td>Uso típico</td><td>Servidores, impresoras con IP fija</td><td>Equipo que necesita siempre la misma IP pero sigue en DHCP</td></tr>
</tbody></table></div>
<h4>Opciones de DHCP (p26)</h4>
<div class="def"><b>Opciones de DHCP</b><p>Las opciones de DHCP son los parámetros de la configuración que el servicio de DHCP asigna a los clientes junto con la dirección IP.</p><span class="src">M4 p26</span></div>
<p>Configuración de cliente DHCP que muestra el gráfico: <b>Dirección IP</b>, <b>subnet mask</b> y <b>Opciones DHCP</b>: Dirección IP del Router, Dirección de DNS server, Dirección de WINS server, Nombre de dominio DNS.</p>
<h4>Cómo se aplican las opciones (p27)</h4>
<p>"Las opciones de DHCP se pueden aplicar en varios niveles": <b>Server</b>, <b>Ámbito</b>, <b>Clase</b>, <b>Reservadas al cliente</b>.</p>
<div class="tbl"><table><thead><tr><th>Nivel</th><th>A quién le llega la opción</th></tr></thead><tbody>
<tr><td>Server</td><td>A los clientes de todos los ámbitos del servidor</td></tr>
<tr><td>Ámbito</td><td>A los clientes de ese ámbito</td></tr>
<tr><td>Clase</td><td>A los clientes que pertenecen a esa clase</td></tr>
<tr><td>Reservadas al cliente</td><td>Sólo al equipo de esa reserva</td></tr>
</tbody></table></div>
<div class="agregado"><b>Agregado</b><p>Cuando la misma opción está en varios niveles, gana la más específica: reserva sobre clase, clase sobre ámbito, ámbito sobre servidor. Las clases se identifican por un dato que manda el cliente (clase de proveedor o de usuario). Ejemplo: el DNS se pone a nivel Server, porque es el mismo para todas las sedes, y el Router a nivel Ámbito, porque cada LAN tiene su propia puerta de enlace.</p></div>
<div class="trampa"><b>Así lo toma la cátedra</b><p>P25-T1 D3: "defina qué es un ámbito o scope de direcciones, cuáles son las propiedades de ese ámbito, para qué se usan, y qué alcance pueden tener". Una respuesta completa tiene cuatro partes: la definición textual de la p24, las siete propiedades, el uso (repartir automáticamente las direcciones de una red con exclusiones, reservas y opciones) y el alcance (un ámbito por red, varios por servidor, ámbitos IPv4 e IPv6, y los cuatro niveles de opciones). Sin ejemplo vale cero: usá el de Oficina Salta. Trampas típicas en un múltiple choice: el <b>Router</b> aparece como propiedad del scope (p24) <i>y</i> como opción (p26), las dos cosas son verdaderas; un exclusion range no es una reserva; los niveles son Server/Ámbito/Clase/Reservadas, no "dominio" ni "bosque".</p></div>
''')

S("m4-s9", "Base de datos DHCP y backup", 1, "p28–29", '''
<p>Si el servidor pierde el registro de qué dirección prestó a quién, puede repetir direcciones y generar conflictos. Por eso guarda todo en una base de datos que hay que conocer y respaldar.</p>
<div class="def"><b>Base de datos DHCP</b><p>La base de datos de DHCP es una base de datos dinámica que contiene información de configuración tal como: Ámbitos, Reservas, Direcciones Alquiladas.</p><span class="src">M4 p28</span></div>
<ul>
<li>"Windows Server 2012 almacena la base de datos de DHCP en la carpeta <code>%System Root%\\system32\\dhcp</code>".</li>
<li>"Los archivos de la base de datos de DHCP son: <code>Dhcp.mdb</code>, <code>dhcp.tmp</code>, <code>j50.log</code> y <code>j50*.log</code>, <code>res*.log</code> y <code>j50,chk</code>".</li>
</ul>
<div class="agregado"><b>Agregado</b><p>La variable de entorno se escribe <code>%SystemRoot%</code>, todo junto (en general es C:\\Windows), y el último archivo es <code>j50.chk</code>, con punto: la coma es un error de tipeo de la diapositiva. Los .log son el registro de transacciones de la base y el .chk es el punto de control.</p></div>
<h4>Backup de la base de datos (p29)</h4>
<p>La captura muestra la consola <b>DHCP</b> (menús Archivo, Acción, Ver, Ayuda). En el árbol: DHCP → <b>server2012</b> → IPv4 (con su Ámbito, Opciones, Directivas, Filtros) e IPv6 (con un Ámbito [2001:db8:1234:5678::]). Con <b>clic derecho sobre el servidor</b> se abre el menú contextual: Agregar o quitar enlaces…, <b>Copia de seguridad…</b> (marcada con la flecha), <b>Restaurar…</b>, Todas las tareas, Eliminar, Actualizar, Propiedades, Ayuda.</p>
<p>El backup y el restore se hacen por servidor, desde esa misma consola.</p>
''')

S("m4-s10", "Asegurar y monitorear DHCP: clientes y servidores no autorizados, delegación y estadísticas", 1, "p30–33", '''
<p>DHCP no autentica a nadie: le da dirección a cualquier equipo que la pida, y cualquier equipo que responda puede pasar por servidor. Hay que cerrar las dos puntas (clientes intrusos y servidores intrusos), limitar quién lo administra y vigilar el uso.</p>
<h4>Prevenir el alquiler de direcciones a computadoras no autorizadas (p30)</h4>
<ul>
<li>Asegurar que usuarios no autorizados no tengan acceso a la red cableada, como así tampoco a la red inalámbrica</li>
<li>Habilitar el registro de auditoría para cada servidor DHCP en la red</li>
<li>Chequear regularmente los registros de auditoría</li>
<li>Usar switches LAN 802.X-enabled o Access point inalámbricos para acceder a la red</li>
<li>Habilitar NAP para validar que una computadora cliente cumple con los requisitos de "sanidad" de la red</li>
</ul>
<h4>Prevenir que cualquier servidor DHCP de la red alquile direcciones (p31)</h4>
<ul>
<li>Se debe deshabilitar o desautorizar a cualquier servidor DHCP de Active Directory que no deba entregar direcciones ip.</li>
<li>Se deben desconectar de la red cualquier dispositivo que entregue direcciones ip en forma automática y que pueda afectar el funcionamiento de las pc clientes.</li>
<li>Se debe deshabilitar el servicio DHCP en cualquier dispositivo que no tenga configurado los ámbitos de direcciones ip correctamente.</li>
</ul>
<p>Lo que no hay que mezclar: <b>auditoría, 802.X y NAP</b> son contra <b>clientes</b> no autorizados (p30); <b>desautorizar, desconectar y deshabilitar</b> son contra <b>servidores</b> no autorizados (p31).</p>
<div class="agregado"><b>Agregado</b><p>La diapositiva escribe "DHPC" (por DHCP) y "802.X"; el estándar de control de acceso a la red por puerto es 802.1X. NAP se desarrolla en el Módulo 7.</p></div>
<h4>Delegar la administración de DHCP (p32)</h4>
<p>"To delegate who can administer the DHCP service: Limit the membership of the DHCP Administrators group. Add users to the DHCP Users group if they need read-only access to the DHCP console."</p>
<div class="tbl"><table><thead><tr><th>Account</th><th>Permissions</th></tr></thead><tbody>
<tr><td><b>DHCP Administrators group</b></td><td>Can view and modify any data about the DHCP server (puede ver y modificar cualquier dato del servidor DHCP)</td></tr>
<tr><td><b>DHCP Users group</b></td><td>Has read-only DHCP console access to the server (acceso de sólo lectura a la consola DHCP)</td></tr>
</tbody></table></div>
<p>Son los "2 grupos de seguridad para la administración del nuevo rol" que, según el TP3, se crean al instalar DHCP.</p>
<h4>Estadísticas DHCP (p33)</h4>
<div class="def"><b>Estadísticas DHCP</b><p>Las estadísticas de DHCP pueden ser colectadas a nivel servidor o a nivel de ámbito de alquiler.</p><span class="src">M4 p33</span></div>
<p>La ventana "Server Statistics" del ejemplo muestra: Start Time 5/7/2012 1:27:39 PM; Up Time 17 Hours, 37 Minutes, 10 Seconds; Discovers 673; Offers 673; Delayed Offers 0; Requests 1321; Acks 190; Nacks 600; Declines 0; Releases 0; Total Scopes 1; Scopes with delay configured 0; Total Addresses 140; In Use 7 (5%); Available 133 (95%).</p>
<p>Los contadores siguen los mensajes de la p21 (Discover, Offer, Request, Ack, Release), y suman Nack (rechazo del servidor) y Decline (rechazo del cliente). Total Addresses = In Use + Available (140 = 7 + 133).</p>
''')

# ---------------------------------------------------------------- DNS
S("m4-s11", "Nombres de computadora y qué es DNS", 1, "p35–37", '''
<p>Las personas recuerdan nombres y la red trabaja con direcciones IP. Hace falta un servicio que traduzca, y en un dominio de Active Directory ese servicio también es el que permite encontrar los controladores de dominio.</p>
<h4>Objetivos de la parte DNS (p35)</h4>
<ul><li>Describir el nombre de una computadora</li><li>Describir DNS</li><li>Describir las zonas y los registros</li><li>Describir cómo los nombres de internet son resueltos</li><li>Describir la resolución de nombres multicast</li><li>Describir cómo los clientes resuelven los nombres</li><li>Explicar cómo resolver problemas</li></ul>
<h4>Tipos de nombres de computadora (p36)</h4>
<div class="tbl"><table><thead><tr><th>Nombre</th><th>Descripción (textual)</th></tr></thead><tbody>
<tr><td><b>Nombre Host</b></td><td>Longitud de hasta 255 caracteres. Puede contener caracteres alfabéticos, numéricos, puntos, caracteres especiales, etc. Es parte de un FQDN (Fully Qualified Domain Name).</td></tr>
<tr><td><b>Nombre NetBios</b></td><td>Representa el nombre de una computadora única o el nombre de un grupo de computadoras. 15 caracteres son usados para el nombre. El carácter 16vo. es usado para identificar el servicio. Utiliza un espacio de nombres chato (Flat).</td></tr>
</tbody></table></div>
<div class="ej"><b>Ejemplo</b><p>Un servidor puede llamarse <code>SERVIDOR-AASO</code> (nombre NetBIOS, como el de la captura de la p52), y su nombre host completo dentro del dominio <code>clase.net</code> de esa misma captura sería <code>servidor-aaso.clase.net</code>: ese es el FQDN. El NetBIOS no tiene puntos ni jerarquía (espacio chato); el host es una parte de un nombre jerárquico.</p></div>
<h4>Qué es DNS (p37)</h4>
<p>DNS puede ser usado para:</p>
<ul><li>Resolver nombres de hosts a direcciones ip</li><li>Ubicar controladores de dominios y servidores de catálogo globales</li><li>Resolver direcciones ip a nombres de hosts</li><li>Ubicar servidores de mail durante la entrega de e-mail</li></ul>
<p>El segundo uso es la conexión con el M2: sin DNS, los clientes no encuentran un DC para iniciar sesión.</p>
''')

S("m4-s12", "Zonas DNS y registros", 1, "p38", '''
<p>El espacio de nombres DNS es enorme y está repartido: cada servidor se hace cargo de una porción y guarda los datos de esa porción. Esa porción es la zona, y los datos son los registros.</p>
<div class="def"><b>Zona DNS</b><p>Una zona DNS es una porción específica del espacio de nombres de DNS que contiene registros DNS.</p><span class="src">M4 p38</span></div>
<div class="tbl"><table><thead><tr><th>Tipo de zona</th><th>Qué resuelve</th><th>Registros (según la p38)</th></tr></thead><tbody>
<tr><td><b>Forward lookup</b></td><td>nombre → IP</td><td>A, MX, SRV, NS, SOA y CNAME</td></tr>
<tr><td><b>Reverse lookup</b></td><td>IP → nombre</td><td>PTR</td></tr>
</tbody></table></div>
<p>Para IPv6 se suman dos datos de otras diapositivas: el registro <b>Host (AAAA)</b> es el de IPv6, como el <b>Host (A)</b> es el de IPv4, y los PTR existen para los dos (p66). La zona inversa de IPv4 es <b>IN-ADDR.ARPA</b> y la de IPv6 <b>IP6.ARPA</b> (p57).</p>
<div class="agregado"><b>Agregado</b><p>Qué guarda cada registro (la diapositiva sólo los nombra): <b>A</b>, nombre de host → IPv4; <b>AAAA</b>, nombre de host → IPv6; <b>MX</b>, servidor de correo del dominio (es el que permite "ubicar servidores de mail", p37); <b>SRV</b>, servicios, por ejemplo dónde hay un DC o un catálogo global (es el que permite "ubicar controladores de dominio", p37); <b>NS</b>, servidores de nombres de la zona; <b>SOA</b>, inicio de autoridad, el primer registro de la zona, que dice cuál es el servidor primario (lo usa la actualización dinámica, p50); <b>CNAME</b>, alias de otro nombre; <b>PTR</b>, IP → nombre.</p></div>
''')

S("m4-s13", "Resolución de nombres: Internet, LLMNR, orden del cliente y solución de problemas", 1, "p39–42", '''
<p>Ningún servidor DNS tiene todos los nombres de Internet. Para resolver un nombre externo, el servidor tiene que ir preguntando desde la raíz hacia abajo. Y si no hay DNS (una red chica sin servidor), el cliente tiene otros métodos de respaldo, que prueba en un orden fijo.</p>
<h4>Cómo son resueltos los nombres DNS (p39)</h4>
<ol>
<li>La <b>Workstation</b> pregunta "What is the IP address of www.microsoft.com?" a su <b>Local DNS server</b>.</li>
<li>El servidor local consulta al <b>Root DNS server</b>.</li>
<li>Después al <b>.com DNS server</b>.</li>
<li>Después al <b>Microsoft.com DNS server</b>, que tiene la respuesta y se la devuelve al servidor local.</li>
<li>El servidor local le responde a la workstation: <b>207.46.230.219</b>.</li>
</ol>
<p>La resolución baja por la jerarquía: raíz → dominio de primer nivel (.com) → dominio (microsoft.com).</p>
<h4>Resolución de nombres local multicast: LLMNR (p40)</h4>
<div class="def"><b>LLMNR</b><p>LLMNR (Link Local Multicast Name Resolution) es un método de resolución de nombres local que no usa DNS ni WINS.</p><span class="src">M4 p40</span></div>
<ul>
<li>Trabaja a partir Windows Vista, Windows 8, Windows Server 2008 y Server 2012.</li>
<li>LLMNR fue diseñado para IPv6, y si bien es cierto funciona con IPv4, para que funcione en una red IPv4 debe tener habilitado el protocolo IPv6 en la placa de red.</li>
<li>La característica <b>Network Discovery</b> debe ser habilitada en los sistemas operativos.</li>
<li>Puede ser controlado a través de políticas de grupo.</li>
</ul>
<h4>Cómo los clientes resuelven un nombre (p41)</h4>
<ol>
<li>Local Host Name</li>
<li>DNS Resolver Cache / Hosts file content</li>
<li>DNS Server</li>
<li>LLMNR</li>
<li>NetBIOS Name Cache</li>
<li>WINS Server</li>
<li>Broadcast</li>
<li>Lmhosts File</li>
</ol>
<p>Los cuatro primeros son del mundo DNS / nombre host (con LLMNR como respaldo local). Del 5 al 8, del mundo NetBIOS: caché, servidor WINS, broadcast y archivo Lmhosts al final. Ojo: la caché del resolver y el archivo hosts se revisan <b>antes</b> de preguntarle al servidor DNS.</p>
<h4>Solucionar problemas de resolución de nombres (p42)</h4>
<ul>
<li>Herramientas comunes: <b>Nslookup, Dnscmd, Dnslint, Ipconfig, Dns Server Monitoring</b>.</li>
<li>Se pueden usar nuevos cmdlets en Windows PowerShell para administrar y resolver problemas DNS.</li>
<li>Se debe <b>limpiar la caché DNS</b> antes de comenzar a resolver problemas.</li>
<li>Usar el archivo host para buscar posibles errores.</li>
<li>Intentar aislar el problema para analizarlo con profundidad.</li>
</ul>
<p>Por qué limpiar la caché primero: por el orden de la p41, el cliente responde desde su caché antes de ir al servidor, así que una respuesta vieja guardada tapa el resultado de cualquier corrección. Entre los cmdlets de la p16 está <code>Get-DNSClientCache</code>, que muestra esa caché.</p>
''')

S("m4-s14", "Componentes DNS, root hints, consultas, forwarding y caché", 1, "p43–47", '''
<p>Para resolver nombres de Internet un servidor DNS tiene que saber por dónde empezar (root hints), puede delegar el trabajo en otro servidor (forwarder) y no tiene por qué repetir una búsqueda que ya hizo (caché).</p>
<h4>Componentes de la solución DNS (p43, "Instalar y Administrar DNS")</h4>
<ul>
<li><b>DNS Resolvers</b>: los clientes que hacen las consultas.</li>
<li><b>DNS Servers</b>: los servidores de la organización, cada uno con sus <b>Resource Records</b>.</li>
<li><b>DNS Servers on the Internet</b>: Root ".", .com, .edu.</li>
</ul>
<h4>Root hints (p44)</h4>
<div class="def"><b>Root hints</b><p>Root hints contain the IP addresses for DNS root servers. (Los root hints contienen las direcciones IP de los servidores DNS raíz.)</p><span class="src">M4 p44</span></div>
<p>En el gráfico, el <b>Client</b> le pregunta al <b>DNS Server</b>, que tiene el archivo de Root Hints. Con eso llega a los <b>Root (.) Servers</b>, y desde ahí baja a <b>com</b> y a <b>microsoft</b>.</p>
<h4>Consultas DNS (p45)</h4>
<ul>
<li>Queries are <b>recursive or iterative</b> (las consultas son recursivas o iterativas).</li>
<li>DNS clients <b>and</b> DNS servers initiate queries (las inician tanto los clientes como los servidores).</li>
<li>DNS servers are <b>authoritative or non-authoritative</b> for a namespace.</li>
</ul>
<div class="tbl"><table><thead><tr><th>Un servidor autoritativo para el espacio de nombres…</th><th>Un servidor no autoritativo…</th></tr></thead><tbody>
<tr><td>Devuelve la dirección IP pedida (Return the requested IP address)</td><td>Revisa su caché (Check its cache)</td></tr>
<tr><td>Devuelve un "No" autoritativo (Return an authoritative "No")</td><td>Usa forwarders (Use forwarders)</td></tr>
<tr><td></td><td>Usa root hints (Use root hints)</td></tr>
</tbody></table></div>
<h4>Forwarding (p46)</h4>
<div class="def"><b>Forwarder</b><p>A forwarder is a DNS server designated to resolve external or offsite DNS domain names. (Un forwarder es un servidor DNS designado para resolver nombres de dominio externos o fuera del sitio.)</p><span class="src">M4 p46</span></div>
<ol>
<li>El <b>client</b> le hace al <b>Local DNS server</b> una <b>recursive query for mail1.contoso.com</b>.</li>
<li>El servidor local le hace al <b>Forwarder</b> otra <b>recursive query</b>.</li>
<li>El forwarder hace <b>iterative queries</b>: al Root hint (.), que le contesta "Ask .com"; a .com, que le contesta "Ask contoso.com"; a Contoso.com, que da la "Authoritative response".</li>
<li>La respuesta, <b>131.107.0.11</b>, vuelve al servidor local y de ahí al cliente.</li>
</ol>
<p>El patrón: hacia el forwarder, consultas <b>recursivas</b> ("resolvémelo vos"); del forwarder a Internet, consultas <b>iterativas</b> (cada servidor le dice a quién seguir preguntando).</p>
<h4>Cómo trabaja la caché DNS (p47)</h4>
<p>La tabla <b>DNS server cache</b> guarda Host name <b>ServerA.contoso.com</b>, IP address <b>131.107.0.44</b> y TTL <b>28 seconds</b>. Client1 pregunta por ServerA; el servidor lo resuelve en Internet y le responde "ServerA is at 131.107.0.44", y de paso lo guarda en caché. Cuando Client2 hace la misma pregunta, el servidor le contesta desde la caché, sin volver a salir. El TTL es el tiempo que la entrada sigue siendo válida.</p>
''')

S("m4-s15", "Instalar DNS, tipos de zonas, actualizaciones dinámicas, zonas integradas en AD y configuración avanzada", 1, "p48–52", '''
<p>Una vez entendida la resolución, falta decidir cómo se instala el servidor, dónde se guarda cada zona (copia editable, copia de sólo lectura, sólo punteros o dentro de AD) y cómo se mantienen al día los registros cuando las PC cambian de dirección por DHCP.</p>
<h4>Cómo instalar el rol de Servidor DNS (p48)</h4>
<p>DNS Server Installation Methods:</p>
<ul><li>Server Manager</li><li>Active Directory Domain Services Installation Wizard</li></ul>
<p>Tools available to manage DNS Server:</p>
<ul><li>DNS Manager Snap-In: Server Manager; DNS Manager console (<code>dnsmgmt.msc</code>)</li><li>DNSCmd command-line tool</li><li>Windows Powershell</li><li>Remote Server Administrative tools</li></ul>
<p>El segundo método se conecta con el M2: al promover un controlador de dominio, el asistente de AD DS puede instalar DNS en el mismo paso.</p>
<h4>Tipos de zonas DNS (p49)</h4>
<div class="tbl"><table><thead><tr><th>Zona</th><th>Descripción (textual)</th><th>En castellano</th></tr></thead><tbody>
<tr><td><b>Primary</b></td><td>Read/write copy of a DNS database</td><td>Copia de lectura/escritura</td></tr>
<tr><td><b>Secondary</b></td><td>Read-only copy of a DNS database</td><td>Copia de sólo lectura</td></tr>
<tr><td><b>Stub</b></td><td>Copy of a zone that contains only records used to locate name servers</td><td>Copia que sólo contiene los registros para ubicar los servidores de nombres</td></tr>
<tr><td><b>Active Directory–integrated</b></td><td>Zone data is stored in AD DS rather than in zone files</td><td>Los datos se guardan en AD DS y no en archivos de zona</td></tr>
</tbody></table></div>
<h4>Actualizaciones dinámicas DNS (p50)</h4>
<ol>
<li>Client sends SOA query (el cliente pide el registro SOA).</li>
<li>DNS server returns SOA resource record.</li>
<li>Client sends dynamic update request(s) to identify the primary DNS server.</li>
<li>DNS server responds that it can perform update.</li>
<li>Client sends unsecured update to DNS server (primero intenta sin seguridad).</li>
<li>If zone permits only secure updates, update is refused.</li>
<li>Client sends secured update to DNS server (entonces reintenta con actualización segura).</li>
</ol>
<p>Esto resuelve el problema de DHCP: si la IP de una PC cambia, la PC misma actualiza su registro en el DNS.</p>
<h4>Zonas integradas en Active Directory (p51)</h4>
<p>Benefits of an Active Directory–integrated zone include:</p>
<ul>
<li>Allows <b>multimaster</b> writes to zone (se puede escribir en la zona desde cualquier DC que la tenga).</li>
<li>Replicates DNS zone information by using <b>AD DS replication</b>: leverages efficient replication topology; uses efficient incremental updates for Active Directory replication processes.</li>
<li>Enables <b>secure dynamic updates</b>.</li>
<li>Security: can <b>delegate</b> zones, domains, resource records.</li>
</ul>
<p>El ejemplo muestra la zona contoso.com, con hqdc01, filesvr01 y desktop101, guardada dentro de la base de AD.</p>
<p>Contraste con la tabla de la p49: en una zona primaria común sólo se escribe en un servidor (lectura/escritura) y las secundarias son de sólo lectura. En la integrada se escribe en cualquier DC (multimaster).</p>
<h4>Configuraciones avanzadas del servidor DNS (p52)</h4>
<p>Captura 1, <b>SERVIDOR-AASO Properties</b>. Pestañas: Debug Logging, Event Logging, Monitoring, Security, Interfaces, <b>Forwarders</b>, <b>Advanced</b>, <b>Root Hints</b>. En Advanced: Server version number 6.3 9600 (0x2580). Server options: Disable recursion (also disables forwarders) (sin marcar), Enable BIND secondaries (sin marcar), Fail on load if bad zone data (sin marcar), Enable round robin (marcada), Enable netmask ordering (marcada), Secure cache against pollution (marcada), Enable DNSSEC validation for remote responses (marcada). Name checking: Multibyte (UTF8). Load zone data on startup: From Active Directory and registry. Enable automatic scavenging of stale records (sin marcar), Scavenging period 0 days.</p>
<p>Captura 2, <b>DNS Manager</b>: SERVIDOR-AASO → Forward Lookup Zones (_msdcs.clase.net; clase.net con _msdcs, _sites, _tcp, _udp, DomainDnsZones, ForestDnsZones, tarde) → Reverse Lookup Zones → Trust Points → <b>Conditional Forwarders</b> (hp.com, marocs.soria.com) → Global Logs. Diálogo <b>New Conditional Forwarder</b>: DNS Domain; IP addresses of the master servers; "Store this conditional forwarder in Active Directory, and replicate it as follows: All DNS servers in the forest"; "Number of seconds before forward queries time out: 5".</p>
<p>Lectura: un forwarder común (pestaña Forwarders) recibe todo lo externo; un <b>conditional forwarder</b> se usa sólo para un dominio puntual (hp.com) y puede guardarse en AD y replicarse. Deshabilitar la recursión también deshabilita los forwarders, porque el forwarding es una consulta recursiva (p46).</p>
''')

# ---------------------------------------------------------------- IPv6
S("m4-s16", "IPv6: por qué, beneficios y diferencias con IPv4", 1, "p54–57", '''
<p>IPv4 tiene 32 bits y las direcciones se agotaron; los parches (direcciones privadas, NAT) rompen la comunicación extremo a extremo. IPv6 resuelve eso con 128 bits y, de paso, rediseña cosas que en IPv4 eran opcionales o se resolvían con broadcast.</p>
<p>El PDF trae esta parte rotulada "Módulo 5: Conceptos de IPv6" (p54–71), pero es parte del Módulo 4.</p>
<h4>Objetivos de la unidad IPv6 (p54)</h4>
<ul><li>Describir las características y beneficios de IPv6</li><li>Describir el direccionamiento de IPv6</li><li>Describir la coexistencia de IPv6 e IPv4</li><li>Describir las tecnologías de transición de IPv4 a IPv6</li></ul>
<h4>El salto de tamaño (p55)</h4>
<div class="tbl"><table><thead><tr><th></th><th>IPv4</th><th>IPv6</th></tr></thead><tbody>
<tr><td>Tamaño</td><td>4 octets</td><td>16 octets</td></tr>
<tr><td>Ejemplo</td><td>192.168.201.113</td><td>A524:72D3:2C80:DD02:0029:EC7A:002B:EA73</td></tr>
<tr><td>Cantidad</td><td>4,294,467,295 IP addresses</td><td>3.4 x 10^38 IP addresses</td></tr>
</tbody></table></div>
<div class="agregado"><b>Agregado</b><p>La cifra de IPv4 tiene un error de tipeo: 2^32 = 4.294.967.296. 2^128 ≈ 3,4 × 10^38.</p></div>
<h4>Beneficios de IPv6 (p56)</h4>
<ul><li>Espacio de direcciones más grande</li><li>Infraestructura de ruteo y direccionamiento jerárquico</li><li>Configuración de direcciones Stateless y Statefull</li><li>Soporte nativo de IPSEC</li><li>Comunicación End-to-End</li><li>Soporte nativo de QoS</li><li>Soporte mejorado para entornos de subred única</li><li>Extensibilidad</li></ul>
<h4>Diferencias entre IPv4 e IPv6 (p57)</h4>
<div class="tbl"><table><thead><tr><th>Característica</th><th>IPv4</th><th>IPv6</th></tr></thead><tbody>
<tr><td>Fragmentación</td><td>Performed by routers and sending host (routers y host emisor)</td><td>Performed only by sending host (sólo el host emisor)</td></tr>
<tr><td>Resolución de direcciones</td><td>Broadcast ARP Request frames</td><td>Multicast Neighbor Solicitation messages</td></tr>
<tr><td>Multicast</td><td>IGMP</td><td>Multicast listener discovery</td></tr>
<tr><td>Detección de routers</td><td>ICMP Router Discovery (optional)</td><td>ICMPv6 Router Solicitation and Router Advertisement (required)</td></tr>
<tr><td>Registro DNS</td><td>A records</td><td>AAAA records</td></tr>
<tr><td>Zona DNS inversa</td><td>IN-ADDR.ARPA</td><td>IP6.ARPA</td></tr>
<tr><td>"Registro DNS" (sic)</td><td>576 bytes</td><td>1280 bytes</td></tr>
</tbody></table></div>
<div class="agregado"><b>Agregado</b><p>La última fila repite el rótulo "Registro DNS" por error: 576 y 1280 bytes son el <b>tamaño mínimo de paquete</b> que cada protocolo garantiza (MTU mínima). El patrón de la tabla es que IPv6 elimina el broadcast (ARP pasa a multicast) y vuelve obligatorio el descubrimiento de routers, que es lo que hace posible la autoconfiguración (p64).</p></div>
''')

S("m4-s17", "Formato de la dirección IPv6 y reglas de abreviación", 3, "p58–59", '''
<p>128 bits en binario son ilegibles, y aun en hexadecimal son 32 dígitos. La notación IPv6 los agrupa en bloques y permite abreviar los ceros, con reglas precisas: abreviar mal da una dirección ambigua. La cátedra lo toma pidiendo decidir si una dirección está bien escrita (MOD 5c).</p>
<h4>De binario a hexadecimal (p58)</h4>
<ol>
<li><b>128-bit address in binary</b>: la dirección completa son 128 unos y ceros.</li>
<li><b>Divided into 16-bit blocks</b>: se corta en 8 bloques de 16 bits.</li>
<li><b>Each 16-bit block converted to HEX</b>: cada bloque son 4 dígitos hexadecimales → <code>2001:0DB8:0000:2F3B:02AA:00FF:FE28:9C5A</code>.</li>
<li><b>Further simplify by removing leading zeros</b> → <code>2001:DB8:0:2F3B:2AA:FF:FE28:9C5A</code>.</li>
</ol>
<h4>Reglas (p59), textuales</h4>
<div class="def"><b>Formato de la dirección IPv6</b><p>x:x:x:x:x:x:x:x, donde cada x representa 16 bits en formato hexadecimal. Ceros a la izquierda pueden suprimirse. Ceros sucesivos pueden representarse como :: una sola vez por dirección.</p><span class="src">M4 p59</span></div>
<p>Ejemplos de la diapositiva:</p>
<div class="tbl"><table><thead><tr><th>Completa</th><th>Abreviada</th><th>Por qué</th></tr></thead><tbody>
<tr><td>2031:0000:130F:0000:0000:09C0:876A:130B</td><td>2031:0:130F::9C0:876A:130B</td><td>0000 → 0; los dos bloques 0000 seguidos → ::; 09C0 → 9C0</td></tr>
<tr><td>(la misma)</td><td><b>No</b> podría ser 2031::130F::9C0:876A:130B</td><td>Usa :: dos veces: no se sabe cuántos ceros reemplaza cada uno</td></tr>
<tr><td>FF01:0:0:0:0:0:0:1</td><td>FF01::1</td><td>Seis bloques de ceros seguidos → ::</td></tr>
<tr><td>0:0:0:0:0:0:0:1</td><td>::1</td><td>Loopback (p60)</td></tr>
<tr><td>0:0:0:0:0:0:0:0</td><td>::</td><td>No especificada (p60)</td></tr>
</tbody></table></div>
<h4>Cómo verificar si una dirección está bien escrita</h4>
<p>Todo sale de las reglas de la p59:</p>
<ol>
<li>Cada bloque son 16 bits en hexadecimal: entre 1 y 4 dígitos, sólo 0–9 y A–F.</li>
<li>Sin :: tiene que haber exactamente 8 bloques.</li>
<li>El :: aparece una sola vez como máximo. Si aparece, los bloques escritos tienen que ser 7 o menos, y el :: vale por los que faltan hasta 8.</li>
<li>Para expandirla: se rellena cada bloque con ceros a la izquierda hasta 4 dígitos y se reemplaza el :: por la cantidad de bloques 0000 que falten.</li>
</ol>
<p>Además de la sintaxis, hay que mirar <b>a qué tipo pertenece</b> por su comienzo: FF = multicast (FF00::/8), FE80 = link-local, FD = unicast local única (FD00::/8), 2 o 3 = unicast global (2000::/3). Son las secciones siguientes.</p>
<div class="ej"><b>Ejemplo</b><p>Expandir <code>E3D7::51F4:C8:C0A8:6420</code>: tiene 5 bloques escritos (E3D7, 51F4, C8, C0A8, 6420), así que el :: vale por 3. Queda <code>E3D7:0000:0000:0000:51F4:00C8:C0A8:6420</code>. Sintácticamente está bien escrita.</p></div>
<div class="trampa"><b>Así lo toma la cátedra</b><p>MOD 5c: "Cuál de estas direcciones IPv6 es incorrecta y por qué: <code>FF01::1</code> · <code>2001:404:1:1000::EF0:BC00</code> · <code>E3D7::51F4:C8:C0A8:6420</code>". Las tres pasan la sintaxis. <code>FF01::1</code> es ejemplo textual de la p59 y es multicast (FF00::/8). <code>2001:404:1:1000::EF0:BC00</code> tiene 6 bloques más un :: que vale por 2; empieza con 2, así que es unicast global (2000::/3). Cuidado: no es Teredo, porque el prefijo Teredo 2001::/32 es 2001:<b>0000</b> y esta dirección sigue con 0404. <code>E3D7::51F4:C8:C0A8:6420</code> está bien escrita, pero empieza con E: no cae en ningún tipo de la cátedra (global 2/3, ULA FD, link-local FE80, multicast FF). Hay dos lecturas defendibles, y el enunciado (“cuál, <i>si alguna</i>, es incorrecta”) admite las dos: <b>por formato, ninguna es incorrecta</b>; <b>por tipo de dirección, la única que no corresponde a ningún prefijo de la cátedra es <code>E3D7::…</code></b>. En el examen escribí las dos: primero que las tres respetan las reglas de la p59, después que la tercera no cae en ningún tipo. <b>Esta respuesta es inferencia nuestra, no viene en el material</b>; en el examen justificala con los prefijos de las p60–63 y dejá dicho que la sintaxis es válida.</p></div>
''')

S("m4-s18", "Direcciones IPv6 especiales", 3, "p60, p67", '''
<p>Algunas direcciones no identifican a un equipo de la red sino que cumplen una función fija: "todavía no tengo dirección", "yo mismo", "todos los de este grupo". IPv4 también las tiene, y la cátedra las presenta como tabla de equivalencias. Fue pregunta de desarrollo en P25-T2 D5.</p>
<h4>Tabla de la p60 (textual)</h4>
<div class="tbl"><table><thead><tr><th>Tipo de dirección</th><th>Dirección IPv4</th><th>Dirección IPv6</th></tr></thead><tbody>
<tr><td><b>No especificada</b></td><td>0.0.0.0</td><td><code>::</code></td></tr>
<tr><td><b>Loopback</b></td><td>127.0.0.1</td><td><code>::1</code></td></tr>
<tr><td><b>Autoconfigurada</b></td><td>169.254.0.0/16</td><td><code>FE80::/64</code></td></tr>
<tr><td><b>Broadcast</b></td><td>255.255.255.255</td><td>Uses multicasts instead (usa multicast en su lugar)</td></tr>
<tr><td><b>Multicast</b></td><td>224.0.0.0/4</td><td><code>FF00::/8</code></td></tr>
</tbody></table></div>
<h4>Para qué sirve cada una</h4>
<ul>
<li><b>No especificada (::)</b>: los 128 bits en cero (p59: 0:0:0:0:0:0:0:0 = ::). Representa la ausencia de dirección.</li>
<li><b>Loopback (::1)</b>: la propia máquina, como 127.0.0.1. En la tabla de prefijos de la p67, <code>::1/128</code> figura como "IPv6 loopback" con la precedencia más alta (50).</li>
<li><b>Autoconfigurada (FE80::/64)</b>: la que cada host se genera solo, sin servidor, como APIPA (169.254.0.0/16) en IPv4. Es la <b>link-local</b> de la p63.</li>
<li><b>Broadcast</b>: <b>no existe en IPv6</b>; en su lugar se usa multicast. Por eso ARP se reemplaza por Neighbor Solicitation multicast (p57), y por eso la link-local "en algunas ocasiones es usada en lugar del broadcast" (p63).</li>
<li><b>Multicast (FF00::/8)</b>: un paquete para un grupo de interfaces. Toda dirección que empieza con FF es multicast; el ejemplo de la cátedra es <code>FF01::1</code> (p59).</li>
</ul>
<div class="agregado"><b>Agregado</b><p>La no especificada la usa un host como dirección de origen mientras todavía no tiene una asignada (por ejemplo, durante la autoconfiguración). En <code>FF01::1</code>, el "01" indica alcance de la propia interfaz y el "::1" el grupo "todos los nodos".</p></div>
<h4>Otros prefijos especiales que aparecen en la p67</h4>
<p>La tabla de coexistencia suma prefijos con función fija: <code>::ffff:0:0/96</code> (IPv4 compatible address), <code>2002::/16</code> (6to4), <code>2001::/32</code> (Teredo), <code>FC00::/7</code> (Unique local) y tres marcados como obsoletos: <code>::/96</code> (IPv4 compatible address), <code>fec0::/10</code> (Site local) y <code>3ffe::/16</code> (6Bone). Se desarrollan en la sección de coexistencia.</p>
<div class="trampa"><b>Así lo toma la cátedra</b><p>P25-T2 D5 pide "Unicast Global y Direcciones Especiales: describa a cada una, diga para qué se usan, exprese un ejemplo". Para las especiales, la respuesta completa es la tabla de cinco filas con su equivalente IPv4, el uso de cada una y un ejemplo (::1 = la propia máquina, FF01::1 = multicast). Distractores esperables: "el broadcast de IPv6 es FF00::/8" (falso: FF00::/8 es multicast, broadcast no hay); "la loopback es ::" (falso: :: es la no especificada); "la autoconfigurada es FD00::/8" (falso: eso es unicast local única).</p></div>
''')

S("m4-s19", "Dirección Unicast Global", 3, "p61", '''
<p>Un equipo que tiene que ser alcanzable desde Internet necesita una dirección única en el mundo y ruteable, asignada en forma jerárquica para que los routers puedan agrupar rutas. En IPv6 esa es la unicast global: el equivalente a una IP pública de IPv4 (p9), pero con lugar reservado para que la organización arme sus subredes.</p>
<div class="def"><b>Dirección Unicast Global</b><p>1- Son direcciones ruteables en IPv6. 2- Reservan 16 bit para subneting interno. 3- Comienzan con 2 o con 3 (2000::/3).</p><span class="src">M4 p61</span></div>
<h4>Estructura de bits (p61)</h4>
<div class="tbl"><table><thead><tr><th>Bits</th><th>Campo</th><th>Quién lo define</th></tr></thead><tbody>
<tr><td>3</td><td><code>001</code></td><td>Prefix managed by IANA</td></tr>
<tr><td>45</td><td>Global Routing Prefix</td><td>Prefix assigned to top-level ISPs</td></tr>
<tr><td>16</td><td>Subnet ID</td><td>Subnet bits for organizations</td></tr>
<tr><td>64</td><td>Interface ID</td><td>Client interface ID</td></tr>
</tbody></table></div>
<p>3 + 45 = <b>48 bits</b> de prefijo que vienen de afuera (IANA → ISP); 16 de subred que maneja la organización; 64 de interfaz. Total 128.</p>
<p><b>Por qué empiezan con 2 o con 3</b>: los primeros 3 bits son 001, y el primer dígito hexadecimal son 4 bits: 001<b>0</b> = 2 o 001<b>1</b> = 3. De ahí el prefijo 2000::/3.</p>
<div class="ej"><b>Ejemplo</b><p>La dirección de la p58, <code>2001:DB8:0:2F3B:2AA:FF:FE28:9C5A</code>, expandida es 2001:0DB8:0000 | 2F3B | 02AA:00FF:FE28:9C5A. Los primeros 48 bits (<code>2001:0DB8:0000</code>) son el prefijo global, que arranca con 001; <code>2F3B</code> es el Subnet ID de la organización; <code>02AA:00FF:FE28:9C5A</code> es el Interface ID. En el TP4 se arman las redes <code>2001:db8:0:1::/64</code> y <code>2001:db8:0:2::/64</code>: mismo prefijo de 48 bits, Subnet ID 1 y 2. El ISATAP público de la p69 (<code>2001:db8::200:5EFE:131.107.137.133</code>) también es unicast global.</p></div>
<div class="agregado"><b>Agregado</b><p>El bloque <code>2001:DB8::/32</code> está reservado para documentación y ejemplos. Por eso lo usan la cátedra y el TP4: tiene la forma de una global pero no se rutea en Internet real.</p></div>
<div class="trampa"><b>Así lo toma la cátedra</b><p>P25-T2 D5 (con las especiales). La respuesta completa: las tres características textuales, la estructura 3+45+16+64 con quién asigna cada parte, el uso (identificar equipos alcanzables desde Internet, como una IP pública) y un ejemplo desarmado en campos. Mutaciones esperables: "reservan 16 bits para el Interface ID" (el Interface ID tiene 64; los 16 son de subred); "el Subnet ID lo asigna IANA" (lo define la organización); "comienzan con FD" (eso es ULA); "todas las 2001: son Teredo" (sólo 2001:0000::/32).</p></div>
''')

S("m4-s20", "Direcciones Unicast Local Única (ULA)", 3, "p62, p67", '''
<p>Una organización necesita direccionar su red interna, con subredes, sin depender del ISP y sin que esas direcciones salgan a Internet, igual que hace con 10.0.0.0/8 o 192.168.0.0/16 en IPv4. Si dos empresas usan el mismo rango privado y después se fusionan, chocan. La ULA resuelve las dos cosas: es privada y lleva un ID de organización aleatorio que hace muy improbable que dos organizaciones coincidan.</p>
<div class="def"><b>Direcciones Unicast Local Única</b><p>1 - Son equivalentes a las direcciones IP privadas. 2 - Requieren un ID de Organización para ser generadas en forma aleatoria. 3 - Utilizan 16 bit para subdireccionamiento interno.</p><span class="src">M4 p62</span></div>
<h4>Estructura de bits (p62)</h4>
<div class="tbl"><table><thead><tr><th>Bits</th><th>Campo</th></tr></thead><tbody>
<tr><td>8</td><td><code>11111101</code> → prefijo <b>FD00::/8</b></td></tr>
<tr><td>40</td><td>Organization ID (aleatorio)</td></tr>
<tr><td>16</td><td>Subnet ID</td></tr>
<tr><td>64</td><td>Interface ID</td></tr>
</tbody></table></div>
<p>8 + 40 + 16 + 64 = 128. Comparada con la global, los primeros 48 bits no vienen de IANA ni del ISP: son FD + 40 bits que genera la propia organización. Los 16 de subred y los 64 de interfaz son iguales en las dos.</p>
<p>En la tabla de prefijos de la p67 la cátedra la lista como <code>FC00::/7</code>, "Unique local", precedencia 3, label 13.</p>
<div class="agregado"><b>Agregado</b><p>FC00::/7 es el bloque completo (los 7 bits 1111110). El bit 8 indica si el ID se generó localmente; con ese bit en 1 queda FD, y FD00::/8 es el que se usa en la práctica. Por eso las dos diapositivas no se contradicen. Que el Organization ID sea aleatorio es lo que evita los choques cuando se interconectan dos redes privadas.</p></div>
<div class="ej"><b>Ejemplo</b><p>De la cátedra: la dirección ISATAP privada de la p69, <code>FD00::0:5EFE:192.168.137.133</code>, empieza con FD. Armado según la estructura: una empresa que generó al azar el Organization ID <code>3A:91C2:7B04</code> (40 bits) usa el prefijo <code>FD3A:91C2:7B04::/48</code>; su subred 1 es <code>FD3A:91C2:7B04:0001::/64</code>, y un servidor de esa subred puede ser <code>FD3A:91C2:7B04:1::10</code>. Se rutea entre las subredes de la empresa, pero no hacia Internet.</p></div>
''')

S("m4-s21", "Direcciones Unicast Link-Local y comparación de los tres tipos unicast", 3, "p63", '''
<p>Antes de tener cualquier otra dirección, y aunque no haya router ni servidor DHCP, un host IPv6 necesita hablar con sus vecinos del mismo enlace: para descubrir routers, resolver direcciones (que en IPv6 ya no usa broadcast) y autoconfigurarse. Para eso cada host se genera solo una link-local.</p>
<div class="def"><b>Direcciones Unicast Link-Local</b><p>1 - Son generadas automáticamente por todos los host IPv6. 2 - Son similares a las direcciones IPv4 generadas por el protocolo APIPA. 3 - En algunas ocasiones son usadas en lugar del broadcast. 4 - Incluye el Id de Zona que identifica la interface.</p><span class="src">M4 p63</span></div>
<p>Ejemplos de la diapositiva: <code>fe80::2b0:d0ff:fee9:4143%3</code> y <code>fe80::94bd:21cf:4080:e612%2</code>. En la p64 aparece otra: <code>fe80::d593:e1e:e612:53e4%10</code>. Lo que va después del <b>%</b> (3, 2, 10) es el <b>Id de Zona</b>, que identifica la interfaz. Hace falta porque todas las placas tienen una link-local que empieza igual (fe80::), y el sistema necesita saber por cuál de ellas mandar el paquete.</p>
<h4>Estructura de bits (p63)</h4>
<div class="tbl"><table><thead><tr><th>Bits</th><th>Campo</th></tr></thead><tbody>
<tr><td>10</td><td><code>1111 1110 10</code> (rotulado "FE80::/8")</td></tr>
<tr><td>54</td><td><code>000…000</code> (todo ceros)</td></tr>
<tr><td>64</td><td>Interface ID</td></tr>
</tbody></table></div>
<div class="agregado"><b>Agregado</b><p>La diapositiva rotula "FE80::/8" debajo de una llave de 10 bits, y la p60 dice "FE80::/64". El prefijo formal es <b>FE80::/10</b>, porque los bits fijos son 10. Como los 54 siguientes son siempre cero, en la práctica toda link-local empieza con fe80:0000:0000:0000, es decir FE80::/64, que es lo que pone la p60. En el examen citá la estructura 10 + 54 + 64 y aclará el prefijo. Una link-local no se rutea: sólo sirve dentro del enlace, porque no tiene Subnet ID (esos bits son cero).</p></div>
<h4>Comparación de los tres tipos unicast</h4>
<div class="tbl"><table><thead><tr><th></th><th>Unicast Global (p61)</th><th>Unicast Local Única (p62)</th><th>Unicast Link-Local (p63)</th></tr></thead><tbody>
<tr><td>Comienza con</td><td>2 o 3 (2000::/3)</td><td>FD (FD00::/8; FC00::/7 en p67)</td><td>FE80</td></tr>
<tr><td>Estructura</td><td>3 (001) + 45 Global Routing Prefix + 16 Subnet ID + 64 Interface ID</td><td>8 (11111101) + 40 Organization ID + 16 Subnet ID + 64 Interface ID</td><td>10 (1111111010) + 54 ceros + 64 Interface ID</td></tr>
<tr><td>Equivale en IPv4 a</td><td>IP pública</td><td>IP privada</td><td>APIPA (169.254.0.0/16)</td></tr>
<tr><td>Quién la genera</td><td>IANA → ISP → la organización arma las subredes</td><td>La organización, con un ID aleatorio</td><td>Cada host, automáticamente</td></tr>
<tr><td>Subredes</td><td>Sí, 16 bits</td><td>Sí, 16 bits</td><td>No (54 ceros)</td></tr>
<tr><td>Alcance</td><td>Internet (ruteable)</td><td>Dentro de la organización, no en Internet</td><td>Sólo el enlace local</td></tr>
<tr><td>Dato propio</td><td>Prefijo jerárquico asignado</td><td>ID de organización aleatorio</td><td>Id de Zona (%n)</td></tr>
</tbody></table></div>
<p>Las tres terminan en un <b>Interface ID de 64 bits</b>. Lo que cambia es el prefijo.</p>
<div class="trampa"><b>Así lo toma la cátedra</b><p>P25-T1 D5 y R24-T2 D3: describir ULA y link-local, para qué se usa cada una, un ejemplo de cada una y la diferencia. La diferencia que esperan: la ULA es una <b>privada de la organización</b>, con ID aleatorio y 16 bits de subred, que se rutea dentro de la empresa; la link-local la genera <b>sola cada host</b>, como APIPA, vale sólo en el enlace, no tiene subred y lleva Id de Zona. Errores que anulan la respuesta: confundir FD con FE80; decir que la ULA se autogenera en cada host (eso es la link-local); confundir la link-local con la <code>fec0::/10</code> Site local, que la p67 marca como obsoleta.</p></div>
''')

S("m4-s22", "Autoconfiguración de direcciones IPv6", 1, "p64", '''
<p>Con 128 bits, configurar direcciones a mano es todavía menos práctico que en IPv4. IPv6 permite que el host arme solo su dirección a partir de lo que le anuncia el router (stateless) o la pida a un servidor DHCPv6 (stateful). Son los dos modos que la p56 menciona como beneficio: "Configuración de direcciones Stateless y Statefull".</p>
<div class="def"><b>Autoconfiguración de direcciones IPv6</b><p>La autoconfiguración de direcciones IPv6 es un proceso de 6 pasos.</p><span class="src">M4 p64</span></div>
<p>El gráfico muestra un <b>IPv6 Client</b> que intercambia mensajes con un <b>IPv6 Router</b> y con un <b>IPv6 DHCP Server</b>. Del lado del cliente quedan, en orden: <code>fe80::d593:e1e:e612:53e4%10</code> (su link-local), "Router configuration information", "Additional router prefixes" y "DHCPv6 information received".</p>
<p>Lectura del gráfico: primero el cliente se genera la link-local; con ella habla con el router, que le pasa información de configuración y prefijos; si hace falta, recibe datos adicionales por DHCPv6.</p>
<div class="agregado"><b>Agregado</b><p>La diapositiva dice "6 pasos" pero no los enumera. En forma resumida: el host genera su link-local (FE80 + Interface ID), verifica que nadie más la use en el enlace, envía un Router Solicitation, recibe el Router Advertisement con el prefijo (por ejemplo 2001:db8:0:1::/64), forma con ese prefijo su dirección global y, si el anuncio lo indica, consulta DHCPv6. Es lo que hace el TP4 cuando habilita "router advertisements" en el router y el cliente obtiene una dirección en 2001:db8:0:1::/64 "a través de stateless configuration". Recordá que en IPv6 el Router Solicitation / Router Advertisement es obligatorio (p57).</p></div>
''')

S("m4-s23", "Coexistencia IPv4/IPv6: tipos de nodos, doble capa y tabla de prefijos", 2, "p65–67", '''
<p>No hay un día en que todo Internet pasa a IPv6: durante años conviven equipos y redes que hablan sólo IPv4, sólo IPv6 o los dos. Hace falta clasificar los nodos y tener mecanismos para que se entiendan: la doble capa IP en el propio equipo y el tunneling para cruzar redes del otro protocolo.</p>
<h4>Tipos de nodos (p65)</h4>
<p>El gráfico muestra una <b>IPv4 Network</b> y una <b>IPv6 Network</b> unidas por un router, con tres tipos de nodo:</p>
<div class="tbl"><table><thead><tr><th>Nodo</th><th>Qué habla</th><th>Dónde aparece</th></tr></thead><tbody>
<tr><td><b>IPv4-Only Node</b></td><td>Sólo IPv4</td><td>En la red IPv4</td></tr>
<tr><td><b>IPv4/IPv6 Node</b></td><td>Los dos protocolos (doble capa)</td><td>En la red IPv4, y puede hablar IPv6</td></tr>
<tr><td><b>IPv6-Only Node</b></td><td>Sólo IPv6</td><td>En la red IPv6</td></tr>
</tbody></table></div>
<p>En la p70 los routers 6to4 y los hosts aparecen rotulados "IPv6/IPv4": son nodos de doble capa.</p>
<h4>Doble capa IP (p66)</h4>
<div class="def"><b>Coexistencia en Windows Server 2012</b><p>Windows Server 2012 usa una doble Arquitectura de Capa IP para soportar IPv4 e IPv6, en un único stack del protocolo. Host (A) es el registro de recursos para IPv4. Host (AAAA) es el registro de recursos para IPv6. Recursos para punteros de búsquedas inversas (PTR) tanto en IPv4 e IPv6.</p><span class="src">M4 p66</span></div>
<p>Puntos finos: es <b>un único stack</b> con las dos capas IP, no dos stacks separados. En DNS un mismo nombre puede tener registro A y registro AAAA, y la búsqueda inversa usa PTR en los dos casos.</p>
<h4>Tabla de prefijos (p67)</h4>
<div class="tbl"><table><thead><tr><th>Prefix</th><th>Precedence</th><th>Label</th><th>Description</th></tr></thead><tbody>
<tr><td>::1/128</td><td>50</td><td>0</td><td>IPv6 loopback</td></tr>
<tr><td>::/0</td><td>40</td><td>1</td><td>Default gateway</td></tr>
<tr><td>::ffff:0:0/96</td><td>10</td><td>4</td><td>IPv4 compatible address</td></tr>
<tr><td>2002::/16</td><td>7</td><td>2</td><td>6to4</td></tr>
<tr><td>2001::/32</td><td>5</td><td>5</td><td>Teredo</td></tr>
<tr><td>FC00::/7</td><td>3</td><td>13</td><td>Unique local</td></tr>
<tr><td>::/96</td><td>1</td><td>3</td><td>IPv4 compatible address (depreciated)</td></tr>
<tr><td>fec0::/10</td><td>1</td><td>11</td><td>Site local (depreciated)</td></tr>
<tr><td>3ffe::/16</td><td>1</td><td>12</td><td>6Bone (depreciated)</td></tr>
</tbody></table></div>
<p>Qué sacar de la tabla: <b>2002::/16 = 6to4</b> y <b>2001::/32 = Teredo</b> (las dos tecnologías de transición tienen prefijo propio); FC00::/7 = Unique local; tres prefijos están marcados como obsoletos ("depreciated"). La precedencia más alta es la de la loopback (50) y la más baja, 1, la de los obsoletos.</p>
<div class="agregado"><b>Agregado</b><p>Es la tabla de políticas de prefijos que usa Windows para elegir qué dirección de origen y destino usar cuando un nombre tiene varias (por ejemplo A y AAAA): a mayor precedencia, más preferida. Con los valores por defecto, IPv6 nativo (::/0, 40) se prefiere a IPv4 (::ffff:0:0/96, 10), y los túneles 6to4 y Teredo quedan por debajo de IPv4. A <code>::ffff:0:0/96</code> normalmente se la llama dirección IPv4 "mapeada" (la cátedra la rotula "compatible"), y "depreciated" debe leerse "deprecated", obsoleto.</p></div>
<div class="trampa"><b>Así lo toma la cátedra</b><p>MOD 5a: "Mecanismos de convivencia IPv4-IPv6 y tipos de nodos". Respuesta: los tres tipos de nodo (IPv4-Only, IPv4/IPv6, IPv6-Only) y los mecanismos, que son la <b>doble capa IP</b> (un único stack con IPv4 e IPv6, registros A/AAAA/PTR) y el <b>tunneling IPv6 sobre IPv4</b>, con sus tecnologías de transición ISATAP, 6to4 y Teredo (sección siguiente). Distractores esperables: "dos stacks separados"; "el registro A sirve para los dos protocolos"; intercambiar los prefijos de 6to4 y Teredo.</p></div>
''')

S("m4-s24", "Tunneling IPv6 sobre IPv4 y tecnologías de transición: ISATAP, 6to4 y Teredo", 2, "p68–71", '''
<p>Dos islas IPv6 separadas por una red que sólo entiende IPv4 (la intranet vieja o Internet) no se pueden hablar directamente. La solución es meter el paquete IPv6 adentro de uno IPv4 para cruzar, y sacarlo del otro lado. Cada tecnología de transición resuelve un caso distinto: dentro de la intranet, entre sitios por Internet y a través de NAT.</p>
<h4>Tunneling IPv6 sobre IPv4 (p68)</h4>
<div class="def"><b>Tunneling IPv6 sobre IPv4</b><p>La tunelización IPv6 sobre IPv4 permite que host IPv6 se comuniquen a través de una red IPv4.</p><span class="src">M4 p68</span></div>
<p>Encapsulamiento: el <b>IPv6 Packet</b> (IPv6 header | Extension headers | Upper layer protocol data unit) se mete entero dentro de un <b>IPv4 Packet</b> al que se le antepone un <b>IPv4 header</b>. Los routers IPv4 del camino sólo ven el encabezado IPv4.</p>
<h4>ISATAP (p69)</h4>
<ul>
<li>Permite comunicaciones IPv6 sobre una <b>intranet</b> IPv4.</li>
<li>Puede ser habilitada configurando un <b>registro host ISATAP</b>.</li>
<li>Conecta todos los nodos a una <b>única red IPv6</b>.</li>
<li>Usa la dirección IPv4 como parte de la dirección IPv6.</li>
</ul>
<p>Ejemplos: Dirección Privada <code>FD00::0:5EFE:192.168.137.133</code>; Dirección Pública <code>2001:db8::200:5EFE:131.107.137.133</code>. El gráfico muestra <b>ISATAP Hosts</b> en una <b>IPv4-only intranet</b>, un <b>ISATAP Router</b> y del otro lado una <b>IPv6-capable network</b>.</p>
<p>Cómo leer la dirección: un prefijo IPv6 de 64 bits (FD00:: o 2001:db8::), luego <code>0:5EFE</code> o <code>200:5EFE</code>, y al final la IPv4 del host escrita en decimal. Por eso "usa la dirección IPv4 como parte de la dirección IPv6".</p>
<p>En el TP4: se crea en el DNS un registro A llamado ISATAP que apunta a la IPv4 del router ("Los clientes ISATAP resuelven este nombre para encontrar al router ISATAP"), se quita "isatap" de <code>GlobalQueryBlockList</code> en <code>HKEY_LOCAL_MACHINE\\SYSTEM\\CurrentControlSet\\Services\\DNS\\Parameters</code>, el router se configura con <code>Set-NetIsatapConfiguration -Router xxx.xxx.xxx.xxx</code> y el cliente con <code>Set-NetIsatapConfiguration -State Enabled</code>. Su dirección queda en 2001:db8:0:2::/64 e "incluye la dirección IPv4 de dicho server".</p>
<div class="agregado"><b>Agregado</b><p>El identificador de interfaz ISATAP es <code>0:5EFE:w.x.y.z</code> cuando la IPv4 es privada y <code>200:5EFE:w.x.y.z</code> cuando es pública. Coincide con los dos ejemplos de la diapositiva (192.168… privada, 131.107… pública).</p></div>
<h4>6to4 (p70)</h4>
<ul>
<li>Permite conectividad IPv6 sobre una <b>internet</b> IPv4.</li>
<li>Trabaja <b>sitio a sitio o host a sitio</b>.</li>
<li><b>No se puede implementar junto con NAT</b>.</li>
<li>Usa el siguiente formato de dirección de red: <code>2002:WWXX:YYZZ:Subnet_ID::/64</code>.</li>
</ul>
<p>El gráfico: dos <b>6to4 router</b> (IPv6/IPv4) unidos por <b>IPv4 Internet</b>, cada uno con su red de hosts IPv6/IPv4. El prefijo 2002::/16 es el de 6to4 en la tabla de la p67.</p>
<div class="agregado"><b>Agregado</b><p>WWXX:YYZZ es la dirección IPv4 <b>pública</b> del router 6to4 escrita en hexadecimal. Por eso no funciona con NAT: el router necesita una IPv4 pública propia para formar el prefijo. Ejemplo: con IPv4 pública 131.107.0.1 (131 = 83, 107 = 6B, 0 = 00, 1 = 01) el sitio recibe <code>2002:836B:0001::/48</code>, y su subred 1 es <code>2002:836B:1:1::/64</code>.</p></div>
<h4>Teredo (p71)</h4>
<ul>
<li>Permite conectividad IPv6 sobre una internet IPv4 <b>a través de NAT</b>.</li>
<li>Necesita de un <b>servidor Teredo</b> para iniciar la comunicación.</li>
<li>Puede ser configurado con el cmdlet <code>Set-NetTeredoConfiguration</code>.</li>
</ul>
<p>Windows Server 201[2] (el texto está cortado en la diapositiva):</p>
<ul>
<li>Puede ser configurado como <b>cliente, servidor o servidor de reenvío</b> Teredo.</li>
<li><b>Por defecto es un cliente Teredo</b>.</li>
<li>Debe ser un cliente <b>"enterprise"</b> en redes configuradas con dominio.</li>
</ul>
<p>El gráfico: un <b>Teredo client</b> detrás de <b>NAT</b>, otro host detrás de otro NAT, la <b>IPv4 Internet</b> en el medio y un <b>Teredo server</b>. El prefijo Teredo es 2001::/32 (p67).</p>
<h4>Comparación</h4>
<div class="tbl"><table><thead><tr><th></th><th>ISATAP</th><th>6to4</th><th>Teredo</th></tr></thead><tbody>
<tr><td>Cruza</td><td>Una intranet IPv4</td><td>Una internet IPv4</td><td>Una internet IPv4 a través de NAT</td></tr>
<tr><td>NAT</td><td>(no aplica: es interno)</td><td>No se puede implementar con NAT</td><td>Funciona a través de NAT</td></tr>
<tr><td>Modalidad / topología</td><td>Conecta todos los nodos a una única red IPv6</td><td>Sitio a sitio o host a sitio</td><td>Cliente, servidor o servidor de reenvío</td></tr>
<tr><td>Qué necesita</td><td>Registro host ISATAP (y router ISATAP)</td><td>Router 6to4 (IPv6/IPv4)</td><td>Servidor Teredo para iniciar</td></tr>
<tr><td>Formato / prefijo</td><td>prefijo::0:5EFE:IPv4 o ::200:5EFE:IPv4</td><td>2002:WWXX:YYZZ:Subnet_ID::/64 (2002::/16)</td><td>2001::/32</td></tr>
<tr><td>Configuración que cita el material</td><td>Set-NetIsatapConfiguration (TP4)</td><td>—</td><td>Set-NetTeredoConfiguration (p71)</td></tr>
</tbody></table></div>
<div class="trampa"><b>Así lo toma la cátedra</b><p>MOD 5b ("Cómo funciona ISATAP y 6to4") y R24-T1 D3b ("Explique el mecanismo de coexistencia IPv4 a IPv6: 6to4"). Para cada una, decí qué permite, dónde trabaja, qué restricción tiene, qué formato de dirección usa y un ejemplo. La pareja que más se confunde: <b>6to4 no funciona con NAT y Teredo sí</b>. Otra: ISATAP es para la <b>intranet</b> y 6to4 para <b>internet</b>. Y la del prefijo: 2002 es 6to4, 2001::/32 es Teredo.</p></div>
''')
