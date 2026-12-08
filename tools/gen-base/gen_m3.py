#!/usr/bin/env python3
import json

def T(t): return {"t": t, "v": True}
def F(t): return {"t": t, "v": False}

S = []  # secciones

S.append({"id": "m3-s1", "titulo": "Herramientas para administrar objetos de AD", "estrellas": 1, "pags": "p3–5", "html": """
<p>Una vez que existe el dominio (M2), hay que darle de alta y mantener miles de objetos: usuarios, grupos, computadoras, OU. La cátedra separa las herramientas en dos familias: gráficas y de línea de comandos.</p>
<div class="tbl"><table><thead><tr><th>Familia</th><th>Herramienta (textual p3)</th></tr></thead><tbody>
<tr><td>Gráficas</td><td>Snap-ins Active Directory Administration · Active Directory Administrative Center</td></tr>
<tr><td>Línea de comandos</td><td>Módulo de Active Directory en Windows PowerShell · Comandos de Directory Service</td></tr>
</tbody></table></div>
<h4>Snap-ins (p4)</h4>
<ul><li>Active Directory Users and Computers</li><li>Active Directory Site and Services</li><li>Active Directory Domains and Trust</li><li>Active Directory Schema</li>
<li>Puede instalar la herramienta <b>RSAT</b> en clientes con Windows Vista, Windows 8, Windows 10 para usar estas herramientas.</li></ul>
<h4>Active Directory Administrative Center (ADAC, p4)</h4>
<p>Es una herramienta que permite:</p>
<ul><li>Crear cuentas de usuarios, grupos, computadoras, unidades organizacionales.</li><li>Conectar a varios dominios usando una sola instancia de la herramienta.</li><li>Hacer búsquedas complejas para recuperar distintos tipos de objetos de la base de datos.</li></ul>
<h4>Línea de comandos (p5)</h4>
<ul><li><b>Windows PowerShell</b> es instalado por defecto al instalar Windows Server 2012, pero el <b>módulo de Active Directory</b> está presente cuando: se instala el rol de Controlador de Dominio, o cuando se instalan las herramientas RSAT.</li>
<li><b>Comandos de Directory Service</b>: <code>dsadd, dsget, dsmod, dsmove, dsquery, dsrm</code>.</li></ul>
<div class="trampa"><b>Así lo toma la cátedra</b><p>Las herramientas nunca aparecieron en los parciales teóricos, pero se presta a un distractor tipo "absoluto inventado": "el módulo AD de PowerShell viene en cualquier Windows Server 2012". Falso: PowerShell sí viene por defecto, el <i>módulo de AD</i> sólo aparece con el rol de DC o con RSAT.</p></div>
"""})

S.append({"id": "m3-s2", "titulo": "Cuentas de usuario: qué son y qué permiten", "estrellas": 3, "pags": "p6", "html": """
<p>El problema: el servidor tiene que saber <b>quién</b> pide cada cosa para decidir si se la da. La cuenta de usuario es esa identidad, y sobre ella se cuelga todo lo que se permite o se niega.</p>
<div class="def"><b>Usuario</b><p>Un usuario es un objeto de AD DS que en general identifica a una persona o a un proceso.</p><span class="src">M3 p6</span></div>
<div class="def"><b>Qué se puede hacer con la cuenta de usuario</b><p>Con la cuenta de usuario se puede: Permitir o Denegar permisos de logeo sobre una computadora o servidor, Permitir o Denegar accesos a servicios o procesos, Permitir o Denegar accesos a objetos de AD DS, archivos, impresoras, carpetas compartidas, etc.</p><span class="src">M3 p6</span></div>
<p>Para crear cuentas de usuario se pueden usar <b>cualquiera de las herramientas descriptas anteriormente</b> (snap-ins, ADAC, PowerShell, comandos ds).</p>
<h4>La lista de p6 desarmada (así la vas a reconocer en el múltiple choice)</h4>
<div class="tbl"><table><thead><tr><th>Sobre qué</th><th>Qué permite</th><th>Cómo lo disfraza el parcial</th></tr></thead><tbody>
<tr><td>Logeo sobre una computadora o servidor</td><td>Permitir <b>y</b> denegar</td><td>"iniciar sesión en un servidor desde un escritorio remoto"; "desde qué equipo cliente y en qué horas" (eso último es p7: Log on to / Log on hours)</td></tr>
<tr><td>Servicios o procesos</td><td>Permitir <b>y</b> denegar</td><td>"asignar privilegios en un servidor, como así también denegar el acceso a servicios y procesos"</td></tr>
<tr><td>Objetos de AD DS, archivos, impresoras, carpetas compartidas</td><td>Permitir <b>y</b> denegar</td><td>"permisos NTFS sobre una carpeta / sobre un archivo / de carpeta compartida"</td></tr>
</tbody></table></div>
<h4>Lo que muestra la captura de p6 (ADAC, "Create User")</h4>
<p>Transcripto de la imagen: secciones <i>Account, Organization, Member Of, Password Settings, Profile, Policy, Silo</i>. En Account: First name, Middle initials, Last name, Full name, User UPN logon, User SamAccountName logon, Password / Confirm password, "Create in: CN=Users,DC=clase,DC=net", <i>Protect from accidental deletion</i>, <i>Log on hours…</i>, <i>Log on to…</i>; <i>Account expires: Never / End of</i>; Password options: <i>User must change password at next log on</i> u <i>Other password options</i> (Smart card is required for interactive log on, Password never expires, User cannot change password). En Organization: Display name, Office, E-mail, Web page, Job title, Department, Company, Manager.</p>
<div class="trampa"><b>Así lo toma la cátedra</b><p>P25-T1 y P25-T2, pregunta 8, ambas sobre "cuenta de usuario". Mecánica: la primera mitad es textual de p6 y la segunda la confirma ("como así también…", verdadera) o la anula ("pero no…", falsa). Ejemplos reales:</p>
<ul><li>V: "permite asignar privilegios en un servidor, <b>como así también</b> permite denegar el acceso a servicios y procesos".</li>
<li>F: "…<b>pero no</b> permite denegar el acceso a servicios y procesos" (p6 dice Permitir <i>o Denegar</i>).</li>
<li>F: "permite asignar permisos NTFS sobre una carpeta, <b>pero no</b> permite asignar permisos de carpeta compartida" (p6 incluye carpetas compartidas) y "…<b>pero no</b> sobre un archivo" (p6 incluye archivos).</li>
<li>F: "puede no expirar nunca, y <b>no puede ser deshabilitada</b> por el usuario Administrator, sólo modificada o borrada" (restricción inventada). V: "puede ser deshabilitada por el usuario Administrator".</li></ul>
<p>Regla para leerlos: en p6 <b>todo</b> va de a pares "Permitir o Denegar". Cualquier "pero no" que niegue uno de los recursos de la lista es falso.</p></div>
<div class="agregado"><b>Agregado</b><p>El material no dice en una línea que una cuenta se puede deshabilitar, pero sí lo muestra: el cmdlet <code>Disable-ADAccount</code> ("Disables a user account", M3 p26) y la plantilla del TP2, que se crea con "Account is disabled". Es lo que necesitás para justificar que "no puede ser deshabilitada" es falso.</p></div>
"""})

S.append({"id": "m3-s3", "titulo": "Cuentas de usuario: atributos", "estrellas": 3, "pags": "p7", "html": """
<p>El problema: no alcanza con saber quién es el usuario; hay que acotar <b>cuándo</b>, <b>desde dónde</b> y <b>hasta qué fecha</b> puede entrar, y dónde quedan sus archivos. Eso se hace con atributos de la cuenta.</p>
<p>"Algunos atributos de cuentas de usuario a configurar" (p7, textual):</p>
<div class="tbl"><table><thead><tr><th>Atributo</th><th>Qué controla</th></tr></thead><tbody>
<tr><td><b>Log on hour</b></td><td>En qué horas del día puede iniciar sesión (en la captura de p6: "Log on hours…").</td></tr>
<tr><td><b>Log on to</b></td><td>Desde qué equipos puede iniciar sesión.</td></tr>
<tr><td><b>Account Expires</b></td><td>Si la cuenta vence: en la captura de p6, <i>Never</i> o <i>End of</i> (una fecha).</td></tr>
<tr><td><b>User must change password at next log on</b></td><td>Obliga a cambiar la contraseña en el próximo inicio de sesión.</td></tr>
<tr><td><b>Smart Card is required for interactive log on</b></td><td>Exige tarjeta inteligente para el inicio de sesión interactivo.</td></tr>
<tr><td><b>Organization</b></td><td>Datos de la organización (en p6: Job title, Department, Company, Manager…).</td></tr>
<tr><td><b>Member of</b></td><td>Los grupos de los que la cuenta es miembro.</td></tr>
<tr><td><b>Profiles</b></td><td>Profile path, Logon script, Home Folder (abajo).</td></tr>
</tbody></table></div>
<div class="def"><b>Profile path</b><p>Permite guardar el camino en el servidor, dónde se almacenará el escritorio, y de esta forma poder contar con el mismo desde cualquier estación en la que se logee.</p><span class="src">M3 p7</span></div>
<div class="def"><b>Logon script</b><p>Permite indicar el camino en el servidor, dónde se guardaran scripts que se ejecutaran en el momento del logon.</p><span class="src">M3 p7</span></div>
<div class="def"><b>Home Folder</b><p>Para guardar documentos u otro tipo de archivos en el servidor.</p><span class="src">M3 p7</span></div>
<div class="tbl"><table><thead><tr><th>Se confunden</th><th>Diferencia</th></tr></thead><tbody>
<tr><td>Profile path vs Home Folder</td><td>Profile path = dónde vive el <b>escritorio</b> (perfil) para tenerlo en cualquier estación. Home Folder = dónde guarda sus <b>documentos</b>.</td></tr>
<tr><td>Logon script vs Profile path</td><td>Logon script = camino de <b>scripts</b> que se ejecutan al logon. No guarda nada del usuario.</td></tr>
<tr><td>Log on hour vs Log on to</td><td>Hour = <b>cuándo</b>; to = <b>desde qué equipo</b>.</td></tr>
<tr><td>Account Expires vs "must change password"</td><td>Expires = la cuenta deja de servir en una fecha. Must change = sólo fuerza un cambio de contraseña.</td></tr>
</tbody></table></div>
<div class="ej"><b>Ejemplo</b><p>Un pasante contratado hasta el 31/12 que trabaja de 8 a 13 en la PC de mesa de entradas: Account Expires = End of 31/12; Log on hours = 8 a 13; Log on to = sólo esa PC. En el TP2 la plantilla de usuario usa Home Folder <code>\\\\SRV01\\OficinaXCarpetasPersonales\\%username%</code> y al copiarla cada usuario hereda su carpeta personal.</p></div>
<div class="trampa"><b>Así lo toma la cátedra</b><p>La opción verdadera que se repite en los dos temas de 2025: "permite configurar desde qué equipo cliente y en cuáles horas del día se puede logear al dominio" = Log on to + Log on hour. Y "puede no expirar nunca" es verdadero (Account expires: Never); lo que hace falsa a esa opción en P25-T1 es lo que viene después del conector.</p></div>
"""})

S.append({"id": "m3-s4", "titulo": "Perfiles administrados con políticas de grupo", "estrellas": 1, "pags": "p8", "html": """
<p>El problema: configurar el Profile path usuario por usuario no escala. Con una GPO se redirigen las carpetas de todos los usuarios de una OU de una sola vez.</p>
<ul><li>Usando políticas de grupo, se pueden redirigir las carpetas de todos los usuarios que se encuentran en una Unidad Organizacional en la que se aplica la política.</li>
<li>Se configura desde <code>User configuration\\Policies\\Windows Settings</code>:</li>
<li>Carpetas: App Data, Desktop, Start Menu, Document, Pictures, Music, Videos, Favorites, Contacts, Download, Link, Search, Saved Games.</li></ul>
<div class="tbl"><table><thead><tr><th></th><th>Atributo de cuenta (p7)</th><th>GPO (p8)</th></tr></thead><tbody>
<tr><td>Alcance</td><td>Una cuenta</td><td>Todos los usuarios de la OU donde se aplica</td></tr>
<tr><td>Dónde se configura</td><td>Propiedades del usuario (Profiles)</td><td>User configuration\\Policies\\Windows Settings</td></tr>
</tbody></table></div>
<div class="agregado"><b>Agregado</b><p>La rama es de <i>User</i> configuration, no de <i>Computer</i> configuration: la redirección sigue al usuario. Las GPO se ven en el M6.</p></div>
"""})

S.append({"id": "m3-s5", "titulo": "Cuentas de grupos: tipos", "estrellas": 3, "pags": "p9", "html": """
<p>El problema: asignar permisos usuario por usuario es inmanejable. Se agrupan las cuentas y se le da el permiso al grupo. Pero no todo grupo sirve para eso: el <b>tipo</b> define si puede recibir permisos.</p>
<div class="def"><b>Grupos de Distribución</b><p>Usados con aplicaciones de Mail, no se les puede asignar permisos. (Cuadro de la diapositiva: "No pueden ser usados para dar permisos. Lo usan aplicaciones como el correo electrónico.")</p><span class="src">M3 p9</span></div>
<div class="def"><b>Grupos de Seguridad</b><p>Se usan para otorgar permisos, y se pueden usar con aplicaciones de Mail. (Cuadro: "Se usan para dar permisos de acceso. También pueden usarse para aplicaciones de correo electrónico.")</p><span class="src">M3 p9</span></div>
<div class="tbl"><table><thead><tr><th></th><th>Distribución</th><th>Seguridad</th></tr></thead><tbody>
<tr><td>¿Recibe permisos (NTFS, carpeta compartida, delegación)?</td><td><b>No</b></td><td>Sí</td></tr>
<tr><td>¿Sirve para correo?</td><td>Sí (es su uso)</td><td><b>Sí, también</b></td></tr>
</tbody></table></div>
<p><b>Tipo ≠ ámbito.</b> El tipo responde "¿puede recibir permisos?". El ámbito (sección siguiente) responde "¿quién puede ser miembro y dónde se le pueden dar permisos?". Un grupo tiene las dos cosas a la vez: "grupo de seguridad global", "grupo de distribución universal".</p>
<div class="trampa"><b>Así lo toma la cátedra</b><p>MOD 6c (pide falsas): "Al grupo de <b>distribución</b> Global 'Vendedores Globales' le puedo asignar permisos NTFS…, mientras que al grupo de <b>seguridad</b> Global 'Mecánicos Globales' le puedo asignar permisos NTFS y permisos de carpeta compartida". La segunda mitad es verdadera; la primera no, porque a un grupo de distribución no se le pueden asignar permisos. Es falsa entera. Ojo con el otro error típico: "el de seguridad no sirve para mail" (sí sirve).</p></div>
"""})

S.append({"id": "m3-s6", "titulo": "Ámbito de alcance de los grupos", "estrellas": 3, "pags": "p10, p12", "html": """
<p>El problema: en un bosque con varios dominios, hay que decidir qué cuentas pueden entrar en un grupo y en qué recursos se lo puede usar. El <b>ámbito</b> fija las dos cosas: <b>miembros</b> y <b>alcance de los permisos</b>.</p>
<h4>La tabla de la cátedra (p12, imagen "Group Scope Possibilities Summarized", transcripta)</h4>
<div class="tbl"><table><thead><tr><th>Group Scope</th><th>Members from Same Domain</th><th>Members from Domain in Same Forest</th><th>Members from Trusted External Domain</th><th>Can be Assigned Permissions to Resources</th></tr></thead><tbody>
<tr><td>Local</td><td>U, C, GG, DLG, UG and local users</td><td>U, C, GG, UG</td><td>U, C, GG</td><td>On the local computer only</td></tr>
<tr><td>Domain Local</td><td>U, C, GG, DLG, UG</td><td>U, C, GG, UG</td><td>U, C, GG</td><td>Anywhere in the domain</td></tr>
<tr><td>Universal</td><td>U, C, GG, UG</td><td>U, C, GG, UG</td><td>N/A</td><td>Anywhere in the forest</td></tr>
<tr><td>Global</td><td>U, C, GG</td><td>N/A</td><td>N/A</td><td>Anywhere in the domain or a trusted domain</td></tr>
</tbody></table></div>
<p>Referencias de la diapositiva: U = User, C = Computer, GG = Global Group, DLG = Domain Local Group, UG = Universal Group. Pie: "Minimum Requirement Windows 2003 Domain and Forest Levels".</p>
<h4>La misma tabla leída en castellano</h4>
<div class="tbl"><table><thead><tr><th>Ámbito</th><th>Miembros</th><th>Dónde recibe permisos</th><th>Para qué</th></tr></thead><tbody>
<tr><td><b>Global</b></td><td>Sólo del <b>mismo dominio</b>: usuarios, computadoras y otros grupos globales.</td><td>En cualquier parte del dominio o de un dominio de confianza.</td><td>Agrupar <b>personas</b> por función (Ventas, Auditores).</td></tr>
<tr><td><b>Local de dominio</b></td><td>Del mismo dominio: U, C, GG, DLG, UG. De otro dominio del bosque: U, C, GG, UG. De un dominio externo de confianza: U, C, GG.</td><td>En cualquier parte del <b>dominio</b> (sólo el suyo).</td><td>Representar un <b>permiso sobre un recurso</b> (Ventas Lectura).</td></tr>
<tr><td><b>Universal</b></td><td>De cualquier dominio del bosque: U, C, GG, UG. De dominios externos: no (N/A).</td><td>En cualquier parte del <b>bosque</b>.</td><td>Juntar grupos globales de <b>varios dominios</b>.</td></tr>
<tr><td>Local (de equipo)</td><td>U, C, GG, DLG, UG y usuarios locales del mismo dominio; U, C, GG, UG del bosque; U, C, GG de externos.</td><td>Sólo en el equipo local.</td><td>Permisos en una sola máquina.</td></tr>
</tbody></table></div>
<p>Dos reglas que se desprenden de la tabla y que la cátedra pide como "alcance y miembros":</p>
<ul><li>Cuanto <b>más cerrado</b> es el ingreso de miembros, <b>más abierto</b> es el uso: el Global sólo acepta miembros de su dominio, pero se lo puede usar en dominios de confianza. El Local de dominio acepta miembros de todos lados, pero sólo se lo usa en su dominio.</li>
<li>Un grupo <b>Local de dominio nunca es miembro de un grupo de otro dominio</b>: DLG aparece sólo en la columna "Same Domain".</li></ul>
<h4>El diagrama de p10 (imagen, transcripta)</h4>
<p>Dos cajas: <i>Domain 1</i> y <i>Domain 2</i>. En cada una, grupos de usuarios arriba → flechas a <b>Global Group</b> → flechas a <b>Domain Local</b> → flechas a recursos (cilindros de base de datos). En Domain 1, un Global Group también apunta a un <b>Universal group</b>. En Domain 2, un Global Group apunta a un Universal group, y ese <b>Universal group apunta a un Domain Local de Domain 2 y a un Domain Local de Domain 1</b>. En Domain 2, un mismo conjunto de usuarios entra en dos Global Groups. Lectura: usuarios → globales → (universales si se cruza de dominio) → locales de dominio → permisos sobre el recurso.</p>
<div class="agregado"><b>Agregado (reglas que la cátedra pide en desarrollo y la tabla sólo da en siglas)</b><p>La membresía de los grupos <b>universales</b> se guarda en el <b>Catálogo Global</b> (M2), que se replica a todo el bosque; por eso se recomienda meter <b>grupos globales</b> dentro de los universales, y no usuarios sueltos: así un alta o baja de usuario no fuerza replicación en todo el bosque. El grupo "Local" de la tabla es el grupo local de un servidor o PC, que no vive en AD DS.</p></div>
<div class="trampa"><b>Así lo toma la cátedra</b><p>P25-T1 D4 (Universal + Incorporado) y P25-T2 D4 (Local de dominio + Global): "alcance, miembros, y diga cómo lo usaría, desarrollando un ejemplo". MOD 3b: "tipos de grupos y su alcance". En múltiple choice esperá cambios de límite (dominio / dominio de confianza / bosque) y cruces de columnas: "el Global admite miembros de otros dominios del bosque" (falso, N/A), "el Universal admite miembros de un dominio externo de confianza" (falso, N/A), "el Local de dominio recibe permisos en todo el bosque" (falso: sólo en el dominio).</p></div>
"""})

S.append({"id": "m3-s7", "titulo": "Estrategia de grupos IGDLP", "estrellas": 3, "pags": "p11", "html": """
<p>El problema: si el permiso se da a usuarios sueltos, cada alta, baja o cambio de puesto obliga a tocar la ACL del recurso. La estrategia de la cátedra encadena los ámbitos para que el permiso se asigne <b>una vez</b> y lo demás se maneje con membresías.</p>
<h4>Diapositiva p11 (imagen "Estrategia de grupos - IGDLP", transcripta)</h4>
<p>Dos árboles (triángulos): <b>clase.net</b> y <b>no-docentes.edu.ar</b>. Las letras en rojo arman la sigla:</p>
<ol><li><b>I</b>dentidades: <i>Usuarios</i> de clase.net.</li>
<li><b>G</b>lobal: los usuarios entran en <i>Ventas (Global)</i>.</li>
<li><b>D</b>ominio <b>L</b>ocal: <i>Ventas (Global)</i> entra en <i>Ventas Lectura (Dominio Local)</i>.</li>
<li><b>P</b>ermisos: sobre la carpeta <i>Documentos de Ventas</i> del servidor, el permiso <i>Permitir Leer</i> se asigna a <i>Ventas Lectura</i>.</li></ol>
<p>Además, en no-docentes.edu.ar: <i>Usuarios</i> → <i>Auditores (Global)</i>, y <i>Auditores (Global)</i> también entra en <i>Ventas Lectura (Dominio Local)</i> de clase.net. O sea: el grupo de dominio local está en el dominio del <b>recurso</b> y acepta grupos globales de su dominio y de otro dominio del bosque.</p>
<div class="tbl"><table><thead><tr><th>Letra</th><th>Qué es</th><th>Ejemplo de la diapositiva</th></tr></thead><tbody>
<tr><td>I</td><td>Identidades (cuentas de usuario)</td><td>Usuarios</td></tr>
<tr><td>G</td><td>Grupo Global por función</td><td>Ventas (Global), Auditores (Global)</td></tr>
<tr><td>DL</td><td>Grupo de Dominio Local por permiso</td><td>Ventas Lectura (Dominio Local)</td></tr>
<tr><td>P</td><td>Permiso sobre el recurso</td><td>Permitir Leer sobre Documentos de Ventas</td></tr>
</tbody></table></div>
<div class="ej"><b>Ejemplo</b><p>Entra un vendedor nuevo: se lo agrega a Ventas (Global) y ya puede leer Documentos de Ventas. Hay que dar lectura a los auditores de otro dominio: Auditores (Global) se agrega a Ventas Lectura. La ACL de la carpeta no se toca en ningún caso.</p></div>
<div class="agregado"><b>Agregado</b><p>En la bibliografía de Microsoft la misma estrategia se llama <b>AGDLP</b> (Accounts, Global, Domain Local, Permissions), y <b>AGUDLP</b> cuando se intercala un grupo Universal entre el Global y el Local de dominio, como en el diagrama de p10. En el examen usá la sigla de la cátedra, IGDLP.</p></div>
"""})

S.append({"id": "m3-s8", "titulo": "Grupos incorporados", "estrellas": 3, "pags": "p13–14", "html": """
<p>El problema: al instalar el dominio ya hacen falta administradores, operadores de backup, de impresión, etc. Windows trae grupos creados de fábrica con esos privilegios, para delegar tareas sin inventarlos.</p>
<div class="def"><b>Grupos Incorporados</b><p>Son grupos que se generan al instalar el Sistema Operativo. En su mayoría tienen privilegios especiales para poder delegar tareas administrativas.</p><span class="src">M3 p13</span></div>
<h4>Tabla de p14 (textual)</h4>
<div class="tbl"><table><thead><tr><th>Grupo</th><th>Ubicación</th></tr></thead><tbody>
<tr><td>Enterprise Admins</td><td>Contenedor de Usuarios del Forest Root Domain</td></tr>
<tr><td>Schema Admins</td><td>Contenedor de Usuarios del Forest Root Domain</td></tr>
<tr><td>Administrators</td><td>Contenedor Built-in de cada Dominio</td></tr>
<tr><td>Domain Admins</td><td>Contenedor Built-in de cada Dominio</td></tr>
<tr><td>Server Operators</td><td>Contenedor Built-in de cada Dominio</td></tr>
<tr><td>Account Operators</td><td>Contenedor Built-in de cada Dominio</td></tr>
<tr><td>Backup Operators</td><td>Contenedor Built-in de cada Dominio</td></tr>
<tr><td>Print Operators</td><td>Contenedor Built-in de cada Dominio</td></tr>
</tbody></table></div>
<p><b>Conteo</b> (mismo razonamiento que los FSMO de M2): Enterprise Admins y Schema Admins existen <b>una sola vez por bosque</b>, en el dominio raíz. Los otros seis existen <b>una vez en cada dominio</b>. Un bosque con 3 dominios tiene 1 Enterprise Admins, 1 Schema Admins y 3 Administrators. No hay nada "por árbol".</p>
<p>Lo que el material dice de alguno de ellos: Enterprise Admins, Domain Admins, Administrators y Account Operators tienen por defecto permiso para agregar cuentas de computadoras en cualquier OU (p17).</p>
<div class="agregado"><b>Agregado (alcance y miembros, que la cátedra pide en P25-T1 D4 y la tabla no trae)</b><p>Enterprise Admins y Schema Admins son de ámbito <b>Universal</b>; su miembro por defecto es el Administrator del dominio raíz. Enterprise Admins administra todo el bosque; Schema Admins puede modificar el esquema. Los grupos del contenedor Builtin (Administrators, Server Operators, Account Operators, Backup Operators, Print Operators) son de ámbito <b>Local de dominio</b>: valen dentro de su dominio. Domain Admins es <b>Global</b> y en una instalación real aparece en el contenedor <i>Users</i> y no en Builtin. La tabla de la cátedra lo pone en Built-in: en el examen citá la tabla, y si tenés lugar aclaralo. Uso de cada uno: Account Operators crea y administra cuentas, Backup Operators hace copias y restauraciones, Print Operators administra impresoras, Server Operators administra servidores del dominio.</p></div>
<div class="trampa"><b>Así lo toma la cátedra</b><p>P25-T1 D4 pide definir el grupo incorporado, con alcance, miembros y un ejemplo. MOD 3c pide "al menos 3 grupos por defecto": sacalos de la tabla. En múltiple choice esperá dos trucos: cambiar la ubicación ("Schema Admins en el Built-in de cada dominio") y mezclar la definición con la de identidades especiales ("sus miembros los controla automáticamente el SO", que es de p15).</p></div>
"""})

S.append({"id": "m3-s9", "titulo": "Grupos de identidades especiales", "estrellas": 3, "pags": "p15", "html": """
<p>El problema: a veces el acceso no depende de <b>quién</b> sos sino de <b>cómo</b> llegaste (te autenticaste, venís por la red, sos anónimo, creaste el archivo). Para eso hay grupos cuyos miembros no elige nadie: los define el sistema en cada momento.</p>
<div class="def"><b>Grupos de Identidades Especiales</b><p>Son grupos especiales cuyos miembros son controlados automáticamente por el Sistema Operativo. Pueden ser utilizados por el Sistema Operativo para otorgar acceso a recursos: basado en el tipo de autenticación o conección; se usan para dar accesos sin basarse en cuentas de usuario.</p><span class="src">M3 p15</span></div>
<p>Algunos grupos de identidades especiales (p15): <b>Anonymous logon · Authenticated users · Everyone · Network · Creator Owner</b>.</p>
<div class="tbl"><table><thead><tr><th></th><th>Incorporados (p13–14)</th><th>Identidades especiales (p15)</th></tr></thead><tbody>
<tr><td>Origen</td><td>Se generan al instalar el SO</td><td>Grupos especiales del SO</td></tr>
<tr><td>Miembros</td><td>Los agrega el administrador</td><td><b>Controlados automáticamente</b> por el SO</td></tr>
<tr><td>Para qué</td><td>Privilegios para delegar tareas administrativas</td><td>Dar acceso a recursos según el tipo de autenticación o conexión</td></tr>
<tr><td>Ejemplos</td><td>Enterprise Admins, Account Operators…</td><td>Everyone, Authenticated users…</td></tr>
</tbody></table></div>
<div class="agregado"><b>Agregado (qué representa cada uno, para MOD 3e "cómo podría utilizarlos")</b><p><b>Anonymous logon</b>: conexiones que entran sin dar usuario ni contraseña. <b>Authenticated users</b>: toda cuenta que se autenticó (del dominio o de un dominio de confianza); deja afuera a los anónimos. <b>Everyone</b>: todos los que acceden, autenticados o invitados. <b>Network</b>: quien accede al recurso por la red, no sentado en la máquina. <b>Creator Owner</b>: representa al que creó el objeto o archivo; se usa en permisos que se heredan, para que cada uno tenga control sobre lo que crea.</p></div>
<div class="ej"><b>Ejemplo (sale de los TPs de la cátedra)</b><p>TP2: la carpeta de carpetas personales se comparte con <i>Full Control</i> a <b>Everyone</b>, y la restricción real queda a cargo de NTFS. TP5: la carpeta <code>C:\\Data</code> se comparte con <i>Change</i> a <b>Authenticated Users</b>, así cualquiera que inició sesión en el dominio llega al recurso y los permisos NTFS de cada subcarpeta (Desarrollo, Marketing, Ventas) deciden el resto.</p></div>
<div class="trampa"><b>Así lo toma la cátedra</b><p>MOD 3d–e: definirlos y dar 2 ejemplos de uso. MOD 6d los mete en una compuesta: "pueden ser usados para controlar dinámicamente el acceso NTFS a las carpetas y archivos, como así también determinar dinámicamente los privilegios de los usuarios". La primera mitad la sostiene p15 (dar acceso a recursos con miembros controlados automáticamente). La segunda (privilegios) no aparece en la diapositiva: leé con cuidado hasta el final. Otro distractor seguro: atribuirles la definición de incorporados ("se generan al instalar el SO y están en Built-in").</p></div>
"""})

S.append({"id": "m3-s10", "titulo": "Cuentas de computadoras y permisos para crearlas", "estrellas": 2, "pags": "p16–17", "html": """
<p>El problema: la PC también es un objeto del dominio. Si cae en el lugar equivocado del árbol, no le llegan las políticas que le corresponden. Hay que decidir dónde se crea y quién puede unirla.</p>
<h4>Cuentas de Computadoras (p16, textual)</h4>
<ul><li>Por defecto se crea un <b>Contenedor</b> para albergar las cuentas de computadoras. <b>El mismo no es una OU.</b> Todas las cuentas de computadoras por defecto se hospedan en este contenedor.</li>
<li>Es aconsejable crear OU para las computadoras y los servidores.</li>
<li>Dividir los servidores <b>por rol</b> y las computadoras <b>por región</b>, y las OU se pueden dividir por tipos de administración.</li>
<li>Con el comando de línea <code>redircmp.exe</code> se puede redireccionar el contenedor de computadoras por defecto hacia una OU creada por el usuario.</li></ul>
<h4>Permisos para crear cuentas de computadoras (p17, textual)</h4>
<ul><li>Un objeto computadora debe existir en el AD DS (<b>no es obligatorio</b>, pero el crear la cuenta de computadora permite asegurar el lugar dónde se crea, y por lo tanto se le aplicarán las políticas de grupo correctas).</li>
<li>Se debe tener apropiados permisos <b>sobre el objeto computadora</b> para que se pueda unir al dominio.</li>
<li>Se debe tener permiso de <b>administrador local</b> sobre la computadora que desea unir, para poder cambiar la membresía del grupo al cual pertenece.</li>
<li>El usuario que agrega la computadora <b>no debe haber alcanzado el máximo número</b> de computadoras que puede unir al dominio.</li>
<li>Por defecto los <b>Enterprise Admins, Domain Admins, Administrators y Account Operators</b> tienen permisos para agregar cuentas de computadoras en cualquier OU. Si es necesario, mediante el <b>asistente de delegación de permisos</b>, se puede delegar el permiso de "Crear objeto computadoras" a cualquier usuario del dominio.</li></ul>
<div class="agregado"><b>Agregado</b><p>El contenedor por defecto se llama <i>Computers</i>. Como no es una OU, no se le pueden vincular GPO: por eso conviene redirigirlo con <code>redircmp.exe</code> a una OU propia. Para usuarios existe el equivalente <code>redirusr.exe</code>, que no está en el material.</p></div>
<div class="trampa"><b>Así lo toma la cátedra</b><p>MOD 3a pide definir "cuenta de usuario, cuenta de computadora y cuenta de grupo". Para la de computadora usá p16 y p18: cuenta como si fuera de usuario (sAMAccountName + password), vive por defecto en un contenedor que no es OU, y sirve para el canal seguro con el DC. Distractores probables: "es obligatorio crear la cuenta antes de unir la PC" (p17 dice que no) y agregar a Server Operators o Backup Operators a la lista de quienes pueden unir equipos.</p></div>
"""})

S.append({"id": "m3-s11", "titulo": "Cuentas de computadoras y canales seguros", "estrellas": 2, "pags": "p18", "html": """
<p>El problema: el DC tiene que confiar en que la PC que le habla es la que dice ser. Para eso la computadora tiene su propia cuenta y contraseña, y con eso arma un canal seguro.</p>
<div class="def"><b>Cuenta de computadora y canal seguro</b><p>Las computadoras tienen cuentas como si fuera una cuenta de usuario, con lo cual tienen un sAMAccountName y password. El nombre de cuenta y la password son usados para generar un canal seguro entre la computadora y el Controlador de Dominio.</p><span class="src">M3 p18</span></div>
<h4>El canal seguro puede romperse en los siguientes casos</h4>
<ol><li>Reinstalación de una computadora: aunque tenga el mismo nombre, genera un nuevo SID y password.</li>
<li>Restaurar una computadora de un viejo backup.</li>
<li>La computadora y el Controlador del Dominio desincronizan la password.</li></ol>
<p>En caso de romperse el canal seguro <b>se debe resetear la password</b>, y se lo puede hacer con distintas herramientas: <b>Active Directory Users and Computers, dsmod.exe, netdom.exe, nltest.exe, Windows PowerShell</b>.</p>
<p>En PowerShell (p28): <code>Test-ComputerSecureChannel</code> "Verifies or repairs the trust relationship between a computer and the domain"; <code>Reset-ComputerMachinePassword</code> "Resets the password for a computer account". Ejemplo de la diapositiva:</p>
<pre class="cmd">Test-ComputerSecureChannel -Repair</pre>
<div class="ej"><b>Ejemplo</b><p>Se restaura una PC con una imagen de hace tres meses. La contraseña de máquina que tiene guardada ya no coincide con la del DC: el canal seguro está roto y los usuarios no pueden iniciar sesión en el dominio desde esa PC. Se resetea la cuenta de computadora (por ADUC o con <code>Test-ComputerSecureChannel -Repair</code>) y vuelve a funcionar.</p></div>
"""})

S.append({"id": "m3-s12", "titulo": "Delegar administración", "estrellas": 2, "pags": "p19", "html": """
<p>El problema: no todos los que administran deben ser Domain Admins. La mesa de ayuda tiene que poder resetear contraseñas de una sucursal sin poder tocar el resto del dominio. Delegar es dar permisos administrativos <b>acotados a una OU</b>.</p>
<h4>Diapositiva p19 (textual)</h4>
<ul><li>Cada objeto (computadoras, usuarios, grupos) tiene un objeto asociado en Active Directory con sus respectivos permisos.</li>
<li>Los permisos de los objetos se llaman <b>ACE (Access Control Entry)</b> y el conjunto de permisos que tiene un objeto está listado en la <b>DACL (Discretionary Access Control List)</b>.</li>
<li>Se pueden utilizar las DACL <b>sobre una OU</b>, para otorgar o denegar permisos para realizar distintas tareas administrativas sobre la OU (p.e. resetear la password de las cuentas de usuario, crear objetos, borrar objetos, etc).</li>
<li>Los permisos son <b>heredados de padres a hijos</b>.</li>
<li>Los permisos pueden ser otorgados a <b>cuentas de usuarios, o grupos</b>.</li>
<li>Los permisos son <b>acumulativos</b>, excepto se otorgue en forma explícita el permiso denegar; en tal caso, <b>vale siempre "denegar"</b>.</li></ul>
<div class="tbl"><table><thead><tr><th>Concepto</th><th>Qué es</th></tr></thead><tbody>
<tr><td>ACE</td><td>Un permiso (una entrada) de un objeto.</td></tr>
<tr><td>DACL</td><td>La lista con todas las ACE del objeto.</td></tr>
<tr><td>Ámbito de aplicación</td><td>La OU sobre la que se aplica la DACL, y por herencia sus hijos.</td></tr>
<tr><td>Combinación</td><td>Se suman, salvo un denegar explícito, que gana siempre.</td></tr>
</tbody></table></div>
<p>Herramienta: el <b>asistente de delegación de permisos</b> (p17 lo usa para delegar "Crear objeto computadoras").</p>
<div class="ej"><b>Ejemplo</b><p>OU <i>OficinaSalta</i>. Se crea el grupo de seguridad global <i>MesaAyuda_Salta</i> y con el asistente de delegación se le otorga "resetear la password de las cuentas de usuario" sobre esa OU. El permiso se hereda a las OU hijas. Si un pasante del grupo tiene además un "denegar" explícito para esa tarea, no puede hacerla, aunque el grupo sí tenga el permiso.</p></div>
<div class="trampa"><b>Así lo toma la cátedra</b><p>R24-T2 D2d: "Delegación de administración: ¿para qué sirve? Ámbito de aplicación." Respuesta: sirve para otorgar o denegar tareas administrativas puntuales (resetear password, crear y borrar objetos) a usuarios o grupos sin hacerlos administradores; el ámbito es la <b>OU</b> (vía su DACL) y, por herencia, sus hijos. MOD 6a habla de "delegar permisos en el contenedor Users": la diapositiva sólo habla de DACL sobre una <b>OU</b>, y p16 avisa que el contenedor por defecto no es una OU. Distractores típicos: "los permisos se heredan de hijos a padres", "son acumulativos aun con denegar explícito", "sólo a grupos".</p></div>
<div class="agregado"><b>Agregado</b><p>"Discretionary" significa que la lista la decide el dueño o el administrador del objeto. Además de la DACL existe la SACL (lista de auditoría), que no está en el material.</p></div>
"""})

S.append({"id": "m3-s13", "titulo": "Automatizar la administración: objetivos y beneficios de la línea de comandos", "estrellas": 1, "pags": "p20–21", "html": """
<p>El problema: dar de alta 300 usuarios a mano en ADUC es lento y lleva a errores. La línea de comandos permite hacerlo de una vez y repetirlo.</p>
<h4>Objetivos (p20)</h4>
<ul><li>Usar herramientas de línea de comandos para automatizar las tareas de administración de Active Directory.</li>
<li>Usar cmdlets Windows PowerShell para automatizar las tareas de administración de Active Directory.</li>
<li>Hacer conjunto de operaciones con Windows PowerShell.</li></ul>
<h4>Beneficios de usarlas (p21)</h4>
<ul><li>Permite realizar conjunto de operaciones en forma rápida, por ejemplo, la creación de cuentas de usuario a "granel".</li>
<li>Permite generar programas con interfaces gráficas personalizadas, dónde al elegir alguna opción (hacer clic sobre un botón) se ejecuta un comando específico.</li>
<li>Permite administrar el Active Directory en instalaciones de Windows Server Core.</li></ul>
<p>Conexión con M1: Server Core no tiene interfaz gráfica, así que para él la línea de comandos es el camino normal.</p>
"""})

S.append({"id": "m3-s14", "titulo": "Herramientas CSVDE y LDIFDE", "estrellas": 1, "pags": "p22–23", "html": """
<p>El problema: cargar o sacar muchos objetos de AD DS desde un archivo. CSVDE usa archivos .csv (una planilla); LDIFDE usa archivos LDIF y además permite modificar y borrar.</p>
<h4>CSVDE (p22, imagen transcripta)</h4>
<p>Diagrama: <code>filename.csv</code> ⇄ <code>csvde.exe</code> ⇄ <b>AD DS</b>. Flecha <i>Export</i> de AD DS al archivo; flecha <i>Import</i> del archivo a AD DS.</p>
<p>"Use csvde to export objects to a .csv file:"</p>
<ul><li><code>-f filename</code></li><li><code>-d RootDN</code></li><li><code>-p SearchScope</code></li><li><code>-r Filter</code></li><li><code>-l ListOfAtrributes</code> (así, con doble r, en la diapositiva)</li></ul>
<p>"Use csvde to create objects from a .csv file:"</p>
<pre class="cmd">csvde -i -f filename -k</pre>
<h4>LDIFDE (p23, imagen transcripta)</h4>
<p>Diagrama: <code>filename.ldif</code> ⇄ <code>ldifde.exe</code> ⇄ <b>AD DS</b> (Export / Import).</p>
<p>"Use ldifde to export objects to a LDIF file:"</p>
<ul><li><code>-f filename</code></li><li><code>-d RootDN</code></li><li><code>-r Filter</code></li><li><code>-p SearchScope</code></li><li><code>-l ListOfAttributes</code></li><li><code>-o ListOfAttributes</code></li></ul>
<p>"Use ldifde to create, modify, or delete objects:"</p>
<pre class="cmd">ldifde -i -f filename -k</pre>
<div class="tbl"><table><thead><tr><th></th><th>CSVDE</th><th>LDIFDE</th></tr></thead><tbody>
<tr><td>Archivo</td><td>.csv</td><td>.ldif</td></tr>
<tr><td>Import</td><td>Sólo <b>crear</b> objetos</td><td><b>Crear, modificar o borrar</b> objetos</td></tr>
<tr><td>Parámetros de export en la diapositiva</td><td>-f, -d, -p, -r, -l</td><td>-f, -d, -r, -p, -l, <b>-o</b></td></tr>
</tbody></table></div>
<div class="agregado"><b>Agregado (las diapositivas no explican las letras; el TP2 Ej. 4 las necesita)</b><p><code>-i</code> = modo import (sin <code>-i</code> exporta). <code>-f</code> = archivo. <code>-k</code> = sigue aunque haya errores (por ejemplo, "el objeto ya existe"). <code>-d</code> = desde qué DN se busca. <code>-p</code> = profundidad de la búsqueda. <code>-r</code> = filtro LDAP. <code>-l</code> = atributos a incluir. <code>-o</code> = atributos a omitir. Para ver la ayuda real, el TP2 usa <code>csvde -h</code>.</p>
<p><b>Formato del CSV: no está en el material.</b> Ni p22 ni el TP2 lo traen (el TP dice "con las indicaciones del profesor"). La forma estándar: la primera línea lleva los nombres de atributo y cada línea siguiente es un objeto. Por ejemplo:</p>
<p><code>DN,objectClass,sAMAccountName,userPrincipalName,givenName,sn,displayName,userAccountControl</code><br><code>"CN=Juan Perez,OU=OficinaSalta,DC=NOAXX,DC=com",user,jperez,jperez@NOAXX.com,Juan,Perez,Juan Perez,514</code></p>
<p>Por qué el TP pide cuentas <b>deshabilitadas</b>: csvde no puede cargar contraseñas, así que los usuarios se crean sin contraseña, y la directiva de contraseñas del dominio no deja habilitar una cuenta así. <code>userAccountControl=514</code> = cuenta normal deshabilitada (512 = habilitada). Después se les pone contraseña y se habilitan, por ejemplo en ADAC (TP2 Ej. 5).</p></div>
"""})

S.append({"id": "m3-s15", "titulo": "Comandos de Active Directory (ds*)", "estrellas": 1, "pags": "p24", "html": """
<p>El problema: hacer altas, bajas y cambios puntuales desde la consola o desde un script, sin PowerShell.</p>
<div class="tbl"><table><thead><tr><th>Herramienta</th><th>Descripción (p24)</th></tr></thead><tbody>
<tr><td>DSadd</td><td>Crea objetos en AD</td></tr>
<tr><td>DSget</td><td>Muestra propiedades de objetos en AD</td></tr>
<tr><td>DSquery</td><td>Consulta por objetos en AD</td></tr>
<tr><td>DSmod</td><td>Modifica objetos en AD</td></tr>
<tr><td>DSrm</td><td>Elimina Objetos en AD</td></tr>
<tr><td>DSmove</td><td>Mueve objetos en AD</td></tr>
</tbody></table></div>
<p>Recuadro de la diapositiva (imagen, transcripta): "Windows Server cuenta con herramientas de línea de comandos que se pueden usar en scripts". Ejemplos:</p>
<p>To modify the department of a user account, type:</p>
<pre class="cmd">Dsmod user "cn=Joe Healy,ou=Managers,dc=adatum,dc=com" -dept IT</pre>
<p>To display the email of a user account, type:</p>
<pre class="cmd">Dsget user "cn=Joe Healy,ou=Managers,dc=adatum,dc=com" -email</pre>
<p>To delete a user account, type:</p>
<pre class="cmd">Dsrm "cn=Joe Healy,ou=Managers,dc=adatum,dc=com"</pre>
<p>To create a new user account, type:</p>
<pre class="cmd">Dsadd user "cn=Joe Healy,ou=Managers,dc=adatum,dc=com"</pre>
<p>Confusión típica: <b>DSget</b> muestra las propiedades de un objeto que ya conocés; <b>DSquery</b> busca objetos que cumplan una condición. En p18, <code>dsmod.exe</code> figura entre las herramientas para resetear la password de una cuenta de computadora.</p>
"""})

S.append({"id": "m3-s16", "titulo": "Windows PowerShell para administrar AD y cmdlets", "estrellas": 1, "pags": "p25–29", "html": """
<p>El problema: lo mismo que con ds*, pero con objetos que se pueden encadenar (query → modificación), que es la base de las operaciones combinadas.</p>
<h4>p25: mapa "Active Directory Powershell" (imagen, transcripta)</h4>
<div class="tbl"><table><thead><tr><th>Bloque</th><th>Cmdlets</th></tr></thead><tbody>
<tr><td>Account Management · Account Lifecycle Management</td><td>New/Get/Set/Remove-ADUser · New/Get/Set/Remove-ADGroup · New/Get/Set/Remove-ADComputer · New/Get/Set/Remove-ADServiceAccount · New/Get/Set/Remove-ADOrganizationalUnit</td></tr>
<tr><td>Account Settings Management</td><td>Search-ADAccount · Disable-ADAccount · Enable-ADAccount · Unlock-ADAccount · Set-ADAccountPassword · Set-ADAccountControl · Clear-ADAccountExpiration · Set-ADAccountExpiration</td></tr>
<tr><td>Group Membership Management</td><td>Add/Get/Remove-ADGroupMember · Add/Get/Remove-ADPrincipalGroupMembership · Get-ADAccountAuthorizationGroup</td></tr>
<tr><td>Managed Service Account Management</td><td>Add/Get/Remove-ADComputerServiceAccount · Install-ADServiceAccount · Uninstall-ADServiceAccount · Reset-ADServiceAccountPassword</td></tr>
<tr><td>Password Policy Management</td><td>New/Get/Set/Remove-ADFineGrainedPasswordPolicy · Add/Get/Remove-ADFineGrainedPasswordPolicySubject · Get-ADUserResultantPasswordPolicy · Get/Set-ADDefaultDomainPasswordPolicy</td></tr>
<tr><td>Topology Management · Domain Controller Management</td><td>Get-ADDomainController · Move-ADDirectoryServer · Move-ADDirectoryServerOperationMasterRole</td></tr>
<tr><td>Password Replication Policy Management</td><td>Add/Get/Remove-ADDomainControllerPasswordReplicationPolicy · Get-ADDomainControllerPasswordReplicationPolicyUsage · Get-ADAccountResultantPasswordReplicationPolicy</td></tr>
<tr><td>Optional Feature Management</td><td>Get-ADOptionalFeature · Enable-ADOptionalFeature · Disable-ADOptionalFeature</td></tr>
<tr><td>Domain and Forest Management</td><td>Get-ADRootDSE · Get-ADDomain · Set-ADDomain · Set-ADDomainMode · Get-ADForest · Set-ADForest · Set-ADForestMode</td></tr>
<tr><td>Directory Object Management</td><td>New/Get/Set/Remove-ADObject · Move-ADObject · Rename-ADObject · Restore-ADObject</td></tr>
<tr><td>Provider cmdlets</td><td>Get-PSProvider · New/Get/Remove-PSDrive · New/Get/Remove-Item · Move-Item · Rename-Item · Get/Set/Remove-ItemProperty · Get-ChildItem · Get-ACL · Set-ACL</td></tr>
</tbody></table></div>
<h4>p26: cuentas de usuario</h4>
<div class="tbl"><table><thead><tr><th>Cmdlet</th><th>Description</th></tr></thead><tbody>
<tr><td>New-ADUser</td><td>Creates user accounts</td></tr><tr><td>Set-ADUser</td><td>Modifies properties of user accounts</td></tr><tr><td>Remove-ADUser</td><td>Deletes user accounts</td></tr>
<tr><td>Set-ADAccountPassword</td><td>Resets the password of a user account</td></tr><tr><td>Set-ADAccountExpiration</td><td>Modifies the expiration date of a user account</td></tr>
<tr><td>Unlock-ADAccount</td><td>Unlocks a user account after it has become locked after too many incorrect login attempts</td></tr>
<tr><td>Enable-ADAccount</td><td>Enables a user account</td></tr><tr><td>Disable-ADAccount</td><td>Disables a user account</td></tr>
</tbody></table></div>
<pre class="cmd">New-ADUser "Sten Faerch" -AccountPassword (Read-Host -AsSecureString "Enter password") -Department IT</pre>
<h4>p27: cuentas de grupo</h4>
<div class="tbl"><table><thead><tr><th>Cmdlet</th><th>Description</th></tr></thead><tbody>
<tr><td>New-ADGroup</td><td>Creates new groups</td></tr><tr><td>Set-ADGroup</td><td>Modifies properties of groups</td></tr><tr><td>Get-ADGroup</td><td>Displays properties of groups</td></tr><tr><td>Remove-ADGroup</td><td>Deletes groups</td></tr>
<tr><td>Add-ADGroupMember</td><td>Adds members to groups</td></tr><tr><td>Get-ADGroupMember</td><td>Displays membership of groups</td></tr><tr><td>Remove-ADGroupMember</td><td>Removes members from groups</td></tr>
<tr><td>Add-ADPrincipalGroupMembership</td><td>Adds group membership to objects</td></tr><tr><td>Get-ADPrincipalGroupMembership</td><td>Displays group membership of objects</td></tr><tr><td>Remove-ADPrincipalGroupMembership</td><td>Removes group membership from an object</td></tr>
</tbody></table></div>
<pre class="cmd">New-ADGroup -Name "CustomerManagement" -Path "ou=managers,dc=adatum,dc=com" -GroupScope Global -GroupCategory Security</pre>
<pre class="cmd">Add-ADGroupMember CustomerManagement -Members "Joe"</pre>
<p>Conexión con la teoría: <code>-GroupScope</code> es el <b>ámbito</b> (Global) y <code>-GroupCategory</code> es el <b>tipo</b> (Security). Son las dos propiedades de p9 y p12.</p>
<p>Diferencia que confunde: <code>Add-ADGroupMember</code> parte del <b>grupo</b> y le agrega miembros; <code>Add-ADPrincipalGroupMembership</code> parte del <b>objeto</b> (usuario, computadora) y lo agrega a grupos.</p>
<h4>p28: cuentas de computadoras</h4>
<div class="tbl"><table><thead><tr><th>Cmdlet</th><th>Description</th></tr></thead><tbody>
<tr><td>New-ADComputer</td><td>Creates new computer accounts</td></tr><tr><td>Set-ADComputer</td><td>Modifies properties of computer accounts</td></tr><tr><td>Get-ADComputer</td><td>Displays properties of computer accounts</td></tr><tr><td>Remove-ADComputer</td><td>Deletes computer accounts</td></tr>
<tr><td>Test-ComputerSecureChannel</td><td>Verifies or repairs the trust relationship between a computer and the domain</td></tr><tr><td>Reset-ComputerMachinePassword</td><td>Resets the password for a computer account</td></tr>
</tbody></table></div>
<pre class="cmd">New-ADComputer -Name LON-SVR8 -Path "ou=marketing,dc=adatum,dc=com" -Enabled $true</pre>
<pre class="cmd">Test-ComputerSecureChannel -Repair</pre>
<h4>p29: unidades organizacionales</h4>
<div class="tbl"><table><thead><tr><th>Cmdlet</th><th>Description</th></tr></thead><tbody>
<tr><td>New-ADOrganizationalUnit</td><td>Creates organizational units</td></tr><tr><td>Set-ADOrganizationalUnit</td><td>Modifies properties of organizational units</td></tr><tr><td>Get-ADOrganizationalUnit</td><td>Views properties of organizational units</td></tr><tr><td>Remove-ADOrganizationalUnit</td><td>Deletes organizational units</td></tr>
</tbody></table></div>
<p>(La tabla de la diapositiva repite al final las filas New-, Set- y Get-ADOrganizationalUnit con la misma descripción.)</p>
<pre class="cmd">New-ADOrganizationalUnit -Name Sales -Path "ou=marketing,dc=adatum,dc=com" -ProtectedFromAccidentalDeletion $true</pre>
<p>En el TP2 se verifica la importación con <code>Get-ADUser -Filter * -SearchBase "ou=OficinaSalta,dc=NOAxx,dc=com"</code> (Get-ADUser está en el mapa de p25, no en la tabla de p26).</p>
"""})

S.append({"id": "m3-s17", "titulo": "Operaciones combinadas y demostración", "estrellas": 1, "pags": "p30–31", "html": """
<p>El problema: cambiarle el departamento a los 120 usuarios de una sucursal sin abrir 120 ventanas.</p>
<div class="def"><b>Operación combinada</b><p>Una operación "combinada" o a "granel", es una simple acción que modifica muchos objetos.</p><span class="src">M3 p30</span></div>
<p>El proceso que define una operación "combinada" es:</p>
<ol><li>Definir un query.</li><li>Modificar los objetos alcanzados por el query.</li></ol>
<p>Se pueden ejecutar operaciones "combinadas" usando: <b>Herramientas Gráficas · Scripts · Herramientas de línea de comandos</b>.</p>
<p>La diapositiva de Demostración (p31) anuncia dos: operaciones combinadas con Herramientas Gráficas y con Windows PowerShell. En el TP2 Ej. 5 está la versión gráfica: seleccionar varios usuarios en ADAC y modificarles una propiedad a todos juntos.</p>
<div class="agregado"><b>Agregado (ejemplo del patrón query → modificar)</b><p>Con los cmdlets del material: <code>Get-ADUser -Filter * -SearchBase "ou=OficinaSalta,dc=NOAxx,dc=com" | Set-ADUser -Department Ventas</code>. El <code>Get-ADUser</code> es el query y el <code>Set-ADUser</code> modifica lo que el query devolvió. El parámetro <code>-Department</code> aparece en el ejemplo de New-ADUser de p26; el uso de la tubería <code>|</code> no está en el material.</p></div>
"""})

intro = """<p>El M2 armó el dominio; el M3 lo llena: usuarios, grupos y computadoras, y quién puede administrarlos. Es la segunda unidad más tomada. Los dos núcleos que se repiten son los <b>grupos</b> (tipo, ámbito, incorporados, identidades especiales: desarrollo en los dos temas de 2025 y en el modelo) y la <b>cuenta de usuario</b> (qué permite y sus atributos: múltiple choice en los dos temas de 2025). Detrás vienen la delegación y las cuentas de computadora. CSVDE, LDIFDE, ds* y cmdlets no se toman en teoría, pero los vas a necesitar para el TP2.</p>"""

conexiones = """<ul>
<li><b>Con M2:</b> OU, dominio, árbol y bosque son los "límites" que aparecen en los ámbitos de grupo. Enterprise Admins y Schema Admins viven en el <i>Forest Root Domain</i>, igual que los FSMO de bosque, y se cuentan igual: uno por bosque, ninguno "por árbol". La membresía de los grupos universales se replica con el Catálogo Global.</li>
<li><b>Con M5:</b> los permisos NTFS y de carpeta compartida son la materia prima de los distractores de "cuenta de usuario" y de "grupo de distribución". La regla de acumulación y "denegar gana" de p19 es la misma lógica que la precedencia de permisos NTFS. Authenticated Users se usa en el TP5.</li>
<li><b>Con M6:</b> la redirección de carpetas (p8) es una GPO de User configuration. El contenedor de computadoras no es una OU (p16), por eso conviene redirigirlo con redircmp.exe. El filtrado de seguridad de GPO usa grupos de seguridad.</li>
<li><b>Con M1:</b> RSAT y Server Core: las herramientas de línea de comandos permiten administrar AD en Server Core (p21).</li>
<li><b>Con TP2:</b> plantilla de usuario con Home Folder (p7), alta masiva con csvde (p22), verificación con Get-ADUser (p25), modificación masiva en ADAC (p30).</li>
</ul>"""

fidelidad = {
 "fuentes": "aaso_mod_3_2026.pdf, diapositivas p2–31 (p1 portada, p32 FIN). Transcriptas desde imagen: p10 (diagrama de ámbitos), p11 (IGDLP), p12 (tabla Group Scope Possibilities Summarized), p22 (CSVDE), p23 (LDIFDE), p25 (mapa Active Directory Powershell, leído a 140 dpi), p26, p27, p28 y p29 (tablas de cmdlets y ejemplos). También se transcribió la parte en imagen de p6 (captura de ADAC 'Create User'), p9 (cuadro de tipos de grupos) y p24 (recuadro de ejemplos ds*, leído a 300 dpi). Ejemplos de uso tomados de los TP2 y TP5. Calibración contra 02-patron-evaluacion (P25-T1, P25-T2, R24-T2, MOD).",
 "agregado": "Marcado en bloques 'agregado': s2, que la cuenta puede deshabilitarse (inferido de Disable-ADAccount p26 y del TP2); s4, User vs Computer configuration; s6, membresía universal en el Catálogo Global y qué es el grupo 'Local'; s7, nombre AGDLP/AGUDLP; s8, ámbito y miembros de los grupos incorporados, su uso, y la aclaración de que Domain Admins es Global y vive en Users (la tabla de la cátedra lo pone en Built-in); s9, significado de cada identidad especial; s10, nombre del contenedor Computers, que no admite GPO, y redirusr.exe; s12, significado de Discretionary y SACL; s14, significado de -i/-k/-d/-p/-r/-l/-o, formato estándar del CSV de csvde y por qué se importan cuentas deshabilitadas (userAccountControl 514); s17, ejemplo de tubería Get-ADUser | Set-ADUser. En las respuestas modelo de desarrollo, los mismos agregados (ámbitos de los incorporados, identidades especiales).",
 "huecos": "El formato del archivo CSV para csvde no aparece en p22 ni en el TP2 ('con las indicaciones del profesor'); se dio en un bloque agregado. Las diapositivas p22 y p23 listan los parámetros sin explicarlos. La diapositiva de Demostración (p31) sólo tiene títulos. No hubo imágenes ilegibles."
}

titulos = [
 ("Objetivo: Administrar cuentas de usuarios con herramientas gráficas", "m3-s2"),
 ("Objetivo: Administrar cuentas de grupos con herramientas gráficas", "m3-s5"),
 ("Objetivo: Administrar cuentas de computadoras con herramientas gráficas", "m3-s10"),
 ("Objetivo: Delegar permisos para administrar objetos de AD DS", "m3-s12"),
 ("Objetivo p20: Usar herramientas de línea de comandos para automatizar la administración de AD", "m3-s13"),
 ("Objetivo p20: Usar cmdlets Windows PowerShell para automatizar la administración de AD", "m3-s16"),
 ("Objetivo p20: Hacer conjunto de operaciones con Windows PowerShell", "m3-s17"),
 ("Título p3–5: Herramientas para Administrar Objetos de Active Directory", "m3-s1"),
 ("Título p6: Cuentas de Usuario", "m3-s2"),
 ("Título p7: Cuentas de Usuario: Atributos", "m3-s3"),
 ("Título p8: Cuentas de Usuarios: Perfiles administrados con Políticas de Grupo", "m3-s4"),
 ("Título p9: Cuentas de Grupos (tipos)", "m3-s5"),
 ("Título p10–11: Ámbito de Alcance de los Grupos [img] (p10 diagrama)", "m3-s6"),
 ("Título p10–11: Ámbito de Alcance de los Grupos [img] (p11 IGDLP)", "m3-s7"),
 ("Título p12: Estrategia para Administrar Grupos [img] (tabla de ámbitos)", "m3-s6"),
 ("Título p13–14: Grupos Incorporados", "m3-s8"),
 ("Título p15: Grupos de Identidades Especiales", "m3-s9"),
 ("Título p16: Cuentas de Computadoras", "m3-s10"),
 ("Título p17: Permisos para Crear Cuentas de Computadoras", "m3-s10"),
 ("Título p18: Cuentas de Computadoras y Canales Seguros", "m3-s11"),
 ("Título p19: Delegar Administración", "m3-s12"),
 ("Título p20: Automatizar la Administración de AD DS", "m3-s13"),
 ("Título p21: Herramientas de Línea de Comandos", "m3-s13"),
 ("Título p22: Herramienta CSVDE [img]", "m3-s14"),
 ("Título p23: Herramienta LDIFDE [img]", "m3-s14"),
 ("Título p24: Comandos de Active Directory", "m3-s15"),
 ("Título p25: Windows PowerShell para Administrar Active Directory [img]", "m3-s16"),
 ("Título p26: Cmdlets para Administrar Cuentas de Usuario [img]", "m3-s16"),
 ("Título p27: Cmdlets para Administrar Cuentas de Grupo [img]", "m3-s16"),
 ("Título p28: Cmdlets para Administrar Cuentas de Computadoras [img]", "m3-s16"),
 ("Título p29: Cmdlets para Administrar Unidades Organizacionales [img]", "m3-s16"),
 ("Título p30: Operaciones Combinadas con Windows PowerShell", "m3-s17"),
 ("Título p31: Demostración", "m3-s17"),
]
auditoria = [{"tema": t, "seccion": s, "estado": "cubierto"} for t, s in titulos]

glosario = [
 ("Cuenta de usuario", "Objeto de AD DS que en general identifica a una persona o a un proceso; permite o deniega logeo, acceso a servicios o procesos, objetos de AD DS, archivos, impresoras y carpetas compartidas.", "m3-s2"),
 ("Log on hour / Log on to", "Atributos de la cuenta: en qué horas del día y desde qué equipos puede iniciar sesión el usuario.", "m3-s3"),
 ("Account Expires", "Atributo que define si la cuenta vence: Never o End of (una fecha).", "m3-s3"),
 ("Profile path", "Camino en el servidor donde se guarda el escritorio del usuario, para tenerlo en cualquier estación.", "m3-s3"),
 ("Logon script", "Camino en el servidor de los scripts que se ejecutan al momento del logon.", "m3-s3"),
 ("Home Folder", "Carpeta en el servidor para guardar documentos u otros archivos del usuario.", "m3-s3"),
 ("Grupo de distribución", "Usado con aplicaciones de mail; no se le pueden asignar permisos.", "m3-s5"),
 ("Grupo de seguridad", "Se usa para otorgar permisos y también sirve para aplicaciones de mail.", "m3-s5"),
 ("Grupo Global", "Miembros sólo del mismo dominio (U, C, GG); recibe permisos en el dominio o en un dominio de confianza.", "m3-s6"),
 ("Grupo Local de dominio", "Admite miembros del dominio, del bosque y de dominios externos de confianza; recibe permisos sólo en su dominio.", "m3-s6"),
 ("Grupo Universal", "Miembros U, C, GG, UG de cualquier dominio del bosque (no de externos); recibe permisos en todo el bosque.", "m3-s6"),
 ("IGDLP", "Estrategia de la cátedra: Identidades en grupos Globales, los Globales en grupos de Dominio Local, y los Permisos al Dominio Local.", "m3-s7"),
 ("Grupo incorporado", "Grupo que se genera al instalar el SO; en su mayoría con privilegios especiales para delegar tareas administrativas.", "m3-s8"),
 ("Forest Root Domain", "Dominio raíz del bosque; en su contenedor de Usuarios están Enterprise Admins y Schema Admins.", "m3-s8"),
 ("Contenedor Built-in", "Contenedor de cada dominio donde están Administrators, Server/Account/Backup/Print Operators (y, según la cátedra, Domain Admins).", "m3-s8"),
 ("Grupo de identidades especiales", "Grupo cuyos miembros controla automáticamente el SO; da acceso según el tipo de autenticación o conexión. Ej.: Everyone, Authenticated users.", "m3-s9"),
 ("Contenedor de computadoras", "Contenedor por defecto donde se crean las cuentas de computadora; no es una OU.", "m3-s10"),
 ("redircmp.exe", "Comando que redirecciona el contenedor de computadoras por defecto hacia una OU creada por el usuario.", "m3-s10"),
 ("Canal seguro", "Conexión segura entre la computadora y el DC, generada con el sAMAccountName y la password de la cuenta de computadora.", "m3-s11"),
 ("ACE", "Access Control Entry: cada permiso de un objeto de AD.", "m3-s12"),
 ("DACL", "Discretionary Access Control List: el conjunto de permisos (ACE) de un objeto; sobre una OU sirve para delegar tareas.", "m3-s12"),
 ("Denegar explícito", "Excepción a la acumulación de permisos: si se otorga en forma explícita, vale siempre denegar.", "m3-s12"),
 ("CSVDE vs LDIFDE", "CSVDE exporta e importa (crea) con archivos .csv; LDIFDE exporta y crea, modifica o borra con archivos LDIF.", "m3-s14"),
 ("Operación combinada", "Una simple acción que modifica muchos objetos: definir un query y modificar los objetos alcanzados.", "m3-s17"),
]
glosario = [{"termino": a, "def": b, "seccion": c} for a, b, c in glosario]

Q = []
def q(sec, tema, pide, sobre, ops, exp):
    Q.append({"id": f"m3-q{len(Q)+1:02d}", "seccion": sec, "tema": tema, "pide": pide, "sobre": sobre, "opciones": ops, "explicacion": exp})

# ---------------- GRUPOS (14) ----------------
q("m3-s5", "Tipos de grupos", "verdaderas", "los tipos de grupos en AD DS", [
 T("Un grupo de seguridad se usa para otorgar permisos, como así también puede usarse con aplicaciones de correo electrónico."),
 F("Un grupo de distribución se usa con aplicaciones de mail, como así también para asignar permisos NTFS sobre carpetas."),
 T("A un grupo de distribución no se le pueden asignar permisos, aunque lo usen aplicaciones como el correo electrónico."),
 F("Un grupo de seguridad se usa para otorgar permisos, pero no puede usarse con aplicaciones de correo electrónico."),
 F("El tipo del grupo (distribución o seguridad) define en qué parte del bosque se le pueden asignar permisos."),
], "M3 p9: los de distribución se usan con mail y no se les pueden asignar permisos; los de seguridad otorgan permisos y también sirven para mail. Por eso son verdaderas la del grupo de seguridad que sirve para las dos cosas y la del grupo de distribución sin permisos. La que le da permisos NTFS al de distribución y la que le niega el mail al de seguridad invierten una mitad de p9. La que dice que el tipo define dónde se asignan permisos confunde tipo con ámbito: eso lo fija el ámbito (p12).")

q("m3-s5", "Tipos de grupos", "falsas", "la asignación de permisos según el tipo de grupo", [
 F("Al grupo de distribución global \"Vendedores Globales\" le puedo asignar permisos NTFS sobre sus carpetas y archivos."),
 T("Al grupo de seguridad global \"Mecánicos Globales\" le puedo asignar permisos NTFS y permisos de carpeta compartida."),
 F("A un grupo de distribución se le pueden dar permisos de carpeta compartida, pero no permisos NTFS sobre los archivos."),
 T("Un grupo de seguridad sirve tanto para dar permisos de acceso como para que una aplicación de correo envíe mails a sus miembros."),
 F("Sólo los grupos de distribución pueden usarse con aplicaciones de correo; los de seguridad son exclusivos para permisos."),
], "Es el ítem MOD 6c desarmado. Por p9, a un grupo de distribución no se le puede asignar ningún permiso, ni NTFS ni de carpeta compartida: son falsas la de Vendedores Globales con NTFS y la que le da permisos de compartida al de distribución. También es falsa la de que sólo los de distribución sirven para mail, porque p9 dice que los de seguridad se pueden usar con aplicaciones de mail. Las de Mecánicos Globales (seguridad) y la del grupo de seguridad que sirve para las dos cosas son verdaderas.")

q("m3-s6", "Ámbito Global", "verdaderas", "los miembros que admite un grupo de ámbito Global", [
 T("Puede tener como miembros usuarios, computadoras y otros grupos globales del mismo dominio."),
 F("Puede tener como miembros usuarios y computadoras de otros dominios del mismo bosque, pero no grupos."),
 F("Puede contener grupos universales del mismo dominio, pero no grupos locales de dominio."),
 F("Puede tener como miembros usuarios de un dominio externo de confianza, pero no computadoras."),
 T("No admite miembros de otros dominios del bosque ni de dominios externos de confianza."),
], "Tabla de p12, fila Global: Same Domain = U, C, GG; Domain in Same Forest = N/A; Trusted External Domain = N/A. Son verdaderas la de usuarios, computadoras y globales del mismo dominio, y la de que no admite miembros de afuera. Los usuarios de otros dominios del bosque no pueden ser miembros (N/A). Tampoco los grupos universales: UG no figura en la columna del mismo dominio. Y los usuarios de dominios externos de confianza tampoco (N/A). Las que admiten esos miembros son falsas.")

q("m3-s6", "Ámbito Universal", "verdaderas", "los grupos de ámbito Universal", [
 T("Se les pueden asignar permisos sobre recursos en cualquier parte del bosque."),
 T("Admiten usuarios, computadoras, grupos globales y universales de cualquier dominio del mismo bosque."),
 F("Admiten usuarios, computadoras y grupos globales de un dominio externo de confianza."),
 F("Pueden contener grupos locales de dominio del mismo dominio, como así también grupos globales."),
 F("Sólo se les pueden asignar permisos en el dominio donde se crearon, igual que a un Local de dominio."),
], "Tabla de p12, fila Universal: Same Domain y Same Forest = U, C, GG, UG; Trusted External Domain = N/A; Permissions = Anywhere in the forest. Son verdaderas la de permisos en todo el bosque y la de miembros de cualquier dominio del bosque. La de miembros de un dominio externo de confianza es falsa (N/A). La de grupos locales de dominio también: DLG no está entre los miembros del Universal. La de permisos sólo en el dominio describe al Local de dominio, no al Universal.")

q("m3-s6", "Ámbito Local de dominio", "falsas", "los grupos de ámbito Local de dominio", [
 T("Admiten usuarios, computadoras y grupos globales, locales de dominio y universales de su mismo dominio."),
 T("Admiten usuarios, computadoras y grupos globales que provienen de un dominio externo de confianza."),
 F("Admiten grupos locales de dominio de otro dominio del bosque, como así también sus grupos universales."),
 F("Se les pueden asignar permisos sobre recursos en cualquier parte del bosque."),
 T("Se les pueden asignar permisos sobre recursos en cualquier parte de su dominio."),
], "Tabla de p12, fila Domain Local: Same Domain = U, C, GG, DLG, UG; Same Forest = U, C, GG, UG; Trusted External = U, C, GG; Permissions = Anywhere in the domain. La de grupos locales de dominio de otro dominio es falsa: DLG sólo se acepta del mismo dominio, aunque los universales del bosque sí entran (la conjunción la hace falsa). La de permisos en todo el bosque es falsa porque eso es del Universal. Las otras tres repiten la tabla y son verdaderas.")

q("m3-s6", "Alcance de permisos por ámbito", "verdaderas", "dónde se le pueden asignar permisos a un grupo según su ámbito", [
 T("A un grupo Global, en cualquier parte del dominio o de un dominio de confianza."),
 F("A un grupo Local de dominio, en cualquier parte del dominio o de un dominio de confianza."),
 T("A un grupo Universal, en cualquier parte del bosque."),
 F("A un grupo Global, sólo en el equipo local donde fue creado."),
 T("A un grupo Local (de equipo), sólo en el equipo local."),
], "Columna 'Can be Assigned Permissions to Resources' de p12: Local = on the local computer only; Domain Local = anywhere in the domain; Universal = anywhere in the forest; Global = anywhere in the domain or a trusted domain. La del Local de dominio con dominios de confianza le pone el alcance del Global: es falsa. La del Global sólo en el equipo local le pone el alcance del grupo Local: también es falsa. Las otras tres coinciden con la tabla.")

q("m3-s6", "Diagrama de ámbitos", "falsas", "el diagrama de ámbitos de grupos con dos dominios de la cátedra", [
 T("Los usuarios se agrupan primero en grupos globales de su propio dominio."),
 T("Los permisos sobre los recursos se asignan a los grupos locales de dominio."),
 T("Un grupo universal de un dominio puede ser miembro de un grupo local de dominio de otro dominio."),
 F("Los usuarios de un dominio se agregan directamente a los grupos globales del otro dominio."),
 F("Los grupos globales reciben los permisos sobre los recursos, y los locales de dominio agrupan a los usuarios."),
], "Diagrama de p10: en cada dominio, usuarios → Global Group → Domain Local → recurso; en Domain 2, un Universal group apunta a Domain Local de los dos dominios. Por eso son verdaderas las de usuarios en globales de su dominio, permisos en los locales de dominio y universal en un local de dominio de otro dominio. Es falsa la de usuarios en globales del otro dominio: p12 dice que el Global no acepta miembros de otro dominio (N/A). También es falsa la que invierte los papeles de global y local de dominio.")

q("m3-s7", "IGDLP", "verdaderas", "la estrategia de grupos IGDLP de la cátedra", [
 T("La sigla responde a Identidades, Global, Dominio Local y Permisos."),
 T("En el ejemplo, el grupo global Ventas es miembro del grupo de dominio local Ventas Lectura."),
 F("En el ejemplo, el permiso Permitir Leer sobre Documentos de Ventas se asigna al grupo global Ventas."),
 T("Auditores (Global), de no-docentes.edu.ar, también es miembro de Ventas Lectura, que está en clase.net."),
 F("Los usuarios se colocan en el grupo de dominio local, y luego éste se incluye dentro del grupo global."),
], "Diapositiva p11: Identidades (Usuarios) → Ventas (Global) → Ventas Lectura (Dominio Local) ← Permisos (Permitir Leer sobre Documentos de Ventas); y Auditores (Global) de no-docentes.edu.ar también entra en Ventas Lectura. La que pone el permiso en el grupo global es falsa: el permiso va al de dominio local. La que mete a los usuarios en el local de dominio y a éste dentro del global invierte el orden: un global no puede contener grupos locales de dominio (p12). Las otras tres son la lectura literal de la imagen.")

q("m3-s7", "IGDLP", "falsas", "la estrategia IGDLP", [
 T("El permiso sobre el recurso se asigna una sola vez y después el acceso se maneja con membresías de grupos."),
 F("Para dar lectura a los auditores de otro dominio, hay que asignar el permiso a cada usuario auditor."),
 T("Las identidades (cuentas de usuario) se agrupan en grupos globales según su función."),
 F("El grupo de dominio local se crea en el dominio de los usuarios, no en el dominio del recurso."),
 F("La G de IGDLP alude al grupo Global y la P alude a los Perfiles (Profile path) de los usuarios."),
], "En p11 el permiso Permitir Leer se da una vez, a Ventas Lectura, y Auditores (Global) se agrega como miembro: no se tocan permisos por usuario. Por eso es falsa la de asignar el permiso a cada auditor. Ventas Lectura está en clase.net, el dominio del servidor con Documentos de Ventas: es falsa la de crearlo en el dominio de los usuarios (los auditores son de no-docentes.edu.ar). La P es de Permisos, no de Perfiles: el Profile path es un atributo de la cuenta (p7). Las otras dos son verdaderas.")

q("m3-s8", "Grupos incorporados", "verdaderas", "los grupos incorporados", [
 T("Se generan al instalar el sistema operativo."),
 T("En su mayoría tienen privilegios especiales para poder delegar tareas administrativas."),
 F("Sus miembros son controlados automáticamente por el sistema operativo según el tipo de conexión."),
 T("Enterprise Admins y Schema Admins se ubican en el contenedor de Usuarios del Forest Root Domain."),
 F("Se generan al instalar el sistema operativo, pero no sirven para delegar tareas administrativas."),
], "M3 p13: se generan al instalar el SO y en su mayoría tienen privilegios especiales para delegar tareas administrativas. La tabla de p14 ubica Enterprise Admins y Schema Admins en el contenedor de Usuarios del Forest Root Domain. La de miembros controlados automáticamente según la conexión es la definición de los grupos de identidades especiales (p15), no de los incorporados. La de 'no sirven para delegar' contradice la segunda línea de p13.")

q("m3-s8", "Ubicación de los incorporados", "falsas", "la ubicación de los grupos incorporados según la tabla de la cátedra", [
 T("Administrators se ubica en el contenedor Built-in de cada dominio."),
 F("Schema Admins se ubica en el contenedor Built-in de cada dominio."),
 T("Enterprise Admins se ubica en el contenedor de Usuarios del Forest Root Domain."),
 T("Backup Operators y Print Operators se ubican en el contenedor Built-in de cada dominio."),
 T("Account Operators y Server Operators se ubican en el contenedor Built-in de cada dominio."),
], "Tabla de p14: Enterprise Admins y Schema Admins → contenedor de Usuarios del Forest Root Domain. Administrators, Domain Admins, Server Operators, Account Operators, Backup Operators y Print Operators → contenedor Built-in de cada dominio. La única falsa es la que pone Schema Admins en el Built-in de cada dominio: existe una sola vez, en el dominio raíz del bosque. Las demás coinciden con la tabla. Ojo: acá hay una sola correcta, y elegir otra anula la respuesta.")

q("m3-s8", "Conteo de incorporados", "verdaderas", "los grupos incorporados en un bosque con un árbol de tres dominios", [
 T("Hay un solo grupo Enterprise Admins, ubicado en el dominio raíz del bosque."),
 F("Hay tres grupos Schema Admins, uno en el contenedor de Usuarios de cada dominio."),
 T("Hay un grupo Administrators en el contenedor Built-in de cada uno de los tres dominios."),
 F("Hay un Enterprise Admins por árbol, como así también un Domain Admins por cada dominio."),
 T("Hay tres grupos Account Operators, uno en el contenedor Built-in de cada dominio."),
], "Sale de la columna Ubicación de p14, con el mismo razonamiento que el conteo de FSMO (M2). Enterprise Admins y Schema Admins están en el Forest Root Domain: uno por bosque. Por eso es falsa la de tres Schema Admins. Administrators y Account Operators están en el Built-in de cada dominio: tres de cada uno. La de un Enterprise Admins por árbol es la trampa del 'por árbol': el árbol no es ubicación de ningún grupo de la tabla, y aunque la segunda mitad (Domain Admins por dominio) es cierta, la primera la invalida.")

q("m3-s9", "Identidades especiales", "verdaderas", "los grupos de identidades especiales", [
 T("Sus miembros son controlados automáticamente por el sistema operativo."),
 T("El sistema operativo puede usarlos para otorgar acceso a recursos según el tipo de autenticación o conexión."),
 F("Se generan al instalar el sistema operativo y se ubican en el contenedor Built-in de cada dominio."),
 F("Es el administrador quien decide qué usuarios son miembros, como en cualquier grupo de seguridad."),
 T("Se usan para dar accesos sin basarse en cuentas de usuario."),
], "M3 p15: miembros controlados automáticamente por el SO; se usan para otorgar acceso a recursos basado en el tipo de autenticación o conexión, y para dar accesos sin basarse en cuentas de usuario. La de 'se generan al instalar el SO y están en Built-in' mezcla la definición de grupos incorporados (p13–14). La de que el administrador elige los miembros contradice el 'controlados automáticamente'.")

q("m3-s9", "Ejemplos de identidades especiales", "falsas", "los ejemplos de grupos de identidades especiales", [
 T("Anonymous logon, Authenticated users y Everyone son grupos de identidades especiales."),
 T("Network y Creator Owner son grupos de identidades especiales."),
 F("Authenticated users y Account Operators son grupos de identidades especiales."),
 F("Everyone es un grupo incorporado que se ubica en el contenedor Built-in de cada dominio."),
], "La lista de p15 es Anonymous logon, Authenticated users, Everyone, Network y Creator Owner: las dos primeras afirmaciones son verdaderas. La de Account Operators es falsa: es un grupo incorporado del contenedor Built-in (p14), aunque Authenticated users sí sea identidad especial (una mitad falsa invalida la conjunción). La de Everyone como grupo incorporado de Built-in es falsa: es identidad especial, sus miembros los controla el SO y no está en la tabla de p14.")

# ---------------- CUENTA DE USUARIO (10) ----------------
q("m3-s2", "Cuenta de usuario", "verdaderas", "el objeto de Active Directory \"cuenta de usuario\"", [
 T("Permite asignar permisos sobre una carpeta, como así también permite que el usuario pueda iniciar sesión en un servidor desde un escritorio remoto."),
 F("Permite asignar permisos NTFS sobre una carpeta, pero no permite asignar permisos de carpeta compartida sobre esa misma carpeta."),
 T("Permite asignar privilegios en un servidor, como así también permite denegar el acceso a servicios y procesos."),
 T("Permite configurar desde qué equipo cliente y en cuáles horas del día se puede logear al dominio."),
 F("Puede no expirar nunca, y no puede ser deshabilitada por el usuario Administrator: sólo puede ser modificada o borrada."),
], "Es P25-T1 MC8. Por p6, la cuenta permite o deniega el logeo sobre una computadora o servidor (incluye el escritorio remoto), el acceso a servicios o procesos, y el acceso a archivos y carpetas compartidas. Por eso son verdaderas la de permisos más escritorio remoto y la de privilegios más denegar servicios. La de desde qué equipo y en qué horas es Log on to más Log on hour (p7). La de 'pero no de carpeta compartida' niega un recurso de p6. La del Administrator inventa una restricción: una cuenta se puede deshabilitar (Disable-ADAccount, p26).")

q("m3-s2", "Cuenta de usuario", "verdaderas", "la cuenta de usuario de AD DS", [
 F("Permite asignar permisos sobre una carpeta, pero no permite que el usuario inicie sesión en un servidor desde un escritorio remoto."),
 F("Permite asignar permisos NTFS sobre una carpeta, pero no permite asignar permisos NTFS sobre un archivo."),
 F("Permite asignar privilegios en un servidor, pero no permite denegar el acceso a servicios y procesos."),
 T("Permite restringir el inicio de sesión a ciertas estaciones (Log on to) y a ciertas franjas horarias (Log on hour)."),
 T("Puede ser deshabilitada por el usuario Administrator."),
], "Es P25-T2 MC8, el espejo del Tema 1: los conectores 'pero no' de las tres primeras niegan cosas que p6 permite. El logeo sobre un servidor se puede permitir o denegar, y los archivos y los servicios o procesos figuran en p6 con 'Permitir o Denegar'. Son verdaderas la de Log on to y Log on hour (p7) y la de que el Administrator puede deshabilitar la cuenta (cmdlet Disable-ADAccount de p26; en el TP2 la plantilla se crea con 'Account is disabled').")

q("m3-s2", "Cuenta de usuario: definición", "falsas", "la definición y el uso de la cuenta de usuario", [
 T("Un usuario es un objeto de AD DS que en general identifica a una persona o a un proceso."),
 F("Un usuario es un objeto de AD DS que identifica siempre a una persona; los procesos usan cuentas de computadora."),
 T("Con la cuenta se puede permitir o denegar el acceso a objetos de AD DS, archivos, impresoras y carpetas compartidas."),
 F("Con la cuenta se puede denegar el logeo sobre una computadora, pero no sobre un servidor."),
 F("Para crear cuentas de usuario sólo puede usarse la consola Active Directory Users and Computers."),
], "M3 p6: 'Un usuario es un objeto de AD DS que en general identifica a una persona o a un proceso'. La de 'siempre una persona' cambia el 'en general' por un absoluto y le quita los procesos. p6 habla de logeo 'sobre una computadora o servidor': limitarlo a la computadora es falso. Y p6 cierra con 'se pueden usar cualquiera de las herramientas descriptas' (snap-ins, ADAC, PowerShell, ds*): el 'sólo ADUC' es una restricción inventada. Las otras dos son textuales.")

q("m3-s2", "Cuenta de usuario", "verdaderas", "lo que permite hacer una cuenta de usuario", [
 T("Permite denegarle a un usuario el acceso a una impresora, como así también a una carpeta compartida."),
 F("Permite permitir o denegar el acceso a archivos e impresoras, pero no a los objetos del propio AD DS."),
 T("Puede crearse con cualquiera de las herramientas descriptas: snap-ins, ADAC, PowerShell o comandos ds."),
 F("Permite asignar permisos sobre una carpeta compartida, pero no sobre los archivos que esa carpeta contiene."),
 F("Permite permitir el logeo sobre un servidor, pero denegarlo sólo es posible a través de un grupo."),
], "M3 p6 lista, siempre como 'Permitir o Denegar': logeo sobre computadora o servidor, servicios o procesos, objetos de AD DS, archivos, impresoras y carpetas compartidas. Son verdaderas la de denegar impresora y carpeta compartida, y la de crearla con cualquier herramienta. Son falsas: la que excluye los objetos de AD DS (están en la lista), la que excluye los archivos (están en la lista) y la que dice que la denegación sólo va por grupo (p6 lo permite sobre la cuenta, y p19 dice que los permisos se otorgan a usuarios o grupos).")

q("m3-s3", "Atributos de la cuenta", "verdaderas", "los atributos de la cuenta de usuario", [
 T("Log on hour permite definir en qué horas del día el usuario puede iniciar sesión."),
 T("Log on to permite definir desde qué equipos el usuario puede iniciar sesión."),
 F("Account Expires define cada cuántos días el usuario está obligado a cambiar su contraseña."),
 T("Smart Card is required for interactive log on exige tarjeta inteligente para el inicio de sesión interactivo."),
 T("Member of muestra los grupos de los que la cuenta de usuario es miembro."),
], "Todos son atributos de p7. Log on hour = cuándo; Log on to = desde dónde; Smart Card is required for interactive log on = tarjeta para el logon interactivo; Member of = membresía de grupos. La de Account Expires mezcla dos atributos: Account Expires es la fecha en que vence la cuenta (en la captura de p6, Never o End of), y obligar a cambiar la contraseña es otro atributo, 'User must change password at next log on', que además es para el próximo logon y no cada tantos días.")

q("m3-s3", "Atributos de perfil", "falsas", "los atributos de perfil (Profiles) de la cuenta de usuario", [
 T("Profile path guarda el camino en el servidor donde se almacena el escritorio, para tenerlo desde cualquier estación en la que se logee."),
 F("Logon script guarda el camino en el servidor donde se almacena el escritorio del usuario."),
 T("Logon script indica el camino en el servidor de los scripts que se ejecutan al momento del logon."),
 F("Home Folder indica el camino en el servidor de los scripts que se ejecutan al cerrar la sesión."),
 T("Home Folder sirve para guardar documentos u otro tipo de archivos en el servidor."),
], "M3 p7 define tres atributos de Profiles. Profile path: camino donde se almacena el escritorio, para tenerlo desde cualquier estación. Logon script: camino de los scripts que se ejecutan en el logon. Home Folder: guardar documentos u otros archivos en el servidor. Son falsas la que le asigna a Logon script la función de Profile path, y la que le asigna a Home Folder la de los scripts (además, p7 habla del momento del logon, no del cierre de sesión).")

q("m3-s3", "Configuración de la cuenta", "verdaderas", "la configuración de vencimiento y contraseña de una cuenta de usuario", [
 T("Se puede configurar para que no expire nunca o para que expire en una fecha determinada."),
 T("Se puede exigir que el usuario cambie la contraseña en el próximo inicio de sesión."),
 F("Puede configurarse para que no expire nunca, pero en ese caso ya no puede ser deshabilitada."),
 F("Organization y Member of son atributos de la cuenta de computadora, no de la cuenta de usuario."),
], "Account Expires (p7) tiene, en la captura de ADAC de p6, las opciones Never y End of. 'User must change password at next log on' también es atributo de p7. La de 'no expira nunca, pero ya no puede ser deshabilitada' ata dos cosas que no dependen entre sí: que no venza no impide deshabilitarla (Disable-ADAccount, p26). Organization y Member of figuran en la lista de 'atributos de cuentas de usuario a configurar' de p7, así que la última es falsa.")

q("m3-s2", "Alta de usuario en ADAC", "verdaderas", "el formulario de creación de usuario de Active Directory Administrative Center que muestra la cátedra", [
 T("Desde la sección Account se pueden configurar Log on hours y Log on to."),
 T("Permite marcar la cuenta como protegida contra el borrado accidental."),
 F("Por defecto, la cuenta nueva se crea dentro de la OU Domain Controllers del dominio."),
 T("Incluye opciones de contraseña como User must change password at next log on y Password never expires."),
 F("Los datos de Organization (cargo, departamento, compañía) sólo pueden cargarse con PowerShell."),
], "Sale de la captura 'Create User' de p6. En Account aparecen 'Log on hours…' y 'Log on to…', la casilla 'Protect from accidental deletion' y las opciones 'User must change password at next log on' y 'Password never expires'. El campo 'Create in' dice CN=Users,DC=clase,DC=net: el contenedor Users, no la OU Domain Controllers. La sección Organization del mismo formulario tiene Job title, Department y Company, así que no hace falta PowerShell.")

q("m3-s4", "Perfiles con GPO", "falsas", "los perfiles de usuario administrados con políticas de grupo", [
 T("Con políticas de grupo se pueden redirigir las carpetas de todos los usuarios de la OU en la que se aplica la política."),
 T("La redirección se configura desde User configuration\\Policies\\Windows Settings."),
 F("Se configura desde Computer Configuration\\Policies\\Windows Settings, porque la redirección se aplica al equipo."),
 T("Entre las carpetas que se pueden redirigir están Desktop, Start Menu, Document, Pictures y Favorites."),
 F("La redirección se hace usuario por usuario, editando el atributo Profile path de cada cuenta."),
], "M3 p8: con políticas de grupo se redirigen las carpetas de todos los usuarios de la OU donde se aplica la política; se configura desde User configuration\\Policies\\Windows Settings; lista App Data, Desktop, Start Menu, Document, Pictures, Music, Videos, Favorites, Contacts, Download, Link, Search, Saved Games. Es falsa la de Computer Configuration: la rama es la de usuario. Es falsa la de 'usuario por usuario con Profile path': ese es el atributo individual de p7, y lo que resuelve la GPO es justamente no hacerlo de a uno.")

q("m3-s2", "Cuenta de usuario y permisos", "verdaderas", "la cuenta de usuario y la asignación de permisos", [
 T("Permite asignar permisos NTFS sobre un archivo, como así también permisos de carpeta compartida sobre la carpeta que lo contiene."),
 F("Permite asignar permisos de carpeta compartida, pero no permisos NTFS, que sólo pueden asignarse a grupos."),
 F("Permite asignar permisos sobre una carpeta, pero la cuenta no puede deshabilitarse sin borrarla antes."),
 T("Permite permitir o denegar el acceso del usuario a servicios o procesos de un servidor."),
 F("Permite configurar en qué horas del día puede logearse, pero no desde qué equipo cliente."),
], "p6 incluye archivos y carpetas compartidas entre los accesos que se permiten o deniegan con la cuenta, y también servicios o procesos: son verdaderas la de NTFS más compartida y la de servicios o procesos. La de 'NTFS sólo a grupos' contradice p19: los permisos pueden otorgarse a cuentas de usuarios o grupos. La de no poder deshabilitar sin borrar inventa una restricción (Disable-ADAccount, p26). La de horas sí pero equipo no niega Log on to, que figura en p7 junto a Log on hour.")

# ---------------- DELEGACIÓN (6) ----------------
q("m3-s12", "ACE y DACL", "verdaderas", "la delegación de administración en AD DS", [
 T("Los permisos de los objetos se llaman ACE (Access Control Entry)."),
 T("El conjunto de permisos que tiene un objeto está listado en la DACL (Discretionary Access Control List)."),
 F("Cada permiso de un objeto se llama DACL, y el conjunto de esos permisos se lista en la ACE."),
 T("Las DACL sobre una OU permiten delegar tareas como resetear la password de las cuentas de usuario."),
 F("Los permisos se heredan de hijos a padres: una OU toma los permisos de los objetos que contiene."),
], "M3 p19: los permisos de los objetos se llaman ACE y el conjunto de permisos de un objeto está listado en la DACL; las DACL sobre una OU sirven para otorgar o denegar tareas administrativas (resetear passwords, crear objetos, borrar objetos). La que dice que cada permiso es una DACL y el conjunto es la ACE invierte los dos términos. La herencia va de padres a hijos, no al revés: la de 'hijos a padres' es falsa.")

q("m3-s12", "Reglas de los permisos", "falsas", "los permisos usados para delegar administración", [
 T("Los permisos son heredados de padres a hijos."),
 T("Los permisos pueden ser otorgados a cuentas de usuarios o a grupos."),
 F("Los permisos son acumulativos aun cuando se haya otorgado en forma explícita el permiso denegar."),
 F("Los permisos pueden otorgarse a grupos, pero no a cuentas de usuario individuales."),
 T("Si se otorga en forma explícita el permiso denegar, vale siempre denegar."),
], "M3 p19: heredados de padres a hijos; otorgables a cuentas de usuarios o grupos; acumulativos, excepto que se otorgue en forma explícita el permiso denegar, en cuyo caso vale siempre 'denegar'. La de acumulativos 'aun con denegar explícito' borra la excepción: es falsa. La de 'a grupos pero no a usuarios' contradice la línea que dice usuarios o grupos: también es falsa.")

q("m3-s12", "Denegar explícito", "verdaderas", "este escenario: Juan es miembro de Soporte, que tiene permiso para resetear passwords en la OU Ventas, y de Pasantes, al que se le denegó en forma explícita ese permiso en la misma OU", [
 T("Juan no puede resetear passwords en la OU Ventas, porque con un denegar explícito vale siempre denegar."),
 F("Juan sí puede resetear passwords en Ventas, porque los permisos de sus dos grupos son acumulativos."),
 F("Juan puede resetear passwords en las OU hijas de Ventas, porque la denegación no se hereda a los hijos."),
 T("Si se saca a Juan del grupo Pasantes, pasa a poder resetear passwords en la OU Ventas."),
 T("Un miembro de Soporte que no está en Pasantes puede resetear passwords en Ventas y en sus OU hijas."),
], "Aplica tres reglas de p19. Primero, los permisos son acumulativos salvo un denegar explícito, y en ese caso vale siempre denegar: Juan no puede, y la de 'acumulativos' es falsa. Segundo, los permisos se heredan de padres a hijos, y eso vale también para la denegación: la de 'no se hereda' es falsa. Tercero, se otorgan a usuarios o grupos: al sacar a Juan de Pasantes sólo le queda el permiso de Soporte, y un miembro de Soporte sin denegación puede en Ventas y, por herencia, en sus hijas.")

q("m3-s12", "Ámbito de la delegación", "verdaderas", "el propósito y el ámbito de aplicación de la delegación de administración", [
 T("Cada objeto (computadoras, usuarios, grupos) tiene asociado en AD sus respectivos permisos."),
 T("Con las DACL de una OU se pueden otorgar o denegar tareas administrativas sobre ella, como crear o borrar objetos."),
 F("La delegación se aplica sólo sobre el dominio completo: no puede acotarse a una OU determinada."),
 F("La delegación permite otorgar tareas administrativas sobre una OU, pero no permite denegarlas."),
 F("Por delegación sólo pueden darse permisos de lectura; crear o borrar objetos exige ser Domain Admins."),
], "Responde R24-T2 D2d con p19: cada objeto tiene sus permisos en AD; las DACL de una OU sirven para otorgar o denegar tareas administrativas sobre esa OU (resetear passwords, crear objetos, borrar objetos). El ámbito es la OU, no necesariamente el dominio entero: la de 'sólo el dominio completo' es falsa. La de 'otorgar pero no denegar' niega el 'otorgar o denegar' de la diapositiva. La de 'sólo lectura' contradice los ejemplos de crear y borrar objetos.")

q("m3-s10", "Delegar alta de computadoras", "verdaderas", "quién puede agregar cuentas de computadoras al dominio", [
 T("Por defecto, Enterprise Admins, Domain Admins, Administrators y Account Operators pueden agregarlas en cualquier OU."),
 T("Con el asistente de delegación de permisos se puede delegar \"Crear objeto computadoras\" a cualquier usuario del dominio."),
 F("Por defecto, Server Operators y Backup Operators pueden agregar cuentas de computadoras en cualquier OU."),
 F("El permiso \"Crear objeto computadoras\" sólo puede tenerlo un miembro del grupo Domain Admins."),
 F("Account Operators puede agregar cuentas de computadora, pero sólo en el contenedor por defecto, no en una OU."),
], "M3 p17: por defecto los Enterprise Admins, Domain Admins, Administrators y Account Operators tienen permisos para agregar cuentas de computadoras en cualquier OU, y con el asistente de delegación se puede delegar 'Crear objeto computadoras' a cualquier usuario del dominio. Server Operators y Backup Operators son incorporados (p14) pero no están en esa lista. El 'sólo Domain Admins' contradice la delegación a cualquier usuario. Y a Account Operators la diapositiva le da 'cualquier OU', sin limitarlo al contenedor.")

q("m3-s12", "ACE, DACL y herencia", "falsas", "las ACE, las DACL y la herencia de permisos en AD DS", [
 T("Una ACE es una entrada de permiso de un objeto de Active Directory."),
 T("Un permiso otorgado sobre una OU padre alcanza a las OU hijas por herencia."),
 F("La DACL de un objeto sólo puede contener permisos de denegar; los de otorgar se guardan en la ACE."),
 F("Los permisos delegados sobre una OU se heredan a sus OU hijas, pero no a los usuarios que éstas contienen."),
 T("A un mismo grupo se le pueden otorgar, sobre una misma OU, permisos para resetear passwords y también para crear objetos."),
], "Por p19, la ACE es cada permiso de un objeto y la DACL es el conjunto de permisos del objeto: contiene tanto los de otorgar como los de denegar ('otorgar o denegar'). Por eso es falsa la de que la DACL sólo tiene denegaciones. La herencia es de padres a hijos sin excepción en la diapositiva: la que la corta en los usuarios es una restricción inventada. Como los permisos son acumulativos y pueden darse a grupos, un grupo puede tener varias tareas delegadas: es verdadera.")

# ---------------- COMPUTADORAS (5) ----------------
q("m3-s10", "Contenedor de computadoras", "verdaderas", "las cuentas de computadoras y su ubicación por defecto", [
 T("Por defecto se crea un contenedor para albergar las cuentas de computadoras, y ese contenedor no es una OU."),
 F("Por defecto, las cuentas de computadoras se hospedan en una OU creada al instalar el dominio."),
 T("Con redircmp.exe se puede redireccionar el contenedor de computadoras por defecto hacia una OU creada por el usuario."),
 T("Es aconsejable crear OU para computadoras y servidores, y dividir los servidores por rol y las computadoras por región."),
 F("Con redircmp.exe se redirecciona el contenedor de usuarios por defecto hacia una OU creada por el usuario."),
], "M3 p16: por defecto se crea un contenedor para albergar las cuentas de computadoras, que no es una OU; es aconsejable crear OU para computadoras y servidores, dividiendo servidores por rol y computadoras por región; redircmp.exe redirecciona el contenedor de computadoras por defecto hacia una OU del usuario. La de la OU creada al instalar el dominio es falsa: el contenedor no es una OU. La de redircmp.exe con el contenedor de usuarios es falsa: redircmp es para computadoras (el equivalente para usuarios, redirusr.exe, no está en el material).")

q("m3-s10", "Unir una computadora", "falsas", "los requisitos para crear una cuenta de computadora y unir el equipo al dominio", [
 T("No es obligatorio que el objeto computadora exista antes en AD DS, pero crearlo asegura dónde queda y qué GPO se le aplican."),
 F("Es obligatorio crear la cuenta de computadora en AD DS antes de unir el equipo al dominio."),
 T("Se debe tener permiso de administrador local sobre la computadora que se desea unir al dominio."),
 T("El usuario que agrega la computadora no debe haber alcanzado el máximo de computadoras que puede unir."),
 F("Basta con ser administrador local de la computadora: no hacen falta permisos sobre el objeto computadora en AD."),
], "M3 p17: el objeto computadora 'debe existir… (no es obligatorio, pero…)' permite asegurar el lugar donde se crea y las GPO correctas; hay que tener permisos apropiados sobre el objeto computadora y ser administrador local de la máquina; y el usuario no debe haber llegado al máximo de computadoras que puede unir. La de 'es obligatorio crearla antes' contradice el paréntesis. La de 'basta con ser administrador local' omite el otro requisito: los permisos sobre el objeto computadora.")

q("m3-s11", "Canal seguro", "verdaderas", "las cuentas de computadoras y el canal seguro", [
 T("Las computadoras tienen cuentas como si fueran cuentas de usuario, con un sAMAccountName y una password."),
 T("El nombre de cuenta y la password de la computadora se usan para generar un canal seguro con el controlador de dominio."),
 F("El canal seguro se genera con el nombre y la password del usuario que inicia sesión en esa computadora."),
 F("Las cuentas de computadora tienen sAMAccountName, pero no password: el canal se arma sólo con el SID."),
 T("Si el canal seguro se rompe, se debe resetear la password de la cuenta de computadora."),
], "M3 p18: las computadoras tienen cuentas como si fueran de usuario, con sAMAccountName y password; esos dos datos generan el canal seguro con el DC; si se rompe, se resetea la password. La de 'credenciales del usuario que inicia sesión' es falsa: el canal es de la cuenta de la máquina, no del usuario. La de 'sin password, sólo SID' le quita la password que p18 menciona. El SID aparece en p18 sólo como causa de ruptura al reinstalar.")

q("m3-s11", "Ruptura del canal seguro", "falsas", "las causas por las que se rompe el canal seguro entre una computadora y el DC", [
 T("Reinstalar la computadora, porque aunque tenga el mismo nombre genera un nuevo SID y password."),
 T("Restaurar la computadora desde un backup viejo, aunque se la restaure con el mismo nombre que tenía antes."),
 T("Que la computadora y el controlador de dominio desincronicen la password."),
 F("Cambiarle el nombre de usuario a la cuenta del empleado que trabaja habitualmente en esa computadora."),
 F("Reinstalar la computadora con el mismo nombre no rompe el canal, porque se conserva el mismo SID."),
], "Las tres causas de p18 son reinstalación (aunque tenga el mismo nombre, genera nuevo SID y password), restauración desde un viejo backup y desincronización de la password entre la computadora y el DC. La de reinstalar con el mismo nombre sin romper el canal invierte la primera causa: es falsa. La del cambio de nombre de un usuario es falsa: el canal seguro depende de la cuenta de computadora (sAMAccountName y password de la máquina), no de las cuentas de usuario que la usan.")

q("m3-s11", "Reparar el canal seguro", "verdaderas", "las herramientas para resetear la password de una cuenta de computadora o reparar el canal seguro", [
 T("Puede hacerse desde la consola Active Directory Users and Computers."),
 T("Puede hacerse con dsmod.exe, netdom.exe o nltest.exe."),
 F("Puede hacerse con redircmp.exe, que restablece la relación entre la computadora y el controlador de dominio."),
 T("En PowerShell, Test-ComputerSecureChannel verifica o repara la relación de confianza entre una computadora y el dominio."),
 F("En PowerShell, Reset-ComputerMachinePassword crea una cuenta de computadora nueva dentro de una OU."),
], "M3 p18 lista las herramientas para resetear la password: Active Directory Users and Computers, dsmod.exe, netdom.exe, nltest.exe y Windows PowerShell. En p28, Test-ComputerSecureChannel 'verifies or repairs the trust relationship between a computer and the domain' (ejemplo con -Repair). redircmp.exe existe en el material pero hace otra cosa: redirecciona el contenedor de computadoras por defecto hacia una OU (p16). Reset-ComputerMachinePassword resetea la password de una cuenta de computadora; el que crea cuentas es New-ADComputer.")

# ---------------- HERRAMIENTAS (5) ----------------
q("m3-s1", "Herramientas", "verdaderas", "las herramientas para administrar objetos de Active Directory", [
 T("Active Directory Administrative Center permite conectarse a varios dominios usando una sola instancia de la herramienta."),
 T("Los snap-ins incluyen Active Directory Users and Computers, Site and Services, Domains and Trust y Schema."),
 F("El módulo de Active Directory de PowerShell viene en cualquier Windows Server 2012, aunque no sea DC ni tenga RSAT."),
 T("Se puede instalar RSAT en clientes con Windows Vista, Windows 8 o Windows 10 para usar estas herramientas."),
 F("Active Directory Administrative Center permite crear usuarios y grupos, pero no computadoras ni OU."),
], "p4: los snap-ins son Users and Computers, Site and Services, Domains and Trust y Schema, y se pueden usar desde Vista, 8 o 10 con RSAT. ADAC permite crear usuarios, grupos, computadoras y OU, conectarse a varios dominios con una sola instancia y hacer búsquedas complejas. Por eso es falsa la de 'pero no computadoras ni OU'. p5: PowerShell viene por defecto, pero el módulo de AD sólo está si se instaló el rol de DC o RSAT, así que la del módulo en cualquier servidor también es falsa.")

q("m3-s14", "CSVDE y LDIFDE", "falsas", "las herramientas CSVDE y LDIFDE", [
 T("CSVDE exporta objetos de AD DS a un archivo .csv y permite crear objetos a partir de él."),
 F("CSVDE permite crear, modificar y borrar objetos de AD DS a partir de un archivo .csv."),
 T("LDIFDE permite crear, modificar o borrar objetos a partir de un archivo LDIF."),
 F("LDIFDE trabaja con archivos .csv y CSVDE trabaja con archivos .ldif."),
 T("En las dos herramientas, al exportar, -f indica el nombre del archivo y -d indica el RootDN."),
], "p22: 'Use csvde to export objects to a .csv file' y 'Use csvde to create objects from a .csv file' (csvde -i -f filename -k). p23: 'Use ldifde to export objects to a LDIF file' y 'Use ldifde to create, modify, or delete objects' (ldifde -i -f filename -k). La de CSVDE que crea, modifica y borra le da la capacidad de LDIFDE: CSVDE sólo crea. La que intercambia los formatos es falsa. Las dos listas de export incluyen -f filename y -d RootDN, así que esa es verdadera.")

q("m3-s15", "Comandos ds", "verdaderas", "los comandos de Directory Service", [
 T("DSadd crea objetos en AD y DSrm los elimina."),
 F("DSget consulta por objetos en AD y DSquery muestra las propiedades de un objeto."),
 T("DSmod modifica objetos en AD y DSmove los mueve."),
 F("DSmove modifica las propiedades de un objeto, como así también permite eliminarlo."),
 T("Se pueden usar en scripts; por ejemplo, Dsmod user modifica el departamento de una cuenta."),
], "Tabla de p24: DSadd crea, DSget muestra propiedades, DSquery consulta por objetos, DSmod modifica, DSrm elimina y DSmove mueve. La de DSget y DSquery intercambia sus descripciones: es falsa. La de DSmove que modifica y elimina le asigna lo que hacen DSmod y DSrm. El recuadro de p24 dice que son herramientas 'que se pueden usar en scripts' y trae el ejemplo Dsmod user \"cn=Joe Healy,…\" -dept IT, así que la última es verdadera.")

q("m3-s16", "Cmdlets de AD", "verdaderas", "los cmdlets de PowerShell para administrar AD", [
 T("Set-ADAccountPassword resetea la password de una cuenta de usuario."),
 T("Unlock-ADAccount desbloquea una cuenta bloqueada tras demasiados intentos de inicio de sesión incorrectos."),
 F("Disable-ADAccount elimina del dominio la cuenta de usuario indicada."),
 F("Add-ADPrincipalGroupMembership crea un grupo de seguridad nuevo dentro de la OU que se indica con el parámetro -Path."),
 T("New-ADGroup con -GroupScope Global y -GroupCategory Security crea un grupo de seguridad global."),
], "Tablas de p26 y p27. Set-ADAccountPassword resetea la password de una cuenta de usuario. Unlock-ADAccount desbloquea una cuenta bloqueada por demasiados intentos fallidos. Disable-ADAccount deshabilita la cuenta, no la borra: el que borra es Remove-ADUser. Add-ADPrincipalGroupMembership agrega un objeto a grupos ('Adds group membership to objects'), no crea grupos: eso lo hace New-ADGroup. El ejemplo de p27 crea CustomerManagement con -GroupScope Global (ámbito) y -GroupCategory Security (tipo).")

q("m3-s17", "Automatización y operaciones combinadas", "falsas", "la automatización de AD DS y las operaciones combinadas", [
 T("Una operación combinada o a granel es una simple acción que modifica muchos objetos."),
 T("El proceso de una operación combinada es definir un query y modificar los objetos alcanzados por él."),
 F("Las operaciones combinadas sólo pueden ejecutarse con Windows PowerShell, no con herramientas gráficas."),
 T("Las herramientas de línea de comandos permiten administrar Active Directory en instalaciones Server Core."),
 F("Primero se modifican los objetos y después se define el query que valida cuáles fueron alcanzados."),
], "p30: una operación combinada o a granel es una simple acción que modifica muchos objetos; el proceso es 1) definir un query y 2) modificar los objetos alcanzados; se ejecuta con herramientas gráficas, scripts o herramientas de línea de comandos. La de 'sólo PowerShell' es falsa: p30 incluye herramientas gráficas, y p31 anuncia una demostración con ellas. La que invierte el orden del proceso también es falsa. La de Server Core es un beneficio listado en p21.")

# ---------------- DESARROLLO ----------------
D = []
D.append({"id": "m3-d01", "seccion": "m3-s8", "real": "P25-T1 D4",
 "pregunta": "Defina qué es un Grupo Universal y qué es un Grupo Incorporado: alcance, miembros, y diga cómo lo usaría, desarrollando un ejemplo.",
 "modelo": """<h4>Grupo Universal</h4>
<p><b>Definición.</b> Es uno de los ámbitos de alcance de los grupos de AD DS (M3 p10–12). Junto con el tipo (seguridad o distribución, p9) define quiénes pueden ser miembros y dónde se le pueden asignar permisos.</p>
<p><b>Alcance.</b> Se le pueden asignar permisos sobre recursos en cualquier parte del <b>bosque</b> ("Anywhere in the forest", p12).</p>
<p><b>Miembros.</b> Usuarios, computadoras, grupos globales y grupos universales, tanto del mismo dominio como de cualquier otro dominio del mismo bosque (U, C, GG, UG). No admite miembros de dominios externos de confianza (N/A) ni grupos locales de dominio.</p>
<p><b>Uso.</b> Para juntar grupos globales de <b>varios dominios</b> del bosque y darles acceso a recursos de cualquiera de ellos. En el diagrama de p10, un grupo universal de Domain 2 es miembro de grupos locales de dominio de Domain 2 y de Domain 1. <i>(Agregado: su membresía se replica en el Catálogo Global, por eso conviene que sus miembros sean grupos globales y no usuarios sueltos.)</i></p>
<p><b>Ejemplo.</b> Bosque con los dominios ventas.empresa.com y compras.empresa.com. En cada dominio está el grupo global Gerentes_Ventas y Gerentes_Compras. Creo el grupo universal de seguridad <i>Gerentes_Corporativos</i> y meto los dos globales. Ese universal lo agrego al grupo local de dominio <i>Informes_Lectura</i> del dominio donde está la carpeta de informes, que tiene el permiso de lectura. Un gerente nuevo sólo se agrega a su grupo global.</p>
<h4>Grupo Incorporado</h4>
<p><b>Definición (p13).</b> Son grupos que se generan al instalar el Sistema Operativo y, en su mayoría, tienen privilegios especiales para poder delegar tareas administrativas.</p>
<p><b>Ubicación y cantidad (p14).</b> Enterprise Admins y Schema Admins están en el contenedor de Usuarios del Forest Root Domain: hay uno por bosque. Administrators, Domain Admins, Server Operators, Account Operators, Backup Operators y Print Operators están en el contenedor Built-in de cada dominio: hay uno por dominio.</p>
<p><b>Alcance y miembros.</b> <i>(Agregado, la tabla no lo dice:)</i> Enterprise Admins y Schema Admins son universales, con alcance en todo el bosque, y su miembro por defecto es el Administrator del dominio raíz. Los del contenedor Built-in son locales de dominio: valen en su dominio. Como cualquier grupo de seguridad, sus miembros los agrega el administrador. Eso los distingue de las identidades especiales, cuyos miembros controla el SO.</p>
<p><b>Uso.</b> Para delegar tareas administrativas sin crear grupos ni dar permisos a mano: se agrega la cuenta al grupo incorporado que ya tiene el privilegio. Por defecto, Enterprise Admins, Domain Admins, Administrators y Account Operators pueden agregar cuentas de computadoras en cualquier OU (p17).</p>
<p><b>Ejemplo.</b> El operador de la mesa de ayuda tiene que crear cuentas de usuario y unir PCs al dominio, pero no debe ser administrador del dominio. Lo agrego a <b>Account Operators</b> del dominio. Al encargado de las copias nocturnas lo agrego a <b>Backup Operators</b>. Ninguno de los dos queda en Domain Admins.</p>"""})

D.append({"id": "m3-d02", "seccion": "m3-s6", "real": "P25-T2 D4",
 "pregunta": "Defina Grupo Local al Dominio y Grupo Global al dominio: alcance, miembros, y diga cómo lo usaría, desarrollando un ejemplo.",
 "modelo": """<p>Son dos de los <b>ámbitos de alcance</b> de un grupo de AD DS (M3 p10–12). El ámbito define quiénes pueden ser miembros y dónde se le pueden asignar permisos. Es independiente del tipo (seguridad o distribución, p9): sólo un grupo de <b>seguridad</b> puede recibir permisos.</p>
<h4>Grupo Local de dominio</h4>
<p><b>Alcance.</b> Se le pueden asignar permisos en cualquier parte del <b>dominio</b> donde se creó ("Anywhere in the domain", p12), y sólo ahí.</p>
<p><b>Miembros.</b> Del mismo dominio: usuarios, computadoras, grupos globales, grupos locales de dominio y grupos universales (U, C, GG, DLG, UG). De otro dominio del mismo bosque: U, C, GG, UG. De un dominio externo de confianza: U, C, GG. Es el ámbito más abierto para recibir miembros.</p>
<p><b>Uso.</b> Representa un <b>permiso sobre un recurso</b>. Es el grupo al que se le asigna el permiso en la estrategia IGDLP (p11).</p>
<h4>Grupo Global</h4>
<p><b>Alcance.</b> Se le pueden asignar permisos en cualquier parte del dominio o de un <b>dominio de confianza</b> (p12).</p>
<p><b>Miembros.</b> Sólo del <b>mismo dominio</b>: usuarios, computadoras y otros grupos globales (U, C, GG). No admite miembros de otros dominios del bosque ni de dominios externos (N/A).</p>
<p><b>Uso.</b> Agrupar <b>identidades por función</b> (Ventas, Auditores). Como acepta sólo cuentas de su dominio pero se lo puede usar en otros, es el grupo que "viaja" a los recursos de otros dominios.</p>
<h4>Cómo se usan juntos (IGDLP, p11) y ejemplo</h4>
<p>Identidades → grupo Global → grupo de Dominio Local → Permisos. Ejemplo de la cátedra: en clase.net, los usuarios de ventas van al grupo global <i>Ventas</i>. <i>Ventas</i> es miembro del grupo de dominio local <i>Ventas Lectura</i>, y a <i>Ventas Lectura</i> se le asigna "Permitir Leer" sobre la carpeta <i>Documentos de Ventas</i> del servidor. Cuando los auditores de no-docentes.edu.ar necesitan leer lo mismo, su grupo global <i>Auditores</i> se agrega a <i>Ventas Lectura</i>. El permiso sobre la carpeta se asignó una sola vez; altas, bajas y nuevos accesos se resuelven con membresías.</p>
<div class="tbl"><table><thead><tr><th></th><th>Local de dominio</th><th>Global</th></tr></thead><tbody>
<tr><td>Miembros</td><td>De todos lados (dominio, bosque, externos de confianza)</td><td>Sólo de su dominio</td></tr>
<tr><td>Permisos</td><td>Sólo en su dominio</td><td>En su dominio o en un dominio de confianza</td></tr>
<tr><td>Representa</td><td>Un permiso sobre un recurso</td><td>Un conjunto de personas por función</td></tr>
</tbody></table></div>"""})

D.append({"id": "m3-d03", "seccion": "m3-s2", "real": "MOD 3a",
 "pregunta": "Defina: cuenta de usuario, cuenta de computadora y cuenta de grupo.",
 "modelo": """<h4>Cuenta de usuario</h4>
<p><b>Definición (p6).</b> Un usuario es un objeto de AD DS que en general identifica a una persona o a un proceso.</p>
<p><b>Qué permite (p6).</b> Permitir o denegar permisos de logeo sobre una computadora o servidor; permitir o denegar accesos a servicios o procesos; permitir o denegar accesos a objetos de AD DS, archivos, impresoras, carpetas compartidas, etc.</p>
<p><b>Propiedades (p7).</b> Log on hour, Log on to, Account Expires, User must change password at next log on, Smart Card is required for interactive log on, Organization, Member of, y Profiles (Profile path, Logon script, Home Folder).</p>
<p><b>Ejemplo.</b> La cuenta de un pasante con Account Expires al fin del contrato, Log on hour de 8 a 13 y Home Folder en el servidor. Se crea con cualquiera de las herramientas: ADUC, ADAC, PowerShell (<code>New-ADUser</code>) o ds (<code>Dsadd user</code>).</p>
<h4>Cuenta de computadora</h4>
<p><b>Definición (p18).</b> Las computadoras tienen cuentas como si fuera una cuenta de usuario, con sAMAccountName y password. Esos datos se usan para generar un <b>canal seguro</b> entre la computadora y el Controlador de Dominio.</p>
<p><b>Propiedades.</b> Por defecto se crean en un <b>contenedor que no es una OU</b>; es aconsejable crear OU para computadoras y servidores (servidores por rol, computadoras por región) y redirigir el contenedor por defecto con <code>redircmp.exe</code> (p16). Para unir un equipo hacen falta permisos sobre el objeto computadora, ser administrador local de la máquina y no haber llegado al máximo de equipos que el usuario puede unir (p17).</p>
<p><b>Ejemplo.</b> Si se reinstala una PC, aunque tenga el mismo nombre, genera un nuevo SID y password, y el canal seguro se rompe. Se resetea la cuenta con ADUC, dsmod.exe, netdom.exe, nltest.exe o PowerShell (<code>Test-ComputerSecureChannel -Repair</code>).</p>
<h4>Cuenta de grupo</h4>
<p><b>Definición.</b> Objeto de AD DS que agrupa cuentas para administrarlas juntas (p9–12). Tiene un <b>tipo</b>: distribución (usado con aplicaciones de mail, no se le pueden asignar permisos) o seguridad (se usa para otorgar permisos y también sirve para mail). Y tiene un <b>ámbito</b>: Local de dominio, Global o Universal, que define miembros y alcance de los permisos.</p>
<p><b>Uso.</b> Asignar permisos una vez al grupo en lugar de usuario por usuario (estrategia IGDLP, p11), y delegar tareas: los permisos pueden otorgarse a usuarios o grupos (p19).</p>
<p><b>Ejemplo.</b> Grupo de seguridad global <i>Ventas</i> con los vendedores, miembro del grupo local de dominio <i>Ventas Lectura</i>, que tiene "Permitir Leer" sobre <i>Documentos de Ventas</i>.</p>"""})

D.append({"id": "m3-d04", "seccion": "m3-s9", "real": "MOD 3b–e",
 "pregunta": "a) Tipos de grupos y su alcance. b) Mencione al menos 3 grupos por defecto. c) Defina grupos de identidades especiales. d) Mencione al menos 2 grupos de identidades especiales e indique cómo podría utilizarlos.",
 "modelo": """<h4>Tipos de grupos y su alcance</h4>
<p><b>Tipos (p9).</b> <b>Distribución</b>: usados con aplicaciones de mail, no se les puede asignar permisos. <b>Seguridad</b>: se usan para otorgar permisos y se pueden usar con aplicaciones de mail.</p>
<p><b>Ámbitos de alcance (p12).</b></p>
<div class="tbl"><table><thead><tr><th>Ámbito</th><th>Miembros</th><th>Permisos</th></tr></thead><tbody>
<tr><td>Local de dominio</td><td>Mismo dominio: U, C, GG, DLG, UG · otro dominio del bosque: U, C, GG, UG · externo de confianza: U, C, GG</td><td>En cualquier parte del dominio</td></tr>
<tr><td>Global</td><td>Sólo del mismo dominio: U, C, GG</td><td>En el dominio o en un dominio de confianza</td></tr>
<tr><td>Universal</td><td>Cualquier dominio del bosque: U, C, GG, UG (externos no)</td><td>En cualquier parte del bosque</td></tr>
<tr><td>Local (de equipo)</td><td>U, C, GG, DLG, UG y usuarios locales</td><td>Sólo en el equipo local</td></tr>
</tbody></table></div>
<p>Se combinan con la estrategia IGDLP (p11): identidades en grupos globales, globales en grupos de dominio local, permisos al dominio local.</p>
<h4>Grupos por defecto (incorporados, p13–14)</h4>
<p>Se generan al instalar el SO y en su mayoría tienen privilegios especiales para delegar tareas administrativas. Por ejemplo: <b>Enterprise Admins</b> y <b>Schema Admins</b> (contenedor de Usuarios del Forest Root Domain); <b>Administrators</b>, <b>Domain Admins</b>, <b>Account Operators</b>, <b>Backup Operators</b>, <b>Server Operators</b> y <b>Print Operators</b> (contenedor Built-in de cada dominio).</p>
<h4>Grupos de identidades especiales (p15)</h4>
<p><b>Definición.</b> Son grupos especiales cuyos miembros son controlados automáticamente por el Sistema Operativo. El SO puede usarlos para otorgar acceso a recursos según el tipo de autenticación o conexión, y sirven para dar accesos sin basarse en cuentas de usuario. Nadie agrega miembros a mano.</p>
<p><b>Ejemplos de la diapositiva:</b> Anonymous logon, Authenticated users, Everyone, Network, Creator Owner.</p>
<h4>Cómo los usaría</h4>
<p><b>Authenticated users</b> <i>(agregado: toda cuenta que se autenticó en el dominio o en uno de confianza)</i>: en el TP5 la carpeta <code>C:\\Data</code> se comparte con permiso <i>Change</i> a Authenticated Users. Cualquiera que inició sesión llega al recurso compartido, y los permisos NTFS de cada subcarpeta deciden quién entra a Desarrollo, Marketing o Ventas. No hay que mantener ninguna lista de usuarios para el permiso de compartida.</p>
<p><b>Everyone</b> <i>(agregado: todos los que acceden)</i>: en el TP2 la carpeta de carpetas personales se comparte con <i>Full Control</i> a Everyone, y la seguridad real queda en NTFS.</p>
<p><b>Creator Owner</b> <i>(agregado: representa a quien creó el objeto)</i>: en una carpeta común, le doy Control total a Creator Owner para que cada usuario pueda modificar o borrar sólo los archivos que creó él.</p>"""})

D.append({"id": "m3-d05", "seccion": "m3-s12", "real": "R24-T2 D2d",
 "pregunta": "Delegación de administración: ¿para qué sirve? Ámbito de aplicación.",
 "modelo": """<p><b>Definición / para qué sirve.</b> Delegar administración es otorgar (o denegar) a usuarios o grupos permisos para hacer <b>tareas administrativas puntuales</b> sobre objetos de AD DS, sin hacerlos administradores del dominio. Ejemplos de la cátedra: resetear la password de las cuentas de usuario, crear objetos, borrar objetos (p19), o "Crear objeto computadoras" (p17).</p>
<p><b>Cómo funciona (p19).</b> Cada objeto (computadoras, usuarios, grupos) tiene asociado en Active Directory sus respectivos permisos. Cada permiso es una <b>ACE</b> (Access Control Entry) y el conjunto de permisos del objeto está listado en su <b>DACL</b> (Discretionary Access Control List). Se hace con el <b>asistente de delegación de permisos</b> (p17).</p>
<p><b>Ámbito de aplicación.</b> Se aplica sobre una <b>Unidad Organizacional</b>: se usan las DACL de la OU para otorgar o denegar tareas sobre ella. Los permisos se <b>heredan de padres a hijos</b>, así que alcanzan también a las OU y objetos que contiene. Se pueden otorgar a cuentas de usuarios o a grupos.</p>
<p><b>Reglas de combinación.</b> Los permisos son <b>acumulativos</b>: si un usuario está en dos grupos con permisos distintos, tiene la suma. La excepción es un <b>denegar</b> otorgado en forma explícita: en ese caso vale siempre denegar.</p>
<p><b>Ejemplo.</b> La empresa tiene la OU <i>OficinaSalta</i>. Creo el grupo de seguridad global <i>MesaAyuda_Salta</i> y, con el asistente de delegación sobre esa OU, le otorgo "resetear la password de las cuentas de usuario". Los técnicos de Salta pueden resetear contraseñas de los usuarios de esa OU y de sus OU hijas, pero no de Jujuy ni del resto del dominio, y no son Domain Admins. Si a un pasante del grupo le asigno un denegar explícito para esa tarea, no puede hacerla aunque el grupo tenga el permiso. Por defecto, Enterprise Admins, Domain Admins, Administrators y Account Operators ya pueden agregar computadoras en cualquier OU; a un usuario común se le puede delegar "Crear objeto computadoras" en una OU puntual.</p>"""})

D.append({"id": "m3-d06", "seccion": "m3-s6", "real": None,
 "pregunta": "Defina Grupo Universal y Grupo Global: alcance, miembros, y diga cómo los usaría, desarrollando un ejemplo. Explique la diferencia entre ambos.",
 "modelo": """<p>Ambos son <b>ámbitos de alcance</b> de grupos de AD DS (M3 p10–12): definen quiénes pueden ser miembros y dónde se le pueden asignar permisos. Para recibir permisos, el grupo además tiene que ser de tipo <b>seguridad</b> (p9).</p>
<h4>Grupo Global</h4>
<p><b>Alcance:</b> permisos en cualquier parte del dominio o de un dominio de confianza. <b>Miembros:</b> sólo del mismo dominio: usuarios, computadoras y grupos globales (U, C, GG); de otros dominios del bosque o externos, N/A. <b>Uso:</b> agrupar identidades de un dominio por función.</p>
<h4>Grupo Universal</h4>
<p><b>Alcance:</b> permisos en cualquier parte del bosque. <b>Miembros:</b> usuarios, computadoras, grupos globales y universales del mismo dominio o de cualquier dominio del bosque (U, C, GG, UG); de dominios externos de confianza, N/A. <b>Uso:</b> juntar grupos globales de varios dominios del bosque (diagrama de p10: un universal de Domain 2 es miembro de locales de dominio de Domain 2 y de Domain 1). <i>(Agregado: su membresía se replica en el Catálogo Global, por eso conviene que sus miembros sean grupos globales.)</i></p>
<h4>Diferencia</h4>
<div class="tbl"><table><thead><tr><th></th><th>Global</th><th>Universal</th></tr></thead><tbody>
<tr><td>De dónde vienen los miembros</td><td>Sólo de su dominio</td><td>De todo el bosque</td></tr>
<tr><td>Puede contener universales</td><td>No</td><td>Sí</td></tr>
<tr><td>Dónde recibe permisos</td><td>Dominio o dominio de confianza</td><td>Todo el bosque</td></tr>
<tr><td>Papel en la estrategia</td><td>Primer nivel: agrupa personas</td><td>Nivel intermedio: agrupa globales de varios dominios</td></tr>
</tbody></table></div>
<h4>Ejemplo</h4>
<p>Bosque con dominios mexico.empresa.com, bruselas.empresa.com y tokio.empresa.com. En cada dominio creo un grupo global de seguridad con sus ingenieros de campo: <i>IngCampo_MX</i>, <i>IngCampo_BR</i>, <i>IngCampo_TK</i>. Creo el grupo universal <i>IngCampo_Global</i> y meto los tres globales. En el dominio donde está la carpeta de manuales técnicos, el grupo local de dominio <i>Manuales_Lectura</i> tiene "Permitir Leer" sobre la carpeta, y le agrego <i>IngCampo_Global</i>. Un ingeniero nuevo en Tokio sólo entra a <i>IngCampo_TK</i>; el universal no cambia, así que no se replica nada nuevo por el Catálogo Global.</p>"""})

unidad = {
 "id": 3,
 "titulo": "Administración de objetos AD DS",
 "corto": "Objetos AD DS",
 "fuente": "aaso_mod_3_2026.pdf (32 diapositivas)",
 "peso": 3,
 "intro": intro,
 "secciones": S,
 "conexiones": conexiones,
 "fidelidad": fidelidad,
 "auditoria": auditoria,
 "glosario": glosario,
 "quiz": Q,
 "desarrollo": D,
}

with open("/home/claude/aso2-estudio/data/m3.js", "w", encoding="utf-8") as f:
    f.write("ASO.addUnit(" + json.dumps(unidad, ensure_ascii=False, indent=1) + ");\n")

# métricas locales
import statistics
lc, li, larga, prop = [], [], 0, []
for x in Q:
    ok = x["pide"] == "verdaderas"
    corr = [o for o in x["opciones"] if o["v"] == ok]
    inc = [o for o in x["opciones"] if o["v"] != ok]
    m = max(x["opciones"], key=lambda o: len(o["t"]))
    larga += m in corr
    prop.append(len(corr)/len(x["opciones"]))
    lc += [len(o["t"]) for o in corr]; li += [len(o["t"]) for o in inc]
    print(x["id"], x["pide"][:4], f"{len(corr)}/{len(x['opciones'])}", "LARGA=OK" if m in corr else "larga=inc", round(statistics.mean(len(o['t']) for o in corr)), round(statistics.mean(len(o['t']) for o in inc)), len(x["explicacion"]))
print("pct larga", 100*larga/len(Q), "esperado", 100*statistics.mean(prop), "ratio", statistics.mean(lc)/statistics.mean(li))
