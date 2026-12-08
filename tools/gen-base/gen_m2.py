#!/usr/bin/env python3
# Genera data/m2.js — Módulo 2: Descripción de Active Directory Domain Services
import json, os

def D(term, txt, src):
    return f'<div class="def"><b>{term}</b><p>{txt}</p><span class="src">{src}</span></div>'
def AGR(txt):
    return f'<div class="agregado"><b>Agregado</b><p>{txt}</p></div>'
def TRAMPA(txt):
    return f'<div class="trampa"><b>Así lo toma la cátedra</b><p>{txt}</p></div>'
def EJ(txt):
    return f'<div class="ej"><b>Ejemplo</b><p>{txt}</p></div>'
def TBL(head, rows):
    h = "".join(f"<th>{x}</th>" for x in head)
    b = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows)
    return f'<div class="tbl"><table><thead><tr>{h}</tr></thead><tbody>{b}</tbody></table></div>'
def UL(*items): return "<ul>" + "".join(f"<li>{i}</li>" for i in items) + "</ul>"
def OL(*items): return "<ol>" + "".join(f"<li>{i}</li>" for i in items) + "</ol>"
P = lambda t: f"<p>{t}</p>"
H4 = lambda t: f"<h4>{t}</h4>"
CMD = lambda t: f'<pre class="cmd">{t}</pre>'

S = []
def sec(i, titulo, estrellas, pags, *html):
    S.append({"id": f"m2-s{i}", "titulo": titulo, "estrellas": estrellas, "pags": pags, "html": "".join(html)})

sec(1, "Servicio de directorio: qué es y para qué sirve", 3, "p3–7",
    P("Una red con cientos de usuarios, impresoras y servidores necesita un lugar único donde cada cosa tenga un nombre estable, y donde se decida quién accede a qué. Eso es el servicio de directorio."),
    D("Directorio (concepto OSI)", "El Directorio es una aplicación distribuida definida dentro de la arquitectura de sistemas abiertos (OSI) para dar soporte a la asignación de nombres, almacenamiento, búsqueda, catálogo y gestión de información relacionada con objetos OSI. En particular, un objeto OSI puede ser un usuario humano, un proceso de aplicación, un nodo de red, etc.", "M2 p4"),
    P("Su misión principal es <b>construir y manipular nombres amigables</b> para referirse a los objetos. Cada objeto tiene un <b>nombre único de Directorio</b>, y se accede a su información usando un <b>nombre distintivo</b> como índice."),
    H4("Características"),
    UL("Puede implementarse sobre una <b>base de datos de uso general</b>.",
       "A nivel de transacciones, el número de <b>consultas (lecturas)</b> siempre será muy superior al de <b>actualizaciones (escrituras)</b>.",
       "<b>Aísla a los usuarios de los cambios de la red</b>: una máquina se identifica con un nombre único y permanente, independiente de su dirección física de red."),
    D("Servicio de Directorio de Microsoft", "Es un conjunto de aplicaciones que almacena y organiza la información sobre los usuarios de una red de ordenadores, sobre recursos de red, y permite a los administradores gestionar el acceso de usuarios a los recursos sobre dicha red. Además, los servicios de directorio actúan como una capa de abstracción entre los usuarios y los recursos compartidos.", "M2 p6"),
    P("Interactúa con el <b>repositorio de directorio</b>, la base de datos que contiene la información de los objetos. En el modelo distribuido X.500 se usan uno o más espacios de nombre (árbol de objetos). En Windows el repositorio es <code>/windows/ntds.dit</code> (así lo escribe la diapositiva)."),
    H4("Ventajas del servicio de directorio de Microsoft (p7)"),
    UL("<b>Dinámico.</b>",
       "<b>Flexible</b>, en dos sentidos: <i>contenido</i> (puede guardar cualquier información que pueda almacenarse en un fichero) y <i>organización</i> (permite localizar la información de distintas maneras, incluso con búsquedas aproximadas).",
       "<b>Seguro.</b>",
       "<b>Configurable.</b>"),
    TRAMPA("P25-T2 pidió <i>“Mencione 5 ventajas al implementar un Servicio de Directorio en una red corporativa”</i>. La p7 de este módulo da 4. Las del M1 p10 completan: control centralizado de los recursos de la red; administración centralizada o descentralizada según la empresa; almacena en forma segura los objetos dentro de una estructura lógica; optimiza el tráfico de la red. Con las dos listas tenés más de 5."),
)

sec(2, "Base de datos de propósito general vs directorio", 3, "p8–14",
    P("Un directorio es una base de datos especializada. La pregunta de examen es por qué no alcanza una base de datos común: la respuesta son estas seis diferencias."),
    TBL(["Diferencia", "Base de datos de propósito general", "Directorio"], [
        ["Relación lecturas / escrituras", "Optimiza lecturas y escrituras por igual.", "Muchísimas más lecturas que escrituras (cuántas veces cambia el nombre de una impresora vs cuántas veces alguien la busca). Optimiza búsquedas y lecturas aunque penalice las actualizaciones."],
        ["Extensibilidad", "El esquema no suele poder modificarse.", "El <i>directory schema</i> (qué información se guarda, qué reglas cumple y cómo se busca) se puede modificar según las necesidades de la organización."],
        ["Distribución de los datos", "Fragmentación <b>vertical</b>: una tabla en un servidor y otra en otro; protocolos complejos para actualizar, por eso casi no se usa.", "Fragmentación <b>horizontal</b>: los datos de una unidad organizativa se guardan en un servidor controlado por esa unidad. Simplifica actualizaciones y permite consultas en paralelo."],
        ["Replicación", "Pocos servidores, copias consistentes, actualizaciones sincronizadas.", "Se acepta una <b>inconsistencia temporal</b>: replicación menos restrictiva. Aumenta la fiabilidad y el rendimiento (réplicas cerca de los usuarios, carga repartida)."],
        ["Rendimiento", "Cientos de transacciones por segundo.", "Miles de consultas por segundo: forma parte del núcleo de muchas aplicaciones."],
        ["Estándares", "Variantes de SQL; rara vez interactúan dos bases de distinto fabricante.", "Cumplimiento estricto del estándar: lo usan muchas aplicaciones, permite separar el desarrollo de cliente y servidor y cambiar de proveedor sin cambiar el software de los clientes."],
    ]),
    TRAMPA("MOD 4c: <i>“Explique la diferencia entre una Base de Datos de propósito general y una Base de Datos de servicios de directorio”</i>. Respuesta completa = las 6 filas. Un error típico es decir que el directorio “no puede” implementarse sobre una base de datos general: la p5 dice que sí puede."),
)

sec(3, "Integración del directorio con otros servicios", 1, "p15",
    P("El directorio vale porque otros servicios se apoyan en él. La diapositiva enumera cuatro usos:"),
    UL("<b>Servidor de autenticación</b>: proporciona el servicio de contraseña única, y guarda la información para que los servidores decidan si un usuario accede a algo.",
       "<b>Repositorio compartido</b> de información que varios servidores necesitan (configuración, control de accesos).",
       "<b>Protocolo estándar</b> para gestionar toda la información, sin tener que desarrollar uno propio.",
       "<b>Indexar la documentación</b> almacenada en el servidor web."),
)

sec(4, "Estructura lógica: los componentes", 3, "p16",
    P("La estructura lógica responde a cómo se organizan los objetos para administrarlos, sin importar dónde están físicamente los servidores. Es lo más tomado del módulo."),
    P("El diagrama de la p16 muestra estos componentes, de mayor a menor:"),
    TBL(["Componente", "Qué es (según el módulo)"], [
        ["<b>Bosque</b>", "Colección de uno o más árboles de dominio. Límite de seguridad (§7)."],
        ["<b>Árbol de dominio</b>", "Colección de uno o más dominios (p20)."],
        ["<b>Dominio</b>", "Contexto donde se crean las cuentas de computadoras, usuarios y grupos. Límite de replicación (§5)."],
        ["<b>Unidad Organizacional (OU)</b>", "Contenedor para agrupar objetos dentro del dominio (§6)."],
        ["<b>Objetos</b>", "Usuarios, computadoras, impresoras… lo que vive dentro de las OU (dibujados en la p16)."],
        ["<b>Schema</b>", "Define los tipos de objetos y sus atributos para todo el bosque (§8)."],
        ["<b>Partición</b>", "En el diagrama, el triángulo del dominio con sus OU es una partición del directorio."],
        ["<b>Sitio</b>", "Aparece rotulado en el diagrama lógico; se desarrolla con la estructura física (§9)."],
    ]),
    TRAMPA("Los tres múltiple choice de P25 sobre estructura lógica cambian una sola palabra: <i>dominio / árbol / bosque</i>. “El límite de replicación de las OU es el <b>dominio</b>” es verdadera (Tema 1); “…es el <b>bosque</b>” es falsa (Tema 2). “Un árbol permite replicar las OU a través de todos sus dominios” es falsa: el árbol no es un límite de nada en el material."),
)

sec(5, "Dominio", 3, "p18",
    P("El dominio resuelve dónde se crean las cuentas y quién las autentica."),
    D("Dominio", "Dominio es el contexto dentro del cual son creadas las cuentas de computadoras, usuarios y grupos.", "M2 p18"),
    UL("El dominio es un <b>límite de replicación</b>.",
       "Es un <b>centro administrativo</b> para crear y administrar objetos.",
       "<b>Cualquier controlador de dominio puede autenticar cualquier logeo</b> de una cuenta de su dominio.",
       "AD DS requiere <b>uno o más controladores de dominio</b>.",
       "Los controladores de dominio mantienen una copia de la base de datos de AD, <b>siempre sincronizada</b>."),
)

sec(6, "Unidad Organizacional (OU)", 3, "p19",
    P("Las OU resuelven cómo repartir la administración dentro de un dominio sin crear dominios nuevos."),
    D("Unidad Organizacional", "Son contenedores que sirven para agrupar objetos dentro del dominio.", "M2 p19"),
    P("Se crean para dos cosas:"),
    UL("<b>Delegar permisos administrativos</b>.", "<b>Aplicar políticas de grupo</b>."),
    P("Consecuencia directa de la definición: una OU vive <b>dentro de un dominio</b>, así que no puede pertenecer a más de uno, y se replica con la partición de su dominio. El dominio, no la OU, es el límite de replicación."),
    TBL(["", "OU", "Dominio"], [
        ["Qué es", "Contenedor dentro del dominio", "Contexto donde se crean cuentas"],
        ["Para qué se crea", "Delegar administración y aplicar GPO", "Separar replicación, administración y autenticación"],
        ["Límite de replicación", "No", "Sí"],
        ["Puede contener", "Usuarios, grupos, computadoras, impresoras, otras OU", "OU y todos los objetos"],
    ]),
    EJ("Una empresa con un solo dominio <code>noa.com</code> crea las OU <i>Ventas</i> y <i>Desarrollo</i>: el jefe de Ventas recibe permiso para resetear contraseñas sólo de su OU, y a <i>Desarrollo</i> se le aplica una GPO distinta. Si en cambio la sucursal de Europa tiene que replicar y administrarse por separado, ahí corresponde otro dominio."),
    TRAMPA("R24-T1 D2: <i>“¿Qué es una OU y qué objetos puede contener? ¿Qué es un dominio y qué objetos puede contener? ¿Puede una OU pertenecer a más de un dominio? Dé un ejemplo de cuándo usar una OU y cuándo un dominio.”</i>"),
)

sec(7, "Bosque", 3, "p20",
    P("El bosque resuelve qué une a varios dominios: comparten esquema, configuración, Catálogo Global y confianza."),
    D("Bosque", "Es una colección de uno o más árboles de dominios. Un árbol de dominio es una colección de uno o más dominios.", "M2 p20"),
    UL("Es un <b>límite de seguridad</b>.",
       "Es un <b>límite de replicación para las particiones de configuración y schema</b>.",
       "Es un <b>límite de replicación para el Catálogo Global</b>.",
       "<b>Todos los dominios de un bosque confían entre sí</b>, de forma que se puede implementar un único logon."),
    H4("Qué es límite de qué"),
    TBL(["Límite de…", "Lo marca"], [
        ["Seguridad", "Bosque"],
        ["Replicación de schema y configuración", "Bosque"],
        ["Replicación del Catálogo Global", "Bosque"],
        ["Replicación de los objetos del dominio (y por lo tanto de sus OU)", "Dominio"],
        ["Nada (en el material)", "Árbol"],
    ]),
    TRAMPA("P25-T1 6b afirma que los dominios de un árbol <b>confían</b> por defecto en los de los otros árboles del bosque: verdadera. P25-T2 6b afirma que <b>no confían</b>: falsa. Mismo enunciado, polaridad invertida. La regla es la de la p20: todos los dominios de un bosque confían entre sí."),
)

sec(8, "Schema", 2, "p21",
    P("El schema resuelve qué se puede guardar en el directorio y con qué reglas."),
    D("Schema", "El schema es una estructura de datos dónde se define los tipos de objetos y sus atributos.", "M2 p21"),
    P("El schema define:"),
    UL("Los objetos usados para almacenar datos en Active Directory.",
       "Reglas: qué objetos se pueden crear, qué atributos son <b>obligatorios</b> y cuáles <b>opcionales</b>.",
       "La estructura y el contenido del mismo."),
    P("Cada vez que se instala una aplicación como Exchange, <b>el schema se extiende automáticamente</b>. Es único por bosque: el bosque es su límite de replicación (§7)."),
)

sec(9, "Estructura física", 3, "p17",
    P("La estructura física responde a dónde están los servidores y cómo viaja la replicación por la red. Es independiente de la lógica: un dominio puede estar repartido en varias ciudades."),
    P("Componentes según la diapositiva:"),
    UL("<b>Almacén de datos</b>: la base de datos de AD (<code>ntds.dit</code>).",
       "<b>Controladores de dominio</b> (§10).",
       "<b>Servidor de Catálogo Global</b> (§11).",
       "<b>Controladores de dominio de sólo lectura (RODC)</b>."),
    P("El diagrama muestra grupos de controladores de dominio bien conectados entre sí, unidos a otros grupos por un <b>enlace WAN</b> más lento."),
    AGR("Cada uno de esos grupos es un <b>sitio</b>: un conjunto de subredes IP con buena conectividad. Los sitios se usan para controlar la replicación sobre los enlaces WAN y para que los clientes inicien sesión contra un controlador de dominio cercano. El material sólo los rotula en los diagramas (p16 y p17), y el caso de diseño de 2024 los necesita."),
)

sec(10, "Controladores de dominio", 2, "p22",
    P("El controlador de dominio es el servidor que hace existir al dominio: guarda la base y autentica."),
    UL("Son servidores que <b>hospedan la base de datos de Active Directory (<code>ntds.dit</code>) y el SYSVOL</b>.",
       "Los servicios <b>KDC</b> y <b>autenticación Kerberos</b> realizan la autenticación de los objetos.",
       "Se debe implementar <b>al menos 2 controladores de dominio</b> en un dominio.",
       "Como opción de seguridad se pueden implementar <b>RODC</b> (la diapositiva está cortada después de “RODC y”)."),
)

sec(11, "Catálogo Global", 3, "p23",
    P("El Catálogo Global resuelve cómo encontrar un objeto de cualquier dominio del bosque sin consultar a todos los dominios."),
    D("Catálogo Global", "Es una base de datos distribuida que contiene objetos de todos los dominios del bosque. Mantiene sólo los atributos más usados en las búsquedas.", "M2 p23"),
    UL("Ejemplos de uso: Exchange Server lo usa para encontrar destinatarios de correo; los controladores de dominio, para encontrar la ubicación de un usuario.",
       "Su límite de replicación es el <b>bosque</b> (p20): se replica a través de todos los dominios de todos los árboles."),
    TBL(["", "Catálogo Global", "Base de datos de un dominio"], [
        ["Objetos", "De <b>todos</b> los dominios del bosque", "Sólo los de su dominio"],
        ["Atributos", "Sólo los más usados en búsquedas", "Todos"],
        ["Límite de replicación", "Bosque", "Dominio"],
    ]),
)

sec(12, "Inicio de sesión en AD DS", 1, "p24 [imagen]",
    P("Cómo un usuario que se autentica una sola vez accede después a la estación y a un servidor. La diapositiva lo muestra con DC1, WKS1 (estación de trabajo) y SVR1 (servidor):"),
    OL("La cuenta de usuario es autenticada en el DC1.",
       "El DC1 envía un <b>TGT</b> al cliente.",
       "El cliente usa el TGT para acceder a WKS1.",
       "El DC1 le da acceso al cliente al WKS1.",
       "El cliente usa el TGT para acceder al SVR1.",
       "El DC1 envía los accesos permitidos al SVR1."),
    AGR("TGT significa <i>Ticket Granting Ticket</i>: el ticket que Kerberos le da al usuario después de autenticarse y que presenta para pedir acceso a cada recurso, sin volver a escribir la contraseña."),
)

sec(13, "Maestros de operaciones (FSMO)", 3, "p25 [imagen]",
    P("Algunas operaciones no pueden hacerlas dos controladores a la vez (por ejemplo, modificar el schema). Por eso hay roles únicos, asignados a un solo DC: los maestros de operaciones."),
    TBL(["Ámbito", "Roles", "Cuántos hay"], [
        ["<b>Por bosque</b>", "Schema master · Domain naming master", "1 de cada uno en todo el bosque"],
        ["<b>Por dominio</b>", "PDC emulator · RID master · Infrastructure master", "1 de cada uno en cada dominio"],
    ]),
    H4("Regla para contar (derivada de la diapositiva)"),
    P("Roles totales = 2 + 3 × (cantidad de dominios). <b>El árbol no cuenta para nada</b>: no hay roles por árbol."),
    TBL(["Escenario", "Schema", "Domain naming", "PDC", "RID", "Infrastructure", "Total"], [
        ["1 bosque, 1 dominio", "1", "1", "1", "1", "1", "5"],
        ["1 árbol con 2 dominios (padre e hijo)", "1", "1", "2", "2", "2", "8"],
        ["2 árboles con 2 dominios cada uno", "1", "1", "4", "4", "4", "14"],
    ]),
    TRAMPA("P25 MC7 (los dos temas): <i>“Si en un bosque tengo dos árboles con dos dominios cada uno, voy a contar con dos roles de ‘Domain Name Master’ (uno por árbol)…”</i> es falsa. “Uno por árbol” suena razonable y es el distractor estrella. Y “un árbol con dos dominios: dos roles de RID Master y <b>un</b> PDC Emulator” es falsa porque el PDC también es por dominio."),
    H4("Qué hace cada rol"),
    AGR("La diapositiva sólo nombra los roles; el modelo de parcial (MOD 1c) pide la función del Domain Name Master y del PDC Emulator. Funciones según Microsoft:"),
    TBL(["Rol", "Función"], [
        ["<b>Schema master</b>", "Es el único DC que puede modificar el schema del bosque (por ejemplo, cuando Exchange lo extiende)."],
        ["<b>Domain naming master</b>", "Controla el agregado y la eliminación de dominios en el bosque, para que no haya dos con el mismo nombre."],
        ["<b>PDC emulator</b>", "Recibe con prioridad los cambios de contraseña y resuelve los fallos de autenticación por contraseña recién cambiada; es la fuente de hora del dominio; emula al PDC para clientes antiguos."],
        ["<b>RID master</b>", "Entrega bloques de identificadores relativos (RID) a los DC del dominio, con los que se arma el SID único de cada objeto nuevo."],
        ["<b>Infrastructure master</b>", "Mantiene actualizadas las referencias a objetos de otros dominios (por ejemplo, miembros de grupos que pertenecen a otro dominio)."],
    ]),
)

sec(14, "Instalar un controlador de dominio", 1, "p26",
    P("Pasos con interfaz gráfica:"),
    OL("Con el utilitario <b>Server Manager</b> se agrega el rol al servidor local, a un servidor remoto o a un grupo de servidores.",
       "Se configura el rol eligiendo el link <b>“Promote this server to Domain Controler”</b> (así está escrito en la diapositiva).",
       "En el asistente se provee: el <b>nombre NetBIOS</b> del dominio, la <b>configuración DNS</b>, la <b>elección de Catálogo Global</b> y la <b>clave del modo restauración</b> de la base de datos."),
    P("En el TP2 la diferencia se ve en la práctica: primero se instala el rol (los binarios) y después se promueve el servidor."),
)

sec(15, "Instalar un controlador de dominio en Server Core", 1, "p27",
    P("Sin interfaz gráfica, el rol se instala en dos tiempos: binarios y después promoción."),
    H4("1. Instalar los binarios"),
    P("Con el Server Manager de una instalación completa (administrando el Core remotamente), o sobre el propio Core con PowerShell:"),
    CMD("Install-Windowsfeature –name AD-Domain-Services"),
    H4("2. Completar la instalación del rol, de una de tres formas"),
    UL("Desde el Server Manager, lanzando el asistente.",
       "Con PowerShell, con los argumentos requeridos:<br><code>Install-ADDSDomainController –domainname “ejemplo.com.ar”</code>",
       "Con un archivo de respuestas: se crea con <code>dcpromo /unattend:”D:\\answerfile.txt</code> y luego se ejecuta <code>dpromo /unattend</code> con los parámetros correspondientes."),
    AGR("<code>dpromo</code> es un error tipográfico de la diapositiva: el comando es <code>dcpromo</code>, como en la línea anterior. Además la diapositiva usa guiones largos (–) en los parámetros; al tipearlos en la consola van guiones comunes (-)."),
)

sec(16, "Instalación diferida de un DC (Install from Media)", 2, "p28–29",
    P("Problema: agregar un controlador de dominio en una sucursal con un enlace WAN lento o congestionado, donde replicar toda la base por la red no es viable."),
    D("Cuándo se usa", "Se usa cuando la red no asegura una replicación limpia (por motivos de congestión y/o anchos de bandas escasos, como los enlaces WAN).", "M2 p28"),
    H4("Paso 1 · En el DC que tiene la base de AD DS completa"),
    P("Se guarda en un archivo una “foto” de la base de datos de Active Directory:"),
    CMD("Ntdsutil\nActivate instance ntds\nIfm\nCreate sysvol full c:\\ifm"),
    H4("Paso 2 · En el servidor que se va a promover"),
    OL("Con el Server Manager se instala el rol de controlador de dominio.",
       "Instalados los binarios, se configura el rol.",
       "En las opciones del asistente se elige <b>IFM (Install from Media)</b> y se indica el camino donde está guardada la foto de la base de datos."),
    TRAMPA("MOD 4a: <i>“Pasos para agregar un Domain Controller a un dominio existente, en un sitio con conectividad limitada”</i>. Es exactamente esta sección: la foto con <code>Ntdsutil</code> en el DC de origen, el traslado del archivo, y la opción IFM en el asistente del nuevo DC."),
)

sec(17, "Actualizar a Windows Server 2012", 2, "p30–31",
    P("El problema es cómo pasar un dominio con controladores viejos a Windows Server 2012 sin rehacerlo."),
    UL("Se puede actualizar desde <b>Windows Server 2003 o Windows Server 2008</b>. El proceso es menos traumático que en versiones anteriores."),
    TBL(["Opción", "Válida para", "Detalle"], [
        ["<b>Actualizar sobre un servidor existente</b> 2008 o 2008 R2", "Dominios con Windows Server 2008", "Todos los aplicativos y dll permanecen; no hacen falta pasos adicionales."],
        ["<b>Introducir un servidor nuevo</b> con Windows 2012 y promoverlo a DC", "Dominios con Windows Server 2003 y 2008", "Después hay que transferirle los FSMO que tenían los servidores viejos."],
    ]),
    P("En todos los casos se dan de baja los controladores de dominio 2003 y 2008. Si se instaló un servidor nuevo con 2012, hay que <b>transferirle los FSMO</b> que mantenían los servidores viejos."),
    H4("Actualizaciones directas posibles (tabla de la p31)"),
    TBL(["Desde", "Puede actualizarse a"], [
        ["Windows Server 2008", "2008 R2 · 2012"],
        ["Windows Server 2008 R2", "2012 · 2012 R2"],
        ["Windows Server 2012", "2012 R2 · 2016"],
        ["Windows Server 2012 R2", "2016 · 2019"],
        ["Windows Server 2016", "2019 · 2022"],
        ["Windows Server 2019", "2022"],
    ]),
    AGR("MOD 4b pregunta también por Windows 2000, que el material no menciona. Windows Server 2012 no admite controladores de dominio con Windows 2000 en el mismo dominio (el nivel funcional mínimo es 2003): desde 2000 primero hay que pasar a 2003 o 2008 y después aplicar una de las dos opciones de arriba."),
)

sec(18, "Caso de diseño: AD para una empresa con sedes en varios países", 3, "aplicación de p16–30",
    P("La recuperación de 2024 dedicó 40 de 100 puntos a esto. No hay una diapositiva del caso: se resuelve aplicando las reglas del módulo. Enunciado: casa central en Nueva York y oficinas en México, Bruselas y Tokio; cada región con dominio propio, mínimo tráfico WAN, tolerancia a fallas por ciudad, inicio de sesión eficiente, perfiles distintos en cada ciudad y en la central."),
    H4("a) Estructura lógica"),
    UL("<b>Un bosque</b> (un único límite de seguridad, un schema, confianza entre todos los dominios: p20).",
       "Dominio raíz del bosque en la casa central, por ejemplo <code>empresa.com</code>, y un <b>dominio por región</b> (“cada región se identifica con su dominio propio”): <code>latam.empresa.com</code> (México), <code>europa.empresa.com</code> (Bruselas), <code>asia.empresa.com</code> (Tokio). Es un único árbol de 4 dominios.",
       "En cada dominio, <b>OU por perfil</b> (Consultores, Gerentes, Ingenieros de Campo; en la central, Gerentes, Administrativos, Supervisores de Región), para delegar y aplicar GPO por perfil (p19)."),
    H4("b) Estructura física: cantidad y ubicación de DC"),
    UL("<b>Al menos 2 DC por dominio, ubicados en su ciudad</b> (p22): tolerancia a fallas local. Total: 8 DC.",
       "Cada ciudad es un sitio separado por enlaces WAN; la replicación del dominio queda dentro de su región porque el dominio es límite de replicación (p18), lo que minimiza el tráfico WAN.",
       "<b>Un Catálogo Global en cada ciudad</b>: los DC lo usan para encontrar la ubicación de un usuario (p23), así el inicio de sesión no cruza el WAN.",
       "Si una sucursal tuviera enlace malo para la replicación inicial: instalación con IFM (p28)."),
    AGR("Ubicar un GC por sitio para no depender del WAN en el inicio de sesión es la recomendación de diseño de Microsoft; el material sólo dice para qué se usa el GC."),
    H4("c) Maestros de operaciones"),
    UL("<b>Schema master y Domain naming master</b>: uno solo, en un DC del dominio raíz (Nueva York).",
       "<b>PDC emulator, RID master e Infrastructure master</b>: uno de cada uno en cada dominio, en un DC de su ciudad. Total del bosque: 2 + 3 × 4 = <b>14 roles</b>."),
)

secciones_ids = [s["id"] for s in S]

intro = P("Active Directory Domain Services es el servicio de directorio de Windows Server: guarda usuarios, equipos y recursos, y decide quién accede a qué en toda la red. Es <b>la unidad más tomada</b>: los roles FSMO y la estructura lógica aparecieron en los 5 parciales analizados, casi siempre en multiple choice que cambia una sola palabra (dominio / árbol / bosque) o el conteo de roles.")

conexiones = UL(
    "<b>M1</b>: la definición y las características del servicio de directorio también están en M1 p8–11; el rol de controlador de dominio es una de las tres “funciones” de M1 p17.",
    "<b>M3</b>: los objetos que viven en las OU (usuarios, grupos, computadoras) y la delegación sobre OU se desarrollan ahí; el ámbito de los grupos (local de dominio, global, universal) depende de dominio y bosque.",
    "<b>M4</b>: el asistente de promoción pide la configuración DNS; DNS ubica controladores de dominio y servidores de Catálogo Global.",
    "<b>M6</b>: las GPO se enlazan a sitios, dominios y OU; las plantillas viven en el SYSVOL de los DC.",
    "<b>TP2</b>: instalar el rol AD DS, promover a DC (Add a new forest), usuarios en ADUC, unir el Core con <code>sconfig.cmd</code>.")

fidelidad = {
    "fuentes": "aaso_mod_2_2026.pdf, diapositivas 2–31 completas. Transcriptas desde imagen: p16 (estructura lógica), p17 (estructura física), p24 (inicio de sesión), p25 (maestros de operaciones), p31 (tabla de actualizaciones). Peso de cada tema según los 4 parciales y el modelo.",
    "agregado": "Sitios (§9); significado de TGT (§12); funciones de cada rol FSMO (§13); corrección de dpromo/dcpromo y guiones (§15); actualización desde Windows 2000 (§17); recomendación de un GC por sitio (§18). Todo dentro de cajas “Agregado”.",
    "huecos": "La p22 está cortada en el original después de “se pueden implementar RODC y”. Ninguna imagen ilegible."
}

auditoria = [
    ("Objetivo: Describir la estructura de AD DS", "m2-s4"),
    ("Objetivo: Describir el propósito de los Controladores de Dominio", "m2-s10"),
    ("Objetivo: Explicar cómo instalar un Controlador de Dominio", "m2-s14"),
    ("p3 Servicios de Directorio (temario)", "m2-s1"),
    ("p4–5 Conceptos de Servicio de Directorio · Características", "m2-s1"),
    ("p6 Servicio de Directorio de Microsoft", "m2-s1"),
    ("p7 Ventajas del Servicio de Directorio de Microsoft", "m2-s1"),
    ("p8 Diferencias BD de propósito general vs directorio", "m2-s2"),
    ("p9 Relación entre lecturas y escrituras", "m2-s2"),
    ("p10 Extensibilidad", "m2-s2"),
    ("p11 Distribución de los datos", "m2-s2"),
    ("p12 Replicación de la información", "m2-s2"),
    ("p13 Rendimiento", "m2-s2"),
    ("p14 Estándares", "m2-s2"),
    ("p15 Integración del Directorio con otros servicios", "m2-s3"),
    ("p16 Estructura Lógica", "m2-s4"),
    ("p17 Estructura Física", "m2-s9"),
    ("p18 Dominio", "m2-s5"),
    ("p19 Unidad Organizacional", "m2-s6"),
    ("p20 Bosque", "m2-s7"),
    ("p21 Schema", "m2-s8"),
    ("p22 Controladores de Dominio", "m2-s10"),
    ("p23 Catálogo Global", "m2-s11"),
    ("p24 Inicio de Sesión en AD DS", "m2-s12"),
    ("p25 Maestros de Operaciones", "m2-s13"),
    ("p26 Instalar un Controlador de Dominio", "m2-s14"),
    ("p27 Instalar un Controlador de Dominio en un Server Core", "m2-s15"),
    ("p28–29 Instalación Diferida de un Controlador de Dominio", "m2-s16"),
    ("p30 Actualizar a Windows Server 2012", "m2-s17"),
    ("p31 Todas las actualizaciones desde 2008 a 2022", "m2-s17"),
]
auditoria = [{"tema": t, "seccion": s, "estado": "cubierto"} for t, s in auditoria]

glosario = [
    ("Servicio de directorio", "Conjunto de aplicaciones que almacena y organiza la información de usuarios y recursos de una red y permite gestionar su acceso; capa de abstracción entre usuarios y recursos.", "m2-s1"),
    ("Nombre distintivo", "Nombre único de Directorio de un objeto, usado como índice para acceder a su información.", "m2-s1"),
    ("ntds.dit", "Archivo de la base de datos de Active Directory, hospedado en cada controlador de dominio.", "m2-s10"),
    ("SYSVOL", "Carpeta que hospedan los controladores de dominio junto con ntds.dit; ahí viven, entre otras cosas, las plantillas de GPO.", "m2-s10"),
    ("Bosque", "Colección de uno o más árboles de dominio. Límite de seguridad y de replicación del schema, la configuración y el Catálogo Global.", "m2-s7"),
    ("Árbol de dominio", "Colección de uno o más dominios dentro de un bosque. No es límite de seguridad ni de replicación ni ámbito de ningún rol FSMO.", "m2-s7"),
    ("Dominio", "Contexto donde se crean las cuentas de usuarios, computadoras y grupos. Límite de replicación y centro administrativo.", "m2-s5"),
    ("Unidad Organizacional (OU)", "Contenedor que agrupa objetos dentro de un dominio, creado para delegar permisos administrativos y aplicar políticas de grupo.", "m2-s6"),
    ("Schema", "Estructura de datos que define los tipos de objetos, sus atributos obligatorios y opcionales; se extiende al instalar aplicaciones como Exchange.", "m2-s8"),
    ("Partición", "Porción del directorio que se replica junta; el dominio con sus OU es una partición, y el schema y la configuración son particiones del bosque.", "m2-s4"),
    ("Controlador de dominio (DC)", "Servidor que hospeda ntds.dit y SYSVOL y autentica con KDC/Kerberos. Mínimo recomendado: 2 por dominio.", "m2-s10"),
    ("RODC", "Controlador de dominio de sólo lectura; opción de seguridad dentro de la estructura física.", "m2-s9"),
    ("Catálogo Global (GC)", "Base distribuida con objetos de todos los dominios del bosque, pero sólo los atributos más buscados. Se replica en todo el bosque.", "m2-s11"),
    ("TGT", "Ticket Granting Ticket: ticket Kerberos que el DC entrega tras autenticar al usuario, con el que accede a estaciones y servidores.", "m2-s12"),
    ("FSMO / Maestros de operaciones", "Roles únicos asignados a un solo DC: dos por bosque (Schema, Domain naming) y tres por dominio (PDC emulator, RID, Infrastructure).", "m2-s13"),
    ("Schema master", "Rol FSMO por bosque: único DC que puede modificar el schema.", "m2-s13"),
    ("Domain naming master", "Rol FSMO por bosque: controla el alta y baja de dominios en el bosque.", "m2-s13"),
    ("PDC emulator", "Rol FSMO por dominio: prioridad en cambios de contraseña, fuente de hora del dominio y emulación del PDC para clientes antiguos.", "m2-s13"),
    ("RID master", "Rol FSMO por dominio: entrega bloques de RID para formar el SID de los objetos nuevos.", "m2-s13"),
    ("Infrastructure master", "Rol FSMO por dominio: mantiene actualizadas las referencias a objetos de otros dominios.", "m2-s13"),
    ("IFM (Install from Media)", "Promoción de un DC a partir de una “foto” de la base creada con Ntdsutil, para sitios con enlaces WAN pobres.", "m2-s16"),
    ("Ntdsutil", "Utilidad que, con Activate instance ntds → Ifm → Create sysvol full c:\\ifm, genera la foto de la base para IFM.", "m2-s16"),
    ("DSRM / modo restauración", "Clave del modo restauración de la base de datos que pide el asistente al promover un DC.", "m2-s14"),
    ("Sitio", "Grupo de subredes bien conectadas; separa la replicación que cruza enlaces WAN. (Agregado: el material sólo lo rotula en diagramas.)", "m2-s9"),
]
glosario = [{"termino": t, "def": d, "seccion": s} for t, d, s in glosario]

# ------------------------- QUIZ -------------------------
Q = []
def q(sec_n, tema, pide, sobre, ops, expl):
    Q.append({"id": f"m2-q{len(Q)+1:02d}", "seccion": f"m2-s{sec_n}", "tema": tema, "pide": pide, "sobre": sobre,
              "opciones": [{"t": t, "v": v} for t, v in ops], "explicacion": expl})
V, F = True, False

# FSMO (9)
q(13, "Maestros de operaciones", "falsas", "los maestros de operaciones en un bosque con dos árboles de dos dominios cada uno", [
    ("Hay un solo rol de Schema Master en todo el bosque.", V),
    ("Hay dos roles de Domain Naming Master, uno por cada árbol.", F),
    ("Hay cuatro roles de Infrastructure Master, uno por cada dominio.", V),
    ("Hay dos roles de RID Master, uno en el dominio raíz de cada árbol.", F),
    ("Hay cuatro roles de PDC Emulator, uno en cada dominio.", V),
], "Los roles por bosque son Schema Master y Domain Naming Master: uno de cada uno en todo el bosque, sin importar cuántos árboles haya. Por eso la afirmación de “un Domain Naming Master por árbol” es falsa: el árbol no es ámbito de ningún rol. PDC Emulator, RID Master e Infrastructure Master son por dominio: con cuatro dominios hay cuatro de cada uno, así que decir que hay dos RID Master (uno por árbol) también es falso.")
q(13, "Maestros de operaciones", "verdaderas", "un bosque con un árbol de dos dominios (padre e hijo)", [
    ("Tiene un rol de Domain Naming Master y un rol de Schema Master.", V),
    ("Tiene dos roles de RID Master y dos de Infrastructure Master.", V),
    ("Tiene dos roles de RID Master pero un solo rol de PDC Emulator.", F),
    ("Tiene dos roles de Schema Master, uno en cada dominio del árbol.", F),
    ("Tiene en total ocho roles de maestros de operaciones.", V),
], "Con un árbol de dos dominios: 1 Schema Master y 1 Domain Naming Master (por bosque) más 2 PDC Emulator, 2 RID Master y 2 Infrastructure Master (por dominio): 2 + 3 × 2 = 8 roles. Es falso que haya un solo PDC Emulator, porque el PDC es un rol por dominio igual que el RID. Es falso que haya dos Schema Master: el schema es único para todo el bosque y lo modifica un solo DC.")
q(13, "Maestros de operaciones", "verdaderas", "el ámbito de los maestros de operaciones", [
    ("El Schema Master y el Domain Naming Master son roles por bosque.", V),
    ("El PDC Emulator, el RID Master y el Infrastructure Master son roles por dominio.", V),
    ("El Domain Naming Master es un rol por dominio, como el RID Master.", F),
    ("El Infrastructure Master es un rol por árbol de dominio.", F),
    ("El PDC Emulator es un rol por bosque, único como el Schema Master.", F),
], "La diapositiva de maestros de operaciones (p25) separa “Roles por Bosque” (Schema master, Domain naming master) y “Roles por Dominio” (PDC emulator, RID master, Infrastructure master). No existen roles por árbol. Las afirmaciones que ponen al Domain Naming Master como rol por dominio, al Infrastructure Master como rol por árbol o al PDC Emulator como rol por bosque mezclan los dos grupos y son falsas.")
q(13, "Maestros de operaciones", "falsas", "la cantidad de maestros de operaciones", [
    ("Un bosque de un solo dominio tiene cinco roles de maestros de operaciones.", V),
    ("Un bosque de cuatro dominios tiene catorce roles de maestros de operaciones.", V),
    ("Agregar un árbol nuevo de un dominio al bosque suma un Domain Naming Master.", F),
    ("Agregar un dominio hijo suma un PDC Emulator, un RID Master y un Infrastructure Master.", V),
    ("Un bosque de tres dominios tiene tres roles de Schema Master.", F),
], "La regla es 2 + 3 × (dominios): un dominio da 5 roles y cuatro dominios dan 14, así que esas dos son verdaderas. Cada dominio nuevo, sea hijo o raíz de un árbol nuevo, suma sus tres roles por dominio y nada más; por eso es falso que un árbol nuevo sume un Domain Naming Master. El Schema Master es uno por bosque, nunca uno por dominio, así que también es falso que haya tres.")
q(13, "Maestros de operaciones", "falsas", "los maestros de operaciones", [
    ("Son roles que se asignan a un solo controlador de dominio dentro de su ámbito.", V),
    ("Cuando se reemplazan DC viejos por uno con Windows Server 2012 hay que transferirle los FSMO.", V),
    ("Todos los controladores de dominio de un dominio tienen el rol de RID Master.", F),
    ("El rol de Schema Master puede estar en varios DC del bosque, uno por cada sitio.", F),
], "Los maestros de operaciones (FSMO) son roles únicos: cada uno está en un solo DC dentro de su ámbito, bosque o dominio. Por eso es falso que todos los DC sean RID Master y también es falso que haya un Schema Master por sitio: el sitio es físico y no es ámbito de ningún rol. La diapositiva de actualización (p30) indica que, al introducir un servidor 2012 nuevo, hay que transferirle los FSMO de los servidores viejos.")
q(13, "Maestros de operaciones", "verdaderas", "un bosque con un dominio raíz y tres dominios hijos en un único árbol", [
    ("Tiene un solo Schema Master, ubicado en un DC del bosque.", V),
    ("Tiene cuatro roles de RID Master, uno por cada dominio.", V),
    ("Tiene un rol de Domain Naming Master por cada dominio hijo.", F),
    ("Tiene catorce roles de maestros de operaciones en total.", V),
    ("Tiene un único Infrastructure Master, porque hay un solo árbol.", F),
], "Cuatro dominios en un árbol: 1 Schema Master y 1 Domain Naming Master para todo el bosque, más 4 PDC, 4 RID y 4 Infrastructure (uno por dominio). Total 2 + 3 × 4 = 14. Es falso que haya un Domain Naming Master por dominio hijo: es rol por bosque. También es falso que haya un único Infrastructure Master por tener un solo árbol: el Infrastructure es por dominio y el árbol no cuenta.")
q(13, "Maestros de operaciones", "verdaderas", "el Schema Master y el Domain Naming Master", [
    ("Ambos son únicos en el bosque, sin importar la cantidad de árboles.", V),
    ("Ambos se repiten en cada dominio, igual que el PDC Emulator.", F),
    ("En el caso de diseño multisede conviene ubicarlos en el dominio raíz del bosque.", V),
    ("El Domain Naming Master se duplica en cada árbol, y el Schema Master no.", F),
], "Schema Master y Domain Naming Master son los dos roles por bosque: uno de cada uno en todo el bosque. Por eso es falso que se repitan por dominio (eso pasa con PDC, RID e Infrastructure) y es falso que el Domain Naming Master se duplique por árbol, que es la trampa típica de la cátedra. En el caso de diseño, al ser roles del bosque, se ubican en un DC del dominio raíz (la casa central).")
q(13, "Maestros de operaciones", "verdaderas", "los roles PDC Emulator, RID Master e Infrastructure Master", [
    ("Hay uno de cada uno en cada dominio del bosque.", V),
    ("Un bosque con tres dominios tiene tres de cada uno.", V),
    ("Se ubican sólo en el dominio raíz y sirven a todos los dominios.", F),
    ("El PDC Emulator es por dominio, pero el RID Master es por bosque.", F),
    ("Hay uno de cada uno por árbol, sin importar cuántos dominios tenga.", F),
], "Los tres son roles por dominio (p25): cada dominio tiene su PDC Emulator, su RID Master y su Infrastructure Master. Con tres dominios hay tres de cada uno. Es falso que vivan sólo en el dominio raíz: esos son los roles por bosque. Es falso que el RID sea por bosque y es falso que sean uno por árbol: el árbol no es ámbito de ningún rol, la clave del distractor de la cátedra.")
q(13, "Maestros de operaciones", "falsas", "un bosque con un árbol de dos dominios", [
    ("Tiene un Domain Naming Master y un Schema Master.", V),
    ("Tiene dos roles de Domain Naming Master y un rol de Schema Master.", F),
    ("Tiene dos roles de RID Master y dos roles de PDC Emulator.", V),
    ("Tiene un rol de RID Master y dos roles de PDC Emulator.", F),
    ("Tiene dos roles de Infrastructure Master.", V),
], "En un árbol con dominio padre e hijo hay un solo Domain Naming Master y un solo Schema Master (roles por bosque), y dos de cada rol por dominio: dos PDC Emulator, dos RID Master y dos Infrastructure Master. Es falso que haya dos Domain Naming Master (el ítem 7a de P25-T2 usa exactamente esa mutación) y es falso que haya un solo RID Master, porque el RID es por dominio igual que el PDC.")

# Estructura lógica, bosque, árbol, dominio, OU, confianza (11)
q(7, "Estructura lógica", "verdaderas", "la estructura lógica de Active Directory", [
    ("Un árbol es un conjunto de dominios que forma parte de un bosque.", V),
    ("Un bosque está compuesto por uno o más árboles.", V),
    ("Los dominios de un árbol, por defecto, no confían en los dominios de los otros árboles.", F),
    ("El Catálogo Global se replica a través de todos los dominios de todos los árboles del bosque.", V),
    ("El límite de replicación de las Unidades Organizacionales es el bosque.", F),
], "Es el ítem 6 de P25-T2. Bosque = uno o más árboles; árbol = uno o más dominios: las dos primeras son verdaderas. La p20 dice que todos los dominios de un bosque confían entre sí, así que la que niega la confianza entre árboles es falsa. El bosque es el límite de replicación del Catálogo Global, que por eso llega a todos los dominios. Las OU se replican con su dominio, no con el bosque: la última es falsa.")
q(7, "Estructura lógica", "verdaderas", "Active Directory", [
    ("Un árbol es un conjunto de dominios que permite replicar las OU a través de todos sus dominios.", F),
    ("Los dominios de un árbol, por defecto, confían en los dominios de los otros árboles del bosque.", V),
    ("Un bosque está compuesto por árboles que por defecto no tienen confianza establecida entre ellos.", F),
    ("El Catálogo Global se replica a través de todos los dominios de todos los árboles de un bosque.", V),
    ("El límite de replicación de las Unidades Organizacionales es el dominio.", V),
], "Es el ítem 6 de P25-T1. El árbol no replica OU entre dominios: las OU viven dentro de un dominio y se replican sólo con él, que es su límite de replicación. Todos los dominios de un bosque confían entre sí (p20), así que es verdadera la confianza entre árboles y falsa la afirmación de que no hay confianza. El Catálogo Global tiene como límite de replicación el bosque: llega a todos los dominios de todos los árboles.")
q(7, "Bosque", "verdaderas", "el bosque de Active Directory", [
    ("Es un límite de seguridad.", V),
    ("Es el límite de replicación de las particiones de configuración y schema.", V),
    ("Es el límite de replicación de los objetos de cada dominio.", F),
    ("Todos sus dominios confían entre sí, lo que permite un único logon.", V),
    ("Es un límite de seguridad, pero no de replicación para el Catálogo Global.", F),
], "La p20 dice que el bosque es límite de seguridad, límite de replicación para las particiones de configuración y schema, límite de replicación para el Catálogo Global, y que todos sus dominios confían entre sí. La afirmación que lo hace límite de replicación de los objetos de cada dominio es falsa: ese límite es el dominio. La que niega que sea límite del Catálogo Global combina una verdad con una negación falsa.")
q(5, "Dominio", "verdaderas", "el dominio", [
    ("Es el contexto dentro del cual se crean las cuentas de computadoras, usuarios y grupos.", V),
    ("Es un límite de replicación y un centro administrativo para crear y administrar objetos.", V),
    ("Sólo el primer DC instalado puede autenticar los logeos de las cuentas del dominio.", F),
    ("Puede funcionar sin controladores de dominio si se usa el Catálogo Global.", F),
    ("Sus controladores mantienen una copia de la base de AD siempre sincronizada.", V),
], "La p18 define el dominio como contexto donde se crean cuentas de computadoras, usuarios y grupos; es límite de replicación y centro administrativo, y sus DC mantienen copias sincronizadas de la base. Es falso que sólo el primer DC autentique: cualquier DC puede autenticar cualquier logeo de una cuenta de su dominio. Es falso que funcione sin DC: AD DS requiere uno o más controladores de dominio.")
q(6, "Unidad Organizacional", "verdaderas", "las Unidades Organizacionales", [
    ("Son contenedores que sirven para agrupar objetos dentro del dominio.", V),
    ("Se crean para delegar permisos administrativos.", V),
    ("Se crean para aplicar políticas de grupo.", V),
    ("Pueden pertenecer a más de un dominio si están en el mismo árbol.", F),
    ("Son el límite de replicación de los objetos que contienen.", F),
], "La p19 define las OU como contenedores que agrupan objetos dentro del dominio y que se crean para delegar permisos administrativos y aplicar políticas de grupo. Como viven dentro de un dominio, no pueden pertenecer a dos dominios aunque estén en el mismo árbol. Tampoco son límite de replicación: se replican con la partición de su dominio, y el dominio es el límite de replicación.")
q(6, "Unidad Organizacional", "falsas", "las OU y los dominios", [
    ("Una OU puede contener usuarios, grupos, computadoras y otras OU.", V),
    ("Una OU puede pertenecer a más de un dominio del mismo bosque.", F),
    ("Para delegar el reseteo de contraseñas de un sector conviene crear una OU, no un dominio.", V),
    ("Un dominio es límite de replicación y una OU también lo es.", F),
    ("El dominio es el contexto donde se crean las cuentas; la OU las agrupa dentro de él.", V),
], "Una OU es un contenedor dentro de un dominio: agrupa usuarios, grupos, computadoras u otras OU, y por eso no puede pertenecer a más de un dominio. Se crea para delegar administración y aplicar GPO, así que para delegar el reseteo de contraseñas de un sector alcanza con una OU. La afirmación que pone a la OU como límite de replicación es falsa: lo es sólo el dominio, en la primera mitad, que es la parte verdadera.")
q(4, "Estructura lógica", "verdaderas", "los componentes de la estructura lógica", [
    ("El bosque, el árbol de dominio, el dominio y la unidad organizacional son componentes lógicos.", V),
    ("El schema forma parte de la estructura lógica y es común a todo el bosque.", V),
    ("El servidor de Catálogo Global y el RODC son componentes de la estructura lógica.", F),
    ("La estructura lógica cambia cuando se mueve un controlador de dominio de ciudad.", F),
], "El diagrama de la p16 (estructura lógica) muestra bosque, árbol de dominio, dominio, partición, OU, objetos y schema. El servidor de Catálogo Global, los controladores de dominio y los RODC son componentes de la estructura física (p17), así que esa afirmación es falsa. Mover un DC de ciudad cambia la estructura física, no la lógica: las dos son independientes.")
q(9, "Estructura física", "verdaderas", "la estructura física de Active Directory", [
    ("Incluye el almacén de datos y los controladores de dominio.", V),
    ("Incluye los servidores de Catálogo Global y los controladores de sólo lectura (RODC).", V),
    ("Incluye las unidades organizacionales y el schema.", F),
    ("Refleja cómo se ubican los servidores y cómo se conectan por enlaces WAN.", V),
    ("Coincide siempre con la estructura lógica: un dominio por cada sitio.", F),
], "La p17 lista como estructura física el almacén de datos, los controladores de dominio, el servidor de Catálogo Global y los RODC, y dibuja grupos de DC unidos por un enlace WAN. Las OU y el schema son de la estructura lógica (p16), así que esa opción es falsa. Lógica y física son independientes: un dominio puede tener DC en varios sitios y un sitio puede tener DC de varios dominios.")
q(7, "Confianza", "falsas", "las relaciones de confianza en un bosque", [
    ("Todos los dominios de un bosque confían entre sí.", V),
    ("La confianza entre los dominios del bosque permite un único logon.", V),
    ("Los dominios de distintos árboles del mismo bosque no confían entre sí por defecto.", F),
    ("La confianza existe entre dominios de un mismo árbol, pero no entre árboles.", F),
], "La p20 es explícita: todos los dominios de un bosque confían entre sí, de forma que se puede implementar un único logon. Por eso son falsas las dos afirmaciones que restringen la confianza: la que dice que los árboles no confían entre sí por defecto (es la mutación del ítem 6b de P25-T2) y la que acepta la confianza dentro del árbol pero la niega entre árboles.")
q(4, "Estructura lógica", "falsas", "el árbol de dominio", [
    ("Es una colección de uno o más dominios.", V),
    ("Un bosque puede estar formado por un solo árbol.", V),
    ("Es el límite de replicación del Catálogo Global.", F),
    ("Tiene su propio Domain Naming Master, independiente de los otros árboles.", F),
    ("Es el límite de seguridad de Active Directory.", F),
], "Según la p20, el árbol es una colección de uno o más dominios, y un bosque es uno o más árboles, así que puede haber un solo árbol. El material no le asigna al árbol ningún límite ni ningún rol: el límite de replicación del Catálogo Global y el límite de seguridad son del bosque, y el Domain Naming Master es único para todo el bosque. Las tres que le atribuyen algo de eso al árbol son falsas.")
q(7, "Límites", "verdaderas", "los límites de replicación en Active Directory", [
    ("El dominio es límite de replicación de sus objetos, incluidas sus OU.", V),
    ("El bosque es límite de replicación del schema y de la configuración.", V),
    ("El bosque es límite de replicación del Catálogo Global.", V),
    ("La OU es límite de replicación de los usuarios que contiene.", F),
    ("El árbol es límite de replicación de las OU de todos los dominios que lo forman.", F),
], "El dominio es límite de replicación (p18), así que sus OU se replican con él. El bosque es límite de replicación de las particiones de configuración y schema y del Catálogo Global (p20). La OU no es límite de nada: es un contenedor dentro del dominio. El árbol tampoco es límite de replicación; la afirmación de que replica las OU de sus dominios es la mutación del ítem 6a de P25-T1.")

# Catálogo Global (3)
q(11, "Catálogo Global", "verdaderas", "el Catálogo Global", [
    ("Contiene objetos de todos los dominios del bosque.", V),
    ("Mantiene sólo los atributos más usados en las búsquedas.", V),
    ("Contiene todos los atributos de los objetos de todos los dominios.", F),
    ("Lo usan los DC para encontrar la ubicación de un usuario.", V),
    ("Se replica sólo dentro del dominio en el que fue creado.", F),
], "La p23 define el Catálogo Global como una base de datos distribuida con objetos de todos los dominios del bosque, que mantiene sólo los atributos más usados en búsquedas; lo usan Exchange para encontrar destinatarios y los DC para ubicar usuarios. Es falso que guarde todos los atributos (eso lo hace cada dominio con sus propios objetos) y es falso que se replique sólo en su dominio: su límite de replicación es el bosque.")
q(11, "Catálogo Global", "falsas", "el Catálogo Global", [
    ("Exchange Server lo usa para encontrar destinatarios de correo.", V),
    ("Su límite de replicación es el bosque.", V),
    ("Es lo mismo que el schema: define los tipos de objetos del bosque.", F),
    ("Guarda sólo los objetos del dominio raíz del bosque.", F),
    ("Contiene objetos de todos los dominios, pero no todos sus atributos.", V),
], "El Catálogo Global contiene objetos de todos los dominios con los atributos más usados en búsquedas (p23), y su límite de replicación es el bosque (p20); Exchange lo usa para encontrar destinatarios. Es falso confundirlo con el schema: el schema define los tipos de objetos y atributos (p21), mientras que el GC guarda objetos. Es falso que guarde sólo el dominio raíz: incluye objetos de todos los dominios.")
q(10, "Controladores de dominio", "verdaderas", "los controladores de dominio", [
    ("Hospedan la base de datos de Active Directory (ntds.dit) y el SYSVOL.", V),
    ("Los servicios KDC y autenticación Kerberos realizan la autenticación de los objetos.", V),
    ("Se debe implementar al menos 2 controladores de dominio en un dominio.", V),
    ("Hospedan ntds.dit, pero el SYSVOL vive sólo en el servidor de archivos.", F),
    ("Alcanza con un solo controlador por bosque si hay Catálogo Global.", F),
], "La p22 dice que los DC hospedan ntds.dit y el SYSVOL, que KDC y Kerberos autentican los objetos y que hay que implementar al menos 2 DC por dominio. La afirmación que manda el SYSVOL a un servidor de archivos usa la mitad verdadera (ntds.dit) para colar una falsa. La de un solo DC por bosque contradice el mínimo de dos por dominio: el Catálogo Global no reemplaza a los controladores.")
q(10, "Controladores de dominio", "falsas", "los controladores de dominio y el almacén de datos", [
    ("La base de datos de Active Directory se llama ntds.dit.", V),
    ("Un RODC es un controlador de dominio de sólo lectura, opción de seguridad.", V),
    ("Cada DC guarda una parte distinta de los objetos de su dominio, sin repetirlos.", F),
    ("Un dominio puede funcionar con un solo DC, y es lo que se recomienda.", F),
], "La base de AD es ntds.dit (p6 y p22) y el RODC es un controlador de sólo lectura que aparece como opción de seguridad (p17, p22). Es falso que cada DC guarde una parte distinta: la p18 dice que los DC mantienen una copia de la base de datos de AD siempre sincronizada. Es falso que se recomiende un solo DC: la p22 dice que se debe implementar al menos 2 por dominio.")
q(12, "Inicio de sesión", "verdaderas", "el inicio de sesión en AD DS", [
    ("La cuenta de usuario es autenticada en el controlador de dominio.", V),
    ("El DC envía un TGT al cliente, que lo usa para acceder a la estación y al servidor.", V),
    ("El DC envía al servidor los accesos permitidos al cliente.", V),
    ("El cliente envía su contraseña a cada servidor al que accede.", F),
    ("El servidor de archivos emite el TGT después de autenticar al usuario.", F),
], "La p24 describe seis pasos: la cuenta se autentica en DC1, DC1 envía un TGT al cliente, el cliente usa el TGT para acceder a WKS1 y a SVR1, y DC1 da el acceso y envía los accesos permitidos al SVR1. Es falso que el cliente mande la contraseña a cada servidor: para eso está el TGT. Es falso que el TGT lo emita el servidor de archivos: lo emite el controlador de dominio.")

# Schema (2)
q(8, "Schema", "verdaderas", "el schema de Active Directory", [
    ("Es una estructura de datos donde se definen los tipos de objetos y sus atributos.", V),
    ("Define qué atributos son obligatorios y cuáles opcionales.", V),
    ("Se extiende automáticamente al instalar aplicaciones como Exchange.", V),
    ("Hay un schema distinto por cada dominio, y cada uno define sus propios tipos de objetos.", F),
    ("No puede modificarse una vez instalado el primer DC.", F),
], "La p21 define el schema como la estructura de datos donde se definen los tipos de objetos y sus atributos, con reglas sobre atributos obligatorios y opcionales, y dice que se extiende automáticamente al instalar aplicaciones como Exchange. Es falso que haya uno por dominio: el bosque es su límite de replicación (p20), así que es uno solo. Es falso que no pueda modificarse: la extensibilidad del esquema es justamente la ventaja frente a una base común.")
q(8, "Schema", "falsas", "el schema y la extensibilidad", [
    ("La posibilidad de modificar el schema es una ventaja del directorio frente a una BD tradicional.", V),
    ("El schema es común a todo el bosque.", V),
    ("El schema guarda los objetos de todos los dominios con sus atributos más buscados.", F),
    ("Instalar Exchange extiende el schema, pero sólo en el dominio donde se instala.", F),
], "La extensibilidad (p10) es la ventaja de poder modificar el directory schema según las necesidades de la organización, y el schema es único en el bosque, su límite de replicación. Es falso que guarde objetos con sus atributos más buscados: eso describe al Catálogo Global (p23). Es falso que la extensión de Exchange quede en un dominio: el schema es uno solo y la extensión alcanza a todo el bosque.")

# Servicio de directorio y BD vs directorio (6)
q(1, "Servicio de directorio", "verdaderas", "el servicio de directorio", [
    ("Su misión principal es construir y manipular nombres amigables para referirse a los objetos.", V),
    ("Cada objeto tiene un nombre único de Directorio y se accede a él por un nombre distintivo.", V),
    ("Aísla a los usuarios de los cambios de red con nombres independientes de la dirección física.", V),
    ("No puede implementarse sobre una base de datos de uso general.", F),
    ("Tiene muchas más escrituras que lecturas, porque los datos cambian todo el tiempo.", F),
], "Las p4 y p5 dicen que la misión del directorio es construir y manipular nombres amigables, que cada objeto tiene un nombre único y se accede con un nombre distintivo como índice, y que aísla a los usuarios de los cambios de la red. La p5 también dice que sí puede implementarse sobre una base de datos de uso general, y que las consultas (lecturas) son muy superiores a las actualizaciones, no al revés.")
q(2, "BD vs directorio", "verdaderas", "las diferencias entre una base de datos de propósito general y un directorio", [
    ("El directorio concentra la optimización en búsquedas y lecturas, aunque penalice las actualizaciones.", V),
    ("El directorio usa fragmentación horizontal: los datos de una unidad organizativa en un servidor de esa unidad.", V),
    ("En el directorio se acepta una inconsistencia temporal entre réplicas.", V),
    ("El directorio usa fragmentación vertical: una tabla en un servidor y otra en otro.", F),
    ("La base de datos general exige cumplir el estándar más estrictamente que el directorio.", F),
], "Según las p9 a p14: el directorio optimiza lecturas aunque penalice escrituras; distribuye con fragmentación horizontal (datos de una unidad organizativa en su propio servidor) mientras que la base general usa la vertical (una tabla por servidor), así que esa opción invierte los términos; acepta inconsistencias temporales entre réplicas; y es el directorio, accedido por muchas aplicaciones, el que necesita cumplir estrictamente el estándar.")
q(2, "BD vs directorio", "falsas", "la comparación entre base de datos de propósito general y directorio", [
    ("Se espera que un servidor de base de datos haga cientos de transacciones por segundo.", V),
    ("Se espera que un directorio responda del orden de miles de consultas por segundo.", V),
    ("La base de datos general replica en muchos servidores aceptando inconsistencias temporales.", F),
    ("El directorio no permite modificar su esquema; la base de datos general sí.", F),
    ("Cumplir el estándar permite al administrador cambiar de proveedor sin cambiar los clientes.", V),
], "Las p13 y p14 dan cientos de transacciones por segundo para la base general y miles de consultas para el directorio, y explican que cumplir el estándar permite cambiar de proveedor sin cambiar el software de los clientes. Es falso que la base general replique en muchos servidores con inconsistencia: replica en pocos y de forma sincronizada. Es falso lo de la extensibilidad: el que puede modificar su esquema es el directorio.")
q(2, "BD vs directorio", "verdaderas", "la replicación en un directorio", [
    ("Aumenta la fiabilidad: ante una catástrofe se usa el servidor replicado.", V),
    ("Mejora el rendimiento al ubicar réplicas en redes cercanas a los usuarios.", V),
    ("Exige que todas las copias estén siempre sincronizadas, como en una base general.", F),
    ("Se vuelve crítica cuando varias aplicaciones usan el directorio para autenticación y control de accesos.", V),
], "La p12 dice que en los directorios es aceptable una inconsistencia temporal, con un protocolo de replicación menos restrictivo, y que la replicación aumenta la fiabilidad (servidor replicado ante catástrofe) y el rendimiento (réplicas cerca de los usuarios). La fiabilidad se vuelve crítica cuando varias aplicaciones usan el directorio para autenticación y control de accesos. La exigencia de copias siempre sincronizadas corresponde a la base general.")
q(3, "Integración", "verdaderas", "la integración del directorio con otros servicios", [
    ("Puede actuar como servidor de autenticación, con servicio de contraseña única.", V),
    ("Puede ser repositorio de información que varios servidores deben compartir.", V),
    ("Pone a disposición un protocolo estándar para gestionar su información.", V),
    ("Reemplaza a DNS como sistema de resolución de nombres de hosts dentro del dominio.", F),
    ("Sólo puede integrarse con aplicaciones del mismo fabricante.", F),
], "La p15 enumera que el directorio puede ser servidor de autenticación (contraseña única), repositorio de información compartida entre servidores (configuración, control de accesos), protocolo estándar para gestionar la información e índice de la documentación del servidor web. No reemplaza a DNS: DNS sigue resolviendo nombres y además ubica a los DC (M4). Y por cumplir el estándar se integra con cualquier fabricante.")

# Instalación DC, Core, IFM, actualización (6)
q(14, "Instalar un DC", "verdaderas", "la instalación de un controlador de dominio con Server Manager", [
    ("Se agrega el rol al servidor local, a uno remoto o a un grupo de servidores.", V),
    ("Después se configura el rol con el link para promover el servidor a controlador de dominio.", V),
    ("El asistente pide el nombre NetBIOS, la configuración DNS, el Catálogo Global y la clave de restauración.", V),
    ("Instalar el rol ya convierte al servidor en controlador de dominio, sin otro paso.", F),
], "La p26 describe tres pasos: agregar el rol con Server Manager (local, remoto o a un grupo), configurarlo con el link “Promote this server to Domain Controler” y completar el asistente con nombre NetBIOS, DNS, Catálogo Global y clave del modo restauración. Instalar el rol sólo deja los binarios: hace falta la promoción, que es la diferencia que pide explicar el TP2.")
q(15, "DC en Server Core", "verdaderas", "la instalación de un DC en Server Core", [
    ("Los binarios pueden instalarse con Install-Windowsfeature –name AD-Domain-Services.", V),
    ("La promoción puede hacerse con Install-ADDSDomainController y los argumentos requeridos.", V),
    ("Puede usarse un archivo de respuestas con dcpromo /unattend.", V),
    ("En Server Core sólo puede promoverse con el asistente gráfico local.", F),
    ("Los binarios se instalan con Install-ADDSDomainController y la promoción con Install-Windowsfeature.", F),
], "La p27 indica que los binarios se instalan desde el Server Manager de una instalación completa o con Install-Windowsfeature –name AD-Domain-Services, y que la promoción se completa con el asistente lanzado desde el Server Manager, con Install-ADDSDomainController o con dcpromo /unattend y un archivo de respuestas. Es falso que sólo haya asistente local. La última invierte los dos comandos: Install-Windowsfeature instala los binarios y el otro promueve.")
q(16, "IFM", "verdaderas", "la instalación diferida de un controlador de dominio (IFM)", [
    ("Se usa cuando la red no asegura una replicación limpia, como en enlaces WAN.", V),
    ("En el DC con la base completa se genera una “foto” con Ntdsutil.", V),
    ("En el nuevo servidor se elige la opción Install from Media e indica el camino de la foto.", V),
    ("La foto se genera en el servidor nuevo a promover y después se copia al DC que ya existe.", F),
    ("Se usa para actualizar un DC de Windows Server 2008 a 2012.", F),
], "Las p28–29 dicen que IFM se usa cuando la red no asegura una replicación limpia (congestión, anchos de banda escasos, enlaces WAN). La foto se genera en el DC que tiene la base completa con Ntdsutil, Activate instance ntds, Ifm y Create sysvol full c:\\ifm, y en el servidor a promover se elige IFM en el asistente. El sentido inverso es falso, y IFM no es un método de actualización de versión.")
q(16, "IFM", "falsas", "los pasos de IFM con Ntdsutil", [
    ("La secuencia es Ntdsutil, Activate instance ntds, Ifm y Create sysvol full c:\\ifm.", V),
    ("Los comandos se ejecutan en el DC que tiene la base de datos de AD DS completa.", V),
    ("Los comandos se ejecutan en el servidor nuevo, antes de instalar el rol.", F),
    ("En el servidor nuevo primero se instala el rol y después, al configurarlo, se elige IFM.", V),
    ("Con IFM el servidor nuevo no necesita instalar el rol de controlador de dominio.", F),
], "La p28 indica que Ntdsutil, Activate instance ntds, Ifm y Create sysvol full c:\\ifm se ejecutan en el DC con la base completa, para guardar la foto. La p29 dice que en el servidor a promover se instala el rol con Server Manager y, una vez instalados los binarios, se configura eligiendo IFM. Es falso que los comandos se ejecuten en el servidor nuevo, y es falso que IFM evite instalar el rol.")
q(17, "Actualización", "verdaderas", "la actualización de controladores de dominio a Windows Server 2012", [
    ("Se puede actualizar desde Windows Server 2003 o Windows Server 2008.", V),
    ("Actualizar sobre un servidor existente vale para 2008 y 2008 R2, y conserva aplicativos y dll.", V),
    ("Si se introduce un servidor 2012 nuevo, hay que transferirle los FSMO de los servidores viejos.", V),
    ("Un servidor con 2003 puede actualizarse sobre sí mismo directamente a 2012.", F),
    ("Al terminar conviene dejar los DC viejos activos como respaldo de los FSMO.", F),
], "La p30 permite actualizar desde 2003 o 2008 por dos caminos: sobre un servidor existente 2008 o 2008 R2 (conserva aplicativos y dll) o introduciendo un servidor 2012 nuevo y promoviéndolo, único camino válido para dominios con 2003. En todos los casos se dan de baja los DC 2003 y 2008 y se transfieren los FSMO al servidor nuevo, así que dejarlos activos como respaldo de los FSMO es falso.")
q(17, "Actualización", "falsas", "las actualizaciones directas de Windows Server (tabla p31)", [
    ("Windows Server 2012 R2 puede actualizarse directamente a 2016 o 2019.", V),
    ("Windows Server 2008 puede actualizarse directamente a 2016.", F),
    ("Windows Server 2016 puede actualizarse directamente a 2019 o 2022.", V),
    ("Windows Server 2019 puede actualizarse directamente a 2022.", V),
    ("Windows Server 2008 R2 puede actualizarse directamente a 2019.", F),
], "La tabla de la p31 permite saltar a lo sumo dos versiones: 2008 a 2008 R2 o 2012; 2008 R2 a 2012 o 2012 R2; 2012 a 2012 R2 o 2016; 2012 R2 a 2016 o 2019; 2016 a 2019 o 2022; 2019 a 2022. Por eso son falsas la actualización directa de 2008 a 2016 y la de 2008 R2 a 2019: en la tabla esas celdas tienen un guion.")

# extra para 40
q(13, "Maestros de operaciones", "verdaderas", "las funciones de los maestros de operaciones (agregado)", [
    ("El Schema Master es el único DC que puede modificar el schema.", V),
    ("El Domain Naming Master controla el alta y la baja de dominios en el bosque.", V),
    ("El RID Master entrega bloques de identificadores para formar el SID de los objetos nuevos.", V),
    ("El PDC Emulator controla el alta y la baja de dominios en el bosque.", F),
    ("El Infrastructure Master es el único DC que puede modificar el schema.", F),
], "Estas funciones son agregado (el material sólo nombra los roles), pero el modelo de parcial las pide. El Schema Master modifica el schema; el Domain Naming Master controla el alta y baja de dominios; el RID Master entrega bloques de RID para los SID; el PDC Emulator prioriza cambios de contraseña y es fuente de hora; el Infrastructure Master actualiza referencias a objetos de otros dominios. Las dos falsas intercambian funciones entre roles.")
q(9, "Estructura física", "falsas", "la estructura física y el enlace WAN", [
    ("El diagrama muestra grupos de DC bien conectados unidos por un enlace WAN.", V),
    ("Un mismo dominio puede tener controladores en distintas ubicaciones físicas.", V),
    ("Cambiar la ubicación de un DC obliga a crear un dominio nuevo.", F),
    ("La estructura física no incluye el almacén de datos, sólo los servidores.", F),
], "La p17 dibuja grupos de controladores de dominio conectados entre sí y unidos a otros por un enlace WAN, y lista el almacén de datos como primer componente físico, así que es falso que no lo incluya. Lógica y física son independientes: un dominio puede tener DC en varias ubicaciones, y mover un DC no obliga a crear un dominio.")

# ------------------------- DESARROLLO -------------------------
dev = [
    {"id": "m2-d01", "seccion": "m2-s4", "real": "MOD 1a–b · R24 D4a",
     "pregunta": "Defina la estructura lógica de Active Directory y cuáles son sus componentes. Defina la estructura física y cuáles son sus componentes.",
     "modelo": P("<b>Estructura lógica:</b> es la organización de los objetos para administrarlos, independiente de dónde estén los servidores. Componentes: <b>bosque</b> (uno o más árboles; límite de seguridad y de replicación del schema, la configuración y el Catálogo Global; todos sus dominios confían entre sí), <b>árbol de dominio</b> (uno o más dominios), <b>dominio</b> (contexto donde se crean las cuentas de usuarios, computadoras y grupos; límite de replicación; centro administrativo), <b>unidad organizacional</b> (contenedor que agrupa objetos dentro del dominio, para delegar permisos y aplicar GPO), <b>objetos</b> y <b>schema</b> (define tipos de objetos y atributos).")
             + P("<b>Estructura física:</b> es dónde están los servidores y cómo se conectan. Componentes: <b>almacén de datos</b> (ntds.dit), <b>controladores de dominio</b> (hospedan ntds.dit y SYSVOL, autentican con KDC/Kerberos, mínimo 2 por dominio), <b>servidor de Catálogo Global</b> y <b>RODC</b>; los grupos de DC se unen por <b>enlaces WAN</b>.")
             + P("<b>Ejemplo:</b> el dominio <code>noa.com</code> (lógico) tiene dos DC en Tucumán y uno en Salta (físico), unidos por un enlace WAN.")},
    {"id": "m2-d02", "seccion": "m2-s13", "real": "MOD 1c · R24-T2 D2c",
     "pregunta": "Maestros de operaciones: ¿cuáles son y qué función cumplen? ¿Qué funciones cumplen el “Domain Name Master” y el “PDC Emulator”?",
     "modelo": P("Son roles únicos que se asignan a un solo controlador de dominio dentro de su ámbito, para operaciones que no pueden hacer dos DC a la vez.")
             + UL("<b>Por bosque</b> (uno en todo el bosque): <b>Schema master</b>, único DC que puede modificar el schema; <b>Domain naming master</b>, controla el alta y la baja de dominios en el bosque.",
                  "<b>Por dominio</b> (uno en cada dominio): <b>PDC emulator</b>, recibe con prioridad los cambios de contraseña, es la fuente de hora del dominio y emula al PDC para clientes antiguos; <b>RID master</b>, entrega bloques de RID para formar los SID; <b>Infrastructure master</b>, mantiene actualizadas las referencias a objetos de otros dominios.")
             + P("<b>Ejemplo:</b> un bosque con dos árboles de dos dominios cada uno tiene 1 Schema, 1 Domain naming, 4 PDC, 4 RID y 4 Infrastructure: 14 roles. No hay roles por árbol.")
             + P('<span class="small muted">Las funciones de cada rol son agregado: el material sólo nombra los roles.</span>')},
    {"id": "m2-d03", "seccion": "m2-s6", "real": "R24-T1 D2",
     "pregunta": "a) ¿Qué es una OU y qué objetos puede contener? b) ¿Qué es un dominio y qué objetos puede contener? c) ¿Puede una OU pertenecer a más de un dominio? Explicar. d) Dé un ejemplo concreto de cuándo utilizar una OU y cuándo un dominio.",
     "modelo": P("<b>a)</b> La OU es un contenedor que sirve para agrupar objetos dentro del dominio; se crea para delegar permisos administrativos y aplicar políticas de grupo. Puede contener usuarios, grupos, computadoras, impresoras y otras OU.")
             + P("<b>b)</b> El dominio es el contexto dentro del cual se crean las cuentas de computadoras, usuarios y grupos. Es límite de replicación y centro administrativo; cualquier DC del dominio autentica a sus cuentas. Contiene OU y todos los objetos.")
             + P("<b>c)</b> No: la OU es un contenedor <i>dentro</i> de un dominio y se replica con la partición de ese dominio, que es el límite de replicación.")
             + P("<b>d)</b> OU: dentro de <code>noa.com</code>, la OU Ventas, para que el jefe de Ventas resetee contraseñas sólo de su gente y se le aplique una GPO propia. Dominio: una región que debe replicar y administrarse por separado, como <code>europa.empresa.com</code> en el caso multisede.")},
    {"id": "m2-d04", "seccion": "m2-s2", "real": "MOD 4c",
     "pregunta": "Explique la diferencia entre una Base de Datos de propósito general y una Base de Datos de servicios de directorio.",
     "modelo": UL("<b>Lecturas/escrituras:</b> el directorio tiene muchas más lecturas que escrituras y optimiza búsquedas aunque penalice actualizaciones; la base general optimiza ambas.",
                  "<b>Extensibilidad:</b> el schema del directorio se puede modificar según la organización; en la base general no suele poder hacerse.",
                  "<b>Distribución:</b> el directorio fragmenta horizontalmente (los datos de una unidad organizativa en su servidor); la base general verticalmente (una tabla por servidor).",
                  "<b>Replicación:</b> el directorio acepta inconsistencia temporal y replica en muchos servidores; la base general replica en pocos y sincronizados.",
                  "<b>Rendimiento:</b> miles de consultas por segundo vs cientos de transacciones.",
                  "<b>Estándares:</b> el directorio debe cumplirlos estrictamente porque lo usan muchas aplicaciones; la base general usa variantes de SQL.")
             + P("<b>Ejemplo:</b> el nombre de una impresora cambia una vez al año, pero se busca cientos de veces por día.")},
    {"id": "m2-d05", "seccion": "m2-s16", "real": "MOD 4a–b",
     "pregunta": "a) Pasos para agregar un Domain Controller a un dominio existente, en un sitio con conectividad limitada. b) Métodos para actualizar a Windows Server 2012 desde Windows 2008, 2003 y 2000.",
     "modelo": P("<b>a) Instalación diferida (IFM).</b> Se usa cuando la red no asegura una replicación limpia (enlaces WAN). 1) En el DC con la base completa se genera la foto: <code>Ntdsutil</code> → <code>Activate instance ntds</code> → <code>Ifm</code> → <code>Create sysvol full c:\\ifm</code>. 2) Se lleva el archivo al servidor nuevo. 3) En el servidor nuevo se instala el rol con Server Manager, se configura y en el asistente se elige <b>Install from Media</b>, indicando el camino de la foto.")
             + P("<b>b)</b> Desde 2003 o 2008, dos opciones: actualizar sobre un servidor existente 2008/2008 R2 (dominios con 2008; conserva aplicativos y dll), o introducir un servidor 2012 nuevo y promoverlo a DC (dominios con 2003 y 2008). Siempre se dan de baja los DC viejos y se transfieren los FSMO al nuevo. Desde 2000 el material no dice nada; agregado: 2012 no admite DC con 2000, así que primero hay que pasar a 2003 o 2008.")},
    {"id": "m2-d06", "seccion": "m2-s18", "real": "R24-T1 y R24-T2 D4 (40 p)",
     "pregunta": "Empresa multinacional con casa central en Nueva York y oficinas en México, Bruselas y Tokio. Cada región con su dominio propio; minimizar tráfico WAN; tolerancia a fallas en cada ciudad; inicio de sesión eficiente; perfiles para Consultores, Gerentes e Ingenieros de Campo en cada ciudad, y Gerentes, Administrativos y Supervisores de Región en la central. a) Diseñe el esquema completo de AD (física y lógica). b) Cantidad y ubicación de DC. c) Roles de los maestros de operaciones.",
     "modelo": P("<b>a) Lógica:</b> un bosque; dominio raíz <code>empresa.com</code> en Nueva York y un dominio por región: <code>latam.empresa.com</code>, <code>europa.empresa.com</code>, <code>asia.empresa.com</code> (un árbol de 4 dominios, todos confían entre sí). En cada dominio, OU por perfil (Consultores, Gerentes, Ingenieros de Campo; en la central Gerentes, Administrativos, Supervisores de Región) para delegar y aplicar GPO. <b>Física:</b> cada ciudad es un sitio unido por enlaces WAN.")
             + P("<b>b)</b> Dos DC por dominio en su ciudad (tolerancia a fallas): 8 DC. La replicación de cada dominio queda en su región porque el dominio es límite de replicación (menos tráfico WAN). Un Catálogo Global en cada ciudad para que el inicio de sesión no cruce el WAN.")
             + P("<b>c)</b> Schema master y Domain naming master en un DC de Nueva York (roles del bosque). PDC emulator, RID master e Infrastructure master en un DC de cada dominio, en su ciudad. Total 2 + 3 × 4 = 14 roles.")},
]

unit = {
    "id": 2, "titulo": "Descripción de Active Directory Domain Services", "corto": "AD DS",
    "fuente": "aaso_mod_2_2026.pdf (32 diapositivas)", "peso": 3,
    "intro": intro, "secciones": S, "conexiones": conexiones, "fidelidad": fidelidad,
    "auditoria": auditoria, "glosario": glosario, "quiz": Q, "desarrollo": dev,
}
out = os.path.join(os.path.dirname(__file__), "..", "data", "m2.js")
with open(out, "w", encoding="utf-8") as f:
    f.write("ASO.addUnit(" + json.dumps(unit, ensure_ascii=False, indent=1) + ");\n")
print("ok", len(Q), "preguntas,", len(S), "secciones")
