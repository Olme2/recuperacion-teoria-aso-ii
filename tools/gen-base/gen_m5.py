# -*- coding: utf-8 -*-
"""Genera /home/claude/aso2-estudio/data/m5.js"""
import json, statistics

AG = lambda t: '<div class="agregado"><b>Agregado</b><p>' + t + '</p></div>'
DEF = lambda term, txt, src: '<div class="def"><b>' + term + '</b><p>' + txt + '</p><span class="src">' + src + '</span></div>'
TR = lambda t, prevista=False: '<div class="trampa"><b>' + ('Así lo tomaría la cátedra' if prevista else 'Así lo toma la cátedra') + '</b><p>' + t + '</p></div>'
EJ = lambda t: '<div class="ej"><b>Ejemplo</b><p>' + t + '</p></div>'

def tbl(head, rows):
    h = "".join("<th>" + c + "</th>" for c in head)
    b = "".join("<tr>" + "".join("<td>" + c + "</td>" for c in r) + "</tr>" for r in rows)
    return '<div class="tbl"><table><thead><tr>' + h + '</tr></thead><tbody>' + b + '</tbody></table></div>'

S = []

# ---------------- s1
S.append(dict(id="m5-s1", titulo="Tipos de discos, buses y performance", estrellas=1, pags="p4–8", html=
"<p>Antes de armar volúmenes o RAID hay que elegir el disco: a más performance, más costo. La cátedra lo muestra con cuatro diapositivas-imagen de comparación (bus, HDD vs SSD, conectores, mediciones).</p>"
"<h4>Performance vs costo (p4)</h4>"
"<p>Gráfico \"As performance increases, so does cost\": EIDE (slow) → SATA (slow) → SCSI (~150 IOPS) → SAS (~210 IOPS) → SSD (\"Fast: 1.5mio IPOS\"). La curva de performance sube junto con la de costo.</p>"
+ AG("\"IPOS\" en la diapositiva es un error tipográfico de IOPS (operaciones de entrada/salida por segundo).") +
"<h4>Buses de discos duros (p5)</h4>"
+ tbl(["", "IDE/EIDE/PATA", "SATA", "SCSI", "SAS"], [
    ["Transmisión", "Paralelo", "Serie", "Paralelo", "Serie"],
    ["Velocidad", "ATA-2/3 16 MB/s · ATA-4 33 · ATA-5 66 · ATA-6 100 · ATA-7 133 · ATA-8 166 MB/s", "Sata I 150 · Sata II 300 · Sata III 600 MB/s", "Ultra-2 40/80 · Ultra-3 160 · Ultra-4 320 · Ultra-5 600 MB/s", "SAS-300 3 Gb/s · SAS-600 6 Gb/s · SAS-1200 12 Gb/s"],
    ["Dispositivos", "2 por bus (Maestro/Esclavo)", "1 por puerto", "15 (incluida controladora) por puerto", "128 por puerto, hasta 128 puertos"],
    ["Plug&Play", "NO", "SI", "(en blanco en la tabla)", "SI"],
    ["Dispositivos externos", "NO", "SI, con conector eSata", "SI, conector 60 pines", "SI"],
]) +
"<p>PCIe (misma diapositiva): 1.0 (2003) 2,5 GT/s, 8b/10b, x1 = 0,25 GB/s, x16 = 4,00 · 2.0 (2007) 5 GT/s, 8b/10b, x1 = 0,50, x16 = 8,00 · 3.0 (2010) 8 GT/s, 128b/130b, x1 = 0,985, x16 = 15,75 · 4.0 (2017) 16 GT/s, x1 = 1,97, x16 = 31,51 · 5.0 (2019) 32 GT/s, x1 = 3,94, x16 = 63,02 · 6.0 (2022) 64 GT/s, PAM4 + FLIT, x1 ≈ 7,56, x16 ≈ 121 · 7.0 (2025) 128 GT/s, PAM4 + FLIT, x1 ≈ 15,1, x16 ≈ 242. Cada generación duplica la velocidad por carril.</p>"
"<h4>HDD vs SSD (p6)</h4>"
"<p>Tabla \"para unidades SAS de 10 000 ó 15 000 rpm\":</p>"
+ tbl(["Aspecto", "SSD", "HDD"], [
    ["Tiempo de acceso", "0,1 ms (prácticamente no tienen)", "5,5 ~ 8,0 ms"],
    ["I/O aleatorio", "al menos 6000 io/s (al menos 15 veces más rápidos)", "hasta 400 io/s"],
    ["Confiabilidad", "4 – 10 veces más confiables", "tasa de falla 2 ~ 5 %"],
    ["Energía", "2 a 5 watts", "6 a 15 watts (en un servidor grande se ahorran ≈ 100 watts)"],
    ["Espera de I/O de CPU", "1 %", "7 % (el SSD deja 6 % extra de CPU)"],
    ["Respuesta durante un backup", "por debajo de 20 ms", "hasta 400 ~ 500 ms"],
    ["Tiempo de respaldo", "cerca de 6 horas (3 – 5 veces más rápido)", "20 ~ 24 horas"],
]) +
"<p>El gráfico de la derecha (Random Throughput en IOPS vs Blocksize de 4 a 256 KB) muestra SSD-Read por encima de SSD-Write, y ambos muy por encima de HDD-Read/HDD-Write; las curvas del SSD caen al crecer el bloque.</p>"
"<h4>Conectores de SSD (p7)</h4><p>Cuatro formatos: <b>SATA</b>, <b>PCIe</b> (placa), <b>M.2</b> y <b>U.2</b>.</p>"
"<h4>Mediciones HDD, SSHD y SSD (p8)</h4>"
+ tbl(["Dispositivo", "FOB IOPS (4 KiB, 100 % W)", "Response time medio"], [
    ["7200 RPM SATA Hybrid 2,5\" 500 GB", "125", "15,55 ms"],
    ["15 000 RPM SAS HDD 2,5\" 80 GB", "350", "5,39 ms"],
    ["mSATA SSD 32 GB", "18 000", "1,39 ms"],
    ["SATA3 SSD 256 GB", "56 986 / 60 090", "0,51 / 0,35 ms"],
    ["Enterprise SAS SSD 400 GB", "61 929", "0,05 ms"],
    ["Server PCIe SSD 320 GB / 700 GB", "133 560 / 417 469", "0,05 / 0,03 ms"],
]) +
"<p>Conclusión de la secuencia: el bus y el tipo de medio definen la performance; las SSD empresariales PCIe están órdenes de magnitud por encima del HDD.</p>"
))

# ---------------- s2
S.append(dict(id="m5-s2", titulo="DAS, NAS y SAN", estrellas=2, pags="p9–14", html=
"<p>Problema: ¿dónde viven los discos y quién accede a ellos? Pegados a un servidor (DAS), como un aparato en la LAN que comparte archivos (NAS) o en una red de almacenamiento propia (SAN). Se tomó en P25-T2 D3b: \"Diga qué es un DAS y qué es una SAN\".</p>"
+ DEF("Direct Attached Storage (DAS)", "DAS son discos que se conectan directamente al servidor.", "M5 p9") +
"<ul><li><b>Ventajas:</b> fácil de configurar; solución económica.</li>"
"<li><b>Desventajas:</b> son sistemas de almacenamiento aislados, ya que se conectan a un único servidor; son sistemas de almacenamiento lentos.</li></ul>"
"<p>Esquema (p10): clientes en la LAN unidos por un Ethernet Switch; los servidores también al switch; debajo de cada servidor, sus \"cajones con discos\" colgados directamente de él (no del switch). Un cliente también tiene su propio cajón con discos.</p>"
+ DEF("Network Attached Storage (NAS)", "NAS es un dispositivo de almacenamiento que está conectado directamente a la red Ethernet y es accedido lógicamente como un recurso compartido.", "M5 p11") +
"<ul><li><b>Ventajas:</b> bajo costo; fácil de configurar.</li>"
"<li><b>Desventajas:</b> baja performance de acceso; no es escalable.</li>"
"<li>\"NAS ofrece una alternativa de almacenamiento centralizado a un precio accesible\".</li></ul>"
"<p>Diagrama de p11: NAS Device → Local Area Network (Ethernet) → <b>File-level access (CIFS, NFS)</b> → File Server. Esquema de p12: el \"NAS Storage Server\" se enchufa al mismo Ethernet Switch que los clientes y los servidores.</p>"
+ DEF("Storage Area Network (SAN)", "SAN ofrece una muy alta disponibilidad, flexibilidad y perfomance. El sistema de almacenamiento puede ser implementado utilizando Fibra o iSCSI.", "M5 p13") +
"<ul><li><b>Ventajas:</b> tiempos de acceso rápido; fácilmente expandible; almacenamiento centralizado; alto nivel de redundancia.</li>"
"<li><b>Desventajas:</b> dispositivos de mayor costo; administración más costosa.</li></ul>"
"<p>Diagrama de p13: dos Servers conectados con flechas cruzadas a dos Switches, y éstos a los discos (cada servidor llega a los discos por más de un camino). Esquema de p14: clientes y servidores en la LAN (Ethernet Switch); debajo de los servidores, un <b>FC Switch</b> que los une con el \"Almacenamiento Fiber Channel\"; aparte, un \"Almacenamiento iSCSI\" conectado a la red Ethernet.</p>"
+ AG("La diapositiva no da una definición formal de SAN, sólo sus propiedades. Para responder \"qué es una SAN\": es una red dedicada de almacenamiento que conecta varios servidores con un almacenamiento compartido; los servidores acceden a nivel de bloque (ven los volúmenes como si fueran discos locales), a diferencia del NAS, que entrega archivos (file-level). Fiber Channel e iSCSI son las dos tecnologías de transporte que nombra la diapositiva.") +
"<h4>Comparación</h4>"
+ tbl(["", "DAS", "NAS", "SAN"], [
    ["Qué es (diapositiva)", "Discos conectados directamente al servidor", "Dispositivo conectado a la red Ethernet, accedido como recurso compartido", "Almacenamiento de muy alta disponibilidad, flexibilidad y performance (Fibra o iSCSI)"],
    ["Conexión en el esquema", "Cajón de discos colgado de cada servidor", "Al Ethernet Switch de la LAN", "FC Switch (Fiber Channel) o red Ethernet (iSCSI)"],
    ["Acceso", "Local del servidor", "File-level (CIFS, NFS)", "Fibra o iSCSI"],
    ["Ventajas", "Fácil de configurar · económico", "Bajo costo · fácil de configurar · centralizado a precio accesible", "Acceso rápido · fácilmente expandible · centralizado · alta redundancia"],
    ["Desventajas", "Aislado (un único servidor) · lento", "Baja performance de acceso · no escalable", "Mayor costo de dispositivos · administración más costosa"],
]) +
TR("En P25-T2 D3b piden \"qué es un DAS y qué es una SAN\": sin ventajas, desventajas y un ejemplo la respuesta queda incompleta y vale cero. En múltiple choice, el distractor típico cruza atributos: \"el NAS es escalable\" (es la SAN la fácilmente expandible), \"el DAS es fácil de configurar, como así también de alta redundancia\" (la redundancia es de la SAN).") +
EJ("Una PyME con un único servidor de archivos le agrega un cajón de discos por SAS: DAS. Una oficina que quiere un repositorio centralizado barato al que accedan todos por la red: NAS (CIFS/NFS). Un cluster de servidores de bases de datos que necesita alta redundancia y acceso rápido a un almacenamiento compartido: SAN con FC Switch o iSCSI.")
))

# ---------------- s3
S.append(dict(id="m5-s3", titulo="RAID y niveles de RAID", estrellas=2, pags="p15–16", html=
"<p>Problema: un disco solo es lento y, si se rompe, se pierden los datos. RAID junta varios discos para ganar tolerancia a fallas y performance. Tomado en P25-T2 D3a: \"Diga qué es un RAID. Desarrolle RAID 1 y RAID 5\".</p>"
+ DEF("Redundant Array of Independent Disk (RAID)", "RAID combina múltiples discos en una única unidad lógica para proveer tolerancia a fallas y perfomance.", "M5 p15") +
"<ul><li>RAID provee tolerancia a fallas a través de la tecnología de <b>Espejado de Disco</b> e <b>Información de Paridad</b>.</li>"
"<li>RAID puede mejorar la performance dividiendo las operaciones de I/O en múltiples discos en forma simultánea.</li>"
"<li>RAID puede ser configurado usando diferentes niveles.</li>"
"<li>RAID <b>no debería reemplazar</b> los sistemas de backup en los servidores.</li></ul>"
"<h4>Tabla de niveles (p16, \"RAID Level Comparison\", transcripta)</h4>"
+ tbl(["Nivel", "Mín. discos", "Protección", "Lectura", "Escritura", "Lect. degradada", "Escr. degradada", "Capacidad útil", "Aplicaciones típicas"], [
    ["RAID 0", "2", "No Protection", "High", "High", "N/A", "N/A", "100 %", "High end workstations, data logging, real-time rendering, very transitory data"],
    ["<b>RAID 1</b>", "2", "Single-drive failure", "High", "Medium", "Medium", "High", "50 %", "Operating system, transaction databases"],
    ["RAID 1E", "3", "Single-drive failure", "High", "Medium", "High", "High", "50 %", "Operating system, transaction databases"],
    ["<b>RAID 5</b>", "3", "Single-drive failure", "High", "Low", "Low", "Low", "67 % – 94 %", "Data warehousing, web serving, archiving"],
    ["RAID 5EE", "4", "Single-drive failure", "High", "Low", "Low", "Low", "50 % – 88 %", "Data warehousing, web serving, archiving"],
    ["RAID 6", "4", "Two-drive failure", "High", "Low", "Low", "Low", "50 % – 88 %", "Data archive, backup to disk, high availability solutions, servers with large capacity requirements"],
    ["RAID 10", "4", "Up to one disk failure in each sub-array", "High", "Medium", "High", "High", "50 %", "Fast databases, application servers"],
    ["RAID 50", "6", "Up to one disk failure in each sub-array", "High", "Medium", "Medium", "Medium", "67 % – 94 %", "Large databases, file servers, application servers"],
    ["RAID 60", "8", "Up to two disk failures in each sub-array", "High", "Medium", "Medium", "Low", "50 % – 88 %", "Data archive, backup to disk, high availability solutions, servers with large capacity requirements"],
]) +
"<h4>RAID 1 y RAID 5 según la tabla</h4>"
+ tbl(["", "RAID 1", "RAID 5"], [
    ["Mínimo de discos", "2", "3"],
    ["Protección", "Falla de un disco", "Falla de un disco"],
    ["Lectura / escritura", "Alta / media", "Alta / baja"],
    ["Degradado (lect. / escr.)", "Media / alta", "Baja / baja"],
    ["Capacidad útil", "50 %", "67 % – 94 %"],
    ["Uso típico", "Sistema operativo, bases de datos transaccionales", "Data warehousing, web serving, archiving"],
]) +
AG("La diapositiva dice que RAID usa espejado y paridad, pero no dice qué nivel usa cada uno. Para desarrollar RAID 1 y RAID 5 hace falta esto: <b>RAID 1 (espejado)</b> escribe cada dato idéntico en dos discos; si uno falla, el otro tiene la copia completa (por eso aprovecha el 50 %). <b>RAID 5 (striping con paridad distribuida)</b> reparte los datos en bandas entre todos los discos y agrega un bloque de paridad por banda, rotando el disco que la guarda; si falla un disco, sus datos se reconstruyen con los demás y la paridad. Se pierde la capacidad de un disco: con 3 discos queda el 67 %, y con más discos se acerca al 94 % de la tabla. Escribe lento porque cada escritura recalcula la paridad. <b>RAID 0</b> es striping sin paridad: rápido y sin protección.") +
TR("En múltiple choice los números de la tabla son la materia prima: mínimo de discos (RAID 6 pide 4, no 3; RAID 60 pide 8), capacidad (RAID 5 no es 50 %) y tolerancia (RAID 6 tolera dos discos, RAID 5 uno). La frase \"RAID no debería reemplazar el backup\" suele aparecer invertida en una cláusula compuesta (\"…mejora la performance, por lo que reemplaza al backup\").", prevista=True) +
EJ("Servidor con el sistema operativo en dos discos en RAID 1: si uno muere, el servidor sigue arrancando desde el otro. Servidor web con 4 discos de 1 TB en RAID 5: quedan 3 TB útiles (75 %, dentro del rango 67–94 %), sobrevive a la falla de un disco, pero las escrituras son lentas. En los dos casos se sigue haciendo backup.")
))

# ---------------- s4
S.append(dict(id="m5-s4", titulo="Formato de tabla de partición: MBR y GPT", estrellas=1, pags="p17", html=
"<p>Problema: al inicializar un disco hay que elegir cómo se registran sus particiones, y eso limita cuántas puede tener y qué tamaño de disco se puede aprovechar.</p>"
+ tbl(["", "MBR", "GPT"], [
    ["Qué es", "Formato de Tabla de Partición estándar que nació a principios de los años 80", "Formato de Tabla de Partición sucesor de MBR"],
    ["Particiones primarias por drive", "Hasta 4", "Hasta 128"],
    ["Tamaño de disco particionable", "Hasta 2 TB", "Hasta 18 EB"],
]) +
"<p>En el TP5 (Ejercicio 1) el disco nuevo se inicializa como GPT (GUID Partition Table) desde Computer Management → Disk Management.</p>"
+ EJ("Un disco de 4 TB inicializado con MBR sólo deja usar 2 TB; con GPT se usa entero y se pueden crear más de 4 particiones primarias.")
))

# ---------------- s5
S.append(dict(id="m5-s5", titulo="Discos básicos y dinámicos; volumen de sistema y de booteo", estrellas=2, pags="p18–19", html=
"<p>Problema: un disco puede quedarse con particiones simples o permitir volúmenes más flexibles. Ese es el corte entre disco básico y dinámico, y el MOD (MC6e) lo usa como distractor.</p>"
+ DEF("Discos básicos", "Discos inicializados para un almacenamiento básico. El almacenamiento por defecto de Windows.", "M5 p18") +
DEF("Discos dinámicos", "Pueden ser modificados sin reinicializar Windows. Proveer diferentes opciones para la configuración de los volúmenes.", "M5 p18") +
tbl(["", "Disco básico", "Disco dinámico"], [
    ["Qué es", "Inicializado para almacenamiento básico", "Disco que se puede modificar sin reinicializar Windows"],
    ["¿Es el almacenamiento por defecto?", "Sí", "No"],
    ["Opciones de volúmenes", "Almacenamiento básico (en la captura de p19 aparecen como Layout \"Partition\")", "Diferentes opciones de configuración de volúmenes (en p19: Simple, Spanned, Striped, Mirror)"],
    ["Cambios", "—", "Sin reinicializar Windows"],
]) +
TR("MOD MC6e (falsa): \"los discos básicos pueden ser usados para configurar distintos tipos de volúmenes y representan el almacenamiento por defecto en Windows\". La segunda mitad es verdadera, la primera es el atributo de los dinámicos. Como la afirmación entera tiene que ser verdadera, es falsa. Ojo también con la inversa: \"los dinámicos son el almacenamiento por defecto\" es falsa.") +
"<h4>Volúmenes que se deben crear (p18)</h4>"
"<ul><li><b>Volumen de Sistema:</b> donde se almacenan los archivos que son requeridos para cargar el Sistema Operativo.</li>"
"<li><b>Volumen de Booteo:</b> donde se almacenan los demás archivos del Sistema Operativo Windows (<code>%systemroot%/system32</code>).</li></ul>"
"<p>Los nombres son contraintuitivos y la cátedra puede cruzarlos: el de <i>sistema</i> carga el SO; el de <i>booteo</i> tiene <code>system32</code>.</p>"
+ AG("En Windows la ruta se escribe con barra invertida: <code>%systemroot%\\system32</code>. La diapositiva usa \"/\".") +
"<h4>Administrar volúmenes y discos (p19, captura de Computer Management → Disk Management)</h4>"
"<p>Lista de volúmenes con columnas Volume, Layout, Type, File System, Status, Capacity, Free Space: \"copy of C (I:)\" Partition/Basic/NTFS; \"Mirror Volume (J:)\" Mirror/Dynamic; \"Simple Volume (E:)\" Simple/Dynamic; \"Spanned volume\" Spanned/Dynamic; \"Stripped volume\" Striped/Dynamic; \"System (G:)\" Partition/Basic, Healthy (System). Abajo, Disk 0, Disk 1 y Disk 2 marcados como <b>Dynamic</b>, con volúmenes que se reparten entre varios discos. Leyenda: Unallocated, Primary partition, Simple volume, Spanned volume, Striped volume, Mirrored.</p>"
+ AG("Qué es cada tipo de volumen dinámico (la diapositiva sólo los muestra): <b>simple</b> usa espacio de un solo disco; <b>spanned</b> (distribuido) junta espacio de varios discos uno detrás del otro; <b>striped</b> (seccionado) reparte los datos entre varios discos en paralelo, como RAID 0; <b>mirror</b> (reflejado) duplica los datos en dos discos, como RAID 1.") +
EJ("En la captura de p19, el Mirror Volume (J:) ocupa 1000 MB en Disk 1 y otros 1000 MB en Disk 2: un volumen así sólo se puede armar porque los discos son dinámicos.")
))

# ---------------- s6
S.append(dict(id="m5-s6", titulo="Sistemas de archivos: FAT, NTFS y ReFS", estrellas=1, pags="p20–22", html=
"<p>Problema: el sistema de archivos define qué se puede hacer sobre el volumen: tamaño máximo, seguridad con ACLs, auditoría, corrección de errores.</p>"
+ tbl(["Sistema", "Qué provee (p20)"], [
    ["FAT", "Sistema de archivo básico · limitaciones en el tamaño de la partición · FAT32 permite discos más grandes · exFAT es desarrollado para discos flash"],
    ["NTFS", "Metadata · Auditoría · Seguridad (ACL´s y Encriptación)"],
    ["ReFS", "Compatibilidad con NTFS · mejoras en la verificación y corrección de errores · soporta grandes archivos, directorios y volúmenes"],
]) +
DEF("ReFS", "ReFS es un nuevo sistema de archivo que esta construido en forma nativa en Windows Server 2012.", "M5 p21") +
"<p>Incluye:</p><ul>"
"<li>Integridad de Metadatos con checksum.</li>"
"<li>Integridad de Stream con integridad de datos de usuario.</li>"
"<li>Grandes tamaños de archivos, volúmenes y directorios.</li>"
"<li>Soporte para \"storage polling\" y virtualización.</li>"
"<li>\"Data striping\" para mejorar la performance y la redundancia.</li>"
"<li>\"Disk scrubbing\" para proteger los datos contra los errores inesperados de disco.</li>"
"<li>\"Resiliency\" para implementar recuperación ante corrupciones.</li>"
"<li>\"Shared Storage Pools\" para brindar tolerancia a fallas y balance de cargas.</li></ul>"
+ AG("\"storage polling\" es casi seguro un error tipográfico de <i>storage pooling</i> (los pools de Espacios de Almacenamiento).") +
"<h4>NTFS vs ReFS (p22, diagrama)</h4>"
"<p>Un Scrubber revisa dos volúmenes de datos montados sobre Mirror Spaces de un mismo Storage Pool:</p>"
+ tbl(["", "NTFS", "ReFS"], [
    ["Qué verifica el Scrubber", "Que todas las copias se puedan leer (\"verifies all copies can be read\")", "Los checksums de todas las copias, y autocorrige si hace falta"],
    ["Ante una falla", "\"On media failure, NTFS will get an alternate copy of the data\"", "\"If corruption detected, trigger auto-correct and return a healthy copy of the data\""],
]) +
"<p>Diferencia práctica que vuelve en p24: los volúmenes ReFS sólo se pueden extender, no encoger.</p>"
+ EJ("En el TP5 se crean dos volúmenes simples en el mismo disco GPT: G: en NTFS y H: en ReFS. Y el volumen del pool espejado (J:) también se formatea en ReFS.")
))

# ---------------- s7
S.append(dict(id="m5-s7", titulo="Enlaces y puntos de montaje", estrellas=1, pags="p23", html=
"<p>Problema: las letras de unidad se terminan, y agregar un disco con otra letra rompe la estructura de carpetas que ya usan los usuarios.</p>"
+ DEF("Punto de montaje", "El punto de montaje es una referencia a una ubicación sobre un disco que habilita al Sistema Operativo Windows acceder a recursos de disco.", "M5 p23") +
"<p>Se deben usar puntos de montaje:</p><ul>"
"<li>Para montar volúmenes o discos como carpetas en lugar de usar letras para identificar un drive.</li>"
"<li>Cuando no se tienen letras de drive disponibles para crear nuevos volúmenes.</li>"
"<li>Para adicionar espacio en disco sin cambiar la estructura de carpetas.</li></ul>"
+ DEF("Archivo enlazado (link file)", "Un archivo enlazado (link file) contiene una referencia a otro archivo o directorio.", "M5 p23") +
"<p>Opciones de enlace: <b>enlace a archivo simbólico</b> y <b>enlace a directorio simbólico</b>.</p>"
"<p>En el esquema de Espacios de Almacenamiento (p29) aparecen volúmenes montados como carpetas: <code>C:\\Share\\Folder1</code> y <code>C:\\Share\\Folder2</code>, al lado de volúmenes con letra (S:, T:).</p>"
+ EJ("La carpeta <code>C:\\Share\\Folder1</code> se queda sin lugar: se monta ahí un volumen nuevo. Los usuarios siguen entrando por la misma ruta, sin una letra nueva y sin que cambie la estructura de carpetas.")
))

# ---------------- s8
S.append(dict(id="m5-s8", titulo="Extender y encoger volúmenes", estrellas=1, pags="p24", html=
"<p>Problema: las necesidades de espacio cambian y hace falta redimensionar un volumen sin reformatearlo.</p>"
"<p>Se puede cambiar el tamaño de los volúmenes NTFS a partir de Windows Server 2008 y Windows Vista. Siempre hay que considerar:</p>"
+ tbl(["Sistema de archivos / situación", "¿Extender?", "¿Encoger?"], [
    ["NTFS", "Sí", "Sí"],
    ["ReFS", "Sí", "No (\"sólo pueden ser extendidos\")"],
    ["FAT / FAT32 / exFAT", "No", "No (no pueden ser cambiados de tamaño)"],
    ["Archivos inamovibles (p. ej. el archivo de paginación)", "—", "Sólo hasta el tamaño de esos archivos"],
    ["Clusters con fallas", "—", "No se podrá encoger la partición"],
]) +
EJ("TP5, Ejercicio 2: el Volume1 (G:, NTFS) de 4000 MB se encoge a 3000 MB con Shrink Volume, y el Volume2 (H:, ReFS) se extiende a 2000 MB. Al revés (encoger el ReFS) no se puede.")
))

# ---------------- s9
S.append(dict(id="m5-s9", titulo="Espacios de Almacenamiento (Storage Spaces)", estrellas=2, pags="p25–30", html=
"<p>Problema: juntar discos heterogéneos (distinto tipo, tamaño y bus) en un solo depósito y crear desde ahí discos virtuales con tolerancia a fallas, sin depender de una controladora RAID. Tomado en P25-T2 D3c: \"Espacios de Almacenamiento: descríbalos en forma completa\". Las seis diapositivas son imagen.</p>"
+ DEF("Espacios de almacenamiento", "Los espacios de almacenamiento se usan para agregar cualquier tipo y tamaño de disco físico al pool de almacenamiento, para luego crear discos virtuales de alta disponibilidad, a partir de los pools de almacenamiento definidos.", "M5 p25") +
"<p>Para crear un disco virtual es necesario:</p><ul>"
"<li>Uno o más discos físicos.</li>"
"<li>Un pool de discos que incluya los discos físicos.</li>"
"<li>Virtual Drives que son creados con los discos del pool de almacenamiento.</li>"
"<li>Drives de discos que están basados en los virtual drives.</li></ul>"
"<p>\"Los drives virtuales no son considerados virtual hard disk (VHDs). Deben ser considerados como drive en el administrador de discos.\"</p>"
"<p>Pila de capas (p25, de abajo hacia arriba): <b>Physical Disks → Storage Pool → Virtual Disk → Disk Drive</b>.</p>"
"<h4>Crear el pool (p26, New Storage Pool Wizard)</h4>"
"<p>Pasos: Before You Begin → Storage Pool Name → Physical Disks → Confirmation → Results. En \"Select physical disks for the storage pool\" se eligen los discos \"and choose whether any disks should be allocated as <b>hot spares</b> that replace failed disks\". En el ejemplo el pool mezcla discos con bus SATA (466 GB), USB (112 GB) y File Backed Virtual (20 TB, 20 GB), con Allocation \"Automatic\" o \"Hot Spare\". Al pie: \"Selecting these disks will create a local pool\".</p>"
"<h4>Crear el disco virtual (p27, New Virtual Disk Wizard)</h4>"
"<p>Pasos: Before You Begin → Storage Pool → Virtual Disk Name → <b>Storage Layout</b> → <b>Provisioning</b> → Size → Confirmation → Results. En la confirmación del ejemplo: Subsystem Storage Spaces; Storage pool name \"iSCSI Storage Pool for DPM\"; Storage layout <b>Parity</b>; Provisioning type <b>Fixed</b>; Requested size \"Maximum capacity of the storage pool\". Rótulo: \"Virtual disk created inside the storage pool\".</p>"
"<h4>Administrar el disco virtual (p28)</h4>"
"<p>Panel VIRTUAL DISKS (Pool1 on SS1): Space1, Layout <b>Mirror</b>, Provisioning Fixed, 3,00 GB. Columnas: Name, Status, Layout, Provisioning, Capacity, Allocated, Volume, Clustered, Tiered, Write-Back Cache, Attached. Menú contextual: New Volume…, Repair Virtual Disk, Detach Virtual Disk, Mask or Unmask Virtual Disk…, Extend Virtual Disk…, Delete Virtual Disk, Properties.</p>"
"<h4>Esquema completo (p29)</h4>"
"<ul><li>Un Server con dos pools. <b>Pool1</b> mezcla 3 SSD y varios HDD; se le agregan dos HDD más (\"Added space\") y ese espacio llega al pool, al VDisk2 y al volumen S:.</li>"
"<li>Sobre Pool1 hay dos discos virtuales: VDisk1 (volumen <code>C:\\Share\\Folder1</code>) y VDisk2 (volumen S:).</li>"
"<li><b>Pool2</b> tiene 8 HDD y un único VDisk3 con <b>dos volúmenes</b> (T: y <code>C:\\Share\\Folder2</code>). Queda \"Unused space in Pool2\".</li></ul>"
"<p>Lo que se lee del esquema: un pool admite discos de distinto tipo; crece agregando discos; un disco virtual puede tener más de un volumen; un volumen puede tener letra o estar montado en una carpeta; puede quedar espacio del pool sin asignar.</p>"
"<h4>Opciones de administración avanzada (p30)</h4>"
"<p>\"La administración básica de los espacios de almacenamiento se puede hacer desde el administrador de discos. Una administración avanzada requiere el uso de comandos de Windows PowerShell.\"</p>"
+ tbl(["Cmdlet (textual)", "Descripción de la cátedra"], [
    ["<code>Get-StoragePool</code>", "Lista los pools de almacenamiento"],
    ["<code>Repair-VirtualDisk</code>", "Repara discos virtuales"],
    ["<code>Get-PhysicalDisk | Where{$_.HealthStatus -ne “Healthy”}</code>", "Lista los discos físicos con fallas"],
    ["<code>Reset-PhysicalDisk</code>", "Remueve un disco físico de un pool de almacenamiento"],
    ["<code>Get-VirtualDisk | Get-PhysicalDisk</code>", "Lista los discos físicos utilizados por un virtual disk"],
]) +
AG("Duda de fidelidad: en PowerShell, <code>Reset-PhysicalDisk</code> restablece el estado de un disco físico; el cmdlet que lo quita de un pool es <code>Remove-PhysicalDisk</code>. Para el examen, citá la descripción de la cátedra.") +
AG("Qué significan los valores de los asistentes (las capturas los muestran sin explicarlos): Storage Layout <b>Mirror</b> guarda copias de los datos en más de un disco del pool (equivale al espejado de RAID 1); <b>Parity</b> guarda datos más paridad (equivale a RAID 5); también existe <b>Simple</b>, sin redundancia. Provisioning <b>Fixed</b> reserva todo el tamaño al crear el disco virtual; <b>Thin</b> (el que usa el TP5) va tomando espacio del pool a medida que se escribe. Un hot spare queda en reserva y entra en uso cuando falla un disco del pool.") +
TR("\"Descríbalos en forma completa\" exige: definición textual, las cuatro cosas que hacen falta para crear un disco virtual, la pila de capas, que los drives virtuales no son VHD, hot spare, layout (Mirror/Parity) y provisioning (Fixed/Thin), cómo se administran (consola básica vs PowerShell avanzado) y un ejemplo. En múltiple choice, la trampa probable es \"los drives virtuales son VHD\" o \"sólo admiten discos del mismo tipo\".") +
EJ("TP5, Ejercicio 3: 3 discos de 20 GB → File and Storage Services → Storage Pools → pool \"StoragePool\" con los 3 discos → disco virtual \"Espejado\", Storage Layout Mirror, Provisioning Thin, 20 GB → volumen J: en ReFS. Se saca un disco: los datos siguen accesibles y el pool muestra una advertencia. Se agrega un disco nuevo con Add Physical Disk, se quita el fallado con Remove Disk y la advertencia desaparece.")
))

# ---------------- s10
S.append(dict(id="m5-s10", titulo="Permisos NTFS: características y precedencia", estrellas=2, pags="p31", html=
"<p>Problema: decidir quién puede hacer qué con cada archivo y carpeta del volumen, y qué gana cuando dos permisos se contradicen.</p>"
+ DEF("Permisos NTFS", "Los permisos NTFS permiten controlar el acceso a los archivos y carpetas en volúmenes formateados con NTFS.", "M5 p31") +
"<p>Características:</p><ul><li>Son configurados en los <b>archivos y carpetas</b>.</li><li>Pueden configurarse como \"permitir\" o \"denegar\".</li><li>Se heredan de las carpetas padres.</li></ul>"
"<h4>Precedencia en caso de conflicto</h4><ol><li>Permiso \"denegar\" explícito</li><li>Permiso \"permitir\" explícito</li><li>Permiso \"denegar\" heredado</li><li>Permiso \"permitir\" heredado</li></ol>"
"<p>Consecuencia que se suele errar: un <b>permitir explícito le gana a un denegar heredado</b>. No es \"cualquier denegar gana\"; lo explícito va antes que lo heredado.</p>"
+ TR("P25-T2 MC8b (falsa): la cuenta de usuario \"permite asignar permisos NTFS sobre una carpeta, pero no permite asignar permisos NTFS sobre un archivo\". Según p31 los permisos NTFS se configuran en archivos <b>y</b> carpetas, así que la segunda cláusula la invalida.") +
EJ("Sobre <code>C:\\Data</code> el grupo Ventas tiene \"denegar escritura\" heredado. En <code>C:\\Data\\Ventas</code> se le da \"permitir Modify\" explícito. Por precedencia (2 antes que 3), en esa subcarpeta Ventas puede modificar.")
))

# ---------------- s11
S.append(dict(id="m5-s11", titulo="Carpetas compartidas y sus permisos", estrellas=2, pags="p32–33", html=
"<p>Problema: los permisos NTFS protegen el archivo en el disco, pero para que alguien llegue desde la red la carpeta tiene que estar compartida, y el recurso compartido tiene sus propios permisos.</p>"
+ DEF("Carpetas compartidas", "Carpetas compartidas son carpetas a las cuales se les permite ser accedidas desde la red.", "M5 p32") +
"<ul><li>Las carpetas pueden ser compartidas, <b>no así los archivos</b>.</li>"
"<li>Para acceder se escribe el camino UNC:<pre class=\"cmd\">\\\\nombre_servidor\\nombrecompartido\n\\\\nombre _servidor\\nombrecompartido$ (para ocultar)</pre></li></ul>"
"<p>El <code>$</code> va al final del <b>nombre compartido</b> y oculta el recurso.</p>"
+ AG("La diapositiva tiene un espacio de más en la segunda línea (\"nombre _servidor\"); es <code>\\\\nombre_servidor\\nombrecompartido$</code>. Un recurso con $ no aparece al explorar el servidor, pero se accede igual escribiendo el camino completo.") +
"<h4>Permisos de carpeta compartida (p33, capturas)</h4>"
"<p>Recorrido: Properties de la carpeta → pestaña <b>Sharing</b> → <b>Advanced Sharing…</b> → \"Share this folder\" (Share name, \"Limit the number of simultaneous users to\", Comments, botones <b>Permissions</b> y Caching) → ventana \"Permissions for …\" (Share Permissions). Ahí se agregan grupos o usuarios y se marcan, con Allow o Deny, tres permisos: <b>Full Control</b>, <b>Change</b> y <b>Read</b>. En la captura, Domain Users tiene Read en Allow.</p>"
+ tbl(["", "Permisos de carpeta compartida", "Permisos NTFS"], [
    ["Dónde se configuran", "Advanced Sharing → Permissions (pestaña Sharing)", "Pestaña Security (Edit / Advanced)"],
    ["Sobre qué", "Sólo carpetas (los archivos no se comparten)", "Archivos y carpetas"],
    ["Cuándo aplican", "Al acceder desde la red", "Siempre que el volumen sea NTFS"],
    ["Permisos", "Full Control · Change · Read", "Full control · Modify · Read &amp; execute · List folder contents · Read · Write (+ primitivos)"],
]) +
TR("P25-T1 MC8b (falsa): la cuenta de usuario \"permite asignar permisos NTFS sobre una carpeta, pero no permite asignar permisos de carpeta compartida sobre la misma carpeta\". Sobre una misma carpeta se le pueden dar al usuario los dos tipos de permiso; la cláusula \"pero no\" la vuelve falsa.") +
EJ("TP5: <code>C:\\Data</code> se comparte por Advanced Sharing con <b>Change</b> para NOAXX\\Authenticated Users, y los clientes entran por <code>\\\\SRVXX\\Data</code>. Si se la compartiera como <code>Data$</code>, no aparecería al explorar <code>\\\\SRVXX</code>.")
))

# ---------------- s12
S.append(dict(id="m5-s12", titulo="Permisos NTFS estándar y primitivos", estrellas=1, pags="p34–35", html=
"<p>Problema: los permisos estándar cubren los casos comunes. Cuando hace falta algo más fino (por ejemplo, poder crear archivos pero no borrarlos) se usan los primitivos, que son las piezas con las que se arman los estándar.</p>"
"<h4>Estándar (p34, pestaña Security de \"Test Properties\")</h4>"
"<p>\"Group or user names\": SYSTEM, AJones, Administrator, Administrators. Botón <b>Edit…</b> para cambiarlos. Para AJones, en columnas Allow / Deny: <b>Full control</b>, <b>Modify</b>, <b>Read &amp; execute</b> (✓), <b>List folder contents</b> (✓), <b>Read</b> (✓), <b>Write</b>. Botón <b>Advanced</b> \"for special permissions or advanced settings\".</p>"
"<h4>Primitivos (p35, \"Permission Entry for Home\")</h4>"
"<p>Name: Authenticated Users · Apply onto: <b>This folder only</b>. Lista con Allow / Deny: Full Control · Traverse Folder / Execute File (✓) · List Folder / Read Data (✓) · Read Attributes (✓) · Read Extended Attributes (✓) · Create Files / Write Data · Create Folders / Append Data · Write Attributes · Write Extended Attributes · Delete Subfolders and Files · Delete · Read Permissions (✓) · Change Permissions (la lista sigue cortada por el scroll). Casilla \"Apply these permissions to objects and/or containers within this container only\" y botón Clear All.</p>"
+ tbl(["", "Estándar", "Primitivos"], [
    ["Dónde", "Pestaña Security", "Advanced → Permission Entry"],
    ["Granularidad", "6 permisos agrupados", "Acciones individuales (leer atributos, crear archivos, borrar…)"],
    ["Ámbito", "El objeto (y lo que hereda)", "Elegible en \"Apply onto\" (p. ej. This folder only)"],
    ["Allow / Deny", "Sí", "Sí"],
]) +
AG("Cada permiso estándar es un paquete de primitivos. Por ejemplo, Read &amp; execute equivale a List Folder / Read Data + Read Attributes + Read Extended Attributes + Read Permissions + Traverse Folder / Execute File, que es justo lo marcado en la captura de p35.") +
EJ("TP5: a <code>C:\\Data\\Desarrollo</code> se le da <b>Modify</b> (estándar) para NOAXX\\Desarrollo desde Security → Edit.")
))

# ---------------- s13
S.append(dict(id="m5-s13", titulo="Herencia de permisos", estrellas=2, pags="p36–37", html=
"<p>Problema: asignar permisos objeto por objeto en un árbol de miles de archivos no escala. La herencia hace que los hijos tomen los permisos del padre, y el bloqueo sirve para cortarla donde hace falta.</p>"
+ DEF("Herencia de permisos", "La herencia es usada para administrar los accesos a los recursos sin asignar explícitamente permisos a cada objeto.", "M5 p36") +
"<ul><li>Por defecto los permisos son heredados de padre a hijo en una relación de herencia.</li>"
"<li><b>Bloqueo de la herencia:</b><ul>"
"<li>Se puede bloquear la herencia de permisos.</li>"
"<li>Se puede bloquear la herencia a nivel carpeta <b>y</b> a nivel de archivos.</li>"
"<li>Se puede bloquear a nivel de una carpeta, para propagar los nuevos permisos a los objetos hijos.</li></ul></li></ul>"
"<h4>Captura (p37, Advanced Security Settings for Test)</h4>"
"<p>Pestañas Permissions, Auditing y <b>Effective Access</b>. Owner: Administrators (con \"Change\"). Columnas de cada entrada: Type (Allow), Principal, Access, <b>Inherited from</b>, Applies to. AJones tiene \"Read &amp; execute\" con Inherited from = <b>None</b> (permiso explícito); SYSTEM, Administrators y Administrator tienen Full control heredado de <code>C:\\Users\\Administrator\\</code>. Botones Add, Remove, Edit y <b>Disable inheritance</b>; casilla \"Replace all child object permission entries with inheritable permission entries from this object\".</p>"
"<p>La columna \"Inherited from\" es la que distingue explícito de heredado, y eso define la precedencia de p31.</p>"
+ TR("El distractor esperable es de ámbito: \"se puede bloquear a nivel carpeta pero no a nivel archivo\" (falso, se puede en los dos), o \"una vez bloqueada no se propagan permisos nuevos a los hijos\" (la diapositiva dice justamente que se bloquea para propagar los nuevos).", prevista=True) +
EJ("TP5: en <code>C:\\Data</code> se hace Properties → Security → Advanced → <b>Disable inheritance</b> → \"Convert inherited permissions into explicit permissions\". Lo mismo en sus subcarpetas. Después se le quita el grupo Users a Desarrollo, Marketing y Ventas, y se asigna Modify a cada grupo en su carpeta.")
))

# ---------------- s14
S.append(dict(id="m5-s14", titulo="Permisos efectivos", estrellas=2, pags="p38", html=
"<p>Problema: el usuario que entra por la red atraviesa dos filtros, el recurso compartido y NTFS. Hay que saber cuál manda.</p>"
+ DEF("Permisos efectivos", "Cuando se combinan los permisos de carpeta compartida y permisos NTFS, tiene validez el más restrictivo de los dos.", "M5 p38") +
"<p>\"Los permisos de archivos y carpetas NTFS, junto con los permisos de carpeta compartida, deben estar correctamente configurados para asegurar el acceso del usuario o grupo, caso contrario será denegado el acceso al objeto.\"</p>"
+ tbl(["Compartida", "NTFS", "Efectivo desde la red"], [
    ["Change", "Modify", "Change / Modify (ninguno restringe al otro)"],
    ["Change", "Read", "Read (restringe NTFS)"],
    ["Read", "Modify", "Read (restringe la compartida)"],
    ["Full Control", "sin permiso", "Acceso denegado"],
]) +
AG("Quien inicia sesión localmente en el servidor no pasa por el recurso compartido y sólo le aplican los permisos NTFS. Por eso el patrón habitual es dar un permiso amplio en la compartida y afinar con NTFS, como hace el TP5. La pestaña Effective Access de Advanced Security Settings (p37) calcula el permiso efectivo NTFS de un usuario.") +
TR("MOD MC6c (falsa): al grupo de <b>distribución</b> global \"Vendedores Globales\" le asigno permisos NTFS. Un grupo de distribución no sirve para asignar permisos (M3, tipos de grupos); sólo el de seguridad. La segunda mitad (seguridad global con NTFS y compartida) es correcta. Es el mecanismo de mezclar atributos de dos tipos de grupo.") +
EJ("TP5: compartida <code>\\\\SRVXX\\Data</code> con Change para Authenticated Users; NTFS Modify para Ventas sólo en <code>C:\\Data\\Ventas</code>. Un usuario de Ventas puede modificar en Ventas (Change + Modify) y no entra a Marketing (NTFS no le da nada: lo más restrictivo es \"sin acceso\"), aunque la compartida le dé Change.")
))

# ---------------- s15
S.append(dict(id="m5-s15", titulo="Enumeración basada en acceso (ABE)", estrellas=1, pags="p39", html=
"<p>Problema: aunque un usuario no pueda abrir una carpeta, por defecto la ve en el listado. Eso expone nombres y genera llamados a soporte. ABE oculta lo que no puede usar.</p>"
+ DEF("Enumeración basada en acceso", "Enumeración basada en accesos le permite a un administrador controlar la visibilidad de las carpetas compartidas de acuerdo a los permisos configurados en la carpeta compartida.", "M5 p39") +
"<p>Está:</p><ul><li>Desarrollado en forma nativa en Windows Server 2012.</li><li>Disponible para carpetas compartidas.</li><li>Configurable para cada una de las carpetas compartidas.</li></ul>"
+ EJ("TP5: sin ABE, el usuario de Ventas ve Desarrollo, Marketing y Ventas en <code>\\\\SRVXX\\Data</code> pero sólo puede abrir Ventas. Con Server Manager → File and Storage Services → Shares → propiedades de Data → Settings → Access-based enumeration habilitado, sólo ve Ventas.")
))

# ---------------- s16
S.append(dict(id="m5-s16", titulo="Archivos offline", estrellas=1, pags="p40", html=
"<p>Problema: una notebook que sale de la oficina pierde acceso a los archivos de la red. Los archivos offline guardan una copia local para seguir trabajando desconectado.</p>"
+ DEF("Archivos offline", "La configuración de archivos offline le permite a los clientes reservar un espacio de almacenamiento en el disco local para usarlo como caché de archivos de red, con el objeto de usar los mismos cuando la pc o la notebook se encuentren desconectadas de la red.", "M5 p40") +
"<p>Captura de la configuración (se abre desde Advanced Sharing → Caching). Tres opciones sobre qué archivos y programas estarán disponibles para los usuarios offline:</p><ul>"
"<li><b>Only the files and programs that users specify are available offline</b> (seleccionada; con la casilla Enable BranchCache).</li>"
"<li><b>No files or programs from the shared folder are available offline</b>.</li>"
"<li><b>All files and programs that users open from the shared folder are automatically available offline</b> (con la casilla Optimize for performance).</li></ul>"
+ EJ("TP5, Tarea 7: en las propiedades de <code>C:\\Data</code>, dentro de Advanced Sharing, se deshabilita el \"Offline file caching\", que corresponde a la opción \"No files or programs… are available offline\".")
))

# ---------------- s17
S.append(dict(id="m5-s17", titulo="Shadow copies", estrellas=1, pags="p41–44", html=
"<p>Problema: un usuario pisa o borra un archivo y quiere la versión de esta mañana, sin recurrir al backup. Las shadow copies guardan versiones previas en el mismo volumen.</p>"
+ DEF("Shadow copies", "Permite acceder a versiones previas de archivos. Está basado en el seguimiento de los cambios en el disco.", "M5 p41") +
"<ul><li>Se utiliza espacio de disco del <b>mismo volumen</b>.</li><li>Cuando el disco está a full se eliminan viejas copias.</li>"
"<li><b>No debe reemplazar</b> a los esquemas de backup.</li><li><b>No es una facilidad apropiada para recuperar bases de datos</b>.</li></ul>"
"<h4>Configuración (p42)</h4>"
"<p>\"La programación de la copia por defecto es a las 7:00 AM y al mediodía.\" La captura (pestaña Schedule) muestra \"At 7:00 AM every Mon, Tue, Wed, Thu, Fri of every week\", Schedule Task: Weekly, Start time 7:00 AM, botón Advanced…, días lunes a viernes marcados (Sat y Sun no). Las copias shadow se planifican en base a:</p>"
"<ul><li>Capacidad de almacenamiento.</li><li>Frecuencia de cambios.</li><li>Importancia de los cambios.</li></ul>"
"<h4>Restaurar datos (p43)</h4><ul>"
"<li>Las versiones previas son accesibles desde la pestaña \"Propiedades\" de un archivo o carpeta.<ul>"
"<li>Los administradores pueden restaurar versiones previas directamente en el servidor.</li>"
"<li>Los usuarios pueden restaurar versiones previas desde la red.</li></ul></li>"
"<li>Todos los usuarios pueden restaurar archivos o carpetas.</li>"
"<li>Navegar sobre las versiones previas para seleccionar la correcta.</li>"
"<li>Copiar un archivo o una carpeta a una ubicación alternativa.</li></ul>"
"<h4>Capturas (p44)</h4>"
"<p>Ventana <b>Shadow Copies</b>: \"Shadow copies allow users to view the contents of shared folders as the contents existed at previous points in time\". Lista \"Select a volume\" (Volume, Next Run Time, Shares, Used): C:\\ con 12 shares y 1,25 GB usados, E:\\ con 320 MB. Botones Enable, Disable, Settings…; en \"Shadow copies of selected volume\" una copia de 31/07/2015 13:00 y los botones Create Now, Delete Now y <b>Revert…</b> (resaltado). A la derecha, la programación de E:\\ (Weekly, 07:00, lunes a viernes, \"Show multiple schedules\").</p>"
+ AG("En las capturas también se ve la pestaña \"Previous Versions\" en las propiedades de una carpeta (p33, p34): es por donde se llega a las versiones previas que menciona p43.") +
EJ("Un usuario borra un párrafo de un informe a las 11. Entra a Propiedades → versiones previas, elige la copia de las 7:00 AM y la copia a otra ubicación para recuperar el texto sin pisar lo que hizo después.")
))

# ---------------- s18
S.append(dict(id="m5-s18", titulo="Impresión de red: beneficios y Enhanced Point and Print", estrellas=1, pags="p45–46", html=
"<p>Problema: con impresoras instaladas PC por PC, cada problema de driver o de cola se resuelve en cada máquina. Un servidor de impresión centraliza todo.</p>"
"<h4>Beneficios (p45)</h4><ul>"
"<li>Administración centralizada.</li><li>Resolución de problemas con mayor simpleza.</li>"
"<li>Baja en el costo total de mantenimiento (\"total cost owner ship\").</li>"
"<li>Se encuentran listadas en Active Directory Domain Services.</li></ul>"
+ DEF("Enhanced Point and Print", "Enhanced Point and Print usa el nuevo modelo v4 para ofrecer una estructura de administración simplificada para los drivers de impresoras de red.", "M5 p46") +
"<p>Ventajas:</p><ul>"
"<li>Los servidores de impresión <b>no necesitan</b> almacenar los drivers de las impresoras de los clientes.</li>"
"<li>Los archivos de drivers son aislados, para prevenir conflictos de nombres de archivos.</li>"
"<li>Un único driver puede soportar múltiples dispositivos.</li>"
"<li>Los paquetes de drivers son pequeños y se instalan rápidamente.</li>"
"<li>El driver de impresora y la interfaz de usuario de la impresora pueden desplegarse independientemente.</li></ul>"
+ AG("\"Total cost of ownership\" (TCO) es el nombre correcto del término que la diapositiva escribe \"total cost owner ship\".") +
EJ("En el TP1 se instala el rol \"Print and Document Services\" en el servidor; desde ahí se comparten las impresoras para todo el dominio y aparecen publicadas en AD DS.")
))

# ---------------- s19
S.append(dict(id="m5-s19", titulo="Seguridad y permisos de impresión", estrellas=1, pags="p47, p49–50", html=
"<p>Problema: no cualquiera debería poder cancelar los trabajos de otros o reconfigurar una impresora. Las impresoras tienen su propia lista de permisos.</p>"
"<h4>Opciones de seguridad (p47)</h4>"
"<p>El permiso por defecto le permite al grupo especial <b>\"everyone\"</b>:</p><ul><li>Imprimir.</li><li>Administrar sus propios trabajos de impresión.</li></ul>"
"<p>Los permisos disponibles para configurar son:</p><ul><li>Imprimir.</li><li>Administrar la cola de impresión.</li><li>Administrar documentos.</li></ul>"
"<h4>Capturas (p49 y p50, pestaña Security de \"hp deskjet 5800 series Properties\")</h4>"
"<p>Group or user names: <b>Everyone</b>, <b>CREATOR OWNER</b>, <b>SYSTEM</b>, Administrator y Administrators. Permisos para Everyone, con Allow/Deny: <b>Print</b> (Allow ✓), <b>Manage printers</b>, <b>Manage documents</b>, <b>Special permissions</b>. Botones Add…, Remove y Advanced.</p>"
+ AG("Everyone y CREATOR OWNER son grupos de identidades especiales (M3). CREATOR OWNER es lo que permite que cada usuario administre \"sus propios trabajos\": quien envía el documento queda como su dueño.") +
EJ("Se le da Manage documents al grupo de mesa de ayuda para que pueda pausar o cancelar trabajos trabados de cualquier usuario, sin darle Manage printers (configurar la impresora).")
))

# ---------------- s20
S.append(dict(id="m5-s20", titulo="Printer pooling y opciones de impresión", estrellas=1, pags="p48, p51–53", html=
"<p>Problema: una sola impresora se satura en horas pico. El printer pooling reparte los trabajos entre varias impresoras iguales que los usuarios ven como una sola.</p>"
+ DEF("Printer pooling", "Printer pooling combines multiple physical printers into a single logical unit. (Combina múltiples impresoras físicas en una única unidad lógica.)", "M5 p48") +
"<p>Un printer pool:</p><ul>"
"<li>Increases availability and scalability (incrementa la disponibilidad y la escalabilidad).</li>"
"<li>Requires that all printers use the same driver (requiere que todas las impresoras usen el <b>mismo driver</b>).</li>"
"<li>Requires that all printers are in the same location (requiere que todas estén en la <b>misma ubicación</b>).</li></ul>"
"<h4>Opciones de impresión (capturas)</h4>"
+ tbl(["Pestaña", "Qué se configura (textual de la captura)"], [
    ["Sharing (p51)", "Share this printer · Share name (\"Canon Shared Printer\") · Render print jobs on client computers · List in the directory · Drivers: Additional Drivers… (para clientes con otras versiones de Windows)"],
    ["Ports (p52)", "\"Print to the following port(s). Documents will print to the first free checked port.\" Tres Standard TCP/IP Port marcados para la misma impresora · Add Port… · Delete Port · Configure Port… · Enable bidirectional support · <b>Enable printer pooling</b>"],
    ["Advanced (p53)", "Always available / Available from … To … (horario) · Priority · Driver / New Driver… · Spool print documents so program finishes printing faster (Start printing after last page is spooled / Start printing immediately) · Print directly to the printer · Hold mismatched documents · Print spooled documents first · Keep printed documents · Enable advanced printing features · Printing Defaults… · Print Processor… · Separator Page…"],
]) +
"<p>El pool se arma en la pestaña Ports: se tilda \"Enable printer pooling\" y se marcan varios puertos. El documento sale por el primer puerto libre.</p>"
+ EJ("Tres impresoras láser del mismo modelo, una al lado de la otra en el área de administración, cada una con su IP (Standard TCP/IP Port). Se crea una impresora lógica con los tres puertos y Enable printer pooling: los usuarios mandan a \"Administración\" y el trabajo sale por la que esté libre.")
))

# ---------------- s21
S.append(dict(id="m5-s21", titulo="Impresión directa en sucursales y despliegue de impresoras", estrellas=1, pags="p54–55", html=
"<p>Problema: si la sucursal imprime a través del servidor de casa central, cada trabajo cruza el enlace WAN dos veces. La impresión directa deja que el servidor sólo resuelva y el trabajo vaya directo a la impresora local.</p>"
+ DEF("Impresión directa en sucursales (Branch Office)", "El servicio de impresión directa en sucursales (Branch Office), permite a los clientes remotos imprimir directamente sobre impresoras definidas en un servidor de impresión.", "M5 p54") +
"<p>Diagrama: en Casa Central está el Print Server; en la sucursal, el Client computer y la Managed Printer. Flujo: (1) el cliente envía el <b>requerimiento de impresión</b> al Print Server; (2) el servidor responde con la <b>redirección de la impresión</b>; (3) el cliente manda el <b>trabajo de impresión</b> directamente a la Managed Printer de la sucursal, sin pasar por casa central.</p>"
"<h4>Despliegue de impresoras a los clientes (p55)</h4><ul>"
"<li>Preferencias de GPO (Group Policy Management).</li>"
"<li>GPO creadas para administración de impresoras.</li>"
"<li>Instalación manual.</li></ul>"
+ EJ("Una empresa con casa central en Tucumán y sucursal en Salta: la impresora de Salta se define en el print server de Tucumán (administración centralizada), pero los trabajos de los usuarios de Salta van directo a la impresora de Salta. La impresora se les despliega con una preferencia de GPO enlazada a la OU de Salta (M6).")
))

intro = ("<p>Esta unidad resuelve dónde y cómo guarda los datos un Windows Server 2012 y quién puede usarlos: tipos de disco y de almacenamiento (DAS, NAS, SAN), tolerancia a fallas (RAID, Espacios de Almacenamiento), discos y volúmenes, sistemas de archivos, seguridad de archivos (NTFS, compartidas, herencia, permisos efectivos), versiones previas (shadow copies) e impresión de red.</p>"
         "<p>Lo que toma la cátedra: <b>RAID 1 y 5, DAS/SAN y Espacios de Almacenamiento</b> en desarrollo (P25-T2 D3), <b>discos básicos vs dinámicos</b> como distractor (MOD MC6e), y <b>permisos NTFS vs carpeta compartida</b> como materia prima de distractores de la cuenta de usuario (P25-T1 MC8b, P25-T2 MC8b, MOD MC6c). Lo demás nunca apareció. El objetivo \"Sistema de Archivos Distribuidos y replicación\" figura en la diapositiva de objetivos pero no tiene ninguna diapositiva: es un hueco del material.</p>")

conexiones = ("<ul>"
"<li><b>Con M3 (objetos AD DS):</b> los permisos NTFS y de carpeta compartida se asignan a cuentas de usuario y a grupos de <b>seguridad</b>, nunca a los de distribución (MOD MC6c). Everyone, Authenticated Users y CREATOR OWNER (permisos de impresión, compartida del TP5) son identidades especiales. El Home Folder de la plantilla del TP2 apunta a una carpeta compartida (<code>\\\\SRV01\\OficinaXCarpetasPersonales\\%username%</code>).</li>"
"<li><b>Con M1 (instalación):</b> Servidor de Archivos es una de las funciones de p17, y Print and Document Services se instala como rol en el TP1.</li>"
"<li><b>Con M6 (GPO):</b> las impresoras se despliegan con preferencias de GPO, y los perfiles y carpetas se redirigen con GPO hacia carpetas compartidas.</li>"
"<li><b>Con M8 (virtualización):</b> los drives virtuales de Espacios de Almacenamiento <b>no</b> son VHD; los VHD/VHDX son los discos de las máquinas virtuales de Hyper-V.</li>"
"<li><b>Con TP5:</b> es la práctica de esta unidad (disco GPT, volúmenes NTFS/ReFS, shrink/extend, storage pool espejado, file server con herencia, NTFS, compartida, ABE, offline files, FSRM).</li>"
"</ul>")

fidelidad = dict(
 fuentes="aaso_mod_5_2026.pdf, diapositivas p2–55 (texto extraído más lectura visual). Transcriptas desde imagen (34): p4, p5, p6, p7, p8, p10, p11, p12, p13, p14, p16, p19, p22, p25, p26, p27, p28, p29, p30, p33, p34, p35, p37, p40, p42, p44, p47, p48, p49, p50, p51, p52, p53, p54. Todas legibles (p16 verificada a 160 dpi). Ejemplos tomados del TP5 (y TP1/TP2 para conexiones). Exámenes: P25-T2 D3, MOD MC6e y MC6c, P25-T1 MC8b, P25-T2 MC8b.",
 agregado="Marcado con caja 'Agregado': mecanismo de RAID 0/1/5 (striping, espejado, paridad distribuida) y cálculo de capacidad (s3); definición formal de SAN como red dedicada con acceso a nivel de bloque (s2); significado de los volúmenes simple/spanned/striped/mirror (s5); significado de Mirror/Parity/Simple, Fixed/Thin y hot spare (s9); nota de que Reset-PhysicalDisk no es el cmdlet que quita discos de un pool, Remove-PhysicalDisk (s9); composición de Read & execute en primitivos (s12); acceso local vs por red y pestaña Effective Access (s14); CREATOR OWNER como dueño del trabajo (s19); pestaña Previous Versions (s17); typos: IPOS→IOPS, storage polling→pooling, %systemroot%/system32→\\, 'nombre _servidor', total cost owner ship→TCO. La regla de grupos de distribución sin permisos viene de M3, citada en s14.",
 huecos="Los objetivos 'Describir un Sistema de Archivos Distribuidos', 'Entender como es el sistema de replicación' y 'Conocer como implementar un Sistema de Archivos Distribuidos' (p2) no tienen ninguna diapositiva en el módulo: no se cubren. En p35 la lista de permisos primitivos está cortada por el scroll después de 'Change Permissions': no se completa. En p5 la celda Plug&Play de SCSI está en blanco en el original. En p6 la fila de confiabilidad del SSD repite '6000 io/s' (error del original): no se transcribe ese valor."
)

aud = [
 ("Objetivo: Describir las distintas tecnologías de almacenamiento que tiene Windows Server 2012", "m5-s2"),
 ("Objetivo: Explicar cómo administrar discos y volúmenes", "m5-s5"),
 ("Objetivo: Explicar cómo implementar espacios de almacenamiento", "m5-s9"),
 ("Objetivo: Describir un Sistema de Archivos Distribuidos", None),
 ("Objetivo: Entender como es el sistema de replicación", None),
 ("Objetivo: Conocer como implementar un Sistema de Archivos Distribuidos", None),
 ("Objetivo: Configurar los aspectos de seguridad de archivos y carpetas compartidas", "m5-s10"),
 ("Objetivo: Proteger los archivos y carpetas usando shadow copies", "m5-s17"),
 ("Objetivo: Configurar los servicios de impresión de red", "m5-s18"),
 ("Título p4 y p8: Tipos de Discos y su Perfomance", "m5-s1"),
 ("Título p5: Discos Duros: bus IDE, SATA, SAS, PCIe", "m5-s1"),
 ("Título p6: Discos Duros y Discos de Estado Sólido", "m5-s1"),
 ("Título p7: Discos de Estado Sólido: conectores", "m5-s1"),
 ("Título p9–10: Direct Attached Storage (DAS)", "m5-s2"),
 ("Título p11–12: Network Attached Storage (NAS)", "m5-s2"),
 ("Título p13–14: Storage Area Network (SAN)", "m5-s2"),
 ("Título p15: Redundant Array of Independent Disk (RAID)", "m5-s3"),
 ("Título p16: Niveles de RAID", "m5-s3"),
 ("Título p17: Administrar Volúmenes y Discos: Seleccionar un Formato de Tabla de Partición", "m5-s4"),
 ("Título p18: Administrar Volúmenes y Discos: Seleccionar el tipo de disco", "m5-s5"),
 ("Título p19: Administrar Volúmenes y Discos", "m5-s5"),
 ("Título p20: Administrar Volúmenes y Discos: Seleccionar un Sistema de Archivos", "m5-s6"),
 ("Título p21–22: Administrar Volúmenes y Discos: ¿Qué es ReFS?", "m5-s6"),
 ("Título p23: Administrar Volúmenes y Discos: Enlaces y Punto de Montaje", "m5-s7"),
 ("Título p24: Administrar Volúmenes y Discos: Extender y Encoger Volúmenes", "m5-s8"),
 ("Título p25–29: Implementar Espacios de Almacenamiento", "m5-s9"),
 ("Título p30: Opciones de Administración Avanzada para los Espacios de Almacenamiento", "m5-s9"),
 ("Título p31: Seguridad de Archivos y Carpetas: Permisos NTFS", "m5-s10"),
 ("Título p32: Seguridad de Archivos y Carpetas: Carpetas Compartidas", "m5-s11"),
 ("Título p33: Permisos de Carpetas Compartidas", "m5-s11"),
 ("Título p34: Permisos NTFS: Estandar", "m5-s12"),
 ("Título p35: Permisos NTFS: Primitivos", "m5-s12"),
 ("Título p36: Seguridad de Archivos y Carpetas: Herencia de Permisos", "m5-s13"),
 ("Título p37: Permisos NTFS: Herencia", "m5-s13"),
 ("Título p38: Seguridad de Archivos y Carpetas: Permisos Efectivos", "m5-s14"),
 ("Título p39: Seguridad de Archivos y Carpetas: Enumeración basada en Acceso", "m5-s15"),
 ("Título p40: Seguridad de Archivos y Carpetas: Archivos Offline", "m5-s16"),
 ("Título p41: Proteger archivos y carpetas usando Shadow Copies: ¿Qué es shadow copies?", "m5-s17"),
 ("Título p42: Proteger archivos y carpetas usando Shadow Copies: Configuración", "m5-s17"),
 ("Título p43: Proteger archivos y carpetas usando Shadow Copies: Restaurar Datos", "m5-s17"),
 ("Título p44: Shadows Copies", "m5-s17"),
 ("Título p45: Configurar el Servicio Impresión de Red: Beneficios", "m5-s18"),
 ("Título p46: Configurar el Servicio Impresión de Red: ¿Qué es Enhanced Point and Print?", "m5-s18"),
 ("Título p47: Configurar el Servicio Impresión de Red: Opciones de Seguridad", "m5-s19"),
 ("Título p48: Configurar el Servicio Impresión de Red: Printer Pooling", "m5-s20"),
 ("Título p49: Configurar el Servicio Impresión de Red", "m5-s19"),
 ("Título p50: Configurar Permisos de Impresión", "m5-s19"),
 ("Título p51–53: Configurar Opciones de Impresión", "m5-s20"),
 ("Título p54: Configurar el Servicio Impresión de Red: Impresión Directa en Sucursales", "m5-s21"),
 ("Título p55: Configurar el Servicio Impresión de Red: Despliegue de impresoras a los clientes", "m5-s21"),
]
auditoria = [dict(tema=t, seccion=s, estado="cubierto") if s else dict(tema=t, seccion=None, estado="hueco") for t, s in aud]

glos = [
 ("RAID", "Combina múltiples discos en una única unidad lógica para proveer tolerancia a fallas (espejado y paridad) y performance. No reemplaza al backup.", "m5-s3"),
 ("RAID 1", "Mínimo 2 discos, tolera la falla de un disco, 50 % de capacidad útil, lectura alta y escritura media. Uso: SO y bases transaccionales.", "m5-s3"),
 ("RAID 5", "Mínimo 3 discos, tolera la falla de un disco, 67–94 % de capacidad útil, lectura alta y escritura baja. Uso: data warehousing, web, archivo.", "m5-s3"),
 ("RAID 6", "Mínimo 4 discos, tolera la falla de dos discos (no confundir con RAID 5, que tolera uno).", "m5-s3"),
 ("DAS", "Discos conectados directamente al servidor. Fácil y económico, pero aislado (un único servidor) y lento.", "m5-s2"),
 ("NAS", "Dispositivo conectado a la red Ethernet, accedido como recurso compartido a nivel de archivo (CIFS, NFS). Barato y fácil, pero de baja performance y no escalable.", "m5-s2"),
 ("SAN", "Almacenamiento de muy alta disponibilidad, flexibilidad y performance, implementado con Fibra o iSCSI. Caro de comprar y de administrar.", "m5-s2"),
 ("MBR vs GPT", "MBR: hasta 4 particiones primarias y discos de 2 TB. GPT, su sucesor: hasta 128 particiones y 18 EB.", "m5-s4"),
 ("Disco básico", "Disco inicializado para almacenamiento básico; es el almacenamiento por defecto de Windows.", "m5-s5"),
 ("Disco dinámico", "Se modifica sin reinicializar Windows y provee diferentes opciones de configuración de volúmenes (simple, spanned, striped, mirror).", "m5-s5"),
 ("Volumen de sistema vs de booteo", "Sistema: archivos requeridos para cargar el SO. Booteo: los demás archivos de Windows (%systemroot%/system32).", "m5-s5"),
 ("ReFS", "Sistema de archivos nativo de Windows Server 2012, compatible con NTFS, con checksums y autocorrección. Sólo se puede extender, no encoger.", "m5-s6"),
 ("Punto de montaje", "Referencia a una ubicación en disco que permite montar un volumen como carpeta en lugar de usar una letra de drive.", "m5-s7"),
 ("Storage Pool", "Conjunto de discos físicos de cualquier tipo y tamaño sobre el que se crean discos virtuales en Espacios de Almacenamiento.", "m5-s9"),
 ("Disco virtual (Storage Spaces)", "Disco creado dentro de un pool, con layout (Mirror, Parity) y provisioning (Fixed, Thin). No es un VHD: se ve como drive en el administrador de discos.", "m5-s9"),
 ("Hot spare", "Disco del pool reservado para reemplazar a un disco con falla.", "m5-s9"),
 ("Permiso explícito vs heredado", "Explícito: asignado sobre el propio objeto (Inherited from = None). Heredado: viene de la carpeta padre. El explícito va antes en la precedencia.", "m5-s10"),
 ("Precedencia NTFS", "Denegar explícito > permitir explícito > denegar heredado > permitir heredado.", "m5-s10"),
 ("Permisos de carpeta compartida", "Full Control, Change, Read. Aplican al acceder por la red y sólo a carpetas (los archivos no se comparten).", "m5-s11"),
 ("Recurso compartido oculto", "Carpeta compartida cuyo nombre termina en $ (\\\\servidor\\nombrecompartido$).", "m5-s11"),
 ("Permisos efectivos", "Al combinar permisos de carpeta compartida y NTFS, vale el más restrictivo de los dos.", "m5-s14"),
 ("Enumeración basada en acceso (ABE)", "Controla la visibilidad de las carpetas compartidas según los permisos: el usuario sólo ve lo que puede abrir.", "m5-s15"),
 ("Archivos offline", "Caché local de archivos de red para usarlos cuando el equipo está desconectado.", "m5-s16"),
 ("Shadow copies", "Versiones previas de archivos guardadas en el mismo volumen. Por defecto a las 7:00 AM y al mediodía. No reemplazan al backup ni sirven para bases de datos.", "m5-s17"),
 ("Printer pooling", "Varias impresoras físicas como una sola unidad lógica. Exige el mismo driver y la misma ubicación.", "m5-s20"),
]
glosario = [dict(termino=a, **{"def": b}, seccion=c) for a, b, c in glos]

# ---------------- QUIZ
Q = []
def q(sec, tema, pide, sobre, ops, expl):
    Q.append(dict(id="m5-q%02d" % (len(Q) + 1), seccion=sec, tema=tema, pide=pide, sobre=sobre,
                  opciones=[dict(t=t, v=v) for t, v in ops], explicacion=expl))

exec(open(__file__.replace("gen_m5.py", "quiz_m5.py"), encoding="utf-8").read())

# ---------------- DESARROLLO
desarrollo = [
 dict(id="m5-d01", seccion="m5-s3", real="P25-T2 D3a",
  pregunta="Acerca del sistema de almacenamiento en Windows Server: diga qué es un RAID. Desarrolle RAID 1 y RAID 5.",
  modelo=
  "<p><b>Definición.</b> RAID (Redundant Array of Independent Disk) combina múltiples discos en una única unidad lógica para proveer tolerancia a fallas y performance (M5 p15). Provee tolerancia a fallas mediante <b>espejado de disco</b> e <b>información de paridad</b>; puede mejorar la performance dividiendo las operaciones de I/O en varios discos en forma simultánea; se configura en distintos niveles; y <b>no debería reemplazar al backup</b>.</p>"
  "<p><b>RAID 1.</b> Usa espejado: cada dato se escribe idéntico en dos discos.<div class=\"agregado\"><b>Agregado</b><p>El mecanismo (copia idéntica en dos discos) no está explicado en la diapositiva; se infiere de \"espejado\" y del 50 % de capacidad.</p></div> Propiedades según la tabla de niveles (p16): mínimo 2 discos; tolera la falla de un disco; lectura alta, escritura media; degradado: lectura media, escritura alta; capacidad útil 50 %. Uso típico: sistema operativo y bases de datos transaccionales.</p>"
  "<p><b>RAID 5.</b> Usa paridad: reparte los datos en bandas entre todos los discos más un bloque de paridad por banda, distribuido entre los discos; si falla uno, sus datos se reconstruyen con los demás y la paridad.<div class=\"agregado\"><b>Agregado</b><p>El mecanismo de striping con paridad distribuida no está en la diapositiva.</p></div> Propiedades (p16): mínimo 3 discos; tolera la falla de un disco; lectura alta, escritura baja (cada escritura recalcula la paridad); degradado: lectura y escritura bajas; capacidad útil 67 %–94 % (se pierde el equivalente a un disco). Uso típico: data warehousing, web serving, archiving.</p>"
  "<p><b>Diferencia.</b> Los dos toleran la falla de un disco. RAID 1 gasta la mitad del espacio y escribe mejor; RAID 5 aprovecha más el espacio a cambio de escrituras lentas y de un modo degradado lento.</p>"
  "<p><b>Ejemplo.</b> En un servidor de archivos, el sistema operativo va en dos discos de 500 GB en RAID 1 (500 GB útiles; si muere un disco, arranca con el otro). Los datos van en cuatro discos de 2 TB en RAID 5 (6 TB útiles, 75 %; soporta la pérdida de un disco). El backup se sigue haciendo, porque RAID no lo reemplaza.</p>"),
 dict(id="m5-d02", seccion="m5-s2", real="P25-T2 D3b",
  pregunta="Diga qué es un DAS y qué es una SAN (agregue el NAS): ventajas, desventajas, para qué se usa cada uno y un ejemplo.",
  modelo=
  "<p><b>DAS (Direct Attached Storage).</b> Definición: \"DAS son discos que se conectan directamente al servidor\" (M5 p9). Propiedades: ventajas, fácil de configurar y solución económica; desventajas, son sistemas aislados porque se conectan a un único servidor, y son lentos. En el esquema de la cátedra, cada servidor tiene su cajón de discos colgado directamente de él, fuera del switch de la LAN. Uso: almacenamiento simple y barato para un servidor puntual. Ejemplo: un servidor de archivos de una PyME con un cajón de discos SAS conectado a su controladora.</p>"
  "<p><b>SAN (Storage Area Network).</b> Definición: almacenamiento que \"ofrece una muy alta disponibilidad, flexibilidad y perfomance\", implementable con <b>Fibra o iSCSI</b> (M5 p13).<div class=\"agregado\"><b>Agregado</b><p>Es una red dedicada de almacenamiento que conecta varios servidores con un almacenamiento compartido, con acceso a nivel de bloque.</p></div> Propiedades: ventajas, tiempos de acceso rápido, fácilmente expandible, almacenamiento centralizado, alto nivel de redundancia; desventajas, dispositivos de mayor costo y administración más costosa. En el esquema (p14), los servidores llegan al almacenamiento Fiber Channel por un FC Switch, y aparte hay un almacenamiento iSCSI sobre la red Ethernet. Uso: entornos que necesitan alta disponibilidad y performance compartida entre servidores. Ejemplo: dos servidores de bases de datos en cluster que acceden por caminos redundantes (dos switches) a la misma cabina Fiber Channel.</p>"
  "<p><b>NAS (Network Attached Storage).</b> Definición: \"dispositivo de almacenamiento que está conectado directamente a la red Ethernet y es accedido lógicamente como un recurso compartido\" (p11), con acceso a nivel de archivo (CIFS, NFS). Ventajas: bajo costo, fácil de configurar. Desventajas: baja performance de acceso, no es escalable. Ofrece almacenamiento centralizado a un precio accesible. Ejemplo: un NAS en la LAN de una oficina donde todos guardan documentos por CIFS.</p>"
  "<p><b>Diferencia clave.</b> El DAS es aislado (un servidor); el NAS centraliza barato pero rinde poco y no escala; la SAN centraliza con alta performance y redundancia a mayor costo.</p>"),
 dict(id="m5-d03", seccion="m5-s9", real="P25-T2 D3c",
  pregunta="Espacios de Almacenamiento: descríbalos en forma completa.",
  modelo=
  "<p><b>Definición.</b> \"Los espacios de almacenamiento se usan para agregar cualquier tipo y tamaño de disco físico al pool de almacenamiento, para luego crear discos virtuales de alta disponibilidad, a partir de los pools de almacenamiento definidos\" (M5 p25).</p>"
  "<p><b>Componentes y propiedades.</b> Para crear un disco virtual hace falta: (1) uno o más discos físicos; (2) un pool de discos que incluya esos discos físicos; (3) virtual drives creados con los discos del pool; (4) drives de discos basados en los virtual drives. La pila es Physical Disks → Storage Pool → Virtual Disk → Disk Drive. Los drives virtuales <b>no son VHD</b>: se ven como un drive en el administrador de discos. Al crear el pool (New Storage Pool Wizard) se eligen los discos físicos, que pueden ser de distinto bus (SATA, USB, File Backed Virtual), y se puede asignar alguno como <b>hot spare</b> para reemplazar discos con falla. Al crear el disco virtual (New Virtual Disk Wizard) se elige el pool, el nombre, el <b>Storage Layout</b> (Mirror o Parity en los ejemplos), el <b>Provisioning</b> (Fixed en el ejemplo, Thin en el TP5) y el tamaño. Sobre el disco virtual se crea el volumen (New Volume), y también se lo puede extender, reparar, desconectar o borrar. Un pool puede mezclar SSD y HDD y crecer agregando discos; un disco virtual puede tener varios volúmenes, con letra o montados en una carpeta.</p>"
  "<div class=\"agregado\"><b>Agregado</b><p>Mirror guarda copias en más de un disco (como RAID 1); Parity guarda datos más paridad (como RAID 5). Fixed reserva todo el tamaño al crear; Thin toma espacio a medida que se usa.</p></div>"
  "<p><b>Administración.</b> La básica se hace desde el administrador de discos (y File and Storage Services → Storage Pools en Server Manager). La avanzada requiere cmdlets de PowerShell: <code>Get-StoragePool</code> (lista los pools), <code>Repair-VirtualDisk</code> (repara discos virtuales), <code>Get-PhysicalDisk | Where{$_.HealthStatus -ne “Healthy”}</code> (lista discos con fallas), <code>Reset-PhysicalDisk</code> (según la cátedra, remueve un disco del pool), <code>Get-VirtualDisk | Get-PhysicalDisk</code> (discos físicos de un virtual disk).</p>"
  "<p><b>Para qué se usa.</b> Para tener tolerancia a fallas y crecimiento flexible con discos heterogéneos, sin una controladora RAID dedicada.</p>"
  "<p><b>Ejemplo.</b> TP5: se agregan 3 discos de 20 GB, se crea el pool \"StoragePool\", sobre él un disco virtual \"Espejado\" (Mirror, Thin, 20 GB) y un volumen J: en ReFS. Al sacar un disco los datos siguen accesibles y el pool avisa; con Add Physical Disk se agrega uno nuevo, con Remove Disk se quita el fallado y la advertencia desaparece.</p>"),
]

import re as _re
for _d in desarrollo[:2]:
    _d["modelo"] = _re.sub(r'(<div class="agregado">.*?</p></div>)', r'</p>\1<p>', _d["modelo"])
    assert "<p></p>" not in _d["modelo"]

unit = dict(id=5, titulo="Sistemas de almacenamiento y seguridad de archivos", corto="Almacenamiento",
            fuente="aaso_mod_5_2026.pdf (56 diapositivas)", peso=2, intro=intro, secciones=S,
            conexiones=conexiones, fidelidad=fidelidad, auditoria=auditoria, glosario=glosario,
            quiz=Q, desarrollo=desarrollo)

def medir(Q):
    lc, li, larga, prop = [], [], 0, []
    for x in Q:
        want = x["pide"] == "verdaderas"
        ops = x["opciones"]; corr = [o for o in ops if o["v"] == want]
        m = max(ops, key=lambda o: len(o["t"]))
        larga += m in corr; prop.append(len(corr) / len(ops))
        lc += [len(o["t"]) for o in corr]; li += [len(o["t"]) for o in ops if o not in corr]
    return 100 * larga / len(Q), 100 * statistics.mean(prop), statistics.mean(lc) / statistics.mean(li)

print("quiz:", len(Q), "pct_larga=%.0f esperado=%.0f ratio=%.2f" % medir(Q))
for x in Q:
    want = x["pide"] == "verdaderas"; ops = x["opciones"]
    m = max(ops, key=lambda o: len(o["t"]))
    print(x["id"], x["pide"][:1], "larga_correcta" if m["v"] == want else "-", [len(o["t"]) * (1 if o["v"] == want else -1) for o in ops])

out = "ASO.addUnit(" + json.dumps(unit, ensure_ascii=False, indent=1) + ");\n"
open("/home/claude/aso2-estudio/data/m5.js", "w", encoding="utf-8").write(out)
