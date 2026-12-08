ASO.addUnit({
 "id": 1,
 "titulo": "Instalación de Windows Server",
 "corto": "Instalación WS",
 "fuente": "aaso_mod_1_2026.pdf (43 diapositivas)",
 "peso": 2,
 "intro": "<p>Antes de tener un dominio hay que tener un servidor: decidir dónde vive (on-premises o nube), qué edición e instalación usar (con GUI o Core), desde qué medio instalarlo, qué roles y features agregarle y cómo administrarlo (Server Manager, sconfig, PowerShell, en forma remota). La unidad abre además con el <b>Servicio de Directorio</b>, que es lo que más toma la cátedra: estuvo en los 5 exámenes (definición, funciones, ventajas, objetos). Después vienen, con 1–2 apariciones cada uno, <b>roles y funciones</b>, <b>Server Core / PowerShell / ISE</b> y <b>medios de instalación con ventajas y desventajas</b>. Nube, ediciones, requerimientos, servicios, djoin y cmdlets nunca se tomaron.</p><p>Para el recuperatorio, empezá por la sección «Lo que dijo el profe en las consultas»: la pregunta real de Server Core y la imagen montada.</p>",
 "secciones": [
  {
   "id": "m1-sp",
   "titulo": "Lo que dijo el profe en las consultas",
   "estrellas": 3,
   "pags": "consultas dic. 2026",
   "html": "<p>En el Primer Parcial, la pregunta de este módulo fue un caso de Server Core y casi todos los que la erraron marcaron de más: vieron dos opciones parecidas y supusieron que «la o las» quería decir varias. Esta sección junta todo lo que el profesor dijo en las dos consultas de diciembre sobre temas del Módulo 1, con sus palabras.</p><h4>Cómo pregunta (vale para todo el recuperatorio)</h4><ul><li>El recuperatorio va a ser «algo muy, muy parecido a lo que fue el primer parcial, corto, medianamente rápido». Ante la pregunta de si va a ser multiple choice: «Sí, casi con seguridad, sí, sí, sí».</li><li>El formato copia los exámenes de Microsoft y Cisco: te preguntan «cuál…» y <b>no te dicen cuántas son correctas</b>. «La única diferencia que tiene el examen de Microsoft a favor […] es que cuando hay una única respuesta te pone una redondelita y cuando hay múltiples respuestas te pone cuadraditos. Pero no te dice cuántos, porque se supone que ahí es donde vos aplicás […] el máximo de lo que sabés sobre ese punto». En el parcial de papel no hay ni redondelitas ni cuadraditos.</li><li>Sobre de dónde salen las preguntas: «todo lo que está preguntado acá, salvo excepciones que les pedí que estudien un poquito, es lo que yo me he cansado de decir en las clases».</li><li>Sobre restar puntos, la transcripción es ambigua: dijo que en los exámenes internacionales «cuando vos contestás mal te resta» y que él acá «no pone énfasis» en eso. Lo que sí está escrito en el parcial es que la pregunta es todo o nada: una opción de más la anula.</li></ul><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>En la consulta general (a raíz de la imagen montada) el profesor fijó la regla: «la idea en este tipo de evaluaciones es no entrar a divagar, es presentar casos concretos donde uno, bueno, en base a lo que sabe y un poquito más de sentido común decir bueno, va por aquí o va para allá. Yo no podría poner una pregunta tan abierta para que vos elijas una opción donde después yo te diga “no, pero mirá si…”». Conclusión práctica: respondé con lo que dice la diapositiva para ese caso, sin imaginar escenarios raros que la hagan fallar.</p></div><h4>Parcial 1, pregunta 7: herramientas locales en un Server Core</h4><p><b>Enunciado (textual):</b> «Un administrador instala Windows Server 2012 formato Server Core en un servidor que dispone de recursos de hardware limitados. Necesita configurar el nombre del servidor, parámetros de red y el sistema de actualización automática. ¿Qué herramienta o herramientas puede utilizar para realizar las tareas <b>localmente</b>?»</p><div class=\"tbl\"><table><thead><tr><th>Opción (como quedó en la transcripción)</th><th>¿Correcta?</th><th>Por qué, según el profesor</th></tr></thead><tbody><tr><td>«Windows PowerShell ejecutado [¿y la herramienta?] Server Manager no puede ejecutarse en un Server Core.» (transcripción dudosa, ver abajo)</td><td>No</td><td>«Server Manager es una herramienta netamente gráfica, y ahí has metido la pata.»</td></tr><tr><td>«[s]config, CMD para configurar…»</td><td><b>Sí, la única</b></td><td>«Está bien, esa sí, vos la pusiste. Era una sola, esa.»</td></tr><tr><td>«Active Directory Users and Computers que utiliza…»</td><td>No</td><td>«Mentira, eso es gráfico.»</td></tr><tr><td>«Windows PowerShell ISE es la única herramienta disponible para implementar…»</td><td>No</td><td>«Mentira. Windows PowerShell ISE así, ejecutado así, es gráfica.»</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>La clave del caso es la palabra <b>localmente</b> en un equipo <b>sin interfaz gráfica</b>. Server Manager, Active Directory Users and Computers y PowerShell ISE son gráficas, así que ninguna corre en la consola del Core. Un alumno contó por qué marcó de más: «como estaba la opción de ISE y la otra sin ISE, yo pensé […] “como era las o las”, le dije “deben ser varias”». El profesor: «Claro. No, ninguna de…». Que haya dos opciones parecidas no indica que las dos valgan, y «la o las» no quiere decir «varias».</p></div><div class=\"agregado\"><b>Opción reconstruida (dudosa)</b><p>La primera opción está mal transcripta. Lecturas posibles: (1) proponía Windows PowerShell <i>junto con</i> Server Manager para hacer las tareas en el Core; (2) decía que se usa PowerShell <i>porque</i> Server Manager no puede ejecutarse en un Server Core. La explicación del profesor (que la opción falla por Server Manager, que es gráfico) sólo encaja con la lectura 1. Con la 2, la afirmación coincidiría con la p16 («Es administrado localmente usando sconfig.cmd y Windows PowerShell»). Para el examen: una opción que mezcla una herramienta válida (sconfig.cmd, CMD, PowerShell) con una gráfica (Server Manager, ADUC, ISE) para trabajar <i>localmente</i> en un Core es falsa entera.</p></div><h4>Qué herramienta sirve localmente en un Server Core</h4><div class=\"tbl\"><table><thead><tr><th>Herramienta</th><th>¿Localmente en el Core?</th><th>Fuente</th></tr></thead><tbody><tr><td><code>sconfig.cmd</code></td><td>Sí: nombre (2), dominio (1), red (8), actualizaciones (5), escritorio remoto (7), WindowsRM (4)</td><td>M1 p16, p36–37; parcial P7</td></tr><tr><td>CMD (línea de comandos)</td><td>Sí: <code>sconfig</code> corre en la ventana <code>cmd.exe</code>; la opción 13 es «Exit to Command Line»</td><td>M1 p37; parcial P7</td></tr><tr><td>Windows PowerShell</td><td>Sí. El profesor: «lo que vos sí podés hacer mucho es con Windows PowerShell: podés escribir programas y ejecutarlos»</td><td>M1 p16; consulta 1</td></tr><tr><td>Server Manager</td><td>No: «herramienta netamente gráfica». Al Core se lo administra con el Server Manager <i>de otro</i> servidor, habilitando la administración remota</td><td>M1 p16, p20; parcial P7</td></tr><tr><td>Active Directory Users and Computers</td><td>No: «eso es gráfico». Es una herramienta administrativa (p21); a distancia se usa con RSAT</td><td>M1 p21; parcial P7</td></tr><tr><td>Windows PowerShell ISE</td><td>No: «es gráfica». Es un entorno de scripting integrado «con interface gráfica»</td><td>M1 p42; parcial P7</td></tr></tbody></table></div><h4>Lo que agregó sobre PowerShell: administración remota y automatización</h4><p>Después de corregir la pregunta 7, el profesor explicó para qué sirve PowerShell en la práctica:</p><ul><li>Con PowerShell «podés escribir programas y ejecutarlos. De hecho, […] así administran remotamente servidores». Cuando un alumno agregó «con SSH», el profesor lo repitió («Con SSH») (ver la caja de abajo).</li><li><b>Por qué así:</b> los scripts «usan un ancho de banda muy chiquito». El Escritorio Remoto tampoco consume tanto, pero «te da más <b>superficie de ataque</b> el hecho de que vos te conectés mediante escritorio remoto». «Todo depende de la política de la empresa».</li><li><b>Ejemplo real que contó (una minera con capitales suizos):</b> todo automatizado. Llega una computadora nueva para un empleado, con un perfil definido. La máquina arranca con una imagen del sistema operativo, el usuario entra con una clave que después tiene que cambiar, y se ejecuta un script que llama a otro script en PowerShell. Ese script, con la cuenta ya creada: da permisos NTFS, pone o no al usuario en el grupo Escritorio Remoto, le da salida, configura el default gateway y lo mete en una unidad organizacional para que herede una GPO. Todo se guarda en el servidor.</li><li><b>Consecuencia:</b> si se rompe el disco de una PC (discos comunes, sin RAID), «te dan un disco con el Windows preinstalado, te logueás y se te copia todo». Así manejaban 500 o 600 usuarios por sitio, en 8 minas, con un solo grupo de infraestructura.</li></ul><p>Esto es la p38 llevada a un caso: PowerShell «está diseñado para automatizar las tareas administrativas», y la p24 dice que la administración remota es «el método mayormente usado».</p><div class=\"agregado\"><b>Agregado: PowerShell remoto, ¿por SSH o por WindowsRM?</b><p><b>Para el examen:</b> PowerShell sirve para administrar servidores en forma remota con scripts, usa poco ancho de banda y expone menos que el Escritorio Remoto. Si la opción nombra el mecanismo del material, es <b>WindowsRM</b> (p24: «consolas, utilitarios de línea de comandos, o Windows PowerShell […] en forma remota»).</p><p><b>Técnicamente:</b> en Windows Server 2012 la administración remota con PowerShell va por WinRM. SSH no viene en Windows Server 2012: OpenSSH se incorporó a Windows a partir de Windows Server 2019, y PowerShell remoto por SSH existe desde PowerShell 6. «Con SSH» vale para servidores actuales o Linux, no para la plataforma de la materia.</p></div><h4>Consulta: la imagen montada no tiene desventajas (M1 p28)</h4><p>La diapositiva dice: «Imagen Montada: Ventaja: Con la Virtualización se puede montar una imagen e instalar desde allí la máquina virtual. Desventajas: Ninguna». Un alumno preguntó si la desventaja podía ser que la imagen la tiene que manejar un hipervisor.</p><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Veredicto: «<b>No, no, no.</b>» Necesitar un hipervisor <b>no</b> es una desventaja de la imagen montada. «Cuando vos tenés una imagen montada, vos de esa imagen podés armarte un DVD booteable o la podés usar a esa imagen montada como fuente de un hipervisor. No es desventaja […] un hipervisor siempre va a necesitar, para que vos le instalés un sistema operativo invitado, siempre va a necesitar una imagen montada». Si te preguntan qué desventaja tiene la imagen montada según la diapositiva, la respuesta es «ninguna».</p></div><ul><li><b>Qué se hace con una imagen:</b> armar un DVD booteable, o usarla montada como fuente de instalación del sistema operativo invitado de una máquina virtual. «Instalar una máquina virtual implica instalarla desde una imagen montada». Es «una instalación medianamente bastante sencilla».</li><li><b>Ventaja que agregó</b> (no está en la diapositiva, pero lo dijo él): si la imagen está en el mismo disco o en el mismo lector de DVD que el hipervisor, «me ahorro el tráfico de red».</li><li><b>«Supuesta» desventaja</b> (así, entre comillas): si la imagen estuviera en un sitio de red compartido y se hacen varias instalaciones de máquinas virtuales a la vez en distintas máquinas, «el tráfico de red puede colapsar». Él mismo la descartó como hipótesis de examen: es justo el «no, pero mirá si…» que dijo que no va a preguntar.</li></ul><div class=\"agregado\"><b>Agregado: ¿un hipervisor «siempre» necesita una imagen montada?</b><p><b>Para el examen:</b> la imagen montada es la fuente de instalación de las máquinas virtuales y no tiene desventajas. No elijas opciones que le busquen una.</p><p><b>Técnicamente:</b> una máquina virtual también puede instalarse por red (booteando por PXE contra Windows DS, que instala desde .wim o VHD) o partir de una plantilla o un disco virtual ya preparado. La propia p29 lista «Plantillas de Máquinas Virtuales». El «siempre» es una simplificación del profesor.</p></div><h4>Para llevarte al examen</h4><ol><li>Server Core + «localmente» → <code>sconfig.cmd</code>, CMD, Windows PowerShell. Nunca Server Manager, ADUC ni PowerShell ISE: son gráficas.</li><li>Una opción con «la única herramienta» o «exclusivamente» casi siempre es falsa.</li><li>Dos opciones parecidas (PowerShell / PowerShell ISE) no implican dos correctas. En el parcial, la mayoría de las preguntas tenía una sola.</li><li>Imagen montada: ventaja = instalar la máquina virtual desde la imagen; desventajas = ninguna. Necesitar un hipervisor no cuenta.</li><li>PowerShell: automatiza (scripts) y administra servidores a distancia con poco ancho de banda; el Escritorio Remoto da más superficie de ataque.</li></ol>"
  },
  {
   "id": "m1-s1",
   "titulo": "Qué recursos brinda un servidor y dónde reside",
   "estrellas": 1,
   "pags": "p3–5",
   "html": "<p>Antes de instalar nada hay que saber para qué existe un servidor: centraliza recursos que consumen muchos clientes, y esa centralización puede vivir en la sala de servidores propia o en la nube.</p><p><b>p3 (imagen):</b> diagrama de tres bloques: <i>Servers</i> → <i>Resources provided to clients</i> (documentos, carpetas, impresora) → <i>Clients</i> (PC, notebook, PDA/tablet). Es la idea cliente-servidor: el servidor brinda recursos, los clientes los consumen.</p><h4>Recursos que brinda un servidor (p4)</h4><div class=\"tbl\"><table><thead><tr><th>Categoría</th><th>Qué incluye según la diapositiva</th></tr></thead><tbody><tr><td>Servicios de Directorio</td><td>(sin detalle en p4; se desarrolla en p8–11)</td></tr><tr><td>Servicios de Infraestructura</td><td>DNS, DHCP, Internet</td></tr><tr><td>Servicios de Aplicaciones Hospedadas</td><td>Correo, Base de Datos, Inventario de Hardware y Software, Antivirus, Aplicaciones de Actualización de Sistemas Operativos</td></tr><tr><td>Servicios de Archivos e Impresoras Compartidos</td><td>(sin detalle)</td></tr><tr><td>Servicios de Acceso de Red</td><td>Autenticación y Autorización</td></tr></tbody></table></div><p>Ojo con las categorías: DNS y DHCP son <b>infraestructura</b>; correo y base de datos son <b>aplicaciones hospedadas</b>; autenticación y autorización son <b>acceso de red</b>. Un distractor típico es mover un ítem de categoría.</p><h4>Dónde puede residir el servidor (p5, imagen)</h4><p>Dos ilustraciones contrapuestas: <b>On-Premises</b> (técnicos frente a racks propios, con herramientas: el servidor está en las instalaciones de la empresa y lo mantiene su gente) y <b>Nube</b> (usuario con notebook conectado a una nube de datos, con tablet y monitor: el servidor lo provee un tercero y se accede por red).</p>"
  },
  {
   "id": "m1-s2",
   "titulo": "Computación en la nube",
   "estrellas": 1,
   "pags": "p6–7",
   "html": "<p>Si el servidor no está on-premises, hay que decidir qué parte de la pila contrata la empresa y con quién la comparte. Eso lo resuelven los tipos de servicio y la distinción pública/privada.</p><h4>Tipos de servicios en la nube (p6, y p7 en imagen)</h4><div class=\"tbl\"><table><thead><tr><th>Tipo</th><th>Palabra clave en p7</th><th>Subtítulo en p7</th></tr></thead><tbody><tr><td>IaaS</td><td>alojar</td><td>Infrastructure-as-a-Service</td></tr><tr><td>PaaS</td><td>construir</td><td>Platform-as-a-Service</td></tr><tr><td>SaaS</td><td>consumir</td><td>Software-as-a-Service</td></tr></tbody></table></div><p>La p7 es una diapositiva de Microsoft Innovation Center titulada «Servicios en la Nube», con pie «Windows Azure». Cada tipo tiene un ícono: nube con flecha (IaaS), herramientas (PaaS), monitor con flecha de descarga (SaaS).</p><h4>Nube pública vs. privada (p6)</h4><div class=\"tbl\"><table><thead><tr><th>Nube pública</th><th>Nube privada</th></tr></thead><tbody><tr><td>Tiene múltiples empresas u organizaciones arrendatarias</td><td>Tiene un único cliente</td></tr><tr><td>—</td><td>Es generalmente configurada por instalación</td></tr><tr><td>—</td><td>Es altamente automatizada</td></tr><tr><td>—</td><td>Usa Windows Server como Sistema Operativo de Infraestructura</td></tr><tr><td>—</td><td>Requiere muy poca configuración una vez que fue instalada</td></tr></tbody></table></div><p>Los distractores posibles: invertir «único cliente» / «múltiples arrendatarios», o decir que la privada requiere <i>mucha</i> configuración después de instalada.</p><div class=\"agregado\"><b>Agregado</b><p>Lo que significa cada uno, en una línea, para poder escribirlo: IaaS = el proveedor te da la infraestructura (máquinas virtuales, red, almacenamiento) y vos «alojás» tus servidores; PaaS = te da una plataforma sobre la que «construís» tus aplicaciones; SaaS = «consumís» una aplicación terminada. La diapositiva sólo da las palabras alojar/construir/consumir.</p></div>"
  },
  {
   "id": "m1-s3",
   "titulo": "Servicio de Directorio",
   "estrellas": 3,
   "pags": "p8–11",
   "html": "<p>En una red con cientos de usuarios y recursos, administrar cuentas y permisos servidor por servidor es inmanejable: cada equipo tiene su propia lista de usuarios y nadie sabe quién puede acceder a qué. El Servicio de Directorio junta esa información en un solo lugar y desde ahí se controla el acceso. Es lo que más toman: <b>aparece en los 5 exámenes</b>.</p><div class=\"def\"><b>Servicio de Directorio</b><p>Aplicación que almacena y organiza la información de usuarios y recursos de una red, y que permite a los administradores gestionar el acceso de esos usuarios a los recursos de dicha red. La mayoría de las implementaciones están basadas en X.500 y LDAP, y utilizan la suite de TCP/IP</p><span class=\"src\">M1 p8</span></div><p>Desarmada, la definición tiene tres partes, y cada una puede ser un distractor:</p><ol><li><b>Qué hace con la información:</b> la <i>almacena y organiza</i>, de usuarios <i>y</i> de recursos.</li><li><b>Para qué:</b> que los administradores <i>gestionen el acceso</i> de los usuarios a los recursos.</li><li><b>Sobre qué se apoya:</b> estándares <i>X.500 y LDAP</i>, y la suite <i>TCP/IP</i>.</li></ol><h4>Implementaciones de distintas plataformas (p9)</h4><div class=\"tbl\"><table><thead><tr><th>Implementación</th><th>Quién / dónde (textual)</th></tr></thead><tbody><tr><td>NIS (Network Information Services)</td><td>implementado por Sun para entornos UNIX</td></tr><tr><td>eDirectory</td><td>desarrollado por Novell y soportado por Network, Windows y Linux</td></tr><tr><td>Servicio de Directorio de Red Hat</td><td>—</td></tr><tr><td>Active Directory</td><td>de Microsoft</td></tr><tr><td>Open Directory</td><td>de MAC OS X</td></tr><tr><td>Open DS</td><td>nueva generación de servicio de directorio abierto implementado por Sun</td></tr></tbody></table></div><p>Sun aparece <b>dos veces</b> (NIS y Open DS); Novell, una (eDirectory). Es el par que más se presta a cruzar.</p><div class=\"agregado\"><b>Agregado</b><p>Donde la diapositiva dice que eDirectory es «soportado por Network», muy probablemente se refiere a <b>NetWare</b>, el sistema operativo de red de Novell. En el examen citá la forma de la cátedra.</p></div><h4>Servicio de Directorio implementado por Microsoft, plataforma Windows Server 2012 (p10)</h4><ul><li>Control Centralizado de los recursos de la red</li><li>Administración de recursos centralizada o descentralizada, de acuerdo a las necesidades de la empresa</li><li>Almacena en forma segura los objetos dentro de una estructura lógica</li><li>Optimiza el tráfico de la red</li></ul><p>Fijate que el <b>control</b> es centralizado, pero la <b>administración</b> puede ser centralizada <i>o</i> descentralizada. Un distractor que diga «sólo centralizada» es falso. Y la estructura donde guarda los objetos es <b>lógica</b>, no física.</p><h4>Diagramas de la p11 (imagen)</h4><p><b>Imagen izquierda:</b> un anillo con <b>LDAP</b> en el centro, rodeado de servidores y clientes <b>Linux, Unix, Windows y OS/2</b>. Muestra que el directorio, por apoyarse en un estándar, lo usan plataformas distintas.</p><p><b>Imagen derecha:</b> una pirámide de triángulos rotulada <b>Directory</b>, con flechas hacia los servicios que se integran con ella. Cada flecha lleva un rótulo que dice qué intercambia:</p><div class=\"tbl\"><table><thead><tr><th>Servicio conectado</th><th>Rótulo de la flecha</th></tr></thead><tbody><tr><td>DNS</td><td>Entries</td></tr><tr><td>Group Policies</td><td>(sin rótulo)</td></tr><tr><td>Exchange</td><td>Address book</td></tr><tr><td>COM components</td><td>Class store</td></tr><tr><td>Replication</td><td>Replicated storage</td></tr><tr><td>Services / Resources</td><td>Computers, Printers</td></tr><tr><td>Directory enabled networks</td><td>IPSec, QoS</td></tr><tr><td>Security</td><td>Credentials</td></tr><tr><td>Directory enabled applications</td><td>(sin rótulo)</td></tr><tr><td>Users / Groups</td><td>(sin rótulo)</td></tr></tbody></table></div><p>De este diagrama salen las <b>funciones</b> del directorio que pide R24 D1b: es la base que consultan DNS, las políticas de grupo, Exchange (libreta de direcciones), la seguridad (credenciales), la replicación, y donde se registran usuarios, grupos, computadoras, impresoras y servicios. También salen los <b>tipos de objetos</b> que pide P25-T1 D1: usuarios, grupos, computadoras, impresoras, servicios/recursos, políticas de grupo.</p><h4>Ventajas al implementarlo (para P25-T2 D1, «5 ventajas»)</h4><p>Con las diapositivas del M1 salen cuatro (las de p10). El M2 p7 agrega las «Ventajas del Servicio de Directorio de Microsoft»: <b>Dinámico</b>; <b>Flexible</b> en contenido (cualquier información que pueda almacenarse en un fichero) y en organización (localizar la información de distintas maneras, incluso búsquedas aproximadas); <b>Seguro</b>; <b>Configurable</b>. Juntando las dos fuentes tenés más de cinco sin inventar nada:</p><ol><li>Control centralizado de los recursos de la red (M1 p10).</li><li>Administración centralizada o descentralizada según las necesidades de la empresa (M1 p10).</li><li>Almacena en forma segura los objetos en una estructura lógica (M1 p10).</li><li>Optimiza el tráfico de la red (M1 p10).</li><li>Es flexible: guarda cualquier tipo de información y permite buscarla de distintas maneras, incluso con búsquedas aproximadas (M2 p7).</li><li>Es dinámico, seguro y configurable (M2 p7).</li></ol><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>P25-T2 D1: «Mencione 5 ventajas al implementar un Servicio de Directorio en una red corporativa». R24 D1: «a) ¿Qué es un Servicio de Directorio? b) ¿Cuáles son sus funciones? c) Enumere y explique 2 roles y 2 características». P25-T1 D1: «al menos cinco tipos de objetos… y diga qué representan». Una enumeración incompleta vale cero: si piden 5, escribí 5 o 6. En la definición, no te olvides de la segunda mitad (gestionar el acceso) ni de X.500/LDAP/TCP-IP.</p></div>"
  },
  {
   "id": "m1-s4",
   "titulo": "Ediciones de Windows Server",
   "estrellas": 1,
   "pags": "p12–15",
   "html": "<p>No todas las organizaciones necesitan lo mismo: Microsoft vende el mismo sistema en ediciones distintas según tamaño y uso. El parcial nunca lo tomó; alcanza con reconocer qué edición pertenece a qué versión.</p><div class=\"tbl\"><table><thead><tr><th>Versión</th><th>Ediciones (textual)</th></tr></thead><tbody><tr><td>2012 (p12)</td><td>Standard · Datacenter · Foundation · Essentials · Microsoft Hyper-V 2012 · Windows Storage Server 2012 Workgroup · Windows Storage Server 2012 Standard · Windows Multipoint Server 2012 Standard · Windows Multipoint Server 2012 Premium</td></tr><tr><td>2016 (p13)</td><td>Embedded · Education · Standard · Datacenter · «Windows Server Enterprise» (así, sin el año)</td></tr><tr><td>2019 (p14)</td><td>Standard · Datacenter</td></tr><tr><td>2022 (p15)</td><td>Standard · Datacenter · Datacenter Azure Editions</td></tr></tbody></table></div><p>Standard y Datacenter son las únicas que están en las cuatro versiones. 2012 es la que más ediciones lista (9); 2019, la que menos (2). Azure Editions aparece sólo en 2022 y es una variante de <b>Datacenter</b>.</p>"
  },
  {
   "id": "m1-s5",
   "titulo": "Windows Server Core",
   "estrellas": 2,
   "pags": "p16",
   "html": "<p>Una interfaz gráfica en un servidor consume recursos y agrega componentes que hay que mantener y proteger. Server Core elimina la GUI: menos superficie de ataque y menos hardware. Lo tomaron en MOD 2a («Windows Server Core y ventajas de utilizarlo»).</p><div class=\"def\"><b>Windows Server Core</b><p>Es una versión de instalación del Sistema Operativo sin interface gráfica</p><span class=\"src\">M1 p16</span></div><h4>Características (p16, textual)</h4><ul><li>Es más seguro, y ofrece una opción de instalación que requiere menos recursos de hardware</li><li>Puede ser convertido a la opción con interface gráfica</li><li>Es la opción de instalación por defecto de Windows Server 2012</li><li>Es administrado localmente usando <code>sconfig.cmd</code> y Windows PowerShell</li><li>Se puede administrar remotamente habilitando la opción de administración remota</li></ul><h4>Ventajas para responder MOD 2a</h4><ol><li><b>Más seguro</b> (no tiene interfaz gráfica).</li><li><b>Menos recursos de hardware.</b></li><li><b>No es una decisión irreversible:</b> puede convertirse a la opción con GUI.</li><li><b>Igual se administra cómodo:</b> en forma local con <code>sconfig.cmd</code> y PowerShell, y en forma remota habilitando la administración remota (desde Server Manager de otro servidor, ver s10 y s15).</li></ol><div class=\"tbl\"><table><thead><tr><th></th><th>Server Core</th><th>Instalación con GUI</th></tr></thead><tbody><tr><td>Interfaz</td><td>Sin interface gráfica</td><td>Con interface gráfica</td></tr><tr><td>Seguridad</td><td>Más seguro</td><td>—</td></tr><tr><td>Hardware</td><td>Requiere menos recursos</td><td>—</td></tr><tr><td>Opción por defecto en 2012</td><td>Sí</td><td>No</td></tr><tr><td>Administración local</td><td>sconfig.cmd y Windows PowerShell</td><td>Server Manager y consolas</td></tr><tr><td>Administración remota</td><td>Habilitando la opción de administración remota</td><td>—</td></tr><tr><td>Conversión</td><td>Puede convertirse a la opción con GUI</td><td>—</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Los distractores esperables invierten un rasgo: «requiere <i>más</i> recursos», «<i>no puede</i> convertirse a GUI», «<i>sólo</i> se administra localmente», «la opción por defecto es la GUI». Todos falsos según p16. Si te piden ventajas, no alcanza con decir «no tiene GUI»: eso es la definición, no la ventaja.</p></div>"
  },
  {
   "id": "m1-s6",
   "titulo": "Roles y Funciones",
   "estrellas": 2,
   "pags": "p17",
   "html": "<p>Un servidor recién instalado no hace nada para la red: hay que decirle qué va a ser (controlador de dominio, servidor de archivos, servidor de certificados). Los roles empaquetan todo lo necesario para cada una de esas tareas. Lo tomaron en los dos temas de 2025 (P25-T1 D2 y P25-T2 D2).</p><p>La diapositiva se titula «Roles en Windows Server 2012» y tiene dos listas: <b>Funciones</b> (ejemplos) y <b>Roles</b> (qué son).</p><h4>Funciones (p17)</h4><ol><li><b>Servidor de Archivos</b></li><li><b>Controlador de Dominio: Servicio de Directorio</b></li><li><b>Servidor de Certificados</b></li></ol><p>Son exactamente las tres que pidió P25-T2 D2 («al menos 3 funciones… y describa cada una»). Descripción de cada una con el material de la cátedra:</p><div class=\"tbl\"><table><thead><tr><th>Función</th><th>Qué hace</th><th>Fuente</th></tr></thead><tbody><tr><td>Servidor de Archivos</td><td>Comparte carpetas para que se accedan desde la red (las carpetas pueden ser compartidas, no así los archivos), por camino UNC <code>\\\\nombre_servidor\\nombrecompartido</code>; se protegen con permisos NTFS y de carpeta compartida.</td><td>M5 p31</td></tr><tr><td>Controlador de Dominio: Servicio de Directorio</td><td>Servidor que hospeda la base de datos de Active Directory (<code>ntds.dit</code>) y el SYSVOL; los servicios KDC y Autenticación Kerberos autentican los objetos. Se debe implementar al menos 2 Controladores de Dominio en un dominio.</td><td>M2 p22</td></tr><tr><td>Servidor de Certificados</td><td>El material sólo lo nombra; no lo describe (ver agregado abajo).</td><td>M1 p17</td></tr></tbody></table></div><div class=\"agregado\"><b>Agregado</b><p><b>Servidor de Certificados:</b> emite y administra certificados digitales para la organización (identifican usuarios, equipos y servicios y se usan para cifrar y firmar). En Windows Server es el rol Active Directory Certificate Services. Nada de esto está en las diapositivas.</p></div><h4>Roles (p17, textual)</h4><ul><li>Son un conjunto de componentes de servicios que ofrecen una funcionalidad determinada asociada al rol que representan</li><li>En la consola de Server Manager los servidores que tienen similares roles son agrupados</li><li>Cuando se instala un rol, además de agregar componentes, el servidor configura opciones y servicios dependientes que son necesarios para el funcionamiento del rol</li></ul><div class=\"def\"><b>Rol</b><p>Son un conjunto de componentes de servicios que ofrecen una funcionalidad determinada asociada al rol que representan</p><span class=\"src\">M1 p17</span></div><h4>Roles que aparecen en el resto del material (para «nombre al menos tres»)</h4><div class=\"tbl\"><table><thead><tr><th>Rol (nombre en la consola)</th><th>Para qué sirve, según el material</th><th>Fuente</th></tr></thead><tbody><tr><td>Active Directory Domain Services (AD DS)</td><td>Convierte al servidor en controlador de dominio: instalar el rol y después «Promote this server to Domain Controller»</td><td>M2 p26, TP2</td></tr><tr><td>DHCP Server</td><td>Otorga direcciones IP automáticamente, asegura la configuración correcta y la actualiza en el cliente</td><td>M4 p18, TP3</td></tr><tr><td>DNS</td><td>Resuelve nombres de host a IP y viceversa, ubica controladores de dominio y catálogos globales, ubica servidores de mail</td><td>M4 p36</td></tr><tr><td>Hyper-V</td><td>Es un rol de Windows Server 2012 que permite virtualizar el hardware de un servidor</td><td>M8 p39, TP8</td></tr><tr><td>Print and Document Services</td><td>Servicios de impresión (en el TP1 se instala en el Core en forma remota)</td><td>TP1</td></tr><tr><td>Remote Access</td><td>Routing (LAN routing) y VPN</td><td>TP4, TP7</td></tr><tr><td>Network Policy and Access Services</td><td>Servidor RADIUS (NPS)</td><td>TP7, M7</td></tr></tbody></table></div><div class=\"agregado\"><b>Agregado</b><p>En Windows Server en español, la palabra «funciones» se usó como traducción de <i>roles</i> (y «características» como traducción de <i>features</i>). Por eso la cátedra titula «Roles» y lista «Funciones», y por eso R24 D1c pide «2 roles y 2 características»: casi seguro quiere roles y features (ver s7). Esto es inferencia, no está en el material.</p></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>P25-T1 D2: «Defina qué es un Rol… nombre al menos tres roles y explique para qué sirven». P25-T2 D2: «Enumere al menos 3 funciones… y describa a cada una». La respuesta completa tiene: la definición textual, los tres ítems de p17 (o tres roles de la tabla) <b>cada uno con su para qué</b>, y lo que hace el servidor al instalar el rol (configura opciones y servicios dependientes). En múltiple choice, el distractor clásico le pega a un rol un rasgo de los features: «generalmente no proveen directamente un servicio a los clientes».</p></div>"
  },
  {
   "id": "m1-s7",
   "titulo": "Prestaciones («Features») y Features on Demand",
   "estrellas": 2,
   "pags": "p18–19",
   "html": "<p>No todo lo que se instala en un servidor es un servicio para la red: backup, clustering o PowerShell son piezas que usa el propio servidor o que necesitan otros roles. Esas piezas son los features. Se confunden con los roles, así que la tabla comparativa es lo central.</p><div class=\"def\"><b>Prestaciones («Features»)</b><p>Son componentes que forman parte del servidor. Ejemplo el Windows Server Backup o el Failover Clustering</p><span class=\"src\">M1 p18</span></div><ul><li>Generalmente no proveen directamente un servicio a los clientes de la red</li><li>Los roles pueden tener «features» como servicios dependientes</li></ul><div class=\"def\"><b>Features on Demand</b><p>Es una característica del Sistema Operativo que permite la instalación de los «features» desde un origen instalador (archivos o imagen) en base a las necesidades de configuración que tenga la red</p><span class=\"src\">M1 p18</span></div><h4>Algunos features de Windows Server (p19)</h4><ul><li>.NET Framework 4.5</li><li>Background Intelligent Transfer Service (BITS)</li><li>Windows Bitlocker Drive Encryption</li><li>Cliente NFS</li><li>Group Policy Management</li><li>Network Load Balancing (NLB)</li><li>Remote Server Administration Tools</li><li>Windows PowerShell</li><li>Telnet Client y Telnet Server</li><li>Windows Server Migration Tools</li></ul><p>Más los dos ejemplos de p18: Windows Server Backup y Failover Clustering. Ojo: <b>Windows PowerShell y RSAT son features</b>, no roles.</p><h4>Rol vs. Feature</h4><div class=\"tbl\"><table><thead><tr><th></th><th>Rol</th><th>Feature</th></tr></thead><tbody><tr><td>Qué es</td><td>Conjunto de componentes de servicios con una funcionalidad determinada asociada al rol</td><td>Componente que forma parte del servidor</td></tr><tr><td>Servicio a los clientes</td><td>Sí: ofrece la funcionalidad del rol (archivos, directorio, certificados)</td><td>Generalmente no lo provee directamente</td></tr><tr><td>Dependencias</td><td>Puede tener features como servicios dependientes</td><td>Es el que suele ser dependencia de un rol</td></tr><tr><td>Al instalarlo</td><td>El servidor configura opciones y servicios dependientes</td><td>Puede instalarse desde un origen instalador (Features on Demand)</td></tr><tr><td>En Server Manager</td><td>Los servidores con roles similares se agrupan</td><td>—</td></tr><tr><td>Ejemplos</td><td>Servidor de Archivos, Controlador de Dominio, Servidor de Certificados</td><td>Windows Server Backup, Failover Clustering, BITS, NLB, PowerShell, RSAT</td></tr><tr><td>Cmdlets (p41)</td><td>Get-/Install-/Remove-WindowsFeature sirven para los dos</td><td>ídem</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>El distractor de inversión es «los features pueden tener roles como servicios dependientes» (es al revés). El de mezcla es «un rol generalmente no provee directamente un servicio a los clientes» (eso es de los features). Y el de cambio de criterio en Features on Demand: instala «en base a las necesidades de configuración que tenga la red», no según la edición ni la licencia.</p></div>"
  },
  {
   "id": "m1-s8",
   "titulo": "Server Manager y Herramientas Administrativas",
   "estrellas": 1,
   "pags": "p20–21",
   "html": "<p>Administrar un servidor desde decenas de ventanas sueltas es lento y propenso a errores. Server Manager concentra las tareas comunes y las herramientas administrativas dan la consola específica de cada rol.</p><div class=\"def\"><b>Server Manager</b><p>Es la herramienta gráfica principal para administrar servidores con Windows Server 2012 en forma local o remota</p><span class=\"src\">M1 p20</span></div><h4>Server Manager permite (p20)</h4><ul><li>Adicionar roles y features</li><li>Iniciar sesiones de Windows PowerShell</li><li>Ver eventos</li><li>Realizar tareas de configuración de los servidores</li><li>Incluye la Herramienta «Analizador de Mejores Prácticas», que le permite al administrador conocer la «salud» de los roles en los servidores</li></ul><h4>Herramientas Administrativas (p21)</h4><p>Son herramientas que se pueden instalar cuando se agregan roles en los servidores y permiten administrar eficientemente los servidores. Son:</p><ul><li>Active Directory Administrative Center</li><li>Active Directory Users and Computers</li><li>Consola DNS</li><li>Visor de Sucesos</li><li>Group Policy Management Console</li><li>IIS Manager</li><li>Perfomance Monitor (así en la diapositiva)</li><li>Resource Monitor</li><li>Task Scheduler</li></ul><div class=\"def\"><b>RSAT</b><p>Remote Server Administrative Tools son todas las Herramientas Administrativas que permiten administrar remotamente un servidor y que se pueden instalar por ejm. en Windows 8. La «feature» se llama RSAT</p><span class=\"src\">M1 p21</span></div><p>RSAT es la vía para administrar desde una estación de trabajo, sin entrar al servidor.</p><div class=\"agregado\"><b>Agregado</b><p>Erratas de la cátedra: «Perfomance Monitor» es <b>Performance Monitor</b>. La p21 dice «Remote Server Administrative Tools» y la p19 «Remote Server Administration Tools»: el nombre correcto es el de la p19.</p></div>"
  },
  {
   "id": "m1-s9",
   "titulo": "Servicios que se ejecutan en el servidor",
   "estrellas": 1,
   "pags": "p22–23",
   "html": "<p>Los roles funcionan gracias a programas que corren todo el tiempo sin usuario logueado. Si uno no arranca o se cae, el rol deja de andar; por eso hay que configurar cómo arranca y qué pasa si falla.</p><div class=\"def\"><b>Servicios</b><p>Los servicios son programas que corren en background y ofrecen sus servicios al servidor y a los clientes</p><span class=\"src\">M1 p22</span></div><ul><li>Se debe configurar el <b>tipo de arranque</b> del servicio (Automático, Manual o Deshabilitado)</li><li>Se debe configurar el <b>tipo de acción a realizar cuando el servicio se cae</b></li></ul><div class=\"def\"><b>Cuentas de Servicio Administradas</b><p>Windows Server 2012 soporta Cuentas de Servicio Administradas, las cuales son un tipo de cuenta de dominio cuyas claves son administradas automáticamente por el Sistema Operativo, sin la intervención del administrador, lo cual previene errores en los cambios de claves de estas cuentas.</p><span class=\"src\">M1 p22</span></div><p>Tres cosas que se cambian en los distractores: es una cuenta <b>de dominio</b> (no local); la clave la maneja <b>el sistema operativo</b> (no el administrador); el beneficio es <b>prevenir errores</b> en los cambios de clave.</p><h4>Herramienta para configurar los servicios (p23, imagen)</h4><p>Captura de la consola <b>Services</b> → <i>Services (Local)</i>, con columnas <b>Name, Description, Status, Startup Type, Log On As</b>. Está seleccionado <b>Print Spooler</b> (Running, Automatic, Local System) y el panel izquierdo muestra su descripción y el enlace <i>Start the service</i>. En <i>Startup Type</i> se ven valores Automatic, Manual y «Manual (Trig…)»; en <i>Log On As</i>, Local System, Local Service y Network Service. Abajo, pestañas <i>Extended</i> y <i>Standard</i>.</p><p>Los cmdlets para manejar servicios desde PowerShell están en s16 (p39).</p>"
  },
  {
   "id": "m1-s10",
   "titulo": "Herramienta para la Administración Remota",
   "estrellas": 1,
   "pags": "p24",
   "html": "<p>Sentarse frente a cada servidor no escala, y los Server Core ni siquiera tienen escritorio. Por eso lo normal es administrar a distancia.</p><ul><li>La administración remota de un servidor es el método <b>mayormente usado</b>, en lugar de logearse localmente en el servidor</li><li>Con la Herramienta de Administración Remota de Windows (<b>WindowsRM</b>) se pueden usar <b>consolas, utilitarios de línea de comandos, o Windows PowerShell</b> para realizar tareas de administración en forma remota</li><li>El <b>Escritorio Remoto</b> es una herramienta que <b>aún</b> permite la administración remota de Windows como si estuviera logeado localmente</li></ul><div class=\"tbl\"><table><thead><tr><th></th><th>WindowsRM</th><th>Escritorio Remoto</th></tr></thead><tbody><tr><td>Cómo se trabaja</td><td>Consolas, utilitarios de línea de comandos o PowerShell contra el servidor remoto</td><td>Sesión completa, como si estuviera logeado localmente</td></tr><tr><td>En Server Manager (p34)</td><td>«Remote management: Enabled»</td><td>«Remote Desktop: Disabled» (por defecto)</td></tr><tr><td>En sconfig (p37)</td><td>4) Configure Remote Management</td><td>7) Remote Desktop</td></tr></tbody></table></div><div class=\"agregado\"><b>Agregado</b><p>La cátedra escribe «WindowsRM»; el nombre real es <b>WinRM</b> (Windows Remote Management). En el TP1 aparece como el error «WinRM Negotiate Authentication Error».</p></div>"
  },
  {
   "id": "m1-s11",
   "titulo": "Medios de instalación: ventajas y desventajas",
   "estrellas": 2,
   "pags": "p25–29",
   "html": "<p>Instalar un servidor con un DVD está bien; instalar cincuenta, no. Cada medio cambia velocidad, posibilidad de actualizar la imagen y cantidad de instalaciones simultáneas. R24-T2 D2a pidió «al menos 4, con ventajas y desventajas».</p><p><b>p25 (imagen):</b> «Windows Server 2012 deployment method options include:» y tres íconos: <b>Optical disk</b>, <b>USB media</b> y <b>Windows DS</b>.</p><div class=\"tbl\"><table><thead><tr><th>Medio</th><th>Ventajas (textual)</th><th>Desventajas (textual)</th></tr></thead><tbody><tr><td>Medio óptico (p26)</td><td>Es el método tradicional de instalación</td><td>Requiere un drive para DVD · Es más lento que USB · No se puede actualizar la imagen sin reemplazar la media · Se puede hacer una instalación por vez</td></tr><tr><td>Media USB (p27)</td><td>Todos los servidores permiten bootear de USB · La imagen puede ser actualizada junto con los drivers · Se puede usar un archivo de respuestas junto a los instaladores</td><td>Requiere que se prepare el medio USB desde una imagen ISO</td></tr><tr><td>Imagen Montada (p28)</td><td>Con la Virtualización se puede montar una imagen e instalar desde allí la máquina virtual</td><td>Ninguna</td></tr><tr><td>Recurso Compartido de Red (p28)</td><td>Es posible bootear el servidor desde un DVD o USB y luego conectarse a un recurso compartido dónde se encuentran los instaladores</td><td>Es mucho más lento que usar Windows DS (Deployment Services) · Si tiene DVD o USB, es mejor usar esas herramientas para instalar</td></tr><tr><td>Windows Deployment Services (p29)</td><td>Se puede instalar el SO desde un archivo de imagen .wim o desde archivos VHD · Puede utilizar Windows Automated Installation Kit (AIK) · Los clientes bootean desde la placa de Red (PXE) · Windows DS permite múltiples instalaciones haciendo uso de las facilidades de multicast</td><td>(la diapositiva no lista)</td></tr><tr><td>System Center Configuration Manager (p29)</td><td>(sólo nombrado)</td><td>—</td></tr><tr><td>Plantillas de Máquinas Virtuales (p29)</td><td>(sólo nombrado)</td><td>—</td></tr></tbody></table></div><h4>Cómo se relacionan (para no mezclar)</h4><ul><li><b>Velocidad:</b> óptico es más lento que USB; recurso de red es mucho más lento que Windows DS.</li><li><b>Actualizar la imagen:</b> óptico no puede sin cambiar la media; USB sí, junto con los drivers.</li><li><b>Cantidad:</b> óptico, una instalación por vez; Windows DS, múltiples por multicast.</li><li><b>Boot:</b> USB bootea del pendrive; Windows DS, de la placa de red por PXE; recurso de red bootea de DVD o USB y después va a la red.</li><li><b>Archivo de respuestas</b> es ventaja de USB; <b>AIK</b> es de Windows DS.</li><li>La <b>imagen montada</b> es la única con desventajas «Ninguna», y sólo aplica a virtualización.</li></ul><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>R24-T2 D2a: «Medios desde los cuales se puede instalar Windows Server (al menos 4). Ventajas y desventajas de cada uno». Elegí los cuatro con ventajas y desventajas completas en la diapositiva: óptico, USB, imagen montada y recurso de red (Windows DS como quinto, con sus cuatro ventajas). En múltiple choice, los distractores pasan una ventaja o desventaja de un medio a otro: «una instalación por vez» le pertenece al óptico, «archivo de respuestas» al USB, «multicast» a Windows DS.</p></div>"
  },
  {
   "id": "m1-s12",
   "titulo": "Tipos de instalación, requerimientos de hardware y proceso",
   "estrellas": 1,
   "pags": "p30–32",
   "html": "<p>Antes de arrancar el instalador hay que saber si se actualiza un servidor existente o se instala uno limpio, y si el hardware alcanza.</p><h4>Tipos de Instalación (p30, imagen)</h4><p>Pantalla «Install Windows → Which type of installation do you want?»:</p><div class=\"tbl\"><table><thead><tr><th>Opción</th><th>Texto de la pantalla</th></tr></thead><tbody><tr><td>Upgrade</td><td>Keep your files, settings, and programs and upgrade Windows. Be sure to back up your files before upgrading.</td></tr><tr><td>Custom (advanced)</td><td>Install a clean copy of Windows, select where you want to install it, or make changes to disks and partitions. This option does not keep your files, settings, and programs.</td></tr></tbody></table></div><p>Abajo dice «Upgrade has been disabled — To upgrade, start the installation from Windows»: el upgrade sólo se habilita si el instalador se lanza desde un Windows ya instalado; booteando del medio, sólo queda Custom.</p><h4>Requerimientos de Hardware (p31)</h4><div class=\"tbl\"><table><thead><tr><th>Requisito</th><th>Valor</th></tr></thead><tbody><tr><td>Arquitectura de procesador</td><td>x64</td></tr><tr><td>Velocidad de procesador</td><td>1.4 GHz</td></tr><tr><td>Memoria RAM</td><td>512 MB</td></tr><tr><td>Espacio en disco</td><td>32 GB</td></tr><tr><td>Nota</td><td>Mayor espacio en disco es necesario para servidores que poseen más de 16 GB de RAM</td></tr></tbody></table></div><p>Los números se prestan a cruzarse: 512 MB de RAM, 32 GB de disco, y el umbral de 16 GB de RAM. El TP1 usa 512 MB para el Core.</p><h4>Proceso de Instalación (p32, imagen)</h4><p>Primera pantalla del «Programa de instalación de Windows» (Windows Server 2012): se elige <b>Idioma que va a instalar</b>, <b>Formato de hora y moneda</b> y <b>Teclado o método de entrada</b>, y luego «Siguiente». La diapositiva no muestra los pasos siguientes.</p>"
  },
  {
   "id": "m1-s13",
   "titulo": "Configuraciones post-instalación",
   "estrellas": 1,
   "pags": "p33–34",
   "html": "<p>El servidor recién instalado tiene un nombre aleatorio, IP por DHCP y está en un grupo de trabajo: así no sirve como servidor. Lo primero es dejarlo identificable, en red y administrable.</p><h4>Configuraciones postinstalación (p33)</h4><ol><li>Configurar la dirección IP</li><li>Configurar el nombre del servidor</li><li>Unir el servidor al dominio de Active Directory</li><li>Configurar la Zona Horaria</li><li>Activar las actualizaciones automáticas</li><li>Habilitar el escritorio remoto</li><li>Configurar el firewall</li></ol><h4>Configurar el Servidor con el Server Manager (p34, imagen)</h4><p>Captura de <b>Server Manager → Local Server → PROPERTIES</b>. Menú izquierdo: Dashboard, Local Server, All Servers, File and Storage Services. Cada tarea de p33 tiene su campo en esta pantalla:</p><div class=\"tbl\"><table><thead><tr><th>Campo en Local Server</th><th>Valor en la captura</th><th>Tarea de p33</th></tr></thead><tbody><tr><td>Computer name</td><td>WIN-7H34LT5DP0H (nombre aleatorio)</td><td>Configurar el nombre</td></tr><tr><td>Workgroup</td><td>WORKGROUP</td><td>Unir al dominio</td></tr><tr><td>Ethernet</td><td>IPv4 address assigned by DHCP, IPv6 enabled</td><td>Configurar la dirección IP</td></tr><tr><td>Windows Firewall</td><td>Public: On</td><td>Configurar el firewall</td></tr><tr><td>Remote management</td><td>Enabled</td><td>(administración remota, s10)</td></tr><tr><td>Remote Desktop</td><td>Disabled</td><td>Habilitar el escritorio remoto</td></tr><tr><td>Windows Update</td><td>Not configured</td><td>Activar actualizaciones automáticas</td></tr><tr><td>Time zone</td><td>(UTC+10:…)</td><td>Configurar la zona horaria</td></tr></tbody></table></div><p>También muestra NIC Teaming (Disabled), Windows Error Reporting (Off), IE Enhanced Security Configuration (On), Product ID (Not activated), versión Microsoft Windows NT 6.2.8400.0 y hardware (Microsoft Corporation Virtual Machine, 4 GB RAM).</p><p>En un Server Core, las mismas tareas se hacen con <code>sconfig.cmd</code> (s15). Unir al dominio sin conectividad: <code>djoin</code> (s14).</p>"
  },
  {
   "id": "m1-s14",
   "titulo": "Unión al dominio en forma offline (djoin)",
   "estrellas": 1,
   "pags": "p35",
   "html": "<p>Unir un servidor al dominio normalmente exige que vea un controlador de dominio en ese momento. Cuando no hay conectividad (o se prepara antes), la unión offline divide la operación en dos máquinas mediante un archivo.</p><h4>Pasos (p35, textual)</h4><ol><li>Se debe asegurar que el usuario que hace la operación tenga privilegios de administrador o privilegios para unir computadoras al dominio</li><li>Se debe ejecutar <b>en el controlador de dominio</b> el comando <code>djoin</code> para generar el archivo y reservar el nombre del servidor a unir</li><li>Se debe transferir el archivo generado en el controlador de dominio al servidor que se quiere unir</li><li>Se debe ejecutar el comando <code>djoin</code> <b>en el servidor que se quiere unir</b> y luego se lo debe reinicializar</li></ol><p><code>djoin</code> se ejecuta <b>dos veces</b>, en dos máquinas distintas: primero en el DC (genera archivo y reserva nombre), después en el servidor (aplica el archivo y reinicia).</p><p>La diapositiva no da los parámetros de <code>djoin</code>; no se agregan acá.</p>"
  },
  {
   "id": "m1-s15",
   "titulo": "Configurar un Server Core con sconfig.cmd",
   "estrellas": 2,
   "pags": "p36–37",
   "html": "<p>Sin GUI no hay Server Manager local para las tareas post-instalación. <code>sconfig.cmd</code> es un menú de texto que las resuelve con números.</p><p>Se ejecuta el comando <code>sconfig.cmd</code> <b>en el servidor con la versión core</b> y se puede (p36):</p><ul><li>Configurar Información de dominio</li><li>Cambiar el Nombre del Servidor</li><li>Adicionar cuentas de administrador con privilegios locales</li><li>Configurar WindowsRM</li><li>Habilitar las actualizaciones automáticas</li><li>Configurar el escritorio remoto</li><li>Configurar la placa de red</li><li>Configurar dia y hora</li><li>Ejecutar restart del sistema</li><li>Ejecutar Shutdown del sistema</li></ul><h4>Menú «Server Configuration» (p37, imagen)</h4><pre class=\"cmd\">1) Domain/Workgroup:            Workgroup:  WORKGROUP\n2) Computer Name:               WIN-ONWR89345\n3) Add Local Administrator\n4) Configure Remote Management\n5) Windows Update Settings:     Manual\n6) Download and Install Updates\n7) Remote Desktop:              Disabled\n8) Network Settings\n9) Date and Time\n10) Log Off User\n11) Restart Server\n12) Shut Down Server\n13) Exit to Command Line\nEnter number to select an option:</pre><p>La ventana se titula «Administrator: C:\\Windows\\system32\\cmd.exe - sconfig». Lo que <b>no</b> está en la lista: instalar roles o features (eso se hace con PowerShell o en forma remota desde Server Manager).</p><p>Las opciones que usa el TP1: <b>2 Computer Name</b> y <b>8 Network Settings → 1 Set Network Adapter Address → S</b> (IP estática); el TP2 usa la <b>1 Domain/Workgroup → D</b> para unir el Core al dominio.</p>"
  },
  {
   "id": "m1-s16",
   "titulo": "Windows PowerShell y cmdlets comunes",
   "estrellas": 2,
   "pags": "p38–41",
   "html": "<p>Repetir la misma tarea en veinte servidores con clics es lento y no deja registro. PowerShell la convierte en un comando o un script que se repite igual. R24-T2 D2b pidió «¿Qué es Windows PowerShell? Dé un ejemplo».</p><div class=\"def\"><b>Windows PowerShell</b><p>Es un lenguaje de scripting y una interface de línea de comandos</p><span class=\"src\">M1 p38</span></div><ul><li>Se ejecutan <b>cmdlets</b></li><li>Está diseñado para <b>automatizar las tareas administrativas</b> y es un lenguaje pensado <b>puramente para administrar el Sistema Operativo</b></li><li>El lenguaje está formado por <b>verbos y sustantivos</b></li><li>Algunos de los verbos: Get, New, Set, Restart, Resume, Stop, Suspend, Clear, Limit, Remove, etc.</li></ul><p>Un cmdlet es <i>Verbo-Sustantivo</i>: en <code>Get-Service</code>, «Get» es el verbo y «Service» el sustantivo.</p><h4>Service Cmdlets (p39)</h4><div class=\"tbl\"><table><thead><tr><th>Cmdlet</th><th>Qué hace (textual)</th></tr></thead><tbody><tr><td>Get-Service</td><td>Visualiza las propiedades de un servicio</td></tr><tr><td>New-Service</td><td>Crea un Nuevo servicio</td></tr><tr><td>Restart-Service</td><td>Rearranca un servicio</td></tr><tr><td>Resume-Service</td><td>Reanuda un servicio suspendido</td></tr><tr><td>Set-Service</td><td>Configura las propiedades de un servicio</td></tr><tr><td>Start-Service</td><td>Inicia un servicio parado</td></tr><tr><td>Stop-Service</td><td>Para un servicio en ejecución</td></tr><tr><td>Suspend-Service</td><td>Suspende un servicio</td></tr></tbody></table></div><p>Pares que se confunden: <b>Resume</b> reanuda un servicio <i>suspendido</i>; <b>Start</b> inicia uno <i>parado</i>. <b>Get</b> visualiza propiedades; <b>Set</b> las configura.</p><h4>Cmdlets para el Log de Eventos (p40)</h4><div class=\"tbl\"><table><thead><tr><th>Cmdlet</th><th>Qué hace (textual)</th></tr></thead><tbody><tr><td>Get-EventLog</td><td>Muestra los eventos registrados en un log específico</td></tr><tr><td>Clear-EventLog</td><td>Borra todas las entradas en un log específico</td></tr><tr><td>Limit-EventLog</td><td>Configura la edad y el tamaño de un log de eventos</td></tr><tr><td>New-EventLog</td><td>Crea un Nuevo log de eventos</td></tr><tr><td>Remove-EventLog</td><td>Elimina un log de eventos personalizado</td></tr><tr><td>Show-EventLog</td><td>Muestra el log de eventos de una computadora</td></tr><tr><td>Write-EventLog</td><td>Permite escribir eventos en un log de eventos</td></tr></tbody></table></div><p><b>Clear</b> borra las entradas pero el log sigue existiendo; <b>Remove</b> elimina el log (personalizado). <b>Get</b> muestra eventos de un log específico; <b>Show</b> muestra el log de eventos de una computadora.</p><h4>Cmdlets para procesos (p40)</h4><ul><li><code>Get-Process</code>: obtiene información sobre un proceso</li><li><code>Start-Process</code>: arranca un proceso</li></ul><h4>Módulo ServerManager (p41)</h4><div class=\"tbl\"><table><thead><tr><th>Cmdlet</th><th>Qué hace (textual)</th></tr></thead><tbody><tr><td>Get-WindowsFeature</td><td>Muestra la lista de «roles» y «features» de un servidor. Muestra si las «features» están instaladas y si están disponibles</td></tr><tr><td>Install-WindowsFeature</td><td>Instala un «role» o una «feature» en el servidor</td></tr><tr><td>Add-WindowsFeature</td><td>Es un alias del comando anterior y está disponible en versiones previas del Sistema operativo</td></tr><tr><td>Remove-WindowsFeature</td><td>Desinstala un «role» o «feature»</td></tr></tbody></table></div><p>Aunque se llamen «WindowsFeature», sirven para <b>roles y features</b>.</p><div class=\"ej\"><b>Ejemplo</b><p>Para el «dé un ejemplo»: <code>Get-Service</code> visualiza las propiedades de un servicio; <code>Install-WindowsFeature</code> instala un rol o feature. El M2 p27 da uno de la cátedra para un Core: <code>Install-Windowsfeature –name AD-Domain-Services</code> (instala los binarios del rol de controlador de dominio).</p></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>R24-T2 D2b y MOD 2b. El parcial teórico no pide sintaxis, pero el ejemplo es obligatorio: nombrá un cmdlet y decí qué hace. Distractores esperables: «verbos y adjetivos» en vez de verbos y sustantivos; «pensado para desarrollar aplicaciones» en vez de puramente para administrar el SO.</p></div>"
  },
  {
   "id": "m1-s17",
   "titulo": "Windows PowerShell ISE",
   "estrellas": 2,
   "pags": "p42",
   "html": "<p>Escribir y depurar scripts largos en una consola de línea de comandos es incómodo. ISE da un editor gráfico para escribirlos, ejecutarlos y corregirlos.</p><div class=\"def\"><b>Windows PowerShell ISE</b><p>Es un entorno de scripting integrado con interface gráfica que ayuda en la ejecución de los scripts en PowerShell</p><span class=\"src\">M1 p42</span></div><p><b>Captura de p42:</b> ventana «Windows PowerShell Integrated Scripting Environment (ISE)», con menú File, Edit, View, Debug, Help; pestañas de scripts (<i>Untitled1.ps1</i>, <i>Sample.ps1</i>); botones para ejecutar y detener; y un panel de edición con números de línea mostrando un script con <code>if</code>, <code>Write-Host</code>, <code>Read-Host</code>, <code>foreach</code>. Abajo, la barra de estado (Ln 1 Col 1).</p><h4>PowerShell vs. PowerShell ISE (MOD 2b)</h4><div class=\"tbl\"><table><thead><tr><th></th><th>Windows PowerShell</th><th>Windows PowerShell ISE</th></tr></thead><tbody><tr><td>Qué es</td><td>Lenguaje de scripting e interface de línea de comandos</td><td>Entorno de scripting integrado</td></tr><tr><td>Interfaz</td><td>Línea de comandos</td><td>Interface gráfica</td></tr><tr><td>Para qué</td><td>Ejecutar cmdlets y automatizar tareas administrativas</td><td>Ayudar en la ejecución de los scripts en PowerShell</td></tr><tr><td>Relación</td><td>Es el lenguaje</td><td>Es la herramienta para trabajar con scripts de ese lenguaje; no es otro lenguaje</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>MOD 2b: «Diferencia entre Windows PowerShell y Windows PowerShell ISE». R24-T2 D2b: «Windows PowerShell ISE: qué es y para qué sirve». La diferencia en una frase: PowerShell es el lenguaje y la línea de comandos; ISE es el entorno gráfico integrado para escribir y ejecutar scripts de ese lenguaje. No confundir ISE con <code>sconfig.cmd</code> (menú de texto del Core) ni con Server Manager.</p></div>"
  }
 ],
 "conexiones": "<ul><li><b>Con M2:</b> el Servicio de Directorio sigue en M2 p3–15 (X.500 y nombre distintivo, <code>ntds.dit</code>, ventajas dinámico/flexible/seguro/configurable, base de datos de propósito general vs. directorio, integración con otros servicios). Para «5 ventajas» o «funciones» se combinan M1 p10–11 con M2 p7 y p15. El rol Controlador de Dominio de p17 se instala y promueve en M2 p26–29 (incluido en Server Core con <code>Install-Windowsfeature –name AD-Domain-Services</code>).</li><li><b>Con M3:</b> los «tipos de objetos» del directorio que pide P25-T1 D1 (usuarios, grupos, computadoras, OU) se desarrollan en M3; las herramientas ADUC y ADAC de p21 son las que usa M3.</li><li><b>Con M4:</b> DNS y DHCP aparecen en p4 como Servicios de Infraestructura; en M4 se instalan como roles. La IP de post-instalación (p33) es la base de M4.</li><li><b>Con M5:</b> el Servidor de Archivos de p17 es el tema de M5 (carpetas compartidas, NTFS).</li><li><b>Con M6:</b> Group Policy Management es un feature (p19) y GPMC una herramienta administrativa (p21).</li><li><b>Con M8:</b> la imagen montada (p28) y las plantillas de VM (p29) suponen virtualización; Hyper-V es un rol (M8 p39) y Microsoft Hyper-V 2012 una edición (p12).</li><li><b>Con TP1 (práctica):</b> instalación con imagen montada en VirtualBox; Server Core con <code>sconfig.cmd</code> (opción 2 Computer Name; opción 8 Network Settings → 1 Set Network Adapter Address); administración remota del Core desde Server Manager (Add other servers to manage, TrustedHosts) e instalación remota del rol Print and Document Services y el feature Windows Server Backup. El TP2 usa la opción 1 Domain/Workgroup de sconfig para unir el Core al dominio.</li></ul>",
 "fidelidad": {
  "fuentes": "aaso_mod_1_2026.pdf, diapositivas p2–42 (texto extraído). Transcriptas desde imagen, mirándolas: p3, p5, p7 (con zoom para los subtítulos IaaS/PaaS/SaaS), p11 (con zoom para los rótulos del diagrama), p23, p25, p30, p32, p34, p37; también revisadas p24 y p42. Referencias cruzadas textuales: M2 p7, p15, p22, p26–27; M3; M4 p18, p36; M5 p31; M8 p39; TP1, TP2, TP3, TP7, TP8. Calibración: 02-patron-evaluacion (P25-T1, P25-T2, R24-T1?, R24-T2, MOD). Ampliación para el recuperatorio (dic. 2026): transcripciones automáticas de la consulta de corrección del Primer Parcial (pregunta 7, Server Core, y la explicación posterior sobre PowerShell) y de la consulta general (#2, imagen montada y regla de casos concretos; cierre sobre el formato).",
  "agregado": "Marcado con caja «Agregado»: significado de IaaS/PaaS/SaaS más allá de alojar/construir/consumir (s2); «Network» como probable NetWare en eDirectory (s3); descripción del Servidor de Certificados, que el material sólo nombra (s6 y d03); la equivalencia funciones = roles y características = features en Windows en español, que explica R24 D1c (s6); erratas «Perfomance Monitor» → Performance Monitor y «Remote Server Administrative Tools» → Administration (s8); «WindowsRM» → WinRM (s10). Las descripciones de Servidor de Archivos y Controlador de Dominio salen de M5 p31 y M2 p22 (material de la cátedra, citado). Los ejemplos de las respuestas modelo usan el escenario de los TPs. Ampliación dic. 2026: la sección «Lo que dijo el profe en las consultas» reconstruye como dudosa la primera opción de la pregunta 7 (transcripción ilegible) y marca dos contradicciones con cajas «Para el examen / Técnicamente» (PowerShell remoto «con SSH» frente a WinRM en Windows Server 2012; que un hipervisor «siempre» necesite una imagen montada). La definición general de superficie de ataque del glosario es agregada. Las 30 preguntas m1-r01 a m1-r30 son nuevas, en el formato del parcial, y salen del material del módulo y de lo dicho por el profesor.",
  "huecos": "El Servidor de Certificados (p17) no tiene descripción en ninguna diapositiva ni TP. La p32 sólo muestra la primera pantalla del instalador; el resto del proceso no está en el material. djoin (p35) no tiene parámetros en el material; no se agregaron. En p7 el subtítulo bajo IaaS se lee mal (blanco sobre celeste); se transcribió por el patrón de PaaS y SaaS, que sí se leen. Ninguna imagen quedó ilegible."
 },
 "auditoria": [
  {
   "tema": "Objetivo: Introducir al Servicio de Directorio",
   "seccion": "m1-s3",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Describir los tipos de Servicios en la Nube",
   "seccion": "m1-s2",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Describir Windows Server 2012",
   "seccion": "m1-s4",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Describir las herramientas de Administración",
   "seccion": "m1-s8",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Instalar Windows Server 2012",
   "seccion": "m1-s11",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Comprender las tareas de Post Instalación",
   "seccion": "m1-s13",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Presentar Windows Power Shell",
   "seccion": "m1-s16",
   "estado": "cubierto"
  },
  {
   "tema": "Título p3–4: Qué recursos brinda un servidor",
   "seccion": "m1-s1",
   "estado": "cubierto"
  },
  {
   "tema": "Título p5: Dónde puede residir el servidor",
   "seccion": "m1-s1",
   "estado": "cubierto"
  },
  {
   "tema": "Título p6–7: Computación en la nube",
   "seccion": "m1-s2",
   "estado": "cubierto"
  },
  {
   "tema": "Título p8–11: Introducción: Servicio de Directorio",
   "seccion": "m1-s3",
   "estado": "cubierto"
  },
  {
   "tema": "Título p12: Ediciones de Windows Server 2012",
   "seccion": "m1-s4",
   "estado": "cubierto"
  },
  {
   "tema": "Título p13: Ediciones de Windows Server 2016",
   "seccion": "m1-s4",
   "estado": "cubierto"
  },
  {
   "tema": "Título p14: Ediciones de Windows Server 2019",
   "seccion": "m1-s4",
   "estado": "cubierto"
  },
  {
   "tema": "Título p15: Ediciones de Windows Server 2022",
   "seccion": "m1-s4",
   "estado": "cubierto"
  },
  {
   "tema": "Título p16: Windows Server Core",
   "seccion": "m1-s5",
   "estado": "cubierto"
  },
  {
   "tema": "Título p17: Roles en Windows Server 2012",
   "seccion": "m1-s6",
   "estado": "cubierto"
  },
  {
   "tema": "Título p18–19: Prestaciones («Features») en Windows Server 2012",
   "seccion": "m1-s7",
   "estado": "cubierto"
  },
  {
   "tema": "Título p20: Herramienta: Server Manager",
   "seccion": "m1-s8",
   "estado": "cubierto"
  },
  {
   "tema": "Título p21: Herramientas Administrativas",
   "seccion": "m1-s8",
   "estado": "cubierto"
  },
  {
   "tema": "Título p22: Servicios que se ejecutan en el Servidor",
   "seccion": "m1-s9",
   "estado": "cubierto"
  },
  {
   "tema": "Título p23: Herramienta para Configurar los Servicios",
   "seccion": "m1-s9",
   "estado": "cubierto"
  },
  {
   "tema": "Título p24: Herramienta para la Administración Remota",
   "seccion": "m1-s10",
   "estado": "cubierto"
  },
  {
   "tema": "Título p25–29: Instalación de Windows Server 2012",
   "seccion": "m1-s11",
   "estado": "cubierto"
  },
  {
   "tema": "Título p30: Tipos de Instalación de Windows Server 2012",
   "seccion": "m1-s12",
   "estado": "cubierto"
  },
  {
   "tema": "Título p31: Requerimientos de Hardware de Windows Server 2012",
   "seccion": "m1-s12",
   "estado": "cubierto"
  },
  {
   "tema": "Título p32: Proceso de Instalación de Windows Server 2012",
   "seccion": "m1-s12",
   "estado": "cubierto"
  },
  {
   "tema": "Título p33: Configuraciones Postinstalación de Windows Server 2012",
   "seccion": "m1-s13",
   "estado": "cubierto"
  },
  {
   "tema": "Título p34: Configurar el Servidor con el Server Manager",
   "seccion": "m1-s13",
   "estado": "cubierto"
  },
  {
   "tema": "Título p35: Configurar la Unión al Dominio en forma Offline",
   "seccion": "m1-s14",
   "estado": "cubierto"
  },
  {
   "tema": "Título p36–37: Configurar una Instalación de Server Core en Windows Server 2012",
   "seccion": "m1-s15",
   "estado": "cubierto"
  },
  {
   "tema": "Título p38: Windows PowerShell",
   "seccion": "m1-s16",
   "estado": "cubierto"
  },
  {
   "tema": "Título p39–41: Algunos Cmdlets comunes",
   "seccion": "m1-s16",
   "estado": "cubierto"
  },
  {
   "tema": "Título p42: Windows PowerShell ISE",
   "seccion": "m1-s17",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: pregunta 7, herramientas locales en Server Core (sconfig/CMD sí; Server Manager, ADUC y PowerShell ISE no)",
   "seccion": "m1-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: imagen montada sin desventaja; necesitar un hipervisor no lo es (M1 p28)",
   "seccion": "m1-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: las preguntas de examen son casos concretos, no hipótesis",
   "seccion": "m1-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: administración remota y automatización con Windows PowerShell (ancho de banda, superficie de ataque, ejemplo de la minera)",
   "seccion": "m1-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: formato del recuperatorio (multiple choice, no se avisa cuántas son correctas)",
   "seccion": "m1-sp",
   "estado": "cubierto"
  }
 ],
 "glosario": [
  {
   "termino": "Servicio de Directorio",
   "def": "Aplicación que almacena y organiza la información de usuarios y recursos de una red y permite gestionar el acceso a ellos; basada en X.500 y LDAP, sobre TCP/IP.",
   "seccion": "m1-s3"
  },
  {
   "termino": "NIS",
   "def": "Network Information Services: servicio de directorio implementado por Sun para entornos UNIX.",
   "seccion": "m1-s3"
  },
  {
   "termino": "eDirectory",
   "def": "Servicio de directorio desarrollado por Novell, soportado por Network, Windows y Linux.",
   "seccion": "m1-s3"
  },
  {
   "termino": "Open Directory / Open DS",
   "def": "Open Directory es el de MAC OS X; Open DS es la nueva generación de directorio abierto de Sun. No confundirlos.",
   "seccion": "m1-s3"
  },
  {
   "termino": "IaaS / PaaS / SaaS",
   "def": "Tipos de servicios en la nube: alojar, construir y consumir, respectivamente.",
   "seccion": "m1-s2"
  },
  {
   "termino": "Nube privada",
   "def": "Tiene un único cliente; configurada por instalación, altamente automatizada, usa Windows Server y requiere muy poca configuración después.",
   "seccion": "m1-s2"
  },
  {
   "termino": "Server Core",
   "def": "Versión de instalación sin interface gráfica; más segura, menos hardware, convertible a GUI, opción por defecto en 2012.",
   "seccion": "m1-s5"
  },
  {
   "termino": "Rol",
   "def": "Conjunto de componentes de servicios que ofrecen una funcionalidad determinada asociada al rol que representan.",
   "seccion": "m1-s6"
  },
  {
   "termino": "Funciones (p17)",
   "def": "Servidor de Archivos, Controlador de Dominio: Servicio de Directorio y Servidor de Certificados.",
   "seccion": "m1-s6"
  },
  {
   "termino": "Feature (prestación)",
   "def": "Componente que forma parte del servidor; generalmente no provee servicio directo a los clientes; puede ser dependencia de un rol.",
   "seccion": "m1-s7"
  },
  {
   "termino": "Features on Demand",
   "def": "Característica que instala features desde un origen instalador (archivos o imagen) según las necesidades de configuración de la red.",
   "seccion": "m1-s7"
  },
  {
   "termino": "Server Manager",
   "def": "Herramienta gráfica principal para administrar servidores en forma local o remota; incluye el Analizador de Mejores Prácticas.",
   "seccion": "m1-s8"
  },
  {
   "termino": "Analizador de Mejores Prácticas",
   "def": "Herramienta de Server Manager que permite conocer la «salud» de los roles en los servidores.",
   "seccion": "m1-s8"
  },
  {
   "termino": "RSAT",
   "def": "Feature con las herramientas administrativas para administrar remotamente un servidor, instalable por ejemplo en Windows 8.",
   "seccion": "m1-s8"
  },
  {
   "termino": "Cuenta de Servicio Administrada",
   "def": "Cuenta de dominio cuya clave administra automáticamente el sistema operativo, sin intervención del administrador.",
   "seccion": "m1-s9"
  },
  {
   "termino": "WindowsRM",
   "def": "Herramienta de Administración Remota de Windows: consolas, utilitarios de línea de comandos o PowerShell en forma remota (WinRM).",
   "seccion": "m1-s10"
  },
  {
   "termino": "Escritorio Remoto",
   "def": "Permite administrar Windows en forma remota como si estuviera logeado localmente.",
   "seccion": "m1-s10"
  },
  {
   "termino": "Windows DS",
   "def": "Windows Deployment Services: instala desde .wim o VHD, usa AIK, clientes bootean por PXE, múltiples instalaciones por multicast.",
   "seccion": "m1-s11"
  },
  {
   "termino": "Imagen montada",
   "def": "Medio de instalación para virtualización: se monta la imagen y se instala la VM desde ahí; desventajas: ninguna.",
   "seccion": "m1-s11"
  },
  {
   "termino": "Upgrade / Custom (advanced)",
   "def": "Upgrade conserva archivos, configuraciones y programas; Custom instala una copia limpia y permite cambiar discos y particiones.",
   "seccion": "m1-s12"
  },
  {
   "termino": "djoin",
   "def": "Comando de unión al dominio offline: se ejecuta en el DC (genera archivo, reserva nombre) y luego en el servidor (que se reinicia).",
   "seccion": "m1-s14"
  },
  {
   "termino": "sconfig.cmd",
   "def": "Menú de configuración del Server Core: dominio, nombre, administradores locales, WindowsRM, updates, escritorio remoto, red, fecha y hora, restart y shutdown.",
   "seccion": "m1-s15"
  },
  {
   "termino": "Windows PowerShell",
   "def": "Lenguaje de scripting e interface de línea de comandos que ejecuta cmdlets; pensado puramente para administrar el SO.",
   "seccion": "m1-s16"
  },
  {
   "termino": "Cmdlet",
   "def": "Comando de PowerShell formado por verbo y sustantivo (Get-Service, Install-WindowsFeature).",
   "seccion": "m1-s16"
  },
  {
   "termino": "Windows PowerShell ISE",
   "def": "Entorno de scripting integrado con interface gráfica que ayuda en la ejecución de los scripts en PowerShell.",
   "seccion": "m1-s17"
  },
  {
   "termino": "Herramienta gráfica (en Server Core)",
   "def": "Server Manager, Active Directory Users and Computers y Windows PowerShell ISE son gráficas: no se usan localmente en un Server Core. Localmente valen sconfig.cmd, CMD y Windows PowerShell (Parcial 1, pregunta 7).",
   "seccion": "m1-sp"
  },
  {
   "termino": "Superficie de ataque",
   "def": "Conjunto de puntos por los que un sistema puede ser atacado. El profesor: conectarse por Escritorio Remoto «te da más superficie de ataque» que administrar con scripts de PowerShell. (La definición general es un agregado.)",
   "seccion": "m1-sp"
  },
  {
   "termino": "Sistema operativo invitado",
   "def": "El sistema operativo que se instala dentro de una máquina virtual. Según el profesor, el hipervisor lo instala desde una imagen montada.",
   "seccion": "m1-sp"
  },
  {
   "termino": "Hipervisor",
   "def": "Software que ejecuta las máquinas virtuales. En el M1 aparece por la imagen montada (p28): necesitar un hipervisor no es una desventaja de ese medio. Los tipos se ven en el M8.",
   "seccion": "m1-sp"
  },
  {
   "termino": "CMD",
   "def": "La línea de comandos de Windows (cmd.exe). sconfig.cmd se ejecuta en esa ventana y su opción 13 es «Exit to Command Line» (p37). Fue la opción correcta de la pregunta 7 del parcial, junto con sconfig.",
   "seccion": "m1-sp"
  }
 ],
 "quiz": [
  {
   "id": "m1-q01",
   "seccion": "m1-s3",
   "tema": "Definición de Servicio de Directorio",
   "pide": "verdaderas",
   "sobre": "la definición de Servicio de Directorio del Módulo 1",
   "opciones": [
    {
     "t": "Es una aplicación que almacena y organiza la información de usuarios y recursos de una red.",
     "v": true
    },
    {
     "t": "Permite a los administradores gestionar el acceso de los usuarios a los recursos de la red.",
     "v": true
    },
    {
     "t": "La mayoría de sus implementaciones se basan en X.500 y SQL, y utilizan la suite de TCP/IP.",
     "v": false
    },
    {
     "t": "La mayoría de sus implementaciones están basadas en X.500 y LDAP, y usan la suite TCP/IP.",
     "v": true
    },
    {
     "t": "Almacena usuarios y recursos, pero la gestión del acceso a esos recursos queda en cada servidor.",
     "v": false
    }
   ],
   "explicacion": "La definición de M1 p8 tiene tres partes: almacena y organiza la información de usuarios y recursos; permite a los administradores gestionar el acceso de esos usuarios a los recursos; y la mayoría de las implementaciones se basan en X.500 y LDAP sobre TCP/IP. La que cambia LDAP por SQL mezcla el directorio con una base de datos de propósito general (SQL es el estándar de esas bases, M2 p14). La que deja la gestión del acceso en cada servidor contradice la segunda parte de la definición: justamente el directorio centraliza esa gestión."
  },
  {
   "id": "m1-q02",
   "seccion": "m1-s3",
   "tema": "Implementaciones de distintas plataformas",
   "pide": "verdaderas",
   "sobre": "las implementaciones de Servicio de Directorio de distintas plataformas",
   "opciones": [
    {
     "t": "NIS (Network Information Services) fue implementado por Sun para entornos UNIX.",
     "v": true
    },
    {
     "t": "eDirectory fue desarrollado por Sun y está soportado únicamente en entornos UNIX.",
     "v": false
    },
    {
     "t": "Open DS es la nueva generación de servicio de directorio abierto implementado por Sun.",
     "v": true
    },
    {
     "t": "Open Directory es la implementación de Novell para Linux, soportada también por Windows.",
     "v": false
    },
    {
     "t": "Open Directory es el servicio de directorio de MAC OS X.",
     "v": true
    }
   ],
   "explicacion": "Según M1 p9: NIS es de Sun para UNIX; eDirectory es de Novell, soportado por Network (NetWare), Windows y Linux; Red Hat tiene su propio servicio; Active Directory es de Microsoft; Open Directory es de MAC OS X; Open DS es la nueva generación abierta de Sun. La afirmación que atribuye eDirectory a Sun y sólo a UNIX le pega los datos de NIS. La que dice que Open Directory es de Novell para Linux le pega los datos de eDirectory: Open Directory es de Apple, MAC OS X."
  },
  {
   "id": "m1-q03",
   "seccion": "m1-s3",
   "tema": "Implementaciones de distintas plataformas",
   "pide": "falsas",
   "sobre": "las implementaciones de Servicio de Directorio",
   "opciones": [
    {
     "t": "eDirectory fue desarrollado por Novell y es soportado por Network, Windows y Linux.",
     "v": true
    },
    {
     "t": "NIS fue desarrollado por Novell para entornos UNIX, como así también para entornos Windows.",
     "v": false
    },
    {
     "t": "Red Hat cuenta con su propio Servicio de Directorio, distinto del de Microsoft.",
     "v": true
    },
    {
     "t": "Active Directory es la única implementación de Servicio de Directorio basada en LDAP.",
     "v": false
    },
    {
     "t": "Active Directory es la implementación de Servicio de Directorio de Microsoft.",
     "v": true
    }
   ],
   "explicacion": "Se piden las falsas. La de NIS es falsa dos veces: NIS es de Sun, no de Novell, y la diapositiva lo ubica sólo en entornos UNIX (el «como así también» agrega una mitad falsa). La que dice que Active Directory es la única basada en LDAP inventa un absoluto: M1 p8 dice que la mayoría de las implementaciones se basan en X.500 y LDAP, y la p11 muestra LDAP compartido por Linux, Unix, Windows y OS/2. Las de eDirectory (Novell; Network, Windows y Linux), Red Hat y Active Directory de Microsoft son textuales de p9."
  },
  {
   "id": "m1-q04",
   "seccion": "m1-s3",
   "tema": "Servicio de Directorio de Microsoft",
   "pide": "verdaderas",
   "sobre": "las características del Servicio de Directorio implementado por Microsoft en Windows Server 2012",
   "opciones": [
    {
     "t": "Brinda un control centralizado de los recursos de la red.",
     "v": true
    },
    {
     "t": "Permite administrar los recursos en forma centralizada o descentralizada, según las necesidades de la empresa.",
     "v": true
    },
    {
     "t": "Permite sólo una administración centralizada, porque el control de los recursos es centralizado.",
     "v": false
    },
    {
     "t": "Optimiza el tráfico de la red.",
     "v": true
    },
    {
     "t": "Almacena en forma segura los objetos dentro de una estructura física de servidores.",
     "v": false
    }
   ],
   "explicacion": "M1 p10 lista cuatro características: control centralizado de los recursos; administración centralizada o descentralizada, según las necesidades de la empresa; almacena en forma segura los objetos dentro de una estructura lógica; optimiza el tráfico de la red. La que dice «sólo centralizada» confunde control con administración e inventa una restricción: la administración puede ser descentralizada. La que habla de estructura física cambia el ámbito: los objetos se guardan en una estructura lógica (la estructura física es otro tema, M2 p17)."
  },
  {
   "id": "m1-q05",
   "seccion": "m1-s3",
   "tema": "Diagrama del directorio (p11)",
   "pide": "verdaderas",
   "sobre": "el diagrama de integración del directorio de la diapositiva 11",
   "opciones": [
    {
     "t": "El directorio se relaciona con DNS a través de entradas (Entries).",
     "v": true
    },
    {
     "t": "Exchange utiliza el directorio como libreta de direcciones (Address book).",
     "v": true
    },
    {
     "t": "Las políticas de grupo utilizan el directorio como almacén de clases (Class store).",
     "v": false
    },
    {
     "t": "La seguridad se vincula con el directorio mediante credenciales (Credentials).",
     "v": true
    },
    {
     "t": "La replicación se vincula al directorio a través de las computadoras y las impresoras.",
     "v": false
    }
   ],
   "explicacion": "En el diagrama de M1 p11 cada servicio se conecta a la pirámide «Directory» con un rótulo: DNS con Entries, Exchange con Address book, COM components con Class store, Replication con Replicated storage, Services/Resources con Computers y Printers, Directory enabled networks con IPSec y QoS, Security con Credentials. La afirmación del Class store se lo asigna a las políticas de grupo, pero es de los componentes COM. La de la replicación le asigna computadoras e impresoras, que son el rótulo de Services/Resources; la replicación va con Replicated storage."
  },
  {
   "id": "m1-q06",
   "seccion": "m1-s3",
   "tema": "Diagrama del directorio (p11)",
   "pide": "falsas",
   "sobre": "lo que muestra la diapositiva 11 sobre el Servicio de Directorio",
   "opciones": [
    {
     "t": "Los componentes COM se relacionan con el directorio a través del almacén de clases (Class store).",
     "v": true
    },
    {
     "t": "Las redes habilitadas para directorio se asocian con IPSec y QoS.",
     "v": true
    },
    {
     "t": "Las computadoras e impresoras se asocian a la seguridad, a través de las credenciales.",
     "v": false
    },
    {
     "t": "La replicación aparece asociada al almacenamiento replicado (Replicated storage).",
     "v": true
    },
    {
     "t": "El anillo LDAP muestra que el directorio sólo lo usan servidores y clientes Windows.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. Computers y Printers es el rótulo de la flecha hacia Services/Resources; la seguridad va con Credentials, así que esa afirmación mezcla dos flechas. La del anillo LDAP inventa una restricción: la imagen izquierda de p11 rodea a LDAP con Linux, Unix, Windows y OS/2, justamente para mostrar que plataformas distintas usan el mismo directorio. Class store para COM components, IPSec/QoS para Directory enabled networks y Replicated storage para Replication son los rótulos reales del diagrama."
  },
  {
   "id": "m1-q07",
   "seccion": "m1-s3",
   "tema": "Servicio de Directorio en el servidor",
   "pide": "verdaderas",
   "sobre": "el Servicio de Directorio como recurso de un servidor Windows",
   "opciones": [
    {
     "t": "Figura entre los recursos que brinda un servidor, junto a los servicios de infraestructura como DNS y DHCP.",
     "v": true
    },
    {
     "t": "Es un servicio de infraestructura, en la misma categoría que DNS, DHCP e Internet.",
     "v": false
    },
    {
     "t": "La función Controlador de Dominio corresponde al Servicio de Directorio en Windows Server 2012.",
     "v": true
    },
    {
     "t": "Es una aplicación hospedada, en la misma categoría que el correo y la base de datos.",
     "v": false
    },
    {
     "t": "En la p11 aparece basado en LDAP y accedido desde Linux, Unix, Windows y OS/2.",
     "v": true
    }
   ],
   "explicacion": "M1 p4 lista los recursos de un servidor en categorías separadas: Servicios de Directorio; Servicios de Infraestructura (DNS, DHCP, Internet); Aplicaciones Hospedadas (correo, base de datos, inventario, antivirus, actualizaciones); Archivos e Impresoras; Acceso de Red. Por eso es falso ubicar al directorio como infraestructura o como aplicación hospedada: tiene categoría propia. La p17 lista entre las funciones «Controlador de Dominio: Servicio de Directorio», y la p11 lo muestra sobre LDAP con plataformas mixtas."
  },
  {
   "id": "m1-q08",
   "seccion": "m1-s3",
   "tema": "Servicio de Directorio",
   "pide": "falsas",
   "sobre": "el Servicio de Directorio",
   "opciones": [
    {
     "t": "Almacena y organiza la información de los usuarios, pero no la de los recursos de la red.",
     "v": false
    },
    {
     "t": "Se basa en X.500 y LDAP, por lo que no puede funcionar sobre la suite TCP/IP.",
     "v": false
    },
    {
     "t": "La implementación de Microsoft guarda los objetos en forma segura dentro de una estructura lógica.",
     "v": true
    },
    {
     "t": "NIS, eDirectory y Open Directory muestran que existe en distintas plataformas, no sólo en Windows.",
     "v": true
    },
    {
     "t": "Optimiza el tráfico de la red, como así también elimina la necesidad de DNS en el dominio.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. La primera corta la definición de M1 p8: el directorio almacena información de usuarios y también de recursos. La segunda invierte la relación: la misma definición dice que las implementaciones se basan en X.500 y LDAP y utilizan la suite de TCP/IP. La última arranca con una característica real de p10 (optimiza el tráfico) y le agrega una mitad inventada: el diagrama de p11 muestra a DNS integrado con el directorio, no reemplazado. Las otras dos son textuales de p10 y p9."
  },
  {
   "id": "m1-q09",
   "seccion": "m1-s6",
   "tema": "Roles",
   "pide": "verdaderas",
   "sobre": "los roles en Windows Server 2012",
   "opciones": [
    {
     "t": "Son un conjunto de componentes de servicios que ofrecen una funcionalidad determinada asociada al rol que representan.",
     "v": true
    },
    {
     "t": "En la consola de Server Manager, los servidores que tienen roles similares son agrupados.",
     "v": true
    },
    {
     "t": "Al instalarlos se agregan sus componentes, pero las opciones y servicios dependientes se configuran a mano.",
     "v": false
    },
    {
     "t": "Al instalar un rol, el servidor configura las opciones y servicios dependientes necesarios para que funcione.",
     "v": true
    },
    {
     "t": "Son componentes del servidor que generalmente no proveen directamente un servicio a los clientes.",
     "v": false
    }
   ],
   "explicacion": "M1 p17 define los roles con tres puntos: conjunto de componentes de servicios con una funcionalidad determinada; Server Manager agrupa los servidores con roles similares; al instalar un rol, además de agregar componentes, el servidor configura opciones y servicios dependientes. La afirmación de configurar a mano tiene la primera mitad bien y la segunda contradice la diapositiva. La que dice que no proveen servicio directo a los clientes es la descripción de los features (p18), no de los roles."
  },
  {
   "id": "m1-q10",
   "seccion": "m1-s6",
   "tema": "Funciones",
   "pide": "verdaderas",
   "sobre": "las funciones que la diapositiva 17 enumera para Windows Server 2012",
   "opciones": [
    {
     "t": "Servidor de Archivos.",
     "v": true
    },
    {
     "t": "Controlador de Dominio: Servicio de Directorio.",
     "v": true
    },
    {
     "t": "Servidor de Certificados.",
     "v": true
    },
    {
     "t": "Servidor de Infraestructura: DNS y DHCP.",
     "v": false
    },
    {
     "t": "Servidor de Backup (Windows Server Backup).",
     "v": false
    }
   ],
   "explicacion": "La lista «Funciones» de M1 p17 tiene exactamente tres ítems: Servidor de Archivos, Controlador de Dominio: Servicio de Directorio y Servidor de Certificados. DNS y DHCP existen como roles (TP3) y la p4 los nombra como Servicios de Infraestructura, pero no están en esa lista. Windows Server Backup es un feature: la p18 lo da como ejemplo de prestación, junto con Failover Clustering. P25-T2 D2 pidió justamente estas tres funciones."
  },
  {
   "id": "m1-q11",
   "seccion": "m1-s7",
   "tema": "Roles vs. features",
   "pide": "falsas",
   "sobre": "los roles y los features de Windows Server 2012",
   "opciones": [
    {
     "t": "Windows Server Backup y Failover Clustering son ejemplos de features.",
     "v": true
    },
    {
     "t": "Los features pueden tener roles como servicios dependientes.",
     "v": false
    },
    {
     "t": "Un rol, a diferencia de un feature, generalmente no provee directamente un servicio a los clientes.",
     "v": false
    },
    {
     "t": "Features on Demand permite instalar features desde un origen instalador (archivos o imagen).",
     "v": true
    },
    {
     "t": "Features on Demand instala roles completos desde Internet, sin necesitar ningún origen instalador.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. La dependencia va al revés: según M1 p18 los roles pueden tener features como servicios dependientes, no los features roles. La segunda falsa invierte quién no provee servicio directo: eso es de los features; el rol ofrece una funcionalidad asociada al rol. La de Features on Demand cambia todo: es una característica del sistema que instala features (no roles) desde un origen instalador, archivos o imagen, según las necesidades de la red. Backup y Failover Clustering son los ejemplos textuales de p18."
  },
  {
   "id": "m1-q12",
   "seccion": "m1-s7",
   "tema": "Ejemplos de features",
   "pide": "verdaderas",
   "sobre": "los features que menciona la diapositiva 19",
   "opciones": [
    {
     "t": ".NET Framework 4.5 y Background Intelligent Transfer Service (BITS).",
     "v": true
    },
    {
     "t": "Windows Bitlocker Drive Encryption y Cliente NFS.",
     "v": true
    },
    {
     "t": "Servidor de Certificados y Servidor de Archivos.",
     "v": false
    },
    {
     "t": "Group Policy Management y Network Load Balancing (NLB).",
     "v": true
    },
    {
     "t": "Remote Server Administration Tools y Windows PowerShell.",
     "v": true
    }
   ],
   "explicacion": "M1 p19 lista como features: .NET Framework 4.5, BITS, Windows Bitlocker Drive Encryption, Cliente NFS, Group Policy Management, Network Load Balancing, Remote Server Administration Tools, Windows PowerShell, Telnet Client y Telnet Server, y Windows Server Migration Tools. Servidor de Certificados y Servidor de Archivos no son features: son dos de las tres funciones de p17 (la tercera es Controlador de Dominio). Ojo con PowerShell y RSAT: son features, no roles."
  },
  {
   "id": "m1-q13",
   "seccion": "m1-s7",
   "tema": "Features",
   "pide": "falsas",
   "sobre": "los features (prestaciones) de Windows Server 2012",
   "opciones": [
    {
     "t": "Son componentes que forman parte del servidor.",
     "v": true
    },
    {
     "t": "Telnet Client y Telnet Server, como así también Windows Server Migration Tools, son features.",
     "v": true
    },
    {
     "t": "Windows PowerShell es un rol del servidor, mientras que RSAT es un feature.",
     "v": false
    },
    {
     "t": "Features on Demand los instala según la edición y el tipo de licencia del servidor.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. Windows PowerShell figura en la lista de features de M1 p19, igual que Remote Server Administration Tools: decir que PowerShell es un rol mezcla las categorías. Features on Demand, según p18, instala los features desde un origen instalador «en base a las necesidades de configuración que tenga la red»; la edición o la licencia no aparecen en la diapositiva. Que los features son componentes que forman parte del servidor (p18) y que Telnet y Migration Tools son features (p19) es textual."
  },
  {
   "id": "m1-q14",
   "seccion": "m1-s7",
   "tema": "Rol vs. feature y cmdlets",
   "pide": "verdaderas",
   "sobre": "la diferencia entre roles y features y cómo se instalan",
   "opciones": [
    {
     "t": "El rol ofrece la funcionalidad asociada a él; el feature generalmente no da un servicio directo a los clientes.",
     "v": true
    },
    {
     "t": "Los roles se instalan desde Server Manager, pero los features sólo pueden instalarse con PowerShell.",
     "v": false
    },
    {
     "t": "Desde Server Manager se pueden adicionar tanto roles como features.",
     "v": true
    },
    {
     "t": "Get-WindowsFeature muestra sólo los features; los roles se listan con Get-Service.",
     "v": false
    },
    {
     "t": "Install-WindowsFeature instala tanto un role como una feature en el servidor.",
     "v": true
    }
   ],
   "explicacion": "La diferencia de fondo sale de p17 y p18: el rol ofrece una funcionalidad determinada; el feature generalmente no provee directamente un servicio a los clientes. Server Manager permite adicionar roles y features (p20), así que es falso que los features sólo se instalen por PowerShell. Get-WindowsFeature muestra la lista de roles y features (p41); Get-Service es otro cmdlet real que visualiza las propiedades de un servicio (p39), no lista roles. Install-WindowsFeature instala un role o una feature."
  },
  {
   "id": "m1-q15",
   "seccion": "m1-s6",
   "tema": "Instalación de un rol",
   "pide": "verdaderas",
   "sobre": "la instalación de un rol en Windows Server 2012",
   "opciones": [
    {
     "t": "Además de agregar los componentes, el servidor configura las opciones y servicios dependientes necesarios.",
     "v": true
    },
    {
     "t": "Un rol puede necesitar features como servicios dependientes.",
     "v": true
    },
    {
     "t": "Un rol sólo puede instalarse en el servidor local, nunca en un servidor remoto.",
     "v": false
    },
    {
     "t": "Server Manager agrupa al servidor con los que tienen la misma edición de Windows Server.",
     "v": false
    },
    {
     "t": "Remove-WindowsFeature permite desinstalar un rol o un feature.",
     "v": true
    }
   ],
   "explicacion": "Al instalar un rol el servidor configura opciones y servicios dependientes (p17), y esos servicios dependientes pueden ser features (p18). Remove-WindowsFeature desinstala un role o feature (p41). Es falso que sólo pueda instalarse en local: Server Manager administra servidores en forma local o remota (p20) y en el TP1 se instala un rol en el Core desde el servidor con GUI. Server Manager agrupa los servidores por roles similares, no por edición: esa afirmación cambia el criterio de agrupamiento."
  },
  {
   "id": "m1-q16",
   "seccion": "m1-s6",
   "tema": "Funciones y roles",
   "pide": "falsas",
   "sobre": "las funciones y los roles de la diapositiva 17",
   "opciones": [
    {
     "t": "La función Controlador de Dominio corresponde, según la diapositiva, al servicio DNS.",
     "v": false
    },
    {
     "t": "El Servidor de Certificados figura entre las funciones de Windows Server 2012.",
     "v": true
    },
    {
     "t": "Las funciones son tres: Servidor de Archivos, Controlador de Dominio y Servidor de Impresión.",
     "v": false
    },
    {
     "t": "Un rol es un conjunto de componentes de servicios con una funcionalidad determinada.",
     "v": true
    },
    {
     "t": "Un rol agrupa features que no requieren ningún servicio dependiente para funcionar.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. La p17 escribe «Controlador de Dominio: Servicio de Directorio», no DNS; DNS es un servicio de infraestructura (p4). Las funciones son tres, pero la tercera es Servidor de Certificados, no de Impresión: esa afirmación conserva el conteo y cambia un ítem. La última contradice la diapositiva: al instalar un rol el servidor configura los servicios dependientes necesarios para su funcionamiento. Que el Servidor de Certificados es una función y la definición de rol son textuales."
  },
  {
   "id": "m1-q17",
   "seccion": "m1-s5",
   "tema": "Server Core",
   "pide": "verdaderas",
   "sobre": "Windows Server Core",
   "opciones": [
    {
     "t": "Es una versión de instalación del sistema operativo sin interface gráfica.",
     "v": true
    },
    {
     "t": "Es más seguro y ofrece una opción de instalación que requiere menos recursos de hardware.",
     "v": true
    },
    {
     "t": "Una vez instalado no puede ser convertido a la opción con interface gráfica.",
     "v": false
    },
    {
     "t": "Es la opción de instalación por defecto de Windows Server 2012.",
     "v": true
    },
    {
     "t": "Sólo puede administrarse localmente, usando sconfig.cmd y Windows PowerShell.",
     "v": false
    }
   ],
   "explicacion": "M1 p16: Server Core es la versión de instalación sin interface gráfica; es más seguro y requiere menos recursos de hardware; puede ser convertido a la opción con interface gráfica; es la opción por defecto de Windows Server 2012; se administra localmente con sconfig.cmd y PowerShell, y se puede administrar remotamente habilitando la opción de administración remota. Las dos falsas inventan restricciones: que no puede convertirse a GUI y que sólo se administra en forma local."
  },
  {
   "id": "m1-q18",
   "seccion": "m1-s5",
   "tema": "Server Core",
   "pide": "falsas",
   "sobre": "Windows Server Core",
   "opciones": [
    {
     "t": "Se administra localmente usando sconfig.cmd y Windows PowerShell.",
     "v": true
    },
    {
     "t": "Se puede administrar remotamente habilitando la opción de administración remota.",
     "v": true
    },
    {
     "t": "Requiere más recursos de hardware que la instalación con GUI, aunque es más seguro.",
     "v": false
    },
    {
     "t": "Es la opción por defecto de Windows Server 2012, como así también la única que admite roles.",
     "v": false
    },
    {
     "t": "Puede convertirse a la opción con interface gráfica, pero sólo reinstalando el sistema operativo.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. La de los recursos invierte el rasgo: p16 dice que Server Core requiere menos recursos de hardware. La de los roles arranca bien (es la opción por defecto) y agrega una mitad inventada: los roles se instalan en ambas opciones, y en el TP1 se instala uno en el Core en forma remota. La de la conversión inventa una condición: la diapositiva dice que puede ser convertido a la opción con GUI, sin hablar de reinstalar. La administración local con sconfig.cmd y PowerShell, y la remota habilitándola, son textuales."
  },
  {
   "id": "m1-q19",
   "seccion": "m1-s15",
   "tema": "sconfig.cmd",
   "pide": "verdaderas",
   "sobre": "lo que permite hacer sconfig.cmd en un Server Core",
   "opciones": [
    {
     "t": "Configurar la información de dominio y cambiar el nombre del servidor.",
     "v": true
    },
    {
     "t": "Adicionar cuentas de administrador con privilegios locales.",
     "v": true
    },
    {
     "t": "Instalar roles y features en el servidor Core, como Print and Document Services.",
     "v": false
    },
    {
     "t": "Configurar WindowsRM y el escritorio remoto.",
     "v": true
    },
    {
     "t": "Configurar remotamente los Core, ejecutándolo en el controlador de dominio.",
     "v": false
    }
   ],
   "explicacion": "Según M1 p36, sconfig.cmd se ejecuta en el servidor con la versión core y permite: configurar información de dominio, cambiar el nombre, adicionar administradores locales, configurar WindowsRM, habilitar actualizaciones automáticas, configurar el escritorio remoto, la placa de red, día y hora, y hacer restart y shutdown. Instalar roles o features no está en la lista ni en el menú de p37; en el TP1 eso se hace con Add Roles and Features desde Server Manager de otro servidor. Tampoco se ejecuta en el controlador de dominio: se ejecuta en el propio Core."
  },
  {
   "id": "m1-q20",
   "seccion": "m1-s15",
   "tema": "Menú de sconfig (p37)",
   "pide": "falsas",
   "sobre": "el menú Server Configuration de sconfig.cmd",
   "opciones": [
    {
     "t": "La opción 1 es Domain/Workgroup y la 2 es Computer Name.",
     "v": true
    },
    {
     "t": "La opción 8 es Network Settings y la 9 es Date and Time.",
     "v": true
    },
    {
     "t": "La opción 4 es Remote Desktop y la 7 es Configure Remote Management.",
     "v": false
    },
    {
     "t": "Las opciones 11 y 12 son Restart Server y Shut Down Server.",
     "v": true
    },
    {
     "t": "La opción 13 es Download and Install Updates.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. El menú de M1 p37 es: 1 Domain/Workgroup, 2 Computer Name, 3 Add Local Administrator, 4 Configure Remote Management, 5 Windows Update Settings, 6 Download and Install Updates, 7 Remote Desktop, 8 Network Settings, 9 Date and Time, 10 Log Off User, 11 Restart Server, 12 Shut Down Server, 13 Exit to Command Line. La afirmación de la 4 y la 7 las intercambia. La de la 13 le asigna la descarga de actualizaciones, que es la 6; la 13 sale a la línea de comandos."
  },
  {
   "id": "m1-q21",
   "seccion": "m1-s16",
   "tema": "Windows PowerShell",
   "pide": "verdaderas",
   "sobre": "Windows PowerShell",
   "opciones": [
    {
     "t": "Es un lenguaje de scripting y una interface de línea de comandos.",
     "v": true
    },
    {
     "t": "En PowerShell se ejecutan cmdlets.",
     "v": true
    },
    {
     "t": "Está pensado para desarrollar aplicaciones de usuario, como así también para administrar el SO.",
     "v": false
    },
    {
     "t": "Está diseñado para automatizar las tareas administrativas.",
     "v": true
    },
    {
     "t": "Su lenguaje se forma con sustantivos y adjetivos, como en Get-Service o Set-Service.",
     "v": false
    }
   ],
   "explicacion": "M1 p38: PowerShell es un lenguaje de scripting y una interface de línea de comandos; se ejecutan cmdlets; está diseñado para automatizar las tareas administrativas y es un lenguaje pensado puramente para administrar el Sistema Operativo; el lenguaje está formado por verbos y sustantivos (Get, New, Set, Restart, Resume, Stop, Suspend, Clear, Limit, Remove). La del desarrollo de aplicaciones agrega con «como así también» algo que la palabra «puramente» excluye. La de sustantivos y adjetivos cambia verbos por adjetivos: Get y Set son verbos."
  },
  {
   "id": "m1-q22",
   "seccion": "m1-s17",
   "tema": "PowerShell ISE",
   "pide": "verdaderas",
   "sobre": "Windows PowerShell ISE",
   "opciones": [
    {
     "t": "Es un entorno de scripting integrado.",
     "v": true
    },
    {
     "t": "Tiene interface gráfica.",
     "v": true
    },
    {
     "t": "Ayuda en la ejecución de los scripts en PowerShell.",
     "v": true
    },
    {
     "t": "Es un lenguaje de scripting nuevo que reemplaza a los cmdlets.",
     "v": false
    },
    {
     "t": "Es el menú de Server Core para configurar la red y el dominio.",
     "v": false
    }
   ],
   "explicacion": "La definición de M1 p42 es «un entorno de scripting integrado con interface gráfica que ayuda en la ejecución de los scripts en PowerShell»: las tres primeras afirmaciones son sus partes. ISE no es otro lenguaje ni reemplaza a los cmdlets: es la herramienta gráfica para trabajar con scripts del mismo PowerShell, que ejecuta cmdlets. El menú de texto del Core para configurar red y dominio es sconfig.cmd (p36–37), una herramienta distinta y sin interface gráfica."
  },
  {
   "id": "m1-q23",
   "seccion": "m1-s17",
   "tema": "PowerShell vs. ISE",
   "pide": "falsas",
   "sobre": "la diferencia entre Windows PowerShell y Windows PowerShell ISE",
   "opciones": [
    {
     "t": "PowerShell es la interface de línea de comandos que ejecuta cmdlets; ISE es un entorno gráfico para sus scripts.",
     "v": true
    },
    {
     "t": "ISE es una interface de línea de comandos sin gráficos, pensada para administrar Server Core.",
     "v": false
    },
    {
     "t": "PowerShell tiene interface gráfica integrada, y ISE es su versión de sólo línea de comandos.",
     "v": false
    },
    {
     "t": "Los dos trabajan con scripts de PowerShell, pero ISE agrega un entorno integrado con interface gráfica.",
     "v": true
    }
   ],
   "explicacion": "Se piden las falsas. PowerShell es lenguaje de scripting e interface de línea de comandos (p38); ISE es un entorno de scripting integrado con interface gráfica que ayuda en la ejecución de scripts de PowerShell (p42). La que dice que ISE es línea de comandos sin gráficos para el Core contradice la definición y lo confunde con sconfig.cmd. La que le da la GUI a PowerShell y la línea de comandos a ISE invierte los dos. Las otras dos describen bien la diferencia que pide MOD 2b."
  },
  {
   "id": "m1-q24",
   "seccion": "m1-s16",
   "tema": "Módulo ServerManager",
   "pide": "verdaderas",
   "sobre": "los cmdlets del módulo ServerManager",
   "opciones": [
    {
     "t": "Get-WindowsFeature muestra los roles y features de un servidor e indica si están instalados y disponibles.",
     "v": true
    },
    {
     "t": "Install-WindowsFeature instala un role o una feature en el servidor.",
     "v": true
    },
    {
     "t": "Add-WindowsFeature desinstala un role o feature y está disponible sólo en las versiones nuevas.",
     "v": false
    },
    {
     "t": "Add-WindowsFeature es un alias de Install-WindowsFeature, disponible en versiones previas del SO.",
     "v": true
    },
    {
     "t": "Remove-WindowsFeature muestra la lista de features que fueron eliminadas del servidor.",
     "v": false
    }
   ],
   "explicacion": "M1 p41: Get-WindowsFeature muestra la lista de roles y features y si están instaladas y disponibles; Install-WindowsFeature instala un role o una feature; Add-WindowsFeature es un alias del anterior, disponible en versiones previas del sistema operativo; Remove-WindowsFeature desinstala un role o feature. La afirmación sobre Add-WindowsFeature le da la función de Remove e invierte el «versiones previas». La de Remove-WindowsFeature le da una función de listado que no tiene: listar es de Get-WindowsFeature."
  },
  {
   "id": "m1-q25",
   "seccion": "m1-s11",
   "tema": "Medio óptico",
   "pide": "verdaderas",
   "sobre": "el medio óptico para instalar Windows Server 2012",
   "opciones": [
    {
     "t": "Su ventaja es que es el método tradicional de instalación.",
     "v": true
    },
    {
     "t": "Requiere un drive para DVD.",
     "v": true
    },
    {
     "t": "Es más rápido que USB, aunque no permite actualizar la imagen.",
     "v": false
    },
    {
     "t": "No se puede actualizar la imagen sin reemplazar la media.",
     "v": true
    },
    {
     "t": "Permite múltiples instalaciones simultáneas haciendo uso de multicast.",
     "v": false
    }
   ],
   "explicacion": "M1 p26: el medio óptico tiene como ventaja ser el método tradicional, y como desventajas que requiere un drive para DVD, es más lento que USB, no se puede actualizar la imagen sin reemplazar la media y se puede hacer una instalación por vez. La de la velocidad invierte la comparación (es más lento que USB) aunque la segunda mitad sea cierta. La del multicast le pega una ventaja de Windows Deployment Services (p29); el óptico hace una instalación por vez."
  },
  {
   "id": "m1-q26",
   "seccion": "m1-s11",
   "tema": "Media USB",
   "pide": "verdaderas",
   "sobre": "la media USB para instalar Windows Server 2012",
   "opciones": [
    {
     "t": "Todos los servidores permiten bootear de USB.",
     "v": true
    },
    {
     "t": "La imagen puede ser actualizada junto con los drivers.",
     "v": true
    },
    {
     "t": "Se puede usar un archivo de respuestas junto a los instaladores.",
     "v": true
    },
    {
     "t": "Su desventaja es que requiere un drive para DVD para preparar el medio.",
     "v": false
    },
    {
     "t": "No tiene desventajas, porque la imagen se actualiza junto con los drivers.",
     "v": false
    }
   ],
   "explicacion": "M1 p27: la media USB tiene tres ventajas (todos los servidores permiten bootear de USB; la imagen puede actualizarse junto con los drivers; se puede usar un archivo de respuestas) y una desventaja: requiere que se prepare el medio USB desde una imagen ISO. La del drive para DVD le pega una desventaja del medio óptico. La de «no tiene desventajas» le pega el dato de la imagen montada (p28), que es la única cuya desventaja es «Ninguna»."
  },
  {
   "id": "m1-q27",
   "seccion": "m1-s11",
   "tema": "Imagen montada y recurso de red",
   "pide": "falsas",
   "sobre": "la imagen montada y el recurso compartido de red como medios de instalación",
   "opciones": [
    {
     "t": "Con la imagen montada, en virtualización, se monta una imagen y se instala desde allí la VM.",
     "v": true
    },
    {
     "t": "Según la diapositiva, la imagen montada no tiene desventajas.",
     "v": true
    },
    {
     "t": "El recurso compartido de red es más rápido que Windows DS, porque no necesita bootear por PXE.",
     "v": false
    },
    {
     "t": "Con el recurso de red se bootea de un DVD o USB y luego se conecta al recurso con los instaladores.",
     "v": true
    },
    {
     "t": "Aunque el servidor tenga DVD o USB, conviene instalar igual desde el recurso compartido de red.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. M1 p28 dice que el recurso compartido de red es mucho más lento que usar Windows DS, así que la afirmación de que es más rápido invierte la comparación. También dice, como desventaja, que si el servidor tiene DVD o USB es mejor usar esas herramientas, lo contrario de lo que afirma la última. La imagen montada, con virtualización, permite instalar la VM desde la imagen y su desventaja es «Ninguna»; el recurso de red bootea de DVD o USB y luego se conecta: textuales."
  },
  {
   "id": "m1-q28",
   "seccion": "m1-s11",
   "tema": "Windows Deployment Services",
   "pide": "verdaderas",
   "sobre": "Windows Deployment Services (Windows DS)",
   "opciones": [
    {
     "t": "Permite instalar el SO desde un archivo de imagen .wim o desde archivos VHD.",
     "v": true
    },
    {
     "t": "Puede utilizar Windows Automated Installation Kit (AIK).",
     "v": true
    },
    {
     "t": "Los clientes bootean desde la placa de red (PXE).",
     "v": true
    },
    {
     "t": "Permite una instalación por vez, porque cada cliente bootea por PXE.",
     "v": false
    },
    {
     "t": "Permite múltiples instalaciones haciendo uso de las facilidades de multicast.",
     "v": true
    }
   ],
   "explicacion": "Las cuatro ventajas de Windows DS en M1 p29 son: instala el SO desde una imagen .wim o desde archivos VHD; puede utilizar Windows AIK; los clientes bootean desde la placa de red (PXE); permite múltiples instalaciones con multicast. La afirmación de «una instalación por vez» es la desventaja del medio óptico (p26) mezclada con un dato real de Windows DS (el boot por PXE): justamente por multicast Windows DS hace muchas a la vez."
  },
  {
   "id": "m1-q29",
   "seccion": "m1-s11",
   "tema": "Medios de instalación",
   "pide": "falsas",
   "sobre": "los medios de instalación de Windows Server 2012",
   "opciones": [
    {
     "t": "La p25 muestra como opciones de despliegue Optical disk, USB media y Windows DS.",
     "v": true
    },
    {
     "t": "La media USB tiene como desventaja que se puede hacer una sola instalación por vez.",
     "v": false
    },
    {
     "t": "System Center Configuration Manager y las plantillas de máquinas virtuales también se listan.",
     "v": true
    },
    {
     "t": "El medio óptico permite usar un archivo de respuestas, como ventaja frente al USB.",
     "v": false
    },
    {
     "t": "La única desventaja del recurso de red es que hay que preparar el medio desde una ISO.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. «Una instalación por vez» es desventaja del medio óptico (p26), no del USB. El archivo de respuestas es ventaja del USB (p27), no del óptico. Preparar el medio desde una ISO es la desventaja del USB; las del recurso compartido de red (p28) son que es mucho más lento que Windows DS y que, si hay DVD o USB, es mejor usarlos. Son verdaderas la imagen de p25 (Optical disk, USB media, Windows DS) y que p29 nombra SCCM y las plantillas de máquinas virtuales."
  },
  {
   "id": "m1-q30",
   "seccion": "m1-s11",
   "tema": "Comparación de medios",
   "pide": "verdaderas",
   "sobre": "las ventajas y desventajas comparadas de los medios de instalación",
   "opciones": [
    {
     "t": "El medio óptico es más lento que USB.",
     "v": true
    },
    {
     "t": "El recurso compartido de red es mucho más lento que usar Windows DS.",
     "v": true
    },
    {
     "t": "Windows DS es más lento que el recurso de red, aunque permite multicast.",
     "v": false
    },
    {
     "t": "La imagen montada requiere un drive para DVD en el servidor físico.",
     "v": false
    },
    {
     "t": "La media USB requiere que se prepare el medio desde una imagen ISO.",
     "v": true
    }
   ],
   "explicacion": "Las comparaciones de velocidad del material son dos: óptico más lento que USB (p26) y recurso compartido de red mucho más lento que Windows DS (p28). La afirmación de que Windows DS es más lento que el recurso de red invierte la segunda. La imagen montada no requiere drive para DVD: con virtualización se monta la imagen y su desventaja es «Ninguna»; el drive para DVD es desventaja del medio óptico. Preparar el medio desde una ISO es la desventaja textual del USB (p27)."
  },
  {
   "id": "m1-q31",
   "seccion": "m1-s11",
   "tema": "Windows DS vs. medio óptico",
   "pide": "verdaderas",
   "sobre": "Windows DS comparado con el medio óptico",
   "opciones": [
    {
     "t": "El óptico permite una instalación por vez; Windows DS, varias usando multicast.",
     "v": true
    },
    {
     "t": "Los dos requieren un drive para DVD en el servidor de destino.",
     "v": false
    },
    {
     "t": "Con Windows DS, el cliente bootea por PXE desde la placa de red.",
     "v": true
    },
    {
     "t": "El óptico actualiza la imagen junto con los drivers, igual que Windows DS.",
     "v": false
    }
   ],
   "explicacion": "Según M1 p26 el medio óptico permite una instalación por vez, requiere un drive para DVD y no se puede actualizar la imagen sin reemplazar la media. Según p29, con Windows DS los clientes bootean desde la placa de red (PXE) y se hacen múltiples instalaciones con multicast. Por eso es falso que Windows DS requiera drive de DVD, y es falso que el óptico actualice la imagen junto con los drivers: esa es una ventaja de la media USB (p27)."
  },
  {
   "id": "m1-q32",
   "seccion": "m1-s1",
   "tema": "Recursos de un servidor",
   "pide": "verdaderas",
   "sobre": "los recursos que brinda un servidor",
   "opciones": [
    {
     "t": "Servicios de Infraestructura: DNS, DHCP, Internet.",
     "v": true
    },
    {
     "t": "Aplicaciones Hospedadas: correo, base de datos, inventario de hardware y software, antivirus.",
     "v": true
    },
    {
     "t": "Servicios de Acceso de Red: correo y bases de datos compartidas por los usuarios.",
     "v": false
    },
    {
     "t": "Aplicaciones Hospedadas: archivos e impresoras compartidos, y antivirus.",
     "v": false
    },
    {
     "t": "Servicios de Infraestructura: autenticación y autorización de los usuarios.",
     "v": false
    }
   ],
   "explicacion": "M1 p4 lista: Servicios de Directorio; Servicios de Infraestructura (DNS, DHCP, Internet); Servicios de Aplicaciones Hospedadas (correo, base de datos, inventario de hardware y software, antivirus, aplicaciones de actualización de sistemas operativos); Servicios de Archivos e Impresoras Compartidos; Servicios de Acceso de Red (autenticación y autorización). Las tres falsas cambian ítems de categoría: correo y base de datos son aplicaciones hospedadas, no acceso de red; archivos e impresoras compartidos son una categoría propia, aunque el antivirus sí es aplicación hospedada; autenticación y autorización son acceso de red, no infraestructura."
  },
  {
   "id": "m1-q33",
   "seccion": "m1-s2",
   "tema": "Nube",
   "pide": "verdaderas",
   "sobre": "la computación en la nube",
   "opciones": [
    {
     "t": "Los tipos de servicios en la nube son IaaS, PaaS y SaaS.",
     "v": true
    },
    {
     "t": "La nube pública tiene múltiples empresas u organizaciones arrendatarias.",
     "v": true
    },
    {
     "t": "La nube privada tiene múltiples clientes, aunque se configura por instalación.",
     "v": false
    },
    {
     "t": "IaaS se asocia con alojar, PaaS con construir y SaaS con consumir.",
     "v": true
    },
    {
     "t": "La p7 presenta los tres tipos en una diapositiva de Microsoft con pie «Windows Azure».",
     "v": true
    }
   ],
   "explicacion": "M1 p6 da los tres tipos (IaaS, PaaS, SaaS), dice que la nube pública tiene múltiples empresas u organizaciones arrendatarias y que la privada tiene un único cliente y es generalmente configurada por instalación. La p7 (imagen) es una diapositiva de Microsoft Innovation Center, «Servicios en la Nube», con pie «Windows Azure», que asocia IaaS con alojar, PaaS con construir y SaaS con consumir. La única falsa es la de la privada con múltiples clientes: le pega el rasgo de la nube pública."
  },
  {
   "id": "m1-q34",
   "seccion": "m1-s2",
   "tema": "Nube privada",
   "pide": "falsas",
   "sobre": "la nube privada",
   "opciones": [
    {
     "t": "Tiene un único cliente.",
     "v": true
    },
    {
     "t": "Es generalmente configurada por instalación y es altamente automatizada.",
     "v": true
    },
    {
     "t": "Requiere muy poca configuración una vez que fue instalada.",
     "v": true
    },
    {
     "t": "Usa Windows Server como Sistema Operativo de Infraestructura.",
     "v": true
    },
    {
     "t": "Tiene múltiples empresas u organizaciones arrendatarias.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas, y acá hay una sola. M1 p6 describe la nube privada así: tiene un único cliente; es generalmente configurada por instalación; es altamente automatizada; usa Windows Server como Sistema Operativo de Infraestructura; requiere muy poca configuración una vez que fue instalada. Esas cuatro afirmaciones son textuales y verdaderas. La de múltiples empresas u organizaciones arrendatarias es la definición de la nube pública, no de la privada: es la única falsa."
  },
  {
   "id": "m1-q35",
   "seccion": "m1-s4",
   "tema": "Ediciones",
   "pide": "verdaderas",
   "sobre": "las ediciones de Windows Server",
   "opciones": [
    {
     "t": "Windows Server 2012 incluye, entre otras, las ediciones Standard, Datacenter, Foundation y Essentials.",
     "v": true
    },
    {
     "t": "Windows Server 2019 tiene, según la diapositiva, las ediciones Standard y Datacenter.",
     "v": true
    },
    {
     "t": "Windows Server 2022 agrega la edición Essentials Azure, además de Standard y Datacenter.",
     "v": false
    },
    {
     "t": "Microsoft Hyper-V 2012 y Windows Storage Server 2012 figuran entre las ediciones 2012.",
     "v": true
    },
    {
     "t": "Windows Server 2016 se ofrece sólo en las ediciones Standard y Datacenter.",
     "v": false
    }
   ],
   "explicacion": "M1 p12–15: 2012 tiene Standard, Datacenter, Foundation, Essentials, Microsoft Hyper-V 2012, Windows Storage Server 2012 (Workgroup y Standard) y Windows Multipoint Server 2012 (Standard y Premium); 2016 tiene Embedded, Education, Standard, Datacenter y Enterprise; 2019, Standard y Datacenter; 2022, Standard, Datacenter y Datacenter Azure Editions. La de 2022 inventa «Essentials Azure»: la variante Azure es de Datacenter. La de 2016 con «sólo» Standard y Datacenter deja afuera Embedded, Education y Enterprise."
  },
  {
   "id": "m1-q36",
   "seccion": "m1-s12",
   "tema": "Requerimientos y tipos de instalación",
   "pide": "verdaderas",
   "sobre": "los requerimientos de hardware y los tipos de instalación de Windows Server 2012",
   "opciones": [
    {
     "t": "Requiere arquitectura de procesador x64, a 1.4 GHz, y 512 MB de RAM.",
     "v": true
    },
    {
     "t": "Requiere 16 GB de disco, y más espacio para servidores con más de 32 GB de RAM.",
     "v": false
    },
    {
     "t": "Requiere 32 GB de disco, y más espacio para servidores con más de 16 GB de RAM.",
     "v": true
    },
    {
     "t": "Upgrade conserva archivos, configuraciones y programas; Custom (advanced) instala una copia limpia.",
     "v": true
    },
    {
     "t": "Custom (advanced) conserva los archivos y programas; Upgrade permite cambiar discos y particiones.",
     "v": false
    }
   ],
   "explicacion": "M1 p31: arquitectura x64, 1.4 GHz, 512 MB de RAM, 32 GB de disco, y mayor espacio en disco para servidores con más de 16 GB de RAM. La afirmación de 16 GB de disco y 32 GB de RAM intercambia los dos números. En la pantalla de p30, Upgrade «Keep your files, settings, and programs», y Custom (advanced) instala una copia limpia, permite elegir dónde instalar y cambiar discos y particiones, y no conserva archivos. La última invierte las dos opciones."
  },
  {
   "id": "m1-q37",
   "seccion": "m1-s8",
   "tema": "Server Manager y herramientas",
   "pide": "verdaderas",
   "sobre": "Server Manager y las herramientas administrativas",
   "opciones": [
    {
     "t": "Server Manager es la herramienta gráfica principal para administrar servidores en forma local o remota.",
     "v": true
    },
    {
     "t": "Server Manager incluye el Analizador de Mejores Prácticas, que muestra la «salud» de los roles.",
     "v": true
    },
    {
     "t": "Server Manager permite adicionar roles y features, pero no iniciar sesiones de Windows PowerShell.",
     "v": false
    },
    {
     "t": "RSAT reúne las herramientas para administrar remotamente un servidor, instalables, por ejemplo, en Windows 8.",
     "v": true
    },
    {
     "t": "Las herramientas administrativas se instalan sólo con RSAT, nunca al agregar roles en el servidor.",
     "v": false
    }
   ],
   "explicacion": "M1 p20: Server Manager es la herramienta gráfica principal, local o remota; permite adicionar roles y features, iniciar sesiones de PowerShell, ver eventos y configurar servidores, e incluye el Analizador de Mejores Prácticas. La afirmación del «pero no» PowerShell contradice esa lista. M1 p21: las herramientas administrativas se pueden instalar cuando se agregan roles; RSAT es el feature con todas ellas para administrar remotamente, instalable por ejemplo en Windows 8. Decir que sólo se instalan con RSAT inventa una restricción."
  },
  {
   "id": "m1-q38",
   "seccion": "m1-s9",
   "tema": "Servicios",
   "pide": "falsas",
   "sobre": "los servicios que se ejecutan en el servidor",
   "opciones": [
    {
     "t": "Son programas que corren en background y ofrecen sus servicios al servidor y a los clientes.",
     "v": true
    },
    {
     "t": "El tipo de arranque de un servicio puede ser Automático, Manual o Remoto.",
     "v": false
    },
    {
     "t": "Se debe configurar el tipo de acción a realizar cuando el servicio se cae.",
     "v": true
    },
    {
     "t": "Las Cuentas de Servicio Administradas son cuentas locales cuyas claves cambia el administrador.",
     "v": false
    },
    {
     "t": "La consola Services muestra, para cada servicio, su Startup Type y su Log On As.",
     "v": true
    }
   ],
   "explicacion": "Se piden las falsas. M1 p22: los servicios corren en background para el servidor y los clientes; el tipo de arranque es Automático, Manual o Deshabilitado (no «Remoto»); hay que configurar la acción cuando el servicio se cae. Las Cuentas de Servicio Administradas son cuentas de dominio cuyas claves las administra automáticamente el sistema operativo, sin intervención del administrador; la afirmación las hace locales y manuales. La captura de p23 muestra las columnas Startup Type y Log On As."
  },
  {
   "id": "m1-q39",
   "seccion": "m1-s10",
   "tema": "Administración remota y post-instalación",
   "pide": "verdaderas",
   "sobre": "la administración remota y las configuraciones post-instalación",
   "opciones": [
    {
     "t": "La administración remota es el método mayormente usado, en lugar de logearse localmente.",
     "v": true
    },
    {
     "t": "Con WindowsRM se usan consolas, utilitarios de línea de comandos o PowerShell en forma remota.",
     "v": true
    },
    {
     "t": "El Escritorio Remoto ya no permite administrar Windows como si se estuviera logeado localmente.",
     "v": false
    },
    {
     "t": "Configurar la dirección IP, el nombre del servidor y unirlo al dominio son tareas post-instalación.",
     "v": true
    },
    {
     "t": "Instalar el rol de Controlador de Dominio y crear el bosque figuran como tareas post-instalación.",
     "v": false
    }
   ],
   "explicacion": "M1 p24: la administración remota es el método mayormente usado; con WindowsRM se usan consolas, utilitarios de línea de comandos o PowerShell; el Escritorio Remoto «aún» permite administrar como si estuviera logeado localmente, así que la afirmación con «ya no» invierte la polaridad. M1 p33 lista como post-instalación: IP, nombre, unión al dominio, zona horaria, actualizaciones automáticas, escritorio remoto y firewall. Instalar el rol de DC y crear el bosque es otro proceso (M2 p26), no está en esa lista."
  },
  {
   "id": "m1-q40",
   "seccion": "m1-s14",
   "tema": "Unión offline (djoin)",
   "pide": "falsas",
   "sobre": "la unión al dominio en forma offline con djoin",
   "opciones": [
    {
     "t": "Quien la hace debe tener privilegios de administrador o privilegios para unir computadoras al dominio.",
     "v": true
    },
    {
     "t": "djoin se ejecuta sólo en el servidor que se quiere unir, que luego genera el archivo para el controlador.",
     "v": false
    },
    {
     "t": "En el controlador de dominio, djoin genera el archivo y reserva el nombre del servidor a unir.",
     "v": true
    },
    {
     "t": "Después de ejecutar djoin en el servidor que se une, no hace falta reinicializarlo.",
     "v": false
    },
    {
     "t": "El archivo generado en el controlador de dominio se transfiere al servidor que se quiere unir.",
     "v": true
    }
   ],
   "explicacion": "Se piden las falsas. M1 p35 da cuatro pasos: asegurar privilegios de administrador o para unir computadoras al dominio; ejecutar djoin en el controlador de dominio para generar el archivo y reservar el nombre; transferir ese archivo al servidor; ejecutar djoin en el servidor y luego reinicializarlo. La afirmación de que se ejecuta sólo en el servidor invierte el orden y el origen del archivo: se ejecuta en las dos máquinas, primero en el DC. La de que no hace falta reiniciar contradice el último paso."
  },
  {
   "id": "m1-r01",
   "seccion": "m1-s5",
   "tema": "Server Core: herramientas locales",
   "pide": "cuales",
   "sobre": "Un administrador instala Windows Server 2012 Server Core en el servidor de una sucursal. Trabajando en la consola del propio servidor, necesita asignarle una IP fija, cambiarle el nombre y unirlo al dominio. ¿Qué herramienta o herramientas puede utilizar?",
   "opciones": [
    {
     "t": "sconfig.cmd, que resuelve esas tres tareas con las opciones Network Settings, Computer Name y Domain/Workgroup.",
     "v": true
    },
    {
     "t": "Server Manager, desde la sección Local Server, que muestra el nombre del equipo, la placa de red y el grupo de trabajo.",
     "v": false
    },
    {
     "t": "Windows PowerShell, que junto con sconfig.cmd es la forma de administrar localmente un Server Core.",
     "v": true
    },
    {
     "t": "Windows PowerShell ISE, que le da al Core un editor de scripts para hacer esas tareas cómodamente.",
     "v": false
    },
    {
     "t": "Active Directory Users and Computers, desde la que se mueve la cuenta del servidor al dominio.",
     "v": false
    }
   ],
   "explicacion": "La p16 dice que Server Core «es administrado localmente usando sconfig.cmd y Windows PowerShell», así que esas dos opciones son correctas (sconfig resuelve las tres tareas con las opciones 8, 2 y 1). Server Manager, PowerShell ISE y Active Directory Users and Computers son herramientas gráficas: en la corrección del parcial el profesor las descartó por eso («netamente gráfica», «eso es gráfico», «es gráfica»). En el parcial real la opción con PowerShell era falsa porque la mezclaba con Server Manager; acá PowerShell aparece solo."
  },
  {
   "id": "m1-r02",
   "seccion": "m1-s11",
   "tema": "Windows DS para muchas instalaciones",
   "pide": "cuales",
   "sobre": "Una empresa necesita instalar Windows Server 2012 al mismo tiempo en 30 servidores físicos nuevos, cuyas placas de red permiten bootear por PXE. ¿Qué medio o medios de instalación responden a ese caso?",
   "opciones": [
    {
     "t": "Windows Deployment Services: los clientes bootean desde la placa de red y permite instalar varios por multicast.",
     "v": true
    },
    {
     "t": "Medio óptico, porque es el método tradicional de instalación y permite instalar todos los servidores físicos a la vez.",
     "v": false
    },
    {
     "t": "Imagen montada, montando la ISO en cada servidor físico, ya que la diapositiva dice que no tiene desventajas.",
     "v": false
    },
    {
     "t": "Recurso compartido de red, porque bootea directo desde la placa de red, sin necesitar DVD ni USB.",
     "v": false
    }
   ],
   "explicacion": "Windows DS es el único que encaja: «los clientes bootean desde la placa de Red (PXE)» y «permite múltiples instalaciones haciendo uso de las facilidades de multicast» (p29). El medio óptico es el método tradicional, pero «se puede hacer una instalación por vez» (p26). La imagen montada no tiene desventajas, pero su ventaja es para máquinas virtuales, no para servidores físicos. El recurso compartido de red no bootea por PXE: se bootea de DVD o USB y después se conecta al recurso (p28)."
  },
  {
   "id": "m1-r03",
   "seccion": "m1-s3",
   "tema": "Definición de Servicio de Directorio",
   "pide": "cuales",
   "sobre": "¿Cuál de las siguientes afirmaciones describe correctamente a un Servicio de Directorio?",
   "opciones": [
    {
     "t": "Aplicación que almacena y organiza la información de usuarios y recursos y permite gestionar el acceso de esos usuarios a los recursos.",
     "v": true
    },
    {
     "t": "Base de datos de propósito general que guarda usuarios y recursos y que, en la mayoría de los casos, está basada en SQL.",
     "v": false
    },
    {
     "t": "Servicio de infraestructura de la red, en la misma categoría que DNS, DHCP e Internet entre los recursos de un servidor.",
     "v": false
    },
    {
     "t": "Aplicación que almacena y organiza la información de los usuarios, mientras el acceso a los recursos se gestiona por separado en cada servidor.",
     "v": false
    }
   ],
   "explicacion": "La definición de la p8 tiene dos mitades: almacena y organiza la información de usuarios y recursos, y permite a los administradores gestionar el acceso de esos usuarios a los recursos (sobre X.500, LDAP y TCP/IP). La base de datos de propósito general con SQL es lo que el M2 contrapone al directorio. En la p4 el directorio es una categoría propia, separada de los Servicios de Infraestructura (DNS, DHCP, Internet). La última deja afuera los recursos y descentraliza la gestión del acceso: está incompleta y contradice la definición."
  },
  {
   "id": "m1-r04",
   "seccion": "m1-sp",
   "tema": "Imagen montada en virtualización",
   "pide": "cuales",
   "sobre": "Un administrador va a crear varias máquinas virtuales con Windows Server 2012 en un servidor con Hyper-V, y tiene la imagen ISO del sistema en el disco del propio host. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   "opciones": [
    {
     "t": "Puede montar la imagen e instalar desde allí cada máquina virtual: es la ventaja que la cátedra da a la imagen montada.",
     "v": true
    },
    {
     "t": "Como la imagen está en el mismo disco que el hipervisor, se ahorra el tráfico de red de la instalación.",
     "v": true
    },
    {
     "t": "Su desventaja es que la imagen la tiene que manejar el hipervisor, por eso conviene grabar antes un DVD booteable.",
     "v": false
    },
    {
     "t": "Primero debe preparar un medio USB desde la ISO, porque un hipervisor no instala desde una imagen montada.",
     "v": false
    }
   ],
   "explicacion": "La p28 da como ventaja de la imagen montada que «con la Virtualización se puede montar una imagen e instalar desde allí la máquina virtual», y como desventajas «Ninguna». El ahorro de tráfico de red lo agregó el profesor en la consulta: si la imagen está en el mismo disco o lector que el hipervisor, «me ahorro el tráfico de red». Que la imagen la maneje el hipervisor no es una desventaja («No, no, no»). Preparar un USB desde la ISO es la desventaja de la media USB (p27), y el hipervisor sí instala desde la imagen montada."
  },
  {
   "id": "m1-r05",
   "seccion": "m1-s16",
   "tema": "Cmdlets de servicios",
   "pide": "cuales",
   "sobre": "Un administrador suspendió un servicio para hacer mantenimiento. Ahora necesita reanudarlo y después ver sus propiedades para confirmar que quedó en ejecución. ¿Qué cmdlet o cmdlets usa?",
   "opciones": [
    {
     "t": "Resume-Service, que reanuda un servicio que estaba suspendido.",
     "v": true
    },
    {
     "t": "Get-Service, que visualiza las propiedades de un servicio, como su estado.",
     "v": true
    },
    {
     "t": "Start-Service, que es el cmdlet que reanuda un servicio suspendido.",
     "v": false
    },
    {
     "t": "Set-Service, que visualiza y muestra las propiedades de un servicio y su estado.",
     "v": false
    }
   ],
   "explicacion": "Según la tabla de Service Cmdlets de la p39, Resume-Service «reanuda un servicio suspendido» y Get-Service «visualiza las propiedades de un servicio», así que esas dos resuelven el caso. Start-Service existe, pero «inicia un servicio parado», no uno suspendido: es el par que más se confunde con Resume. Set-Service también existe, pero «configura las propiedades de un servicio»; visualizarlas es lo que hace Get-Service."
  },
  {
   "id": "m1-r06",
   "seccion": "m1-s15",
   "tema": "Server Core: actualizaciones y escritorio remoto",
   "pide": "cuales",
   "sobre": "En un Server Core con pocos recursos de hardware, el administrador necesita, desde la consola local, habilitar las actualizaciones automáticas y el Escritorio Remoto. ¿Qué herramienta o herramientas puede utilizar para eso?",
   "opciones": [
    {
     "t": "sconfig.cmd, con las opciones Windows Update Settings y Remote Desktop de su menú Server Configuration.",
     "v": true
    },
    {
     "t": "Server Manager, porque en Local Server muestra Windows Update y Remote Desktop y permite cambiarlos.",
     "v": false
    },
    {
     "t": "Windows PowerShell ISE, ya que es la única herramienta disponible para configurar localmente un Server Core.",
     "v": false
    },
    {
     "t": "El Escritorio Remoto, que es la herramienta para administrar el servidor como si estuviera logeado.",
     "v": false
    }
   ],
   "explicacion": "Sólo sconfig.cmd sirve: su menú tiene «5) Windows Update Settings» y «7) Remote Desktop» (p37), y se ejecuta en el propio Core. Server Manager muestra esos campos en Local Server (p34), pero es gráfico y no corre localmente en un Core. PowerShell ISE también es gráfica, y además «la única herramienta» es un absoluto falso. El Escritorio Remoto es justamente lo que se quiere habilitar: no puede ser la herramienta para habilitarlo, y el caso pide trabajar desde la consola local."
  },
  {
   "id": "m1-r07",
   "seccion": "m1-s7",
   "tema": "Roles y features en un caso",
   "pide": "cuales",
   "sobre": "Un administrador necesita que un servidor ofrezca carpetas compartidas a los usuarios de la red y, además, que pueda hacerse backups a sí mismo. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   "opciones": [
    {
     "t": "El Servidor de Archivos es una de las funciones de Windows Server 2012 y le da un servicio a los clientes de la red.",
     "v": true
    },
    {
     "t": "Windows Server Backup es un feature: un componente del servidor que generalmente no provee un servicio a los clientes.",
     "v": true
    },
    {
     "t": "Windows Server Backup es un rol, porque ofrece a los clientes una funcionalidad determinada de protección de datos.",
     "v": false
    },
    {
     "t": "El Servidor de Archivos es un feature, porque forma parte del servidor y se instala con Features on Demand.",
     "v": false
    }
   ],
   "explicacion": "El Servidor de Archivos figura entre las funciones de la p17 y da un servicio a los clientes (compartir carpetas). Windows Server Backup es el ejemplo de feature de la p18: un componente que forma parte del servidor y que «generalmente no provee directamente un servicio a los clientes». Las dos incorrectas intercambian las categorías: Windows Server Backup no es un rol, y el Servidor de Archivos no es un feature. Features on Demand instala features desde un origen instalador; no convierte un rol en feature."
  },
  {
   "id": "m1-r08",
   "seccion": "m1-s15",
   "tema": "sconfig.cmd",
   "pide": "cuales",
   "sobre": "Un administrador ejecuta sconfig.cmd en un Server Core recién instalado. ¿Qué tarea o tareas puede realizar desde ese menú?",
   "opciones": [
    {
     "t": "Cambiar el nombre aleatorio que el instalador le dio al servidor por el definido por la empresa.",
     "v": true
    },
    {
     "t": "Configurar la placa de red con una dirección IP estática, en lugar de la asignada por DHCP.",
     "v": true
    },
    {
     "t": "Unir el servidor al dominio de Active Directory, para que deje de estar en un grupo de trabajo.",
     "v": true
    },
    {
     "t": "Instalar el rol Print and Document Services en el propio servidor Core, sin usar otro equipo.",
     "v": false
    },
    {
     "t": "Crear las unidades organizacionales y las cuentas de usuario del dominio al que el servidor se une.",
     "v": false
    }
   ],
   "explicacion": "Según la p36–37, sconfig.cmd permite cambiar el nombre del servidor (2 Computer Name), configurar la placa de red (8 Network Settings, donde se fija la IP estática) y configurar la información de dominio (1 Domain/Workgroup). No instala roles ni features: en el TP1 el rol Print and Document Services se instala en el Core en forma remota desde Server Manager. Crear OU y usuarios es trabajo de las herramientas de Active Directory (M3), no del menú de configuración del servidor."
  },
  {
   "id": "m1-r09",
   "seccion": "m1-sp",
   "tema": "PowerShell remoto vs. Escritorio Remoto",
   "pide": "cuales",
   "sobre": "Un administrador debe elegir entre administrar los servidores de la empresa por Escritorio Remoto o con scripts de Windows PowerShell ejecutados en forma remota. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   "opciones": [
    {
     "t": "Los scripts de PowerShell usan muy poco ancho de banda y exponen menos superficie de ataque que el Escritorio Remoto.",
     "v": true
    },
    {
     "t": "El Escritorio Remoto ya no permite administrar Windows como si se estuviera logeado localmente en el servidor.",
     "v": false
    },
    {
     "t": "PowerShell sirve sólo para administrar el servidor local; para servidores remotos siempre hay que usar Escritorio Remoto.",
     "v": false
    },
    {
     "t": "El Escritorio Remoto consume menos ancho de banda que PowerShell, por eso es el método mayormente usado.",
     "v": false
    }
   ],
   "explicacion": "Sólo la primera es correcta: el profesor dijo que con PowerShell «así administran remotamente servidores» porque usa poco ancho de banda, y que conectarse por Escritorio Remoto «te da más superficie de ataque». La p24 dice que el Escritorio Remoto «aún» permite administrar como si estuviera logeado localmente, así que decir que ya no lo permite es falso. Que PowerShell sea sólo local contradice la p24 (WindowsRM usa PowerShell en forma remota). Lo «mayormente usado» es la administración remota en general, no el Escritorio Remoto por consumir menos."
  },
  {
   "id": "m1-r10",
   "seccion": "m1-s3",
   "tema": "Implementaciones de Servicio de Directorio",
   "pide": "cuales",
   "sobre": "Una organización tiene servidores UNIX, equipos MAC OS X y servidores Windows, y releva qué Servicio de Directorio existe en cada plataforma. ¿Cuál o cuáles de las siguientes asociaciones son correctas?",
   "opciones": [
    {
     "t": "NIS (Network Information Services), implementado por Sun para entornos UNIX.",
     "v": true
    },
    {
     "t": "Open Directory, que la diapositiva asocia como servicio de directorio a MAC OS X.",
     "v": true
    },
    {
     "t": "Active Directory, que es la implementación de Servicio de Directorio de Microsoft.",
     "v": true
    },
    {
     "t": "eDirectory, implementado por Sun para entornos UNIX y soportado únicamente en ellos.",
     "v": false
    },
    {
     "t": "Open DS, desarrollado por Novell y soportado por Network, Windows y Linux.",
     "v": false
    }
   ],
   "explicacion": "La p9 da las asociaciones: NIS, implementado por Sun para entornos UNIX; Open Directory, de MAC OS X; Active Directory, de Microsoft. eDirectory es de Novell (no de Sun) y está soportado por Network, Windows y Linux, así que tampoco es «sólo UNIX». Open DS es de Sun (la nueva generación de servicio de directorio abierto); la frase le pega el fabricante y las plataformas de eDirectory. Sun aparece dos veces en la lista, y es el cruce más fácil de hacer."
  },
  {
   "id": "m1-r11",
   "seccion": "m1-s5",
   "tema": "Ventajas de Server Core",
   "pide": "cuales",
   "sobre": "Una organización va a instalar un servidor nuevo con recursos de hardware limitados y evalúa usar Server Core. ¿Cuál o cuáles de las siguientes afirmaciones son ventajas de esa opción?",
   "opciones": [
    {
     "t": "Ofrece una opción de instalación que requiere menos recursos de hardware que la GUI.",
     "v": true
    },
    {
     "t": "Es más seguro, ya que es una instalación del sistema operativo sin interface gráfica.",
     "v": true
    },
    {
     "t": "Si más adelante hace falta, puede ser convertido a la opción con interface gráfica.",
     "v": true
    },
    {
     "t": "Se administra localmente con Server Manager, igual que una instalación con GUI.",
     "v": false
    },
    {
     "t": "Es la única opción de instalación de Windows Server 2012 que admite roles.",
     "v": false
    }
   ],
   "explicacion": "Las tres primeras salen textuales de la p16: «es más seguro, y ofrece una opción de instalación que requiere menos recursos de hardware» y «puede ser convertido a la opción con interface gráfica». Administrarlo localmente con Server Manager es exactamente el error que el profesor marcó en el parcial: Server Manager es gráfico y no corre en el Core, que se administra con sconfig.cmd y PowerShell. «La única opción que admite roles» es un absoluto falso: la instalación con GUI también los admite."
  },
  {
   "id": "m1-r12",
   "seccion": "m1-s17",
   "tema": "PowerShell ISE",
   "pide": "cuales",
   "sobre": "¿Cuál de las siguientes afirmaciones describe correctamente a Windows PowerShell ISE?",
   "opciones": [
    {
     "t": "Es un entorno de scripting integrado con interface gráfica que ayuda en la ejecución de los scripts en PowerShell.",
     "v": true
    },
    {
     "t": "Es la versión de línea de comandos de PowerShell, y por eso la indicada para administrar localmente un Server Core.",
     "v": false
    },
    {
     "t": "Es la única herramienta disponible para ejecutar cmdlets y scripts de PowerShell en Windows Server 2012.",
     "v": false
    },
    {
     "t": "Es un lenguaje de scripting distinto de PowerShell, formado por sus propios verbos y sustantivos.",
     "v": false
    }
   ],
   "explicacion": "La definición textual de la p42 es «entorno de scripting integrado con interface gráfica que ayuda en la ejecución de los scripts en PowerShell». Decir que es de línea de comandos invierte la categoría: el profesor lo remarcó en el parcial («Windows PowerShell ISE así, ejecutado así, es gráfica»). «La única herramienta» es el absoluto que él marcó como mentira: los cmdlets se ejecutan en PowerShell. Y no es otro lenguaje: los verbos y sustantivos son del propio PowerShell (p38)."
  },
  {
   "id": "m1-r13",
   "seccion": "m1-s8",
   "tema": "Server Manager en un Server Core",
   "pide": "cuales",
   "sobre": "Un administrador necesita instalar el rol DNS en un Server Core, y su primera idea es abrir Server Manager en la consola del propio Core. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   "opciones": [
    {
     "t": "Server Manager no puede usarse localmente en el Core, porque es una herramienta gráfica.",
     "v": true
    },
    {
     "t": "Puede instalar el rol desde el Server Manager de otro servidor, con la administración remota habilitada.",
     "v": true
    },
    {
     "t": "Puede instalar el rol con la opción correspondiente del menú Server Configuration de sconfig.cmd.",
     "v": false
    },
    {
     "t": "Puede abrir Active Directory Users and Computers en el Core e instalar el rol desde esa consola.",
     "v": false
    },
    {
     "t": "Debe convertir el Core a la opción con GUI, porque un Server Core no admite la instalación de roles.",
     "v": false
    }
   ],
   "explicacion": "Server Manager es «netamente gráfica» (así lo corrigió el profesor) y no corre en un equipo sin interfaz; pero administra servidores «en forma local o remota» (p20), y el Core se administra remotamente habilitando esa opción (p16): en el TP1 se le instala un rol así. El menú de sconfig.cmd no tiene opción para instalar roles. ADUC también es gráfica y sirve para objetos de Active Directory, no para instalar roles. Y el Core sí admite roles: no hace falta convertirlo."
  },
  {
   "id": "m1-r14",
   "seccion": "m1-s7",
   "tema": "Features on Demand",
   "pide": "cuales",
   "sobre": "¿Cuál de las siguientes afirmaciones describe correctamente a Features on Demand en Windows Server 2012?",
   "opciones": [
    {
     "t": "Permite instalar features desde un origen instalador (archivos o imagen) según las necesidades de configuración de la red.",
     "v": true
    },
    {
     "t": "Permite instalar features según la edición de Windows Server y el tipo de licencia adquirida para el servidor.",
     "v": false
    },
    {
     "t": "Permite instalar roles completos desde Internet, sin necesitar ningún origen instalador ni archivos de imagen.",
     "v": false
    },
    {
     "t": "Es un rol que agrupa los features que los clientes de la red le piden directamente al servidor en cada momento.",
     "v": false
    }
   ],
   "explicacion": "La definición de la p18 es una característica del sistema operativo que permite la instalación de los features «desde un origen instalador (archivos o imagen) en base a las necesidades de configuración que tenga la red». La segunda cambia el criterio (edición y licencia en vez de necesidades de la red). La tercera cambia features por roles y elimina el origen instalador, que es lo central. La cuarta lo presenta como un rol y les atribuye a los features un servicio directo a los clientes, que es justo lo que generalmente no dan."
  },
  {
   "id": "m1-r15",
   "seccion": "m1-s11",
   "tema": "Media USB",
   "pide": "cuales",
   "sobre": "Un administrador debe instalar Windows Server 2012 en un único servidor físico que no tiene lectora de DVD y cuya placa de red no bootea por PXE. Quiere usar una imagen con los drivers actualizados y un archivo de respuestas. ¿Qué medio o medios responden al caso?",
   "opciones": [
    {
     "t": "Media USB, preparada desde una imagen ISO, con los drivers actualizados y el archivo de respuestas.",
     "v": true
    },
    {
     "t": "Recurso compartido de red, que permite usar el archivo de respuestas sin bootear de DVD ni de USB.",
     "v": false
    },
    {
     "t": "Windows DS, instalando desde un archivo de imagen .wim, con el servidor booteando desde la placa de red.",
     "v": false
    },
    {
     "t": "Imagen montada, montando la ISO directamente en el servidor físico, sin preparar ningún medio.",
     "v": false
    }
   ],
   "explicacion": "La media USB reúne todo lo pedido (p27): todos los servidores bootean de USB, la imagen puede actualizarse junto con los drivers y se puede usar un archivo de respuestas; su desventaja es prepararla desde una ISO. El recurso compartido de red exige bootear primero de DVD o USB, y la diapositiva dice que si tenés USB conviene usarlo directamente. Windows DS necesita PXE, que el caso descarta. La imagen montada es para instalar máquinas virtuales, no un servidor físico."
  },
  {
   "id": "m1-r16",
   "seccion": "m1-s13",
   "tema": "Configuraciones post-instalación",
   "pide": "cuales",
   "sobre": "Después de instalar Windows Server 2012 con GUI, Server Manager muestra que el servidor tiene un nombre aleatorio, IPv4 asignada por DHCP y está en WORKGROUP. ¿Cuál o cuáles de las siguientes tareas figuran entre las configuraciones post-instalación?",
   "opciones": [
    {
     "t": "Configurar la dirección IP del servidor, que hoy está asignada por DHCP.",
     "v": true
    },
    {
     "t": "Configurar el nombre del servidor, que hoy es un nombre aleatorio.",
     "v": true
    },
    {
     "t": "Unir el servidor al dominio de Active Directory, que hoy está en WORKGROUP.",
     "v": true
    },
    {
     "t": "Promover el servidor a controlador de dominio y crear el bosque.",
     "v": false
    },
    {
     "t": "Instalar aparte el Analizador de Mejores Prácticas de Server Manager.",
     "v": false
    }
   ],
   "explicacion": "La p33 lista las configuraciones postinstalación: configurar la dirección IP, configurar el nombre del servidor, unirlo al dominio de Active Directory, la zona horaria, las actualizaciones automáticas, el escritorio remoto y el firewall. Promover a controlador de dominio y crear el bosque es instalar un rol (M2), no una tarea de esa lista. El Analizador de Mejores Prácticas viene incluido en Server Manager (p20): no hay que instalarlo aparte."
  },
  {
   "id": "m1-r17",
   "seccion": "m1-sp",
   "tema": "Automatización con PowerShell",
   "pide": "cuales",
   "sobre": "Una empresa quiere que, cuando un empleado recibe una notebook nueva, en el primer inicio de sesión se le asignen permisos NTFS, se lo agregue o no al grupo Escritorio Remoto, se configure el default gateway y su cuenta quede en la unidad organizacional que hereda la GPO de su sector, sin intervención manual. ¿Qué herramienta o herramientas permiten hacerlo?",
   "opciones": [
    {
     "t": "Un script de Windows PowerShell que se ejecute en ese primer inicio y haga todas las tareas de una vez.",
     "v": true
    },
    {
     "t": "sconfig.cmd, porque desde su menú se configuran la red, el dominio y el escritorio remoto de cada equipo nuevo.",
     "v": false
    },
    {
     "t": "El Analizador de Mejores Prácticas de Server Manager, que aplica la configuración recomendada.",
     "v": false
    },
    {
     "t": "Windows PowerShell ISE, ya que es la única herramienta capaz de ejecutar scripts en Windows.",
     "v": false
    }
   ],
   "explicacion": "Es el ejemplo que contó el profesor: la máquina arrancaba, se ejecutaba un script que llamaba a otro en PowerShell y hacía todo (permisos NTFS, grupo Escritorio Remoto, default gateway, OU con su GPO). PowerShell «está diseñado para automatizar las tareas administrativas» (p38). sconfig.cmd es verdadero en lo que configura, pero es un menú manual y no da permisos NTFS ni mueve cuentas a una OU: no resuelve el caso. El Analizador de Mejores Prácticas sólo informa la «salud» de los roles. ISE ayuda a escribir scripts, pero no es la única que los ejecuta."
  },
  {
   "id": "m1-r18",
   "seccion": "m1-s10",
   "tema": "Administración remota de Server Core",
   "pide": "cuales",
   "sobre": "Una empresa tiene 40 servidores Server Core en sucursales conectadas a la casa central por enlaces de poco ancho de banda, y quiere administrarlos desde la central sin que nadie se siente frente a cada uno. ¿Qué opción u opciones son adecuadas?",
   "opciones": [
    {
     "t": "Ejecutar scripts de Windows PowerShell en forma remota, que usan muy poco ancho de banda.",
     "v": true
    },
    {
     "t": "Agregarlos al Server Manager de un servidor de la central, habilitando en cada Core la administración remota.",
     "v": true
    },
    {
     "t": "Conectarse por Escritorio Remoto a cada servidor, ya que es la única forma de administrar un servidor que no tiene GUI.",
     "v": false
    },
    {
     "t": "Ejecutar sconfig.cmd en el controlador de dominio de la central, desde donde configura los Core remotos.",
     "v": false
    },
    {
     "t": "Instalar Windows PowerShell ISE en cada Core para que la central lo administre con interfaz gráfica.",
     "v": false
    }
   ],
   "explicacion": "Dos son correctas. PowerShell con scripts es lo que el profesor contó que se usa para administrar servidores a distancia, justamente porque usa «un ancho de banda muy chiquito». Server Manager administra servidores «en forma local o remota» (p20), y el Core «se puede administrar remotamente habilitando la opción de administración remota» (p16). El Escritorio Remoto existe, pero «la única forma» es falso. sconfig.cmd se ejecuta en el propio servidor Core, no en el controlador de dominio. ISE es gráfica y no resuelve la administración a distancia."
  },
  {
   "id": "m1-r19",
   "seccion": "m1-s16",
   "tema": "Definición de PowerShell",
   "pide": "cuales",
   "sobre": "¿Cuál de las siguientes afirmaciones describe correctamente a Windows PowerShell?",
   "opciones": [
    {
     "t": "Es un lenguaje de scripting y una interface de línea de comandos, diseñado para automatizar tareas administrativas.",
     "v": true
    },
    {
     "t": "Es la herramienta gráfica principal para administrar servidores Windows Server 2012 en forma local o remota.",
     "v": false
    },
    {
     "t": "Es un entorno de scripting integrado con interface gráfica, que ayuda a ejecutar scripts de otros lenguajes.",
     "v": false
    },
    {
     "t": "Es un lenguaje pensado para desarrollar aplicaciones de usuario, formado por verbos y adjetivos.",
     "v": false
    }
   ],
   "explicacion": "La p38 define a PowerShell como «un lenguaje de scripting y una interface de línea de comandos» y dice que «está diseñado para automatizar las tareas administrativas». La herramienta gráfica principal para administrar en forma local o remota es Server Manager (p20). El entorno de scripting integrado con interface gráfica es PowerShell ISE (p42), y ayuda con scripts de PowerShell, no de otros lenguajes. El lenguaje está pensado «puramente para administrar el Sistema Operativo» y se forma con verbos y sustantivos."
  },
  {
   "id": "m1-r20",
   "seccion": "m1-sp",
   "tema": "Herramientas gráficas y Server Core",
   "pide": "cuales",
   "sobre": "En un Server Core de Windows Server 2012, ¿cuál o cuáles de las siguientes herramientas no pueden usarse localmente porque son gráficas?",
   "opciones": [
    {
     "t": "Active Directory Users and Computers, una de las herramientas administrativas.",
     "v": true
    },
    {
     "t": "Server Manager, la herramienta principal para administrar servidores.",
     "v": true
    },
    {
     "t": "Windows PowerShell ISE, el entorno de scripting integrado de PowerShell.",
     "v": true
    },
    {
     "t": "sconfig.cmd, ejecutado en la ventana de comandos del servidor.",
     "v": false
    },
    {
     "t": "Windows PowerShell, ejecutado desde la línea de comandos del propio Server Core.",
     "v": false
    }
   ],
   "explicacion": "En la corrección de la pregunta 7 el profesor descartó las tres herramientas gráficas: Server Manager («netamente gráfica»), Active Directory Users and Computers («eso es gráfico») y PowerShell ISE («así, ejecutado así, es gráfica»). sconfig.cmd corre en la ventana cmd.exe (p37) y fue la opción correcta del parcial. Windows PowerShell es una interface de línea de comandos (p38) y la p16 la nombra, junto con sconfig.cmd, como la forma de administrar localmente un Core."
  },
  {
   "id": "m1-r21",
   "seccion": "m1-s6",
   "tema": "Instalación de un rol",
   "pide": "cuales",
   "sobre": "Un administrador instala el rol DHCP Server en un Windows Server 2012 con interfaz gráfica. ¿Cuál o cuáles de las siguientes afirmaciones sobre la instalación de ese rol son correctas?",
   "opciones": [
    {
     "t": "Además de agregar los componentes, el servidor configura las opciones y servicios dependientes que el rol necesita.",
     "v": true
    },
    {
     "t": "El rol puede tener features como servicios dependientes, según la diapositiva de features.",
     "v": true
    },
    {
     "t": "En la consola de Server Manager, el servidor queda agrupado con los que tienen roles similares.",
     "v": true
    },
    {
     "t": "Se agregan sólo los componentes del rol; los servicios dependientes los configura después el administrador.",
     "v": false
    },
    {
     "t": "Por ser un rol, generalmente no provee directamente un servicio a los clientes de la red.",
     "v": false
    }
   ],
   "explicacion": "La p17 dice que al instalar un rol, «además de agregar componentes, el servidor configura opciones y servicios dependientes», y que en Server Manager «los servidores que tienen similares roles son agrupados». La p18 agrega que «los roles pueden tener features como servicios dependientes». La cuarta niega la configuración automática de los dependientes, que es lo que dice la diapositiva. La quinta le pega al rol un rasgo de los features: son ellos los que generalmente no proveen un servicio directo a los clientes; DHCP justamente se lo da."
  },
  {
   "id": "m1-r22",
   "seccion": "m1-s11",
   "tema": "Imagen montada según la diapositiva",
   "pide": "cuales",
   "sobre": "¿Cuál de las siguientes afirmaciones describe correctamente a la imagen montada como medio de instalación de Windows Server 2012, según la diapositiva?",
   "opciones": [
    {
     "t": "Con la virtualización se puede montar una imagen e instalar desde allí la máquina virtual, y no tiene desventajas.",
     "v": true
    },
    {
     "t": "Permite múltiples instalaciones simultáneas haciendo uso de multicast, aunque los clientes deben bootear por PXE.",
     "v": false
    },
    {
     "t": "Se puede actualizar junto con los drivers, aunque tiene como desventaja que hay que prepararla antes desde una imagen ISO.",
     "v": false
    },
    {
     "t": "Permite bootear de un DVD y conectarse a los instaladores, aunque es mucho más lento que Windows DS.",
     "v": false
    }
   ],
   "explicacion": "La p28 dice textualmente: ventaja, «con la Virtualización se puede montar una imagen e instalar desde allí la máquina virtual»; desventajas, «Ninguna». El profesor lo confirmó en la consulta. Las otras tres pasan atributos de otros medios: multicast y PXE son de Windows DS (p29); actualizar la imagen con los drivers y prepararla desde una ISO son de la media USB (p27); bootear de DVD o USB y ser mucho más lento que Windows DS es del recurso compartido de red (p28)."
  },
  {
   "id": "m1-r23",
   "seccion": "m1-s3",
   "tema": "Servicio de Directorio de Microsoft",
   "pide": "cuales",
   "sobre": "Una empresa con casa central y varias sucursales quiere que cada sucursal administre sus propios recursos, sin perder el control central de la red. ¿Qué característica o características del Servicio de Directorio de Microsoft responden a ese pedido?",
   "opciones": [
    {
     "t": "Permite administrar los recursos en forma centralizada o descentralizada, según las necesidades de la empresa.",
     "v": true
    },
    {
     "t": "Brinda un control centralizado de los recursos de la red, aunque se administren desde cada sucursal.",
     "v": true
    },
    {
     "t": "Almacena los objetos en una estructura física, con un servidor por sucursal.",
     "v": false
    },
    {
     "t": "Exige una administración exclusivamente centralizada, porque el control de los recursos es centralizado.",
     "v": false
    }
   ],
   "explicacion": "La p10 lista, entre las características del Servicio de Directorio de Microsoft, el «control centralizado de los recursos de la red» y la «administración de recursos centralizada o descentralizada, de acuerdo a las necesidades de la empresa»: juntas responden al caso. La estructura donde guarda los objetos es lógica, no física, y no depende de un servidor por sucursal. «Exclusivamente centralizada» confunde control con administración: el control es centralizado, pero la administración puede ser descentralizada."
  },
  {
   "id": "m1-r24",
   "seccion": "m1-s16",
   "tema": "Cmdlets del módulo ServerManager",
   "pide": "cuales",
   "sobre": "En un Server Core, un administrador quiere saber si el feature Windows Server Backup ya está instalado o si está disponible para instalar. ¿Qué cmdlet o cmdlets le dan esa información?",
   "opciones": [
    {
     "t": "Get-WindowsFeature, que muestra los roles y features y si están instalados y disponibles.",
     "v": true
    },
    {
     "t": "Get-Service, ya que los features instalados figuran como servicios del servidor.",
     "v": false
    },
    {
     "t": "Install-WindowsFeature, que antes de instalar lista los features que están disponibles.",
     "v": false
    },
    {
     "t": "Remove-WindowsFeature, que muestra los features eliminados y los que siguen instalados.",
     "v": false
    }
   ],
   "explicacion": "Get-WindowsFeature «muestra la lista de roles y features de un servidor» y «si las features están instaladas y si están disponibles» (p41): es la única que responde. Get-Service visualiza propiedades de servicios, no la lista de features. Install-WindowsFeature instala un role o feature; no lista nada. Remove-WindowsFeature desinstala un role o feature. Las tres incorrectas son cmdlets reales del material con otra función."
  },
  {
   "id": "m1-r25",
   "seccion": "m1-s5",
   "tema": "Convertir Server Core a GUI",
   "pide": "cuales",
   "sobre": "Un administrador instaló Server Core, la opción por defecto de Windows Server 2012, y meses después necesita la interfaz gráfica en ese mismo servidor. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   "opciones": [
    {
     "t": "Puede convertir ese servidor a la opción con interface gráfica: elegir Server Core no es irreversible.",
     "v": true
    },
    {
     "t": "Debe reinstalar el sistema operativo, porque un Server Core nunca puede pasarse después a la opción con GUI.",
     "v": false
    },
    {
     "t": "Le alcanza con abrir Windows PowerShell ISE, que le agrega al Core la interfaz gráfica completa.",
     "v": false
    },
    {
     "t": "Debe usar la opción 13 de sconfig.cmd, que pasa el Server Core al escritorio gráfico de Windows.",
     "v": false
    }
   ],
   "explicacion": "La p16 dice que Server Core «puede ser convertido a la opción con interface gráfica», así que no hace falta reinstalar y el «nunca» es falso. PowerShell ISE es un entorno de scripting con interfaz gráfica para trabajar scripts; no convierte el servidor ni le agrega el escritorio. La opción 13 del menú de sconfig.cmd es «Exit to Command Line» (p37): vuelve a la línea de comandos, no a un escritorio gráfico."
  },
  {
   "id": "m1-r26",
   "seccion": "m1-sp",
   "tema": "Usos de una imagen ISO",
   "pide": "cuales",
   "sobre": "Un administrador descargó la imagen ISO de Windows Server 2012. ¿Qué uso o usos de esa imagen son correctos?",
   "opciones": [
    {
     "t": "Armar con ella un DVD booteable para instalar Windows Server 2012 en un servidor físico.",
     "v": true
    },
    {
     "t": "Usarla montada como fuente de instalación del sistema operativo invitado de una máquina virtual.",
     "v": true
    },
    {
     "t": "Copiarla a un recurso compartido de red, que es más rápido que instalar con Windows DS.",
     "v": false
    },
    {
     "t": "Montarla en el servidor físico, pero sólo si tiene drive de DVD, que la imagen montada requiere.",
     "v": false
    }
   ],
   "explicacion": "El profesor lo dijo en la consulta: de una imagen «podés armarte un DVD booteable o la podés usar a esa imagen montada como fuente de un hipervisor», y el hipervisor la usa para instalar el sistema operativo invitado. El recurso compartido de red existe como medio, pero la p28 dice que es «mucho más lento que usar Windows DS», no más rápido. La imagen montada no requiere un drive de DVD: «requiere un drive para DVD» es la desventaja del medio óptico (p26)."
  },
  {
   "id": "m1-r27",
   "seccion": "m1-s8",
   "tema": "RSAT",
   "pide": "cuales",
   "sobre": "Un administrador quiere gestionar las cuentas de usuario del dominio desde su estación de trabajo con Windows 8, sin iniciar sesión en el controlador de dominio. ¿Qué opción u opciones son adecuadas?",
   "opciones": [
    {
     "t": "Instalar en Windows 8 el feature RSAT y usar desde allí Active Directory Users and Computers.",
     "v": true
    },
    {
     "t": "Ejecutar sconfig.cmd en la estación con Windows 8, que administra los usuarios del dominio.",
     "v": false
    },
    {
     "t": "Conectarse por Escritorio Remoto al controlador, ya que es la única herramienta de administración remota.",
     "v": false
    },
    {
     "t": "Promover la estación a controlador de dominio, porque ADUC sólo puede abrirse en un DC.",
     "v": false
    }
   ],
   "explicacion": "RSAT son «todas las Herramientas Administrativas que permiten administrar remotamente un servidor y que se pueden instalar por ejm. en Windows 8», y Active Directory Users and Computers es una de esas herramientas (p21). sconfig.cmd es el menú de configuración de un Server Core: no corre en Windows 8 ni administra usuarios. El Escritorio Remoto existe, pero no es la única herramienta remota (WindowsRM, RSAT, Server Manager remoto). Y ADUC no exige estar en un controlador de dominio: con RSAT se usa desde la estación."
  },
  {
   "id": "m1-r28",
   "seccion": "m1-s8",
   "tema": "Server Manager",
   "pide": "cuales",
   "sobre": "Un administrador usa Server Manager en un servidor Windows Server 2012 con interfaz gráfica. ¿Qué tarea o tareas le permite realizar esa herramienta?",
   "opciones": [
    {
     "t": "Adicionar roles y features en el servidor local y en los servidores remotos que administra.",
     "v": true
    },
    {
     "t": "Iniciar sesiones de Windows PowerShell desde la propia consola de Server Manager.",
     "v": true
    },
    {
     "t": "Ejecutarse localmente en un Server Core para agregarle roles, ya que es la herramienta principal.",
     "v": false
    },
    {
     "t": "Unir un servidor al dominio en forma offline, generando el archivo de djoin en el controlador.",
     "v": false
    }
   ],
   "explicacion": "La p20 lista entre lo que permite Server Manager «adicionar roles y features» e «iniciar sesiones de Windows PowerShell». Es «la herramienta gráfica principal», y por ser gráfica no corre localmente en un Server Core (el profesor: «netamente gráfica»); al Core se lo maneja desde el Server Manager de otro servidor. La unión offline al dominio se hace ejecutando el comando djoin en el controlador de dominio y después en el servidor (p35), no desde Server Manager."
  },
  {
   "id": "m1-r29",
   "seccion": "m1-s14",
   "tema": "Unión offline con djoin",
   "pide": "cuales",
   "sobre": "¿Cuál de las siguientes afirmaciones describe correctamente la unión al dominio en forma offline de un servidor que no tiene conectividad con el controlador de dominio?",
   "opciones": [
    {
     "t": "djoin se ejecuta en el controlador de dominio, se transfiere el archivo generado y se ejecuta djoin en el servidor, que luego se reinicia.",
     "v": true
    },
    {
     "t": "djoin se ejecuta sólo en el servidor que se une, que genera el archivo y lo envía al controlador de dominio cuando hay conectividad.",
     "v": false
    },
    {
     "t": "djoin se ejecuta primero en el servidor que se une y después en el controlador de dominio, que reserva el nombre y lo reinicia.",
     "v": false
    },
    {
     "t": "djoin se ejecuta en el controlador de dominio y en el servidor, y la unión queda aplicada sin necesidad de reinicializarlo.",
     "v": false
    }
   ],
   "explicacion": "Los pasos de la p35 son: asegurar los privilegios, ejecutar djoin en el controlador de dominio para generar el archivo y reservar el nombre, transferir ese archivo al servidor, ejecutar djoin en el servidor y reinicializarlo. La que lo ejecuta sólo en el servidor deja afuera el paso del controlador. La que invierte el orden pone primero el servidor, cuando el archivo se genera en el controlador. La última es correcta en las máquinas, pero niega el reinicio final que la diapositiva pide."
  },
  {
   "id": "m1-r30",
   "seccion": "m1-s15",
   "tema": "sconfig: administración remota",
   "pide": "cuales",
   "sobre": "Un administrador quiere que un Server Core pueda ser administrado desde otros equipos con consolas, utilitarios de línea de comandos o Windows PowerShell. Desde sconfig.cmd, ¿qué opción u opciones debe configurar?",
   "opciones": [
    {
     "t": "Configure Remote Management, que es la opción que configura WindowsRM en el servidor.",
     "v": true
    },
    {
     "t": "Remote Desktop, ya que es el Escritorio Remoto el que usa PowerShell para conectarse.",
     "v": false
    },
    {
     "t": "Add Local Administrator, que habilita la administración remota de los administradores.",
     "v": false
    },
    {
     "t": "Network Settings, que alcanza para que el servidor acepte consolas y comandos remotos.",
     "v": false
    }
   ],
   "explicacion": "La p24 dice que con WindowsRM «se pueden usar consolas, utilitarios de línea de comandos, o Windows PowerShell para realizar tareas de administración en forma remota», y en sconfig.cmd eso es la opción 4, Configure Remote Management (p36–37). Remote Desktop es la opción 7 y da una sesión completa, como logeado localmente; no es lo que usa PowerShell. Add Local Administrator agrega cuentas con privilegios locales. Network Settings configura la placa de red, que hace falta pero no habilita la administración remota."
  }
 ],
 "desarrollo": [
  {
   "id": "m1-d01",
   "seccion": "m1-s11",
   "real": "R24-T2 D2a",
   "pregunta": "Medios desde los cuales se puede instalar Windows Server (al menos 4). Ventajas y desventajas de cada uno.",
   "modelo": "<p><b>Definición.</b> Un medio de instalación es el origen desde el que se arranca y se copia el sistema operativo al servidor. Windows Server 2012 incluye como opciones de despliegue el disco óptico, la media USB y Windows DS (M1 p25), además de la imagen montada, el recurso compartido de red, System Center Configuration Manager y las plantillas de máquinas virtuales (p28–29).</p><p><b>Medios, con ventajas y desventajas:</b></p><ol><li><b>Medio óptico (DVD).</b> Ventaja: es el método tradicional de instalación. Desventajas: requiere un drive para DVD; es más lento que USB; no se puede actualizar la imagen sin reemplazar la media; se puede hacer una instalación por vez.</li><li><b>Media USB.</b> Ventajas: todos los servidores permiten bootear de USB; la imagen puede ser actualizada junto con los drivers; se puede usar un archivo de respuestas junto a los instaladores. Desventaja: requiere que se prepare el medio USB desde una imagen ISO.</li><li><b>Imagen montada.</b> Ventaja: con la virtualización se puede montar una imagen e instalar desde allí la máquina virtual. Desventajas: ninguna.</li><li><b>Recurso compartido de red.</b> Ventaja: es posible bootear el servidor desde un DVD o USB y luego conectarse a un recurso compartido donde se encuentran los instaladores. Desventajas: es mucho más lento que usar Windows DS; si el servidor tiene DVD o USB, es mejor usar esas herramientas.</li><li><b>Windows Deployment Services.</b> Ventajas: se puede instalar desde una imagen .wim o desde archivos VHD; puede utilizar Windows AIK; los clientes bootean desde la placa de red (PXE); permite múltiples instalaciones con multicast.</li></ol><p><b>Para qué se usa cada uno.</b> El óptico o el USB para uno o pocos servidores físicos; la imagen montada para máquinas virtuales; Windows DS cuando hay que instalar muchos servidores a la vez por red.</p><p><b>Ejemplo.</b> Una empresa que tiene que instalar 20 servidores iguales usa Windows DS: los equipos bootean por PXE desde la placa de red y reciben la misma imagen .wim por multicast, todos al mismo tiempo. Con DVD serían 20 instalaciones de a una, y con un DVD desactualizado. En el TP1, en cambio, se usa una imagen montada: la ISO se monta en VirtualBox y desde ahí se instala la VM.</p>"
  },
  {
   "id": "m1-d02",
   "seccion": "m1-s16",
   "real": "R24-T2 D2b / MOD 2a–b",
   "pregunta": "a) ¿Qué es Windows Server Core y qué ventajas tiene utilizarlo? b) ¿Qué es Windows PowerShell? Dé un ejemplo. c) Windows PowerShell ISE: qué es, para qué sirve y en qué se diferencia de PowerShell.",
   "modelo": "<p><b>a) Server Core.</b> Es una versión de instalación del Sistema Operativo sin interface gráfica (M1 p16). <b>Ventajas:</b> es más seguro y requiere menos recursos de hardware; puede ser convertido a la opción con interface gráfica; es la opción de instalación por defecto de Windows Server 2012; se administra localmente con <code>sconfig.cmd</code> y Windows PowerShell, y remotamente habilitando la opción de administración remota. <b>Uso:</b> servidores dedicados a un rol donde no hace falta escritorio. <b>Ejemplo:</b> en el TP1 se instala SRV01CORE con 512 MB de RAM, se le pone nombre e IP con <code>sconfig.cmd</code> (opciones 2 y 8) y después se lo administra desde el Server Manager del servidor con GUI.</p><p><b>b) Windows PowerShell.</b> Es un lenguaje de scripting y una interface de línea de comandos (M1 p38). <b>Propiedades:</b> se ejecutan cmdlets; está diseñado para automatizar las tareas administrativas y es un lenguaje pensado puramente para administrar el sistema operativo; el lenguaje está formado por verbos y sustantivos (verbos como Get, New, Set, Restart, Resume, Stop, Suspend, Clear, Limit, Remove). <b>Uso:</b> automatizar y repetir tareas de administración, incluso en Server Core donde no hay GUI. <b>Ejemplo:</b> <code>Get-Service</code> visualiza las propiedades de un servicio y <code>Stop-Service</code> para un servicio en ejecución; <code>Install-WindowsFeature</code> instala un rol o un feature en el servidor (p39, p41).</p><p><b>c) Windows PowerShell ISE.</b> Es un entorno de scripting integrado con interface gráfica que ayuda en la ejecución de los scripts en PowerShell (M1 p42). <b>Para qué sirve:</b> escribir, editar y ejecutar scripts de PowerShell en una ventana con editor (pestañas por script, números de línea, menú Debug). <b>Diferencia:</b> PowerShell es el lenguaje y la línea de comandos que ejecuta cmdlets; ISE no es otro lenguaje, es la herramienta gráfica para trabajar con scripts de ese mismo lenguaje. <b>Ejemplo:</b> un script que recorre una lista de servicios y los reinicia se escribe y prueba en ISE, y después se ejecuta desde PowerShell en cada servidor.</p>"
  },
  {
   "id": "m1-d03",
   "seccion": "m1-s6",
   "real": "P25-T1 D2 / P25-T2 D2",
   "pregunta": "Defina qué es un «Rol» dentro de una plataforma Windows Server, enumere al menos 3 funciones que puede instalar y describa para qué sirve cada una.",
   "modelo": "<p><b>Definición.</b> Los roles son un conjunto de componentes de servicios que ofrecen una funcionalidad determinada asociada al rol que representan (M1 p17).</p><p><b>Propiedades.</b> En la consola de Server Manager los servidores que tienen roles similares son agrupados. Cuando se instala un rol, además de agregar componentes, el servidor configura opciones y servicios dependientes que son necesarios para el funcionamiento del rol; esos servicios dependientes pueden ser features (p18). Se diferencia de un feature porque el feature es un componente del servidor que generalmente no provee directamente un servicio a los clientes de la red.</p><p><b>Funciones (p17) y para qué sirven:</b></p><ol><li><b>Servidor de Archivos:</b> comparte carpetas para que se accedan desde la red por camino UNC (<code>\\\\nombre_servidor\\nombrecompartido</code>); las carpetas pueden compartirse, los archivos no; el acceso se controla con permisos de carpeta compartida y NTFS (M5 p31).</li><li><b>Controlador de Dominio (Servicio de Directorio):</b> hospeda la base de datos de Active Directory (<code>ntds.dit</code>) y el SYSVOL, y autentica los objetos con los servicios KDC y Kerberos; se implementan al menos 2 por dominio (M2 p22).</li><li><b>Servidor de Certificados:</b> nombrado en p17 sin descripción en el material. <i>Agregado:</i> emite y administra certificados digitales para la organización.</li></ol><p><b>Otros roles del material,</b> por si piden roles en vez de funciones: DHCP Server (otorga direcciones IP automáticamente y asegura la configuración correcta, M4 p18); DNS (resuelve nombres a IP y ubica controladores de dominio, M4 p36); Hyper-V (rol que permite virtualizar el hardware de un servidor, M8 p39).</p><p><b>Ejemplo.</b> En el TP2, se agrega el rol Active Directory Domain Services desde Server Manager → Add Roles and Features; el asistente agrega los componentes y los servicios dependientes, y después se configura el rol con «Promote this server to a domain controller» para crear el bosque <code>NOAXX.com</code>. En el TP3 se agrega el rol DHCP Server en el mismo servidor y se crea el ámbito de la oficina.</p>"
  },
  {
   "id": "m1-d04",
   "seccion": "m1-s3",
   "real": "R24-T1? / R24-T2 D1 + P25-T2 D1",
   "pregunta": "a) ¿Qué es un Servicio de Directorio? b) ¿Cuáles son sus funciones? c) Mencione 5 ventajas al implementar un Servicio de Directorio en una red corporativa. d) Enumere y explique 2 roles y 2 características.",
   "modelo": "<p><b>a) Definición.</b> Es una aplicación que almacena y organiza la información de usuarios y recursos de una red, y que permite a los administradores gestionar el acceso de esos usuarios a los recursos de dicha red. La mayoría de las implementaciones están basadas en X.500 y LDAP, y utilizan la suite de TCP/IP (M1 p8). Existen implementaciones en distintas plataformas: NIS (Sun, UNIX), eDirectory (Novell), Red Hat, Active Directory (Microsoft), Open Directory (MAC OS X) y Open DS (Sun) (p9).</p><p><b>b) Funciones.</b> Almacenar y organizar la información de usuarios, grupos, computadoras, impresoras, servicios y recursos; gestionar el acceso de los usuarios a esos recursos; y servir de base a otros servicios que se integran con él (M1 p11): DNS (entradas), políticas de grupo, Exchange (libreta de direcciones), componentes COM (almacén de clases), seguridad (credenciales), replicación (almacenamiento replicado), redes y aplicaciones habilitadas para directorio. El M2 p15 agrega que puede actuar como servidor de autenticación y como repositorio de información compartida por varios servidores.</p><p><b>c) Ventajas.</b> 1) Control centralizado de los recursos de la red. 2) Administración centralizada o descentralizada, según las necesidades de la empresa. 3) Almacena en forma segura los objetos dentro de una estructura lógica. 4) Optimiza el tráfico de la red (M1 p10). 5) Es flexible: guarda cualquier tipo de información y permite localizarla de distintas maneras, incluso con búsquedas aproximadas; además es dinámico, seguro y configurable (M2 p7).</p><p><b>d) Roles y características.</b> Roles (p17): <i>Controlador de Dominio: Servicio de Directorio</i>, que hospeda la base de AD y autentica los inicios de sesión; <i>Servidor de Archivos</i>, que comparte carpetas en la red. Características, entendidas como features (p18–19): <i>Group Policy Management</i>, para administrar las políticas de grupo que el directorio aplica; <i>Remote Server Administration Tools</i>, las herramientas para administrar remotamente el servidor desde una estación, por ejemplo Windows 8. Si la cátedra se refiere a las características del directorio de Microsoft, son las cuatro de p10, listadas en c).</p><p><b>Ejemplo.</b> En una empresa con 200 empleados, sin directorio cada servidor tiene su propia lista de usuarios y claves. Con Active Directory, el usuario <i>jperez</i> se crea una sola vez en el dominio, entra con la misma cuenta en cualquier equipo, y el administrador le da acceso a la carpeta compartida de Ventas y a la impresora del piso desde un único lugar; si se va de la empresa, se deshabilita su cuenta y pierde todos los accesos a la vez.</p>"
  }
 ]
});
