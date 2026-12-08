#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Quiz del M6: (seccion, tema, pide, sobre, [(texto, verdadera)], explicacion)."""
V, F = True, False

QUIZ = [
# ---------------- GPO (26) ----------------
("m6-s1", "Definición de GPO", "verdaderas", "la definición de Directiva de Grupo (GPO)", [
 ("Es un conjunto de reglas que controlan el comportamiento del entorno de una cuenta de usuario y de una cuenta de computadora.", V),
 ("Proporciona una herramienta de gestión centralizada para controlar lo que un usuario y su computadora pueden hacer o no hacer.", V),
 ("Controla el entorno de las cuentas de usuario, pero no el de las cuentas de computadora, que se configuran equipo por equipo.", F),
 ("Está compuesta por configuraciones de objetos individuales, que se agrupan para formar una Directiva de Grupo.", V),
 ("La unidad presenta tres tipos de Directiva de Grupo: la GPO Local, la GPO de Sitio y la GPO de Dominio.", F)],
 "La definición de p3 nombra las dos cuentas (usuario y computadora), habla de gestión centralizada y dice que la GPO se forma agrupando configuraciones individuales: esas tres afirmaciones son textuales. "
 "Es falsa la que excluye a las cuentas de computadora, porque la definición las incluye. También es falsa la de los tres tipos: p3 lista sólo dos, GPO Local y GPO de Dominio; el sitio es un lugar donde se enlaza una GPO de dominio, no un tipo aparte."),

("m6-s2", "Componentes de una GPO", "verdaderas", "los componentes de una GPO", [
 ("El Group Policy Setting define el cambio de configuración específica que se hará en el usuario o la computadora.", V),
 ("La Group Policy es un conjunto de group policy settings que puede aplicarse a un usuario o computadora.", V),
 ("La Group Policy define un único cambio de configuración, y el Group Policy Setting es el conjunto que los agrupa.", F),
 ("En el editor, un Group Policy Setting puede quedar en estado Not Configured, Enabled o Disabled.", V),
 ("La Group Policy sólo contiene configuraciones de usuario; las de computadora van siempre en otra GPO.", F)],
 "Las definiciones de p4 y p5 son las dos primeras afirmaciones, textuales. La captura de p4 muestra el setting \"Do not synchronize user Windows settings\" con los estados Not Configured, Enabled y Disabled, así que esa también es verdadera. "
 "La que intercambia los roles es falsa: el setting es el cambio puntual y la Group Policy es el conjunto. La que separa usuario y computadora en GPO distintas es falsa: la captura de p5 muestra una misma GPO con Computer Configuration y User Configuration."),

("m6-s1", "Definición y tipos de GPO", "falsas", "las Directivas de Grupo", [
 ("Una GPO es una herramienta de gestión centralizada para los usuarios y las computadoras de un entorno de red.", V),
 ("La GPO Local y la GPO de Dominio son los dos tipos de Directiva de Grupo que presenta la unidad.", V),
 ("Una GPO controla lo que un usuario puede hacer en la red, pero no lo que puede hacer su computadora.", F),
 ("Una GPO agrupa configuraciones individuales, pero cada una debe aplicarse por separado en cada equipo.", F),
 ("En una GPO de dominio, cada equipo cliente define sus propias reglas en forma distribuida e independiente.", F)],
 "Se piden las falsas. Son verdaderas la de la gestión centralizada (definición de p3) y la de los dos tipos, Local y de Dominio (p3). "
 "Es falsa la que deja afuera a la computadora: la definición dice que controla lo que un usuario y su computadora pueden hacer. Es falsa la que obliga a aplicar cada configuración por separado, porque justamente se agrupan para aplicarse juntas. "
 "Y es falsa la de las reglas definidas por cada cliente: la GPO es una gestión centralizada, no distribuida."),

("m6-s3", "Múltiples GPO locales", "verdaderas", "las múltiples GPO locales", [
 ("Están disponibles a partir de Windows Vista y Windows Server 2008.", V),
 ("Conservan la política de configuración de la computadora para todos los usuarios que se logean en ella.", V),
 ("Tienen distintas capas de configuración de usuario, que se aplican a grupos y no a usuarios individuales.", F),
 ("Las capas de configuración de usuario son tres: Administradores, No administradores y Usuario específico.", V),
 ("Tienen cuatro capas de configuración de usuario: Administradores, Invitados, No administradores y Usuario específico.", F)],
 "p6 dice que las múltiples GPO locales existen desde Windows Vista y Windows Server 2008, que conservan una sola configuración de computadora para todos los usuarios y que la configuración de usuario tiene tres capas: Administradores, No administradores y Usuario específico. "
 "Es falsa la que dice que las capas se aplican a grupos: la diapositiva dice exactamente lo contrario, \"a usuarios individuales y no a grupos\". Es falsa la de las cuatro capas: Invitados no está y son tres."),

("m6-s4", "GPC y GPT", "verdaderas", "los componentes de una GPO de dominio", [
 ("El Group Policy Container se almacena en la base de datos de Active Directory.", V),
 ("El Group Policy Template se almacena en la carpeta compartida SYSVOL, en los controladores de dominio.", V),
 ("El Group Policy Container provee la información de versiones que es consultada por los clientes.", V),
 ("El Template provee la información de versiones, y el Container entrega todos los settings a los clientes.", F),
 ("La GPO de dominio almacena todo su contenido en una única ubicación: la carpeta compartida SYSVOL.", F)],
 "p7: la GPO de dominio se guarda en dos ubicaciones. El Group Policy Container está en la base de datos de AD y provee la información de versiones que consultan los clientes; el Group Policy Template está en SYSVOL, en los DC, y entrega todos los settings. "
 "Las tres primeras afirmaciones son textuales. Es falsa la que intercambia las funciones (versiones y settings cruzados). Es falsa la de la única ubicación: son dos, y en SYSVOL sólo está el Template."),

("m6-s4", "Almacenamiento de la GPO de dominio", "falsas", "dónde y cómo se almacena una GPO de dominio", [
 ("El Group Policy Template entrega a los clientes todos los group policy settings.", V),
 ("El Group Policy Container se guarda en SYSVOL y el Group Policy Template, en la base de datos de AD.", F),
 ("Una GPO de dominio almacena su contenido en dos ubicaciones distintas.", V),
 ("El Template se guarda en SYSVOL, pero sólo en el controlador de dominio que creó la GPO.", F),
 ("Los clientes consultan el Group Policy Container para conocer la información de versiones.", V)],
 "Se piden las falsas. Son verdaderas, según p7, que el Template entrega los settings, que hay dos ubicaciones y que el Container provee la información de versiones que consultan los clientes. "
 "Es falsa la que invierte las ubicaciones: el Container está en la base de datos de AD y el Template en SYSVOL. Es falsa la que limita el Template a un único DC: la diapositiva dice \"en los controladores de dominio\", y M2 p22 recuerda que todos los DC hospedan el SYSVOL."),

("m6-s6", "Preferencias", "verdaderas", "las Preferencias en GPO", [
 ("Permiten configurar opciones de computadoras y usuarios que no están disponibles en las configuraciones estándar de una GPO.", V),
 ("Se aplican en los clientes, pero estos las pueden revertir (not enforced).", V),
 ("Se aplican por única vez, o en intervalos de refresco configurables.", V),
 ("Cuando la GPO deja de aplicarse, sus configuraciones se remueven automáticamente de los clientes.", F),
 ("Pueden usarse tanto en las GPO de dominio como en las GPO locales de cada equipo.", F)],
 "Las tres primeras son textuales de p9: amplían lo que no está en las configuraciones estándar, el cliente las puede revertir (not enforced) y se aplican por única vez o en intervalos de refresco configurables. "
 "Es falsa la de la remoción automática: p9 dice que las configuraciones no son removidas de los clientes cuando la GPO ya no se aplica más. Es falsa la de las GPO locales: p9 dice que las Preferencias no pueden ser usadas en GPO locales."),

("m6-s6", "Características de las Preferencias", "falsas", "las características de las Preferencias", [
 ("Aumentan el rango de opciones configurables para la GPO.", V),
 ("Se aplican en los clientes y estos no pueden revertirlas, porque son forzadas (enforced).", F),
 ("Están destinadas a computadoras o a usuarios.", V),
 ("Sus configuraciones no son removidas de los clientes cuando la GPO ya no se aplica.", V),
 ("No pueden ser usadas en GPO locales.", V)],
 "Se piden las falsas y hay una sola. p9 dice que las Preferencias se aplican en los clientes pero que estos las pueden revertir, porque no son forzadas (not enforced); la afirmación que las presenta como enforced invierte esa característica. "
 "Las otras cuatro son textuales de p9: aumentan el rango de opciones, están destinadas a computadoras o usuarios, no se remueven cuando la GPO deja de aplicarse y no se usan en GPO locales."),

("m6-s6", "Preferencias y configuración estándar", "verdaderas", "las Preferencias y su lugar dentro de una GPO", [
 ("Aparecen dentro de la GPO tanto en Configuración del equipo como en Configuración de usuario.", V),
 ("Con ellas puede mapearse a los usuarios una impresora de red, como \\\\DC02\\Impresora IT.", V),
 ("Se aplican sólo por única vez, sin posibilidad de configurar un intervalo de refresco.", F),
 ("Reemplazan a las configuraciones estándar, que dejan de estar disponibles en esa GPO.", F),
 ("Están destinadas sólo a usuarios; las computadoras se configuran con las directivas estándar.", F)],
 "La captura de p10 muestra la rama Preferencias debajo de Configuración del equipo y de Configuración de usuario, y una preferencia de Impresoras que mapea \\\\DC02\\Impresora IT con la acción Actualizar: las dos primeras son verdaderas. "
 "Es falsa la de \"sólo por única vez\": p9 dice por única vez o en intervalos de refresco configurables. Es falsa la del reemplazo: las Preferencias aumentan el rango de opciones, no eliminan las estándar (la captura muestra Directivas al lado). Y es falsa la de \"sólo usuarios\": están destinadas a computadoras o a usuarios."),

("m6-s7", "Starter GPO", "verdaderas", "las Plantillas de Inicio (Starter GPO)", [
 ("Permiten configurar opciones dentro de una plantilla que luego se usa como base para una nueva GPO.", V),
 ("Pueden ser exportadas a archivos .CAB.", V),
 ("Pueden ser importadas de otros dominios del Active Directory.", V),
 ("Se exportan como archivos .ADMX y se guardan en el almacén central de SYSVOL.", F),
 ("Para importarlas o exportarlas se usa el comando gpupdate sobre el contenedor Starter GPO.", F)],
 "Las tres primeras son textuales de p11. Es falsa la de los .ADMX: ese formato, junto con .ADML, es el del almacén central de plantillas administrativas (p20); las Starter GPO se exportan a .CAB. "
 "Es falsa la de gpupdate: ese comando actualiza manualmente la aplicación de las GPO (p16). Para importar o exportar Starter GPO se va al contenedor Starter GPO y se elige Load Cabinet o Save Cabinet."),

("m6-s7", "Uso de Starter GPO", "falsas", "el uso de las Starter GPO", [
 ("Para importarlas o exportarlas se va al contenedor Starter GPO y se elige Load Cabinet o Save Cabinet.", V),
 ("Una Starter GPO sólo puede usarse en el dominio en el que fue creada, porque no se puede exportar.", F),
 ("Una GPO creada a partir de una Starter GPO queda aplicada al dominio sin necesidad de enlazarla.", F),
 ("Se administran desde la consola Group Policy Management, en el contenedor Starter GPOs del dominio.", V),
 ("Una Starter GPO es la GPO por defecto que define las políticas de cuentas de todo el dominio.", F)],
 "Se piden las falsas. Son verdaderas la de Load Cabinet / Save Cabinet (p11) y la de la consola: la captura de p12 muestra Starter GPOs dentro del dominio PRLAB.com en Group Policy Management. "
 "Es falsa la de \"sólo en su dominio\": se exportan a .CAB y se importan de otros dominios. Es falsa la de \"queda aplicada sin enlace\": toda GPO necesita un enlace para aplicarse (p15), y en el TP6 se enlaza con Link an existing GPO. "
 "Y es falsa la última: esa es la Política por Defecto de Dominio (p18), no una Starter GPO."),

("m6-s8", "Delegación de GPO", "verdaderas", "las tareas de administración de GPO que pueden delegarse", [
 ("La creación y la edición de GPO.", V),
 ("La administración de enlaces de GPO a sitios, dominios y unidades organizacionales.", V),
 ("El análisis del modelado de GPO, pero sólo para sitios y no para dominios ni OU.", F),
 ("La lectura de resultados de aplicación de las políticas, pero sólo a nivel de bosque.", F)],
 "p13 lista seis tareas delegables: creación de GPO, edición de GPO, administración de enlaces a sitios, dominios y OU, análisis del modelado para dominios y OU, lectura de resultados en un dominio o en una OU, y creación de filtros WMI sobre un dominio. "
 "Son falsas las dos que cambian el ámbito: el modelado es para dominios y OU (no sólo sitios) y la lectura de resultados es en un dominio o en una OU (no a nivel de bosque)."),

("m6-s9", "Enlaces de GPO", "verdaderas", "los enlaces de una GPO", [
 ("Para que las directivas se apliquen, la GPO debe estar enlazada al contenedor correspondiente.", V),
 ("Si se borra un enlace, no se borra la GPO.", V),
 ("Si se deshabilita un enlace, se remueven las configuraciones sobre ese contenedor.", V),
 ("Si se borra un enlace, se borra también la GPO que estaba enlazada a ese contenedor.", F),
 ("Si se deshabilita un enlace, las configuraciones se mantienen en el contenedor hasta el próximo gpupdate.", F)],
 "Las tres primeras son textuales de p15. Es falsa la que dice que al borrar el enlace se borra la GPO: la diapositiva dice exactamente lo contrario, la GPO sigue existiendo y puede enlazarse en otro lado. "
 "Es falsa la de que las configuraciones se mantienen: p15 dice que al deshabilitar un enlace se remueven las configuraciones sobre ese contenedor; gpupdate (p16) sólo fuerza una actualización manual."),

("m6-s9", "Contenedores enlazables", "verdaderas", "los contenedores a los que se puede enlazar una GPO", [
 ("Una GPO puede enlazarse a un sitio.", V),
 ("Una GPO puede enlazarse a una unidad organizacional.", V),
 ("Una GPO puede enlazarse al contenedor Users.", F),
 ("Una GPO puede enlazarse al contenedor Computers.", F)],
 "p15: las GPO pueden enlazarse a sitios, dominios y unidades organizacionales, y no pueden enlazarse a los contenedores Usuarios, Grupos, Computadoras ni al Contenedor de Sistemas. "
 "Por eso son falsas las de Users y Computers. Es la razón por la que M3 p16 aconseja crear OU para computadoras y servidores: el contenedor por defecto de computadoras no es una OU y no admite GPO."),

("m6-s9", "Enlaces y contenedores", "falsas", "los enlaces de GPO y los contenedores", [
 ("Las GPO no pueden enlazarse al Contenedor de Sistemas.", V),
 ("Las GPO pueden enlazarse a dominios y a unidades organizacionales, pero no a sitios.", F),
 ("Como no pueden enlazarse a grupos, para limitar una GPO a un grupo se usan los permisos de la GPO.", V),
 ("Como el contenedor por defecto de computadoras no es una OU, no se le pueden enlazar GPO.", V),
 ("Las GPO pueden enlazarse a un grupo global, como así también a una unidad organizacional.", F)],
 "Se piden las falsas. Es falsa la que excluye a los sitios: p15 los nombra junto con dominios y OU. Es falsa la del grupo global: la segunda mitad es verdadera (OU), pero los grupos están en la lista de contenedores a los que no se enlaza. "
 "Son verdaderas la del Contenedor de Sistemas (p15), la de los permisos (no se enlaza a grupos, y el filtrado por grupo se hace con la ACL de la GPO, p19) y la del contenedor de computadoras (M3 p16 dice que no es una OU)."),

("m6-s10", "Orden de aplicación", "verdaderas", "la aplicación y actualización de las GPO", [
 ("Las configuraciones de la PC se aplican en el arranque.", V),
 ("Las configuraciones de los usuarios se aplican en el login.", V),
 ("Las configuraciones de seguridad se actualizan cada 8 horas.", F),
 ("Las configuraciones de los usuarios se aplican en el arranque, junto con las de la PC.", F)],
 "p16: las configuraciones de la PC se aplican en el arranque, las de los usuarios en el login, las GPO se actualizan en intervalos configurables y las configuraciones de seguridad se actualizan cada 16 horas. "
 "Es falsa la de 8 horas, porque cambia el número de la diapositiva. Es falsa la que pone las de usuario en el arranque: el usuario todavía no inició sesión en el arranque, por eso las suyas se aplican en el login."),

("m6-s10", "Actualización manual y remota", "falsas", "la actualización manual y remota de las GPO", [
 ("Se pueden actualizar manualmente con el comando gpupdate.", V),
 ("Se pueden actualizar con el cmdlet de Windows PowerShell Invoke-Gpupdate.", V),
 ("A partir de Windows 2012 se pueden actualizar en forma remota.", V),
 ("Recién a partir de Windows Server 2016 pueden actualizarse en forma remota.", F),
 ("Las de seguridad se actualizan cada 16 horas, como así también todas las demás GPO.", F)],
 "Se piden las falsas. p16 dice que las GPO se actualizan manualmente con gpupdate o con el cmdlet Invoke-Gpupdate y que a partir de Windows 2012 se pueden actualizar en forma remota: esas tres son verdaderas. "
 "Es falsa la de Windows Server 2016, porque corre la versión. Es falsa la del conector: las de seguridad sí son cada 16 horas, pero las demás GPO se actualizan en intervalos configurables, no todas cada 16 horas."),

("m6-s11", "Orden de procesamiento", "verdaderas", "el orden de procesamiento de las GPO", [
 ("Primero se procesa la GPO local del equipo (Local Group Policy Object).", V),
 ("Las GPO del sitio se procesan después de la local y antes que las del dominio.", V),
 ("Las GPO del dominio se procesan antes que las de las unidades organizacionales.", V),
 ("Las GPO de las OU se procesan primero, porque son las más cercanas al objeto.", F),
 ("Las GPO del sitio se procesan después que las del dominio, porque el sitio es físico.", F)],
 "El diagrama de p17 encadena con flechas Local Group Policy Object → Site → Domain → OU → OU hijas. Por eso son verdaderas las tres primeras. "
 "Es falsa la que pone las OU primero: en el diagrama son el último nivel de la secuencia, no el primero. Es falsa la que pone el sitio después del dominio: en el diagrama el sitio va antes."),

("m6-s11", "Orden de procesamiento", "falsas", "la secuencia de procesamiento de las GPO", [
 ("El orden de procesamiento es Local, Sitio, Dominio y OU.", V),
 ("Dentro de las OU, se procesa primero la OU padre y después la OU hija.", V),
 ("La GPO local se procesa al final, para que el equipo pueda sobrescribir lo que llega del dominio.", F),
 ("Si el objeto está dentro de una OU, las GPO del sitio no se procesan.", F),
 ("El orden de procesamiento es Dominio, Sitio, OU y Local.", F)],
 "Se piden las falsas. Según el diagrama de p17 el orden es Local → Sitio → Dominio → OU, y la última flecha baja de la OU a las OU hijas: esas dos son verdaderas. "
 "Es falsa la que pone la local al final: es la primera. Es falsa la de que el sitio no se procesa: se procesan todos los niveles, uno detrás del otro. Y es falsa la secuencia Dominio, Sitio, OU, Local, que desordena los cuatro niveles."),

("m6-s5", "Tipos de GPO de dominio", "verdaderas", "los niveles a los que se asocian las GPO de dominio", [
 ("Un dominio puede tener más de una GPO asociada, como GPO3 y GPO4 en el esquema de la unidad.", V),
 ("Cada contenedor admite una sola GPO, por eso el dominio y la OU tienen una cada uno en el esquema.", F),
 ("Una OU puede contener otras OU, y sus GPO se procesan después que las del dominio.", V),
 ("El sitio es un nivel al que se asocian GPO, igual que el dominio y la unidad organizacional.", V),
 ("En el esquema el sitio está por debajo del dominio, porque un sitio pertenece a un único dominio.", F)],
 "El esquema de p8 muestra GPO1 en el nivel local, GPO2 en el sitio, GPO3 y GPO4 en el dominio y GPO5 en una OU, de la que cuelgan dos OU hijas. Por eso son verdaderas la de varias GPO en el dominio, la de las OU anidadas que se procesan después del dominio (p17) y la del sitio como nivel. "
 "Es falsa la de una sola GPO por contenedor, porque el propio dominio tiene dos. Es falsa la del sitio por debajo del dominio: en el esquema el sitio está arriba, antes del dominio."),

("m6-s12", "GPO por defecto", "verdaderas", "las GPO por defecto", [
 ("Existen dos GPO por defecto.", V),
 ("La Política por Defecto de Dominio define las políticas de cuentas para todo el dominio.", V),
 ("La de Dominio define las contraseñas y los bloqueos de cuentas, pero no el protocolo Kerberos.", F),
 ("La Política por Defecto de Controladores de Dominio define políticas de auditoría sobre los DC.", V),
 ("La de Controladores de Dominio define las contraseñas y los bloqueos de todo el dominio.", F)],
 "p18: hay dos GPO por defecto. La Política por Defecto de Dominio define las políticas de cuentas de todo el dominio (contraseñas, bloqueos de cuentas y protocolo Kerberos); la de Controladores de Dominio define la auditoría y los derechos o privilegios de usuarios sobre los DC. "
 "Es falsa la que excluye a Kerberos, porque es el tercer ítem de la lista. Es falsa la que asigna contraseñas y bloqueos a la de Controladores: eso es de la de Dominio."),

("m6-s12", "GPO por defecto", "falsas", "la Política por Defecto de Dominio y la de Controladores de Dominio", [
 ("La de Controladores de Dominio define derechos o privilegios de usuarios sobre los DC.", V),
 ("Existen tres GPO por defecto: la de dominio, la de controladores de dominio y la de sitio.", F),
 ("La de Dominio incluye las políticas de contraseñas, bloqueos de cuentas y protocolo Kerberos.", V),
 ("La de Dominio es la que define las políticas de auditoría sobre los controladores de dominio.", F),
 ("La Default Domain Policy aparece en la consola Group Policy Management colgada del dominio.", V)],
 "Se piden las falsas. Es falsa la de tres GPO por defecto: p18 dice que existen dos, y no hay una de sitio. Es falsa la que pone la auditoría de los DC en la de Dominio: eso lo define la Política por Defecto de Controladores de Dominio. "
 "Son verdaderas la de los derechos o privilegios sobre los DC, la de las tres políticas de cuentas y la de la Default Domain Policy en la GPMC, como se ve en las capturas de p12 y p14."),

("m6-s13", "Filtrado de seguridad", "verdaderas", "el filtrado de seguridad de las GPO", [
 ("Las GPO tienen una Access Control List.", V),
 ("Por defecto, los usuarios autenticados tienen \"permitir\" en la opción Aplicar Política de Grupos.", V),
 ("Por defecto, sólo Domain Admins tiene \"permitir\" en la opción Aplicar Política de Grupos.", F),
 ("Para seleccionar sólo determinados usuarios, se remueven los usuarios autenticados de la ACL.", V),
 ("Para seleccionar determinados usuarios, se agrega a la ACL un grupo local de dominio con \"permitir\".", F)],
 "p19: la GPO tiene una ACL y, por defecto, los usuarios autenticados tienen \"permitir\" en Aplicar Política de Grupos; para limitarla se los remueve y se agrega un grupo global o universal con \"permitir\". "
 "Es falsa la de Domain Admins: por defecto el permiso lo tienen los usuarios autenticados (Authenticated users, identidad especial de M3), no sólo un grupo administrativo. Es falsa la del grupo local de dominio: la diapositiva pide un grupo global o universal."),

("m6-s13", "Limitar la aplicación de una GPO", "falsas", "cómo limitar la aplicación de una GPO a ciertos usuarios", [
 ("Se agrega a la ACL un grupo global o universal con \"permitir\" en Aplicar Política de Grupos.", V),
 ("Basta con agregar el grupo a la ACL; no hace falta remover a los usuarios autenticados.", F),
 ("Para excluir un grupo puede cambiarse su permiso de Allow a Deny, como con IT_Users en el TP6.", V),
 ("El filtrado de seguridad se hace enlazando la GPO directamente al grupo de seguridad.", F),
 ("Los usuarios autenticados son un grupo de identidad especial, controlado por el sistema operativo.", V)],
 "Se piden las falsas. Es falsa la de no remover a los usuarios autenticados: si quedan con \"permitir\", la GPO se sigue aplicando a todos; p19 pide removerlos y después agregar el grupo. "
 "Es falsa la del enlace al grupo: las GPO no pueden enlazarse a grupos (p15), el filtrado se hace con la ACL. Son verdaderas la del grupo global o universal (p19), la del Deny para IT_Users (TP6, pestaña Delegation → Advanced) y la de la identidad especial (M3 p15)."),

("m6-s14", "Almacén central", "verdaderas", "el almacén central de políticas", [
 ("Es un repositorio central de archivos ADMX y ADML.", V),
 ("Está almacenado en SYSVOL.", V),
 ("Se crea automáticamente al promover el primer controlador de dominio del bosque.", F),
 ("Es detectado automáticamente por los Windows clientes y por Windows Server.", V),
 ("Está guardado en la base de datos de Active Directory, junto al Group Policy Container.", F)],
 "Las cuatro viñetas de p20: es un repositorio central de ADMX y ADML, está en SYSVOL, debe ser creado manualmente y es detectado automáticamente por los Windows clientes y Windows Server. "
 "Es falsa la de la creación automática al promover un DC: la diapositiva dice que se crea manualmente (lo automático es la detección). Es falsa la de la base de datos de AD: ahí está el Group Policy Container (p7), mientras que el almacén central está en SYSVOL."),

("m6-s14", "Plantillas administrativas", "verdaderas", "las plantillas administrativas", [
 ("Determinan qué configuraciones aparecerán y cómo serán agrupadas en el editor de GPO.", V),
 ("Se componen de un archivo .admx más un archivo .adml.", V),
 ("Sus configuraciones de políticas producen cambios en el registro de la PC o del servidor.", V),
 ("Se exportan a archivos .CAB para poder importarlas luego desde otros dominios.", F),
 ("Sus configuraciones modifican archivos del SYSVOL del cliente, y no su registro.", F)],
 "p21 dice que las plantillas administrativas determinan qué configuraciones aparecen y cómo se agrupan en el editor, y muestra .admx + .adml; p22 dice que sus políticas producen cambios en el registro (ejemplo: Prevent Access to Registry Editing Tools cambia un valor bajo HKLM). "
 "Es falsa la de los .CAB: esa exportación es de las Starter GPO (p11). Es falsa la del SYSVOL del cliente: SYSVOL está en los controladores de dominio, y el efecto de la plantilla es sobre el registro del equipo."),

# ---------------- Hardening / seguridad / firewall (14) ----------------
("m6-s15", "Modelo de capas", "verdaderas", "el modelo de capas para mitigar los riesgos de seguridad", [
 ("La capa Datos se protege con ACL y cifrado.", V),
 ("La capa Red interna incluye segmentos de red, IPSec y NIDS.", V),
 ("La capa Host incluye refuerzo del SO, administración de revisiones, autenticación y HIDS.", V),
 ("La capa Aplicación se protege con ACL y con el cifrado de los datos de cada aplicación.", F),
 ("La capa Host se protege con segmentos de red, IPSec y NIDS.", F)],
 "Según el esquema de p24: Datos → ACL, cifrado; Aplicación → refuerzo de las aplicaciones, antivirus; Host → refuerzo del sistema operativo, administración de revisiones, autenticación, HIDS; Red interna → segmentos de red, IPSec, NIDS. "
 "Es falsa la que pone ACL y cifrado en Aplicación, porque esas medidas son de la capa Datos. Es falsa la que pone segmentos de red, IPSec y NIDS en Host: son de la Red interna (el del host es el HIDS)."),

("m6-s15", "Capas del modelo", "falsas", "las capas del modelo de seguridad", [
 ("El modelo tiene siete capas, desde las directivas y la concienciación hasta los datos.", V),
 ("La Seguridad física incluye guardias de seguridad, bloqueos y dispositivos de seguimiento.", V),
 ("El Perímetro incluye servidores de seguridad y sistemas de cuarentena en VPN.", V),
 ("El modelo tiene cinco capas: Perímetro, Red interna, Host, Aplicación y Datos.", F),
 ("Los programas de aprendizaje para los usuarios corresponden a la capa Aplicación.", F)],
 "Se piden las falsas. p24 tiene siete capas: Directivas, procedimientos y concienciación; Seguridad física; Perímetro; Red interna; Host; Aplicación; Datos. La de cinco capas deja afuera las dos externas, así que es falsa. "
 "Es falsa la de los programas de aprendizaje en Aplicación: corresponden a Directivas, procedimientos y concienciación. Son verdaderas las de Seguridad física (guardias, bloqueos, seguimiento) y Perímetro (servidores de seguridad, cuarentena en VPN)."),

("m6-s16", "Mejores prácticas", "verdaderas", "las mejores prácticas para incrementar la seguridad", [
 ("Aplicar todos los parches de seguridad disponibles sin pérdidas de tiempo.", V),
 ("Seguir siempre el principio de otorgar el menor privilegio posible.", V),
 ("Restringir el acceso físico al servidor, pero no el inicio de sesión en su consola.", F),
 ("Aplicar sólo los parches críticos, y después de un período de prueba prolongado.", F)],
 "p25 enumera cuatro prácticas: aplicar todos los parches sin pérdida de tiempo, otorgar el menor privilegio posible, restringir el inicio de sesión en la consola y restringir el acceso físico. "
 "Es falsa la del conector \"pero no\": la primera mitad es verdadera, pero la diapositiva también pide restringir el inicio de sesión en la consola. Es falsa la de \"sólo los parches críticos\" con un período de prueba: la diapositiva dice todos y sin pérdidas de tiempo."),

("m6-s17", "Plantillas de seguridad", "verdaderas", "las plantillas de seguridad", [
 ("Entre sus categorías están Políticas de Cuenta, Grupos Restringidos y Servicios de Sistema.", V),
 ("Entre sus categorías están Registro de Eventos, Registro y Sistema de Archivos.", V),
 ("Pueden distribuirse con Secedit.exe y también con Group Policy.", V),
 ("Entre sus categorías están las Plantillas Administrativas y las Preferencias.", F),
 ("Se distribuyen con Load Cabinet y Save Cabinet, desde el contenedor Starter GPO.", F)],
 "p26 lista siete categorías (Políticas de Cuenta, Políticas Locales, Registro de Eventos, Grupos Restringidos, Servicios de Sistema, Registro, Sistema de Archivos) y cinco formas de distribución (Secedit.exe, Security Template Snap-in, Security Configuration Wizard, Group Policy, Security Compliance Manager). "
 "Es falsa la de Plantillas Administrativas y Preferencias: son partes de una GPO, no categorías de plantillas de seguridad. Es falsa la de Load/Save Cabinet: es como se importan y exportan las Starter GPO (p11)."),

("m6-s18", "Derechos y opciones de seguridad", "verdaderas", "los derechos de usuario y las opciones de seguridad", [
 ("Los tipos de derechos de usuario son los privilegios y los derechos de inicio de sesión.", V),
 ("Allow log on locally y Back up files and directories son ejemplos de derechos de usuario.", V),
 ("Rename administrator account y Restrict CD Rom Access son ejemplos de derechos de usuario.", F),
 ("Las opciones de seguridad incluyen el control de cuentas de usuario y las formas de instalar drivers.", V),
 ("Add Workstation to domain es una opción de seguridad, igual que Do not display last user name.", F)],
 "p27 da los dos tipos de derechos (privilegios y derechos de inicio de sesión) y ejemplos como Allow log on locally, Back up files and directories y Add Workstation to domain. p28 lista las opciones de seguridad, entre ellas el control de cuentas de usuario y las formas de instalar drivers. "
 "Es falsa la que pone Rename administrator account y Restrict CD Rom Access como derechos: son ejemplos de opciones de seguridad (p28). Es falsa la de Add Workstation to domain como opción: es un derecho de usuario (p27)."),

("m6-s18", "Opciones de seguridad", "falsas", "las opciones de seguridad", [
 ("Permiten configurar los nombres de la cuenta de administrador e invitado.", V),
 ("Permiten configurar el acceso a los dispositivos de CD y DVD.", V),
 ("Permiten configurar la firma digital en los datos.", V),
 ("Incluyen los derechos de inicio de sesión, como Allow log on locally.", F),
 ("Prompt user to change password before expiration es un ejemplo de opción de seguridad.", V)],
 "Se piden las falsas y hay una sola. Allow log on locally es un ejemplo de derecho de usuario (p27), y los derechos de inicio de sesión son uno de los dos tipos de derechos, no una opción de seguridad. "
 "Las demás salen de p28: las opciones de seguridad configuran los nombres de las cuentas de administrador e invitado, el acceso a CD y DVD y la firma digital en los datos, y Prompt user to change password before expiration figura entre sus ejemplos."),

("m6-s19", "UAC", "verdaderas", "el Control de Cuentas de Usuario (UAC)", [
 ("Es una característica del SO que solicita credenciales de Administrador cuando la tarea lo requiere.", V),
 ("Permite a los usuarios realizar tareas cotidianas sin estar logeados como administrador.", V),
 ("Solicita credenciales de Administrador en cada inicio de sesión, aunque la tarea no lo requiera.", F),
 ("Es una característica del Windows Firewall que bloquea los programas que no tienen regla.", F),
 ("Es una de las áreas que se configuran entre las opciones de seguridad.", V)],
 "p29 define UAC como una característica del sistema operativo que solicita las credenciales de Administrador cuando la tarea a ejecutar lo requiere, y que permite hacer tareas cotidianas sin estar logeado como administrador; p28 lo incluye entre las opciones de seguridad. "
 "Es falsa la de \"en cada inicio de sesión\": UAC pide credenciales sólo cuando la tarea lo requiere. Es falsa la del firewall: UAC es del sistema operativo, y el firewall es un cortafuegos que permite o deniega tráfico (p34)."),

("m6-s20", "Auditoría", "verdaderas", "las estrategias de auditoría", [
 ("La auditoría registra los eventos en el log de seguridad.", V),
 ("Se configuran los tipos de objetos a auditar junto a los tipos de auditoría: exitosa o fallida.", V),
 ("Para auditar el acceso a objetos hay que configurarlo también en cada uno de los objetos a auditar.", V),
 ("La auditoría registra los eventos en el log de sistema, junto a los errores de los servicios.", F),
 ("Para auditar el acceso a objetos alcanza con habilitarlo en la GPO, sin configurar cada objeto.", F)],
 "p30: la auditoría registra eventos en el log de seguridad; se configuran los tipos de objetos junto con el tipo de auditoría (exitosa o fallida); y para el acceso a objetos hay que hacer configuraciones extra en cada objeto (por ejemplo la carpeta usuarios). "
 "Es falsa la del log de sistema: es el log de seguridad (en el TP6 se revisa Windows Logs → Security). Es falsa la de \"alcanza con la GPO\": la diapositiva dice que en ese caso hay que configurar cada uno de los objetos."),

("m6-s21", "Grupos restringidos", "falsas", "la restricción de miembros en los grupos", [
 ("A través de las GPO se puede controlar a los miembros de un grupo.", V),
 ("Para un grupo local, la GPO se aplica a la OU que contiene la cuenta de computadora.", V),
 ("Para un grupo de AD DS, la GPO se aplica a la OU de los Controladores de Dominio.", V),
 ("Para un grupo de AD DS, la GPO se aplica al contenedor Users, donde están las cuentas.", F),
 ("Para un grupo local, la GPO se enlaza al contenedor Computers donde está la computadora.", F)],
 "Se piden las falsas. p31: con GPO se controla a los miembros de un grupo; para un grupo de la computadora local, la GPO se aplica a la OU que contiene la cuenta de computadora; para un grupo de AD DS, a la OU de los Controladores de Dominio. "
 "Son falsas las de Users y Computers: además de no ser lo que dice p31, son contenedores a los que una GPO no puede enlazarse (p15)."),

("m6-s22", "Política de cuentas", "verdaderas", "los valores por defecto de la política de cuentas", [
 ("La vida máxima de la contraseña (Max password age) es de 42 días.", V),
 ("La longitud mínima de la contraseña (Min password length) es de 7 caracteres.", V),
 ("El umbral de bloqueo (Lockout threshold) es de 5 intentos de inicio inválidos.", F),
 ("Guardar la contraseña con cifrado reversible está deshabilitado (disabled).", V),
 ("La vida mínima de la contraseña (Min password age) es de 0 días.", F)],
 "La tabla de p32 da los valores por defecto: Max password age 42 days, Min password age 1 day, Min password length 7 characters, Complex Password enabled, Store password using reversible encryption disabled; Lockout threshold 0 invalid logon attempts, y duración y reinicio del bloqueo not defined. "
 "Es falsa la del umbral de 5 intentos (es 0). Es falsa la de la vida mínima de 0 días (es 1 día)."),

("m6-s22", "Política de cuentas", "falsas", "la política de cuentas", [
 ("Mitiga el intento de robo de contraseñas con diccionarios o herramientas de fuerza bruta.", V),
 ("Las políticas de Kerberos sólo pueden aplicarse a nivel de dominio.", V),
 ("Kerberos puede aplicarse a nivel de dominio y también a nivel de unidad organizacional.", F),
 ("Por defecto, la exigencia de contraseña compleja (Complex Password) está deshabilitada.", F)],
 "Se piden las falsas. p32: las políticas de cuentas mitigan el robo de contraseñas por diccionario o fuerza bruta; Account lockout controla cuántos intentos incorrectos se pueden hacer; Kerberos es un subconjunto de la política de seguridad del dominio y sólo puede aplicarse a nivel de dominio. "
 "Es falsa la de Kerberos en una OU, porque contradice el \"only at the domain level\". Es falsa la de Complex Password deshabilitada: por defecto está enabled."),

("m6-s23", "SRP", "verdaderas", "las Políticas de Restricción de Software (SRP)", [
 ("Permiten a los administradores definir qué aplicaciones se ejecutan en la estación de trabajo cliente.", V),
 ("Pueden basarse en hash, certificados, camino del archivo de ejecución o zona.", V),
 ("Se configuran en cada equipo por separado, porque no pueden distribuirse con GPO.", F),
 ("Pueden basarse en el hash y en certificados, pero no en la zona.", F),
 ("Se aplican a través de las reglas del Windows Firewall con seguridad avanzada.", F)],
 "p33: las SRP permiten definir qué aplicaciones se van a ejecutar en el cliente, se basan en cuatro criterios (hash, certificados, camino del archivo de ejecución, zona) y son aplicadas a través de políticas de grupo. "
 "Es falsa la de \"cada equipo por separado\": se aplican con GPO. Es falsa la que excluye la zona: es uno de los cuatro criterios. Es falsa la del Windows Firewall: el firewall permite o deniega tráfico de red (p34), no controla qué aplicaciones se ejecutan."),

("m6-s24", "Windows Firewall y perfiles", "verdaderas", "Windows Firewall con seguridad avanzada y sus perfiles", [
 ("Es un cortafuegos stateful basado en host.", V),
 ("Permite o deniega el tráfico hacia o desde el servidor en base a configuraciones.", V),
 ("Sus perfiles son Dominio, Público y Privado.", V),
 ("Se pueden tener múltiples perfiles activos.", V),
 ("Por defecto bloquea las conexiones salientes que no coinciden con ninguna regla.", F)],
 "p34 define Windows Firewall como un cortafuegos stateful basado en host que permite o deniega el tráfico hacia o desde el servidor; p35 dice que los perfiles son Dominio, Público y Privado y que se pueden tener múltiples perfiles activos. "
 "Es falsa la de las salientes: la captura de p34 muestra, en los tres perfiles, que las conexiones entrantes que no coinciden con una regla se bloquean y las salientes que no coinciden se permiten."),

("m6-s25", "Conexiones seguras y despliegue", "falsas", "las reglas de conexión segura y el despliegue de reglas de firewall", [
 ("Las reglas de conexión segura autentican dos computadoras antes de que intercambien información.", V),
 ("Las reglas del firewall permiten tráfico, pero no lo aseguran.", V),
 ("Las reglas de seguridad aseguran el tráfico aunque no exista una regla de firewall que lo permita.", F),
 ("Las reglas de firewall pueden desplegarse con políticas de grupo o exportándolas e importándolas.", V),
 ("Las reglas de conexión segura usan intercambio de claves y autenticación, pero nunca encriptación.", F)],
 "Se piden las falsas. p36: las reglas de seguridad aseguran el tráfico, pero sólo si hay una regla de firewall previamente configurada; por eso es falsa la que dice que funcionan sin ella. "
 "También es falsa la de \"nunca encriptación\": la diapositiva dice intercambio de claves, autenticación, integridad y encriptación de datos (opcional), o sea que puede usarse. "
 "Son verdaderas la autenticación de las dos computadoras (p36), que las reglas del firewall permiten pero no aseguran (p36) y el despliegue por GPO o exportando e importando (p37)."),
]
