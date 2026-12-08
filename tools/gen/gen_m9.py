#!/usr/bin/env python3
# Unidad 9 del hub de recuperatorio: "Parcial 1 corregido".
# Fuente: transcripciones de las dos clases de consulta (calibracion-rec/consulta1-correccion-parcial.md
# y consulta2-general.md). Las opciones que la transcripción no trae completas se marcan como reconstruidas.
import json, os

def P(t): return f"<p>{t}</p>"
def UL(*i): return "<ul>" + "".join(f"<li>{x}</li>" for x in i) + "</ul>"
def H4(t): return f"<h4>{t}</h4>"
def TR(t, prevista=False):
    rot = "Así lo tomaría la cátedra" if prevista else "Así lo toma la cátedra"
    return f'<div class="trampa"><b>{rot}</b><p>{t}</p></div>'
def AGR(t): return f'<div class="agregado"><b>Agregado</b><p>{t}</p></div>'
def TBL(head, rows):
    h = "".join(f"<th>{x}</th>" for x in head)
    b = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows)
    return f'<div class="tbl"><table><thead><tr>{h}</tr></thead><tbody>{b}</tbody></table></div>'
OK, NO = "✔ correcta", "✘ incorrecta"

S = []
def sec(i, titulo, est, pags, *html):
    S.append({"id": f"m9-s{i}", "titulo": titulo, "estrellas": est, "pags": pags, "html": "".join(html)})

sec(1, "Cómo es el recuperatorio y cómo corrige el profe", 3, "consultas",
    P("Esto responde la pregunta que más te complicó: <b>cuántas opciones marcar</b>. Todo sale de lo que dijo el profe en las dos consultas."),
    H4("Formato"),
    UL("“La idea de la recuperación es algo muy, muy parecido a lo que fue el primer parcial, corto, medianamente rápido.” ¿Multiple choice? “Sí, casi con seguridad.”",
       "Copia el estilo de los exámenes de certificación de Microsoft y Cisco: te pregunta “cuál…” y <b>no te dice cuántas son correctas</b>. “Se supone que ahí es donde vos aplicás el máximo de lo que sabés sobre ese punto.” A diferencia de Microsoft, no distingue con redondel o cuadrado si hay una o varias.",
       "Según lo que dijo, a diferencia de esos exámenes, acá una respuesta mal <b>no resta</b>. Igual cada pregunta se corrige completa: si marcás una de más, la pregunta está mal.",
       "Los temas tienen la misma dificultad: “trato de no ser injusto”."),
    H4("Cuántas son correctas: lo que pasó en el Primer Parcial"),
    TBL(["Pregunta", "Correctas"], [
        ["Switch virtual (interno)", "1 de 4"], ["Catálogo Global", "1 de 4"], ["RAID: objetivo", "1 de 4"],
        ["GPO: dónde se almacenan GPC y GPT", "1 de 4"], ["Hipervisor tipo 1", "1 de 4"],
        ["Server Core: herramientas locales", "1 de 4 (“Era una sola, esa.”)"], ["Políticas distintas por sector", "1 de 4 (“La C es la única que está bien”)"],
        ["Registro DNS que resuelve una IP", "2 (A y AAAA)"], ["DHCP", "2 de 4"], ["Cuenta de usuario", "3 de 5"],
    ]),
    TR("<b>Lo más frecuente fue UNA sola correcta.</b> Los errores que el profe corrigió en la consulta fueron casi todos por marcar de más: una opción “por las dudas” (el bosque en la de políticas), o una segunda porque “como era la o las, deben ser varias” (Server Core). Que diga “la o las” no significa que haya más de una."),
    H4("Reglas para decidir cada opción (dichas por el profe)"),
    UL("<b>Lo preguntado es lo que dijo en clase</b>: “todo lo que está preguntado acá, salvo excepciones que les pedí que estudien un poquito, es lo que yo me he cansado de decir en las clases”.",
       "<b>Incompleto o mal expresado = incorrecta</b>: “está mal expresado —bueno, obviamente que a propósito— y no solo mal expresado, está incompleto”.",
       "<b>Verdadero pero no es lo que se pregunta = no se marca</b>: “Es verdad que vos podés crear unidades lógicas de almacenamiento, pero no necesitás RAID”; “hermoso un árbol de dominio, pero no es lo que te pide esto”.",
       "<b>Absolutos sospechosos</b>: “exclusivamente”, “en todos los casos”, “a todos los equipos”, “la única herramienta”, “nunca”. En el parcial, todas las opciones con esas palabras eran falsas.",
       "<b>Contradicción con el caso = incorrecta</b>: si el enunciado pide conectarse a un RADIUS externo y la opción dice que “debe evitar conectarse a un servidor RADIUS externo”, “esa no va”.",
       "<b>Casos concretos, no hipótesis</b>: “la idea en este tipo de evaluaciones es no entrar a divagar, es presentar casos concretos donde uno, en base a lo que sabe y un poquito de sentido común, dice va por aquí o va para allá”. No busques el contraejemplo rebuscado."),
    H4("Método para cada pregunta"),
    UL("Leé el enunciado y decidí qué pide exactamente: función, componente, herramienta, objetivo.",
       "Juzgá cada opción sola, como verdadera o falsa, <b>y</b> si responde lo que se pide.",
       "Marcá solo las que cumplen las dos cosas. Si queda una sola, es una sola: no agregues otra por las dudas."),
)

sec(2, "Active Directory: Catálogo Global, cuenta de usuario y políticas por sector", 3, "consulta 1",
    H4("Catálogo Global"),
    P("“Una organización tiene varios dominios dentro de un mismo bosque Active Directory. Una aplicación necesita buscar usuarios de cualquiera de esos dominios sin tener que consultar individualmente a cada uno de ellos. ¿Qué componente está diseñado para facilitar esa búsqueda?”"),
    TBL(["Opción", "Corrección", "Por qué (palabras del profe)"], [
        ["El Catálogo Global, que se puede configurar en cualquier controlador de dominio de cualquier dominio del bosque y contiene información sobre los objetos de todos los dominios del bosque", OK, "“Sin lugar a duda es esa.”"],
        ["El dominio raíz del bosque, que es un maestro de operaciones con el rol de Schema Master y tiene la versión completa de la base de AD replicada en todos los controladores…", NO, "“Eso es mentira… el límite de replicación es el dominio.”"],
        ["“El primer servidor…” (texto incompleto en la grabación)", NO, "“Primer servidor nada que ver.”"],
        ["“El archivo SYSVOL…” (texto incompleto)", NO, "“Nada que ver.”"],
    ]),
    H4("Cuenta de usuario (encierre las verdaderas)"),
    TBL(["Afirmación", "Corrección", "Por qué"], [
        ["Una cuenta de usuario del dominio permite asignar permisos en una carpeta, como así también permite que el usuario pueda iniciar sesión en un servidor de escritorio remoto", OK, "“Verdad.”"],
        ["…permite asignar permisos NTFS sobre una carpeta, pero no permite asignar permisos de carpeta compartida", NO, "“Mentira de aquí a Bolivia. Es grosera esa mentira.”"],
        ["…no puede ser agregada directamente al grupo… (el final no se oye)", NO, "“Otra mentira grosera, hemos visto clases enteras de eso.”"],
        ["…permite configurar desde qué equipo cliente y cuántas horas al día", OK, "“Totalmente verdad.”"],
        ["La contraseña puede no expirar nunca, como así también un usuario del dominio con privilegios de administrador puede deshabilitarla", OK, "“Es verdad… lo cual es verdad.”"],
    ]),
    TR("Es la misma pregunta de 2025 con las opciones casi iguales: <b>3 correctas de 5</b>. Fijate que en 2025 la opción decía que la cuenta “no puede ser deshabilitada por el Administrator” (falsa); ahora dice que un administrador “puede deshabilitarla” (verdadera). Cambia una palabra y cambia todo."),
    H4("Políticas distintas por sector"),
    P("“Una empresa necesita que a los usuarios temporales se les bloquee la cuenta luego del tercer inicio de sesión fallido, a los de Administración luego de cinco, y que los empleados del Data Center usen una clave de al menos 10 caracteres. ¿Qué componente o componentes de Active Directory recomienda implementar?”"),
    TBL(["Opción", "Corrección", "Por qué"], [
        ["El bosque, porque permite agrupar directamente las cuentas en un dominio de cuentas y asignarles políticas individuales", NO, "“Esas políticas individuales no atraviesan el bosque… está mal expresado y está incompleto.”"],
        ["Un árbol de dominio donde en cada dominio se apliquen las políticas solicitadas", NO, "“Hermoso un árbol de dominio, pero no es lo que te pide esto.”"],
        ["Unidades organizacionales, para aplicar políticas distintas de acuerdo a las necesidades de los usuarios (texto reconstruido)", OK, "“La C es la única que está bien ahí.”"],
        ["Crear un grupo global de dominio por cada necesidad", NO, "“Nada que ver.” (En la consulta 2: las políticas se aplican a cuentas de usuario y de computadora, no a grupos.)"],
    ]),
    AGR("Para el examen: OU, como dijo el profe. Técnicamente, las políticas de contraseña y de bloqueo de las cuentas de dominio aplicadas por GPO solo rigen a nivel dominio; para valores distintos por grupo de usuarios Windows usa las Fine-Grained Password Policies. Es un punto donde el profe y la documentación de Microsoft no coinciden: respondé lo del profe."),
    H4("Relaciones de confianza (quiz de clase, consulta 2)"),
    P("“Los dominios pertenecientes a un árbol por defecto confían en los dominios pertenecientes a los otros árboles definidos en el bosque.” → “Es verdadera, claro.” Las confianzas se crean automáticamente al instalar, son bidireccionales y transitivas, se pueden eliminar manualmente desde la interfaz gráfica o con comandos, y por defecto solo el administrador del dominio raíz puede agregar dominios hijos o árboles nuevos."),
)

sec(3, "Servicios: DHCP, DNS y Server Core", 3, "consulta 1",
    H4("DHCP (cuál o cuáles son verdaderas)"),
    TBL(["Afirmación", "Corrección", "Por qué"], [
        ["Un servidor con rol de DHCP con un ámbito bien configurado (direcciones, máscara, puerta de enlace) para activar está listo para entregar direcciones IP a los clientes", NO, "“Además de configurar todo eso, lo tenés que activar y lo tenés que autorizar dentro de Active Directory.”"],
        ["Un servidor de DHCP dispone de estadísticas de uso tanto a nivel servidor como a nivel ámbito", OK, "“Esa sí es verdad.”"],
        ["Permite reservar una IP para una impresora de red indicando su MAC y otra IP distinta para el servidor de archivos indicando la MAC del servidor", OK, "“Esa está bien.”"],
        ["Puede entregar direcciones IP en forma segura encriptando… (final incompleto)", NO, "“No.”"],
    ]),
    H4("Registro DNS que resuelve una dirección IP"),
    TBL(["Registro", "Corrección", "Por qué"], [
        ["A", OK, "Resuelve una IP versión 4."], ["AAAA", OK, "Resuelve una IP versión 6. “Son los únicos dos registros que… te resuelven una dirección IP hacia un nombre de host dado.”"],
        ["SOA", NO, "Start of Authority: da la autoridad de la zona."], ["NS", NO, "“Te va a dar la IP del servidor de nombre.”"],
        ["MX", NO, "“Te da la IP de un servidor de mail.”"], ["PTR", NO, "Operación inversa, va debajo de la zona <code>in-addr.arpa</code>; muy usado con <code>nslookup</code> para diagnóstico."],
    ]),
    AGR("Al explicar PTR el profe dijo “yo te doy el nombre y quiero la IP”, pero PTR hace lo inverso: de la IP al nombre (por eso “operación inversa” e <code>in-addr.arpa</code>, como él mismo dijo antes). Las opciones exactas de esta pregunta no se oyen en la grabación; la tabla las reconstruye a partir de los registros que el profe fue descartando."),
    H4("Server Core: herramientas para configurar localmente"),
    P("“Un administrador instala Windows Server 2012 formato Server Core en un servidor con recursos de hardware limitados. Necesita configurar el nombre del servidor, los parámetros de red y las actualizaciones automáticas. ¿Qué herramienta o herramientas puede utilizar para realizar las tareas localmente?”"),
    TBL(["Opción", "Corrección", "Por qué"], [
        ["Una opción con Server Manager (texto mal grabado)", NO, "“Server Manager es una herramienta netamente gráfica.”"],
        ["sconfig y CMD para configurar…", OK, "“Está bien, esa sí… Era una sola, esa.”"],
        ["Active Directory Users and Computers…", NO, "“Mentira, eso es gráfico.”"],
        ["Windows PowerShell ISE es la única herramienta disponible…", NO, "“Mentira. Windows PowerShell ISE… es gráfica.”"],
    ]),
    TR("El alumno marcó también una segunda opción “porque como era la o las, deben ser varias”. El profe: “No, ninguna de…”. En Server Core no hay herramientas gráficas locales; PowerShell (sin ISE) y sconfig sí."),
)

sec(4, "Almacenamiento y GPO: RAID y dónde se guarda una GPO", 3, "consulta 1",
    H4("¿Cuáles son los objetivos principales de la tecnología RAID en un servidor?"),
    TBL(["Opción", "Corrección", "Por qué"], [
        ["Combinar discos físicos para proporcionar tolerancia a fallas y, según la configuración, mejorar el rendimiento", OK, "“El objetivo principal es combinar discos…”"],
        ["Permitir la creación de unidades lógicas de almacenamiento…", NO, "“Es verdad que podés crear unidades lógicas, pero no necesitás RAID.”"],
        ["Combinar discos para tolerancia a fallas sabiendo que en todos los casos se pierde el 33 %…", NO, "“Mentira que en todos los casos se pierde el 33 %… en espejo se pierde 50.”"],
        ["Combinar discos para tolerancia a fallas y permitir snapshots de las particiones para restaurarlas", NO, "“Para hacer snapshot tampoco hace falta tener RAID.”"],
    ]),
    AGR("Al leer la correcta el profe agregó “que es el RAID 0”, pero RAID 0 (striping) no da tolerancia a fallas. Para el examen vale la opción tal como está escrita: tolerancia a fallas y, según la configuración, rendimiento."),
    H4("¿Cómo se almacenan los componentes de una GPO?"),
    TBL(["Opción", "Corrección", "Por qué"], [
        ["Tanto el Group Policy Container como el Group Policy Template se almacenan exclusivamente en SYSVOL", NO, "“Mentira.”"],
        ["El Group Policy Container se almacena en Active Directory y el Group Policy Template en SYSVOL", OK, "“Eso es verdad.”"],
        ["El Group Policy Container se almacena en el equipo cliente…", NO, "“Una tontera.”"],
        ["Ambos componentes se almacenan exclusivamente en el equipo donde el administrador crea la GPO", NO, "“No. Se almacenan… en SYSVOL, que se replica a través de todos los controladores de dominio, y en el Group Policy Container.”"],
    ]),
)

sec(5, "Acceso a la red y virtualización: RADIUS, hipervisor y switches", 3, "consulta 1",
    H4("¿Cuál o cuáles son las funciones principales de un servidor RADIUS?"),
    TBL(["Opción", "Corrección", "Por qué"], [
        ["Asignar direcciones IP dinámicas a todos los equipos de la red, incluidos los que se conectan por Access Point", NO, "“Mentira.” Eso es DHCP, y además dice “todos”."],
        ["Autenticar en su base de datos a los usuarios que se conectan por switches o routers que soportan RADIUS…", NO, "“Un servidor RADIUS no tiene una base de datos. Nunca.” Es una pasarela hacia AD u otro directorio."],
        ["Administrar centralizadamente la autenticación y la autorización, y llevar estadísticas de las conexiones (texto reconstruido)", OK, "“La función principal del RADIUS es administrar centralizadamente la autenticación… y los dejo pasar o no, que es la autorización. Y además… lleva todas las estadísticas.”"],
    ]),
    P("El profe describió al RADIUS como “el portero del bar”: todos los equipos (switches, bocas de switch, Access Points) le preguntan a él, él consulta la base configurada (en Microsoft, Active Directory en un controlador de dominio) y deja pasar o no. Conviene ubicarlo <b>en la frontera</b>, no junto al AD, porque también da acceso desde afuera."),
    P("Otra pregunta del parcial (solo se grabó el final): el caso pedía conexiones a un servidor RADIUS externo y una opción decía que “debe evitar conectarse a un servidor RADIUS externo”. “Primero me está diciendo que quiere conexiones a un servidor RADIUS externo, ahora me dice que no… Esa no va.”"),
    H4("¿Cuál de las siguientes afirmaciones describe correctamente a un hipervisor tipo 1?"),
    TBL(["Opción", "Corrección"], [
        ["Se ejecuta directamente sobre el hardware y gestiona los sistemas operativos", OK],
        ["No permite el aislamiento entre máquinas virtuales", NO], ["Se ejecuta como una aplicación de un sistema operativo", NO + " (eso es tipo 2)"],
        ["Solo permite ejecutar máquinas virtuales que utilicen el mismo sistema operativo", NO],
    ]),
    H4("Switch virtual que comunica las VM con el host pero no da salida a la red externa"),
    TBL(["Opción", "Corrección", "Por qué"], [
        ["Switch interno", OK, "“Es el que permite comunicar las máquinas virtuales con el host.”"],
        ["Switch externo", NO, "Da salida a la red externa."], ["Switch privado", NO, "“No comunica con el host que está virtualizando.”"],
        ["Switch de enrutamiento", NO, "No es un tipo de switch de Hyper-V; “te comunica con redes externas”."],
    ]),
)

# ---------------------------- QUIZ (preguntas reales) ----------------------------
Q = []
def q(sec, tema, real, sobre, ops, expl):
    Q.append({"id": f"m9-q{len(Q)+1:02d}", "seccion": f"m9-s{sec}", "tema": tema, "pide": "cuales", "real": real,
              "sobre": sobre, "opciones": [{"t": t, "v": v} for t, v in ops], "explicacion": expl})
V, F = True, False

q(5, "Switches virtuales", "Primer Parcial 2026",
  "¿Qué tipo de switch virtual permite la comunicación entre las máquinas virtuales y el servidor de virtualización, pero no establece por sí mismo una conexión a una red externa?",
  [("Switch interno", V), ("Switch externo", F), ("Switch privado", F), ("Switch de enrutamiento", F)],
  "El switch interno comunica las máquinas virtuales entre sí y con el host, sin salida a la red física. El externo se asocia a la placa física y sí da salida a la red externa. El privado solo comunica a las máquinas virtuales entre sí: “no comunica con el host que está virtualizando”. El “switch de enrutamiento” no es uno de los tipos de switch virtual de Hyper-V. Una sola correcta.")
q(2, "Catálogo Global", "Primer Parcial 2026 · dos opciones reconstruidas",
  "Una organización tiene varios dominios dentro de un mismo bosque de Active Directory. Una aplicación necesita buscar usuarios de cualquiera de esos dominios sin tener que consultar individualmente a cada uno de ellos. ¿Qué componente está diseñado para facilitar esa búsqueda?",
  [("El Catálogo Global, que se puede configurar en cualquier controlador de dominio de cualquier dominio del bosque y contiene información sobre los objetos de todos los dominios del bosque.", V),
   ("El dominio raíz del bosque, que es maestro de operaciones con el rol de Schema Master y tiene la versión completa de la base de datos de Active Directory replicada en todos los controladores del bosque.", F),
   ("El primer servidor instalado en el bosque, porque concentra la información de todos los dominios que se crean después.", F),
   ("El archivo SYSVOL, que se replica en todos los controladores de dominio y contiene los objetos de todos los dominios del bosque.", F)],
  "El Catálogo Global existe justamente para buscar objetos de todos los dominios del bosque sin consultarlos uno por uno, y puede estar en cualquier DC. La opción del dominio raíz es falsa: “el límite de replicación es el dominio”, así que la base completa no se replica a todos los DC del bosque. El “primer servidor” y el SYSVOL (que guarda GPO y scripts, no los objetos de los dominios) “nada que ver”. Las dos últimas opciones están reconstruidas: la grabación solo trae su comienzo.")
q(3, "Registros DNS", "Primer Parcial 2026 · opciones reconstruidas",
  "¿Qué tipo de registro de recursos se utiliza para resolver la dirección IP de un nombre de host?",
  [("Registro A", V), ("Registro AAAA", V), ("Registro SOA", F), ("Registro NS", F), ("Registro MX", F), ("Registro PTR", F)],
  "El registro A resuelve un nombre a una IPv4 y el AAAA a una IPv6: “son los únicos dos registros que… te resuelven una dirección IP hacia un nombre de host dado”. SOA identifica la autoridad de la zona, NS el servidor de nombres y MX el servidor de correo de un dominio. PTR hace la operación inversa (IP → nombre) en la zona in-addr.arpa. Hay dos correctas. El enunciado y la lista exacta de opciones están reconstruidos a partir de los registros que el profe fue descartando.")
q(4, "RAID", "Primer Parcial 2026 · una opción incompleta",
  "¿Cuáles son los objetivos principales de la tecnología RAID en un servidor?",
  [("Combinar discos físicos para proporcionar tolerancia a fallas y, según la configuración, mejorar el rendimiento.", V),
   ("Permitir la creación de unidades lógicas de almacenamiento a partir de los discos instalados en el servidor.", F),
   ("Combinar discos físicos para proporcionar tolerancia a fallas, sabiendo que en todos los casos se pierde el 33 % de la capacidad.", F),
   ("Combinar discos físicos para proporcionar tolerancia a fallas y permitir snapshots de las particiones para restaurarlas cuando sea necesario.", F)],
  "Solo la primera describe el objetivo del RAID. Crear unidades lógicas es posible, pero no es el objetivo del RAID: “no necesitás RAID” para eso. El “en todos los casos se pierde el 33 %” es un absoluto falso: depende del nivel, y en espejo se pierde el 50 %. Las snapshots tampoco requieren RAID: “le podés hacer snapshot sobre un disco cualquiera”. Las tres incorrectas mezclan algo cierto con algo que no responde o es falso.")
q(4, "GPO: GPC y GPT", "Primer Parcial 2026",
  "¿Cuál de las siguientes afirmaciones describe correctamente cómo se almacenan los componentes de una GPO?",
  [("El Group Policy Container se almacena en Active Directory y el Group Policy Template en SYSVOL.", V),
   ("Tanto el Group Policy Container como el Group Policy Template se almacenan exclusivamente en SYSVOL.", F),
   ("El Group Policy Container se almacena en el equipo cliente y el Group Policy Template en Active Directory.", F),
   ("Ambos componentes se almacenan exclusivamente en el equipo donde el administrador crea la GPO.", F)],
  "La GPO tiene dos partes: el Group Policy Container (GPC) vive en la base de Active Directory y el Group Policy Template (GPT) en la carpeta SYSVOL, que se replica a todos los controladores de dominio. “Exclusivamente en SYSVOL” es falso porque el GPC está en AD. Que el GPC esté en el equipo cliente es “una tontera”, y guardar todo en el equipo del administrador contradice la replicación entre DC. El final de la tercera opción está reconstruido.")
q(5, "RADIUS", "Primer Parcial 2026 · opción correcta reconstruida",
  "¿Cuál o cuáles son las funciones principales de un servidor RADIUS en una infraestructura de acceso a la red?",
  [("Administrar en forma centralizada la autenticación y la autorización de quienes se conectan a la red, y llevar estadísticas de esas conexiones.", V),
   ("Asignar direcciones IP dinámicas a todos los equipos de la red, incluidos los que se conectan a través de Access Points.", F),
   ("Autenticar en su propia base de datos a los usuarios que se conectan por switches o routers que soportan RADIUS, permitiéndoles transmitir luego de autenticarse.", F),
   ("Reemplazar al controlador de dominio como repositorio de las cuentas de usuario de la organización.", F)],
  "La función principal del RADIUS es administrar centralizadamente la autenticación y la autorización (“el portero del bar”) y llevar todas las estadísticas. Asignar IP es tarea de DHCP. Autenticar “en su base de datos” es falso: “un servidor RADIUS no tiene una base de datos. Nunca”; consulta la del directorio, que en Microsoft es Active Directory. Por eso tampoco reemplaza al DC. La redacción de la correcta y la cuarta opción están reconstruidas.")
q(5, "Hipervisor tipo 1", "Primer Parcial 2026",
  "¿Cuál de las siguientes afirmaciones describe correctamente a un hipervisor tipo 1?",
  [("Se ejecuta directamente sobre el hardware y gestiona los sistemas operativos invitados.", V),
   ("No permite el aislamiento entre máquinas virtuales.", F),
   ("Se ejecuta como una aplicación dentro de un sistema operativo anfitrión.", F),
   ("Solo permite ejecutar máquinas virtuales que utilicen el mismo sistema operativo.", F)],
  "El hipervisor tipo 1 (bare metal) corre directamente sobre el hardware y gestiona los sistemas operativos de las máquinas virtuales. Correr como aplicación de un sistema operativo describe al tipo 2. El aislamiento entre máquinas virtuales es una característica básica de la virtualización, así que negarlo es falso, y nada obliga a que todas las VM usen el mismo sistema operativo. Una sola correcta.")
q(2, "Cuenta de usuario", "Primer Parcial 2026 · una opción incompleta",
  "Encierre con un círculo la o las letras de las afirmaciones que son verdaderas acerca de la cuenta de usuario del dominio.",
  [("Permite asignar permisos en una carpeta, como así también permite que el usuario pueda iniciar sesión en un servidor de escritorio remoto.", V),
   ("Permite asignar permisos NTFS sobre una carpeta, pero no permite asignar permisos de carpeta compartida sobre la misma carpeta.", F),
   ("No puede ser agregada directamente al grupo Escritorio Remoto del servidor.", F),
   ("Permite configurar desde qué equipo cliente y en qué horas del día se puede iniciar sesión en el dominio.", V),
   ("Su contraseña puede no expirar nunca, como así también un usuario del dominio con privilegios de administrador puede deshabilitarla.", V)],
  "Tres verdaderas. La cuenta permite asignar permisos y habilitar el inicio de sesión por escritorio remoto, configurar desde qué equipo y en qué horario inicia sesión (“Log on to” y “Logon hours”), y tener una contraseña que no expire, además de poder ser deshabilitada por un administrador. Decir que no admite permisos de carpeta compartida es “mentira de aquí a Bolivia”, y que no pueda agregarse a un grupo es “otra mentira grosera”. El final de la tercera opción está reconstruido.")
q(3, "DHCP", "Primer Parcial 2026 · una opción incompleta",
  "¿Cuál o cuáles son afirmaciones verdaderas acerca del servicio DHCP?",
  [("Un servidor DHCP dispone de estadísticas de uso tanto a nivel de servidor como a nivel de ámbito.", V),
   ("Un servidor DHCP permite reservar una IP para una impresora de red indicando su MAC y otra IP distinta para el servidor de archivos indicando la MAC del servidor.", V),
   ("Un servidor con el rol DHCP y un ámbito correctamente configurado (direcciones, máscara y puerta de enlace) ya está listo para entregar direcciones IP a los clientes.", F),
   ("Un servidor DHCP puede entregar las direcciones IP en forma segura, encriptando la comunicación con los clientes.", F)],
  "Las estadísticas por servidor y por ámbito existen, y las reservas se hacen por MAC (una por equipo): esas dos son verdaderas. La opción del ámbito configurado es falsa por incompleta: “además de configurar todo eso, lo tenés que activar y lo tenés que autorizar dentro de Active Directory”. DHCP no entrega las direcciones encriptando la comunicación. Dos correctas; el alumno que marcó también la del ámbito perdió la pregunta.")
q(3, "Server Core", "Primer Parcial 2026 · una opción mal grabada",
  "Un administrador instala Windows Server 2012 formato Server Core en un servidor con recursos de hardware limitados. Necesita configurar el nombre del servidor, los parámetros de red y las actualizaciones automáticas. ¿Qué herramienta o herramientas puede utilizar para realizar las tareas localmente?",
  [("sconfig y la línea de comandos (CMD).", V),
   ("Windows PowerShell junto con Server Manager, ejecutados localmente en el Server Core.", F),
   ("Active Directory Users and Computers, que permite configurar el nombre y la red del servidor.", F),
   ("Windows PowerShell ISE, que es la única herramienta disponible para implementar estas tareas en Server Core.", F)],
  "Era una sola: sconfig y CMD funcionan localmente en Server Core y alcanzan para nombre, red y actualizaciones. Server Manager “es una herramienta netamente gráfica”, así que la opción que lo incluye es falsa aunque mencione PowerShell. ADUC también es gráfica y además no configura la red del servidor. PowerShell ISE “es gráfica”, y “la única” es un absoluto falso. La redacción de la segunda opción está reconstruida: la grabación es confusa.")
q(2, "Políticas por sector", "Primer Parcial 2026 · opción correcta reconstruida",
  "Una empresa necesita que a los usuarios temporales se les bloquee la cuenta luego del tercer inicio de sesión fallido, a los del sector Administración luego de cinco intentos fallidos, y que los empleados del Data Center usen una clave de al menos 10 caracteres. ¿Qué componente o componentes de Active Directory recomienda implementar?",
  [("Unidades organizacionales, aplicando políticas distintas de acuerdo a las necesidades de cada grupo de usuarios.", V),
   ("El bosque, porque permite agrupar directamente las cuentas en un dominio de cuentas y asignarles políticas individuales.", F),
   ("Un árbol de dominio, donde en cada dominio se apliquen las políticas solicitadas.", F),
   ("Un grupo global de dominio por cada necesidad, asignándole a cada grupo la política correspondiente.", F)],
  "Según el profe, la única correcta es la de las unidades organizacionales: se ponen las cuentas en OU distintas y a cada una se le enlaza su política. El bosque es falso: “esas políticas individuales no atraviesan el bosque”, y la frase “está mal expresada y está incompleta”. El árbol de dominio “no es lo que te pide esto”. El grupo global es falso porque las políticas se aplican a cuentas de usuario y de computadora, no a grupos. Ojo: técnicamente Microsoft resuelve esto con Fine-Grained Password Policies (ver la sección).")
q(2, "Relaciones de confianza", "Quiz de clase (consulta 2)",
  "¿Cuál o cuáles son afirmaciones verdaderas acerca de las relaciones de confianza en un bosque de Active Directory?",
  [("Los dominios pertenecientes a un árbol por defecto confían en los dominios pertenecientes a los otros árboles definidos en el bosque.", V),
   ("Por defecto son bidireccionales y transitivas, y se establecen automáticamente al instalar los dominios.", V),
   ("Cualquier administrador de un dominio puede agregar por defecto un árbol nuevo al bosque.", F),
   ("Son unidireccionales: el dominio hijo confía en el dominio padre, pero el padre no confía en el hijo.", F)],
  "La primera es la afirmación del quiz de clase y el profe la confirmó: “Es verdadera, claro”. Las confianzas son bidireccionales y transitivas (“si A confía en B y B confía en C, A confía en C”) y se crean automáticamente al instalar. Por defecto, solo el administrador del dominio raíz del bosque puede agregar dominios hijos o árboles nuevos. Y no son unidireccionales: el padre confía en los hijos y los hijos en el padre (“y viceversa”).")

aud = [("Formato y criterios del recuperatorio", "m9-s1"), ("Parcial 1: Catálogo Global", "m9-s2"), ("Parcial 1: cuenta de usuario", "m9-s2"),
       ("Parcial 1: políticas por sector (OU)", "m9-s2"), ("Consulta: relaciones de confianza", "m9-s2"), ("Parcial 1: DHCP", "m9-s3"),
       ("Parcial 1: registros DNS", "m9-s3"), ("Parcial 1: Server Core", "m9-s3"), ("Parcial 1: RAID", "m9-s4"), ("Parcial 1: GPC y GPT", "m9-s4"),
       ("Parcial 1: funciones de RADIUS", "m9-s5"), ("Parcial 1: caso RADIUS externo (fragmento)", "m9-s5"), ("Parcial 1: hipervisor tipo 1", "m9-s5"),
       ("Parcial 1: switch virtual", "m9-s5")]

unit = {
    "id": 9, "titulo": "Parcial 1 corregido", "corto": "Parcial 1", "fuente": "Clases de consulta, diciembre 2026", "peso": 3,
    "intro": P("Las preguntas del Primer Parcial que el profe corrigió en la consulta, con su porqué, y las reglas que dijo para el recuperatorio. Empezá acá: el recuperatorio va a ser “muy, muy parecido”."),
    "secciones": S,
    "conexiones": UL("Cada pregunta remite a su módulo: Catálogo Global, confianzas y cuenta de usuario a M2 y M3; DHCP y DNS a M4; Server Core a M1; RAID a M5; GPO y políticas a M6; RADIUS a M7; hipervisor y switches a M8.",
                     "En cada módulo, la sección “Lo que dijo el profe en las consultas” amplía estos temas, y el quiz “Formato del parcial” trae variantes nuevas."),
    "fidelidad": {"fuentes": "Transcripciones de las dos clases de consulta de diciembre de 2026 (corrección del Primer Parcial y consultas generales), hechas con Gemini y revisadas contra el material.",
                  "agregado": "Las contradicciones entre lo dicho y la documentación técnica (PTR, RAID 0, políticas de cuenta por OU), en cajas Agregado. Las opciones que la grabación no trae completas están reconstruidas y marcadas en cada pregunta.",
                  "huecos": "La grabación empieza con una pregunta de RADIUS ya iniciada (solo se conoce la opción contradictoria). Faltan los enunciados de las preguntas de los otros temas del parcial, que el profe dijo que “dan vuelta a lo mismo”."},
    "auditoria": [{"tema": t, "seccion": s, "estado": "cubierto"} for t, s in aud],
    "glosario": [],
    "quiz": Q,
    "desarrollo": [],
}
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "data", "m9.js")
open(out, "w", encoding="utf-8").write("ASO.addUnit(" + json.dumps(unit, ensure_ascii=False, indent=1) + ");\n")
print("ok", len(Q), "preguntas")
