# -*- coding: utf-8 -*-
INTRO = ('<p>Esta unidad trata de cómo se identifica cada equipo en la red y cómo esa identificación se reparte y se traduce. Cubre la suite TCP/IP y el direccionamiento IPv4, DHCP (que reparte las direcciones), DNS (que traduce nombres en direcciones) e IPv6 (que reemplaza a IPv4 y tiene que convivir con él). Es la unidad más larga en diapositivas (72), pero lo que toman los parciales está concentrado.</p>'
 '<p>Lo más tomado son los <b>tipos de direcciones IPv6</b> (formato y abreviación, especiales, unicast global, unicast local única y link-local): aparecen en 4 de los 5 exámenes, como pregunta de desarrollo y como "diga cuál es incorrecta y por qué". Le siguen la <b>coexistencia y transición</b> (tipos de nodos, ISATAP, 6to4, Teredo) y el <b>ámbito DHCP</b>. TCP/IP, IPv4, el resto de DHCP y todo DNS nunca fueron tomados, pero están desarrollados completos por si "toman todo".</p>')

CONEXIONES = ('<ul>'
 '<li><b>Con M2 (AD DS):</b> DNS sirve para "ubicar controladores de dominios y servidores de catálogo globales" (p37). El asistente de instalación de AD DS es uno de los dos métodos para instalar DNS (p48). Las zonas integradas en AD guardan los datos en AD DS y usan su replicación multimaster (p51). La autorización de DHCP registra el servidor en el dominio de AD (p23).</li>'
 '<li><b>Con M3 (objetos y delegación):</b> la delegación de DHCP se hace con grupos, DHCP Administrators y DHCP Users (p32), con la misma lógica de delegar mediante grupos. Las zonas integradas en AD permiten delegar zonas, dominios y registros (p51).</li>'
 '<li><b>Con M6 (GPO):</b> LLMNR "puede ser controlado a través de políticas de grupo" (p40).</li>'
 '<li><b>Con M7 (acceso a la red):</b> NAP figura en la p30 como medida contra clientes DHCP no autorizados; en el M7 tiene diapositiva propia.</li>'
 '<li><b>Con el práctico:</b> el TP3 arma el scope "Oficina Salta" (rango, exclusiones, router y reserva para la laptop de un gerente). El TP4 arma redes IPv6 globales 2001:db8:0:1::/64 y 2001:db8:0:2::/64, configura stateless con router advertisements y monta ISATAP (registro A en el DNS, GlobalQueryBlockList, <code>Set-NetIsatapConfiguration</code>). Es la práctica de las p61, p64 y p69.</li>'
 '<li><b>Dentro de la unidad:</b> pública/privada/APIPA de IPv4 (p9, p60) ↔ global/ULA/link-local de IPv6 (p61–63). Registros A/AAAA/PTR (p38, p57, p66). Lo que IPv6 reemplaza de IPv4: broadcast → multicast, ARP → Neighbor Solicitation (p3, p57, p60).</li>'
 '</ul>')

FIDELIDAD = {
 "fuentes": "aaso_mod_4_2026.pdf, diapositivas p1–72 (incluida la sección rotulada \"Módulo 5: Conceptos de IPv6\", p54–71, tratada como parte del M4). Renderizadas y transcriptas desde imagen las 45 diapositivas sin texto: p3, p4, p6, p7, p8, p10, p11, p13, p20, p21, p22, p23, p24, p25, p26, p29, p32, p33, p36, p39, p41, p43, p44, p45, p46, p47, p48, p49, p50, p51, p52, p55, p57, p58, p60, p61, p62, p63, p64, p65, p67, p68, p69, p70, p71 (más la imagen que acompaña al texto de p9). Ejemplos y procedimientos de práctica tomados del TP3 (scope Oficina Salta, reserva, autorización, 2 grupos de seguridad) y del TP4 (redes 2001:db8:0:1::/64 y 0:2::/64, stateless, ISATAP). Calibración: 02-patron-evaluacion.md (P25-T1 D3 y D5, P25-T2 D5, R24-T1 D3, R24-T2 D3, MOD 5).",
 "agregado": "Marcado con caja agregado: funciones de los protocolos de aplicación (s1); fin de la clase E (s3); hosts útiles por subred y la caja de supernetting, que no está en el material 2026 (s4); forma correcta de Set-DNSClientServerAddresses → Set-DnsClientServerAddress (p14) y de GetNetIPAddress → Get-NetIPAddress (p16) (s5); DORA y la corrección DHCPPACK → DHCPACK (s6); opción 82 y uso del relay entre subredes (s7); precedencia entre niveles de opciones y clases (s8); %SystemRoot% y j50.chk (s9); 802.1X y DHPC (s10); qué guarda cada tipo de registro DNS (s12); corrección de 4,294,467,295 → 2^32 = 4.294.967.296 y significado de la fila 576/1280 bytes = MTU mínima (s16); alcance de FF01::1 y uso de la no especificada (s18); 2001:DB8::/32 reservado para documentación (s19); relación FC00::/7 – FD00::/8 y un ejemplo de ULA armado (s20); prefijo formal FE80::/10 frente a los rótulos \"FE80::/8\" (p63) y \"FE80::/64\" (p60) (s21); los pasos de la autoconfiguración, que la p64 dice que son 6 pero no enumera (s22); lectura de la tabla de precedencias y \"depreciated\" = deprecated (s23); identificador ISATAP 0:5EFE/200:5EFE y cálculo de WWXX:YYZZ en 6to4 con ejemplo (s24). Inferencia propia, marcada en la caja trampa de s17: cuál de las tres direcciones de MOD 5c es la incorrecta (E3D7::…, por el prefijo y no por la sintaxis). La cátedra no publica la respuesta.",
 "huecos": "Ninguna imagen ilegible. \"Instalar el rol de Servidor DHCP\" (sub-objetivo de p18) no tiene diapositiva propia: se desarrolló con el procedimiento del TP3 y se indica la fuente. La p64 dice que la autoconfiguración es un proceso de 6 pasos y no los enumera; los pasos van como agregado. En la p71 el texto está cortado (\"Windows Server 201\"). Se transcribe así y se entiende 2012. La p21 rotula \"DHCPPACK\" (se corrige en agregado)."
}

DESARROLLO = [
 {"id": "m4-d01", "seccion": "m4-s8", "real": "P25-T1 D3",
  "pregunta": "Acerca del Servicio DHCP: defina qué es un ámbito o \"scope\" de direcciones, cuáles son las propiedades de ese ámbito, para qué se usan, y qué alcance pueden tener.",
  "modelo": "<p><b>Definición.</b> \"Un scope es un rango de direcciones IP que están disponibles para asignar\" (M4 p24). Es la unidad con la que el servidor DHCP organiza qué direcciones presta en cada red.</p>"
   "<p><b>Propiedades</b> (p24): <b>Network ID</b> (la red del ámbito), <b>Subnet mask</b>, <b>Network IP address range</b> (primera y última dirección que se prestan), <b>Exclusion range</b> (direcciones del rango que no se prestan porque son estáticas), <b>Lease duration</b> (cuánto dura el alquiler antes de renovarse), <b>Router</b> (puerta de enlace) y <b>Scope name</b>. Dentro del ámbito se configuran además las <b>reservas</b> (una MAC atada a una IP, p25) y las <b>opciones</b>: \"los parámetros de la configuración que el servicio de DHCP asigna a los clientes junto con la dirección IP\", como el router, el DNS server, el WINS server y el nombre de dominio DNS (p26).</p>"
   "<p><b>Para qué se usan.</b> Para que el servidor entregue automáticamente a cada cliente de una red una dirección válida y libre con su máscara, su gateway y su DNS, renovando la concesión y llevando el registro en su base de datos (ámbitos, reservas y direcciones alquiladas, p28). Así se elimina la configuración manual, que \"puede ser errónea\" e \"incrementa el trabajo administrativo\" (p19).</p>"
   "<p><b>Alcance.</b> Cada ámbito corresponde a una red o subred. Un mismo servidor puede tener varios ámbitos (Scope A para la LAN A, Scope B para la LAN B, p24), para subredes remotas gracias al agente de reenvío (p22), y hay ámbitos IPv4 e IPv6 (p29). Las opciones se aplican en cuatro niveles: <b>Server</b> (todos los ámbitos), <b>Ámbito</b>, <b>Clase</b> y <b>Reservadas al cliente</b> (p27). Las estadísticas también pueden verse por servidor o por ámbito (p33).</p>"
   "<p><b>Ejemplo</b> (TP3). Scope \"Oficina Salta\": rango 192.168.0.2 a 192.168.0.200, máscara 255.255.255.0 (/24), exclusión 192.168.0.2 a 192.168.0.10 para los servidores con IP estática, opción Router 192.168.0.1, lease por defecto, y una reserva para la laptop del gerente, que siempre recibe la misma IP pero sigue en DHCP para poder usarse fuera de la empresa.</p>"},
 {"id": "m4-d02", "seccion": "m4-s21", "real": "P25-T1 D5 / R24-T2 D3",
  "pregunta": "Acerca de las Direcciones IPv6 \"Unicast Local Única\" y \"Unicast Link Local\": describa a cada una, diga para qué se usan, exprese un ejemplo y explique cuál es la diferencia entre ambas.",
  "modelo": "<p><b>Unicast Local Única (ULA), M4 p62.</b> \"Son equivalentes a las direcciones IP privadas. Requieren un ID de Organización para ser generadas en forma aleatoria. Utilizan 16 bit para subdireccionamiento interno.\" Estructura de 128 bits: <b>8</b> bits fijos 11111101 (prefijo <b>FD00::/8</b>; la tabla de la p67 lista el bloque FC00::/7 \"Unique local\") + <b>40</b> bits de Organization ID aleatorio + <b>16</b> de Subnet ID + <b>64</b> de Interface ID. <b>Uso:</b> direccionar la red interna de una organización, con subredes, sin depender del ISP. Se rutea entre las subredes de la empresa pero no en Internet, como 10.0.0.0/8 o 192.168.0.0/16 en IPv4. El ID aleatorio hace improbable que choque con el de otra organización si las redes se interconectan. <b>Ejemplo:</b> la ISATAP privada de la p69, FD00::0:5EFE:192.168.137.133; o, con un ID 3A:91C2:7B04, la subred FD3A:91C2:7B04:1::/64 y el host FD3A:91C2:7B04:1::10.</p>"
   "<p><b>Unicast Link-Local, M4 p63.</b> \"Son generadas automáticamente por todos los host IPv6. Son similares a las direcciones IPv4 generadas por el protocolo APIPA. En algunas ocasiones son usadas en lugar del broadcast. Incluye el Id de Zona que identifica la interface.\" Estructura: <b>10</b> bits 1111111010 (comienzan con FE80; en la p60 figura como la autoconfigurada FE80::/64) + <b>54</b> bits en cero + <b>64</b> de Interface ID. <b>Uso:</b> comunicarse con los vecinos del mismo enlace sin router ni servidor: descubrir routers, resolver direcciones (IPv6 no tiene broadcast, p60) y autoconfigurarse (p64). <b>Ejemplo:</b> fe80::2b0:d0ff:fee9:4143%3, donde %3 es el Id de Zona, es decir la interfaz por la que sale.</p>"
   "<p><b>Diferencia.</b> La ULA es la <b>privada de la organización</b>: hay que generarla con un ID de organización, tiene 16 bits de subred y alcanza a toda la red interna. La link-local la <b>genera sola cada host</b>, como APIPA, no tiene subred (54 ceros), sólo vale en el enlace local, no se rutea y necesita el Id de Zona. Prefijos: FD frente a FE80. Equivalente IPv4: privada frente a APIPA (169.254.0.0/16). Las dos terminan en un Interface ID de 64 bits.</p>"},
 {"id": "m4-d03", "seccion": "m4-s19", "real": "P25-T2 D5",
  "pregunta": "Acerca de las Direcciones IPv6 \"Unicast Global\" y \"Direcciones Especiales\": describa a cada una, diga para qué se usan, exprese un ejemplo.",
  "modelo": "<p><b>Unicast Global, M4 p61.</b> \"Son direcciones ruteables en IPv6. Reservan 16 bit para subneting interno. Comienzan con 2 o con 3 (2000::/3).\" Estructura: <b>3</b> bits 001 (prefix managed by IANA) + <b>45</b> de Global Routing Prefix (assigned to top-level ISPs), o sea 48 bits que vienen de afuera, + <b>16</b> de Subnet ID (subnet bits for organizations) + <b>64</b> de Interface ID (client interface ID). Empiezan con 2 o 3 porque el primer dígito hexadecimal arranca con 001. <b>Uso:</b> identificar en forma única y ruteable a un equipo en Internet. Es el equivalente IPv6 de una IP pública (p9), con 16 bits para que la organización arme sus subredes. <b>Ejemplo:</b> 2001:DB8:0:2F3B:2AA:FF:FE28:9C5A (p58). 2001:0DB8:0000 es el prefijo de 48 bits, 2F3B el Subnet ID y 02AA:00FF:FE28:9C5A el Interface ID. En el TP4: la red 2001:db8:0:1::/64.</p>"
   "<p><b>Direcciones Especiales, M4 p60.</b> Son direcciones con una función fija, que no identifican a un equipo de la red:</p>"
   "<ul><li><b>No especificada</b> <code>::</code> (IPv4 0.0.0.0): todos los bits en cero, ausencia de dirección.</li>"
   "<li><b>Loopback</b> <code>::1</code> (IPv4 127.0.0.1): la propia máquina. En la p67 figura como ::1/128 con la mayor precedencia.</li>"
   "<li><b>Autoconfigurada</b> <code>FE80::/64</code> (IPv4 169.254.0.0/16): la link-local que se genera cada host, como APIPA.</li>"
   "<li><b>Broadcast</b> (IPv4 255.255.255.255): <b>no existe en IPv6</b>, \"uses multicasts instead\".</li>"
   "<li><b>Multicast</b> <code>FF00::/8</code> (IPv4 224.0.0.0/4): un paquete para un grupo de interfaces.</li></ul>"
   "<p><b>Uso:</b> probar el propio stack (::1), indicar que todavía no hay dirección (::), comunicarse en el enlace sin configuración (FE80) y llegar a grupos en lugar de hacer broadcast (FF00::/8). <b>Ejemplo:</b> FF01::1, que es FF01:0:0:0:0:0:0:1 abreviada (p59), es multicast porque empieza con FF; un ping a ::1 prueba la pila IPv6 local.</p>"},
 {"id": "m4-d04", "seccion": "m4-s24", "real": "MOD 5 (a–c)",
  "pregunta": "a) Defina los mecanismos de convivencia IPv4-IPv6 y los tipos de nodos. b) Explique cómo funcionan ISATAP y 6to4. c) Indique cuál de estas direcciones IPv6 es incorrecta y por qué: FF01::1 · 2001:404:1:1000::EF0:BC00 · E3D7::51F4:C8:C0A8:6420.",
  "modelo": "<p><b>a) Tipos de nodos</b> (p65): <b>IPv4-Only Node</b> (sólo IPv4), <b>IPv6-Only Node</b> (sólo IPv6) e <b>IPv4/IPv6 Node</b> (habla los dos). <b>Mecanismos de convivencia:</b> (1) la <b>doble capa IP</b>: \"Windows Server 2012 usa una doble Arquitectura de Capa IP para soportar IPv4 e IPv6, en un único stack del protocolo\", con registros Host (A) para IPv4, Host (AAAA) para IPv6 y PTR para los dos (p66); (2) el <b>tunneling IPv6 sobre IPv4</b>, que \"permite que host IPv6 se comuniquen a través de una red IPv4\" metiendo el paquete IPv6 entero detrás de un encabezado IPv4 (p68). Sobre el tunneling funcionan las tecnologías de transición ISATAP, 6to4 y Teredo. La tabla de prefijos de la p67 da 2002::/16 para 6to4 y 2001::/32 para Teredo. Ejemplo: un servidor de doble capa publica para el mismo nombre un A y un AAAA, y lo alcanzan tanto un nodo IPv4-Only como uno IPv6-Only.</p>"
   "<p><b>b) ISATAP</b> (p69): \"Permite comunicaciones IPv6 sobre una intranet IPv4. Puede ser habilitada configurando un registro host ISATAP. Conecta todos los nodos a una única red IPv6. Usa la dirección IPv4 como parte de la dirección IPv6.\" Los hosts ISATAP de una intranet sólo IPv4 encuentran al router ISATAP resolviendo el nombre ISATAP en el DNS, y por él llegan a la red IPv6. Ejemplos: privada FD00::0:5EFE:192.168.137.133; pública 2001:db8::200:5EFE:131.107.137.133. En el TP4: registro A \"ISATAP\" apuntando a la IPv4 del router, Set-NetIsatapConfiguration -Router en el router y -State Enabled en el cliente. <b>6to4</b> (p70): \"Permite conectividad IPv6 sobre una internet IPv4. Trabaja sitio a sitio o host a sitio. No se puede implementar junto con NAT.\" Formato 2002:WWXX:YYZZ:Subnet_ID::/64. Dos routers 6to4 (IPv6/IPv4) unen sus sitios a través de la Internet IPv4. Ejemplo (agregado: WWXX:YYZZ es la IPv4 pública del router en hexadecimal): con 131.107.0.1 el sitio usa 2002:836B:0001::/48. Por eso no funciona detrás de NAT. Para ese caso está Teredo (p71).</p>"
   "<p><b>c)</b> Las tres respetan la sintaxis de la p59 (bloques de hasta 4 dígitos hexadecimales, un solo ::). <code>FF01::1</code> es correcta: es ejemplo textual de la p59 y es multicast (FF00::/8). <code>2001:404:1:1000::EF0:BC00</code> es correcta: 6 bloques más un :: que vale por 2. Empieza con 2, así que es unicast global (2000::/3). No es Teredo, porque 2001::/32 exige 2001:0000. <code>E3D7::51F4:C8:C0A8:6420</code> está bien escrita (el :: vale por 3 bloques), pero empieza con E, y ese prefijo no corresponde a ningún tipo de dirección de la cátedra. No es global (2 o 3), ni ULA (FD), ni link-local (FE80), ni multicast (FF). <b>Conclusión:</b> por formato ninguna es incorrecta (el enunciado dice “si alguna”); por tipo, la tercera es la única que no corresponde a ningún prefijo de la cátedra. Escribí las dos lecturas. <i>(La cátedra no publica la respuesta. Este razonamiento es nuestro y conviene escribirlo completo, aclarando que la sintaxis es válida.)</i></p>"},
 {"id": "m4-d05", "seccion": "m4-s24", "real": "R24-T1 D3b",
  "pregunta": "Explique el mecanismo de coexistencia IPv4 a IPv6: 6to4.",
  "modelo": "<p><b>Definición.</b> 6to4 es una tecnología de transición de IPv4 a IPv6 basada en el tunneling IPv6 sobre IPv4: \"Permite conectividad IPv6 sobre una internet IPv4\" (M4 p70). El paquete IPv6 viaja encapsulado detrás de un encabezado IPv4 (p68) para cruzar una Internet que sólo entiende IPv4.</p>"
   "<p><b>Propiedades.</b> \"Trabaja sitio a sitio o host a sitio\". \"No se puede implementar junto con NAT\". Usa el formato de dirección de red <code>2002:WWXX:YYZZ:Subnet_ID::/64</code>, y en la tabla de prefijos de coexistencia figura como <code>2002::/16</code>, precedencia 7 (p67). Los extremos son <b>routers 6to4</b> de doble capa (IPv6/IPv4), y los hosts detrás de ellos también son IPv6/IPv4 (gráfico de la p70).</p>"
   "<p><b>Para qué se usa.</b> Para unir sitios IPv6 entre sí, o un host con un sitio, cuando entre ellos sólo hay Internet IPv4. A diferencia de ISATAP, que trabaja dentro de una <b>intranet</b> (p69), 6to4 cruza la <b>internet</b>. A diferencia de Teredo, que funciona \"a través de NAT\" con un servidor Teredo (p71), 6to4 necesita que el router tenga una IPv4 pública.</p>"
   "<p><b>Ejemplo</b> (cálculo agregado: WWXX:YYZZ es la IPv4 pública del router en hexadecimal). Un router 6to4 con la IPv4 pública 131.107.0.1 (131 = 0x83, 107 = 0x6B, 0 = 0x00, 1 = 0x01) le da a su sitio el prefijo 2002:836B:0001::/48, y la subred 1 del sitio es 2002:836B:1:1::/64. Otro sitio, con 80.58.3.25, usa 2002:503A:0319::/48. Los paquetes IPv6 entre los dos se encapsulan en IPv4 entre 131.107.0.1 y 80.58.3.25. Si el router estuviera detrás de NAT, la IPv4 embebida sería privada y no se podría alcanzar. Por eso 6to4 no funciona con NAT.</p>"},
]

GLOSARIO = [
 ("Socket", "Combinación de dirección IP, protocolo de transporte y número de puerto (p6).", "m4-s2"),
 ("Dirección IP privada", "No ruteable en Internet: 10.0.0.0/8, 172.16.0.0/12 y 192.168.0.0/16, asignadas localmente en las corporaciones (p9).", "m4-s3"),
 ("VLSM", "Máscara de red de longitud variable: subredes de distinto tamaño dentro de la misma red (/27 para LAN y /30 para WAN en el ejemplo de la p13).", "m4-s4"),
 ("Scope (ámbito)", "Rango de direcciones IP que están disponibles para asignar. Propiedades: Network ID, Subnet mask, rango, Lease duration, Router, Scope name, Exclusion range (p24).", "m4-s8"),
 ("Exclusion range", "Direcciones del rango del scope que no se prestan, porque son de equipos con IP estática (p24, TP3).", "m4-s8"),
 ("Reserva DHCP", "Asociación de una dirección MAC con una IP: el equipo sigue usando DHCP y recibe siempre la misma dirección (p25).", "m4-s8"),
 ("Opciones DHCP", "Parámetros de configuración que DHCP asigna junto con la IP (router, DNS, WINS, nombre de dominio). Se aplican en los niveles Server, Ámbito, Clase y Reservadas al cliente (p26–27).", "m4-s8"),
 ("Agente de reenvío DHCP", "Recibe el broadcast del cliente y lo reenvía en unicast al servidor DHCP de otra subred, agregando información (p22).", "m4-s7"),
 ("Autorización DHCP", "Proceso de registrar el servicio DHCP en un dominio de Directorio Activo. Un servidor desautorizado no responde solicitudes (p23).", "m4-s7"),
 ("Zona DNS", "Porción específica del espacio de nombres de DNS que contiene registros DNS. Puede ser Forward lookup o Reverse lookup (p38).", "m4-s12"),
 ("Zona stub", "Copia de una zona que contiene sólo los registros para ubicar los servidores de nombres (p49).", "m4-s15"),
 ("Zona integrada en AD", "Sus datos se guardan en AD DS y no en archivos de zona. Permite escrituras multimaster y actualizaciones dinámicas seguras (p49, p51).", "m4-s15"),
 ("Root hints", "Contienen las direcciones IP de los servidores DNS raíz (p44).", "m4-s14"),
 ("Forwarder", "Servidor DNS designado para resolver nombres de dominio externos o fuera del sitio. Recibe consultas recursivas y hace consultas iterativas (p46).", "m4-s14"),
 ("LLMNR", "Resolución de nombres local multicast que no usa DNS ni WINS. Diseñado para IPv6, requiere Network Discovery (p40).", "m4-s13"),
 ("Nombre NetBIOS", "15 caracteres para el nombre más un 16vo que identifica el servicio, en un espacio de nombres chato (p36).", "m4-s11"),
 ("Unicast Global", "Ruteable en IPv6, comienza con 2 o 3 (2000::/3). Estructura 001 + 45 Global Routing Prefix + 16 Subnet ID + 64 Interface ID (p61).", "m4-s19"),
 ("Unicast Local Única (ULA)", "Equivalente a las privadas. FD00::/8 (FC00::/7 en p67). Estructura 8 + 40 Organization ID aleatorio + 16 Subnet ID + 64 Interface ID (p62).", "m4-s20"),
 ("Unicast Link-Local", "Generada automáticamente por cada host, como APIPA. Comienza con FE80, estructura 10 + 54 ceros + 64 Interface ID, e incluye el Id de Zona (%n) (p63).", "m4-s21"),
 ("Id de Zona", "Número después del % en una link-local (fe80::…%3) que identifica la interfaz (p63).", "m4-s21"),
 ("Direcciones especiales IPv6", "No especificada ::, loopback ::1, autoconfigurada FE80::/64, multicast FF00::/8. No hay broadcast: se usa multicast (p60).", "m4-s18"),
 ("Doble capa IP", "Arquitectura de Windows Server 2012 que soporta IPv4 e IPv6 en un único stack, con registros A, AAAA y PTR (p66).", "m4-s23"),
 ("ISATAP", "IPv6 sobre una intranet IPv4. Se habilita con un registro host ISATAP y embebe la IPv4 en la IPv6 (…:5EFE:192.168.137.133) (p69).", "m4-s24"),
 ("6to4", "IPv6 sobre una internet IPv4, sitio a sitio o host a sitio. No funciona con NAT. Formato 2002:WWXX:YYZZ:Subnet_ID::/64 (p70).", "m4-s24"),
 ("Teredo", "IPv6 sobre una internet IPv4 a través de NAT. Necesita un servidor Teredo; prefijo 2001::/32; Set-NetTeredoConfiguration (p67, p71).", "m4-s24"),
]

AUDITORIA = [
 # objetivos generales
 ("Objetivo: Describir la suite del protocolo TCP/IP", "m4-s1"),
 ("Objetivo: Describir el direccionamiento IPv4", "m4-s3"),
 ("Objetivo: Describir el servicio DHCP", "m4-s6"),
 ("Objetivo: Describir el servicio DNS", "m4-s11"),
 ("Objetivo: Describir IPv6", "m4-s16"),
 # sub-objetivos DHCP
 ("Objetivo DHCP: Instalar del Rol de Servidor DHCP (sin diapositiva propia; desarrollado desde TP3)", "m4-s6"),
 ("Objetivo DHCP: Configurar los ámbitos de direcciones", "m4-s8"),
 ("Objetivo DHCP: Administrar la base de datos de DHCP", "m4-s9"),
 ("Objetivo DHCP: Asegurar y monitorear el rol del servidor DHCP", "m4-s10"),
 # sub-objetivos DNS
 ("Objetivo DNS: Describir el nombre de una computadora", "m4-s11"),
 ("Objetivo DNS: Describir DNS", "m4-s11"),
 ("Objetivo DNS: Describir las zonas y los registros", "m4-s12"),
 ("Objetivo DNS: Describir cómo los nombres de internet son resueltos", "m4-s13"),
 ("Objetivo DNS: Describir la resolución de nombres multicast", "m4-s13"),
 ("Objetivo DNS: Describir cómo los clientes resuelven los nombres", "m4-s13"),
 ("Objetivo DNS: Explicar cómo resolver problemas", "m4-s13"),
 # sub-objetivos IPv6
 ("Objetivo IPv6: Describir las características y beneficios de IPv6", "m4-s16"),
 ("Objetivo IPv6: Describir el direccionamiento de IPv6", "m4-s17"),
 ("Objetivo IPv6: Describir la coexistencia de IPv6 e IPv4", "m4-s23"),
 ("Objetivo IPv6: Describir las tecnologías de transición de IPv4 a IPv6", "m4-s24"),
 # títulos de diapositiva
 ("Título p3–4: Suite de Protocolos TCP/IP", "m4-s1"),
 ("Título p5: Protocolos de la Capa de Aplicación", "m4-s1"),
 ("Título p6: Socket", "m4-s2"),
 ("Título p7: Puertos Bien Conocidos", "m4-s2"),
 ("Título p8: Direccionamiento IPv4", "m4-s3"),
 ("Título p9: Direcciones IP Públicas y Privadas", "m4-s3"),
 ("Título p10: Direcciones IP y su valor Binario", "m4-s3"),
 ("Título p11: Implementación simple de IPv4", "m4-s3"),
 ("Título p12: Subnetting en IPv4", "m4-s4"),
 ("Título p13: Máscara de Red de Longitud Variable", "m4-s4"),
 ("Título p14: Configurar Direcciones IPv4 con Comandos", "m4-s5"),
 ("Título p15: Herramientas para Solucionar Problemas de Direccionamiento IPv4", "m4-s5"),
 ("Título p16: Cmdlets para Direccionamiento IPv4", "m4-s5"),
 ("Título p18: Implementar DHCP (objetivos)", "m4-s6"),
 ("Título p19: Beneficios de DHCP", "m4-s6"),
 ("Título p20: Entrega de Direcciones IP", "m4-s6"),
 ("Título p21: Paquetes de Alquiler de Direcciones", "m4-s6"),
 ("Título p22: Agente de Reenvío DHCP", "m4-s7"),
 ("Título p23: Autorización Servidor DHCP", "m4-s7"),
 ("Título p24: Ámbitos de direcciones IP", "m4-s8"),
 ("Título p25: Reserva de Direcciones IP", "m4-s8"),
 ("Título p26: Opciones de DHCP", "m4-s8"),
 ("Título p27: Cómo se aplican las opciones de DHCP", "m4-s8"),
 ("Título p28: Base de Datos DHCP", "m4-s9"),
 ("Título p29: Backup de la Base de Datos de DHCP", "m4-s9"),
 ("Título p30: Prevenir el alquiler de direcciones IP a computadores no autorizados", "m4-s10"),
 ("Título p31: Prevenir de Alquilar Direcciones IP a cualquier servidor DHCP en la red", "m4-s10"),
 ("Título p32: Delegar la Administración de DHCP", "m4-s10"),
 ("Título p33: Estadísticas DHCP", "m4-s10"),
 ("Título p35: Implementar Resolución de Nombres DNS (objetivos)", "m4-s11"),
 ("Título p36: Tipos de Nombres de Computadora", "m4-s11"),
 ("Título p37: Qué es DNS", "m4-s11"),
 ("Título p38: Zonas DNS y Registros", "m4-s12"),
 ("Título p39: Cómo son resueltos los nombres DNS", "m4-s13"),
 ("Título p40: Resolución de nombres local Multicast", "m4-s13"),
 ("Título p41: Cómo los clientes resuelven un nombre", "m4-s13"),
 ("Título p42: Solucionar problemas de resolución de nombres", "m4-s13"),
 ("Título p43: Instalar y Administrar DNS (Componentes de la Solución DNS)", "m4-s14"),
 ("Título p44: Qué son los root hints", "m4-s14"),
 ("Título p45: Qué son las consultas DNS", "m4-s14"),
 ("Título p46: Qué es forwarding", "m4-s14"),
 ("Título p47: Cómo trabaja el caché DNS", "m4-s14"),
 ("Título p48: Cómo instalar el rol de Servidor DNS", "m4-s15"),
 ("Título p49: Administrar Zonas DNS (tipos de zonas)", "m4-s15"),
 ("Título p50: Actualizaciones Dinámicas DNS", "m4-s15"),
 ("Título p51: Qué son las zonas integradas de Active Directory", "m4-s15"),
 ("Título p52: Configuraciones Avanzadas del Servidor DNS", "m4-s15"),
 ("Título p54: Módulo 5: Conceptos de IPv6 (objetivos)", "m4-s16"),
 ("Título p55: IPv6", "m4-s16"),
 ("Título p56: Beneficios de IPv6", "m4-s16"),
 ("Título p57: Diferencias entre IPv4 e IPv6", "m4-s16"),
 ("Título p58–59: Formato de la dirección IPv6", "m4-s17"),
 ("Título p60: Direcciones IPv6 Especiales", "m4-s18"),
 ("Título p61: Dirección Unicast Global", "m4-s19"),
 ("Título p62: Direcciones Unicast Local Única", "m4-s20"),
 ("Título p63: Direcciones Unicast Link-Local", "m4-s21"),
 ("Título p64: Autoconfiguración de Direcciones IPv6", "m4-s22"),
 ("Título p65: Coexistencia entre IPv4 e IPv6: tipos de nodos", "m4-s23"),
 ("Título p66–67: Coexistencia entre IPv4 e IPv6", "m4-s23"),
 ("Título p68: Tunneling IPv6 sobre IPv4", "m4-s24"),
 ("Título p69: Transición IPv4 a IPv6: ISATAP", "m4-s24"),
 ("Título p70: Transición IPv4 a IPv6: 6to4", "m4-s24"),
 ("Título p71: Transición IPv4 a IPv6: Teredo", "m4-s24"),
]
