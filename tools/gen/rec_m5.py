#!/usr/bin/env python3
"""Amplía el Módulo 5 para el recuperatorio (SPEC-rec.md).

Lee /home/claude/calibracion-rec/base/m5.js, le AGREGA la sección m5-sp,
30 preguntas en formato del parcial (pide "cuales"), términos de glosario,
filas de auditoría, una línea de intro y una frase de fidelidad, y escribe
data/m5.js. No borra ni reescribe nada de lo que había.
"""
import json, os, re

BASE = "/home/claude/calibracion-rec/base/m5.js"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "data", "m5.js")


def cargar(path):
    src = open(path, encoding="utf-8").read().strip()
    m = re.match(r"^ASO\.addUnit\((.*)\);?\s*$", src, re.S)
    return json.loads(m.group(1))


# ---------------------------------------------------------------- A. sección
SP_HTML = "".join([
    "<p>Problema: el recuperatorio va a ser \"muy, muy parecido a lo que fue el primer parcial, corto\" y \"casi con seguridad\" multiple choice. "
    "De este módulo el profesor corrigió en la consulta una pregunta real (RAID), comentó dos opciones de la pregunta de cuenta de usuario que dependen de permisos NTFS y de carpeta compartida, "
    "y en la consulta general explicó DAS y la diferencia entre permisos NTFS y de carpeta compartida. Todo eso está acá, con sus palabras.</p>",
    "<p>Regla general que dio: \"todo lo que está preguntado acá, salvo excepciones que les pedí que estudien un poquito, es lo que yo me he cansado de decir en las clases\". "
    "Y sobre el formato: como en los exámenes de Microsoft, la pregunta no dice cuántas opciones son correctas, \"porque se supone que ahí es donde vos aplicás, digamos, el máximo de lo que sabés sobre ese punto\". En esta pregunta de RAID había <b>una sola</b>.</p>",

    "<h4>Primer Parcial: \"¿Cuáles son los objetivos principales de la tecnología RAID en un servidor?\"</h4>",
    "<p>El enunciado está en plural (\"¿Cuáles…?\") y aun así había una sola correcta. Opciones, en el orden en que las leyó el profesor:</p>",
    "<div class=\"tbl\"><table><thead><tr><th>Opción del parcial</th><th>¿Correcta?</th><th>Por qué, según el profesor</th></tr></thead><tbody>",
    "<tr><td>B. \"Combinar discos físicos para proporcionar tolerancia a fallas y, según la configuración, mejorar el rendimiento\"</td><td><b>Sí (la única)</b></td><td>\"El objetivo principal es combinar discos…\" · \"Era la B.\"</td></tr>",
    "<tr><td>\"Permitir la creación de unidades lógicas de almacenamiento…\" (el resto no se escucha en la grabación; probablemente la A)</td><td>No</td><td>\"Es verdad que vos podés crear unidades lógicas de almacenamiento, pero no necesitás RAID. Podés crear unidades lógicas de almacenamiento sin que sea en RAID, digamos.\"</td></tr>",
    "<tr><td>\"Combinar discos físicos para proporcionar tolerancia a fallas sabiendo que en todos los casos se pierde el 33%…\" (probablemente la C)</td><td>No</td><td>\"Mentira que en todos los casos se pierde el 33%. En algunos casos se pierde más…\" · \"…en espejo se pierde 50. Y después en otros se pierde menos.\"</td></tr>",
    "<tr><td>D. \"Combinar discos físicos para proporcionar tolerancia a fallas y permitir la ejecución de snapshot de las particiones para luego restaurarlas en caso de ser necesario.\"</td><td>No</td><td>\"Eso no es verdad, ¿por qué? Porque para hacer snapshot tampoco hace falta tener RAID. Simplemente con tener una unidad… vos tenés tu Windows instalado y le podés hacer snapshot sobre un disco cualquiera.\"</td></tr>",
    "</tbody></table></div>",
    "<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>Las tres falsas empiezan igual que la correcta (\"Combinar discos físicos para proporcionar tolerancia a fallas…\") y fallan en lo que agregan: "
    "un <b>absoluto</b> (\"en todos los casos se pierde el 33%\") o algo <b>verdadero que no es el objetivo del RAID</b> (crear unidades lógicas, hacer snapshots: las dos cosas se hacen sin RAID). "
    "La correcta no promete rendimiento siempre: dice \"según la configuración\". Cuando el profesor revisó la respuesta del alumno: \"Ahí era solo la B entonces.\" — \"Era la B.\"</p></div>",
    "<p>Cuánto se pierde en cada nivel, sacado de la columna de capacidad útil de la tabla de p16 (100 % menos la capacidad útil):</p>",
    "<div class=\"tbl\"><table><thead><tr><th>Nivel</th><th>Capacidad útil (p16)</th><th>Se pierde</th></tr></thead><tbody>",
    "<tr><td>RAID 0</td><td>100 %</td><td>0 % (y no protege: \"No Protection\")</td></tr>",
    "<tr><td>RAID 1, 1E, 10</td><td>50 %</td><td>50 % (\"en espejo se pierde 50\")</td></tr>",
    "<tr><td>RAID 5, 50</td><td>67 % – 94 %</td><td>de 33 % a 6 %: con más discos se pierde menos</td></tr>",
    "<tr><td>RAID 5EE, 6, 60</td><td>50 % – 88 %</td><td>de 50 % a 12 %</td></tr>",
    "</tbody></table></div>",
    "<p>El 33 % sólo aparece en RAID 5 con el mínimo de 3 discos. Por eso \"en todos los casos\" es falso.</p>",
    "<div class=\"agregado\"><b>Agregado: contradicción entre lo dicho y la tabla</b>"
    "<p><b>Para el examen:</b> la correcta es la opción tal como está escrita: \"Combinar discos físicos para proporcionar tolerancia a fallas y, según la configuración, mejorar el rendimiento\". Al leerla, el profesor agregó \"que es el RAID 0\".</p>"
    "<p><b>Técnicamente:</b> RAID 0 no da tolerancia a fallas. La tabla de p16 lo marca \"No Protection\" con 100 % de capacidad útil: mejora el rendimiento, pero si falla un disco se pierde todo. "
    "La opción correcta describe el RAID en general (p15), no el nivel 0. No elijas \"RAID 0\" como respuesta a una pregunta que pida tolerancia a fallas.</p></div>",
    "<div class=\"agregado\"><b>Agregado</b><p>El \"snapshot\" que nombra el profesor es, en el material de este módulo, lo que hacen las <b>shadow copies</b> (s17): versiones previas guardadas en espacio del mismo volumen, sin requisito de RAID.</p></div>",

    "<h4>Primer Parcial: cuenta de usuario del dominio (pregunta de M3 con opciones de este módulo)</h4>",
    "<p>La pregunta completa (\"Encierre con un círculo la o las letras de las afirmaciones que son verdaderas acerca de la cuenta de usuario\", 5 opciones, 3 verdaderas) está en M3 y en la unidad Parcial 1. Dos opciones se resuelven con lo de este módulo:</p>",
    "<div class=\"tbl\"><table><thead><tr><th>Opción del parcial</th><th>¿Verdadera?</th><th>Lo que dijo el profesor</th></tr></thead><tbody>",
    "<tr><td>\"Una cuenta de usuario del dominio permite asignar permisos en una carpeta, como así también permite que el usuario pueda iniciar sesión en un servidor de escritorio remoto\"</td><td><b>Sí</b></td><td>\"verdad\"</td></tr>",
    "<tr><td>\"Una cuenta de usuario del dominio permite asignar permisos NTFS sobre una carpeta, pero no permite asignar permisos de carpeta…\" (compartida, sobre la misma carpeta)</td><td>No</td><td>\"Mentira de aquí a Bolivia. Es grosera esa mentira.\"</td></tr>",
    "</tbody></table></div>",
    "<div class=\"trampa\"><b>Así lo toma la cátedra</b><p>Sobre una misma carpeta a una cuenta de usuario se le dan permisos NTFS <b>y</b> de carpeta compartida (s10, s11). La forma \"permite X, pero no permite Y\" con Y verdadero la vuelve falsa entera. La misma estructura apareció en parciales anteriores con \"…pero no permite asignar permisos NTFS sobre un archivo\" (P25-T2 MC8b).</p></div>",

    "<h4>Consulta: permisos NTFS vs permisos de carpeta compartida</h4>",
    "<p>Un alumno pidió las diferencias. Respuesta del profesor, textual:</p>",
    "<p>\"Los permisos NTFS se pueden asignar tanto a archivos como a carpetas. Se ejecutan siempre, siempre: estés logueado desde la red o estés logueado localmente. "
    "Los permisos de carpeta compartida son permisos que se otorgan solo sobre carpetas que yo quiero compartir para que solo sean accedidas desde la red. "
    "Entonces, cuando un usuario se loguea desde la red, se le ejecutan tanto los permisos de carpeta compartida como los permisos NTFS. Y cuando un usuario se loguea localmente, solo se ejecutan los permisos NTFS. "
    "De esa manera, digamos, el permiso de carpeta compartida es, insisto, un permiso que se configura sobre una carpeta dándole una puerta de entrada a los usuarios desde la red.\"</p>",
    "<div class=\"tbl\"><table><thead><tr><th></th><th>Permisos NTFS</th><th>Permisos de carpeta compartida</th></tr></thead><tbody>",
    "<tr><td>Sobre qué se asignan</td><td>Archivos y carpetas</td><td>Sólo carpetas (las que se comparten)</td></tr>",
    "<tr><td>Cuándo se aplican</td><td>\"Siempre, siempre\": acceso local y acceso por red</td><td>Sólo en el acceso desde la red</td></tr>",
    "<tr><td>Usuario que entra por la red</td><td>Se aplican (junto con la compartida; vale el más restrictivo, p38)</td><td>Se aplican (junto con NTFS)</td></tr>",
    "<tr><td>Usuario que inicia sesión localmente</td><td>Se aplican</td><td>No se aplican</td></tr>",
    "</tbody></table></div>",
    "<div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Distractores que salen directo de esta respuesta: \"los permisos NTFS sólo se aplican localmente\", \"los permisos de carpeta compartida se aplican también al usuario que inicia sesión en el servidor\", \"se puede compartir un archivo\" o \"desde la red sólo rige la compartida\". Todos falsos.</p></div>",
    "<div class=\"agregado\"><b>Agregado: matiz entre lo dicho y el material</b>"
    "<p><b>Para el examen:</b> los permisos NTFS \"se ejecutan siempre, siempre\", local o por red.</p>"
    "<p><b>Técnicamente:</b> existen sólo en volúmenes formateados con NTFS (la definición de p31 lo dice: \"en volúmenes formateados con NTFS\"). En una carpeta de un volumen FAT no hay permisos NTFS y desde la red el único filtro es el de la carpeta compartida. No cambia ninguna respuesta del parcial, porque todos los casos son sobre NTFS.</p></div>",
    "<p>En la consulta sobre GPO (unidades organizacionales y grupos), ante una pregunta que no se escucha, el profesor remarcó que organizar las cuentas así \"es un beneficio grandísimo cada vez que vos tenés que asignar permisos, privilegios: permisos NTFS o de carpeta compartida, y privilegios a todo nivel\".</p>",

    "<h4>Consulta: DAS y tolerancia a fallas</h4>",
    "<p>Un alumno preguntó si, como en un DAS los discos quedan inaccesibles cuando falla el servidor (por ejemplo, un corte de luz), eso significa que no tiene tolerancia a fallas.</p>",
    "<p>Respuesta del profesor: \"DAS son los discos que están directamente conectados al servidor. Lamentablemente si hay un corte de luz, digamos, esos discos no van a ser accesibles, o si hay… no vayamos a un corte de luz, vayamos a que se rompe la fuente del servidor: lamentablemente queda ahí todo en forma local. "
    "La diferencia, si es que en lugar de DAS yo tengo un NAS o tuviese una SAN, es que el sistema de almacenamiento está en otro lugar que no es el servidor, y se me podría quemar tranquilamente la fuente del servidor y todos los demás seguirían accediendo a ese cajón de discos o a ese NAS. En el caso del DAS eso es imposible; eso es lo que se quiere decir.\"</p>",
    "<p>Ante la repregunta (\"¿No hay ningún tipo de tolerancia a fallos en ese caso, en el DAS?\"): \"Hay tolerancia a fallos: digamos, le puedo poner fuente redundante, le puedo poner RAID, le puedo poner UPS, no hay problema con eso. "
    "Lo que se quiere mostrar ahí es que el punto de falla del sistema de almacenamiento y el servidor es el mismo. En cambio, si yo tengo los servidores por un lado y el sistema de almacenamiento en otro lado, el punto de falla puede ser un servidor y todos los demás pueden seguir accediendo al sistema de discos.\"</p>",
    "<ul><li><b>DAS:</b> almacenamiento y servidor son <b>el mismo punto de falla</b>. Si cae el servidor (fuente, luz), nadie llega a esos discos. Es lo que la diapositiva p9 llama \"sistemas de almacenamiento aislados, ya que se conectan a un único servidor\".</li>"
    "<li><b>Pero el DAS sí admite tolerancia a fallas:</b> RAID, fuente redundante, UPS.</li>"
    "<li><b>NAS / SAN:</b> el almacenamiento está en otro lugar; si se quema la fuente de un servidor, los demás siguen accediendo a los discos.</li></ul>",
    "<div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Falsas probables: \"el DAS no admite ningún mecanismo de tolerancia a fallas\" (absoluto: admite RAID, UPS y fuente redundante); "
    "\"con RAID en el DAS los demás servidores siguen accediendo a los discos si cae el servidor\" (RAID protege contra la falla de un disco, no separa el almacenamiento del servidor). "
    "Verdadera probable: \"en un DAS el servidor y el sistema de almacenamiento comparten el mismo punto de falla\".</p></div>",
    "<div class=\"agregado\"><b>Agregado</b><p>Que el almacenamiento esté fuera del servidor no lo vuelve infalible: un NAS es a su vez un equipo que puede fallar. En el material, el \"alto nivel de redundancia\" figura como ventaja de la SAN (p13), no del NAS (p11). Lo que el profesor marca es sólo que, con NAS o SAN, la caída de <b>un servidor</b> no corta el acceso de los demás.</p></div>",

    "<h4>Otra mención: discos sin RAID en las PC</h4>",
    "<p>Contando cómo una minera administraba sus equipos con scripts de PowerShell, el profesor aclaró que en las PC y notebooks de los usuarios \"los discos esos tampoco tienen RAID, son los discos de las PC, los discos de las notebooks, un disco normal\": cuando un disco se rompía, entregaban otro con Windows preinstalado y la información se volvía a copiar desde el servidor, donde estaba todo guardado. "
    "La tolerancia a fallas con RAID es una decisión del servidor; en los clientes, la protección de los datos es guardarlos en el servidor.</p>",

    "<h4>Resumen para el recuperatorio</h4>",
    "<ol><li>Objetivo del RAID: combinar discos para <b>tolerancia a fallas</b> y, <b>según la configuración</b>, rendimiento. Unidades lógicas y snapshots no necesitan RAID.</li>"
    "<li>Nada de \"en todos los casos\" con la capacidad: espejo pierde 50 %, RAID 5 entre 6 % y 33 %, RAID 0 nada (y no protege).</li>"
    "<li>DAS = mismo punto de falla que el servidor, pero admite RAID, UPS y fuente redundante.</li>"
    "<li>NTFS: archivos y carpetas, local y red. Compartida: sólo carpetas, sólo red. Por red se aplican las dos y vale la más restrictiva.</li>"
    "<li>Una pregunta en plural puede tener una sola correcta.</li></ol>",
])

SECCION_SP = {"id": "m5-sp", "titulo": "Lo que dijo el profe en las consultas", "estrellas": 3,
              "pags": "consultas dic. 2026", "html": SP_HTML}


# ---------------------------------------------------------------- B. quiz
def Q(n, sec, tema, sobre, ops, exp):
    return {"id": f"m5-r{n:02d}", "seccion": sec, "tema": tema, "pide": "cuales", "sobre": sobre,
            "opciones": [{"t": t, "v": v} for t, v in ops], "explicacion": exp}

T, F = True, False

QUIZ = [
 Q(1, "m5-sp", "Objetivo del RAID",
   "El responsable de sistemas de una PyME compra un servidor con cuatro discos y le pide a la controladora configurar RAID. El gerente quiere saber para qué. ¿Cuál o cuáles de las siguientes afirmaciones describen correctamente el objetivo principal del RAID en ese servidor?",
   [("Combinar los discos físicos para que el servidor tolere la falla de un disco y, según el nivel elegido, también gane rendimiento.", T),
    ("Combinar los discos físicos para poder tomar snapshots de las particiones y restaurarlas después, algo que sin RAID no se puede hacer en un servidor.", F),
    ("Combinar los discos físicos con tolerancia a fallas, de modo que el servidor ya no necesite un esquema de backup aparte.", F),
    ("Dividir los discos físicos en varias unidades lógicas de almacenamiento, que es algo que sólo permite una controladora RAID.", F)],
   "La correcta es la que combina discos para tolerancia a fallas y, según el nivel, rendimiento: es el objetivo que el profesor dio por bueno en el parcial (\"según la configuración\"). Los snapshots no requieren RAID (\"le podés hacer snapshot sobre un disco cualquiera\"). Crear unidades lógicas tampoco requiere RAID (\"no necesitás RAID\"). Y p15 dice que RAID no debería reemplazar al backup, así que prescindir de él es falso."),

 Q(2, "m5-s3", "Capacidad que se pierde en RAID",
   "Un administrador compara niveles de RAID para un servidor de archivos usando la tabla de niveles de la cátedra. ¿Cuál o cuáles de las siguientes afirmaciones sobre la capacidad que se pierde son verdaderas?",
   [("En RAID 1 se pierde la mitad de la capacidad bruta, porque la capacidad útil de ese nivel es del 50 %.", T),
    ("En RAID 5 la capacidad útil va del 67 % al 94 %, así que lo que se pierde depende de la cantidad de discos.", T),
    ("Todo nivel de RAID que da tolerancia a fallas pierde, en todos los casos, el 33 % de la capacidad bruta.", F),
    ("RAID 6 tiene la misma capacidad útil que RAID 5, porque los dos toleran la falla de un único disco.", F)],
   "RAID 1 tiene 50 % útil (\"en espejo se pierde 50\", dijo el profesor) y RAID 5 tiene entre 67 % y 94 % según la tabla de p16: con tres discos pierde 33 %, con más discos pierde menos. Que se pierda el 33 % \"en todos los casos\" es exactamente la opción que el profesor llamó mentira. RAID 6 tolera dos discos (Two-drive failure) y su capacidad útil es 50 % – 88 %, distinta de la de RAID 5."),

 Q(3, "m5-s17", "Snapshots sin RAID",
   "Un servidor de archivos tiene un único disco, sin RAID. El administrador quiere que los usuarios puedan recuperar la versión de la mañana de un documento que pisaron. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   [("Puede habilitar shadow copies en ese volumen: las versiones previas usan espacio del mismo volumen y no requieren RAID.", T),
    ("Primero tiene que agregar un segundo disco y armar RAID 1, porque sin RAID no se pueden tomar copias instantáneas del volumen.", F),
    ("Tiene que convertir el disco a dinámico, porque las shadow copies sólo funcionan sobre volúmenes reflejados (mirror).", F),
    ("Puede habilitar shadow copies y, con eso, dejar de mantener el esquema de backup que tenía el servidor de archivos.", F)],
   "Las shadow copies dan acceso a versiones previas y usan espacio del mismo volumen (p41): no piden RAID ni discos dinámicos. Es lo que el profesor dijo en la corrección: \"para hacer snapshot tampoco hace falta tener RAID\". Que haga falta RAID 1 o un volumen reflejado es inventar un requisito. Y dejar el backup es falso porque p41 dice que las shadow copies no deben reemplazar a los esquemas de backup."),

 Q(4, "m5-s3", "Elegir nivel de RAID",
   "Una empresa tiene que elegir un nivel de RAID para cada uno de sus servidores usando la tabla de niveles de la cátedra. ¿Cuál o cuáles de las siguientes elecciones son correctas?",
   [("Para el sistema operativo de un servidor de bases transaccionales, RAID 1 con dos discos, que tolera la falla de uno.", T),
    ("Para un servidor de archivado que debe tolerar la falla de dos discos a la vez, RAID 6 con al menos cuatro discos.", T),
    ("Para un servidor web con tres discos que debe tolerar la falla de uno, RAID 5, aceptando que escribe más lento.", T),
    ("Para un servidor de bases de datos rápidas, RAID 10 con tres discos, que es la cantidad mínima de ese nivel.", F)],
   "Las tres primeras coinciden con la tabla de p16: RAID 1 pide 2 discos, tolera un disco y su uso típico es sistema operativo y bases transaccionales; RAID 6 pide 4 discos y tolera dos (data archive); RAID 5 pide 3, tolera uno, lectura alta y escritura baja (web serving). La de RAID 10 falla en el número: la tabla pide 4 discos como mínimo, no 3, aunque el uso (fast databases) sea el correcto."),

 Q(5, "m5-s2", "DAS: mismo punto de falla",
   "Una empresa tiene un servidor de archivos con un cajón de discos conectado directamente a él (DAS). Un fin de semana se quema la fuente del servidor. ¿Cuál o cuáles de las siguientes afirmaciones describen correctamente lo que pasa con el almacenamiento?",
   [("Los discos quedan inaccesibles hasta reparar el servidor: el servidor y el almacenamiento comparten el punto de falla.", T),
    ("Los discos siguen accesibles desde la red, porque el cajón del DAS está conectado al mismo Ethernet Switch que los clientes.", F),
    ("Los discos quedan inaccesibles, y es así porque un DAS no admite ningún mecanismo de tolerancia a fallas, ni siquiera RAID.", F),
    ("Los otros servidores toman el cajón de discos a través del FC Switch y siguen trabajando sin ninguna interrupción.", F)],
   "Es la explicación del profesor en la consulta: en un DAS \"el punto de falla del sistema de almacenamiento y el servidor es el mismo\"; si se rompe la fuente \"queda ahí todo en forma local\". Que el cajón esté en el Ethernet Switch describe un NAS, y el FC Switch es de la SAN. La que dice que el DAS no admite tolerancia a fallas tiene bien el resultado pero mal el motivo: el profesor aclaró que se le puede poner RAID, UPS y fuente redundante."),

 Q(6, "m5-s5", "Discos básicos y dinámicos",
   "Un administrador necesita crear en Windows Server 2012 un volumen reflejado (mirror) entre dos discos recién instalados. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   [("Los dos discos tienen que ser dinámicos, que son los que ofrecen distintas opciones de configuración de volúmenes.", T),
    ("Le alcanza con discos básicos, que son el almacenamiento por defecto de Windows y permiten armar volúmenes reflejados.", F),
    ("Los discos tienen que inicializarse con MBR, porque los discos GPT no admiten volúmenes reflejados ni seccionados.", F),
    ("Tiene que crear un Storage Pool, porque el administrador de discos no puede crear volúmenes reflejados.", F)],
   "Según p18 los discos dinámicos proveen diferentes opciones de configuración de volúmenes, y en la captura de p19 el Mirror Volume aparece sobre discos Dynamic. La de discos básicos es el distractor del modelo de parcial (MC6e): es verdad que son el almacenamiento por defecto, pero no permiten esos volúmenes. Nada en el material ata el espejado a MBR, y p19 muestra justamente el administrador de discos con un Mirror Volume, así que el Storage Pool no es obligatorio."),

 Q(7, "m5-sp", "Tolerancia a fallas en un DAS",
   "Un cliente tiene un único servidor con almacenamiento DAS y no puede pagar una SAN. Pregunta qué puede hacer para mejorar la tolerancia a fallas de ese servidor. ¿Cuál o cuáles de las siguientes medidas son válidas?",
   [("Configurar los discos del DAS en RAID, para que la falla de un disco no deje sin datos al servidor.", T),
    ("Ponerle al servidor fuente redundante y una UPS, para que una falla de energía no lo saque de servicio.", T),
    ("Ninguna: un DAS por definición no admite mecanismos de tolerancia a fallas y la única salida es migrar a SAN.", F),
    ("Conectar el cajón de discos al switch de la LAN, para que los clientes lo sigan usando si se cae el servidor.", F)],
   "El profesor lo dijo en la consulta: en un DAS \"hay tolerancia a fallos: digamos, le puedo poner fuente redundante, le puedo poner RAID, le puedo poner UPS, no hay problema con eso\". Por eso la que dice que no admite ningún mecanismo es un absoluto falso. Enchufar el cajón al switch de la LAN no es una medida sobre ese DAS: un DAS son discos conectados directamente al servidor (p9); un dispositivo en la red Ethernet es otra cosa, un NAS."),

 Q(8, "m5-s9", "Espacios de almacenamiento",
   "Un administrador tiene en un servidor un disco SATA de 466 GB, uno USB de 112 GB y uno SAS, y quiere crear con ellos un disco con tolerancia a fallas sin comprar una controladora RAID. ¿Qué componente o componentes de Windows Server 2012 resuelven el caso, tal como se describen?",
   [("Espacios de almacenamiento: un pool con los discos, aunque sean de distinto tipo y tamaño, y sobre él un disco virtual Mirror o Parity.", T),
    ("Espacios de almacenamiento, pero antes tiene que reemplazar los discos USB y SATA para que todos sean del mismo tipo, bus y tamaño dentro del pool.", F),
    ("Un archivo VHD por cada disco físico, porque los drives virtuales de los espacios de almacenamiento son VHD.", F),
    ("Un NAS, porque es la única forma de juntar en un almacenamiento con tolerancia a fallas discos de distinto bus.", F)],
   "La definición de p25 dice que los espacios de almacenamiento sirven para agregar cualquier tipo y tamaño de disco físico al pool y crear discos virtuales de alta disponibilidad; p26 muestra un pool con discos SATA, USB y virtuales mezclados. Exigir discos iguales contradice esa definición. Los drives virtuales \"no son considerados virtual hard disk (VHDs)\". Y \"la única forma\" del NAS es un absoluto: el propio servidor lo resuelve con un pool."),

 Q(9, "m5-s9", "Requisitos del disco virtual",
   "Un administrador va a crear un disco virtual con Espacios de Almacenamiento en Windows Server 2012. ¿Cuál o cuáles de los siguientes elementos necesita, según la cátedra?",
   [("Uno o más discos físicos que vayan a formar parte del almacenamiento.", T),
    ("Un pool de discos que incluya a esos discos físicos.", T),
    ("Virtual drives creados con los discos del pool de almacenamiento.", T),
    ("Un archivo VHD por cada disco físico, que el pool usa como disco virtual.", F),
    ("Una controladora RAID por hardware que agrupe los discos antes del pool.", F)],
   "La lista de p25 para crear un disco virtual es: uno o más discos físicos, un pool de discos que incluya los discos físicos, virtual drives creados con los discos del pool y drives de disco basados en esos virtual drives. Los VHD no forman parte de la pila: la diapositiva aclara que los drives virtuales no son VHD. La controladora RAID es justamente lo que los espacios de almacenamiento evitan; la redundancia la da el layout del disco virtual."),

 Q(10, "m5-sp", "NTFS y compartida: acceso local",
   "En el servidor SRV01, la carpeta C:\\Datos está compartida con permiso Read para Domain Users y tiene permiso NTFS Modify para el grupo Ventas. Un usuario de Ventas inicia sesión localmente en SRV01 y abre C:\\Datos. ¿Cuál o cuáles de las siguientes afirmaciones son verdaderas?",
   [("Sólo se le aplican los permisos NTFS, porque no está entrando por la red; puede modificar.", T),
    ("Si entrara desde su PC por \\\\SRV01\\Datos se le aplicarían los dos permisos y quedaría en Read.", T),
    ("Se le aplican los dos tipos de permiso, porque el de carpeta compartida rige tanto local como remoto.", F),
    ("Se le aplica sólo el de carpeta compartida, porque la carpeta está compartida y ese permiso tiene prioridad.", F)],
   "El profesor lo explicó así: \"cuando un usuario se loguea localmente, solo se ejecutan los permisos NTFS\", y cuando entra desde la red \"se le ejecutan tanto los permisos de carpeta compartida como los permisos NTFS\". Localmente tiene Modify; por la red se combinan Read y Modify y vale el más restrictivo (p38): Read. Que la compartida rija también en el acceso local es falso, y que la compartida tenga prioridad sobre NTFS no figura en ningún lado."),

 Q(11, "m5-s10", "Precedencia de permisos NTFS",
   "Sobre la carpeta C:\\Proyectos el grupo Diseño tiene \"denegar escritura\" heredado de C:\\. En C:\\Proyectos el administrador le agrega a Diseño \"permitir Modify\" en forma explícita. ¿Cuál o cuáles de las siguientes afirmaciones sobre el resultado son correctas?",
   [("Diseño puede modificar en C:\\Proyectos, porque un permitir explícito tiene precedencia sobre un denegar heredado.", T),
    ("Diseño no puede escribir en C:\\Proyectos, porque en NTFS un permiso denegar gana siempre, sea explícito o sea heredado.", F),
    ("Diseño no puede escribir hasta que se bloquee la herencia, porque lo heredado se evalúa primero.", F),
    ("Diseño puede modificar, porque el permiso asignado más recientemente reemplaza a los anteriores.", F)],
   "El orden de p31 es: denegar explícito, permitir explícito, denegar heredado, permitir heredado. El permitir explícito está antes que el denegar heredado, así que gana. La de \"un denegar gana siempre\" es un absoluto falso: sólo el denegar explícito va primero. La del bloqueo de herencia invierte el orden. La del permiso más reciente llega al resultado correcto con un motivo inventado, y en el parcial una afirmación mal fundamentada es incorrecta."),

 Q(12, "m5-s14", "Permisos efectivos",
   "La carpeta compartida \\\\SRV02\\Informes tiene permiso de carpeta compartida Change para Authenticated Users. En NTFS, el grupo Auditoría tiene sólo Read. Un usuario de Auditoría entra desde su PC por la red. ¿Cuál de las siguientes afirmaciones describe correctamente su permiso efectivo?",
   [("Read, porque al combinarse los permisos de carpeta compartida y NTFS vale el más restrictivo de los dos.", T),
    ("Change, porque al entrar por la red manda el permiso de carpeta compartida y los permisos NTFS rigen sólo en el acceso local.", F),
    ("Change, porque los dos tipos de permiso se suman y el usuario se queda con el más amplio de ellos.", F),
    ("Ninguno, porque si los dos permisos no coinciden Windows le deniega el acceso a la carpeta.", F)],
   "La definición de p38 es: cuando se combinan los permisos de carpeta compartida y NTFS, tiene validez el más restrictivo de los dos. Entre Change y Read, el más restrictivo es Read. Decir que NTFS rige sólo localmente contradice al profesor (\"se ejecutan siempre, siempre\"). Sumar y quedarse con el más amplio es la regla al revés. Y la diferencia entre los permisos no produce denegación: el acceso se deniega cuando alguno de los dos no da nada."),

 Q(13, "m5-sp", "NTFS vs carpeta compartida",
   "Un alumno resume lo que explicó el profesor sobre permisos NTFS y permisos de carpeta compartida. ¿Cuál o cuáles de sus afirmaciones son verdaderas?",
   [("Cuando un usuario accede a una carpeta desde la red, se le aplican los permisos de carpeta compartida y también los NTFS.", T),
    ("El permiso de carpeta compartida se configura sobre una carpeta y es la puerta de entrada de los usuarios desde la red.", T),
    ("Cuando un usuario inicia sesión localmente en el servidor, se le aplican tanto los NTFS como los de carpeta compartida.", F),
    ("Los permisos NTFS sólo se aplican a quien inicia sesión localmente; a quien entra desde la red lo filtra la compartida.", F)],
   "Las dos verdaderas son casi textuales de la consulta: por red \"se le ejecutan tanto los permisos de carpeta compartida como los permisos NTFS\", y el de carpeta compartida es \"un permiso que se configura sobre una carpeta dándole una puerta de entrada a los usuarios desde la red\". En el acceso local \"solo se ejecutan los permisos NTFS\", así que agregar la compartida es falso. Y NTFS se aplica \"siempre, siempre\", también por red."),

 Q(14, "m5-s11", "Recurso compartido oculto",
   "Un administrador quiere compartir la carpeta Sueldos del servidor SRV03 de modo que no aparezca cuando los usuarios exploran el servidor, pero que el área de RR.HH. pueda entrar escribiendo la ruta. ¿Cuál o cuáles de las siguientes formas de hacerlo son correctas?",
   [("Compartirla con un nombre compartido terminado en $, como Sueldos$, y que RR.HH. entre por \\\\SRV03\\Sueldos$.", T),
    ("Compartir sólo los archivos de la carpeta y no la carpeta, para que Sueldos no aparezca al explorar SRV03.", F),
    ("Agregarle el $ al nombre del servidor, como \\\\SRV03$\\Sueldos, que oculta todos los recursos compartidos de ese servidor.", F),
    ("Habilitar la enumeración basada en acceso, que oculta la carpeta a todos los usuarios, incluido RR.HH.", F)],
   "Según p32 el camino oculto es \\\\nombre_servidor\\nombrecompartido$: el $ va al final del nombre compartido, no del servidor. Compartir archivos sueltos es imposible, porque las carpetas pueden ser compartidas, no así los archivos. La enumeración basada en acceso no oculta a todos: controla la visibilidad según los permisos configurados (p39), así que RR.HH., que tiene permiso, la seguiría viendo; describirla como ocultamiento total es incorrecto."),

 Q(15, "m5-s13", "Herencia de permisos",
   "Un administrador trabaja con la herencia de permisos NTFS en el árbol de carpetas de un servidor de archivos. ¿Cuál o cuáles de las siguientes afirmaciones son verdaderas?",
   [("Por defecto, los permisos se heredan de la carpeta padre a sus objetos hijos.", T),
    ("Se puede bloquear la herencia de permisos tanto a nivel carpeta como a nivel archivo.", T),
    ("En Advanced Security Settings, la columna \"Inherited from\" muestra si un permiso es heredado.", T),
    ("Se puede bloquear la herencia a nivel carpeta, pero los archivos heredan siempre de su carpeta.", F)],
   "p36 dice que por defecto los permisos se heredan de padre a hijo y que se puede bloquear la herencia a nivel carpeta y a nivel de archivos. En la captura de p37, la columna \"Inherited from\" muestra None para el permiso explícito de AJones y la carpeta de origen para los heredados. La falsa toma la primera mitad verdadera y le agrega un \"siempre\" que contradice el bloqueo a nivel archivo."),

 Q(16, "m5-sp", "Compartir: sólo carpetas",
   "Un usuario le pide al administrador que comparta en la red un único archivo, presupuesto.xlsx, sin compartir el resto de la carpeta donde está. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   [("No se puede compartir el archivo solo: se comparten carpetas; habría que ponerlo en una carpeta propia y compartirla.", T),
    ("Se comparte el archivo desde Advanced Sharing y se le asigna permiso de carpeta compartida Full Control, Change o Read.", F),
    ("Se comparte el archivo con un nombre terminado en $, que es la forma de compartir un archivo individual en la red.", F),
    ("Se le asignan permisos NTFS al archivo, y con eso queda compartido y accesible para los usuarios desde la red.", F)],
   "p32: las carpetas pueden ser compartidas, no así los archivos. El profesor lo repitió: los permisos de carpeta compartida \"se otorgan solo sobre carpetas\". Advanced Sharing y los permisos Full Control, Change y Read existen, pero sobre carpetas. El $ oculta un recurso compartido, no permite compartir archivos. Y los permisos NTFS se asignan a archivos, pero no comparten nada: sin carpeta compartida no hay puerta de entrada desde la red."),

 Q(17, "m5-s15", "ABE y archivos offline",
   "En el servidor de archivos de una empresa, los usuarios ven en \\\\SRV01\\Data las carpetas de todas las áreas aunque sólo pueden abrir la suya, y los vendedores necesitan trabajar con algunos archivos cuando están fuera de la oficina y sin conexión. ¿Cuál o cuáles de las siguientes funcionalidades resuelven esas necesidades?",
   [("La enumeración basada en acceso, para que cada usuario vea sólo las carpetas sobre las que tiene permiso.", T),
    ("Los archivos offline, que reservan espacio en el disco local del cliente como caché de los archivos de red.", T),
    ("Las shadow copies, que guardan en el disco del cliente una copia de los archivos para usar sin conexión.", F),
    ("El bloqueo de la herencia, que oculta del listado las carpetas sobre las que el usuario no tiene permiso.", F)],
   "La enumeración basada en acceso controla la visibilidad de las carpetas compartidas según los permisos (p39), y los archivos offline reservan espacio local como caché para usar los archivos desconectado (p40). Las shadow copies guardan versiones previas en el mismo volumen del servidor (p41), no en el cliente. El bloqueo de la herencia corta la propagación de permisos de padre a hijo, pero no oculta nada del listado."),

 Q(18, "m5-s5", "Volumen de booteo",
   "¿Cuál de las siguientes afirmaciones describe correctamente el volumen de booteo de Windows Server 2012?",
   [("Es el volumen donde se almacenan los demás archivos del sistema operativo Windows, los de la carpeta system32.", T),
    ("Es el volumen donde se almacenan los archivos que son requeridos para cargar el sistema operativo Windows.", F),
    ("Es el volumen que guarda la tabla de particiones MBR o GPT del disco donde está instalado el sistema.", F),
    ("Es el volumen que Windows crea en un disco dinámico para poder arrancar desde un volumen reflejado.", F)],
   "p18 define dos volúmenes con nombres contraintuitivos: el de sistema guarda los archivos requeridos para cargar el sistema operativo, y el de booteo guarda los demás archivos de Windows (%systemroot%/system32, según la diapositiva). Por eso la de \"archivos requeridos para cargar\" describe el de sistema, no el de booteo. La tabla MBR o GPT es el formato de partición del disco (p17), no un volumen, y el material no vincula el volumen de booteo con los discos dinámicos."),

 Q(19, "m5-sp", "Unidades lógicas sin RAID",
   "Un técnico sostiene que, para dividir el disco de un servidor en varias unidades lógicas (C:, D:, E:), hace falta una controladora RAID. ¿Cuál o cuáles de las siguientes respuestas al técnico son correctas?",
   [("Es incorrecta: las unidades lógicas se crean sin RAID; el RAID sirve para combinar discos con tolerancia a fallas y rendimiento.", T),
    ("Es correcta: crear unidades lógicas de almacenamiento a partir de los discos es el objetivo principal de la tecnología RAID en un servidor.", F),
    ("Es correcta sólo para discos GPT; en discos MBR las particiones se crean sin RAID, hasta un máximo de cuatro primarias.", F),
    ("Es incorrecta, pero porque las unidades lógicas sólo se crean sobre Espacios de Almacenamiento, nunca sobre un disco solo.", F)],
   "Es la corrección del parcial: \"Es verdad que vos podés crear unidades lógicas de almacenamiento, pero no necesitás RAID\". El objetivo del RAID es combinar discos para tolerancia a fallas y, según la configuración, rendimiento. GPT tampoco pide RAID: sólo admite más particiones (128) y discos más grandes. La última llega a la conclusión correcta con un motivo falso: un disco solo, básico o dinámico, admite varios volúmenes sin pool."),

 Q(20, "m5-s4", "MBR y GPT",
   "Un administrador inicializa en Disk Management un disco nuevo de 4 TB en el que quiere crear seis particiones primarias. ¿Cuál o cuáles de las siguientes afirmaciones son verdaderas?",
   [("Le conviene inicializarlo como GPT, que admite hasta 128 particiones primarias por drive.", T),
    ("Si lo inicializara como MBR, podría aprovechar sólo hasta 2 TB de ese disco.", T),
    ("Con MBR no podría crear las seis, porque admite hasta 4 particiones primarias.", T),
    ("Puede usar cualquiera de los dos, porque MBR y GPT admiten discos de hasta 18 EB.", F)],
   "La tabla de p17 compara: MBR, el formato de principios de los 80, admite hasta 4 particiones primarias por drive y discos de hasta 2 TB; GPT, su sucesor, admite hasta 128 particiones primarias y discos de hasta 18 EB. Con 4 TB y seis primarias, sólo GPT cumple las dos cosas. La falsa le atribuye a MBR el límite de 18 EB, que es exclusivo de GPT."),

 Q(21, "m5-s8", "Extender y encoger volúmenes",
   "En un servidor hay un volumen G: formateado en NTFS, un volumen H: en ReFS y un volumen K: en FAT32. El administrador necesita redimensionarlos. ¿Cuál o cuáles de las siguientes operaciones puede realizar?",
   [("Encoger G:, siempre que no lo impidan archivos inamovibles o clusters con fallas.", T),
    ("Extender H:, porque los volúmenes ReFS sólo pueden ser extendidos.", T),
    ("Encoger H: igual que G:, porque ReFS es compatible con NTFS y admite las mismas operaciones.", F),
    ("Extender o encoger K:, del mismo modo que se hace con un volumen NTFS.", F)],
   "p24: los volúmenes NTFS se pueden extender y encoger desde Windows Server 2008, con dos límites (archivos inamovibles como el de paginación y clusters con fallas); los ReFS sólo pueden ser extendidos; FAT, FAT32 y exFAT no pueden cambiar de tamaño. La compatibilidad de ReFS con NTFS (p20) es verdadera, pero no le da la operación de encoger: es un dato real usado como motivo equivocado."),

 Q(22, "m5-sp", "DAS frente a SAN",
   "Una empresa con varios servidores quiere que, si se rompe la fuente de uno de ellos, los demás sigan accediendo a los datos que hoy guarda ese servidor. ¿Cuál o cuáles de las siguientes alternativas lo resuelven?",
   [("Llevar los datos a una SAN, donde el almacenamiento está fuera del servidor y su caída no corta el acceso de los demás.", T),
    ("Mantener el DAS y configurar RAID 1, porque con espejado los otros servidores pueden leer los discos del que cayó.", F),
    ("Mantener el DAS y agregar una UPS, porque así la falla de la fuente deja de ser un punto de falla para el almacenamiento del servidor.", F),
    ("Convertir los discos del DAS a dinámicos, para que el almacenamiento quede compartido entre todos los servidores.", F)],
   "El profesor explicó que con NAS o SAN \"el sistema de almacenamiento está en otro lugar que no es el servidor, y se me podría quemar tranquilamente la fuente del servidor y todos los demás seguirían accediendo\". RAID 1 y UPS son tolerancia a fallas válidas para un DAS, pero no cambian que servidor y almacenamiento sean el mismo punto de falla, y una UPS no arregla una fuente rota. Los discos dinámicos sólo dan más tipos de volumen."),

 Q(23, "m5-s2", "NAS y SAN",
   "Una empresa evalúa un NAS y una SAN para centralizar su almacenamiento. ¿Cuál o cuáles de las siguientes afirmaciones son verdaderas según la cátedra?",
   [("El NAS se conecta directamente a la red Ethernet y se accede como recurso compartido, a nivel de archivo (CIFS, NFS).", T),
    ("La SAN puede implementarse con Fibra o con iSCSI, y ofrece alto nivel de redundancia y expansión fácil.", T),
    ("El NAS es la opción fácilmente expandible y de alta redundancia, aunque sus dispositivos y su administración son de mayor costo.", F),
    ("La SAN es la opción de bajo costo y fácil de configurar, aunque tiene baja performance de acceso.", F)],
   "p11 define el NAS como dispositivo conectado directamente a la red Ethernet y accedido como recurso compartido (file-level, CIFS y NFS); p13 dice que la SAN se implementa con Fibra o iSCSI, con alto nivel de redundancia y fácilmente expandible. Las dos falsas cruzan atributos: expansión, redundancia y mayor costo son de la SAN; bajo costo, fácil configuración y baja performance son del NAS, que además \"no es escalable\"."),

 Q(24, "m5-s9", "Administrar espacios de almacenamiento",
   "¿Cuál de las siguientes afirmaciones describe correctamente cómo se administran los Espacios de Almacenamiento en Windows Server 2012?",
   [("La administración básica se puede hacer desde el administrador de discos; la avanzada requiere comandos de Windows PowerShell.", T),
    ("Toda la administración, incluida la básica, requiere comandos de Windows PowerShell, porque no tienen consola gráfica.", F),
    ("Los drives virtuales que se crean son archivos VHD, y por eso se administran desde el Administrador de Hyper-V.", F),
    ("La administración avanzada se hace desde el administrador de discos; PowerShell sólo sirve para listar los pools.", F)],
   "p30 lo dice textual: \"La administración básica de los espacios de almacenamiento se puede hacer desde el administrador de discos. Una administración avanzada requiere el uso de comandos de Windows PowerShell.\" Los asistentes gráficos de p26 y p27 desmienten que no haya consola. Los drives virtuales no son VHD (p25). Y PowerShell hace mucho más que listar pools: Repair-VirtualDisk repara discos virtuales y Get-PhysicalDisk lista los discos con fallas."),

 Q(25, "m5-sp", "Cuenta de usuario y permisos",
   "En un dominio, el administrador trabaja con la cuenta de usuario jperez sobre la carpeta compartida D:\\Compras de un servidor de archivos. ¿Cuál o cuáles de las siguientes afirmaciones son verdaderas?",
   [("Puede asignarle a jperez permisos NTFS sobre la carpeta y también sobre un archivo de ella.", T),
    ("Puede asignarle, sobre la misma carpeta, permisos NTFS y permisos de carpeta compartida.", T),
    ("Puede darle permisos a través de un grupo de seguridad del que jperez sea miembro.", T),
    ("Puede asignarle permisos de carpeta compartida sobre un archivo, sin compartir la carpeta.", F),
    ("Puede darle permisos NTFS a través de un grupo de distribución que lo tenga como miembro.", F)],
   "Los permisos NTFS se configuran en archivos y carpetas (p31), y sobre una misma carpeta la cuenta recibe NTFS y de carpeta compartida: negarlo fue la opción que el profesor llamó \"mentira de aquí a Bolivia\". Los permisos se pueden dar por un grupo de seguridad. La compartida sobre un archivo es imposible porque los archivos no se comparten. Y el grupo de distribución sirve \"únicamente\" para correo electrónico (M3): no recibe permisos."),

 Q(26, "m5-s17", "Restaurar versiones previas",
   "Un usuario borró sin querer un archivo de una carpeta compartida del servidor y quiere recuperarlo él mismo, sin llamar a soporte. Las shadow copies están habilitadas en ese volumen. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   [("Puede restaurar la versión previa desde la red, en las propiedades de la carpeta, porque todos los usuarios pueden restaurar.", T),
    ("No puede: sólo los administradores restauran versiones previas, y únicamente con sesión iniciada en el servidor.", F),
    ("Puede restaurarla sólo si el volumen está en RAID, porque las shadow copies se guardan en el disco espejo.", F),
    ("Puede restaurarla desde la copia que las shadow copies dejan en el disco local de su PC como caché.", F)],
   "p43: las versiones previas son accesibles desde la pestaña Propiedades; los administradores restauran directamente en el servidor, los usuarios desde la red, y todos los usuarios pueden restaurar archivos o carpetas. Restringirlo a los administradores es falso. Las shadow copies usan espacio del mismo volumen, no un disco espejo, y no requieren RAID. La caché en el disco local del cliente es la de los archivos offline (p40), otra función."),

 Q(27, "m5-s9", "Asistentes de Storage Spaces",
   "Un administrador crea con los asistentes un Storage Pool y después un disco virtual en Windows Server 2012. ¿Cuál o cuáles de las siguientes afirmaciones sobre ese proceso son verdaderas?",
   [("Al elegir los discos del pool puede asignar alguno como hot spare, que reemplaza a los discos que fallan.", T),
    ("En el asistente del disco virtual elige el Storage Layout y el Provisioning, por ejemplo Parity y Fixed.", T),
    ("El pool sólo acepta discos de un mismo bus, así que no se pueden mezclar discos SATA con discos USB.", F),
    ("Cada disco virtual admite un único volumen, y ese volumen tiene que llevar una letra de unidad.", F)],
   "La captura de p26 dice \"choose whether any disks should be allocated as hot spares that replace failed disks\", y la de p27 muestra los pasos Storage Layout y Provisioning, con Parity y Fixed en la confirmación. El mismo p26 muestra un pool con discos SATA y USB juntos. Y el esquema de p29 tiene un VDisk3 con dos volúmenes, uno con letra (T:) y otro montado en la carpeta C:\\Share\\Folder2."),

 Q(28, "m5-sp", "Alcance de los permisos NTFS",
   "¿Cuál de las siguientes afirmaciones describe correctamente el alcance de los permisos NTFS?",
   [("Se configuran en archivos y carpetas de volúmenes NTFS, y se aplican tanto en el acceso local como en el acceso por red.", T),
    ("Se configuran sólo en carpetas, y los archivos toman siempre el permiso de la carpeta en la que están guardados.", F),
    ("Se configuran en archivos y carpetas, pero sólo se aplican cuando el usuario accede a ellos desde la red.", F),
    ("Se configuran en archivos y carpetas, y si la carpeta está compartida rige sólo el permiso de carpeta compartida.", F)],
   "p31: los permisos NTFS controlan el acceso a archivos y carpetas en volúmenes NTFS y se configuran en los dos. El profesor agregó que \"se ejecutan siempre, siempre: estés logueado desde la red o estés logueado localmente\". Que sean sólo de carpetas es el atributo de los permisos de carpeta compartida. Limitarlos al acceso por red invierte lo dicho, y en una carpeta compartida por red se aplican los dos, no sólo la compartida."),

 Q(29, "m5-s20", "Servidor de impresión",
   "Una empresa instala un servidor de impresión con Windows Server 2012 para el área de Administración, que tiene tres impresoras láser del mismo modelo, una al lado de la otra. ¿Cuál o cuáles de las siguientes afirmaciones son verdaderas?",
   [("Puede combinarlas con printer pooling en una impresora lógica, porque usan el mismo driver y están en el mismo lugar.", T),
    ("Por defecto, el grupo especial everyone puede imprimir y administrar sus propios trabajos de impresión.", T),
    ("Las impresoras compartidas desde el servidor pueden quedar listadas en Active Directory Domain Services.", T),
    ("En el pool cada documento se manda a las tres impresoras a la vez y sale por la que termina primero.", F),
    ("Con Enhanced Point and Print el servidor tiene que almacenar los drivers de impresora de los clientes.", F)],
   "p48: el printer pooling combina varias impresoras físicas en una unidad lógica y requiere mismo driver y misma ubicación. p47: por defecto everyone puede imprimir y administrar sus propios trabajos. p45: las impresoras se encuentran listadas en AD DS. En la pestaña Ports (p52) el documento sale por el primer puerto libre, no por las tres a la vez. Y p46 dice que con Enhanced Point and Print los servidores no necesitan almacenar los drivers de los clientes."),

 Q(30, "m5-s3", "RAID 5 con cuatro discos",
   "Un servidor de archivos tiene cuatro discos de 1 TB en RAID 5. ¿Cuál o cuáles de las siguientes afirmaciones son verdaderas según la tabla de niveles de la cátedra?",
   [("El arreglo sigue funcionando si falla uno de los cuatro discos, aunque en estado degradado.", T),
    ("La capacidad útil queda dentro del rango de 67 % a 94 % que la tabla indica para RAID 5.", T),
    ("El arreglo tolera la falla de dos discos a la vez, como RAID 6, porque guarda información de paridad.", F),
    ("Las escrituras son tan rápidas como las lecturas, porque RAID 5 tiene lectura y escritura altas.", F)],
   "La tabla de p16 da para RAID 5: mínimo 3 discos, protección Single-drive failure, lectura alta, escritura baja, lectura y escritura degradadas bajas y capacidad útil de 67 % a 94 %. Con cuatro discos queda en el rango (75 %) y sobrevive a la falla de un disco, en modo degradado. Tolerar dos discos es de RAID 6 (Two-drive failure), aunque los dos usen paridad. Y la escritura de RAID 5 es Low, no High."),
]


# ---------------------------------------------------------------- C. agregados menores
GLOSARIO = [
    {"termino": "Punto de falla compartido (DAS)",
     "def": "En un DAS el sistema de almacenamiento y el servidor son el mismo punto de falla: si cae el servidor (fuente, energía), nadie accede a los discos. Con NAS o SAN, la caída de un servidor no corta el acceso de los demás.",
     "seccion": "m5-sp"},
    {"termino": "Tolerancia a fallas en un DAS",
     "def": "Según el profesor, un DAS sí admite tolerancia a fallas: RAID, fuente redundante y UPS. Lo que no evita es que servidor y almacenamiento compartan el punto de falla.",
     "seccion": "m5-sp"},
    {"termino": "Snapshot",
     "def": "Copia instantánea de un volumen para restaurarla después. No requiere RAID (\"le podés hacer snapshot sobre un disco cualquiera\"). En este módulo, la función equivalente son las shadow copies.",
     "seccion": "m5-sp"},
    {"termino": "Acceso local vs acceso por red",
     "def": "Al iniciar sesión localmente sólo se aplican los permisos NTFS; al entrar desde la red se aplican los NTFS y los de carpeta compartida, y vale el más restrictivo.",
     "seccion": "m5-sp"},
]

AUDITORIA = [
    {"tema": "Parcial 1: objetivos principales de la tecnología RAID (única correcta: combinar discos para tolerancia a fallas y, según la configuración, rendimiento)", "seccion": "m5-sp", "estado": "cubierto"},
    {"tema": "Parcial 1: cuenta de usuario, opciones sobre permisos en una carpeta y permisos NTFS vs de carpeta compartida", "seccion": "m5-sp", "estado": "cubierto"},
    {"tema": "Consulta: diferencias entre permisos NTFS y de carpeta compartida (#7)", "seccion": "m5-sp", "estado": "cubierto"},
    {"tema": "Consulta: DAS y tolerancia a fallas (#11)", "seccion": "m5-sp", "estado": "cubierto"},
    {"tema": "Consulta: permisos NTFS o de carpeta compartida como beneficio de organizar cuentas (#6, mención)", "seccion": "m5-sp", "estado": "cubierto"},
    {"tema": "Consulta: discos sin RAID en las PC de usuarios (mención en la corrección de Server Core)", "seccion": "m5-sp", "estado": "cubierto"},
]

INTRO_EXTRA = "<p>Para el recuperatorio, empezá por la sección «Lo que dijo el profe en las consultas»: la corrección de la pregunta de RAID del Primer Parcial y lo que explicó sobre DAS y permisos NTFS vs carpeta compartida.</p>"

FID_FUENTES = (" Ampliación para el recuperatorio (dic. 2026): sección m5-sp y preguntas m5-r01 a m5-r30, a partir de la transcripción de la consulta de corrección del Primer Parcial "
               "(pregunta de RAID y dos opciones de la pregunta de cuenta de usuario) y de la consulta general (#7 permisos NTFS vs carpeta compartida, #11 DAS y tolerancia a fallas, mención en #6). "
               "Las preguntas nuevas se apoyan en esas consultas y en las diapositivas ya citadas (p9–p55).")
FID_AGREGADO = (" En m5-sp: pérdida de capacidad por nivel calculada desde la columna de capacidad útil de p16; caja 'Para el examen / Técnicamente' sobre el comentario \"que es el RAID 0\" "
                "y otra sobre el alcance de los permisos NTFS (sólo en volúmenes NTFS); nota de que el NAS también es un equipo que puede fallar; equivalencia snapshot ↔ shadow copies. "
                "La letra de dos opciones de la pregunta real de RAID (unidades lógicas y 33 %) es inferida del orden de lectura; el final de esas opciones no se escucha en la grabación y no se completa.")


def main():
    u = cargar(BASE)
    assert not any(s["id"] == "m5-sp" for s in u["secciones"]), "la base ya tiene m5-sp"
    u["secciones"].insert(0, SECCION_SP)
    u["quiz"].extend(QUIZ)
    terminos = {g["termino"] for g in u["glosario"]}
    u["glosario"].extend(g for g in GLOSARIO if g["termino"] not in terminos)
    u["auditoria"].extend(AUDITORIA)
    u["intro"] += INTRO_EXTRA
    u["fidelidad"]["fuentes"] += FID_FUENTES
    u["fidelidad"]["agregado"] += FID_AGREGADO
    with open(OUT, "w", encoding="utf-8") as f:
        f.write("ASO.addUnit(" + json.dumps(u, ensure_ascii=False, indent=1) + ");\n")
    print("escrito", os.path.abspath(OUT))


if __name__ == "__main__":
    main()
