ASO.addUnit({
 "id": 3,
 "titulo": "Administración de objetos AD DS",
 "corto": "Objetos AD DS",
 "fuente": "aaso_mod_3_2026.pdf (32 diapositivas)",
 "peso": 3,
 "intro": "<p>El M2 armó el dominio; el M3 lo llena: usuarios, grupos y computadoras, y quién puede administrarlos. Es la segunda unidad más tomada. Los dos núcleos que se repiten son los <b>grupos</b> (tipo, ámbito, incorporados, identidades especiales: desarrollo en los dos temas de 2025 y en el modelo) y la <b>cuenta de usuario</b> (qué permite y sus atributos: múltiple choice en los dos temas de 2025). Detrás vienen la delegación y las cuentas de computadora. CSVDE, LDIFDE, ds* y cmdlets no se toman en teoría, pero los vas a necesitar para el TP2.</p><p>Para el recuperatorio, empezá por la sección nueva <b>Lo que dijo el profe en las consultas</b>: la pregunta real de cuenta de usuario, el grupo de distribución y GPO con grupos y OU.</p>",
 "secciones": [
  {
   "id": "m3-sp",
   "titulo": "Lo que dijo el profe en las consultas",
   "estrellas": 3,
   "pags": "consultas dic. 2026",
   "html": "<p>El problema: desaprobaste con preguntas que \"sabías\" porque marcaste de más o leíste a medias. En la corrección del Primer Parcial y en la consulta general el profesor dijo, pregunta por pregunta, qué vale y por qué. Para objetos de AD DS hay tres cosas: la pregunta de <b>cuenta de usuario</b> (la única del parcial con tres correctas), el <b>grupo de distribución</b> y la relación entre <b>GPO, grupos y unidades organizacionales</b>.</p>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>\"Todo lo que está preguntado acá, salvo excepciones que les pedí que estudien un poquito, es lo que yo me he cansado de decir en las clases, de una u otra manera.\" Y sobre el formato: los exámenes de Microsoft \"no te dicen cuántos, porque se supone que ahí es donde vos aplicás el máximo de lo que sabés sobre ese punto\". El recuperatorio va a ser \"algo muy, muy parecido a lo que fue el primer parcial, corto, medianamente rápido\", y multiple choice \"casi con seguridad\".</p></div>\n<p>Otra regla que dio en la consulta general: las preguntas son <b>casos concretos</b>, no hipótesis. \"La idea en este tipo de evaluaciones es no entrar a divagar, es presentar casos concretos donde uno, en base a lo que sabe y un poquito más de sentido común, decir bueno, va por aquí o va para allá.\" No busques la excepción rebuscada que haría verdadera una opción: leé la opción como está escrita.</p>\n\n<h4>Parcial 1, pregunta 5: la cuenta de usuario</h4>\n<p>Enunciado: \"Encierre con un círculo la o las letras de las afirmaciones que son verdaderas acerca de la cuenta de usuario.\" Cinco opciones, <b>tres correctas</b>.</p>\n<div class=\"tbl\"><table><thead><tr><th>Opción (textual hasta donde se escucha)</th><th>¿Correcta?</th><th>Lo que dijo el profe</th></tr></thead><tbody>\n<tr><td>\"Una cuenta de usuario del dominio permite asignar permisos en una carpeta, como así también permite que el usuario pueda iniciar sesión en un servidor de escritorio remoto.\"</td><td><b>Sí</b></td><td>\"Verdad.\"</td></tr>\n<tr><td>\"Una cuenta de usuario del dominio permite asignar permisos NTFS sobre una carpeta, pero no permite asignar permisos de carpeta [compartida]…\"</td><td>No</td><td>\"Mentira de aquí a Bolivia. Es grosera esa mentira.\"</td></tr>\n<tr><td>\"Una cuenta de usuario del dominio no puede ser agregada directamente al grupo…\" (el resto no se escucha)</td><td>No</td><td>\"Otra mentira grosera, hemos visto clases enteras de eso.\"</td></tr>\n<tr><td>\"Una cuenta de usuario del dominio permite configurar desde qué equipo cliente y cuántas horas al día [se puede logear].\"</td><td><b>Sí</b></td><td>\"Totalmente verdad. Hemos visto muchos ejemplos.\"</td></tr>\n<tr><td>\"La contraseña de una cuenta de usuario del dominio puede no expirar nunca, como así también un usuario del dominio con privilegios de administrador puede deshabilitarla.\"</td><td><b>Sí</b></td><td>\"Es verdad […] lo cual es verdad.\"</td></tr>\n</tbody></table></div>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>Es la misma mecánica de 2025 (P25-T1 y P25-T2, pregunta 8): primera mitad textual de M3 p6–p7 y un conector que la confirma (\"como así también\", verdadera) o la anula (\"pero no\", falsa). Lo nuevo de 2026:</p>\n<ul><li>\"no permite asignar permisos de carpeta compartida\" es falso porque p6 pone en la lista <i>carpetas compartidas</i> junto con archivos, impresoras y objetos de AD DS. \"Mentira de aquí a Bolivia.\"</li>\n<li>\"no puede ser agregada directamente al grupo…\" es falso: una cuenta de usuario se agrega directamente a grupos (en p12, la U aparece como miembro posible de todos los ámbitos). \"Hemos visto clases enteras de eso.\"</li>\n<li>La opción de la contraseña se dio vuelta respecto de 2025: en P25-T1 decía \"no puede ser deshabilitada por el usuario Administrator\" (falsa); en 2026 dice \"un usuario del dominio con privilegios de administrador puede deshabilitarla\" (verdadera). Las dos mitades son verdaderas: Account expires <i>Never</i> / Password never expires (captura de p6) y <code>Disable-ADAccount</code> (p26).</li>\n<li>\"Desde qué equipo cliente y cuántas horas al día\" = Log on to + Log on hour (p7). Es la opción que se repite en los tres parciales.</li></ul>\n<p>Esta fue la pregunta con más correctas del parcial: tres de cinco. En el resto, la mayoría tenía <b>una sola</b>. Que una pregunta de cuenta de usuario tenga tres correctas no quiere decir que todas las de \"¿cuál o cuáles?\" tengan varias.</p></div>\n<div class=\"agregado\"><b>Agregado: opción reconstruida (dudosa)</b><p>La transcripción corta la tercera opción en \"no puede ser agregada directamente al grupo…\". No se sabe a qué grupo se refería. El profe la marcó falsa sin matices, y en la misma consulta, contando una automatización con PowerShell, nombró \"ponerte o no en el grupo Escritorio Remoto\": es probable que fuera ese u otro grupo del dominio. Ojo: si una opción dijera \"no puede ser agregada directamente a un grupo <b>Global de otro dominio</b>\", sería verdadera, porque el Global sólo acepta miembros de su propio dominio (p12, N/A). Leé a qué grupo se refiere antes de descartarla.</p></div>\n\n<h4>Parcial 1, pregunta 8: políticas distintas por sector (la parte que toca a los grupos)</h4>\n<p>Enunciado: \"Una empresa necesita que los usuarios temporales se les bloquee la cuenta luego del tercer inicio de sesión fallido. A los usuarios del sector Administración se les bloquee luego de cinco intentos de sesión fallidos. Y a los empleados del Data Center que tengan que usar una clave de al menos 10 caracteres. ¿Qué componente o componentes de Active Directory recomienda implementar?\" <b>Una sola correcta.</b> El análisis completo es del M6 (GPO); acá va lo que importa de objetos.</p>\n<div class=\"tbl\"><table><thead><tr><th>Opción</th><th>¿Correcta?</th><th>Lo que dijo el profe</th></tr></thead><tbody>\n<tr><td>\"El bosque, porque permite agrupar directamente las cuentas en un dominio de cuentas y asignarles políticas individuales.\"</td><td>No</td><td>\"Esas políticas individuales no atraviesan el bosque.\" \"No se le asignan políticas individuales a las cuentas.\" \"Está mal expresado, obviamente que a propósito, y no solo mal expresado, está incompleto.\"</td></tr>\n<tr><td>\"Un árbol de dominio donde en cada dominio aplique las políticas solicitadas.\"</td><td>No</td><td>\"Hermoso un árbol de dominio, pero no es lo que te pide esto.\"</td></tr>\n<tr><td>\"La unidad [organizacional]… aplicar políticas distintas de acuerdo a las necesidades de los usuarios…\"</td><td><b>Sí</b></td><td>\"Esa es la que vale.\" \"La C es la única que está bien ahí.\"</td></tr>\n<tr><td>\"Crear un grupo global de dominio por cada necesidad.\"</td><td>No</td><td>\"Nada que ver.\"</td></tr>\n</tbody></table></div>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>\"Las políticas de cuentas que vos quieras… las tenés que poner en una unidad organizacional y aplicarles políticas, si querés que sean especiales; si no, usás la política del dominio, que es para todos los usuarios del dominio.\" El grupo global es un distractor del tipo <b>componente equivocado</b>: el grupo sirve para dar permisos (p9) o para excluir de una política, no para recibir políticas. Y el bosque es un distractor <b>incompleto</b>: si dijera \"crear las unidades organizacionales y asignarles las políticas diferentes\", \"ahí estaría bien\".</p></div>\n<div class=\"agregado\"><b>Agregado: contradicción con lo técnico (no se evalúa en el quiz)</b><p><b>Para el examen:</b> políticas de bloqueo y de contraseña distintas por sector = unidades organizacionales con políticas distintas. \"Un grupo global por cada necesidad\" es falso.</p>\n<p><b>Técnicamente:</b> en un dominio, la política de contraseñas y de bloqueo de cuentas que se define por GPO sólo rige a nivel dominio; una GPO enlazada a una OU no cambia esos valores para las cuentas del dominio. Para tener valores distintos por sector existen las <i>Fine-Grained Password Policies</i>, que se aplican a usuarios o a <b>grupos globales de seguridad</b>, no a OU. O sea: lo que la cátedra marca como \"nada que ver\" es, en la práctica, cómo se resuelve. Los cmdlets aparecen en el mapa de M3 p25 (<code>New-ADFineGrainedPasswordPolicy</code>, <code>Add-ADFineGrainedPasswordPolicySubject</code>, <code>Get-ADUserResultantPasswordPolicy</code>), pero la cátedra no los explica. En el recuperatorio, respondé lo del profe.</p></div>\n\n<h4>Parcial 1, pregunta 7: una herramienta de este módulo en Server Core</h4>\n<p>La pregunta es del M1 (\"Un administrador instala Windows Server 2012 formato Server Core… ¿Qué herramienta o herramientas puede utilizar para realizar las tareas localmente?\"), pero una de las opciones usa un snap-in de M3 p4: \"Active Directory Users and Computers que utiliza…\". El profe: \"Mentira, eso es gráfico.\" La única correcta era la de sconfig y CMD.</p>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>Distractor de <b>categoría de herramienta equivocada</b>: ADUC, ADAC y los demás snap-ins (p3–p4) son herramientas gráficas y no se usan localmente en un Server Core. Lo que el material dice para Server Core está en p21: las herramientas de línea de comandos \"permite[n] administrar el Active Directory en instalaciones de Windows Server Core\".</p></div>\n\n<h4>Consulta: el grupo de distribución</h4>\n<p>Un alumno preguntó en qué caso práctico sirve un grupo de distribución. Respuesta textual: \"Únicamente en el caso de que vos asociés ese grupo a aplicaciones de correo electrónico.\" \"¿Solo para eso?\" \"Solo para eso.\"</p>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>Coincide con M3 p9 (\"Usados con aplicaciones de Mail, no se les puede asignar permisos\"). Cualquier opción que le dé a un grupo de distribución <b>otra función</b> es falsa: permisos NTFS o de carpeta compartida (MOD 6c), delegación sobre una OU, filtrar una GPO. Cuidado con el espejo: el \"únicamente\" es del grupo de <b>distribución</b>. El de <b>seguridad</b> da permisos y <i>también</i> puede usarse con correo (p9).</p></div>\n\n<h4>Consulta: GPO, grupos y unidades organizacionales</h4>\n<p>Lo que respondió el profesor, condensado sin perder datos:</p>\n<ul><li>\"A las políticas no se les asigna a los grupos, porque la política solo se le asigna o a una cuenta de computadora o a una cuenta de usuario.\" Repregunta sobre grupos: \"No, grupos no. Tenés cuentas de computadora o cuentas de usuario.\"</li>\n<li>Si querés que una cuenta tenga una política específica, la ubicás en una <b>unidad organizacional</b> y a la OU \"le enlazás las políticas, le linkeás las distintas GPO que hayas creado\".</li>\n<li>No hay que hacer nada por cada cuenta: \"Tenés que agarrar y mover la cuenta de computadora y la cuenta de usuario a la unidad organizacional, nada más, una sola vez. Cuando vos la movés, o cuando la creás a la cuenta en la unidad organizacional, directamente por default heredan el permiso de ejecutar las políticas que están enlazadas.\"</li>\n<li>Los grupos sirven para <b>excluir</b>: \"vos al usuario lo podés poner dentro de grupos que no tengan permiso para ejecutar la política, y bueno, no la va a ejecutar\". Ejemplo del profe: en la OU hay un \"pseudo-administrador\" al que no querés que la directiva le saque el comando Ejecutar; aunque siga en la OU, no se le ejecuta.</li>\n<li>Si con una sola directiva te alcanza y no querés OU extra: \"deberías usar la directiva por default que viene a nivel dominio\". Si querés una única política para todos los controladores de dominio: \"la directiva que viene por default para los controladores de dominio\".</li>\n<li>Sobre agrupar cuentas: \"es un beneficio grandísimo cada vez que vos tenés que asignar permisos, privilegios: permisos NTFS o de carpeta compartida, y privilegios a todo nivel\".</li></ul>\n<div class=\"tbl\"><table><thead><tr><th>Objeto</th><th>Qué hace con una GPO</th><th>Qué hace con permisos</th></tr></thead><tbody>\n<tr><td>Unidad organizacional</td><td>Se le <b>enlaza</b> la GPO; las cuentas que contiene la heredan</td><td>Su DACL permite delegar tareas administrativas (p19)</td></tr>\n<tr><td>Cuenta de usuario / de computadora</td><td><b>Ejecuta</b> la GPO si está en la OU (o a nivel dominio)</td><td>Recibe permisos y privilegios (p6)</td></tr>\n<tr><td>Grupo de seguridad</td><td>No recibe la GPO: sirve para <b>excluir</b> cuentas</td><td>Recibe permisos (p9)</td></tr>\n<tr><td>Grupo de distribución</td><td>Nada</td><td>Nada: \"únicamente\" correo electrónico</td></tr>\n<tr><td>Contenedores por defecto (Users, Computers)</td><td>No son OU (p16): no se les enlaza GPO</td><td>—</td></tr>\n</tbody></table></div>\n<div class=\"agregado\"><b>Agregado: precisión técnica</b><p>Una GPO se vincula a un sitio, a un dominio o a una OU, y actúa sobre las cuentas de usuario y de computadora que quedan dentro de ese contenedor. El filtrado de seguridad se hace con grupos (por defecto, <i>Authenticated Users</i>): sacando ese grupo y agregando otro se puede limitar la GPO a los miembros de un grupo, pero siempre dentro del contenedor enlazado. No contradice lo que dijo el profe (\"los grupos filtran\"); sólo agrega que el filtro también puede incluir, no sólo excluir. En el examen, usá su formulación: la GPO no se asigna al grupo.</p></div>\n\n<h4>Consulta: permisos NTFS y de carpeta compartida (lo que justifica la opción falsa de la pregunta 5)</h4>\n<p>\"Los permisos NTFS se pueden asignar tanto a archivos como a carpetas. Se ejecutan siempre, siempre: estés logueado desde la red o estés logueado localmente. Los permisos de carpeta compartida son permisos que se otorgan solo sobre carpetas que yo quiero compartir para que solo sean accedidas desde la red.\" Por la red se aplican <b>los dos</b>; localmente, <b>sólo NTFS</b>. El permiso de carpeta compartida es \"una puerta de entrada a los usuarios desde la red\". Una cuenta de usuario puede recibir los dos sobre la misma carpeta: por eso \"NTFS sí, pero carpeta compartida no\" es una mentira grosera. El detalle de permisos es del M5.</p>\n\n<h4>Lo que contó sobre automatizar altas con PowerShell</h4>\n<p>En la corrección, a propósito de Server Core y PowerShell, el profe describió una infraestructura real de una minera con todo automatizado: llega una PC nueva que va a entrar al dominio, arranca con una imagen del sistema operativo, se inicia sesión con una clave que después el usuario tiene que cambiar, y un script llama a otro script en PowerShell que \"ya estaba creada la cuenta, lo que hacía era darte permisos NTFS, ponerte o no en el grupo Escritorio Remoto, darte salida, configurarte el default gateway… te metía dentro de una unidad organizacional, te hacía heredar una GPO y listo\". También: con PowerShell \"podés escribir programas y ejecutarlos. De hecho, así administran remotamente servidores\", porque usa \"un ancho de banda muy chiquito\", mientras que el escritorio remoto \"te da más superficie de ataque\".</p>\n<p>Es el mismo argumento de M3 p21: la línea de comandos permite hacer operaciones \"a granel\" y administrar AD en Server Core. Y repite la idea de la consulta: la cuenta va a una OU y de ahí hereda la GPO.</p>\n\n<h4>Consulta: roles que tocan a los objetos (Infrastructure Master y RID)</h4>\n<p>El tema es del M2, pero afecta a las cuentas. Sobre el Infrastructure Master: \"a los usuarios en este árbol integrado los puedo mover de un dominio a otro dominio […] cuál va a ser el nuevo identificador, qué permisos va a heredar, una cuestión que tiene sus complejidades que no es del alcance de la materia, pero sí saber que yo para poder mover usuarios entre dominios necesito del auxilio de este rol\". Según el profe, el ID es único por dominio, y el Infrastructure Master guarda la relación entre el ID que el usuario tenía en el dominio A y el que tiene en el dominio B, para mantener permisos si el administrador lo desea.</p>\n<div class=\"agregado\"><b>Agregado: contradicción con lo técnico (RID Master)</b><p><b>Para el examen:</b> el profe explicó el RID como el identificador relativo que un dominio de recursos le asigna a un usuario de <i>otro</i> dominio para darle permiso sobre un recurso (RID 1 al de B, RID 2 al de C…).</p>\n<p><b>Técnicamente (Microsoft):</b> el RID Master entrega bloques de RID a los controladores de dominio de su dominio, y cada objeto nuevo que se crea (cuenta de usuario, de grupo, de computadora) recibe un SID formado por el SID del dominio más un RID. Por eso importa en este módulo: cada alta de cuenta consume un RID. No va al quiz.</p></div>"
  },
  {
   "id": "m3-s1",
   "titulo": "Herramientas para administrar objetos de AD",
   "estrellas": 1,
   "pags": "p3–5",
   "html": "\n<p>Una vez que existe el dominio (M2), hay que darle de alta y mantener miles de objetos: usuarios, grupos, computadoras, OU. La cátedra separa las herramientas en dos familias: gráficas y de línea de comandos.</p>\n<div class=\"tbl\"><table><thead><tr><th>Familia</th><th>Herramienta (textual p3)</th></tr></thead><tbody>\n<tr><td>Gráficas</td><td>Snap-ins Active Directory Administration · Active Directory Administrative Center</td></tr>\n<tr><td>Línea de comandos</td><td>Módulo de Active Directory en Windows PowerShell · Comandos de Directory Service</td></tr>\n</tbody></table></div>\n<h4>Snap-ins (p4)</h4>\n<ul><li>Active Directory Users and Computers</li><li>Active Directory Site and Services</li><li>Active Directory Domains and Trust</li><li>Active Directory Schema</li>\n<li>Puede instalar la herramienta <b>RSAT</b> en clientes con Windows Vista, Windows 8, Windows 10 para usar estas herramientas.</li></ul>\n<h4>Active Directory Administrative Center (ADAC, p4)</h4>\n<p>Es una herramienta que permite:</p>\n<ul><li>Crear cuentas de usuarios, grupos, computadoras, unidades organizacionales.</li><li>Conectar a varios dominios usando una sola instancia de la herramienta.</li><li>Hacer búsquedas complejas para recuperar distintos tipos de objetos de la base de datos.</li></ul>\n<h4>Línea de comandos (p5)</h4>\n<ul><li><b>Windows PowerShell</b> es instalado por defecto al instalar Windows Server 2012, pero el <b>módulo de Active Directory</b> está presente cuando: se instala el rol de Controlador de Dominio, o cuando se instalan las herramientas RSAT.</li>\n<li><b>Comandos de Directory Service</b>: <code>dsadd, dsget, dsmod, dsmove, dsquery, dsrm</code>.</li></ul>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>Las herramientas nunca aparecieron en los parciales teóricos, pero se presta a un distractor tipo \"absoluto inventado\": \"el módulo AD de PowerShell viene en cualquier Windows Server 2012\". Falso: PowerShell sí viene por defecto, el <i>módulo de AD</i> sólo aparece con el rol de DC o con RSAT.</p></div>\n"
  },
  {
   "id": "m3-s2",
   "titulo": "Cuentas de usuario: qué son y qué permiten",
   "estrellas": 3,
   "pags": "p6",
   "html": "\n<p>El problema: el servidor tiene que saber <b>quién</b> pide cada cosa para decidir si se la da. La cuenta de usuario es esa identidad, y sobre ella se cuelga todo lo que se permite o se niega.</p>\n<div class=\"def\"><b>Usuario</b><p>Un usuario es un objeto de AD DS que en general identifica a una persona o a un proceso.</p><span class=\"src\">M3 p6</span></div>\n<div class=\"def\"><b>Qué se puede hacer con la cuenta de usuario</b><p>Con la cuenta de usuario se puede: Permitir o Denegar permisos de logeo sobre una computadora o servidor, Permitir o Denegar accesos a servicios o procesos, Permitir o Denegar accesos a objetos de AD DS, archivos, impresoras, carpetas compartidas, etc.</p><span class=\"src\">M3 p6</span></div>\n<p>Para crear cuentas de usuario se pueden usar <b>cualquiera de las herramientas descriptas anteriormente</b> (snap-ins, ADAC, PowerShell, comandos ds).</p>\n<h4>La lista de p6 desarmada (así la vas a reconocer en el múltiple choice)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Sobre qué</th><th>Qué permite</th><th>Cómo lo disfraza el parcial</th></tr></thead><tbody>\n<tr><td>Logeo sobre una computadora o servidor</td><td>Permitir <b>y</b> denegar</td><td>\"iniciar sesión en un servidor desde un escritorio remoto\"; \"desde qué equipo cliente y en qué horas\" (eso último es p7: Log on to / Log on hours)</td></tr>\n<tr><td>Servicios o procesos</td><td>Permitir <b>y</b> denegar</td><td>\"asignar privilegios en un servidor, como así también denegar el acceso a servicios y procesos\"</td></tr>\n<tr><td>Objetos de AD DS, archivos, impresoras, carpetas compartidas</td><td>Permitir <b>y</b> denegar</td><td>\"permisos NTFS sobre una carpeta / sobre un archivo / de carpeta compartida\"</td></tr>\n</tbody></table></div>\n<h4>Lo que muestra la captura de p6 (ADAC, \"Create User\")</h4>\n<p>Transcripto de la imagen: secciones <i>Account, Organization, Member Of, Password Settings, Profile, Policy, Silo</i>. En Account: First name, Middle initials, Last name, Full name, User UPN logon, User SamAccountName logon, Password / Confirm password, \"Create in: CN=Users,DC=clase,DC=net\", <i>Protect from accidental deletion</i>, <i>Log on hours…</i>, <i>Log on to…</i>; <i>Account expires: Never / End of</i>; Password options: <i>User must change password at next log on</i> u <i>Other password options</i> (Smart card is required for interactive log on, Password never expires, User cannot change password). En Organization: Display name, Office, E-mail, Web page, Job title, Department, Company, Manager.</p>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>P25-T1 y P25-T2, pregunta 8, ambas sobre \"cuenta de usuario\". Mecánica: la primera mitad es textual de p6 y la segunda la confirma (\"como así también…\", verdadera) o la anula (\"pero no…\", falsa). Ejemplos reales:</p>\n<ul><li>V: \"permite asignar privilegios en un servidor, <b>como así también</b> permite denegar el acceso a servicios y procesos\".</li>\n<li>F: \"…<b>pero no</b> permite denegar el acceso a servicios y procesos\" (p6 dice Permitir <i>o Denegar</i>).</li>\n<li>F: \"permite asignar permisos NTFS sobre una carpeta, <b>pero no</b> permite asignar permisos de carpeta compartida\" (p6 incluye carpetas compartidas) y \"…<b>pero no</b> sobre un archivo\" (p6 incluye archivos).</li>\n<li>F: \"puede no expirar nunca, y <b>no puede ser deshabilitada</b> por el usuario Administrator, sólo modificada o borrada\" (restricción inventada). V: \"puede ser deshabilitada por el usuario Administrator\".</li></ul>\n<p>Regla para leerlos: en p6 <b>todo</b> va de a pares \"Permitir o Denegar\". Cualquier \"pero no\" que niegue uno de los recursos de la lista es falso.</p></div>\n<div class=\"agregado\"><b>Agregado</b><p>El material no dice en una línea que una cuenta se puede deshabilitar, pero sí lo muestra: el cmdlet <code>Disable-ADAccount</code> (\"Disables a user account\", M3 p26) y la plantilla del TP2, que se crea con \"Account is disabled\". Es lo que necesitás para justificar que \"no puede ser deshabilitada\" es falso.</p></div>\n"
  },
  {
   "id": "m3-s3",
   "titulo": "Cuentas de usuario: atributos",
   "estrellas": 3,
   "pags": "p7",
   "html": "\n<p>El problema: no alcanza con saber quién es el usuario; hay que acotar <b>cuándo</b>, <b>desde dónde</b> y <b>hasta qué fecha</b> puede entrar, y dónde quedan sus archivos. Eso se hace con atributos de la cuenta.</p>\n<p>\"Algunos atributos de cuentas de usuario a configurar\" (p7, textual):</p>\n<div class=\"tbl\"><table><thead><tr><th>Atributo</th><th>Qué controla</th></tr></thead><tbody>\n<tr><td><b>Log on hour</b></td><td>En qué horas del día puede iniciar sesión (en la captura de p6: \"Log on hours…\").</td></tr>\n<tr><td><b>Log on to</b></td><td>Desde qué equipos puede iniciar sesión.</td></tr>\n<tr><td><b>Account Expires</b></td><td>Si la cuenta vence: en la captura de p6, <i>Never</i> o <i>End of</i> (una fecha).</td></tr>\n<tr><td><b>User must change password at next log on</b></td><td>Obliga a cambiar la contraseña en el próximo inicio de sesión.</td></tr>\n<tr><td><b>Smart Card is required for interactive log on</b></td><td>Exige tarjeta inteligente para el inicio de sesión interactivo.</td></tr>\n<tr><td><b>Organization</b></td><td>Datos de la organización (en p6: Job title, Department, Company, Manager…).</td></tr>\n<tr><td><b>Member of</b></td><td>Los grupos de los que la cuenta es miembro.</td></tr>\n<tr><td><b>Profiles</b></td><td>Profile path, Logon script, Home Folder (abajo).</td></tr>\n</tbody></table></div>\n<div class=\"def\"><b>Profile path</b><p>Permite guardar el camino en el servidor, dónde se almacenará el escritorio, y de esta forma poder contar con el mismo desde cualquier estación en la que se logee.</p><span class=\"src\">M3 p7</span></div>\n<div class=\"def\"><b>Logon script</b><p>Permite indicar el camino en el servidor, dónde se guardaran scripts que se ejecutaran en el momento del logon.</p><span class=\"src\">M3 p7</span></div>\n<div class=\"def\"><b>Home Folder</b><p>Para guardar documentos u otro tipo de archivos en el servidor.</p><span class=\"src\">M3 p7</span></div>\n<div class=\"tbl\"><table><thead><tr><th>Se confunden</th><th>Diferencia</th></tr></thead><tbody>\n<tr><td>Profile path vs Home Folder</td><td>Profile path = dónde vive el <b>escritorio</b> (perfil) para tenerlo en cualquier estación. Home Folder = dónde guarda sus <b>documentos</b>.</td></tr>\n<tr><td>Logon script vs Profile path</td><td>Logon script = camino de <b>scripts</b> que se ejecutan al logon. No guarda nada del usuario.</td></tr>\n<tr><td>Log on hour vs Log on to</td><td>Hour = <b>cuándo</b>; to = <b>desde qué equipo</b>.</td></tr>\n<tr><td>Account Expires vs \"must change password\"</td><td>Expires = la cuenta deja de servir en una fecha. Must change = sólo fuerza un cambio de contraseña.</td></tr>\n</tbody></table></div>\n<div class=\"ej\"><b>Ejemplo</b><p>Un pasante contratado hasta el 31/12 que trabaja de 8 a 13 en la PC de mesa de entradas: Account Expires = End of 31/12; Log on hours = 8 a 13; Log on to = sólo esa PC. En el TP2 la plantilla de usuario usa Home Folder <code>\\\\SRV01\\OficinaXCarpetasPersonales\\%username%</code> y al copiarla cada usuario hereda su carpeta personal.</p></div>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>La opción verdadera que se repite en los dos temas de 2025: \"permite configurar desde qué equipo cliente y en cuáles horas del día se puede logear al dominio\" = Log on to + Log on hour. Y \"puede no expirar nunca\" es verdadero (Account expires: Never); lo que hace falsa a esa opción en P25-T1 es lo que viene después del conector.</p></div>\n"
  },
  {
   "id": "m3-s4",
   "titulo": "Perfiles administrados con políticas de grupo",
   "estrellas": 1,
   "pags": "p8",
   "html": "\n<p>El problema: configurar el Profile path usuario por usuario no escala. Con una GPO se redirigen las carpetas de todos los usuarios de una OU de una sola vez.</p>\n<ul><li>Usando políticas de grupo, se pueden redirigir las carpetas de todos los usuarios que se encuentran en una Unidad Organizacional en la que se aplica la política.</li>\n<li>Se configura desde <code>User configuration\\Policies\\Windows Settings</code>:</li>\n<li>Carpetas: App Data, Desktop, Start Menu, Document, Pictures, Music, Videos, Favorites, Contacts, Download, Link, Search, Saved Games.</li></ul>\n<div class=\"tbl\"><table><thead><tr><th></th><th>Atributo de cuenta (p7)</th><th>GPO (p8)</th></tr></thead><tbody>\n<tr><td>Alcance</td><td>Una cuenta</td><td>Todos los usuarios de la OU donde se aplica</td></tr>\n<tr><td>Dónde se configura</td><td>Propiedades del usuario (Profiles)</td><td>User configuration\\Policies\\Windows Settings</td></tr>\n</tbody></table></div>\n<div class=\"agregado\"><b>Agregado</b><p>La rama es de <i>User</i> configuration, no de <i>Computer</i> configuration: la redirección sigue al usuario. Las GPO se ven en el M6.</p></div>\n"
  },
  {
   "id": "m3-s5",
   "titulo": "Cuentas de grupos: tipos",
   "estrellas": 3,
   "pags": "p9",
   "html": "\n<p>El problema: asignar permisos usuario por usuario es inmanejable. Se agrupan las cuentas y se le da el permiso al grupo. Pero no todo grupo sirve para eso: el <b>tipo</b> define si puede recibir permisos.</p>\n<div class=\"def\"><b>Grupos de Distribución</b><p>Usados con aplicaciones de Mail, no se les puede asignar permisos. (Cuadro de la diapositiva: \"No pueden ser usados para dar permisos. Lo usan aplicaciones como el correo electrónico.\")</p><span class=\"src\">M3 p9</span></div>\n<div class=\"def\"><b>Grupos de Seguridad</b><p>Se usan para otorgar permisos, y se pueden usar con aplicaciones de Mail. (Cuadro: \"Se usan para dar permisos de acceso. También pueden usarse para aplicaciones de correo electrónico.\")</p><span class=\"src\">M3 p9</span></div>\n<div class=\"tbl\"><table><thead><tr><th></th><th>Distribución</th><th>Seguridad</th></tr></thead><tbody>\n<tr><td>¿Recibe permisos (NTFS, carpeta compartida, delegación)?</td><td><b>No</b></td><td>Sí</td></tr>\n<tr><td>¿Sirve para correo?</td><td>Sí (es su uso)</td><td><b>Sí, también</b></td></tr>\n</tbody></table></div>\n<p><b>Tipo ≠ ámbito.</b> El tipo responde \"¿puede recibir permisos?\". El ámbito (sección siguiente) responde \"¿quién puede ser miembro y dónde se le pueden dar permisos?\". Un grupo tiene las dos cosas a la vez: \"grupo de seguridad global\", \"grupo de distribución universal\".</p>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>MOD 6c (pide falsas): \"Al grupo de <b>distribución</b> Global 'Vendedores Globales' le puedo asignar permisos NTFS…, mientras que al grupo de <b>seguridad</b> Global 'Mecánicos Globales' le puedo asignar permisos NTFS y permisos de carpeta compartida\". La segunda mitad es verdadera; la primera no, porque a un grupo de distribución no se le pueden asignar permisos. Es falsa entera. Ojo con el otro error típico: \"el de seguridad no sirve para mail\" (sí sirve).</p></div>\n"
  },
  {
   "id": "m3-s6",
   "titulo": "Ámbito de alcance de los grupos",
   "estrellas": 3,
   "pags": "p10, p12",
   "html": "\n<p>El problema: en un bosque con varios dominios, hay que decidir qué cuentas pueden entrar en un grupo y en qué recursos se lo puede usar. El <b>ámbito</b> fija las dos cosas: <b>miembros</b> y <b>alcance de los permisos</b>.</p>\n<h4>La tabla de la cátedra (p12, imagen \"Group Scope Possibilities Summarized\", transcripta)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Group Scope</th><th>Members from Same Domain</th><th>Members from Domain in Same Forest</th><th>Members from Trusted External Domain</th><th>Can be Assigned Permissions to Resources</th></tr></thead><tbody>\n<tr><td>Local</td><td>U, C, GG, DLG, UG and local users</td><td>U, C, GG, UG</td><td>U, C, GG</td><td>On the local computer only</td></tr>\n<tr><td>Domain Local</td><td>U, C, GG, DLG, UG</td><td>U, C, GG, UG</td><td>U, C, GG</td><td>Anywhere in the domain</td></tr>\n<tr><td>Universal</td><td>U, C, GG, UG</td><td>U, C, GG, UG</td><td>N/A</td><td>Anywhere in the forest</td></tr>\n<tr><td>Global</td><td>U, C, GG</td><td>N/A</td><td>N/A</td><td>Anywhere in the domain or a trusted domain</td></tr>\n</tbody></table></div>\n<p>Referencias de la diapositiva: U = User, C = Computer, GG = Global Group, DLG = Domain Local Group, UG = Universal Group. Pie: \"Minimum Requirement Windows 2003 Domain and Forest Levels\".</p>\n<h4>La misma tabla leída en castellano</h4>\n<div class=\"tbl\"><table><thead><tr><th>Ámbito</th><th>Miembros</th><th>Dónde recibe permisos</th><th>Para qué</th></tr></thead><tbody>\n<tr><td><b>Global</b></td><td>Sólo del <b>mismo dominio</b>: usuarios, computadoras y otros grupos globales.</td><td>En cualquier parte del dominio o de un dominio de confianza.</td><td>Agrupar <b>personas</b> por función (Ventas, Auditores).</td></tr>\n<tr><td><b>Local de dominio</b></td><td>Del mismo dominio: U, C, GG, DLG, UG. De otro dominio del bosque: U, C, GG, UG. De un dominio externo de confianza: U, C, GG.</td><td>En cualquier parte del <b>dominio</b> (sólo el suyo).</td><td>Representar un <b>permiso sobre un recurso</b> (Ventas Lectura).</td></tr>\n<tr><td><b>Universal</b></td><td>De cualquier dominio del bosque: U, C, GG, UG. De dominios externos: no (N/A).</td><td>En cualquier parte del <b>bosque</b>.</td><td>Juntar grupos globales de <b>varios dominios</b>.</td></tr>\n<tr><td>Local (de equipo)</td><td>U, C, GG, DLG, UG y usuarios locales del mismo dominio; U, C, GG, UG del bosque; U, C, GG de externos.</td><td>Sólo en el equipo local.</td><td>Permisos en una sola máquina.</td></tr>\n</tbody></table></div>\n<p>Dos reglas que se desprenden de la tabla y que la cátedra pide como \"alcance y miembros\":</p>\n<ul><li>Cuanto <b>más cerrado</b> es el ingreso de miembros, <b>más abierto</b> es el uso: el Global sólo acepta miembros de su dominio, pero se lo puede usar en dominios de confianza. El Local de dominio acepta miembros de todos lados, pero sólo se lo usa en su dominio.</li>\n<li>Un grupo <b>Local de dominio nunca es miembro de un grupo de otro dominio</b>: DLG aparece sólo en la columna \"Same Domain\".</li></ul>\n<h4>El diagrama de p10 (imagen, transcripta)</h4>\n<p>Dos cajas: <i>Domain 1</i> y <i>Domain 2</i>. En cada una, grupos de usuarios arriba → flechas a <b>Global Group</b> → flechas a <b>Domain Local</b> → flechas a recursos (cilindros de base de datos). En Domain 1, un Global Group también apunta a un <b>Universal group</b>. En Domain 2, un Global Group apunta a un Universal group, y ese <b>Universal group apunta a un Domain Local de Domain 2 y a un Domain Local de Domain 1</b>. En Domain 2, un mismo conjunto de usuarios entra en dos Global Groups. Lectura: usuarios → globales → (universales si se cruza de dominio) → locales de dominio → permisos sobre el recurso.</p>\n<div class=\"agregado\"><b>Agregado (reglas que la cátedra pide en desarrollo y la tabla sólo da en siglas)</b><p>La membresía de los grupos <b>universales</b> se guarda en el <b>Catálogo Global</b> (M2), que se replica a todo el bosque; por eso se recomienda meter <b>grupos globales</b> dentro de los universales, y no usuarios sueltos: así un alta o baja de usuario no fuerza replicación en todo el bosque. El grupo \"Local\" de la tabla es el grupo local de un servidor o PC, que no vive en AD DS.</p></div>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>P25-T1 D4 (Universal + Incorporado) y P25-T2 D4 (Local de dominio + Global): \"alcance, miembros, y diga cómo lo usaría, desarrollando un ejemplo\". MOD 3b: \"tipos de grupos y su alcance\". En múltiple choice esperá cambios de límite (dominio / dominio de confianza / bosque) y cruces de columnas: \"el Global admite miembros de otros dominios del bosque\" (falso, N/A), \"el Universal admite miembros de un dominio externo de confianza\" (falso, N/A), \"el Local de dominio recibe permisos en todo el bosque\" (falso: sólo en el dominio).</p></div>\n"
  },
  {
   "id": "m3-s7",
   "titulo": "Estrategia de grupos IGDLP",
   "estrellas": 3,
   "pags": "p11",
   "html": "\n<p>El problema: si el permiso se da a usuarios sueltos, cada alta, baja o cambio de puesto obliga a tocar la ACL del recurso. La estrategia de la cátedra encadena los ámbitos para que el permiso se asigne <b>una vez</b> y lo demás se maneje con membresías.</p>\n<h4>Diapositiva p11 (imagen \"Estrategia de grupos - IGDLP\", transcripta)</h4>\n<p>Dos árboles (triángulos): <b>clase.net</b> y <b>no-docentes.edu.ar</b>. Las letras en rojo arman la sigla:</p>\n<ol><li><b>I</b>dentidades: <i>Usuarios</i> de clase.net.</li>\n<li><b>G</b>lobal: los usuarios entran en <i>Ventas (Global)</i>.</li>\n<li><b>D</b>ominio <b>L</b>ocal: <i>Ventas (Global)</i> entra en <i>Ventas Lectura (Dominio Local)</i>.</li>\n<li><b>P</b>ermisos: sobre la carpeta <i>Documentos de Ventas</i> del servidor, el permiso <i>Permitir Leer</i> se asigna a <i>Ventas Lectura</i>.</li></ol>\n<p>Además, en no-docentes.edu.ar: <i>Usuarios</i> → <i>Auditores (Global)</i>, y <i>Auditores (Global)</i> también entra en <i>Ventas Lectura (Dominio Local)</i> de clase.net. O sea: el grupo de dominio local está en el dominio del <b>recurso</b> y acepta grupos globales de su dominio y de otro dominio del bosque.</p>\n<div class=\"tbl\"><table><thead><tr><th>Letra</th><th>Qué es</th><th>Ejemplo de la diapositiva</th></tr></thead><tbody>\n<tr><td>I</td><td>Identidades (cuentas de usuario)</td><td>Usuarios</td></tr>\n<tr><td>G</td><td>Grupo Global por función</td><td>Ventas (Global), Auditores (Global)</td></tr>\n<tr><td>DL</td><td>Grupo de Dominio Local por permiso</td><td>Ventas Lectura (Dominio Local)</td></tr>\n<tr><td>P</td><td>Permiso sobre el recurso</td><td>Permitir Leer sobre Documentos de Ventas</td></tr>\n</tbody></table></div>\n<div class=\"ej\"><b>Ejemplo</b><p>Entra un vendedor nuevo: se lo agrega a Ventas (Global) y ya puede leer Documentos de Ventas. Hay que dar lectura a los auditores de otro dominio: Auditores (Global) se agrega a Ventas Lectura. La ACL de la carpeta no se toca en ningún caso.</p></div>\n<div class=\"agregado\"><b>Agregado</b><p>En la bibliografía de Microsoft la misma estrategia se llama <b>AGDLP</b> (Accounts, Global, Domain Local, Permissions), y <b>AGUDLP</b> cuando se intercala un grupo Universal entre el Global y el Local de dominio, como en el diagrama de p10. En el examen usá la sigla de la cátedra, IGDLP.</p></div>\n"
  },
  {
   "id": "m3-s8",
   "titulo": "Grupos incorporados",
   "estrellas": 3,
   "pags": "p13–14",
   "html": "\n<p>El problema: al instalar el dominio ya hacen falta administradores, operadores de backup, de impresión, etc. Windows trae grupos creados de fábrica con esos privilegios, para delegar tareas sin inventarlos.</p>\n<div class=\"def\"><b>Grupos Incorporados</b><p>Son grupos que se generan al instalar el Sistema Operativo. En su mayoría tienen privilegios especiales para poder delegar tareas administrativas.</p><span class=\"src\">M3 p13</span></div>\n<h4>Tabla de p14 (textual)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Grupo</th><th>Ubicación</th></tr></thead><tbody>\n<tr><td>Enterprise Admins</td><td>Contenedor de Usuarios del Forest Root Domain</td></tr>\n<tr><td>Schema Admins</td><td>Contenedor de Usuarios del Forest Root Domain</td></tr>\n<tr><td>Administrators</td><td>Contenedor Built-in de cada Dominio</td></tr>\n<tr><td>Domain Admins</td><td>Contenedor Built-in de cada Dominio</td></tr>\n<tr><td>Server Operators</td><td>Contenedor Built-in de cada Dominio</td></tr>\n<tr><td>Account Operators</td><td>Contenedor Built-in de cada Dominio</td></tr>\n<tr><td>Backup Operators</td><td>Contenedor Built-in de cada Dominio</td></tr>\n<tr><td>Print Operators</td><td>Contenedor Built-in de cada Dominio</td></tr>\n</tbody></table></div>\n<p><b>Conteo</b> (mismo razonamiento que los FSMO de M2): Enterprise Admins y Schema Admins existen <b>una sola vez por bosque</b>, en el dominio raíz. Los otros seis existen <b>una vez en cada dominio</b>. Un bosque con 3 dominios tiene 1 Enterprise Admins, 1 Schema Admins y 3 Administrators. No hay nada \"por árbol\".</p>\n<p>Lo que el material dice de alguno de ellos: Enterprise Admins, Domain Admins, Administrators y Account Operators tienen por defecto permiso para agregar cuentas de computadoras en cualquier OU (p17).</p>\n<div class=\"agregado\"><b>Agregado (alcance y miembros, que la cátedra pide en P25-T1 D4 y la tabla no trae)</b><p>Enterprise Admins y Schema Admins son de ámbito <b>Universal</b>; su miembro por defecto es el Administrator del dominio raíz. Enterprise Admins administra todo el bosque; Schema Admins puede modificar el esquema. Los grupos del contenedor Builtin (Administrators, Server Operators, Account Operators, Backup Operators, Print Operators) son de ámbito <b>Local de dominio</b>: valen dentro de su dominio. Domain Admins es <b>Global</b> y en una instalación real aparece en el contenedor <i>Users</i> y no en Builtin. La tabla de la cátedra lo pone en Built-in: en el examen citá la tabla, y si tenés lugar aclaralo. Uso de cada uno: Account Operators crea y administra cuentas, Backup Operators hace copias y restauraciones, Print Operators administra impresoras, Server Operators administra servidores del dominio.</p></div>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>P25-T1 D4 pide definir el grupo incorporado, con alcance, miembros y un ejemplo. MOD 3c pide \"al menos 3 grupos por defecto\": sacalos de la tabla. En múltiple choice esperá dos trucos: cambiar la ubicación (\"Schema Admins en el Built-in de cada dominio\") y mezclar la definición con la de identidades especiales (\"sus miembros los controla automáticamente el SO\", que es de p15).</p></div>\n"
  },
  {
   "id": "m3-s9",
   "titulo": "Grupos de identidades especiales",
   "estrellas": 3,
   "pags": "p15",
   "html": "\n<p>El problema: a veces el acceso no depende de <b>quién</b> sos sino de <b>cómo</b> llegaste (te autenticaste, venís por la red, sos anónimo, creaste el archivo). Para eso hay grupos cuyos miembros no elige nadie: los define el sistema en cada momento.</p>\n<div class=\"def\"><b>Grupos de Identidades Especiales</b><p>Son grupos especiales cuyos miembros son controlados automáticamente por el Sistema Operativo. Pueden ser utilizados por el Sistema Operativo para otorgar acceso a recursos: basado en el tipo de autenticación o conección; se usan para dar accesos sin basarse en cuentas de usuario.</p><span class=\"src\">M3 p15</span></div>\n<p>Algunos grupos de identidades especiales (p15): <b>Anonymous logon · Authenticated users · Everyone · Network · Creator Owner</b>.</p>\n<div class=\"tbl\"><table><thead><tr><th></th><th>Incorporados (p13–14)</th><th>Identidades especiales (p15)</th></tr></thead><tbody>\n<tr><td>Origen</td><td>Se generan al instalar el SO</td><td>Grupos especiales del SO</td></tr>\n<tr><td>Miembros</td><td>Los agrega el administrador</td><td><b>Controlados automáticamente</b> por el SO</td></tr>\n<tr><td>Para qué</td><td>Privilegios para delegar tareas administrativas</td><td>Dar acceso a recursos según el tipo de autenticación o conexión</td></tr>\n<tr><td>Ejemplos</td><td>Enterprise Admins, Account Operators…</td><td>Everyone, Authenticated users…</td></tr>\n</tbody></table></div>\n<div class=\"agregado\"><b>Agregado (qué representa cada uno, para MOD 3e \"cómo podría utilizarlos\")</b><p><b>Anonymous logon</b>: conexiones que entran sin dar usuario ni contraseña. <b>Authenticated users</b>: toda cuenta que se autenticó (del dominio o de un dominio de confianza); deja afuera a los anónimos. <b>Everyone</b>: todos los que acceden, autenticados o invitados. <b>Network</b>: quien accede al recurso por la red, no sentado en la máquina. <b>Creator Owner</b>: representa al que creó el objeto o archivo; se usa en permisos que se heredan, para que cada uno tenga control sobre lo que crea.</p></div>\n<div class=\"ej\"><b>Ejemplo (sale de los TPs de la cátedra)</b><p>TP2: la carpeta de carpetas personales se comparte con <i>Full Control</i> a <b>Everyone</b>, y la restricción real queda a cargo de NTFS. TP5: la carpeta <code>C:\\Data</code> se comparte con <i>Change</i> a <b>Authenticated Users</b>, así cualquiera que inició sesión en el dominio llega al recurso y los permisos NTFS de cada subcarpeta (Desarrollo, Marketing, Ventas) deciden el resto.</p></div>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>MOD 3d–e: definirlos y dar 2 ejemplos de uso. MOD 6d los mete en una compuesta: \"pueden ser usados para controlar dinámicamente el acceso NTFS a las carpetas y archivos, como así también determinar dinámicamente los privilegios de los usuarios\". La primera mitad la sostiene p15 (dar acceso a recursos con miembros controlados automáticamente). La segunda (privilegios) no aparece en la diapositiva: leé con cuidado hasta el final. Otro distractor seguro: atribuirles la definición de incorporados (\"se generan al instalar el SO y están en Built-in\").</p></div>\n"
  },
  {
   "id": "m3-s10",
   "titulo": "Cuentas de computadoras y permisos para crearlas",
   "estrellas": 2,
   "pags": "p16–17",
   "html": "\n<p>El problema: la PC también es un objeto del dominio. Si cae en el lugar equivocado del árbol, no le llegan las políticas que le corresponden. Hay que decidir dónde se crea y quién puede unirla.</p>\n<h4>Cuentas de Computadoras (p16, textual)</h4>\n<ul><li>Por defecto se crea un <b>Contenedor</b> para albergar las cuentas de computadoras. <b>El mismo no es una OU.</b> Todas las cuentas de computadoras por defecto se hospedan en este contenedor.</li>\n<li>Es aconsejable crear OU para las computadoras y los servidores.</li>\n<li>Dividir los servidores <b>por rol</b> y las computadoras <b>por región</b>, y las OU se pueden dividir por tipos de administración.</li>\n<li>Con el comando de línea <code>redircmp.exe</code> se puede redireccionar el contenedor de computadoras por defecto hacia una OU creada por el usuario.</li></ul>\n<h4>Permisos para crear cuentas de computadoras (p17, textual)</h4>\n<ul><li>Un objeto computadora debe existir en el AD DS (<b>no es obligatorio</b>, pero el crear la cuenta de computadora permite asegurar el lugar dónde se crea, y por lo tanto se le aplicarán las políticas de grupo correctas).</li>\n<li>Se debe tener apropiados permisos <b>sobre el objeto computadora</b> para que se pueda unir al dominio.</li>\n<li>Se debe tener permiso de <b>administrador local</b> sobre la computadora que desea unir, para poder cambiar la membresía del grupo al cual pertenece.</li>\n<li>El usuario que agrega la computadora <b>no debe haber alcanzado el máximo número</b> de computadoras que puede unir al dominio.</li>\n<li>Por defecto los <b>Enterprise Admins, Domain Admins, Administrators y Account Operators</b> tienen permisos para agregar cuentas de computadoras en cualquier OU. Si es necesario, mediante el <b>asistente de delegación de permisos</b>, se puede delegar el permiso de \"Crear objeto computadoras\" a cualquier usuario del dominio.</li></ul>\n<div class=\"agregado\"><b>Agregado</b><p>El contenedor por defecto se llama <i>Computers</i>. Como no es una OU, no se le pueden vincular GPO: por eso conviene redirigirlo con <code>redircmp.exe</code> a una OU propia. Para usuarios existe el equivalente <code>redirusr.exe</code>, que no está en el material.</p></div>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>MOD 3a pide definir \"cuenta de usuario, cuenta de computadora y cuenta de grupo\". Para la de computadora usá p16 y p18: cuenta como si fuera de usuario (sAMAccountName + password), vive por defecto en un contenedor que no es OU, y sirve para el canal seguro con el DC. Distractores probables: \"es obligatorio crear la cuenta antes de unir la PC\" (p17 dice que no) y agregar a Server Operators o Backup Operators a la lista de quienes pueden unir equipos.</p></div>\n"
  },
  {
   "id": "m3-s11",
   "titulo": "Cuentas de computadoras y canales seguros",
   "estrellas": 2,
   "pags": "p18",
   "html": "\n<p>El problema: el DC tiene que confiar en que la PC que le habla es la que dice ser. Para eso la computadora tiene su propia cuenta y contraseña, y con eso arma un canal seguro.</p>\n<div class=\"def\"><b>Cuenta de computadora y canal seguro</b><p>Las computadoras tienen cuentas como si fuera una cuenta de usuario, con lo cual tienen un sAMAccountName y password. El nombre de cuenta y la password son usados para generar un canal seguro entre la computadora y el Controlador de Dominio.</p><span class=\"src\">M3 p18</span></div>\n<h4>El canal seguro puede romperse en los siguientes casos</h4>\n<ol><li>Reinstalación de una computadora: aunque tenga el mismo nombre, genera un nuevo SID y password.</li>\n<li>Restaurar una computadora de un viejo backup.</li>\n<li>La computadora y el Controlador del Dominio desincronizan la password.</li></ol>\n<p>En caso de romperse el canal seguro <b>se debe resetear la password</b>, y se lo puede hacer con distintas herramientas: <b>Active Directory Users and Computers, dsmod.exe, netdom.exe, nltest.exe, Windows PowerShell</b>.</p>\n<p>En PowerShell (p28): <code>Test-ComputerSecureChannel</code> \"Verifies or repairs the trust relationship between a computer and the domain\"; <code>Reset-ComputerMachinePassword</code> \"Resets the password for a computer account\". Ejemplo de la diapositiva:</p>\n<pre class=\"cmd\">Test-ComputerSecureChannel -Repair</pre>\n<div class=\"ej\"><b>Ejemplo</b><p>Se restaura una PC con una imagen de hace tres meses. La contraseña de máquina que tiene guardada ya no coincide con la del DC: el canal seguro está roto y los usuarios no pueden iniciar sesión en el dominio desde esa PC. Se resetea la cuenta de computadora (por ADUC o con <code>Test-ComputerSecureChannel -Repair</code>) y vuelve a funcionar.</p></div>\n"
  },
  {
   "id": "m3-s12",
   "titulo": "Delegar administración",
   "estrellas": 2,
   "pags": "p19",
   "html": "\n<p>El problema: no todos los que administran deben ser Domain Admins. La mesa de ayuda tiene que poder resetear contraseñas de una sucursal sin poder tocar el resto del dominio. Delegar es dar permisos administrativos <b>acotados a una OU</b>.</p>\n<h4>Diapositiva p19 (textual)</h4>\n<ul><li>Cada objeto (computadoras, usuarios, grupos) tiene un objeto asociado en Active Directory con sus respectivos permisos.</li>\n<li>Los permisos de los objetos se llaman <b>ACE (Access Control Entry)</b> y el conjunto de permisos que tiene un objeto está listado en la <b>DACL (Discretionary Access Control List)</b>.</li>\n<li>Se pueden utilizar las DACL <b>sobre una OU</b>, para otorgar o denegar permisos para realizar distintas tareas administrativas sobre la OU (p.e. resetear la password de las cuentas de usuario, crear objetos, borrar objetos, etc).</li>\n<li>Los permisos son <b>heredados de padres a hijos</b>.</li>\n<li>Los permisos pueden ser otorgados a <b>cuentas de usuarios, o grupos</b>.</li>\n<li>Los permisos son <b>acumulativos</b>, excepto se otorgue en forma explícita el permiso denegar; en tal caso, <b>vale siempre \"denegar\"</b>.</li></ul>\n<div class=\"tbl\"><table><thead><tr><th>Concepto</th><th>Qué es</th></tr></thead><tbody>\n<tr><td>ACE</td><td>Un permiso (una entrada) de un objeto.</td></tr>\n<tr><td>DACL</td><td>La lista con todas las ACE del objeto.</td></tr>\n<tr><td>Ámbito de aplicación</td><td>La OU sobre la que se aplica la DACL, y por herencia sus hijos.</td></tr>\n<tr><td>Combinación</td><td>Se suman, salvo un denegar explícito, que gana siempre.</td></tr>\n</tbody></table></div>\n<p>Herramienta: el <b>asistente de delegación de permisos</b> (p17 lo usa para delegar \"Crear objeto computadoras\").</p>\n<div class=\"ej\"><b>Ejemplo</b><p>OU <i>OficinaSalta</i>. Se crea el grupo de seguridad global <i>MesaAyuda_Salta</i> y con el asistente de delegación se le otorga \"resetear la password de las cuentas de usuario\" sobre esa OU. El permiso se hereda a las OU hijas. Si un pasante del grupo tiene además un \"denegar\" explícito para esa tarea, no puede hacerla, aunque el grupo sí tenga el permiso.</p></div>\n<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>R24-T2 D2d: \"Delegación de administración: ¿para qué sirve? Ámbito de aplicación.\" Respuesta: sirve para otorgar o denegar tareas administrativas puntuales (resetear password, crear y borrar objetos) a usuarios o grupos sin hacerlos administradores; el ámbito es la <b>OU</b> (vía su DACL) y, por herencia, sus hijos. MOD 6a habla de \"delegar permisos en el contenedor Users\": la diapositiva sólo habla de DACL sobre una <b>OU</b>, y p16 avisa que el contenedor por defecto no es una OU. Distractores típicos: \"los permisos se heredan de hijos a padres\", \"son acumulativos aun con denegar explícito\", \"sólo a grupos\".</p></div>\n<div class=\"agregado\"><b>Agregado</b><p>\"Discretionary\" significa que la lista la decide el dueño o el administrador del objeto. Además de la DACL existe la SACL (lista de auditoría), que no está en el material.</p></div>\n"
  },
  {
   "id": "m3-s13",
   "titulo": "Automatizar la administración: objetivos y beneficios de la línea de comandos",
   "estrellas": 1,
   "pags": "p20–21",
   "html": "\n<p>El problema: dar de alta 300 usuarios a mano en ADUC es lento y lleva a errores. La línea de comandos permite hacerlo de una vez y repetirlo.</p>\n<h4>Objetivos (p20)</h4>\n<ul><li>Usar herramientas de línea de comandos para automatizar las tareas de administración de Active Directory.</li>\n<li>Usar cmdlets Windows PowerShell para automatizar las tareas de administración de Active Directory.</li>\n<li>Hacer conjunto de operaciones con Windows PowerShell.</li></ul>\n<h4>Beneficios de usarlas (p21)</h4>\n<ul><li>Permite realizar conjunto de operaciones en forma rápida, por ejemplo, la creación de cuentas de usuario a \"granel\".</li>\n<li>Permite generar programas con interfaces gráficas personalizadas, dónde al elegir alguna opción (hacer clic sobre un botón) se ejecuta un comando específico.</li>\n<li>Permite administrar el Active Directory en instalaciones de Windows Server Core.</li></ul>\n<p>Conexión con M1: Server Core no tiene interfaz gráfica, así que para él la línea de comandos es el camino normal.</p>\n"
  },
  {
   "id": "m3-s14",
   "titulo": "Herramientas CSVDE y LDIFDE",
   "estrellas": 1,
   "pags": "p22–23",
   "html": "\n<p>El problema: cargar o sacar muchos objetos de AD DS desde un archivo. CSVDE usa archivos .csv (una planilla); LDIFDE usa archivos LDIF y además permite modificar y borrar.</p>\n<h4>CSVDE (p22, imagen transcripta)</h4>\n<p>Diagrama: <code>filename.csv</code> ⇄ <code>csvde.exe</code> ⇄ <b>AD DS</b>. Flecha <i>Export</i> de AD DS al archivo; flecha <i>Import</i> del archivo a AD DS.</p>\n<p>\"Use csvde to export objects to a .csv file:\"</p>\n<ul><li><code>-f filename</code></li><li><code>-d RootDN</code></li><li><code>-p SearchScope</code></li><li><code>-r Filter</code></li><li><code>-l ListOfAtrributes</code> (así, con doble r, en la diapositiva)</li></ul>\n<p>\"Use csvde to create objects from a .csv file:\"</p>\n<pre class=\"cmd\">csvde -i -f filename -k</pre>\n<h4>LDIFDE (p23, imagen transcripta)</h4>\n<p>Diagrama: <code>filename.ldif</code> ⇄ <code>ldifde.exe</code> ⇄ <b>AD DS</b> (Export / Import).</p>\n<p>\"Use ldifde to export objects to a LDIF file:\"</p>\n<ul><li><code>-f filename</code></li><li><code>-d RootDN</code></li><li><code>-r Filter</code></li><li><code>-p SearchScope</code></li><li><code>-l ListOfAttributes</code></li><li><code>-o ListOfAttributes</code></li></ul>\n<p>\"Use ldifde to create, modify, or delete objects:\"</p>\n<pre class=\"cmd\">ldifde -i -f filename -k</pre>\n<div class=\"tbl\"><table><thead><tr><th></th><th>CSVDE</th><th>LDIFDE</th></tr></thead><tbody>\n<tr><td>Archivo</td><td>.csv</td><td>.ldif</td></tr>\n<tr><td>Import</td><td>Sólo <b>crear</b> objetos</td><td><b>Crear, modificar o borrar</b> objetos</td></tr>\n<tr><td>Parámetros de export en la diapositiva</td><td>-f, -d, -p, -r, -l</td><td>-f, -d, -r, -p, -l, <b>-o</b></td></tr>\n</tbody></table></div>\n<div class=\"agregado\"><b>Agregado (las diapositivas no explican las letras; el TP2 Ej. 4 las necesita)</b><p><code>-i</code> = modo import (sin <code>-i</code> exporta). <code>-f</code> = archivo. <code>-k</code> = sigue aunque haya errores (por ejemplo, \"el objeto ya existe\"). <code>-d</code> = desde qué DN se busca. <code>-p</code> = profundidad de la búsqueda. <code>-r</code> = filtro LDAP. <code>-l</code> = atributos a incluir. <code>-o</code> = atributos a omitir. Para ver la ayuda real, el TP2 usa <code>csvde -h</code>.</p>\n<p><b>Formato del CSV: no está en el material.</b> Ni p22 ni el TP2 lo traen (el TP dice \"con las indicaciones del profesor\"). La forma estándar: la primera línea lleva los nombres de atributo y cada línea siguiente es un objeto. Por ejemplo:</p>\n<p><code>DN,objectClass,sAMAccountName,userPrincipalName,givenName,sn,displayName,userAccountControl</code><br><code>\"CN=Juan Perez,OU=OficinaSalta,DC=NOAXX,DC=com\",user,jperez,jperez@NOAXX.com,Juan,Perez,Juan Perez,514</code></p>\n<p>Por qué el TP pide cuentas <b>deshabilitadas</b>: csvde no puede cargar contraseñas, así que los usuarios se crean sin contraseña, y la directiva de contraseñas del dominio no deja habilitar una cuenta así. <code>userAccountControl=514</code> = cuenta normal deshabilitada (512 = habilitada). Después se les pone contraseña y se habilitan, por ejemplo en ADAC (TP2 Ej. 5).</p></div>\n"
  },
  {
   "id": "m3-s15",
   "titulo": "Comandos de Active Directory (ds*)",
   "estrellas": 1,
   "pags": "p24",
   "html": "\n<p>El problema: hacer altas, bajas y cambios puntuales desde la consola o desde un script, sin PowerShell.</p>\n<div class=\"tbl\"><table><thead><tr><th>Herramienta</th><th>Descripción (p24)</th></tr></thead><tbody>\n<tr><td>DSadd</td><td>Crea objetos en AD</td></tr>\n<tr><td>DSget</td><td>Muestra propiedades de objetos en AD</td></tr>\n<tr><td>DSquery</td><td>Consulta por objetos en AD</td></tr>\n<tr><td>DSmod</td><td>Modifica objetos en AD</td></tr>\n<tr><td>DSrm</td><td>Elimina Objetos en AD</td></tr>\n<tr><td>DSmove</td><td>Mueve objetos en AD</td></tr>\n</tbody></table></div>\n<p>Recuadro de la diapositiva (imagen, transcripta): \"Windows Server cuenta con herramientas de línea de comandos que se pueden usar en scripts\". Ejemplos:</p>\n<p>To modify the department of a user account, type:</p>\n<pre class=\"cmd\">Dsmod user \"cn=Joe Healy,ou=Managers,dc=adatum,dc=com\" -dept IT</pre>\n<p>To display the email of a user account, type:</p>\n<pre class=\"cmd\">Dsget user \"cn=Joe Healy,ou=Managers,dc=adatum,dc=com\" -email</pre>\n<p>To delete a user account, type:</p>\n<pre class=\"cmd\">Dsrm \"cn=Joe Healy,ou=Managers,dc=adatum,dc=com\"</pre>\n<p>To create a new user account, type:</p>\n<pre class=\"cmd\">Dsadd user \"cn=Joe Healy,ou=Managers,dc=adatum,dc=com\"</pre>\n<p>Confusión típica: <b>DSget</b> muestra las propiedades de un objeto que ya conocés; <b>DSquery</b> busca objetos que cumplan una condición. En p18, <code>dsmod.exe</code> figura entre las herramientas para resetear la password de una cuenta de computadora.</p>\n"
  },
  {
   "id": "m3-s16",
   "titulo": "Windows PowerShell para administrar AD y cmdlets",
   "estrellas": 1,
   "pags": "p25–29",
   "html": "\n<p>El problema: lo mismo que con ds*, pero con objetos que se pueden encadenar (query → modificación), que es la base de las operaciones combinadas.</p>\n<h4>p25: mapa \"Active Directory Powershell\" (imagen, transcripta)</h4>\n<div class=\"tbl\"><table><thead><tr><th>Bloque</th><th>Cmdlets</th></tr></thead><tbody>\n<tr><td>Account Management · Account Lifecycle Management</td><td>New/Get/Set/Remove-ADUser · New/Get/Set/Remove-ADGroup · New/Get/Set/Remove-ADComputer · New/Get/Set/Remove-ADServiceAccount · New/Get/Set/Remove-ADOrganizationalUnit</td></tr>\n<tr><td>Account Settings Management</td><td>Search-ADAccount · Disable-ADAccount · Enable-ADAccount · Unlock-ADAccount · Set-ADAccountPassword · Set-ADAccountControl · Clear-ADAccountExpiration · Set-ADAccountExpiration</td></tr>\n<tr><td>Group Membership Management</td><td>Add/Get/Remove-ADGroupMember · Add/Get/Remove-ADPrincipalGroupMembership · Get-ADAccountAuthorizationGroup</td></tr>\n<tr><td>Managed Service Account Management</td><td>Add/Get/Remove-ADComputerServiceAccount · Install-ADServiceAccount · Uninstall-ADServiceAccount · Reset-ADServiceAccountPassword</td></tr>\n<tr><td>Password Policy Management</td><td>New/Get/Set/Remove-ADFineGrainedPasswordPolicy · Add/Get/Remove-ADFineGrainedPasswordPolicySubject · Get-ADUserResultantPasswordPolicy · Get/Set-ADDefaultDomainPasswordPolicy</td></tr>\n<tr><td>Topology Management · Domain Controller Management</td><td>Get-ADDomainController · Move-ADDirectoryServer · Move-ADDirectoryServerOperationMasterRole</td></tr>\n<tr><td>Password Replication Policy Management</td><td>Add/Get/Remove-ADDomainControllerPasswordReplicationPolicy · Get-ADDomainControllerPasswordReplicationPolicyUsage · Get-ADAccountResultantPasswordReplicationPolicy</td></tr>\n<tr><td>Optional Feature Management</td><td>Get-ADOptionalFeature · Enable-ADOptionalFeature · Disable-ADOptionalFeature</td></tr>\n<tr><td>Domain and Forest Management</td><td>Get-ADRootDSE · Get-ADDomain · Set-ADDomain · Set-ADDomainMode · Get-ADForest · Set-ADForest · Set-ADForestMode</td></tr>\n<tr><td>Directory Object Management</td><td>New/Get/Set/Remove-ADObject · Move-ADObject · Rename-ADObject · Restore-ADObject</td></tr>\n<tr><td>Provider cmdlets</td><td>Get-PSProvider · New/Get/Remove-PSDrive · New/Get/Remove-Item · Move-Item · Rename-Item · Get/Set/Remove-ItemProperty · Get-ChildItem · Get-ACL · Set-ACL</td></tr>\n</tbody></table></div>\n<h4>p26: cuentas de usuario</h4>\n<div class=\"tbl\"><table><thead><tr><th>Cmdlet</th><th>Description</th></tr></thead><tbody>\n<tr><td>New-ADUser</td><td>Creates user accounts</td></tr><tr><td>Set-ADUser</td><td>Modifies properties of user accounts</td></tr><tr><td>Remove-ADUser</td><td>Deletes user accounts</td></tr>\n<tr><td>Set-ADAccountPassword</td><td>Resets the password of a user account</td></tr><tr><td>Set-ADAccountExpiration</td><td>Modifies the expiration date of a user account</td></tr>\n<tr><td>Unlock-ADAccount</td><td>Unlocks a user account after it has become locked after too many incorrect login attempts</td></tr>\n<tr><td>Enable-ADAccount</td><td>Enables a user account</td></tr><tr><td>Disable-ADAccount</td><td>Disables a user account</td></tr>\n</tbody></table></div>\n<pre class=\"cmd\">New-ADUser \"Sten Faerch\" -AccountPassword (Read-Host -AsSecureString \"Enter password\") -Department IT</pre>\n<h4>p27: cuentas de grupo</h4>\n<div class=\"tbl\"><table><thead><tr><th>Cmdlet</th><th>Description</th></tr></thead><tbody>\n<tr><td>New-ADGroup</td><td>Creates new groups</td></tr><tr><td>Set-ADGroup</td><td>Modifies properties of groups</td></tr><tr><td>Get-ADGroup</td><td>Displays properties of groups</td></tr><tr><td>Remove-ADGroup</td><td>Deletes groups</td></tr>\n<tr><td>Add-ADGroupMember</td><td>Adds members to groups</td></tr><tr><td>Get-ADGroupMember</td><td>Displays membership of groups</td></tr><tr><td>Remove-ADGroupMember</td><td>Removes members from groups</td></tr>\n<tr><td>Add-ADPrincipalGroupMembership</td><td>Adds group membership to objects</td></tr><tr><td>Get-ADPrincipalGroupMembership</td><td>Displays group membership of objects</td></tr><tr><td>Remove-ADPrincipalGroupMembership</td><td>Removes group membership from an object</td></tr>\n</tbody></table></div>\n<pre class=\"cmd\">New-ADGroup -Name \"CustomerManagement\" -Path \"ou=managers,dc=adatum,dc=com\" -GroupScope Global -GroupCategory Security</pre>\n<pre class=\"cmd\">Add-ADGroupMember CustomerManagement -Members \"Joe\"</pre>\n<p>Conexión con la teoría: <code>-GroupScope</code> es el <b>ámbito</b> (Global) y <code>-GroupCategory</code> es el <b>tipo</b> (Security). Son las dos propiedades de p9 y p12.</p>\n<p>Diferencia que confunde: <code>Add-ADGroupMember</code> parte del <b>grupo</b> y le agrega miembros; <code>Add-ADPrincipalGroupMembership</code> parte del <b>objeto</b> (usuario, computadora) y lo agrega a grupos.</p>\n<h4>p28: cuentas de computadoras</h4>\n<div class=\"tbl\"><table><thead><tr><th>Cmdlet</th><th>Description</th></tr></thead><tbody>\n<tr><td>New-ADComputer</td><td>Creates new computer accounts</td></tr><tr><td>Set-ADComputer</td><td>Modifies properties of computer accounts</td></tr><tr><td>Get-ADComputer</td><td>Displays properties of computer accounts</td></tr><tr><td>Remove-ADComputer</td><td>Deletes computer accounts</td></tr>\n<tr><td>Test-ComputerSecureChannel</td><td>Verifies or repairs the trust relationship between a computer and the domain</td></tr><tr><td>Reset-ComputerMachinePassword</td><td>Resets the password for a computer account</td></tr>\n</tbody></table></div>\n<pre class=\"cmd\">New-ADComputer -Name LON-SVR8 -Path \"ou=marketing,dc=adatum,dc=com\" -Enabled $true</pre>\n<pre class=\"cmd\">Test-ComputerSecureChannel -Repair</pre>\n<h4>p29: unidades organizacionales</h4>\n<div class=\"tbl\"><table><thead><tr><th>Cmdlet</th><th>Description</th></tr></thead><tbody>\n<tr><td>New-ADOrganizationalUnit</td><td>Creates organizational units</td></tr><tr><td>Set-ADOrganizationalUnit</td><td>Modifies properties of organizational units</td></tr><tr><td>Get-ADOrganizationalUnit</td><td>Views properties of organizational units</td></tr><tr><td>Remove-ADOrganizationalUnit</td><td>Deletes organizational units</td></tr>\n</tbody></table></div>\n<p>(La tabla de la diapositiva repite al final las filas New-, Set- y Get-ADOrganizationalUnit con la misma descripción.)</p>\n<pre class=\"cmd\">New-ADOrganizationalUnit -Name Sales -Path \"ou=marketing,dc=adatum,dc=com\" -ProtectedFromAccidentalDeletion $true</pre>\n<p>En el TP2 se verifica la importación con <code>Get-ADUser -Filter * -SearchBase \"ou=OficinaSalta,dc=NOAxx,dc=com\"</code> (Get-ADUser está en el mapa de p25, no en la tabla de p26).</p>\n"
  },
  {
   "id": "m3-s17",
   "titulo": "Operaciones combinadas y demostración",
   "estrellas": 1,
   "pags": "p30–31",
   "html": "\n<p>El problema: cambiarle el departamento a los 120 usuarios de una sucursal sin abrir 120 ventanas.</p>\n<div class=\"def\"><b>Operación combinada</b><p>Una operación \"combinada\" o a \"granel\", es una simple acción que modifica muchos objetos.</p><span class=\"src\">M3 p30</span></div>\n<p>El proceso que define una operación \"combinada\" es:</p>\n<ol><li>Definir un query.</li><li>Modificar los objetos alcanzados por el query.</li></ol>\n<p>Se pueden ejecutar operaciones \"combinadas\" usando: <b>Herramientas Gráficas · Scripts · Herramientas de línea de comandos</b>.</p>\n<p>La diapositiva de Demostración (p31) anuncia dos: operaciones combinadas con Herramientas Gráficas y con Windows PowerShell. En el TP2 Ej. 5 está la versión gráfica: seleccionar varios usuarios en ADAC y modificarles una propiedad a todos juntos.</p>\n<div class=\"agregado\"><b>Agregado (ejemplo del patrón query → modificar)</b><p>Con los cmdlets del material: <code>Get-ADUser -Filter * -SearchBase \"ou=OficinaSalta,dc=NOAxx,dc=com\" | Set-ADUser -Department Ventas</code>. El <code>Get-ADUser</code> es el query y el <code>Set-ADUser</code> modifica lo que el query devolvió. El parámetro <code>-Department</code> aparece en el ejemplo de New-ADUser de p26; el uso de la tubería <code>|</code> no está en el material.</p></div>\n"
  }
 ],
 "conexiones": "<ul>\n<li><b>Con M2:</b> OU, dominio, árbol y bosque son los \"límites\" que aparecen en los ámbitos de grupo. Enterprise Admins y Schema Admins viven en el <i>Forest Root Domain</i>, igual que los FSMO de bosque, y se cuentan igual: uno por bosque, ninguno \"por árbol\". La membresía de los grupos universales se replica con el Catálogo Global.</li>\n<li><b>Con M5:</b> los permisos NTFS y de carpeta compartida son la materia prima de los distractores de \"cuenta de usuario\" y de \"grupo de distribución\". La regla de acumulación y \"denegar gana\" de p19 es la misma lógica que la precedencia de permisos NTFS. Authenticated Users se usa en el TP5.</li>\n<li><b>Con M6:</b> la redirección de carpetas (p8) es una GPO de User configuration. El contenedor de computadoras no es una OU (p16), por eso conviene redirigirlo con redircmp.exe. El filtrado de seguridad de GPO usa grupos de seguridad.</li>\n<li><b>Con M1:</b> RSAT y Server Core: las herramientas de línea de comandos permiten administrar AD en Server Core (p21).</li>\n<li><b>Con TP2:</b> plantilla de usuario con Home Folder (p7), alta masiva con csvde (p22), verificación con Get-ADUser (p25), modificación masiva en ADAC (p30).</li>\n</ul>",
 "fidelidad": {
  "fuentes": "aaso_mod_3_2026.pdf, diapositivas p2–31 (p1 portada, p32 FIN). Transcriptas desde imagen: p10 (diagrama de ámbitos), p11 (IGDLP), p12 (tabla Group Scope Possibilities Summarized), p22 (CSVDE), p23 (LDIFDE), p25 (mapa Active Directory Powershell, leído a 140 dpi), p26, p27, p28 y p29 (tablas de cmdlets y ejemplos). También se transcribió la parte en imagen de p6 (captura de ADAC 'Create User'), p9 (cuadro de tipos de grupos) y p24 (recuadro de ejemplos ds*, leído a 300 dpi). Ejemplos de uso tomados de los TP2 y TP5. Calibración contra 02-patron-evaluacion (P25-T1, P25-T2, R24-T2, MOD). Ampliación para el recuperatorio (dic. 2026): sección m3-sp y 30 preguntas en formato del parcial, a partir de la corrección del Primer Parcial (pregunta 5 de cuenta de usuario, y la parte de grupos y Server Core de las preguntas 8 y 7) y de la consulta general (grupo de distribución, GPO/grupos/OU, NTFS vs carpeta compartida, Infrastructure Master y RID), citadas textualmente.",
  "agregado": "Marcado en bloques 'agregado': s2, que la cuenta puede deshabilitarse (inferido de Disable-ADAccount p26 y del TP2); s4, User vs Computer configuration; s6, membresía universal en el Catálogo Global y qué es el grupo 'Local'; s7, nombre AGDLP/AGUDLP; s8, ámbito y miembros de los grupos incorporados, su uso, y la aclaración de que Domain Admins es Global y vive en Users (la tabla de la cátedra lo pone en Built-in); s9, significado de cada identidad especial; s10, nombre del contenedor Computers, que no admite GPO, y redirusr.exe; s12, significado de Discretionary y SACL; s14, significado de -i/-k/-d/-p/-r/-l/-o, formato estándar del CSV de csvde y por qué se importan cuentas deshabilitadas (userAccountControl 514); s17, ejemplo de tubería Get-ADUser | Set-ADUser. En las respuestas modelo de desarrollo, los mismos agregados (ámbitos de los incorporados, identidades especiales). En m3-sp: reconstrucción dudosa de la opción truncada \"no puede ser agregada directamente al grupo…\"; contradicciones explicadas con 'Para el examen' / 'Técnicamente' (políticas de cuenta por OU vs Fine-Grained Password Policies aplicadas a grupos globales; RID Master); precisión sobre vínculo de GPO a sitio/dominio/OU y filtrado de seguridad. Esos puntos no se evalúan en el quiz.",
  "huecos": "El formato del archivo CSV para csvde no aparece en p22 ni en el TP2 ('con las indicaciones del profesor'); se dio en un bloque agregado. Las diapositivas p22 y p23 listan los parámetros sin explicarlos. La diapositiva de Demostración (p31) sólo tiene títulos. No hubo imágenes ilegibles."
 },
 "auditoria": [
  {
   "tema": "Objetivo: Administrar cuentas de usuarios con herramientas gráficas",
   "seccion": "m3-s2",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Administrar cuentas de grupos con herramientas gráficas",
   "seccion": "m3-s5",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Administrar cuentas de computadoras con herramientas gráficas",
   "seccion": "m3-s10",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Delegar permisos para administrar objetos de AD DS",
   "seccion": "m3-s12",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo p20: Usar herramientas de línea de comandos para automatizar la administración de AD",
   "seccion": "m3-s13",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo p20: Usar cmdlets Windows PowerShell para automatizar la administración de AD",
   "seccion": "m3-s16",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo p20: Hacer conjunto de operaciones con Windows PowerShell",
   "seccion": "m3-s17",
   "estado": "cubierto"
  },
  {
   "tema": "Título p3–5: Herramientas para Administrar Objetos de Active Directory",
   "seccion": "m3-s1",
   "estado": "cubierto"
  },
  {
   "tema": "Título p6: Cuentas de Usuario",
   "seccion": "m3-s2",
   "estado": "cubierto"
  },
  {
   "tema": "Título p7: Cuentas de Usuario: Atributos",
   "seccion": "m3-s3",
   "estado": "cubierto"
  },
  {
   "tema": "Título p8: Cuentas de Usuarios: Perfiles administrados con Políticas de Grupo",
   "seccion": "m3-s4",
   "estado": "cubierto"
  },
  {
   "tema": "Título p9: Cuentas de Grupos (tipos)",
   "seccion": "m3-s5",
   "estado": "cubierto"
  },
  {
   "tema": "Título p10–11: Ámbito de Alcance de los Grupos [img] (p10 diagrama)",
   "seccion": "m3-s6",
   "estado": "cubierto"
  },
  {
   "tema": "Título p10–11: Ámbito de Alcance de los Grupos [img] (p11 IGDLP)",
   "seccion": "m3-s7",
   "estado": "cubierto"
  },
  {
   "tema": "Título p12: Estrategia para Administrar Grupos [img] (tabla de ámbitos)",
   "seccion": "m3-s6",
   "estado": "cubierto"
  },
  {
   "tema": "Título p13–14: Grupos Incorporados",
   "seccion": "m3-s8",
   "estado": "cubierto"
  },
  {
   "tema": "Título p15: Grupos de Identidades Especiales",
   "seccion": "m3-s9",
   "estado": "cubierto"
  },
  {
   "tema": "Título p16: Cuentas de Computadoras",
   "seccion": "m3-s10",
   "estado": "cubierto"
  },
  {
   "tema": "Título p17: Permisos para Crear Cuentas de Computadoras",
   "seccion": "m3-s10",
   "estado": "cubierto"
  },
  {
   "tema": "Título p18: Cuentas de Computadoras y Canales Seguros",
   "seccion": "m3-s11",
   "estado": "cubierto"
  },
  {
   "tema": "Título p19: Delegar Administración",
   "seccion": "m3-s12",
   "estado": "cubierto"
  },
  {
   "tema": "Título p20: Automatizar la Administración de AD DS",
   "seccion": "m3-s13",
   "estado": "cubierto"
  },
  {
   "tema": "Título p21: Herramientas de Línea de Comandos",
   "seccion": "m3-s13",
   "estado": "cubierto"
  },
  {
   "tema": "Título p22: Herramienta CSVDE [img]",
   "seccion": "m3-s14",
   "estado": "cubierto"
  },
  {
   "tema": "Título p23: Herramienta LDIFDE [img]",
   "seccion": "m3-s14",
   "estado": "cubierto"
  },
  {
   "tema": "Título p24: Comandos de Active Directory",
   "seccion": "m3-s15",
   "estado": "cubierto"
  },
  {
   "tema": "Título p25: Windows PowerShell para Administrar Active Directory [img]",
   "seccion": "m3-s16",
   "estado": "cubierto"
  },
  {
   "tema": "Título p26: Cmdlets para Administrar Cuentas de Usuario [img]",
   "seccion": "m3-s16",
   "estado": "cubierto"
  },
  {
   "tema": "Título p27: Cmdlets para Administrar Cuentas de Grupo [img]",
   "seccion": "m3-s16",
   "estado": "cubierto"
  },
  {
   "tema": "Título p28: Cmdlets para Administrar Cuentas de Computadoras [img]",
   "seccion": "m3-s16",
   "estado": "cubierto"
  },
  {
   "tema": "Título p29: Cmdlets para Administrar Unidades Organizacionales [img]",
   "seccion": "m3-s16",
   "estado": "cubierto"
  },
  {
   "tema": "Título p30: Operaciones Combinadas con Windows PowerShell",
   "seccion": "m3-s17",
   "estado": "cubierto"
  },
  {
   "tema": "Título p31: Demostración",
   "seccion": "m3-s17",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: P5 cuenta de usuario (5 opciones, 3 correctas)",
   "seccion": "m3-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: P8 políticas distintas por sector, opción 'grupo global por cada necesidad'",
   "seccion": "m3-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: P7 Server Core, opción Active Directory Users and Computers (gráfica)",
   "seccion": "m3-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: grupo de distribución únicamente para correo electrónico",
   "seccion": "m3-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: GPO, grupos y unidades organizacionales (los grupos filtran, la cuenta en la OU hereda)",
   "seccion": "m3-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: directiva por defecto del dominio y de los controladores de dominio",
   "seccion": "m3-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: permisos NTFS vs carpeta compartida (vínculo con la cuenta de usuario)",
   "seccion": "m3-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: automatización de altas con PowerShell y administración remota",
   "seccion": "m3-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: Infrastructure Master y RID (mover usuarios entre dominios)",
   "seccion": "m3-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: las preguntas son casos concretos, no hipótesis",
   "seccion": "m3-sp",
   "estado": "cubierto"
  }
 ],
 "glosario": [
  {
   "termino": "Cuenta de usuario",
   "def": "Objeto de AD DS que en general identifica a una persona o a un proceso; permite o deniega logeo, acceso a servicios o procesos, objetos de AD DS, archivos, impresoras y carpetas compartidas.",
   "seccion": "m3-s2"
  },
  {
   "termino": "Log on hour / Log on to",
   "def": "Atributos de la cuenta: en qué horas del día y desde qué equipos puede iniciar sesión el usuario.",
   "seccion": "m3-s3"
  },
  {
   "termino": "Account Expires",
   "def": "Atributo que define si la cuenta vence: Never o End of (una fecha).",
   "seccion": "m3-s3"
  },
  {
   "termino": "Profile path",
   "def": "Camino en el servidor donde se guarda el escritorio del usuario, para tenerlo en cualquier estación.",
   "seccion": "m3-s3"
  },
  {
   "termino": "Logon script",
   "def": "Camino en el servidor de los scripts que se ejecutan al momento del logon.",
   "seccion": "m3-s3"
  },
  {
   "termino": "Home Folder",
   "def": "Carpeta en el servidor para guardar documentos u otros archivos del usuario.",
   "seccion": "m3-s3"
  },
  {
   "termino": "Grupo de distribución",
   "def": "Usado con aplicaciones de mail; no se le pueden asignar permisos.",
   "seccion": "m3-s5"
  },
  {
   "termino": "Grupo de seguridad",
   "def": "Se usa para otorgar permisos y también sirve para aplicaciones de mail.",
   "seccion": "m3-s5"
  },
  {
   "termino": "Grupo Global",
   "def": "Miembros sólo del mismo dominio (U, C, GG); recibe permisos en el dominio o en un dominio de confianza.",
   "seccion": "m3-s6"
  },
  {
   "termino": "Grupo Local de dominio",
   "def": "Admite miembros del dominio, del bosque y de dominios externos de confianza; recibe permisos sólo en su dominio.",
   "seccion": "m3-s6"
  },
  {
   "termino": "Grupo Universal",
   "def": "Miembros U, C, GG, UG de cualquier dominio del bosque (no de externos); recibe permisos en todo el bosque.",
   "seccion": "m3-s6"
  },
  {
   "termino": "IGDLP",
   "def": "Estrategia de la cátedra: Identidades en grupos Globales, los Globales en grupos de Dominio Local, y los Permisos al Dominio Local.",
   "seccion": "m3-s7"
  },
  {
   "termino": "Grupo incorporado",
   "def": "Grupo que se genera al instalar el SO; en su mayoría con privilegios especiales para delegar tareas administrativas.",
   "seccion": "m3-s8"
  },
  {
   "termino": "Forest Root Domain",
   "def": "Dominio raíz del bosque; en su contenedor de Usuarios están Enterprise Admins y Schema Admins.",
   "seccion": "m3-s8"
  },
  {
   "termino": "Contenedor Built-in",
   "def": "Contenedor de cada dominio donde están Administrators, Server/Account/Backup/Print Operators (y, según la cátedra, Domain Admins).",
   "seccion": "m3-s8"
  },
  {
   "termino": "Grupo de identidades especiales",
   "def": "Grupo cuyos miembros controla automáticamente el SO; da acceso según el tipo de autenticación o conexión. Ej.: Everyone, Authenticated users.",
   "seccion": "m3-s9"
  },
  {
   "termino": "Contenedor de computadoras",
   "def": "Contenedor por defecto donde se crean las cuentas de computadora; no es una OU.",
   "seccion": "m3-s10"
  },
  {
   "termino": "redircmp.exe",
   "def": "Comando que redirecciona el contenedor de computadoras por defecto hacia una OU creada por el usuario.",
   "seccion": "m3-s10"
  },
  {
   "termino": "Canal seguro",
   "def": "Conexión segura entre la computadora y el DC, generada con el sAMAccountName y la password de la cuenta de computadora.",
   "seccion": "m3-s11"
  },
  {
   "termino": "ACE",
   "def": "Access Control Entry: cada permiso de un objeto de AD.",
   "seccion": "m3-s12"
  },
  {
   "termino": "DACL",
   "def": "Discretionary Access Control List: el conjunto de permisos (ACE) de un objeto; sobre una OU sirve para delegar tareas.",
   "seccion": "m3-s12"
  },
  {
   "termino": "Denegar explícito",
   "def": "Excepción a la acumulación de permisos: si se otorga en forma explícita, vale siempre denegar.",
   "seccion": "m3-s12"
  },
  {
   "termino": "CSVDE vs LDIFDE",
   "def": "CSVDE exporta e importa (crea) con archivos .csv; LDIFDE exporta y crea, modifica o borra con archivos LDIF.",
   "seccion": "m3-s14"
  },
  {
   "termino": "Operación combinada",
   "def": "Una simple acción que modifica muchos objetos: definir un query y modificar los objetos alcanzados.",
   "seccion": "m3-s17"
  },
  {
   "termino": "Password never expires / Account expires: Never",
   "def": "Opciones de la cuenta (captura de M3 p6) para que la contraseña o la cuenta no venzan. En el Parcial 1, \"la contraseña de una cuenta de usuario del dominio puede no expirar nunca\" fue verdadera.",
   "seccion": "m3-sp"
  },
  {
   "termino": "Deshabilitar una cuenta",
   "def": "Dejar la cuenta inutilizable sin borrarla. Lo puede hacer un usuario con privilegios de administrador (verdadera en el Parcial 1; falsa en 2025 la versión \"no puede ser deshabilitada\"). Cmdlet Disable-ADAccount (p26).",
   "seccion": "m3-sp"
  },
  {
   "termino": "Exclusión de una GPO por grupo",
   "def": "Según el profe, la GPO no se asigna a grupos: se enlaza a la OU y la ejecutan las cuentas de usuario y de computadora que están ahí. Una cuenta puesta en un grupo sin permiso para ejecutar la política queda excluida aunque siga en la OU.",
   "seccion": "m3-sp"
  },
  {
   "termino": "Directiva por defecto del dominio",
   "def": "La directiva que viene a nivel dominio y rige para todos los usuarios del dominio. Es la opción si alcanza con una sola directiva y no se quieren OU extra. Para los controladores de dominio existe su propia directiva por defecto.",
   "seccion": "m3-sp"
  },
  {
   "termino": "Fine-Grained Password Policy",
   "def": "Agregado: política de contraseña y bloqueo que se aplica a usuarios o grupos globales de seguridad. En el material sólo aparece en el mapa de cmdlets de p25. Para el examen manda el profe: políticas de cuenta distintas por sector = OU con políticas distintas.",
   "seccion": "m3-sp"
  }
 ],
 "quiz": [
  {
   "id": "m3-q01",
   "seccion": "m3-s5",
   "tema": "Tipos de grupos",
   "pide": "verdaderas",
   "sobre": "los tipos de grupos en AD DS",
   "opciones": [
    {
     "t": "Un grupo de seguridad se usa para otorgar permisos, como así también puede usarse con aplicaciones de correo electrónico.",
     "v": true
    },
    {
     "t": "Un grupo de distribución se usa con aplicaciones de mail, como así también para asignar permisos NTFS sobre carpetas.",
     "v": false
    },
    {
     "t": "A un grupo de distribución no se le pueden asignar permisos, aunque lo usen aplicaciones como el correo electrónico.",
     "v": true
    },
    {
     "t": "Un grupo de seguridad se usa para otorgar permisos, pero no puede usarse con aplicaciones de correo electrónico.",
     "v": false
    },
    {
     "t": "El tipo del grupo (distribución o seguridad) define en qué parte del bosque se le pueden asignar permisos.",
     "v": false
    }
   ],
   "explicacion": "M3 p9: los de distribución se usan con mail y no se les pueden asignar permisos; los de seguridad otorgan permisos y también sirven para mail. Por eso son verdaderas la del grupo de seguridad que sirve para las dos cosas y la del grupo de distribución sin permisos. La que le da permisos NTFS al de distribución y la que le niega el mail al de seguridad invierten una mitad de p9. La que dice que el tipo define dónde se asignan permisos confunde tipo con ámbito: eso lo fija el ámbito (p12)."
  },
  {
   "id": "m3-q02",
   "seccion": "m3-s5",
   "tema": "Tipos de grupos",
   "pide": "falsas",
   "sobre": "la asignación de permisos según el tipo de grupo",
   "opciones": [
    {
     "t": "Al grupo de distribución global \"Vendedores Globales\" le puedo asignar permisos NTFS sobre sus carpetas y archivos.",
     "v": false
    },
    {
     "t": "Al grupo de seguridad global \"Mecánicos Globales\" le puedo asignar permisos NTFS y permisos de carpeta compartida.",
     "v": true
    },
    {
     "t": "A un grupo de distribución se le pueden dar permisos de carpeta compartida, pero no permisos NTFS sobre los archivos.",
     "v": false
    },
    {
     "t": "Un grupo de seguridad sirve tanto para dar permisos de acceso como para que una aplicación de correo envíe mails a sus miembros.",
     "v": true
    },
    {
     "t": "Sólo los grupos de distribución pueden usarse con aplicaciones de correo; los de seguridad son exclusivos para permisos.",
     "v": false
    }
   ],
   "explicacion": "Es el ítem MOD 6c desarmado. Por p9, a un grupo de distribución no se le puede asignar ningún permiso, ni NTFS ni de carpeta compartida: son falsas la de Vendedores Globales con NTFS y la que le da permisos de compartida al de distribución. También es falsa la de que sólo los de distribución sirven para mail, porque p9 dice que los de seguridad se pueden usar con aplicaciones de mail. Las de Mecánicos Globales (seguridad) y la del grupo de seguridad que sirve para las dos cosas son verdaderas."
  },
  {
   "id": "m3-q03",
   "seccion": "m3-s6",
   "tema": "Ámbito Global",
   "pide": "verdaderas",
   "sobre": "los miembros que admite un grupo de ámbito Global",
   "opciones": [
    {
     "t": "Puede tener como miembros usuarios, computadoras y otros grupos globales del mismo dominio.",
     "v": true
    },
    {
     "t": "Puede tener como miembros usuarios y computadoras de otros dominios del mismo bosque, pero no grupos.",
     "v": false
    },
    {
     "t": "Puede contener grupos universales del mismo dominio, pero no grupos locales de dominio.",
     "v": false
    },
    {
     "t": "Puede tener como miembros usuarios de un dominio externo de confianza, pero no computadoras.",
     "v": false
    },
    {
     "t": "No admite miembros de otros dominios del bosque ni de dominios externos de confianza.",
     "v": true
    }
   ],
   "explicacion": "Tabla de p12, fila Global: Same Domain = U, C, GG; Domain in Same Forest = N/A; Trusted External Domain = N/A. Son verdaderas la de usuarios, computadoras y globales del mismo dominio, y la de que no admite miembros de afuera. Los usuarios de otros dominios del bosque no pueden ser miembros (N/A). Tampoco los grupos universales: UG no figura en la columna del mismo dominio. Y los usuarios de dominios externos de confianza tampoco (N/A). Las que admiten esos miembros son falsas."
  },
  {
   "id": "m3-q04",
   "seccion": "m3-s6",
   "tema": "Ámbito Universal",
   "pide": "verdaderas",
   "sobre": "los grupos de ámbito Universal",
   "opciones": [
    {
     "t": "Se les pueden asignar permisos sobre recursos en cualquier parte del bosque.",
     "v": true
    },
    {
     "t": "Admiten usuarios, computadoras, grupos globales y universales de cualquier dominio del mismo bosque.",
     "v": true
    },
    {
     "t": "Admiten usuarios, computadoras y grupos globales de un dominio externo de confianza.",
     "v": false
    },
    {
     "t": "Pueden contener grupos locales de dominio del mismo dominio, como así también grupos globales.",
     "v": false
    },
    {
     "t": "Sólo se les pueden asignar permisos en el dominio donde se crearon, igual que a un Local de dominio.",
     "v": false
    }
   ],
   "explicacion": "Tabla de p12, fila Universal: Same Domain y Same Forest = U, C, GG, UG; Trusted External Domain = N/A; Permissions = Anywhere in the forest. Son verdaderas la de permisos en todo el bosque y la de miembros de cualquier dominio del bosque. La de miembros de un dominio externo de confianza es falsa (N/A). La de grupos locales de dominio también: DLG no está entre los miembros del Universal. La de permisos sólo en el dominio describe al Local de dominio, no al Universal."
  },
  {
   "id": "m3-q05",
   "seccion": "m3-s6",
   "tema": "Ámbito Local de dominio",
   "pide": "falsas",
   "sobre": "los grupos de ámbito Local de dominio",
   "opciones": [
    {
     "t": "Admiten usuarios, computadoras y grupos globales, locales de dominio y universales de su mismo dominio.",
     "v": true
    },
    {
     "t": "Admiten usuarios, computadoras y grupos globales que provienen de un dominio externo de confianza.",
     "v": true
    },
    {
     "t": "Admiten grupos locales de dominio de otro dominio del bosque, como así también sus grupos universales.",
     "v": false
    },
    {
     "t": "Se les pueden asignar permisos sobre recursos en cualquier parte del bosque.",
     "v": false
    },
    {
     "t": "Se les pueden asignar permisos sobre recursos en cualquier parte de su dominio.",
     "v": true
    }
   ],
   "explicacion": "Tabla de p12, fila Domain Local: Same Domain = U, C, GG, DLG, UG; Same Forest = U, C, GG, UG; Trusted External = U, C, GG; Permissions = Anywhere in the domain. La de grupos locales de dominio de otro dominio es falsa: DLG sólo se acepta del mismo dominio, aunque los universales del bosque sí entran (la conjunción la hace falsa). La de permisos en todo el bosque es falsa porque eso es del Universal. Las otras tres repiten la tabla y son verdaderas."
  },
  {
   "id": "m3-q06",
   "seccion": "m3-s6",
   "tema": "Alcance de permisos por ámbito",
   "pide": "verdaderas",
   "sobre": "dónde se le pueden asignar permisos a un grupo según su ámbito",
   "opciones": [
    {
     "t": "A un grupo Global, en cualquier parte del dominio o de un dominio de confianza.",
     "v": true
    },
    {
     "t": "A un grupo Local de dominio, en cualquier parte del dominio o de un dominio de confianza.",
     "v": false
    },
    {
     "t": "A un grupo Universal, en cualquier parte del bosque.",
     "v": true
    },
    {
     "t": "A un grupo Global, sólo en el equipo local donde fue creado.",
     "v": false
    },
    {
     "t": "A un grupo Local (de equipo), sólo en el equipo local.",
     "v": true
    }
   ],
   "explicacion": "Columna 'Can be Assigned Permissions to Resources' de p12: Local = on the local computer only; Domain Local = anywhere in the domain; Universal = anywhere in the forest; Global = anywhere in the domain or a trusted domain. La del Local de dominio con dominios de confianza le pone el alcance del Global: es falsa. La del Global sólo en el equipo local le pone el alcance del grupo Local: también es falsa. Las otras tres coinciden con la tabla."
  },
  {
   "id": "m3-q07",
   "seccion": "m3-s6",
   "tema": "Diagrama de ámbitos",
   "pide": "falsas",
   "sobre": "el diagrama de ámbitos de grupos con dos dominios de la cátedra",
   "opciones": [
    {
     "t": "Los usuarios se agrupan primero en grupos globales de su propio dominio.",
     "v": true
    },
    {
     "t": "Los permisos sobre los recursos se asignan a los grupos locales de dominio.",
     "v": true
    },
    {
     "t": "Un grupo universal de un dominio puede ser miembro de un grupo local de dominio de otro dominio.",
     "v": true
    },
    {
     "t": "Los usuarios de un dominio se agregan directamente a los grupos globales del otro dominio.",
     "v": false
    },
    {
     "t": "Los grupos globales reciben los permisos sobre los recursos, y los locales de dominio agrupan a los usuarios.",
     "v": false
    }
   ],
   "explicacion": "Diagrama de p10: en cada dominio, usuarios → Global Group → Domain Local → recurso; en Domain 2, un Universal group apunta a Domain Local de los dos dominios. Por eso son verdaderas las de usuarios en globales de su dominio, permisos en los locales de dominio y universal en un local de dominio de otro dominio. Es falsa la de usuarios en globales del otro dominio: p12 dice que el Global no acepta miembros de otro dominio (N/A). También es falsa la que invierte los papeles de global y local de dominio."
  },
  {
   "id": "m3-q08",
   "seccion": "m3-s7",
   "tema": "IGDLP",
   "pide": "verdaderas",
   "sobre": "la estrategia de grupos IGDLP de la cátedra",
   "opciones": [
    {
     "t": "La sigla responde a Identidades, Global, Dominio Local y Permisos.",
     "v": true
    },
    {
     "t": "En el ejemplo, el grupo global Ventas es miembro del grupo de dominio local Ventas Lectura.",
     "v": true
    },
    {
     "t": "En el ejemplo, el permiso Permitir Leer sobre Documentos de Ventas se asigna al grupo global Ventas.",
     "v": false
    },
    {
     "t": "Auditores (Global), de no-docentes.edu.ar, también es miembro de Ventas Lectura, que está en clase.net.",
     "v": true
    },
    {
     "t": "Los usuarios se colocan en el grupo de dominio local, y luego éste se incluye dentro del grupo global.",
     "v": false
    }
   ],
   "explicacion": "Diapositiva p11: Identidades (Usuarios) → Ventas (Global) → Ventas Lectura (Dominio Local) ← Permisos (Permitir Leer sobre Documentos de Ventas); y Auditores (Global) de no-docentes.edu.ar también entra en Ventas Lectura. La que pone el permiso en el grupo global es falsa: el permiso va al de dominio local. La que mete a los usuarios en el local de dominio y a éste dentro del global invierte el orden: un global no puede contener grupos locales de dominio (p12). Las otras tres son la lectura literal de la imagen."
  },
  {
   "id": "m3-q09",
   "seccion": "m3-s7",
   "tema": "IGDLP",
   "pide": "falsas",
   "sobre": "la estrategia IGDLP",
   "opciones": [
    {
     "t": "El permiso sobre el recurso se asigna una sola vez y después el acceso se maneja con membresías de grupos.",
     "v": true
    },
    {
     "t": "Para dar lectura a los auditores de otro dominio, hay que asignar el permiso a cada usuario auditor.",
     "v": false
    },
    {
     "t": "Las identidades (cuentas de usuario) se agrupan en grupos globales según su función.",
     "v": true
    },
    {
     "t": "El grupo de dominio local se crea en el dominio de los usuarios, no en el dominio del recurso.",
     "v": false
    },
    {
     "t": "La G de IGDLP alude al grupo Global y la P alude a los Perfiles (Profile path) de los usuarios.",
     "v": false
    }
   ],
   "explicacion": "En p11 el permiso Permitir Leer se da una vez, a Ventas Lectura, y Auditores (Global) se agrega como miembro: no se tocan permisos por usuario. Por eso es falsa la de asignar el permiso a cada auditor. Ventas Lectura está en clase.net, el dominio del servidor con Documentos de Ventas: es falsa la de crearlo en el dominio de los usuarios (los auditores son de no-docentes.edu.ar). La P es de Permisos, no de Perfiles: el Profile path es un atributo de la cuenta (p7). Las otras dos son verdaderas."
  },
  {
   "id": "m3-q10",
   "seccion": "m3-s8",
   "tema": "Grupos incorporados",
   "pide": "verdaderas",
   "sobre": "los grupos incorporados",
   "opciones": [
    {
     "t": "Se generan al instalar el sistema operativo.",
     "v": true
    },
    {
     "t": "En su mayoría tienen privilegios especiales para poder delegar tareas administrativas.",
     "v": true
    },
    {
     "t": "Sus miembros son controlados automáticamente por el sistema operativo según el tipo de conexión.",
     "v": false
    },
    {
     "t": "Enterprise Admins y Schema Admins se ubican en el contenedor de Usuarios del Forest Root Domain.",
     "v": true
    },
    {
     "t": "Se generan al instalar el sistema operativo, pero no sirven para delegar tareas administrativas.",
     "v": false
    }
   ],
   "explicacion": "M3 p13: se generan al instalar el SO y en su mayoría tienen privilegios especiales para delegar tareas administrativas. La tabla de p14 ubica Enterprise Admins y Schema Admins en el contenedor de Usuarios del Forest Root Domain. La de miembros controlados automáticamente según la conexión es la definición de los grupos de identidades especiales (p15), no de los incorporados. La de 'no sirven para delegar' contradice la segunda línea de p13."
  },
  {
   "id": "m3-q11",
   "seccion": "m3-s8",
   "tema": "Ubicación de los incorporados",
   "pide": "falsas",
   "sobre": "la ubicación de los grupos incorporados según la tabla de la cátedra",
   "opciones": [
    {
     "t": "Administrators se ubica en el contenedor Built-in de cada dominio.",
     "v": true
    },
    {
     "t": "Schema Admins se ubica en el contenedor Built-in de cada dominio.",
     "v": false
    },
    {
     "t": "Enterprise Admins se ubica en el contenedor de Usuarios del Forest Root Domain.",
     "v": true
    },
    {
     "t": "Backup Operators y Print Operators se ubican en el contenedor Built-in de cada dominio.",
     "v": true
    },
    {
     "t": "Account Operators y Server Operators se ubican en el contenedor Built-in de cada dominio.",
     "v": true
    }
   ],
   "explicacion": "Tabla de p14: Enterprise Admins y Schema Admins → contenedor de Usuarios del Forest Root Domain. Administrators, Domain Admins, Server Operators, Account Operators, Backup Operators y Print Operators → contenedor Built-in de cada dominio. La única falsa es la que pone Schema Admins en el Built-in de cada dominio: existe una sola vez, en el dominio raíz del bosque. Las demás coinciden con la tabla. Ojo: acá hay una sola correcta, y elegir otra anula la respuesta."
  },
  {
   "id": "m3-q12",
   "seccion": "m3-s8",
   "tema": "Conteo de incorporados",
   "pide": "verdaderas",
   "sobre": "los grupos incorporados en un bosque con un árbol de tres dominios",
   "opciones": [
    {
     "t": "Hay un solo grupo Enterprise Admins, ubicado en el dominio raíz del bosque.",
     "v": true
    },
    {
     "t": "Hay tres grupos Schema Admins, uno en el contenedor de Usuarios de cada dominio.",
     "v": false
    },
    {
     "t": "Hay un grupo Administrators en el contenedor Built-in de cada uno de los tres dominios.",
     "v": true
    },
    {
     "t": "Hay un Enterprise Admins por árbol, como así también un Domain Admins por cada dominio.",
     "v": false
    },
    {
     "t": "Hay tres grupos Account Operators, uno en el contenedor Built-in de cada dominio.",
     "v": true
    }
   ],
   "explicacion": "Sale de la columna Ubicación de p14, con el mismo razonamiento que el conteo de FSMO (M2). Enterprise Admins y Schema Admins están en el Forest Root Domain: uno por bosque. Por eso es falsa la de tres Schema Admins. Administrators y Account Operators están en el Built-in de cada dominio: tres de cada uno. La de un Enterprise Admins por árbol es la trampa del 'por árbol': el árbol no es ubicación de ningún grupo de la tabla, y aunque la segunda mitad (Domain Admins por dominio) es cierta, la primera la invalida."
  },
  {
   "id": "m3-q13",
   "seccion": "m3-s9",
   "tema": "Identidades especiales",
   "pide": "verdaderas",
   "sobre": "los grupos de identidades especiales",
   "opciones": [
    {
     "t": "Sus miembros son controlados automáticamente por el sistema operativo.",
     "v": true
    },
    {
     "t": "El sistema operativo puede usarlos para otorgar acceso a recursos según el tipo de autenticación o conexión.",
     "v": true
    },
    {
     "t": "Se generan al instalar el sistema operativo y se ubican en el contenedor Built-in de cada dominio.",
     "v": false
    },
    {
     "t": "Es el administrador quien decide qué usuarios son miembros, como en cualquier grupo de seguridad.",
     "v": false
    },
    {
     "t": "Se usan para dar accesos sin basarse en cuentas de usuario.",
     "v": true
    }
   ],
   "explicacion": "M3 p15: miembros controlados automáticamente por el SO; se usan para otorgar acceso a recursos basado en el tipo de autenticación o conexión, y para dar accesos sin basarse en cuentas de usuario. La de 'se generan al instalar el SO y están en Built-in' mezcla la definición de grupos incorporados (p13–14). La de que el administrador elige los miembros contradice el 'controlados automáticamente'."
  },
  {
   "id": "m3-q14",
   "seccion": "m3-s9",
   "tema": "Ejemplos de identidades especiales",
   "pide": "falsas",
   "sobre": "los ejemplos de grupos de identidades especiales",
   "opciones": [
    {
     "t": "Anonymous logon, Authenticated users y Everyone son grupos de identidades especiales.",
     "v": true
    },
    {
     "t": "Network y Creator Owner son grupos de identidades especiales.",
     "v": true
    },
    {
     "t": "Authenticated users y Account Operators son grupos de identidades especiales.",
     "v": false
    },
    {
     "t": "Everyone es un grupo incorporado que se ubica en el contenedor Built-in de cada dominio.",
     "v": false
    }
   ],
   "explicacion": "La lista de p15 es Anonymous logon, Authenticated users, Everyone, Network y Creator Owner: las dos primeras afirmaciones son verdaderas. La de Account Operators es falsa: es un grupo incorporado del contenedor Built-in (p14), aunque Authenticated users sí sea identidad especial (una mitad falsa invalida la conjunción). La de Everyone como grupo incorporado de Built-in es falsa: es identidad especial, sus miembros los controla el SO y no está en la tabla de p14."
  },
  {
   "id": "m3-q15",
   "seccion": "m3-s2",
   "tema": "Cuenta de usuario",
   "pide": "verdaderas",
   "sobre": "el objeto de Active Directory \"cuenta de usuario\"",
   "opciones": [
    {
     "t": "Permite asignar permisos sobre una carpeta, como así también permite que el usuario pueda iniciar sesión en un servidor desde un escritorio remoto.",
     "v": true
    },
    {
     "t": "Permite asignar permisos NTFS sobre una carpeta, pero no permite asignar permisos de carpeta compartida sobre esa misma carpeta.",
     "v": false
    },
    {
     "t": "Permite asignar privilegios en un servidor, como así también permite denegar el acceso a servicios y procesos.",
     "v": true
    },
    {
     "t": "Permite configurar desde qué equipo cliente y en cuáles horas del día se puede logear al dominio.",
     "v": true
    },
    {
     "t": "Puede no expirar nunca, y no puede ser deshabilitada por el usuario Administrator: sólo puede ser modificada o borrada.",
     "v": false
    }
   ],
   "explicacion": "Es P25-T1 MC8. Por p6, la cuenta permite o deniega el logeo sobre una computadora o servidor (incluye el escritorio remoto), el acceso a servicios o procesos, y el acceso a archivos y carpetas compartidas. Por eso son verdaderas la de permisos más escritorio remoto y la de privilegios más denegar servicios. La de desde qué equipo y en qué horas es Log on to más Log on hour (p7). La de 'pero no de carpeta compartida' niega un recurso de p6. La del Administrator inventa una restricción: una cuenta se puede deshabilitar (Disable-ADAccount, p26)."
  },
  {
   "id": "m3-q16",
   "seccion": "m3-s2",
   "tema": "Cuenta de usuario",
   "pide": "verdaderas",
   "sobre": "la cuenta de usuario de AD DS",
   "opciones": [
    {
     "t": "Permite asignar permisos sobre una carpeta, pero no permite que el usuario inicie sesión en un servidor desde un escritorio remoto.",
     "v": false
    },
    {
     "t": "Permite asignar permisos NTFS sobre una carpeta, pero no permite asignar permisos NTFS sobre un archivo.",
     "v": false
    },
    {
     "t": "Permite asignar privilegios en un servidor, pero no permite denegar el acceso a servicios y procesos.",
     "v": false
    },
    {
     "t": "Permite restringir el inicio de sesión a ciertas estaciones (Log on to) y a ciertas franjas horarias (Log on hour).",
     "v": true
    },
    {
     "t": "Puede ser deshabilitada por el usuario Administrator.",
     "v": true
    }
   ],
   "explicacion": "Es P25-T2 MC8, el espejo del Tema 1: los conectores 'pero no' de las tres primeras niegan cosas que p6 permite. El logeo sobre un servidor se puede permitir o denegar, y los archivos y los servicios o procesos figuran en p6 con 'Permitir o Denegar'. Son verdaderas la de Log on to y Log on hour (p7) y la de que el Administrator puede deshabilitar la cuenta (cmdlet Disable-ADAccount de p26; en el TP2 la plantilla se crea con 'Account is disabled')."
  },
  {
   "id": "m3-q17",
   "seccion": "m3-s2",
   "tema": "Cuenta de usuario: definición",
   "pide": "falsas",
   "sobre": "la definición y el uso de la cuenta de usuario",
   "opciones": [
    {
     "t": "Un usuario es un objeto de AD DS que en general identifica a una persona o a un proceso.",
     "v": true
    },
    {
     "t": "Un usuario es un objeto de AD DS que identifica siempre a una persona; los procesos usan cuentas de computadora.",
     "v": false
    },
    {
     "t": "Con la cuenta se puede permitir o denegar el acceso a objetos de AD DS, archivos, impresoras y carpetas compartidas.",
     "v": true
    },
    {
     "t": "Con la cuenta se puede denegar el logeo sobre una computadora, pero no sobre un servidor.",
     "v": false
    },
    {
     "t": "Para crear cuentas de usuario sólo puede usarse la consola Active Directory Users and Computers.",
     "v": false
    }
   ],
   "explicacion": "M3 p6: 'Un usuario es un objeto de AD DS que en general identifica a una persona o a un proceso'. La de 'siempre una persona' cambia el 'en general' por un absoluto y le quita los procesos. p6 habla de logeo 'sobre una computadora o servidor': limitarlo a la computadora es falso. Y p6 cierra con 'se pueden usar cualquiera de las herramientas descriptas' (snap-ins, ADAC, PowerShell, ds*): el 'sólo ADUC' es una restricción inventada. Las otras dos son textuales."
  },
  {
   "id": "m3-q18",
   "seccion": "m3-s2",
   "tema": "Cuenta de usuario",
   "pide": "verdaderas",
   "sobre": "lo que permite hacer una cuenta de usuario",
   "opciones": [
    {
     "t": "Permite denegarle a un usuario el acceso a una impresora, como así también a una carpeta compartida.",
     "v": true
    },
    {
     "t": "Permite permitir o denegar el acceso a archivos e impresoras, pero no a los objetos del propio AD DS.",
     "v": false
    },
    {
     "t": "Puede crearse con cualquiera de las herramientas descriptas: snap-ins, ADAC, PowerShell o comandos ds.",
     "v": true
    },
    {
     "t": "Permite asignar permisos sobre una carpeta compartida, pero no sobre los archivos que esa carpeta contiene.",
     "v": false
    },
    {
     "t": "Permite permitir el logeo sobre un servidor, pero denegarlo sólo es posible a través de un grupo.",
     "v": false
    }
   ],
   "explicacion": "M3 p6 lista, siempre como 'Permitir o Denegar': logeo sobre computadora o servidor, servicios o procesos, objetos de AD DS, archivos, impresoras y carpetas compartidas. Son verdaderas la de denegar impresora y carpeta compartida, y la de crearla con cualquier herramienta. Son falsas: la que excluye los objetos de AD DS (están en la lista), la que excluye los archivos (están en la lista) y la que dice que la denegación sólo va por grupo (p6 lo permite sobre la cuenta, y p19 dice que los permisos se otorgan a usuarios o grupos)."
  },
  {
   "id": "m3-q19",
   "seccion": "m3-s3",
   "tema": "Atributos de la cuenta",
   "pide": "verdaderas",
   "sobre": "los atributos de la cuenta de usuario",
   "opciones": [
    {
     "t": "Log on hour permite definir en qué horas del día el usuario puede iniciar sesión.",
     "v": true
    },
    {
     "t": "Log on to permite definir desde qué equipos el usuario puede iniciar sesión.",
     "v": true
    },
    {
     "t": "Account Expires define cada cuántos días el usuario está obligado a cambiar su contraseña.",
     "v": false
    },
    {
     "t": "Smart Card is required for interactive log on exige tarjeta inteligente para el inicio de sesión interactivo.",
     "v": true
    },
    {
     "t": "Member of muestra los grupos de los que la cuenta de usuario es miembro.",
     "v": true
    }
   ],
   "explicacion": "Todos son atributos de p7. Log on hour = cuándo; Log on to = desde dónde; Smart Card is required for interactive log on = tarjeta para el logon interactivo; Member of = membresía de grupos. La de Account Expires mezcla dos atributos: Account Expires es la fecha en que vence la cuenta (en la captura de p6, Never o End of), y obligar a cambiar la contraseña es otro atributo, 'User must change password at next log on', que además es para el próximo logon y no cada tantos días."
  },
  {
   "id": "m3-q20",
   "seccion": "m3-s3",
   "tema": "Atributos de perfil",
   "pide": "falsas",
   "sobre": "los atributos de perfil (Profiles) de la cuenta de usuario",
   "opciones": [
    {
     "t": "Profile path guarda el camino en el servidor donde se almacena el escritorio, para tenerlo desde cualquier estación en la que se logee.",
     "v": true
    },
    {
     "t": "Logon script guarda el camino en el servidor donde se almacena el escritorio del usuario.",
     "v": false
    },
    {
     "t": "Logon script indica el camino en el servidor de los scripts que se ejecutan al momento del logon.",
     "v": true
    },
    {
     "t": "Home Folder indica el camino en el servidor de los scripts que se ejecutan al cerrar la sesión.",
     "v": false
    },
    {
     "t": "Home Folder sirve para guardar documentos u otro tipo de archivos en el servidor.",
     "v": true
    }
   ],
   "explicacion": "M3 p7 define tres atributos de Profiles. Profile path: camino donde se almacena el escritorio, para tenerlo desde cualquier estación. Logon script: camino de los scripts que se ejecutan en el logon. Home Folder: guardar documentos u otros archivos en el servidor. Son falsas la que le asigna a Logon script la función de Profile path, y la que le asigna a Home Folder la de los scripts (además, p7 habla del momento del logon, no del cierre de sesión)."
  },
  {
   "id": "m3-q21",
   "seccion": "m3-s3",
   "tema": "Configuración de la cuenta",
   "pide": "verdaderas",
   "sobre": "la configuración de vencimiento y contraseña de una cuenta de usuario",
   "opciones": [
    {
     "t": "Se puede configurar para que no expire nunca o para que expire en una fecha determinada.",
     "v": true
    },
    {
     "t": "Se puede exigir que el usuario cambie la contraseña en el próximo inicio de sesión.",
     "v": true
    },
    {
     "t": "Puede configurarse para que no expire nunca, pero en ese caso ya no puede ser deshabilitada.",
     "v": false
    },
    {
     "t": "Organization y Member of son atributos de la cuenta de computadora, no de la cuenta de usuario.",
     "v": false
    }
   ],
   "explicacion": "Account Expires (p7) tiene, en la captura de ADAC de p6, las opciones Never y End of. 'User must change password at next log on' también es atributo de p7. La de 'no expira nunca, pero ya no puede ser deshabilitada' ata dos cosas que no dependen entre sí: que no venza no impide deshabilitarla (Disable-ADAccount, p26). Organization y Member of figuran en la lista de 'atributos de cuentas de usuario a configurar' de p7, así que la última es falsa."
  },
  {
   "id": "m3-q22",
   "seccion": "m3-s2",
   "tema": "Alta de usuario en ADAC",
   "pide": "verdaderas",
   "sobre": "el formulario de creación de usuario de Active Directory Administrative Center que muestra la cátedra",
   "opciones": [
    {
     "t": "Desde la sección Account se pueden configurar Log on hours y Log on to.",
     "v": true
    },
    {
     "t": "Permite marcar la cuenta como protegida contra el borrado accidental.",
     "v": true
    },
    {
     "t": "Por defecto, la cuenta nueva se crea dentro de la OU Domain Controllers del dominio.",
     "v": false
    },
    {
     "t": "Incluye opciones de contraseña como User must change password at next log on y Password never expires.",
     "v": true
    },
    {
     "t": "Los datos de Organization (cargo, departamento, compañía) sólo pueden cargarse con PowerShell.",
     "v": false
    }
   ],
   "explicacion": "Sale de la captura 'Create User' de p6. En Account aparecen 'Log on hours…' y 'Log on to…', la casilla 'Protect from accidental deletion' y las opciones 'User must change password at next log on' y 'Password never expires'. El campo 'Create in' dice CN=Users,DC=clase,DC=net: el contenedor Users, no la OU Domain Controllers. La sección Organization del mismo formulario tiene Job title, Department y Company, así que no hace falta PowerShell."
  },
  {
   "id": "m3-q23",
   "seccion": "m3-s4",
   "tema": "Perfiles con GPO",
   "pide": "falsas",
   "sobre": "los perfiles de usuario administrados con políticas de grupo",
   "opciones": [
    {
     "t": "Con políticas de grupo se pueden redirigir las carpetas de todos los usuarios de la OU en la que se aplica la política.",
     "v": true
    },
    {
     "t": "La redirección se configura desde User configuration\\Policies\\Windows Settings.",
     "v": true
    },
    {
     "t": "Se configura desde Computer Configuration\\Policies\\Windows Settings, porque la redirección se aplica al equipo.",
     "v": false
    },
    {
     "t": "Entre las carpetas que se pueden redirigir están Desktop, Start Menu, Document, Pictures y Favorites.",
     "v": true
    },
    {
     "t": "La redirección se hace usuario por usuario, editando el atributo Profile path de cada cuenta.",
     "v": false
    }
   ],
   "explicacion": "M3 p8: con políticas de grupo se redirigen las carpetas de todos los usuarios de la OU donde se aplica la política; se configura desde User configuration\\Policies\\Windows Settings; lista App Data, Desktop, Start Menu, Document, Pictures, Music, Videos, Favorites, Contacts, Download, Link, Search, Saved Games. Es falsa la de Computer Configuration: la rama es la de usuario. Es falsa la de 'usuario por usuario con Profile path': ese es el atributo individual de p7, y lo que resuelve la GPO es justamente no hacerlo de a uno."
  },
  {
   "id": "m3-q24",
   "seccion": "m3-s2",
   "tema": "Cuenta de usuario y permisos",
   "pide": "verdaderas",
   "sobre": "la cuenta de usuario y la asignación de permisos",
   "opciones": [
    {
     "t": "Permite asignar permisos NTFS sobre un archivo, como así también permisos de carpeta compartida sobre la carpeta que lo contiene.",
     "v": true
    },
    {
     "t": "Permite asignar permisos de carpeta compartida, pero no permisos NTFS, que sólo pueden asignarse a grupos.",
     "v": false
    },
    {
     "t": "Permite asignar permisos sobre una carpeta, pero la cuenta no puede deshabilitarse sin borrarla antes.",
     "v": false
    },
    {
     "t": "Permite permitir o denegar el acceso del usuario a servicios o procesos de un servidor.",
     "v": true
    },
    {
     "t": "Permite configurar en qué horas del día puede logearse, pero no desde qué equipo cliente.",
     "v": false
    }
   ],
   "explicacion": "p6 incluye archivos y carpetas compartidas entre los accesos que se permiten o deniegan con la cuenta, y también servicios o procesos: son verdaderas la de NTFS más compartida y la de servicios o procesos. La de 'NTFS sólo a grupos' contradice p19: los permisos pueden otorgarse a cuentas de usuarios o grupos. La de no poder deshabilitar sin borrar inventa una restricción (Disable-ADAccount, p26). La de horas sí pero equipo no niega Log on to, que figura en p7 junto a Log on hour."
  },
  {
   "id": "m3-q25",
   "seccion": "m3-s12",
   "tema": "ACE y DACL",
   "pide": "verdaderas",
   "sobre": "la delegación de administración en AD DS",
   "opciones": [
    {
     "t": "Los permisos de los objetos se llaman ACE (Access Control Entry).",
     "v": true
    },
    {
     "t": "El conjunto de permisos que tiene un objeto está listado en la DACL (Discretionary Access Control List).",
     "v": true
    },
    {
     "t": "Cada permiso de un objeto se llama DACL, y el conjunto de esos permisos se lista en la ACE.",
     "v": false
    },
    {
     "t": "Las DACL sobre una OU permiten delegar tareas como resetear la password de las cuentas de usuario.",
     "v": true
    },
    {
     "t": "Los permisos se heredan de hijos a padres: una OU toma los permisos de los objetos que contiene.",
     "v": false
    }
   ],
   "explicacion": "M3 p19: los permisos de los objetos se llaman ACE y el conjunto de permisos de un objeto está listado en la DACL; las DACL sobre una OU sirven para otorgar o denegar tareas administrativas (resetear passwords, crear objetos, borrar objetos). La que dice que cada permiso es una DACL y el conjunto es la ACE invierte los dos términos. La herencia va de padres a hijos, no al revés: la de 'hijos a padres' es falsa."
  },
  {
   "id": "m3-q26",
   "seccion": "m3-s12",
   "tema": "Reglas de los permisos",
   "pide": "falsas",
   "sobre": "los permisos usados para delegar administración",
   "opciones": [
    {
     "t": "Los permisos son heredados de padres a hijos.",
     "v": true
    },
    {
     "t": "Los permisos pueden ser otorgados a cuentas de usuarios o a grupos.",
     "v": true
    },
    {
     "t": "Los permisos son acumulativos aun cuando se haya otorgado en forma explícita el permiso denegar.",
     "v": false
    },
    {
     "t": "Los permisos pueden otorgarse a grupos, pero no a cuentas de usuario individuales.",
     "v": false
    },
    {
     "t": "Si se otorga en forma explícita el permiso denegar, vale siempre denegar.",
     "v": true
    }
   ],
   "explicacion": "M3 p19: heredados de padres a hijos; otorgables a cuentas de usuarios o grupos; acumulativos, excepto que se otorgue en forma explícita el permiso denegar, en cuyo caso vale siempre 'denegar'. La de acumulativos 'aun con denegar explícito' borra la excepción: es falsa. La de 'a grupos pero no a usuarios' contradice la línea que dice usuarios o grupos: también es falsa."
  },
  {
   "id": "m3-q27",
   "seccion": "m3-s12",
   "tema": "Denegar explícito",
   "pide": "verdaderas",
   "sobre": "este escenario: Juan es miembro de Soporte, que tiene permiso para resetear passwords en la OU Ventas, y de Pasantes, al que se le denegó en forma explícita ese permiso en la misma OU",
   "opciones": [
    {
     "t": "Juan no puede resetear passwords en la OU Ventas, porque con un denegar explícito vale siempre denegar.",
     "v": true
    },
    {
     "t": "Juan sí puede resetear passwords en Ventas, porque los permisos de sus dos grupos son acumulativos.",
     "v": false
    },
    {
     "t": "Juan puede resetear passwords en las OU hijas de Ventas, porque la denegación no se hereda a los hijos.",
     "v": false
    },
    {
     "t": "Si se saca a Juan del grupo Pasantes, pasa a poder resetear passwords en la OU Ventas.",
     "v": true
    },
    {
     "t": "Un miembro de Soporte que no está en Pasantes puede resetear passwords en Ventas y en sus OU hijas.",
     "v": true
    }
   ],
   "explicacion": "Aplica tres reglas de p19. Primero, los permisos son acumulativos salvo un denegar explícito, y en ese caso vale siempre denegar: Juan no puede, y la de 'acumulativos' es falsa. Segundo, los permisos se heredan de padres a hijos, y eso vale también para la denegación: la de 'no se hereda' es falsa. Tercero, se otorgan a usuarios o grupos: al sacar a Juan de Pasantes sólo le queda el permiso de Soporte, y un miembro de Soporte sin denegación puede en Ventas y, por herencia, en sus hijas."
  },
  {
   "id": "m3-q28",
   "seccion": "m3-s12",
   "tema": "Ámbito de la delegación",
   "pide": "verdaderas",
   "sobre": "el propósito y el ámbito de aplicación de la delegación de administración",
   "opciones": [
    {
     "t": "Cada objeto (computadoras, usuarios, grupos) tiene asociado en AD sus respectivos permisos.",
     "v": true
    },
    {
     "t": "Con las DACL de una OU se pueden otorgar o denegar tareas administrativas sobre ella, como crear o borrar objetos.",
     "v": true
    },
    {
     "t": "La delegación se aplica sólo sobre el dominio completo: no puede acotarse a una OU determinada.",
     "v": false
    },
    {
     "t": "La delegación permite otorgar tareas administrativas sobre una OU, pero no permite denegarlas.",
     "v": false
    },
    {
     "t": "Por delegación sólo pueden darse permisos de lectura; crear o borrar objetos exige ser Domain Admins.",
     "v": false
    }
   ],
   "explicacion": "Responde R24-T2 D2d con p19: cada objeto tiene sus permisos en AD; las DACL de una OU sirven para otorgar o denegar tareas administrativas sobre esa OU (resetear passwords, crear objetos, borrar objetos). El ámbito es la OU, no necesariamente el dominio entero: la de 'sólo el dominio completo' es falsa. La de 'otorgar pero no denegar' niega el 'otorgar o denegar' de la diapositiva. La de 'sólo lectura' contradice los ejemplos de crear y borrar objetos."
  },
  {
   "id": "m3-q29",
   "seccion": "m3-s10",
   "tema": "Delegar alta de computadoras",
   "pide": "verdaderas",
   "sobre": "quién puede agregar cuentas de computadoras al dominio",
   "opciones": [
    {
     "t": "Por defecto, Enterprise Admins, Domain Admins, Administrators y Account Operators pueden agregarlas en cualquier OU.",
     "v": true
    },
    {
     "t": "Con el asistente de delegación de permisos se puede delegar \"Crear objeto computadoras\" a cualquier usuario del dominio.",
     "v": true
    },
    {
     "t": "Por defecto, Server Operators y Backup Operators pueden agregar cuentas de computadoras en cualquier OU.",
     "v": false
    },
    {
     "t": "El permiso \"Crear objeto computadoras\" sólo puede tenerlo un miembro del grupo Domain Admins.",
     "v": false
    },
    {
     "t": "Account Operators puede agregar cuentas de computadora, pero sólo en el contenedor por defecto, no en una OU.",
     "v": false
    }
   ],
   "explicacion": "M3 p17: por defecto los Enterprise Admins, Domain Admins, Administrators y Account Operators tienen permisos para agregar cuentas de computadoras en cualquier OU, y con el asistente de delegación se puede delegar 'Crear objeto computadoras' a cualquier usuario del dominio. Server Operators y Backup Operators son incorporados (p14) pero no están en esa lista. El 'sólo Domain Admins' contradice la delegación a cualquier usuario. Y a Account Operators la diapositiva le da 'cualquier OU', sin limitarlo al contenedor."
  },
  {
   "id": "m3-q30",
   "seccion": "m3-s12",
   "tema": "ACE, DACL y herencia",
   "pide": "falsas",
   "sobre": "las ACE, las DACL y la herencia de permisos en AD DS",
   "opciones": [
    {
     "t": "Una ACE es una entrada de permiso de un objeto de Active Directory.",
     "v": true
    },
    {
     "t": "Un permiso otorgado sobre una OU padre alcanza a las OU hijas por herencia.",
     "v": true
    },
    {
     "t": "La DACL de un objeto sólo puede contener permisos de denegar; los de otorgar se guardan en la ACE.",
     "v": false
    },
    {
     "t": "Los permisos delegados sobre una OU se heredan a sus OU hijas, pero no a los usuarios que éstas contienen.",
     "v": false
    },
    {
     "t": "A un mismo grupo se le pueden otorgar, sobre una misma OU, permisos para resetear passwords y también para crear objetos.",
     "v": true
    }
   ],
   "explicacion": "Por p19, la ACE es cada permiso de un objeto y la DACL es el conjunto de permisos del objeto: contiene tanto los de otorgar como los de denegar ('otorgar o denegar'). Por eso es falsa la de que la DACL sólo tiene denegaciones. La herencia es de padres a hijos sin excepción en la diapositiva: la que la corta en los usuarios es una restricción inventada. Como los permisos son acumulativos y pueden darse a grupos, un grupo puede tener varias tareas delegadas: es verdadera."
  },
  {
   "id": "m3-q31",
   "seccion": "m3-s10",
   "tema": "Contenedor de computadoras",
   "pide": "verdaderas",
   "sobre": "las cuentas de computadoras y su ubicación por defecto",
   "opciones": [
    {
     "t": "Por defecto se crea un contenedor para albergar las cuentas de computadoras, y ese contenedor no es una OU.",
     "v": true
    },
    {
     "t": "Por defecto, las cuentas de computadoras se hospedan en una OU creada al instalar el dominio.",
     "v": false
    },
    {
     "t": "Con redircmp.exe se puede redireccionar el contenedor de computadoras por defecto hacia una OU creada por el usuario.",
     "v": true
    },
    {
     "t": "Es aconsejable crear OU para computadoras y servidores, y dividir los servidores por rol y las computadoras por región.",
     "v": true
    },
    {
     "t": "Con redircmp.exe se redirecciona el contenedor de usuarios por defecto hacia una OU creada por el usuario.",
     "v": false
    }
   ],
   "explicacion": "M3 p16: por defecto se crea un contenedor para albergar las cuentas de computadoras, que no es una OU; es aconsejable crear OU para computadoras y servidores, dividiendo servidores por rol y computadoras por región; redircmp.exe redirecciona el contenedor de computadoras por defecto hacia una OU del usuario. La de la OU creada al instalar el dominio es falsa: el contenedor no es una OU. La de redircmp.exe con el contenedor de usuarios es falsa: redircmp es para computadoras (el equivalente para usuarios, redirusr.exe, no está en el material)."
  },
  {
   "id": "m3-q32",
   "seccion": "m3-s10",
   "tema": "Unir una computadora",
   "pide": "falsas",
   "sobre": "los requisitos para crear una cuenta de computadora y unir el equipo al dominio",
   "opciones": [
    {
     "t": "No es obligatorio que el objeto computadora exista antes en AD DS, pero crearlo asegura dónde queda y qué GPO se le aplican.",
     "v": true
    },
    {
     "t": "Es obligatorio crear la cuenta de computadora en AD DS antes de unir el equipo al dominio.",
     "v": false
    },
    {
     "t": "Se debe tener permiso de administrador local sobre la computadora que se desea unir al dominio.",
     "v": true
    },
    {
     "t": "El usuario que agrega la computadora no debe haber alcanzado el máximo de computadoras que puede unir.",
     "v": true
    },
    {
     "t": "Basta con ser administrador local de la computadora: no hacen falta permisos sobre el objeto computadora en AD.",
     "v": false
    }
   ],
   "explicacion": "M3 p17: el objeto computadora 'debe existir… (no es obligatorio, pero…)' permite asegurar el lugar donde se crea y las GPO correctas; hay que tener permisos apropiados sobre el objeto computadora y ser administrador local de la máquina; y el usuario no debe haber llegado al máximo de computadoras que puede unir. La de 'es obligatorio crearla antes' contradice el paréntesis. La de 'basta con ser administrador local' omite el otro requisito: los permisos sobre el objeto computadora."
  },
  {
   "id": "m3-q33",
   "seccion": "m3-s11",
   "tema": "Canal seguro",
   "pide": "verdaderas",
   "sobre": "las cuentas de computadoras y el canal seguro",
   "opciones": [
    {
     "t": "Las computadoras tienen cuentas como si fueran cuentas de usuario, con un sAMAccountName y una password.",
     "v": true
    },
    {
     "t": "El nombre de cuenta y la password de la computadora se usan para generar un canal seguro con el controlador de dominio.",
     "v": true
    },
    {
     "t": "El canal seguro se genera con el nombre y la password del usuario que inicia sesión en esa computadora.",
     "v": false
    },
    {
     "t": "Las cuentas de computadora tienen sAMAccountName, pero no password: el canal se arma sólo con el SID.",
     "v": false
    },
    {
     "t": "Si el canal seguro se rompe, se debe resetear la password de la cuenta de computadora.",
     "v": true
    }
   ],
   "explicacion": "M3 p18: las computadoras tienen cuentas como si fueran de usuario, con sAMAccountName y password; esos dos datos generan el canal seguro con el DC; si se rompe, se resetea la password. La de 'credenciales del usuario que inicia sesión' es falsa: el canal es de la cuenta de la máquina, no del usuario. La de 'sin password, sólo SID' le quita la password que p18 menciona. El SID aparece en p18 sólo como causa de ruptura al reinstalar."
  },
  {
   "id": "m3-q34",
   "seccion": "m3-s11",
   "tema": "Ruptura del canal seguro",
   "pide": "falsas",
   "sobre": "las causas por las que se rompe el canal seguro entre una computadora y el DC",
   "opciones": [
    {
     "t": "Reinstalar la computadora, porque aunque tenga el mismo nombre genera un nuevo SID y password.",
     "v": true
    },
    {
     "t": "Restaurar la computadora desde un backup viejo, aunque se la restaure con el mismo nombre que tenía antes.",
     "v": true
    },
    {
     "t": "Que la computadora y el controlador de dominio desincronicen la password.",
     "v": true
    },
    {
     "t": "Cambiarle el nombre de usuario a la cuenta del empleado que trabaja habitualmente en esa computadora.",
     "v": false
    },
    {
     "t": "Reinstalar la computadora con el mismo nombre no rompe el canal, porque se conserva el mismo SID.",
     "v": false
    }
   ],
   "explicacion": "Las tres causas de p18 son reinstalación (aunque tenga el mismo nombre, genera nuevo SID y password), restauración desde un viejo backup y desincronización de la password entre la computadora y el DC. La de reinstalar con el mismo nombre sin romper el canal invierte la primera causa: es falsa. La del cambio de nombre de un usuario es falsa: el canal seguro depende de la cuenta de computadora (sAMAccountName y password de la máquina), no de las cuentas de usuario que la usan."
  },
  {
   "id": "m3-q35",
   "seccion": "m3-s11",
   "tema": "Reparar el canal seguro",
   "pide": "verdaderas",
   "sobre": "las herramientas para resetear la password de una cuenta de computadora o reparar el canal seguro",
   "opciones": [
    {
     "t": "Puede hacerse desde la consola Active Directory Users and Computers.",
     "v": true
    },
    {
     "t": "Puede hacerse con dsmod.exe, netdom.exe o nltest.exe.",
     "v": true
    },
    {
     "t": "Puede hacerse con redircmp.exe, que restablece la relación entre la computadora y el controlador de dominio.",
     "v": false
    },
    {
     "t": "En PowerShell, Test-ComputerSecureChannel verifica o repara la relación de confianza entre una computadora y el dominio.",
     "v": true
    },
    {
     "t": "En PowerShell, Reset-ComputerMachinePassword crea una cuenta de computadora nueva dentro de una OU.",
     "v": false
    }
   ],
   "explicacion": "M3 p18 lista las herramientas para resetear la password: Active Directory Users and Computers, dsmod.exe, netdom.exe, nltest.exe y Windows PowerShell. En p28, Test-ComputerSecureChannel 'verifies or repairs the trust relationship between a computer and the domain' (ejemplo con -Repair). redircmp.exe existe en el material pero hace otra cosa: redirecciona el contenedor de computadoras por defecto hacia una OU (p16). Reset-ComputerMachinePassword resetea la password de una cuenta de computadora; el que crea cuentas es New-ADComputer."
  },
  {
   "id": "m3-q36",
   "seccion": "m3-s1",
   "tema": "Herramientas",
   "pide": "verdaderas",
   "sobre": "las herramientas para administrar objetos de Active Directory",
   "opciones": [
    {
     "t": "Active Directory Administrative Center permite conectarse a varios dominios usando una sola instancia de la herramienta.",
     "v": true
    },
    {
     "t": "Los snap-ins incluyen Active Directory Users and Computers, Site and Services, Domains and Trust y Schema.",
     "v": true
    },
    {
     "t": "El módulo de Active Directory de PowerShell viene en cualquier Windows Server 2012, aunque no sea DC ni tenga RSAT.",
     "v": false
    },
    {
     "t": "Se puede instalar RSAT en clientes con Windows Vista, Windows 8 o Windows 10 para usar estas herramientas.",
     "v": true
    },
    {
     "t": "Active Directory Administrative Center permite crear usuarios y grupos, pero no computadoras ni OU.",
     "v": false
    }
   ],
   "explicacion": "p4: los snap-ins son Users and Computers, Site and Services, Domains and Trust y Schema, y se pueden usar desde Vista, 8 o 10 con RSAT. ADAC permite crear usuarios, grupos, computadoras y OU, conectarse a varios dominios con una sola instancia y hacer búsquedas complejas. Por eso es falsa la de 'pero no computadoras ni OU'. p5: PowerShell viene por defecto, pero el módulo de AD sólo está si se instaló el rol de DC o RSAT, así que la del módulo en cualquier servidor también es falsa."
  },
  {
   "id": "m3-q37",
   "seccion": "m3-s14",
   "tema": "CSVDE y LDIFDE",
   "pide": "falsas",
   "sobre": "las herramientas CSVDE y LDIFDE",
   "opciones": [
    {
     "t": "CSVDE exporta objetos de AD DS a un archivo .csv y permite crear objetos a partir de él.",
     "v": true
    },
    {
     "t": "CSVDE permite crear, modificar y borrar objetos de AD DS a partir de un archivo .csv.",
     "v": false
    },
    {
     "t": "LDIFDE permite crear, modificar o borrar objetos a partir de un archivo LDIF.",
     "v": true
    },
    {
     "t": "LDIFDE trabaja con archivos .csv y CSVDE trabaja con archivos .ldif.",
     "v": false
    },
    {
     "t": "En las dos herramientas, al exportar, -f indica el nombre del archivo y -d indica el RootDN.",
     "v": true
    }
   ],
   "explicacion": "p22: 'Use csvde to export objects to a .csv file' y 'Use csvde to create objects from a .csv file' (csvde -i -f filename -k). p23: 'Use ldifde to export objects to a LDIF file' y 'Use ldifde to create, modify, or delete objects' (ldifde -i -f filename -k). La de CSVDE que crea, modifica y borra le da la capacidad de LDIFDE: CSVDE sólo crea. La que intercambia los formatos es falsa. Las dos listas de export incluyen -f filename y -d RootDN, así que esa es verdadera."
  },
  {
   "id": "m3-q38",
   "seccion": "m3-s15",
   "tema": "Comandos ds",
   "pide": "verdaderas",
   "sobre": "los comandos de Directory Service",
   "opciones": [
    {
     "t": "DSadd crea objetos en AD y DSrm los elimina.",
     "v": true
    },
    {
     "t": "DSget consulta por objetos en AD y DSquery muestra las propiedades de un objeto.",
     "v": false
    },
    {
     "t": "DSmod modifica objetos en AD y DSmove los mueve.",
     "v": true
    },
    {
     "t": "DSmove modifica las propiedades de un objeto, como así también permite eliminarlo.",
     "v": false
    },
    {
     "t": "Se pueden usar en scripts; por ejemplo, Dsmod user modifica el departamento de una cuenta.",
     "v": true
    }
   ],
   "explicacion": "Tabla de p24: DSadd crea, DSget muestra propiedades, DSquery consulta por objetos, DSmod modifica, DSrm elimina y DSmove mueve. La de DSget y DSquery intercambia sus descripciones: es falsa. La de DSmove que modifica y elimina le asigna lo que hacen DSmod y DSrm. El recuadro de p24 dice que son herramientas 'que se pueden usar en scripts' y trae el ejemplo Dsmod user \"cn=Joe Healy,…\" -dept IT, así que la última es verdadera."
  },
  {
   "id": "m3-q39",
   "seccion": "m3-s16",
   "tema": "Cmdlets de AD",
   "pide": "verdaderas",
   "sobre": "los cmdlets de PowerShell para administrar AD",
   "opciones": [
    {
     "t": "Set-ADAccountPassword resetea la password de una cuenta de usuario.",
     "v": true
    },
    {
     "t": "Unlock-ADAccount desbloquea una cuenta bloqueada tras demasiados intentos de inicio de sesión incorrectos.",
     "v": true
    },
    {
     "t": "Disable-ADAccount elimina del dominio la cuenta de usuario indicada.",
     "v": false
    },
    {
     "t": "Add-ADPrincipalGroupMembership crea un grupo de seguridad nuevo dentro de la OU que se indica con el parámetro -Path.",
     "v": false
    },
    {
     "t": "New-ADGroup con -GroupScope Global y -GroupCategory Security crea un grupo de seguridad global.",
     "v": true
    }
   ],
   "explicacion": "Tablas de p26 y p27. Set-ADAccountPassword resetea la password de una cuenta de usuario. Unlock-ADAccount desbloquea una cuenta bloqueada por demasiados intentos fallidos. Disable-ADAccount deshabilita la cuenta, no la borra: el que borra es Remove-ADUser. Add-ADPrincipalGroupMembership agrega un objeto a grupos ('Adds group membership to objects'), no crea grupos: eso lo hace New-ADGroup. El ejemplo de p27 crea CustomerManagement con -GroupScope Global (ámbito) y -GroupCategory Security (tipo)."
  },
  {
   "id": "m3-q40",
   "seccion": "m3-s17",
   "tema": "Automatización y operaciones combinadas",
   "pide": "falsas",
   "sobre": "la automatización de AD DS y las operaciones combinadas",
   "opciones": [
    {
     "t": "Una operación combinada o a granel es una simple acción que modifica muchos objetos.",
     "v": true
    },
    {
     "t": "El proceso de una operación combinada es definir un query y modificar los objetos alcanzados por él.",
     "v": true
    },
    {
     "t": "Las operaciones combinadas sólo pueden ejecutarse con Windows PowerShell, no con herramientas gráficas.",
     "v": false
    },
    {
     "t": "Las herramientas de línea de comandos permiten administrar Active Directory en instalaciones Server Core.",
     "v": true
    },
    {
     "t": "Primero se modifican los objetos y después se define el query que valida cuáles fueron alcanzados.",
     "v": false
    }
   ],
   "explicacion": "p30: una operación combinada o a granel es una simple acción que modifica muchos objetos; el proceso es 1) definir un query y 2) modificar los objetos alcanzados; se ejecuta con herramientas gráficas, scripts o herramientas de línea de comandos. La de 'sólo PowerShell' es falsa: p30 incluye herramientas gráficas, y p31 anuncia una demostración con ellas. La que invierte el orden del proceso también es falsa. La de Server Core es un beneficio listado en p21."
  },
  {
   "id": "m3-r01",
   "seccion": "m3-s2",
   "tema": "Cuenta de usuario (caso)",
   "pide": "cuales",
   "sobre": "Un administrador crea en el contenedor por defecto Users la cuenta de dominio de una contadora que trabaja sólo por la mañana y desde la PC de su oficina. En el dominio existe la OU Contaduría con sus propias GPO. ¿Cuál o cuáles de las siguientes afirmaciones sobre esa cuenta son correctas?",
   "opciones": [
    {
     "t": "Permite configurar que la contadora inicie sesión sólo desde la PC de su oficina y sólo en el horario de la mañana.",
     "v": true
    },
    {
     "t": "Permite asignarle permisos NTFS sobre sus carpetas, pero los permisos de carpeta compartida se asignan exclusivamente a grupos.",
     "v": false
    },
    {
     "t": "Su contraseña puede configurarse para que no expire nunca, aunque una vez creada la cuenta sólo la propia usuaria puede deshabilitarla.",
     "v": false
    },
    {
     "t": "Por haberse creado en el contenedor Users ya queda alcanzada por las GPO enlazadas a la OU Contaduría del dominio.",
     "v": false
    }
   ],
   "explicacion": "Sólo es correcta la de iniciar sesión desde su PC y en la mañana: son los atributos Log on to y Log on hour (M3 p7), la opción que se repite en todos los parciales. La de carpeta compartida mete un absoluto falso: p6 permite dar permisos sobre carpetas compartidas a la cuenta, no sólo a grupos. La de la contraseña arranca bien (puede no expirar) pero inventa que sólo la usuaria la deshabilita: un administrador puede hacerlo (Parcial 1, verdadera). La de la OU contradice el caso: Users es un contenedor, no la OU Contaduría, así que las GPO de esa OU no le llegan hasta que se mueva la cuenta."
  },
  {
   "id": "m3-r02",
   "seccion": "m3-s2",
   "tema": "Cuenta de usuario",
   "pide": "cuales",
   "sobre": "¿Cuál o cuáles de las siguientes afirmaciones acerca de una cuenta de usuario del dominio son verdaderas?",
   "opciones": [
    {
     "t": "Permite denegar el inicio de sesión en un servidor determinado, como así también denegar el acceso a una impresora del dominio.",
     "v": true
    },
    {
     "t": "Permite asignar permisos de carpeta compartida sobre una carpeta, como así también permisos NTFS sobre sus archivos.",
     "v": true
    },
    {
     "t": "Puede tener una fecha de vencimiento de la cuenta y, además, un usuario con privilegios de administrador puede deshabilitarla.",
     "v": true
    },
    {
     "t": "Puede ser miembro de grupos de seguridad, pero no de un grupo Universal sin pasar antes por un grupo Global del dominio.",
     "v": false
    }
   ],
   "explicacion": "Son verdaderas tres. La de denegar logeo e impresora sale de p6, donde todo va de a pares Permitir o Denegar (logeo sobre computadora o servidor; acceso a impresoras). La de carpeta compartida y NTFS también es p6: la lista incluye archivos, carpetas compartidas y objetos. La del vencimiento y la deshabilitación combina Account Expires (p7) con lo que el profe dio por verdadero en el Parcial 1. La del grupo Universal es falsa: según la tabla de p12 el Universal acepta usuarios (U) del mismo dominio y del bosque; meter globales dentro es una recomendación, no una obligación."
  },
  {
   "id": "m3-r03",
   "seccion": "m3-s5",
   "tema": "Tipos de grupo (caso)",
   "pide": "cuales",
   "sobre": "Una empresa crea el grupo \"Novedades RRHH\" para que los avisos de Recursos Humanos lleguen por correo electrónico a todo el personal. Además, los integrantes de RRHH tienen que poder modificar los archivos de la carpeta Legajos. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   "opciones": [
    {
     "t": "Un grupo de distribución alcanza para los avisos por correo, pero para los permisos sobre Legajos hace falta un grupo de seguridad.",
     "v": true
    },
    {
     "t": "Un único grupo de distribución alcanza para las dos cosas, porque también puede recibir permisos NTFS sobre la carpeta Legajos.",
     "v": false
    },
    {
     "t": "Un grupo de seguridad podría cubrir las dos necesidades, porque además de recibir permisos también puede usarse con el correo.",
     "v": true
    },
    {
     "t": "Hace falta un grupo de ámbito Universal, porque es el único ámbito que permite usar un grupo con aplicaciones de correo.",
     "v": false
    }
   ],
   "explicacion": "Son correctas dos. La que separa distribución para el correo y seguridad para Legajos sigue a p9 y a la consulta: el de distribución sirve \"únicamente\" para correo electrónico. La que dice que un grupo de seguridad cubre las dos también es p9: se usa para dar permisos y además puede usarse con correo. La que le da permisos NTFS al de distribución es el distractor del modelo de examen (MOD 6c). La del Universal confunde tipo con ámbito: el uso con correo lo define el tipo, no el ámbito, y no hay un ámbito único para eso."
  },
  {
   "id": "m3-r04",
   "seccion": "m3-s5",
   "tema": "Grupo de distribución",
   "pide": "cuales",
   "sobre": "¿Cuál de las siguientes afirmaciones describe correctamente el uso de un grupo de distribución en AD DS?",
   "opciones": [
    {
     "t": "Se usa únicamente asociado a aplicaciones de correo electrónico; a este grupo no se le pueden asignar permisos.",
     "v": true
    },
    {
     "t": "Se usa con aplicaciones de correo y, además, para excluir a sus miembros de una GPO enlazada a la OU donde están.",
     "v": false
    },
    {
     "t": "Se usa para delegar tareas administrativas sobre una OU, como resetear contraseñas, sin dar privilegios de administrador.",
     "v": false
    },
    {
     "t": "Se usa para enviar correo a sus miembros y para darles lectura en carpetas compartidas, aunque no permisos NTFS.",
     "v": false
    }
   ],
   "explicacion": "La correcta es la de uso único con correo y sin permisos: es textual de la consulta (\"Únicamente en el caso de que vos asociés ese grupo a aplicaciones de correo electrónico\", \"Solo para eso\") y de p9. La de excluir de una GPO le atribuye una función de los grupos de seguridad: excluir es quitar el permiso de ejecutar la política, y a un grupo de distribución no se le asignan permisos. La de delegar en una OU también requiere permisos en la DACL (p19). La de carpetas compartidas es una media verdad: el correo sí, pero ningún permiso."
  },
  {
   "id": "m3-r05",
   "seccion": "m3-sp",
   "tema": "GPO, grupos y OU (caso)",
   "pide": "cuales",
   "sobre": "Un administrador quiere que una GPO que quita el comando Ejecutar se aplique a todos los empleados de Ventas, salvo a un empleado de Ventas que hace tareas de soporte. ¿Qué acción o acciones son correctas?",
   "opciones": [
    {
     "t": "Mover una sola vez las cuentas de Ventas a una OU y enlazarle la GPO: las cuentas movidas o creadas ahí la heredan por defecto.",
     "v": true
    },
    {
     "t": "Poner al empleado de soporte en un grupo que no tenga permiso para ejecutar la política, aunque su cuenta siga dentro de la OU.",
     "v": true
    },
    {
     "t": "Crear un grupo global Ventas, agregar las cuentas y asignarle la GPO directamente al grupo, porque las políticas se asignan a grupos.",
     "v": false
    },
    {
     "t": "Sacar al de soporte del dominio, porque una cuenta ubicada en una OU no puede quedar excluida de una GPO enlazada a esa OU.",
     "v": false
    }
   ],
   "explicacion": "Son correctas dos, las dos textuales de la consulta. Mover las cuentas a la OU y enlazar la GPO: \"tenés que agarrar y mover la cuenta… una sola vez\" y \"por default heredan el permiso de ejecutar las políticas que están enlazadas\". Excluir al de soporte con un grupo sin permiso: es el ejemplo del pseudo-administrador al que no querés sacarle el Ejecutar. La del grupo global choca con \"a las políticas no se les asigna a los grupos\". La de sacarlo del dominio usa un absoluto falso: sí se puede excluir una cuenta sin moverla."
  },
  {
   "id": "m3-r06",
   "seccion": "m3-sp",
   "tema": "A qué se aplica una GPO",
   "pide": "cuales",
   "sobre": "Según lo explicado por la cátedra, ¿sobre qué objeto u objetos se ejecuta una GPO enlazada a una unidad organizacional?",
   "opciones": [
    {
     "t": "Sobre las cuentas de usuario ubicadas en la OU donde se enlazó la GPO, incluidas las que se mueven ahí después.",
     "v": true
    },
    {
     "t": "Sobre las cuentas de computadora ubicadas en la OU donde se enlazó la GPO, incluidas las que se crean ahí después.",
     "v": true
    },
    {
     "t": "Sobre los grupos globales de seguridad de la OU, que la reciben y luego la transmiten a cada uno de sus miembros.",
     "v": false
    },
    {
     "t": "Sobre el contenedor Computers por defecto, de la misma forma que sobre cualquier OU creada por el administrador.",
     "v": false
    }
   ],
   "explicacion": "Son correctas las de cuentas de usuario y cuentas de computadora: \"la política solo se le asigna o a una cuenta de computadora o a una cuenta de usuario\", y al moverlas o crearlas en la OU heredan las GPO enlazadas. La de grupos globales que reciben la GPO y la pasan a sus miembros es la idea que el profe descartó dos veces (\"No, grupos no\"): los grupos sirven para excluir. La del contenedor Computers es falsa por M3 p16: ese contenedor no es una OU, y por eso conviene redirigirlo con redircmp.exe."
  },
  {
   "id": "m3-r07",
   "seccion": "m3-sp",
   "tema": "Directiva por defecto",
   "pide": "cuales",
   "sobre": "Un administrador considera que una única directiva le alcanza para todos los usuarios del dominio y no quiere crear unidades organizacionales extra. ¿Qué debería usar?",
   "opciones": [
    {
     "t": "La directiva por defecto que viene a nivel dominio, que rige para todos los usuarios del dominio.",
     "v": true
    },
    {
     "t": "La directiva por defecto de los controladores de dominio, que también alcanza a las cuentas de los usuarios.",
     "v": false
    },
    {
     "t": "Un grupo global con todos los usuarios del dominio, al que se le asigna la directiva que necesita.",
     "v": false
    },
    {
     "t": "Una GPO nueva enlazada al contenedor Users, donde quedan por defecto las cuentas de usuario.",
     "v": false
    }
   ],
   "explicacion": "La correcta es la directiva por defecto a nivel dominio: \"si vos no quisieras tener unidades organizacionales… deberías usar la directiva por default que viene a nivel dominio\". La de los controladores de dominio existe, pero es para aplicar una única política entre los DC, no para los usuarios: componente equivocado para el caso. La del grupo global choca con que las políticas no se asignan a grupos. La del contenedor Users falla porque Users no es una OU (p16) y no se le enlazan GPO."
  },
  {
   "id": "m3-r08",
   "seccion": "m3-s2",
   "tema": "Cuenta de usuario: logeo y permisos",
   "pide": "cuales",
   "sobre": "Un usuario del dominio tiene que poder iniciar sesión por escritorio remoto en el servidor de aplicaciones y leer la carpeta Informes de ese servidor. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   "opciones": [
    {
     "t": "Con su cuenta de usuario del dominio se le puede permitir el logeo en ese servidor y, también, darle permisos sobre Informes.",
     "v": true
    },
    {
     "t": "Con su cuenta se le pueden dar permisos NTFS sobre Informes, pero no permisos de carpeta compartida sobre la misma carpeta.",
     "v": false
    },
    {
     "t": "Hace falta crearle además una cuenta local en el servidor, porque una cuenta del dominio no permite el logeo en servidores.",
     "v": false
    },
    {
     "t": "Basta con agregarlo a un grupo de distribución, que le da a la vez el logeo remoto en el servidor y los permisos sobre Informes.",
     "v": false
    }
   ],
   "explicacion": "Sólo es correcta la que combina logeo y permisos con la cuenta del dominio: es la opción verdadera del Parcial 1 (\"permite asignar permisos en una carpeta, como así también permite que el usuario pueda iniciar sesión en un servidor de escritorio remoto\"). La de NTFS sí pero carpeta compartida no es la que el profe llamó \"mentira de aquí a Bolivia\". La de la cuenta local contradice p6, que incluye el logeo sobre una computadora o servidor. La del grupo de distribución le da permisos a un grupo que sólo sirve para correo."
  },
  {
   "id": "m3-r09",
   "seccion": "m3-sp",
   "tema": "NTFS vs carpeta compartida (caso)",
   "pide": "cuales",
   "sobre": "Un usuario del dominio abre la carpeta compartida Proyectos desde su PC, por la red. Otro día inicia sesión localmente en el servidor y abre la misma carpeta. ¿Cuál o cuáles de las siguientes afirmaciones sobre los permisos que se le evalúan son correctas?",
   "opciones": [
    {
     "t": "Cuando accede por la red se le aplican tanto los permisos de carpeta compartida como los permisos NTFS de Proyectos.",
     "v": true
    },
    {
     "t": "Cuando inicia sesión localmente en el servidor se le aplican sólo los permisos NTFS de la carpeta Proyectos.",
     "v": true
    },
    {
     "t": "Localmente se le aplican los dos tipos, porque los de carpeta compartida se asignan a la cuenta y no a la conexión.",
     "v": false
    },
    {
     "t": "Por la red se le aplican sólo los de carpeta compartida, porque los NTFS rigen exclusivamente para el acceso local.",
     "v": false
    }
   ],
   "explicacion": "Son correctas dos, textuales de la consulta: \"cuando un usuario se loguea desde la red, se le ejecutan tanto los permisos de carpeta compartida como los permisos NTFS. Y cuando un usuario se loguea localmente, solo se ejecutan los permisos NTFS\". La de los dos tipos en local invierte el criterio: el permiso de carpeta compartida es \"una puerta de entrada a los usuarios desde la red\". La de sólo compartida por la red usa un absoluto falso: los NTFS \"se ejecutan siempre, siempre\", local o por red."
  },
  {
   "id": "m3-r10",
   "seccion": "m3-s13",
   "tema": "Administración en Server Core",
   "pide": "cuales",
   "sobre": "Un administrador tiene un controlador de dominio instalado como Server Core y tiene que dar de alta, en ese mismo servidor, 200 cuentas de usuario de una sucursal. ¿Qué herramienta o herramientas del material puede usar localmente?",
   "opciones": [
    {
     "t": "Los cmdlets del módulo de Active Directory de Windows PowerShell, como New-ADUser, que se pueden ejecutar desde un script.",
     "v": true
    },
    {
     "t": "La herramienta csvde, importando las cuentas desde un archivo .csv con csvde -i -f filename -k.",
     "v": true
    },
    {
     "t": "Active Directory Users and Computers abierto en el Server Core, creando las cuentas de a una o copiando una plantilla.",
     "v": false
    },
    {
     "t": "Active Directory Administrative Center, porque es la única herramienta que permite crear cuentas de usuario a granel.",
     "v": false
    }
   ],
   "explicacion": "Son correctas dos. Los cmdlets de PowerShell (p25–p26) y csvde (p22) son de línea de comandos, y p21 dice que estas herramientas permiten \"administrar el Active Directory en instalaciones de Windows Server Core\" y hacer operaciones a granel. La de ADUC es el distractor del Parcial 1 (\"Mentira, eso es gráfico\"): un snap-in gráfico no se usa localmente en Server Core. La de ADAC suma dos errores: es gráfica (p3–p4) y el \"única herramienta\" es un absoluto que el propio material desmiente."
  },
  {
   "id": "m3-r11",
   "seccion": "m3-sp",
   "tema": "Cuenta en la OU hereda la GPO",
   "pide": "cuales",
   "sobre": "Un administrador creó la OU Compras y le enlazó dos GPO. Las cuentas de usuario de Compras hoy están en el contenedor Users. ¿Qué acción o acciones son necesarias para que esas cuentas reciban las políticas?",
   "opciones": [
    {
     "t": "Mover una sola vez las cuentas a la OU Compras, porque desde ahí heredan por defecto las GPO que tiene enlazadas.",
     "v": true
    },
    {
     "t": "Mover las cuentas a la OU Compras y volver a enlazar las dos GPO cada vez que se agregue una cuenta nueva a la OU.",
     "v": false
    },
    {
     "t": "Enlazar las dos GPO al contenedor Users, que por defecto se comporta como una OU más dentro del dominio.",
     "v": false
    },
    {
     "t": "Crear un grupo global Compras, agregarle las cuentas y asignarle las dos GPO a ese grupo en lugar de moverlas.",
     "v": false
    }
   ],
   "explicacion": "Sólo hace falta mover las cuentas una vez: \"Tenés que agarrar y mover la cuenta… a la unidad organizacional, nada más, una sola vez\", y desde ahí \"por default heredan\" las políticas enlazadas. La de volver a enlazar cada vez agrega un paso que no existe: es la misma acción correcta con una condición falsa. La del contenedor Users choca con p16: el contenedor por defecto no es una OU. La del grupo global repite el error que el profe corrigió en la consulta: a los grupos no se les asignan políticas."
  },
  {
   "id": "m3-r12",
   "seccion": "m3-sp",
   "tema": "Componente para políticas distintas (caso)",
   "pide": "cuales",
   "sobre": "Una empresa necesita que los usuarios de Depósito tengan el fondo de pantalla corporativo y no puedan abrir el Panel de control, y que los usuarios de Gerencia no tengan esas restricciones. ¿Qué componente o componentes de Active Directory recomienda implementar?",
   "opciones": [
    {
     "t": "Unidades organizacionales separadas para Depósito y Gerencia, con la GPO de restricciones enlazada sólo a la OU de Depósito.",
     "v": true
    },
    {
     "t": "Un árbol de dominio nuevo para Depósito, de modo que las restricciones pedidas se apliquen sólo dentro del dominio de ese sector.",
     "v": false
    },
    {
     "t": "Un grupo global de dominio llamado Depósito, al que se le asigna directamente la GPO con las restricciones pedidas.",
     "v": false
    },
    {
     "t": "El grupo incorporado Account Operators, para que sus miembros reciban la configuración restringida del escritorio.",
     "v": false
    }
   ],
   "explicacion": "Sólo es correcta la de unidades organizacionales con la GPO enlazada a la de Depósito: es el criterio del Parcial 1 (\"las tenés que poner en una unidad organizacional y aplicarles políticas, si querés que sean especiales\"). El árbol de dominio es el distractor \"verdadero pero no responde\": \"Hermoso un árbol de dominio, pero no es lo que te pide esto\". El grupo global es el \"nada que ver\" de la misma pregunta: las políticas no se asignan a grupos. Account Operators es un incorporado para delegar tareas sobre cuentas (p13–p14), no recibe políticas."
  },
  {
   "id": "m3-r13",
   "seccion": "m3-s3",
   "tema": "Atributos de la cuenta (caso)",
   "pide": "cuales",
   "sobre": "Un pasante trabaja de 8 a 13, sólo en la PC de mesa de entradas, y su contrato termina el 31/12. ¿Qué atributo o atributos de su cuenta de usuario hay que configurar?",
   "opciones": [
    {
     "t": "Log on hour, para que sólo pueda iniciar sesión entre las 8 y las 13.",
     "v": true
    },
    {
     "t": "Log on to, para que sólo pueda iniciar sesión desde la PC de mesa de entradas.",
     "v": true
    },
    {
     "t": "Account Expires, con fecha de fin el 31/12, para que la cuenta venza ese día.",
     "v": true
    },
    {
     "t": "User must change password at next log on, para que la cuenta deje de servir el 31/12.",
     "v": false
    }
   ],
   "explicacion": "Son correctas tres, todas de la lista de atributos de M3 p7: Log on hour fija en qué horas puede entrar, Log on to desde qué equipos, y Account Expires en qué fecha deja de servir la cuenta (en la captura de p6, Never o End of). La de User must change password at next log on es un atributo real de la misma lista, pero hace otra cosa: obliga a cambiar la contraseña en el próximo inicio de sesión, no vence la cuenta. Es el típico atributo de otro concepto parecido."
  },
  {
   "id": "m3-r14",
   "seccion": "m3-s3",
   "tema": "Profile path vs Home Folder",
   "pide": "cuales",
   "sobre": "Los usuarios de Diseño cambian de estación de trabajo todos los días y necesitan encontrar siempre el mismo escritorio. ¿Qué atributo o atributos de la cuenta de usuario resuelven esto?",
   "opciones": [
    {
     "t": "Profile path, que guarda el camino en el servidor donde se almacena el escritorio, para tenerlo desde cualquier estación.",
     "v": true
    },
    {
     "t": "Home Folder, que guarda en una carpeta del servidor el escritorio y los documentos del usuario, para tenerlos desde cualquier estación.",
     "v": false
    },
    {
     "t": "Logon script, que indica el camino en el servidor desde donde se copia el escritorio en cada inicio de sesión.",
     "v": false
    },
    {
     "t": "Log on to, que asocia la cuenta a todas las estaciones donde el usuario inicia sesión durante el día.",
     "v": false
    }
   ],
   "explicacion": "Sólo Profile path: p7 lo define como el que \"permite guardar el camino en el servidor, dónde se almacenará el escritorio, y de esta forma poder contar con el mismo desde cualquier estación\". Home Folder existe pero es para guardar documentos u otros archivos en el servidor, no el escritorio. Logon script indica dónde están los scripts que se ejecutan al logon, no copia el escritorio. Log on to limita desde qué equipos puede entrar: hace lo contrario de lo que el caso necesita."
  },
  {
   "id": "m3-r15",
   "seccion": "m3-s4",
   "tema": "Perfiles con GPO",
   "pide": "cuales",
   "sobre": "Hay que redirigir al servidor las carpetas Desktop y Document de los 150 usuarios de la OU Ventas sin configurar cuenta por cuenta. ¿Cuál de las siguientes afirmaciones describe correctamente cómo hacerlo?",
   "opciones": [
    {
     "t": "Con una política de grupo aplicada a la OU Ventas, configurada en User configuration\\Policies\\Windows Settings.",
     "v": true
    },
    {
     "t": "Con una política de grupo aplicada a la OU Ventas, configurada en Computer configuration, porque sigue al equipo.",
     "v": false
    },
    {
     "t": "Configurando el Profile path de cada cuenta, que es la única forma de redirigir las carpetas al servidor.",
     "v": false
    },
    {
     "t": "Con un grupo de distribución Ventas al que se le asigna la redirección de carpetas de sus miembros.",
     "v": false
    }
   ],
   "explicacion": "La correcta es la GPO en User configuration\\Policies\\Windows Settings aplicada a la OU: M3 p8 dice que con políticas de grupo se redirigen las carpetas de todos los usuarios de la OU donde se aplica, y da esa ruta. La de Computer configuration cambia la rama: la redirección sigue al usuario. La del Profile path es verdadera para una cuenta, pero el \"única forma\" es un absoluto falso y no escala. La del grupo de distribución asigna una política a un grupo que sólo sirve para correo."
  },
  {
   "id": "m3-r16",
   "seccion": "m3-s6",
   "tema": "Tipo y ámbito",
   "pide": "cuales",
   "sobre": "¿Cuál o cuáles de las siguientes afirmaciones sobre el tipo y el ámbito de un grupo en AD DS son correctas?",
   "opciones": [
    {
     "t": "El tipo define si el grupo puede recibir permisos; el ámbito define quiénes pueden ser miembros y dónde recibe permisos.",
     "v": true
    },
    {
     "t": "El ámbito define si el grupo puede recibir permisos; el tipo define en qué dominio se le pueden dar esos permisos.",
     "v": false
    },
    {
     "t": "Un mismo grupo tiene a la vez un tipo y un ámbito, como ocurre con un grupo de seguridad de ámbito Global.",
     "v": true
    },
    {
     "t": "Un grupo de distribución no tiene ámbito, porque el ámbito sólo existe en los grupos de seguridad del dominio.",
     "v": false
    }
   ],
   "explicacion": "Son correctas dos. El tipo (p9: distribución o seguridad) responde si el grupo recibe permisos, y el ámbito (p12) responde miembros y dónde se lo usa. Un grupo tiene las dos propiedades a la vez: en p27 el ejemplo New-ADGroup lleva -GroupScope Global y -GroupCategory Security. La que intercambia tipo y ámbito es el error clásico. La que le niega el ámbito al de distribución es falsa: un grupo de distribución también es Global, Local de dominio o Universal."
  },
  {
   "id": "m3-r17",
   "seccion": "m3-s6",
   "tema": "Ámbito Global (caso)",
   "pide": "cuales",
   "sobre": "En el dominio ventas.clase.net, hijo de clase.net en el mismo bosque, se crea un grupo de ámbito Global. ¿Qué cuenta o cuentas pueden ser miembros de ese grupo?",
   "opciones": [
    {
     "t": "Usuarios y computadoras del propio dominio ventas.clase.net.",
     "v": true
    },
    {
     "t": "Otros grupos de ámbito Global creados en ventas.clase.net.",
     "v": true
    },
    {
     "t": "Usuarios del dominio padre clase.net, porque hay confianza bidireccional entre padre e hijo.",
     "v": false
    },
    {
     "t": "Grupos de ámbito Universal creados en el mismo dominio ventas.clase.net.",
     "v": false
    }
   ],
   "explicacion": "Son correctas dos. En la tabla de p12, el Global admite del mismo dominio sólo U, C y GG: usuarios, computadoras y otros grupos globales. La de los usuarios de clase.net mezcla un hecho real (la confianza padre-hijo es bidireccional) con una conclusión falsa: en la columna \"Members from Domain in Same Forest\" el Global tiene N/A. La de los universales del mismo dominio es falsa porque UG no aparece entre los miembros del Global; los universales sí aceptan globales, no al revés."
  },
  {
   "id": "m3-r18",
   "seccion": "m3-s6",
   "tema": "Ámbito Local de dominio",
   "pide": "cuales",
   "sobre": "¿Cuál de las siguientes afirmaciones describe correctamente a un grupo de ámbito Local de dominio?",
   "opciones": [
    {
     "t": "Acepta miembros de su dominio, de otros dominios del bosque y de dominios externos de confianza, y recibe permisos sólo en su dominio.",
     "v": true
    },
    {
     "t": "Acepta como miembros sólo usuarios, computadoras y grupos globales de su propio dominio, pero recibe permisos en cualquier dominio de confianza.",
     "v": false
    },
    {
     "t": "Acepta miembros de cualquier dominio del bosque y se le pueden dar permisos en cualquier parte del bosque.",
     "v": false
    },
    {
     "t": "Acepta usuarios locales del servidor además de los del dominio, y recibe permisos sólo en el equipo local.",
     "v": false
    }
   ],
   "explicacion": "La correcta es la de miembros de todos lados y permisos sólo en su dominio: en p12, Domain Local admite U, C, GG, DLG, UG del mismo dominio, U, C, GG, UG del bosque y U, C, GG de dominios externos, y \"Anywhere in the domain\". La de miembros sólo del dominio y permisos en dominios de confianza describe al Global. La de cualquier dominio del bosque y permisos en todo el bosque describe al Universal. La de usuarios locales y permisos en el equipo describe al grupo Local de la misma tabla."
  },
  {
   "id": "m3-r19",
   "seccion": "m3-s6",
   "tema": "Ámbito Universal (caso)",
   "pide": "cuales",
   "sobre": "Una organización tiene los dominios norte.empresa.com y sur.empresa.com en el mismo bosque. Necesita un grupo que reúna a los grupos globales de Auditoría de ambos dominios y que reciba permisos sobre recursos de cualquiera de los dos. ¿Qué ámbito o ámbitos de grupo cumplen el requisito?",
   "opciones": [
    {
     "t": "Universal, porque acepta grupos globales de cualquier dominio del bosque y recibe permisos en cualquier parte del bosque.",
     "v": true
    },
    {
     "t": "Global, porque a un grupo Global se le pueden dar permisos en cualquier dominio de confianza del bosque.",
     "v": false
    },
    {
     "t": "Local de dominio, porque acepta como miembros a los grupos globales de otros dominios del mismo bosque, como los de Auditoría de ambos.",
     "v": false
    },
    {
     "t": "Local, porque acepta grupos globales de otros dominios del bosque, además de los usuarios locales.",
     "v": false
    }
   ],
   "explicacion": "Sólo el Universal: en p12 acepta U, C, GG, UG de cualquier dominio del bosque y recibe permisos \"Anywhere in the forest\". El Global falla en los miembros: sólo acepta cuentas de su propio dominio, aunque es cierto que se lo puede usar en dominios de confianza. El Local de dominio es el distractor \"verdadero pero no alcanza\": acepta globales del bosque, pero recibe permisos sólo en su dominio, y el caso pide recursos de los dos. El Local recibe permisos sólo en el equipo local."
  },
  {
   "id": "m3-r20",
   "seccion": "m3-s7",
   "tema": "Estrategia IGDLP",
   "pide": "cuales",
   "sobre": "Siguiendo la estrategia IGDLP de la cátedra, hay que dar lectura sobre la carpeta Documentos de Ventas a los vendedores de clase.net y a los auditores de otro dominio del mismo bosque. ¿Cuál o cuáles de los siguientes pasos corresponden a esa estrategia?",
   "opciones": [
    {
     "t": "Agregar las cuentas de los vendedores al grupo Ventas, de ámbito Global, del dominio clase.net.",
     "v": true
    },
    {
     "t": "Agregar Ventas (Global) y Auditores (Global) al grupo de dominio local Ventas Lectura.",
     "v": true
    },
    {
     "t": "Asignar el permiso Permitir Leer sobre la carpeta al grupo de dominio local Ventas Lectura.",
     "v": true
    },
    {
     "t": "Asignar Permitir Leer directamente a cada auditor, porque las cuentas son de otro dominio.",
     "v": false
    }
   ],
   "explicacion": "Son correctas tres: son las letras de la sigla en p11. I y G: las identidades (usuarios) entran en Ventas (Global). DL: Ventas (Global) y Auditores (Global), este último de otro dominio del bosque, entran en Ventas Lectura (Dominio Local). P: el permiso Permitir Leer sobre Documentos de Ventas se asigna a Ventas Lectura. La de dar el permiso a cada auditor rompe la estrategia: justamente el Local de dominio acepta grupos globales de otros dominios del bosque (p12), y así la ACL de la carpeta no se toca."
  },
  {
   "id": "m3-r21",
   "seccion": "m3-s8",
   "tema": "Grupos incorporados (conteo)",
   "pide": "cuales",
   "sobre": "Un bosque tiene un dominio raíz y dos dominios hijos. ¿Cuál o cuáles de las siguientes afirmaciones sobre los grupos incorporados son correctas según la tabla de la cátedra?",
   "opciones": [
    {
     "t": "Hay un solo grupo Enterprise Admins, ubicado en el contenedor de usuarios del Forest Root Domain.",
     "v": true
    },
    {
     "t": "Hay tres grupos Schema Admins, uno en el contenedor Built-in de cada dominio del bosque.",
     "v": false
    },
    {
     "t": "Hay un solo grupo Backup Operators, en el contenedor de usuarios del Forest Root Domain.",
     "v": false
    },
    {
     "t": "Los grupos incorporados se crean recién cuando el administrador los agrega desde ADAC.",
     "v": false
    }
   ],
   "explicacion": "Sólo la de Enterprise Admins: en la tabla de p14 vive en el contenedor de usuarios del Forest Root Domain, una vez por bosque. Schema Admins está en el mismo lugar que Enterprise Admins, no en el Built-in de cada dominio: hay uno solo. Backup Operators es al revés: está en el contenedor Built-in de cada dominio, así que acá hay tres. La de crearlos desde ADAC contradice la definición de p13: son grupos que se generan al instalar el sistema operativo."
  },
  {
   "id": "m3-r22",
   "seccion": "m3-s9",
   "tema": "Identidades especiales",
   "pide": "cuales",
   "sobre": "¿Cuál de las siguientes afirmaciones describe correctamente a los grupos de identidades especiales?",
   "opciones": [
    {
     "t": "Sus miembros los controla automáticamente el sistema operativo, y se usan para dar acceso según el tipo de autenticación o conexión.",
     "v": true
    },
    {
     "t": "Se generan al instalar el sistema operativo, viven en el contenedor Built-in y sus miembros los agrega el administrador.",
     "v": false
    },
    {
     "t": "Sus miembros los controla automáticamente el sistema operativo, y sirven para controlar dinámicamente el acceso NTFS y los privilegios de cada usuario.",
     "v": false
    },
    {
     "t": "Se usan para enviar avisos por correo a todos los usuarios autenticados, por eso no se les pueden asignar permisos.",
     "v": false
    }
   ],
   "explicacion": "La correcta es la de miembros controlados por el sistema operativo y acceso según autenticación o conexión: es la definición de p15. La de Built-in y miembros que agrega el administrador describe a los grupos incorporados (p13–p14). La de privilegios dinámicos es el distractor del modelo (MOD 6d): la primera mitad es de p15, pero la diapositiva habla de dar acceso a recursos, no de privilegios. La del correo les atribuye la función del grupo de distribución, que es otro concepto."
  },
  {
   "id": "m3-r23",
   "seccion": "m3-s9",
   "tema": "Identidades especiales vs incorporados",
   "pide": "cuales",
   "sobre": "¿Cuál o cuáles de los siguientes son grupos de identidades especiales según la cátedra?",
   "opciones": [
    {
     "t": "Network, cuyos miembros determina el sistema operativo según cómo se accede al recurso.",
     "v": true
    },
    {
     "t": "Account Operators, cuyos miembros agrega el administrador para delegar la gestión de cuentas.",
     "v": false
    },
    {
     "t": "Print Operators, que se genera al instalar el sistema en el contenedor Built-in de cada dominio.",
     "v": false
    },
    {
     "t": "Schema Admins, que existe una sola vez por bosque en el contenedor de usuarios del dominio raíz.",
     "v": false
    }
   ],
   "explicacion": "Sólo Network: está en la lista de p15 (Anonymous logon, Authenticated users, Everyone, Network, Creator Owner), y lo que define a esos grupos es que sus miembros los controla el sistema operativo. Account Operators, Print Operators y Schema Admins son grupos incorporados de la tabla de p14, y lo que dice cada opción sobre ellos es cierto: por eso engañan. Ser un grupo real con una descripción correcta no lo convierte en identidad especial; la pregunta es a qué categoría pertenece."
  },
  {
   "id": "m3-r24",
   "seccion": "m3-s10",
   "tema": "Cuentas de computadora (caso)",
   "pide": "cuales",
   "sobre": "Un administrador quiere que las PCs nuevas que se unan al dominio queden en la OU Equipos y reciban sus GPO, en lugar de quedar en el contenedor por defecto. ¿Qué afirmación o afirmaciones son correctas?",
   "opciones": [
    {
     "t": "Puede redireccionar el contenedor de computadoras por defecto hacia la OU Equipos con el comando redircmp.exe.",
     "v": true
    },
    {
     "t": "Puede crear antes la cuenta de computadora en la OU Equipos, para asegurar el lugar y las políticas que se aplican.",
     "v": true
    },
    {
     "t": "Es obligatorio crear la cuenta de computadora en AD DS antes de unir la PC al dominio, en cualquier caso.",
     "v": false
    },
    {
     "t": "No necesita hacer nada: el contenedor por defecto es una OU y se le pueden enlazar las GPO de Equipos.",
     "v": false
    }
   ],
   "explicacion": "Son correctas dos, de p16 y p17. redircmp.exe redirecciona el contenedor de computadoras por defecto hacia una OU creada por el usuario. Crear antes la cuenta en la OU no es obligatorio, pero \"permite asegurar el lugar dónde se crea, y por lo tanto se le aplicarán las políticas de grupo correctas\". La de que es obligatorio en cualquier caso contradice ese \"no es obligatorio\" de p17. La de que el contenedor es una OU contradice p16: \"El mismo no es una OU\"."
  },
  {
   "id": "m3-r25",
   "seccion": "m3-s10",
   "tema": "Quién puede unir equipos",
   "pide": "cuales",
   "sobre": "¿Qué grupo o grupos tienen por defecto permiso para agregar cuentas de computadoras en cualquier OU del dominio?",
   "opciones": [
    {
     "t": "Enterprise Admins",
     "v": true
    },
    {
     "t": "Domain Admins",
     "v": true
    },
    {
     "t": "Account Operators",
     "v": true
    },
    {
     "t": "Server Operators",
     "v": false
    },
    {
     "t": "Backup Operators",
     "v": false
    }
   ],
   "explicacion": "Son correctas tres: según M3 p17, por defecto Enterprise Admins, Domain Admins, Administrators y Account Operators tienen permisos para agregar cuentas de computadoras en cualquier OU, y con el asistente de delegación se puede dar el permiso \"Crear objeto computadoras\" a cualquier usuario. Server Operators y Backup Operators son grupos incorporados reales del contenedor Built-in de cada dominio (p14), pero no figuran en esa lista: su función es otra, administrar servidores y hacer copias de seguridad."
  },
  {
   "id": "m3-r26",
   "seccion": "m3-s11",
   "tema": "Canal seguro (caso)",
   "pide": "cuales",
   "sobre": "Se restaura una PC del dominio desde un backup de hace tres meses y sus usuarios ya no pueden iniciar sesión en el dominio desde ella. ¿Cuál de las siguientes afirmaciones describe correctamente la situación?",
   "opciones": [
    {
     "t": "Se rompió el canal seguro porque la PC y el controlador de dominio desincronizaron la password; hay que resetearla.",
     "v": true
    },
    {
     "t": "Se rompió el canal seguro y la única solución es reinstalar la PC con el mismo nombre, para que genere un SID y una password nuevos.",
     "v": false
    },
    {
     "t": "Venció la cuenta (Account Expires) de quienes usan esa PC; hay que extenderles la fecha de vencimiento a todos.",
     "v": false
    },
    {
     "t": "Se perdió la delegación de la OU donde está la PC; hay que volver a ejecutar el asistente de delegación.",
     "v": false
    }
   ],
   "explicacion": "La correcta es la del canal seguro con password desincronizada: p18 lista \"restaurar una computadora de un viejo backup\" y la desincronización de la password como causas, y dice que hay que resetear la password. La de reinstalar con el mismo nombre es al revés: la reinstalación genera un SID y una password nuevos y es otra causa de rotura, no la solución. La de Account Expires es un atributo de la cuenta de usuario, no de la PC. La de la delegación mezcla otro tema (p19)."
  },
  {
   "id": "m3-r27",
   "seccion": "m3-s11",
   "tema": "Resetear la cuenta de computadora",
   "pide": "cuales",
   "sobre": "El canal seguro entre una PC y el controlador de dominio se rompió. ¿Con qué herramienta o herramientas del material se puede resetear la password de la cuenta de computadora?",
   "opciones": [
    {
     "t": "Con Active Directory Users and Computers, desde la cuenta de computadora.",
     "v": true
    },
    {
     "t": "Con netdom.exe o con nltest.exe, desde la línea de comandos.",
     "v": true
    },
    {
     "t": "Con Windows PowerShell, por ejemplo Test-ComputerSecureChannel -Repair.",
     "v": true
    },
    {
     "t": "Con redircmp.exe, que vuelve a crear la cuenta en el contenedor por defecto.",
     "v": false
    }
   ],
   "explicacion": "Son correctas tres. M3 p18 enumera las herramientas para resetear la password cuando se rompe el canal seguro: Active Directory Users and Computers, dsmod.exe, netdom.exe, nltest.exe y Windows PowerShell; p28 da el ejemplo Test-ComputerSecureChannel -Repair (\"Verifies or repairs the trust relationship\"). redircmp.exe es un comando real del mismo módulo (p16), pero hace otra cosa: redirecciona el contenedor de computadoras por defecto hacia una OU, no repara ni recrea cuentas."
  },
  {
   "id": "m3-r28",
   "seccion": "m3-s12",
   "tema": "Delegar administración (caso)",
   "pide": "cuales",
   "sobre": "La mesa de ayuda de la sucursal Salta tiene que poder resetear las contraseñas de los usuarios de esa sucursal sin ser administradora del dominio. Los usuarios están en la OU Salta, que tiene OU hijas. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   "opciones": [
    {
     "t": "Se usa la DACL de la OU Salta para otorgar esa tarea a un grupo de la mesa de ayuda, con el asistente de delegación.",
     "v": true
    },
    {
     "t": "El permiso delegado sobre la OU Salta se hereda a sus OU hijas, porque los permisos pasan de padres a hijos.",
     "v": true
    },
    {
     "t": "Hay que agregar a la mesa de ayuda al grupo Domain Admins, que es la única forma de resetear contraseñas.",
     "v": false
    },
    {
     "t": "El permiso se hereda de las OU hijas a la OU padre, así la mesa de ayuda también administra todo el dominio.",
     "v": false
    }
   ],
   "explicacion": "Son correctas dos, de p19: \"se pueden utilizar las DACL sobre una OU, para otorgar o denegar permisos para realizar distintas tareas administrativas\" (el ejemplo de la diapositiva es resetear la password), los permisos se dan a cuentas de usuario o grupos, y \"son heredados de padres a hijos\". La de Domain Admins usa un absoluto falso: delegar existe justamente para no hacer administrador a nadie. La de la herencia de hijos a padres invierte la dirección que da la diapositiva."
  },
  {
   "id": "m3-r29",
   "seccion": "m3-s12",
   "tema": "Denegar explícito",
   "pide": "cuales",
   "sobre": "Un usuario es miembro de dos grupos: uno tiene permitido crear objetos en la OU Compras y el otro tiene denegado en forma explícita ese mismo permiso. ¿Cuál de las siguientes afirmaciones describe correctamente el resultado?",
   "opciones": [
    {
     "t": "No puede crear objetos, porque los permisos se acumulan salvo un denegar explícito, y en tal caso vale siempre denegar.",
     "v": true
    },
    {
     "t": "Puede crear objetos, porque los permisos son acumulativos y el permitir de un grupo se suma sobre el otro grupo.",
     "v": false
    },
    {
     "t": "Puede crear objetos sólo si el grupo que permite es Global y el que deniega es de ámbito Local de dominio.",
     "v": false
    },
    {
     "t": "Depende del orden: vale el permiso del último grupo al que se agregó al usuario, igual que en la precedencia de varias GPO en una misma OU.",
     "v": false
    }
   ],
   "explicacion": "La correcta es que no puede: p19 dice que los permisos \"son acumulativos, excepto se otorgue en forma explícita el permiso denegar; en tal caso, vale siempre denegar\". La de que puede porque se acumulan es la mitad de la regla sin la excepción: incompleta a propósito. La del ámbito Global o Local de dominio mezcla un concepto de p12 que no decide nada acá. La del último grupo trae la lógica de \"gana la última aplicada\" de la precedencia de GPO, que es de otro tema."
  },
  {
   "id": "m3-r30",
   "seccion": "m3-s13",
   "tema": "Beneficios de la línea de comandos",
   "pide": "cuales",
   "sobre": "¿Cuál o cuáles de los siguientes son beneficios de usar herramientas de línea de comandos para administrar AD DS, según la cátedra?",
   "opciones": [
    {
     "t": "Realizar conjuntos de operaciones en forma rápida, por ejemplo crear cuentas de usuario a granel.",
     "v": true
    },
    {
     "t": "Administrar el Active Directory en instalaciones de Windows Server Core, que no tienen interfaz gráfica.",
     "v": true
    },
    {
     "t": "Generar programas con interfaces gráficas personalizadas que ejecutan un comando al hacer clic.",
     "v": true
    },
    {
     "t": "No depender del módulo de AD, porque PowerShell trae los cmdlets de AD en todo Windows Server 2012.",
     "v": false
    }
   ],
   "explicacion": "Son correctas tres: las tres son los beneficios de p21 (operaciones a granel, programas con interfaces gráficas personalizadas que ejecutan un comando al hacer clic, y administrar AD en Server Core). La última mezcla algo verdadero con algo falso: p5 dice que Windows PowerShell se instala por defecto con Windows Server 2012, pero el módulo de Active Directory sólo está presente al instalar el rol de controlador de dominio o las herramientas RSAT."
  }
 ],
 "desarrollo": [
  {
   "id": "m3-d01",
   "seccion": "m3-s8",
   "real": "P25-T1 D4",
   "pregunta": "Defina qué es un Grupo Universal y qué es un Grupo Incorporado: alcance, miembros, y diga cómo lo usaría, desarrollando un ejemplo.",
   "modelo": "<h4>Grupo Universal</h4>\n<p><b>Definición.</b> Es uno de los ámbitos de alcance de los grupos de AD DS (M3 p10–12). Junto con el tipo (seguridad o distribución, p9) define quiénes pueden ser miembros y dónde se le pueden asignar permisos.</p>\n<p><b>Alcance.</b> Se le pueden asignar permisos sobre recursos en cualquier parte del <b>bosque</b> (\"Anywhere in the forest\", p12).</p>\n<p><b>Miembros.</b> Usuarios, computadoras, grupos globales y grupos universales, tanto del mismo dominio como de cualquier otro dominio del mismo bosque (U, C, GG, UG). No admite miembros de dominios externos de confianza (N/A) ni grupos locales de dominio.</p>\n<p><b>Uso.</b> Para juntar grupos globales de <b>varios dominios</b> del bosque y darles acceso a recursos de cualquiera de ellos. En el diagrama de p10, un grupo universal de Domain 2 es miembro de grupos locales de dominio de Domain 2 y de Domain 1. <i>(Agregado: su membresía se replica en el Catálogo Global, por eso conviene que sus miembros sean grupos globales y no usuarios sueltos.)</i></p>\n<p><b>Ejemplo.</b> Bosque con los dominios ventas.empresa.com y compras.empresa.com. En cada dominio está el grupo global Gerentes_Ventas y Gerentes_Compras. Creo el grupo universal de seguridad <i>Gerentes_Corporativos</i> y meto los dos globales. Ese universal lo agrego al grupo local de dominio <i>Informes_Lectura</i> del dominio donde está la carpeta de informes, que tiene el permiso de lectura. Un gerente nuevo sólo se agrega a su grupo global.</p>\n<h4>Grupo Incorporado</h4>\n<p><b>Definición (p13).</b> Son grupos que se generan al instalar el Sistema Operativo y, en su mayoría, tienen privilegios especiales para poder delegar tareas administrativas.</p>\n<p><b>Ubicación y cantidad (p14).</b> Enterprise Admins y Schema Admins están en el contenedor de Usuarios del Forest Root Domain: hay uno por bosque. Administrators, Domain Admins, Server Operators, Account Operators, Backup Operators y Print Operators están en el contenedor Built-in de cada dominio: hay uno por dominio.</p>\n<p><b>Alcance y miembros.</b> <i>(Agregado, la tabla no lo dice:)</i> Enterprise Admins y Schema Admins son universales, con alcance en todo el bosque, y su miembro por defecto es el Administrator del dominio raíz. Los del contenedor Built-in son locales de dominio: valen en su dominio. Como cualquier grupo de seguridad, sus miembros los agrega el administrador. Eso los distingue de las identidades especiales, cuyos miembros controla el SO.</p>\n<p><b>Uso.</b> Para delegar tareas administrativas sin crear grupos ni dar permisos a mano: se agrega la cuenta al grupo incorporado que ya tiene el privilegio. Por defecto, Enterprise Admins, Domain Admins, Administrators y Account Operators pueden agregar cuentas de computadoras en cualquier OU (p17).</p>\n<p><b>Ejemplo.</b> El operador de la mesa de ayuda tiene que crear cuentas de usuario y unir PCs al dominio, pero no debe ser administrador del dominio. Lo agrego a <b>Account Operators</b> del dominio. Al encargado de las copias nocturnas lo agrego a <b>Backup Operators</b>. Ninguno de los dos queda en Domain Admins.</p>"
  },
  {
   "id": "m3-d02",
   "seccion": "m3-s6",
   "real": "P25-T2 D4",
   "pregunta": "Defina Grupo Local al Dominio y Grupo Global al dominio: alcance, miembros, y diga cómo lo usaría, desarrollando un ejemplo.",
   "modelo": "<p>Son dos de los <b>ámbitos de alcance</b> de un grupo de AD DS (M3 p10–12). El ámbito define quiénes pueden ser miembros y dónde se le pueden asignar permisos. Es independiente del tipo (seguridad o distribución, p9): sólo un grupo de <b>seguridad</b> puede recibir permisos.</p>\n<h4>Grupo Local de dominio</h4>\n<p><b>Alcance.</b> Se le pueden asignar permisos en cualquier parte del <b>dominio</b> donde se creó (\"Anywhere in the domain\", p12), y sólo ahí.</p>\n<p><b>Miembros.</b> Del mismo dominio: usuarios, computadoras, grupos globales, grupos locales de dominio y grupos universales (U, C, GG, DLG, UG). De otro dominio del mismo bosque: U, C, GG, UG. De un dominio externo de confianza: U, C, GG. Es el ámbito más abierto para recibir miembros.</p>\n<p><b>Uso.</b> Representa un <b>permiso sobre un recurso</b>. Es el grupo al que se le asigna el permiso en la estrategia IGDLP (p11).</p>\n<h4>Grupo Global</h4>\n<p><b>Alcance.</b> Se le pueden asignar permisos en cualquier parte del dominio o de un <b>dominio de confianza</b> (p12).</p>\n<p><b>Miembros.</b> Sólo del <b>mismo dominio</b>: usuarios, computadoras y otros grupos globales (U, C, GG). No admite miembros de otros dominios del bosque ni de dominios externos (N/A).</p>\n<p><b>Uso.</b> Agrupar <b>identidades por función</b> (Ventas, Auditores). Como acepta sólo cuentas de su dominio pero se lo puede usar en otros, es el grupo que \"viaja\" a los recursos de otros dominios.</p>\n<h4>Cómo se usan juntos (IGDLP, p11) y ejemplo</h4>\n<p>Identidades → grupo Global → grupo de Dominio Local → Permisos. Ejemplo de la cátedra: en clase.net, los usuarios de ventas van al grupo global <i>Ventas</i>. <i>Ventas</i> es miembro del grupo de dominio local <i>Ventas Lectura</i>, y a <i>Ventas Lectura</i> se le asigna \"Permitir Leer\" sobre la carpeta <i>Documentos de Ventas</i> del servidor. Cuando los auditores de no-docentes.edu.ar necesitan leer lo mismo, su grupo global <i>Auditores</i> se agrega a <i>Ventas Lectura</i>. El permiso sobre la carpeta se asignó una sola vez; altas, bajas y nuevos accesos se resuelven con membresías.</p>\n<div class=\"tbl\"><table><thead><tr><th></th><th>Local de dominio</th><th>Global</th></tr></thead><tbody>\n<tr><td>Miembros</td><td>De todos lados (dominio, bosque, externos de confianza)</td><td>Sólo de su dominio</td></tr>\n<tr><td>Permisos</td><td>Sólo en su dominio</td><td>En su dominio o en un dominio de confianza</td></tr>\n<tr><td>Representa</td><td>Un permiso sobre un recurso</td><td>Un conjunto de personas por función</td></tr>\n</tbody></table></div>"
  },
  {
   "id": "m3-d03",
   "seccion": "m3-s2",
   "real": "MOD 3a",
   "pregunta": "Defina: cuenta de usuario, cuenta de computadora y cuenta de grupo.",
   "modelo": "<h4>Cuenta de usuario</h4>\n<p><b>Definición (p6).</b> Un usuario es un objeto de AD DS que en general identifica a una persona o a un proceso.</p>\n<p><b>Qué permite (p6).</b> Permitir o denegar permisos de logeo sobre una computadora o servidor; permitir o denegar accesos a servicios o procesos; permitir o denegar accesos a objetos de AD DS, archivos, impresoras, carpetas compartidas, etc.</p>\n<p><b>Propiedades (p7).</b> Log on hour, Log on to, Account Expires, User must change password at next log on, Smart Card is required for interactive log on, Organization, Member of, y Profiles (Profile path, Logon script, Home Folder).</p>\n<p><b>Ejemplo.</b> La cuenta de un pasante con Account Expires al fin del contrato, Log on hour de 8 a 13 y Home Folder en el servidor. Se crea con cualquiera de las herramientas: ADUC, ADAC, PowerShell (<code>New-ADUser</code>) o ds (<code>Dsadd user</code>).</p>\n<h4>Cuenta de computadora</h4>\n<p><b>Definición (p18).</b> Las computadoras tienen cuentas como si fuera una cuenta de usuario, con sAMAccountName y password. Esos datos se usan para generar un <b>canal seguro</b> entre la computadora y el Controlador de Dominio.</p>\n<p><b>Propiedades.</b> Por defecto se crean en un <b>contenedor que no es una OU</b>; es aconsejable crear OU para computadoras y servidores (servidores por rol, computadoras por región) y redirigir el contenedor por defecto con <code>redircmp.exe</code> (p16). Para unir un equipo hacen falta permisos sobre el objeto computadora, ser administrador local de la máquina y no haber llegado al máximo de equipos que el usuario puede unir (p17).</p>\n<p><b>Ejemplo.</b> Si se reinstala una PC, aunque tenga el mismo nombre, genera un nuevo SID y password, y el canal seguro se rompe. Se resetea la cuenta con ADUC, dsmod.exe, netdom.exe, nltest.exe o PowerShell (<code>Test-ComputerSecureChannel -Repair</code>).</p>\n<h4>Cuenta de grupo</h4>\n<p><b>Definición.</b> Objeto de AD DS que agrupa cuentas para administrarlas juntas (p9–12). Tiene un <b>tipo</b>: distribución (usado con aplicaciones de mail, no se le pueden asignar permisos) o seguridad (se usa para otorgar permisos y también sirve para mail). Y tiene un <b>ámbito</b>: Local de dominio, Global o Universal, que define miembros y alcance de los permisos.</p>\n<p><b>Uso.</b> Asignar permisos una vez al grupo en lugar de usuario por usuario (estrategia IGDLP, p11), y delegar tareas: los permisos pueden otorgarse a usuarios o grupos (p19).</p>\n<p><b>Ejemplo.</b> Grupo de seguridad global <i>Ventas</i> con los vendedores, miembro del grupo local de dominio <i>Ventas Lectura</i>, que tiene \"Permitir Leer\" sobre <i>Documentos de Ventas</i>.</p>"
  },
  {
   "id": "m3-d04",
   "seccion": "m3-s9",
   "real": "MOD 3b–e",
   "pregunta": "a) Tipos de grupos y su alcance. b) Mencione al menos 3 grupos por defecto. c) Defina grupos de identidades especiales. d) Mencione al menos 2 grupos de identidades especiales e indique cómo podría utilizarlos.",
   "modelo": "<h4>Tipos de grupos y su alcance</h4>\n<p><b>Tipos (p9).</b> <b>Distribución</b>: usados con aplicaciones de mail, no se les puede asignar permisos. <b>Seguridad</b>: se usan para otorgar permisos y se pueden usar con aplicaciones de mail.</p>\n<p><b>Ámbitos de alcance (p12).</b></p>\n<div class=\"tbl\"><table><thead><tr><th>Ámbito</th><th>Miembros</th><th>Permisos</th></tr></thead><tbody>\n<tr><td>Local de dominio</td><td>Mismo dominio: U, C, GG, DLG, UG · otro dominio del bosque: U, C, GG, UG · externo de confianza: U, C, GG</td><td>En cualquier parte del dominio</td></tr>\n<tr><td>Global</td><td>Sólo del mismo dominio: U, C, GG</td><td>En el dominio o en un dominio de confianza</td></tr>\n<tr><td>Universal</td><td>Cualquier dominio del bosque: U, C, GG, UG (externos no)</td><td>En cualquier parte del bosque</td></tr>\n<tr><td>Local (de equipo)</td><td>U, C, GG, DLG, UG y usuarios locales</td><td>Sólo en el equipo local</td></tr>\n</tbody></table></div>\n<p>Se combinan con la estrategia IGDLP (p11): identidades en grupos globales, globales en grupos de dominio local, permisos al dominio local.</p>\n<h4>Grupos por defecto (incorporados, p13–14)</h4>\n<p>Se generan al instalar el SO y en su mayoría tienen privilegios especiales para delegar tareas administrativas. Por ejemplo: <b>Enterprise Admins</b> y <b>Schema Admins</b> (contenedor de Usuarios del Forest Root Domain); <b>Administrators</b>, <b>Domain Admins</b>, <b>Account Operators</b>, <b>Backup Operators</b>, <b>Server Operators</b> y <b>Print Operators</b> (contenedor Built-in de cada dominio).</p>\n<h4>Grupos de identidades especiales (p15)</h4>\n<p><b>Definición.</b> Son grupos especiales cuyos miembros son controlados automáticamente por el Sistema Operativo. El SO puede usarlos para otorgar acceso a recursos según el tipo de autenticación o conexión, y sirven para dar accesos sin basarse en cuentas de usuario. Nadie agrega miembros a mano.</p>\n<p><b>Ejemplos de la diapositiva:</b> Anonymous logon, Authenticated users, Everyone, Network, Creator Owner.</p>\n<h4>Cómo los usaría</h4>\n<p><b>Authenticated users</b> <i>(agregado: toda cuenta que se autenticó en el dominio o en uno de confianza)</i>: en el TP5 la carpeta <code>C:\\Data</code> se comparte con permiso <i>Change</i> a Authenticated Users. Cualquiera que inició sesión llega al recurso compartido, y los permisos NTFS de cada subcarpeta deciden quién entra a Desarrollo, Marketing o Ventas. No hay que mantener ninguna lista de usuarios para el permiso de compartida.</p>\n<p><b>Everyone</b> <i>(agregado: todos los que acceden)</i>: en el TP2 la carpeta de carpetas personales se comparte con <i>Full Control</i> a Everyone, y la seguridad real queda en NTFS.</p>\n<p><b>Creator Owner</b> <i>(agregado: representa a quien creó el objeto)</i>: en una carpeta común, le doy Control total a Creator Owner para que cada usuario pueda modificar o borrar sólo los archivos que creó él.</p>"
  },
  {
   "id": "m3-d05",
   "seccion": "m3-s12",
   "real": "R24-T2 D2d",
   "pregunta": "Delegación de administración: ¿para qué sirve? Ámbito de aplicación.",
   "modelo": "<p><b>Definición / para qué sirve.</b> Delegar administración es otorgar (o denegar) a usuarios o grupos permisos para hacer <b>tareas administrativas puntuales</b> sobre objetos de AD DS, sin hacerlos administradores del dominio. Ejemplos de la cátedra: resetear la password de las cuentas de usuario, crear objetos, borrar objetos (p19), o \"Crear objeto computadoras\" (p17).</p>\n<p><b>Cómo funciona (p19).</b> Cada objeto (computadoras, usuarios, grupos) tiene asociado en Active Directory sus respectivos permisos. Cada permiso es una <b>ACE</b> (Access Control Entry) y el conjunto de permisos del objeto está listado en su <b>DACL</b> (Discretionary Access Control List). Se hace con el <b>asistente de delegación de permisos</b> (p17).</p>\n<p><b>Ámbito de aplicación.</b> Se aplica sobre una <b>Unidad Organizacional</b>: se usan las DACL de la OU para otorgar o denegar tareas sobre ella. Los permisos se <b>heredan de padres a hijos</b>, así que alcanzan también a las OU y objetos que contiene. Se pueden otorgar a cuentas de usuarios o a grupos.</p>\n<p><b>Reglas de combinación.</b> Los permisos son <b>acumulativos</b>: si un usuario está en dos grupos con permisos distintos, tiene la suma. La excepción es un <b>denegar</b> otorgado en forma explícita: en ese caso vale siempre denegar.</p>\n<p><b>Ejemplo.</b> La empresa tiene la OU <i>OficinaSalta</i>. Creo el grupo de seguridad global <i>MesaAyuda_Salta</i> y, con el asistente de delegación sobre esa OU, le otorgo \"resetear la password de las cuentas de usuario\". Los técnicos de Salta pueden resetear contraseñas de los usuarios de esa OU y de sus OU hijas, pero no de Jujuy ni del resto del dominio, y no son Domain Admins. Si a un pasante del grupo le asigno un denegar explícito para esa tarea, no puede hacerla aunque el grupo tenga el permiso. Por defecto, Enterprise Admins, Domain Admins, Administrators y Account Operators ya pueden agregar computadoras en cualquier OU; a un usuario común se le puede delegar \"Crear objeto computadoras\" en una OU puntual.</p>"
  },
  {
   "id": "m3-d06",
   "seccion": "m3-s6",
   "real": null,
   "pregunta": "Defina Grupo Universal y Grupo Global: alcance, miembros, y diga cómo los usaría, desarrollando un ejemplo. Explique la diferencia entre ambos.",
   "modelo": "<p>Ambos son <b>ámbitos de alcance</b> de grupos de AD DS (M3 p10–12): definen quiénes pueden ser miembros y dónde se le pueden asignar permisos. Para recibir permisos, el grupo además tiene que ser de tipo <b>seguridad</b> (p9).</p>\n<h4>Grupo Global</h4>\n<p><b>Alcance:</b> permisos en cualquier parte del dominio o de un dominio de confianza. <b>Miembros:</b> sólo del mismo dominio: usuarios, computadoras y grupos globales (U, C, GG); de otros dominios del bosque o externos, N/A. <b>Uso:</b> agrupar identidades de un dominio por función.</p>\n<h4>Grupo Universal</h4>\n<p><b>Alcance:</b> permisos en cualquier parte del bosque. <b>Miembros:</b> usuarios, computadoras, grupos globales y universales del mismo dominio o de cualquier dominio del bosque (U, C, GG, UG); de dominios externos de confianza, N/A. <b>Uso:</b> juntar grupos globales de varios dominios del bosque (diagrama de p10: un universal de Domain 2 es miembro de locales de dominio de Domain 2 y de Domain 1). <i>(Agregado: su membresía se replica en el Catálogo Global, por eso conviene que sus miembros sean grupos globales.)</i></p>\n<h4>Diferencia</h4>\n<div class=\"tbl\"><table><thead><tr><th></th><th>Global</th><th>Universal</th></tr></thead><tbody>\n<tr><td>De dónde vienen los miembros</td><td>Sólo de su dominio</td><td>De todo el bosque</td></tr>\n<tr><td>Puede contener universales</td><td>No</td><td>Sí</td></tr>\n<tr><td>Dónde recibe permisos</td><td>Dominio o dominio de confianza</td><td>Todo el bosque</td></tr>\n<tr><td>Papel en la estrategia</td><td>Primer nivel: agrupa personas</td><td>Nivel intermedio: agrupa globales de varios dominios</td></tr>\n</tbody></table></div>\n<h4>Ejemplo</h4>\n<p>Bosque con dominios mexico.empresa.com, bruselas.empresa.com y tokio.empresa.com. En cada dominio creo un grupo global de seguridad con sus ingenieros de campo: <i>IngCampo_MX</i>, <i>IngCampo_BR</i>, <i>IngCampo_TK</i>. Creo el grupo universal <i>IngCampo_Global</i> y meto los tres globales. En el dominio donde está la carpeta de manuales técnicos, el grupo local de dominio <i>Manuales_Lectura</i> tiene \"Permitir Leer\" sobre la carpeta, y le agrego <i>IngCampo_Global</i>. Un ingeniero nuevo en Tokio sólo entra a <i>IngCampo_TK</i>; el universal no cambia, así que no se replica nada nuevo por el Catálogo Global.</p>"
  }
 ]
});
