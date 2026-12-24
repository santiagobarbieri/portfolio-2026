# Santiago Barbieri — Portfolio

## Prueba oscura y Sobre mí editorial · 24 de diciembre de 2026

La interfaz pasa a un lienzo #141414, texto #f2f1ed y secundarios #aaa9a5. El negro comparte token con los controles; bordes discretos permiten distinguir las pills sin sumar otra superficie negra. Mantener los tres acentos de ÁREAS y el papel propio de cada pieza/proyecto. No invertir imágenes, marcas ni paletas de casos. Los lavados y capturas de transiciones resuelven el mismo papel de interfaz, evitando blancos de carga.

La referencia de video aportada por Santiago orienta el ritmo y la composición, sin copiar su contenido. Sobre mí abre con titular y display editorial en flujo, imágenes separadas, caption visible y desplazamiento reversible máximo32px. Reemplaza las escenas sticky280/165svh, las tarjetas que tapaban el texto y el logo gigante giratorio. La marca original mide64px desktop/44px mobile y los tres colores quedan como detalles. Conservar cinco capítulos, biografía confirmada, formación y contacto. Entradas cortas400–480ms/8–16px; scroll nativo con amortiguación existente, sin autoplay ni bloqueo de rueda. Movimiento reducido elimina la deriva, mantiene todas las imágenes accesibles y conserva lectura/limpieza de áreas.

QA Chrome aDPR2:320,375,390,768,1024,1440px y844horizontal; inversión del scroll, recorrido completo, footer, Focus compacto, proyecto abierto, visor de Archivo, redirecciones rápidas y movimiento reducido. Sin errores de consola, recursos faltantes ni overflow en esos recorridos. Catálogo, selección y originales intactos. Evidencia temporal en /private/tmp/portfolio-dark-qa/. Safari/iOS y equipos físicos pendientes.

## Controles comunes, pies de foto y visor · 24 de diciembre de 2026

Pills de contexto conservadas en portada/Focus, con Albert Sans400, negro de interfaz y proporciones de navegación. Acciones de Focus, pager, filtros y contacto comparten medida36px desktop/44px mobile y ancho según contenido. Mantener el nombre del proyecto en el centro: las reglas de diámetro de flechas excluyen .project-return; no dejarlo comprimido por la especificidad de :is(). Retirar el tooltip duplicado de Abrir proyecto. Los estados ocupados conservan el fondo negro.

Pies de foto, grilla y rótulos editoriales son texto sin cápsula ni fondo. Cada caption ocupa una fila propia, envuelve completo y reserva espacio respecto del pager en paneles de altura completa. La tinta responde al papel real del contenedor, incluidas piezas blancas en proyectos oscuros. No recuperar overlay absoluto ni la reserva duplicada dentro de la imagen contenida.

El cierre del visor es × SVG blanco en círculo negro, con diámetro igual al alto real de la firma,36px; nunca igualar su ancho. Medir altura/top de la marca al redimensionar y ampliar el objetivo táctil sin agrandar la superficie visible. Conservar aria-label, Escape y retorno de foco.

Archivo anticipa original y preview de las dos piezas vecinas con caché de la ventana actual. Si el original todavía no está preparado, pintar el preview decodificado con la geometría final y luego actualizar al original sin salto de tamaño. La última petición gana y cerrar invalida las actualizaciones pendientes. Una espera prolongada presenta texto discreto, conservando arte y caption anteriores hasta la nueva imagen. Limpiar caché al cerrar y metadatos de tamaño al pasar a un visor ajeno a Archivo.

QA Chrome1440/390/320 aDPR2: controles, captions en flujo, círculo de igual alto a la marca y cambio Archivo→visor de Sobre mí sin geometría heredada. Originales deliberadamente retenidos: preview inicial y siguiente navegables, actualización sin cambio de tamaño. Seis casos revisados con nombre central visible. Sin excepciones ni recursos faltantes en los recorridos normales. Evidencia temporal en /private/tmp/portfolio-ui-carousel-qa/ y /private/tmp/portfolio-ui-final-qa/. Safari/iOS y hardware físico pendientes. Catálogos, originales y selección intactos.

## Sobre mí por scroll y ÁREAS interrumpibles · 24 de diciembre de 2026

Sobre mí abre con una composición de trabajos y fotografías controlada directamente por el desplazamiento, seguida por el logo original sobre naranja rojizo #ff492f, verde y cyan. El usuario puede avanzar y retroceder con scroll nativo; no usar autoplay ni bloquear rueda/touch. Luego aparecen Apolo, proyectos personales e intereses; retrato, presentación personal, formación y contacto cierran el recorrido. Conservar hechos y originales; los capítulos mantienen numeración de lectura coherente.

Las escenas sticky actualizan poses solo en scroll/resize, sin RAF permanente. Mantener desplazamientos en píxeles para congelarlos sin saltos al cambiar de ÁREA. Las tarjetas aún fuera del escenario son inert. Movimiento reducido usa una grilla estática completa y un logo sin giro. La marca usa el mismo path estático del footer, nunca los frames del runner.

Los tres destinos se denominan ÁREAS. Una selección durante un cruce captura la mezcla visible, retira el reloj anterior y empieza el siguiente desde esa misma composición; no acelerar hasta aterrizar en un destino ya descartado. La copia puente es inert/aria-hidden, queda bajo la barra y se entrega al próximo loader sin un fotograma vacío. Conservar scroll, máscaras, geometría y limpieza; excluir descendientes totalmente transparentes de las capturas. La última selección gana también durante preparación temprana.

QA Chrome1440/390/844horizontal/320, inversión del scroll, logo, cierre, retorno arriba y lectura reducida. Handoff congelado con diferencia inferior a0,001px; captura observada25–28ms en escritorio. Doce redirecciones seguidas sin copias, relojes ni loaders residuales, máximo síncrono observado40ms. Inicio en Proyectos, Focus conservado y catálogos intactos. Evidencia temporal en /private/tmp/portfolio-scroll-areas-qa/ y /private/tmp/portfolio-areas-handoff-qa/. Safari/iOS y equipos físicos pendientes.

## Sobre mí único y navegación por acentos · 24 de diciembre de 2026

La propuesta ABOUT 2 pasa a ser el único Sobre mí; se retira la alternativa lateral de la navegación y el renderer editorial queda como único recorrido. about2 se interpreta como alias de about para conservar historial antiguo. Inicio fresco permanece en Proyectos. No recuperar otra pestaña About.

Tres pills centradas, a la altura existente: Sobre mí naranja #ff7938, Proyectos verde #c8ff00 y Archivo cyan #36dcef. La segunda mención de Proyectos en el pedido se interpreta como Archivo. Un indicador decorativo único viaja entre botones nativos estables, con sobrepaso corto y asentamiento en680ms; posición y ancho se vuelven a medir tras resize/fuentes. Cambios rápidos parten de la pose visible. Mantener foco, selección ARIA, ocultación dentro de proyectos y movimiento reducido sin rebote.

Los intercambios de áreas comparten1240ms, piezas independientes de860–990ms y entradas escalonadas. Conservar limpieza, cancelación, scroll/historial y barra disponible; no mover una raíz opaca. QA en1440,1024,390 y320px: centrado, encaje del indicador, colores y selección; navegación entre las tres áreas sin overflow, excepciones ni recursos faltantes. Movimiento reducido comprobado.

## ABOUT 2 · propuesta editorial · 23 de diciembre de 2026

ABOUT 2 es una alternativa independiente en la misma barra; About original permanece disponible. Comparte datos confirmados y motor de lectura, pero usa composición editorial de ancho amplio, retrato a la derecha en desktop, bloque Apolo oscuro, proyectos desfasados y galería de tres/dos columnas. CSS exclusivo en css/about-editorial.css, variante editorial del módulo About. Mantener estados e historial separados, apertura fresca en Proyectos y movimiento reducido. QA Chrome en1440/390/320px: apertura, cinco capítulos, footer, selección, alternancia con About original y regreso a Proyectos; sin overflow, excepciones ni recursos faltantes.

## About: relato personal y footer corregido · 23 de diciembre de 2026

El recorrido mantiene retrato e índice lateral, pero conecta la presentación personal con Apolo Studios, Wildfolk, fotografía, intereses y formación. Las imágenes tienen contexto y acciones visibles; los bloques entran con movimiento medido sin interrumpirse con el trackpad. El footer conserva la marca original estática y adapta firma/retorno al ancho disponible. Proyectos y Archivo mantienen su diseño y selección.

## About: contacto integrado y scroll continuo · 22 de diciembre de 2026

Contacto se retira de la barra y permanece al final de About. La navegación muestra About, Proyectos y Archivo. About conserva su selección y lectura también en contacto/footer.

Ajustadas la entrada y salida del retrato, índice y contenido; saltos entre capítulos con tiempo medido e interrupción inmediata, rueda de escritorio suavizada y trackpad/touch nativos. El índice se retira al cierre del recorrido y la lectura se conserva al cambiar de tamaño. Se mantienen movimiento reducido, historial e inicio en Proyectos.

## About lateral y navegación animada · 21 de diciembre de 2026

About recupera el retrato y contenido aprobado en cinco capítulos, con foto/índice fijos a la izquierda y lectura por la columna derecha. Contacto y footer están al final del recorrido. En móvil el contenido se adapta a un flujo vertical con índice de capítulos. La navegación acompaña los cambios con desplazamiento de etiquetas y transición de las piezas; movimiento reducido conserva acceso directo.

Cada apertura o recarga comienza en Proyectos. El historial interno sigue funcionando. El Archivo incorpora Paris, Texas, Serdica y Basement (#085–087), para un total de21 piezas seleccionadas; también se muestran en Exploraciones.

## Focus · abrir y volver · 20 de diciembre de 2026

Primera mejora del recorrido: botón visible Abrir proyecto con flecha debajo de la descripción; el control inferior indica Volver al stack con cruz. Se conservan foto clickeable, flechas, Escape y navegación por teclado. La ficha reserva el espacio real del botón para mantenerse dentro de pantalla.

## Logo y navegación en proyectos · 20 de diciembre de 2026

Corregido el recuadre que quedaba alrededor del logo después del clic; el indicador se conserva al navegar con teclado. El menú se desvanece al abrir un proyecto y vuelve al cerrarlo. La marca y los controles de anterior, cierre y siguiente permanecen disponibles.

## Proyectos y Archivo · 20 de diciembre de 2026

Eliminados About y Contacto: contenido, navegación, formulario, rutas y código específico. La web queda centrada en Proyectos y Archivo. Los enlaces antiguos por query vuelven a Proyectos; se conservan los seis casos, las18 piezas curadas y sus interacciones.

Revisados escritorio y móvil (320,390 y1440px), foco, visor, historial y regreso al stack. Esta decisión reemplaza las referencias históricas a las secciones retiradas en las entradas siguientes.

## Paleta unificada y Archivo continuo · 18 de diciembre de 2026

La interfaz comparte el negro #1E1C1C mediante --ui-black; controles SVG, botones, textos y bordes usan el mismo valor. El Archivo ocupa toda la altura y sus pósters pasan detrás de las pills, sin un recorte blanco bajo la navegación. El margen de entrada se desplaza junto al contenido.

## Foco visual y barra transparente · 12 de diciembre de 2026

Retiradas las franjas decorativas bajo la navegación. Foco con portada más amplia en escritorio, encuadre móvil adaptable hasta4:5, ficha alineada y etiquetas discretas. En horizontal las etiquetas pasan a la ficha; solo los vecinos inmediatos acompañan el recorrido. Los vuelos de apertura/cierre utilizan las dimensiones reales de la nueva portada.

## Segunda pasada de auditoría · 12 de diciembre de 2026

La lectura con Inicio/Fin y AvPág/RePág continúa desde los controles fijos. Archivo mantiene el foco al completar vueltas y conserva búsquedas recién escritas al cambiar de sección. About habilita sus acciones finales al terminar de mostrarlas. El foco horizontal separa tarjetas y texto, y mantiene etiquetas de varias filas dentro de la portada. Revisión adicional en WebKit de macOS, incluido zoom real al200%; Safari/iOS completo y dispositivos físicos siguen pendientes. Hallazgos AU-12–AU-17 en [DESIGN-AUDIT.md](DESIGN-AUDIT.md).

## Auditoría de la nueva versión · 12 de diciembre de 2026

Se corrigen interrupciones entre navegación e historial, reinicios de animación al redimensionar y cancelación temprana de la portada. About evita focos en trabajos ocultos y reserva la barra en menús y lectura móvil. Archivo conserva foco al rotar y el visor aprovecha el espacio disponible sin invadir navegación, caption ni flechas. Los proyectos retiran del teclado las capas ya cubiertas y mejoran el contraste del foco. Contacto reutiliza el resumen cuando falla la copia; un error de preparación permite volver a Proyectos.

Revisión en Chrome de320 a1920px, teclado, móvil horizontal, movimiento reducido, historial y navegación rápida.433 referencias locales sin archivos faltantes. Detalle de hallazgos y pruebas en [DESIGN-AUDIT.md](DESIGN-AUDIT.md). Safari/iOS y hardware físico siguen pendientes de verificación.

## Motion y respuesta de navegación · 12 de diciembre de 2026

Los cambios de sección responden al clic con un movimiento lateral breve de las piezas salientes mientras se prepara el destino; luego continúan el flujo desde esa misma pose. El reloj compartido se inicia en un RAF fresco, con todos los efectos preparados en pausa, para que el trabajo de DOM no consuma la animación antes de pintarla. Una nueva selección conserva el último destino y acorta el cruce en curso; la barra permanece disponible. Navegar durante la entrada inicial cancela correctamente esa preparación.

Las copias congelan únicamente propiedades de geometría/pintura y omiten descendientes de buffers invisibles, conservando sus cajas, scrollTop, matrices y referencias SVG. Medir geometría/estilos de ambas vistas antes de escribir. No recuperar la serialización completa de estilos ni liberar el overflow del lector. About prepara solo medios visibles con presupuesto acotado, difiere escenas lejanas y anticipa las próximas; mantener dimensiones intrínsecas incluso en recursos diferidos. No esperar todos los afiches para abrir la presentación.

Foco usa un reloj finito de engagement y un recorrido continuo entre tarjetas, con caption progresivo. El reloj solo acumula tiempo activo, preservando una apertura parcial al visitar otra sección. Flechas opuestas permiten redirigir; ráfagas de rueda no acumulan saltos. Evitar reescribir textos/ARIA idénticos por fotograma y recalcular tarjetas lejanas que no pintan. Conservar geometría, teclado, tacto, movimiento reducido, contenido y publicación automática autorizada.


## Interior de proyectos · interfaz unificada · 11 de diciembre de 2026

El lector utiliza abajo las mismas tres piezas del foco: anterior circular, nombre del proyecto con cierre SVG y siguiente circular. Mantener este pager estable durante preparación, apertura, lectura y cierre; las flechas se deshabilitan mientras cambia la portada, sin desaparecer. El centro permite cancelar una apertura y no repite el cierre mientras ya está volviendo. No reintroducir el cierre superior ni la cruz temporal de180ms. La navegación principal conserva Proyectos seleccionado.

Etiquetas de foco, portada, imágenes y ficha tipográfica: cápsulas neutras independientes de28px (26px móvil), texto completo y ajuste de ancho/salto. Los tags viven dentro del hero, abajo a la derecha y con espacio respecto del pager; salen por el scroll normal. No restaurar el retiro por umbral ni las barras de tags unidas/coloreadas. Final con labels más compactos sobre las mismas portadas. Firma/nav y pager reservan contraste del papel al pasar por la descripción; los campos decorativos no interceptan gestos y se retiran al salir de esa sección. El visor comparte el icono SVG de cierre y usa cursor nativo, sin el tooltip/cursor redundante Cerrar imagen. Conservar contenido, imágenes y tipografías propias de los seis casos.


## Navegación espacial y referencias de Proyectos · 11 de diciembre de 2026

Dirección vigente: About < Proyectos < Contacto < Archivo. Proyectos es la selección inicial; las cuatro pestañas quedan siempre visibles, separadas, sin conexiones, flechas ni cruz. El destino activo no se cierra al repetir el clic. Esta dirección sustituye los encabezados ocultos, menú móvil de secciones y efectos verticales anteriores.

Las vistas intercambian sus piezas visibles lateralmente, con ritmos distintos y un reloj de1120ms. Las raíces y la barra permanecen quietas; recortes, historial y lectura profunda se conservan. Los clics rápidos guardan el último destino solicitado. Movimiento reducido omite el viaje. El visor nativo recibe temporalmente los mismos nodos de navegación y los devuelve al cerrar.

Proyectos usa las dos referencias aportadas: deck más separado, portada enfocada con etiquetas sobre imagen y título/descripción debajo; pager de tres píldoras independientes con número/nombre en el centro. Mantener sus acciones de paso, enfocar/salir y apertura del caso, el progreso accesible y el teclado. Se retiran visualmente el índice lateral y el pie anterior. La barra móvil muestra los cuatro destinos en una segunda fila con objetivos de44px. Conservar los seis casos y las18 piezas curadas. Publicar los cambios terminados y comprobar el despliegue, según autorización permanente de Santiago.


## Escritorio · carrusel y pie revisados · 11 de diciembre de 2026

Corregidas las flechas que desaparecían al avanzar: mantienen fondo e icono visibles durante el asentamiento. El pager es una cápsula compacta, con el progreso y +/× originales. Pausa y colofón quedan alineados sobre un pie legible; la acción de abrir en modo foco tiene menos peso visual.

Los comandos usan el puntero nativo para que el cursor personalizado no tape sus iconos ni desaparezca sobre Inicio. Verificados fotogramas de movimiento, teclado, otras vistas y regresión móvil. Detalles en [DESIGN-AUDIT.md](./DESIGN-AUDIT.md).


## Auditoría integral de diseño · 11 de diciembre de 2026

Revisados inicio, seis casos, Sobre mí, Contacto, Archivo y visor. La adaptación móvil incluye tarjetas mayores con nombre/guía/pausa, menú más limpio, controles táctiles de44px, afiches amplios y filtros legibles. Los casos terminan con dos portadas que llevan a los trabajos vecinos; las etiquetas iniciales dejan de tapar el recorrido.

Sobre mí mantiene la animación de escritorio y ofrece lectura natural en teléfono/tablet táctil, navegación opcional por capítulos, ampliaciones y acceso a los proyectos. Corregida la pausa vacía de su entrada móvil; historial y rotación conservan la lectura. Contacto prepara el email a sabarbieri2018@gmail.com, conserva el borrador y ofrece una vía directa. Tienda y Redes quedan fuera de la navegación mientras no tengan enlaces reales.

Verificados recorridos de320 a1440px, tacto, teclado, orientación horizontal, movimiento reducido, cancelación e historial, sin errores JavaScript, imágenes faltantes ni desbordes en Chrome. Existe una selección estática con contacto si JavaScript está desactivado. [DESIGN-AUDIT.md](./DESIGN-AUDIT.md) contiene los hallazgos y la evidencia. Safari y dispositivos físicos siguen requiriendo comprobación directa.


## Botones y hovers GOOEY.14 · 10 de diciembre de 2026

Navegación con superficies conectadas, hover orgánico y cierre que se separa antes de volver a la píldora. Se conservan los destinos actuales y las interacciones del stack: flechas, foco y progreso circular. El navegador inferior sigue en negro/blanco, también al hacer hover o clic.

Adaptados también cierres, acciones del formulario, filtros y visor. Revisados escritorio/móvil, teclado, cancelación y movimiento reducido. Los detalles y la evidencia están en [DESIGN-AUDIT.md](./DESIGN-AUDIT.md). El estudio de referencia permanece fuera del sitio.


## Sobre mí · auditoría visual y de scroll · 8 de diciembre de 2026

Corregidos solapes de retrato/texto y fotos/etiquetas, títulos detrás de controles, bandas de parallax y restos de imágenes al cerrar. El recorrido conserva la pieza visible al cambiar de tamaño, rotar, usar Atrás/Adelante o recargar. Cada figura sale por separado; la lectura natural limpia las animaciones anteriores.

[DESIGN-AUDIT.md](./DESIGN-AUDIT.md) documenta los trece hallazgos y las verificaciones de escritorio/móvil, rueda, touch, historial y movimiento reducido.

## Sobre mí · recorrido V4 adaptado · 8 de diciembre de 2026

El About actual incorpora la distribución y las transiciones del nuevo estudio: retrato que crece, textos con recorte, relevos verticales, disciplinas e imágenes por pasos, exploraciones, formación y cierre con el logo. Mantiene el contenido confirmado, los controles compactos y la apertura/cierre por piezas desde Proyectos.

El progreso acompaña los ocho capítulos. El scroll responde en ambos sentidos y conserva una lectura natural con movimiento reducido o pantallas bajas. El archivo de referencia no forma parte del sitio publicado. Verificado en Chrome entre 320 y 1920px, con rutas directas, historial, regreso desde galerías y progreso, sin errores JavaScript ni recursos faltantes.

## Sobre mí · entrada por piezas · 8 de diciembre de 2026

Se retira la hoja que bajaba como un bloque. Las tarjetas salen individualmente; el retrato entra desde arriba y los textos se acomodan con un desfase breve sobre un fondo neutro fijo. Firma, cierre y progreso aparecen al terminar. La salida invierte el mismo reloj y respeta las piezas visibles de capítulos avanzados.

Revisado en Chrome en escritorio, móvil y ventanas bajas: matrices, separación, entrega sin saltos, Escape tardío, portales, historial y movimiento reducido. El contenido y los demás recorridos se conservan.

## Sobre mí · conectado al mismo espacio · 8 de diciembre de 2026

Sobre mí baja desde arriba mientras los proyectos se desplazan abajo. Al cerrar, el recorrido se invierte y el stack regresa desde abajo a su posición. Foto y texto viajan juntos; firma, cierre y progreso aparecen al completar la llegada. Se conserva el recorrido interior.

Las copias mantienen el fotograma de lectura y sus máscaras al cerrar. Verificado en Chrome en escritorio, móvil y ventanas bajas, Escape, historial, resize, acceso directo y movimiento reducido. Sin errores JavaScript ni recursos faltantes.

## Proyectos · auditoría de navegación y tiempos · 8 de diciembre de 2026

Las tarjetas ahora responden con desfase propio. Flechas recorren una tarjeta completa, foco no recupera el índice entre pasos, arrastre libre sigue distancia y autoavance respeta teclado/menús y el regreso de otras vistas. La entrada inicial tarda ~1,75s y conserva ese tiempo con FPS bajos; abrir un caso con caché ronda .9s. Preparación mantiene el origen y el historial rápido ya no deja capas anteriores.

[DESIGN-AUDIT.md](./DESIGN-AUDIT.md) contiene 16 correcciones, evidencia y prioridades pendientes: dispositivos/Safari, red móvil real, lectores de pantalla y perfilado de expansión/pool. Verificado en Chrome de 320 a 1440px, sin errores JavaScript ni recursos faltantes. Portadas, cámara y entregables conservados.

## Archivo · cierre reversible · 8 de diciembre de 2026

Cerrar recorre el camino inverso: salen los controles, los pósters bajan por separado y los proyectos regresan desde arriba, seguidos por su navegación. Conserva la lectura al salir y la posición del stack al volver, sin cortes ni saltos. Cerrar durante la apertura también rebobina la animación desde su posición actual.

Comprobado en Chrome en escritorio y móvil, modo foco, Atrás/Adelante, Escape, resize, filtro vacío y movimiento reducido. Sin errores JavaScript ni recursos faltantes. La selección sigue siendo de 18 piezas.

## Archivo · entrada sin recortes horizontales · 8 de diciembre de 2026

Cada póster entra desde abajo por separado. Se elimina la máscara horizontal que cortaba las imágenes al subir el bloque completo; las piezas mantienen sus bordes y separación durante la entrada. Al terminar, el loop continúa en la misma posición.

Comprobados fotogramas de escritorio/móvil, ausencia de solapes, entrega sin saltos, cancelación, resize, filtros y movimiento reducido. La selección de 18 piezas se conserva.

## Archivo · selección de 18 piezas · 8 de diciembre de 2026

Archivo muestra únicamente las 18 referencias elegidas, con sus números originales. Grilla, filtros, búsqueda y carrusel usan esa misma selección. Se retiran los filtros vacíos; los originales y las imágenes utilizadas en otras vistas permanecen disponibles.

Verificado en Chrome en escritorio/móvil: selección exacta, categorías, búsqueda, recorrido del visor, movimiento reducido y Sobre mí, sin errores ni desbordes.

## Archivo · apertura escalonada · 7 de diciembre de 2026

Primero suben los proyectos. Los pósters entran después desde abajo, con pequeños desfases por columna, mientras se desvanece la navegación anterior. Cerrar y Filtrar aparecen únicamente cuando la grilla termina de entrar, con una llegada suave y breve.

Se retira además un cierre de una vista oculta que podía aparecer en la copia de transición. Revisado en Chrome en escritorio/móvil, cancelación, resize, Contacto, movimiento reducido y apertura/cierre de Sobre mí. Sin errores de consola, recursos faltantes ni desbordes horizontales.

## Archivo · continuidad y recorrido · 7 de diciembre de 2026

Los proyectos suben mientras el archivo entra desde abajo, en un único movimiento sin pausa intermedia. El filtro queda hacia el margen derecho. Tras 2,5 s sin interacción, la grilla avanza lentamente; filtros, visor, teclado y movimiento reducido conservan las pausas necesarias para leer.

La ampliación muestra una imagen por vez, con dos flechas laterales y teclado. Recorre la selección filtrada, conserva número/título y carga el destino antes de sustituir la imagen. Fotos y pósters mantienen sus referencias y originales.

Comprobados continuidad, avance, móvil/escritorio, interrupciones, historial, resize, errores/reintentos, clics rápidos y movimiento reducido en Chrome. Sin errores JavaScript ni recursos faltantes en el recorrido normal. Safari y dispositivos físicos pendientes.

## Archivo directo y mixto · 7 de diciembre de 2026

Archivo abre la grilla con un clic, sin desplegable. Los 67 pósters y las seis fotos de Zapallar se muestran intercalados, con filtros Pósters/Fotografía además de los temas existentes. Los números de pósters se conservan y las fotos usan #068–#073. Las rutas anteriores de Archivo, Pósters y Fotos llegan a la misma vista.

Verificados acceso directo en móvil/escritorio, filtros, referencias, ampliación, scroll, cierre y movimiento reducido. 73 piezas, sin errores JavaScript, imágenes faltantes ni overflow horizontal en Chrome a 320, 390 y 1440px. Safari y dispositivos físicos pendientes.

## Pósters · filtros para la selección · 7 de diciembre de 2026

Filtrar permite recorrer Todos, Cine, Música, Literatura y Gráfica, buscar por título o número y restablecer la selección. Cada afiche muestra un número permanente junto a su título, también al ampliar: por ejemplo, #002 · Carrie. Las referencias se conservan al filtrar y cuando se retiren piezas; los filtros se recuerdan al cerrar/reabrir en la misma visita.

Comprobados 67 números únicos, categorías, búsqueda combinada, estado vacío, teclado, ampliación, scroll y responsive entre 320 y 1920px en Chrome, además de movimiento reducido. Build correcto, sin errores de consola, imágenes faltantes ni desbordes horizontales. Safari y dispositivos físicos pendientes.

## Archivo a toda altura · 7 de diciembre de 2026

Archivo usa todo el alto de la pantalla, con márgenes laterales más amplios y una cruz fija dentro del margen izquierdo. Se retira la caja de Cerrar. Los controles del portfolio conservan un único indicador de foco interior al usar el teclado, sin dobles recuadros.

Comprobados scroll, ampliación, cierre con selección conservada, teclado y movimiento reducido en Chrome entre 320 y 1920px; márgenes con safe area lateral emulada en vertical/horizontal. Build sin errores, sin recursos faltantes ni desbordes horizontales. Safari y dispositivos físicos pendientes.

## Archivo de afiches · lienzo blanco · 6 de diciembre de 2026

Los pósters ocupan el lienzo blanco que deja el stack, sin barra lateral, búsqueda, selector de columnas ni contador. Solo queda Cerrar. Se mantienen la entrada por empuje, el scroll continuo, la ampliación y el regreso directo al proyecto seleccionado. Cuatro columnas en escritorio y dos en móvil.

Verificado en Chrome entre 320 y 1920px: fondo, controles, scroll, ampliación, cierre, rutas, historial y movimiento reducido. Sin errores JavaScript, recursos faltantes ni overflow horizontal. Safari y dispositivos físicos pendientes.

## Interfaz monocromática · 6 de diciembre de 2026

Navegación, botones, firma, etiquetas y cargas unificados en blanco, negro y grises. Se conservan las animaciones de interacción y los colores originales de las imágenes, portadas y paletas de los proyectos.

Comprobados 43 estados de la interfaz en Chrome de escritorio y móvil: diez rutas, menús, foco de teclado, logo, apertura y retorno. Sin errores de consola, recursos faltantes ni overflow horizontal en 1440×900 y 390×844. Safari y dispositivos físicos pendientes.

## Sobre mí · nueva apertura · 4 de diciembre de 2026

La solapa verde se reemplaza por un fundido desde la vista anterior al retrato y la presentación sobre gris. Una retirada lateral mínima acompaña el cambio, sin corredor ni espera artificial. El contenido se prepara antes de aparecer; se conservan el recorrido y el cierre descendente.

Comprobadas apertura, cancelación, historial, acceso directo y movimiento reducido en Chrome de escritorio y móvil, junto con la continuidad visual de la navegación durante la salida. Sin errores JavaScript ni imágenes faltantes en las pruebas.



## Sobre mí · recorrido editorial · 4 de diciembre de 2026

Versión experimental con una presentación más breve y tres facetas de trabajo: Apolo Studios, Wildfolk y fotografía de Zapallar. Una misma foto enlaza el recorrido horizontal con Gustos, ahora organizado en Fotografía, Música y Cine y libros. Las piezas entran por grupos y se cubren al avanzar; se conservan el retrato, las dos credenciales, los portales del logo, el progreso circular y el cierre descendente. El final invita a volver a Proyectos.

Comprobadas 26 vistas en Chrome, cuatro portales en ambos sentidos entre 390 y 1920px, continuidad de la fotografía, scroll rápido, resize, cierre por teclado y lectura natural con movimiento reducido. Sin errores JavaScript, imágenes faltantes ni desbordes horizontales en las pruebas. Contacto, Archivo y proyectos conservan su contenido.

## Sobre mí · continuidad y ritmo · 3 de diciembre de 2026

Entradas de texto e imágenes sincronizadas con los portales del logo, pausas en los extremos de la galería y menor giro. El retrato empieza a aparecer mientras se retira la solapa; al retroceder, el contenido permanece hasta quedar cubierto. Capítulo junto al progreso circular y una sola marca discreta en credenciales, sin logos repetidos de fondo.

Corregida una fuga de capas: al retirarse la máscara, los títulos de una escena podían quedar encima de la siguiente. Cada escena conserva ahora su contexto y orden de apilamiento, sin modificar el ritmo del recorrido.

Comprobado en Chrome entre 320 y 1920px: cinco escenas, cuatro transiciones en ambos sentidos, scroll rápido, progreso, rutas, resize, cierre con teclado y movimiento reducido. Sin errores de consola ni recursos faltantes. Contacto, Archivo y los casos conservan sus interiores.


## Sobre mí · presentación directa · 30 de noviembre de 2026

Tras la solapa verde, el recorrido empieza con el retrato y la presentación. Se elimina la bienvenida independiente y se reserva el verde para detalles pequeños; trabajos y credenciales usan negro/gris. «Seguí scrolleando» orienta la entrada. Se conservan el progreso circular y el cierre descendente.

## Sobre mí · ritmo y progreso · 30 de noviembre de 2026

Recorrido más pausado con entradas, desplazamiento y lectura separados. Los trabajos empiezan a moverse cuando la escena ya está abierta; el resto de las piezas comparte entradas cortas y suaves, sin giros ni zooms marcados. El progreso circular del stack indica el avance real de 0 a 100 y acompaña el cierre descendente. Se conservan el contenido y las seis escenas de Sobre mí.

Verificado en Chrome entre 320 y 1920px: avance y retroceso de 0 a 100, capítulos, cierre repetido, teclado, cambio de tamaño y movimiento reducido. El collage usa una grilla contenida en ventanas bajas para evitar solapes; se reserva espacio para el indicador. Sin errores de consola ni recursos faltantes en estas pruebas.

## DESIGN AUDIT · 29 de noviembre de 2026

[Auditoría completa y procedimiento de revisión](DESIGN-AUDIT.md): faltantes por pantalla y proyecto, prioridades, evidencia y límites de la verificación. Se corrigen la búsqueda/densidad al reabrir Pósters y su estado vacío, foco entre pasos y cierre móvil de Contacto, rótulos de ficha, separación de controles a 320px y la ruta antigua de Wildfolk.

Pendientes principales: destino de envío de Contacto, URLs finales de Tienda/Redes y exportación maestra del video de Menorca. Los apartados siguientes son historial: ante diferencias, prevalecen la última decisión confirmada y el estado descrito en DESIGN AUDIT.

## Sobre mí · contenido y continuidad · 28 de noviembre de 2026

Se incorpora el retrato real de REF, una presentación breve, los seis proyectos actuales, afiches y fotos personales, gustos y las dos credenciales confirmadas. Se mantiene la secuencia del modelo con verde, negro y gris claro. Más recorrido de scroll y menos giros, escala y desplazamientos para leer cada escena con calma.

Cerrar baja la vista completa y revela el loop existente, sin una segunda entrada verde ni cargador intermedio. La firma y el cierre acompañan el movimiento sin saltos. Comprobado en Chrome entre 320 y 1920px, con historial, teclado y movimiento reducido; sin desbordes ni recursos faltantes.

## Sobre mí · firma y cierre · 28 de noviembre de 2026

La firma comparte escala con las demás cajas de la interfaz. Cerrar está siempre visible a su lado durante todo el recorrido; conserva la salida por solapa verde y el acceso con teclado.

## Sobre mí · estudio mínimo y solapa verde · 28 de noviembre de 2026

Nueva prueba basada en la sucesión de `Landing — scroll driven.html`, con la paleta de Sobre mí: verde, negro y gris claro. Mantiene los portales del logo, el desplazamiento horizontal, el collage y las entradas de filas del modelo. Solo unas pocas imágenes reales sustituyen sus placeholders; el retrato y los contenidos finales siguen pendientes.

Una hoja verde con solapa reemplaza al corredor al entrar y salir de Sobre mí. Se retira la navegación dentro de esa vista: queda la firma blanca sobre negro y el cierre al final del recorrido. Escape también permite volver. Los demás recorridos y Contacto conservan su funcionamiento.

Verificado en Chrome entre 320 y 1920px: portales, desplazamiento horizontal, entrada y salida de la solapa, historial, cierre por teclado, cancelación, movimiento reducido y regreso a Contacto. Sin errores de consola ni recursos faltantes.

## Sobre mí · sucesión del modelo original · 28 de noviembre de 2026

Sobre mí recupera las seis escenas y los intervalos de scroll del archivo de referencia: bienvenida con logo, quién soy, trabajos horizontales, gustos, credenciales y proyectos. La escala de los portales y la amortiguación se ajustan al modelo, evitando el crecimiento excesivo que aceleraba visualmente las transiciones. Se retiran los logos repetidos de las composiciones.

Usa los cinco colores exactos de la navegación: verde, azul, rojo, amarillo y naranja. Presentación progresiva, escala de tarjetas en el recorrido horizontal, collage escalonado y credenciales laterales. Entrada por defecto desde la bienvenida; enlaces anteriores a capítulos conservados. En móvil y con movimiento reducido permanece la secuencia vertical. Retrato personal pendiente.

Verificado en seis tamaños de escritorio/tablet, ventanas bajas y móvil de 320/390px: capítulos, portales, cierre, acceso a proyectos, desplegables y movimiento reducido. Sin errores de consola ni recursos faltantes.

## Sobre mí · transiciones continuas y nueva paleta · 28 de noviembre de 2026

El recorrido se acerca al modelo scroll driven original: el logo conecta las escenas mediante portales, se incorpora a las composiciones y acompaña los cambios de color. Naranja #D3532E en trabajo, celeste #01A2F2 en gustos y verde #03B047 en credenciales, sobre blanco/gris y texto negro. Índice más discreto y scroll amortiguado, con más recorrido para ver las fotos. Móvil y movimiento reducido conservan lectura vertical. El retrato sigue pendiente.

Comprobados los puntos intermedios de las transiciones, asentamiento del scroll, navegación, desplegables y distribución de 320 a 1920px; sin errores de consola ni recursos faltantes.

## Sobre mí · 28 de noviembre de 2026

Nuevo recorrido guiado por scroll con cuatro capítulos: **Quién soy, Mi trabajo, Gustos y Credenciales**. Conserva Albert Sans, la navegación de tiras y la paleta del portfolio. En escritorio combina escenas superpuestas, trabajos en una tira horizontal y un collage de afiches y fotografías; en móvil y con movimiento reducido pasa a lectura vertical. El scroll es nativo, sin avance automático.

Las imágenes se preparan antes de retirar la carga; abrir el menú no desplaza el recorrido. Se mantienen enlaces directos a capítulos y acceso a los proyectos. El retrato personal está pendiente de incorporar. Las imágenes de campañas no se usan para representar a Santiago.

Verificación en tamaños de 320 a 1920px: navegación por capítulos y teclado, scroll, carga de imágenes, cambio de vistas, apertura de proyectos, resize y movimiento reducido. Sin errores de consola ni recursos faltantes en las pruebas.

## Apolo, Orfeo, El Armado y Pósters V.1 · 27 de noviembre de 2026

Los seis proyectos activos comparten el nuevo recorrido visual de referencia, con sus propias aplicaciones, color y descripción breve. Apolo reúne las cuatro colecciones confirmadas, firmas y video de Menorca; Orfeo separa prendas y recursos de marca; El Armado presenta ilustración, firma y pieza para historias. Se recuperaron exportaciones mayores de las fotografías aprobadas de Apolo y se conservaron intactos sus originales.

**Archivo → Pósters V.1** abre los 67 afiches personales en una grilla escalonada de cuatro o seis columnas (dos en móvil), con búsqueda, scroll elástico por columnas y loop de tres bandas acotadas. La ampliación carga el original; el recorrido usa previews responsivas de 400/800px. Fotografía sigue con candado. Sin dependencias nuevas; inspiración conceptual en [ElasticGridScroll Variation 02](https://github.com/codrops/ElasticGridScroll/blob/main/js/demo2/index.js). Movimiento reducido conserva una grilla finita y estática.

Validación: seis anchos entre 320 y 1920px; apertura/cierre y cambio entre los seis casos; contraste y separación de controles; grilla y ampliación; video automático en silencio; búsqueda, densidad, reciclado del loop, navegación por teclado y limpieza al cambiar a Sobre mí/Contacto. Sin errores de consola ni recursos faltantes en las pruebas.

## OLAS, Club de Economía y Wildfolk · referencias del 27 de noviembre de 2026

Los tres casos adoptan las composiciones nuevas: portada completa, paleta y aplicación, fondo antes de la grilla y ficha final con tipografía y descripción breve. OLAS y Wildfolk presentan celdas cuadradas de igual alto, con una aplicación de lapiceras a doble ancho en OLAS. Club mantiene la secuencia más corta de su modelo. Anterior/Siguiente cambian al nombre y color del destino, con expansión lateral y acceso por teclado. Los controles aparecen después de la apertura; etiquetas sobre las imágenes y ampliación individual sin descargas.

Albert Sans en OLAS/Club; Grenze Gotisch e Inter Medium en Wildfolk. Fuentes locales con licencia OFL. Los archivos de `assets/images/reference-cases/` son derivados optimizados de estos originales encontrados en Descargas: `Olas - Pins.png`, `iPhone_Mockup_5.png`, `Simple_Round_Sticker_Mockup.png`, `Free_Pen_Mockup_2.png`, `Free_Pen_Mockup_4.png`, `Pin_Button_Mockup_3.png` y `PRESET _ Carousel Slide 3.png`. Originales intactos. Wildfolk conserva sus derivados existentes de la línea de logo negro.

Verificación: seis anchos de 320 a 1920px; secuencia de superposición, celdas cuadradas, controles expandidos, apertura/cierre, cambio de proyecto, ampliación, movimiento reducido y scroll sostenido en foco. El indicador circular del inicio ahora refleja el desplazamiento continuo. Archivo sigue bloqueado; la propuesta de afiches inspirada en ElasticGridScroll Variation 02 no está implementada.

## Wildfolk y foco sostenido · 27 de noviembre de 2026

El scroll sostenido en foco continúa por pasos con paradas completas y sin cola de movimientos. Las cajas comparten medida mínima y crecen para mostrar textos largos completos. Wildfolk usa una grilla de cuatro elementos por fila (dos en móvil), pies alineados abajo a la derecha y dos portadas a pantalla completa al final, superpuestas sobre la paleta. Se retiran el navegador de secciones y las acciones Recorrer.

## Interfaz y foco · 27 de noviembre de 2026

Cajas compartidas en css/interface-boxes.css para navegación, índice, acciones y labels. Foco sin consumir gestos antes del asentamiento y con soporte para deltas finos de trackpad. Wildfolk presenta fotos de borde a borde; las piezas planas y sus originales completos permanecen accesibles mediante ampliación.

## Wildfolk · recorrido encuadrado

Apertura de altura de pantalla con etiquetas visibles y de igual ancho. Entregables contenidos, secuencia visual por ocho secciones y navegación compacta sin barra de progreso. Se conservan ampliación, movimiento reducido y apertura/cierre desde la misma portada. El resto de los casos mantiene su distribución.


## Navegación y apertura · 27 de noviembre de 2026

El foco avanza un proyecto por gesto y descarta la inercia y los movimientos en cola. Los seis casos abren expandiendo la misma portada del carrusel hasta su encabezado, sin pantalla de color ni logo intermedio. Cerrar invierte ese recorrido y vuelve al proyecto enfocado. La lectura sigue siendo finita; el home mantiene el loop libre.

## Actualización visual · 27 de noviembre de 2026

Wildfolk ocupa el ancho completo con la nueva línea de packaging de logotipo negro: apertura inmersiva, mockups continuos, paleta y etiquetas rectangulares compactas. El cierre queda fijo arriba a la izquierda y la navegación entre proyectos está al final. La exploración previa queda fuera del recorrido. Seis criaturas en una fila (dos en móvil), mockups con superposición y entradas laterales suaves. El cierre naranja integra miniaturas de los proyectos vecinos. Imágenes completas, ampliación individual y variantes responsivas, sin descargas. Los originales locales permanecen intactos.

Las transiciones entre Proyectos, Sobre mí y Contacto conservan la vista saliente hasta que el barrido la cubre, evitando el salto inicial a una pantalla vacía. El inicio no tiene corredor y las tarjetas entran una vez por sesión.

## Capas opacas y loader legible · 24 de noviembre de 2026

El loader corredor se ve unos 1,35 segundos (700 ms de preparación mínima y barrido de 650 ms); espera más solo si faltan recursos. Recorre el ancho de la pantalla con el borde del color. Movimiento reducido conserva 1,3 segundos sin barrido. En proyectos aparece primero el fondo, luego el PNG transparente nativo; logo y fondo salen mediante la misma opacidad del contenedor, sin rectángulo propio ni fallback a portada. OLAS usa verde profundo; Club gris y logo monocromo para el contraste. Las secciones, transiciones y loaders excluyen por completo al escenario del loop con display:none para que las tarjetas recicladas no escapen por visibility. Contacto colorea toda la firma en rojo igual que Sobre mí en verde. No añadir bordes ni fondos a medios del lector. Las portadas derivadas conservan RGBA: Club, Orfeo y El Armado tienen una franja transparente inferior que nunca debe convertirse a RGB negro; las caras del carrusel tampoco pintan un fondo detrás de esa franja.

## Foco previo a la apertura y cierre vacío · 24 de noviembre de 2026

Clic o toque en una tarjeta de la pila entra primero en modo foco; solo una segunda activación de la tarjeta enfocada y asentada, o Abrir proyecto desde su ficha, abre el caso. Enter sigue la misma regla. Sin foco, rueda continua; con foco, una tarjeta por gesto y reconocimiento de inercia para evitar saltos múltiples. También aceptar rueda sobre la ficha de foco, sin interceptar formularios, desplegables ni el lector. Escape cierra el foco. Los iconos direccionales comparten la esquina sin asta del nav, orientada según la acción, con trazo de un píxel que no engrosa al escalar. El hover conserva fondo y tinta y desplaza el icono tres píxeles en su dirección; el control de foco se eleva dos píxeles. Mantener foco visible y omitir el desplazamiento con movimiento reducido. Se retiran Fin del proyecto y los comandos finales, conservando un espacio blanco de cierre; las flechas laterales siguen disponibles.

## Cargas sin espera artificial · 24 de noviembre de 2026

Santiago pidió reducir la demora del loader: se elimina el mínimo fijo de cinco segundos. La capa se cierra al decodificar los recursos necesarios, con un barrido breve de 240 ms. El inicio espera únicamente portadas; una entrada directa espera solo los recursos de esa sección o proyecto. Los logos transparentes se preparan al abrir su caso. Conservar errores, reintentos, cancelación y preparación detrás de la capa opaca, sin mostrar contenido por defecto. Este criterio reemplaza las esperas mínimas anteriores. Los seis logos de apertura usan PNG transparentes, en proporción nativa y con encaje contain sin recortes. Orfeo abre sobre gris claro para que su marca negra sea visible; las portadas del inicio no cambian.

## Loop V21 con foco · 24 de noviembre de 2026

El inicio adopta el modelo «Loop de tarjetas - Scroll focus V21.html»: una pila diagonal continua, foco frontal, navegación por pasos y rueda con detección de gestos, indicador circular por vuelta y contador de seis proyectos. El índice centra y enfoca el elegido; el centro del indicador permite entrar o salir de foco. Las flechas recorren las tarjetas y Escape cierra el foco. Portada y Abrir proyecto entran a la misma ficha, en la pestaña actual. `assets/scripts/focus-loop.js` conserva la geometría y máquina de estados del modelo; `css/focus-loop.css` adapta sus controles a la identidad existente. Suspender el motor detrás de secciones, cargas, menú, visor y pestaña oculta; respetar movimiento reducido.

Las seis portadas nuevas vienen de la carpeta subida en dist/assets/Project Cover. Los PNG originales se preservan ahora en assets/Project Cover, ignorados por Git y excluidos del build; sus derivados públicos viven en assets/images/project-covers. No guardar originales únicamente dentro de dist, porque se regenera. No deformar ni recortar las portadas: conservar su relación 2015:1350. La apertura actual muestra primero el color y luego el logo original, antes del recorrido finito. Esta secuencia reemplaza la aparición simultánea anterior, manteniendo el loader corredor de unos cinco segundos, lector y navegación vigentes.

La versión actual vive en `index.html`: carrusel continuo de proyectos en perspectiva, navegación y fichas dentro de la misma página. Conserva la cámara aprobada, las aperturas y cierres, el cursor contextual y el logo corredor original.

## Publicación

- Repositorio: https://github.com/santiagobarbieri/portfolio-2026
- Web: https://portfolio-2026-ruby-three-66.vercel.app
- Vercel publica `main`, ejecuta `node build.mjs` y sirve únicamente `dist/`.
- No hay dependencias npm, instalación ni servidor propio.

## Proyectos

Seis casos: Apolo Studios, Orfeo, OLAS Di Tella, Club de Economía — UTDT, El Armado y Wildfolk. Cada ficha tiene dos columnas centrales alternadas en computadora y una en móvil, con imagen o grilla y texto debajo. El recorrido termina; el carrusel del inicio mantiene su loop. La rueda se suaviza con límites y un desfase mínimo; touch, teclado y movimiento reducido conservan scroll nativo.

Wildfolk es un proyecto personal para una marca ficticia de cerveza artesanal. Su recorrido reúne cuatro latas, cuatro afiches, firma e isotipo, seis personajes, paleta y mockups. Los afiches usan las exportaciones de 2480 × 3508 px encontradas en Escritorio. Las imágenes se publican como derivados WebP y se amplían con su variante de mayor resolución, sin superar su tamaño nativo. No se modifican los originales.

Los lectores presentan logos transparentes en negro, sin el fondo de la portada. Apolo, Orfeo y Club usan variantes originales copiadas a `assets/images/project-marks/`; OLAS, El Armado y Wildfolk conservan sus propios originales transparentes. No se extraen marcas de capturas. La portada completa del inicio y la marca del lector son recursos independientes.

## Cargas, aperturas y cierres

Al entrar a una sección principal o proyecto, una capa del color correspondiente muestra el logo corriendo durante al menos cinco segundos y espera la decodificación de sus recursos críticos. El contenido se prepara detrás. Un barrido del corredor revela la vista; el proyecto aparece con fondo y logo al mismo tiempo, acerca la pieza y abre el lector blanco. Redimensionar, cancelar, volver por historial y reintentar una carga fallida conservan un estado limpio. Movimiento reducido omite el barrido y el zoom.

Las imágenes interiores se cargan bajo demanda, con indicadores pequeños y reintento. El visor amplía una pieza por vez y no ofrece descargas de clientes. Los videos se reproducen mudos, en loop y sin controles; se pausan fuera de vista, detrás del visor, durante la carga de una sección o con la pestaña oculta.

El cierre retira el contenido en su posición de lectura y recupera el color del proyecto antes de revelar el carrusel. Si el logo quedó fuera de pantalla, no vuelve a traerlo. El regreso conserva la tarjeta elegida y libera capas, foco y controles.

## Navegación e interacción

Solo aparece un símbolo de Santiago, junto a su nombre. Hover y foco lo transforman en el corredor con los diez fotogramas SVG aportados, sin modificar sus trazados. Los indicadores comparten scheduler, se detienen fuera de vista o con la pestaña oculta y respetan movimiento reducido.

Las tiras de navegación usan borde negro fino. Sobre mí colorea de verde todo el bloque de firma, incluido el símbolo. Los desplegables son exclusivos y animan entrada y salida; la lista de Proyectos permanece siempre visible. Cursor y etiqueta de acción son blancos y negros.

Sobre mí conserva Testamento y Credenciales, sin Gustos. Se puede cambiar por botones, teclado o desplazamiento vertical; cuando el contenido desborda, primero permite leerlo. Estos cambios internos no disparan otro loader de cinco segundos. Se conserva el historial real, los dos certificados y el estado pendiente del retrato y texto definitivo.

Después de 650 ms de hover, las tarjetas alternan dos o tres piezas reales decodificadas con su portada. Wildfolk muestra latas, afiches y personajes; Club conserva únicamente su portada. El sonido es local y solo se produce ante hover de un puntero fino, tras desbloquear el audio con un gesto. Scroll y avance automático son silenciosos.

En teléfono, el primer toque selecciona y desplaza la tarjeta con su preview y ficha; el segundo toque o ABRIR entra al proyecto. Arrastrar o cancelar nunca abre. La vista compacta se activa a 600 px, o hasta 900 px con puntero táctil sin hover; una ventana angosta de computadora conserva sus controles y dos columnas. El menú tiene foco contenido y cierre con Escape.

## Contenido pendiente

Archivo conserva 84 afiches, tapas y fotografías personales y continúa bloqueado con candado, incluidas sus rutas antiguas. Tienda y perfiles sin URL permanecen pendientes. El retrato y el texto final de Sobre mí todavía deben ser aportados por Santiago.

Contacto valida y permite revisar la consulta. El email confirmado es `sabarbieri2018@gmail.com`: la acción abre la aplicación de correo con el resumen preparado; el envío se completa allí. No se simula una entrega ni se envían pruebas a la casilla. El endpoint POST permanece sin configurar porque esta versión usa correo directo.

## Estructura y vista local

- `index.html`: interfaz, catálogo y lógica vigente.
- `css/shell.css` y `css/mobile.css`: navegación y adaptación responsive.
- `css/project-reader.css`: lectura finita de proyectos.
- `css/section-load.css`: capa de carga de sección y estados de error.
- `css/editorial-update.css`: previews, Archivo conservado y formulario.
- `assets/scripts/logo-runner.js` y `css/logo-runner.css`: logo corredor original.
- `assets/images/wildfolk-web/`: derivados públicos de Wildfolk.
- `assets/images/project-marks/`: tres marcas transparentes originales.
- `build.mjs` y `vercel.json`: empaquetado estático y rutas anteriores.
- `AGENTS.md` y `MAKE-PROJECT.md`: criterios e historial de decisiones, con la dirección vigente primero.

`assets/images/wildfolk/` conserva localmente las subidas originales, ignoradas por Git y excluidas de `dist/`. El respaldo VERSION 1 fue trasladado fuera del repositorio y no es una dependencia de la web. Su historial sigue en Git en el commit `2893a3e`.

Abrí `index.html` directamente o serví el build:

```sh
node build.mjs
python3 -m http.server 4173 --directory dist
```

No hace falta instalar paquetes ni compilar CSS. Los casos pueden abrirse con `index.html?project=wildfolk`; Vercel también conserva las direcciones anteriores.

## Verificación

Se revisan los seis casos, logos, loaders, cancelación temprana con red lenta, error/reintento, historial, menús exclusivos, navegación de Sobre mí y composición de escritorio/móvil en Chrome. Se comprueba que no haya errores JavaScript, recursos faltantes ni desbordes horizontales. La comprobación táctil usa emulación; queda pendiente una revisión en dispositivos físicos iOS y Android.
