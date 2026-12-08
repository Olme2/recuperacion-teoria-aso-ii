#!/usr/bin/env python3
"""Recuperatorio ASO II: amplía el Módulo 4 (IPv4, IPv6, DHCP y DNS).

Lee el módulo aprobado /home/claude/calibracion-rec/base/m4.js, le AGREGA
(no reescribe) lo que pide tools/SPEC-rec.md y escribe data/m4.js:
  A. sección m4-sp "Lo que dijo el profe en las consultas" al principio;
  B. 30 preguntas en formato del parcial ("cuales") al final del quiz;
  C. glosario, auditoría, fidelidad e intro ampliados.

Fuentes de lo nuevo: consulta1-correccion-parcial.md (corrección del Primer
Parcial) y consulta2-general.md (consulta general, #14 agente de reenvío).
"""
import copy, json, os, re, sys
from collections import Counter

BASE = "/home/claude/calibracion-rec/base/m4.js"
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT = os.path.join(ROOT, "data", "m4.js")


def cargar(path):
    src = open(path, encoding="utf-8").read().strip()
    m = re.match(r"^ASO\.addUnit\((.*)\);?\s*$", src, re.S)
    return json.loads(m.group(1))


base = cargar(BASE)
u = copy.deepcopy(base)

# ---------------------------------------------------------------------------
# A. Sección nueva: lo que dijo el profe en las consultas
# ---------------------------------------------------------------------------
SP_HTML = (
"<p>El recuperatorio va a ser, según el profesor, \"algo muy, muy parecido a lo que fue el primer parcial, corto, medianamente rápido\", y \"casi con seguridad\" multiple choice. "
"Del Módulo 4 hubo <b>dos preguntas</b> en el Primer Parcial (servicio DHCP y tipo de registro DNS) y en la consulta general un alumno preguntó por el <b>agente de reenvío DHCP</b>. "
"Todo lo que sigue sale de las dos consultas de diciembre; lo que va entre comillas es textual del profesor. El profesor también dijo, sobre todo el parcial: \"todo lo que está preguntado acá, salvo excepciones que les pedí que estudien un poquito, es lo que yo me he cansado de decir en las clases\".</p>"

"<h4>Parcial 1: \"¿Cuál o cuáles son respuestas verdaderas acerca del servicio DHCP?\"</h4>"
"<p>Cuatro opciones y <b>dos correctas</b>. El enunciado no decía cuántas había que marcar.</p>"
"<div class=\"tbl\"><table><thead><tr><th>Opción (como la leyó el profesor)</th><th>¿Correcta?</th><th>Por qué, según el profesor</th></tr></thead><tbody>"
"<tr><td>\"Un servidor con rol de DHCP el cual tiene configurado en forma correcta un ámbito de direcciones IP, máscara, puerta de enlace para activar, está listo para cumplir su función de entregar direcciones IP a los clientes.\"</td><td><b>No</b></td><td>\"Esa no es verdadera porque vos al servidor de DHCP, además de configurar todo eso, lo tenés que activar y lo tenés que autorizar dentro de Active Directory.\" Todo lo que enumera es cierto, pero le falta un paso: por eso \"está listo\" es falso.</td></tr>"
"<tr><td>\"Un servidor de DHCP dispone de estadísticas de uso tanto a nivel de servidor como a nivel ámbito.\"</td><td><b>Sí</b></td><td>\"Esa sí es verdad.\" Es la definición de la p33: \"pueden ser colectadas a nivel servidor o a nivel de ámbito de alquiler\".</td></tr>"
"<tr><td>\"Un servidor de DHCP permite reservar una dirección IP para una impresora de red indicando la MAC address de la misma y reservar una dirección IP distinta para el servidor de archivos indicando la MAC address del servidor.\"</td><td><b>Sí</b></td><td>\"Esa está bien.\" Es la reserva de la p25: cada MAC queda atada a una IP del ámbito.</td></tr>"
"<tr><td>\"Un servidor de DHCP puede entregar direcciones IP en forma segura encriptando…\" (la grabación corta la frase)</td><td><b>No</b></td><td>\"no.\" DHCP no cifra la entrega. El material asegura el servicio de otra forma: autorización y desautorización de servidores, auditoría, 802.X y NAP (p30–31).</td></tr>"
"</tbody></table></div>"
"<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>La opción larga y bien escrita que describe una configuración correcta y concluye \"está listo\" era la trampa: \"además de configurar todo eso, lo tenés que activar y lo tenés que autorizar dentro de Active Directory. Que yo creo que han hecho ejercicios de DHCP ustedes.\" Ante una afirmación que enumera pasos, buscá el paso que falta. "
"Cuando un alumno dijo que no sabía cuántas opciones marcar, el profesor respondió que así son los exámenes de Microsoft y de Cisco, que copia a propósito: \"no te dice cuántos, porque se supone que ahí es donde vos aplicás, digamos, el máximo de lo que sabés sobre ese punto\". La única diferencia, dijo, es que el examen de Microsoft distingue con redondel (una respuesta) o cuadradito (varias); acá no.</p></div>"

"<h4>Parcial 1: \"¿Qué tipo de registro se utiliza para resolver una dirección IP…?\"</h4>"
"<p>La grabación no lee el enunciado completo ni las opciones textuales: el profesor las comenta registro por registro. La tabla las <b>reconstruye</b> a partir de ese comentario; no se sabe si A y AAAA eran una sola opción o dos, pero en los dos casos lo correcto es marcar A y AAAA, y nada más.</p>"
"<div class=\"tbl\"><table><thead><tr><th>Registro (opción reconstruida)</th><th>¿Correcta?</th><th>Lo que dijo el profesor</th></tr></thead><tbody>"
"<tr><td><b>A</b> y <b>AAAA</b></td><td><b>Sí</b></td><td>\"es el registro A, que te resuelve una IP versión 4, y el registro cuádruple A [AAAA], que te resuelve la IP versión 6. Son los únicos dos registros que, digamos, literalmente, como dice ahí, te resuelven una dirección IP hacia un nombre de host dado.\"</td></tr>"
"<tr><td><b>SOA</b> (Start of Authority)</td><td>No</td><td>\"ciertas consultas sobre el SOA te dan la IP del SOA y te pueden dar la IP de todos los registros que están debajo del SOA.\"</td></tr>"
"<tr><td><b>NS</b> (servidor de nombres)</td><td>No</td><td>\"te va a dar la IP del servidor de nombre, no te va a dar la consultada desde una aplicación.\"</td></tr>"
"<tr><td><b>MX</b></td><td>No</td><td>\"MX te da la IP de un servidor de mail.\"</td></tr>"
"<tr><td><b>PTR</b></td><td>No</td><td>\"PTR es justamente para la operación inversa\", y \"va debajo de una zona que se llama <code>in-addr.arpa</code>\".</td></tr>"
"</tbody></table></div>"
"<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>SOA, NS y MX tienen que ver con servidores y direcciones, pero ninguno resuelve la IP del host que pide la aplicación: es el distractor \"verdadero pero no responde la pregunta\". PTR es la operación inversa. Sobre PTR el profesor agregó que \"esto vale para todos, ¿no?, porque va debajo de una zona que se llama <code>in-addr.arpa</code> y es muy utilizado en la vida real porque todas las herramientas de troubleshooting, digamos, o sea de problemas con DNS, como <code>nslookup</code>, que es una herramienta muy poderosa en las plataformas Windows, se usan para ver problemas que hay para recorrer bases de datos de DNS\". En el material, Nslookup está entre las herramientas comunes de la p42.</p></div>"
"<div class=\"ej\"><b>Ejemplo</b><p>El caso que contó el profesor, de hace 14 o 15 años: un cliente llama porque \"no entraban ni salían correos\". Él pensó en el router, en la red, en algún programa que filtrara el correo. La causa era otra: la empresa de telecomunicaciones que tenía la autoridad de la zona DNS le había borrado el <b>registro MX</b>. Sin MX nadie encuentra el servidor de correo del dominio (p37: DNS sirve para \"ubicar servidores de mail durante la entrega de e-mail\"). En esa época había que recorrer la base de datos DNS a mano y averiguar quién era la autoridad de la zona; hoy se hace rápido con herramientas como nslookup.</p></div>"

"<h4>Consulta general: el agente de reenvío DHCP</h4>"
"<p>Un alumno preguntó si el agente de reenvío tiene que ver con un servidor DHCP de un dominio y clientes del mismo dominio o de otro. Lo que respondió el profesor, completo:</p>"
"<ul>"
"<li>\"el agente de DHCP no está relacionado directamente con el concepto de dominio\".</li>"
"<li>Lo que sí tiene que ver con el dominio es la autorización: \"el administrador dentro de un dominio debe autorizar a un servidor de DHCP para que entregue direcciones IP, lo cual es muy lógico porque si no cualquiera te mete un servidor de DHCP y te hace un escándalo\". \"Cada vez que se crea un servidor de DHCP lo debe autorizar el administrador del dominio\".</li>"
"<li>El agente de reenvío es un concepto de redes (visto en Comunicaciones II): \"el encargado de reenviar las peticiones de los clientes de DHCP en una red donde no está el servidor de DHCP\".</li>"
"<li>Por qué hace falta: \"las peticiones de los clientes son broadcast, y los broadcast no atraviesan los routers; los routers eliminan el broadcast, los routers descartan los paquetes de broadcast\".</li>"
"<li>Dónde se pone: \"en una porción de red en la cual no hay un servidor de DHCP y sí hay muchos clientes que quieren obtener la dirección IP en forma dinámica\".</li>"
"</ul>"
"<p>El recorrido, en palabras del profesor:</p>"
"<ol>"
"<li>El agente \"captura en esa parte de la red, en esa subred, [...] el tráfico de broadcast de los pedidos\".</li>"
"<li>\"lo convierte en tráfico unicast reenviándolo al servidor de DHCP\".</li>"
"<li>\"el servidor de DHCP le devuelve el alquiler ofrecido en forma de unicast al agente de reenvío\".</li>"
"<li>\"el agente de reenvío lo ofrece a los clientes en forma de broadcast\".</li>"
"</ol>"
"<div class=\"tbl\"><table><thead><tr><th>Tramo</th><th>Según el profesor</th><th>Según la diapositiva p22</th></tr></thead><tbody>"
"<tr><td>Cliente → agente</td><td>broadcast</td><td>BROADCAST</td></tr>"
"<tr><td>Agente → servidor DHCP</td><td>unicast</td><td>UNICAST (el agente agrega información: Access server port number, Frame relay DLCI, caller ID)</td></tr>"
"<tr><td>Servidor DHCP → agente</td><td>unicast</td><td>UNICAST</td></tr>"
"<tr><td>Agente → cliente</td><td><b>broadcast</b></td><td><b>UNICAST</b></td></tr>"
"</tbody></table></div>"
"<p>Los tres primeros tramos coinciden. El último no: va en las contradicciones de abajo.</p>"
"<div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Distractores esperables a partir de esta consulta: \"el agente de reenvío sólo funciona si el cliente y el servidor están en el mismo dominio\" (falso: no está relacionado con el dominio); \"los routers reenvían los pedidos broadcast de DHCP\" (falso: los descartan, por eso existe el agente); \"un servidor alcanzado por un agente de reenvío no necesita autorización\" (falso: todo servidor DHCP del dominio la necesita).</p></div>"

"<h4>Contradicciones y matices</h4>"
"<p>Puntos donde lo que dijo el profesor no coincide con el material o con el funcionamiento estándar. No se evalúan en el quiz; se explican acá para que no te descoloquen.</p>"
"<div class=\"agregado\"><b>Agregado: PTR</b>"
"<p><b>Para el examen:</b> el registro que da la IP de un nombre de host es A (IPv4) o AAAA (IPv6); PTR no. El profesor dijo que PTR \"es justamente para la operación inversa\" y que va bajo <code>in-addr.arpa</code>, pero en la misma frase lo describió como \"yo te doy el nombre y quiero la IP\". Tomalo como lapsus: su veredicto fue que PTR no era la respuesta.</p>"
"<p><b>Técnicamente:</b> PTR resuelve IP → nombre, en la zona de búsqueda inversa (p38: Reverse lookup, IP → nombre). La zona inversa es IN-ADDR.ARPA en IPv4 e IP6.ARPA en IPv6 (p57), y hay PTR para los dos protocolos (p66).</p></div>"
"<div class=\"agregado\"><b>Agregado: qué devuelven SOA, NS y MX</b>"
"<p><b>Para el examen:</b> A y AAAA son \"los únicos dos registros\" que resuelven la IP de un nombre de host; SOA, NS y MX no son la respuesta.</p>"
"<p><b>Técnicamente:</b> NS y MX no guardan direcciones IP sino <i>nombres</i> (el de un servidor de nombres; el de un servidor de correo, con su prioridad). La IP de esos servidores sale después de su propio registro A o AAAA. El SOA guarda el servidor primario de la zona, el responsable, un número de serie y temporizadores (la p50 lo usa para identificar al servidor primario); obtener todos los registros de una zona es una transferencia de zona, no una consulta del SOA.</p></div>"
"<div class=\"agregado\"><b>Agregado: último tramo del agente de reenvío</b>"
"<p><b>Para el examen:</b> el profesor dijo que el agente le ofrece la dirección a los clientes \"en forma de broadcast\"; la diapositiva p22 dibuja ese tramo como UNICAST. Si aparece, seguí al profesor, que es quien corrige; en una respuesta escrita, mencioná que la diapositiva lo dibuja como unicast. Lo seguro en las dos versiones: del cliente al agente, broadcast; entre el agente y el servidor, unicast.</p>"
"<p><b>Técnicamente:</b> las dos formas existen. Según el estándar de DHCP (RFC 2131), el agente le entrega la respuesta al cliente por broadcast si el cliente lo pidió con el indicador de broadcast (porque todavía no puede recibir unicast sin IP), y por unicast en caso contrario.</p></div>"
"<div class=\"agregado\"><b>Agregado: ¿todo servidor DHCP se autoriza?</b>"
"<p><b>Para el examen:</b> un servidor DHCP no está listo hasta que el administrador del dominio lo autoriza en Active Directory, además de configurar y activar el ámbito.</p>"
"<p><b>Técnicamente:</b> la autorización existe sólo donde hay Active Directory (p23: \"registrar el servicio DHCP en un dominio de Directorio Activo\"). Un servidor DHCP de Windows en un grupo de trabajo entrega direcciones sin autorizarse, salvo que detecte en su subred un servidor autorizado del dominio: en ese caso deja de atender. En los casos del examen siempre hay dominio.</p></div>"
)

SP = {"id": "m4-sp", "titulo": "Lo que dijo el profe en las consultas", "estrellas": 3,
      "pags": "consultas dic. 2026", "html": SP_HTML}
u["secciones"] = [SP] + u["secciones"]

# ---------------------------------------------------------------------------
# B. 30 preguntas en formato del parcial ("cuales")
# ---------------------------------------------------------------------------
def Q(n, sec, tema, sobre, ops, expl):
    return {"id": f"m4-r{n:02d}", "seccion": sec, "tema": tema, "pide": "cuales",
            "sobre": sobre, "opciones": [{"t": t, "v": v} for t, v in ops],
            "explicacion": expl}

R = [
# --- Temas de las consultas (12) ---
Q(1, "m4-s7", "Autorización del servidor DHCP",
  "Un administrador instala el rol DHCP Server en un servidor miembro del dominio, crea un ámbito para la red 192.168.10.0/24 con su rango de exclusión y la opción Router, y lo activa. Los clientes de esa red siguen sin recibir dirección. ¿Cuál de las siguientes afirmaciones describe correctamente la causa?",
  [("Falta autorizar el servidor DHCP en Active Directory: un servidor no autorizado no responde las solicitudes aunque el ámbito esté configurado.", True),
   ("Falta crear una reserva para cada cliente de esa red, porque sin reservas el servidor no tiene a qué equipos asignarles las direcciones del ámbito.", False),
   ("Falta un agente de reenvío en esa misma red, porque un servidor DHCP nunca responde los pedidos broadcast que llegan desde su propia subred.", False),
   ("Falta agregar las cuentas de los usuarios al grupo DHCP Users, que es el que habilita a sus equipos a recibir direcciones del servidor.", False)],
  "Es el error del Primer Parcial con otro caso: configurar y activar el ámbito no alcanza, \"lo tenés que autorizar dentro de Active Directory\" (p23: el Servidor2 desautorizado no responde solicitudes). Las reservas son opcionales: atan una MAC a una IP, no son requisito para repartir. El agente de reenvío sirve para clientes de otra subred; decir que el servidor \"nunca\" atiende su propia subred es falso. DHCP Users da acceso de sólo lectura a la consola (p32), no tiene nada que ver con los clientes."),

Q(2, "m4-s10", "Servidores DHCP no autorizados",
  "En una empresa con dominio de Active Directory algunas PC empiezan a recibir direcciones de una red que no es la suya: alguien conectó a la red un router hogareño con DHCP habilitado. ¿Qué medida o medidas propone el material para evitar que cualquier servidor DHCP alquile direcciones?",
  [("Desconectar de la red cualquier dispositivo que entregue direcciones IP en forma automática y que pueda afectar el funcionamiento de las PC clientes.", True),
   ("Deshabilitar o desautorizar en Active Directory a cualquier servidor DHCP que no deba entregar direcciones IP a los clientes de la red.", True),
   ("Habilitar NAP en el servidor DHCP autorizado, para que valide la \"sanidad\" de cualquier otro servidor DHCP que aparezca en la red.", False),
   ("Cargar las direcciones que entrega el router hogareño como rango de exclusión del ámbito, para que el servidor autorizado deje de competir con él.", False)],
  "La p31 lista tres medidas contra servidores no deseados: desautorizar en AD los que no deban entregar direcciones, desconectar los dispositivos que entreguen IP automáticamente y deshabilitar el servicio donde los ámbitos no estén bien configurados; las dos marcadas salen de ahí. NAP existe en el material, pero en la p30 es para validar la sanidad de las computadoras cliente, no de servidores. Un rango de exclusión sólo saca direcciones del reparto del propio servidor; no frena al router intruso."),

Q(3, "m4-s10", "Estadísticas DHCP",
  "Un administrador necesita saber cuántas direcciones libres le quedan a un ámbito en particular y, además, cuántos mensajes Discover recibió el servidor desde que arrancó. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
  [("El servidor DHCP tiene estadísticas de uso tanto a nivel servidor como a nivel ámbito, así que puede consultar los dos datos desde la consola.", True),
   ("Las estadísticas se colectan exclusivamente a nivel servidor; el uso de un ámbito en particular se calcula a mano a partir de la base de datos.", False),
   ("Las estadísticas se colectan sólo a nivel ámbito; el servidor no lleva contadores propios de los mensajes que intercambia con los clientes.", False),
   ("Hay que habilitar el registro de auditoría, que es la única herramienta de monitoreo que trae el rol para ver esos datos del servidor DHCP.", False)],
  "Fue una opción verdadera del Primer Parcial (\"Esa sí es verdad\") y es la definición de la p33: las estadísticas \"pueden ser colectadas a nivel servidor o a nivel de ámbito de alquiler\". La ventana Server Statistics muestra Discovers, Offers, Requests y Acks, además de In Use y Available. Las afirmaciones con \"exclusivamente\" a nivel servidor o \"sólo\" a nivel ámbito recortan una de las dos mitades. La auditoría existe (p30), pero no es \"la única herramienta\" ni es la que da estos contadores."),

Q(4, "m4-s8", "Reservas DHCP",
  "Una empresa necesita que su impresora de red, su servidor de archivos y la notebook de un gerente, que también se conecta en redes de afuera, tengan siempre la misma dirección dentro de la empresa. ¿Qué afirmación o afirmaciones sobre cómo resolverlo con DHCP son correctas?",
  [("Se puede reservar una IP para la impresora indicando su MAC address y otra IP distinta para el servidor de archivos indicando la MAC del servidor.", True),
   ("A la notebook le conviene una reserva y no una IP estática, porque así sigue tomando su configuración por DHCP y anda también fuera de la empresa.", True),
   ("Las reservas se definen con el nombre NetBIOS de cada equipo, así el equipo conserva su dirección aunque se le cambie la placa de red.", False),
   ("Conviene cargar las tres direcciones como rango de exclusión, porque el servidor entrega las direcciones excluidas siempre a los mismos equipos.", False)],
  "La reserva de la impresora y del servidor de archivos por MAC address fue una opción correcta del Primer Parcial (\"Esa está bien\"), y la p25 muestra la tabla MAC → IP. La notebook es el caso del TP3: con reserva sigue en DHCP y funciona en cualquier red; con IP estática no andaría afuera. La reserva se define por MAC, no por nombre NetBIOS. El rango de exclusión hace lo contrario de lo que dice la opción: esas direcciones no se entregan a nadie, se configuran a mano."),

Q(5, "m4-s10", "Seguridad de DHCP",
  "Un auditor revisa cómo se protege el servicio DHCP de una empresa. ¿Cuál o cuáles de las siguientes afirmaciones son correctas según el material?",
  [("Para evitar alquileres a equipos no autorizados se habilita el registro de auditoría en cada servidor DHCP y se revisan esos registros con regularidad.", True),
   ("El servidor DHCP de Windows Server 2012 puede entregar las direcciones en forma segura, encriptando la concesión para que sólo la lea el cliente.", False),
   ("Un servidor DHCP autorizado en Active Directory valida el usuario y la contraseña de cada equipo antes de entregarle una dirección IP.", False),
   ("El grupo DHCP Administrators da acceso de sólo lectura a la consola, y por eso es el grupo indicado para delegar la consulta del servicio.", False)],
  "La auditoría por servidor y su revisión periódica son dos medidas textuales de la p30. La entrega \"encriptando\" fue una opción falsa del Primer Parcial (el profesor: \"no\"): DHCP no cifra la concesión. Validar usuario y contraseña es lo que hace la autenticación contra un directorio (M7), no la autorización del servidor DHCP, que sólo registra al servidor en AD. Los grupos están cruzados: DHCP Administrators puede ver y modificar todo; el de sólo lectura es DHCP Users (p32)."),

Q(6, "m4-s7", "Agente de reenvío DHCP",
  "Una empresa tiene un único servidor DHCP en la subred del centro de cómputos. Agrega una subred nueva, separada por un router, con 80 PC que deben tomar su dirección en forma dinámica, y no quiere instalar otro servidor. ¿Qué componente o componentes resuelven el problema?",
  [("Un agente de reenvío DHCP en la subred nueva, que captura los pedidos broadcast de los clientes y los reenvía en unicast al servidor DHCP.", True),
   ("Configurar el router para que reenvíe todos los broadcast entre las subredes, así los pedidos de los clientes llegan solos al servidor DHCP.", False),
   ("Autorizar en Active Directory a cada una de las 80 PC de la subred nueva, porque el servidor DHCP sólo responde a clientes autorizados.", False),
   ("Un servidor DNS con un forwarder en la subred nueva, que traduce los pedidos de los clientes y se los envía al servidor DHCP de la empresa.", False)],
  "Es el caso que explicó el profesor en la consulta: los pedidos de los clientes son broadcast y \"los routers descartan los paquetes de broadcast\", por eso en una red sin servidor DHCP se configura un agente de reenvío que los convierte en unicast hacia el servidor (p22). Que el router pase todos los broadcast es justo lo que no hace. La autorización es para servidores DHCP, no para clientes. Un forwarder es de DNS: resuelve nombres externos, no reenvía pedidos de dirección."),

Q(7, "m4-s7", "Agente de reenvío DHCP",
  "¿Cuál o cuáles de las siguientes afirmaciones sobre el agente de reenvío DHCP son correctas?",
  [("Hace falta porque los pedidos de los clientes DHCP son broadcast y los routers descartan el broadcast.", True),
   ("Reenvía los pedidos de los clientes DHCP de una subred en la que no hay un servidor DHCP.", True),
   ("Entre el agente de reenvío y el servidor DHCP los mensajes viajan en unicast, en los dos sentidos.", True),
   ("Sólo funciona si el cliente y el servidor DHCP son del mismo dominio, porque el agente valida la cuenta de equipo.", False),
   ("Reemplaza la autorización: con un agente de reenvío, el servidor DHCP no necesita autorizarse.", False)],
  "Las tres correctas son textuales del profesor en la consulta y coinciden con la p22: broadcast que los routers descartan, reenvío para una red sin servidor DHCP, y unicast del agente al servidor y del servidor al agente. El profesor dijo que el agente \"no está relacionado directamente con el concepto de dominio\", así que la opción del mismo dominio es falsa. La autorización no se reemplaza: \"cada vez que se crea un servidor de DHCP lo debe autorizar el administrador del dominio\"."),

Q(8, "m4-s12", "Registros DNS: nombre a IP",
  "Una aplicación conoce el nombre de host de un servidor que tiene configuradas una dirección IPv4 y una IPv6, y necesita obtener sus direcciones IP. ¿Qué tipo o tipos de registro DNS se usan para esa resolución?",
  [("El registro A, que asocia el nombre de host con su dirección IPv4.", True),
   ("El registro AAAA, que asocia el nombre de host con su dirección IPv6.", True),
   ("El registro PTR, que va debajo de la zona de búsqueda inversa in-addr.arpa.", False),
   ("El registro SOA, que identifica al servidor primario de la zona.", False)],
  "El profesor lo dijo al corregir el Primer Parcial: A resuelve la IPv4 y AAAA la IPv6, \"son los únicos dos registros\" que resuelven la IP de un nombre de host (la p66 llama Host A al registro de IPv4 y Host AAAA al de IPv6). PTR existe y va bajo in-addr.arpa, pero es \"para la operación inversa\": no responde la pregunta. El SOA también es real (la p50 lo usa para identificar el servidor primario), pero no es el registro que da la IP del host pedido."),

Q(9, "m4-s12", "Registro MX",
  "Una empresa deja de recibir correo desde afuera. Su servidor de correo funciona y responde dentro de la red, y el administrador sospecha que la zona DNS del dominio perdió un registro. ¿Cuál de los siguientes registros es el que permite ubicar el servidor de correo del dominio?",
  [("El registro MX de la zona del dominio, el que DNS usa para ubicar el servidor de mail durante la entrega de e-mail.", True),
   ("El registro NS de la zona, el que identifica a los servidores de nombres que tienen autoridad sobre el dominio.", False),
   ("El registro CNAME del servidor de correo, que es el que consultan los servidores remotos para entregarle los mensajes.", False),
   ("El registro SRV, porque es el que usa DNS para ubicar los servidores de mail y los controladores de dominio.", False)],
  "Es el caso que contó el profesor en la consulta: a un cliente le habían borrado el registro MX y no entraban ni salían correos. MX es el registro del servidor de correo del dominio: con él DNS cumple el uso de \"ubicar servidores de mail durante la entrega de e-mail\" (p37). NS identifica servidores de nombres, no de correo. CNAME es un alias de otro nombre. SRV ubica servicios como los controladores de dominio, pero no es el que se usa para el correo."),

Q(10, "m4-s13", "Solución de problemas DNS",
  "Los clientes de una empresa no resuelven un nombre de la zona interna y el administrador tiene que encontrar el problema. ¿Qué afirmación o afirmaciones sobre la solución de problemas de DNS son correctas?",
  [("nslookup es una de las herramientas comunes para resolver problemas de DNS y permite recorrer los registros de las zonas.", True),
   ("Se limpia la caché DNS antes de empezar, porque el cliente responde desde su caché antes de preguntarle al servidor DNS.", True),
   ("nslookup sólo funciona con zonas integradas en Active Directory; con una zona primaria común sólo sirve DNS Manager.", False),
   ("El archivo hosts se lee recién después de LLMNR, así que no sirve para buscar errores de resolución de nombres.", False)],
  "La p42 nombra Nslookup entre las herramientas comunes y el profesor la destacó como \"una herramienta muy poderosa\" para recorrer las bases de datos de DNS. La misma p42 pide limpiar la caché antes de empezar, y la p41 explica por qué: la caché y el archivo hosts se revisan antes que el servidor DNS. Por ese mismo orden es falso que hosts vaya después de LLMNR, y la p42 pide usarlo para buscar errores. nslookup no depende del tipo de zona."),

Q(11, "m4-s12", "Zona de búsqueda inversa",
  "Un administrador crea la zona de búsqueda inversa para la red de la empresa. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
  [("En IPv4 los registros PTR van debajo de una zona llamada in-addr.arpa, y en IPv6 la zona inversa es ip6.arpa.", True),
   ("Los registros PTR existen sólo para IPv4; en IPv6 la búsqueda inversa se hace con registros AAAA de la zona directa.", False),
   ("La zona inversa contiene los registros A, MX, SRV, NS, SOA y CNAME, y la zona directa contiene únicamente los PTR.", False),
   ("La zona in-addr.arpa la crea cada cliente DHCP en forma automática cuando hace una actualización dinámica segura.", False)],
  "El profesor dijo que PTR \"va debajo de una zona que se llama in-addr.arpa\", y la p57 da IN-ADDR.ARPA para IPv4 e IP6.ARPA para IPv6. La p66 dice que hay PTR \"tanto en IPv4 e IPv6\", así que la de sólo IPv4 es falsa. La de los registros está invertida: según la p38 A, MX, SRV, NS, SOA y CNAME van en la zona directa y PTR en la inversa. La actualización dinámica (p50) actualiza registros en una zona que ya existe; no crea zonas."),

Q(12, "m4-s11", "Usos de DNS",
  "Una empresa instala su primer controlador de dominio y, con él, el servidor DNS. ¿Para qué uso o usos sirve DNS según el material?",
  [("Para resolver nombres de hosts a direcciones IP, por ejemplo el del servidor de archivos de la empresa.", True),
   ("Para ubicar controladores de dominio y servidores de catálogo global cuando un equipo inicia sesión.", True),
   ("Para ubicar servidores de mail durante la entrega de e-mail hacia el dominio de la empresa.", True),
   ("Para entregarles a los clientes la dirección del router y del servidor DNS junto con su IP.", False),
   ("Para autorizar a los servidores DHCP del dominio, registrándolos en una zona DNS propia.", False)],
  "La p37 lista los usos de DNS: resolver nombres de hosts a IP, ubicar controladores de dominio y servidores de catálogo global, resolver IP a nombres y ubicar servidores de mail; tres de esas frases son las correctas. Entregar router y DNS junto con la IP es lo que hacen las opciones de DHCP (p26), no DNS. La autorización de DHCP registra el servicio en Active Directory (p23), no en una zona DNS."),

# --- Resto del índice del módulo (18) ---
Q(13, "m4-s17", "Abreviación de direcciones IPv6",
  "Un administrador tiene que escribir en forma abreviada la dirección 2031:0000:130F:0000:0000:09C0:876A:130B. ¿Cuál de las siguientes escrituras es correcta?",
  [("2031:0:130F::9C0:876A:130B", True),
   ("2031::130F::9C0:876A:130B", False),
   ("2031:0:13F::9C0:876A:130B", False),
   ("2031:130F::9C0:876A:130B", False),
   ("2031:0:130F:::9C0:876A:130B", False)],
  "La regla de la p59: los ceros a la izquierda pueden suprimirse y los ceros sucesivos se representan con :: una sola vez. La correcta es la abreviación que trae la misma diapositiva. La que usa :: dos veces es el contraejemplo de la p59: no se sabe cuántos bloques reemplaza cada uno. 13F cambia el bloque 130F, porque ese cero no está a la izquierda. La que empieza 2031:130F:: pierde el bloque 0000 que está entre 2031 y 130F: al expandirla da otra dirección. Tres dos puntos seguidos (:::) no existen en la notación: el :: es la única forma de abreviar ceros."),

Q(14, "m4-s17", "Formato de direcciones IPv6",
  "¿Cuál o cuáles de las siguientes direcciones IPv6 están escritas respetando las reglas de formato de la cátedra?",
  [("FF01::1", True),
   ("2001:404:1:1000::EF0:BC00", True),
   ("2001:DB8::2F3B::9C5A", False),
   ("2001:0DB8:0000:2F3B:02AA:00FF:FE28", False)],
  "FF01::1 es un ejemplo textual de la p59. 2001:404:1:1000::EF0:BC00 tiene seis bloques escritos y un :: que vale por los dos que faltan: es válida (fue una de las direcciones del examen modelo). 2001:DB8::2F3B::9C5A usa :: dos veces, lo que la p59 prohíbe. La última no tiene :: y tiene sólo siete bloques: sin :: tienen que ser exactamente ocho de 16 bits."),

Q(15, "m4-s18", "Direcciones IPv6 especiales",
  "Un técnico acostumbrado a IPv4 busca en IPv6 el equivalente del broadcast 255.255.255.255. ¿Cuál de las siguientes afirmaciones describe correctamente lo que dice la tabla de direcciones especiales?",
  [("IPv6 no tiene broadcast: en su lugar usa multicast, cuyo prefijo es FF00::/8.", True),
   ("El broadcast de IPv6 es FF00::/8, que equivale a 255.255.255.255 de IPv4.", False),
   ("El broadcast de IPv6 es ::, el equivalente en IPv6 de la dirección 0.0.0.0.", False),
   ("El broadcast de IPv6 es FE80::/64, porque la link-local reemplaza siempre al broadcast.", False)],
  "La tabla de la p60 dice para broadcast \"Uses multicasts instead\": IPv6 no tiene broadcast, y el multicast es FF00::/8 (equivalente a 224.0.0.0/4). Decir que FF00::/8 es el broadcast confunde las dos filas. :: es la no especificada, equivalente a 0.0.0.0. La link-local (FE80::/64, la autoconfigurada) se usa \"en algunas ocasiones\" en lugar del broadcast según la p63; el \"siempre\" la vuelve falsa."),

Q(16, "m4-s18", "Equivalencias IPv4 / IPv6",
  "¿Cuál o cuáles de las siguientes equivalencias entre direcciones especiales de IPv4 e IPv6 son correctas según la tabla de la cátedra?",
  [("Loopback: 127.0.0.1 en IPv4 y ::1 en IPv6.", True),
   ("No especificada: 0.0.0.0 en IPv4 y :: en IPv6.", True),
   ("Autoconfigurada: 169.254.0.0/16 en IPv4 y FE80::/64 en IPv6.", True),
   ("Multicast: 224.0.0.0/4 en IPv4 y FD00::/8 en IPv6, para grupos de interfaces.", False),
   ("Loopback: 127.0.0.1 en IPv4 y :: en IPv6.", False)],
  "Las tres primeras son filas textuales de la tabla de la p60: loopback 127.0.0.1 y ::1, no especificada 0.0.0.0 y ::, autoconfigurada 169.254.0.0/16 y FE80::/64. El multicast de IPv6 es FF00::/8; FD00::/8 es el prefijo de la Unicast Local Única (p62). La última invierte las dos direcciones: :: es la no especificada y ::1 la loopback."),

Q(17, "m4-s19", "Unicast Global",
  "Una empresa recibe de su proveedor un prefijo IPv6 de 48 bits y tiene que armar subredes internas para sus sedes. ¿Cuál o cuáles de las siguientes afirmaciones sobre la dirección Unicast Global que va a usar son correctas?",
  [("Comienza con 2 o con 3 (2000::/3) y reserva 16 bits de Subnet ID para que la organización arme sus subredes.", True),
   ("Comienza con FD y reserva 40 bits de Organization ID, que la propia empresa genera en forma aleatoria.", False),
   ("Comienza con 2 o con 3, y la IANA asigna también los 16 bits de Subnet ID de cada sede de la organización.", False),
   ("Comienza con 2 o con 3 y reserva 16 bits para el Interface ID, el que identifica la interfaz del cliente.", False)],
  "La p61 define la Unicast Global: ruteable, reserva 16 bits para subnetting interno y comienza con 2 o 3 (2000::/3); la estructura es 3 + 45 + 16 + 64. FD con 40 bits de Organization ID aleatorio es la Unicast Local Única (p62), no la global. Los 16 bits de Subnet ID son \"Subnet bits for organizations\": los define la organización, no la IANA. El Interface ID tiene 64 bits; los 16 son de subred."),

Q(18, "m4-s19", "Estructura de la Unicast Global",
  "¿Qué afirmación o afirmaciones sobre la estructura de una dirección Unicast Global son correctas?",
  [("Los primeros 3 bits son 001 y son el prefijo que administra la IANA (Prefix managed by IANA).", True),
   ("El Global Routing Prefix tiene 45 bits y es el prefijo asignado a los ISP de nivel superior.", True),
   ("El Interface ID tiene 16 bits y el Subnet ID 64, para que la organización tenga muchas más subredes.", False),
   ("Toda dirección que empieza con 2001: es Teredo, así que no puede ser una Unicast Global.", False)],
  "El gráfico de la p61 da 3 bits 001 \"Prefix managed by IANA\", 45 bits de Global Routing Prefix \"assigned to top-level ISPs\", 16 de Subnet ID y 64 de Interface ID. La tercera invierte los tamaños: 16 son de subred y 64 de interfaz. Teredo es 2001::/32, es decir 2001:0000 (p67); una dirección como 2001:DB8:… o 2001:404:… empieza con 2001 y es unicast global igual."),

Q(19, "m4-s20", "Unicast Local Única",
  "Una organización quiere direccionar en IPv6 su red interna, con subredes, sin depender del proveedor y sin que esas direcciones se ruteen en Internet, como hacía con 192.168.0.0/16. ¿Cuál de las siguientes afirmaciones describe correctamente el tipo de dirección que le corresponde?",
  [("Unicast Local Única: empieza con FD, usa un Organization ID aleatorio de 40 bits y 16 bits de Subnet ID.", True),
   ("Unicast Link-Local: empieza con FE80, la genera cada host y arma las subredes con su Id de Zona.", False),
   ("Site local fec0::/10: es la dirección privada vigente de IPv6 según la tabla de prefijos de la cátedra.", False),
   ("Unicast Global: empieza con 2 o 3 y, sin ISP, la organización elige libremente su propio Global Routing Prefix.", False)],
  "La p62 dice que la Unicast Local Única es \"equivalente a las direcciones IP privadas\", con ID de organización aleatorio y 16 bits de subred (estructura 8 + 40 + 16 + 64, prefijo FD00::/8). La link-local no tiene subredes: el Id de Zona identifica la interfaz, no la subred. fec0::/10 figura en la p67 como Site local \"depreciated\", o sea obsoleta. El Global Routing Prefix lo asignan los ISP (p61); la organización no lo elige."),

Q(20, "m4-s20", "Unicast Local Única",
  "¿Cuál o cuáles de las siguientes afirmaciones sobre las direcciones Unicast Local Única son correctas?",
  [("Son equivalentes a las direcciones IP privadas de IPv4, como 10.0.0.0/8.", True),
   ("Requieren un ID de organización para ser generadas en forma aleatoria.", True),
   ("Utilizan 16 bits de Subnet ID para el subdireccionamiento interno.", True),
   ("Las generan automáticamente todos los hosts IPv6, como APIPA en IPv4.", False)],
  "Las tres primeras son las tres características textuales de la p62, con el ejemplo de privada de la p9 (10.0.0.0/8). La última describe a la link-local de la p63, que \"son generadas automáticamente por todos los host IPv6\" y se parecen a APIPA. Confundir ULA con link-local es el error que anula la respuesta en las preguntas de desarrollo que compararon las dos (P25-T1 D5 y R24-T2 D3)."),

Q(21, "m4-s21", "Unicast Link-Local e Id de Zona",
  "Al ejecutar ipconfig en un servidor con dos placas de red aparecen fe80::2b0:d0ff:fee9:4143%3 y fe80::94bd:21cf:4080:e612%2. ¿Cuál o cuáles de las siguientes afirmaciones sobre esas direcciones son correctas?",
  [("Son link-local generadas automáticamente, y el número que sigue al % es el Id de Zona que identifica la interfaz.", True),
   ("Son link-local asignadas por el servidor DHCPv6, y el número que sigue al % es la cantidad de concesiones vigentes.", False),
   ("Son Unicast Local Única, y el número que sigue al % identifica la subred de 16 bits que eligió la organización.", False),
   ("Son link-local ruteables en Internet, y el número que sigue al % indica la longitud del prefijo de la dirección.", False)],
  "Las dos direcciones son los ejemplos de la p63: link-local, generadas automáticamente por todo host IPv6, que \"incluye el Id de Zona que identifica la interface\" (el %3 y el %2). No las asigna DHCPv6: el host se las genera solo. No son ULA, porque empiezan con FE80 y no con FD. Una link-local no se rutea fuera del enlace, y la longitud del prefijo se escribe con /, no con %."),

Q(22, "m4-s21", "Unicast Link-Local",
  "¿Qué afirmación o afirmaciones sobre las direcciones Unicast Link-Local son correctas?",
  [("Son similares a las direcciones IPv4 que genera el protocolo APIPA.", True),
   ("En algunas ocasiones se usan en lugar del broadcast, que IPv6 no tiene.", True),
   ("Reservan 16 bits para subnetting interno, como la Unicast Global.", False),
   ("Sólo las genera un host que no encontró en el enlace ni un router IPv6 ni un servidor DHCPv6.", False)],
  "Las dos primeras son características textuales de la p63. La estructura de la link-local es 10 bits de prefijo, 54 bits en cero y 64 de Interface ID: no tiene Subnet ID, a diferencia de la global y la ULA. La p63 dice que son generadas \"por todos los host IPv6\", no sólo por los que no encuentran router o servidor; en la p64 la link-local es lo primero que tiene el cliente antes de hablar con el router."),

Q(23, "m4-s23", "Doble capa IP",
  "Un servidor Windows Server 2012 tiene configuradas IPv4 e IPv6 en la misma placa de red. ¿Cuál de las siguientes afirmaciones describe correctamente cómo soporta los dos protocolos?",
  [("Usa una doble arquitectura de capa IP en un único stack, y en DNS se registra con Host (A) y Host (AAAA).", True),
   ("Usa dos stacks de protocolo separados, uno por versión, y en DNS un único registro A sirve para las dos.", False),
   ("Usa un túnel ISATAP interno para traducir IPv6 a IPv4, porque el sistema no trae un stack IPv6 nativo.", False),
   ("Usa doble capa IP, pero los PTR existen sólo para IPv4: la búsqueda inversa no se hace en IPv6.", False)],
  "La p66: Windows Server 2012 \"usa una doble Arquitectura de Capa IP para soportar IPv4 e IPv6, en un único stack del protocolo\"; el registro Host A es el de IPv4 y el Host AAAA el de IPv6, y hay PTR \"tanto en IPv4 e IPv6\". Por eso fallan los dos stacks separados, el registro A único y los PTR sólo para IPv4. ISATAP es una tecnología de transición para cruzar una intranet IPv4 (p69), no la forma en que el sistema habla IPv6."),

Q(24, "m4-s23", "Tipos de nodos",
  "¿Qué tipo o tipos de nodo muestra la cátedra en el gráfico de coexistencia entre IPv4 e IPv6?",
  [("IPv4-Only Node, que habla sólo IPv4 y está en la red IPv4.", True),
   ("IPv4/IPv6 Node, que habla los dos protocolos con la doble capa IP.", True),
   ("IPv6-Only Node, que habla sólo IPv6 y está en la red IPv6.", True),
   ("Teredo-Only Node, que habla IPv6 sólo a través de NAT.", False),
   ("Nodo traductor, que convierte los paquetes IPv4 en IPv6 sin usar tunneling.", False)],
  "La p65 muestra tres tipos de nodo: IPv4-Only, IPv4/IPv6 e IPv6-Only, con una red IPv4 y una IPv6 unidas por un router. Teredo es una tecnología de transición (p71), no un tipo de nodo: un cliente Teredo es un nodo IPv4/IPv6. El material no presenta ningún nodo traductor; los mecanismos de convivencia que da son la doble capa IP (p66) y el tunneling IPv6 sobre IPv4 (p68)."),

Q(25, "m4-s24", "6to4 y Teredo",
  "Una sucursal sale a Internet a través de un router que hace NAT y sólo tiene una dirección IPv4 privada. Necesita conectividad IPv6 sobre la internet IPv4. ¿Cuál o cuáles de las siguientes tecnologías de transición sirven para ese caso?",
  [("Teredo, que permite conectividad IPv6 sobre una internet IPv4 a través de NAT y necesita un servidor Teredo para iniciar.", True),
   ("6to4, que permite conectividad IPv6 sobre una internet IPv4 y trabaja sitio a sitio o host a sitio, también detrás de NAT.", False),
   ("ISATAP, que conecta todos los nodos a una única red IPv6 y está pensada para cruzar la internet IPv4 a través de NAT.", False),
   ("Doble capa IP en el router, que por sí sola permite que los paquetes IPv6 crucen la internet IPv4 sin encapsularse.", False)],
  "Teredo es la que \"permite conectividad IPv6 sobre una internet IPv4 a través de NAT\" y necesita un servidor Teredo (p71). 6to4 trabaja sitio a sitio o host a sitio, pero la p70 dice que \"no se puede implementar junto con NAT\": el agregado detrás de NAT la vuelve falsa. ISATAP es para una intranet IPv4 (p69), no para Internet. La doble capa sola no cruza una red IPv4: para eso está el tunneling (p68)."),

Q(26, "m4-s24", "Tecnologías de transición",
  "¿Cuál o cuáles de las siguientes afirmaciones sobre las tecnologías de transición de IPv4 a IPv6 son correctas?",
  [("ISATAP permite comunicaciones IPv6 sobre una intranet IPv4 y usa la dirección IPv4 como parte de la dirección IPv6.", True),
   ("6to4 usa el formato de dirección de red 2002:WWXX:YYZZ:Subnet_ID::/64.", True),
   ("Teredo se configura con el cmdlet Set-NetTeredoConfiguration y Windows Server 2012 es cliente Teredo por defecto.", True),
   ("El prefijo de Teredo es 2002::/16 y el de 6to4 es 2001::/32, según la tabla de prefijos de la cátedra.", False),
   ("ISATAP se habilita configurando en la zona DNS de la empresa un registro MX llamado ISATAP.", False)],
  "Las tres correctas son textuales: ISATAP en la p69, el formato de 6to4 en la p70 y Teredo en la p71 (cmdlet y \"por defecto es un cliente Teredo\"). La tabla de la p67 da 2002::/16 para 6to4 y 2001::/32 para Teredo: la opción los tiene cruzados. ISATAP se habilita con un registro host (en el TP4, un registro A llamado ISATAP que apunta al router), no con un MX, que es el registro del servidor de correo."),

Q(27, "m4-s24", "Tunneling IPv6 sobre IPv4",
  "Dos redes IPv6 de una misma empresa están separadas por una intranet que sólo entiende IPv4. ¿Cuál o cuáles de las siguientes afirmaciones sobre el tunneling IPv6 sobre IPv4 son correctas?",
  [("El paquete IPv6 entero se encapsula dentro de un paquete IPv4 con su propio encabezado IPv4, y los routers del camino sólo ven ese encabezado.", True),
   ("El router traduce cada encabezado IPv6 a un encabezado IPv4 equivalente y descarta los encabezados de extensión, que IPv4 no entiende.", False),
   ("El host IPv6 se genera una dirección link-local por cada router IPv4 del camino, y con esas direcciones atraviesa la intranet IPv4.", False),
   ("Cada router IPv4 del camino necesita tener IPv6 habilitado en la placa de red, igual que lo exige LLMNR para funcionar en IPv4.", False)],
  "La p68 define que la tunelización \"permite que host IPv6 se comuniquen a través de una red IPv4\" y el gráfico muestra el paquete IPv6 completo (encabezado, encabezados de extensión y datos) adentro de un paquete IPv4 con su encabezado. No hay traducción ni se descartan los encabezados de extensión. La link-local sólo vale en el enlace local. El requisito de IPv6 habilitado en la placa es de LLMNR (p40), no de los routers de un túnel."),

Q(28, "m4-s8", "Ámbito DHCP",
  "Un administrador crea el ámbito \"Sucursal Norte\" para la red 192.168.5.0/24, con rango de .2 a .200; los servidores y las impresoras tienen IP fija entre .2 y .10 y la puerta de enlace es .1. ¿Qué afirmación o afirmaciones sobre ese ámbito son correctas?",
  [("Las direcciones .2 a .10 se cargan como exclusion range, porque esos equipos se configuran con dirección IP estática.", True),
   ("La puerta de enlace .1 se les entrega a los clientes como la opción Router, junto con su dirección IP y la máscara.", True),
   ("El ámbito se aplica a todas las redes del servidor DHCP, así que la LAN de otra sede recibe direcciones de este mismo rango.", False),
   ("Las opciones sólo pueden aplicarse a nivel Server, así que la puerta de enlace .1 es la misma para todos los ámbitos.", False)],
  "Es el ámbito del TP3 con otra red: el exclusion range saca del reparto las direcciones de los equipos estáticos, y el Router es una propiedad del ámbito que se entrega como opción DHCP (p24 y p26). Un ámbito corresponde a una red: en la p24, Scope A atiende la LAN A y Scope B la LAN B. Las opciones se aplican en cuatro niveles, Server, Ámbito, Clase y Reservadas (p27), así que cada ámbito puede tener su propio Router."),

Q(29, "m4-s15", "Zonas integradas en Active Directory",
  "Una empresa con varios controladores de dominio quiere que cualquiera de ellos pueda escribir en la zona DNS del dominio y que las actualizaciones dinámicas sean seguras. ¿Cuál de las siguientes afirmaciones describe correctamente el tipo de zona que necesita?",
  [("Una zona integrada en Active Directory: guarda los datos en AD DS, permite escrituras multimaster y habilita las actualizaciones dinámicas seguras.", True),
   ("Una zona primaria en cada controlador de dominio, porque todas las zonas primarias de un mismo dominio aceptan escrituras multimaster.", False),
   ("Una zona secundaria en cada controlador de dominio, que es una copia de lectura y escritura que se replica sola entre los DC.", False),
   ("Una zona stub en cada controlador de dominio, que contiene todos los registros de la zona y acepta actualizaciones seguras.", False)],
  "La p51 lista los beneficios de la zona integrada en AD: escrituras multimaster, replicación con AD DS, actualizaciones dinámicas seguras y delegación; la p49 dice que sus datos se guardan en AD DS y no en archivos de zona. Una primaria común es la copia de lectura y escritura de un solo servidor, sin multimaster. La secundaria es de sólo lectura. La stub sólo contiene los registros para ubicar los servidores de nombres, no todos."),

Q(30, "m4-s14", "Forwarders y root hints",
  "El servidor DNS interno de una empresa tiene que resolver nombres de Internet. ¿Qué afirmación o afirmaciones son correctas según el material?",
  [("Un forwarder es un servidor DNS designado para resolver nombres de dominio externos o fuera del sitio.", True),
   ("Los root hints contienen las direcciones IP de los servidores DNS raíz, desde donde se baja a .com y al dominio.", True),
   ("Un servidor no autoritativo devuelve un \"No\" autoritativo si el nombre no está en su caché.", False),
   ("Si se deshabilita la recursión en el servidor, los forwarders siguen funcionando, porque el forwarding usa consultas iterativas.", False)],
  "Las dos correctas son definiciones textuales: forwarder en la p46 y root hints en la p44. El \"No\" autoritativo sólo lo devuelve un servidor autoritativo; el no autoritativo revisa su caché, usa forwarders y usa root hints (p45). La p52 muestra la opción \"Disable recursion (also disables forwarders)\": al servidor local se le pide una consulta recursiva hacia el forwarder (p46), y son las del forwarder hacia Internet las iterativas."),
]
assert len(R) == 30
u["quiz"] = u["quiz"] + R

# ---------------------------------------------------------------------------
# C. Agregados menores
# ---------------------------------------------------------------------------
GLOS_NUEVOS = [
 {"termino": "Registro A", "def": "Registro de recursos que asocia un nombre de host con su dirección IPv4 (Host (A), p66). Con el AAAA, son \"los únicos dos registros\" que resuelven la IP de un nombre de host, según el profesor.", "seccion": "m4-sp"},
 {"termino": "Registro AAAA", "def": "\"Cuádruple A\": registro de recursos que asocia un nombre de host con su dirección IPv6 (Host (AAAA), p57 y p66).", "seccion": "m4-sp"},
 {"termino": "Registro PTR", "def": "Registro de la zona de búsqueda inversa (p38): \"para la operación inversa\", según el profesor. En IPv4 va bajo in-addr.arpa y en IPv6 bajo ip6.arpa (p57); existe para los dos protocolos (p66).", "seccion": "m4-sp"},
 {"termino": "in-addr.arpa", "def": "Zona DNS de búsqueda inversa de IPv4, debajo de la cual van los registros PTR (p57). La de IPv6 es ip6.arpa.", "seccion": "m4-sp"},
 {"termino": "Registro MX", "def": "Registro que permite ubicar el servidor de correo de un dominio durante la entrega de e-mail (p37, p38). Si se borra, no entra ni sale correo: es el caso que contó el profesor en la consulta.", "seccion": "m4-sp"},
 {"termino": "Registro NS", "def": "Registro que identifica a los servidores de nombres de la zona (p38). No da la IP del host que pide una aplicación.", "seccion": "m4-s12"},
 {"termino": "Registro SOA", "def": "Start of Authority, inicio de autoridad de la zona (p38). En la actualización dinámica el cliente lo consulta para identificar el servidor DNS primario (p50).", "seccion": "m4-s12"},
 {"termino": "nslookup", "def": "Herramienta común de solución de problemas de DNS (p42). El profesor la describió como \"una herramienta muy poderosa en las plataformas Windows\" para recorrer las bases de datos de DNS.", "seccion": "m4-sp"},
 {"termino": "Estadísticas DHCP", "def": "Contadores de uso del servicio que \"pueden ser colectadas a nivel servidor o a nivel de ámbito de alquiler\" (p33): Discovers, Offers, Requests, Acks, Nacks, direcciones en uso y disponibles.", "seccion": "m4-s10"},
]
ya = {g["termino"].lower() for g in u["glosario"]}
for g in GLOS_NUEVOS:
    assert g["termino"].lower() not in ya, g["termino"]
u["glosario"] = u["glosario"] + GLOS_NUEVOS

u["auditoria"] = u["auditoria"] + [
 {"tema": "Parcial 1: ¿Cuál o cuáles son respuestas verdaderas acerca del servicio DHCP? (autorización en AD, estadísticas por servidor y por ámbito, reservas por MAC, \"encriptando\")", "seccion": "m4-sp", "estado": "cubierto"},
 {"tema": "Parcial 1: ¿Qué tipo de registro se utiliza para resolver una dirección IP? (A y AAAA; SOA, NS, MX y PTR; in-addr.arpa y nslookup)", "seccion": "m4-sp", "estado": "cubierto"},
 {"tema": "Consulta: agente de reenvío DHCP (broadcast a unicast, los routers descartan el broadcast) y autorización del servidor por el administrador del dominio", "seccion": "m4-sp", "estado": "cubierto"},
]

u["fidelidad"]["fuentes"] += (" Ampliación para el recuperatorio (dic. 2026): corrección del Primer Parcial por el profesor "
    "(consulta 1: preguntas de DHCP y de registros DNS) y consulta general (consulta 2, #14 agente de reenvío DHCP); "
    "diapositiva p22 re-renderizada para contrastar el último tramo del agente de reenvío. Sin nombres de alumnos ni de personas.")
u["fidelidad"]["agregado"] += (" En la sección m4-sp: las opciones de la pregunta de registros DNS están reconstruidas a partir del comentario del profesor "
    "(la grabación no las lee completas), y la opción de DHCP \"encriptando…\" está cortada en la grabación. Marcado como agregado: "
    "cuatro contradicciones o matices (PTR descripto como \"te doy el nombre y quiero la IP\"; qué devuelven en realidad SOA, NS y MX; "
    "último tramo del agente de reenvío broadcast según el profesor y UNICAST según la p22, con lo que dice el RFC 2131; "
    "autorización de DHCP sólo en entornos con AD). Las 30 preguntas m4-r01 a m4-r30 se basan en el material y en lo que el profesor "
    "dijo explícitamente; no evalúan esos puntos en conflicto.")

u["intro"] += ("<p>Para el recuperatorio, empezá por la sección nueva \"Lo que dijo el profe en las consultas\": las dos preguntas del "
               "Primer Parcial de este módulo (DHCP y registros DNS) corregidas por el profesor y su explicación del agente de reenvío.</p>")

# ---------------------------------------------------------------------------
# Controles: lo viejo intacto y reparto de correctas
# ---------------------------------------------------------------------------
def igual(a, b, que):
    if a != b:
        sys.exit(f"ERROR: cambió {que}")

igual(u["secciones"][1:], base["secciones"], "secciones")
igual(u["quiz"][:40], base["quiz"], "quiz base")
igual(u["glosario"][:len(base["glosario"])], base["glosario"], "glosario base")
igual(u["auditoria"][:len(base["auditoria"])], base["auditoria"], "auditoría base")
igual(u["desarrollo"], base["desarrollo"], "desarrollo")
igual(u["conexiones"], base["conexiones"], "conexiones")
for k in ("id", "titulo", "corto", "fuente", "peso"):
    igual(u[k], base[k], k)
assert u["fidelidad"]["fuentes"].startswith(base["fidelidad"]["fuentes"])
assert u["fidelidad"]["agregado"].startswith(base["fidelidad"]["agregado"])
assert u["fidelidad"]["huecos"] == base["fidelidad"]["huecos"]
assert u["intro"].startswith(base["intro"])

cnt = Counter(sum(o["v"] for o in q["opciones"]) for q in R)
assert cnt == Counter({1: 15, 2: 9, 3: 6}), cnt
for q in R:
    assert len(q["explicacion"]) >= 200, (q["id"], len(q["explicacion"]))

# balance de las 30 nuevas, por sí solas
lc = [len(o["t"]) for q in R for o in q["opciones"] if o["v"]]
li = [len(o["t"]) for q in R for o in q["opciones"] if not o["v"]]
larga = sum(max(q["opciones"], key=lambda o: len(o["t"]))["v"] for q in R)
esp = 100 * sum(sum(o["v"] for o in q["opciones"]) / len(q["opciones"]) for q in R) / len(R)
print(f"nuevas: reparto {dict(sorted(cnt.items()))} · más larga correcta {larga}/30 = {100*larga/30:.0f}% "
      f"(esperado {esp:.0f}%) · largo medio correctas/incorrectas = {sum(lc)/len(lc):.1f}/{sum(li)/len(li):.1f} "
      f"= {(sum(lc)/len(lc))/(sum(li)/len(li)):.2f}")

with open(OUT, "w", encoding="utf-8") as f:
    f.write("ASO.addUnit(" + json.dumps(u, ensure_ascii=False, indent=1) + ");\n")
print("escrito", OUT)
