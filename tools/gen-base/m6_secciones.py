#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Secciones, intro, conexiones, glosario, auditoría y desarrollo del M6."""

AG = lambda t: f'<div class="agregado"><b>Agregado</b><p>{t}</p></div>'
DEF = lambda term, txt, src: f'<div class="def"><b>{term}</b><p>{txt}</p><span class="src">{src}</span></div>'
TR = lambda t: f'<div class="trampa"><b>Así lo tomaría la cátedra</b><p>{t}</p></div>'
EJ = lambda t: f'<div class="ej"><b>Ejemplo</b><p>{t}</p></div>'

def tabla(head, rows):
    h = "".join(f"<th>{c}</th>" for c in head)
    b = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows)
    return f'<div class="tbl"><table><thead><tr>{h}</tr></thead><tbody>{b}</tbody></table></div>'

INTRO = (
    "<p>Una red con cientos de equipos no se puede configurar puesto por puesto: hace falta definir una vez qué puede y qué no puede hacer "
    "cada usuario y cada computadora, y que eso se aplique solo. Eso resuelven las <b>Directivas de Grupo (GPO)</b>. La segunda mitad de la unidad, "
    "la <b>segurización (hardening)</b>, usa en buena parte esas mismas GPO para reducir los riesgos del servidor: modelo de defensa en capas, "
    "mejores prácticas, plantillas de seguridad, política de cuentas, UAC, auditoría, SRP y Windows Firewall.</p>"
    "<p>En los 5 exámenes analizados <b>M6 no apareció nunca</b>, pero este parcial toma todo. Lo central de GPO está marcado ⭐⭐: definición, "
    "componentes, GPC/GPT, enlaces y a qué contenedores <b>no</b> se enlazan, orden de aplicación y de procesamiento, GPO por defecto, filtrado de "
    "seguridad, preferencias, Starter GPO y almacén central. Si lo toman, lo esperable es el estilo de siempre: afirmaciones de la diapositiva con "
    "una palabra cambiada (\"si se borra un enlace <i>se borra</i> la GPO\", \"cada <i>8</i> horas\", \"se puede enlazar al contenedor Users\").</p>"
)

S = []

S.append(dict(id="m6-s1", titulo="Directivas de Grupo: definición y tipos", estrellas=2, pags="p2–3", html=
    "<p>Hace falta una sola herramienta central que fije el comportamiento del entorno de usuarios y equipos, en lugar de configurar cada máquina a mano.</p>"
    "<h4>Objetivos de la unidad (p2)</h4>"
    "<ul><li><b>Implementación de GPO:</b> crear y administrar GPO · entender el procesamiento de las GPO · implementar un almacenamiento centralizado para las plantillas administrativas.</li>"
    "<li><b>Segurización de Servidores:</b> identificar los riesgos de seguridad de un servidor y los costos asociados a estos · aplicar un modelo de defensa para incrementar la seguridad · describir las mejores prácticas para mejorar la seguridad.</li></ul>"
    + DEF("Directiva de Grupo (GPO)",
          "Una Directiva de Grupo es un conjunto de Reglas que controlan el comportamiento del entorno de una cuenta de usuario y de una cuenta de computadora, "
          "proporcionando una poderosa herramienta de gestión centralizada para controlar lo que un usuario y su computadora pueden hacer o no hacer en un entorno de red. "
          "Una Directiva de Grupo está compuesta por configuraciones de objetos individuales (1), que se agrupan para formar una Directiva de Grupo (2).", "M6 p3")
    + "<p>Los números (1) y (2) de la definición son los dos componentes que desarrolla la sección siguiente: (1) el <b>Group Policy Setting</b> y (2) la <b>Group Policy</b>.</p>"
    "<h4>Tipos de Directiva de Grupos (p3)</h4>"
    + tabla(["Tipo", "Qué es (según la unidad)"], [
        ["<b>GPO Local</b>", "La que vive en el propio equipo (en Vista/2008 en adelante puede haber <b>múltiples GPO locales</b>, p6). No admite Preferencias (p9)."],
        ["<b>GPO de Dominio</b>", "Se guarda en el dominio en dos partes, GPC en AD y GPT en SYSVOL (p7), y se aplica enlazándola a sitios, dominios u OU (p15)."]])
    + "<p>Fijate en las dos palabras de la definición que se pueden mutar: controla <b>usuario y computadora</b> (las dos, no una sola) y es una gestión <b>centralizada</b>.</p>"
    + TR("Una afirmación que diga que la GPO \"controla el entorno de las cuentas de usuario, pero no el de las cuentas de computadora\" es falsa: la definición nombra las dos. "
         "También es falsa cualquier versión que la describa como configuración distribuida o local de cada equipo.")
))

S.append(dict(id="m6-s2", titulo="Componentes de una GPO: setting y policy", estrellas=2, pags="p4–5", html=
    "<p>Para poder administrar miles de ajustes hay que distinguir el ajuste individual del paquete que los agrupa y que es lo que se aplica.</p>"
    + DEF("1. Group Policy Setting", "Define el cambio de configuración específica que se hará en el usuario o la computadora.", "M6 p4")
    + DEF("2. Group Policy", "Son un conjunto de group policy setting, que puede aplicarse a u[n] usuario o computadora.", "M6 p5")
    + "<h4>Lo que muestran las capturas</h4>"
    "<ul><li><b>p4 — Local Group Policy Editor:</b> árbol <code>Local Computer Policy</code> → <code>Computer Configuration</code> → <code>Software Settings</code>, <code>Windows Settings</code>, "
    "<code>Administrative Templates</code> (Control Panel, Network, Printers, System, Windows Components…). Abierto el setting <i>\"Do not synchronize user Windows settings\"</i> (carpeta Setting Sync), "
    "con sus tres estados: <b>Not Configured / Enabled / Disabled</b>. Eso es <i>un</i> setting: un único cambio de configuración.</li>"
    "<li><b>p5 — Group Policy Management Editor:</b> la GPO completa, con <code>Computer Configuration</code> y <code>User Configuration</code>, cada una con <code>Policies</code> y <code>Preferences</code>. "
    "Dentro de <code>User Configuration\\Policies</code>: <code>Software Settings</code>, <code>Windows Settings</code> (Scripts (Logon/Logoff), Security Settings, Folder Redirection, Policy-based QoS) y <code>Administrative Templates</code>.</li></ul>"
    + tabla(["", "Group Policy Setting", "Group Policy"], [
        ["Qué es", "Un cambio de configuración específico", "Un conjunto de settings"],
        ["A quién", "Usuario o computadora", "Puede aplicarse a usuario o computadora"],
        ["Ejemplo de la unidad", "\"Do not synchronize user Windows settings\" (p4)", "La GPO con sus ramas Computer/User Configuration (p5)"]])
    + "<p>Las dos ramas de la GPO (Computer Configuration y User Configuration) son las que después se aplican en momentos distintos: la de equipo en el arranque y la de usuario en el login (p16).</p>"
    + AG("La diapositiva p5 dice \"a u usuario\": es un error de tipeo por \"a un usuario\".")
))

S.append(dict(id="m6-s3", titulo="Múltiples GPO locales", estrellas=1, pags="p6", html=
    "<p>En un equipo compartido (o fuera de dominio) a veces el administrador necesita restricciones distintas de las de un usuario común, y con una sola GPO local no alcanza.</p>"
    "<ul><li>Las múltiples GPO locales están disponibles <b>a partir de Windows Vista y Windows Server 2008</b>.</li>"
    "<li>Conservan la política para la <b>\"configuración de la computadora\"</b> para <b>todos</b> los usuarios que se logean en ella.</li>"
    "<li>Tienen distintas capas para la <b>\"configuración de usuario\"</b>, que se aplican a <b>usuarios individuales y no a grupos</b>.</li>"
    "<li>Las <b>tres</b> capas de \"configuración de usuarios\" son: <b>Administradores</b>, <b>No administradores</b> y <b>Usuario específico</b>.</li></ul>"
    + tabla(["Parte de la GPO local", "¿Una o varias?", "A quién"], [
        ["Configuración de la computadora", "Una sola, común", "Todos los usuarios que inician sesión en el equipo"],
        ["Configuración de usuario", "Tres capas", "Administradores / No administradores / Usuario específico (individuos, no grupos)"]])
    + TR("Las mutaciones obvias: cambiar la cantidad de capas (\"cuatro capas: …, Invitados, …\"), decir que las capas se aplican \"a grupos y no a usuarios individuales\" (es al revés) o correr la versión (\"a partir de Windows Server 2012\").")
))

S.append(dict(id="m6-s4", titulo="GPO de dominio: GPC y GPT", estrellas=2, pags="p7", html=
    "<p>Una GPO de dominio tiene que estar disponible en todos los controladores de dominio y los clientes tienen que poder saber si cambió. Por eso se guarda en dos lugares con funciones distintas.</p>"
    "<ul><li>Contiene el conjunto de group policy settings.</li><li>Almacena el contenido en <b>2 ubicaciones</b>:</li></ul>"
    + tabla(["Parte", "Dónde se almacena", "Qué hace"], [
        ["<b>Group Policy Container (GPC)</b>", "En la <b>base de datos de Active Directory</b>", "Provee <b>información de versiones</b> que son consultadas por los clientes"],
        ["<b>Group Policy Template (GPT)</b>", "En la <b>carpeta compartida SYSVOL</b>, en los controladores de dominio", "Entrega a los clientes <b>todos los group policy settings</b>"]])
    + "<p>Regla para no cruzarlos: <b>C</b>ontainer = va en el <b>directorio</b> (AD) y dice <i>qué versión</i> hay; <b>T</b>emplate = son los <b>archivos</b> (SYSVOL) con <i>el contenido</i>. "
    "Esto encaja con M2 p22: los controladores de dominio \"hospedan la base de datos de Active Directory (ntds.dit) y el SYSVOL\".</p>"
    + TR("La mutación más probable es intercambiar ubicación o función: \"el GPT se almacena en la base de datos de AD\", \"el GPC se guarda en SYSVOL\", \"el GPC entrega los settings\", "
         "\"el GPT provee la información de versiones\". Todas falsas. Otra: inventar que el GPT está en el SYSVOL de un único DC; la diapositiva dice \"en los controladores de dominio\".")
))

S.append(dict(id="m6-s5", titulo="Tipos de GPO de dominio (esquema por niveles)", estrellas=2, pags="p8", html=
    "<p>Hace falta ver en qué niveles de la infraestructura se pueden colgar GPO, porque de eso dependen a quién alcanzan y en qué orden se aplican.</p>"
    "<h4>Transcripción del esquema (p8, sólo imagen)</h4>"
    "<p>Un diagrama vertical unido por una línea descendente, con cada nivel asociado por línea punteada a su(s) GPO:</p>"
    "<ol><li><b>\"Grupo Local\"</b> (ícono de usuarios con un globo) — <b>GPO1</b></li>"
    "<li><b>Site</b> — <b>GPO2</b></li>"
    "<li><b>Dominio</b> (triángulo) — <b>GPO3</b> y <b>GPO4</b></li>"
    "<li><b>OU</b> — <b>GPO5</b>; debajo cuelgan dos <b>OU</b> hijas (sin GPO dibujada)</li></ol>"
    "<p>Lo que se lee del esquema: una GPO puede asociarse a un <b>sitio</b>, a un <b>dominio</b> o a una <b>OU</b>; un mismo nivel puede tener <b>más de una GPO</b> (el dominio tiene dos); "
    "y las OU pueden contener otras OU. El mismo dibujo, con flechas, es el de \"Orden de Procesamiento\" (p17).</p>"
    + AG("El rótulo \"Grupo Local\" del primer nivel corresponde a la <b>GPO local</b> del equipo: en el diagrama equivalente de p17 ese mismo nivel se llama \"Local Group Policy Object\". "
         "No tiene relación con los grupos de ámbito local de dominio de M3.")
    + TR("Una afirmación del tipo \"cada contenedor admite una sola GPO\" es falsa: el propio esquema muestra GPO3 y GPO4 en el dominio. "
         "También es falsa la que ponga al sitio por debajo del dominio.")
))

S.append(dict(id="m6-s6", titulo="Preferencias en GPO", estrellas=2, pags="p9–10", html=
    "<p>Las configuraciones estándar de una GPO no cubren todo (por ejemplo, mapear una impresora o una unidad). Las Preferencias amplían lo configurable, a cambio de no ser forzadas.</p>"
    "<h4>La configuración de Preferencias dentro de una GPO permite (p9)</h4>"
    "<ul><li>Configurar, desplegar y administrar configuraciones de computadoras y usuarios clientes, <b>que no están disponibles en las configuraciones estándar</b> de una GPO.</li></ul>"
    "<h4>Las Preferencias se aplican</h4>"
    "<ul><li><b>Por única vez, o en intervalos de refresco configurables.</b></li><li>Están destinadas a <b>computadoras o a usuarios</b>.</li></ul>"
    "<h4>Características</h4>"
    "<ul><li>Aumentan el rango de opciones configurables para la GPO.</li>"
    "<li>Se aplican en los clientes, pero <b>estos la pueden revertir (not enforced)</b>.</li>"
    "<li>Las configuraciones <b>no son removidas</b> de los clientes cuando la GPO ya no se aplica más.</li>"
    "<li><b>No pueden ser usadas en GPO locales.</b></li></ul>"
    "<h4>Transcripción de la captura (p10, sólo imagen)</h4>"
    "<p>\"Editor de administración de directivas de grupo\", GPO <i>\"Directiva GPP-U-Mapear Impres[oras]\"</i>. Árbol: <code>Configuración del equipo</code> → Directivas / Preferencias; "
    "<code>Configuración de usuario</code> → Directivas / <b>Preferencias</b> → Configuración de Wi[ndows] y Configuración del Pa[nel de control], que contiene: Orígenes de dato[s], Dispositivos, "
    "Opciones de carp[eta], Configuración de…, Usuarios y grupo[s locales], Opciones de red, Opciones de ene[rgía], <b>Impresoras</b>, Configuración re[gional], Tareas programa[das], Menú Inicio. "
    "En <b>Impresoras</b> hay una entrada: Nombre <i>Impresora IT</i>, Orden <i>1</i>, Acción <i>Actualizar</i>, Ruta de acceso <code>\\\\DC02\\Impresora IT</code>, Predeterminado <i>Sí</i>.</p>"
    + tabla(["", "Configuración estándar (Directivas)", "Preferencias"], [
        ["Rango de opciones", "Las estándar de la GPO", "Amplían el rango (lo que no está en las estándar)"],
        ["¿El cliente puede revertirla?", "—", "Sí (not enforced)"],
        ["Cuando la GPO deja de aplicarse", "—", "La configuración <b>queda</b> en el cliente"],
        ["Frecuencia", "Según la actualización de GPO (p16)", "Por única vez o en intervalos de refresco configurables"],
        ["¿En GPO local?", "Sí", "<b>No</b>"]])
    + AG("La unidad describe sólo las Preferencias. La comparación con las Directivas en las filas marcadas \"—\" no está en el material, por eso quedó vacía. "
         "Los nombres completos entre corchetes de la captura p10 están cortados en la imagen y los completé leyendo el resto de la palabra.")
    + TR("Las cuatro características se prestan a la inversión de polaridad: \"los clientes no pueden revertirlas\", \"se remueven cuando la GPO deja de aplicarse\", "
         "\"pueden usarse en GPO locales\", \"sólo se aplican por única vez\". Las cuatro son falsas.")
))

S.append(dict(id="m6-s7", titulo="Starter GPO (plantillas para crear GPO)", estrellas=2, pags="p11–12", html=
    "<p>Si varias GPO arrancan con la misma base de ajustes, conviene armar esa base una vez y reutilizarla, incluso en otro dominio.</p>"
    + DEF("Plantilla de Inicio (Starter GPO)", "Permite configurar distintos opciones dentro de la plantilla, la cual puede luego ser usada como base, para una nueva GPO.", "M6 p11")
    + "<ul><li>Las plantillas pueden ser <b>exportadas a archivos .CAB</b>.</li>"
    "<li>Las plantillas pueden ser <b>importadas de otros dominios</b> del Active Directory.</li>"
    "<li>Para importar o exportar: ir al <b>contenedor Starter GPO</b> y a la derecha elegir <b>\"Load Cabinet\"</b> o <b>\"Save Cabinet\"</b>.</li></ul>"
    "<h4>Transcripción de la captura (p12, sólo imagen)</h4>"
    "<p>Consola <b>Group Policy Management</b>: <code>Forest: PRLAB.com</code> → <code>Domains</code> → <code>PRLAB.com</code>, con Default Domain Policy, BranchOffices, Domain Controllers, "
    "Group Policy Objects, WMI Filters y <b>Starter GPOs</b>; más abajo Sites, Group Policy Modeling y Group Policy Results. Panel \"Starter GPOs in PRLAB.com\" (pestañas Contents y Delegation), "
    "todas de tipo <i>System</i>: Group Policy Remote Update Firewall Ports, Group Policy Reporting Firewall Ports, Windows Vista EC Computer / EC User / SSLF Computer / SSLF User, "
    "Windows XP SP2 EC Computer / EC User / SSLF Computer / SSLF User. Abajo, los botones <b>Load Cabinet...</b> y <b>Save as Cabinet...</b>.</p>"
    "<h4>Cómo se usa en el TP6</h4>"
    "<p>En la GPMC: Domains → NOAXX.com → Starter GPO, crear la starter GPO \"Internet Explorer Restrictions\", editarla, y después <b>\"New GPO from starter GPO\"</b>. "
    "La GPO nueva <b>no queda aplicada sola</b>: el paso siguiente es enlazarla al dominio con \"Link an existing GPO\".</p>"
    + AG("La diapositiva p11 dice \"Save Cabinet\" y el botón de la captura p12 dice \"Save as Cabinet...\": es la misma acción. Para el examen, cualquiera de las dos es la de la cátedra.")
    + TR("Mezcla de atributos: \"se exportan como archivos .ADMX\" (eso es del almacén central) o \"sólo pueden usarse en el dominio en que se crearon\" (la diapositiva dice que se importan de otros dominios). Las dos son falsas.")
))

S.append(dict(id="m6-s8", titulo="Delegar la administración de las GPO", estrellas=1, pags="p13–14", html=
    "<p>En una empresa grande un solo administrador no puede crear, editar y enlazar todas las GPO; la delegación le permite repartir esa carga.</p>"
    "<p>\"La delegación de tareas le permite al administrador dividir la carga de trabajo a lo largo de la empresa.\" Las tareas que pueden delegarse son <b>seis</b>:</p>"
    "<ol><li>Creación de GPO.</li><li>Edición de GPO.</li><li>Administración de enlaces de GPO a <b>sitios, dominios y unidades organizacionales</b>.</li>"
    "<li>Análisis del modelado de GPO para <b>dominios y unidades organizacionales</b>.</li>"
    "<li>Lectura de datos del resultado de aplicación de las políticas en <b>un dominio o en una unidad organizacional</b>.</li>"
    "<li>Creación de <b>filtros WMI</b> sobre un dominio.</li></ol>"
    "<h4>Transcripción de la captura (p14, sólo imagen)</h4>"
    "<p>Consola Group Policy Management, <code>Forest: lab.lan</code> → Domains → lab.lan → <b>OU1</b>, pestaña <b>Delegation</b> (las otras son Linked Group Policy Objects y Group Policy Inheritance). "
    "\"The following groups and users have the selected permission for this OU.\" Permiso seleccionado: <b>Link GPOs</b>.</p>"
    + tabla(["Name", "Applies To", "Setting", "Inherited"], [
        ["Administrators", "This container and all child containers", "Allow", "Yes"],
        ["Domain Admins (LAB\\Domain…)", "This container only", "Allow", "No"],
        ["Enterprise Admins (LAB\\Enterp…)", "This container and all child containers", "Allow", "Yes"],
        ["SYSTEM", "This container only", "Allow", "No"]])
    + "<p>Botones: Add..., Remove, Properties y Advanced.... Es decir, delegar el enlace de GPO en una OU es agregar un grupo o usuario con el permiso \"Link GPOs\" en esa pestaña. "
    "Se conecta con la delegación de administración de M3 (ACE/DACL): es el mismo mecanismo aplicado a las tareas de GPO.</p>"
    + TR("Cambio de ámbito: \"el modelado de GPO sólo puede delegarse para sitios\" o \"la lectura de resultados sólo a nivel de bosque\" son falsas; la lista dice dominios y unidades organizacionales. "
         "Ojo que la administración de <b>enlaces</b> sí incluye sitios.")
))

S.append(dict(id="m6-s9", titulo="Enlaces de una GPO", estrellas=2, pags="p15", html=
    "<p>Una GPO creada no hace nada por sí sola: el enlace es lo que dice a qué usuarios y computadoras alcanza. Por eso hay que saber qué pasa al deshabilitarlo o borrarlo y dónde se puede enlazar.</p>"
    "<ul><li>Para que las directivas se apliquen en usuarios y computadoras, <b>la GPO debe estar enlazada al contenedor correspondiente</b>.</li>"
    "<li>Si se <b>deshabilita</b> un enlace, <b>se remueven las configuraciones</b> sobre ese contenedor.</li>"
    "<li>Si se <b>borra</b> un enlace, <b>no se borra la GPO</b>.</li>"
    "<li>Las GPO pueden ser enlazadas a <b>sitios, dominios y unidades organizacionales</b>.</li>"
    "<li>Las GPO <b>no pueden</b> ser enlazadas a los siguientes contenedores: <b>Usuarios, Grupos, Computadoras, Contenedor de Sistemas</b>.</li></ul>"
    + tabla(["Se puede enlazar (3)", "No se puede enlazar (4)"], [
        ["Sitios", "Usuarios (Users)"], ["Dominios", "Grupos"], ["Unidades organizacionales", "Computadoras (Computers)"], ["", "Contenedor de Sistemas"]])
    + "<p>Por qué importa con lo de M2 y M3: las OU se crean, entre otras cosas, para <b>aplicar políticas de grupo</b> (M2 p19), y el contenedor por defecto de las cuentas de computadora "
    "<b>no es una OU</b> (M3 p16). Por eso conviene crear OU para computadoras y servidores (y redirigir el contenedor por defecto con <code>redircmp.exe</code>, M3 p16): sobre el contenedor Computers no se puede enlazar una GPO.</p>"
    + EJ("En el TP6 se crea la GPO desde una starter GPO y después se hace clic derecho sobre el dominio NOAXX.com → \"Link an existing GPO\". Hasta ese paso, la GPO existe pero no se aplica a nadie.")
    + TR("Las dos mutaciones que pidió la consigna: \"si se borra un enlace, se borra la GPO\" (falsa: la GPO sigue existiendo) y \"las GPO pueden enlazarse al contenedor Users\" (falsa: Users está en la lista de los que no). "
         "Otra variante: \"pueden enlazarse a dominios y OU, pero no a sitios\" (falsa por la mitad final).")
))

S.append(dict(id="m6-s10", titulo="Orden de aplicación y actualización de las GPO", estrellas=2, pags="p16", html=
    "<p>Después de cambiar una GPO hay que saber cuándo la va a recibir cada equipo y cada usuario, y cómo forzarlo si no se puede esperar.</p>"
    "<p>Cuando se aplica una GPO se debe recordar que:</p>"
    + tabla(["Qué", "Cuándo"], [
        ["Configuraciones de la <b>PC</b>", "En el <b>arranque</b>"],
        ["Configuraciones de los <b>usuarios</b>", "En el <b>login</b>"],
        ["Las GPO en general", "Se actualizan en <b>intervalos configurables</b>"],
        ["Configuraciones de <b>seguridad</b>", "Se actualizan cada <b>16 horas</b>"]])
    + "<h4>Actualización manual</h4>"
    "<ul><li>Usando el comando <code>gpupdate</code>.</li><li>Usando el cmdlet de Windows PowerShell <code>Invoke-Gpupdate</code>.</li></ul>"
    "<pre class=\"cmd\">gpupdate\nInvoke-Gpupdate</pre>"
    "<p><b>A partir de Windows 2012</b> se pueden actualizar en forma <b>remota</b> las GPO.</p>"
    "<p>En el TP6 se usa la forma <code>gpupdate /force</code> después de modificar la Default Domain Policy, en el DC y en el cliente.</p>"
    + AG("La captura de Starter GPO (p12) muestra una starter GPO de sistema llamada \"Group Policy Remote Update Firewall Ports\": tiene que ver con esta actualización remota, aunque la unidad no explica la relación.")
    + TR("El número es el blanco: \"cada 8 horas\" o \"cada 24 horas\" en lugar de 16. También se presta al cruce de momentos (\"las del usuario se aplican en el arranque\") "
         "y al cambio de versión (\"recién a partir de Windows Server 2016 se actualizan en forma remota\").")
))

S.append(dict(id="m6-s11", titulo="Orden de procesamiento de las GPO", estrellas=2, pags="p17", html=
    "<p>Un mismo equipo o usuario puede recibir GPO de varios niveles a la vez: la local, la del sitio, la del dominio y las de las OU. Hace falta un orden fijo para saber cuál se procesa primero.</p>"
    "<h4>Transcripción de la diapositiva (p17, sólo imagen)</h4>"
    "<p>Diagrama titulado <i>\"Orden de procesamiento de las Políticas\"</i>, con flechas rojas curvas que bajan de un nivel al siguiente:</p>"
    "<ol><li><b>Local Group Policy Object</b> — GPO1</li><li><b>Site</b> — GPO2</li><li><b>Domain</b> — GPO3 y GPO4</li>"
    "<li><b>OU</b> — GPO5</li><li>y de ahí una flecha a las <b>OU</b> hijas</li></ol>"
    "<p>El orden es <b>Local → Sitio → Dominio → OU</b>, y dentro de las OU, <b>de la OU padre a la OU hija</b>. Es el mismo esquema de \"Tipos de GPO de dominio\" (p8), ahora con flechas que marcan la secuencia.</p>"
    + tabla(["Paso", "Nivel", "GPO del esquema"], [["1", "Local Group Policy Object", "GPO1"], ["2", "Site", "GPO2"], ["3", "Domain", "GPO3, GPO4"], ["4", "OU (y luego OU hijas)", "GPO5"]])
    + EJ("Un usuario de la OU Ventas, en el dominio NOAXX.com, en el sitio de Tucumán: primero se procesa la GPO local de su PC, después la del sitio Tucumán, después las enlazadas a NOAXX.com y por último la de la OU Ventas.")
    + AG("Lo que sigue no está en la diapositiva: se lo suele resumir con la sigla <b>LSDOU</b> (Local, Site, Domain, OU), y cuando dos GPO configuran el mismo setting de forma distinta prevalece la que se procesa <b>después</b>, "
         "o sea la más cercana al objeto (la de la OU sobre la del dominio). La diapositiva sólo da el orden.")
    + TR("La afirmación invertida (\"primero la OU, después el dominio, el sitio y la local\") y las de un nivel fuera de lugar (\"el sitio se procesa después del dominio\", \"la local se procesa al final\") son falsas. "
         "También es falsa la que diga que las GPO del sitio no se procesan cuando el objeto está en una OU: se procesan todos los niveles, en orden.")
))

S.append(dict(id="m6-s12", titulo="GPO por defecto", estrellas=2, pags="p18", html=
    "<p>Al crear un dominio ya hay dos políticas que fijan lo mínimo indispensable: las reglas de cuentas de todo el dominio y lo que se permite sobre los controladores de dominio.</p>"
    "<p>Existen <b>dos</b> GPO por defecto:</p>"
    + tabla(["GPO por defecto", "Para qué se usa"], [
        ["<b>Política por Defecto de Dominio</b>", "Definir las <b>políticas de cuentas para todo el dominio</b>: 1. Contraseñas · 2. Bloqueos de Cuentas · 3. Protocolo Kerberos"],
        ["<b>Política por Defecto de Controladores de Dominio</b>", "Definir <b>políticas de auditoría</b> sobre los controladores de dominio · definir <b>derechos o privilegios de usuarios</b> sobre los controladores de dominio"]])
    + "<p>La primera aparece en las capturas de la GPMC (p12 y p14) como <b>Default Domain Policy</b>, colgada directamente del dominio. Las tres políticas de cuentas son exactamente las tres filas de la tabla de \"Política de Cuentas\" (p32): Password, Account lockout y Kerberos. "
    "En el TP6, la auditoría de inicios de sesión se configura editando la Default Domain Policy (Computer Configuration\\Policies\\Windows Settings\\Security Settings\\Local Policies\\Audit Policy).</p>"
    + AG("El nombre en inglés de la segunda, <b>Default Domain Controllers Policy</b>, no aparece en el material (las capturas sólo muestran la OU \"Domain Controllers\"). La diapositiva escribe \"Contoladores\": es \"Controladores\".")
    + TR("Lo esperable es cruzar las funciones: \"la Política por Defecto de Dominio define la auditoría de los DC\" (falsa, eso es de la de Controladores), "
         "\"la de dominio define contraseñas pero no Kerberos\" (falsa, son las tres) o cambiar el conteo (\"existen tres GPO por defecto\").")
))

S.append(dict(id="m6-s13", titulo="Filtros de seguridad en las GPO", estrellas=2, pags="p19", html=
    "<p>El enlace alcanza a todo un contenedor, pero a veces la GPO debe aplicarse sólo a algunos usuarios de ese contenedor (o excluir a otros). Para eso se usan los permisos de la GPO.</p>"
    "<p>Se puede administrar la aplicación de las políticas a través de:</p>"
    "<h4>Permisos de las GPO</h4>"
    "<ul><li>Las GPO tienen una <b>Access Control List</b>.</li>"
    "<li>Por defecto, los <b>usuarios autenticados</b> tienen configurado <b>\"permitir\"</b> la opción <b>Aplicar Política de Grupos</b>.</li></ul>"
    "<h4>Seleccionar sólo determinados usuarios</h4>"
    "<ol><li><b>Remover</b> los usuarios autenticados de la ACL.</li>"
    "<li><b>Agregar un determinado grupo global o universal</b> a la ACL y otorgarle el permiso \"permitir\" a la opción Aplicar Política de Grupos.</li></ol>"
    "<p>Los \"usuarios autenticados\" son el grupo de identidad especial <b>Authenticated users</b> de M3 p15. Los ámbitos que nombra la diapositiva son <b>global o universal</b>, los de M3.</p>"
    "<h4>Cómo lo hace el TP6 (excluir en vez de seleccionar)</h4>"
    "<p>En la GPO, sección \"Security Filtering\" → ADD → grupo de seguridad <code>IT_Users</code>; luego pestaña <b>Delegation</b> → botón <b>Advanced</b> y cambiar los permisos de \"Allow\" a <b>\"Deny\"</b> para IT_Users: "
    "\"esto impedirá que los miembros de dicho grupo apliquen esta política\".</p>"
    + EJ("Una GPO que restringe Internet Explorer está enlazada al dominio, pero no debe afectar a IT. Opción de la diapositiva: sacar Authenticated users y agregar con \"permitir\" un grupo global con los demás usuarios. Opción del TP6: dejar Authenticated users y denegar a IT_Users.")
    + TR("Mutaciones: \"por defecto sólo los Domain Admins tienen permitir\" (falsa: son los usuarios autenticados), \"se agrega un grupo local de dominio\" (falsa: global o universal) "
         "o \"basta con agregar el grupo, no hace falta sacar a los usuarios autenticados\" (falsa: si quedan, la GPO se sigue aplicando a todos).")
))

S.append(dict(id="m6-s14", titulo="Almacén central y plantillas administrativas", estrellas=2, pags="p20–22", html=
    "<p>Los settings de las plantillas administrativas se definen en archivos; si cada equipo que edita GPO usa sus propias copias, se generan diferencias. El almacén central deja un único juego de esas plantillas para todo el dominio.</p>"
    "<h4>Qué es un almacén central (p20)</h4>"
    "<ul><li>Es un <b>repositorio central de archivos ADMX y ADML</b>.</li><li>Está almacenado en <b>SYSVOL</b>.</li>"
    "<li><b>Debe ser creado manualmente.</b></li><li>Es <b>detectado automáticamente</b> por los sistemas operativos Windows clientes y Windows Server.</li></ul>"
    "<h4>Plantillas Administrativas (p21, sólo imagen)</h4>"
    + DEF("Plantillas administrativas", "Las plantillas administrativas determinan qué configuraciones aparecerán y cómo serán agrupadas en el editor de GPO.", "M6 p21")
    + "<p>El dibujo muestra un archivo <b>.admx</b> <b>+</b> un archivo <b>.adml</b> que alimentan la ventana del setting <i>\"Prevent access to registry editing tools Properties\"</i> "
    "(pestañas Setting / Explain / Comment; estados Not Configured / Enabled / Disabled; opción \"Disable regedit from running silently?\"; \"Supported on: At least Microsoft Windows 2000\"), "
    "y de ahí una flecha hacia el <b>Registry</b>.</p>"
    "<h4>Cómo trabajan las Plantillas Administrativas (p22, sólo imagen)</h4>"
    "<p>\"Las configuraciones de Políticas en las Plantillas Administrativas <b>producen cambios en el registro de la pc o el servidor</b>. Por ejemplo al configurar \"Prevent Access to Registry Editing Tools\", "
    "cuando se aplica la GPO, se cambia el valor en el registro de la clave: <code>\\HKLM \\Software\\Classess\\Regedit</code>\". Al lado, la ventana del setting con su ayuda: deshabilita el editor del registro Regedit.exe; "
    "si se habilita y el usuario intenta abrirlo, aparece un mensaje que explica que una política lo impide.</p>"
    + tabla(["", "Almacén central", "Plantillas administrativas", "Starter GPO"], [
        ["Qué es", "Repositorio de ADMX/ADML", "Definen qué settings aparecen y cómo se agrupan", "Base para crear GPO"],
        ["Archivos", ".ADMX y .ADML", ".admx + .adml", ".CAB (exportación)"],
        ["Dónde", "SYSVOL", "En el almacén central (si existe)", "Contenedor Starter GPO"],
        ["Se crea", "Manualmente", "—", "Desde la GPMC"]])
    + AG("\"Classess\" en p22 es un error de tipeo por \"Classes\". La celda \"En el almacén central (si existe)\" es una deducción mía de p20 y p21, no una frase de la diapositiva.")
    + TR("Las cuatro viñetas de p20 se prestan a la mutación: \"se crea automáticamente al promover el DC\" (falsa: manualmente), \"se guarda en la base de datos de AD\" (falsa: SYSVOL), "
         "\"contiene archivos .CAB\" (falsa: ADMX y ADML) y \"hay que configurar cada cliente para que lo use\" (falsa: lo detectan automáticamente).")
))

S.append(dict(id="m6-s15", titulo="Segurización: riesgos y modelo de capas", estrellas=1, pags="p23–24", html=
    "<p>Ninguna medida sola protege un servidor: si falla una, tiene que haber otra detrás. El modelo de capas ordena qué medida corresponde a cada nivel, desde la gente hasta los datos.</p>"
    "<h4>Discusión (p23)</h4>"
    "<p>La diapositiva sólo plantea la pregunta: <i>\"¿Cuáles son a su criterio los riesgos de seguridad que enfrentan las redes en la actualidad?\"</i>. No hay una lista de riesgos ni de costos asociados en el material; "
    "la respuesta que da la unidad es el modelo de la diapositiva siguiente.</p>"
    "<h4>Un modelo de capas para mitigar los riesgos de seguridad (p24, sólo imagen)</h4>"
    "<p>Capas concéntricas, de la más externa a la más interna, cada una con sus medidas:</p>"
    + tabla(["#", "Capa", "Medidas (textuales)"], [
        ["1", "<b>Directivas, procedimientos y concienciación</b>", "Programas de aprendizaje para los usuarios"],
        ["2", "<b>Seguridad física</b>", "Guardias de seguridad, bloqueos, dispositivos de seguimiento"],
        ["3", "<b>Perímetro</b>", "Servidores de seguridad, sistemas de cuarentena en VPN"],
        ["4", "<b>Red interna</b>", "Segmentos de red, IPSec, NIDS"],
        ["5", "<b>Host</b>", "Refuerzo del sistema operativo, administración de revisiones, autenticación, HIDS"],
        ["6", "<b>Aplicación</b>", "Refuerzo de las aplicaciones, antivirus"],
        ["7", "<b>Datos</b>", "ACL, cifrado"]])
    + "<p>Son <b>siete capas</b>. Para no mezclarlas: <b>NIDS</b> (de red) va en Red interna; <b>HIDS</b> (de host) va en Host; el <b>antivirus</b> va en Aplicación; <b>ACL y cifrado</b> van en Datos. "
    "El resto de la unidad cae en estas capas: las plantillas de seguridad, la política de cuentas, UAC y el Windows Firewall (que es \"basado en host\") son medidas de la capa <b>Host</b>; las SRP, de Aplicación.</p>"
    + AG("El \"sistemas de cuarentena en VPN\" de la capa Perímetro se vincula con NAP y VPN de M7. Las siglas NIDS/HIDS (sistemas de detección de intrusos de red / de host) no se desarrollan en el material. "
         "La ubicación de cada tema de la unidad en una capa es una lectura mía, no está en las diapositivas.")
    + TR("Mutaciones de conteo (\"cinco capas\") y de cruce de medidas entre capas (\"el host se protege con segmentos de red e IPSec\", \"la aplicación con ACL y cifrado\").")
))

S.append(dict(id="m6-s16", titulo="Mejores prácticas para incrementar la seguridad", estrellas=1, pags="p25", html=
    "<p>Antes de cualquier herramienta, hay cuatro hábitos que cierran los agujeros más comunes de un servidor.</p>"
    "<ol><li><b>Aplicar todos los parches de seguridad disponibles sin pérdidas de tiempo.</b></li>"
    "<li><b>Seguir siempre el principio de otorgar el menor privilegio posible.</b></li>"
    "<li><b>Restringir el inicio de sesión en la consola del servidor.</b></li>"
    "<li><b>Restringir el acceso físico al servidor.</b></li></ol>"
    + tabla(["Práctica", "Con qué se implementa en esta unidad"], [
        ["Parches sin demora", "Capa Host del modelo: \"administración de revisiones\" (p24)"],
        ["Menor privilegio", "Derechos de usuario (p27), UAC (p29), grupos restringidos (p31)"],
        ["Restringir inicio de sesión en consola", "Derecho de inicio de sesión \"Allow log on locally\" (p27)"],
        ["Restringir acceso físico", "Capa Seguridad física (p24)"]])
    + AG("La columna derecha es una relación que armé yo con otras diapositivas de la unidad; la diapositiva p25 sólo da las cuatro prácticas.")
    + TR("Cláusula compuesta: \"restringir el acceso físico, pero no el inicio de sesión en la consola\" (falsa por la segunda mitad); o un absoluto inventado sobre los parches (\"sólo los críticos\", \"después de un período de prueba\"): la diapositiva dice todos y sin pérdida de tiempo.")
))

S.append(dict(id="m6-s17", titulo="Plantillas de seguridad", estrellas=1, pags="p26", html=
    "<p>Configurar la seguridad de cada servidor a mano lleva a servidores distintos entre sí. Las plantillas de seguridad agrupan esos ajustes para aplicarlos igual en todos.</p>"
    "<h4>Categorías de Plantillas de Seguridad (7)</h4>"
    "<ol><li>Políticas de Cuenta</li><li>Políticas Local[es]</li><li>Registro de Eventos</li><li>Grupos Restringidos</li><li>Servicios de Sistema</li><li>Registro</li><li>Sistema de Archivos</li></ol>"
    "<h4>Cómo son distribuidas las Plantillas de Seguridad (5)</h4>"
    "<ol><li><code>Secedit.exe</code></li><li>Security Template Snap-in</li><li>Security Configuration Wizard</li><li>Group Policy</li><li>Security Compliance Manager</li></ol>"
    + tabla(["No confundir", "Plantillas de seguridad (p26)", "Plantillas administrativas (p21)"], [
        ["Qué contienen", "Ajustes de seguridad: cuentas, políticas locales, eventos, grupos restringidos, servicios, registro, sistema de archivos", "Las definiciones de qué settings aparecen en el editor de GPO"],
        ["Archivos", "No los nombra la unidad", ".admx + .adml"],
        ["Distribución", "Secedit.exe, Snap-in, SCW, Group Policy, SCM", "Almacén central en SYSVOL"]])
    + "<p>Varias categorías tienen diapositiva propia más adelante: <b>Políticas de Cuenta</b> (p32), <b>Políticas Locales</b> (derechos de usuario p27, opciones de seguridad p28, auditoría p30) y <b>Grupos Restringidos</b> (p31).</p>"
    + AG("La diapositiva escribe \"Políticas Local\"; es \"Políticas Locales\". Que derechos de usuario, opciones de seguridad y auditoría estén dentro de Políticas Locales surge de la ruta del TP6 (…\\Security Settings\\Local Policies\\Audit Policy) para la auditoría; para los otros dos es agregado.")
    + TR("Mezcla con conceptos parecidos: poner \"Plantillas Administrativas\" o \"Preferencias\" entre las categorías, o \"gpupdate\" / \"Load Cabinet\" entre las formas de distribución. Todo falso.")
))

S.append(dict(id="m6-s18", titulo="Derechos de usuario y opciones de seguridad", estrellas=1, pags="p27–28", html=
    "<p>El menor privilegio se aplica en concreto decidiendo quién puede hacer qué en el servidor (derechos) y cómo se comporta el sistema frente al usuario (opciones de seguridad).</p>"
    "<h4>Configurar Derechos de Seguridad (p27)</h4>"
    "<p><b>Tipos de Derechos de Usuarios:</b> <b>Privilegios</b> y <b>Derechos de Inicio de Sesión</b>.</p>"
    "<p><b>Ejemplos (textuales):</b> Add Workstation to domain · Allow log on locally · Back up files and directories · Change de System Time · Force shutdown form a remote computer · Shut down the systema.</p>"
    + AG("Errores de tipeo de la diapositiva: \"Change de System Time\" → <i>Change the system time</i>; \"Force shutdown form a remote computer\" → <i>Force shutdown from a remote system</i>; \"Shut down the systema\" → <i>Shut down the system</i>.")
    + "<h4>Configurar Opciones de Seguridad (p28)</h4>"
    "<p><b>Qué se configura:</b> nombres de la cuenta de administrador e invitado · accesos a los dispositivos de CD y DVD · firma digital en los datos · formas de instalar drivers · interface de inicio de sesión · control de cuentas de usuario.</p>"
    "<p><b>Ejemplos (textuales):</b> Prompt user to change password before expiration · Do no display last user name · Rename administrator account · Restrict CD Rom Access.</p>"
    + AG("\"Do no display last user name\" es un error de tipeo por <i>Do not display last user name</i>.")
    + tabla(["", "Derechos de usuario", "Opciones de seguridad"], [
        ["Qué definen", "Qué puede hacer una cuenta en el equipo", "Cómo se comporta el sistema (cuentas, dispositivos, inicio de sesión, UAC)"],
        ["Tipos / áreas", "Privilegios · Derechos de inicio de sesión", "Nombres de cuentas · CD/DVD · firma digital · drivers · interfaz de inicio de sesión · UAC"],
        ["Ejemplos", "Allow log on locally, Back up files and directories, Add Workstation to domain", "Rename administrator account, Restrict CD Rom Access, Do no display last user name"]])
    + "<p>En M3 ya aparece que una cuenta de usuario \"permite asignar privilegios en un servidor\": es este mismo mecanismo.</p>"
    + TR("Cambiar un ejemplo de lista: \"Rename administrator account es un derecho de usuario\" o \"Add Workstation to domain es una opción de seguridad\". Las dos son falsas.")
))

S.append(dict(id="m6-s19", titulo="Control de Cuentas de Usuario (UAC)", estrellas=1, pags="p29", html=
    "<p>Si los usuarios trabajan siempre como administradores, cualquier programa corre con todos los permisos. UAC permite trabajar sin privilegios y pedirlos sólo cuando hacen falta.</p>"
    "<h4>Transcripción (p29, sólo imagen)</h4>"
    + DEF("UAC", "UAC es una característica del Sistema Operativo que solicita las credenciales de Administrador cuando la tarea a ejecutar así lo requiere. "
          "UAC le permite a los usuarios realizar tareas cotidianas sin necesidad de estar logeados como administrador.", "M6 p29")
    + "<p>La captura es el cuadro <b>User Account Control</b>: \"Do you want to allow the following program to make changes to this computer?\". Program name: <i>Windows Command Processor</i>; "
    "Verified publisher: <i>Microsoft Windows</i>; File origin: <i>Hard drive on this computer</i>; Program location: <code>C:\\Windows\\system32\\cmd.exe</code>. "
    "\"To continue, type an administrator password, and then click Yes.\", con campos User name y Password, Domain: ADATUM, botones Yes / No.</p>"
    "<p>Dos ideas para retener: UAC es del <b>sistema operativo</b> (no del firewall ni de AD), y pide credenciales <b>sólo cuando la tarea lo requiere</b>, no en cada inicio de sesión. "
    "Se configura entre las opciones de seguridad (p28: \"Control de cuentas de usuario\").</p>"
    + EJ("Un usuario estándar abre <code>cmd.exe</code> como administrador: UAC muestra el cuadro de la captura y no deja seguir hasta que alguien escribe credenciales de administrador. Para leer el correo o usar el navegador no le pide nada.")
))

S.append(dict(id="m6-s20", titulo="Estrategias de auditoría", estrellas=1, pags="p30", html=
    "<p>Sin registro de quién intentó qué, un ataque o un mal uso pasa desapercibido. La auditoría deja esos eventos en el log de seguridad.</p>"
    "<p>Para configurar la Auditoría que registrará los eventos en el <b>log de seguridad</b> se debe:</p>"
    "<ul><li>Configurar los <b>tipos de objetos a auditar</b> junto a los <b>tipos de auditoría (exitosa o fallida)</b>.</li>"
    "<li>En algunos casos se deben hacer <b>configuraciones extras</b>; por ejemplo, cuando se quiere configurar el <b>acceso a objetos</b>, hay que hacerlo <b>en cada uno de los objetos a auditar</b> (por ejemplo la carpeta usuarios).</li></ul>"
    "<h4>Cómo lo hace el TP6</h4>"
    "<ol><li>Editar la <b>Default Domain Policy</b> → <code>Computer Configuration\\Policies\\Windows Settings\\Security Settings\\Local Policies\\Audit Policy</code>.</li>"
    "<li>Habilitar <b>\"Audit account logon events\"</b> para éxito y para fracaso; actualizar con <code>gpupdate /force</code>.</li>"
    "<li>En el DC: Event Viewer → Windows Logs → <b>Security</b>. Contraseña incorrecta: <b>Event ID 4771</b> (Kerberos pre-authentication failed). Inicio correcto: <b>Event ID 4624</b> (An account was successfully logged on).</li></ol>"
    + "<p>La Política por Defecto de Controladores de Dominio es la que la unidad asocia a la auditoría sobre los DC (p18); el TP6 lo hace en la Default Domain Policy.</p>"
    + TR("Dos mutaciones naturales: \"los eventos se registran en el log de sistema / de aplicación\" (falsa: log de seguridad) y \"para el acceso a objetos alcanza con la GPO\" (falsa: hay que configurar cada objeto).")
))

S.append(dict(id="m6-s21", titulo="Restricción de miembros en los grupos", estrellas=1, pags="p31", html=
    "<p>Si alguien agrega una cuenta a Administradores (local o del dominio), tiene todo el control. Con GPO se puede fijar quién es miembro de un grupo para que esos cambios no se sostengan.</p>"
    "<p>A través de las GPO se puede controlar a los miembros de un grupo:</p>"
    + tabla(["Grupo a controlar", "Dónde se aplica la GPO"], [
        ["Cualquier grupo sobre la <b>computadora local</b>", "En la <b>Unidad Organizacional que contiene la cuenta de computadora</b>"],
        ["Cualquier grupo en <b>AD DS</b>", "En la <b>Unidad Organizacional de los Controladores de Dominio</b>"]])
    + "<p>Esta es la categoría \"Grupos Restringidos\" de las plantillas de seguridad (p26). Se conecta con la regla de enlaces (p15): como la GPO no puede enlazarse al contenedor Computers ni al de Users, "
    "para un grupo local hay que ubicar la computadora en una OU; y para un grupo de AD DS se usa la OU Domain Controllers, porque la GPO tiene que aplicarse en los equipos que guardan el directorio.</p>"
    + AG("La explicación de por qué se usa la OU de los Controladores de Dominio para los grupos de AD DS es mía; la diapositiva sólo da la regla.")
    + TR("Cambio de ámbito: \"para un grupo de AD DS se aplica la GPO al contenedor Users\" o \"para un grupo local, al contenedor Computers\". Las dos son falsas por la regla de enlaces.")
))

S.append(dict(id="m6-s22", titulo="Política de cuentas", estrellas=1, pags="p32", html=
    "<p>Las contraseñas débiles o sin límite de intentos caen ante un diccionario o fuerza bruta. La política de cuentas fija complejidad, vida útil y bloqueo.</p>"
    "<h4>Transcripción (p32, sólo imagen)</h4>"
    "<p>\"Las Políticas de Cuentas mitigan el intento de robo de contraseñas utilizando diccionarios o herramientas de fuerza bruta.\"</p>"
    + tabla(["Policies", "Default settings"], [
        ["<b>Password</b>", "Controls complexity and lifetime of passwords · Max password age: <b>42 days</b> · Min password age: <b>1 day</b> · Min password length: <b>7 characters</b> · Complex Password: <b>enabled</b> · Store password using reversible encryption: <b>disabled</b>"],
        ["<b>Account lockout</b>", "Controls how many incorrect attempts can be made · Lockout duration: <b>not defined</b> · Lockout threshold: <b>0 invalid logon attempts</b> · Reset account lockout after: <b>not defined</b>"],
        ["<b>Kerberos</b>", "Subset of the attributes of domain security policy · <b>Can only be applied at the domain level</b>"]])
    + "<p>Las tres filas son las tres políticas de cuentas de la <b>Política por Defecto de Dominio</b> (p18: contraseñas, bloqueos de cuentas, protocolo Kerberos). "
    "Un umbral de bloqueo de 0 intentos significa que, por defecto, la cuenta nunca se bloquea: por eso las otras dos opciones de bloqueo quedan \"not defined\".</p>"
    + AG("La lectura del umbral 0 (\"nunca se bloquea\") no está escrita en la diapositiva; se deduce de que las opciones de duración y reinicio quedan sin definir.")
    + TR("Los números son el blanco: 42 / 1 / 7 / 0. Cualquier otro valor (30 días, 0 días mínimo, 8 caracteres, 5 intentos) es falso, igual que \"reversible encryption: enabled\" o que Kerberos se pueda aplicar a una OU.")
))

S.append(dict(id="m6-s23", titulo="Políticas de Restricción de Software (SRP)", estrellas=1, pags="p33", html=
    "<p>Si el usuario puede ejecutar cualquier programa, cualquier ejecutable que baje o traiga en un pendrive corre en la red. Las SRP definen qué aplicaciones se ejecutan.</p>"
    + DEF("SRP", "Las Políticas de Restricción de Sofware (SRP's) permite a los administradores definir qué aplicaciones se van a ejecutar en la estación de trabajo cliente.", "M6 p33")
    + "<p>Las SRP se pueden basar en (<b>cuatro</b> criterios):</p>"
    "<ol><li><b>Hash</b></li><li><b>Certificados</b></li><li><b>Camino del Archivo de Ejecución</b></li><li><b>Zona</b></li></ol>"
    "<p>Las SRP <b>son aplicadas a través de políticas de grupo</b>.</p>"
    + AG("\"Sofware\" es un error de tipeo por \"Software\".")
    + TR("Un conteo cambiado o un criterio que falta (\"hash y certificados, pero no zona\") y un cruce de herramienta (\"se aplican desde el Windows Firewall\"): las SRP se aplican con GPO.")
))

S.append(dict(id="m6-s24", titulo="Windows Firewall con seguridad avanzada y perfiles", estrellas=1, pags="p34–35", html=
    "<p>Aun dentro de la red interna, el servidor tiene que filtrar su propio tráfico, y con reglas distintas según dónde esté conectado.</p>"
    "<h4>Qué es (p34, sólo imagen)</h4>"
    + DEF("Windows Firewall", "Windows Firewall es un Cortafuegos Stateful basado en Host que permite o deniega el tráfico hacia o desde el servidor en base a configuraciones.", "M6 p34")
    + "<p>Captura de la consola <b>Windows Firewall with Advanced Security</b> (\"on Local Computer\"): árbol con <b>Inbound Rules</b>, <b>Outbound Rules</b>, <b>Connection Security Rules</b> y <b>Monitoring</b>. "
    "En Overview: \"Domain Profile is Active\", y para <b>Domain</b>, <b>Private</b> y <b>Public Profile</b>: Windows Firewall is on · <b>Inbound connections that do not match a rule are blocked</b> · <b>Outbound connections that do not match a rule are allowed</b>. "
    "Getting Started: \"Authenticate communications between computers\" (crear reglas de seguridad de conexión que especifican cómo y cuándo se autentican y protegen las conexiones usando IPsec) y \"View and create firewall rules\". "
    "Panel Actions: Import Policy..., Export Policy..., Restore Default Policy, Diagnose / Repair, View, Refresh, Properties, Help.</p>"
    "<h4>Perfiles de Firewall (p35)</h4>"
    "<ul><li>Los perfiles son un conjunto de configuraciones que se aplican a un determinado <b>tipo de red</b>.</li>"
    "<li>Los perfiles de firewall son: <b>Dominio</b>, <b>Público</b> y <b>Privado</b>.</li>"
    "<li>Se pueden tener <b>múltiples perfiles activos</b>.</li></ul>"
    + tabla(["Comportamiento por defecto (captura p34)", "En los tres perfiles"], [
        ["Entrantes que no coinciden con una regla", "Bloqueadas"], ["Salientes que no coinciden con una regla", "Permitidas"]])
    + AG("La diapositiva p35 dice dos veces \"perfiles de <i>hardware</i>\"; por el título y la lista se refiere a los <b>perfiles de firewall</b>. \"Stateful\" (con estado) significa que el firewall sigue el estado de cada conexión, cosa que el material no explica. "
         "La captura p34 está en baja resolución; la leí ampliada y los textos coinciden con la consola estándar.")
    + TR("Mezcla con el firewall perimetral de M7: \"es un cortafuegos de red que filtra el tráfico de todos los equipos\" (falsa: es basado en host). Inversión de la captura: \"las salientes que no coinciden se bloquean\" (falsa). "
         "Absoluto: \"sólo puede haber un perfil activo\" (falsa: múltiples).")
))

S.append(dict(id="m6-s25", titulo="Reglas para conexiones seguras y despliegue de reglas", estrellas=1, pags="p36–37", html=
    "<p>Permitir tráfico no es lo mismo que protegerlo: entre dos servidores puede hacer falta, además, autenticarlos y cifrar lo que se mandan.</p>"
    "<h4>Reglas para Conexiones Seguras (p36)</h4>"
    "<ul><li><b>Autentica dos computadoras</b> antes de que comiencen a intercambiar información.</li>"
    "<li>Información segura es enviada entre las dos computadoras.</li>"
    "<li>Usa <b>intercambio de claves, autenticación, integridad y encriptación de datos (opcional)</b>.</li></ul>"
    "<h4>Cómo se relacionan las reglas de seguridad y las reglas del firewall</h4>"
    + tabla(["Reglas del firewall", "Reglas de seguridad (conexión segura)"], [
        ["<b>Permiten tráfico, pero no lo aseguran</b>", "<b>Permiten asegurar el tráfico, pero sólo si hay una regla de firewall que fue previamente configurada</b>"]])
    + "<p>En la consola son ramas separadas: <i>Inbound/Outbound Rules</i> por un lado y <i>Connection Security Rules</i> por otro, y la captura p34 aclara que la protección de estas últimas es con IPsec "
    "(el mismo IPSec que el modelo de capas pone en la Red interna).</p>"
    "<h4>Desplegar Reglas de Firewall (p37, sólo imagen)</h4>"
    "<p>Las Reglas del Firewall se pueden desplegar:</p>"
    "<ol><li>Usando <b>Windows Firewall con Advanced Security</b>.</li><li>Usando <b>Políticas de Grupo</b>.</li><li><b>Exportando e Importando</b> Reglas del Firewall.</li></ol>"
    "<p>(El dibujo es un documento con tildes delante de una pared de ladrillos y un globo terráqueo). La tercera vía coincide con las acciones Import Policy / Export Policy de la consola (p34).</p>"
    + TR("Las dos frases de la relación entre reglas son pares con conector y se invierten fácil: \"las reglas de seguridad aseguran el tráfico aunque no haya regla de firewall\" o \"las reglas del firewall permiten y aseguran el tráfico\". Las dos son falsas.")
))

CONEXIONES = (
    "<ul>"
    "<li><b>Con M2:</b> las OU se crean para delegar permisos y para <b>aplicar políticas de grupo</b> (M2 p19); los DC hospedan <code>ntds.dit</code> y el <b>SYSVOL</b> (M2 p22), que son las dos ubicaciones de una GPO de dominio (GPC y GPT). Los <b>sitios</b> de la estructura física son uno de los tres lugares donde se enlaza una GPO.</li>"
    "<li><b>Con M3:</b> el contenedor por defecto de computadoras <b>no es una OU</b> y se redirige con <code>redircmp.exe</code> (M3 p16): como no se le pueden enlazar GPO, conviene crear OU para computadoras y servidores. "
    "La redirección de carpetas de perfiles (M3 p8) es un setting de GPO (<code>User configuration\\Policies\\Windows Settings</code>). El filtrado de seguridad usa <b>Authenticated users</b> (identidad especial, M3 p15) y grupos <b>globales o universales</b>. La delegación de GPO usa ACE/DACL como la delegación de M3.</li>"
    "<li><b>Con M5:</b> la capa Datos del modelo (ACL, cifrado) y la auditoría de acceso a objetos sobre carpetas se apoyan en los permisos NTFS.</li>"
    "<li><b>Con M7:</b> la capa Perímetro (servidores de seguridad, cuarentena en VPN) es el terreno de la red perimetral, el firewall perimetral y NAP. No confundir: el Windows Firewall de M6 es <b>basado en host</b>.</li>"
    "<li><b>Con el TP6:</b> starter GPO → GPO → enlace al dominio; security filtering con Deny para IT_Users; auditoría en la Default Domain Policy con <code>gpupdate /force</code> y los Event ID 4771 / 4624.</li>"
    "</ul>"
)

FIDELIDAD = {
    "fuentes": "aaso_mod_6_2026.pdf, diapositivas p2–37 (p1 portada y p38 \"FIN MÓDULO 8\", error de rótulo: es el módulo 6). Transcriptas desde imagen: p8, p10, p12, p14, p17, p21, p22, p24, p29, p32, p34, p37; además las capturas de p4 y p5. "
               "Referencias cruzadas textuales: M2 p19 y p22, M3 p8, p15 y p16, y el TP6 (procedimientos de starter GPO, enlace, security filtering con Deny, auditoría con gpupdate /force y Event ID 4771/4624).",
    "agregado": "Marcado en cajas 'agregado': correcciones de tipeo de la cátedra (p5 'a u usuario', p18 'Contoladores', p22 'Classess', p26 'Políticas Local', p27 'Change de System Time', 'form a remote computer', 'Shut down the systema', p28 'Do no display', p33 'Sofware', p35 'perfiles de hardware' por perfiles de firewall); "
                "interpretación del rótulo 'Grupo Local' de p8 como GPO local (respaldada por p17); sigla LSDOU y regla de que prevalece la última GPO procesada (s11); nombre 'Default Domain Controllers Policy'; "
                "equivalencia 'Save Cabinet' / 'Save as Cabinet...'; relación entre la starter GPO 'Remote Update Firewall Ports' y la actualización remota; significado de stateful, NIDS/HIDS; "
                "lectura del umbral de bloqueo 0; ubicación de los temas de la unidad en las capas del modelo; relación de las mejores prácticas con otras diapositivas; motivo de usar la OU Domain Controllers para grupos restringidos. "
                "En la captura p10 completé nombres cortados por el borde de la imagen (marcados entre corchetes).",
    "huecos": "Objetivo 'Identificar los riesgos de seguridad de un servidor y los costos asociados a estos': la única diapositiva (p23) es una pregunta de discusión; el material no lista riesgos ni desarrolla costos. No se completó. "
              "La categoría 'Políticas Locales' de las plantillas de seguridad (p26) no tiene diapositiva propia que la defina. La captura p34 está en baja resolución: se leyó ampliada, sin partes ilegibles."
}

AUDITORIA = [
    ("Objetivo: Implementación de GPO", "m6-s1", "cubierto"),
    ("Objetivo: Crear y administrar GPO", "m6-s7", "cubierto"),
    ("Objetivo: Entender el procesamiento de las GPO", "m6-s11", "cubierto"),
    ("Objetivo: Implementar un almacenamiento centralizado para las plantillas administrativas", "m6-s14", "cubierto"),
    ("Objetivo: Segurización de Servidores", "m6-s15", "cubierto"),
    ("Objetivo: Identificar los riesgos de seguridad de un servidor y los costos asociados a estos", "m6-s15", "hueco"),
    ("Objetivo: Aplicar un modelo de defensa para incrementar la seguridad", "m6-s15", "cubierto"),
    ("Objetivo: Describir las mejores prácticas para mejorar la seguridad", "m6-s16", "cubierto"),
    ("Título p3: Directivas de Grupo (GPO) — definición y tipos", "m6-s1", "cubierto"),
    ("Título p4–5: Componentes de una GPO", "m6-s2", "cubierto"),
    ("Título p6: Definición de Múltiples GPO Locales", "m6-s3", "cubierto"),
    ("Título p7: Componentes de la GPO de Dominio", "m6-s4", "cubierto"),
    ("Título p8 [img]: Tipos de GPO de Dominio", "m6-s5", "cubierto"),
    ("Título p9–10 [p10 img]: Directivas de Grupo Especiales: Preferencias en GPO", "m6-s6", "cubierto"),
    ("Título p11–12 [p12 img]: Plantillas para Crear GPO's (Starter GPO's)", "m6-s7", "cubierto"),
    ("Título p13–14 [p14 img]: Delegar la Administración de las GPO's", "m6-s8", "cubierto"),
    ("Título p15: Enlaces de una GPO", "m6-s9", "cubierto"),
    ("Título p16: GPO's: Orden de Aplicación de las GPO's", "m6-s10", "cubierto"),
    ("Título p17 [img]: GPO's: Orden de Procesamiento", "m6-s11", "cubierto"),
    ("Título p18: Qué son las GPO's por Defecto", "m6-s12", "cubierto"),
    ("Título p19: Filtros de Seguridad en las GPO's", "m6-s13", "cubierto"),
    ("Título p20: Implementar un Almacén Central de Políticas: Qué es un almacén central", "m6-s14", "cubierto"),
    ("Título p21 [img]: Plantillas Administrativas", "m6-s14", "cubierto"),
    ("Título p22 [img]: Cómo Trabajan las Plantillas Administrativas", "m6-s14", "cubierto"),
    ("Título p23: Segurización de Servidores (Discusión)", "m6-s15", "cubierto"),
    ("Título p24 [img]: Un modelo de capas para mitigar los riesgos de seguridad", "m6-s15", "cubierto"),
    ("Título p25: Mejores Prácticas para Incrementar la Seguridad", "m6-s16", "cubierto"),
    ("Título p26: Configurar Ajustes de Seguridad: Plantillas de Seguridad", "m6-s17", "cubierto"),
    ("Título p27: Configurar Derechos de Seguridad", "m6-s18", "cubierto"),
    ("Título p28: Configurar Opciones de Seguridad", "m6-s18", "cubierto"),
    ("Título p29 [img]: Configurar Control de Cuentas de Usuario", "m6-s19", "cubierto"),
    ("Título p30: Configurar Estrategias de Auditoría", "m6-s20", "cubierto"),
    ("Título p31: Configurar Restricción de Miembros en los Grupos", "m6-s21", "cubierto"),
    ("Título p32 [img]: Configurar Ajustes para la Política de Cuentas", "m6-s22", "cubierto"),
    ("Título p33: Políticas de Restricciones de Software", "m6-s23", "cubierto"),
    ("Título p34 [img]: Qué es Windows Firewall con características de Seguridad Avanzada", "m6-s24", "cubierto"),
    ("Título p35: Perfiles de Firewall", "m6-s24", "cubierto"),
    ("Título p36: Reglas para Conexiones Seguras", "m6-s25", "cubierto"),
    ("Título p37 [img]: Desplegar Reglas de Firewall", "m6-s25", "cubierto"),
]

GLOSARIO = [
    ("Directiva de Grupo (GPO)", "Conjunto de reglas que controlan el entorno de una cuenta de usuario y de una cuenta de computadora; herramienta de gestión centralizada (p3).", "m6-s1"),
    ("Group Policy Setting", "Define el cambio de configuración específica que se hará en el usuario o la computadora (p4).", "m6-s2"),
    ("Group Policy", "Conjunto de group policy settings que puede aplicarse a un usuario o computadora (p5).", "m6-s2"),
    ("Múltiples GPO locales", "Desde Vista/2008: una configuración de computadora para todos y tres capas de configuración de usuario (Administradores, No administradores, Usuario específico), para individuos y no grupos (p6).", "m6-s3"),
    ("Group Policy Container (GPC)", "Parte de la GPO de dominio almacenada en la base de datos de AD; provee la información de versiones que consultan los clientes (p7).", "m6-s4"),
    ("Group Policy Template (GPT)", "Parte de la GPO de dominio almacenada en la carpeta compartida SYSVOL de los DC; entrega a los clientes todos los settings (p7).", "m6-s4"),
    ("Preferencias", "Amplían lo configurable más allá de las configuraciones estándar; el cliente puede revertirlas, no se remueven al dejar de aplicarse la GPO y no existen en GPO locales (p9).", "m6-s6"),
    ("Starter GPO", "Plantilla de inicio que sirve de base para una nueva GPO; se exporta a .CAB e importa de otros dominios con Load/Save Cabinet (p11).", "m6-s7"),
    ("Enlace de GPO", "Lo que hace que la GPO se aplique a un sitio, dominio u OU. Deshabilitarlo remueve las configuraciones; borrarlo no borra la GPO (p15).", "m6-s9"),
    ("Contenedores no enlazables", "Usuarios, Grupos, Computadoras y Contenedor de Sistemas: no admiten enlaces de GPO (p15).", "m6-s9"),
    ("Orden de procesamiento", "Local → Sitio → Dominio → OU (y de la OU padre a la hija) (p17).", "m6-s11"),
    ("Política por Defecto de Dominio", "GPO por defecto que define las políticas de cuentas de todo el dominio: contraseñas, bloqueo de cuentas y Kerberos (p18).", "m6-s12"),
    ("Política por Defecto de Controladores de Dominio", "GPO por defecto que define la auditoría y los derechos o privilegios de usuarios sobre los DC (p18).", "m6-s12"),
    ("Filtrado de seguridad", "Uso de la ACL de la GPO: por defecto los usuarios autenticados tienen 'permitir' en Aplicar Política de Grupos; para limitarla se los quita y se agrega un grupo global o universal (p19).", "m6-s13"),
    ("Almacén central", "Repositorio central de archivos ADMX y ADML en SYSVOL; se crea manualmente y los Windows lo detectan solos (p20).", "m6-s14"),
    ("Plantillas administrativas", "Archivos .admx + .adml que determinan qué configuraciones aparecen y cómo se agrupan en el editor de GPO; sus settings cambian el registro (p21–22).", "m6-s14"),
    ("Modelo de capas", "Siete capas de defensa: Directivas/procedimientos/concienciación, Seguridad física, Perímetro, Red interna, Host, Aplicación, Datos (p24).", "m6-s15"),
    ("Plantillas de seguridad", "Agrupan ajustes de seguridad en 7 categorías y se distribuyen con Secedit.exe, Security Template Snap-in, Security Configuration Wizard, Group Policy o Security Compliance Manager (p26).", "m6-s17"),
    ("Derechos de usuario", "Privilegios y derechos de inicio de sesión; ej. Allow log on locally, Back up files and directories (p27).", "m6-s18"),
    ("Opciones de seguridad", "Nombres de cuentas admin/invitado, acceso a CD/DVD, firma digital, drivers, interfaz de inicio de sesión, UAC; ej. Rename administrator account (p28).", "m6-s18"),
    ("UAC", "Característica del SO que pide credenciales de Administrador sólo cuando la tarea lo requiere (p29).", "m6-s19"),
    ("Grupos restringidos", "Control de miembros de grupos por GPO: grupos locales vía la OU de la computadora; grupos de AD DS vía la OU de los DC (p31).", "m6-s21"),
    ("SRP", "Políticas de restricción de software: definen qué aplicaciones se ejecutan; basadas en hash, certificados, camino o zona; aplicadas con GPO (p33).", "m6-s23"),
    ("Perfiles de firewall", "Conjuntos de configuración por tipo de red: Dominio, Público y Privado; puede haber varios activos (p35).", "m6-s24"),
    ("Reglas de conexión segura", "Autentican dos equipos y aseguran el tráfico, pero sólo si existe una regla de firewall que lo permita (p36).", "m6-s25"),
]

DESARROLLO = [
    dict(id="m6-d01", seccion="m6-s11", real=None,
         pregunta="Defina qué es una Directiva de Grupo (GPO) y cuáles son sus componentes. Explique dónde se almacena una GPO de dominio, a qué contenedores puede y no puede enlazarse, y en qué orden se procesan las GPO. Desarrolle un ejemplo.",
         modelo=
         "<p><b>Definición (M6 p3).</b> Una Directiva de Grupo es un conjunto de reglas que controlan el comportamiento del entorno de una cuenta de usuario y de una cuenta de computadora, "
         "proporcionando una herramienta de gestión centralizada para controlar lo que un usuario y su computadora pueden hacer o no hacer en un entorno de red. Hay GPO locales y GPO de dominio.</p>"
         "<p><b>Componentes (p4–5).</b> (1) <i>Group Policy Setting</i>: define el cambio de configuración específica que se hará en el usuario o la computadora. "
         "(2) <i>Group Policy</i>: conjunto de settings que puede aplicarse a un usuario o computadora.</p>"
         "<p><b>Almacenamiento (p7).</b> La GPO de dominio se guarda en dos ubicaciones: el <i>Group Policy Container</i>, en la base de datos de Active Directory, que provee la información de versiones que consultan los clientes; "
         "y el <i>Group Policy Template</i>, en la carpeta compartida SYSVOL de los controladores de dominio, que entrega a los clientes todos los settings.</p>"
         "<p><b>Enlaces (p15).</b> Para que se aplique, la GPO debe estar enlazada al contenedor correspondiente. Se puede enlazar a <i>sitios, dominios y unidades organizacionales</i>; "
         "<i>no</i> a los contenedores Usuarios, Grupos, Computadoras ni al Contenedor de Sistemas. Si se deshabilita un enlace se remueven las configuraciones sobre ese contenedor; si se borra un enlace, la GPO no se borra.</p>"
         "<p><b>Orden de procesamiento (p17).</b> Local Group Policy Object → Sitio → Dominio → OU, y de la OU padre a la OU hija. Además (p16): las configuraciones de equipo se aplican en el arranque y las de usuario en el login; "
         "las GPO se actualizan en intervalos configurables, las de seguridad cada 16 horas, y se pueden forzar con <code>gpupdate</code> o <code>Invoke-Gpupdate</code>.</p>"
         "<p><b>Para qué se usa.</b> Para configurar de forma centralizada y uniforme a usuarios y equipos (restricciones, seguridad, redirección de carpetas, mapeo de impresoras con preferencias), en vez de hacerlo equipo por equipo.</p>"
         "<p><b>Ejemplo.</b> En NOA Sistemas se crea la GPO \"Internet Explorer Restrictions\" que deshabilita la pestaña General de las opciones de Internet, y se enlaza al dominio NOAXX.com. "
         "Un usuario de la OU Ventas recibe primero la GPO local de su PC, después la del sitio, después la del dominio (que incluye esta restricción) y por último la de la OU Ventas. "
         "Si se crea una OU Servidores con su propia GPO, esa GPO no se podría haber enlazado al contenedor Computers, que no es una OU.</p>"),
    dict(id="m6-d02", seccion="m6-s15", real=None,
         pregunta="Acerca de la segurización de servidores: describa el modelo de capas para mitigar los riesgos de seguridad, mencione al menos cuatro mejores prácticas para incrementar la seguridad y explique qué son las plantillas de seguridad (categorías y formas de distribuirlas). Desarrolle un ejemplo.",
         modelo=
         "<p><b>Definición / propósito.</b> Segurizar un servidor es aplicar medidas en varios niveles para reducir sus riesgos. El modelo de capas (M6 p24) parte de que ninguna medida aislada alcanza: cada capa tiene sus propias defensas.</p>"
         "<p><b>Las siete capas y sus medidas (p24).</b> Directivas, procedimientos y concienciación (programas de aprendizaje para los usuarios) · Seguridad física (guardias de seguridad, bloqueos, dispositivos de seguimiento) · "
         "Perímetro (servidores de seguridad, sistemas de cuarentena en VPN) · Red interna (segmentos de red, IPSec, NIDS) · Host (refuerzo del sistema operativo, administración de revisiones, autenticación, HIDS) · "
         "Aplicación (refuerzo de las aplicaciones, antivirus) · Datos (ACL, cifrado).</p>"
         "<p><b>Mejores prácticas (p25).</b> 1) Aplicar todos los parches de seguridad disponibles sin pérdidas de tiempo. 2) Seguir siempre el principio de otorgar el menor privilegio posible. "
         "3) Restringir el inicio de sesión en la consola del servidor. 4) Restringir el acceso físico al servidor.</p>"
         "<p><b>Plantillas de seguridad (p26).</b> Agrupan configuraciones de seguridad para aplicarlas de forma uniforme. Categorías: Políticas de Cuenta, Políticas Locales, Registro de Eventos, Grupos Restringidos, Servicios de Sistema, Registro y Sistema de Archivos. "
         "Se distribuyen con <code>Secedit.exe</code>, Security Template Snap-in, Security Configuration Wizard, Group Policy y Security Compliance Manager.</p>"
         "<p><b>Para qué se usa.</b> Para que todos los servidores tengan la misma configuración de seguridad (contraseñas, bloqueos, derechos, auditoría, miembros de grupos) y para cubrir cada capa con su herramienta: "
         "en Host, la política de cuentas (p32), UAC (p29) y el Windows Firewall, que es basado en host (p34); en Aplicación, las SRP (p33).</p>"
         "<p><b>Ejemplo.</b> En NOA Sistemas: se aplican los parches del servidor apenas salen (Host, práctica 1); el servidor queda en una sala cerrada (Seguridad física, práctica 4); se restringe \"Allow log on locally\" a los administradores (práctica 3); "
         "y con Group Policy se distribuye una plantilla con la política de cuentas (contraseñas complejas de mínimo 7 caracteres, vida máxima de 42 días), los Grupos Restringidos para fijar quién está en Administradores "
         "y la auditoría de inicios de sesión exitosos y fallidos, que queda en el log de seguridad.</p>"),
]
