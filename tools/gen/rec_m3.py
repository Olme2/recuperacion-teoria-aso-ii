#!/usr/bin/env python3
"""Amplía el Módulo 3 (Objetos de AD DS) para el recuperatorio de ASO II.

Lee  /home/claude/calibracion-rec/base/m3.js  (módulo aprobado, no se toca),
le AGREGA: sección m3-sp (lo que dijo el profe en las consultas), 30 preguntas
en formato del parcial ("pide": "cuales"), glosario, auditoría, fidelidad e intro,
y escribe /home/claude/recuperacion-teoria-aso-ii/data/m3.js.

Fuentes de lo nuevo: consulta1-correccion-parcial.md y consulta2-general.md (dic. 2026).
"""
import json, re, copy, os

BASE = "/home/claude/calibracion-rec/base/m3.js"
OUT = "/home/claude/recuperacion-teoria-aso-ii/data/m3.js"


def cargar(path):
    src = open(path, encoding="utf-8").read().strip()
    m = re.match(r"^ASO\.addUnit\((.*)\);?\s*$", src, re.S)
    return json.loads(m.group(1))


# ---------------------------------------------------------------- A. sección nueva
SP_HTML = """
<p>El problema: desaprobaste con preguntas que "sabías" porque marcaste de más o leíste a medias. En la corrección del Primer Parcial y en la consulta general el profesor dijo, pregunta por pregunta, qué vale y por qué. Para objetos de AD DS hay tres cosas: la pregunta de <b>cuenta de usuario</b> (la única del parcial con tres correctas), el <b>grupo de distribución</b> y la relación entre <b>GPO, grupos y unidades organizacionales</b>.</p>
<div class="trampa"><b>Así lo toma la cátedra</b><p>"Todo lo que está preguntado acá, salvo excepciones que les pedí que estudien un poquito, es lo que yo me he cansado de decir en las clases, de una u otra manera." Y sobre el formato: los exámenes de Microsoft "no te dicen cuántos, porque se supone que ahí es donde vos aplicás el máximo de lo que sabés sobre ese punto". El recuperatorio va a ser "algo muy, muy parecido a lo que fue el primer parcial, corto, medianamente rápido", y multiple choice "casi con seguridad".</p></div>
<p>Otra regla que dio en la consulta general: las preguntas son <b>casos concretos</b>, no hipótesis. "La idea en este tipo de evaluaciones es no entrar a divagar, es presentar casos concretos donde uno, en base a lo que sabe y un poquito más de sentido común, decir bueno, va por aquí o va para allá." No busques la excepción rebuscada que haría verdadera una opción: leé la opción como está escrita.</p>

<h4>Parcial 1, pregunta 5: la cuenta de usuario</h4>
<p>Enunciado: "Encierre con un círculo la o las letras de las afirmaciones que son verdaderas acerca de la cuenta de usuario." Cinco opciones, <b>tres correctas</b>.</p>
<div class="tbl"><table><thead><tr><th>Opción (textual hasta donde se escucha)</th><th>¿Correcta?</th><th>Lo que dijo el profe</th></tr></thead><tbody>
<tr><td>"Una cuenta de usuario del dominio permite asignar permisos en una carpeta, como así también permite que el usuario pueda iniciar sesión en un servidor de escritorio remoto."</td><td><b>Sí</b></td><td>"Verdad."</td></tr>
<tr><td>"Una cuenta de usuario del dominio permite asignar permisos NTFS sobre una carpeta, pero no permite asignar permisos de carpeta [compartida]…"</td><td>No</td><td>"Mentira de aquí a Bolivia. Es grosera esa mentira."</td></tr>
<tr><td>"Una cuenta de usuario del dominio no puede ser agregada directamente al grupo…" (el resto no se escucha)</td><td>No</td><td>"Otra mentira grosera, hemos visto clases enteras de eso."</td></tr>
<tr><td>"Una cuenta de usuario del dominio permite configurar desde qué equipo cliente y cuántas horas al día [se puede logear]."</td><td><b>Sí</b></td><td>"Totalmente verdad. Hemos visto muchos ejemplos."</td></tr>
<tr><td>"La contraseña de una cuenta de usuario del dominio puede no expirar nunca, como así también un usuario del dominio con privilegios de administrador puede deshabilitarla."</td><td><b>Sí</b></td><td>"Es verdad […] lo cual es verdad."</td></tr>
</tbody></table></div>
<div class="trampa"><b>Así lo toma la cátedra</b><p>Es la misma mecánica de 2025 (P25-T1 y P25-T2, pregunta 8): primera mitad textual de M3 p6–p7 y un conector que la confirma ("como así también", verdadera) o la anula ("pero no", falsa). Lo nuevo de 2026:</p>
<ul><li>"no permite asignar permisos de carpeta compartida" es falso porque p6 pone en la lista <i>carpetas compartidas</i> junto con archivos, impresoras y objetos de AD DS. "Mentira de aquí a Bolivia."</li>
<li>"no puede ser agregada directamente al grupo…" es falso: una cuenta de usuario se agrega directamente a grupos (en p12, la U aparece como miembro posible de todos los ámbitos). "Hemos visto clases enteras de eso."</li>
<li>La opción de la contraseña se dio vuelta respecto de 2025: en P25-T1 decía "no puede ser deshabilitada por el usuario Administrator" (falsa); en 2026 dice "un usuario del dominio con privilegios de administrador puede deshabilitarla" (verdadera). Las dos mitades son verdaderas: Account expires <i>Never</i> / Password never expires (captura de p6) y <code>Disable-ADAccount</code> (p26).</li>
<li>"Desde qué equipo cliente y cuántas horas al día" = Log on to + Log on hour (p7). Es la opción que se repite en los tres parciales.</li></ul>
<p>Esta fue la pregunta con más correctas del parcial: tres de cinco. En el resto, la mayoría tenía <b>una sola</b>. Que una pregunta de cuenta de usuario tenga tres correctas no quiere decir que todas las de "¿cuál o cuáles?" tengan varias.</p></div>
<div class="agregado"><b>Agregado: opción reconstruida (dudosa)</b><p>La transcripción corta la tercera opción en "no puede ser agregada directamente al grupo…". No se sabe a qué grupo se refería. El profe la marcó falsa sin matices, y en la misma consulta, contando una automatización con PowerShell, nombró "ponerte o no en el grupo Escritorio Remoto": es probable que fuera ese u otro grupo del dominio. Ojo: si una opción dijera "no puede ser agregada directamente a un grupo <b>Global de otro dominio</b>", sería verdadera, porque el Global sólo acepta miembros de su propio dominio (p12, N/A). Leé a qué grupo se refiere antes de descartarla.</p></div>

<h4>Parcial 1, pregunta 8: políticas distintas por sector (la parte que toca a los grupos)</h4>
<p>Enunciado: "Una empresa necesita que los usuarios temporales se les bloquee la cuenta luego del tercer inicio de sesión fallido. A los usuarios del sector Administración se les bloquee luego de cinco intentos de sesión fallidos. Y a los empleados del Data Center que tengan que usar una clave de al menos 10 caracteres. ¿Qué componente o componentes de Active Directory recomienda implementar?" <b>Una sola correcta.</b> El análisis completo es del M6 (GPO); acá va lo que importa de objetos.</p>
<div class="tbl"><table><thead><tr><th>Opción</th><th>¿Correcta?</th><th>Lo que dijo el profe</th></tr></thead><tbody>
<tr><td>"El bosque, porque permite agrupar directamente las cuentas en un dominio de cuentas y asignarles políticas individuales."</td><td>No</td><td>"Esas políticas individuales no atraviesan el bosque." "No se le asignan políticas individuales a las cuentas." "Está mal expresado, obviamente que a propósito, y no solo mal expresado, está incompleto."</td></tr>
<tr><td>"Un árbol de dominio donde en cada dominio aplique las políticas solicitadas."</td><td>No</td><td>"Hermoso un árbol de dominio, pero no es lo que te pide esto."</td></tr>
<tr><td>"La unidad [organizacional]… aplicar políticas distintas de acuerdo a las necesidades de los usuarios…"</td><td><b>Sí</b></td><td>"Esa es la que vale." "La C es la única que está bien ahí."</td></tr>
<tr><td>"Crear un grupo global de dominio por cada necesidad."</td><td>No</td><td>"Nada que ver."</td></tr>
</tbody></table></div>
<div class="trampa"><b>Así lo toma la cátedra</b><p>"Las políticas de cuentas que vos quieras… las tenés que poner en una unidad organizacional y aplicarles políticas, si querés que sean especiales; si no, usás la política del dominio, que es para todos los usuarios del dominio." El grupo global es un distractor del tipo <b>componente equivocado</b>: el grupo sirve para dar permisos (p9) o para excluir de una política, no para recibir políticas. Y el bosque es un distractor <b>incompleto</b>: si dijera "crear las unidades organizacionales y asignarles las políticas diferentes", "ahí estaría bien".</p></div>
<div class="agregado"><b>Agregado: contradicción con lo técnico (no se evalúa en el quiz)</b><p><b>Para el examen:</b> políticas de bloqueo y de contraseña distintas por sector = unidades organizacionales con políticas distintas. "Un grupo global por cada necesidad" es falso.</p>
<p><b>Técnicamente:</b> en un dominio, la política de contraseñas y de bloqueo de cuentas que se define por GPO sólo rige a nivel dominio; una GPO enlazada a una OU no cambia esos valores para las cuentas del dominio. Para tener valores distintos por sector existen las <i>Fine-Grained Password Policies</i>, que se aplican a usuarios o a <b>grupos globales de seguridad</b>, no a OU. O sea: lo que la cátedra marca como "nada que ver" es, en la práctica, cómo se resuelve. Los cmdlets aparecen en el mapa de M3 p25 (<code>New-ADFineGrainedPasswordPolicy</code>, <code>Add-ADFineGrainedPasswordPolicySubject</code>, <code>Get-ADUserResultantPasswordPolicy</code>), pero la cátedra no los explica. En el recuperatorio, respondé lo del profe.</p></div>

<h4>Parcial 1, pregunta 7: una herramienta de este módulo en Server Core</h4>
<p>La pregunta es del M1 ("Un administrador instala Windows Server 2012 formato Server Core… ¿Qué herramienta o herramientas puede utilizar para realizar las tareas localmente?"), pero una de las opciones usa un snap-in de M3 p4: "Active Directory Users and Computers que utiliza…". El profe: "Mentira, eso es gráfico." La única correcta era la de sconfig y CMD.</p>
<div class="trampa"><b>Así lo toma la cátedra</b><p>Distractor de <b>categoría de herramienta equivocada</b>: ADUC, ADAC y los demás snap-ins (p3–p4) son herramientas gráficas y no se usan localmente en un Server Core. Lo que el material dice para Server Core está en p21: las herramientas de línea de comandos "permite[n] administrar el Active Directory en instalaciones de Windows Server Core".</p></div>

<h4>Consulta: el grupo de distribución</h4>
<p>Un alumno preguntó en qué caso práctico sirve un grupo de distribución. Respuesta textual: "Únicamente en el caso de que vos asociés ese grupo a aplicaciones de correo electrónico." "¿Solo para eso?" "Solo para eso."</p>
<div class="trampa"><b>Así lo toma la cátedra</b><p>Coincide con M3 p9 ("Usados con aplicaciones de Mail, no se les puede asignar permisos"). Cualquier opción que le dé a un grupo de distribución <b>otra función</b> es falsa: permisos NTFS o de carpeta compartida (MOD 6c), delegación sobre una OU, filtrar una GPO. Cuidado con el espejo: el "únicamente" es del grupo de <b>distribución</b>. El de <b>seguridad</b> da permisos y <i>también</i> puede usarse con correo (p9).</p></div>

<h4>Consulta: GPO, grupos y unidades organizacionales</h4>
<p>Lo que respondió el profesor, condensado sin perder datos:</p>
<ul><li>"A las políticas no se les asigna a los grupos, porque la política solo se le asigna o a una cuenta de computadora o a una cuenta de usuario." Repregunta sobre grupos: "No, grupos no. Tenés cuentas de computadora o cuentas de usuario."</li>
<li>Si querés que una cuenta tenga una política específica, la ubicás en una <b>unidad organizacional</b> y a la OU "le enlazás las políticas, le linkeás las distintas GPO que hayas creado".</li>
<li>No hay que hacer nada por cada cuenta: "Tenés que agarrar y mover la cuenta de computadora y la cuenta de usuario a la unidad organizacional, nada más, una sola vez. Cuando vos la movés, o cuando la creás a la cuenta en la unidad organizacional, directamente por default heredan el permiso de ejecutar las políticas que están enlazadas."</li>
<li>Los grupos sirven para <b>excluir</b>: "vos al usuario lo podés poner dentro de grupos que no tengan permiso para ejecutar la política, y bueno, no la va a ejecutar". Ejemplo del profe: en la OU hay un "pseudo-administrador" al que no querés que la directiva le saque el comando Ejecutar; aunque siga en la OU, no se le ejecuta.</li>
<li>Si con una sola directiva te alcanza y no querés OU extra: "deberías usar la directiva por default que viene a nivel dominio". Si querés una única política para todos los controladores de dominio: "la directiva que viene por default para los controladores de dominio".</li>
<li>Sobre agrupar cuentas: "es un beneficio grandísimo cada vez que vos tenés que asignar permisos, privilegios: permisos NTFS o de carpeta compartida, y privilegios a todo nivel".</li></ul>
<div class="tbl"><table><thead><tr><th>Objeto</th><th>Qué hace con una GPO</th><th>Qué hace con permisos</th></tr></thead><tbody>
<tr><td>Unidad organizacional</td><td>Se le <b>enlaza</b> la GPO; las cuentas que contiene la heredan</td><td>Su DACL permite delegar tareas administrativas (p19)</td></tr>
<tr><td>Cuenta de usuario / de computadora</td><td><b>Ejecuta</b> la GPO si está en la OU (o a nivel dominio)</td><td>Recibe permisos y privilegios (p6)</td></tr>
<tr><td>Grupo de seguridad</td><td>No recibe la GPO: sirve para <b>excluir</b> cuentas</td><td>Recibe permisos (p9)</td></tr>
<tr><td>Grupo de distribución</td><td>Nada</td><td>Nada: "únicamente" correo electrónico</td></tr>
<tr><td>Contenedores por defecto (Users, Computers)</td><td>No son OU (p16): no se les enlaza GPO</td><td>—</td></tr>
</tbody></table></div>
<div class="agregado"><b>Agregado: precisión técnica</b><p>Una GPO se vincula a un sitio, a un dominio o a una OU, y actúa sobre las cuentas de usuario y de computadora que quedan dentro de ese contenedor. El filtrado de seguridad se hace con grupos (por defecto, <i>Authenticated Users</i>): sacando ese grupo y agregando otro se puede limitar la GPO a los miembros de un grupo, pero siempre dentro del contenedor enlazado. No contradice lo que dijo el profe ("los grupos filtran"); sólo agrega que el filtro también puede incluir, no sólo excluir. En el examen, usá su formulación: la GPO no se asigna al grupo.</p></div>

<h4>Consulta: permisos NTFS y de carpeta compartida (lo que justifica la opción falsa de la pregunta 5)</h4>
<p>"Los permisos NTFS se pueden asignar tanto a archivos como a carpetas. Se ejecutan siempre, siempre: estés logueado desde la red o estés logueado localmente. Los permisos de carpeta compartida son permisos que se otorgan solo sobre carpetas que yo quiero compartir para que solo sean accedidas desde la red." Por la red se aplican <b>los dos</b>; localmente, <b>sólo NTFS</b>. El permiso de carpeta compartida es "una puerta de entrada a los usuarios desde la red". Una cuenta de usuario puede recibir los dos sobre la misma carpeta: por eso "NTFS sí, pero carpeta compartida no" es una mentira grosera. El detalle de permisos es del M5.</p>

<h4>Lo que contó sobre automatizar altas con PowerShell</h4>
<p>En la corrección, a propósito de Server Core y PowerShell, el profe describió una infraestructura real de una minera con todo automatizado: llega una PC nueva que va a entrar al dominio, arranca con una imagen del sistema operativo, se inicia sesión con una clave que después el usuario tiene que cambiar, y un script llama a otro script en PowerShell que "ya estaba creada la cuenta, lo que hacía era darte permisos NTFS, ponerte o no en el grupo Escritorio Remoto, darte salida, configurarte el default gateway… te metía dentro de una unidad organizacional, te hacía heredar una GPO y listo". También: con PowerShell "podés escribir programas y ejecutarlos. De hecho, así administran remotamente servidores", porque usa "un ancho de banda muy chiquito", mientras que el escritorio remoto "te da más superficie de ataque".</p>
<p>Es el mismo argumento de M3 p21: la línea de comandos permite hacer operaciones "a granel" y administrar AD en Server Core. Y repite la idea de la consulta: la cuenta va a una OU y de ahí hereda la GPO.</p>

<h4>Consulta: roles que tocan a los objetos (Infrastructure Master y RID)</h4>
<p>El tema es del M2, pero afecta a las cuentas. Sobre el Infrastructure Master: "a los usuarios en este árbol integrado los puedo mover de un dominio a otro dominio […] cuál va a ser el nuevo identificador, qué permisos va a heredar, una cuestión que tiene sus complejidades que no es del alcance de la materia, pero sí saber que yo para poder mover usuarios entre dominios necesito del auxilio de este rol". Según el profe, el ID es único por dominio, y el Infrastructure Master guarda la relación entre el ID que el usuario tenía en el dominio A y el que tiene en el dominio B, para mantener permisos si el administrador lo desea.</p>
<div class="agregado"><b>Agregado: contradicción con lo técnico (RID Master)</b><p><b>Para el examen:</b> el profe explicó el RID como el identificador relativo que un dominio de recursos le asigna a un usuario de <i>otro</i> dominio para darle permiso sobre un recurso (RID 1 al de B, RID 2 al de C…).</p>
<p><b>Técnicamente (Microsoft):</b> el RID Master entrega bloques de RID a los controladores de dominio de su dominio, y cada objeto nuevo que se crea (cuenta de usuario, de grupo, de computadora) recibe un SID formado por el SID del dominio más un RID. Por eso importa en este módulo: cada alta de cuenta consume un RID. No va al quiz.</p></div>
"""

AUDIT_NUEVA = [
    "Parcial 1: P5 cuenta de usuario (5 opciones, 3 correctas)",
    "Parcial 1: P8 políticas distintas por sector, opción 'grupo global por cada necesidad'",
    "Parcial 1: P7 Server Core, opción Active Directory Users and Computers (gráfica)",
    "Consulta: grupo de distribución únicamente para correo electrónico",
    "Consulta: GPO, grupos y unidades organizacionales (los grupos filtran, la cuenta en la OU hereda)",
    "Consulta: directiva por defecto del dominio y de los controladores de dominio",
    "Consulta: permisos NTFS vs carpeta compartida (vínculo con la cuenta de usuario)",
    "Consulta: automatización de altas con PowerShell y administración remota",
    "Consulta: Infrastructure Master y RID (mover usuarios entre dominios)",
    "Consulta: las preguntas son casos concretos, no hipótesis",
]

GLOSARIO_NUEVO = [
    {"termino": "Password never expires / Account expires: Never",
     "def": "Opciones de la cuenta (captura de M3 p6) para que la contraseña o la cuenta no venzan. En el Parcial 1, \"la contraseña de una cuenta de usuario del dominio puede no expirar nunca\" fue verdadera.",
     "seccion": "m3-sp"},
    {"termino": "Deshabilitar una cuenta",
     "def": "Dejar la cuenta inutilizable sin borrarla. Lo puede hacer un usuario con privilegios de administrador (verdadera en el Parcial 1; falsa en 2025 la versión \"no puede ser deshabilitada\"). Cmdlet Disable-ADAccount (p26).",
     "seccion": "m3-sp"},
    {"termino": "Exclusión de una GPO por grupo",
     "def": "Según el profe, la GPO no se asigna a grupos: se enlaza a la OU y la ejecutan las cuentas de usuario y de computadora que están ahí. Una cuenta puesta en un grupo sin permiso para ejecutar la política queda excluida aunque siga en la OU.",
     "seccion": "m3-sp"},
    {"termino": "Directiva por defecto del dominio",
     "def": "La directiva que viene a nivel dominio y rige para todos los usuarios del dominio. Es la opción si alcanza con una sola directiva y no se quieren OU extra. Para los controladores de dominio existe su propia directiva por defecto.",
     "seccion": "m3-sp"},
    {"termino": "Fine-Grained Password Policy",
     "def": "Agregado: política de contraseña y bloqueo que se aplica a usuarios o grupos globales de seguridad. En el material sólo aparece en el mapa de cmdlets de p25. Para el examen manda el profe: políticas de cuenta distintas por sector = OU con políticas distintas.",
     "seccion": "m3-sp"},
]

FID_FUENTES = (" Ampliación para el recuperatorio (dic. 2026): sección m3-sp y 30 preguntas en formato del parcial,"
               " a partir de la corrección del Primer Parcial (pregunta 5 de cuenta de usuario, y la parte de grupos y"
               " Server Core de las preguntas 8 y 7) y de la consulta general (grupo de distribución, GPO/grupos/OU,"
               " NTFS vs carpeta compartida, Infrastructure Master y RID), citadas textualmente.")
FID_AGREGADO = (" En m3-sp: reconstrucción dudosa de la opción truncada \"no puede ser agregada directamente al grupo…\";"
                " contradicciones explicadas con 'Para el examen' / 'Técnicamente' (políticas de cuenta por OU vs Fine-Grained"
                " Password Policies aplicadas a grupos globales; RID Master); precisión sobre vínculo de GPO a sitio/dominio/OU"
                " y filtrado de seguridad. Esos puntos no se evalúan en el quiz.")

INTRO_NUEVA = "<p>Para el recuperatorio, empezá por la sección nueva <b>Lo que dijo el profe en las consultas</b>: la pregunta real de cuenta de usuario, el grupo de distribución y GPO con grupos y OU.</p>"


# ---------------------------------------------------------------- B. 30 preguntas
def Q(n, sec, tema, sobre, ops, expl):
    return {"id": f"m3-r{n:02d}", "seccion": sec, "tema": tema, "pide": "cuales",
            "sobre": sobre,
            "opciones": [{"t": t, "v": v} for t, v in ops],
            "explicacion": expl}


V, F = True, False

QUIZ = [
 Q(1, "m3-s2", "Cuenta de usuario (caso)",
   "Un administrador crea en el contenedor por defecto Users la cuenta de dominio de una contadora que trabaja sólo por la mañana y desde la PC de su oficina. En el dominio existe la OU Contaduría con sus propias GPO. ¿Cuál o cuáles de las siguientes afirmaciones sobre esa cuenta son correctas?",
   [("Permite configurar que la contadora inicie sesión sólo desde la PC de su oficina y sólo en el horario de la mañana.", V),
    ("Permite asignarle permisos NTFS sobre sus carpetas, pero los permisos de carpeta compartida se asignan exclusivamente a grupos.", F),
    ("Su contraseña puede configurarse para que no expire nunca, aunque una vez creada la cuenta sólo la propia usuaria puede deshabilitarla.", F),
    ("Por haberse creado en el contenedor Users ya queda alcanzada por las GPO enlazadas a la OU Contaduría del dominio.", F)],
   "Sólo es correcta la de iniciar sesión desde su PC y en la mañana: son los atributos Log on to y Log on hour (M3 p7), la opción que se repite en todos los parciales. La de carpeta compartida mete un absoluto falso: p6 permite dar permisos sobre carpetas compartidas a la cuenta, no sólo a grupos. La de la contraseña arranca bien (puede no expirar) pero inventa que sólo la usuaria la deshabilita: un administrador puede hacerlo (Parcial 1, verdadera). La de la OU contradice el caso: Users es un contenedor, no la OU Contaduría, así que las GPO de esa OU no le llegan hasta que se mueva la cuenta."),

 Q(2, "m3-s2", "Cuenta de usuario",
   "¿Cuál o cuáles de las siguientes afirmaciones acerca de una cuenta de usuario del dominio son verdaderas?",
   [("Permite denegar el inicio de sesión en un servidor determinado, como así también denegar el acceso a una impresora del dominio.", V),
    ("Permite asignar permisos de carpeta compartida sobre una carpeta, como así también permisos NTFS sobre sus archivos.", V),
    ("Puede tener una fecha de vencimiento de la cuenta y, además, un usuario con privilegios de administrador puede deshabilitarla.", V),
    ("Puede ser miembro de grupos de seguridad, pero no de un grupo Universal sin pasar antes por un grupo Global del dominio.", F)],
   "Son verdaderas tres. La de denegar logeo e impresora sale de p6, donde todo va de a pares Permitir o Denegar (logeo sobre computadora o servidor; acceso a impresoras). La de carpeta compartida y NTFS también es p6: la lista incluye archivos, carpetas compartidas y objetos. La del vencimiento y la deshabilitación combina Account Expires (p7) con lo que el profe dio por verdadero en el Parcial 1. La del grupo Universal es falsa: según la tabla de p12 el Universal acepta usuarios (U) del mismo dominio y del bosque; meter globales dentro es una recomendación, no una obligación."),

 Q(3, "m3-s5", "Tipos de grupo (caso)",
   "Una empresa crea el grupo \"Novedades RRHH\" para que los avisos de Recursos Humanos lleguen por correo electrónico a todo el personal. Además, los integrantes de RRHH tienen que poder modificar los archivos de la carpeta Legajos. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   [("Un grupo de distribución alcanza para los avisos por correo, pero para los permisos sobre Legajos hace falta un grupo de seguridad.", V),
    ("Un único grupo de distribución alcanza para las dos cosas, porque también puede recibir permisos NTFS sobre la carpeta Legajos.", F),
    ("Un grupo de seguridad podría cubrir las dos necesidades, porque además de recibir permisos también puede usarse con el correo.", V),
    ("Hace falta un grupo de ámbito Universal, porque es el único ámbito que permite usar un grupo con aplicaciones de correo.", F)],
   "Son correctas dos. La que separa distribución para el correo y seguridad para Legajos sigue a p9 y a la consulta: el de distribución sirve \"únicamente\" para correo electrónico. La que dice que un grupo de seguridad cubre las dos también es p9: se usa para dar permisos y además puede usarse con correo. La que le da permisos NTFS al de distribución es el distractor del modelo de examen (MOD 6c). La del Universal confunde tipo con ámbito: el uso con correo lo define el tipo, no el ámbito, y no hay un ámbito único para eso."),

 Q(4, "m3-s5", "Grupo de distribución",
   "¿Cuál de las siguientes afirmaciones describe correctamente el uso de un grupo de distribución en AD DS?",
   [("Se usa únicamente asociado a aplicaciones de correo electrónico; a este grupo no se le pueden asignar permisos.", V),
    ("Se usa con aplicaciones de correo y, además, para excluir a sus miembros de una GPO enlazada a la OU donde están.", F),
    ("Se usa para delegar tareas administrativas sobre una OU, como resetear contraseñas, sin dar privilegios de administrador.", F),
    ("Se usa para enviar correo a sus miembros y para darles lectura en carpetas compartidas, aunque no permisos NTFS.", F)],
   "La correcta es la de uso único con correo y sin permisos: es textual de la consulta (\"Únicamente en el caso de que vos asociés ese grupo a aplicaciones de correo electrónico\", \"Solo para eso\") y de p9. La de excluir de una GPO le atribuye una función de los grupos de seguridad: excluir es quitar el permiso de ejecutar la política, y a un grupo de distribución no se le asignan permisos. La de delegar en una OU también requiere permisos en la DACL (p19). La de carpetas compartidas es una media verdad: el correo sí, pero ningún permiso."),

 Q(5, "m3-sp", "GPO, grupos y OU (caso)",
   "Un administrador quiere que una GPO que quita el comando Ejecutar se aplique a todos los empleados de Ventas, salvo a un empleado de Ventas que hace tareas de soporte. ¿Qué acción o acciones son correctas?",
   [("Mover una sola vez las cuentas de Ventas a una OU y enlazarle la GPO: las cuentas movidas o creadas ahí la heredan por defecto.", V),
    ("Poner al empleado de soporte en un grupo que no tenga permiso para ejecutar la política, aunque su cuenta siga dentro de la OU.", V),
    ("Crear un grupo global Ventas, agregar las cuentas y asignarle la GPO directamente al grupo, porque las políticas se asignan a grupos.", F),
    ("Sacar al de soporte del dominio, porque una cuenta ubicada en una OU no puede quedar excluida de una GPO enlazada a esa OU.", F)],
   "Son correctas dos, las dos textuales de la consulta. Mover las cuentas a la OU y enlazar la GPO: \"tenés que agarrar y mover la cuenta… una sola vez\" y \"por default heredan el permiso de ejecutar las políticas que están enlazadas\". Excluir al de soporte con un grupo sin permiso: es el ejemplo del pseudo-administrador al que no querés sacarle el Ejecutar. La del grupo global choca con \"a las políticas no se les asigna a los grupos\". La de sacarlo del dominio usa un absoluto falso: sí se puede excluir una cuenta sin moverla."),

 Q(6, "m3-sp", "A qué se aplica una GPO",
   "Según lo explicado por la cátedra, ¿sobre qué objeto u objetos se ejecuta una GPO enlazada a una unidad organizacional?",
   [("Sobre las cuentas de usuario ubicadas en la OU donde se enlazó la GPO, incluidas las que se mueven ahí después.", V),
    ("Sobre las cuentas de computadora ubicadas en la OU donde se enlazó la GPO, incluidas las que se crean ahí después.", V),
    ("Sobre los grupos globales de seguridad de la OU, que la reciben y luego la transmiten a cada uno de sus miembros.", F),
    ("Sobre el contenedor Computers por defecto, de la misma forma que sobre cualquier OU creada por el administrador.", F)],
   "Son correctas las de cuentas de usuario y cuentas de computadora: \"la política solo se le asigna o a una cuenta de computadora o a una cuenta de usuario\", y al moverlas o crearlas en la OU heredan las GPO enlazadas. La de grupos globales que reciben la GPO y la pasan a sus miembros es la idea que el profe descartó dos veces (\"No, grupos no\"): los grupos sirven para excluir. La del contenedor Computers es falsa por M3 p16: ese contenedor no es una OU, y por eso conviene redirigirlo con redircmp.exe."),

 Q(7, "m3-sp", "Directiva por defecto",
   "Un administrador considera que una única directiva le alcanza para todos los usuarios del dominio y no quiere crear unidades organizacionales extra. ¿Qué debería usar?",
   [("La directiva por defecto que viene a nivel dominio, que rige para todos los usuarios del dominio.", V),
    ("La directiva por defecto de los controladores de dominio, que también alcanza a las cuentas de los usuarios.", F),
    ("Un grupo global con todos los usuarios del dominio, al que se le asigna la directiva que necesita.", F),
    ("Una GPO nueva enlazada al contenedor Users, donde quedan por defecto las cuentas de usuario.", F)],
   "La correcta es la directiva por defecto a nivel dominio: \"si vos no quisieras tener unidades organizacionales… deberías usar la directiva por default que viene a nivel dominio\". La de los controladores de dominio existe, pero es para aplicar una única política entre los DC, no para los usuarios: componente equivocado para el caso. La del grupo global choca con que las políticas no se asignan a grupos. La del contenedor Users falla porque Users no es una OU (p16) y no se le enlazan GPO."),

 Q(8, "m3-s2", "Cuenta de usuario: logeo y permisos",
   "Un usuario del dominio tiene que poder iniciar sesión por escritorio remoto en el servidor de aplicaciones y leer la carpeta Informes de ese servidor. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   [("Con su cuenta de usuario del dominio se le puede permitir el logeo en ese servidor y, también, darle permisos sobre Informes.", V),
    ("Con su cuenta se le pueden dar permisos NTFS sobre Informes, pero no permisos de carpeta compartida sobre la misma carpeta.", F),
    ("Hace falta crearle además una cuenta local en el servidor, porque una cuenta del dominio no permite el logeo en servidores.", F),
    ("Basta con agregarlo a un grupo de distribución, que le da a la vez el logeo remoto en el servidor y los permisos sobre Informes.", F)],
   "Sólo es correcta la que combina logeo y permisos con la cuenta del dominio: es la opción verdadera del Parcial 1 (\"permite asignar permisos en una carpeta, como así también permite que el usuario pueda iniciar sesión en un servidor de escritorio remoto\"). La de NTFS sí pero carpeta compartida no es la que el profe llamó \"mentira de aquí a Bolivia\". La de la cuenta local contradice p6, que incluye el logeo sobre una computadora o servidor. La del grupo de distribución le da permisos a un grupo que sólo sirve para correo."),

 Q(9, "m3-sp", "NTFS vs carpeta compartida (caso)",
   "Un usuario del dominio abre la carpeta compartida Proyectos desde su PC, por la red. Otro día inicia sesión localmente en el servidor y abre la misma carpeta. ¿Cuál o cuáles de las siguientes afirmaciones sobre los permisos que se le evalúan son correctas?",
   [("Cuando accede por la red se le aplican tanto los permisos de carpeta compartida como los permisos NTFS de Proyectos.", V),
    ("Cuando inicia sesión localmente en el servidor se le aplican sólo los permisos NTFS de la carpeta Proyectos.", V),
    ("Localmente se le aplican los dos tipos, porque los de carpeta compartida se asignan a la cuenta y no a la conexión.", F),
    ("Por la red se le aplican sólo los de carpeta compartida, porque los NTFS rigen exclusivamente para el acceso local.", F)],
   "Son correctas dos, textuales de la consulta: \"cuando un usuario se loguea desde la red, se le ejecutan tanto los permisos de carpeta compartida como los permisos NTFS. Y cuando un usuario se loguea localmente, solo se ejecutan los permisos NTFS\". La de los dos tipos en local invierte el criterio: el permiso de carpeta compartida es \"una puerta de entrada a los usuarios desde la red\". La de sólo compartida por la red usa un absoluto falso: los NTFS \"se ejecutan siempre, siempre\", local o por red."),

 Q(10, "m3-s13", "Administración en Server Core",
   "Un administrador tiene un controlador de dominio instalado como Server Core y tiene que dar de alta, en ese mismo servidor, 200 cuentas de usuario de una sucursal. ¿Qué herramienta o herramientas del material puede usar localmente?",
   [("Los cmdlets del módulo de Active Directory de Windows PowerShell, como New-ADUser, que se pueden ejecutar desde un script.", V),
    ("La herramienta csvde, importando las cuentas desde un archivo .csv con csvde -i -f filename -k.", V),
    ("Active Directory Users and Computers abierto en el Server Core, creando las cuentas de a una o copiando una plantilla.", F),
    ("Active Directory Administrative Center, porque es la única herramienta que permite crear cuentas de usuario a granel.", F)],
   "Son correctas dos. Los cmdlets de PowerShell (p25–p26) y csvde (p22) son de línea de comandos, y p21 dice que estas herramientas permiten \"administrar el Active Directory en instalaciones de Windows Server Core\" y hacer operaciones a granel. La de ADUC es el distractor del Parcial 1 (\"Mentira, eso es gráfico\"): un snap-in gráfico no se usa localmente en Server Core. La de ADAC suma dos errores: es gráfica (p3–p4) y el \"única herramienta\" es un absoluto que el propio material desmiente."),

 Q(11, "m3-sp", "Cuenta en la OU hereda la GPO",
   "Un administrador creó la OU Compras y le enlazó dos GPO. Las cuentas de usuario de Compras hoy están en el contenedor Users. ¿Qué acción o acciones son necesarias para que esas cuentas reciban las políticas?",
   [("Mover una sola vez las cuentas a la OU Compras, porque desde ahí heredan por defecto las GPO que tiene enlazadas.", V),
    ("Mover las cuentas a la OU Compras y volver a enlazar las dos GPO cada vez que se agregue una cuenta nueva a la OU.", F),
    ("Enlazar las dos GPO al contenedor Users, que por defecto se comporta como una OU más dentro del dominio.", F),
    ("Crear un grupo global Compras, agregarle las cuentas y asignarle las dos GPO a ese grupo en lugar de moverlas.", F)],
   "Sólo hace falta mover las cuentas una vez: \"Tenés que agarrar y mover la cuenta… a la unidad organizacional, nada más, una sola vez\", y desde ahí \"por default heredan\" las políticas enlazadas. La de volver a enlazar cada vez agrega un paso que no existe: es la misma acción correcta con una condición falsa. La del contenedor Users choca con p16: el contenedor por defecto no es una OU. La del grupo global repite el error que el profe corrigió en la consulta: a los grupos no se les asignan políticas."),

 Q(12, "m3-sp", "Componente para políticas distintas (caso)",
   "Una empresa necesita que los usuarios de Depósito tengan el fondo de pantalla corporativo y no puedan abrir el Panel de control, y que los usuarios de Gerencia no tengan esas restricciones. ¿Qué componente o componentes de Active Directory recomienda implementar?",
   [("Unidades organizacionales separadas para Depósito y Gerencia, con la GPO de restricciones enlazada sólo a la OU de Depósito.", V),
    ("Un árbol de dominio nuevo para Depósito, de modo que las restricciones pedidas se apliquen sólo dentro del dominio de ese sector.", F),
    ("Un grupo global de dominio llamado Depósito, al que se le asigna directamente la GPO con las restricciones pedidas.", F),
    ("El grupo incorporado Account Operators, para que sus miembros reciban la configuración restringida del escritorio.", F)],
   "Sólo es correcta la de unidades organizacionales con la GPO enlazada a la de Depósito: es el criterio del Parcial 1 (\"las tenés que poner en una unidad organizacional y aplicarles políticas, si querés que sean especiales\"). El árbol de dominio es el distractor \"verdadero pero no responde\": \"Hermoso un árbol de dominio, pero no es lo que te pide esto\". El grupo global es el \"nada que ver\" de la misma pregunta: las políticas no se asignan a grupos. Account Operators es un incorporado para delegar tareas sobre cuentas (p13–p14), no recibe políticas."),

 Q(13, "m3-s3", "Atributos de la cuenta (caso)",
   "Un pasante trabaja de 8 a 13, sólo en la PC de mesa de entradas, y su contrato termina el 31/12. ¿Qué atributo o atributos de su cuenta de usuario hay que configurar?",
   [("Log on hour, para que sólo pueda iniciar sesión entre las 8 y las 13.", V),
    ("Log on to, para que sólo pueda iniciar sesión desde la PC de mesa de entradas.", V),
    ("Account Expires, con fecha de fin el 31/12, para que la cuenta venza ese día.", V),
    ("User must change password at next log on, para que la cuenta deje de servir el 31/12.", F)],
   "Son correctas tres, todas de la lista de atributos de M3 p7: Log on hour fija en qué horas puede entrar, Log on to desde qué equipos, y Account Expires en qué fecha deja de servir la cuenta (en la captura de p6, Never o End of). La de User must change password at next log on es un atributo real de la misma lista, pero hace otra cosa: obliga a cambiar la contraseña en el próximo inicio de sesión, no vence la cuenta. Es el típico atributo de otro concepto parecido."),

 Q(14, "m3-s3", "Profile path vs Home Folder",
   "Los usuarios de Diseño cambian de estación de trabajo todos los días y necesitan encontrar siempre el mismo escritorio. ¿Qué atributo o atributos de la cuenta de usuario resuelven esto?",
   [("Profile path, que guarda el camino en el servidor donde se almacena el escritorio, para tenerlo desde cualquier estación.", V),
    ("Home Folder, que guarda en una carpeta del servidor el escritorio y los documentos del usuario, para tenerlos desde cualquier estación.", F),
    ("Logon script, que indica el camino en el servidor desde donde se copia el escritorio en cada inicio de sesión.", F),
    ("Log on to, que asocia la cuenta a todas las estaciones donde el usuario inicia sesión durante el día.", F)],
   "Sólo Profile path: p7 lo define como el que \"permite guardar el camino en el servidor, dónde se almacenará el escritorio, y de esta forma poder contar con el mismo desde cualquier estación\". Home Folder existe pero es para guardar documentos u otros archivos en el servidor, no el escritorio. Logon script indica dónde están los scripts que se ejecutan al logon, no copia el escritorio. Log on to limita desde qué equipos puede entrar: hace lo contrario de lo que el caso necesita."),

 Q(15, "m3-s4", "Perfiles con GPO",
   "Hay que redirigir al servidor las carpetas Desktop y Document de los 150 usuarios de la OU Ventas sin configurar cuenta por cuenta. ¿Cuál de las siguientes afirmaciones describe correctamente cómo hacerlo?",
   [("Con una política de grupo aplicada a la OU Ventas, configurada en User configuration\\Policies\\Windows Settings.", V),
    ("Con una política de grupo aplicada a la OU Ventas, configurada en Computer configuration, porque sigue al equipo.", F),
    ("Configurando el Profile path de cada cuenta, que es la única forma de redirigir las carpetas al servidor.", F),
    ("Con un grupo de distribución Ventas al que se le asigna la redirección de carpetas de sus miembros.", F)],
   "La correcta es la GPO en User configuration\\Policies\\Windows Settings aplicada a la OU: M3 p8 dice que con políticas de grupo se redirigen las carpetas de todos los usuarios de la OU donde se aplica, y da esa ruta. La de Computer configuration cambia la rama: la redirección sigue al usuario. La del Profile path es verdadera para una cuenta, pero el \"única forma\" es un absoluto falso y no escala. La del grupo de distribución asigna una política a un grupo que sólo sirve para correo."),

 Q(16, "m3-s6", "Tipo y ámbito",
   "¿Cuál o cuáles de las siguientes afirmaciones sobre el tipo y el ámbito de un grupo en AD DS son correctas?",
   [("El tipo define si el grupo puede recibir permisos; el ámbito define quiénes pueden ser miembros y dónde recibe permisos.", V),
    ("El ámbito define si el grupo puede recibir permisos; el tipo define en qué dominio se le pueden dar esos permisos.", F),
    ("Un mismo grupo tiene a la vez un tipo y un ámbito, como ocurre con un grupo de seguridad de ámbito Global.", V),
    ("Un grupo de distribución no tiene ámbito, porque el ámbito sólo existe en los grupos de seguridad del dominio.", F)],
   "Son correctas dos. El tipo (p9: distribución o seguridad) responde si el grupo recibe permisos, y el ámbito (p12) responde miembros y dónde se lo usa. Un grupo tiene las dos propiedades a la vez: en p27 el ejemplo New-ADGroup lleva -GroupScope Global y -GroupCategory Security. La que intercambia tipo y ámbito es el error clásico. La que le niega el ámbito al de distribución es falsa: un grupo de distribución también es Global, Local de dominio o Universal."),

 Q(17, "m3-s6", "Ámbito Global (caso)",
   "En el dominio ventas.clase.net, hijo de clase.net en el mismo bosque, se crea un grupo de ámbito Global. ¿Qué cuenta o cuentas pueden ser miembros de ese grupo?",
   [("Usuarios y computadoras del propio dominio ventas.clase.net.", V),
    ("Otros grupos de ámbito Global creados en ventas.clase.net.", V),
    ("Usuarios del dominio padre clase.net, porque hay confianza bidireccional entre padre e hijo.", F),
    ("Grupos de ámbito Universal creados en el mismo dominio ventas.clase.net.", F)],
   "Son correctas dos. En la tabla de p12, el Global admite del mismo dominio sólo U, C y GG: usuarios, computadoras y otros grupos globales. La de los usuarios de clase.net mezcla un hecho real (la confianza padre-hijo es bidireccional) con una conclusión falsa: en la columna \"Members from Domain in Same Forest\" el Global tiene N/A. La de los universales del mismo dominio es falsa porque UG no aparece entre los miembros del Global; los universales sí aceptan globales, no al revés."),

 Q(18, "m3-s6", "Ámbito Local de dominio",
   "¿Cuál de las siguientes afirmaciones describe correctamente a un grupo de ámbito Local de dominio?",
   [("Acepta miembros de su dominio, de otros dominios del bosque y de dominios externos de confianza, y recibe permisos sólo en su dominio.", V),
    ("Acepta como miembros sólo usuarios, computadoras y grupos globales de su propio dominio, pero recibe permisos en cualquier dominio de confianza.", F),
    ("Acepta miembros de cualquier dominio del bosque y se le pueden dar permisos en cualquier parte del bosque.", F),
    ("Acepta usuarios locales del servidor además de los del dominio, y recibe permisos sólo en el equipo local.", F)],
   "La correcta es la de miembros de todos lados y permisos sólo en su dominio: en p12, Domain Local admite U, C, GG, DLG, UG del mismo dominio, U, C, GG, UG del bosque y U, C, GG de dominios externos, y \"Anywhere in the domain\". La de miembros sólo del dominio y permisos en dominios de confianza describe al Global. La de cualquier dominio del bosque y permisos en todo el bosque describe al Universal. La de usuarios locales y permisos en el equipo describe al grupo Local de la misma tabla."),

 Q(19, "m3-s6", "Ámbito Universal (caso)",
   "Una organización tiene los dominios norte.empresa.com y sur.empresa.com en el mismo bosque. Necesita un grupo que reúna a los grupos globales de Auditoría de ambos dominios y que reciba permisos sobre recursos de cualquiera de los dos. ¿Qué ámbito o ámbitos de grupo cumplen el requisito?",
   [("Universal, porque acepta grupos globales de cualquier dominio del bosque y recibe permisos en cualquier parte del bosque.", V),
    ("Global, porque a un grupo Global se le pueden dar permisos en cualquier dominio de confianza del bosque.", F),
    ("Local de dominio, porque acepta como miembros a los grupos globales de otros dominios del mismo bosque, como los de Auditoría de ambos.", F),
    ("Local, porque acepta grupos globales de otros dominios del bosque, además de los usuarios locales.", F)],
   "Sólo el Universal: en p12 acepta U, C, GG, UG de cualquier dominio del bosque y recibe permisos \"Anywhere in the forest\". El Global falla en los miembros: sólo acepta cuentas de su propio dominio, aunque es cierto que se lo puede usar en dominios de confianza. El Local de dominio es el distractor \"verdadero pero no alcanza\": acepta globales del bosque, pero recibe permisos sólo en su dominio, y el caso pide recursos de los dos. El Local recibe permisos sólo en el equipo local."),

 Q(20, "m3-s7", "Estrategia IGDLP",
   "Siguiendo la estrategia IGDLP de la cátedra, hay que dar lectura sobre la carpeta Documentos de Ventas a los vendedores de clase.net y a los auditores de otro dominio del mismo bosque. ¿Cuál o cuáles de los siguientes pasos corresponden a esa estrategia?",
   [("Agregar las cuentas de los vendedores al grupo Ventas, de ámbito Global, del dominio clase.net.", V),
    ("Agregar Ventas (Global) y Auditores (Global) al grupo de dominio local Ventas Lectura.", V),
    ("Asignar el permiso Permitir Leer sobre la carpeta al grupo de dominio local Ventas Lectura.", V),
    ("Asignar Permitir Leer directamente a cada auditor, porque las cuentas son de otro dominio.", F)],
   "Son correctas tres: son las letras de la sigla en p11. I y G: las identidades (usuarios) entran en Ventas (Global). DL: Ventas (Global) y Auditores (Global), este último de otro dominio del bosque, entran en Ventas Lectura (Dominio Local). P: el permiso Permitir Leer sobre Documentos de Ventas se asigna a Ventas Lectura. La de dar el permiso a cada auditor rompe la estrategia: justamente el Local de dominio acepta grupos globales de otros dominios del bosque (p12), y así la ACL de la carpeta no se toca."),

 Q(21, "m3-s8", "Grupos incorporados (conteo)",
   "Un bosque tiene un dominio raíz y dos dominios hijos. ¿Cuál o cuáles de las siguientes afirmaciones sobre los grupos incorporados son correctas según la tabla de la cátedra?",
   [("Hay un solo grupo Enterprise Admins, ubicado en el contenedor de usuarios del Forest Root Domain.", V),
    ("Hay tres grupos Schema Admins, uno en el contenedor Built-in de cada dominio del bosque.", F),
    ("Hay un solo grupo Backup Operators, en el contenedor de usuarios del Forest Root Domain.", F),
    ("Los grupos incorporados se crean recién cuando el administrador los agrega desde ADAC.", F)],
   "Sólo la de Enterprise Admins: en la tabla de p14 vive en el contenedor de usuarios del Forest Root Domain, una vez por bosque. Schema Admins está en el mismo lugar que Enterprise Admins, no en el Built-in de cada dominio: hay uno solo. Backup Operators es al revés: está en el contenedor Built-in de cada dominio, así que acá hay tres. La de crearlos desde ADAC contradice la definición de p13: son grupos que se generan al instalar el sistema operativo."),

 Q(22, "m3-s9", "Identidades especiales",
   "¿Cuál de las siguientes afirmaciones describe correctamente a los grupos de identidades especiales?",
   [("Sus miembros los controla automáticamente el sistema operativo, y se usan para dar acceso según el tipo de autenticación o conexión.", V),
    ("Se generan al instalar el sistema operativo, viven en el contenedor Built-in y sus miembros los agrega el administrador.", F),
    ("Sus miembros los controla automáticamente el sistema operativo, y sirven para controlar dinámicamente el acceso NTFS y los privilegios de cada usuario.", F),
    ("Se usan para enviar avisos por correo a todos los usuarios autenticados, por eso no se les pueden asignar permisos.", F)],
   "La correcta es la de miembros controlados por el sistema operativo y acceso según autenticación o conexión: es la definición de p15. La de Built-in y miembros que agrega el administrador describe a los grupos incorporados (p13–p14). La de privilegios dinámicos es el distractor del modelo (MOD 6d): la primera mitad es de p15, pero la diapositiva habla de dar acceso a recursos, no de privilegios. La del correo les atribuye la función del grupo de distribución, que es otro concepto."),

 Q(23, "m3-s9", "Identidades especiales vs incorporados",
   "¿Cuál o cuáles de los siguientes son grupos de identidades especiales según la cátedra?",
   [("Network, cuyos miembros determina el sistema operativo según cómo se accede al recurso.", V),
    ("Account Operators, cuyos miembros agrega el administrador para delegar la gestión de cuentas.", F),
    ("Print Operators, que se genera al instalar el sistema en el contenedor Built-in de cada dominio.", F),
    ("Schema Admins, que existe una sola vez por bosque en el contenedor de usuarios del dominio raíz.", F)],
   "Sólo Network: está en la lista de p15 (Anonymous logon, Authenticated users, Everyone, Network, Creator Owner), y lo que define a esos grupos es que sus miembros los controla el sistema operativo. Account Operators, Print Operators y Schema Admins son grupos incorporados de la tabla de p14, y lo que dice cada opción sobre ellos es cierto: por eso engañan. Ser un grupo real con una descripción correcta no lo convierte en identidad especial; la pregunta es a qué categoría pertenece."),

 Q(24, "m3-s10", "Cuentas de computadora (caso)",
   "Un administrador quiere que las PCs nuevas que se unan al dominio queden en la OU Equipos y reciban sus GPO, en lugar de quedar en el contenedor por defecto. ¿Qué afirmación o afirmaciones son correctas?",
   [("Puede redireccionar el contenedor de computadoras por defecto hacia la OU Equipos con el comando redircmp.exe.", V),
    ("Puede crear antes la cuenta de computadora en la OU Equipos, para asegurar el lugar y las políticas que se aplican.", V),
    ("Es obligatorio crear la cuenta de computadora en AD DS antes de unir la PC al dominio, en cualquier caso.", F),
    ("No necesita hacer nada: el contenedor por defecto es una OU y se le pueden enlazar las GPO de Equipos.", F)],
   "Son correctas dos, de p16 y p17. redircmp.exe redirecciona el contenedor de computadoras por defecto hacia una OU creada por el usuario. Crear antes la cuenta en la OU no es obligatorio, pero \"permite asegurar el lugar dónde se crea, y por lo tanto se le aplicarán las políticas de grupo correctas\". La de que es obligatorio en cualquier caso contradice ese \"no es obligatorio\" de p17. La de que el contenedor es una OU contradice p16: \"El mismo no es una OU\"."),

 Q(25, "m3-s10", "Quién puede unir equipos",
   "¿Qué grupo o grupos tienen por defecto permiso para agregar cuentas de computadoras en cualquier OU del dominio?",
   [("Enterprise Admins", V),
    ("Domain Admins", V),
    ("Account Operators", V),
    ("Server Operators", F),
    ("Backup Operators", F)],
   "Son correctas tres: según M3 p17, por defecto Enterprise Admins, Domain Admins, Administrators y Account Operators tienen permisos para agregar cuentas de computadoras en cualquier OU, y con el asistente de delegación se puede dar el permiso \"Crear objeto computadoras\" a cualquier usuario. Server Operators y Backup Operators son grupos incorporados reales del contenedor Built-in de cada dominio (p14), pero no figuran en esa lista: su función es otra, administrar servidores y hacer copias de seguridad."),

 Q(26, "m3-s11", "Canal seguro (caso)",
   "Se restaura una PC del dominio desde un backup de hace tres meses y sus usuarios ya no pueden iniciar sesión en el dominio desde ella. ¿Cuál de las siguientes afirmaciones describe correctamente la situación?",
   [("Se rompió el canal seguro porque la PC y el controlador de dominio desincronizaron la password; hay que resetearla.", V),
    ("Se rompió el canal seguro y la única solución es reinstalar la PC con el mismo nombre, para que genere un SID y una password nuevos.", F),
    ("Venció la cuenta (Account Expires) de quienes usan esa PC; hay que extenderles la fecha de vencimiento a todos.", F),
    ("Se perdió la delegación de la OU donde está la PC; hay que volver a ejecutar el asistente de delegación.", F)],
   "La correcta es la del canal seguro con password desincronizada: p18 lista \"restaurar una computadora de un viejo backup\" y la desincronización de la password como causas, y dice que hay que resetear la password. La de reinstalar con el mismo nombre es al revés: la reinstalación genera un SID y una password nuevos y es otra causa de rotura, no la solución. La de Account Expires es un atributo de la cuenta de usuario, no de la PC. La de la delegación mezcla otro tema (p19)."),

 Q(27, "m3-s11", "Resetear la cuenta de computadora",
   "El canal seguro entre una PC y el controlador de dominio se rompió. ¿Con qué herramienta o herramientas del material se puede resetear la password de la cuenta de computadora?",
   [("Con Active Directory Users and Computers, desde la cuenta de computadora.", V),
    ("Con netdom.exe o con nltest.exe, desde la línea de comandos.", V),
    ("Con Windows PowerShell, por ejemplo Test-ComputerSecureChannel -Repair.", V),
    ("Con redircmp.exe, que vuelve a crear la cuenta en el contenedor por defecto.", F)],
   "Son correctas tres. M3 p18 enumera las herramientas para resetear la password cuando se rompe el canal seguro: Active Directory Users and Computers, dsmod.exe, netdom.exe, nltest.exe y Windows PowerShell; p28 da el ejemplo Test-ComputerSecureChannel -Repair (\"Verifies or repairs the trust relationship\"). redircmp.exe es un comando real del mismo módulo (p16), pero hace otra cosa: redirecciona el contenedor de computadoras por defecto hacia una OU, no repara ni recrea cuentas."),

 Q(28, "m3-s12", "Delegar administración (caso)",
   "La mesa de ayuda de la sucursal Salta tiene que poder resetear las contraseñas de los usuarios de esa sucursal sin ser administradora del dominio. Los usuarios están en la OU Salta, que tiene OU hijas. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   [("Se usa la DACL de la OU Salta para otorgar esa tarea a un grupo de la mesa de ayuda, con el asistente de delegación.", V),
    ("El permiso delegado sobre la OU Salta se hereda a sus OU hijas, porque los permisos pasan de padres a hijos.", V),
    ("Hay que agregar a la mesa de ayuda al grupo Domain Admins, que es la única forma de resetear contraseñas.", F),
    ("El permiso se hereda de las OU hijas a la OU padre, así la mesa de ayuda también administra todo el dominio.", F)],
   "Son correctas dos, de p19: \"se pueden utilizar las DACL sobre una OU, para otorgar o denegar permisos para realizar distintas tareas administrativas\" (el ejemplo de la diapositiva es resetear la password), los permisos se dan a cuentas de usuario o grupos, y \"son heredados de padres a hijos\". La de Domain Admins usa un absoluto falso: delegar existe justamente para no hacer administrador a nadie. La de la herencia de hijos a padres invierte la dirección que da la diapositiva."),

 Q(29, "m3-s12", "Denegar explícito",
   "Un usuario es miembro de dos grupos: uno tiene permitido crear objetos en la OU Compras y el otro tiene denegado en forma explícita ese mismo permiso. ¿Cuál de las siguientes afirmaciones describe correctamente el resultado?",
   [("No puede crear objetos, porque los permisos se acumulan salvo un denegar explícito, y en tal caso vale siempre denegar.", V),
    ("Puede crear objetos, porque los permisos son acumulativos y el permitir de un grupo se suma sobre el otro grupo.", F),
    ("Puede crear objetos sólo si el grupo que permite es Global y el que deniega es de ámbito Local de dominio.", F),
    ("Depende del orden: vale el permiso del último grupo al que se agregó al usuario, igual que en la precedencia de varias GPO en una misma OU.", F)],
   "La correcta es que no puede: p19 dice que los permisos \"son acumulativos, excepto se otorgue en forma explícita el permiso denegar; en tal caso, vale siempre denegar\". La de que puede porque se acumulan es la mitad de la regla sin la excepción: incompleta a propósito. La del ámbito Global o Local de dominio mezcla un concepto de p12 que no decide nada acá. La del último grupo trae la lógica de \"gana la última aplicada\" de la precedencia de GPO, que es de otro tema."),

 Q(30, "m3-s13", "Beneficios de la línea de comandos",
   "¿Cuál o cuáles de los siguientes son beneficios de usar herramientas de línea de comandos para administrar AD DS, según la cátedra?",
   [("Realizar conjuntos de operaciones en forma rápida, por ejemplo crear cuentas de usuario a granel.", V),
    ("Administrar el Active Directory en instalaciones de Windows Server Core, que no tienen interfaz gráfica.", V),
    ("Generar programas con interfaces gráficas personalizadas que ejecutan un comando al hacer clic.", V),
    ("No depender del módulo de AD, porque PowerShell trae los cmdlets de AD en todo Windows Server 2012.", F)],
   "Son correctas tres: las tres son los beneficios de p21 (operaciones a granel, programas con interfaces gráficas personalizadas que ejecutan un comando al hacer clic, y administrar AD en Server Core). La última mezcla algo verdadero con algo falso: p5 dice que Windows PowerShell se instala por defecto con Windows Server 2012, pero el módulo de Active Directory sólo está presente al instalar el rol de controlador de dominio o las herramientas RSAT."),
]


def main():
    base = cargar(BASE)
    u = copy.deepcopy(base)

    u["secciones"].insert(0, {"id": "m3-sp", "titulo": "Lo que dijo el profe en las consultas",
                              "estrellas": 3, "pags": "consultas dic. 2026", "html": SP_HTML.strip()})
    u["quiz"] = u["quiz"] + QUIZ
    have = {g["termino"] for g in u["glosario"]}
    u["glosario"] = u["glosario"] + [g for g in GLOSARIO_NUEVO if g["termino"] not in have]
    u["auditoria"] = u["auditoria"] + [{"tema": t, "seccion": "m3-sp", "estado": "cubierto"} for t in AUDIT_NUEVA]
    u["fidelidad"]["fuentes"] = u["fidelidad"]["fuentes"] + FID_FUENTES
    u["fidelidad"]["agregado"] = u["fidelidad"]["agregado"] + FID_AGREGADO
    u["intro"] = u["intro"] + INTRO_NUEVA

    # --- comprobación: lo viejo intacto
    secs = {s["id"]: s for s in u["secciones"]}
    for s in base["secciones"]:
        assert secs[s["id"]] == s, s["id"]
    assert u["quiz"][:len(base["quiz"])] == base["quiz"]
    assert u["glosario"][:len(base["glosario"])] == base["glosario"]
    assert u["desarrollo"] == base["desarrollo"]
    assert u["auditoria"][:len(base["auditoria"])] == base["auditoria"]
    assert u["conexiones"] == base["conexiones"]
    assert u["intro"].startswith(base["intro"])
    for k in ("fuentes", "agregado"):
        assert u["fidelidad"][k].startswith(base["fidelidad"][k])
    assert u["fidelidad"]["huecos"] == base["fidelidad"]["huecos"]

    # --- reglas propias de las 30 nuevas
    from collections import Counter
    cnt = Counter(sum(o["v"] for o in q["opciones"]) for q in QUIZ)
    assert cnt == {1: 15, 2: 9, 3: 6}, cnt
    for q in QUIZ:
        assert len(q["explicacion"]) >= 200, (q["id"], len(q["explicacion"]))
        n = sum(o["v"] for o in q["opciones"])
        if re.search(r"¿Cuál de las|¿Qué debería", q["sobre"]):
            assert n == 1, q["id"]
    larga = sum(max(q["opciones"], key=lambda o: len(o["t"]))["v"] for q in QUIZ)
    lc = [len(o["t"]) for q in QUIZ for o in q["opciones"] if o["v"]]
    li = [len(o["t"]) for q in QUIZ for o in q["opciones"] if not o["v"]]
    esp = sum(sum(o["v"] for o in q["opciones"]) / len(q["opciones"]) for q in QUIZ) / len(QUIZ)
    print(f"30 nuevas: reparto {dict(sorted(cnt.items()))} · más larga correcta {larga}/30 = {100*larga/30:.0f}% "
          f"(esperado {100*esp:.0f}%) · ratio {sum(lc)/len(lc)/(sum(li)/len(li)):.2f}")

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        f.write("ASO.addUnit(" + json.dumps(u, ensure_ascii=False, indent=1) + ");\n")
    print("escrito", OUT)


if __name__ == "__main__":
    main()
