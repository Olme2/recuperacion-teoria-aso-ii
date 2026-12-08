ASO.addUnit({
 "id": 7,
 "titulo": "Servicios de acceso a la red",
 "corto": "Acceso remoto",
 "fuente": "aaso_mod_7_2026.pdf (22 diapositivas)",
 "peso": 1,
 "intro": "<p>La unidad resuelve cómo dejar entrar desde afuera a usuarios autorizados sin exponer la red interna. Cubre los métodos de acceso remoto (VPN, tunelización HTTPS y DirectAccess), la autenticación centralizada con RADIUS en NPS y el diseño del borde de la red (red perimetral, firewall y extranet). En los cinco exámenes analizados nunca se tomó, pero este parcial «toma todo», así que va completa. Lo más probable es que pregunten servidor vs proxy RADIUS, clientes RADIUS, cuándo hace falta un proxy, políticas de solicitud de conexión, los 4 protocolos de tunelización y DirectAccess. La unidad tiene 22 diapositivas, y 14 de ellas tienen el contenido sólo en imagen: acá están todas transcriptas.</p><p>Para el recuperatorio empezá por la sección «Lo que dijo el profe en las consultas»: está la pregunta de RADIUS del Primer Parcial corregida por el profesor.</p>",
 "secciones": [
  {
   "id": "m7-sp",
   "titulo": "Lo que dijo el profe en las consultas",
   "estrellas": 3,
   "pags": "consultas dic. 2026",
   "html": "<p>El recuperatorio va a ser, según el profesor, «muy, muy parecido a lo que fue el primer parcial, corto». De este módulo el Primer Parcial tomó una pregunta entera (la 3, funciones de un servidor RADIUS) y el final de otra (la 1, un caso con un servidor RADIUS externo). En la consulta general hubo además preguntas sobre el proxy RADIUS hacia una granja de servidores, DirectAccess, el acceso de terceros y la VPN sitio a sitio. Acá está todo, con las frases del profesor entre comillas.</p><h4>Parcial 1, pregunta 3: funciones de un servidor RADIUS</h4><p>Enunciado: «¿Cuál o cuáles son las funciones principales de un servidor RADIUS en una infraestructura de acceso a la red?»</p><div class=\"tbl\"><table><thead><tr><th>Opción</th><th>¿Correcta?</th><th>Por qué, según el profesor</th></tr></thead><tbody><tr><td>«Asignar direcciones IP dinámicas a todos los equipos de la red, incluidos los que se conectan a través de Access Point.»</td><td><b>No</b></td><td>«Mentira, porque a todos los equipos de la red...». Asignar IP a toda la red es la tarea del DHCP (M4), y el «a todos» es un absoluto.</td></tr><tr><td>«Autenticar en su base de datos a los usuarios que se conectan a través de switches o routers que soportan RADIUS, permitiéndoles transferir y recibir datos luego de autenticarse.»</td><td><b>No</b></td><td>«Bueno, un servidor RADIUS no tiene una base de datos. Nunca.» Todo lo demás de la opción suena bien: lo que la hunde es «en su base de datos».</td></tr><tr><td>Las opciones restantes no quedaron transcriptas. <i>Reconstrucción:</i> la que describía administrar en forma centralizada la autenticación, la autorización y las estadísticas.</td><td><b>Sí</b></td><td>«la función principal del RADIUS es administrar centralizadamente la autenticación, es verdad», «los dejo pasar o no los dejo pasar, que es la autorización», «lleva todas las estadísticas».</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>«Bueno, un servidor RADIUS no tiene una base de datos. Nunca.»</p><p>«Entonces, ¿qué es lo que hace siempre el RADIUS? El RADIUS es una pasarela.»</p><p>«Porque la función principal del RADIUS es administrar centralizadamente la autenticación, es verdad. Todos vengan a mí y yo voy y pregunto si pueden pasar. Es el portero del pub, del bar temático, digamos. Vengan todos a mí y pregúntenme. Yo voy, entro, y los dejo pasar o no los dejo pasar, que es la autorización. Y además, que eso vale pero un montón, lleva todas las estadísticas.»</p></div><p>Cómo lo explicó en la corrección:</p><ul><li><b>La base es de un directorio, no del RADIUS.</b> «la base de datos es o es Active Directory, o es alguna base de datos Linux, o alguna base de datos de Oracle, o alguna base de datos que puede ser de plataformas de IBM», el directorio de las plataformas Apple (no recordó el nombre) «y mainframe IBM también, o sea, una base de datos de directorios».</li><li><b>Pasarela.</b> A todos los equipos de acceso (switches, bocas de switch, Access Point), «si son administrables», se les configura la dirección IP del servidor RADIUS. Cuando alguien quiere conectarse, el Access Point le pasa al RADIUS el usuario y la contraseña, y el RADIUS «lo que hago es redireccionarlo a la base de datos que yo haya configurado», que en Microsoft «es la de Active Directory [...] que está en un controlador de dominio».</li><li><b>Ubicación.</b> «el servidor RADIUS no es bueno ponerlo junto con el Active Directory porque el servidor RADIUS generalmente está en la frontera», porque «también tengo que dar acceso de afuera si alguien quiero controlarlo con RADIUS».</li><li><b>Estadísticas, con un caso real.</b> A un empleado que presentó un certificado médico lo mandan a trabajar desde la casa, y la empresa quiere «ver cuántas horas estuvo conectado y realmente qué tráfico hay», «porque te podés conectar e irte a dormir y volver». «Bueno, para eso es el RADIUS.»</li></ul><p>Las tres funciones coinciden con la definición de p10: el servidor RADIUS «administra en forma centralizada tareas de autenticación, autorización, estadísticas de conexiones». Las estadísticas son lo que en inglés se llama <i>accounting</i>, y es lo que el TP7 configura con «Configure Accounting».</p><div class=\"agregado\"><b>Contradicción: ¿el servidor RADIUS tiene base de datos?</b><p>Para el examen: no. «Un servidor RADIUS no tiene una base de datos. Nunca.» Una opción que diga que autentica «en su base de datos» o «con su propia base» es falsa.</p><p>Técnicamente: hay implementaciones de RADIUS (por ejemplo FreeRADIUS) que pueden guardar usuarios en un archivo o base propia. En NPS, la p14 dice que la autenticación local usa «la base de datos de cuentas local o Active Directory»: la base local es la de cuentas del Windows Server donde corre el NPS, no una base del RADIUS, así que no choca con lo que dijo el profesor.</p></div><div class=\"agregado\"><b>Contradicción: ¿RADIUS en la frontera o junto al Active Directory?</b><p>Para el examen: el profesor recomienda no ponerlo junto con el Active Directory, porque «generalmente está en la frontera».</p><p>Técnicamente: en el diseño habitual de Microsoft el NPS que autentica contra AD suele estar en la red interna (muchas veces en un controlador de dominio, que es lo que hace el propio TP7), y lo que va en el borde o en la red perimetral es el cliente RADIUS (el servidor VPN, p8 y p15) o un proxy RADIUS. Por eso este punto no se pregunta en el quiz.</p></div><div class=\"agregado\"><b>Agregado</b><p>Un servidor RADIUS puede devolverle a una conexión puntual la dirección IP que le corresponde (atributo <i>Framed-IP-Address</i>), pero eso no es asignar IP dinámicas a todos los equipos de la red como un DHCP. La opción del parcial es falsa igual.</p></div><h4>Parcial 1, pregunta 1 (fragmento): un caso que pide un RADIUS externo</h4><p>De esta pregunta la grabación sólo tiene el final, porque empezó con el profesor ya corrigiéndola. Lo que se escucha: el caso pedía conexiones a un servidor RADIUS externo, y una opción decía «...localmente» y «debe evitar conectarse a un servidor RADIUS externo».</p><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>«Es una pregunta donde, aunque vos no sepás nada, con el hecho que dice “debe evitar conectarse a un servidor RADIUS externo” [...]. Primero me está diciendo que quiere conexiones a un servidor RADIUS externo, ahora me dice que no.» «Esa no va.»</p></div><p>La lección sirve para cualquier pregunta: si una opción contradice algo que el enunciado pide, es falsa aunque no sepas el tema. Leé el caso, subrayá lo que pide y descartá lo que lo niega.</p><div class=\"agregado\"><b>Agregado (reconstrucción dudosa)</b><p>Ni el enunciado completo ni las otras opciones quedaron grabados. Por el vocabulario («localmente», «servidor RADIUS externo»), lo más probable es que el caso fuera el de p13: un NPS que tiene que redirigir solicitudes a otro autenticador RADIUS (o sea, trabajar como proxy, con una política creada para eso), y que la opción falsa describiera lo contrario, el NPS como servidor RADIUS local que autentica localmente. Es una reconstrucción, no el texto del parcial.</p></div><h4>Consulta: proxy RADIUS hacia una granja de servidores</h4><p>Un alumno preguntó: si las peticiones se dirigen a un grupo de servidores RADIUS, ¿cuál de ellos responde?</p><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>«En el caso de que vos envíes un RADIUS a una granja de servidores, depende de la configuración de la granja de servidores: puede ser al que esté menos ocupado o puede ejecutar un algoritmo de Round Robin al que le toque.»</p></div><p>Encaja con tres diapositivas: p11 (el proxy RADIUS es requerido cuando «necesita balance de carga entre múltiples RADIUS Server»), p13 (Grupo de Servidores RADIUS: «uno o más servidores RADIUS manejan los requerimientos de conexión. Se necesita crear una política») y p14 (Grupos de Servidores RADIUS: «se usa cuando más de un RADIUS server puede manejar los requerimientos de conexión»). En el diálogo el profesor al principio no entendió «proxy RADIUS» y respondió hablando de «enviar un RADIUS» a la granja: la idea es la misma.</p><div class=\"agregado\"><b>Contradicción: ¿cómo elige la granja?</b><p>Para el examen: depende de la configuración de la granja, que puede mandar la solicitud «al que esté menos ocupado» o repartirla por Round Robin.</p><p>Técnicamente: en NPS, cada servidor de un grupo de servidores RADIUS remotos tiene una prioridad y un peso. Se usan los de mejor prioridad que respondan y, entre ellos, la carga se reparte según el peso. NPS no mide cuál está «menos ocupado». En el quiz sólo se toma lo que vale en los dos casos: lo decide la configuración de la granja.</p></div><h4>Consulta: DirectAccess, VPN y cifrado</h4><p>Lo que dijo el profesor, condensado:</p><ul><li>«DirectAccess es una funcionalidad que tiene la plataforma, con la cual luego de hacer las configuraciones correspondientes vos podés, por ejemplo a través de internet, acceder por el protocolo de DirectAccess directamente a un recurso compartido de cualquier servidor en el dominio.»</li><li>«Esa es la función principal: que te sea transparente a vos.» Con una laptop bien configurada, en un lugar remoto «lo único que vos tenés que tener es conectividad a internet»: te logueás con tu usuario del dominio y ves los accesos «como si hubiesen sido accesos cuando vos estás conectado en la red local». «Es transparente al usuario.»</li><li>La VPN es otra cosa: «generalmente ponen un servidor VPN en la organización [...] y te permiten que vos le pegues a ese servidor VPN para que lo que trafiqués ahí vaya encriptado».</li><li>La idea es que «todo aquel que sea miembro de la organización pueda acceder a DirectAccess».</li></ul><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>«La respuesta es: sí viaja encriptado, primero tenés que... pero no depende del DirectAccess, a eso quiero llegar, tenés que armar un túnel IPsec o cualquier otro tipo de encriptación; eso va por un lado a tu pregunta. Y tu segunda pregunta, si DirectAccess necesita de VPN: absolutamente no.»</p></div><p>Esto confirma algo que el resumen de m7-s14 tenía como agregado: DirectAccess conecta sin que el usuario inicie nada. Ahora lo dijo el profesor («transparente al usuario»).</p><div class=\"agregado\"><b>Contradicción: ¿quién cifra el tráfico de DirectAccess?</b><p>Para el examen: DirectAccess no necesita VPN («absolutamente no»), y el cifrado «no depende del DirectAccess»: hay que armar un túnel IPsec u otra encriptación.</p><p>Técnicamente: los túneles IPsec son parte de la propia solución DirectAccess. Los configura el asistente de DirectAccess, y el diagrama de p18 dibuja la conexión cliente–servidor como «IPv6/IPSEC». En el quiz sólo se toma lo que no choca: que no necesita VPN, que es transparente y que el enlace es IPv6/IPSEC.</p></div><h4>Consulta: acceso de terceros por HTTP/HTTPS</h4><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>«Cuando yo tengo convenios con empresas amigas o quiero darle acceso a los proveedores o darle acceso a los clientes, por ahí me conviene utilizar algunas cuentas comodines y darle acceso vía HTTPS, digamos, o HTTP, porque yo puedo controlar más el tráfico y tengo que tener menos puertos abiertos; solo tengo que tener abierto el 80 y el 443, entonces en esos casos me conviene habilitar ese tipo de acceso.»</p></div><p>Resumen: DirectAccess es para los miembros de la organización; para terceros (empresas con convenio, proveedores, clientes), cuentas comodín y acceso por HTTPS o HTTP, con sólo los puertos 80 y 443 abiertos. Se conecta con la «tunelización por HTTPS» de p4 (usa las reglas de firewall existentes) y con el «Servidor Web Seguro» de las opciones de extranet de p17.</p><h4>Consulta: VPN sitio a sitio con dos Windows Server o VPN contratada a la Telco</h4><p>Un alumno preguntó qué diferencia hay entre unir una sucursal con la casa central con una conexión privada de la Telco y hacerlo con una VPN sitio a sitio. El profesor dio dos opciones:</p><div class=\"tbl\"><table><thead><tr><th></th><th>VPN sitio a sitio con Windows Server</th><th>VPN contratada a la Telco</th></tr></thead><tbody><tr><td>Cómo se arma</td><td>«un Windows Server detrás del router en la sucursal Tucumán, un Windows Server detrás del router en la sucursal Catamarca», con una conexión sitio a sitio VPN «transparente para la Telco»</td><td>«vos le podés contratar una conexión VPN a la Telco entre Tucumán y Catamarca»</td></tr><tr><td>Quién gobierna el enlace</td><td>«un enlace cifrado que va a estar gobernado por esos dos servidores»</td><td>La Telco: «ya ahí no actúan los Windows Server»</td></tr><tr><td>Costo</td><td>«Ahí no vas a pagar nada»</td><td>«le vas a tener que pagar a la Telco»</td></tr></tbody></table></div><div class=\"agregado\"><b>Agregado</b><p>La VPN sitio a sitio no está desarrollada en las diapositivas de M7, que tratan la VPN como método de acceso remoto (p4–p5), ni en el TP7, que arma una VPN de acceso remoto con PPTP. «No vas a pagar nada» quiere decir que no se le paga a la Telco un servicio de VPN: los accesos a internet de cada sitio se siguen pagando.</p></div><h4>Cómo arma las opciones el profesor, aplicado a este módulo</h4><p>No te dice cuántas son correctas («los exámenes de Microsoft son así»), y en el Primer Parcial la mayoría tenía una sola. Las preguntas son casos concretos, no hipótesis abiertas: «la idea en este tipo de evaluaciones es no entrar a divagar, es presentar casos concretos». Y lo que pregunta «es lo que yo me he cansado de decir en las clases». Los distractores que usó, con su versión en M7:</p><ul><li><b>Absolutos</b>: «a todos los equipos de la red» (RADIUS no da IP a toda la red), «nunca», «exclusivamente», «la única herramienta».</li><li><b>Atributo de otro concepto</b>: «autenticar en su base de datos» para RADIUS; «negocia el esquema» para MS-CHAP v2 (es de EAP); «reenvía» para el servidor RADIUS (es del proxy).</li><li><b>Contradicción con el caso</b>: el caso pide un RADIUS externo y la opción dice «debe evitar conectarse a un servidor RADIUS externo».</li><li><b>Componente equivocado</b>: la PC del usuario como cliente RADIUS; DirectAccess para unir dos sucursales; una VPN para un proveedor que sólo necesita una aplicación web.</li><li><b>Verdadero pero no responde</b>: un dato real del módulo que no es lo que el caso pide.</li><li><b>Incompleto o mal expresado a propósito</b>: le falta la mitad de la definición (por ejemplo, sólo una de las dos posiciones del servidor de acceso remoto).</li></ul>"
  },
  {
   "id": "m7-s1",
   "titulo": "Consideraciones para implementar RAS",
   "estrellas": 1,
   "pags": "p3",
   "html": "<p>Antes de montar un servidor de acceso remoto hay que saber <b>a quién</b> le vas a dar acceso, <b>para qué</b> lo va a usar y <b>con qué seguridad</b>. Si no lo relevás, lo dimensionás mal o abrís la red más de lo necesario. La cátedra ordena ese relevamiento en tres tipos de requerimientos.</p><div class=\"tbl\"><table><thead><tr><th>Requerimiento</th><th>Qué hay que conocer (textual, p3)</th></tr></thead><tbody><tr><td><b>Del Negocio</b></td><td>Conocer la cantidad de usuarios internos y externos, como así también grupos, que necesitan usar RAS</td></tr><tr><td><b>De los Usuarios</b></td><td>Conocer cómo y qué tipo de trabajo llevan a cabo los usuarios de la empresa sobre la conexión remota</td></tr><tr><td><b>De Seguridad</b></td><td>Conocer en profundidad los requerimientos de encriptación y las áreas de red que tendrán restricción de acceso</td></tr></tbody></table></div><p>Fijate en qué cae cada cosa: la <b>cantidad</b> (usuarios internos <i>y</i> externos, y también grupos) es del negocio; el <b>tipo de trabajo</b> es de los usuarios; <b>encriptación</b> y <b>áreas restringidas</b> van juntas en seguridad. Son tres tipos, no cuatro: el hardware no está acá, aparece en las estrategias de implementación (p8).</p><div class=\"ej\"><b>Ejemplo</b><p>NOA Sistemas quiere dar acceso remoto. Negocio: 15 vendedores externos y el grupo de Gerentes. Usuarios: los vendedores sólo cargan pedidos en una aplicación interna; los gerentes abren carpetas compartidas. Seguridad: la conexión tiene que ir encriptada, y la red de RRHH queda con acceso restringido.</p></div><div class=\"agregado\"><b>Agregado</b><p>La sigla RAS no se expande en la diapositiva. En la p8 se la usa como sinónimo de «Servidor de Acceso Remoto» (en inglés, <i>Remote Access Service/Server</i>).</p></div>"
  },
  {
   "id": "m7-s2",
   "titulo": "Métodos de acceso remoto",
   "estrellas": 1,
   "pags": "p4",
   "html": "<p>Hay más de una forma de llevar a un usuario de afuera hasta los recursos de adentro, y cada una tiene su costo. La cátedra compara <b>tres métodos</b> en una tabla de beneficios y consideraciones.</p><div class=\"tbl\"><table><thead><tr><th>Método</th><th>Beneficios</th><th>Consideraciones</th></tr></thead><tbody><tr><td><b>VPN</b></td><td>Provee suficiente seguridad · Puede ser usado en varios escenarios</td><td>Menos privacidad que la conexión dial-up</td></tr><tr><td><b>Tunneling protocols through HTTPS</b></td><td>Permite comunicación a través de firewall usando las reglas existentes</td><td>Las aplicaciones deben ser diseñadas para usar la tunelización HHPS [sic]</td></tr><tr><td><b>DirectAccess</b></td><td>Permite una conexión confiable entre la red interna y una computadora remota</td><td>Requiere considerables cambios en la infraestructura de la red</td></tr></tbody></table></div><p>Cómo leer la tabla:</p><ul><li><b>VPN</b>: es la opción «comodín» (sirve en varios escenarios y su seguridad es suficiente). Se la compara con el dial-up, que según la cátedra da <b>más</b> privacidad que la VPN. El dial-up no es un método de la tabla: aparece sólo como referencia.</li><li><b>Tunelización por HTTPS</b>: su ventaja es que <b>no obliga a tocar el firewall</b>, porque usa las reglas que ya existen. El costo lo pagan las <b>aplicaciones</b>, que tienen que estar diseñadas para esa tunelización.</li><li><b>DirectAccess</b>: da la conexión más integrada («confiable» entre la red interna y el equipo remoto), pero es el único método de la tabla que exige <b>cambios considerables en la infraestructura</b>. Se desarrolla en m7-s14 y m7-s15.</li></ul><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Los distractores salen de cruzar filas: ponerle a DirectAccess el beneficio de HTTPS («usa las reglas de firewall existentes») o a la VPN la consideración de DirectAccess («requiere cambios considerables»). Antes de decidir, fijate de qué fila sale cada frase.</p></div><div class=\"agregado\"><b>Agregado</b><p>«HHPS» es un error tipográfico de la diapositiva: es HTTPS, como dice el nombre del método en la misma fila. En la fila de DirectAccess la diapositiva dice «conexión c confiable», con una letra suelta.</p></div>"
  },
  {
   "id": "m7-s3",
   "titulo": "Protocolos de tunelización para VPN",
   "estrellas": 2,
   "pags": "p5 (+ p7)",
   "html": "<p>Una VPN viaja por Internet. El <b>protocolo de tunelización</b> es el que encapsula el tráfico privado dentro de ese medio público, y no todos los clientes soportan todos los protocolos. Por eso hay que elegir uno.</p><div class=\"def\"><b>Protocolos de tunelización en Windows Server 2012</b><p>Windows Server 2012 soporta 4 protocolos de tunelización: PPTP · L2TP/IPsec · SSTP · IKEv2. La selección del protocolo de tunelización adecuado está basada en consideraciones de seguridad y en el tipo del sistema operativo cliente que se quiere conectar al servidor.</p><span class=\"src\">M7 p5</span></div><h4>Criterio de selección</h4><p>Son <b>dos</b> criterios y van juntos: <b>(1) seguridad</b> y <b>(2) sistema operativo del cliente</b>. La cantidad de usuarios, el hardware o el proveedor no son criterios para elegir el protocolo: pertenecen a los requerimientos (p3) y a las estrategias de implementación (p8).</p><h4>Cada protocolo con su encriptación (cruce con p7)</h4><div class=\"tbl\"><table><thead><tr><th>Protocolo de tunelización (p5)</th><th>Encriptación que le asigna la cátedra (p7)</th><th>Detalle textual</th></tr></thead><tbody><tr><td><b>PPTP</b></td><td>MPPE</td><td>«usa algoritmos asimétricos RSA y RC4 para encriptar conexiones PPP y PPTP»</td></tr><tr><td><b>L2TP/IPsec</b></td><td>IPSec</td><td>«usado para encriptar conexiones L2TP»</td></tr><tr><td><b>SSTP</b></td><td>SSL</td><td>«usado para encriptar conexiones SSTP VPN. Necesita de un certificado instalado en el servidor»</td></tr><tr><td><b>IKEv2</b></td><td>El material no lo indica</td><td>Sólo figura en la lista de p5</td></tr></tbody></table></div><p>La regla para no mezclarlos: <b>PPTP→MPPE, L2TP→IPSec, SSTP→SSL</b>. De los cuatro, <b>SSTP</b> es el único al que la cátedra le pide un <b>certificado en el servidor</b>, porque esa exigencia es de SSL. Ojo también con las categorías: MPPE, IPSec y SSL son métodos de <b>encriptación</b>, y PAP, CHAP, MS-CHAP v2 y EAP son de <b>autenticación</b>. Ninguno de ellos es protocolo de tunelización.</p><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Lo previsible es un conteo («soporta 3 / 4 / 5 protocolos»), que te pongan un método de encriptación o de autenticación en la lista de protocolos de tunelización, o que te crucen la pareja protocolo–encriptación («SSTP se encripta con IPSec»). También te pueden cambiar el criterio de selección por otro de p3 o de p8.</p></div><div class=\"ej\"><b>Ejemplo</b><p>En el TP7 el cliente crea la conexión NOAVPN y en la pestaña «Security» elige <i>Type of VPN: Point to Point Protocol (PPTP)</i>. Según la tabla, ese túnel PPTP se encripta con MPPE.</p></div><div class=\"agregado\"><b>Agregado</b><p>Siglas expandidas (no están en el material): PPTP = Point-to-Point Tunneling Protocol; L2TP = Layer 2 Tunneling Protocol; SSTP = Secure Socket Tunneling Protocol; IKEv2 = Internet Key Exchange versión 2. Tené en cuenta que el TP7 escribe «Point to Point Protocol (PPTP)», que es el nombre de PPP y no el de PPTP. En el práctico elegí la opción que la consola muestra como PPTP.</p></div>"
  },
  {
   "id": "m7-s4",
   "titulo": "Autenticación y encriptación",
   "estrellas": 1,
   "pags": "p6–7",
   "html": "<p>Un túnel sin una autenticación fuerte deja entrar a cualquiera, y un túnel sin encriptación deja leer todo lo que pasa por él. El problema es elegir, entre lo que la red soporta, la combinación más segura.</p><div class=\"def\"><b>Criterio general</b><p>Cuando se selecciona los métodos de autenticación y encriptación, se debe elegir el conjunto de métodos más seguro y fuerte que pueda ser soportado por la red que se quiere conectar.</p><span class=\"src\">M7 p6</span></div><div class=\"def\"><b>Autenticación</b><p>Los métodos de autenticación basados en contraseñas no son los más \"fuertes\" y en determinados escenarios no son recomendados.</p><span class=\"src\">M7 p6</span></div><div class=\"def\"><b>Encriptación</b><p>El tipo de encriptación que se debe elegir para proteger los datos mientras están viajando a través de la red depende en gran medida del tipo de conexión que va a usar.</p><span class=\"src\">M7 p6</span></div><h4>Métodos de autenticación (p7)</h4><div class=\"tbl\"><table><thead><tr><th>Método</th><th>Descripción textual</th><th>Lo que hay que retener</th></tr></thead><tbody><tr><td><b>PAP</b> (Password Authetication Protocol [sic])</td><td>ampliamente soportado, usado [sic] contraseñas en texto plano. Poco seguro.</td><td>Texto plano: es el más débil</td></tr><tr><td><b>CHAP</b> (Challenge Handshake Authentication Protocol)</td><td>es un protocolo de autenticación desafío-respuesta, más seguro que PAP, que usado [sic] por distintos vendedores de la industria.</td><td>Desafío-respuesta, multivendedor</td></tr><tr><td><b>MS-CHAP v2</b></td><td>es un proceso de autenticación mutua de una vía entre el servidor y el cliente</td><td>Mutua: se verifican servidor y cliente. Es el que usa el TP7</td></tr><tr><td><b>EAP</b> (Extensible Access Protocol)</td><td>fuerte esquema de autenticación, por el cual un cliente y un servidor negocian un esquema de autenticación</td><td>Fuerte, y se negocia el esquema</td></tr></tbody></table></div><h4>Métodos de encriptación (p7)</h4><div class=\"tbl\"><table><thead><tr><th>Método</th><th>Descripción textual</th><th>Encripta</th></tr></thead><tbody><tr><td><b>MPPE</b> (Microsoft Point to Point Encryptation [sic])</td><td>usa algoritmos asimétricos RSA y RC4 para encriptar conexiones PPP y PPTP</td><td>PPP y PPTP</td></tr><tr><td><b>IPSec</b> (IP Security)</td><td>usado para encriptar conexiones L2TP</td><td>L2TP</td></tr><tr><td><b>SSL</b> (Secure Socket Layer)</td><td>usado para encriptar conexiones SSTP VPN. Necesita de un certificado instalado en el servidor.</td><td>SSTP (con certificado en el servidor)</td></tr></tbody></table></div><p>Si leés p6 y p7 juntas, la escala de fortaleza de la autenticación queda así: PAP (texto plano, poco seguro) &lt; CHAP (desafío-respuesta, más seguro que PAP) … EAP (el «fuerte esquema»). Todos los métodos basados en contraseñas quedan por debajo, y eso es lo que dice p6.</p><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Esperá los cruces de atributos: «MS-CHAP v2 negocia el esquema» (eso es de EAP), «CHAP usa texto plano» (eso es de PAP), «MPPE encripta L2TP» (eso es IPSec). En p6 también te pueden invertir la polaridad: «los métodos basados en contraseñas son los más fuertes».</p></div><div class=\"agregado\"><b>Agregado</b><p>Correcciones a la diapositiva: el término correcto es <i>Authentication</i> (la p7 escribe «Authetication») y <i>Encryption</i> (escribe «Encryptation»). En el estándar, la sigla EAP significa <i>Extensible Authentication Protocol</i>; la cátedra escribe «Extensible Access Protocol», y en el examen conviene citar la forma de la cátedra. «Autenticación mutua de una vía» es contradictorio, porque mutua quiere decir que cada extremo verifica al otro. Quedate con «autenticación mutua entre el servidor y el cliente». RC4 es un cifrado simétrico: la palabra «asimétricos» de la diapositiva sólo le corresponde a RSA.</p></div>"
  },
  {
   "id": "m7-s5",
   "titulo": "Estrategias de implementación de un servidor RAS",
   "estrellas": 1,
   "pags": "p8",
   "html": "<p>Con los requerimientos relevados (p3), falta decidir cómo se implementa el servidor: qué hardware, dónde va en la red y cómo se administra a los usuarios. La cátedra lo presenta como tres consideraciones.</p><div class=\"tbl\"><table><thead><tr><th>Consideración</th><th>Descripción (textual, p8)</th></tr></thead><tbody><tr><td><b>Hardware</b></td><td>Determinar la capacidad requerida · Seleccionar el proveedor de servicio adecuado · Verificar que los clientes tengan en [sic] hardware apropiado · Seleccionar la tecnología del Servidor de Acceso Remoto</td></tr><tr><td><b>Ubicación Servidor VPN</b></td><td>Considerar la combinación de los roles de Servidor de Acceso Remoto y Firewall · Determinar la posición de Servidor de Acceso Remoto: 1. En el borde del firewall; 2. En la red perimetral</td></tr><tr><td><b>Usuario</b></td><td>Considerar si los usuarios necesitan configuraciones para múltiples ubicaciones · Asegurar que sólo los usuarios autorizados pueden iniciar la conexión · Considerar el esfuerzo administrativo que representa mantener múltiples conexiones · Determinar cómo se distribuirán las distintas configuraciones de clientes</td></tr></tbody></table></div><p>Hay ítems que suenan a otra fila. «Verificar que los <b>clientes</b> tengan hardware apropiado» parece de usuario, pero es de <b>hardware</b>. «Seleccionar la <b>tecnología</b> del servidor» también es de hardware. La <b>ubicación</b> tiene exactamente <b>dos</b> posiciones: en el borde del firewall o en la red perimetral. La intranet no es una de ellas.</p><div class=\"ej\"><b>Ejemplo</b><p>En el TP7 el servidor de acceso remoto es el router del TP4, que se reconfigura como VPN Server. La segunda placa de red queda como interfaz pública, con «Enable security on the selected interface by setting up static packet filters». Ese servidor está en el borde de la red y además filtra paquetes, que es lo que la p8 llama combinar los roles de servidor de acceso remoto y firewall.</p></div><p>La segunda posición, «en la red perimetral», es la que se dibuja en el diagrama de p15 (el servidor VPN dentro de la red perimetral; ver m7-s11).</p>"
  },
  {
   "id": "m7-s6",
   "titulo": "Políticas de Acceso a la Red (NAP): evaluación de un intento de conexión",
   "estrellas": 1,
   "pags": "p9",
   "html": "<p>Cuando llega un intento de conexión, el servidor tiene que decidir si lo acepta o lo rechaza, y en ese momento pueden chocar el permiso de la cuenta y el de la política. El diagrama de p9 fija el orden en que se evalúan.</p><h4>Transcripción del diagrama (p9, en inglés en el original)</h4><ol><li><b>START</b> → <i>Are there policies to process?</i> Si <b>No</b> → <b>Reject connection attempt</b>.</li><li>Si hay → <i>Does connection attempt match policy conditions?</i> Si <b>No</b> → <b>Go to next policy</b> (vuelve al paso 1).</li><li>Si coincide → <i>Is the remote access permission for the user account set to <b>Deny Access</b>?</i> Si <b>Yes</b> → <b>Reject</b>.</li><li>Si no → <i>Is the remote access permission for the user account set to <b>Allow Access</b>?</i><ul><li>Si <b>Yes</b> → pasa directo al paso 5.</li><li>Si <b>No</b> → <i>Is the remote access permission on the policy set to <b>Deny remote access permission</b>?</i> Si <b>Yes</b> → <b>Reject</b>; si <b>No</b> → paso 5.</li></ul></li><li><i>Does the connection attempt match the user object and profile settings?</i> Si <b>Yes</b> → <b>Accept connection attempt</b>; si <b>No</b> → <b>Reject</b>.</li></ol><h4>Las cuatro reglas que salen del diagrama</h4><ul><li>Las políticas se recorren <b>en orden</b>, y sólo se pasa a la siguiente si <b>no coinciden las condiciones</b>. Cuando una coincide, la decisión se toma con esa (en el diagrama no hay vuelta atrás desde abajo).</li><li>Si no queda ninguna política por procesar, el intento se <b>rechaza</b>.</li><li>El permiso de la <b>cuenta de usuario</b> se mira antes que el de la política: con <b>Deny Access</b> se rechaza aunque la política coincida, y con <b>Allow Access</b> el permiso de la política no se consulta.</li><li>Aun con el permiso concedido, al final la conexión tiene que coincidir con la configuración del <b>objeto usuario y del perfil</b>. Si no coincide, se rechaza.</li></ul><div class=\"ej\"><b>Ejemplo</b><p>En el TP7 se deshabilitan las dos Network Policies existentes y se crea «NOA VPN Policy» con la condición <i>NAS Port Type = Virtual (VPN)</i>. Una conexión VPN coincide con esa condición. Si la cuenta del usuario tuviera Deny Access, el intento se rechazaría igual. Si una conexión no fuera VPN, no coincidiría con ninguna política habilitada, y como no quedan políticas por procesar, se rechazaría.</p></div><div class=\"agregado\"><b>Agregado</b><p>En la documentación de Microsoft, la sigla NAP corresponde a <i>Network Access Protection</i> (control del estado de salud del cliente antes de darle acceso), que es otra tecnología. La cátedra usa «Políticas de Acceso a la Red (NAP)» como título de este diagrama, que muestra cómo se evalúan las políticas de red. En el parcial usá el nombre de la cátedra. La rama «No» de Allow Access corresponde a una cuenta cuyo permiso de acceso remoto no es ni Allow ni Deny, es decir, una cuenta que delega la decisión en la política.</p></div>"
  },
  {
   "id": "m7-s7",
   "titulo": "Servidor RADIUS y Proxy RADIUS",
   "estrellas": 2,
   "pags": "p10",
   "html": "<p>Si cada punto de acceso (access point Wi-Fi, switch, servidor VPN, dial-up) autentica por su cuenta, las cuentas, las reglas y los registros quedan repartidos en todos ellos. RADIUS <b>centraliza</b> esa tarea en un servidor. Si el que tiene que autenticar es otro servidor, el proxy RADIUS le reenvía los pedidos.</p><div class=\"def\"><b>RADIUS en Windows Server</b><p>Window Server [sic] soporta 2 roles para las funciones de Servidor RADIUS (Remote Authentication Dial-in User Service).</p><span class=\"src\">M7 p10</span></div><div class=\"def\"><b>Servidor RADIUS</b><p>Administra en forma centralizada tareas de autenticación, autorización, estadísticas de conexiones: inalámbricas, switches de acceso, dial-up, redes privada [sic] virtuales (VPN).</p><span class=\"src\">M7 p10</span></div><div class=\"def\"><b>Proxy RADIUS</b><p>Reenvía mensajes de autenticación y estadísticas a un servidor RADIUS centralizado.</p><span class=\"src\">M7 p10</span></div><div class=\"tbl\"><table><thead><tr><th></th><th>Servidor RADIUS</th><th>Proxy RADIUS</th></tr></thead><tbody><tr><td>Qué hace</td><td><b>Administra</b> en forma centralizada</td><td><b>Reenvía</b> mensajes</td></tr><tr><td>Sobre qué</td><td>Autenticación, autorización y estadísticas</td><td>Mensajes de autenticación y estadísticas</td></tr><tr><td>Tipos de conexión</td><td>Inalámbricas, switches de acceso, dial-up, VPN</td><td>Los que reenvía hacia el servidor centralizado</td></tr><tr><td>En NPS (p13)</td><td>«NPS como Servidor RADIUS local»: es la política predeterminada</td><td>«NPS redirige a otro Autenticador RADIUS»: hay que crear una política</td></tr><tr><td>Cuándo (p11)</td><td>Caso normal: usuarios en Active Directory</td><td>Terceros, usuarios fuera de AD, base de datos no Windows, balance de carga (m7-s8)</td></tr></tbody></table></div><p>La diferencia clave es que el <b>proxy no decide</b>. Recibe el pedido y lo manda al servidor RADIUS centralizado, que es el que autentica y autoriza. Son <b>dos roles</b>: el cliente RADIUS no es un rol de Windows Server, es el equipo de acceso a la red que le consulta al servidor (m7-s8).</p><p>En Windows Server, el producto que cumple estos roles es <b>NPS</b>. El TP7 lo instala con el rol <b>Network Policy and Access Services</b> y lo administra desde la consola <b>Network Policy Server</b>.</p><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Las mutaciones que hay que esperar: darle al proxy lo que hace el servidor («el proxy administra en forma centralizada la autorización»), sacarle al servidor una de sus tres tareas («autentica pero no lleva estadísticas») o uno de sus cuatro tipos de conexión, y cambiar el conteo («3 roles: servidor, proxy y cliente»).</p></div><div class=\"ej\"><b>Ejemplo</b><p>En NOA Sistemas, el NPS del DC es el <b>servidor RADIUS</b>: decide quién entra por la VPN y lleva las estadísticas, que en el TP7 se guardan con «Log to a text file on the local computer». Supongamos que NOA le da Wi-Fi a una empresa asociada cuyos usuarios no están en su AD. En ese caso el NPS de NOA funciona como <b>proxy RADIUS</b>: reenvía esos pedidos al servidor RADIUS de la empresa asociada.</p></div><div class=\"agregado\"><b>Agregado</b><p>La consola y el rol salen del TP7, no de las diapositivas de teoría. La teoría nombra a NPS sólo en el objetivo de la unidad y en p13.</p></div>"
  },
  {
   "id": "m7-s8",
   "titulo": "Componentes de una solución RADIUS y cuándo se requiere un proxy",
   "estrellas": 2,
   "pags": "p11",
   "html": "<p>Para diseñar una solución RADIUS hay que saber quién le hace la consulta al servidor y en qué casos hace falta poner un proxy en el medio.</p><div class=\"def\"><b>Clientes RADIUS</b><p>Servidores de acceso a la red, como por ejemplo: Access Point Inalámbricos · Switches de autenticación 802.1x · Servidores VPN · Servidores Dial-up.</p><span class=\"src\">M7 p11</span></div><p>El <b>cliente RADIUS no es la PC del usuario</b>. Es el equipo de acceso a la red que recibe la conexión del usuario y le pregunta al servidor RADIUS si la deja pasar. Armando la cadena con p10, p11 y p13 queda así:</p><pre class=\"cmd\">usuario → cliente RADIUS (AP, switch 802.1x, servidor VPN, dial-up) → [proxy RADIUS] → servidor RADIUS → base de cuentas (Active Directory u otra)</pre><div class=\"def\"><b>RADIUS Proxy, es requerido cuando</b><p>Se proveen servicios a terceros de acceso dial-up, inalámbrico o VPN, para que sean autenticados por servidores RADIUS · Otorgar autenticación y autorización a usuarios que no están en Active Directory · Otorgar autenticación y autorización con una Base de Datos que no es Windows · Necesita balance de carga entre múltiples RADIUS Server.</p><span class=\"src\">M7 p11</span></div><p>Son <b>cuatro casos</b>, que se pueden recordar como <b>terceros · fuera de AD · base no Windows · balance de carga</b>. En los cuatro, el que recibe el pedido <b>no es el indicado para autenticarlo</b>, o no es el único: el usuario vive en otra base, lo autentica otro servidor o el trabajo se reparte entre varios. Ahí entra el proxy a reenviar.</p><div class=\"tbl\"><table><thead><tr><th>Situación</th><th>¿Proxy?</th><th>Por qué</th></tr></thead><tbody><tr><td>Empleados en AD que se conectan por VPN</td><td>No</td><td>El NPS autentica localmente con AD (política predeterminada, p13)</td></tr><tr><td>Un ISP o un tercero da acceso VPN/Wi-Fi y la autenticación la hacen servidores RADIUS</td><td>Sí</td><td>Primer caso de p11</td></tr><tr><td>Usuarios de una empresa asociada que no están en el AD</td><td>Sí</td><td>Segundo caso</td></tr><tr><td>Cuentas guardadas en una base de datos que no es Windows</td><td>Sí</td><td>Tercer caso</td></tr><tr><td>Varios servidores RADIUS con la carga repartida</td><td>Sí</td><td>Cuarto caso (relacionado con «Grupo de Servidores RADIUS», p13)</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Los distractores invierten un caso («proxy para usuarios que <i>están</i> en AD»), lo convierten en compuesto («base Windows, pero no base no Windows») o cambian el conteo («tres casos»). En los clientes RADIUS, la trampa típica es poner a la computadora del usuario como cliente.</p></div><div class=\"ej\"><b>Ejemplo</b><p>En el TP7 el router reconfigurado como <i>VPN Server</i> es el <b>cliente RADIUS</b>. Se da de alta en la consola NPS en <i>RADIUS Clients and Servers → RADIUS clients</i>, con la template «Router», y comparte con el NPS el secreto «NOA Secret». El cliente Windows que crea la conexión NOAVPN es cliente VPN y no cliente RADIUS. El TP7 no usa proxy, porque los usuarios están en AD.</p></div><div class=\"agregado\"><b>Agregado</b><p>El cuadro de situaciones y la cadena usuario → cliente → proxy → servidor son una síntesis de p10, p11 y p13 hecha para el resumen. Los casos y los nombres son de la cátedra. El estándar 802.1x es el control de acceso por puerto, en el que el switch le consulta al RADIUS antes de habilitar la boca.</p></div>"
  },
  {
   "id": "m7-s9",
   "titulo": "Políticas de solicitud de conexión",
   "estrellas": 2,
   "pags": "p12–13",
   "html": "<p>Cuando a un NPS le llega una solicitud, primero tiene que decidir <b>quién la autentica</b>: él mismo, otro servidor RADIUS o un grupo de servidores. Eso lo deciden las políticas de solicitud de conexión.</p><div class=\"def\"><b>Políticas de Solicitud de Conexión</b><p>Son un conjunto de condiciones y configuraciones para designar el servidor RADIUS que realizará la autenticación y la autorización.</p><span class=\"src\">M7 p12</span></div><div class=\"tbl\"><table><thead><tr><th>Condiciones (cuándo aplica la política)</th><th>Configuraciones (qué hace cuando aplica)</th></tr></thead><tbody><tr><td>Protocolos</td><td>Autenticación</td></tr><tr><td>Tipo de Servicio</td><td>Estadísticas</td></tr><tr><td>Tipo de Tunel</td><td>Administración de atributos</td></tr><tr><td>Restricciones de día y hora</td><td>Configuraciones avanzadas</td></tr></tbody></table></div><p>Para no confundirlas, pensá en qué describe cada columna. Las <b>condiciones</b> describen <b>la solicitud</b>: qué protocolo usa, qué servicio pide, qué túnel y a qué hora llega. Las <b>configuraciones</b> describen <b>lo que hace el NPS</b>: dónde autentica, dónde registra las estadísticas, qué atributos agrega y qué ajustes avanzados aplica.</p><div class=\"def\"><b>Política predeterminada</b><p>La política de solicitud de conexión predeterminada usa NPS como un servidor RADIUS, y procesa toda la autenticación solicitudes [sic] a nivel local.</p><span class=\"src\">M7 p13</span></div><h4>Configuración de Requerimiento de Conexión (p13)</h4><div class=\"tbl\"><table><thead><tr><th>Configuración</th><th>Quién autentica / con qué</th><th>¿Hay que crear política?</th></tr></thead><tbody><tr><td><b>NPS como Servidor RADIUS local</b></td><td>El propio NPS, localmente, usando Active Directory</td><td>No: el NPS tiene configurada la solicitud de conexión predeterminada</td></tr><tr><td><b>NPS redirige a otro Autenticador RADIUS</b></td><td>Otro servidor RADIUS, usando otra base de datos</td><td>Sí</td></tr><tr><td><b>Grupo de Servidores RADIUS</b></td><td>Uno o más servidores RADIUS manejan los requerimientos</td><td>Sí</td></tr></tbody></table></div><p>La regla que más se toma es que <b>sólo el caso local viene resuelto de fábrica</b>. Redirigir a otro RADIUS o usar un grupo de servidores requiere <b>crear una política</b>. «NPS redirige» es justamente el NPS trabajando como proxy (m7-s7).</p><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Lo típico: mover un ítem de columna («el tipo de túnel es una configuración», «la autenticación es una condición»), decir que la predeterminada redirige, o que para el caso local hay que crear una política. Tené en cuenta también el ámbito de la definición: la política designa al <b>servidor RADIUS</b> que autentica y autoriza. No elige el protocolo de túnel del cliente.</p></div><div class=\"ej\"><b>Ejemplo</b><p>NOA quiere que las conexiones VPN de 8 a 20 h las autentique su propio NPS contra AD, y que las de una empresa asociada se manden al RADIUS de esa empresa. Para las primeras alcanza la política predeterminada. Para las segundas se crea una política cuya condición identifica esas solicitudes y cuya configuración de autenticación las redirige a otro servidor RADIUS.</p></div><div class=\"agregado\"><b>Agregado</b><p>No confundas estas políticas con las <i>Network Policies</i> del TP7 («NOA VPN Policy», condición <i>NAS Port Type = Virtual (VPN)</i>). Las de solicitud de conexión deciden <b>dónde</b> se autentica. Las de red deciden <b>si</b> la conexión se autoriza, que es el diagrama de p9. El TP7 no toca las políticas de solicitud de conexión, así que en ese escenario rige la predeterminada (NPS como servidor RADIUS local).</p></div>"
  },
  {
   "id": "m7-s10",
   "titulo": "Configuración del procesamiento de requerimiento de conexión",
   "estrellas": 2,
   "pags": "p14",
   "html": "<p>Es la misma decisión de p13 (dónde se autentica), vista desde <b>dónde quedan guardadas las políticas</b> y qué base de cuentas se usa.</p><div class=\"tbl\"><table><thead><tr><th>Configuración</th><th>Descripción (textual, p14)</th></tr></thead><tbody><tr><td><b>Autenticación Local</b></td><td>La autenticación local se hace usando la base de datos de cuentas local o Active Directory. Las políticas de requerimiento de conexión existen en el servidor</td></tr><tr><td><b>Autenticación RADIUS</b></td><td>El servidor RADIUS reenvía los requerimientos de conexión a un RADIUS server para la autenticación usando una base de datos de seguridad. RADIUS manteniene [sic] un almacen central con todas la políticas de req. de conexión</td></tr><tr><td><b>Grupos de Servidores RADIUS</b></td><td>Se usa cuando más de un RADIUS server puede manejar los requerimientos de conexión</td></tr></tbody></table></div><h4>Correspondencia con p13</h4><div class=\"tbl\"><table><thead><tr><th>p14</th><th>p13</th><th>Dónde están las políticas</th><th>Base de cuentas</th></tr></thead><tbody><tr><td>Autenticación Local</td><td>NPS como Servidor RADIUS local</td><td>En el mismo servidor</td><td>Cuentas locales o AD (p13 sólo menciona AD)</td></tr><tr><td>Autenticación RADIUS</td><td>NPS redirige a otro Autenticador RADIUS</td><td>En un almacén central del RADIUS</td><td>Una base de datos de seguridad / otra base</td></tr><tr><td>Grupos de Servidores RADIUS</td><td>Grupo de Servidores RADIUS</td><td>—</td><td>La que use cada servidor del grupo</td></tr></tbody></table></div><p>Lo distintivo de cada fila: en la autenticación local, las políticas están <b>en el servidor</b> y se puede usar la base <b>local o AD</b>. En la autenticación RADIUS hay un <b>almacén central</b> con todas las políticas. El grupo se usa cuando <b>más de un</b> RADIUS server puede atender.</p><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Esperá que te cambien de lugar las políticas («en la autenticación RADIUS las políticas existen en cada servidor», «en la local hay un almacén central»), que te recorten la base («la local usa sólo AD, nunca la base local») o que te digan que el grupo es para un único servidor.</p></div><div class=\"ej\"><b>Ejemplo</b><p>Una empresa con tres NPS en sucursales distintas que reenvían todo a un RADIUS central usa «Autenticación RADIUS»: las políticas de requerimiento de conexión se administran una sola vez, en el almacén central. Si además hay dos RADIUS centrales capaces de atender los mismos pedidos, se arma un «Grupo de Servidores RADIUS».</p></div>"
  },
  {
   "id": "m7-s11",
   "titulo": "Diseño de una red perimetral",
   "estrellas": 1,
   "pags": "p15",
   "html": "<p>Algunos servicios tienen que verse desde Internet y otros jamás. La red perimetral es la zona intermedia donde van los primeros, para que un ataque desde afuera no llegue directo a la intranet.</p><div class=\"def\"><b>Qué servicios publicar</b><p>Para determinar cuales servicios de Internet debería hacer disponibles a los usuarios, lo correcto consiste en hacer una auditoría de los servicios que tiene instalados en su red local, las necesidades reales de sus usuarios y por último cómo va a implementar los servicios que considere imprescindibles.</p><span class=\"src\">M7 p15</span></div><p>El orden es de tres pasos: <b>1)</b> auditar los servicios instalados en la red local; <b>2)</b> relevar las necesidades reales de los usuarios; <b>3)</b> por último, decidir cómo implementar los imprescindibles.</p><h4>Diagrama (p15)</h4><div class=\"tbl\"><table><thead><tr><th>Intranet</th><th></th><th>Perimeter network</th><th></th></tr></thead><tbody><tr><td>Database · Messaging · DHCP1 · CA · DC</td><td>firewall</td><td>Web1 · VPN · Messaging</td><td>firewall (hacia afuera)</td></tr></tbody></table></div><p>Lo que muestra el diagrama: los servicios de infraestructura (DC, DHCP, CA, base de datos) quedan en la <b>intranet</b>. Los que atienden a usuarios de afuera (web, <b>VPN</b>) quedan en la <b>red perimetral</b>. Hay un <b>firewall entre la intranet y la red perimetral</b> y <b>otro del lado externo</b>. La mensajería aparece en <b>las dos zonas</b>.</p><p>Esto conecta con p8: «en la red perimetral» es una de las dos posiciones del servidor de acceso remoto, y con p16 la disposición de dos firewalls es la «Muralla Doble».</p><div class=\"ej\"><b>Ejemplo</b><p>En NOA, la auditoría muestra DC, DHCP, DNS, servidor de archivos y una web institucional. Los usuarios de afuera necesitan la web y la VPN. Esos dos servicios van a la red perimetral, y el DC, el DHCP y el servidor de archivos se quedan en la intranet.</p></div><div class=\"agregado\"><b>Agregado</b><p>A la red perimetral también se la llama DMZ. La lectura de que la mensajería en las dos zonas es un servidor de entrada en la perimetral más uno interno es una interpretación del diagrama: la diapositiva no lo explica.</p></div>"
  },
  {
   "id": "m7-s12",
   "titulo": "Diseño de una solución de firewall",
   "estrellas": 1,
   "pags": "p16",
   "html": "<p>Una vez decidido qué se publica, hay que resolver cuántos firewalls poner y dónde, para separar el servidor que se ve desde Internet de la LAN. La diapositiva muestra tres diseños.</p><div class=\"tbl\"><table><thead><tr><th>Diseño</th><th>Qué muestra el diagrama</th></tr></thead><tbody><tr><td><b>Muralla</b></td><td>Un solo firewall entre Internet y la red. El Web Server y la LAN quedan detrás de él, sobre el mismo segmento</td></tr><tr><td><b>Muralla Multiadaptador</b></td><td>Un solo firewall con conexiones separadas: una hacia el Web Server y otra hacia la LAN</td></tr><tr><td><b>Muralla Doble</b></td><td>Dos firewalls en serie. El Web Server queda entre ambos y la LAN detrás del segundo</td></tr></tbody></table></div><p>Lo que cambia de un diseño a otro es la separación entre el servidor web y la LAN. En la Muralla no hay separación. En la Multiadaptador separa un solo equipo con varias placas. En la Doble hay dos barreras, y la zona entre los dos firewalls equivale a la red perimetral de p15.</p><div class=\"ej\"><b>Ejemplo</b><p>Si NOA publica su web con una Muralla simple y la web se ve comprometida, el atacante ya está en el mismo segmento que la LAN. Con una Muralla Doble, todavía le quedaría por atravesar el segundo firewall.</p></div><div class=\"agregado\"><b>Agregado</b><p>La diapositiva está rotulada «Módulo 8: Diseño de una Solución de Firewall», pero pertenece a este PDF (M7 p16), entre la red perimetral y la extranet: es un error del rótulo. La evaluación de ventajas y riesgos de cada diseño es una interpretación del diagrama, porque la diapositiva no tiene texto.</p></div>"
  },
  {
   "id": "m7-s13",
   "titulo": "Opciones de extranet",
   "estrellas": 1,
   "pags": "p17",
   "html": "<p>Hay usuarios de afuera (socios, clientes, empleados de viaje) que necesitan alguna parte de la red, no toda. La cátedra da cinco opciones para exponer sólo lo necesario.</p><div class=\"tbl\"><table><thead><tr><th>Opción</th><th>Descripción (textual, p17)</th></tr></thead><tbody><tr><td><b>VPN</b></td><td>Comunicación encriptada sobre internet</td></tr><tr><td><b>Servidor Web Seguro</b></td><td>Acceso autenticado a un servidor web</td></tr><tr><td><b>RPC sobre HTTP</b></td><td>Comunicación remota encapsulada en HTTP para aplicaciones</td></tr><tr><td><b>Gateway RDP</b></td><td>Acceso remoto seguro para una aplicación</td></tr><tr><td><b>Implementación de autenticación segura</b></td><td>Autenticación usando Active Directory para aplicaciones basadas en la web</td></tr></tbody></table></div><p>Hay pares que se confunden. <b>RPC sobre HTTP</b> (encapsula la comunicación en HTTP, para aplicaciones) no es lo mismo que <b>Gateway RDP</b> (acceso remoto seguro para <i>una</i> aplicación). <b>Servidor Web Seguro</b> (acceso autenticado a un servidor web) tampoco es lo mismo que <b>Implementación de autenticación segura</b> (autenticación con <b>Active Directory</b> para aplicaciones web). La única opción que dice «encriptada» es la VPN.</p><div class=\"ej\"><b>Ejemplo</b><p>Un estudio contable asociado a NOA necesita una aplicación de facturación interna. Con un Gateway RDP se le da acceso remoto seguro a esa aplicación sin abrirle la red entera. Si la aplicación fuera web, se usaría autenticación segura contra el AD de NOA.</p></div>"
  },
  {
   "id": "m7-s14",
   "titulo": "DirectAccess: concepto, componentes y diseño",
   "estrellas": 2,
   "pags": "p4, p18–19",
   "html": "<p>Con una VPN, el usuario tiene que iniciar la conexión cada vez. DirectAccess busca que el equipo remoto quede conectado de forma confiable a la red interna, a cambio de exigir cambios considerables en la infraestructura.</p><div class=\"def\"><b>DirectAccess (beneficio y consideración)</b><p>Permite una conexión confiable entre la red interna y una computadora remota. · Requiere considerables cambios en la infraestructura de la red.</p><span class=\"src\">M7 p4</span></div><h4>Componentes (diagrama, p18)</h4><div class=\"tbl\"><table><thead><tr><th>Dónde</th><th>Componente (rótulo del diagrama)</th></tr></thead><tbody><tr><td>Afuera (Internet)</td><td><b>Clientes Externos</b>, con <b>NRPT / CONSEC</b> · <b>Sitios Web de Internet</b></td></tr><tr><td>Enlace</td><td><b>IPv6/IPSEC</b>: es la conexión entre el DirectAccess Server y los clientes externos</td></tr><tr><td>Borde</td><td><b>DirectAccess Server</b></td></tr><tr><td>Red interna</td><td><b>Recursos de la red interna</b> · <b>Clientes Internos</b> · <b>Controlador de dominio AD DS / Servidor DNS</b> · <b>NLS</b> · <b>Servidor PKI</b></td></tr></tbody></table></div><p>En el diagrama, la flecha sale del cliente externo, llega por IPv6/IPSEC al <b>DirectAccess Server</b> y desde ahí a los <b>recursos de la red interna</b>. NRPT / CONSEC está dibujado <b>en el cliente externo</b>, no en el servidor.</p><div class=\"def\"><b>Los pasos para diseñar DirectAccess</b><p>Definir el alcance del proyecto · Determinar los requerimientos de red · Dimensionar el servidor DireccAccess [sic] para la infraestructura de red · Diseñar los servidores web y la infraestructura de clave segura (PKI).</p><span class=\"src\">M7 p19</span></div><p>Son <b>cuatro pasos de diseño</b>: alcance → requerimientos de red → dimensionamiento del servidor → servidores web + PKI. No hay que confundirlos con los cuatro pasos de <b>configuración</b> de p21 (m7-s15).</p><div class=\"tbl\"><table><thead><tr><th></th><th>VPN</th><th>DirectAccess</th></tr></thead><tbody><tr><td>Beneficio (p4)</td><td>Suficiente seguridad; varios escenarios</td><td>Conexión confiable red interna – computadora remota</td></tr><tr><td>Consideración (p4)</td><td>Menos privacidad que dial-up</td><td>Cambios considerables en la infraestructura</td></tr><tr><td>Transporte</td><td>4 protocolos de tunelización: PPTP, L2TP/IPsec, SSTP, IKEv2 (p5)</td><td>IPv6/IPSEC (p18), con tecnología de transición IPv6 (p20)</td></tr><tr><td>Requisitos</td><td>Servidor de acceso remoto (p8); opcionalmente RADIUS/NPS</td><td>AD, GPO, DNS sobre WS2012 o 2008 R2, PKI opcional, ICMP permitido en el firewall (p20)</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Los distractores esperables: atribuirle a DirectAccess el beneficio de HTTPS («usa las reglas de firewall existentes») o la falta de cambios en la infraestructura, decir que DirectAccess es uno de los protocolos de tunelización VPN, ponerle PPTP/MPPE en lugar de IPv6/IPSEC, o cruzar los pasos de diseño con los de configuración.</p></div><div class=\"ej\"><b>Ejemplo</b><p>Los gerentes de NOA viajan con notebooks del dominio. Con DirectAccess, la notebook llega por IPv6/IPSEC al DirectAccess Server y desde ahí a las carpetas compartidas del servidor de archivos. Para resolver nombres internos usa el DC/DNS, y el servidor PKI emite los certificados.</p></div><div class=\"agregado\"><b>Agregado</b><p>Siglas del diagrama que la cátedra no expande: <b>NRPT</b> = <i>Name Resolution Policy Table</i> (la tabla que le indica al cliente qué nombres se resuelven con el DNS interno); <b>CONSEC</b> = reglas de seguridad de conexión de IPsec (<i>connection security rules</i>); <b>NLS</b> = <i>Network Location Server</i> (el servidor que el cliente consulta para saber si está dentro de la intranet); <b>PKI</b> = <i>Public Key Infrastructure</i>, infraestructura de clave <b>pública</b> (la cátedra la llama «clave segura»). Lo de que la conexión se establece automáticamente, sin que el usuario la inicie como en una VPN, también es agregado: el material sólo dice «conexión confiable».</p></div>"
  },
  {
   "id": "m7-s15",
   "titulo": "DirectAccess: implementación y pasos de configuración",
   "estrellas": 2,
   "pags": "p20–21",
   "html": "<p>DirectAccess se apoya en servicios que ya existen en la red (AD, GPO, DNS, PKI e IPv6), así que antes de configurar el servidor hay que tenerlos listos. La cátedra da la lista de infraestructura y el orden de configuración.</p><div class=\"def\"><b>La infraestructura de DirectAccess incluye</b><p>Active Directory · Directivas de grupo (GPO) para configurar DirectAccess · Servidor DNS configurado sobre Windows Server 2012 o Windows Server 2008 R2 · Opcionalmente infraestructrura [sic] PKI · Tecnología de transición IPv6, ICPMv4 [sic] e ICMPv6 request, que sean permitidos a través del Firewall.</p><span class=\"src\">M7 p20</span></div><div class=\"def\"><b>Pasos a seguir para configurar un Servidor DirectAccess</b><p>1. Instalar y configurar un controlador de dominio y un servidor dns. 2. Configurar una infraestructura de PKI. 3. Configurar el servidor DirectAccess. 4. Configurar los clientes DirectAccess y probar el acceso desde internet y desde intranet.</p><span class=\"src\">M7 p21</span></div><div class=\"tbl\"><table><thead><tr><th>Diseño (p19)</th><th>Infraestructura (p20)</th><th>Configuración (p21)</th></tr></thead><tbody><tr><td>1. Definir el alcance</td><td>Active Directory</td><td>1. DC + DNS</td></tr><tr><td>2. Requerimientos de red</td><td>GPO para configurar DirectAccess</td><td>2. PKI</td></tr><tr><td>3. Dimensionar el servidor</td><td>DNS sobre WS2012 o WS2008 R2</td><td>3. Servidor DirectAccess</td></tr><tr><td>4. Servidores web + PKI</td><td>PKI (opcional) · transición IPv6 · ICMPv4/ICMPv6 permitidos en el firewall</td><td>4. Clientes + prueba desde internet y desde intranet</td></tr></tbody></table></div><p>Detalles para leer con cuidado:</p><ul><li>La configuración se hace a través de <b>GPO</b> (con M6 como base).</li><li>El DNS tiene que estar sobre <b>Windows Server 2012 o 2008 R2</b>, no sobre cualquier versión.</li><li>ICMPv4 e ICMPv6 request tienen que estar <b>permitidos</b> en el firewall, no bloqueados.</li><li>El orden de configuración es fijo: <b>DC/DNS → PKI → servidor → clientes</b>. La prueba final es <b>desde internet y desde intranet</b>, las dos.</li><li>En p20 la PKI figura como <b>«opcionalmente»</b>, pero en p21 es un paso y en p19 forma parte del diseño. Es una inconsistencia del material.</li></ul><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Los distractores esperables: invertir el orden («primero el servidor DirectAccess, después el DC»), recortar la prueba («desde internet, pero no desde la intranet»), cambiar las versiones del DNS o la polaridad del ICMP («bloquear ICMP»), o sacar las GPO de la infraestructura.</p></div><div class=\"ej\"><b>Ejemplo</b><p>Para NOA: (1) el DC con DNS ya existe desde el TP2 (y es Windows Server 2012); (2) se monta una PKI; (3) se configura el DirectAccess Server en el borde y se habilita la transición IPv6, permitiendo ICMPv4/ICMPv6 en el firewall; (4) se configuran las notebooks por GPO y se prueba el acceso desde un hotel (internet) y desde la oficina (intranet).</p></div><div class=\"agregado\"><b>Agregado</b><p>«ICPMv4» es un error tipográfico de la diapositiva: es ICMPv4. «DireccAccess» (p19) es DirectAccess. Como la PKI figura como opcional en p20 y como paso obligatorio en p21, si te la preguntan conviene citar la diapositiva a la que se refiere el enunciado.</p></div>"
  }
 ],
 "conexiones": "<ul><li><b>TP7 (VPN + NPS/RADIUS)</b>. Cómo se mapea cada paso con la teoría: el rol <i>Network Policy and Access Services</i> en el DC y la consola <i>Network Policy Server</i> = el NPS como <b>servidor RADIUS</b> (p10). «Register server in active directory» le permite autenticar contra AD, como en la política predeterminada de p13. La template de shared secret «NOA Secret» y la de cliente RADIUS «Router», junto con <i>RADIUS Clients and Servers → RADIUS clients</i>, dan de alta al router como <b>cliente RADIUS</b> (p11: «Servidores VPN»). «Configure Accounting → Log to a text file on the local computer» corresponde a las <b>estadísticas</b> que administra el servidor RADIUS (p10). En el router, <i>Disable</i> y después <i>Configure and Enable Routing and Remote Access</i> → <i>VPN Server</i>, con la segunda placa como interfaz pública y «static packet filters», es el servidor de acceso remoto en el borde que combina rol de acceso remoto y de firewall (p8). «Yes, setup this server to work with a RADIUS server» hace que el router le delegue la decisión al NPS. La <i>Network Policy</i> «NOA VPN Policy» (<i>Remote Access Server(VPN-Dial up)</i>, condición <i>NAS Port Type = Virtual (VPN)</i>) se evalúa como en el diagrama de p9. En el cliente, la conexión NOAVPN se crea desde <i>Network and Sharing Center</i>, con <i>Type of VPN</i> PPTP (p5, encriptado con MPPE según p7) y autenticación MS-CHAP v2 (p7). El TP7 no configura proxy ni políticas de solicitud de conexión.</li><li><b>Con TP4 y M4</b>: el router del TP7 es el que el TP4 arma con el rol Remote Access → Routing (LAN routing). DirectAccess usa IPv6/IPSEC y «tecnología de transición IPv6» (p20). Los mecanismos de transición (ISATAP, 6to4) y el DNS se ven en M4.</li><li><b>Con M6</b>: DirectAccess se configura mediante <b>GPO</b> (p20). Los diseños de firewall de p16 son de topología, no la consola de firewall con seguridad avanzada de M6.</li><li><b>Con M2 y M3</b>: Active Directory es la base contra la que autentica el NPS local (p13) y uno de los requisitos de DirectAccess (p20). El permiso de acceso remoto de la <b>cuenta de usuario</b> (Allow/Deny) decide antes que la política (p9). En M3, la cuenta de usuario «permite configurar desde qué equipo y en qué horas se puede logear». Eso no es lo mismo que las «restricciones de día y hora», que son una <b>condición</b> de la política de solicitud de conexión (p12).</li></ul>",
 "fidelidad": {
  "fuentes": "aaso_mod_7_2026.pdf, diapositivas p2–21. Texto extraído: p2 (objetivos), p3, p10, p11, p12, p13. Transcriptas desde imagen a 110 dpi, leídas todas: p4, p5, p6, p7, p8, p9, p14, p15, p16, p17, p18, p19, p20, p21. TP7 (texto) para la sección de conexiones y los ejemplos; TP4 sólo para ubicar el router. Sección m7-sp y preguntas m7-r01 a m7-r30 (recuperatorio): transcripciones de las dos consultas de diciembre de 2026, la corrección del Primer Parcial pregunta por pregunta (preguntas 3 y 1 de este módulo) y la consulta general (proxy RADIUS y granja, DirectAccess y VPN, acceso de terceros por HTTPS, VPN sitio a sitio).",
  "agregado": "Todo dentro de cajas «Agregado»: expansión de las siglas RAS, PPTP, L2TP, SSTP, IKEv2, NRPT, CONSEC, NLS y PKI; corrección de los errores de la cátedra (HHPS→HTTPS, Authetication, Encryptation, EAP = Extensible Authentication Protocol, ICPMv4→ICMPv4, DireccAccess, «Window Server», el rótulo «Módulo 8» en p16); la observación de que RC4 es simétrico y de que «autenticación mutua de una vía» es contradictorio; la aclaración de que NAP en Microsoft es Network Access Protection; la interpretación de la rama «ni Allow ni Deny» del diagrama de p9; la distinción entre Network Policies y políticas de solicitud de conexión; la lectura de ventajas y riesgos de los tres diseños de firewall; DMZ como sinónimo de red perimetral; que DirectAccess conecta sin intervención del usuario; la nota de que el TP7 llama «Point to Point Protocol» a PPTP; la explicación de 802.1x; los ejemplos con NOA Sistemas. En m7-sp: la reconstrucción de las opciones no transcriptas de la pregunta 3 y del caso de la pregunta 1 del parcial (marcadas como reconstrucción); las cajas de contradicciones entre el profesor y lo técnico (base de datos propia de RADIUS, RADIUS en la frontera, elección del servidor en la granja con prioridad y peso de NPS, cifrado de DirectAccess); el atributo Framed-IP-Address; la aclaración de que la VPN sitio a sitio no está en las diapositivas ni en el TP7 y de que «no pagar nada» se refiere al servicio de la Telco.",
  "huecos": "Ningún tema del índice sin diapositiva y ninguna imagen ilegible. Límites del material, no completados: IKEv2 sólo se nombra (sin descripción ni método de encriptación asociado); NPS no se define en la teoría (sólo aparece en el objetivo y en p13; el rol y la consola salen del TP7); los componentes de DirectAccess (p18) son rótulos de un diagrama sin descripción; los diseños de firewall (p16) no tienen texto. Inconsistencia del material: la PKI figura como «opcional» en p20 y como paso de configuración en p21."
 },
 "auditoria": [
  {
   "tema": "Objetivo: Diseñar e implementar servicios de acceso remoto",
   "seccion": "m7-s1",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Diseñar autenticación RADIUS usando NPS",
   "seccion": "m7-s7",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Diseñar una red perimetral",
   "seccion": "m7-s11",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Planificar e implementar DirectAccess",
   "seccion": "m7-s14",
   "estado": "cubierto"
  },
  {
   "tema": "Título p3: Servicios de Acceso Remoto — Consideraciones para Implementar RAS",
   "seccion": "m7-s1",
   "estado": "cubierto"
  },
  {
   "tema": "Título p4: Métodos de Acceso Remoto [img]",
   "seccion": "m7-s2",
   "estado": "cubierto"
  },
  {
   "tema": "Título p5: Protocolos de Tunelización para VPN [img]",
   "seccion": "m7-s3",
   "estado": "cubierto"
  },
  {
   "tema": "Título p6–7: Autenticación y Encriptación [img ×2]",
   "seccion": "m7-s4",
   "estado": "cubierto"
  },
  {
   "tema": "Título p8: Estrategias de Implementación de un Servidor RAS [img]",
   "seccion": "m7-s5",
   "estado": "cubierto"
  },
  {
   "tema": "Título p9: Políticas de Acceso a la Red (NAP) [img]",
   "seccion": "m7-s6",
   "estado": "cubierto"
  },
  {
   "tema": "Título p10: Servidor RADIUS, Servidor PROXY",
   "seccion": "m7-s7",
   "estado": "cubierto"
  },
  {
   "tema": "Título p11: Componentes de una solución RADIUS",
   "seccion": "m7-s8",
   "estado": "cubierto"
  },
  {
   "tema": "Título p12–13: Políticas de Solicitud de Conexión (×2)",
   "seccion": "m7-s9",
   "estado": "cubierto"
  },
  {
   "tema": "Título p14: Configuración del Procesamiento de Requerimiento de Conexión [img]",
   "seccion": "m7-s10",
   "estado": "cubierto"
  },
  {
   "tema": "Título p15: Diseño de una Red Perimetral [img]",
   "seccion": "m7-s11",
   "estado": "cubierto"
  },
  {
   "tema": "Título p16: Diseño de una Solución de Firewall (rotulada «Módulo 8») [img]",
   "seccion": "m7-s12",
   "estado": "cubierto"
  },
  {
   "tema": "Título p17: Opciones de Extranet [img]",
   "seccion": "m7-s13",
   "estado": "cubierto"
  },
  {
   "tema": "Título p18–19: DirectAccess: Concepto y Componentes [img ×2]",
   "seccion": "m7-s14",
   "estado": "cubierto"
  },
  {
   "tema": "Título p20: DirectAccess, Implementación [img]",
   "seccion": "m7-s15",
   "estado": "cubierto"
  },
  {
   "tema": "Título p21: DirectAccess, Pasos para la implementación [img]",
   "seccion": "m7-s15",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: pregunta 3, funciones principales de un servidor RADIUS",
   "seccion": "m7-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: pregunta 1 (fragmento), caso con servidor RADIUS externo y opción «debe evitar conectarse»",
   "seccion": "m7-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: proxy RADIUS hacia una granja de servidores (menos ocupado o Round Robin)",
   "seccion": "m7-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: DirectAccess transparente, sin VPN, cifrado con túnel IPsec",
   "seccion": "m7-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: acceso de terceros por HTTP/HTTPS con puertos 80 y 443",
   "seccion": "m7-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: VPN sitio a sitio con dos Windows Server vs VPN contratada a la Telco",
   "seccion": "m7-sp",
   "estado": "cubierto"
  }
 ],
 "glosario": [
  {
   "termino": "RAS",
   "def": "Servidor/servicio de acceso remoto. Antes de implementarlo se relevan requerimientos del negocio, de los usuarios y de seguridad (p3).",
   "seccion": "m7-s1"
  },
  {
   "termino": "Tunneling protocols through HTTPS",
   "def": "Método de acceso remoto que permite comunicarse a través del firewall con las reglas existentes; las aplicaciones deben estar diseñadas para usarlo (p4).",
   "seccion": "m7-s2"
  },
  {
   "termino": "PPTP",
   "def": "Protocolo de tunelización VPN soportado por Windows Server 2012; se encripta con MPPE. Es el que usa el TP7.",
   "seccion": "m7-s3"
  },
  {
   "termino": "L2TP/IPsec",
   "def": "Protocolo de tunelización VPN; la parte L2TP se encripta con IPSec.",
   "seccion": "m7-s3"
  },
  {
   "termino": "SSTP",
   "def": "Protocolo de tunelización VPN que se encripta con SSL y necesita un certificado instalado en el servidor.",
   "seccion": "m7-s3"
  },
  {
   "termino": "IKEv2",
   "def": "Cuarto protocolo de tunelización soportado por Windows Server 2012; el material no le asocia encriptación.",
   "seccion": "m7-s3"
  },
  {
   "termino": "PAP",
   "def": "Método de autenticación ampliamente soportado, que usa contraseñas en texto plano. Poco seguro.",
   "seccion": "m7-s4"
  },
  {
   "termino": "CHAP",
   "def": "Protocolo de autenticación desafío-respuesta, más seguro que PAP, usado por distintos vendedores.",
   "seccion": "m7-s4"
  },
  {
   "termino": "MS-CHAP v2",
   "def": "Proceso de autenticación mutua entre servidor y cliente. Es el que permite la conexión VPN del TP7.",
   "seccion": "m7-s4"
  },
  {
   "termino": "EAP",
   "def": "Fuerte esquema de autenticación en el que cliente y servidor negocian un esquema de autenticación.",
   "seccion": "m7-s4"
  },
  {
   "termino": "MPPE",
   "def": "Método de encriptación que usa RSA y RC4 para encriptar conexiones PPP y PPTP.",
   "seccion": "m7-s4"
  },
  {
   "termino": "NAP (en la cátedra)",
   "def": "Título del diagrama de evaluación de un intento de conexión: condiciones de la política, permiso de la cuenta (Allow/Deny), permiso de la política y perfil.",
   "seccion": "m7-s6"
  },
  {
   "termino": "Servidor RADIUS",
   "def": "Rol que administra en forma centralizada autenticación, autorización y estadísticas de conexiones inalámbricas, de switches, dial-up y VPN.",
   "seccion": "m7-s7"
  },
  {
   "termino": "Proxy RADIUS",
   "def": "Rol que reenvía mensajes de autenticación y estadísticas a un servidor RADIUS centralizado; no decide.",
   "seccion": "m7-s7"
  },
  {
   "termino": "NPS",
   "def": "Implementación de RADIUS en Windows Server (rol Network Policy and Access Services, consola Network Policy Server, TP7).",
   "seccion": "m7-s7"
  },
  {
   "termino": "Cliente RADIUS",
   "def": "Servidor de acceso a la red que consulta al RADIUS: access point, switch 802.1x, servidor VPN, servidor dial-up. No es la PC del usuario.",
   "seccion": "m7-s8"
  },
  {
   "termino": "Política de solicitud de conexión",
   "def": "Conjunto de condiciones y configuraciones para designar el servidor RADIUS que realizará la autenticación y la autorización.",
   "seccion": "m7-s9"
  },
  {
   "termino": "Grupo de Servidores RADIUS",
   "def": "Uno o más servidores RADIUS que manejan los requerimientos de conexión; requiere crear una política.",
   "seccion": "m7-s9"
  },
  {
   "termino": "Autenticación RADIUS (procesamiento)",
   "def": "Los requerimientos se reenvían a un RADIUS server que autentica con una base de datos de seguridad; las políticas quedan en un almacén central.",
   "seccion": "m7-s10"
  },
  {
   "termino": "Red perimetral",
   "def": "Zona entre dos firewalls donde se ubican los servicios publicados (Web, VPN); la infraestructura (DC, DHCP, CA) queda en la intranet.",
   "seccion": "m7-s11"
  },
  {
   "termino": "Muralla Doble",
   "def": "Diseño de firewall con dos firewalls en serie: el servidor web entre ambos y la LAN detrás del segundo.",
   "seccion": "m7-s12"
  },
  {
   "termino": "Gateway RDP",
   "def": "Opción de extranet: acceso remoto seguro para una aplicación.",
   "seccion": "m7-s13"
  },
  {
   "termino": "DirectAccess",
   "def": "Método de acceso remoto que permite una conexión confiable entre la red interna y una computadora remota; requiere cambios considerables en la infraestructura.",
   "seccion": "m7-s14"
  },
  {
   "termino": "NLS / NRPT / CONSEC",
   "def": "Componentes del diagrama de DirectAccess: NLS en la red interna; NRPT/CONSEC en el cliente externo (siglas expandidas como agregado).",
   "seccion": "m7-s14"
  },
  {
   "termino": "Accounting (estadísticas RADIUS)",
   "seccion": "m7-sp",
   "def": "Registro de las conexiones que lleva el servidor RADIUS: cuánto tiempo estuvo conectado cada usuario y qué tráfico generó. Es la tercera tarea de p10 («estadísticas») y lo que el TP7 configura con «Configure Accounting»."
  },
  {
   "termino": "RADIUS como pasarela",
   "seccion": "m7-sp",
   "def": "Cómo lo explica el profesor: el RADIUS no tiene base de datos propia («Nunca»). Recibe los pedidos de los switches, Access Point y servidores VPN y los redirecciona a la base de directorio configurada (Active Directory, Linux, Oracle, IBM, Apple, mainframe)."
  },
  {
   "termino": "Granja de servidores RADIUS",
   "seccion": "m7-sp",
   "def": "Conjunto de servidores RADIUS que atienden los mismos requerimientos. Según el profesor, cuál responde «depende de la configuración de la granja»: el menos ocupado o por Round Robin. En el material: Grupo de Servidores RADIUS (p13, p14)."
  },
  {
   "termino": "Round Robin",
   "seccion": "m7-sp",
   "def": "Algoritmo de reparto por turno: cada solicitud nueva va al siguiente servidor de la lista. El profesor lo nombró como una de las formas en que una granja de servidores RADIUS reparte las solicitudes."
  },
  {
   "termino": "VPN sitio a sitio",
   "seccion": "m7-sp",
   "def": "VPN que une dos redes (por ejemplo, casa central y sucursal) en lugar de un equipo remoto. Según el profesor se puede armar con un Windows Server detrás del router de cada sitio, transparente para la Telco y sin pagarle, o contratarla a la Telco."
  },
  {
   "termino": "Túnel IPsec (en DirectAccess)",
   "seccion": "m7-sp",
   "def": "Para el profesor, lo que cifra el tráfico de DirectAccess: «no depende del DirectAccess [...] tenés que armar un túnel IPsec o cualquier otro tipo de encriptación». En el diagrama de p18 el enlace cliente–servidor es IPv6/IPSEC."
  },
  {
   "termino": "Cuentas comodín (acceso de terceros)",
   "seccion": "m7-sp",
   "def": "Cuentas genéricas que se les dan a empresas con convenio, proveedores o clientes para entrar vía HTTPS o HTTP. Así se controla más el tráfico y sólo quedan abiertos los puertos 80 y 443."
  }
 ],
 "quiz": [
  {
   "id": "m7-q01",
   "seccion": "m7-s1",
   "tema": "Consideraciones RAS",
   "pide": "verdaderas",
   "sobre": "los requerimientos a considerar para implementar RAS",
   "opciones": [
    {
     "t": "Los requerimientos del negocio incluyen conocer la cantidad de usuarios internos y externos, como así también los grupos, que necesitan usar RAS.",
     "v": true
    },
    {
     "t": "Los requerimientos de seguridad piden conocer en profundidad los requerimientos de encriptación y las áreas de red con restricción de acceso.",
     "v": true
    },
    {
     "t": "Los requerimientos de los usuarios piden conocer cuántos usuarios externos usarán RAS, pero no qué tipo de trabajo hacen sobre la conexión.",
     "v": false
    },
    {
     "t": "Los requerimientos del negocio se limitan a contar los usuarios externos, ya que los usuarios internos de la empresa no usan RAS.",
     "v": false
    },
    {
     "t": "Los requerimientos de los usuarios apuntan a conocer cómo y qué tipo de trabajo llevan a cabo sobre la conexión remota.",
     "v": true
    }
   ],
   "explicacion": "Son verdaderas tres. La de los requerimientos del negocio con usuarios internos y externos y grupos es textual de p3. La de seguridad con encriptación y áreas restringidas también. La de usuarios con cómo y qué tipo de trabajo hacen, también. Es falsa la que dice que los requerimientos de usuarios no incluyen el tipo de trabajo: eso es justamente lo que piden, y la cantidad de usuarios es del negocio. También es falsa la que limita el negocio a los externos: p3 dice «internos y externos»."
  },
  {
   "id": "m7-q02",
   "seccion": "m7-s1",
   "tema": "Consideraciones RAS",
   "pide": "falsas",
   "sobre": "las consideraciones previas a implementar RAS",
   "opciones": [
    {
     "t": "Las consideraciones se agrupan en cuatro tipos de requerimientos: del negocio, de los usuarios, de seguridad y de hardware.",
     "v": false
    },
    {
     "t": "Conocer las áreas de red que tendrán restricción de acceso forma parte de los requerimientos de seguridad.",
     "v": true
    },
    {
     "t": "Conocer los requerimientos de encriptación es un requerimiento del negocio, junto con la cantidad de usuarios.",
     "v": false
    },
    {
     "t": "Conocer qué grupos necesitan usar RAS forma parte de los requerimientos del negocio, junto con los usuarios.",
     "v": true
    }
   ],
   "explicacion": "Son falsas dos. La de los cuatro tipos de requerimientos es falsa porque p3 presenta tres (negocio, usuarios, seguridad): el hardware es una consideración de las estrategias de implementación de p8, no de p3. La que pone la encriptación en el negocio también es falsa, porque la encriptación es un requerimiento de seguridad. Las áreas restringidas en seguridad y los grupos en el negocio son textuales de p3, así que son verdaderas."
  },
  {
   "id": "m7-q03",
   "seccion": "m7-s2",
   "tema": "Métodos de acceso remoto",
   "pide": "verdaderas",
   "sobre": "los métodos de acceso remoto",
   "opciones": [
    {
     "t": "La VPN provee suficiente seguridad y puede usarse en varios escenarios, aunque da menos privacidad que la conexión dial-up.",
     "v": true
    },
    {
     "t": "La tunelización por HTTPS requiere considerables cambios en la infraestructura de red, pero no exige adaptar las aplicaciones.",
     "v": false
    },
    {
     "t": "La tunelización a través de HTTPS permite la comunicación a través del firewall usando las reglas existentes.",
     "v": true
    },
    {
     "t": "DirectAccess permite comunicarse a través del firewall con las reglas existentes, sin cambios en la infraestructura de red.",
     "v": false
    },
    {
     "t": "La VPN da más privacidad que la conexión dial-up, como así también más seguridad que cualquier otro método remoto.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas dos. La de la VPN con suficiente seguridad, varios escenarios y menos privacidad que dial-up junta el beneficio y la consideración de p4. La de HTTPS con las reglas de firewall existentes es su beneficio textual. Es falsa la de HTTPS con cambios de infraestructura: eso es de DirectAccess, y la consideración de HTTPS es justamente que las aplicaciones deben diseñarse para la tunelización. La de DirectAccess con las reglas existentes cruza filas, porque DirectAccess requiere cambios considerables. La de la VPN con más privacidad que dial-up invierte la consideración."
  },
  {
   "id": "m7-q04",
   "seccion": "m7-s2",
   "tema": "Métodos de acceso remoto",
   "pide": "falsas",
   "sobre": "las consideraciones de cada método de acceso remoto",
   "opciones": [
    {
     "t": "La consideración de DirectAccess es que requiere considerables cambios en la infraestructura de la red.",
     "v": true
    },
    {
     "t": "La consideración de la VPN es que las aplicaciones deben ser diseñadas para usar la tunelización.",
     "v": false
    },
    {
     "t": "En la tunelización por HTTPS, las aplicaciones deben ser diseñadas para usar esa tunelización.",
     "v": true
    },
    {
     "t": "La consideración de la tunelización por HTTPS es que da menos privacidad que la conexión dial-up.",
     "v": false
    },
    {
     "t": "Los métodos comparados son cuatro: VPN, dial-up, tunelización por HTTPS y DirectAccess.",
     "v": false
    }
   ],
   "explicacion": "Son falsas tres. La que le pone a la VPN la consideración de las aplicaciones mezcla filas: esa consideración es de la tunelización por HTTPS. La que le pone a HTTPS la menor privacidad también mezcla filas, porque eso se dice de la VPN frente al dial-up. La de los cuatro métodos es falsa porque la tabla de p4 tiene tres (VPN, HTTPS, DirectAccess) y el dial-up sólo aparece como referencia de comparación. Son verdaderas la de DirectAccess con cambios considerables y la de HTTPS con aplicaciones adaptadas."
  },
  {
   "id": "m7-q05",
   "seccion": "m7-s3",
   "tema": "Protocolos de tunelización",
   "pide": "verdaderas",
   "sobre": "los protocolos de tunelización para VPN en Windows Server 2012",
   "opciones": [
    {
     "t": "Windows Server 2012 soporta cuatro protocolos de tunelización: PPTP, L2TP/IPsec, SSTP e IKEv2.",
     "v": true
    },
    {
     "t": "Windows Server 2012 soporta tres protocolos de tunelización: PPTP, L2TP/IPsec y SSTP; IKEv2 es un método de encriptación.",
     "v": false
    },
    {
     "t": "La elección del protocolo se basa en consideraciones de seguridad y en el tipo de sistema operativo del cliente.",
     "v": true
    },
    {
     "t": "La elección del protocolo se basa en la cantidad de usuarios internos y externos que necesitan usar RAS.",
     "v": false
    },
    {
     "t": "Windows Server 2012 soporta cuatro protocolos de tunelización, entre ellos PPTP, SSTP y MS-CHAP v2.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas dos: la de los cuatro protocolos PPTP, L2TP/IPsec, SSTP e IKEv2, y la del criterio de seguridad más sistema operativo del cliente, ambas textuales de p5. Es falsa la de los tres protocolos, porque altera el conteo e IKEv2 sí es uno de los cuatro. La de la cantidad de usuarios es falsa porque ese es un requerimiento del negocio (p3), no un criterio para elegir el protocolo. La que incluye MS-CHAP v2 es falsa porque MS-CHAP v2 es un método de autenticación (p7), no de tunelización."
  },
  {
   "id": "m7-q06",
   "seccion": "m7-s3",
   "tema": "Protocolos y encriptación",
   "pide": "falsas",
   "sobre": "la relación entre protocolos de tunelización y métodos de encriptación",
   "opciones": [
    {
     "t": "Las conexiones PPTP se encriptan con un método que usa los algoritmos RSA y RC4.",
     "v": true
    },
    {
     "t": "Las conexiones SSTP se encriptan con IPSec, que necesita un certificado instalado en el servidor.",
     "v": false
    },
    {
     "t": "Las conexiones L2TP se encriptan con IPSec, según los métodos de encriptación de la cátedra.",
     "v": true
    },
    {
     "t": "Las conexiones L2TP se encriptan con MPPE, como así también las conexiones PPP y PPTP.",
     "v": false
    },
    {
     "t": "Las conexiones SSTP VPN se encriptan con SSL, que necesita un certificado instalado en el servidor.",
     "v": true
    }
   ],
   "explicacion": "Son falsas dos. La de SSTP con IPSec es falsa porque SSTP se encripta con SSL, y el certificado en el servidor es un requisito de SSL. La de L2TP con MPPE es falsa porque MPPE encripta PPP y PPTP, y L2TP se encripta con IPSec: la primera mitad de esa afirmación la invalida. Son verdaderas la de PPTP con RSA y RC4 (eso es MPPE), la de L2TP con IPSec y la de SSTP con SSL y certificado, todas de p7."
  },
  {
   "id": "m7-q07",
   "seccion": "m7-s3",
   "tema": "Clasificación de métodos",
   "pide": "verdaderas",
   "sobre": "la clasificación de los métodos vinculados a una VPN",
   "opciones": [
    {
     "t": "PAP, CHAP, MS-CHAP v2 y EAP son métodos de autenticación, no protocolos de tunelización.",
     "v": true
    },
    {
     "t": "MPPE, IPSec y SSL son protocolos de tunelización VPN, no métodos de encriptación de la conexión.",
     "v": false
    },
    {
     "t": "CHAP y EAP son métodos de encriptación, como así también MPPE, IPSec y SSL.",
     "v": false
    },
    {
     "t": "IKEv2 es un método de autenticación en el que el cliente y el servidor negocian un esquema.",
     "v": false
    }
   ],
   "explicacion": "Sólo es verdadera la que clasifica PAP, CHAP, MS-CHAP v2 y EAP como métodos de autenticación, que es como los agrupa p7. Es falsa la que convierte a MPPE, IPSec y SSL en protocolos de tunelización: son métodos de encriptación, y los cuatro protocolos de p5 son PPTP, L2TP/IPsec, SSTP e IKEv2. Es falsa la que pone a CHAP y EAP como métodos de encriptación, aunque la segunda mitad (MPPE, IPSec y SSL) sea verdadera. Es falsa la de IKEv2 negociando un esquema, porque esa es la descripción de EAP. IKEv2 es un protocolo de tunelización."
  },
  {
   "id": "m7-q08",
   "seccion": "m7-s3",
   "tema": "Seguridad de los túneles",
   "pide": "verdaderas",
   "sobre": "la encriptación de los túneles VPN",
   "opciones": [
    {
     "t": "La necesidad de un certificado instalado en el servidor corresponde a SSTP, por su encriptación SSL.",
     "v": true
    },
    {
     "t": "L2TP/IPsec se encripta con SSL, como así también SSTP, por eso ambos piden certificado.",
     "v": false
    },
    {
     "t": "La encriptación de un túnel PPTP la provee IPSec, que también encripta los túneles L2TP.",
     "v": false
    },
    {
     "t": "Los túneles L2TP y los SSTP no se encriptan con el mismo método de encriptación.",
     "v": true
    },
    {
     "t": "De los cuatro protocolos soportados, SSTP es el único que no requiere certificado.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas dos. La del certificado ligado a SSTP por SSL es verdadera, y también la que dice que L2TP y SSTP usan métodos distintos (IPSec y SSL, p7). La de L2TP/IPsec con SSL es falsa porque L2TP se encripta con IPSec. La de PPTP con IPSec es falsa porque PPTP se encripta con MPPE, aunque la segunda mitad (IPSec para L2TP) sea verdadera. La de SSTP como único protocolo sin certificado invierte la polaridad: es el único al que el material le pide certificado."
  },
  {
   "id": "m7-q09",
   "seccion": "m7-s4",
   "tema": "Métodos de autenticación",
   "pide": "verdaderas",
   "sobre": "los métodos de autenticación para acceso remoto",
   "opciones": [
    {
     "t": "PAP es ampliamente soportado y usa contraseñas en texto plano, por lo que es poco seguro.",
     "v": true
    },
    {
     "t": "CHAP es un protocolo de autenticación desafío-respuesta, más seguro que PAP.",
     "v": true
    },
    {
     "t": "MS-CHAP v2 es un esquema en el que el cliente y el servidor negocian un esquema de autenticación.",
     "v": false
    },
    {
     "t": "EAP usa contraseñas en texto plano, pero es ampliamente soportado por distintos vendedores.",
     "v": false
    },
    {
     "t": "EAP es un fuerte esquema en el que un cliente y un servidor negocian un esquema de autenticación.",
     "v": true
    }
   ],
   "explicacion": "Son verdaderas tres: PAP con texto plano y poco seguro, CHAP como desafío-respuesta más seguro que PAP, y EAP como fuerte esquema negociado, las tres textuales de p7. Es falsa la que dice que MS-CHAP v2 negocia el esquema: eso es de EAP, y MS-CHAP v2 es una autenticación mutua entre servidor y cliente. Es falsa la de EAP con texto plano, porque le pega a EAP el atributo de PAP. Ser usado por distintos vendedores, en cambio, se dice de CHAP."
  },
  {
   "id": "m7-q10",
   "seccion": "m7-s4",
   "tema": "Criterios de autenticación y encriptación",
   "pide": "falsas",
   "sobre": "la selección de autenticación y encriptación en acceso remoto",
   "opciones": [
    {
     "t": "Se debe elegir el conjunto de métodos más seguro y fuerte que pueda ser soportado por la red que se quiere conectar.",
     "v": true
    },
    {
     "t": "Los métodos de autenticación basados en contraseñas son los más fuertes y se recomiendan en todos los escenarios.",
     "v": false
    },
    {
     "t": "El tipo de encriptación a elegir depende en gran medida del tipo de conexión que se va a usar.",
     "v": true
    },
    {
     "t": "El tipo de encriptación depende sólo del sistema operativo del cliente, y no del tipo de conexión a usar.",
     "v": false
    },
    {
     "t": "MS-CHAP v2 es un proceso de autenticación mutua entre el servidor y el cliente.",
     "v": true
    }
   ],
   "explicacion": "Son falsas dos. La de las contraseñas como los métodos más fuertes invierte p6, que dice que no son los más «fuertes» y que en determinados escenarios no se recomiendan. La de la encriptación que depende sólo del sistema operativo es falsa: p6 dice que depende en gran medida del tipo de conexión, y el sistema operativo del cliente es el criterio para elegir el protocolo de tunelización (p5). Son verdaderas el criterio del conjunto más seguro soportado por la red, la dependencia del tipo de conexión y MS-CHAP v2 como autenticación mutua."
  },
  {
   "id": "m7-q11",
   "seccion": "m7-s4",
   "tema": "Métodos de encriptación",
   "pide": "verdaderas",
   "sobre": "los métodos de encriptación",
   "opciones": [
    {
     "t": "MPPE usa algoritmos RSA y RC4 para encriptar conexiones PPP y PPTP.",
     "v": true
    },
    {
     "t": "MPPE se usa para encriptar las conexiones L2TP y necesita un certificado instalado en el servidor.",
     "v": false
    },
    {
     "t": "IPSec se usa para encriptar conexiones SSTP VPN, como así también las conexiones PPTP.",
     "v": false
    },
    {
     "t": "SSL se usa para encriptar conexiones SSTP VPN y necesita un certificado instalado en el servidor.",
     "v": true
    },
    {
     "t": "SSL es un método de autenticación desafío-respuesta, más seguro que PAP.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas dos: MPPE con RSA y RC4 para PPP y PPTP, y SSL para SSTP con certificado en el servidor, ambas de p7. Es falsa la de MPPE para L2TP con certificado, porque L2TP se encripta con IPSec y el certificado es requisito de SSL. Es falsa la de IPSec para SSTP y PPTP, porque IPSec encripta L2TP. Es falsa la de SSL como desafío-respuesta, porque esa es la descripción de CHAP, que es un método de autenticación, no de encriptación."
  },
  {
   "id": "m7-q12",
   "seccion": "m7-s5",
   "tema": "Estrategias de implementación RAS",
   "pide": "verdaderas",
   "sobre": "las estrategias de implementación de un servidor RAS",
   "opciones": [
    {
     "t": "Dentro de hardware se considera determinar la capacidad requerida y seleccionar el proveedor de servicio adecuado.",
     "v": true
    },
    {
     "t": "Verificar que los clientes tengan el hardware apropiado es una consideración de hardware del servidor RAS.",
     "v": true
    },
    {
     "t": "Verificar que los clientes tengan el hardware apropiado es una consideración de usuario, no de hardware.",
     "v": false
    },
    {
     "t": "Una consideración de ubicación es evaluar la combinación de los roles de Servidor de Acceso Remoto y Firewall.",
     "v": true
    },
    {
     "t": "Seleccionar la tecnología del servidor de acceso remoto es una consideración de ubicación del servidor VPN.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas tres. La capacidad requerida y el proveedor de servicio están en la fila de hardware de p8. Verificar el hardware de los clientes también está en hardware, aunque mencione a los clientes. Combinar los roles de acceso remoto y firewall está en ubicación. Es falsa la que pasa el hardware de los clientes a la fila de usuario: suena lógico, pero la diapositiva lo pone en hardware. Es falsa la de la tecnología del servidor como ubicación, porque seleccionar la tecnología del servidor también es de hardware."
  },
  {
   "id": "m7-q13",
   "seccion": "m7-s5",
   "tema": "Ubicación y usuario",
   "pide": "falsas",
   "sobre": "la ubicación del servidor VPN y las consideraciones de usuario",
   "opciones": [
    {
     "t": "El servidor de acceso remoto puede ubicarse en tres posiciones: en el borde del firewall, en la red perimetral o en la intranet.",
     "v": false
    },
    {
     "t": "Las posiciones posibles del servidor de acceso remoto son en el borde del firewall o en la red perimetral.",
     "v": true
    },
    {
     "t": "Asegurar que sólo los usuarios autorizados puedan iniciar la conexión es una consideración de usuario.",
     "v": true
    },
    {
     "t": "Considerar el esfuerzo administrativo de mantener múltiples conexiones es una consideración de hardware.",
     "v": false
    },
    {
     "t": "Determinar cómo se distribuirán las distintas configuraciones de clientes es una consideración de usuario.",
     "v": true
    }
   ],
   "explicacion": "Son falsas dos. La de las tres posiciones altera el conteo: p8 da dos posiciones, en el borde del firewall y en la red perimetral, y la intranet no es una de ellas. La del esfuerzo administrativo como consideración de hardware cambia de fila un ítem que pertenece a usuario. Son verdaderas las dos posiciones, la de asegurar que sólo inicien la conexión los usuarios autorizados y la distribución de configuraciones de clientes, que también está en la fila de usuario."
  },
  {
   "id": "m7-q14",
   "seccion": "m7-s6",
   "tema": "NAP: evaluación del intento",
   "pide": "verdaderas",
   "sobre": "la evaluación de un intento de conexión según el diagrama de políticas de acceso a la red",
   "opciones": [
    {
     "t": "Si no hay políticas para procesar, el intento de conexión se rechaza.",
     "v": true
    },
    {
     "t": "Si el intento no coincide con las condiciones de una política, se pasa a evaluar la siguiente política.",
     "v": true
    },
    {
     "t": "Si el permiso de la cuenta está en Deny Access, el intento se acepta igual cuando coincide con la política.",
     "v": false
    },
    {
     "t": "Si la cuenta tiene Allow Access, se evalúa igualmente el permiso de la política antes de revisar el perfil.",
     "v": false
    },
    {
     "t": "Aun con permiso concedido, se rechaza si no coincide con la configuración del objeto usuario y del perfil.",
     "v": true
    }
   ],
   "explicacion": "Son verdaderas tres. Sin políticas para procesar se va a «Reject connection attempt». Si no coinciden las condiciones se va a «Go to next policy». Al final, si no coinciden el objeto usuario y el perfil, se rechaza. Es falsa la de Deny Access aceptado, porque con Deny Access en la cuenta el diagrama de p9 rechaza aunque la política coincida. Es falsa la de Allow Access con evaluación del permiso de la política: con Allow Access en la cuenta se pasa directo a la verificación del perfil."
  },
  {
   "id": "m7-q15",
   "seccion": "m7-s6",
   "tema": "NAP: evaluación del intento",
   "pide": "falsas",
   "sobre": "el orden de evaluación de las políticas de acceso a la red",
   "opciones": [
    {
     "t": "El permiso de acceso remoto de la cuenta se evalúa después de verificar que el intento coincide con las condiciones.",
     "v": true
    },
    {
     "t": "Si una política coincide con el intento pero lo rechaza, el servidor continúa evaluando la política siguiente.",
     "v": false
    },
    {
     "t": "Si no queda ninguna política por procesar, el intento de conexión se acepta por defecto en el servidor.",
     "v": false
    },
    {
     "t": "Si la cuenta no está en Allow Access y la política está en Deny remote access permission, se rechaza.",
     "v": true
    }
   ],
   "explicacion": "Son falsas dos. La de seguir con la política siguiente después de un rechazo es falsa: en el diagrama de p9 sólo se pasa a la siguiente cuando no coinciden las condiciones, y una vez que una coincide la decisión se toma con esa. La de aceptar por defecto cuando no quedan políticas invierte la polaridad, porque el diagrama rechaza. Son verdaderas la del permiso de la cuenta evaluado después de las condiciones y la del rechazo por el permiso de la política cuando la cuenta no tiene Allow Access."
  },
  {
   "id": "m7-q16",
   "seccion": "m7-s7",
   "tema": "Roles RADIUS",
   "pide": "verdaderas",
   "sobre": "los roles RADIUS de Windows Server",
   "opciones": [
    {
     "t": "Windows Server soporta 2 roles para las funciones de servidor RADIUS: Servidor RADIUS y Proxy RADIUS.",
     "v": true
    },
    {
     "t": "Windows Server soporta 3 roles RADIUS: el Servidor RADIUS, el Proxy RADIUS y el Cliente RADIUS.",
     "v": false
    },
    {
     "t": "El servidor RADIUS administra en forma centralizada autenticación, autorización y estadísticas.",
     "v": true
    },
    {
     "t": "El proxy RADIUS administra en forma centralizada la autorización y reenvía sólo las estadísticas.",
     "v": false
    },
    {
     "t": "El proxy RADIUS reenvía mensajes de autenticación y estadísticas a un servidor RADIUS centralizado.",
     "v": true
    }
   ],
   "explicacion": "Son verdaderas tres: los 2 roles servidor y proxy, el servidor que administra en forma centralizada autenticación, autorización y estadísticas, y el proxy que reenvía autenticación y estadísticas a un servidor centralizado, todo textual de p10. Es falsa la de los 3 roles, porque el cliente RADIUS no es un rol de Windows Server: es el servidor de acceso a la red (AP, switch, VPN, dial-up) de p11. Es falsa la del proxy que administra la autorización, porque mezcla las tareas del servidor con el reenvío del proxy."
  },
  {
   "id": "m7-q17",
   "seccion": "m7-s7",
   "tema": "Servidor RADIUS",
   "pide": "falsas",
   "sobre": "el servidor RADIUS",
   "opciones": [
    {
     "t": "Administra en forma centralizada conexiones inalámbricas, de switches de acceso, dial-up y VPN.",
     "v": true
    },
    {
     "t": "Administra la autenticación y la autorización en forma centralizada, pero no lleva estadísticas de conexiones.",
     "v": false
    },
    {
     "t": "Administra en forma centralizada las conexiones VPN y dial-up, pero no las inalámbricas ni las de switches.",
     "v": false
    },
    {
     "t": "RADIUS significa Remote Authentication Dial-in User Service, según la diapositiva de la cátedra.",
     "v": true
    },
    {
     "t": "Con la política predeterminada, el NPS actúa como un servidor RADIUS que autentica localmente.",
     "v": true
    }
   ],
   "explicacion": "Son falsas dos, las dos con la estructura «…, pero no…». La que dice que el servidor no lleva estadísticas es falsa, porque p10 le da tres tareas: autenticación, autorización y estadísticas. La que excluye las conexiones inalámbricas y de switches es falsa, porque p10 enumera inalámbricas, switches de acceso, dial-up y VPN. Son verdaderas la enumeración completa de conexiones, la expansión de la sigla RADIUS de p10 y la política predeterminada que usa NPS como servidor RADIUS local (p13)."
  },
  {
   "id": "m7-q18",
   "seccion": "m7-s7",
   "tema": "Servidor vs proxy",
   "pide": "verdaderas",
   "sobre": "la diferencia entre servidor y proxy RADIUS",
   "opciones": [
    {
     "t": "El proxy RADIUS no es el que decide: reenvía los mensajes hacia un servidor RADIUS centralizado.",
     "v": true
    },
    {
     "t": "El servidor RADIUS reenvía los mensajes de autenticación hacia un proxy RADIUS centralizado.",
     "v": false
    },
    {
     "t": "El proxy RADIUS es el propio equipo de acceso a la red, como un access point o un servidor VPN.",
     "v": false
    },
    {
     "t": "Un NPS que redirige el requerimiento de conexión a otro autenticador RADIUS cumple la función de proxy.",
     "v": true
    },
    {
     "t": "El servidor RADIUS sólo maneja conexiones VPN, y las conexiones inalámbricas las maneja el proxy.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas dos. El proxy reenvía hacia un servidor centralizado, según p10. Un NPS que «redirige a otro Autenticador RADIUS» (p13) está haciendo de proxy. Es falsa la que invierte los papeles, con el servidor reenviando a un proxy centralizado: el centralizado es el servidor. Es falsa la del proxy como equipo de acceso a la red, porque el access point o el servidor VPN es el cliente RADIUS (p11). Es falsa la del servidor que sólo maneja VPN, porque inventa una restricción: el servidor maneja también inalámbricas, switches y dial-up."
  },
  {
   "id": "m7-q19",
   "seccion": "m7-s7",
   "tema": "Proxy RADIUS",
   "pide": "falsas",
   "sobre": "el proxy RADIUS y el servidor RADIUS",
   "opciones": [
    {
     "t": "El proxy RADIUS reenvía mensajes de autenticación, pero no reenvía los mensajes de estadísticas.",
     "v": false
    },
    {
     "t": "El servidor RADIUS administra en forma centralizada las estadísticas de las conexiones VPN y dial-up.",
     "v": true
    },
    {
     "t": "Tanto el servidor RADIUS como el proxy RADIUS son roles que soporta Windows Server.",
     "v": true
    },
    {
     "t": "El proxy RADIUS reenvía mensajes a un servidor RADIUS local, nunca a uno centralizado.",
     "v": false
    },
    {
     "t": "Las conexiones de switches de acceso están entre las que administra un servidor RADIUS.",
     "v": true
    }
   ],
   "explicacion": "Son falsas dos. La del proxy que no reenvía estadísticas es falsa, porque p10 dice que reenvía mensajes de autenticación y estadísticas: la segunda mitad la invalida. La del proxy que nunca reenvía a uno centralizado invierte la definición, que dice «a un servidor RADIUS centralizado». Son verdaderas la de las estadísticas de VPN y dial-up administradas por el servidor, la de los dos roles soportados por Windows Server y la de los switches de acceso entre las conexiones que administra el servidor."
  },
  {
   "id": "m7-q20",
   "seccion": "m7-s7",
   "tema": "Tareas del servidor RADIUS",
   "pide": "verdaderas",
   "sobre": "las tareas que la cátedra le atribuye al servidor RADIUS",
   "opciones": [
    {
     "t": "La autenticación de las conexiones inalámbricas y de los switches de acceso.",
     "v": true
    },
    {
     "t": "La autorización y las estadísticas de las conexiones dial-up y de las VPN.",
     "v": true
    },
    {
     "t": "El reenvío de los mensajes de autenticación hacia otro servidor centralizado.",
     "v": false
    },
    {
     "t": "La encriptación de las conexiones PPTP usando los algoritmos RSA y RC4.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas dos: la autenticación de las conexiones inalámbricas y de switches, y la autorización y estadísticas de dial-up y VPN, porque p10 le asigna al servidor autenticación, autorización y estadísticas de esos cuatro tipos de conexión. Es falsa la del reenvío hacia otro servidor centralizado, porque esa es la función del proxy RADIUS. Es falsa la de la encriptación de PPTP con RSA y RC4, porque eso lo hace MPPE (p7), un método de encriptación que no tiene nada que ver con el rol RADIUS."
  },
  {
   "id": "m7-q21",
   "seccion": "m7-s8",
   "tema": "Clientes RADIUS",
   "pide": "verdaderas",
   "sobre": "los clientes RADIUS",
   "opciones": [
    {
     "t": "Los access points inalámbricos son clientes RADIUS.",
     "v": true
    },
    {
     "t": "Los switches de autenticación 802.1x son clientes RADIUS.",
     "v": true
    },
    {
     "t": "La computadora del usuario que crea la conexión VPN es el cliente RADIUS.",
     "v": false
    },
    {
     "t": "Los servidores VPN y los servidores dial-up son clientes RADIUS.",
     "v": true
    },
    {
     "t": "Los clientes RADIUS son servidores de acceso a la red, pero no incluyen los dial-up.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas tres: access points inalámbricos, switches de autenticación 802.1x y servidores VPN y dial-up, que son los cuatro ejemplos de p11. Es falsa la que pone como cliente RADIUS a la computadora del usuario: esa PC es cliente VPN, y el cliente RADIUS es el servidor de acceso a la red que le consulta al servidor RADIUS (en el TP7, el router configurado como VPN Server). Es falsa la que excluye a los servidores dial-up, porque p11 los nombra."
  },
  {
   "id": "m7-q22",
   "seccion": "m7-s8",
   "tema": "Cuándo usar proxy",
   "pide": "verdaderas",
   "sobre": "los casos en los que se requiere un proxy RADIUS",
   "opciones": [
    {
     "t": "Cuando se proveen a terceros servicios de acceso dial-up, inalámbrico o VPN para que los autentiquen servidores RADIUS.",
     "v": true
    },
    {
     "t": "Cuando hay que otorgar autenticación y autorización a usuarios que no están en Active Directory.",
     "v": true
    },
    {
     "t": "Cuando todos los usuarios están en Active Directory y se autentican localmente en el propio NPS.",
     "v": false
    },
    {
     "t": "Cuando se necesita balance de carga entre múltiples RADIUS Server.",
     "v": true
    },
    {
     "t": "Cuando hay que autenticar contra una base de datos Windows, pero no contra una base que no sea Windows.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas tres: el servicio a terceros, los usuarios que no están en Active Directory y el balance de carga entre múltiples servidores, casos textuales de p11. Es falsa la de los usuarios que están en AD y se autentican localmente, porque ese es el caso de la política predeterminada, que usa NPS como servidor RADIUS local y no necesita proxy (p13). Es falsa la que excluye la base no Windows: el tercer caso de p11 es justamente una base de datos que no es Windows."
  },
  {
   "id": "m7-q23",
   "seccion": "m7-s8",
   "tema": "Cuándo usar proxy",
   "pide": "falsas",
   "sobre": "la necesidad de un proxy RADIUS",
   "opciones": [
    {
     "t": "El proxy RADIUS se requiere en tres casos: servicio a terceros, usuarios fuera de AD y balance de carga.",
     "v": false
    },
    {
     "t": "Uno de los casos es otorgar autenticación y autorización con una base de datos que no es Windows.",
     "v": true
    },
    {
     "t": "El proxy se requiere para autenticar usuarios de Active Directory, como así también para cifrar SSTP.",
     "v": false
    },
    {
     "t": "El balance de carga entre múltiples servidores RADIUS es uno de los casos que requieren proxy.",
     "v": true
    },
    {
     "t": "El acceso VPN provisto a terceros para que lo autentiquen servidores RADIUS requiere un proxy.",
     "v": true
    }
   ],
   "explicacion": "Son falsas dos. La de los tres casos altera el conteo, porque p11 da cuatro (terceros, fuera de AD, base no Windows y balance de carga): le falta la base no Windows. La de autenticar usuarios de AD y cifrar SSTP es falsa en sus dos mitades: los usuarios de AD se autentican localmente sin proxy, y SSTP se cifra con SSL. Son verdaderas la de la base no Windows, la del balance de carga y la del servicio a terceros."
  },
  {
   "id": "m7-q24",
   "seccion": "m7-s8",
   "tema": "Componentes RADIUS",
   "pide": "verdaderas",
   "sobre": "los componentes de una solución RADIUS",
   "opciones": [
    {
     "t": "Un servidor VPN puede actuar como cliente RADIUS de un servidor RADIUS centralizado.",
     "v": true
    },
    {
     "t": "El cliente RADIUS es un rol de Windows Server, junto con el servidor y el proxy RADIUS.",
     "v": false
    },
    {
     "t": "Un servidor VPN no puede ser cliente RADIUS, porque él mismo autentica las conexiones.",
     "v": false
    },
    {
     "t": "Los switches de autenticación 802.1x son servidores RADIUS, no clientes RADIUS.",
     "v": false
    },
    {
     "t": "Un servidor dial-up es un servidor de acceso a la red que funciona como cliente RADIUS.",
     "v": true
    }
   ],
   "explicacion": "Son verdaderas dos: el servidor VPN y el servidor dial-up como clientes RADIUS, porque p11 los nombra entre los servidores de acceso a la red. Es falsa la del cliente RADIUS como rol de Windows Server, porque p10 dice que los roles son 2, servidor y proxy. Es falsa la del servidor VPN que no puede ser cliente porque autentica él: inventa una restricción, y en el TP7 el router VPN delega la autenticación en el NPS. Es falsa la de los switches 802.1x como servidores, porque son clientes."
  },
  {
   "id": "m7-q25",
   "seccion": "m7-s8",
   "tema": "Clientes RADIUS",
   "pide": "falsas",
   "sobre": "quiénes son clientes RADIUS",
   "opciones": [
    {
     "t": "Sólo los servidores VPN y dial-up pueden ser clientes RADIUS; los access points inalámbricos no.",
     "v": false
    },
    {
     "t": "Un switch con autenticación 802.1x consulta al servidor RADIUS en calidad de cliente RADIUS.",
     "v": true
    },
    {
     "t": "La cátedra define a los clientes RADIUS como servidores de acceso a la red.",
     "v": true
    },
    {
     "t": "Un servidor VPN que delega la autenticación en el NPS actúa como cliente RADIUS.",
     "v": true
    }
   ],
   "explicacion": "Sólo es falsa la que restringe los clientes a VPN y dial-up: inventa un «sólo» que deja afuera a los access points inalámbricos, que p11 nombra primero. Las otras tres son verdaderas. El switch 802.1x figura entre los clientes de p11. La definición de los clientes como servidores de acceso a la red es textual. El servidor VPN que delega en el NPS es justo el caso del TP7, donde el router configurado como VPN Server se da de alta en RADIUS clients con la template «Router»."
  },
  {
   "id": "m7-q26",
   "seccion": "m7-s9",
   "tema": "Políticas de solicitud de conexión",
   "pide": "verdaderas",
   "sobre": "las políticas de solicitud de conexión",
   "opciones": [
    {
     "t": "Son un conjunto de condiciones y configuraciones para designar el servidor RADIUS que realizará la autenticación y la autorización.",
     "v": true
    },
    {
     "t": "Entre sus condiciones están los protocolos, el tipo de servicio, el tipo de túnel y las restricciones de día y hora.",
     "v": true
    },
    {
     "t": "Entre sus condiciones están la autenticación, las estadísticas y la administración de atributos.",
     "v": false
    },
    {
     "t": "Designan el protocolo de tunelización que usará el cliente VPN para conectarse al servidor.",
     "v": false
    },
    {
     "t": "Entre sus configuraciones están la autenticación, las estadísticas, la administración de atributos y configuraciones avanzadas.",
     "v": true
    }
   ],
   "explicacion": "Son verdaderas tres: la definición textual de p12, la lista de condiciones (protocolos, tipo de servicio, tipo de túnel, día y hora) y la lista de configuraciones (autenticación, estadísticas, atributos, avanzadas). Es falsa la que pone autenticación, estadísticas y atributos como condiciones, porque mueve de columna las configuraciones. Es falsa la que dice que designan el protocolo de tunelización: designan el servidor RADIUS que autentica y autoriza, y el protocolo se elige por seguridad y sistema operativo del cliente (p5)."
  },
  {
   "id": "m7-q27",
   "seccion": "m7-s9",
   "tema": "Condiciones vs configuraciones",
   "pide": "falsas",
   "sobre": "las condiciones y configuraciones de una política de solicitud de conexión",
   "opciones": [
    {
     "t": "El tipo de túnel es una configuración de la política, como así también las restricciones de día y hora.",
     "v": false
    },
    {
     "t": "Las restricciones de día y hora son una de las condiciones de la política de solicitud de conexión.",
     "v": true
    },
    {
     "t": "La autenticación es una condición de la política, pero no es una de sus configuraciones.",
     "v": false
    },
    {
     "t": "La administración de atributos es una de las configuraciones de la política de solicitud.",
     "v": true
    },
    {
     "t": "El tipo de servicio es una de las condiciones de la política de solicitud de conexión.",
     "v": true
    }
   ],
   "explicacion": "Son falsas dos. La del tipo de túnel y las restricciones de día y hora como configuraciones es falsa, porque en p12 las dos son condiciones. La de la autenticación como condición y no configuración invierte las columnas, porque la autenticación es la primera de las configuraciones. Son verdaderas la de las restricciones de día y hora como condición, la de la administración de atributos como configuración y la del tipo de servicio como condición. Las condiciones describen la solicitud y las configuraciones lo que hace el NPS."
  },
  {
   "id": "m7-q28",
   "seccion": "m7-s9",
   "tema": "Política predeterminada",
   "pide": "verdaderas",
   "sobre": "la política predeterminada y la creación de políticas en NPS",
   "opciones": [
    {
     "t": "La política predeterminada usa NPS como servidor RADIUS y procesa toda la autenticación a nivel local.",
     "v": true
    },
    {
     "t": "La política predeterminada redirige todas las solicitudes a otro autenticador RADIUS centralizado.",
     "v": false
    },
    {
     "t": "Para que NPS redirija a otro autenticador RADIUS se necesita crear una política.",
     "v": true
    },
    {
     "t": "Para que NPS autentique localmente con Active Directory se necesita crear una política nueva.",
     "v": false
    },
    {
     "t": "Para usar un grupo de servidores RADIUS se necesita crear una política.",
     "v": true
    }
   ],
   "explicacion": "Son verdaderas tres: la predeterminada con NPS como servidor RADIUS que procesa todo localmente, y la necesidad de crear una política tanto para redirigir como para usar un grupo de servidores, como dice p13. Es falsa la de la predeterminada que redirige, porque invierte lo que hace: procesa localmente. Es falsa la que pide crear una política para la autenticación local con AD, porque ese caso es justamente la solicitud de conexión predeterminada que el NPS ya tiene configurada."
  },
  {
   "id": "m7-q29",
   "seccion": "m7-s9",
   "tema": "Configuraciones de requerimiento",
   "pide": "verdaderas",
   "sobre": "las configuraciones de requerimiento de conexión de NPS",
   "opciones": [
    {
     "t": "Con NPS como servidor RADIUS local, la autenticación se hace localmente usando Active Directory.",
     "v": true
    },
    {
     "t": "Con NPS como servidor RADIUS local, la autenticación se redirige a otra base de datos.",
     "v": false
    },
    {
     "t": "Cuando NPS redirige, el otro RADIUS autentica con el Active Directory del NPS, sin crear política.",
     "v": false
    },
    {
     "t": "Un grupo de servidores RADIUS es cuando un único servidor maneja todos los requerimientos.",
     "v": false
    },
    {
     "t": "Cuando NPS redirige a otro autenticador RADIUS, éste autentica usando otra base de datos.",
     "v": true
    }
   ],
   "explicacion": "Son verdaderas dos: el NPS local que autentica con Active Directory y la redirección a otro autenticador que usa otra base de datos, ambas de p13. Es falsa la del NPS local que redirige a otra base, porque mezcla las dos primeras configuraciones. Es falsa la de la redirección sin crear política y con el AD del NPS, porque p13 dice que hace falta crear una política y que se usa otra base. Es falsa la del grupo con un único servidor, porque el grupo es cuando uno o más servidores RADIUS manejan los requerimientos."
  },
  {
   "id": "m7-q30",
   "seccion": "m7-s9",
   "tema": "Políticas de solicitud en NPS",
   "pide": "falsas",
   "sobre": "el uso de las políticas de solicitud de conexión en NPS",
   "opciones": [
    {
     "t": "Las tres configuraciones de requerimiento (local, redirección y grupo) vienen configuradas por defecto.",
     "v": false
    },
    {
     "t": "La cátedra presenta tres configuraciones de requerimiento de conexión para NPS.",
     "v": true
    },
    {
     "t": "El NPS ya tiene configurada la solicitud de conexión predeterminada, que autentica en forma local.",
     "v": true
    },
    {
     "t": "Las políticas de solicitud de conexión designan qué método de encriptación usa la VPN.",
     "v": false
    },
    {
     "t": "La política predeterminada procesa localmente sólo una parte de las solicitudes y redirige el resto.",
     "v": false
    }
   ],
   "explicacion": "Son falsas tres. La de las tres configuraciones por defecto es falsa, porque sólo la local viene configurada, y redirigir o usar un grupo requiere crear una política. La del método de encriptación es falsa, porque las políticas designan el servidor RADIUS que autentica y autoriza, y la encriptación depende del tipo de conexión (p6). La de procesar sólo una parte es falsa, porque p13 dice que la predeterminada procesa toda la autenticación a nivel local. Son verdaderas la de las tres configuraciones y la de la predeterminada ya configurada."
  },
  {
   "id": "m7-q31",
   "seccion": "m7-s10",
   "tema": "Procesamiento de requerimiento",
   "pide": "verdaderas",
   "sobre": "la configuración del procesamiento de requerimiento de conexión",
   "opciones": [
    {
     "t": "En la autenticación local se usa la base de datos de cuentas local o Active Directory.",
     "v": true
    },
    {
     "t": "En la autenticación local, las políticas de requerimiento de conexión existen en el servidor.",
     "v": true
    },
    {
     "t": "En la autenticación local, las políticas se guardan en un almacén central del RADIUS.",
     "v": false
    },
    {
     "t": "En la autenticación RADIUS hay un almacén central con todas las políticas de req. de conexión.",
     "v": true
    },
    {
     "t": "Los grupos de servidores RADIUS se usan cuando un único RADIUS server maneja los requerimientos.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas tres. La autenticación local con base local o AD y las políticas que existen en el servidor salen de la primera fila de p14. El almacén central con todas las políticas es de la autenticación RADIUS. Es falsa la del almacén central en la autenticación local, porque cambia el lugar donde están las políticas: el almacén central es de la autenticación RADIUS. Es falsa la del grupo con un único servidor, porque p14 dice que se usa cuando más de un RADIUS server puede manejar los requerimientos."
  },
  {
   "id": "m7-q32",
   "seccion": "m7-s10",
   "tema": "Procesamiento de requerimiento",
   "pide": "falsas",
   "sobre": "las configuraciones de procesamiento de requerimiento de conexión",
   "opciones": [
    {
     "t": "En la autenticación local sólo puede usarse Active Directory, nunca la base de cuentas local.",
     "v": false
    },
    {
     "t": "En la autenticación RADIUS el requerimiento se reenvía a un RADIUS server que usa una base de seguridad.",
     "v": true
    },
    {
     "t": "En la autenticación RADIUS, las políticas de requerimiento existen en cada servidor que reenvía.",
     "v": false
    },
    {
     "t": "Los grupos de servidores RADIUS se usan cuando más de un RADIUS server puede manejar los pedidos.",
     "v": true
    }
   ],
   "explicacion": "Son falsas dos. La de la autenticación local sólo con Active Directory inventa un absoluto, porque p14 dice «base de datos de cuentas local o Active Directory». La de las políticas en cada servidor que reenvía es falsa, porque en la autenticación RADIUS el RADIUS mantiene un almacén central con todas las políticas. Son verdaderas la del reenvío a un RADIUS server con una base de datos de seguridad y la del grupo para cuando más de un servidor puede atender."
  },
  {
   "id": "m7-q33",
   "seccion": "m7-s11",
   "tema": "Red perimetral",
   "pide": "verdaderas",
   "sobre": "el diseño de una red perimetral",
   "opciones": [
    {
     "t": "Para elegir qué servicios publicar se auditan los instalados en la red local, las necesidades reales de los usuarios y cómo implementar los imprescindibles.",
     "v": true
    },
    {
     "t": "Para elegir qué servicios publicar, primero se publican todos los servicios de la red local y después se restringen los que sobran.",
     "v": false
    },
    {
     "t": "En el diagrama de la cátedra, el servidor VPN y el servidor Web1 se ubican en la red perimetral.",
     "v": true
    },
    {
     "t": "En el diagrama, el controlador de dominio y el DHCP se ubican en la red perimetral junto al servidor web.",
     "v": false
    },
    {
     "t": "En el diagrama hay un único firewall, ubicado entre Internet y la red perimetral, sin separar la intranet.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas dos: la auditoría en tres pasos (servicios instalados, necesidades reales, cómo implementar los imprescindibles), textual de p15, y la ubicación de VPN y Web1 en la red perimetral según el diagrama. Es falsa la de publicar todo y restringir después, porque invierte el criterio. Es falsa la del DC y el DHCP en la perimetral, porque en el diagrama quedan en la intranet junto con Database, CA y Messaging. Es falsa la del único firewall, porque el diagrama muestra uno entre intranet y perimetral y otro del lado externo."
  },
  {
   "id": "m7-q34",
   "seccion": "m7-s12",
   "tema": "Solución de firewall",
   "pide": "falsas",
   "sobre": "los diseños de solución de firewall",
   "opciones": [
    {
     "t": "La cátedra presenta tres diseños: Muralla, Muralla Multiadaptador y Muralla Doble.",
     "v": true
    },
    {
     "t": "En la Muralla Doble el servidor web queda detrás del segundo firewall, junto con la LAN.",
     "v": false
    },
    {
     "t": "En la Muralla Doble hay dos firewalls en serie y el servidor web queda entre ambos.",
     "v": true
    },
    {
     "t": "La Muralla Multiadaptador usa dos firewalls en serie, con el servidor web entre ellos.",
     "v": false
    },
    {
     "t": "En la Muralla, un solo firewall separa a Internet del servidor web y de la LAN.",
     "v": true
    }
   ],
   "explicacion": "Son falsas dos. La del servidor web detrás del segundo firewall en la Muralla Doble es falsa, porque en el diagrama de p16 el web server queda entre los dos firewalls y la LAN detrás del segundo. La de la Multiadaptador con dos firewalls es falsa, porque le asigna la descripción de la Muralla Doble: la Multiadaptador es un solo firewall con conexiones separadas hacia el web server y la LAN. Son verdaderas los tres diseños, la Muralla Doble con el web entre ambos y la Muralla simple con un solo firewall."
  },
  {
   "id": "m7-q35",
   "seccion": "m7-s13",
   "tema": "Opciones de extranet",
   "pide": "verdaderas",
   "sobre": "las opciones de extranet",
   "opciones": [
    {
     "t": "La VPN, como opción de extranet, es una comunicación encriptada sobre internet.",
     "v": true
    },
    {
     "t": "El servidor web seguro brinda acceso autenticado a un servidor web.",
     "v": true
    },
    {
     "t": "RPC sobre HTTP brinda acceso remoto seguro para una aplicación a través de un gateway.",
     "v": false
    },
    {
     "t": "La implementación de autenticación segura usa Active Directory para aplicaciones web.",
     "v": true
    },
    {
     "t": "El Gateway RDP es una comunicación remota encapsulada en HTTP para aplicaciones.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas tres: la VPN como comunicación encriptada sobre internet, el servidor web seguro como acceso autenticado a un servidor web y la autenticación segura con Active Directory para aplicaciones web, todas textuales de p17. Es falsa la de RPC sobre HTTP como acceso seguro a una aplicación, porque esa es la descripción del Gateway RDP. Es falsa la del Gateway RDP encapsulado en HTTP, porque esa es la descripción de RPC sobre HTTP. Las dos falsas intercambian las filas."
  },
  {
   "id": "m7-q36",
   "seccion": "m7-s14",
   "tema": "Componentes de DirectAccess",
   "pide": "verdaderas",
   "sobre": "los componentes de DirectAccess",
   "opciones": [
    {
     "t": "El DirectAccess Server se comunica con los clientes externos mediante IPv6/IPSEC.",
     "v": true
    },
    {
     "t": "El DirectAccess Server se comunica con los clientes externos por PPTP con encriptación MPPE.",
     "v": false
    },
    {
     "t": "En la red interna del diagrama están el DC AD DS con DNS, el NLS y el servidor PKI.",
     "v": true
    },
    {
     "t": "NRPT / CONSEC se ubica en el DirectAccess Server y no en los clientes externos.",
     "v": false
    },
    {
     "t": "DirectAccess es el quinto protocolo de tunelización VPN que soporta Windows Server 2012.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas dos: el enlace IPv6/IPSEC entre el DirectAccess Server y los clientes externos, y la presencia del DC AD DS con DNS, el NLS y el servidor PKI en la red interna, según el diagrama de p18. Es falsa la de PPTP con MPPE, porque ese es el túnel VPN de p5 y p7, no el de DirectAccess. Es falsa la de NRPT / CONSEC en el servidor, porque en el diagrama está dibujado en el cliente externo. Es falsa la de DirectAccess como quinto protocolo: Windows Server 2012 soporta cuatro, y DirectAccess es un método de acceso remoto (p4)."
  },
  {
   "id": "m7-q37",
   "seccion": "m7-s14",
   "tema": "DirectAccess como método",
   "pide": "falsas",
   "sobre": "DirectAccess como método de acceso remoto",
   "opciones": [
    {
     "t": "Permite una conexión confiable entre la red interna y una computadora remota.",
     "v": true
    },
    {
     "t": "No requiere cambios en la infraestructura, porque usa las reglas de firewall existentes.",
     "v": false
    },
    {
     "t": "Requiere considerables cambios en la infraestructura de la red de la organización.",
     "v": true
    },
    {
     "t": "Da menos privacidad que dial-up, como así también exige que las aplicaciones usen HTTPS.",
     "v": false
    },
    {
     "t": "Uno de sus pasos de diseño es dimensionar el servidor para la infraestructura de red.",
     "v": true
    }
   ],
   "explicacion": "Son falsas dos. La de no requerir cambios porque usa las reglas existentes es falsa, porque le pega a DirectAccess el beneficio de la tunelización por HTTPS y niega su consideración, que según p4 es requerir cambios considerables. La de menos privacidad que dial-up y aplicaciones HTTPS junta la consideración de la VPN y la de HTTPS. Son verdaderas la conexión confiable, los cambios considerables en la infraestructura y el dimensionamiento del servidor, que es el tercer paso de diseño de p19."
  },
  {
   "id": "m7-q38",
   "seccion": "m7-s14",
   "tema": "Diseño de DirectAccess",
   "pide": "verdaderas",
   "sobre": "los pasos para diseñar DirectAccess (no los de configuración)",
   "opciones": [
    {
     "t": "Definir el alcance del proyecto.",
     "v": true
    },
    {
     "t": "Determinar los requerimientos de red.",
     "v": true
    },
    {
     "t": "Dimensionar el servidor DirectAccess para la infraestructura de red.",
     "v": true
    },
    {
     "t": "Diseñar los servidores web y la infraestructura PKI.",
     "v": true
    },
    {
     "t": "Instalar y configurar un controlador de dominio y DNS.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas cuatro, que son los cuatro pasos de diseño de p19: definir el alcance, determinar los requerimientos de red, dimensionar el servidor DirectAccess y diseñar los servidores web y la PKI. Es falsa la de instalar y configurar el controlador de dominio y el DNS. Es un paso real, pero del otro listado: es el primero de los pasos de configuración de p21 (DC y DNS, PKI, servidor, clientes). Es el mecanismo de cambio de ámbito: la afirmación existe, pero en la lista equivocada."
  },
  {
   "id": "m7-q39",
   "seccion": "m7-s15",
   "tema": "Infraestructura de DirectAccess",
   "pide": "verdaderas",
   "sobre": "la infraestructura de DirectAccess",
   "opciones": [
    {
     "t": "Incluye directivas de grupo (GPO) para configurar DirectAccess.",
     "v": true
    },
    {
     "t": "Incluye tecnología de transición IPv6 permitida a través del firewall.",
     "v": true
    },
    {
     "t": "Incluye un DNS configurado sobre Windows Server 2012 o 2008 R2.",
     "v": true
    },
    {
     "t": "Requiere que ICMPv4 e ICMPv6 request estén bloqueados en el firewall.",
     "v": false
    },
    {
     "t": "Incluye Active Directory y, opcionalmente, infraestructura PKI.",
     "v": true
    }
   ],
   "explicacion": "Son verdaderas cuatro: las GPO para configurar DirectAccess, la tecnología de transición IPv6 permitida en el firewall, el DNS sobre Windows Server 2012 o 2008 R2, y Active Directory con PKI opcional, todo de p20. Sólo es falsa la de ICMP bloqueado, porque invierte la polaridad: p20 pide que la tecnología de transición IPv6, ICMPv4 e ICMPv6 request sean permitidos a través del firewall. Bloquearlos impediría la conectividad que DirectAccess necesita."
  },
  {
   "id": "m7-q40",
   "seccion": "m7-s15",
   "tema": "Configuración de DirectAccess",
   "pide": "falsas",
   "sobre": "los pasos para configurar un servidor DirectAccess",
   "opciones": [
    {
     "t": "El primer paso es configurar el servidor DirectAccess y después el controlador de dominio.",
     "v": false
    },
    {
     "t": "El primer paso es instalar y configurar un controlador de dominio y un servidor DNS.",
     "v": true
    },
    {
     "t": "La infraestructura de PKI se configura antes que el servidor DirectAccess.",
     "v": true
    },
    {
     "t": "Al final se prueba el acceso desde internet, pero no desde la intranet.",
     "v": false
    },
    {
     "t": "El último paso es configurar los clientes DirectAccess y probar el acceso.",
     "v": true
    }
   ],
   "explicacion": "Son falsas dos. La que empieza por el servidor DirectAccess invierte el orden de p21, que es DC y DNS, después PKI, después el servidor y al final los clientes. La de probar sólo desde internet es falsa, porque p21 pide probar el acceso desde internet y desde intranet: la cláusula «pero no» la invalida. Son verdaderas el DC con DNS como primer paso, la PKI antes del servidor y los clientes con la prueba como último paso."
  },
  {
   "id": "m7-r01",
   "seccion": "m7-sp",
   "tema": "Función del servidor RADIUS",
   "pide": "cuales",
   "sobre": "Una universidad instala Access Point en todos sus edificios y quiere que cada intento de conexión inalámbrica se valide con las cuentas que ya tiene en Active Directory, sin cargar usuarios en cada Access Point. ¿Qué función o funciones cumple el servidor RADIUS en ese diseño?",
   "opciones": [
    {
     "t": "Recibe los pedidos de autenticación que le mandan los Access Point y los resuelve consultando las cuentas de Active Directory.",
     "v": true
    },
    {
     "t": "Guarda en su propia base de datos una copia de las cuentas de Active Directory para autenticar sin consultar al controlador.",
     "v": false
    },
    {
     "t": "Asigna una dirección IP dinámica a todos los equipos de la red, tanto a los inalámbricos como a los conectados por cable.",
     "v": false
    },
    {
     "t": "Reemplaza a los Access Point como punto de conexión, de modo que los usuarios inalámbricos se asocian directamente a él.",
     "v": false
    }
   ],
   "explicacion": "Sólo es correcta la de recibir los pedidos de los Access Point y resolverlos contra Active Directory: el RADIUS es una «pasarela» que redirecciona a la base de directorio configurada. Lo de guardar una copia en su propia base es falso, porque para el profesor un servidor RADIUS «no tiene una base de datos. Nunca». Asignar IP a todos los equipos es tarea del DHCP y es un absoluto. Y el RADIUS no reemplaza al Access Point: el Access Point es el cliente RADIUS que le consulta."
  },
  {
   "id": "m7-r02",
   "seccion": "m7-sp",
   "tema": "Autorización y estadísticas RADIUS",
   "pide": "cuales",
   "sobre": "Recursos Humanos autorizó a un empleado a trabajar desde su casa por VPN y quiere saber cuántas horas estuvo conectado y qué tráfico generó. ¿Qué afirmación o afirmaciones sobre el servidor RADIUS son correctas en este caso?",
   "opciones": [
    {
     "t": "Además de autenticar, el servidor RADIUS lleva las estadísticas de las conexiones, que permiten ver el tiempo conectado y el tráfico.",
     "v": true
    },
    {
     "t": "Después de autenticar, decide si deja pasar o no la conexión, que es la autorización que también administra en forma centralizada.",
     "v": true
    },
    {
     "t": "El servidor RADIUS sólo autentica: las estadísticas de conexión las lleva exclusivamente el cliente VPN instalado en la casa del empleado.",
     "v": false
    },
    {
     "t": "Para obtener esos datos hace falta un proxy RADIUS, porque el servidor RADIUS reenvía las estadísticas pero no las administra.",
     "v": false
    }
   ],
   "explicacion": "Son correctas dos: la de las estadísticas y la de la autorización. El profesor usó justamente este caso: el RADIUS «lleva todas las estadísticas», para ver «cuántas horas estuvo conectado y realmente qué tráfico hay», y la autorización es «los dejo pasar o no los dejo pasar». Es falsa la que dice que sólo autentica y que las estadísticas las lleva exclusivamente el cliente VPN, porque p10 le da las tres tareas al servidor. También es falsa la del proxy: el que reenvía es el proxy, y el que administra es el servidor."
  },
  {
   "id": "m7-r03",
   "seccion": "m7-sp",
   "tema": "Caso con RADIUS externo",
   "pide": "cuales",
   "sobre": "Una empresa asociada guarda las cuentas de sus usuarios en un servidor RADIUS propio. NOA necesita que su NPS reciba las solicitudes de esos usuarios y las mande a ese servidor RADIUS externo para que los autentique. ¿Cuál de las siguientes afirmaciones describe correctamente la configuración que necesita?",
   "opciones": [
    {
     "t": "El NPS tiene que redirigir esas solicitudes a otro autenticador RADIUS, y para eso hay que crear una política de solicitud de conexión.",
     "v": true
    },
    {
     "t": "Alcanza con la política de solicitud de conexión predeterminada, que manda por defecto todas las solicitudes a servidores RADIUS externos.",
     "v": false
    },
    {
     "t": "El NPS tiene que autenticar localmente a esos usuarios contra Active Directory y evitar conectarse a un servidor RADIUS externo.",
     "v": false
    },
    {
     "t": "Hay que dar de alta el servidor RADIUS de la empresa asociada como cliente RADIUS, igual que un Access Point o un servidor VPN.",
     "v": false
    }
   ],
   "explicacion": "La correcta es redirigir a otro autenticador RADIUS creando una política: p13 dice que en ese caso «se necesita crear una política». La predeterminada no redirige, procesa todo a nivel local. La que dice autenticar localmente y evitar el RADIUS externo contradice el caso, que pide justamente ese servidor externo: es el mismo tipo de opción que el profesor descartó en el parcial («Esa no va»). Y el RADIUS externo no es un cliente RADIUS, porque los clientes son los equipos de acceso a la red."
  },
  {
   "id": "m7-r04",
   "seccion": "m7-sp",
   "tema": "RADIUS como pasarela",
   "pide": "cuales",
   "sobre": "Un administrador le explica a la gerencia cómo va a funcionar la autenticación RADIUS que va a implementar para los switches, los Access Point y la VPN. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   "opciones": [
    {
     "t": "A los switches, Access Point y servidores VPN administrables se les configura la IP del servidor RADIUS para mandarle cada intento de conexión.",
     "v": true
    },
    {
     "t": "El servidor RADIUS valida las credenciales contra una base de directorio, que en una red Microsoft es Active Directory en un controlador de dominio.",
     "v": true
    },
    {
     "t": "La base de directorio contra la que valida puede ser de otra plataforma, por ejemplo una base de datos Linux, de Oracle o de un mainframe IBM.",
     "v": true
    },
    {
     "t": "Cada switch y cada Access Point guarda una copia de las cuentas y le consulta al RADIUS sólo cuando el usuario no figura en esa copia local.",
     "v": false
    },
    {
     "t": "El servidor RADIUS tiene su propia base de datos de usuarios, independiente del directorio, en la que hay que volver a crear todas las cuentas.",
     "v": false
    }
   ],
   "explicacion": "Son correctas tres, y salen de la explicación del profesor: a los equipos administrables se les configura «la dirección IP mía, yo soy el servidor RADIUS»; el RADIUS redirecciona a la base configurada, que en Microsoft es Active Directory en un controlador de dominio; y esa base también puede ser Linux, Oracle, IBM o mainframe. Es falsa la copia de cuentas en cada switch o Access Point: lo que se busca es centralizar. Y es falsa la base propia del RADIUS, porque «no tiene una base de datos. Nunca»."
  },
  {
   "id": "m7-r05",
   "seccion": "m7-s9",
   "tema": "Grupo de servidores RADIUS",
   "pide": "cuales",
   "sobre": "Una organización tiene tres servidores RADIUS centrales capaces de atender los mismos requerimientos de conexión y quiere que el NPS de la sucursal les reparta las solicitudes. ¿Qué configuración o configuraciones de requerimiento de conexión corresponden?",
   "opciones": [
    {
     "t": "Grupo de Servidores RADIUS, creando la política, porque es el caso en que uno o más servidores RADIUS manejan los requerimientos.",
     "v": true
    },
    {
     "t": "NPS como servidor RADIUS local, que ya tiene la solicitud de conexión predeterminada y reparte la carga sin crear políticas.",
     "v": false
    },
    {
     "t": "Autenticación local, en la que las políticas de requerimiento de conexión existen en cada uno de los tres servidores centrales.",
     "v": false
    },
    {
     "t": "Cliente RADIUS, dando de alta a los tres servidores centrales como switches de autenticación 802.1x en la consola del NPS.",
     "v": false
    }
   ],
   "explicacion": "Sólo corresponde Grupo de Servidores RADIUS: p13 lo define como el caso en que uno o más servidores RADIUS manejan los requerimientos y aclara que hay que crear una política, y p14 dice que se usa cuando más de un RADIUS server puede atenderlos. NPS como servidor local es la predeterminada y autentica él mismo, no reparte. La autenticación local tampoco reparte: autentica en el propio servidor. Y los servidores centrales no son clientes RADIUS, que son los equipos de acceso como Access Point o switches."
  },
  {
   "id": "m7-r06",
   "seccion": "m7-sp",
   "tema": "Granja de servidores RADIUS",
   "pide": "cuales",
   "sobre": "Un NPS funciona como proxy y reenvía las solicitudes de autenticación a una granja de servidores RADIUS. ¿Cuál de las siguientes afirmaciones describe correctamente qué servidor de la granja atiende cada solicitud?",
   "opciones": [
    {
     "t": "Depende de cómo esté configurada la granja, que reparte las solicitudes entre sus servidores, por ejemplo con un algoritmo de Round Robin.",
     "v": true
    },
    {
     "t": "Todos los servidores de la granja procesan la misma solicitud, y el proxy acepta la conexión sólo si todos le responden lo mismo.",
     "v": false
    },
    {
     "t": "La atiende siempre el propio proxy RADIUS, que autentica con su base y usa la granja sólo para guardar las estadísticas.",
     "v": false
    },
    {
     "t": "La elige el usuario al iniciar la conexión, indicando en su cliente VPN qué servidor RADIUS de la granja quiere usar.",
     "v": false
    }
   ],
   "explicacion": "La correcta es que depende de la configuración de la granja: el profesor respondió que «depende de la configuración de la granja de servidores: puede ser al que esté menos ocupado o puede ejecutar un algoritmo de Round Robin». No procesan todos la misma solicitud: se reparte, que es el balance de carga de p11. El proxy no autentica, reenvía (p10), y además el RADIUS no tiene base propia. Y el usuario no elige el servidor: el cliente VPN no habla con el RADIUS, lo hace el equipo de acceso."
  },
  {
   "id": "m7-r07",
   "seccion": "m7-sp",
   "tema": "DirectAccess transparente",
   "pide": "cuales",
   "sobre": "Un gerente viaja con una notebook del dominio que tiene DirectAccess correctamente configurado. ¿Qué afirmación o afirmaciones son correctas sobre cómo accede a los recursos de la empresa?",
   "opciones": [
    {
     "t": "Con sólo tener conectividad a internet e iniciar sesión con su usuario del dominio, ve los recursos compartidos como si estuviera en la red local.",
     "v": true
    },
    {
     "t": "El acceso es transparente para él: no tiene que establecer una conexión VPN, porque DirectAccess no necesita de una VPN para funcionar.",
     "v": true
    },
    {
     "t": "Antes de acceder tiene que conectarse a mano al servidor VPN de la empresa, y recién entonces DirectAccess le habilita los recursos compartidos.",
     "v": false
    },
    {
     "t": "Sólo puede acceder a los recursos del controlador de dominio, porque DirectAccess no llega a los recursos compartidos de los demás servidores.",
     "v": false
    }
   ],
   "explicacion": "Son correctas dos. El profesor dijo que con DirectAccess «lo único que vos tenés que tener es conectividad a internet», te logueás con tu usuario del dominio y ves los accesos como en la red local, y que «es transparente al usuario». A la pregunta de si necesita VPN respondió «absolutamente no», así que es falsa la que obliga a conectarse antes al servidor VPN. También es falsa la que lo limita al controlador de dominio: dijo que se accede «a un recurso compartido de cualquier servidor en el dominio»."
  },
  {
   "id": "m7-r08",
   "seccion": "m7-sp",
   "tema": "Acceso de terceros",
   "pide": "cuales",
   "sobre": "Una empresa quiere darles a sus proveedores y a empresas con convenio acceso a una aplicación interna, controlando el tráfico y con la menor cantidad posible de puertos abiertos. ¿Qué alternativa o alternativas son adecuadas para ese caso?",
   "opciones": [
    {
     "t": "Darles acceso por HTTPS o HTTP con algunas cuentas comodín, de modo que sólo haya que tener abiertos los puertos 80 y 443.",
     "v": true
    },
    {
     "t": "Configurarles DirectAccess en sus equipos, ya que está pensado para que cualquier proveedor o cliente acceda en forma transparente.",
     "v": false
    },
    {
     "t": "Abrir en el firewall todos los puertos que use la aplicación y publicarla en la intranet, al lado del controlador de dominio.",
     "v": false
    },
    {
     "t": "Darlos de alta como clientes RADIUS en el NPS, para que cada proveedor se autentique contra la base de su propia empresa.",
     "v": false
    }
   ],
   "explicacion": "Sólo es adecuado el acceso por HTTPS o HTTP con cuentas comodín: el profesor lo recomendó para convenios, proveedores y clientes, porque «puedo controlar más el tráfico y tengo que tener menos puertos abiertos; solo tengo que tener abierto el 80 y el 443». DirectAccess es para los miembros de la organización, no para terceros. Abrir todos los puertos y publicar en la intranet va contra el pedido del caso. Y un proveedor no es un cliente RADIUS: los clientes RADIUS son equipos de acceso a la red."
  },
  {
   "id": "m7-r09",
   "seccion": "m7-sp",
   "tema": "VPN sitio a sitio",
   "pide": "cuales",
   "sobre": "Una empresa tiene la casa central en Tucumán y una sucursal en Catamarca, y necesita unir las dos redes con un enlace cifrado. ¿Cuál o cuáles de las siguientes alternativas son válidas?",
   "opciones": [
    {
     "t": "Poner un Windows Server detrás del router en cada sitio y establecer entre ellos una VPN sitio a sitio, transparente para la Telco.",
     "v": true
    },
    {
     "t": "Contratarle a la Telco una conexión VPN entre Tucumán y Catamarca, en cuyo caso los Windows Server no intervienen en el enlace.",
     "v": true
    },
    {
     "t": "Con la VPN sitio a sitio entre los dos Windows Server, el enlace cifrado lo gobiernan esos servidores y no se le paga el servicio a la Telco.",
     "v": true
    },
    {
     "t": "Instalar DirectAccess en el servidor de Catamarca, porque es el método pensado para unir las redes completas de dos sucursales.",
     "v": false
    },
    {
     "t": "Configurar un proxy RADIUS en cada sitio, que por sí solo cifra todo el tráfico entre las dos redes sin necesidad de una VPN.",
     "v": false
    }
   ],
   "explicacion": "Son válidas tres, las dos opciones que dio el profesor y el detalle de la primera: dos Windows Server detrás de los routers con una VPN sitio a sitio «transparente para la Telco», con un enlace cifrado «gobernado por esos dos servidores» y sin pagarle a la Telco; o contratarle la VPN a la Telco, donde «ya ahí no actúan los Windows Server». DirectAccess conecta una computadora remota con la red interna (p4), no dos redes. Y un proxy RADIUS reenvía mensajes de autenticación: no cifra el tráfico."
  },
  {
   "id": "m7-r10",
   "seccion": "m7-s2",
   "tema": "Métodos de acceso remoto",
   "pide": "cuales",
   "sobre": "Una empresa compara los métodos de acceso remoto de la cátedra. ¿Cuál o cuáles de las siguientes afirmaciones sobre esos métodos son correctas?",
   "opciones": [
    {
     "t": "La tunelización por HTTPS permite comunicarse a través del firewall con las reglas existentes, pero las aplicaciones tienen que estar diseñadas para eso.",
     "v": true
    },
    {
     "t": "DirectAccess permite una conexión confiable entre la red interna y una computadora remota, pero requiere considerables cambios en la infraestructura.",
     "v": true
    },
    {
     "t": "La VPN es el único método que no requiere ningún cambio en la infraestructura, y además da más privacidad que una conexión dial-up.",
     "v": false
    },
    {
     "t": "DirectAccess usa las reglas de firewall existentes, así que es el método indicado cuando la empresa no quiere tocar esas reglas.",
     "v": false
    }
   ],
   "explicacion": "Son correctas dos, que salen tal cual de la tabla de p4: la de la tunelización por HTTPS con su beneficio y su consideración, y la de DirectAccess con su beneficio y su consideración. Es falsa la de la VPN: la tabla dice que tiene menos privacidad que el dial-up, no más, y lo de «el único método» es un absoluto que la tabla no dice. También es falsa la de DirectAccess con las reglas existentes: ese beneficio es de la tunelización por HTTPS, y DirectAccess es justamente el que pide cambios considerables."
  },
  {
   "id": "m7-r11",
   "seccion": "m7-s3",
   "tema": "Criterio de selección del protocolo",
   "pide": "cuales",
   "sobre": "Un administrador tiene que elegir el protocolo de tunelización para la VPN de Windows Server 2012. ¿Cuál o cuáles de las siguientes afirmaciones describen correctamente el criterio de selección de la cátedra?",
   "opciones": [
    {
     "t": "Se basa en consideraciones de seguridad y en el tipo de sistema operativo cliente que se quiere conectar al servidor.",
     "v": true
    },
    {
     "t": "Se basa en la cantidad de usuarios internos y externos, y también de grupos, que necesitan usar el acceso remoto.",
     "v": false
    },
    {
     "t": "Se basa exclusivamente en el sistema operativo del cliente, porque los cuatro protocolos ofrecen la misma seguridad.",
     "v": false
    },
    {
     "t": "Se basa en la capacidad requerida y en el proveedor de servicio, que son las consideraciones de hardware del servidor.",
     "v": false
    }
   ],
   "explicacion": "Sólo es correcta la de seguridad más sistema operativo del cliente, textual de p5. La cantidad de usuarios internos, externos y grupos es un requerimiento del negocio (p3), no el criterio para elegir el protocolo. La que dice «exclusivamente» el sistema operativo está incompleta a propósito: le saca la seguridad, que es el otro criterio. Y la capacidad requerida y el proveedor de servicio son consideraciones de hardware de la estrategia de implementación (p8)."
  },
  {
   "id": "m7-r12",
   "seccion": "m7-s3",
   "tema": "Protocolo y encriptación",
   "pide": "cuales",
   "sobre": "Una empresa quiere una VPN cuyo túnel se encripte con SSL. ¿Cuál de las siguientes afirmaciones describe correctamente el protocolo que corresponde y el requisito que agrega la cátedra?",
   "opciones": [
    {
     "t": "SSTP, que se encripta con SSL y necesita un certificado instalado en el servidor.",
     "v": true
    },
    {
     "t": "L2TP, que se encripta con SSL y necesita un certificado instalado en cada cliente.",
     "v": false
    },
    {
     "t": "PPTP, que se encripta con SSL usando los algoritmos RSA y RC4 de la conexión.",
     "v": false
    },
    {
     "t": "IKEv2, que se encripta con SSL porque es el único de los cuatro que lo admite.",
     "v": false
    }
   ],
   "explicacion": "La correcta es SSTP: p7 dice que SSL se usa «para encriptar conexiones SSTP VPN» y que «necesita de un certificado instalado en el servidor». L2TP se encripta con IPSec, y el certificado que pide la cátedra va en el servidor, no en cada cliente. PPTP se encripta con MPPE, que es el que usa RSA y RC4. Sobre IKEv2 el material no dice qué encriptación usa: sólo lo nombra en la lista de los cuatro protocolos de p5, así que «el único que admite SSL» no sale de ningún lado."
  },
  {
   "id": "m7-r13",
   "seccion": "m7-s4",
   "tema": "Métodos de autenticación",
   "pide": "cuales",
   "sobre": "Un administrador configura los métodos de autenticación de un servidor de acceso remoto. ¿Cuál o cuáles de las siguientes afirmaciones son correctas según la cátedra?",
   "opciones": [
    {
     "t": "PAP está ampliamente soportado, pero usa contraseñas en texto plano y es poco seguro.",
     "v": true
    },
    {
     "t": "EAP es un esquema fuerte, en el que el cliente y el servidor negocian un esquema de autenticación.",
     "v": true
    },
    {
     "t": "CHAP manda la contraseña en texto plano, y por eso es menos seguro que PAP en todos los casos.",
     "v": false
    },
    {
     "t": "MS-CHAP v2 es el método en el que el cliente y el servidor negocian el esquema de autenticación.",
     "v": false
    }
   ],
   "explicacion": "Son correctas dos, tal como las describe p7: PAP, ampliamente soportado, con contraseñas en texto plano y poco seguro; y EAP, el esquema fuerte en el que cliente y servidor negocian el esquema. La de CHAP es falsa: CHAP es desafío-respuesta y la cátedra dice que es más seguro que PAP; el texto plano es de PAP. La de MS-CHAP v2 cruza atributos: negociar el esquema es de EAP, y MS-CHAP v2 es la autenticación mutua entre servidor y cliente."
  },
  {
   "id": "m7-r14",
   "seccion": "m7-s4",
   "tema": "Criterio de autenticación y encriptación",
   "pide": "cuales",
   "sobre": "Al elegir los métodos de autenticación y encriptación para una conexión remota, ¿cuál de las siguientes afirmaciones describe correctamente el criterio de la cátedra?",
   "opciones": [
    {
     "t": "Hay que elegir el conjunto de métodos más seguro y fuerte que pueda ser soportado por la red que se quiere conectar.",
     "v": true
    },
    {
     "t": "Hay que preferir los métodos basados en contraseñas, porque son los más fuertes y se recomiendan en todos los escenarios.",
     "v": false
    },
    {
     "t": "La encriptación se elige siempre igual, sin importar el tipo de conexión, porque protege los datos de la misma forma.",
     "v": false
    },
    {
     "t": "Hay que elegir el método más compatible aunque sea el menos seguro, para que se puedan conectar todos los clientes.",
     "v": false
    }
   ],
   "explicacion": "La correcta es la del conjunto más seguro y fuerte que soporte la red, textual de p6. La de los métodos basados en contraseñas invierte la diapositiva: p6 dice que no son los más fuertes y que en algunos escenarios no se recomiendan. La de la encriptación igual para todo también contradice p6, que dice que depende en gran medida del tipo de conexión. Y priorizar la compatibilidad sobre la seguridad es lo contrario del criterio: se busca lo más seguro dentro de lo que la red soporte."
  },
  {
   "id": "m7-r15",
   "seccion": "m7-s6",
   "tema": "Evaluación de un intento de conexión",
   "pide": "cuales",
   "sobre": "A un servidor con varias políticas de red le llega un intento de conexión VPN. ¿Cuál o cuáles de las siguientes afirmaciones sobre cómo se evalúa son correctas según el diagrama de la cátedra?",
   "opciones": [
    {
     "t": "Si el intento no coincide con las condiciones de una política, se pasa a evaluar la política siguiente.",
     "v": true
    },
    {
     "t": "Si ya no quedan políticas por procesar, el intento de conexión se rechaza.",
     "v": true
    },
    {
     "t": "Si la cuenta tiene el permiso de acceso remoto en Deny Access, se rechaza aunque coincida la política.",
     "v": true
    },
    {
     "t": "Si la cuenta tiene Allow Access, la conexión se acepta sin revisar el objeto usuario ni el perfil.",
     "v": false
    },
    {
     "t": "Si coincide una política que rechaza, se sigue con la siguiente hasta encontrar una que acepte.",
     "v": false
    }
   ],
   "explicacion": "Son correctas tres, que salen del diagrama de p9: si no coinciden las condiciones se va a la política siguiente; si no quedan políticas se rechaza; y con Deny Access en la cuenta se rechaza aunque la política coincida. Es falsa la de Allow Access: ese permiso saltea el permiso de la política, pero al final igual se revisa si el intento coincide con el objeto usuario y el perfil. También es falsa la última: sólo se pasa a la siguiente política cuando no coinciden las condiciones, y una vez que coincide no hay vuelta atrás."
  },
  {
   "id": "m7-r16",
   "seccion": "m7-s7",
   "tema": "Servidor RADIUS y proxy RADIUS",
   "pide": "cuales",
   "sobre": "Windows Server soporta dos roles para las funciones RADIUS. ¿Cuál o cuáles de las siguientes afirmaciones describen correctamente la diferencia entre ellos?",
   "opciones": [
    {
     "t": "El servidor RADIUS administra en forma centralizada autenticación, autorización y estadísticas; el proxy reenvía esos mensajes a un servidor centralizado.",
     "v": true
    },
    {
     "t": "El proxy RADIUS administra en forma centralizada la autorización, y el servidor RADIUS se limita a reenviar las estadísticas a otro servidor.",
     "v": false
    },
    {
     "t": "Son tres roles: el servidor que autentica, el proxy que reenvía y el cliente RADIUS, que es el rol que se instala en la PC de cada usuario.",
     "v": false
    },
    {
     "t": "El servidor RADIUS sólo atiende conexiones VPN y dial-up, mientras que las inalámbricas y las de switches de acceso las atiende el proxy.",
     "v": false
    }
   ],
   "explicacion": "Sólo es correcta la primera descripción, que junta las dos definiciones de p10: el servidor administra en forma centralizada autenticación, autorización y estadísticas, y el proxy reenvía mensajes de autenticación y estadísticas a un servidor centralizado. La segunda invierte los roles. La de tres roles contradice p10, que dice dos, y además el cliente RADIUS no es la PC del usuario. La última reparte mal los tipos de conexión: p10 le da al servidor inalámbricas, switches de acceso, dial-up y VPN."
  },
  {
   "id": "m7-r17",
   "seccion": "m7-s8",
   "tema": "Clientes RADIUS",
   "pide": "cuales",
   "sobre": "Una empresa arma una solución RADIUS. ¿Qué equipo o equipos actúan como clientes RADIUS según la cátedra?",
   "opciones": [
    {
     "t": "Los Access Point inalámbricos, que le consultan al servidor antes de dejar asociar a un usuario.",
     "v": true
    },
    {
     "t": "Los switches de autenticación 802.1x, que le consultan al servidor antes de habilitar una boca.",
     "v": true
    },
    {
     "t": "Las computadoras de los usuarios que inician la conexión VPN desde su casa con el cliente de Windows.",
     "v": false
    },
    {
     "t": "El controlador de dominio, que guarda en Active Directory las cuentas contra las que se valida.",
     "v": false
    }
   ],
   "explicacion": "Son correctas dos. p11 define a los clientes RADIUS como servidores de acceso a la red y da cuatro ejemplos: Access Point inalámbricos, switches de autenticación 802.1x, servidores VPN y servidores dial-up. La computadora del usuario no es cliente RADIUS sino cliente VPN: el cliente RADIUS es el servidor VPN que recibe su conexión. El controlador de dominio tampoco: es donde está la base de directorio contra la que el servidor RADIUS valida, al final de la cadena y no al principio."
  },
  {
   "id": "m7-r18",
   "seccion": "m7-s8",
   "tema": "Cuándo se requiere un proxy RADIUS",
   "pide": "cuales",
   "sobre": "¿En qué caso o casos la cátedra indica que se requiere un proxy RADIUS?",
   "opciones": [
    {
     "t": "Cuando hay que otorgar autenticación y autorización con una base de datos que no es Windows.",
     "v": true
    },
    {
     "t": "Cuando todos los usuarios que se conectan por VPN tienen su cuenta en el Active Directory de la empresa.",
     "v": false
    },
    {
     "t": "Cuando el NPS tiene que autenticar localmente con la política de solicitud de conexión predeterminada.",
     "v": false
    },
    {
     "t": "Cuando hay un único servidor RADIUS y no hace falta repartir la carga entre varios servidores.",
     "v": false
    }
   ],
   "explicacion": "Sólo es correcta la base de datos que no es Windows, que es uno de los cuatro casos de p11 (los otros son terceros, usuarios fuera de Active Directory y balance de carga). Si todos los usuarios están en Active Directory, el NPS autentica localmente y no hace falta proxy: es el caso inverso al de p11. La política predeterminada es justamente el NPS como servidor local, sin reenviar. Y con un único servidor RADIUS no hay balance de carga, que es lo que justificaría un proxy en el cuarto caso."
  },
  {
   "id": "m7-r19",
   "seccion": "m7-s9",
   "tema": "Condiciones y configuraciones",
   "pide": "cuales",
   "sobre": "Un administrador crea una política de solicitud de conexión que sólo debe aplicarse a las solicitudes VPN que lleguen de lunes a viernes de 8 a 20. ¿Qué elemento o elementos de la política usa para eso?",
   "opciones": [
    {
     "t": "Las condiciones, entre las que figuran el tipo de túnel y las restricciones de día y hora.",
     "v": true
    },
    {
     "t": "Las configuraciones, entre las que figuran la autenticación y las restricciones de día y hora.",
     "v": false
    },
    {
     "t": "La administración de atributos, que es la condición que fija el tipo de túnel y el horario.",
     "v": false
    },
    {
     "t": "Las estadísticas, que registran el horario de cada conexión y rechazan las que llegan fuera de él.",
     "v": false
    }
   ],
   "explicacion": "Sólo son las condiciones. p12 pone en las condiciones protocolos, tipo de servicio, tipo de túnel y restricciones de día y hora, que describen a qué solicitudes se aplica la política. Las configuraciones son autenticación, estadísticas, administración de atributos y configuraciones avanzadas, y describen lo que hace el NPS cuando la política aplica, así que mover el horario a las configuraciones es falso. La administración de atributos es una configuración, no una condición. Y las estadísticas registran, no filtran por horario."
  },
  {
   "id": "m7-r20",
   "seccion": "m7-s9",
   "tema": "Política predeterminada",
   "pide": "cuales",
   "sobre": "Una empresa tiene un NPS recién instalado que autentica contra Active Directory y al que no le agregó ninguna política de solicitud de conexión. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   "opciones": [
    {
     "t": "Usa la política de solicitud de conexión predeterminada, que usa el NPS como servidor RADIUS.",
     "v": true
    },
    {
     "t": "Procesa todas las solicitudes de autenticación a nivel local, usando Active Directory.",
     "v": true
    },
    {
     "t": "Si después quiere redirigir solicitudes a otro autenticador RADIUS, tiene que crear una política.",
     "v": true
    },
    {
     "t": "Por defecto manda las solicitudes a un grupo de servidores RADIUS para repartir la carga entre ellos.",
     "v": false
    },
    {
     "t": "Para autenticar localmente contra Active Directory primero tiene que crear una política nueva.",
     "v": false
    }
   ],
   "explicacion": "Son correctas tres, todas de p13: la política predeterminada usa NPS como servidor RADIUS; procesa toda la autenticación a nivel local usando Active Directory; y para redirigir a otro autenticador RADIUS se necesita crear una política. Es falsa la del grupo de servidores por defecto: el grupo también requiere crear una política, no viene de fábrica. Y es falsa la de crear una política para autenticar localmente, porque ese es justamente el caso que ya está resuelto con la solicitud de conexión predeterminada."
  },
  {
   "id": "m7-r21",
   "seccion": "m7-s10",
   "tema": "Procesamiento de requerimientos",
   "pide": "cuales",
   "sobre": "Una organización analiza dónde quedan las políticas de requerimiento de conexión en cada configuración de procesamiento. ¿Qué afirmación o afirmaciones son correctas según la cátedra?",
   "opciones": [
    {
     "t": "En la autenticación local, las políticas de requerimiento de conexión existen en el propio servidor.",
     "v": true
    },
    {
     "t": "En la autenticación RADIUS, el RADIUS mantiene un almacén central con todas las políticas.",
     "v": true
    },
    {
     "t": "En la autenticación local hay un almacén central de políticas, y sólo se puede usar Active Directory.",
     "v": false
    },
    {
     "t": "Los grupos de servidores RADIUS se usan cuando un único servidor maneja todos los requerimientos.",
     "v": false
    }
   ],
   "explicacion": "Son correctas dos, textuales de p14: en la autenticación local las políticas existen en el servidor, y en la autenticación RADIUS el RADIUS mantiene un almacén central con todas las políticas de requerimiento de conexión. Es falsa la que pone el almacén central en la autenticación local, y además le recorta la base: p14 dice que la local usa la base de cuentas local o Active Directory. También es falsa la de los grupos, que p14 define para cuando más de un RADIUS server puede manejar los requerimientos."
  },
  {
   "id": "m7-r22",
   "seccion": "m7-s5",
   "tema": "Ubicación del servidor de acceso remoto",
   "pide": "cuales",
   "sobre": "Una empresa tiene que decidir dónde ubicar su servidor de acceso remoto. ¿Cuál o cuáles de las siguientes afirmaciones sobre la ubicación son correctas según la cátedra?",
   "opciones": [
    {
     "t": "Puede ir en el borde del firewall o en la red perimetral, considerando combinar los roles de acceso remoto y firewall.",
     "v": true
    },
    {
     "t": "Puede ir en la intranet junto al controlador de dominio o en la red perimetral, sin combinarlo nunca con el firewall.",
     "v": false
    },
    {
     "t": "Va exclusivamente en la red perimetral, porque en el borde del firewall no puede cumplir el rol de acceso remoto.",
     "v": false
    },
    {
     "t": "Puede ir en el borde del firewall o en la intranet, según la cantidad de usuarios internos y externos que lo usen.",
     "v": false
    }
   ],
   "explicacion": "Sólo es correcta la primera: p8, en «Ubicación Servidor VPN», pide considerar la combinación de los roles de servidor de acceso remoto y firewall y da dos posiciones, en el borde del firewall o en la red perimetral. La intranet no es una de ellas, y «sin combinarlo nunca» contradice la diapositiva. La de «exclusivamente» en la red perimetral está incompleta a propósito, porque le saca la posición del borde. Y la cantidad de usuarios es un requerimiento del negocio, no el criterio de ubicación."
  },
  {
   "id": "m7-r23",
   "seccion": "m7-s11",
   "tema": "Red perimetral",
   "pide": "cuales",
   "sobre": "Una empresa audita sus servicios: tiene un controlador de dominio, un servidor DHCP, una CA, un servidor web público y un servidor VPN. ¿Cuál o cuáles de las siguientes ubicaciones coinciden con el diseño de red perimetral de la cátedra?",
   "opciones": [
    {
     "t": "El servidor web y el servidor VPN en la red perimetral, porque atienden a usuarios que vienen de afuera.",
     "v": true
    },
    {
     "t": "El controlador de dominio, el DHCP y la CA en la intranet, detrás del firewall que la separa de la perimetral.",
     "v": true
    },
    {
     "t": "Todos los servicios en la red perimetral, para que un único firewall externo los proteja a todos por igual.",
     "v": false
    },
    {
     "t": "El controlador de dominio en la red perimetral, para que pueda autenticar directamente a los usuarios de la VPN.",
     "v": false
    }
   ],
   "explicacion": "Son correctas dos, que salen del diagrama de p15: Web1 y VPN están en la perimeter network, y DC, DHCP1, CA y Database en la intranet, con un firewall entre las dos zonas y otro del lado externo. Poner todo en la perimetral elimina la separación que la red perimetral busca, y el diagrama tiene dos firewalls, no uno. Llevar el controlador de dominio a la perimetral también contradice el diagrama: los servicios de infraestructura se quedan en la intranet aunque la VPN autentique contra ellos."
  },
  {
   "id": "m7-r24",
   "seccion": "m7-s12",
   "tema": "Diseño de firewall",
   "pide": "cuales",
   "sobre": "Una empresa publica un servidor web y quiere que, si ese servidor es comprometido, el atacante todavía tenga que atravesar un segundo firewall para llegar a la LAN. ¿Qué diseño o diseños de firewall de la cátedra responden a esa necesidad?",
   "opciones": [
    {
     "t": "Muralla Doble: dos firewalls en serie, con el servidor web entre ambos y la LAN detrás del segundo.",
     "v": true
    },
    {
     "t": "Muralla: un solo firewall entre internet y la red, con el servidor web y la LAN en el mismo segmento.",
     "v": false
    },
    {
     "t": "Muralla Multiadaptador: un solo firewall con una conexión al servidor web y otra conexión a la LAN.",
     "v": false
    },
    {
     "t": "Muralla Doble con la LAN entre los dos firewalls y el servidor web detrás del segundo de ellos.",
     "v": false
    }
   ],
   "explicacion": "Sólo responde la Muralla Doble tal como la dibuja p16: dos firewalls en serie, el servidor web entre ambos y la LAN detrás del segundo. La Muralla simple tiene un solo firewall y deja el servidor web en el mismo segmento que la LAN. La Multiadaptador separa con placas distintas, pero es un único firewall, así que no hay un segundo. La última es una Muralla Doble con las posiciones invertidas: el servidor publicado quedaría más protegido que la LAN, al revés de lo que pide el caso."
  },
  {
   "id": "m7-r25",
   "seccion": "m7-s13",
   "tema": "Opciones de extranet",
   "pide": "cuales",
   "sobre": "Una empresa quiere darles acceso a socios y a empleados que están afuera, exponiendo sólo lo necesario. ¿Cuál o cuáles de las siguientes descripciones de opciones de extranet son correctas?",
   "opciones": [
    {
     "t": "VPN: comunicación encriptada sobre internet.",
     "v": true
    },
    {
     "t": "Gateway RDP: acceso remoto seguro para una aplicación.",
     "v": true
    },
    {
     "t": "Autenticación segura: autenticación con Active Directory para aplicaciones web.",
     "v": true
    },
    {
     "t": "RPC sobre HTTP: acceso remoto seguro para una aplicación de escritorio.",
     "v": false
    },
    {
     "t": "Servidor Web Seguro: comunicación encriptada sobre internet para todas las aplicaciones.",
     "v": false
    }
   ],
   "explicacion": "Son correctas tres, que coinciden con la tabla de p17: la VPN es comunicación encriptada sobre internet, el Gateway RDP es acceso remoto seguro para una aplicación, y la implementación de autenticación segura usa Active Directory para aplicaciones basadas en la web. La de RPC sobre HTTP le pone la descripción del Gateway RDP: en la cátedra es comunicación remota encapsulada en HTTP para aplicaciones. La del Servidor Web Seguro le pone la de la VPN: en la cátedra es acceso autenticado a un servidor web."
  },
  {
   "id": "m7-r26",
   "seccion": "m7-s15",
   "tema": "Pasos de configuración de DirectAccess",
   "pide": "cuales",
   "sobre": "Un administrador va a configurar un servidor DirectAccess desde cero. ¿Cuál de las siguientes secuencias describe correctamente los pasos de la cátedra?",
   "opciones": [
    {
     "t": "Controlador de dominio y DNS, PKI, servidor DirectAccess y, por último, los clientes, probando desde internet y desde la intranet.",
     "v": true
    },
    {
     "t": "Servidor DirectAccess, controlador de dominio y DNS, PKI y, por último, los clientes, probando desde internet y desde la intranet.",
     "v": false
    },
    {
     "t": "Controlador de dominio y DNS, servidor DirectAccess, PKI y, por último, los clientes, probando el acceso solamente desde internet.",
     "v": false
    },
    {
     "t": "PKI, controlador de dominio y DNS, clientes DirectAccess y, por último, el servidor, probando el acceso solamente desde la intranet.",
     "v": false
    }
   ],
   "explicacion": "La correcta es la secuencia de p21: primero el controlador de dominio y el servidor DNS, después la infraestructura PKI, después el servidor DirectAccess, y por último los clientes, probando el acceso desde internet y desde la intranet. La que empieza por el servidor DirectAccess invierte el orden, porque el servidor necesita el DC y el DNS ya funcionando. La que pone la PKI después del servidor cambia el orden y además recorta la prueba a internet. La última desordena todo y deja sólo la prueba desde la intranet."
  },
  {
   "id": "m7-r27",
   "seccion": "m7-s15",
   "tema": "Infraestructura de DirectAccess",
   "pide": "cuales",
   "sobre": "¿Qué componente o componentes forman parte de la infraestructura de DirectAccess según la cátedra?",
   "opciones": [
    {
     "t": "Directivas de grupo (GPO) para configurar DirectAccess en los equipos.",
     "v": true
    },
    {
     "t": "Tecnología de transición IPv6, con ICMPv4 e ICMPv6 request permitidos en el firewall.",
     "v": true
    },
    {
     "t": "Un servidor DNS configurado sobre cualquier versión de Windows Server, incluso la 2003.",
     "v": false
    },
    {
     "t": "Un servidor VPN con PPTP, que DirectAccess necesita para poder establecer la conexión.",
     "v": false
    }
   ],
   "explicacion": "Son correctas dos, de la lista de p20: las directivas de grupo para configurar DirectAccess y la tecnología de transición IPv6 con ICMPv4 e ICMPv6 request permitidos a través del firewall. La del DNS es falsa porque la diapositiva lo pide sobre Windows Server 2012 o Windows Server 2008 R2, no sobre cualquier versión. Y la del servidor VPN con PPTP es falsa: p20 no lo incluye, y el profesor, cuando le preguntaron si DirectAccess necesita de VPN, respondió «absolutamente no»."
  },
  {
   "id": "m7-r28",
   "seccion": "m7-s1",
   "tema": "Requerimientos para RAS",
   "pide": "cuales",
   "sobre": "Antes de implementar RAS, un administrador releva cómo y qué tipo de trabajo hacen los vendedores sobre la conexión remota. ¿Qué tipo o tipos de requerimiento está relevando?",
   "opciones": [
    {
     "t": "Requerimientos de los usuarios, que piden conocer cómo y qué tipo de trabajo hacen sobre la conexión remota.",
     "v": true
    },
    {
     "t": "Requerimientos del negocio, que piden conocer cómo y qué tipo de trabajo hacen los usuarios que se conectan.",
     "v": false
    },
    {
     "t": "Requerimientos de seguridad, que piden conocer el trabajo de los usuarios y las áreas con acceso restringido.",
     "v": false
    },
    {
     "t": "Hardware de la estrategia de implementación, que pide verificar que los clientes tengan el equipo apropiado.",
     "v": false
    }
   ],
   "explicacion": "Sólo son requerimientos de los usuarios: p3 dice que piden «conocer cómo y qué tipo de trabajo llevan a cabo los usuarios de la empresa sobre la conexión remota». Los del negocio piden conocer la cantidad de usuarios internos y externos y de grupos, no el tipo de trabajo. Los de seguridad piden conocer los requerimientos de encriptación y las áreas con acceso restringido, sin el trabajo de los usuarios. Y verificar el hardware de los clientes es una consideración de hardware de p8, que no es un requerimiento de p3."
  },
  {
   "id": "m7-r29",
   "seccion": "m7-s14",
   "tema": "Diseño y componentes de DirectAccess",
   "pide": "cuales",
   "sobre": "Un equipo de infraestructura diseña una solución DirectAccess. ¿Cuál o cuáles de las siguientes afirmaciones son correctas según el material de la cátedra?",
   "opciones": [
    {
     "t": "La conexión entre los clientes externos y el DirectAccess Server está dibujada como IPv6/IPSEC.",
     "v": true
    },
    {
     "t": "NRPT / CONSEC aparece del lado de los clientes externos, no en el DirectAccess Server.",
     "v": true
    },
    {
     "t": "Uno de los pasos de diseño es dimensionar el servidor DirectAccess para la infraestructura de red.",
     "v": true
    },
    {
     "t": "DirectAccess es uno de los cuatro protocolos de tunelización VPN que soporta Windows Server 2012.",
     "v": false
    }
   ],
   "explicacion": "Son correctas tres. En el diagrama de p18 el enlace entre los clientes externos y el DirectAccess Server es IPv6/IPSEC, y NRPT / CONSEC está dibujado en el cliente externo. En p19, dimensionar el servidor DirectAccess para la infraestructura de red es el tercero de los cuatro pasos de diseño. Es falsa la de los protocolos de tunelización: los cuatro de p5 son PPTP, L2TP/IPsec, SSTP e IKEv2, y DirectAccess es un método de acceso remoto distinto de la VPN en la tabla de p4."
  },
  {
   "id": "m7-r30",
   "seccion": "m7-sp",
   "tema": "Funciones RADIUS en una red cableada e inalámbrica",
   "pide": "cuales",
   "sobre": "Una empresa quiere que sus empleados se conecten a la red Wi-Fi y a los switches de acceso con sus credenciales, y que quede registro de cada conexión. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   "opciones": [
    {
     "t": "El servidor RADIUS centraliza la autenticación de las conexiones inalámbricas y de los switches de acceso.",
     "v": true
    },
    {
     "t": "El registro de las conexiones corresponde a las estadísticas (accounting) que administra el servidor RADIUS.",
     "v": true
    },
    {
     "t": "El servidor RADIUS asigna además las direcciones IP a todos los equipos de la red, incluidos los de la Wi-Fi.",
     "v": false
    },
    {
     "t": "El servidor RADIUS es la única herramienta que permite autenticar a los usuarios del dominio en la red.",
     "v": false
    }
   ],
   "explicacion": "Son correctas dos: p10 dice que el servidor RADIUS administra en forma centralizada la autenticación, la autorización y las estadísticas de conexiones inalámbricas y de switches de acceso, y el registro de cada conexión son esas estadísticas. La de las direcciones IP a todos los equipos es la opción que el profesor descartó en el parcial («Mentira, porque a todos los equipos de la red»): eso es DHCP. Y lo de «la única herramienta» es un absoluto: los usuarios del dominio se autentican contra Active Directory también sin RADIUS."
  }
 ],
 "desarrollo": [
  {
   "id": "m7-d01",
   "seccion": "m7-s7",
   "real": null,
   "pregunta": "Acerca de la autenticación RADIUS en Windows Server: defina qué es un Servidor RADIUS y qué es un Proxy RADIUS, enumere los componentes de una solución RADIUS, diga en qué casos se requiere un Proxy RADIUS y explique la diferencia entre ambos roles. Desarrolle un ejemplo.",
   "modelo": "<p><b>Definición.</b> RADIUS (Remote Authentication Dial-in User Service) centraliza la autenticación de los accesos a la red. Windows Server soporta 2 roles para las funciones de servidor RADIUS. El <b>Servidor RADIUS</b> administra en forma centralizada tareas de autenticación, autorización y estadísticas de conexiones: inalámbricas, switches de acceso, dial-up y redes privadas virtuales (VPN). El <b>Proxy RADIUS</b> reenvía mensajes de autenticación y estadísticas a un servidor RADIUS centralizado. En Windows Server los dos roles los cumple NPS.</p><p><b>Componentes.</b> <i>Clientes RADIUS</i>: son servidores de acceso a la red, como access points inalámbricos, switches de autenticación 802.1x, servidores VPN y servidores dial-up. No son la PC del usuario, sino el equipo que recibe su conexión y le consulta al servidor. <i>Proxy RADIUS</i>, cuando hace falta. <i>Servidor RADIUS</i>, que autentica contra la base de cuentas (Active Directory u otra). Qué servidor autentica lo designan las <i>políticas de solicitud de conexión</i>, un conjunto de condiciones (protocolos, tipo de servicio, tipo de túnel, restricciones de día y hora) y configuraciones (autenticación, estadísticas, administración de atributos, configuraciones avanzadas).</p><p><b>Cuándo se requiere un proxy.</b> (1) Cuando se proveen servicios a terceros de acceso dial-up, inalámbrico o VPN, para que sean autenticados por servidores RADIUS. (2) Para otorgar autenticación y autorización a usuarios que no están en Active Directory. (3) Para otorgar autenticación y autorización con una base de datos que no es Windows. (4) Cuando se necesita balance de carga entre múltiples RADIUS Server.</p><p><b>Diferencia y uso.</b> El servidor <b>decide</b> (autentica, autoriza y registra estadísticas). El proxy <b>no decide</b>: reenvía. La política de solicitud de conexión predeterminada usa NPS como servidor RADIUS y procesa toda la autenticación a nivel local con Active Directory. Para que NPS redirija a otro autenticador RADIUS (funcionando como proxy), o para usar un grupo de servidores RADIUS, hay que crear una política.</p><p><b>Ejemplo.</b> En NOA Sistemas, el NPS instalado en el DC es el servidor RADIUS. El router configurado como VPN Server es el cliente RADIUS: comparte con el NPS un secreto y le delega la autenticación de cada conexión VPN, que se valida contra AD con la política predeterminada. Las estadísticas quedan en un archivo de texto local. Ahora supongamos que NOA le presta el acceso VPN a una consultora asociada cuyos usuarios no están en su AD. Entonces se crea una política de solicitud de conexión que identifica esas solicitudes y las redirige al RADIUS de la consultora. En ese caso el NPS de NOA actúa como proxy RADIUS.</p>"
  },
  {
   "id": "m7-d02",
   "seccion": "m7-s14",
   "real": null,
   "pregunta": "Acerca del acceso remoto en Windows Server: describa qué es una VPN y qué es DirectAccess, mencione los protocolos de tunelización que soporta Windows Server 2012 y la infraestructura que requiere DirectAccess, diga para qué se usa cada método y explique cuál es la diferencia entre ambos. Exprese un ejemplo.",
   "modelo": "<p><b>Definición.</b> La <b>VPN</b> es una comunicación encriptada sobre internet. Como método de acceso remoto provee suficiente seguridad y puede ser usada en varios escenarios, pero da menos privacidad que la conexión dial-up. <b>DirectAccess</b> es un método de acceso remoto que permite una conexión confiable entre la red interna y una computadora remota, a cambio de requerir considerables cambios en la infraestructura de la red.</p><p><b>Propiedades de la VPN.</b> Windows Server 2012 soporta 4 protocolos de tunelización: PPTP, L2TP/IPsec, SSTP e IKEv2. La selección se basa en consideraciones de seguridad y en el tipo de sistema operativo del cliente. Cada túnel se encripta con un método distinto: MPPE para PPP y PPTP, IPSec para L2TP, y SSL para SSTP (este último necesita un certificado instalado en el servidor). La autenticación puede ser PAP (texto plano, poco seguro), CHAP (desafío-respuesta), MS-CHAP v2 (autenticación mutua entre servidor y cliente) o EAP (esquema fuerte y negociado). Hay que elegir el conjunto más seguro que soporte la red. El servidor VPN se ubica en el borde del firewall o en la red perimetral, y puede delegar la autenticación en un servidor RADIUS (NPS).</p><p><b>Propiedades de DirectAccess.</b> Componentes: clientes externos (con NRPT/CONSEC), el DirectAccess Server, que se comunica con ellos por IPv6/IPSEC, los recursos de la red interna, el controlador de dominio AD DS con servidor DNS, el NLS y un servidor PKI. La infraestructura incluye Active Directory, GPO para configurar DirectAccess, un servidor DNS sobre Windows Server 2012 o 2008 R2, opcionalmente PKI, tecnología de transición IPv6, y que ICMPv4 e ICMPv6 request estén permitidos en el firewall. Para diseñarlo: definir el alcance, determinar los requerimientos de red, dimensionar el servidor y diseñar los servidores web y la PKI. Para configurarlo: 1) DC y DNS, 2) PKI, 3) servidor DirectAccess, 4) clientes, y probar el acceso desde internet y desde intranet.</p><p><b>Uso y diferencia.</b> La VPN sirve cuando hay clientes heterogéneos o escenarios variados y la red no se puede tocar mucho: se elige el protocolo según el cliente. DirectAccess sirve cuando los equipos remotos son del dominio y se puede invertir en infraestructura (AD, GPO, DNS, IPv6, PKI) a cambio de una conexión confiable con la red interna. La VPN usa uno de los cuatro protocolos de tunelización. DirectAccess no es uno de ellos: trabaja sobre IPv6/IPSEC y se configura por GPO.</p><p><b>Ejemplo.</b> NOA Sistemas da acceso a sus vendedores con una VPN PPTP autenticada con MS-CHAP v2 contra el NPS, como en el TP7. Para los gerentes, que usan notebooks del dominio, implementa DirectAccess: con el DC/DNS existente, monta una PKI, configura el DirectAccess Server en el borde con ICMP permitido y transición IPv6, distribuye la configuración por GPO y prueba el acceso desde un hotel y desde la oficina.</p>"
  }
 ]
});
