# quiz M7 — se ejecuta desde gen_m7.py (Q definido allí)
V, F = True, False

Q(1, 1, "Consideraciones RAS", "verdaderas", "los requerimientos a considerar para implementar RAS", [
 ("Los requerimientos del negocio incluyen conocer la cantidad de usuarios internos y externos, como así también los grupos, que necesitan usar RAS.", V),
 ("Los requerimientos de seguridad piden conocer en profundidad los requerimientos de encriptación y las áreas de red con restricción de acceso.", V),
 ("Los requerimientos de los usuarios piden conocer cuántos usuarios externos usarán RAS, pero no qué tipo de trabajo hacen sobre la conexión.", F),
 ("Los requerimientos del negocio se limitan a contar los usuarios externos, ya que los usuarios internos de la empresa no usan RAS.", F),
 ("Los requerimientos de los usuarios apuntan a conocer cómo y qué tipo de trabajo llevan a cabo sobre la conexión remota.", V)],
 "Son verdaderas tres. La de los requerimientos del negocio con usuarios internos y externos y grupos es textual de p3. La de seguridad con encriptación y áreas restringidas también. La de usuarios con cómo y qué tipo de trabajo hacen, también. Es falsa la que dice que los requerimientos de usuarios no incluyen el tipo de trabajo: eso es justamente lo que piden, y la cantidad de usuarios es del negocio. También es falsa la que limita el negocio a los externos: p3 dice «internos y externos».")

Q(2, 1, "Consideraciones RAS", "falsas", "las consideraciones previas a implementar RAS", [
 ("Las consideraciones se agrupan en cuatro tipos de requerimientos: del negocio, de los usuarios, de seguridad y de hardware.", F),
 ("Conocer las áreas de red que tendrán restricción de acceso forma parte de los requerimientos de seguridad.", V),
 ("Conocer los requerimientos de encriptación es un requerimiento del negocio, junto con la cantidad de usuarios.", F),
 ("Conocer qué grupos necesitan usar RAS forma parte de los requerimientos del negocio, junto con los usuarios.", V)],
 "Son falsas dos. La de los cuatro tipos de requerimientos es falsa porque p3 presenta tres (negocio, usuarios, seguridad): el hardware es una consideración de las estrategias de implementación de p8, no de p3. La que pone la encriptación en el negocio también es falsa, porque la encriptación es un requerimiento de seguridad. Las áreas restringidas en seguridad y los grupos en el negocio son textuales de p3, así que son verdaderas.")

Q(3, 2, "Métodos de acceso remoto", "verdaderas", "los métodos de acceso remoto", [
 ("La VPN provee suficiente seguridad y puede usarse en varios escenarios, aunque da menos privacidad que la conexión dial-up.", V),
 ("La tunelización por HTTPS requiere considerables cambios en la infraestructura de red, pero no exige adaptar las aplicaciones.", F),
 ("La tunelización a través de HTTPS permite la comunicación a través del firewall usando las reglas existentes.", V),
 ("DirectAccess permite comunicarse a través del firewall con las reglas existentes, sin cambios en la infraestructura de red.", F),
 ("La VPN da más privacidad que la conexión dial-up, como así también más seguridad que cualquier otro método remoto.", F)],
 "Son verdaderas dos. La de la VPN con suficiente seguridad, varios escenarios y menos privacidad que dial-up junta el beneficio y la consideración de p4. La de HTTPS con las reglas de firewall existentes es su beneficio textual. Es falsa la de HTTPS con cambios de infraestructura: eso es de DirectAccess, y la consideración de HTTPS es justamente que las aplicaciones deben diseñarse para la tunelización. La de DirectAccess con las reglas existentes cruza filas, porque DirectAccess requiere cambios considerables. La de la VPN con más privacidad que dial-up invierte la consideración.")

Q(4, 2, "Métodos de acceso remoto", "falsas", "las consideraciones de cada método de acceso remoto", [
 ("La consideración de DirectAccess es que requiere considerables cambios en la infraestructura de la red.", V),
 ("La consideración de la VPN es que las aplicaciones deben ser diseñadas para usar la tunelización.", F),
 ("En la tunelización por HTTPS, las aplicaciones deben ser diseñadas para usar esa tunelización.", V),
 ("La consideración de la tunelización por HTTPS es que da menos privacidad que la conexión dial-up.", F),
 ("Los métodos comparados son cuatro: VPN, dial-up, tunelización por HTTPS y DirectAccess.", F)],
 "Son falsas tres. La que le pone a la VPN la consideración de las aplicaciones mezcla filas: esa consideración es de la tunelización por HTTPS. La que le pone a HTTPS la menor privacidad también mezcla filas, porque eso se dice de la VPN frente al dial-up. La de los cuatro métodos es falsa porque la tabla de p4 tiene tres (VPN, HTTPS, DirectAccess) y el dial-up sólo aparece como referencia de comparación. Son verdaderas la de DirectAccess con cambios considerables y la de HTTPS con aplicaciones adaptadas.")

Q(5, 3, "Protocolos de tunelización", "verdaderas", "los protocolos de tunelización para VPN en Windows Server 2012", [
 ("Windows Server 2012 soporta cuatro protocolos de tunelización: PPTP, L2TP/IPsec, SSTP e IKEv2.", V),
 ("Windows Server 2012 soporta tres protocolos de tunelización: PPTP, L2TP/IPsec y SSTP; IKEv2 es un método de encriptación.", F),
 ("La elección del protocolo se basa en consideraciones de seguridad y en el tipo de sistema operativo del cliente.", V),
 ("La elección del protocolo se basa en la cantidad de usuarios internos y externos que necesitan usar RAS.", F),
 ("Windows Server 2012 soporta cuatro protocolos de tunelización, entre ellos PPTP, SSTP y MS-CHAP v2.", F)],
 "Son verdaderas dos: la de los cuatro protocolos PPTP, L2TP/IPsec, SSTP e IKEv2, y la del criterio de seguridad más sistema operativo del cliente, ambas textuales de p5. Es falsa la de los tres protocolos, porque altera el conteo e IKEv2 sí es uno de los cuatro. La de la cantidad de usuarios es falsa porque ese es un requerimiento del negocio (p3), no un criterio para elegir el protocolo. La que incluye MS-CHAP v2 es falsa porque MS-CHAP v2 es un método de autenticación (p7), no de tunelización.")

Q(6, 3, "Protocolos y encriptación", "falsas", "la relación entre protocolos de tunelización y métodos de encriptación", [
 ("Las conexiones PPTP se encriptan con un método que usa los algoritmos RSA y RC4.", V),
 ("Las conexiones SSTP se encriptan con IPSec, que necesita un certificado instalado en el servidor.", F),
 ("Las conexiones L2TP se encriptan con IPSec, según los métodos de encriptación de la cátedra.", V),
 ("Las conexiones L2TP se encriptan con MPPE, como así también las conexiones PPP y PPTP.", F),
 ("Las conexiones SSTP VPN se encriptan con SSL, que necesita un certificado instalado en el servidor.", V)],
 "Son falsas dos. La de SSTP con IPSec es falsa porque SSTP se encripta con SSL, y el certificado en el servidor es un requisito de SSL. La de L2TP con MPPE es falsa porque MPPE encripta PPP y PPTP, y L2TP se encripta con IPSec: la primera mitad de esa afirmación la invalida. Son verdaderas la de PPTP con RSA y RC4 (eso es MPPE), la de L2TP con IPSec y la de SSTP con SSL y certificado, todas de p7.")

Q(7, 3, "Clasificación de métodos", "verdaderas", "la clasificación de los métodos vinculados a una VPN", [
 ("PAP, CHAP, MS-CHAP v2 y EAP son métodos de autenticación, no protocolos de tunelización.", V),
 ("MPPE, IPSec y SSL son protocolos de tunelización VPN, no métodos de encriptación de la conexión.", F),
 ("CHAP y EAP son métodos de encriptación, como así también MPPE, IPSec y SSL.", F),
 ("IKEv2 es un método de autenticación en el que el cliente y el servidor negocian un esquema.", F)],
 "Sólo es verdadera la que clasifica PAP, CHAP, MS-CHAP v2 y EAP como métodos de autenticación, que es como los agrupa p7. Es falsa la que convierte a MPPE, IPSec y SSL en protocolos de tunelización: son métodos de encriptación, y los cuatro protocolos de p5 son PPTP, L2TP/IPsec, SSTP e IKEv2. Es falsa la que pone a CHAP y EAP como métodos de encriptación, aunque la segunda mitad (MPPE, IPSec y SSL) sea verdadera. Es falsa la de IKEv2 negociando un esquema, porque esa es la descripción de EAP. IKEv2 es un protocolo de tunelización.")

Q(8, 3, "Seguridad de los túneles", "verdaderas", "la encriptación de los túneles VPN", [
 ("La necesidad de un certificado instalado en el servidor corresponde a SSTP, por su encriptación SSL.", V),
 ("L2TP/IPsec se encripta con SSL, como así también SSTP, por eso ambos piden certificado.", F),
 ("La encriptación de un túnel PPTP la provee IPSec, que también encripta los túneles L2TP.", F),
 ("Los túneles L2TP y los SSTP no se encriptan con el mismo método de encriptación.", V),
 ("De los cuatro protocolos soportados, SSTP es el único que no requiere certificado.", F)],
 "Son verdaderas dos. La del certificado ligado a SSTP por SSL es verdadera, y también la que dice que L2TP y SSTP usan métodos distintos (IPSec y SSL, p7). La de L2TP/IPsec con SSL es falsa porque L2TP se encripta con IPSec. La de PPTP con IPSec es falsa porque PPTP se encripta con MPPE, aunque la segunda mitad (IPSec para L2TP) sea verdadera. La de SSTP como único protocolo sin certificado invierte la polaridad: es el único al que el material le pide certificado.")

Q(9, 4, "Métodos de autenticación", "verdaderas", "los métodos de autenticación para acceso remoto", [
 ("PAP es ampliamente soportado y usa contraseñas en texto plano, por lo que es poco seguro.", V),
 ("CHAP es un protocolo de autenticación desafío-respuesta, más seguro que PAP.", V),
 ("MS-CHAP v2 es un esquema en el que el cliente y el servidor negocian un esquema de autenticación.", F),
 ("EAP usa contraseñas en texto plano, pero es ampliamente soportado por distintos vendedores.", F),
 ("EAP es un fuerte esquema en el que un cliente y un servidor negocian un esquema de autenticación.", V)],
 "Son verdaderas tres: PAP con texto plano y poco seguro, CHAP como desafío-respuesta más seguro que PAP, y EAP como fuerte esquema negociado, las tres textuales de p7. Es falsa la que dice que MS-CHAP v2 negocia el esquema: eso es de EAP, y MS-CHAP v2 es una autenticación mutua entre servidor y cliente. Es falsa la de EAP con texto plano, porque le pega a EAP el atributo de PAP. Ser usado por distintos vendedores, en cambio, se dice de CHAP.")

Q(10, 4, "Criterios de autenticación y encriptación", "falsas", "la selección de autenticación y encriptación en acceso remoto", [
 ("Se debe elegir el conjunto de métodos más seguro y fuerte que pueda ser soportado por la red que se quiere conectar.", V),
 ("Los métodos de autenticación basados en contraseñas son los más fuertes y se recomiendan en todos los escenarios.", F),
 ("El tipo de encriptación a elegir depende en gran medida del tipo de conexión que se va a usar.", V),
 ("El tipo de encriptación depende sólo del sistema operativo del cliente, y no del tipo de conexión a usar.", F),
 ("MS-CHAP v2 es un proceso de autenticación mutua entre el servidor y el cliente.", V)],
 "Son falsas dos. La de las contraseñas como los métodos más fuertes invierte p6, que dice que no son los más «fuertes» y que en determinados escenarios no se recomiendan. La de la encriptación que depende sólo del sistema operativo es falsa: p6 dice que depende en gran medida del tipo de conexión, y el sistema operativo del cliente es el criterio para elegir el protocolo de tunelización (p5). Son verdaderas el criterio del conjunto más seguro soportado por la red, la dependencia del tipo de conexión y MS-CHAP v2 como autenticación mutua.")

Q(11, 4, "Métodos de encriptación", "verdaderas", "los métodos de encriptación", [
 ("MPPE usa algoritmos RSA y RC4 para encriptar conexiones PPP y PPTP.", V),
 ("MPPE se usa para encriptar las conexiones L2TP y necesita un certificado instalado en el servidor.", F),
 ("IPSec se usa para encriptar conexiones SSTP VPN, como así también las conexiones PPTP.", F),
 ("SSL se usa para encriptar conexiones SSTP VPN y necesita un certificado instalado en el servidor.", V),
 ("SSL es un método de autenticación desafío-respuesta, más seguro que PAP.", F)],
 "Son verdaderas dos: MPPE con RSA y RC4 para PPP y PPTP, y SSL para SSTP con certificado en el servidor, ambas de p7. Es falsa la de MPPE para L2TP con certificado, porque L2TP se encripta con IPSec y el certificado es requisito de SSL. Es falsa la de IPSec para SSTP y PPTP, porque IPSec encripta L2TP. Es falsa la de SSL como desafío-respuesta, porque esa es la descripción de CHAP, que es un método de autenticación, no de encriptación.")

Q(12, 5, "Estrategias de implementación RAS", "verdaderas", "las estrategias de implementación de un servidor RAS", [
 ("Dentro de hardware se considera determinar la capacidad requerida y seleccionar el proveedor de servicio adecuado.", V),
 ("Verificar que los clientes tengan el hardware apropiado es una consideración de hardware del servidor RAS.", V),
 ("Verificar que los clientes tengan el hardware apropiado es una consideración de usuario, no de hardware.", F),
 ("Una consideración de ubicación es evaluar la combinación de los roles de Servidor de Acceso Remoto y Firewall.", V),
 ("Seleccionar la tecnología del servidor de acceso remoto es una consideración de ubicación del servidor VPN.", F)],
 "Son verdaderas tres. La capacidad requerida y el proveedor de servicio están en la fila de hardware de p8. Verificar el hardware de los clientes también está en hardware, aunque mencione a los clientes. Combinar los roles de acceso remoto y firewall está en ubicación. Es falsa la que pasa el hardware de los clientes a la fila de usuario: suena lógico, pero la diapositiva lo pone en hardware. Es falsa la de la tecnología del servidor como ubicación, porque seleccionar la tecnología del servidor también es de hardware.")

Q(13, 5, "Ubicación y usuario", "falsas", "la ubicación del servidor VPN y las consideraciones de usuario", [
 ("El servidor de acceso remoto puede ubicarse en tres posiciones: en el borde del firewall, en la red perimetral o en la intranet.", F),
 ("Las posiciones posibles del servidor de acceso remoto son en el borde del firewall o en la red perimetral.", V),
 ("Asegurar que sólo los usuarios autorizados puedan iniciar la conexión es una consideración de usuario.", V),
 ("Considerar el esfuerzo administrativo de mantener múltiples conexiones es una consideración de hardware.", F),
 ("Determinar cómo se distribuirán las distintas configuraciones de clientes es una consideración de usuario.", V)],
 "Son falsas dos. La de las tres posiciones altera el conteo: p8 da dos posiciones, en el borde del firewall y en la red perimetral, y la intranet no es una de ellas. La del esfuerzo administrativo como consideración de hardware cambia de fila un ítem que pertenece a usuario. Son verdaderas las dos posiciones, la de asegurar que sólo inicien la conexión los usuarios autorizados y la distribución de configuraciones de clientes, que también está en la fila de usuario.")

Q(14, 6, "NAP: evaluación del intento", "verdaderas", "la evaluación de un intento de conexión según el diagrama de políticas de acceso a la red", [
 ("Si no hay políticas para procesar, el intento de conexión se rechaza.", V),
 ("Si el intento no coincide con las condiciones de una política, se pasa a evaluar la siguiente política.", V),
 ("Si el permiso de la cuenta está en Deny Access, el intento se acepta igual cuando coincide con la política.", F),
 ("Si la cuenta tiene Allow Access, se evalúa igualmente el permiso de la política antes de revisar el perfil.", F),
 ("Aun con permiso concedido, se rechaza si no coincide con la configuración del objeto usuario y del perfil.", V)],
 "Son verdaderas tres. Sin políticas para procesar se va a «Reject connection attempt». Si no coinciden las condiciones se va a «Go to next policy». Al final, si no coinciden el objeto usuario y el perfil, se rechaza. Es falsa la de Deny Access aceptado, porque con Deny Access en la cuenta el diagrama de p9 rechaza aunque la política coincida. Es falsa la de Allow Access con evaluación del permiso de la política: con Allow Access en la cuenta se pasa directo a la verificación del perfil.")

Q(15, 6, "NAP: evaluación del intento", "falsas", "el orden de evaluación de las políticas de acceso a la red", [
 ("El permiso de acceso remoto de la cuenta se evalúa después de verificar que el intento coincide con las condiciones.", V),
 ("Si una política coincide con el intento pero lo rechaza, el servidor continúa evaluando la política siguiente.", F),
 ("Si no queda ninguna política por procesar, el intento de conexión se acepta por defecto en el servidor.", F),
 ("Si la cuenta no está en Allow Access y la política está en Deny remote access permission, se rechaza.", V)],
 "Son falsas dos. La de seguir con la política siguiente después de un rechazo es falsa: en el diagrama de p9 sólo se pasa a la siguiente cuando no coinciden las condiciones, y una vez que una coincide la decisión se toma con esa. La de aceptar por defecto cuando no quedan políticas invierte la polaridad, porque el diagrama rechaza. Son verdaderas la del permiso de la cuenta evaluado después de las condiciones y la del rechazo por el permiso de la política cuando la cuenta no tiene Allow Access.")

Q(16, 7, "Roles RADIUS", "verdaderas", "los roles RADIUS de Windows Server", [
 ("Windows Server soporta 2 roles para las funciones de servidor RADIUS: Servidor RADIUS y Proxy RADIUS.", V),
 ("Windows Server soporta 3 roles RADIUS: el Servidor RADIUS, el Proxy RADIUS y el Cliente RADIUS.", F),
 ("El servidor RADIUS administra en forma centralizada autenticación, autorización y estadísticas.", V),
 ("El proxy RADIUS administra en forma centralizada la autorización y reenvía sólo las estadísticas.", F),
 ("El proxy RADIUS reenvía mensajes de autenticación y estadísticas a un servidor RADIUS centralizado.", V)],
 "Son verdaderas tres: los 2 roles servidor y proxy, el servidor que administra en forma centralizada autenticación, autorización y estadísticas, y el proxy que reenvía autenticación y estadísticas a un servidor centralizado, todo textual de p10. Es falsa la de los 3 roles, porque el cliente RADIUS no es un rol de Windows Server: es el servidor de acceso a la red (AP, switch, VPN, dial-up) de p11. Es falsa la del proxy que administra la autorización, porque mezcla las tareas del servidor con el reenvío del proxy.")

Q(17, 7, "Servidor RADIUS", "falsas", "el servidor RADIUS", [
 ("Administra en forma centralizada conexiones inalámbricas, de switches de acceso, dial-up y VPN.", V),
 ("Administra la autenticación y la autorización en forma centralizada, pero no lleva estadísticas de conexiones.", F),
 ("Administra en forma centralizada las conexiones VPN y dial-up, pero no las inalámbricas ni las de switches.", F),
 ("RADIUS significa Remote Authentication Dial-in User Service, según la diapositiva de la cátedra.", V),
 ("Con la política predeterminada, el NPS actúa como un servidor RADIUS que autentica localmente.", V)],
 "Son falsas dos, las dos con la estructura «…, pero no…». La que dice que el servidor no lleva estadísticas es falsa, porque p10 le da tres tareas: autenticación, autorización y estadísticas. La que excluye las conexiones inalámbricas y de switches es falsa, porque p10 enumera inalámbricas, switches de acceso, dial-up y VPN. Son verdaderas la enumeración completa de conexiones, la expansión de la sigla RADIUS de p10 y la política predeterminada que usa NPS como servidor RADIUS local (p13).")

Q(18, 7, "Servidor vs proxy", "verdaderas", "la diferencia entre servidor y proxy RADIUS", [
 ("El proxy RADIUS no es el que decide: reenvía los mensajes hacia un servidor RADIUS centralizado.", V),
 ("El servidor RADIUS reenvía los mensajes de autenticación hacia un proxy RADIUS centralizado.", F),
 ("El proxy RADIUS es el propio equipo de acceso a la red, como un access point o un servidor VPN.", F),
 ("Un NPS que redirige el requerimiento de conexión a otro autenticador RADIUS cumple la función de proxy.", V),
 ("El servidor RADIUS sólo maneja conexiones VPN, y las conexiones inalámbricas las maneja el proxy.", F)],
 "Son verdaderas dos. El proxy reenvía hacia un servidor centralizado, según p10. Un NPS que «redirige a otro Autenticador RADIUS» (p13) está haciendo de proxy. Es falsa la que invierte los papeles, con el servidor reenviando a un proxy centralizado: el centralizado es el servidor. Es falsa la del proxy como equipo de acceso a la red, porque el access point o el servidor VPN es el cliente RADIUS (p11). Es falsa la del servidor que sólo maneja VPN, porque inventa una restricción: el servidor maneja también inalámbricas, switches y dial-up.")

Q(19, 7, "Proxy RADIUS", "falsas", "el proxy RADIUS y el servidor RADIUS", [
 ("El proxy RADIUS reenvía mensajes de autenticación, pero no reenvía los mensajes de estadísticas.", F),
 ("El servidor RADIUS administra en forma centralizada las estadísticas de las conexiones VPN y dial-up.", V),
 ("Tanto el servidor RADIUS como el proxy RADIUS son roles que soporta Windows Server.", V),
 ("El proxy RADIUS reenvía mensajes a un servidor RADIUS local, nunca a uno centralizado.", F),
 ("Las conexiones de switches de acceso están entre las que administra un servidor RADIUS.", V)],
 "Son falsas dos. La del proxy que no reenvía estadísticas es falsa, porque p10 dice que reenvía mensajes de autenticación y estadísticas: la segunda mitad la invalida. La del proxy que nunca reenvía a uno centralizado invierte la definición, que dice «a un servidor RADIUS centralizado». Son verdaderas la de las estadísticas de VPN y dial-up administradas por el servidor, la de los dos roles soportados por Windows Server y la de los switches de acceso entre las conexiones que administra el servidor.")

Q(20, 7, "Tareas del servidor RADIUS", "verdaderas", "las tareas que la cátedra le atribuye al servidor RADIUS", [
 ("La autenticación de las conexiones inalámbricas y de los switches de acceso.", V),
 ("La autorización y las estadísticas de las conexiones dial-up y de las VPN.", V),
 ("El reenvío de los mensajes de autenticación hacia otro servidor centralizado.", F),
 ("La encriptación de las conexiones PPTP usando los algoritmos RSA y RC4.", F)],
 "Son verdaderas dos: la autenticación de las conexiones inalámbricas y de switches, y la autorización y estadísticas de dial-up y VPN, porque p10 le asigna al servidor autenticación, autorización y estadísticas de esos cuatro tipos de conexión. Es falsa la del reenvío hacia otro servidor centralizado, porque esa es la función del proxy RADIUS. Es falsa la de la encriptación de PPTP con RSA y RC4, porque eso lo hace MPPE (p7), un método de encriptación que no tiene nada que ver con el rol RADIUS.")

Q(21, 8, "Clientes RADIUS", "verdaderas", "los clientes RADIUS", [
 ("Los access points inalámbricos son clientes RADIUS.", V),
 ("Los switches de autenticación 802.1x son clientes RADIUS.", V),
 ("La computadora del usuario que crea la conexión VPN es el cliente RADIUS.", F),
 ("Los servidores VPN y los servidores dial-up son clientes RADIUS.", V),
 ("Los clientes RADIUS son servidores de acceso a la red, pero no incluyen los dial-up.", F)],
 "Son verdaderas tres: access points inalámbricos, switches de autenticación 802.1x y servidores VPN y dial-up, que son los cuatro ejemplos de p11. Es falsa la que pone como cliente RADIUS a la computadora del usuario: esa PC es cliente VPN, y el cliente RADIUS es el servidor de acceso a la red que le consulta al servidor RADIUS (en el TP7, el router configurado como VPN Server). Es falsa la que excluye a los servidores dial-up, porque p11 los nombra.")

Q(22, 8, "Cuándo usar proxy", "verdaderas", "los casos en los que se requiere un proxy RADIUS", [
 ("Cuando se proveen a terceros servicios de acceso dial-up, inalámbrico o VPN para que los autentiquen servidores RADIUS.", V),
 ("Cuando hay que otorgar autenticación y autorización a usuarios que no están en Active Directory.", V),
 ("Cuando todos los usuarios están en Active Directory y se autentican localmente en el propio NPS.", F),
 ("Cuando se necesita balance de carga entre múltiples RADIUS Server.", V),
 ("Cuando hay que autenticar contra una base de datos Windows, pero no contra una base que no sea Windows.", F)],
 "Son verdaderas tres: el servicio a terceros, los usuarios que no están en Active Directory y el balance de carga entre múltiples servidores, casos textuales de p11. Es falsa la de los usuarios que están en AD y se autentican localmente, porque ese es el caso de la política predeterminada, que usa NPS como servidor RADIUS local y no necesita proxy (p13). Es falsa la que excluye la base no Windows: el tercer caso de p11 es justamente una base de datos que no es Windows.")

Q(23, 8, "Cuándo usar proxy", "falsas", "la necesidad de un proxy RADIUS", [
 ("El proxy RADIUS se requiere en tres casos: servicio a terceros, usuarios fuera de AD y balance de carga.", F),
 ("Uno de los casos es otorgar autenticación y autorización con una base de datos que no es Windows.", V),
 ("El proxy se requiere para autenticar usuarios de Active Directory, como así también para cifrar SSTP.", F),
 ("El balance de carga entre múltiples servidores RADIUS es uno de los casos que requieren proxy.", V),
 ("El acceso VPN provisto a terceros para que lo autentiquen servidores RADIUS requiere un proxy.", V)],
 "Son falsas dos. La de los tres casos altera el conteo, porque p11 da cuatro (terceros, fuera de AD, base no Windows y balance de carga): le falta la base no Windows. La de autenticar usuarios de AD y cifrar SSTP es falsa en sus dos mitades: los usuarios de AD se autentican localmente sin proxy, y SSTP se cifra con SSL. Son verdaderas la de la base no Windows, la del balance de carga y la del servicio a terceros.")

Q(24, 8, "Componentes RADIUS", "verdaderas", "los componentes de una solución RADIUS", [
 ("Un servidor VPN puede actuar como cliente RADIUS de un servidor RADIUS centralizado.", V),
 ("El cliente RADIUS es un rol de Windows Server, junto con el servidor y el proxy RADIUS.", F),
 ("Un servidor VPN no puede ser cliente RADIUS, porque él mismo autentica las conexiones.", F),
 ("Los switches de autenticación 802.1x son servidores RADIUS, no clientes RADIUS.", F),
 ("Un servidor dial-up es un servidor de acceso a la red que funciona como cliente RADIUS.", V)],
 "Son verdaderas dos: el servidor VPN y el servidor dial-up como clientes RADIUS, porque p11 los nombra entre los servidores de acceso a la red. Es falsa la del cliente RADIUS como rol de Windows Server, porque p10 dice que los roles son 2, servidor y proxy. Es falsa la del servidor VPN que no puede ser cliente porque autentica él: inventa una restricción, y en el TP7 el router VPN delega la autenticación en el NPS. Es falsa la de los switches 802.1x como servidores, porque son clientes.")

Q(25, 8, "Clientes RADIUS", "falsas", "quiénes son clientes RADIUS", [
 ("Sólo los servidores VPN y dial-up pueden ser clientes RADIUS; los access points inalámbricos no.", F),
 ("Un switch con autenticación 802.1x consulta al servidor RADIUS en calidad de cliente RADIUS.", V),
 ("La cátedra define a los clientes RADIUS como servidores de acceso a la red.", V),
 ("Un servidor VPN que delega la autenticación en el NPS actúa como cliente RADIUS.", V)],
 "Sólo es falsa la que restringe los clientes a VPN y dial-up: inventa un «sólo» que deja afuera a los access points inalámbricos, que p11 nombra primero. Las otras tres son verdaderas. El switch 802.1x figura entre los clientes de p11. La definición de los clientes como servidores de acceso a la red es textual. El servidor VPN que delega en el NPS es justo el caso del TP7, donde el router configurado como VPN Server se da de alta en RADIUS clients con la template «Router».")

Q(26, 9, "Políticas de solicitud de conexión", "verdaderas", "las políticas de solicitud de conexión", [
 ("Son un conjunto de condiciones y configuraciones para designar el servidor RADIUS que realizará la autenticación y la autorización.", V),
 ("Entre sus condiciones están los protocolos, el tipo de servicio, el tipo de túnel y las restricciones de día y hora.", V),
 ("Entre sus condiciones están la autenticación, las estadísticas y la administración de atributos.", F),
 ("Designan el protocolo de tunelización que usará el cliente VPN para conectarse al servidor.", F),
 ("Entre sus configuraciones están la autenticación, las estadísticas, la administración de atributos y configuraciones avanzadas.", V)],
 "Son verdaderas tres: la definición textual de p12, la lista de condiciones (protocolos, tipo de servicio, tipo de túnel, día y hora) y la lista de configuraciones (autenticación, estadísticas, atributos, avanzadas). Es falsa la que pone autenticación, estadísticas y atributos como condiciones, porque mueve de columna las configuraciones. Es falsa la que dice que designan el protocolo de tunelización: designan el servidor RADIUS que autentica y autoriza, y el protocolo se elige por seguridad y sistema operativo del cliente (p5).")

Q(27, 9, "Condiciones vs configuraciones", "falsas", "las condiciones y configuraciones de una política de solicitud de conexión", [
 ("El tipo de túnel es una configuración de la política, como así también las restricciones de día y hora.", F),
 ("Las restricciones de día y hora son una de las condiciones de la política de solicitud de conexión.", V),
 ("La autenticación es una condición de la política, pero no es una de sus configuraciones.", F),
 ("La administración de atributos es una de las configuraciones de la política de solicitud.", V),
 ("El tipo de servicio es una de las condiciones de la política de solicitud de conexión.", V)],
 "Son falsas dos. La del tipo de túnel y las restricciones de día y hora como configuraciones es falsa, porque en p12 las dos son condiciones. La de la autenticación como condición y no configuración invierte las columnas, porque la autenticación es la primera de las configuraciones. Son verdaderas la de las restricciones de día y hora como condición, la de la administración de atributos como configuración y la del tipo de servicio como condición. Las condiciones describen la solicitud y las configuraciones lo que hace el NPS.")

Q(28, 9, "Política predeterminada", "verdaderas", "la política predeterminada y la creación de políticas en NPS", [
 ("La política predeterminada usa NPS como servidor RADIUS y procesa toda la autenticación a nivel local.", V),
 ("La política predeterminada redirige todas las solicitudes a otro autenticador RADIUS centralizado.", F),
 ("Para que NPS redirija a otro autenticador RADIUS se necesita crear una política.", V),
 ("Para que NPS autentique localmente con Active Directory se necesita crear una política nueva.", F),
 ("Para usar un grupo de servidores RADIUS se necesita crear una política.", V)],
 "Son verdaderas tres: la predeterminada con NPS como servidor RADIUS que procesa todo localmente, y la necesidad de crear una política tanto para redirigir como para usar un grupo de servidores, como dice p13. Es falsa la de la predeterminada que redirige, porque invierte lo que hace: procesa localmente. Es falsa la que pide crear una política para la autenticación local con AD, porque ese caso es justamente la solicitud de conexión predeterminada que el NPS ya tiene configurada.")

Q(29, 9, "Configuraciones de requerimiento", "verdaderas", "las configuraciones de requerimiento de conexión de NPS", [
 ("Con NPS como servidor RADIUS local, la autenticación se hace localmente usando Active Directory.", V),
 ("Con NPS como servidor RADIUS local, la autenticación se redirige a otra base de datos.", F),
 ("Cuando NPS redirige, el otro RADIUS autentica con el Active Directory del NPS, sin crear política.", F),
 ("Un grupo de servidores RADIUS es cuando un único servidor maneja todos los requerimientos.", F),
 ("Cuando NPS redirige a otro autenticador RADIUS, éste autentica usando otra base de datos.", V)],
 "Son verdaderas dos: el NPS local que autentica con Active Directory y la redirección a otro autenticador que usa otra base de datos, ambas de p13. Es falsa la del NPS local que redirige a otra base, porque mezcla las dos primeras configuraciones. Es falsa la de la redirección sin crear política y con el AD del NPS, porque p13 dice que hace falta crear una política y que se usa otra base. Es falsa la del grupo con un único servidor, porque el grupo es cuando uno o más servidores RADIUS manejan los requerimientos.")

Q(30, 9, "Políticas de solicitud en NPS", "falsas", "el uso de las políticas de solicitud de conexión en NPS", [
 ("Las tres configuraciones de requerimiento (local, redirección y grupo) vienen configuradas por defecto.", F),
 ("La cátedra presenta tres configuraciones de requerimiento de conexión para NPS.", V),
 ("El NPS ya tiene configurada la solicitud de conexión predeterminada, que autentica en forma local.", V),
 ("Las políticas de solicitud de conexión designan qué método de encriptación usa la VPN.", F),
 ("La política predeterminada procesa localmente sólo una parte de las solicitudes y redirige el resto.", F)],
 "Son falsas tres. La de las tres configuraciones por defecto es falsa, porque sólo la local viene configurada, y redirigir o usar un grupo requiere crear una política. La del método de encriptación es falsa, porque las políticas designan el servidor RADIUS que autentica y autoriza, y la encriptación depende del tipo de conexión (p6). La de procesar sólo una parte es falsa, porque p13 dice que la predeterminada procesa toda la autenticación a nivel local. Son verdaderas la de las tres configuraciones y la de la predeterminada ya configurada.")

Q(31, 10, "Procesamiento de requerimiento", "verdaderas", "la configuración del procesamiento de requerimiento de conexión", [
 ("En la autenticación local se usa la base de datos de cuentas local o Active Directory.", V),
 ("En la autenticación local, las políticas de requerimiento de conexión existen en el servidor.", V),
 ("En la autenticación local, las políticas se guardan en un almacén central del RADIUS.", F),
 ("En la autenticación RADIUS hay un almacén central con todas las políticas de req. de conexión.", V),
 ("Los grupos de servidores RADIUS se usan cuando un único RADIUS server maneja los requerimientos.", F)],
 "Son verdaderas tres. La autenticación local con base local o AD y las políticas que existen en el servidor salen de la primera fila de p14. El almacén central con todas las políticas es de la autenticación RADIUS. Es falsa la del almacén central en la autenticación local, porque cambia el lugar donde están las políticas: el almacén central es de la autenticación RADIUS. Es falsa la del grupo con un único servidor, porque p14 dice que se usa cuando más de un RADIUS server puede manejar los requerimientos.")

Q(32, 10, "Procesamiento de requerimiento", "falsas", "las configuraciones de procesamiento de requerimiento de conexión", [
 ("En la autenticación local sólo puede usarse Active Directory, nunca la base de cuentas local.", F),
 ("En la autenticación RADIUS el requerimiento se reenvía a un RADIUS server que usa una base de seguridad.", V),
 ("En la autenticación RADIUS, las políticas de requerimiento existen en cada servidor que reenvía.", F),
 ("Los grupos de servidores RADIUS se usan cuando más de un RADIUS server puede manejar los pedidos.", V)],
 "Son falsas dos. La de la autenticación local sólo con Active Directory inventa un absoluto, porque p14 dice «base de datos de cuentas local o Active Directory». La de las políticas en cada servidor que reenvía es falsa, porque en la autenticación RADIUS el RADIUS mantiene un almacén central con todas las políticas. Son verdaderas la del reenvío a un RADIUS server con una base de datos de seguridad y la del grupo para cuando más de un servidor puede atender.")

Q(33, 11, "Red perimetral", "verdaderas", "el diseño de una red perimetral", [
 ("Para elegir qué servicios publicar se auditan los instalados en la red local, las necesidades reales de los usuarios y cómo implementar los imprescindibles.", V),
 ("Para elegir qué servicios publicar, primero se publican todos los servicios de la red local y después se restringen los que sobran.", F),
 ("En el diagrama de la cátedra, el servidor VPN y el servidor Web1 se ubican en la red perimetral.", V),
 ("En el diagrama, el controlador de dominio y el DHCP se ubican en la red perimetral junto al servidor web.", F),
 ("En el diagrama hay un único firewall, ubicado entre Internet y la red perimetral, sin separar la intranet.", F)],
 "Son verdaderas dos: la auditoría en tres pasos (servicios instalados, necesidades reales, cómo implementar los imprescindibles), textual de p15, y la ubicación de VPN y Web1 en la red perimetral según el diagrama. Es falsa la de publicar todo y restringir después, porque invierte el criterio. Es falsa la del DC y el DHCP en la perimetral, porque en el diagrama quedan en la intranet junto con Database, CA y Messaging. Es falsa la del único firewall, porque el diagrama muestra uno entre intranet y perimetral y otro del lado externo.")

Q(34, 12, "Solución de firewall", "falsas", "los diseños de solución de firewall", [
 ("La cátedra presenta tres diseños: Muralla, Muralla Multiadaptador y Muralla Doble.", V),
 ("En la Muralla Doble el servidor web queda detrás del segundo firewall, junto con la LAN.", F),
 ("En la Muralla Doble hay dos firewalls en serie y el servidor web queda entre ambos.", V),
 ("La Muralla Multiadaptador usa dos firewalls en serie, con el servidor web entre ellos.", F),
 ("En la Muralla, un solo firewall separa a Internet del servidor web y de la LAN.", V)],
 "Son falsas dos. La del servidor web detrás del segundo firewall en la Muralla Doble es falsa, porque en el diagrama de p16 el web server queda entre los dos firewalls y la LAN detrás del segundo. La de la Multiadaptador con dos firewalls es falsa, porque le asigna la descripción de la Muralla Doble: la Multiadaptador es un solo firewall con conexiones separadas hacia el web server y la LAN. Son verdaderas los tres diseños, la Muralla Doble con el web entre ambos y la Muralla simple con un solo firewall.")

Q(35, 13, "Opciones de extranet", "verdaderas", "las opciones de extranet", [
 ("La VPN, como opción de extranet, es una comunicación encriptada sobre internet.", V),
 ("El servidor web seguro brinda acceso autenticado a un servidor web.", V),
 ("RPC sobre HTTP brinda acceso remoto seguro para una aplicación a través de un gateway.", F),
 ("La implementación de autenticación segura usa Active Directory para aplicaciones web.", V),
 ("El Gateway RDP es una comunicación remota encapsulada en HTTP para aplicaciones.", F)],
 "Son verdaderas tres: la VPN como comunicación encriptada sobre internet, el servidor web seguro como acceso autenticado a un servidor web y la autenticación segura con Active Directory para aplicaciones web, todas textuales de p17. Es falsa la de RPC sobre HTTP como acceso seguro a una aplicación, porque esa es la descripción del Gateway RDP. Es falsa la del Gateway RDP encapsulado en HTTP, porque esa es la descripción de RPC sobre HTTP. Las dos falsas intercambian las filas.")

Q(36, 14, "Componentes de DirectAccess", "verdaderas", "los componentes de DirectAccess", [
 ("El DirectAccess Server se comunica con los clientes externos mediante IPv6/IPSEC.", V),
 ("El DirectAccess Server se comunica con los clientes externos por PPTP con encriptación MPPE.", F),
 ("En la red interna del diagrama están el DC AD DS con DNS, el NLS y el servidor PKI.", V),
 ("NRPT / CONSEC se ubica en el DirectAccess Server y no en los clientes externos.", F),
 ("DirectAccess es el quinto protocolo de tunelización VPN que soporta Windows Server 2012.", F)],
 "Son verdaderas dos: el enlace IPv6/IPSEC entre el DirectAccess Server y los clientes externos, y la presencia del DC AD DS con DNS, el NLS y el servidor PKI en la red interna, según el diagrama de p18. Es falsa la de PPTP con MPPE, porque ese es el túnel VPN de p5 y p7, no el de DirectAccess. Es falsa la de NRPT / CONSEC en el servidor, porque en el diagrama está dibujado en el cliente externo. Es falsa la de DirectAccess como quinto protocolo: Windows Server 2012 soporta cuatro, y DirectAccess es un método de acceso remoto (p4).")

Q(37, 14, "DirectAccess como método", "falsas", "DirectAccess como método de acceso remoto", [
 ("Permite una conexión confiable entre la red interna y una computadora remota.", V),
 ("No requiere cambios en la infraestructura, porque usa las reglas de firewall existentes.", F),
 ("Requiere considerables cambios en la infraestructura de la red de la organización.", V),
 ("Da menos privacidad que dial-up, como así también exige que las aplicaciones usen HTTPS.", F),
 ("Uno de sus pasos de diseño es dimensionar el servidor para la infraestructura de red.", V)],
 "Son falsas dos. La de no requerir cambios porque usa las reglas existentes es falsa, porque le pega a DirectAccess el beneficio de la tunelización por HTTPS y niega su consideración, que según p4 es requerir cambios considerables. La de menos privacidad que dial-up y aplicaciones HTTPS junta la consideración de la VPN y la de HTTPS. Son verdaderas la conexión confiable, los cambios considerables en la infraestructura y el dimensionamiento del servidor, que es el tercer paso de diseño de p19.")

Q(38, 14, "Diseño de DirectAccess", "verdaderas", "los pasos para diseñar DirectAccess (no los de configuración)", [
 ("Definir el alcance del proyecto.", V),
 ("Determinar los requerimientos de red.", V),
 ("Dimensionar el servidor DirectAccess para la infraestructura de red.", V),
 ("Diseñar los servidores web y la infraestructura PKI.", V),
 ("Instalar y configurar un controlador de dominio y DNS.", F)],
 "Son verdaderas cuatro, que son los cuatro pasos de diseño de p19: definir el alcance, determinar los requerimientos de red, dimensionar el servidor DirectAccess y diseñar los servidores web y la PKI. Es falsa la de instalar y configurar el controlador de dominio y el DNS. Es un paso real, pero del otro listado: es el primero de los pasos de configuración de p21 (DC y DNS, PKI, servidor, clientes). Es el mecanismo de cambio de ámbito: la afirmación existe, pero en la lista equivocada.")

Q(39, 15, "Infraestructura de DirectAccess", "verdaderas", "la infraestructura de DirectAccess", [
 ("Incluye directivas de grupo (GPO) para configurar DirectAccess.", V),
 ("Incluye tecnología de transición IPv6 permitida a través del firewall.", V),
 ("Incluye un DNS configurado sobre Windows Server 2012 o 2008 R2.", V),
 ("Requiere que ICMPv4 e ICMPv6 request estén bloqueados en el firewall.", F),
 ("Incluye Active Directory y, opcionalmente, infraestructura PKI.", V)],
 "Son verdaderas cuatro: las GPO para configurar DirectAccess, la tecnología de transición IPv6 permitida en el firewall, el DNS sobre Windows Server 2012 o 2008 R2, y Active Directory con PKI opcional, todo de p20. Sólo es falsa la de ICMP bloqueado, porque invierte la polaridad: p20 pide que la tecnología de transición IPv6, ICMPv4 e ICMPv6 request sean permitidos a través del firewall. Bloquearlos impediría la conectividad que DirectAccess necesita.")

Q(40, 15, "Configuración de DirectAccess", "falsas", "los pasos para configurar un servidor DirectAccess", [
 ("El primer paso es configurar el servidor DirectAccess y después el controlador de dominio.", F),
 ("El primer paso es instalar y configurar un controlador de dominio y un servidor DNS.", V),
 ("La infraestructura de PKI se configura antes que el servidor DirectAccess.", V),
 ("Al final se prueba el acceso desde internet, pero no desde la intranet.", F),
 ("El último paso es configurar los clientes DirectAccess y probar el acceso.", V)],
 "Son falsas dos. La que empieza por el servidor DirectAccess invierte el orden de p21, que es DC y DNS, después PKI, después el servidor y al final los clientes. La de probar sólo desde internet es falsa, porque p21 pide probar el acceso desde internet y desde intranet: la cláusula «pero no» la invalida. Son verdaderas el DC con DNS como primer paso, la PKI antes del servidor y los clientes con la prueba como último paso.")
