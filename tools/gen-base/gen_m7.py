#!/usr/bin/env python3
import json

AG = lambda t: '<div class="agregado"><b>Agregado</b><p>' + t + '</p></div>'
DEF = lambda term, txt, src: '<div class="def"><b>' + term + '</b><p>' + txt + '</p><span class="src">' + src + '</span></div>'
TR = lambda t: '<div class="trampa"><b>Así lo tomaría la cátedra</b><p>' + t + '</p></div>'
EJ = lambda t: '<div class="ej"><b>Ejemplo</b><p>' + t + '</p></div>'

def tbl(head, rows):
    h = ''.join('<th>' + c + '</th>' for c in head)
    b = ''.join('<tr>' + ''.join('<td>' + c + '</td>' for c in r) + '</tr>' for r in rows)
    return '<div class="tbl"><table><thead><tr>' + h + '</tr></thead><tbody>' + b + '</tbody></table></div>'

secciones = []
def S(n, titulo, est, pags, html):
    secciones.append({"id": f"m7-s{n}", "titulo": titulo, "estrellas": est, "pags": pags, "html": html})

# ---------------- s1
S(1, "Consideraciones para implementar RAS", 1, "p3",
  '<p>Antes de montar un servidor de acceso remoto hay que saber <b>a quién</b> le vas a dar acceso, <b>para qué</b> lo va a usar y <b>con qué seguridad</b>. Si no lo relevás, lo dimensionás mal o abrís la red más de lo necesario. La cátedra ordena ese relevamiento en tres tipos de requerimientos.</p>'
  + tbl(["Requerimiento", "Qué hay que conocer (textual, p3)"], [
      ["<b>Del Negocio</b>", "Conocer la cantidad de usuarios internos y externos, como así también grupos, que necesitan usar RAS"],
      ["<b>De los Usuarios</b>", "Conocer cómo y qué tipo de trabajo llevan a cabo los usuarios de la empresa sobre la conexión remota"],
      ["<b>De Seguridad</b>", "Conocer en profundidad los requerimientos de encriptación y las áreas de red que tendrán restricción de acceso"]])
  + '<p>Fijate en qué cae cada cosa: la <b>cantidad</b> (usuarios internos <i>y</i> externos, y también grupos) es del negocio; el <b>tipo de trabajo</b> es de los usuarios; <b>encriptación</b> y <b>áreas restringidas</b> van juntas en seguridad. Son tres tipos, no cuatro: el hardware no está acá, aparece en las estrategias de implementación (p8).</p>'
  + EJ('NOA Sistemas quiere dar acceso remoto. Negocio: 15 vendedores externos y el grupo de Gerentes. Usuarios: los vendedores sólo cargan pedidos en una aplicación interna; los gerentes abren carpetas compartidas. Seguridad: la conexión tiene que ir encriptada, y la red de RRHH queda con acceso restringido.')
  + AG('La sigla RAS no se expande en la diapositiva. En la p8 se la usa como sinónimo de «Servidor de Acceso Remoto» (en inglés, <i>Remote Access Service/Server</i>).'))

# ---------------- s2
S(2, "Métodos de acceso remoto", 1, "p4",
  '<p>Hay más de una forma de llevar a un usuario de afuera hasta los recursos de adentro, y cada una tiene su costo. La cátedra compara <b>tres métodos</b> en una tabla de beneficios y consideraciones.</p>'
  + tbl(["Método", "Beneficios", "Consideraciones"], [
      ["<b>VPN</b>", "Provee suficiente seguridad · Puede ser usado en varios escenarios", "Menos privacidad que la conexión dial-up"],
      ["<b>Tunneling protocols through HTTPS</b>", "Permite comunicación a través de firewall usando las reglas existentes", "Las aplicaciones deben ser diseñadas para usar la tunelización HHPS [sic]"],
      ["<b>DirectAccess</b>", "Permite una conexión confiable entre la red interna y una computadora remota", "Requiere considerables cambios en la infraestructura de la red"]])
  + '<p>Cómo leer la tabla:</p><ul>'
  + '<li><b>VPN</b>: es la opción «comodín» (sirve en varios escenarios y su seguridad es suficiente). Se la compara con el dial-up, que según la cátedra da <b>más</b> privacidad que la VPN. El dial-up no es un método de la tabla: aparece sólo como referencia.</li>'
  + '<li><b>Tunelización por HTTPS</b>: su ventaja es que <b>no obliga a tocar el firewall</b>, porque usa las reglas que ya existen. El costo lo pagan las <b>aplicaciones</b>, que tienen que estar diseñadas para esa tunelización.</li>'
  + '<li><b>DirectAccess</b>: da la conexión más integrada («confiable» entre la red interna y el equipo remoto), pero es el único método de la tabla que exige <b>cambios considerables en la infraestructura</b>. Se desarrolla en m7-s14 y m7-s15.</li></ul>'
  + TR('Los distractores salen de cruzar filas: ponerle a DirectAccess el beneficio de HTTPS («usa las reglas de firewall existentes») o a la VPN la consideración de DirectAccess («requiere cambios considerables»). Antes de decidir, fijate de qué fila sale cada frase.')
  + AG('«HHPS» es un error tipográfico de la diapositiva: es HTTPS, como dice el nombre del método en la misma fila. En la fila de DirectAccess la diapositiva dice «conexión c confiable», con una letra suelta.'))

# ---------------- s3
S(3, "Protocolos de tunelización para VPN", 2, "p5 (+ p7)",
  '<p>Una VPN viaja por Internet. El <b>protocolo de tunelización</b> es el que encapsula el tráfico privado dentro de ese medio público, y no todos los clientes soportan todos los protocolos. Por eso hay que elegir uno.</p>'
  + DEF("Protocolos de tunelización en Windows Server 2012", "Windows Server 2012 soporta 4 protocolos de tunelización: PPTP · L2TP/IPsec · SSTP · IKEv2. La selección del protocolo de tunelización adecuado está basada en consideraciones de seguridad y en el tipo del sistema operativo cliente que se quiere conectar al servidor.", "M7 p5")
  + '<h4>Criterio de selección</h4><p>Son <b>dos</b> criterios y van juntos: <b>(1) seguridad</b> y <b>(2) sistema operativo del cliente</b>. La cantidad de usuarios, el hardware o el proveedor no son criterios para elegir el protocolo: pertenecen a los requerimientos (p3) y a las estrategias de implementación (p8).</p>'
  + '<h4>Cada protocolo con su encriptación (cruce con p7)</h4>'
  + tbl(["Protocolo de tunelización (p5)", "Encriptación que le asigna la cátedra (p7)", "Detalle textual"], [
      ["<b>PPTP</b>", "MPPE", "«usa algoritmos asimétricos RSA y RC4 para encriptar conexiones PPP y PPTP»"],
      ["<b>L2TP/IPsec</b>", "IPSec", "«usado para encriptar conexiones L2TP»"],
      ["<b>SSTP</b>", "SSL", "«usado para encriptar conexiones SSTP VPN. Necesita de un certificado instalado en el servidor»"],
      ["<b>IKEv2</b>", "El material no lo indica", "Sólo figura en la lista de p5"]])
  + '<p>La regla para no mezclarlos: <b>PPTP→MPPE, L2TP→IPSec, SSTP→SSL</b>. De los cuatro, <b>SSTP</b> es el único al que la cátedra le pide un <b>certificado en el servidor</b>, porque esa exigencia es de SSL. Ojo también con las categorías: MPPE, IPSec y SSL son métodos de <b>encriptación</b>, y PAP, CHAP, MS-CHAP v2 y EAP son de <b>autenticación</b>. Ninguno de ellos es protocolo de tunelización.</p>'
  + TR('Lo previsible es un conteo («soporta 3 / 4 / 5 protocolos»), que te pongan un método de encriptación o de autenticación en la lista de protocolos de tunelización, o que te crucen la pareja protocolo–encriptación («SSTP se encripta con IPSec»). También te pueden cambiar el criterio de selección por otro de p3 o de p8.')
  + EJ('En el TP7 el cliente crea la conexión NOAVPN y en la pestaña «Security» elige <i>Type of VPN: Point to Point Protocol (PPTP)</i>. Según la tabla, ese túnel PPTP se encripta con MPPE.')
  + AG('Siglas expandidas (no están en el material): PPTP = Point-to-Point Tunneling Protocol; L2TP = Layer 2 Tunneling Protocol; SSTP = Secure Socket Tunneling Protocol; IKEv2 = Internet Key Exchange versión 2. Tené en cuenta que el TP7 escribe «Point to Point Protocol (PPTP)», que es el nombre de PPP y no el de PPTP. En el práctico elegí la opción que la consola muestra como PPTP.'))

# ---------------- s4
S(4, "Autenticación y encriptación", 1, "p6–7",
  '<p>Un túnel sin una autenticación fuerte deja entrar a cualquiera, y un túnel sin encriptación deja leer todo lo que pasa por él. El problema es elegir, entre lo que la red soporta, la combinación más segura.</p>'
  + DEF("Criterio general", "Cuando se selecciona los métodos de autenticación y encriptación, se debe elegir el conjunto de métodos más seguro y fuerte que pueda ser soportado por la red que se quiere conectar.", "M7 p6")
  + DEF("Autenticación", "Los métodos de autenticación basados en contraseñas no son los más \"fuertes\" y en determinados escenarios no son recomendados.", "M7 p6")
  + DEF("Encriptación", "El tipo de encriptación que se debe elegir para proteger los datos mientras están viajando a través de la red depende en gran medida del tipo de conexión que va a usar.", "M7 p6")
  + '<h4>Métodos de autenticación (p7)</h4>'
  + tbl(["Método", "Descripción textual", "Lo que hay que retener"], [
      ["<b>PAP</b> (Password Authetication Protocol [sic])", "ampliamente soportado, usado [sic] contraseñas en texto plano. Poco seguro.", "Texto plano: es el más débil"],
      ["<b>CHAP</b> (Challenge Handshake Authentication Protocol)", "es un protocolo de autenticación desafío-respuesta, más seguro que PAP, que usado [sic] por distintos vendedores de la industria.", "Desafío-respuesta, multivendedor"],
      ["<b>MS-CHAP v2</b>", "es un proceso de autenticación mutua de una vía entre el servidor y el cliente", "Mutua: se verifican servidor y cliente. Es el que usa el TP7"],
      ["<b>EAP</b> (Extensible Access Protocol)", "fuerte esquema de autenticación, por el cual un cliente y un servidor negocian un esquema de autenticación", "Fuerte, y se negocia el esquema"]])
  + '<h4>Métodos de encriptación (p7)</h4>'
  + tbl(["Método", "Descripción textual", "Encripta"], [
      ["<b>MPPE</b> (Microsoft Point to Point Encryptation [sic])", "usa algoritmos asimétricos RSA y RC4 para encriptar conexiones PPP y PPTP", "PPP y PPTP"],
      ["<b>IPSec</b> (IP Security)", "usado para encriptar conexiones L2TP", "L2TP"],
      ["<b>SSL</b> (Secure Socket Layer)", "usado para encriptar conexiones SSTP VPN. Necesita de un certificado instalado en el servidor.", "SSTP (con certificado en el servidor)"]])
  + '<p>Si leés p6 y p7 juntas, la escala de fortaleza de la autenticación queda así: PAP (texto plano, poco seguro) &lt; CHAP (desafío-respuesta, más seguro que PAP) … EAP (el «fuerte esquema»). Todos los métodos basados en contraseñas quedan por debajo, y eso es lo que dice p6.</p>'
  + TR('Esperá los cruces de atributos: «MS-CHAP v2 negocia el esquema» (eso es de EAP), «CHAP usa texto plano» (eso es de PAP), «MPPE encripta L2TP» (eso es IPSec). En p6 también te pueden invertir la polaridad: «los métodos basados en contraseñas son los más fuertes».')
  + AG('Correcciones a la diapositiva: el término correcto es <i>Authentication</i> (la p7 escribe «Authetication») y <i>Encryption</i> (escribe «Encryptation»). En el estándar, la sigla EAP significa <i>Extensible Authentication Protocol</i>; la cátedra escribe «Extensible Access Protocol», y en el examen conviene citar la forma de la cátedra. «Autenticación mutua de una vía» es contradictorio, porque mutua quiere decir que cada extremo verifica al otro. Quedate con «autenticación mutua entre el servidor y el cliente». RC4 es un cifrado simétrico: la palabra «asimétricos» de la diapositiva sólo le corresponde a RSA.'))

# ---------------- s5
S(5, "Estrategias de implementación de un servidor RAS", 1, "p8",
  '<p>Con los requerimientos relevados (p3), falta decidir cómo se implementa el servidor: qué hardware, dónde va en la red y cómo se administra a los usuarios. La cátedra lo presenta como tres consideraciones.</p>'
  + tbl(["Consideración", "Descripción (textual, p8)"], [
      ["<b>Hardware</b>", "Determinar la capacidad requerida · Seleccionar el proveedor de servicio adecuado · Verificar que los clientes tengan en [sic] hardware apropiado · Seleccionar la tecnología del Servidor de Acceso Remoto"],
      ["<b>Ubicación Servidor VPN</b>", "Considerar la combinación de los roles de Servidor de Acceso Remoto y Firewall · Determinar la posición de Servidor de Acceso Remoto: 1. En el borde del firewall; 2. En la red perimetral"],
      ["<b>Usuario</b>", "Considerar si los usuarios necesitan configuraciones para múltiples ubicaciones · Asegurar que sólo los usuarios autorizados pueden iniciar la conexión · Considerar el esfuerzo administrativo que representa mantener múltiples conexiones · Determinar cómo se distribuirán las distintas configuraciones de clientes"]])
  + '<p>Hay ítems que suenan a otra fila. «Verificar que los <b>clientes</b> tengan hardware apropiado» parece de usuario, pero es de <b>hardware</b>. «Seleccionar la <b>tecnología</b> del servidor» también es de hardware. La <b>ubicación</b> tiene exactamente <b>dos</b> posiciones: en el borde del firewall o en la red perimetral. La intranet no es una de ellas.</p>'
  + EJ('En el TP7 el servidor de acceso remoto es el router del TP4, que se reconfigura como VPN Server. La segunda placa de red queda como interfaz pública, con «Enable security on the selected interface by setting up static packet filters». Ese servidor está en el borde de la red y además filtra paquetes, que es lo que la p8 llama combinar los roles de servidor de acceso remoto y firewall.')
  + '<p>La segunda posición, «en la red perimetral», es la que se dibuja en el diagrama de p15 (el servidor VPN dentro de la red perimetral; ver m7-s11).</p>')

# ---------------- s6
S(6, "Políticas de Acceso a la Red (NAP): evaluación de un intento de conexión", 1, "p9",
  '<p>Cuando llega un intento de conexión, el servidor tiene que decidir si lo acepta o lo rechaza, y en ese momento pueden chocar el permiso de la cuenta y el de la política. El diagrama de p9 fija el orden en que se evalúan.</p>'
  + '<h4>Transcripción del diagrama (p9, en inglés en el original)</h4><ol>'
  + '<li><b>START</b> → <i>Are there policies to process?</i> Si <b>No</b> → <b>Reject connection attempt</b>.</li>'
  + '<li>Si hay → <i>Does connection attempt match policy conditions?</i> Si <b>No</b> → <b>Go to next policy</b> (vuelve al paso 1).</li>'
  + '<li>Si coincide → <i>Is the remote access permission for the user account set to <b>Deny Access</b>?</i> Si <b>Yes</b> → <b>Reject</b>.</li>'
  + '<li>Si no → <i>Is the remote access permission for the user account set to <b>Allow Access</b>?</i><ul>'
  + '<li>Si <b>Yes</b> → pasa directo al paso 5.</li>'
  + '<li>Si <b>No</b> → <i>Is the remote access permission on the policy set to <b>Deny remote access permission</b>?</i> Si <b>Yes</b> → <b>Reject</b>; si <b>No</b> → paso 5.</li></ul></li>'
  + '<li><i>Does the connection attempt match the user object and profile settings?</i> Si <b>Yes</b> → <b>Accept connection attempt</b>; si <b>No</b> → <b>Reject</b>.</li></ol>'
  + '<h4>Las cuatro reglas que salen del diagrama</h4><ul>'
  + '<li>Las políticas se recorren <b>en orden</b>, y sólo se pasa a la siguiente si <b>no coinciden las condiciones</b>. Cuando una coincide, la decisión se toma con esa (en el diagrama no hay vuelta atrás desde abajo).</li>'
  + '<li>Si no queda ninguna política por procesar, el intento se <b>rechaza</b>.</li>'
  + '<li>El permiso de la <b>cuenta de usuario</b> se mira antes que el de la política: con <b>Deny Access</b> se rechaza aunque la política coincida, y con <b>Allow Access</b> el permiso de la política no se consulta.</li>'
  + '<li>Aun con el permiso concedido, al final la conexión tiene que coincidir con la configuración del <b>objeto usuario y del perfil</b>. Si no coincide, se rechaza.</li></ul>'
  + EJ('En el TP7 se deshabilitan las dos Network Policies existentes y se crea «NOA VPN Policy» con la condición <i>NAS Port Type = Virtual (VPN)</i>. Una conexión VPN coincide con esa condición. Si la cuenta del usuario tuviera Deny Access, el intento se rechazaría igual. Si una conexión no fuera VPN, no coincidiría con ninguna política habilitada, y como no quedan políticas por procesar, se rechazaría.')
  + AG('En la documentación de Microsoft, la sigla NAP corresponde a <i>Network Access Protection</i> (control del estado de salud del cliente antes de darle acceso), que es otra tecnología. La cátedra usa «Políticas de Acceso a la Red (NAP)» como título de este diagrama, que muestra cómo se evalúan las políticas de red. En el parcial usá el nombre de la cátedra. La rama «No» de Allow Access corresponde a una cuenta cuyo permiso de acceso remoto no es ni Allow ni Deny, es decir, una cuenta que delega la decisión en la política.'))

# ---------------- s7
S(7, "Servidor RADIUS y Proxy RADIUS", 2, "p10",
  '<p>Si cada punto de acceso (access point Wi-Fi, switch, servidor VPN, dial-up) autentica por su cuenta, las cuentas, las reglas y los registros quedan repartidos en todos ellos. RADIUS <b>centraliza</b> esa tarea en un servidor. Si el que tiene que autenticar es otro servidor, el proxy RADIUS le reenvía los pedidos.</p>'
  + DEF("RADIUS en Windows Server", "Window Server [sic] soporta 2 roles para las funciones de Servidor RADIUS (Remote Authentication Dial-in User Service).", "M7 p10")
  + DEF("Servidor RADIUS", "Administra en forma centralizada tareas de autenticación, autorización, estadísticas de conexiones: inalámbricas, switches de acceso, dial-up, redes privada [sic] virtuales (VPN).", "M7 p10")
  + DEF("Proxy RADIUS", "Reenvía mensajes de autenticación y estadísticas a un servidor RADIUS centralizado.", "M7 p10")
  + tbl(["", "Servidor RADIUS", "Proxy RADIUS"], [
      ["Qué hace", "<b>Administra</b> en forma centralizada", "<b>Reenvía</b> mensajes"],
      ["Sobre qué", "Autenticación, autorización y estadísticas", "Mensajes de autenticación y estadísticas"],
      ["Tipos de conexión", "Inalámbricas, switches de acceso, dial-up, VPN", "Los que reenvía hacia el servidor centralizado"],
      ["En NPS (p13)", "«NPS como Servidor RADIUS local»: es la política predeterminada", "«NPS redirige a otro Autenticador RADIUS»: hay que crear una política"],
      ["Cuándo (p11)", "Caso normal: usuarios en Active Directory", "Terceros, usuarios fuera de AD, base de datos no Windows, balance de carga (m7-s8)"]])
  + '<p>La diferencia clave es que el <b>proxy no decide</b>. Recibe el pedido y lo manda al servidor RADIUS centralizado, que es el que autentica y autoriza. Son <b>dos roles</b>: el cliente RADIUS no es un rol de Windows Server, es el equipo de acceso a la red que le consulta al servidor (m7-s8).</p>'
  + '<p>En Windows Server, el producto que cumple estos roles es <b>NPS</b>. El TP7 lo instala con el rol <b>Network Policy and Access Services</b> y lo administra desde la consola <b>Network Policy Server</b>.</p>'
  + TR('Las mutaciones que hay que esperar: darle al proxy lo que hace el servidor («el proxy administra en forma centralizada la autorización»), sacarle al servidor una de sus tres tareas («autentica pero no lleva estadísticas») o uno de sus cuatro tipos de conexión, y cambiar el conteo («3 roles: servidor, proxy y cliente»).')
  + EJ('En NOA Sistemas, el NPS del DC es el <b>servidor RADIUS</b>: decide quién entra por la VPN y lleva las estadísticas, que en el TP7 se guardan con «Log to a text file on the local computer». Supongamos que NOA le da Wi-Fi a una empresa asociada cuyos usuarios no están en su AD. En ese caso el NPS de NOA funciona como <b>proxy RADIUS</b>: reenvía esos pedidos al servidor RADIUS de la empresa asociada.')
  + AG('La consola y el rol salen del TP7, no de las diapositivas de teoría. La teoría nombra a NPS sólo en el objetivo de la unidad y en p13.'))

# ---------------- s8
S(8, "Componentes de una solución RADIUS y cuándo se requiere un proxy", 2, "p11",
  '<p>Para diseñar una solución RADIUS hay que saber quién le hace la consulta al servidor y en qué casos hace falta poner un proxy en el medio.</p>'
  + DEF("Clientes RADIUS", "Servidores de acceso a la red, como por ejemplo: Access Point Inalámbricos · Switches de autenticación 802.1x · Servidores VPN · Servidores Dial-up.", "M7 p11")
  + '<p>El <b>cliente RADIUS no es la PC del usuario</b>. Es el equipo de acceso a la red que recibe la conexión del usuario y le pregunta al servidor RADIUS si la deja pasar. Armando la cadena con p10, p11 y p13 queda así:</p>'
  + '<pre class="cmd">usuario → cliente RADIUS (AP, switch 802.1x, servidor VPN, dial-up) → [proxy RADIUS] → servidor RADIUS → base de cuentas (Active Directory u otra)</pre>'
  + DEF("RADIUS Proxy, es requerido cuando", "Se proveen servicios a terceros de acceso dial-up, inalámbrico o VPN, para que sean autenticados por servidores RADIUS · Otorgar autenticación y autorización a usuarios que no están en Active Directory · Otorgar autenticación y autorización con una Base de Datos que no es Windows · Necesita balance de carga entre múltiples RADIUS Server.", "M7 p11")
  + '<p>Son <b>cuatro casos</b>, que se pueden recordar como <b>terceros · fuera de AD · base no Windows · balance de carga</b>. En los cuatro, el que recibe el pedido <b>no es el indicado para autenticarlo</b>, o no es el único: el usuario vive en otra base, lo autentica otro servidor o el trabajo se reparte entre varios. Ahí entra el proxy a reenviar.</p>'
  + tbl(["Situación", "¿Proxy?", "Por qué"], [
      ["Empleados en AD que se conectan por VPN", "No", "El NPS autentica localmente con AD (política predeterminada, p13)"],
      ["Un ISP o un tercero da acceso VPN/Wi-Fi y la autenticación la hacen servidores RADIUS", "Sí", "Primer caso de p11"],
      ["Usuarios de una empresa asociada que no están en el AD", "Sí", "Segundo caso"],
      ["Cuentas guardadas en una base de datos que no es Windows", "Sí", "Tercer caso"],
      ["Varios servidores RADIUS con la carga repartida", "Sí", "Cuarto caso (relacionado con «Grupo de Servidores RADIUS», p13)"]])
  + TR('Los distractores invierten un caso («proxy para usuarios que <i>están</i> en AD»), lo convierten en compuesto («base Windows, pero no base no Windows») o cambian el conteo («tres casos»). En los clientes RADIUS, la trampa típica es poner a la computadora del usuario como cliente.')
  + EJ('En el TP7 el router reconfigurado como <i>VPN Server</i> es el <b>cliente RADIUS</b>. Se da de alta en la consola NPS en <i>RADIUS Clients and Servers → RADIUS clients</i>, con la template «Router», y comparte con el NPS el secreto «NOA Secret». El cliente Windows que crea la conexión NOAVPN es cliente VPN y no cliente RADIUS. El TP7 no usa proxy, porque los usuarios están en AD.')
  + AG('El cuadro de situaciones y la cadena usuario → cliente → proxy → servidor son una síntesis de p10, p11 y p13 hecha para el resumen. Los casos y los nombres son de la cátedra. El estándar 802.1x es el control de acceso por puerto, en el que el switch le consulta al RADIUS antes de habilitar la boca.'))

# ---------------- s9
S(9, "Políticas de solicitud de conexión", 2, "p12–13",
  '<p>Cuando a un NPS le llega una solicitud, primero tiene que decidir <b>quién la autentica</b>: él mismo, otro servidor RADIUS o un grupo de servidores. Eso lo deciden las políticas de solicitud de conexión.</p>'
  + DEF("Políticas de Solicitud de Conexión", "Son un conjunto de condiciones y configuraciones para designar el servidor RADIUS que realizará la autenticación y la autorización.", "M7 p12")
  + tbl(["Condiciones (cuándo aplica la política)", "Configuraciones (qué hace cuando aplica)"], [
      ["Protocolos", "Autenticación"],
      ["Tipo de Servicio", "Estadísticas"],
      ["Tipo de Tunel", "Administración de atributos"],
      ["Restricciones de día y hora", "Configuraciones avanzadas"]])
  + '<p>Para no confundirlas, pensá en qué describe cada columna. Las <b>condiciones</b> describen <b>la solicitud</b>: qué protocolo usa, qué servicio pide, qué túnel y a qué hora llega. Las <b>configuraciones</b> describen <b>lo que hace el NPS</b>: dónde autentica, dónde registra las estadísticas, qué atributos agrega y qué ajustes avanzados aplica.</p>'
  + DEF("Política predeterminada", "La política de solicitud de conexión predeterminada usa NPS como un servidor RADIUS, y procesa toda la autenticación solicitudes [sic] a nivel local.", "M7 p13")
  + '<h4>Configuración de Requerimiento de Conexión (p13)</h4>'
  + tbl(["Configuración", "Quién autentica / con qué", "¿Hay que crear política?"], [
      ["<b>NPS como Servidor RADIUS local</b>", "El propio NPS, localmente, usando Active Directory", "No: el NPS tiene configurada la solicitud de conexión predeterminada"],
      ["<b>NPS redirige a otro Autenticador RADIUS</b>", "Otro servidor RADIUS, usando otra base de datos", "Sí"],
      ["<b>Grupo de Servidores RADIUS</b>", "Uno o más servidores RADIUS manejan los requerimientos", "Sí"]])
  + '<p>La regla que más se toma es que <b>sólo el caso local viene resuelto de fábrica</b>. Redirigir a otro RADIUS o usar un grupo de servidores requiere <b>crear una política</b>. «NPS redirige» es justamente el NPS trabajando como proxy (m7-s7).</p>'
  + TR('Lo típico: mover un ítem de columna («el tipo de túnel es una configuración», «la autenticación es una condición»), decir que la predeterminada redirige, o que para el caso local hay que crear una política. Tené en cuenta también el ámbito de la definición: la política designa al <b>servidor RADIUS</b> que autentica y autoriza. No elige el protocolo de túnel del cliente.')
  + EJ('NOA quiere que las conexiones VPN de 8 a 20 h las autentique su propio NPS contra AD, y que las de una empresa asociada se manden al RADIUS de esa empresa. Para las primeras alcanza la política predeterminada. Para las segundas se crea una política cuya condición identifica esas solicitudes y cuya configuración de autenticación las redirige a otro servidor RADIUS.')
  + AG('No confundas estas políticas con las <i>Network Policies</i> del TP7 («NOA VPN Policy», condición <i>NAS Port Type = Virtual (VPN)</i>). Las de solicitud de conexión deciden <b>dónde</b> se autentica. Las de red deciden <b>si</b> la conexión se autoriza, que es el diagrama de p9. El TP7 no toca las políticas de solicitud de conexión, así que en ese escenario rige la predeterminada (NPS como servidor RADIUS local).'))

# ---------------- s10
S(10, "Configuración del procesamiento de requerimiento de conexión", 2, "p14",
  '<p>Es la misma decisión de p13 (dónde se autentica), vista desde <b>dónde quedan guardadas las políticas</b> y qué base de cuentas se usa.</p>'
  + tbl(["Configuración", "Descripción (textual, p14)"], [
      ["<b>Autenticación Local</b>", "La autenticación local se hace usando la base de datos de cuentas local o Active Directory. Las políticas de requerimiento de conexión existen en el servidor"],
      ["<b>Autenticación RADIUS</b>", "El servidor RADIUS reenvía los requerimientos de conexión a un RADIUS server para la autenticación usando una base de datos de seguridad. RADIUS manteniene [sic] un almacen central con todas la políticas de req. de conexión"],
      ["<b>Grupos de Servidores RADIUS</b>", "Se usa cuando más de un RADIUS server puede manejar los requerimientos de conexión"]])
  + '<h4>Correspondencia con p13</h4>'
  + tbl(["p14", "p13", "Dónde están las políticas", "Base de cuentas"], [
      ["Autenticación Local", "NPS como Servidor RADIUS local", "En el mismo servidor", "Cuentas locales o AD (p13 sólo menciona AD)"],
      ["Autenticación RADIUS", "NPS redirige a otro Autenticador RADIUS", "En un almacén central del RADIUS", "Una base de datos de seguridad / otra base"],
      ["Grupos de Servidores RADIUS", "Grupo de Servidores RADIUS", "—", "La que use cada servidor del grupo"]])
  + '<p>Lo distintivo de cada fila: en la autenticación local, las políticas están <b>en el servidor</b> y se puede usar la base <b>local o AD</b>. En la autenticación RADIUS hay un <b>almacén central</b> con todas las políticas. El grupo se usa cuando <b>más de un</b> RADIUS server puede atender.</p>'
  + TR('Esperá que te cambien de lugar las políticas («en la autenticación RADIUS las políticas existen en cada servidor», «en la local hay un almacén central»), que te recorten la base («la local usa sólo AD, nunca la base local») o que te digan que el grupo es para un único servidor.')
  + EJ('Una empresa con tres NPS en sucursales distintas que reenvían todo a un RADIUS central usa «Autenticación RADIUS»: las políticas de requerimiento de conexión se administran una sola vez, en el almacén central. Si además hay dos RADIUS centrales capaces de atender los mismos pedidos, se arma un «Grupo de Servidores RADIUS».'))

# ---------------- s11
S(11, "Diseño de una red perimetral", 1, "p15",
  '<p>Algunos servicios tienen que verse desde Internet y otros jamás. La red perimetral es la zona intermedia donde van los primeros, para que un ataque desde afuera no llegue directo a la intranet.</p>'
  + DEF("Qué servicios publicar", "Para determinar cuales servicios de Internet debería hacer disponibles a los usuarios, lo correcto consiste en hacer una auditoría de los servicios que tiene instalados en su red local, las necesidades reales de sus usuarios y por último cómo va a implementar los servicios que considere imprescindibles.", "M7 p15")
  + '<p>El orden es de tres pasos: <b>1)</b> auditar los servicios instalados en la red local; <b>2)</b> relevar las necesidades reales de los usuarios; <b>3)</b> por último, decidir cómo implementar los imprescindibles.</p>'
  + '<h4>Diagrama (p15)</h4>'
  + tbl(["Intranet", "", "Perimeter network", ""], [
      ["Database · Messaging · DHCP1 · CA · DC", "firewall", "Web1 · VPN · Messaging", "firewall (hacia afuera)"]])
  + '<p>Lo que muestra el diagrama: los servicios de infraestructura (DC, DHCP, CA, base de datos) quedan en la <b>intranet</b>. Los que atienden a usuarios de afuera (web, <b>VPN</b>) quedan en la <b>red perimetral</b>. Hay un <b>firewall entre la intranet y la red perimetral</b> y <b>otro del lado externo</b>. La mensajería aparece en <b>las dos zonas</b>.</p>'
  + '<p>Esto conecta con p8: «en la red perimetral» es una de las dos posiciones del servidor de acceso remoto, y con p16 la disposición de dos firewalls es la «Muralla Doble».</p>'
  + EJ('En NOA, la auditoría muestra DC, DHCP, DNS, servidor de archivos y una web institucional. Los usuarios de afuera necesitan la web y la VPN. Esos dos servicios van a la red perimetral, y el DC, el DHCP y el servidor de archivos se quedan en la intranet.')
  + AG('A la red perimetral también se la llama DMZ. La lectura de que la mensajería en las dos zonas es un servidor de entrada en la perimetral más uno interno es una interpretación del diagrama: la diapositiva no lo explica.'))

# ---------------- s12
S(12, "Diseño de una solución de firewall", 1, "p16",
  '<p>Una vez decidido qué se publica, hay que resolver cuántos firewalls poner y dónde, para separar el servidor que se ve desde Internet de la LAN. La diapositiva muestra tres diseños.</p>'
  + tbl(["Diseño", "Qué muestra el diagrama"], [
      ["<b>Muralla</b>", "Un solo firewall entre Internet y la red. El Web Server y la LAN quedan detrás de él, sobre el mismo segmento"],
      ["<b>Muralla Multiadaptador</b>", "Un solo firewall con conexiones separadas: una hacia el Web Server y otra hacia la LAN"],
      ["<b>Muralla Doble</b>", "Dos firewalls en serie. El Web Server queda entre ambos y la LAN detrás del segundo"]])
  + '<p>Lo que cambia de un diseño a otro es la separación entre el servidor web y la LAN. En la Muralla no hay separación. En la Multiadaptador separa un solo equipo con varias placas. En la Doble hay dos barreras, y la zona entre los dos firewalls equivale a la red perimetral de p15.</p>'
  + EJ('Si NOA publica su web con una Muralla simple y la web se ve comprometida, el atacante ya está en el mismo segmento que la LAN. Con una Muralla Doble, todavía le quedaría por atravesar el segundo firewall.')
  + AG('La diapositiva está rotulada «Módulo 8: Diseño de una Solución de Firewall», pero pertenece a este PDF (M7 p16), entre la red perimetral y la extranet: es un error del rótulo. La evaluación de ventajas y riesgos de cada diseño es una interpretación del diagrama, porque la diapositiva no tiene texto.'))

# ---------------- s13
S(13, "Opciones de extranet", 1, "p17",
  '<p>Hay usuarios de afuera (socios, clientes, empleados de viaje) que necesitan alguna parte de la red, no toda. La cátedra da cinco opciones para exponer sólo lo necesario.</p>'
  + tbl(["Opción", "Descripción (textual, p17)"], [
      ["<b>VPN</b>", "Comunicación encriptada sobre internet"],
      ["<b>Servidor Web Seguro</b>", "Acceso autenticado a un servidor web"],
      ["<b>RPC sobre HTTP</b>", "Comunicación remota encapsulada en HTTP para aplicaciones"],
      ["<b>Gateway RDP</b>", "Acceso remoto seguro para una aplicación"],
      ["<b>Implementación de autenticación segura</b>", "Autenticación usando Active Directory para aplicaciones basadas en la web"]])
  + '<p>Hay pares que se confunden. <b>RPC sobre HTTP</b> (encapsula la comunicación en HTTP, para aplicaciones) no es lo mismo que <b>Gateway RDP</b> (acceso remoto seguro para <i>una</i> aplicación). <b>Servidor Web Seguro</b> (acceso autenticado a un servidor web) tampoco es lo mismo que <b>Implementación de autenticación segura</b> (autenticación con <b>Active Directory</b> para aplicaciones web). La única opción que dice «encriptada» es la VPN.</p>'
  + EJ('Un estudio contable asociado a NOA necesita una aplicación de facturación interna. Con un Gateway RDP se le da acceso remoto seguro a esa aplicación sin abrirle la red entera. Si la aplicación fuera web, se usaría autenticación segura contra el AD de NOA.'))

# ---------------- s14
S(14, "DirectAccess: concepto, componentes y diseño", 2, "p4, p18–19",
  '<p>Con una VPN, el usuario tiene que iniciar la conexión cada vez. DirectAccess busca que el equipo remoto quede conectado de forma confiable a la red interna, a cambio de exigir cambios considerables en la infraestructura.</p>'
  + DEF("DirectAccess (beneficio y consideración)", "Permite una conexión confiable entre la red interna y una computadora remota. · Requiere considerables cambios en la infraestructura de la red.", "M7 p4")
  + '<h4>Componentes (diagrama, p18)</h4>'
  + tbl(["Dónde", "Componente (rótulo del diagrama)"], [
      ["Afuera (Internet)", "<b>Clientes Externos</b>, con <b>NRPT / CONSEC</b> · <b>Sitios Web de Internet</b>"],
      ["Enlace", "<b>IPv6/IPSEC</b>: es la conexión entre el DirectAccess Server y los clientes externos"],
      ["Borde", "<b>DirectAccess Server</b>"],
      ["Red interna", "<b>Recursos de la red interna</b> · <b>Clientes Internos</b> · <b>Controlador de dominio AD DS / Servidor DNS</b> · <b>NLS</b> · <b>Servidor PKI</b>"]])
  + '<p>En el diagrama, la flecha sale del cliente externo, llega por IPv6/IPSEC al <b>DirectAccess Server</b> y desde ahí a los <b>recursos de la red interna</b>. NRPT / CONSEC está dibujado <b>en el cliente externo</b>, no en el servidor.</p>'
  + DEF("Los pasos para diseñar DirectAccess", "Definir el alcance del proyecto · Determinar los requerimientos de red · Dimensionar el servidor DireccAccess [sic] para la infraestructura de red · Diseñar los servidores web y la infraestructura de clave segura (PKI).", "M7 p19")
  + '<p>Son <b>cuatro pasos de diseño</b>: alcance → requerimientos de red → dimensionamiento del servidor → servidores web + PKI. No hay que confundirlos con los cuatro pasos de <b>configuración</b> de p21 (m7-s15).</p>'
  + tbl(["", "VPN", "DirectAccess"], [
      ["Beneficio (p4)", "Suficiente seguridad; varios escenarios", "Conexión confiable red interna – computadora remota"],
      ["Consideración (p4)", "Menos privacidad que dial-up", "Cambios considerables en la infraestructura"],
      ["Transporte", "4 protocolos de tunelización: PPTP, L2TP/IPsec, SSTP, IKEv2 (p5)", "IPv6/IPSEC (p18), con tecnología de transición IPv6 (p20)"],
      ["Requisitos", "Servidor de acceso remoto (p8); opcionalmente RADIUS/NPS", "AD, GPO, DNS sobre WS2012 o 2008 R2, PKI opcional, ICMP permitido en el firewall (p20)"]])
  + TR('Los distractores esperables: atribuirle a DirectAccess el beneficio de HTTPS («usa las reglas de firewall existentes») o la falta de cambios en la infraestructura, decir que DirectAccess es uno de los protocolos de tunelización VPN, ponerle PPTP/MPPE en lugar de IPv6/IPSEC, o cruzar los pasos de diseño con los de configuración.')
  + EJ('Los gerentes de NOA viajan con notebooks del dominio. Con DirectAccess, la notebook llega por IPv6/IPSEC al DirectAccess Server y desde ahí a las carpetas compartidas del servidor de archivos. Para resolver nombres internos usa el DC/DNS, y el servidor PKI emite los certificados.')
  + AG('Siglas del diagrama que la cátedra no expande: <b>NRPT</b> = <i>Name Resolution Policy Table</i> (la tabla que le indica al cliente qué nombres se resuelven con el DNS interno); <b>CONSEC</b> = reglas de seguridad de conexión de IPsec (<i>connection security rules</i>); <b>NLS</b> = <i>Network Location Server</i> (el servidor que el cliente consulta para saber si está dentro de la intranet); <b>PKI</b> = <i>Public Key Infrastructure</i>, infraestructura de clave <b>pública</b> (la cátedra la llama «clave segura»). Lo de que la conexión se establece automáticamente, sin que el usuario la inicie como en una VPN, también es agregado: el material sólo dice «conexión confiable».'))

# ---------------- s15
S(15, "DirectAccess: implementación y pasos de configuración", 2, "p20–21",
  '<p>DirectAccess se apoya en servicios que ya existen en la red (AD, GPO, DNS, PKI e IPv6), así que antes de configurar el servidor hay que tenerlos listos. La cátedra da la lista de infraestructura y el orden de configuración.</p>'
  + DEF("La infraestructura de DirectAccess incluye", "Active Directory · Directivas de grupo (GPO) para configurar DirectAccess · Servidor DNS configurado sobre Windows Server 2012 o Windows Server 2008 R2 · Opcionalmente infraestructrura [sic] PKI · Tecnología de transición IPv6, ICPMv4 [sic] e ICMPv6 request, que sean permitidos a través del Firewall.", "M7 p20")
  + DEF("Pasos a seguir para configurar un Servidor DirectAccess", "1. Instalar y configurar un controlador de dominio y un servidor dns. 2. Configurar una infraestructura de PKI. 3. Configurar el servidor DirectAccess. 4. Configurar los clientes DirectAccess y probar el acceso desde internet y desde intranet.", "M7 p21")
  + tbl(["Diseño (p19)", "Infraestructura (p20)", "Configuración (p21)"], [
      ["1. Definir el alcance", "Active Directory", "1. DC + DNS"],
      ["2. Requerimientos de red", "GPO para configurar DirectAccess", "2. PKI"],
      ["3. Dimensionar el servidor", "DNS sobre WS2012 o WS2008 R2", "3. Servidor DirectAccess"],
      ["4. Servidores web + PKI", "PKI (opcional) · transición IPv6 · ICMPv4/ICMPv6 permitidos en el firewall", "4. Clientes + prueba desde internet y desde intranet"]])
  + '<p>Detalles para leer con cuidado:</p><ul>'
  + '<li>La configuración se hace a través de <b>GPO</b> (con M6 como base).</li>'
  + '<li>El DNS tiene que estar sobre <b>Windows Server 2012 o 2008 R2</b>, no sobre cualquier versión.</li>'
  + '<li>ICMPv4 e ICMPv6 request tienen que estar <b>permitidos</b> en el firewall, no bloqueados.</li>'
  + '<li>El orden de configuración es fijo: <b>DC/DNS → PKI → servidor → clientes</b>. La prueba final es <b>desde internet y desde intranet</b>, las dos.</li>'
  + '<li>En p20 la PKI figura como <b>«opcionalmente»</b>, pero en p21 es un paso y en p19 forma parte del diseño. Es una inconsistencia del material.</li></ul>'
  + TR('Los distractores esperables: invertir el orden («primero el servidor DirectAccess, después el DC»), recortar la prueba («desde internet, pero no desde la intranet»), cambiar las versiones del DNS o la polaridad del ICMP («bloquear ICMP»), o sacar las GPO de la infraestructura.')
  + EJ('Para NOA: (1) el DC con DNS ya existe desde el TP2 (y es Windows Server 2012); (2) se monta una PKI; (3) se configura el DirectAccess Server en el borde y se habilita la transición IPv6, permitiendo ICMPv4/ICMPv6 en el firewall; (4) se configuran las notebooks por GPO y se prueba el acceso desde un hotel (internet) y desde la oficina (intranet).')
  + AG('«ICPMv4» es un error tipográfico de la diapositiva: es ICMPv4. «DireccAccess» (p19) es DirectAccess. Como la PKI figura como opcional en p20 y como paso obligatorio en p21, si te la preguntan conviene citar la diapositiva a la que se refiere el enunciado.'))

intro = ('<p>La unidad resuelve cómo dejar entrar desde afuera a usuarios autorizados sin exponer la red interna. Cubre los métodos de acceso remoto (VPN, tunelización HTTPS y DirectAccess), la autenticación centralizada con RADIUS en NPS y el diseño del borde de la red (red perimetral, firewall y extranet). '
         'En los cinco exámenes analizados nunca se tomó, pero este parcial «toma todo», así que va completa. Lo más probable es que pregunten servidor vs proxy RADIUS, clientes RADIUS, cuándo hace falta un proxy, políticas de solicitud de conexión, los 4 protocolos de tunelización y DirectAccess. '
         'La unidad tiene 22 diapositivas, y 14 de ellas tienen el contenido sólo en imagen: acá están todas transcriptas.</p>')

conexiones = ('<ul>'
  '<li><b>TP7 (VPN + NPS/RADIUS)</b>. Cómo se mapea cada paso con la teoría: el rol <i>Network Policy and Access Services</i> en el DC y la consola <i>Network Policy Server</i> = el NPS como <b>servidor RADIUS</b> (p10). «Register server in active directory» le permite autenticar contra AD, como en la política predeterminada de p13. La template de shared secret «NOA Secret» y la de cliente RADIUS «Router», junto con <i>RADIUS Clients and Servers → RADIUS clients</i>, dan de alta al router como <b>cliente RADIUS</b> (p11: «Servidores VPN»). «Configure Accounting → Log to a text file on the local computer» corresponde a las <b>estadísticas</b> que administra el servidor RADIUS (p10). En el router, <i>Disable</i> y después <i>Configure and Enable Routing and Remote Access</i> → <i>VPN Server</i>, con la segunda placa como interfaz pública y «static packet filters», es el servidor de acceso remoto en el borde que combina rol de acceso remoto y de firewall (p8). «Yes, setup this server to work with a RADIUS server» hace que el router le delegue la decisión al NPS. La <i>Network Policy</i> «NOA VPN Policy» (<i>Remote Access Server(VPN-Dial up)</i>, condición <i>NAS Port Type = Virtual (VPN)</i>) se evalúa como en el diagrama de p9. En el cliente, la conexión NOAVPN se crea desde <i>Network and Sharing Center</i>, con <i>Type of VPN</i> PPTP (p5, encriptado con MPPE según p7) y autenticación MS-CHAP v2 (p7). El TP7 no configura proxy ni políticas de solicitud de conexión.</li>'
  '<li><b>Con TP4 y M4</b>: el router del TP7 es el que el TP4 arma con el rol Remote Access → Routing (LAN routing). DirectAccess usa IPv6/IPSEC y «tecnología de transición IPv6» (p20). Los mecanismos de transición (ISATAP, 6to4) y el DNS se ven en M4.</li>'
  '<li><b>Con M6</b>: DirectAccess se configura mediante <b>GPO</b> (p20). Los diseños de firewall de p16 son de topología, no la consola de firewall con seguridad avanzada de M6.</li>'
  '<li><b>Con M2 y M3</b>: Active Directory es la base contra la que autentica el NPS local (p13) y uno de los requisitos de DirectAccess (p20). El permiso de acceso remoto de la <b>cuenta de usuario</b> (Allow/Deny) decide antes que la política (p9). En M3, la cuenta de usuario «permite configurar desde qué equipo y en qué horas se puede logear». Eso no es lo mismo que las «restricciones de día y hora», que son una <b>condición</b> de la política de solicitud de conexión (p12).</li>'
  '</ul>')

fidelidad = {
  "fuentes": "aaso_mod_7_2026.pdf, diapositivas p2–21. Texto extraído: p2 (objetivos), p3, p10, p11, p12, p13. Transcriptas desde imagen a 110 dpi, leídas todas: p4, p5, p6, p7, p8, p9, p14, p15, p16, p17, p18, p19, p20, p21. TP7 (texto) para la sección de conexiones y los ejemplos; TP4 sólo para ubicar el router.",
  "agregado": "Todo dentro de cajas «Agregado»: expansión de las siglas RAS, PPTP, L2TP, SSTP, IKEv2, NRPT, CONSEC, NLS y PKI; corrección de los errores de la cátedra (HHPS→HTTPS, Authetication, Encryptation, EAP = Extensible Authentication Protocol, ICPMv4→ICMPv4, DireccAccess, «Window Server», el rótulo «Módulo 8» en p16); la observación de que RC4 es simétrico y de que «autenticación mutua de una vía» es contradictorio; la aclaración de que NAP en Microsoft es Network Access Protection; la interpretación de la rama «ni Allow ni Deny» del diagrama de p9; la distinción entre Network Policies y políticas de solicitud de conexión; la lectura de ventajas y riesgos de los tres diseños de firewall; DMZ como sinónimo de red perimetral; que DirectAccess conecta sin intervención del usuario; la nota de que el TP7 llama «Point to Point Protocol» a PPTP; la explicación de 802.1x; los ejemplos con NOA Sistemas.",
  "huecos": "Ningún tema del índice sin diapositiva y ninguna imagen ilegible. Límites del material, no completados: IKEv2 sólo se nombra (sin descripción ni método de encriptación asociado); NPS no se define en la teoría (sólo aparece en el objetivo y en p13; el rol y la consola salen del TP7); los componentes de DirectAccess (p18) son rótulos de un diagrama sin descripción; los diseños de firewall (p16) no tienen texto. Inconsistencia del material: la PKI figura como «opcional» en p20 y como paso de configuración en p21."
}

auditoria = [
 {"tema": "Objetivo: Diseñar e implementar servicios de acceso remoto", "seccion": "m7-s1", "estado": "cubierto"},
 {"tema": "Objetivo: Diseñar autenticación RADIUS usando NPS", "seccion": "m7-s7", "estado": "cubierto"},
 {"tema": "Objetivo: Diseñar una red perimetral", "seccion": "m7-s11", "estado": "cubierto"},
 {"tema": "Objetivo: Planificar e implementar DirectAccess", "seccion": "m7-s14", "estado": "cubierto"},
 {"tema": "Título p3: Servicios de Acceso Remoto — Consideraciones para Implementar RAS", "seccion": "m7-s1", "estado": "cubierto"},
 {"tema": "Título p4: Métodos de Acceso Remoto [img]", "seccion": "m7-s2", "estado": "cubierto"},
 {"tema": "Título p5: Protocolos de Tunelización para VPN [img]", "seccion": "m7-s3", "estado": "cubierto"},
 {"tema": "Título p6–7: Autenticación y Encriptación [img ×2]", "seccion": "m7-s4", "estado": "cubierto"},
 {"tema": "Título p8: Estrategias de Implementación de un Servidor RAS [img]", "seccion": "m7-s5", "estado": "cubierto"},
 {"tema": "Título p9: Políticas de Acceso a la Red (NAP) [img]", "seccion": "m7-s6", "estado": "cubierto"},
 {"tema": "Título p10: Servidor RADIUS, Servidor PROXY", "seccion": "m7-s7", "estado": "cubierto"},
 {"tema": "Título p11: Componentes de una solución RADIUS", "seccion": "m7-s8", "estado": "cubierto"},
 {"tema": "Título p12–13: Políticas de Solicitud de Conexión (×2)", "seccion": "m7-s9", "estado": "cubierto"},
 {"tema": "Título p14: Configuración del Procesamiento de Requerimiento de Conexión [img]", "seccion": "m7-s10", "estado": "cubierto"},
 {"tema": "Título p15: Diseño de una Red Perimetral [img]", "seccion": "m7-s11", "estado": "cubierto"},
 {"tema": "Título p16: Diseño de una Solución de Firewall (rotulada «Módulo 8») [img]", "seccion": "m7-s12", "estado": "cubierto"},
 {"tema": "Título p17: Opciones de Extranet [img]", "seccion": "m7-s13", "estado": "cubierto"},
 {"tema": "Título p18–19: DirectAccess: Concepto y Componentes [img ×2]", "seccion": "m7-s14", "estado": "cubierto"},
 {"tema": "Título p20: DirectAccess, Implementación [img]", "seccion": "m7-s15", "estado": "cubierto"},
 {"tema": "Título p21: DirectAccess, Pasos para la implementación [img]", "seccion": "m7-s15", "estado": "cubierto"},
]

glosario = [
 {"termino": "RAS", "def": "Servidor/servicio de acceso remoto. Antes de implementarlo se relevan requerimientos del negocio, de los usuarios y de seguridad (p3).", "seccion": "m7-s1"},
 {"termino": "Tunneling protocols through HTTPS", "def": "Método de acceso remoto que permite comunicarse a través del firewall con las reglas existentes; las aplicaciones deben estar diseñadas para usarlo (p4).", "seccion": "m7-s2"},
 {"termino": "PPTP", "def": "Protocolo de tunelización VPN soportado por Windows Server 2012; se encripta con MPPE. Es el que usa el TP7.", "seccion": "m7-s3"},
 {"termino": "L2TP/IPsec", "def": "Protocolo de tunelización VPN; la parte L2TP se encripta con IPSec.", "seccion": "m7-s3"},
 {"termino": "SSTP", "def": "Protocolo de tunelización VPN que se encripta con SSL y necesita un certificado instalado en el servidor.", "seccion": "m7-s3"},
 {"termino": "IKEv2", "def": "Cuarto protocolo de tunelización soportado por Windows Server 2012; el material no le asocia encriptación.", "seccion": "m7-s3"},
 {"termino": "PAP", "def": "Método de autenticación ampliamente soportado, que usa contraseñas en texto plano. Poco seguro.", "seccion": "m7-s4"},
 {"termino": "CHAP", "def": "Protocolo de autenticación desafío-respuesta, más seguro que PAP, usado por distintos vendedores.", "seccion": "m7-s4"},
 {"termino": "MS-CHAP v2", "def": "Proceso de autenticación mutua entre servidor y cliente. Es el que permite la conexión VPN del TP7.", "seccion": "m7-s4"},
 {"termino": "EAP", "def": "Fuerte esquema de autenticación en el que cliente y servidor negocian un esquema de autenticación.", "seccion": "m7-s4"},
 {"termino": "MPPE", "def": "Método de encriptación que usa RSA y RC4 para encriptar conexiones PPP y PPTP.", "seccion": "m7-s4"},
 {"termino": "NAP (en la cátedra)", "def": "Título del diagrama de evaluación de un intento de conexión: condiciones de la política, permiso de la cuenta (Allow/Deny), permiso de la política y perfil.", "seccion": "m7-s6"},
 {"termino": "Servidor RADIUS", "def": "Rol que administra en forma centralizada autenticación, autorización y estadísticas de conexiones inalámbricas, de switches, dial-up y VPN.", "seccion": "m7-s7"},
 {"termino": "Proxy RADIUS", "def": "Rol que reenvía mensajes de autenticación y estadísticas a un servidor RADIUS centralizado; no decide.", "seccion": "m7-s7"},
 {"termino": "NPS", "def": "Implementación de RADIUS en Windows Server (rol Network Policy and Access Services, consola Network Policy Server, TP7).", "seccion": "m7-s7"},
 {"termino": "Cliente RADIUS", "def": "Servidor de acceso a la red que consulta al RADIUS: access point, switch 802.1x, servidor VPN, servidor dial-up. No es la PC del usuario.", "seccion": "m7-s8"},
 {"termino": "Política de solicitud de conexión", "def": "Conjunto de condiciones y configuraciones para designar el servidor RADIUS que realizará la autenticación y la autorización.", "seccion": "m7-s9"},
 {"termino": "Grupo de Servidores RADIUS", "def": "Uno o más servidores RADIUS que manejan los requerimientos de conexión; requiere crear una política.", "seccion": "m7-s9"},
 {"termino": "Autenticación RADIUS (procesamiento)", "def": "Los requerimientos se reenvían a un RADIUS server que autentica con una base de datos de seguridad; las políticas quedan en un almacén central.", "seccion": "m7-s10"},
 {"termino": "Red perimetral", "def": "Zona entre dos firewalls donde se ubican los servicios publicados (Web, VPN); la infraestructura (DC, DHCP, CA) queda en la intranet.", "seccion": "m7-s11"},
 {"termino": "Muralla Doble", "def": "Diseño de firewall con dos firewalls en serie: el servidor web entre ambos y la LAN detrás del segundo.", "seccion": "m7-s12"},
 {"termino": "Gateway RDP", "def": "Opción de extranet: acceso remoto seguro para una aplicación.", "seccion": "m7-s13"},
 {"termino": "DirectAccess", "def": "Método de acceso remoto que permite una conexión confiable entre la red interna y una computadora remota; requiere cambios considerables en la infraestructura.", "seccion": "m7-s14"},
 {"termino": "NLS / NRPT / CONSEC", "def": "Componentes del diagrama de DirectAccess: NLS en la red interna; NRPT/CONSEC en el cliente externo (siglas expandidas como agregado).", "seccion": "m7-s14"},
]

quiz = []
def Q(n, sec, tema, pide, sobre, ops, expl):
    quiz.append({"id": f"m7-q{n:02d}", "seccion": f"m7-s{sec}", "tema": tema, "pide": pide, "sobre": sobre,
                 "opciones": [{"t": t, "v": v} for t, v in ops], "explicacion": expl})

exec(open(__file__.replace("gen_m7.py", "quiz_m7.py"), encoding="utf-8").read())

desarrollo = [
 {"id": "m7-d01", "seccion": "m7-s7", "real": None,
  "pregunta": "Acerca de la autenticación RADIUS en Windows Server: defina qué es un Servidor RADIUS y qué es un Proxy RADIUS, enumere los componentes de una solución RADIUS, diga en qué casos se requiere un Proxy RADIUS y explique la diferencia entre ambos roles. Desarrolle un ejemplo.",
  "modelo": ('<p><b>Definición.</b> RADIUS (Remote Authentication Dial-in User Service) centraliza la autenticación de los accesos a la red. Windows Server soporta 2 roles para las funciones de servidor RADIUS. El <b>Servidor RADIUS</b> administra en forma centralizada tareas de autenticación, autorización y estadísticas de conexiones: inalámbricas, switches de acceso, dial-up y redes privadas virtuales (VPN). El <b>Proxy RADIUS</b> reenvía mensajes de autenticación y estadísticas a un servidor RADIUS centralizado. En Windows Server los dos roles los cumple NPS.</p>'
             '<p><b>Componentes.</b> <i>Clientes RADIUS</i>: son servidores de acceso a la red, como access points inalámbricos, switches de autenticación 802.1x, servidores VPN y servidores dial-up. No son la PC del usuario, sino el equipo que recibe su conexión y le consulta al servidor. <i>Proxy RADIUS</i>, cuando hace falta. <i>Servidor RADIUS</i>, que autentica contra la base de cuentas (Active Directory u otra). Qué servidor autentica lo designan las <i>políticas de solicitud de conexión</i>, un conjunto de condiciones (protocolos, tipo de servicio, tipo de túnel, restricciones de día y hora) y configuraciones (autenticación, estadísticas, administración de atributos, configuraciones avanzadas).</p>'
             '<p><b>Cuándo se requiere un proxy.</b> (1) Cuando se proveen servicios a terceros de acceso dial-up, inalámbrico o VPN, para que sean autenticados por servidores RADIUS. (2) Para otorgar autenticación y autorización a usuarios que no están en Active Directory. (3) Para otorgar autenticación y autorización con una base de datos que no es Windows. (4) Cuando se necesita balance de carga entre múltiples RADIUS Server.</p>'
             '<p><b>Diferencia y uso.</b> El servidor <b>decide</b> (autentica, autoriza y registra estadísticas). El proxy <b>no decide</b>: reenvía. La política de solicitud de conexión predeterminada usa NPS como servidor RADIUS y procesa toda la autenticación a nivel local con Active Directory. Para que NPS redirija a otro autenticador RADIUS (funcionando como proxy), o para usar un grupo de servidores RADIUS, hay que crear una política.</p>'
             '<p><b>Ejemplo.</b> En NOA Sistemas, el NPS instalado en el DC es el servidor RADIUS. El router configurado como VPN Server es el cliente RADIUS: comparte con el NPS un secreto y le delega la autenticación de cada conexión VPN, que se valida contra AD con la política predeterminada. Las estadísticas quedan en un archivo de texto local. Ahora supongamos que NOA le presta el acceso VPN a una consultora asociada cuyos usuarios no están en su AD. Entonces se crea una política de solicitud de conexión que identifica esas solicitudes y las redirige al RADIUS de la consultora. En ese caso el NPS de NOA actúa como proxy RADIUS.</p>')},
 {"id": "m7-d02", "seccion": "m7-s14", "real": None,
  "pregunta": "Acerca del acceso remoto en Windows Server: describa qué es una VPN y qué es DirectAccess, mencione los protocolos de tunelización que soporta Windows Server 2012 y la infraestructura que requiere DirectAccess, diga para qué se usa cada método y explique cuál es la diferencia entre ambos. Exprese un ejemplo.",
  "modelo": ('<p><b>Definición.</b> La <b>VPN</b> es una comunicación encriptada sobre internet. Como método de acceso remoto provee suficiente seguridad y puede ser usada en varios escenarios, pero da menos privacidad que la conexión dial-up. <b>DirectAccess</b> es un método de acceso remoto que permite una conexión confiable entre la red interna y una computadora remota, a cambio de requerir considerables cambios en la infraestructura de la red.</p>'
             '<p><b>Propiedades de la VPN.</b> Windows Server 2012 soporta 4 protocolos de tunelización: PPTP, L2TP/IPsec, SSTP e IKEv2. La selección se basa en consideraciones de seguridad y en el tipo de sistema operativo del cliente. Cada túnel se encripta con un método distinto: MPPE para PPP y PPTP, IPSec para L2TP, y SSL para SSTP (este último necesita un certificado instalado en el servidor). La autenticación puede ser PAP (texto plano, poco seguro), CHAP (desafío-respuesta), MS-CHAP v2 (autenticación mutua entre servidor y cliente) o EAP (esquema fuerte y negociado). Hay que elegir el conjunto más seguro que soporte la red. El servidor VPN se ubica en el borde del firewall o en la red perimetral, y puede delegar la autenticación en un servidor RADIUS (NPS).</p>'
             '<p><b>Propiedades de DirectAccess.</b> Componentes: clientes externos (con NRPT/CONSEC), el DirectAccess Server, que se comunica con ellos por IPv6/IPSEC, los recursos de la red interna, el controlador de dominio AD DS con servidor DNS, el NLS y un servidor PKI. La infraestructura incluye Active Directory, GPO para configurar DirectAccess, un servidor DNS sobre Windows Server 2012 o 2008 R2, opcionalmente PKI, tecnología de transición IPv6, y que ICMPv4 e ICMPv6 request estén permitidos en el firewall. Para diseñarlo: definir el alcance, determinar los requerimientos de red, dimensionar el servidor y diseñar los servidores web y la PKI. Para configurarlo: 1) DC y DNS, 2) PKI, 3) servidor DirectAccess, 4) clientes, y probar el acceso desde internet y desde intranet.</p>'
             '<p><b>Uso y diferencia.</b> La VPN sirve cuando hay clientes heterogéneos o escenarios variados y la red no se puede tocar mucho: se elige el protocolo según el cliente. DirectAccess sirve cuando los equipos remotos son del dominio y se puede invertir en infraestructura (AD, GPO, DNS, IPv6, PKI) a cambio de una conexión confiable con la red interna. La VPN usa uno de los cuatro protocolos de tunelización. DirectAccess no es uno de ellos: trabaja sobre IPv6/IPSEC y se configura por GPO.</p>'
             '<p><b>Ejemplo.</b> NOA Sistemas da acceso a sus vendedores con una VPN PPTP autenticada con MS-CHAP v2 contra el NPS, como en el TP7. Para los gerentes, que usan notebooks del dominio, implementa DirectAccess: con el DC/DNS existente, monta una PKI, configura el DirectAccess Server en el borde con ICMP permitido y transición IPv6, distribuye la configuración por GPO y prueba el acceso desde un hotel y desde la oficina.</p>')},
]

unidad = {
 "id": 7,
 "titulo": "Servicios de acceso a la red",
 "corto": "Acceso remoto",
 "fuente": "aaso_mod_7_2026.pdf (22 diapositivas)",
 "peso": 1,
 "intro": intro,
 "secciones": secciones,
 "conexiones": conexiones,
 "fidelidad": fidelidad,
 "auditoria": auditoria,
 "glosario": glosario,
 "quiz": quiz,
 "desarrollo": desarrollo,
}

with open("/home/claude/aso2-estudio/data/m7.js", "w", encoding="utf-8") as f:
    f.write("ASO.addUnit(" + json.dumps(unidad, ensure_ascii=False, indent=1) + ");\n")
print("ok", len(secciones), len(quiz), len(glosario))
