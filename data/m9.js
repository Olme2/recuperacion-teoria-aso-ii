ASO.addUnit({
 "id": 9,
 "titulo": "Parcial 1 corregido",
 "corto": "Parcial 1",
 "fuente": "Clases de consulta, diciembre 2026",
 "peso": 3,
 "intro": "<p>Las preguntas del Primer Parcial que el profe corrigió en la consulta, con su porqué, y las reglas que dijo para el recuperatorio. Empezá acá: el recuperatorio va a ser “muy, muy parecido”.</p>",
 "secciones": [
  {
   "id": "m9-s1",
   "titulo": "Cómo es el recuperatorio y cómo corrige el profe",
   "estrellas": 3,
   "pags": "consultas",
   "html": "<p>Esto responde la pregunta que más te complicó: <b>cuántas opciones marcar</b>. Todo sale de lo que dijo el profe en las dos consultas.</p><h4>Formato</h4><ul><li>“La idea de la recuperación es algo muy, muy parecido a lo que fue el primer parcial, corto, medianamente rápido.” ¿Multiple choice? “Sí, casi con seguridad.”</li><li>Copia el estilo de los exámenes de certificación de Microsoft y Cisco: te pregunta “cuál…” y <b>no te dice cuántas son correctas</b>. “Se supone que ahí es donde vos aplicás el máximo de lo que sabés sobre ese punto.” A diferencia de Microsoft, no distingue con redondel o cuadrado si hay una o varias.</li><li>Según lo que dijo, a diferencia de esos exámenes, acá una respuesta mal <b>no resta</b>. Igual cada pregunta se corrige completa: si marcás una de más, la pregunta está mal.</li><li>Los temas tienen la misma dificultad: “trato de no ser injusto”.</li></ul><h4>Cuántas son correctas: lo que pasó en el Primer Parcial</h4><div class=\"tbl\"><table><thead><tr><th>Pregunta</th><th>Correctas</th></tr></thead><tbody><tr><td>Switch virtual (interno)</td><td>1 de 4</td></tr><tr><td>Catálogo Global</td><td>1 de 4</td></tr><tr><td>RAID: objetivo</td><td>1 de 4</td></tr><tr><td>GPO: dónde se almacenan GPC y GPT</td><td>1 de 4</td></tr><tr><td>Hipervisor tipo 1</td><td>1 de 4</td></tr><tr><td>Server Core: herramientas locales</td><td>1 de 4 (“Era una sola, esa.”)</td></tr><tr><td>Políticas distintas por sector</td><td>1 de 4 (“La C es la única que está bien”)</td></tr><tr><td>Registro DNS que resuelve una IP</td><td>2 (A y AAAA)</td></tr><tr><td>DHCP</td><td>2 de 4</td></tr><tr><td>Cuenta de usuario</td><td>3 de 5</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p><b>Lo más frecuente fue UNA sola correcta.</b> Los errores que el profe corrigió en la consulta fueron casi todos por marcar de más: una opción “por las dudas” (el bosque en la de políticas), o una segunda porque “como era la o las, deben ser varias” (Server Core). Que diga “la o las” no significa que haya más de una.</p></div><h4>Reglas para decidir cada opción (dichas por el profe)</h4><ul><li><b>Lo preguntado es lo que dijo en clase</b>: “todo lo que está preguntado acá, salvo excepciones que les pedí que estudien un poquito, es lo que yo me he cansado de decir en las clases”.</li><li><b>Incompleto o mal expresado = incorrecta</b>: “está mal expresado —bueno, obviamente que a propósito— y no solo mal expresado, está incompleto”.</li><li><b>Verdadero pero no es lo que se pregunta = no se marca</b>: “Es verdad que vos podés crear unidades lógicas de almacenamiento, pero no necesitás RAID”; “hermoso un árbol de dominio, pero no es lo que te pide esto”.</li><li><b>Absolutos sospechosos</b>: “exclusivamente”, “en todos los casos”, “a todos los equipos”, “la única herramienta”, “nunca”. En el parcial, todas las opciones con esas palabras eran falsas.</li><li><b>Contradicción con el caso = incorrecta</b>: si el enunciado pide conectarse a un RADIUS externo y la opción dice que “debe evitar conectarse a un servidor RADIUS externo”, “esa no va”.</li><li><b>Casos concretos, no hipótesis</b>: “la idea en este tipo de evaluaciones es no entrar a divagar, es presentar casos concretos donde uno, en base a lo que sabe y un poquito de sentido común, dice va por aquí o va para allá”. No busques el contraejemplo rebuscado.</li></ul><h4>Método para cada pregunta</h4><ul><li>Leé el enunciado y decidí qué pide exactamente: función, componente, herramienta, objetivo.</li><li>Juzgá cada opción sola, como verdadera o falsa, <b>y</b> si responde lo que se pide.</li><li>Marcá solo las que cumplen las dos cosas. Si queda una sola, es una sola: no agregues otra por las dudas.</li></ul>"
  },
  {
   "id": "m9-s2",
   "titulo": "Active Directory: Catálogo Global, cuenta de usuario y políticas por sector",
   "estrellas": 3,
   "pags": "consulta 1",
   "html": "<h4>Catálogo Global</h4><p>“Una organización tiene varios dominios dentro de un mismo bosque Active Directory. Una aplicación necesita buscar usuarios de cualquiera de esos dominios sin tener que consultar individualmente a cada uno de ellos. ¿Qué componente está diseñado para facilitar esa búsqueda?”</p><div class=\"tbl\"><table><thead><tr><th>Opción</th><th>Corrección</th><th>Por qué (palabras del profe)</th></tr></thead><tbody><tr><td>El Catálogo Global, que se puede configurar en cualquier controlador de dominio de cualquier dominio del bosque y contiene información sobre los objetos de todos los dominios del bosque</td><td>✔ correcta</td><td>“Sin lugar a duda es esa.”</td></tr><tr><td>El dominio raíz del bosque, que es un maestro de operaciones con el rol de Schema Master y tiene la versión completa de la base de AD replicada en todos los controladores…</td><td>✘ incorrecta</td><td>“Eso es mentira… el límite de replicación es el dominio.”</td></tr><tr><td>“El primer servidor…” (texto incompleto en la grabación)</td><td>✘ incorrecta</td><td>“Primer servidor nada que ver.”</td></tr><tr><td>“El archivo SYSVOL…” (texto incompleto)</td><td>✘ incorrecta</td><td>“Nada que ver.”</td></tr></tbody></table></div><h4>Cuenta de usuario (encierre las verdaderas)</h4><div class=\"tbl\"><table><thead><tr><th>Afirmación</th><th>Corrección</th><th>Por qué</th></tr></thead><tbody><tr><td>Una cuenta de usuario del dominio permite asignar permisos en una carpeta, como así también permite que el usuario pueda iniciar sesión en un servidor de escritorio remoto</td><td>✔ correcta</td><td>“Verdad.”</td></tr><tr><td>…permite asignar permisos NTFS sobre una carpeta, pero no permite asignar permisos de carpeta compartida</td><td>✘ incorrecta</td><td>“Mentira de aquí a Bolivia. Es grosera esa mentira.”</td></tr><tr><td>…no puede ser agregada directamente al grupo… (el final no se oye)</td><td>✘ incorrecta</td><td>“Otra mentira grosera, hemos visto clases enteras de eso.”</td></tr><tr><td>…permite configurar desde qué equipo cliente y cuántas horas al día</td><td>✔ correcta</td><td>“Totalmente verdad.”</td></tr><tr><td>La contraseña puede no expirar nunca, como así también un usuario del dominio con privilegios de administrador puede deshabilitarla</td><td>✔ correcta</td><td>“Es verdad… lo cual es verdad.”</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>Es la misma pregunta de 2025 con las opciones casi iguales: <b>3 correctas de 5</b>. Fijate que en 2025 la opción decía que la cuenta “no puede ser deshabilitada por el Administrator” (falsa); ahora dice que un administrador “puede deshabilitarla” (verdadera). Cambia una palabra y cambia todo.</p></div><h4>Políticas distintas por sector</h4><p>“Una empresa necesita que a los usuarios temporales se les bloquee la cuenta luego del tercer inicio de sesión fallido, a los de Administración luego de cinco, y que los empleados del Data Center usen una clave de al menos 10 caracteres. ¿Qué componente o componentes de Active Directory recomienda implementar?”</p><div class=\"tbl\"><table><thead><tr><th>Opción</th><th>Corrección</th><th>Por qué</th></tr></thead><tbody><tr><td>El bosque, porque permite agrupar directamente las cuentas en un dominio de cuentas y asignarles políticas individuales</td><td>✘ incorrecta</td><td>“Esas políticas individuales no atraviesan el bosque… está mal expresado y está incompleto.”</td></tr><tr><td>Un árbol de dominio donde en cada dominio se apliquen las políticas solicitadas</td><td>✘ incorrecta</td><td>“Hermoso un árbol de dominio, pero no es lo que te pide esto.”</td></tr><tr><td>Unidades organizacionales, para aplicar políticas distintas de acuerdo a las necesidades de los usuarios (texto reconstruido)</td><td>✔ correcta</td><td>“La C es la única que está bien ahí.”</td></tr><tr><td>Crear un grupo global de dominio por cada necesidad</td><td>✘ incorrecta</td><td>“Nada que ver.” (En la consulta 2: las políticas se aplican a cuentas de usuario y de computadora, no a grupos.)</td></tr></tbody></table></div><div class=\"agregado\"><b>Agregado</b><p>Para el examen: OU, como dijo el profe. Técnicamente, las políticas de contraseña y de bloqueo de las cuentas de dominio aplicadas por GPO solo rigen a nivel dominio; para valores distintos por grupo de usuarios Windows usa las Fine-Grained Password Policies. Es un punto donde el profe y la documentación de Microsoft no coinciden: respondé lo del profe.</p></div><h4>Relaciones de confianza (quiz de clase, consulta 2)</h4><p>“Los dominios pertenecientes a un árbol por defecto confían en los dominios pertenecientes a los otros árboles definidos en el bosque.” → “Es verdadera, claro.” Las confianzas se crean automáticamente al instalar, son bidireccionales y transitivas, se pueden eliminar manualmente desde la interfaz gráfica o con comandos, y por defecto solo el administrador del dominio raíz puede agregar dominios hijos o árboles nuevos.</p>"
  },
  {
   "id": "m9-s3",
   "titulo": "Servicios: DHCP, DNS y Server Core",
   "estrellas": 3,
   "pags": "consulta 1",
   "html": "<h4>DHCP (cuál o cuáles son verdaderas)</h4><div class=\"tbl\"><table><thead><tr><th>Afirmación</th><th>Corrección</th><th>Por qué</th></tr></thead><tbody><tr><td>Un servidor con rol de DHCP con un ámbito bien configurado (direcciones, máscara, puerta de enlace) para activar está listo para entregar direcciones IP a los clientes</td><td>✘ incorrecta</td><td>“Además de configurar todo eso, lo tenés que activar y lo tenés que autorizar dentro de Active Directory.”</td></tr><tr><td>Un servidor de DHCP dispone de estadísticas de uso tanto a nivel servidor como a nivel ámbito</td><td>✔ correcta</td><td>“Esa sí es verdad.”</td></tr><tr><td>Permite reservar una IP para una impresora de red indicando su MAC y otra IP distinta para el servidor de archivos indicando la MAC del servidor</td><td>✔ correcta</td><td>“Esa está bien.”</td></tr><tr><td>Puede entregar direcciones IP en forma segura encriptando… (final incompleto)</td><td>✘ incorrecta</td><td>“No.”</td></tr></tbody></table></div><h4>Registro DNS que resuelve una dirección IP</h4><div class=\"tbl\"><table><thead><tr><th>Registro</th><th>Corrección</th><th>Por qué</th></tr></thead><tbody><tr><td>A</td><td>✔ correcta</td><td>Resuelve una IP versión 4.</td></tr><tr><td>AAAA</td><td>✔ correcta</td><td>Resuelve una IP versión 6. “Son los únicos dos registros que… te resuelven una dirección IP hacia un nombre de host dado.”</td></tr><tr><td>SOA</td><td>✘ incorrecta</td><td>Start of Authority: da la autoridad de la zona.</td></tr><tr><td>NS</td><td>✘ incorrecta</td><td>“Te va a dar la IP del servidor de nombre.”</td></tr><tr><td>MX</td><td>✘ incorrecta</td><td>“Te da la IP de un servidor de mail.”</td></tr><tr><td>PTR</td><td>✘ incorrecta</td><td>Operación inversa, va debajo de la zona <code>in-addr.arpa</code>; muy usado con <code>nslookup</code> para diagnóstico.</td></tr></tbody></table></div><div class=\"agregado\"><b>Agregado</b><p>Al explicar PTR el profe dijo “yo te doy el nombre y quiero la IP”, pero PTR hace lo inverso: de la IP al nombre (por eso “operación inversa” e <code>in-addr.arpa</code>, como él mismo dijo antes). Las opciones exactas de esta pregunta no se oyen en la grabación; la tabla las reconstruye a partir de los registros que el profe fue descartando.</p></div><h4>Server Core: herramientas para configurar localmente</h4><p>“Un administrador instala Windows Server 2012 formato Server Core en un servidor con recursos de hardware limitados. Necesita configurar el nombre del servidor, los parámetros de red y las actualizaciones automáticas. ¿Qué herramienta o herramientas puede utilizar para realizar las tareas localmente?”</p><div class=\"tbl\"><table><thead><tr><th>Opción</th><th>Corrección</th><th>Por qué</th></tr></thead><tbody><tr><td>Una opción con Server Manager (texto mal grabado)</td><td>✘ incorrecta</td><td>“Server Manager es una herramienta netamente gráfica.”</td></tr><tr><td>sconfig y CMD para configurar…</td><td>✔ correcta</td><td>“Está bien, esa sí… Era una sola, esa.”</td></tr><tr><td>Active Directory Users and Computers…</td><td>✘ incorrecta</td><td>“Mentira, eso es gráfico.”</td></tr><tr><td>Windows PowerShell ISE es la única herramienta disponible…</td><td>✘ incorrecta</td><td>“Mentira. Windows PowerShell ISE… es gráfica.”</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>El alumno marcó también una segunda opción “porque como era la o las, deben ser varias”. El profe: “No, ninguna de…”. En Server Core no hay herramientas gráficas locales; PowerShell (sin ISE) y sconfig sí.</p></div>"
  },
  {
   "id": "m9-s4",
   "titulo": "Almacenamiento y GPO: RAID y dónde se guarda una GPO",
   "estrellas": 3,
   "pags": "consulta 1",
   "html": "<h4>¿Cuáles son los objetivos principales de la tecnología RAID en un servidor?</h4><div class=\"tbl\"><table><thead><tr><th>Opción</th><th>Corrección</th><th>Por qué</th></tr></thead><tbody><tr><td>Combinar discos físicos para proporcionar tolerancia a fallas y, según la configuración, mejorar el rendimiento</td><td>✔ correcta</td><td>“El objetivo principal es combinar discos…”</td></tr><tr><td>Permitir la creación de unidades lógicas de almacenamiento…</td><td>✘ incorrecta</td><td>“Es verdad que podés crear unidades lógicas, pero no necesitás RAID.”</td></tr><tr><td>Combinar discos para tolerancia a fallas sabiendo que en todos los casos se pierde el 33 %…</td><td>✘ incorrecta</td><td>“Mentira que en todos los casos se pierde el 33 %… en espejo se pierde 50.”</td></tr><tr><td>Combinar discos para tolerancia a fallas y permitir snapshots de las particiones para restaurarlas</td><td>✘ incorrecta</td><td>“Para hacer snapshot tampoco hace falta tener RAID.”</td></tr></tbody></table></div><div class=\"agregado\"><b>Agregado</b><p>Al leer la correcta el profe agregó “que es el RAID 0”, pero RAID 0 (striping) no da tolerancia a fallas. Para el examen vale la opción tal como está escrita: tolerancia a fallas y, según la configuración, rendimiento.</p></div><h4>¿Cómo se almacenan los componentes de una GPO?</h4><div class=\"tbl\"><table><thead><tr><th>Opción</th><th>Corrección</th><th>Por qué</th></tr></thead><tbody><tr><td>Tanto el Group Policy Container como el Group Policy Template se almacenan exclusivamente en SYSVOL</td><td>✘ incorrecta</td><td>“Mentira.”</td></tr><tr><td>El Group Policy Container se almacena en Active Directory y el Group Policy Template en SYSVOL</td><td>✔ correcta</td><td>“Eso es verdad.”</td></tr><tr><td>El Group Policy Container se almacena en el equipo cliente…</td><td>✘ incorrecta</td><td>“Una tontera.”</td></tr><tr><td>Ambos componentes se almacenan exclusivamente en el equipo donde el administrador crea la GPO</td><td>✘ incorrecta</td><td>“No. Se almacenan… en SYSVOL, que se replica a través de todos los controladores de dominio, y en el Group Policy Container.”</td></tr></tbody></table></div>"
  },
  {
   "id": "m9-s5",
   "titulo": "Acceso a la red y virtualización: RADIUS, hipervisor y switches",
   "estrellas": 3,
   "pags": "consulta 1",
   "html": "<h4>¿Cuál o cuáles son las funciones principales de un servidor RADIUS?</h4><div class=\"tbl\"><table><thead><tr><th>Opción</th><th>Corrección</th><th>Por qué</th></tr></thead><tbody><tr><td>Asignar direcciones IP dinámicas a todos los equipos de la red, incluidos los que se conectan por Access Point</td><td>✘ incorrecta</td><td>“Mentira.” Eso es DHCP, y además dice “todos”.</td></tr><tr><td>Autenticar en su base de datos a los usuarios que se conectan por switches o routers que soportan RADIUS…</td><td>✘ incorrecta</td><td>“Un servidor RADIUS no tiene una base de datos. Nunca.” Es una pasarela hacia AD u otro directorio.</td></tr><tr><td>Administrar centralizadamente la autenticación y la autorización, y llevar estadísticas de las conexiones (texto reconstruido)</td><td>✔ correcta</td><td>“La función principal del RADIUS es administrar centralizadamente la autenticación… y los dejo pasar o no, que es la autorización. Y además… lleva todas las estadísticas.”</td></tr></tbody></table></div><p>El profe describió al RADIUS como “el portero del bar”: todos los equipos (switches, bocas de switch, Access Points) le preguntan a él, él consulta la base configurada (en Microsoft, Active Directory en un controlador de dominio) y deja pasar o no. Conviene ubicarlo <b>en la frontera</b>, no junto al AD, porque también da acceso desde afuera.</p><p>Otra pregunta del parcial (solo se grabó el final): el caso pedía conexiones a un servidor RADIUS externo y una opción decía que “debe evitar conectarse a un servidor RADIUS externo”. “Primero me está diciendo que quiere conexiones a un servidor RADIUS externo, ahora me dice que no… Esa no va.”</p><h4>¿Cuál de las siguientes afirmaciones describe correctamente a un hipervisor tipo 1?</h4><div class=\"tbl\"><table><thead><tr><th>Opción</th><th>Corrección</th></tr></thead><tbody><tr><td>Se ejecuta directamente sobre el hardware y gestiona los sistemas operativos</td><td>✔ correcta</td></tr><tr><td>No permite el aislamiento entre máquinas virtuales</td><td>✘ incorrecta</td></tr><tr><td>Se ejecuta como una aplicación de un sistema operativo</td><td>✘ incorrecta (eso es tipo 2)</td></tr><tr><td>Solo permite ejecutar máquinas virtuales que utilicen el mismo sistema operativo</td><td>✘ incorrecta</td></tr></tbody></table></div><h4>Switch virtual que comunica las VM con el host pero no da salida a la red externa</h4><div class=\"tbl\"><table><thead><tr><th>Opción</th><th>Corrección</th><th>Por qué</th></tr></thead><tbody><tr><td>Switch interno</td><td>✔ correcta</td><td>“Es el que permite comunicar las máquinas virtuales con el host.”</td></tr><tr><td>Switch externo</td><td>✘ incorrecta</td><td>Da salida a la red externa.</td></tr><tr><td>Switch privado</td><td>✘ incorrecta</td><td>“No comunica con el host que está virtualizando.”</td></tr><tr><td>Switch de enrutamiento</td><td>✘ incorrecta</td><td>No es un tipo de switch de Hyper-V; “te comunica con redes externas”.</td></tr></tbody></table></div>"
  }
 ],
 "conexiones": "<ul><li>Cada pregunta remite a su módulo: Catálogo Global, confianzas y cuenta de usuario a M2 y M3; DHCP y DNS a M4; Server Core a M1; RAID a M5; GPO y políticas a M6; RADIUS a M7; hipervisor y switches a M8.</li><li>En cada módulo, la sección “Lo que dijo el profe en las consultas” amplía estos temas, y el quiz “Formato del parcial” trae variantes nuevas.</li></ul>",
 "fidelidad": {
  "fuentes": "Transcripciones de las dos clases de consulta de diciembre de 2026 (corrección del Primer Parcial y consultas generales), hechas con Gemini y revisadas contra el material.",
  "agregado": "Las contradicciones entre lo dicho y la documentación técnica (PTR, RAID 0, políticas de cuenta por OU), en cajas Agregado. Las opciones que la grabación no trae completas están reconstruidas y marcadas en cada pregunta.",
  "huecos": "La grabación empieza con una pregunta de RADIUS ya iniciada (solo se conoce la opción contradictoria). Faltan los enunciados de las preguntas de los otros temas del parcial, que el profe dijo que “dan vuelta a lo mismo”."
 },
 "auditoria": [
  {
   "tema": "Formato y criterios del recuperatorio",
   "seccion": "m9-s1",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: Catálogo Global",
   "seccion": "m9-s2",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: cuenta de usuario",
   "seccion": "m9-s2",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: políticas por sector (OU)",
   "seccion": "m9-s2",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: relaciones de confianza",
   "seccion": "m9-s2",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: DHCP",
   "seccion": "m9-s3",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: registros DNS",
   "seccion": "m9-s3",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: Server Core",
   "seccion": "m9-s3",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: RAID",
   "seccion": "m9-s4",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: GPC y GPT",
   "seccion": "m9-s4",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: funciones de RADIUS",
   "seccion": "m9-s5",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: caso RADIUS externo (fragmento)",
   "seccion": "m9-s5",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: hipervisor tipo 1",
   "seccion": "m9-s5",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: switch virtual",
   "seccion": "m9-s5",
   "estado": "cubierto"
  }
 ],
 "glosario": [],
 "quiz": [
  {
   "id": "m9-q01",
   "seccion": "m9-s5",
   "tema": "Switches virtuales",
   "pide": "cuales",
   "real": "Primer Parcial 2026",
   "sobre": "¿Qué tipo de switch virtual permite la comunicación entre las máquinas virtuales y el servidor de virtualización, pero no establece por sí mismo una conexión a una red externa?",
   "opciones": [
    {
     "t": "Switch interno",
     "v": true
    },
    {
     "t": "Switch externo",
     "v": false
    },
    {
     "t": "Switch privado",
     "v": false
    },
    {
     "t": "Switch de enrutamiento",
     "v": false
    }
   ],
   "explicacion": "El switch interno comunica las máquinas virtuales entre sí y con el host, sin salida a la red física. El externo se asocia a la placa física y sí da salida a la red externa. El privado solo comunica a las máquinas virtuales entre sí: “no comunica con el host que está virtualizando”. El “switch de enrutamiento” no es uno de los tipos de switch virtual de Hyper-V. Una sola correcta."
  },
  {
   "id": "m9-q02",
   "seccion": "m9-s2",
   "tema": "Catálogo Global",
   "pide": "cuales",
   "real": "Primer Parcial 2026 · dos opciones reconstruidas",
   "sobre": "Una organización tiene varios dominios dentro de un mismo bosque de Active Directory. Una aplicación necesita buscar usuarios de cualquiera de esos dominios sin tener que consultar individualmente a cada uno de ellos. ¿Qué componente está diseñado para facilitar esa búsqueda?",
   "opciones": [
    {
     "t": "El Catálogo Global, que se puede configurar en cualquier controlador de dominio de cualquier dominio del bosque y contiene información sobre los objetos de todos los dominios del bosque.",
     "v": true
    },
    {
     "t": "El dominio raíz del bosque, que es maestro de operaciones con el rol de Schema Master y tiene la versión completa de la base de datos de Active Directory replicada en todos los controladores del bosque.",
     "v": false
    },
    {
     "t": "El primer servidor instalado en el bosque, porque concentra la información de todos los dominios que se crean después.",
     "v": false
    },
    {
     "t": "El archivo SYSVOL, que se replica en todos los controladores de dominio y contiene los objetos de todos los dominios del bosque.",
     "v": false
    }
   ],
   "explicacion": "El Catálogo Global existe justamente para buscar objetos de todos los dominios del bosque sin consultarlos uno por uno, y puede estar en cualquier DC. La opción del dominio raíz es falsa: “el límite de replicación es el dominio”, así que la base completa no se replica a todos los DC del bosque. El “primer servidor” y el SYSVOL (que guarda GPO y scripts, no los objetos de los dominios) “nada que ver”. Las dos últimas opciones están reconstruidas: la grabación solo trae su comienzo."
  },
  {
   "id": "m9-q03",
   "seccion": "m9-s3",
   "tema": "Registros DNS",
   "pide": "cuales",
   "real": "Primer Parcial 2026 · opciones reconstruidas",
   "sobre": "¿Qué tipo de registro de recursos se utiliza para resolver la dirección IP de un nombre de host?",
   "opciones": [
    {
     "t": "Registro A",
     "v": true
    },
    {
     "t": "Registro AAAA",
     "v": true
    },
    {
     "t": "Registro SOA",
     "v": false
    },
    {
     "t": "Registro NS",
     "v": false
    },
    {
     "t": "Registro MX",
     "v": false
    },
    {
     "t": "Registro PTR",
     "v": false
    }
   ],
   "explicacion": "El registro A resuelve un nombre a una IPv4 y el AAAA a una IPv6: “son los únicos dos registros que… te resuelven una dirección IP hacia un nombre de host dado”. SOA identifica la autoridad de la zona, NS el servidor de nombres y MX el servidor de correo de un dominio. PTR hace la operación inversa (IP → nombre) en la zona in-addr.arpa. Hay dos correctas. El enunciado y la lista exacta de opciones están reconstruidos a partir de los registros que el profe fue descartando."
  },
  {
   "id": "m9-q04",
   "seccion": "m9-s4",
   "tema": "RAID",
   "pide": "cuales",
   "real": "Primer Parcial 2026 · una opción incompleta",
   "sobre": "¿Cuáles son los objetivos principales de la tecnología RAID en un servidor?",
   "opciones": [
    {
     "t": "Combinar discos físicos para proporcionar tolerancia a fallas y, según la configuración, mejorar el rendimiento.",
     "v": true
    },
    {
     "t": "Permitir la creación de unidades lógicas de almacenamiento a partir de los discos instalados en el servidor.",
     "v": false
    },
    {
     "t": "Combinar discos físicos para proporcionar tolerancia a fallas, sabiendo que en todos los casos se pierde el 33 % de la capacidad.",
     "v": false
    },
    {
     "t": "Combinar discos físicos para proporcionar tolerancia a fallas y permitir snapshots de las particiones para restaurarlas cuando sea necesario.",
     "v": false
    }
   ],
   "explicacion": "Solo la primera describe el objetivo del RAID. Crear unidades lógicas es posible, pero no es el objetivo del RAID: “no necesitás RAID” para eso. El “en todos los casos se pierde el 33 %” es un absoluto falso: depende del nivel, y en espejo se pierde el 50 %. Las snapshots tampoco requieren RAID: “le podés hacer snapshot sobre un disco cualquiera”. Las tres incorrectas mezclan algo cierto con algo que no responde o es falso."
  },
  {
   "id": "m9-q05",
   "seccion": "m9-s4",
   "tema": "GPO: GPC y GPT",
   "pide": "cuales",
   "real": "Primer Parcial 2026",
   "sobre": "¿Cuál de las siguientes afirmaciones describe correctamente cómo se almacenan los componentes de una GPO?",
   "opciones": [
    {
     "t": "El Group Policy Container se almacena en Active Directory y el Group Policy Template en SYSVOL.",
     "v": true
    },
    {
     "t": "Tanto el Group Policy Container como el Group Policy Template se almacenan exclusivamente en SYSVOL.",
     "v": false
    },
    {
     "t": "El Group Policy Container se almacena en el equipo cliente y el Group Policy Template en Active Directory.",
     "v": false
    },
    {
     "t": "Ambos componentes se almacenan exclusivamente en el equipo donde el administrador crea la GPO.",
     "v": false
    }
   ],
   "explicacion": "La GPO tiene dos partes: el Group Policy Container (GPC) vive en la base de Active Directory y el Group Policy Template (GPT) en la carpeta SYSVOL, que se replica a todos los controladores de dominio. “Exclusivamente en SYSVOL” es falso porque el GPC está en AD. Que el GPC esté en el equipo cliente es “una tontera”, y guardar todo en el equipo del administrador contradice la replicación entre DC. El final de la tercera opción está reconstruido."
  },
  {
   "id": "m9-q06",
   "seccion": "m9-s5",
   "tema": "RADIUS",
   "pide": "cuales",
   "real": "Primer Parcial 2026 · opción correcta reconstruida",
   "sobre": "¿Cuál o cuáles son las funciones principales de un servidor RADIUS en una infraestructura de acceso a la red?",
   "opciones": [
    {
     "t": "Administrar en forma centralizada la autenticación y la autorización de quienes se conectan a la red, y llevar estadísticas de esas conexiones.",
     "v": true
    },
    {
     "t": "Asignar direcciones IP dinámicas a todos los equipos de la red, incluidos los que se conectan a través de Access Points.",
     "v": false
    },
    {
     "t": "Autenticar en su propia base de datos a los usuarios que se conectan por switches o routers que soportan RADIUS, permitiéndoles transmitir luego de autenticarse.",
     "v": false
    },
    {
     "t": "Reemplazar al controlador de dominio como repositorio de las cuentas de usuario de la organización.",
     "v": false
    }
   ],
   "explicacion": "La función principal del RADIUS es administrar centralizadamente la autenticación y la autorización (“el portero del bar”) y llevar todas las estadísticas. Asignar IP es tarea de DHCP. Autenticar “en su base de datos” es falso: “un servidor RADIUS no tiene una base de datos. Nunca”; consulta la del directorio, que en Microsoft es Active Directory. Por eso tampoco reemplaza al DC. La redacción de la correcta y la cuarta opción están reconstruidas."
  },
  {
   "id": "m9-q07",
   "seccion": "m9-s5",
   "tema": "Hipervisor tipo 1",
   "pide": "cuales",
   "real": "Primer Parcial 2026",
   "sobre": "¿Cuál de las siguientes afirmaciones describe correctamente a un hipervisor tipo 1?",
   "opciones": [
    {
     "t": "Se ejecuta directamente sobre el hardware y gestiona los sistemas operativos invitados.",
     "v": true
    },
    {
     "t": "No permite el aislamiento entre máquinas virtuales.",
     "v": false
    },
    {
     "t": "Se ejecuta como una aplicación dentro de un sistema operativo anfitrión.",
     "v": false
    },
    {
     "t": "Solo permite ejecutar máquinas virtuales que utilicen el mismo sistema operativo.",
     "v": false
    }
   ],
   "explicacion": "El hipervisor tipo 1 (bare metal) corre directamente sobre el hardware y gestiona los sistemas operativos de las máquinas virtuales. Correr como aplicación de un sistema operativo describe al tipo 2. El aislamiento entre máquinas virtuales es una característica básica de la virtualización, así que negarlo es falso, y nada obliga a que todas las VM usen el mismo sistema operativo. Una sola correcta."
  },
  {
   "id": "m9-q08",
   "seccion": "m9-s2",
   "tema": "Cuenta de usuario",
   "pide": "cuales",
   "real": "Primer Parcial 2026 · una opción incompleta",
   "sobre": "Encierre con un círculo la o las letras de las afirmaciones que son verdaderas acerca de la cuenta de usuario del dominio.",
   "opciones": [
    {
     "t": "Permite asignar permisos en una carpeta, como así también permite que el usuario pueda iniciar sesión en un servidor de escritorio remoto.",
     "v": true
    },
    {
     "t": "Permite asignar permisos NTFS sobre una carpeta, pero no permite asignar permisos de carpeta compartida sobre la misma carpeta.",
     "v": false
    },
    {
     "t": "No puede ser agregada directamente al grupo Escritorio Remoto del servidor.",
     "v": false
    },
    {
     "t": "Permite configurar desde qué equipo cliente y en qué horas del día se puede iniciar sesión en el dominio.",
     "v": true
    },
    {
     "t": "Su contraseña puede no expirar nunca, como así también un usuario del dominio con privilegios de administrador puede deshabilitarla.",
     "v": true
    }
   ],
   "explicacion": "Tres verdaderas. La cuenta permite asignar permisos y habilitar el inicio de sesión por escritorio remoto, configurar desde qué equipo y en qué horario inicia sesión (“Log on to” y “Logon hours”), y tener una contraseña que no expire, además de poder ser deshabilitada por un administrador. Decir que no admite permisos de carpeta compartida es “mentira de aquí a Bolivia”, y que no pueda agregarse a un grupo es “otra mentira grosera”. El final de la tercera opción está reconstruido."
  },
  {
   "id": "m9-q09",
   "seccion": "m9-s3",
   "tema": "DHCP",
   "pide": "cuales",
   "real": "Primer Parcial 2026 · una opción incompleta",
   "sobre": "¿Cuál o cuáles son afirmaciones verdaderas acerca del servicio DHCP?",
   "opciones": [
    {
     "t": "Un servidor DHCP dispone de estadísticas de uso tanto a nivel de servidor como a nivel de ámbito.",
     "v": true
    },
    {
     "t": "Un servidor DHCP permite reservar una IP para una impresora de red indicando su MAC y otra IP distinta para el servidor de archivos indicando la MAC del servidor.",
     "v": true
    },
    {
     "t": "Un servidor con el rol DHCP y un ámbito correctamente configurado (direcciones, máscara y puerta de enlace) ya está listo para entregar direcciones IP a los clientes.",
     "v": false
    },
    {
     "t": "Un servidor DHCP puede entregar las direcciones IP en forma segura, encriptando la comunicación con los clientes.",
     "v": false
    }
   ],
   "explicacion": "Las estadísticas por servidor y por ámbito existen, y las reservas se hacen por MAC (una por equipo): esas dos son verdaderas. La opción del ámbito configurado es falsa por incompleta: “además de configurar todo eso, lo tenés que activar y lo tenés que autorizar dentro de Active Directory”. DHCP no entrega las direcciones encriptando la comunicación. Dos correctas; el alumno que marcó también la del ámbito perdió la pregunta."
  },
  {
   "id": "m9-q10",
   "seccion": "m9-s3",
   "tema": "Server Core",
   "pide": "cuales",
   "real": "Primer Parcial 2026 · una opción mal grabada",
   "sobre": "Un administrador instala Windows Server 2012 formato Server Core en un servidor con recursos de hardware limitados. Necesita configurar el nombre del servidor, los parámetros de red y las actualizaciones automáticas. ¿Qué herramienta o herramientas puede utilizar para realizar las tareas localmente?",
   "opciones": [
    {
     "t": "sconfig y la línea de comandos (CMD).",
     "v": true
    },
    {
     "t": "Windows PowerShell junto con Server Manager, ejecutados localmente en el Server Core.",
     "v": false
    },
    {
     "t": "Active Directory Users and Computers, que permite configurar el nombre y la red del servidor.",
     "v": false
    },
    {
     "t": "Windows PowerShell ISE, que es la única herramienta disponible para implementar estas tareas en Server Core.",
     "v": false
    }
   ],
   "explicacion": "Era una sola: sconfig y CMD funcionan localmente en Server Core y alcanzan para nombre, red y actualizaciones. Server Manager “es una herramienta netamente gráfica”, así que la opción que lo incluye es falsa aunque mencione PowerShell. ADUC también es gráfica y además no configura la red del servidor. PowerShell ISE “es gráfica”, y “la única” es un absoluto falso. La redacción de la segunda opción está reconstruida: la grabación es confusa."
  },
  {
   "id": "m9-q11",
   "seccion": "m9-s2",
   "tema": "Políticas por sector",
   "pide": "cuales",
   "real": "Primer Parcial 2026 · opción correcta reconstruida",
   "sobre": "Una empresa necesita que a los usuarios temporales se les bloquee la cuenta luego del tercer inicio de sesión fallido, a los del sector Administración luego de cinco intentos fallidos, y que los empleados del Data Center usen una clave de al menos 10 caracteres. ¿Qué componente o componentes de Active Directory recomienda implementar?",
   "opciones": [
    {
     "t": "Unidades organizacionales, aplicando políticas distintas de acuerdo a las necesidades de cada grupo de usuarios.",
     "v": true
    },
    {
     "t": "El bosque, porque permite agrupar directamente las cuentas en un dominio de cuentas y asignarles políticas individuales.",
     "v": false
    },
    {
     "t": "Un árbol de dominio, donde en cada dominio se apliquen las políticas solicitadas.",
     "v": false
    },
    {
     "t": "Un grupo global de dominio por cada necesidad, asignándole a cada grupo la política correspondiente.",
     "v": false
    }
   ],
   "explicacion": "Según el profe, la única correcta es la de las unidades organizacionales: se ponen las cuentas en OU distintas y a cada una se le enlaza su política. El bosque es falso: “esas políticas individuales no atraviesan el bosque”, y la frase “está mal expresada y está incompleta”. El árbol de dominio “no es lo que te pide esto”. El grupo global es falso porque las políticas se aplican a cuentas de usuario y de computadora, no a grupos. Ojo: técnicamente Microsoft resuelve esto con Fine-Grained Password Policies (ver la sección)."
  },
  {
   "id": "m9-q12",
   "seccion": "m9-s2",
   "tema": "Relaciones de confianza",
   "pide": "cuales",
   "real": "Quiz de clase (consulta 2)",
   "sobre": "¿Cuál o cuáles son afirmaciones verdaderas acerca de las relaciones de confianza en un bosque de Active Directory?",
   "opciones": [
    {
     "t": "Los dominios pertenecientes a un árbol por defecto confían en los dominios pertenecientes a los otros árboles definidos en el bosque.",
     "v": true
    },
    {
     "t": "Por defecto son bidireccionales y transitivas, y se establecen automáticamente al instalar los dominios.",
     "v": true
    },
    {
     "t": "Cualquier administrador de un dominio puede agregar por defecto un árbol nuevo al bosque.",
     "v": false
    },
    {
     "t": "Son unidireccionales: el dominio hijo confía en el dominio padre, pero el padre no confía en el hijo.",
     "v": false
    }
   ],
   "explicacion": "La primera es la afirmación del quiz de clase y el profe la confirmó: “Es verdadera, claro”. Las confianzas son bidireccionales y transitivas (“si A confía en B y B confía en C, A confía en C”) y se crean automáticamente al instalar. Por defecto, solo el administrador del dominio raíz del bosque puede agregar dominios hijos o árboles nuevos. Y no son unidireccionales: el padre confía en los hijos y los hijos en el padre (“y viceversa”)."
  }
 ],
 "desarrollo": []
});
