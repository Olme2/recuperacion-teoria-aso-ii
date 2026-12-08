# -*- coding: utf-8 -*-
# Ejecutado desde gen_m5.py (define q()). V = verdadera, F = falsa.
V, F = True, False

# ======================= RAID (8)
q("m5-s3", "RAID", "verdaderas", "el RAID en Windows Server", [
 ("RAID combina múltiples discos en una única unidad lógica para proveer tolerancia a fallas y performance.", V),
 ("RAID provee tolerancia a fallas a través de la tecnología de espejado de disco y de la información de paridad.", V),
 ("RAID puede mejorar la performance dividiendo las operaciones de I/O en múltiples discos en forma simultánea.", V),
 ("RAID mejora la tolerancia a fallas de los servidores, por lo que puede reemplazar a los sistemas de backup.", F),
 ("RAID combina múltiples discos en varias unidades lógicas independientes, una por cada disco físico del arreglo.", F),
], "Las tres primeras son textuales de M5 p15: RAID combina discos en UNA unidad lógica, da tolerancia a fallas por espejado y paridad, y mejora la performance repartiendo el I/O en paralelo. La que dice que puede reemplazar al backup invierte la última viñeta de p15 (\"RAID no debería reemplazar los sistemas de backup\"). La de \"varias unidades lógicas, una por disco\" contradice la definición: el resultado es una única unidad lógica.")

q("m5-s3", "Niveles de RAID", "verdaderas", "los niveles de RAID según la tabla de la cátedra", [
 ("RAID 1 requiere como mínimo 2 discos y aprovecha el 50 % de la capacidad total.", V),
 ("RAID 5 requiere como mínimo 3 discos y tolera la falla de un solo disco.", V),
 ("RAID 5 requiere como mínimo 2 discos y aprovecha el 50 % de la capacidad total del arreglo.", F),
 ("RAID 6 requiere como mínimo 3 discos y tolera la falla de dos discos a la vez.", F),
 ("RAID 0 requiere como mínimo 2 discos y no ofrece ninguna protección de datos.", V),
], "Según la tabla de M5 p16: RAID 0 pide 2 discos y figura como \"No Protection\"; RAID 1 pide 2 y usa el 50 %; RAID 5 pide 3 y protege ante \"Single-drive failure\". La afirmación de RAID 5 con 2 discos y 50 % mezcla los datos de RAID 1 (RAID 5 usa entre 67 % y 94 %). La de RAID 6 acierta en que tolera dos discos, pero su mínimo es 4, no 3.")

q("m5-s3", "RAID 1 y RAID 5", "falsas", "RAID 1 y RAID 5", [
 ("RAID 1 tiene performance de lectura alta y de escritura media.", V),
 ("RAID 5 tiene performance de escritura baja, también en modo degradado.", V),
 ("RAID 1 tolera la falla de un disco, pero aprovecha sólo el 50 % de la capacidad.", V),
 ("RAID 5 aprovecha entre el 67 % y el 94 % de la capacidad, como así también tolera la falla de dos discos.", F),
 ("RAID 1 aprovecha entre el 67 % y el 94 % de la capacidad y su uso típico es el archiving.", F),
], "Se piden las falsas. La de RAID 5 empieza bien (67–94 %, M5 p16), pero el \"como así también\" agrega que tolera dos discos, y RAID 5 tolera uno solo (dos es RAID 6). La de RAID 1 con 67–94 % y archiving le pega los datos de RAID 5: RAID 1 usa el 50 % y se usa para el SO y bases transaccionales. Las otras tres son verdaderas según la tabla: RAID 1 lee alto y escribe medio, RAID 5 escribe bajo también degradado, y RAID 1 tolera un disco con 50 % útil.")

q("m5-s3", "Aplicaciones típicas de RAID", "verdaderas", "las aplicaciones típicas de cada nivel de RAID", [
 ("RAID 1 se usa típicamente para el sistema operativo y para bases de datos transaccionales.", V),
 ("RAID 5 se usa típicamente para data warehousing, web serving y archiving.", V),
 ("RAID 0 se usa para datos muy transitorios, data logging y real-time rendering.", V),
 ("RAID 10 se usa típicamente para data archive y backup to disk, por su baja escritura.", F),
 ("RAID 0 se usa típicamente para el sistema operativo, porque no necesita paridad.", F),
], "La fila \"Typical Applications\" de M5 p16 da: RAID 0, workstations de alta gama, data logging, real-time rendering y datos muy transitorios; RAID 1, sistema operativo y bases transaccionales; RAID 5, data warehousing, web serving y archiving. RAID 10 figura para fast databases y application servers, con escritura media; data archive y backup to disk son de RAID 6 y RAID 60. Poner el SO en RAID 0 es justo lo contrario: no tiene protección, y el SO es el uso de RAID 1.")

q("m5-s3", "Tolerancia a fallas", "falsas", "la tolerancia a fallas de los niveles de RAID", [
 ("RAID 6 tolera la falla de dos discos y necesita como mínimo 4 discos.", V),
 ("RAID 10 tolera hasta un disco con falla en cada sub-array del arreglo.", V),
 ("RAID 60 tolera hasta dos discos con falla en cada sub-array y necesita 8 discos.", V),
 ("RAID 5 tolera la falla de dos discos, igual que RAID 6, pero con menos discos.", F),
 ("RAID 0 tolera la falla de un disco siempre que el arreglo tenga más de 2 discos.", F),
], "Se piden las falsas. RAID 5 tolera la falla de UN disco (\"Single-drive failure\" en M5 p16); dos discos es RAID 6. RAID 0 figura como \"No Protection\" sin importar cuántos discos tenga: la condición \"más de 2 discos\" es inventada. Las otras tres salen textuales de la tabla: RAID 6, dos discos con mínimo 4; RAID 10, uno por sub-array; RAID 60, dos por sub-array con mínimo 8.")

q("m5-s3", "Capacidad útil", "verdaderas", "la capacidad útil de los niveles de RAID", [
 ("RAID 0 aprovecha el 100 % de la capacidad de los discos del arreglo.", V),
 ("RAID 10 aprovecha el 50 % de la capacidad, igual que RAID 1.", V),
 ("RAID 6 aprovecha el 100 % de la capacidad porque la paridad no ocupa espacio.", F),
 ("RAID 1E aprovecha entre el 67 % y el 94 %, porque usa un disco más que RAID 1.", F),
], "Fila \"Capacity Utilization\" de M5 p16: RAID 0 100 %, RAID 1, 1E y 10 50 %, RAID 5 y 50 67–94 %, RAID 5EE, 6 y 60 50–88 %. Por eso son verdaderas la de RAID 0 al 100 % y la de RAID 10 igual a RAID 1. RAID 6 no llega al 100 %: la paridad ocupa espacio y queda en 50–88 %. RAID 1E necesita un disco más (3), pero sigue en 50 %, no en el rango de RAID 5.")

q("m5-s3", "RAID degradado", "verdaderas", "el comportamiento de RAID en modo degradado (con un disco fallado)", [
 ("En RAID 1 degradado la lectura baja a media y la escritura se mantiene alta.", V),
 ("En RAID 5 degradado tanto la lectura como la escritura pasan a ser bajas.", V),
 ("En RAID 10 degradado la lectura y la escritura se mantienen altas.", V),
 ("En RAID 0 degradado la lectura es baja, pero los datos siguen accesibles.", F),
 ("En RAID 5 degradado la lectura se mantiene alta, igual que cuando funciona en modo normal.", F),
], "Filas \"(degraded)\" de M5 p16: RAID 1 lectura Medium y escritura High; RAID 5 Low y Low; RAID 10 High y High. RAID 0 figura N/A en las dos, porque al no tener protección, si falla un disco se pierde el arreglo: no hay modo degradado ni datos accesibles. RAID 5 lee alto en modo normal, pero degradado baja a Low, porque tiene que reconstruir con la paridad.")

q("m5-s3", "RAID", "falsas", "RAID", [
 ("RAID puede ser configurado usando diferentes niveles.", V),
 ("RAID no debería reemplazar los sistemas de backup en los servidores.", V),
 ("RAID provee tolerancia a fallas sólo mediante espejado, sin usar paridad.", F),
 ("RAID mejora la performance concentrando todo el I/O en un único disco.", F),
 ("RAID 5EE necesita como mínimo 3 discos, igual que RAID 5.", F),
], "Se piden las falsas. M5 p15 dice que RAID da tolerancia a fallas por espejado E información de paridad: el \"sólo\" inventa una restricción. También dice que mejora la performance DIVIDIENDO el I/O en múltiples discos a la vez, no concentrándolo en uno. RAID 5EE necesita 4 discos según p16, no 3 como RAID 5. Que se configura en distintos niveles y que no debe reemplazar al backup son textuales de p15.")

# ======================= DAS / NAS / SAN (7)
q("m5-s2", "DAS", "verdaderas", "el DAS (Direct Attached Storage)", [
 ("Son discos que se conectan directamente al servidor.", V),
 ("Es una solución fácil de configurar y económica.", V),
 ("Es un sistema aislado, ya que se conecta a un único servidor.", V),
 ("Es un sistema de almacenamiento lento.", V),
 ("Son discos conectados al switch Ethernet y accedidos como recurso compartido.", F),
], "Cuatro de las afirmaciones son textuales de M5 p9: la definición (discos conectados directamente al servidor), las dos ventajas (fácil de configurar y económico) y las dos desventajas (aislado porque se conecta a un único servidor, y lento). La que habla de discos conectados al switch Ethernet y accedidos como recurso compartido es la definición del NAS (p11): es un concepto vecino, no el DAS.")

q("m5-s2", "NAS", "verdaderas", "el NAS (Network Attached Storage)", [
 ("Es un dispositivo conectado directamente a la red Ethernet y accedido lógicamente como recurso compartido.", V),
 ("Tiene como ventajas el bajo costo y la facilidad de configuración.", V),
 ("Ofrece una alternativa de almacenamiento centralizado a un precio accesible.", V),
 ("Tiene baja performance de acceso, pero en cambio es fácilmente escalable.", F),
 ("Se implementa con Fibra o iSCSI y ofrece muy alta disponibilidad y performance.", F),
], "Definición, ventajas (bajo costo, fácil de configurar) y la frase de \"almacenamiento centralizado a un precio accesible\" son de M5 p11. La de \"baja performance, pero fácilmente escalable\" acierta en la primera mitad y falla en la segunda: entre las desventajas del NAS está \"No es escalable\". \"Fácilmente expandible\" es una ventaja de la SAN. Fibra o iSCSI con muy alta disponibilidad es la descripción de la SAN (p13).")

q("m5-s2", "SAN", "verdaderas", "la SAN (Storage Area Network)", [
 ("Ofrece una muy alta disponibilidad, flexibilidad y performance.", V),
 ("El sistema de almacenamiento puede ser implementado utilizando Fibra o iSCSI.", V),
 ("Tiene como desventajas dispositivos de mayor costo y administración más costosa.", V),
 ("Tiene tiempos de acceso rápido, pero no es fácilmente expandible.", F),
 ("Es fácil de configurar y económica, aunque queda aislada del resto.", F),
], "Según M5 p13, la SAN ofrece muy alta disponibilidad, flexibilidad y performance, se implementa con Fibra o iSCSI, y sus desventajas son el mayor costo de los dispositivos y una administración más costosa. Entre sus ventajas figura \"Fácilmente expandible\", así que la cláusula \"pero no es fácilmente expandible\" la vuelve falsa. \"Fácil de configurar, económica y aislada\" son atributos del DAS (p9).")

q("m5-s2", "DAS, NAS y SAN", "falsas", "DAS, NAS y SAN", [
 ("El DAS es un sistema de almacenamiento lento.", V),
 ("La SAN tiene un alto nivel de redundancia y almacenamiento centralizado.", V),
 ("El NAS es accedido a nivel de archivo, mediante CIFS o NFS.", V),
 ("El DAS es económico y, como se conecta a varios servidores, no queda aislado.", F),
 ("El NAS ofrece tiempos de acceso rápido y alta redundancia a bajo costo.", F),
], "Se piden las falsas. El DAS es económico, pero la diapositiva (M5 p9) dice que es aislado porque se conecta a UN único servidor: la segunda mitad es falsa. La del NAS le pega ventajas de la SAN (acceso rápido, alta redundancia) al bajo costo del NAS, que en realidad tiene baja performance de acceso (p11). Son verdaderas: el DAS lento (p9), la SAN redundante y centralizada (p13), y el NAS con File-level access CIFS/NFS (diagrama de p11).")

q("m5-s2", "Esquemas de conexión", "verdaderas", "los esquemas de conexión de DAS, NAS y SAN de la cátedra", [
 ("En el esquema de DAS, los cajones con discos cuelgan directamente de cada servidor.", V),
 ("En el esquema de NAS, el NAS Storage Server se enchufa al mismo Ethernet Switch que los clientes.", V),
 ("En el esquema de SAN, los servidores llegan al almacenamiento Fiber Channel por un FC Switch.", V),
 ("En el esquema de SAN, el almacenamiento iSCSI cuelga directamente de un único servidor.", F),
 ("En el esquema de DAS, los cajones con discos están conectados al Ethernet Switch de la LAN.", F),
], "En el diagrama de M5 p10 cada servidor tiene su cajón de discos debajo, conectado a él y no al switch: por eso el DAS es aislado. En el de p12 el NAS Storage Server está conectado al Ethernet Switch, junto a clientes y servidores. En el de p14 los servidores llegan al Almacenamiento Fiber Channel por un FC Switch, y el Almacenamiento iSCSI está conectado a la red Ethernet, no colgado de un único servidor como un DAS.")

q("m5-s2", "Desventajas", "verdaderas", "las desventajas de cada tecnología de almacenamiento", [
 ("La SAN tiene como desventaja una administración más costosa.", V),
 ("El NAS tiene como desventaja que no es escalable.", V),
 ("El DAS tiene como desventaja una administración más costosa.", F),
 ("La SAN tiene como desventaja que es un sistema aislado y lento.", F),
 ("El NAS tiene como desventaja que sus dispositivos son de mayor costo.", F),
], "Desventajas en la cátedra: DAS, aislado (un único servidor) y lento (M5 p9); NAS, baja performance de acceso y no escalable (p11); SAN, dispositivos de mayor costo y administración más costosa (p13). Por eso son verdaderas la administración costosa de la SAN y la falta de escalabilidad del NAS. Las otras cruzan desventajas: la administración costosa no es del DAS; aislado y lento es del DAS, no de la SAN; y el mayor costo es de la SAN, porque el NAS tiene bajo costo.")

q("m5-s2", "Ventajas", "falsas", "las ventajas de cada tecnología de almacenamiento", [
 ("La SAN es fácilmente expandible.", V),
 ("El NAS es fácil de configurar.", V),
 ("El DAS es una solución económica.", V),
 ("El DAS ofrece almacenamiento centralizado a todos los servidores.", F),
 ("La SAN es una solución económica y fácil de configurar.", F),
], "Se piden las falsas. El DAS no centraliza nada: se conecta a un único servidor y por eso es un sistema aislado (M5 p9). Almacenamiento centralizado es ventaja de la SAN (p13), y el NAS es una alternativa centralizada barata (p11). La SAN no es económica: sus desventajas son el mayor costo de dispositivos y de administración. Económico y fácil de configurar son las ventajas del DAS. Las otras tres son textuales.")

# ======================= ESPACIOS DE ALMACENAMIENTO (6)
q("m5-s9", "Espacios de almacenamiento", "verdaderas", "los Espacios de Almacenamiento", [
 ("Se usan para agregar cualquier tipo y tamaño de disco físico a un pool de almacenamiento.", V),
 ("A partir de los pools definidos se crean discos virtuales de alta disponibilidad.", V),
 ("Los drives virtuales deben ser considerados como un drive en el administrador de discos.", V),
 ("Los drives virtuales son considerados virtual hard disks (VHD) en el administrador de discos de Windows.", F),
 ("Sólo admiten en un mismo pool discos físicos del mismo tipo, tamaño y bus.", F),
], "M5 p25: los espacios de almacenamiento agregan \"cualquier tipo y tamaño de disco físico\" al pool y a partir de él crean discos virtuales de alta disponibilidad. La misma diapositiva aclara que \"los drives virtuales no son considerados virtual hard disk (VHDs)\" y que deben considerarse un drive en el administrador de discos. La restricción \"sólo del mismo tipo y bus\" es inventada: en p26 el pool mezcla discos SATA, USB y File Backed Virtual, y en p29 mezcla SSD con HDD.")

q("m5-s9", "Requisitos del disco virtual", "verdaderas", "lo necesario para crear un disco virtual en Espacios de Almacenamiento", [
 ("Uno o más discos físicos.", V),
 ("Un pool de discos que incluya los discos físicos.", V),
 ("Virtual drives creados con los discos del pool de almacenamiento.", V),
 ("Drives de discos que están basados en los virtual drives.", V),
 ("Un archivo VHD por cada disco físico que forma parte del pool.", F),
], "M5 p25 lista los cuatro requisitos tal cual: uno o más discos físicos, un pool que los incluya, virtual drives creados con los discos del pool, y drives de discos basados en esos virtual drives. Arman la pila Physical Disks, Storage Pool, Virtual Disk y Disk Drive. El VHD no participa: la diapositiva aclara que los drives virtuales NO son VHD. El VHD/VHDX es el disco de una máquina virtual de Hyper-V (M8).")

q("m5-s9", "Asistentes", "falsas", "la creación de pools y discos virtuales en Espacios de Almacenamiento", [
 ("Al crear el pool se puede asignar un disco como hot spare para reemplazar discos con falla.", V),
 ("En el asistente del disco virtual se elige el Storage Layout, por ejemplo Mirror o Parity.", V),
 ("En el asistente del disco virtual se elige el tipo de provisioning, por ejemplo Fixed.", V),
 ("Un pool puede combinar discos SATA y USB, pero no discos SSD junto con discos HDD.", F),
 ("Cada pool admite un único disco virtual, y cada disco virtual admite un único volumen.", F),
], "Se piden las falsas. En el esquema de M5 p29 Pool1 combina tres SSD con varios HDD, así que la cláusula \"pero no SSD con HDD\" es falsa. En el mismo esquema Pool1 tiene dos discos virtuales (VDisk1 y VDisk2) y VDisk3 tiene dos volúmenes (T: y C:\\Share\\Folder2): las dos restricciones son inventadas. Son verdaderas: el hot spare del New Storage Pool Wizard (p26), y el Storage Layout y el Provisioning del New Virtual Disk Wizard (p27, Parity y Fixed; p28, Mirror).")

q("m5-s9", "Administración avanzada", "verdaderas", "la administración de los Espacios de Almacenamiento", [
 ("La administración básica se puede hacer desde el administrador de discos.", V),
 ("Una administración avanzada requiere el uso de comandos de Windows PowerShell.", V),
 ("Según la cátedra, el cmdlet Get-StoragePool lista los pools de almacenamiento.", V),
 ("Según la cátedra, Repair-VirtualDisk lista los discos físicos con fallas.", F),
 ("Según la cátedra, Get-VirtualDisk | Get-PhysicalDisk repara los discos virtuales del pool.", F),
], "M5 p30: la administración básica se hace desde el administrador de discos y la avanzada requiere PowerShell. En la tabla, Get-StoragePool lista los pools; Repair-VirtualDisk REPARA discos virtuales; los discos con fallas se listan con Get-PhysicalDisk filtrado por HealthStatus distinto de Healthy; y Get-VirtualDisk | Get-PhysicalDisk lista los discos físicos que usa un virtual disk. Los dos distractores intercambian las descripciones de cmdlets reales.")

q("m5-s9", "Esquema de pools", "verdaderas", "el esquema de Espacios de Almacenamiento de un servidor con dos pools", [
 ("Un pool puede crecer agregando discos, y ese espacio puede llegar al disco virtual y al volumen.", V),
 ("Un mismo disco virtual puede contener más de un volumen.", V),
 ("Todo el espacio de un pool debe quedar asignado a discos virtuales; no puede sobrar.", F),
 ("Un volumen sólo puede identificarse con una letra de unidad, como S: o T:.", F),
 ("Cada disco virtual del pool debe tener el mismo tamaño que los demás.", F),
], "En M5 p29, a Pool1 se le agregan dos HDD (\"Added space\") y el espacio sube a VDisk2 y al volumen S:. VDisk3 tiene dos volúmenes, T: y C:\\Share\\Folder2. Pool2 muestra \"Unused space in Pool2\", así que puede sobrar espacio. Hay volúmenes montados en carpetas (C:\\Share\\Folder1), no sólo con letra. VDisk1 y VDisk2 tienen tamaños distintos en el dibujo, así que la regla de \"mismo tamaño\" es inventada.")

q("m5-s9", "Pila de componentes", "falsas", "la pila de componentes de los Espacios de Almacenamiento", [
 ("De abajo hacia arriba: Physical Disks, Storage Pool, Virtual Disk y Disk Drive.", V),
 ("El disco virtual se crea dentro del storage pool.", V),
 ("Sobre el disco virtual se crea el volumen con la acción New Volume.", V),
 ("El storage pool se crea dentro de un disco virtual, armado sobre un volumen.", F),
], "Se pide la falsa. La pila de M5 p25 va de Physical Disks a Storage Pool, Virtual Disk y Disk Drive. En p27 el asistente rotula \"Virtual disk created inside the storage pool\", y en p28 el menú contextual del disco virtual ofrece New Volume. La afirmación que pone el pool dentro de un disco virtual, y éste sobre un volumen, invierte el orden de las capas.")

# ======================= DISCOS Y VOLÚMENES (5)
q("m5-s5", "Discos básicos y dinámicos", "falsas", "los discos básicos y dinámicos", [
 ("Los discos básicos representan el almacenamiento por defecto de Windows.", V),
 ("Los discos dinámicos pueden ser modificados sin reinicializar Windows.", V),
 ("Los discos básicos pueden configurar distintos tipos de volúmenes y son el almacenamiento por defecto.", F),
 ("Los discos dinámicos proveen diferentes opciones para la configuración de volúmenes.", V),
 ("Los discos dinámicos son el almacenamiento por defecto de Windows, igual que los básicos.", F),
], "Se piden las falsas. Es el distractor del MOD MC6e: \"pueden configurar distintos tipos de volúmenes\" es un atributo de los DINÁMICOS (M5 p18), pegado a una verdad de los básicos (el almacenamiento por defecto). Como una mitad es falsa, toda la afirmación es falsa. Los dinámicos no son el almacenamiento por defecto: lo son sólo los básicos. Las otras tres salen textuales de p18.")

q("m5-s5", "Volumen de sistema y de booteo", "verdaderas", "los volúmenes de sistema y de booteo", [
 ("El volumen de sistema almacena los archivos requeridos para cargar el sistema operativo.", V),
 ("El volumen de booteo almacena los demás archivos de Windows (%systemroot%/system32).", V),
 ("El volumen de sistema almacena %systemroot%/system32, y el de booteo, los archivos de carga del SO.", F),
 ("El volumen de booteo almacena sólo los archivos requeridos para cargar el SO.", F),
], "M5 p18: el volumen de SISTEMA guarda los archivos requeridos para cargar el sistema operativo, y el de BOOTEO guarda los demás archivos de Windows (%systemroot%/system32). Los nombres son contraintuitivos, y la cátedra puede intercambiarlos. Eso hacen los dos distractores: uno invierte las dos definiciones y el otro le asigna al de booteo la función del de sistema.")

q("m5-s4", "MBR y GPT", "verdaderas", "los formatos de tabla de partición", [
 ("MBR nació a principios de los años 80 y soporta hasta 4 particiones primarias por drive.", V),
 ("GPT es el sucesor de MBR y soporta hasta 128 particiones primarias por drive.", V),
 ("Con MBR se puede particionar un disco de hasta 2 TB.", V),
 ("Con GPT se puede particionar un disco de hasta 2 TB, el mismo límite que MBR.", F),
 ("MBR soporta hasta 128 particiones primarias, pero sólo en discos de hasta 18 EB.", F),
], "M5 p17: MBR es el formato estándar nacido a principios de los 80, con hasta 4 particiones primarias por drive y discos de hasta 2 TB. GPT es su sucesor, con hasta 128 particiones primarias y discos de hasta 18 EB. El distractor de GPT le pone el límite de 2 TB de MBR. El de MBR le asigna los dos valores de GPT (128 particiones y 18 EB).")

q("m5-s8", "Extender y encoger", "verdaderas", "extender y encoger volúmenes", [
 ("Los volúmenes NTFS se pueden extender y también encoger.", V),
 ("Los volúmenes ReFS sólo pueden ser extendidos.", V),
 ("Los volúmenes FAT, FAT32 y exFAT se pueden extender, pero no encoger.", F),
 ("Si existen clusters con fallas no se podrá encoger la partición.", V),
 ("Se puede encoger una partición por debajo del tamaño del archivo de paginación.", F),
], "M5 p24: NTFS se extiende y se encoge; ReFS sólo se extiende; FAT/FAT32/exFAT \"no pueden ser cambiados de tamaño\", ni para arriba ni para abajo, así que el \"se pueden extender\" es falso; con clusters con fallas no se puede encoger. Una partición se encoge sólo HASTA el tamaño de los archivos inamovibles, como el archivo de paginación, no por debajo.")

q("m5-s7", "Puntos de montaje y enlaces", "verdaderas", "los puntos de montaje y los enlaces", [
 ("Permiten montar volúmenes o discos como carpetas en lugar de usar letras de drive.", V),
 ("Se usan cuando no hay letras de drive disponibles para crear nuevos volúmenes.", V),
 ("Permiten adicionar espacio en disco sin cambiar la estructura de carpetas.", V),
 ("Un archivo enlazado (link file) contiene una referencia a otro archivo o directorio.", V),
 ("Un punto de montaje sólo puede apuntar a un volumen que ya tiene letra asignada.", F),
], "Las tres primeras son los usos de los puntos de montaje según M5 p23, y la cuarta es la definición textual de archivo enlazado, que puede ser enlace a archivo simbólico o a directorio simbólico. La restricción de que el volumen ya tenga letra es inventada y contradice el propósito: el punto de montaje se usa justamente EN LUGAR de una letra, o cuando no quedan letras disponibles.")

# ======================= PERMISOS (7)
q("m5-s10", "Permisos NTFS", "verdaderas", "los permisos NTFS", [
 ("Controlan el acceso a archivos y carpetas en volúmenes formateados con NTFS.", V),
 ("Son configurados en los archivos y en las carpetas.", V),
 ("Pueden configurarse como permitir o denegar, y se heredan de las carpetas padres.", V),
 ("Se configuran sobre las carpetas, pero no sobre los archivos individuales.", F),
 ("Sólo admiten permitir; la denegación se hace con permisos de compartida.", F),
], "M5 p31: los permisos NTFS controlan el acceso a archivos y carpetas en volúmenes NTFS, se configuran en archivos Y carpetas, pueden ser permitir o denegar, y se heredan de las carpetas padres. La cláusula \"pero no sobre los archivos\" es la misma trampa de P25-T2 MC8b. La de \"sólo admiten permitir\" inventa una restricción: NTFS tiene Allow y Deny (capturas de p34 y p35).")

q("m5-s10", "Precedencia", "verdaderas", "la precedencia de los permisos NTFS en caso de conflicto", [
 ("Un denegar explícito tiene precedencia sobre un permitir explícito.", V),
 ("Un permitir explícito tiene precedencia sobre un denegar heredado.", V),
 ("Un denegar heredado tiene precedencia sobre un permitir explícito del objeto.", F),
 ("Un permitir heredado tiene precedencia sobre un denegar heredado.", F),
 ("Un denegar heredado tiene precedencia sobre un permitir heredado.", V),
], "El orden de M5 p31 es: 1) denegar explícito, 2) permitir explícito, 3) denegar heredado, 4) permitir heredado. Lo explícito gana sobre lo heredado, y dentro de cada nivel el denegar gana. Por eso un permitir explícito (2) le gana a un denegar heredado (3): la afirmación contraria es falsa, aunque suene a \"denegar siempre gana\". Un permitir heredado (4) no le gana a un denegar heredado (3).")

q("m5-s11", "Carpetas compartidas", "falsas", "las carpetas compartidas", [
 ("Son carpetas a las cuales se les permite ser accedidas desde la red.", V),
 ("Se accede a ellas escribiendo el camino UNC \\\\nombre_servidor\\nombrecompartido.", V),
 ("Las carpetas pueden ser compartidas, como así también los archivos individuales.", F),
 ("Agregando $ al final del nombre del servidor, el recurso queda oculto.", F),
 ("Sus permisos son Full Control, Change y Read, cada uno con Allow o Deny.", V),
], "Se piden las falsas. M5 p32 dice \"las carpetas pueden ser compartidas, no así los archivos\": el \"como así también\" la invierte. El $ que oculta el recurso va al final del NOMBRE COMPARTIDO (\\\\nombre_servidor\\nombrecompartido$), no del servidor. Son verdaderas la definición, el camino UNC (p32) y los tres permisos de compartida con Allow/Deny de la captura de p33.")

q("m5-s14", "Permisos efectivos", "verdaderas", "los permisos efectivos al acceder a una carpeta compartida desde la red", [
 ("Al combinar permisos de compartida y NTFS, tiene validez el más restrictivo de los dos.", V),
 ("Con Change en la compartida y Read en NTFS, el usuario sólo puede leer.", V),
 ("Con Read en la compartida y Modify en NTFS, el usuario puede modificar.", F),
 ("Si ambos tipos de permiso no están bien configurados, se deniega el acceso.", V),
 ("Al combinar permisos de compartida y NTFS, vale el más permisivo de los dos.", F),
], "M5 p38: al combinar permisos de compartida y NTFS vale el MÁS RESTRICTIVO, y si los dos no están correctamente configurados se deniega el acceso. Con Change más Read, el más restrictivo es Read: sólo lee. Con Read más Modify también manda Read, así que no puede modificar desde la red. La afirmación del \"más permisivo\" invierte la regla.")

q("m5-s14", "Permisos sobre carpetas", "falsas", "la asignación de permisos sobre carpetas y archivos", [
 ("A una cuenta de usuario se le pueden asignar permisos NTFS sobre una carpeta y sobre un archivo.", V),
 ("A una cuenta de usuario se le asignan permisos NTFS sobre una carpeta, pero no de compartida sobre ella.", F),
 ("A un grupo de seguridad global se le pueden asignar permisos NTFS y de carpeta compartida.", V),
 ("A un grupo de distribución global se le pueden asignar permisos NTFS sobre una carpeta.", F),
 ("A una cuenta de usuario se le asignan permisos NTFS sobre una carpeta, pero no sobre un archivo.", F),
], "Se piden las falsas, y son los distractores reales. P25-T1 MC8b: sobre una misma carpeta se le pueden dar al usuario permisos NTFS Y de compartida, así que el \"pero no\" es falso. P25-T2 MC8b: NTFS se configura en archivos y carpetas (M5 p31). MOD MC6c: un grupo de DISTRIBUCIÓN no sirve para asignar permisos, sólo los de seguridad (M3). Son verdaderas la asignación de NTFS a carpeta y archivo, y la del grupo de seguridad global con NTFS y compartida.")

q("m5-s13", "Herencia", "verdaderas", "la herencia de permisos", [
 ("Permite administrar el acceso a los recursos sin asignar explícitamente permisos a cada objeto.", V),
 ("Por defecto los permisos se heredan de padre a hijo en una relación de herencia.", V),
 ("Se puede bloquear a nivel carpeta, pero no a nivel de archivos.", F),
 ("Una vez bloqueada, ya no se pueden propagar permisos nuevos a los hijos.", F),
 ("En Advanced Security Settings, la columna Inherited from indica el origen del permiso heredado.", V),
], "M5 p36: la herencia administra los accesos sin asignar permisos explícitos a cada objeto, y por defecto va de padre a hijo. Se puede bloquear a nivel carpeta Y a nivel archivo, y se bloquea en una carpeta justamente \"para propagar los nuevos permisos a los objetos hijos\": los dos distractores contradicen eso. En la captura de p37, la columna Inherited from muestra C:\\Users\\Administrator\\ para los heredados y None para el permiso explícito de AJones.")

q("m5-s12", "Estándar y primitivos", "verdaderas", "los permisos NTFS estándar y primitivos", [
 ("Los estándar son Full control, Modify, Read & execute, List folder contents, Read y Write.", V),
 ("Los primitivos incluyen, entre otros, Read Attributes, Create Files / Write Data y Delete.", V),
 ("Los estándar son Full Control, Change y Read, y se configuran desde la ventana Advanced Sharing.", F),
 ("Los primitivos sólo admiten Allow; para denegar hay que usar los estándar.", F),
 ("Los primitivos se aplican siempre a toda la carpeta, sin elegir dónde se aplican.", F),
], "La captura de M5 p34 (pestaña Security) muestra los seis estándar: Full control, Modify, Read & execute, List folder contents, Read y Write. La de p35 (Permission Entry) muestra los primitivos: Traverse Folder, Read Attributes, Create Files / Write Data, Delete, Read Permissions, etc. Full Control, Change y Read en Advanced Sharing son los permisos de CARPETA COMPARTIDA (p33). Los primitivos tienen columnas Allow y Deny, y un campo \"Apply onto\" (This folder only) para elegir el ámbito.")

# ======================= RESTO (7)
q("m5-s6", "Sistemas de archivos", "verdaderas", "los sistemas de archivos de Windows Server 2012", [
 ("NTFS provee metadata, auditoría y seguridad mediante ACLs y encriptación.", V),
 ("exFAT es desarrollado para discos flash.", V),
 ("ReFS es compatible con NTFS y mejora la verificación y corrección de errores.", V),
 ("Con ReFS, el scrubber verifica los checksums de todas las copias y autocorrige.", V),
 ("FAT32 provee auditoría y seguridad con ACLs, pero admite discos más chicos que NTFS.", F),
], "M5 p20: FAT es un sistema básico con límites de tamaño (FAT32 admite discos más grandes; exFAT es para discos flash); NTFS provee metadata, auditoría y seguridad con ACLs y encriptación; ReFS es compatible con NTFS y mejora la verificación y corrección de errores. En el diagrama de p22, con ReFS el scrubber verifica checksums en todas las copias y autocorrige. Auditoría y ACLs son de NTFS: el distractor se los pega a FAT32.")

q("m5-s17", "Shadow copies", "falsas", "las shadow copies", [
 ("Permiten acceder a versiones previas de archivos.", V),
 ("Usan espacio del mismo volumen y, si el disco se llena, eliminan copias viejas.", V),
 ("Pueden reemplazar el backup, porque guardan versiones previas en el mismo volumen.", F),
 ("Son una facilidad apropiada para recuperar bases de datos.", F),
 ("Su programación por defecto es a las 7:00 AM y al mediodía.", V),
], "Se piden las falsas. M5 p41 dice que las shadow copies \"no deben reemplazar a los esquemas de backup\" y que \"no es una facilidad apropiada para recuperar bases de datos\": los dos distractores invierten esas frases. Justamente porque usan el mismo volumen, si se pierde el volumen se pierden las copias. Son verdaderas: acceso a versiones previas, mismo volumen con borrado de copias viejas al llenarse (p41) y programación por defecto 7:00 AM y mediodía (p42).")

q("m5-s17", "Restaurar versiones previas", "verdaderas", "la planificación y restauración de shadow copies", [
 ("Se planifican según la capacidad de almacenamiento y la frecuencia e importancia de los cambios.", V),
 ("Las versiones previas son accesibles desde las Propiedades de un archivo o carpeta.", V),
 ("Los usuarios pueden restaurar versiones previas desde la red.", V),
 ("Sólo los administradores pueden restaurar archivos, y únicamente en el servidor.", F),
 ("Una versión previa sólo puede restaurarse en su ubicación original, nunca en otra.", F),
], "M5 p42: las copias se planifican en base a capacidad de almacenamiento, frecuencia de cambios e importancia de los cambios. M5 p43: las versiones previas se acceden desde Propiedades; los administradores restauran en el servidor y los usuarios desde la red; \"todos los usuarios pueden restaurar archivos o carpetas\"; y se puede copiar a una ubicación alternativa. Los dos distractores inventan restricciones (\"sólo administradores\", \"nunca en otra ubicación\").")

q("m5-s15", "ABE y archivos offline", "verdaderas", "la enumeración basada en acceso y los archivos offline", [
 ("ABE controla la visibilidad de las carpetas compartidas según los permisos configurados.", V),
 ("ABE es nativa de Windows Server 2012 y se configura en cada carpeta compartida.", V),
 ("ABE se configura una única vez para todo el servidor, no por carpeta compartida.", F),
 ("Los archivos offline usan espacio del disco local del cliente como caché de red.", V),
 ("Los archivos offline guardan la caché en el servidor, para cuando el cliente se desconecta.", F),
], "M5 p39: la enumeración basada en acceso controla la visibilidad de las carpetas compartidas según sus permisos, es nativa de Windows Server 2012, está disponible para carpetas compartidas y es configurable para CADA una de ellas (el TP5 la habilita en la carpeta Data). M5 p40: los archivos offline reservan espacio en el disco LOCAL del cliente como caché de archivos de red. Una caché en el servidor no serviría con el cliente desconectado.")

q("m5-s18", "Enhanced Point and Print", "verdaderas", "Enhanced Point and Print y los beneficios de la impresión de red", [
 ("Usa el modelo v4 para simplificar la administración de drivers de impresoras de red.", V),
 ("Los servidores de impresión no necesitan almacenar los drivers de los clientes.", V),
 ("Un único driver puede soportar múltiples dispositivos.", V),
 ("El driver y la interfaz de usuario de la impresora deben desplegarse siempre juntos, en el mismo paquete.", F),
 ("Las impresoras del servicio de impresión de red se encuentran listadas en AD DS.", V),
], "M5 p46: Enhanced Point and Print usa el modelo v4; los servidores no necesitan guardar los drivers de los clientes; los drivers quedan aislados; un único driver soporta múltiples dispositivos; los paquetes son chicos; y el driver y la interfaz de usuario \"pueden desplegarse independientemente\", así que el \"siempre juntos\" es falso. Que las impresoras están listadas en AD DS es uno de los beneficios de p45.")

q("m5-s20", "Printer pooling", "falsas", "el printer pooling", [
 ("Combina múltiples impresoras físicas en una única unidad lógica.", V),
 ("Incrementa la disponibilidad y la escalabilidad de la impresión.", V),
 ("Requiere que todas las impresoras usen el mismo driver.", V),
 ("Admite impresoras de distinto driver, si están en la misma ubicación.", F),
 ("Admite impresoras de distintas sucursales, si usan el mismo driver.", F),
], "Se piden las falsas. M5 p48: un printer pool combina varias impresoras físicas en una unidad lógica, aumenta la disponibilidad y la escalabilidad, y exige DOS condiciones a la vez: el mismo driver y la misma ubicación. Cada distractor cumple una condición y viola la otra. Para sucursales, la diapositiva propone otra cosa: la impresión directa en sucursales (p54).")

q("m5-s19", "Permisos de impresión", "verdaderas", "los permisos de impresión y la impresión directa en sucursales", [
 ("Por defecto, el grupo especial Everyone puede imprimir y administrar sus propios trabajos.", V),
 ("Los permisos configurables son imprimir, administrar la cola y administrar documentos.", V),
 ("Por defecto, Everyone puede imprimir y administrar los trabajos de todos los usuarios del dominio.", F),
 ("En la impresión directa en sucursales, el trabajo va del cliente a la impresora local.", V),
 ("En la impresión directa en sucursales, el trabajo pasa siempre por casa central.", F),
], "M5 p47: por defecto Everyone puede imprimir y administrar SUS PROPIOS trabajos, no los de todos (eso es el permiso administrar documentos). Los permisos configurables son imprimir, administrar la cola de impresión y administrar documentos (Print, Manage printers y Manage documents en p49–50). En el diagrama de p54, el cliente sólo manda el requerimiento al Print Server de casa central, recibe la redirección y envía el trabajo directo a la Managed Printer de la sucursal.")
