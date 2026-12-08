#!/usr/bin/env python3
"""Amplía el Módulo 7 para el recuperatorio (SPEC-rec.md).

Lee /home/claude/calibracion-rec/base/m7.js, le AGREGA la sección m7-sp, 30 preguntas
en formato del parcial (pide "cuales"), términos de glosario, filas de auditoría y
frases de fidelidad/intro, y escribe data/m7.js. No borra ni reescribe nada de la base.
"""
import copy, json, os, re

BASE = "/home/claude/calibracion-rec/base/m7.js"
OUT = "/home/claude/recuperacion-teoria-aso-ii/data/m7.js"


def cargar(path):
    src = open(path, encoding="utf-8").read().strip()
    m = re.match(r"^ASO\.addUnit\((.*)\);?\s*$", src, re.S)
    return json.loads(m.group(1))


# ---------------------------------------------------------------- A. sección nueva
SP_HTML = (
    "<p>El recuperatorio va a ser, según el profesor, «muy, muy parecido a lo que fue el primer parcial, corto». "
    "De este módulo el Primer Parcial tomó una pregunta entera (la 3, funciones de un servidor RADIUS) y el final de otra "
    "(la 1, un caso con un servidor RADIUS externo). En la consulta general hubo además preguntas sobre el proxy RADIUS hacia "
    "una granja de servidores, DirectAccess, el acceso de terceros y la VPN sitio a sitio. Acá está todo, con las frases del "
    "profesor entre comillas.</p>"

    # ---------- Parcial 1, pregunta 3
    "<h4>Parcial 1, pregunta 3: funciones de un servidor RADIUS</h4>"
    "<p>Enunciado: «¿Cuál o cuáles son las funciones principales de un servidor RADIUS en una infraestructura de acceso a la red?»</p>"
    "<div class=\"tbl\"><table><thead><tr><th>Opción</th><th>¿Correcta?</th><th>Por qué, según el profesor</th></tr></thead><tbody>"
    "<tr><td>«Asignar direcciones IP dinámicas a todos los equipos de la red, incluidos los que se conectan a través de Access Point.»</td>"
    "<td><b>No</b></td><td>«Mentira, porque a todos los equipos de la red...». Asignar IP a toda la red es la tarea del DHCP (M4), y el «a todos» es un absoluto.</td></tr>"
    "<tr><td>«Autenticar en su base de datos a los usuarios que se conectan a través de switches o routers que soportan RADIUS, permitiéndoles transferir y recibir datos luego de autenticarse.»</td>"
    "<td><b>No</b></td><td>«Bueno, un servidor RADIUS no tiene una base de datos. Nunca.» Todo lo demás de la opción suena bien: lo que la hunde es «en su base de datos».</td></tr>"
    "<tr><td>Las opciones restantes no quedaron transcriptas. <i>Reconstrucción:</i> la que describía administrar en forma centralizada la autenticación, la autorización y las estadísticas.</td>"
    "<td><b>Sí</b></td><td>«la función principal del RADIUS es administrar centralizadamente la autenticación, es verdad», «los dejo pasar o no los dejo pasar, que es la autorización», «lleva todas las estadísticas».</td></tr>"
    "</tbody></table></div>"
    "<div class=\"trampa\"><b>Así lo toma la cátedra</b>"
    "<p>«Bueno, un servidor RADIUS no tiene una base de datos. Nunca.»</p>"
    "<p>«Entonces, ¿qué es lo que hace siempre el RADIUS? El RADIUS es una pasarela.»</p>"
    "<p>«Porque la función principal del RADIUS es administrar centralizadamente la autenticación, es verdad. Todos vengan a mí y yo voy y pregunto si pueden pasar. "
    "Es el portero del pub, del bar temático, digamos. Vengan todos a mí y pregúntenme. Yo voy, entro, y los dejo pasar o no los dejo pasar, que es la autorización. "
    "Y además, que eso vale pero un montón, lleva todas las estadísticas.»</p></div>"
    "<p>Cómo lo explicó en la corrección:</p><ul>"
    "<li><b>La base es de un directorio, no del RADIUS.</b> «la base de datos es o es Active Directory, o es alguna base de datos Linux, o alguna base de datos de Oracle, "
    "o alguna base de datos que puede ser de plataformas de IBM», el directorio de las plataformas Apple (no recordó el nombre) «y mainframe IBM también, o sea, una base de datos de directorios».</li>"
    "<li><b>Pasarela.</b> A todos los equipos de acceso (switches, bocas de switch, Access Point), «si son administrables», se les configura la dirección IP del servidor RADIUS. "
    "Cuando alguien quiere conectarse, el Access Point le pasa al RADIUS el usuario y la contraseña, y el RADIUS «lo que hago es redireccionarlo a la base de datos que yo haya configurado», "
    "que en Microsoft «es la de Active Directory [...] que está en un controlador de dominio».</li>"
    "<li><b>Ubicación.</b> «el servidor RADIUS no es bueno ponerlo junto con el Active Directory porque el servidor RADIUS generalmente está en la frontera», "
    "porque «también tengo que dar acceso de afuera si alguien quiero controlarlo con RADIUS».</li>"
    "<li><b>Estadísticas, con un caso real.</b> A un empleado que presentó un certificado médico lo mandan a trabajar desde la casa, y la empresa quiere «ver cuántas horas estuvo conectado y realmente qué tráfico hay», "
    "«porque te podés conectar e irte a dormir y volver». «Bueno, para eso es el RADIUS.»</li></ul>"
    "<p>Las tres funciones coinciden con la definición de p10: el servidor RADIUS «administra en forma centralizada tareas de autenticación, autorización, estadísticas de conexiones». "
    "Las estadísticas son lo que en inglés se llama <i>accounting</i>, y es lo que el TP7 configura con «Configure Accounting».</p>"
    "<div class=\"agregado\"><b>Contradicción: ¿el servidor RADIUS tiene base de datos?</b>"
    "<p>Para el examen: no. «Un servidor RADIUS no tiene una base de datos. Nunca.» Una opción que diga que autentica «en su base de datos» o «con su propia base» es falsa.</p>"
    "<p>Técnicamente: hay implementaciones de RADIUS (por ejemplo FreeRADIUS) que pueden guardar usuarios en un archivo o base propia. En NPS, la p14 dice que la autenticación local usa «la base de datos de cuentas local o Active Directory»: "
    "la base local es la de cuentas del Windows Server donde corre el NPS, no una base del RADIUS, así que no choca con lo que dijo el profesor.</p></div>"
    "<div class=\"agregado\"><b>Contradicción: ¿RADIUS en la frontera o junto al Active Directory?</b>"
    "<p>Para el examen: el profesor recomienda no ponerlo junto con el Active Directory, porque «generalmente está en la frontera».</p>"
    "<p>Técnicamente: en el diseño habitual de Microsoft el NPS que autentica contra AD suele estar en la red interna (muchas veces en un controlador de dominio, que es lo que hace el propio TP7), "
    "y lo que va en el borde o en la red perimetral es el cliente RADIUS (el servidor VPN, p8 y p15) o un proxy RADIUS. Por eso este punto no se pregunta en el quiz.</p></div>"
    "<div class=\"agregado\"><b>Agregado</b><p>Un servidor RADIUS puede devolverle a una conexión puntual la dirección IP que le corresponde (atributo <i>Framed-IP-Address</i>), "
    "pero eso no es asignar IP dinámicas a todos los equipos de la red como un DHCP. La opción del parcial es falsa igual.</p></div>"

    # ---------- Parcial 1, pregunta 1
    "<h4>Parcial 1, pregunta 1 (fragmento): un caso que pide un RADIUS externo</h4>"
    "<p>De esta pregunta la grabación sólo tiene el final, porque empezó con el profesor ya corrigiéndola. Lo que se escucha: el caso pedía conexiones a un servidor RADIUS externo, "
    "y una opción decía «...localmente» y «debe evitar conectarse a un servidor RADIUS externo».</p>"
    "<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>«Es una pregunta donde, aunque vos no sepás nada, con el hecho que dice “debe evitar conectarse a un servidor RADIUS externo” [...]. "
    "Primero me está diciendo que quiere conexiones a un servidor RADIUS externo, ahora me dice que no.» «Esa no va.»</p></div>"
    "<p>La lección sirve para cualquier pregunta: si una opción contradice algo que el enunciado pide, es falsa aunque no sepas el tema. Leé el caso, subrayá lo que pide y descartá lo que lo niega.</p>"
    "<div class=\"agregado\"><b>Agregado (reconstrucción dudosa)</b><p>Ni el enunciado completo ni las otras opciones quedaron grabados. Por el vocabulario («localmente», «servidor RADIUS externo»), "
    "lo más probable es que el caso fuera el de p13: un NPS que tiene que redirigir solicitudes a otro autenticador RADIUS (o sea, trabajar como proxy, con una política creada para eso), "
    "y que la opción falsa describiera lo contrario, el NPS como servidor RADIUS local que autentica localmente. Es una reconstrucción, no el texto del parcial.</p></div>"

    # ---------- Consulta: granja
    "<h4>Consulta: proxy RADIUS hacia una granja de servidores</h4>"
    "<p>Un alumno preguntó: si las peticiones se dirigen a un grupo de servidores RADIUS, ¿cuál de ellos responde?</p>"
    "<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>«En el caso de que vos envíes un RADIUS a una granja de servidores, depende de la configuración de la granja de servidores: "
    "puede ser al que esté menos ocupado o puede ejecutar un algoritmo de Round Robin al que le toque.»</p></div>"
    "<p>Encaja con tres diapositivas: p11 (el proxy RADIUS es requerido cuando «necesita balance de carga entre múltiples RADIUS Server»), p13 (Grupo de Servidores RADIUS: «uno o más servidores RADIUS manejan los requerimientos de conexión. Se necesita crear una política») "
    "y p14 (Grupos de Servidores RADIUS: «se usa cuando más de un RADIUS server puede manejar los requerimientos de conexión»). En el diálogo el profesor al principio no entendió «proxy RADIUS» y respondió hablando de «enviar un RADIUS» a la granja: la idea es la misma.</p>"
    "<div class=\"agregado\"><b>Contradicción: ¿cómo elige la granja?</b>"
    "<p>Para el examen: depende de la configuración de la granja, que puede mandar la solicitud «al que esté menos ocupado» o repartirla por Round Robin.</p>"
    "<p>Técnicamente: en NPS, cada servidor de un grupo de servidores RADIUS remotos tiene una prioridad y un peso. Se usan los de mejor prioridad que respondan y, entre ellos, la carga se reparte según el peso. "
    "NPS no mide cuál está «menos ocupado». En el quiz sólo se toma lo que vale en los dos casos: lo decide la configuración de la granja.</p></div>"

    # ---------- Consulta: DirectAccess
    "<h4>Consulta: DirectAccess, VPN y cifrado</h4>"
    "<p>Lo que dijo el profesor, condensado:</p><ul>"
    "<li>«DirectAccess es una funcionalidad que tiene la plataforma, con la cual luego de hacer las configuraciones correspondientes vos podés, por ejemplo a través de internet, acceder por el protocolo de DirectAccess directamente a un recurso compartido de cualquier servidor en el dominio.»</li>"
    "<li>«Esa es la función principal: que te sea transparente a vos.» Con una laptop bien configurada, en un lugar remoto «lo único que vos tenés que tener es conectividad a internet»: te logueás con tu usuario del dominio y ves los accesos «como si hubiesen sido accesos cuando vos estás conectado en la red local». «Es transparente al usuario.»</li>"
    "<li>La VPN es otra cosa: «generalmente ponen un servidor VPN en la organización [...] y te permiten que vos le pegues a ese servidor VPN para que lo que trafiqués ahí vaya encriptado».</li>"
    "<li>La idea es que «todo aquel que sea miembro de la organización pueda acceder a DirectAccess».</li></ul>"
    "<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>«La respuesta es: sí viaja encriptado, primero tenés que... pero no depende del DirectAccess, a eso quiero llegar, tenés que armar un túnel IPsec o cualquier otro tipo de encriptación; eso va por un lado a tu pregunta. "
    "Y tu segunda pregunta, si DirectAccess necesita de VPN: absolutamente no.»</p></div>"
    "<p>Esto confirma algo que el resumen de m7-s14 tenía como agregado: DirectAccess conecta sin que el usuario inicie nada. Ahora lo dijo el profesor («transparente al usuario»).</p>"
    "<div class=\"agregado\"><b>Contradicción: ¿quién cifra el tráfico de DirectAccess?</b>"
    "<p>Para el examen: DirectAccess no necesita VPN («absolutamente no»), y el cifrado «no depende del DirectAccess»: hay que armar un túnel IPsec u otra encriptación.</p>"
    "<p>Técnicamente: los túneles IPsec son parte de la propia solución DirectAccess. Los configura el asistente de DirectAccess, y el diagrama de p18 dibuja la conexión cliente–servidor como «IPv6/IPSEC». "
    "En el quiz sólo se toma lo que no choca: que no necesita VPN, que es transparente y que el enlace es IPv6/IPSEC.</p></div>"

    # ---------- Consulta: terceros
    "<h4>Consulta: acceso de terceros por HTTP/HTTPS</h4>"
    "<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>«Cuando yo tengo convenios con empresas amigas o quiero darle acceso a los proveedores o darle acceso a los clientes, por ahí me conviene utilizar algunas cuentas comodines y darle acceso vía HTTPS, digamos, o HTTP, "
    "porque yo puedo controlar más el tráfico y tengo que tener menos puertos abiertos; solo tengo que tener abierto el 80 y el 443, entonces en esos casos me conviene habilitar ese tipo de acceso.»</p></div>"
    "<p>Resumen: DirectAccess es para los miembros de la organización; para terceros (empresas con convenio, proveedores, clientes), cuentas comodín y acceso por HTTPS o HTTP, con sólo los puertos 80 y 443 abiertos. "
    "Se conecta con la «tunelización por HTTPS» de p4 (usa las reglas de firewall existentes) y con el «Servidor Web Seguro» de las opciones de extranet de p17.</p>"

    # ---------- Consulta: sitio a sitio
    "<h4>Consulta: VPN sitio a sitio con dos Windows Server o VPN contratada a la Telco</h4>"
    "<p>Un alumno preguntó qué diferencia hay entre unir una sucursal con la casa central con una conexión privada de la Telco y hacerlo con una VPN sitio a sitio. El profesor dio dos opciones:</p>"
    "<div class=\"tbl\"><table><thead><tr><th></th><th>VPN sitio a sitio con Windows Server</th><th>VPN contratada a la Telco</th></tr></thead><tbody>"
    "<tr><td>Cómo se arma</td><td>«un Windows Server detrás del router en la sucursal Tucumán, un Windows Server detrás del router en la sucursal Catamarca», con una conexión sitio a sitio VPN «transparente para la Telco»</td>"
    "<td>«vos le podés contratar una conexión VPN a la Telco entre Tucumán y Catamarca»</td></tr>"
    "<tr><td>Quién gobierna el enlace</td><td>«un enlace cifrado que va a estar gobernado por esos dos servidores»</td><td>La Telco: «ya ahí no actúan los Windows Server»</td></tr>"
    "<tr><td>Costo</td><td>«Ahí no vas a pagar nada»</td><td>«le vas a tener que pagar a la Telco»</td></tr></tbody></table></div>"
    "<div class=\"agregado\"><b>Agregado</b><p>La VPN sitio a sitio no está desarrollada en las diapositivas de M7, que tratan la VPN como método de acceso remoto (p4–p5), ni en el TP7, que arma una VPN de acceso remoto con PPTP. "
    "«No vas a pagar nada» quiere decir que no se le paga a la Telco un servicio de VPN: los accesos a internet de cada sitio se siguen pagando.</p></div>"

    # ---------- Estilo de opciones
    "<h4>Cómo arma las opciones el profesor, aplicado a este módulo</h4>"
    "<p>No te dice cuántas son correctas («los exámenes de Microsoft son así»), y en el Primer Parcial la mayoría tenía una sola. Las preguntas son casos concretos, no hipótesis abiertas: "
    "«la idea en este tipo de evaluaciones es no entrar a divagar, es presentar casos concretos». Y lo que pregunta «es lo que yo me he cansado de decir en las clases». Los distractores que usó, con su versión en M7:</p><ul>"
    "<li><b>Absolutos</b>: «a todos los equipos de la red» (RADIUS no da IP a toda la red), «nunca», «exclusivamente», «la única herramienta».</li>"
    "<li><b>Atributo de otro concepto</b>: «autenticar en su base de datos» para RADIUS; «negocia el esquema» para MS-CHAP v2 (es de EAP); «reenvía» para el servidor RADIUS (es del proxy).</li>"
    "<li><b>Contradicción con el caso</b>: el caso pide un RADIUS externo y la opción dice «debe evitar conectarse a un servidor RADIUS externo».</li>"
    "<li><b>Componente equivocado</b>: la PC del usuario como cliente RADIUS; DirectAccess para unir dos sucursales; una VPN para un proveedor que sólo necesita una aplicación web.</li>"
    "<li><b>Verdadero pero no responde</b>: un dato real del módulo que no es lo que el caso pide.</li>"
    "<li><b>Incompleto o mal expresado a propósito</b>: le falta la mitad de la definición (por ejemplo, sólo una de las dos posiciones del servidor de acceso remoto).</li></ul>"
)

SP = {"id": "m7-sp", "titulo": "Lo que dijo el profe en las consultas", "estrellas": 3,
      "pags": "consultas dic. 2026", "html": SP_HTML}


# ---------------------------------------------------------------- B. 30 preguntas
def P(n, sec, tema, sobre, ops, expl):
    return {"id": f"m7-r{n:02d}", "seccion": sec, "tema": tema, "pide": "cuales", "sobre": sobre,
            "opciones": [{"t": t, "v": v} for t, v in ops], "explicacion": expl}


Q = [
P(1, "m7-sp", "Función del servidor RADIUS",
  "Una universidad instala Access Point en todos sus edificios y quiere que cada intento de conexión inalámbrica se valide con las cuentas que ya tiene en Active Directory, sin cargar usuarios en cada Access Point. ¿Qué función o funciones cumple el servidor RADIUS en ese diseño?",
  [("Recibe los pedidos de autenticación que le mandan los Access Point y los resuelve consultando las cuentas de Active Directory.", True),
   ("Guarda en su propia base de datos una copia de las cuentas de Active Directory para autenticar sin consultar al controlador.", False),
   ("Asigna una dirección IP dinámica a todos los equipos de la red, tanto a los inalámbricos como a los conectados por cable.", False),
   ("Reemplaza a los Access Point como punto de conexión, de modo que los usuarios inalámbricos se asocian directamente a él.", False)],
  "Sólo es correcta la de recibir los pedidos de los Access Point y resolverlos contra Active Directory: el RADIUS es una «pasarela» que redirecciona a la base de directorio configurada. Lo de guardar una copia en su propia base es falso, porque para el profesor un servidor RADIUS «no tiene una base de datos. Nunca». Asignar IP a todos los equipos es tarea del DHCP y es un absoluto. Y el RADIUS no reemplaza al Access Point: el Access Point es el cliente RADIUS que le consulta."),

P(2, "m7-sp", "Autorización y estadísticas RADIUS",
  "Recursos Humanos autorizó a un empleado a trabajar desde su casa por VPN y quiere saber cuántas horas estuvo conectado y qué tráfico generó. ¿Qué afirmación o afirmaciones sobre el servidor RADIUS son correctas en este caso?",
  [("Además de autenticar, el servidor RADIUS lleva las estadísticas de las conexiones, que permiten ver el tiempo conectado y el tráfico.", True),
   ("Después de autenticar, decide si deja pasar o no la conexión, que es la autorización que también administra en forma centralizada.", True),
   ("El servidor RADIUS sólo autentica: las estadísticas de conexión las lleva exclusivamente el cliente VPN instalado en la casa del empleado.", False),
   ("Para obtener esos datos hace falta un proxy RADIUS, porque el servidor RADIUS reenvía las estadísticas pero no las administra.", False)],
  "Son correctas dos: la de las estadísticas y la de la autorización. El profesor usó justamente este caso: el RADIUS «lleva todas las estadísticas», para ver «cuántas horas estuvo conectado y realmente qué tráfico hay», y la autorización es «los dejo pasar o no los dejo pasar». Es falsa la que dice que sólo autentica y que las estadísticas las lleva exclusivamente el cliente VPN, porque p10 le da las tres tareas al servidor. También es falsa la del proxy: el que reenvía es el proxy, y el que administra es el servidor."),

P(3, "m7-sp", "Caso con RADIUS externo",
  "Una empresa asociada guarda las cuentas de sus usuarios en un servidor RADIUS propio. NOA necesita que su NPS reciba las solicitudes de esos usuarios y las mande a ese servidor RADIUS externo para que los autentique. ¿Cuál de las siguientes afirmaciones describe correctamente la configuración que necesita?",
  [("El NPS tiene que redirigir esas solicitudes a otro autenticador RADIUS, y para eso hay que crear una política de solicitud de conexión.", True),
   ("Alcanza con la política de solicitud de conexión predeterminada, que manda por defecto todas las solicitudes a servidores RADIUS externos.", False),
   ("El NPS tiene que autenticar localmente a esos usuarios contra Active Directory y evitar conectarse a un servidor RADIUS externo.", False),
   ("Hay que dar de alta el servidor RADIUS de la empresa asociada como cliente RADIUS, igual que un Access Point o un servidor VPN.", False)],
  "La correcta es redirigir a otro autenticador RADIUS creando una política: p13 dice que en ese caso «se necesita crear una política». La predeterminada no redirige, procesa todo a nivel local. La que dice autenticar localmente y evitar el RADIUS externo contradice el caso, que pide justamente ese servidor externo: es el mismo tipo de opción que el profesor descartó en el parcial («Esa no va»). Y el RADIUS externo no es un cliente RADIUS, porque los clientes son los equipos de acceso a la red."),

P(4, "m7-sp", "RADIUS como pasarela",
  "Un administrador le explica a la gerencia cómo va a funcionar la autenticación RADIUS que va a implementar para los switches, los Access Point y la VPN. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
  [("A los switches, Access Point y servidores VPN administrables se les configura la IP del servidor RADIUS para mandarle cada intento de conexión.", True),
   ("El servidor RADIUS valida las credenciales contra una base de directorio, que en una red Microsoft es Active Directory en un controlador de dominio.", True),
   ("La base de directorio contra la que valida puede ser de otra plataforma, por ejemplo una base de datos Linux, de Oracle o de un mainframe IBM.", True),
   ("Cada switch y cada Access Point guarda una copia de las cuentas y le consulta al RADIUS sólo cuando el usuario no figura en esa copia local.", False),
   ("El servidor RADIUS tiene su propia base de datos de usuarios, independiente del directorio, en la que hay que volver a crear todas las cuentas.", False)],
  "Son correctas tres, y salen de la explicación del profesor: a los equipos administrables se les configura «la dirección IP mía, yo soy el servidor RADIUS»; el RADIUS redirecciona a la base configurada, que en Microsoft es Active Directory en un controlador de dominio; y esa base también puede ser Linux, Oracle, IBM o mainframe. Es falsa la copia de cuentas en cada switch o Access Point: lo que se busca es centralizar. Y es falsa la base propia del RADIUS, porque «no tiene una base de datos. Nunca»."),

P(5, "m7-s9", "Grupo de servidores RADIUS",
  "Una organización tiene tres servidores RADIUS centrales capaces de atender los mismos requerimientos de conexión y quiere que el NPS de la sucursal les reparta las solicitudes. ¿Qué configuración o configuraciones de requerimiento de conexión corresponden?",
  [("Grupo de Servidores RADIUS, creando la política, porque es el caso en que uno o más servidores RADIUS manejan los requerimientos.", True),
   ("NPS como servidor RADIUS local, que ya tiene la solicitud de conexión predeterminada y reparte la carga sin crear políticas.", False),
   ("Autenticación local, en la que las políticas de requerimiento de conexión existen en cada uno de los tres servidores centrales.", False),
   ("Cliente RADIUS, dando de alta a los tres servidores centrales como switches de autenticación 802.1x en la consola del NPS.", False)],
  "Sólo corresponde Grupo de Servidores RADIUS: p13 lo define como el caso en que uno o más servidores RADIUS manejan los requerimientos y aclara que hay que crear una política, y p14 dice que se usa cuando más de un RADIUS server puede atenderlos. NPS como servidor local es la predeterminada y autentica él mismo, no reparte. La autenticación local tampoco reparte: autentica en el propio servidor. Y los servidores centrales no son clientes RADIUS, que son los equipos de acceso como Access Point o switches."),

P(6, "m7-sp", "Granja de servidores RADIUS",
  "Un NPS funciona como proxy y reenvía las solicitudes de autenticación a una granja de servidores RADIUS. ¿Cuál de las siguientes afirmaciones describe correctamente qué servidor de la granja atiende cada solicitud?",
  [("Depende de cómo esté configurada la granja, que reparte las solicitudes entre sus servidores, por ejemplo con un algoritmo de Round Robin.", True),
   ("Todos los servidores de la granja procesan la misma solicitud, y el proxy acepta la conexión sólo si todos le responden lo mismo.", False),
   ("La atiende siempre el propio proxy RADIUS, que autentica con su base y usa la granja sólo para guardar las estadísticas.", False),
   ("La elige el usuario al iniciar la conexión, indicando en su cliente VPN qué servidor RADIUS de la granja quiere usar.", False)],
  "La correcta es que depende de la configuración de la granja: el profesor respondió que «depende de la configuración de la granja de servidores: puede ser al que esté menos ocupado o puede ejecutar un algoritmo de Round Robin». No procesan todos la misma solicitud: se reparte, que es el balance de carga de p11. El proxy no autentica, reenvía (p10), y además el RADIUS no tiene base propia. Y el usuario no elige el servidor: el cliente VPN no habla con el RADIUS, lo hace el equipo de acceso."),

P(7, "m7-sp", "DirectAccess transparente",
  "Un gerente viaja con una notebook del dominio que tiene DirectAccess correctamente configurado. ¿Qué afirmación o afirmaciones son correctas sobre cómo accede a los recursos de la empresa?",
  [("Con sólo tener conectividad a internet e iniciar sesión con su usuario del dominio, ve los recursos compartidos como si estuviera en la red local.", True),
   ("El acceso es transparente para él: no tiene que establecer una conexión VPN, porque DirectAccess no necesita de una VPN para funcionar.", True),
   ("Antes de acceder tiene que conectarse a mano al servidor VPN de la empresa, y recién entonces DirectAccess le habilita los recursos compartidos.", False),
   ("Sólo puede acceder a los recursos del controlador de dominio, porque DirectAccess no llega a los recursos compartidos de los demás servidores.", False)],
  "Son correctas dos. El profesor dijo que con DirectAccess «lo único que vos tenés que tener es conectividad a internet», te logueás con tu usuario del dominio y ves los accesos como en la red local, y que «es transparente al usuario». A la pregunta de si necesita VPN respondió «absolutamente no», así que es falsa la que obliga a conectarse antes al servidor VPN. También es falsa la que lo limita al controlador de dominio: dijo que se accede «a un recurso compartido de cualquier servidor en el dominio»."),

P(8, "m7-sp", "Acceso de terceros",
  "Una empresa quiere darles a sus proveedores y a empresas con convenio acceso a una aplicación interna, controlando el tráfico y con la menor cantidad posible de puertos abiertos. ¿Qué alternativa o alternativas son adecuadas para ese caso?",
  [("Darles acceso por HTTPS o HTTP con algunas cuentas comodín, de modo que sólo haya que tener abiertos los puertos 80 y 443.", True),
   ("Configurarles DirectAccess en sus equipos, ya que está pensado para que cualquier proveedor o cliente acceda en forma transparente.", False),
   ("Abrir en el firewall todos los puertos que use la aplicación y publicarla en la intranet, al lado del controlador de dominio.", False),
   ("Darlos de alta como clientes RADIUS en el NPS, para que cada proveedor se autentique contra la base de su propia empresa.", False)],
  "Sólo es adecuado el acceso por HTTPS o HTTP con cuentas comodín: el profesor lo recomendó para convenios, proveedores y clientes, porque «puedo controlar más el tráfico y tengo que tener menos puertos abiertos; solo tengo que tener abierto el 80 y el 443». DirectAccess es para los miembros de la organización, no para terceros. Abrir todos los puertos y publicar en la intranet va contra el pedido del caso. Y un proveedor no es un cliente RADIUS: los clientes RADIUS son equipos de acceso a la red."),

P(9, "m7-sp", "VPN sitio a sitio",
  "Una empresa tiene la casa central en Tucumán y una sucursal en Catamarca, y necesita unir las dos redes con un enlace cifrado. ¿Cuál o cuáles de las siguientes alternativas son válidas?",
  [("Poner un Windows Server detrás del router en cada sitio y establecer entre ellos una VPN sitio a sitio, transparente para la Telco.", True),
   ("Contratarle a la Telco una conexión VPN entre Tucumán y Catamarca, en cuyo caso los Windows Server no intervienen en el enlace.", True),
   ("Con la VPN sitio a sitio entre los dos Windows Server, el enlace cifrado lo gobiernan esos servidores y no se le paga el servicio a la Telco.", True),
   ("Instalar DirectAccess en el servidor de Catamarca, porque es el método pensado para unir las redes completas de dos sucursales.", False),
   ("Configurar un proxy RADIUS en cada sitio, que por sí solo cifra todo el tráfico entre las dos redes sin necesidad de una VPN.", False)],
  "Son válidas tres, las dos opciones que dio el profesor y el detalle de la primera: dos Windows Server detrás de los routers con una VPN sitio a sitio «transparente para la Telco», con un enlace cifrado «gobernado por esos dos servidores» y sin pagarle a la Telco; o contratarle la VPN a la Telco, donde «ya ahí no actúan los Windows Server». DirectAccess conecta una computadora remota con la red interna (p4), no dos redes. Y un proxy RADIUS reenvía mensajes de autenticación: no cifra el tráfico."),

P(10, "m7-s2", "Métodos de acceso remoto",
  "Una empresa compara los métodos de acceso remoto de la cátedra. ¿Cuál o cuáles de las siguientes afirmaciones sobre esos métodos son correctas?",
  [("La tunelización por HTTPS permite comunicarse a través del firewall con las reglas existentes, pero las aplicaciones tienen que estar diseñadas para eso.", True),
   ("DirectAccess permite una conexión confiable entre la red interna y una computadora remota, pero requiere considerables cambios en la infraestructura.", True),
   ("La VPN es el único método que no requiere ningún cambio en la infraestructura, y además da más privacidad que una conexión dial-up.", False),
   ("DirectAccess usa las reglas de firewall existentes, así que es el método indicado cuando la empresa no quiere tocar esas reglas.", False)],
  "Son correctas dos, que salen tal cual de la tabla de p4: la de la tunelización por HTTPS con su beneficio y su consideración, y la de DirectAccess con su beneficio y su consideración. Es falsa la de la VPN: la tabla dice que tiene menos privacidad que el dial-up, no más, y lo de «el único método» es un absoluto que la tabla no dice. También es falsa la de DirectAccess con las reglas existentes: ese beneficio es de la tunelización por HTTPS, y DirectAccess es justamente el que pide cambios considerables."),

P(11, "m7-s3", "Criterio de selección del protocolo",
  "Un administrador tiene que elegir el protocolo de tunelización para la VPN de Windows Server 2012. ¿Cuál o cuáles de las siguientes afirmaciones describen correctamente el criterio de selección de la cátedra?",
  [("Se basa en consideraciones de seguridad y en el tipo de sistema operativo cliente que se quiere conectar al servidor.", True),
   ("Se basa en la cantidad de usuarios internos y externos, y también de grupos, que necesitan usar el acceso remoto.", False),
   ("Se basa exclusivamente en el sistema operativo del cliente, porque los cuatro protocolos ofrecen la misma seguridad.", False),
   ("Se basa en la capacidad requerida y en el proveedor de servicio, que son las consideraciones de hardware del servidor.", False)],
  "Sólo es correcta la de seguridad más sistema operativo del cliente, textual de p5. La cantidad de usuarios internos, externos y grupos es un requerimiento del negocio (p3), no el criterio para elegir el protocolo. La que dice «exclusivamente» el sistema operativo está incompleta a propósito: le saca la seguridad, que es el otro criterio. Y la capacidad requerida y el proveedor de servicio son consideraciones de hardware de la estrategia de implementación (p8)."),

P(12, "m7-s3", "Protocolo y encriptación",
  "Una empresa quiere una VPN cuyo túnel se encripte con SSL. ¿Cuál de las siguientes afirmaciones describe correctamente el protocolo que corresponde y el requisito que agrega la cátedra?",
  [("SSTP, que se encripta con SSL y necesita un certificado instalado en el servidor.", True),
   ("L2TP, que se encripta con SSL y necesita un certificado instalado en cada cliente.", False),
   ("PPTP, que se encripta con SSL usando los algoritmos RSA y RC4 de la conexión.", False),
   ("IKEv2, que se encripta con SSL porque es el único de los cuatro que lo admite.", False)],
  "La correcta es SSTP: p7 dice que SSL se usa «para encriptar conexiones SSTP VPN» y que «necesita de un certificado instalado en el servidor». L2TP se encripta con IPSec, y el certificado que pide la cátedra va en el servidor, no en cada cliente. PPTP se encripta con MPPE, que es el que usa RSA y RC4. Sobre IKEv2 el material no dice qué encriptación usa: sólo lo nombra en la lista de los cuatro protocolos de p5, así que «el único que admite SSL» no sale de ningún lado."),

P(13, "m7-s4", "Métodos de autenticación",
  "Un administrador configura los métodos de autenticación de un servidor de acceso remoto. ¿Cuál o cuáles de las siguientes afirmaciones son correctas según la cátedra?",
  [("PAP está ampliamente soportado, pero usa contraseñas en texto plano y es poco seguro.", True),
   ("EAP es un esquema fuerte, en el que el cliente y el servidor negocian un esquema de autenticación.", True),
   ("CHAP manda la contraseña en texto plano, y por eso es menos seguro que PAP en todos los casos.", False),
   ("MS-CHAP v2 es el método en el que el cliente y el servidor negocian el esquema de autenticación.", False)],
  "Son correctas dos, tal como las describe p7: PAP, ampliamente soportado, con contraseñas en texto plano y poco seguro; y EAP, el esquema fuerte en el que cliente y servidor negocian el esquema. La de CHAP es falsa: CHAP es desafío-respuesta y la cátedra dice que es más seguro que PAP; el texto plano es de PAP. La de MS-CHAP v2 cruza atributos: negociar el esquema es de EAP, y MS-CHAP v2 es la autenticación mutua entre servidor y cliente."),

P(14, "m7-s4", "Criterio de autenticación y encriptación",
  "Al elegir los métodos de autenticación y encriptación para una conexión remota, ¿cuál de las siguientes afirmaciones describe correctamente el criterio de la cátedra?",
  [("Hay que elegir el conjunto de métodos más seguro y fuerte que pueda ser soportado por la red que se quiere conectar.", True),
   ("Hay que preferir los métodos basados en contraseñas, porque son los más fuertes y se recomiendan en todos los escenarios.", False),
   ("La encriptación se elige siempre igual, sin importar el tipo de conexión, porque protege los datos de la misma forma.", False),
   ("Hay que elegir el método más compatible aunque sea el menos seguro, para que se puedan conectar todos los clientes.", False)],
  "La correcta es la del conjunto más seguro y fuerte que soporte la red, textual de p6. La de los métodos basados en contraseñas invierte la diapositiva: p6 dice que no son los más fuertes y que en algunos escenarios no se recomiendan. La de la encriptación igual para todo también contradice p6, que dice que depende en gran medida del tipo de conexión. Y priorizar la compatibilidad sobre la seguridad es lo contrario del criterio: se busca lo más seguro dentro de lo que la red soporte."),

P(15, "m7-s6", "Evaluación de un intento de conexión",
  "A un servidor con varias políticas de red le llega un intento de conexión VPN. ¿Cuál o cuáles de las siguientes afirmaciones sobre cómo se evalúa son correctas según el diagrama de la cátedra?",
  [("Si el intento no coincide con las condiciones de una política, se pasa a evaluar la política siguiente.", True),
   ("Si ya no quedan políticas por procesar, el intento de conexión se rechaza.", True),
   ("Si la cuenta tiene el permiso de acceso remoto en Deny Access, se rechaza aunque coincida la política.", True),
   ("Si la cuenta tiene Allow Access, la conexión se acepta sin revisar el objeto usuario ni el perfil.", False),
   ("Si coincide una política que rechaza, se sigue con la siguiente hasta encontrar una que acepte.", False)],
  "Son correctas tres, que salen del diagrama de p9: si no coinciden las condiciones se va a la política siguiente; si no quedan políticas se rechaza; y con Deny Access en la cuenta se rechaza aunque la política coincida. Es falsa la de Allow Access: ese permiso saltea el permiso de la política, pero al final igual se revisa si el intento coincide con el objeto usuario y el perfil. También es falsa la última: sólo se pasa a la siguiente política cuando no coinciden las condiciones, y una vez que coincide no hay vuelta atrás."),

P(16, "m7-s7", "Servidor RADIUS y proxy RADIUS",
  "Windows Server soporta dos roles para las funciones RADIUS. ¿Cuál o cuáles de las siguientes afirmaciones describen correctamente la diferencia entre ellos?",
  [("El servidor RADIUS administra en forma centralizada autenticación, autorización y estadísticas; el proxy reenvía esos mensajes a un servidor centralizado.", True),
   ("El proxy RADIUS administra en forma centralizada la autorización, y el servidor RADIUS se limita a reenviar las estadísticas a otro servidor.", False),
   ("Son tres roles: el servidor que autentica, el proxy que reenvía y el cliente RADIUS, que es el rol que se instala en la PC de cada usuario.", False),
   ("El servidor RADIUS sólo atiende conexiones VPN y dial-up, mientras que las inalámbricas y las de switches de acceso las atiende el proxy.", False)],
  "Sólo es correcta la primera descripción, que junta las dos definiciones de p10: el servidor administra en forma centralizada autenticación, autorización y estadísticas, y el proxy reenvía mensajes de autenticación y estadísticas a un servidor centralizado. La segunda invierte los roles. La de tres roles contradice p10, que dice dos, y además el cliente RADIUS no es la PC del usuario. La última reparte mal los tipos de conexión: p10 le da al servidor inalámbricas, switches de acceso, dial-up y VPN."),

P(17, "m7-s8", "Clientes RADIUS",
  "Una empresa arma una solución RADIUS. ¿Qué equipo o equipos actúan como clientes RADIUS según la cátedra?",
  [("Los Access Point inalámbricos, que le consultan al servidor antes de dejar asociar a un usuario.", True),
   ("Los switches de autenticación 802.1x, que le consultan al servidor antes de habilitar una boca.", True),
   ("Las computadoras de los usuarios que inician la conexión VPN desde su casa con el cliente de Windows.", False),
   ("El controlador de dominio, que guarda en Active Directory las cuentas contra las que se valida.", False)],
  "Son correctas dos. p11 define a los clientes RADIUS como servidores de acceso a la red y da cuatro ejemplos: Access Point inalámbricos, switches de autenticación 802.1x, servidores VPN y servidores dial-up. La computadora del usuario no es cliente RADIUS sino cliente VPN: el cliente RADIUS es el servidor VPN que recibe su conexión. El controlador de dominio tampoco: es donde está la base de directorio contra la que el servidor RADIUS valida, al final de la cadena y no al principio."),

P(18, "m7-s8", "Cuándo se requiere un proxy RADIUS",
  "¿En qué caso o casos la cátedra indica que se requiere un proxy RADIUS?",
  [("Cuando hay que otorgar autenticación y autorización con una base de datos que no es Windows.", True),
   ("Cuando todos los usuarios que se conectan por VPN tienen su cuenta en el Active Directory de la empresa.", False),
   ("Cuando el NPS tiene que autenticar localmente con la política de solicitud de conexión predeterminada.", False),
   ("Cuando hay un único servidor RADIUS y no hace falta repartir la carga entre varios servidores.", False)],
  "Sólo es correcta la base de datos que no es Windows, que es uno de los cuatro casos de p11 (los otros son terceros, usuarios fuera de Active Directory y balance de carga). Si todos los usuarios están en Active Directory, el NPS autentica localmente y no hace falta proxy: es el caso inverso al de p11. La política predeterminada es justamente el NPS como servidor local, sin reenviar. Y con un único servidor RADIUS no hay balance de carga, que es lo que justificaría un proxy en el cuarto caso."),

P(19, "m7-s9", "Condiciones y configuraciones",
  "Un administrador crea una política de solicitud de conexión que sólo debe aplicarse a las solicitudes VPN que lleguen de lunes a viernes de 8 a 20. ¿Qué elemento o elementos de la política usa para eso?",
  [("Las condiciones, entre las que figuran el tipo de túnel y las restricciones de día y hora.", True),
   ("Las configuraciones, entre las que figuran la autenticación y las restricciones de día y hora.", False),
   ("La administración de atributos, que es la condición que fija el tipo de túnel y el horario.", False),
   ("Las estadísticas, que registran el horario de cada conexión y rechazan las que llegan fuera de él.", False)],
  "Sólo son las condiciones. p12 pone en las condiciones protocolos, tipo de servicio, tipo de túnel y restricciones de día y hora, que describen a qué solicitudes se aplica la política. Las configuraciones son autenticación, estadísticas, administración de atributos y configuraciones avanzadas, y describen lo que hace el NPS cuando la política aplica, así que mover el horario a las configuraciones es falso. La administración de atributos es una configuración, no una condición. Y las estadísticas registran, no filtran por horario."),

P(20, "m7-s9", "Política predeterminada",
  "Una empresa tiene un NPS recién instalado que autentica contra Active Directory y al que no le agregó ninguna política de solicitud de conexión. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
  [("Usa la política de solicitud de conexión predeterminada, que usa el NPS como servidor RADIUS.", True),
   ("Procesa todas las solicitudes de autenticación a nivel local, usando Active Directory.", True),
   ("Si después quiere redirigir solicitudes a otro autenticador RADIUS, tiene que crear una política.", True),
   ("Por defecto manda las solicitudes a un grupo de servidores RADIUS para repartir la carga entre ellos.", False),
   ("Para autenticar localmente contra Active Directory primero tiene que crear una política nueva.", False)],
  "Son correctas tres, todas de p13: la política predeterminada usa NPS como servidor RADIUS; procesa toda la autenticación a nivel local usando Active Directory; y para redirigir a otro autenticador RADIUS se necesita crear una política. Es falsa la del grupo de servidores por defecto: el grupo también requiere crear una política, no viene de fábrica. Y es falsa la de crear una política para autenticar localmente, porque ese es justamente el caso que ya está resuelto con la solicitud de conexión predeterminada."),

P(21, "m7-s10", "Procesamiento de requerimientos",
  "Una organización analiza dónde quedan las políticas de requerimiento de conexión en cada configuración de procesamiento. ¿Qué afirmación o afirmaciones son correctas según la cátedra?",
  [("En la autenticación local, las políticas de requerimiento de conexión existen en el propio servidor.", True),
   ("En la autenticación RADIUS, el RADIUS mantiene un almacén central con todas las políticas.", True),
   ("En la autenticación local hay un almacén central de políticas, y sólo se puede usar Active Directory.", False),
   ("Los grupos de servidores RADIUS se usan cuando un único servidor maneja todos los requerimientos.", False)],
  "Son correctas dos, textuales de p14: en la autenticación local las políticas existen en el servidor, y en la autenticación RADIUS el RADIUS mantiene un almacén central con todas las políticas de requerimiento de conexión. Es falsa la que pone el almacén central en la autenticación local, y además le recorta la base: p14 dice que la local usa la base de cuentas local o Active Directory. También es falsa la de los grupos, que p14 define para cuando más de un RADIUS server puede manejar los requerimientos."),

P(22, "m7-s5", "Ubicación del servidor de acceso remoto",
  "Una empresa tiene que decidir dónde ubicar su servidor de acceso remoto. ¿Cuál o cuáles de las siguientes afirmaciones sobre la ubicación son correctas según la cátedra?",
  [("Puede ir en el borde del firewall o en la red perimetral, considerando combinar los roles de acceso remoto y firewall.", True),
   ("Puede ir en la intranet junto al controlador de dominio o en la red perimetral, sin combinarlo nunca con el firewall.", False),
   ("Va exclusivamente en la red perimetral, porque en el borde del firewall no puede cumplir el rol de acceso remoto.", False),
   ("Puede ir en el borde del firewall o en la intranet, según la cantidad de usuarios internos y externos que lo usen.", False)],
  "Sólo es correcta la primera: p8, en «Ubicación Servidor VPN», pide considerar la combinación de los roles de servidor de acceso remoto y firewall y da dos posiciones, en el borde del firewall o en la red perimetral. La intranet no es una de ellas, y «sin combinarlo nunca» contradice la diapositiva. La de «exclusivamente» en la red perimetral está incompleta a propósito, porque le saca la posición del borde. Y la cantidad de usuarios es un requerimiento del negocio, no el criterio de ubicación."),

P(23, "m7-s11", "Red perimetral",
  "Una empresa audita sus servicios: tiene un controlador de dominio, un servidor DHCP, una CA, un servidor web público y un servidor VPN. ¿Cuál o cuáles de las siguientes ubicaciones coinciden con el diseño de red perimetral de la cátedra?",
  [("El servidor web y el servidor VPN en la red perimetral, porque atienden a usuarios que vienen de afuera.", True),
   ("El controlador de dominio, el DHCP y la CA en la intranet, detrás del firewall que la separa de la perimetral.", True),
   ("Todos los servicios en la red perimetral, para que un único firewall externo los proteja a todos por igual.", False),
   ("El controlador de dominio en la red perimetral, para que pueda autenticar directamente a los usuarios de la VPN.", False)],
  "Son correctas dos, que salen del diagrama de p15: Web1 y VPN están en la perimeter network, y DC, DHCP1, CA y Database en la intranet, con un firewall entre las dos zonas y otro del lado externo. Poner todo en la perimetral elimina la separación que la red perimetral busca, y el diagrama tiene dos firewalls, no uno. Llevar el controlador de dominio a la perimetral también contradice el diagrama: los servicios de infraestructura se quedan en la intranet aunque la VPN autentique contra ellos."),

P(24, "m7-s12", "Diseño de firewall",
  "Una empresa publica un servidor web y quiere que, si ese servidor es comprometido, el atacante todavía tenga que atravesar un segundo firewall para llegar a la LAN. ¿Qué diseño o diseños de firewall de la cátedra responden a esa necesidad?",
  [("Muralla Doble: dos firewalls en serie, con el servidor web entre ambos y la LAN detrás del segundo.", True),
   ("Muralla: un solo firewall entre internet y la red, con el servidor web y la LAN en el mismo segmento.", False),
   ("Muralla Multiadaptador: un solo firewall con una conexión al servidor web y otra conexión a la LAN.", False),
   ("Muralla Doble con la LAN entre los dos firewalls y el servidor web detrás del segundo de ellos.", False)],
  "Sólo responde la Muralla Doble tal como la dibuja p16: dos firewalls en serie, el servidor web entre ambos y la LAN detrás del segundo. La Muralla simple tiene un solo firewall y deja el servidor web en el mismo segmento que la LAN. La Multiadaptador separa con placas distintas, pero es un único firewall, así que no hay un segundo. La última es una Muralla Doble con las posiciones invertidas: el servidor publicado quedaría más protegido que la LAN, al revés de lo que pide el caso."),

P(25, "m7-s13", "Opciones de extranet",
  "Una empresa quiere darles acceso a socios y a empleados que están afuera, exponiendo sólo lo necesario. ¿Cuál o cuáles de las siguientes descripciones de opciones de extranet son correctas?",
  [("VPN: comunicación encriptada sobre internet.", True),
   ("Gateway RDP: acceso remoto seguro para una aplicación.", True),
   ("Autenticación segura: autenticación con Active Directory para aplicaciones web.", True),
   ("RPC sobre HTTP: acceso remoto seguro para una aplicación de escritorio.", False),
   ("Servidor Web Seguro: comunicación encriptada sobre internet para todas las aplicaciones.", False)],
  "Son correctas tres, que coinciden con la tabla de p17: la VPN es comunicación encriptada sobre internet, el Gateway RDP es acceso remoto seguro para una aplicación, y la implementación de autenticación segura usa Active Directory para aplicaciones basadas en la web. La de RPC sobre HTTP le pone la descripción del Gateway RDP: en la cátedra es comunicación remota encapsulada en HTTP para aplicaciones. La del Servidor Web Seguro le pone la de la VPN: en la cátedra es acceso autenticado a un servidor web."),

P(26, "m7-s15", "Pasos de configuración de DirectAccess",
  "Un administrador va a configurar un servidor DirectAccess desde cero. ¿Cuál de las siguientes secuencias describe correctamente los pasos de la cátedra?",
  [("Controlador de dominio y DNS, PKI, servidor DirectAccess y, por último, los clientes, probando desde internet y desde la intranet.", True),
   ("Servidor DirectAccess, controlador de dominio y DNS, PKI y, por último, los clientes, probando desde internet y desde la intranet.", False),
   ("Controlador de dominio y DNS, servidor DirectAccess, PKI y, por último, los clientes, probando el acceso solamente desde internet.", False),
   ("PKI, controlador de dominio y DNS, clientes DirectAccess y, por último, el servidor, probando el acceso solamente desde la intranet.", False)],
  "La correcta es la secuencia de p21: primero el controlador de dominio y el servidor DNS, después la infraestructura PKI, después el servidor DirectAccess, y por último los clientes, probando el acceso desde internet y desde la intranet. La que empieza por el servidor DirectAccess invierte el orden, porque el servidor necesita el DC y el DNS ya funcionando. La que pone la PKI después del servidor cambia el orden y además recorta la prueba a internet. La última desordena todo y deja sólo la prueba desde la intranet."),

P(27, "m7-s15", "Infraestructura de DirectAccess",
  "¿Qué componente o componentes forman parte de la infraestructura de DirectAccess según la cátedra?",
  [("Directivas de grupo (GPO) para configurar DirectAccess en los equipos.", True),
   ("Tecnología de transición IPv6, con ICMPv4 e ICMPv6 request permitidos en el firewall.", True),
   ("Un servidor DNS configurado sobre cualquier versión de Windows Server, incluso la 2003.", False),
   ("Un servidor VPN con PPTP, que DirectAccess necesita para poder establecer la conexión.", False)],
  "Son correctas dos, de la lista de p20: las directivas de grupo para configurar DirectAccess y la tecnología de transición IPv6 con ICMPv4 e ICMPv6 request permitidos a través del firewall. La del DNS es falsa porque la diapositiva lo pide sobre Windows Server 2012 o Windows Server 2008 R2, no sobre cualquier versión. Y la del servidor VPN con PPTP es falsa: p20 no lo incluye, y el profesor, cuando le preguntaron si DirectAccess necesita de VPN, respondió «absolutamente no»."),

P(28, "m7-s1", "Requerimientos para RAS",
  "Antes de implementar RAS, un administrador releva cómo y qué tipo de trabajo hacen los vendedores sobre la conexión remota. ¿Qué tipo o tipos de requerimiento está relevando?",
  [("Requerimientos de los usuarios, que piden conocer cómo y qué tipo de trabajo hacen sobre la conexión remota.", True),
   ("Requerimientos del negocio, que piden conocer cómo y qué tipo de trabajo hacen los usuarios que se conectan.", False),
   ("Requerimientos de seguridad, que piden conocer el trabajo de los usuarios y las áreas con acceso restringido.", False),
   ("Hardware de la estrategia de implementación, que pide verificar que los clientes tengan el equipo apropiado.", False)],
  "Sólo son requerimientos de los usuarios: p3 dice que piden «conocer cómo y qué tipo de trabajo llevan a cabo los usuarios de la empresa sobre la conexión remota». Los del negocio piden conocer la cantidad de usuarios internos y externos y de grupos, no el tipo de trabajo. Los de seguridad piden conocer los requerimientos de encriptación y las áreas con acceso restringido, sin el trabajo de los usuarios. Y verificar el hardware de los clientes es una consideración de hardware de p8, que no es un requerimiento de p3."),

P(29, "m7-s14", "Diseño y componentes de DirectAccess",
  "Un equipo de infraestructura diseña una solución DirectAccess. ¿Cuál o cuáles de las siguientes afirmaciones son correctas según el material de la cátedra?",
  [("La conexión entre los clientes externos y el DirectAccess Server está dibujada como IPv6/IPSEC.", True),
   ("NRPT / CONSEC aparece del lado de los clientes externos, no en el DirectAccess Server.", True),
   ("Uno de los pasos de diseño es dimensionar el servidor DirectAccess para la infraestructura de red.", True),
   ("DirectAccess es uno de los cuatro protocolos de tunelización VPN que soporta Windows Server 2012.", False)],
  "Son correctas tres. En el diagrama de p18 el enlace entre los clientes externos y el DirectAccess Server es IPv6/IPSEC, y NRPT / CONSEC está dibujado en el cliente externo. En p19, dimensionar el servidor DirectAccess para la infraestructura de red es el tercero de los cuatro pasos de diseño. Es falsa la de los protocolos de tunelización: los cuatro de p5 son PPTP, L2TP/IPsec, SSTP e IKEv2, y DirectAccess es un método de acceso remoto distinto de la VPN en la tabla de p4."),

P(30, "m7-sp", "Funciones RADIUS en una red cableada e inalámbrica",
  "Una empresa quiere que sus empleados se conecten a la red Wi-Fi y a los switches de acceso con sus credenciales, y que quede registro de cada conexión. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
  [("El servidor RADIUS centraliza la autenticación de las conexiones inalámbricas y de los switches de acceso.", True),
   ("El registro de las conexiones corresponde a las estadísticas (accounting) que administra el servidor RADIUS.", True),
   ("El servidor RADIUS asigna además las direcciones IP a todos los equipos de la red, incluidos los de la Wi-Fi.", False),
   ("El servidor RADIUS es la única herramienta que permite autenticar a los usuarios del dominio en la red.", False)],
  "Son correctas dos: p10 dice que el servidor RADIUS administra en forma centralizada la autenticación, la autorización y las estadísticas de conexiones inalámbricas y de switches de acceso, y el registro de cada conexión son esas estadísticas. La de las direcciones IP a todos los equipos es la opción que el profesor descartó en el parcial («Mentira, porque a todos los equipos de la red»): eso es DHCP. Y lo de «la única herramienta» es un absoluto: los usuarios del dominio se autentican contra Active Directory también sin RADIUS."),
]

# ---------------------------------------------------------------- C. agregados menores
GLOSARIO = [
    {"termino": "Accounting (estadísticas RADIUS)", "seccion": "m7-sp",
     "def": "Registro de las conexiones que lleva el servidor RADIUS: cuánto tiempo estuvo conectado cada usuario y qué tráfico generó. Es la tercera tarea de p10 («estadísticas») y lo que el TP7 configura con «Configure Accounting»."},
    {"termino": "RADIUS como pasarela", "seccion": "m7-sp",
     "def": "Cómo lo explica el profesor: el RADIUS no tiene base de datos propia («Nunca»). Recibe los pedidos de los switches, Access Point y servidores VPN y los redirecciona a la base de directorio configurada (Active Directory, Linux, Oracle, IBM, Apple, mainframe)."},
    {"termino": "Granja de servidores RADIUS", "seccion": "m7-sp",
     "def": "Conjunto de servidores RADIUS que atienden los mismos requerimientos. Según el profesor, cuál responde «depende de la configuración de la granja»: el menos ocupado o por Round Robin. En el material: Grupo de Servidores RADIUS (p13, p14)."},
    {"termino": "Round Robin", "seccion": "m7-sp",
     "def": "Algoritmo de reparto por turno: cada solicitud nueva va al siguiente servidor de la lista. El profesor lo nombró como una de las formas en que una granja de servidores RADIUS reparte las solicitudes."},
    {"termino": "VPN sitio a sitio", "seccion": "m7-sp",
     "def": "VPN que une dos redes (por ejemplo, casa central y sucursal) en lugar de un equipo remoto. Según el profesor se puede armar con un Windows Server detrás del router de cada sitio, transparente para la Telco y sin pagarle, o contratarla a la Telco."},
    {"termino": "Túnel IPsec (en DirectAccess)", "seccion": "m7-sp",
     "def": "Para el profesor, lo que cifra el tráfico de DirectAccess: «no depende del DirectAccess [...] tenés que armar un túnel IPsec o cualquier otro tipo de encriptación». En el diagrama de p18 el enlace cliente–servidor es IPv6/IPSEC."},
    {"termino": "Cuentas comodín (acceso de terceros)", "seccion": "m7-sp",
     "def": "Cuentas genéricas que se les dan a empresas con convenio, proveedores o clientes para entrar vía HTTPS o HTTP. Así se controla más el tráfico y sólo quedan abiertos los puertos 80 y 443."},
]

AUDITORIA = [
    {"tema": "Parcial 1: pregunta 3, funciones principales de un servidor RADIUS", "seccion": "m7-sp", "estado": "cubierto"},
    {"tema": "Parcial 1: pregunta 1 (fragmento), caso con servidor RADIUS externo y opción «debe evitar conectarse»", "seccion": "m7-sp", "estado": "cubierto"},
    {"tema": "Consulta: proxy RADIUS hacia una granja de servidores (menos ocupado o Round Robin)", "seccion": "m7-sp", "estado": "cubierto"},
    {"tema": "Consulta: DirectAccess transparente, sin VPN, cifrado con túnel IPsec", "seccion": "m7-sp", "estado": "cubierto"},
    {"tema": "Consulta: acceso de terceros por HTTP/HTTPS con puertos 80 y 443", "seccion": "m7-sp", "estado": "cubierto"},
    {"tema": "Consulta: VPN sitio a sitio con dos Windows Server vs VPN contratada a la Telco", "seccion": "m7-sp", "estado": "cubierto"},
]

FID_FUENTES = (" Sección m7-sp y preguntas m7-r01 a m7-r30 (recuperatorio): transcripciones de las dos consultas de diciembre de 2026, "
               "la corrección del Primer Parcial pregunta por pregunta (preguntas 3 y 1 de este módulo) y la consulta general (proxy RADIUS y granja, "
               "DirectAccess y VPN, acceso de terceros por HTTPS, VPN sitio a sitio).")
FID_AGREGADO = (" En m7-sp: la reconstrucción de las opciones no transcriptas de la pregunta 3 y del caso de la pregunta 1 del parcial (marcadas como reconstrucción); "
                "las cajas de contradicciones entre el profesor y lo técnico (base de datos propia de RADIUS, RADIUS en la frontera, elección del servidor en la granja con prioridad y peso de NPS, "
                "cifrado de DirectAccess); el atributo Framed-IP-Address; la aclaración de que la VPN sitio a sitio no está en las diapositivas ni en el TP7 y de que «no pagar nada» se refiere al servicio de la Telco.")
INTRO_ADD = "<p>Para el recuperatorio empezá por la sección «Lo que dijo el profe en las consultas»: está la pregunta de RADIUS del Primer Parcial corregida por el profesor.</p>"


def main():
    base = cargar(BASE)
    u = copy.deepcopy(base)
    assert not any(s["id"] == "m7-sp" for s in u["secciones"])
    u["secciones"].insert(0, SP)
    assert len(Q) == 30
    u["quiz"].extend(Q)
    terms = {g["termino"].lower() for g in u["glosario"]}
    for g in GLOSARIO:
        assert g["termino"].lower() not in terms, g["termino"]
        u["glosario"].append(g)
    u["auditoria"].extend(AUDITORIA)
    u["fidelidad"]["fuentes"] += FID_FUENTES
    u["fidelidad"]["agregado"] += FID_AGREGADO
    u["intro"] += INTRO_ADD

    # comprobación: lo viejo sigue intacto
    nuevos = {s["id"]: s for s in u["secciones"]}
    for s in base["secciones"]:
        assert nuevos[s["id"]] == s, s["id"]
    assert u["quiz"][:40] == base["quiz"]
    assert u["glosario"][:len(base["glosario"])] == base["glosario"]
    assert u["auditoria"][:len(base["auditoria"])] == base["auditoria"]
    assert u["desarrollo"] == base["desarrollo"]
    assert u["intro"].startswith(base["intro"])
    for k in ("fuentes", "agregado"):
        assert u["fidelidad"][k].startswith(base["fidelidad"][k])
    for k in base:
        if k not in ("secciones", "quiz", "glosario", "auditoria", "fidelidad", "intro"):
            assert u[k] == base[k], k

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        f.write("ASO.addUnit(" + json.dumps(u, ensure_ascii=False, indent=1) + ");\n")

    # métricas propias de las 30 nuevas
    from collections import Counter
    import statistics
    cnt = Counter(sum(o["v"] for o in q["opciones"]) for q in Q)
    larga = sum(max(q["opciones"], key=lambda o: len(o["t"]))["v"] for q in Q)
    esp = 100 * statistics.mean(sum(o["v"] for o in q["opciones"]) / len(q["opciones"]) for q in Q)
    lc = [len(o["t"]) for q in Q for o in q["opciones"] if o["v"]]
    li = [len(o["t"]) for q in Q for o in q["opciones"] if not o["v"]]
    print("reparto correctas:", dict(sorted(cnt.items())))
    print(f"nuevas: más larga correcta {100*larga/30:.0f}% (esperado {esp:.0f}%), ratio {statistics.mean(lc)/statistics.mean(li):.2f}")
    print("explicación mínima:", min(len(q["explicacion"]) for q in Q))
    for q in Q:
        ops = q["opciones"]
        m = max(ops, key=lambda o: len(o["t"]))
        print(q["id"], sum(o["v"] for o in ops), "larga=" + ("C" if m["v"] else "i"),
              [len(o["t"]) * (1 if o["v"] else -1) for o in ops])
    print("escrito", OUT)


if __name__ == "__main__":
    main()
