ASO.addUnit({
 "id": 5,
 "titulo": "Sistemas de almacenamiento y seguridad de archivos",
 "corto": "Almacenamiento",
 "fuente": "aaso_mod_5_2026.pdf (56 diapositivas)",
 "peso": 2,
 "intro": "<p>Esta unidad resuelve dónde y cómo guarda los datos un Windows Server 2012 y quién puede usarlos: tipos de disco y de almacenamiento (DAS, NAS, SAN), tolerancia a fallas (RAID, Espacios de Almacenamiento), discos y volúmenes, sistemas de archivos, seguridad de archivos (NTFS, compartidas, herencia, permisos efectivos), versiones previas (shadow copies) e impresión de red.</p><p>Lo que toma la cátedra: <b>RAID 1 y 5, DAS/SAN y Espacios de Almacenamiento</b> en desarrollo (P25-T2 D3), <b>discos básicos vs dinámicos</b> como distractor (MOD MC6e), y <b>permisos NTFS vs carpeta compartida</b> como materia prima de distractores de la cuenta de usuario (P25-T1 MC8b, P25-T2 MC8b, MOD MC6c). Lo demás nunca apareció. El objetivo \"Sistema de Archivos Distribuidos y replicación\" figura en la diapositiva de objetivos pero no tiene ninguna diapositiva: es un hueco del material.</p><p>Para el recuperatorio, empezá por la sección «Lo que dijo el profe en las consultas»: la corrección de la pregunta de RAID del Primer Parcial y lo que explicó sobre DAS y permisos NTFS vs carpeta compartida.</p>",
 "secciones": [
  {
   "id": "m5-sp",
   "titulo": "Lo que dijo el profe en las consultas",
   "estrellas": 3,
   "pags": "consultas dic. 2026",
   "html": "<p>Problema: el recuperatorio va a ser \"muy, muy parecido a lo que fue el primer parcial, corto\" y \"casi con seguridad\" multiple choice. De este módulo el profesor corrigió en la consulta una pregunta real (RAID), comentó dos opciones de la pregunta de cuenta de usuario que dependen de permisos NTFS y de carpeta compartida, y en la consulta general explicó DAS y la diferencia entre permisos NTFS y de carpeta compartida. Todo eso está acá, con sus palabras.</p><p>Regla general que dio: \"todo lo que está preguntado acá, salvo excepciones que les pedí que estudien un poquito, es lo que yo me he cansado de decir en las clases\". Y sobre el formato: como en los exámenes de Microsoft, la pregunta no dice cuántas opciones son correctas, \"porque se supone que ahí es donde vos aplicás, digamos, el máximo de lo que sabés sobre ese punto\". En esta pregunta de RAID había <b>una sola</b>.</p><h4>Primer Parcial: \"¿Cuáles son los objetivos principales de la tecnología RAID en un servidor?\"</h4><p>El enunciado está en plural (\"¿Cuáles…?\") y aun así había una sola correcta. Opciones, en el orden en que las leyó el profesor:</p><div class=\"tbl\"><table><thead><tr><th>Opción del parcial</th><th>¿Correcta?</th><th>Por qué, según el profesor</th></tr></thead><tbody><tr><td>B. \"Combinar discos físicos para proporcionar tolerancia a fallas y, según la configuración, mejorar el rendimiento\"</td><td><b>Sí (la única)</b></td><td>\"El objetivo principal es combinar discos…\" · \"Era la B.\"</td></tr><tr><td>\"Permitir la creación de unidades lógicas de almacenamiento…\" (el resto no se escucha en la grabación; probablemente la A)</td><td>No</td><td>\"Es verdad que vos podés crear unidades lógicas de almacenamiento, pero no necesitás RAID. Podés crear unidades lógicas de almacenamiento sin que sea en RAID, digamos.\"</td></tr><tr><td>\"Combinar discos físicos para proporcionar tolerancia a fallas sabiendo que en todos los casos se pierde el 33%…\" (probablemente la C)</td><td>No</td><td>\"Mentira que en todos los casos se pierde el 33%. En algunos casos se pierde más…\" · \"…en espejo se pierde 50. Y después en otros se pierde menos.\"</td></tr><tr><td>D. \"Combinar discos físicos para proporcionar tolerancia a fallas y permitir la ejecución de snapshot de las particiones para luego restaurarlas en caso de ser necesario.\"</td><td>No</td><td>\"Eso no es verdad, ¿por qué? Porque para hacer snapshot tampoco hace falta tener RAID. Simplemente con tener una unidad… vos tenés tu Windows instalado y le podés hacer snapshot sobre un disco cualquiera.\"</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>Las tres falsas empiezan igual que la correcta (\"Combinar discos físicos para proporcionar tolerancia a fallas…\") y fallan en lo que agregan: un <b>absoluto</b> (\"en todos los casos se pierde el 33%\") o algo <b>verdadero que no es el objetivo del RAID</b> (crear unidades lógicas, hacer snapshots: las dos cosas se hacen sin RAID). La correcta no promete rendimiento siempre: dice \"según la configuración\". Cuando el profesor revisó la respuesta del alumno: \"Ahí era solo la B entonces.\" — \"Era la B.\"</p></div><p>Cuánto se pierde en cada nivel, sacado de la columna de capacidad útil de la tabla de p16 (100 % menos la capacidad útil):</p><div class=\"tbl\"><table><thead><tr><th>Nivel</th><th>Capacidad útil (p16)</th><th>Se pierde</th></tr></thead><tbody><tr><td>RAID 0</td><td>100 %</td><td>0 % (y no protege: \"No Protection\")</td></tr><tr><td>RAID 1, 1E, 10</td><td>50 %</td><td>50 % (\"en espejo se pierde 50\")</td></tr><tr><td>RAID 5, 50</td><td>67 % – 94 %</td><td>de 33 % a 6 %: con más discos se pierde menos</td></tr><tr><td>RAID 5EE, 6, 60</td><td>50 % – 88 %</td><td>de 50 % a 12 %</td></tr></tbody></table></div><p>El 33 % sólo aparece en RAID 5 con el mínimo de 3 discos. Por eso \"en todos los casos\" es falso.</p><div class=\"agregado\"><b>Agregado: contradicción entre lo dicho y la tabla</b><p><b>Para el examen:</b> la correcta es la opción tal como está escrita: \"Combinar discos físicos para proporcionar tolerancia a fallas y, según la configuración, mejorar el rendimiento\". Al leerla, el profesor agregó \"que es el RAID 0\".</p><p><b>Técnicamente:</b> RAID 0 no da tolerancia a fallas. La tabla de p16 lo marca \"No Protection\" con 100 % de capacidad útil: mejora el rendimiento, pero si falla un disco se pierde todo. La opción correcta describe el RAID en general (p15), no el nivel 0. No elijas \"RAID 0\" como respuesta a una pregunta que pida tolerancia a fallas.</p></div><div class=\"agregado\"><b>Agregado</b><p>El \"snapshot\" que nombra el profesor es, en el material de este módulo, lo que hacen las <b>shadow copies</b> (s17): versiones previas guardadas en espacio del mismo volumen, sin requisito de RAID.</p></div><h4>Primer Parcial: cuenta de usuario del dominio (pregunta de M3 con opciones de este módulo)</h4><p>La pregunta completa (\"Encierre con un círculo la o las letras de las afirmaciones que son verdaderas acerca de la cuenta de usuario\", 5 opciones, 3 verdaderas) está en M3 y en la unidad Parcial 1. Dos opciones se resuelven con lo de este módulo:</p><div class=\"tbl\"><table><thead><tr><th>Opción del parcial</th><th>¿Verdadera?</th><th>Lo que dijo el profesor</th></tr></thead><tbody><tr><td>\"Una cuenta de usuario del dominio permite asignar permisos en una carpeta, como así también permite que el usuario pueda iniciar sesión en un servidor de escritorio remoto\"</td><td><b>Sí</b></td><td>\"verdad\"</td></tr><tr><td>\"Una cuenta de usuario del dominio permite asignar permisos NTFS sobre una carpeta, pero no permite asignar permisos de carpeta…\" (compartida, sobre la misma carpeta)</td><td>No</td><td>\"Mentira de aquí a Bolivia. Es grosera esa mentira.\"</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>Sobre una misma carpeta a una cuenta de usuario se le dan permisos NTFS <b>y</b> de carpeta compartida (s10, s11). La forma \"permite X, pero no permite Y\" con Y verdadero la vuelve falsa entera. La misma estructura apareció en parciales anteriores con \"…pero no permite asignar permisos NTFS sobre un archivo\" (P25-T2 MC8b).</p></div><h4>Consulta: permisos NTFS vs permisos de carpeta compartida</h4><p>Un alumno pidió las diferencias. Respuesta del profesor, textual:</p><p>\"Los permisos NTFS se pueden asignar tanto a archivos como a carpetas. Se ejecutan siempre, siempre: estés logueado desde la red o estés logueado localmente. Los permisos de carpeta compartida son permisos que se otorgan solo sobre carpetas que yo quiero compartir para que solo sean accedidas desde la red. Entonces, cuando un usuario se loguea desde la red, se le ejecutan tanto los permisos de carpeta compartida como los permisos NTFS. Y cuando un usuario se loguea localmente, solo se ejecutan los permisos NTFS. De esa manera, digamos, el permiso de carpeta compartida es, insisto, un permiso que se configura sobre una carpeta dándole una puerta de entrada a los usuarios desde la red.\"</p><div class=\"tbl\"><table><thead><tr><th></th><th>Permisos NTFS</th><th>Permisos de carpeta compartida</th></tr></thead><tbody><tr><td>Sobre qué se asignan</td><td>Archivos y carpetas</td><td>Sólo carpetas (las que se comparten)</td></tr><tr><td>Cuándo se aplican</td><td>\"Siempre, siempre\": acceso local y acceso por red</td><td>Sólo en el acceso desde la red</td></tr><tr><td>Usuario que entra por la red</td><td>Se aplican (junto con la compartida; vale el más restrictivo, p38)</td><td>Se aplican (junto con NTFS)</td></tr><tr><td>Usuario que inicia sesión localmente</td><td>Se aplican</td><td>No se aplican</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Distractores que salen directo de esta respuesta: \"los permisos NTFS sólo se aplican localmente\", \"los permisos de carpeta compartida se aplican también al usuario que inicia sesión en el servidor\", \"se puede compartir un archivo\" o \"desde la red sólo rige la compartida\". Todos falsos.</p></div><div class=\"agregado\"><b>Agregado: matiz entre lo dicho y el material</b><p><b>Para el examen:</b> los permisos NTFS \"se ejecutan siempre, siempre\", local o por red.</p><p><b>Técnicamente:</b> existen sólo en volúmenes formateados con NTFS (la definición de p31 lo dice: \"en volúmenes formateados con NTFS\"). En una carpeta de un volumen FAT no hay permisos NTFS y desde la red el único filtro es el de la carpeta compartida. No cambia ninguna respuesta del parcial, porque todos los casos son sobre NTFS.</p></div><p>En la consulta sobre GPO (unidades organizacionales y grupos), ante una pregunta que no se escucha, el profesor remarcó que organizar las cuentas así \"es un beneficio grandísimo cada vez que vos tenés que asignar permisos, privilegios: permisos NTFS o de carpeta compartida, y privilegios a todo nivel\".</p><h4>Consulta: DAS y tolerancia a fallas</h4><p>Un alumno preguntó si, como en un DAS los discos quedan inaccesibles cuando falla el servidor (por ejemplo, un corte de luz), eso significa que no tiene tolerancia a fallas.</p><p>Respuesta del profesor: \"DAS son los discos que están directamente conectados al servidor. Lamentablemente si hay un corte de luz, digamos, esos discos no van a ser accesibles, o si hay… no vayamos a un corte de luz, vayamos a que se rompe la fuente del servidor: lamentablemente queda ahí todo en forma local. La diferencia, si es que en lugar de DAS yo tengo un NAS o tuviese una SAN, es que el sistema de almacenamiento está en otro lugar que no es el servidor, y se me podría quemar tranquilamente la fuente del servidor y todos los demás seguirían accediendo a ese cajón de discos o a ese NAS. En el caso del DAS eso es imposible; eso es lo que se quiere decir.\"</p><p>Ante la repregunta (\"¿No hay ningún tipo de tolerancia a fallos en ese caso, en el DAS?\"): \"Hay tolerancia a fallos: digamos, le puedo poner fuente redundante, le puedo poner RAID, le puedo poner UPS, no hay problema con eso. Lo que se quiere mostrar ahí es que el punto de falla del sistema de almacenamiento y el servidor es el mismo. En cambio, si yo tengo los servidores por un lado y el sistema de almacenamiento en otro lado, el punto de falla puede ser un servidor y todos los demás pueden seguir accediendo al sistema de discos.\"</p><ul><li><b>DAS:</b> almacenamiento y servidor son <b>el mismo punto de falla</b>. Si cae el servidor (fuente, luz), nadie llega a esos discos. Es lo que la diapositiva p9 llama \"sistemas de almacenamiento aislados, ya que se conectan a un único servidor\".</li><li><b>Pero el DAS sí admite tolerancia a fallas:</b> RAID, fuente redundante, UPS.</li><li><b>NAS / SAN:</b> el almacenamiento está en otro lugar; si se quema la fuente de un servidor, los demás siguen accediendo a los discos.</li></ul><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>Falsas probables: \"el DAS no admite ningún mecanismo de tolerancia a fallas\" (absoluto: admite RAID, UPS y fuente redundante); \"con RAID en el DAS los demás servidores siguen accediendo a los discos si cae el servidor\" (RAID protege contra la falla de un disco, no separa el almacenamiento del servidor). Verdadera probable: \"en un DAS el servidor y el sistema de almacenamiento comparten el mismo punto de falla\".</p></div><div class=\"agregado\"><b>Agregado</b><p>Que el almacenamiento esté fuera del servidor no lo vuelve infalible: un NAS es a su vez un equipo que puede fallar. En el material, el \"alto nivel de redundancia\" figura como ventaja de la SAN (p13), no del NAS (p11). Lo que el profesor marca es sólo que, con NAS o SAN, la caída de <b>un servidor</b> no corta el acceso de los demás.</p></div><h4>Otra mención: discos sin RAID en las PC</h4><p>Contando cómo una minera administraba sus equipos con scripts de PowerShell, el profesor aclaró que en las PC y notebooks de los usuarios \"los discos esos tampoco tienen RAID, son los discos de las PC, los discos de las notebooks, un disco normal\": cuando un disco se rompía, entregaban otro con Windows preinstalado y la información se volvía a copiar desde el servidor, donde estaba todo guardado. La tolerancia a fallas con RAID es una decisión del servidor; en los clientes, la protección de los datos es guardarlos en el servidor.</p><h4>Resumen para el recuperatorio</h4><ol><li>Objetivo del RAID: combinar discos para <b>tolerancia a fallas</b> y, <b>según la configuración</b>, rendimiento. Unidades lógicas y snapshots no necesitan RAID.</li><li>Nada de \"en todos los casos\" con la capacidad: espejo pierde 50 %, RAID 5 entre 6 % y 33 %, RAID 0 nada (y no protege).</li><li>DAS = mismo punto de falla que el servidor, pero admite RAID, UPS y fuente redundante.</li><li>NTFS: archivos y carpetas, local y red. Compartida: sólo carpetas, sólo red. Por red se aplican las dos y vale la más restrictiva.</li><li>Una pregunta en plural puede tener una sola correcta.</li></ol>"
  },
  {
   "id": "m5-s1",
   "titulo": "Tipos de discos, buses y performance",
   "estrellas": 1,
   "pags": "p4–8",
   "html": "<p>Antes de armar volúmenes o RAID hay que elegir el disco: a más performance, más costo. La cátedra lo muestra con cuatro diapositivas-imagen de comparación (bus, HDD vs SSD, conectores, mediciones).</p><h4>Performance vs costo (p4)</h4><p>Gráfico \"As performance increases, so does cost\": EIDE (slow) → SATA (slow) → SCSI (~150 IOPS) → SAS (~210 IOPS) → SSD (\"Fast: 1.5mio IPOS\"). La curva de performance sube junto con la de costo.</p><div class=\"agregado\"><b>Agregado</b><p>\"IPOS\" en la diapositiva es un error tipográfico de IOPS (operaciones de entrada/salida por segundo).</p></div><h4>Buses de discos duros (p5)</h4><div class=\"tbl\"><table><thead><tr><th></th><th>IDE/EIDE/PATA</th><th>SATA</th><th>SCSI</th><th>SAS</th></tr></thead><tbody><tr><td>Transmisión</td><td>Paralelo</td><td>Serie</td><td>Paralelo</td><td>Serie</td></tr><tr><td>Velocidad</td><td>ATA-2/3 16 MB/s · ATA-4 33 · ATA-5 66 · ATA-6 100 · ATA-7 133 · ATA-8 166 MB/s</td><td>Sata I 150 · Sata II 300 · Sata III 600 MB/s</td><td>Ultra-2 40/80 · Ultra-3 160 · Ultra-4 320 · Ultra-5 600 MB/s</td><td>SAS-300 3 Gb/s · SAS-600 6 Gb/s · SAS-1200 12 Gb/s</td></tr><tr><td>Dispositivos</td><td>2 por bus (Maestro/Esclavo)</td><td>1 por puerto</td><td>15 (incluida controladora) por puerto</td><td>128 por puerto, hasta 128 puertos</td></tr><tr><td>Plug&Play</td><td>NO</td><td>SI</td><td>(en blanco en la tabla)</td><td>SI</td></tr><tr><td>Dispositivos externos</td><td>NO</td><td>SI, con conector eSata</td><td>SI, conector 60 pines</td><td>SI</td></tr></tbody></table></div><p>PCIe (misma diapositiva): 1.0 (2003) 2,5 GT/s, 8b/10b, x1 = 0,25 GB/s, x16 = 4,00 · 2.0 (2007) 5 GT/s, 8b/10b, x1 = 0,50, x16 = 8,00 · 3.0 (2010) 8 GT/s, 128b/130b, x1 = 0,985, x16 = 15,75 · 4.0 (2017) 16 GT/s, x1 = 1,97, x16 = 31,51 · 5.0 (2019) 32 GT/s, x1 = 3,94, x16 = 63,02 · 6.0 (2022) 64 GT/s, PAM4 + FLIT, x1 ≈ 7,56, x16 ≈ 121 · 7.0 (2025) 128 GT/s, PAM4 + FLIT, x1 ≈ 15,1, x16 ≈ 242. Cada generación duplica la velocidad por carril.</p><h4>HDD vs SSD (p6)</h4><p>Tabla \"para unidades SAS de 10 000 ó 15 000 rpm\":</p><div class=\"tbl\"><table><thead><tr><th>Aspecto</th><th>SSD</th><th>HDD</th></tr></thead><tbody><tr><td>Tiempo de acceso</td><td>0,1 ms (prácticamente no tienen)</td><td>5,5 ~ 8,0 ms</td></tr><tr><td>I/O aleatorio</td><td>al menos 6000 io/s (al menos 15 veces más rápidos)</td><td>hasta 400 io/s</td></tr><tr><td>Confiabilidad</td><td>4 – 10 veces más confiables</td><td>tasa de falla 2 ~ 5 %</td></tr><tr><td>Energía</td><td>2 a 5 watts</td><td>6 a 15 watts (en un servidor grande se ahorran ≈ 100 watts)</td></tr><tr><td>Espera de I/O de CPU</td><td>1 %</td><td>7 % (el SSD deja 6 % extra de CPU)</td></tr><tr><td>Respuesta durante un backup</td><td>por debajo de 20 ms</td><td>hasta 400 ~ 500 ms</td></tr><tr><td>Tiempo de respaldo</td><td>cerca de 6 horas (3 – 5 veces más rápido)</td><td>20 ~ 24 horas</td></tr></tbody></table></div><p>El gráfico de la derecha (Random Throughput en IOPS vs Blocksize de 4 a 256 KB) muestra SSD-Read por encima de SSD-Write, y ambos muy por encima de HDD-Read/HDD-Write; las curvas del SSD caen al crecer el bloque.</p><h4>Conectores de SSD (p7)</h4><p>Cuatro formatos: <b>SATA</b>, <b>PCIe</b> (placa), <b>M.2</b> y <b>U.2</b>.</p><h4>Mediciones HDD, SSHD y SSD (p8)</h4><div class=\"tbl\"><table><thead><tr><th>Dispositivo</th><th>FOB IOPS (4 KiB, 100 % W)</th><th>Response time medio</th></tr></thead><tbody><tr><td>7200 RPM SATA Hybrid 2,5\" 500 GB</td><td>125</td><td>15,55 ms</td></tr><tr><td>15 000 RPM SAS HDD 2,5\" 80 GB</td><td>350</td><td>5,39 ms</td></tr><tr><td>mSATA SSD 32 GB</td><td>18 000</td><td>1,39 ms</td></tr><tr><td>SATA3 SSD 256 GB</td><td>56 986 / 60 090</td><td>0,51 / 0,35 ms</td></tr><tr><td>Enterprise SAS SSD 400 GB</td><td>61 929</td><td>0,05 ms</td></tr><tr><td>Server PCIe SSD 320 GB / 700 GB</td><td>133 560 / 417 469</td><td>0,05 / 0,03 ms</td></tr></tbody></table></div><p>Conclusión de la secuencia: el bus y el tipo de medio definen la performance; las SSD empresariales PCIe están órdenes de magnitud por encima del HDD.</p>"
  },
  {
   "id": "m5-s2",
   "titulo": "DAS, NAS y SAN",
   "estrellas": 2,
   "pags": "p9–14",
   "html": "<p>Problema: ¿dónde viven los discos y quién accede a ellos? Pegados a un servidor (DAS), como un aparato en la LAN que comparte archivos (NAS) o en una red de almacenamiento propia (SAN). Se tomó en P25-T2 D3b: \"Diga qué es un DAS y qué es una SAN\".</p><div class=\"def\"><b>Direct Attached Storage (DAS)</b><p>DAS son discos que se conectan directamente al servidor.</p><span class=\"src\">M5 p9</span></div><ul><li><b>Ventajas:</b> fácil de configurar; solución económica.</li><li><b>Desventajas:</b> son sistemas de almacenamiento aislados, ya que se conectan a un único servidor; son sistemas de almacenamiento lentos.</li></ul><p>Esquema (p10): clientes en la LAN unidos por un Ethernet Switch; los servidores también al switch; debajo de cada servidor, sus \"cajones con discos\" colgados directamente de él (no del switch). Un cliente también tiene su propio cajón con discos.</p><div class=\"def\"><b>Network Attached Storage (NAS)</b><p>NAS es un dispositivo de almacenamiento que está conectado directamente a la red Ethernet y es accedido lógicamente como un recurso compartido.</p><span class=\"src\">M5 p11</span></div><ul><li><b>Ventajas:</b> bajo costo; fácil de configurar.</li><li><b>Desventajas:</b> baja performance de acceso; no es escalable.</li><li>\"NAS ofrece una alternativa de almacenamiento centralizado a un precio accesible\".</li></ul><p>Diagrama de p11: NAS Device → Local Area Network (Ethernet) → <b>File-level access (CIFS, NFS)</b> → File Server. Esquema de p12: el \"NAS Storage Server\" se enchufa al mismo Ethernet Switch que los clientes y los servidores.</p><div class=\"def\"><b>Storage Area Network (SAN)</b><p>SAN ofrece una muy alta disponibilidad, flexibilidad y perfomance. El sistema de almacenamiento puede ser implementado utilizando Fibra o iSCSI.</p><span class=\"src\">M5 p13</span></div><ul><li><b>Ventajas:</b> tiempos de acceso rápido; fácilmente expandible; almacenamiento centralizado; alto nivel de redundancia.</li><li><b>Desventajas:</b> dispositivos de mayor costo; administración más costosa.</li></ul><p>Diagrama de p13: dos Servers conectados con flechas cruzadas a dos Switches, y éstos a los discos (cada servidor llega a los discos por más de un camino). Esquema de p14: clientes y servidores en la LAN (Ethernet Switch); debajo de los servidores, un <b>FC Switch</b> que los une con el \"Almacenamiento Fiber Channel\"; aparte, un \"Almacenamiento iSCSI\" conectado a la red Ethernet.</p><div class=\"agregado\"><b>Agregado</b><p>La diapositiva no da una definición formal de SAN, sólo sus propiedades. Para responder \"qué es una SAN\": es una red dedicada de almacenamiento que conecta varios servidores con un almacenamiento compartido; los servidores acceden a nivel de bloque (ven los volúmenes como si fueran discos locales), a diferencia del NAS, que entrega archivos (file-level). Fiber Channel e iSCSI son las dos tecnologías de transporte que nombra la diapositiva.</p></div><h4>Comparación</h4><div class=\"tbl\"><table><thead><tr><th></th><th>DAS</th><th>NAS</th><th>SAN</th></tr></thead><tbody><tr><td>Qué es (diapositiva)</td><td>Discos conectados directamente al servidor</td><td>Dispositivo conectado a la red Ethernet, accedido como recurso compartido</td><td>Almacenamiento de muy alta disponibilidad, flexibilidad y performance (Fibra o iSCSI)</td></tr><tr><td>Conexión en el esquema</td><td>Cajón de discos colgado de cada servidor</td><td>Al Ethernet Switch de la LAN</td><td>FC Switch (Fiber Channel) o red Ethernet (iSCSI)</td></tr><tr><td>Acceso</td><td>Local del servidor</td><td>File-level (CIFS, NFS)</td><td>Fibra o iSCSI</td></tr><tr><td>Ventajas</td><td>Fácil de configurar · económico</td><td>Bajo costo · fácil de configurar · centralizado a precio accesible</td><td>Acceso rápido · fácilmente expandible · centralizado · alta redundancia</td></tr><tr><td>Desventajas</td><td>Aislado (un único servidor) · lento</td><td>Baja performance de acceso · no escalable</td><td>Mayor costo de dispositivos · administración más costosa</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>En P25-T2 D3b piden \"qué es un DAS y qué es una SAN\": sin ventajas, desventajas y un ejemplo la respuesta queda incompleta y vale cero. En múltiple choice, el distractor típico cruza atributos: \"el NAS es escalable\" (es la SAN la fácilmente expandible), \"el DAS es fácil de configurar, como así también de alta redundancia\" (la redundancia es de la SAN).</p></div><div class=\"ej\"><b>Ejemplo</b><p>Una PyME con un único servidor de archivos le agrega un cajón de discos por SAS: DAS. Una oficina que quiere un repositorio centralizado barato al que accedan todos por la red: NAS (CIFS/NFS). Un cluster de servidores de bases de datos que necesita alta redundancia y acceso rápido a un almacenamiento compartido: SAN con FC Switch o iSCSI.</p></div>"
  },
  {
   "id": "m5-s3",
   "titulo": "RAID y niveles de RAID",
   "estrellas": 2,
   "pags": "p15–16",
   "html": "<p>Problema: un disco solo es lento y, si se rompe, se pierden los datos. RAID junta varios discos para ganar tolerancia a fallas y performance. Tomado en P25-T2 D3a: \"Diga qué es un RAID. Desarrolle RAID 1 y RAID 5\".</p><div class=\"def\"><b>Redundant Array of Independent Disk (RAID)</b><p>RAID combina múltiples discos en una única unidad lógica para proveer tolerancia a fallas y perfomance.</p><span class=\"src\">M5 p15</span></div><ul><li>RAID provee tolerancia a fallas a través de la tecnología de <b>Espejado de Disco</b> e <b>Información de Paridad</b>.</li><li>RAID puede mejorar la performance dividiendo las operaciones de I/O en múltiples discos en forma simultánea.</li><li>RAID puede ser configurado usando diferentes niveles.</li><li>RAID <b>no debería reemplazar</b> los sistemas de backup en los servidores.</li></ul><h4>Tabla de niveles (p16, \"RAID Level Comparison\", transcripta)</h4><div class=\"tbl\"><table><thead><tr><th>Nivel</th><th>Mín. discos</th><th>Protección</th><th>Lectura</th><th>Escritura</th><th>Lect. degradada</th><th>Escr. degradada</th><th>Capacidad útil</th><th>Aplicaciones típicas</th></tr></thead><tbody><tr><td>RAID 0</td><td>2</td><td>No Protection</td><td>High</td><td>High</td><td>N/A</td><td>N/A</td><td>100 %</td><td>High end workstations, data logging, real-time rendering, very transitory data</td></tr><tr><td><b>RAID 1</b></td><td>2</td><td>Single-drive failure</td><td>High</td><td>Medium</td><td>Medium</td><td>High</td><td>50 %</td><td>Operating system, transaction databases</td></tr><tr><td>RAID 1E</td><td>3</td><td>Single-drive failure</td><td>High</td><td>Medium</td><td>High</td><td>High</td><td>50 %</td><td>Operating system, transaction databases</td></tr><tr><td><b>RAID 5</b></td><td>3</td><td>Single-drive failure</td><td>High</td><td>Low</td><td>Low</td><td>Low</td><td>67 % – 94 %</td><td>Data warehousing, web serving, archiving</td></tr><tr><td>RAID 5EE</td><td>4</td><td>Single-drive failure</td><td>High</td><td>Low</td><td>Low</td><td>Low</td><td>50 % – 88 %</td><td>Data warehousing, web serving, archiving</td></tr><tr><td>RAID 6</td><td>4</td><td>Two-drive failure</td><td>High</td><td>Low</td><td>Low</td><td>Low</td><td>50 % – 88 %</td><td>Data archive, backup to disk, high availability solutions, servers with large capacity requirements</td></tr><tr><td>RAID 10</td><td>4</td><td>Up to one disk failure in each sub-array</td><td>High</td><td>Medium</td><td>High</td><td>High</td><td>50 %</td><td>Fast databases, application servers</td></tr><tr><td>RAID 50</td><td>6</td><td>Up to one disk failure in each sub-array</td><td>High</td><td>Medium</td><td>Medium</td><td>Medium</td><td>67 % – 94 %</td><td>Large databases, file servers, application servers</td></tr><tr><td>RAID 60</td><td>8</td><td>Up to two disk failures in each sub-array</td><td>High</td><td>Medium</td><td>Medium</td><td>Low</td><td>50 % – 88 %</td><td>Data archive, backup to disk, high availability solutions, servers with large capacity requirements</td></tr></tbody></table></div><h4>RAID 1 y RAID 5 según la tabla</h4><div class=\"tbl\"><table><thead><tr><th></th><th>RAID 1</th><th>RAID 5</th></tr></thead><tbody><tr><td>Mínimo de discos</td><td>2</td><td>3</td></tr><tr><td>Protección</td><td>Falla de un disco</td><td>Falla de un disco</td></tr><tr><td>Lectura / escritura</td><td>Alta / media</td><td>Alta / baja</td></tr><tr><td>Degradado (lect. / escr.)</td><td>Media / alta</td><td>Baja / baja</td></tr><tr><td>Capacidad útil</td><td>50 %</td><td>67 % – 94 %</td></tr><tr><td>Uso típico</td><td>Sistema operativo, bases de datos transaccionales</td><td>Data warehousing, web serving, archiving</td></tr></tbody></table></div><div class=\"agregado\"><b>Agregado</b><p>La diapositiva dice que RAID usa espejado y paridad, pero no dice qué nivel usa cada uno. Para desarrollar RAID 1 y RAID 5 hace falta esto: <b>RAID 1 (espejado)</b> escribe cada dato idéntico en dos discos; si uno falla, el otro tiene la copia completa (por eso aprovecha el 50 %). <b>RAID 5 (striping con paridad distribuida)</b> reparte los datos en bandas entre todos los discos y agrega un bloque de paridad por banda, rotando el disco que la guarda; si falla un disco, sus datos se reconstruyen con los demás y la paridad. Se pierde la capacidad de un disco: con 3 discos queda el 67 %, y con más discos se acerca al 94 % de la tabla. Escribe lento porque cada escritura recalcula la paridad. <b>RAID 0</b> es striping sin paridad: rápido y sin protección.</p></div><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>En múltiple choice los números de la tabla son la materia prima: mínimo de discos (RAID 6 pide 4, no 3; RAID 60 pide 8), capacidad (RAID 5 no es 50 %) y tolerancia (RAID 6 tolera dos discos, RAID 5 uno). La frase \"RAID no debería reemplazar el backup\" suele aparecer invertida en una cláusula compuesta (\"…mejora la performance, por lo que reemplaza al backup\").</p></div><div class=\"ej\"><b>Ejemplo</b><p>Servidor con el sistema operativo en dos discos en RAID 1: si uno muere, el servidor sigue arrancando desde el otro. Servidor web con 4 discos de 1 TB en RAID 5: quedan 3 TB útiles (75 %, dentro del rango 67–94 %), sobrevive a la falla de un disco, pero las escrituras son lentas. En los dos casos se sigue haciendo backup.</p></div>"
  },
  {
   "id": "m5-s4",
   "titulo": "Formato de tabla de partición: MBR y GPT",
   "estrellas": 1,
   "pags": "p17",
   "html": "<p>Problema: al inicializar un disco hay que elegir cómo se registran sus particiones, y eso limita cuántas puede tener y qué tamaño de disco se puede aprovechar.</p><div class=\"tbl\"><table><thead><tr><th></th><th>MBR</th><th>GPT</th></tr></thead><tbody><tr><td>Qué es</td><td>Formato de Tabla de Partición estándar que nació a principios de los años 80</td><td>Formato de Tabla de Partición sucesor de MBR</td></tr><tr><td>Particiones primarias por drive</td><td>Hasta 4</td><td>Hasta 128</td></tr><tr><td>Tamaño de disco particionable</td><td>Hasta 2 TB</td><td>Hasta 18 EB</td></tr></tbody></table></div><p>En el TP5 (Ejercicio 1) el disco nuevo se inicializa como GPT (GUID Partition Table) desde Computer Management → Disk Management.</p><div class=\"ej\"><b>Ejemplo</b><p>Un disco de 4 TB inicializado con MBR sólo deja usar 2 TB; con GPT se usa entero y se pueden crear más de 4 particiones primarias.</p></div>"
  },
  {
   "id": "m5-s5",
   "titulo": "Discos básicos y dinámicos; volumen de sistema y de booteo",
   "estrellas": 2,
   "pags": "p18–19",
   "html": "<p>Problema: un disco puede quedarse con particiones simples o permitir volúmenes más flexibles. Ese es el corte entre disco básico y dinámico, y el MOD (MC6e) lo usa como distractor.</p><div class=\"def\"><b>Discos básicos</b><p>Discos inicializados para un almacenamiento básico. El almacenamiento por defecto de Windows.</p><span class=\"src\">M5 p18</span></div><div class=\"def\"><b>Discos dinámicos</b><p>Pueden ser modificados sin reinicializar Windows. Proveer diferentes opciones para la configuración de los volúmenes.</p><span class=\"src\">M5 p18</span></div><div class=\"tbl\"><table><thead><tr><th></th><th>Disco básico</th><th>Disco dinámico</th></tr></thead><tbody><tr><td>Qué es</td><td>Inicializado para almacenamiento básico</td><td>Disco que se puede modificar sin reinicializar Windows</td></tr><tr><td>¿Es el almacenamiento por defecto?</td><td>Sí</td><td>No</td></tr><tr><td>Opciones de volúmenes</td><td>Almacenamiento básico (en la captura de p19 aparecen como Layout \"Partition\")</td><td>Diferentes opciones de configuración de volúmenes (en p19: Simple, Spanned, Striped, Mirror)</td></tr><tr><td>Cambios</td><td>—</td><td>Sin reinicializar Windows</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>MOD MC6e (falsa): \"los discos básicos pueden ser usados para configurar distintos tipos de volúmenes y representan el almacenamiento por defecto en Windows\". La segunda mitad es verdadera, la primera es el atributo de los dinámicos. Como la afirmación entera tiene que ser verdadera, es falsa. Ojo también con la inversa: \"los dinámicos son el almacenamiento por defecto\" es falsa.</p></div><h4>Volúmenes que se deben crear (p18)</h4><ul><li><b>Volumen de Sistema:</b> donde se almacenan los archivos que son requeridos para cargar el Sistema Operativo.</li><li><b>Volumen de Booteo:</b> donde se almacenan los demás archivos del Sistema Operativo Windows (<code>%systemroot%/system32</code>).</li></ul><p>Los nombres son contraintuitivos y la cátedra puede cruzarlos: el de <i>sistema</i> carga el SO; el de <i>booteo</i> tiene <code>system32</code>.</p><div class=\"agregado\"><b>Agregado</b><p>En Windows la ruta se escribe con barra invertida: <code>%systemroot%\\system32</code>. La diapositiva usa \"/\".</p></div><h4>Administrar volúmenes y discos (p19, captura de Computer Management → Disk Management)</h4><p>Lista de volúmenes con columnas Volume, Layout, Type, File System, Status, Capacity, Free Space: \"copy of C (I:)\" Partition/Basic/NTFS; \"Mirror Volume (J:)\" Mirror/Dynamic; \"Simple Volume (E:)\" Simple/Dynamic; \"Spanned volume\" Spanned/Dynamic; \"Stripped volume\" Striped/Dynamic; \"System (G:)\" Partition/Basic, Healthy (System). Abajo, Disk 0, Disk 1 y Disk 2 marcados como <b>Dynamic</b>, con volúmenes que se reparten entre varios discos. Leyenda: Unallocated, Primary partition, Simple volume, Spanned volume, Striped volume, Mirrored.</p><div class=\"agregado\"><b>Agregado</b><p>Qué es cada tipo de volumen dinámico (la diapositiva sólo los muestra): <b>simple</b> usa espacio de un solo disco; <b>spanned</b> (distribuido) junta espacio de varios discos uno detrás del otro; <b>striped</b> (seccionado) reparte los datos entre varios discos en paralelo, como RAID 0; <b>mirror</b> (reflejado) duplica los datos en dos discos, como RAID 1.</p></div><div class=\"ej\"><b>Ejemplo</b><p>En la captura de p19, el Mirror Volume (J:) ocupa 1000 MB en Disk 1 y otros 1000 MB en Disk 2: un volumen así sólo se puede armar porque los discos son dinámicos.</p></div>"
  },
  {
   "id": "m5-s6",
   "titulo": "Sistemas de archivos: FAT, NTFS y ReFS",
   "estrellas": 1,
   "pags": "p20–22",
   "html": "<p>Problema: el sistema de archivos define qué se puede hacer sobre el volumen: tamaño máximo, seguridad con ACLs, auditoría, corrección de errores.</p><div class=\"tbl\"><table><thead><tr><th>Sistema</th><th>Qué provee (p20)</th></tr></thead><tbody><tr><td>FAT</td><td>Sistema de archivo básico · limitaciones en el tamaño de la partición · FAT32 permite discos más grandes · exFAT es desarrollado para discos flash</td></tr><tr><td>NTFS</td><td>Metadata · Auditoría · Seguridad (ACL´s y Encriptación)</td></tr><tr><td>ReFS</td><td>Compatibilidad con NTFS · mejoras en la verificación y corrección de errores · soporta grandes archivos, directorios y volúmenes</td></tr></tbody></table></div><div class=\"def\"><b>ReFS</b><p>ReFS es un nuevo sistema de archivo que esta construido en forma nativa en Windows Server 2012.</p><span class=\"src\">M5 p21</span></div><p>Incluye:</p><ul><li>Integridad de Metadatos con checksum.</li><li>Integridad de Stream con integridad de datos de usuario.</li><li>Grandes tamaños de archivos, volúmenes y directorios.</li><li>Soporte para \"storage polling\" y virtualización.</li><li>\"Data striping\" para mejorar la performance y la redundancia.</li><li>\"Disk scrubbing\" para proteger los datos contra los errores inesperados de disco.</li><li>\"Resiliency\" para implementar recuperación ante corrupciones.</li><li>\"Shared Storage Pools\" para brindar tolerancia a fallas y balance de cargas.</li></ul><div class=\"agregado\"><b>Agregado</b><p>\"storage polling\" es casi seguro un error tipográfico de <i>storage pooling</i> (los pools de Espacios de Almacenamiento).</p></div><h4>NTFS vs ReFS (p22, diagrama)</h4><p>Un Scrubber revisa dos volúmenes de datos montados sobre Mirror Spaces de un mismo Storage Pool:</p><div class=\"tbl\"><table><thead><tr><th></th><th>NTFS</th><th>ReFS</th></tr></thead><tbody><tr><td>Qué verifica el Scrubber</td><td>Que todas las copias se puedan leer (\"verifies all copies can be read\")</td><td>Los checksums de todas las copias, y autocorrige si hace falta</td></tr><tr><td>Ante una falla</td><td>\"On media failure, NTFS will get an alternate copy of the data\"</td><td>\"If corruption detected, trigger auto-correct and return a healthy copy of the data\"</td></tr></tbody></table></div><p>Diferencia práctica que vuelve en p24: los volúmenes ReFS sólo se pueden extender, no encoger.</p><div class=\"ej\"><b>Ejemplo</b><p>En el TP5 se crean dos volúmenes simples en el mismo disco GPT: G: en NTFS y H: en ReFS. Y el volumen del pool espejado (J:) también se formatea en ReFS.</p></div>"
  },
  {
   "id": "m5-s7",
   "titulo": "Enlaces y puntos de montaje",
   "estrellas": 1,
   "pags": "p23",
   "html": "<p>Problema: las letras de unidad se terminan, y agregar un disco con otra letra rompe la estructura de carpetas que ya usan los usuarios.</p><div class=\"def\"><b>Punto de montaje</b><p>El punto de montaje es una referencia a una ubicación sobre un disco que habilita al Sistema Operativo Windows acceder a recursos de disco.</p><span class=\"src\">M5 p23</span></div><p>Se deben usar puntos de montaje:</p><ul><li>Para montar volúmenes o discos como carpetas en lugar de usar letras para identificar un drive.</li><li>Cuando no se tienen letras de drive disponibles para crear nuevos volúmenes.</li><li>Para adicionar espacio en disco sin cambiar la estructura de carpetas.</li></ul><div class=\"def\"><b>Archivo enlazado (link file)</b><p>Un archivo enlazado (link file) contiene una referencia a otro archivo o directorio.</p><span class=\"src\">M5 p23</span></div><p>Opciones de enlace: <b>enlace a archivo simbólico</b> y <b>enlace a directorio simbólico</b>.</p><p>En el esquema de Espacios de Almacenamiento (p29) aparecen volúmenes montados como carpetas: <code>C:\\Share\\Folder1</code> y <code>C:\\Share\\Folder2</code>, al lado de volúmenes con letra (S:, T:).</p><div class=\"ej\"><b>Ejemplo</b><p>La carpeta <code>C:\\Share\\Folder1</code> se queda sin lugar: se monta ahí un volumen nuevo. Los usuarios siguen entrando por la misma ruta, sin una letra nueva y sin que cambie la estructura de carpetas.</p></div>"
  },
  {
   "id": "m5-s8",
   "titulo": "Extender y encoger volúmenes",
   "estrellas": 1,
   "pags": "p24",
   "html": "<p>Problema: las necesidades de espacio cambian y hace falta redimensionar un volumen sin reformatearlo.</p><p>Se puede cambiar el tamaño de los volúmenes NTFS a partir de Windows Server 2008 y Windows Vista. Siempre hay que considerar:</p><div class=\"tbl\"><table><thead><tr><th>Sistema de archivos / situación</th><th>¿Extender?</th><th>¿Encoger?</th></tr></thead><tbody><tr><td>NTFS</td><td>Sí</td><td>Sí</td></tr><tr><td>ReFS</td><td>Sí</td><td>No (\"sólo pueden ser extendidos\")</td></tr><tr><td>FAT / FAT32 / exFAT</td><td>No</td><td>No (no pueden ser cambiados de tamaño)</td></tr><tr><td>Archivos inamovibles (p. ej. el archivo de paginación)</td><td>—</td><td>Sólo hasta el tamaño de esos archivos</td></tr><tr><td>Clusters con fallas</td><td>—</td><td>No se podrá encoger la partición</td></tr></tbody></table></div><div class=\"ej\"><b>Ejemplo</b><p>TP5, Ejercicio 2: el Volume1 (G:, NTFS) de 4000 MB se encoge a 3000 MB con Shrink Volume, y el Volume2 (H:, ReFS) se extiende a 2000 MB. Al revés (encoger el ReFS) no se puede.</p></div>"
  },
  {
   "id": "m5-s9",
   "titulo": "Espacios de Almacenamiento (Storage Spaces)",
   "estrellas": 2,
   "pags": "p25–30",
   "html": "<p>Problema: juntar discos heterogéneos (distinto tipo, tamaño y bus) en un solo depósito y crear desde ahí discos virtuales con tolerancia a fallas, sin depender de una controladora RAID. Tomado en P25-T2 D3c: \"Espacios de Almacenamiento: descríbalos en forma completa\". Las seis diapositivas son imagen.</p><div class=\"def\"><b>Espacios de almacenamiento</b><p>Los espacios de almacenamiento se usan para agregar cualquier tipo y tamaño de disco físico al pool de almacenamiento, para luego crear discos virtuales de alta disponibilidad, a partir de los pools de almacenamiento definidos.</p><span class=\"src\">M5 p25</span></div><p>Para crear un disco virtual es necesario:</p><ul><li>Uno o más discos físicos.</li><li>Un pool de discos que incluya los discos físicos.</li><li>Virtual Drives que son creados con los discos del pool de almacenamiento.</li><li>Drives de discos que están basados en los virtual drives.</li></ul><p>\"Los drives virtuales no son considerados virtual hard disk (VHDs). Deben ser considerados como drive en el administrador de discos.\"</p><p>Pila de capas (p25, de abajo hacia arriba): <b>Physical Disks → Storage Pool → Virtual Disk → Disk Drive</b>.</p><h4>Crear el pool (p26, New Storage Pool Wizard)</h4><p>Pasos: Before You Begin → Storage Pool Name → Physical Disks → Confirmation → Results. En \"Select physical disks for the storage pool\" se eligen los discos \"and choose whether any disks should be allocated as <b>hot spares</b> that replace failed disks\". En el ejemplo el pool mezcla discos con bus SATA (466 GB), USB (112 GB) y File Backed Virtual (20 TB, 20 GB), con Allocation \"Automatic\" o \"Hot Spare\". Al pie: \"Selecting these disks will create a local pool\".</p><h4>Crear el disco virtual (p27, New Virtual Disk Wizard)</h4><p>Pasos: Before You Begin → Storage Pool → Virtual Disk Name → <b>Storage Layout</b> → <b>Provisioning</b> → Size → Confirmation → Results. En la confirmación del ejemplo: Subsystem Storage Spaces; Storage pool name \"iSCSI Storage Pool for DPM\"; Storage layout <b>Parity</b>; Provisioning type <b>Fixed</b>; Requested size \"Maximum capacity of the storage pool\". Rótulo: \"Virtual disk created inside the storage pool\".</p><h4>Administrar el disco virtual (p28)</h4><p>Panel VIRTUAL DISKS (Pool1 on SS1): Space1, Layout <b>Mirror</b>, Provisioning Fixed, 3,00 GB. Columnas: Name, Status, Layout, Provisioning, Capacity, Allocated, Volume, Clustered, Tiered, Write-Back Cache, Attached. Menú contextual: New Volume…, Repair Virtual Disk, Detach Virtual Disk, Mask or Unmask Virtual Disk…, Extend Virtual Disk…, Delete Virtual Disk, Properties.</p><h4>Esquema completo (p29)</h4><ul><li>Un Server con dos pools. <b>Pool1</b> mezcla 3 SSD y varios HDD; se le agregan dos HDD más (\"Added space\") y ese espacio llega al pool, al VDisk2 y al volumen S:.</li><li>Sobre Pool1 hay dos discos virtuales: VDisk1 (volumen <code>C:\\Share\\Folder1</code>) y VDisk2 (volumen S:).</li><li><b>Pool2</b> tiene 8 HDD y un único VDisk3 con <b>dos volúmenes</b> (T: y <code>C:\\Share\\Folder2</code>). Queda \"Unused space in Pool2\".</li></ul><p>Lo que se lee del esquema: un pool admite discos de distinto tipo; crece agregando discos; un disco virtual puede tener más de un volumen; un volumen puede tener letra o estar montado en una carpeta; puede quedar espacio del pool sin asignar.</p><h4>Opciones de administración avanzada (p30)</h4><p>\"La administración básica de los espacios de almacenamiento se puede hacer desde el administrador de discos. Una administración avanzada requiere el uso de comandos de Windows PowerShell.\"</p><div class=\"tbl\"><table><thead><tr><th>Cmdlet (textual)</th><th>Descripción de la cátedra</th></tr></thead><tbody><tr><td><code>Get-StoragePool</code></td><td>Lista los pools de almacenamiento</td></tr><tr><td><code>Repair-VirtualDisk</code></td><td>Repara discos virtuales</td></tr><tr><td><code>Get-PhysicalDisk | Where{$_.HealthStatus -ne “Healthy”}</code></td><td>Lista los discos físicos con fallas</td></tr><tr><td><code>Reset-PhysicalDisk</code></td><td>Remueve un disco físico de un pool de almacenamiento</td></tr><tr><td><code>Get-VirtualDisk | Get-PhysicalDisk</code></td><td>Lista los discos físicos utilizados por un virtual disk</td></tr></tbody></table></div><div class=\"agregado\"><b>Agregado</b><p>Duda de fidelidad: en PowerShell, <code>Reset-PhysicalDisk</code> restablece el estado de un disco físico; el cmdlet que lo quita de un pool es <code>Remove-PhysicalDisk</code>. Para el examen, citá la descripción de la cátedra.</p></div><div class=\"agregado\"><b>Agregado</b><p>Qué significan los valores de los asistentes (las capturas los muestran sin explicarlos): Storage Layout <b>Mirror</b> guarda copias de los datos en más de un disco del pool (equivale al espejado de RAID 1); <b>Parity</b> guarda datos más paridad (equivale a RAID 5); también existe <b>Simple</b>, sin redundancia. Provisioning <b>Fixed</b> reserva todo el tamaño al crear el disco virtual; <b>Thin</b> (el que usa el TP5) va tomando espacio del pool a medida que se escribe. Un hot spare queda en reserva y entra en uso cuando falla un disco del pool.</p></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>\"Descríbalos en forma completa\" exige: definición textual, las cuatro cosas que hacen falta para crear un disco virtual, la pila de capas, que los drives virtuales no son VHD, hot spare, layout (Mirror/Parity) y provisioning (Fixed/Thin), cómo se administran (consola básica vs PowerShell avanzado) y un ejemplo. En múltiple choice, la trampa probable es \"los drives virtuales son VHD\" o \"sólo admiten discos del mismo tipo\".</p></div><div class=\"ej\"><b>Ejemplo</b><p>TP5, Ejercicio 3: 3 discos de 20 GB → File and Storage Services → Storage Pools → pool \"StoragePool\" con los 3 discos → disco virtual \"Espejado\", Storage Layout Mirror, Provisioning Thin, 20 GB → volumen J: en ReFS. Se saca un disco: los datos siguen accesibles y el pool muestra una advertencia. Se agrega un disco nuevo con Add Physical Disk, se quita el fallado con Remove Disk y la advertencia desaparece.</p></div>"
  },
  {
   "id": "m5-s10",
   "titulo": "Permisos NTFS: características y precedencia",
   "estrellas": 2,
   "pags": "p31",
   "html": "<p>Problema: decidir quién puede hacer qué con cada archivo y carpeta del volumen, y qué gana cuando dos permisos se contradicen.</p><div class=\"def\"><b>Permisos NTFS</b><p>Los permisos NTFS permiten controlar el acceso a los archivos y carpetas en volúmenes formateados con NTFS.</p><span class=\"src\">M5 p31</span></div><p>Características:</p><ul><li>Son configurados en los <b>archivos y carpetas</b>.</li><li>Pueden configurarse como \"permitir\" o \"denegar\".</li><li>Se heredan de las carpetas padres.</li></ul><h4>Precedencia en caso de conflicto</h4><ol><li>Permiso \"denegar\" explícito</li><li>Permiso \"permitir\" explícito</li><li>Permiso \"denegar\" heredado</li><li>Permiso \"permitir\" heredado</li></ol><p>Consecuencia que se suele errar: un <b>permitir explícito le gana a un denegar heredado</b>. No es \"cualquier denegar gana\"; lo explícito va antes que lo heredado.</p><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>P25-T2 MC8b (falsa): la cuenta de usuario \"permite asignar permisos NTFS sobre una carpeta, pero no permite asignar permisos NTFS sobre un archivo\". Según p31 los permisos NTFS se configuran en archivos <b>y</b> carpetas, así que la segunda cláusula la invalida.</p></div><div class=\"ej\"><b>Ejemplo</b><p>Sobre <code>C:\\Data</code> el grupo Ventas tiene \"denegar escritura\" heredado. En <code>C:\\Data\\Ventas</code> se le da \"permitir Modify\" explícito. Por precedencia (2 antes que 3), en esa subcarpeta Ventas puede modificar.</p></div>"
  },
  {
   "id": "m5-s11",
   "titulo": "Carpetas compartidas y sus permisos",
   "estrellas": 2,
   "pags": "p32–33",
   "html": "<p>Problema: los permisos NTFS protegen el archivo en el disco, pero para que alguien llegue desde la red la carpeta tiene que estar compartida, y el recurso compartido tiene sus propios permisos.</p><div class=\"def\"><b>Carpetas compartidas</b><p>Carpetas compartidas son carpetas a las cuales se les permite ser accedidas desde la red.</p><span class=\"src\">M5 p32</span></div><ul><li>Las carpetas pueden ser compartidas, <b>no así los archivos</b>.</li><li>Para acceder se escribe el camino UNC:<pre class=\"cmd\">\\\\nombre_servidor\\nombrecompartido\n\\\\nombre _servidor\\nombrecompartido$ (para ocultar)</pre></li></ul><p>El <code>$</code> va al final del <b>nombre compartido</b> y oculta el recurso.</p><div class=\"agregado\"><b>Agregado</b><p>La diapositiva tiene un espacio de más en la segunda línea (\"nombre _servidor\"); es <code>\\\\nombre_servidor\\nombrecompartido$</code>. Un recurso con $ no aparece al explorar el servidor, pero se accede igual escribiendo el camino completo.</p></div><h4>Permisos de carpeta compartida (p33, capturas)</h4><p>Recorrido: Properties de la carpeta → pestaña <b>Sharing</b> → <b>Advanced Sharing…</b> → \"Share this folder\" (Share name, \"Limit the number of simultaneous users to\", Comments, botones <b>Permissions</b> y Caching) → ventana \"Permissions for …\" (Share Permissions). Ahí se agregan grupos o usuarios y se marcan, con Allow o Deny, tres permisos: <b>Full Control</b>, <b>Change</b> y <b>Read</b>. En la captura, Domain Users tiene Read en Allow.</p><div class=\"tbl\"><table><thead><tr><th></th><th>Permisos de carpeta compartida</th><th>Permisos NTFS</th></tr></thead><tbody><tr><td>Dónde se configuran</td><td>Advanced Sharing → Permissions (pestaña Sharing)</td><td>Pestaña Security (Edit / Advanced)</td></tr><tr><td>Sobre qué</td><td>Sólo carpetas (los archivos no se comparten)</td><td>Archivos y carpetas</td></tr><tr><td>Cuándo aplican</td><td>Al acceder desde la red</td><td>Siempre que el volumen sea NTFS</td></tr><tr><td>Permisos</td><td>Full Control · Change · Read</td><td>Full control · Modify · Read &amp; execute · List folder contents · Read · Write (+ primitivos)</td></tr></tbody></table></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>P25-T1 MC8b (falsa): la cuenta de usuario \"permite asignar permisos NTFS sobre una carpeta, pero no permite asignar permisos de carpeta compartida sobre la misma carpeta\". Sobre una misma carpeta se le pueden dar al usuario los dos tipos de permiso; la cláusula \"pero no\" la vuelve falsa.</p></div><div class=\"ej\"><b>Ejemplo</b><p>TP5: <code>C:\\Data</code> se comparte por Advanced Sharing con <b>Change</b> para NOAXX\\Authenticated Users, y los clientes entran por <code>\\\\SRVXX\\Data</code>. Si se la compartiera como <code>Data$</code>, no aparecería al explorar <code>\\\\SRVXX</code>.</p></div>"
  },
  {
   "id": "m5-s12",
   "titulo": "Permisos NTFS estándar y primitivos",
   "estrellas": 1,
   "pags": "p34–35",
   "html": "<p>Problema: los permisos estándar cubren los casos comunes. Cuando hace falta algo más fino (por ejemplo, poder crear archivos pero no borrarlos) se usan los primitivos, que son las piezas con las que se arman los estándar.</p><h4>Estándar (p34, pestaña Security de \"Test Properties\")</h4><p>\"Group or user names\": SYSTEM, AJones, Administrator, Administrators. Botón <b>Edit…</b> para cambiarlos. Para AJones, en columnas Allow / Deny: <b>Full control</b>, <b>Modify</b>, <b>Read &amp; execute</b> (✓), <b>List folder contents</b> (✓), <b>Read</b> (✓), <b>Write</b>. Botón <b>Advanced</b> \"for special permissions or advanced settings\".</p><h4>Primitivos (p35, \"Permission Entry for Home\")</h4><p>Name: Authenticated Users · Apply onto: <b>This folder only</b>. Lista con Allow / Deny: Full Control · Traverse Folder / Execute File (✓) · List Folder / Read Data (✓) · Read Attributes (✓) · Read Extended Attributes (✓) · Create Files / Write Data · Create Folders / Append Data · Write Attributes · Write Extended Attributes · Delete Subfolders and Files · Delete · Read Permissions (✓) · Change Permissions (la lista sigue cortada por el scroll). Casilla \"Apply these permissions to objects and/or containers within this container only\" y botón Clear All.</p><div class=\"tbl\"><table><thead><tr><th></th><th>Estándar</th><th>Primitivos</th></tr></thead><tbody><tr><td>Dónde</td><td>Pestaña Security</td><td>Advanced → Permission Entry</td></tr><tr><td>Granularidad</td><td>6 permisos agrupados</td><td>Acciones individuales (leer atributos, crear archivos, borrar…)</td></tr><tr><td>Ámbito</td><td>El objeto (y lo que hereda)</td><td>Elegible en \"Apply onto\" (p. ej. This folder only)</td></tr><tr><td>Allow / Deny</td><td>Sí</td><td>Sí</td></tr></tbody></table></div><div class=\"agregado\"><b>Agregado</b><p>Cada permiso estándar es un paquete de primitivos. Por ejemplo, Read &amp; execute equivale a List Folder / Read Data + Read Attributes + Read Extended Attributes + Read Permissions + Traverse Folder / Execute File, que es justo lo marcado en la captura de p35.</p></div><div class=\"ej\"><b>Ejemplo</b><p>TP5: a <code>C:\\Data\\Desarrollo</code> se le da <b>Modify</b> (estándar) para NOAXX\\Desarrollo desde Security → Edit.</p></div>"
  },
  {
   "id": "m5-s13",
   "titulo": "Herencia de permisos",
   "estrellas": 2,
   "pags": "p36–37",
   "html": "<p>Problema: asignar permisos objeto por objeto en un árbol de miles de archivos no escala. La herencia hace que los hijos tomen los permisos del padre, y el bloqueo sirve para cortarla donde hace falta.</p><div class=\"def\"><b>Herencia de permisos</b><p>La herencia es usada para administrar los accesos a los recursos sin asignar explícitamente permisos a cada objeto.</p><span class=\"src\">M5 p36</span></div><ul><li>Por defecto los permisos son heredados de padre a hijo en una relación de herencia.</li><li><b>Bloqueo de la herencia:</b><ul><li>Se puede bloquear la herencia de permisos.</li><li>Se puede bloquear la herencia a nivel carpeta <b>y</b> a nivel de archivos.</li><li>Se puede bloquear a nivel de una carpeta, para propagar los nuevos permisos a los objetos hijos.</li></ul></li></ul><h4>Captura (p37, Advanced Security Settings for Test)</h4><p>Pestañas Permissions, Auditing y <b>Effective Access</b>. Owner: Administrators (con \"Change\"). Columnas de cada entrada: Type (Allow), Principal, Access, <b>Inherited from</b>, Applies to. AJones tiene \"Read &amp; execute\" con Inherited from = <b>None</b> (permiso explícito); SYSTEM, Administrators y Administrator tienen Full control heredado de <code>C:\\Users\\Administrator\\</code>. Botones Add, Remove, Edit y <b>Disable inheritance</b>; casilla \"Replace all child object permission entries with inheritable permission entries from this object\".</p><p>La columna \"Inherited from\" es la que distingue explícito de heredado, y eso define la precedencia de p31.</p><div class=\"trampa\"><b>Así lo tomaría la cátedra</b><p>El distractor esperable es de ámbito: \"se puede bloquear a nivel carpeta pero no a nivel archivo\" (falso, se puede en los dos), o \"una vez bloqueada no se propagan permisos nuevos a los hijos\" (la diapositiva dice justamente que se bloquea para propagar los nuevos).</p></div><div class=\"ej\"><b>Ejemplo</b><p>TP5: en <code>C:\\Data</code> se hace Properties → Security → Advanced → <b>Disable inheritance</b> → \"Convert inherited permissions into explicit permissions\". Lo mismo en sus subcarpetas. Después se le quita el grupo Users a Desarrollo, Marketing y Ventas, y se asigna Modify a cada grupo en su carpeta.</p></div>"
  },
  {
   "id": "m5-s14",
   "titulo": "Permisos efectivos",
   "estrellas": 2,
   "pags": "p38",
   "html": "<p>Problema: el usuario que entra por la red atraviesa dos filtros, el recurso compartido y NTFS. Hay que saber cuál manda.</p><div class=\"def\"><b>Permisos efectivos</b><p>Cuando se combinan los permisos de carpeta compartida y permisos NTFS, tiene validez el más restrictivo de los dos.</p><span class=\"src\">M5 p38</span></div><p>\"Los permisos de archivos y carpetas NTFS, junto con los permisos de carpeta compartida, deben estar correctamente configurados para asegurar el acceso del usuario o grupo, caso contrario será denegado el acceso al objeto.\"</p><div class=\"tbl\"><table><thead><tr><th>Compartida</th><th>NTFS</th><th>Efectivo desde la red</th></tr></thead><tbody><tr><td>Change</td><td>Modify</td><td>Change / Modify (ninguno restringe al otro)</td></tr><tr><td>Change</td><td>Read</td><td>Read (restringe NTFS)</td></tr><tr><td>Read</td><td>Modify</td><td>Read (restringe la compartida)</td></tr><tr><td>Full Control</td><td>sin permiso</td><td>Acceso denegado</td></tr></tbody></table></div><div class=\"agregado\"><b>Agregado</b><p>Quien inicia sesión localmente en el servidor no pasa por el recurso compartido y sólo le aplican los permisos NTFS. Por eso el patrón habitual es dar un permiso amplio en la compartida y afinar con NTFS, como hace el TP5. La pestaña Effective Access de Advanced Security Settings (p37) calcula el permiso efectivo NTFS de un usuario.</p></div><div class=\"trampa\"><b>Así lo toma la cátedra</b><p>MOD MC6c (falsa): al grupo de <b>distribución</b> global \"Vendedores Globales\" le asigno permisos NTFS. Un grupo de distribución no sirve para asignar permisos (M3, tipos de grupos); sólo el de seguridad. La segunda mitad (seguridad global con NTFS y compartida) es correcta. Es el mecanismo de mezclar atributos de dos tipos de grupo.</p></div><div class=\"ej\"><b>Ejemplo</b><p>TP5: compartida <code>\\\\SRVXX\\Data</code> con Change para Authenticated Users; NTFS Modify para Ventas sólo en <code>C:\\Data\\Ventas</code>. Un usuario de Ventas puede modificar en Ventas (Change + Modify) y no entra a Marketing (NTFS no le da nada: lo más restrictivo es \"sin acceso\"), aunque la compartida le dé Change.</p></div>"
  },
  {
   "id": "m5-s15",
   "titulo": "Enumeración basada en acceso (ABE)",
   "estrellas": 1,
   "pags": "p39",
   "html": "<p>Problema: aunque un usuario no pueda abrir una carpeta, por defecto la ve en el listado. Eso expone nombres y genera llamados a soporte. ABE oculta lo que no puede usar.</p><div class=\"def\"><b>Enumeración basada en acceso</b><p>Enumeración basada en accesos le permite a un administrador controlar la visibilidad de las carpetas compartidas de acuerdo a los permisos configurados en la carpeta compartida.</p><span class=\"src\">M5 p39</span></div><p>Está:</p><ul><li>Desarrollado en forma nativa en Windows Server 2012.</li><li>Disponible para carpetas compartidas.</li><li>Configurable para cada una de las carpetas compartidas.</li></ul><div class=\"ej\"><b>Ejemplo</b><p>TP5: sin ABE, el usuario de Ventas ve Desarrollo, Marketing y Ventas en <code>\\\\SRVXX\\Data</code> pero sólo puede abrir Ventas. Con Server Manager → File and Storage Services → Shares → propiedades de Data → Settings → Access-based enumeration habilitado, sólo ve Ventas.</p></div>"
  },
  {
   "id": "m5-s16",
   "titulo": "Archivos offline",
   "estrellas": 1,
   "pags": "p40",
   "html": "<p>Problema: una notebook que sale de la oficina pierde acceso a los archivos de la red. Los archivos offline guardan una copia local para seguir trabajando desconectado.</p><div class=\"def\"><b>Archivos offline</b><p>La configuración de archivos offline le permite a los clientes reservar un espacio de almacenamiento en el disco local para usarlo como caché de archivos de red, con el objeto de usar los mismos cuando la pc o la notebook se encuentren desconectadas de la red.</p><span class=\"src\">M5 p40</span></div><p>Captura de la configuración (se abre desde Advanced Sharing → Caching). Tres opciones sobre qué archivos y programas estarán disponibles para los usuarios offline:</p><ul><li><b>Only the files and programs that users specify are available offline</b> (seleccionada; con la casilla Enable BranchCache).</li><li><b>No files or programs from the shared folder are available offline</b>.</li><li><b>All files and programs that users open from the shared folder are automatically available offline</b> (con la casilla Optimize for performance).</li></ul><div class=\"ej\"><b>Ejemplo</b><p>TP5, Tarea 7: en las propiedades de <code>C:\\Data</code>, dentro de Advanced Sharing, se deshabilita el \"Offline file caching\", que corresponde a la opción \"No files or programs… are available offline\".</p></div>"
  },
  {
   "id": "m5-s17",
   "titulo": "Shadow copies",
   "estrellas": 1,
   "pags": "p41–44",
   "html": "<p>Problema: un usuario pisa o borra un archivo y quiere la versión de esta mañana, sin recurrir al backup. Las shadow copies guardan versiones previas en el mismo volumen.</p><div class=\"def\"><b>Shadow copies</b><p>Permite acceder a versiones previas de archivos. Está basado en el seguimiento de los cambios en el disco.</p><span class=\"src\">M5 p41</span></div><ul><li>Se utiliza espacio de disco del <b>mismo volumen</b>.</li><li>Cuando el disco está a full se eliminan viejas copias.</li><li><b>No debe reemplazar</b> a los esquemas de backup.</li><li><b>No es una facilidad apropiada para recuperar bases de datos</b>.</li></ul><h4>Configuración (p42)</h4><p>\"La programación de la copia por defecto es a las 7:00 AM y al mediodía.\" La captura (pestaña Schedule) muestra \"At 7:00 AM every Mon, Tue, Wed, Thu, Fri of every week\", Schedule Task: Weekly, Start time 7:00 AM, botón Advanced…, días lunes a viernes marcados (Sat y Sun no). Las copias shadow se planifican en base a:</p><ul><li>Capacidad de almacenamiento.</li><li>Frecuencia de cambios.</li><li>Importancia de los cambios.</li></ul><h4>Restaurar datos (p43)</h4><ul><li>Las versiones previas son accesibles desde la pestaña \"Propiedades\" de un archivo o carpeta.<ul><li>Los administradores pueden restaurar versiones previas directamente en el servidor.</li><li>Los usuarios pueden restaurar versiones previas desde la red.</li></ul></li><li>Todos los usuarios pueden restaurar archivos o carpetas.</li><li>Navegar sobre las versiones previas para seleccionar la correcta.</li><li>Copiar un archivo o una carpeta a una ubicación alternativa.</li></ul><h4>Capturas (p44)</h4><p>Ventana <b>Shadow Copies</b>: \"Shadow copies allow users to view the contents of shared folders as the contents existed at previous points in time\". Lista \"Select a volume\" (Volume, Next Run Time, Shares, Used): C:\\ con 12 shares y 1,25 GB usados, E:\\ con 320 MB. Botones Enable, Disable, Settings…; en \"Shadow copies of selected volume\" una copia de 31/07/2015 13:00 y los botones Create Now, Delete Now y <b>Revert…</b> (resaltado). A la derecha, la programación de E:\\ (Weekly, 07:00, lunes a viernes, \"Show multiple schedules\").</p><div class=\"agregado\"><b>Agregado</b><p>En las capturas también se ve la pestaña \"Previous Versions\" en las propiedades de una carpeta (p33, p34): es por donde se llega a las versiones previas que menciona p43.</p></div><div class=\"ej\"><b>Ejemplo</b><p>Un usuario borra un párrafo de un informe a las 11. Entra a Propiedades → versiones previas, elige la copia de las 7:00 AM y la copia a otra ubicación para recuperar el texto sin pisar lo que hizo después.</p></div>"
  },
  {
   "id": "m5-s18",
   "titulo": "Impresión de red: beneficios y Enhanced Point and Print",
   "estrellas": 1,
   "pags": "p45–46",
   "html": "<p>Problema: con impresoras instaladas PC por PC, cada problema de driver o de cola se resuelve en cada máquina. Un servidor de impresión centraliza todo.</p><h4>Beneficios (p45)</h4><ul><li>Administración centralizada.</li><li>Resolución de problemas con mayor simpleza.</li><li>Baja en el costo total de mantenimiento (\"total cost owner ship\").</li><li>Se encuentran listadas en Active Directory Domain Services.</li></ul><div class=\"def\"><b>Enhanced Point and Print</b><p>Enhanced Point and Print usa el nuevo modelo v4 para ofrecer una estructura de administración simplificada para los drivers de impresoras de red.</p><span class=\"src\">M5 p46</span></div><p>Ventajas:</p><ul><li>Los servidores de impresión <b>no necesitan</b> almacenar los drivers de las impresoras de los clientes.</li><li>Los archivos de drivers son aislados, para prevenir conflictos de nombres de archivos.</li><li>Un único driver puede soportar múltiples dispositivos.</li><li>Los paquetes de drivers son pequeños y se instalan rápidamente.</li><li>El driver de impresora y la interfaz de usuario de la impresora pueden desplegarse independientemente.</li></ul><div class=\"agregado\"><b>Agregado</b><p>\"Total cost of ownership\" (TCO) es el nombre correcto del término que la diapositiva escribe \"total cost owner ship\".</p></div><div class=\"ej\"><b>Ejemplo</b><p>En el TP1 se instala el rol \"Print and Document Services\" en el servidor; desde ahí se comparten las impresoras para todo el dominio y aparecen publicadas en AD DS.</p></div>"
  },
  {
   "id": "m5-s19",
   "titulo": "Seguridad y permisos de impresión",
   "estrellas": 1,
   "pags": "p47, p49–50",
   "html": "<p>Problema: no cualquiera debería poder cancelar los trabajos de otros o reconfigurar una impresora. Las impresoras tienen su propia lista de permisos.</p><h4>Opciones de seguridad (p47)</h4><p>El permiso por defecto le permite al grupo especial <b>\"everyone\"</b>:</p><ul><li>Imprimir.</li><li>Administrar sus propios trabajos de impresión.</li></ul><p>Los permisos disponibles para configurar son:</p><ul><li>Imprimir.</li><li>Administrar la cola de impresión.</li><li>Administrar documentos.</li></ul><h4>Capturas (p49 y p50, pestaña Security de \"hp deskjet 5800 series Properties\")</h4><p>Group or user names: <b>Everyone</b>, <b>CREATOR OWNER</b>, <b>SYSTEM</b>, Administrator y Administrators. Permisos para Everyone, con Allow/Deny: <b>Print</b> (Allow ✓), <b>Manage printers</b>, <b>Manage documents</b>, <b>Special permissions</b>. Botones Add…, Remove y Advanced.</p><div class=\"agregado\"><b>Agregado</b><p>Everyone y CREATOR OWNER son grupos de identidades especiales (M3). CREATOR OWNER es lo que permite que cada usuario administre \"sus propios trabajos\": quien envía el documento queda como su dueño.</p></div><div class=\"ej\"><b>Ejemplo</b><p>Se le da Manage documents al grupo de mesa de ayuda para que pueda pausar o cancelar trabajos trabados de cualquier usuario, sin darle Manage printers (configurar la impresora).</p></div>"
  },
  {
   "id": "m5-s20",
   "titulo": "Printer pooling y opciones de impresión",
   "estrellas": 1,
   "pags": "p48, p51–53",
   "html": "<p>Problema: una sola impresora se satura en horas pico. El printer pooling reparte los trabajos entre varias impresoras iguales que los usuarios ven como una sola.</p><div class=\"def\"><b>Printer pooling</b><p>Printer pooling combines multiple physical printers into a single logical unit. (Combina múltiples impresoras físicas en una única unidad lógica.)</p><span class=\"src\">M5 p48</span></div><p>Un printer pool:</p><ul><li>Increases availability and scalability (incrementa la disponibilidad y la escalabilidad).</li><li>Requires that all printers use the same driver (requiere que todas las impresoras usen el <b>mismo driver</b>).</li><li>Requires that all printers are in the same location (requiere que todas estén en la <b>misma ubicación</b>).</li></ul><h4>Opciones de impresión (capturas)</h4><div class=\"tbl\"><table><thead><tr><th>Pestaña</th><th>Qué se configura (textual de la captura)</th></tr></thead><tbody><tr><td>Sharing (p51)</td><td>Share this printer · Share name (\"Canon Shared Printer\") · Render print jobs on client computers · List in the directory · Drivers: Additional Drivers… (para clientes con otras versiones de Windows)</td></tr><tr><td>Ports (p52)</td><td>\"Print to the following port(s). Documents will print to the first free checked port.\" Tres Standard TCP/IP Port marcados para la misma impresora · Add Port… · Delete Port · Configure Port… · Enable bidirectional support · <b>Enable printer pooling</b></td></tr><tr><td>Advanced (p53)</td><td>Always available / Available from … To … (horario) · Priority · Driver / New Driver… · Spool print documents so program finishes printing faster (Start printing after last page is spooled / Start printing immediately) · Print directly to the printer · Hold mismatched documents · Print spooled documents first · Keep printed documents · Enable advanced printing features · Printing Defaults… · Print Processor… · Separator Page…</td></tr></tbody></table></div><p>El pool se arma en la pestaña Ports: se tilda \"Enable printer pooling\" y se marcan varios puertos. El documento sale por el primer puerto libre.</p><div class=\"ej\"><b>Ejemplo</b><p>Tres impresoras láser del mismo modelo, una al lado de la otra en el área de administración, cada una con su IP (Standard TCP/IP Port). Se crea una impresora lógica con los tres puertos y Enable printer pooling: los usuarios mandan a \"Administración\" y el trabajo sale por la que esté libre.</p></div>"
  },
  {
   "id": "m5-s21",
   "titulo": "Impresión directa en sucursales y despliegue de impresoras",
   "estrellas": 1,
   "pags": "p54–55",
   "html": "<p>Problema: si la sucursal imprime a través del servidor de casa central, cada trabajo cruza el enlace WAN dos veces. La impresión directa deja que el servidor sólo resuelva y el trabajo vaya directo a la impresora local.</p><div class=\"def\"><b>Impresión directa en sucursales (Branch Office)</b><p>El servicio de impresión directa en sucursales (Branch Office), permite a los clientes remotos imprimir directamente sobre impresoras definidas en un servidor de impresión.</p><span class=\"src\">M5 p54</span></div><p>Diagrama: en Casa Central está el Print Server; en la sucursal, el Client computer y la Managed Printer. Flujo: (1) el cliente envía el <b>requerimiento de impresión</b> al Print Server; (2) el servidor responde con la <b>redirección de la impresión</b>; (3) el cliente manda el <b>trabajo de impresión</b> directamente a la Managed Printer de la sucursal, sin pasar por casa central.</p><h4>Despliegue de impresoras a los clientes (p55)</h4><ul><li>Preferencias de GPO (Group Policy Management).</li><li>GPO creadas para administración de impresoras.</li><li>Instalación manual.</li></ul><div class=\"ej\"><b>Ejemplo</b><p>Una empresa con casa central en Tucumán y sucursal en Salta: la impresora de Salta se define en el print server de Tucumán (administración centralizada), pero los trabajos de los usuarios de Salta van directo a la impresora de Salta. La impresora se les despliega con una preferencia de GPO enlazada a la OU de Salta (M6).</p></div>"
  }
 ],
 "conexiones": "<ul><li><b>Con M3 (objetos AD DS):</b> los permisos NTFS y de carpeta compartida se asignan a cuentas de usuario y a grupos de <b>seguridad</b>, nunca a los de distribución (MOD MC6c). Everyone, Authenticated Users y CREATOR OWNER (permisos de impresión, compartida del TP5) son identidades especiales. El Home Folder de la plantilla del TP2 apunta a una carpeta compartida (<code>\\\\SRV01\\OficinaXCarpetasPersonales\\%username%</code>).</li><li><b>Con M1 (instalación):</b> Servidor de Archivos es una de las funciones de p17, y Print and Document Services se instala como rol en el TP1.</li><li><b>Con M6 (GPO):</b> las impresoras se despliegan con preferencias de GPO, y los perfiles y carpetas se redirigen con GPO hacia carpetas compartidas.</li><li><b>Con M8 (virtualización):</b> los drives virtuales de Espacios de Almacenamiento <b>no</b> son VHD; los VHD/VHDX son los discos de las máquinas virtuales de Hyper-V.</li><li><b>Con TP5:</b> es la práctica de esta unidad (disco GPT, volúmenes NTFS/ReFS, shrink/extend, storage pool espejado, file server con herencia, NTFS, compartida, ABE, offline files, FSRM).</li></ul>",
 "fidelidad": {
  "fuentes": "aaso_mod_5_2026.pdf, diapositivas p2–55 (texto extraído más lectura visual). Transcriptas desde imagen (34): p4, p5, p6, p7, p8, p10, p11, p12, p13, p14, p16, p19, p22, p25, p26, p27, p28, p29, p30, p33, p34, p35, p37, p40, p42, p44, p47, p48, p49, p50, p51, p52, p53, p54. Todas legibles (p16 verificada a 160 dpi). Ejemplos tomados del TP5 (y TP1/TP2 para conexiones). Exámenes: P25-T2 D3, MOD MC6e y MC6c, P25-T1 MC8b, P25-T2 MC8b. Ampliación para el recuperatorio (dic. 2026): sección m5-sp y preguntas m5-r01 a m5-r30, a partir de la transcripción de la consulta de corrección del Primer Parcial (pregunta de RAID y dos opciones de la pregunta de cuenta de usuario) y de la consulta general (#7 permisos NTFS vs carpeta compartida, #11 DAS y tolerancia a fallas, mención en #6). Las preguntas nuevas se apoyan en esas consultas y en las diapositivas ya citadas (p9–p55).",
  "agregado": "Marcado con caja 'Agregado': mecanismo de RAID 0/1/5 (striping, espejado, paridad distribuida) y cálculo de capacidad (s3); definición formal de SAN como red dedicada con acceso a nivel de bloque (s2); significado de los volúmenes simple/spanned/striped/mirror (s5); significado de Mirror/Parity/Simple, Fixed/Thin y hot spare (s9); nota de que Reset-PhysicalDisk no es el cmdlet que quita discos de un pool, Remove-PhysicalDisk (s9); composición de Read & execute en primitivos (s12); acceso local vs por red y pestaña Effective Access (s14); CREATOR OWNER como dueño del trabajo (s19); pestaña Previous Versions (s17); typos: IPOS→IOPS, storage polling→pooling, %systemroot%/system32→\\, 'nombre _servidor', total cost owner ship→TCO. La regla de grupos de distribución sin permisos viene de M3, citada en s14. En m5-sp: pérdida de capacidad por nivel calculada desde la columna de capacidad útil de p16; caja 'Para el examen / Técnicamente' sobre el comentario \"que es el RAID 0\" y otra sobre el alcance de los permisos NTFS (sólo en volúmenes NTFS); nota de que el NAS también es un equipo que puede fallar; equivalencia snapshot ↔ shadow copies. La letra de dos opciones de la pregunta real de RAID (unidades lógicas y 33 %) es inferida del orden de lectura; el final de esas opciones no se escucha en la grabación y no se completa.",
  "huecos": "Los objetivos 'Describir un Sistema de Archivos Distribuidos', 'Entender como es el sistema de replicación' y 'Conocer como implementar un Sistema de Archivos Distribuidos' (p2) no tienen ninguna diapositiva en el módulo: no se cubren. En p35 la lista de permisos primitivos está cortada por el scroll después de 'Change Permissions': no se completa. En p5 la celda Plug&Play de SCSI está en blanco en el original. En p6 la fila de confiabilidad del SSD repite '6000 io/s' (error del original): no se transcribe ese valor."
 },
 "auditoria": [
  {
   "tema": "Objetivo: Describir las distintas tecnologías de almacenamiento que tiene Windows Server 2012",
   "seccion": "m5-s2",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Explicar cómo administrar discos y volúmenes",
   "seccion": "m5-s5",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Explicar cómo implementar espacios de almacenamiento",
   "seccion": "m5-s9",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Describir un Sistema de Archivos Distribuidos",
   "seccion": null,
   "estado": "hueco"
  },
  {
   "tema": "Objetivo: Entender como es el sistema de replicación",
   "seccion": null,
   "estado": "hueco"
  },
  {
   "tema": "Objetivo: Conocer como implementar un Sistema de Archivos Distribuidos",
   "seccion": null,
   "estado": "hueco"
  },
  {
   "tema": "Objetivo: Configurar los aspectos de seguridad de archivos y carpetas compartidas",
   "seccion": "m5-s10",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Proteger los archivos y carpetas usando shadow copies",
   "seccion": "m5-s17",
   "estado": "cubierto"
  },
  {
   "tema": "Objetivo: Configurar los servicios de impresión de red",
   "seccion": "m5-s18",
   "estado": "cubierto"
  },
  {
   "tema": "Título p4 y p8: Tipos de Discos y su Perfomance",
   "seccion": "m5-s1",
   "estado": "cubierto"
  },
  {
   "tema": "Título p5: Discos Duros: bus IDE, SATA, SAS, PCIe",
   "seccion": "m5-s1",
   "estado": "cubierto"
  },
  {
   "tema": "Título p6: Discos Duros y Discos de Estado Sólido",
   "seccion": "m5-s1",
   "estado": "cubierto"
  },
  {
   "tema": "Título p7: Discos de Estado Sólido: conectores",
   "seccion": "m5-s1",
   "estado": "cubierto"
  },
  {
   "tema": "Título p9–10: Direct Attached Storage (DAS)",
   "seccion": "m5-s2",
   "estado": "cubierto"
  },
  {
   "tema": "Título p11–12: Network Attached Storage (NAS)",
   "seccion": "m5-s2",
   "estado": "cubierto"
  },
  {
   "tema": "Título p13–14: Storage Area Network (SAN)",
   "seccion": "m5-s2",
   "estado": "cubierto"
  },
  {
   "tema": "Título p15: Redundant Array of Independent Disk (RAID)",
   "seccion": "m5-s3",
   "estado": "cubierto"
  },
  {
   "tema": "Título p16: Niveles de RAID",
   "seccion": "m5-s3",
   "estado": "cubierto"
  },
  {
   "tema": "Título p17: Administrar Volúmenes y Discos: Seleccionar un Formato de Tabla de Partición",
   "seccion": "m5-s4",
   "estado": "cubierto"
  },
  {
   "tema": "Título p18: Administrar Volúmenes y Discos: Seleccionar el tipo de disco",
   "seccion": "m5-s5",
   "estado": "cubierto"
  },
  {
   "tema": "Título p19: Administrar Volúmenes y Discos",
   "seccion": "m5-s5",
   "estado": "cubierto"
  },
  {
   "tema": "Título p20: Administrar Volúmenes y Discos: Seleccionar un Sistema de Archivos",
   "seccion": "m5-s6",
   "estado": "cubierto"
  },
  {
   "tema": "Título p21–22: Administrar Volúmenes y Discos: ¿Qué es ReFS?",
   "seccion": "m5-s6",
   "estado": "cubierto"
  },
  {
   "tema": "Título p23: Administrar Volúmenes y Discos: Enlaces y Punto de Montaje",
   "seccion": "m5-s7",
   "estado": "cubierto"
  },
  {
   "tema": "Título p24: Administrar Volúmenes y Discos: Extender y Encoger Volúmenes",
   "seccion": "m5-s8",
   "estado": "cubierto"
  },
  {
   "tema": "Título p25–29: Implementar Espacios de Almacenamiento",
   "seccion": "m5-s9",
   "estado": "cubierto"
  },
  {
   "tema": "Título p30: Opciones de Administración Avanzada para los Espacios de Almacenamiento",
   "seccion": "m5-s9",
   "estado": "cubierto"
  },
  {
   "tema": "Título p31: Seguridad de Archivos y Carpetas: Permisos NTFS",
   "seccion": "m5-s10",
   "estado": "cubierto"
  },
  {
   "tema": "Título p32: Seguridad de Archivos y Carpetas: Carpetas Compartidas",
   "seccion": "m5-s11",
   "estado": "cubierto"
  },
  {
   "tema": "Título p33: Permisos de Carpetas Compartidas",
   "seccion": "m5-s11",
   "estado": "cubierto"
  },
  {
   "tema": "Título p34: Permisos NTFS: Estandar",
   "seccion": "m5-s12",
   "estado": "cubierto"
  },
  {
   "tema": "Título p35: Permisos NTFS: Primitivos",
   "seccion": "m5-s12",
   "estado": "cubierto"
  },
  {
   "tema": "Título p36: Seguridad de Archivos y Carpetas: Herencia de Permisos",
   "seccion": "m5-s13",
   "estado": "cubierto"
  },
  {
   "tema": "Título p37: Permisos NTFS: Herencia",
   "seccion": "m5-s13",
   "estado": "cubierto"
  },
  {
   "tema": "Título p38: Seguridad de Archivos y Carpetas: Permisos Efectivos",
   "seccion": "m5-s14",
   "estado": "cubierto"
  },
  {
   "tema": "Título p39: Seguridad de Archivos y Carpetas: Enumeración basada en Acceso",
   "seccion": "m5-s15",
   "estado": "cubierto"
  },
  {
   "tema": "Título p40: Seguridad de Archivos y Carpetas: Archivos Offline",
   "seccion": "m5-s16",
   "estado": "cubierto"
  },
  {
   "tema": "Título p41: Proteger archivos y carpetas usando Shadow Copies: ¿Qué es shadow copies?",
   "seccion": "m5-s17",
   "estado": "cubierto"
  },
  {
   "tema": "Título p42: Proteger archivos y carpetas usando Shadow Copies: Configuración",
   "seccion": "m5-s17",
   "estado": "cubierto"
  },
  {
   "tema": "Título p43: Proteger archivos y carpetas usando Shadow Copies: Restaurar Datos",
   "seccion": "m5-s17",
   "estado": "cubierto"
  },
  {
   "tema": "Título p44: Shadows Copies",
   "seccion": "m5-s17",
   "estado": "cubierto"
  },
  {
   "tema": "Título p45: Configurar el Servicio Impresión de Red: Beneficios",
   "seccion": "m5-s18",
   "estado": "cubierto"
  },
  {
   "tema": "Título p46: Configurar el Servicio Impresión de Red: ¿Qué es Enhanced Point and Print?",
   "seccion": "m5-s18",
   "estado": "cubierto"
  },
  {
   "tema": "Título p47: Configurar el Servicio Impresión de Red: Opciones de Seguridad",
   "seccion": "m5-s19",
   "estado": "cubierto"
  },
  {
   "tema": "Título p48: Configurar el Servicio Impresión de Red: Printer Pooling",
   "seccion": "m5-s20",
   "estado": "cubierto"
  },
  {
   "tema": "Título p49: Configurar el Servicio Impresión de Red",
   "seccion": "m5-s19",
   "estado": "cubierto"
  },
  {
   "tema": "Título p50: Configurar Permisos de Impresión",
   "seccion": "m5-s19",
   "estado": "cubierto"
  },
  {
   "tema": "Título p51–53: Configurar Opciones de Impresión",
   "seccion": "m5-s20",
   "estado": "cubierto"
  },
  {
   "tema": "Título p54: Configurar el Servicio Impresión de Red: Impresión Directa en Sucursales",
   "seccion": "m5-s21",
   "estado": "cubierto"
  },
  {
   "tema": "Título p55: Configurar el Servicio Impresión de Red: Despliegue de impresoras a los clientes",
   "seccion": "m5-s21",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: objetivos principales de la tecnología RAID (única correcta: combinar discos para tolerancia a fallas y, según la configuración, rendimiento)",
   "seccion": "m5-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Parcial 1: cuenta de usuario, opciones sobre permisos en una carpeta y permisos NTFS vs de carpeta compartida",
   "seccion": "m5-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: diferencias entre permisos NTFS y de carpeta compartida (#7)",
   "seccion": "m5-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: DAS y tolerancia a fallas (#11)",
   "seccion": "m5-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: permisos NTFS o de carpeta compartida como beneficio de organizar cuentas (#6, mención)",
   "seccion": "m5-sp",
   "estado": "cubierto"
  },
  {
   "tema": "Consulta: discos sin RAID en las PC de usuarios (mención en la corrección de Server Core)",
   "seccion": "m5-sp",
   "estado": "cubierto"
  }
 ],
 "glosario": [
  {
   "termino": "RAID",
   "def": "Combina múltiples discos en una única unidad lógica para proveer tolerancia a fallas (espejado y paridad) y performance. No reemplaza al backup.",
   "seccion": "m5-s3"
  },
  {
   "termino": "RAID 1",
   "def": "Mínimo 2 discos, tolera la falla de un disco, 50 % de capacidad útil, lectura alta y escritura media. Uso: SO y bases transaccionales.",
   "seccion": "m5-s3"
  },
  {
   "termino": "RAID 5",
   "def": "Mínimo 3 discos, tolera la falla de un disco, 67–94 % de capacidad útil, lectura alta y escritura baja. Uso: data warehousing, web, archivo.",
   "seccion": "m5-s3"
  },
  {
   "termino": "RAID 6",
   "def": "Mínimo 4 discos, tolera la falla de dos discos (no confundir con RAID 5, que tolera uno).",
   "seccion": "m5-s3"
  },
  {
   "termino": "DAS",
   "def": "Discos conectados directamente al servidor. Fácil y económico, pero aislado (un único servidor) y lento.",
   "seccion": "m5-s2"
  },
  {
   "termino": "NAS",
   "def": "Dispositivo conectado a la red Ethernet, accedido como recurso compartido a nivel de archivo (CIFS, NFS). Barato y fácil, pero de baja performance y no escalable.",
   "seccion": "m5-s2"
  },
  {
   "termino": "SAN",
   "def": "Almacenamiento de muy alta disponibilidad, flexibilidad y performance, implementado con Fibra o iSCSI. Caro de comprar y de administrar.",
   "seccion": "m5-s2"
  },
  {
   "termino": "MBR vs GPT",
   "def": "MBR: hasta 4 particiones primarias y discos de 2 TB. GPT, su sucesor: hasta 128 particiones y 18 EB.",
   "seccion": "m5-s4"
  },
  {
   "termino": "Disco básico",
   "def": "Disco inicializado para almacenamiento básico; es el almacenamiento por defecto de Windows.",
   "seccion": "m5-s5"
  },
  {
   "termino": "Disco dinámico",
   "def": "Se modifica sin reinicializar Windows y provee diferentes opciones de configuración de volúmenes (simple, spanned, striped, mirror).",
   "seccion": "m5-s5"
  },
  {
   "termino": "Volumen de sistema vs de booteo",
   "def": "Sistema: archivos requeridos para cargar el SO. Booteo: los demás archivos de Windows (%systemroot%/system32).",
   "seccion": "m5-s5"
  },
  {
   "termino": "ReFS",
   "def": "Sistema de archivos nativo de Windows Server 2012, compatible con NTFS, con checksums y autocorrección. Sólo se puede extender, no encoger.",
   "seccion": "m5-s6"
  },
  {
   "termino": "Punto de montaje",
   "def": "Referencia a una ubicación en disco que permite montar un volumen como carpeta en lugar de usar una letra de drive.",
   "seccion": "m5-s7"
  },
  {
   "termino": "Storage Pool",
   "def": "Conjunto de discos físicos de cualquier tipo y tamaño sobre el que se crean discos virtuales en Espacios de Almacenamiento.",
   "seccion": "m5-s9"
  },
  {
   "termino": "Disco virtual (Storage Spaces)",
   "def": "Disco creado dentro de un pool, con layout (Mirror, Parity) y provisioning (Fixed, Thin). No es un VHD: se ve como drive en el administrador de discos.",
   "seccion": "m5-s9"
  },
  {
   "termino": "Hot spare",
   "def": "Disco del pool reservado para reemplazar a un disco con falla.",
   "seccion": "m5-s9"
  },
  {
   "termino": "Permiso explícito vs heredado",
   "def": "Explícito: asignado sobre el propio objeto (Inherited from = None). Heredado: viene de la carpeta padre. El explícito va antes en la precedencia.",
   "seccion": "m5-s10"
  },
  {
   "termino": "Precedencia NTFS",
   "def": "Denegar explícito > permitir explícito > denegar heredado > permitir heredado.",
   "seccion": "m5-s10"
  },
  {
   "termino": "Permisos de carpeta compartida",
   "def": "Full Control, Change, Read. Aplican al acceder por la red y sólo a carpetas (los archivos no se comparten).",
   "seccion": "m5-s11"
  },
  {
   "termino": "Recurso compartido oculto",
   "def": "Carpeta compartida cuyo nombre termina en $ (\\\\servidor\\nombrecompartido$).",
   "seccion": "m5-s11"
  },
  {
   "termino": "Permisos efectivos",
   "def": "Al combinar permisos de carpeta compartida y NTFS, vale el más restrictivo de los dos.",
   "seccion": "m5-s14"
  },
  {
   "termino": "Enumeración basada en acceso (ABE)",
   "def": "Controla la visibilidad de las carpetas compartidas según los permisos: el usuario sólo ve lo que puede abrir.",
   "seccion": "m5-s15"
  },
  {
   "termino": "Archivos offline",
   "def": "Caché local de archivos de red para usarlos cuando el equipo está desconectado.",
   "seccion": "m5-s16"
  },
  {
   "termino": "Shadow copies",
   "def": "Versiones previas de archivos guardadas en el mismo volumen. Por defecto a las 7:00 AM y al mediodía. No reemplazan al backup ni sirven para bases de datos.",
   "seccion": "m5-s17"
  },
  {
   "termino": "Printer pooling",
   "def": "Varias impresoras físicas como una sola unidad lógica. Exige el mismo driver y la misma ubicación.",
   "seccion": "m5-s20"
  },
  {
   "termino": "Punto de falla compartido (DAS)",
   "def": "En un DAS el sistema de almacenamiento y el servidor son el mismo punto de falla: si cae el servidor (fuente, energía), nadie accede a los discos. Con NAS o SAN, la caída de un servidor no corta el acceso de los demás.",
   "seccion": "m5-sp"
  },
  {
   "termino": "Tolerancia a fallas en un DAS",
   "def": "Según el profesor, un DAS sí admite tolerancia a fallas: RAID, fuente redundante y UPS. Lo que no evita es que servidor y almacenamiento compartan el punto de falla.",
   "seccion": "m5-sp"
  },
  {
   "termino": "Snapshot",
   "def": "Copia instantánea de un volumen para restaurarla después. No requiere RAID (\"le podés hacer snapshot sobre un disco cualquiera\"). En este módulo, la función equivalente son las shadow copies.",
   "seccion": "m5-sp"
  },
  {
   "termino": "Acceso local vs acceso por red",
   "def": "Al iniciar sesión localmente sólo se aplican los permisos NTFS; al entrar desde la red se aplican los NTFS y los de carpeta compartida, y vale el más restrictivo.",
   "seccion": "m5-sp"
  }
 ],
 "quiz": [
  {
   "id": "m5-q01",
   "seccion": "m5-s3",
   "tema": "RAID",
   "pide": "verdaderas",
   "sobre": "el RAID en Windows Server",
   "opciones": [
    {
     "t": "RAID combina múltiples discos en una única unidad lógica para proveer tolerancia a fallas y performance.",
     "v": true
    },
    {
     "t": "RAID provee tolerancia a fallas a través de la tecnología de espejado de disco y de la información de paridad.",
     "v": true
    },
    {
     "t": "RAID puede mejorar la performance dividiendo las operaciones de I/O en múltiples discos en forma simultánea.",
     "v": true
    },
    {
     "t": "RAID mejora la tolerancia a fallas de los servidores, por lo que puede reemplazar a los sistemas de backup.",
     "v": false
    },
    {
     "t": "RAID combina múltiples discos en varias unidades lógicas independientes, una por cada disco físico del arreglo.",
     "v": false
    }
   ],
   "explicacion": "Las tres primeras son textuales de M5 p15: RAID combina discos en UNA unidad lógica, da tolerancia a fallas por espejado y paridad, y mejora la performance repartiendo el I/O en paralelo. La que dice que puede reemplazar al backup invierte la última viñeta de p15 (\"RAID no debería reemplazar los sistemas de backup\"). La de \"varias unidades lógicas, una por disco\" contradice la definición: el resultado es una única unidad lógica."
  },
  {
   "id": "m5-q02",
   "seccion": "m5-s3",
   "tema": "Niveles de RAID",
   "pide": "verdaderas",
   "sobre": "los niveles de RAID según la tabla de la cátedra",
   "opciones": [
    {
     "t": "RAID 1 requiere como mínimo 2 discos y aprovecha el 50 % de la capacidad total.",
     "v": true
    },
    {
     "t": "RAID 5 requiere como mínimo 3 discos y tolera la falla de un solo disco.",
     "v": true
    },
    {
     "t": "RAID 5 requiere como mínimo 2 discos y aprovecha el 50 % de la capacidad total del arreglo.",
     "v": false
    },
    {
     "t": "RAID 6 requiere como mínimo 3 discos y tolera la falla de dos discos a la vez.",
     "v": false
    },
    {
     "t": "RAID 0 requiere como mínimo 2 discos y no ofrece ninguna protección de datos.",
     "v": true
    }
   ],
   "explicacion": "Según la tabla de M5 p16: RAID 0 pide 2 discos y figura como \"No Protection\"; RAID 1 pide 2 y usa el 50 %; RAID 5 pide 3 y protege ante \"Single-drive failure\". La afirmación de RAID 5 con 2 discos y 50 % mezcla los datos de RAID 1 (RAID 5 usa entre 67 % y 94 %). La de RAID 6 acierta en que tolera dos discos, pero su mínimo es 4, no 3."
  },
  {
   "id": "m5-q03",
   "seccion": "m5-s3",
   "tema": "RAID 1 y RAID 5",
   "pide": "falsas",
   "sobre": "RAID 1 y RAID 5",
   "opciones": [
    {
     "t": "RAID 1 tiene performance de lectura alta y de escritura media.",
     "v": true
    },
    {
     "t": "RAID 5 tiene performance de escritura baja, también en modo degradado.",
     "v": true
    },
    {
     "t": "RAID 1 tolera la falla de un disco, pero aprovecha sólo el 50 % de la capacidad.",
     "v": true
    },
    {
     "t": "RAID 5 aprovecha entre el 67 % y el 94 % de la capacidad, como así también tolera la falla de dos discos.",
     "v": false
    },
    {
     "t": "RAID 1 aprovecha entre el 67 % y el 94 % de la capacidad y su uso típico es el archiving.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. La de RAID 5 empieza bien (67–94 %, M5 p16), pero el \"como así también\" agrega que tolera dos discos, y RAID 5 tolera uno solo (dos es RAID 6). La de RAID 1 con 67–94 % y archiving le pega los datos de RAID 5: RAID 1 usa el 50 % y se usa para el SO y bases transaccionales. Las otras tres son verdaderas según la tabla: RAID 1 lee alto y escribe medio, RAID 5 escribe bajo también degradado, y RAID 1 tolera un disco con 50 % útil."
  },
  {
   "id": "m5-q04",
   "seccion": "m5-s3",
   "tema": "Aplicaciones típicas de RAID",
   "pide": "verdaderas",
   "sobre": "las aplicaciones típicas de cada nivel de RAID",
   "opciones": [
    {
     "t": "RAID 1 se usa típicamente para el sistema operativo y para bases de datos transaccionales.",
     "v": true
    },
    {
     "t": "RAID 5 se usa típicamente para data warehousing, web serving y archiving.",
     "v": true
    },
    {
     "t": "RAID 0 se usa para datos muy transitorios, data logging y real-time rendering.",
     "v": true
    },
    {
     "t": "RAID 10 se usa típicamente para data archive y backup to disk, por su baja escritura.",
     "v": false
    },
    {
     "t": "RAID 0 se usa típicamente para el sistema operativo, porque no necesita paridad.",
     "v": false
    }
   ],
   "explicacion": "La fila \"Typical Applications\" de M5 p16 da: RAID 0, workstations de alta gama, data logging, real-time rendering y datos muy transitorios; RAID 1, sistema operativo y bases transaccionales; RAID 5, data warehousing, web serving y archiving. RAID 10 figura para fast databases y application servers, con escritura media; data archive y backup to disk son de RAID 6 y RAID 60. Poner el SO en RAID 0 es justo lo contrario: no tiene protección, y el SO es el uso de RAID 1."
  },
  {
   "id": "m5-q05",
   "seccion": "m5-s3",
   "tema": "Tolerancia a fallas",
   "pide": "falsas",
   "sobre": "la tolerancia a fallas de los niveles de RAID",
   "opciones": [
    {
     "t": "RAID 6 tolera la falla de dos discos y necesita como mínimo 4 discos.",
     "v": true
    },
    {
     "t": "RAID 10 tolera hasta un disco con falla en cada sub-array del arreglo.",
     "v": true
    },
    {
     "t": "RAID 60 tolera hasta dos discos con falla en cada sub-array y necesita 8 discos.",
     "v": true
    },
    {
     "t": "RAID 5 tolera la falla de dos discos, igual que RAID 6, pero con menos discos.",
     "v": false
    },
    {
     "t": "RAID 0 tolera la falla de un disco siempre que el arreglo tenga más de 2 discos.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. RAID 5 tolera la falla de UN disco (\"Single-drive failure\" en M5 p16); dos discos es RAID 6. RAID 0 figura como \"No Protection\" sin importar cuántos discos tenga: la condición \"más de 2 discos\" es inventada. Las otras tres salen textuales de la tabla: RAID 6, dos discos con mínimo 4; RAID 10, uno por sub-array; RAID 60, dos por sub-array con mínimo 8."
  },
  {
   "id": "m5-q06",
   "seccion": "m5-s3",
   "tema": "Capacidad útil",
   "pide": "verdaderas",
   "sobre": "la capacidad útil de los niveles de RAID",
   "opciones": [
    {
     "t": "RAID 0 aprovecha el 100 % de la capacidad de los discos del arreglo.",
     "v": true
    },
    {
     "t": "RAID 10 aprovecha el 50 % de la capacidad, igual que RAID 1.",
     "v": true
    },
    {
     "t": "RAID 6 aprovecha el 100 % de la capacidad porque la paridad no ocupa espacio.",
     "v": false
    },
    {
     "t": "RAID 1E aprovecha entre el 67 % y el 94 %, porque usa un disco más que RAID 1.",
     "v": false
    }
   ],
   "explicacion": "Fila \"Capacity Utilization\" de M5 p16: RAID 0 100 %, RAID 1, 1E y 10 50 %, RAID 5 y 50 67–94 %, RAID 5EE, 6 y 60 50–88 %. Por eso son verdaderas la de RAID 0 al 100 % y la de RAID 10 igual a RAID 1. RAID 6 no llega al 100 %: la paridad ocupa espacio y queda en 50–88 %. RAID 1E necesita un disco más (3), pero sigue en 50 %, no en el rango de RAID 5."
  },
  {
   "id": "m5-q07",
   "seccion": "m5-s3",
   "tema": "RAID degradado",
   "pide": "verdaderas",
   "sobre": "el comportamiento de RAID en modo degradado (con un disco fallado)",
   "opciones": [
    {
     "t": "En RAID 1 degradado la lectura baja a media y la escritura se mantiene alta.",
     "v": true
    },
    {
     "t": "En RAID 5 degradado tanto la lectura como la escritura pasan a ser bajas.",
     "v": true
    },
    {
     "t": "En RAID 10 degradado la lectura y la escritura se mantienen altas.",
     "v": true
    },
    {
     "t": "En RAID 0 degradado la lectura es baja, pero los datos siguen accesibles.",
     "v": false
    },
    {
     "t": "En RAID 5 degradado la lectura se mantiene alta, igual que cuando funciona en modo normal.",
     "v": false
    }
   ],
   "explicacion": "Filas \"(degraded)\" de M5 p16: RAID 1 lectura Medium y escritura High; RAID 5 Low y Low; RAID 10 High y High. RAID 0 figura N/A en las dos, porque al no tener protección, si falla un disco se pierde el arreglo: no hay modo degradado ni datos accesibles. RAID 5 lee alto en modo normal, pero degradado baja a Low, porque tiene que reconstruir con la paridad."
  },
  {
   "id": "m5-q08",
   "seccion": "m5-s3",
   "tema": "RAID",
   "pide": "falsas",
   "sobre": "RAID",
   "opciones": [
    {
     "t": "RAID puede ser configurado usando diferentes niveles.",
     "v": true
    },
    {
     "t": "RAID no debería reemplazar los sistemas de backup en los servidores.",
     "v": true
    },
    {
     "t": "RAID provee tolerancia a fallas sólo mediante espejado, sin usar paridad.",
     "v": false
    },
    {
     "t": "RAID mejora la performance concentrando todo el I/O en un único disco.",
     "v": false
    },
    {
     "t": "RAID 5EE necesita como mínimo 3 discos, igual que RAID 5.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. M5 p15 dice que RAID da tolerancia a fallas por espejado E información de paridad: el \"sólo\" inventa una restricción. También dice que mejora la performance DIVIDIENDO el I/O en múltiples discos a la vez, no concentrándolo en uno. RAID 5EE necesita 4 discos según p16, no 3 como RAID 5. Que se configura en distintos niveles y que no debe reemplazar al backup son textuales de p15."
  },
  {
   "id": "m5-q09",
   "seccion": "m5-s2",
   "tema": "DAS",
   "pide": "verdaderas",
   "sobre": "el DAS (Direct Attached Storage)",
   "opciones": [
    {
     "t": "Son discos que se conectan directamente al servidor.",
     "v": true
    },
    {
     "t": "Es una solución fácil de configurar y económica.",
     "v": true
    },
    {
     "t": "Es un sistema aislado, ya que se conecta a un único servidor.",
     "v": true
    },
    {
     "t": "Es un sistema de almacenamiento lento.",
     "v": true
    },
    {
     "t": "Son discos conectados al switch Ethernet y accedidos como recurso compartido.",
     "v": false
    }
   ],
   "explicacion": "Cuatro de las afirmaciones son textuales de M5 p9: la definición (discos conectados directamente al servidor), las dos ventajas (fácil de configurar y económico) y las dos desventajas (aislado porque se conecta a un único servidor, y lento). La que habla de discos conectados al switch Ethernet y accedidos como recurso compartido es la definición del NAS (p11): es un concepto vecino, no el DAS."
  },
  {
   "id": "m5-q10",
   "seccion": "m5-s2",
   "tema": "NAS",
   "pide": "verdaderas",
   "sobre": "el NAS (Network Attached Storage)",
   "opciones": [
    {
     "t": "Es un dispositivo conectado directamente a la red Ethernet y accedido lógicamente como recurso compartido.",
     "v": true
    },
    {
     "t": "Tiene como ventajas el bajo costo y la facilidad de configuración.",
     "v": true
    },
    {
     "t": "Ofrece una alternativa de almacenamiento centralizado a un precio accesible.",
     "v": true
    },
    {
     "t": "Tiene baja performance de acceso, pero en cambio es fácilmente escalable.",
     "v": false
    },
    {
     "t": "Se implementa con Fibra o iSCSI y ofrece muy alta disponibilidad y performance.",
     "v": false
    }
   ],
   "explicacion": "Definición, ventajas (bajo costo, fácil de configurar) y la frase de \"almacenamiento centralizado a un precio accesible\" son de M5 p11. La de \"baja performance, pero fácilmente escalable\" acierta en la primera mitad y falla en la segunda: entre las desventajas del NAS está \"No es escalable\". \"Fácilmente expandible\" es una ventaja de la SAN. Fibra o iSCSI con muy alta disponibilidad es la descripción de la SAN (p13)."
  },
  {
   "id": "m5-q11",
   "seccion": "m5-s2",
   "tema": "SAN",
   "pide": "verdaderas",
   "sobre": "la SAN (Storage Area Network)",
   "opciones": [
    {
     "t": "Ofrece una muy alta disponibilidad, flexibilidad y performance.",
     "v": true
    },
    {
     "t": "El sistema de almacenamiento puede ser implementado utilizando Fibra o iSCSI.",
     "v": true
    },
    {
     "t": "Tiene como desventajas dispositivos de mayor costo y administración más costosa.",
     "v": true
    },
    {
     "t": "Tiene tiempos de acceso rápido, pero no es fácilmente expandible.",
     "v": false
    },
    {
     "t": "Es fácil de configurar y económica, aunque queda aislada del resto.",
     "v": false
    }
   ],
   "explicacion": "Según M5 p13, la SAN ofrece muy alta disponibilidad, flexibilidad y performance, se implementa con Fibra o iSCSI, y sus desventajas son el mayor costo de los dispositivos y una administración más costosa. Entre sus ventajas figura \"Fácilmente expandible\", así que la cláusula \"pero no es fácilmente expandible\" la vuelve falsa. \"Fácil de configurar, económica y aislada\" son atributos del DAS (p9)."
  },
  {
   "id": "m5-q12",
   "seccion": "m5-s2",
   "tema": "DAS, NAS y SAN",
   "pide": "falsas",
   "sobre": "DAS, NAS y SAN",
   "opciones": [
    {
     "t": "El DAS es un sistema de almacenamiento lento.",
     "v": true
    },
    {
     "t": "La SAN tiene un alto nivel de redundancia y almacenamiento centralizado.",
     "v": true
    },
    {
     "t": "El NAS es accedido a nivel de archivo, mediante CIFS o NFS.",
     "v": true
    },
    {
     "t": "El DAS es económico y, como se conecta a varios servidores, no queda aislado.",
     "v": false
    },
    {
     "t": "El NAS ofrece tiempos de acceso rápido y alta redundancia a bajo costo.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. El DAS es económico, pero la diapositiva (M5 p9) dice que es aislado porque se conecta a UN único servidor: la segunda mitad es falsa. La del NAS le pega ventajas de la SAN (acceso rápido, alta redundancia) al bajo costo del NAS, que en realidad tiene baja performance de acceso (p11). Son verdaderas: el DAS lento (p9), la SAN redundante y centralizada (p13), y el NAS con File-level access CIFS/NFS (diagrama de p11)."
  },
  {
   "id": "m5-q13",
   "seccion": "m5-s2",
   "tema": "Esquemas de conexión",
   "pide": "verdaderas",
   "sobre": "los esquemas de conexión de DAS, NAS y SAN de la cátedra",
   "opciones": [
    {
     "t": "En el esquema de DAS, los cajones con discos cuelgan directamente de cada servidor.",
     "v": true
    },
    {
     "t": "En el esquema de NAS, el NAS Storage Server se enchufa al mismo Ethernet Switch que los clientes.",
     "v": true
    },
    {
     "t": "En el esquema de SAN, los servidores llegan al almacenamiento Fiber Channel por un FC Switch.",
     "v": true
    },
    {
     "t": "En el esquema de SAN, el almacenamiento iSCSI cuelga directamente de un único servidor.",
     "v": false
    },
    {
     "t": "En el esquema de DAS, los cajones con discos están conectados al Ethernet Switch de la LAN.",
     "v": false
    }
   ],
   "explicacion": "En el diagrama de M5 p10 cada servidor tiene su cajón de discos debajo, conectado a él y no al switch: por eso el DAS es aislado. En el de p12 el NAS Storage Server está conectado al Ethernet Switch, junto a clientes y servidores. En el de p14 los servidores llegan al Almacenamiento Fiber Channel por un FC Switch, y el Almacenamiento iSCSI está conectado a la red Ethernet, no colgado de un único servidor como un DAS."
  },
  {
   "id": "m5-q14",
   "seccion": "m5-s2",
   "tema": "Desventajas",
   "pide": "verdaderas",
   "sobre": "las desventajas de cada tecnología de almacenamiento",
   "opciones": [
    {
     "t": "La SAN tiene como desventaja una administración más costosa.",
     "v": true
    },
    {
     "t": "El NAS tiene como desventaja que no es escalable.",
     "v": true
    },
    {
     "t": "El DAS tiene como desventaja una administración más costosa.",
     "v": false
    },
    {
     "t": "La SAN tiene como desventaja que es un sistema aislado y lento.",
     "v": false
    },
    {
     "t": "El NAS tiene como desventaja que sus dispositivos son de mayor costo.",
     "v": false
    }
   ],
   "explicacion": "Desventajas en la cátedra: DAS, aislado (un único servidor) y lento (M5 p9); NAS, baja performance de acceso y no escalable (p11); SAN, dispositivos de mayor costo y administración más costosa (p13). Por eso son verdaderas la administración costosa de la SAN y la falta de escalabilidad del NAS. Las otras cruzan desventajas: la administración costosa no es del DAS; aislado y lento es del DAS, no de la SAN; y el mayor costo es de la SAN, porque el NAS tiene bajo costo."
  },
  {
   "id": "m5-q15",
   "seccion": "m5-s2",
   "tema": "Ventajas",
   "pide": "falsas",
   "sobre": "las ventajas de cada tecnología de almacenamiento",
   "opciones": [
    {
     "t": "La SAN es fácilmente expandible.",
     "v": true
    },
    {
     "t": "El NAS es fácil de configurar.",
     "v": true
    },
    {
     "t": "El DAS es una solución económica.",
     "v": true
    },
    {
     "t": "El DAS ofrece almacenamiento centralizado a todos los servidores.",
     "v": false
    },
    {
     "t": "La SAN es una solución económica y fácil de configurar.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. El DAS no centraliza nada: se conecta a un único servidor y por eso es un sistema aislado (M5 p9). Almacenamiento centralizado es ventaja de la SAN (p13), y el NAS es una alternativa centralizada barata (p11). La SAN no es económica: sus desventajas son el mayor costo de dispositivos y de administración. Económico y fácil de configurar son las ventajas del DAS. Las otras tres son textuales."
  },
  {
   "id": "m5-q16",
   "seccion": "m5-s9",
   "tema": "Espacios de almacenamiento",
   "pide": "verdaderas",
   "sobre": "los Espacios de Almacenamiento",
   "opciones": [
    {
     "t": "Se usan para agregar cualquier tipo y tamaño de disco físico a un pool de almacenamiento.",
     "v": true
    },
    {
     "t": "A partir de los pools definidos se crean discos virtuales de alta disponibilidad.",
     "v": true
    },
    {
     "t": "Los drives virtuales deben ser considerados como un drive en el administrador de discos.",
     "v": true
    },
    {
     "t": "Los drives virtuales son considerados virtual hard disks (VHD) en el administrador de discos de Windows.",
     "v": false
    },
    {
     "t": "Sólo admiten en un mismo pool discos físicos del mismo tipo, tamaño y bus.",
     "v": false
    }
   ],
   "explicacion": "M5 p25: los espacios de almacenamiento agregan \"cualquier tipo y tamaño de disco físico\" al pool y a partir de él crean discos virtuales de alta disponibilidad. La misma diapositiva aclara que \"los drives virtuales no son considerados virtual hard disk (VHDs)\" y que deben considerarse un drive en el administrador de discos. La restricción \"sólo del mismo tipo y bus\" es inventada: en p26 el pool mezcla discos SATA, USB y File Backed Virtual, y en p29 mezcla SSD con HDD."
  },
  {
   "id": "m5-q17",
   "seccion": "m5-s9",
   "tema": "Requisitos del disco virtual",
   "pide": "verdaderas",
   "sobre": "lo necesario para crear un disco virtual en Espacios de Almacenamiento",
   "opciones": [
    {
     "t": "Uno o más discos físicos.",
     "v": true
    },
    {
     "t": "Un pool de discos que incluya los discos físicos.",
     "v": true
    },
    {
     "t": "Virtual drives creados con los discos del pool de almacenamiento.",
     "v": true
    },
    {
     "t": "Drives de discos que están basados en los virtual drives.",
     "v": true
    },
    {
     "t": "Un archivo VHD por cada disco físico que forma parte del pool.",
     "v": false
    }
   ],
   "explicacion": "M5 p25 lista los cuatro requisitos tal cual: uno o más discos físicos, un pool que los incluya, virtual drives creados con los discos del pool, y drives de discos basados en esos virtual drives. Arman la pila Physical Disks, Storage Pool, Virtual Disk y Disk Drive. El VHD no participa: la diapositiva aclara que los drives virtuales NO son VHD. El VHD/VHDX es el disco de una máquina virtual de Hyper-V (M8)."
  },
  {
   "id": "m5-q18",
   "seccion": "m5-s9",
   "tema": "Asistentes",
   "pide": "falsas",
   "sobre": "la creación de pools y discos virtuales en Espacios de Almacenamiento",
   "opciones": [
    {
     "t": "Al crear el pool se puede asignar un disco como hot spare para reemplazar discos con falla.",
     "v": true
    },
    {
     "t": "En el asistente del disco virtual se elige el Storage Layout, por ejemplo Mirror o Parity.",
     "v": true
    },
    {
     "t": "En el asistente del disco virtual se elige el tipo de provisioning, por ejemplo Fixed.",
     "v": true
    },
    {
     "t": "Un pool puede combinar discos SATA y USB, pero no discos SSD junto con discos HDD.",
     "v": false
    },
    {
     "t": "Cada pool admite un único disco virtual, y cada disco virtual admite un único volumen.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. En el esquema de M5 p29 Pool1 combina tres SSD con varios HDD, así que la cláusula \"pero no SSD con HDD\" es falsa. En el mismo esquema Pool1 tiene dos discos virtuales (VDisk1 y VDisk2) y VDisk3 tiene dos volúmenes (T: y C:\\Share\\Folder2): las dos restricciones son inventadas. Son verdaderas: el hot spare del New Storage Pool Wizard (p26), y el Storage Layout y el Provisioning del New Virtual Disk Wizard (p27, Parity y Fixed; p28, Mirror)."
  },
  {
   "id": "m5-q19",
   "seccion": "m5-s9",
   "tema": "Administración avanzada",
   "pide": "verdaderas",
   "sobre": "la administración de los Espacios de Almacenamiento",
   "opciones": [
    {
     "t": "La administración básica se puede hacer desde el administrador de discos.",
     "v": true
    },
    {
     "t": "Una administración avanzada requiere el uso de comandos de Windows PowerShell.",
     "v": true
    },
    {
     "t": "Según la cátedra, el cmdlet Get-StoragePool lista los pools de almacenamiento.",
     "v": true
    },
    {
     "t": "Según la cátedra, Repair-VirtualDisk lista los discos físicos con fallas.",
     "v": false
    },
    {
     "t": "Según la cátedra, Get-VirtualDisk | Get-PhysicalDisk repara los discos virtuales del pool.",
     "v": false
    }
   ],
   "explicacion": "M5 p30: la administración básica se hace desde el administrador de discos y la avanzada requiere PowerShell. En la tabla, Get-StoragePool lista los pools; Repair-VirtualDisk REPARA discos virtuales; los discos con fallas se listan con Get-PhysicalDisk filtrado por HealthStatus distinto de Healthy; y Get-VirtualDisk | Get-PhysicalDisk lista los discos físicos que usa un virtual disk. Los dos distractores intercambian las descripciones de cmdlets reales."
  },
  {
   "id": "m5-q20",
   "seccion": "m5-s9",
   "tema": "Esquema de pools",
   "pide": "verdaderas",
   "sobre": "el esquema de Espacios de Almacenamiento de un servidor con dos pools",
   "opciones": [
    {
     "t": "Un pool puede crecer agregando discos, y ese espacio puede llegar al disco virtual y al volumen.",
     "v": true
    },
    {
     "t": "Un mismo disco virtual puede contener más de un volumen.",
     "v": true
    },
    {
     "t": "Todo el espacio de un pool debe quedar asignado a discos virtuales; no puede sobrar.",
     "v": false
    },
    {
     "t": "Un volumen sólo puede identificarse con una letra de unidad, como S: o T:.",
     "v": false
    },
    {
     "t": "Cada disco virtual del pool debe tener el mismo tamaño que los demás.",
     "v": false
    }
   ],
   "explicacion": "En M5 p29, a Pool1 se le agregan dos HDD (\"Added space\") y el espacio sube a VDisk2 y al volumen S:. VDisk3 tiene dos volúmenes, T: y C:\\Share\\Folder2. Pool2 muestra \"Unused space in Pool2\", así que puede sobrar espacio. Hay volúmenes montados en carpetas (C:\\Share\\Folder1), no sólo con letra. VDisk1 y VDisk2 tienen tamaños distintos en el dibujo, así que la regla de \"mismo tamaño\" es inventada."
  },
  {
   "id": "m5-q21",
   "seccion": "m5-s9",
   "tema": "Pila de componentes",
   "pide": "falsas",
   "sobre": "la pila de componentes de los Espacios de Almacenamiento",
   "opciones": [
    {
     "t": "De abajo hacia arriba: Physical Disks, Storage Pool, Virtual Disk y Disk Drive.",
     "v": true
    },
    {
     "t": "El disco virtual se crea dentro del storage pool.",
     "v": true
    },
    {
     "t": "Sobre el disco virtual se crea el volumen con la acción New Volume.",
     "v": true
    },
    {
     "t": "El storage pool se crea dentro de un disco virtual, armado sobre un volumen.",
     "v": false
    }
   ],
   "explicacion": "Se pide la falsa. La pila de M5 p25 va de Physical Disks a Storage Pool, Virtual Disk y Disk Drive. En p27 el asistente rotula \"Virtual disk created inside the storage pool\", y en p28 el menú contextual del disco virtual ofrece New Volume. La afirmación que pone el pool dentro de un disco virtual, y éste sobre un volumen, invierte el orden de las capas."
  },
  {
   "id": "m5-q22",
   "seccion": "m5-s5",
   "tema": "Discos básicos y dinámicos",
   "pide": "falsas",
   "sobre": "los discos básicos y dinámicos",
   "opciones": [
    {
     "t": "Los discos básicos representan el almacenamiento por defecto de Windows.",
     "v": true
    },
    {
     "t": "Los discos dinámicos pueden ser modificados sin reinicializar Windows.",
     "v": true
    },
    {
     "t": "Los discos básicos pueden configurar distintos tipos de volúmenes y son el almacenamiento por defecto.",
     "v": false
    },
    {
     "t": "Los discos dinámicos proveen diferentes opciones para la configuración de volúmenes.",
     "v": true
    },
    {
     "t": "Los discos dinámicos son el almacenamiento por defecto de Windows, igual que los básicos.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. Es el distractor del MOD MC6e: \"pueden configurar distintos tipos de volúmenes\" es un atributo de los DINÁMICOS (M5 p18), pegado a una verdad de los básicos (el almacenamiento por defecto). Como una mitad es falsa, toda la afirmación es falsa. Los dinámicos no son el almacenamiento por defecto: lo son sólo los básicos. Las otras tres salen textuales de p18."
  },
  {
   "id": "m5-q23",
   "seccion": "m5-s5",
   "tema": "Volumen de sistema y de booteo",
   "pide": "verdaderas",
   "sobre": "los volúmenes de sistema y de booteo",
   "opciones": [
    {
     "t": "El volumen de sistema almacena los archivos requeridos para cargar el sistema operativo.",
     "v": true
    },
    {
     "t": "El volumen de booteo almacena los demás archivos de Windows (%systemroot%/system32).",
     "v": true
    },
    {
     "t": "El volumen de sistema almacena %systemroot%/system32, y el de booteo, los archivos de carga del SO.",
     "v": false
    },
    {
     "t": "El volumen de booteo almacena sólo los archivos requeridos para cargar el SO.",
     "v": false
    }
   ],
   "explicacion": "M5 p18: el volumen de SISTEMA guarda los archivos requeridos para cargar el sistema operativo, y el de BOOTEO guarda los demás archivos de Windows (%systemroot%/system32). Los nombres son contraintuitivos, y la cátedra puede intercambiarlos. Eso hacen los dos distractores: uno invierte las dos definiciones y el otro le asigna al de booteo la función del de sistema."
  },
  {
   "id": "m5-q24",
   "seccion": "m5-s4",
   "tema": "MBR y GPT",
   "pide": "verdaderas",
   "sobre": "los formatos de tabla de partición",
   "opciones": [
    {
     "t": "MBR nació a principios de los años 80 y soporta hasta 4 particiones primarias por drive.",
     "v": true
    },
    {
     "t": "GPT es el sucesor de MBR y soporta hasta 128 particiones primarias por drive.",
     "v": true
    },
    {
     "t": "Con MBR se puede particionar un disco de hasta 2 TB.",
     "v": true
    },
    {
     "t": "Con GPT se puede particionar un disco de hasta 2 TB, el mismo límite que MBR.",
     "v": false
    },
    {
     "t": "MBR soporta hasta 128 particiones primarias, pero sólo en discos de hasta 18 EB.",
     "v": false
    }
   ],
   "explicacion": "M5 p17: MBR es el formato estándar nacido a principios de los 80, con hasta 4 particiones primarias por drive y discos de hasta 2 TB. GPT es su sucesor, con hasta 128 particiones primarias y discos de hasta 18 EB. El distractor de GPT le pone el límite de 2 TB de MBR. El de MBR le asigna los dos valores de GPT (128 particiones y 18 EB)."
  },
  {
   "id": "m5-q25",
   "seccion": "m5-s8",
   "tema": "Extender y encoger",
   "pide": "verdaderas",
   "sobre": "extender y encoger volúmenes",
   "opciones": [
    {
     "t": "Los volúmenes NTFS se pueden extender y también encoger.",
     "v": true
    },
    {
     "t": "Los volúmenes ReFS sólo pueden ser extendidos.",
     "v": true
    },
    {
     "t": "Los volúmenes FAT, FAT32 y exFAT se pueden extender, pero no encoger.",
     "v": false
    },
    {
     "t": "Si existen clusters con fallas no se podrá encoger la partición.",
     "v": true
    },
    {
     "t": "Se puede encoger una partición por debajo del tamaño del archivo de paginación.",
     "v": false
    }
   ],
   "explicacion": "M5 p24: NTFS se extiende y se encoge; ReFS sólo se extiende; FAT/FAT32/exFAT \"no pueden ser cambiados de tamaño\", ni para arriba ni para abajo, así que el \"se pueden extender\" es falso; con clusters con fallas no se puede encoger. Una partición se encoge sólo HASTA el tamaño de los archivos inamovibles, como el archivo de paginación, no por debajo."
  },
  {
   "id": "m5-q26",
   "seccion": "m5-s7",
   "tema": "Puntos de montaje y enlaces",
   "pide": "verdaderas",
   "sobre": "los puntos de montaje y los enlaces",
   "opciones": [
    {
     "t": "Permiten montar volúmenes o discos como carpetas en lugar de usar letras de drive.",
     "v": true
    },
    {
     "t": "Se usan cuando no hay letras de drive disponibles para crear nuevos volúmenes.",
     "v": true
    },
    {
     "t": "Permiten adicionar espacio en disco sin cambiar la estructura de carpetas.",
     "v": true
    },
    {
     "t": "Un archivo enlazado (link file) contiene una referencia a otro archivo o directorio.",
     "v": true
    },
    {
     "t": "Un punto de montaje sólo puede apuntar a un volumen que ya tiene letra asignada.",
     "v": false
    }
   ],
   "explicacion": "Las tres primeras son los usos de los puntos de montaje según M5 p23, y la cuarta es la definición textual de archivo enlazado, que puede ser enlace a archivo simbólico o a directorio simbólico. La restricción de que el volumen ya tenga letra es inventada y contradice el propósito: el punto de montaje se usa justamente EN LUGAR de una letra, o cuando no quedan letras disponibles."
  },
  {
   "id": "m5-q27",
   "seccion": "m5-s10",
   "tema": "Permisos NTFS",
   "pide": "verdaderas",
   "sobre": "los permisos NTFS",
   "opciones": [
    {
     "t": "Controlan el acceso a archivos y carpetas en volúmenes formateados con NTFS.",
     "v": true
    },
    {
     "t": "Son configurados en los archivos y en las carpetas.",
     "v": true
    },
    {
     "t": "Pueden configurarse como permitir o denegar, y se heredan de las carpetas padres.",
     "v": true
    },
    {
     "t": "Se configuran sobre las carpetas, pero no sobre los archivos individuales.",
     "v": false
    },
    {
     "t": "Sólo admiten permitir; la denegación se hace con permisos de compartida.",
     "v": false
    }
   ],
   "explicacion": "M5 p31: los permisos NTFS controlan el acceso a archivos y carpetas en volúmenes NTFS, se configuran en archivos Y carpetas, pueden ser permitir o denegar, y se heredan de las carpetas padres. La cláusula \"pero no sobre los archivos\" es la misma trampa de P25-T2 MC8b. La de \"sólo admiten permitir\" inventa una restricción: NTFS tiene Allow y Deny (capturas de p34 y p35)."
  },
  {
   "id": "m5-q28",
   "seccion": "m5-s10",
   "tema": "Precedencia",
   "pide": "verdaderas",
   "sobre": "la precedencia de los permisos NTFS en caso de conflicto",
   "opciones": [
    {
     "t": "Un denegar explícito tiene precedencia sobre un permitir explícito.",
     "v": true
    },
    {
     "t": "Un permitir explícito tiene precedencia sobre un denegar heredado.",
     "v": true
    },
    {
     "t": "Un denegar heredado tiene precedencia sobre un permitir explícito del objeto.",
     "v": false
    },
    {
     "t": "Un permitir heredado tiene precedencia sobre un denegar heredado.",
     "v": false
    },
    {
     "t": "Un denegar heredado tiene precedencia sobre un permitir heredado.",
     "v": true
    }
   ],
   "explicacion": "El orden de M5 p31 es: 1) denegar explícito, 2) permitir explícito, 3) denegar heredado, 4) permitir heredado. Lo explícito gana sobre lo heredado, y dentro de cada nivel el denegar gana. Por eso un permitir explícito (2) le gana a un denegar heredado (3): la afirmación contraria es falsa, aunque suene a \"denegar siempre gana\". Un permitir heredado (4) no le gana a un denegar heredado (3)."
  },
  {
   "id": "m5-q29",
   "seccion": "m5-s11",
   "tema": "Carpetas compartidas",
   "pide": "falsas",
   "sobre": "las carpetas compartidas",
   "opciones": [
    {
     "t": "Son carpetas a las cuales se les permite ser accedidas desde la red.",
     "v": true
    },
    {
     "t": "Se accede a ellas escribiendo el camino UNC \\\\nombre_servidor\\nombrecompartido.",
     "v": true
    },
    {
     "t": "Las carpetas pueden ser compartidas, como así también los archivos individuales.",
     "v": false
    },
    {
     "t": "Agregando $ al final del nombre del servidor, el recurso queda oculto.",
     "v": false
    },
    {
     "t": "Sus permisos son Full Control, Change y Read, cada uno con Allow o Deny.",
     "v": true
    }
   ],
   "explicacion": "Se piden las falsas. M5 p32 dice \"las carpetas pueden ser compartidas, no así los archivos\": el \"como así también\" la invierte. El $ que oculta el recurso va al final del NOMBRE COMPARTIDO (\\\\nombre_servidor\\nombrecompartido$), no del servidor. Son verdaderas la definición, el camino UNC (p32) y los tres permisos de compartida con Allow/Deny de la captura de p33."
  },
  {
   "id": "m5-q30",
   "seccion": "m5-s14",
   "tema": "Permisos efectivos",
   "pide": "verdaderas",
   "sobre": "los permisos efectivos al acceder a una carpeta compartida desde la red",
   "opciones": [
    {
     "t": "Al combinar permisos de compartida y NTFS, tiene validez el más restrictivo de los dos.",
     "v": true
    },
    {
     "t": "Con Change en la compartida y Read en NTFS, el usuario sólo puede leer.",
     "v": true
    },
    {
     "t": "Con Read en la compartida y Modify en NTFS, el usuario puede modificar.",
     "v": false
    },
    {
     "t": "Si ambos tipos de permiso no están bien configurados, se deniega el acceso.",
     "v": true
    },
    {
     "t": "Al combinar permisos de compartida y NTFS, vale el más permisivo de los dos.",
     "v": false
    }
   ],
   "explicacion": "M5 p38: al combinar permisos de compartida y NTFS vale el MÁS RESTRICTIVO, y si los dos no están correctamente configurados se deniega el acceso. Con Change más Read, el más restrictivo es Read: sólo lee. Con Read más Modify también manda Read, así que no puede modificar desde la red. La afirmación del \"más permisivo\" invierte la regla."
  },
  {
   "id": "m5-q31",
   "seccion": "m5-s14",
   "tema": "Permisos sobre carpetas",
   "pide": "falsas",
   "sobre": "la asignación de permisos sobre carpetas y archivos",
   "opciones": [
    {
     "t": "A una cuenta de usuario se le pueden asignar permisos NTFS sobre una carpeta y sobre un archivo.",
     "v": true
    },
    {
     "t": "A una cuenta de usuario se le asignan permisos NTFS sobre una carpeta, pero no de compartida sobre ella.",
     "v": false
    },
    {
     "t": "A un grupo de seguridad global se le pueden asignar permisos NTFS y de carpeta compartida.",
     "v": true
    },
    {
     "t": "A un grupo de distribución global se le pueden asignar permisos NTFS sobre una carpeta.",
     "v": false
    },
    {
     "t": "A una cuenta de usuario se le asignan permisos NTFS sobre una carpeta, pero no sobre un archivo.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas, y son los distractores reales. P25-T1 MC8b: sobre una misma carpeta se le pueden dar al usuario permisos NTFS Y de compartida, así que el \"pero no\" es falso. P25-T2 MC8b: NTFS se configura en archivos y carpetas (M5 p31). MOD MC6c: un grupo de DISTRIBUCIÓN no sirve para asignar permisos, sólo los de seguridad (M3). Son verdaderas la asignación de NTFS a carpeta y archivo, y la del grupo de seguridad global con NTFS y compartida."
  },
  {
   "id": "m5-q32",
   "seccion": "m5-s13",
   "tema": "Herencia",
   "pide": "verdaderas",
   "sobre": "la herencia de permisos",
   "opciones": [
    {
     "t": "Permite administrar el acceso a los recursos sin asignar explícitamente permisos a cada objeto.",
     "v": true
    },
    {
     "t": "Por defecto los permisos se heredan de padre a hijo en una relación de herencia.",
     "v": true
    },
    {
     "t": "Se puede bloquear a nivel carpeta, pero no a nivel de archivos.",
     "v": false
    },
    {
     "t": "Una vez bloqueada, ya no se pueden propagar permisos nuevos a los hijos.",
     "v": false
    },
    {
     "t": "En Advanced Security Settings, la columna Inherited from indica el origen del permiso heredado.",
     "v": true
    }
   ],
   "explicacion": "M5 p36: la herencia administra los accesos sin asignar permisos explícitos a cada objeto, y por defecto va de padre a hijo. Se puede bloquear a nivel carpeta Y a nivel archivo, y se bloquea en una carpeta justamente \"para propagar los nuevos permisos a los objetos hijos\": los dos distractores contradicen eso. En la captura de p37, la columna Inherited from muestra C:\\Users\\Administrator\\ para los heredados y None para el permiso explícito de AJones."
  },
  {
   "id": "m5-q33",
   "seccion": "m5-s12",
   "tema": "Estándar y primitivos",
   "pide": "verdaderas",
   "sobre": "los permisos NTFS estándar y primitivos",
   "opciones": [
    {
     "t": "Los estándar son Full control, Modify, Read & execute, List folder contents, Read y Write.",
     "v": true
    },
    {
     "t": "Los primitivos incluyen, entre otros, Read Attributes, Create Files / Write Data y Delete.",
     "v": true
    },
    {
     "t": "Los estándar son Full Control, Change y Read, y se configuran desde la ventana Advanced Sharing.",
     "v": false
    },
    {
     "t": "Los primitivos sólo admiten Allow; para denegar hay que usar los estándar.",
     "v": false
    },
    {
     "t": "Los primitivos se aplican siempre a toda la carpeta, sin elegir dónde se aplican.",
     "v": false
    }
   ],
   "explicacion": "La captura de M5 p34 (pestaña Security) muestra los seis estándar: Full control, Modify, Read & execute, List folder contents, Read y Write. La de p35 (Permission Entry) muestra los primitivos: Traverse Folder, Read Attributes, Create Files / Write Data, Delete, Read Permissions, etc. Full Control, Change y Read en Advanced Sharing son los permisos de CARPETA COMPARTIDA (p33). Los primitivos tienen columnas Allow y Deny, y un campo \"Apply onto\" (This folder only) para elegir el ámbito."
  },
  {
   "id": "m5-q34",
   "seccion": "m5-s6",
   "tema": "Sistemas de archivos",
   "pide": "verdaderas",
   "sobre": "los sistemas de archivos de Windows Server 2012",
   "opciones": [
    {
     "t": "NTFS provee metadata, auditoría y seguridad mediante ACLs y encriptación.",
     "v": true
    },
    {
     "t": "exFAT es desarrollado para discos flash.",
     "v": true
    },
    {
     "t": "ReFS es compatible con NTFS y mejora la verificación y corrección de errores.",
     "v": true
    },
    {
     "t": "Con ReFS, el scrubber verifica los checksums de todas las copias y autocorrige.",
     "v": true
    },
    {
     "t": "FAT32 provee auditoría y seguridad con ACLs, pero admite discos más chicos que NTFS.",
     "v": false
    }
   ],
   "explicacion": "M5 p20: FAT es un sistema básico con límites de tamaño (FAT32 admite discos más grandes; exFAT es para discos flash); NTFS provee metadata, auditoría y seguridad con ACLs y encriptación; ReFS es compatible con NTFS y mejora la verificación y corrección de errores. En el diagrama de p22, con ReFS el scrubber verifica checksums en todas las copias y autocorrige. Auditoría y ACLs son de NTFS: el distractor se los pega a FAT32."
  },
  {
   "id": "m5-q35",
   "seccion": "m5-s17",
   "tema": "Shadow copies",
   "pide": "falsas",
   "sobre": "las shadow copies",
   "opciones": [
    {
     "t": "Permiten acceder a versiones previas de archivos.",
     "v": true
    },
    {
     "t": "Usan espacio del mismo volumen y, si el disco se llena, eliminan copias viejas.",
     "v": true
    },
    {
     "t": "Pueden reemplazar el backup, porque guardan versiones previas en el mismo volumen.",
     "v": false
    },
    {
     "t": "Son una facilidad apropiada para recuperar bases de datos.",
     "v": false
    },
    {
     "t": "Su programación por defecto es a las 7:00 AM y al mediodía.",
     "v": true
    }
   ],
   "explicacion": "Se piden las falsas. M5 p41 dice que las shadow copies \"no deben reemplazar a los esquemas de backup\" y que \"no es una facilidad apropiada para recuperar bases de datos\": los dos distractores invierten esas frases. Justamente porque usan el mismo volumen, si se pierde el volumen se pierden las copias. Son verdaderas: acceso a versiones previas, mismo volumen con borrado de copias viejas al llenarse (p41) y programación por defecto 7:00 AM y mediodía (p42)."
  },
  {
   "id": "m5-q36",
   "seccion": "m5-s17",
   "tema": "Restaurar versiones previas",
   "pide": "verdaderas",
   "sobre": "la planificación y restauración de shadow copies",
   "opciones": [
    {
     "t": "Se planifican según la capacidad de almacenamiento y la frecuencia e importancia de los cambios.",
     "v": true
    },
    {
     "t": "Las versiones previas son accesibles desde las Propiedades de un archivo o carpeta.",
     "v": true
    },
    {
     "t": "Los usuarios pueden restaurar versiones previas desde la red.",
     "v": true
    },
    {
     "t": "Sólo los administradores pueden restaurar archivos, y únicamente en el servidor.",
     "v": false
    },
    {
     "t": "Una versión previa sólo puede restaurarse en su ubicación original, nunca en otra.",
     "v": false
    }
   ],
   "explicacion": "M5 p42: las copias se planifican en base a capacidad de almacenamiento, frecuencia de cambios e importancia de los cambios. M5 p43: las versiones previas se acceden desde Propiedades; los administradores restauran en el servidor y los usuarios desde la red; \"todos los usuarios pueden restaurar archivos o carpetas\"; y se puede copiar a una ubicación alternativa. Los dos distractores inventan restricciones (\"sólo administradores\", \"nunca en otra ubicación\")."
  },
  {
   "id": "m5-q37",
   "seccion": "m5-s15",
   "tema": "ABE y archivos offline",
   "pide": "verdaderas",
   "sobre": "la enumeración basada en acceso y los archivos offline",
   "opciones": [
    {
     "t": "ABE controla la visibilidad de las carpetas compartidas según los permisos configurados.",
     "v": true
    },
    {
     "t": "ABE es nativa de Windows Server 2012 y se configura en cada carpeta compartida.",
     "v": true
    },
    {
     "t": "ABE se configura una única vez para todo el servidor, no por carpeta compartida.",
     "v": false
    },
    {
     "t": "Los archivos offline usan espacio del disco local del cliente como caché de red.",
     "v": true
    },
    {
     "t": "Los archivos offline guardan la caché en el servidor, para cuando el cliente se desconecta.",
     "v": false
    }
   ],
   "explicacion": "M5 p39: la enumeración basada en acceso controla la visibilidad de las carpetas compartidas según sus permisos, es nativa de Windows Server 2012, está disponible para carpetas compartidas y es configurable para CADA una de ellas (el TP5 la habilita en la carpeta Data). M5 p40: los archivos offline reservan espacio en el disco LOCAL del cliente como caché de archivos de red. Una caché en el servidor no serviría con el cliente desconectado."
  },
  {
   "id": "m5-q38",
   "seccion": "m5-s18",
   "tema": "Enhanced Point and Print",
   "pide": "verdaderas",
   "sobre": "Enhanced Point and Print y los beneficios de la impresión de red",
   "opciones": [
    {
     "t": "Usa el modelo v4 para simplificar la administración de drivers de impresoras de red.",
     "v": true
    },
    {
     "t": "Los servidores de impresión no necesitan almacenar los drivers de los clientes.",
     "v": true
    },
    {
     "t": "Un único driver puede soportar múltiples dispositivos.",
     "v": true
    },
    {
     "t": "El driver y la interfaz de usuario de la impresora deben desplegarse siempre juntos, en el mismo paquete.",
     "v": false
    },
    {
     "t": "Las impresoras del servicio de impresión de red se encuentran listadas en AD DS.",
     "v": true
    }
   ],
   "explicacion": "M5 p46: Enhanced Point and Print usa el modelo v4; los servidores no necesitan guardar los drivers de los clientes; los drivers quedan aislados; un único driver soporta múltiples dispositivos; los paquetes son chicos; y el driver y la interfaz de usuario \"pueden desplegarse independientemente\", así que el \"siempre juntos\" es falso. Que las impresoras están listadas en AD DS es uno de los beneficios de p45."
  },
  {
   "id": "m5-q39",
   "seccion": "m5-s20",
   "tema": "Printer pooling",
   "pide": "falsas",
   "sobre": "el printer pooling",
   "opciones": [
    {
     "t": "Combina múltiples impresoras físicas en una única unidad lógica.",
     "v": true
    },
    {
     "t": "Incrementa la disponibilidad y la escalabilidad de la impresión.",
     "v": true
    },
    {
     "t": "Requiere que todas las impresoras usen el mismo driver.",
     "v": true
    },
    {
     "t": "Admite impresoras de distinto driver, si están en la misma ubicación.",
     "v": false
    },
    {
     "t": "Admite impresoras de distintas sucursales, si usan el mismo driver.",
     "v": false
    }
   ],
   "explicacion": "Se piden las falsas. M5 p48: un printer pool combina varias impresoras físicas en una unidad lógica, aumenta la disponibilidad y la escalabilidad, y exige DOS condiciones a la vez: el mismo driver y la misma ubicación. Cada distractor cumple una condición y viola la otra. Para sucursales, la diapositiva propone otra cosa: la impresión directa en sucursales (p54)."
  },
  {
   "id": "m5-q40",
   "seccion": "m5-s19",
   "tema": "Permisos de impresión",
   "pide": "verdaderas",
   "sobre": "los permisos de impresión y la impresión directa en sucursales",
   "opciones": [
    {
     "t": "Por defecto, el grupo especial Everyone puede imprimir y administrar sus propios trabajos.",
     "v": true
    },
    {
     "t": "Los permisos configurables son imprimir, administrar la cola y administrar documentos.",
     "v": true
    },
    {
     "t": "Por defecto, Everyone puede imprimir y administrar los trabajos de todos los usuarios del dominio.",
     "v": false
    },
    {
     "t": "En la impresión directa en sucursales, el trabajo va del cliente a la impresora local.",
     "v": true
    },
    {
     "t": "En la impresión directa en sucursales, el trabajo pasa siempre por casa central.",
     "v": false
    }
   ],
   "explicacion": "M5 p47: por defecto Everyone puede imprimir y administrar SUS PROPIOS trabajos, no los de todos (eso es el permiso administrar documentos). Los permisos configurables son imprimir, administrar la cola de impresión y administrar documentos (Print, Manage printers y Manage documents en p49–50). En el diagrama de p54, el cliente sólo manda el requerimiento al Print Server de casa central, recibe la redirección y envía el trabajo directo a la Managed Printer de la sucursal."
  },
  {
   "id": "m5-r01",
   "seccion": "m5-sp",
   "tema": "Objetivo del RAID",
   "pide": "cuales",
   "sobre": "El responsable de sistemas de una PyME compra un servidor con cuatro discos y le pide a la controladora configurar RAID. El gerente quiere saber para qué. ¿Cuál o cuáles de las siguientes afirmaciones describen correctamente el objetivo principal del RAID en ese servidor?",
   "opciones": [
    {
     "t": "Combinar los discos físicos para que el servidor tolere la falla de un disco y, según el nivel elegido, también gane rendimiento.",
     "v": true
    },
    {
     "t": "Combinar los discos físicos para poder tomar snapshots de las particiones y restaurarlas después, algo que sin RAID no se puede hacer en un servidor.",
     "v": false
    },
    {
     "t": "Combinar los discos físicos con tolerancia a fallas, de modo que el servidor ya no necesite un esquema de backup aparte.",
     "v": false
    },
    {
     "t": "Dividir los discos físicos en varias unidades lógicas de almacenamiento, que es algo que sólo permite una controladora RAID.",
     "v": false
    }
   ],
   "explicacion": "La correcta es la que combina discos para tolerancia a fallas y, según el nivel, rendimiento: es el objetivo que el profesor dio por bueno en el parcial (\"según la configuración\"). Los snapshots no requieren RAID (\"le podés hacer snapshot sobre un disco cualquiera\"). Crear unidades lógicas tampoco requiere RAID (\"no necesitás RAID\"). Y p15 dice que RAID no debería reemplazar al backup, así que prescindir de él es falso."
  },
  {
   "id": "m5-r02",
   "seccion": "m5-s3",
   "tema": "Capacidad que se pierde en RAID",
   "pide": "cuales",
   "sobre": "Un administrador compara niveles de RAID para un servidor de archivos usando la tabla de niveles de la cátedra. ¿Cuál o cuáles de las siguientes afirmaciones sobre la capacidad que se pierde son verdaderas?",
   "opciones": [
    {
     "t": "En RAID 1 se pierde la mitad de la capacidad bruta, porque la capacidad útil de ese nivel es del 50 %.",
     "v": true
    },
    {
     "t": "En RAID 5 la capacidad útil va del 67 % al 94 %, así que lo que se pierde depende de la cantidad de discos.",
     "v": true
    },
    {
     "t": "Todo nivel de RAID que da tolerancia a fallas pierde, en todos los casos, el 33 % de la capacidad bruta.",
     "v": false
    },
    {
     "t": "RAID 6 tiene la misma capacidad útil que RAID 5, porque los dos toleran la falla de un único disco.",
     "v": false
    }
   ],
   "explicacion": "RAID 1 tiene 50 % útil (\"en espejo se pierde 50\", dijo el profesor) y RAID 5 tiene entre 67 % y 94 % según la tabla de p16: con tres discos pierde 33 %, con más discos pierde menos. Que se pierda el 33 % \"en todos los casos\" es exactamente la opción que el profesor llamó mentira. RAID 6 tolera dos discos (Two-drive failure) y su capacidad útil es 50 % – 88 %, distinta de la de RAID 5."
  },
  {
   "id": "m5-r03",
   "seccion": "m5-s17",
   "tema": "Snapshots sin RAID",
   "pide": "cuales",
   "sobre": "Un servidor de archivos tiene un único disco, sin RAID. El administrador quiere que los usuarios puedan recuperar la versión de la mañana de un documento que pisaron. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   "opciones": [
    {
     "t": "Puede habilitar shadow copies en ese volumen: las versiones previas usan espacio del mismo volumen y no requieren RAID.",
     "v": true
    },
    {
     "t": "Primero tiene que agregar un segundo disco y armar RAID 1, porque sin RAID no se pueden tomar copias instantáneas del volumen.",
     "v": false
    },
    {
     "t": "Tiene que convertir el disco a dinámico, porque las shadow copies sólo funcionan sobre volúmenes reflejados (mirror).",
     "v": false
    },
    {
     "t": "Puede habilitar shadow copies y, con eso, dejar de mantener el esquema de backup que tenía el servidor de archivos.",
     "v": false
    }
   ],
   "explicacion": "Las shadow copies dan acceso a versiones previas y usan espacio del mismo volumen (p41): no piden RAID ni discos dinámicos. Es lo que el profesor dijo en la corrección: \"para hacer snapshot tampoco hace falta tener RAID\". Que haga falta RAID 1 o un volumen reflejado es inventar un requisito. Y dejar el backup es falso porque p41 dice que las shadow copies no deben reemplazar a los esquemas de backup."
  },
  {
   "id": "m5-r04",
   "seccion": "m5-s3",
   "tema": "Elegir nivel de RAID",
   "pide": "cuales",
   "sobre": "Una empresa tiene que elegir un nivel de RAID para cada uno de sus servidores usando la tabla de niveles de la cátedra. ¿Cuál o cuáles de las siguientes elecciones son correctas?",
   "opciones": [
    {
     "t": "Para el sistema operativo de un servidor de bases transaccionales, RAID 1 con dos discos, que tolera la falla de uno.",
     "v": true
    },
    {
     "t": "Para un servidor de archivado que debe tolerar la falla de dos discos a la vez, RAID 6 con al menos cuatro discos.",
     "v": true
    },
    {
     "t": "Para un servidor web con tres discos que debe tolerar la falla de uno, RAID 5, aceptando que escribe más lento.",
     "v": true
    },
    {
     "t": "Para un servidor de bases de datos rápidas, RAID 10 con tres discos, que es la cantidad mínima de ese nivel.",
     "v": false
    }
   ],
   "explicacion": "Las tres primeras coinciden con la tabla de p16: RAID 1 pide 2 discos, tolera un disco y su uso típico es sistema operativo y bases transaccionales; RAID 6 pide 4 discos y tolera dos (data archive); RAID 5 pide 3, tolera uno, lectura alta y escritura baja (web serving). La de RAID 10 falla en el número: la tabla pide 4 discos como mínimo, no 3, aunque el uso (fast databases) sea el correcto."
  },
  {
   "id": "m5-r05",
   "seccion": "m5-s2",
   "tema": "DAS: mismo punto de falla",
   "pide": "cuales",
   "sobre": "Una empresa tiene un servidor de archivos con un cajón de discos conectado directamente a él (DAS). Un fin de semana se quema la fuente del servidor. ¿Cuál o cuáles de las siguientes afirmaciones describen correctamente lo que pasa con el almacenamiento?",
   "opciones": [
    {
     "t": "Los discos quedan inaccesibles hasta reparar el servidor: el servidor y el almacenamiento comparten el punto de falla.",
     "v": true
    },
    {
     "t": "Los discos siguen accesibles desde la red, porque el cajón del DAS está conectado al mismo Ethernet Switch que los clientes.",
     "v": false
    },
    {
     "t": "Los discos quedan inaccesibles, y es así porque un DAS no admite ningún mecanismo de tolerancia a fallas, ni siquiera RAID.",
     "v": false
    },
    {
     "t": "Los otros servidores toman el cajón de discos a través del FC Switch y siguen trabajando sin ninguna interrupción.",
     "v": false
    }
   ],
   "explicacion": "Es la explicación del profesor en la consulta: en un DAS \"el punto de falla del sistema de almacenamiento y el servidor es el mismo\"; si se rompe la fuente \"queda ahí todo en forma local\". Que el cajón esté en el Ethernet Switch describe un NAS, y el FC Switch es de la SAN. La que dice que el DAS no admite tolerancia a fallas tiene bien el resultado pero mal el motivo: el profesor aclaró que se le puede poner RAID, UPS y fuente redundante."
  },
  {
   "id": "m5-r06",
   "seccion": "m5-s5",
   "tema": "Discos básicos y dinámicos",
   "pide": "cuales",
   "sobre": "Un administrador necesita crear en Windows Server 2012 un volumen reflejado (mirror) entre dos discos recién instalados. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   "opciones": [
    {
     "t": "Los dos discos tienen que ser dinámicos, que son los que ofrecen distintas opciones de configuración de volúmenes.",
     "v": true
    },
    {
     "t": "Le alcanza con discos básicos, que son el almacenamiento por defecto de Windows y permiten armar volúmenes reflejados.",
     "v": false
    },
    {
     "t": "Los discos tienen que inicializarse con MBR, porque los discos GPT no admiten volúmenes reflejados ni seccionados.",
     "v": false
    },
    {
     "t": "Tiene que crear un Storage Pool, porque el administrador de discos no puede crear volúmenes reflejados.",
     "v": false
    }
   ],
   "explicacion": "Según p18 los discos dinámicos proveen diferentes opciones de configuración de volúmenes, y en la captura de p19 el Mirror Volume aparece sobre discos Dynamic. La de discos básicos es el distractor del modelo de parcial (MC6e): es verdad que son el almacenamiento por defecto, pero no permiten esos volúmenes. Nada en el material ata el espejado a MBR, y p19 muestra justamente el administrador de discos con un Mirror Volume, así que el Storage Pool no es obligatorio."
  },
  {
   "id": "m5-r07",
   "seccion": "m5-sp",
   "tema": "Tolerancia a fallas en un DAS",
   "pide": "cuales",
   "sobre": "Un cliente tiene un único servidor con almacenamiento DAS y no puede pagar una SAN. Pregunta qué puede hacer para mejorar la tolerancia a fallas de ese servidor. ¿Cuál o cuáles de las siguientes medidas son válidas?",
   "opciones": [
    {
     "t": "Configurar los discos del DAS en RAID, para que la falla de un disco no deje sin datos al servidor.",
     "v": true
    },
    {
     "t": "Ponerle al servidor fuente redundante y una UPS, para que una falla de energía no lo saque de servicio.",
     "v": true
    },
    {
     "t": "Ninguna: un DAS por definición no admite mecanismos de tolerancia a fallas y la única salida es migrar a SAN.",
     "v": false
    },
    {
     "t": "Conectar el cajón de discos al switch de la LAN, para que los clientes lo sigan usando si se cae el servidor.",
     "v": false
    }
   ],
   "explicacion": "El profesor lo dijo en la consulta: en un DAS \"hay tolerancia a fallos: digamos, le puedo poner fuente redundante, le puedo poner RAID, le puedo poner UPS, no hay problema con eso\". Por eso la que dice que no admite ningún mecanismo es un absoluto falso. Enchufar el cajón al switch de la LAN no es una medida sobre ese DAS: un DAS son discos conectados directamente al servidor (p9); un dispositivo en la red Ethernet es otra cosa, un NAS."
  },
  {
   "id": "m5-r08",
   "seccion": "m5-s9",
   "tema": "Espacios de almacenamiento",
   "pide": "cuales",
   "sobre": "Un administrador tiene en un servidor un disco SATA de 466 GB, uno USB de 112 GB y uno SAS, y quiere crear con ellos un disco con tolerancia a fallas sin comprar una controladora RAID. ¿Qué componente o componentes de Windows Server 2012 resuelven el caso, tal como se describen?",
   "opciones": [
    {
     "t": "Espacios de almacenamiento: un pool con los discos, aunque sean de distinto tipo y tamaño, y sobre él un disco virtual Mirror o Parity.",
     "v": true
    },
    {
     "t": "Espacios de almacenamiento, pero antes tiene que reemplazar los discos USB y SATA para que todos sean del mismo tipo, bus y tamaño dentro del pool.",
     "v": false
    },
    {
     "t": "Un archivo VHD por cada disco físico, porque los drives virtuales de los espacios de almacenamiento son VHD.",
     "v": false
    },
    {
     "t": "Un NAS, porque es la única forma de juntar en un almacenamiento con tolerancia a fallas discos de distinto bus.",
     "v": false
    }
   ],
   "explicacion": "La definición de p25 dice que los espacios de almacenamiento sirven para agregar cualquier tipo y tamaño de disco físico al pool y crear discos virtuales de alta disponibilidad; p26 muestra un pool con discos SATA, USB y virtuales mezclados. Exigir discos iguales contradice esa definición. Los drives virtuales \"no son considerados virtual hard disk (VHDs)\". Y \"la única forma\" del NAS es un absoluto: el propio servidor lo resuelve con un pool."
  },
  {
   "id": "m5-r09",
   "seccion": "m5-s9",
   "tema": "Requisitos del disco virtual",
   "pide": "cuales",
   "sobre": "Un administrador va a crear un disco virtual con Espacios de Almacenamiento en Windows Server 2012. ¿Cuál o cuáles de los siguientes elementos necesita, según la cátedra?",
   "opciones": [
    {
     "t": "Uno o más discos físicos que vayan a formar parte del almacenamiento.",
     "v": true
    },
    {
     "t": "Un pool de discos que incluya a esos discos físicos.",
     "v": true
    },
    {
     "t": "Virtual drives creados con los discos del pool de almacenamiento.",
     "v": true
    },
    {
     "t": "Un archivo VHD por cada disco físico, que el pool usa como disco virtual.",
     "v": false
    },
    {
     "t": "Una controladora RAID por hardware que agrupe los discos antes del pool.",
     "v": false
    }
   ],
   "explicacion": "La lista de p25 para crear un disco virtual es: uno o más discos físicos, un pool de discos que incluya los discos físicos, virtual drives creados con los discos del pool y drives de disco basados en esos virtual drives. Los VHD no forman parte de la pila: la diapositiva aclara que los drives virtuales no son VHD. La controladora RAID es justamente lo que los espacios de almacenamiento evitan; la redundancia la da el layout del disco virtual."
  },
  {
   "id": "m5-r10",
   "seccion": "m5-sp",
   "tema": "NTFS y compartida: acceso local",
   "pide": "cuales",
   "sobre": "En el servidor SRV01, la carpeta C:\\Datos está compartida con permiso Read para Domain Users y tiene permiso NTFS Modify para el grupo Ventas. Un usuario de Ventas inicia sesión localmente en SRV01 y abre C:\\Datos. ¿Cuál o cuáles de las siguientes afirmaciones son verdaderas?",
   "opciones": [
    {
     "t": "Sólo se le aplican los permisos NTFS, porque no está entrando por la red; puede modificar.",
     "v": true
    },
    {
     "t": "Si entrara desde su PC por \\\\SRV01\\Datos se le aplicarían los dos permisos y quedaría en Read.",
     "v": true
    },
    {
     "t": "Se le aplican los dos tipos de permiso, porque el de carpeta compartida rige tanto local como remoto.",
     "v": false
    },
    {
     "t": "Se le aplica sólo el de carpeta compartida, porque la carpeta está compartida y ese permiso tiene prioridad.",
     "v": false
    }
   ],
   "explicacion": "El profesor lo explicó así: \"cuando un usuario se loguea localmente, solo se ejecutan los permisos NTFS\", y cuando entra desde la red \"se le ejecutan tanto los permisos de carpeta compartida como los permisos NTFS\". Localmente tiene Modify; por la red se combinan Read y Modify y vale el más restrictivo (p38): Read. Que la compartida rija también en el acceso local es falso, y que la compartida tenga prioridad sobre NTFS no figura en ningún lado."
  },
  {
   "id": "m5-r11",
   "seccion": "m5-s10",
   "tema": "Precedencia de permisos NTFS",
   "pide": "cuales",
   "sobre": "Sobre la carpeta C:\\Proyectos el grupo Diseño tiene \"denegar escritura\" heredado de C:\\. En C:\\Proyectos el administrador le agrega a Diseño \"permitir Modify\" en forma explícita. ¿Cuál o cuáles de las siguientes afirmaciones sobre el resultado son correctas?",
   "opciones": [
    {
     "t": "Diseño puede modificar en C:\\Proyectos, porque un permitir explícito tiene precedencia sobre un denegar heredado.",
     "v": true
    },
    {
     "t": "Diseño no puede escribir en C:\\Proyectos, porque en NTFS un permiso denegar gana siempre, sea explícito o sea heredado.",
     "v": false
    },
    {
     "t": "Diseño no puede escribir hasta que se bloquee la herencia, porque lo heredado se evalúa primero.",
     "v": false
    },
    {
     "t": "Diseño puede modificar, porque el permiso asignado más recientemente reemplaza a los anteriores.",
     "v": false
    }
   ],
   "explicacion": "El orden de p31 es: denegar explícito, permitir explícito, denegar heredado, permitir heredado. El permitir explícito está antes que el denegar heredado, así que gana. La de \"un denegar gana siempre\" es un absoluto falso: sólo el denegar explícito va primero. La del bloqueo de herencia invierte el orden. La del permiso más reciente llega al resultado correcto con un motivo inventado, y en el parcial una afirmación mal fundamentada es incorrecta."
  },
  {
   "id": "m5-r12",
   "seccion": "m5-s14",
   "tema": "Permisos efectivos",
   "pide": "cuales",
   "sobre": "La carpeta compartida \\\\SRV02\\Informes tiene permiso de carpeta compartida Change para Authenticated Users. En NTFS, el grupo Auditoría tiene sólo Read. Un usuario de Auditoría entra desde su PC por la red. ¿Cuál de las siguientes afirmaciones describe correctamente su permiso efectivo?",
   "opciones": [
    {
     "t": "Read, porque al combinarse los permisos de carpeta compartida y NTFS vale el más restrictivo de los dos.",
     "v": true
    },
    {
     "t": "Change, porque al entrar por la red manda el permiso de carpeta compartida y los permisos NTFS rigen sólo en el acceso local.",
     "v": false
    },
    {
     "t": "Change, porque los dos tipos de permiso se suman y el usuario se queda con el más amplio de ellos.",
     "v": false
    },
    {
     "t": "Ninguno, porque si los dos permisos no coinciden Windows le deniega el acceso a la carpeta.",
     "v": false
    }
   ],
   "explicacion": "La definición de p38 es: cuando se combinan los permisos de carpeta compartida y NTFS, tiene validez el más restrictivo de los dos. Entre Change y Read, el más restrictivo es Read. Decir que NTFS rige sólo localmente contradice al profesor (\"se ejecutan siempre, siempre\"). Sumar y quedarse con el más amplio es la regla al revés. Y la diferencia entre los permisos no produce denegación: el acceso se deniega cuando alguno de los dos no da nada."
  },
  {
   "id": "m5-r13",
   "seccion": "m5-sp",
   "tema": "NTFS vs carpeta compartida",
   "pide": "cuales",
   "sobre": "Un alumno resume lo que explicó el profesor sobre permisos NTFS y permisos de carpeta compartida. ¿Cuál o cuáles de sus afirmaciones son verdaderas?",
   "opciones": [
    {
     "t": "Cuando un usuario accede a una carpeta desde la red, se le aplican los permisos de carpeta compartida y también los NTFS.",
     "v": true
    },
    {
     "t": "El permiso de carpeta compartida se configura sobre una carpeta y es la puerta de entrada de los usuarios desde la red.",
     "v": true
    },
    {
     "t": "Cuando un usuario inicia sesión localmente en el servidor, se le aplican tanto los NTFS como los de carpeta compartida.",
     "v": false
    },
    {
     "t": "Los permisos NTFS sólo se aplican a quien inicia sesión localmente; a quien entra desde la red lo filtra la compartida.",
     "v": false
    }
   ],
   "explicacion": "Las dos verdaderas son casi textuales de la consulta: por red \"se le ejecutan tanto los permisos de carpeta compartida como los permisos NTFS\", y el de carpeta compartida es \"un permiso que se configura sobre una carpeta dándole una puerta de entrada a los usuarios desde la red\". En el acceso local \"solo se ejecutan los permisos NTFS\", así que agregar la compartida es falso. Y NTFS se aplica \"siempre, siempre\", también por red."
  },
  {
   "id": "m5-r14",
   "seccion": "m5-s11",
   "tema": "Recurso compartido oculto",
   "pide": "cuales",
   "sobre": "Un administrador quiere compartir la carpeta Sueldos del servidor SRV03 de modo que no aparezca cuando los usuarios exploran el servidor, pero que el área de RR.HH. pueda entrar escribiendo la ruta. ¿Cuál o cuáles de las siguientes formas de hacerlo son correctas?",
   "opciones": [
    {
     "t": "Compartirla con un nombre compartido terminado en $, como Sueldos$, y que RR.HH. entre por \\\\SRV03\\Sueldos$.",
     "v": true
    },
    {
     "t": "Compartir sólo los archivos de la carpeta y no la carpeta, para que Sueldos no aparezca al explorar SRV03.",
     "v": false
    },
    {
     "t": "Agregarle el $ al nombre del servidor, como \\\\SRV03$\\Sueldos, que oculta todos los recursos compartidos de ese servidor.",
     "v": false
    },
    {
     "t": "Habilitar la enumeración basada en acceso, que oculta la carpeta a todos los usuarios, incluido RR.HH.",
     "v": false
    }
   ],
   "explicacion": "Según p32 el camino oculto es \\\\nombre_servidor\\nombrecompartido$: el $ va al final del nombre compartido, no del servidor. Compartir archivos sueltos es imposible, porque las carpetas pueden ser compartidas, no así los archivos. La enumeración basada en acceso no oculta a todos: controla la visibilidad según los permisos configurados (p39), así que RR.HH., que tiene permiso, la seguiría viendo; describirla como ocultamiento total es incorrecto."
  },
  {
   "id": "m5-r15",
   "seccion": "m5-s13",
   "tema": "Herencia de permisos",
   "pide": "cuales",
   "sobre": "Un administrador trabaja con la herencia de permisos NTFS en el árbol de carpetas de un servidor de archivos. ¿Cuál o cuáles de las siguientes afirmaciones son verdaderas?",
   "opciones": [
    {
     "t": "Por defecto, los permisos se heredan de la carpeta padre a sus objetos hijos.",
     "v": true
    },
    {
     "t": "Se puede bloquear la herencia de permisos tanto a nivel carpeta como a nivel archivo.",
     "v": true
    },
    {
     "t": "En Advanced Security Settings, la columna \"Inherited from\" muestra si un permiso es heredado.",
     "v": true
    },
    {
     "t": "Se puede bloquear la herencia a nivel carpeta, pero los archivos heredan siempre de su carpeta.",
     "v": false
    }
   ],
   "explicacion": "p36 dice que por defecto los permisos se heredan de padre a hijo y que se puede bloquear la herencia a nivel carpeta y a nivel de archivos. En la captura de p37, la columna \"Inherited from\" muestra None para el permiso explícito de AJones y la carpeta de origen para los heredados. La falsa toma la primera mitad verdadera y le agrega un \"siempre\" que contradice el bloqueo a nivel archivo."
  },
  {
   "id": "m5-r16",
   "seccion": "m5-sp",
   "tema": "Compartir: sólo carpetas",
   "pide": "cuales",
   "sobre": "Un usuario le pide al administrador que comparta en la red un único archivo, presupuesto.xlsx, sin compartir el resto de la carpeta donde está. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   "opciones": [
    {
     "t": "No se puede compartir el archivo solo: se comparten carpetas; habría que ponerlo en una carpeta propia y compartirla.",
     "v": true
    },
    {
     "t": "Se comparte el archivo desde Advanced Sharing y se le asigna permiso de carpeta compartida Full Control, Change o Read.",
     "v": false
    },
    {
     "t": "Se comparte el archivo con un nombre terminado en $, que es la forma de compartir un archivo individual en la red.",
     "v": false
    },
    {
     "t": "Se le asignan permisos NTFS al archivo, y con eso queda compartido y accesible para los usuarios desde la red.",
     "v": false
    }
   ],
   "explicacion": "p32: las carpetas pueden ser compartidas, no así los archivos. El profesor lo repitió: los permisos de carpeta compartida \"se otorgan solo sobre carpetas\". Advanced Sharing y los permisos Full Control, Change y Read existen, pero sobre carpetas. El $ oculta un recurso compartido, no permite compartir archivos. Y los permisos NTFS se asignan a archivos, pero no comparten nada: sin carpeta compartida no hay puerta de entrada desde la red."
  },
  {
   "id": "m5-r17",
   "seccion": "m5-s15",
   "tema": "ABE y archivos offline",
   "pide": "cuales",
   "sobre": "En el servidor de archivos de una empresa, los usuarios ven en \\\\SRV01\\Data las carpetas de todas las áreas aunque sólo pueden abrir la suya, y los vendedores necesitan trabajar con algunos archivos cuando están fuera de la oficina y sin conexión. ¿Cuál o cuáles de las siguientes funcionalidades resuelven esas necesidades?",
   "opciones": [
    {
     "t": "La enumeración basada en acceso, para que cada usuario vea sólo las carpetas sobre las que tiene permiso.",
     "v": true
    },
    {
     "t": "Los archivos offline, que reservan espacio en el disco local del cliente como caché de los archivos de red.",
     "v": true
    },
    {
     "t": "Las shadow copies, que guardan en el disco del cliente una copia de los archivos para usar sin conexión.",
     "v": false
    },
    {
     "t": "El bloqueo de la herencia, que oculta del listado las carpetas sobre las que el usuario no tiene permiso.",
     "v": false
    }
   ],
   "explicacion": "La enumeración basada en acceso controla la visibilidad de las carpetas compartidas según los permisos (p39), y los archivos offline reservan espacio local como caché para usar los archivos desconectado (p40). Las shadow copies guardan versiones previas en el mismo volumen del servidor (p41), no en el cliente. El bloqueo de la herencia corta la propagación de permisos de padre a hijo, pero no oculta nada del listado."
  },
  {
   "id": "m5-r18",
   "seccion": "m5-s5",
   "tema": "Volumen de booteo",
   "pide": "cuales",
   "sobre": "¿Cuál de las siguientes afirmaciones describe correctamente el volumen de booteo de Windows Server 2012?",
   "opciones": [
    {
     "t": "Es el volumen donde se almacenan los demás archivos del sistema operativo Windows, los de la carpeta system32.",
     "v": true
    },
    {
     "t": "Es el volumen donde se almacenan los archivos que son requeridos para cargar el sistema operativo Windows.",
     "v": false
    },
    {
     "t": "Es el volumen que guarda la tabla de particiones MBR o GPT del disco donde está instalado el sistema.",
     "v": false
    },
    {
     "t": "Es el volumen que Windows crea en un disco dinámico para poder arrancar desde un volumen reflejado.",
     "v": false
    }
   ],
   "explicacion": "p18 define dos volúmenes con nombres contraintuitivos: el de sistema guarda los archivos requeridos para cargar el sistema operativo, y el de booteo guarda los demás archivos de Windows (%systemroot%/system32, según la diapositiva). Por eso la de \"archivos requeridos para cargar\" describe el de sistema, no el de booteo. La tabla MBR o GPT es el formato de partición del disco (p17), no un volumen, y el material no vincula el volumen de booteo con los discos dinámicos."
  },
  {
   "id": "m5-r19",
   "seccion": "m5-sp",
   "tema": "Unidades lógicas sin RAID",
   "pide": "cuales",
   "sobre": "Un técnico sostiene que, para dividir el disco de un servidor en varias unidades lógicas (C:, D:, E:), hace falta una controladora RAID. ¿Cuál o cuáles de las siguientes respuestas al técnico son correctas?",
   "opciones": [
    {
     "t": "Es incorrecta: las unidades lógicas se crean sin RAID; el RAID sirve para combinar discos con tolerancia a fallas y rendimiento.",
     "v": true
    },
    {
     "t": "Es correcta: crear unidades lógicas de almacenamiento a partir de los discos es el objetivo principal de la tecnología RAID en un servidor.",
     "v": false
    },
    {
     "t": "Es correcta sólo para discos GPT; en discos MBR las particiones se crean sin RAID, hasta un máximo de cuatro primarias.",
     "v": false
    },
    {
     "t": "Es incorrecta, pero porque las unidades lógicas sólo se crean sobre Espacios de Almacenamiento, nunca sobre un disco solo.",
     "v": false
    }
   ],
   "explicacion": "Es la corrección del parcial: \"Es verdad que vos podés crear unidades lógicas de almacenamiento, pero no necesitás RAID\". El objetivo del RAID es combinar discos para tolerancia a fallas y, según la configuración, rendimiento. GPT tampoco pide RAID: sólo admite más particiones (128) y discos más grandes. La última llega a la conclusión correcta con un motivo falso: un disco solo, básico o dinámico, admite varios volúmenes sin pool."
  },
  {
   "id": "m5-r20",
   "seccion": "m5-s4",
   "tema": "MBR y GPT",
   "pide": "cuales",
   "sobre": "Un administrador inicializa en Disk Management un disco nuevo de 4 TB en el que quiere crear seis particiones primarias. ¿Cuál o cuáles de las siguientes afirmaciones son verdaderas?",
   "opciones": [
    {
     "t": "Le conviene inicializarlo como GPT, que admite hasta 128 particiones primarias por drive.",
     "v": true
    },
    {
     "t": "Si lo inicializara como MBR, podría aprovechar sólo hasta 2 TB de ese disco.",
     "v": true
    },
    {
     "t": "Con MBR no podría crear las seis, porque admite hasta 4 particiones primarias.",
     "v": true
    },
    {
     "t": "Puede usar cualquiera de los dos, porque MBR y GPT admiten discos de hasta 18 EB.",
     "v": false
    }
   ],
   "explicacion": "La tabla de p17 compara: MBR, el formato de principios de los 80, admite hasta 4 particiones primarias por drive y discos de hasta 2 TB; GPT, su sucesor, admite hasta 128 particiones primarias y discos de hasta 18 EB. Con 4 TB y seis primarias, sólo GPT cumple las dos cosas. La falsa le atribuye a MBR el límite de 18 EB, que es exclusivo de GPT."
  },
  {
   "id": "m5-r21",
   "seccion": "m5-s8",
   "tema": "Extender y encoger volúmenes",
   "pide": "cuales",
   "sobre": "En un servidor hay un volumen G: formateado en NTFS, un volumen H: en ReFS y un volumen K: en FAT32. El administrador necesita redimensionarlos. ¿Cuál o cuáles de las siguientes operaciones puede realizar?",
   "opciones": [
    {
     "t": "Encoger G:, siempre que no lo impidan archivos inamovibles o clusters con fallas.",
     "v": true
    },
    {
     "t": "Extender H:, porque los volúmenes ReFS sólo pueden ser extendidos.",
     "v": true
    },
    {
     "t": "Encoger H: igual que G:, porque ReFS es compatible con NTFS y admite las mismas operaciones.",
     "v": false
    },
    {
     "t": "Extender o encoger K:, del mismo modo que se hace con un volumen NTFS.",
     "v": false
    }
   ],
   "explicacion": "p24: los volúmenes NTFS se pueden extender y encoger desde Windows Server 2008, con dos límites (archivos inamovibles como el de paginación y clusters con fallas); los ReFS sólo pueden ser extendidos; FAT, FAT32 y exFAT no pueden cambiar de tamaño. La compatibilidad de ReFS con NTFS (p20) es verdadera, pero no le da la operación de encoger: es un dato real usado como motivo equivocado."
  },
  {
   "id": "m5-r22",
   "seccion": "m5-sp",
   "tema": "DAS frente a SAN",
   "pide": "cuales",
   "sobre": "Una empresa con varios servidores quiere que, si se rompe la fuente de uno de ellos, los demás sigan accediendo a los datos que hoy guarda ese servidor. ¿Cuál o cuáles de las siguientes alternativas lo resuelven?",
   "opciones": [
    {
     "t": "Llevar los datos a una SAN, donde el almacenamiento está fuera del servidor y su caída no corta el acceso de los demás.",
     "v": true
    },
    {
     "t": "Mantener el DAS y configurar RAID 1, porque con espejado los otros servidores pueden leer los discos del que cayó.",
     "v": false
    },
    {
     "t": "Mantener el DAS y agregar una UPS, porque así la falla de la fuente deja de ser un punto de falla para el almacenamiento del servidor.",
     "v": false
    },
    {
     "t": "Convertir los discos del DAS a dinámicos, para que el almacenamiento quede compartido entre todos los servidores.",
     "v": false
    }
   ],
   "explicacion": "El profesor explicó que con NAS o SAN \"el sistema de almacenamiento está en otro lugar que no es el servidor, y se me podría quemar tranquilamente la fuente del servidor y todos los demás seguirían accediendo\". RAID 1 y UPS son tolerancia a fallas válidas para un DAS, pero no cambian que servidor y almacenamiento sean el mismo punto de falla, y una UPS no arregla una fuente rota. Los discos dinámicos sólo dan más tipos de volumen."
  },
  {
   "id": "m5-r23",
   "seccion": "m5-s2",
   "tema": "NAS y SAN",
   "pide": "cuales",
   "sobre": "Una empresa evalúa un NAS y una SAN para centralizar su almacenamiento. ¿Cuál o cuáles de las siguientes afirmaciones son verdaderas según la cátedra?",
   "opciones": [
    {
     "t": "El NAS se conecta directamente a la red Ethernet y se accede como recurso compartido, a nivel de archivo (CIFS, NFS).",
     "v": true
    },
    {
     "t": "La SAN puede implementarse con Fibra o con iSCSI, y ofrece alto nivel de redundancia y expansión fácil.",
     "v": true
    },
    {
     "t": "El NAS es la opción fácilmente expandible y de alta redundancia, aunque sus dispositivos y su administración son de mayor costo.",
     "v": false
    },
    {
     "t": "La SAN es la opción de bajo costo y fácil de configurar, aunque tiene baja performance de acceso.",
     "v": false
    }
   ],
   "explicacion": "p11 define el NAS como dispositivo conectado directamente a la red Ethernet y accedido como recurso compartido (file-level, CIFS y NFS); p13 dice que la SAN se implementa con Fibra o iSCSI, con alto nivel de redundancia y fácilmente expandible. Las dos falsas cruzan atributos: expansión, redundancia y mayor costo son de la SAN; bajo costo, fácil configuración y baja performance son del NAS, que además \"no es escalable\"."
  },
  {
   "id": "m5-r24",
   "seccion": "m5-s9",
   "tema": "Administrar espacios de almacenamiento",
   "pide": "cuales",
   "sobre": "¿Cuál de las siguientes afirmaciones describe correctamente cómo se administran los Espacios de Almacenamiento en Windows Server 2012?",
   "opciones": [
    {
     "t": "La administración básica se puede hacer desde el administrador de discos; la avanzada requiere comandos de Windows PowerShell.",
     "v": true
    },
    {
     "t": "Toda la administración, incluida la básica, requiere comandos de Windows PowerShell, porque no tienen consola gráfica.",
     "v": false
    },
    {
     "t": "Los drives virtuales que se crean son archivos VHD, y por eso se administran desde el Administrador de Hyper-V.",
     "v": false
    },
    {
     "t": "La administración avanzada se hace desde el administrador de discos; PowerShell sólo sirve para listar los pools.",
     "v": false
    }
   ],
   "explicacion": "p30 lo dice textual: \"La administración básica de los espacios de almacenamiento se puede hacer desde el administrador de discos. Una administración avanzada requiere el uso de comandos de Windows PowerShell.\" Los asistentes gráficos de p26 y p27 desmienten que no haya consola. Los drives virtuales no son VHD (p25). Y PowerShell hace mucho más que listar pools: Repair-VirtualDisk repara discos virtuales y Get-PhysicalDisk lista los discos con fallas."
  },
  {
   "id": "m5-r25",
   "seccion": "m5-sp",
   "tema": "Cuenta de usuario y permisos",
   "pide": "cuales",
   "sobre": "En un dominio, el administrador trabaja con la cuenta de usuario jperez sobre la carpeta compartida D:\\Compras de un servidor de archivos. ¿Cuál o cuáles de las siguientes afirmaciones son verdaderas?",
   "opciones": [
    {
     "t": "Puede asignarle a jperez permisos NTFS sobre la carpeta y también sobre un archivo de ella.",
     "v": true
    },
    {
     "t": "Puede asignarle, sobre la misma carpeta, permisos NTFS y permisos de carpeta compartida.",
     "v": true
    },
    {
     "t": "Puede darle permisos a través de un grupo de seguridad del que jperez sea miembro.",
     "v": true
    },
    {
     "t": "Puede asignarle permisos de carpeta compartida sobre un archivo, sin compartir la carpeta.",
     "v": false
    },
    {
     "t": "Puede darle permisos NTFS a través de un grupo de distribución que lo tenga como miembro.",
     "v": false
    }
   ],
   "explicacion": "Los permisos NTFS se configuran en archivos y carpetas (p31), y sobre una misma carpeta la cuenta recibe NTFS y de carpeta compartida: negarlo fue la opción que el profesor llamó \"mentira de aquí a Bolivia\". Los permisos se pueden dar por un grupo de seguridad. La compartida sobre un archivo es imposible porque los archivos no se comparten. Y el grupo de distribución sirve \"únicamente\" para correo electrónico (M3): no recibe permisos."
  },
  {
   "id": "m5-r26",
   "seccion": "m5-s17",
   "tema": "Restaurar versiones previas",
   "pide": "cuales",
   "sobre": "Un usuario borró sin querer un archivo de una carpeta compartida del servidor y quiere recuperarlo él mismo, sin llamar a soporte. Las shadow copies están habilitadas en ese volumen. ¿Cuál o cuáles de las siguientes afirmaciones son correctas?",
   "opciones": [
    {
     "t": "Puede restaurar la versión previa desde la red, en las propiedades de la carpeta, porque todos los usuarios pueden restaurar.",
     "v": true
    },
    {
     "t": "No puede: sólo los administradores restauran versiones previas, y únicamente con sesión iniciada en el servidor.",
     "v": false
    },
    {
     "t": "Puede restaurarla sólo si el volumen está en RAID, porque las shadow copies se guardan en el disco espejo.",
     "v": false
    },
    {
     "t": "Puede restaurarla desde la copia que las shadow copies dejan en el disco local de su PC como caché.",
     "v": false
    }
   ],
   "explicacion": "p43: las versiones previas son accesibles desde la pestaña Propiedades; los administradores restauran directamente en el servidor, los usuarios desde la red, y todos los usuarios pueden restaurar archivos o carpetas. Restringirlo a los administradores es falso. Las shadow copies usan espacio del mismo volumen, no un disco espejo, y no requieren RAID. La caché en el disco local del cliente es la de los archivos offline (p40), otra función."
  },
  {
   "id": "m5-r27",
   "seccion": "m5-s9",
   "tema": "Asistentes de Storage Spaces",
   "pide": "cuales",
   "sobre": "Un administrador crea con los asistentes un Storage Pool y después un disco virtual en Windows Server 2012. ¿Cuál o cuáles de las siguientes afirmaciones sobre ese proceso son verdaderas?",
   "opciones": [
    {
     "t": "Al elegir los discos del pool puede asignar alguno como hot spare, que reemplaza a los discos que fallan.",
     "v": true
    },
    {
     "t": "En el asistente del disco virtual elige el Storage Layout y el Provisioning, por ejemplo Parity y Fixed.",
     "v": true
    },
    {
     "t": "El pool sólo acepta discos de un mismo bus, así que no se pueden mezclar discos SATA con discos USB.",
     "v": false
    },
    {
     "t": "Cada disco virtual admite un único volumen, y ese volumen tiene que llevar una letra de unidad.",
     "v": false
    }
   ],
   "explicacion": "La captura de p26 dice \"choose whether any disks should be allocated as hot spares that replace failed disks\", y la de p27 muestra los pasos Storage Layout y Provisioning, con Parity y Fixed en la confirmación. El mismo p26 muestra un pool con discos SATA y USB juntos. Y el esquema de p29 tiene un VDisk3 con dos volúmenes, uno con letra (T:) y otro montado en la carpeta C:\\Share\\Folder2."
  },
  {
   "id": "m5-r28",
   "seccion": "m5-sp",
   "tema": "Alcance de los permisos NTFS",
   "pide": "cuales",
   "sobre": "¿Cuál de las siguientes afirmaciones describe correctamente el alcance de los permisos NTFS?",
   "opciones": [
    {
     "t": "Se configuran en archivos y carpetas de volúmenes NTFS, y se aplican tanto en el acceso local como en el acceso por red.",
     "v": true
    },
    {
     "t": "Se configuran sólo en carpetas, y los archivos toman siempre el permiso de la carpeta en la que están guardados.",
     "v": false
    },
    {
     "t": "Se configuran en archivos y carpetas, pero sólo se aplican cuando el usuario accede a ellos desde la red.",
     "v": false
    },
    {
     "t": "Se configuran en archivos y carpetas, y si la carpeta está compartida rige sólo el permiso de carpeta compartida.",
     "v": false
    }
   ],
   "explicacion": "p31: los permisos NTFS controlan el acceso a archivos y carpetas en volúmenes NTFS y se configuran en los dos. El profesor agregó que \"se ejecutan siempre, siempre: estés logueado desde la red o estés logueado localmente\". Que sean sólo de carpetas es el atributo de los permisos de carpeta compartida. Limitarlos al acceso por red invierte lo dicho, y en una carpeta compartida por red se aplican los dos, no sólo la compartida."
  },
  {
   "id": "m5-r29",
   "seccion": "m5-s20",
   "tema": "Servidor de impresión",
   "pide": "cuales",
   "sobre": "Una empresa instala un servidor de impresión con Windows Server 2012 para el área de Administración, que tiene tres impresoras láser del mismo modelo, una al lado de la otra. ¿Cuál o cuáles de las siguientes afirmaciones son verdaderas?",
   "opciones": [
    {
     "t": "Puede combinarlas con printer pooling en una impresora lógica, porque usan el mismo driver y están en el mismo lugar.",
     "v": true
    },
    {
     "t": "Por defecto, el grupo especial everyone puede imprimir y administrar sus propios trabajos de impresión.",
     "v": true
    },
    {
     "t": "Las impresoras compartidas desde el servidor pueden quedar listadas en Active Directory Domain Services.",
     "v": true
    },
    {
     "t": "En el pool cada documento se manda a las tres impresoras a la vez y sale por la que termina primero.",
     "v": false
    },
    {
     "t": "Con Enhanced Point and Print el servidor tiene que almacenar los drivers de impresora de los clientes.",
     "v": false
    }
   ],
   "explicacion": "p48: el printer pooling combina varias impresoras físicas en una unidad lógica y requiere mismo driver y misma ubicación. p47: por defecto everyone puede imprimir y administrar sus propios trabajos. p45: las impresoras se encuentran listadas en AD DS. En la pestaña Ports (p52) el documento sale por el primer puerto libre, no por las tres a la vez. Y p46 dice que con Enhanced Point and Print los servidores no necesitan almacenar los drivers de los clientes."
  },
  {
   "id": "m5-r30",
   "seccion": "m5-s3",
   "tema": "RAID 5 con cuatro discos",
   "pide": "cuales",
   "sobre": "Un servidor de archivos tiene cuatro discos de 1 TB en RAID 5. ¿Cuál o cuáles de las siguientes afirmaciones son verdaderas según la tabla de niveles de la cátedra?",
   "opciones": [
    {
     "t": "El arreglo sigue funcionando si falla uno de los cuatro discos, aunque en estado degradado.",
     "v": true
    },
    {
     "t": "La capacidad útil queda dentro del rango de 67 % a 94 % que la tabla indica para RAID 5.",
     "v": true
    },
    {
     "t": "El arreglo tolera la falla de dos discos a la vez, como RAID 6, porque guarda información de paridad.",
     "v": false
    },
    {
     "t": "Las escrituras son tan rápidas como las lecturas, porque RAID 5 tiene lectura y escritura altas.",
     "v": false
    }
   ],
   "explicacion": "La tabla de p16 da para RAID 5: mínimo 3 discos, protección Single-drive failure, lectura alta, escritura baja, lectura y escritura degradadas bajas y capacidad útil de 67 % a 94 %. Con cuatro discos queda en el rango (75 %) y sobrevive a la falla de un disco, en modo degradado. Tolerar dos discos es de RAID 6 (Two-drive failure), aunque los dos usen paridad. Y la escritura de RAID 5 es Low, no High."
  }
 ],
 "desarrollo": [
  {
   "id": "m5-d01",
   "seccion": "m5-s3",
   "real": "P25-T2 D3a",
   "pregunta": "Acerca del sistema de almacenamiento en Windows Server: diga qué es un RAID. Desarrolle RAID 1 y RAID 5.",
   "modelo": "<p><b>Definición.</b> RAID (Redundant Array of Independent Disk) combina múltiples discos en una única unidad lógica para proveer tolerancia a fallas y performance (M5 p15). Provee tolerancia a fallas mediante <b>espejado de disco</b> e <b>información de paridad</b>; puede mejorar la performance dividiendo las operaciones de I/O en varios discos en forma simultánea; se configura en distintos niveles; y <b>no debería reemplazar al backup</b>.</p><p><b>RAID 1.</b> Usa espejado: cada dato se escribe idéntico en dos discos.</p><div class=\"agregado\"><b>Agregado</b><p>El mecanismo (copia idéntica en dos discos) no está explicado en la diapositiva; se infiere de \"espejado\" y del 50 % de capacidad.</p></div><p> Propiedades según la tabla de niveles (p16): mínimo 2 discos; tolera la falla de un disco; lectura alta, escritura media; degradado: lectura media, escritura alta; capacidad útil 50 %. Uso típico: sistema operativo y bases de datos transaccionales.</p><p><b>RAID 5.</b> Usa paridad: reparte los datos en bandas entre todos los discos más un bloque de paridad por banda, distribuido entre los discos; si falla uno, sus datos se reconstruyen con los demás y la paridad.</p><div class=\"agregado\"><b>Agregado</b><p>El mecanismo de striping con paridad distribuida no está en la diapositiva.</p></div><p> Propiedades (p16): mínimo 3 discos; tolera la falla de un disco; lectura alta, escritura baja (cada escritura recalcula la paridad); degradado: lectura y escritura bajas; capacidad útil 67 %–94 % (se pierde el equivalente a un disco). Uso típico: data warehousing, web serving, archiving.</p><p><b>Diferencia.</b> Los dos toleran la falla de un disco. RAID 1 gasta la mitad del espacio y escribe mejor; RAID 5 aprovecha más el espacio a cambio de escrituras lentas y de un modo degradado lento.</p><p><b>Ejemplo.</b> En un servidor de archivos, el sistema operativo va en dos discos de 500 GB en RAID 1 (500 GB útiles; si muere un disco, arranca con el otro). Los datos van en cuatro discos de 2 TB en RAID 5 (6 TB útiles, 75 %; soporta la pérdida de un disco). El backup se sigue haciendo, porque RAID no lo reemplaza.</p>"
  },
  {
   "id": "m5-d02",
   "seccion": "m5-s2",
   "real": "P25-T2 D3b",
   "pregunta": "Diga qué es un DAS y qué es una SAN (agregue el NAS): ventajas, desventajas, para qué se usa cada uno y un ejemplo.",
   "modelo": "<p><b>DAS (Direct Attached Storage).</b> Definición: \"DAS son discos que se conectan directamente al servidor\" (M5 p9). Propiedades: ventajas, fácil de configurar y solución económica; desventajas, son sistemas aislados porque se conectan a un único servidor, y son lentos. En el esquema de la cátedra, cada servidor tiene su cajón de discos colgado directamente de él, fuera del switch de la LAN. Uso: almacenamiento simple y barato para un servidor puntual. Ejemplo: un servidor de archivos de una PyME con un cajón de discos SAS conectado a su controladora.</p><p><b>SAN (Storage Area Network).</b> Definición: almacenamiento que \"ofrece una muy alta disponibilidad, flexibilidad y perfomance\", implementable con <b>Fibra o iSCSI</b> (M5 p13).</p><div class=\"agregado\"><b>Agregado</b><p>Es una red dedicada de almacenamiento que conecta varios servidores con un almacenamiento compartido, con acceso a nivel de bloque.</p></div><p> Propiedades: ventajas, tiempos de acceso rápido, fácilmente expandible, almacenamiento centralizado, alto nivel de redundancia; desventajas, dispositivos de mayor costo y administración más costosa. En el esquema (p14), los servidores llegan al almacenamiento Fiber Channel por un FC Switch, y aparte hay un almacenamiento iSCSI sobre la red Ethernet. Uso: entornos que necesitan alta disponibilidad y performance compartida entre servidores. Ejemplo: dos servidores de bases de datos en cluster que acceden por caminos redundantes (dos switches) a la misma cabina Fiber Channel.</p><p><b>NAS (Network Attached Storage).</b> Definición: \"dispositivo de almacenamiento que está conectado directamente a la red Ethernet y es accedido lógicamente como un recurso compartido\" (p11), con acceso a nivel de archivo (CIFS, NFS). Ventajas: bajo costo, fácil de configurar. Desventajas: baja performance de acceso, no es escalable. Ofrece almacenamiento centralizado a un precio accesible. Ejemplo: un NAS en la LAN de una oficina donde todos guardan documentos por CIFS.</p><p><b>Diferencia clave.</b> El DAS es aislado (un servidor); el NAS centraliza barato pero rinde poco y no escala; la SAN centraliza con alta performance y redundancia a mayor costo.</p>"
  },
  {
   "id": "m5-d03",
   "seccion": "m5-s9",
   "real": "P25-T2 D3c",
   "pregunta": "Espacios de Almacenamiento: descríbalos en forma completa.",
   "modelo": "<p><b>Definición.</b> \"Los espacios de almacenamiento se usan para agregar cualquier tipo y tamaño de disco físico al pool de almacenamiento, para luego crear discos virtuales de alta disponibilidad, a partir de los pools de almacenamiento definidos\" (M5 p25).</p><p><b>Componentes y propiedades.</b> Para crear un disco virtual hace falta: (1) uno o más discos físicos; (2) un pool de discos que incluya esos discos físicos; (3) virtual drives creados con los discos del pool; (4) drives de discos basados en los virtual drives. La pila es Physical Disks → Storage Pool → Virtual Disk → Disk Drive. Los drives virtuales <b>no son VHD</b>: se ven como un drive en el administrador de discos. Al crear el pool (New Storage Pool Wizard) se eligen los discos físicos, que pueden ser de distinto bus (SATA, USB, File Backed Virtual), y se puede asignar alguno como <b>hot spare</b> para reemplazar discos con falla. Al crear el disco virtual (New Virtual Disk Wizard) se elige el pool, el nombre, el <b>Storage Layout</b> (Mirror o Parity en los ejemplos), el <b>Provisioning</b> (Fixed en el ejemplo, Thin en el TP5) y el tamaño. Sobre el disco virtual se crea el volumen (New Volume), y también se lo puede extender, reparar, desconectar o borrar. Un pool puede mezclar SSD y HDD y crecer agregando discos; un disco virtual puede tener varios volúmenes, con letra o montados en una carpeta.</p><div class=\"agregado\"><b>Agregado</b><p>Mirror guarda copias en más de un disco (como RAID 1); Parity guarda datos más paridad (como RAID 5). Fixed reserva todo el tamaño al crear; Thin toma espacio a medida que se usa.</p></div><p><b>Administración.</b> La básica se hace desde el administrador de discos (y File and Storage Services → Storage Pools en Server Manager). La avanzada requiere cmdlets de PowerShell: <code>Get-StoragePool</code> (lista los pools), <code>Repair-VirtualDisk</code> (repara discos virtuales), <code>Get-PhysicalDisk | Where{$_.HealthStatus -ne “Healthy”}</code> (lista discos con fallas), <code>Reset-PhysicalDisk</code> (según la cátedra, remueve un disco del pool), <code>Get-VirtualDisk | Get-PhysicalDisk</code> (discos físicos de un virtual disk).</p><p><b>Para qué se usa.</b> Para tener tolerancia a fallas y crecimiento flexible con discos heterogéneos, sin una controladora RAID dedicada.</p><p><b>Ejemplo.</b> TP5: se agregan 3 discos de 20 GB, se crea el pool \"StoragePool\", sobre él un disco virtual \"Espejado\" (Mirror, Thin, 20 GB) y un volumen J: en ReFS. Al sacar un disco los datos siguen accesibles y el pool avisa; con Add Physical Disk se agrega uno nuevo, con Remove Disk se quita el fallado y la advertencia desaparece.</p>"
  }
 ]
});
