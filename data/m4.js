ASO.addUnit({
 "id": 4,
 "titulo": "IPv4, IPv6, servicios DHCP y DNS",
 "corto": "IP, DHCP y DNS",
 "fuente": "aaso_mod_4_2026.pdf (72 diapositivas; incluye la sección \"Módulo 5: Conceptos de IPv6\", p54–71)",
 "peso": 3,
 "intro": "<p>Esta unidad trata de cómo se identifica cada equipo en la red y cómo esa identificación se reparte y se traduce. Cubre la suite TCP/IP y el direccionamiento IPv4, DHCP (que reparte las direcciones), DNS (que traduce nombres en direcciones) e IPv6 (que reemplaza a IPv4 y tiene que convivir con él). Es la unidad más larga en diapositivas (72), pero lo que toman los parciales está concentrado.</p><p>Lo más tomado son los <b>tipos de direcciones IPv6</b> (formato y abreviación, especiales, unicast global, unicast local única y link-local): aparecen en 4 de los 5 exámenes, como pregunta de desarrollo y como \"diga cuál es incorrecta y por qué\". Le siguen la <b>coexistencia y transición</b> (tipos de nodos, ISATAP, 6to4, Teredo) y el <b>ámbito DHCP</b>. TCP/IP, IPv4, el resto de DHCP y todo DNS nunca fueron tomados, pero están desarrollados completos por si \"toman todo\".</p><p>Para el recuperatorio, empezá por la sección nueva \"Lo que dijo el profe en las consultas\": las dos preguntas del Primer Parcial de este módulo (DHCP y registros DNS) corregidas por el profesor y su explicación del agente de reenvío.</p>",
 "secciones": [
  {
   "id": "m4-sp",
   "titulo": "Lo que dijo el profe en las consultas",
   "estrellas": 3,
   "pags": "consultas dic. 2026",
   "html": "<p>El recuperatorio va a ser, según el profesor, \"algo muy, muy parecido a lo que fue el primer parcial, corto, medianamente rápido\", y \"casi con seguridad\" multiple choice. Del Módulo 4 hubo <b>dos preguntas</b> en el Primer Parcial (servicio DHCP y tipo de registro DNS) y en la consulta general un alumno preguntó por el <b>agente de reenvío DHCP</b>. Todo lo que sigue sale de las dos consultas de diciembre; lo que va entre comillas es textual del profesor. El profesor también dijo, sobre todo el parcial: \"todo lo que está preguntado acá, salvo excepciones que les pedí que estudien un poquito, es lo que yo me he cansado de decir en las clases\".</p><h4>Parcial 1: \"¿Cuál o cuáles son respuestas verdaderas acerca del servicio DHCP?\"</h4><p>Cuatro opciones y <b>dos correctas</b>. El enunciado no decía cuántas había que marcar.</p><div class=\"tbl\"><table><thead><tr><th>Opción (como la leyó el profesor)</th><th>¿Correcta?</th><th>Por qué, según el profesor</th></tr></thead><tbody><tr><td>\"Un servidor con rol de DHCP el cual tiene configurado en forma correcta un ámbito de direcciones IP, máscara, puerta de enlace para activar, está listo para cumplir su función de entregar direcciones IP a los clientes.\"</td><td><b>No</b></td><td>\"Esa no es verdadera porque vos al servidor de DHCP, además de configurar todo eso, lo tenés que activar y lo tenés que autorizar dentro de Active Directory.\" Todo lo que enumera es cierto, pero le falta un paso: por eso \"está listo\" es falso.</td></tr><tr><td>\"Un servidor de DHCP dispone de estadísticas de uso tanto a nivel de servidor como a nivel ámbito.\"</td><td><b>Sí</b></td><td>\"Esa sí es verdad.\" Es la definición de la p33: \"pueden ser colectadas a nivel servidor o a nivel de ámbito de alquiler\".</td></tr><tr><td>\"Un servidor de DHCP permite reservar una dirección IP para una impresora de red indicando la MAC address de la misma y reservar una dirección IP distinta para el servidor de archivos indicando la MAC address del servidor.\"</td><td><b>Sí</b></td><td>\"Esa está bien.\" Es la reserva de la p25: cada MAC queda atada a una IP del ámbito.</td></tr><tr><td>\"Un servidor de DHCP puede entregar direcciones IP en forma segura encriptando…\" (la grabación corta la frase)</td><td><b>No</b></td><td>\"no.\" DHCP no cifra la entrega. El material asegura el servicio de otra forma: autorización y desautorización de servidores, auditoría, 802.X y NAP (p30–31).</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>La opción larga y bien escrita que describe una configuración correcta y concluye \"está listo\" era la trampa: \"además de configurar todo eso, lo tenés que activar y lo tenés que autorizar dentro de Active Directory. Que yo creo que han hecho ejercicios de DHCP ustedes.\" Ante una afirmación que enumera pasos, buscá el paso que falta. Cuando un alumno dijo que no sabía cuántas opciones marcar, el profesor respondió que así son los exámenes de Microsoft y de Cisco, que copia a propósito: \"no te dice cuántos, porque se supone que ahí es donde vos aplicás, digamos, el máximo de lo que sabés sobre ese punto\". La única diferencia, dijo, es que el examen de Microsoft distingue con redondel (una respuesta) o cuadradito (varias); acá no.</p></div><h4>Parcial 1: \"¿Qué tipo de registro se utiliza para resolver una dirección IP…?\"</h4><p>La grabación no lee el enunciado completo ni las opciones textuales: el profesor las comenta registro por registro. La tabla las <b>reconstruye</b> a partir de ese comentario; no se sabe si A y AAAA eran una sola opción o dos, pero en los dos casos lo correcto es marcar A y AAAA, y nada más.</p><div class=\"tbl\"><table><thead><tr><th>Registro (opción reconstruida)</th><th>¿Correcta?</th><th>Lo que dijo el profesor</th></tr></thead><tbody><tr><td><b>A</b> y <b>AAAA</b></td><td><b>Sí</b></td><td>\"es el registro A, que te resuelve una IP versión 4, y el registro cuádruple A [AAAA], que te resuelve la IP versión 6. Son los únicos dos registros que, digamos, literalmente, como dice ahí, te resuelven una dirección IP hacia un nombre de host dado.\"</td></tr><tr><td><b>SOA</b> (Start of Authority)</td><td>No</td><td>\"ciertas consultas sobre el SOA te dan la IP del SOA y te pueden dar la IP de todos los registros que están debajo del SOA.\"</td></tr><tr><td><b>NS</b> (servidor de nombres)</td><td>No</td><td>\"te va a dar la IP del servidor de nombre, no te va a dar la consultada desde una aplicación.\"</td></tr><tr><td><b>MX</b></td><td>No</td><td>\"MX te da la IP de un servidor de mail.\"</td></tr><tr><td><b>PTR</b></td><td>No</td><td>\"PTR es justamente para la operación inversa\", y \"va debajo de una zona que se llama <code>in-addr.arpa</code>\".</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>SOA, NS y MX tienen que ver con servidores y direcciones, pero ninguno resuelve la IP del host que pide la aplicación: es el distractor \"verdadero pero no responde la pregunta\". PTR es la operación inversa. Sobre PTR el profesor agregó que \"esto vale para todos, ¿no?, porque va debajo de una zona que se llama <code>in-addr.arpa</code> y es muy utilizado en la vida real porque todas las herramientas de troubleshooting, digamos, o sea de problemas con DNS, como <code>nslookup</code>, que es una herramienta muy poderosa en las plataformas Windows, se usan para ver problemas que hay para recorrer bases de datos de DNS\". En el material, Nslookup está entre las herramientas comunes de la p42.</p></div><div class=\"ej\"><b>Ejemplo</b><p>El caso que contó el profesor, de hace 14 o 15 años: un cliente llama porque \"no entraban ni salían correos\". Él pensó en el router, en la red, en algún programa que filtrara el correo. La causa era otra: la empresa de telecomunicaciones que tenía la autoridad de la zona DNS le había borrado el <b>registro MX</b>. Sin MX nadie encuentra el servidor de correo del dominio (p37: DNS sirve para \"ubicar servidores de mail durante la entrega de e-mail\"). En esa época había que recorrer la base de datos DNS a mano y averiguar quién era la autoridad de la zona; hoy se hace rápido con herramientas como nslookup.</p></div><h4>Consulta general: el agente de reenvío DHCP</h4><p>Un alumno preguntó si el agente de reenvío tiene que ver con un servidor DHCP de un dominio y clientes del mismo dominio o de otro. Lo que respondió el profesor, completo:</p><ul><li>\"el agente de DHCP no está relacionado directamente con el concepto de dominio\".</li><li>Lo que sí tiene que ver con el dominio es la autorización: \"el administrador dentro de un dominio debe autorizar a un servidor de DHCP para que entregue direcciones IP, lo cual es muy lógico porque si no cualquiera te mete un servidor de DHCP y te hace un escándalo\". \"Cada vez que se crea un servidor de DHCP lo debe autorizar el administrador del dominio\".</li><li>El agente de reenvío es un concepto de redes (visto en Comunicaciones II): \"el encargado de reenviar las peticiones de los clientes de DHCP en una red donde no está el servidor de DHCP\".</li><li>Por qué hace falta: \"las peticiones de los clientes son broadcast, y los broadcast no atraviesan los routers; los routers eliminan el broadcast, los routers descartan los paquetes de broadcast\".</li><li>Dónde se pone: \"en una porción de red en la cual no hay un servidor de DHCP y sí hay muchos clientes que quieren obtener la dirección IP en forma dinámica\".</li></ul><p>El recorrido, en palabras del profesor:</p><ol><li>El agente \"captura en esa parte de la red, en esa subred, [...] el tráfico de broadcast de los pedidos\".</li><li>\"lo convierte en tráfico unicast reenviándolo al servidor de DHCP\".</li><li>\"el servidor de DHCP le devuelve el alquiler ofrecido en forma de unicast al agente de reenvío\".</li><li>\"el agente de reenvío lo ofrece a los clientes en forma de broadcast\".</li></ol><div class=\"tbl\"><table><thead><tr><th>Tramo</th><th>Según el profesor</th><th>Según la diapositiva p22</th></tr></thead><tbody><tr><td>Cliente → agente</td><td>broadcast</td><td>BROADCAST</td></tr><tr><td>Agente → servidor DHCP</td><td>unicast</td><td>UNICAST (el agente agrega información: Access server port number, Frame relay DLCI, caller ID)</td></tr><tr><td>Servidor DHCP → agente</td><td>unicast</td><td>UNICAST</td></tr><tr><td>Agente → cliente</td><td><b>broadcast</b></td><td><b>UNICAST</b></td></tr></tbody></table></div><p>Los tres primeros tramos coinciden. El último no: va en las contradicciones de abajo.</p><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Distractores esperables a partir de esta consulta: \"el agente de reenvío sólo funciona si el cliente y el servidor están en el mismo dominio\" (falso: no está relacionado con el dominio); \"los routers reenvían los pedidos broadcast de DHCP\" (falso: los descartan, por eso existe el agente); \"un servidor alcanzado por un agente de reenvío no necesita autorización\" (falso: todo servidor DHCP del dominio la necesita).</p></div><h4>Contradicciones y matices</h4><p>Puntos donde lo que dijo el profesor no coincide con el material o con el funcionamiento estándar. No se evalúan en el quiz; se explican acá para que no te descoloquen.</p><div class=\"agregado\"><b>Agregado: PTR</b><p><b>Para el examen:</b> el registro que da la IP de un nombre de host es A (IPv4) o AAAA (IPv6); PTR no. El profesor dijo que PTR \"es justamente para la operación inversa\" y que va bajo <code>in-addr.arpa</code>, pero en la misma frase lo describió como \"yo te doy el nombre y quiero la IP\". Tomalo como lapsus: su veredicto fue que PTR no era la respuesta.</p><p><b>Técnicamente:</b> PTR resuelve IP → nombre, en la zona de búsqueda inversa (p38: Reverse lookup, IP → nombre). La zona inversa es IN-ADDR.ARPA en IPv4 e IP6.ARPA en IPv6 (p57), y hay PTR para los dos protocolos (p66).</p></div><div class=\"agregado\"><b>Agregado: qué devuelven SOA, NS y MX</b><p><b>Para el examen:</b> A y AAAA son \"los únicos dos registros\" que resuelven la IP de un nombre de host; SOA, NS y MX no son la respuesta.</p><p><b>Técnicamente:</b> NS y MX no guardan direcciones IP sino <i>nombres</i> (el de un servidor de nombres; el de un servidor de correo, con su prioridad). La IP de esos servidores sale después de su propio registro A o AAAA. El SOA guarda el servidor primario de la zona, el responsable, un número de serie y temporizadores (la p50 lo usa para identificar al servidor primario); obtener todos los registros de una zona es una transferencia de zona, no una consulta del SOA.</p></div><div class=\"agregado\"><b>Agregado: último tramo del agente de reenvío</b><p><b>Para el examen:</b> el profesor dijo que el agente le ofrece la dirección a los clientes \"en forma de broadcast\"; la diapositiva p22 dibuja ese tramo como UNICAST. Si aparece, seguí al profesor, que es quien corrige; en una respuesta escrita, mencioná que la diapositiva lo dibuja como unicast. Lo seguro en las dos versiones: del cliente al agente, broadcast; entre el agente y el servidor, unicast.</p><p><b>Técnicamente:</b> las dos formas existen. Según el estándar de DHCP (RFC 2131), el agente le entrega la respuesta al cliente por broadcast si el cliente lo pidió con el indicador de broadcast (porque todavía no puede recibir unicast sin IP), y por unicast en caso contrario.</p></div><div class=\"agregado\"><b>Agregado: ¿todo servidor DHCP se autoriza?</b><p><b>Para el examen:</b> un servidor DHCP no está listo hasta que el administrador del dominio lo autoriza en Active Directory, además de configurar y activar el ámbito.</p><p><b>Técnicamente:</b> la autorización existe sólo donde hay Active Directory (p23: \"registrar el servicio DHCP en un dominio de Directorio Activo\"). Un servidor DHCP de Windows en un grupo de trabajo entrega direcciones sin autorizarse, salvo que detecte en su subred un servidor autorizado del dominio: en ese caso deja de atender. En los casos del examen siempre hay dominio.</p></div>"
  },
  {
   "id": "m4-s1",
   "titulo": "Suite de protocolos TCP/IP y protocolos de aplicación",
   "estrellas": 1,
   "pags": "p2–5",
   "html": "<p>Para que equipos de fabricantes distintos, sobre medios distintos (cable, Wi-Fi, celular), puedan hablar entre sí hace falta un conjunto común de protocolos organizado en capas: cada capa resuelve un problema y le ofrece un servicio a la de arriba. Eso es la suite TCP/IP, y es la base de todo lo que sigue en la unidad (IPv4, IPv6, DHCP y DNS).</p>\n<h4>Objetivos oficiales del módulo (p2)</h4>\n<ul><li>Describir la suite del protocolo TCP/IP</li><li>Describir el direccionamiento IPv4</li><li>Describir el servicio DHCP</li><li>Describir el servicio DNS</li><li>Describir IPv6</li></ul>\n<h4>Las cuatro capas (p3–4)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Capa TCP/IP</th><th>Capas OSI que abarca</th><th>Protocolos que muestra la diapositiva</th></tr></thead><tbody>\n<tr><td><b>Application</b></td><td>Application, Presentation, Session</td><td>HTTP, FTP, SMTP, DNS, POP3, SNMP</td></tr>\n<tr><td><b>Transport</b></td><td>Transport</td><td>TCP, UDP</td></tr>\n<tr><td><b>Internet</b></td><td>Network</td><td>IPv4 (con ARP, IGMP e ICMP en el mismo recuadro) e IPv6</td></tr>\n<tr><td><b>Network Interface</b></td><td>Data Link, Physical</td><td>Ethernet, Wi-Fi, Mobile broadband</td></tr>\n</tbody></table></div>\n<p>Detalles del gráfico que conviene retener:</p>\n<ul>\n<li>OSI tiene 7 capas y TCP/IP 4: las tres superiores de OSI se juntan en <b>Application</b> y las dos inferiores en <b>Network Interface</b>.</li>\n<li>El recuadro \"TCP/IP Protocol Suite\" abarca Application, Transport e Internet. Ethernet, Wi-Fi y Mobile broadband quedan <b>fuera</b> del recuadro: son la tecnología de red sobre la que corre la suite.</li>\n<li><b>ARP, IGMP e ICMP</b> están dibujados dentro del recuadro de <b>IPv4</b>, no del de IPv6. Esto se conecta con la diapositiva 57: en IPv6 la resolución de direcciones no usa broadcast ARP sino mensajes multicast <i>Neighbor Solicitation</i>, y el multicast no usa IGMP sino <i>Multicast listener discovery</i>.</li>\n</ul>\n<h4>Protocolos de la capa de aplicación (p5)</h4>\n<p>La diapositiva lista: <b>HTTP, HTTP-S, RDP, SMB, SMTP, POP3, FTP</b>.</p>\n<div class=\"agregado\"><b>Agregado</b><p>Para qué sirve cada uno (la diapositiva sólo los nombra): HTTP/HTTP-S, web sin cifrar y cifrada; RDP, Escritorio Remoto de Windows; SMB, compartir archivos e impresoras en redes Windows (las carpetas compartidas del M5); SMTP, envío de correo; POP3, descarga de correo; FTP, transferencia de archivos.</p></div>"
  },
  {
   "id": "m4-s2",
   "titulo": "Socket y puertos bien conocidos",
   "estrellas": 1,
   "pags": "p6–7",
   "html": "<p>Una dirección IP lleva el paquete hasta el equipo, pero en ese equipo corren muchos servicios a la vez (web, correo, DNS). Hace falta algo más para que el paquete llegue al servicio correcto: el número de puerto, y la combinación completa se llama socket.</p>\n<div class=\"def\"><b>Socket</b><p>Socket: es una combinación de dirección ip, protocolo de transporte y un número de puerto.</p><span class=\"src\">M4 p6</span></div>\n<p>El gráfico de la p6 muestra la pila: arriba los servicios con su puerto (<b>HTTP (80), HTTPS (443), POP3 (110), SMTP (25), DNS (53), FTP (21)</b>), en el medio <b>TCP/UDP</b> y abajo <b>IPv4</b> e <b>IPv6</b>. El socket sale de tomar un elemento de cada nivel.</p>\n<div class=\"ej\"><b>Ejemplo</b><p>Un servidor web con la IP 10.10.0.10 (la de la p14) que atiende HTTP sobre TCP escucha en el socket 10.10.0.10 + TCP + puerto 80. Si además sirve HTTPS, ese es otro socket: 10.10.0.10 + TCP + 443. La misma IP, dos servicios distintos.</p></div>\n<h4>Puertos bien conocidos (tabla de la p7)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Puerto</th><th>Servicio</th><th>Puerto</th><th>Servicio</th></tr></thead><tbody>\n<tr><td>21</td><td>FTP</td><td>110</td><td>POP3</td></tr>\n<tr><td>22</td><td>ssh</td><td>143</td><td>IMAP</td></tr>\n<tr><td>25</td><td>SMTP</td><td>443</td><td>https</td></tr>\n<tr><td>53</td><td>DNS</td><td>993</td><td>IMAP ssl</td></tr>\n<tr><td>80</td><td>http</td><td>995</td><td>POP ssl</td></tr>\n</tbody></table></div>\n<p>Pares que se confunden: <b>POP3 110 / IMAP 143</b> y sus versiones seguras <b>POP ssl 995 / IMAP ssl 993</b>; <b>SMTP 25</b> (envío) contra POP3/IMAP (lectura). La tabla no trae puertos para RDP ni SMB, aunque los dos aparecen en la p5.</p>"
  },
  {
   "id": "m4-s3",
   "titulo": "Direccionamiento IPv4: públicas, privadas, binario y clases",
   "estrellas": 1,
   "pags": "p8–11",
   "html": "<p>Cada interfaz necesita una dirección única dentro de su red, y la red tiene que poder organizarse en forma jerárquica para que los routers sepan a dónde mandar cada paquete. Al mismo tiempo, no alcanzan las direcciones para que todas las PC del mundo tengan una única en Internet: por eso hay direcciones públicas y privadas.</p>\n<h4>Direccionamiento jerárquico (p8)</h4>\n<p>El diagrama muestra un router central que une cuatro redes /16 (10.1.0.0/16, 10.2.0.0/16, 10.3.0.0/16 y 10.4.0.0/16), y cada una se subdivide de otra forma:</p>\n<ul>\n<li>10.1.0.0/16 en redes /24: 10.1.1.0/24, 10.1.2.0/24, 10.1.3.0/24, 10.1.4.0/24.</li>\n<li>10.2.0.0/16 en redes /24: 10.2.1.0/24 a 10.2.6.0/24.</li>\n<li>10.3.0.0/16 en redes /28: 10.3.0.16/28, 10.3.0.32/28, 10.3.0.48/28, 10.3.0.64/28.</li>\n<li>10.4.0.0/16 en redes /20: 10.4.16.0/20, 10.4.32.0/20, 10.4.48.0/20, 10.4.64.0/20, 10.4.80.0/20.</li>\n</ul>\n<p>La idea: el prefijo corto (/16) identifica una zona entera y, adentro, cada zona arma subredes del tamaño que necesita. Es la base del subnetting y del VLSM (sección siguiente).</p>\n<h4>Públicas y privadas (p9)</h4>\n<div class=\"def\"><b>Dirección IP pública</b><p>Es requerida por los dispositivos para conectarse a internet. Deben ser únicas en el mundo, son ruteables en Internet y deben ser asignadas por IANA/RIR.</p><span class=\"src\">M4 p9</span></div>\n<div class=\"def\"><b>Dirección IP privada</b><p>No es ruteable en Internet, son la 10.0.0.0/8, 172.16.0.0/12 y la 192.168.0.0/16. Son asignadas localmente en las corporaciones.</p><span class=\"src\">M4 p9</span></div>\n<p>El gráfico: una <b>Red local</b> con un <b>Router ADSL</b> hacia <b>Internet</b>. El router tiene una IP privada hacia adentro (Ej: 192.168.0.254, que es la puerta de enlace) y una IP pública hacia afuera (Ej: 80.58.3.25). Rango de IPs utilizables: desde 192.168.0.1 hasta 192.168.0.253.</p>\n<p>Esto es lo que después se compara con IPv6: la <b>Unicast Local Única</b> \"es equivalente a las direcciones IP privadas\" (p62) y la <b>Unicast Global</b> es la ruteable (p61).</p>\n<h4>Valor binario (p10)</h4>\n<p>Cada octeto tiene 8 bits, del <b>Bit 7</b> al <b>Bit 0</b>, que valen 2^7 … 2^0, es decir <b>128, 64, 32, 16, 8, 4, 2, 1</b>. El valor decimal del octeto es la suma de los bits en 1.</p>\n<div class=\"ej\"><b>Ejemplo</b><p>192 = 128 + 64, en binario 11000000. 168 = 128 + 32 + 8, en binario 10101000. Por eso 192.168.20.0 aparece en la p13 como 11000000.10101000.00010100.00000000 (20 = 16 + 4).</p></div>\n<h4>Clases (p11, \"Implementación simple de IPv4\")</h4>\n<div class=\"tbl\"><table><thead><tr><th>Clase</th><th>Desde</th><th>Hasta</th><th>Qué identifica</th></tr></thead><tbody>\n<tr><td>A</td><td>0.0.0.0</td><td>127.255.255.255</td><td>1er octeto = identificador de red; 3 octetos = identificador de estación</td></tr>\n<tr><td>B</td><td>128.0.0.0</td><td>191.255.255.255</td><td>2 octetos de red; 2 de estación</td></tr>\n<tr><td>C</td><td>192.0.0.0</td><td>223.255.255.255</td><td>3 octetos de red; 1 de estación</td></tr>\n<tr><td>D</td><td>224.0.0.0</td><td>239.255.255.255</td><td>Dirección de grupo</td></tr>\n<tr><td>E</td><td>240.0.0.0</td><td>247.255.255.255</td><td>Indefinido</td></tr>\n</tbody></table></div>\n<p>La clase D (224 a 239) es el mismo rango que la p60 llama multicast IPv4: <b>224.0.0.0/4</b>.</p>\n<div class=\"agregado\"><b>Agregado</b><p>La diapositiva pone como fin de la clase E 247.255.255.255. Lo usual es tomar la clase E como 240.0.0.0 a 255.255.255.255. Si te lo preguntan, citá el rango de la cátedra.</p></div>"
  },
  {
   "id": "m4-s4",
   "titulo": "Subnetting y máscara de red de longitud variable (VLSM)",
   "estrellas": 1,
   "pags": "p12–13",
   "html": "<p>Una sola red grande junta todo el tráfico en un mismo dominio y no sirve para varias sedes. Subnetting la parte en subredes, y VLSM permite que esas subredes tengan tamaños distintos para no desperdiciar direcciones (una LAN necesita muchas, un enlace WAN apenas un par).</p>\n<h4>Subnetting en IPv4 (p12)</h4>\n<div class=\"def\"><b>Subnetting: beneficios</b><p>Cuando se aplica subnetting, se subdivide la red en subredes, obteniéndose un único ID para cada subred, partiendo el ID de la red principal.</p><span class=\"src\">M4 p12</span></div>\n<p>Con subnetting, se puede:</p>\n<ul><li>Implementar redes en varias ubicaciones a partir de una única red</li><li>Reducir la congestión de tráfico, segmentando las redes</li><li>Incrementar la seguridad utilizando firewalls</li><li>Solucionar las limitaciones de la tecnología actual</li></ul>\n<h4>VLSM, el ejemplo de la p13 paso a paso</h4>\n<ol>\n<li>Se parte de <b>192.168.20.0/24</b> (11000000.10101000.00010100.00000000).</li>\n<li>Se toman prestados <b>3 bits</b> del cuarto octeto, que pasa a /27: salen <b>8 subredes</b> (0 a 7) de 32 direcciones cada una: .0, .32, .64, .96, .128, .160, .192 y .224.</li>\n<li>Las subredes 0 a 3 (192.168.20.0/27, .32/27, .64/27, .96/27) se asignan a las <b>LAN A, B, C y D</b>. Las 4, 5 y 6 (.128, .160, .192) quedan disponibles.</li>\n<li>La subred 7 (<b>192.168.20.224/27</b>) se vuelve a partir: \"Se toman prestados 3 bits más de la subred 7\", y queda en <b>/30</b>: ocho subredes de 4 direcciones (7:0 a 7:7) = .224, .228, .232, .236, .240, .244, .248 y .252.</li>\n<li>Las tres primeras /30 (.224/30, .228/30 y .232/30) se usan para los enlaces <b>WAN</b>. Las demás (.236 a .252) quedan \"Sin utilizar/disponible\".</li>\n</ol>\n<p>Ahí está la longitud variable: en la misma red /24 conviven máscaras /27 (LAN) y /30 (WAN).</p>\n<div class=\"agregado\"><b>Agregado</b><p>Cuántos hosts entran: en cada subred se resta la dirección de red y la de broadcast. Una /27 tiene 32 direcciones y 30 útiles; una /30 tiene 4 direcciones y 2 útiles, justo lo que necesita un enlace punto a punto entre dos routers.</p></div>\n<div class=\"agregado\"><b>Agregado: supernetting (tomado en R24-T1 D3a, no figura en el material 2026)</b><p>Es lo inverso del subnetting: en vez de pedir bits prestados a la parte de host, se le sacan bits a la parte de red para <b>juntar varias redes contiguas en un solo prefijo más corto</b>. Ventaja: el router anuncia una sola ruta en lugar de muchas, así que la tabla de ruteo es más chica y se procesa más rápido (sumarización de rutas). Ejemplo: 192.168.0.0/24, 192.168.1.0/24, 192.168.2.0/24 y 192.168.3.0/24 comparten los primeros 22 bits, y se anuncian juntas como <b>192.168.0.0/22</b>. Condición: las redes tienen que ser contiguas y el bloque tiene que empezar en un múltiplo de su tamaño.</p></div>"
  },
  {
   "id": "m4-s5",
   "titulo": "Configuración y diagnóstico de IPv4: comandos, herramientas y cmdlets",
   "estrellas": 1,
   "pags": "p14–16",
   "html": "<p>Un servidor no puede depender de DHCP para su propia dirección: los DC, los DNS y el mismo servidor DHCP llevan IP estática. Hay que saber configurarla sin la interfaz gráfica (en Server Core no hay otra forma) y diagnosticar cuando algo no conecta. El teórico no pide comandos (patrón de evaluación), pero el práctico sí.</p>\n<h4>Configurar direcciones IPv4 con comandos (p14), textual</h4>\n<p>Línea de comandos:</p>\n<pre class=\"cmd\">Netsh interface ipv4 set address name=\"Local Area Connection\" source=static addr=10.10.0.10 mask=255.255.255.0 gateway=10.10.0.1</pre>\n<p>Windows PowerShell:</p>\n<pre class=\"cmd\">New-NetIPAddress –InterfaceAlias \"Local Area Connection\" –IPAddress 10.10.0.10 -PrefixLength 24 –DefaultGateway 10.10.0.1</pre>\n<pre class=\"cmd\">Set-DNSClientServerAddresses –InterfaceAlias \"Local Area Connection\" -ServerAddresses 10.12.0.1,10.12.0.2</pre>\n<p>Diferencias de forma: <code>netsh</code> pide la máscara completa (<code>mask=255.255.255.0</code>), y <code>New-NetIPAddress</code> la longitud del prefijo (<code>-PrefixLength 24</code>). La IP y la puerta de enlace se configuran con un cmdlet y los servidores DNS con otro.</p>\n<div class=\"agregado\"><b>Agregado: errores de tipeo de la cátedra</b><p>La diapositiva escribe <code>Set-DNSClientServerAddresses</code>; el nombre correcto del cmdlet es <code>Set-DnsClientServerAddress</code> (sin la \"es\" final). También usa guiones largos (–) delante de algunos parámetros: en la consola escribilos con guión común (-).</p></div>\n<h4>Herramientas para solucionar problemas de direccionamiento IPv4 (p15)</h4>\n<ul><li>Ipconfig</li><li>Ping</li><li>Tracert</li><li>Pathping</li><li>Telnet</li><li>Netstat</li><li>Resource Monitor</li><li>Windows Network Diagnostic</li><li>Event Viewer</li></ul>\n<h4>Cmdlets para direccionamiento IPv4 (p16)</h4>\n<p>\"Algunos de los nuevos cmdlets de Windows PowerShell\":</p>\n<pre class=\"cmd\">Get-NetAdapter\nRestart-Netadapter\nGet-NetIPInterface\nGetNetIPAddress\nGet-NetRoute\nGet-DNSClientCache\nGet-DNSClientServerAddress\nGet-NetConnectionProfile</pre>\n<div class=\"agregado\"><b>Agregado</b><p>La diapositiva escribe <code>GetNetIPAddress</code>, sin guión. La forma correcta es <code>Get-NetIPAddress</code>, que es como lo usa el TP4 (<code>Get-NetIPAddress | Format-Table InterfaceAlias,InterfaceIndex,IPv6Address</code>).</p></div>"
  },
  {
   "id": "m4-s6",
   "titulo": "DHCP: objetivos, beneficios y entrega de direcciones (paquetes de alquiler)",
   "estrellas": 1,
   "pags": "p18–21",
   "html": "<p>Configurar a mano la IP, la máscara, el router y el DNS de cada PC no escala: hay errores de tipeo, direcciones duplicadas y mucho trabajo cada vez que una máquina cambia de lugar. El TP3 arranca con esa frase: \"La configuración manual ya no escala\". DHCP le entrega esa configuración a cada cliente en forma automática y lleva el registro de qué dirección prestó a quién.</p>\n<h4>Objetivos de la parte DHCP (p18)</h4>\n<ul><li>Instalar del Rol de Servidor DHCP</li><li>Configurar los ámbitos de direcciones</li><li>Administrar la base de datos de DHCP</li><li>Asegurar y monitorear el rol del servidor DHCP</li></ul>\n<p><b>Instalar el rol</b>: no tiene diapositiva propia en el material teórico. El procedimiento está en el TP3: en el Server Manager se agrega el rol DHCP server, se sigue el wizard, se <b>autoriza</b> el rol desde las notificaciones y se crean <b>2 grupos de seguridad</b> para administrarlo (los de la p32), con el usuario Administrator del dominio (Post Deployment Configuration).</p>\n<h4>Beneficios de DHCP (p19)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Configuración automática de IP</th><th>Configuración manual de IP</th></tr></thead><tbody>\n<tr><td>Direcciones IP otorgadas automáticamente</td><td>Las direcciones IP se otorgan manualmente</td></tr>\n<tr><td>Se asegura la correcta configuración</td><td>Las configuraciones pueden ser erróneas</td></tr>\n<tr><td>La configuración en el cliente se actualiza automáticamente</td><td>Pueden aparecer problemas en la red</td></tr>\n<tr><td>Se elimina una fuente común de problemas de red</td><td>Se incrementa el trabajo administrativo cuando el movimiento de PC es importante</td></tr>\n</tbody></table></div>\n<h4>Entrega de direcciones IP (p20)</h4>\n<ul>\n<li><b>Cliente no DHCP</b>: configura la IP manualmente. No participa.</li>\n<li><b>Cliente 1 DHCP</b> (configuración IP automática): con el servidor se da la <b>generación de la concesión</b>.</li>\n<li><b>Cliente 2 DHCP</b> (configuración IP automática): ya tenía concesión y hace la <b>renovación de la concesión</b>.</li>\n<li><b>Servidor DHCP</b> con su <b>base de datos DHCP</b>: Dirección IP 1: concedida; Dirección IP 2: concedida; Dirección IP 3: <b>Libre</b>.</li>\n</ul>\n<p>La dirección no se regala, se <b>alquila</b> (concesión): el cliente la tiene por un tiempo (el <i>Lease duration</i> del ámbito, p24) y la renueva.</p>\n<h4>Paquetes de alquiler de direcciones (p21)</h4>\n<p>El diagrama tiene tres líneas de tiempo: Servidor (No seleccionado), Cliente y Servidor (Seleccionado).</p>\n<ol>\n<li><b>Cliente</b>: \"Comienza inicialización\" y envía <b>DHCPDISCOVER</b>, que llega a <b>los dos</b> servidores.</li>\n<li><b>Cada servidor</b>: \"Determina configuración\" y responde con <b>DHCPOFFER</b>. El cliente recibe dos ofertas.</li>\n<li><b>Cliente</b>: \"Selecciona configuración\" y envía <b>DHCPREQUEST</b>, que también llega a los <b>dos</b> servidores.</li>\n<li><b>Servidor seleccionado</b>: \"Consigna configuración\" y envía <b>DHCPACK</b> (en la diapositiva está rotulado \"DHCPPACK\").</li>\n<li><b>Cliente</b>: \"Completa inicialización\". Ya tiene la dirección.</li>\n<li>Más adelante, en la \"Terminación adecuada\", el <b>cliente</b> envía <b>DHCPRELEASE</b> y el servidor seleccionado \"Termina contrato\".</li>\n</ol>\n<div class=\"agregado\"><b>Agregado</b><p>Regla mnemotécnica: <b>DORA</b> (Discover, Offer, Request, Ack). El DHCPREQUEST llega también al servidor no seleccionado (así está dibujado), y con eso ese servidor se entera de que su oferta no se aceptó y puede volver a ofrecer la dirección. \"DHCPPACK\" es un error de la diapositiva: el mensaje se llama DHCPACK, como lo confirman las estadísticas de la p33 (\"Acks\", \"Nacks\").</p></div>"
  },
  {
   "id": "m4-s7",
   "titulo": "Agente de reenvío DHCP y autorización del servidor",
   "estrellas": 1,
   "pags": "p22–23",
   "html": "<p>Dos problemas distintos. Primero, el cliente sin dirección pide por <b>broadcast</b>, y el broadcast no pasa de su subred: si el servidor DHCP está en otra subred, alguien tiene que reenviarle el pedido. Segundo, cualquiera podría enchufar un servidor DHCP y repartir direcciones equivocadas, así que en un dominio sólo atienden los servidores que Active Directory autorizó.</p>\n<h4>Agente de reenvío DHCP (p22, diagrama \"DHCP RELAY INFORMATION OPTION\")</h4>\n<ol>\n<li>El <b>Client</b> manda su pedido en <b>BROADCAST</b> y lo recibe el agente de reenvío de su segmento.</li>\n<li>\"Relay Agents adds extra information options prior to unicast DHCP requests to DHCP server\": el agente agrega información (Access server port number, Frame relay DLCI, caller ID) y lo reenvía en <b>UNICAST</b> al DHCP Server, atravesando los routers.</li>\n<li>\"Based on appended information returns the appropriate IP address and policies\": el servidor elige la dirección y las políticas según esa información y responde en <b>UNICAST</b>.</li>\n<li>\"Removes appended information, applies the policies and assigns the proposed IP address to client\": el agente quita la información agregada, aplica las políticas y le asigna al cliente la dirección propuesta (<b>UNICAST</b>).</li>\n</ol>\n<p>Lo que hay que retener: del cliente al agente va <b>broadcast</b>; del agente al servidor y de vuelta, <b>unicast</b>.</p>\n<div class=\"agregado\"><b>Agregado</b><p>El agente de reenvío es lo que permite que un único servidor DHCP atienda los ámbitos de varias subredes remotas (Scope A, Scope B de la p24) sin poner un servidor en cada una. La \"relay information option\" del título es la opción 82 de DHCP.</p></div>\n<h4>Autorización del servidor DHCP (p23)</h4>\n<div class=\"def\"><b>Autorización de DHCP</b><p>La autorización de DHCP es el proceso de registrar el servicio DHCP en un dominio de Directorio Activo.</p><span class=\"src\">M4 p23</span></div>\n<ul>\n<li><b>Servidor1 DHCP</b>: Autorizado, atiende Solicitudes DHCP.</li>\n<li><b>Servidor2 DHCP</b>: Desautorizado, <b>no responde solicitudes</b>.</li>\n<li>\"El cliente DHCP recibe una IP del servidor DHCP autorizado\". El controlador de dominio (Directorio Activo) es donde queda el registro.</li>\n</ul>\n<p>Se conecta con la p31: para prevenir servidores no deseados, \"se debe deshabilitar o desautorizar a cualquier servidor DHCP de Active Directory que no deba entregar direcciones ip\". En el TP3, el paso 3 de la instalación es justamente autorizar el rol.</p>"
  },
  {
   "id": "m4-s8",
   "titulo": "Ámbitos (scopes), reservas, opciones y niveles de aplicación",
   "estrellas": 2,
   "pags": "p24–27",
   "html": "<p>El servidor necesita saber <b>qué</b> direcciones puede prestar, en <b>qué red</b>, <b>por cuánto tiempo</b>, cuáles dejar afuera porque son estáticas y qué otros datos (router, DNS) mandar con cada dirección. El ámbito agrupa todo eso para una red. Fue pregunta de desarrollo en P25-T1 D3.</p>\n<h4>Ámbitos de direcciones IP (p24)</h4>\n<div class=\"def\"><b>Scope (ámbito)</b><p>Un scope es un rango de direcciones IP que están disponibles para asignar.</p><span class=\"src\">M4 p24</span></div>\n<p>El gráfico: un único <b>DHCP Server</b> con un <b>Scope A</b> que atiende la <b>LAN A</b> y un <b>Scope B</b> que atiende la <b>LAN B</b>. Un ámbito corresponde a una red; un servidor puede tener varios.</p>\n<h4>Propiedades del scope (p24)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Propiedad</th><th>Qué es</th><th>Valor en el TP3 (Oficina Salta)</th></tr></thead><tbody>\n<tr><td><b>Scope name</b></td><td>Nombre del ámbito</td><td>Oficina Salta</td></tr>\n<tr><td><b>Network ID</b></td><td>La red a la que pertenece el ámbito</td><td>192.168.0.0</td></tr>\n<tr><td><b>Subnet mask</b></td><td>Máscara de esa red</td><td>255.255.255.0 (Length 24)</td></tr>\n<tr><td><b>Network IP address range</b></td><td>Primera y última dirección que se pueden prestar</td><td>192.168.0.2 a 192.168.0.200</td></tr>\n<tr><td><b>Exclusion range</b></td><td>Direcciones del rango que no se prestan, porque se configuran estáticas</td><td>192.168.0.2 a 192.168.0.10</td></tr>\n<tr><td><b>Lease duration</b></td><td>Cuánto dura el alquiler (concesión) antes de renovar</td><td>por defecto</td></tr>\n<tr><td><b>Router</b></td><td>Puerta de enlace que recibe el cliente</td><td>192.168.0.1 (cargado como opción)</td></tr>\n</tbody></table></div>\n<p>El escenario del TP3 explica el exclusion range: \"Los servidores y algunos otros dispositivos serán configurados con direcciones IP estáticas, por lo que deberá dejar un rango de direcciones excluido del scope\". El Network ID 192.168.0.0 se deduce del rango y la máscara; el TP no lo escribe aparte.</p>\n<p>La captura de la consola DHCP (p29) muestra que hay ámbitos en las dos ramas, <b>IPv4</b> e <b>IPv6</b> (un \"Ámbito [2001:db8:1234:5678::]\" bajo IPv6).</p>\n<h4>Reserva de direcciones IP (p25)</h4>\n<p>La diapositiva muestra una tabla \"Reserva de dirección IP\" con Índice, <b>Dirección MAC</b> (AA:BB:CC:DD:EE:FF) y <b>Dirección IP</b>: 12:34:56:78:AB:CD → 192.168.1.22; 22:55:6B:56:44:AE → 192.168.1.23; AA:11:AA:11:AA:11 → 192.168.1.45; 22:33:44:55:66:77 → 192.168.1.77; BB:CC:DD:11:22:33 → 192.168.1.101.</p>\n<p>Una reserva asocia una MAC con una IP del ámbito: ese equipo sigue pidiendo por DHCP, pero siempre recibe la misma dirección. El TP3 la usa para la laptop de un gerente, que \"necesita mantener siempre la misma dirección dentro de la empresa, pero también debe poder ser utilizada fuera de la misma\". Si se le pusiera una IP estática, la laptop no andaría fuera de la empresa; con la reserva queda en DHCP en todos lados.</p>\n<div class=\"tbl\"><table><thead><tr><th></th><th>Exclusion range</th><th>Reserva</th></tr></thead><tbody>\n<tr><td>Qué hace</td><td>Saca direcciones del reparto</td><td>Ata una dirección a una MAC</td></tr>\n<tr><td>El equipo usa DHCP</td><td>No: se configura a mano (estática)</td><td>Sí: la recibe por DHCP</td></tr>\n<tr><td>Uso típico</td><td>Servidores, impresoras con IP fija</td><td>Equipo que necesita siempre la misma IP pero sigue en DHCP</td></tr>\n</tbody></table></div>\n<h4>Opciones de DHCP (p26)</h4>\n<div class=\"def\"><b>Opciones de DHCP</b><p>Las opciones de DHCP son los parámetros de la configuración que el servicio de DHCP asigna a los clientes junto con la dirección IP.</p><span class=\"src\">M4 p26</span></div>\n<p>Configuración de cliente DHCP que muestra el gráfico: <b>Dirección IP</b>, <b>subnet mask</b> y <b>Opciones DHCP</b>: Dirección IP del Router, Dirección de DNS server, Dirección de WINS server, Nombre de dominio DNS.</p>\n<h4>Cómo se aplican las opciones (p27)</h4>\n<p>\"Las opciones de DHCP se pueden aplicar en varios niveles\": <b>Server</b>, <b>Ámbito</b>, <b>Clase</b>, <b>Reservadas al cliente</b>.</p>\n<div class=\"tbl\"><table><thead><tr><th>Nivel</th><th>A quién le llega la opción</th></tr></thead><tbody>\n<tr><td>Server</td><td>A los clientes de todos los ámbitos del servidor</td></tr>\n<tr><td>Ámbito</td><td>A los clientes de ese ámbito</td></tr>\n<tr><td>Clase</td><td>A los clientes que pertenecen a esa clase</td></tr>\n<tr><td>Reservadas al cliente</td><td>Sólo al equipo de esa reserva</td></tr>\n</tbody></table></div>\n<div class=\"agregado\"><b>Agregado</b><p>Cuando la misma opción está en varios niveles, gana la más específica: reserva sobre clase, clase sobre ámbito, ámbito sobre servidor. Las clases se identifican por un dato que manda el cliente (clase de proveedor o de usuario). Ejemplo: el DNS se pone a nivel Server, porque es el mismo para todas las sedes, y el Router a nivel Ámbito, porque cada LAN tiene su propia puerta de enlace.</p></div>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>P25-T1 D3: \"defina qué es un ámbito o scope de direcciones, cuáles son las propiedades de ese ámbito, para qué se usan, y qué alcance pueden tener\". Una respuesta completa tiene cuatro partes: la definición textual de la p24, las siete propiedades, el uso (repartir automáticamente las direcciones de una red con exclusiones, reservas y opciones) y el alcance (un ámbito por red, varios por servidor, ámbitos IPv4 e IPv6, y los cuatro niveles de opciones). Sin ejemplo vale cero: usá el de Oficina Salta. Trampas típicas en un múltiple choice: el <b>Router</b> aparece como propiedad del scope (p24) <i>y</i> como opción (p26), las dos cosas son verdaderas; un exclusion range no es una reserva; los niveles son Server/Ámbito/Clase/Reservadas, no \"dominio\" ni \"bosque\".</p></div>"
  },
  {
   "id": "m4-s9",
   "titulo": "Base de datos DHCP y backup",
   "estrellas": 1,
   "pags": "p28–29",
   "html": "<p>Si el servidor pierde el registro de qué dirección prestó a quién, puede repetir direcciones y generar conflictos. Por eso guarda todo en una base de datos que hay que conocer y respaldar.</p>\n<div class=\"def\"><b>Base de datos DHCP</b><p>La base de datos de DHCP es una base de datos dinámica que contiene información de configuración tal como: Ámbitos, Reservas, Direcciones Alquiladas.</p><span class=\"src\">M4 p28</span></div>\n<ul>\n<li>\"Windows Server 2012 almacena la base de datos de DHCP en la carpeta <code>%System Root%\\system32\\dhcp</code>\".</li>\n<li>\"Los archivos de la base de datos de DHCP son: <code>Dhcp.mdb</code>, <code>dhcp.tmp</code>, <code>j50.log</code> y <code>j50*.log</code>, <code>res*.log</code> y <code>j50,chk</code>\".</li>\n</ul>\n<div class=\"agregado\"><b>Agregado</b><p>La variable de entorno se escribe <code>%SystemRoot%</code>, todo junto (en general es C:\\Windows), y el último archivo es <code>j50.chk</code>, con punto: la coma es un error de tipeo de la diapositiva. Los .log son el registro de transacciones de la base y el .chk es el punto de control.</p></div>\n<h4>Backup de la base de datos (p29)</h4>\n<p>La captura muestra la consola <b>DHCP</b> (menús Archivo, Acción, Ver, Ayuda). En el árbol: DHCP → <b>server2012</b> → IPv4 (con su Ámbito, Opciones, Directivas, Filtros) e IPv6 (con un Ámbito [2001:db8:1234:5678::]). Con <b>clic derecho sobre el servidor</b> se abre el menú contextual: Agregar o quitar enlaces…, <b>Copia de seguridad…</b> (marcada con la flecha), <b>Restaurar…</b>, Todas las tareas, Eliminar, Actualizar, Propiedades, Ayuda.</p>\n<p>El backup y el restore se hacen por servidor, desde esa misma consola.</p>"
  },
  {
   "id": "m4-s10",
   "titulo": "Asegurar y monitorear DHCP: clientes y servidores no autorizados, delegación y estadísticas",
   "estrellas": 1,
   "pags": "p30–33",
   "html": "<p>DHCP no autentica a nadie: le da dirección a cualquier equipo que la pida, y cualquier equipo que responda puede pasar por servidor. Hay que cerrar las dos puntas (clientes intrusos y servidores intrusos), limitar quién lo administra y vigilar el uso.</p>\n<h4>Prevenir el alquiler de direcciones a computadoras no autorizadas (p30)</h4>\n<ul>\n<li>Asegurar que usuarios no autorizados no tengan acceso a la red cableada, como así tampoco a la red inalámbrica</li>\n<li>Habilitar el registro de auditoría para cada servidor DHCP en la red</li>\n<li>Chequear regularmente los registros de auditoría</li>\n<li>Usar switches LAN 802.X-enabled o Access point inalámbricos para acceder a la red</li>\n<li>Habilitar NAP para validar que una computadora cliente cumple con los requisitos de \"sanidad\" de la red</li>\n</ul>\n<h4>Prevenir que cualquier servidor DHCP de la red alquile direcciones (p31)</h4>\n<ul>\n<li>Se debe deshabilitar o desautorizar a cualquier servidor DHCP de Active Directory que no deba entregar direcciones ip.</li>\n<li>Se deben desconectar de la red cualquier dispositivo que entregue direcciones ip en forma automática y que pueda afectar el funcionamiento de las pc clientes.</li>\n<li>Se debe deshabilitar el servicio DHCP en cualquier dispositivo que no tenga configurado los ámbitos de direcciones ip correctamente.</li>\n</ul>\n<p>Lo que no hay que mezclar: <b>auditoría, 802.X y NAP</b> son contra <b>clientes</b> no autorizados (p30); <b>desautorizar, desconectar y deshabilitar</b> son contra <b>servidores</b> no autorizados (p31).</p>\n<div class=\"agregado\"><b>Agregado</b><p>La diapositiva escribe \"DHPC\" (por DHCP) y \"802.X\"; el estándar de control de acceso a la red por puerto es 802.1X. NAP se desarrolla en el Módulo 7.</p></div>\n<h4>Delegar la administración de DHCP (p32)</h4>\n<p>\"To delegate who can administer the DHCP service: Limit the membership of the DHCP Administrators group. Add users to the DHCP Users group if they need read-only access to the DHCP console.\"</p>\n<div class=\"tbl\"><table><thead><tr><th>Account</th><th>Permissions</th></tr></thead><tbody>\n<tr><td><b>DHCP Administrators group</b></td><td>Can view and modify any data about the DHCP server (puede ver y modificar cualquier dato del servidor DHCP)</td></tr>\n<tr><td><b>DHCP Users group</b></td><td>Has read-only DHCP console access to the server (acceso de sólo lectura a la consola DHCP)</td></tr>\n</tbody></table></div>\n<p>Son los \"2 grupos de seguridad para la administración del nuevo rol\" que, según el TP3, se crean al instalar DHCP.</p>\n<h4>Estadísticas DHCP (p33)</h4>\n<div class=\"def\"><b>Estadísticas DHCP</b><p>Las estadísticas de DHCP pueden ser colectadas a nivel servidor o a nivel de ámbito de alquiler.</p><span class=\"src\">M4 p33</span></div>\n<p>La ventana \"Server Statistics\" del ejemplo muestra: Start Time 5/7/2012 1:27:39 PM; Up Time 17 Hours, 37 Minutes, 10 Seconds; Discovers 673; Offers 673; Delayed Offers 0; Requests 1321; Acks 190; Nacks 600; Declines 0; Releases 0; Total Scopes 1; Scopes with delay configured 0; Total Addresses 140; In Use 7 (5%); Available 133 (95%).</p>\n<p>Los contadores siguen los mensajes de la p21 (Discover, Offer, Request, Ack, Release), y suman Nack (rechazo del servidor) y Decline (rechazo del cliente). Total Addresses = In Use + Available (140 = 7 + 133).</p>"
  },
  {
   "id": "m4-s11",
   "titulo": "Nombres de computadora y qué es DNS",
   "estrellas": 1,
   "pags": "p35–37",
   "html": "<p>Las personas recuerdan nombres y la red trabaja con direcciones IP. Hace falta un servicio que traduzca, y en un dominio de Active Directory ese servicio también es el que permite encontrar los controladores de dominio.</p>\n<h4>Objetivos de la parte DNS (p35)</h4>\n<ul><li>Describir el nombre de una computadora</li><li>Describir DNS</li><li>Describir las zonas y los registros</li><li>Describir cómo los nombres de internet son resueltos</li><li>Describir la resolución de nombres multicast</li><li>Describir cómo los clientes resuelven los nombres</li><li>Explicar cómo resolver problemas</li></ul>\n<h4>Tipos de nombres de computadora (p36)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Nombre</th><th>Descripción (textual)</th></tr></thead><tbody>\n<tr><td><b>Nombre Host</b></td><td>Longitud de hasta 255 caracteres. Puede contener caracteres alfabéticos, numéricos, puntos, caracteres especiales, etc. Es parte de un FQDN (Fully Qualified Domain Name).</td></tr>\n<tr><td><b>Nombre NetBios</b></td><td>Representa el nombre de una computadora única o el nombre de un grupo de computadoras. 15 caracteres son usados para el nombre. El carácter 16vo. es usado para identificar el servicio. Utiliza un espacio de nombres chato (Flat).</td></tr>\n</tbody></table></div>\n<div class=\"ej\"><b>Ejemplo</b><p>Un servidor puede llamarse <code>SERVIDOR-AASO</code> (nombre NetBIOS, como el de la captura de la p52), y su nombre host completo dentro del dominio <code>clase.net</code> de esa misma captura sería <code>servidor-aaso.clase.net</code>: ese es el FQDN. El NetBIOS no tiene puntos ni jerarquía (espacio chato); el host es una parte de un nombre jerárquico.</p></div>\n<h4>Qué es DNS (p37)</h4>\n<p>DNS puede ser usado para:</p>\n<ul><li>Resolver nombres de hosts a direcciones ip</li><li>Ubicar controladores de dominios y servidores de catálogo globales</li><li>Resolver direcciones ip a nombres de hosts</li><li>Ubicar servidores de mail durante la entrega de e-mail</li></ul>\n<p>El segundo uso es la conexión con el M2: sin DNS, los clientes no encuentran un DC para iniciar sesión.</p>"
  },
  {
   "id": "m4-s12",
   "titulo": "Zonas DNS y registros",
   "estrellas": 1,
   "pags": "p38",
   "html": "<p>El espacio de nombres DNS es enorme y está repartido: cada servidor se hace cargo de una porción y guarda los datos de esa porción. Esa porción es la zona, y los datos son los registros.</p>\n<div class=\"def\"><b>Zona DNS</b><p>Una zona DNS es una porción específica del espacio de nombres de DNS que contiene registros DNS.</p><span class=\"src\">M4 p38</span></div>\n<div class=\"tbl\"><table><thead><tr><th>Tipo de zona</th><th>Qué resuelve</th><th>Registros (según la p38)</th></tr></thead><tbody>\n<tr><td><b>Forward lookup</b></td><td>nombre → IP</td><td>A, MX, SRV, NS, SOA y CNAME</td></tr>\n<tr><td><b>Reverse lookup</b></td><td>IP → nombre</td><td>PTR</td></tr>\n</tbody></table></div>\n<p>Para IPv6 se suman dos datos de otras diapositivas: el registro <b>Host (AAAA)</b> es el de IPv6, como el <b>Host (A)</b> es el de IPv4, y los PTR existen para los dos (p66). La zona inversa de IPv4 es <b>IN-ADDR.ARPA</b> y la de IPv6 <b>IP6.ARPA</b> (p57).</p>\n<div class=\"agregado\"><b>Agregado</b><p>Qué guarda cada registro (la diapositiva sólo los nombra): <b>A</b>, nombre de host → IPv4; <b>AAAA</b>, nombre de host → IPv6; <b>MX</b>, servidor de correo del dominio (es el que permite \"ubicar servidores de mail\", p37); <b>SRV</b>, servicios, por ejemplo dónde hay un DC o un catálogo global (es el que permite \"ubicar controladores de dominio\", p37); <b>NS</b>, servidores de nombres de la zona; <b>SOA</b>, inicio de autoridad, el primer registro de la zona, que dice cuál es el servidor primario (lo usa la actualización dinámica, p50); <b>CNAME</b>, alias de otro nombre; <b>PTR</b>, IP → nombre.</p></div>"
  },
  {
   "id": "m4-s13",
   "titulo": "Resolución de nombres: Internet, LLMNR, orden del cliente y solución de problemas",
   "estrellas": 1,
   "pags": "p39–42",
   "html": "<p>Ningún servidor DNS tiene todos los nombres de Internet. Para resolver un nombre externo, el servidor tiene que ir preguntando desde la raíz hacia abajo. Y si no hay DNS (una red chica sin servidor), el cliente tiene otros métodos de respaldo, que prueba en un orden fijo.</p>\n<h4>Cómo son resueltos los nombres DNS (p39)</h4>\n<ol>\n<li>La <b>Workstation</b> pregunta \"What is the IP address of www.microsoft.com?\" a su <b>Local DNS server</b>.</li>\n<li>El servidor local consulta al <b>Root DNS server</b>.</li>\n<li>Después al <b>.com DNS server</b>.</li>\n<li>Después al <b>Microsoft.com DNS server</b>, que tiene la respuesta y se la devuelve al servidor local.</li>\n<li>El servidor local le responde a la workstation: <b>207.46.230.219</b>.</li>\n</ol>\n<p>La resolución baja por la jerarquía: raíz → dominio de primer nivel (.com) → dominio (microsoft.com).</p>\n<h4>Resolución de nombres local multicast: LLMNR (p40)</h4>\n<div class=\"def\"><b>LLMNR</b><p>LLMNR (Link Local Multicast Name Resolution) es un método de resolución de nombres local que no usa DNS ni WINS.</p><span class=\"src\">M4 p40</span></div>\n<ul>\n<li>Trabaja a partir Windows Vista, Windows 8, Windows Server 2008 y Server 2012.</li>\n<li>LLMNR fue diseñado para IPv6, y si bien es cierto funciona con IPv4, para que funcione en una red IPv4 debe tener habilitado el protocolo IPv6 en la placa de red.</li>\n<li>La característica <b>Network Discovery</b> debe ser habilitada en los sistemas operativos.</li>\n<li>Puede ser controlado a través de políticas de grupo.</li>\n</ul>\n<h4>Cómo los clientes resuelven un nombre (p41)</h4>\n<ol>\n<li>Local Host Name</li>\n<li>DNS Resolver Cache / Hosts file content</li>\n<li>DNS Server</li>\n<li>LLMNR</li>\n<li>NetBIOS Name Cache</li>\n<li>WINS Server</li>\n<li>Broadcast</li>\n<li>Lmhosts File</li>\n</ol>\n<p>Los cuatro primeros son del mundo DNS / nombre host (con LLMNR como respaldo local). Del 5 al 8, del mundo NetBIOS: caché, servidor WINS, broadcast y archivo Lmhosts al final. Ojo: la caché del resolver y el archivo hosts se revisan <b>antes</b> de preguntarle al servidor DNS.</p>\n<h4>Solucionar problemas de resolución de nombres (p42)</h4>\n<ul>\n<li>Herramientas comunes: <b>Nslookup, Dnscmd, Dnslint, Ipconfig, Dns Server Monitoring</b>.</li>\n<li>Se pueden usar nuevos cmdlets en Windows PowerShell para administrar y resolver problemas DNS.</li>\n<li>Se debe <b>limpiar la caché DNS</b> antes de comenzar a resolver problemas.</li>\n<li>Usar el archivo host para buscar posibles errores.</li>\n<li>Intentar aislar el problema para analizarlo con profundidad.</li>\n</ul>\n<p>Por qué limpiar la caché primero: por el orden de la p41, el cliente responde desde su caché antes de ir al servidor, así que una respuesta vieja guardada tapa el resultado de cualquier corrección. Entre los cmdlets de la p16 está <code>Get-DNSClientCache</code>, que muestra esa caché.</p>"
  },
  {
   "id": "m4-s14",
   "titulo": "Componentes DNS, root hints, consultas, forwarding y caché",
   "estrellas": 1,
   "pags": "p43–47",
   "html": "<p>Para resolver nombres de Internet un servidor DNS tiene que saber por dónde empezar (root hints), puede delegar el trabajo en otro servidor (forwarder) y no tiene por qué repetir una búsqueda que ya hizo (caché).</p>\n<h4>Componentes de la solución DNS (p43, \"Instalar y Administrar DNS\")</h4>\n<ul>\n<li><b>DNS Resolvers</b>: los clientes que hacen las consultas.</li>\n<li><b>DNS Servers</b>: los servidores de la organización, cada uno con sus <b>Resource Records</b>.</li>\n<li><b>DNS Servers on the Internet</b>: Root \".\", .com, .edu.</li>\n</ul>\n<h4>Root hints (p44)</h4>\n<div class=\"def\"><b>Root hints</b><p>Root hints contain the IP addresses for DNS root servers. (Los root hints contienen las direcciones IP de los servidores DNS raíz.)</p><span class=\"src\">M4 p44</span></div>\n<p>En el gráfico, el <b>Client</b> le pregunta al <b>DNS Server</b>, que tiene el archivo de Root Hints. Con eso llega a los <b>Root (.) Servers</b>, y desde ahí baja a <b>com</b> y a <b>microsoft</b>.</p>\n<h4>Consultas DNS (p45)</h4>\n<ul>\n<li>Queries are <b>recursive or iterative</b> (las consultas son recursivas o iterativas).</li>\n<li>DNS clients <b>and</b> DNS servers initiate queries (las inician tanto los clientes como los servidores).</li>\n<li>DNS servers are <b>authoritative or non-authoritative</b> for a namespace.</li>\n</ul>\n<div class=\"tbl\"><table><thead><tr><th>Un servidor autoritativo para el espacio de nombres…</th><th>Un servidor no autoritativo…</th></tr></thead><tbody>\n<tr><td>Devuelve la dirección IP pedida (Return the requested IP address)</td><td>Revisa su caché (Check its cache)</td></tr>\n<tr><td>Devuelve un \"No\" autoritativo (Return an authoritative \"No\")</td><td>Usa forwarders (Use forwarders)</td></tr>\n<tr><td></td><td>Usa root hints (Use root hints)</td></tr>\n</tbody></table></div>\n<h4>Forwarding (p46)</h4>\n<div class=\"def\"><b>Forwarder</b><p>A forwarder is a DNS server designated to resolve external or offsite DNS domain names. (Un forwarder es un servidor DNS designado para resolver nombres de dominio externos o fuera del sitio.)</p><span class=\"src\">M4 p46</span></div>\n<ol>\n<li>El <b>client</b> le hace al <b>Local DNS server</b> una <b>recursive query for mail1.contoso.com</b>.</li>\n<li>El servidor local le hace al <b>Forwarder</b> otra <b>recursive query</b>.</li>\n<li>El forwarder hace <b>iterative queries</b>: al Root hint (.), que le contesta \"Ask .com\"; a .com, que le contesta \"Ask contoso.com\"; a Contoso.com, que da la \"Authoritative response\".</li>\n<li>La respuesta, <b>131.107.0.11</b>, vuelve al servidor local y de ahí al cliente.</li>\n</ol>\n<p>El patrón: hacia el forwarder, consultas <b>recursivas</b> (\"resolvémelo vos\"); del forwarder a Internet, consultas <b>iterativas</b> (cada servidor le dice a quién seguir preguntando).</p>\n<h4>Cómo trabaja la caché DNS (p47)</h4>\n<p>La tabla <b>DNS server cache</b> guarda Host name <b>ServerA.contoso.com</b>, IP address <b>131.107.0.44</b> y TTL <b>28 seconds</b>. Client1 pregunta por ServerA; el servidor lo resuelve en Internet y le responde \"ServerA is at 131.107.0.44\", y de paso lo guarda en caché. Cuando Client2 hace la misma pregunta, el servidor le contesta desde la caché, sin volver a salir. El TTL es el tiempo que la entrada sigue siendo válida.</p>"
  },
  {
   "id": "m4-s15",
   "titulo": "Instalar DNS, tipos de zonas, actualizaciones dinámicas, zonas integradas en AD y configuración avanzada",
   "estrellas": 1,
   "pags": "p48–52",
   "html": "<p>Una vez entendida la resolución, falta decidir cómo se instala el servidor, dónde se guarda cada zona (copia editable, copia de sólo lectura, sólo punteros o dentro de AD) y cómo se mantienen al día los registros cuando las PC cambian de dirección por DHCP.</p>\n<h4>Cómo instalar el rol de Servidor DNS (p48)</h4>\n<p>DNS Server Installation Methods:</p>\n<ul><li>Server Manager</li><li>Active Directory Domain Services Installation Wizard</li></ul>\n<p>Tools available to manage DNS Server:</p>\n<ul><li>DNS Manager Snap-In: Server Manager; DNS Manager console (<code>dnsmgmt.msc</code>)</li><li>DNSCmd command-line tool</li><li>Windows Powershell</li><li>Remote Server Administrative tools</li></ul>\n<p>El segundo método se conecta con el M2: al promover un controlador de dominio, el asistente de AD DS puede instalar DNS en el mismo paso.</p>\n<h4>Tipos de zonas DNS (p49)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Zona</th><th>Descripción (textual)</th><th>En castellano</th></tr></thead><tbody>\n<tr><td><b>Primary</b></td><td>Read/write copy of a DNS database</td><td>Copia de lectura/escritura</td></tr>\n<tr><td><b>Secondary</b></td><td>Read-only copy of a DNS database</td><td>Copia de sólo lectura</td></tr>\n<tr><td><b>Stub</b></td><td>Copy of a zone that contains only records used to locate name servers</td><td>Copia que sólo contiene los registros para ubicar los servidores de nombres</td></tr>\n<tr><td><b>Active Directory–integrated</b></td><td>Zone data is stored in AD DS rather than in zone files</td><td>Los datos se guardan en AD DS y no en archivos de zona</td></tr>\n</tbody></table></div>\n<h4>Actualizaciones dinámicas DNS (p50)</h4>\n<ol>\n<li>Client sends SOA query (el cliente pide el registro SOA).</li>\n<li>DNS server returns SOA resource record.</li>\n<li>Client sends dynamic update request(s) to identify the primary DNS server.</li>\n<li>DNS server responds that it can perform update.</li>\n<li>Client sends unsecured update to DNS server (primero intenta sin seguridad).</li>\n<li>If zone permits only secure updates, update is refused.</li>\n<li>Client sends secured update to DNS server (entonces reintenta con actualización segura).</li>\n</ol>\n<p>Esto resuelve el problema de DHCP: si la IP de una PC cambia, la PC misma actualiza su registro en el DNS.</p>\n<h4>Zonas integradas en Active Directory (p51)</h4>\n<p>Benefits of an Active Directory–integrated zone include:</p>\n<ul>\n<li>Allows <b>multimaster</b> writes to zone (se puede escribir en la zona desde cualquier DC que la tenga).</li>\n<li>Replicates DNS zone information by using <b>AD DS replication</b>: leverages efficient replication topology; uses efficient incremental updates for Active Directory replication processes.</li>\n<li>Enables <b>secure dynamic updates</b>.</li>\n<li>Security: can <b>delegate</b> zones, domains, resource records.</li>\n</ul>\n<p>El ejemplo muestra la zona contoso.com, con hqdc01, filesvr01 y desktop101, guardada dentro de la base de AD.</p>\n<p>Contraste con la tabla de la p49: en una zona primaria común sólo se escribe en un servidor (lectura/escritura) y las secundarias son de sólo lectura. En la integrada se escribe en cualquier DC (multimaster).</p>\n<h4>Configuraciones avanzadas del servidor DNS (p52)</h4>\n<p>Captura 1, <b>SERVIDOR-AASO Properties</b>. Pestañas: Debug Logging, Event Logging, Monitoring, Security, Interfaces, <b>Forwarders</b>, <b>Advanced</b>, <b>Root Hints</b>. En Advanced: Server version number 6.3 9600 (0x2580). Server options: Disable recursion (also disables forwarders) (sin marcar), Enable BIND secondaries (sin marcar), Fail on load if bad zone data (sin marcar), Enable round robin (marcada), Enable netmask ordering (marcada), Secure cache against pollution (marcada), Enable DNSSEC validation for remote responses (marcada). Name checking: Multibyte (UTF8). Load zone data on startup: From Active Directory and registry. Enable automatic scavenging of stale records (sin marcar), Scavenging period 0 days.</p>\n<p>Captura 2, <b>DNS Manager</b>: SERVIDOR-AASO → Forward Lookup Zones (_msdcs.clase.net; clase.net con _msdcs, _sites, _tcp, _udp, DomainDnsZones, ForestDnsZones, tarde) → Reverse Lookup Zones → Trust Points → <b>Conditional Forwarders</b> (hp.com, marocs.soria.com) → Global Logs. Diálogo <b>New Conditional Forwarder</b>: DNS Domain; IP addresses of the master servers; \"Store this conditional forwarder in Active Directory, and replicate it as follows: All DNS servers in the forest\"; \"Number of seconds before forward queries time out: 5\".</p>\n<p>Lectura: un forwarder común (pestaña Forwarders) recibe todo lo externo; un <b>conditional forwarder</b> se usa sólo para un dominio puntual (hp.com) y puede guardarse en AD y replicarse. Deshabilitar la recursión también deshabilita los forwarders, porque el forwarding es una consulta recursiva (p46).</p>"
  },
  {
   "id": "m4-s16",
   "titulo": "IPv6: por qué, beneficios y diferencias con IPv4",
   "estrellas": 1,
   "pags": "p54–57",
   "html": "<p>IPv4 tiene 32 bits y las direcciones se agotaron; los parches (direcciones privadas, NAT) rompen la comunicación extremo a extremo. IPv6 resuelve eso con 128 bits y, de paso, rediseña cosas que en IPv4 eran opcionales o se resolvían con broadcast.</p>\n<p>El PDF trae esta parte rotulada \"Módulo 5: Conceptos de IPv6\" (p54–71), pero es parte del Módulo 4.</p>\n<h4>Objetivos de la unidad IPv6 (p54)</h4>\n<ul><li>Describir las características y beneficios de IPv6</li><li>Describir el direccionamiento de IPv6</li><li>Describir la coexistencia de IPv6 e IPv4</li><li>Describir las tecnologías de transición de IPv4 a IPv6</li></ul>\n<h4>El salto de tamaño (p55)</h4>\n<div class=\"tbl\"><table><thead><tr><th></th><th>IPv4</th><th>IPv6</th></tr></thead><tbody>\n<tr><td>Tamaño</td><td>4 octets</td><td>16 octets</td></tr>\n<tr><td>Ejemplo</td><td>192.168.201.113</td><td>A524:72D3:2C80:DD02:0029:EC7A:002B:EA73</td></tr>\n<tr><td>Cantidad</td><td>4,294,467,295 IP addresses</td><td>3.4 x 10^38 IP addresses</td></tr>\n</tbody></table></div>\n<div class=\"agregado\"><b>Agregado</b><p>La cifra de IPv4 tiene un error de tipeo: 2^32 = 4.294.967.296. 2^128 ≈ 3,4 × 10^38.</p></div>\n<h4>Beneficios de IPv6 (p56)</h4>\n<ul><li>Espacio de direcciones más grande</li><li>Infraestructura de ruteo y direccionamiento jerárquico</li><li>Configuración de direcciones Stateless y Statefull</li><li>Soporte nativo de IPSEC</li><li>Comunicación End-to-End</li><li>Soporte nativo de QoS</li><li>Soporte mejorado para entornos de subred única</li><li>Extensibilidad</li></ul>\n<h4>Diferencias entre IPv4 e IPv6 (p57)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Característica</th><th>IPv4</th><th>IPv6</th></tr></thead><tbody>\n<tr><td>Fragmentación</td><td>Performed by routers and sending host (routers y host emisor)</td><td>Performed only by sending host (sólo el host emisor)</td></tr>\n<tr><td>Resolución de direcciones</td><td>Broadcast ARP Request frames</td><td>Multicast Neighbor Solicitation messages</td></tr>\n<tr><td>Multicast</td><td>IGMP</td><td>Multicast listener discovery</td></tr>\n<tr><td>Detección de routers</td><td>ICMP Router Discovery (optional)</td><td>ICMPv6 Router Solicitation and Router Advertisement (required)</td></tr>\n<tr><td>Registro DNS</td><td>A records</td><td>AAAA records</td></tr>\n<tr><td>Zona DNS inversa</td><td>IN-ADDR.ARPA</td><td>IP6.ARPA</td></tr>\n<tr><td>\"Registro DNS\" (sic)</td><td>576 bytes</td><td>1280 bytes</td></tr>\n</tbody></table></div>\n<div class=\"agregado\"><b>Agregado</b><p>La última fila repite el rótulo \"Registro DNS\" por error: 576 y 1280 bytes son el <b>tamaño mínimo de paquete</b> que cada protocolo garantiza (MTU mínima). El patrón de la tabla es que IPv6 elimina el broadcast (ARP pasa a multicast) y vuelve obligatorio el descubrimiento de routers, que es lo que hace posible la autoconfiguración (p64).</p></div>"
  },
  {
   "id": "m4-s17",
   "titulo": "Formato de la dirección IPv6 y reglas de abreviación",
   "estrellas": 3,
   "pags": "p58–59",
   "html": "<p>128 bits en binario son ilegibles, y aun en hexadecimal son 32 dígitos. La notación IPv6 los agrupa en bloques y permite abreviar los ceros, con reglas precisas: abreviar mal da una dirección ambigua. La cátedra lo toma pidiendo decidir si una dirección está bien escrita (MOD 5c).</p>\n<h4>De binario a hexadecimal (p58)</h4>\n<ol>\n<li><b>128-bit address in binary</b>: la dirección completa son 128 unos y ceros.</li>\n<li><b>Divided into 16-bit blocks</b>: se corta en 8 bloques de 16 bits.</li>\n<li><b>Each 16-bit block converted to HEX</b>: cada bloque son 4 dígitos hexadecimales → <code>2001:0DB8:0000:2F3B:02AA:00FF:FE28:9C5A</code>.</li>\n<li><b>Further simplify by removing leading zeros</b> → <code>2001:DB8:0:2F3B:2AA:FF:FE28:9C5A</code>.</li>\n</ol>\n<h4>Reglas (p59), textuales</h4>\n<div class=\"def\"><b>Formato de la dirección IPv6</b><p>x:x:x:x:x:x:x:x, donde cada x representa 16 bits en formato hexadecimal. Ceros a la izquierda pueden suprimirse. Ceros sucesivos pueden representarse como :: una sola vez por dirección.</p><span class=\"src\">M4 p59</span></div>\n<p>Ejemplos de la diapositiva:</p>\n<div class=\"tbl\"><table><thead><tr><th>Completa</th><th>Abreviada</th><th>Por qué</th></tr></thead><tbody>\n<tr><td>2031:0000:130F:0000:0000:09C0:876A:130B</td><td>2031:0:130F::9C0:876A:130B</td><td>0000 → 0; los dos bloques 0000 seguidos → ::; 09C0 → 9C0</td></tr>\n<tr><td>(la misma)</td><td><b>No</b> podría ser 2031::130F::9C0:876A:130B</td><td>Usa :: dos veces: no se sabe cuántos ceros reemplaza cada uno</td></tr>\n<tr><td>FF01:0:0:0:0:0:0:1</td><td>FF01::1</td><td>Seis bloques de ceros seguidos → ::</td></tr>\n<tr><td>0:0:0:0:0:0:0:1</td><td>::1</td><td>Loopback (p60)</td></tr>\n<tr><td>0:0:0:0:0:0:0:0</td><td>::</td><td>No especificada (p60)</td></tr>\n</tbody></table></div>\n<h4>Cómo verificar si una dirección está bien escrita</h4>\n<p>Todo sale de las reglas de la p59:</p>\n<ol>\n<li>Cada bloque son 16 bits en hexadecimal: entre 1 y 4 dígitos, sólo 0–9 y A–F.</li>\n<li>Sin :: tiene que haber exactamente 8 bloques.</li>\n<li>El :: aparece una sola vez como máximo. Si aparece, los bloques escritos tienen que ser 7 o menos, y el :: vale por los que faltan hasta 8.</li>\n<li>Para expandirla: se rellena cada bloque con ceros a la izquierda hasta 4 dígitos y se reemplaza el :: por la cantidad de bloques 0000 que falten.</li>\n</ol>\n<p>Además de la sintaxis, hay que mirar <b>a qué tipo pertenece</b> por su comienzo: FF = multicast (FF00::/8), FE80 = link-local, FD = unicast local única (FD00::/8), 2 o 3 = unicast global (2000::/3). Son las secciones siguientes.</p>\n<div class=\"ej\"><b>Ejemplo</b><p>Expandir <code>E3D7::51F4:C8:C0A8:6420</code>: tiene 5 bloques escritos (E3D7, 51F4, C8, C0A8, 6420), así que el :: vale por 3. Queda <code>E3D7:0000:0000:0000:51F4:00C8:C0A8:6420</code>. Sintácticamente está bien escrita.</p></div>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>MOD 5c: \"Cuál de estas direcciones IPv6 es incorrecta y por qué: <code>FF01::1</code> · <code>2001:404:1:1000::EF0:BC00</code> · <code>E3D7::51F4:C8:C0A8:6420</code>\". Las tres pasan la sintaxis. <code>FF01::1</code> es ejemplo textual de la p59 y es multicast (FF00::/8). <code>2001:404:1:1000::EF0:BC00</code> tiene 6 bloques más un :: que vale por 2; empieza con 2, así que es unicast global (2000::/3). Cuidado: no es Teredo, porque el prefijo Teredo 2001::/32 es 2001:<b>0000</b> y esta dirección sigue con 0404. <code>E3D7::51F4:C8:C0A8:6420</code> está bien escrita, pero empieza con E: no cae en ningún tipo de la cátedra (global 2/3, ULA FD, link-local FE80, multicast FF). Hay dos lecturas defendibles, y el enunciado (“cuál, <i>si alguna</i>, es incorrecta”) admite las dos: <b>por formato, ninguna es incorrecta</b>; <b>por tipo de dirección, la única que no corresponde a ningún prefijo de la cátedra es <code>E3D7::…</code></b>. En el examen escribí las dos: primero que las tres respetan las reglas de la p59, después que la tercera no cae en ningún tipo. <b>Esta respuesta es inferencia nuestra, no viene en el material</b>; en el examen justificala con los prefijos de las p60–63 y dejá dicho que la sintaxis es válida.</p></div>"
  },
  {
   "id": "m4-s18",
   "titulo": "Direcciones IPv6 especiales",
   "estrellas": 3,
   "pags": "p60, p67",
   "html": "<p>Algunas direcciones no identifican a un equipo de la red sino que cumplen una función fija: \"todavía no tengo dirección\", \"yo mismo\", \"todos los de este grupo\". IPv4 también las tiene, y la cátedra las presenta como tabla de equivalencias. Fue pregunta de desarrollo en P25-T2 D5.</p>\n<h4>Tabla de la p60 (textual)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Tipo de dirección</th><th>Dirección IPv4</th><th>Dirección IPv6</th></tr></thead><tbody>\n<tr><td><b>No especificada</b></td><td>0.0.0.0</td><td><code>::</code></td></tr>\n<tr><td><b>Loopback</b></td><td>127.0.0.1</td><td><code>::1</code></td></tr>\n<tr><td><b>Autoconfigurada</b></td><td>169.254.0.0/16</td><td><code>FE80::/64</code></td></tr>\n<tr><td><b>Broadcast</b></td><td>255.255.255.255</td><td>Uses multicasts instead (usa multicast en su lugar)</td></tr>\n<tr><td><b>Multicast</b></td><td>224.0.0.0/4</td><td><code>FF00::/8</code></td></tr>\n</tbody></table></div>\n<h4>Para qué sirve cada una</h4>\n<ul>\n<li><b>No especificada (::)</b>: los 128 bits en cero (p59: 0:0:0:0:0:0:0:0 = ::). Representa la ausencia de dirección.</li>\n<li><b>Loopback (::1)</b>: la propia máquina, como 127.0.0.1. En la tabla de prefijos de la p67, <code>::1/128</code> figura como \"IPv6 loopback\" con la precedencia más alta (50).</li>\n<li><b>Autoconfigurada (FE80::/64)</b>: la que cada host se genera solo, sin servidor, como APIPA (169.254.0.0/16) en IPv4. Es la <b>link-local</b> de la p63.</li>\n<li><b>Broadcast</b>: <b>no existe en IPv6</b>; en su lugar se usa multicast. Por eso ARP se reemplaza por Neighbor Solicitation multicast (p57), y por eso la link-local \"en algunas ocasiones es usada en lugar del broadcast\" (p63).</li>\n<li><b>Multicast (FF00::/8)</b>: un paquete para un grupo de interfaces. Toda dirección que empieza con FF es multicast; el ejemplo de la cátedra es <code>FF01::1</code> (p59).</li>\n</ul>\n<div class=\"agregado\"><b>Agregado</b><p>La no especificada la usa un host como dirección de origen mientras todavía no tiene una asignada (por ejemplo, durante la autoconfiguración). En <code>FF01::1</code>, el \"01\" indica alcance de la propia interfaz y el \"::1\" el grupo \"todos los nodos\".</p></div>\n<h4>Otros prefijos especiales que aparecen en la p67</h4>\n<p>La tabla de coexistencia suma prefijos con función fija: <code>::ffff:0:0/96</code> (IPv4 compatible address), <code>2002::/16</code> (6to4), <code>2001::/32</code> (Teredo), <code>FC00::/7</code> (Unique local) y tres marcados como obsoletos: <code>::/96</code> (IPv4 compatible address), <code>fec0::/10</code> (Site local) y <code>3ffe::/16</code> (6Bone). Se desarrollan en la sección de coexistencia.</p>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>P25-T2 D5 pide \"Unicast Global y Direcciones Especiales: describa a cada una, diga para qué se usan, exprese un ejemplo\". Para las especiales, la respuesta completa es la tabla de cinco filas con su equivalente IPv4, el uso de cada una y un ejemplo (::1 = la propia máquina, FF01::1 = multicast). Distractores esperables: \"el broadcast de IPv6 es FF00::/8\" (falso: FF00::/8 es multicast, broadcast no hay); \"la loopback es ::\" (falso: :: es la no especificada); \"la autoconfigurada es FD00::/8\" (falso: eso es unicast local única).</p></div>"
  },
  {
   "id": "m4-s19",
   "titulo": "Dirección Unicast Global",
   "estrellas": 3,
   "pags": "p61",
   "html": "<p>Un equipo que tiene que ser alcanzable desde Internet necesita una dirección única en el mundo y ruteable, asignada en forma jerárquica para que los routers puedan agrupar rutas. En IPv6 esa es la unicast global: el equivalente a una IP pública de IPv4 (p9), pero con lugar reservado para que la organización arme sus subredes.</p>\n<div class=\"def\"><b>Dirección Unicast Global</b><p>1- Son direcciones ruteables en IPv6. 2- Reservan 16 bit para subneting interno. 3- Comienzan con 2 o con 3 (2000::/3).</p><span class=\"src\">M4 p61</span></div>\n<h4>Estructura de bits (p61)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Bits</th><th>Campo</th><th>Quién lo define</th></tr></thead><tbody>\n<tr><td>3</td><td><code>001</code></td><td>Prefix managed by IANA</td></tr>\n<tr><td>45</td><td>Global Routing Prefix</td><td>Prefix assigned to top-level ISPs</td></tr>\n<tr><td>16</td><td>Subnet ID</td><td>Subnet bits for organizations</td></tr>\n<tr><td>64</td><td>Interface ID</td><td>Client interface ID</td></tr>\n</tbody></table></div>\n<p>3 + 45 = <b>48 bits</b> de prefijo que vienen de afuera (IANA → ISP); 16 de subred que maneja la organización; 64 de interfaz. Total 128.</p>\n<p><b>Por qué empiezan con 2 o con 3</b>: los primeros 3 bits son 001, y el primer dígito hexadecimal son 4 bits: 001<b>0</b> = 2 o 001<b>1</b> = 3. De ahí el prefijo 2000::/3.</p>\n<div class=\"ej\"><b>Ejemplo</b><p>La dirección de la p58, <code>2001:DB8:0:2F3B:2AA:FF:FE28:9C5A</code>, expandida es 2001:0DB8:0000 | 2F3B | 02AA:00FF:FE28:9C5A. Los primeros 48 bits (<code>2001:0DB8:0000</code>) son el prefijo global, que arranca con 001; <code>2F3B</code> es el Subnet ID de la organización; <code>02AA:00FF:FE28:9C5A</code> es el Interface ID. En el TP4 se arman las redes <code>2001:db8:0:1::/64</code> y <code>2001:db8:0:2::/64</code>: mismo prefijo de 48 bits, Subnet ID 1 y 2. El ISATAP público de la p69 (<code>2001:db8::200:5EFE:131.107.137.133</code>) también es unicast global.</p></div>\n<div class=\"agregado\"><b>Agregado</b><p>El bloque <code>2001:DB8::/32</code> está reservado para documentación y ejemplos. Por eso lo usan la cátedra y el TP4: tiene la forma de una global pero no se rutea en Internet real.</p></div>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>P25-T2 D5 (con las especiales). La respuesta completa: las tres características textuales, la estructura 3+45+16+64 con quién asigna cada parte, el uso (identificar equipos alcanzables desde Internet, como una IP pública) y un ejemplo desarmado en campos. Mutaciones esperables: \"reservan 16 bits para el Interface ID\" (el Interface ID tiene 64; los 16 son de subred); \"el Subnet ID lo asigna IANA\" (lo define la organización); \"comienzan con FD\" (eso es ULA); \"todas las 2001: son Teredo\" (sólo 2001:0000::/32).</p></div>"
  },
  {
   "id": "m4-s20",
   "titulo": "Direcciones Unicast Local Única (ULA)",
   "estrellas": 3,
   "pags": "p62, p67",
   "html": "<p>Una organización necesita direccionar su red interna, con subredes, sin depender del ISP y sin que esas direcciones salgan a Internet, igual que hace con 10.0.0.0/8 o 192.168.0.0/16 en IPv4. Si dos empresas usan el mismo rango privado y después se fusionan, chocan. La ULA resuelve las dos cosas: es privada y lleva un ID de organización aleatorio que hace muy improbable que dos organizaciones coincidan.</p>\n<div class=\"def\"><b>Direcciones Unicast Local Única</b><p>1 - Son equivalentes a las direcciones IP privadas. 2 - Requieren un ID de Organización para ser generadas en forma aleatoria. 3 - Utilizan 16 bit para subdireccionamiento interno.</p><span class=\"src\">M4 p62</span></div>\n<h4>Estructura de bits (p62)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Bits</th><th>Campo</th></tr></thead><tbody>\n<tr><td>8</td><td><code>11111101</code> → prefijo <b>FD00::/8</b></td></tr>\n<tr><td>40</td><td>Organization ID (aleatorio)</td></tr>\n<tr><td>16</td><td>Subnet ID</td></tr>\n<tr><td>64</td><td>Interface ID</td></tr>\n</tbody></table></div>\n<p>8 + 40 + 16 + 64 = 128. Comparada con la global, los primeros 48 bits no vienen de IANA ni del ISP: son FD + 40 bits que genera la propia organización. Los 16 de subred y los 64 de interfaz son iguales en las dos.</p>\n<p>En la tabla de prefijos de la p67 la cátedra la lista como <code>FC00::/7</code>, \"Unique local\", precedencia 3, label 13.</p>\n<div class=\"agregado\"><b>Agregado</b><p>FC00::/7 es el bloque completo (los 7 bits 1111110). El bit 8 indica si el ID se generó localmente; con ese bit en 1 queda FD, y FD00::/8 es el que se usa en la práctica. Por eso las dos diapositivas no se contradicen. Que el Organization ID sea aleatorio es lo que evita los choques cuando se interconectan dos redes privadas.</p></div>\n<div class=\"ej\"><b>Ejemplo</b><p>De la cátedra: la dirección ISATAP privada de la p69, <code>FD00::0:5EFE:192.168.137.133</code>, empieza con FD. Armado según la estructura: una empresa que generó al azar el Organization ID <code>3A:91C2:7B04</code> (40 bits) usa el prefijo <code>FD3A:91C2:7B04::/48</code>; su subred 1 es <code>FD3A:91C2:7B04:0001::/64</code>, y un servidor de esa subred puede ser <code>FD3A:91C2:7B04:1::10</code>. Se rutea entre las subredes de la empresa, pero no hacia Internet.</p></div>"
  },
  {
   "id": "m4-s21",
   "titulo": "Direcciones Unicast Link-Local y comparación de los tres tipos unicast",
   "estrellas": 3,
   "pags": "p63",
   "html": "<p>Antes de tener cualquier otra dirección, y aunque no haya router ni servidor DHCP, un host IPv6 necesita hablar con sus vecinos del mismo enlace: para descubrir routers, resolver direcciones (que en IPv6 ya no usa broadcast) y autoconfigurarse. Para eso cada host se genera solo una link-local.</p>\n<div class=\"def\"><b>Direcciones Unicast Link-Local</b><p>1 - Son generadas automáticamente por todos los host IPv6. 2 - Son similares a las direcciones IPv4 generadas por el protocolo APIPA. 3 - En algunas ocasiones son usadas en lugar del broadcast. 4 - Incluye el Id de Zona que identifica la interface.</p><span class=\"src\">M4 p63</span></div>\n<p>Ejemplos de la diapositiva: <code>fe80::2b0:d0ff:fee9:4143%3</code> y <code>fe80::94bd:21cf:4080:e612%2</code>. En la p64 aparece otra: <code>fe80::d593:e1e:e612:53e4%10</code>. Lo que va después del <b>%</b> (3, 2, 10) es el <b>Id de Zona</b>, que identifica la interfaz. Hace falta porque todas las placas tienen una link-local que empieza igual (fe80::), y el sistema necesita saber por cuál de ellas mandar el paquete.</p>\n<h4>Estructura de bits (p63)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Bits</th><th>Campo</th></tr></thead><tbody>\n<tr><td>10</td><td><code>1111 1110 10</code> (rotulado \"FE80::/8\")</td></tr>\n<tr><td>54</td><td><code>000…000</code> (todo ceros)</td></tr>\n<tr><td>64</td><td>Interface ID</td></tr>\n</tbody></table></div>\n<div class=\"agregado\"><b>Agregado</b><p>La diapositiva rotula \"FE80::/8\" debajo de una llave de 10 bits, y la p60 dice \"FE80::/64\". El prefijo formal es <b>FE80::/10</b>, porque los bits fijos son 10. Como los 54 siguientes son siempre cero, en la práctica toda link-local empieza con fe80:0000:0000:0000, es decir FE80::/64, que es lo que pone la p60. En el examen citá la estructura 10 + 54 + 64 y aclará el prefijo. Una link-local no se rutea: sólo sirve dentro del enlace, porque no tiene Subnet ID (esos bits son cero).</p></div>\n<h4>Comparación de los tres tipos unicast</h4>\n<div class=\"tbl\"><table><thead><tr><th></th><th>Unicast Global (p61)</th><th>Unicast Local Única (p62)</th><th>Unicast Link-Local (p63)</th></tr></thead><tbody>\n<tr><td>Comienza con</td><td>2 o 3 (2000::/3)</td><td>FD (FD00::/8; FC00::/7 en p67)</td><td>FE80</td></tr>\n<tr><td>Estructura</td><td>3 (001) + 45 Global Routing Prefix + 16 Subnet ID + 64 Interface ID</td><td>8 (11111101) + 40 Organization ID + 16 Subnet ID + 64 Interface ID</td><td>10 (1111111010) + 54 ceros + 64 Interface ID</td></tr>\n<tr><td>Equivale en IPv4 a</td><td>IP pública</td><td>IP privada</td><td>APIPA (169.254.0.0/16)</td></tr>\n<tr><td>Quién la genera</td><td>IANA → ISP → la organización arma las subredes</td><td>La organización, con un ID aleatorio</td><td>Cada host, automáticamente</td></tr>\n<tr><td>Subredes</td><td>Sí, 16 bits</td><td>Sí, 16 bits</td><td>No (54 ceros)</td></tr>\n<tr><td>Alcance</td><td>Internet (ruteable)</td><td>Dentro de la organización, no en Internet</td><td>Sólo el enlace local</td></tr>\n<tr><td>Dato propio</td><td>Prefijo jerárquico asignado</td><td>ID de organización aleatorio</td><td>Id de Zona (%n)</td></tr>\n</tbody></table></div>\n<p>Las tres terminan en un <b>Interface ID de 64 bits</b>. Lo que cambia es el prefijo.</p>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>P25-T1 D5 y R24-T2 D3: describir ULA y link-local, para qué se usa cada una, un ejemplo de cada una y la diferencia. La diferencia que esperan: la ULA es una <b>privada de la organización</b>, con ID aleatorio y 16 bits de subred, que se rutea dentro de la empresa; la link-local la genera <b>sola cada host</b>, como APIPA, vale sólo en el enlace, no tiene subred y lleva Id de Zona. Errores que anulan la respuesta: confundir FD con FE80; decir que la ULA se autogenera en cada host (eso es la link-local); confundir la link-local con la <code>fec0::/10</code> Site local, que la p67 marca como obsoleta.</p></div>"
  },
  {
   "id": "m4-s22",
   "titulo": "Autoconfiguración de direcciones IPv6",
   "estrellas": 1,
   "pags": "p64",
   "html": "<p>Con 128 bits, configurar direcciones a mano es todavía menos práctico que en IPv4. IPv6 permite que el host arme solo su dirección a partir de lo que le anuncia el router (stateless) o la pida a un servidor DHCPv6 (stateful). Son los dos modos que la p56 menciona como beneficio: \"Configuración de direcciones Stateless y Statefull\".</p>\n<div class=\"def\"><b>Autoconfiguración de direcciones IPv6</b><p>La autoconfiguración de direcciones IPv6 es un proceso de 6 pasos.</p><span class=\"src\">M4 p64</span></div>\n<p>El gráfico muestra un <b>IPv6 Client</b> que intercambia mensajes con un <b>IPv6 Router</b> y con un <b>IPv6 DHCP Server</b>. Del lado del cliente quedan, en orden: <code>fe80::d593:e1e:e612:53e4%10</code> (su link-local), \"Router configuration information\", \"Additional router prefixes\" y \"DHCPv6 information received\".</p>\n<p>Lectura del gráfico: primero el cliente se genera la link-local; con ella habla con el router, que le pasa información de configuración y prefijos; si hace falta, recibe datos adicionales por DHCPv6.</p>\n<div class=\"agregado\"><b>Agregado</b><p>La diapositiva dice \"6 pasos\" pero no los enumera. En forma resumida: el host genera su link-local (FE80 + Interface ID), verifica que nadie más la use en el enlace, envía un Router Solicitation, recibe el Router Advertisement con el prefijo (por ejemplo 2001:db8:0:1::/64), forma con ese prefijo su dirección global y, si el anuncio lo indica, consulta DHCPv6. Es lo que hace el TP4 cuando habilita \"router advertisements\" en el router y el cliente obtiene una dirección en 2001:db8:0:1::/64 \"a través de stateless configuration\". Recordá que en IPv6 el Router Solicitation / Router Advertisement es obligatorio (p57).</p></div>"
  },
  {
   "id": "m4-s23",
   "titulo": "Coexistencia IPv4/IPv6: tipos de nodos, doble capa y tabla de prefijos",
   "estrellas": 2,
   "pags": "p65–67",
   "html": "<p>No hay un día en que todo Internet pasa a IPv6: durante años conviven equipos y redes que hablan sólo IPv4, sólo IPv6 o los dos. Hace falta clasificar los nodos y tener mecanismos para que se entiendan: la doble capa IP en el propio equipo y el tunneling para cruzar redes del otro protocolo.</p>\n<h4>Tipos de nodos (p65)</h4>\n<p>El gráfico muestra una <b>IPv4 Network</b> y una <b>IPv6 Network</b> unidas por un router, con tres tipos de nodo:</p>\n<div class=\"tbl\"><table><thead><tr><th>Nodo</th><th>Qué habla</th><th>Dónde aparece</th></tr></thead><tbody>\n<tr><td><b>IPv4-Only Node</b></td><td>Sólo IPv4</td><td>En la red IPv4</td></tr>\n<tr><td><b>IPv4/IPv6 Node</b></td><td>Los dos protocolos (doble capa)</td><td>En la red IPv4, y puede hablar IPv6</td></tr>\n<tr><td><b>IPv6-Only Node</b></td><td>Sólo IPv6</td><td>En la red IPv6</td></tr>\n</tbody></table></div>\n<p>En la p70 los routers 6to4 y los hosts aparecen rotulados \"IPv6/IPv4\": son nodos de doble capa.</p>\n<h4>Doble capa IP (p66)</h4>\n<div class=\"def\"><b>Coexistencia en Windows Server 2012</b><p>Windows Server 2012 usa una doble Arquitectura de Capa IP para soportar IPv4 e IPv6, en un único stack del protocolo. Host (A) es el registro de recursos para IPv4. Host (AAAA) es el registro de recursos para IPv6. Recursos para punteros de búsquedas inversas (PTR) tanto en IPv4 e IPv6.</p><span class=\"src\">M4 p66</span></div>\n<p>Puntos finos: es <b>un único stack</b> con las dos capas IP, no dos stacks separados. En DNS un mismo nombre puede tener registro A y registro AAAA, y la búsqueda inversa usa PTR en los dos casos.</p>\n<h4>Tabla de prefijos (p67)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Prefix</th><th>Precedence</th><th>Label</th><th>Description</th></tr></thead><tbody>\n<tr><td>::1/128</td><td>50</td><td>0</td><td>IPv6 loopback</td></tr>\n<tr><td>::/0</td><td>40</td><td>1</td><td>Default gateway</td></tr>\n<tr><td>::ffff:0:0/96</td><td>10</td><td>4</td><td>IPv4 compatible address</td></tr>\n<tr><td>2002::/16</td><td>7</td><td>2</td><td>6to4</td></tr>\n<tr><td>2001::/32</td><td>5</td><td>5</td><td>Teredo</td></tr>\n<tr><td>FC00::/7</td><td>3</td><td>13</td><td>Unique local</td></tr>\n<tr><td>::/96</td><td>1</td><td>3</td><td>IPv4 compatible address (depreciated)</td></tr>\n<tr><td>fec0::/10</td><td>1</td><td>11</td><td>Site local (depreciated)</td></tr>\n<tr><td>3ffe::/16</td><td>1</td><td>12</td><td>6Bone (depreciated)</td></tr>\n</tbody></table></div>\n<p>Qué sacar de la tabla: <b>2002::/16 = 6to4</b> y <b>2001::/32 = Teredo</b> (las dos tecnologías de transición tienen prefijo propio); FC00::/7 = Unique local; tres prefijos están marcados como obsoletos (\"depreciated\"). La precedencia más alta es la de la loopback (50) y la más baja, 1, la de los obsoletos.</p>\n<div class=\"agregado\"><b>Agregado</b><p>Es la tabla de políticas de prefijos que usa Windows para elegir qué dirección de origen y destino usar cuando un nombre tiene varias (por ejemplo A y AAAA): a mayor precedencia, más preferida. Con los valores por defecto, IPv6 nativo (::/0, 40) se prefiere a IPv4 (::ffff:0:0/96, 10), y los túneles 6to4 y Teredo quedan por debajo de IPv4. A <code>::ffff:0:0/96</code> normalmente se la llama dirección IPv4 \"mapeada\" (la cátedra la rotula \"compatible\"), y \"depreciated\" debe leerse \"deprecated\", obsoleto.</p></div>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>MOD 5a: \"Mecanismos de convivencia IPv4-IPv6 y tipos de nodos\". Respuesta: los tres tipos de nodo (IPv4-Only, IPv4/IPv6, IPv6-Only) y los mecanismos, que son la <b>doble capa IP</b> (un único stack con IPv4 e IPv6, registros A/AAAA/PTR) y el <b>tunneling IPv6 sobre IPv4</b>, con sus tecnologías de transición ISATAP, 6to4 y Teredo (sección siguiente). Distractores esperables: \"dos stacks separados\"; \"el registro A sirve para los dos protocolos\"; intercambiar los prefijos de 6to4 y Teredo.</p></div>"
  },
  {
   "id": "m4-s24",
   "titulo": "Tunneling IPv6 sobre IPv4 y tecnologías de transición: ISATAP, 6to4 y Teredo",
   "estrellas": 2,
   "pags": "p68–71",
   "html": "<p>Dos islas IPv6 separadas por una red que sólo entiende IPv4 (la intranet vieja o Internet) no se pueden hablar directamente. La solución es meter el paquete IPv6 adentro de uno IPv4 para cruzar, y sacarlo del otro lado. Cada tecnología de transición resuelve un caso distinto: dentro de la intranet, entre sitios por Internet y a través de NAT.</p>\n<h4>Tunneling IPv6 sobre IPv4 (p68)</h4>\n<div class=\"def\"><b>Tunneling IPv6 sobre IPv4</b><p>La tunelización IPv6 sobre IPv4 permite que host IPv6 se comuniquen a través de una red IPv4.</p><span class=\"src\">M4 p68</span></div>\n<p>Encapsulamiento: el <b>IPv6 Packet</b> (IPv6 header | Extension headers | Upper layer protocol data unit) se mete entero dentro de un <b>IPv4 Packet</b> al que se le antepone un <b>IPv4 header</b>. Los routers IPv4 del camino sólo ven el encabezado IPv4.</p>\n<h4>ISATAP (p69)</h4>\n<ul>\n<li>Permite comunicaciones IPv6 sobre una <b>intranet</b> IPv4.</li>\n<li>Puede ser habilitada configurando un <b>registro host ISATAP</b>.</li>\n<li>Conecta todos los nodos a una <b>única red IPv6</b>.</li>\n<li>Usa la dirección IPv4 como parte de la dirección IPv6.</li>\n</ul>\n<p>Ejemplos: Dirección Privada <code>FD00::0:5EFE:192.168.137.133</code>; Dirección Pública <code>2001:db8::200:5EFE:131.107.137.133</code>. El gráfico muestra <b>ISATAP Hosts</b> en una <b>IPv4-only intranet</b>, un <b>ISATAP Router</b> y del otro lado una <b>IPv6-capable network</b>.</p>\n<p>Cómo leer la dirección: un prefijo IPv6 de 64 bits (FD00:: o 2001:db8::), luego <code>0:5EFE</code> o <code>200:5EFE</code>, y al final la IPv4 del host escrita en decimal. Por eso \"usa la dirección IPv4 como parte de la dirección IPv6\".</p>\n<p>En el TP4: se crea en el DNS un registro A llamado ISATAP que apunta a la IPv4 del router (\"Los clientes ISATAP resuelven este nombre para encontrar al router ISATAP\"), se quita \"isatap\" de <code>GlobalQueryBlockList</code> en <code>HKEY_LOCAL_MACHINE\\SYSTEM\\CurrentControlSet\\Services\\DNS\\Parameters</code>, el router se configura con <code>Set-NetIsatapConfiguration -Router xxx.xxx.xxx.xxx</code> y el cliente con <code>Set-NetIsatapConfiguration -State Enabled</code>. Su dirección queda en 2001:db8:0:2::/64 e \"incluye la dirección IPv4 de dicho server\".</p>\n<div class=\"agregado\"><b>Agregado</b><p>El identificador de interfaz ISATAP es <code>0:5EFE:w.x.y.z</code> cuando la IPv4 es privada y <code>200:5EFE:w.x.y.z</code> cuando es pública. Coincide con los dos ejemplos de la diapositiva (192.168… privada, 131.107… pública).</p></div>\n<h4>6to4 (p70)</h4>\n<ul>\n<li>Permite conectividad IPv6 sobre una <b>internet</b> IPv4.</li>\n<li>Trabaja <b>sitio a sitio o host a sitio</b>.</li>\n<li><b>No se puede implementar junto con NAT</b>.</li>\n<li>Usa el siguiente formato de dirección de red: <code>2002:WWXX:YYZZ:Subnet_ID::/64</code>.</li>\n</ul>\n<p>El gráfico: dos <b>6to4 router</b> (IPv6/IPv4) unidos por <b>IPv4 Internet</b>, cada uno con su red de hosts IPv6/IPv4. El prefijo 2002::/16 es el de 6to4 en la tabla de la p67.</p>\n<div class=\"agregado\"><b>Agregado</b><p>WWXX:YYZZ es la dirección IPv4 <b>pública</b> del router 6to4 escrita en hexadecimal. Por eso no funciona con NAT: el router necesita una IPv4 pública propia para formar el prefijo. Ejemplo: con IPv4 pública 131.107.0.1 (131 = 83, 107 = 6B, 0 = 00, 1 = 01) el sitio recibe <code>2002:836B:0001::/48</code>, y su subred 1 es <code>2002:836B:1:1::/64</code>.</p></div>\n<h4>Teredo (p71)</h4>\n<ul>\n<li>Permite conectividad IPv6 sobre una internet IPv4 <b>a través de NAT</b>.</li>\n<li>Necesita de un <b>servidor Teredo</b> para iniciar la comunicación.</li>\n<li>Puede ser configurado con el cmdlet <code>Set-NetTeredoConfiguration</code>.</li>\n</ul>\n<p>Windows Server 201[2] (el texto está cortado en la diapositiva):</p>\n<ul>\n<li>Puede ser configurado como <b>cliente, servidor o servidor de reenvío</b> Teredo.</li>\n<li><b>Por defecto es un cliente Teredo</b>.</li>\n<li>Debe ser un cliente <b>\"enterprise\"</b> en redes configuradas con dominio.</li>\n</ul>\n<p>El gráfico: un <b>Teredo client</b> detrás de <b>NAT</b>, otro host detrás de otro NAT, la <b>IPv4 Internet</b> en el medio y un <b>Teredo server</b>. El prefijo Teredo es 2001::/32 (p67).</p>\n<h4>Comparación</h4>\n<div class=\"tbl\"><table><thead><tr><th></th><th>ISATAP</th><th>6to4</th><th>Teredo</th></tr></thead><tbody>\n<tr><td>Cruza</td><td>Una intranet IPv4</td><td>Una internet IPv4</td><td>Una internet IPv4 a través de NAT</td></tr>\n<tr><td>NAT</td><td>(no aplica: es interno)</td><td>No se puede implementar con NAT</td><td>Funciona a través de NAT</td></tr>\n<tr><td>Modalidad / topología</td><td>Conecta todos los nodos a una única red IPv6</td><td>Sitio a sitio o host a sitio</td><td>Cliente, servidor o servidor de reenvío</td></tr>\n<tr><td>Qué necesita</td><td>Registro host ISATAP (y router ISATAP)</td><td>Router 6to4 (IPv6/IPv4)</td><td>Servidor Teredo para iniciar</td></tr>\n<tr><td>Formato / prefijo</td><td>prefijo::0:5EFE:IPv4 o ::200:5EFE:IPv4</td><td>2002:WWXX:YYZZ:Subnet_ID::/64 (2002::/16)</td><td>2001::/32</td></tr>\n<tr><td>Configuración que cita el material</td><td>Set-NetIsatapConfiguration (TP4)</td><td>—</td><td>Set-NetTeredoConfiguration (p71)</td></tr>\n</tbody></table></div>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>MOD 5b (\"Cómo funciona ISATAP y 6to4\") y R24-T1 D3b (\"Explique el mecanismo de coexistencia IPv4 a IPv6: 6to4\"). Para cada una, decí qué permite, dónde trabaja, qué restricción tiene, qué formato de dirección usa y un ejemplo. La pareja que más se confunde: <b>6to4 no funciona con NAT y Teredo sí</b>. Otra: ISATAP es para la <b>intranet</b> y 6to4 para <b>internet</b>. Y la del prefijo: 2002 es 6to4, 2001::/32 es Teredo.</p></div>"
  }
 ],
 "conexiones": "<ul><li><b>Con M2 (AD DS):</b> DNS sirve para \"ubicar controladores de dominios y servidores de catálogo globales\" (p37). El asistente de instalación de AD DS es uno de los dos métodos para instalar DNS (p48). Las zonas integradas en AD guardan los datos en AD DS y usan su replicación multimaster (p51). La autorización de DHCP registra el servidor en el dominio de AD (p23).</li><li><b>Con M3 (objetos y delegación):</b> la delegación de DHCP se hace con grupos, DHCP Administrators y DHCP Users (p32), con la misma lógica de delegar mediante grupos. Las zonas integradas en AD permiten delegar zonas, dominios y registros (p51).</li><li><b>Con M6 (GPO):</b> LLMNR \"puede ser controlado a través de políticas de grupo\" (p40).</li><li><b>Con M7 (acceso a la red):</b> NAP figura en la p30 como medida contra clientes DHCP no autorizados; en el M7 tiene diapositiva propia.</li><li><b>Con el práctico:</b> el TP3 arma el scope \"Oficina Salta\" (rango, exclusiones, router y reserva para la laptop de un gerente). El TP4 arma redes IPv6 globales 2001:db8:0:1::/64 y 2001:db8:0:2::/64, configura stateless con router advertisements y monta ISATAP (registro A en el DNS, GlobalQueryBlockList, <code>Set-NetIsatapConfiguration</code>). Es la práctica de las p61, p64 y p69.</li><li><b>Dentro de la unidad:</b> pública/privada/APIPA de IPv4 (p9, p60) ↔ global/ULA/link-local de IPv6 (p61–63). Registros A/AAAA/PTR (p38, p57, p66). Lo que IPv6 reemplaza de IPv4: broadcast → multicast, ARP → Neighbor Solicitation (p3, p57, p60).</li></ul>",
 "fidelidad": {
  "fuentes": "aaso_mod_4_2026.pdf, diapositivas p1–72 (incluida la sección rotulada \"Módulo 5: Conceptos de IPv6\", p54–71, tratada como parte del M4). Renderizadas y transcriptas desde imagen las 45 diapositivas sin texto: p3, p4, p6, p7, p8, p10, p11, p13, p20, p21, p22, p23, p24, p25, p26, p29, p32, p33, p36, p39, p41, p43, p44, p45, p46, p47, p48, p49, p50, p51, p52, p55, p57, p58, p60, p61, p62, p63, p64, p65, p67, p68, p69, p70, p71 (más la imagen que acompaña al texto de p9). Ejemplos y procedimientos de práctica tomados del TP3 (scope Oficina Salta, reserva, autorización, 2 grupos de seguridad) y del TP4 (redes 2001:db8:0:1::/64 y 0:2::/64, stateless, ISATAP). Calibración: 02-patron-evaluacion.md (P25-T1 D3 y D5, P25-T2 D5, R24-T1 D3, R24-T2 D3, MOD 5). Ampliación para el recuperatorio (dic. 2026): corrección del Primer Parcial por el profesor (consulta 1: preguntas de DHCP y de registros DNS) y consulta general (consulta 2, #14 agente de reenvío DHCP); diapositiva p22 re-renderizada para contrastar el último tramo del agente de reenvío. Sin nombres de alumnos ni de personas.",
  "agregado": "Marcado con caja agregado: funciones de los protocolos de aplicación (s1); fin de la clase E (s3); hosts útiles por subred y la caja de supernetting, que no está en el material 2026 (s4); forma correcta de Set-DNSClientServerAddresses → Set-DnsClientServerAddress (p14) y de GetNetIPAddress → Get-NetIPAddress (p16) (s5); DORA y la corrección DHCPPACK → DHCPACK (s6); opción 82 y uso del relay entre subredes (s7); precedencia entre niveles de opciones y clases (s8); %SystemRoot% y j50.chk (s9); 802.1X y DHPC (s10); qué guarda cada tipo de registro DNS (s12); corrección de 4,294,467,295 → 2^32 = 4.294.967.296 y significado de la fila 576/1280 bytes = MTU mínima (s16); alcance de FF01::1 y uso de la no especificada (s18); 2001:DB8::/32 reservado para documentación (s19); relación FC00::/7 – FD00::/8 y un ejemplo de ULA armado (s20); prefijo formal FE80::/10 frente a los rótulos \"FE80::/8\" (p63) y \"FE80::/64\" (p60) (s21); los pasos de la autoconfiguración, que la p64 dice que son 6 pero no enumera (s22); lectura de la tabla de precedencias y \"depreciated\" = deprecated (s23); identificador ISATAP 0:5EFE/200:5EFE y cálculo de WWXX:YYZZ en 6to4 con ejemplo (s24). Inferencia propia, marcada en la caja trampa de s17: cuál de las tres direcciones de MOD 5c es la incorrecta (E3D7::…, por el prefijo y no por la sintaxis). La cátedra no publica la respuesta. En la sección m4-sp: las opciones de la pregunta de registros DNS están reconstruidas a partir del comentario del profesor (la grabación no las lee completas), y la opción de DHCP \"encriptando…\" está cortada en la grabación. Marcado como agregado: cuatro contradicciones o matices (PTR descripto como \"te doy el nombre y quiero la IP\"; qué devuelven en realidad SOA, NS y MX; último tramo del agente de reenvío broadcast según el profesor y UNICAST según la p22, con lo que dice el RFC 2131; autorización de DHCP sólo en entornos con AD). Las 30 preguntas m4-r01 a m4-r30 se basan en el material y en lo que el profesor dijo explícitamente; no evalúan esos puntos en conflicto.",
  "huecos": "Ninguna imagen ilegible. \"Instalar el rol de Servidor DHCP\" (sub-objetivo de p18) no tiene diapositiva propia: se desarrolló con el procedimiento del TP3 y se indica la fuente. La p64 dice que la autoconfiguración es un proceso de 6 pasos y no los enumera; los pasos van como agregado. En la p71 el texto está cortado (\"Windows Server 201\"). Se transcribe así y se entiende 2012. La p21 rotula \"DHCPPACK\" (se corrige en agregado)."
 },
 "auditoria": [
  {
   "tema": "Objetivo: Describir la suite del protocolo TCP/IP",
   "seccion": "m4-s1",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Describir el direccionamiento IPv4",
   "seccion": "m4-s3",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Describir el servicio DHCP",
   "seccion": "m4-s6",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Describir el servicio DNS",
   "seccion": "m4-s11",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Describir IPv6",
   "seccion": "m4-s16",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo DHCP: Instalar del Rol de Servidor DHCP (sin diapositiva propia; desarrollado desde TP3)",
   "seccion": "m4-s6",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo DHCP: Configurar los ámbitos de direcciones",
   "seccion": "m4-s8",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo DHCP: Administrar la base de datos de DHCP",
   "seccion": "m4-s9",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo DHCP: Asegurar y monitorear el rol del servidor DHCP",
   "seccion": "m4-s10",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo DNS: Describir el nombre de una computadora",
   "seccion": "m4-s11",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo DNS: Describir DNS",
   "seccion": "m4-s11",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo DNS: Describir las zonas y los registros",
   "seccion": "m4-s12",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo DNS: Describir cómo los nombres de internet son resueltos",
   "seccion": "m4-s13",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo DNS: Describir la resolución de nombres multicast",
   "seccion": "m4-s13",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo DNS: Describir cómo los clientes resuelven los nombres",
   "seccion": "m4-s13",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo DNS: Explicar cómo resolver problemas",
   "seccion": "m4-s13",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo IPv6: Describir las características y beneficios de IPv6",
   "seccion": "m4-s16",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo IPv6: Describir el direccionamiento de IPv6",
   "seccion": "m4-s17",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo IPv6: Describir la coexistencia de IPv6 e IPv4",
   "seccion": "m4-s23",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo IPv6: Describir las tecnologías de transición de IPv4 a IPv6",
   "seccion": "m4-s24",
   "estado": "cubierto"
  },
  {
   "tema": "Título p3–4: Suite de Protocolos TCP/IP",
   "seccion": "m4-s1",
   "estado": "cubierto"
  },
  {
   "tema": "Título p5: Protocolos de la Capa de Aplicación",
   "seccion": "m4-s1",
   "estado": "cubierto"
  },
  {
   "tema": "Título p6: Socket",
   "seccion": "m4-s2",
   "estado": "cubierto"
  },
  {
   "tema": "Título p7: Puertos Bien Conocidos",
   "seccion": "m4-s2",
   "estado": "cubierto"
  },
  {
   "tema": "Título p8: Direccionamiento IPv4",
   "seccion": "m4-s3",
   "estado": "cubierto"
  },
  {
   "tema": "Título p9: Direcciones IP Públicas y Privadas",
   "seccion": "m4-s3",
   "estado": "cubierto"
  },
  {
   "tema": "Título p10: Direcciones IP y su valor Binario",
   "seccion": "m4-s3",
   "estado": "cubierto"
  },
  {
   "tema": "Título p11: Implementación simple de IPv4",
   "seccion": "m4-s3",
   "estado": "cubierto"
  },
  {
   "tema": "Título p12: Subnetting en IPv4",
   "seccion": "m4-s4",
   "estado": "cubierto"
  },
  {
   "tema": "Título p13: Máscara de Red de Longitud Variable",
   "seccion": "m4-s4",
   "estado": "cubierto"
  },
  {
   "tema": "Título p14: Configurar Direcciones IPv4 con Comandos",
   "seccion": "m4-s5",
   "estado": "cubierto"
  },
  {
   "tema": "Título p15: Herramientas para Solucionar Problemas de Direccionamiento IPv4",
   "seccion": "m4-s5",
   "estado": "cubierto"
  },
  {
   "tema": "Título p16: Cmdlets para Direccionamiento IPv4",
   "seccion": "m4-s5",
   "estado": "cubierto"
  },
  {
   "tema": "Título p18: Implementar DHCP (objetivos)",
   "seccion": "m4-s6",
   "estado": "cubierto"
  },
  {
   "tema": "Título p19: Beneficios de DHCP",
   "seccion": "m4-s6",
   "estado": "cubierto"
  },
  {
   "tema": "Título p20: Entrega de Direcciones IP",
   "seccion": "m4-s6",
   "estado": "cubierto"
  },
  {
   "tema": "Título p21: Paquetes de Alquiler de Direcciones",
   "seccion": "m4-s6",
   "estado": "cubierto"
  },
  {
   "tema": "Título p22: Agente de Reenvío DHCP",
   "seccion": "m4-s7",
   "estado": "cubierto"
  },
  {
   "tema": "Título p23: Autorización Servidor DHCP",
   "seccion": "m4-s7",
   "estado": "cubierto"
  },
  {
   "tema": "Título p24: Ámbitos de direcciones IP",
   "seccion": "m4-s8",
   "estado": "cubierto"
  },
  {
   "tema": "Título p25: Reserva de Direcciones IP",
   "seccion": "m4-s8",
   "estado": "cubierto"
  },
  {
   "tema": "Título p26: Opciones de DHCP",
   "seccion": "m4-s8",
   "estado": "cubierto"
  },
  {
   "tema": "Título p27: Cómo se aplican las opciones de DHCP",
   "seccion": "m4-s8",
   "estado": "cubierto"
  },
  {
   "tema": "Título p28: Base de Datos DHCP",
   "seccion": "m4-s9",
   "estado": "cubierto"
  },
  {
   "tema": "Título p29: Backup de la Base de Datos de DHCP",
   "seccion": "m4-s9",
   "estado": "cubierto"
  },
  {
   "tema": "Título p30: Prevenir el alquiler de direcciones IP a computadores no autorizados",
   "seccion": "m4-s10",
   "estado": "cubierto"
  },
  {
   "tema": "Título p31: Prevenir de Alquilar Direcciones IP a cualquier servidor DHCP en la red",
   "seccion": "m4-s10",
   "estado": "cubierto"
  },
  {
   "tema": "Título p32: Delegar la Administración de DHCP",
   "seccion": "m4-s10",
   "estado": "cubierto"
  },
  {
   "tema": "Título p33: Estadísticas DHCP",
   "seccion": "m4-s10",
   "estado": "cubierto"
  },
  {
   "tema": "Título p35: Implementar Resolución de Nombres DNS (objetivos)",
   "seccion": "m4-s11",
   "estado": "cubierto"
  },
  {
   "tema": "Título p36: Tipos de Nombres de Computadora",
   "seccion": "m4-s11",
   "estado": "cubierto"
  },
  {
   "tema": "Título p37: Qué es DNS",
   "seccion": "m4-s11",
   "estado": "cubierto"
  },
  {
   "tema": "Título p38: Zonas DNS y Registros",
   "seccion": "m4-s12",
   "estado": "cubierto"
  },
  {
   "tema": "Título p39: Cómo son resueltos los nombres DNS",
   "seccion": "m4-s13",
   "estado": "cubierto"
  },
  {
   "tema": "Título p40: Resolución de nombres local Multicast",
   "seccion": "m4-s13",
   "estado": "cubierto"
  },
  {
   "tema": "Título p41: Cómo los clientes resuelven un nombre",
   "seccion": "m4-s13",
   "estado": "cubierto"
  },
  {
   "tema": "Título p42: Solucionar problemas de resolución de nombres",
   "seccion": "m4-s13",
   "estado": "cubierto"
  },
  {
   "tema": "Título p43: Instalar y Administrar DNS (Componentes de la Solución DNS)",
   "seccion": "m4-s14",
   "estado": "cubierto"
  },
  {
   "tema": "Título p44: Qué son los root hints",
   "seccion": "m4-s14",
   "estado": "cubierto"
  },
  {
   "tema": "Título p45: Qué son las consultas DNS",
   "seccion": "m4-s14",
   "estado": "cubierto"
  },
  {
   "tema": "Título p46: Qué es forwarding",
   "seccion": "m4-s14",
   "estado": "cubierto"
  },
  {
   "tema": "Título p47: Cómo trabaja el caché DNS",
   "seccion": "m4-s14",
   "estado": "cubierto"
  },
  {
   "tema": "Título p48: Cómo instalar el rol de Servidor DNS",
   "seccion": "m4-s15",
   "estado": "cubierto"
  },
  {
   "tema": "Título p49: Administrar Zonas DNS (tipos de zonas)",
   "seccion": "m4-s15",
   "estado": "cubierto"
  },
  {
   "tema": "Título p50: Actualizaciones Dinámicas DNS",
   "seccion": "m4-s15",
   "estado": "cubierto"
  },
  {
   "tema": "Título p51: Qué son las zonas integradas de Active Directory",
   "seccion": "m4-s15",
   "estado": "cubierto"
  },
  {
   "tema": "Título p52: Configuraciones Avanzadas del Servidor DNS",
   "seccion": "m4-s15",
   "estado": "cubierto"
  },
  {
   "tema": "Título p54: Módulo 5: Conceptos de IPv6 (objetivos)",
   "seccion": "m4-s16",
   "estado": "cubierto"
  },
  {
   "tema": "Título p55: IPv6",
   "seccion": "m4-s16",
   "estado": "cubierto"
  },
  {
   "tema": "Título p56: Beneficios de IPv6",
   "seccion": "m4-s16",
   "estado": "cubierto"
  },
  {
   "tema": "Título p57: Diferencias entre IPv4 e IPv6",
   "seccion": "m4-s16",
   "estado": "cubierto"
  },
  {
   "tema": "Título p58–59: Formato de la dirección IPv6",
   "seccion": "m4-s17",
   "estado": "cubierto"
  },
  {
   "tema": "Título p60: Direcciones IPv6 Especiales",
   "seccion": "m4-s18",
   "estado": "cubierto"
  },
  {
   "tema": "Título p61: Dirección Unicast Global",
   "seccion": "m4-s19",
   "estado": "cubierto"
  },
  {
   "tema": "Título p62: Direcciones Unicast Local Única",
   "seccion": "m4-s20",
   "estado": "cubierto"
  },
  {
   "tema": "Título p63: Direcciones Unicast Link-Local",
   "seccion": "m4-s21",
   "estado": "cubierto"
  },
  {
   "tema": "Título p64: Autoconfiguración de Direcciones IPv6",
   "seccion": "m4-s22",
   "estado": "cubierto"
  },
  {
   "tema": "Título p65: Coexistencia entre IPv4 e IPv6: tipos de nodos",
   "seccion": "m4-s23",
   "estado": "cubierto"
  },
  {
   "tema": "Título p66–67: Coexistencia entre IPv4 e IPv6",
   "seccion": "m4-s23",
   "estado": "cubierto"
  },
  {
   "tema": "Título p68: Tunneling IPv6 sobre IPv4",
   "seccion": "m4-s24",
   "estado": "cubierto"
  },
  {
   "tema": "Título p69: Transición IPv4 a IPv6: ISATAP",
   "seccion": "m4-s24",
   "estado": "cubierto"
  },
  {
   "tema": "Título p70: Transición IPv4 a IPv6: 6to4",
   "seccion": "m4-s24",
   "estado": "cubierto"
  },
  {
   "tema": "Título p71: Transición IPv4 a IPv6: Teredo",
   "seccion": "m4-s24",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: ¿Cuál o cuáles son respuestas verdaderas acerca del servicio DHCP? (autorización en AD, estadísticas por servidor y por ámbito, reservas por MAC, \"encriptando\")",
   "seccion": "m4-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: ¿Qué tipo de registro se utiliza para resolver una dirección IP? (A y AAAA; SOA, NS, MX y PTR; in-addr.arpa y nslookup)",
   "seccion": "m4-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: agente de reenvío DHCP (broadcast a unicast, los routers descartan el broadcast) y autorización del servidor por el administrador del dominio",
   "seccion": "m4-sp",
   "estado": "cubierto"
  }
 ],
 "glosario": [
  {
   "termino": "Socket",
   "def": "Combinación de dirección IP, protocolo de transporte y número de puerto (p6).",
   "seccion": "m4-s2"
  },
  {
   "termino": "Dirección IP privada",
   "def": "No ruteable en Internet: 10.0.0.0/8, 172.16.0.0/12 y 192.168.0.0/16, asignadas localmente en las corporaciones (p9).",
   "seccion": "m4-s3"
  },
  {
   "termino": "VLSM",
   "def": "Máscara de red de longitud variable: subredes de distinto tamaño dentro de la misma red (/27 para LAN y /30 para WAN en el ejemplo de la p13).",
   "seccion": "m4-s4"
  },
  {
   "termino": "Scope (ámbito)",
   "def": "Rango de direcciones IP que están disponibles para asignar. Propiedades: Network ID, Subnet mask, rango, Lease duration, Router, Scope name, Exclusion range (p24).",
   "seccion": "m4-s8"
  },
  {
   "termino": "Exclusion range",
   "def": "Direcciones del rango del scope que no se prestan, porque son de equipos con IP estática (p24, TP3).",
   "seccion": "m4-s8"
  },
  {
   "termino": "Reserva DHCP",
   "def": "Asociación de una dirección MAC con una IP: el equipo sigue usando DHCP y recibe siempre la misma dirección (p25).",
   "seccion": "m4-s8"
  },
  {
   "termino": "Opciones DHCP",
   "def": "Parámetros de configuración que DHCP asigna junto con la IP (router, DNS, WINS, nombre de dominio). Se aplican en los niveles Server, Ámbito, Clase y Reservadas al cliente (p26–27).",
   "seccion": "m4-s8"
  },
  {
   "termino": "Agente de reenvío DHCP",
   "def": "Recibe el broadcast del cliente y lo reenvía en unicast al servidor DHCP de otra subred, agregando información (p22).",
   "seccion": "m4-s7"
  },
  {
   "termino": "Autorización DHCP",
   "def": "Proceso de registrar el servicio DHCP en un dominio de Directorio Activo. Un servidor desautorizado no responde solicitudes (p23).",
   "seccion": "m4-s7"
  },
  {
   "termino": "Zona DNS",
   "def": "Porción específica del espacio de nombres de DNS que contiene registros DNS. Puede ser Forward lookup o Reverse lookup (p38).",
   "seccion": "m4-s12"
  },
  {
   "termino": "Zona stub",
   "def": "Copia de una zona que contiene sólo los registros para ubicar los servidores de nombres (p49).",
   "seccion": "m4-s15"
  },
  {
   "termino": "Zona integrada en AD",
   "def": "Sus datos se guardan en AD DS y no en archivos de zona. Permite escrituras multimaster y actualizaciones dinámicas seguras (p49, p51).",
   "seccion": "m4-s15"
  },
  {
   "termino": "Root hints",
   "def": "Contienen las direcciones IP de los servidores DNS raíz (p44).",
   "seccion": "m4-s14"
  },
  {
   "termino": "Forwarder",
   "def": "Servidor DNS designado para resolver nombres de dominio externos o fuera del sitio. Recibe consultas recursivas y hace consultas iterativas (p46).",
   "seccion": "m4-s14"
  },
  {
   "termino": "LLMNR",
   "def": "Resolución de nombres local multicast que no usa DNS ni WINS. Diseñado para IPv6, requiere Network Discovery (p40).",
   "seccion": "m4-s13"
  },
  {
   "termino": "Nombre NetBIOS",
   "def": "15 caracteres para el nombre más un 16vo que identifica el servicio, en un espacio de nombres chato (p36).",
   "seccion": "m4-s11"
  },
  {
   "termino": "Unicast Global",
   "def": "Ruteable en IPv6, comienza con 2 o 3 (2000::/3). Estructura 001 + 45 Global Routing Prefix + 16 Subnet ID + 64 Interface ID (p61).",
   "seccion": "m4-s19"
  },
  {
   "termino": "Unicast Local Única (ULA)",
   "def": "Equivalente a las privadas. FD00::/8 (FC00::/7 en p67). Estructura 8 + 40 Organization ID aleatorio + 16 Subnet ID + 64 Interface ID (p62).",
   "seccion": "m4-s20"
  },
  {
   "termino": "Unicast Link-Local",
   "def": "Generada automáticamente por cada host, como APIPA. Comienza con FE80, estructura 10 + 54 ceros + 64 Interface ID, e incluye el Id de Zona (%n) (p63).",
   "seccion": "m4-s21"
  },
  {
   "termino": "Id de Zona",
   "def": "Número después del % en una link-local (fe80::…%3) que identifica la interfaz (p63).",
   "seccion": "m4-s21"
  },
  {
   "termino": "Direcciones especiales IPv6",
   "def": "No especificada ::, loopback ::1, autoconfigurada FE80::/64, multicast FF00::/8. No hay broadcast: se usa multicast (p60).",
   "seccion": "m4-s18"
  },
  {
   "termino": "Doble capa IP",
   "def": "Arquitectura de Windows Server 2012 que soporta IPv4 e IPv6 en un único stack, con registros A, AAAA y PTR (p66).",
   "seccion": "m4-s23"
  },
  {
   "termino": "ISATAP",
   "def": "IPv6 sobre una intranet IPv4. Se habilita con un registro host ISATAP y embebe la IPv4 en la IPv6 (…:5EFE:192.168.137.133) (p69).",
   "seccion": "m4-s24"
  },
  {
   "termino": "6to4",
   "def": "IPv6 sobre una internet IPv4, sitio a sitio o host a sitio. No funciona con NAT. Formato 2002:WWXX:YYZZ:Subnet_ID::/64 (p70).",
   "seccion": "m4-s24"
  },
  {
   "termino": "Teredo",
   "def": "IPv6 sobre una internet IPv4 a través de NAT. Necesita un servidor Teredo; prefijo 2001::/32; Set-NetTeredoConfiguration (p67, p71).",
   "seccion": "m4-s24"
  },
  {
   "termino": "Registro A",
   "def": "Registro de recursos que asocia un nombre de host con su dirección IPv4 (Host (A), p66). Con el AAAA, son \"los únicos dos registros\" que resuelven la IP de un nombre de host, según el profesor.",
   "seccion": "m4-sp"
  },
  {
   "termino": "Registro AAAA",
   "def": "\"Cuádruple A\": registro de recursos que asocia un nombre de host con su dirección IPv6 (Host (AAAA), p57 y p66).",
   "seccion": "m4-sp"
  },
  {
   "termino": "Registro PTR",
   "def": "Registro de la zona de búsqueda inversa (p38): \"para la operación inversa\", según el profesor. En IPv4 va bajo in-addr.arpa y en IPv6 bajo ip6.arpa (p57); existe para los dos protocolos (p66).",
   "seccion": "m4-sp"
  },
  {
   "termino": "in-addr.arpa",
   "def": "Zona DNS de búsqueda inversa de IPv4, debajo de la cual van los registros PTR (p57). La de IPv6 es ip6.arpa.",
   "seccion": "m4-sp"
  },
  {
   "termino": "Registro MX",
   "def": "Registro que permite ubicar el servidor de correo de un dominio durante la entrega de e-mail (p37, p38). Si se borra, no entra ni sale correo: es el caso que contó el profesor en la consulta.",
   "seccion": "m4-sp"
  },
  {
   "termino": "Registro NS",
   "def": "Registro que identifica a los servidores de nombres de la zona (p38). No da la IP del host que pide una aplicación.",
   "seccion": "m4-s12"
  },
  {
   "termino": "Registro SOA",
   "def": "Start of Authority, inicio de autoridad de la zona (p38). En la actualización dinámica el cliente lo consulta para identificar el servidor DNS primario (p50).",
   "seccion": "m4-s12"
  },
  {
   "termino": "nslookup",
   "def": "Herramienta común de solución de problemas de DNS (p42). El profesor la describió como \"una herramienta muy poderosa en las plataformas Windows\" para recorrer las bases de datos de DNS.",
   "seccion": "m4-sp"
  },
  {
   "termino": "Estadísticas DHCP",
   "def": "Contadores de uso del servicio que \"pueden ser colectadas a nivel servidor o a nivel de ámbito de alquiler\" (p33): Discovers, Offers, Requests, Acks, Nacks, direcciones en uso y disponibles.",
   "seccion": "m4-s10"
  }
 ],
 "quiz": [
  {
   "id": "m4-q01",
   "seccion": "m4-s1",
   "tema": "Suite TCP/IP",
   "pide": "verdaderas",
   "sobre": "la suite de protocolos TCP/IP según la cátedra",
   "opciones": [
    {
     "t": "La capa Application de TCP/IP abarca las capas Application, Presentation y Session del modelo OSI.",
     "v": true
    },
    {
     "t": "La capa Network Interface de TCP/IP equivale sólo a Data Link de OSI; la capa Physical queda fuera del modelo.",
     "v": false
    },
    {
     "t": "En el gráfico de la suite, ARP, IGMP e ICMP están dibujados dentro del recuadro de IPv4, en la capa Internet.",
     "v": true
    },
    {
     "t": "TCP y UDP se ubican en la capa Internet junto con IPv4 e IPv6, como así también DNS y SNMP.",
     "v": false
    },
    {
     "t": "Ethernet, Wi-Fi y Mobile broadband están en la capa Network Interface, fuera del recuadro de la TCP/IP Protocol Suite.",
     "v": true
    }
   ],
   "explicacion": "Según la p4, la capa Application de TCP/IP junta Application, Presentation y Session de OSI, y Network Interface junta Data Link y Physical: decir que Physical queda afuera es falso. ARP, IGMP e ICMP aparecen en el recuadro de IPv4 (p3–4). TCP y UDP son de la capa Transport, no de Internet, y DNS y SNMP son de Application, así que esa afirmación falla dos veces. Ethernet, Wi-Fi y Mobile broadband están en Network Interface y fuera del recuadro de la suite."
  },
  {
   "id": "m4-q02",
   "seccion": "m4-s2",
   "tema": "Socket y puertos",
   "pide": "verdaderas",
   "sobre": "los sockets y los puertos bien conocidos",
   "opciones": [
    {
     "t": "Un socket es una combinación de dirección IP, protocolo de transporte y un número de puerto.",
     "v": true
    },
    {
     "t": "Un socket es la combinación de una dirección IP con la dirección MAC de la placa de red.",
     "v": false
    },
    {
     "t": "En la tabla de puertos bien conocidos, IMAP usa el puerto 143 e IMAP ssl el puerto 993.",
     "v": true
    },
    {
     "t": "En la tabla de puertos bien conocidos, POP3 usa el puerto 995 y POP ssl el puerto 110.",
     "v": false
    },
    {
     "t": "Según la tabla de la cátedra, SMTP usa el puerto 53 y DNS usa el puerto 25.",
     "v": false
    }
   ],
   "explicacion": "La definición textual de la p6 es: socket = dirección IP + protocolo de transporte + número de puerto. La MAC es una dirección de capa Network Interface y no forma parte del socket. En la tabla de la p7, IMAP es 143 e IMAP ssl 993. La afirmación sobre POP3 invierte los números: POP3 es 110 y POP ssl 995. La de SMTP y DNS intercambia los puertos: SMTP es 25 y DNS 53."
  },
  {
   "id": "m4-q03",
   "seccion": "m4-s3",
   "tema": "Públicas y privadas",
   "pide": "verdaderas",
   "sobre": "las direcciones IPv4 públicas y privadas",
   "opciones": [
    {
     "t": "Las públicas deben ser únicas en el mundo, son ruteables en Internet y deben ser asignadas por IANA/RIR.",
     "v": true
    },
    {
     "t": "Las privadas son ruteables en Internet, pero deben ser asignadas por IANA/RIR igual que las públicas.",
     "v": false
    },
    {
     "t": "La 172.16.0.0/12 es uno de los tres rangos de direcciones privadas que menciona la cátedra.",
     "v": true
    },
    {
     "t": "Los rangos privados son la 10.0.0.0/8, la 172.16.0.0/16 y la 192.168.0.0/24.",
     "v": false
    },
    {
     "t": "En el ejemplo del router ADSL, la IP privada del router (192.168.0.254) es la puerta de enlace de la red local.",
     "v": true
    }
   ],
   "explicacion": "La p9 define a la pública como única en el mundo, ruteable en Internet y asignada por IANA/RIR. De la privada dice lo contrario: no es ruteable en Internet y se asigna localmente en las corporaciones, así que la afirmación que la hace ruteable y asignada por IANA/RIR es falsa. Los tres rangos privados son 10.0.0.0/8, 172.16.0.0/12 y 192.168.0.0/16; la que pone /16 y /24 cambia las máscaras. En el gráfico, la IP privada del router, 192.168.0.254, figura como puerta de enlace."
  },
  {
   "id": "m4-q04",
   "seccion": "m4-s3",
   "tema": "Clases IPv4",
   "pide": "falsas",
   "sobre": "las clases de direcciones de la diapositiva \"Implementación simple de IPv4\"",
   "opciones": [
    {
     "t": "La clase B va de 128.0.0.0 a 191.255.255.255 y usa dos octetos como identificador de red.",
     "v": true
    },
    {
     "t": "La clase C va de 192.0.0.0 a 223.255.255.255 y usa un solo octeto como identificador de red.",
     "v": false
    },
    {
     "t": "La clase D va de 224.0.0.0 a 239.255.255.255 y está rotulada como dirección de grupo.",
     "v": true
    },
    {
     "t": "La clase A va de 0.0.0.0 a 127.255.255.255 y usa tres octetos como identificador de red, igual que la B.",
     "v": false
    },
    {
     "t": "La clase E comienza en 240.0.0.0 y en la diapositiva figura como indefinida.",
     "v": true
    }
   ],
   "explicacion": "En la p11 el identificador de red crece de a un octeto: la clase A usa 1 octeto de red y 3 de estación, la clase B 2 y 2, y la clase C 3 de red y 1 de estación. Por eso es falso que la clase C use un solo octeto de red (eso es la clase A), y también que la clase A use tres octetos, igual que la clase B. Los rangos de las clases B, D y E son textuales: la clase D (224 a 239) es dirección de grupo, el mismo rango que la p60 llama multicast 224.0.0.0/4, y la clase E desde 240.0.0.0 es indefinida."
  },
  {
   "id": "m4-q05",
   "seccion": "m4-s4",
   "tema": "Subnetting y VLSM",
   "pide": "verdaderas",
   "sobre": "el subnetting y la máscara de longitud variable",
   "opciones": [
    {
     "t": "Con subnetting se puede reducir la congestión de tráfico, segmentando las redes.",
     "v": true
    },
    {
     "t": "En el ejemplo de VLSM, al tomar 3 bits prestados de 192.168.20.0/24 se obtienen 8 subredes /27.",
     "v": true
    },
    {
     "t": "En el ejemplo, la subred 192.168.20.224/27 se vuelve a dividir en subredes /28 para las LAN A, B, C y D.",
     "v": false
    },
    {
     "t": "VLSM obliga a que todas las subredes de una red usen la misma máscara, aunque permite elegir cuántas hay.",
     "v": false
    },
    {
     "t": "En el ejemplo de VLSM, los enlaces WAN usan subredes /30 que salen de partir la subred 7.",
     "v": true
    }
   ],
   "explicacion": "La p12 lista entre los usos de subnetting \"reducir la congestión de tráfico, segmentando las redes\". En la p13, 3 bits prestados de una /24 dan 8 subredes /27 (de .0 a .224). La subred 7 (.224/27) se parte con 3 bits más en /30, y las tres primeras van a los enlaces WAN. Por eso es falsa la afirmación de las /28 para las LAN: las LAN A–D usan las /27 de la 0 a la 3. También es falsa la de la misma máscara: VLSM existe justamente para mezclar máscaras, /27 y /30 en la misma red."
  },
  {
   "id": "m4-q06",
   "seccion": "m4-s5",
   "tema": "Diagnóstico IPv4",
   "pide": "verdaderas",
   "sobre": "las herramientas y cmdlets para el direccionamiento IPv4",
   "opciones": [
    {
     "t": "Tracert, Pathping y Netstat figuran entre las herramientas para solucionar problemas de direccionamiento IPv4.",
     "v": true
    },
    {
     "t": "Nslookup y Dnslint figuran entre las herramientas para solucionar problemas de direccionamiento IPv4.",
     "v": false
    },
    {
     "t": "Get-DNSClientCache figura en la lista de cmdlets de PowerShell para direccionamiento IPv4 de la cátedra.",
     "v": true
    },
    {
     "t": "New-NetIPAddress recibe la máscara completa (255.255.255.0) y netsh recibe la longitud del prefijo.",
     "v": false
    }
   ],
   "explicacion": "La p15 lista Ipconfig, Ping, Tracert, Pathping, Telnet, Netstat, Resource Monitor, Windows Network Diagnostic y Event Viewer. Nslookup y Dnslint existen, pero la p42 los ubica entre las herramientas para resolución de nombres DNS, no para direccionamiento. Get-DNSClientCache está en la lista de la p16. En la p14 es al revés de lo que dice la afirmación sobre la máscara: netsh usa mask=255.255.255.0 y New-NetIPAddress usa -PrefixLength 24."
  },
  {
   "id": "m4-q07",
   "seccion": "m4-s6",
   "tema": "Beneficios de DHCP",
   "pide": "verdaderas",
   "sobre": "los beneficios de DHCP frente a la configuración manual",
   "opciones": [
    {
     "t": "Con configuración automática, la configuración en el cliente se actualiza automáticamente.",
     "v": true
    },
    {
     "t": "Con configuración automática se elimina una fuente común de problemas de red.",
     "v": true
    },
    {
     "t": "Con configuración manual se asegura la correcta configuración, pero aumenta el trabajo administrativo.",
     "v": false
    },
    {
     "t": "Con configuración automática aumenta el trabajo administrativo cuando el movimiento de PC es importante.",
     "v": false
    },
    {
     "t": "Con configuración manual, las configuraciones pueden ser erróneas y pueden aparecer problemas en la red.",
     "v": true
    }
   ],
   "explicacion": "La tabla de la p19 pone del lado automático (DHCP): direcciones otorgadas automáticamente, correcta configuración asegurada, actualización automática en el cliente y eliminación de una fuente común de problemas. Del lado manual: configuraciones que pueden ser erróneas, problemas en la red y más trabajo administrativo cuando el movimiento de PC es importante. La afirmación que le atribuye a la configuración manual \"se asegura la correcta configuración\" mezcla columnas, y la que le atribuye a DHCP el aumento de trabajo administrativo también."
  },
  {
   "id": "m4-q08",
   "seccion": "m4-s6",
   "tema": "Paquetes de alquiler",
   "pide": "verdaderas",
   "sobre": "el intercambio de paquetes de alquiler de direcciones DHCP",
   "opciones": [
    {
     "t": "El cliente envía DHCPDISCOVER, y lo reciben los dos servidores: tanto el seleccionado como el no seleccionado.",
     "v": true
    },
    {
     "t": "Sólo el servidor que después será seleccionado responde con DHCPOFFER; el otro ignora el DHCPDISCOVER.",
     "v": false
    },
    {
     "t": "El DHCPREQUEST del cliente llega tanto al servidor seleccionado como al servidor no seleccionado.",
     "v": true
    },
    {
     "t": "El servidor seleccionado envía DHCPRELEASE para terminar el contrato cuando vence la concesión.",
     "v": false
    },
    {
     "t": "El cliente envía DHCPACK para confirmar la oferta elegida, y recién después envía el DHCPREQUEST.",
     "v": false
    }
   ],
   "explicacion": "En el diagrama de la p21, el DHCPDISCOVER va a los dos servidores, y los dos hacen \"Determina configuración\" y responden con DHCPOFFER, así que es falso que uno lo ignore. El cliente selecciona y manda DHCPREQUEST, que también llega a los dos. El DHCPACK lo envía el servidor seleccionado (\"Consigna configuración\"), no el cliente, y va después del REQUEST, no antes. El DHCPRELEASE lo envía el cliente en la \"Terminación adecuada\", y recién ahí el servidor \"Termina contrato\"."
  },
  {
   "id": "m4-q09",
   "seccion": "m4-s7",
   "tema": "Relay y autorización",
   "pide": "falsas",
   "sobre": "el agente de reenvío DHCP y la autorización del servidor",
   "opciones": [
    {
     "t": "El cliente envía su pedido en broadcast, y el agente de reenvío lo reenvía en unicast al servidor DHCP.",
     "v": true
    },
    {
     "t": "El agente reenvía el pedido al servidor también en broadcast, por eso el servidor debe estar en la misma subred.",
     "v": false
    },
    {
     "t": "La autorización de DHCP es el proceso de registrar el servicio DHCP en un dominio de Directorio Activo.",
     "v": true
    },
    {
     "t": "Un servidor DHCP desautorizado sigue respondiendo solicitudes, pero sólo de clientes que no son del dominio.",
     "v": false
    },
    {
     "t": "El agente agrega información al pedido, y el servidor la usa para devolver la dirección y las políticas adecuadas.",
     "v": true
    }
   ],
   "explicacion": "En la p22, del cliente al agente va BROADCAST, y del agente al servidor y de vuelta, UNICAST. Para eso existe el agente: para que el servidor pueda estar en otra subred. Por eso es falsa la afirmación del reenvío en broadcast. El agente agrega información (puerto del access server, DLCI, caller ID), y con ella el servidor \"returns the appropriate IP address and policies\". La definición de autorización es textual de la p23, y la misma diapositiva dice que el servidor desautorizado \"No responde solicitudes\", sin excepciones."
  },
  {
   "id": "m4-q10",
   "seccion": "m4-s8",
   "tema": "Ámbito (scope)",
   "pide": "verdaderas",
   "sobre": "un ámbito (scope) de direcciones DHCP",
   "opciones": [
    {
     "t": "Un scope es un rango de direcciones IP que están disponibles para asignar.",
     "v": true
    },
    {
     "t": "Entre las propiedades del scope figuran el Exclusion range y el Lease duration.",
     "v": true
    },
    {
     "t": "Un servidor DHCP admite un único scope, por eso la LAN A y la LAN B necesitan dos servidores DHCP distintos.",
     "v": false
    },
    {
     "t": "Entre las propiedades del scope figuran el Network ID, la Subnet mask y el Router.",
     "v": true
    },
    {
     "t": "El Exclusion range define las direcciones que se entregan siempre al mismo equipo según su dirección MAC.",
     "v": false
    }
   ],
   "explicacion": "La definición de scope es textual de la p24, y en esa misma diapositiva las propiedades son Network ID, Subnet mask, Network IP address range, Lease duration, Router, Scope name y Exclusion range. El gráfico muestra un único DHCP Server con un Scope A para la LAN A y un Scope B para la LAN B, así que es falso que haga falta un servidor por LAN. El exclusion range saca direcciones del reparto para los equipos con IP estática. Atar una IP a una MAC es una reserva (p25), no una exclusión."
  },
  {
   "id": "m4-q11",
   "seccion": "m4-s8",
   "tema": "Opciones DHCP",
   "pide": "falsas",
   "sobre": "las opciones de DHCP y sus niveles de aplicación",
   "opciones": [
    {
     "t": "Las opciones son parámetros de configuración que el servicio DHCP asigna a los clientes junto con la dirección IP.",
     "v": true
    },
    {
     "t": "Las opciones de DHCP se pueden aplicar en cuatro niveles: servidor, ámbito, dominio y bosque.",
     "v": false
    },
    {
     "t": "La dirección de WINS server y el nombre de dominio DNS figuran entre las opciones DHCP de la cátedra.",
     "v": true
    },
    {
     "t": "Las opciones se pueden aplicar en el nivel de las reservas de cliente.",
     "v": true
    },
    {
     "t": "La dirección del router no se entrega como opción DHCP: sólo existe como propiedad del scope.",
     "v": false
    }
   ],
   "explicacion": "La definición de opciones es textual de la p26, y esa diapositiva lista como opciones DHCP la dirección IP del router, la del DNS server, la del WINS server y el nombre de dominio DNS. Por eso es falso que el router no pueda ser opción: figura como opción en la p26 y como propiedad del scope en la p24. La p27 da cuatro niveles, pero son Server, Ámbito, Clase y Reservadas al cliente. Dominio y bosque son límites de AD (M2), no niveles de opciones DHCP."
  },
  {
   "id": "m4-q12",
   "seccion": "m4-s8",
   "tema": "Reservas",
   "pide": "verdaderas",
   "sobre": "las reservas de direcciones IP en DHCP",
   "opciones": [
    {
     "t": "Una reserva asocia la dirección MAC de un equipo con una dirección IP del servidor DHCP.",
     "v": true
    },
    {
     "t": "Una reserva saca direcciones del rango del scope para que esos equipos se configuren con IP estática.",
     "v": false
    },
    {
     "t": "En el TP3, la laptop del gerente usa una reserva para mantener su IP y poder usarse fuera de la empresa.",
     "v": true
    },
    {
     "t": "Un equipo con una reserva deja de usar DHCP y tiene que configurarse a mano con su dirección.",
     "v": false
    },
    {
     "t": "Las reservas se definen por el nombre NetBIOS del equipo, como así también por su FQDN.",
     "v": false
    }
   ],
   "explicacion": "La tabla de la p25 asocia una Dirección MAC (AA:BB:CC:DD:EE:FF) con una Dirección IP. Sacar direcciones del rango para equipos con IP estática es el Exclusion range (p24), no la reserva. El equipo reservado sigue pidiendo por DHCP y recibe siempre la misma dirección: por eso el TP3 la usa para la laptop del gerente, que también tiene que andar fuera de la empresa, donde una IP estática no le serviría. La reserva no se define por nombre NetBIOS ni por FQDN, sino por MAC."
  },
  {
   "id": "m4-q13",
   "seccion": "m4-s9",
   "tema": "Base de datos DHCP",
   "pide": "verdaderas",
   "sobre": "la base de datos de DHCP",
   "opciones": [
    {
     "t": "Es una base de datos dinámica que contiene ámbitos, reservas y direcciones alquiladas.",
     "v": true
    },
    {
     "t": "Windows Server 2012 la guarda en la carpeta %System Root%\\system32\\dhcp.",
     "v": true
    },
    {
     "t": "Se guarda dentro de la base de AD DS (ntds.dit) y se replica a todos los controladores del dominio.",
     "v": false
    },
    {
     "t": "Su copia de seguridad se hace desde Server Manager, porque la consola DHCP no tiene esa opción.",
     "v": false
    },
    {
     "t": "Entre sus archivos figuran Dhcp.mdb, dhcp.tmp y los archivos j50*.log.",
     "v": true
    }
   ],
   "explicacion": "La p28 la define como una base dinámica con ámbitos, reservas y direcciones alquiladas, ubicada en %System Root%\\system32\\dhcp, con los archivos Dhcp.mdb, dhcp.tmp, j50.log y j50*.log, res*.log y j50.chk. No está en ntds.dit: ese archivo es la base de AD DS (M2), y la única relación de DHCP con AD es la autorización. La p29 muestra que el backup se hace desde la propia consola DHCP, con clic derecho sobre el servidor y \"Copia de seguridad…\", así que la afirmación sobre Server Manager es falsa."
  },
  {
   "id": "m4-q14",
   "seccion": "m4-s10",
   "tema": "Seguridad y delegación DHCP",
   "pide": "verdaderas",
   "sobre": "cómo asegurar, delegar y monitorear DHCP",
   "opciones": [
    {
     "t": "El grupo DHCP Administrators puede ver y modificar cualquier dato del servidor DHCP.",
     "v": true
    },
    {
     "t": "El grupo DHCP Users puede modificar los ámbitos, pero no puede ver las estadísticas del servidor.",
     "v": false
    },
    {
     "t": "Habilitar NAP es una medida para prevenir que computadoras no autorizadas alquilen direcciones.",
     "v": true
    },
    {
     "t": "El registro de auditoría es una medida contra servidores DHCP no autorizados, no contra clientes intrusos.",
     "v": false
    },
    {
     "t": "Las estadísticas de DHCP pueden colectarse a nivel servidor o a nivel de ámbito de alquiler.",
     "v": true
    }
   ],
   "explicacion": "En la p32, DHCP Administrators \"can view and modify any data about the DHCP server\", y DHCP Users tiene acceso de sólo lectura a la consola: no modifica nada, así que esa afirmación es falsa. NAP figura en la p30, entre las medidas contra computadoras no autorizadas. El registro de auditoría también está en la p30, que trata de clientes, no en la p31, que trata de servidores: la afirmación cambia el ámbito de la medida. La definición de las estadísticas es textual de la p33."
  },
  {
   "id": "m4-q15",
   "seccion": "m4-s10",
   "tema": "Servidores DHCP no autorizados",
   "pide": "falsas",
   "sobre": "las medidas para prevenir que cualquier servidor DHCP de la red alquile direcciones",
   "opciones": [
    {
     "t": "Deshabilitar o desautorizar en Active Directory a todo servidor DHCP que no deba entregar direcciones.",
     "v": true
    },
    {
     "t": "Desconectar de la red los dispositivos que entregan direcciones IP automáticamente y afectan a los clientes.",
     "v": true
    },
    {
     "t": "Usar switches 802.X-enabled para que sólo los servidores DHCP autorizados puedan conectarse a la red.",
     "v": false
    },
    {
     "t": "Deshabilitar el servicio DHCP en los dispositivos que no tienen bien configurados los ámbitos de direcciones.",
     "v": true
    },
    {
     "t": "Agregar los servidores no deseados al grupo DHCP Users, que les quita la capacidad de entregar direcciones.",
     "v": false
    }
   ],
   "explicacion": "Las tres medidas de la p31 contra servidores no autorizados son desautorizar o deshabilitar en AD, desconectar los dispositivos que entregan direcciones y deshabilitar el servicio donde los ámbitos están mal configurados. Los switches 802.X están en la p30 y son para que usuarios no autorizados no accedan a la red, es decir, apuntan a clientes y no a servidores. DHCP Users (p32) es un grupo de usuarios con acceso de sólo lectura a la consola: no tiene nada que ver con impedir que un servidor reparta direcciones."
  },
  {
   "id": "m4-q16",
   "seccion": "m4-s11",
   "tema": "Nombres y usos de DNS",
   "pide": "falsas",
   "sobre": "los tipos de nombres de computadora y los usos de DNS",
   "opciones": [
    {
     "t": "El nombre host puede tener hasta 255 caracteres y es parte de un FQDN.",
     "v": true
    },
    {
     "t": "El nombre NetBIOS usa 16 caracteres para el nombre y el 17mo para identificar el servicio.",
     "v": false
    },
    {
     "t": "El nombre NetBIOS utiliza un espacio de nombres chato (flat).",
     "v": true
    },
    {
     "t": "DNS resuelve nombres a direcciones IP, pero no sirve para ubicar controladores de dominio ni catálogos globales.",
     "v": false
    },
    {
     "t": "DNS se usa para ubicar servidores de mail durante la entrega de e-mail.",
     "v": true
    }
   ],
   "explicacion": "La p36 dice que el nombre host tiene hasta 255 caracteres y es parte de un FQDN, y que el NetBIOS usa 15 caracteres para el nombre y el 16vo para identificar el servicio, en un espacio chato. La afirmación de los 16 y el 17mo altera los conteos. La p37 lista cuatro usos de DNS: resolver nombres a IP, ubicar controladores de dominio y servidores de catálogo global, resolver IP a nombres y ubicar servidores de mail. La que niega la ubicación de DC y catálogos es falsa."
  },
  {
   "id": "m4-q17",
   "seccion": "m4-s12",
   "tema": "Zonas y registros",
   "pide": "verdaderas",
   "sobre": "las zonas DNS y sus registros",
   "opciones": [
    {
     "t": "Una zona DNS es una porción específica del espacio de nombres de DNS que contiene registros DNS.",
     "v": true
    },
    {
     "t": "Los registros MX, SRV y SOA pertenecen a la zona Forward lookup.",
     "v": true
    },
    {
     "t": "El registro PTR pertenece a la zona Forward lookup, como así también el registro CNAME.",
     "v": false
    },
    {
     "t": "La zona Reverse lookup contiene registros A y AAAA para resolver direcciones IP a nombres.",
     "v": false
    },
    {
     "t": "La zona Reverse lookup resuelve direcciones IP a nombres de host mediante registros PTR.",
     "v": true
    }
   ],
   "explicacion": "La definición de zona es textual de la p38. En esa diapositiva, la zona Forward lookup tiene A, MX, SRV, NS, SOA y CNAME, y la Reverse lookup tiene PTR. La afirmación del PTR y el CNAME es compuesta: el CNAME sí es de Forward, pero el PTR no, así que es falsa. A y AAAA resuelven nombres a direcciones (forward). La p66 confirma que la búsqueda inversa usa PTR tanto en IPv4 como en IPv6, así que no se hace con A ni AAAA."
  },
  {
   "id": "m4-q18",
   "seccion": "m4-s13",
   "tema": "Orden de resolución del cliente",
   "pide": "verdaderas",
   "sobre": "el orden en que un cliente resuelve un nombre",
   "opciones": [
    {
     "t": "El cliente revisa la caché del resolver DNS y el archivo hosts antes de consultar al servidor DNS.",
     "v": true
    },
    {
     "t": "El cliente consulta al servidor WINS antes que al servidor DNS y antes que LLMNR.",
     "v": false
    },
    {
     "t": "LLMNR se intenta después del servidor DNS y antes de la caché de nombres NetBIOS.",
     "v": true
    },
    {
     "t": "El archivo Lmhosts es lo primero que se revisa, antes incluso que el nombre del host local.",
     "v": false
    },
    {
     "t": "El broadcast se intenta después de consultar al servidor WINS.",
     "v": true
    }
   ],
   "explicacion": "El ciclo de la p41 es: 1 Local Host Name, 2 DNS Resolver Cache / Hosts file content, 3 DNS Server, 4 LLMNR, 5 NetBIOS Name Cache, 6 WINS Server, 7 Broadcast, 8 Lmhosts File. La caché y el archivo hosts (2) van antes del servidor DNS (3); LLMNR (4) queda entre el DNS y la caché NetBIOS (5), y el broadcast (7) va después de WINS (6). WINS es el paso 6, así que no va antes del DNS ni de LLMNR. Lmhosts es el último paso, no el primero."
  },
  {
   "id": "m4-q19",
   "seccion": "m4-s13",
   "tema": "LLMNR y troubleshooting",
   "pide": "falsas",
   "sobre": "LLMNR y la solución de problemas de resolución de nombres",
   "opciones": [
    {
     "t": "LLMNR es un método de resolución de nombres local que no usa DNS ni WINS.",
     "v": true
    },
    {
     "t": "LLMNR fue diseñado para IPv4, y para usarlo en una red IPv6 hay que habilitar IPv4 en la placa de red.",
     "v": false
    },
    {
     "t": "Para que LLMNR funcione, la característica Network Discovery debe estar habilitada en los sistemas operativos.",
     "v": true
    },
    {
     "t": "Para buscar posibles errores de resolución se puede usar el archivo host.",
     "v": true
    },
    {
     "t": "Nslookup, Dnscmd y Dnslint figuran entre las herramientas para solucionar problemas de resolución de nombres.",
     "v": true
    }
   ],
   "explicacion": "Una sola es falsa. La p40 dice que LLMNR \"fue diseñado para IPv6\" y que, para que funcione en una red IPv4, la placa tiene que tener IPv6 habilitado: la afirmación invierte los dos protocolos. Las demás son textuales. LLMNR es un método local que no usa DNS ni WINS, requiere Network Discovery y puede controlarse con políticas de grupo (p40). La p42 lista Nslookup, Dnscmd, Dnslint, Ipconfig y Dns Server Monitoring, y recomienda usar el archivo host y limpiar la caché antes de empezar."
  },
  {
   "id": "m4-q20",
   "seccion": "m4-s14",
   "tema": "Consultas, root hints, forwarders",
   "pide": "verdaderas",
   "sobre": "las consultas DNS, los root hints y los forwarders",
   "opciones": [
    {
     "t": "Las consultas DNS pueden ser recursivas o iterativas.",
     "v": true
    },
    {
     "t": "Las consultas las inician tanto los clientes DNS como los servidores DNS.",
     "v": true
    },
    {
     "t": "Un servidor no autoritativo para el espacio de nombres responde con un \"No\" autoritativo si no tiene el registro.",
     "v": false
    },
    {
     "t": "Los root hints contienen las direcciones IP de los servidores DNS raíz.",
     "v": true
    },
    {
     "t": "Un forwarder es un servidor DNS designado para resolver los nombres de la zona interna, no los externos.",
     "v": false
    }
   ],
   "explicacion": "La p45 dice que las consultas son recursivas o iterativas y que las inician tanto clientes como servidores. El \"No\" autoritativo lo devuelve sólo el servidor autoritativo. El no autoritativo revisa su caché, usa forwarders o usa root hints, así que esa afirmación cambia de tipo de servidor. La definición de root hints es textual de la p44. La p46 define al forwarder como el servidor designado para resolver nombres \"external or offsite\", justo lo contrario de la zona interna."
  },
  {
   "id": "m4-q21",
   "seccion": "m4-s14",
   "tema": "Forwarding y caché",
   "pide": "falsas",
   "sobre": "el forwarding y la caché DNS en los ejemplos de la cátedra",
   "opciones": [
    {
     "t": "En el ejemplo de forwarding, el servidor DNS local le envía al forwarder una consulta recursiva.",
     "v": true
    },
    {
     "t": "En el ejemplo, el forwarder resuelve el nombre consultando en forma recursiva a los servidores raíz, .com y contoso.com.",
     "v": false
    },
    {
     "t": "Cuando Client2 pregunta por ServerA, el servidor le responde desde su caché, sin volver a consultar afuera.",
     "v": true
    },
    {
     "t": "La entrada de la caché del ejemplo no tiene vencimiento; sólo se elimina si se limpia la caché a mano.",
     "v": false
    },
    {
     "t": "Un servidor no autoritativo puede revisar su caché, usar forwarders o usar root hints.",
     "v": true
    }
   ],
   "explicacion": "En la p46, el cliente le hace una consulta recursiva al servidor local y el servidor local otra recursiva al forwarder. El forwarder, en cambio, hace consultas iterativas a Root, .com y Contoso.com (\"Ask .com\", \"Ask contoso.com\", \"Authoritative response\"), así que es falso que consulte en forma recursiva. En la p47, la entrada ServerA.contoso.com → 131.107.0.44 tiene TTL de 28 segundos, o sea que vence, y Client2 recibe la respuesta desde la caché. Las tres opciones del no autoritativo son de la p45."
  },
  {
   "id": "m4-q22",
   "seccion": "m4-s15",
   "tema": "Tipos de zonas",
   "pide": "verdaderas",
   "sobre": "los tipos de zonas DNS y las zonas integradas en Active Directory",
   "opciones": [
    {
     "t": "Una zona primaria es una copia de lectura/escritura de la base de datos DNS.",
     "v": true
    },
    {
     "t": "Una zona stub es una copia de sólo lectura que contiene todos los registros de la zona.",
     "v": false
    },
    {
     "t": "En una zona integrada en Active Directory, los datos se guardan en AD DS en lugar de archivos de zona.",
     "v": true
    },
    {
     "t": "Las zonas integradas en AD permiten escrituras multimaster y actualizaciones dinámicas seguras.",
     "v": true
    },
    {
     "t": "Las zonas integradas en AD se replican por transferencias de zona propias, aparte de la replicación de AD DS.",
     "v": false
    }
   ],
   "explicacion": "La tabla de la p49 define: Primary, copia de lectura/escritura; Secondary, copia de sólo lectura; Stub, copia que contiene sólo los registros para ubicar servidores de nombres; Active Directory–integrated, datos guardados en AD DS en lugar de archivos de zona. La afirmación sobre la stub le pone la definición de la secundaria y además le suma \"todos los registros\". Según la p51, las integradas permiten escrituras multimaster y actualizaciones dinámicas seguras, y replican \"by using AD DS replication\", no con un mecanismo aparte."
  },
  {
   "id": "m4-q23",
   "seccion": "m4-s15",
   "tema": "Instalación y actualización dinámica",
   "pide": "verdaderas",
   "sobre": "la instalación del rol DNS y las actualizaciones dinámicas",
   "opciones": [
    {
     "t": "El rol DNS puede instalarse desde Server Manager o desde el asistente de instalación de AD DS.",
     "v": true
    },
    {
     "t": "La consola DNS Manager es dhcpmgmt.msc, y DNSCmd es el módulo de PowerShell para administrar DNS.",
     "v": false
    },
    {
     "t": "En una actualización dinámica, el cliente empieza enviando una consulta por el registro SOA.",
     "v": true
    },
    {
     "t": "Si la zona sólo acepta actualizaciones seguras, el cliente nunca envía antes una actualización no segura.",
     "v": false
    },
    {
     "t": "Si la zona sólo permite actualizaciones seguras, la no segura es rechazada y entonces el cliente envía una segura.",
     "v": true
    }
   ],
   "explicacion": "La p48 da dos métodos de instalación (Server Manager y el Active Directory Domain Services Installation Wizard) y como herramientas la DNS Manager console (dnsmgmt.msc), DNSCmd como herramienta de línea de comandos, Windows PowerShell y RSAT. La afirmación de dhcpmgmt.msc confunde consolas, y además DNSCmd no es un módulo de PowerShell. En la p50, el paso 1 es la consulta SOA; en el paso 5 el cliente envía una actualización no segura y, si la zona sólo permite seguras, se rechaza (6) y manda la segura (7)."
  },
  {
   "id": "m4-q24",
   "seccion": "m4-s16",
   "tema": "Beneficios y diferencias",
   "pide": "verdaderas",
   "sobre": "los beneficios de IPv6 y sus diferencias con IPv4",
   "opciones": [
    {
     "t": "Entre los beneficios de IPv6 que lista la cátedra figuran el soporte nativo de IPSEC y el soporte nativo de QoS.",
     "v": true
    },
    {
     "t": "En IPv6 la fragmentación la realiza sólo el host emisor, no los routers.",
     "v": true
    },
    {
     "t": "En IPv6 la resolución de direcciones usa broadcast ARP igual que IPv4, pero con registros AAAA.",
     "v": false
    },
    {
     "t": "En IPv6 la detección de routers con Router Solicitation y Router Advertisement es opcional.",
     "v": false
    }
   ],
   "explicacion": "La p56 lista entre los beneficios el soporte nativo de IPSEC y de QoS. En la tabla de la p57, la fragmentación de IPv6 la hace sólo el host emisor (en IPv4, routers y host). La resolución de direcciones IPv6 usa mensajes multicast Neighbor Solicitation, no broadcast ARP: los registros AAAA son de DNS y no tienen que ver con esto. La detección de routers es opcional en IPv4 (ICMP Router Discovery) y obligatoria (required) en IPv6, así que esa afirmación invierte la regla."
  },
  {
   "id": "m4-q25",
   "seccion": "m4-s17",
   "tema": "Formato y abreviación",
   "pide": "verdaderas",
   "sobre": "las reglas de formato y abreviación de las direcciones IPv6",
   "opciones": [
    {
     "t": "Cada x del formato x:x:x:x:x:x:x:x representa 16 bits en formato hexadecimal.",
     "v": true
    },
    {
     "t": "2031:0:130F::9C0:876A:130B es una forma válida de escribir 2031:0000:130F:0000:0000:09C0:876A:130B.",
     "v": true
    },
    {
     "t": "2031::130F::9C0:876A:130B es válida, porque cada :: reemplaza exactamente un bloque de ceros.",
     "v": false
    },
    {
     "t": "Pueden suprimirse los ceros a la derecha de cada bloque, como así también los de la izquierda.",
     "v": false
    },
    {
     "t": "FF01:0:0:0:0:0:0:1 puede escribirse en forma abreviada como FF01::1.",
     "v": true
    }
   ],
   "explicacion": "La p59 da tres reglas: cada x son 16 bits en hexadecimal, los ceros a la izquierda pueden suprimirse y los ceros sucesivos se representan con :: una sola vez por dirección. La abreviatura 2031:0:130F::9C0:876A:130B y FF01::1 son ejemplos textuales de esa diapositiva. La misma diapositiva dice que la dirección \"no podría ser\" 2031::130F::9C0:876A:130B, porque usa :: dos veces. Los ceros a la derecha no se suprimen: 09C0 queda 9C0, no 09C."
  },
  {
   "id": "m4-q26",
   "seccion": "m4-s17",
   "tema": "Validez de direcciones",
   "pide": "falsas",
   "sobre": "la escritura y la validez de estas direcciones IPv6",
   "opciones": [
    {
     "t": "2001:DB8:0:2F3B:2AA:FF:FE28:9C5A es la forma simplificada de 2001:0DB8:0000:2F3B:02AA:00FF:FE28:9C5A.",
     "v": true
    },
    {
     "t": "E3D7::51F4:C8:C0A8:6420 está mal escrita porque una dirección abreviada no puede tener sólo cinco bloques.",
     "v": false
    },
    {
     "t": "En 2001:404:1:1000::EF0:BC00, el :: reemplaza dos bloques de ceros.",
     "v": true
    },
    {
     "t": "Una dirección IPv6 tiene 8 bloques de 8 bits cada uno, es decir 64 bits en total.",
     "v": false
    },
    {
     "t": "0:0:0:0:0:0:0:0 se abrevia como :: y es la dirección no especificada.",
     "v": true
    }
   ],
   "explicacion": "La forma simplificada de la p58 es la que quita los ceros a la izquierda de cada bloque. En E3D7::51F4:C8:C0A8:6420 el :: vale por los 3 bloques que faltan hasta 8, así que la sintaxis es válida; si se la objeta, es por el prefijo, que no corresponde a ningún tipo de la cátedra. En 2001:404:1:1000::EF0:BC00 hay 6 bloques escritos y el :: vale por 2. IPv6 tiene 128 bits: 8 bloques de 16 bits (p58–59). :: es la no especificada (p59–60)."
  },
  {
   "id": "m4-q27",
   "seccion": "m4-s18",
   "tema": "Direcciones especiales",
   "pide": "verdaderas",
   "sobre": "las direcciones IPv6 especiales",
   "opciones": [
    {
     "t": "La dirección no especificada de IPv6 es ::, equivalente a 0.0.0.0 de IPv4.",
     "v": true
    },
    {
     "t": "La dirección loopback de IPv6 es ::, equivalente a 127.0.0.1 de IPv4.",
     "v": false
    },
    {
     "t": "IPv6 no tiene dirección de broadcast: en su lugar usa multicast.",
     "v": true
    },
    {
     "t": "El broadcast de IPv6 es FF00::/8, equivalente a 255.255.255.255 de IPv4.",
     "v": false
    },
    {
     "t": "La autoconfigurada de IPv6 es FE80::/64, equivalente a 169.254.0.0/16 de IPv4.",
     "v": true
    }
   ],
   "explicacion": "La tabla de la p60 tiene cinco filas: No especificada, 0.0.0.0 / ::; Loopback, 127.0.0.1 / ::1; Autoconfigurada, 169.254.0.0/16 / FE80::/64; Broadcast, 255.255.255.255 / \"Uses multicasts instead\"; Multicast, 224.0.0.0/4 / FF00::/8. La afirmación que pone la loopback en :: confunde dos filas: :: es la no especificada y la loopback es ::1. La que llama broadcast a FF00::/8 también confunde filas: FF00::/8 es multicast, y en IPv6 no hay broadcast."
  },
  {
   "id": "m4-q28",
   "seccion": "m4-s18",
   "tema": "Especiales y equivalencias",
   "pide": "falsas",
   "sobre": "las direcciones especiales de IPv6 y sus equivalentes en IPv4",
   "opciones": [
    {
     "t": "El multicast de IPv6 es FF00::/8, y el de IPv4 es 224.0.0.0/4.",
     "v": true
    },
    {
     "t": "La dirección loopback de IPv6 es ::1.",
     "v": true
    },
    {
     "t": "La autoconfigurada de IPv6 equivale a la 127.0.0.1 de IPv4, como así también la loopback.",
     "v": false
    },
    {
     "t": "FF01::1 es una dirección de broadcast limitada a la propia interfaz.",
     "v": false
    },
    {
     "t": "En la tabla de coexistencia, ::1/128 figura como IPv6 loopback, con la precedencia más alta de la tabla.",
     "v": true
    }
   ],
   "explicacion": "Según la p60, el multicast es FF00::/8 en IPv6 y 224.0.0.0/4 en IPv4, y la loopback es ::1. La autoconfigurada (FE80::/64) no equivale a 127.0.0.1 sino a 169.254.0.0/16, es decir a APIPA. Sólo la loopback equivale a 127.0.0.1, así que la afirmación compuesta es falsa. FF01::1 empieza con FF, o sea que es multicast (p59–60), y en IPv6 no existe el broadcast. En la p67, ::1/128 tiene precedencia 50, la más alta de la tabla."
  },
  {
   "id": "m4-q29",
   "seccion": "m4-s19",
   "tema": "Unicast Global",
   "pide": "verdaderas",
   "sobre": "las direcciones Unicast Global",
   "opciones": [
    {
     "t": "Son direcciones ruteables en IPv6 y comienzan con 2 o con 3 (2000::/3).",
     "v": true
    },
    {
     "t": "Reservan 16 bits para subnetting interno de la organización.",
     "v": true
    },
    {
     "t": "Reservan 16 bits para el Interface ID y 64 bits para el Subnet ID de la organización.",
     "v": false
    },
    {
     "t": "Sus primeros 3 bits son 001, y ese prefijo lo administra IANA.",
     "v": true
    },
    {
     "t": "El Global Routing Prefix de 45 bits lo define la organización, y el Subnet ID lo asigna el ISP.",
     "v": false
    }
   ],
   "explicacion": "La p61 enumera tres características: son ruteables en IPv6, reservan 16 bits para subnetting interno y comienzan con 2 o con 3 (2000::/3). La estructura es 001 (prefix managed by IANA) + 45 bits de Global Routing Prefix (assigned to top-level ISPs) + 16 de Subnet ID (subnet bits for organizations) + 64 de Interface ID. La afirmación que da 16 bits al Interface ID y 64 al Subnet ID invierte los tamaños. La de quién asigna invierte los responsables: el ISP asigna el prefijo y la organización define el Subnet ID."
  },
  {
   "id": "m4-q30",
   "seccion": "m4-s19",
   "tema": "Estructura de la global",
   "pide": "falsas",
   "sobre": "la estructura y el uso de la dirección Unicast Global",
   "opciones": [
    {
     "t": "La parte que viene de afuera de la organización ocupa 48 bits: 3 fijos más 45 de Global Routing Prefix.",
     "v": true
    },
    {
     "t": "Es el equivalente IPv6 de una dirección IPv4 privada, porque no puede rutearse en Internet.",
     "v": false
    },
    {
     "t": "El Interface ID ocupa los últimos 64 bits y es el identificador de la interfaz del cliente.",
     "v": true
    },
    {
     "t": "Toda dirección que comienza con 2001 es Teredo, así que nunca puede ser Unicast Global.",
     "v": false
    },
    {
     "t": "Comienzan con FD, porque sus primeros 8 bits son 11111101.",
     "v": false
    }
   ],
   "explicacion": "En la p61 la llave superior marca 48 bits (3 + 45) antes del Subnet ID de 16 y el Interface ID de 64 (\"Client interface ID\"). La global es ruteable (característica 1), así que equivale a una pública. La equivalente a las privadas es la Unicast Local Única (p62). Teredo es sólo 2001::/32, o sea 2001:0000 (p67): una 2001:0DB8 o una 2001:0404 son globales. El prefijo 11111101 = FD es el de la ULA. La global empieza con 001, por eso arranca en 2 o en 3."
  },
  {
   "id": "m4-q31",
   "seccion": "m4-s20",
   "tema": "Unicast Local Única",
   "pide": "verdaderas",
   "sobre": "las direcciones Unicast Local Única",
   "opciones": [
    {
     "t": "Son equivalentes a las direcciones IP privadas de IPv4.",
     "v": true
    },
    {
     "t": "Requieren un ID de Organización para ser generadas en forma aleatoria.",
     "v": true
    },
    {
     "t": "Son generadas automáticamente por todos los host IPv6 y son similares a las de APIPA.",
     "v": false
    },
    {
     "t": "Su estructura es 8 bits de prefijo, 40 de Organization ID, 16 de Subnet ID y 64 de Interface ID.",
     "v": true
    },
    {
     "t": "Comienzan con FE80 y utilizan 16 bits para subdireccionamiento interno.",
     "v": false
    }
   ],
   "explicacion": "La p62 enumera: 1, equivalen a las IP privadas; 2, requieren un ID de Organización para ser generadas en forma aleatoria; 3, usan 16 bits para subdireccionamiento interno. La estructura es 11111101 (8 bits, FD00::/8) + 40 de Organization ID + 16 de Subnet ID + 64 de Interface ID. \"Generadas automáticamente por todos los host\" y \"similares a APIPA\" son características de la link-local (p63). La afirmación del FE80 es compuesta: los 16 bits de subred son de la ULA, pero FE80 es el prefijo de la link-local."
  },
  {
   "id": "m4-q32",
   "seccion": "m4-s20",
   "tema": "Prefijo y uso de ULA",
   "pide": "verdaderas",
   "sobre": "el prefijo y el uso de las direcciones Unicast Local Única",
   "opciones": [
    {
     "t": "La diapositiva de ULA indica FD00::/8, y la tabla de coexistencia lista el bloque FC00::/7 como Unique local.",
     "v": true
    },
    {
     "t": "Se rutean en Internet y dentro de la organización, porque el Organization ID es único en el mundo.",
     "v": false
    },
    {
     "t": "FD00::0:5EFE:192.168.137.133, la dirección ISATAP privada del ejemplo, tiene el prefijo de las ULA.",
     "v": true
    },
    {
     "t": "No tienen Subnet ID: los 16 bits que siguen al Organization ID valen siempre cero.",
     "v": false
    },
    {
     "t": "Su Organization ID lo asigna el ISP, igual que el Global Routing Prefix de las direcciones globales.",
     "v": false
    }
   ],
   "explicacion": "La p62 da FD00::/8 y la p67 lista FC00::/7 \"Unique local\". No se contradicen: FC00::/7 es el bloque completo y FD es la mitad que se usa. La dirección ISATAP privada de la p69 empieza con FD00, el prefijo ULA. Como equivalen a las privadas, no se rutean en Internet. El ID es aleatorio, lo que hace improbable que choque con otro, pero no lo garantiza. Los 16 bits son de subdireccionamiento interno (característica 3), y el ID no lo asigna el ISP: se genera en forma aleatoria."
  },
  {
   "id": "m4-q33",
   "seccion": "m4-s21",
   "tema": "Link-local",
   "pide": "verdaderas",
   "sobre": "las direcciones Unicast Link-Local",
   "opciones": [
    {
     "t": "Son generadas automáticamente por todos los host IPv6.",
     "v": true
    },
    {
     "t": "Son similares a las direcciones IPv4 generadas por el protocolo APIPA.",
     "v": true
    },
    {
     "t": "Incluyen el Id de Zona que identifica la interfaz, como el %3 de fe80::2b0:d0ff:fee9:4143%3.",
     "v": true
    },
    {
     "t": "Requieren un ID de Organización generado en forma aleatoria para poder crearse.",
     "v": false
    },
    {
     "t": "Su prefijo comienza con FE80.",
     "v": true
    }
   ],
   "explicacion": "Una sola es falsa. La p63 enumera: 1, generadas automáticamente por todos los host IPv6; 2, similares a las de APIPA; 3, a veces se usan en lugar del broadcast; 4, incluyen el Id de Zona que identifica la interfaz. Los ejemplos son fe80::2b0:d0ff:fee9:4143%3 y fe80::94bd:21cf:4080:e612%2, y el número después del % es el Id de Zona. El ID de Organización aleatorio es característica de la Unicast Local Única (p62): la link-local no necesita nada para generarse, se la arma cada host solo."
  },
  {
   "id": "m4-q34",
   "seccion": "m4-s21",
   "tema": "Estructura de la link-local",
   "pide": "falsas",
   "sobre": "la estructura y el uso de las direcciones Unicast Link-Local",
   "opciones": [
    {
     "t": "Sus primeros 10 bits son 1111111010, seguidos de 54 bits en cero y de 64 bits de Interface ID.",
     "v": true
    },
    {
     "t": "En algunas ocasiones son usadas en lugar del broadcast.",
     "v": true
    },
    {
     "t": "Equivalen a las direcciones IPv4 privadas como 192.168.0.0/16, pero acotadas a un único sitio.",
     "v": false
    },
    {
     "t": "Son las direcciones fec0::/10 que la tabla de coexistencia lista como Site local.",
     "v": false
    },
    {
     "t": "En la autoconfiguración, el cliente aparece con una link-local: fe80::d593:e1e:e612:53e4%10.",
     "v": true
    }
   ],
   "explicacion": "La estructura de la p63 es 10 bits (1111 1110 10) + 54 bits en cero + 64 bits de Interface ID, y la característica 3 dice que a veces se usan en lugar del broadcast. La p64 muestra al cliente con fe80::d593:e1e:e612:53e4%10. No equivalen a las privadas: equivalen a APIPA (169.254.0.0/16). Las equivalentes a las privadas son las ULA. fec0::/10 \"Site local\" es un prefijo distinto, que la p67 marca como obsoleto (depreciated). La link-local empieza con FE80."
  },
  {
   "id": "m4-q35",
   "seccion": "m4-s21",
   "tema": "Comparación de los tres tipos unicast",
   "pide": "verdaderas",
   "sobre": "la diferencia entre las direcciones Unicast Global, Local Única y Link-Local",
   "opciones": [
    {
     "t": "Las tres terminan con un Interface ID de 64 bits.",
     "v": true
    },
    {
     "t": "La global y la ULA reservan 16 bits para Subnet ID; la link-local no tiene Subnet ID.",
     "v": true
    },
    {
     "t": "La ULA y la link-local las genera automáticamente cada host, y la global la asigna el ISP.",
     "v": false
    },
    {
     "t": "La global equivale a APIPA, la ULA a una pública y la link-local a una privada de IPv4.",
     "v": false
    },
    {
     "t": "La ULA se usa dentro de la organización, y la link-local sólo dentro del enlace local.",
     "v": true
    }
   ],
   "explicacion": "Comparando las p61, p62 y p63: las tres cierran con 64 bits de Interface ID. La global (3+45+16) y la ULA (8+40+16) tienen 16 bits de subred, y la link-local tiene 54 ceros en su lugar. La que genera automáticamente cada host es sólo la link-local; la ULA necesita un ID de Organización aleatorio. Las equivalencias están todas corridas: la global es ruteable como una pública, la ULA equivale a las privadas y la link-local a APIPA. Por eso la ULA sirve dentro de la organización y la link-local sólo en el enlace."
  },
  {
   "id": "m4-q36",
   "seccion": "m4-s23",
   "tema": "Coexistencia",
   "pide": "verdaderas",
   "sobre": "la coexistencia entre IPv4 e IPv6",
   "opciones": [
    {
     "t": "Los tipos de nodos que muestra la cátedra son IPv4-Only, IPv6-Only e IPv4/IPv6.",
     "v": true
    },
    {
     "t": "Windows Server 2012 usa una doble arquitectura de capa IP para soportar IPv4 e IPv6 en un único stack.",
     "v": true
    },
    {
     "t": "Windows Server 2012 usa dos stacks de protocolo separados, uno para IPv4 y otro para IPv6.",
     "v": false
    },
    {
     "t": "El registro Host (AAAA) es el de IPv6, y los PTR sirven para búsquedas inversas en los dos protocolos.",
     "v": true
    },
    {
     "t": "Un nodo IPv4/IPv6 sólo puede comunicarse con un nodo IPv6-Only si pasa por un servidor Teredo.",
     "v": false
    }
   ],
   "explicacion": "La p65 muestra tres tipos de nodo: IPv4-Only Node, IPv4/IPv6 Node e IPv6-Only Node. La p66 dice textual: \"doble Arquitectura de Capa IP para soportar IPv4 e IPv6, en un único stack del protocolo\", así que la afirmación de los dos stacks separados es falsa. La misma diapositiva da el registro de host A para IPv4, el de host AAAA para IPv6 y el PTR para los dos. Un nodo de doble capa habla IPv6 en forma nativa. Teredo es para cruzar una internet IPv4 a través de NAT (p71), no un paso obligado."
  },
  {
   "id": "m4-q37",
   "seccion": "m4-s23",
   "tema": "Tabla de prefijos",
   "pide": "falsas",
   "sobre": "la tabla de prefijos de coexistencia entre IPv4 e IPv6",
   "opciones": [
    {
     "t": "2002::/16 corresponde a 6to4, y 2001::/32 corresponde a Teredo.",
     "v": true
    },
    {
     "t": "2001::/32 corresponde a 6to4, y 2002::/16 corresponde a Teredo.",
     "v": false
    },
    {
     "t": "::1/128 es la loopback y tiene la mayor precedencia de la tabla (50).",
     "v": true
    },
    {
     "t": "fec0::/10 corresponde a Unique local y tiene precedencia 3.",
     "v": false
    },
    {
     "t": "Site local (fec0::/10) y 6Bone (3ffe::/16) figuran como obsoletos (depreciated).",
     "v": true
    }
   ],
   "explicacion": "En la tabla de la p67: ::1/128 loopback (50), ::/0 Default gateway (40), ::ffff:0:0/96 IPv4 compatible (10), 2002::/16 6to4 (7), 2001::/32 Teredo (5), FC00::/7 Unique local (3), y con precedencia 1 los obsoletos ::/96, fec0::/10 Site local y 3ffe::/16 6Bone. La afirmación que asigna 2001 a 6to4 y 2002 a Teredo los intercambia. La de fec0::/10 mezcla dos filas: Unique local con precedencia 3 es FC00::/7, y fec0::/10 es Site local, obsoleta, con precedencia 1."
  },
  {
   "id": "m4-q38",
   "seccion": "m4-s24",
   "tema": "Tunneling e ISATAP",
   "pide": "verdaderas",
   "sobre": "el tunneling IPv6 sobre IPv4 e ISATAP",
   "opciones": [
    {
     "t": "La tunelización IPv6 sobre IPv4 permite que hosts IPv6 se comuniquen a través de una red IPv4.",
     "v": true
    },
    {
     "t": "En el túnel, el paquete IPv6 completo se encapsula detrás de un encabezado IPv4.",
     "v": true
    },
    {
     "t": "ISATAP permite comunicaciones IPv6 sobre una intranet IPv4 y usa la dirección IPv4 dentro de la IPv6.",
     "v": true
    },
    {
     "t": "ISATAP da conectividad IPv6 sobre una internet IPv4 a través de NAT y necesita un servidor para iniciar.",
     "v": false
    },
    {
     "t": "ISATAP se habilita creando un registro AAAA llamado ISATAP con la dirección IPv6 del router ISATAP.",
     "v": false
    }
   ],
   "explicacion": "La definición de tunneling es textual de la p68, y el gráfico muestra el IPv6 Packet entero (header, extension headers, datos) metido detrás de un IPv4 header. La p69 dice que ISATAP permite comunicaciones IPv6 sobre una intranet IPv4, se habilita con un registro host ISATAP y usa la IPv4 como parte de la IPv6. Cruzar una internet IPv4 a través de NAT con un servidor que inicia la comunicación es Teredo (p71). En el TP4 el registro es un A que apunta a la IPv4 del router, no un AAAA con su IPv6."
  },
  {
   "id": "m4-q39",
   "seccion": "m4-s24",
   "tema": "6to4 y Teredo",
   "pide": "verdaderas",
   "sobre": "las tecnologías de transición 6to4 y Teredo",
   "opciones": [
    {
     "t": "6to4 permite conectividad IPv6 sobre una internet IPv4 y trabaja sitio a sitio o host a sitio.",
     "v": true
    },
    {
     "t": "6to4 se puede implementar junto con NAT, como así también Teredo.",
     "v": false
    },
    {
     "t": "Teredo da conectividad IPv6 sobre una internet IPv4 a través de NAT, y necesita un servidor Teredo.",
     "v": true
    },
    {
     "t": "6to4 usa el formato de dirección de red 2001:WWXX:YYZZ:Subnet_ID::/64.",
     "v": false
    },
    {
     "t": "Windows Server 2012 es por defecto cliente Teredo, y puede configurarse como servidor o de reenvío.",
     "v": true
    }
   ],
   "explicacion": "La p70 dice de 6to4: conectividad IPv6 sobre una internet IPv4, sitio a sitio o host a sitio, \"no se puede implementar junto con NAT\" y formato 2002:WWXX:YYZZ:Subnet_ID::/64. La afirmación compuesta sobre NAT es falsa en su primera mitad: Teredo sí funciona con NAT, 6to4 no. La del formato cambia 2002 por 2001, y 2001::/32 es Teredo (p67). La p71 dice que Teredo funciona a través de NAT, necesita un servidor Teredo, y que Windows Server es cliente por defecto y puede ser cliente, servidor o servidor de reenvío."
  },
  {
   "id": "m4-q40",
   "seccion": "m4-s24",
   "tema": "Comparación de transiciones",
   "pide": "falsas",
   "sobre": "ISATAP, 6to4 y Teredo",
   "opciones": [
    {
     "t": "ISATAP conecta todos los nodos a una única red IPv6.",
     "v": true
    },
    {
     "t": "Teredo se configura con el cmdlet Set-NetIsatapConfiguration.",
     "v": false
    },
    {
     "t": "En redes configuradas con dominio, Windows Server debe ser un cliente Teredo \"enterprise\".",
     "v": true
    },
    {
     "t": "6to4 trabaja sólo dentro de una intranet IPv4, mientras que ISATAP cruza la internet IPv4.",
     "v": false
    },
    {
     "t": "En una dirección ISATAP, la IPv4 del host se escribe en hexadecimal después del prefijo 2002.",
     "v": false
    }
   ],
   "explicacion": "La p69 dice que ISATAP conecta todos los nodos a una única red IPv6 y trabaja sobre una intranet IPv4. La p70 dice que 6to4 trabaja sobre una internet IPv4, así que la afirmación que los ubica al revés es falsa. Teredo se configura con Set-NetTeredoConfiguration (p71). Set-NetIsatapConfiguration existe, pero es el de ISATAP (TP4). El cliente \"enterprise\" en redes con dominio es textual de la p71. En ISATAP la IPv4 va al final, en decimal (::0:5EFE:192.168.137.133). El 2002 con la IPv4 en hexadecimal es el formato de 6to4."
  },
  {
   "id": "m4-r01",
   "seccion": "m4-s7",
   "tema": "Autorización del servidor DHCP",
   "pide": "cuales",
   "sobre": "Un administrador instala el rol DHCP Server en un servidor miembro del dominio, crea un ámbito para la red 192.168.10.0/24 con su rango de exclusión y la opción Router, y lo activa. Los clientes de esa red siguen sin recibir dirección. ¿Cuál de las siguientes afirmaciones describe correctamente la causa?",
   "opciones": [
    {
     "t": "Falta autorizar el servidor DHCP en Active Directory: un servidor no autorizado no responde las solicitudes aunque el ámbito esté configurado.",
     "v": true
    },
    {
     "t": "Falta crear una reserva para cada cliente de esa red, porque sin reservas el servidor no tiene a qué equipos asignarles las direcciones del ámbito.",
     "v": false
    },
    {
     "t": "Falta un agente de reenvío en esa misma red, porque un servidor DHCP nunca responde los pedidos broadcast que llegan desde su propia subred.",
     "v": false
    },
    {
     "t": "Falta agregar las cuentas de los usuarios al grupo DHCP Users, que es el que habilita a sus equipos a recibir direcciones del servidor.",
     "v": false
    }
   ],
   "explicacion": "Es el error del Primer Parcial con otro caso: configurar y activar el ámbito no alcanza, \"lo tenés que autorizar dentro de Active Directory\" (p23: el Servidor2 desautorizado no responde solicitudes). Las reservas son opcionales: atan una MAC a una IP, no son requisito para repartir. El agente de reenvío sirve para clientes de otra subred; decir que el servidor \"nunca\" atiende su propia subred es falso. DHCP Users da acceso de sólo lectura a la consola (p32), no tiene nada que ver con los clientes."
  },
  {
   "id": "m4-r02",
   "seccion": "m4-s10",
   "tema": "Servidores DHCP no autorizados",
   "pide": "cuales",
   "sobre": "En una empresa con dominio de Active Directory algunas PC empiezan a recibir direcciones de una red que no es la suya: alguien conectó a la red un router hogareño con DHCP habilitado. ¿Qué medida o medidas propone el material para evitar que cualquier servidor DHCP alquile direcciones?",
   "opciones": [
    {
     "t": "Desconectar de la red cualquier dispositivo que entregue direcciones IP en forma automática y que pueda afectar el funcionamiento de las PC clientes.",
     "v": true
    },
    {
     "t": "Deshabilitar o desautorizar en Active Directory a cualquier servidor DHCP que no deba entregar direcciones IP a los clientes de la red.",
     "v": true
    },
    {
     "t": "Habilitar NAP en el servidor DHCP autorizado, para que valide la \"sanidad\" de cualquier otro servidor DHCP que aparezca en la red.",
     "v": false
    },
    {
     "t": "Cargar las direcciones que entrega el router hogareño como rango de exclusión del ámbito, para que el servidor autorizado deje de competir con él.",
     "v": false
    }
   ],
   "explicacion": "La p31 lista tres medidas contra servidores no deseados: desautorizar en AD los que no deban entregar direcciones, desconectar los dispositivos que entreguen IP automáticamente y deshabilitar el servicio donde los ámbitos no estén bien configurados; las dos marcadas salen de ahí. NAP existe en el material, pero en la p30 es para validar la sanidad de las computadoras cliente, no de servidores. Un rango de exclusión sólo saca direcciones del reparto del propio servidor; no frena al router intruso."
  },
  {
   "id": "m4-r03",
   "seccion": "m4-s10",
   "tema": "Estadísticas DHCP",
   "pide": "cuales",
   "sobre": "Un administrador necesita saber cuántas direcciones libres le quedan a un ámbito en particular y, además, cuántos mensajes Discover recibió el servidor desde que arrancó. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   "opciones": [
    {
     "t": "El servidor DHCP tiene estadísticas de uso tanto a nivel servidor como a nivel ámbito, así que puede consultar los dos datos desde la consola.",
     "v": true
    },
    {
     "t": "Las estadísticas se colectan exclusivamente a nivel servidor; el uso de un ámbito en particular se calcula a mano a partir de la base de datos.",
     "v": false
    },
    {
     "t": "Las estadísticas se colectan sólo a nivel ámbito; el servidor no lleva contadores propios de los mensajes que intercambia con los clientes.",
     "v": false
    },
    {
     "t": "Hay que habilitar el registro de auditoría, que es la única herramienta de monitoreo que trae el rol para ver esos datos del servidor DHCP.",
     "v": false
    }
   ],
   "explicacion": "Fue una opción verdadera del Primer Parcial (\"Esa sí es verdad\") y es la definición de la p33: las estadísticas \"pueden ser colectadas a nivel servidor o a nivel de ámbito de alquiler\". La ventana Server Statistics muestra Discovers, Offers, Requests y Acks, además de In Use y Available. Las afirmaciones con \"exclusivamente\" a nivel servidor o \"sólo\" a nivel ámbito recortan una de las dos mitades. La auditoría existe (p30), pero no es \"la única herramienta\" ni es la que da estos contadores."
  },
  {
   "id": "m4-r04",
   "seccion": "m4-s8",
   "tema": "Reservas DHCP",
   "pide": "cuales",
   "sobre": "Una empresa necesita que su impresora de red, su servidor de archivos y la notebook de un gerente, que también se conecta en redes de afuera, tengan siempre la misma dirección dentro de la empresa. ¿Qué afirmación o afirmaciones sobre cómo resolverlo con DHCP son correctas?",
   "opciones": [
    {
     "t": "Se puede reservar una IP para la impresora indicando su MAC address y otra IP distinta para el servidor de archivos indicando la MAC del servidor.",
     "v": true
    },
    {
     "t": "A la notebook le conviene una reserva y no una IP estática, porque así sigue tomando su configuración por DHCP y anda también fuera de la empresa.",
     "v": true
    },
    {
     "t": "Las reservas se definen con el nombre NetBIOS de cada equipo, así el equipo conserva su dirección aunque se le cambie la placa de red.",
     "v": false
    },
    {
     "t": "Conviene cargar las tres direcciones como rango de exclusión, porque el servidor entrega las direcciones excluidas siempre a los mismos equipos.",
     "v": false
    }
   ],
   "explicacion": "La reserva de la impresora y del servidor de archivos por MAC address fue una opción correcta del Primer Parcial (\"Esa está bien\"), y la p25 muestra la tabla MAC → IP. La notebook es el caso del TP3: con reserva sigue en DHCP y funciona en cualquier red; con IP estática no andaría afuera. La reserva se define por MAC, no por nombre NetBIOS. El rango de exclusión hace lo contrario de lo que dice la opción: esas direcciones no se entregan a nadie, se configuran a mano."
  },
  {
   "id": "m4-r05",
   "seccion": "m4-s10",
   "tema": "Seguridad de DHCP",
   "pide": "cuales",
   "sobre": "Un auditor revisa cómo se protege el servicio DHCP de una empresa. ¿Cuál o cuáles de las siguientes afirmaciones son correctas según el material?",
   "opciones": [
    {
     "t": "Para evitar alquileres a equipos no autorizados se habilita el registro de auditoría en cada servidor DHCP y se revisan esos registros con regularidad.",
     "v": true
    },
    {
     "t": "El servidor DHCP de Windows Server 2012 puede entregar las direcciones en forma segura, encriptando la concesión para que sólo la lea el cliente.",
     "v": false
    },
    {
     "t": "Un servidor DHCP autorizado en Active Directory valida el usuario y la contraseña de cada equipo antes de entregarle una dirección IP.",
     "v": false
    },
    {
     "t": "El grupo DHCP Administrators da acceso de sólo lectura a la consola, y por eso es el grupo indicado para delegar la consulta del servicio.",
     "v": false
    }
   ],
   "explicacion": "La auditoría por servidor y su revisión periódica son dos medidas textuales de la p30. La entrega \"encriptando\" fue una opción falsa del Primer Parcial (el profesor: \"no\"): DHCP no cifra la concesión. Validar usuario y contraseña es lo que hace la autenticación contra un directorio (M7), no la autorización del servidor DHCP, que sólo registra al servidor en AD. Los grupos están cruzados: DHCP Administrators puede ver y modificar todo; el de sólo lectura es DHCP Users (p32)."
  },
  {
   "id": "m4-r06",
   "seccion": "m4-s7",
   "tema": "Agente de reenvío DHCP",
   "pide": "cuales",
   "sobre": "Una empresa tiene un único servidor DHCP en la subred del centro de cómputos. Agrega una subred nueva, separada por un router, con 80 PC que deben tomar su dirección en forma dinámica, y no quiere instalar otro servidor. ¿Qué componente o componentes resuelven el problema?",
   "opciones": [
    {
     "t": "Un agente de reenvío DHCP en la subred nueva, que captura los pedidos broadcast de los clientes y los reenvía en unicast al servidor DHCP.",
     "v": true
    },
    {
     "t": "Configurar el router para que reenvíe todos los broadcast entre las subredes, así los pedidos de los clientes llegan solos al servidor DHCP.",
     "v": false
    },
    {
     "t": "Autorizar en Active Directory a cada una de las 80 PC de la subred nueva, porque el servidor DHCP sólo responde a clientes autorizados.",
     "v": false
    },
    {
     "t": "Un servidor DNS con un forwarder en la subred nueva, que traduce los pedidos de los clientes y se los envía al servidor DHCP de la empresa.",
     "v": false
    }
   ],
   "explicacion": "Es el caso que explicó el profesor en la consulta: los pedidos de los clientes son broadcast y \"los routers descartan los paquetes de broadcast\", por eso en una red sin servidor DHCP se configura un agente de reenvío que los convierte en unicast hacia el servidor (p22). Que el router pase todos los broadcast es justo lo que no hace. La autorización es para servidores DHCP, no para clientes. Un forwarder es de DNS: resuelve nombres externos, no reenvía pedidos de dirección."
  },
  {
   "id": "m4-r07",
   "seccion": "m4-s7",
   "tema": "Agente de reenvío DHCP",
   "pide": "cuales",
   "sobre": "¿Cuál o cuáles de las siguientes afirmaciones sobre el agente de reenvío DHCP son correctas?",
   "opciones": [
    {
     "t": "Hace falta porque los pedidos de los clientes DHCP son broadcast y los routers descartan el broadcast.",
     "v": true
    },
    {
     "t": "Reenvía los pedidos de los clientes DHCP de una subred en la que no hay un servidor DHCP.",
     "v": true
    },
    {
     "t": "Entre el agente de reenvío y el servidor DHCP los mensajes viajan en unicast, en los dos sentidos.",
     "v": true
    },
    {
     "t": "Sólo funciona si el cliente y el servidor DHCP son del mismo dominio, porque el agente valida la cuenta de equipo.",
     "v": false
    },
    {
     "t": "Reemplaza la autorización: con un agente de reenvío, el servidor DHCP no necesita autorizarse.",
     "v": false
    }
   ],
   "explicacion": "Las tres correctas son textuales del profesor en la consulta y coinciden con la p22: broadcast que los routers descartan, reenvío para una red sin servidor DHCP, y unicast del agente al servidor y del servidor al agente. El profesor dijo que el agente \"no está relacionado directamente con el concepto de dominio\", así que la opción del mismo dominio es falsa. La autorización no se reemplaza: \"cada vez que se crea un servidor de DHCP lo debe autorizar el administrador del dominio\"."
  },
  {
   "id": "m4-r08",
   "seccion": "m4-s12",
   "tema": "Registros DNS: nombre a IP",
   "pide": "cuales",
   "sobre": "Una aplicación conoce el nombre de host de un servidor que tiene configuradas una dirección IPv4 y una IPv6, y necesita obtener sus direcciones IP. ¿Qué tipo o tipos de registro DNS se usan para esa resolución?",
   "opciones": [
    {
     "t": "El registro A, que asocia el nombre de host con su dirección IPv4.",
     "v": true
    },
    {
     "t": "El registro AAAA, que asocia el nombre de host con su dirección IPv6.",
     "v": true
    },
    {
     "t": "El registro PTR, que va debajo de la zona de búsqueda inversa in-addr.arpa.",
     "v": false
    },
    {
     "t": "El registro SOA, que identifica al servidor primario de la zona.",
     "v": false
    }
   ],
   "explicacion": "El profesor lo dijo al corregir el Primer Parcial: A resuelve la IPv4 y AAAA la IPv6, \"son los únicos dos registros\" que resuelven la IP de un nombre de host (la p66 llama Host A al registro de IPv4 y Host AAAA al de IPv6). PTR existe y va bajo in-addr.arpa, pero es \"para la operación inversa\": no responde la pregunta. El SOA también es real (la p50 lo usa para identificar el servidor primario), pero no es el registro que da la IP del host pedido."
  },
  {
   "id": "m4-r09",
   "seccion": "m4-s12",
   "tema": "Registro MX",
   "pide": "cuales",
   "sobre": "Una empresa deja de recibir correo desde afuera. Su servidor de correo funciona y responde dentro de la red, y el administrador sospecha que la zona DNS del dominio perdió un registro. ¿Cuál de los siguientes registros es el que permite ubicar el servidor de correo del dominio?",
   "opciones": [
    {
     "t": "El registro MX de la zona del dominio, el que DNS usa para ubicar el servidor de mail durante la entrega de e-mail.",
     "v": true
    },
    {
     "t": "El registro NS de la zona, el que identifica a los servidores de nombres que tienen autoridad sobre el dominio.",
     "v": false
    },
    {
     "t": "El registro CNAME del servidor de correo, que es el que consultan los servidores remotos para entregarle los mensajes.",
     "v": false
    },
    {
     "t": "El registro SRV, porque es el que usa DNS para ubicar los servidores de mail y los controladores de dominio.",
     "v": false
    }
   ],
   "explicacion": "Es el caso que contó el profesor en la consulta: a un cliente le habían borrado el registro MX y no entraban ni salían correos. MX es el registro del servidor de correo del dominio: con él DNS cumple el uso de \"ubicar servidores de mail durante la entrega de e-mail\" (p37). NS identifica servidores de nombres, no de correo. CNAME es un alias de otro nombre. SRV ubica servicios como los controladores de dominio, pero no es el que se usa para el correo."
  },
  {
   "id": "m4-r10",
   "seccion": "m4-s13",
   "tema": "Solución de problemas DNS",
   "pide": "cuales",
   "sobre": "Los clientes de una empresa no resuelven un nombre de la zona interna y el administrador tiene que encontrar el problema. ¿Qué afirmación o afirmaciones sobre la solución de problemas de DNS son correctas?",
   "opciones": [
    {
     "t": "nslookup es una de las herramientas comunes para resolver problemas de DNS y permite recorrer los registros de las zonas.",
     "v": true
    },
    {
     "t": "Se limpia la caché DNS antes de empezar, porque el cliente responde desde su caché antes de preguntarle al servidor DNS.",
     "v": true
    },
    {
     "t": "nslookup sólo funciona con zonas integradas en Active Directory; con una zona primaria común sólo sirve DNS Manager.",
     "v": false
    },
    {
     "t": "El archivo hosts se lee recién después de LLMNR, así que no sirve para buscar errores de resolución de nombres.",
     "v": false
    }
   ],
   "explicacion": "La p42 nombra Nslookup entre las herramientas comunes y el profesor la destacó como \"una herramienta muy poderosa\" para recorrer las bases de datos de DNS. La misma p42 pide limpiar la caché antes de empezar, y la p41 explica por qué: la caché y el archivo hosts se revisan antes que el servidor DNS. Por ese mismo orden es falso que hosts vaya después de LLMNR, y la p42 pide usarlo para buscar errores. nslookup no depende del tipo de zona."
  },
  {
   "id": "m4-r11",
   "seccion": "m4-s12",
   "tema": "Zona de búsqueda inversa",
   "pide": "cuales",
   "sobre": "Un administrador crea la zona de búsqueda inversa para la red de la empresa. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   "opciones": [
    {
     "t": "En IPv4 los registros PTR van debajo de una zona llamada in-addr.arpa, y en IPv6 la zona inversa es ip6.arpa.",
     "v": true
    },
    {
     "t": "Los registros PTR existen sólo para IPv4; en IPv6 la búsqueda inversa se hace con registros AAAA de la zona directa.",
     "v": false
    },
    {
     "t": "La zona inversa contiene los registros A, MX, SRV, NS, SOA y CNAME, y la zona directa contiene únicamente los PTR.",
     "v": false
    },
    {
     "t": "La zona in-addr.arpa la crea cada cliente DHCP en forma automática cuando hace una actualización dinámica segura.",
     "v": false
    }
   ],
   "explicacion": "El profesor dijo que PTR \"va debajo de una zona que se llama in-addr.arpa\", y la p57 da IN-ADDR.ARPA para IPv4 e IP6.ARPA para IPv6. La p66 dice que hay PTR \"tanto en IPv4 e IPv6\", así que la de sólo IPv4 es falsa. La de los registros está invertida: según la p38 A, MX, SRV, NS, SOA y CNAME van en la zona directa y PTR en la inversa. La actualización dinámica (p50) actualiza registros en una zona que ya existe; no crea zonas."
  },
  {
   "id": "m4-r12",
   "seccion": "m4-s11",
   "tema": "Usos de DNS",
   "pide": "cuales",
   "sobre": "Una empresa instala su primer controlador de dominio y, con él, el servidor DNS. ¿Para qué uso o usos sirve DNS según el material?",
   "opciones": [
    {
     "t": "Para resolver nombres de hosts a direcciones IP, por ejemplo el del servidor de archivos de la empresa.",
     "v": true
    },
    {
     "t": "Para ubicar controladores de dominio y servidores de catálogo global cuando un equipo inicia sesión.",
     "v": true
    },
    {
     "t": "Para ubicar servidores de mail durante la entrega de e-mail hacia el dominio de la empresa.",
     "v": true
    },
    {
     "t": "Para entregarles a los clientes la dirección del router y del servidor DNS junto con su IP.",
     "v": false
    },
    {
     "t": "Para autorizar a los servidores DHCP del dominio, registrándolos en una zona DNS propia.",
     "v": false
    }
   ],
   "explicacion": "La p37 lista los usos de DNS: resolver nombres de hosts a IP, ubicar controladores de dominio y servidores de catálogo global, resolver IP a nombres y ubicar servidores de mail; tres de esas frases son las correctas. Entregar router y DNS junto con la IP es lo que hacen las opciones de DHCP (p26), no DNS. La autorización de DHCP registra el servicio en Active Directory (p23), no en una zona DNS."
  },
  {
   "id": "m4-r13",
   "seccion": "m4-s17",
   "tema": "Abreviación de direcciones IPv6",
   "pide": "cuales",
   "sobre": "Un administrador tiene que escribir en forma abreviada la dirección 2031:0000:130F:0000:0000:09C0:876A:130B. ¿Cuál de las siguientes escrituras es correcta?",
   "opciones": [
    {
     "t": "2031:0:130F::9C0:876A:130B",
     "v": true
    },
    {
     "t": "2031::130F::9C0:876A:130B",
     "v": false
    },
    {
     "t": "2031:0:13F::9C0:876A:130B",
     "v": false
    },
    {
     "t": "2031:130F::9C0:876A:130B",
     "v": false
    },
    {
     "t": "2031:0:130F:::9C0:876A:130B",
     "v": false
    }
   ],
   "explicacion": "La regla de la p59: los ceros a la izquierda pueden suprimirse y los ceros sucesivos se representan con :: una sola vez. La correcta es la abreviación que trae la misma diapositiva. La que usa :: dos veces es el contraejemplo de la p59: no se sabe cuántos bloques reemplaza cada uno. 13F cambia el bloque 130F, porque ese cero no está a la izquierda. La que empieza 2031:130F:: pierde el bloque 0000 que está entre 2031 y 130F: al expandirla da otra dirección. Tres dos puntos seguidos (:::) no existen en la notación: el :: es la única forma de abreviar ceros."
  },
  {
   "id": "m4-r14",
   "seccion": "m4-s17",
   "tema": "Formato de direcciones IPv6",
   "pide": "cuales",
   "sobre": "¿Cuál o cuáles de las siguientes direcciones IPv6 están escritas respetando las reglas de formato de la cátedra?",
   "opciones": [
    {
     "t": "FF01::1",
     "v": true
    },
    {
     "t": "2001:404:1:1000::EF0:BC00",
     "v": true
    },
    {
     "t": "2001:DB8::2F3B::9C5A",
     "v": false
    },
    {
     "t": "2001:0DB8:0000:2F3B:02AA:00FF:FE28",
     "v": false
    }
   ],
   "explicacion": "FF01::1 es un ejemplo textual de la p59. 2001:404:1:1000::EF0:BC00 tiene seis bloques escritos y un :: que vale por los dos que faltan: es válida (fue una de las direcciones del examen modelo). 2001:DB8::2F3B::9C5A usa :: dos veces, lo que la p59 prohíbe. La última no tiene :: y tiene sólo siete bloques: sin :: tienen que ser exactamente ocho de 16 bits."
  },
  {
   "id": "m4-r15",
   "seccion": "m4-s18",
   "tema": "Direcciones IPv6 especiales",
   "pide": "cuales",
   "sobre": "Un técnico acostumbrado a IPv4 busca en IPv6 el equivalente del broadcast 255.255.255.255. ¿Cuál de las siguientes afirmaciones describe correctamente lo que dice la tabla de direcciones especiales?",
   "opciones": [
    {
     "t": "IPv6 no tiene broadcast: en su lugar usa multicast, cuyo prefijo es FF00::/8.",
     "v": true
    },
    {
     "t": "El broadcast de IPv6 es FF00::/8, que equivale a 255.255.255.255 de IPv4.",
     "v": false
    },
    {
     "t": "El broadcast de IPv6 es ::, el equivalente en IPv6 de la dirección 0.0.0.0.",
     "v": false
    },
    {
     "t": "El broadcast de IPv6 es FE80::/64, porque la link-local reemplaza siempre al broadcast.",
     "v": false
    }
   ],
   "explicacion": "La tabla de la p60 dice para broadcast \"Uses multicasts instead\": IPv6 no tiene broadcast, y el multicast es FF00::/8 (equivalente a 224.0.0.0/4). Decir que FF00::/8 es el broadcast confunde las dos filas. :: es la no especificada, equivalente a 0.0.0.0. La link-local (FE80::/64, la autoconfigurada) se usa \"en algunas ocasiones\" en lugar del broadcast según la p63; el \"siempre\" la vuelve falsa."
  },
  {
   "id": "m4-r16",
   "seccion": "m4-s18",
   "tema": "Equivalencias IPv4 / IPv6",
   "pide": "cuales",
   "sobre": "¿Cuál o cuáles de las siguientes equivalencias entre direcciones especiales de IPv4 e IPv6 son correctas según la tabla de la cátedra?",
   "opciones": [
    {
     "t": "Loopback: 127.0.0.1 en IPv4 y ::1 en IPv6.",
     "v": true
    },
    {
     "t": "No especificada: 0.0.0.0 en IPv4 y :: en IPv6.",
     "v": true
    },
    {
     "t": "Autoconfigurada: 169.254.0.0/16 en IPv4 y FE80::/64 en IPv6.",
     "v": true
    },
    {
     "t": "Multicast: 224.0.0.0/4 en IPv4 y FD00::/8 en IPv6, para grupos de interfaces.",
     "v": false
    },
    {
     "t": "Loopback: 127.0.0.1 en IPv4 y :: en IPv6.",
     "v": false
    }
   ],
   "explicacion": "Las tres primeras son filas textuales de la tabla de la p60: loopback 127.0.0.1 y ::1, no especificada 0.0.0.0 y ::, autoconfigurada 169.254.0.0/16 y FE80::/64. El multicast de IPv6 es FF00::/8; FD00::/8 es el prefijo de la Unicast Local Única (p62). La última invierte las dos direcciones: :: es la no especificada y ::1 la loopback."
  },
  {
   "id": "m4-r17",
   "seccion": "m4-s19",
   "tema": "Unicast Global",
   "pide": "cuales",
   "sobre": "Una empresa recibe de su proveedor un prefijo IPv6 de 48 bits y tiene que armar subredes internas para sus sedes. ¿Cuál o cuáles de las siguientes afirmaciones sobre la dirección Unicast Global que va a usar son correctas?",
   "opciones": [
    {
     "t": "Comienza con 2 o con 3 (2000::/3) y reserva 16 bits de Subnet ID para que la organización arme sus subredes.",
     "v": true
    },
    {
     "t": "Comienza con FD y reserva 40 bits de Organization ID, que la propia empresa genera en forma aleatoria.",
     "v": false
    },
    {
     "t": "Comienza con 2 o con 3, y la IANA asigna también los 16 bits de Subnet ID de cada sede de la organización.",
     "v": false
    },
    {
     "t": "Comienza con 2 o con 3 y reserva 16 bits para el Interface ID, el que identifica la interfaz del cliente.",
     "v": false
    }
   ],
   "explicacion": "La p61 define la Unicast Global: ruteable, reserva 16 bits para subnetting interno y comienza con 2 o 3 (2000::/3); la estructura es 3 + 45 + 16 + 64. FD con 40 bits de Organization ID aleatorio es la Unicast Local Única (p62), no la global. Los 16 bits de Subnet ID son \"Subnet bits for organizations\": los define la organización, no la IANA. El Interface ID tiene 64 bits; los 16 son de subred."
  },
  {
   "id": "m4-r18",
   "seccion": "m4-s19",
   "tema": "Estructura de la Unicast Global",
   "pide": "cuales",
   "sobre": "¿Qué afirmación o afirmaciones sobre la estructura de una dirección Unicast Global son correctas?",
   "opciones": [
    {
     "t": "Los primeros 3 bits son 001 y son el prefijo que administra la IANA (Prefix managed by IANA).",
     "v": true
    },
    {
     "t": "El Global Routing Prefix tiene 45 bits y es el prefijo asignado a los ISP de nivel superior.",
     "v": true
    },
    {
     "t": "El Interface ID tiene 16 bits y el Subnet ID 64, para que la organización tenga muchas más subredes.",
     "v": false
    },
    {
     "t": "Toda dirección que empieza con 2001: es Teredo, así que no puede ser una Unicast Global.",
     "v": false
    }
   ],
   "explicacion": "El gráfico de la p61 da 3 bits 001 \"Prefix managed by IANA\", 45 bits de Global Routing Prefix \"assigned to top-level ISPs\", 16 de Subnet ID y 64 de Interface ID. La tercera invierte los tamaños: 16 son de subred y 64 de interfaz. Teredo es 2001::/32, es decir 2001:0000 (p67); una dirección como 2001:DB8:… o 2001:404:… empieza con 2001 y es unicast global igual."
  },
  {
   "id": "m4-r19",
   "seccion": "m4-s20",
   "tema": "Unicast Local Única",
   "pide": "cuales",
   "sobre": "Una organización quiere direccionar en IPv6 su red interna, con subredes, sin depender del proveedor y sin que esas direcciones se ruteen en Internet, como hacía con 192.168.0.0/16. ¿Cuál de las siguientes afirmaciones describe correctamente el tipo de dirección que le corresponde?",
   "opciones": [
    {
     "t": "Unicast Local Única: empieza con FD, usa un Organization ID aleatorio de 40 bits y 16 bits de Subnet ID.",
     "v": true
    },
    {
     "t": "Unicast Link-Local: empieza con FE80, la genera cada host y arma las subredes con su Id de Zona.",
     "v": false
    },
    {
     "t": "Site local fec0::/10: es la dirección privada vigente de IPv6 según la tabla de prefijos de la cátedra.",
     "v": false
    },
    {
     "t": "Unicast Global: empieza con 2 o 3 y, sin ISP, la organización elige libremente su propio Global Routing Prefix.",
     "v": false
    }
   ],
   "explicacion": "La p62 dice que la Unicast Local Única es \"equivalente a las direcciones IP privadas\", con ID de organización aleatorio y 16 bits de subred (estructura 8 + 40 + 16 + 64, prefijo FD00::/8). La link-local no tiene subredes: el Id de Zona identifica la interfaz, no la subred. fec0::/10 figura en la p67 como Site local \"depreciated\", o sea obsoleta. El Global Routing Prefix lo asignan los ISP (p61); la organización no lo elige."
  },
  {
   "id": "m4-r20",
   "seccion": "m4-s20",
   "tema": "Unicast Local Única",
   "pide": "cuales",
   "sobre": "¿Cuál o cuáles de las siguientes afirmaciones sobre las direcciones Unicast Local Única son correctas?",
   "opciones": [
    {
     "t": "Son equivalentes a las direcciones IP privadas de IPv4, como 10.0.0.0/8.",
     "v": true
    },
    {
     "t": "Requieren un ID de organización para ser generadas en forma aleatoria.",
     "v": true
    },
    {
     "t": "Utilizan 16 bits de Subnet ID para el subdireccionamiento interno.",
     "v": true
    },
    {
     "t": "Las generan automáticamente todos los hosts IPv6, como APIPA en IPv4.",
     "v": false
    }
   ],
   "explicacion": "Las tres primeras son las tres características textuales de la p62, con el ejemplo de privada de la p9 (10.0.0.0/8). La última describe a la link-local de la p63, que \"son generadas automáticamente por todos los host IPv6\" y se parecen a APIPA. Confundir ULA con link-local es el error que anula la respuesta en las preguntas de desarrollo que compararon las dos (P25-T1 D5 y R24-T2 D3)."
  },
  {
   "id": "m4-r21",
   "seccion": "m4-s21",
   "tema": "Unicast Link-Local e Id de Zona",
   "pide": "cuales",
   "sobre": "Al ejecutar ipconfig en un servidor con dos placas de red aparecen fe80::2b0:d0ff:fee9:4143%3 y fe80::94bd:21cf:4080:e612%2. ¿Cuál o cuáles de las siguientes afirmaciones sobre esas direcciones son correctas?",
   "opciones": [
    {
     "t": "Son link-local generadas automáticamente, y el número que sigue al % es el Id de Zona que identifica la interfaz.",
     "v": true
    },
    {
     "t": "Son link-local asignadas por el servidor DHCPv6, y el número que sigue al % es la cantidad de concesiones vigentes.",
     "v": false
    },
    {
     "t": "Son Unicast Local Única, y el número que sigue al % identifica la subred de 16 bits que eligió la organización.",
     "v": false
    },
    {
     "t": "Son link-local ruteables en Internet, y el número que sigue al % indica la longitud del prefijo de la dirección.",
     "v": false
    }
   ],
   "explicacion": "Las dos direcciones son los ejemplos de la p63: link-local, generadas automáticamente por todo host IPv6, que \"incluye el Id de Zona que identifica la interface\" (el %3 y el %2). No las asigna DHCPv6: el host se las genera solo. No son ULA, porque empiezan con FE80 y no con FD. Una link-local no se rutea fuera del enlace, y la longitud del prefijo se escribe con /, no con %."
  },
  {
   "id": "m4-r22",
   "seccion": "m4-s21",
   "tema": "Unicast Link-Local",
   "pide": "cuales",
   "sobre": "¿Qué afirmación o afirmaciones sobre las direcciones Unicast Link-Local son correctas?",
   "opciones": [
    {
     "t": "Son similares a las direcciones IPv4 que genera el protocolo APIPA.",
     "v": true
    },
    {
     "t": "En algunas ocasiones se usan en lugar del broadcast, que IPv6 no tiene.",
     "v": true
    },
    {
     "t": "Reservan 16 bits para subnetting interno, como la Unicast Global.",
     "v": false
    },
    {
     "t": "Sólo las genera un host que no encontró en el enlace ni un router IPv6 ni un servidor DHCPv6.",
     "v": false
    }
   ],
   "explicacion": "Las dos primeras son características textuales de la p63. La estructura de la link-local es 10 bits de prefijo, 54 bits en cero y 64 de Interface ID: no tiene Subnet ID, a diferencia de la global y la ULA. La p63 dice que son generadas \"por todos los host IPv6\", no sólo por los que no encuentran router o servidor; en la p64 la link-local es lo primero que tiene el cliente antes de hablar con el router."
  },
  {
   "id": "m4-r23",
   "seccion": "m4-s23",
   "tema": "Doble capa IP",
   "pide": "cuales",
   "sobre": "Un servidor Windows Server 2012 tiene configuradas IPv4 e IPv6 en la misma placa de red. ¿Cuál de las siguientes afirmaciones describe correctamente cómo soporta los dos protocolos?",
   "opciones": [
    {
     "t": "Usa una doble arquitectura de capa IP en un único stack, y en DNS se registra con Host (A) y Host (AAAA).",
     "v": true
    },
    {
     "t": "Usa dos stacks de protocolo separados, uno por versión, y en DNS un único registro A sirve para las dos.",
     "v": false
    },
    {
     "t": "Usa un túnel ISATAP interno para traducir IPv6 a IPv4, porque el sistema no trae un stack IPv6 nativo.",
     "v": false
    },
    {
     "t": "Usa doble capa IP, pero los PTR existen sólo para IPv4: la búsqueda inversa no se hace en IPv6.",
     "v": false
    }
   ],
   "explicacion": "La p66: Windows Server 2012 \"usa una doble Arquitectura de Capa IP para soportar IPv4 e IPv6, en un único stack del protocolo\"; el registro Host A es el de IPv4 y el Host AAAA el de IPv6, y hay PTR \"tanto en IPv4 e IPv6\". Por eso fallan los dos stacks separados, el registro A único y los PTR sólo para IPv4. ISATAP es una tecnología de transición para cruzar una intranet IPv4 (p69), no la forma en que el sistema habla IPv6."
  },
  {
   "id": "m4-r24",
   "seccion": "m4-s23",
   "tema": "Tipos de nodos",
   "pide": "cuales",
   "sobre": "¿Qué tipo o tipos de nodo muestra la cátedra en el gráfico de coexistencia entre IPv4 e IPv6?",
   "opciones": [
    {
     "t": "IPv4-Only Node, que habla sólo IPv4 y está en la red IPv4.",
     "v": true
    },
    {
     "t": "IPv4/IPv6 Node, que habla los dos protocolos con la doble capa IP.",
     "v": true
    },
    {
     "t": "IPv6-Only Node, que habla sólo IPv6 y está en la red IPv6.",
     "v": true
    },
    {
     "t": "Teredo-Only Node, que habla IPv6 sólo a través de NAT.",
     "v": false
    },
    {
     "t": "Nodo traductor, que convierte los paquetes IPv4 en IPv6 sin usar tunneling.",
     "v": false
    }
   ],
   "explicacion": "La p65 muestra tres tipos de nodo: IPv4-Only, IPv4/IPv6 e IPv6-Only, con una red IPv4 y una IPv6 unidas por un router. Teredo es una tecnología de transición (p71), no un tipo de nodo: un cliente Teredo es un nodo IPv4/IPv6. El material no presenta ningún nodo traductor; los mecanismos de convivencia que da son la doble capa IP (p66) y el tunneling IPv6 sobre IPv4 (p68)."
  },
  {
   "id": "m4-r25",
   "seccion": "m4-s24",
   "tema": "6to4 y Teredo",
   "pide": "cuales",
   "sobre": "Una sucursal sale a Internet a través de un router que hace NAT y sólo tiene una dirección IPv4 privada. Necesita conectividad IPv6 sobre la internet IPv4. ¿Cuál o cuáles de las siguientes tecnologías de transición sirven para ese caso?",
   "opciones": [
    {
     "t": "Teredo, que permite conectividad IPv6 sobre una internet IPv4 a través de NAT y necesita un servidor Teredo para iniciar.",
     "v": true
    },
    {
     "t": "6to4, que permite conectividad IPv6 sobre una internet IPv4 y trabaja sitio a sitio o host a sitio, también detrás de NAT.",
     "v": false
    },
    {
     "t": "ISATAP, que conecta todos los nodos a una única red IPv6 y está pensada para cruzar la internet IPv4 a través de NAT.",
     "v": false
    },
    {
     "t": "Doble capa IP en el router, que por sí sola permite que los paquetes IPv6 crucen la internet IPv4 sin encapsularse.",
     "v": false
    }
   ],
   "explicacion": "Teredo es la que \"permite conectividad IPv6 sobre una internet IPv4 a través de NAT\" y necesita un servidor Teredo (p71). 6to4 trabaja sitio a sitio o host a sitio, pero la p70 dice que \"no se puede implementar junto con NAT\": el agregado detrás de NAT la vuelve falsa. ISATAP es para una intranet IPv4 (p69), no para Internet. La doble capa sola no cruza una red IPv4: para eso está el tunneling (p68)."
  },
  {
   "id": "m4-r26",
   "seccion": "m4-s24",
   "tema": "Tecnologías de transición",
   "pide": "cuales",
   "sobre": "¿Cuál o cuáles de las siguientes afirmaciones sobre las tecnologías de transición de IPv4 a IPv6 son correctas?",
   "opciones": [
    {
     "t": "ISATAP permite comunicaciones IPv6 sobre una intranet IPv4 y usa la dirección IPv4 como parte de la dirección IPv6.",
     "v": true
    },
    {
     "t": "6to4 usa el formato de dirección de red 2002:WWXX:YYZZ:Subnet_ID::/64.",
     "v": true
    },
    {
     "t": "Teredo se configura con el cmdlet Set-NetTeredoConfiguration y Windows Server 2012 es cliente Teredo por defecto.",
     "v": true
    },
    {
     "t": "El prefijo de Teredo es 2002::/16 y el de 6to4 es 2001::/32, según la tabla de prefijos de la cátedra.",
     "v": false
    },
    {
     "t": "ISATAP se habilita configurando en la zona DNS de la empresa un registro MX llamado ISATAP.",
     "v": false
    }
   ],
   "explicacion": "Las tres correctas son textuales: ISATAP en la p69, el formato de 6to4 en la p70 y Teredo en la p71 (cmdlet y \"por defecto es un cliente Teredo\"). La tabla de la p67 da 2002::/16 para 6to4 y 2001::/32 para Teredo: la opción los tiene cruzados. ISATAP se habilita con un registro host (en el TP4, un registro A llamado ISATAP que apunta al router), no con un MX, que es el registro del servidor de correo."
  },
  {
   "id": "m4-r27",
   "seccion": "m4-s24",
   "tema": "Tunneling IPv6 sobre IPv4",
   "pide": "cuales",
   "sobre": "Dos redes IPv6 de una misma empresa están separadas por una intranet que sólo entiende IPv4. ¿Cuál o cuáles de las siguientes afirmaciones sobre el tunneling IPv6 sobre IPv4 son correctas?",
   "opciones": [
    {
     "t": "El paquete IPv6 entero se encapsula dentro de un paquete IPv4 con su propio encabezado IPv4, y los routers del camino sólo ven ese encabezado.",
     "v": true
    },
    {
     "t": "El router traduce cada encabezado IPv6 a un encabezado IPv4 equivalente y descarta los encabezados de extensión, que IPv4 no entiende.",
     "v": false
    },
    {
     "t": "El host IPv6 se genera una dirección link-local por cada router IPv4 del camino, y con esas direcciones atraviesa la intranet IPv4.",
     "v": false
    },
    {
     "t": "Cada router IPv4 del camino necesita tener IPv6 habilitado en la placa de red, igual que lo exige LLMNR para funcionar en IPv4.",
     "v": false
    }
   ],
   "explicacion": "La p68 define que la tunelización \"permite que host IPv6 se comuniquen a través de una red IPv4\" y el gráfico muestra el paquete IPv6 completo (encabezado, encabezados de extensión y datos) adentro de un paquete IPv4 con su encabezado. No hay traducción ni se descartan los encabezados de extensión. La link-local sólo vale en el enlace local. El requisito de IPv6 habilitado en la placa es de LLMNR (p40), no de los routers de un túnel."
  },
  {
   "id": "m4-r28",
   "seccion": "m4-s8",
   "tema": "Ámbito DHCP",
   "pide": "cuales",
   "sobre": "Un administrador crea el ámbito \"Sucursal Norte\" para la red 192.168.5.0/24, con rango de .2 a .200; los servidores y las impresoras tienen IP fija entre .2 y .10 y la puerta de enlace es .1. ¿Qué afirmación o afirmaciones sobre ese ámbito son correctas?",
   "opciones": [
    {
     "t": "Las direcciones .2 a .10 se cargan como exclusion range, porque esos equipos se configuran con dirección IP estática.",
     "v": true
    },
    {
     "t": "La puerta de enlace .1 se les entrega a los clientes como la opción Router, junto con su dirección IP y la máscara.",
     "v": true
    },
    {
     "t": "El ámbito se aplica a todas las redes del servidor DHCP, así que la LAN de otra sede recibe direcciones de este mismo rango.",
     "v": false
    },
    {
     "t": "Las opciones sólo pueden aplicarse a nivel Server, así que la puerta de enlace .1 es la misma para todos los ámbitos.",
     "v": false
    }
   ],
   "explicacion": "Es el ámbito del TP3 con otra red: el exclusion range saca del reparto las direcciones de los equipos estáticos, y el Router es una propiedad del ámbito que se entrega como opción DHCP (p24 y p26). Un ámbito corresponde a una red: en la p24, Scope A atiende la LAN A y Scope B la LAN B. Las opciones se aplican en cuatro niveles, Server, Ámbito, Clase y Reservadas (p27), así que cada ámbito puede tener su propio Router."
  },
  {
   "id": "m4-r29",
   "seccion": "m4-s15",
   "tema": "Zonas integradas en Active Directory",
   "pide": "cuales",
   "sobre": "Una empresa con varios controladores de dominio quiere que cualquiera de ellos pueda escribir en la zona DNS del dominio y que las actualizaciones dinámicas sean seguras. ¿Cuál de las siguientes afirmaciones describe correctamente el tipo de zona que necesita?",
   "opciones": [
    {
     "t": "Una zona integrada en Active Directory: guarda los datos en AD DS, permite escrituras multimaster y habilita las actualizaciones dinámicas seguras.",
     "v": true
    },
    {
     "t": "Una zona primaria en cada controlador de dominio, porque todas las zonas primarias de un mismo dominio aceptan escrituras multimaster.",
     "v": false
    },
    {
     "t": "Una zona secundaria en cada controlador de dominio, que es una copia de lectura y escritura que se replica sola entre los DC.",
     "v": false
    },
    {
     "t": "Una zona stub en cada controlador de dominio, que contiene todos los registros de la zona y acepta actualizaciones seguras.",
     "v": false
    }
   ],
   "explicacion": "La p51 lista los beneficios de la zona integrada en AD: escrituras multimaster, replicación con AD DS, actualizaciones dinámicas seguras y delegación; la p49 dice que sus datos se guardan en AD DS y no en archivos de zona. Una primaria común es la copia de lectura y escritura de un solo servidor, sin multimaster. La secundaria es de sólo lectura. La stub sólo contiene los registros para ubicar los servidores de nombres, no todos."
  },
  {
   "id": "m4-r30",
   "seccion": "m4-s14",
   "tema": "Forwarders y root hints",
   "pide": "cuales",
   "sobre": "El servidor DNS interno de una empresa tiene que resolver nombres de Internet. ¿Qué afirmación o afirmaciones son correctas según el material?",
   "opciones": [
    {
     "t": "Un forwarder es un servidor DNS designado para resolver nombres de dominio externos o fuera del sitio.",
     "v": true
    },
    {
     "t": "Los root hints contienen las direcciones IP de los servidores DNS raíz, desde donde se baja a .com y al dominio.",
     "v": true
    },
    {
     "t": "Un servidor no autoritativo devuelve un \"No\" autoritativo si el nombre no está en su caché.",
     "v": false
    },
    {
     "t": "Si se deshabilita la recursión en el servidor, los forwarders siguen funcionando, porque el forwarding usa consultas iterativas.",
     "v": false
    }
   ],
   "explicacion": "Las dos correctas son definiciones textuales: forwarder en la p46 y root hints en la p44. El \"No\" autoritativo sólo lo devuelve un servidor autoritativo; el no autoritativo revisa su caché, usa forwarders y usa root hints (p45). La p52 muestra la opción \"Disable recursion (also disables forwarders)\": al servidor local se le pide una consulta recursiva hacia el forwarder (p46), y son las del forwarder hacia Internet las iterativas."
  }
 ],
 "desarrollo": [
  {
   "id": "m4-d01",
   "seccion": "m4-s8",
   "real": "P25-T1 D3",
   "pregunta": "Acerca del Servicio DHCP: defina qué es un ámbito o \"scope\" de direcciones, cuáles son las propiedades de ese ámbito, para qué se usan, y qué alcance pueden tener.",
   "modelo": "<p><b>Definición.</b> \"Un scope es un rango de direcciones IP que están disponibles para asignar\" (M4 p24). Es la unidad con la que el servidor DHCP organiza qué direcciones presta en cada red.</p><p><b>Propiedades</b> (p24): <b>Network ID</b> (la red del ámbito), <b>Subnet mask</b>, <b>Network IP address range</b> (primera y última dirección que se prestan), <b>Exclusion range</b> (direcciones del rango que no se prestan porque son estáticas), <b>Lease duration</b> (cuánto dura el alquiler antes de renovarse), <b>Router</b> (puerta de enlace) y <b>Scope name</b>. Dentro del ámbito se configuran además las <b>reservas</b> (una MAC atada a una IP, p25) y las <b>opciones</b>: \"los parámetros de la configuración que el servicio de DHCP asigna a los clientes junto con la dirección IP\", como el router, el DNS server, el WINS server y el nombre de dominio DNS (p26).</p><p><b>Para qué se usan.</b> Para que el servidor entregue automáticamente a cada cliente de una red una dirección válida y libre con su máscara, su gateway y su DNS, renovando la concesión y llevando el registro en su base de datos (ámbitos, reservas y direcciones alquiladas, p28). Así se elimina la configuración manual, que \"puede ser errónea\" e \"incrementa el trabajo administrativo\" (p19).</p><p><b>Alcance.</b> Cada ámbito corresponde a una red o subred. Un mismo servidor puede tener varios ámbitos (Scope A para la LAN A, Scope B para la LAN B, p24), para subredes remotas gracias al agente de reenvío (p22), y hay ámbitos IPv4 e IPv6 (p29). Las opciones se aplican en cuatro niveles: <b>Server</b> (todos los ámbitos), <b>Ámbito</b>, <b>Clase</b> y <b>Reservadas al cliente</b> (p27). Las estadísticas también pueden verse por servidor o por ámbito (p33).</p><p><b>Ejemplo</b> (TP3). Scope \"Oficina Salta\": rango 192.168.0.2 a 192.168.0.200, máscara 255.255.255.0 (/24), exclusión 192.168.0.2 a 192.168.0.10 para los servidores con IP estática, opción Router 192.168.0.1, lease por defecto, y una reserva para la laptop del gerente, que siempre recibe la misma IP pero sigue en DHCP para poder usarse fuera de la empresa.</p>"
  },
  {
   "id": "m4-d02",
   "seccion": "m4-s21",
   "real": "P25-T1 D5 / R24-T2 D3",
   "pregunta": "Acerca de las Direcciones IPv6 \"Unicast Local Única\" y \"Unicast Link Local\": describa a cada una, diga para qué se usan, exprese un ejemplo y explique cuál es la diferencia entre ambas.",
   "modelo": "<p><b>Unicast Local Única (ULA), M4 p62.</b> \"Son equivalentes a las direcciones IP privadas. Requieren un ID de Organización para ser generadas en forma aleatoria. Utilizan 16 bit para subdireccionamiento interno.\" Estructura de 128 bits: <b>8</b> bits fijos 11111101 (prefijo <b>FD00::/8</b>; la tabla de la p67 lista el bloque FC00::/7 \"Unique local\") + <b>40</b> bits de Organization ID aleatorio + <b>16</b> de Subnet ID + <b>64</b> de Interface ID. <b>Uso:</b> direccionar la red interna de una organización, con subredes, sin depender del ISP. Se rutea entre las subredes de la empresa pero no en Internet, como 10.0.0.0/8 o 192.168.0.0/16 en IPv4. El ID aleatorio hace improbable que choque con el de otra organización si las redes se interconectan. <b>Ejemplo:</b> la ISATAP privada de la p69, FD00::0:5EFE:192.168.137.133; o, con un ID 3A:91C2:7B04, la subred FD3A:91C2:7B04:1::/64 y el host FD3A:91C2:7B04:1::10.</p><p><b>Unicast Link-Local, M4 p63.</b> \"Son generadas automáticamente por todos los host IPv6. Son similares a las direcciones IPv4 generadas por el protocolo APIPA. En algunas ocasiones son usadas en lugar del broadcast. Incluye el Id de Zona que identifica la interface.\" Estructura: <b>10</b> bits 1111111010 (comienzan con FE80; en la p60 figura como la autoconfigurada FE80::/64) + <b>54</b> bits en cero + <b>64</b> de Interface ID. <b>Uso:</b> comunicarse con los vecinos del mismo enlace sin router ni servidor: descubrir routers, resolver direcciones (IPv6 no tiene broadcast, p60) y autoconfigurarse (p64). <b>Ejemplo:</b> fe80::2b0:d0ff:fee9:4143%3, donde %3 es el Id de Zona, es decir la interfaz por la que sale.</p><p><b>Diferencia.</b> La ULA es la <b>privada de la organización</b>: hay que generarla con un ID de organización, tiene 16 bits de subred y alcanza a toda la red interna. La link-local la <b>genera sola cada host</b>, como APIPA, no tiene subred (54 ceros), sólo vale en el enlace local, no se rutea y necesita el Id de Zona. Prefijos: FD frente a FE80. Equivalente IPv4: privada frente a APIPA (169.254.0.0/16). Las dos terminan en un Interface ID de 64 bits.</p>"
  },
  {
   "id": "m4-d03",
   "seccion": "m4-s19",
   "real": "P25-T2 D5",
   "pregunta": "Acerca de las Direcciones IPv6 \"Unicast Global\" y \"Direcciones Especiales\": describa a cada una, diga para qué se usan, exprese un ejemplo.",
   "modelo": "<p><b>Unicast Global, M4 p61.</b> \"Son direcciones ruteables en IPv6. Reservan 16 bit para subneting interno. Comienzan con 2 o con 3 (2000::/3).\" Estructura: <b>3</b> bits 001 (prefix managed by IANA) + <b>45</b> de Global Routing Prefix (assigned to top-level ISPs), o sea 48 bits que vienen de afuera, + <b>16</b> de Subnet ID (subnet bits for organizations) + <b>64</b> de Interface ID (client interface ID). Empiezan con 2 o 3 porque el primer dígito hexadecimal arranca con 001. <b>Uso:</b> identificar en forma única y ruteable a un equipo en Internet. Es el equivalente IPv6 de una IP pública (p9), con 16 bits para que la organización arme sus subredes. <b>Ejemplo:</b> 2001:DB8:0:2F3B:2AA:FF:FE28:9C5A (p58). 2001:0DB8:0000 es el prefijo de 48 bits, 2F3B el Subnet ID y 02AA:00FF:FE28:9C5A el Interface ID. En el TP4: la red 2001:db8:0:1::/64.</p><p><b>Direcciones Especiales, M4 p60.</b> Son direcciones con una función fija, que no identifican a un equipo de la red:</p><ul><li><b>No especificada</b> <code>::</code> (IPv4 0.0.0.0): todos los bits en cero, ausencia de dirección.</li><li><b>Loopback</b> <code>::1</code> (IPv4 127.0.0.1): la propia máquina. En la p67 figura como ::1/128 con la mayor precedencia.</li><li><b>Autoconfigurada</b> <code>FE80::/64</code> (IPv4 169.254.0.0/16): la link-local que se genera cada host, como APIPA.</li><li><b>Broadcast</b> (IPv4 255.255.255.255): <b>no existe en IPv6</b>, \"uses multicasts instead\".</li><li><b>Multicast</b> <code>FF00::/8</code> (IPv4 224.0.0.0/4): un paquete para un grupo de interfaces.</li></ul><p><b>Uso:</b> probar el propio stack (::1), indicar que todavía no hay dirección (::), comunicarse en el enlace sin configuración (FE80) y llegar a grupos en lugar de hacer broadcast (FF00::/8). <b>Ejemplo:</b> FF01::1, que es FF01:0:0:0:0:0:0:1 abreviada (p59), es multicast porque empieza con FF; un ping a ::1 prueba la pila IPv6 local.</p>"
  },
  {
   "id": "m4-d04",
   "seccion": "m4-s24",
   "real": "MOD 5 (a–c)",
   "pregunta": "a) Defina los mecanismos de convivencia IPv4-IPv6 y los tipos de nodos. b) Explique cómo funcionan ISATAP y 6to4. c) Indique cuál de estas direcciones IPv6 es incorrecta y por qué: FF01::1 · 2001:404:1:1000::EF0:BC00 · E3D7::51F4:C8:C0A8:6420.",
   "modelo": "<p><b>a) Tipos de nodos</b> (p65): <b>IPv4-Only Node</b> (sólo IPv4), <b>IPv6-Only Node</b> (sólo IPv6) e <b>IPv4/IPv6 Node</b> (habla los dos). <b>Mecanismos de convivencia:</b> (1) la <b>doble capa IP</b>: \"Windows Server 2012 usa una doble Arquitectura de Capa IP para soportar IPv4 e IPv6, en un único stack del protocolo\", con registros Host (A) para IPv4, Host (AAAA) para IPv6 y PTR para los dos (p66); (2) el <b>tunneling IPv6 sobre IPv4</b>, que \"permite que host IPv6 se comuniquen a través de una red IPv4\" metiendo el paquete IPv6 entero detrás de un encabezado IPv4 (p68). Sobre el tunneling funcionan las tecnologías de transición ISATAP, 6to4 y Teredo. La tabla de prefijos de la p67 da 2002::/16 para 6to4 y 2001::/32 para Teredo. Ejemplo: un servidor de doble capa publica para el mismo nombre un A y un AAAA, y lo alcanzan tanto un nodo IPv4-Only como uno IPv6-Only.</p><p><b>b) ISATAP</b> (p69): \"Permite comunicaciones IPv6 sobre una intranet IPv4. Puede ser habilitada configurando un registro host ISATAP. Conecta todos los nodos a una única red IPv6. Usa la dirección IPv4 como parte de la dirección IPv6.\" Los hosts ISATAP de una intranet sólo IPv4 encuentran al router ISATAP resolviendo el nombre ISATAP en el DNS, y por él llegan a la red IPv6. Ejemplos: privada FD00::0:5EFE:192.168.137.133; pública 2001:db8::200:5EFE:131.107.137.133. En el TP4: registro A \"ISATAP\" apuntando a la IPv4 del router, Set-NetIsatapConfiguration -Router en el router y -State Enabled en el cliente. <b>6to4</b> (p70): \"Permite conectividad IPv6 sobre una internet IPv4. Trabaja sitio a sitio o host a sitio. No se puede implementar junto con NAT.\" Formato 2002:WWXX:YYZZ:Subnet_ID::/64. Dos routers 6to4 (IPv6/IPv4) unen sus sitios a través de la Internet IPv4. Ejemplo (agregado: WWXX:YYZZ es la IPv4 pública del router en hexadecimal): con 131.107.0.1 el sitio usa 2002:836B:0001::/48. Por eso no funciona detrás de NAT. Para ese caso está Teredo (p71).</p><p><b>c)</b> Las tres respetan la sintaxis de la p59 (bloques de hasta 4 dígitos hexadecimales, un solo ::). <code>FF01::1</code> es correcta: es ejemplo textual de la p59 y es multicast (FF00::/8). <code>2001:404:1:1000::EF0:BC00</code> es correcta: 6 bloques más un :: que vale por 2. Empieza con 2, así que es unicast global (2000::/3). No es Teredo, porque 2001::/32 exige 2001:0000. <code>E3D7::51F4:C8:C0A8:6420</code> está bien escrita (el :: vale por 3 bloques), pero empieza con E, y ese prefijo no corresponde a ningún tipo de dirección de la cátedra. No es global (2 o 3), ni ULA (FD), ni link-local (FE80), ni multicast (FF). <b>Conclusión:</b> por formato ninguna es incorrecta (el enunciado dice “si alguna”); por tipo, la tercera es la única que no corresponde a ningún prefijo de la cátedra. Escribí las dos lecturas. <i>(La cátedra no publica la respuesta. Este razonamiento es nuestro y conviene escribirlo completo, aclarando que la sintaxis es válida.)</i></p>"
  },
  {
   "id": "m4-d05",
   "seccion": "m4-s24",
   "real": "R24-T1 D3b",
   "pregunta": "Explique el mecanismo de coexistencia IPv4 a IPv6: 6to4.",
   "modelo": "<p><b>Definición.</b> 6to4 es una tecnología de transición de IPv4 a IPv6 basada en el tunneling IPv6 sobre IPv4: \"Permite conectividad IPv6 sobre una internet IPv4\" (M4 p70). El paquete IPv6 viaja encapsulado detrás de un encabezado IPv4 (p68) para cruzar una Internet que sólo entiende IPv4.</p><p><b>Propiedades.</b> \"Trabaja sitio a sitio o host a sitio\". \"No se puede implementar junto con NAT\". Usa el formato de dirección de red <code>2002:WWXX:YYZZ:Subnet_ID::/64</code>, y en la tabla de prefijos de coexistencia figura como <code>2002::/16</code>, precedencia 7 (p67). Los extremos son <b>routers 6to4</b> de doble capa (IPv6/IPv4), y los hosts detrás de ellos también son IPv6/IPv4 (gráfico de la p70).</p><p><b>Para qué se usa.</b> Para unir sitios IPv6 entre sí, o un host con un sitio, cuando entre ellos sólo hay Internet IPv4. A diferencia de ISATAP, que trabaja dentro de una <b>intranet</b> (p69), 6to4 cruza la <b>internet</b>. A diferencia de Teredo, que funciona \"a través de NAT\" con un servidor Teredo (p71), 6to4 necesita que el router tenga una IPv4 pública.</p><p><b>Ejemplo</b> (cálculo agregado: WWXX:YYZZ es la IPv4 pública del router en hexadecimal). Un router 6to4 con la IPv4 pública 131.107.0.1 (131 = 0x83, 107 = 0x6B, 0 = 0x00, 1 = 0x01) le da a su sitio el prefijo 2002:836B:0001::/48, y la subred 1 del sitio es 2002:836B:1:1::/64. Otro sitio, con 80.58.3.25, usa 2002:503A:0319::/48. Los paquetes IPv6 entre los dos se encapsulan en IPv4 entre 131.107.0.1 y 80.58.3.25. Si el router estuviera detrás de NAT, la IPv4 embebida sería privada y no se podría alcanzar. Por eso 6to4 no funciona con NAT.</p>"
  }
 ]
});
