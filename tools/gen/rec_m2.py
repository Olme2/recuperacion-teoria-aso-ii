#!/usr/bin/env python3
# Amplía el Módulo 2 (AD DS) para el recuperatorio del 10/12/2026.
# Lee /home/claude/calibracion-rec/base/m2.js, AGREGA (no reescribe) y escribe data/m2.js.
# Fuentes nuevas: consulta1-correccion-parcial.md (P7 Catálogo Global; distractores de P8)
# y consulta2-general.md (consultas 1, 3, 4 y 13). Ver tools/SPEC-rec.md.
import json, os, re, copy

BASE = "/home/claude/calibracion-rec/base/m2.js"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "data", "m2.js")

def cargar(path):
    src = open(path, encoding="utf-8").read().strip()
    m = re.match(r"^ASO\.addUnit\((.*)\);?\s*$", src, re.S)
    return json.loads(m.group(1))

# ---------- helpers HTML ----------
def TRAMPA(txt):
    return f'<div class="trampa"><b>Así lo toma la cátedra</b><p>{txt}</p></div>'
def CONTRA(rotulo, examen, tecnico):
    return (f'<div class="agregado"><b>Agregado · {rotulo}</b>'
            f'<p><b>Para el examen:</b> {examen}</p><p><b>Técnicamente:</b> {tecnico}</p></div>')
def TBL(head, rows):
    h = "".join(f"<th>{x}</th>" for x in head)
    b = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows)
    return f'<div class="tbl"><table><thead><tr>{h}</tr></thead><tbody>{b}</tbody></table></div>'
def UL(*items): return "<ul>" + "".join(f"<li>{i}</li>" for i in items) + "</ul>"
P = lambda t: f"<p>{t}</p>"
H4 = lambda t: f"<h4>{t}</h4>"

# ---------- A. Sección nueva ----------
SP_HTML = "".join([
    P("Las dos consultas de diciembre son la mejor pista del recuperatorio. El profesor dijo que va a ser "
      "“muy, muy parecido a lo que fue el primer parcial, corto, medianamente rápido”, y ante la pregunta de si "
      "volvía a ser multiple choice: “Sí, casi con seguridad”. Acá está todo lo que dijo sobre temas de este módulo, "
      "ordenado por tema."),

    # --- P7 ---
    H4("1. Pregunta 7 del Primer Parcial: el Catálogo Global"),
    P("<b>Enunciado:</b> <i>“[Una] organización tiene varios dominios dentro de un mismo bosque Active Directory. "
      "Una aplicación necesita buscar usuarios de cualquiera de esos dominios, sin tener que consultar individualmente "
      "a cada uno de ellos. ¿Qué componente está diseñado para facilitar esa búsqueda?”</i>"),
    TBL(["Opción (textual)", "¿Correcta?", "Por qué, según el profesor"], [
        ["“Dominio raíz del bosque, que es un maestro de operaciones que tiene el rol de Schema Master y tiene la versión "
         "completa de la base de datos de Active Directory que está replicada en todos los controladores…”",
         "No",
         "“Eso es mentira. Eso es mentira.” La base de datos del dominio no se replica en todo el bosque: "
         "“el límite de replicación es el dominio”."],
        ["“El Catálogo Global, el cual se puede configurar en cualquier controlador de dominio de cualquier dominio del "
         "bosque y contiene la información sobre los objetos de todos los dominios del bosque.”",
         "<b>Sí, la única</b>",
         "“Sin lugar a duda es esa.”"],
        ["“El primer servidor…” (la transcripción sólo conserva el comienzo)",
         "No",
         "“primer servidor nada que ver”."],
        ["“El archivo SYSVOL…” (la transcripción sólo conserva el comienzo)",
         "No",
         "“nada que ver”."],
    ]),
    TRAMPA("Sobre el distractor del dominio raíz: “Eso es mentira. Eso es mentira. Si la base de datos […] de Active "
           "Directory se replica… el límite de replicación es el dominio. Después hay otras partes de la base de datos "
           "que se replican a través del bosque […]. Pero el primer límite de replicación, digamos, es el dominio, "
           "digamos, o sea esa no va.” Lo que engaña: junta tres cosas que suenan bien (dominio raíz, Schema Master, "
           "base completa) en algo que no está diseñado para buscar. El enunciado estaba en singular (“¿Qué componente…?”) "
           "y tenía una sola correcta."),
    P("Cómo se reconoce la correcta: el problema del enunciado (buscar en todos los dominios sin consultar a cada uno) "
      "es exactamente el problema que resuelve el Catálogo Global (§11): objetos de <b>todos</b> los dominios del bosque, "
      "con los atributos más usados en las búsquedas."),

    # --- Confianzas ---
    H4("2. Relaciones de confianza (consulta general)"),
    UL("<b>Padre e hijos:</b> “El dominio padre con los hijos, con todos los hijos, tiene una relación de confianza "
       "bidireccional, es decir que los hijos también la tienen con los padres.” A usuarios del padre se les puede dar "
       "permiso sobre recursos de los hijos, y viceversa.",
       "<b>Entre árboles del mismo bosque:</b> el dominio raíz (el primer dominio del primer árbol del bosque) tiene una "
       "relación de confianza bidireccional con el primer dominio de cada árbol. Se establecen “en forma automática, "
       "predeterminada en el momento de la instalación”, para tener un único logon en todo el bosque.",
       "<b>Transitivas:</b> “por default las relaciones de confianza son bidireccionales y también son transitivas: si A "
       "confía en B y B confía en C, A confía en C bidireccionalmente”. Por eso una cuenta de un dominio de tercer nivel "
       "del árbol A puede, si se le da permiso, acceder a un recurso de un dominio Z de otro árbol.",
       "<b>La confianza no es el permiso:</b> igual hay que darle a la cuenta permisos sobre el recurso del otro dominio; "
       "la confianza es lo que hace posible darlos.",
       "<b>Se pueden eliminar</b> si se consideran innecesarias: “Tanto ingresando a la interfaz gráfica del Server Manager "
       "como también utilizando comandos de Windows PowerShell o comandos del sistema operativo.”",
       "<b>Quién agrega dominios y árboles:</b> los dominios hijos en árboles existentes se instalan con la cuenta "
       "administrador del dominio raíz. “Por default el único que tiene permisos para agregar dominios hijos o para agregar "
       "nuevos árboles en un bosque es el administrador, la cuenta administrador de la raíz de ese bosque.” Es control y "
       "seguridad: “no puede venir cualquiera y colgarse de un árbol de un bosque, por más que sea administrador de ese "
       "dominio”. Después se les puede dar permiso a otros.",
       "<b>Dominio raíz:</b> es el primer dominio que se crea en Active Directory; se crea como primer árbol y en el contexto "
       "del primer bosque."),
    TRAMPA("Afirmación de un quiz de clase (es la misma que P25-T1 6b): “los dominios pertenecientes a un árbol por defecto "
           "confían en los dominios pertenecientes a los otros árboles definidos en el bosque”. Veredicto del profesor: "
           "“Es verdadera, claro.” Y por qué: “La relación de confianza se establece cuando vos lo instalás.” La versión con "
           "“no confían” (P25-T2 6b) es falsa."),
    CONTRA("contradicción: eliminar las confianzas del bosque",
           "las confianzas automáticas se pueden eliminar con la interfaz gráfica o con comandos, como dijo el profesor. "
           "Las preguntas de este hub no dependen de este punto.",
           "las confianzas padre-hijo y de raíz de árbol que crea el bosque son parte de su estructura: la consola "
           "Dominios y confianzas de Active Directory no permite quitarlas, y desaparecen sólo al quitar el dominio. Lo que se "
           "elimina a mano son las confianzas creadas manualmente (externas, de bosque, de acceso directo). Además, la consola "
           "de confianzas es Dominios y confianzas de Active Directory, no el Server Manager (que sólo la abre)."),
    CONTRA("precisión: quién puede agregar dominios",
           "la cuenta administrador del dominio raíz del bosque.",
           "el permiso viene de pertenecer al grupo Enterprise Admins, cuyo miembro por defecto es justamente el "
           "administrador del dominio raíz. No contradice al profesor: lo precisa."),

    # --- FSMO ---
    H4("3. Maestros de operaciones (consulta general)"),
    UL("“Hay dos roles por bosque, tres roles por dominio.” Por bosque: Domain Naming Master y Schema Master (p25, §13).",
       "<b>Qué hay que saber de cada rol:</b> “Lo que significa cada rol”. Para ampliar, el profesor remitió a la bibliografía "
       "que había dado.",
       "<b>Domain Naming Master:</b> “para agregar un nuevo dominio el Domain Naming Master tiene que estar online para "
       "poder actualizar la estructura de ese árbol dentro de ese bosque”, porque “él es el que tiene la estructura de los "
       "árboles y del bosque” y el que permite, según los permisos, colgar el dominio nuevo en su lugar. El dominio nuevo "
       "sigue las reglas de nombres de dominio. Ejemplo: para instalar <code>facet</code> como hijo de <code>edu.ar</code> "
       "(nieto de <code>ar</code>) y formar <code>facet.edu.ar</code>, tiene que estar en línea; “si el rol de Domain Naming "
       "Master no estuviera en línea, bueno, esa operación no se va a poder llevar a cabo”.",
       "<b>PDC Emulator</b> (uno en cada dominio): existe “por compatibilidad hacia atrás”. Antes había un controlador de "
       "dominio primario y controladores secundarios; cuando todos pasaron a ser controladores de dominio, las versiones viejas "
       "siguen buscando un primario, y uno de los DC nuevos emula ese PDC (“por eso dice Emulator”). Lo usan “para sincronizar "
       "la hora”. Las versiones nuevas sincronizan la hora entre todos: le preguntan al DC más cercano, y en último caso el "
       "controlador de dominio del dominio raíz sincroniza con un reloj atómico externo.",
       "<b>RID Master</b> (versión del profesor): un dominio de recursos que le quiere dar permiso sobre, por ejemplo, una "
       "impresora a un usuario de otro dominio le asigna un identificador relativo (RID) que relaciona el recurso con ese "
       "usuario: RID 1 al usuario del dominio B, RID 2 al del dominio C, RID 3 al del dominio F, y así.",
       "<b>Infrastructure Master</b> (versión del profesor): hace falta “para poder mover usuarios entre dominios”. Mantiene "
       "los enlaces relativos: si un usuario con ID 1 en el dominio A pasa al dominio B con ID 8, relaciona los dos ID para "
       "que conserve, si el administrador quiere, accesos que tenía. “El ID es único por dominio”; la relación se guarda en "
       "Active Directory. Los detalles (nuevo identificador, qué permisos hereda) “no es del alcance de la materia”."),
    CONTRA("contradicción: RID Master",
           "si te piden la función del RID Master, la que dio el profesor es el identificador relativo que un dominio de "
           "recursos asigna a un usuario de otro dominio para darle permisos. Él corrige. Las preguntas de este hub no "
           "dependen de este punto.",
           "según Microsoft, el RID Master entrega bloques de RID a los controladores de su dominio, y cada DC usa esos RID "
           "para formar el SID único de cada objeto nuevo (usuario, grupo, equipo) que crea. No asigna identificadores a "
           "usuarios de otros dominios. Es lo que figura en la tabla “Qué hace cada rol” de §13."),
    CONTRA("contradicción: Infrastructure Master",
           "es el rol que hace falta para mover usuarios entre dominios y que relaciona el ID viejo con el nuevo.",
           "según Microsoft, el Infrastructure Master actualiza las referencias a objetos de otros dominios (por ejemplo, un "
           "usuario de otro dominio que es miembro de un grupo de este) cuando ese objeto se renombra o se mueve. El traslado de "
           "una cuenta a otro dominio lo hacen herramientas de migración, y lo que conserva el acceso del identificador viejo "
           "es el historial de SID (sIDHistory)."),
    CONTRA("precisión: PDC Emulator y la hora",
           "el PDC Emulator existe por compatibilidad hacia atrás y se usa para sincronizar la hora. El profesor dijo que lo "
           "buscan “los Windows Server más bajos que 2008”.",
           "los que buscan un PDC son los sistemas anteriores a Active Directory (Windows NT 4.0). En la jerarquía de hora del "
           "bosque, la fuente principal es el PDC Emulator del dominio raíz, que por defecto es el primer DC del bosque, "
           "sincronizado con una fuente externa. Además recibe con prioridad los cambios de contraseña."),

    # --- Replicación ---
    H4("4. Replicación (consulta general y corrección de la pregunta 7)"),
    UL("Todo lo que tiene que ver con roles, pertenencia de los objetos a cada dominio, relaciones de confianza y operaciones "
       "entre roles se guarda en la base de datos de Active Directory, “que se replica a lo largo de todo el bosque. No toda”: "
       "una porción se replica sólo entre los DC del dominio, otra (según el profesor) entre los DC de todos los dominios de un "
       "árbol, y otra entre todos los DC del bosque.",
       "La replicación por default es <b>multimaster</b>: “es en cualquier sentido”, de A a B, de B a A, de A a C, de C a Z, de "
       "Z a A. Hay reglas que deciden cuándo y qué tipo de replicación se dispara. Es lo que permite que un bosque esté "
       "diseminado por el mundo y que su base siga íntegra, con los datos actualizados.",
       "<b>Puede haber delay.</b> Ejemplo del profesor: desde un dominio de Buenos Aires se le pide al administrador de un "
       "dominio de China, del mismo bosque, que le dé permiso a un usuario sobre una impresora láser; el otro ya lo dio, pero "
       "el usuario todavía no puede imprimir. “El delay tiene que ver, bueno, primero que nada con los anchos de banda que se "
       "estén manejando y después con las políticas de replicación que yo las puedo modificar.” Las políticas en detalle no "
       "se vieron en la materia.",
       "En la corrección de la pregunta 7 agregó que hay partes de la base que se replican a través del bosque (mencionó la "
       "infraestructura y el RID Master, “cuando vos desde un dominio das permiso sobre este objeto de este dominio a un "
       "usuario de otro dominio”), “pero el primer límite de replicación, digamos, es el dominio”."),
    CONTRA("contradicción: una porción que se replica “por árbol”",
           "para límites de replicación usá los de las diapositivas: dominio (objetos del dominio y sus OU) y bosque (schema, "
           "configuración y Catálogo Global). El árbol no figura como límite de nada en el material, y así lo tomaron los "
           "parciales (§4 y §7).",
           "Microsoft define las particiones de dominio (se replica en los DC del dominio), de configuración y de schema (en "
           "todos los DC del bosque) y las particiones de aplicación (en los DC que se elijan, por ejemplo las zonas DNS). No "
           "hay ninguna partición que se replique por árbol."),
    CONTRA("contradicción: “siempre sincronizada” y el delay",
           "la p18 dice que los DC mantienen una copia de la base de AD “que es siempre sincronizada”, y el profesor aclaró "
           "que puede haber delay. Si una opción cita la diapositiva, es verdadera; si dice que un cambio se ve al instante en "
           "todos los DC, es falsa.",
           "la replicación de AD converge con el tiempo (la p12 del mismo módulo dice que en un directorio “es aceptable una "
           "inconsistencia temporal”). “Siempre sincronizada” significa que las copias se mantienen al día, no que el cambio "
           "sea instantáneo."),
    CONTRA("precisión: “base de datos relacional”",
           "el profesor llamó a la base de AD “base de datos relacional”. No es algo que haya tomado.",
           "<code>ntds.dit</code> es una base del motor ESE (Extensible Storage Engine) organizada como un directorio "
           "jerárquico, no una base relacional. El propio módulo (p8–14) contrasta el directorio con las bases de datos de "
           "propósito general."),

    # --- SYSVOL ---
    H4("5. SYSVOL (consulta general)"),
    P("En SYSVOL “se almacenan elementos que no caben en la base de datos de Active Directory”. Lo más común son las "
      "directivas de grupo, “la parte de la directiva”, y los archivos de ejecución por lotes que se disparan por política "
      "cuando inicia sesión un usuario. “Todo lo que es archivo de procesamiento por lotes más todo lo que es directiva de "
      "grupo se almacena en SYSVOL.” Lo hospedan los controladores de dominio, junto con <code>ntds.dit</code> (p22, §10)."),
    TRAMPA("Pregunta 2 del Primer Parcial (es del M6): “Tanto Group Policy Container como Group Policy Template se almacenan "
           "exclusivamente en SYSVOL” fue “mentira”; “El Group Policy Container se almacena en Active Directory y el Group "
           "Policy Template en SYSVOL”, “eso es verdad”. Y en la pregunta 7, “el archivo SYSVOL” como componente para buscar "
           "usuarios de todos los dominios: “nada que ver”."),

    # --- Catálogo Global ---
    H4("6. Catálogo Global: cuántos y dónde (consulta general)"),
    UL("“Hay un único Catálogo Global por bosque.” Por default “está en el primer controlador de dominio del primer dominio "
       "del primer árbol”, es decir, en el dominio raíz.",
       "Al instalar nuevos controladores de dominio, en cualquier lugar del árbol, existe la opción de que ese DC también sea "
       "Catálogo Global (es una de las elecciones del asistente, §14).",
       "<b>Buena práctica:</b> “que vos al menos tengas un Catálogo Global en un controlador de dominio de cada dominio”. Con "
       "mucha carga, dos.",
       "<b>Por qué:</b> tiene “una función primordial en lo que hace al delay en los tiempos de respuesta”. No es lo mismo que "
       "un dominio nieto consulte a un Catálogo Global que sólo está en el primer controlador de dominio, “que vaya a saber "
       "cuántos enlaces WAN cruza”, que consultar al de su propio dominio. “Luego el sistema de replicación los actualiza.”"),
    CONTRA("contradicción: “un único Catálogo Global por bosque”",
           "el Catálogo Global es uno por bosque, por defecto en el primer DC del dominio raíz, y se recomienda tener una "
           "réplica en un DC de cada dominio. Si una opción dice que en el bosque sólo puede haber un servidor de Catálogo "
           "Global, es falsa: el mismo profesor dice que cualquier DC puede serlo.",
           "es un único Catálogo Global lógico (un solo conjunto de datos para todo el bosque) alojado en tantos servidores "
           "de Catálogo Global como se configuren. Microsoft recomienda ubicarlos por sitio, cerca de los usuarios, más que "
           "por dominio."),

    # --- P8 ---
    H4("7. Pregunta 8 del Primer Parcial: lo que toca a este módulo"),
    P("Es una pregunta de GPO (M6), pero dos distractores usan componentes de la estructura lógica. Caso: usuarios "
      "temporales con bloqueo al tercer inicio de sesión fallido, Administración al quinto y Data Center con clave de al "
      "menos 10 caracteres. <i>“¿Qué componente o componentes de Active Directory recomienda implementar?”</i> La única "
      "correcta: la unidad organizacional, aplicando políticas distintas de acuerdo a las necesidades de los usuarios "
      "(“La C es la única que está bien ahí”)."),
    TRAMPA("“El bosque, porque permite agrupar directamente las cuentas en un dominio de cuentas y asignarles políticas "
           "individuales”: falsa. “Esas políticas individuales no atraviesan el bosque”; “no se le asignan políticas "
           "individuales a las cuentas”; “está mal expresado —bueno, obviamente que a propósito— y no solo mal expresado, está "
           "incompleto”. “Un árbol de dominio donde en cada dominio aplique las políticas solicitadas”: “Hermoso un árbol de "
           "dominio, pero no es lo que te pide esto.” “Crear un grupo global de dominio por cada necesidad”: “nada que ver”."),
    P("La contradicción técnica de esta pregunta (políticas de contraseña y bloqueo por OU) se explica en el M6. Lo que "
      "importa acá: para dar un tratamiento distinto a sectores dentro de un dominio, la respuesta es la OU (p19: se crean "
      "para delegar permisos administrativos y aplicar políticas de grupo), no un bosque, un árbol ni un grupo."),

    # --- Formato ---
    H4("8. Cómo leer las preguntas"),
    UL("“Todo lo que está preguntado acá, salvo excepciones que les pedí que estudien un poquito, es lo que yo me he cansado "
       "de decir en las clases.”",
       "No se avisa cuántas opciones son correctas: “así son los ejercicios”, como en los exámenes de Microsoft y de Cisco, "
       "que “no te dice cuántos”. En el primer parcial la mayoría tenía una sola correcta.",
       "Son casos concretos, no hipótesis abiertas: “la idea en este tipo de evaluaciones es no entrar a divagar, es presentar "
       "casos concretos donde uno, bueno, en base a lo que sabe y un poquito más de sentido común decir bueno, va por aquí o "
       "va para allá”."),
])

SECCION_SP = {"id": "m2-sp", "titulo": "Lo que dijo el profe en las consultas", "estrellas": 3,
              "pags": "consultas dic. 2026", "html": SP_HTML}

# ---------- B. 30 preguntas en formato del parcial ----------
def Q(n, seccion, tema, sobre, opciones, explicacion):
    return {"id": f"m2-r{n:02d}", "seccion": seccion, "tema": tema, "pide": "cuales", "sobre": sobre,
            "opciones": [{"t": t, "v": v} for v, t in opciones], "explicacion": explicacion}

V, F = True, False
QUIZ = [
 Q(1, "m2-s11", "Catálogo Global",
   "Una empresa tiene un bosque con tres dominios: central.com, ventas.central.com y fabrica.com. El servidor de correo "
   "necesita encontrar al destinatario de un mensaje sin saber en qué dominio está su cuenta y sin consultar a los "
   "controladores de cada dominio. ¿Qué componente o componentes de Active Directory resuelven esa búsqueda?",
   [(V, "El Catálogo Global, que tiene objetos de todos los dominios del bosque con los atributos más usados en las búsquedas."),
    (F, "El Schema Master del dominio raíz, que guarda la definición de todos los objetos y atiende las búsquedas del bosque."),
    (F, "El SYSVOL de cualquier controlador, que se replica a todos los DC y guarda la información de las cuentas de cada dominio."),
    (F, "La base del dominio raíz, que tiene la versión completa de todos los objetos y está replicada en todos los controladores.")],
   "Sólo el Catálogo Global está diseñado para esto: contiene objetos de todos los dominios del bosque y Exchange lo usa para "
   "encontrar destinatarios de correo (p23). El Schema Master define tipos de objetos y atributos, no guarda los objetos ni "
   "atiende búsquedas. El SYSVOL guarda directivas y scripts, no cuentas. Y la base del dominio raíz no se replica en todo el "
   "bosque: “el límite de replicación es el dominio”, como dijo el profesor al corregir la pregunta 7."),

 Q(2, "m2-s11", "Catálogo Global: ubicación",
   "Una organización tiene un bosque con el dominio raíz en Buenos Aires y dos dominios hijos en sedes unidas por enlaces "
   "WAN. En las sedes, las búsquedas en el directorio y los inicios de sesión son lentos. ¿Cuál o cuáles afirmaciones "
   "sobre el Catálogo Global son correctas para este caso?",
   [(V, "Por defecto quedó en el primer controlador de dominio del primer dominio del primer árbol, o sea en el dominio raíz."),
    (V, "La buena práctica es tener al menos un DC con Catálogo Global en cada dominio, para no cruzar el WAN en cada consulta."),
    (F, "En el bosque sólo puede haber un servidor de Catálogo Global, así que las sedes tienen que consultar al del dominio raíz."),
    (F, "Para tener un Catálogo Global en una sede hay que crear un árbol nuevo, porque el Catálogo Global se replica por árbol.")],
   "Según el profesor, el Catálogo Global por defecto está en el primer controlador del primer dominio del primer árbol, y la "
   "buena práctica es tener una réplica en un DC de cada dominio por el delay en los tiempos de respuesta: no conviene que un "
   "dominio lejano cruce enlaces WAN para cada consulta. Es falso que sólo pueda haber un servidor de Catálogo Global: al "
   "instalar cualquier DC se puede elegir que también lo sea. Y el árbol no tiene nada que ver: el límite de replicación del "
   "Catálogo Global es el bosque."),

 Q(3, "m2-s7", "Confianzas: transitividad",
   "En un bosque, el dominio A confía en el dominio B y el dominio B confía en el dominio C; todas las relaciones se crearon "
   "automáticamente al instalar los dominios. ¿Cuál de las siguientes afirmaciones describe correctamente la relación "
   "entre A y C?",
   [(V, "A y C confían entre sí en ambos sentidos, porque por defecto las confianzas del bosque son bidireccionales y transitivas."),
    (F, "A confía en C, pero C no confía en A, porque la transitividad sólo sigue el sentido en que se creó cada relación."),
    (F, "A y C no confían entre sí hasta que el administrador cree a mano una confianza directa entre esos dos dominios."),
    (F, "A y C confían entre sí sólo si están en el mismo árbol, porque entre árboles distintos la confianza no es transitiva por defecto.")],
   "El profesor lo dijo así: “por default las relaciones de confianza son bidireccionales y también son transitivas: si A confía "
   "en B y B confía en C, A confía en C bidireccionalmente”. Por eso es falso que la confianza vaya en un solo sentido, y es "
   "falso que haga falta crearla a mano: se establece en forma automática al instalar. Tampoco se corta entre árboles: el "
   "dominio raíz confía con el primer dominio de cada árbol, y por transitividad todos los dominios del bosque confían entre sí."),

 Q(4, "m2-s7", "Confianzas entre árboles",
   "Un bosque tiene dos árboles: empresa.com, que es el dominio raíz y tiene el hijo ventas.empresa.com, y fabrica.com. Un "
   "usuario de ventas.empresa.com necesita imprimir en una impresora de fabrica.com. ¿Cuál o cuáles afirmaciones son correctas?",
   [(V, "Por defecto los dominios de un árbol confían en los de los otros árboles del bosque: alcanza con darle permiso al usuario."),
    (V, "La confianza entre empresa.com y fabrica.com se creó automáticamente cuando se instaló el árbol fabrica.com en el bosque."),
    (V, "Aunque su dominio esté en otro árbol, el usuario puede recibir permiso porque las confianzas del bosque son transitivas."),
    (F, "Hay que crear una confianza manual entre ventas.empresa.com y fabrica.com, porque son dominios de árboles distintos."),
    (F, "La confianza existe, pero el usuario tiene que iniciar sesión con una cuenta de fabrica.com para poder recibir el permiso.")],
   "La afirmación de que los dominios de un árbol por defecto confían en los de los otros árboles es la que el profesor marcó "
   "como “Es verdadera, claro”. Esa confianza la crea la instalación (el dominio raíz confía con el primer dominio de cada "
   "árbol) y, por ser transitiva, alcanza también a ventas.empresa.com. Por eso no hay que crear una confianza manual. Y la "
   "confianza sirve justamente para darle permisos a la cuenta de otro dominio: no hace falta una cuenta en fabrica.com."),

 Q(5, "m2-sp", "Quién agrega dominios",
   "El administrador del dominio hijo sucursal.empresa.com, en un bosque cuyo dominio raíz es empresa.com, quiere instalar "
   "un árbol nuevo, proveedores.com, en el mismo bosque. Por defecto, ¿qué cuenta tiene permiso para hacerlo?",
   [(V, "La cuenta administrador del dominio raíz empresa.com, que por defecto es la única que agrega dominios hijos o árboles."),
    (F, "La cuenta administrador de sucursal.empresa.com, porque cualquier administrador de un dominio del bosque puede hacerlo."),
    (F, "Cualquier cuenta del dominio raíz, porque la confianza bidireccional le da permisos de administración sobre el bosque."),
    (F, "La cuenta administrador de proveedores.com, que se instala primero aparte y después se une al bosque desde ese dominio.")],
   "El profesor lo explicó como una cuestión de control y seguridad: “por default el único que tiene permisos para agregar "
   "dominios hijos o para agregar nuevos árboles en un bosque es el administrador, la cuenta administrador de la raíz de ese "
   "bosque”. El administrador de un dominio hijo no puede “colgarse” del bosque por su cuenta. Una cuenta común del dominio "
   "raíz tampoco: la confianza permite dar permisos, no los da. Y un dominio no se crea aparte para unirlo después."),

 Q(6, "m2-s13", "Domain Naming Master",
   "Un administrador va a instalar el dominio facet.edu.ar como hijo de edu.ar, en un bosque que ya existe. ¿Cuál o cuáles "
   "afirmaciones sobre esa operación son correctas?",
   [(V, "El Domain Naming Master tiene que estar en línea, porque es el rol que tiene la estructura de los árboles y del bosque."),
    (V, "La instalación se hace con la cuenta administrador del dominio raíz, que por defecto es la que agrega dominios hijos."),
    (F, "Tiene que estar en línea el PDC Emulator de edu.ar, porque es el rol que registra los dominios hijos de su árbol."),
    (F, "Tiene que estar en línea el Domain Naming Master del árbol de edu.ar, porque cada árbol tiene su propio rol de nombres.")],
   "El profesor usó este mismo ejemplo: para formar facet.edu.ar “tiene que estar en línea el rol de Domain Naming Master”, que "
   "es por bosque y “es el que tiene la estructura de los árboles y del bosque”; si no está en línea, la operación no se puede "
   "hacer. Y los dominios hijos se instalan con la cuenta administrador del dominio raíz. El PDC Emulator no tiene nada que "
   "ver con agregar dominios (sirve para compatibilidad y hora), y no hay un Domain Naming Master por árbol: hay uno solo en el bosque."),

 Q(7, "m2-s13", "Maestros de operaciones: conteo",
   "Un bosque tiene dos árboles: el primero con un dominio raíz y un dominio hijo, y el segundo con un único dominio. ¿Cuál "
   "de las siguientes afirmaciones describe correctamente los maestros de operaciones de ese bosque?",
   [(V, "Hay un Schema Master, un Domain Naming Master y tres de cada uno de los roles por dominio: once roles en total."),
    (F, "Hay dos Domain Naming Master, uno por árbol, un Schema Master y tres de cada rol por dominio: doce roles en total."),
    (F, "Hay un Schema Master, un Domain Naming Master y dos de cada rol por dominio, uno por árbol: ocho roles en total."),
    (F, "Hay un rol de cada tipo en el dominio raíz, y los demás dominios los usan a través de la confianza: cinco en total.")],
   "Hay dos roles por bosque y tres por dominio, como repitió el profesor. Con tres dominios: 1 Schema Master + 1 Domain Naming "
   "Master + 3 PDC Emulator + 3 RID Master + 3 Infrastructure Master = 11. Contar dos Domain Naming Master “uno por árbol” es "
   "el distractor clásico de la cátedra: el árbol no es ámbito de ningún rol. Contar los roles por dominio por árbol da 8, "
   "también mal. Y los roles por dominio no se comparten por la confianza: cada dominio tiene los suyos."),

 Q(8, "m2-s13", "PDC Emulator",
   "En un dominio donde conviven controladores de dominio de distintas versiones de Windows Server, ¿cuál o cuáles "
   "afirmaciones sobre el rol PDC Emulator son correctas?",
   [(V, "Existe por compatibilidad hacia atrás: emula un controlador de dominio primario para las versiones viejas que lo buscan."),
    (V, "Las versiones anteriores lo usan para sincronizar la hora, y hay un PDC Emulator en cada uno de los dominios del bosque."),
    (F, "Es un rol por bosque, como el Schema Master, así que un bosque con tres dominios tiene un único PDC Emulator."),
    (F, "Es el rol que tiene que estar en línea para agregar un dominio hijo, porque emula al controlador de dominio primario del árbol.")],
   "El profesor lo explicó así: antes había un controlador primario y secundarios; las versiones viejas siguen buscando un "
   "primario, y uno de los DC nuevos “emula un PDC”, “por eso dice Emulator”, y lo usan “para sincronizar la hora”. Es un "
   "rol por dominio (p25), así que con tres dominios hay tres, y es falso que sea único como el Schema Master. El rol que "
   "tiene que estar en línea para agregar un dominio es el Domain Naming Master, no el PDC Emulator."),

 Q(9, "m2-sp", "Replicación multimaster y delay",
   "El administrador de un dominio de Buenos Aires le pide al administrador de otro dominio del mismo bosque, en China, "
   "que le dé a un usuario permiso para imprimir en una impresora. El de China lo asigna, pero el usuario todavía no puede "
   "imprimir. ¿Cuál o cuáles afirmaciones explican correctamente la situación?",
   [(V, "La replicación de Active Directory es multimaster: los cambios se replican en cualquier sentido entre los controladores."),
    (V, "Puede haber delay en la replicación, y depende en primer lugar de los anchos de banda que haya entre los sitios."),
    (V, "El delay también depende de las políticas de replicación, que el administrador puede modificar."),
    (F, "El permiso recién se replica cuando lo aprueba el DC del dominio raíz, que es el único que escribe en la base del bosque."),
    (F, "Los permisos sobre recursos de otro dominio nunca se replican: el usuario tiene que volver a pedirlo en cada sesión.")],
   "Es el ejemplo que dio el profesor. La replicación por default es multimaster, “en cualquier sentido”, y “puede haber "
   "delay”: “El delay tiene que ver, bueno, primero que nada con los anchos de banda que se estén manejando y después con las "
   "políticas de replicación que yo las puedo modificar.” Que sólo el dominio raíz escriba contradice lo multimaster: cualquier "
   "DC replica hacia cualquier otro. Y el absoluto “nunca se replican” es falso: el permiso llega, con demora."),

 Q(10, "m2-sp", "SYSVOL",
   "Un administrador revisa la carpeta SYSVOL de los controladores de dominio de su dominio. ¿Cuál o cuáles de los "
   "siguientes elementos se almacenan ahí?",
   [(V, "La parte de las directivas de grupo (GPO) que no cabe en la base de datos de Active Directory."),
    (V, "Los archivos de procesamiento por lotes que se ejecutan por política cuando inicia sesión un usuario."),
    (F, "El archivo ntds.dit, con la base de datos de Active Directory del dominio y todos sus atributos."),
    (F, "La réplica del Catálogo Global con los atributos más buscados de los objetos de todos los dominios.")],
   "El profesor dijo que en SYSVOL “se almacenan elementos que no caben en la base de datos de Active Directory”: la parte "
   "de la directiva de las GPO y los archivos de ejecución por lotes que se disparan por política al iniciar sesión. El "
   "ntds.dit no está en SYSVOL: el DC hospeda las dos cosas por separado (p22). El Catálogo Global es parte del directorio "
   "que guarda el DC que lo aloja, no un contenido de SYSVOL."),

 Q(11, "m2-s5", "Límite de replicación del dominio",
   "Un bosque tiene cuatro dominios con dos controladores de dominio cada uno. Se crea una cuenta de usuario nueva en uno de "
   "ellos. ¿Cuál de las siguientes afirmaciones describe correctamente dónde se replica la copia completa de esa cuenta?",
   [(V, "Entre los controladores de su dominio, porque el límite de replicación de los objetos del dominio es el dominio."),
    (F, "En los ocho controladores del bosque, porque todos guardan la versión completa de la base de datos de Active Directory."),
    (F, "En ningún otro DC: queda sólo en el controlador donde se creó, y los demás la consultan a través de la confianza."),
    (F, "Sólo en el Schema Master, que después la distribuye a los controladores de dominio que la necesiten.")],
   "El dominio es un límite de replicación (p18) y sus DC mantienen una copia de la base del dominio. Por eso la cuenta, con "
   "todos sus atributos, se replica entre los DC de su dominio. Que los ocho DC del bosque tengan la base completa es el "
   "distractor que el profesor corrigió en la pregunta 7: “el límite de replicación es el dominio”. Quedarse en un solo DC "
   "contradice que cualquier DC autentica cualquier cuenta de su dominio. Y el Schema Master no distribuye objetos."),

 Q(12, "m2-s6", "Unidad organizacional",
   "En el dominio empresa.com, la empresa necesita que el jefe de Ventas pueda resetear las contraseñas sólo de su personal "
   "y que a las computadoras de Ventas se les aplique una política de grupo distinta a la del resto. ¿Qué componente o "
   "componentes de Active Directory recomienda implementar?",
   [(V, "Una unidad organizacional Ventas, con la administración delegada al jefe del sector y la GPO enlazada a esa OU."),
    (F, "Un dominio hijo ventas.empresa.com, porque el dominio es el centro administrativo donde se delega y se aplican políticas."),
    (F, "Un árbol nuevo para Ventas en el bosque, donde se aplique la política del sector y se delegue la administración al jefe."),
    (F, "Un grupo global Ventas al que se le asigne la política de grupo y el permiso para resetear las contraseñas de sus miembros.")],
   "Las OU se crean justamente para delegar permisos administrativos y aplicar políticas de grupo (p19). Un dominio hijo o un "
   "árbol nuevo es desproporcionado: como dijo el profesor de una opción parecida, “Hermoso un árbol de dominio, pero no es lo "
   "que te pide esto”. Y a un grupo no se le asigna una política: “a las políticas no se les asigna a los grupos”; se aplican "
   "a cuentas de usuario y de computadora ubicadas en una OU a la que se enlaza la GPO."),

 Q(13, "m2-s7", "Bosque: límites",
   "Una empresa evalúa si separar dos divisiones en dos bosques distintos o en dos dominios de un mismo bosque. ¿Cuál o "
   "cuáles afirmaciones sobre el bosque son correctas para tomar esa decisión?",
   [(V, "El bosque es el límite de seguridad: dos bosques separados no tienen la confianza automática de los dominios de un bosque."),
    (F, "Dos dominios del mismo bosque comparten el schema, pero cada uno replica por separado su propia partición de configuración."),
    (F, "Dos dominios del mismo bosque replican entre sí todos sus objetos, porque el bosque es el límite de replicación de los objetos."),
    (F, "Dos bosques separados comparten el Catálogo Global si sus dominios raíz están en la misma red, porque se replica por sitio.")],
   "La p20 dice que el bosque es un límite de seguridad y que todos los dominios de un bosque confían entre sí: entre bosques "
   "separados esa confianza automática no existe. También dice que el bosque es límite de replicación de las particiones de "
   "configuración y schema, así que la configuración no se replica por dominio. Los objetos de cada dominio se replican dentro "
   "del dominio, no en todo el bosque. Y el Catálogo Global tiene al bosque como límite: dos bosques no lo comparten."),

 Q(14, "m2-s5", "Dominio: autenticación",
   "Un dominio tiene tres controladores de dominio y uno de ellos queda fuera de servicio. ¿Cuál de las siguientes "
   "afirmaciones describe correctamente qué pasa con los inicios de sesión de las cuentas del dominio?",
   [(V, "Siguen funcionando: cualquier DC puede autenticar cualquier logeo de una cuenta de su dominio, y los otros dos tienen la base."),
    (F, "Fallan los de las cuentas creadas en ese controlador, porque cada DC autentica sólo las cuentas que se crearon en él."),
    (F, "Fallan todos si el que cayó era el primero instalado, porque es el único DC que puede autenticar los logeos del dominio."),
    (F, "Siguen funcionando sólo si ese DC no era Catálogo Global, porque el Catálogo Global es el que autentica las cuentas.")],
   "La p18 dice que “cualquier Controlador de Dominio puede autenticar cualquier logeo de una cuenta de su Dominio” y que los "
   "DC mantienen una copia sincronizada de la base: por eso se piden al menos dos por dominio (p22). Es falso que cada DC "
   "autentique sólo las cuentas creadas en él y que el primero instalado sea el único que autentica. La autenticación la hacen "
   "los servicios KDC y Kerberos del DC, no el Catálogo Global."),

 Q(15, "m2-s8", "Schema",
   "Una empresa instala Exchange Server en un bosque con tres dominios. ¿Cuál o cuáles afirmaciones sobre el schema son "
   "correctas?",
   [(V, "Se extiende automáticamente al instalar la aplicación, con los tipos de objetos y atributos nuevos que necesita."),
    (V, "La extensión vale para los tres dominios, porque el schema es único y el bosque es su límite de replicación."),
    (F, "Se extiende sólo en el dominio donde se instala Exchange, porque cada uno de los dominios del bosque tiene su propio schema."),
    (F, "Guarda los destinatarios de correo de los tres dominios, y Exchange lo consulta para encontrarlos en el bosque.")],
   "La p21 dice que cada vez que se instala una aplicación como Exchange el schema se extiende automáticamente, y la p20 que "
   "el bosque es el límite de replicación del schema: hay uno solo para todo el bosque, así que no puede extenderse en un "
   "único dominio. El schema define tipos de objetos y atributos; no guarda los objetos. Lo que Exchange consulta para "
   "encontrar destinatarios es el Catálogo Global (p23)."),

 Q(16, "m2-s9", "Estructura física",
   "Un consultor tiene que enumerar los componentes de la estructura física de Active Directory. ¿Cuál de las siguientes "
   "listas es correcta?",
   [(V, "Almacén de datos, controladores de dominio, servidores de Catálogo Global y controladores de sólo lectura (RODC)."),
    (F, "Bosque, árboles de dominio, dominios y unidades organizacionales, distribuidos en los sitios de la empresa."),
    (F, "Almacén de datos, controladores de dominio, schema y las unidades organizacionales de cada dominio."),
    (F, "Controladores de dominio y servidores de Catálogo Global, sin el almacén de datos, que es un componente de la estructura lógica.")],
   "La p17 lista la estructura física: almacén de datos, controladores de dominio, servidor de Catálogo Global y controladores "
   "de sólo lectura (RODC). Bosque, árbol, dominio y OU son la estructura lógica (p16), aunque estén repartidos en sitios. "
   "Meter el schema y las OU mezcla las dos estructuras. Y dejar afuera el almacén de datos deja la lista incompleta: es el "
   "primer componente físico de la diapositiva."),

 Q(17, "m2-s10", "Controladores de dominio",
   "Una empresa va a montar el dominio de su nueva sede. ¿Cuál o cuáles afirmaciones sobre los controladores de dominio "
   "son correctas?",
   [(V, "Son servidores que hospedan la base de datos de Active Directory (ntds.dit) y la carpeta SYSVOL."),
    (V, "La autenticación de los objetos la realizan los servicios KDC y autenticación Kerberos del controlador."),
    (V, "Se debe implementar al menos dos controladores de dominio en el dominio de la nueva sede."),
    (F, "Alcanza con un controlador si se lo configura como Catálogo Global, que ya contiene todo el dominio."),
    (F, "Hospedan ntds.dit, pero el SYSVOL se ubica en un servidor de archivos aparte, fuera del dominio.")],
   "Las tres primeras son textuales de la p22: los DC hospedan ntds.dit y el SYSVOL, la autenticación la hacen los servicios "
   "KDC y Kerberos, y se debe implementar al menos dos DC por dominio. Configurar el único DC como Catálogo Global no reemplaza "
   "al segundo controlador: el Catálogo Global sólo guarda los atributos más buscados y no da tolerancia a fallas. Y el SYSVOL "
   "lo hospeda el propio controlador, no un servidor de archivos."),

 Q(18, "m2-s12", "Inicio de sesión",
   "Un usuario inicia sesión en la estación WKS1 y después abre una carpeta del servidor SVR1 sin volver a escribir la "
   "contraseña. ¿Cuál de las siguientes afirmaciones describe correctamente cómo accede a SVR1?",
   [(V, "Usa el TGT que le envió el controlador de dominio al autenticarlo, y el DC le envía a SVR1 los accesos permitidos."),
    (F, "SVR1 le pide la contraseña a WKS1 en forma transparente y la valida contra su propia copia de la base de datos."),
    (F, "SVR1 consulta al Catálogo Global, que emite un ticket nuevo porque guarda los atributos de todas las cuentas."),
    (F, "Usa el TGT que le emitió WKS1 al iniciar sesión, y SVR1 lo valida sin tener que consultar al controlador.")],
   "La p24 muestra la secuencia: la cuenta se autentica en el DC1, el DC1 envía un TGT al cliente, el cliente usa el TGT para "
   "acceder a WKS1 y a SVR1, y el DC1 envía los accesos permitidos a SVR1. La contraseña no viaja a cada servidor y SVR1 no "
   "tiene base propia. El Catálogo Global no emite tickets. Y el TGT lo emite el controlador de dominio, no la estación."),

 Q(19, "m2-s1", "Servicio de directorio",
   "El gerente de una empresa pregunta para qué le serviría un servicio de directorio en su red. ¿Cuál o cuáles "
   "afirmaciones son correctas?",
   [(V, "Construye y manipula nombres amigables, y así una máquina se identifica con un nombre independiente de su dirección física."),
    (V, "Almacena y organiza la información de usuarios y recursos, y actúa como capa de abstracción entre usuarios y recursos."),
    (F, "Sólo puede implementarse sobre una base de datos propia y nunca sobre una base de datos de uso general."),
    (F, "Está optimizado para que las escrituras superen a las lecturas, porque la información de la red cambia constantemente.")],
   "La p4 dice que una de sus principales misiones es construir y manipular nombres amigables, y la p5 que aísla a los usuarios "
   "de los cambios de la red con nombres independientes de la dirección física. La p6 lo define como un conjunto de aplicaciones "
   "que almacena y organiza la información y actúa como capa de abstracción. Es falso el absoluto sobre la base de datos: la p5 "
   "dice que puede implementarse sobre una de uso general. Y en un directorio las lecturas superan ampliamente a las escrituras."),

 Q(20, "m2-s2", "BD general vs directorio",
   "Una empresa duda entre guardar los datos de usuarios e impresoras en una base de datos de propósito general o en un "
   "directorio. ¿Cuál de las siguientes afirmaciones describe correctamente una diferencia entre ambos?",
   [(V, "En el directorio se acepta una inconsistencia temporal entre réplicas; la base general exige copias sincronizadas."),
    (F, "El directorio usa fragmentación vertical, una tabla en cada servidor, y la base general fragmenta por unidad organizativa."),
    (F, "La base general permite modificar su esquema según las necesidades, y el directorio tiene un esquema que no se extiende."),
    (F, "El directorio optimiza por igual lecturas y escrituras, y la base general concentra la optimización en las búsquedas.")],
   "La p12 dice que en un directorio es aceptable una inconsistencia temporal, mientras que las bases generales replican en "
   "pocos servidores con actualizaciones sincronizadas. Las otras tres invierten la diapositiva: el directorio usa "
   "fragmentación horizontal y la base general vertical (p11); la ventaja de poder modificar el esquema es del directorio "
   "(p10); y es el directorio el que concentra la optimización en búsquedas y lecturas (p9)."),

 Q(21, "m2-s2", "Rendimiento y estándares",
   "¿Cuál o cuáles afirmaciones sobre el rendimiento y los estándares de un directorio, comparado con una base de datos de "
   "propósito general, son correctas?",
   [(V, "Del directorio se espera un rendimiento de miles de consultas por segundo, porque es parte del núcleo de muchas aplicaciones."),
    (V, "En el directorio cumplir estrictamente el estándar es indispensable, porque lo acceden múltiples aplicaciones."),
    (V, "Sujetarse al estándar permite cambiar de proveedor de directorio sin cambiar el software que usan los clientes."),
    (F, "Del directorio se espera un rendimiento de cientos de transacciones por segundo, igual que de una base de datos general."),
    (F, "Usar variantes de SQL es un problema grave en la base general, porque siempre interactúa con bases de otros fabricantes.")],
   "Las tres primeras salen de las p13 y p14: del directorio se esperan miles de consultas por segundo porque forma parte del "
   "núcleo de muchas aplicaciones; el cumplimiento estricto del estándar es indispensable; y eso permite cambiar de proveedor "
   "sin cambiar el software de los clientes. Los cientos de transacciones por segundo son de la base general, no del directorio. "
   "Y la p14 dice lo contrario sobre SQL: las variantes no suelen ser un problema porque rara vez interactúan bases de distinto fabricante."),

 Q(22, "m2-s3", "Integración con otros servicios",
   "Una organización quiere aprovechar su directorio para otros servicios de la red. ¿Cuál de las siguientes afirmaciones "
   "describe correctamente una integración que plantea el material?",
   [(V, "Actuar como servidor de autenticación con contraseña única y guardar lo que los servidores usan para decidir accesos."),
    (F, "Reemplazar al servidor DNS en la resolución de nombres de hosts, porque el directorio ya tiene un nombre único para cada objeto."),
    (F, "Asignar las direcciones IP de los equipos de la red, porque ya guarda la información de todos los recursos."),
    (F, "Integrarse sólo con aplicaciones del mismo fabricante, porque gestiona su información con un protocolo propio.")],
   "La p15 dice que el directorio puede actuar como servidor de autenticación, con servicio de contraseña única, y contener la "
   "información para que los servidores decidan si un usuario accede. No plantea reemplazar a DNS ni asignar direcciones IP: "
   "esas son funciones de otros servicios (M4), aunque el directorio guarde nombres y recursos. Y es al revés con el protocolo: "
   "pone a disposición un protocolo estándar, justamente para no depender de un fabricante."),

 Q(23, "m2-s14", "Instalar un controlador de dominio",
   "Un administrador agregó con Server Manager el rol de controlador de dominio a un servidor con interfaz gráfica. ¿Cuál "
   "o cuáles afirmaciones sobre los pasos que siguen son correctas?",
   [(V, "Todavía tiene que configurar el rol con el link “Promote this server to Domain Controler” para que sea controlador."),
    (V, "El asistente le pide el nombre NetBIOS, la configuración DNS, la elección de Catálogo Global y la clave de restauración."),
    (F, "El servidor ya es controlador de dominio: al agregar el rol, el asistente lo promueve sin pedir otros datos."),
    (F, "El asistente le pide la dirección del Schema Master y de cada controlador del bosque para replicar la base completa.")],
   "La p26 marca dos pasos: agregar el rol con Server Manager y después configurarlo con el link “Promote this server to Domain "
   "Controler” (así lo escribe la diapositiva). El asistente pide el nombre NetBIOS del dominio, la configuración DNS, la "
   "elección de Catálogo Global y la clave del modo restauración. Por eso es falso que agregar el rol ya lo convierta en DC. "
   "Y el asistente no pide la dirección de los maestros de operaciones ni de cada controlador del bosque."),

 Q(24, "m2-s15", "DC en Server Core",
   "Un administrador tiene que convertir en controlador de dominio un servidor instalado como Server Core, trabajando sobre "
   "el propio servidor. ¿Cuál de las siguientes secuencias es correcta según el material?",
   [(V, "Instalar los binarios con Install-Windowsfeature –name AD-Domain-Services y completar el rol con Install-ADDSDomainController."),
    (F, "Instalar los binarios con Install-ADDSDomainController y después promover el servidor con Install-Windowsfeature."),
    (F, "Abrir Server Manager en el propio Server Core, agregar el rol y elegir el link para promover el servidor a controlador."),
    (F, "Ejecutar sólo Install-Windowsfeature –name AD-Domain-Services, que instala los binarios y promueve en un mismo paso.")],
   "La p27 dice que sobre el Core los binarios se instalan con Install-Windowsfeature –name AD-Domain-Services y que después la "
   "instalación del rol se completa, por ejemplo, con Install-ADDSDomainController y los argumentos requeridos. Invertir los dos "
   "comandos es falso. Server Manager es una herramienta gráfica: en el Core se usa desde una instalación completa, de forma "
   "remota, no sobre el propio servidor. Y instalar los binarios no promueve: faltaría el segundo paso."),

 Q(25, "m2-s16", "Instalación diferida (IFM)",
   "Una empresa necesita agregar un controlador de dominio en una sucursal unida a la central por un enlace WAN lento y "
   "congestionado. ¿Cuál o cuáles afirmaciones sobre la solución son correctas?",
   [(V, "Corresponde una instalación diferida (Install from Media), porque la red no asegura una replicación limpia."),
    (V, "La “foto” de la base se genera con Ntdsutil en el controlador de dominio que tiene la base de AD DS completa."),
    (V, "En el servidor de la sucursal se instala el rol y, al configurarlo, se elige IFM indicando el camino de la foto."),
    (F, "La “foto” se genera en el servidor de la sucursal y después se copia al controlador de la central para replicarla."),
    (F, "Con IFM no hace falta instalar el rol de controlador de dominio en el servidor de la sucursal, sólo copiar la foto.")],
   "La p28 dice que la instalación diferida se usa cuando la red no asegura una replicación limpia, como en enlaces WAN, y que "
   "la foto se genera con Ntdsutil en el DC que tiene la base completa. La p29 dice que en el servidor a promover se instala el "
   "rol y, al configurarlo, se elige IFM y el camino de la foto. Generar la foto en la sucursal invierte el sentido: el "
   "servidor nuevo no tiene la base. Y el rol se instala igual; IFM sólo cambia de dónde sale la base inicial."),

 Q(26, "m2-s17", "Actualizar a Windows Server 2012",
   "Un dominio tiene todos sus controladores con Windows Server 2003 y se quiere pasar a Windows Server 2012. ¿Cuál de las "
   "siguientes afirmaciones describe correctamente el camino que plantea el material?",
   [(V, "Introducir un servidor nuevo con Windows 2012, promoverlo a DC, transferirle los FSMO y dar de baja los controladores 2003."),
    (F, "Actualizar sobre el mismo servidor 2003 directamente a 2012, conservando los aplicativos y las dll sin pasos adicionales."),
    (F, "Introducir un servidor nuevo con Windows 2012 y dar de baja los 2003 sin transferir nada, porque los FSMO se recrean solos."),
    (F, "Introducir un servidor nuevo con Windows 2012 y dejar los controladores 2003 activos como respaldo de los FSMO.")],
   "La p30 da dos opciones: actualizar sobre el servidor existente sólo vale para dominios con 2008 o 2008 R2, y para dominios "
   "con 2003 corresponde introducir un servidor nuevo con 2012 y promoverlo. En todos los casos se dan de baja los controladores "
   "viejos, y si se instaló un servidor nuevo hay que transferirle los FSMO que mantenían los viejos. Por eso es falso que los "
   "roles se recreen solos y también es falso dejar los 2003 activos como respaldo."),

 Q(27, "m2-s13", "Maestros de operaciones: ámbito",
   "Un bosque tiene tres árboles y cada árbol tiene un único dominio. ¿Cuál o cuáles afirmaciones sobre sus maestros de "
   "operaciones son correctas?",
   [(V, "Tiene un solo Schema Master y un solo Domain Naming Master, aunque tenga tres árboles."),
    (V, "Tiene tres PDC Emulator, tres RID Master y tres Infrastructure Master: uno de cada rol por dominio."),
    (F, "Tiene tres Domain Naming Master, porque cada árbol necesita su propio rol para nombrar a sus dominios."),
    (F, "Tiene un solo RID Master, porque con un dominio por árbol los roles por dominio se comparten en el bosque.")],
   "La p25 divide los roles en dos por bosque (Schema Master y Domain Naming Master) y tres por dominio (PDC Emulator, RID Master "
   "e Infrastructure Master). Con tres dominios hay un Schema Master, un Domain Naming Master y tres de cada rol por dominio: 11 "
   "roles. “Uno por árbol” es la trampa de los parciales: el árbol no es ámbito de ningún rol. Y los roles por dominio no se "
   "comparten: cada dominio tiene su RID Master."),

 Q(28, "m2-s11", "Catálogo Global: contenido",
   "¿Cuál de las siguientes afirmaciones describe correctamente el contenido del Catálogo Global?",
   [(V, "Contiene objetos de todos los dominios del bosque, pero mantiene sólo los atributos más usados en las búsquedas."),
    (F, "Contiene todos los objetos con todos sus atributos, porque es una copia completa de la base de cada dominio."),
    (F, "Contiene sólo los objetos del dominio raíz, con los atributos que usan aplicaciones como Exchange Server."),
    (F, "Contiene la definición de los tipos de objetos y de sus atributos obligatorios y opcionales, común para todo el bosque.")],
   "La p23 lo define como una base de datos distribuida que contiene objetos de todos los dominios del bosque y que mantiene "
   "sólo los atributos más usados en las búsquedas. No es una copia completa con todos los atributos: eso es la base de cada "
   "dominio. No se limita al dominio raíz, aunque por defecto esté en su primer DC. Y la definición de tipos de objetos y "
   "atributos obligatorios u opcionales es el schema (p21), no el Catálogo Global."),

 Q(29, "m2-s1", "Ventajas del directorio",
   "Un administrador tiene que justificar ante la gerencia el servicio de directorio de Microsoft. ¿Cuál o cuáles son "
   "ventajas que enumera el material?",
   [(V, "Es dinámico, seguro y configurable, tres de las ventajas que lista la diapositiva."),
    (V, "Es flexible en su contenido: puede guardar cualquier tipo de información que pueda almacenarse en un fichero."),
    (V, "Es flexible en su organización: permite localizar la información de distintas maneras, incluso con búsquedas aproximadas."),
    (F, "Es flexible porque cada dominio del bosque puede tener su propio schema, con distintos tipos de objetos."),
    (F, "Es dinámico porque los objetos cambian de nombre cada vez que cambia su dirección física en la red.")],
   "La p7 lista cuatro ventajas: dinámico, flexible, seguro y configurable, y explica la flexibilidad en contenido (cualquier "
   "información que pueda almacenarse en un fichero) y en organización (localizar la información de distintas maneras, incluso "
   "con búsquedas aproximadas). La flexibilidad no viene de un schema por dominio: hay un solo schema por bosque. Y es al revés "
   "con los nombres: el directorio da nombres permanentes, independientes de la dirección física."),

 Q(30, "m2-s7", "Árbol y bosque",
   "Una empresa con el dominio empresa.com compra otra compañía y crea, dentro de su mismo bosque, un árbol nuevo con el "
   "dominio otraempresa.com. ¿Cuál o cuáles afirmaciones son correctas?",
   [(V, "El bosque pasa a tener dos árboles, porque un bosque es una colección de uno o más árboles de dominio."),
    (V, "Los usuarios de los dos árboles pueden tener un único logon, porque todos los dominios de un bosque confían entre sí."),
    (F, "Cada árbol tiene su propio schema, así que otraempresa.com puede definir tipos de objetos distintos a los de empresa.com."),
    (F, "El árbol nuevo pasa a ser el límite de replicación de las unidades organizacionales de los dominios que lo forman.")],
   "La p20 define al bosque como una colección de uno o más árboles de dominio, y dice que todos los dominios de un bosque "
   "confían entre sí, de forma que se puede implementar un único logon. El schema es uno solo para todo el bosque: el bosque es "
   "su límite de replicación, así que un árbol no puede tener uno propio. Y el límite de replicación de las OU es el dominio, "
   "no el árbol, como tomaron los parciales."),
]

# ---------- C. Agregados menores ----------
GLOSARIO_NUEVO = [
    {"termino": "Relación de confianza",
     "def": "Vínculo entre dominios que hace posible darle a una cuenta de un dominio permisos sobre recursos de otro. En un "
            "bosque se crean automáticamente al instalar cada dominio; la confianza no es el permiso: el permiso se asigna aparte.",
     "seccion": "m2-sp"},
    {"termino": "Relación de confianza bidireccional",
     "def": "Confianza en los dos sentidos: los usuarios de cada dominio pueden recibir permisos sobre recursos del otro. Así "
            "son, por defecto, la del padre con cada hijo y la del dominio raíz con el primer dominio de cada árbol.",
     "seccion": "m2-sp"},
    {"termino": "Relación de confianza transitiva",
     "def": "Si A confía en B y B confía en C, A confía en C. Por defecto las confianzas del bosque son transitivas, y por eso "
            "todos los dominios de un bosque confían entre sí aunque estén en árboles distintos.",
     "seccion": "m2-sp"},
    {"termino": "Dominio raíz del bosque",
     "def": "El primer dominio que se crea en Active Directory: primer árbol del primer bosque. Su administrador es, por "
            "defecto, el único que agrega dominios hijos o árboles, y su primer DC aloja por defecto el Catálogo Global.",
     "seccion": "m2-sp"},
    {"termino": "Replicación multimaster",
     "def": "Replicación de la base de Active Directory en cualquier sentido entre controladores de dominio. Puede tener delay, "
            "que depende de los anchos de banda y de las políticas de replicación.",
     "seccion": "m2-sp"},
    {"termino": "Servidor de Catálogo Global",
     "def": "Controlador de dominio que aloja una réplica del Catálogo Global. Por defecto lo es el primer DC del dominio raíz; "
            "la buena práctica que dio el profesor es tener al menos uno en cada dominio, por el delay de las consultas por WAN.",
     "seccion": "m2-sp"},
    {"termino": "RID (identificador relativo)",
     "def": "Identificador relativo. Según el profesor, el que un dominio de recursos asigna a un usuario de otro dominio para "
            "darle permisos; según Microsoft, la parte del SID que distingue a cada objeto dentro de su dominio (ver la "
            "contradicción en la sección de consultas).",
     "seccion": "m2-sp"},
]

AUDITORIA_NUEVA = [
    {"tema": "Parcial 1: P7 Catálogo Global (componente para buscar usuarios de todos los dominios del bosque)",
     "seccion": "m2-sp", "estado": "cubierto"},
    {"tema": "Parcial 1: P8 políticas por sector (distractores de bosque y árbol; la pregunta es del M6)",
     "seccion": "m2-sp", "estado": "cubierto"},
    {"tema": "Consulta: relaciones de confianza entre dominios, árboles y bosque (consulta general 1)",
     "seccion": "m2-sp", "estado": "cubierto"},
    {"tema": "Consulta: maestros de operaciones y replicación multimaster (consulta general 3)",
     "seccion": "m2-sp", "estado": "cubierto"},
    {"tema": "Consulta: carpeta SYSVOL (consulta general 4)",
     "seccion": "m2-sp", "estado": "cubierto"},
    {"tema": "Consulta: Catálogo Global por bosque y buena práctica de ubicación (consulta general 13)",
     "seccion": "m2-sp", "estado": "cubierto"},
]

FUENTES_ADD = (" Ampliación para el recuperatorio (dic. 2026): corrección del Primer Parcial (pregunta 7 completa y los "
               "distractores de bosque y árbol de la pregunta 8) y consulta general (consultas 1, 3, 4 y 13), volcadas en la "
               "sección “Lo que dijo el profe en las consultas” y en las preguntas m2-r01 a m2-r30.")
AGREGADO_ADD = (" En la sección de consultas: la versión técnica de cada contradicción entre lo que dijo el profesor y el "
                "material o Microsoft (RID Master, Infrastructure Master, eliminación de confianzas, replicación “por árbol”, "
                "“siempre sincronizada”, Catálogo Global único, PDC Emulator, base “relacional”) y la precisión sobre Enterprise "
                "Admins, todas en cajas “Agregado”.")
INTRO_ADD = ("<p>Para el recuperatorio, empezá por la sección <b>Lo que dijo el profe en las consultas</b>: la pregunta 7 del "
             "parcial corregida y lo que explicó de confianzas, roles y Catálogo Global.</p>")


def main():
    base = cargar(BASE)
    u = copy.deepcopy(base)
    assert not any(s["id"] == "m2-sp" for s in u["secciones"]), "la base ya tiene m2-sp"
    u["secciones"] = [SECCION_SP] + u["secciones"]
    u["quiz"] = u["quiz"] + QUIZ
    existentes = {g["termino"].lower() for g in u["glosario"]}
    for g in GLOSARIO_NUEVO:
        assert g["termino"].lower() not in existentes, g["termino"]
    u["glosario"] = u["glosario"] + GLOSARIO_NUEVO
    u["auditoria"] = u["auditoria"] + AUDITORIA_NUEVA
    u["fidelidad"]["fuentes"] = u["fidelidad"]["fuentes"] + FUENTES_ADD
    u["fidelidad"]["agregado"] = u["fidelidad"]["agregado"] + AGREGADO_ADD
    u["intro"] = u["intro"] + INTRO_ADD

    # --- controles propios ---
    from collections import Counter
    cnt = Counter(sum(o["v"] for o in q["opciones"]) for q in QUIZ)
    assert len(QUIZ) == 30 and cnt == Counter({1: 15, 2: 9, 3: 6}), cnt
    for q in QUIZ:
        n = sum(o["v"] for o in q["opciones"])
        assert len(q["explicacion"]) >= 200, q["id"]
        assert not re.search(r"\b(Lionel|Guadalupe|Ortega|Sakamoto|Mariano|Rodr[ií]guez|Olmedo)\b", json.dumps(q, ensure_ascii=False))
    # lo viejo intacto
    ids_sec = {s["id"]: s for s in u["secciones"]}
    for s in base["secciones"]:
        assert ids_sec[s["id"]] == s
    assert u["quiz"][:40] == base["quiz"] and u["glosario"][:len(base["glosario"])] == base["glosario"]
    assert u["desarrollo"] == base["desarrollo"] and u["conexiones"] == base["conexiones"]
    assert u["auditoria"][:len(base["auditoria"])] == base["auditoria"]
    assert u["fidelidad"]["huecos"] == base["fidelidad"]["huecos"]
    assert u["fidelidad"]["fuentes"].startswith(base["fidelidad"]["fuentes"])
    assert u["intro"].startswith(base["intro"])
    for k in ("id", "titulo", "corto", "fuente", "peso"):
        assert u[k] == base[k]
    # sin nombres propios de personas en el texto nuevo
    nuevo = json.dumps([SECCION_SP, GLOSARIO_NUEVO, AUDITORIA_NUEVA, FUENTES_ADD, AGREGADO_ADD, INTRO_ADD], ensure_ascii=False)
    assert not re.search(r"\b(Lionel|Guadalupe|Ortega|Sakamoto|Mariano|Rodr[ií]guez|Olmedo|Jaimovich|Le[oó]n)\b", nuevo)
    assert "<br" not in nuevo and "style=" not in nuevo

    with open(OUT, "w", encoding="utf-8") as f:
        f.write("ASO.addUnit(" + json.dumps(u, ensure_ascii=False, indent=1) + ");\n")

    # métricas de las 30 nuevas
    import statistics
    lc, li, larga, prop = [], [], 0, []
    for q in QUIZ:
        ops = q["opciones"]; corr = [o for o in ops if o["v"]]
        larga += max(ops, key=lambda o: len(o["t"])) in corr
        prop.append(len(corr) / len(ops))
        lc += [len(o["t"]) for o in corr]; li += [len(o["t"]) for o in ops if not o["v"]]
    print(f"nuevas: más larga correcta {larga}/30 (esperado {sum(prop):.1f}); "
          f"ratio {statistics.mean(lc)/statistics.mean(li):.3f}; reparto {dict(sorted(cnt.items()))}")
    print("escrito", os.path.abspath(OUT))

if __name__ == "__main__":
    main()
