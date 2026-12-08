#!/usr/bin/env python3
# Generador de data/m1.js — Módulo 1: Instalación de Windows Server
import json

OUT = "/home/claude/aso2-estudio/data/m1.js"

def defi(term, txt, src):
    return f'<div class="def"><b>{term}</b><p>{txt}</p><span class="src">{src}</span></div>'

def trampa(txt, prevista=False):
    rot = 'Así lo tomaría la cátedra' if prevista else 'Así lo toma la cátedra'
    return f'<div class="trampa"><b>{rot}</b>{txt}</div>'

def agregado(txt):
    return f'<div class="agregado"><b>Agregado</b>{txt}</div>'

def ej(txt):
    return f'<div class="ej"><b>Ejemplo</b>{txt}</div>'

def tabla(head, rows):
    h = "".join(f"<th>{c}</th>" for c in head)
    b = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows)
    return f'<div class="tbl"><table><thead><tr>{h}</tr></thead><tbody>{b}</tbody></table></div>'

# ---------------------------------------------------------------- SECCIONES
S = []

S.append({"id": "m1-s1", "titulo": "Qué recursos brinda un servidor y dónde reside", "estrellas": 1, "pags": "p3–5", "html":
"<p>Antes de instalar nada hay que saber para qué existe un servidor: centraliza recursos que consumen muchos clientes, y esa centralización puede vivir en la sala de servidores propia o en la nube.</p>"
"<p><b>p3 (imagen):</b> diagrama de tres bloques: <i>Servers</i> → <i>Resources provided to clients</i> (documentos, carpetas, impresora) → <i>Clients</i> (PC, notebook, PDA/tablet). Es la idea cliente-servidor: el servidor brinda recursos, los clientes los consumen.</p>"
"<h4>Recursos que brinda un servidor (p4)</h4>"
+ tabla(["Categoría", "Qué incluye según la diapositiva"], [
    ["Servicios de Directorio", "(sin detalle en p4; se desarrolla en p8–11)"],
    ["Servicios de Infraestructura", "DNS, DHCP, Internet"],
    ["Servicios de Aplicaciones Hospedadas", "Correo, Base de Datos, Inventario de Hardware y Software, Antivirus, Aplicaciones de Actualización de Sistemas Operativos"],
    ["Servicios de Archivos e Impresoras Compartidos", "(sin detalle)"],
    ["Servicios de Acceso de Red", "Autenticación y Autorización"],
]) +
"<p>Ojo con las categorías: DNS y DHCP son <b>infraestructura</b>; correo y base de datos son <b>aplicaciones hospedadas</b>; autenticación y autorización son <b>acceso de red</b>. Un distractor típico es mover un ítem de categoría.</p>"
"<h4>Dónde puede residir el servidor (p5, imagen)</h4>"
"<p>Dos ilustraciones contrapuestas: <b>On-Premises</b> (técnicos frente a racks propios, con herramientas: el servidor está en las instalaciones de la empresa y lo mantiene su gente) y <b>Nube</b> (usuario con notebook conectado a una nube de datos, con tablet y monitor: el servidor lo provee un tercero y se accede por red).</p>"
})

S.append({"id": "m1-s2", "titulo": "Computación en la nube", "estrellas": 1, "pags": "p6–7", "html":
"<p>Si el servidor no está on-premises, hay que decidir qué parte de la pila contrata la empresa y con quién la comparte. Eso lo resuelven los tipos de servicio y la distinción pública/privada.</p>"
"<h4>Tipos de servicios en la nube (p6, y p7 en imagen)</h4>"
+ tabla(["Tipo", "Palabra clave en p7", "Subtítulo en p7"], [
    ["IaaS", "alojar", "Infrastructure-as-a-Service"],
    ["PaaS", "construir", "Platform-as-a-Service"],
    ["SaaS", "consumir", "Software-as-a-Service"],
]) +
"<p>La p7 es una diapositiva de Microsoft Innovation Center titulada «Servicios en la Nube», con pie «Windows Azure». Cada tipo tiene un ícono: nube con flecha (IaaS), herramientas (PaaS), monitor con flecha de descarga (SaaS).</p>"
"<h4>Nube pública vs. privada (p6)</h4>"
+ tabla(["Nube pública", "Nube privada"], [
    ["Tiene múltiples empresas u organizaciones arrendatarias", "Tiene un único cliente"],
    ["—", "Es generalmente configurada por instalación"],
    ["—", "Es altamente automatizada"],
    ["—", "Usa Windows Server como Sistema Operativo de Infraestructura"],
    ["—", "Requiere muy poca configuración una vez que fue instalada"],
]) +
"<p>Los distractores posibles: invertir «único cliente» / «múltiples arrendatarios», o decir que la privada requiere <i>mucha</i> configuración después de instalada.</p>"
+ agregado("<p>Lo que significa cada uno, en una línea, para poder escribirlo: IaaS = el proveedor te da la infraestructura (máquinas virtuales, red, almacenamiento) y vos «alojás» tus servidores; PaaS = te da una plataforma sobre la que «construís» tus aplicaciones; SaaS = «consumís» una aplicación terminada. La diapositiva sólo da las palabras alojar/construir/consumir.</p>")
})

S.append({"id": "m1-s3", "titulo": "Servicio de Directorio", "estrellas": 3, "pags": "p8–11", "html":
"<p>En una red con cientos de usuarios y recursos, administrar cuentas y permisos servidor por servidor es inmanejable: cada equipo tiene su propia lista de usuarios y nadie sabe quién puede acceder a qué. El Servicio de Directorio junta esa información en un solo lugar y desde ahí se controla el acceso. Es lo que más toman: <b>aparece en los 5 exámenes</b>.</p>"
+ defi("Servicio de Directorio",
  "Aplicación que almacena y organiza la información de usuarios y recursos de una red, y que permite a los administradores gestionar el acceso de esos usuarios a los recursos de dicha red. La mayoría de las implementaciones están basadas en X.500 y LDAP, y utilizan la suite de TCP/IP",
  "M1 p8") +
"<p>Desarmada, la definición tiene tres partes, y cada una puede ser un distractor:</p>"
"<ol><li><b>Qué hace con la información:</b> la <i>almacena y organiza</i>, de usuarios <i>y</i> de recursos.</li>"
"<li><b>Para qué:</b> que los administradores <i>gestionen el acceso</i> de los usuarios a los recursos.</li>"
"<li><b>Sobre qué se apoya:</b> estándares <i>X.500 y LDAP</i>, y la suite <i>TCP/IP</i>.</li></ol>"
"<h4>Implementaciones de distintas plataformas (p9)</h4>"
+ tabla(["Implementación", "Quién / dónde (textual)"], [
    ["NIS (Network Information Services)", "implementado por Sun para entornos UNIX"],
    ["eDirectory", "desarrollado por Novell y soportado por Network, Windows y Linux"],
    ["Servicio de Directorio de Red Hat", "—"],
    ["Active Directory", "de Microsoft"],
    ["Open Directory", "de MAC OS X"],
    ["Open DS", "nueva generación de servicio de directorio abierto implementado por Sun"],
]) +
"<p>Sun aparece <b>dos veces</b> (NIS y Open DS); Novell, una (eDirectory). Es el par que más se presta a cruzar.</p>"
+ agregado("<p>Donde la diapositiva dice que eDirectory es «soportado por Network», muy probablemente se refiere a <b>NetWare</b>, el sistema operativo de red de Novell. En el examen citá la forma de la cátedra.</p>") +
"<h4>Servicio de Directorio implementado por Microsoft, plataforma Windows Server 2012 (p10)</h4>"
"<ul><li>Control Centralizado de los recursos de la red</li>"
"<li>Administración de recursos centralizada o descentralizada, de acuerdo a las necesidades de la empresa</li>"
"<li>Almacena en forma segura los objetos dentro de una estructura lógica</li>"
"<li>Optimiza el tráfico de la red</li></ul>"
"<p>Fijate que el <b>control</b> es centralizado, pero la <b>administración</b> puede ser centralizada <i>o</i> descentralizada. Un distractor que diga «sólo centralizada» es falso. Y la estructura donde guarda los objetos es <b>lógica</b>, no física.</p>"
"<h4>Diagramas de la p11 (imagen)</h4>"
"<p><b>Imagen izquierda:</b> un anillo con <b>LDAP</b> en el centro, rodeado de servidores y clientes <b>Linux, Unix, Windows y OS/2</b>. Muestra que el directorio, por apoyarse en un estándar, lo usan plataformas distintas.</p>"
"<p><b>Imagen derecha:</b> una pirámide de triángulos rotulada <b>Directory</b>, con flechas hacia los servicios que se integran con ella. Cada flecha lleva un rótulo que dice qué intercambia:</p>"
+ tabla(["Servicio conectado", "Rótulo de la flecha"], [
    ["DNS", "Entries"],
    ["Group Policies", "(sin rótulo)"],
    ["Exchange", "Address book"],
    ["COM components", "Class store"],
    ["Replication", "Replicated storage"],
    ["Services / Resources", "Computers, Printers"],
    ["Directory enabled networks", "IPSec, QoS"],
    ["Security", "Credentials"],
    ["Directory enabled applications", "(sin rótulo)"],
    ["Users / Groups", "(sin rótulo)"],
]) +
"<p>De este diagrama salen las <b>funciones</b> del directorio que pide R24 D1b: es la base que consultan DNS, las políticas de grupo, Exchange (libreta de direcciones), la seguridad (credenciales), la replicación, y donde se registran usuarios, grupos, computadoras, impresoras y servicios. También salen los <b>tipos de objetos</b> que pide P25-T1 D1: usuarios, grupos, computadoras, impresoras, servicios/recursos, políticas de grupo.</p>"
"<h4>Ventajas al implementarlo (para P25-T2 D1, «5 ventajas»)</h4>"
"<p>Con las diapositivas del M1 salen cuatro (las de p10). El M2 p7 agrega las «Ventajas del Servicio de Directorio de Microsoft»: <b>Dinámico</b>; <b>Flexible</b> en contenido (cualquier información que pueda almacenarse en un fichero) y en organización (localizar la información de distintas maneras, incluso búsquedas aproximadas); <b>Seguro</b>; <b>Configurable</b>. Juntando las dos fuentes tenés más de cinco sin inventar nada:</p>"
"<ol><li>Control centralizado de los recursos de la red (M1 p10).</li>"
"<li>Administración centralizada o descentralizada según las necesidades de la empresa (M1 p10).</li>"
"<li>Almacena en forma segura los objetos en una estructura lógica (M1 p10).</li>"
"<li>Optimiza el tráfico de la red (M1 p10).</li>"
"<li>Es flexible: guarda cualquier tipo de información y permite buscarla de distintas maneras, incluso con búsquedas aproximadas (M2 p7).</li>"
"<li>Es dinámico, seguro y configurable (M2 p7).</li></ol>"
+ trampa("<p>P25-T2 D1: «Mencione 5 ventajas al implementar un Servicio de Directorio en una red corporativa». R24 D1: «a) ¿Qué es un Servicio de Directorio? b) ¿Cuáles son sus funciones? c) Enumere y explique 2 roles y 2 características». P25-T1 D1: «al menos cinco tipos de objetos… y diga qué representan». Una enumeración incompleta vale cero: si piden 5, escribí 5 o 6. En la definición, no te olvides de la segunda mitad (gestionar el acceso) ni de X.500/LDAP/TCP-IP.</p>")
})

S.append({"id": "m1-s4", "titulo": "Ediciones de Windows Server", "estrellas": 1, "pags": "p12–15", "html":
"<p>No todas las organizaciones necesitan lo mismo: Microsoft vende el mismo sistema en ediciones distintas según tamaño y uso. El parcial nunca lo tomó; alcanza con reconocer qué edición pertenece a qué versión.</p>"
+ tabla(["Versión", "Ediciones (textual)"], [
    ["2012 (p12)", "Standard · Datacenter · Foundation · Essentials · Microsoft Hyper-V 2012 · Windows Storage Server 2012 Workgroup · Windows Storage Server 2012 Standard · Windows Multipoint Server 2012 Standard · Windows Multipoint Server 2012 Premium"],
    ["2016 (p13)", "Embedded · Education · Standard · Datacenter · «Windows Server Enterprise» (así, sin el año)"],
    ["2019 (p14)", "Standard · Datacenter"],
    ["2022 (p15)", "Standard · Datacenter · Datacenter Azure Editions"],
]) +
"<p>Standard y Datacenter son las únicas que están en las cuatro versiones. 2012 es la que más ediciones lista (9); 2019, la que menos (2). Azure Editions aparece sólo en 2022 y es una variante de <b>Datacenter</b>.</p>"
})

S.append({"id": "m1-s5", "titulo": "Windows Server Core", "estrellas": 2, "pags": "p16", "html":
"<p>Una interfaz gráfica en un servidor consume recursos y agrega componentes que hay que mantener y proteger. Server Core elimina la GUI: menos superficie de ataque y menos hardware. Lo tomaron en MOD 2a («Windows Server Core y ventajas de utilizarlo»).</p>"
+ defi("Windows Server Core", "Es una versión de instalación del Sistema Operativo sin interface gráfica", "M1 p16") +
"<h4>Características (p16, textual)</h4>"
"<ul><li>Es más seguro, y ofrece una opción de instalación que requiere menos recursos de hardware</li>"
"<li>Puede ser convertido a la opción con interface gráfica</li>"
"<li>Es la opción de instalación por defecto de Windows Server 2012</li>"
"<li>Es administrado localmente usando <code>sconfig.cmd</code> y Windows PowerShell</li>"
"<li>Se puede administrar remotamente habilitando la opción de administración remota</li></ul>"
"<h4>Ventajas para responder MOD 2a</h4>"
"<ol><li><b>Más seguro</b> (no tiene interfaz gráfica).</li><li><b>Menos recursos de hardware.</b></li><li><b>No es una decisión irreversible:</b> puede convertirse a la opción con GUI.</li><li><b>Igual se administra cómodo:</b> en forma local con <code>sconfig.cmd</code> y PowerShell, y en forma remota habilitando la administración remota (desde Server Manager de otro servidor, ver s10 y s15).</li></ol>"
+ tabla(["", "Server Core", "Instalación con GUI"], [
    ["Interfaz", "Sin interface gráfica", "Con interface gráfica"],
    ["Seguridad", "Más seguro", "—"],
    ["Hardware", "Requiere menos recursos", "—"],
    ["Opción por defecto en 2012", "Sí", "No"],
    ["Administración local", "sconfig.cmd y Windows PowerShell", "Server Manager y consolas"],
    ["Administración remota", "Habilitando la opción de administración remota", "—"],
    ["Conversión", "Puede convertirse a la opción con GUI", "—"],
]) +
trampa("<p>Los distractores esperables invierten un rasgo: «requiere <i>más</i> recursos», «<i>no puede</i> convertirse a GUI», «<i>sólo</i> se administra localmente», «la opción por defecto es la GUI». Todos falsos según p16. Si te piden ventajas, no alcanza con decir «no tiene GUI»: eso es la definición, no la ventaja.</p>", prevista=True)
})

S.append({"id": "m1-s6", "titulo": "Roles y Funciones", "estrellas": 2, "pags": "p17", "html":
"<p>Un servidor recién instalado no hace nada para la red: hay que decirle qué va a ser (controlador de dominio, servidor de archivos, servidor de certificados). Los roles empaquetan todo lo necesario para cada una de esas tareas. Lo tomaron en los dos temas de 2025 (P25-T1 D2 y P25-T2 D2).</p>"
"<p>La diapositiva se titula «Roles en Windows Server 2012» y tiene dos listas: <b>Funciones</b> (ejemplos) y <b>Roles</b> (qué son).</p>"
"<h4>Funciones (p17)</h4>"
"<ol><li><b>Servidor de Archivos</b></li><li><b>Controlador de Dominio: Servicio de Directorio</b></li><li><b>Servidor de Certificados</b></li></ol>"
"<p>Son exactamente las tres que pidió P25-T2 D2 («al menos 3 funciones… y describa cada una»). Descripción de cada una con el material de la cátedra:</p>"
+ tabla(["Función", "Qué hace", "Fuente"], [
    ["Servidor de Archivos", "Comparte carpetas para que se accedan desde la red (las carpetas pueden ser compartidas, no así los archivos), por camino UNC <code>\\\\nombre_servidor\\nombrecompartido</code>; se protegen con permisos NTFS y de carpeta compartida.", "M5 p31"],
    ["Controlador de Dominio: Servicio de Directorio", "Servidor que hospeda la base de datos de Active Directory (<code>ntds.dit</code>) y el SYSVOL; los servicios KDC y Autenticación Kerberos autentican los objetos. Se debe implementar al menos 2 Controladores de Dominio en un dominio.", "M2 p22"],
    ["Servidor de Certificados", "El material sólo lo nombra; no lo describe (ver agregado abajo).", "M1 p17"],
]) +
agregado("<p><b>Servidor de Certificados:</b> emite y administra certificados digitales para la organización (identifican usuarios, equipos y servicios y se usan para cifrar y firmar). En Windows Server es el rol Active Directory Certificate Services. Nada de esto está en las diapositivas.</p>") +
"<h4>Roles (p17, textual)</h4>"
"<ul><li>Son un conjunto de componentes de servicios que ofrecen una funcionalidad determinada asociada al rol que representan</li>"
"<li>En la consola de Server Manager los servidores que tienen similares roles son agrupados</li>"
"<li>Cuando se instala un rol, además de agregar componentes, el servidor configura opciones y servicios dependientes que son necesarios para el funcionamiento del rol</li></ul>"
+ defi("Rol", "Son un conjunto de componentes de servicios que ofrecen una funcionalidad determinada asociada al rol que representan", "M1 p17") +
"<h4>Roles que aparecen en el resto del material (para «nombre al menos tres»)</h4>"
+ tabla(["Rol (nombre en la consola)", "Para qué sirve, según el material", "Fuente"], [
    ["Active Directory Domain Services (AD DS)", "Convierte al servidor en controlador de dominio: instalar el rol y después «Promote this server to Domain Controller»", "M2 p26, TP2"],
    ["DHCP Server", "Otorga direcciones IP automáticamente, asegura la configuración correcta y la actualiza en el cliente", "M4 p18, TP3"],
    ["DNS", "Resuelve nombres de host a IP y viceversa, ubica controladores de dominio y catálogos globales, ubica servidores de mail", "M4 p36"],
    ["Hyper-V", "Es un rol de Windows Server 2012 que permite virtualizar el hardware de un servidor", "M8 p39, TP8"],
    ["Print and Document Services", "Servicios de impresión (en el TP1 se instala en el Core en forma remota)", "TP1"],
    ["Remote Access", "Routing (LAN routing) y VPN", "TP4, TP7"],
    ["Network Policy and Access Services", "Servidor RADIUS (NPS)", "TP7, M7"],
]) +
agregado("<p>En Windows Server en español, la palabra «funciones» se usó como traducción de <i>roles</i> (y «características» como traducción de <i>features</i>). Por eso la cátedra titula «Roles» y lista «Funciones», y por eso R24 D1c pide «2 roles y 2 características»: casi seguro quiere roles y features (ver s7). Esto es inferencia, no está en el material.</p>") +
trampa("<p>P25-T1 D2: «Defina qué es un Rol… nombre al menos tres roles y explique para qué sirven». P25-T2 D2: «Enumere al menos 3 funciones… y describa a cada una». La respuesta completa tiene: la definición textual, los tres ítems de p17 (o tres roles de la tabla) <b>cada uno con su para qué</b>, y lo que hace el servidor al instalar el rol (configura opciones y servicios dependientes). En múltiple choice, el distractor clásico le pega a un rol un rasgo de los features: «generalmente no proveen directamente un servicio a los clientes».</p>")
})

S.append({"id": "m1-s7", "titulo": "Prestaciones («Features») y Features on Demand", "estrellas": 2, "pags": "p18–19", "html":
"<p>No todo lo que se instala en un servidor es un servicio para la red: backup, clustering o PowerShell son piezas que usa el propio servidor o que necesitan otros roles. Esas piezas son los features. Se confunden con los roles, así que la tabla comparativa es lo central.</p>"
+ defi("Prestaciones («Features»)", "Son componentes que forman parte del servidor. Ejemplo el Windows Server Backup o el Failover Clustering", "M1 p18") +
"<ul><li>Generalmente no proveen directamente un servicio a los clientes de la red</li>"
"<li>Los roles pueden tener «features» como servicios dependientes</li></ul>"
+ defi("Features on Demand", "Es una característica del Sistema Operativo que permite la instalación de los «features» desde un origen instalador (archivos o imagen) en base a las necesidades de configuración que tenga la red", "M1 p18") +
"<h4>Algunos features de Windows Server (p19)</h4>"
"<ul><li>.NET Framework 4.5</li><li>Background Intelligent Transfer Service (BITS)</li><li>Windows Bitlocker Drive Encryption</li><li>Cliente NFS</li><li>Group Policy Management</li><li>Network Load Balancing (NLB)</li><li>Remote Server Administration Tools</li><li>Windows PowerShell</li><li>Telnet Client y Telnet Server</li><li>Windows Server Migration Tools</li></ul>"
"<p>Más los dos ejemplos de p18: Windows Server Backup y Failover Clustering. Ojo: <b>Windows PowerShell y RSAT son features</b>, no roles.</p>"
"<h4>Rol vs. Feature</h4>"
+ tabla(["", "Rol", "Feature"], [
    ["Qué es", "Conjunto de componentes de servicios con una funcionalidad determinada asociada al rol", "Componente que forma parte del servidor"],
    ["Servicio a los clientes", "Sí: ofrece la funcionalidad del rol (archivos, directorio, certificados)", "Generalmente no lo provee directamente"],
    ["Dependencias", "Puede tener features como servicios dependientes", "Es el que suele ser dependencia de un rol"],
    ["Al instalarlo", "El servidor configura opciones y servicios dependientes", "Puede instalarse desde un origen instalador (Features on Demand)"],
    ["En Server Manager", "Los servidores con roles similares se agrupan", "—"],
    ["Ejemplos", "Servidor de Archivos, Controlador de Dominio, Servidor de Certificados", "Windows Server Backup, Failover Clustering, BITS, NLB, PowerShell, RSAT"],
    ["Cmdlets (p41)", "Get-/Install-/Remove-WindowsFeature sirven para los dos", "ídem"],
]) +
trampa("<p>El distractor de inversión es «los features pueden tener roles como servicios dependientes» (es al revés). El de mezcla es «un rol generalmente no provee directamente un servicio a los clientes» (eso es de los features). Y el de cambio de criterio en Features on Demand: instala «en base a las necesidades de configuración que tenga la red», no según la edición ni la licencia.</p>", prevista=True)
})

S.append({"id": "m1-s8", "titulo": "Server Manager y Herramientas Administrativas", "estrellas": 1, "pags": "p20–21", "html":
"<p>Administrar un servidor desde decenas de ventanas sueltas es lento y propenso a errores. Server Manager concentra las tareas comunes y las herramientas administrativas dan la consola específica de cada rol.</p>"
+ defi("Server Manager", "Es la herramienta gráfica principal para administrar servidores con Windows Server 2012 en forma local o remota", "M1 p20") +
"<h4>Server Manager permite (p20)</h4>"
"<ul><li>Adicionar roles y features</li><li>Iniciar sesiones de Windows PowerShell</li><li>Ver eventos</li><li>Realizar tareas de configuración de los servidores</li><li>Incluye la Herramienta «Analizador de Mejores Prácticas», que le permite al administrador conocer la «salud» de los roles en los servidores</li></ul>"
"<h4>Herramientas Administrativas (p21)</h4>"
"<p>Son herramientas que se pueden instalar cuando se agregan roles en los servidores y permiten administrar eficientemente los servidores. Son:</p>"
"<ul><li>Active Directory Administrative Center</li><li>Active Directory Users and Computers</li><li>Consola DNS</li><li>Visor de Sucesos</li><li>Group Policy Management Console</li><li>IIS Manager</li><li>Perfomance Monitor (así en la diapositiva)</li><li>Resource Monitor</li><li>Task Scheduler</li></ul>"
+ defi("RSAT", "Remote Server Administrative Tools son todas las Herramientas Administrativas que permiten administrar remotamente un servidor y que se pueden instalar por ejm. en Windows 8. La «feature» se llama RSAT", "M1 p21") +
"<p>RSAT es la vía para administrar desde una estación de trabajo, sin entrar al servidor.</p>"
+ agregado("<p>Erratas de la cátedra: «Perfomance Monitor» es <b>Performance Monitor</b>. La p21 dice «Remote Server Administrative Tools» y la p19 «Remote Server Administration Tools»: el nombre correcto es el de la p19.</p>")
})

S.append({"id": "m1-s9", "titulo": "Servicios que se ejecutan en el servidor", "estrellas": 1, "pags": "p22–23", "html":
"<p>Los roles funcionan gracias a programas que corren todo el tiempo sin usuario logueado. Si uno no arranca o se cae, el rol deja de andar; por eso hay que configurar cómo arranca y qué pasa si falla.</p>"
+ defi("Servicios", "Los servicios son programas que corren en background y ofrecen sus servicios al servidor y a los clientes", "M1 p22") +
"<ul><li>Se debe configurar el <b>tipo de arranque</b> del servicio (Automático, Manual o Deshabilitado)</li>"
"<li>Se debe configurar el <b>tipo de acción a realizar cuando el servicio se cae</b></li></ul>"
+ defi("Cuentas de Servicio Administradas", "Windows Server 2012 soporta Cuentas de Servicio Administradas, las cuales son un tipo de cuenta de dominio cuyas claves son administradas automáticamente por el Sistema Operativo, sin la intervención del administrador, lo cual previene errores en los cambios de claves de estas cuentas.", "M1 p22") +
"<p>Tres cosas que se cambian en los distractores: es una cuenta <b>de dominio</b> (no local); la clave la maneja <b>el sistema operativo</b> (no el administrador); el beneficio es <b>prevenir errores</b> en los cambios de clave.</p>"
"<h4>Herramienta para configurar los servicios (p23, imagen)</h4>"
"<p>Captura de la consola <b>Services</b> → <i>Services (Local)</i>, con columnas <b>Name, Description, Status, Startup Type, Log On As</b>. Está seleccionado <b>Print Spooler</b> (Running, Automatic, Local System) y el panel izquierdo muestra su descripción y el enlace <i>Start the service</i>. En <i>Startup Type</i> se ven valores Automatic, Manual y «Manual (Trig…)»; en <i>Log On As</i>, Local System, Local Service y Network Service. Abajo, pestañas <i>Extended</i> y <i>Standard</i>.</p>"
"<p>Los cmdlets para manejar servicios desde PowerShell están en s16 (p39).</p>"
})

S.append({"id": "m1-s10", "titulo": "Herramienta para la Administración Remota", "estrellas": 1, "pags": "p24", "html":
"<p>Sentarse frente a cada servidor no escala, y los Server Core ni siquiera tienen escritorio. Por eso lo normal es administrar a distancia.</p>"
"<ul><li>La administración remota de un servidor es el método <b>mayormente usado</b>, en lugar de logearse localmente en el servidor</li>"
"<li>Con la Herramienta de Administración Remota de Windows (<b>WindowsRM</b>) se pueden usar <b>consolas, utilitarios de línea de comandos, o Windows PowerShell</b> para realizar tareas de administración en forma remota</li>"
"<li>El <b>Escritorio Remoto</b> es una herramienta que <b>aún</b> permite la administración remota de Windows como si estuviera logeado localmente</li></ul>"
+ tabla(["", "WindowsRM", "Escritorio Remoto"], [
    ["Cómo se trabaja", "Consolas, utilitarios de línea de comandos o PowerShell contra el servidor remoto", "Sesión completa, como si estuviera logeado localmente"],
    ["En Server Manager (p34)", "«Remote management: Enabled»", "«Remote Desktop: Disabled» (por defecto)"],
    ["En sconfig (p37)", "4) Configure Remote Management", "7) Remote Desktop"],
]) +
agregado("<p>La cátedra escribe «WindowsRM»; el nombre real es <b>WinRM</b> (Windows Remote Management). En el TP1 aparece como el error «WinRM Negotiate Authentication Error».</p>")
})

S.append({"id": "m1-s11", "titulo": "Medios de instalación: ventajas y desventajas", "estrellas": 2, "pags": "p25–29", "html":
"<p>Instalar un servidor con un DVD está bien; instalar cincuenta, no. Cada medio cambia velocidad, posibilidad de actualizar la imagen y cantidad de instalaciones simultáneas. R24-T2 D2a pidió «al menos 4, con ventajas y desventajas».</p>"
"<p><b>p25 (imagen):</b> «Windows Server 2012 deployment method options include:» y tres íconos: <b>Optical disk</b>, <b>USB media</b> y <b>Windows DS</b>.</p>"
+ tabla(["Medio", "Ventajas (textual)", "Desventajas (textual)"], [
    ["Medio óptico (p26)", "Es el método tradicional de instalación", "Requiere un drive para DVD · Es más lento que USB · No se puede actualizar la imagen sin reemplazar la media · Se puede hacer una instalación por vez"],
    ["Media USB (p27)", "Todos los servidores permiten bootear de USB · La imagen puede ser actualizada junto con los drivers · Se puede usar un archivo de respuestas junto a los instaladores", "Requiere que se prepare el medio USB desde una imagen ISO"],
    ["Imagen Montada (p28)", "Con la Virtualización se puede montar una imagen e instalar desde allí la máquina virtual", "Ninguna"],
    ["Recurso Compartido de Red (p28)", "Es posible bootear el servidor desde un DVD o USB y luego conectarse a un recurso compartido dónde se encuentran los instaladores", "Es mucho más lento que usar Windows DS (Deployment Services) · Si tiene DVD o USB, es mejor usar esas herramientas para instalar"],
    ["Windows Deployment Services (p29)", "Se puede instalar el SO desde un archivo de imagen .wim o desde archivos VHD · Puede utilizar Windows Automated Installation Kit (AIK) · Los clientes bootean desde la placa de Red (PXE) · Windows DS permite múltiples instalaciones haciendo uso de las facilidades de multicast", "(la diapositiva no lista)"],
    ["System Center Configuration Manager (p29)", "(sólo nombrado)", "—"],
    ["Plantillas de Máquinas Virtuales (p29)", "(sólo nombrado)", "—"],
]) +
"<h4>Cómo se relacionan (para no mezclar)</h4>"
"<ul><li><b>Velocidad:</b> óptico es más lento que USB; recurso de red es mucho más lento que Windows DS.</li>"
"<li><b>Actualizar la imagen:</b> óptico no puede sin cambiar la media; USB sí, junto con los drivers.</li>"
"<li><b>Cantidad:</b> óptico, una instalación por vez; Windows DS, múltiples por multicast.</li>"
"<li><b>Boot:</b> USB bootea del pendrive; Windows DS, de la placa de red por PXE; recurso de red bootea de DVD o USB y después va a la red.</li>"
"<li><b>Archivo de respuestas</b> es ventaja de USB; <b>AIK</b> es de Windows DS.</li>"
"<li>La <b>imagen montada</b> es la única con desventajas «Ninguna», y sólo aplica a virtualización.</li></ul>"
+ trampa("<p>R24-T2 D2a: «Medios desde los cuales se puede instalar Windows Server (al menos 4). Ventajas y desventajas de cada uno». Elegí los cuatro con ventajas y desventajas completas en la diapositiva: óptico, USB, imagen montada y recurso de red (Windows DS como quinto, con sus cuatro ventajas). En múltiple choice, los distractores pasan una ventaja o desventaja de un medio a otro: «una instalación por vez» le pertenece al óptico, «archivo de respuestas» al USB, «multicast» a Windows DS.</p>")
})

S.append({"id": "m1-s12", "titulo": "Tipos de instalación, requerimientos de hardware y proceso", "estrellas": 1, "pags": "p30–32", "html":
"<p>Antes de arrancar el instalador hay que saber si se actualiza un servidor existente o se instala uno limpio, y si el hardware alcanza.</p>"
"<h4>Tipos de Instalación (p30, imagen)</h4>"
"<p>Pantalla «Install Windows → Which type of installation do you want?»:</p>"
+ tabla(["Opción", "Texto de la pantalla"], [
    ["Upgrade", "Keep your files, settings, and programs and upgrade Windows. Be sure to back up your files before upgrading."],
    ["Custom (advanced)", "Install a clean copy of Windows, select where you want to install it, or make changes to disks and partitions. This option does not keep your files, settings, and programs."],
]) +
"<p>Abajo dice «Upgrade has been disabled — To upgrade, start the installation from Windows»: el upgrade sólo se habilita si el instalador se lanza desde un Windows ya instalado; booteando del medio, sólo queda Custom.</p>"
"<h4>Requerimientos de Hardware (p31)</h4>"
+ tabla(["Requisito", "Valor"], [
    ["Arquitectura de procesador", "x64"],
    ["Velocidad de procesador", "1.4 GHz"],
    ["Memoria RAM", "512 MB"],
    ["Espacio en disco", "32 GB"],
    ["Nota", "Mayor espacio en disco es necesario para servidores que poseen más de 16 GB de RAM"],
]) +
"<p>Los números se prestan a cruzarse: 512 MB de RAM, 32 GB de disco, y el umbral de 16 GB de RAM. El TP1 usa 512 MB para el Core.</p>"
"<h4>Proceso de Instalación (p32, imagen)</h4>"
"<p>Primera pantalla del «Programa de instalación de Windows» (Windows Server 2012): se elige <b>Idioma que va a instalar</b>, <b>Formato de hora y moneda</b> y <b>Teclado o método de entrada</b>, y luego «Siguiente». La diapositiva no muestra los pasos siguientes.</p>"
})

S.append({"id": "m1-s13", "titulo": "Configuraciones post-instalación", "estrellas": 1, "pags": "p33–34", "html":
"<p>El servidor recién instalado tiene un nombre aleatorio, IP por DHCP y está en un grupo de trabajo: así no sirve como servidor. Lo primero es dejarlo identificable, en red y administrable.</p>"
"<h4>Configuraciones postinstalación (p33)</h4>"
"<ol><li>Configurar la dirección IP</li><li>Configurar el nombre del servidor</li><li>Unir el servidor al dominio de Active Directory</li><li>Configurar la Zona Horaria</li><li>Activar las actualizaciones automáticas</li><li>Habilitar el escritorio remoto</li><li>Configurar el firewall</li></ol>"
"<h4>Configurar el Servidor con el Server Manager (p34, imagen)</h4>"
"<p>Captura de <b>Server Manager → Local Server → PROPERTIES</b>. Menú izquierdo: Dashboard, Local Server, All Servers, File and Storage Services. Cada tarea de p33 tiene su campo en esta pantalla:</p>"
+ tabla(["Campo en Local Server", "Valor en la captura", "Tarea de p33"], [
    ["Computer name", "WIN-7H34LT5DP0H (nombre aleatorio)", "Configurar el nombre"],
    ["Workgroup", "WORKGROUP", "Unir al dominio"],
    ["Ethernet", "IPv4 address assigned by DHCP, IPv6 enabled", "Configurar la dirección IP"],
    ["Windows Firewall", "Public: On", "Configurar el firewall"],
    ["Remote management", "Enabled", "(administración remota, s10)"],
    ["Remote Desktop", "Disabled", "Habilitar el escritorio remoto"],
    ["Windows Update", "Not configured", "Activar actualizaciones automáticas"],
    ["Time zone", "(UTC+10:…)", "Configurar la zona horaria"],
]) +
"<p>También muestra NIC Teaming (Disabled), Windows Error Reporting (Off), IE Enhanced Security Configuration (On), Product ID (Not activated), versión Microsoft Windows NT 6.2.8400.0 y hardware (Microsoft Corporation Virtual Machine, 4 GB RAM).</p>"
"<p>En un Server Core, las mismas tareas se hacen con <code>sconfig.cmd</code> (s15). Unir al dominio sin conectividad: <code>djoin</code> (s14).</p>"
})

S.append({"id": "m1-s14", "titulo": "Unión al dominio en forma offline (djoin)", "estrellas": 1, "pags": "p35", "html":
"<p>Unir un servidor al dominio normalmente exige que vea un controlador de dominio en ese momento. Cuando no hay conectividad (o se prepara antes), la unión offline divide la operación en dos máquinas mediante un archivo.</p>"
"<h4>Pasos (p35, textual)</h4>"
"<ol><li>Se debe asegurar que el usuario que hace la operación tenga privilegios de administrador o privilegios para unir computadoras al dominio</li>"
"<li>Se debe ejecutar <b>en el controlador de dominio</b> el comando <code>djoin</code> para generar el archivo y reservar el nombre del servidor a unir</li>"
"<li>Se debe transferir el archivo generado en el controlador de dominio al servidor que se quiere unir</li>"
"<li>Se debe ejecutar el comando <code>djoin</code> <b>en el servidor que se quiere unir</b> y luego se lo debe reinicializar</li></ol>"
"<p><code>djoin</code> se ejecuta <b>dos veces</b>, en dos máquinas distintas: primero en el DC (genera archivo y reserva nombre), después en el servidor (aplica el archivo y reinicia).</p>"
"<p>La diapositiva no da los parámetros de <code>djoin</code>; no se agregan acá.</p>"
})

S.append({"id": "m1-s15", "titulo": "Configurar un Server Core con sconfig.cmd", "estrellas": 2, "pags": "p36–37", "html":
"<p>Sin GUI no hay Server Manager local para las tareas post-instalación. <code>sconfig.cmd</code> es un menú de texto que las resuelve con números.</p>"
"<p>Se ejecuta el comando <code>sconfig.cmd</code> <b>en el servidor con la versión core</b> y se puede (p36):</p>"
"<ul><li>Configurar Información de dominio</li><li>Cambiar el Nombre del Servidor</li><li>Adicionar cuentas de administrador con privilegios locales</li><li>Configurar WindowsRM</li><li>Habilitar las actualizaciones automáticas</li><li>Configurar el escritorio remoto</li><li>Configurar la placa de red</li><li>Configurar dia y hora</li><li>Ejecutar restart del sistema</li><li>Ejecutar Shutdown del sistema</li></ul>"
"<h4>Menú «Server Configuration» (p37, imagen)</h4>"
"<pre class=\"cmd\">1) Domain/Workgroup:            Workgroup:  WORKGROUP\n2) Computer Name:               WIN-ONWR89345\n3) Add Local Administrator\n4) Configure Remote Management\n5) Windows Update Settings:     Manual\n6) Download and Install Updates\n7) Remote Desktop:              Disabled\n8) Network Settings\n9) Date and Time\n10) Log Off User\n11) Restart Server\n12) Shut Down Server\n13) Exit to Command Line\nEnter number to select an option:</pre>"
"<p>La ventana se titula «Administrator: C:\\Windows\\system32\\cmd.exe - sconfig». Lo que <b>no</b> está en la lista: instalar roles o features (eso se hace con PowerShell o en forma remota desde Server Manager).</p>"
"<p>Las opciones que usa el TP1: <b>2 Computer Name</b> y <b>8 Network Settings → 1 Set Network Adapter Address → S</b> (IP estática); el TP2 usa la <b>1 Domain/Workgroup → D</b> para unir el Core al dominio.</p>"
})

S.append({"id": "m1-s16", "titulo": "Windows PowerShell y cmdlets comunes", "estrellas": 2, "pags": "p38–41", "html":
"<p>Repetir la misma tarea en veinte servidores con clics es lento y no deja registro. PowerShell la convierte en un comando o un script que se repite igual. R24-T2 D2b pidió «¿Qué es Windows PowerShell? Dé un ejemplo».</p>"
+ defi("Windows PowerShell", "Es un lenguaje de scripting y una interface de línea de comandos", "M1 p38") +
"<ul><li>Se ejecutan <b>cmdlets</b></li><li>Está diseñado para <b>automatizar las tareas administrativas</b> y es un lenguaje pensado <b>puramente para administrar el Sistema Operativo</b></li><li>El lenguaje está formado por <b>verbos y sustantivos</b></li><li>Algunos de los verbos: Get, New, Set, Restart, Resume, Stop, Suspend, Clear, Limit, Remove, etc.</li></ul>"
"<p>Un cmdlet es <i>Verbo-Sustantivo</i>: en <code>Get-Service</code>, «Get» es el verbo y «Service» el sustantivo.</p>"
"<h4>Service Cmdlets (p39)</h4>"
+ tabla(["Cmdlet", "Qué hace (textual)"], [
    ["Get-Service", "Visualiza las propiedades de un servicio"],
    ["New-Service", "Crea un Nuevo servicio"],
    ["Restart-Service", "Rearranca un servicio"],
    ["Resume-Service", "Reanuda un servicio suspendido"],
    ["Set-Service", "Configura las propiedades de un servicio"],
    ["Start-Service", "Inicia un servicio parado"],
    ["Stop-Service", "Para un servicio en ejecución"],
    ["Suspend-Service", "Suspende un servicio"],
]) +
"<p>Pares que se confunden: <b>Resume</b> reanuda un servicio <i>suspendido</i>; <b>Start</b> inicia uno <i>parado</i>. <b>Get</b> visualiza propiedades; <b>Set</b> las configura.</p>"
"<h4>Cmdlets para el Log de Eventos (p40)</h4>"
+ tabla(["Cmdlet", "Qué hace (textual)"], [
    ["Get-EventLog", "Muestra los eventos registrados en un log específico"],
    ["Clear-EventLog", "Borra todas las entradas en un log específico"],
    ["Limit-EventLog", "Configura la edad y el tamaño de un log de eventos"],
    ["New-EventLog", "Crea un Nuevo log de eventos"],
    ["Remove-EventLog", "Elimina un log de eventos personalizado"],
    ["Show-EventLog", "Muestra el log de eventos de una computadora"],
    ["Write-EventLog", "Permite escribir eventos en un log de eventos"],
]) +
"<p><b>Clear</b> borra las entradas pero el log sigue existiendo; <b>Remove</b> elimina el log (personalizado). <b>Get</b> muestra eventos de un log específico; <b>Show</b> muestra el log de eventos de una computadora.</p>"
"<h4>Cmdlets para procesos (p40)</h4>"
"<ul><li><code>Get-Process</code>: obtiene información sobre un proceso</li><li><code>Start-Process</code>: arranca un proceso</li></ul>"
"<h4>Módulo ServerManager (p41)</h4>"
+ tabla(["Cmdlet", "Qué hace (textual)"], [
    ["Get-WindowsFeature", "Muestra la lista de «roles» y «features» de un servidor. Muestra si las «features» están instaladas y si están disponibles"],
    ["Install-WindowsFeature", "Instala un «role» o una «feature» en el servidor"],
    ["Add-WindowsFeature", "Es un alias del comando anterior y está disponible en versiones previas del Sistema operativo"],
    ["Remove-WindowsFeature", "Desinstala un «role» o «feature»"],
]) +
"<p>Aunque se llamen «WindowsFeature», sirven para <b>roles y features</b>.</p>"
+ ej("<p>Para el «dé un ejemplo»: <code>Get-Service</code> visualiza las propiedades de un servicio; <code>Install-WindowsFeature</code> instala un rol o feature. El M2 p27 da uno de la cátedra para un Core: <code>Install-Windowsfeature –name AD-Domain-Services</code> (instala los binarios del rol de controlador de dominio).</p>")
+ trampa("<p>R24-T2 D2b y MOD 2b. El parcial teórico no pide sintaxis, pero el ejemplo es obligatorio: nombrá un cmdlet y decí qué hace. Distractores esperables: «verbos y adjetivos» en vez de verbos y sustantivos; «pensado para desarrollar aplicaciones» en vez de puramente para administrar el SO.</p>")
})

S.append({"id": "m1-s17", "titulo": "Windows PowerShell ISE", "estrellas": 2, "pags": "p42", "html":
"<p>Escribir y depurar scripts largos en una consola de línea de comandos es incómodo. ISE da un editor gráfico para escribirlos, ejecutarlos y corregirlos.</p>"
+ defi("Windows PowerShell ISE", "Es un entorno de scripting integrado con interface gráfica que ayuda en la ejecución de los scripts en PowerShell", "M1 p42") +
"<p><b>Captura de p42:</b> ventana «Windows PowerShell Integrated Scripting Environment (ISE)», con menú File, Edit, View, Debug, Help; pestañas de scripts (<i>Untitled1.ps1</i>, <i>Sample.ps1</i>); botones para ejecutar y detener; y un panel de edición con números de línea mostrando un script con <code>if</code>, <code>Write-Host</code>, <code>Read-Host</code>, <code>foreach</code>. Abajo, la barra de estado (Ln 1 Col 1).</p>"
"<h4>PowerShell vs. PowerShell ISE (MOD 2b)</h4>"
+ tabla(["", "Windows PowerShell", "Windows PowerShell ISE"], [
    ["Qué es", "Lenguaje de scripting e interface de línea de comandos", "Entorno de scripting integrado"],
    ["Interfaz", "Línea de comandos", "Interface gráfica"],
    ["Para qué", "Ejecutar cmdlets y automatizar tareas administrativas", "Ayudar en la ejecución de los scripts en PowerShell"],
    ["Relación", "Es el lenguaje", "Es la herramienta para trabajar con scripts de ese lenguaje; no es otro lenguaje"],
]) +
trampa("<p>MOD 2b: «Diferencia entre Windows PowerShell y Windows PowerShell ISE». R24-T2 D2b: «Windows PowerShell ISE: qué es y para qué sirve». La diferencia en una frase: PowerShell es el lenguaje y la línea de comandos; ISE es el entorno gráfico integrado para escribir y ejecutar scripts de ese lenguaje. No confundir ISE con <code>sconfig.cmd</code> (menú de texto del Core) ni con Server Manager.</p>")
})

# ---------------------------------------------------------------- QUIZ
Q = []
def q(n, sec, tema, pide, sobre, ops, expl):
    Q.append({"id": f"m1-q{n:02d}", "seccion": sec, "tema": tema, "pide": pide, "sobre": sobre,
              "opciones": [{"t": t, "v": v} for t, v in ops], "explicacion": expl})

V, F = True, False

# --- Servicio de directorio (8)
q(1, "m1-s3", "Definición de Servicio de Directorio", "verdaderas", "la definición de Servicio de Directorio del Módulo 1", [
 ("Es una aplicación que almacena y organiza la información de usuarios y recursos de una red.", V),
 ("Permite a los administradores gestionar el acceso de los usuarios a los recursos de la red.", V),
 ("La mayoría de sus implementaciones se basan en X.500 y SQL, y utilizan la suite de TCP/IP.", F),
 ("La mayoría de sus implementaciones están basadas en X.500 y LDAP, y usan la suite TCP/IP.", V),
 ("Almacena usuarios y recursos, pero la gestión del acceso a esos recursos queda en cada servidor.", F),
],
"La definición de M1 p8 tiene tres partes: almacena y organiza la información de usuarios y recursos; permite a los administradores gestionar el acceso de esos usuarios a los recursos; y la mayoría de las implementaciones se basan en X.500 y LDAP sobre TCP/IP. La que cambia LDAP por SQL mezcla el directorio con una base de datos de propósito general (SQL es el estándar de esas bases, M2 p14). La que deja la gestión del acceso en cada servidor contradice la segunda parte de la definición: justamente el directorio centraliza esa gestión.")

q(2, "m1-s3", "Implementaciones de distintas plataformas", "verdaderas", "las implementaciones de Servicio de Directorio de distintas plataformas", [
 ("NIS (Network Information Services) fue implementado por Sun para entornos UNIX.", V),
 ("eDirectory fue desarrollado por Sun y está soportado únicamente en entornos UNIX.", F),
 ("Open DS es la nueva generación de servicio de directorio abierto implementado por Sun.", V),
 ("Open Directory es la implementación de Novell para Linux, soportada también por Windows.", F),
 ("Open Directory es el servicio de directorio de MAC OS X.", V),
],
"Según M1 p9: NIS es de Sun para UNIX; eDirectory es de Novell, soportado por Network (NetWare), Windows y Linux; Red Hat tiene su propio servicio; Active Directory es de Microsoft; Open Directory es de MAC OS X; Open DS es la nueva generación abierta de Sun. La afirmación que atribuye eDirectory a Sun y sólo a UNIX le pega los datos de NIS. La que dice que Open Directory es de Novell para Linux le pega los datos de eDirectory: Open Directory es de Apple, MAC OS X.")

q(3, "m1-s3", "Implementaciones de distintas plataformas", "falsas", "las implementaciones de Servicio de Directorio", [
 ("eDirectory fue desarrollado por Novell y es soportado por Network, Windows y Linux.", V),
 ("NIS fue desarrollado por Novell para entornos UNIX, como así también para entornos Windows.", F),
 ("Red Hat cuenta con su propio Servicio de Directorio, distinto del de Microsoft.", V),
 ("Active Directory es la única implementación de Servicio de Directorio basada en LDAP.", F),
 ("Active Directory es la implementación de Servicio de Directorio de Microsoft.", V),
],
"Se piden las falsas. La de NIS es falsa dos veces: NIS es de Sun, no de Novell, y la diapositiva lo ubica sólo en entornos UNIX (el «como así también» agrega una mitad falsa). La que dice que Active Directory es la única basada en LDAP inventa un absoluto: M1 p8 dice que la mayoría de las implementaciones se basan en X.500 y LDAP, y la p11 muestra LDAP compartido por Linux, Unix, Windows y OS/2. Las de eDirectory (Novell; Network, Windows y Linux), Red Hat y Active Directory de Microsoft son textuales de p9.")

q(4, "m1-s3", "Servicio de Directorio de Microsoft", "verdaderas", "las características del Servicio de Directorio implementado por Microsoft en Windows Server 2012", [
 ("Brinda un control centralizado de los recursos de la red.", V),
 ("Permite administrar los recursos en forma centralizada o descentralizada, según las necesidades de la empresa.", V),
 ("Permite sólo una administración centralizada, porque el control de los recursos es centralizado.", F),
 ("Optimiza el tráfico de la red.", V),
 ("Almacena en forma segura los objetos dentro de una estructura física de servidores.", F),
],
"M1 p10 lista cuatro características: control centralizado de los recursos; administración centralizada o descentralizada, según las necesidades de la empresa; almacena en forma segura los objetos dentro de una estructura lógica; optimiza el tráfico de la red. La que dice «sólo centralizada» confunde control con administración e inventa una restricción: la administración puede ser descentralizada. La que habla de estructura física cambia el ámbito: los objetos se guardan en una estructura lógica (la estructura física es otro tema, M2 p17).")

q(5, "m1-s3", "Diagrama del directorio (p11)", "verdaderas", "el diagrama de integración del directorio de la diapositiva 11", [
 ("El directorio se relaciona con DNS a través de entradas (Entries).", V),
 ("Exchange utiliza el directorio como libreta de direcciones (Address book).", V),
 ("Las políticas de grupo utilizan el directorio como almacén de clases (Class store).", F),
 ("La seguridad se vincula con el directorio mediante credenciales (Credentials).", V),
 ("La replicación se vincula al directorio a través de las computadoras y las impresoras.", F),
],
"En el diagrama de M1 p11 cada servicio se conecta a la pirámide «Directory» con un rótulo: DNS con Entries, Exchange con Address book, COM components con Class store, Replication con Replicated storage, Services/Resources con Computers y Printers, Directory enabled networks con IPSec y QoS, Security con Credentials. La afirmación del Class store se lo asigna a las políticas de grupo, pero es de los componentes COM. La de la replicación le asigna computadoras e impresoras, que son el rótulo de Services/Resources; la replicación va con Replicated storage.")

q(6, "m1-s3", "Diagrama del directorio (p11)", "falsas", "lo que muestra la diapositiva 11 sobre el Servicio de Directorio", [
 ("Los componentes COM se relacionan con el directorio a través del almacén de clases (Class store).", V),
 ("Las redes habilitadas para directorio se asocian con IPSec y QoS.", V),
 ("Las computadoras e impresoras se asocian a la seguridad, a través de las credenciales.", F),
 ("La replicación aparece asociada al almacenamiento replicado (Replicated storage).", V),
 ("El anillo LDAP muestra que el directorio sólo lo usan servidores y clientes Windows.", F),
],
"Se piden las falsas. Computers y Printers es el rótulo de la flecha hacia Services/Resources; la seguridad va con Credentials, así que esa afirmación mezcla dos flechas. La del anillo LDAP inventa una restricción: la imagen izquierda de p11 rodea a LDAP con Linux, Unix, Windows y OS/2, justamente para mostrar que plataformas distintas usan el mismo directorio. Class store para COM components, IPSec/QoS para Directory enabled networks y Replicated storage para Replication son los rótulos reales del diagrama.")

q(7, "m1-s3", "Servicio de Directorio en el servidor", "verdaderas", "el Servicio de Directorio como recurso de un servidor Windows", [
 ("Figura entre los recursos que brinda un servidor, junto a los servicios de infraestructura como DNS y DHCP.", V),
 ("Es un servicio de infraestructura, en la misma categoría que DNS, DHCP e Internet.", F),
 ("La función Controlador de Dominio corresponde al Servicio de Directorio en Windows Server 2012.", V),
 ("Es una aplicación hospedada, en la misma categoría que el correo y la base de datos.", F),
 ("En la p11 aparece basado en LDAP y accedido desde Linux, Unix, Windows y OS/2.", V),
],
"M1 p4 lista los recursos de un servidor en categorías separadas: Servicios de Directorio; Servicios de Infraestructura (DNS, DHCP, Internet); Aplicaciones Hospedadas (correo, base de datos, inventario, antivirus, actualizaciones); Archivos e Impresoras; Acceso de Red. Por eso es falso ubicar al directorio como infraestructura o como aplicación hospedada: tiene categoría propia. La p17 lista entre las funciones «Controlador de Dominio: Servicio de Directorio», y la p11 lo muestra sobre LDAP con plataformas mixtas.")

q(8, "m1-s3", "Servicio de Directorio", "falsas", "el Servicio de Directorio", [
 ("Almacena y organiza la información de los usuarios, pero no la de los recursos de la red.", F),
 ("Se basa en X.500 y LDAP, por lo que no puede funcionar sobre la suite TCP/IP.", F),
 ("La implementación de Microsoft guarda los objetos en forma segura dentro de una estructura lógica.", V),
 ("NIS, eDirectory y Open Directory muestran que existe en distintas plataformas, no sólo en Windows.", V),
 ("Optimiza el tráfico de la red, como así también elimina la necesidad de DNS en el dominio.", F),
],
"Se piden las falsas. La primera corta la definición de M1 p8: el directorio almacena información de usuarios y también de recursos. La segunda invierte la relación: la misma definición dice que las implementaciones se basan en X.500 y LDAP y utilizan la suite de TCP/IP. La última arranca con una característica real de p10 (optimiza el tráfico) y le agrega una mitad inventada: el diagrama de p11 muestra a DNS integrado con el directorio, no reemplazado. Las otras dos son textuales de p10 y p9.")

# --- Roles / funciones / features (8)
q(9, "m1-s6", "Roles", "verdaderas", "los roles en Windows Server 2012", [
 ("Son un conjunto de componentes de servicios que ofrecen una funcionalidad determinada asociada al rol que representan.", V),
 ("En la consola de Server Manager, los servidores que tienen roles similares son agrupados.", V),
 ("Al instalarlos se agregan sus componentes, pero las opciones y servicios dependientes se configuran a mano.", F),
 ("Al instalar un rol, el servidor configura las opciones y servicios dependientes necesarios para que funcione.", V),
 ("Son componentes del servidor que generalmente no proveen directamente un servicio a los clientes.", F),
],
"M1 p17 define los roles con tres puntos: conjunto de componentes de servicios con una funcionalidad determinada; Server Manager agrupa los servidores con roles similares; al instalar un rol, además de agregar componentes, el servidor configura opciones y servicios dependientes. La afirmación de configurar a mano tiene la primera mitad bien y la segunda contradice la diapositiva. La que dice que no proveen servicio directo a los clientes es la descripción de los features (p18), no de los roles.")

q(10, "m1-s6", "Funciones", "verdaderas", "las funciones que la diapositiva 17 enumera para Windows Server 2012", [
 ("Servidor de Archivos.", V),
 ("Controlador de Dominio: Servicio de Directorio.", V),
 ("Servidor de Certificados.", V),
 ("Servidor de Infraestructura: DNS y DHCP.", F),
 ("Servidor de Backup (Windows Server Backup).", F),
],
"La lista «Funciones» de M1 p17 tiene exactamente tres ítems: Servidor de Archivos, Controlador de Dominio: Servicio de Directorio y Servidor de Certificados. DNS y DHCP existen como roles (TP3) y la p4 los nombra como Servicios de Infraestructura, pero no están en esa lista. Windows Server Backup es un feature: la p18 lo da como ejemplo de prestación, junto con Failover Clustering. P25-T2 D2 pidió justamente estas tres funciones.")

q(11, "m1-s7", "Roles vs. features", "falsas", "los roles y los features de Windows Server 2012", [
 ("Windows Server Backup y Failover Clustering son ejemplos de features.", V),
 ("Los features pueden tener roles como servicios dependientes.", F),
 ("Un rol, a diferencia de un feature, generalmente no provee directamente un servicio a los clientes.", F),
 ("Features on Demand permite instalar features desde un origen instalador (archivos o imagen).", V),
 ("Features on Demand instala roles completos desde Internet, sin necesitar ningún origen instalador.", F),
],
"Se piden las falsas. La dependencia va al revés: según M1 p18 los roles pueden tener features como servicios dependientes, no los features roles. La segunda falsa invierte quién no provee servicio directo: eso es de los features; el rol ofrece una funcionalidad asociada al rol. La de Features on Demand cambia todo: es una característica del sistema que instala features (no roles) desde un origen instalador, archivos o imagen, según las necesidades de la red. Backup y Failover Clustering son los ejemplos textuales de p18.")

q(12, "m1-s7", "Ejemplos de features", "verdaderas", "los features que menciona la diapositiva 19", [
 (".NET Framework 4.5 y Background Intelligent Transfer Service (BITS).", V),
 ("Windows Bitlocker Drive Encryption y Cliente NFS.", V),
 ("Servidor de Certificados y Servidor de Archivos.", F),
 ("Group Policy Management y Network Load Balancing (NLB).", V),
 ("Remote Server Administration Tools y Windows PowerShell.", V),
],
"M1 p19 lista como features: .NET Framework 4.5, BITS, Windows Bitlocker Drive Encryption, Cliente NFS, Group Policy Management, Network Load Balancing, Remote Server Administration Tools, Windows PowerShell, Telnet Client y Telnet Server, y Windows Server Migration Tools. Servidor de Certificados y Servidor de Archivos no son features: son dos de las tres funciones de p17 (la tercera es Controlador de Dominio). Ojo con PowerShell y RSAT: son features, no roles.")

q(13, "m1-s7", "Features", "falsas", "los features (prestaciones) de Windows Server 2012", [
 ("Son componentes que forman parte del servidor.", V),
 ("Telnet Client y Telnet Server, como así también Windows Server Migration Tools, son features.", V),
 ("Windows PowerShell es un rol del servidor, mientras que RSAT es un feature.", F),
 ("Features on Demand los instala según la edición y el tipo de licencia del servidor.", F),
],
"Se piden las falsas. Windows PowerShell figura en la lista de features de M1 p19, igual que Remote Server Administration Tools: decir que PowerShell es un rol mezcla las categorías. Features on Demand, según p18, instala los features desde un origen instalador «en base a las necesidades de configuración que tenga la red»; la edición o la licencia no aparecen en la diapositiva. Que los features son componentes que forman parte del servidor (p18) y que Telnet y Migration Tools son features (p19) es textual.")

q(14, "m1-s7", "Rol vs. feature y cmdlets", "verdaderas", "la diferencia entre roles y features y cómo se instalan", [
 ("El rol ofrece la funcionalidad asociada a él; el feature generalmente no da un servicio directo a los clientes.", V),
 ("Los roles se instalan desde Server Manager, pero los features sólo pueden instalarse con PowerShell.", F),
 ("Desde Server Manager se pueden adicionar tanto roles como features.", V),
 ("Get-WindowsFeature muestra sólo los features; los roles se listan con Get-Service.", F),
 ("Install-WindowsFeature instala tanto un role como una feature en el servidor.", V),
],
"La diferencia de fondo sale de p17 y p18: el rol ofrece una funcionalidad determinada; el feature generalmente no provee directamente un servicio a los clientes. Server Manager permite adicionar roles y features (p20), así que es falso que los features sólo se instalen por PowerShell. Get-WindowsFeature muestra la lista de roles y features (p41); Get-Service es otro cmdlet real que visualiza las propiedades de un servicio (p39), no lista roles. Install-WindowsFeature instala un role o una feature.")

q(15, "m1-s6", "Instalación de un rol", "verdaderas", "la instalación de un rol en Windows Server 2012", [
 ("Además de agregar los componentes, el servidor configura las opciones y servicios dependientes necesarios.", V),
 ("Un rol puede necesitar features como servicios dependientes.", V),
 ("Un rol sólo puede instalarse en el servidor local, nunca en un servidor remoto.", F),
 ("Server Manager agrupa al servidor con los que tienen la misma edición de Windows Server.", F),
 ("Remove-WindowsFeature permite desinstalar un rol o un feature.", V),
],
"Al instalar un rol el servidor configura opciones y servicios dependientes (p17), y esos servicios dependientes pueden ser features (p18). Remove-WindowsFeature desinstala un role o feature (p41). Es falso que sólo pueda instalarse en local: Server Manager administra servidores en forma local o remota (p20) y en el TP1 se instala un rol en el Core desde el servidor con GUI. Server Manager agrupa los servidores por roles similares, no por edición: esa afirmación cambia el criterio de agrupamiento.")

q(16, "m1-s6", "Funciones y roles", "falsas", "las funciones y los roles de la diapositiva 17", [
 ("La función Controlador de Dominio corresponde, según la diapositiva, al servicio DNS.", F),
 ("El Servidor de Certificados figura entre las funciones de Windows Server 2012.", V),
 ("Las funciones son tres: Servidor de Archivos, Controlador de Dominio y Servidor de Impresión.", F),
 ("Un rol es un conjunto de componentes de servicios con una funcionalidad determinada.", V),
 ("Un rol agrupa features que no requieren ningún servicio dependiente para funcionar.", F),
],
"Se piden las falsas. La p17 escribe «Controlador de Dominio: Servicio de Directorio», no DNS; DNS es un servicio de infraestructura (p4). Las funciones son tres, pero la tercera es Servidor de Certificados, no de Impresión: esa afirmación conserva el conteo y cambia un ítem. La última contradice la diapositiva: al instalar un rol el servidor configura los servicios dependientes necesarios para su funcionamiento. Que el Servidor de Certificados es una función y la definición de rol son textuales.")

# --- Core / PowerShell / ISE (8)
q(17, "m1-s5", "Server Core", "verdaderas", "Windows Server Core", [
 ("Es una versión de instalación del sistema operativo sin interface gráfica.", V),
 ("Es más seguro y ofrece una opción de instalación que requiere menos recursos de hardware.", V),
 ("Una vez instalado no puede ser convertido a la opción con interface gráfica.", F),
 ("Es la opción de instalación por defecto de Windows Server 2012.", V),
 ("Sólo puede administrarse localmente, usando sconfig.cmd y Windows PowerShell.", F),
],
"M1 p16: Server Core es la versión de instalación sin interface gráfica; es más seguro y requiere menos recursos de hardware; puede ser convertido a la opción con interface gráfica; es la opción por defecto de Windows Server 2012; se administra localmente con sconfig.cmd y PowerShell, y se puede administrar remotamente habilitando la opción de administración remota. Las dos falsas inventan restricciones: que no puede convertirse a GUI y que sólo se administra en forma local.")

q(18, "m1-s5", "Server Core", "falsas", "Windows Server Core", [
 ("Se administra localmente usando sconfig.cmd y Windows PowerShell.", V),
 ("Se puede administrar remotamente habilitando la opción de administración remota.", V),
 ("Requiere más recursos de hardware que la instalación con GUI, aunque es más seguro.", F),
 ("Es la opción por defecto de Windows Server 2012, como así también la única que admite roles.", F),
 ("Puede convertirse a la opción con interface gráfica, pero sólo reinstalando el sistema operativo.", F),
],
"Se piden las falsas. La de los recursos invierte el rasgo: p16 dice que Server Core requiere menos recursos de hardware. La de los roles arranca bien (es la opción por defecto) y agrega una mitad inventada: los roles se instalan en ambas opciones, y en el TP1 se instala uno en el Core en forma remota. La de la conversión inventa una condición: la diapositiva dice que puede ser convertido a la opción con GUI, sin hablar de reinstalar. La administración local con sconfig.cmd y PowerShell, y la remota habilitándola, son textuales.")

q(19, "m1-s15", "sconfig.cmd", "verdaderas", "lo que permite hacer sconfig.cmd en un Server Core", [
 ("Configurar la información de dominio y cambiar el nombre del servidor.", V),
 ("Adicionar cuentas de administrador con privilegios locales.", V),
 ("Instalar roles y features en el servidor Core, como Print and Document Services.", F),
 ("Configurar WindowsRM y el escritorio remoto.", V),
 ("Configurar remotamente los Core, ejecutándolo en el controlador de dominio.", F),
],
"Según M1 p36, sconfig.cmd se ejecuta en el servidor con la versión core y permite: configurar información de dominio, cambiar el nombre, adicionar administradores locales, configurar WindowsRM, habilitar actualizaciones automáticas, configurar el escritorio remoto, la placa de red, día y hora, y hacer restart y shutdown. Instalar roles o features no está en la lista ni en el menú de p37; en el TP1 eso se hace con Add Roles and Features desde Server Manager de otro servidor. Tampoco se ejecuta en el controlador de dominio: se ejecuta en el propio Core.")

q(20, "m1-s15", "Menú de sconfig (p37)", "falsas", "el menú Server Configuration de sconfig.cmd", [
 ("La opción 1 es Domain/Workgroup y la 2 es Computer Name.", V),
 ("La opción 8 es Network Settings y la 9 es Date and Time.", V),
 ("La opción 4 es Remote Desktop y la 7 es Configure Remote Management.", F),
 ("Las opciones 11 y 12 son Restart Server y Shut Down Server.", V),
 ("La opción 13 es Download and Install Updates.", F),
],
"Se piden las falsas. El menú de M1 p37 es: 1 Domain/Workgroup, 2 Computer Name, 3 Add Local Administrator, 4 Configure Remote Management, 5 Windows Update Settings, 6 Download and Install Updates, 7 Remote Desktop, 8 Network Settings, 9 Date and Time, 10 Log Off User, 11 Restart Server, 12 Shut Down Server, 13 Exit to Command Line. La afirmación de la 4 y la 7 las intercambia. La de la 13 le asigna la descarga de actualizaciones, que es la 6; la 13 sale a la línea de comandos.")

q(21, "m1-s16", "Windows PowerShell", "verdaderas", "Windows PowerShell", [
 ("Es un lenguaje de scripting y una interface de línea de comandos.", V),
 ("En PowerShell se ejecutan cmdlets.", V),
 ("Está pensado para desarrollar aplicaciones de usuario, como así también para administrar el SO.", F),
 ("Está diseñado para automatizar las tareas administrativas.", V),
 ("Su lenguaje se forma con sustantivos y adjetivos, como en Get-Service o Set-Service.", F),
],
"M1 p38: PowerShell es un lenguaje de scripting y una interface de línea de comandos; se ejecutan cmdlets; está diseñado para automatizar las tareas administrativas y es un lenguaje pensado puramente para administrar el Sistema Operativo; el lenguaje está formado por verbos y sustantivos (Get, New, Set, Restart, Resume, Stop, Suspend, Clear, Limit, Remove). La del desarrollo de aplicaciones agrega con «como así también» algo que la palabra «puramente» excluye. La de sustantivos y adjetivos cambia verbos por adjetivos: Get y Set son verbos.")

q(22, "m1-s17", "PowerShell ISE", "verdaderas", "Windows PowerShell ISE", [
 ("Es un entorno de scripting integrado.", V),
 ("Tiene interface gráfica.", V),
 ("Ayuda en la ejecución de los scripts en PowerShell.", V),
 ("Es un lenguaje de scripting nuevo que reemplaza a los cmdlets.", F),
 ("Es el menú de Server Core para configurar la red y el dominio.", F),
],
"La definición de M1 p42 es «un entorno de scripting integrado con interface gráfica que ayuda en la ejecución de los scripts en PowerShell»: las tres primeras afirmaciones son sus partes. ISE no es otro lenguaje ni reemplaza a los cmdlets: es la herramienta gráfica para trabajar con scripts del mismo PowerShell, que ejecuta cmdlets. El menú de texto del Core para configurar red y dominio es sconfig.cmd (p36–37), una herramienta distinta y sin interface gráfica.")

q(23, "m1-s17", "PowerShell vs. ISE", "falsas", "la diferencia entre Windows PowerShell y Windows PowerShell ISE", [
 ("PowerShell es la interface de línea de comandos que ejecuta cmdlets; ISE es un entorno gráfico para sus scripts.", V),
 ("ISE es una interface de línea de comandos sin gráficos, pensada para administrar Server Core.", F),
 ("PowerShell tiene interface gráfica integrada, y ISE es su versión de sólo línea de comandos.", F),
 ("Los dos trabajan con scripts de PowerShell, pero ISE agrega un entorno integrado con interface gráfica.", V),
],
"Se piden las falsas. PowerShell es lenguaje de scripting e interface de línea de comandos (p38); ISE es un entorno de scripting integrado con interface gráfica que ayuda en la ejecución de scripts de PowerShell (p42). La que dice que ISE es línea de comandos sin gráficos para el Core contradice la definición y lo confunde con sconfig.cmd. La que le da la GUI a PowerShell y la línea de comandos a ISE invierte los dos. Las otras dos describen bien la diferencia que pide MOD 2b.")

q(24, "m1-s16", "Módulo ServerManager", "verdaderas", "los cmdlets del módulo ServerManager", [
 ("Get-WindowsFeature muestra los roles y features de un servidor e indica si están instalados y disponibles.", V),
 ("Install-WindowsFeature instala un role o una feature en el servidor.", V),
 ("Add-WindowsFeature desinstala un role o feature y está disponible sólo en las versiones nuevas.", F),
 ("Add-WindowsFeature es un alias de Install-WindowsFeature, disponible en versiones previas del SO.", V),
 ("Remove-WindowsFeature muestra la lista de features que fueron eliminadas del servidor.", F),
],
"M1 p41: Get-WindowsFeature muestra la lista de roles y features y si están instaladas y disponibles; Install-WindowsFeature instala un role o una feature; Add-WindowsFeature es un alias del anterior, disponible en versiones previas del sistema operativo; Remove-WindowsFeature desinstala un role o feature. La afirmación sobre Add-WindowsFeature le da la función de Remove e invierte el «versiones previas». La de Remove-WindowsFeature le da una función de listado que no tiene: listar es de Get-WindowsFeature.")

# --- Medios de instalación (7)
q(25, "m1-s11", "Medio óptico", "verdaderas", "el medio óptico para instalar Windows Server 2012", [
 ("Su ventaja es que es el método tradicional de instalación.", V),
 ("Requiere un drive para DVD.", V),
 ("Es más rápido que USB, aunque no permite actualizar la imagen.", F),
 ("No se puede actualizar la imagen sin reemplazar la media.", V),
 ("Permite múltiples instalaciones simultáneas haciendo uso de multicast.", F),
],
"M1 p26: el medio óptico tiene como ventaja ser el método tradicional, y como desventajas que requiere un drive para DVD, es más lento que USB, no se puede actualizar la imagen sin reemplazar la media y se puede hacer una instalación por vez. La de la velocidad invierte la comparación (es más lento que USB) aunque la segunda mitad sea cierta. La del multicast le pega una ventaja de Windows Deployment Services (p29); el óptico hace una instalación por vez.")

q(26, "m1-s11", "Media USB", "verdaderas", "la media USB para instalar Windows Server 2012", [
 ("Todos los servidores permiten bootear de USB.", V),
 ("La imagen puede ser actualizada junto con los drivers.", V),
 ("Se puede usar un archivo de respuestas junto a los instaladores.", V),
 ("Su desventaja es que requiere un drive para DVD para preparar el medio.", F),
 ("No tiene desventajas, porque la imagen se actualiza junto con los drivers.", F),
],
"M1 p27: la media USB tiene tres ventajas (todos los servidores permiten bootear de USB; la imagen puede actualizarse junto con los drivers; se puede usar un archivo de respuestas) y una desventaja: requiere que se prepare el medio USB desde una imagen ISO. La del drive para DVD le pega una desventaja del medio óptico. La de «no tiene desventajas» le pega el dato de la imagen montada (p28), que es la única cuya desventaja es «Ninguna».")

q(27, "m1-s11", "Imagen montada y recurso de red", "falsas", "la imagen montada y el recurso compartido de red como medios de instalación", [
 ("Con la imagen montada, en virtualización, se monta una imagen y se instala desde allí la VM.", V),
 ("Según la diapositiva, la imagen montada no tiene desventajas.", V),
 ("El recurso compartido de red es más rápido que Windows DS, porque no necesita bootear por PXE.", F),
 ("Con el recurso de red se bootea de un DVD o USB y luego se conecta al recurso con los instaladores.", V),
 ("Aunque el servidor tenga DVD o USB, conviene instalar igual desde el recurso compartido de red.", F),
],
"Se piden las falsas. M1 p28 dice que el recurso compartido de red es mucho más lento que usar Windows DS, así que la afirmación de que es más rápido invierte la comparación. También dice, como desventaja, que si el servidor tiene DVD o USB es mejor usar esas herramientas, lo contrario de lo que afirma la última. La imagen montada, con virtualización, permite instalar la VM desde la imagen y su desventaja es «Ninguna»; el recurso de red bootea de DVD o USB y luego se conecta: textuales.")

q(28, "m1-s11", "Windows Deployment Services", "verdaderas", "Windows Deployment Services (Windows DS)", [
 ("Permite instalar el SO desde un archivo de imagen .wim o desde archivos VHD.", V),
 ("Puede utilizar Windows Automated Installation Kit (AIK).", V),
 ("Los clientes bootean desde la placa de red (PXE).", V),
 ("Permite una instalación por vez, porque cada cliente bootea por PXE.", F),
 ("Permite múltiples instalaciones haciendo uso de las facilidades de multicast.", V),
],
"Las cuatro ventajas de Windows DS en M1 p29 son: instala el SO desde una imagen .wim o desde archivos VHD; puede utilizar Windows AIK; los clientes bootean desde la placa de red (PXE); permite múltiples instalaciones con multicast. La afirmación de «una instalación por vez» es la desventaja del medio óptico (p26) mezclada con un dato real de Windows DS (el boot por PXE): justamente por multicast Windows DS hace muchas a la vez.")

q(29, "m1-s11", "Medios de instalación", "falsas", "los medios de instalación de Windows Server 2012", [
 ("La p25 muestra como opciones de despliegue Optical disk, USB media y Windows DS.", V),
 ("La media USB tiene como desventaja que se puede hacer una sola instalación por vez.", F),
 ("System Center Configuration Manager y las plantillas de máquinas virtuales también se listan.", V),
 ("El medio óptico permite usar un archivo de respuestas, como ventaja frente al USB.", F),
 ("La única desventaja del recurso de red es que hay que preparar el medio desde una ISO.", F),
],
"Se piden las falsas. «Una instalación por vez» es desventaja del medio óptico (p26), no del USB. El archivo de respuestas es ventaja del USB (p27), no del óptico. Preparar el medio desde una ISO es la desventaja del USB; las del recurso compartido de red (p28) son que es mucho más lento que Windows DS y que, si hay DVD o USB, es mejor usarlos. Son verdaderas la imagen de p25 (Optical disk, USB media, Windows DS) y que p29 nombra SCCM y las plantillas de máquinas virtuales.")

q(30, "m1-s11", "Comparación de medios", "verdaderas", "las ventajas y desventajas comparadas de los medios de instalación", [
 ("El medio óptico es más lento que USB.", V),
 ("El recurso compartido de red es mucho más lento que usar Windows DS.", V),
 ("Windows DS es más lento que el recurso de red, aunque permite multicast.", F),
 ("La imagen montada requiere un drive para DVD en el servidor físico.", F),
 ("La media USB requiere que se prepare el medio desde una imagen ISO.", V),
],
"Las comparaciones de velocidad del material son dos: óptico más lento que USB (p26) y recurso compartido de red mucho más lento que Windows DS (p28). La afirmación de que Windows DS es más lento que el recurso de red invierte la segunda. La imagen montada no requiere drive para DVD: con virtualización se monta la imagen y su desventaja es «Ninguna»; el drive para DVD es desventaja del medio óptico. Preparar el medio desde una ISO es la desventaja textual del USB (p27).")

q(31, "m1-s11", "Windows DS vs. medio óptico", "verdaderas", "Windows DS comparado con el medio óptico", [
 ("El óptico permite una instalación por vez; Windows DS, varias usando multicast.", V),
 ("Los dos requieren un drive para DVD en el servidor de destino.", F),
 ("Con Windows DS, el cliente bootea por PXE desde la placa de red.", V),
 ("El óptico actualiza la imagen junto con los drivers, igual que Windows DS.", F),
],
"Según M1 p26 el medio óptico permite una instalación por vez, requiere un drive para DVD y no se puede actualizar la imagen sin reemplazar la media. Según p29, con Windows DS los clientes bootean desde la placa de red (PXE) y se hacen múltiples instalaciones con multicast. Por eso es falso que Windows DS requiera drive de DVD, y es falso que el óptico actualice la imagen junto con los drivers: esa es una ventaja de la media USB (p27).")

# --- Resto (9)
q(32, "m1-s1", "Recursos de un servidor", "verdaderas", "los recursos que brinda un servidor", [
 ("Servicios de Infraestructura: DNS, DHCP, Internet.", V),
 ("Aplicaciones Hospedadas: correo, base de datos, inventario de hardware y software, antivirus.", V),
 ("Servicios de Acceso de Red: correo y bases de datos compartidas por los usuarios.", F),
 ("Aplicaciones Hospedadas: archivos e impresoras compartidos, y antivirus.", F),
 ("Servicios de Infraestructura: autenticación y autorización de los usuarios.", F),
],
"M1 p4 lista: Servicios de Directorio; Servicios de Infraestructura (DNS, DHCP, Internet); Servicios de Aplicaciones Hospedadas (correo, base de datos, inventario de hardware y software, antivirus, aplicaciones de actualización de sistemas operativos); Servicios de Archivos e Impresoras Compartidos; Servicios de Acceso de Red (autenticación y autorización). Las tres falsas cambian ítems de categoría: correo y base de datos son aplicaciones hospedadas, no acceso de red; archivos e impresoras compartidos son una categoría propia, aunque el antivirus sí es aplicación hospedada; autenticación y autorización son acceso de red, no infraestructura.")

q(33, "m1-s2", "Nube", "verdaderas", "la computación en la nube", [
 ("Los tipos de servicios en la nube son IaaS, PaaS y SaaS.", V),
 ("La nube pública tiene múltiples empresas u organizaciones arrendatarias.", V),
 ("La nube privada tiene múltiples clientes, aunque se configura por instalación.", F),
 ("IaaS se asocia con alojar, PaaS con construir y SaaS con consumir.", V),
 ("La p7 presenta los tres tipos en una diapositiva de Microsoft con pie «Windows Azure».", V),
],
"M1 p6 da los tres tipos (IaaS, PaaS, SaaS), dice que la nube pública tiene múltiples empresas u organizaciones arrendatarias y que la privada tiene un único cliente y es generalmente configurada por instalación. La p7 (imagen) es una diapositiva de Microsoft Innovation Center, «Servicios en la Nube», con pie «Windows Azure», que asocia IaaS con alojar, PaaS con construir y SaaS con consumir. La única falsa es la de la privada con múltiples clientes: le pega el rasgo de la nube pública.")

q(34, "m1-s2", "Nube privada", "falsas", "la nube privada", [
 ("Tiene un único cliente.", V),
 ("Es generalmente configurada por instalación y es altamente automatizada.", V),
 ("Requiere muy poca configuración una vez que fue instalada.", V),
 ("Usa Windows Server como Sistema Operativo de Infraestructura.", V),
 ("Tiene múltiples empresas u organizaciones arrendatarias.", F),
],
"Se piden las falsas, y acá hay una sola. M1 p6 describe la nube privada así: tiene un único cliente; es generalmente configurada por instalación; es altamente automatizada; usa Windows Server como Sistema Operativo de Infraestructura; requiere muy poca configuración una vez que fue instalada. Esas cuatro afirmaciones son textuales y verdaderas. La de múltiples empresas u organizaciones arrendatarias es la definición de la nube pública, no de la privada: es la única falsa.")

q(35, "m1-s4", "Ediciones", "verdaderas", "las ediciones de Windows Server", [
 ("Windows Server 2012 incluye, entre otras, las ediciones Standard, Datacenter, Foundation y Essentials.", V),
 ("Windows Server 2019 tiene, según la diapositiva, las ediciones Standard y Datacenter.", V),
 ("Windows Server 2022 agrega la edición Essentials Azure, además de Standard y Datacenter.", F),
 ("Microsoft Hyper-V 2012 y Windows Storage Server 2012 figuran entre las ediciones 2012.", V),
 ("Windows Server 2016 se ofrece sólo en las ediciones Standard y Datacenter.", F),
],
"M1 p12–15: 2012 tiene Standard, Datacenter, Foundation, Essentials, Microsoft Hyper-V 2012, Windows Storage Server 2012 (Workgroup y Standard) y Windows Multipoint Server 2012 (Standard y Premium); 2016 tiene Embedded, Education, Standard, Datacenter y Enterprise; 2019, Standard y Datacenter; 2022, Standard, Datacenter y Datacenter Azure Editions. La de 2022 inventa «Essentials Azure»: la variante Azure es de Datacenter. La de 2016 con «sólo» Standard y Datacenter deja afuera Embedded, Education y Enterprise.")

q(36, "m1-s12", "Requerimientos y tipos de instalación", "verdaderas", "los requerimientos de hardware y los tipos de instalación de Windows Server 2012", [
 ("Requiere arquitectura de procesador x64, a 1.4 GHz, y 512 MB de RAM.", V),
 ("Requiere 16 GB de disco, y más espacio para servidores con más de 32 GB de RAM.", F),
 ("Requiere 32 GB de disco, y más espacio para servidores con más de 16 GB de RAM.", V),
 ("Upgrade conserva archivos, configuraciones y programas; Custom (advanced) instala una copia limpia.", V),
 ("Custom (advanced) conserva los archivos y programas; Upgrade permite cambiar discos y particiones.", F),
],
"M1 p31: arquitectura x64, 1.4 GHz, 512 MB de RAM, 32 GB de disco, y mayor espacio en disco para servidores con más de 16 GB de RAM. La afirmación de 16 GB de disco y 32 GB de RAM intercambia los dos números. En la pantalla de p30, Upgrade «Keep your files, settings, and programs», y Custom (advanced) instala una copia limpia, permite elegir dónde instalar y cambiar discos y particiones, y no conserva archivos. La última invierte las dos opciones.")

q(37, "m1-s8", "Server Manager y herramientas", "verdaderas", "Server Manager y las herramientas administrativas", [
 ("Server Manager es la herramienta gráfica principal para administrar servidores en forma local o remota.", V),
 ("Server Manager incluye el Analizador de Mejores Prácticas, que muestra la «salud» de los roles.", V),
 ("Server Manager permite adicionar roles y features, pero no iniciar sesiones de Windows PowerShell.", F),
 ("RSAT reúne las herramientas para administrar remotamente un servidor, instalables, por ejemplo, en Windows 8.", V),
 ("Las herramientas administrativas se instalan sólo con RSAT, nunca al agregar roles en el servidor.", F),
],
"M1 p20: Server Manager es la herramienta gráfica principal, local o remota; permite adicionar roles y features, iniciar sesiones de PowerShell, ver eventos y configurar servidores, e incluye el Analizador de Mejores Prácticas. La afirmación del «pero no» PowerShell contradice esa lista. M1 p21: las herramientas administrativas se pueden instalar cuando se agregan roles; RSAT es el feature con todas ellas para administrar remotamente, instalable por ejemplo en Windows 8. Decir que sólo se instalan con RSAT inventa una restricción.")

q(38, "m1-s9", "Servicios", "falsas", "los servicios que se ejecutan en el servidor", [
 ("Son programas que corren en background y ofrecen sus servicios al servidor y a los clientes.", V),
 ("El tipo de arranque de un servicio puede ser Automático, Manual o Remoto.", F),
 ("Se debe configurar el tipo de acción a realizar cuando el servicio se cae.", V),
 ("Las Cuentas de Servicio Administradas son cuentas locales cuyas claves cambia el administrador.", F),
 ("La consola Services muestra, para cada servicio, su Startup Type y su Log On As.", V),
],
"Se piden las falsas. M1 p22: los servicios corren en background para el servidor y los clientes; el tipo de arranque es Automático, Manual o Deshabilitado (no «Remoto»); hay que configurar la acción cuando el servicio se cae. Las Cuentas de Servicio Administradas son cuentas de dominio cuyas claves las administra automáticamente el sistema operativo, sin intervención del administrador; la afirmación las hace locales y manuales. La captura de p23 muestra las columnas Startup Type y Log On As.")

q(39, "m1-s10", "Administración remota y post-instalación", "verdaderas", "la administración remota y las configuraciones post-instalación", [
 ("La administración remota es el método mayormente usado, en lugar de logearse localmente.", V),
 ("Con WindowsRM se usan consolas, utilitarios de línea de comandos o PowerShell en forma remota.", V),
 ("El Escritorio Remoto ya no permite administrar Windows como si se estuviera logeado localmente.", F),
 ("Configurar la dirección IP, el nombre del servidor y unirlo al dominio son tareas post-instalación.", V),
 ("Instalar el rol de Controlador de Dominio y crear el bosque figuran como tareas post-instalación.", F),
],
"M1 p24: la administración remota es el método mayormente usado; con WindowsRM se usan consolas, utilitarios de línea de comandos o PowerShell; el Escritorio Remoto «aún» permite administrar como si estuviera logeado localmente, así que la afirmación con «ya no» invierte la polaridad. M1 p33 lista como post-instalación: IP, nombre, unión al dominio, zona horaria, actualizaciones automáticas, escritorio remoto y firewall. Instalar el rol de DC y crear el bosque es otro proceso (M2 p26), no está en esa lista.")

q(40, "m1-s14", "Unión offline (djoin)", "falsas", "la unión al dominio en forma offline con djoin", [
 ("Quien la hace debe tener privilegios de administrador o privilegios para unir computadoras al dominio.", V),
 ("djoin se ejecuta sólo en el servidor que se quiere unir, que luego genera el archivo para el controlador.", F),
 ("En el controlador de dominio, djoin genera el archivo y reserva el nombre del servidor a unir.", V),
 ("Después de ejecutar djoin en el servidor que se une, no hace falta reinicializarlo.", F),
 ("El archivo generado en el controlador de dominio se transfiere al servidor que se quiere unir.", V),
],
"Se piden las falsas. M1 p35 da cuatro pasos: asegurar privilegios de administrador o para unir computadoras al dominio; ejecutar djoin en el controlador de dominio para generar el archivo y reservar el nombre; transferir ese archivo al servidor; ejecutar djoin en el servidor y luego reinicializarlo. La afirmación de que se ejecuta sólo en el servidor invierte el orden y el origen del archivo: se ejecuta en las dos máquinas, primero en el DC. La de que no hace falta reiniciar contradice el último paso.")

# ---------------------------------------------------------------- DESARROLLO
D = [
 {"id": "m1-d01", "seccion": "m1-s11", "real": "R24-T2 D2a",
  "pregunta": "Medios desde los cuales se puede instalar Windows Server (al menos 4). Ventajas y desventajas de cada uno.",
  "modelo":
  "<p><b>Definición.</b> Un medio de instalación es el origen desde el que se arranca y se copia el sistema operativo al servidor. Windows Server 2012 incluye como opciones de despliegue el disco óptico, la media USB y Windows DS (M1 p25), además de la imagen montada, el recurso compartido de red, System Center Configuration Manager y las plantillas de máquinas virtuales (p28–29).</p>"
  "<p><b>Medios, con ventajas y desventajas:</b></p>"
  "<ol><li><b>Medio óptico (DVD).</b> Ventaja: es el método tradicional de instalación. Desventajas: requiere un drive para DVD; es más lento que USB; no se puede actualizar la imagen sin reemplazar la media; se puede hacer una instalación por vez.</li>"
  "<li><b>Media USB.</b> Ventajas: todos los servidores permiten bootear de USB; la imagen puede ser actualizada junto con los drivers; se puede usar un archivo de respuestas junto a los instaladores. Desventaja: requiere que se prepare el medio USB desde una imagen ISO.</li>"
  "<li><b>Imagen montada.</b> Ventaja: con la virtualización se puede montar una imagen e instalar desde allí la máquina virtual. Desventajas: ninguna.</li>"
  "<li><b>Recurso compartido de red.</b> Ventaja: es posible bootear el servidor desde un DVD o USB y luego conectarse a un recurso compartido donde se encuentran los instaladores. Desventajas: es mucho más lento que usar Windows DS; si el servidor tiene DVD o USB, es mejor usar esas herramientas.</li>"
  "<li><b>Windows Deployment Services.</b> Ventajas: se puede instalar desde una imagen .wim o desde archivos VHD; puede utilizar Windows AIK; los clientes bootean desde la placa de red (PXE); permite múltiples instalaciones con multicast.</li></ol>"
  "<p><b>Para qué se usa cada uno.</b> El óptico o el USB para uno o pocos servidores físicos; la imagen montada para máquinas virtuales; Windows DS cuando hay que instalar muchos servidores a la vez por red.</p>"
  "<p><b>Ejemplo.</b> Una empresa que tiene que instalar 20 servidores iguales usa Windows DS: los equipos bootean por PXE desde la placa de red y reciben la misma imagen .wim por multicast, todos al mismo tiempo. Con DVD serían 20 instalaciones de a una, y con un DVD desactualizado. En el TP1, en cambio, se usa una imagen montada: la ISO se monta en VirtualBox y desde ahí se instala la VM.</p>"},
 {"id": "m1-d02", "seccion": "m1-s16", "real": "R24-T2 D2b / MOD 2a–b",
  "pregunta": "a) ¿Qué es Windows Server Core y qué ventajas tiene utilizarlo? b) ¿Qué es Windows PowerShell? Dé un ejemplo. c) Windows PowerShell ISE: qué es, para qué sirve y en qué se diferencia de PowerShell.",
  "modelo":
  "<p><b>a) Server Core.</b> Es una versión de instalación del Sistema Operativo sin interface gráfica (M1 p16). <b>Ventajas:</b> es más seguro y requiere menos recursos de hardware; puede ser convertido a la opción con interface gráfica; es la opción de instalación por defecto de Windows Server 2012; se administra localmente con <code>sconfig.cmd</code> y Windows PowerShell, y remotamente habilitando la opción de administración remota. <b>Uso:</b> servidores dedicados a un rol donde no hace falta escritorio. <b>Ejemplo:</b> en el TP1 se instala SRV01CORE con 512 MB de RAM, se le pone nombre e IP con <code>sconfig.cmd</code> (opciones 2 y 8) y después se lo administra desde el Server Manager del servidor con GUI.</p>"
  "<p><b>b) Windows PowerShell.</b> Es un lenguaje de scripting y una interface de línea de comandos (M1 p38). <b>Propiedades:</b> se ejecutan cmdlets; está diseñado para automatizar las tareas administrativas y es un lenguaje pensado puramente para administrar el sistema operativo; el lenguaje está formado por verbos y sustantivos (verbos como Get, New, Set, Restart, Resume, Stop, Suspend, Clear, Limit, Remove). <b>Uso:</b> automatizar y repetir tareas de administración, incluso en Server Core donde no hay GUI. <b>Ejemplo:</b> <code>Get-Service</code> visualiza las propiedades de un servicio y <code>Stop-Service</code> para un servicio en ejecución; <code>Install-WindowsFeature</code> instala un rol o un feature en el servidor (p39, p41).</p>"
  "<p><b>c) Windows PowerShell ISE.</b> Es un entorno de scripting integrado con interface gráfica que ayuda en la ejecución de los scripts en PowerShell (M1 p42). <b>Para qué sirve:</b> escribir, editar y ejecutar scripts de PowerShell en una ventana con editor (pestañas por script, números de línea, menú Debug). <b>Diferencia:</b> PowerShell es el lenguaje y la línea de comandos que ejecuta cmdlets; ISE no es otro lenguaje, es la herramienta gráfica para trabajar con scripts de ese mismo lenguaje. <b>Ejemplo:</b> un script que recorre una lista de servicios y los reinicia se escribe y prueba en ISE, y después se ejecuta desde PowerShell en cada servidor.</p>"},
 {"id": "m1-d03", "seccion": "m1-s6", "real": "P25-T1 D2 / P25-T2 D2",
  "pregunta": "Defina qué es un «Rol» dentro de una plataforma Windows Server, enumere al menos 3 funciones que puede instalar y describa para qué sirve cada una.",
  "modelo":
  "<p><b>Definición.</b> Los roles son un conjunto de componentes de servicios que ofrecen una funcionalidad determinada asociada al rol que representan (M1 p17).</p>"
  "<p><b>Propiedades.</b> En la consola de Server Manager los servidores que tienen roles similares son agrupados. Cuando se instala un rol, además de agregar componentes, el servidor configura opciones y servicios dependientes que son necesarios para el funcionamiento del rol; esos servicios dependientes pueden ser features (p18). Se diferencia de un feature porque el feature es un componente del servidor que generalmente no provee directamente un servicio a los clientes de la red.</p>"
  "<p><b>Funciones (p17) y para qué sirven:</b></p>"
  "<ol><li><b>Servidor de Archivos:</b> comparte carpetas para que se accedan desde la red por camino UNC (<code>\\\\nombre_servidor\\nombrecompartido</code>); las carpetas pueden compartirse, los archivos no; el acceso se controla con permisos de carpeta compartida y NTFS (M5 p31).</li>"
  "<li><b>Controlador de Dominio (Servicio de Directorio):</b> hospeda la base de datos de Active Directory (<code>ntds.dit</code>) y el SYSVOL, y autentica los objetos con los servicios KDC y Kerberos; se implementan al menos 2 por dominio (M2 p22).</li>"
  "<li><b>Servidor de Certificados:</b> nombrado en p17 sin descripción en el material. <i>Agregado:</i> emite y administra certificados digitales para la organización.</li></ol>"
  "<p><b>Otros roles del material,</b> por si piden roles en vez de funciones: DHCP Server (otorga direcciones IP automáticamente y asegura la configuración correcta, M4 p18); DNS (resuelve nombres a IP y ubica controladores de dominio, M4 p36); Hyper-V (rol que permite virtualizar el hardware de un servidor, M8 p39).</p>"
  "<p><b>Ejemplo.</b> En el TP2, se agrega el rol Active Directory Domain Services desde Server Manager → Add Roles and Features; el asistente agrega los componentes y los servicios dependientes, y después se configura el rol con «Promote this server to a domain controller» para crear el bosque <code>NOAXX.com</code>. En el TP3 se agrega el rol DHCP Server en el mismo servidor y se crea el ámbito de la oficina.</p>"},
 {"id": "m1-d04", "seccion": "m1-s3", "real": "R24-T1? / R24-T2 D1 + P25-T2 D1",
  "pregunta": "a) ¿Qué es un Servicio de Directorio? b) ¿Cuáles son sus funciones? c) Mencione 5 ventajas al implementar un Servicio de Directorio en una red corporativa. d) Enumere y explique 2 roles y 2 características.",
  "modelo":
  "<p><b>a) Definición.</b> Es una aplicación que almacena y organiza la información de usuarios y recursos de una red, y que permite a los administradores gestionar el acceso de esos usuarios a los recursos de dicha red. La mayoría de las implementaciones están basadas en X.500 y LDAP, y utilizan la suite de TCP/IP (M1 p8). Existen implementaciones en distintas plataformas: NIS (Sun, UNIX), eDirectory (Novell), Red Hat, Active Directory (Microsoft), Open Directory (MAC OS X) y Open DS (Sun) (p9).</p>"
  "<p><b>b) Funciones.</b> Almacenar y organizar la información de usuarios, grupos, computadoras, impresoras, servicios y recursos; gestionar el acceso de los usuarios a esos recursos; y servir de base a otros servicios que se integran con él (M1 p11): DNS (entradas), políticas de grupo, Exchange (libreta de direcciones), componentes COM (almacén de clases), seguridad (credenciales), replicación (almacenamiento replicado), redes y aplicaciones habilitadas para directorio. El M2 p15 agrega que puede actuar como servidor de autenticación y como repositorio de información compartida por varios servidores.</p>"
  "<p><b>c) Ventajas.</b> 1) Control centralizado de los recursos de la red. 2) Administración centralizada o descentralizada, según las necesidades de la empresa. 3) Almacena en forma segura los objetos dentro de una estructura lógica. 4) Optimiza el tráfico de la red (M1 p10). 5) Es flexible: guarda cualquier tipo de información y permite localizarla de distintas maneras, incluso con búsquedas aproximadas; además es dinámico, seguro y configurable (M2 p7).</p>"
  "<p><b>d) Roles y características.</b> Roles (p17): <i>Controlador de Dominio: Servicio de Directorio</i>, que hospeda la base de AD y autentica los inicios de sesión; <i>Servidor de Archivos</i>, que comparte carpetas en la red. Características, entendidas como features (p18–19): <i>Group Policy Management</i>, para administrar las políticas de grupo que el directorio aplica; <i>Remote Server Administration Tools</i>, las herramientas para administrar remotamente el servidor desde una estación, por ejemplo Windows 8. Si la cátedra se refiere a las características del directorio de Microsoft, son las cuatro de p10, listadas en c).</p>"
  "<p><b>Ejemplo.</b> En una empresa con 200 empleados, sin directorio cada servidor tiene su propia lista de usuarios y claves. Con Active Directory, el usuario <i>jperez</i> se crea una sola vez en el dominio, entra con la misma cuenta en cualquier equipo, y el administrador le da acceso a la carpeta compartida de Ventas y a la impresora del piso desde un único lugar; si se va de la empresa, se deshabilita su cuenta y pierde todos los accesos a la vez.</p>"},
]

# ---------------------------------------------------------------- GLOSARIO
G = [
 ("Servicio de Directorio", "Aplicación que almacena y organiza la información de usuarios y recursos de una red y permite gestionar el acceso a ellos; basada en X.500 y LDAP, sobre TCP/IP.", "m1-s3"),
 ("NIS", "Network Information Services: servicio de directorio implementado por Sun para entornos UNIX.", "m1-s3"),
 ("eDirectory", "Servicio de directorio desarrollado por Novell, soportado por Network, Windows y Linux.", "m1-s3"),
 ("Open Directory / Open DS", "Open Directory es el de MAC OS X; Open DS es la nueva generación de directorio abierto de Sun. No confundirlos.", "m1-s3"),
 ("IaaS / PaaS / SaaS", "Tipos de servicios en la nube: alojar, construir y consumir, respectivamente.", "m1-s2"),
 ("Nube privada", "Tiene un único cliente; configurada por instalación, altamente automatizada, usa Windows Server y requiere muy poca configuración después.", "m1-s2"),
 ("Server Core", "Versión de instalación sin interface gráfica; más segura, menos hardware, convertible a GUI, opción por defecto en 2012.", "m1-s5"),
 ("Rol", "Conjunto de componentes de servicios que ofrecen una funcionalidad determinada asociada al rol que representan.", "m1-s6"),
 ("Funciones (p17)", "Servidor de Archivos, Controlador de Dominio: Servicio de Directorio y Servidor de Certificados.", "m1-s6"),
 ("Feature (prestación)", "Componente que forma parte del servidor; generalmente no provee servicio directo a los clientes; puede ser dependencia de un rol.", "m1-s7"),
 ("Features on Demand", "Característica que instala features desde un origen instalador (archivos o imagen) según las necesidades de configuración de la red.", "m1-s7"),
 ("Server Manager", "Herramienta gráfica principal para administrar servidores en forma local o remota; incluye el Analizador de Mejores Prácticas.", "m1-s8"),
 ("Analizador de Mejores Prácticas", "Herramienta de Server Manager que permite conocer la «salud» de los roles en los servidores.", "m1-s8"),
 ("RSAT", "Feature con las herramientas administrativas para administrar remotamente un servidor, instalable por ejemplo en Windows 8.", "m1-s8"),
 ("Cuenta de Servicio Administrada", "Cuenta de dominio cuya clave administra automáticamente el sistema operativo, sin intervención del administrador.", "m1-s9"),
 ("WindowsRM", "Herramienta de Administración Remota de Windows: consolas, utilitarios de línea de comandos o PowerShell en forma remota (WinRM).", "m1-s10"),
 ("Escritorio Remoto", "Permite administrar Windows en forma remota como si estuviera logeado localmente.", "m1-s10"),
 ("Windows DS", "Windows Deployment Services: instala desde .wim o VHD, usa AIK, clientes bootean por PXE, múltiples instalaciones por multicast.", "m1-s11"),
 ("Imagen montada", "Medio de instalación para virtualización: se monta la imagen y se instala la VM desde ahí; desventajas: ninguna.", "m1-s11"),
 ("Upgrade / Custom (advanced)", "Upgrade conserva archivos, configuraciones y programas; Custom instala una copia limpia y permite cambiar discos y particiones.", "m1-s12"),
 ("djoin", "Comando de unión al dominio offline: se ejecuta en el DC (genera archivo, reserva nombre) y luego en el servidor (que se reinicia).", "m1-s14"),
 ("sconfig.cmd", "Menú de configuración del Server Core: dominio, nombre, administradores locales, WindowsRM, updates, escritorio remoto, red, fecha y hora, restart y shutdown.", "m1-s15"),
 ("Windows PowerShell", "Lenguaje de scripting e interface de línea de comandos que ejecuta cmdlets; pensado puramente para administrar el SO.", "m1-s16"),
 ("Cmdlet", "Comando de PowerShell formado por verbo y sustantivo (Get-Service, Install-WindowsFeature).", "m1-s16"),
 ("Windows PowerShell ISE", "Entorno de scripting integrado con interface gráfica que ayuda en la ejecución de los scripts en PowerShell.", "m1-s17"),
]

# ---------------------------------------------------------------- AUDITORÍA
A = [
 ("Objetivo: Introducir al Servicio de Directorio", "m1-s3"),
 ("Objetivo: Describir los tipos de Servicios en la Nube", "m1-s2"),
 ("Objetivo: Describir Windows Server 2012", "m1-s4"),
 ("Objetivo: Describir las herramientas de Administración", "m1-s8"),
 ("Objetivo: Instalar Windows Server 2012", "m1-s11"),
 ("Objetivo: Comprender las tareas de Post Instalación", "m1-s13"),
 ("Objetivo: Presentar Windows Power Shell", "m1-s16"),
 ("Título p3–4: Qué recursos brinda un servidor", "m1-s1"),
 ("Título p5: Dónde puede residir el servidor", "m1-s1"),
 ("Título p6–7: Computación en la nube", "m1-s2"),
 ("Título p8–11: Introducción: Servicio de Directorio", "m1-s3"),
 ("Título p12: Ediciones de Windows Server 2012", "m1-s4"),
 ("Título p13: Ediciones de Windows Server 2016", "m1-s4"),
 ("Título p14: Ediciones de Windows Server 2019", "m1-s4"),
 ("Título p15: Ediciones de Windows Server 2022", "m1-s4"),
 ("Título p16: Windows Server Core", "m1-s5"),
 ("Título p17: Roles en Windows Server 2012", "m1-s6"),
 ("Título p18–19: Prestaciones («Features») en Windows Server 2012", "m1-s7"),
 ("Título p20: Herramienta: Server Manager", "m1-s8"),
 ("Título p21: Herramientas Administrativas", "m1-s8"),
 ("Título p22: Servicios que se ejecutan en el Servidor", "m1-s9"),
 ("Título p23: Herramienta para Configurar los Servicios", "m1-s9"),
 ("Título p24: Herramienta para la Administración Remota", "m1-s10"),
 ("Título p25–29: Instalación de Windows Server 2012", "m1-s11"),
 ("Título p30: Tipos de Instalación de Windows Server 2012", "m1-s12"),
 ("Título p31: Requerimientos de Hardware de Windows Server 2012", "m1-s12"),
 ("Título p32: Proceso de Instalación de Windows Server 2012", "m1-s12"),
 ("Título p33: Configuraciones Postinstalación de Windows Server 2012", "m1-s13"),
 ("Título p34: Configurar el Servidor con el Server Manager", "m1-s13"),
 ("Título p35: Configurar la Unión al Dominio en forma Offline", "m1-s14"),
 ("Título p36–37: Configurar una Instalación de Server Core en Windows Server 2012", "m1-s15"),
 ("Título p38: Windows PowerShell", "m1-s16"),
 ("Título p39–41: Algunos Cmdlets comunes", "m1-s16"),
 ("Título p42: Windows PowerShell ISE", "m1-s17"),
]

U = {
 "id": 1,
 "titulo": "Instalación de Windows Server",
 "corto": "Instalación WS",
 "fuente": "aaso_mod_1_2026.pdf (43 diapositivas)",
 "peso": 2,
 "intro": "<p>Antes de tener un dominio hay que tener un servidor: decidir dónde vive (on-premises o nube), qué edición e instalación usar (con GUI o Core), desde qué medio instalarlo, qué roles y features agregarle y cómo administrarlo (Server Manager, sconfig, PowerShell, en forma remota). La unidad abre además con el <b>Servicio de Directorio</b>, que es lo que más toma la cátedra: estuvo en los 5 exámenes (definición, funciones, ventajas, objetos). Después vienen, con 1–2 apariciones cada uno, <b>roles y funciones</b>, <b>Server Core / PowerShell / ISE</b> y <b>medios de instalación con ventajas y desventajas</b>. Nube, ediciones, requerimientos, servicios, djoin y cmdlets nunca se tomaron.</p>",
 "secciones": S,
 "conexiones": "<ul>"
  "<li><b>Con M2:</b> el Servicio de Directorio sigue en M2 p3–15 (X.500 y nombre distintivo, <code>ntds.dit</code>, ventajas dinámico/flexible/seguro/configurable, base de datos de propósito general vs. directorio, integración con otros servicios). Para «5 ventajas» o «funciones» se combinan M1 p10–11 con M2 p7 y p15. El rol Controlador de Dominio de p17 se instala y promueve en M2 p26–29 (incluido en Server Core con <code>Install-Windowsfeature –name AD-Domain-Services</code>).</li>"
  "<li><b>Con M3:</b> los «tipos de objetos» del directorio que pide P25-T1 D1 (usuarios, grupos, computadoras, OU) se desarrollan en M3; las herramientas ADUC y ADAC de p21 son las que usa M3.</li>"
  "<li><b>Con M4:</b> DNS y DHCP aparecen en p4 como Servicios de Infraestructura; en M4 se instalan como roles. La IP de post-instalación (p33) es la base de M4.</li>"
  "<li><b>Con M5:</b> el Servidor de Archivos de p17 es el tema de M5 (carpetas compartidas, NTFS).</li>"
  "<li><b>Con M6:</b> Group Policy Management es un feature (p19) y GPMC una herramienta administrativa (p21).</li>"
  "<li><b>Con M8:</b> la imagen montada (p28) y las plantillas de VM (p29) suponen virtualización; Hyper-V es un rol (M8 p39) y Microsoft Hyper-V 2012 una edición (p12).</li>"
  "<li><b>Con TP1 (práctica):</b> instalación con imagen montada en VirtualBox; Server Core con <code>sconfig.cmd</code> (opción 2 Computer Name; opción 8 Network Settings → 1 Set Network Adapter Address); administración remota del Core desde Server Manager (Add other servers to manage, TrustedHosts) e instalación remota del rol Print and Document Services y el feature Windows Server Backup. El TP2 usa la opción 1 Domain/Workgroup de sconfig para unir el Core al dominio.</li>"
  "</ul>",
 "fidelidad": {
  "fuentes": "aaso_mod_1_2026.pdf, diapositivas p2–42 (texto extraído). Transcriptas desde imagen, mirándolas: p3, p5, p7 (con zoom para los subtítulos IaaS/PaaS/SaaS), p11 (con zoom para los rótulos del diagrama), p23, p25, p30, p32, p34, p37; también revisadas p24 y p42. Referencias cruzadas textuales: M2 p7, p15, p22, p26–27; M3; M4 p18, p36; M5 p31; M8 p39; TP1, TP2, TP3, TP7, TP8. Calibración: 02-patron-evaluacion (P25-T1, P25-T2, R24-T1?, R24-T2, MOD).",
  "agregado": "Marcado con caja «Agregado»: significado de IaaS/PaaS/SaaS más allá de alojar/construir/consumir (s2); «Network» como probable NetWare en eDirectory (s3); descripción del Servidor de Certificados, que el material sólo nombra (s6 y d03); la equivalencia funciones = roles y características = features en Windows en español, que explica R24 D1c (s6); erratas «Perfomance Monitor» → Performance Monitor y «Remote Server Administrative Tools» → Administration (s8); «WindowsRM» → WinRM (s10). Las descripciones de Servidor de Archivos y Controlador de Dominio salen de M5 p31 y M2 p22 (material de la cátedra, citado). Los ejemplos de las respuestas modelo usan el escenario de los TPs.",
  "huecos": "El Servidor de Certificados (p17) no tiene descripción en ninguna diapositiva ni TP. La p32 sólo muestra la primera pantalla del instalador; el resto del proceso no está en el material. djoin (p35) no tiene parámetros en el material; no se agregaron. En p7 el subtítulo bajo IaaS se lee mal (blanco sobre celeste); se transcribió por el patrón de PaaS y SaaS, que sí se leen. Ninguna imagen quedó ilegible."
 },
 "auditoria": [{"tema": t, "seccion": s, "estado": "cubierto"} for t, s in A],
 "glosario": [{"termino": t, "def": d, "seccion": s} for t, d, s in G],
 "quiz": Q,
 "desarrollo": D,
}

with open(OUT, "w", encoding="utf-8") as f:
    f.write("ASO.addUnit(" + json.dumps(U, ensure_ascii=False, indent=1) + ");\n")

# métricas por pregunta para balancear
if __name__ == "__main__":
    import sys
    if "-v" in sys.argv:
        for x in Q:
            corr = [o for o in x["opciones"] if o["v"] == (x["pide"] == "verdaderas")]
            ml = max(x["opciones"], key=lambda o: len(o["t"]))
            lc = sum(len(o["t"]) for o in corr) / len(corr)
            inc = [o for o in x["opciones"] if o not in corr]
            li = sum(len(o["t"]) for o in inc) / len(inc)
            print(x["id"], x["pide"][0], f"{len(corr)}/{len(x['opciones'])}", "LARGA=C" if ml in corr else "larga=i", f"c{lc:.0f} i{li:.0f}", len(x["explicacion"]))
