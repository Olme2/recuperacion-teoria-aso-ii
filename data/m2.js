ASO.addUnit({
 "id": 2,
 "titulo": "Descripción de Active Directory Domain Services",
 "corto": "AD DS",
 "fuente": "aaso_mod_2_2026.pdf (32 diapositivas)",
 "peso": 3,
 "intro": "<p>Active Directory Domain Services es el servicio de directorio de Windows Server: guarda usuarios, equipos y recursos, y decide quién accede a qué en toda la red. Es <b>la unidad más tomada</b>: los roles FSMO y la estructura lógica aparecieron en los 5 parciales analizados, casi siempre en multiple choice que cambia una sola palabra (dominio / árbol / bosque) o el conteo de roles.</p><p>Para el recuperatorio, empezá por la sección <b>Lo que dijo el profe en las consultas</b>: la pregunta 7 del parcial corregida y lo que explicó de confianzas, roles y Catálogo Global.</p>",
 "secciones": [
  {
   "id": "m2-sp",
   "titulo": "Lo que dijo el profe en las consultas",
   "estrellas": 3,
   "pags": "consultas dic. 2026",
   "html": "<p>Las dos consultas de diciembre son la mejor pista del recuperatorio. El profesor dijo que va a ser “muy, muy parecido a lo que fue el primer parcial, corto, medianamente rápido”, y ante la pregunta de si volvía a ser multiple choice: “Sí, casi con seguridad”. Acá está todo lo que dijo sobre temas de este módulo, ordenado por tema.</p><h4>1. Pregunta 7 del Primer Parcial: el Catálogo Global</h4><p><b>Enunciado:</b> <i>“[Una] organización tiene varios dominios dentro de un mismo bosque Active Directory. Una aplicación necesita buscar usuarios de cualquiera de esos dominios, sin tener que consultar individualmente a cada uno de ellos. ¿Qué componente está diseñado para facilitar esa búsqueda?”</i></p><div class=\"tbl\"><table><thead><tr><th>Opción (textual)</th><th>¿Correcta?</th><th>Por qué, según el profesor</th></tr></thead><tbody><tr><td>“Dominio raíz del bosque, que es un maestro de operaciones que tiene el rol de Schema Master y tiene la versión completa de la base de datos de Active Directory que está replicada en todos los controladores…”</td><td>No</td><td>“Eso es mentira. Eso es mentira.” La base de datos del dominio no se replica en todo el bosque: “el límite de replicación es el dominio”.</td></tr><tr><td>“El Catálogo Global, el cual se puede configurar en cualquier controlador de dominio de cualquier dominio del bosque y contiene la información sobre los objetos de todos los dominios del bosque.”</td><td><b>Sí, la única</b></td><td>“Sin lugar a duda es esa.”</td></tr><tr><td>“El primer servidor…” (la transcripción sólo conserva el comienzo)</td><td>No</td><td>“primer servidor nada que ver”.</td></tr><tr><td>“El archivo SYSVOL…” (la transcripción sólo conserva el comienzo)</td><td>No</td><td>“nada que ver”.</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>Sobre el distractor del dominio raíz: “Eso es mentira. Eso es mentira. Si la base de datos […] de Active Directory se replica… el límite de replicación es el dominio. Después hay otras partes de la base de datos que se replican a través del bosque […]. Pero el primer límite de replicación, digamos, es el dominio, digamos, o sea esa no va.” Lo que engaña: junta tres cosas que suenan bien (dominio raíz, Schema Master, base completa) en algo que no está diseñado para buscar. El enunciado estaba en singular (“¿Qué componente…?”) y tenía una sola correcta.</p></div><p>Cómo se reconoce la correcta: el problema del enunciado (buscar en todos los dominios sin consultar a cada uno) es exactamente el problema que resuelve el Catálogo Global (§11): objetos de <b>todos</b> los dominios del bosque, con los atributos más usados en las búsquedas.</p><h4>2. Relaciones de confianza (consulta general)</h4><ul><li><b>Padre e hijos:</b> “El dominio padre con los hijos, con todos los hijos, tiene una relación de confianza bidireccional, es decir que los hijos también la tienen con los padres.” A usuarios del padre se les puede dar permiso sobre recursos de los hijos, y viceversa.</li><li><b>Entre árboles del mismo bosque:</b> el dominio raíz (el primer dominio del primer árbol del bosque) tiene una relación de confianza bidireccional con el primer dominio de cada árbol. Se establecen “en forma automática, predeterminada en el momento de la instalación”, para tener un único logon en todo el bosque.</li><li><b>Transitivas:</b> “por default las relaciones de confianza son bidireccionales y también son transitivas: si A confía en B y B confía en C, A confía en C bidireccionalmente”. Por eso una cuenta de un dominio de tercer nivel del árbol A puede, si se le da permiso, acceder a un recurso de un dominio Z de otro árbol.</li><li><b>La confianza no es el permiso:</b> igual hay que darle a la cuenta permisos sobre el recurso del otro dominio; la confianza es lo que hace posible darlos.</li><li><b>Se pueden eliminar</b> si se consideran innecesarias: “Tanto ingresando a la interfaz gráfica del Server Manager como también utilizando comandos de Windows PowerShell o comandos del sistema operativo.”</li><li><b>Quién agrega dominios y árboles:</b> los dominios hijos en árboles existentes se instalan con la cuenta administrador del dominio raíz. “Por default el único que tiene permisos para agregar dominios hijos o para agregar nuevos árboles en un bosque es el administrador, la cuenta administrador de la raíz de ese bosque.” Es control y seguridad: “no puede venir cualquiera y colgarse de un árbol de un bosque, por más que sea administrador de ese dominio”. Después se les puede dar permiso a otros.</li><li><b>Dominio raíz:</b> es el primer dominio que se crea en Active Directory; se crea como primer árbol y en el contexto del primer bosque.</li></ul><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>Afirmación de un quiz de clase (es la misma que P25-T1 6b): “los dominios pertenecientes a un árbol por defecto confían en los dominios pertenecientes a los otros árboles definidos en el bosque”. Veredicto del profesor: “Es verdadera, claro.” Y por qué: “La relación de confianza se establece cuando vos lo instalás.” La versión con “no confían” (P25-T2 6b) es falsa.</p></div><div class=\"agregado\"><b>Agregado · contradicción: eliminar las confianzas del bosque</b><p><b>Para el examen:</b> las confianzas automáticas se pueden eliminar con la interfaz gráfica o con comandos, como dijo el profesor. Las preguntas de este hub no dependen de este punto.</p><p><b>Técnicamente:</b> las confianzas padre-hijo y de raíz de árbol que crea el bosque son parte de su estructura: la consola Dominios y confianzas de Active Directory no permite quitarlas, y desaparecen sólo al quitar el dominio. Lo que se elimina a mano son las confianzas creadas manualmente (externas, de bosque, de acceso directo). Además, la consola de confianzas es Dominios y confianzas de Active Directory, no el Server Manager (que sólo la abre).</p></div><div class=\"agregado\"><b>Agregado · precisión: quién puede agregar dominios</b><p><b>Para el examen:</b> la cuenta administrador del dominio raíz del bosque.</p><p><b>Técnicamente:</b> el permiso viene de pertenecer al grupo Enterprise Admins, cuyo miembro por defecto es justamente el administrador del dominio raíz. No contradice al profesor: lo precisa.</p></div><h4>3. Maestros de operaciones (consulta general)</h4><ul><li>“Hay dos roles por bosque, tres roles por dominio.” Por bosque: Domain Naming Master y Schema Master (p25, §13).</li><li><b>Qué hay que saber de cada rol:</b> “Lo que significa cada rol”. Para ampliar, el profesor remitió a la bibliografía que había dado.</li><li><b>Domain Naming Master:</b> “para agregar un nuevo dominio el Domain Naming Master tiene que estar online para poder actualizar la estructura de ese árbol dentro de ese bosque”, porque “él es el que tiene la estructura de los árboles y del bosque” y el que permite, según los permisos, colgar el dominio nuevo en su lugar. El dominio nuevo sigue las reglas de nombres de dominio. Ejemplo: para instalar <code>facet</code> como hijo de <code>edu.ar</code> (nieto de <code>ar</code>) y formar <code>facet.edu.ar</code>, tiene que estar en línea; “si el rol de Domain Naming Master no estuviera en línea, bueno, esa operación no se va a poder llevar a cabo”.</li><li><b>PDC Emulator</b> (uno en cada dominio): existe “por compatibilidad hacia atrás”. Antes había un controlador de dominio primario y controladores secundarios; cuando todos pasaron a ser controladores de dominio, las versiones viejas siguen buscando un primario, y uno de los DC nuevos emula ese PDC (“por eso dice Emulator”). Lo usan “para sincronizar la hora”. Las versiones nuevas sincronizan la hora entre todos: le preguntan al DC más cercano, y en último caso el controlador de dominio del dominio raíz sincroniza con un reloj atómico externo.</li><li><b>RID Master</b> (versión del profesor): un dominio de recursos que le quiere dar permiso sobre, por ejemplo, una impresora a un usuario de otro dominio le asigna un identificador relativo (RID) que relaciona el recurso con ese usuario: RID 1 al usuario del dominio B, RID 2 al del dominio C, RID 3 al del dominio F, y así.</li><li><b>Infrastructure Master</b> (versión del profesor): hace falta “para poder mover usuarios entre dominios”. Mantiene los enlaces relativos: si un usuario con ID 1 en el dominio A pasa al dominio B con ID 8, relaciona los dos ID para que conserve, si el administrador quiere, accesos que tenía. “El ID es único por dominio”; la relación se guarda en Active Directory. Los detalles (nuevo identificador, qué permisos hereda) “no es del alcance de la materia”.</li></ul><div class=\"agregado\"><b>Agregado · contradicción: RID Master</b><p><b>Para el examen:</b> si te piden la función del RID Master, la que dio el profesor es el identificador relativo que un dominio de recursos asigna a un usuario de otro dominio para darle permisos. Él corrige. Las preguntas de este hub no dependen de este punto.</p><p><b>Técnicamente:</b> según Microsoft, el RID Master entrega bloques de RID a los controladores de su dominio, y cada DC usa esos RID para formar el SID único de cada objeto nuevo (usuario, grupo, equipo) que crea. No asigna identificadores a usuarios de otros dominios. Es lo que figura en la tabla “Qué hace cada rol” de §13.</p></div><div class=\"agregado\"><b>Agregado · contradicción: Infrastructure Master</b><p><b>Para el examen:</b> es el rol que hace falta para mover usuarios entre dominios y que relaciona el ID viejo con el nuevo.</p><p><b>Técnicamente:</b> según Microsoft, el Infrastructure Master actualiza las referencias a objetos de otros dominios (por ejemplo, un usuario de otro dominio que es miembro de un grupo de este) cuando ese objeto se renombra o se mueve. El traslado de una cuenta a otro dominio lo hacen herramientas de migración, y lo que conserva el acceso del identificador viejo es el historial de SID (sIDHistory).</p></div><div class=\"agregado\"><b>Agregado · precisión: PDC Emulator y la hora</b><p><b>Para el examen:</b> el PDC Emulator existe por compatibilidad hacia atrás y se usa para sincronizar la hora. El profesor dijo que lo buscan “los Windows Server más bajos que 2008”.</p><p><b>Técnicamente:</b> los que buscan un PDC son los sistemas anteriores a Active Directory (Windows NT 4.0). En la jerarquía de hora del bosque, la fuente principal es el PDC Emulator del dominio raíz, que por defecto es el primer DC del bosque, sincronizado con una fuente externa. Además recibe con prioridad los cambios de contraseña.</p></div><h4>4. Replicación (consulta general y corrección de la pregunta 7)</h4><ul><li>Todo lo que tiene que ver con roles, pertenencia de los objetos a cada dominio, relaciones de confianza y operaciones entre roles se guarda en la base de datos de Active Directory, “que se replica a lo largo de todo el bosque. No toda”: una porción se replica sólo entre los DC del dominio, otra (según el profesor) entre los DC de todos los dominios de un árbol, y otra entre todos los DC del bosque.</li><li>La replicación por default es <b>multimaster</b>: “es en cualquier sentido”, de A a B, de B a A, de A a C, de C a Z, de Z a A. Hay reglas que deciden cuándo y qué tipo de replicación se dispara. Es lo que permite que un bosque esté diseminado por el mundo y que su base siga íntegra, con los datos actualizados.</li><li><b>Puede haber delay.</b> Ejemplo del profesor: desde un dominio de Buenos Aires se le pide al administrador de un dominio de China, del mismo bosque, que le dé permiso a un usuario sobre una impresora láser; el otro ya lo dio, pero el usuario todavía no puede imprimir. “El delay tiene que ver, bueno, primero que nada con los anchos de banda que se estén manejando y después con las políticas de replicación que yo las puedo modificar.” Las políticas en detalle no se vieron en la materia.</li><li>En la corrección de la pregunta 7 agregó que hay partes de la base que se replican a través del bosque (mencionó la infraestructura y el RID Master, “cuando vos desde un dominio das permiso sobre este objeto de este dominio a un usuario de otro dominio”), “pero el primer límite de replicación, digamos, es el dominio”.</li></ul><div class=\"agregado\"><b>Agregado · contradicción: una porción que se replica “por árbol”</b><p><b>Para el examen:</b> para límites de replicación usá los de las diapositivas: dominio (objetos del dominio y sus OU) y bosque (schema, configuración y Catálogo Global). El árbol no figura como límite de nada en el material, y así lo tomaron los parciales (§4 y §7).</p><p><b>Técnicamente:</b> Microsoft define las particiones de dominio (se replica en los DC del dominio), de configuración y de schema (en todos los DC del bosque) y las particiones de aplicación (en los DC que se elijan, por ejemplo las zonas DNS). No hay ninguna partición que se replique por árbol.</p></div><div class=\"agregado\"><b>Agregado · contradicción: “siempre sincronizada” y el delay</b><p><b>Para el examen:</b> la p18 dice que los DC mantienen una copia de la base de AD “que es siempre sincronizada”, y el profesor aclaró que puede haber delay. Si una opción cita la diapositiva, es verdadera; si dice que un cambio se ve al instante en todos los DC, es falsa.</p><p><b>Técnicamente:</b> la replicación de AD converge con el tiempo (la p12 del mismo módulo dice que en un directorio “es aceptable una inconsistencia temporal”). “Siempre sincronizada” significa que las copias se mantienen al día, no que el cambio sea instantáneo.</p></div><div class=\"agregado\"><b>Agregado · precisión: “base de datos relacional”</b><p><b>Para el examen:</b> el profesor llamó a la base de AD “base de datos relacional”. No es algo que haya tomado.</p><p><b>Técnicamente:</b> <code>ntds.dit</code> es una base del motor ESE (Extensible Storage Engine) organizada como un directorio jerárquico, no una base relacional. El propio módulo (p8–14) contrasta el directorio con las bases de datos de propósito general.</p></div><h4>5. SYSVOL (consulta general)</h4><p>En SYSVOL “se almacenan elementos que no caben en la base de datos de Active Directory”. Lo más común son las directivas de grupo, “la parte de la directiva”, y los archivos de ejecución por lotes que se disparan por política cuando inicia sesión un usuario. “Todo lo que es archivo de procesamiento por lotes más todo lo que es directiva de grupo se almacena en SYSVOL.” Lo hospedan los controladores de dominio, junto con <code>ntds.dit</code> (p22, §10).</p><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>Pregunta 2 del Primer Parcial (es del M6): “Tanto Group Policy Container como Group Policy Template se almacenan exclusivamente en SYSVOL” fue “mentira”; “El Group Policy Container se almacena en Active Directory y el Group Policy Template en SYSVOL”, “eso es verdad”. Y en la pregunta 7, “el archivo SYSVOL” como componente para buscar usuarios de todos los dominios: “nada que ver”.</p></div><h4>6. Catálogo Global: cuántos y dónde (consulta general)</h4><ul><li>“Hay un único Catálogo Global por bosque.” Por default “está en el primer controlador de dominio del primer dominio del primer árbol”, es decir, en el dominio raíz.</li><li>Al instalar nuevos controladores de dominio, en cualquier lugar del árbol, existe la opción de que ese DC también sea Catálogo Global (es una de las elecciones del asistente, §14).</li><li><b>Buena práctica:</b> “que vos al menos tengas un Catálogo Global en un controlador de dominio de cada dominio”. Con mucha carga, dos.</li><li><b>Por qué:</b> tiene “una función primordial en lo que hace al delay en los tiempos de respuesta”. No es lo mismo que un dominio nieto consulte a un Catálogo Global que sólo está en el primer controlador de dominio, “que vaya a saber cuántos enlaces WAN cruza”, que consultar al de su propio dominio. “Luego el sistema de replicación los actualiza.”</li></ul><div class=\"agregado\"><b>Agregado · contradicción: “un único Catálogo Global por bosque”</b><p><b>Para el examen:</b> el Catálogo Global es uno por bosque, por defecto en el primer DC del dominio raíz, y se recomienda tener una réplica en un DC de cada dominio. Si una opción dice que en el bosque sólo puede haber un servidor de Catálogo Global, es falsa: el mismo profesor dice que cualquier DC puede serlo.</p><p><b>Técnicamente:</b> es un único Catálogo Global lógico (un solo conjunto de datos para todo el bosque) alojado en tantos servidores de Catálogo Global como se configuren. Microsoft recomienda ubicarlos por sitio, cerca de los usuarios, más que por dominio.</p></div><h4>7. Pregunta 8 del Primer Parcial: lo que toca a este módulo</h4><p>Es una pregunta de GPO (M6), pero dos distractores usan componentes de la estructura lógica. Caso: usuarios temporales con bloqueo al tercer inicio de sesión fallido, Administración al quinto y Data Center con clave de al menos 10 caracteres. <i>“¿Qué componente o componentes de Active Directory recomienda implementar?”</i> La única correcta: la unidad organizacional, aplicando políticas distintas de acuerdo a las necesidades de los usuarios (“La C es la única que está bien ahí”).</p><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>“El bosque, porque permite agrupar directamente las cuentas en un dominio de cuentas y asignarles políticas individuales”: falsa. “Esas políticas individuales no atraviesan el bosque”; “no se le asignan políticas individuales a las cuentas”; “está mal expresado —bueno, obviamente que a propósito— y no solo mal expresado, está incompleto”. “Un árbol de dominio donde en cada dominio aplique las políticas solicitadas”: “Hermoso un árbol de dominio, pero no es lo que te pide esto.” “Crear un grupo global de dominio por cada necesidad”: “nada que ver”.</p></div><p>La contradicción técnica de esta pregunta (políticas de contraseña y bloqueo por OU) se explica en el M6. Lo que importa acá: para dar un tratamiento distinto a sectores dentro de un dominio, la respuesta es la OU (p19: se crean para delegar permisos administrativos y aplicar políticas de grupo), no un bosque, un árbol ni un grupo.</p><h4>8. Cómo leer las preguntas</h4><ul><li>“Todo lo que está preguntado acá, salvo excepciones que les pedí que estudien un poquito, es lo que yo me he cansado de decir en las clases.”</li><li>No se avisa cuántas opciones son correctas: “así son los ejercicios”, como en los exámenes de Microsoft y de Cisco, que “no te dice cuántos”. En el primer parcial la mayoría tenía una sola correcta.</li><li>Son casos concretos, no hipótesis abiertas: “la idea en este tipo de evaluaciones es no entrar a divagar, es presentar casos concretos donde uno, bueno, en base a lo que sabe y un poquito más de sentido común decir bueno, va por aquí o va para allá”.</li></ul>"
  },
  {
   "id": "m2-s1",
   "titulo": "Servicio de directorio: qué es y para qué sirve",
   "estrellas": 3,
   "pags": "p3–7",
   "html": "<p>Una red con cientos de usuarios, impresoras y servidores necesita un lugar único donde cada cosa tenga un nombre estable, y donde se decida quién accede a qué. Eso es el servicio de directorio.</p><div class=\"def\"><b>Directorio (concepto OSI)</b><p>El Directorio es una aplicación distribuida definida dentro de la arquitectura de sistemas abiertos (OSI) para dar soporte a la asignación de nombres, almacenamiento, búsqueda, catálogo y gestión de información relacionada con objetos OSI. En particular, un objeto OSI puede ser un usuario humano, un proceso de aplicación, un nodo de red, etc.</p><span class=\"src\">M2 p4</span></div><p>Su misión principal es <b>construir y manipular nombres amigables</b> para referirse a los objetos. Cada objeto tiene un <b>nombre único de Directorio</b>, y se accede a su información usando un <b>nombre distintivo</b> como índice.</p><h4>Características</h4><ul><li>Puede implementarse sobre una <b>base de datos de uso general</b>.</li><li>A nivel de transacciones, el número de <b>consultas (lecturas)</b> siempre será muy superior al de <b>actualizaciones (escrituras)</b>.</li><li><b>Aísla a los usuarios de los cambios de la red</b>: una máquina se identifica con un nombre único y permanente, independiente de su dirección física de red.</li></ul><div class=\"def\"><b>Servicio de Directorio de Microsoft</b><p>Es un conjunto de aplicaciones que almacena y organiza la información sobre los usuarios de una red de ordenadores, sobre recursos de red, y permite a los administradores gestionar el acceso de usuarios a los recursos sobre dicha red. Además, los servicios de directorio actúan como una capa de abstracción entre los usuarios y los recursos compartidos.</p><span class=\"src\">M2 p6</span></div><p>Interactúa con el <b>repositorio de directorio</b>, la base de datos que contiene la información de los objetos. En el modelo distribuido X.500 se usan uno o más espacios de nombre (árbol de objetos). En Windows el repositorio es <code>/windows/ntds.dit</code> (así lo escribe la diapositiva).</p><h4>Ventajas del servicio de directorio de Microsoft (p7)</h4><ul><li><b>Dinámico.</b></li><li><b>Flexible</b>, en dos sentidos: <i>contenido</i> (puede guardar cualquier información que pueda almacenarse en un fichero) y <i>organización</i> (permite localizar la información de distintas maneras, incluso con búsquedas aproximadas).</li><li><b>Seguro.</b></li><li><b>Configurable.</b></li></ul><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>P25-T2 pidió <i>“Mencione 5 ventajas al implementar un Servicio de Directorio en una red corporativa”</i>. La p7 de este módulo da 4. Las del M1 p10 completan: control centralizado de los recursos de la red; administración centralizada o descentralizada según la empresa; almacena en forma segura los objetos dentro de una estructura lógica; optimiza el tráfico de la red. Con las dos listas tenés más de 5.</p></div>"
  },
  {
   "id": "m2-s2",
   "titulo": "Base de datos de propósito general vs directorio",
   "estrellas": 3,
   "pags": "p8–14",
   "html": "<p>Un directorio es una base de datos especializada. La pregunta de examen es por qué no alcanza una base de datos común: la respuesta son estas seis diferencias.</p><div class=\"tbl\"><table><thead><tr><th>Diferencia</th><th>Base de datos de propósito general</th><th>Directorio</th></tr></thead><tbody><tr><td>Relación lecturas / escrituras</td><td>Optimiza lecturas y escrituras por igual.</td><td>Muchísimas más lecturas que escrituras (cuántas veces cambia el nombre de una impresora vs cuántas veces alguien la busca). Optimiza búsquedas y lecturas aunque penalice las actualizaciones.</td></tr><tr><td>Extensibilidad</td><td>El esquema no suele poder modificarse.</td><td>El <i>directory schema</i> (qué información se guarda, qué reglas cumple y cómo se busca) se puede modificar según las necesidades de la organización.</td></tr><tr><td>Distribución de los datos</td><td>Fragmentación <b>vertical</b>: una tabla en un servidor y otra en otro; protocolos complejos para actualizar, por eso casi no se usa.</td><td>Fragmentación <b>horizontal</b>: los datos de una unidad organizativa se guardan en un servidor controlado por esa unidad. Simplifica actualizaciones y permite consultas en paralelo.</td></tr><tr><td>Replicación</td><td>Pocos servidores, copias consistentes, actualizaciones sincronizadas.</td><td>Se acepta una <b>inconsistencia temporal</b>: replicación menos restrictiva. Aumenta la fiabilidad y el rendimiento (réplicas cerca de los usuarios, carga repartida).</td></tr><tr><td>Rendimiento</td><td>Cientos de transacciones por segundo.</td><td>Miles de consultas por segundo: forma parte del núcleo de muchas aplicaciones.</td></tr><tr><td>Estándares</td><td>Variantes de SQL; rara vez interactúan dos bases de distinto fabricante.</td><td>Cumplimiento estricto del estándar: lo usan muchas aplicaciones, permite separar el desarrollo de cliente y servidor y cambiar de proveedor sin cambiar el software de los clientes.</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>MOD 4c: <i>“Explique la diferencia entre una Base de Datos de propósito general y una Base de Datos de servicios de directorio”</i>. Respuesta completa = las 6 filas. Un error típico es decir que el directorio “no puede” implementarse sobre una base de datos general: la p5 dice que sí puede.</p></div>"
  },
  {
   "id": "m2-s3",
   "titulo": "Integración del directorio con otros servicios",
   "estrellas": 1,
   "pags": "p15",
   "html": "<p>El directorio vale porque otros servicios se apoyan en él. La diapositiva enumera cuatro usos:</p><ul><li><b>Servidor de autenticación</b>: proporciona el servicio de contraseña única, y guarda la información para que los servidores decidan si un usuario accede a algo.</li><li><b>Repositorio compartido</b> de información que varios servidores necesitan (configuración, control de accesos).</li><li><b>Protocolo estándar</b> para gestionar toda la información, sin tener que desarrollar uno propio.</li><li><b>Indexar la documentación</b> almacenada en el servidor web.</li></ul>"
  },
  {
   "id": "m2-s4",
   "titulo": "Estructura lógica: los componentes",
   "estrellas": 3,
   "pags": "p16",
   "html": "<p>La estructura lógica responde a cómo se organizan los objetos para administrarlos, sin importar dónde están físicamente los servidores. Es lo más tomado del módulo.</p><p>El diagrama de la p16 muestra estos componentes, de mayor a menor:</p><div class=\"tbl\"><table><thead><tr><th>Componente</th><th>Qué es (según el módulo)</th></tr></thead><tbody><tr><td><b>Bosque</b></td><td>Colección de uno o más árboles de dominio. Límite de seguridad (§7).</td></tr><tr><td><b>Árbol de dominio</b></td><td>Colección de uno o más dominios (p20).</td></tr><tr><td><b>Dominio</b></td><td>Contexto donde se crean las cuentas de computadoras, usuarios y grupos. Límite de replicación (§5).</td></tr><tr><td><b>Unidad Organizacional (OU)</b></td><td>Contenedor para agrupar objetos dentro del dominio (§6).</td></tr><tr><td><b>Objetos</b></td><td>Usuarios, computadoras, impresoras… lo que vive dentro de las OU (dibujados en la p16).</td></tr><tr><td><b>Schema</b></td><td>Define los tipos de objetos y sus atributos para todo el bosque (§8).</td></tr><tr><td><b>Partición</b></td><td>En el diagrama, el triángulo del dominio con sus OU es una partición del directorio.</td></tr><tr><td><b>Sitio</b></td><td>Aparece rotulado en el diagrama lógico; se desarrolla con la estructura física (§9).</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>Los tres múltiple choice de P25 sobre estructura lógica cambian una sola palabra: <i>dominio / árbol / bosque</i>. “El límite de replicación de las OU es el <b>dominio</b>” es verdadera (Tema 1); “…es el <b>bosque</b>” es falsa (Tema 2). “Un árbol permite replicar las OU a través de todos sus dominios” es falsa: el árbol no es un límite de nada en el material.</p></div>"
  },
  {
   "id": "m2-s5",
   "titulo": "Dominio",
   "estrellas": 3,
   "pags": "p18",
   "html": "<p>El dominio resuelve dónde se crean las cuentas y quién las autentica.</p><div class=\"def\"><b>Dominio</b><p>Dominio es el contexto dentro del cual son creadas las cuentas de computadoras, usuarios y grupos.</p><span class=\"src\">M2 p18</span></div><ul><li>El dominio es un <b>límite de replicación</b>.</li><li>Es un <b>centro administrativo</b> para crear y administrar objetos.</li><li><b>Cualquier controlador de dominio puede autenticar cualquier logeo</b> de una cuenta de su dominio.</li><li>AD DS requiere <b>uno o más controladores de dominio</b>.</li><li>Los controladores de dominio mantienen una copia de la base de datos de AD, <b>siempre sincronizada</b>.</li></ul>"
  },
  {
   "id": "m2-s6",
   "titulo": "Unidad Organizacional (OU)",
   "estrellas": 3,
   "pags": "p19",
   "html": "<p>Las OU resuelven cómo repartir la administración dentro de un dominio sin crear dominios nuevos.</p><div class=\"def\"><b>Unidad Organizacional</b><p>Son contenedores que sirven para agrupar objetos dentro del dominio.</p><span class=\"src\">M2 p19</span></div><p>Se crean para dos cosas:</p><ul><li><b>Delegar permisos administrativos</b>.</li><li><b>Aplicar políticas de grupo</b>.</li></ul><p>Consecuencia directa de la definición: una OU vive <b>dentro de un dominio</b>, así que no puede pertenecer a más de uno, y se replica con la partición de su dominio. El dominio, no la OU, es el límite de replicación.</p><div class=\"tbl\"><table><thead><tr><th></th><th>OU</th><th>Dominio</th></tr></thead><tbody><tr><td>Qué es</td><td>Contenedor dentro del dominio</td><td>Contexto donde se crean cuentas</td></tr><tr><td>Para qué se crea</td><td>Delegar administración y aplicar GPO</td><td>Separar replicación, administración y autenticación</td></tr><tr><td>Límite de replicación</td><td>No</td><td>Sí</td></tr><tr><td>Puede contener</td><td>Usuarios, grupos, computadoras, impresoras, otras OU</td><td>OU y todos los objetos</td></tr></tbody></table></div><div class=\"ej\"><b>Ejemplo</b><p>Una empresa con un solo dominio <code>noa.com</code> crea las OU <i>Ventas</i> y <i>Desarrollo</i>: el jefe de Ventas recibe permiso para resetear contraseñas sólo de su OU, y a <i>Desarrollo</i> se le aplica una GPO distinta. Si en cambio la sucursal de Europa tiene que replicar y administrarse por separado, ahí corresponde otro dominio.</p></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>R24-T1 D2: <i>“¿Qué es una OU y qué objetos puede contener? ¿Qué es un dominio y qué objetos puede contener? ¿Puede una OU pertenecer a más de un dominio? Dé un ejemplo de cuándo usar una OU y cuándo un dominio.”</i></p></div>"
  },
  {
   "id": "m2-s7",
   "titulo": "Bosque",
   "estrellas": 3,
   "pags": "p20",
   "html": "<p>El bosque resuelve qué une a varios dominios: comparten esquema, configuración, Catálogo Global y confianza.</p><div class=\"def\"><b>Bosque</b><p>Es una colección de uno o más árboles de dominios. Un árbol de dominio es una colección de uno o más dominios.</p><span class=\"src\">M2 p20</span></div><ul><li>Es un <b>límite de seguridad</b>.</li><li>Es un <b>límite de replicación para las particiones de configuración y schema</b>.</li><li>Es un <b>límite de replicación para el Catálogo Global</b>.</li><li><b>Todos los dominios de un bosque confían entre sí</b>, de forma que se puede implementar un único logon.</li></ul><h4>Qué es límite de qué</h4><div class=\"tbl\"><table><thead><tr><th>Límite de…</th><th>Lo marca</th></tr></thead><tbody><tr><td>Seguridad</td><td>Bosque</td></tr><tr><td>Replicación de schema y configuración</td><td>Bosque</td></tr><tr><td>Replicación del Catálogo Global</td><td>Bosque</td></tr><tr><td>Replicación de los objetos del dominio (y por lo tanto de sus OU)</td><td>Dominio</td></tr><tr><td>Nada (en el material)</td><td>Árbol</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>P25-T1 6b afirma que los dominios de un árbol <b>confían</b> por defecto en los de los otros árboles del bosque: verdadera. P25-T2 6b afirma que <b>no confían</b>: falsa. Mismo enunciado, polaridad invertida. La regla es la de la p20: todos los dominios de un bosque confían entre sí.</p></div>"
  },
  {
   "id": "m2-s8",
   "titulo": "Schema",
   "estrellas": 2,
   "pags": "p21",
   "html": "<p>El schema resuelve qué se puede guardar en el directorio y con qué reglas.</p><div class=\"def\"><b>Schema</b><p>El schema es una estructura de datos dónde se define los tipos de objetos y sus atributos.</p><span class=\"src\">M2 p21</span></div><p>El schema define:</p><ul><li>Los objetos usados para almacenar datos en Active Directory.</li><li>Reglas: qué objetos se pueden crear, qué atributos son <b>obligatorios</b> y cuáles <b>opcionales</b>.</li><li>La estructura y el contenido del mismo.</li></ul><p>Cada vez que se instala una aplicación como Exchange, <b>el schema se extiende automáticamente</b>. Es único por bosque: el bosque es su límite de replicación (§7).</p>"
  },
  {
   "id": "m2-s9",
   "titulo": "Estructura física",
   "estrellas": 3,
   "pags": "p17",
   "html": "<p>La estructura física responde a dónde están los servidores y cómo viaja la replicación por la red. Es independiente de la lógica: un dominio puede estar repartido en varias ciudades.</p><p>Componentes según la diapositiva:</p><ul><li><b>Almacén de datos</b>: la base de datos de AD (<code>ntds.dit</code>).</li><li><b>Controladores de dominio</b> (§10).</li><li><b>Servidor de Catálogo Global</b> (§11).</li><li><b>Controladores de dominio de sólo lectura (RODC)</b>.</li></ul><p>El diagrama muestra grupos de controladores de dominio bien conectados entre sí, unidos a otros grupos por un <b>enlace WAN</b> más lento.</p><div class=\"agregado\"><b>Agregado</b><p>Cada uno de esos grupos es un <b>sitio</b>: un conjunto de subredes IP con buena conectividad. Los sitios se usan para controlar la replicación sobre los enlaces WAN y para que los clientes inicien sesión contra un controlador de dominio cercano. El material sólo los rotula en los diagramas (p16 y p17), y el caso de diseño de 2024 los necesita.</p></div>"
  },
  {
   "id": "m2-s10",
   "titulo": "Controladores de dominio",
   "estrellas": 2,
   "pags": "p22",
   "html": "<p>El controlador de dominio es el servidor que hace existir al dominio: guarda la base y autentica.</p><ul><li>Son servidores que <b>hospedan la base de datos de Active Directory (<code>ntds.dit</code>) y el SYSVOL</b>.</li><li>Los servicios <b>KDC</b> y <b>autenticación Kerberos</b> realizan la autenticación de los objetos.</li><li>Se debe implementar <b>al menos 2 controladores de dominio</b> en un dominio.</li><li>Como opción de seguridad se pueden implementar <b>RODC</b> (la diapositiva está cortada después de “RODC y”).</li></ul>"
  },
  {
   "id": "m2-s11",
   "titulo": "Catálogo Global",
   "estrellas": 3,
   "pags": "p23",
   "html": "<p>El Catálogo Global resuelve cómo encontrar un objeto de cualquier dominio del bosque sin consultar a todos los dominios.</p><div class=\"def\"><b>Catálogo Global</b><p>Es una base de datos distribuida que contiene objetos de todos los dominios del bosque. Mantiene sólo los atributos más usados en las búsquedas.</p><span class=\"src\">M2 p23</span></div><ul><li>Ejemplos de uso: Exchange Server lo usa para encontrar destinatarios de correo; los controladores de dominio, para encontrar la ubicación de un usuario.</li><li>Su límite de replicación es el <b>bosque</b> (p20): se replica a través de todos los dominios de todos los árboles.</li></ul><div class=\"tbl\"><table><thead><tr><th></th><th>Catálogo Global</th><th>Base de datos de un dominio</th></tr></thead><tbody><tr><td>Objetos</td><td>De <b>todos</b> los dominios del bosque</td><td>Sólo los de su dominio</td></tr><tr><td>Atributos</td><td>Sólo los más usados en búsquedas</td><td>Todos</td></tr><tr><td>Límite de replicación</td><td>Bosque</td><td>Dominio</td></tr></tbody></table></div>"
  },
  {
   "id": "m2-s12",
   "titulo": "Inicio de sesión en AD DS",
   "estrellas": 1,
   "pags": "p24 [imagen]",
   "html": "<p>Cómo un usuario que se autentica una sola vez accede después a la estación y a un servidor. La diapositiva lo muestra con DC1, WKS1 (estación de trabajo) y SVR1 (servidor):</p><ol><li>La cuenta de usuario es autenticada en el DC1.</li><li>El DC1 envía un <b>TGT</b> al cliente.</li><li>El cliente usa el TGT para acceder a WKS1.</li><li>El DC1 le da acceso al cliente al WKS1.</li><li>El cliente usa el TGT para acceder al SVR1.</li><li>El DC1 envía los accesos permitidos al SVR1.</li></ol><div class=\"agregado\"><b>Agregado</b><p>TGT significa <i>Ticket Granting Ticket</i>: el ticket que Kerberos le da al usuario después de autenticarse y que presenta para pedir acceso a cada recurso, sin volver a escribir la contraseña.</p></div>"
  },
  {
   "id": "m2-s13",
   "titulo": "Maestros de operaciones (FSMO)",
   "estrellas": 3,
   "pags": "p25 [imagen]",
   "html": "<p>Algunas operaciones no pueden hacerlas dos controladores a la vez (por ejemplo, modificar el schema). Por eso hay roles únicos, asignados a un solo DC: los maestros de operaciones.</p><div class=\"tbl\"><table><thead><tr><th>Ámbito</th><th>Roles</th><th>Cuántos hay</th></tr></thead><tbody><tr><td><b>Por bosque</b></td><td>Schema master · Domain naming master</td><td>1 de cada uno en todo el bosque</td></tr><tr><td><b>Por dominio</b></td><td>PDC emulator · RID master · Infrastructure master</td><td>1 de cada uno en cada dominio</td></tr></tbody></table></div><h4>Regla para contar (derivada de la diapositiva)</h4><p>Roles totales = 2 + 3 × (cantidad de dominios). <b>El árbol no cuenta para nada</b>: no hay roles por árbol.</p><div class=\"tbl\"><table><thead><tr><th>Escenario</th><th>Schema</th><th>Domain naming</th><th>PDC</th><th>RID</th><th>Infrastructure</th><th>Total</th></tr></thead><tbody><tr><td>1 bosque, 1 dominio</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>5</td></tr><tr><td>1 árbol con 2 dominios (padre e hijo)</td><td>1</td><td>1</td><td>2</td><td>2</td><td>2</td><td>8</td></tr><tr><td>2 árboles con 2 dominios cada uno</td><td>1</td><td>1</td><td>4</td><td>4</td><td>4</td><td>14</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>P25 MC7 (los dos temas): <i>“Si en un bosque tengo dos árboles con dos dominios cada uno, voy a contar con dos roles de ‘Domain Name Master’ (uno por árbol)…”</i> es falsa. “Uno por árbol” suena razonable y es el distractor estrella. Y “un árbol con dos dominios: dos roles de RID Master y <b>un</b> PDC Emulator” es falsa porque el PDC también es por dominio.</p></div><h4>Qué hace cada rol</h4><div class=\"agregado\"><b>Agregado</b><p>La diapositiva sólo nombra los roles; el modelo de parcial (MOD 1c) pide la función del Domain Name Master y del PDC Emulator. Funciones según Microsoft:</p></div><div class=\"tbl\"><table><thead><tr><th>Rol</th><th>Función</th></tr></thead><tbody><tr><td><b>Schema master</b></td><td>Es el único DC que puede modificar el schema del bosque (por ejemplo, cuando Exchange lo extiende).</td></tr><tr><td><b>Domain naming master</b></td><td>Controla el agregado y la eliminación de dominios en el bosque, para que no haya dos con el mismo nombre.</td></tr><tr><td><b>PDC emulator</b></td><td>Recibe con prioridad los cambios de contraseña y resuelve los fallos de autenticación por contraseña recién cambiada; es la fuente de hora del dominio; emula al PDC para clientes antiguos.</td></tr><tr><td><b>RID master</b></td><td>Entrega bloques de identificadores relativos (RID) a los DC del dominio, con los que se arma el SID único de cada objeto nuevo.</td></tr><tr><td><b>Infrastructure master</b></td><td>Mantiene actualizadas las referencias a objetos de otros dominios (por ejemplo, miembros de grupos que pertenecen a otro dominio).</td></tr></tbody></table></div>"
  },
  {
   "id": "m2-s14",
   "titulo": "Instalar un controlador de dominio",
   "estrellas": 1,
   "pags": "p26",
   "html": "<p>Pasos con interfaz gráfica:</p><ol><li>Con el utilitario <b>Server Manager</b> se agrega el rol al servidor local, a un servidor remoto o a un grupo de servidores.</li><li>Se configura el rol eligiendo el link <b>“Promote this server to Domain Controler”</b> (así está escrito en la diapositiva).</li><li>En el asistente se provee: el <b>nombre NetBIOS</b> del dominio, la <b>configuración DNS</b>, la <b>elección de Catálogo Global</b> y la <b>clave del modo restauración</b> de la base de datos.</li></ol><p>En el TP2 la diferencia se ve en la práctica: primero se instala el rol (los binarios) y después se promueve el servidor.</p>"
  },
  {
   "id": "m2-s15",
   "titulo": "Instalar un controlador de dominio en Server Core",
   "estrellas": 1,
   "pags": "p27",
   "html": "<p>Sin interfaz gráfica, el rol se instala en dos tiempos: binarios y después promoción.</p><h4>1. Instalar los binarios</h4><p>Con el Server Manager de una instalación completa (administrando el Core remotamente), o sobre el propio Core con PowerShell:</p><pre class=\"cmd\">Install-Windowsfeature –name AD-Domain-Services</pre><h4>2. Completar la instalación del rol, de una de tres formas</h4><ul><li>Desde el Server Manager, lanzando el asistente.</li><li>Con PowerShell, con los argumentos requeridos:<br><code>Install-ADDSDomainController –domainname “ejemplo.com.ar”</code></li><li>Con un archivo de respuestas: se crea con <code>dcpromo /unattend:”D:\\answerfile.txt</code> y luego se ejecuta <code>dpromo /unattend</code> con los parámetros correspondientes.</li></ul><div class=\"agregado\"><b>Agregado</b><p><code>dpromo</code> es un error tipográfico de la diapositiva: el comando es <code>dcpromo</code>, como en la línea anterior. Además la diapositiva usa guiones largos (–) en los parámetros; al tipearlos en la consola van guiones comunes (-).</p></div>"
  },
  {
   "id": "m2-s16",
   "titulo": "Instalación diferida de un DC (Install from Media)",
   "estrellas": 2,
   "pags": "p28–29",
   "html": "<p>Problema: agregar un controlador de dominio en una sucursal con un enlace WAN lento o congestionado, donde replicar toda la base por la red no es viable.</p><div class=\"def\"><b>Cuándo se usa</b><p>Se usa cuando la red no asegura una replicación limpia (por motivos de congestión y/o anchos de bandas escasos, como los enlaces WAN).</p><span class=\"src\">M2 p28</span></div><h4>Paso 1 · En el DC que tiene la base de AD DS completa</h4><p>Se guarda en un archivo una “foto” de la base de datos de Active Directory:</p><pre class=\"cmd\">Ntdsutil\nActivate instance ntds\nIfm\nCreate sysvol full c:\\ifm</pre><h4>Paso 2 · En el servidor que se va a promover</h4><ol><li>Con el Server Manager se instala el rol de controlador de dominio.</li><li>Instalados los binarios, se configura el rol.</li><li>En las opciones del asistente se elige <b>IFM (Install from Media)</b> y se indica el camino donde está guardada la foto de la base de datos.</li></ol><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>MOD 4a: <i>“Pasos para agregar un Domain Controller a un dominio existente, en un sitio con conectividad limitada”</i>. Es exactamente esta sección: la foto con <code>Ntdsutil</code> en el DC de origen, el traslado del archivo, y la opción IFM en el asistente del nuevo DC.</p></div>"
  },
  {
   "id": "m2-s17",
   "titulo": "Actualizar a Windows Server 2012",
   "estrellas": 2,
   "pags": "p30–31",
   "html": "<p>El problema es cómo pasar un dominio con controladores viejos a Windows Server 2012 sin rehacerlo.</p><ul><li>Se puede actualizar desde <b>Windows Server 2003 o Windows Server 2008</b>. El proceso es menos traumático que en versiones anteriores.</li></ul><div class=\"tbl\"><table><thead><tr><th>Opción</th><th>Válida para</th><th>Detalle</th></tr></thead><tbody><tr><td><b>Actualizar sobre un servidor existente</b> 2008 o 2008 R2</td><td>Dominios con Windows Server 2008</td><td>Todos los aplicativos y dll permanecen; no hacen falta pasos adicionales.</td></tr><tr><td><b>Introducir un servidor nuevo</b> con Windows 2012 y promoverlo a DC</td><td>Dominios con Windows Server 2003 y 2008</td><td>Después hay que transferirle los FSMO que tenían los servidores viejos.</td></tr></tbody></table></div><p>En todos los casos se dan de baja los controladores de dominio 2003 y 2008. Si se instaló un servidor nuevo con 2012, hay que <b>transferirle los FSMO</b> que mantenían los servidores viejos.</p><h4>Actualizaciones directas posibles (tabla de la p31)</h4><div class=\"tbl\"><table><thead><tr><th>Desde</th><th>Puede actualizarse a</th></tr></thead><tbody><tr><td>Windows Server 2008</td><td>2008 R2 · 2012</td></tr><tr><td>Windows Server 2008 R2</td><td>2012 · 2012 R2</td></tr><tr><td>Windows Server 2012</td><td>2012 R2 · 2016</td></tr><tr><td>Windows Server 2012 R2</td><td>2016 · 2019</td></tr><tr><td>Windows Server 2016</td><td>2019 · 2022</td></tr><tr><td>Windows Server 2019</td><td>2022</td></tr></tbody></table></div><div class=\"agregado\"><b>Agregado</b><p>MOD 4b pregunta también por Windows 2000, que el material no menciona. Windows Server 2012 no admite controladores de dominio con Windows 2000 en el mismo dominio (el nivel funcional mínimo es 2003): desde 2000 primero hay que pasar a 2003 o 2008 y después aplicar una de las dos opciones de arriba.</p></div>"
  },
  {
   "id": "m2-s18",
   "titulo": "Caso de diseño: AD para una empresa con sedes en varios países",
   "estrellas": 3,
   "pags": "aplicación de p16–30",
   "html": "<p>La recuperación de 2024 dedicó 40 de 100 puntos a esto. No hay una diapositiva del caso: se resuelve aplicando las reglas del módulo. Enunciado: casa central en Nueva York y oficinas en México, Bruselas y Tokio; cada región con dominio propio, mínimo tráfico WAN, tolerancia a fallas por ciudad, inicio de sesión eficiente, perfiles distintos en cada ciudad y en la central.</p><h4>a) Estructura lógica</h4><ul><li><b>Un bosque</b> (un único límite de seguridad, un schema, confianza entre todos los dominios: p20).</li><li>Dominio raíz del bosque en la casa central, por ejemplo <code>empresa.com</code>, y un <b>dominio por región</b> (“cada región se identifica con su dominio propio”): <code>latam.empresa.com</code> (México), <code>europa.empresa.com</code> (Bruselas), <code>asia.empresa.com</code> (Tokio). Es un único árbol de 4 dominios.</li><li>En cada dominio, <b>OU por perfil</b> (Consultores, Gerentes, Ingenieros de Campo; en la central, Gerentes, Administrativos, Supervisores de Región), para delegar y aplicar GPO por perfil (p19).</li></ul><h4>b) Estructura física: cantidad y ubicación de DC</h4><ul><li><b>Al menos 2 DC por dominio, ubicados en su ciudad</b> (p22): tolerancia a fallas local. Total: 8 DC.</li><li>Cada ciudad es un sitio separado por enlaces WAN; la replicación del dominio queda dentro de su región porque el dominio es límite de replicación (p18), lo que minimiza el tráfico WAN.</li><li><b>Un Catálogo Global en cada ciudad</b>: los DC lo usan para encontrar la ubicación de un usuario (p23), así el inicio de sesión no cruza el WAN.</li><li>Si una sucursal tuviera enlace malo para la replicación inicial: instalación con IFM (p28).</li></ul><div class=\"agregado\"><b>Agregado</b><p>Ubicar un GC por sitio para no depender del WAN en el inicio de sesión es la recomendación de diseño de Microsoft; el material sólo dice para qué se usa el GC.</p></div><h4>c) Maestros de operaciones</h4><ul><li><b>Schema master y Domain naming master</b>: uno solo, en un DC del dominio raíz (Nueva York).</li><li><b>PDC emulator, RID master e Infrastructure master</b>: uno de cada uno en cada dominio, en un DC de su ciudad. Total del bosque: 2 + 3 × 4 = <b>14 roles</b>.</li></ul>"
  }
 ],
 "conexiones": "<ul><li><b>M1</b>: la definición y las características del servicio de directorio también están en M1 p8–11; el rol de controlador de dominio es una de las tres “funciones” de M1 p17.</li><li><b>M3</b>: los objetos que viven en las OU (usuarios, grupos, computadoras) y la delegación sobre OU se desarrollan ahí; el ámbito de los grupos (local de dominio, global, universal) depende de dominio y bosque.</li><li><b>M4</b>: el asistente de promoción pide la configuración DNS; DNS ubica controladores de dominio y servidores de Catálogo Global.</li><li><b>M6</b>: las GPO se enlazan a sitios, dominios y OU; las plantillas viven en el SYSVOL de los DC.</li><li><b>TP2</b>: instalar el rol AD DS, promover a DC (Add a new forest), usuarios en ADUC, unir el Core con <code>sconfig.cmd</code>.</li></ul>",
 "fidelidad": {
  "fuentes": "aaso_mod_2_2026.pdf, diapositivas 2–31 completas. Transcriptas desde imagen: p16 (estructura lógica), p17 (estructura física), p24 (inicio de sesión), p25 (maestros de operaciones), p31 (tabla de actualizaciones). Peso de cada tema según los 4 parciales y el modelo. Ampliación para el recuperatorio (dic. 2026): corrección del Primer Parcial (pregunta 7 completa y los distractores de bosque y árbol de la pregunta 8) y consulta general (consultas 1, 3, 4 y 13), volcadas en la sección “Lo que dijo el profe en las consultas” y en las preguntas m2-r01 a m2-r30.",
  "agregado": "Sitios (§9); significado de TGT (§12); funciones de cada rol FSMO (§13); corrección de dpromo/dcpromo y guiones (§15); actualización desde Windows 2000 (§17); recomendación de un GC por sitio (§18). Todo dentro de cajas “Agregado”. En la sección de consultas: la versión técnica de cada contradicción entre lo que dijo el profesor y el material o Microsoft (RID Master, Infrastructure Master, eliminación de confianzas, replicación “por árbol”, “siempre sincronizada”, Catálogo Global único, PDC Emulator, base “relacional”) y la precisión sobre Enterprise Admins, todas en cajas “Agregado”.",
  "huecos": "La p22 está cortada en el original después de “se pueden implementar RODC y”. Ninguna imagen ilegible."
 },
 "auditoria": [
  {
   "tema": "Objetivo: Describir la estructura de AD DS",
   "seccion": "m2-s4",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Describir el propósito de los Controladores de Dominio",
   "seccion": "m2-s10",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Explicar cómo instalar un Controlador de Dominio",
   "seccion": "m2-s14",
   "estado": "cubierto"
  },
  {
   "tema": "p3 Servicios de Directorio (temario)",
   "seccion": "m2-s1",
   "estado": "cubierto"
  },
  {
   "tema": "p4–5 Conceptos de Servicio de Directorio · Características",
   "seccion": "m2-s1",
   "estado": "cubierto"
  },
  {
   "tema": "p6 Servicio de Directorio de Microsoft",
   "seccion": "m2-s1",
   "estado": "cubierto"
  },
  {
   "tema": "p7 Ventajas del Servicio de Directorio de Microsoft",
   "seccion": "m2-s1",
   "estado": "cubierto"
  },
  {
   "tema": "p8 Diferencias BD de propósito general vs directorio",
   "seccion": "m2-s2",
   "estado": "cubierto"
  },
  {
   "tema": "p9 Relación entre lecturas y escrituras",
   "seccion": "m2-s2",
   "estado": "cubierto"
  },
  {
   "tema": "p10 Extensibilidad",
   "seccion": "m2-s2",
   "estado": "cubierto"
  },
  {
   "tema": "p11 Distribución de los datos",
   "seccion": "m2-s2",
   "estado": "cubierto"
  },
  {
   "tema": "p12 Replicación de la información",
   "seccion": "m2-s2",
   "estado": "cubierto"
  },
  {
   "tema": "p13 Rendimiento",
   "seccion": "m2-s2",
   "estado": "cubierto"
  },
  {
   "tema": "p14 Estándares",
   "seccion": "m2-s2",
   "estado": "cubierto"
  },
  {
   "tema": "p15 Integración del Directorio con otros servicios",
   "seccion": "m2-s3",
   "estado": "cubierto"
  },
  {
   "tema": "p16 Estructura Lógica",
   "seccion": "m2-s4",
   "estado": "cubierto"
  },
  {
   "tema": "p17 Estructura Física",
   "seccion": "m2-s9",
   "estado": "cubierto"
  },
  {
   "tema": "p18 Dominio",
   "seccion": "m2-s5",
   "estado": "cubierto"
  },
  {
   "tema": "p19 Unidad Organizacional",
   "seccion": "m2-s6",
   "estado": "cubierto"
  },
  {
   "tema": "p20 Bosque",
   "seccion": "m2-s7",
   "estado": "cubierto"
  },
  {
   "tema": "p21 Schema",
   "seccion": "m2-s8",
   "estado": "cubierto"
  },
  {
   "tema": "p22 Controladores de Dominio",
   "seccion": "m2-s10",
   "estado": "cubierto"
  },
  {
   "tema": "p23 Catálogo Global",
   "seccion": "m2-s11",
   "estado": "cubierto"
  },
  {
   "tema": "p24 Inicio de Sesión en AD DS",
   "seccion": "m2-s12",
   "estado": "cubierto"
  },
  {
   "tema": "p25 Maestros de Operaciones",
   "seccion": "m2-s13",
   "estado": "cubierto"
  },
  {
   "tema": "p26 Instalar un Controlador de Dominio",
   "seccion": "m2-s14",
   "estado": "cubierto"
  },
  {
   "tema": "p27 Instalar un Controlador de Dominio en un Server Core",
   "seccion": "m2-s15",
   "estado": "cubierto"
  },
  {
   "tema": "p28–29 Instalación Diferida de un Controlador de Dominio",
   "seccion": "m2-s16",
   "estado": "cubierto"
  },
  {
   "tema": "p30 Actualizar a Windows Server 2012",
   "seccion": "m2-s17",
   "estado": "cubierto"
  },
  {
   "tema": "p31 Todas las actualizaciones desde 2008 a 2022",
   "seccion": "m2-s17",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: P7 Catálogo Global (componente para buscar usuarios de todos los dominios del bosque)",
   "seccion": "m2-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: P8 políticas por sector (distractores de bosque y árbol; la pregunta es del M6)",
   "seccion": "m2-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: relaciones de confianza entre dominios, árboles y bosque (consulta general 1)",
   "seccion": "m2-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: maestros de operaciones y replicación multimaster (consulta general 3)",
   "seccion": "m2-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: carpeta SYSVOL (consulta general 4)",
   "seccion": "m2-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: Catálogo Global por bosque y buena práctica de ubicación (consulta general 13)",
   "seccion": "m2-sp",
   "estado": "cubierto"
  }
 ],
 "glosario": [
  {
   "termino": "Servicio de directorio",
   "def": "Conjunto de aplicaciones que almacena y organiza la información de usuarios y recursos de una red y permite gestionar su acceso; capa de abstracción entre usuarios y recursos.",
   "seccion": "m2-s1"
  },
  {
   "termino": "Nombre distintivo",
   "def": "Nombre único de Directorio de un objeto, usado como índice para acceder a su información.",
   "seccion": "m2-s1"
  },
  {
   "termino": "ntds.dit",
   "def": "Archivo de la base de datos de Active Directory, hospedado en cada controlador de dominio.",
   "seccion": "m2-s10"
  },
  {
   "termino": "SYSVOL",
   "def": "Carpeta que hospedan los controladores de dominio junto con ntds.dit; ahí viven, entre otras cosas, las plantillas de GPO.",
   "seccion": "m2-s10"
  },
  {
   "termino": "Bosque",
   "def": "Colección de uno o más árboles de dominio. Límite de seguridad y de replicación del schema, la configuración y el Catálogo Global.",
   "seccion": "m2-s7"
  },
  {
   "termino": "Árbol de dominio",
   "def": "Colección de uno o más dominios dentro de un bosque. No es límite de seguridad ni de replicación ni ámbito de ningún rol FSMO.",
   "seccion": "m2-s7"
  },
  {
   "termino": "Dominio",
   "def": "Contexto donde se crean las cuentas de usuarios, computadoras y grupos. Límite de replicación y centro administrativo.",
   "seccion": "m2-s5"
  },
  {
   "termino": "Unidad Organizacional (OU)",
   "def": "Contenedor que agrupa objetos dentro de un dominio, creado para delegar permisos administrativos y aplicar políticas de grupo.",
   "seccion": "m2-s6"
  },
  {
   "termino": "Schema",
   "def": "Estructura de datos que define los tipos de objetos, sus atributos obligatorios y opcionales; se extiende al instalar aplicaciones como Exchange.",
   "seccion": "m2-s8"
  },
  {
   "termino": "Partición",
   "def": "Porción del directorio que se replica junta; el dominio con sus OU es una partición, y el schema y la configuración son particiones del bosque.",
   "seccion": "m2-s4"
  },
  {
   "termino": "Controlador de dominio (DC)",
   "def": "Servidor que hospeda ntds.dit y SYSVOL y autentica con KDC/Kerberos. Mínimo recomendado: 2 por dominio.",
   "seccion": "m2-s10"
  },
  {
   "termino": "RODC",
   "def": "Controlador de dominio de sólo lectura; opción de seguridad dentro de la estructura física.",
   "seccion": "m2-s9"
  },
  {
   "termino": "Catálogo Global (GC)",
   "def": "Base distribuida con objetos de todos los dominios del bosque, pero sólo los atributos más buscados. Se replica en todo el bosque.",
   "seccion": "m2-s11"
  },
  {
   "termino": "TGT",
   "def": "Ticket Granting Ticket: ticket Kerberos que el DC entrega tras autenticar al usuario, con el que accede a estaciones y servidores.",
   "seccion": "m2-s12"
  },
  {
   "termino": "FSMO / Maestros de operaciones",
   "def": "Roles únicos asignados a un solo DC: dos por bosque (Schema, Domain naming) y tres por dominio (PDC emulator, RID, Infrastructure).",
   "seccion": "m2-s13"
  },
  {
   "termino": "Schema master",
   "def": "Rol FSMO por bosque: único DC que puede modificar el schema.",
   "seccion": "m2-s13"
  },
  {
   "termino": "Domain naming master",
   "def": "Rol FSMO por bosque: controla el alta y baja de dominios en el bosque.",
   "seccion": "m2-s13"
  },
  {
   "termino": "PDC emulator",
   "def": "Rol FSMO por dominio: prioridad en cambios de contraseña, fuente de hora del dominio y emulación del PDC para clientes antiguos.",
   "seccion": "m2-s13"
  },
  {
   "termino": "RID master",
   "def": "Rol FSMO por dominio: entrega bloques de RID para formar el SID de los objetos nuevos.",
   "seccion": "m2-s13"
  },
  {
   "termino": "Infrastructure master",
   "def": "Rol FSMO por dominio: mantiene actualizadas las referencias a objetos de otros dominios.",
   "seccion": "m2-s13"
  },
  {
   "termino": "IFM (Install from Media)",
   "def": "Promoción de un DC a partir de una “foto” de la base creada con Ntdsutil, para sitios con enlaces WAN pobres.",
   "seccion": "m2-s16"
  },
  {
   "termino": "Ntdsutil",
   "def": "Utilidad que, con Activate instance ntds → Ifm → Create sysvol full c:\\ifm, genera la foto de la base para IFM.",
   "seccion": "m2-s16"
  },
  {
   "termino": "DSRM / modo restauración",
   "def": "Clave del modo restauración de la base de datos que pide el asistente al promover un DC.",
   "seccion": "m2-s14"
  },
  {
   "termino": "Sitio",
   "def": "Grupo de subredes bien conectadas; separa la replicación que cruza enlaces WAN. (Agregado: el material sólo lo rotula en diagramas.)",
   "seccion": "m2-s9"
  },
  {
   "termino": "Relación de confianza",
   "def": "Vínculo entre dominios que hace posible darle a una cuenta de un dominio permisos sobre recursos de otro. En un bosque se crean automáticamente al instalar cada dominio; la confianza no es el permiso: el permiso se asigna aparte.",
   "seccion": "m2-sp"
  },
  {
   "termino": "Relación de confianza bidireccional",
   "def": "Confianza en los dos sentidos: los usuarios de cada dominio pueden recibir permisos sobre recursos del otro. Así son, por defecto, la del padre con cada hijo y la del dominio raíz con el primer dominio de cada árbol.",
   "seccion": "m2-sp"
  },
  {
   "termino": "Relación de confianza transitiva",
   "def": "Si A confía en B y B confía en C, A confía en C. Por defecto las confianzas del bosque son transitivas, y por eso todos los dominios de un bosque confían entre sí aunque estén en árboles distintos.",
   "seccion": "m2-sp"
  },
  {
   "termino": "Dominio raíz del bosque",
   "def": "El primer dominio que se crea en Active Directory: primer árbol del primer bosque. Su administrador es, por defecto, el único que agrega dominios hijos o árboles, y su primer DC aloja por defecto el Catálogo Global.",
   "seccion": "m2-sp"
  },
  {
   "termino": "Replicación multimaster",
   "def": "Replicación de la base de Active Directory en cualquier sentido entre controladores de dominio. Puede tener delay, que depende de los anchos de banda y de las políticas de replicación.",
   "seccion": "m2-sp"
  },
  {
   "termino": "Servidor de Catálogo Global",
   "def": "Controlador de dominio que aloja una réplica del Catálogo Global. Por defecto lo es el primer DC del dominio raíz; la buena práctica que dio el profesor es tener al menos uno en cada dominio, por el delay de las consultas por WAN.",
   "seccion": "m2-sp"
  },
  {
   "termino": "RID (identificador relativo)",
   "def": "Identificador relativo. Según el profesor, el que un dominio de recursos asigna a un usuario de otro dominio para darle permisos; según Microsoft, la parte del SID que distingue a cada objeto dentro de su dominio (ver la contradicción en la sección de consultas).",
   "seccion": "m2-sp"
  }
 ],
 "quiz": [
  {
   "id": "m2-q01",
   "seccion": "m2-s13",
   "tema": "Maestros de operaciones",
   "pide": "falsas",
   "sobre": "los maestros de operaciones en un bosque con dos árboles de dos dominios cada uno",
   "opciones": [
    {
     "t": "Hay un solo rol de Schema Master en todo el bosque.",
     "v": true
    },
    {
     "t": "Hay dos roles de Domain Naming Master, uno por cada árbol.",
     "v": false
    },
    {
     "t": "Hay cuatro roles de Infrastructure Master, uno por cada dominio.",
     "v": true
    },
    {
     "t": "Hay dos roles de RID Master, uno en el dominio raíz de cada árbol.",
     "v": false
    },
    {
     "t": "Hay cuatro roles de PDC Emulator, uno en cada dominio.",
     "v": true
    }
   ],
   "explicacion": "Los roles por bosque son Schema Master y Domain Naming Master: uno de cada uno en todo el bosque, sin importar cuántos árboles haya. Por eso la afirmación de “un Domain Naming Master por árbol” es falsa: el árbol no es ámbito de ningún rol. PDC Emulator, RID Master e Infrastructure Master son por dominio: con cuatro dominios hay cuatro de cada uno, así que decir que hay dos RID Master (uno por árbol) también es falso."
  },
  {
   "id": "m2-q02",
   "seccion": "m2-s13",
   "tema": "Maestros de operaciones",
   "pide": "verdaderas",
   "sobre": "un bosque con un árbol de dos dominios (padre e hijo)",
   "opciones": [
    {
     "t": "Tiene un rol de Domain Naming Master y un rol de Schema Master.",
     "v": true
    },
    {
     "t": "Tiene dos roles de RID Master y dos de Infrastructure Master.",
     "v": true
    },
    {
     "t": "Tiene dos roles de RID Master pero un solo rol de PDC Emulator.",
     "v": false
    },
    {
     "t": "Tiene dos roles de Schema Master, uno en cada dominio del árbol.",
     "v": false
    },
    {
     "t": "Tiene en total ocho roles de maestros de operaciones.",
     "v": true
    }
   ],
   "explicacion": "Con un árbol de dos dominios: 1 Schema Master y 1 Domain Naming Master (por bosque) más 2 PDC Emulator, 2 RID Master y 2 Infrastructure Master (por dominio): 2 + 3 × 2 = 8 roles. Es falso que haya un solo PDC Emulator, porque el PDC es un rol por dominio igual que el RID. Es falso que haya dos Schema Master: el schema es único para todo el bosque y lo modifica un solo DC."
  },
  {
   "id": "m2-q03",
   "seccion": "m2-s13",
   "tema": "Maestros de operaciones",
   "pide": "verdaderas",
   "sobre": "el ámbito de los maestros de operaciones",
   "opciones": [
    {
     "t": "El Schema Master y el Domain Naming Master son roles por bosque.",
     "v": true
    },
    {
     "t": "El PDC Emulator, el RID Master y el Infrastructure Master son roles por dominio.",
     "v": true
    },
    {
     "t": "El Domain Naming Master es un rol por dominio, como el RID Master.",
     "v": false
    },
    {
     "t": "El Infrastructure Master es un rol por árbol de dominio.",
     "v": false
    },
    {
     "t": "El PDC Emulator es un rol por bosque, único como el Schema Master.",
     "v": false
    }
   ],
   "explicacion": "La diapositiva de maestros de operaciones (p25) separa “Roles por Bosque” (Schema master, Domain naming master) y “Roles por Dominio” (PDC emulator, RID master, Infrastructure master). No existen roles por árbol. Las afirmaciones que ponen al Domain Naming Master como rol por dominio, al Infrastructure Master como rol por árbol o al PDC Emulator como rol por bosque mezclan los dos grupos y son falsas."
  },
  {
   "id": "m2-q04",
   "seccion": "m2-s13",
   "tema": "Maestros de operaciones",
   "pide": "falsas",
   "sobre": "la cantidad de maestros de operaciones",
   "opciones": [
    {
     "t": "Un bosque de un solo dominio tiene cinco roles de maestros de operaciones.",
     "v": true
    },
    {
     "t": "Un bosque de cuatro dominios tiene catorce roles de maestros de operaciones.",
     "v": true
    },
    {
     "t": "Agregar un árbol nuevo de un dominio al bosque suma un Domain Naming Master.",
     "v": false
    },
    {
     "t": "Agregar un dominio hijo suma un PDC Emulator, un RID Master y un Infrastructure Master.",
     "v": true
    },
    {
     "t": "Un bosque de tres dominios tiene tres roles de Schema Master.",
     "v": false
    }
   ],
   "explicacion": "La regla es 2 + 3 × (dominios): un dominio da 5 roles y cuatro dominios dan 14, así que esas dos son verdaderas. Cada dominio nuevo, sea hijo o raíz de un árbol nuevo, suma sus tres roles por dominio y nada más; por eso es falso que un árbol nuevo sume un Domain Naming Master. El Schema Master es uno por bosque, nunca uno por dominio, así que también es falso que haya tres."
  },
  {
   "id": "m2-q05",
   "seccion": "m2-s13",
   "tema": "Maestros de operaciones",
   "pide": "falsas",
   "sobre": "los maestros de operaciones",
   "opciones": [
    {
     "t": "Son roles que se asignan a un solo controlador de dominio dentro de su ámbito.",
     "v": true
    },
    {
     "t": "Cuando se reemplazan DC viejos por uno con Windows Server 2012 hay que transferirle los FSMO.",
     "v": true
    },
    {
     "t": "Todos los controladores de dominio de un dominio tienen el rol de RID Master.",
     "v": false
    },
    {
     "t": "El rol de Schema Master puede estar en varios DC del bosque, uno por cada sitio.",
     "v": false
    }
   ],
   "explicacion": "Los maestros de operaciones (FSMO) son roles únicos: cada uno está en un solo DC dentro de su ámbito, bosque o dominio. Por eso es falso que todos los DC sean RID Master y también es falso que haya un Schema Master por sitio: el sitio es físico y no es ámbito de ningún rol. La diapositiva de actualización (p30) indica que, al introducir un servidor 2012 nuevo, hay que transferirle los FSMO de los servidores viejos."
  },
  {
   "id": "m2-q06",
   "seccion": "m2-s13",
   "tema": "Maestros de operaciones",
   "pide": "verdaderas",
   "sobre": "un bosque con un dominio raíz y tres dominios hijos en un único árbol",
   "opciones": [
    {
     "t": "Tiene un solo Schema Master, ubicado en un DC del bosque.",
     "v": true
    },
    {
     "t": "Tiene cuatro roles de RID Master, uno por cada dominio.",
     "v": true
    },
    {
     "t": "Tiene un rol de Domain Naming Master por cada dominio hijo.",
     "v": false
    },
    {
     "t": "Tiene catorce roles de maestros de operaciones en total.",
     "v": true
    },
    {
     "t": "Tiene un único Infrastructure Master, porque hay un solo árbol.",
     "v": false
    }
   ],
   "explicacion": "Cuatro dominios en un árbol: 1 Schema Master y 1 Domain Naming Master para todo el bosque, más 4 PDC, 4 RID y 4 Infrastructure (uno por dominio). Total 2 + 3 × 4 = 14. Es falso que haya un Domain Naming Master por dominio hijo: es rol por bosque. También es falso que haya un único Infrastructure Master por tener un solo árbol: el Infrastructure es por dominio y el árbol no cuenta."
  },
  {
   "id": "m2-q07",
   "seccion": "m2-s13",
   "tema": "Maestros de operaciones",
   "pide": "verdaderas",
   "sobre": "el Schema Master y el Domain Naming Master",
   "opciones": [
    {
     "t": "Ambos son únicos en el bosque, sin importar la cantidad de árboles.",
     "v": true
    },
    {
     "t": "Ambos se repiten en cada dominio, igual que el PDC Emulator.",
     "v": false
    },
    {
     "t": "En el caso de diseño multisede conviene ubicarlos en el dominio raíz del bosque.",
     "v": true
    },
    {
     "t": "El Domain Naming Master se duplica en cada árbol, y el Schema Master no.",
     "v": false
    }
   ],
   "explicacion": "Schema Master y Domain Naming Master son los dos roles por bosque: uno de cada uno en todo el bosque. Por eso es falso que se repitan por dominio (eso pasa con PDC, RID e Infrastructure) y es falso que el Domain Naming Master se duplique por árbol, que es la trampa típica de la cátedra. En el caso de diseño, al ser roles del bosque, se ubican en un DC del dominio raíz (la casa central)."
  },
  {
   "id": "m2-q08",
   "seccion": "m2-s13",
   "tema": "Maestros de operaciones",
   "pide": "verdaderas",
   "sobre": "los roles PDC Emulator, RID Master e Infrastructure Master",
   "opciones": [
    {
     "t": "Hay uno de cada uno en cada dominio del bosque.",
     "v": true
    },
    {
     "t": "Un bosque con tres dominios tiene tres de cada uno.",
     "v": true
    },
    {
     "t": "Se ubican sólo en el dominio raíz y sirven a todos los dominios.",
     "v": false
    },
    {
     "t": "El PDC Emulator es por dominio, pero el RID Master es por bosque.",
     "v": false
    },
    {
     "t": "Hay uno de cada uno por árbol, sin importar cuántos dominios tenga.",
     "v": false
    }
   ],
   "explicacion": "Los tres son roles por dominio (p25): cada dominio tiene su PDC Emulator, su RID Master y su Infrastructure Master. Con tres dominios hay tres de cada uno. Es falso que vivan sólo en el dominio raíz: esos son los roles por bosque. Es falso que el RID sea por bosque y es falso que sean uno por árbol: el árbol no es ámbito de ningún rol, la clave del distractor de la cátedra."
  },
  {
   "id": "m2-q09",
   "seccion": "m2-s13",
   "tema": "Maestros de operaciones",
   "pide": "falsas",
   "sobre": "un bosque con un árbol de dos dominios",
   "opciones": [
    {
     "t": "Tiene un Domain Naming Master y un Schema Master.",
     "v": true
    },
    {
     "t": "Tiene dos roles de Domain Naming Master y un rol de Schema Master.",
     "v": false
    },
    {
     "t": "Tiene dos roles de RID Master y dos roles de PDC Emulator.",
     "v": true
    },
    {
     "t": "Tiene un rol de RID Master y dos roles de PDC Emulator.",
     "v": false
    },
    {
     "t": "Tiene dos roles de Infrastructure Master.",
     "v": true
    }
   ],
   "explicacion": "En un árbol con dominio padre e hijo hay un solo Domain Naming Master y un solo Schema Master (roles por bosque), y dos de cada rol por dominio: dos PDC Emulator, dos RID Master y dos Infrastructure Master. Es falso que haya dos Domain Naming Master (el ítem 7a de P25-T2 usa exactamente esa mutación) y es falso que haya un solo RID Master, porque el RID es por dominio igual que el PDC."
  },
  {
   "id": "m2-q10",
   "seccion": "m2-s7",
   "tema": "Estructura lógica",
   "pide": "verdaderas",
   "sobre": "la estructura lógica de Active Directory",
   "opciones": [
    {
     "t": "Un árbol es un conjunto de dominios que forma parte de un bosque.",
     "v": true
    },
    {
     "t": "Un bosque está compuesto por uno o más árboles.",
     "v": true
    },
    {
     "t": "Los dominios de un árbol, por defecto, no confían en los dominios de los otros árboles.",
     "v": false
    },
    {
     "t": "El Catálogo Global se replica a través de todos los dominios de todos los árboles del bosque.",
     "v": true
    },
    {
     "t": "El límite de replicación de las Unidades Organizacionales es el bosque.",
     "v": false
    }
   ],
   "explicacion": "Es el ítem 6 de P25-T2. Bosque = uno o más árboles; árbol = uno o más dominios: las dos primeras son verdaderas. La p20 dice que todos los dominios de un bosque confían entre sí, así que la que niega la confianza entre árboles es falsa. El bosque es el límite de replicación del Catálogo Global, que por eso llega a todos los dominios. Las OU se replican con su dominio, no con el bosque: la última es falsa."
  },
  {
   "id": "m2-q11",
   "seccion": "m2-s7",
   "tema": "Estructura lógica",
   "pide": "verdaderas",
   "sobre": "Active Directory",
   "opciones": [
    {
     "t": "Un árbol es un conjunto de dominios que permite replicar las OU a través de todos sus dominios.",
     "v": false
    },
    {
     "t": "Los dominios de un árbol, por defecto, confían en los dominios de los otros árboles del bosque.",
     "v": true
    },
    {
     "t": "Un bosque está compuesto por árboles que por defecto no tienen confianza establecida entre ellos.",
     "v": false
    },
    {
     "t": "El Catálogo Global se replica a través de todos los dominios de todos los árboles de un bosque.",
     "v": true
    },
    {
     "t": "El límite de replicación de las Unidades Organizacionales es el dominio.",
     "v": true
    }
   ],
   "explicacion": "Es el ítem 6 de P25-T1. El árbol no replica OU entre dominios: las OU viven dentro de un dominio y se replican sólo con él, que es su límite de replicación. Todos los dominios de un bosque confían entre sí (p20), así que es verdadera la confianza entre árboles y falsa la afirmación de que no hay confianza. El Catálogo Global tiene como límite de replicación el bosque: llega a todos los dominios de todos los árboles."
  },
  {
   "id": "m2-q12",
   "seccion": "m2-s7",
   "tema": "Bosque",
   "pide": "verdaderas",
   "sobre": "el bosque de Active Directory",
   "opciones": [
    {
     "t": "Es un límite de seguridad.",
     "v": true
    },
    {
     "t": "Es el límite de replicación de las particiones de configuración y schema.",
     "v": true
    },
    {
     "t": "Es el límite de replicación de los objetos de cada dominio.",
     "v": false
    },
    {
     "t": "Todos sus dominios confían entre sí, lo que permite un único logon.",
     "v": true
    },
    {
     "t": "Es un límite de seguridad, pero no de replicación para el Catálogo Global.",
     "v": false
    }
   ],
   "explicacion": "La p20 dice que el bosque es límite de seguridad, límite de replicación para las particiones de configuración y schema, límite de replicación para el Catálogo Global, y que todos sus dominios confían entre sí. La afirmación que lo hace límite de replicación de los objetos de cada dominio es falsa: ese límite es el dominio. La que niega que sea límite del Catálogo Global combina una verdad con una negación falsa."
  },
  {
   "id": "m2-q13",
   "seccion": "m2-s5",
   "tema": "Dominio",
   "pide": "verdaderas",
   "sobre": "el dominio",
   "opciones": [
    {
     "t": "Es el contexto dentro del cual se crean las cuentas de computadoras, usuarios y grupos.",
     "v": true
    },
    {
     "t": "Es un límite de replicación y un centro administrativo para crear y administrar objetos.",
     "v": true
    },
    {
     "t": "Sólo el primer DC instalado puede autenticar los logeos de las cuentas del dominio.",
     "v": false
    },
    {
     "t": "Puede funcionar sin controladores de dominio si se usa el Catálogo Global.",
     "v": false
    },
    {
     "t": "Sus controladores mantienen una copia de la base de AD siempre sincronizada.",
     "v": true
    }
   ],
   "explicacion": "La p18 define el dominio como contexto donde se crean cuentas de computadoras, usuarios y grupos; es límite de replicación y centro administrativo, y sus DC mantienen copias sincronizadas de la base. Es falso que sólo el primer DC autentique: cualquier DC puede autenticar cualquier logeo de una cuenta de su dominio. Es falso que funcione sin DC: AD DS requiere uno o más controladores de dominio."
  },
  {
   "id": "m2-q14",
   "seccion": "m2-s6",
   "tema": "Unidad Organizacional",
   "pide": "verdaderas",
   "sobre": "las Unidades Organizacionales",
   "opciones": [
    {
     "t": "Son contenedores que sirven para agrupar objetos dentro del dominio.",
     "v": true
    },
    {
     "t": "Se crean para delegar permisos administrativos.",
     "v": true
    },
    {
     "t": "Se crean para aplicar políticas de grupo.",
     "v": true
    },
    {
     "t": "Pueden pertenecer a más de un dominio si están en el mismo árbol.",
     "v": false
    },
    {
     "t": "Son el límite de replicación de los objetos que contienen.",
     "v": false
    }
   ],
   "explicacion": "La p19 define las OU como contenedores que agrupan objetos dentro del dominio y que se crean para delegar permisos administrativos y aplicar políticas de grupo. Como viven dentro de un dominio, no pueden pertenecer a dos dominios aunque estén en el mismo árbol. Tampoco son límite de replicación: se replican con la partición de su dominio, y el dominio es el límite de replicación."
  },
  {
   "id": "m2-q15",
   "seccion": "m2-s6",
   "tema": "Unidad Organizacional",
   "pide": "falsas",
   "sobre": "las OU y los dominios",
   "opciones": [
    {
     "t": "Una OU puede contener usuarios, grupos, computadoras y otras OU.",
     "v": true
    },
    {
     "t": "Una OU puede pertenecer a más de un dominio del mismo bosque.",
     "v": false
    },
    {
     "t": "Para delegar el reseteo de contraseñas de un sector conviene crear una OU, no un dominio.",
     "v": true
    },
    {
     "t": "Un dominio es límite de replicación y una OU también lo es.",
     "v": false
    },
    {
     "t": "El dominio es el contexto donde se crean las cuentas; la OU las agrupa dentro de él.",
     "v": true
    }
   ],
   "explicacion": "Una OU es un contenedor dentro de un dominio: agrupa usuarios, grupos, computadoras u otras OU, y por eso no puede pertenecer a más de un dominio. Se crea para delegar administración y aplicar GPO, así que para delegar el reseteo de contraseñas de un sector alcanza con una OU. La afirmación que pone a la OU como límite de replicación es falsa: lo es sólo el dominio, en la primera mitad, que es la parte verdadera."
  },
  {
   "id": "m2-q16",
   "seccion": "m2-s4",
   "tema": "Estructura lógica",
   "pide": "verdaderas",
   "sobre": "los componentes de la estructura lógica",
   "opciones": [
    {
     "t": "El bosque, el árbol de dominio, el dominio y la unidad organizacional son componentes lógicos.",
     "v": true
    },
    {
     "t": "El schema forma parte de la estructura lógica y es común a todo el bosque.",
     "v": true
    },
    {
     "t": "El servidor de Catálogo Global y el RODC son componentes de la estructura lógica.",
     "v": false
    },
    {
     "t": "La estructura lógica cambia cuando se mueve un controlador de dominio de ciudad.",
     "v": false
    }
   ],
   "explicacion": "El diagrama de la p16 (estructura lógica) muestra bosque, árbol de dominio, dominio, partición, OU, objetos y schema. El servidor de Catálogo Global, los controladores de dominio y los RODC son componentes de la estructura física (p17), así que esa afirmación es falsa. Mover un DC de ciudad cambia la estructura física, no la lógica: las dos son independientes."
  },
  {
   "id": "m2-q17",
   "seccion": "m2-s9",
   "tema": "Estructura física",
   "pide": "verdaderas",
   "sobre": "la estructura física de Active Directory",
   "opciones": [
    {
     "t": "Incluye el almacén de datos y los controladores de dominio.",
     "v": true
    },
    {
     "t": "Incluye los servidores de Catálogo Global y los controladores de sólo lectura (RODC).",
     "v": true
    },
    {
     "t": "Incluye las unidades organizacionales y el schema.",
     "v": false
    },
    {
     "t": "Refleja cómo se ubican los servidores y cómo se conectan por enlaces WAN.",
     "v": true
    },
    {
     "t": "Coincide siempre con la estructura lógica: un dominio por cada sitio.",
     "v": false
    }
   ],
   "explicacion": "La p17 lista como estructura física el almacén de datos, los controladores de dominio, el servidor de Catálogo Global y los RODC, y dibuja grupos de DC unidos por un enlace WAN. Las OU y el schema son de la estructura lógica (p16), así que esa opción es falsa. Lógica y física son independientes: un dominio puede tener DC en varios sitios y un sitio puede tener DC de varios dominios."
  },
  {
   "id": "m2-q18",
   "seccion": "m2-s7",
   "tema": "Confianza",
   "pide": "falsas",
   "sobre": "las relaciones de confianza en un bosque",
   "opciones": [
    {
     "t": "Todos los dominios de un bosque confían entre sí.",
     "v": true
    },
    {
     "t": "La confianza entre los dominios del bosque permite un único logon.",
     "v": true
    },
    {
     "t": "Los dominios de distintos árboles del mismo bosque no confían entre sí por defecto.",
     "v": false
    },
    {
     "t": "La confianza existe entre dominios de un mismo árbol, pero no entre árboles.",
     "v": false
    }
   ],
   "explicacion": "La p20 es explícita: todos los dominios de un bosque confían entre sí, de forma que se puede implementar un único logon. Por eso son falsas las dos afirmaciones que restringen la confianza: la que dice que los árboles no confían entre sí por defecto (es la mutación del ítem 6b de P25-T2) y la que acepta la confianza dentro del árbol pero la niega entre árboles."
  },
  {
   "id": "m2-q19",
   "seccion": "m2-s4",
   "tema": "Estructura lógica",
   "pide": "falsas",
   "sobre": "el árbol de dominio",
   "opciones": [
    {
     "t": "Es una colección de uno o más dominios.",
     "v": true
    },
    {
     "t": "Un bosque puede estar formado por un solo árbol.",
     "v": true
    },
    {
     "t": "Es el límite de replicación del Catálogo Global.",
     "v": false
    },
    {
     "t": "Tiene su propio Domain Naming Master, independiente de los otros árboles.",
     "v": false
    },
    {
     "t": "Es el límite de seguridad de Active Directory.",
     "v": false
    }
   ],
   "explicacion": "Según la p20, el árbol es una colección de uno o más dominios, y un bosque es uno o más árboles, así que puede haber un solo árbol. El material no le asigna al árbol ningún límite ni ningún rol: el límite de replicación del Catálogo Global y el límite de seguridad son del bosque, y el Domain Naming Master es único para todo el bosque. Las tres que le atribuyen algo de eso al árbol son falsas."
  },
  {
   "id": "m2-q20",
   "seccion": "m2-s7",
   "tema": "Límites",
   "pide": "verdaderas",
   "sobre": "los límites de replicación en Active Directory",
   "opciones": [
    {
     "t": "El dominio es límite de replicación de sus objetos, incluidas sus OU.",
     "v": true
    },
    {
     "t": "El bosque es límite de replicación del schema y de la configuración.",
     "v": true
    },
    {
     "t": "El bosque es límite de replicación del Catálogo Global.",
     "v": true
    },
    {
     "t": "La OU es límite de replicación de los usuarios que contiene.",
     "v": false
    },
    {
     "t": "El árbol es límite de replicación de las OU de todos los dominios que lo forman.",
     "v": false
    }
   ],
   "explicacion": "El dominio es límite de replicación (p18), así que sus OU se replican con él. El bosque es límite de replicación de las particiones de configuración y schema y del Catálogo Global (p20). La OU no es límite de nada: es un contenedor dentro del dominio. El árbol tampoco es límite de replicación; la afirmación de que replica las OU de sus dominios es la mutación del ítem 6a de P25-T1."
  },
  {
   "id": "m2-q21",
   "seccion": "m2-s11",
   "tema": "Catálogo Global",
   "pide": "verdaderas",
   "sobre": "el Catálogo Global",
   "opciones": [
    {
     "t": "Contiene objetos de todos los dominios del bosque.",
     "v": true
    },
    {
     "t": "Mantiene sólo los atributos más usados en las búsquedas.",
     "v": true
    },
    {
     "t": "Contiene todos los atributos de los objetos de todos los dominios.",
     "v": false
    },
    {
     "t": "Lo usan los DC para encontrar la ubicación de un usuario.",
     "v": true
    },
    {
     "t": "Se replica sólo dentro del dominio en el que fue creado.",
     "v": false
    }
   ],
   "explicacion": "La p23 define el Catálogo Global como una base de datos distribuida con objetos de todos los dominios del bosque, que mantiene sólo los atributos más usados en búsquedas; lo usan Exchange para encontrar destinatarios y los DC para ubicar usuarios. Es falso que guarde todos los atributos (eso lo hace cada dominio con sus propios objetos) y es falso que se replique sólo en su dominio: su límite de replicación es el bosque."
  },
  {
   "id": "m2-q22",
   "seccion": "m2-s11",
   "tema": "Catálogo Global",
   "pide": "falsas",
   "sobre": "el Catálogo Global",
   "opciones": [
    {
     "t": "Exchange Server lo usa para encontrar destinatarios de correo.",
     "v": true
    },
    {
     "t": "Su límite de replicación es el bosque.",
     "v": true
    },
    {
     "t": "Es lo mismo que el schema: define los tipos de objetos del bosque.",
     "v": false
    },
    {
     "t": "Guarda sólo los objetos del dominio raíz del bosque.",
     "v": false
    },
    {
     "t": "Contiene objetos de todos los dominios, pero no todos sus atributos.",
     "v": true
    }
   ],
   "explicacion": "El Catálogo Global contiene objetos de todos los dominios con los atributos más usados en búsquedas (p23), y su límite de replicación es el bosque (p20); Exchange lo usa para encontrar destinatarios. Es falso confundirlo con el schema: el schema define los tipos de objetos y atributos (p21), mientras que el GC guarda objetos. Es falso que guarde sólo el dominio raíz: incluye objetos de todos los dominios."
  },
  {
   "id": "m2-q23",
   "seccion": "m2-s10",
   "tema": "Controladores de dominio",
   "pide": "verdaderas",
   "sobre": "los controladores de dominio",
   "opciones": [
    {
     "t": "Hospedan la base de datos de Active Directory (ntds.dit) y el SYSVOL.",
     "v": true
    },
    {
     "t": "Los servicios KDC y autenticación Kerberos realizan la autenticación de los objetos.",
     "v": true
    },
    {
     "t": "Se debe implementar al menos 2 controladores de dominio en un dominio.",
     "v": true
    },
    {
     "t": "Hospedan ntds.dit, pero el SYSVOL vive sólo en el servidor de archivos.",
     "v": false
    },
    {
     "t": "Alcanza con un solo controlador por bosque si hay Catálogo Global.",
     "v": false
    }
   ],
   "explicacion": "La p22 dice que los DC hospedan ntds.dit y el SYSVOL, que KDC y Kerberos autentican los objetos y que hay que implementar al menos 2 DC por dominio. La afirmación que manda el SYSVOL a un servidor de archivos usa la mitad verdadera (ntds.dit) para colar una falsa. La de un solo DC por bosque contradice el mínimo de dos por dominio: el Catálogo Global no reemplaza a los controladores."
  },
  {
   "id": "m2-q24",
   "seccion": "m2-s10",
   "tema": "Controladores de dominio",
   "pide": "falsas",
   "sobre": "los controladores de dominio y el almacén de datos",
   "opciones": [
    {
     "t": "La base de datos de Active Directory se llama ntds.dit.",
     "v": true
    },
    {
     "t": "Un RODC es un controlador de dominio de sólo lectura, opción de seguridad.",
     "v": true
    },
    {
     "t": "Cada DC guarda una parte distinta de los objetos de su dominio, sin repetirlos.",
     "v": false
    },
    {
     "t": "Un dominio puede funcionar con un solo DC, y es lo que se recomienda.",
     "v": false
    }
   ],
   "explicacion": "La base de AD es ntds.dit (p6 y p22) y el RODC es un controlador de sólo lectura que aparece como opción de seguridad (p17, p22). Es falso que cada DC guarde una parte distinta: la p18 dice que los DC mantienen una copia de la base de datos de AD siempre sincronizada. Es falso que se recomiende un solo DC: la p22 dice que se debe implementar al menos 2 por dominio."
  },
  {
   "id": "m2-q25",
   "seccion": "m2-s12",
   "tema": "Inicio de sesión",
   "pide": "verdaderas",
   "sobre": "el inicio de sesión en AD DS",
   "opciones": [
    {
     "t": "La cuenta de usuario es autenticada en el controlador de dominio.",
     "v": true
    },
    {
     "t": "El DC envía un TGT al cliente, que lo usa para acceder a la estación y al servidor.",
     "v": true
    },
    {
     "t": "El DC envía al servidor los accesos permitidos al cliente.",
     "v": true
    },
    {
     "t": "El cliente envía su contraseña a cada servidor al que accede.",
     "v": false
    },
    {
     "t": "El servidor de archivos emite el TGT después de autenticar al usuario.",
     "v": false
    }
   ],
   "explicacion": "La p24 describe seis pasos: la cuenta se autentica en DC1, DC1 envía un TGT al cliente, el cliente usa el TGT para acceder a WKS1 y a SVR1, y DC1 da el acceso y envía los accesos permitidos al SVR1. Es falso que el cliente mande la contraseña a cada servidor: para eso está el TGT. Es falso que el TGT lo emita el servidor de archivos: lo emite el controlador de dominio."
  },
  {
   "id": "m2-q26",
   "seccion": "m2-s8",
   "tema": "Schema",
   "pide": "verdaderas",
   "sobre": "el schema de Active Directory",
   "opciones": [
    {
     "t": "Es una estructura de datos donde se definen los tipos de objetos y sus atributos.",
     "v": true
    },
    {
     "t": "Define qué atributos son obligatorios y cuáles opcionales.",
     "v": true
    },
    {
     "t": "Se extiende automáticamente al instalar aplicaciones como Exchange.",
     "v": true
    },
    {
     "t": "Hay un schema distinto por cada dominio, y cada uno define sus propios tipos de objetos.",
     "v": false
    },
    {
     "t": "No puede modificarse una vez instalado el primer DC.",
     "v": false
    }
   ],
   "explicacion": "La p21 define el schema como la estructura de datos donde se definen los tipos de objetos y sus atributos, con reglas sobre atributos obligatorios y opcionales, y dice que se extiende automáticamente al instalar aplicaciones como Exchange. Es falso que haya uno por dominio: el bosque es su límite de replicación (p20), así que es uno solo. Es falso que no pueda modificarse: la extensibilidad del esquema es justamente la ventaja frente a una base común."
  },
  {
   "id": "m2-q27",
   "seccion": "m2-s8",
   "tema": "Schema",
   "pide": "falsas",
   "sobre": "el schema y la extensibilidad",
   "opciones": [
    {
     "t": "La posibilidad de modificar el schema es una ventaja del directorio frente a una BD tradicional.",
     "v": true
    },
    {
     "t": "El schema es común a todo el bosque.",
     "v": true
    },
    {
     "t": "El schema guarda los objetos de todos los dominios con sus atributos más buscados.",
     "v": false
    },
    {
     "t": "Instalar Exchange extiende el schema, pero sólo en el dominio donde se instala.",
     "v": false
    }
   ],
   "explicacion": "La extensibilidad (p10) es la ventaja de poder modificar el directory schema según las necesidades de la organización, y el schema es único en el bosque, su límite de replicación. Es falso que guarde objetos con sus atributos más buscados: eso describe al Catálogo Global (p23). Es falso que la extensión de Exchange quede en un dominio: el schema es uno solo y la extensión alcanza a todo el bosque."
  },
  {
   "id": "m2-q28",
   "seccion": "m2-s1",
   "tema": "Servicio de directorio",
   "pide": "verdaderas",
   "sobre": "el servicio de directorio",
   "opciones": [
    {
     "t": "Su misión principal es construir y manipular nombres amigables para referirse a los objetos.",
     "v": true
    },
    {
     "t": "Cada objeto tiene un nombre único de Directorio y se accede a él por un nombre distintivo.",
     "v": true
    },
    {
     "t": "Aísla a los usuarios de los cambios de red con nombres independientes de la dirección física.",
     "v": true
    },
    {
     "t": "No puede implementarse sobre una base de datos de uso general.",
     "v": false
    },
    {
     "t": "Tiene muchas más escrituras que lecturas, porque los datos cambian todo el tiempo.",
     "v": false
    }
   ],
   "explicacion": "Las p4 y p5 dicen que la misión del directorio es construir y manipular nombres amigables, que cada objeto tiene un nombre único y se accede con un nombre distintivo como índice, y que aísla a los usuarios de los cambios de la red. La p5 también dice que sí puede implementarse sobre una base de datos de uso general, y que las consultas (lecturas) son muy superiores a las actualizaciones, no al revés."
  },
  {
   "id": "m2-q29",
   "seccion": "m2-s2",
   "tema": "BD vs directorio",
   "pide": "verdaderas",
   "sobre": "las diferencias entre una base de datos de propósito general y un directorio",
   "opciones": [
    {
     "t": "El directorio concentra la optimización en búsquedas y lecturas, aunque penalice las actualizaciones.",
     "v": true
    },
    {
     "t": "El directorio usa fragmentación horizontal: los datos de una unidad organizativa en un servidor de esa unidad.",
     "v": true
    },
    {
     "t": "En el directorio se acepta una inconsistencia temporal entre réplicas.",
     "v": true
    },
    {
     "t": "El directorio usa fragmentación vertical: una tabla en un servidor y otra en otro.",
     "v": false
    },
    {
     "t": "La base de datos general exige cumplir el estándar más estrictamente que el directorio.",
     "v": false
    }
   ],
   "explicacion": "Según las p9 a p14: el directorio optimiza lecturas aunque penalice escrituras; distribuye con fragmentación horizontal (datos de una unidad organizativa en su propio servidor) mientras que la base general usa la vertical (una tabla por servidor), así que esa opción invierte los términos; acepta inconsistencias temporales entre réplicas; y es el directorio, accedido por muchas aplicaciones, el que necesita cumplir estrictamente el estándar."
  },
  {
   "id": "m2-q30",
   "seccion": "m2-s2",
   "tema": "BD vs directorio",
   "pide": "falsas",
   "sobre": "la comparación entre base de datos de propósito general y directorio",
   "opciones": [
    {
     "t": "Se espera que un servidor de base de datos haga cientos de transacciones por segundo.",
     "v": true
    },
    {
     "t": "Se espera que un directorio responda del orden de miles de consultas por segundo.",
     "v": true
    },
    {
     "t": "La base de datos general replica en muchos servidores aceptando inconsistencias temporales.",
     "v": false
    },
    {
     "t": "El directorio no permite modificar su esquema; la base de datos general sí.",
     "v": false
    },
    {
     "t": "Cumplir el estándar permite al administrador cambiar de proveedor sin cambiar los clientes.",
     "v": true
    }
   ],
   "explicacion": "Las p13 y p14 dan cientos de transacciones por segundo para la base general y miles de consultas para el directorio, y explican que cumplir el estándar permite cambiar de proveedor sin cambiar el software de los clientes. Es falso que la base general replique en muchos servidores con inconsistencia: replica en pocos y de forma sincronizada. Es falso lo de la extensibilidad: el que puede modificar su esquema es el directorio."
  },
  {
   "id": "m2-q31",
   "seccion": "m2-s2",
   "tema": "BD vs directorio",
   "pide": "verdaderas",
   "sobre": "la replicación en un directorio",
   "opciones": [
    {
     "t": "Aumenta la fiabilidad: ante una catástrofe se usa el servidor replicado.",
     "v": true
    },
    {
     "t": "Mejora el rendimiento al ubicar réplicas en redes cercanas a los usuarios.",
     "v": true
    },
    {
     "t": "Exige que todas las copias estén siempre sincronizadas, como en una base general.",
     "v": false
    },
    {
     "t": "Se vuelve crítica cuando varias aplicaciones usan el directorio para autenticación y control de accesos.",
     "v": true
    }
   ],
   "explicacion": "La p12 dice que en los directorios es aceptable una inconsistencia temporal, con un protocolo de replicación menos restrictivo, y que la replicación aumenta la fiabilidad (servidor replicado ante catástrofe) y el rendimiento (réplicas cerca de los usuarios). La fiabilidad se vuelve crítica cuando varias aplicaciones usan el directorio para autenticación y control de accesos. La exigencia de copias siempre sincronizadas corresponde a la base general."
  },
  {
   "id": "m2-q32",
   "seccion": "m2-s3",
   "tema": "Integración",
   "pide": "verdaderas",
   "sobre": "la integración del directorio con otros servicios",
   "opciones": [
    {
     "t": "Puede actuar como servidor de autenticación, con servicio de contraseña única.",
     "v": true
    },
    {
     "t": "Puede ser repositorio de información que varios servidores deben compartir.",
     "v": true
    },
    {
     "t": "Pone a disposición un protocolo estándar para gestionar su información.",
     "v": true
    },
    {
     "t": "Reemplaza a DNS como sistema de resolución de nombres de hosts dentro del dominio.",
     "v": false
    },
    {
     "t": "Sólo puede integrarse con aplicaciones del mismo fabricante.",
     "v": false
    }
   ],
   "explicacion": "La p15 enumera que el directorio puede ser servidor de autenticación (contraseña única), repositorio de información compartida entre servidores (configuración, control de accesos), protocolo estándar para gestionar la información e índice de la documentación del servidor web. No reemplaza a DNS: DNS sigue resolviendo nombres y además ubica a los DC (M4). Y por cumplir el estándar se integra con cualquier fabricante."
  },
  {
   "id": "m2-q33",
   "seccion": "m2-s14",
   "tema": "Instalar un DC",
   "pide": "verdaderas",
   "sobre": "la instalación de un controlador de dominio con Server Manager",
   "opciones": [
    {
     "t": "Se agrega el rol al servidor local, a uno remoto o a un grupo de servidores.",
     "v": true
    },
    {
     "t": "Después se configura el rol con el link para promover el servidor a controlador de dominio.",
     "v": true
    },
    {
     "t": "El asistente pide el nombre NetBIOS, la configuración DNS, el Catálogo Global y la clave de restauración.",
     "v": true
    },
    {
     "t": "Instalar el rol ya convierte al servidor en controlador de dominio, sin otro paso.",
     "v": false
    }
   ],
   "explicacion": "La p26 describe tres pasos: agregar el rol con Server Manager (local, remoto o a un grupo), configurarlo con el link “Promote this server to Domain Controler” y completar el asistente con nombre NetBIOS, DNS, Catálogo Global y clave del modo restauración. Instalar el rol sólo deja los binarios: hace falta la promoción, que es la diferencia que pide explicar el TP2."
  },
  {
   "id": "m2-q34",
   "seccion": "m2-s15",
   "tema": "DC en Server Core",
   "pide": "verdaderas",
   "sobre": "la instalación de un DC en Server Core",
   "opciones": [
    {
     "t": "Los binarios pueden instalarse con Install-Windowsfeature –name AD-Domain-Services.",
     "v": true
    },
    {
     "t": "La promoción puede hacerse con Install-ADDSDomainController y los argumentos requeridos.",
     "v": true
    },
    {
     "t": "Puede usarse un archivo de respuestas con dcpromo /unattend.",
     "v": true
    },
    {
     "t": "En Server Core sólo puede promoverse con el asistente gráfico local.",
     "v": false
    },
    {
     "t": "Los binarios se instalan con Install-ADDSDomainController y la promoción con Install-Windowsfeature.",
     "v": false
    }
   ],
   "explicacion": "La p27 indica que los binarios se instalan desde el Server Manager de una instalación completa o con Install-Windowsfeature –name AD-Domain-Services, y que la promoción se completa con el asistente lanzado desde el Server Manager, con Install-ADDSDomainController o con dcpromo /unattend y un archivo de respuestas. Es falso que sólo haya asistente local. La última invierte los dos comandos: Install-Windowsfeature instala los binarios y el otro promueve."
  },
  {
   "id": "m2-q35",
   "seccion": "m2-s16",
   "tema": "IFM",
   "pide": "verdaderas",
   "sobre": "la instalación diferida de un controlador de dominio (IFM)",
   "opciones": [
    {
     "t": "Se usa cuando la red no asegura una replicación limpia, como en enlaces WAN.",
     "v": true
    },
    {
     "t": "En el DC con la base completa se genera una “foto” con Ntdsutil.",
     "v": true
    },
    {
     "t": "En el nuevo servidor se elige la opción Install from Media e indica el camino de la foto.",
     "v": true
    },
    {
     "t": "La foto se genera en el servidor nuevo a promover y después se copia al DC que ya existe.",
     "v": false
    },
    {
     "t": "Se usa para actualizar un DC de Windows Server 2008 a 2012.",
     "v": false
    }
   ],
   "explicacion": "Las p28–29 dicen que IFM se usa cuando la red no asegura una replicación limpia (congestión, anchos de banda escasos, enlaces WAN). La foto se genera en el DC que tiene la base completa con Ntdsutil, Activate instance ntds, Ifm y Create sysvol full c:\\ifm, y en el servidor a promover se elige IFM en el asistente. El sentido inverso es falso, y IFM no es un método de actualización de versión."
  },
  {
   "id": "m2-q36",
   "seccion": "m2-s16",
   "tema": "IFM",
   "pide": "falsas",
   "sobre": "los pasos de IFM con Ntdsutil",
   "opciones": [
    {
     "t": "La secuencia es Ntdsutil, Activate instance ntds, Ifm y Create sysvol full c:\\ifm.",
     "v": true
    },
    {
     "t": "Los comandos se ejecutan en el DC que tiene la base de datos de AD DS completa.",
     "v": true
    },
    {
     "t": "Los comandos se ejecutan en el servidor nuevo, antes de instalar el rol.",
     "v": false
    },
    {
     "t": "En el servidor nuevo primero se instala el rol y después, al configurarlo, se elige IFM.",
     "v": true
    },
    {
     "t": "Con IFM el servidor nuevo no necesita instalar el rol de controlador de dominio.",
     "v": false
    }
   ],
   "explicacion": "La p28 indica que Ntdsutil, Activate instance ntds, Ifm y Create sysvol full c:\\ifm se ejecutan en el DC con la base completa, para guardar la foto. La p29 dice que en el servidor a promover se instala el rol con Server Manager y, una vez instalados los binarios, se configura eligiendo IFM. Es falso que los comandos se ejecuten en el servidor nuevo, y es falso que IFM evite instalar el rol."
  },
  {
   "id": "m2-q37",
   "seccion": "m2-s17",
   "tema": "Actualización",
   "pide": "verdaderas",
   "sobre": "la actualización de controladores de dominio a Windows Server 2012",
   "opciones": [
    {
     "t": "Se puede actualizar desde Windows Server 2003 o Windows Server 2008.",
     "v": true
    },
    {
     "t": "Actualizar sobre un servidor existente vale para 2008 y 2008 R2, y conserva aplicativos y dll.",
     "v": true
    },
    {
     "t": "Si se introduce un servidor 2012 nuevo, hay que transferirle los FSMO de los servidores viejos.",
     "v": true
    },
    {
     "t": "Un servidor con 2003 puede actualizarse sobre sí mismo directamente a 2012.",
     "v": false
    },
    {
     "t": "Al terminar conviene dejar los DC viejos activos como respaldo de los FSMO.",
     "v": false
    }
   ],
   "explicacion": "La p30 permite actualizar desde 2003 o 2008 por dos caminos: sobre un servidor existente 2008 o 2008 R2 (conserva aplicativos y dll) o introduciendo un servidor 2012 nuevo y promoviéndolo, único camino válido para dominios con 2003. En todos los casos se dan de baja los DC 2003 y 2008 y se transfieren los FSMO al servidor nuevo, así que dejarlos activos como respaldo de los FSMO es falso."
  },
  {
   "id": "m2-q38",
   "seccion": "m2-s17",
   "tema": "Actualización",
   "pide": "falsas",
   "sobre": "las actualizaciones directas de Windows Server (tabla p31)",
   "opciones": [
    {
     "t": "Windows Server 2012 R2 puede actualizarse directamente a 2016 o 2019.",
     "v": true
    },
    {
     "t": "Windows Server 2008 puede actualizarse directamente a 2016.",
     "v": false
    },
    {
     "t": "Windows Server 2016 puede actualizarse directamente a 2019 o 2022.",
     "v": true
    },
    {
     "t": "Windows Server 2019 puede actualizarse directamente a 2022.",
     "v": true
    },
    {
     "t": "Windows Server 2008 R2 puede actualizarse directamente a 2019.",
     "v": false
    }
   ],
   "explicacion": "La tabla de la p31 permite saltar a lo sumo dos versiones: 2008 a 2008 R2 o 2012; 2008 R2 a 2012 o 2012 R2; 2012 a 2012 R2 o 2016; 2012 R2 a 2016 o 2019; 2016 a 2019 o 2022; 2019 a 2022. Por eso son falsas la actualización directa de 2008 a 2016 y la de 2008 R2 a 2019: en la tabla esas celdas tienen un guion."
  },
  {
   "id": "m2-q39",
   "seccion": "m2-s13",
   "tema": "Maestros de operaciones",
   "pide": "verdaderas",
   "sobre": "las funciones de los maestros de operaciones (agregado)",
   "opciones": [
    {
     "t": "El Schema Master es el único DC que puede modificar el schema.",
     "v": true
    },
    {
     "t": "El Domain Naming Master controla el alta y la baja de dominios en el bosque.",
     "v": true
    },
    {
     "t": "El RID Master entrega bloques de identificadores para formar el SID de los objetos nuevos.",
     "v": true
    },
    {
     "t": "El PDC Emulator controla el alta y la baja de dominios en el bosque.",
     "v": false
    },
    {
     "t": "El Infrastructure Master es el único DC que puede modificar el schema.",
     "v": false
    }
   ],
   "explicacion": "Estas funciones son agregado (el material sólo nombra los roles), pero el modelo de parcial las pide. El Schema Master modifica el schema; el Domain Naming Master controla el alta y baja de dominios; el RID Master entrega bloques de RID para los SID; el PDC Emulator prioriza cambios de contraseña y es fuente de hora; el Infrastructure Master actualiza referencias a objetos de otros dominios. Las dos falsas intercambian funciones entre roles."
  },
  {
   "id": "m2-q40",
   "seccion": "m2-s9",
   "tema": "Estructura física",
   "pide": "falsas",
   "sobre": "la estructura física y el enlace WAN",
   "opciones": [
    {
     "t": "El diagrama muestra grupos de DC bien conectados unidos por un enlace WAN.",
     "v": true
    },
    {
     "t": "Un mismo dominio puede tener controladores en distintas ubicaciones físicas.",
     "v": true
    },
    {
     "t": "Cambiar la ubicación de un DC obliga a crear un dominio nuevo.",
     "v": false
    },
    {
     "t": "La estructura física no incluye el almacén de datos, sólo los servidores.",
     "v": false
    }
   ],
   "explicacion": "La p17 dibuja grupos de controladores de dominio conectados entre sí y unidos a otros por un enlace WAN, y lista el almacén de datos como primer componente físico, así que es falso que no lo incluya. Lógica y física son independientes: un dominio puede tener DC en varias ubicaciones, y mover un DC no obliga a crear un dominio."
  },
  {
   "id": "m2-r01",
   "seccion": "m2-s11",
   "tema": "Catálogo Global",
   "pide": "cuales",
   "sobre": "Una empresa tiene un bosque con tres dominios: central.com, ventas.central.com y fabrica.com. El servidor de correo necesita encontrar al destinatario de un mensaje sin saber en qué dominio está su cuenta y sin consultar a los controladores de cada dominio. ¿Qué componente o componentes de Active Directory resuelven esa búsqueda?",
   "opciones": [
    {
     "t": "El Catálogo Global, que tiene objetos de todos los dominios del bosque con los atributos más usados en las búsquedas.",
     "v": true
    },
    {
     "t": "El Schema Master del dominio raíz, que guarda la definición de todos los objetos y atiende las búsquedas del bosque.",
     "v": false
    },
    {
     "t": "El SYSVOL de cualquier controlador, que se replica a todos los DC y guarda la información de las cuentas de cada dominio.",
     "v": false
    },
    {
     "t": "La base del dominio raíz, que tiene la versión completa de todos los objetos y está replicada en todos los controladores.",
     "v": false
    }
   ],
   "explicacion": "Sólo el Catálogo Global está diseñado para esto: contiene objetos de todos los dominios del bosque y Exchange lo usa para encontrar destinatarios de correo (p23). El Schema Master define tipos de objetos y atributos, no guarda los objetos ni atiende búsquedas. El SYSVOL guarda directivas y scripts, no cuentas. Y la base del dominio raíz no se replica en todo el bosque: “el límite de replicación es el dominio”, como dijo el profesor al corregir la pregunta 7."
  },
  {
   "id": "m2-r02",
   "seccion": "m2-s11",
   "tema": "Catálogo Global: ubicación",
   "pide": "cuales",
   "sobre": "Una organización tiene un bosque con el dominio raíz en Buenos Aires y dos dominios hijos en sedes unidas por enlaces WAN. En las sedes, las búsquedas en el directorio y los inicios de sesión son lentos. ¿Cuál o cuáles afirmaciones sobre el Catálogo Global son correctas para este caso?",
   "opciones": [
    {
     "t": "Por defecto quedó en el primer controlador de dominio del primer dominio del primer árbol, o sea en el dominio raíz.",
     "v": true
    },
    {
     "t": "La buena práctica es tener al menos un DC con Catálogo Global en cada dominio, para no cruzar el WAN en cada consulta.",
     "v": true
    },
    {
     "t": "En el bosque sólo puede haber un servidor de Catálogo Global, así que las sedes tienen que consultar al del dominio raíz.",
     "v": false
    },
    {
     "t": "Para tener un Catálogo Global en una sede hay que crear un árbol nuevo, porque el Catálogo Global se replica por árbol.",
     "v": false
    }
   ],
   "explicacion": "Según el profesor, el Catálogo Global por defecto está en el primer controlador del primer dominio del primer árbol, y la buena práctica es tener una réplica en un DC de cada dominio por el delay en los tiempos de respuesta: no conviene que un dominio lejano cruce enlaces WAN para cada consulta. Es falso que sólo pueda haber un servidor de Catálogo Global: al instalar cualquier DC se puede elegir que también lo sea. Y el árbol no tiene nada que ver: el límite de replicación del Catálogo Global es el bosque."
  },
  {
   "id": "m2-r03",
   "seccion": "m2-s7",
   "tema": "Confianzas: transitividad",
   "pide": "cuales",
   "sobre": "En un bosque, el dominio A confía en el dominio B y el dominio B confía en el dominio C; todas las relaciones se crearon automáticamente al instalar los dominios. ¿Cuál de las siguientes afirmaciones describe correctamente la relación entre A y C?",
   "opciones": [
    {
     "t": "A y C confían entre sí en ambos sentidos, porque por defecto las confianzas del bosque son bidireccionales y transitivas.",
     "v": true
    },
    {
     "t": "A confía en C, pero C no confía en A, porque la transitividad sólo sigue el sentido en que se creó cada relación.",
     "v": false
    },
    {
     "t": "A y C no confían entre sí hasta que el administrador cree a mano una confianza directa entre esos dos dominios.",
     "v": false
    },
    {
     "t": "A y C confían entre sí sólo si están en el mismo árbol, porque entre árboles distintos la confianza no es transitiva por defecto.",
     "v": false
    }
   ],
   "explicacion": "El profesor lo dijo así: “por default las relaciones de confianza son bidireccionales y también son transitivas: si A confía en B y B confía en C, A confía en C bidireccionalmente”. Por eso es falso que la confianza vaya en un solo sentido, y es falso que haga falta crearla a mano: se establece en forma automática al instalar. Tampoco se corta entre árboles: el dominio raíz confía con el primer dominio de cada árbol, y por transitividad todos los dominios del bosque confían entre sí."
  },
  {
   "id": "m2-r04",
   "seccion": "m2-s7",
   "tema": "Confianzas entre árboles",
   "pide": "cuales",
   "sobre": "Un bosque tiene dos árboles: empresa.com, que es el dominio raíz y tiene el hijo ventas.empresa.com, y fabrica.com. Un usuario de ventas.empresa.com necesita imprimir en una impresora de fabrica.com. ¿Cuál o cuáles afirmaciones son correctas?",
   "opciones": [
    {
     "t": "Por defecto los dominios de un árbol confían en los de los otros árboles del bosque: alcanza con darle permiso al usuario.",
     "v": true
    },
    {
     "t": "La confianza entre empresa.com y fabrica.com se creó automáticamente cuando se instaló el árbol fabrica.com en el bosque.",
     "v": true
    },
    {
     "t": "Aunque su dominio esté en otro árbol, el usuario puede recibir permiso porque las confianzas del bosque son transitivas.",
     "v": true
    },
    {
     "t": "Hay que crear una confianza manual entre ventas.empresa.com y fabrica.com, porque son dominios de árboles distintos.",
     "v": false
    },
    {
     "t": "La confianza existe, pero el usuario tiene que iniciar sesión con una cuenta de fabrica.com para poder recibir el permiso.",
     "v": false
    }
   ],
   "explicacion": "La afirmación de que los dominios de un árbol por defecto confían en los de los otros árboles es la que el profesor marcó como “Es verdadera, claro”. Esa confianza la crea la instalación (el dominio raíz confía con el primer dominio de cada árbol) y, por ser transitiva, alcanza también a ventas.empresa.com. Por eso no hay que crear una confianza manual. Y la confianza sirve justamente para darle permisos a la cuenta de otro dominio: no hace falta una cuenta en fabrica.com."
  },
  {
   "id": "m2-r05",
   "seccion": "m2-sp",
   "tema": "Quién agrega dominios",
   "pide": "cuales",
   "sobre": "El administrador del dominio hijo sucursal.empresa.com, en un bosque cuyo dominio raíz es empresa.com, quiere instalar un árbol nuevo, proveedores.com, en el mismo bosque. Por defecto, ¿qué cuenta tiene permiso para hacerlo?",
   "opciones": [
    {
     "t": "La cuenta administrador del dominio raíz empresa.com, que por defecto es la única que agrega dominios hijos o árboles.",
     "v": true
    },
    {
     "t": "La cuenta administrador de sucursal.empresa.com, porque cualquier administrador de un dominio del bosque puede hacerlo.",
     "v": false
    },
    {
     "t": "Cualquier cuenta del dominio raíz, porque la confianza bidireccional le da permisos de administración sobre el bosque.",
     "v": false
    },
    {
     "t": "La cuenta administrador de proveedores.com, que se instala primero aparte y después se une al bosque desde ese dominio.",
     "v": false
    }
   ],
   "explicacion": "El profesor lo explicó como una cuestión de control y seguridad: “por default el único que tiene permisos para agregar dominios hijos o para agregar nuevos árboles en un bosque es el administrador, la cuenta administrador de la raíz de ese bosque”. El administrador de un dominio hijo no puede “colgarse” del bosque por su cuenta. Una cuenta común del dominio raíz tampoco: la confianza permite dar permisos, no los da. Y un dominio no se crea aparte para unirlo después."
  },
  {
   "id": "m2-r06",
   "seccion": "m2-s13",
   "tema": "Domain Naming Master",
   "pide": "cuales",
   "sobre": "Un administrador va a instalar el dominio facet.edu.ar como hijo de edu.ar, en un bosque que ya existe. ¿Cuál o cuáles afirmaciones sobre esa operación son correctas?",
   "opciones": [
    {
     "t": "El Domain Naming Master tiene que estar en línea, porque es el rol que tiene la estructura de los árboles y del bosque.",
     "v": true
    },
    {
     "t": "La instalación se hace con la cuenta administrador del dominio raíz, que por defecto es la que agrega dominios hijos.",
     "v": true
    },
    {
     "t": "Tiene que estar en línea el PDC Emulator de edu.ar, porque es el rol que registra los dominios hijos de su árbol.",
     "v": false
    },
    {
     "t": "Tiene que estar en línea el Domain Naming Master del árbol de edu.ar, porque cada árbol tiene su propio rol de nombres.",
     "v": false
    }
   ],
   "explicacion": "El profesor usó este mismo ejemplo: para formar facet.edu.ar “tiene que estar en línea el rol de Domain Naming Master”, que es por bosque y “es el que tiene la estructura de los árboles y del bosque”; si no está en línea, la operación no se puede hacer. Y los dominios hijos se instalan con la cuenta administrador del dominio raíz. El PDC Emulator no tiene nada que ver con agregar dominios (sirve para compatibilidad y hora), y no hay un Domain Naming Master por árbol: hay uno solo en el bosque."
  },
  {
   "id": "m2-r07",
   "seccion": "m2-s13",
   "tema": "Maestros de operaciones: conteo",
   "pide": "cuales",
   "sobre": "Un bosque tiene dos árboles: el primero con un dominio raíz y un dominio hijo, y el segundo con un único dominio. ¿Cuál de las siguientes afirmaciones describe correctamente los maestros de operaciones de ese bosque?",
   "opciones": [
    {
     "t": "Hay un Schema Master, un Domain Naming Master y tres de cada uno de los roles por dominio: once roles en total.",
     "v": true
    },
    {
     "t": "Hay dos Domain Naming Master, uno por árbol, un Schema Master y tres de cada rol por dominio: doce roles en total.",
     "v": false
    },
    {
     "t": "Hay un Schema Master, un Domain Naming Master y dos de cada rol por dominio, uno por árbol: ocho roles en total.",
     "v": false
    },
    {
     "t": "Hay un rol de cada tipo en el dominio raíz, y los demás dominios los usan a través de la confianza: cinco en total.",
     "v": false
    }
   ],
   "explicacion": "Hay dos roles por bosque y tres por dominio, como repitió el profesor. Con tres dominios: 1 Schema Master + 1 Domain Naming Master + 3 PDC Emulator + 3 RID Master + 3 Infrastructure Master = 11. Contar dos Domain Naming Master “uno por árbol” es el distractor clásico de la cátedra: el árbol no es ámbito de ningún rol. Contar los roles por dominio por árbol da 8, también mal. Y los roles por dominio no se comparten por la confianza: cada dominio tiene los suyos."
  },
  {
   "id": "m2-r08",
   "seccion": "m2-s13",
   "tema": "PDC Emulator",
   "pide": "cuales",
   "sobre": "En un dominio donde conviven controladores de dominio de distintas versiones de Windows Server, ¿cuál o cuáles afirmaciones sobre el rol PDC Emulator son correctas?",
   "opciones": [
    {
     "t": "Existe por compatibilidad hacia atrás: emula un controlador de dominio primario para las versiones viejas que lo buscan.",
     "v": true
    },
    {
     "t": "Las versiones anteriores lo usan para sincronizar la hora, y hay un PDC Emulator en cada uno de los dominios del bosque.",
     "v": true
    },
    {
     "t": "Es un rol por bosque, como el Schema Master, así que un bosque con tres dominios tiene un único PDC Emulator.",
     "v": false
    },
    {
     "t": "Es el rol que tiene que estar en línea para agregar un dominio hijo, porque emula al controlador de dominio primario del árbol.",
     "v": false
    }
   ],
   "explicacion": "El profesor lo explicó así: antes había un controlador primario y secundarios; las versiones viejas siguen buscando un primario, y uno de los DC nuevos “emula un PDC”, “por eso dice Emulator”, y lo usan “para sincronizar la hora”. Es un rol por dominio (p25), así que con tres dominios hay tres, y es falso que sea único como el Schema Master. El rol que tiene que estar en línea para agregar un dominio es el Domain Naming Master, no el PDC Emulator."
  },
  {
   "id": "m2-r09",
   "seccion": "m2-sp",
   "tema": "Replicación multimaster y delay",
   "pide": "cuales",
   "sobre": "El administrador de un dominio de Buenos Aires le pide al administrador de otro dominio del mismo bosque, en China, que le dé a un usuario permiso para imprimir en una impresora. El de China lo asigna, pero el usuario todavía no puede imprimir. ¿Cuál o cuáles afirmaciones explican correctamente la situación?",
   "opciones": [
    {
     "t": "La replicación de Active Directory es multimaster: los cambios se replican en cualquier sentido entre los controladores.",
     "v": true
    },
    {
     "t": "Puede haber delay en la replicación, y depende en primer lugar de los anchos de banda que haya entre los sitios.",
     "v": true
    },
    {
     "t": "El delay también depende de las políticas de replicación, que el administrador puede modificar.",
     "v": true
    },
    {
     "t": "El permiso recién se replica cuando lo aprueba el DC del dominio raíz, que es el único que escribe en la base del bosque.",
     "v": false
    },
    {
     "t": "Los permisos sobre recursos de otro dominio nunca se replican: el usuario tiene que volver a pedirlo en cada sesión.",
     "v": false
    }
   ],
   "explicacion": "Es el ejemplo que dio el profesor. La replicación por default es multimaster, “en cualquier sentido”, y “puede haber delay”: “El delay tiene que ver, bueno, primero que nada con los anchos de banda que se estén manejando y después con las políticas de replicación que yo las puedo modificar.” Que sólo el dominio raíz escriba contradice lo multimaster: cualquier DC replica hacia cualquier otro. Y el absoluto “nunca se replican” es falso: el permiso llega, con demora."
  },
  {
   "id": "m2-r10",
   "seccion": "m2-sp",
   "tema": "SYSVOL",
   "pide": "cuales",
   "sobre": "Un administrador revisa la carpeta SYSVOL de los controladores de dominio de su dominio. ¿Cuál o cuáles de los siguientes elementos se almacenan ahí?",
   "opciones": [
    {
     "t": "La parte de las directivas de grupo (GPO) que no cabe en la base de datos de Active Directory.",
     "v": true
    },
    {
     "t": "Los archivos de procesamiento por lotes que se ejecutan por política cuando inicia sesión un usuario.",
     "v": true
    },
    {
     "t": "El archivo ntds.dit, con la base de datos de Active Directory del dominio y todos sus atributos.",
     "v": false
    },
    {
     "t": "La réplica del Catálogo Global con los atributos más buscados de los objetos de todos los dominios.",
     "v": false
    }
   ],
   "explicacion": "El profesor dijo que en SYSVOL “se almacenan elementos que no caben en la base de datos de Active Directory”: la parte de la directiva de las GPO y los archivos de ejecución por lotes que se disparan por política al iniciar sesión. El ntds.dit no está en SYSVOL: el DC hospeda las dos cosas por separado (p22). El Catálogo Global es parte del directorio que guarda el DC que lo aloja, no un contenido de SYSVOL."
  },
  {
   "id": "m2-r11",
   "seccion": "m2-s5",
   "tema": "Límite de replicación del dominio",
   "pide": "cuales",
   "sobre": "Un bosque tiene cuatro dominios con dos controladores de dominio cada uno. Se crea una cuenta de usuario nueva en uno de ellos. ¿Cuál de las siguientes afirmaciones describe correctamente dónde se replica la copia completa de esa cuenta?",
   "opciones": [
    {
     "t": "Entre los controladores de su dominio, porque el límite de replicación de los objetos del dominio es el dominio.",
     "v": true
    },
    {
     "t": "En los ocho controladores del bosque, porque todos guardan la versión completa de la base de datos de Active Directory.",
     "v": false
    },
    {
     "t": "En ningún otro DC: queda sólo en el controlador donde se creó, y los demás la consultan a través de la confianza.",
     "v": false
    },
    {
     "t": "Sólo en el Schema Master, que después la distribuye a los controladores de dominio que la necesiten.",
     "v": false
    }
   ],
   "explicacion": "El dominio es un límite de replicación (p18) y sus DC mantienen una copia de la base del dominio. Por eso la cuenta, con todos sus atributos, se replica entre los DC de su dominio. Que los ocho DC del bosque tengan la base completa es el distractor que el profesor corrigió en la pregunta 7: “el límite de replicación es el dominio”. Quedarse en un solo DC contradice que cualquier DC autentica cualquier cuenta de su dominio. Y el Schema Master no distribuye objetos."
  },
  {
   "id": "m2-r12",
   "seccion": "m2-s6",
   "tema": "Unidad organizacional",
   "pide": "cuales",
   "sobre": "En el dominio empresa.com, la empresa necesita que el jefe de Ventas pueda resetear las contraseñas sólo de su personal y que a las computadoras de Ventas se les aplique una política de grupo distinta a la del resto. ¿Qué componente o componentes de Active Directory recomienda implementar?",
   "opciones": [
    {
     "t": "Una unidad organizacional Ventas, con la administración delegada al jefe del sector y la GPO enlazada a esa OU.",
     "v": true
    },
    {
     "t": "Un dominio hijo ventas.empresa.com, porque el dominio es el centro administrativo donde se delega y se aplican políticas.",
     "v": false
    },
    {
     "t": "Un árbol nuevo para Ventas en el bosque, donde se aplique la política del sector y se delegue la administración al jefe.",
     "v": false
    },
    {
     "t": "Un grupo global Ventas al que se le asigne la política de grupo y el permiso para resetear las contraseñas de sus miembros.",
     "v": false
    }
   ],
   "explicacion": "Las OU se crean justamente para delegar permisos administrativos y aplicar políticas de grupo (p19). Un dominio hijo o un árbol nuevo es desproporcionado: como dijo el profesor de una opción parecida, “Hermoso un árbol de dominio, pero no es lo que te pide esto”. Y a un grupo no se le asigna una política: “a las políticas no se les asigna a los grupos”; se aplican a cuentas de usuario y de computadora ubicadas en una OU a la que se enlaza la GPO."
  },
  {
   "id": "m2-r13",
   "seccion": "m2-s7",
   "tema": "Bosque: límites",
   "pide": "cuales",
   "sobre": "Una empresa evalúa si separar dos divisiones en dos bosques distintos o en dos dominios de un mismo bosque. ¿Cuál o cuáles afirmaciones sobre el bosque son correctas para tomar esa decisión?",
   "opciones": [
    {
     "t": "El bosque es el límite de seguridad: dos bosques separados no tienen la confianza automática de los dominios de un bosque.",
     "v": true
    },
    {
     "t": "Dos dominios del mismo bosque comparten el schema, pero cada uno replica por separado su propia partición de configuración.",
     "v": false
    },
    {
     "t": "Dos dominios del mismo bosque replican entre sí todos sus objetos, porque el bosque es el límite de replicación de los objetos.",
     "v": false
    },
    {
     "t": "Dos bosques separados comparten el Catálogo Global si sus dominios raíz están en la misma red, porque se replica por sitio.",
     "v": false
    }
   ],
   "explicacion": "La p20 dice que el bosque es un límite de seguridad y que todos los dominios de un bosque confían entre sí: entre bosques separados esa confianza automática no existe. También dice que el bosque es límite de replicación de las particiones de configuración y schema, así que la configuración no se replica por dominio. Los objetos de cada dominio se replican dentro del dominio, no en todo el bosque. Y el Catálogo Global tiene al bosque como límite: dos bosques no lo comparten."
  },
  {
   "id": "m2-r14",
   "seccion": "m2-s5",
   "tema": "Dominio: autenticación",
   "pide": "cuales",
   "sobre": "Un dominio tiene tres controladores de dominio y uno de ellos queda fuera de servicio. ¿Cuál de las siguientes afirmaciones describe correctamente qué pasa con los inicios de sesión de las cuentas del dominio?",
   "opciones": [
    {
     "t": "Siguen funcionando: cualquier DC puede autenticar cualquier logeo de una cuenta de su dominio, y los otros dos tienen la base.",
     "v": true
    },
    {
     "t": "Fallan los de las cuentas creadas en ese controlador, porque cada DC autentica sólo las cuentas que se crearon en él.",
     "v": false
    },
    {
     "t": "Fallan todos si el que cayó era el primero instalado, porque es el único DC que puede autenticar los logeos del dominio.",
     "v": false
    },
    {
     "t": "Siguen funcionando sólo si ese DC no era Catálogo Global, porque el Catálogo Global es el que autentica las cuentas.",
     "v": false
    }
   ],
   "explicacion": "La p18 dice que “cualquier Controlador de Dominio puede autenticar cualquier logeo de una cuenta de su Dominio” y que los DC mantienen una copia sincronizada de la base: por eso se piden al menos dos por dominio (p22). Es falso que cada DC autentique sólo las cuentas creadas en él y que el primero instalado sea el único que autentica. La autenticación la hacen los servicios KDC y Kerberos del DC, no el Catálogo Global."
  },
  {
   "id": "m2-r15",
   "seccion": "m2-s8",
   "tema": "Schema",
   "pide": "cuales",
   "sobre": "Una empresa instala Exchange Server en un bosque con tres dominios. ¿Cuál o cuáles afirmaciones sobre el schema son correctas?",
   "opciones": [
    {
     "t": "Se extiende automáticamente al instalar la aplicación, con los tipos de objetos y atributos nuevos que necesita.",
     "v": true
    },
    {
     "t": "La extensión vale para los tres dominios, porque el schema es único y el bosque es su límite de replicación.",
     "v": true
    },
    {
     "t": "Se extiende sólo en el dominio donde se instala Exchange, porque cada uno de los dominios del bosque tiene su propio schema.",
     "v": false
    },
    {
     "t": "Guarda los destinatarios de correo de los tres dominios, y Exchange lo consulta para encontrarlos en el bosque.",
     "v": false
    }
   ],
   "explicacion": "La p21 dice que cada vez que se instala una aplicación como Exchange el schema se extiende automáticamente, y la p20 que el bosque es el límite de replicación del schema: hay uno solo para todo el bosque, así que no puede extenderse en un único dominio. El schema define tipos de objetos y atributos; no guarda los objetos. Lo que Exchange consulta para encontrar destinatarios es el Catálogo Global (p23)."
  },
  {
   "id": "m2-r16",
   "seccion": "m2-s9",
   "tema": "Estructura física",
   "pide": "cuales",
   "sobre": "Un consultor tiene que enumerar los componentes de la estructura física de Active Directory. ¿Cuál de las siguientes listas es correcta?",
   "opciones": [
    {
     "t": "Almacén de datos, controladores de dominio, servidores de Catálogo Global y controladores de sólo lectura (RODC).",
     "v": true
    },
    {
     "t": "Bosque, árboles de dominio, dominios y unidades organizacionales, distribuidos en los sitios de la empresa.",
     "v": false
    },
    {
     "t": "Almacén de datos, controladores de dominio, schema y las unidades organizacionales de cada dominio.",
     "v": false
    },
    {
     "t": "Controladores de dominio y servidores de Catálogo Global, sin el almacén de datos, que es un componente de la estructura lógica.",
     "v": false
    }
   ],
   "explicacion": "La p17 lista la estructura física: almacén de datos, controladores de dominio, servidor de Catálogo Global y controladores de sólo lectura (RODC). Bosque, árbol, dominio y OU son la estructura lógica (p16), aunque estén repartidos en sitios. Meter el schema y las OU mezcla las dos estructuras. Y dejar afuera el almacén de datos deja la lista incompleta: es el primer componente físico de la diapositiva."
  },
  {
   "id": "m2-r17",
   "seccion": "m2-s10",
   "tema": "Controladores de dominio",
   "pide": "cuales",
   "sobre": "Una empresa va a montar el dominio de su nueva sede. ¿Cuál o cuáles afirmaciones sobre los controladores de dominio son correctas?",
   "opciones": [
    {
     "t": "Son servidores que hospedan la base de datos de Active Directory (ntds.dit) y la carpeta SYSVOL.",
     "v": true
    },
    {
     "t": "La autenticación de los objetos la realizan los servicios KDC y autenticación Kerberos del controlador.",
     "v": true
    },
    {
     "t": "Se debe implementar al menos dos controladores de dominio en el dominio de la nueva sede.",
     "v": true
    },
    {
     "t": "Alcanza con un controlador si se lo configura como Catálogo Global, que ya contiene todo el dominio.",
     "v": false
    },
    {
     "t": "Hospedan ntds.dit, pero el SYSVOL se ubica en un servidor de archivos aparte, fuera del dominio.",
     "v": false
    }
   ],
   "explicacion": "Las tres primeras son textuales de la p22: los DC hospedan ntds.dit y el SYSVOL, la autenticación la hacen los servicios KDC y Kerberos, y se debe implementar al menos dos DC por dominio. Configurar el único DC como Catálogo Global no reemplaza al segundo controlador: el Catálogo Global sólo guarda los atributos más buscados y no da tolerancia a fallas. Y el SYSVOL lo hospeda el propio controlador, no un servidor de archivos."
  },
  {
   "id": "m2-r18",
   "seccion": "m2-s12",
   "tema": "Inicio de sesión",
   "pide": "cuales",
   "sobre": "Un usuario inicia sesión en la estación WKS1 y después abre una carpeta del servidor SVR1 sin volver a escribir la contraseña. ¿Cuál de las siguientes afirmaciones describe correctamente cómo accede a SVR1?",
   "opciones": [
    {
     "t": "Usa el TGT que le envió el controlador de dominio al autenticarlo, y el DC le envía a SVR1 los accesos permitidos.",
     "v": true
    },
    {
     "t": "SVR1 le pide la contraseña a WKS1 en forma transparente y la valida contra su propia copia de la base de datos.",
     "v": false
    },
    {
     "t": "SVR1 consulta al Catálogo Global, que emite un ticket nuevo porque guarda los atributos de todas las cuentas.",
     "v": false
    },
    {
     "t": "Usa el TGT que le emitió WKS1 al iniciar sesión, y SVR1 lo valida sin tener que consultar al controlador.",
     "v": false
    }
   ],
   "explicacion": "La p24 muestra la secuencia: la cuenta se autentica en el DC1, el DC1 envía un TGT al cliente, el cliente usa el TGT para acceder a WKS1 y a SVR1, y el DC1 envía los accesos permitidos a SVR1. La contraseña no viaja a cada servidor y SVR1 no tiene base propia. El Catálogo Global no emite tickets. Y el TGT lo emite el controlador de dominio, no la estación."
  },
  {
   "id": "m2-r19",
   "seccion": "m2-s1",
   "tema": "Servicio de directorio",
   "pide": "cuales",
   "sobre": "El gerente de una empresa pregunta para qué le serviría un servicio de directorio en su red. ¿Cuál o cuáles afirmaciones son correctas?",
   "opciones": [
    {
     "t": "Construye y manipula nombres amigables, y así una máquina se identifica con un nombre independiente de su dirección física.",
     "v": true
    },
    {
     "t": "Almacena y organiza la información de usuarios y recursos, y actúa como capa de abstracción entre usuarios y recursos.",
     "v": true
    },
    {
     "t": "Sólo puede implementarse sobre una base de datos propia y nunca sobre una base de datos de uso general.",
     "v": false
    },
    {
     "t": "Está optimizado para que las escrituras superen a las lecturas, porque la información de la red cambia constantemente.",
     "v": false
    }
   ],
   "explicacion": "La p4 dice que una de sus principales misiones es construir y manipular nombres amigables, y la p5 que aísla a los usuarios de los cambios de la red con nombres independientes de la dirección física. La p6 lo define como un conjunto de aplicaciones que almacena y organiza la información y actúa como capa de abstracción. Es falso el absoluto sobre la base de datos: la p5 dice que puede implementarse sobre una de uso general. Y en un directorio las lecturas superan ampliamente a las escrituras."
  },
  {
   "id": "m2-r20",
   "seccion": "m2-s2",
   "tema": "BD general vs directorio",
   "pide": "cuales",
   "sobre": "Una empresa duda entre guardar los datos de usuarios e impresoras en una base de datos de propósito general o en un directorio. ¿Cuál de las siguientes afirmaciones describe correctamente una diferencia entre ambos?",
   "opciones": [
    {
     "t": "En el directorio se acepta una inconsistencia temporal entre réplicas; la base general exige copias sincronizadas.",
     "v": true
    },
    {
     "t": "El directorio usa fragmentación vertical, una tabla en cada servidor, y la base general fragmenta por unidad organizativa.",
     "v": false
    },
    {
     "t": "La base general permite modificar su esquema según las necesidades, y el directorio tiene un esquema que no se extiende.",
     "v": false
    },
    {
     "t": "El directorio optimiza por igual lecturas y escrituras, y la base general concentra la optimización en las búsquedas.",
     "v": false
    }
   ],
   "explicacion": "La p12 dice que en un directorio es aceptable una inconsistencia temporal, mientras que las bases generales replican en pocos servidores con actualizaciones sincronizadas. Las otras tres invierten la diapositiva: el directorio usa fragmentación horizontal y la base general vertical (p11); la ventaja de poder modificar el esquema es del directorio (p10); y es el directorio el que concentra la optimización en búsquedas y lecturas (p9)."
  },
  {
   "id": "m2-r21",
   "seccion": "m2-s2",
   "tema": "Rendimiento y estándares",
   "pide": "cuales",
   "sobre": "¿Cuál o cuáles afirmaciones sobre el rendimiento y los estándares de un directorio, comparado con una base de datos de propósito general, son correctas?",
   "opciones": [
    {
     "t": "Del directorio se espera un rendimiento de miles de consultas por segundo, porque es parte del núcleo de muchas aplicaciones.",
     "v": true
    },
    {
     "t": "En el directorio cumplir estrictamente el estándar es indispensable, porque lo acceden múltiples aplicaciones.",
     "v": true
    },
    {
     "t": "Sujetarse al estándar permite cambiar de proveedor de directorio sin cambiar el software que usan los clientes.",
     "v": true
    },
    {
     "t": "Del directorio se espera un rendimiento de cientos de transacciones por segundo, igual que de una base de datos general.",
     "v": false
    },
    {
     "t": "Usar variantes de SQL es un problema grave en la base general, porque siempre interactúa con bases de otros fabricantes.",
     "v": false
    }
   ],
   "explicacion": "Las tres primeras salen de las p13 y p14: del directorio se esperan miles de consultas por segundo porque forma parte del núcleo de muchas aplicaciones; el cumplimiento estricto del estándar es indispensable; y eso permite cambiar de proveedor sin cambiar el software de los clientes. Los cientos de transacciones por segundo son de la base general, no del directorio. Y la p14 dice lo contrario sobre SQL: las variantes no suelen ser un problema porque rara vez interactúan bases de distinto fabricante."
  },
  {
   "id": "m2-r22",
   "seccion": "m2-s3",
   "tema": "Integración con otros servicios",
   "pide": "cuales",
   "sobre": "Una organización quiere aprovechar su directorio para otros servicios de la red. ¿Cuál de las siguientes afirmaciones describe correctamente una integración que plantea el material?",
   "opciones": [
    {
     "t": "Actuar como servidor de autenticación con contraseña única y guardar lo que los servidores usan para decidir accesos.",
     "v": true
    },
    {
     "t": "Reemplazar al servidor DNS en la resolución de nombres de hosts, porque el directorio ya tiene un nombre único para cada objeto.",
     "v": false
    },
    {
     "t": "Asignar las direcciones IP de los equipos de la red, porque ya guarda la información de todos los recursos.",
     "v": false
    },
    {
     "t": "Integrarse sólo con aplicaciones del mismo fabricante, porque gestiona su información con un protocolo propio.",
     "v": false
    }
   ],
   "explicacion": "La p15 dice que el directorio puede actuar como servidor de autenticación, con servicio de contraseña única, y contener la información para que los servidores decidan si un usuario accede. No plantea reemplazar a DNS ni asignar direcciones IP: esas son funciones de otros servicios (M4), aunque el directorio guarde nombres y recursos. Y es al revés con el protocolo: pone a disposición un protocolo estándar, justamente para no depender de un fabricante."
  },
  {
   "id": "m2-r23",
   "seccion": "m2-s14",
   "tema": "Instalar un controlador de dominio",
   "pide": "cuales",
   "sobre": "Un administrador agregó con Server Manager el rol de controlador de dominio a un servidor con interfaz gráfica. ¿Cuál o cuáles afirmaciones sobre los pasos que siguen son correctas?",
   "opciones": [
    {
     "t": "Todavía tiene que configurar el rol con el link “Promote this server to Domain Controler” para que sea controlador.",
     "v": true
    },
    {
     "t": "El asistente le pide el nombre NetBIOS, la configuración DNS, la elección de Catálogo Global y la clave de restauración.",
     "v": true
    },
    {
     "t": "El servidor ya es controlador de dominio: al agregar el rol, el asistente lo promueve sin pedir otros datos.",
     "v": false
    },
    {
     "t": "El asistente le pide la dirección del Schema Master y de cada controlador del bosque para replicar la base completa.",
     "v": false
    }
   ],
   "explicacion": "La p26 marca dos pasos: agregar el rol con Server Manager y después configurarlo con el link “Promote this server to Domain Controler” (así lo escribe la diapositiva). El asistente pide el nombre NetBIOS del dominio, la configuración DNS, la elección de Catálogo Global y la clave del modo restauración. Por eso es falso que agregar el rol ya lo convierta en DC. Y el asistente no pide la dirección de los maestros de operaciones ni de cada controlador del bosque."
  },
  {
   "id": "m2-r24",
   "seccion": "m2-s15",
   "tema": "DC en Server Core",
   "pide": "cuales",
   "sobre": "Un administrador tiene que convertir en controlador de dominio un servidor instalado como Server Core, trabajando sobre el propio servidor. ¿Cuál de las siguientes secuencias es correcta según el material?",
   "opciones": [
    {
     "t": "Instalar los binarios con Install-Windowsfeature –name AD-Domain-Services y completar el rol con Install-ADDSDomainController.",
     "v": true
    },
    {
     "t": "Instalar los binarios con Install-ADDSDomainController y después promover el servidor con Install-Windowsfeature.",
     "v": false
    },
    {
     "t": "Abrir Server Manager en el propio Server Core, agregar el rol y elegir el link para promover el servidor a controlador.",
     "v": false
    },
    {
     "t": "Ejecutar sólo Install-Windowsfeature –name AD-Domain-Services, que instala los binarios y promueve en un mismo paso.",
     "v": false
    }
   ],
   "explicacion": "La p27 dice que sobre el Core los binarios se instalan con Install-Windowsfeature –name AD-Domain-Services y que después la instalación del rol se completa, por ejemplo, con Install-ADDSDomainController y los argumentos requeridos. Invertir los dos comandos es falso. Server Manager es una herramienta gráfica: en el Core se usa desde una instalación completa, de forma remota, no sobre el propio servidor. Y instalar los binarios no promueve: faltaría el segundo paso."
  },
  {
   "id": "m2-r25",
   "seccion": "m2-s16",
   "tema": "Instalación diferida (IFM)",
   "pide": "cuales",
   "sobre": "Una empresa necesita agregar un controlador de dominio en una sucursal unida a la central por un enlace WAN lento y congestionado. ¿Cuál o cuáles afirmaciones sobre la solución son correctas?",
   "opciones": [
    {
     "t": "Corresponde una instalación diferida (Install from Media), porque la red no asegura una replicación limpia.",
     "v": true
    },
    {
     "t": "La “foto” de la base se genera con Ntdsutil en el controlador de dominio que tiene la base de AD DS completa.",
     "v": true
    },
    {
     "t": "En el servidor de la sucursal se instala el rol y, al configurarlo, se elige IFM indicando el camino de la foto.",
     "v": true
    },
    {
     "t": "La “foto” se genera en el servidor de la sucursal y después se copia al controlador de la central para replicarla.",
     "v": false
    },
    {
     "t": "Con IFM no hace falta instalar el rol de controlador de dominio en el servidor de la sucursal, sólo copiar la foto.",
     "v": false
    }
   ],
   "explicacion": "La p28 dice que la instalación diferida se usa cuando la red no asegura una replicación limpia, como en enlaces WAN, y que la foto se genera con Ntdsutil en el DC que tiene la base completa. La p29 dice que en el servidor a promover se instala el rol y, al configurarlo, se elige IFM y el camino de la foto. Generar la foto en la sucursal invierte el sentido: el servidor nuevo no tiene la base. Y el rol se instala igual; IFM sólo cambia de dónde sale la base inicial."
  },
  {
   "id": "m2-r26",
   "seccion": "m2-s17",
   "tema": "Actualizar a Windows Server 2012",
   "pide": "cuales",
   "sobre": "Un dominio tiene todos sus controladores con Windows Server 2003 y se quiere pasar a Windows Server 2012. ¿Cuál de las siguientes afirmaciones describe correctamente el camino que plantea el material?",
   "opciones": [
    {
     "t": "Introducir un servidor nuevo con Windows 2012, promoverlo a DC, transferirle los FSMO y dar de baja los controladores 2003.",
     "v": true
    },
    {
     "t": "Actualizar sobre el mismo servidor 2003 directamente a 2012, conservando los aplicativos y las dll sin pasos adicionales.",
     "v": false
    },
    {
     "t": "Introducir un servidor nuevo con Windows 2012 y dar de baja los 2003 sin transferir nada, porque los FSMO se recrean solos.",
     "v": false
    },
    {
     "t": "Introducir un servidor nuevo con Windows 2012 y dejar los controladores 2003 activos como respaldo de los FSMO.",
     "v": false
    }
   ],
   "explicacion": "La p30 da dos opciones: actualizar sobre el servidor existente sólo vale para dominios con 2008 o 2008 R2, y para dominios con 2003 corresponde introducir un servidor nuevo con 2012 y promoverlo. En todos los casos se dan de baja los controladores viejos, y si se instaló un servidor nuevo hay que transferirle los FSMO que mantenían los viejos. Por eso es falso que los roles se recreen solos y también es falso dejar los 2003 activos como respaldo."
  },
  {
   "id": "m2-r27",
   "seccion": "m2-s13",
   "tema": "Maestros de operaciones: ámbito",
   "pide": "cuales",
   "sobre": "Un bosque tiene tres árboles y cada árbol tiene un único dominio. ¿Cuál o cuáles afirmaciones sobre sus maestros de operaciones son correctas?",
   "opciones": [
    {
     "t": "Tiene un solo Schema Master y un solo Domain Naming Master, aunque tenga tres árboles.",
     "v": true
    },
    {
     "t": "Tiene tres PDC Emulator, tres RID Master y tres Infrastructure Master: uno de cada rol por dominio.",
     "v": true
    },
    {
     "t": "Tiene tres Domain Naming Master, porque cada árbol necesita su propio rol para nombrar a sus dominios.",
     "v": false
    },
    {
     "t": "Tiene un solo RID Master, porque con un dominio por árbol los roles por dominio se comparten en el bosque.",
     "v": false
    }
   ],
   "explicacion": "La p25 divide los roles en dos por bosque (Schema Master y Domain Naming Master) y tres por dominio (PDC Emulator, RID Master e Infrastructure Master). Con tres dominios hay un Schema Master, un Domain Naming Master y tres de cada rol por dominio: 11 roles. “Uno por árbol” es la trampa de los parciales: el árbol no es ámbito de ningún rol. Y los roles por dominio no se comparten: cada dominio tiene su RID Master."
  },
  {
   "id": "m2-r28",
   "seccion": "m2-s11",
   "tema": "Catálogo Global: contenido",
   "pide": "cuales",
   "sobre": "¿Cuál de las siguientes afirmaciones describe correctamente el contenido del Catálogo Global?",
   "opciones": [
    {
     "t": "Contiene objetos de todos los dominios del bosque, pero mantiene sólo los atributos más usados en las búsquedas.",
     "v": true
    },
    {
     "t": "Contiene todos los objetos con todos sus atributos, porque es una copia completa de la base de cada dominio.",
     "v": false
    },
    {
     "t": "Contiene sólo los objetos del dominio raíz, con los atributos que usan aplicaciones como Exchange Server.",
     "v": false
    },
    {
     "t": "Contiene la definición de los tipos de objetos y de sus atributos obligatorios y opcionales, común para todo el bosque.",
     "v": false
    }
   ],
   "explicacion": "La p23 lo define como una base de datos distribuida que contiene objetos de todos los dominios del bosque y que mantiene sólo los atributos más usados en las búsquedas. No es una copia completa con todos los atributos: eso es la base de cada dominio. No se limita al dominio raíz, aunque por defecto esté en su primer DC. Y la definición de tipos de objetos y atributos obligatorios u opcionales es el schema (p21), no el Catálogo Global."
  },
  {
   "id": "m2-r29",
   "seccion": "m2-s1",
   "tema": "Ventajas del directorio",
   "pide": "cuales",
   "sobre": "Un administrador tiene que justificar ante la gerencia el servicio de directorio de Microsoft. ¿Cuál o cuáles son ventajas que enumera el material?",
   "opciones": [
    {
     "t": "Es dinámico, seguro y configurable, tres de las ventajas que lista la diapositiva.",
     "v": true
    },
    {
     "t": "Es flexible en su contenido: puede guardar cualquier tipo de información que pueda almacenarse en un fichero.",
     "v": true
    },
    {
     "t": "Es flexible en su organización: permite localizar la información de distintas maneras, incluso con búsquedas aproximadas.",
     "v": true
    },
    {
     "t": "Es flexible porque cada dominio del bosque puede tener su propio schema, con distintos tipos de objetos.",
     "v": false
    },
    {
     "t": "Es dinámico porque los objetos cambian de nombre cada vez que cambia su dirección física en la red.",
     "v": false
    }
   ],
   "explicacion": "La p7 lista cuatro ventajas: dinámico, flexible, seguro y configurable, y explica la flexibilidad en contenido (cualquier información que pueda almacenarse en un fichero) y en organización (localizar la información de distintas maneras, incluso con búsquedas aproximadas). La flexibilidad no viene de un schema por dominio: hay un solo schema por bosque. Y es al revés con los nombres: el directorio da nombres permanentes, independientes de la dirección física."
  },
  {
   "id": "m2-r30",
   "seccion": "m2-s7",
   "tema": "Árbol y bosque",
   "pide": "cuales",
   "sobre": "Una empresa con el dominio empresa.com compra otra compañía y crea, dentro de su mismo bosque, un árbol nuevo con el dominio otraempresa.com. ¿Cuál o cuáles afirmaciones son correctas?",
   "opciones": [
    {
     "t": "El bosque pasa a tener dos árboles, porque un bosque es una colección de uno o más árboles de dominio.",
     "v": true
    },
    {
     "t": "Los usuarios de los dos árboles pueden tener un único logon, porque todos los dominios de un bosque confían entre sí.",
     "v": true
    },
    {
     "t": "Cada árbol tiene su propio schema, así que otraempresa.com puede definir tipos de objetos distintos a los de empresa.com.",
     "v": false
    },
    {
     "t": "El árbol nuevo pasa a ser el límite de replicación de las unidades organizacionales de los dominios que lo forman.",
     "v": false
    }
   ],
   "explicacion": "La p20 define al bosque como una colección de uno o más árboles de dominio, y dice que todos los dominios de un bosque confían entre sí, de forma que se puede implementar un único logon. El schema es uno solo para todo el bosque: el bosque es su límite de replicación, así que un árbol no puede tener uno propio. Y el límite de replicación de las OU es el dominio, no el árbol, como tomaron los parciales."
  }
 ],
 "desarrollo": [
  {
   "id": "m2-d01",
   "seccion": "m2-s4",
   "real": "MOD 1a–b · R24 D4a",
   "pregunta": "Defina la estructura lógica de Active Directory y cuáles son sus componentes. Defina la estructura física y cuáles son sus componentes.",
   "modelo": "<p><b>Estructura lógica:</b> es la organización de los objetos para administrarlos, independiente de dónde estén los servidores. Componentes: <b>bosque</b> (uno o más árboles; límite de seguridad y de replicación del schema, la configuración y el Catálogo Global; todos sus dominios confían entre sí), <b>árbol de dominio</b> (uno o más dominios), <b>dominio</b> (contexto donde se crean las cuentas de usuarios, computadoras y grupos; límite de replicación; centro administrativo), <b>unidad organizacional</b> (contenedor que agrupa objetos dentro del dominio, para delegar permisos y aplicar GPO), <b>objetos</b> y <b>schema</b> (define tipos de objetos y atributos).</p><p><b>Estructura física:</b> es dónde están los servidores y cómo se conectan. Componentes: <b>almacén de datos</b> (ntds.dit), <b>controladores de dominio</b> (hospedan ntds.dit y SYSVOL, autentican con KDC/Kerberos, mínimo 2 por dominio), <b>servidor de Catálogo Global</b> y <b>RODC</b>; los grupos de DC se unen por <b>enlaces WAN</b>.</p><p><b>Ejemplo:</b> el dominio <code>noa.com</code> (lógico) tiene dos DC en Tucumán y uno en Salta (físico), unidos por un enlace WAN.</p>"
  },
  {
   "id": "m2-d02",
   "seccion": "m2-s13",
   "real": "MOD 1c · R24-T2 D2c",
   "pregunta": "Maestros de operaciones: ¿cuáles son y qué función cumplen? ¿Qué funciones cumplen el “Domain Name Master” y el “PDC Emulator”?",
   "modelo": "<p>Son roles únicos que se asignan a un solo controlador de dominio dentro de su ámbito, para operaciones que no pueden hacer dos DC a la vez.</p><ul><li><b>Por bosque</b> (uno en todo el bosque): <b>Schema master</b>, único DC que puede modificar el schema; <b>Domain naming master</b>, controla el alta y la baja de dominios en el bosque.</li><li><b>Por dominio</b> (uno en cada dominio): <b>PDC emulator</b>, recibe con prioridad los cambios de contraseña, es la fuente de hora del dominio y emula al PDC para clientes antiguos; <b>RID master</b>, entrega bloques de RID para formar los SID; <b>Infrastructure master</b>, mantiene actualizadas las referencias a objetos de otros dominios.</li></ul><p><b>Ejemplo:</b> un bosque con dos árboles de dos dominios cada uno tiene 1 Schema, 1 Domain naming, 4 PDC, 4 RID y 4 Infrastructure: 14 roles. No hay roles por árbol.</p><p><span class=\"small muted\">Las funciones de cada rol son agregado: el material sólo nombra los roles.</span></p>"
  },
  {
   "id": "m2-d03",
   "seccion": "m2-s6",
   "real": "R24-T1 D2",
   "pregunta": "a) ¿Qué es una OU y qué objetos puede contener? b) ¿Qué es un dominio y qué objetos puede contener? c) ¿Puede una OU pertenecer a más de un dominio? Explicar. d) Dé un ejemplo concreto de cuándo utilizar una OU y cuándo un dominio.",
   "modelo": "<p><b>a)</b> La OU es un contenedor que sirve para agrupar objetos dentro del dominio; se crea para delegar permisos administrativos y aplicar políticas de grupo. Puede contener usuarios, grupos, computadoras, impresoras y otras OU.</p><p><b>b)</b> El dominio es el contexto dentro del cual se crean las cuentas de computadoras, usuarios y grupos. Es límite de replicación y centro administrativo; cualquier DC del dominio autentica a sus cuentas. Contiene OU y todos los objetos.</p><p><b>c)</b> No: la OU es un contenedor <i>dentro</i> de un dominio y se replica con la partición de ese dominio, que es el límite de replicación.</p><p><b>d)</b> OU: dentro de <code>noa.com</code>, la OU Ventas, para que el jefe de Ventas resetee contraseñas sólo de su gente y se le aplique una GPO propia. Dominio: una región que debe replicar y administrarse por separado, como <code>europa.empresa.com</code> en el caso multisede.</p>"
  },
  {
   "id": "m2-d04",
   "seccion": "m2-s2",
   "real": "MOD 4c",
   "pregunta": "Explique la diferencia entre una Base de Datos de propósito general y una Base de Datos de servicios de directorio.",
   "modelo": "<ul><li><b>Lecturas/escrituras:</b> el directorio tiene muchas más lecturas que escrituras y optimiza búsquedas aunque penalice actualizaciones; la base general optimiza ambas.</li><li><b>Extensibilidad:</b> el schema del directorio se puede modificar según la organización; en la base general no suele poder hacerse.</li><li><b>Distribución:</b> el directorio fragmenta horizontalmente (los datos de una unidad organizativa en su servidor); la base general verticalmente (una tabla por servidor).</li><li><b>Replicación:</b> el directorio acepta inconsistencia temporal y replica en muchos servidores; la base general replica en pocos y sincronizados.</li><li><b>Rendimiento:</b> miles de consultas por segundo vs cientos de transacciones.</li><li><b>Estándares:</b> el directorio debe cumplirlos estrictamente porque lo usan muchas aplicaciones; la base general usa variantes de SQL.</li></ul><p><b>Ejemplo:</b> el nombre de una impresora cambia una vez al año, pero se busca cientos de veces por día.</p>"
  },
  {
   "id": "m2-d05",
   "seccion": "m2-s16",
   "real": "MOD 4a–b",
   "pregunta": "a) Pasos para agregar un Domain Controller a un dominio existente, en un sitio con conectividad limitada. b) Métodos para actualizar a Windows Server 2012 desde Windows 2008, 2003 y 2000.",
   "modelo": "<p><b>a) Instalación diferida (IFM).</b> Se usa cuando la red no asegura una replicación limpia (enlaces WAN). 1) En el DC con la base completa se genera la foto: <code>Ntdsutil</code> → <code>Activate instance ntds</code> → <code>Ifm</code> → <code>Create sysvol full c:\\ifm</code>. 2) Se lleva el archivo al servidor nuevo. 3) En el servidor nuevo se instala el rol con Server Manager, se configura y en el asistente se elige <b>Install from Media</b>, indicando el camino de la foto.</p><p><b>b)</b> Desde 2003 o 2008, dos opciones: actualizar sobre un servidor existente 2008/2008 R2 (dominios con 2008; conserva aplicativos y dll), o introducir un servidor 2012 nuevo y promoverlo a DC (dominios con 2003 y 2008). Siempre se dan de baja los DC viejos y se transfieren los FSMO al nuevo. Desde 2000 el material no dice nada; agregado: 2012 no admite DC con 2000, así que primero hay que pasar a 2003 o 2008.</p>"
  },
  {
   "id": "m2-d06",
   "seccion": "m2-s18",
   "real": "R24-T1 y R24-T2 D4 (40 p)",
   "pregunta": "Empresa multinacional con casa central en Nueva York y oficinas en México, Bruselas y Tokio. Cada región con su dominio propio; minimizar tráfico WAN; tolerancia a fallas en cada ciudad; inicio de sesión eficiente; perfiles para Consultores, Gerentes e Ingenieros de Campo en cada ciudad, y Gerentes, Administrativos y Supervisores de Región en la central. a) Diseñe el esquema completo de AD (física y lógica). b) Cantidad y ubicación de DC. c) Roles de los maestros de operaciones.",
   "modelo": "<p><b>a) Lógica:</b> un bosque; dominio raíz <code>empresa.com</code> en Nueva York y un dominio por región: <code>latam.empresa.com</code>, <code>europa.empresa.com</code>, <code>asia.empresa.com</code> (un árbol de 4 dominios, todos confían entre sí). En cada dominio, OU por perfil (Consultores, Gerentes, Ingenieros de Campo; en la central Gerentes, Administrativos, Supervisores de Región) para delegar y aplicar GPO. <b>Física:</b> cada ciudad es un sitio unido por enlaces WAN.</p><p><b>b)</b> Dos DC por dominio en su ciudad (tolerancia a fallas): 8 DC. La replicación de cada dominio queda en su región porque el dominio es límite de replicación (menos tráfico WAN). Un Catálogo Global en cada ciudad para que el inicio de sesión no cruce el WAN.</p><p><b>c)</b> Schema master y Domain naming master en un DC de Nueva York (roles del bosque). PDC emulator, RID master e Infrastructure master en un DC de cada dominio, en su ciudad. Total 2 + 3 × 4 = 14 roles.</p>"
  }
 ]
});
