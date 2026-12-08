#!/usr/bin/env python3
"""Amplía el Módulo 6 (GPO y hardening) para el recuperatorio de ASO II.

Lee /home/claude/calibracion-rec/base/m6.js (ASO.addUnit(<json>);), le AGREGA:
  A. la sección m6-sp "Lo que dijo el profe en las consultas" al principio;
  B. 30 preguntas en formato del parcial ("cuales") al final del quiz;
  C. glosario, auditoría, fidelidad e intro (sólo agregados).
y escribe data/m6.js. No borra ni reescribe nada de la base.
"""
import copy, json, os, re

BASE = "/home/claude/calibracion-rec/base/m6.js"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "data", "m6.js")


def cargar(path):
    src = open(path, encoding="utf-8").read().strip()
    m = re.match(r"^ASO\.addUnit\((.*)\);?\s*$", src, re.S)
    return json.loads(m.group(1))


u = cargar(BASE)
base = copy.deepcopy(u)

# ---------------------------------------------------------------------------
# A. Sección nueva: lo que dijo el profe
# ---------------------------------------------------------------------------
SP = (
    '<p>En la consulta de corrección el profesor repasó las dos preguntas del Primer Parcial que caen en este módulo '
    '(dónde se guardan los componentes de una GPO y qué usar para dar políticas distintas a cada sector), y en la consulta '
    'general contestó tres dudas de GPO: a quién se aplica una GPO, qué precedencia hay entre varias GPO de la misma OU y qué '
    'se guarda en SYSVOL. Dijo que el recuperatorio va a ser "muy, muy parecido a lo que fue el primer parcial, corto": esto es '
    'lo primero que tenés que tener firme del módulo.</p>'

    # ---------------- Parcial 1, pregunta 2
    '<h4>Parcial 1, pregunta 2: dónde se almacenan los componentes de una GPO</h4>'
    '<p><b>Enunciado:</b> "¿Cuál de las siguientes afirmaciones describe correctamente cómo se almacenan los componentes de una GPO?". '
    'Enunciado en singular y, efectivamente, <b>una sola</b> correcta.</p>'
    '<div class="tbl"><table><thead><tr><th>Opción (en el orden en que la leyó el profesor)</th><th>¿Correcta?</th><th>Qué dijo el profesor</th></tr></thead><tbody>'
    '<tr><td>"Tanto Group Policy Container como Group Policy Template se almacenan exclusivamente en SYSVOL"</td><td>No</td><td>"mentira". El GPC no está en SYSVOL sino en la base de datos de AD (p7); el "exclusivamente" es la trampa.</td></tr>'
    '<tr><td>"El Group Policy Container se almacena en Active Directory y el Group Policy Template en SYSVOL"</td><td><b>Sí</b></td><td>"eso es verdad". Es la diapositiva p7 tal cual.</td></tr>'
    '<tr><td>"El Group Policy Container se almacena en el equipo cliente…" (el final de la opción no está en la grabación)</td><td>No</td><td>"una tontera". El cliente <i>consulta</i> el GPC para saber la versión; no lo guarda.</td></tr>'
    '<tr><td>"Ambos componentes se almacenan exclusivamente en el equipo donde el administrador crea la GPO."</td><td>No</td><td>"no tiene nada que ver". La consola desde la que se crea la GPO no guarda nada de la GPO.</td></tr>'
    '</tbody></table></div>'
    '<div class="trampa"><b>Así lo toma la cátedra</b><p>Sobre la opción del equipo del administrador: "No. Se almacenan ahí: en SYSVOL, que se replica a través de todos los controladores de dominio, y en el Group Policy Container." '
    'Los tres distractores son el mismo mecanismo, <b>lugar equivocado</b> (sólo SYSVOL, el cliente, el equipo del admin), y dos lo refuerzan con un absoluto ("exclusivamente"). '
    'Regla para no cruzarlos: GPC = <b>AD</b>, información de versiones; GPT = <b>SYSVOL</b>, todos los settings.</p></div>'

    # ---------------- Parcial 1, pregunta 8
    '<h4>Parcial 1, pregunta 8: políticas distintas por sector</h4>'
    '<p><b>Enunciado:</b> "Una empresa necesita que los usuarios temporales se les bloquee la cuenta luego del tercer inicio de sesión fallido. '
    'A los usuarios del sector Administración se les bloquee luego de cinco intentos de sesión fallidos. Y a los empleados del Data Center que tengan que usar '
    'una clave de al menos 10 caracteres. ¿Qué componente o componentes de Active Directory recomienda implementar?". '
    'Dice "componente o componentes", pero había <b>una sola</b> correcta: el plural abierto no indica cuántas marcar.</p>'
    '<div class="tbl"><table><thead><tr><th>Opción (en el orden en que la leyó el profesor)</th><th>¿Correcta?</th><th>Qué dijo el profesor</th></tr></thead><tbody>'
    '<tr><td>"El bosque", "porque permite agrupar directamente las cuentas en un dominio de cuentas y asignarles políticas individuales"</td><td>No</td><td>"esas políticas individuales no atraviesan el bosque"; "no se le asignan políticas individuales a las cuentas"; "está mal expresado —bueno, obviamente que a propósito— y no solo mal expresado, está incompleto."</td></tr>'
    '<tr><td>"Un árbol de dominio donde en cada dominio aplique las políticas solicitadas."</td><td>No</td><td>"Hermoso un árbol de dominio, pero no es lo que te pide esto."</td></tr>'
    '<tr><td>"La unidad [organizacional]… aplicar políticas distintas de acuerdo a las necesidades de los usuarios…" (reconstruida: la grabación sólo conserva esos dos fragmentos)</td><td><b>Sí</b></td><td>"esa es la que vale"; "esa es la única que vale".</td></tr>'
    '<tr><td>"Crear un grupo global de dominio por cada necesidad"</td><td>No</td><td>"nada que ver."</td></tr>'
    '</tbody></table></div>'
    '<div class="trampa"><b>Así lo toma la cátedra</b><p>"Las políticas de cuentas que vos quieras... las tenés que poner en una unidad organizacional y aplicarles políticas, si querés que sean especiales; '
    'si no, usás la política del dominio, que es para todos los usuarios del dominio. Eso solo cubre al dominio." Y sobre el bosque: "si esa afirmación tuviese '
    '\'crear las unidades organizacionales y asignarles las políticas diferentes a las unidades organizacionales\', vos ahí metés las cuentas que se te cante en cada OU, '
    'ahí estaría bien. Pero así tal cual está, está mal expresado y está incompleto." Lección que vale para todo el examen: una opción que se acerca a la idea pero '
    'queda <b>incompleta o mal expresada</b> se marca como falsa. Los otros tres distractores son <b>ámbito o componente equivocado</b>: bosque, árbol y grupo global donde va una OU.</p></div>'
    '<div class="agregado"><b>Agregado: contradicción entre el profesor y lo técnico (políticas de cuenta por OU)</b>'
    '<p><b>Para el examen:</b> políticas de bloqueo y de contraseña distintas por sector se resuelven con <b>unidades organizacionales con GPO distintas</b>, y lo que vale para todos va en la política del dominio. Así corrige el profesor.</p>'
    '<p><b>Técnicamente:</b> las políticas de contraseña y de bloqueo de las cuentas del dominio sólo rigen cuando están en una GPO enlazada <b>al dominio</b>; '
    'en una GPO enlazada a una OU sólo afectan a las cuentas locales de los equipos de esa OU. La propia unidad lo insinúa: la Política por Defecto de Dominio "es usada para definir las políticas de cuentas para todo el dominio" (p18) '
    'y Kerberos "Can only be applied at the domain level" (p32). Para valores distintos por grupo de usuarios existen las <i>Fine-Grained Password Policies</i>, que no están en el material '
    '(y que, curiosamente, se asignan a usuarios o a grupos globales). Por eso el quiz de este módulo no evalúa este punto: practicá la idea "políticas distintas por sector → OU" con casos que no sean de cuentas.</p></div>'

    # ---------------- Consulta 6
    '<h4>Consulta: a quién se aplica una GPO (cuentas, OU y grupos)</h4>'
    '<p>Un alumno preguntó si a una GPO se le asignan grupos. Respuesta, condensada sin perder datos:</p>'
    '<ul>'
    '<li>"a las políticas no se les asigna a los grupos, porque la política solo se le asigna o a una cuenta de computadora o a una cuenta de usuario." Ante la repregunta: "No, grupos no. Tenés cuentas de computadora o cuentas de usuario."</li>'
    '<li>Si querés que esas cuentas tengan una política específica, las ubicás <b>en una unidad organizacional</b>, y a la OU "le enlazás... le linkeás las distintas GPO que hayas creado".</li>'
    '<li>No hay que hacer nada cuenta por cuenta: "Tenés que agarrar y mover la cuenta de computadora y la cuenta de usuario a la unidad organizacional, nada más, una sola vez. '
    'Cuando vos la movés, o cuando la creás a la cuenta en la unidad organizacional, directamente por default heredan el permiso de ejecutar las políticas que están enlazadas."</li>'
    '<li><b>Los grupos sirven para filtrar.</b> Al usuario "lo podés poner dentro de grupos que no tengan permiso para ejecutar la política, y bueno, no la va a ejecutar". '
    'Ejemplo del profesor: en la OU hay un pseudo-administrador al que no querés que la directiva le saque el comando ejecutar; aunque esté dentro de la OU, lo excluís y la directiva no se le ejecuta.</li>'
    '<li><b>Sin OU:</b> "si vos no quisieras tener unidades organizacionales para aplicar directivas porque considerás que con una sola directiva te basta, en ese caso deberías usar la directiva por default que viene a nivel dominio." '
    'Y para una única política entre los controladores de dominio, "la directiva que viene por default para los controladores de dominio".</li>'
    '<li>Ante otra repregunta (que no se oye en la grabación) agregó que esa organización "es un beneficio grandísimo cada vez que vos tenés que asignar permisos, privilegios: permisos NTFS o de carpeta compartida, y privilegios a todo nivel."</li>'
    '</ul>'
    '<div class="tbl"><table><thead><tr><th>Lo que dijo</th><th>Dónde está en la unidad</th></tr></thead><tbody>'
    '<tr><td>La GPO se enlaza a la OU; no a grupos</td><td>Enlaces (p15): sitios, dominios y OU sí; Usuarios, Grupos, Computadoras y Contenedor de Sistemas no</td></tr>'
    '<tr><td>Las cuentas movidas o creadas en la OU heredan</td><td>Por defecto los usuarios autenticados tienen "permitir" en Aplicar Política de Grupos (p19)</td></tr>'
    '<tr><td>Excluir con un grupo sin permiso</td><td>Filtros de seguridad (p19); el TP6 lo hace con "Deny" para IT_Users</td></tr>'
    '<tr><td>Una sola directiva para todos / para los DC</td><td>GPO por defecto (p18)</td></tr>'
    '</tbody></table></div>'
    '<div class="agregado"><b>Agregado: matiz de buena práctica (Default Domain Policy)</b>'
    '<p><b>Para el examen:</b> sin OU, una sola directiva para todo el dominio va en la directiva por defecto del dominio, como dijo el profesor.</p>'
    '<p><b>Técnicamente:</b> Microsoft recomienda dejar la Default Domain Policy para las políticas de cuentas y poner el resto de los settings en una GPO nueva enlazada al dominio; funciona igual, es una recomendación de orden, no una regla que la unidad tome.</p></div>'

    # ---------------- Consulta 12
    '<h4>Consulta: varias GPO enlazadas a la misma OU</h4>'
    '<p>Un alumno partió de la regla de que la última GPO que se aplica tiene mayor precedencia (la de la OU, por el orden local → sitio → dominio → OU de p17) y preguntó qué pasa si hay varias en la misma OU. Respuesta textual:</p>'
    '<p>"La precedencia que se define es: se va ejecutando la de mayor valor, mayor, mayor, hasta que queda la primera de ellas es la que tiene precedencia si hay varias. Si hay varias. '
    'Y si hay conflicto, vale la última que se ejecuta. Y si hay conflicto entre una configuración a nivel user y una configuración a nivel computer, gana la computer."</p>'
    '<div class="tbl"><table><thead><tr><th>Situación</th><th>Regla del profesor</th></tr></thead><tbody>'
    '<tr><td>Varias GPO en la misma OU</td><td>Se ejecutan de la de mayor valor a la de menor; la <b>primera</b> de la lista, que es la última en ejecutarse, es la que tiene precedencia</td></tr>'
    '<tr><td>Dos GPO configuran el mismo setting distinto</td><td>Vale la <b>última que se ejecuta</b></td></tr>'
    '<tr><td>Choque entre configuración de user y de computer</td><td>Gana la de <b>computer</b></td></tr>'
    '</tbody></table></div>'
    '<div class="agregado"><b>Agregado</b><p>El "valor" del que habla el profesor es el orden de vínculo (<i>Link Order</i>) que la consola Group Policy Management muestra en la pestaña Linked Group Policy Objects de cada OU: la de número 1 se procesa última y por eso gana. '
    'El material no lo menciona. Las dos últimas reglas no se contradicen: "gana la última que se ejecuta" es para dos GPO que tocan el mismo setting; "gana computer" es la excepción para un choque entre la rama de equipo y la de usuario, '
    'aunque la de usuario se aplique después (en el login, p16). Microsoft documenta lo mismo: en general, ante un conflicto, prevalece la configuración de equipo.</p></div>'

    # ---------------- Consulta 4
    '<h4>Consulta: qué se guarda en SYSVOL</h4>'
    '<p>Respuesta textual: "ahí en esa carpeta se almacenan elementos que no caben en la base de datos de Active Directory. Los elementos más comunes que se almacenan en SYSVOL son las directivas de grupo o Group Policy Objects, la parte de la directiva, '
    'y también se almacenan, por ejemplo, aplicaciones, archivos de ejecución por lotes que yo quiero que se disparen cuando por política inicia sesión un usuario A o un usuario B o un usuario C. '
    'Todo lo que es archivo de procesamiento por lotes más todo lo que es directiva de grupo se almacena en SYSVOL."</p>'
    '<p>Cómo encaja: "la parte de la directiva" es el <b>Group Policy Template</b> (p7); el GPC, con las versiones, queda en la base de datos de AD. El almacén central de ADMX/ADML también vive en SYSVOL (p20), '
    'y los scripts de inicio de sesión son el "Scripts (Logon/Logoff)" que se ve en la captura de p5. Los DC "hospedan la base de datos de Active Directory (ntds.dit) y el SYSVOL" (M2 p22).</p>'
    '<div class="agregado"><b>Agregado: contradicción menor (aplicaciones en SYSVOL)</b>'
    '<p><b>Para el examen:</b> SYSVOL guarda la parte de directiva de las GPO y los archivos de procesamiento por lotes que se disparan por política; si aparece "aplicaciones" en ese contexto, seguí al profesor.</p>'
    '<p><b>Técnicamente:</b> los paquetes de instalación de software que se distribuyen por GPO se publican desde una carpeta compartida aparte, no desde SYSVOL, que se replica a todos los DC y no está pensada para archivos grandes. En SYSVOL quedan el GPT, los scripts y, si se crea, el almacén central.</p></div>'

    # ---------------- Anécdota consulta 1
    '<h4>De la corrección del parcial: la OU como forma de entregar las GPO</h4>'
    '<p>Corrigiendo la pregunta de Server Core, el profesor contó cómo una minera con infraestructura totalmente automatizada daba de alta una notebook: la máquina arrancaba con una imagen, el usuario iniciaba sesión con una clave que después cambiaba '
    'y un script de PowerShell hacía todo: permisos NTFS, grupo Escritorio Remoto, default gateway y "te metía dentro de una unidad organizacional, te hacía heredar una GPO y listo." '
    'Es la misma idea de la consulta: no se le asigna la GPO a la cuenta, se ubica la cuenta en la OU y hereda lo enlazado.</p>'

    # ---------------- Cómo pregunta
    '<h4>Cómo pregunta (aplicado a este módulo)</h4>'
    '<ul>'
    '<li><b>No dice cuántas son correctas.</b> "Microsoft te dice \'cuál...\' y te da... Pero no te dice cuántos, porque se supone que ahí es donde vos aplicás, digamos, el máximo de lo que sabés sobre ese punto." Las dos preguntas de GPO del parcial tenían una sola correcta, incluida la que decía "componente o componentes".</li>'
    '<li><b>Casos concretos, no hipótesis:</b> "la idea en este tipo de evaluaciones es no entrar a divagar, es presentar casos concretos donde uno, bueno, en base a lo que sabe y un poquito más de sentido común decir bueno, va por aquí o va para allá."</li>'
    '<li><b>Nada fuera de clase:</b> "todo lo que está preguntado acá, salvo excepciones que les pedí que estudien un poquito, es lo que yo me he cansado de decir en las clases".</li>'
    '<li><b>Incompleto = falso:</b> la opción del bosque se cayó por estar "mal expresado" e "incompleto", no por mencionar algo inexistente.</li>'
    '</ul>'
)

u["secciones"].insert(0, {
    "id": "m6-sp",
    "titulo": "Lo que dijo el profe en las consultas",
    "estrellas": 3,
    "pags": "consultas dic. 2026",
    "html": SP,
})

# ---------------------------------------------------------------------------
# B. 30 preguntas en formato del parcial ("cuales")
# ---------------------------------------------------------------------------
Q = []


def q(sec, tema, sobre, ops, expl):
    Q.append({"seccion": sec, "tema": tema, "pide": "cuales", "sobre": sobre,
              "opciones": [{"t": t, "v": v} for t, v in ops], "explicacion": expl})


# 1 — GPC/GPT, caso de la notebook (1 correcta)
q("m6-sp", "GPC y GPT: dónde quedan",
  "Un administrador crea y edita una GPO de dominio desde la consola de administración instalada en su notebook, la enlaza a una OU y después apaga la notebook. ¿Cuál de las siguientes afirmaciones describe correctamente qué pasa con la GPO?",
  [("Se sigue aplicando, porque el GPC quedó en la base de datos de Active Directory y el GPT en SYSVOL, que se replica entre los controladores de dominio.", True),
   ("Deja de aplicarse hasta que la notebook se encienda, porque los dos componentes quedaron en el equipo donde se creó.", False),
   ("Se sigue aplicando sólo en los clientes que ya la recibieron, porque el GPC queda guardado en cada equipo cliente.", False),
   ("Se sigue aplicando porque el GPC y el GPT se copiaron a SYSVOL, el único lugar donde se almacena una GPO de dominio.", False)],
  "Es correcta la que dice que se sigue aplicando porque el GPC está en la base de datos de AD y el GPT en SYSVOL: es la diapositiva p7 y lo que el profesor marcó como verdadero en el parcial. "
  "La del equipo donde se creó la GPO es el distractor que eligió un alumno y que el profesor descartó: la consola no guarda la GPO. La del GPC en cada cliente pone el componente en un lugar equivocado: el cliente consulta el GPC, no lo almacena. "
  "La de \"el único lugar es SYSVOL\" acierta en que se sigue aplicando pero da una razón falsa: el GPC no está en SYSVOL, y una opción con la razón equivocada se marca como incorrecta.")

# 2 — SYSVOL (1)
q("m6-sp", "Qué se guarda en SYSVOL",
  "Un administrador quiere que, al iniciar sesión, los usuarios de la OU Ventas ejecuten un archivo de procesamiento por lotes asignado por política. Revisa qué hay en la carpeta SYSVOL de sus controladores de dominio. ¿Cuál o cuáles de las siguientes afirmaciones sobre SYSVOL son correctas?",
  [("Guarda la parte de la directiva de las GPO (el Group Policy Template) y los archivos de procesamiento por lotes que se disparan por política al iniciar sesión.", True),
   ("Guarda el Group Policy Container de cada GPO, que provee a los clientes la información de versiones.", False),
   ("Guarda exclusivamente las plantillas ADMX y ADML del almacén central, que se crea en forma automática.", False),
   ("Guarda la base de datos de Active Directory con las cuentas a las que se aplican las GPO.", False)],
  "Sólo es correcta la que habla de la parte de la directiva y de los archivos de procesamiento por lotes: son las palabras del profesor en la consulta (\"todo lo que es archivo de procesamiento por lotes más todo lo que es directiva de grupo se almacena en SYSVOL\"). "
  "La del GPC es falsa porque el GPC está en la base de datos de AD (p7). La del almacén central tiene dos errores: no es lo único que hay en SYSVOL y el almacén \"debe ser creado manualmente\" (p20). "
  "La de la base de datos confunde SYSVOL con ntds.dit: los DC hospedan las dos cosas, pero son distintas (M2 p22).")

# 3 — Contadores: OU o filtrado (2)
q("m6-s13", "Aplicar una GPO sólo a un grupo de usuarios",
  "Una empresa quiere que a los integrantes del grupo global Contadores se les oculte el Panel de control mediante una GPO, sin afectar al resto de los usuarios. ¿Cuál o cuáles de las siguientes soluciones son correctas?",
  [("Ubicar las cuentas de usuario de los contadores en una unidad organizacional propia y enlazar la GPO a esa unidad organizacional.", True),
   ("Enlazar la GPO directamente al grupo global Contadores, ya que las GPO se aplican a los grupos que contienen a las cuentas.", False),
   ("Enlazar la GPO al contenedor Users, que es donde quedan por defecto las cuentas de usuario de los contadores del dominio.", False),
   ("Enlazar la GPO al dominio, quitar a los usuarios autenticados de la ACL de la GPO y darle al grupo Contadores permitir en Aplicar Política de Grupos.", True),
   ("Dar al grupo Contadores permitir en Aplicar Política de Grupos, dejando a los usuarios autenticados con su permiso por defecto en la ACL.", False)],
  "Hay dos caminos correctos. Ubicar las cuentas en una OU y enlazar ahí la GPO es la respuesta del profesor en la consulta. Enlazarla al dominio, sacar a los usuarios autenticados y dar permitir al grupo global es el filtrado de seguridad de p19, donde el grupo filtra pero no recibe el enlace. "
  "Enlazar la GPO al grupo es falso: \"No, grupos no. Tenés cuentas de computadora o cuentas de usuario\", y Grupos está entre los contenedores no enlazables. El contenedor Users tampoco admite enlaces (p15). "
  "Dar permitir al grupo sin sacar a los usuarios autenticados queda incompleto: la GPO se seguiría aplicando a todos.")

# 4 — Mover cuentas a la OU (1)
q("m6-sp", "Cuentas movidas a una OU heredan las GPO",
  "En la OU Depósito ya hay tres GPO enlazadas que funcionan bien. Llegan dos empleados nuevos y el administrador mueve sus cuentas de usuario y de computadora a esa OU. ¿Qué acción o acciones adicionales hacen falta para que se les apliquen las tres GPO?",
  [("Ninguna: al mover las cuentas a la OU, por defecto heredan el permiso de ejecutar las políticas que están enlazadas a esa OU.", True),
   ("Volver a enlazar las tres GPO a la OU, porque cada enlace alcanza sólo a las cuentas que ya estaban en la OU al momento de crearlo.", False),
   ("Agregar cada una de las cuentas nuevas a la ACL de cada GPO, con el permiso permitir en la opción Aplicar Política de Grupos.", False),
   ("Ubicar las cuentas en un grupo global y enlazar ese grupo a las tres GPO, porque las GPO no alcanzan a cuentas sueltas.", False)],
  "No hace falta nada más: el profesor lo dijo textual, \"Tenés que agarrar y mover la cuenta de computadora y la cuenta de usuario a la unidad organizacional, nada más, una sola vez\", y al moverlas \"por default heredan\". "
  "Reenlazar las GPO es innecesario: el enlace es al contenedor, no a las cuentas que había. Agregar cada cuenta a la ACL tampoco hace falta, porque por defecto los usuarios autenticados ya tienen permitir en Aplicar Política de Grupos (p19). "
  "Enlazar un grupo a las GPO choca con la consulta: a las políticas no se les asignan grupos.")

# 5 — Excluir al pseudo-administrador (1)
q("m6-s13", "Excluir una cuenta de una GPO enlazada a su OU",
  "En la OU Soporte hay una GPO que quita el comando Ejecutar del menú Inicio. Uno de los usuarios de esa OU es un pseudo-administrador que necesita conservar ese comando y debe seguir en la OU. ¿Cuál o cuáles de las siguientes soluciones cumplen lo pedido?",
  [("Ponerlo en un grupo de seguridad y, en los permisos de la GPO, denegar a ese grupo la opción Aplicar Política de Grupos, sin sacarlo de la OU.", True),
   ("Deshabilitar el enlace de la GPO en la OU Soporte, porque al deshabilitar un enlace se remueven las configuraciones sólo para la cuenta que se elija.", False),
   ("Borrar el enlace de la GPO en la OU Soporte, porque al borrar un enlace también se borra la GPO y deja de aplicarse sólo a esa cuenta.", False),
   ("Mover su cuenta al contenedor Users y enlazar ahí una GPO que le devuelva el comando Ejecutar, dejando la GPO de la OU como está.", False)],
  "Cumple sólo la de denegar Aplicar Política de Grupos a un grupo que lo contenga: es el ejemplo del pseudo-administrador del profesor y el procedimiento del TP6 (Deny para IT_Users). "
  "Deshabilitar el enlace remueve las configuraciones de todo el contenedor, no de una cuenta (p15). Borrar el enlace tiene dos errores: no borra la GPO (p15) y tampoco afectaría a una sola cuenta. "
  "Mover la cuenta al contenedor Users contradice el caso, que pide que siga en la OU, y además Users no admite enlaces de GPO.")

# 6 — GPO por defecto sin OU (2)
q("m6-s12", "GPO por defecto cuando no hay OU",
  "Una organización chica decide no crear unidades organizacionales: le alcanza con una única directiva para todos los usuarios del dominio y otra única para sus controladores de dominio. ¿Qué GPO puede usar?",
  [("La Política por Defecto de Dominio, para las configuraciones que valen para todo el dominio, como las políticas de cuentas.", True),
   ("La Política por Defecto de Controladores de Dominio, para auditoría y derechos de usuario sobre los controladores de dominio.", True),
   ("Una GPO local en cada equipo, porque sin unidades organizacionales las GPO de dominio no tienen dónde enlazarse.", False),
   ("Una GPO enlazada al contenedor Computers, donde están por defecto las cuentas de los controladores de dominio.", False)],
  "Son correctas las dos GPO por defecto: el profesor dijo que sin OU \"deberías usar la directiva por default que viene a nivel dominio\" y, para los DC, \"la directiva que viene por default para los controladores de dominio\"; sus funciones son las de p18. "
  "La GPO local en cada equipo parte de una premisa falsa: una GPO de dominio se puede enlazar al dominio y al sitio, no sólo a OU. "
  "La del contenedor Computers falla dos veces: no se le pueden enlazar GPO (p15) y los DC no están ahí sino en la OU de los Controladores de Dominio.")

# 7 — Precedencia en la misma OU (1)
q("m6-sp", "Precedencia de varias GPO en la misma OU",
  "En la OU Ventas hay tres GPO enlazadas y dos de ellas configuran de forma distinta el mismo setting. ¿Cuál de las siguientes afirmaciones describe correctamente cuál de las dos configuraciones termina valiendo?",
  [("Se ejecutan de la de mayor valor a la de menor y, como en conflicto vale la última ejecutada, prevalece la primera de la lista.", True),
   ("Se ejecutan de la primera de la lista a la última y prevalece la primera de la lista, porque fue la primera GPO en aplicarse en la OU.", False),
   ("Si dos GPO enlazadas a una misma OU configuran el mismo setting en conflicto, no se aplica ninguna de las dos.", False),
   ("Vale la GPO que se creó primero en el dominio, sin importar el orden en que quedaron enlazadas a la OU Ventas.", False)],
  "Es correcta la que reproduce la respuesta del profesor: \"se va ejecutando la de mayor valor, mayor, mayor, hasta que queda la primera de ellas es la que tiene precedencia\" y \"si hay conflicto, vale la última que se ejecuta\". "
  "La que dice que se ejecutan de la primera a la última invierte el orden y además contradice la regla de la última ejecutada. Que no se aplique ninguna no tiene sustento: el conflicto se resuelve, no anula. "
  "La fecha de creación de la GPO no interviene en la precedencia; cuenta el orden en la lista de la OU.")

# 8 — Conflictos (2)
q("m6-sp", "Conflictos entre GPO",
  "Un administrador revisa por qué algunos settings no quedan como esperaba en un equipo que recibe GPO del sitio, del dominio y de su OU. ¿Cuál o cuáles de las siguientes afirmaciones sobre conflictos entre configuraciones son correctas?",
  [("Si una configuración a nivel computer y una a nivel user entran en conflicto, gana la configuración de computer.", True),
   ("La GPO de la OU se procesa después que la del dominio, así que en un conflicto entre las dos termina valiendo la de la OU.", True),
   ("En un conflicto entre la GPO del sitio y la del dominio gana siempre la del sitio, porque alcanza a más equipos.", False),
   ("Si chocan una configuración de user y una de computer, gana la de user porque se aplica en el login, después del arranque.", False),
   ("La GPO local se procesa al final de todas, por eso en un conflicto le gana a cualquier GPO de dominio.", False)],
  "Son correctas la regla de computer sobre user, que el profesor dio textual (\"gana la computer\"), y la de la OU sobre el dominio, que sale del orden de p17 (local, sitio, dominio, OU) más su regla de que en conflicto \"vale la última que se ejecuta\". "
  "La del sitio invierte el orden: el sitio se procesa antes que el dominio. La de user sobre computer usa un dato real (user se aplica en el login, p16) para sacar una conclusión que el profesor descartó. "
  "La GPO local no se procesa al final sino primero.")

# 9 — Políticas distintas por sector, sin políticas de cuenta (1)
q("m6-sp", "Políticas distintas por sector",
  "Una empresa necesita que a los usuarios de Ventas se les oculte el Panel de control, que a los de Depósito se les mapee una impresora de red y que a los de Sistemas no se les aplique ninguna de esas restricciones. ¿Qué componente o componentes de Active Directory recomienda implementar?",
  [("Unidades organizacionales por sector, con las cuentas de cada sector ubicadas en su OU y una GPO distinta enlazada a cada una.", True),
   ("Un bosque por sector, porque permite agrupar directamente las cuentas de cada sector y asignarles políticas individuales.", False),
   ("Un árbol de dominio con un dominio por sector, donde en cada dominio se apliquen las políticas solicitadas.", False),
   ("Un grupo global de dominio por cada sector, al que se le enlaza la GPO con las restricciones del sector.", False)],
  "La correcta es la de unidades organizacionales con una GPO distinta cada una: es lo que el profesor dijo que hubiera estado bien en el parcial, \"crear las unidades organizacionales y asignarles las políticas diferentes\", y meter en cada OU las cuentas que correspondan. "
  "El bosque y el árbol son componentes de otro ámbito: \"Hermoso un árbol de dominio, pero no es lo que te pide esto\"; además no se asignan políticas individuales a las cuentas. "
  "El grupo global no recibe enlaces de GPO: según la consulta, las políticas no se asignan a grupos (los grupos sólo filtran).")

# 10 — Dónde se enlaza (3)
q("m6-s9", "Contenedores donde se enlaza una GPO",
  "Un administrador creó una GPO de dominio y todavía no la enlazó. ¿A cuál o cuáles de los siguientes contenedores la puede enlazar para que se aplique a usuarios y computadoras?",
  [("A un sitio, para que alcance a los equipos y usuarios de esa ubicación física de la red.", True),
   ("Al dominio, para que alcance a todas las cuentas de usuario y de computadora del dominio.", True),
   ("A una unidad organizacional, para que alcance a las cuentas ubicadas en ella y en sus OU hijas.", True),
   ("Al contenedor Users, para que alcance a las cuentas que se crean allí por defecto en el dominio.", False),
   ("A un grupo global de seguridad, para que alcance a todas las cuentas que son miembros del grupo.", False)],
  "Son correctas sitio, dominio y unidad organizacional: \"Las GPO pueden ser enlazadas a sitios, dominios y unidades organizacionales\" (p15), y el esquema de p17 muestra que de la OU se baja a las OU hijas. "
  "El contenedor Users está en la lista de los que no admiten enlaces (Usuarios, Grupos, Computadoras, Contenedor de Sistemas). "
  "El grupo global tampoco: Grupos está en esa misma lista y el profesor insistió en la consulta en que las políticas no se asignan a grupos, que sólo sirven para filtrar.")

# 11 — Cuándo se aplica (3)
q("m6-s10", "Aplicación y actualización de las GPO",
  "Una GPO con settings en Computer Configuration y en User Configuration está enlazada a una OU que tiene cuentas de computadora y de usuario. ¿Cuál o cuáles de las siguientes afirmaciones sobre cuándo se aplica son correctas?",
  [("Las configuraciones de la computadora se aplican en el arranque del equipo.", True),
   ("Las configuraciones de los usuarios se aplican en el login de cada usuario.", True),
   ("Las configuraciones de seguridad se actualizan cada 16 horas en los equipos.", True),
   ("Las de los usuarios se aplican en el arranque, antes que las del equipo.", False),
   ("Las GPO no se actualizan a mano: hay que reiniciar los equipos.", False)],
  "Las tres primeras son textuales de p16: la PC en el arranque, los usuarios en el login y la seguridad cada 16 horas. "
  "La de los usuarios en el arranque cruza los momentos: el arranque es de la configuración del equipo. "
  "La que dice que no se actualizan a mano es un absoluto falso: la misma diapositiva da gpupdate e Invoke-Gpupdate, y desde Windows 2012 se pueden actualizar en forma remota.")

# 12 — Script que mete la cuenta en una OU (1)
q("m6-sp", "Alta automatizada en una OU",
  "Un administrador automatiza el alta de notebooks con un script de PowerShell que crea la cuenta de computadora directamente dentro de la OU Campo, que tiene una GPO enlazada. ¿Qué consigue al crear la cuenta en esa OU?",
  [("Que la cuenta herede la aplicación de la GPO enlazada a la OU, sin enlazar nada cuenta por cuenta.", True),
   ("Que la cuenta quede fuera de las GPO del dominio, porque la OU corta lo que viene de niveles superiores.", False),
   ("Que reciba la GPO de la OU pero no la del sitio, porque se procesa sólo el nivel más cercano a la cuenta.", False),
   ("Que la GPO de la OU Campo alcance también a las cuentas de los demás dominios del mismo bosque.", False)],
  "Es correcta la herencia: el profesor dijo que al crear o mover una cuenta en la OU \"por default heredan\" las políticas enlazadas, y en su anécdota el script \"te metía dentro de una unidad organizacional, te hacía heredar una GPO y listo\". "
  "Que la OU corte las GPO del dominio o del sitio es falso: el orden de p17 procesa local, sitio, dominio y OU, todos los niveles. "
  "Que alcance a otros dominios del bosque cambia el ámbito: una OU es parte de un dominio y su GPO no sale de él.")

# 13 — Papel de los grupos (2)
q("m6-s13", "Qué papel tienen los grupos en una GPO",
  "Durante una capacitación, un técnico afirma que \"a las GPO se les asignan grupos\". ¿Cuál o cuáles de las siguientes afirmaciones sobre el papel de los grupos en la aplicación de una GPO son correctas?",
  [("Los grupos filtran: si una cuenta está en un grupo sin permiso para ejecutar la política, esa cuenta no la ejecuta.", True),
   ("Por defecto, en la ACL de la GPO, los usuarios autenticados tienen configurado permitir en la opción Aplicar Política de Grupos.", True),
   ("Una GPO se enlaza a un grupo global igual que a una OU y alcanza a todos los miembros de ese grupo global.", False),
   ("Para filtrar sólo se usan grupos de distribución, porque son los que no tienen permisos sobre los recursos.", False),
   ("Si las cuentas ya están en un grupo, no hace falta ubicarlas en ninguna unidad organizacional para aplicarles políticas distintas.", False)],
  "Son correctas la del filtrado, que es lo que explicó el profesor (\"lo podés poner dentro de grupos que no tengan permiso para ejecutar la política\"), y la de los usuarios autenticados con permitir por defecto (p19). "
  "La del enlace a un grupo global es justo lo que el profesor negó: las políticas se aplican a cuentas de usuario o de computadora y se enlazan a OU. "
  "La de los grupos de distribución mezcla conceptos de M3: sirven \"únicamente\" para correo y no se usan en ACL; p19 habla de grupos global o universal. La última hace del grupo un reemplazo de la OU, que es lo que el profesor descartó.")

# 14 — GPO de dominio: dónde vive (3)
q("m6-s4", "Componentes de una GPO de dominio",
  "Un alumno arma un resumen sobre cómo se guarda una GPO de dominio para el recuperatorio. ¿Cuál o cuáles de las siguientes afirmaciones de su resumen son correctas?",
  [("Una GPO de dominio almacena su contenido en 2 ubicaciones distintas.", True),
   ("El Group Policy Container se almacena en la base de datos de AD.", True),
   ("El GPT está en SYSVOL, que se replica a todos los DC del dominio.", True),
   ("El GPC y el GPT se guardan juntos en SYSVOL, porque AD sólo guarda cuentas.", False),
   ("Los dos componentes se guardan en cada cliente, que los lee al arrancar.", False)],
  "Las tres primeras salen de p7 y de lo que dijo el profesor al corregir el parcial: dos ubicaciones, GPC en la base de datos de AD y GPT en SYSVOL, \"que se replica a través de todos los controladores de dominio\". "
  "La de los dos juntos en SYSVOL es la variante del distractor real \"exclusivamente en SYSVOL\", que el profesor llamó \"mentira\", y su justificación también es falsa: AD guarda mucho más que cuentas. "
  "La de cada cliente repite el distractor del equipo cliente, que el profesor llamó \"una tontera\".")

# 15 — Preferencias (2)
q("m6-s6", "Preferencias en GPO",
  "Un administrador usa Preferencias de una GPO de dominio para mapear la impresora del sector a los usuarios de la OU Compras. ¿Cuál o cuáles de las siguientes afirmaciones sobre esa configuración son correctas?",
  [("Los clientes pueden revertir la configuración, porque las Preferencias no son forzadas (not enforced).", True),
   ("Si la GPO deja de aplicarse, la configuración de la impresora no se remueve de los clientes.", True),
   ("Se aplica siempre por única vez, sin posibilidad de configurar intervalos de refresco.", False),
   ("Podría haberla hecho igual con Preferencias en la GPO local de cada equipo de Compras.", False),
   ("Las Preferencias sólo pueden destinarse a computadoras, por eso la impresora queda en el equipo.", False)],
  "Son correctas la de que el cliente puede revertirla (not enforced) y la de que la configuración no se remueve cuando la GPO deja de aplicarse: las dos son características textuales de p9. "
  "La de \"siempre por única vez\" es un absoluto falso: se aplican por única vez o en intervalos de refresco configurables. "
  "La de la GPO local choca con \"No pueden ser usadas en GPO locales\". La de sólo computadoras también es falsa: están destinadas a computadoras o a usuarios, y la captura p10 mapea la impresora desde Configuración de usuario.")

# 16 — Starter GPO entre dominios (1)
q("m6-s7", "Starter GPO entre dominios",
  "Un administrador armó una Starter GPO en el dominio ventas.empresa.com y quiere usarla como base para crear GPO en el dominio compras.empresa.com del mismo bosque. ¿Cuál o cuáles de las siguientes formas le sirven?",
  [("Exportarla a un archivo .CAB con Save Cabinet desde el contenedor Starter GPO e importarla en el otro dominio con Load Cabinet.", True),
   ("Ninguna: una Starter GPO sólo puede usarse como base en el mismo dominio de Active Directory donde se la creó.", False),
   ("Copiar sus archivos ADMX y ADML al almacén central de compras.empresa.com, que la detecta en forma automática.", False),
   ("Enlazar la Starter GPO a una OU del dominio compras.empresa.com, porque una Starter GPO se aplica a las cuentas igual que cualquier otra GPO.", False)],
  "Sirve la exportación a .CAB con Save Cabinet y la importación con Load Cabinet desde el contenedor Starter GPO: p11 dice que se exportan a .CAB y que \"pueden ser importadas de otros dominios\". "
  "La de que sólo sirve en su dominio contradice esa misma diapositiva. La de ADMX y ADML mezcla un atributo del almacén central (p20), que no guarda Starter GPO. "
  "La de enlazarla confunde la plantilla con la GPO: la Starter GPO es una base para crear una GPO nueva, que después hay que enlazar (TP6).")

# 17 — Múltiples GPO locales (3)
q("m6-s3", "Múltiples GPO locales",
  "Un servidor Windows Server 2008 fuera de dominio es usado por varias personas y el administrador quiere restricciones distintas para administradores y para usuarios comunes. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
  [("Puede usar múltiples GPO locales, que están disponibles a partir de Windows Vista y Windows Server 2008.", True),
   ("La configuración de la computadora es una sola y vale para todos los usuarios que inician sesión.", True),
   ("Las capas de configuración de usuario son Administradores, No administradores y Usuario específico.", True),
   ("Las capas de configuración de usuario se aplican a grupos locales y no a usuarios individuales.", False),
   ("Debe usar Preferencias en la GPO local, que son las que distinguen administradores de usuarios.", False)],
  "Las tres primeras son textuales de p6: múltiples GPO locales desde Vista y 2008, una configuración de computadora común a todos los que inician sesión y tres capas de usuario (Administradores, No administradores, Usuario específico). "
  "La de grupos locales invierte la diapositiva, que dice \"se aplican a usuarios individuales y no a grupos\". "
  "La de Preferencias es doblemente falsa: las Preferencias no pueden usarse en GPO locales (p9) y lo que separa administradores de usuarios son las capas.")

# 18 — Delegación (2)
q("m6-s8", "Delegación de tareas de GPO",
  "En una empresa con muchas sucursales, el administrador quiere repartir el trabajo con las GPO entre varios técnicos. ¿Cuál o cuáles de las siguientes tareas puede delegar según la unidad?",
  [("La administración de los enlaces de GPO a sitios, dominios y unidades organizacionales.", True),
   ("La creación de GPO y la creación de filtros WMI sobre un dominio de Active Directory.", True),
   ("El análisis del modelado de GPO, pero únicamente para los sitios de la red.", False),
   ("La lectura de los resultados de aplicación de las políticas a nivel de todo el bosque de Active Directory.", False)],
  "Se pueden delegar la administración de enlaces a sitios, dominios y OU, la creación de GPO y la creación de filtros WMI sobre un dominio: son tres de las seis tareas de p13. "
  "La del modelado sólo para sitios cambia el ámbito: la diapositiva dice \"para dominios y unidades organizacionales\". "
  "La de la lectura de resultados a nivel de bosque también cambia el ámbito: es \"en un dominio o en una unidad organizacional\". Ojo que sólo los enlaces incluyen sitios.")

# 19 — Orden de procesamiento (1)
q("m6-s11", "Orden de procesamiento de las GPO",
  "Un usuario tiene su cuenta en la OU Cobranzas, que es hija de la OU Administración, en el dominio empresa.com, e inicia sesión en una PC del sitio Tucumán. Las cuatro ubicaciones tienen GPO, además de la GPO local de la PC. ¿Cuál de las siguientes afirmaciones describe correctamente el orden de procesamiento?",
  [("Primero la GPO local, después la del sitio Tucumán, la del dominio, la de la OU Administración y por último la de Cobranzas.", True),
   ("Primero la de la OU Cobranzas, después la de la OU Administración, la del dominio, la del sitio y por último la GPO local.", False),
   ("Primero la GPO local, después la del dominio, la del sitio Tucumán, la de la OU Administración y por último la de Cobranzas.", False),
   ("Primero la GPO local, después la del sitio, la del dominio y la de la OU Cobranzas; la OU padre no se procesa para esa cuenta.", False)],
  "El orden de p17 es local, sitio, dominio y OU, y dentro de las OU de la padre a la hija: por eso es correcta la secuencia local, sitio Tucumán, dominio, Administración, Cobranzas. "
  "La que empieza por Cobranzas es la secuencia invertida. La que pone el dominio antes que el sitio cambia un nivel de lugar. "
  "La que saltea la OU padre es falsa porque se procesan todos los niveles en orden; la flecha de p17 baja de la OU a sus OU hijas.")

# 20 — Almacén central (1)
q("m6-s14", "Almacén central",
  "Varios administradores editan GPO desde distintos equipos y ven plantillas administrativas diferentes. Deciden implementar un almacén central. ¿Cuál o cuáles de las siguientes afirmaciones sobre el almacén central son correctas?",
  [("Es un repositorio central de archivos ADMX y ADML que se guarda en la carpeta SYSVOL del dominio.", True),
   ("Se crea solo cuando se promueve el primer controlador de dominio, así que únicamente hay que completarlo.", False),
   ("Hay que configurar cada equipo cliente y cada servidor para que lo use, porque no lo detectan por sí solos.", False),
   ("Contiene las Starter GPO exportadas como archivos .CAB, para que cualquier dominio pueda importarlas.", False)],
  "Sólo es correcta la definición: repositorio central de ADMX y ADML almacenado en SYSVOL (p20). "
  "La de que se crea solo al promover el DC es falsa: \"Debe ser creado manualmente\". La de configurar cada equipo invierte otra viñeta: \"Es detectado automáticamente por los sistemas operativos Windows clientes y Windows Server\". "
  "La de los .CAB mezcla un atributo de las Starter GPO (p11), que se exportan con Save Cabinet y no tienen relación con el almacén central.")

# 21 — Capas (1)
q("m6-s15", "Modelo de capas",
  "Un auditor le recomienda a una empresa segmentar la red, usar IPSec entre servidores e instalar un NIDS. ¿En qué capa o capas del modelo de defensa de la unidad se ubican esas medidas?",
  [("En la capa Red interna, que el modelo protege con segmentos de red, IPSec y NIDS.", True),
   ("En la capa Perímetro, que el modelo protege con servidores de seguridad y cuarentena en VPN.", False),
   ("En la capa Host, que el modelo protege con refuerzo del sistema operativo, autenticación y HIDS.", False),
   ("En la capa Datos, que el modelo protege con ACL y cifrado de la información almacenada.", False)],
  "Las tres medidas son, textualmente, las de la capa Red interna del modelo de p24: segmentos de red, IPSec y NIDS. "
  "Perímetro tiene servidores de seguridad y sistemas de cuarentena en VPN. Host tiene refuerzo del sistema operativo, administración de revisiones, autenticación y HIDS: el detector de host, no el de red. "
  "Datos tiene ACL y cifrado. Las tres incorrectas describen bien su propia capa, pero no la de las medidas del caso.")

# 22 — Distribución de plantillas de seguridad (3)
q("m6-s17", "Distribución de plantillas de seguridad",
  "Un administrador preparó una plantilla de seguridad para sus servidores de archivos y quiere aplicarla a todos. ¿Con cuál o cuáles de las siguientes herramientas puede distribuirla, según la unidad?",
  [("Con Secedit.exe o con el Security Template Snap-in.", True),
   ("Con Group Policy, aplicando la plantilla a través de una GPO.", True),
   ("Con Security Compliance Manager o con Security Configuration Wizard.", True),
   ("Con gpupdate /force, que copia la plantilla a todos los servidores.", False),
   ("Con Load Cabinet, desde el contenedor Starter GPO de la consola.", False)],
  "Las tres correctas juntan las cinco formas de distribución que lista p26: Secedit.exe, Security Template Snap-in, Security Configuration Wizard, Group Policy y Security Compliance Manager. "
  "gpupdate /force existe pero hace otra cosa: fuerza la actualización de las GPO en un equipo (p16 y TP6); no distribuye plantillas por sí mismo. "
  "Load Cabinet también existe y es de otro tema: importa Starter GPO desde un archivo .CAB en el contenedor Starter GPO (p11).")

# 23 — Derechos vs opciones (1)
q("m6-s18", "Derechos de usuario y opciones de seguridad",
  "Un administrador quiere que la pantalla de inicio de sesión del servidor no muestre el último nombre de usuario y además renombrar la cuenta de administrador. ¿Qué configura?",
  [("Opciones de seguridad, que incluyen la interfaz de inicio de sesión y los nombres de las cuentas de administrador e invitado.", True),
   ("Derechos de usuario del tipo derechos de inicio de sesión, como Allow log on locally, que definen quién inicia sesión.", False),
   ("Política de cuentas, porque controla los nombres de las cuentas del dominio además de la complejidad y la vida útil de sus contraseñas.", False),
   ("Restricción de miembros en los grupos, aplicando la GPO a la unidad organizacional de los Controladores de Dominio.", False)],
  "Son opciones de seguridad: p28 lista \"Nombres de la cuenta de administrador e invitado\" e \"Interface de inicio de sesión\", y da como ejemplos \"Do no display last user name\" y \"Rename administrator account\". "
  "Los derechos de inicio de sesión existen (Allow log on locally es de p27) pero definen quién puede iniciar sesión, no qué muestra la pantalla. "
  "La política de cuentas controla contraseñas, bloqueo y Kerberos, no el nombre de las cuentas. Los grupos restringidos controlan miembros de grupos.")

# 24 — UAC (2)
q("m6-s19", "Control de Cuentas de Usuario (UAC)",
  "Una empresa quiere que sus usuarios trabajen el día a día sin estar logeados como administradores y que sólo se pidan credenciales de administrador cuando haga falta. ¿Cuál o cuáles de las siguientes afirmaciones sobre UAC son correctas?",
  [("Es una característica del sistema operativo que solicita las credenciales de Administrador cuando la tarea lo requiere.", True),
   ("Le permite a los usuarios realizar sus tareas cotidianas en el equipo sin necesidad de estar logeados como administrador.", True),
   ("Solicita las credenciales de Administrador en cada inicio de sesión del usuario, aunque la tarea que va a realizar después no lo requiera.", False),
   ("Es un tipo de regla del Windows Firewall que bloquea los programas que no coinciden con ninguna regla.", False)],
  "Las dos primeras son la definición textual de p29: característica del sistema operativo que pide credenciales de administrador cuando la tarea lo requiere y que permite tareas cotidianas sin ser administrador. "
  "La de cada inicio de sesión contradice el \"cuando la tarea a ejecutar así lo requiere\". "
  "La del Windows Firewall cambia de categoría: UAC es del sistema operativo y se configura entre las opciones de seguridad (p28); el firewall filtra tráfico, no pide credenciales.")

# 25 — Auditoría (1)
q("m6-s20", "Auditoría de acceso a objetos",
  "Una empresa quiere registrar los intentos fallidos de abrir la carpeta Usuarios de su servidor de archivos. ¿Qué tiene que hacer el administrador?",
  [("Configurar en la GPO la auditoría de acceso a objetos y, además, la auditoría en la propia carpeta; los eventos quedan en el log de seguridad.", True),
   ("Alcanza con habilitar en la GPO la auditoría de acceso a objetos, que se aplica sola a todas las carpetas.", False),
   ("Configurar la auditoría sólo en la carpeta Usuarios; los eventos quedan registrados en el log de sistema.", False),
   ("Configurar la auditoría de acceso a objetos sólo para eventos exitosos, porque los intentos fallidos no se pueden auditar.", False)],
  "Es correcta la que combina la GPO con la configuración en la carpeta y ubica los eventos en el log de seguridad: p30 dice que para el acceso a objetos \"debo hacerlo en cada uno de los objetos a auditar (por ejemplo la carpeta usuarios)\" y que la auditoría registra en el log de seguridad. "
  "La de que alcanza con la GPO omite la configuración extra. La de la carpeta sola pone los eventos en el log equivocado. "
  "La de sólo exitosos es falsa: se configuran los tipos de auditoría exitosa o fallida.")

# 26 — Grupos restringidos (2)
q("m6-s21", "Restricción de miembros en los grupos",
  "Un administrador quiere controlar por GPO quiénes son miembros del grupo Administradores local de sus servidores de archivos y quiénes son miembros de un grupo de AD DS. ¿Cuál o cuáles de las siguientes formas de aplicar la GPO son correctas?",
  [("Para el grupo local, aplicar la GPO a la unidad organizacional que contiene las cuentas de computadora de esos servidores.", True),
   ("Para cualquier grupo de AD DS, aplicar la GPO en la unidad organizacional de los Controladores de Dominio del dominio.", True),
   ("Para el grupo de AD DS, aplicar la GPO al contenedor Users, que es donde se guardan por defecto los grupos y las cuentas del dominio.", False),
   ("Para el grupo local, aplicar la GPO al contenedor Computers, que es donde quedan las cuentas de computadora.", False)],
  "Las dos correctas son la regla de p31: para un grupo de la computadora local, la GPO va en la OU que contiene la cuenta de computadora; para un grupo de AD DS, en la OU de los Controladores de Dominio. "
  "Las dos incorrectas proponen contenedores reales donde efectivamente hay cuentas o grupos por defecto, pero Users y Computers están en la lista de contenedores a los que no se les pueden enlazar GPO (p15).")

# 27 — Política de cuentas por defecto (3)
q("m6-s22", "Valores por defecto de la política de cuentas",
  "En un dominio recién creado nadie modificó la política de cuentas. ¿Cuál o cuáles de los siguientes valores por defecto son correctos según la unidad?",
  [("Duración máxima de la contraseña: 42 días.", True),
   ("Longitud mínima de la contraseña: 7 caracteres.", True),
   ("Umbral de bloqueo: 0 intentos de inicio fallidos.", True),
   ("Guardar contraseña con cifrado reversible: activo.", False),
   ("Duración mínima de la contraseña: 0 días.", False)],
  "Los valores de la tabla de p32 son: Max password age 42 days, Min password age 1 day, Min password length 7 characters, Complex Password enabled, reversible encryption disabled y Lockout threshold 0 invalid logon attempts. "
  "Por eso son correctas 42 días, 7 caracteres y 0 intentos. El cifrado reversible por defecto está deshabilitado, no activo. La duración mínima es 1 día, no 0: es la típica mutación de un número de la diapositiva.")

# 28 — SRP (1)
q("m6-s23", "Políticas de Restricción de Software",
  "Una empresa quiere impedir que en las estaciones de trabajo se ejecuten programas que los usuarios traen en un pendrive y definir cuáles sí pueden ejecutarse. ¿Qué herramienta o herramientas de la unidad corresponden?",
  [("Políticas de Restricción de Software, que pueden basarse en hash, certificados, camino del archivo y zona, y se aplican por GPO.", True),
   ("Windows Firewall con seguridad avanzada, que por defecto bloquea los programas entrantes que no coinciden con ninguna regla.", False),
   ("UAC, porque solicita credenciales de administrador cada vez que un usuario intenta ejecutar un programa desde un pendrive.", False),
   ("Políticas de Restricción de Software aplicadas desde la consola del Windows Firewall con seguridad avanzada, basadas sólo en hash y certificados.", False)],
  "Corresponden las SRP tal como las define p33: permiten definir qué aplicaciones se ejecutan en la estación de trabajo, se basan en hash, certificados, camino del archivo de ejecución y zona, y \"son aplicados a través de políticas de grupo\". "
  "El Windows Firewall filtra conexiones, no ejecutables. UAC pide credenciales cuando la tarea lo requiere, no define qué programas corren. "
  "La última nombra bien la herramienta pero la deja incompleta (faltan camino y zona) y con la consola equivocada: las SRP se aplican por GPO.")

# 29 — Windows Firewall (2)
q("m6-s24", "Windows Firewall y perfiles",
  "Un administrador revisa la consola Windows Firewall with Advanced Security de un servidor miembro del dominio con la configuración por defecto. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
  [("Es un cortafuegos stateful basado en host, que permite o deniega el tráfico hacia o desde el servidor.", True),
   ("Se pueden tener múltiples perfiles activos a la vez, y los perfiles de firewall son Dominio, Público y Privado.", True),
   ("Las conexiones salientes que no coinciden con ninguna regla se bloquean por defecto en los tres perfiles.", False),
   ("Es un cortafuegos de red que filtra el tráfico de todos los equipos de la subred donde está el servidor.", False),
   ("Sólo puede estar activo un perfil por vez, que la consola elige según el tipo de red de la conexión.", False)],
  "Son correctas la definición de p34 (cortafuegos stateful basado en host que permite o deniega el tráfico hacia o desde el servidor) y la de p35 (perfiles Dominio, Público y Privado, con múltiples perfiles activos). "
  "La de las salientes bloqueadas invierte la captura: las entrantes que no coinciden se bloquean y las salientes se permiten. "
  "La del cortafuegos de red lo confunde con el firewall perimetral de M7. La de un solo perfil activo es el absoluto opuesto a p35.")

# 30 — Conexiones seguras (1)
q("m6-s25", "Reglas de conexión segura y reglas de firewall",
  "Un administrador necesita que el tráfico entre dos servidores se autentique y se cifre. ¿Cuál de las siguientes afirmaciones describe correctamente la relación entre las reglas de seguridad y las reglas del firewall?",
  [("Las reglas de seguridad permiten asegurar el tráfico, pero sólo si hay una regla de firewall que fue previamente configurada.", True),
   ("Las reglas del firewall permiten y aseguran el tráfico, por eso las reglas de seguridad son un agregado opcional.", False),
   ("Las reglas de seguridad aseguran el tráfico aunque no exista ninguna regla de firewall que lo permita.", False),
   ("Las reglas de conexión segura reemplazan a las del firewall: una vez creadas, las reglas del firewall del servidor ya no se evalúan para ese tráfico.", False)],
  "Es correcta la frase textual de p36: las reglas de seguridad aseguran el tráfico \"pero sólo si hay una regla de firewall que fue previamente configurada\". "
  "La que dice que las reglas del firewall también aseguran invierte la otra mitad de la diapositiva: \"permiten tráfico, pero no lo aseguran\". "
  "La que dice que aseguran sin regla de firewall quita la condición. La del reemplazo inventa una relación: en la consola son ramas distintas (Inbound/Outbound Rules y Connection Security Rules) y las dos se usan juntas.")

# Orden final: mezcla fija para que no queden agrupadas por tema ni por cantidad de correctas
ORDEN = [9, 22, 1, 15, 24, 4, 13, 19, 27, 7, 3, 20, 11, 5, 26, 16, 8, 23, 14, 2, 18, 28, 10, 12, 29, 21, 6, 17, 30, 25]
assert sorted(ORDEN) == list(range(1, 31))
nuevas = []
for i, k in enumerate(ORDEN, 1):
    x = dict(Q[k - 1])
    x = {"id": f"m6-r{i:02d}", **x}
    nuevas.append(x)
u["quiz"].extend(nuevas)

# ---------------------------------------------------------------------------
# C. Agregados menores
# ---------------------------------------------------------------------------
u["glosario"].extend([
    {"termino": "SYSVOL",
     "def": "Carpeta compartida de los controladores de dominio que se replica entre ellos. Según el profesor guarda \"elementos que no caben en la base de datos de Active Directory\": la parte de directiva de las GPO (GPT) y los archivos de procesamiento por lotes que se disparan por política. También aloja el almacén central (p20).",
     "seccion": "m6-sp"},
    {"termino": "Herencia de GPO en una OU",
     "def": "Las cuentas de usuario o de computadora que se crean o se mueven a una OU \"por default heredan\" las GPO enlazadas a ella; no se hace nada cuenta por cuenta (consulta).",
     "seccion": "m6-sp"},
    {"termino": "Precedencia entre GPO de una misma OU",
     "def": "Según el profesor: se ejecutan de la de mayor valor a la de menor y la primera de la lista tiene precedencia; en conflicto vale la última que se ejecuta. El \"valor\" es el orden de vínculo de la consola (agregado).",
     "seccion": "m6-sp"},
    {"termino": "Conflicto computer / user",
     "def": "Si una configuración a nivel computer y una a nivel user entran en conflicto, \"gana la computer\" (consulta).",
     "seccion": "m6-sp"},
    {"termino": "Archivo de procesamiento por lotes por política",
     "def": "Script que se dispara cuando un usuario inicia sesión porque una GPO lo indica; se guarda en SYSVOL junto con la parte de directiva de las GPO (consulta; en la captura p5 es Scripts (Logon/Logoff)).",
     "seccion": "m6-sp"},
])

u["auditoria"].extend([
    {"tema": "Parcial 1: P2 cómo se almacenan los componentes de una GPO (GPC en AD, GPT en SYSVOL)", "seccion": "m6-sp", "estado": "cubierto"},
    {"tema": "Parcial 1: P8 políticas de bloqueo y contraseña distintas por sector (OU con políticas distintas)", "seccion": "m6-sp", "estado": "cubierto"},
    {"tema": "Consulta: #6 las GPO se aplican a cuentas de usuario y de computadora, no a grupos; enlace a OU, herencia, filtrado y GPO por defecto", "seccion": "m6-sp", "estado": "cubierto"},
    {"tema": "Consulta: #12 precedencia de varias GPO en la misma OU y conflicto computer / user", "seccion": "m6-sp", "estado": "cubierto"},
    {"tema": "Consulta: #4 qué se almacena en SYSVOL (GPO y archivos por lotes)", "seccion": "m6-sp", "estado": "cubierto"},
    {"tema": "Consulta: corrección del parcial, alta automatizada que ubica la cuenta en una OU y hereda la GPO", "seccion": "m6-sp", "estado": "cubierto"},
])

u["fidelidad"]["fuentes"] += (" Ampliación para el recuperatorio: consulta de corrección del Primer Parcial (preguntas 2 y 8, y la anécdota de alta automatizada en una OU) "
                              "y consulta general de diciembre 2026 (#4 SYSVOL, #6 asignación de GPO, #12 precedencia), citadas textuales en la sección \"Lo que dijo el profe en las consultas\".")
u["fidelidad"]["agregado"] += (" En la ampliación de diciembre: reconstrucción marcada de dos opciones del parcial (la del equipo cliente en P2, cuyo final no está en la grabación, "
                               "y la de la unidad organizacional en P8, que sólo se conserva en fragmentos); contradicciones explicadas en cajas 'agregado' (políticas de cuenta por OU y Fine-Grained Password Policies, "
                               "aplicaciones en SYSVOL, uso de la Default Domain Policy para todo); orden de vínculo (Link Order) como lectura del \"valor\" que mencionó el profesor y compatibilidad entre "
                               "\"gana la última\" y \"gana computer\". Las 30 preguntas nuevas (m6-r01 a m6-r30) se apoyan sólo en el material y en lo que el profesor dijo explícitamente; ninguna depende de un punto contradictorio.")

u["intro"] += '<p>Para el recuperatorio, empezá por la sección "Lo que dijo el profe en las consultas": las dos preguntas reales del parcial sobre GPO, corregidas por el profesor.</p>'

# ---------------------------------------------------------------------------
# Comprobación: lo viejo sigue intacto
# ---------------------------------------------------------------------------
assert u["secciones"][1:] == base["secciones"]
assert u["quiz"][:40] == base["quiz"]
assert u["glosario"][:len(base["glosario"])] == base["glosario"]
assert u["auditoria"][:len(base["auditoria"])] == base["auditoria"]
assert u["desarrollo"] == base["desarrollo"]
assert u["conexiones"] == base["conexiones"]
assert u["intro"].startswith(base["intro"])
for k in ("fuentes", "agregado"):
    assert u["fidelidad"][k].startswith(base["fidelidad"][k])
assert u["fidelidad"]["huecos"] == base["fidelidad"]["huecos"]
for k in ("id", "titulo", "corto", "fuente", "peso"):
    assert u[k] == base[k]

from collections import Counter
cnt = Counter(sum(o["v"] for o in x["opciones"]) for x in nuevas)
assert cnt == Counter({1: 15, 2: 9, 3: 6}), cnt

with open(OUT, "w", encoding="utf-8") as f:
    f.write("ASO.addUnit(" + json.dumps(u, ensure_ascii=False, indent=1) + ");\n")
print("escrito", os.path.normpath(OUT), "·", len(u["quiz"]), "preguntas ·", dict(cnt))
