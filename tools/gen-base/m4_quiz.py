# -*- coding: utf-8 -*-
QUIZ = []
_n = [0]

def Q(sec, tema, pide, sobre, ops, expl):
    _n[0] += 1
    QUIZ.append({"id": "m4-q%02d" % _n[0], "seccion": sec, "tema": tema, "pide": pide, "sobre": sobre,
                 "opciones": [{"t": t, "v": v} for t, v in ops], "explicacion": expl})

# ---------------- TCP/IP e IPv4 (6)
Q("m4-s1", "Suite TCP/IP", "verdaderas", "la suite de protocolos TCP/IP según la cátedra", [
 ("La capa Application de TCP/IP abarca las capas Application, Presentation y Session del modelo OSI.", True),
 ("La capa Network Interface de TCP/IP equivale sólo a Data Link de OSI; la capa Physical queda fuera del modelo.", False),
 ("En el gráfico de la suite, ARP, IGMP e ICMP están dibujados dentro del recuadro de IPv4, en la capa Internet.", True),
 ("TCP y UDP se ubican en la capa Internet junto con IPv4 e IPv6, como así también DNS y SNMP.", False),
 ("Ethernet, Wi-Fi y Mobile broadband están en la capa Network Interface, fuera del recuadro de la TCP/IP Protocol Suite.", True)],
 "Según la p4, la capa Application de TCP/IP junta Application, Presentation y Session de OSI, y Network Interface junta Data Link y Physical: decir que Physical queda afuera es falso. ARP, IGMP e ICMP aparecen en el recuadro de IPv4 (p3–4). TCP y UDP son de la capa Transport, no de Internet, y DNS y SNMP son de Application, así que esa afirmación falla dos veces. Ethernet, Wi-Fi y Mobile broadband están en Network Interface y fuera del recuadro de la suite.")

Q("m4-s2", "Socket y puertos", "verdaderas", "los sockets y los puertos bien conocidos", [
 ("Un socket es una combinación de dirección IP, protocolo de transporte y un número de puerto.", True),
 ("Un socket es la combinación de una dirección IP con la dirección MAC de la placa de red.", False),
 ("En la tabla de puertos bien conocidos, IMAP usa el puerto 143 e IMAP ssl el puerto 993.", True),
 ("En la tabla de puertos bien conocidos, POP3 usa el puerto 995 y POP ssl el puerto 110.", False),
 ("Según la tabla de la cátedra, SMTP usa el puerto 53 y DNS usa el puerto 25.", False)],
 "La definición textual de la p6 es: socket = dirección IP + protocolo de transporte + número de puerto. La MAC es una dirección de capa Network Interface y no forma parte del socket. En la tabla de la p7, IMAP es 143 e IMAP ssl 993. La afirmación sobre POP3 invierte los números: POP3 es 110 y POP ssl 995. La de SMTP y DNS intercambia los puertos: SMTP es 25 y DNS 53.")

Q("m4-s3", "Públicas y privadas", "verdaderas", "las direcciones IPv4 públicas y privadas", [
 ("Las públicas deben ser únicas en el mundo, son ruteables en Internet y deben ser asignadas por IANA/RIR.", True),
 ("Las privadas son ruteables en Internet, pero deben ser asignadas por IANA/RIR igual que las públicas.", False),
 ("La 172.16.0.0/12 es uno de los tres rangos de direcciones privadas que menciona la cátedra.", True),
 ("Los rangos privados son la 10.0.0.0/8, la 172.16.0.0/16 y la 192.168.0.0/24.", False),
 ("En el ejemplo del router ADSL, la IP privada del router (192.168.0.254) es la puerta de enlace de la red local.", True)],
 "La p9 define a la pública como única en el mundo, ruteable en Internet y asignada por IANA/RIR. De la privada dice lo contrario: no es ruteable en Internet y se asigna localmente en las corporaciones, así que la afirmación que la hace ruteable y asignada por IANA/RIR es falsa. Los tres rangos privados son 10.0.0.0/8, 172.16.0.0/12 y 192.168.0.0/16; la que pone /16 y /24 cambia las máscaras. En el gráfico, la IP privada del router, 192.168.0.254, figura como puerta de enlace.")

Q("m4-s3", "Clases IPv4", "falsas", "las clases de direcciones de la diapositiva \"Implementación simple de IPv4\"", [
 ("La clase B va de 128.0.0.0 a 191.255.255.255 y usa dos octetos como identificador de red.", True),
 ("La clase C va de 192.0.0.0 a 223.255.255.255 y usa un solo octeto como identificador de red.", False),
 ("La clase D va de 224.0.0.0 a 239.255.255.255 y está rotulada como dirección de grupo.", True),
 ("La clase A va de 0.0.0.0 a 127.255.255.255 y usa tres octetos como identificador de red, igual que la B.", False),
 ("La clase E comienza en 240.0.0.0 y en la diapositiva figura como indefinida.", True)],
 "En la p11 el identificador de red crece de a un octeto: la clase A usa 1 octeto de red y 3 de estación, la clase B 2 y 2, y la clase C 3 de red y 1 de estación. Por eso es falso que la clase C use un solo octeto de red (eso es la clase A), y también que la clase A use tres octetos, igual que la clase B. Los rangos de las clases B, D y E son textuales: la clase D (224 a 239) es dirección de grupo, el mismo rango que la p60 llama multicast 224.0.0.0/4, y la clase E desde 240.0.0.0 es indefinida.")

Q("m4-s4", "Subnetting y VLSM", "verdaderas", "el subnetting y la máscara de longitud variable", [
 ("Con subnetting se puede reducir la congestión de tráfico, segmentando las redes.", True),
 ("En el ejemplo de VLSM, al tomar 3 bits prestados de 192.168.20.0/24 se obtienen 8 subredes /27.", True),
 ("En el ejemplo, la subred 192.168.20.224/27 se vuelve a dividir en subredes /28 para las LAN A, B, C y D.", False),
 ("VLSM obliga a que todas las subredes de una red usen la misma máscara, aunque permite elegir cuántas hay.", False),
 ("En el ejemplo de VLSM, los enlaces WAN usan subredes /30 que salen de partir la subred 7.", True)],
 "La p12 lista entre los usos de subnetting \"reducir la congestión de tráfico, segmentando las redes\". En la p13, 3 bits prestados de una /24 dan 8 subredes /27 (de .0 a .224). La subred 7 (.224/27) se parte con 3 bits más en /30, y las tres primeras van a los enlaces WAN. Por eso es falsa la afirmación de las /28 para las LAN: las LAN A–D usan las /27 de la 0 a la 3. También es falsa la de la misma máscara: VLSM existe justamente para mezclar máscaras, /27 y /30 en la misma red.")

Q("m4-s5", "Diagnóstico IPv4", "verdaderas", "las herramientas y cmdlets para el direccionamiento IPv4", [
 ("Tracert, Pathping y Netstat figuran entre las herramientas para solucionar problemas de direccionamiento IPv4.", True),
 ("Nslookup y Dnslint figuran entre las herramientas para solucionar problemas de direccionamiento IPv4.", False),
 ("Get-DNSClientCache figura en la lista de cmdlets de PowerShell para direccionamiento IPv4 de la cátedra.", True),
 ("New-NetIPAddress recibe la máscara completa (255.255.255.0) y netsh recibe la longitud del prefijo.", False)],
 "La p15 lista Ipconfig, Ping, Tracert, Pathping, Telnet, Netstat, Resource Monitor, Windows Network Diagnostic y Event Viewer. Nslookup y Dnslint existen, pero la p42 los ubica entre las herramientas para resolución de nombres DNS, no para direccionamiento. Get-DNSClientCache está en la lista de la p16. En la p14 es al revés de lo que dice la afirmación sobre la máscara: netsh usa mask=255.255.255.0 y New-NetIPAddress usa -PrefixLength 24.")

# ---------------- DHCP (9)
Q("m4-s6", "Beneficios de DHCP", "verdaderas", "los beneficios de DHCP frente a la configuración manual", [
 ("Con configuración automática, la configuración en el cliente se actualiza automáticamente.", True),
 ("Con configuración automática se elimina una fuente común de problemas de red.", True),
 ("Con configuración manual se asegura la correcta configuración, pero aumenta el trabajo administrativo.", False),
 ("Con configuración automática aumenta el trabajo administrativo cuando el movimiento de PC es importante.", False),
 ("Con configuración manual, las configuraciones pueden ser erróneas y pueden aparecer problemas en la red.", True)],
 "La tabla de la p19 pone del lado automático (DHCP): direcciones otorgadas automáticamente, correcta configuración asegurada, actualización automática en el cliente y eliminación de una fuente común de problemas. Del lado manual: configuraciones que pueden ser erróneas, problemas en la red y más trabajo administrativo cuando el movimiento de PC es importante. La afirmación que le atribuye a la configuración manual \"se asegura la correcta configuración\" mezcla columnas, y la que le atribuye a DHCP el aumento de trabajo administrativo también.")

Q("m4-s6", "Paquetes de alquiler", "verdaderas", "el intercambio de paquetes de alquiler de direcciones DHCP", [
 ("El cliente envía DHCPDISCOVER, y lo reciben los dos servidores: tanto el seleccionado como el no seleccionado.", True),
 ("Sólo el servidor que después será seleccionado responde con DHCPOFFER; el otro ignora el DHCPDISCOVER.", False),
 ("El DHCPREQUEST del cliente llega tanto al servidor seleccionado como al servidor no seleccionado.", True),
 ("El servidor seleccionado envía DHCPRELEASE para terminar el contrato cuando vence la concesión.", False),
 ("El cliente envía DHCPACK para confirmar la oferta elegida, y recién después envía el DHCPREQUEST.", False)],
 "En el diagrama de la p21, el DHCPDISCOVER va a los dos servidores, y los dos hacen \"Determina configuración\" y responden con DHCPOFFER, así que es falso que uno lo ignore. El cliente selecciona y manda DHCPREQUEST, que también llega a los dos. El DHCPACK lo envía el servidor seleccionado (\"Consigna configuración\"), no el cliente, y va después del REQUEST, no antes. El DHCPRELEASE lo envía el cliente en la \"Terminación adecuada\", y recién ahí el servidor \"Termina contrato\".")

Q("m4-s7", "Relay y autorización", "falsas", "el agente de reenvío DHCP y la autorización del servidor", [
 ("El cliente envía su pedido en broadcast, y el agente de reenvío lo reenvía en unicast al servidor DHCP.", True),
 ("El agente reenvía el pedido al servidor también en broadcast, por eso el servidor debe estar en la misma subred.", False),
 ("La autorización de DHCP es el proceso de registrar el servicio DHCP en un dominio de Directorio Activo.", True),
 ("Un servidor DHCP desautorizado sigue respondiendo solicitudes, pero sólo de clientes que no son del dominio.", False),
 ("El agente agrega información al pedido, y el servidor la usa para devolver la dirección y las políticas adecuadas.", True)],
 "En la p22, del cliente al agente va BROADCAST, y del agente al servidor y de vuelta, UNICAST. Para eso existe el agente: para que el servidor pueda estar en otra subred. Por eso es falsa la afirmación del reenvío en broadcast. El agente agrega información (puerto del access server, DLCI, caller ID), y con ella el servidor \"returns the appropriate IP address and policies\". La definición de autorización es textual de la p23, y la misma diapositiva dice que el servidor desautorizado \"No responde solicitudes\", sin excepciones.")

Q("m4-s8", "Ámbito (scope)", "verdaderas", "un ámbito (scope) de direcciones DHCP", [
 ("Un scope es un rango de direcciones IP que están disponibles para asignar.", True),
 ("Entre las propiedades del scope figuran el Exclusion range y el Lease duration.", True),
 ("Un servidor DHCP admite un único scope, por eso la LAN A y la LAN B necesitan dos servidores DHCP distintos.", False),
 ("Entre las propiedades del scope figuran el Network ID, la Subnet mask y el Router.", True),
 ("El Exclusion range define las direcciones que se entregan siempre al mismo equipo según su dirección MAC.", False)],
 "La definición de scope es textual de la p24, y en esa misma diapositiva las propiedades son Network ID, Subnet mask, Network IP address range, Lease duration, Router, Scope name y Exclusion range. El gráfico muestra un único DHCP Server con un Scope A para la LAN A y un Scope B para la LAN B, así que es falso que haga falta un servidor por LAN. El exclusion range saca direcciones del reparto para los equipos con IP estática. Atar una IP a una MAC es una reserva (p25), no una exclusión.")

Q("m4-s8", "Opciones DHCP", "falsas", "las opciones de DHCP y sus niveles de aplicación", [
 ("Las opciones son parámetros de configuración que el servicio DHCP asigna a los clientes junto con la dirección IP.", True),
 ("Las opciones de DHCP se pueden aplicar en cuatro niveles: servidor, ámbito, dominio y bosque.", False),
 ("La dirección de WINS server y el nombre de dominio DNS figuran entre las opciones DHCP de la cátedra.", True),
 ("Las opciones se pueden aplicar en el nivel de las reservas de cliente.", True),
 ("La dirección del router no se entrega como opción DHCP: sólo existe como propiedad del scope.", False)],
 "La definición de opciones es textual de la p26, y esa diapositiva lista como opciones DHCP la dirección IP del router, la del DNS server, la del WINS server y el nombre de dominio DNS. Por eso es falso que el router no pueda ser opción: figura como opción en la p26 y como propiedad del scope en la p24. La p27 da cuatro niveles, pero son Server, Ámbito, Clase y Reservadas al cliente. Dominio y bosque son límites de AD (M2), no niveles de opciones DHCP.")

Q("m4-s8", "Reservas", "verdaderas", "las reservas de direcciones IP en DHCP", [
 ("Una reserva asocia la dirección MAC de un equipo con una dirección IP del servidor DHCP.", True),
 ("Una reserva saca direcciones del rango del scope para que esos equipos se configuren con IP estática.", False),
 ("En el TP3, la laptop del gerente usa una reserva para mantener su IP y poder usarse fuera de la empresa.", True),
 ("Un equipo con una reserva deja de usar DHCP y tiene que configurarse a mano con su dirección.", False),
 ("Las reservas se definen por el nombre NetBIOS del equipo, como así también por su FQDN.", False)],
 "La tabla de la p25 asocia una Dirección MAC (AA:BB:CC:DD:EE:FF) con una Dirección IP. Sacar direcciones del rango para equipos con IP estática es el Exclusion range (p24), no la reserva. El equipo reservado sigue pidiendo por DHCP y recibe siempre la misma dirección: por eso el TP3 la usa para la laptop del gerente, que también tiene que andar fuera de la empresa, donde una IP estática no le serviría. La reserva no se define por nombre NetBIOS ni por FQDN, sino por MAC.")

Q("m4-s9", "Base de datos DHCP", "verdaderas", "la base de datos de DHCP", [
 ("Es una base de datos dinámica que contiene ámbitos, reservas y direcciones alquiladas.", True),
 ("Windows Server 2012 la guarda en la carpeta %System Root%\\system32\\dhcp.", True),
 ("Se guarda dentro de la base de AD DS (ntds.dit) y se replica a todos los controladores del dominio.", False),
 ("Su copia de seguridad se hace desde Server Manager, porque la consola DHCP no tiene esa opción.", False),
 ("Entre sus archivos figuran Dhcp.mdb, dhcp.tmp y los archivos j50*.log.", True)],
 "La p28 la define como una base dinámica con ámbitos, reservas y direcciones alquiladas, ubicada en %System Root%\\system32\\dhcp, con los archivos Dhcp.mdb, dhcp.tmp, j50.log y j50*.log, res*.log y j50.chk. No está en ntds.dit: ese archivo es la base de AD DS (M2), y la única relación de DHCP con AD es la autorización. La p29 muestra que el backup se hace desde la propia consola DHCP, con clic derecho sobre el servidor y \"Copia de seguridad…\", así que la afirmación sobre Server Manager es falsa.")

Q("m4-s10", "Seguridad y delegación DHCP", "verdaderas", "cómo asegurar, delegar y monitorear DHCP", [
 ("El grupo DHCP Administrators puede ver y modificar cualquier dato del servidor DHCP.", True),
 ("El grupo DHCP Users puede modificar los ámbitos, pero no puede ver las estadísticas del servidor.", False),
 ("Habilitar NAP es una medida para prevenir que computadoras no autorizadas alquilen direcciones.", True),
 ("El registro de auditoría es una medida contra servidores DHCP no autorizados, no contra clientes intrusos.", False),
 ("Las estadísticas de DHCP pueden colectarse a nivel servidor o a nivel de ámbito de alquiler.", True)],
 "En la p32, DHCP Administrators \"can view and modify any data about the DHCP server\", y DHCP Users tiene acceso de sólo lectura a la consola: no modifica nada, así que esa afirmación es falsa. NAP figura en la p30, entre las medidas contra computadoras no autorizadas. El registro de auditoría también está en la p30, que trata de clientes, no en la p31, que trata de servidores: la afirmación cambia el ámbito de la medida. La definición de las estadísticas es textual de la p33.")

Q("m4-s10", "Servidores DHCP no autorizados", "falsas", "las medidas para prevenir que cualquier servidor DHCP de la red alquile direcciones", [
 ("Deshabilitar o desautorizar en Active Directory a todo servidor DHCP que no deba entregar direcciones.", True),
 ("Desconectar de la red los dispositivos que entregan direcciones IP automáticamente y afectan a los clientes.", True),
 ("Usar switches 802.X-enabled para que sólo los servidores DHCP autorizados puedan conectarse a la red.", False),
 ("Deshabilitar el servicio DHCP en los dispositivos que no tienen bien configurados los ámbitos de direcciones.", True),
 ("Agregar los servidores no deseados al grupo DHCP Users, que les quita la capacidad de entregar direcciones.", False)],
 "Las tres medidas de la p31 contra servidores no autorizados son desautorizar o deshabilitar en AD, desconectar los dispositivos que entregan direcciones y deshabilitar el servicio donde los ámbitos están mal configurados. Los switches 802.X están en la p30 y son para que usuarios no autorizados no accedan a la red, es decir, apuntan a clientes y no a servidores. DHCP Users (p32) es un grupo de usuarios con acceso de sólo lectura a la consola: no tiene nada que ver con impedir que un servidor reparta direcciones.")

# ---------------- DNS (8)
Q("m4-s11", "Nombres y usos de DNS", "falsas", "los tipos de nombres de computadora y los usos de DNS", [
 ("El nombre host puede tener hasta 255 caracteres y es parte de un FQDN.", True),
 ("El nombre NetBIOS usa 16 caracteres para el nombre y el 17mo para identificar el servicio.", False),
 ("El nombre NetBIOS utiliza un espacio de nombres chato (flat).", True),
 ("DNS resuelve nombres a direcciones IP, pero no sirve para ubicar controladores de dominio ni catálogos globales.", False),
 ("DNS se usa para ubicar servidores de mail durante la entrega de e-mail.", True)],
 "La p36 dice que el nombre host tiene hasta 255 caracteres y es parte de un FQDN, y que el NetBIOS usa 15 caracteres para el nombre y el 16vo para identificar el servicio, en un espacio chato. La afirmación de los 16 y el 17mo altera los conteos. La p37 lista cuatro usos de DNS: resolver nombres a IP, ubicar controladores de dominio y servidores de catálogo global, resolver IP a nombres y ubicar servidores de mail. La que niega la ubicación de DC y catálogos es falsa.")

Q("m4-s12", "Zonas y registros", "verdaderas", "las zonas DNS y sus registros", [
 ("Una zona DNS es una porción específica del espacio de nombres de DNS que contiene registros DNS.", True),
 ("Los registros MX, SRV y SOA pertenecen a la zona Forward lookup.", True),
 ("El registro PTR pertenece a la zona Forward lookup, como así también el registro CNAME.", False),
 ("La zona Reverse lookup contiene registros A y AAAA para resolver direcciones IP a nombres.", False),
 ("La zona Reverse lookup resuelve direcciones IP a nombres de host mediante registros PTR.", True)],
 "La definición de zona es textual de la p38. En esa diapositiva, la zona Forward lookup tiene A, MX, SRV, NS, SOA y CNAME, y la Reverse lookup tiene PTR. La afirmación del PTR y el CNAME es compuesta: el CNAME sí es de Forward, pero el PTR no, así que es falsa. A y AAAA resuelven nombres a direcciones (forward). La p66 confirma que la búsqueda inversa usa PTR tanto en IPv4 como en IPv6, así que no se hace con A ni AAAA.")

Q("m4-s13", "Orden de resolución del cliente", "verdaderas", "el orden en que un cliente resuelve un nombre", [
 ("El cliente revisa la caché del resolver DNS y el archivo hosts antes de consultar al servidor DNS.", True),
 ("El cliente consulta al servidor WINS antes que al servidor DNS y antes que LLMNR.", False),
 ("LLMNR se intenta después del servidor DNS y antes de la caché de nombres NetBIOS.", True),
 ("El archivo Lmhosts es lo primero que se revisa, antes incluso que el nombre del host local.", False),
 ("El broadcast se intenta después de consultar al servidor WINS.", True)],
 "El ciclo de la p41 es: 1 Local Host Name, 2 DNS Resolver Cache / Hosts file content, 3 DNS Server, 4 LLMNR, 5 NetBIOS Name Cache, 6 WINS Server, 7 Broadcast, 8 Lmhosts File. La caché y el archivo hosts (2) van antes del servidor DNS (3); LLMNR (4) queda entre el DNS y la caché NetBIOS (5), y el broadcast (7) va después de WINS (6). WINS es el paso 6, así que no va antes del DNS ni de LLMNR. Lmhosts es el último paso, no el primero.")

Q("m4-s13", "LLMNR y troubleshooting", "falsas", "LLMNR y la solución de problemas de resolución de nombres", [
 ("LLMNR es un método de resolución de nombres local que no usa DNS ni WINS.", True),
 ("LLMNR fue diseñado para IPv4, y para usarlo en una red IPv6 hay que habilitar IPv4 en la placa de red.", False),
 ("Para que LLMNR funcione, la característica Network Discovery debe estar habilitada en los sistemas operativos.", True),
 ("Para buscar posibles errores de resolución se puede usar el archivo host.", True),
 ("Nslookup, Dnscmd y Dnslint figuran entre las herramientas para solucionar problemas de resolución de nombres.", True)],
 "Una sola es falsa. La p40 dice que LLMNR \"fue diseñado para IPv6\" y que, para que funcione en una red IPv4, la placa tiene que tener IPv6 habilitado: la afirmación invierte los dos protocolos. Las demás son textuales. LLMNR es un método local que no usa DNS ni WINS, requiere Network Discovery y puede controlarse con políticas de grupo (p40). La p42 lista Nslookup, Dnscmd, Dnslint, Ipconfig y Dns Server Monitoring, y recomienda usar el archivo host y limpiar la caché antes de empezar.")

Q("m4-s14", "Consultas, root hints, forwarders", "verdaderas", "las consultas DNS, los root hints y los forwarders", [
 ("Las consultas DNS pueden ser recursivas o iterativas.", True),
 ("Las consultas las inician tanto los clientes DNS como los servidores DNS.", True),
 ("Un servidor no autoritativo para el espacio de nombres responde con un \"No\" autoritativo si no tiene el registro.", False),
 ("Los root hints contienen las direcciones IP de los servidores DNS raíz.", True),
 ("Un forwarder es un servidor DNS designado para resolver los nombres de la zona interna, no los externos.", False)],
 "La p45 dice que las consultas son recursivas o iterativas y que las inician tanto clientes como servidores. El \"No\" autoritativo lo devuelve sólo el servidor autoritativo. El no autoritativo revisa su caché, usa forwarders o usa root hints, así que esa afirmación cambia de tipo de servidor. La definición de root hints es textual de la p44. La p46 define al forwarder como el servidor designado para resolver nombres \"external or offsite\", justo lo contrario de la zona interna.")

Q("m4-s14", "Forwarding y caché", "falsas", "el forwarding y la caché DNS en los ejemplos de la cátedra", [
 ("En el ejemplo de forwarding, el servidor DNS local le envía al forwarder una consulta recursiva.", True),
 ("En el ejemplo, el forwarder resuelve el nombre consultando en forma recursiva a los servidores raíz, .com y contoso.com.", False),
 ("Cuando Client2 pregunta por ServerA, el servidor le responde desde su caché, sin volver a consultar afuera.", True),
 ("La entrada de la caché del ejemplo no tiene vencimiento; sólo se elimina si se limpia la caché a mano.", False),
 ("Un servidor no autoritativo puede revisar su caché, usar forwarders o usar root hints.", True)],
 "En la p46, el cliente le hace una consulta recursiva al servidor local y el servidor local otra recursiva al forwarder. El forwarder, en cambio, hace consultas iterativas a Root, .com y Contoso.com (\"Ask .com\", \"Ask contoso.com\", \"Authoritative response\"), así que es falso que consulte en forma recursiva. En la p47, la entrada ServerA.contoso.com → 131.107.0.44 tiene TTL de 28 segundos, o sea que vence, y Client2 recibe la respuesta desde la caché. Las tres opciones del no autoritativo son de la p45.")

Q("m4-s15", "Tipos de zonas", "verdaderas", "los tipos de zonas DNS y las zonas integradas en Active Directory", [
 ("Una zona primaria es una copia de lectura/escritura de la base de datos DNS.", True),
 ("Una zona stub es una copia de sólo lectura que contiene todos los registros de la zona.", False),
 ("En una zona integrada en Active Directory, los datos se guardan en AD DS en lugar de archivos de zona.", True),
 ("Las zonas integradas en AD permiten escrituras multimaster y actualizaciones dinámicas seguras.", True),
 ("Las zonas integradas en AD se replican por transferencias de zona propias, aparte de la replicación de AD DS.", False)],
 "La tabla de la p49 define: Primary, copia de lectura/escritura; Secondary, copia de sólo lectura; Stub, copia que contiene sólo los registros para ubicar servidores de nombres; Active Directory–integrated, datos guardados en AD DS en lugar de archivos de zona. La afirmación sobre la stub le pone la definición de la secundaria y además le suma \"todos los registros\". Según la p51, las integradas permiten escrituras multimaster y actualizaciones dinámicas seguras, y replican \"by using AD DS replication\", no con un mecanismo aparte.")

Q("m4-s15", "Instalación y actualización dinámica", "verdaderas", "la instalación del rol DNS y las actualizaciones dinámicas", [
 ("El rol DNS puede instalarse desde Server Manager o desde el asistente de instalación de AD DS.", True),
 ("La consola DNS Manager es dhcpmgmt.msc, y DNSCmd es el módulo de PowerShell para administrar DNS.", False),
 ("En una actualización dinámica, el cliente empieza enviando una consulta por el registro SOA.", True),
 ("Si la zona sólo acepta actualizaciones seguras, el cliente nunca envía antes una actualización no segura.", False),
 ("Si la zona sólo permite actualizaciones seguras, la no segura es rechazada y entonces el cliente envía una segura.", True)],
 "La p48 da dos métodos de instalación (Server Manager y el Active Directory Domain Services Installation Wizard) y como herramientas la DNS Manager console (dnsmgmt.msc), DNSCmd como herramienta de línea de comandos, Windows PowerShell y RSAT. La afirmación de dhcpmgmt.msc confunde consolas, y además DNSCmd no es un módulo de PowerShell. En la p50, el paso 1 es la consulta SOA; en el paso 5 el cliente envía una actualización no segura y, si la zona sólo permite seguras, se rechaza (6) y manda la segura (7).")

# ---------------- IPv6 (17)
Q("m4-s16", "Beneficios y diferencias", "verdaderas", "los beneficios de IPv6 y sus diferencias con IPv4", [
 ("Entre los beneficios de IPv6 que lista la cátedra figuran el soporte nativo de IPSEC y el soporte nativo de QoS.", True),
 ("En IPv6 la fragmentación la realiza sólo el host emisor, no los routers.", True),
 ("En IPv6 la resolución de direcciones usa broadcast ARP igual que IPv4, pero con registros AAAA.", False),
 ("En IPv6 la detección de routers con Router Solicitation y Router Advertisement es opcional.", False)],
 "La p56 lista entre los beneficios el soporte nativo de IPSEC y de QoS. En la tabla de la p57, la fragmentación de IPv6 la hace sólo el host emisor (en IPv4, routers y host). La resolución de direcciones IPv6 usa mensajes multicast Neighbor Solicitation, no broadcast ARP: los registros AAAA son de DNS y no tienen que ver con esto. La detección de routers es opcional en IPv4 (ICMP Router Discovery) y obligatoria (required) en IPv6, así que esa afirmación invierte la regla.")

Q("m4-s17", "Formato y abreviación", "verdaderas", "las reglas de formato y abreviación de las direcciones IPv6", [
 ("Cada x del formato x:x:x:x:x:x:x:x representa 16 bits en formato hexadecimal.", True),
 ("2031:0:130F::9C0:876A:130B es una forma válida de escribir 2031:0000:130F:0000:0000:09C0:876A:130B.", True),
 ("2031::130F::9C0:876A:130B es válida, porque cada :: reemplaza exactamente un bloque de ceros.", False),
 ("Pueden suprimirse los ceros a la derecha de cada bloque, como así también los de la izquierda.", False),
 ("FF01:0:0:0:0:0:0:1 puede escribirse en forma abreviada como FF01::1.", True)],
 "La p59 da tres reglas: cada x son 16 bits en hexadecimal, los ceros a la izquierda pueden suprimirse y los ceros sucesivos se representan con :: una sola vez por dirección. La abreviatura 2031:0:130F::9C0:876A:130B y FF01::1 son ejemplos textuales de esa diapositiva. La misma diapositiva dice que la dirección \"no podría ser\" 2031::130F::9C0:876A:130B, porque usa :: dos veces. Los ceros a la derecha no se suprimen: 09C0 queda 9C0, no 09C.")

Q("m4-s17", "Validez de direcciones", "falsas", "la escritura y la validez de estas direcciones IPv6", [
 ("2001:DB8:0:2F3B:2AA:FF:FE28:9C5A es la forma simplificada de 2001:0DB8:0000:2F3B:02AA:00FF:FE28:9C5A.", True),
 ("E3D7::51F4:C8:C0A8:6420 está mal escrita porque una dirección abreviada no puede tener sólo cinco bloques.", False),
 ("En 2001:404:1:1000::EF0:BC00, el :: reemplaza dos bloques de ceros.", True),
 ("Una dirección IPv6 tiene 8 bloques de 8 bits cada uno, es decir 64 bits en total.", False),
 ("0:0:0:0:0:0:0:0 se abrevia como :: y es la dirección no especificada.", True)],
 "La forma simplificada de la p58 es la que quita los ceros a la izquierda de cada bloque. En E3D7::51F4:C8:C0A8:6420 el :: vale por los 3 bloques que faltan hasta 8, así que la sintaxis es válida; si se la objeta, es por el prefijo, que no corresponde a ningún tipo de la cátedra. En 2001:404:1:1000::EF0:BC00 hay 6 bloques escritos y el :: vale por 2. IPv6 tiene 128 bits: 8 bloques de 16 bits (p58–59). :: es la no especificada (p59–60).")

Q("m4-s18", "Direcciones especiales", "verdaderas", "las direcciones IPv6 especiales", [
 ("La dirección no especificada de IPv6 es ::, equivalente a 0.0.0.0 de IPv4.", True),
 ("La dirección loopback de IPv6 es ::, equivalente a 127.0.0.1 de IPv4.", False),
 ("IPv6 no tiene dirección de broadcast: en su lugar usa multicast.", True),
 ("El broadcast de IPv6 es FF00::/8, equivalente a 255.255.255.255 de IPv4.", False),
 ("La autoconfigurada de IPv6 es FE80::/64, equivalente a 169.254.0.0/16 de IPv4.", True)],
 "La tabla de la p60 tiene cinco filas: No especificada, 0.0.0.0 / ::; Loopback, 127.0.0.1 / ::1; Autoconfigurada, 169.254.0.0/16 / FE80::/64; Broadcast, 255.255.255.255 / \"Uses multicasts instead\"; Multicast, 224.0.0.0/4 / FF00::/8. La afirmación que pone la loopback en :: confunde dos filas: :: es la no especificada y la loopback es ::1. La que llama broadcast a FF00::/8 también confunde filas: FF00::/8 es multicast, y en IPv6 no hay broadcast.")

Q("m4-s18", "Especiales y equivalencias", "falsas", "las direcciones especiales de IPv6 y sus equivalentes en IPv4", [
 ("El multicast de IPv6 es FF00::/8, y el de IPv4 es 224.0.0.0/4.", True),
 ("La dirección loopback de IPv6 es ::1.", True),
 ("La autoconfigurada de IPv6 equivale a la 127.0.0.1 de IPv4, como así también la loopback.", False),
 ("FF01::1 es una dirección de broadcast limitada a la propia interfaz.", False),
 ("En la tabla de coexistencia, ::1/128 figura como IPv6 loopback, con la precedencia más alta de la tabla.", True)],
 "Según la p60, el multicast es FF00::/8 en IPv6 y 224.0.0.0/4 en IPv4, y la loopback es ::1. La autoconfigurada (FE80::/64) no equivale a 127.0.0.1 sino a 169.254.0.0/16, es decir a APIPA. Sólo la loopback equivale a 127.0.0.1, así que la afirmación compuesta es falsa. FF01::1 empieza con FF, o sea que es multicast (p59–60), y en IPv6 no existe el broadcast. En la p67, ::1/128 tiene precedencia 50, la más alta de la tabla.")

Q("m4-s19", "Unicast Global", "verdaderas", "las direcciones Unicast Global", [
 ("Son direcciones ruteables en IPv6 y comienzan con 2 o con 3 (2000::/3).", True),
 ("Reservan 16 bits para subnetting interno de la organización.", True),
 ("Reservan 16 bits para el Interface ID y 64 bits para el Subnet ID de la organización.", False),
 ("Sus primeros 3 bits son 001, y ese prefijo lo administra IANA.", True),
 ("El Global Routing Prefix de 45 bits lo define la organización, y el Subnet ID lo asigna el ISP.", False)],
 "La p61 enumera tres características: son ruteables en IPv6, reservan 16 bits para subnetting interno y comienzan con 2 o con 3 (2000::/3). La estructura es 001 (prefix managed by IANA) + 45 bits de Global Routing Prefix (assigned to top-level ISPs) + 16 de Subnet ID (subnet bits for organizations) + 64 de Interface ID. La afirmación que da 16 bits al Interface ID y 64 al Subnet ID invierte los tamaños. La de quién asigna invierte los responsables: el ISP asigna el prefijo y la organización define el Subnet ID.")

Q("m4-s19", "Estructura de la global", "falsas", "la estructura y el uso de la dirección Unicast Global", [
 ("La parte que viene de afuera de la organización ocupa 48 bits: 3 fijos más 45 de Global Routing Prefix.", True),
 ("Es el equivalente IPv6 de una dirección IPv4 privada, porque no puede rutearse en Internet.", False),
 ("El Interface ID ocupa los últimos 64 bits y es el identificador de la interfaz del cliente.", True),
 ("Toda dirección que comienza con 2001 es Teredo, así que nunca puede ser Unicast Global.", False),
 ("Comienzan con FD, porque sus primeros 8 bits son 11111101.", False)],
 "En la p61 la llave superior marca 48 bits (3 + 45) antes del Subnet ID de 16 y el Interface ID de 64 (\"Client interface ID\"). La global es ruteable (característica 1), así que equivale a una pública. La equivalente a las privadas es la Unicast Local Única (p62). Teredo es sólo 2001::/32, o sea 2001:0000 (p67): una 2001:0DB8 o una 2001:0404 son globales. El prefijo 11111101 = FD es el de la ULA. La global empieza con 001, por eso arranca en 2 o en 3.")

Q("m4-s20", "Unicast Local Única", "verdaderas", "las direcciones Unicast Local Única", [
 ("Son equivalentes a las direcciones IP privadas de IPv4.", True),
 ("Requieren un ID de Organización para ser generadas en forma aleatoria.", True),
 ("Son generadas automáticamente por todos los host IPv6 y son similares a las de APIPA.", False),
 ("Su estructura es 8 bits de prefijo, 40 de Organization ID, 16 de Subnet ID y 64 de Interface ID.", True),
 ("Comienzan con FE80 y utilizan 16 bits para subdireccionamiento interno.", False)],
 "La p62 enumera: 1, equivalen a las IP privadas; 2, requieren un ID de Organización para ser generadas en forma aleatoria; 3, usan 16 bits para subdireccionamiento interno. La estructura es 11111101 (8 bits, FD00::/8) + 40 de Organization ID + 16 de Subnet ID + 64 de Interface ID. \"Generadas automáticamente por todos los host\" y \"similares a APIPA\" son características de la link-local (p63). La afirmación del FE80 es compuesta: los 16 bits de subred son de la ULA, pero FE80 es el prefijo de la link-local.")

Q("m4-s20", "Prefijo y uso de ULA", "verdaderas", "el prefijo y el uso de las direcciones Unicast Local Única", [
 ("La diapositiva de ULA indica FD00::/8, y la tabla de coexistencia lista el bloque FC00::/7 como Unique local.", True),
 ("Se rutean en Internet y dentro de la organización, porque el Organization ID es único en el mundo.", False),
 ("FD00::0:5EFE:192.168.137.133, la dirección ISATAP privada del ejemplo, tiene el prefijo de las ULA.", True),
 ("No tienen Subnet ID: los 16 bits que siguen al Organization ID valen siempre cero.", False),
 ("Su Organization ID lo asigna el ISP, igual que el Global Routing Prefix de las direcciones globales.", False)],
 "La p62 da FD00::/8 y la p67 lista FC00::/7 \"Unique local\". No se contradicen: FC00::/7 es el bloque completo y FD es la mitad que se usa. La dirección ISATAP privada de la p69 empieza con FD00, el prefijo ULA. Como equivalen a las privadas, no se rutean en Internet. El ID es aleatorio, lo que hace improbable que choque con otro, pero no lo garantiza. Los 16 bits son de subdireccionamiento interno (característica 3), y el ID no lo asigna el ISP: se genera en forma aleatoria.")

Q("m4-s21", "Link-local", "verdaderas", "las direcciones Unicast Link-Local", [
 ("Son generadas automáticamente por todos los host IPv6.", True),
 ("Son similares a las direcciones IPv4 generadas por el protocolo APIPA.", True),
 ("Incluyen el Id de Zona que identifica la interfaz, como el %3 de fe80::2b0:d0ff:fee9:4143%3.", True),
 ("Requieren un ID de Organización generado en forma aleatoria para poder crearse.", False),
 ("Su prefijo comienza con FE80.", True)],
 "Una sola es falsa. La p63 enumera: 1, generadas automáticamente por todos los host IPv6; 2, similares a las de APIPA; 3, a veces se usan en lugar del broadcast; 4, incluyen el Id de Zona que identifica la interfaz. Los ejemplos son fe80::2b0:d0ff:fee9:4143%3 y fe80::94bd:21cf:4080:e612%2, y el número después del % es el Id de Zona. El ID de Organización aleatorio es característica de la Unicast Local Única (p62): la link-local no necesita nada para generarse, se la arma cada host solo.")

Q("m4-s21", "Estructura de la link-local", "falsas", "la estructura y el uso de las direcciones Unicast Link-Local", [
 ("Sus primeros 10 bits son 1111111010, seguidos de 54 bits en cero y de 64 bits de Interface ID.", True),
 ("En algunas ocasiones son usadas en lugar del broadcast.", True),
 ("Equivalen a las direcciones IPv4 privadas como 192.168.0.0/16, pero acotadas a un único sitio.", False),
 ("Son las direcciones fec0::/10 que la tabla de coexistencia lista como Site local.", False),
 ("En la autoconfiguración, el cliente aparece con una link-local: fe80::d593:e1e:e612:53e4%10.", True)],
 "La estructura de la p63 es 10 bits (1111 1110 10) + 54 bits en cero + 64 bits de Interface ID, y la característica 3 dice que a veces se usan en lugar del broadcast. La p64 muestra al cliente con fe80::d593:e1e:e612:53e4%10. No equivalen a las privadas: equivalen a APIPA (169.254.0.0/16). Las equivalentes a las privadas son las ULA. fec0::/10 \"Site local\" es un prefijo distinto, que la p67 marca como obsoleto (depreciated). La link-local empieza con FE80.")

Q("m4-s21", "Comparación de los tres tipos unicast", "verdaderas", "la diferencia entre las direcciones Unicast Global, Local Única y Link-Local", [
 ("Las tres terminan con un Interface ID de 64 bits.", True),
 ("La global y la ULA reservan 16 bits para Subnet ID; la link-local no tiene Subnet ID.", True),
 ("La ULA y la link-local las genera automáticamente cada host, y la global la asigna el ISP.", False),
 ("La global equivale a APIPA, la ULA a una pública y la link-local a una privada de IPv4.", False),
 ("La ULA se usa dentro de la organización, y la link-local sólo dentro del enlace local.", True)],
 "Comparando las p61, p62 y p63: las tres cierran con 64 bits de Interface ID. La global (3+45+16) y la ULA (8+40+16) tienen 16 bits de subred, y la link-local tiene 54 ceros en su lugar. La que genera automáticamente cada host es sólo la link-local; la ULA necesita un ID de Organización aleatorio. Las equivalencias están todas corridas: la global es ruteable como una pública, la ULA equivale a las privadas y la link-local a APIPA. Por eso la ULA sirve dentro de la organización y la link-local sólo en el enlace.")

Q("m4-s23", "Coexistencia", "verdaderas", "la coexistencia entre IPv4 e IPv6", [
 ("Los tipos de nodos que muestra la cátedra son IPv4-Only, IPv6-Only e IPv4/IPv6.", True),
 ("Windows Server 2012 usa una doble arquitectura de capa IP para soportar IPv4 e IPv6 en un único stack.", True),
 ("Windows Server 2012 usa dos stacks de protocolo separados, uno para IPv4 y otro para IPv6.", False),
 ("El registro Host (AAAA) es el de IPv6, y los PTR sirven para búsquedas inversas en los dos protocolos.", True),
 ("Un nodo IPv4/IPv6 sólo puede comunicarse con un nodo IPv6-Only si pasa por un servidor Teredo.", False)],
 "La p65 muestra tres tipos de nodo: IPv4-Only Node, IPv4/IPv6 Node e IPv6-Only Node. La p66 dice textual: \"doble Arquitectura de Capa IP para soportar IPv4 e IPv6, en un único stack del protocolo\", así que la afirmación de los dos stacks separados es falsa. La misma diapositiva da el registro de host A para IPv4, el de host AAAA para IPv6 y el PTR para los dos. Un nodo de doble capa habla IPv6 en forma nativa. Teredo es para cruzar una internet IPv4 a través de NAT (p71), no un paso obligado.")

Q("m4-s23", "Tabla de prefijos", "falsas", "la tabla de prefijos de coexistencia entre IPv4 e IPv6", [
 ("2002::/16 corresponde a 6to4, y 2001::/32 corresponde a Teredo.", True),
 ("2001::/32 corresponde a 6to4, y 2002::/16 corresponde a Teredo.", False),
 ("::1/128 es la loopback y tiene la mayor precedencia de la tabla (50).", True),
 ("fec0::/10 corresponde a Unique local y tiene precedencia 3.", False),
 ("Site local (fec0::/10) y 6Bone (3ffe::/16) figuran como obsoletos (depreciated).", True)],
 "En la tabla de la p67: ::1/128 loopback (50), ::/0 Default gateway (40), ::ffff:0:0/96 IPv4 compatible (10), 2002::/16 6to4 (7), 2001::/32 Teredo (5), FC00::/7 Unique local (3), y con precedencia 1 los obsoletos ::/96, fec0::/10 Site local y 3ffe::/16 6Bone. La afirmación que asigna 2001 a 6to4 y 2002 a Teredo los intercambia. La de fec0::/10 mezcla dos filas: Unique local con precedencia 3 es FC00::/7, y fec0::/10 es Site local, obsoleta, con precedencia 1.")

Q("m4-s24", "Tunneling e ISATAP", "verdaderas", "el tunneling IPv6 sobre IPv4 e ISATAP", [
 ("La tunelización IPv6 sobre IPv4 permite que hosts IPv6 se comuniquen a través de una red IPv4.", True),
 ("En el túnel, el paquete IPv6 completo se encapsula detrás de un encabezado IPv4.", True),
 ("ISATAP permite comunicaciones IPv6 sobre una intranet IPv4 y usa la dirección IPv4 dentro de la IPv6.", True),
 ("ISATAP da conectividad IPv6 sobre una internet IPv4 a través de NAT y necesita un servidor para iniciar.", False),
 ("ISATAP se habilita creando un registro AAAA llamado ISATAP con la dirección IPv6 del router ISATAP.", False)],
 "La definición de tunneling es textual de la p68, y el gráfico muestra el IPv6 Packet entero (header, extension headers, datos) metido detrás de un IPv4 header. La p69 dice que ISATAP permite comunicaciones IPv6 sobre una intranet IPv4, se habilita con un registro host ISATAP y usa la IPv4 como parte de la IPv6. Cruzar una internet IPv4 a través de NAT con un servidor que inicia la comunicación es Teredo (p71). En el TP4 el registro es un A que apunta a la IPv4 del router, no un AAAA con su IPv6.")

Q("m4-s24", "6to4 y Teredo", "verdaderas", "las tecnologías de transición 6to4 y Teredo", [
 ("6to4 permite conectividad IPv6 sobre una internet IPv4 y trabaja sitio a sitio o host a sitio.", True),
 ("6to4 se puede implementar junto con NAT, como así también Teredo.", False),
 ("Teredo da conectividad IPv6 sobre una internet IPv4 a través de NAT, y necesita un servidor Teredo.", True),
 ("6to4 usa el formato de dirección de red 2001:WWXX:YYZZ:Subnet_ID::/64.", False),
 ("Windows Server 2012 es por defecto cliente Teredo, y puede configurarse como servidor o de reenvío.", True)],
 "La p70 dice de 6to4: conectividad IPv6 sobre una internet IPv4, sitio a sitio o host a sitio, \"no se puede implementar junto con NAT\" y formato 2002:WWXX:YYZZ:Subnet_ID::/64. La afirmación compuesta sobre NAT es falsa en su primera mitad: Teredo sí funciona con NAT, 6to4 no. La del formato cambia 2002 por 2001, y 2001::/32 es Teredo (p67). La p71 dice que Teredo funciona a través de NAT, necesita un servidor Teredo, y que Windows Server es cliente por defecto y puede ser cliente, servidor o servidor de reenvío.")

Q("m4-s24", "Comparación de transiciones", "falsas", "ISATAP, 6to4 y Teredo", [
 ("ISATAP conecta todos los nodos a una única red IPv6.", True),
 ("Teredo se configura con el cmdlet Set-NetIsatapConfiguration.", False),
 ("En redes configuradas con dominio, Windows Server debe ser un cliente Teredo \"enterprise\".", True),
 ("6to4 trabaja sólo dentro de una intranet IPv4, mientras que ISATAP cruza la internet IPv4.", False),
 ("En una dirección ISATAP, la IPv4 del host se escribe en hexadecimal después del prefijo 2002.", False)],
 "La p69 dice que ISATAP conecta todos los nodos a una única red IPv6 y trabaja sobre una intranet IPv4. La p70 dice que 6to4 trabaja sobre una internet IPv4, así que la afirmación que los ubica al revés es falsa. Teredo se configura con Set-NetTeredoConfiguration (p71). Set-NetIsatapConfiguration existe, pero es el de ISATAP (TP4). El cliente \"enterprise\" en redes con dominio es textual de la p71. En ISATAP la IPv4 va al final, en decimal (::0:5EFE:192.168.137.133). El 2002 con la IPv4 en hexadecimal es el formato de 6to4.")
