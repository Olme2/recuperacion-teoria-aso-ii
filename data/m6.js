ASO.addUnit({
 "id": 6,
 "titulo": "Directivas de grupo y hardening de servidores",
 "corto": "GPO y hardening",
 "fuente": "aaso_mod_6_2026.pdf (38 diapositivas)",
 "peso": 1,
 "intro": "<p>Una red con cientos de equipos no se puede configurar puesto por puesto: hace falta definir una vez qué puede y qué no puede hacer cada usuario y cada computadora, y que eso se aplique solo. Eso resuelven las <b>Directivas de Grupo (GPO)</b>. La segunda mitad de la unidad, la <b>segurización (hardening)</b>, usa en buena parte esas mismas GPO para reducir los riesgos del servidor: modelo de defensa en capas, mejores prácticas, plantillas de seguridad, política de cuentas, UAC, auditoría, SRP y Windows Firewall.</p><p>En los 5 exámenes analizados <b>M6 no apareció nunca</b>, pero este parcial toma todo. Lo central de GPO está marcado ⭐⭐: definición, componentes, GPC/GPT, enlaces y a qué contenedores <b>no</b> se enlazan, orden de aplicación y de procesamiento, GPO por defecto, filtrado de seguridad, preferencias, Starter GPO y almacén central. Si lo toman, lo esperable es el estilo de siempre: afirmaciones de la diapositiva con una palabra cambiada (\"si se borra un enlace <i>se borra</i> la GPO\", \"cada <i>8</i> horas\", \"se puede enlazar al contenedor Users\").</p><p>Para el recuperatorio, empezá por la sección \"Lo que dijo el profe en las consultas\": las dos preguntas reales del parcial sobre GPO, corregidas por el profesor.</p>",
 "secciones": [
  {
   "id": "m6-sp",
   "titulo": "Lo que dijo el profe en las consultas",
   "estrellas": 3,
   "pags": "consultas dic. 2026",
   "html": "<p>En la consulta de corrección el profesor repasó las dos preguntas del Primer Parcial que caen en este módulo (dónde se guardan los componentes de una GPO y qué usar para dar políticas distintas a cada sector), y en la consulta general contestó tres dudas de GPO: a quién se aplica una GPO, qué precedencia hay entre varias GPO de la misma OU y qué se guarda en SYSVOL. Dijo que el recuperatorio va a ser \"muy, muy parecido a lo que fue el primer parcial, corto\": esto es lo primero que tenés que tener firme del módulo.</p><h4>Parcial 1, pregunta 2: dónde se almacenan los componentes de una GPO</h4><p><b>Enunciado:</b> \"¿Cuál de las siguientes afirmaciones describe correctamente cómo se almacenan los componentes de una GPO?\". Enunciado en singular y, efectivamente, <b>una sola</b> correcta.</p><div class=\"tbl\"><table><thead><tr><th>Opción (en el orden en que la leyó el profesor)</th><th>¿Correcta?</th><th>Qué dijo el profesor</th></tr></thead><tbody><tr><td>\"Tanto Group Policy Container como Group Policy Template se almacenan exclusivamente en SYSVOL\"</td><td>No</td><td>\"mentira\". El GPC no está en SYSVOL sino en la base de datos de AD (p7); el \"exclusivamente\" es la trampa.</td></tr><tr><td>\"El Group Policy Container se almacena en Active Directory y el Group Policy Template en SYSVOL\"</td><td><b>Sí</b></td><td>\"eso es verdad\". Es la diapositiva p7 tal cual.</td></tr><tr><td>\"El Group Policy Container se almacena en el equipo cliente…\" (el final de la opción no está en la grabación)</td><td>No</td><td>\"una tontera\". El cliente <i>consulta</i> el GPC para saber la versión; no lo guarda.</td></tr><tr><td>\"Ambos componentes se almacenan exclusivamente en el equipo donde el administrador crea la GPO.\"</td><td>No</td><td>\"no tiene nada que ver\". La consola desde la que se crea la GPO no guarda nada de la GPO.</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>Sobre la opción del equipo del administrador: \"No. Se almacenan ahí: en SYSVOL, que se replica a través de todos los controladores de dominio, y en el Group Policy Container.\" Los tres distractores son el mismo mecanismo, <b>lugar equivocado</b> (sólo SYSVOL, el cliente, el equipo del admin), y dos lo refuerzan con un absoluto (\"exclusivamente\"). Regla para no cruzarlos: GPC = <b>AD</b>, información de versiones; GPT = <b>SYSVOL</b>, todos los settings.</p></div><h4>Parcial 1, pregunta 8: políticas distintas por sector</h4><p><b>Enunciado:</b> \"Una empresa necesita que los usuarios temporales se les bloquee la cuenta luego del tercer inicio de sesión fallido. A los usuarios del sector Administración se les bloquee luego de cinco intentos de sesión fallidos. Y a los empleados del Data Center que tengan que usar una clave de al menos 10 caracteres. ¿Qué componente o componentes de Active Directory recomienda implementar?\". Dice \"componente o componentes\", pero había <b>una sola</b> correcta: el plural abierto no indica cuántas marcar.</p><div class=\"tbl\"><table><thead><tr><th>Opción (en el orden en que la leyó el profesor)</th><th>¿Correcta?</th><th>Qué dijo el profesor</th></tr></thead><tbody><tr><td>\"El bosque\", \"porque permite agrupar directamente las cuentas en un dominio de cuentas y asignarles políticas individuales\"</td><td>No</td><td>\"esas políticas individuales no atraviesan el bosque\"; \"no se le asignan políticas individuales a las cuentas\"; \"está mal expresado —bueno, obviamente que a propósito— y no solo mal expresado, está incompleto.\"</td></tr><tr><td>\"Un árbol de dominio donde en cada dominio aplique las políticas solicitadas.\"</td><td>No</td><td>\"Hermoso un árbol de dominio, pero no es lo que te pide esto.\"</td></tr><tr><td>\"La unidad [organizacional]… aplicar políticas distintas de acuerdo a las necesidades de los usuarios…\" (reconstruida: la grabación sólo conserva esos dos fragmentos)</td><td><b>Sí</b></td><td>\"esa es la que vale\"; \"esa es la única que vale\".</td></tr><tr><td>\"Crear un grupo global de dominio por cada necesidad\"</td><td>No</td><td>\"nada que ver.\"</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>\"Las políticas de cuentas que vos quieras... las tenés que poner en una unidad organizacional y aplicarles políticas, si querés que sean especiales; si no, usás la política del dominio, que es para todos los usuarios del dominio. Eso solo cubre al dominio.\" Y sobre el bosque: \"si esa afirmación tuviese 'crear las unidades organizacionales y asignarles las políticas diferentes a las unidades organizacionales', vos ahí metés las cuentas que se te cante en cada OU, ahí estaría bien. Pero así tal cual está, está mal expresado y está incompleto.\" Lección que vale para todo el examen: una opción que se acerca a la idea pero queda <b>incompleta o mal expresada</b> se marca como falsa. Los otros tres distractores son <b>ámbito o componente equivocado</b>: bosque, árbol y grupo global donde va una OU.</p></div><div class=\"agregado\"><b>Agregado: contradicción entre el profesor y lo técnico (políticas de cuenta por OU)</b><p><b>Para el examen:</b> políticas de bloqueo y de contraseña distintas por sector se resuelven con <b>unidades organizacionales con GPO distintas</b>, y lo que vale para todos va en la política del dominio. Así corrige el profesor.</p><p><b>Técnicamente:</b> las políticas de contraseña y de bloqueo de las cuentas del dominio sólo rigen cuando están en una GPO enlazada <b>al dominio</b>; en una GPO enlazada a una OU sólo afectan a las cuentas locales de los equipos de esa OU. La propia unidad lo insinúa: la Política por Defecto de Dominio \"es usada para definir las políticas de cuentas para todo el dominio\" (p18) y Kerberos \"Can only be applied at the domain level\" (p32). Para valores distintos por grupo de usuarios existen las <i>Fine-Grained Password Policies</i>, que no están en el material (y que, curiosamente, se asignan a usuarios o a grupos globales). Por eso el quiz de este módulo no evalúa este punto: practicá la idea \"políticas distintas por sector → OU\" con casos que no sean de cuentas.</p></div><h4>Consulta: a quién se aplica una GPO (cuentas, OU y grupos)</h4><p>Un alumno preguntó si a una GPO se le asignan grupos. Respuesta, condensada sin perder datos:</p><ul><li>\"a las políticas no se les asigna a los grupos, porque la política solo se le asigna o a una cuenta de computadora o a una cuenta de usuario.\" Ante la repregunta: \"No, grupos no. Tenés cuentas de computadora o cuentas de usuario.\"</li><li>Si querés que esas cuentas tengan una política específica, las ubicás <b>en una unidad organizacional</b>, y a la OU \"le enlazás... le linkeás las distintas GPO que hayas creado\".</li><li>No hay que hacer nada cuenta por cuenta: \"Tenés que agarrar y mover la cuenta de computadora y la cuenta de usuario a la unidad organizacional, nada más, una sola vez. Cuando vos la movés, o cuando la creás a la cuenta en la unidad organizacional, directamente por default heredan el permiso de ejecutar las políticas que están enlazadas.\"</li><li><b>Los grupos sirven para filtrar.</b> Al usuario \"lo podés poner dentro de grupos que no tengan permiso para ejecutar la política, y bueno, no la va a ejecutar\". Ejemplo del profesor: en la OU hay un pseudo-administrador al que no querés que la directiva le saque el comando ejecutar; aunque esté dentro de la OU, lo excluís y la directiva no se le ejecuta.</li><li><b>Sin OU:</b> \"si vos no quisieras tener unidades organizacionales para aplicar directivas porque considerás que con una sola directiva te basta, en ese caso deberías usar la directiva por default que viene a nivel dominio.\" Y para una única política entre los controladores de dominio, \"la directiva que viene por default para los controladores de dominio\".</li><li>Ante otra repregunta (que no se oye en la grabación) agregó que esa organización \"es un beneficio grandísimo cada vez que vos tenés que asignar permisos, privilegios: permisos NTFS o de carpeta compartida, y privilegios a todo nivel.\"</li></ul><div class=\"tbl\"><table><thead><tr><th>Lo que dijo</th><th>Dónde está en la unidad</th></tr></thead><tbody><tr><td>La GPO se enlaza a la OU; no a grupos</td><td>Enlaces (p15): sitios, dominios y OU sí; Usuarios, Grupos, Computadoras y Contenedor de Sistemas no</td></tr><tr><td>Las cuentas movidas o creadas en la OU heredan</td><td>Por defecto los usuarios autenticados tienen \"permitir\" en Aplicar Política de Grupos (p19)</td></tr><tr><td>Excluir con un grupo sin permiso</td><td>Filtros de seguridad (p19); el TP6 lo hace con \"Deny\" para IT_Users</td></tr><tr><td>Una sola directiva para todos / para los DC</td><td>GPO por defecto (p18)</td></tr></tbody></table></div><div class=\"agregado\"><b>Agregado: matiz de buena práctica (Default Domain Policy)</b><p><b>Para el examen:</b> sin OU, una sola directiva para todo el dominio va en la directiva por defecto del dominio, como dijo el profesor.</p><p><b>Técnicamente:</b> Microsoft recomienda dejar la Default Domain Policy para las políticas de cuentas y poner el resto de los settings en una GPO nueva enlazada al dominio; funciona igual, es una recomendación de orden, no una regla que la unidad tome.</p></div><h4>Consulta: varias GPO enlazadas a la misma OU</h4><p>Un alumno partió de la regla de que la última GPO que se aplica tiene mayor precedencia (la de la OU, por el orden local → sitio → dominio → OU de p17) y preguntó qué pasa si hay varias en la misma OU. Respuesta textual:</p><p>\"La precedencia que se define es: se va ejecutando la de mayor valor, mayor, mayor, hasta que queda la primera de ellas es la que tiene precedencia si hay varias. Si hay varias. Y si hay conflicto, vale la última que se ejecuta. Y si hay conflicto entre una configuración a nivel user y una configuración a nivel computer, gana la computer.\"</p><div class=\"tbl\"><table><thead><tr><th>Situación</th><th>Regla del profesor</th></tr></thead><tbody><tr><td>Varias GPO en la misma OU</td><td>Se ejecutan de la de mayor valor a la de menor; la <b>primera</b> de la lista, que es la última en ejecutarse, es la que tiene precedencia</td></tr><tr><td>Dos GPO configuran el mismo setting distinto</td><td>Vale la <b>última que se ejecuta</b></td></tr><tr><td>Choque entre configuración de user y de computer</td><td>Gana la de <b>computer</b></td></tr></tbody></table></div><div class=\"agregado\"><b>Agregado</b><p>El \"valor\" del que habla el profesor es el orden de vínculo (<i>Link Order</i>) que la consola Group Policy Management muestra en la pestaña Linked Group Policy Objects de cada OU: la de número 1 se procesa última y por eso gana. El material no lo menciona. Las dos últimas reglas no se contradicen: \"gana la última que se ejecuta\" es para dos GPO que tocan el mismo setting; \"gana computer\" es la excepción para un choque entre la rama de equipo y la de usuario, aunque la de usuario se aplique después (en el login, p16). Microsoft documenta lo mismo: en general, ante un conflicto, prevalece la configuración de equipo.</p></div><h4>Consulta: qué se guarda en SYSVOL</h4><p>Respuesta textual: \"ahí en esa carpeta se almacenan elementos que no caben en la base de datos de Active Directory. Los elementos más comunes que se almacenan en SYSVOL son las directivas de grupo o Group Policy Objects, la parte de la directiva, y también se almacenan, por ejemplo, aplicaciones, archivos de ejecución por lotes que yo quiero que se disparen cuando por política inicia sesión un usuario A o un usuario B o un usuario C. Todo lo que es archivo de procesamiento por lotes más todo lo que es directiva de grupo se almacena en SYSVOL.\"</p><p>Cómo encaja: \"la parte de la directiva\" es el <b>Group Policy Template</b> (p7); el GPC, con las versiones, queda en la base de datos de AD. El almacén central de ADMX/ADML también vive en SYSVOL (p20), y los scripts de inicio de sesión son el \"Scripts (Logon/Logoff)\" que se ve en la captura de p5. Los DC \"hospedan la base de datos de Active Directory (ntds.dit) y el SYSVOL\" (M2 p22).</p><div class=\"agregado\"><b>Agregado: contradicción menor (aplicaciones en SYSVOL)</b><p><b>Para el examen:</b> SYSVOL guarda la parte de directiva de las GPO y los archivos de procesamiento por lotes que se disparan por política; si aparece \"aplicaciones\" en ese contexto, seguí al profesor.</p><p><b>Técnicamente:</b> los paquetes de instalación de software que se distribuyen por GPO se publican desde una carpeta compartida aparte, no desde SYSVOL, que se replica a todos los DC y no está pensada para archivos grandes. En SYSVOL quedan el GPT, los scripts y, si se crea, el almacén central.</p></div><h4>De la corrección del parcial: la OU como forma de entregar las GPO</h4><p>Corrigiendo la pregunta de Server Core, el profesor contó cómo una minera con infraestructura totalmente automatizada daba de alta una notebook: la máquina arrancaba con una imagen, el usuario iniciaba sesión con una clave que después cambiaba y un script de PowerShell hacía todo: permisos NTFS, grupo Escritorio Remoto, default gateway y \"te metía dentro de una unidad organizacional, te hacía heredar una GPO y listo.\" Es la misma idea de la consulta: no se le asigna la GPO a la cuenta, se ubica la cuenta en la OU y hereda lo enlazado.</p><h4>Cómo pregunta (aplicado a este módulo)</h4><ul><li><b>No dice cuántas son correctas.</b> \"Microsoft te dice 'cuál...' y te da... Pero no te dice cuántos, porque se supone que ahí es donde vos aplicás, digamos, el máximo de lo que sabés sobre ese punto.\" Las dos preguntas de GPO del parcial tenían una sola correcta, incluida la que decía \"componente o componentes\".</li><li><b>Casos concretos, no hipótesis:</b> \"la idea en este tipo de evaluaciones es no entrar a divagar, es presentar casos concretos donde uno, bueno, en base a lo que sabe y un poquito más de sentido común decir bueno, va por aquí o va para allá.\"</li><li><b>Nada fuera de clase:</b> \"todo lo que está preguntado acá, salvo excepciones que les pedí que estudien un poquito, es lo que yo me he cansado de decir en las clases\".</li><li><b>Incompleto = falso:</b> la opción del bosque se cayó por estar \"mal expresado\" e \"incompleto\", no por mencionar algo inexistente.</li></ul>"
  },
  {
   "id": "m6-s1",
   "titulo": "Directivas de Grupo: definición y tipos",
   "estrellas": 2,
   "pags": "p2–3",
   "html": "<p>Hace falta una sola herramienta central que fije el comportamiento del entorno de usuarios y equipos, en lugar de configurar cada máquina a mano.</p><h4>Objetivos de la unidad (p2)</h4><ul><li><b>Implementación de GPO:</b> crear y administrar GPO · entender el procesamiento de las GPO · implementar un almacenamiento centralizado para las plantillas administrativas.</li><li><b>Segurización de Servidores:</b> identificar los riesgos de seguridad de un servidor y los costos asociados a estos · aplicar un modelo de defensa para incrementar la seguridad · describir las mejores prácticas para mejorar la seguridad.</li></ul><div class=\"def\"><b>Directiva de Grupo (GPO)</b><p>Una Directiva de Grupo es un conjunto de Reglas que controlan el comportamiento del entorno de una cuenta de usuario y de una cuenta de computadora, proporcionando una poderosa herramienta de gestión centralizada para controlar lo que un usuario y su computadora pueden hacer o no hacer en un entorno de red. Una Directiva de Grupo está compuesta por configuraciones de objetos individuales (1), que se agrupan para formar una Directiva de Grupo (2).</p><span class=\"src\">M6 p3</span></div><p>Los números (1) y (2) de la definición son los dos componentes que desarrolla la sección siguiente: (1) el <b>Group Policy Setting</b> y (2) la <b>Group Policy</b>.</p><h4>Tipos de Directiva de Grupos (p3)</h4><div class=\"tbl\"><table><thead><tr><th>Tipo</th><th>Qué es (según la unidad)</th></tr></thead><tbody><tr><td><b>GPO Local</b></td><td>La que vive en el propio equipo (en Vista/2008 en adelante puede haber <b>múltiples GPO locales</b>, p6). No admite Preferencias (p9).</td></tr><tr><td><b>GPO de Dominio</b></td><td>Se guarda en el dominio en dos partes, GPC en AD y GPT en SYSVOL (p7), y se aplica enlazándola a sitios, dominios u OU (p15).</td></tr></tbody></table></div><p>Fijate en las dos palabras de la definición que se pueden mutar: controla <b>usuario y computadora</b> (las dos, no una sola) y es una gestión <b>centralizada</b>.</p><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Una afirmación que diga que la GPO \"controla el entorno de las cuentas de usuario, pero no el de las cuentas de computadora\" es falsa: la definición nombra las dos. También es falsa cualquier versión que la describa como configuración distribuida o local de cada equipo.</p></div>"
  },
  {
   "id": "m6-s2",
   "titulo": "Componentes de una GPO: setting y policy",
   "estrellas": 2,
   "pags": "p4–5",
   "html": "<p>Para poder administrar miles de ajustes hay que distinguir el ajuste individual del paquete que los agrupa y que es lo que se aplica.</p><div class=\"def\"><b>1. Group Policy Setting</b><p>Define el cambio de configuración específica que se hará en el usuario o la computadora.</p><span class=\"src\">M6 p4</span></div><div class=\"def\"><b>2. Group Policy</b><p>Son un conjunto de group policy setting, que puede aplicarse a u[n] usuario o computadora.</p><span class=\"src\">M6 p5</span></div><h4>Lo que muestran las capturas</h4><ul><li><b>p4 — Local Group Policy Editor:</b> árbol <code>Local Computer Policy</code> → <code>Computer Configuration</code> → <code>Software Settings</code>, <code>Windows Settings</code>, <code>Administrative Templates</code> (Control Panel, Network, Printers, System, Windows Components…). Abierto el setting <i>\"Do not synchronize user Windows settings\"</i> (carpeta Setting Sync), con sus tres estados: <b>Not Configured / Enabled / Disabled</b>. Eso es <i>un</i> setting: un único cambio de configuración.</li><li><b>p5 — Group Policy Management Editor:</b> la GPO completa, con <code>Computer Configuration</code> y <code>User Configuration</code>, cada una con <code>Policies</code> y <code>Preferences</code>. Dentro de <code>User Configuration\\Policies</code>: <code>Software Settings</code>, <code>Windows Settings</code> (Scripts (Logon/Logoff), Security Settings, Folder Redirection, Policy-based QoS) y <code>Administrative Templates</code>.</li></ul><div class=\"tbl\"><table><thead><tr><th></th><th>Group Policy Setting</th><th>Group Policy</th></tr></thead><tbody><tr><td>Qué es</td><td>Un cambio de configuración específico</td><td>Un conjunto de settings</td></tr><tr><td>A quién</td><td>Usuario o computadora</td><td>Puede aplicarse a usuario o computadora</td></tr><tr><td>Ejemplo de la unidad</td><td>\"Do not synchronize user Windows settings\" (p4)</td><td>La GPO con sus ramas Computer/User Configuration (p5)</td></tr></tbody></table></div><p>Las dos ramas de la GPO (Computer Configuration y User Configuration) son las que después se aplican en momentos distintos: la de equipo en el arranque y la de usuario en el login (p16).</p><div class=\"agregado\"><b>Agregado</b><p>La diapositiva p5 dice \"a u usuario\": es un error de tipeo por \"a un usuario\".</p></div>"
  },
  {
   "id": "m6-s3",
   "titulo": "Múltiples GPO locales",
   "estrellas": 1,
   "pags": "p6",
   "html": "<p>En un equipo compartido (o fuera de dominio) a veces el administrador necesita restricciones distintas de las de un usuario común, y con una sola GPO local no alcanza.</p><ul><li>Las múltiples GPO locales están disponibles <b>a partir de Windows Vista y Windows Server 2008</b>.</li><li>Conservan la política para la <b>\"configuración de la computadora\"</b> para <b>todos</b> los usuarios que se logean en ella.</li><li>Tienen distintas capas para la <b>\"configuración de usuario\"</b>, que se aplican a <b>usuarios individuales y no a grupos</b>.</li><li>Las <b>tres</b> capas de \"configuración de usuarios\" son: <b>Administradores</b>, <b>No administradores</b> y <b>Usuario específico</b>.</li></ul><div class=\"tbl\"><table><thead><tr><th>Parte de la GPO local</th><th>¿Una o varias?</th><th>A quién</th></tr></thead><tbody><tr><td>Configuración de la computadora</td><td>Una sola, común</td><td>Todos los usuarios que inician sesión en el equipo</td></tr><tr><td>Configuración de usuario</td><td>Tres capas</td><td>Administradores / No administradores / Usuario específico (individuos, no grupos)</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Las mutaciones obvias: cambiar la cantidad de capas (\"cuatro capas: …, Invitados, …\"), decir que las capas se aplican \"a grupos y no a usuarios individuales\" (es al revés) o correr la versión (\"a partir de Windows Server 2012\").</p></div>"
  },
  {
   "id": "m6-s4",
   "titulo": "GPO de dominio: GPC y GPT",
   "estrellas": 2,
   "pags": "p7",
   "html": "<p>Una GPO de dominio tiene que estar disponible en todos los controladores de dominio y los clientes tienen que poder saber si cambió. Por eso se guarda en dos lugares con funciones distintas.</p><ul><li>Contiene el conjunto de group policy settings.</li><li>Almacena el contenido en <b>2 ubicaciones</b>:</li></ul><div class=\"tbl\"><table><thead><tr><th>Parte</th><th>Dónde se almacena</th><th>Qué hace</th></tr></thead><tbody><tr><td><b>Group Policy Container (GPC)</b></td><td>En la <b>base de datos de Active Directory</b></td><td>Provee <b>información de versiones</b> que son consultadas por los clientes</td></tr><tr><td><b>Group Policy Template (GPT)</b></td><td>En la <b>carpeta compartida SYSVOL</b>, en los controladores de dominio</td><td>Entrega a los clientes <b>todos los group policy settings</b></td></tr></tbody></table></div><p>Regla para no cruzarlos: <b>C</b>ontainer = va en el <b>directorio</b> (AD) y dice <i>qué versión</i> hay; <b>T</b>emplate = son los <b>archivos</b> (SYSVOL) con <i>el contenido</i>. Esto encaja con M2 p22: los controladores de dominio \"hospedan la base de datos de Active Directory (ntds.dit) y el SYSVOL\".</p><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>La mutación más probable es intercambiar ubicación o función: \"el GPT se almacena en la base de datos de AD\", \"el GPC se guarda en SYSVOL\", \"el GPC entrega los settings\", \"el GPT provee la información de versiones\". Todas falsas. Otra: inventar que el GPT está en el SYSVOL de un único DC; la diapositiva dice \"en los controladores de dominio\".</p></div>"
  },
  {
   "id": "m6-s5",
   "titulo": "Tipos de GPO de dominio (esquema por niveles)",
   "estrellas": 2,
   "pags": "p8",
   "html": "<p>Hace falta ver en qué niveles de la infraestructura se pueden colgar GPO, porque de eso dependen a quién alcanzan y en qué orden se aplican.</p><h4>Transcripción del esquema (p8, sólo imagen)</h4><p>Un diagrama vertical unido por una línea descendente, con cada nivel asociado por línea punteada a su(s) GPO:</p><ol><li><b>\"Grupo Local\"</b> (ícono de usuarios con un globo) — <b>GPO1</b></li><li><b>Site</b> — <b>GPO2</b></li><li><b>Dominio</b> (triángulo) — <b>GPO3</b> y <b>GPO4</b></li><li><b>OU</b> — <b>GPO5</b>; debajo cuelgan dos <b>OU</b> hijas (sin GPO dibujada)</li></ol><p>Lo que se lee del esquema: una GPO puede asociarse a un <b>sitio</b>, a un <b>dominio</b> o a una <b>OU</b>; un mismo nivel puede tener <b>más de una GPO</b> (el dominio tiene dos); y las OU pueden contener otras OU. El mismo dibujo, con flechas, es el de \"Orden de Procesamiento\" (p17).</p><div class=\"agregado\"><b>Agregado</b><p>El rótulo \"Grupo Local\" del primer nivel corresponde a la <b>GPO local</b> del equipo: en el diagrama equivalente de p17 ese mismo nivel se llama \"Local Group Policy Object\". No tiene relación con los grupos de ámbito local de dominio de M3.</p></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Una afirmación del tipo \"cada contenedor admite una sola GPO\" es falsa: el propio esquema muestra GPO3 y GPO4 en el dominio. También es falsa la que ponga al sitio por debajo del dominio.</p></div>"
  },
  {
   "id": "m6-s6",
   "titulo": "Preferencias en GPO",
   "estrellas": 2,
   "pags": "p9–10",
   "html": "<p>Las configuraciones estándar de una GPO no cubren todo (por ejemplo, mapear una impresora o una unidad). Las Preferencias amplían lo configurable, a cambio de no ser forzadas.</p><h4>La configuración de Preferencias dentro de una GPO permite (p9)</h4><ul><li>Configurar, desplegar y administrar configuraciones de computadoras y usuarios clientes, <b>que no están disponibles en las configuraciones estándar</b> de una GPO.</li></ul><h4>Las Preferencias se aplican</h4><ul><li><b>Por única vez, o en intervalos de refresco configurables.</b></li><li>Están destinadas a <b>computadoras o a usuarios</b>.</li></ul><h4>Características</h4><ul><li>Aumentan el rango de opciones configurables para la GPO.</li><li>Se aplican en los clientes, pero <b>estos la pueden revertir (not enforced)</b>.</li><li>Las configuraciones <b>no son removidas</b> de los clientes cuando la GPO ya no se aplica más.</li><li><b>No pueden ser usadas en GPO locales.</b></li></ul><h4>Transcripción de la captura (p10, sólo imagen)</h4><p>\"Editor de administración de directivas de grupo\", GPO <i>\"Directiva GPP-U-Mapear Impres[oras]\"</i>. Árbol: <code>Configuración del equipo</code> → Directivas / Preferencias; <code>Configuración de usuario</code> → Directivas / <b>Preferencias</b> → Configuración de Wi[ndows] y Configuración del Pa[nel de control], que contiene: Orígenes de dato[s], Dispositivos, Opciones de carp[eta], Configuración de…, Usuarios y grupo[s locales], Opciones de red, Opciones de ene[rgía], <b>Impresoras</b>, Configuración re[gional], Tareas programa[das], Menú Inicio. En <b>Impresoras</b> hay una entrada: Nombre <i>Impresora IT</i>, Orden <i>1</i>, Acción <i>Actualizar</i>, Ruta de acceso <code>\\\\DC02\\Impresora IT</code>, Predeterminado <i>Sí</i>.</p><div class=\"tbl\"><table><thead><tr><th></th><th>Configuración estándar (Directivas)</th><th>Preferencias</th></tr></thead><tbody><tr><td>Rango de opciones</td><td>Las estándar de la GPO</td><td>Amplían el rango (lo que no está en las estándar)</td></tr><tr><td>¿El cliente puede revertirla?</td><td>—</td><td>Sí (not enforced)</td></tr><tr><td>Cuando la GPO deja de aplicarse</td><td>—</td><td>La configuración <b>queda</b> en el cliente</td></tr><tr><td>Frecuencia</td><td>Según la actualización de GPO (p16)</td><td>Por única vez o en intervalos de refresco configurables</td></tr><tr><td>¿En GPO local?</td><td>Sí</td><td><b>No</b></td></tr></tbody></table></div><div class=\"agregado\"><b>Agregado</b><p>La unidad describe sólo las Preferencias. La comparación con las Directivas en las filas marcadas \"—\" no está en el material, por eso quedó vacía. Los nombres completos entre corchetes de la captura p10 están cortados en la imagen y los completé leyendo el resto de la palabra.</p></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Las cuatro características se prestan a la inversión de polaridad: \"los clientes no pueden revertirlas\", \"se remueven cuando la GPO deja de aplicarse\", \"pueden usarse en GPO locales\", \"sólo se aplican por única vez\". Las cuatro son falsas.</p></div>"
  },
  {
   "id": "m6-s7",
   "titulo": "Starter GPO (plantillas para crear GPO)",
   "estrellas": 2,
   "pags": "p11–12",
   "html": "<p>Si varias GPO arrancan con la misma base de ajustes, conviene armar esa base una vez y reutilizarla, incluso en otro dominio.</p><div class=\"def\"><b>Plantilla de Inicio (Starter GPO)</b><p>Permite configurar distintos opciones dentro de la plantilla, la cual puede luego ser usada como base, para una nueva GPO.</p><span class=\"src\">M6 p11</span></div><ul><li>Las plantillas pueden ser <b>exportadas a archivos .CAB</b>.</li><li>Las plantillas pueden ser <b>importadas de otros dominios</b> del Active Directory.</li><li>Para importar o exportar: ir al <b>contenedor Starter GPO</b> y a la derecha elegir <b>\"Load Cabinet\"</b> o <b>\"Save Cabinet\"</b>.</li></ul><h4>Transcripción de la captura (p12, sólo imagen)</h4><p>Consola <b>Group Policy Management</b>: <code>Forest: PRLAB.com</code> → <code>Domains</code> → <code>PRLAB.com</code>, con Default Domain Policy, BranchOffices, Domain Controllers, Group Policy Objects, WMI Filters y <b>Starter GPOs</b>; más abajo Sites, Group Policy Modeling y Group Policy Results. Panel \"Starter GPOs in PRLAB.com\" (pestañas Contents y Delegation), todas de tipo <i>System</i>: Group Policy Remote Update Firewall Ports, Group Policy Reporting Firewall Ports, Windows Vista EC Computer / EC User / SSLF Computer / SSLF User, Windows XP SP2 EC Computer / EC User / SSLF Computer / SSLF User. Abajo, los botones <b>Load Cabinet...</b> y <b>Save as Cabinet...</b>.</p><h4>Cómo se usa en el TP6</h4><p>En la GPMC: Domains → NOAXX.com → Starter GPO, crear la starter GPO \"Internet Explorer Restrictions\", editarla, y después <b>\"New GPO from starter GPO\"</b>. La GPO nueva <b>no queda aplicada sola</b>: el paso siguiente es enlazarla al dominio con \"Link an existing GPO\".</p><div class=\"agregado\"><b>Agregado</b><p>La diapositiva p11 dice \"Save Cabinet\" y el botón de la captura p12 dice \"Save as Cabinet...\": es la misma acción. Para el examen, cualquiera de las dos es la de la cátedra.</p></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Mezcla de atributos: \"se exportan como archivos .ADMX\" (eso es del almacén central) o \"sólo pueden usarse en el dominio en que se crearon\" (la diapositiva dice que se importan de otros dominios). Las dos son falsas.</p></div>"
  },
  {
   "id": "m6-s8",
   "titulo": "Delegar la administración de las GPO",
   "estrellas": 1,
   "pags": "p13–14",
   "html": "<p>En una empresa grande un solo administrador no puede crear, editar y enlazar todas las GPO; la delegación le permite repartir esa carga.</p><p>\"La delegación de tareas le permite al administrador dividir la carga de trabajo a lo largo de la empresa.\" Las tareas que pueden delegarse son <b>seis</b>:</p><ol><li>Creación de GPO.</li><li>Edición de GPO.</li><li>Administración de enlaces de GPO a <b>sitios, dominios y unidades organizacionales</b>.</li><li>Análisis del modelado de GPO para <b>dominios y unidades organizacionales</b>.</li><li>Lectura de datos del resultado de aplicación de las políticas en <b>un dominio o en una unidad organizacional</b>.</li><li>Creación de <b>filtros WMI</b> sobre un dominio.</li></ol><h4>Transcripción de la captura (p14, sólo imagen)</h4><p>Consola Group Policy Management, <code>Forest: lab.lan</code> → Domains → lab.lan → <b>OU1</b>, pestaña <b>Delegation</b> (las otras son Linked Group Policy Objects y Group Policy Inheritance). \"The following groups and users have the selected permission for this OU.\" Permiso seleccionado: <b>Link GPOs</b>.</p><div class=\"tbl\"><table><thead><tr><th>Name</th><th>Applies To</th><th>Setting</th><th>Inherited</th></tr></thead><tbody><tr><td>Administrators</td><td>This container and all child containers</td><td>Allow</td><td>Yes</td></tr><tr><td>Domain Admins (LAB\\Domain…)</td><td>This container only</td><td>Allow</td><td>No</td></tr><tr><td>Enterprise Admins (LAB\\Enterp…)</td><td>This container and all child containers</td><td>Allow</td><td>Yes</td></tr><tr><td>SYSTEM</td><td>This container only</td><td>Allow</td><td>No</td></tr></tbody></table></div><p>Botones: Add..., Remove, Properties y Advanced.... Es decir, delegar el enlace de GPO en una OU es agregar un grupo o usuario con el permiso \"Link GPOs\" en esa pestaña. Se conecta con la delegación de administración de M3 (ACE/DACL): es el mismo mecanismo aplicado a las tareas de GPO.</p><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Cambio de ámbito: \"el modelado de GPO sólo puede delegarse para sitios\" o \"la lectura de resultados sólo a nivel de bosque\" son falsas; la lista dice dominios y unidades organizacionales. Ojo que la administración de <b>enlaces</b> sí incluye sitios.</p></div>"
  },
  {
   "id": "m6-s9",
   "titulo": "Enlaces de una GPO",
   "estrellas": 2,
   "pags": "p15",
   "html": "<p>Una GPO creada no hace nada por sí sola: el enlace es lo que dice a qué usuarios y computadoras alcanza. Por eso hay que saber qué pasa al deshabilitarlo o borrarlo y dónde se puede enlazar.</p><ul><li>Para que las directivas se apliquen en usuarios y computadoras, <b>la GPO debe estar enlazada al contenedor correspondiente</b>.</li><li>Si se <b>deshabilita</b> un enlace, <b>se remueven las configuraciones</b> sobre ese contenedor.</li><li>Si se <b>borra</b> un enlace, <b>no se borra la GPO</b>.</li><li>Las GPO pueden ser enlazadas a <b>sitios, dominios y unidades organizacionales</b>.</li><li>Las GPO <b>no pueden</b> ser enlazadas a los siguientes contenedores: <b>Usuarios, Grupos, Computadoras, Contenedor de Sistemas</b>.</li></ul><div class=\"tbl\"><table><thead><tr><th>Se puede enlazar (3)</th><th>No se puede enlazar (4)</th></tr></thead><tbody><tr><td>Sitios</td><td>Usuarios (Users)</td></tr><tr><td>Dominios</td><td>Grupos</td></tr><tr><td>Unidades organizacionales</td><td>Computadoras (Computers)</td></tr><tr><td></td><td>Contenedor de Sistemas</td></tr></tbody></table></div><p>Por qué importa con lo de M2 y M3: las OU se crean, entre otras cosas, para <b>aplicar políticas de grupo</b> (M2 p19), y el contenedor por defecto de las cuentas de computadora <b>no es una OU</b> (M3 p16). Por eso conviene crear OU para computadoras y servidores (y redirigir el contenedor por defecto con <code>redircmp.exe</code>, M3 p16): sobre el contenedor Computers no se puede enlazar una GPO.</p><div class=\"ej\"><b>Ejemplo</b><p>En el TP6 se crea la GPO desde una starter GPO y después se hace clic derecho sobre el dominio NOAXX.com → \"Link an existing GPO\". Hasta ese paso, la GPO existe pero no se aplica a nadie.</p></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Las dos mutaciones que pidió la consigna: \"si se borra un enlace, se borra la GPO\" (falsa: la GPO sigue existiendo) y \"las GPO pueden enlazarse al contenedor Users\" (falsa: Users está en la lista de los que no). Otra variante: \"pueden enlazarse a dominios y OU, pero no a sitios\" (falsa por la mitad final).</p></div>"
  },
  {
   "id": "m6-s10",
   "titulo": "Orden de aplicación y actualización de las GPO",
   "estrellas": 2,
   "pags": "p16",
   "html": "<p>Después de cambiar una GPO hay que saber cuándo la va a recibir cada equipo y cada usuario, y cómo forzarlo si no se puede esperar.</p><p>Cuando se aplica una GPO se debe recordar que:</p><div class=\"tbl\"><table><thead><tr><th>Qué</th><th>Cuándo</th></tr></thead><tbody><tr><td>Configuraciones de la <b>PC</b></td><td>En el <b>arranque</b></td></tr><tr><td>Configuraciones de los <b>usuarios</b></td><td>En el <b>login</b></td></tr><tr><td>Las GPO en general</td><td>Se actualizan en <b>intervalos configurables</b></td></tr><tr><td>Configuraciones de <b>seguridad</b></td><td>Se actualizan cada <b>16 horas</b></td></tr></tbody></table></div><h4>Actualización manual</h4><ul><li>Usando el comando <code>gpupdate</code>.</li><li>Usando el cmdlet de Windows PowerShell <code>Invoke-Gpupdate</code>.</li></ul><pre class=\"cmd\">gpupdate\nInvoke-Gpupdate</pre><p><b>A partir de Windows 2012</b> se pueden actualizar en forma <b>remota</b> las GPO.</p><p>En el TP6 se usa la forma <code>gpupdate /force</code> después de modificar la Default Domain Policy, en el DC y en el cliente.</p><div class=\"agregado\"><b>Agregado</b><p>La captura de Starter GPO (p12) muestra una starter GPO de sistema llamada \"Group Policy Remote Update Firewall Ports\": tiene que ver con esta actualización remota, aunque la unidad no explica la relación.</p></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>El número es el blanco: \"cada 8 horas\" o \"cada 24 horas\" en lugar de 16. También se presta al cruce de momentos (\"las del usuario se aplican en el arranque\") y al cambio de versión (\"recién a partir de Windows Server 2016 se actualizan en forma remota\").</p></div>"
  },
  {
   "id": "m6-s11",
   "titulo": "Orden de procesamiento de las GPO",
   "estrellas": 2,
   "pags": "p17",
   "html": "<p>Un mismo equipo o usuario puede recibir GPO de varios niveles a la vez: la local, la del sitio, la del dominio y las de las OU. Hace falta un orden fijo para saber cuál se procesa primero.</p><h4>Transcripción de la diapositiva (p17, sólo imagen)</h4><p>Diagrama titulado <i>\"Orden de procesamiento de las Políticas\"</i>, con flechas rojas curvas que bajan de un nivel al siguiente:</p><ol><li><b>Local Group Policy Object</b> — GPO1</li><li><b>Site</b> — GPO2</li><li><b>Domain</b> — GPO3 y GPO4</li><li><b>OU</b> — GPO5</li><li>y de ahí una flecha a las <b>OU</b> hijas</li></ol><p>El orden es <b>Local → Sitio → Dominio → OU</b>, y dentro de las OU, <b>de la OU padre a la OU hija</b>. Es el mismo esquema de \"Tipos de GPO de dominio\" (p8), ahora con flechas que marcan la secuencia.</p><div class=\"tbl\"><table><thead><tr><th>Paso</th><th>Nivel</th><th>GPO del esquema</th></tr></thead><tbody><tr><td>1</td><td>Local Group Policy Object</td><td>GPO1</td></tr><tr><td>2</td><td>Site</td><td>GPO2</td></tr><tr><td>3</td><td>Domain</td><td>GPO3, GPO4</td></tr><tr><td>4</td><td>OU (y luego OU hijas)</td><td>GPO5</td></tr></tbody></table></div><div class=\"ej\"><b>Ejemplo</b><p>Un usuario de la OU Ventas, en el dominio NOAXX.com, en el sitio de Tucumán: primero se procesa la GPO local de su PC, después la del sitio Tucumán, después las enlazadas a NOAXX.com y por último la de la OU Ventas.</p></div><div class=\"agregado\"><b>Agregado</b><p>Lo que sigue no está en la diapositiva: se lo suele resumir con la sigla <b>LSDOU</b> (Local, Site, Domain, OU), y cuando dos GPO configuran el mismo setting de forma distinta prevalece la que se procesa <b>después</b>, o sea la más cercana al objeto (la de la OU sobre la del dominio). La diapositiva sólo da el orden.</p></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>La afirmación invertida (\"primero la OU, después el dominio, el sitio y la local\") y las de un nivel fuera de lugar (\"el sitio se procesa después del dominio\", \"la local se procesa al final\") son falsas. También es falsa la que diga que las GPO del sitio no se procesan cuando el objeto está en una OU: se procesan todos los niveles, en orden.</p></div>"
  },
  {
   "id": "m6-s12",
   "titulo": "GPO por defecto",
   "estrellas": 2,
   "pags": "p18",
   "html": "<p>Al crear un dominio ya hay dos políticas que fijan lo mínimo indispensable: las reglas de cuentas de todo el dominio y lo que se permite sobre los controladores de dominio.</p><p>Existen <b>dos</b> GPO por defecto:</p><div class=\"tbl\"><table><thead><tr><th>GPO por defecto</th><th>Para qué se usa</th></tr></thead><tbody><tr><td><b>Política por Defecto de Dominio</b></td><td>Definir las <b>políticas de cuentas para todo el dominio</b>: 1. Contraseñas · 2. Bloqueos de Cuentas · 3. Protocolo Kerberos</td></tr><tr><td><b>Política por Defecto de Controladores de Dominio</b></td><td>Definir <b>políticas de auditoría</b> sobre los controladores de dominio · definir <b>derechos o privilegios de usuarios</b> sobre los controladores de dominio</td></tr></tbody></table></div><p>La primera aparece en las capturas de la GPMC (p12 y p14) como <b>Default Domain Policy</b>, colgada directamente del dominio. Las tres políticas de cuentas son exactamente las tres filas de la tabla de \"Política de Cuentas\" (p32): Password, Account lockout y Kerberos. En el TP6, la auditoría de inicios de sesión se configura editando la Default Domain Policy (Computer Configuration\\Policies\\Windows Settings\\Security Settings\\Local Policies\\Audit Policy).</p><div class=\"agregado\"><b>Agregado</b><p>El nombre en inglés de la segunda, <b>Default Domain Controllers Policy</b>, no aparece en el material (las capturas sólo muestran la OU \"Domain Controllers\"). La diapositiva escribe \"Contoladores\": es \"Controladores\".</p></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Lo esperable es cruzar las funciones: \"la Política por Defecto de Dominio define la auditoría de los DC\" (falsa, eso es de la de Controladores), \"la de dominio define contraseñas pero no Kerberos\" (falsa, son las tres) o cambiar el conteo (\"existen tres GPO por defecto\").</p></div>"
  },
  {
   "id": "m6-s13",
   "titulo": "Filtros de seguridad en las GPO",
   "estrellas": 2,
   "pags": "p19",
   "html": "<p>El enlace alcanza a todo un contenedor, pero a veces la GPO debe aplicarse sólo a algunos usuarios de ese contenedor (o excluir a otros). Para eso se usan los permisos de la GPO.</p><p>Se puede administrar la aplicación de las políticas a través de:</p><h4>Permisos de las GPO</h4><ul><li>Las GPO tienen una <b>Access Control List</b>.</li><li>Por defecto, los <b>usuarios autenticados</b> tienen configurado <b>\"permitir\"</b> la opción <b>Aplicar Política de Grupos</b>.</li></ul><h4>Seleccionar sólo determinados usuarios</h4><ol><li><b>Remover</b> los usuarios autenticados de la ACL.</li><li><b>Agregar un determinado grupo global o universal</b> a la ACL y otorgarle el permiso \"permitir\" a la opción Aplicar Política de Grupos.</li></ol><p>Los \"usuarios autenticados\" son el grupo de identidad especial <b>Authenticated users</b> de M3 p15. Los ámbitos que nombra la diapositiva son <b>global o universal</b>, los de M3.</p><h4>Cómo lo hace el TP6 (excluir en vez de seleccionar)</h4><p>En la GPO, sección \"Security Filtering\" → ADD → grupo de seguridad <code>IT_Users</code>; luego pestaña <b>Delegation</b> → botón <b>Advanced</b> y cambiar los permisos de \"Allow\" a <b>\"Deny\"</b> para IT_Users: \"esto impedirá que los miembros de dicho grupo apliquen esta política\".</p><div class=\"ej\"><b>Ejemplo</b><p>Una GPO que restringe Internet Explorer está enlazada al dominio, pero no debe afectar a IT. Opción de la diapositiva: sacar Authenticated users y agregar con \"permitir\" un grupo global con los demás usuarios. Opción del TP6: dejar Authenticated users y denegar a IT_Users.</p></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Mutaciones: \"por defecto sólo los Domain Admins tienen permitir\" (falsa: son los usuarios autenticados), \"se agrega un grupo local de dominio\" (falsa: global o universal) o \"basta con agregar el grupo, no hace falta sacar a los usuarios autenticados\" (falsa: si quedan, la GPO se sigue aplicando a todos).</p></div>"
  },
  {
   "id": "m6-s14",
   "titulo": "Almacén central y plantillas administrativas",
   "estrellas": 2,
   "pags": "p20–22",
   "html": "<p>Los settings de las plantillas administrativas se definen en archivos; si cada equipo que edita GPO usa sus propias copias, se generan diferencias. El almacén central deja un único juego de esas plantillas para todo el dominio.</p><h4>Qué es un almacén central (p20)</h4><ul><li>Es un <b>repositorio central de archivos ADMX y ADML</b>.</li><li>Está almacenado en <b>SYSVOL</b>.</li><li><b>Debe ser creado manualmente.</b></li><li>Es <b>detectado automáticamente</b> por los sistemas operativos Windows clientes y Windows Server.</li></ul><h4>Plantillas Administrativas (p21, sólo imagen)</h4><div class=\"def\"><b>Plantillas administrativas</b><p>Las plantillas administrativas determinan qué configuraciones aparecerán y cómo serán agrupadas en el editor de GPO.</p><span class=\"src\">M6 p21</span></div><p>El dibujo muestra un archivo <b>.admx</b> <b>+</b> un archivo <b>.adml</b> que alimentan la ventana del setting <i>\"Prevent access to registry editing tools Properties\"</i> (pestañas Setting / Explain / Comment; estados Not Configured / Enabled / Disabled; opción \"Disable regedit from running silently?\"; \"Supported on: At least Microsoft Windows 2000\"), y de ahí una flecha hacia el <b>Registry</b>.</p><h4>Cómo trabajan las Plantillas Administrativas (p22, sólo imagen)</h4><p>\"Las configuraciones de Políticas en las Plantillas Administrativas <b>producen cambios en el registro de la pc o el servidor</b>. Por ejemplo al configurar \"Prevent Access to Registry Editing Tools\", cuando se aplica la GPO, se cambia el valor en el registro de la clave: <code>\\HKLM \\Software\\Classess\\Regedit</code>\". Al lado, la ventana del setting con su ayuda: deshabilita el editor del registro Regedit.exe; si se habilita y el usuario intenta abrirlo, aparece un mensaje que explica que una política lo impide.</p><div class=\"tbl\"><table><thead><tr><th></th><th>Almacén central</th><th>Plantillas administrativas</th><th>Starter GPO</th></tr></thead><tbody><tr><td>Qué es</td><td>Repositorio de ADMX/ADML</td><td>Definen qué settings aparecen y cómo se agrupan</td><td>Base para crear GPO</td></tr><tr><td>Archivos</td><td>.ADMX y .ADML</td><td>.admx + .adml</td><td>.CAB (exportación)</td></tr><tr><td>Dónde</td><td>SYSVOL</td><td>En el almacén central (si existe)</td><td>Contenedor Starter GPO</td></tr><tr><td>Se crea</td><td>Manualmente</td><td>—</td><td>Desde la GPMC</td></tr></tbody></table></div><div class=\"agregado\"><b>Agregado</b><p>\"Classess\" en p22 es un error de tipeo por \"Classes\". La celda \"En el almacén central (si existe)\" es una deducción mía de p20 y p21, no una frase de la diapositiva.</p></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Las cuatro viñetas de p20 se prestan a la mutación: \"se crea automáticamente al promover el DC\" (falsa: manualmente), \"se guarda en la base de datos de AD\" (falsa: SYSVOL), \"contiene archivos .CAB\" (falsa: ADMX y ADML) y \"hay que configurar cada cliente para que lo use\" (falsa: lo detectan automáticamente).</p></div>"
  },
  {
   "id": "m6-s15",
   "titulo": "Segurización: riesgos y modelo de capas",
   "estrellas": 1,
   "pags": "p23–24",
   "html": "<p>Ninguna medida sola protege un servidor: si falla una, tiene que haber otra detrás. El modelo de capas ordena qué medida corresponde a cada nivel, desde la gente hasta los datos.</p><h4>Discusión (p23)</h4><p>La diapositiva sólo plantea la pregunta: <i>\"¿Cuáles son a su criterio los riesgos de seguridad que enfrentan las redes en la actualidad?\"</i>. No hay una lista de riesgos ni de costos asociados en el material; la respuesta que da la unidad es el modelo de la diapositiva siguiente.</p><h4>Un modelo de capas para mitigar los riesgos de seguridad (p24, sólo imagen)</h4><p>Capas concéntricas, de la más externa a la más interna, cada una con sus medidas:</p><div class=\"tbl\"><table><thead><tr><th>#</th><th>Capa</th><th>Medidas (textuales)</th></tr></thead><tbody><tr><td>1</td><td><b>Directivas, procedimientos y concienciación</b></td><td>Programas de aprendizaje para los usuarios</td></tr><tr><td>2</td><td><b>Seguridad física</b></td><td>Guardias de seguridad, bloqueos, dispositivos de seguimiento</td></tr><tr><td>3</td><td><b>Perímetro</b></td><td>Servidores de seguridad, sistemas de cuarentena en VPN</td></tr><tr><td>4</td><td><b>Red interna</b></td><td>Segmentos de red, IPSec, NIDS</td></tr><tr><td>5</td><td><b>Host</b></td><td>Refuerzo del sistema operativo, administración de revisiones, autenticación, HIDS</td></tr><tr><td>6</td><td><b>Aplicación</b></td><td>Refuerzo de las aplicaciones, antivirus</td></tr><tr><td>7</td><td><b>Datos</b></td><td>ACL, cifrado</td></tr></tbody></table></div><p>Son <b>siete capas</b>. Para no mezclarlas: <b>NIDS</b> (de red) va en Red interna; <b>HIDS</b> (de host) va en Host; el <b>antivirus</b> va en Aplicación; <b>ACL y cifrado</b> van en Datos. El resto de la unidad cae en estas capas: las plantillas de seguridad, la política de cuentas, UAC y el Windows Firewall (que es \"basado en host\") son medidas de la capa <b>Host</b>; las SRP, de Aplicación.</p><div class=\"agregado\"><b>Agregado</b><p>El \"sistemas de cuarentena en VPN\" de la capa Perímetro se vincula con NAP y VPN de M7. Las siglas NIDS/HIDS (sistemas de detección de intrusos de red / de host) no se desarrollan en el material. La ubicación de cada tema de la unidad en una capa es una lectura mía, no está en las diapositivas.</p></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Mutaciones de conteo (\"cinco capas\") y de cruce de medidas entre capas (\"el host se protege con segmentos de red e IPSec\", \"la aplicación con ACL y cifrado\").</p></div>"
  },
  {
   "id": "m6-s16",
   "titulo": "Mejores prácticas para incrementar la seguridad",
   "estrellas": 1,
   "pags": "p25",
   "html": "<p>Antes de cualquier herramienta, hay cuatro hábitos que cierran los agujeros más comunes de un servidor.</p><ol><li><b>Aplicar todos los parches de seguridad disponibles sin pérdidas de tiempo.</b></li><li><b>Seguir siempre el principio de otorgar el menor privilegio posible.</b></li><li><b>Restringir el inicio de sesión en la consola del servidor.</b></li><li><b>Restringir el acceso físico al servidor.</b></li></ol><div class=\"tbl\"><table><thead><tr><th>Práctica</th><th>Con qué se implementa en esta unidad</th></tr></thead><tbody><tr><td>Parches sin demora</td><td>Capa Host del modelo: \"administración de revisiones\" (p24)</td></tr><tr><td>Menor privilegio</td><td>Derechos de usuario (p27), UAC (p29), grupos restringidos (p31)</td></tr><tr><td>Restringir inicio de sesión en consola</td><td>Derecho de inicio de sesión \"Allow log on locally\" (p27)</td></tr><tr><td>Restringir acceso físico</td><td>Capa Seguridad física (p24)</td></tr></tbody></table></div><div class=\"agregado\"><b>Agregado</b><p>La columna derecha es una relación que armé yo con otras diapositivas de la unidad; la diapositiva p25 sólo da las cuatro prácticas.</p></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Cláusula compuesta: \"restringir el acceso físico, pero no el inicio de sesión en la consola\" (falsa por la segunda mitad); o un absoluto inventado sobre los parches (\"sólo los críticos\", \"después de un período de prueba\"): la diapositiva dice todos y sin pérdida de tiempo.</p></div>"
  },
  {
   "id": "m6-s17",
   "titulo": "Plantillas de seguridad",
   "estrellas": 1,
   "pags": "p26",
   "html": "<p>Configurar la seguridad de cada servidor a mano lleva a servidores distintos entre sí. Las plantillas de seguridad agrupan esos ajustes para aplicarlos igual en todos.</p><h4>Categorías de Plantillas de Seguridad (7)</h4><ol><li>Políticas de Cuenta</li><li>Políticas Local[es]</li><li>Registro de Eventos</li><li>Grupos Restringidos</li><li>Servicios de Sistema</li><li>Registro</li><li>Sistema de Archivos</li></ol><h4>Cómo son distribuidas las Plantillas de Seguridad (5)</h4><ol><li><code>Secedit.exe</code></li><li>Security Template Snap-in</li><li>Security Configuration Wizard</li><li>Group Policy</li><li>Security Compliance Manager</li></ol><div class=\"tbl\"><table><thead><tr><th>No confundir</th><th>Plantillas de seguridad (p26)</th><th>Plantillas administrativas (p21)</th></tr></thead><tbody><tr><td>Qué contienen</td><td>Ajustes de seguridad: cuentas, políticas locales, eventos, grupos restringidos, servicios, registro, sistema de archivos</td><td>Las definiciones de qué settings aparecen en el editor de GPO</td></tr><tr><td>Archivos</td><td>No los nombra la unidad</td><td>.admx + .adml</td></tr><tr><td>Distribución</td><td>Secedit.exe, Snap-in, SCW, Group Policy, SCM</td><td>Almacén central en SYSVOL</td></tr></tbody></table></div><p>Varias categorías tienen diapositiva propia más adelante: <b>Políticas de Cuenta</b> (p32), <b>Políticas Locales</b> (derechos de usuario p27, opciones de seguridad p28, auditoría p30) y <b>Grupos Restringidos</b> (p31).</p><div class=\"agregado\"><b>Agregado</b><p>La diapositiva escribe \"Políticas Local\"; es \"Políticas Locales\". Que derechos de usuario, opciones de seguridad y auditoría estén dentro de Políticas Locales surge de la ruta del TP6 (…\\Security Settings\\Local Policies\\Audit Policy) para la auditoría; para los otros dos es agregado.</p></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Mezcla con conceptos parecidos: poner \"Plantillas Administrativas\" o \"Preferencias\" entre las categorías, o \"gpupdate\" / \"Load Cabinet\" entre las formas de distribución. Todo falso.</p></div>"
  },
  {
   "id": "m6-s18",
   "titulo": "Derechos de usuario y opciones de seguridad",
   "estrellas": 1,
   "pags": "p27–28",
   "html": "<p>El menor privilegio se aplica en concreto decidiendo quién puede hacer qué en el servidor (derechos) y cómo se comporta el sistema frente al usuario (opciones de seguridad).</p><h4>Configurar Derechos de Seguridad (p27)</h4><p><b>Tipos de Derechos de Usuarios:</b> <b>Privilegios</b> y <b>Derechos de Inicio de Sesión</b>.</p><p><b>Ejemplos (textuales):</b> Add Workstation to domain · Allow log on locally · Back up files and directories · Change de System Time · Force shutdown form a remote computer · Shut down the systema.</p><div class=\"agregado\"><b>Agregado</b><p>Errores de tipeo de la diapositiva: \"Change de System Time\" → <i>Change the system time</i>; \"Force shutdown form a remote computer\" → <i>Force shutdown from a remote system</i>; \"Shut down the systema\" → <i>Shut down the system</i>.</p></div><h4>Configurar Opciones de Seguridad (p28)</h4><p><b>Qué se configura:</b> nombres de la cuenta de administrador e invitado · accesos a los dispositivos de CD y DVD · firma digital en los datos · formas de instalar drivers · interface de inicio de sesión · control de cuentas de usuario.</p><p><b>Ejemplos (textuales):</b> Prompt user to change password before expiration · Do no display last user name · Rename administrator account · Restrict CD Rom Access.</p><div class=\"agregado\"><b>Agregado</b><p>\"Do no display last user name\" es un error de tipeo por <i>Do not display last user name</i>.</p></div><div class=\"tbl\"><table><thead><tr><th></th><th>Derechos de usuario</th><th>Opciones de seguridad</th></tr></thead><tbody><tr><td>Qué definen</td><td>Qué puede hacer una cuenta en el equipo</td><td>Cómo se comporta el sistema (cuentas, dispositivos, inicio de sesión, UAC)</td></tr><tr><td>Tipos / áreas</td><td>Privilegios · Derechos de inicio de sesión</td><td>Nombres de cuentas · CD/DVD · firma digital · drivers · interfaz de inicio de sesión · UAC</td></tr><tr><td>Ejemplos</td><td>Allow log on locally, Back up files and directories, Add Workstation to domain</td><td>Rename administrator account, Restrict CD Rom Access, Do no display last user name</td></tr></tbody></table></div><p>En M3 ya aparece que una cuenta de usuario \"permite asignar privilegios en un servidor\": es este mismo mecanismo.</p><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Cambiar un ejemplo de lista: \"Rename administrator account es un derecho de usuario\" o \"Add Workstation to domain es una opción de seguridad\". Las dos son falsas.</p></div>"
  },
  {
   "id": "m6-s19",
   "titulo": "Control de Cuentas de Usuario (UAC)",
   "estrellas": 1,
   "pags": "p29",
   "html": "<p>Si los usuarios trabajan siempre como administradores, cualquier programa corre con todos los permisos. UAC permite trabajar sin privilegios y pedirlos sólo cuando hacen falta.</p><h4>Transcripción (p29, sólo imagen)</h4><div class=\"def\"><b>UAC</b><p>UAC es una característica del Sistema Operativo que solicita las credenciales de Administrador cuando la tarea a ejecutar así lo requiere. UAC le permite a los usuarios realizar tareas cotidianas sin necesidad de estar logeados como administrador.</p><span class=\"src\">M6 p29</span></div><p>La captura es el cuadro <b>User Account Control</b>: \"Do you want to allow the following program to make changes to this computer?\". Program name: <i>Windows Command Processor</i>; Verified publisher: <i>Microsoft Windows</i>; File origin: <i>Hard drive on this computer</i>; Program location: <code>C:\\Windows\\system32\\cmd.exe</code>. \"To continue, type an administrator password, and then click Yes.\", con campos User name y Password, Domain: ADATUM, botones Yes / No.</p><p>Dos ideas para retener: UAC es del <b>sistema operativo</b> (no del firewall ni de AD), y pide credenciales <b>sólo cuando la tarea lo requiere</b>, no en cada inicio de sesión. Se configura entre las opciones de seguridad (p28: \"Control de cuentas de usuario\").</p><div class=\"ej\"><b>Ejemplo</b><p>Un usuario estándar abre <code>cmd.exe</code> como administrador: UAC muestra el cuadro de la captura y no deja seguir hasta que alguien escribe credenciales de administrador. Para leer el correo o usar el navegador no le pide nada.</p></div>"
  },
  {
   "id": "m6-s20",
   "titulo": "Estrategias de auditoría",
   "estrellas": 1,
   "pags": "p30",
   "html": "<p>Sin registro de quién intentó qué, un ataque o un mal uso pasa desapercibido. La auditoría deja esos eventos en el log de seguridad.</p><p>Para configurar la Auditoría que registrará los eventos en el <b>log de seguridad</b> se debe:</p><ul><li>Configurar los <b>tipos de objetos a auditar</b> junto a los <b>tipos de auditoría (exitosa o fallida)</b>.</li><li>En algunos casos se deben hacer <b>configuraciones extras</b>; por ejemplo, cuando se quiere configurar el <b>acceso a objetos</b>, hay que hacerlo <b>en cada uno de los objetos a auditar</b> (por ejemplo la carpeta usuarios).</li></ul><h4>Cómo lo hace el TP6</h4><ol><li>Editar la <b>Default Domain Policy</b> → <code>Computer Configuration\\Policies\\Windows Settings\\Security Settings\\Local Policies\\Audit Policy</code>.</li><li>Habilitar <b>\"Audit account logon events\"</b> para éxito y para fracaso; actualizar con <code>gpupdate /force</code>.</li><li>En el DC: Event Viewer → Windows Logs → <b>Security</b>. Contraseña incorrecta: <b>Event ID 4771</b> (Kerberos pre-authentication failed). Inicio correcto: <b>Event ID 4624</b> (An account was successfully logged on).</li></ol><p>La Política por Defecto de Controladores de Dominio es la que la unidad asocia a la auditoría sobre los DC (p18); el TP6 lo hace en la Default Domain Policy.</p><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Dos mutaciones naturales: \"los eventos se registran en el log de sistema / de aplicación\" (falsa: log de seguridad) y \"para el acceso a objetos alcanza con la GPO\" (falsa: hay que configurar cada objeto).</p></div>"
  },
  {
   "id": "m6-s21",
   "titulo": "Restricción de miembros en los grupos",
   "estrellas": 1,
   "pags": "p31",
   "html": "<p>Si alguien agrega una cuenta a Administradores (local o del dominio), tiene todo el control. Con GPO se puede fijar quién es miembro de un grupo para que esos cambios no se sostengan.</p><p>A través de las GPO se puede controlar a los miembros de un grupo:</p><div class=\"tbl\"><table><thead><tr><th>Grupo a controlar</th><th>Dónde se aplica la GPO</th></tr></thead><tbody><tr><td>Cualquier grupo sobre la <b>computadora local</b></td><td>En la <b>Unidad Organizacional que contiene la cuenta de computadora</b></td></tr><tr><td>Cualquier grupo en <b>AD DS</b></td><td>En la <b>Unidad Organizacional de los Controladores de Dominio</b></td></tr></tbody></table></div><p>Esta es la categoría \"Grupos Restringidos\" de las plantillas de seguridad (p26). Se conecta con la regla de enlaces (p15): como la GPO no puede enlazarse al contenedor Computers ni al de Users, para un grupo local hay que ubicar la computadora en una OU; y para un grupo de AD DS se usa la OU Domain Controllers, porque la GPO tiene que aplicarse en los equipos que guardan el directorio.</p><div class=\"agregado\"><b>Agregado</b><p>La explicación de por qué se usa la OU de los Controladores de Dominio para los grupos de AD DS es mía; la diapositiva sólo da la regla.</p></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Cambio de ámbito: \"para un grupo de AD DS se aplica la GPO al contenedor Users\" o \"para un grupo local, al contenedor Computers\". Las dos son falsas por la regla de enlaces.</p></div>"
  },
  {
   "id": "m6-s22",
   "titulo": "Política de cuentas",
   "estrellas": 1,
   "pags": "p32",
   "html": "<p>Las contraseñas débiles o sin límite de intentos caen ante un diccionario o fuerza bruta. La política de cuentas fija complejidad, vida útil y bloqueo.</p><h4>Transcripción (p32, sólo imagen)</h4><p>\"Las Políticas de Cuentas mitigan el intento de robo de contraseñas utilizando diccionarios o herramientas de fuerza bruta.\"</p><div class=\"tbl\"><table><thead><tr><th>Policies</th><th>Default settings</th></tr></thead><tbody><tr><td><b>Password</b></td><td>Controls complexity and lifetime of passwords · Max password age: <b>42 days</b> · Min password age: <b>1 day</b> · Min password length: <b>7 characters</b> · Complex Password: <b>enabled</b> · Store password using reversible encryption: <b>disabled</b></td></tr><tr><td><b>Account lockout</b></td><td>Controls how many incorrect attempts can be made · Lockout duration: <b>not defined</b> · Lockout threshold: <b>0 invalid logon attempts</b> · Reset account lockout after: <b>not defined</b></td></tr><tr><td><b>Kerberos</b></td><td>Subset of the attributes of domain security policy · <b>Can only be applied at the domain level</b></td></tr></tbody></table></div><p>Las tres filas son las tres políticas de cuentas de la <b>Política por Defecto de Dominio</b> (p18: contraseñas, bloqueos de cuentas, protocolo Kerberos). Un umbral de bloqueo de 0 intentos significa que, por defecto, la cuenta nunca se bloquea: por eso las otras dos opciones de bloqueo quedan \"not defined\".</p><div class=\"agregado\"><b>Agregado</b><p>La lectura del umbral 0 (\"nunca se bloquea\") no está escrita en la diapositiva; se deduce de que las opciones de duración y reinicio quedan sin definir.</p></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Los números son el blanco: 42 / 1 / 7 / 0. Cualquier otro valor (30 días, 0 días mínimo, 8 caracteres, 5 intentos) es falso, igual que \"reversible encryption: enabled\" o que Kerberos se pueda aplicar a una OU.</p></div>"
  },
  {
   "id": "m6-s23",
   "titulo": "Políticas de Restricción de Software (SRP)",
   "estrellas": 1,
   "pags": "p33",
   "html": "<p>Si el usuario puede ejecutar cualquier programa, cualquier ejecutable que baje o traiga en un pendrive corre en la red. Las SRP definen qué aplicaciones se ejecutan.</p><div class=\"def\"><b>SRP</b><p>Las Políticas de Restricción de Sofware (SRP's) permite a los administradores definir qué aplicaciones se van a ejecutar en la estación de trabajo cliente.</p><span class=\"src\">M6 p33</span></div><p>Las SRP se pueden basar en (<b>cuatro</b> criterios):</p><ol><li><b>Hash</b></li><li><b>Certificados</b></li><li><b>Camino del Archivo de Ejecución</b></li><li><b>Zona</b></li></ol><p>Las SRP <b>son aplicadas a través de políticas de grupo</b>.</p><div class=\"agregado\"><b>Agregado</b><p>\"Sofware\" es un error de tipeo por \"Software\".</p></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Un conteo cambiado o un criterio que falta (\"hash y certificados, pero no zona\") y un cruce de herramienta (\"se aplican desde el Windows Firewall\"): las SRP se aplican con GPO.</p></div>"
  },
  {
   "id": "m6-s24",
   "titulo": "Windows Firewall con seguridad avanzada y perfiles",
   "estrellas": 1,
   "pags": "p34–35",
   "html": "<p>Aun dentro de la red interna, el servidor tiene que filtrar su propio tráfico, y con reglas distintas según dónde esté conectado.</p><h4>Qué es (p34, sólo imagen)</h4><div class=\"def\"><b>Windows Firewall</b><p>Windows Firewall es un Cortafuegos Stateful basado en Host que permite o deniega el tráfico hacia o desde el servidor en base a configuraciones.</p><span class=\"src\">M6 p34</span></div><p>Captura de la consola <b>Windows Firewall with Advanced Security</b> (\"on Local Computer\"): árbol con <b>Inbound Rules</b>, <b>Outbound Rules</b>, <b>Connection Security Rules</b> y <b>Monitoring</b>. En Overview: \"Domain Profile is Active\", y para <b>Domain</b>, <b>Private</b> y <b>Public Profile</b>: Windows Firewall is on · <b>Inbound connections that do not match a rule are blocked</b> · <b>Outbound connections that do not match a rule are allowed</b>. Getting Started: \"Authenticate communications between computers\" (crear reglas de seguridad de conexión que especifican cómo y cuándo se autentican y protegen las conexiones usando IPsec) y \"View and create firewall rules\". Panel Actions: Import Policy..., Export Policy..., Restore Default Policy, Diagnose / Repair, View, Refresh, Properties, Help.</p><h4>Perfiles de Firewall (p35)</h4><ul><li>Los perfiles son un conjunto de configuraciones que se aplican a un determinado <b>tipo de red</b>.</li><li>Los perfiles de firewall son: <b>Dominio</b>, <b>Público</b> y <b>Privado</b>.</li><li>Se pueden tener <b>múltiples perfiles activos</b>.</li></ul><div class=\"tbl\"><table><thead><tr><th>Comportamiento por defecto (captura p34)</th><th>En los tres perfiles</th></tr></thead><tbody><tr><td>Entrantes que no coinciden con una regla</td><td>Bloqueadas</td></tr><tr><td>Salientes que no coinciden con una regla</td><td>Permitidas</td></tr></tbody></table></div><div class=\"agregado\"><b>Agregado</b><p>La diapositiva p35 dice dos veces \"perfiles de <i>hardware</i>\"; por el título y la lista se refiere a los <b>perfiles de firewall</b>. \"Stateful\" (con estado) significa que el firewall sigue el estado de cada conexión, cosa que el material no explica. La captura p34 está en baja resolución; la leí ampliada y los textos coinciden con la consola estándar.</p></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Mezcla con el firewall perimetral de M7: \"es un cortafuegos de red que filtra el tráfico de todos los equipos\" (falsa: es basado en host). Inversión de la captura: \"las salientes que no coinciden se bloquean\" (falsa). Absoluto: \"sólo puede haber un perfil activo\" (falsa: múltiples).</p></div>"
  },
  {
   "id": "m6-s25",
   "titulo": "Reglas para conexiones seguras y despliegue de reglas",
   "estrellas": 1,
   "pags": "p36–37",
   "html": "<p>Permitir tráfico no es lo mismo que protegerlo: entre dos servidores puede hacer falta, además, autenticarlos y cifrar lo que se mandan.</p><h4>Reglas para Conexiones Seguras (p36)</h4><ul><li><b>Autentica dos computadoras</b> antes de que comiencen a intercambiar información.</li><li>Información segura es enviada entre las dos computadoras.</li><li>Usa <b>intercambio de claves, autenticación, integridad y encriptación de datos (opcional)</b>.</li></ul><h4>Cómo se relacionan las reglas de seguridad y las reglas del firewall</h4><div class=\"tbl\"><table><thead><tr><th>Reglas del firewall</th><th>Reglas de seguridad (conexión segura)</th></tr></thead><tbody><tr><td><b>Permiten tráfico, pero no lo aseguran</b></td><td><b>Permiten asegurar el tráfico, pero sólo si hay una regla de firewall que fue previamente configurada</b></td></tr></tbody></table></div><p>En la consola son ramas separadas: <i>Inbound/Outbound Rules</i> por un lado y <i>Connection Security Rules</i> por otro, y la captura p34 aclara que la protección de estas últimas es con IPsec (el mismo IPSec que el modelo de capas pone en la Red interna).</p><h4>Desplegar Reglas de Firewall (p37, sólo imagen)</h4><p>Las Reglas del Firewall se pueden desplegar:</p><ol><li>Usando <b>Windows Firewall con Advanced Security</b>.</li><li>Usando <b>Políticas de Grupo</b>.</li><li><b>Exportando e Importando</b> Reglas del Firewall.</li></ol><p>(El dibujo es un documento con tildes delante de una pared de ladrillos y un globo terráqueo). La tercera vía coincide con las acciones Import Policy / Export Policy de la consola (p34).</p><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Las dos frases de la relación entre reglas son pares con conector y se invierten fácil: \"las reglas de seguridad aseguran el tráfico aunque no haya regla de firewall\" o \"las reglas del firewall permiten y aseguran el tráfico\". Las dos son falsas.</p></div>"
  }
 ],
 "conexiones": "<ul><li><b>Con M2:</b> las OU se crean para delegar permisos y para <b>aplicar políticas de grupo</b> (M2 p19); los DC hospedan <code>ntds.dit</code> y el <b>SYSVOL</b> (M2 p22), que son las dos ubicaciones de una GPO de dominio (GPC y GPT). Los <b>sitios</b> de la estructura física son uno de los tres lugares donde se enlaza una GPO.</li><li><b>Con M3:</b> el contenedor por defecto de computadoras <b>no es una OU</b> y se redirige con <code>redircmp.exe</code> (M3 p16): como no se le pueden enlazar GPO, conviene crear OU para computadoras y servidores. La redirección de carpetas de perfiles (M3 p8) es un setting de GPO (<code>User configuration\\Policies\\Windows Settings</code>). El filtrado de seguridad usa <b>Authenticated users</b> (identidad especial, M3 p15) y grupos <b>globales o universales</b>. La delegación de GPO usa ACE/DACL como la delegación de M3.</li><li><b>Con M5:</b> la capa Datos del modelo (ACL, cifrado) y la auditoría de acceso a objetos sobre carpetas se apoyan en los permisos NTFS.</li><li><b>Con M7:</b> la capa Perímetro (servidores de seguridad, cuarentena en VPN) es el terreno de la red perimetral, el firewall perimetral y NAP. No confundir: el Windows Firewall de M6 es <b>basado en host</b>.</li><li><b>Con el TP6:</b> starter GPO → GPO → enlace al dominio; security filtering con Deny para IT_Users; auditoría en la Default Domain Policy con <code>gpupdate /force</code> y los Event ID 4771 / 4624.</li></ul>",
 "fidelidad": {
  "fuentes": "aaso_mod_6_2026.pdf, diapositivas p2–37 (p1 portada y p38 \"FIN MÓDULO 8\", error de rótulo: es el módulo 6). Transcriptas desde imagen: p8, p10, p12, p14, p17, p21, p22, p24, p29, p32, p34, p37; además las capturas de p4 y p5. Referencias cruzadas textuales: M2 p19 y p22, M3 p8, p15 y p16, y el TP6 (procedimientos de starter GPO, enlace, security filtering con Deny, auditoría con gpupdate /force y Event ID 4771/4624). Ampliación para el recuperatorio: consulta de corrección del Primer Parcial (preguntas 2 y 8, y la anécdota de alta automatizada en una OU) y consulta general de diciembre 2026 (#4 SYSVOL, #6 asignación de GPO, #12 precedencia), citadas textuales en la sección \"Lo que dijo el profe en las consultas\".",
  "agregado": "Marcado en cajas 'agregado': correcciones de tipeo de la cátedra (p5 'a u usuario', p18 'Contoladores', p22 'Classess', p26 'Políticas Local', p27 'Change de System Time', 'form a remote computer', 'Shut down the systema', p28 'Do no display', p33 'Sofware', p35 'perfiles de hardware' por perfiles de firewall); interpretación del rótulo 'Grupo Local' de p8 como GPO local (respaldada por p17); sigla LSDOU y regla de que prevalece la última GPO procesada (s11); nombre 'Default Domain Controllers Policy'; equivalencia 'Save Cabinet' / 'Save as Cabinet...'; relación entre la starter GPO 'Remote Update Firewall Ports' y la actualización remota; significado de stateful, NIDS/HIDS; lectura del umbral de bloqueo 0; ubicación de los temas de la unidad en las capas del modelo; relación de las mejores prácticas con otras diapositivas; motivo de usar la OU Domain Controllers para grupos restringidos. En la captura p10 completé nombres cortados por el borde de la imagen (marcados entre corchetes). En la ampliación de diciembre: reconstrucción marcada de dos opciones del parcial (la del equipo cliente en P2, cuyo final no está en la grabación, y la de la unidad organizacional en P8, que sólo se conserva en fragmentos); contradicciones explicadas en cajas 'agregado' (políticas de cuenta por OU y Fine-Grained Password Policies, aplicaciones en SYSVOL, uso de la Default Domain Policy para todo); orden de vínculo (Link Order) como lectura del \"valor\" que mencionó el profesor y compatibilidad entre \"gana la última\" y \"gana computer\". Las 30 preguntas nuevas (m6-r01 a m6-r30) se apoyan sólo en el material y en lo que el profesor dijo explícitamente; ninguna depende de un punto contradictorio.",
  "huecos": "Objetivo 'Identificar los riesgos de seguridad de un servidor y los costos asociados a estos': la única diapositiva (p23) es una pregunta de discusión; el material no lista riesgos ni desarrolla costos. No se completó. La categoría 'Políticas Locales' de las plantillas de seguridad (p26) no tiene diapositiva propia que la defina. La captura p34 está en baja resolución: se leyó ampliada, sin partes ilegibles."
 },
 "auditoria": [
  {
   "tema": "Objetivo: Implementación de GPO",
   "seccion": "m6-s1",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Crear y administrar GPO",
   "seccion": "m6-s7",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Entender el procesamiento de las GPO",
   "seccion": "m6-s11",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Implementar un almacenamiento centralizado para las plantillas administrativas",
   "seccion": "m6-s14",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Segurización de Servidores",
   "seccion": "m6-s15",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Identificar los riesgos de seguridad de un servidor y los costos asociados a estos",
   "seccion": "m6-s15",
   "estado": "hueco"
  },
  {
   "tema": "Objetivo: Aplicar un modelo de defensa para incrementar la seguridad",
   "seccion": "m6-s15",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Describir las mejores prácticas para mejorar la seguridad",
   "seccion": "m6-s16",
   "estado": "cubierto"
  },
  {
   "tema": "Título p3: Directivas de Grupo (GPO) — definición y tipos",
   "seccion": "m6-s1",
   "estado": "cubierto"
  },
  {
   "tema": "Título p4–5: Componentes de una GPO",
   "seccion": "m6-s2",
   "estado": "cubierto"
  },
  {
   "tema": "Título p6: Definición de Múltiples GPO Locales",
   "seccion": "m6-s3",
   "estado": "cubierto"
  },
  {
   "tema": "Título p7: Componentes de la GPO de Dominio",
   "seccion": "m6-s4",
   "estado": "cubierto"
  },
  {
   "tema": "Título p8 [img]: Tipos de GPO de Dominio",
   "seccion": "m6-s5",
   "estado": "cubierto"
  },
  {
   "tema": "Título p9–10 [p10 img]: Directivas de Grupo Especiales: Preferencias en GPO",
   "seccion": "m6-s6",
   "estado": "cubierto"
  },
  {
   "tema": "Título p11–12 [p12 img]: Plantillas para Crear GPO's (Starter GPO's)",
   "seccion": "m6-s7",
   "estado": "cubierto"
  },
  {
   "tema": "Título p13–14 [p14 img]: Delegar la Administración de las GPO's",
   "seccion": "m6-s8",
   "estado": "cubierto"
  },
  {
   "tema": "Título p15: Enlaces de una GPO",
   "seccion": "m6-s9",
   "estado": "cubierto"
  },
  {
   "tema": "Título p16: GPO's: Orden de Aplicación de las GPO's",
   "seccion": "m6-s10",
   "estado": "cubierto"
  },
  {
   "tema": "Título p17 [img]: GPO's: Orden de Procesamiento",
   "seccion": "m6-s11",
   "estado": "cubierto"
  },
  {
   "tema": "Título p18: Qué son las GPO's por Defecto",
   "seccion": "m6-s12",
   "estado": "cubierto"
  },
  {
   "tema": "Título p19: Filtros de Seguridad en las GPO's",
   "seccion": "m6-s13",
   "estado": "cubierto"
  },
  {
   "tema": "Título p20: Implementar un Almacén Central de Políticas: Qué es un almacén central",
   "seccion": "m6-s14",
   "estado": "cubierto"
  },
  {
   "tema": "Título p21 [img]: Plantillas Administrativas",
   "seccion": "m6-s14",
   "estado": "cubierto"
  },
  {
   "tema": "Título p22 [img]: Cómo Trabajan las Plantillas Administrativas",
   "seccion": "m6-s14",
   "estado": "cubierto"
  },
  {
   "tema": "Título p23: Segurización de Servidores (Discusión)",
   "seccion": "m6-s15",
   "estado": "cubierto"
  },
  {
   "tema": "Título p24 [img]: Un modelo de capas para mitigar los riesgos de seguridad",
   "seccion": "m6-s15",
   "estado": "cubierto"
  },
  {
   "tema": "Título p25: Mejores Prácticas para Incrementar la Seguridad",
   "seccion": "m6-s16",
   "estado": "cubierto"
  },
  {
   "tema": "Título p26: Configurar Ajustes de Seguridad: Plantillas de Seguridad",
   "seccion": "m6-s17",
   "estado": "cubierto"
  },
  {
   "tema": "Título p27: Configurar Derechos de Seguridad",
   "seccion": "m6-s18",
   "estado": "cubierto"
  },
  {
   "tema": "Título p28: Configurar Opciones de Seguridad",
   "seccion": "m6-s18",
   "estado": "cubierto"
  },
  {
   "tema": "Título p29 [img]: Configurar Control de Cuentas de Usuario",
   "seccion": "m6-s19",
   "estado": "cubierto"
  },
  {
   "tema": "Título p30: Configurar Estrategias de Auditoría",
   "seccion": "m6-s20",
   "estado": "cubierto"
  },
  {
   "tema": "Título p31: Configurar Restricción de Miembros en los Grupos",
   "seccion": "m6-s21",
   "estado": "cubierto"
  },
  {
   "tema": "Título p32 [img]: Configurar Ajustes para la Política de Cuentas",
   "seccion": "m6-s22",
   "estado": "cubierto"
  },
  {
   "tema": "Título p33: Políticas de Restricciones de Software",
   "seccion": "m6-s23",
   "estado": "cubierto"
  },
  {
   "tema": "Título p34 [img]: Qué es Windows Firewall con características de Seguridad Avanzada",
   "seccion": "m6-s24",
   "estado": "cubierto"
  },
  {
   "tema": "Título p35: Perfiles de Firewall",
   "seccion": "m6-s24",
   "estado": "cubierto"
  },
  {
   "tema": "Título p36: Reglas para Conexiones Seguras",
   "seccion": "m6-s25",
   "estado": "cubierto"
  },
  {
   "tema": "Título p37 [img]: Desplegar Reglas de Firewall",
   "seccion": "m6-s25",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: P2 cómo se almacenan los componentes de una GPO (GPC en AD, GPT en SYSVOL)",
   "seccion": "m6-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: P8 políticas de bloqueo y contraseña distintas por sector (OU con políticas distintas)",
   "seccion": "m6-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: #6 las GPO se aplican a cuentas de usuario y de computadora, no a grupos; enlace a OU, herencia, filtrado y GPO por defecto",
   "seccion": "m6-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: #12 precedencia de varias GPO en la misma OU y conflicto computer / user",
   "seccion": "m6-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: #4 qué se almacena en SYSVOL (GPO y archivos por lotes)",
   "seccion": "m6-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: corrección del parcial, alta automatizada que ubica la cuenta en una OU y hereda la GPO",
   "seccion": "m6-sp",
   "estado": "cubierto"
  }
 ],
 "glosario": [
  {
   "termino": "Directiva de Grupo (GPO)",
   "def": "Conjunto de reglas que controlan el entorno de una cuenta de usuario y de una cuenta de computadora; herramienta de gestión centralizada (p3).",
   "seccion": "m6-s1"
  },
  {
   "termino": "Group Policy Setting",
   "def": "Define el cambio de configuración específica que se hará en el usuario o la computadora (p4).",
   "seccion": "m6-s2"
  },
  {
   "termino": "Group Policy",
   "def": "Conjunto de group policy settings que puede aplicarse a un usuario o computadora (p5).",
   "seccion": "m6-s2"
  },
  {
   "termino": "Múltiples GPO locales",
   "def": "Desde Vista/2008: una configuración de computadora para todos y tres capas de configuración de usuario (Administradores, No administradores, Usuario específico), para individuos y no grupos (p6).",
   "seccion": "m6-s3"
  },
  {
   "termino": "Group Policy Container (GPC)",
   "def": "Parte de la GPO de dominio almacenada en la base de datos de AD; provee la información de versiones que consultan los clientes (p7).",
   "seccion": "m6-s4"
  },
  {
   "termino": "Group Policy Template (GPT)",
   "def": "Parte de la GPO de dominio almacenada en la carpeta compartida SYSVOL de los DC; entrega a los clientes todos los settings (p7).",
   "seccion": "m6-s4"
  },
  {
   "termino": "Preferencias",
   "def": "Amplían lo configurable más allá de las configuraciones estándar; el cliente puede revertirlas, no se remueven al dejar de aplicarse la GPO y no existen en GPO locales (p9).",
   "seccion": "m6-s6"
  },
  {
   "termino": "Starter GPO",
   "def": "Plantilla de inicio que sirve de base para una nueva GPO; se exporta a .CAB e importa de otros dominios con Load/Save Cabinet (p11).",
   "seccion": "m6-s7"
  },
  {
   "termino": "Enlace de GPO",
   "def": "Lo que hace que la GPO se aplique a un sitio, dominio u OU. Deshabilitarlo remueve las configuraciones; borrarlo no borra la GPO (p15).",
   "seccion": "m6-s9"
  },
  {
   "termino": "Contenedores no enlazables",
   "def": "Usuarios, Grupos, Computadoras y Contenedor de Sistemas: no admiten enlaces de GPO (p15).",
   "seccion": "m6-s9"
  },
  {
   "termino": "Orden de procesamiento",
   "def": "Local → Sitio → Dominio → OU (y de la OU padre a la hija) (p17).",
   "seccion": "m6-s11"
  },
  {
   "termino": "Política por Defecto de Dominio",
   "def": "GPO por defecto que define las políticas de cuentas de todo el dominio: contraseñas, bloqueo de cuentas y Kerberos (p18).",
   "seccion": "m6-s12"
  },
  {
   "termino": "Política por Defecto de Controladores de Dominio",
   "def": "GPO por defecto que define la auditoría y los derechos o privilegios de usuarios sobre los DC (p18).",
   "seccion": "m6-s12"
  },
  {
   "termino": "Filtrado de seguridad",
   "def": "Uso de la ACL de la GPO: por defecto los usuarios autenticados tienen 'permitir' en Aplicar Política de Grupos; para limitarla se los quita y se agrega un grupo global o universal (p19).",
   "seccion": "m6-s13"
  },
  {
   "termino": "Almacén central",
   "def": "Repositorio central de archivos ADMX y ADML en SYSVOL; se crea manualmente y los Windows lo detectan solos (p20).",
   "seccion": "m6-s14"
  },
  {
   "termino": "Plantillas administrativas",
   "def": "Archivos .admx + .adml que determinan qué configuraciones aparecen y cómo se agrupan en el editor de GPO; sus settings cambian el registro (p21–22).",
   "seccion": "m6-s14"
  },
  {
   "termino": "Modelo de capas",
   "def": "Siete capas de defensa: Directivas/procedimientos/concienciación, Seguridad física, Perímetro, Red interna, Host, Aplicación, Datos (p24).",
   "seccion": "m6-s15"
  },
  {
   "termino": "Plantillas de seguridad",
   "def": "Agrupan ajustes de seguridad en 7 categorías y se distribuyen con Secedit.exe, Security Template Snap-in, Security Configuration Wizard, Group Policy o Security Compliance Manager (p26).",
   "seccion": "m6-s17"
  },
  {
   "termino": "Derechos de usuario",
   "def": "Privilegios y derechos de inicio de sesión; ej. Allow log on locally, Back up files and directories (p27).",
   "seccion": "m6-s18"
  },
  {
   "termino": "Opciones de seguridad",
   "def": "Nombres de cuentas admin/invitado, acceso a CD/DVD, firma digital, drivers, interfaz de inicio de sesión, UAC; ej. Rename administrator account (p28).",
   "seccion": "m6-s18"
  },
  {
   "termino": "UAC",
   "def": "Característica del SO que pide credenciales de Administrador sólo cuando la tarea lo requiere (p29).",
   "seccion": "m6-s19"
  },
  {
   "termino": "Grupos restringidos",
   "def": "Control de miembros de grupos por GPO: grupos locales vía la OU de la computadora; grupos de AD DS vía la OU de los DC (p31).",
   "seccion": "m6-s21"
  },
  {
   "termino": "SRP",
   "def": "Políticas de restricción de software: definen qué aplicaciones se ejecutan; basadas en hash, certificados, camino o zona; aplicadas con GPO (p33).",
   "seccion": "m6-s23"
  },
  {
   "termino": "Perfiles de firewall",
   "def": "Conjuntos de configuración por tipo de red: Dominio, Público y Privado; puede haber varios activos (p35).",
   "seccion": "m6-s24"
  },
  {
   "termino": "Reglas de conexión segura",
   "def": "Autentican dos equipos y aseguran el tráfico, pero sólo si existe una regla de firewall que lo permita (p36).",
   "seccion": "m6-s25"
  },
  {
   "termino": "SYSVOL",
   "def": "Carpeta compartida de los controladores de dominio que se replica entre ellos. Según el profesor guarda \"elementos que no caben en la base de datos de Active Directory\": la parte de directiva de las GPO (GPT) y los archivos de procesamiento por lotes que se disparan por política. También aloja el almacén central (p20).",
   "seccion": "m6-sp"
  },
  {
   "termino": "Herencia de GPO en una OU",
   "def": "Las cuentas de usuario o de computadora que se crean o se mueven a una OU \"por default heredan\" las GPO enlazadas a ella; no se hace nada cuenta por cuenta (consulta).",
   "seccion": "m6-sp"
  },
  {
   "termino": "Precedencia entre GPO de una misma OU",
   "def": "Según el profesor: se ejecutan de la de mayor valor a la de menor y la primera de la lista tiene precedencia; en conflicto vale la última que se ejecuta. El \"valor\" es el orden de vínculo de la consola (agregado).",
   "seccion": "m6-sp"
  },
  {
   "termino": "Conflicto computer / user",
   "def": "Si una configuración a nivel computer y una a nivel user entran en conflicto, \"gana la computer\" (consulta).",
   "seccion": "m6-sp"
  },
  {
   "termino": "Archivo de procesamiento por lotes por política",
   "def": "Script que se dispara cuando un usuario inicia sesión porque una GPO lo indica; se guarda en SYSVOL junto con la parte de directiva de las GPO (consulta; en la captura p5 es Scripts (Logon/Logoff)).",
   "seccion": "m6-sp"
  }
 ],
 "quiz": [
  {
   "id": "m6-q01",
   "seccion": "m6-s1",
   "tema": "Definición de GPO",
   "pide": "verdaderas",
   "sobre": "la definición de Directiva de Grupo (GPO)",
   "opciones": [
    {
     "t": "Es un conjunto de reglas que controlan el comportamiento del entorno de una cuenta de usuario y de una cuenta de computadora.",
     "v": true
    },
    {
     "t": "Proporciona una herramienta de gestión centralizada para controlar lo que un usuario y su computadora pueden hacer o no hacer.",
     "v": true
    },
    {
     "t": "Controla el entorno de las cuentas de usuario, pero no el de las cuentas de computadora, que se configuran equipo por equipo.",
     "v": false
    },
    {
     "t": "Está compuesta por configuraciones de objetos individuales, que se agrupan para formar una Directiva de Grupo.",
     "v": true
    },
    {
     "t": "La unidad presenta tres tipos de Directiva de Grupo: la GPO Local, la GPO de Sitio y la GPO de Dominio.",
     "v": false
    }
   ],
   "explicacion": "La definición de p3 nombra las dos cuentas (usuario y computadora), habla de gestión centralizada y dice que la GPO se forma agrupando configuraciones individuales: esas tres afirmaciones son textuales. Es falsa la que excluye a las cuentas de computadora, porque la definición las incluye. También es falsa la de los tres tipos: p3 lista sólo dos, GPO Local y GPO de Dominio; el sitio es un lugar donde se enlaza una GPO de dominio, no un tipo aparte."
  },
  {
   "id": "m6-q02",
   "seccion": "m6-s2",
   "tema": "Componentes de una GPO",
   "pide": "verdaderas",
   "sobre": "los componentes de una GPO",
   "opciones": [
    {
     "t": "El Group Policy Setting define el cambio de configuración específica que se hará en el usuario o la computadora.",
     "v": true
    },
    {
     "t": "La Group Policy es un conjunto de group policy settings que puede aplicarse a un usuario o computadora.",
     "v": true
    },
    {
     "t": "La Group Policy define un único cambio de configuración, y el Group Policy Setting es el conjunto que los agrupa.",
     "v": false
    },
    {
     "t": "En el editor, un Group Policy Setting puede quedar en estado Not Configured, Enabled o Disabled.",
     "v": true
    },
    {
     "t": "La Group Policy sólo contiene configuraciones de usuario; las de computadora van siempre en otra GPO.",
     "v": false
    }
   ],
   "explicacion": "Las definiciones de p4 y p5 son las dos primeras afirmaciones, textuales. La captura de p4 muestra el setting \"Do not synchronize user Windows settings\" con los estados Not Configured, Enabled y Disabled, así que esa también es verdadera. La que intercambia los roles es falsa: el setting es el cambio puntual y la Group Policy es el conjunto. La que separa usuario y computadora en GPO distintas es falsa: la captura de p5 muestra una misma GPO con Computer Configuration y User Configuration."
  },
  {
   "id": "m6-q03",
   "seccion": "m6-s1",
   "tema": "Definición y tipos de GPO",
   "pide": "falsas",
   "sobre": "las Directivas de Grupo",
   "opciones": [
    {
     "t": "Una GPO es una herramienta de gestión centralizada para los usuarios y las computadoras de un entorno de red.",
     "v": true
    },
    {
     "t": "La GPO Local y la GPO de Dominio son los dos tipos de Directiva de Grupo que presenta la unidad.",
     "v": true
    },
    {
     "t": "Una GPO controla lo que un usuario puede hacer en la red, pero no lo que puede hacer su computadora.",
     "v": false
    },
    {
     "t": "Una GPO agrupa configuraciones individuales, pero cada una debe aplicarse por separado en cada equipo.",
     "v": false
    },
    {
     "t": "En una GPO de dominio, cada equipo cliente define sus propias reglas en forma distribuida e independiente.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. Son verdaderas la de la gestión centralizada (definición de p3) y la de los dos tipos, Local y de Dominio (p3). Es falsa la que deja afuera a la computadora: la definición dice que controla lo que un usuario y su computadora pueden hacer. Es falsa la que obliga a aplicar cada configuración por separado, porque justamente se agrupan para aplicarse juntas. Y es falsa la de las reglas definidas por cada cliente: la GPO es una gestión centralizada, no distribuida."
  },
  {
   "id": "m6-q04",
   "seccion": "m6-s3",
   "tema": "Múltiples GPO locales",
   "pide": "verdaderas",
   "sobre": "las múltiples GPO locales",
   "opciones": [
    {
     "t": "Están disponibles a partir de Windows Vista y Windows Server 2008.",
     "v": true
    },
    {
     "t": "Conservan la política de configuración de la computadora para todos los usuarios que se logean en ella.",
     "v": true
    },
    {
     "t": "Tienen distintas capas de configuración de usuario, que se aplican a grupos y no a usuarios individuales.",
     "v": false
    },
    {
     "t": "Las capas de configuración de usuario son tres: Administradores, No administradores y Usuario específico.",
     "v": true
    },
    {
     "t": "Tienen cuatro capas de configuración de usuario: Administradores, Invitados, No administradores y Usuario específico.",
     "v": false
    }
   ],
   "explicacion": "p6 dice que las múltiples GPO locales existen desde Windows Vista y Windows Server 2008, que conservan una sola configuración de computadora para todos los usuarios y que la configuración de usuario tiene tres capas: Administradores, No administradores y Usuario específico. Es falsa la que dice que las capas se aplican a grupos: la diapositiva dice exactamente lo contrario, \"a usuarios individuales y no a grupos\". Es falsa la de las cuatro capas: Invitados no está y son tres."
  },
  {
   "id": "m6-q05",
   "seccion": "m6-s4",
   "tema": "GPC y GPT",
   "pide": "verdaderas",
   "sobre": "los componentes de una GPO de dominio",
   "opciones": [
    {
     "t": "El Group Policy Container se almacena en la base de datos de Active Directory.",
     "v": true
    },
    {
     "t": "El Group Policy Template se almacena en la carpeta compartida SYSVOL, en los controladores de dominio.",
     "v": true
    },
    {
     "t": "El Group Policy Container provee la información de versiones que es consultada por los clientes.",
     "v": true
    },
    {
     "t": "El Template provee la información de versiones, y el Container entrega todos los settings a los clientes.",
     "v": false
    },
    {
     "t": "La GPO de dominio almacena todo su contenido en una única ubicación: la carpeta compartida SYSVOL.",
     "v": false
    }
   ],
   "explicacion": "p7: la GPO de dominio se guarda en dos ubicaciones. El Group Policy Container está en la base de datos de AD y provee la información de versiones que consultan los clientes; el Group Policy Template está en SYSVOL, en los DC, y entrega todos los settings. Las tres primeras afirmaciones son textuales. Es falsa la que intercambia las funciones (versiones y settings cruzados). Es falsa la de la única ubicación: son dos, y en SYSVOL sólo está el Template."
  },
  {
   "id": "m6-q06",
   "seccion": "m6-s4",
   "tema": "Almacenamiento de la GPO de dominio",
   "pide": "falsas",
   "sobre": "dónde y cómo se almacena una GPO de dominio",
   "opciones": [
    {
     "t": "El Group Policy Template entrega a los clientes todos los group policy settings.",
     "v": true
    },
    {
     "t": "El Group Policy Container se guarda en SYSVOL y el Group Policy Template, en la base de datos de AD.",
     "v": false
    },
    {
     "t": "Una GPO de dominio almacena su contenido en dos ubicaciones distintas.",
     "v": true
    },
    {
     "t": "El Template se guarda en SYSVOL, pero sólo en el controlador de dominio que creó la GPO.",
     "v": false
    },
    {
     "t": "Los clientes consultan el Group Policy Container para conocer la información de versiones.",
     "v": true
    }
   ],
   "explicacion": "Se piden las falsas. Son verdaderas, según p7, que el Template entrega los settings, que hay dos ubicaciones y que el Container provee la información de versiones que consultan los clientes. Es falsa la que invierte las ubicaciones: el Container está en la base de datos de AD y el Template en SYSVOL. Es falsa la que limita el Template a un único DC: la diapositiva dice \"en los controladores de dominio\", y M2 p22 recuerda que todos los DC hospedan el SYSVOL."
  },
  {
   "id": "m6-q07",
   "seccion": "m6-s6",
   "tema": "Preferencias",
   "pide": "verdaderas",
   "sobre": "las Preferencias en GPO",
   "opciones": [
    {
     "t": "Permiten configurar opciones de computadoras y usuarios que no están disponibles en las configuraciones estándar de una GPO.",
     "v": true
    },
    {
     "t": "Se aplican en los clientes, pero estos las pueden revertir (not enforced).",
     "v": true
    },
    {
     "t": "Se aplican por única vez, o en intervalos de refresco configurables.",
     "v": true
    },
    {
     "t": "Cuando la GPO deja de aplicarse, sus configuraciones se remueven automáticamente de los clientes.",
     "v": false
    },
    {
     "t": "Pueden usarse tanto en las GPO de dominio como en las GPO locales de cada equipo.",
     "v": false
    }
   ],
   "explicacion": "Las tres primeras son textuales de p9: amplían lo que no está en las configuraciones estándar, el cliente las puede revertir (not enforced) y se aplican por única vez o en intervalos de refresco configurables. Es falsa la de la remoción automática: p9 dice que las configuraciones no son removidas de los clientes cuando la GPO ya no se aplica más. Es falsa la de las GPO locales: p9 dice que las Preferencias no pueden ser usadas en GPO locales."
  },
  {
   "id": "m6-q08",
   "seccion": "m6-s6",
   "tema": "Características de las Preferencias",
   "pide": "falsas",
   "sobre": "las características de las Preferencias",
   "opciones": [
    {
     "t": "Aumentan el rango de opciones configurables para la GPO.",
     "v": true
    },
    {
     "t": "Se aplican en los clientes y estos no pueden revertirlas, porque son forzadas (enforced).",
     "v": false
    },
    {
     "t": "Están destinadas a computadoras o a usuarios.",
     "v": true
    },
    {
     "t": "Sus configuraciones no son removidas de los clientes cuando la GPO ya no se aplica.",
     "v": true
    },
    {
     "t": "No pueden ser usadas en GPO locales.",
     "v": true
    }
   ],
   "explicacion": "Se piden las falsas y hay una sola. p9 dice que las Preferencias se aplican en los clientes pero que estos las pueden revertir, porque no son forzadas (not enforced); la afirmación que las presenta como enforced invierte esa característica. Las otras cuatro son textuales de p9: aumentan el rango de opciones, están destinadas a computadoras o usuarios, no se remueven cuando la GPO deja de aplicarse y no se usan en GPO locales."
  },
  {
   "id": "m6-q09",
   "seccion": "m6-s6",
   "tema": "Preferencias y configuración estándar",
   "pide": "verdaderas",
   "sobre": "las Preferencias y su lugar dentro de una GPO",
   "opciones": [
    {
     "t": "Aparecen dentro de la GPO tanto en Configuración del equipo como en Configuración de usuario.",
     "v": true
    },
    {
     "t": "Con ellas puede mapearse a los usuarios una impresora de red, como \\\\DC02\\Impresora IT.",
     "v": true
    },
    {
     "t": "Se aplican sólo por única vez, sin posibilidad de configurar un intervalo de refresco.",
     "v": false
    },
    {
     "t": "Reemplazan a las configuraciones estándar, que dejan de estar disponibles en esa GPO.",
     "v": false
    },
    {
     "t": "Están destinadas sólo a usuarios; las computadoras se configuran con las directivas estándar.",
     "v": false
    }
   ],
   "explicacion": "La captura de p10 muestra la rama Preferencias debajo de Configuración del equipo y de Configuración de usuario, y una preferencia de Impresoras que mapea \\\\DC02\\Impresora IT con la acción Actualizar: las dos primeras son verdaderas. Es falsa la de \"sólo por única vez\": p9 dice por única vez o en intervalos de refresco configurables. Es falsa la del reemplazo: las Preferencias aumentan el rango de opciones, no eliminan las estándar (la captura muestra Directivas al lado). Y es falsa la de \"sólo usuarios\": están destinadas a computadoras o a usuarios."
  },
  {
   "id": "m6-q10",
   "seccion": "m6-s7",
   "tema": "Starter GPO",
   "pide": "verdaderas",
   "sobre": "las Plantillas de Inicio (Starter GPO)",
   "opciones": [
    {
     "t": "Permiten configurar opciones dentro de una plantilla que luego se usa como base para una nueva GPO.",
     "v": true
    },
    {
     "t": "Pueden ser exportadas a archivos .CAB.",
     "v": true
    },
    {
     "t": "Pueden ser importadas de otros dominios del Active Directory.",
     "v": true
    },
    {
     "t": "Se exportan como archivos .ADMX y se guardan en el almacén central de SYSVOL.",
     "v": false
    },
    {
     "t": "Para importarlas o exportarlas se usa el comando gpupdate sobre el contenedor Starter GPO.",
     "v": false
    }
   ],
   "explicacion": "Las tres primeras son textuales de p11. Es falsa la de los .ADMX: ese formato, junto con .ADML, es el del almacén central de plantillas administrativas (p20); las Starter GPO se exportan a .CAB. Es falsa la de gpupdate: ese comando actualiza manualmente la aplicación de las GPO (p16). Para importar o exportar Starter GPO se va al contenedor Starter GPO y se elige Load Cabinet o Save Cabinet."
  },
  {
   "id": "m6-q11",
   "seccion": "m6-s7",
   "tema": "Uso de Starter GPO",
   "pide": "falsas",
   "sobre": "el uso de las Starter GPO",
   "opciones": [
    {
     "t": "Para importarlas o exportarlas se va al contenedor Starter GPO y se elige Load Cabinet o Save Cabinet.",
     "v": true
    },
    {
     "t": "Una Starter GPO sólo puede usarse en el dominio en el que fue creada, porque no se puede exportar.",
     "v": false
    },
    {
     "t": "Una GPO creada a partir de una Starter GPO queda aplicada al dominio sin necesidad de enlazarla.",
     "v": false
    },
    {
     "t": "Se administran desde la consola Group Policy Management, en el contenedor Starter GPOs del dominio.",
     "v": true
    },
    {
     "t": "Una Starter GPO es la GPO por defecto que define las políticas de cuentas de todo el dominio.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. Son verdaderas la de Load Cabinet / Save Cabinet (p11) y la de la consola: la captura de p12 muestra Starter GPOs dentro del dominio PRLAB.com en Group Policy Management. Es falsa la de \"sólo en su dominio\": se exportan a .CAB y se importan de otros dominios. Es falsa la de \"queda aplicada sin enlace\": toda GPO necesita un enlace para aplicarse (p15), y en el TP6 se enlaza con Link an existing GPO. Y es falsa la última: esa es la Política por Defecto de Dominio (p18), no una Starter GPO."
  },
  {
   "id": "m6-q12",
   "seccion": "m6-s8",
   "tema": "Delegación de GPO",
   "pide": "verdaderas",
   "sobre": "las tareas de administración de GPO que pueden delegarse",
   "opciones": [
    {
     "t": "La creación y la edición de GPO.",
     "v": true
    },
    {
     "t": "La administración de enlaces de GPO a sitios, dominios y unidades organizacionales.",
     "v": true
    },
    {
     "t": "El análisis del modelado de GPO, pero sólo para sitios y no para dominios ni OU.",
     "v": false
    },
    {
     "t": "La lectura de resultados de aplicación de las políticas, pero sólo a nivel de bosque.",
     "v": false
    }
   ],
   "explicacion": "p13 lista seis tareas delegables: creación de GPO, edición de GPO, administración de enlaces a sitios, dominios y OU, análisis del modelado para dominios y OU, lectura de resultados en un dominio o en una OU, y creación de filtros WMI sobre un dominio. Son falsas las dos que cambian el ámbito: el modelado es para dominios y OU (no sólo sitios) y la lectura de resultados es en un dominio o en una OU (no a nivel de bosque)."
  },
  {
   "id": "m6-q13",
   "seccion": "m6-s9",
   "tema": "Enlaces de GPO",
   "pide": "verdaderas",
   "sobre": "los enlaces de una GPO",
   "opciones": [
    {
     "t": "Para que las directivas se apliquen, la GPO debe estar enlazada al contenedor correspondiente.",
     "v": true
    },
    {
     "t": "Si se borra un enlace, no se borra la GPO.",
     "v": true
    },
    {
     "t": "Si se deshabilita un enlace, se remueven las configuraciones sobre ese contenedor.",
     "v": true
    },
    {
     "t": "Si se borra un enlace, se borra también la GPO que estaba enlazada a ese contenedor.",
     "v": false
    },
    {
     "t": "Si se deshabilita un enlace, las configuraciones se mantienen en el contenedor hasta el próximo gpupdate.",
     "v": false
    }
   ],
   "explicacion": "Las tres primeras son textuales de p15. Es falsa la que dice que al borrar el enlace se borra la GPO: la diapositiva dice exactamente lo contrario, la GPO sigue existiendo y puede enlazarse en otro lado. Es falsa la de que las configuraciones se mantienen: p15 dice que al deshabilitar un enlace se remueven las configuraciones sobre ese contenedor; gpupdate (p16) sólo fuerza una actualización manual."
  },
  {
   "id": "m6-q14",
   "seccion": "m6-s9",
   "tema": "Contenedores enlazables",
   "pide": "verdaderas",
   "sobre": "los contenedores a los que se puede enlazar una GPO",
   "opciones": [
    {
     "t": "Una GPO puede enlazarse a un sitio.",
     "v": true
    },
    {
     "t": "Una GPO puede enlazarse a una unidad organizacional.",
     "v": true
    },
    {
     "t": "Una GPO puede enlazarse al contenedor Users.",
     "v": false
    },
    {
     "t": "Una GPO puede enlazarse al contenedor Computers.",
     "v": false
    }
   ],
   "explicacion": "p15: las GPO pueden enlazarse a sitios, dominios y unidades organizacionales, y no pueden enlazarse a los contenedores Usuarios, Grupos, Computadoras ni al Contenedor de Sistemas. Por eso son falsas las de Users y Computers. Es la razón por la que M3 p16 aconseja crear OU para computadoras y servidores: el contenedor por defecto de computadoras no es una OU y no admite GPO."
  },
  {
   "id": "m6-q15",
   "seccion": "m6-s9",
   "tema": "Enlaces y contenedores",
   "pide": "falsas",
   "sobre": "los enlaces de GPO y los contenedores",
   "opciones": [
    {
     "t": "Las GPO no pueden enlazarse al Contenedor de Sistemas.",
     "v": true
    },
    {
     "t": "Las GPO pueden enlazarse a dominios y a unidades organizacionales, pero no a sitios.",
     "v": false
    },
    {
     "t": "Como no pueden enlazarse a grupos, para limitar una GPO a un grupo se usan los permisos de la GPO.",
     "v": true
    },
    {
     "t": "Como el contenedor por defecto de computadoras no es una OU, no se le pueden enlazar GPO.",
     "v": true
    },
    {
     "t": "Las GPO pueden enlazarse a un grupo global, como así también a una unidad organizacional.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. Es falsa la que excluye a los sitios: p15 los nombra junto con dominios y OU. Es falsa la del grupo global: la segunda mitad es verdadera (OU), pero los grupos están en la lista de contenedores a los que no se enlaza. Son verdaderas la del Contenedor de Sistemas (p15), la de los permisos (no se enlaza a grupos, y el filtrado por grupo se hace con la ACL de la GPO, p19) y la del contenedor de computadoras (M3 p16 dice que no es una OU)."
  },
  {
   "id": "m6-q16",
   "seccion": "m6-s10",
   "tema": "Orden de aplicación",
   "pide": "verdaderas",
   "sobre": "la aplicación y actualización de las GPO",
   "opciones": [
    {
     "t": "Las configuraciones de la PC se aplican en el arranque.",
     "v": true
    },
    {
     "t": "Las configuraciones de los usuarios se aplican en el login.",
     "v": true
    },
    {
     "t": "Las configuraciones de seguridad se actualizan cada 8 horas.",
     "v": false
    },
    {
     "t": "Las configuraciones de los usuarios se aplican en el arranque, junto con las de la PC.",
     "v": false
    }
   ],
   "explicacion": "p16: las configuraciones de la PC se aplican en el arranque, las de los usuarios en el login, las GPO se actualizan en intervalos configurables y las configuraciones de seguridad se actualizan cada 16 horas. Es falsa la de 8 horas, porque cambia el número de la diapositiva. Es falsa la que pone las de usuario en el arranque: el usuario todavía no inició sesión en el arranque, por eso las suyas se aplican en el login."
  },
  {
   "id": "m6-q17",
   "seccion": "m6-s10",
   "tema": "Actualización manual y remota",
   "pide": "falsas",
   "sobre": "la actualización manual y remota de las GPO",
   "opciones": [
    {
     "t": "Se pueden actualizar manualmente con el comando gpupdate.",
     "v": true
    },
    {
     "t": "Se pueden actualizar con el cmdlet de Windows PowerShell Invoke-Gpupdate.",
     "v": true
    },
    {
     "t": "A partir de Windows 2012 se pueden actualizar en forma remota.",
     "v": true
    },
    {
     "t": "Recién a partir de Windows Server 2016 pueden actualizarse en forma remota.",
     "v": false
    },
    {
     "t": "Las de seguridad se actualizan cada 16 horas, como así también todas las demás GPO.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. p16 dice que las GPO se actualizan manualmente con gpupdate o con el cmdlet Invoke-Gpupdate y que a partir de Windows 2012 se pueden actualizar en forma remota: esas tres son verdaderas. Es falsa la de Windows Server 2016, porque corre la versión. Es falsa la del conector: las de seguridad sí son cada 16 horas, pero las demás GPO se actualizan en intervalos configurables, no todas cada 16 horas."
  },
  {
   "id": "m6-q18",
   "seccion": "m6-s11",
   "tema": "Orden de procesamiento",
   "pide": "verdaderas",
   "sobre": "el orden de procesamiento de las GPO",
   "opciones": [
    {
     "t": "Primero se procesa la GPO local del equipo (Local Group Policy Object).",
     "v": true
    },
    {
     "t": "Las GPO del sitio se procesan después de la local y antes que las del dominio.",
     "v": true
    },
    {
     "t": "Las GPO del dominio se procesan antes que las de las unidades organizacionales.",
     "v": true
    },
    {
     "t": "Las GPO de las OU se procesan primero, porque son las más cercanas al objeto.",
     "v": false
    },
    {
     "t": "Las GPO del sitio se procesan después que las del dominio, porque el sitio es físico.",
     "v": false
    }
   ],
   "explicacion": "El diagrama de p17 encadena con flechas Local Group Policy Object → Site → Domain → OU → OU hijas. Por eso son verdaderas las tres primeras. Es falsa la que pone las OU primero: en el diagrama son el último nivel de la secuencia, no el primero. Es falsa la que pone el sitio después del dominio: en el diagrama el sitio va antes."
  },
  {
   "id": "m6-q19",
   "seccion": "m6-s11",
   "tema": "Orden de procesamiento",
   "pide": "falsas",
   "sobre": "la secuencia de procesamiento de las GPO",
   "opciones": [
    {
     "t": "El orden de procesamiento es Local, Sitio, Dominio y OU.",
     "v": true
    },
    {
     "t": "Dentro de las OU, se procesa primero la OU padre y después la OU hija.",
     "v": true
    },
    {
     "t": "La GPO local se procesa al final, para que el equipo pueda sobrescribir lo que llega del dominio.",
     "v": false
    },
    {
     "t": "Si el objeto está dentro de una OU, las GPO del sitio no se procesan.",
     "v": false
    },
    {
     "t": "El orden de procesamiento es Dominio, Sitio, OU y Local.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. Según el diagrama de p17 el orden es Local → Sitio → Dominio → OU, y la última flecha baja de la OU a las OU hijas: esas dos son verdaderas. Es falsa la que pone la local al final: es la primera. Es falsa la de que el sitio no se procesa: se procesan todos los niveles, uno detrás del otro. Y es falsa la secuencia Dominio, Sitio, OU, Local, que desordena los cuatro niveles."
  },
  {
   "id": "m6-q20",
   "seccion": "m6-s5",
   "tema": "Tipos de GPO de dominio",
   "pide": "verdaderas",
   "sobre": "los niveles a los que se asocian las GPO de dominio",
   "opciones": [
    {
     "t": "Un dominio puede tener más de una GPO asociada, como GPO3 y GPO4 en el esquema de la unidad.",
     "v": true
    },
    {
     "t": "Cada contenedor admite una sola GPO, por eso el dominio y la OU tienen una cada uno en el esquema.",
     "v": false
    },
    {
     "t": "Una OU puede contener otras OU, y sus GPO se procesan después que las del dominio.",
     "v": true
    },
    {
     "t": "El sitio es un nivel al que se asocian GPO, igual que el dominio y la unidad organizacional.",
     "v": true
    },
    {
     "t": "En el esquema el sitio está por debajo del dominio, porque un sitio pertenece a un único dominio.",
     "v": false
    }
   ],
   "explicacion": "El esquema de p8 muestra GPO1 en el nivel local, GPO2 en el sitio, GPO3 y GPO4 en el dominio y GPO5 en una OU, de la que cuelgan dos OU hijas. Por eso son verdaderas la de varias GPO en el dominio, la de las OU anidadas que se procesan después del dominio (p17) y la del sitio como nivel. Es falsa la de una sola GPO por contenedor, porque el propio dominio tiene dos. Es falsa la del sitio por debajo del dominio: en el esquema el sitio está arriba, antes del dominio."
  },
  {
   "id": "m6-q21",
   "seccion": "m6-s12",
   "tema": "GPO por defecto",
   "pide": "verdaderas",
   "sobre": "las GPO por defecto",
   "opciones": [
    {
     "t": "Existen dos GPO por defecto.",
     "v": true
    },
    {
     "t": "La Política por Defecto de Dominio define las políticas de cuentas para todo el dominio.",
     "v": true
    },
    {
     "t": "La de Dominio define las contraseñas y los bloqueos de cuentas, pero no el protocolo Kerberos.",
     "v": false
    },
    {
     "t": "La Política por Defecto de Controladores de Dominio define políticas de auditoría sobre los DC.",
     "v": true
    },
    {
     "t": "La de Controladores de Dominio define las contraseñas y los bloqueos de todo el dominio.",
     "v": false
    }
   ],
   "explicacion": "p18: hay dos GPO por defecto. La Política por Defecto de Dominio define las políticas de cuentas de todo el dominio (contraseñas, bloqueos de cuentas y protocolo Kerberos); la de Controladores de Dominio define la auditoría y los derechos o privilegios de usuarios sobre los DC. Es falsa la que excluye a Kerberos, porque es el tercer ítem de la lista. Es falsa la que asigna contraseñas y bloqueos a la de Controladores: eso es de la de Dominio."
  },
  {
   "id": "m6-q22",
   "seccion": "m6-s12",
   "tema": "GPO por defecto",
   "pide": "falsas",
   "sobre": "la Política por Defecto de Dominio y la de Controladores de Dominio",
   "opciones": [
    {
     "t": "La de Controladores de Dominio define derechos o privilegios de usuarios sobre los DC.",
     "v": true
    },
    {
     "t": "Existen tres GPO por defecto: la de dominio, la de controladores de dominio y la de sitio.",
     "v": false
    },
    {
     "t": "La de Dominio incluye las políticas de contraseñas, bloqueos de cuentas y protocolo Kerberos.",
     "v": true
    },
    {
     "t": "La de Dominio es la que define las políticas de auditoría sobre los controladores de dominio.",
     "v": false
    },
    {
     "t": "La Default Domain Policy aparece en la consola Group Policy Management colgada del dominio.",
     "v": true
    }
   ],
   "explicacion": "Se piden las falsas. Es falsa la de tres GPO por defecto: p18 dice que existen dos, y no hay una de sitio. Es falsa la que pone la auditoría de los DC en la de Dominio: eso lo define la Política por Defecto de Controladores de Dominio. Son verdaderas la de los derechos o privilegios sobre los DC, la de las tres políticas de cuentas y la de la Default Domain Policy en la GPMC, como se ve en las capturas de p12 y p14."
  },
  {
   "id": "m6-q23",
   "seccion": "m6-s13",
   "tema": "Filtrado de seguridad",
   "pide": "verdaderas",
   "sobre": "el filtrado de seguridad de las GPO",
   "opciones": [
    {
     "t": "Las GPO tienen una Access Control List.",
     "v": true
    },
    {
     "t": "Por defecto, los usuarios autenticados tienen \"permitir\" en la opción Aplicar Política de Grupos.",
     "v": true
    },
    {
     "t": "Por defecto, sólo Domain Admins tiene \"permitir\" en la opción Aplicar Política de Grupos.",
     "v": false
    },
    {
     "t": "Para seleccionar sólo determinados usuarios, se remueven los usuarios autenticados de la ACL.",
     "v": true
    },
    {
     "t": "Para seleccionar determinados usuarios, se agrega a la ACL un grupo local de dominio con \"permitir\".",
     "v": false
    }
   ],
   "explicacion": "p19: la GPO tiene una ACL y, por defecto, los usuarios autenticados tienen \"permitir\" en Aplicar Política de Grupos; para limitarla se los remueve y se agrega un grupo global o universal con \"permitir\". Es falsa la de Domain Admins: por defecto el permiso lo tienen los usuarios autenticados (Authenticated users, identidad especial de M3), no sólo un grupo administrativo. Es falsa la del grupo local de dominio: la diapositiva pide un grupo global o universal."
  },
  {
   "id": "m6-q24",
   "seccion": "m6-s13",
   "tema": "Limitar la aplicación de una GPO",
   "pide": "falsas",
   "sobre": "cómo limitar la aplicación de una GPO a ciertos usuarios",
   "opciones": [
    {
     "t": "Se agrega a la ACL un grupo global o universal con \"permitir\" en Aplicar Política de Grupos.",
     "v": true
    },
    {
     "t": "Basta con agregar el grupo a la ACL; no hace falta remover a los usuarios autenticados.",
     "v": false
    },
    {
     "t": "Para excluir un grupo puede cambiarse su permiso de Allow a Deny, como con IT_Users en el TP6.",
     "v": true
    },
    {
     "t": "El filtrado de seguridad se hace enlazando la GPO directamente al grupo de seguridad.",
     "v": false
    },
    {
     "t": "Los usuarios autenticados son un grupo de identidad especial, controlado por el sistema operativo.",
     "v": true
    }
   ],
   "explicacion": "Se piden las falsas. Es falsa la de no remover a los usuarios autenticados: si quedan con \"permitir\", la GPO se sigue aplicando a todos; p19 pide removerlos y después agregar el grupo. Es falsa la del enlace al grupo: las GPO no pueden enlazarse a grupos (p15), el filtrado se hace con la ACL. Son verdaderas la del grupo global o universal (p19), la del Deny para IT_Users (TP6, pestaña Delegation → Advanced) y la de la identidad especial (M3 p15)."
  },
  {
   "id": "m6-q25",
   "seccion": "m6-s14",
   "tema": "Almacén central",
   "pide": "verdaderas",
   "sobre": "el almacén central de políticas",
   "opciones": [
    {
     "t": "Es un repositorio central de archivos ADMX y ADML.",
     "v": true
    },
    {
     "t": "Está almacenado en SYSVOL.",
     "v": true
    },
    {
     "t": "Se crea automáticamente al promover el primer controlador de dominio del bosque.",
     "v": false
    },
    {
     "t": "Es detectado automáticamente por los Windows clientes y por Windows Server.",
     "v": true
    },
    {
     "t": "Está guardado en la base de datos de Active Directory, junto al Group Policy Container.",
     "v": false
    }
   ],
   "explicacion": "Las cuatro viñetas de p20: es un repositorio central de ADMX y ADML, está en SYSVOL, debe ser creado manualmente y es detectado automáticamente por los Windows clientes y Windows Server. Es falsa la de la creación automática al promover un DC: la diapositiva dice que se crea manualmente (lo automático es la detección). Es falsa la de la base de datos de AD: ahí está el Group Policy Container (p7), mientras que el almacén central está en SYSVOL."
  },
  {
   "id": "m6-q26",
   "seccion": "m6-s14",
   "tema": "Plantillas administrativas",
   "pide": "verdaderas",
   "sobre": "las plantillas administrativas",
   "opciones": [
    {
     "t": "Determinan qué configuraciones aparecerán y cómo serán agrupadas en el editor de GPO.",
     "v": true
    },
    {
     "t": "Se componen de un archivo .admx más un archivo .adml.",
     "v": true
    },
    {
     "t": "Sus configuraciones de políticas producen cambios en el registro de la PC o del servidor.",
     "v": true
    },
    {
     "t": "Se exportan a archivos .CAB para poder importarlas luego desde otros dominios.",
     "v": false
    },
    {
     "t": "Sus configuraciones modifican archivos del SYSVOL del cliente, y no su registro.",
     "v": false
    }
   ],
   "explicacion": "p21 dice que las plantillas administrativas determinan qué configuraciones aparecen y cómo se agrupan en el editor, y muestra .admx + .adml; p22 dice que sus políticas producen cambios en el registro (ejemplo: Prevent Access to Registry Editing Tools cambia un valor bajo HKLM). Es falsa la de los .CAB: esa exportación es de las Starter GPO (p11). Es falsa la del SYSVOL del cliente: SYSVOL está en los controladores de dominio, y el efecto de la plantilla es sobre el registro del equipo."
  },
  {
   "id": "m6-q27",
   "seccion": "m6-s15",
   "tema": "Modelo de capas",
   "pide": "verdaderas",
   "sobre": "el modelo de capas para mitigar los riesgos de seguridad",
   "opciones": [
    {
     "t": "La capa Datos se protege con ACL y cifrado.",
     "v": true
    },
    {
     "t": "La capa Red interna incluye segmentos de red, IPSec y NIDS.",
     "v": true
    },
    {
     "t": "La capa Host incluye refuerzo del SO, administración de revisiones, autenticación y HIDS.",
     "v": true
    },
    {
     "t": "La capa Aplicación se protege con ACL y con el cifrado de los datos de cada aplicación.",
     "v": false
    },
    {
     "t": "La capa Host se protege con segmentos de red, IPSec y NIDS.",
     "v": false
    }
   ],
   "explicacion": "Según el esquema de p24: Datos → ACL, cifrado; Aplicación → refuerzo de las aplicaciones, antivirus; Host → refuerzo del sistema operativo, administración de revisiones, autenticación, HIDS; Red interna → segmentos de red, IPSec, NIDS. Es falsa la que pone ACL y cifrado en Aplicación, porque esas medidas son de la capa Datos. Es falsa la que pone segmentos de red, IPSec y NIDS en Host: son de la Red interna (el del host es el HIDS)."
  },
  {
   "id": "m6-q28",
   "seccion": "m6-s15",
   "tema": "Capas del modelo",
   "pide": "falsas",
   "sobre": "las capas del modelo de seguridad",
   "opciones": [
    {
     "t": "El modelo tiene siete capas, desde las directivas y la concienciación hasta los datos.",
     "v": true
    },
    {
     "t": "La Seguridad física incluye guardias de seguridad, bloqueos y dispositivos de seguimiento.",
     "v": true
    },
    {
     "t": "El Perímetro incluye servidores de seguridad y sistemas de cuarentena en VPN.",
     "v": true
    },
    {
     "t": "El modelo tiene cinco capas: Perímetro, Red interna, Host, Aplicación y Datos.",
     "v": false
    },
    {
     "t": "Los programas de aprendizaje para los usuarios corresponden a la capa Aplicación.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. p24 tiene siete capas: Directivas, procedimientos y concienciación; Seguridad física; Perímetro; Red interna; Host; Aplicación; Datos. La de cinco capas deja afuera las dos externas, así que es falsa. Es falsa la de los programas de aprendizaje en Aplicación: corresponden a Directivas, procedimientos y concienciación. Son verdaderas las de Seguridad física (guardias, bloqueos, seguimiento) y Perímetro (servidores de seguridad, cuarentena en VPN)."
  },
  {
   "id": "m6-q29",
   "seccion": "m6-s16",
   "tema": "Mejores prácticas",
   "pide": "verdaderas",
   "sobre": "las mejores prácticas para incrementar la seguridad",
   "opciones": [
    {
     "t": "Aplicar todos los parches de seguridad disponibles sin pérdidas de tiempo.",
     "v": true
    },
    {
     "t": "Seguir siempre el principio de otorgar el menor privilegio posible.",
     "v": true
    },
    {
     "t": "Restringir el acceso físico al servidor, pero no el inicio de sesión en su consola.",
     "v": false
    },
    {
     "t": "Aplicar sólo los parches críticos, y después de un período de prueba prolongado.",
     "v": false
    }
   ],
   "explicacion": "p25 enumera cuatro prácticas: aplicar todos los parches sin pérdida de tiempo, otorgar el menor privilegio posible, restringir el inicio de sesión en la consola y restringir el acceso físico. Es falsa la del conector \"pero no\": la primera mitad es verdadera, pero la diapositiva también pide restringir el inicio de sesión en la consola. Es falsa la de \"sólo los parches críticos\" con un período de prueba: la diapositiva dice todos y sin pérdidas de tiempo."
  },
  {
   "id": "m6-q30",
   "seccion": "m6-s17",
   "tema": "Plantillas de seguridad",
   "pide": "verdaderas",
   "sobre": "las plantillas de seguridad",
   "opciones": [
    {
     "t": "Entre sus categorías están Políticas de Cuenta, Grupos Restringidos y Servicios de Sistema.",
     "v": true
    },
    {
     "t": "Entre sus categorías están Registro de Eventos, Registro y Sistema de Archivos.",
     "v": true
    },
    {
     "t": "Pueden distribuirse con Secedit.exe y también con Group Policy.",
     "v": true
    },
    {
     "t": "Entre sus categorías están las Plantillas Administrativas y las Preferencias.",
     "v": false
    },
    {
     "t": "Se distribuyen con Load Cabinet y Save Cabinet, desde el contenedor Starter GPO.",
     "v": false
    }
   ],
   "explicacion": "p26 lista siete categorías (Políticas de Cuenta, Políticas Locales, Registro de Eventos, Grupos Restringidos, Servicios de Sistema, Registro, Sistema de Archivos) y cinco formas de distribución (Secedit.exe, Security Template Snap-in, Security Configuration Wizard, Group Policy, Security Compliance Manager). Es falsa la de Plantillas Administrativas y Preferencias: son partes de una GPO, no categorías de plantillas de seguridad. Es falsa la de Load/Save Cabinet: es como se importan y exportan las Starter GPO (p11)."
  },
  {
   "id": "m6-q31",
   "seccion": "m6-s18",
   "tema": "Derechos y opciones de seguridad",
   "pide": "verdaderas",
   "sobre": "los derechos de usuario y las opciones de seguridad",
   "opciones": [
    {
     "t": "Los tipos de derechos de usuario son los privilegios y los derechos de inicio de sesión.",
     "v": true
    },
    {
     "t": "Allow log on locally y Back up files and directories son ejemplos de derechos de usuario.",
     "v": true
    },
    {
     "t": "Rename administrator account y Restrict CD Rom Access son ejemplos de derechos de usuario.",
     "v": false
    },
    {
     "t": "Las opciones de seguridad incluyen el control de cuentas de usuario y las formas de instalar drivers.",
     "v": true
    },
    {
     "t": "Add Workstation to domain es una opción de seguridad, igual que Do not display last user name.",
     "v": false
    }
   ],
   "explicacion": "p27 da los dos tipos de derechos (privilegios y derechos de inicio de sesión) y ejemplos como Allow log on locally, Back up files and directories y Add Workstation to domain. p28 lista las opciones de seguridad, entre ellas el control de cuentas de usuario y las formas de instalar drivers. Es falsa la que pone Rename administrator account y Restrict CD Rom Access como derechos: son ejemplos de opciones de seguridad (p28). Es falsa la de Add Workstation to domain como opción: es un derecho de usuario (p27)."
  },
  {
   "id": "m6-q32",
   "seccion": "m6-s18",
   "tema": "Opciones de seguridad",
   "pide": "falsas",
   "sobre": "las opciones de seguridad",
   "opciones": [
    {
     "t": "Permiten configurar los nombres de la cuenta de administrador e invitado.",
     "v": true
    },
    {
     "t": "Permiten configurar el acceso a los dispositivos de CD y DVD.",
     "v": true
    },
    {
     "t": "Permiten configurar la firma digital en los datos.",
     "v": true
    },
    {
     "t": "Incluyen los derechos de inicio de sesión, como Allow log on locally.",
     "v": false
    },
    {
     "t": "Prompt user to change password before expiration es un ejemplo de opción de seguridad.",
     "v": true
    }
   ],
   "explicacion": "Se piden las falsas y hay una sola. Allow log on locally es un ejemplo de derecho de usuario (p27), y los derechos de inicio de sesión son uno de los dos tipos de derechos, no una opción de seguridad. Las demás salen de p28: las opciones de seguridad configuran los nombres de las cuentas de administrador e invitado, el acceso a CD y DVD y la firma digital en los datos, y Prompt user to change password before expiration figura entre sus ejemplos."
  },
  {
   "id": "m6-q33",
   "seccion": "m6-s19",
   "tema": "UAC",
   "pide": "verdaderas",
   "sobre": "el Control de Cuentas de Usuario (UAC)",
   "opciones": [
    {
     "t": "Es una característica del SO que solicita credenciales de Administrador cuando la tarea lo requiere.",
     "v": true
    },
    {
     "t": "Permite a los usuarios realizar tareas cotidianas sin estar logeados como administrador.",
     "v": true
    },
    {
     "t": "Solicita credenciales de Administrador en cada inicio de sesión, aunque la tarea no lo requiera.",
     "v": false
    },
    {
     "t": "Es una característica del Windows Firewall que bloquea los programas que no tienen regla.",
     "v": false
    },
    {
     "t": "Es una de las áreas que se configuran entre las opciones de seguridad.",
     "v": true
    }
   ],
   "explicacion": "p29 define UAC como una característica del sistema operativo que solicita las credenciales de Administrador cuando la tarea a ejecutar lo requiere, y que permite hacer tareas cotidianas sin estar logeado como administrador; p28 lo incluye entre las opciones de seguridad. Es falsa la de \"en cada inicio de sesión\": UAC pide credenciales sólo cuando la tarea lo requiere. Es falsa la del firewall: UAC es del sistema operativo, y el firewall es un cortafuegos que permite o deniega tráfico (p34)."
  },
  {
   "id": "m6-q34",
   "seccion": "m6-s20",
   "tema": "Auditoría",
   "pide": "verdaderas",
   "sobre": "las estrategias de auditoría",
   "opciones": [
    {
     "t": "La auditoría registra los eventos en el log de seguridad.",
     "v": true
    },
    {
     "t": "Se configuran los tipos de objetos a auditar junto a los tipos de auditoría: exitosa o fallida.",
     "v": true
    },
    {
     "t": "Para auditar el acceso a objetos hay que configurarlo también en cada uno de los objetos a auditar.",
     "v": true
    },
    {
     "t": "La auditoría registra los eventos en el log de sistema, junto a los errores de los servicios.",
     "v": false
    },
    {
     "t": "Para auditar el acceso a objetos alcanza con habilitarlo en la GPO, sin configurar cada objeto.",
     "v": false
    }
   ],
   "explicacion": "p30: la auditoría registra eventos en el log de seguridad; se configuran los tipos de objetos junto con el tipo de auditoría (exitosa o fallida); y para el acceso a objetos hay que hacer configuraciones extra en cada objeto (por ejemplo la carpeta usuarios). Es falsa la del log de sistema: es el log de seguridad (en el TP6 se revisa Windows Logs → Security). Es falsa la de \"alcanza con la GPO\": la diapositiva dice que en ese caso hay que configurar cada uno de los objetos."
  },
  {
   "id": "m6-q35",
   "seccion": "m6-s21",
   "tema": "Grupos restringidos",
   "pide": "falsas",
   "sobre": "la restricción de miembros en los grupos",
   "opciones": [
    {
     "t": "A través de las GPO se puede controlar a los miembros de un grupo.",
     "v": true
    },
    {
     "t": "Para un grupo local, la GPO se aplica a la OU que contiene la cuenta de computadora.",
     "v": true
    },
    {
     "t": "Para un grupo de AD DS, la GPO se aplica a la OU de los Controladores de Dominio.",
     "v": true
    },
    {
     "t": "Para un grupo de AD DS, la GPO se aplica al contenedor Users, donde están las cuentas.",
     "v": false
    },
    {
     "t": "Para un grupo local, la GPO se enlaza al contenedor Computers donde está la computadora.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. p31: con GPO se controla a los miembros de un grupo; para un grupo de la computadora local, la GPO se aplica a la OU que contiene la cuenta de computadora; para un grupo de AD DS, a la OU de los Controladores de Dominio. Son falsas las de Users y Computers: además de no ser lo que dice p31, son contenedores a los que una GPO no puede enlazarse (p15)."
  },
  {
   "id": "m6-q36",
   "seccion": "m6-s22",
   "tema": "Política de cuentas",
   "pide": "verdaderas",
   "sobre": "los valores por defecto de la política de cuentas",
   "opciones": [
    {
     "t": "La vida máxima de la contraseña (Max password age) es de 42 días.",
     "v": true
    },
    {
     "t": "La longitud mínima de la contraseña (Min password length) es de 7 caracteres.",
     "v": true
    },
    {
     "t": "El umbral de bloqueo (Lockout threshold) es de 5 intentos de inicio inválidos.",
     "v": false
    },
    {
     "t": "Guardar la contraseña con cifrado reversible está deshabilitado (disabled).",
     "v": true
    },
    {
     "t": "La vida mínima de la contraseña (Min password age) es de 0 días.",
     "v": false
    }
   ],
   "explicacion": "La tabla de p32 da los valores por defecto: Max password age 42 days, Min password age 1 day, Min password length 7 characters, Complex Password enabled, Store password using reversible encryption disabled; Lockout threshold 0 invalid logon attempts, y duración y reinicio del bloqueo not defined. Es falsa la del umbral de 5 intentos (es 0). Es falsa la de la vida mínima de 0 días (es 1 día)."
  },
  {
   "id": "m6-q37",
   "seccion": "m6-s22",
   "tema": "Política de cuentas",
   "pide": "falsas",
   "sobre": "la política de cuentas",
   "opciones": [
    {
     "t": "Mitiga el intento de robo de contraseñas con diccionarios o herramientas de fuerza bruta.",
     "v": true
    },
    {
     "t": "Las políticas de Kerberos sólo pueden aplicarse a nivel de dominio.",
     "v": true
    },
    {
     "t": "Kerberos puede aplicarse a nivel de dominio y también a nivel de unidad organizacional.",
     "v": false
    },
    {
     "t": "Por defecto, la exigencia de contraseña compleja (Complex Password) está deshabilitada.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. p32: las políticas de cuentas mitigan el robo de contraseñas por diccionario o fuerza bruta; Account lockout controla cuántos intentos incorrectos se pueden hacer; Kerberos es un subconjunto de la política de seguridad del dominio y sólo puede aplicarse a nivel de dominio. Es falsa la de Kerberos en una OU, porque contradice el \"only at the domain level\". Es falsa la de Complex Password deshabilitada: por defecto está enabled."
  },
  {
   "id": "m6-q38",
   "seccion": "m6-s23",
   "tema": "SRP",
   "pide": "verdaderas",
   "sobre": "las Políticas de Restricción de Software (SRP)",
   "opciones": [
    {
     "t": "Permiten a los administradores definir qué aplicaciones se ejecutan en la estación de trabajo cliente.",
     "v": true
    },
    {
     "t": "Pueden basarse en hash, certificados, camino del archivo de ejecución o zona.",
     "v": true
    },
    {
     "t": "Se configuran en cada equipo por separado, porque no pueden distribuirse con GPO.",
     "v": false
    },
    {
     "t": "Pueden basarse en el hash y en certificados, pero no en la zona.",
     "v": false
    },
    {
     "t": "Se aplican a través de las reglas del Windows Firewall con seguridad avanzada.",
     "v": false
    }
   ],
   "explicacion": "p33: las SRP permiten definir qué aplicaciones se van a ejecutar en el cliente, se basan en cuatro criterios (hash, certificados, camino del archivo de ejecución, zona) y son aplicadas a través de políticas de grupo. Es falsa la de \"cada equipo por separado\": se aplican con GPO. Es falsa la que excluye la zona: es uno de los cuatro criterios. Es falsa la del Windows Firewall: el firewall permite o deniega tráfico de red (p34), no controla qué aplicaciones se ejecutan."
  },
  {
   "id": "m6-q39",
   "seccion": "m6-s24",
   "tema": "Windows Firewall y perfiles",
   "pide": "verdaderas",
   "sobre": "Windows Firewall con seguridad avanzada y sus perfiles",
   "opciones": [
    {
     "t": "Es un cortafuegos stateful basado en host.",
     "v": true
    },
    {
     "t": "Permite o deniega el tráfico hacia o desde el servidor en base a configuraciones.",
     "v": true
    },
    {
     "t": "Sus perfiles son Dominio, Público y Privado.",
     "v": true
    },
    {
     "t": "Se pueden tener múltiples perfiles activos.",
     "v": true
    },
    {
     "t": "Por defecto bloquea las conexiones salientes que no coinciden con ninguna regla.",
     "v": false
    }
   ],
   "explicacion": "p34 define Windows Firewall como un cortafuegos stateful basado en host que permite o deniega el tráfico hacia o desde el servidor; p35 dice que los perfiles son Dominio, Público y Privado y que se pueden tener múltiples perfiles activos. Es falsa la de las salientes: la captura de p34 muestra, en los tres perfiles, que las conexiones entrantes que no coinciden con una regla se bloquean y las salientes que no coinciden se permiten."
  },
  {
   "id": "m6-q40",
   "seccion": "m6-s25",
   "tema": "Conexiones seguras y despliegue",
   "pide": "falsas",
   "sobre": "las reglas de conexión segura y el despliegue de reglas de firewall",
   "opciones": [
    {
     "t": "Las reglas de conexión segura autentican dos computadoras antes de que intercambien información.",
     "v": true
    },
    {
     "t": "Las reglas del firewall permiten tráfico, pero no lo aseguran.",
     "v": true
    },
    {
     "t": "Las reglas de seguridad aseguran el tráfico aunque no exista una regla de firewall que lo permita.",
     "v": false
    },
    {
     "t": "Las reglas de firewall pueden desplegarse con políticas de grupo o exportándolas e importándolas.",
     "v": true
    },
    {
     "t": "Las reglas de conexión segura usan intercambio de claves y autenticación, pero nunca encriptación.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. p36: las reglas de seguridad aseguran el tráfico, pero sólo si hay una regla de firewall previamente configurada; por eso es falsa la que dice que funcionan sin ella. También es falsa la de \"nunca encriptación\": la diapositiva dice intercambio de claves, autenticación, integridad y encriptación de datos (opcional), o sea que puede usarse. Son verdaderas la autenticación de las dos computadoras (p36), que las reglas del firewall permiten pero no aseguran (p36) y el despliegue por GPO o exportando e importando (p37)."
  },
  {
   "id": "m6-r01",
   "seccion": "m6-sp",
   "tema": "Políticas distintas por sector",
   "pide": "cuales",
   "sobre": "Una empresa necesita que a los usuarios de Ventas se les oculte el Panel de control, que a los de Depósito se les mapee una impresora de red y que a los de Sistemas no se les aplique ninguna de esas restricciones. ¿Qué componente o componentes de Active Directory recomienda implementar?",
   "opciones": [
    {
     "t": "Unidades organizacionales por sector, con las cuentas de cada sector ubicadas en su OU y una GPO distinta enlazada a cada una.",
     "v": true
    },
    {
     "t": "Un bosque por sector, porque permite agrupar directamente las cuentas de cada sector y asignarles políticas individuales.",
     "v": false
    },
    {
     "t": "Un árbol de dominio con un dominio por sector, donde en cada dominio se apliquen las políticas solicitadas.",
     "v": false
    },
    {
     "t": "Un grupo global de dominio por cada sector, al que se le enlaza la GPO con las restricciones del sector.",
     "v": false
    }
   ],
   "explicacion": "La correcta es la de unidades organizacionales con una GPO distinta cada una: es lo que el profesor dijo que hubiera estado bien en el parcial, \"crear las unidades organizacionales y asignarles las políticas diferentes\", y meter en cada OU las cuentas que correspondan. El bosque y el árbol son componentes de otro ámbito: \"Hermoso un árbol de dominio, pero no es lo que te pide esto\"; además no se asignan políticas individuales a las cuentas. El grupo global no recibe enlaces de GPO: según la consulta, las políticas no se asignan a grupos (los grupos sólo filtran)."
  },
  {
   "id": "m6-r02",
   "seccion": "m6-s17",
   "tema": "Distribución de plantillas de seguridad",
   "pide": "cuales",
   "sobre": "Un administrador preparó una plantilla de seguridad para sus servidores de archivos y quiere aplicarla a todos. ¿Con cuál o cuáles de las siguientes herramientas puede distribuirla, según la unidad?",
   "opciones": [
    {
     "t": "Con Secedit.exe o con el Security Template Snap-in.",
     "v": true
    },
    {
     "t": "Con Group Policy, aplicando la plantilla a través de una GPO.",
     "v": true
    },
    {
     "t": "Con Security Compliance Manager o con Security Configuration Wizard.",
     "v": true
    },
    {
     "t": "Con gpupdate /force, que copia la plantilla a todos los servidores.",
     "v": false
    },
    {
     "t": "Con Load Cabinet, desde el contenedor Starter GPO de la consola.",
     "v": false
    }
   ],
   "explicacion": "Las tres correctas juntan las cinco formas de distribución que lista p26: Secedit.exe, Security Template Snap-in, Security Configuration Wizard, Group Policy y Security Compliance Manager. gpupdate /force existe pero hace otra cosa: fuerza la actualización de las GPO en un equipo (p16 y TP6); no distribuye plantillas por sí mismo. Load Cabinet también existe y es de otro tema: importa Starter GPO desde un archivo .CAB en el contenedor Starter GPO (p11)."
  },
  {
   "id": "m6-r03",
   "seccion": "m6-sp",
   "tema": "GPC y GPT: dónde quedan",
   "pide": "cuales",
   "sobre": "Un administrador crea y edita una GPO de dominio desde la consola de administración instalada en su notebook, la enlaza a una OU y después apaga la notebook. ¿Cuál de las siguientes afirmaciones describe correctamente qué pasa con la GPO?",
   "opciones": [
    {
     "t": "Se sigue aplicando, porque el GPC quedó en la base de datos de Active Directory y el GPT en SYSVOL, que se replica entre los controladores de dominio.",
     "v": true
    },
    {
     "t": "Deja de aplicarse hasta que la notebook se encienda, porque los dos componentes quedaron en el equipo donde se creó.",
     "v": false
    },
    {
     "t": "Se sigue aplicando sólo en los clientes que ya la recibieron, porque el GPC queda guardado en cada equipo cliente.",
     "v": false
    },
    {
     "t": "Se sigue aplicando porque el GPC y el GPT se copiaron a SYSVOL, el único lugar donde se almacena una GPO de dominio.",
     "v": false
    }
   ],
   "explicacion": "Es correcta la que dice que se sigue aplicando porque el GPC está en la base de datos de AD y el GPT en SYSVOL: es la diapositiva p7 y lo que el profesor marcó como verdadero en el parcial. La del equipo donde se creó la GPO es el distractor que eligió un alumno y que el profesor descartó: la consola no guarda la GPO. La del GPC en cada cliente pone el componente en un lugar equivocado: el cliente consulta el GPC, no lo almacena. La de \"el único lugar es SYSVOL\" acierta en que se sigue aplicando pero da una razón falsa: el GPC no está en SYSVOL, y una opción con la razón equivocada se marca como incorrecta."
  },
  {
   "id": "m6-r04",
   "seccion": "m6-s6",
   "tema": "Preferencias en GPO",
   "pide": "cuales",
   "sobre": "Un administrador usa Preferencias de una GPO de dominio para mapear la impresora del sector a los usuarios de la OU Compras. ¿Cuál o cuáles de las siguientes afirmaciones sobre esa configuración son correctas?",
   "opciones": [
    {
     "t": "Los clientes pueden revertir la configuración, porque las Preferencias no son forzadas (not enforced).",
     "v": true
    },
    {
     "t": "Si la GPO deja de aplicarse, la configuración de la impresora no se remueve de los clientes.",
     "v": true
    },
    {
     "t": "Se aplica siempre por única vez, sin posibilidad de configurar intervalos de refresco.",
     "v": false
    },
    {
     "t": "Podría haberla hecho igual con Preferencias en la GPO local de cada equipo de Compras.",
     "v": false
    },
    {
     "t": "Las Preferencias sólo pueden destinarse a computadoras, por eso la impresora queda en el equipo.",
     "v": false
    }
   ],
   "explicacion": "Son correctas la de que el cliente puede revertirla (not enforced) y la de que la configuración no se remueve cuando la GPO deja de aplicarse: las dos son características textuales de p9. La de \"siempre por única vez\" es un absoluto falso: se aplican por única vez o en intervalos de refresco configurables. La de la GPO local choca con \"No pueden ser usadas en GPO locales\". La de sólo computadoras también es falsa: están destinadas a computadoras o a usuarios, y la captura p10 mapea la impresora desde Configuración de usuario."
  },
  {
   "id": "m6-r05",
   "seccion": "m6-s19",
   "tema": "Control de Cuentas de Usuario (UAC)",
   "pide": "cuales",
   "sobre": "Una empresa quiere que sus usuarios trabajen el día a día sin estar logeados como administradores y que sólo se pidan credenciales de administrador cuando haga falta. ¿Cuál o cuáles de las siguientes afirmaciones sobre UAC son correctas?",
   "opciones": [
    {
     "t": "Es una característica del sistema operativo que solicita las credenciales de Administrador cuando la tarea lo requiere.",
     "v": true
    },
    {
     "t": "Le permite a los usuarios realizar sus tareas cotidianas en el equipo sin necesidad de estar logeados como administrador.",
     "v": true
    },
    {
     "t": "Solicita las credenciales de Administrador en cada inicio de sesión del usuario, aunque la tarea que va a realizar después no lo requiera.",
     "v": false
    },
    {
     "t": "Es un tipo de regla del Windows Firewall que bloquea los programas que no coinciden con ninguna regla.",
     "v": false
    }
   ],
   "explicacion": "Las dos primeras son la definición textual de p29: característica del sistema operativo que pide credenciales de administrador cuando la tarea lo requiere y que permite tareas cotidianas sin ser administrador. La de cada inicio de sesión contradice el \"cuando la tarea a ejecutar así lo requiere\". La del Windows Firewall cambia de categoría: UAC es del sistema operativo y se configura entre las opciones de seguridad (p28); el firewall filtra tráfico, no pide credenciales."
  },
  {
   "id": "m6-r06",
   "seccion": "m6-sp",
   "tema": "Cuentas movidas a una OU heredan las GPO",
   "pide": "cuales",
   "sobre": "En la OU Depósito ya hay tres GPO enlazadas que funcionan bien. Llegan dos empleados nuevos y el administrador mueve sus cuentas de usuario y de computadora a esa OU. ¿Qué acción o acciones adicionales hacen falta para que se les apliquen las tres GPO?",
   "opciones": [
    {
     "t": "Ninguna: al mover las cuentas a la OU, por defecto heredan el permiso de ejecutar las políticas que están enlazadas a esa OU.",
     "v": true
    },
    {
     "t": "Volver a enlazar las tres GPO a la OU, porque cada enlace alcanza sólo a las cuentas que ya estaban en la OU al momento de crearlo.",
     "v": false
    },
    {
     "t": "Agregar cada una de las cuentas nuevas a la ACL de cada GPO, con el permiso permitir en la opción Aplicar Política de Grupos.",
     "v": false
    },
    {
     "t": "Ubicar las cuentas en un grupo global y enlazar ese grupo a las tres GPO, porque las GPO no alcanzan a cuentas sueltas.",
     "v": false
    }
   ],
   "explicacion": "No hace falta nada más: el profesor lo dijo textual, \"Tenés que agarrar y mover la cuenta de computadora y la cuenta de usuario a la unidad organizacional, nada más, una sola vez\", y al moverlas \"por default heredan\". Reenlazar las GPO es innecesario: el enlace es al contenedor, no a las cuentas que había. Agregar cada cuenta a la ACL tampoco hace falta, porque por defecto los usuarios autenticados ya tienen permitir en Aplicar Política de Grupos (p19). Enlazar un grupo a las GPO choca con la consulta: a las políticas no se les asignan grupos."
  },
  {
   "id": "m6-r07",
   "seccion": "m6-s13",
   "tema": "Qué papel tienen los grupos en una GPO",
   "pide": "cuales",
   "sobre": "Durante una capacitación, un técnico afirma que \"a las GPO se les asignan grupos\". ¿Cuál o cuáles de las siguientes afirmaciones sobre el papel de los grupos en la aplicación de una GPO son correctas?",
   "opciones": [
    {
     "t": "Los grupos filtran: si una cuenta está en un grupo sin permiso para ejecutar la política, esa cuenta no la ejecuta.",
     "v": true
    },
    {
     "t": "Por defecto, en la ACL de la GPO, los usuarios autenticados tienen configurado permitir en la opción Aplicar Política de Grupos.",
     "v": true
    },
    {
     "t": "Una GPO se enlaza a un grupo global igual que a una OU y alcanza a todos los miembros de ese grupo global.",
     "v": false
    },
    {
     "t": "Para filtrar sólo se usan grupos de distribución, porque son los que no tienen permisos sobre los recursos.",
     "v": false
    },
    {
     "t": "Si las cuentas ya están en un grupo, no hace falta ubicarlas en ninguna unidad organizacional para aplicarles políticas distintas.",
     "v": false
    }
   ],
   "explicacion": "Son correctas la del filtrado, que es lo que explicó el profesor (\"lo podés poner dentro de grupos que no tengan permiso para ejecutar la política\"), y la de los usuarios autenticados con permitir por defecto (p19). La del enlace a un grupo global es justo lo que el profesor negó: las políticas se aplican a cuentas de usuario o de computadora y se enlazan a OU. La de los grupos de distribución mezcla conceptos de M3: sirven \"únicamente\" para correo y no se usan en ACL; p19 habla de grupos global o universal. La última hace del grupo un reemplazo de la OU, que es lo que el profesor descartó."
  },
  {
   "id": "m6-r08",
   "seccion": "m6-s11",
   "tema": "Orden de procesamiento de las GPO",
   "pide": "cuales",
   "sobre": "Un usuario tiene su cuenta en la OU Cobranzas, que es hija de la OU Administración, en el dominio empresa.com, e inicia sesión en una PC del sitio Tucumán. Las cuatro ubicaciones tienen GPO, además de la GPO local de la PC. ¿Cuál de las siguientes afirmaciones describe correctamente el orden de procesamiento?",
   "opciones": [
    {
     "t": "Primero la GPO local, después la del sitio Tucumán, la del dominio, la de la OU Administración y por último la de Cobranzas.",
     "v": true
    },
    {
     "t": "Primero la de la OU Cobranzas, después la de la OU Administración, la del dominio, la del sitio y por último la GPO local.",
     "v": false
    },
    {
     "t": "Primero la GPO local, después la del dominio, la del sitio Tucumán, la de la OU Administración y por último la de Cobranzas.",
     "v": false
    },
    {
     "t": "Primero la GPO local, después la del sitio, la del dominio y la de la OU Cobranzas; la OU padre no se procesa para esa cuenta.",
     "v": false
    }
   ],
   "explicacion": "El orden de p17 es local, sitio, dominio y OU, y dentro de las OU de la padre a la hija: por eso es correcta la secuencia local, sitio Tucumán, dominio, Administración, Cobranzas. La que empieza por Cobranzas es la secuencia invertida. La que pone el dominio antes que el sitio cambia un nivel de lugar. La que saltea la OU padre es falsa porque se procesan todos los niveles en orden; la flecha de p17 baja de la OU a sus OU hijas."
  },
  {
   "id": "m6-r09",
   "seccion": "m6-s22",
   "tema": "Valores por defecto de la política de cuentas",
   "pide": "cuales",
   "sobre": "En un dominio recién creado nadie modificó la política de cuentas. ¿Cuál o cuáles de los siguientes valores por defecto son correctos según la unidad?",
   "opciones": [
    {
     "t": "Duración máxima de la contraseña: 42 días.",
     "v": true
    },
    {
     "t": "Longitud mínima de la contraseña: 7 caracteres.",
     "v": true
    },
    {
     "t": "Umbral de bloqueo: 0 intentos de inicio fallidos.",
     "v": true
    },
    {
     "t": "Guardar contraseña con cifrado reversible: activo.",
     "v": false
    },
    {
     "t": "Duración mínima de la contraseña: 0 días.",
     "v": false
    }
   ],
   "explicacion": "Los valores de la tabla de p32 son: Max password age 42 days, Min password age 1 day, Min password length 7 characters, Complex Password enabled, reversible encryption disabled y Lockout threshold 0 invalid logon attempts. Por eso son correctas 42 días, 7 caracteres y 0 intentos. El cifrado reversible por defecto está deshabilitado, no activo. La duración mínima es 1 día, no 0: es la típica mutación de un número de la diapositiva."
  },
  {
   "id": "m6-r10",
   "seccion": "m6-sp",
   "tema": "Precedencia de varias GPO en la misma OU",
   "pide": "cuales",
   "sobre": "En la OU Ventas hay tres GPO enlazadas y dos de ellas configuran de forma distinta el mismo setting. ¿Cuál de las siguientes afirmaciones describe correctamente cuál de las dos configuraciones termina valiendo?",
   "opciones": [
    {
     "t": "Se ejecutan de la de mayor valor a la de menor y, como en conflicto vale la última ejecutada, prevalece la primera de la lista.",
     "v": true
    },
    {
     "t": "Se ejecutan de la primera de la lista a la última y prevalece la primera de la lista, porque fue la primera GPO en aplicarse en la OU.",
     "v": false
    },
    {
     "t": "Si dos GPO enlazadas a una misma OU configuran el mismo setting en conflicto, no se aplica ninguna de las dos.",
     "v": false
    },
    {
     "t": "Vale la GPO que se creó primero en el dominio, sin importar el orden en que quedaron enlazadas a la OU Ventas.",
     "v": false
    }
   ],
   "explicacion": "Es correcta la que reproduce la respuesta del profesor: \"se va ejecutando la de mayor valor, mayor, mayor, hasta que queda la primera de ellas es la que tiene precedencia\" y \"si hay conflicto, vale la última que se ejecuta\". La que dice que se ejecutan de la primera a la última invierte el orden y además contradice la regla de la última ejecutada. Que no se aplique ninguna no tiene sustento: el conflicto se resuelve, no anula. La fecha de creación de la GPO no interviene en la precedencia; cuenta el orden en la lista de la OU."
  },
  {
   "id": "m6-r11",
   "seccion": "m6-s13",
   "tema": "Aplicar una GPO sólo a un grupo de usuarios",
   "pide": "cuales",
   "sobre": "Una empresa quiere que a los integrantes del grupo global Contadores se les oculte el Panel de control mediante una GPO, sin afectar al resto de los usuarios. ¿Cuál o cuáles de las siguientes soluciones son correctas?",
   "opciones": [
    {
     "t": "Ubicar las cuentas de usuario de los contadores en una unidad organizacional propia y enlazar la GPO a esa unidad organizacional.",
     "v": true
    },
    {
     "t": "Enlazar la GPO directamente al grupo global Contadores, ya que las GPO se aplican a los grupos que contienen a las cuentas.",
     "v": false
    },
    {
     "t": "Enlazar la GPO al contenedor Users, que es donde quedan por defecto las cuentas de usuario de los contadores del dominio.",
     "v": false
    },
    {
     "t": "Enlazar la GPO al dominio, quitar a los usuarios autenticados de la ACL de la GPO y darle al grupo Contadores permitir en Aplicar Política de Grupos.",
     "v": true
    },
    {
     "t": "Dar al grupo Contadores permitir en Aplicar Política de Grupos, dejando a los usuarios autenticados con su permiso por defecto en la ACL.",
     "v": false
    }
   ],
   "explicacion": "Hay dos caminos correctos. Ubicar las cuentas en una OU y enlazar ahí la GPO es la respuesta del profesor en la consulta. Enlazarla al dominio, sacar a los usuarios autenticados y dar permitir al grupo global es el filtrado de seguridad de p19, donde el grupo filtra pero no recibe el enlace. Enlazar la GPO al grupo es falso: \"No, grupos no. Tenés cuentas de computadora o cuentas de usuario\", y Grupos está entre los contenedores no enlazables. El contenedor Users tampoco admite enlaces (p15). Dar permitir al grupo sin sacar a los usuarios autenticados queda incompleto: la GPO se seguiría aplicando a todos."
  },
  {
   "id": "m6-r12",
   "seccion": "m6-s14",
   "tema": "Almacén central",
   "pide": "cuales",
   "sobre": "Varios administradores editan GPO desde distintos equipos y ven plantillas administrativas diferentes. Deciden implementar un almacén central. ¿Cuál o cuáles de las siguientes afirmaciones sobre el almacén central son correctas?",
   "opciones": [
    {
     "t": "Es un repositorio central de archivos ADMX y ADML que se guarda en la carpeta SYSVOL del dominio.",
     "v": true
    },
    {
     "t": "Se crea solo cuando se promueve el primer controlador de dominio, así que únicamente hay que completarlo.",
     "v": false
    },
    {
     "t": "Hay que configurar cada equipo cliente y cada servidor para que lo use, porque no lo detectan por sí solos.",
     "v": false
    },
    {
     "t": "Contiene las Starter GPO exportadas como archivos .CAB, para que cualquier dominio pueda importarlas.",
     "v": false
    }
   ],
   "explicacion": "Sólo es correcta la definición: repositorio central de ADMX y ADML almacenado en SYSVOL (p20). La de que se crea solo al promover el DC es falsa: \"Debe ser creado manualmente\". La de configurar cada equipo invierte otra viñeta: \"Es detectado automáticamente por los sistemas operativos Windows clientes y Windows Server\". La de los .CAB mezcla un atributo de las Starter GPO (p11), que se exportan con Save Cabinet y no tienen relación con el almacén central."
  },
  {
   "id": "m6-r13",
   "seccion": "m6-s10",
   "tema": "Aplicación y actualización de las GPO",
   "pide": "cuales",
   "sobre": "Una GPO con settings en Computer Configuration y en User Configuration está enlazada a una OU que tiene cuentas de computadora y de usuario. ¿Cuál o cuáles de las siguientes afirmaciones sobre cuándo se aplica son correctas?",
   "opciones": [
    {
     "t": "Las configuraciones de la computadora se aplican en el arranque del equipo.",
     "v": true
    },
    {
     "t": "Las configuraciones de los usuarios se aplican en el login de cada usuario.",
     "v": true
    },
    {
     "t": "Las configuraciones de seguridad se actualizan cada 16 horas en los equipos.",
     "v": true
    },
    {
     "t": "Las de los usuarios se aplican en el arranque, antes que las del equipo.",
     "v": false
    },
    {
     "t": "Las GPO no se actualizan a mano: hay que reiniciar los equipos.",
     "v": false
    }
   ],
   "explicacion": "Las tres primeras son textuales de p16: la PC en el arranque, los usuarios en el login y la seguridad cada 16 horas. La de los usuarios en el arranque cruza los momentos: el arranque es de la configuración del equipo. La que dice que no se actualizan a mano es un absoluto falso: la misma diapositiva da gpupdate e Invoke-Gpupdate, y desde Windows 2012 se pueden actualizar en forma remota."
  },
  {
   "id": "m6-r14",
   "seccion": "m6-s13",
   "tema": "Excluir una cuenta de una GPO enlazada a su OU",
   "pide": "cuales",
   "sobre": "En la OU Soporte hay una GPO que quita el comando Ejecutar del menú Inicio. Uno de los usuarios de esa OU es un pseudo-administrador que necesita conservar ese comando y debe seguir en la OU. ¿Cuál o cuáles de las siguientes soluciones cumplen lo pedido?",
   "opciones": [
    {
     "t": "Ponerlo en un grupo de seguridad y, en los permisos de la GPO, denegar a ese grupo la opción Aplicar Política de Grupos, sin sacarlo de la OU.",
     "v": true
    },
    {
     "t": "Deshabilitar el enlace de la GPO en la OU Soporte, porque al deshabilitar un enlace se remueven las configuraciones sólo para la cuenta que se elija.",
     "v": false
    },
    {
     "t": "Borrar el enlace de la GPO en la OU Soporte, porque al borrar un enlace también se borra la GPO y deja de aplicarse sólo a esa cuenta.",
     "v": false
    },
    {
     "t": "Mover su cuenta al contenedor Users y enlazar ahí una GPO que le devuelva el comando Ejecutar, dejando la GPO de la OU como está.",
     "v": false
    }
   ],
   "explicacion": "Cumple sólo la de denegar Aplicar Política de Grupos a un grupo que lo contenga: es el ejemplo del pseudo-administrador del profesor y el procedimiento del TP6 (Deny para IT_Users). Deshabilitar el enlace remueve las configuraciones de todo el contenedor, no de una cuenta (p15). Borrar el enlace tiene dos errores: no borra la GPO (p15) y tampoco afectaría a una sola cuenta. Mover la cuenta al contenedor Users contradice el caso, que pide que siga en la OU, y además Users no admite enlaces de GPO."
  },
  {
   "id": "m6-r15",
   "seccion": "m6-s21",
   "tema": "Restricción de miembros en los grupos",
   "pide": "cuales",
   "sobre": "Un administrador quiere controlar por GPO quiénes son miembros del grupo Administradores local de sus servidores de archivos y quiénes son miembros de un grupo de AD DS. ¿Cuál o cuáles de las siguientes formas de aplicar la GPO son correctas?",
   "opciones": [
    {
     "t": "Para el grupo local, aplicar la GPO a la unidad organizacional que contiene las cuentas de computadora de esos servidores.",
     "v": true
    },
    {
     "t": "Para cualquier grupo de AD DS, aplicar la GPO en la unidad organizacional de los Controladores de Dominio del dominio.",
     "v": true
    },
    {
     "t": "Para el grupo de AD DS, aplicar la GPO al contenedor Users, que es donde se guardan por defecto los grupos y las cuentas del dominio.",
     "v": false
    },
    {
     "t": "Para el grupo local, aplicar la GPO al contenedor Computers, que es donde quedan las cuentas de computadora.",
     "v": false
    }
   ],
   "explicacion": "Las dos correctas son la regla de p31: para un grupo de la computadora local, la GPO va en la OU que contiene la cuenta de computadora; para un grupo de AD DS, en la OU de los Controladores de Dominio. Las dos incorrectas proponen contenedores reales donde efectivamente hay cuentas o grupos por defecto, pero Users y Computers están en la lista de contenedores a los que no se les pueden enlazar GPO (p15)."
  },
  {
   "id": "m6-r16",
   "seccion": "m6-s7",
   "tema": "Starter GPO entre dominios",
   "pide": "cuales",
   "sobre": "Un administrador armó una Starter GPO en el dominio ventas.empresa.com y quiere usarla como base para crear GPO en el dominio compras.empresa.com del mismo bosque. ¿Cuál o cuáles de las siguientes formas le sirven?",
   "opciones": [
    {
     "t": "Exportarla a un archivo .CAB con Save Cabinet desde el contenedor Starter GPO e importarla en el otro dominio con Load Cabinet.",
     "v": true
    },
    {
     "t": "Ninguna: una Starter GPO sólo puede usarse como base en el mismo dominio de Active Directory donde se la creó.",
     "v": false
    },
    {
     "t": "Copiar sus archivos ADMX y ADML al almacén central de compras.empresa.com, que la detecta en forma automática.",
     "v": false
    },
    {
     "t": "Enlazar la Starter GPO a una OU del dominio compras.empresa.com, porque una Starter GPO se aplica a las cuentas igual que cualquier otra GPO.",
     "v": false
    }
   ],
   "explicacion": "Sirve la exportación a .CAB con Save Cabinet y la importación con Load Cabinet desde el contenedor Starter GPO: p11 dice que se exportan a .CAB y que \"pueden ser importadas de otros dominios\". La de que sólo sirve en su dominio contradice esa misma diapositiva. La de ADMX y ADML mezcla un atributo del almacén central (p20), que no guarda Starter GPO. La de enlazarla confunde la plantilla con la GPO: la Starter GPO es una base para crear una GPO nueva, que después hay que enlazar (TP6)."
  },
  {
   "id": "m6-r17",
   "seccion": "m6-sp",
   "tema": "Conflictos entre GPO",
   "pide": "cuales",
   "sobre": "Un administrador revisa por qué algunos settings no quedan como esperaba en un equipo que recibe GPO del sitio, del dominio y de su OU. ¿Cuál o cuáles de las siguientes afirmaciones sobre conflictos entre configuraciones son correctas?",
   "opciones": [
    {
     "t": "Si una configuración a nivel computer y una a nivel user entran en conflicto, gana la configuración de computer.",
     "v": true
    },
    {
     "t": "La GPO de la OU se procesa después que la del dominio, así que en un conflicto entre las dos termina valiendo la de la OU.",
     "v": true
    },
    {
     "t": "En un conflicto entre la GPO del sitio y la del dominio gana siempre la del sitio, porque alcanza a más equipos.",
     "v": false
    },
    {
     "t": "Si chocan una configuración de user y una de computer, gana la de user porque se aplica en el login, después del arranque.",
     "v": false
    },
    {
     "t": "La GPO local se procesa al final de todas, por eso en un conflicto le gana a cualquier GPO de dominio.",
     "v": false
    }
   ],
   "explicacion": "Son correctas la regla de computer sobre user, que el profesor dio textual (\"gana la computer\"), y la de la OU sobre el dominio, que sale del orden de p17 (local, sitio, dominio, OU) más su regla de que en conflicto \"vale la última que se ejecuta\". La del sitio invierte el orden: el sitio se procesa antes que el dominio. La de user sobre computer usa un dato real (user se aplica en el login, p16) para sacar una conclusión que el profesor descartó. La GPO local no se procesa al final sino primero."
  },
  {
   "id": "m6-r18",
   "seccion": "m6-s18",
   "tema": "Derechos de usuario y opciones de seguridad",
   "pide": "cuales",
   "sobre": "Un administrador quiere que la pantalla de inicio de sesión del servidor no muestre el último nombre de usuario y además renombrar la cuenta de administrador. ¿Qué configura?",
   "opciones": [
    {
     "t": "Opciones de seguridad, que incluyen la interfaz de inicio de sesión y los nombres de las cuentas de administrador e invitado.",
     "v": true
    },
    {
     "t": "Derechos de usuario del tipo derechos de inicio de sesión, como Allow log on locally, que definen quién inicia sesión.",
     "v": false
    },
    {
     "t": "Política de cuentas, porque controla los nombres de las cuentas del dominio además de la complejidad y la vida útil de sus contraseñas.",
     "v": false
    },
    {
     "t": "Restricción de miembros en los grupos, aplicando la GPO a la unidad organizacional de los Controladores de Dominio.",
     "v": false
    }
   ],
   "explicacion": "Son opciones de seguridad: p28 lista \"Nombres de la cuenta de administrador e invitado\" e \"Interface de inicio de sesión\", y da como ejemplos \"Do no display last user name\" y \"Rename administrator account\". Los derechos de inicio de sesión existen (Allow log on locally es de p27) pero definen quién puede iniciar sesión, no qué muestra la pantalla. La política de cuentas controla contraseñas, bloqueo y Kerberos, no el nombre de las cuentas. Los grupos restringidos controlan miembros de grupos."
  },
  {
   "id": "m6-r19",
   "seccion": "m6-s4",
   "tema": "Componentes de una GPO de dominio",
   "pide": "cuales",
   "sobre": "Un alumno arma un resumen sobre cómo se guarda una GPO de dominio para el recuperatorio. ¿Cuál o cuáles de las siguientes afirmaciones de su resumen son correctas?",
   "opciones": [
    {
     "t": "Una GPO de dominio almacena su contenido en 2 ubicaciones distintas.",
     "v": true
    },
    {
     "t": "El Group Policy Container se almacena en la base de datos de AD.",
     "v": true
    },
    {
     "t": "El GPT está en SYSVOL, que se replica a todos los DC del dominio.",
     "v": true
    },
    {
     "t": "El GPC y el GPT se guardan juntos en SYSVOL, porque AD sólo guarda cuentas.",
     "v": false
    },
    {
     "t": "Los dos componentes se guardan en cada cliente, que los lee al arrancar.",
     "v": false
    }
   ],
   "explicacion": "Las tres primeras salen de p7 y de lo que dijo el profesor al corregir el parcial: dos ubicaciones, GPC en la base de datos de AD y GPT en SYSVOL, \"que se replica a través de todos los controladores de dominio\". La de los dos juntos en SYSVOL es la variante del distractor real \"exclusivamente en SYSVOL\", que el profesor llamó \"mentira\", y su justificación también es falsa: AD guarda mucho más que cuentas. La de cada cliente repite el distractor del equipo cliente, que el profesor llamó \"una tontera\"."
  },
  {
   "id": "m6-r20",
   "seccion": "m6-sp",
   "tema": "Qué se guarda en SYSVOL",
   "pide": "cuales",
   "sobre": "Un administrador quiere que, al iniciar sesión, los usuarios de la OU Ventas ejecuten un archivo de procesamiento por lotes asignado por política. Revisa qué hay en la carpeta SYSVOL de sus controladores de dominio. ¿Cuál o cuáles de las siguientes afirmaciones sobre SYSVOL son correctas?",
   "opciones": [
    {
     "t": "Guarda la parte de la directiva de las GPO (el Group Policy Template) y los archivos de procesamiento por lotes que se disparan por política al iniciar sesión.",
     "v": true
    },
    {
     "t": "Guarda el Group Policy Container de cada GPO, que provee a los clientes la información de versiones.",
     "v": false
    },
    {
     "t": "Guarda exclusivamente las plantillas ADMX y ADML del almacén central, que se crea en forma automática.",
     "v": false
    },
    {
     "t": "Guarda la base de datos de Active Directory con las cuentas a las que se aplican las GPO.",
     "v": false
    }
   ],
   "explicacion": "Sólo es correcta la que habla de la parte de la directiva y de los archivos de procesamiento por lotes: son las palabras del profesor en la consulta (\"todo lo que es archivo de procesamiento por lotes más todo lo que es directiva de grupo se almacena en SYSVOL\"). La del GPC es falsa porque el GPC está en la base de datos de AD (p7). La del almacén central tiene dos errores: no es lo único que hay en SYSVOL y el almacén \"debe ser creado manualmente\" (p20). La de la base de datos confunde SYSVOL con ntds.dit: los DC hospedan las dos cosas, pero son distintas (M2 p22)."
  },
  {
   "id": "m6-r21",
   "seccion": "m6-s8",
   "tema": "Delegación de tareas de GPO",
   "pide": "cuales",
   "sobre": "En una empresa con muchas sucursales, el administrador quiere repartir el trabajo con las GPO entre varios técnicos. ¿Cuál o cuáles de las siguientes tareas puede delegar según la unidad?",
   "opciones": [
    {
     "t": "La administración de los enlaces de GPO a sitios, dominios y unidades organizacionales.",
     "v": true
    },
    {
     "t": "La creación de GPO y la creación de filtros WMI sobre un dominio de Active Directory.",
     "v": true
    },
    {
     "t": "El análisis del modelado de GPO, pero únicamente para los sitios de la red.",
     "v": false
    },
    {
     "t": "La lectura de los resultados de aplicación de las políticas a nivel de todo el bosque de Active Directory.",
     "v": false
    }
   ],
   "explicacion": "Se pueden delegar la administración de enlaces a sitios, dominios y OU, la creación de GPO y la creación de filtros WMI sobre un dominio: son tres de las seis tareas de p13. La del modelado sólo para sitios cambia el ámbito: la diapositiva dice \"para dominios y unidades organizacionales\". La de la lectura de resultados a nivel de bosque también cambia el ámbito: es \"en un dominio o en una unidad organizacional\". Ojo que sólo los enlaces incluyen sitios."
  },
  {
   "id": "m6-r22",
   "seccion": "m6-s23",
   "tema": "Políticas de Restricción de Software",
   "pide": "cuales",
   "sobre": "Una empresa quiere impedir que en las estaciones de trabajo se ejecuten programas que los usuarios traen en un pendrive y definir cuáles sí pueden ejecutarse. ¿Qué herramienta o herramientas de la unidad corresponden?",
   "opciones": [
    {
     "t": "Políticas de Restricción de Software, que pueden basarse en hash, certificados, camino del archivo y zona, y se aplican por GPO.",
     "v": true
    },
    {
     "t": "Windows Firewall con seguridad avanzada, que por defecto bloquea los programas entrantes que no coinciden con ninguna regla.",
     "v": false
    },
    {
     "t": "UAC, porque solicita credenciales de administrador cada vez que un usuario intenta ejecutar un programa desde un pendrive.",
     "v": false
    },
    {
     "t": "Políticas de Restricción de Software aplicadas desde la consola del Windows Firewall con seguridad avanzada, basadas sólo en hash y certificados.",
     "v": false
    }
   ],
   "explicacion": "Corresponden las SRP tal como las define p33: permiten definir qué aplicaciones se ejecutan en la estación de trabajo, se basan en hash, certificados, camino del archivo de ejecución y zona, y \"son aplicados a través de políticas de grupo\". El Windows Firewall filtra conexiones, no ejecutables. UAC pide credenciales cuando la tarea lo requiere, no define qué programas corren. La última nombra bien la herramienta pero la deja incompleta (faltan camino y zona) y con la consola equivocada: las SRP se aplican por GPO."
  },
  {
   "id": "m6-r23",
   "seccion": "m6-s9",
   "tema": "Contenedores donde se enlaza una GPO",
   "pide": "cuales",
   "sobre": "Un administrador creó una GPO de dominio y todavía no la enlazó. ¿A cuál o cuáles de los siguientes contenedores la puede enlazar para que se aplique a usuarios y computadoras?",
   "opciones": [
    {
     "t": "A un sitio, para que alcance a los equipos y usuarios de esa ubicación física de la red.",
     "v": true
    },
    {
     "t": "Al dominio, para que alcance a todas las cuentas de usuario y de computadora del dominio.",
     "v": true
    },
    {
     "t": "A una unidad organizacional, para que alcance a las cuentas ubicadas en ella y en sus OU hijas.",
     "v": true
    },
    {
     "t": "Al contenedor Users, para que alcance a las cuentas que se crean allí por defecto en el dominio.",
     "v": false
    },
    {
     "t": "A un grupo global de seguridad, para que alcance a todas las cuentas que son miembros del grupo.",
     "v": false
    }
   ],
   "explicacion": "Son correctas sitio, dominio y unidad organizacional: \"Las GPO pueden ser enlazadas a sitios, dominios y unidades organizacionales\" (p15), y el esquema de p17 muestra que de la OU se baja a las OU hijas. El contenedor Users está en la lista de los que no admiten enlaces (Usuarios, Grupos, Computadoras, Contenedor de Sistemas). El grupo global tampoco: Grupos está en esa misma lista y el profesor insistió en la consulta en que las políticas no se asignan a grupos, que sólo sirven para filtrar."
  },
  {
   "id": "m6-r24",
   "seccion": "m6-sp",
   "tema": "Alta automatizada en una OU",
   "pide": "cuales",
   "sobre": "Un administrador automatiza el alta de notebooks con un script de PowerShell que crea la cuenta de computadora directamente dentro de la OU Campo, que tiene una GPO enlazada. ¿Qué consigue al crear la cuenta en esa OU?",
   "opciones": [
    {
     "t": "Que la cuenta herede la aplicación de la GPO enlazada a la OU, sin enlazar nada cuenta por cuenta.",
     "v": true
    },
    {
     "t": "Que la cuenta quede fuera de las GPO del dominio, porque la OU corta lo que viene de niveles superiores.",
     "v": false
    },
    {
     "t": "Que reciba la GPO de la OU pero no la del sitio, porque se procesa sólo el nivel más cercano a la cuenta.",
     "v": false
    },
    {
     "t": "Que la GPO de la OU Campo alcance también a las cuentas de los demás dominios del mismo bosque.",
     "v": false
    }
   ],
   "explicacion": "Es correcta la herencia: el profesor dijo que al crear o mover una cuenta en la OU \"por default heredan\" las políticas enlazadas, y en su anécdota el script \"te metía dentro de una unidad organizacional, te hacía heredar una GPO y listo\". Que la OU corte las GPO del dominio o del sitio es falso: el orden de p17 procesa local, sitio, dominio y OU, todos los niveles. Que alcance a otros dominios del bosque cambia el ámbito: una OU es parte de un dominio y su GPO no sale de él."
  },
  {
   "id": "m6-r25",
   "seccion": "m6-s24",
   "tema": "Windows Firewall y perfiles",
   "pide": "cuales",
   "sobre": "Un administrador revisa la consola Windows Firewall with Advanced Security de un servidor miembro del dominio con la configuración por defecto. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   "opciones": [
    {
     "t": "Es un cortafuegos stateful basado en host, que permite o deniega el tráfico hacia o desde el servidor.",
     "v": true
    },
    {
     "t": "Se pueden tener múltiples perfiles activos a la vez, y los perfiles de firewall son Dominio, Público y Privado.",
     "v": true
    },
    {
     "t": "Las conexiones salientes que no coinciden con ninguna regla se bloquean por defecto en los tres perfiles.",
     "v": false
    },
    {
     "t": "Es un cortafuegos de red que filtra el tráfico de todos los equipos de la subred donde está el servidor.",
     "v": false
    },
    {
     "t": "Sólo puede estar activo un perfil por vez, que la consola elige según el tipo de red de la conexión.",
     "v": false
    }
   ],
   "explicacion": "Son correctas la definición de p34 (cortafuegos stateful basado en host que permite o deniega el tráfico hacia o desde el servidor) y la de p35 (perfiles Dominio, Público y Privado, con múltiples perfiles activos). La de las salientes bloqueadas invierte la captura: las entrantes que no coinciden se bloquean y las salientes se permiten. La del cortafuegos de red lo confunde con el firewall perimetral de M7. La de un solo perfil activo es el absoluto opuesto a p35."
  },
  {
   "id": "m6-r26",
   "seccion": "m6-s15",
   "tema": "Modelo de capas",
   "pide": "cuales",
   "sobre": "Un auditor le recomienda a una empresa segmentar la red, usar IPSec entre servidores e instalar un NIDS. ¿En qué capa o capas del modelo de defensa de la unidad se ubican esas medidas?",
   "opciones": [
    {
     "t": "En la capa Red interna, que el modelo protege con segmentos de red, IPSec y NIDS.",
     "v": true
    },
    {
     "t": "En la capa Perímetro, que el modelo protege con servidores de seguridad y cuarentena en VPN.",
     "v": false
    },
    {
     "t": "En la capa Host, que el modelo protege con refuerzo del sistema operativo, autenticación y HIDS.",
     "v": false
    },
    {
     "t": "En la capa Datos, que el modelo protege con ACL y cifrado de la información almacenada.",
     "v": false
    }
   ],
   "explicacion": "Las tres medidas son, textualmente, las de la capa Red interna del modelo de p24: segmentos de red, IPSec y NIDS. Perímetro tiene servidores de seguridad y sistemas de cuarentena en VPN. Host tiene refuerzo del sistema operativo, administración de revisiones, autenticación y HIDS: el detector de host, no el de red. Datos tiene ACL y cifrado. Las tres incorrectas describen bien su propia capa, pero no la de las medidas del caso."
  },
  {
   "id": "m6-r27",
   "seccion": "m6-s12",
   "tema": "GPO por defecto cuando no hay OU",
   "pide": "cuales",
   "sobre": "Una organización chica decide no crear unidades organizacionales: le alcanza con una única directiva para todos los usuarios del dominio y otra única para sus controladores de dominio. ¿Qué GPO puede usar?",
   "opciones": [
    {
     "t": "La Política por Defecto de Dominio, para las configuraciones que valen para todo el dominio, como las políticas de cuentas.",
     "v": true
    },
    {
     "t": "La Política por Defecto de Controladores de Dominio, para auditoría y derechos de usuario sobre los controladores de dominio.",
     "v": true
    },
    {
     "t": "Una GPO local en cada equipo, porque sin unidades organizacionales las GPO de dominio no tienen dónde enlazarse.",
     "v": false
    },
    {
     "t": "Una GPO enlazada al contenedor Computers, donde están por defecto las cuentas de los controladores de dominio.",
     "v": false
    }
   ],
   "explicacion": "Son correctas las dos GPO por defecto: el profesor dijo que sin OU \"deberías usar la directiva por default que viene a nivel dominio\" y, para los DC, \"la directiva que viene por default para los controladores de dominio\"; sus funciones son las de p18. La GPO local en cada equipo parte de una premisa falsa: una GPO de dominio se puede enlazar al dominio y al sitio, no sólo a OU. La del contenedor Computers falla dos veces: no se le pueden enlazar GPO (p15) y los DC no están ahí sino en la OU de los Controladores de Dominio."
  },
  {
   "id": "m6-r28",
   "seccion": "m6-s3",
   "tema": "Múltiples GPO locales",
   "pide": "cuales",
   "sobre": "Un servidor Windows Server 2008 fuera de dominio es usado por varias personas y el administrador quiere restricciones distintas para administradores y para usuarios comunes. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   "opciones": [
    {
     "t": "Puede usar múltiples GPO locales, que están disponibles a partir de Windows Vista y Windows Server 2008.",
     "v": true
    },
    {
     "t": "La configuración de la computadora es una sola y vale para todos los usuarios que inician sesión.",
     "v": true
    },
    {
     "t": "Las capas de configuración de usuario son Administradores, No administradores y Usuario específico.",
     "v": true
    },
    {
     "t": "Las capas de configuración de usuario se aplican a grupos locales y no a usuarios individuales.",
     "v": false
    },
    {
     "t": "Debe usar Preferencias en la GPO local, que son las que distinguen administradores de usuarios.",
     "v": false
    }
   ],
   "explicacion": "Las tres primeras son textuales de p6: múltiples GPO locales desde Vista y 2008, una configuración de computadora común a todos los que inician sesión y tres capas de usuario (Administradores, No administradores, Usuario específico). La de grupos locales invierte la diapositiva, que dice \"se aplican a usuarios individuales y no a grupos\". La de Preferencias es doblemente falsa: las Preferencias no pueden usarse en GPO locales (p9) y lo que separa administradores de usuarios son las capas."
  },
  {
   "id": "m6-r29",
   "seccion": "m6-s25",
   "tema": "Reglas de conexión segura y reglas de firewall",
   "pide": "cuales",
   "sobre": "Un administrador necesita que el tráfico entre dos servidores se autentique y se cifre. ¿Cuál de las siguientes afirmaciones describe correctamente la relación entre las reglas de seguridad y las reglas del firewall?",
   "opciones": [
    {
     "t": "Las reglas de seguridad permiten asegurar el tráfico, pero sólo si hay una regla de firewall que fue previamente configurada.",
     "v": true
    },
    {
     "t": "Las reglas del firewall permiten y aseguran el tráfico, por eso las reglas de seguridad son un agregado opcional.",
     "v": false
    },
    {
     "t": "Las reglas de seguridad aseguran el tráfico aunque no exista ninguna regla de firewall que lo permita.",
     "v": false
    },
    {
     "t": "Las reglas de conexión segura reemplazan a las del firewall: una vez creadas, las reglas del firewall del servidor ya no se evalúan para ese tráfico.",
     "v": false
    }
   ],
   "explicacion": "Es correcta la frase textual de p36: las reglas de seguridad aseguran el tráfico \"pero sólo si hay una regla de firewall que fue previamente configurada\". La que dice que las reglas del firewall también aseguran invierte la otra mitad de la diapositiva: \"permiten tráfico, pero no lo aseguran\". La que dice que aseguran sin regla de firewall quita la condición. La del reemplazo inventa una relación: en la consola son ramas distintas (Inbound/Outbound Rules y Connection Security Rules) y las dos se usan juntas."
  },
  {
   "id": "m6-r30",
   "seccion": "m6-s20",
   "tema": "Auditoría de acceso a objetos",
   "pide": "cuales",
   "sobre": "Una empresa quiere registrar los intentos fallidos de abrir la carpeta Usuarios de su servidor de archivos. ¿Qué tiene que hacer el administrador?",
   "opciones": [
    {
     "t": "Configurar en la GPO la auditoría de acceso a objetos y, además, la auditoría en la propia carpeta; los eventos quedan en el log de seguridad.",
     "v": true
    },
    {
     "t": "Alcanza con habilitar en la GPO la auditoría de acceso a objetos, que se aplica sola a todas las carpetas.",
     "v": false
    },
    {
     "t": "Configurar la auditoría sólo en la carpeta Usuarios; los eventos quedan registrados en el log de sistema.",
     "v": false
    },
    {
     "t": "Configurar la auditoría de acceso a objetos sólo para eventos exitosos, porque los intentos fallidos no se pueden auditar.",
     "v": false
    }
   ],
   "explicacion": "Es correcta la que combina la GPO con la configuración en la carpeta y ubica los eventos en el log de seguridad: p30 dice que para el acceso a objetos \"debo hacerlo en cada uno de los objetos a auditar (por ejemplo la carpeta usuarios)\" y que la auditoría registra en el log de seguridad. La de que alcanza con la GPO omite la configuración extra. La de la carpeta sola pone los eventos en el log equivocado. La de sólo exitosos es falsa: se configuran los tipos de auditoría exitosa o fallida."
  }
 ],
 "desarrollo": [
  {
   "id": "m6-d01",
   "seccion": "m6-s11",
   "real": null,
   "pregunta": "Defina qué es una Directiva de Grupo (GPO) y cuáles son sus componentes. Explique dónde se almacena una GPO de dominio, a qué contenedores puede y no puede enlazarse, y en qué orden se procesan las GPO. Desarrolle un ejemplo.",
   "modelo": "<p><b>Definición (M6 p3).</b> Una Directiva de Grupo es un conjunto de reglas que controlan el comportamiento del entorno de una cuenta de usuario y de una cuenta de computadora, proporcionando una herramienta de gestión centralizada para controlar lo que un usuario y su computadora pueden hacer o no hacer en un entorno de red. Hay GPO locales y GPO de dominio.</p><p><b>Componentes (p4–5).</b> (1) <i>Group Policy Setting</i>: define el cambio de configuración específica que se hará en el usuario o la computadora. (2) <i>Group Policy</i>: conjunto de settings que puede aplicarse a un usuario o computadora.</p><p><b>Almacenamiento (p7).</b> La GPO de dominio se guarda en dos ubicaciones: el <i>Group Policy Container</i>, en la base de datos de Active Directory, que provee la información de versiones que consultan los clientes; y el <i>Group Policy Template</i>, en la carpeta compartida SYSVOL de los controladores de dominio, que entrega a los clientes todos los settings.</p><p><b>Enlaces (p15).</b> Para que se aplique, la GPO debe estar enlazada al contenedor correspondiente. Se puede enlazar a <i>sitios, dominios y unidades organizacionales</i>; <i>no</i> a los contenedores Usuarios, Grupos, Computadoras ni al Contenedor de Sistemas. Si se deshabilita un enlace se remueven las configuraciones sobre ese contenedor; si se borra un enlace, la GPO no se borra.</p><p><b>Orden de procesamiento (p17).</b> Local Group Policy Object → Sitio → Dominio → OU, y de la OU padre a la OU hija. Además (p16): las configuraciones de equipo se aplican en el arranque y las de usuario en el login; las GPO se actualizan en intervalos configurables, las de seguridad cada 16 horas, y se pueden forzar con <code>gpupdate</code> o <code>Invoke-Gpupdate</code>.</p><p><b>Para qué se usa.</b> Para configurar de forma centralizada y uniforme a usuarios y equipos (restricciones, seguridad, redirección de carpetas, mapeo de impresoras con preferencias), en vez de hacerlo equipo por equipo.</p><p><b>Ejemplo.</b> En NOA Sistemas se crea la GPO \"Internet Explorer Restrictions\" que deshabilita la pestaña General de las opciones de Internet, y se enlaza al dominio NOAXX.com. Un usuario de la OU Ventas recibe primero la GPO local de su PC, después la del sitio, después la del dominio (que incluye esta restricción) y por último la de la OU Ventas. Si se crea una OU Servidores con su propia GPO, esa GPO no se podría haber enlazado al contenedor Computers, que no es una OU.</p>"
  },
  {
   "id": "m6-d02",
   "seccion": "m6-s15",
   "real": null,
   "pregunta": "Acerca de la segurización de servidores: describa el modelo de capas para mitigar los riesgos de seguridad, mencione al menos cuatro mejores prácticas para incrementar la seguridad y explique qué son las plantillas de seguridad (categorías y formas de distribuirlas). Desarrolle un ejemplo.",
   "modelo": "<p><b>Definición / propósito.</b> Segurizar un servidor es aplicar medidas en varios niveles para reducir sus riesgos. El modelo de capas (M6 p24) parte de que ninguna medida aislada alcanza: cada capa tiene sus propias defensas.</p><p><b>Las siete capas y sus medidas (p24).</b> Directivas, procedimientos y concienciación (programas de aprendizaje para los usuarios) · Seguridad física (guardias de seguridad, bloqueos, dispositivos de seguimiento) · Perímetro (servidores de seguridad, sistemas de cuarentena en VPN) · Red interna (segmentos de red, IPSec, NIDS) · Host (refuerzo del sistema operativo, administración de revisiones, autenticación, HIDS) · Aplicación (refuerzo de las aplicaciones, antivirus) · Datos (ACL, cifrado).</p><p><b>Mejores prácticas (p25).</b> 1) Aplicar todos los parches de seguridad disponibles sin pérdidas de tiempo. 2) Seguir siempre el principio de otorgar el menor privilegio posible. 3) Restringir el inicio de sesión en la consola del servidor. 4) Restringir el acceso físico al servidor.</p><p><b>Plantillas de seguridad (p26).</b> Agrupan configuraciones de seguridad para aplicarlas de forma uniforme. Categorías: Políticas de Cuenta, Políticas Locales, Registro de Eventos, Grupos Restringidos, Servicios de Sistema, Registro y Sistema de Archivos. Se distribuyen con <code>Secedit.exe</code>, Security Template Snap-in, Security Configuration Wizard, Group Policy y Security Compliance Manager.</p><p><b>Para qué se usa.</b> Para que todos los servidores tengan la misma configuración de seguridad (contraseñas, bloqueos, derechos, auditoría, miembros de grupos) y para cubrir cada capa con su herramienta: en Host, la política de cuentas (p32), UAC (p29) y el Windows Firewall, que es basado en host (p34); en Aplicación, las SRP (p33).</p><p><b>Ejemplo.</b> En NOA Sistemas: se aplican los parches del servidor apenas salen (Host, práctica 1); el servidor queda en una sala cerrada (Seguridad física, práctica 4); se restringe \"Allow log on locally\" a los administradores (práctica 3); y con Group Policy se distribuye una plantilla con la política de cuentas (contraseñas complejas de mínimo 7 caracteres, vida máxima de 42 días), los Grupos Restringidos para fijar quién está en Administradores y la auditoría de inicios de sesión exitosos y fallidos, que queda en el log de seguridad.</p>"
  }
 ]
});
