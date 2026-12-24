# AGENTS.md — Santiago Barbieri · Portfolio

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

Tres pills centradas, a la altura existente: Sobre mí naranja #ff7938, Proyectos verde #c8ff00 y Archivo cyan #36dcef. La segunda mención de Proyectos en el pedido se interpreta como Archivo. Un indicador decorativo único viaja entre botones nativos estables, con sobrepaso corto y asentamiento en680ms; posición y ancho se vuelven a medir tras resize/fuentes. Cambios rápidos parten de la pose visible. Comparar geometría con tolerancia subpíxel: la serialización de style redondea anchos y no debe cancelar el rebote en cada medición. Mantener foco, selección ARIA, ocultación dentro de proyectos y movimiento reducido sin rebote.

Los intercambios de áreas comparten1240ms, piezas independientes de860–990ms y entradas escalonadas. Conservar limpieza, cancelación, scroll/historial y barra disponible; no mover una raíz opaca. QA en1440,1024,390 y320px: centrado, encaje del indicador, colores y selección; navegación entre las tres áreas sin overflow, excepciones ni recursos faltantes. Movimiento reducido comprobado.

## ABOUT 2 · propuesta editorial · 23 de diciembre de 2026

ABOUT 2 es una alternativa independiente en la misma barra; About original permanece disponible. Comparte datos confirmados y motor de lectura, pero usa composición editorial de ancho amplio, retrato a la derecha en desktop, bloque Apolo oscuro, proyectos desfasados y galería de tres/dos columnas. CSS exclusivo en css/about-editorial.css, variante editorial del módulo About. Mantener estados e historial separados, apertura fresca en Proyectos y movimiento reducido. QA Chrome en1440/390/320px: apertura, cinco capítulos, footer, selección, alternancia con About original y regreso a Proyectos; sin overflow, excepciones ni recursos faltantes.

## About personal y marca estática · 23 de diciembre de 2026

Conservar la distribución lateral aprobada. Los cinco capítulos explican quién es Santiago, su rol en Apolo, Wildfolk y Zapallar como proyectos personales, sus intereses y su formación confirmada. Apolo aparece en02, sin repetirse en03. No inventar biografía, metodología, clientes ni credenciales. Proyectos y Archivo quedan fuera de esta revisión.

La firma del footer usa el SVG original estático de un path, con currentColor. Nunca clonar el logo animado del encabezado: sus fotogramas dependen del contexto .lr y fuera de él se superponen. Firma adaptable y Volver arriba contenidos en el viewport.

Entradas interiores por bloques completos,560–680ms, captions480ms, sin ocultamiento persistente. interruptScroll detiene scroll/restore pero conserva esas entradas durante rueda y trackpad; stopScroll las asienta antes de salir/capturar. Foco, resize, desmontaje y movimiento reducido limpian efectos. En pantallas altas, el último capítulo conserva05 al alcanzar el máximo aunque no pueda alinearse con la línea de lectura. Las acciones de caption abren desde la foto como origen de expansión. Publicación automática autorizada vigente.

## About: contacto integrado y continuidad de scroll · 22 de diciembre de 2026

La barra principal queda About < Proyectos < Archivo. Contacto pertenece al final de About; no es una pestaña ni una selección independiente. About permanece seleccionado durante los cinco capítulos, contacto y footer. Repetir el clic sobre About conserva la lectura actual. Las rutas antiguas de contacto se interpretan como About, y el inicio fresco continúa siendo Proyectos.

Los saltos de capítulos usan un reloj único de420–900ms según distancia; rueda discreta de escritorio con amortiguación de85ms, trackpad fino/touch nativos y movimiento reducido directo. Input, navegación, resize y desmontaje cancelan el movimiento. stopScroll se llama antes de capturar la salida o restaurar historial. Resize conserva la pieza/capítulo y la fracción de lectura, con prioridad para cualquier input nuevo. 01 y Volver arriba regresan al retrato y enfocan el lector.

Entrada/salida de About en980ms con distancias cortas y tiempos propios para retrato, índice y contenido; las otras vistas conservan su reloj. No trasladar una raíz opaca ni agregar bandas blancas bajo la barra. El índice se retira y deja el teclado al llegar a contacto. La línea de lectura debe quedar al menos en header +24px +la reserva del índice (+1px de tolerancia); no usar solo el19% del viewport porque falla en horizontal. Mantener los seis casos, Focus,21 piezas de Archivo, contenido y publicación automática autorizada.

## About lateral, navegación con movimiento y nuevos pósters · 21 de diciembre de 2026

Santiago reintroduce About según su nueva referencia: retrato e índice01–05 fijos a la izquierda en desktop; contenido nativo que recorre la columna derecha. Cinco capítulos: Presentación, Mirada, Mi trabajo, Exploraciones y Formación. Contacto y footer continúan al pie del mismo About. El menú contiene About < Proyectos < Contacto < Archivo; Contacto desplaza hacia el pie del About, sin recuperar el formulario eliminado. Esta decisión reemplaza la eliminación de ambas secciones del20 de diciembre.

La foto y el contenido son los aprobados anteriormente. No usar los rectángulos grises del boceto como placeholders finales. En móvil el retrato encabeza el flujo y el índice horizontal acompaña todos los capítulos. Los saltos reservan navegación/índice y conservan foco; scroll suave interrumpible. Al cambiar de vista, los elementos marcados data-about-flow viajan de forma independiente. Los botones acompañan la selección con un relevo lateral de texto, con hit targets estables y movimiento reducido.

Una apertura fresca o recarga limpia los parámetros de vista/proyecto y comienza siempre en Proyectos; el historial interno sigue restaurando las vistas recorridas durante la visita. Conservar Focus y menú oculto dentro de proyectos. El Archivo pasa de18 a21 piezas: se agregan #085 Paris, Texas, #086 Serdica y #087 Basement desde POSTERS FOR PORTFOLIO; originales intactos y sin sobrescribir versiones anteriores. Esas tres piezas también aparecen en Exploraciones. Publicar cambios terminados según autorización vigente.

## Focus · acciones explícitas · 20 de diciembre de 2026

Primera etapa de las mejoras acordadas: únicamente los controles de Focus. Abrir proyecto es un botón visible de44px después de la descripción, con flecha y nombre accesible del trabajo. Retirar el overlay invisible sobre el título. El centro inferior dice Volver al stack y muestra × mientras su acción cierra el foco; browsing conserva el número. Al salir vuelve a indicar Enfocar proyecto. La foto también abre y Escape conserva su función.

El cálculo de captionHeight incluye el botón en flujo y reserva su altura antes de colocar la imagen. Conservar el espacio hasta el pager, etiquetas, teclado/touch y movimiento reducido. No avanzar automáticamente a los cambios propuestos de Stack, encuadres, casos o Archivo; se trabajarán en etapas posteriores. Publicación automática autorizada vigente.

## Logo limpio y menú oculto en proyectos · 20 de diciembre de 2026

El menú de Proyectos/Archivo se desvanece al iniciar la apertura de un proyecto, permanece oculto durante lectura, cambio entre casos, visor y cierre, y regresa al terminar o cancelar. La marca Santiago Barbieri permanece visible. Usar inert y aria-hidden para retirar también los objetivos invisibles del teclado. Medir el área segura y el visor sin reservar la fila del menú oculto. Movimiento reducido omite el fade. Esta excepción sustituye las instrucciones anteriores de mostrar siempre el menú dentro de proyectos.

El logo no dibuja un recuadre después de clic o touch. El indicador de foco se aplica a la cápsula completa solo cuando .study-home recibe :focus-visible; no recuperar :focus-within ni sumar un segundo outline sobre el icono.

## Navegación reducida a Proyectos y Archivo · 20 de diciembre de 2026

Santiago pidió borrar por completo About y Contacto. La navegación activa queda Proyectos < Archivo, con Proyectos inicial y ambas pills siempre visibles. Esta decisión sustituye todas las instrucciones históricas sobre About, Contacto, sus contenidos y sus accesos. No recuperar esas vistas ni su formulario.

Se retiran renderizadores, estado/borrador, historial semántico, precargas, estilos, hooks Gooey, alias de rutas y módulos exclusivos. El retrato exclusivo de About también se elimina del sitio. Las consultas antiguas con una vista desconocida vuelven a Proyectos y limpian view/tab; no recrear las secciones para resolver esos enlaces. Conservar seis proyectos, selección de18 piezas, foco, visor, filtros y flujo lateral. Los originales externos y los medios compartidos de proyectos/Archivo permanecen intactos. Publicación automática autorizada vigente.

## Negro único y Archivo detrás de la navegación · 18 de diciembre de 2026

El negro de la interfaz se define una sola vez en el root de index.html: --ui-black:#1e1c1c. Textos, bordes, pills, pagers, botones, cursores y superficies SVG usan ese token; --ui-ink lo referencia. Los hovers que aclaran el fondo comparten --ui-black-hover, derivado del mismo negro con12% de blanco. JavaScript resuelve interfaceInk desde CSS al iniciar; no sumar otros hex oscuros para controles. Conservar paletas/arte de proyectos, originales, transparencias y grises secundarios.

La franja del Archivo señalada por Santiago era el inicio fijo del scroller en nav-bottom+40px, también +76px en pantallas pequeñas. El scroller ahora llega a top:0. El espacio inicial bajo controles se conserva como padding del contenido que desaparece al desplazar; no volver a recortar la ventana bajo el nav. Se retira la máscara móvil ::before. Los pósters deben pintar hasta el borde superior, detrás de las pills, con filtros y navegación operables.

## Foco recompuesto y navegación sin franja · 12 de diciembre de 2026

Santiago pidió retirar la franja blanca debajo del nav y mejorar visualmente el foco. Se eliminan los velos superiores del lector y About móvil; mantener solo los fondos reales y las superficies opacas de las pills. No reintroducir esas bandas para resolver contraste.

El foco usa foto/ficha como unidad: escritorio hasta660px, móvil ancho útil menos32px y altura adaptable hasta4:5 según espacio libre, sin estirar la imagen. Browsing conserva4:3. Pose, altura real del plano y bounds deben usar la misma altura interpolada para mantener expansión/regreso continuos. Desktop conserva metadatos dentro de la foto con12px de inset; horizontal presenta las etiquetas debajo de la descripción, sin tapar la foto. Medir el caption real incluyendo sus tags cuando fluyen en esa columna.

Solo los vecinos inmediatos conservan presencia al enfocar; las tarjetas lejanas se retiran progresivamente y las invisibles no interceptan punteros. El deck libre conserva su composición. En foco no aplicar el desplazamiento lateral de hover de52px de browsing. Móvil vertical no muestra tiras mínimas de vecinos en sus márgenes. Conservar rueda por gesto, reversión, teclado, pausa, rutas y publicación automática autorizada.

## Segunda pasada de continuidad, teclado y zoom · 12 de diciembre de 2026

Inicio/Fin y AvPág/RePág desplazan el lector activo también desde el header o pager externos a su cadena de scroll; conservar comportamiento nativo dentro del lector, edición, diálogos y modificadores. Emitir reader:navigate antes de desplazar para detener la amortiguación de rueda. Archivo transfiere foco a la misma pieza de la banda equivalente al normalizar el scroll infinito; la copia saliente queda fuera del Tab. Guardar el texto del filtro al desmontar aunque su debounce siga pendiente.

Los CTA enmascarados de About reciben foco solo cuando completan su entrada; lectura natural restaura acceso. El salto al cierre debe dejarlos visibles. En foco horizontal, reservar el espacio de la ficha antes de pintar su texto y liberarlo después de retirarlo; no poner fondos nuevos detrás de la descripción. Anclar las etiquetas al borde inferior real de la imagen con su propia altura, sin asumir una sola fila de26px. Mantener transiciones reversibles, contenido y selección. WebKit se comprueba mediante WKWebView temporal: no habilitar automatización de Safari ni modificar preferencias para ejecutar las pruebas.

## Auditoría de continuidad y accesibilidad · 12 de diciembre de 2026

La navegación manual invalida restauraciones de historial anteriores; solo guardar scroll cuando la URL describe la vista actual. Una selección de Proyectos durante la expansión de portada cancela esa apertura aunque Proyectos ya figure seleccionado. Si cambia el viewport antes de iniciar el reloj compartido, asentar el cruce sin volver a reproducir los efectos terminados. El botón Volver de un error de preparación debe recuperar Proyectos y liberar la interacción.

About: solo la pieza actual de los raíles animados recibe teclado; al retirarse una pieza enfocada, devolver foco al scroller sin desplazarlo. Lectura natural restaura todas las piezas. Menú de capítulos y velo superior respetan la altura medida de la barra. En los casos, las capas sticky totalmente cubiertas dejan de recibir foco y sus descendientes no reaparecen en las copias de salida. Conservar foco visible sobre papeles oscuros e imágenes.

Archivo conserva la pieza enfocada al reconstruir columnas o cambiar movimiento reducido. El visor mide su espacio entre la barra real, caption y controles; flechas laterales usan ese centro y flechas inferiores el breakpoint CSS de700px. No detectar esa distribución leyendo el valor resuelto de bottom: produce realimentación y encoge la imagen en sucesivas medidas. Cierre táctil de44px, solo icono. Contacto reutiliza un único resumen seleccionable cuando se deniega el portapapeles. Mantener composición, contenido y selección curada; evidencia y límites en DESIGN-AUDIT.md. Publicación automática autorizada vigente.

## Motion y respuesta de navegación · 12 de diciembre de 2026

Los cambios de sección responden al clic con un movimiento lateral breve de las piezas salientes mientras se prepara el destino; luego continúan el flujo desde esa misma pose. El reloj compartido se inicia en un RAF fresco, con todos los efectos preparados en pausa, para que el trabajo de DOM no consuma la animación antes de pintarla. Una nueva selección conserva el último destino y acorta el cruce en curso; la barra permanece disponible. Navegar durante la entrada inicial cancela correctamente esa preparación.

Las copias congelan únicamente propiedades de geometría/pintura y omiten descendientes de buffers invisibles, conservando sus cajas, scrollTop, matrices y referencias SVG. Medir geometría/estilos de ambas vistas antes de escribir. No recuperar la serialización completa de estilos ni liberar el overflow del lector. About prepara solo medios visibles con presupuesto acotado, difiere escenas lejanas y anticipa las próximas; mantener dimensiones intrínsecas incluso en recursos diferidos. No esperar todos los afiches para abrir la presentación.

Foco usa un reloj finito de engagement y un recorrido continuo entre tarjetas, con caption progresivo. El reloj solo acumula tiempo activo, preservando una apertura parcial al visitar otra sección. Flechas opuestas permiten redirigir; ráfagas de rueda no acumulan saltos. Evitar reescribir textos/ARIA idénticos por fotograma y recalcular tarjetas lejanas que no pintan. Conservar geometría, teclado, tacto, movimiento reducido, contenido y publicación automática autorizada.


## Interior de proyectos · interfaz unificada · 11 de diciembre de 2026

El lector utiliza abajo las mismas tres piezas del foco: anterior circular, nombre del proyecto con cierre SVG y siguiente circular. Mantener este pager estable durante preparación, apertura, lectura y cierre; las flechas se deshabilitan mientras cambia la portada, sin desaparecer. El centro permite cancelar una apertura y no repite el cierre mientras ya está volviendo. No reintroducir el cierre superior ni la cruz temporal de180ms. La navegación principal conserva Proyectos seleccionado.

Etiquetas de foco, portada, imágenes y ficha tipográfica: cápsulas neutras independientes de28px (26px móvil), texto completo y ajuste de ancho/salto. Los tags viven dentro del hero, abajo a la derecha y con espacio respecto del pager; salen por el scroll normal. No restaurar el retiro por umbral ni las barras de tags unidas/coloreadas. Final con labels más compactos sobre las mismas portadas. Firma/nav y pager reservan contraste del papel al pasar por la descripción; los campos decorativos no interceptan gestos y se retiran al salir de esa sección. El visor comparte el icono SVG de cierre y usa cursor nativo, sin el tooltip/cursor redundante Cerrar imagen. Conservar contenido, imágenes y tipografías propias de los seis casos.


## Navegación espacial y referencias de Proyectos · 11 de diciembre de 2026

Dirección vigente: About < Proyectos < Contacto < Archivo. Proyectos es la selección inicial; las cuatro pestañas quedan siempre visibles, separadas, sin conexiones, flechas ni cruz. El destino activo no se cierra al repetir el clic. Esta dirección sustituye los encabezados ocultos, menú móvil de secciones y efectos verticales anteriores.

Conservar el scroller congelado de cada copia con su overflow y scrollTop: liberar su overflow reinicia el desplazamiento y borra las piezas del Archivo/About profundo. Liberar únicamente las ventanas internas después de medir los recortes.

Las vistas intercambian sus piezas visibles lateralmente, con ritmos distintos y un reloj de1120ms. Las raíces y la barra permanecen quietas; recortes, historial y lectura profunda se conservan. Los clics rápidos guardan el último destino solicitado. Movimiento reducido omite el viaje. El visor nativo recibe temporalmente los mismos nodos de navegación y los devuelve al cerrar.

Proyectos usa las dos referencias aportadas: deck más separado, portada enfocada con etiquetas sobre imagen y título/descripción debajo; pager de tres píldoras independientes con número/nombre en el centro. Mantener sus acciones de paso, enfocar/salir y apertura del caso, el progreso accesible y el teclado. Se retiran visualmente el índice lateral y el pie anterior. La barra móvil muestra los cuatro destinos en una segunda fila con objetivos de44px. Conservar los seis casos y las18 piezas curadas. Publicar los cambios terminados y comprobar el despliegue, según autorización permanente de Santiago.


## Escritorio · controles estables y pie compacto · 11 de diciembre de 2026

El pager de escritorio usa una cápsula negra continua de148×52px y tres objetivos de44px, con el anillo y +/× reales. Conservar navegación por tarjeta, busy, disabled y teclado. No atenuar flechas al asentarse: la opacidad.35 aplicada al SVG antes del filtro alpha24−11 borraba sus fondos. Las superficies compartidas reciben entrada opaca; ocultar solo controles realmente invisibles. En escritorio el fondo del pager se pinta por CSS, sin lóbulos separados.

Usar cursor nativo en navegación, botones, formularios, cierres y firma/Inicio. Reservar el cursor personalizado para tarjetas y medios; nunca ocultar a la vez ambos cursores sobre el logo. Pie, pausa y colofón comparten centro/altura; un campo neutro degradado da contraste sin interceptar gestos. Incluir ese campo en las copias de transición. Abrir proyecto en la ficha de foco se presenta como acción tipográfica discreta en escritorio. Móvil conserva su distribución.


## Auditoría integral UX/UI y publicación · 11 de diciembre de 2026

Santiago autorizó una revisión general con libertad para resolver diseño, navegación y adaptación móvil. Conservar contenido, identidad GOOEY.14, seis casos y selección de18 afiches. La navegación pública muestra Sobre mí, Contacto y Archivo; Tienda/Redes se retiran hasta disponer de destinos reales. No reponer botones en preparación ni inventar enlaces.

Contacto usa el email confirmado sabarbieri2018@gmail.com. La revisión abre la aplicación de correo con la consulta preparada; nunca anunciar entrega confirmada por mailto. Conservar acceso directo al email, copia del resumen, validación y borrador en memoria durante la visita. No enviar consultas de prueba a la casilla.

Mobile: tarjetas más amplias, guía con proyecto actual y pausa manual independiente del pager; no alterar flechas, foco ni progreso. Medir el deck contra el espacio disponible encima de la guía y mezclar esa misma base al enfocar. Menú con cierre persistente y animación breve; Escape cancela también el destino pendiente. Movimiento reducido oculta la pausa porque no hay autoavance.

Casos: controles táctiles44px separados del cierre; tags iniciales se retiran al avanzar. Final con dos portadas navegables, expansión desde la elegida y sin navegación duplicada. Archivo usa1/2/4 columnas según espacio, filtros amplios, visor móvil con flechas inferiores/swipe y lectura preservada al rotar. Mantener números/selección.

Sobre mí conserva el estudio V4 en escritorio; móvil/tablet táctil hasta900px usa flujo natural, capítulos opcionales, fotos ampliables, trabajos enlazados y CTA a Contacto. Los saltos reservan el encabezado. En transiciones de flujo natural, no aplicar la retirada de capas superpuestas: ocultaba la intro hasta920ms. Recortar todas las piezas visibles a su porción real antes de moverlas; preservar la retirada de capas en el estudio sticky. Conservar historial, reversión y ubicación semántica.

Incluir salto al contenido y selección estática con contacto cuando JavaScript no está disponible. Registro de hallazgos/verificación en DESIGN-AUDIT.md.

**Publicación:** Santiago indicó «Cuando termines publica siempre». Publicar los cambios completados y verificados al terminar, sin volver a pedir autorización rutinaria; comprobar el despliegue. Esta indicación sustituye las restricciones anteriores de no publicar sin una confirmación por versión.


## Controles GOOEY.14 · 10 de diciembre de 2026

Esta primera etapa de reestructuración adapta botones y hovers al estudio GOOEY.14. Conservar los destinos y acciones del portfolio: Sobre mí, Contacto, Tienda, Redes y Archivo. La tira conecta superficies negras y mantiene los textos nativos fuera del filtro SVG. El círculo de cierre se separa horizontalmente y regresa a la píldora en 850ms; cerrar usa 280ms. Los estados activos usan los acentos de la referencia, sin recolorear imágenes ni fondos de las vistas.

El navegador inferior permanece negro/blanco en hover y clic: conservar flechas por tarjeta, anillo de progreso real, + para foco y × para salir, estados ocupados, teclado y tacto. No sustituir sus acciones por el contador del prototipo. Las etiquetas informativas y botones de imágenes no reciben el tratamiento de acción. Mantener hover sobre la superficie sin desplazar el objetivo nativo, foco visible y movimiento reducido.

Los filtros compartidos viven fuera de las copias de transición; incluir la superficie superior al capturar chrome. Liberar los targets ResizeObserver al desmontar una vista. Cancelar una apertura antes de crear su página también restablece el botón activo. El HTML de referencia permanece externo e intacto. Registro de correcciones y verificaciones en DESIGN-AUDIT.md.


## Sobre mí · correcciones de auditoría · 8 de diciembre de 2026

Conservar la secuencia V4 y el contenido confirmado. La altura real de firma/cierre define la zona segura superior; títulos y ventanas se miden en orden y reservan la base de progreso. El retrato solo invade el área de copia después de completar su salida. Títulos con máscaras por línea; los párrafos usan desplazamiento corto y opacidad para evitar glifos sueltos. En Exploraciones se mueve la figura con su caption, manteniendo la animación de imagen dentro de su bandeja. El parallax se limita al margen real del escalado.

La ubicación semántica (capítulo, pieza, fase y fracción pintada) se conserva en resize, orientación y cambio entre lectura natural/animada. Guardar la ubicación natural antes de que el nuevo ancho haga refluir el documento; no deducir la posición anterior de un DOM que ya cambió. No recuperar el umbral rígido móvil de 760px: usar ajuste real de composición. Limpiar también las transformaciones/opacidades de los cuerpos de filas al entrar en lectura natural. El progreso interno comienza con velocidad cero al salir de un puente.

Historial mantiene entradas About independientes y guarda la posición profunda dentro del capítulo: memoria inmediata y replaceState limitado a500ms, incluida salida/recarga. No escribir en cada fotograma ni crear entradas por scroll. Conservar getLocation/restoreLocation al integrar nuevas vistas.

Al cerrar, cada panel/figura visible del rail conserva su crop y sale por separado; sus matrices internas quedan intactas. Medir todas las intersecciones antes de liberar los recortes compartidos. Mantener las piezas dentro de su raíl original y aplicar a cada una el crop que tenía pintado, sin reparentar ni cambiar su contexto de rasterización. Ocultar buffers por opacidad, porque visibility puede ser sobrescrita por descendientes congelados. El fondo neutro compartido reemplaza todos los rectángulos vacíos. Conservar reloj de1120ms, reversión, ARIA, foco, cancelación e historial.

Reservar el pie de progreso una sola vez en la ventana de Mi trabajo, sin repetir ese espacio debajo de cada tarjeta.

Hallazgos AB-01–AB-13 y evidencia en DESIGN-AUDIT.md. Mantener loop, casos y selección de18 afiches intactos.

## Sobre mí · adaptación del estudio V4 · 8 de diciembre de 2026

El recorrido interior adopta ocho momentos del estudio entregado por Santiago: presentación, contexto, mirada, disciplinas, trabajo, exploraciones, formación y cierre. Se adapta el About existente; el HTML de referencia permanece externo e intacto. No copiar su home, controles, contenido ficticio ni imágenes embebidas. Conservar identidad monocromática, retrato real, tres trabajos actuales, ocho intereses y dos credenciales confirmadas.

Scroll nativo con etapa sticky y escenas opacas que se relevan verticalmente en puentes de .62 viewport. El retrato crece mientras el texto sale por sus recortes; contexto revela imagen/filas; disciplinas y trabajos pasan verticalmente por pasos con pausas; exploraciones conserva los tres temas y sus piezas. Separar la entrada de las imágenes del progreso del rail para que el primer grupo se vea entero. Amortiguación temporal de 85ms, sin inercia independiente del scroll. Títulos sensibles al alto y ancho del viewport; reservar la base para progreso/captions.

Mantener la apertura/cierre por piezas aprobada, con reloj compartido de 1120ms. Ampliar su captura a los nuevos elementos; trasladar cada ventana de rail conservando su overflow hidden, matrices y pose congelada. No relajar esos recortes ni mostrar los buffers al cerrar. Las raíces externas siguen quietas y transparentes. Rutas anteriores y opening→testament compatibles; story, approach y disciplines también aceptadas. Firma, Cerrar y progreso circular conservan su tamaño.

Movimiento reducido y ventanas bajas presentan las ocho escenas en flujo natural, con todas las piezas accesibles, sin máscaras ni desplazamientos animados. Retrato lineal acotado a 30vh/240px para que el texto entre en el primer encuadre. Conservar limpieza de listeners/RAF, resize con capítulo preservado, historial, foco e imágenes decodificadas. No modificar loop, casos ni selección del Archivo por este cambio.

## Sobre mí · piezas coordinadas, sin hoja opaca · 8 de diciembre de 2026

La nueva corrección retira el traslado de las vistas completas. Las raíces de las copias permanecen quietas y transparentes sobre un único fondo neutro fijo que pasa de blanco a gris. Salen únicamente las tarjetas visibles, una por una, con su caption si está en foco. El retrato entra desde arriba; kicker, título, lead y párrafos se acomodan cerca de su posición final con desplazamiento de 36px vertical/18px lateral y desfase de lectura. Hint y controles llegan después. No mover un rectángulo de fondo ni recuperar una máscara común.

Conservar matrices de cámara, rail, puente, scroll y SVG: animar translate/opacity individuales liberando solo esas propiedades de los estilos congelados. Recoger las piezas pintadas de ambas escenas durante un portal; no guiarse solo por el capítulo activo ni excluir aria-hidden que todavía se ve. Mantener las máscaras originales y relajar solo bandejas rectangulares locales. Los fondos internos se retiran en su sitio; las capas inferiores desaparecen antes de transparentar la superior, para no filtrar textos anteriores.

La coreografía comparte un reloj de 1120ms mediante endDelay: tarjetas 720ms con hasta 108ms de desfase, retrato desde 100ms durante 800ms, textos escalonados desde 180ms durante 620ms, hint al final y chrome en los últimos 160ms. Cerrar invierte ventanas, curvas y fotogramas desde cualquier capítulo. Todos los efectos conservan el mismo endTime para rebobinar Escape incluso después de que algunas piezas se hayan acomodado. No alterar preparación, ARIA, limpieza, resize, historial, entrada directa ni movimiento reducido.

Chrome a 1440×900, 390×844 y 1024×500: 33 muestras, raíces inmóviles/transparentes, fondo fijo, matrices idénticas, texto sin solapes y entrega de geometría/opacidad menor a .5px/.01. Escape tardío a 980ms, portal profundo con IDs remapeados, resize, historial interrumpido, ruta directa, Contacto y lectura reducida a 320×568 sin errores JavaScript ni recursos faltantes. El loop, contenido de los proyectos y 18 pósters permanecen intactos. Safari y dispositivos físicos pendientes.

## Sobre mí · intercambio vertical con Proyectos · 8 de diciembre de 2026

Sobre mí entra desde arriba y desplaza la vista anterior hacia abajo. Cerrar lo retira hacia arriba y recupera Proyectos desde abajo. Dos copias externas con un borde común recorren un viewport durante 880ms; controles entrantes aparecen al terminar en 160ms. El cierre invierte curva y tiempos: primero salen sus controles y luego se desplazan las vistas. Sin solapa, corredor, fundido lateral ni animación adicional de foto/texto. Mantener el recorrido interior de cinco capítulos y la interfaz monocromática.

Usar el efecto about-space del loader compartido para conservar preparación real de imágenes, bloqueo, estado ARIA, cancelación, errores e historial. Animar envoltorios de copias inert/aria-hidden, nunca el scroller vivo: de ese modo los controles fijos y la escena sticky conservan su posición al cerrar desde una lectura avanzada. Separar chrome sin perder el contexto about-journey--linear y su base inferior. Las copias remapean los IDs de clipPath y sus referencias locales para conservar los portales tras desmontar el original, sin IDs duplicados.

Escape/Atrás durante entrada rebobinan los mismos efectos desde el fotograma actual. Un destino de historial nuevo durante otra travesía espera su final y respeta el más reciente; no recortar la animación ni dejar dos loaders. Resize/cambio de preferencia completan el intercambio. Entrada directa y movimiento reducido omiten el viaje. Restituir la posición del home antes de preparar su copia y devolver foco solo al completar la entrega. Mantener progreso, firma y cierre compactos.

Chrome: apertura/cierre a 1440×900, 390×844 y 1024×500, 36 muestras con borde común sin huecos, entrega de foto/texto/controles menor a .5px, cierre durante portal con máscaras remapeadas, scroll y toolbar preservados, reversión repetida, resize a 768×1024, Atrás/Adelante (también durante retorno), ruta directa a Mi trabajo, lectura reducida a 320×568 y acceso desde Contacto. Comparación síncrona de rail/paneles/imágenes antes y después de congelar: sin cambios geométricos ni de opacidad/filtro. Sin errores JavaScript ni recursos faltantes. Safari y dispositivos físicos pendientes.

## Proyectos · tarjetas independientes y apertura medida · 8 de diciembre de 2026

El loop mantiene cámara, composición y portadas aprobadas, pero cada tarjeta amortigua x/y/apertura por separado (45–159ms por cercanía) sin rebote ni deformación. bounds y metadatos siguen la pose realmente pintada. No borrar ese desfase al dibujar sin dt; focus/move y movimiento reducido pueden solicitar ajuste inmediato explícito. Reutilizar matrices equivalentes dentro de un dibujo sin mutarlas.

Flechas y teclado aterrizan en tarjetas enteras desde la posición visible, separados de la sensibilidad de rueda libre. Foco sigue por pasos asentados, sin cola de inercia. Índice oculto por estado/engagement durante todo el cambio de foco. Cierre y viaje del índice concurrentes; una acción explícita puede redirigirlos. Mostrar estado ocupado y deshabilitar flechas durante asentamiento. El arrastre libre sigue distancia, fija su eje tras el umbral y conserva pinch zoom; arrastrar nunca abre un proyecto.

La entrada inicial usa reloj real de foreground: tarjetas 1,35s, chrome 200ms y controles 200ms, una sola vez por visita. No estirarla con el dt limitado de física ni consumir tiempo de pestaña oculta. Autoavance pausa al leer con teclado o abrir un menú y vuelve con espera/rampa después de una vista bloqueante. Si el shell está oculto, diferir medición hasta el regreso visible.

Preparar una portada conserva el origen hasta tener la copia decodificada, con cancelación si tarda. Lector preparado bajo la superficie opaca mientras la portada sigue creciendo; corrección geométrica solo si cambia más de .5px y revelado de 160ms. Fuente acotada a 250ms, error real de header recuperable. Limpiar transición anterior antes de iniciar otra para que el historial rápido no deje capas. Inicio prepara seis portadas y decodifica instancias cercanas, sin esperar todo el pool.

Audit y prioridades LP-01–LP-16 en DESIGN-AUDIT.md. Chrome: entrada ~1,75s también a 20fps, apertura cálida ~889ms, sin salto de selección, progreso/vuelta completa, foco sostenido, tacto, tamaños 320–1440px, resize dentro de Archivo e historial rápido. Mantener pendientes Safari/dispositivos físicos, red real, VoiceOver y perfilado antes de optimizar expansión/pool. No modificar About, contenido de casos ni selección de 18 del Archivo por esta revisión.

## Archivo · cierre como recorrido inverso · 8 de diciembre de 2026

Cerrar invierte la apertura: Filtrar y la cruz se retiran primero, las figuras visibles bajan con el orden inverso de filas/columnas, el stack vuelve desde arriba y la navegación se recupera al final. Mantener las duraciones de entrada y sus curvas invertidas. Una distancia común por columna conserva las separaciones; no trasladar el wall completo ni recuperar una máscara horizontal.

Congelar el archivo en su posición de lectura, incluyendo desfase de columnas, antes de desmontar su motor. El fondo de esa copia es transparente y el home se prepara detrás, con copia de escena y navegación independientes. Copias inert/aria-hidden sin IDs; excluir copias previas al capturar. Liberar únicamente translate/opacity necesarios de los estilos congelados. El estado compartido de transición bloquea interacción/autoavance hasta intercambiar la copia por el home idéntico y devolver foco al escenario.

Escape durante la llegada invierte los efectos vivos desde el fotograma actual. Atrás utiliza la misma reversión sin cancelar primero la entrada. Cierre repetido espera la operación existente; resize/cambio de preferencia completan el recorrido y retiran efectos, copias y listeners. Movimiento reducido vuelve directamente y restaura la posición guardada del historial. Conservar selección de 18, filtros, visor y resto de vistas.

Verificado en Chrome a 1440×900 y 390×844, doce muestras de salida sin cortes ni solapes, controles anteriores al movimiento y navegación posterior. Comparación de copia/live home en modo foco: diferencia geométrica 0px. También visor/Escape, reentrada, cierre durante apertura, Atrás a 650/1120ms, Adelante, resize a 768×1024, filtro vacío, ruta directa y movimiento reducido a 320×568 con posición guardada. Sin errores JavaScript ni recursos faltantes. Safari y dispositivos físicos pendientes.

## Archivo · entrada por piezas sin máscara común · 8 de diciembre de 2026

La máscara horizontal y el movimiento del wall completo quedan retirados: cortaban los pósters de columnas con bases negativas. Durante sliding, la página es transparente sobre la copia saliente; solo entran las figuras cuyo rectángulo final intersecta el viewport. Cada figura se traslada desde debajo de la pantalla, con distancia inicial común por columna y retrasos crecientes por fila (26ms) y columna (32ms), a partir de 180ms durante 980ms. La distancia común conserva las separaciones y evita superposiciones.

Ocultar temporalmente las piezas del buffer; no animarlas ni traer la banda anterior al viewport. El único recorte de la entrada es el borde de la pantalla. Usar translate en las figuras sin alterar transform de columnas, bases, scrollTop ni proporciones. Restaurar el fondo blanco y retirar clases/efectos al terminar o cancelar; la entrega al loop conserva exactamente la posición. El mensaje sin resultados sigue el mismo recorrido individual.

Conservar proyectos primero, fundido de navegación y controles posteriores, selección de 18, filtros, autoavance y carrusel. Entrada directa y movimiento reducido conservan lectura estática. Verificado en Chrome a 1440×900 y 390×844: diez muestras, bordes completos al ingresar, sin clip ni traslación del bloque, sin solapes y entrega con diferencia menor a 0,5px. También cancelación, resize a 768×1024, filtro vacío/recuperación, visor de 18 y movimiento reducido a 320×568. Sin errores JavaScript ni recursos faltantes. Safari y dispositivos físicos pendientes.

## Archivo · selección de 18 piezas · 8 de diciembre de 2026

Publicar únicamente estas referencias, conservando sus números y orden relativo: 1, 2, 3, 4, 5, 6, 11, 38, 40, 41, 44, 45, 46, 50, 52, 56, 58 y 66. archiveSelection es la selección pública explícita; grilla, conteos, búsquedas y carrusel parten del mismo subconjunto. No incorporar automáticamente otras piezas del inventario ni renumerar las restantes.

Las 18 piezas son pósters. Mostrar solo categorías presentes: Todos, Cine (7), Música (1), Literatura (1) y Gráfica (9); retirar Fotografía y el tipo Pósters redundante. Normalizar cualquier categoría que ya no esté disponible a Todos. Conservar el inventario y los originales porque Sobre mí utiliza algunas piezas excluidas de Archivo, como Talking Heads. La retirada de Archivo no elimina esos contenidos de otras vistas.

Verificado en Chrome a 1440, 390 y 320px: 18 IDs/números únicos exactos, categorías, búsquedas de números excluidos sin resultados, carrusel limitado a la selección, vuelta #066→#001, movimiento reducido y dependencia de Sobre mí. Sin errores JavaScript, imágenes faltantes ni overflow horizontal. Mantener apertura, autoavance, márgenes y controles actuales.

## Archivo · proyectos primero y llegada escalonada · 7 de diciembre de 2026

La nueva indicación reemplaza el movimiento idéntico y simultáneo anterior. Separar la copia saliente en contenido y navegación: los proyectos arrancan hacia arriba en t0 durante 1080ms; la navegación se desvanece desde 140ms durante 400ms, con retirada de 12px. La grilla comienza 180ms después durante 1020ms; su recorte y desplazamiento base comparten reloj/easing. Las columnas suman una entrada de 56px, desfase de 32ms y duración de 820ms, usando translate para conservar el transform del motor.

Al terminar toda la llegada, revelar Cerrar y Filtrar con opacidad y 8px de desplazamiento durante 240ms, separados por 70ms. Nunca habilitar la interacción antes de finalizar los controles. Usar fill:both para que los elementos retrasados no salten desde su estado final al comenzar. Mantener la copia de fondo hasta que el archivo la cubra, sin una pausa blanca.

Las copias de transición solo incluyen elementos con rectángulos pintados y sin ancestros hidden. Esto evita recuperar un Cerrar perteneciente a una página oculta. Conservar copias inert/aria-hidden sin IDs, restauración de scroll tras agrupar, cancelación, resize, acceso directo y movimiento reducido. Autoavance, filtros, visor, proyectos y sus assets conservan su comportamiento.

Verificado en Chrome: ocho muestras de entrada y dos de controles en 1440×900 y 390×844, proyectos adelantados, navegación desvaneciéndose, columnas sin saltos, controles posteriores y ausencia de cierres ocultos. Escape en el arranque, resize a 768×1024, acceso desde Contacto, lectura reducida a 320×568 y regresión de apertura/cierre de Sobre mí. Sin errores JavaScript, recursos faltantes ni overflow horizontal. Safari y dispositivos físicos pendientes.

## Archivo · entrada continua, avance y visor simple · 7 de diciembre de 2026

La entrada deja de separar salida del stack y llegada del archivo. Preparar la grilla y sus imágenes visibles detrás de una copia inert/aria-hidden de la vista saliente, sin IDs ni inicializadores. La copia sube un viewport y la grilla entra desde abajo durante 920ms, con el mismo startTime y easing; el recorte de la página sigue exactamente su borde común. No intercalar blanco ni un segundo fundido de contenido. Controles aparecen al completar el movimiento. Cancelación retira copia/efectos/listeners; resize o cambio de preferencia terminan la entrega. Entrada directa y movimiento reducido omiten el desplazamiento. Esta dirección reemplaza la apertura anterior por fases.

Filtrar se alinea con el margen derecho siguiendo la cruz izquierda, sobresaliendo del borde de la grilla sin salirse del viewport/safe area. Solo el trigger y el panel interceptan puntero: el espacio transparente del contenedor debe dejar pasar clics a los trabajos.

Archivo avanza a 18px/s tras 2,5 s sin interacción. Rueda, touch/puntero y teclado reinician la espera; foco visible en una pieza, filtros abiertos, visor, transición y pestaña oculta pausan el avance. Movimiento reducido mantiene lectura estática/finita. Diferenciar scroll propio del manual y limpiar RAF/timers al salir. El loop de proyectos conserva su propia lógica.

La ampliación de Archivo es un carrusel de una sola imagen original, dos flechas laterales y teclado izquierda/derecha. Recorrer circularmente la selección filtrada sin duplicados, incluidas las fotos. Mantener imagen y título anteriores hasta decodificar destino; clic rápido más reciente gana. Con una pieza no mostrar flechas. Error/reintento identifica el destino fallido y cerrar cancela cargas. Devolver foco a la pieza actual visible o al origen/Filtrar sin mover el scroll. Hover desplaza únicamente el icono dentro de un objetivo fijo de 44px. Los visores de proyectos y Sobre mí conservan su comportamiento.

Verificado en Chrome: ocho muestras del borde de transferencia en 1440×900 y 390×844, avance/pausas, filtros en el margen, visor por flechas/teclado, clics rápidos, una pieza, apertura desde Contacto, Escape durante preparación y desplazamiento, resize e historial. También error 503 controlado/reintento, cierre con carga pendiente, movimiento reducido a 320×568 y safe areas laterales emuladas en 844×390. Sin errores JavaScript ni recursos faltantes en el recorrido normal; originales y 73 referencias intactos. Safari y dispositivos físicos pendientes.

## Archivo directo · fotos y pósters mezclados · 7 de diciembre de 2026

Archivo es un botón directo: retirar el desplegable Pósters/Fotografía y el candado. El destino conserva la entrada por empuje del stack, pero presenta una sola grilla con los 67 pósters y las seis fotos existentes de Zapallar intercaladas. Esta solicitud reemplaza la restricción anterior de Fotografía bloqueada y la separación por vistas. No incorporar las tapas de libros del catálogo histórico.

Conservar #001–#067 de los afiches; las fotos tienen referencias permanentes #068–#073, títulos Zapallar — Fotografía 01–06 y categoría photography. Mantener originales, proporciones y orden relativo de cada serie. Los filtros incluyen Todos, Pósters, Fotografía y los temas existentes, con búsqueda por título/número y conteo de piezas. Conservar ampliación con referencia, márgenes, cierre, teclado y movimiento reducido.

El título público es Archivo. Las rutas view=archive/posters/photos abren el mismo archivo mixto; posters permanece como nombre interno compatible del renderer y del CSS. No recuperar una segunda vista fotográfica ni su bloqueo anterior. Verificado en Chrome: acceso con un clic desde escritorio/móvil, 73 referencias únicas, foto visible en el primer encuadre, filtros por tipo/tema, búsqueda, ampliación de foto, scroll, cierre conservando proyecto y tres aliases de ruta. Sin errores JavaScript, imágenes faltantes ni overflow horizontal a 320, 390 y 1440px; movimiento reducido conserva todas las piezas. Safari y dispositivos físicos pendientes.

## Pósters · filtros y referencias para curar · 7 de diciembre de 2026

Santiago vuelve a habilitar filtros para seleccionar qué afiches conservar. Esta solicitud reemplaza la restricción anterior de Archivo sin búsqueda/filtros; mantener retirados densidad, navegación global y demás herramientas. Panel Filtrar compacto y desplegable, monocromático: Todos, Cine, Música, Literatura y Gráfica, búsqueda por título o número y Restablecer. El estado se conserva al cerrar/reabrir en la misma visita. Escape cierra primero el panel si tiene el foco, luego Archivo; el visor conserva su propio cierre.

Los 67 afiches tienen posterNumber explícito y permanente (1–67) y posterCategory en archiveItems. Mostrar #001 + título bajo cada imagen, en su nombre accesible y al ampliar. El número pertenece al ID: nunca recalcular desde posición, filtro, columna o cantidad restante. Al retirar piezas en futuras selecciones, conservar números e IDs de las demás y sus originales. Los temas dudosos quedan en Gráfica sin inventar atribuciones. No mezclar libros/fotografías del catálogo histórico con los pósters.

Mantener scroll de alto completo, cruz en el margen y cuatro/dos columnas. Filtros y búsqueda se combinan; un número exacto encuentra su referencia, con o sin #/ceros iniciales. Liberar imágenes antes de reconstruir, usar el número real de columnas para sizes y devolver foco a Filtrar si la imagen de origen se retiró durante el visor. Conservar lectura finita con movimiento reducido.

Verificado en Chrome de 320 a 1920px: 67 referencias únicas, cinco filtros, búsqueda por número/título sin depender de tildes, combinación y estado vacío, restablecer, cierre/reapertura, teclado y Escape, búsqueda rápida con visor, scroll, títulos sin solapes y movimiento reducido. Sin errores JavaScript, recursos faltantes ni overflow horizontal. Safari y dispositivos físicos pendientes.

## Archivo a toda altura y foco único · 7 de diciembre de 2026

La última indicación elimina los dobles recuadros de foco en toda la interfaz. Usar un solo trazo interior de 2px con currentColor en botones, menús, formularios y visor; mantener una señal visible al navegar con teclado. El foco del escenario se comunica reforzando el anillo existente del progreso, sin otro círculo ni marco alrededor del viewport.

Pósters recorre de arriba a abajo todo el viewport, sin reservar una franja superior. Ampliar los márgenes laterales: 60–96px en escritorio y 44px en móvil, sumando la reserva necesaria de safe area lateral para contener un objetivo táctil de 44px. El único cierre visible es una cruz fija en el margen izquierdo, sin caja permanente ni texto visible; conservar su nombre accesible Cerrar. Al entrar, enfocar la sección para anunciar su nombre y permitir que Tab llegue al cierre, sin recuadro automático sobre la cruz.

Conservar fondo blanco, cuatro columnas en escritorio/dos en móvil, scroll continuo amortiguado, ampliación y regreso directo al proyecto seleccionado. Verificado en Chrome de 320 a 1920px, también con safe areas laterales emuladas de 47px en vertical y horizontal; cierre fuera de los afiches, altura completa, foco de teclado en inicio/Contacto/Sobre mí/proyectos/visor, scroll y movimiento reducido. Build correcto, sin errores JavaScript, recursos faltantes ni overflow horizontal en las vistas probadas. Safari y dispositivos físicos pendientes.

## Archivo de afiches · lienzo blanco sin herramientas · 6 de diciembre de 2026

Archivo → Pósters V.1 ocupa el mismo lienzo blanco del inicio, a todo el ancho disponible con márgenes del shell. El stack sube y luego se desvanece la interfaz antes de revelar los afiches. Sin corredor ni cargador intermedio. Preparar las imágenes visibles antes de revelar y limpiar efectos al interrumpir.

La vista conserva únicamente Cerrar: no mostrar búsqueda, selector de columnas, contador, firma, navegación global ni controles del stack. Grilla de cuatro columnas en escritorio y dos en móvil, con proporciones de imagen y scroll continuo amortiguado existentes. Las imágenes siguen ampliables. Cerrar vuelve directamente al proyecto seleccionado sin repetir la entrada del home. Escape e historial conservan limpieza y navegación; ruta directa y movimiento reducido omiten el empuje. Pósters usa fondo blanco también en rutas alternativas.

Verificado en Chrome entre 320 y 1920px: fondo y ancho, ausencia de herramientas, scroll continuo, ampliación, cierre con selección conservada, rutas, historial y movimiento reducido. Sin errores JavaScript, imágenes faltantes ni desbordes horizontales en las vistas probadas. Safari y dispositivos físicos pendientes.

## Interfaz monocromática · 6 de diciembre de 2026

La interfaz usa únicamente blanco, negro y grises. Esta decisión sustituye los acentos históricos de navegación y secciones: botones, desplegables, firma y logo de interfaz, etiquetas, estados activos, foco, errores de formulario y cargas son neutros. Mantener contraste claro/oscuro y señales de movimiento existentes; no depender del color para identificar una sección. El favicon sigue siendo transparente y monocromático según el tema del navegador.

Los colores de los trabajos son contenido: conservar fotografías, artes, portadas, paletas, fondos y marcas de cada presentación. No aplicar un filtro global ni modificar el catálogo de proyectos. Las cargas de Contacto/Pósters y sus retornos usan negro; Sobre mí conserva el fundido al retrato sobre gris, sin solapa ni corredor. El logo de interfaz corre en blanco sobre negro, sin adoptar el acento del destino.

Verificado en Chrome en 1440×900 y 390×844: inicio, Sobre mí, Contacto, Pósters y seis proyectos, menús, estado activo móvil, foco de teclado, hover del logo y navegación entre vistas. 43 estados revisados; sin colores cromáticos en controles, sin desbordes horizontales, errores JavaScript ni recursos faltantes. Las paletas y fotografías mantienen el color original. Safari y dispositivos físicos siguen pendientes.

## Sobre mí · apertura integrada sin solapa · 4 de diciembre de 2026

La apertura verde que subía queda sustituida por un fundido breve desde la vista saliente al retrato y la presentación sobre gris #EDEDED. El verde se reserva para detalles. No usar corredor, solapa ni un tiempo mínimo artificial en esta entrada; preparar y decodificar el contenido antes de revelar. Esta decisión sustituye únicamente las reglas históricas sobre la apertura de Sobre mí.

Una copia temporal, inert y aria-hidden, conserva el fotograma saliente durante la preparación y se retira con un desplazamiento lateral de 16px y fundido de 320ms. La presentación entra durante 420ms con 240ms de desfase, cuando la interfaz anterior ya está casi retirada. Conservar clases y atributos visuales de la copia, sin IDs, autofocus ni marcadores que montan el logo; no duplicar raíces contenidas. Congelar estilos del chrome y sus descendientes, sin copiar propiedades de cada tarjeta del loop. Preservar valores de formulario y posición de scroll. Acotar mutaciones de desplegables a la navegación real, nunca a la copia. Cancelación, error y finalización retiran toda la capa temporal.

Mantener la señal de fase leaving que inicia el retrato, el cierre descendente existente y las cinco escenas del recorrido. Contacto, Archivo, proyectos y entrada del home conservan su comportamiento. Movimiento reducido omite el fotograma y la animación.

Verificado en Chrome en 1440×900 y 390×844: apertura desde Proyectos y Contacto, ruta directa, Atrás/Adelante, Escape durante preparación, cierre descendente, limpieza y movimiento reducido; sin errores JavaScript ni recursos faltantes. Comparar también tipografía, geometría del índice y navegación de la copia con el fotograma original, incluyendo menú móvil abierto. Safari y dispositivos físicos pendientes.



## Sobre mí · selección editorial y fotografía compartida · 4 de diciembre de 2026

La experimentación aprobada mantiene cinco escenas y organiza Mi trabajo en tres facetas: Apolo Studios (cofundador y director creativo), Wildfolk (identidad personal) y fotografía de Zapallar. No convertir Sobre mí en otra copia del catálogo completo. Gustos conserva las ocho piezas existentes, agrupadas en Fotografía, Música y Cine y libros, sin atribuir favoritos ni datos biográficos nuevos.

La última foto de Mi trabajo se transforma en la primera de Gustos, conservando proporción y encuadre. Medir su origen con la tira al final y cachear ambos rectángulos; permitir overflow del deck solamente durante ese enlace. Los grupos de Gustos se cubren lateralmente y mantienen el anterior hasta quedar tapado. Usar visibility:inherit en los grupos: visible liberaría descendientes de una escena oculta. Conservar contexto y orden de apilamiento permanentes por escena.

Mantener pausas de lectura independientes, entradas cortas opacas y scroll nativo amortiguado sin sobrepaso. Credenciales reúne solo los dos títulos confirmados. El final usa una foto propia y una salida clara a Proyectos; firma, cierre persistente, progreso circular y descenso de la vista conservan su comportamiento. En lectura natural se muestran todos los grupos en flujo. No alterar Contacto, Archivo ni interiores de proyectos en esta revisión.

Verificado en Chrome: 26 vistas de lectura entre 320×568 y 1440×900; los cuatro portales en ambos sentidos hasta 1920×1080 mediante hit testing de textos cubiertos; continuidad de la foto compartida, reversión rápida, rutas, resize, teclado, cierre repetido, regreso a Contacto y movimiento reducido. Sin errores JavaScript, imágenes faltantes ni overflow horizontal en los puntos probados. Safari y dispositivos físicos siguen pendientes.

## Sobre mí · coreografía continua · 3 de diciembre de 2026

Mantener las cinco escenas, el retrato con biografía al inicio y las superficies neutras; el verde queda en la solapa de apertura y pequeños detalles. Preparar la presentación durante la retirada de la hoja. Coordinar títulos, imágenes y credenciales con el mismo reloj de los portales: completar su entrada antes de la lectura, sin abrir superficies vacías. Reducir los giros y conservar el contenido ya leído al retroceder hasta que la máscara lo oculte físicamente.

Cada escena debe conservar su propio contexto de apilamiento y un orden explícito. Retirar `clip-path` al terminar un portal no puede liberar el `z-index` de sus títulos o credenciales por encima de la escena siguiente. Verificar la oclusión real bajo la máscara, también al retroceder; comprobar solamente `visibility` y `opacity` no detecta esta fuga de capas.

La tira de trabajos tiene una pausa en ambos extremos y avance proporcional a su ancho. El progreso circular muestra el capítulo actual; el contador de trabajos acompaña la pieza central. Usar una sola marca completa y discreta en credenciales, sin un patrón repetido de logos. Cachear medidas de tarjetas al redimensionar, sin lecturas de layout por tarjeta en cada frame. Scroll nativo amortiguado, sin interceptar la rueda ni añadir rebotes.

Conservar cierre descendente, rutas y capítulo al cambiar de tamaño. Lectura natural en ventanas bajas y movimiento reducido; reservar una base opaca bajo el indicador para separar los textos que pasan detrás. No ampliar esta revisión a Contacto, Archivo o los proyectos ni inventar datos personales.


## Sobre mí · presentación directa y color contenido · 30 de noviembre de 2026

La apertura conserva la solapa verde; después aparece directamente el retrato y la biografía sobre gris claro. Se retira la bienvenida separada con logo grande. El recorrido tiene cinco escenas: presentación, trabajos, gustos, credenciales y fotografía final. Negro y gris en las superficies; verde únicamente en detalles pequeños, sin recolorear los trabajos. Las rutas opening y testament abren la misma presentación.

Mostrar «Seguí scrolleando» en el inicio, separado del progreso circular. En móvil el retrato precede al texto; usar lectura natural en ventanas bajas para no recortar la presentación. Conservar ritmo medido, progreso de 0 a 100, controles compactos y cierre descendente.

## Sobre mí · ritmo y progreso circular · 30 de noviembre de 2026

Conservar las seis escenas y su contenido, con verde, negro y gris. Separar la entrada de cada escena, el movimiento y el tiempo de lectura. El recorrido horizontal empieza después de abrirse el portal y dispone de una distancia de scroll proporcional al ancho de los seis trabajos. La escena anterior permanece visible hasta quedar cubierta; reducir giros, escalas y desfases, sin rebote ni interceptar la rueda.

El indicador circular reutiliza la geometría del stack y muestra el avance del recorrido de 0 a 100, también al retroceder, en lectura vertical y con movimiento reducido. Reservar espacio debajo del contenido para que no lo tape. Firma, cierre y progreso acompañan el descenso de la vista; un segundo cierre no interrumpe la salida. Mantener el capítulo al cambiar de tamaño. Esta revisión no rediseña Contacto, Archivo ni los proyectos.

## DESIGN AUDIT · 29 de noviembre de 2026

Consultar `DESIGN-AUDIT.md` antes de la siguiente revisión visual. Contiene el inventario vigente y el procedimiento pantalla por pantalla. Las notas de este archivo están ordenadas de más reciente a más antigua: una indicación posterior reemplaza a una anterior incompatible. No recuperar automáticamente decisiones históricas.

En esta pasada: Pósters restaura búsqueda/densidad antes de renderizar; Contacto enfoca el encabezado y reinicia scroll al cambiar de paso, sin cierre genérico duplicado en móvil; las fichas de Apolo/Orfeo/El Armado usan «Proyecto» donde muestran rol/fecha/lugar; los metadatos móviles reservan espacio para nombres de navegación expandidos; la ruta heredada de Wildfolk conserva el destino. No rediseñar entregables ni inventar enlaces, técnicas o contenido biográfico. Contacto sigue sin destino de envío y Tienda/Redes sin URLs finales. No simular disponibilidad.

## Sobre mí · contenido real, scroll medido y cierre descendente · 28 de noviembre de 2026

La nueva solicitud reemplaza los espacios abstractos y el retrato pendiente de la prueba anterior. Usar el retrato real de Desktop/REF/Retrato.png, convertido sin pérdida a assets/images/about/santiago-barbieri.webp (400 × 576); no ampliar su fuente. Presentación breve basada en datos confirmados, seis proyectos del catálogo, ocho piezas personales entre afiches, tapas y fotografía propia. Gustos reúne música, cine, diseño y fotografía sin atribuir favoritos específicos. Credenciales: Desarrollo web/Coderhouse e Inglés C1/CAE/Cambridge English, sin fechas ni documentos inventados.

Conservar las seis escenas, los portales del logo y la paleta verde/negro/gris de Sobre mí. Ampliar el recorrido a doce alturas, amortiguación de 200ms sin sobrepaso y menores giros, escalas y desfases de imágenes. En ventanas de menos de 600px de alto y con movimiento reducido, lectura vertical natural. Firma compacta y CERRAR siempre visibles.

Al cerrar, bajar la vista existente durante 780ms para revelar el loop: no subir otra hoja ni intercalar un loader. Firma y botón acompañan la salida; no cambiar su posición por el contenedor transformado. Historial, cancelación y movimiento reducido deben limpiar el estado y conservar la navegación. No alterar Contacto, los interiores de proyectos ni la lógica del loop.

Verificado en Chrome: 320×568, 390×844, 768×1024, 1440×900 y 1920×1080, seis puntos del recorrido, cierre descendente desde escenas avanzadas, historial, acceso por teclado y movimiento reducido. Sin overflow horizontal, errores de consola ni recursos faltantes.

## Firma compacta y cierre persistente en Sobre mí · 28 de noviembre de 2026

Esta indicación reemplaza el cierre al final del recorrido. La firma de Sobre mí usa las variables compartidas de las cajas (--ui-box-width, --ui-box-height y --ui-box-font), con marca de 17px. El botón CERRAR queda a su lado en una barra fija, visible y operable desde cualquier escena, fuera de los clips y de los contenedores inert. No duplicarlo al final ni recuperar el nav. Conservar el recorrido y la solapa verde.

## Sobre mí · prueba mínima del modelo y entrada por solapa verde · 28 de noviembre de 2026

Esta indicación sustituye la adaptación anterior de Sobre mí con cinco acentos, contenido editorial y controles de capítulos. Conservar la sucesión, intervalos, geometría y amortiguación de «Landing — scroll driven.html» como estudio de movimiento: bienvenida con logo, presentación, tira horizontal, collage, filas y cierre. Usar únicamente verde #03B047, negro y gris claro #EDEDED en los campos del recorrido. Reemplazar solo algunas piezas por imágenes existentes de trabajo/archivo personal; mantener los demás espacios abstractos del modelo, sin inventar biografía, preferencias, credenciales ni retrato. El contenido final se decidirá después.

Entrar mediante una hoja verde con solapa que se desplaza desde abajo, sin corredor. La vista anterior permanece hasta que la hoja la cubre; preparar y decodificar la nueva vista debajo. La firma fija es una sola tira negra con el logo y SANTIAGO BARBIERI en blanco. Ocultar navegación global, índice de proyectos, contador, controles móviles y pie. El único botón visible en el recorrido es CERRAR al final; Escape también permite volver. La salida usa la misma hoja verde y limpia los listeners, clips y estado de Sobre mí. Conservar las rutas de capítulos anteriores. No cambiar proyectos, Contacto ni el loop principal.

Scroll nativo ligado al modelo en escritorio y móvil; movimiento reducido usa lectura vertical sin portales. El logo de bienvenida comienza su entrada después de retirarse la hoja. No agregar nuevas secciones ni textos públicos todavía.

Verificado en Chrome entre 320 y 1920px: portales, desplazamiento horizontal, entrada y salida de la solapa, historial, cierre por teclado, cancelación, movimiento reducido y regreso a Contacto. Sin errores de consola ni recursos faltantes.

## Sobre mí · sucesión original y cinco colores de navegación · 28 de noviembre de 2026

Esta indicación sustituye la versión anterior de cuatro escenas y los tres acentos usados allí. Reproducir la sucesión de «Landing — scroll driven.html»: bienvenida con logo, presentación, trabajos horizontales, collage de gustos, credenciales y puente a proyectos. Conservar sus intervalos de portales [.03,.14], [.30,.38], [.52,.60], [.74,.81], [.90,.97], y tramos de contenido [.08,.28], [.33,.52], [.55,.74], [.77,.89]. Track de diez alturas; respuesta equivalente a la amortiguación del modelo (.1 por frame a 60Hz), sin sobrepasos ni interceptar rueda. Usar la escala final del portal del archivo, no ampliaciones desmedidas que vuelvan abrupto el cierre del color.

Paleta exacta de navegación: verde #03B047, azul #01A2F2, rojo #EF3333, amarillo #F9A507 y naranja #FF6B2C, más blanco/gris y negro. Logo de bienvenida y portales; solo una marca ambiental en trabajos, sin repetirla en todas las escenas ni usarla como retrato. Presentación se revela por bloques y retrato; trabajos tiene escala por distancia y skew leve; collage entradas escalonadas y desplazamientos contenidos sin cubrir etiquetas; credenciales entra lateralmente. El puente final permite volver al inicio o abrir trabajos reales. Las rutas antiguas siguen funcionando; entrada por defecto usa opening y el cierre usa ending. Móvil/ventanas bajas/movimiento reducido conservan las mismas seis escenas en lectura vertical. No alterar proyectos ni el loop principal.

## Sobre mí · continuidad, portales y color · 28 de noviembre de 2026

El usuario pide mayor cercanía al modelo «Landing — scroll driven.html»: menos sensación de pantallas aisladas, más presencia del logo y nueva paleta. Las transiciones de escritorio usan aperturas SVG con el trazado exacto del logo, expansión y giro ligados al scroll; conservar la escena saliente hasta quedar cubierta. El mismo símbolo aparece en las composiciones y en el retrato pendiente, sin inventar una foto personal. Trabajo usa #D3532E, Gustos combina #EDEDED y #01A2F2, Credenciales usa #03B047, con texto negro. No recuperar difference.

El recorrido ocupa nueve alturas de viewport, con una respuesta amortiguada de 85ms sin sobrepaso, sin interceptar rueda ni avance automático. El motor solicita frames solo hasta asentarse. La tira horizontal tiene un tramo propio antes de la transición siguiente. Índice lateral discreto, sin cajas por capítulo. En móvil, ventanas bajas y movimiento reducido permanece la lectura vertical natural; conservar navegación, rutas y preparación de imágenes. Portales y colores afectan únicamente Sobre mí. Validado en escritorio/tablet de 768 a 1920px, móvil de 320/390px, ventanas bajas, puntos medios de transición, cambios de tamaño y desplegables, sin errores de consola ni recursos faltantes.

## Sobre mí · recorrido por scroll · 28 de noviembre de 2026

La referencia «Landing — scroll driven.html» orienta la navegación, no reemplaza la identidad del portfolio. `assets/scripts/about-journey.js` y `css/about-journey.css` organizan cuatro capítulos: Quién soy, Mi trabajo, Gustos y Credenciales. Esta solicitud vuelve a habilitar Gustos en Sobre mí. Conservar Albert Sans, rótulos verdes, blanco, gris y negro, navegación de tiras y cursor actuales.

En escritorio el scroll nativo conduce escenas superpuestas, una tira horizontal de trabajos y un collage con desfases suaves. No interceptar la rueda ni avanzar automáticamente. La escena anterior permanece pintada hasta quedar cubierta. En móvil, ventanas bajas y movimiento reducido, usar lectura vertical natural. Los botones permiten saltar a cada capítulo; la ruta conserva testament/work/interests/credentials mediante replace, sin crear historial por cada gesto. Abrir desplegables no debe mover el recorrido.

Preparar y decodificar las imágenes antes de retirar el loader existente. Desmontar listeners, frames y estado al salir. Las fotos de trabajo son de Apolo, Wildfolk, OLAS y El Armado; Gustos muestra afiches personales, una tapa rediseñada y fotografía propia, identificados como tales. El retrato personal sigue pendiente: no sustituirlo por una persona fotografiada en una campaña ni extraerlo de capturas. Biografía breve basada en hechos confirmados; no inventar hitos, edad o preferencias específicas. Conservar Desarrollo web/Coderhouse e Inglés C1/Cambridge English CAE.

Verificado entre 320 y 1920px, con scroll, capítulos, teclado, carga, apertura de proyecto, cierre, cambio a Contacto, resize y movimiento reducido, sin errores de consola ni recursos faltantes.

## Sistema de referencia extendido y Pósters V.1 · 27 de noviembre de 2026

La nueva indicación extiende la composición de referencia a Apolo Studios, Orfeo y El Armado. Los seis casos activos usan `catalogue[].presentation`: portada completa, paleta y aplicación, fondo antes de la grilla, grilla derecha de celdas cuadradas y ficha final breve. Mantener identidad y entregables propios; no inventar resultados ni atribuciones tipográficas. Apolo conserva Everywhere, Circles, Sahara y Menorca, las firmas y el video de Menorca sin controles, en loop y silencio al quedar visible. Orfeo separa Viamonte, Talcahuano y Lavalle de sellos y estampillas, sin recuperar créditos personales retirados. El Armado conserva la ilustración, su variante monocroma, la firma hueso sobre vino y la pieza para historias. Las marcas claras pueden usar su campo de color real para conservar contraste. Los controles sobre acentos oscuros usan tinta clara.

Se recuperaron derivados de mayor tamaño de las fotografías aprobadas de Apolo desde la versión anterior, sin modificar originales. Previews y ampliaciones quedan en `assets/images/reference-cases/`. Las imágenes de prendas mantienen encaje completo y proporción nativa; no ampliar archivos por encima de su fuente.

Pósters V.1 queda habilitado desde Archivo. Fotografía permanece bloqueada. La ruta `?view=posters` presenta los 67 afiches personales existentes, búsqueda y selector de cuatro o seis columnas; móvil usa dos. `assets/scripts/poster-wall.js` y `css/poster-wall.css` implementan una grilla escalonada con scroll nativo, desfase amortiguado por columna y tres bandas acotadas que se reciclan al recorrer el loop. No agregar GSAP ni deformar los artes. Inspiración conceptual: ElasticGridScroll Variation 02 de Codrops; implementación propia en vanilla JavaScript. Movimiento reducido muestra una grilla finita sin desfase ni reciclado. Ampliación individual del original, sin descarga. Cargar miniaturas responsivas de 400/800px; reservar los originales para la ampliación. Desmontar observadores, listeners y animaciones al salir, sin alterar el loop de proyectos ni su control de foco.

Esta sección reemplaza las restricciones anteriores que limitaban el rediseño a tres casos y mantenían Pósters sin implementar.

## Composiciones de OLAS, Club de Economía y Wildfolk · 27 de noviembre de 2026

Esta dirección reemplaza las distribuciones anteriores únicamente en estos tres casos. Usar `catalogue[].presentation`, `renderReferenceProject` y `css/wildfolk-case.css`: portada de 100svh; paleta vertical a la izquierda y aplicación a la derecha; fondo de la exposición que cubre primero la paleta; después entra la grilla derecha de dos columnas con celdas cuadradas de igual alto y piezas seleccionadas de doble ancho. Al terminar la grilla aparece, si existe, la imagen completa siguiente y luego la ficha final de tipografía, marca y descripción. Club conserva el recorrido breve de su referencia, sin inventarle una grilla. El scroll es finito, sin carrusel interno ni descargas; ampliar cada original por separado.

OLAS y Club usan Albert Sans. Wildfolk usa Grenze Gotisch Bold en el título e Inter Medium en subtítulo y texto. Las fuentes WOFF2 se alojan localmente con sus licencias OFL; conservar las variantes y colores originales de las marcas. Descripciones breves, basadas en la información confirmada, sin texto de relleno ni resultados inventados. Los placeholders Título/Subtítulo de Figma se sustituyen por muestras reales del proyecto. Conservar el aviso de exploración asistida por IA en Wildfolk.

Cerrar, navegación y metadatos ocupan tres zonas independientes arriba. Anterior/Siguiente muestran el nombre y color del destino al hacer hover o foco de teclado, creciendo hacia el costado correspondiente sin invadir los otros controles. Los comandos entran después de terminar la expansión de la portada; las piezas tienen entradas laterales suaves y escalonadas, sin desaparecer al bajar. Las etiquetas se superponen sobre las imágenes, dentro de sus límites, y admiten texto completo. Respetar movimiento reducido y limpiar observadores/capas al cambiar de vista.

Los mockups encontrados en Descargas se publican como previews y ampliaciones WebP en `assets/images/reference-cases/`; no modificar ni borrar sus originales. La referencia nueva de Wildfolk incluye expresamente el posavasos y la lata aplastada: incluir esos dos sin recuperar el resto de la exploración anterior. El progreso circular del inicio sigue la posición continua real de la pila; conservar el control por gesto del foco.

Archivo permanece con candado. ElasticGridScroll Variation 02 solo se evalúa como propuesta futura para afiches; no agregar esa dependencia ni implementar esa vista todavía. Apolo, Orfeo y El Armado conservan sus interiores actuales.

## Foco sostenido, etiquetas completas y grilla de Wildfolk · 27 de noviembre de 2026

El foco admite scroll rápido sostenido: después de detenerse completamente y de 700ms desde el paso anterior, un input de magnitud significativa puede iniciar otro paso. No encolar pasos ni repetir por colas de inercia decrecientes. Mantener gestos finos, dirección inversa y una parada de 90ms entre tarjetas; silencio de 160ms también inicia un gesto nuevo. Fuera de foco no cambia.

Las cajas de interfaz comparten una medida mínima, tipografía y padding. Si el texto es largo, crecen a su ancho natural; solo al alcanzar el ancho disponible envuelven el texto, sin ellipsis ni recortes. En la grilla, el mínimo se limita al ancho de celda. Las etiquetas de imágenes se ubican debajo, a la derecha. Conservar legibilidad y filas táctiles de ancho completo en móvil.

Wildfolk retira el navegador de secciones y Recorrer. Recorrer proyecto también se retira de los otros casos. Las fotografías conservan sus escenas completas, con espacio real para su pie. Etiquetas, firma, isotipo y seis personajes forman una grilla de cuatro columnas con celdas cuadradas y artes completos; móvil usa dos. Conservar la nota de exploración asistida por IA. El cierre superpone dos portadas grandes, anterior y siguiente, sobre la paleta: una pantalla completa, dos columnas en escritorio y dos filas en móvil, con navegación funcional. Sin marca repetida gigante ni miniaturas. Movimiento reducido elimina el sticky y los desplazamientos.


## Foco sin gestos perdidos y cajas compartidas · 27 de noviembre de 2026

El gesto de rueda se consume únicamente si inicia un paso en foco. Si la tarjeta aún se acomoda, aceptar los eventos deliberados siguientes del mismo gesto al completar el asentamiento; no crear una cola ni avanzar sin recibir input nuevo. Acumular deltas pequeños para admitir trackpads precisos. Una ráfaga con inercia avanza solo una tarjeta; ignorar ruido fraccional residual, reconocer un cambio claro de dirección y permitir un gesto nuevo tras 160ms de silencio significativo. Asentamiento de 90ms, manteniendo parada completa entre tarjetas. El modo libre no cambia.

Santiago aclaró que la medida común corresponde a las cajas de texto de toda la interfaz, no solamente a las etiquetas de Wildfolk. css/interface-boxes.css define ancho, alto, tipografía y padding compartidos para navegación, índice, pestañas, acciones y labels. Las filas del índice móvil conservan ancho completo y 44px táctiles; el resto se contiene dentro del viewport. Cerrar forma una sola caja con logo, texto y cruz; los títulos largos usan rótulos concisos o ellipsis con nombre completo accesible. No reducir los campos de formulario ni los párrafos a esa medida. Los controles compuestos y sus iconos conservan su función.

Las fotografías de Wildfolk llenan sus escenas de borde a borde, sin márgenes vacíos: object-fit cover, sin deformación, y ampliación del original completo. Los dos detalles se presentan en escenas completas sucesivas. Vectores y etiquetas planas conservan encaje completo para no cortar marcas ni información. Se mantiene el recorrido por ocho secciones y sus entradas/superposiciones. Los demás interiores no se rediseñan.


## Wildfolk: encuadres y navegación por secciones · 27 de noviembre de 2026

La portada exacta del inicio se convierte en una apertura de 100svh con object-fit cover. Identidad visual, Packaging y 2026 aparecen dentro de ese primer encuadre, con tres etiquetas de igual ancho y sin desbordar. La expansión por foto llega al alto del viewport solo en Wildfolk; los demás encabezados conservan su geometría. Cerrar comparte una tira negra compacta con la marca, texto y cruz alineados a los extremos, como los controles de las secciones personales.

El recorrido finito prioriza aplicaciones: apertura, familia de latas, aplicación, detalles, etiquetas, personajes, color y cierre. Las imágenes interiores conservan proporción y encaje contain dentro de un presupuesto real de altura; no crecer por tamaño intrínseco ni crear scrolls internos. Etiquetas usa dos columnas con una pieza vertical y dos horizontales en escritorio; móvil apila las piezas. Las seis criaturas mantienen una fila o dos filas de tres. Paleta usa paneles de igual ancho y su texto confirmado; no inventar contenido. El cierre ocupa un encuadre propio con marca y proyectos vecinos.

Un control negro compacto arriba a la derecha muestra sección actual y contador 01/08, con dos flechas para saltar a la anterior/siguiente. Sin barra de progreso ni avance automático. Recorrer lleva a la primera entrega. La rueda sigue siendo libre y suave; los saltos explícitos cancelan la inercia pendiente. Actualizar estado también al llegar al fondo y desmontar controles/observadores al salir. Respetar movimiento reducido, ampliación individual y la transición inversa de portada. No extender este rediseño a otros proyectos todavía.


## Wildfolk: selección actual y recorrido animado · 27 de noviembre de 2026

Mostrar las seis criaturas en una sola fila en escritorio; en móvil, tres columnas y dos filas. Retirar del recorrido público toda la exploración anterior: afiches de logo claro, posavasos y mockup en mano; conservar los archivos originales sin borrarlos. Etiquetas y marca se organizan en dos columnas equilibradas, con una pieza vertical y dos horizontales; sin huecos de altura fija innecesarios.

Los dos mockups completos forman un grupo finito: el primero se mantiene brevemente y el segundo lo cubre al avanzar. Entradas laterales de 28px y verticales de 20px con desfase de hasta 260ms en producto, etiquetas y criaturas; nunca ocultar por completo una pieza ya visible. Respetar movimiento reducido desactivando entradas y superposición sticky; cancelar animaciones al abandonar la ficha. El cierre continúa sobre naranja, con marca, etiquetas compactas, miniaturas de los proyectos vecinos y flechas finas, sin footer gris genérico ni rótulos grandes Anterior/Próximo.

Las aperturas por foto y el scroll por gesto en foco quedan vigentes. La lista de mockups futuros abarca los seis casos activos y orienta a una presentación centrada en entregables reales; no presentar maquetas como producciones realizadas.

## Portada continua y foco por gesto · 27 de noviembre de 2026

Santiago retira la apertura de color y PNG independiente en todos los proyectos. La imagen exacta de la tarjeta enfocada se amplía hasta el ancho de pantalla y se convierte en el encabezado real, sin intercambio por otro asset. Conservar proporción: object-fit cover coincide con la tarjeta durante la expansión y llega al alto natural del encabezado. Preparar y decodificar el encabezado debajo de la misma imagen antes de entregar el control al lector; no introducir un flash de color ni un segundo logo. Los textos y entregables siguen después del encabezado. Wildfolk conserva su recorrido de borde a borde; el mockup anterior de apertura pasa al recorrido.

Cerrar devuelve esa misma portada a la tarjeta enfocada. Si el encabezado quedó fuera de pantalla, recuperarlo con una aparición breve sobre la lectura actual, sin rebobinar el scroll del documento. Mantener la imagen opaca hasta intercambiarla por la tarjeta de idéntico encuadre; medir de nuevo el home y decodificar su cara antes de la entrega. Historial, URL directa, navegación entre proyectos, Escape, resize y movimiento reducido conservan limpieza de capas y foco. Sobre mí, Contacto y sus barridos no cambian.

En modo foco, una ráfaga de rueda mueve como máximo un proyecto: consumir toda su inercia, sin detectar aceleraciones dentro del mismo gesto ni encolar movimientos recibidos durante el viaje. Exigir silencio de 220ms entre gestos y una tarjeta asentada; dejar 180ms de reposo al llegar. Un gesto nuevo permite el siguiente avance. Fuera de foco permanece el scroll continuo existente, con la cámara y el automatismo aprobados. Sincronizar el botón Abrir al seleccionar otro proyecto, sin habilitarlo durante el cambio.

## Wildfolk de borde a borde · 27 de noviembre de 2026

La nueva referencia reemplaza los márgenes laterales y el ancho de lectura solo en Wildfolk: apertura, mockups y bandas visuales ocupan el 100% del viewport, sin franjas superiores, gutters ni loop interno. Conservar proporciones nativas e imágenes completas; usar el mockup nuevo de latas apiladas en la apertura y el de latas mezcladas en un bloque completo. Mantener la línea principal con logotipo negro elegida por Santiago. Las piezas previas siguen identificadas como primera exploración, sin cambiar la portada del home ni los demás proyectos.

Etiquetas rectangulares compactas, unidas con borde negro de 1px: Identidad visual, Packaging y año junto a la marca; nombres breves en las piezas. Paleta continua con los tres colores aportados y una explicación breve sobre negro cálido. Cierre fijo pequeño con el único logo personal arriba a la izquierda; las flechas de cambio de proyecto aparecen únicamente al final del recorrido, con nombres accesibles y hover de desplazamiento. En móvil se apilan las imágenes; personajes mantienen dos columnas. No modificar aperturas, loaders, foco ni transiciones generales.

Los nuevos derivados can-wall y can-pile provienen de FOR ZIP - WILDFOLK 2; previews de 1400px y ampliaciones de 3200px con srcset, sin modificar los originales. Decodificar el hero y el PNG antes de revelar el caso. Mantener zoom individual y navegación finita sin descargas.

## Wildfolk compacto y corredor sin contorno · 27 de noviembre de 2026

Solo Wildfolk amplía el recorrido casi hasta los bordes: dos columnas iguales sin ancho máximo, laterales de 48px para los comandos, gutter de 12px y 24px entre grupos. En móvil conserva una columna con 32px laterales. Mantener imágenes completas, proporciones originales, zoom y un final finito. No rellenar ni recortar archivos para ganar superficie.

Se retiran los títulos y párrafos visibles de presentación y de cada bloque. Conservar títulos semánticos ocultos, nombres breves bajo las piezas, año/disciplina, identificación de marca ficticia y aviso breve de exploración de personajes asistida por IA. Únicamente dos cajas explicativas puntuales: sistema de color sobre azul #01A2F2 del portfolio y exploración previa sobre gris #EDEDED. La paleta no recibe un fondo agregado. Evitar reintroducir una ficha editorial o texto de storytelling entre cada imagen.

Las imágenes eligen preview o ampliación mediante srcset según ancho y densidad de pantalla. Esperar la decodificación de las dos imágenes realmente elegidas por el navegador antes de revelar el caso, sin precargar todos los zooms. Los demás proyectos y sus assets no cambian.

El corredor usa silueta negra sólida sobre el barrido, sin borde blanco, drop-shadow ni cambios en sus trazados originales. Conservar la integración con la vista saliente, posición mitad dentro/mitad fuera, velocidad uniforme, regreso espejado e inicio sin corredor. Esta instrucción reemplaza el contorno y el relleno del color del bloque anteriores.

## Wildfolk visual y barrido integrado · 27 de noviembre de 2026

Santiago pidió rediseñar completamente Wildfolk con predominio de imágenes y confirmó como principal la nueva línea con logo negro de `Escritorio/FOR ZIP - WILDFOLK 2`. Usar mockups sobre hielo, familia de latas, etiquetas planas y extendidas, lettering/isotipo y tres colores aportados: #EFB400, #D66600 y #130F06. La portada y los previews de Wildfolk representan esa línea; la apertura conserva tarjeta→color→PNG, ahora dorado con la marca transparente en negro. Los demás casos no cambian.

El caso deja atrás la ficha fija 58/42: dos columnas de medios del mismo ancho en escritorio y una en móvil, recorrido finito y márgenes libres para los comandos. Texto breve, centrado en decisiones y entregables; 22 imágenes con zoom individual, sin descargas. Seis personajes y cuatro afiches siguen como selección propia; identificar los afiches, posavasos y mockups anteriores como primera exploración gráfica, sin confundirlos con la línea nueva. Conservar la mención de proyecto personal/marca ficticia y la exploración de personajes asistida por IA. No inventar cliente, producción ni resultados.

Los derivados nuevos de `wildfolk-web` mantienen las proporciones y originales intactos: previews hasta 1400px y ampliaciones hasta 2400px. `ice-pair`, `can-diagonal`, `can-trio`, `ice-detail`, `golden-label` e `ipa-wrap` provienen de FOR ZIP; `coaster` y `lettering`, de Escritorio/WILDFOLK. Cargar las dos primeras imágenes antes de revelar el lector; las demás usan carga diferida y la ampliación mayor se solicita al hacer clic.

En las transiciones de Sobre mí/Contacto, la vista saliente permanece visible bajo la capa transparente hasta que el barrido la cubre completamente. Solo entonces se monta la vista nueva bajo el color opaco. El regreso cubre desde la derecha con el corredor espejado; ambos sentidos revelan después el destino mediante una salida horizontal continua. No esconder el carrusel ni sus controles prematuramente durante este tramo, ni permitir que escapen dentro de una sección ya abierta. Historial y cancelación limpian el estado intermedio. El inicio sigue sin corredor y la entrada de tarjetas no se repite al navegar.

## Corredor rápido y entrada única por sesión · 27 de noviembre de 2026

El inicio principal carga las portadas sobre blanco, sin corredor. La entrada lateral de tarjetas y la aparición escalonada de la interfaz se muestran una sola vez por sesión de pestaña, registrada en sessionStorage; navegar entre secciones, cerrar proyectos y recargar no las repite. Una sesión nueva permite verlas de nuevo. Mantener el bloqueo de interacción hasta completar esa primera entrada y respetar movimiento reducido.

Sobre mí y Contacto conservan el barrido de su color con el corredor del mismo color, ahora centrado sobre el borde: mitad dentro y mitad fuera, con contorno blanco fino. El recorrido dura 1000ms más la salida breve. Su trayectoria es temporal, con aceleración y frenado limitados al 10% inicial/final y velocidad constante en el tramo central; la carga real no altera su velocidad. El personaje entra y sale completamente desde fuera del viewport, a 16fps y sin un segundo impulso de salida. Si los recursos tardan más, esperar detrás de la capa opaca después del cruce, sin frenar al personaje en medio. Al cerrar esas secciones, también mediante historial, el color retrocede de derecha a izquierda y el personaje se refleja horizontalmente para volver corriendo. Cancelar elimina las capas y animaciones pendientes. Esta indicación reemplaza los mínimos y la ubicación anteriores del corredor. La apertura de proyectos sigue sin corredor; conservar su secuencia tarjeta→color→PNG y todos los interiores.

## Prueba editorial fija de Wildfolk · 26 de noviembre de 2026

Solo Wildfolk adopta la nueva referencia: ficha de proyecto fija en el 58% izquierdo del escritorio y recorrido finito de imágenes en el 42% derecho. Blanco del portfolio, Albert Sans con descripción de 19–28px, etiquetas pequeñas y marca original en negro abajo. Abrir con el mockup en mano; después latas, afiches, firma/isotipo, personajes, paleta y lata aplastada. Mantener todos los assets existentes, sin duplicar el mockup ni agregar una barra de lectura. El texto confirma proyecto personal y marca ficticia; no inventar cliente, herramientas o resultados. Imágenes completas y zoom individual, sin descargas.

El lector tiene un solo scroll, sin loop ni desplazamiento interno en la ficha. En móvil se apilan información e imágenes; en ventanas de poca altura la ficha también se desplaza para mantener toda la información accesible. Conservar apertura tarjeta→color→PNG, cierre y navegación lateral entre casos. Preparar el primer mockup detrás de la apertura. No extender esta prueba al resto de los proyectos hasta que Santiago lo indique.

## Foco estable al desplegar navegación · 26 de noviembre de 2026

Abrir, cambiar o cerrar un desplegable no altera posición, tamaño ni metadatos de la tarjeta en foco. El encuadre reserva únicamente la fila fija de botones, excluyendo la altura animada de las listas y las transformaciones de hover. El menú móvil tampoco modifica la geometría del carrusel. Mantener las mediciones por resize y el comportamiento de navegación existentes.

## Entrada lateral escalonada del inicio · 26 de noviembre de 2026

Al terminar el loader del inicio, despejar primero a una pantalla completamente blanca. Las tarjetas entran desde fuera del borde derecho conservando la cámara y diagonal aprobadas; ningún elemento debe aparecer ya colocado en el primer cuadro. Reservar unos 2,5 s para las tarjetas, después revelar firma/logo, navegación e índice durante 320ms, y finalmente flechas/contador/control de foco durante 280ms. Habilitar rueda, arrastre, teclado y controles solo al completar esta última aparición; descartar los gestos recibidos durante la entrada, sin acelerarla ni dejar movimientos pendientes. Esta indicación reemplaza la aceleración anterior ante interacción. Pausar la secuencia al ocultar la pestaña y conservar movimiento reducido sin desplazamientos. No repetir la presentación al cerrar un proyecto ni alterar el foco, aperturas o interiores existentes.

## Corredor unido al color y apertura propia de proyectos · 26 de noviembre de 2026

Las cargas de secciones usan el corredor original por delante del barrido: personaje y bloque comparten exactamente el color de la sección, sin contornos adicionales. La caja del corredor solapa 2px el borde del color para evitar una separación visible. Ambos usan la misma coordenada y avanzan según los recursos decodificados y un mínimo de 2200ms. El blanco del inicio barre una base gris neutra para que el corredor blanco sea visible. Movimiento reducido conserva el mínimo con una marca estática contrastada. Cancelar navegación elimina RAF, esperas y capas obsoletas.

La apertura de proyectos excluye por completo este corredor, también por URL directa, historial y flechas entre casos. Secuencia: portada se acerca desde la tarjeta enfocada, el color cubre la pantalla, aparece el PNG original transparente y logo/fondo salen juntos para revelar el recorrido vigente. Mantener interiores, cámara del loop, puntero, foco, errores/reintentos y cierre sin cambios.

## Scroll libre controlado y cámara elevada · 26 de noviembre de 2026

Solo fuera del modo foco: bajar sensibilidad de rueda, limitar el adelanto a 0,85 tarjetas y la velocidad a 1,6 tarjetas/s, con respuesta de 220ms sin sobrepasos ni cola larga. Tras el gesto, reservar 900ms antes de recuperar gradualmente el avance automático. La cámara libre eleva su pitch de -11° a -19°, manteniendo yaw -31°. Al entrar a foco se recupera el pitch aprobado de -11° para la pila y 0° para la tarjeta frontal; no cambiar el gesto por proyecto, escala ni encuadre del foco.

## Puntero compacto y entrada pausada · 26 de noviembre de 2026

El círculo neutro mide 6px; rombo interactivo de 13px y círculo de arrastre de 10px. Etiqueta breve en blanco y negro, sin contorno, con demora de 220ms. Mostrarla solo donde aporta información, sin repetir botones con texto. Ubicarla en un cuadrante libre junto al puntero, evitando controles y bordes; si no hay lugar, ocultar solo la etiqueta. El foco de teclado, cursor nativo al editar y touch se conservan. La entrada diagonal de las tarjetas dura cerca de dos segundos, sin aumentar la espera del loader, y se acelera con interacción.

## Transiciones continuas, interiores preservados · 26 de noviembre de 2026

Santiago aprobó trasladar únicamente las transiciones del modelo V29; no cambiar textos, imágenes, orden ni composiciones de los proyectos. La cámara y el modo doble del loop siguen vigentes. La primera entrada de tarjetas acompaña su diagonal con un desfase breve, coordinado con el barrido del corredor; la interfaz entra después y libera su opacidad al terminar. La entrada se acelera ante interacción sin bloquear ni encolar gestos adicionales.

Abrir desde foco expande una superficie del color del proyecto desde los límites medidos de la tarjeta; solo al cubrir por completo se intercambian vistas. Después aparece el PNG transparente original y fondo/logo salen mediante una misma capa, revelando el lector existente sin un cuadro blanco intermedio. El cierre conserva la lectura, no rebobina ni recupera logos fuera de pantalla; vuelve a la tarjeta enfocada mediante el recorrido inverso del color. Mantener cargas reales, corredor, cancelación, resize, historial, foco accesible y movimiento reducido.

Sobre mí y Contacto comparten cortina vertical opaca y cambio directo entre vistas, sin pasar por el carrusel. Animar la opacidad del contenido sin transformar su contenedor: contiene navegación fija que debe seguir anclada al viewport. El loop solo puede verse detrás de una cortina entrante o al regresar explícitamente al inicio, nunca dentro de una sección abierta. No cambiar las credenciales, biografía pendiente, formulario guiado ni destinos bloqueados.

## Límites y foco responsive · 25 de noviembre de 2026

La animación de entrada del índice libera su opacidad al terminar (`animation-fill-mode: backwards`) para que el modo foco pueda retirarlo sin superponerlo a la portada. El índice oculto queda inert; el menú móvil recupera su lista visible e interactiva. El adaptador mide en coordenadas de viewport completo, sin conservar el inset de la antigua ficha móvil. Medir la altura máxima de las fichas reales al redimensionar, usar dos columnas de metadatos cuando su ancho es menor de 580px y reservar espacio para cabecera y flechas. En horizontal bajo, imagen y ficha van lado a lado, desplazando la pila completa para que los vecinos no tapen la tarjeta enfocada. Conservar estados, segundo clic, rueda por gesto y movimiento reducido.

About limita todos sus hijos al ancho de su columna y mantiene dos columnas explícitas en ventanas intermedias. El lector finito reserva 88px superiores para que el contenido nunca pase por detrás de los comandos, conserva la cabecera transparente y recupera ancho de lectura reduciendo solo los márgenes laterales en escritorio mediano. No rediseñar ni reemplazar el contenido de los casos en esta corrección; la presentación futura se trabajará proyecto por proyecto tomando Wildfolk como referencia de sistema, entregables y aplicaciones.

## Capas opacas y loader legible · 24 de noviembre de 2026

El loader corredor se ve unos 1,35 segundos (700 ms de preparación mínima y barrido de 650 ms); espera más solo si faltan recursos. Recorre el ancho de la pantalla con el borde del color. Movimiento reducido conserva 1,3 segundos sin barrido. En proyectos aparece primero el fondo, luego el PNG transparente nativo; logo y fondo salen mediante la misma opacidad del contenedor, sin rectángulo propio ni fallback a portada. OLAS usa verde profundo; Club gris y logo monocromo para el contraste. Las secciones, transiciones y loaders excluyen por completo al escenario del loop con display:none para que las tarjetas recicladas no escapen por visibility. Contacto colorea toda la firma en rojo igual que Sobre mí en verde. No añadir bordes ni fondos a medios del lector. Las portadas derivadas conservan RGBA: Club, Orfeo y El Armado tienen una franja transparente inferior que nunca debe convertirse a RGB negro; las caras del carrusel tampoco pintan un fondo detrás de esa franja.

## Foco previo a la apertura y cierre vacío · 24 de noviembre de 2026

Clic o toque en una tarjeta de la pila entra primero en modo foco; solo una segunda activación de la tarjeta enfocada y asentada, o Abrir proyecto desde su ficha, abre el caso. Enter sigue la misma regla. Sin foco, rueda continua; con foco, una tarjeta por gesto y reconocimiento de inercia para evitar saltos múltiples. También aceptar rueda sobre la ficha de foco, sin interceptar formularios, desplegables ni el lector. Escape cierra el foco. Los iconos direccionales comparten la esquina sin asta del nav, orientada según la acción, con trazo de un píxel que no engrosa al escalar. El hover conserva fondo y tinta y desplaza el icono tres píxeles en su dirección; el control de foco se eleva dos píxeles. Mantener foco visible y omitir el desplazamiento con movimiento reducido. Se retiran Fin del proyecto y los comandos finales, conservando un espacio blanco de cierre; las flechas laterales siguen disponibles.

## Cargas sin espera artificial · 24 de noviembre de 2026

Santiago pidió reducir la demora del loader: se elimina el mínimo fijo de cinco segundos. La capa se cierra al decodificar los recursos necesarios, con un barrido breve de 240 ms. El inicio espera únicamente portadas; una entrada directa espera solo los recursos de esa sección o proyecto. Los logos transparentes se preparan al abrir su caso. Conservar errores, reintentos, cancelación y preparación detrás de la capa opaca, sin mostrar contenido por defecto. Este criterio reemplaza las esperas mínimas anteriores. Los seis logos de apertura usan PNG transparentes, en proporción nativa y con encaje contain sin recortes. Orfeo abre sobre gris claro para que su marca negra sea visible; las portadas del inicio no cambian.

## Loop V21 con foco · 24 de noviembre de 2026

El inicio adopta el modelo «Loop de tarjetas - Scroll focus V21.html»: una pila diagonal continua, foco frontal, navegación por pasos y rueda con detección de gestos, indicador circular por vuelta y contador de seis proyectos. El índice centra y enfoca el elegido; el centro del indicador permite entrar o salir de foco. Las flechas recorren las tarjetas y Escape cierra el foco. Portada y Abrir proyecto entran a la misma ficha, en la pestaña actual. `assets/scripts/focus-loop.js` conserva la geometría y máquina de estados del modelo; `css/focus-loop.css` adapta sus controles a la identidad existente. Suspender el motor detrás de secciones, cargas, menú, visor y pestaña oculta; respetar movimiento reducido.

Las seis portadas nuevas vienen de la carpeta subida en dist/assets/Project Cover. Los PNG originales se preservan ahora en assets/Project Cover, ignorados por Git y excluidos del build; sus derivados públicos viven en assets/images/project-covers. No guardar originales únicamente dentro de dist, porque se regenera. No deformar ni recortar las portadas: conservar su relación 2015:1350. La apertura actual muestra primero el color y luego el logo original, antes del recorrido finito. Esta secuencia reemplaza la aparición simultánea anterior, manteniendo el loader corredor de unos cinco segundos, lector y navegación vigentes.

## Wildfolk, aperturas y navegación · 24 de noviembre de 2026

Esta actualización reemplaza las secuencias de apertura y las reglas de menú anteriores cuando entren en conflicto. El home reúne seis casos: Apolo Studios, Orfeo, OLAS Di Tella, Club de Economía — UTDT, El Armado y Wildfolk. El carrusel del inicio conserva la cámara aprobada, avance continuo, previews, selección táctil y sonido solo por hover real. Club sigue mostrando únicamente su portada.

Wildfolk se presenta como proyecto personal de 2026 para una marca ficticia de cerveza artesanal: cuatro latas, cuatro afiches, firma/isotipo, seis personajes, paleta y dos mockups. No atribuirle un cliente real, fabricación ni resultados comerciales. Explicar brevemente la exploración asistida por IA y la selección de personajes. Las cuatro versiones de afiche de Escritorio tienen 2480 × 3508 px y reemplazan sus exportaciones pequeñas. `assets/images/wildfolk-web/` contiene derivados optimizados y variantes de ampliación; los originales de `assets/images/wildfolk/` permanecen locales, ignorados por Git y excluidos del build. No borrar ni sobrescribir esos originales.

La entrada a cada sección principal o proyecto usa una capa opaca de su color durante un mínimo de cinco segundos y hasta que sus recursos críticos estén decodificados. El logo corredor original cruza la pantalla con un barrido al revelar la vista; `css/section-load.css` contiene esta capa. Preparar la página detrás del loader, nunca mostrar el contenido por defecto antes. El color del proyecto y su logo se presentan juntos, después se acerca la pieza y se revela el lector blanco. Recalcular geometría si cambia el viewport durante la espera. Movimiento reducido conserva la espera y omite el barrido/zoom. Cancelar timers, animaciones y preparación obsoleta al salir; error real mantiene reintento y regreso accesibles.

Todos los lectores usan el logo original transparente en negro, sin fondo. `assets/images/project-marks/` reúne las variantes de Apolo, Orfeo y Club; OLAS y El Armado conservan sus originales y Wildfolk su firma transparente. Mantener proporción nativa y encaje, sin deformar ni extraer marcas de capturas. Las portadas completas del home siguen independientes. Las fichas mantienen dos columnas centrales en computadora, una en móvil y recorrido finito, sin loop interior ni descargas de assets de clientes.

Solo hay un símbolo de Santiago, junto a su nombre. Sobre mí colorea de verde el bloque completo de firma, incluido el logo, con el mismo borde negro fino de las demás tiras. Cursor e indicación de acción vuelven a blanco y negro. Los menús desplegables son exclusivos y animan apertura y cierre; Proyectos permanece siempre desplegado, también en móvil. La rueda o el gesto vertical cambia entre Testamento y Credenciales al llegar al límite de su contenido; si un panel desborda, primero permite leerlo. Estos cambios internos no reinician la espera de cinco segundos. Conservar foco, teclado, historial y gestos nativos.

Archivo continúa con candado. Retrato definitivo, texto final de Sobre mí, destinos de Tienda/Redes y transporte real de Contacto siguen pendientes. No inventarlos.

## Recorrido finito y apertura de logos · 23 de noviembre de 2026

Por indicación de Santiago, las fichas recuperan la composición editorial anterior: tarjetas completas alternadas entre dos columnas centrales en computadora, imagen o grilla arriba y texto debajo; una columna en móvil. Medir la altura completa de cada tarjeta, reservar separación entre piezas y mantener los controles fuera de la lectura. El recorrido tiene un final real: sin recycler, clones de contenido ni regreso automático al inicio. El home conserva su carrusel continuo en perspectiva y sus gestos.

`css/project-reader.css` aísla este lector; `setupFiniteReader` dispone tarjetas y controla una rueda suave, acotada al inicio/final y con un desfase mínimo. Touch, teclado y movimiento reducido conservan desplazamiento nativo. Limpiar listeners, observadores y animaciones al navegar. Las referencias de VERSION 1 se consultan fuera del repositorio; no son una dependencia pública.

La apertura acerca primero la pieza, luego llena el fondo con el color del proyecto y finalmente revela el lector blanco. Este orden reemplaza la apertura histórica color→logo. OLAS y El Armado usan los originales transparentes en proporción nativa; su encaje inicial corresponde al logo dentro de la portada, sin estirar el rectángulo de object-fit. La tinta del lector y del cierre se conserva mediante máscara; usar URLs resueltas contra el documento. Decodificar las instancias de imagen antes de mostrarlas y comprobar cancelación antes de crear capas. Escape, historial y resize no deben dejar clones ni controles bloqueados.

## Loader con logo corredor · 23 de noviembre de 2026

Por pedido de Santiago, todas las cargas usan la animación original de su logo corriendo en lugar de Spin Rose. `data-logo-loader` activa un modo automático del mismo módulo `assets/scripts/logo-runner.js`, con los diez fotogramas SVG originales, sin modificar sus trazados. `loadingMark()` monta los indicadores de portada, imágenes, visor y formulario; la carga inicial también lo usa antes de revelar el carrusel. Conservar esperas reales, estados ARIA, cancelación, reintentos y la preparación de portadas antes de mostrar el inicio.

Los indicadores comparten un scheduler y se detienen al quedar fuera de vista, desconectarse o esconder la pestaña. Movimiento reducido mantiene una pose fija. El tamaño se controla con `--logo-size`: 32px inicial/visor, 20px aviso, 22px imagen y 16px formulario. Heredar color del contexto y no agregar un fondo cuadrado al indicador. El logo del encabezado conserva su comportamiento de hover y no se convierte en un loader permanente. Este criterio reemplaza las referencias históricas al loader Rose.

## Índice delineado y referencias responsive · 23 de noviembre de 2026

La nueva referencia conserva el carrusel en perspectiva y aumenta la escala de la interfaz de escritorio: firma blanca sobre negro, tiras con borde negro fino y tabla estable Proyectos a media altura. `css/shell.css` define la escala, anchos y separación de los controles; `css/mobile.css` adapta el mismo sistema. No expandir metadatos dentro de las filas. El pequeño símbolo permanece en 17px y se conserva el corredor del logo original.

En teléfono, la firma y el botón de menú comparten una franja negra; Sobre mí usa verde y Contacto rojo. El menú es un índice negro con filas de ancho completo, subfilas blancas y sección Proyectos plegable, sin paneles en dos columnas. La ubicación al pie pertenece al índice, nunca a las fichas de clientes. Reservar espacio al pie y mantener foco contenido, Escape, inercia nula al tocar controles y seguridad de gestos.

El selector inferior es una fila delineada: flecha, nombre del proyecto y flecha. Al seleccionar una tarjeta por toque aparecen descripción/año y la indicación Abrir, sin desplazar la cámara. Sobre mí usa el mismo selector para Testamento y Credenciales; su título va arriba y el texto/retrato se organizan en dos columnas. Conservar texto confirmado, sin inventar retrato ni gustos. El usuario confirmó expresamente mantener Archivo con candado pese al desplegable visible en las referencias. Conservar cámara, portadas, previews, transiciones y videos existentes.

## Hover táctil de Proyectos · 23 de noviembre de 2026

Santiago aprobó conservar el hover en móvil mediante selección por toque. El primer toque sobre una tarjeta la desplaza a la derecha con la misma animación del escritorio y activa su preview. El segundo toque sobre esa misma instancia, o ABRIR, entra al proyecto. Tocar otra cambia la selección; arrastrar, cancelar o usar varios dedos nunca abre. El avance automático continúa y una selección completamente fuera del viewport se desactiva.

Guardar la instancia sequence, no solo el índice del proyecto, y conservarla durante el gesto y reajustes del loop. ABRIR fija el destino al comenzar la pulsación y cancela si cambia mientras se sostiene. Limpiar selección y previews al navegar, abrir menú, ocultar pestaña, redimensionar o cancelar captura. Mantener las guardas de versión, estado y record.sequence ante imágenes decodificadas tarde. Touch no genera sonido, incluso con mouse conectado; Club conserva únicamente su portada.

En la vista compacta, la ficha existente al pie muestra título, descripción completa, disciplina, año y ABRIR de la tarjeta seleccionada. Su espacio se reserva durante la medición para que el primer toque no mueva toda la cámara ni recorte la ficha. En escritorio permanece la ficha con perspectiva y el hover de mouse. No alterar cámara, separación, portadas, About restaurado, Archivo bloqueado, aperturas ni cierres.


## Móvil activo, Sobre mí restaurado y Archivo cerrado · 23 de noviembre de 2026

La adaptación responsive debe conservar la lógica, estética y decisiones del escritorio. El corte compacto se activa a 600px, o hasta 900px con puntero táctil sin hover. Una ventana de computadora de 720/870px conserva navegación compacta de colores, dos columnas editoriales y controles flotantes; no se convierte en teléfono solo por su ancho.

El carrusel mantiene siempre los planos paralelos y el movimiento en profundidad: perspectiva 6000, pitch -11°, yaw -31° y separación 300. En móvil se ajustan escala y sensibilidad del gesto, no se reemplaza por tarjetas que se trasladan horizontalmente. El buffer sigue acotado y se mide para la misma proyección. El avance lento continúa salvo movimiento reducido o pestaña oculta. Los sonidos dependen de un puntero fino con hover; los previews se activan por hover de mouse o selección táctil explícita, no por ancho. Arrastrar nunca abre un proyecto.

`css/mobile.css` adapta controles y lectura sin sustituir la identidad por paneles grandes. Conserva el logo de 17px, tipografía compacta, tiras de navegación de color y áreas táctiles cómodas. Los teléfonos usan menú de tres barras, con foco contenido, Escape y fondo inerte. El stage deja espacio libre para encabezado y metadatos en horizontal y vertical. Los proyectos conservan lector de viewport completo, fondo blanco, portada del color propio, encabezado transparente y flechas laterales al medio. Nunca reservar una franja de pie coloreada. La lectura mantiene dos columnas cuando entran y solo se apila en teléfono; márgenes laterales independientes para evitar que las flechas tapen contenido. Visor, historial, cargas y videos mudos automáticos se conservan.

Sobre mí recupera la presentación previa al último rediseño: título, retrato pendiente y texto confirmado, más Credenciales separadas. Gustos se elimina de la interfaz y los enlaces antiguos `tab=tastes` vuelven a Testamento. Conservar historial, teclado, asociación de pestañas y los dos certificados; no inventar retrato ni contenido biográfico.

Archivo queda temporalmente deshabilitado con candado y etiqueta accesible Próximamente. `?view=archive`, `?view=posters` y `?view=photos`, incluidas las redirecciones antiguas, vuelven a Proyectos sin abrir la grilla. Conservar el catálogo personal y sus assets para reactivarlos después. Este bloqueo es de navegación, no un mecanismo de protección de archivos. Contacto sigue sin destino real de envío; mantener su estado honesto pendiente.


## Previews, Archivo y contenido personal · 22 de noviembre de 2026

Santiago autorizó las seis mejoras propuestas: previews en las tarjetas, índice con disciplina/año, firma sonora por proyecto, Archivo mixto, Sobre mí personal y envío de Contacto. Mantener la cámara, aperturas/cierres, corredor y aviso móvil existentes.

Los previews esperan 650ms de hover, usan dos o tres piezas reales en su proporción nativa y cambian cada 1700ms con una pausa en la portada. Club conserva solo su portada, respetando la restricción específica anterior. No precargar los interiores de todos los casos. Movimiento reducido conserva un preview estático; cargar y decodificar antes de cambiar, ignorar respuestas obsoletas y resetear al navegar. El sonido se genera localmente con perfiles de ruido filtrado: tela para Apolo/Orfeo, papel para OLAS/El Armado y señal corta para Club. Únicamente en hover de puntero real; nunca por scroll o avance automático.

?view=archive reúne los 84 trabajos personales, intercalando afiches, tapas y fotos. Conservar ?view=posters y ?view=photos. Filtros, búsqueda y selector 2/4/6 viven en el lateral; el filtro de fotografía mantiene tres columnas. Medir alto completo de imagen y caption para la distribución escalonada, reservar separación y preservar la pieza visible al cambiar densidad. Liberar observadores y cargas al filtrar o salir.

Sobre mí muestra datos confirmados, sin retrato inventado ni favoritos atribuidos. Gustos ofrece enlaces a tres trabajos reales vinculados a música, cine y Stephen King; no afirmar que sean sus obras favoritas. Santiago todavía debe indicar sus selecciones y aportar el retrato original.

Contacto tiene validación, revisión, transporte POST y estados de carga/error/reintento/confirmación. El destino real todavía no está definido: contactSettings.endpoint/email vacíos y sin proveedor en Vercel. Mantener deshabilitado Enviar consulta hasta tener una conexión válida. Solo mostrar éxito ante respuesta JSON afirmativa del proveedor. No publicar secretos, inventar emails ni enviar consultas de prueba a una casilla real. La verificación se hace con un endpoint local aislado. No considerar conectado el envío mientras falte el dato pedido a Santiago.

## Logo corredor · 22 de noviembre de 2026

El símbolo de Santiago conserva 17px y el enlace de regreso a Proyectos. El hover y foco visible lo transforman en el corredor de logo-runner.js, usando los diez fotogramas SVG aportados por Santiago, sin alterar sus trazados. El logo y corredor siguen el color de la sección abierta (Sobre mí, Contacto, Archivo) o la identidad del proyecto; Proyectos vuelve a negro. En la apertura de un proyecto, el contorno mantiene contraste con el fondo de ese mismo color. No aplicar este efecto a las marcas de los clientes.

assets/scripts/logo-runner.js y css/logo-runner.css aíslan el componente, sin dependencias. La salida completa la zancada antes de recuperar el símbolo. Pausar y restaurar ante cargas, navegación, visor, pestaña oculta y aviso móvil. Movimiento reducido muestra una pose estática. Mantener el SVG original de respaldo si falla el script y evitar la antigua rotación del logo al pasar por todo el nombre.

## Cierre de proyectos · 22 de noviembre de 2026

El cierre retira contenido sin desplazar la lectura, recupera el color del caso y revela el carrusel solamente tras intercambiar las vistas detrás de un velo completamente opaco. Si el logo está visible, baja 24px y se desvanece; si quedó fuera de pantalla, no traerlo ni volver arriba. Mantener el mismo recurso gráfico, incluidos logos transparentes. El regreso conserva la tarjeta del proyecto, libera capas, foco y controles al terminar, y admite Escape, redimensionado y movimiento reducido. No extender esta animación a Sobre mí o Contacto.

La apertura de OLAS limita su logo a 420px para equilibrar su jerarquía con los otros casos; mantener las proporciones del SVG y las portadas originales del inicio.

## Auditoría, navegación y entrada por capas · 22 de noviembre de 2026

Santiago movió VERSION 1 - PORTFOLIO fuera del repositorio: no recrearla ni depender de ella en runtime. Su traslado se registra en Git; el respaldo externo permanece intacto. El sitio actual se publica desde index.html y sus assets activos mediante build.mjs.

La apertura muestra primero el color, después la pieza ascendente y por último textos y demás contenido. Usar openingArt cuando exista un original transparente adecuado; las portadas del carrusel siguen completas. El Armado usa Logo.png hueso y OLAS su Logo.svg; los otros casos conservan sus portadas hasta tener variantes con contraste. No borrar fondos por código ni extraer gráficos de capturas.

La navegación utiliza historial real, conserva lectura y permite volver con Atrás/Adelante. Las pestañas de Sobre mí se identifican por tab en la URL y tienen roles, asociación de panel y teclado. Escape en un desplegable no cierra la sección. Retrato, texto biográfico definitivo, tienda/perfiles y envío de contacto siguen pendientes: no inventarlos.

## Publicación vigente · 22 de noviembre de 2026

La prueba `carousel-study.html` se convierte en el `index.html` público por indicación de Santiago. El carrusel, los cinco casos y las vistas personales funcionan dentro de esa página. Los enlaces antiguos se conservan mediante redirecciones a `?project=<slug>` o `?view=<sección>`. El resto de los HTML, módulos y recursos sin uso actual pasa a `VERSION 1 - PORTFOLIO/`, con inventario de rutas y SHA-256. No usar esa carpeta como fuente pública ni borrar sus originales. AUDIT sigue siendo una colección local ignorada por Git dentro de la versión archivada.

`node build.mjs` genera únicamente `dist/index.html`, `dist/assets/` y `dist/css/`. Vercel sirve `dist/`; la versión anterior nunca se incluye en el deploy. Se conserva el aviso móvil hasta 900px. La descripción de arquitecturas anteriores que aparece más abajo es historial, no el árbol vigente. Al actualizar contenido, editar el catálogo incorporado en `index.html` y conservar imágenes completas, cargas bajo demanda, cursor contextual y reproducción silenciosa de videos. Contacto no simula envíos; los perfiles y tienda pendientes no tienen URLs inventadas.

## Proyectos — carrusel central en perspectiva · 21 de noviembre de 2026

El home reemplaza el feed vertical por una hilera horizontal con leve ascenso diagonal, basada en la grabación de referencia. Planos paralelos con perspectiva CSS, inclinación moderada (16° en Y, 3° en Z), escala y superposición; no un aro ni coverflow de caras enfrentadas. El escenario ocupa el centro y el panel izquierdo queda más compacto con presentación y lista de saltos. Colores, líneas finas, comandos a la derecha y el pequeño símbolo se conservan.

`project-carousel.js` y `project-carousel.css` aíslan la presentación del inicio; no modificar por esta prueba los interiores de clientes ni el Archivo personal. Rueda, arrastre con umbral y pequeño impulso, teclado, Anterior/Siguiente y lista izquierda recorren el mismo catálogo infinito. Los siete planos del buffer se reciclan fuera de vista; no copiar todo el catálogo indefinidamente. Click real abre la ficha en la pestaña actual; un arrastre nunca abre un enlace. Nombre, disciplina y descripción del seleccionado permanecen legibles fuera de la perspectiva.

Conservar portadas completas y previews decodificados, sin deformar ni recolorear originales; Club mantiene solo su portada. Rose cubre la preparación de imágenes y disposición. Pausa de sesión, automatismo tras cinco segundos, suspensión en comandos/hover/foco/pestaña oculta y movimiento reducido se conservan mediante adaptadores del panel. El gesto manual prevalece; al abrir comandos se detiene también la inercia automática residual. El estado del carrusel es independiente de posiciones verticales antiguas. Sin JS permanecen las cinco tarjetas y enlaces de salto HTML. Móvil continúa en desarrollo hasta 900px.

## Dirección vigente — entregas, color y recorrido único · 21 de noviembre de 2026

El inicio usa negro continuo en presentación, feed y comandos, separado por líneas grises finas. Acentos #03B047, #D3532E y #01A2F2; texto pequeño de color solo sobre negro con contraste suficiente. El gris claro #D9D9D9 reemplaza al crema del portfolio, sin modificar colores ni fondos originales de las piezas.

El panel de presentación izquierdo permanece fijo y ya no tiene opción de plegado ni estado de toggle. Su lista Proyectos permite saltar dentro del loop y señala el caso visible; enlaces HTML conservan navegación sin JavaScript. El feed ocupa el ancho completo de su zona en una sola columna de portadas, una debajo de otra, con captions en flujo y separación real para la física. La nueva firma del catálogo invalida geometrías de la antigua doble columna. Los interiores de clientes y Archivo personal conservan sus composiciones propias.

Filtros y opciones de recorrido se ubican en el lateral derecho del feed, mediante iconos y desplegables nativos. Un solo panel abierto, cierre exterior/Escape, foco visible y pausa del avance automático mientras se usan. Se conserva avance a 22px/s tras cinco segundos de inactividad, pausa manual, suspensión en pestaña oculta, movimiento reducido y loader Rose. No automatizar el scroll de las fichas. El aviso móvil hasta 900px continúa vigente.

Las cinco fichas muestran primero las entregas: El Armado (afiche e historia), OLAS (afiches y stickers), Club (marca y plantillas), Orfeo (campaña y prendas) y Apolo (cuatro colecciones y video). Títulos literales y explicaciones breves. Pruebas descartadas y referencias de proceso quedan fuera del recorrido principal; originales y datos anteriores se preservan. No atribuir resultados, autorías ni eventos no confirmados. Club mantiene las aclaraciones de plantillas y valores de ejemplo. Videos automáticos, mudos, en loop y sin controles; sin descargas de clientes.

## Navegación simplificada · 21 de noviembre de 2026

Herramientas está retirada de la navegación. Redes muestra Instagram, Behance y LinkedIn como una lista siempre visible, sin desplegable ni chevron. No inventar URLs mientras los perfiles sigan pendientes. Conservar el resto del índice y el loop.


## Apolo — identidad, prendas y campañas · 21 de noviembre de 2026

El recorrido de Apolo avanza por apertura/rol, distintas firmas, colores observados, producción y preparación, Everywhere, Circles, Sahara y Menorca, video de Menorca y cierre. Santi autorizó buscar más material en sus carpetas: se incorporan derivados de fotos cotejadas con sus referencias y prendas, conservando originales. Las dos imágenes de producción son contexto general; no atribuir todas las prendas de esos encuadres a Circles o Everywhere. La foto del café de Everywhere coincide con Figma. No fijar fechas individuales, autoría fotográfica ni una cronología entre las variantes de marca. No publicar planes internos ni colecciones no confirmadas.

Mantener el marco de cuatro columnas y las dos centrales en loop. Cada campaña tiene una selección breve y distintas vistas, con carousel sin descargas; no sumar tomas casi iguales o muy oscuras por cantidad. `apolo-story.css` ajusta únicamente esta ficha. Las paletas son valores observados en las piezas y la prenda marrón, no una especificación de producción. El preview de Apolo en Proyectos toma una imagen de cada drop; las portadas y el motor del home no cambian. La reestructuración del home como feed de piezas queda como propuesta para conversar con Santi. Videos automáticos, en loop, mudos y sin controles, con pausas fuera de pantalla; móvil sigue pausado.

## Videos automáticos y silenciosos · 20 de noviembre de 2026

Todos los videos públicos se reproducen automáticamente, en loop y sin sonido. Con JavaScript, `project-videos.js` reproduce solo las ocurrencias visibles y pausa el resto; las copias de medición y del buffer no deben arrancar. Reanudar al volver a la pestaña, al escritorio o al cerrar un visor. Presentar únicamente el video: sin controles, foco de teclado, arrastre, picture-in-picture ni reproducción remota. El video no recibe interacción de puntero; el scroll de la página sigue disponible sobre su superficie. Conservar dimensiones, póster, tiempo de reproducción y originales. Esta política sustituye la reproducción manual anterior. El aviso móvil no reproduce contenido oculto.

## Club de Economía — relato del proceso · 20 de noviembre de 2026

La ficha cuenta decisiones en orden: contexto del relanzamiento, referencia institucional UTDT, exploraciones con flecha, síntesis en diagonales, marca y tipografía, color, trama, posts, historias y estudio de movimiento. Texto breve en primera persona, basado en el brief. No afirmar métricas, eventos realizados, autoría de animación ni una secuencia cronológica entre las dos exploraciones descartadas. Las piezas de redes conservan campos de ejemplo y se identifican como plantillas. No inventar el anuncio «Nos reinventamos» ni fotos ausentes.

`brand-final.svg` es la marca vectorial aportada; `utdt-reference.svg` es una referencia institucional claramente atribuida, nunca una marca diseñada por Santiago. El estudio animado se exporta del SVG completo a MP4 H.264 de 20s, sin audio, con póster y reproducción automática al entrar en pantalla; termina con la marca original. No usar los clips incompletos como entrega final ni alterar sus originales. `club-story.css` limita los ajustes al caso: proporciones nativas de posts/historias, referencias pequeñas, variantes secundarias y velo claro para ampliar los vectores negros.

Conservar el marco de cuatro columnas, las dos centrales en loop, el cierre separado, ampliación individual sin descargas y el aviso móvil vigente. El home conserva exclusivamente la portada de Club, sin secuencia de hover.

## Archivo — vistas compactas intercaladas · 20 de noviembre de 2026

La vista de dos columnas conserva su geometría. En cuatro y seis, acomodar cada pieza en la columna que termina antes, midiendo imagen y caption completos. Usar inicios desfasados y separaciones de 32/28px por columna, en vez de trasladar a todas las piezas el avance vertical de la vista de dos. La física se limita a los espacios reales. Mantener el marco, la calle central, el loop bidireccional, la pieza anclada al cambiar densidad, filtros, visor y carga bajo demanda. La navegación con flechas sigue la ubicación visual de las piezas.

## Archivo personal — recorrido y densidad · 20 de noviembre de 2026

`self-made.html` adopta POSTERS REFFFF: fondo negro, controles fijos en el lateral izquierdo y símbolo pequeño en el derecho. La vista inicial de dos columnas alterna piezas completas con nombre, formato/colección y descarga debajo. El selector 2/4/6 subdivide únicamente las dos columnas centrales del marco compartido, conservando la calle central. Búsqueda y filtros nativos por formato y orden desplazan sus controles en el lateral. No inventar fechas ni cargar afiches de clientes como trabajo personal; el catálogo actual conserva 84 piezas: 67 afiches A4, 11 tapas y 6 fotografías. Los afiches A4 se seleccionaron de ALT y Descargas, omitiendo mockups, estampas, materiales de consulta y piezas de clientes. Se preservan las imágenes originales en sus carpetas locales; las nuevas publicaciones y descargas son WebP de tamaño completo, con versiones de 400, 800 y 1600 px para carga bajo demanda. No anunciar estos WebP como archivos fuente originales. El inventario local de incorporaciones queda en AUDIT para revisión.

El loop se mantiene en ambas direcciones, con física limitada por las separaciones reales y DOM acotado. Los cambios de densidad conservan la pieza y su posición; los filtros, densidad y desplazamiento se recuerdan por sesión. El visor pausa el fondo y conserva descargas de originales personales, foco y selección filtrada. Sin JavaScript existe una selección completa en HTML. Móvil sigue pausado hasta 900px.

## Navegación vigente — 20 de noviembre de 2026

El home `index.html` se llama **Proyectos**. La sección personal antes llamada Lado B se activa como **Archivo**, en `self-made.html`, con su grilla visual y visor existentes. Los botones de regreso al home dicen Proyectos; Archivo identifica únicamente el trabajo personal. Librería, Sobre mí, Contacto y Tienda conservan sus estados pendientes. Esta activación no autoriza rediseñar las áreas restantes ni implementar las propuestas de la auditoría.

## Vista previa contenida — 20 de noviembre de 2026

Las vistas previas del Archivo muestran la pieza completa centrada dentro del 82% de la caja, sin fondo auxiliar ni recorte; conservar los fondos propios de las imágenes. La portada se oculta visualmente durante el preview y vuelve al salir, sin cambiar la geometría. Club de Economía conserva solo su portada y no tiene secuencia de hover.

## Apolo y dirección vigente — 20 de noviembre de 2026

Datos y comandos en el lateral izquierdo; símbolo de Santiago en el derecho. Las dos columnas centrales conservan el recorrido infinito. Todos los casos usan el blanco del portfolio `--portfolio-paper: #f1ece0`; los colores de las piezas originales se preservan.

Apolo Studios presenta identidad, variantes, video de Menorca y cuatro drops: Everywhere, Circles, Sahara y Menorca. Santiago confirmó el espejo como Circles, la serie del subte como Sahara y VIDEO 1.mov como Menorca. Everywhere queda identificado por nombre; sus fotos y las adicionales de Circles están pendientes. No asignar imágenes de otras campañas. Conceptos y Orbit se retoman después. Las imágenes públicas son derivados WebP y el video MP4 bajo demanda; los originales locales se conservan.

La sección personal se llama **Lado B**, aún con candado. Las cinco portadas nuevas de assets reemplazan las anteriores. Hover y foco muestran una selección del caso, sin alterar la geometría de las tarjetas ni precargar el catálogo completo. Con movimiento reducido se muestra una sola vista previa.

## Cuatro columnas y piezas sin soportes — 19 de noviembre de 2026

La marca comparte una grilla de cuatro columnas en Archivo y los cuatro casos publicados: lateral izquierdo con logo; dos columnas centrales de contenido con scroll infinito; lateral derecho con datos y comandos. Los laterales son más angostos (proporción 1 / 1,7 / 1,7 / 1). `portfolio-grid.css` define el mismo marco, columnas y calles para las cinco páginas. Mantener las piezas y sus referencias dentro de la columna central que les corresponde; los laterales permanecen fijos. No volver a barras superiores que crucen el recorrido. La versión móvil sigue pausada hasta 900px.

No agregar fondos auxiliares a paletas ni a piezas de poco contraste. Las paletas conservan sus colores y HEX reales, sin paneles grises. Omitir del caso las versiones raster blancas que necesitaban un soporte para verse: dos descartados y el isotipo claro de Club, el banner PNG de OLAS y las dos estampillas claras de Orfeo. El SVG de marca OLAS y el fragmento vectorial claro 4 se presentan negros sobre el lienzo. La marca también se amplía en negro con un velo claro. Los vectores que ya tienen color y contraste conservan sus colores. Preservar los fondos que formen parte de la pieza original, sus archivos y la selección de descargas desactivada para clientes.


## Corrección de grilla y solapamientos — 19 de noviembre de 2026

Mantener siempre las dos columnas exteriores, también en afiches y en «Fin del recorrido». Ningún bloque puede ocupar ambas. OLAS muestra cuatro afiches (1, 2, 3 y 5) en una grilla 2×2 dentro de su columna; el 4 se omite por redundancia editorial y su archivo original se conserva.

Las imágenes, botones, captions y referencias deben caber en sus celdas reales: tracks `minmax(0,1fr)` y mínimos cero impiden que el tamaño intrínseco de las imágenes invada textos o filas. Las referencias de El Armado se mantienen dentro de su propia columna, al costado de la ilustración. Medir las alturas completas, con captions/notas, y reservar separación para la física y el hover. El cierre separa todas las piezas antes del siguiente inicio, conservando ancho de una columna. Auditar hijos y captions, además de los contenedores, en múltiples tamaños y con el loop en ambas direcciones.

## Dirección vigente — recorrido editorial de clientes · 17 de noviembre de 2026

Santi autorizó extender la prueba de «El Armado Redo.png» a Club de Economía, OLAS y Orfeo. Esta dirección reemplaza las instrucciones anteriores de carpetas, apilado y Colapsar para esos cuatro casos. Las piezas se leen de arriba hacia abajo en dos columnas alternadas, con títulos y textos debajo. `project-editorial.css`, `project-editorial.js` y `project-editorial-loop.js` comparten presentación, carga y reciclaje. No modificar el loop del Archivo ni los originales para esta adaptación.

- El recorrido termina con «Fin del recorrido», el nombre del caso y «Volvemos al inicio», con espacio antes de la siguiente apertura. El marcador no tiene franja de fondo ni detiene el loop. Cada vuelta conserva la composición; la apertura comienza a la izquierda.
- La cabecera es transparente: Cerrar, nombre/objetivo y símbolo pequeño flotan sobre el recorrido, sin barra opaca que tape imágenes. Solo usar enlaces oficiales confirmados.
- El Armado conserva la referencia crema/vino y variantes 2×2. Club usa gris y sus piezas originales, con la aclaración de que las piezas de redes son plantillas. OLAS reúne cuatro afiches en 2×2 dentro de una sola columna. Orfeo mantiene Multimedia con diez fotos y separa sellos, ornamentos y estampillas por familias.
- Conservar fuentes, paletas y notas sobre valores muestreados. No reinsertar nombres personales retirados de Orfeo ni atribuir toda su identidad a Santiago. No inventar cuentas o créditos.
- Reutilizar scroll suave y física del Archivo, con límites según los espacios reales. Reciclar solo fuera de pantalla con compensación exacta; mantener un h1, IDs únicos, una representación accesible por bloque y foco estable. El visor pausa el fondo. Sin JavaScript, la ficha completa sigue en HTML; movimiento reducido conserva el loop sin resortes.
- Ampliación individual limitada por resolución, sin descargas de assets de clientes. Solo Multimedia de Orfeo usa el carrusel sin descargas. El aviso móvil hasta 900px y Rose antes de revelar el contenido siguen vigentes.

Guía para Codex. Define qué es el sitio, cómo se ve, cómo se mueve y cómo se organiza el código. Para crear la página de un proyecto, leer además `MAKE-PROJECT.md`.

## Solapas en dos columnas — 16 de noviembre de 2026

Cada solapa de escritorio tiene explicación a la izquierda y piezas principales a la derecha. `.folder-copy` reúne título, texto, enlaces confirmados, notas de paleta y referencias pequeñas; `.folder-art` reúne la imagen principal, la grilla o Multimedia. Las referencias se mantienen dentro de la columna izquierda y conservan su escala y ampliación. No volver a una cabecera horizontal de ancho completo.

El área de contenido reserva una franja inferior amplia, calculada según el viewport y las carpetas estacionadas. Ninguna pieza, caption o control debe quedar bajo la siguiente hoja cerrada. Ajustar las grillas al área real; no recortar contenido, agregar scroll interno ni ocultarlo por progreso. Mantener Colapsar como única acción para cerrar la pila completa y los bordes siempre negros.

Club usa superficies en escala de grises. La entrega final de El Armado usa hueso, y su símbolo pequeño y favicon también son hueso. Evitar repetir fondos de acento intensos; conservar los colores originales de las piezas y de las muestras de paleta. Se retiraron los créditos personales visibles de Orfeo por indicación de Santi; no reinsertarlos ni convertir la omisión en una atribución de toda la marca a Santiago. El desarrollo móvil continúa pausado.

## Cierre explícito de carpetas — 16 de noviembre de 2026

Una vez que toda la pila se abrió —con scroll o al tocar una solapa— queda abierta. La rueda, Home/End y volver hacia arriba no cierran el conjunto. «Colapsar» aparece arriba junto al logo y es la única acción que devuelve todas las carpetas a la apertura. Las solapas siguen intercambiándose en su lugar. Mantener el estado al redimensionar y al cerrar un visor, sin reanudar el scroll de fondo mientras la pila esté abierta. Con movimiento reducido o sin JS se conserva la lectura normal. El borde SVG de todas las carpetas es siempre negro (#000), independientemente de su superficie o texto.

## Solapas sin negro — 16 de noviembre de 2026

Las superficies y sus solapas nunca usan negro ni carbón. Elegir otro color de la paleta del proyecto o un gris claro con contraste suficiente; Trama de Club usa el gris claro #D9D9D9. La tarjeta Paleta conserva su gris neutro. Esta regla no recolorea las imágenes originales ni cambia el aviso móvil.

## Identidad y aperturas compartidas — 16 de noviembre de 2026

Dirección posterior de Santi para los cuatro casos del Archivo:

- Las aperturas comparten la composición de Orfeo: logo a la izquierda y nombre, contexto e introducción a la derecha. Nunca usar una fotografía como apertura. Las fotografías de Orfeo se reúnen en Multimedia; no atribuir la autoría de la marca a Santiago.
- `project-identity.css` centraliza apertura, barra fija y colores de cada carpeta. Las solapas usan colores de la paleta del caso, con texto que contraste. Paleta conserva una superficie gris neutra ajena a la identidad. No teñir ni modificar los originales.
- La barra mantiene Cerrar, nombre/objetivo y enlaces oficiales siempre visibles. Usar únicamente URLs confirmadas por Santi; no inferir cuentas por nombre. La marca pequeña de Santiago y el favicon conservan un color propio de la identidad. El contorno del favicon aporta contraste sin aclarar todas las marcas ni añadir fondos.
- Al tocar una solapa desde la pila cerrada, las hojas suben ordenadamente con un desfase corto. Después se conserva el cambio de orden en el mismo lugar. El scroll puede retomar el recorrido sin esperar ni quedar atrapado; no ocultar el contenido durante el apilado.
- Los casos con muchas fotos pueden usar `data-multimedia`: una imagen con nombre/contador y flechas dentro de la carpeta, sin scroll interno; al activarla se abre el carrusel de fotografías. Sin descargas en trabajos para clientes. Las imágenes esenciales existen en HTML; la lectura reducida o sin JS permanece disponible. No borrar ni reemplazar originales.
- Las portadas del loop son logos o afiches, con fondos distintos del negro. Club usa el isotipo blanco sobre celeste; Orfeo, su logotipo sobre marfil. Los captions muestran disciplina concreta, año confirmado y descripción breve completa. Retirar códigos arbitrarios y los recortes con puntos suspensivos. Conservar loop, física y regreso al punto del Archivo.
- Móvil continúa pausado con su aviso hasta 900px. Librería, Exploraciones, Sobre mí y Contacto siguen con candado y Coming soon.

## Prioridad escritorio; móvil en desarrollo — 16 de noviembre de 2026

Santi pausó expresamente el desarrollo de la versión reducida. Priorizar y cerrar transiciones, contenido y distribución de escritorio antes de retomar móvil. Hasta 900px, todas las páginas públicas muestran únicamente una pantalla negra con la marca pequeña, «Versión móvil en desarrollo.» y la indicación de visitar el portfolio desde una computadora. No agregar nuevas adaptaciones de la experiencia móvil por ahora.

`desktop-gate.css` y el aviso escrito en cada HTML funcionan incluso sin JavaScript. `desktop-gate.js` difiere los módulos de la experiencia hasta disponer de un viewport de escritorio; el bootstrap de Rose se conserva al activarlos y dispone de fallback si el archivo de entrada falla. El aviso sustituye también cualquier diálogo abierto al reducir una ventana, conserva navegación/foco accesibles y no simula una carga. Los menús y el contenido del sitio quedan inaccesibles mientras se muestra el aviso. Al ampliar la ventana se recupera el escritorio sin iniciar módulos por duplicado. Mantener los cuatro destinos con candado y Coming soon.

La corrección de carpetas sigue vigente: sin scroll interno ni desplegables y todas las piezas completas. Validar esta experiencia en escritorio; los tamaños pequeños solo requieren que el aviso temporal se vea y funcione correctamente.

## Solapas sin scroll interno ni desplegables — 15 de noviembre de 2026

Esta corrección posterior de Santi reemplaza los lectores internos y disclosures de las carpetas de los cuatro proyectos. No usar `details`, acordeones, paginación ni áreas desplazables dentro de las solapas. Toda pieza de cada sección permanece visible en una grilla estática. El scroll de la página solo mueve las hojas; no desplaza el contenido dentro de ellas ni añade tramos de lectura a la misma carpeta.

- `project-folders.js` mide el área disponible y elige filas/columnas según cantidad de piezas, proporciones originales y jerarquía. Solo ajusta el tamaño de los medios, nunca estira imágenes ni escala el texto completo. Las fotos conservan un máximo de tres columnas. Los logos, variantes y referencias tienen límites de tamaño propios; todas las piezas y exclusiones de ampliación se conservan.
- `.folder-board` / `.folder-piece` presentan los medios y captions directamente en el HTML. Textos breves y créditos visibles sustituyen los desplegables de proceso. Las paletas muestran todas las muestras en su superficie gris. En horizontal bajo, texto y grilla van uno al lado del otro para aprovechar la altura.
- `.project-folder__window` usa `overflow: clip` como máscara física, sin scroll. Verificar que copy, piezas, captions y notas entren completos en cada carpeta abierta, también a 320px y en horizontal bajo; no basta ocultar la barra o recortar lo que sobra. Conservar zoom individual sin descargas y las proporciones originales.
- Rueda, touch y teclado continúan el recorrido de la página al recuperar una solapa. No capturar gestos para un lector interno. Con movimiento reducido o sin JS, conservar lectura vertical normal de la página, sin lectores internos ni desplegables.

## Carpetas en todos los proyectos del Archivo — 15 de noviembre de 2026

Santi autorizó extender la nueva dirección a los proyectos restantes. Los cuatro casos para terceros —El Armado, Club de Economía, OLAS Di Tella y Orfeo— usan ahora carpetas completas y lectura reversible. OLAS vive en `olas-ditella.html` y Orfeo en `orfeo.html`; comparten `project-case.js` y `project-case.css`, además del motor de carpetas existente. El contenido esencial está escrito en HTML. Archivo y sus enlaces de respaldo navegan en la misma pestaña; las rutas genéricas anteriores redirigen mediante el registro.

OLAS usa azul profundo y menta, con cinco afiches uniformes, marca/exploraciones, iconografía y stickers. Orfeo usa marfil y carbón, con colección, campaña fotográfica, sistema de marca y familias de lacres/estampillas. Conservar Viamonte marrón, Talcahuano negro y Lavalle azul, y los créditos de Juana y del equipo. Cada uno tiene apertura y cinco carpetas. La paleta usa superficie gris y distingue los colores presentes en piezas de los valores muestreados; no inventar especificaciones oficiales. Las variantes estáticas conservan las exclusiones de ampliación originales. No añadir videos, web comercial, métricas, autoría gráfica ni enlaces que no estén confirmados.

La estructura y el motor son comunes, pero cada tipo de pieza tiene su grilla y escala. Mantener las carpetas a ancho completo, solapas con nombre/ellipsis, escalones de 12px, padding responsive, lectura completa de piezas largas y cobertura física sin cortes de visibilidad. Librería, Exploraciones, Contacto y Sobre mí siguen con candado y Coming soon; este cambio no las reactiva.

## Destinos pendientes — 15 de noviembre de 2026

Librería, Exploraciones, Sobre mí y Contacto aparecen en el índice del Archivo con un candado discreto y el rótulo «Coming soon», también en móvil. Son rótulos estáticos con `aria-disabled`, sin enlaces, foco ni acciones de cursor. Conservar sus páginas, código y contenido para seguir trabajándolos; no crear autenticación ni borrar las experiencias. Tienda conserva su estado pendiente existente. No reactivar estos enlaces sin indicación de Santi.

## Interiores de carpetas y continuidad — 15 de noviembre de 2026

- El refinamiento se extiende por autorización posterior a OLAS y Orfeo. No cargar proyectos nuevos ni reactivar los destinos pendientes sin indicación.
- En escritorio, título y una introducción breve comparten la cabecera de una grilla de doce columnas. Las piezas usan una fila más amplia, con tamaños propios según contenido y composición centrada verticalmente cuando sobra altura. Contener marcas y referencias, conservar proporciones y no agrandar bitmaps para llenar huecos.
- En móvil, título, resumen y pieza principal tienen padding lateral de 20–24px y separaciones de 24–28px. Referencias, pruebas y aplicaciones adicionales quedan en desplegables nativos; en escritorio se muestran abiertas. El texto de proceso también se consulta bajo demanda. Al abrir, cerrar o cambiar de tamaño, recalcular la lectura disponible sin saltos de posición.
- Paleta en franja con nombres y HEX; ilustración principal con referencias menores; pruebas de afiches en columnas uniformes; entrega final como pieza principal. Club conserva su secuencia de síntesis, marca, aplicaciones y trama, las plantillas de ejemplo y la aclaración de HEX muestreados. No modificar archivos originales ni sumar hechos nuevos a los textos.
- El contenido nunca se oculta con `visibility`, `opacity`, `display` ni un porcentaje de avance. Las hojas siguientes lo cubren físicamente. Las piezas de las carpetas estacionadas comienzan fuera del viewport y acompañan la entrada de su hoja. La franja superior queda fuera del lector y reserva la altura de la pila para que no asomen fragmentos de contenido en los escalones.
- Usar la geometría real de las superficies para `inert`; conservar texto e imágenes mientras exista una parte descubierta. Cambiar de solapa mantiene el desplazamiento interno leído; activar el lector nativo antes de restaurar su offset. Tocar la carpeta actual no reinicia su lectura. Sin JS o con movimiento reducido, conservar la lectura normal y todos los desplegables accesibles.

## Archivo compacto y carpetas — 14 de noviembre de 2026

### Auditoría responsive de carpetas

- El borde de cada hoja es un único trazado SVG con curvas y stroke no escalable, calculado con las medidas reales; no simularlo desplazando dos polígonos que cortan las diagonales. La superficie decorativa no intercepta punteros; ventana y solapa conservan sus áreas táctiles.
- La reserva inferior inicial contempla cantidad de carpetas, escalones, área táctil de 44px y safe area. Ninguna solapa debe quedar bajo el borde de una pantalla horizontal baja. Medir el alto real de la superficie (100dvh) y conservar la lectura al cambiar la altura.
- En ventanas bajas se compacta el encabezado y la apertura pasa a composición horizontal. Afiches, logos y plantillas se contienen en grillas apropiadas a esa proporción; no agrandar piezas hasta imponer un scroll innecesario. El contenido que realmente no cabe se sigue leyendo completo con scroll.
- Al seleccionar una carpeta, el lector nativo solo captura desplazamiento si hay contenido por recorrer. Al llegar a un extremo —o cuando no hay overflow— rueda, touch y teclas retoman el recorrido desde esa misma sección, sin atrapar el gesto ni volver a otra sección de la posición anterior. No usar overscroll containment en lectores que no desbordan. Conservar Space/Enter para activar botones, y no interceptar edición ni pinch zoom.


- Hasta 900px, Archivo tiene una sola barra superior de 64px más safe area: nombre, rótulo/contador, índice de tres barras y símbolo. Sin dock inferior permanente. El índice nativo `details` reúne filtros, destinos personales, páginas y listas en una vista clara independiente; Escape y selección de filtro lo cierran. Bloquear el fondo solo mientras está abierto y devolver el foco al control. Los grupos y el contenido existente se conservan.
- El loop compacto es una sola columna, con portadas completas de hasta 300px de ancho y 56svh de alto. Todas las tarjetas comparten eje; reciclar en ambos sentidos. En escritorio se conserva la composición de dos columnas. Mantener encabezado y navegación quietos, independientes de la física de las cards.
- Dirección vigente REWORK: El Armado y Club usan carpetas completas tanto en escritorio como en móvil, en reemplazo del ensamblado y de la botonera separada anteriores. La apertura queda fuera del conjunto de carpetas; las siguientes secciones asoman desde el borde inferior desde el inicio. Cada solapa pertenece físicamente al borde superior de su superficie, de ancho completo, con curva/diagonal y el mismo color que el cuerpo.
- `project-folders.js` y `project-folders.css` calculan el recorrido. El scroll sube cada hoja desde su posición inferior hasta una guía bajo el encabezado, con un escalón de 12px por carpeta. Sin escala ni profundidad. Las carpetas estacionadas muestran solo superficie y solapa; las que quedaron debajo no dejan ver fragmentos de texto. Al subir se revierte el recorrido.
- Las posiciones horizontales de las solapas conservan la misma secuencia en ambas interfaces, sin grilla de botones ni filas adicionales. En móvil se reduce el tamaño del nombre hasta 9px y se aplica ellipsis si no cabe; conservar el nombre completo en `title` y el nombre accesible.
- Tocar una solapa trae la carpeta al frente intercambiando el orden visual, sin mover el scroll de la página. La carpeta recuperada admite lectura interna nativa; volver a desplazar la página retoma el recorrido. El contador permanece accesible, visualmente oculto en el marco mínimo de cierre y símbolo.
- El contenido largo consume espacio real de scroll antes de abrir la siguiente carpeta. Conservar el acceso completo a las piezas, los visores individuales, el foco y la posición al cambiar el alto de la ventana. Con movimiento reducido o sin JS, lectura vertical normal, sin contenido inert ni secciones recortadas.
- El Armado sigue «El Armado - REWORK.png»: fondo vino, apertura amplia con ilustración a la izquierda, marca central y descripción a la derecha; cierre arriba a la izquierda y símbolo pequeño arriba a la derecha. En móvil se compacta la composición conservando jerarquía. Las carpetas usan el hueso de su identidad con texto vino; la paleta usa gris neutro #C8C8C8 y texto oscuro, sin contorno en las muestras. Club adapta el mismo recorrido con sus propios assets y sus colores gris/celeste/negro. No inventar un enlace de Instagram ni copiar contenido de referencias antiguas.


## Club de Economía — ficha acumulativa autorizada (13 de noviembre de 2026)

Albert Sans vuelve a ser la única familia de la interfaz: peso 600 (SemiBold) para títulos y 300 para cuerpo. `css/typography.css` centraliza la jerarquía: 28/18/14px en las páginas comunes y 16px en captions del Archivo; los proyectos acumulativos usan hasta 44px de apertura, 24px de sección en escritorio y 22px en móvil, con ajuste para que la ficha entre completa. Ancho natural, sin ejes condensados ni mayúsculas forzadas. Los archivos 300/600 ya están autoalojados; no cargar Anybody. Sus archivos y licencia se conservan como referencia, sin borrarlos. Los logos e imágenes originales no se modifican. Cargar typography.css después de los componentes.

Santi pidió replicar el recorrido de El Armado en Club de Economía. Su página autónoma es `club-de-economia.html`, con CSS y JS propios. Conserva Albert Sans en las piezas y los textos, Albert Sans 600 en los títulos de la interfaz y la paleta celeste/gris/negro del documento, sobre gris claro; no cambiar la portada negra/celeste del loop. La marca del club queda fija al costado izquierdo y el símbolo pequeño de Santiago vuelve al Archivo.

Seis etapas: introducción, paleta, síntesis del símbolo, sistema de marca, plantillas para redes y trama. En desktop se ensamblan reversiblemente hasta reunir toda la ficha; en móvil son solapas con texto seguido de imágenes. Con movimiento reducido o sin JS, lectura vertical completa. Contador desde el DOM, Rose y ampliación individual sin carrusel ni descargas. Las exploraciones y variantes estáticas conservan su curación previa. Los campos de ejemplo de los anuncios son plantillas; no agregar piezas de eventos ausentes ni créditos no provistos. Los HEX son muestreados. El código pendiente no se muestra.

## Marca y pestañas — 13 de noviembre de 2026

- El bloque Santiago Barbieri y sus disciplinas ocupa la esquina superior izquierda. La navegación se ubica debajo y el símbolo pequeño sigue arriba a la derecha. En móvil, nombre/disciplinas y símbolo forman la primera fila; la navegación, la segunda.
- En El Armado, la marca del proyecto queda fija en la columna lateral izquierda (en móvil se adapta al encabezado). La apertura usa el texto «El Armado — Construcción de Identidad», en Albert Sans 600 de hasta 44px, sin reducirse durante el recorrido. Los títulos de sección usan 24px en escritorio y 22px en móvil.

- La marca de Santiago se ve al 50% de su tamaño previo en toda la interfaz, incluidos los diálogos. `shell.css` reduce únicamente `.identity__glyph`, con origen arriba a la derecha, conservando posición y área del enlace. No reducir logotipos de clientes ni el favicon del navegador.
- El favicon es transparente y elige entre fondo y acento del proyecto según `prefers-color-scheme`: el color más claro para tema oscuro y el más oscuro para tema claro (hueso/bordó en El Armado). Actualizarlo al cambiar la preferencia, sin recargar ni volver a descargar el SVG. La web no puede leer el color exacto de la pestaña, sus estados activo/inactivo ni los temas personalizados del navegador. No agregar rectángulos, placas ni fondos; conservar el asset original de la máscara.
- Títulos de proyectos: `Nombre | Objetivo`, por ejemplo `El Armado | Identidad`. `objective` opcional permite especificar el objetivo; de lo contrario se usa la familia o disciplina confirmada. El formato se refleja también en `og:title`. Las secciones personales mantienen su nombre de navegación.

## Dirección vigente — ficha acumulativa de El Armado (13 de noviembre de 2026)

Esta dirección de Santi y sus cuatro modelos PNG reemplazan la propuesta anterior de El Armado:

- Apertura: fondo vino continuo, marca del proyecto fija al costado izquierdo y encabezado «El Armado — Construcción de Identidad» con introducción. El símbolo pequeño de Santiago permanece arriba a la derecha.
- Desktop: el scroll incorpora las cinco secciones —introducción, paleta, ilustraciones, afiches y entrega final— en una superficie sticky. Los bloques se compactan de forma reversible hasta reunir la ficha completa. La grilla calcula columnas uniformes según cantidad y espacio; cuatro variantes en esta primera versión. No fijar cinco afiches como regla.
- Contador discreto `sección actual/total`, por ejemplo `1/5` a `5/5`, calculado desde las secciones. No mostrar «restantes» ni «01–LOGO».
- Mobile: lectura vertical con texto seguido de imágenes y solapas que se apilan. Ajustar el sticky de cada tarjeta a su altura para permitir leer las tarjetas largas. Con movimiento reducido se conserva la lectura normal.
- Títulos: **Albert Sans 600**, ancho natural y hasta 44px en apertura; cuerpo y controles en Albert Sans 300/600. Anybody y Druk no se cargan en la interfaz.
- Proyectos para clientes (`family: identity`): ampliación individual por imagen con `image-zoom.js` / `image-zoom.css`, sin carrusel ni acciones de descarga. Ajustar al viewport y a los píxeles reales de la fuente; nunca aumentar un bitmap más allá de su resolución efectiva. Cierre visible, Escape, click en el fondo y retorno de foco.
- Librería y Exploraciones conservan sus experiencias personales; la política de descargas anterior se mantiene allí.
- Las variantes pequeñas de El Armado conservan sus rutas: Santi las reemplazará con exportaciones mayores. El zoom mide el tamaño real al decodificar; no reescalar ni inventar detalle.
- Los textos del modelo son la base narrativa. Se autoriza mejorar ortografía, puntuación y claridad sin agregar hechos, créditos ni resultados.
- Se permiten transformaciones/propiedades CSS calculadas para posiciones, escala, ancho de las piezas, altura del recorrido y ajuste tipográfico en la ficha; no agregar RAF permanente al reposar ni reconstruir el DOM con cada scroll.

## Archivos apartados para revisión — 12 de noviembre de 2026

Santi pidió reunir archivos sin uso y pequeños en `AUDIT/` para revisarlos personalmente. `AUDIT/index.html`, `LEEME.md`, `INVENTARIO.csv` y `MANIFIESTO.json` registran origen, motivo, resolución y SHA-256. La carpeta queda fuera de Git y Vercel; no usarla como fuente de recursos públicos.

- `AUDIT/sin-uso/` conserva 29 archivos trasladados, con su estructura original: módulos retirados, spins, metadatos, video sin uso y exportaciones sin referencia.
- `AUDIT/baja-resolucion-en-uso/` conserva 12 copias para revisar. Sus originales permanecen donde están porque los HTML o los datos los referencian. No retirarlos de la web sin resolver primero esas referencias.
- Miniaturas optimizadas usadas, fuentes, licencias, dependencias, documentación y `BOOKS/` se conservaron. No se borró ningún archivo. Para recuperar un archivo trasladado, devolverlo a la ruta original del manifiesto.

## Dirección vigente — proyectos independientes y español (12 de noviembre de 2026)

Esta indicación de Santi reemplaza las restricciones anteriores de marco y HTML único **para los proyectos que se rediseñen explícitamente**:

- La interfaz pública está en español: Librería (`books.html`), Exploraciones (`self-made.html`), Sobre mí, Contacto, Tienda, Redes y Herramientas. La biblioteca habla de Estantes. Conservar nombres propios, títulos originales de libros, nombres de archivos, rutas y claves internas.
- El nombre Obra propia está retirado. Exploraciones conserva la grilla, el catálogo curado y la memoria de sesión existentes. No reinsertar libros ni Zapallar en el loop de proyectos para terceros.
- Archivo funciona como índice. Por indicación vigente de Santi, los proyectos abren en la pestaña actual, mediante enlaces nativos sin `target="_blank"`. Aplicar la misma regla en las tarjetas generadas y en el HTML de respaldo; cursor y nombre accesible no anuncian otra pestaña. Conservar el estado del loop al volver con Cerrar o el botón Atrás del navegador.
- El referente confirmado es MSCHF (https://mschf.com): un índice que lleva a experiencias autónomas. Cada proyecto podrá tener su propia composición, paleta, navegación y página, reflejando su identidad. No copiar la interfaz ni las piezas de MSCHF.
- **El Armado es el primer piloto rediseñado; Club de Economía recibió autorización posterior para replicar su recorrido.** Vive en `el-armado.html`, con `css/el-armado.css` y `js/el-armado.js`. Su entrada del registro declara `page`; la ruta genérica antigua redirige al destino indicado. Los otros casos siguen en el render genérico hasta trabajarlos con Santi.
- En el piloto se conservan Albert Sans, accesibilidad, cursor monocromo, Rose, visor curado y descargas originales. La paleta vino/hueso/malva/verde pertenece al proyecto. No imponer el lateral negro ni las dos columnas del marco genérico dentro de este sitio autónomo.
- Contenido esencial del piloto presente en HTML. JS mejora navegación, alternancia de ilustración y visor, sin bloquear el documento si falla el catálogo. Las miniaturas de variantes no se amplían. Recursos optimizados nuevos en `assets/images/el-armado-web/`; originales intactos.
- No inventar entradas a la fiesta, venta de entradas, fechas vigentes, dirección, métricas, créditos ajenos ni datos comerciales ausentes.

## Dirección anterior — conservar salvo los cambios indicados arriba

- Prioridad actual: refinar los casos y la organización de Archivo, Books y Obra propia. El Sandbox y la propuesta de mundo 3D están retirados; no agregar nuevas experiencias sin una indicación explícita de Santi. El logo vuelve al Archivo.

- El único home es **index.html / Archivo**. Las guías verdes de Figma son referencias: no se dibujan en la web. Cada portada comienza donde termina la portada anterior, alternando columnas; las captions ocupan los huecos.
- El loop está siempre activo, también con una cantidad impar de proyectos. Reciclar tarjetas fuera de pantalla sin mover las portadas visibles. No usar bloques duplicados con separaciones ni un interruptor de loop. Las filas anteriores al punto inicial también se muestran desde la primera carga: no ocultar `data-history` cuando `pristine` está activo. Portadas y fichas previas completan los huecos de las dos columnas; una copia visible puede ser la representante accesible aunque su secuencia sea negativa. Conservar el encuadre inicial y los anclajes guardados.
- Archivo contiene exclusivamente proyectos. About es una página independiente en construcción: recorrido vertical con camino, capítulos y contenido real pendiente; no integra el loop ni el contador. Contact es un formulario guiado independiente. Shop abrirá Gumroad cuando exista la URL; mientras tanto es un rótulo Próximamente, sin enlace inventado.
- El lateral separa filtros, los destinos personales Books/Obra propia, About/Contact/Shop y Socials/Tools. Los desplegables crecen hacia arriba en el flujo, sin exclusividad ni superposición. Contact abre otra pestaña; Shop será un enlace externo a Gumroad. Nav conserva la redirección al Archivo.
- El sitio usa tema oscuro, sin switch; About tiene una superficie cálida clara local. Nombre Santiago Barbieri en blanco; interfaz neutra en blanco y grises, sin azul de acento. Cursor y etiqueta blancos con contorno negro y texto negro; invertir ambos a negro con contorno/texto blanco solo si toda su superficie queda sobre negro opaco de la interfaz. Sin mezcla de colores. Hovers por crecimiento breve de tamaño, sin subrayados ni cambios de fondo o color. Cruces, flechas y controles tienen microanimaciones. Mantener imágenes y paletas de cada proyecto intactas.
- Usar únicamente **Spin Rose como loader** pequeño, con saltos de 45° cada 200 ms. Mostrarlo al cargar Archivo y mientras se cargan recursos; no dejar spins decorativos girando continuamente.
- En proyectos, barra superior negra opaca desde el borde superior; los rótulos de sección acompañan a su imagen con sticky hasta el final de cada sección. Cubrir de forma continua el espacio hasta el rótulo sticky: no dejar franjas donde pasen imágenes. En mobile, el fondo de la ficha completa también ese espacio.
- Mantener originales y metadatos reales. Portadas faltantes con Lorem Ipsum autorizado, sin inventar imágenes.
- Abrir con `preview.command` / HTTP: el acceso file:// bloquea módulos ES y JSON.
- Ocultar las barras de scroll sin bloquear rueda, touch ni teclado; Testament y Message conservan su desplazamiento interno.
- Los proyectos comparten tipografía, marco y rótulos. La composición se define por sección con `layout`: no aplicar la misma grilla a todos.
- Contener los logos y recursos pequeños; nunca estirarlos automáticamente al ancho de la columna. Orfeo usa relato fotográfico, OLAS una campaña de afiches y Zapallar un ensayo visual.
- **Books** es una pestaña propia (`books.html`), exclusivamente para tapas de libros. Shelf 001 - Stephen King conserva el slug y sus recursos; ya no aparece en el loop. Books sin query abre la biblioteca por estantes, y ?shelf=stephen-king abre los diez libros. El enlace antiguo de proyecto redirige al estante. Al abrirlo, `book-shelf.js` presenta las diez tapas en un estante CSS 3D a pantalla completa basado en BOOKS, con arrastre para rotar, recorrido con scroll/fondo y flechas, índice de tapas y ficha compacta en diálogo al tocar cualquier libro. La ficha no mueve, agranda ni recentra los libros; no hay botón Ver ficha. Cada futuro Shelf será otra colección de tapas rediseñadas. La ficha incluye paleta, información de la tapa, técnica declarada por Santi y sinopsis breve con fuente; las variantes quedan en un desplegable. El estante recuerda posición, ángulos y variante en la sesión. Los colores se muestrean de las piezas; las observaciones no se presentan como influencias originales del autor.
- Los proyectos usan exactamente el ancho y la posición de las dos columnas centrales del home. La ficha del proyecto y su índice lateral quedan fijos; en pantallas pequeñas se abren desde un desplegable fijo.
- Los afiches y sus variantes usan siempre cinco columnas. Las colecciones fotográficas usan tres fotos por fila, imágenes completas, contador y nombres solo si están definidos. Su ficha va al final, sin paleta ni análisis en la vista principal. Todas las imágenes ampliables abren un único carrusel con las piezas y variantes de todo el proyecto, sin duplicar archivos. Visor sin líneas, con flechas, scroll horizontal lineal e infinito y drag/touch. Cada imagen tiene nombre debajo y su propio icono de descarga original arriba a la derecha.
- El loop muestra únicamente proyectos para terceros: OLAS, Orfeo, El Armado y Club de Economía — UTDT. Stephen King se visita en Books y Zapallar permanece en Obra propia, fuera del loop. Posters está retirado. Mantener la disciplina separada: diseño editorial, identidad visual o fotografía. Mostrar etiquetas discretas, sin símbolos decorativos; no inferir condiciones de pago de los casos.
- Los proyectos de identidad muestran su paleta al abrirse y los editoriales en la ficha de la portada, con nombres y HEX; las colecciones fotográficas no muestran paleta. Distinguir colores definidos, colores presentes en las piezas y paletas observadas en fotografías; no presentar muestras como especificaciones oficiales. Stephen King conserva una paleta por tapa.
- Dentro de proyectos y en pantallas de hasta 900 px se ocultan ubicación y fecha/hora del footer. En desktop se conservan fuera de proyectos.
- En el Archivo compacto, identidad y rótulo quedan en una barra superior breve; filtros y enlaces se abren desde el índice de tres barras. Si se abren muchas listas, solo el índice tiene scroll interno. Los cambios de altura del navegador móvil no reconstruyen las cards.
- El loader Rose permanece al menos 700 ms, y más tiempo si los recursos siguen cargando.
- Archivo y proyectos incluyen el loader en su HTML; el bootstrap clásico lo activa antes del primer render. Los módulos adoptan ese mismo loader y solo revelan la página cuando el contenido, las fuentes y las imágenes iniciales están preparados. No ocultarlo por un timeout mientras la carga válida siga pendiente. Si los datos fallan, mostrar un estado de error con vuelta al Archivo. El fallback HTML sigue accesible sin JavaScript.
- Las variantes verificadas se muestran más pequeñas junto a su pieza principal, dentro de la segunda columna central. No reunirlas en una galería independiente ni asociar familias gráficas distintas por suposición.
- Cursor en mouse/fine: punto blanco de 7px con contorno negro que crece a un rombo de 18px con giro perceptible sobre controles reales. A su lado aparece una etiqueta horizontal blanca, texto negro pequeño en una línea y padding de 2px 4px y contorno negro de 1px; el conjunto usa mezcla normal. Invertir relleno, texto y contorno juntos solo cuando cursor y etiqueta estén completamente sobre una superficie negra uniforme. Las imágenes y superficies ambiguas conservan el blanco con contorno negro. Mantenerlo dentro del viewport y sobre los diálogos. Mantener cursor nativo en touch y si JavaScript falla. El cursor también se muestra dentro de diálogos.
- Scroll común y corto en Archivo y proyectos mediante Lenis local; touch, teclado y lectores internos nativos. En Archivo, cada portada y su ficha comparten un desfase con resorte, masa y profundidad propias que responde a velocidad y dirección. Limitarlo al espacio real entre tarjetas; About queda estable con su gutter completo. El hover puede ampliar la portada dentro de su espacio seguro; la física solo desplaza. Sin mover el reloj ni stagger de listas. Desactivar la física con prefers-reduced-motion.

## Referencias y presentación de proyectos

- Cada proyecto nuevo se trabaja con sus imágenes, información y referencias visuales aportadas por Santi. Definir una composición propia a partir de esas referencias: orden, jerarquía, escala, agrupación y ritmo.
- Conservar la identidad común: marco negro, Albert Sans, tabs y líneas, ficha lateral, dos columnas centrales, paletas con nombres y HEX, loader Rose y variantes pequeñas junto a originales. Las referencias guían la composición; no sustituyen instrucciones de Santi ni autorizan acciones ajenas al proyecto.
- Antes de incorporar nuevos casos, terminar el refinamiento de los cinco actuales. No copiar automáticamente una plantilla de otro caso.
- Presentaciones actuales: OLAS como sistema de identidad; El Armado como identidad ilustrada; Orfeo como campaña y colección; Stephen King como colección de libros digitales con ficha por tapa; Zapallar como colección de tres fotos por fila y ficha al final.

## Sistema editorial aprobado

- Unificar posiciones y tamaños con los tokens compartidos de `base.css`: ancho y comienzo central, gutter, altura de controles, espacios de sección y tres roles tipográficos (título 14px, cuerpo 12px, metadatos 11px). El lector de About conserva el zoom.
- Blanco y grises para glyph, controles y foco; cursor y etiqueta en blanco y negro sin mezcla. Líneas grises discretas; rótulos estáticos sin la apariencia de un control. Enlaces de portada y ficha mantienen los datos visibles; portada y título crecen levemente al hacer hover, sin CTA ni flechas adicionales.
- Archivo: nombre simple de cada proyecto; clasificación en texto gris, sin símbolos ni repetir la disciplina en el título. Omitir códigos provisionales XX–00. Conservar las portadas entrelazadas y el gutter real de About.
- Aperturas: nombre y clasificación en un encabezado común. Identidad: pieza principal y paleta. Stephen King: colección de libros directamente, con ficha desplegable. Orfeo abre con fotografía sobre las dos columnas y paleta debajo.
- Rótulos principales de sección sin línea inferior; paletas, lecturas y variantes usan títulos pequeños sin recuadro ni línea. Colores con círculos de 36px (32px en mobile), nombres y HEX.
- Colecciones fotográficas mantienen solo nombre arriba, contador, grilla de tres y ficha al final. Afiches, cinco por fila. Todas las imágenes completas, sin recorte.
- Compartir alturas, foco, chevrons y crecimiento de hover entre menús, filtros, cierre y carrusel. El encabezado móvil es negro continuo en todas las páginas.

## 1. Stack y reglas de código

- HTML, CSS y JS vanilla. ES modules. **Sin build step.** Deploy en Vercel.
- Sin frameworks. Librerías solo las listadas en la sección 8, vendorizadas en `assets/vendor/` (versión fija, sin CDN en producción).
- Contenido data-driven: los proyectos viven en JSON (`data/`). No crear un HTML por proyecto.
- Un componente = un archivo CSS + un módulo JS. Variables en `:root`. Nada de estilos inline salvo posiciones dinámicas del cursor, del carrusel, el desfase de tarjetas de Archivo y las propiedades del soporte de las colecciones.
- No inventar contenido (textos, fechas, créditos). Si falta, ver reglas de `MAKE-PROJECT.md`.
- No modificar tokens de diseño ni componentes globales al agregar un proyecto.

```
/index.html            Archivo (home, grilla continua)
/about.html            About estático
/contact.html          Contact estático
/nav.html              Redirección de compatibilidad hacia Archivo
/shop.html             Shop — Próximamente
/books.html            Biblioteca de tapas: ?shelf=<slug>
/posters.html          Redirección temporal a Obra propia
/self-made.html        Obra propia: grilla visual infinita de trabajo personal
/project.html          Render genérico: ?p=<slug>
/data/projects.json    Registro (orden, código, slug, cover, tags)
/data/projects/<slug>.json
/assets/images/<slug>/ Imágenes de cada proyecto
/assets/fonts/ · /assets/vendor/ · /css/ · /js/
```

## 2. Marco (shell) común a todas las páginas

Todas las páginas comparten el mismo marco fijo, con margen de 16px:

- **Arriba izquierda:** nombre y disciplinas de Santiago; debajo, tab de la página actual. Vuelve al Archivo; el índice está en su columna lateral. En el home, Archivo es un rótulo estático sin flecha, enlace ni acción.
- **Arriba derecha:** únicamente el glyph reducido de Santiago. El nombre y las disciplinas permanecen a la izquierda; en móvil comparten una primera fila con la marca y la navegación ocupa la segunda.
- **Abajo izquierda:** "Buenos Aires, Argentina" y fecha/hora en vivo (`America/Argentina/Buenos_Aires`, formato `3 nov 2026 – 01:20`, se actualiza cada minuto).
- **Abajo derecha:** "Portfolio". (Los mockups dicen "Portfoliio" por un error de tipeo: escribirlo con una sola i.)
- **Abajo centro/derecha:** acción contextual de la página (ej. `Send` en Contact).
- El glyph, el nombre y las disciplinas enlazan al Archivo.
- En proyectos el marco superior se reemplaza por la **barra de cierre**: `×` a la izquierda, título de la vista a la derecha (`El Armado - Overlook`).

## 3. Diseño

**Color.** Tema oscuro fijo, con una superficie cálida clara para About. Sistema neutro en blanco y grises; sin acento azul. Cursor blanco con contorno negro y etiqueta blanca con texto negro, sin mezcla. No exponer un selector de tema.

| Token | Oscuro (por defecto) | Claro |
|---|---|---|
| `--bg` | `#0a0a0a` | `#f1ece0` |
| `--fg` | `#f1ece0` | `#0a0a0a` |
| `--mute` | fg al 50% | fg al 50% |
| `--line` | fg al 60% | fg al 60% |

**Tipografía.**
- Texto: **Albert Sans Light (300)**.
- Títulos: **Albert Sans 600**, ancho natural; jerarquía compartida en typography.css. Controles y navegación: Albert Sans SemiBold, 12px.
- Cuerpo: 12px con interlineado 1.5; metadatos: 11px con interlineado 1.4. About conserva texto justificado y zoom.
- Una familia autoalojada con licencia OFL: **Albert Sans** 300/600 para texto, títulos, controles y datos. No cargar Anybody, Hiragino Kaku Gothic Std ni Druk Trial.

**Layout.** Grilla de 12 columnas con la columna izquierda fija de ~235px (tab, foto de About, filtros). Contenido desde ~320px. Mucho espacio negativo; nada de sombras, bordes redondeados ni íconos decorativos. Separar por espacio y jerarquía; reservar las líneas para los campos de formulario y divisiones puntuales.

## 4. Componentes

- **Tab / encabezado de sección:** título bold sin línea, chevron opcional a la derecha. Es el elemento que se repite en todo el sitio (nav, `Testament`, `Certificados`, `Proyecto`, `01 Logo`).
- **Accordion:** un Tab que despliega una lista alineada a la derecha, texto light. Chevron rota.
- **Dropdown de filtro:** Tab con chevron (`All Projects`, `Last First`).
- **Caption:** nombre simple en bold, clasificación textual en mute y descripción en mute (máx. 2 líneas); código real pequeño al extremo derecho. Conservar las mayúsculas del nombre original.
- **Tabla de metadatos:** etiqueta a la izquierda en mute, valor alineado a la derecha. Solo muestra los campos que tienen valor.
- **Input de formulario:** solo línea inferior, placeholder en mute.
- **Control de zoom de texto:** `+ 150% −` dentro del Tab (About → Testament).
- **Barra de cierre:** ver sección 2.

## 5. Páginas

1. **Index / Archivo (home).** Solo proyectos, intercalados en dos columnas y loop permanente. Filtros, secciones y enlaces sociales/herramientas separados. Conservar posición al volver de un caso. Estado de sessionStorage versión 4, sin About entre las entradas.
2. **About.** Página independiente con un recorrido vertical que contará la historia hasta hoy. Actualmente en construcción, con capítulos reservados y certificados existentes; no inventar fechas ni hitos. Testament sigue cerrado por defecto, con scroll interno y zoom.
3. **Contact.** Formulario guiado: motivo, detalles, contexto, datos y revisión. Distinguir proyecto de consulta. Texto largo con scroll interno. Envío pendiente de configurar; permitir copiar/guardar el brief sin simular envío.
4. **Proyecto.** Vista ordenada desde su JSON. Apertura con nombre y clasificación, pieza principal y paleta; tabla de metadatos en la columna izquierda y secciones numeradas con rótulo superior dentro de las dos columnas centrales.

## 6. Accesibilidad y performance

- `alt` en toda imagen, navegación por teclado, foco visible, contraste AA para texto.
- `prefers-reduced-motion`: desactivar parallax, smooth scroll y reveals; dejar solo cambios de opacidad.
- Imágenes con `width`/`height`, `loading="lazy"` salvo el hero, formatos WebP/AVIF cuando existan.
- Título y `og:image` por proyecto, tomados del JSON.

## 7. Movimiento: principios

Quieto por defecto, movimiento con intención. Duraciones 200–600ms, easing `power2.out` / `expo.out`, sin rebotes. Una sola cosa se mueve a la vez. Todo lo que anima debe seguir siendo usable sin animación.

## 8. Librerías de animación propuestas

CSS nativo primero. Lo que no se pueda hacer con CSS, con GSAP.

| Prioridad | Herramienta | Para qué |
|---|---|---|
| Base | **GSAP** (core) | Hovers, reveals, timelines. Es gratis, incluidos todos los plugins, también para uso comercial. |
| Base | **GSAP Flip** | Reordenar la grilla al filtrar u ordenar en Archivo; transición portada → hero del proyecto (elemento compartido). |
| Base | **GSAP SplitText** | Reveal de títulos por línea o carácter, y el reloj del footer. |
| Base | **GSAP ScrollTrigger** | Aparición de secciones y imágenes en Overlook; parallax muy sutil en el hero. |
| Base | **View Transitions API** (nativa, `@view-transition { navigation: auto }`) | Transición entre páginas estáticas, sin librería. En navegadores sin soporte, navegación normal. |
| Opcional | **Lenis** (~3kb) | Scroll suave en Overlook y About. Probar antes de adoptar: puede sentirse pesado con texto justificado largo. |
| Opcional | **AutoAnimate** | Listas y accordions simples, con una línea de código. Se puede reemplazar por CSS. |
| Opcional | **Motion** (`animate`, `inView`, `spring`) | Alternativa más liviana a GSAP si algún día se quiere bajar peso. No usar junto con GSAP para lo mismo. |
| Más adelante | **OGL** | Distorsión por shader al pasar el cursor sobre portadas, en línea con la estética de BASEMENT. Pesado: solo si hay ganas. |

**CSS nativo a usar:** `animation-timeline: view()` para reveals simples, `@starting-style` y `interpolate-size: allow-keywords` para accordions, `clip-path` para revelar imágenes, `linear()` para easings.

## 7b. Micro-interacciones concretas

1. **Tab interactivo:** crece suavemente al hacer hover o foco de teclado; el chevron acompaña el estado con un pequeño desplazamiento.
2. **Accordion:** expansión breve en el flujo, sin stagger ni exclusividad.
3. **Reloj del footer:** actualización del texto sin animación.
4. **Portada en Archivo:** portada y ficha forman un área común. Los datos siempre quedan visibles; hover/foco amplía sutilmente portada y título, sin enmarcar ni teñir. Cursor blanco en rombo con etiqueta horizontal de acción.
5. **Carga de Archivo:** las portadas entran con `clip-path` de abajo hacia arriba, stagger 80ms.
6. **Filtro / orden:** Flip; las tarjetas viajan a su nueva posición.
7. **Abrir proyecto:** la portada se expande al hero (Flip + View Transition); la barra de cierre baja desde arriba.
8. **Overlook:** cada sección revela su Tab y luego su contenido, una sola vez.
10. **Inputs:** la línea inferior engrosa a 2px en foco; `Send` pasa a `Sending…` y luego `Sent`.
11. **Control de zoom de texto:** el cambio de tamaño se anima (font-size interpolado) y se recuerda en `localStorage`.
12. **Botón `×`:** crece levemente y la cruz gira 90° en unos 220ms, sin cambio de fondo.

## 9. Decisiones tomadas

- Tipografía de títulos y botones: Albert Sans 600 (sin Hiragino).
- "Portfolio" con una sola i.
- Tema oscuro fijo, interfaz neutra y cursor en blanco y negro sin mezcla, sin toggle. El estado del recorrido se guarda en sessionStorage versión 4.
- About: se deja el texto placeholder por ahora.

## Hovers, separación y visor de fotografías

- Archivo es estático en el home; no usar flecha ni acción. El nombre de Santiago siempre blanco.
- Portada y ficha de cada proyecto comparten un enlace. Mantener título, tipo, código y descripción visibles al pasar el cursor o enfocar; ampliar sutilmente portada y título, sin flechas adicionales. Sin texto “Abrir Proyecto”, fondos azules ni marcos en las portadas. Conservar el nombre accesible del enlace.
- Las zonas vacías de las filas no interceptan punteros. Todas las copias visibles son clickeables; mantener una sola representación por proyecto en el recorrido de teclado, sin volver inert las copias visibles.
- Las colecciones fotográficas muestran exclusivamente fotos, nombres explícitos o números y contador, con la ficha debajo. Los casos de identidad/editorial conservan su información, pero sus fotografías comparten el mismo carrusel al ampliarse.
- El carrusel usa posición horizontal continua y repetida con un número acotado de slides. Flechas y teclado avanzan una imagen, scroll/drag son lineales y no tienen fin. La descarga apunta al archivo original; las vistas usan derivados optimizados.
- Se permiten transformaciones dinámicas inline en el carrusel para su desplazamiento, en el cursor y la variable de desfase vertical de las tarjetas de Archivo.


## Física del Archivo y cursor contextual

- `archive-physics.js` agrega desfase visual al enlace completo (portada y ficha), sin cambiar las medidas de las filas del loop. Cada proyecto tiene una masa, respuesta y profundidad estables según su slug.
- Medir límites al renderizar, reciclar o cambiar tamaños. Compartir el espacio libre entre tarjetas de una misma columna, manteniendo el gutter completo junto a About. El desfase máximo es 44px en dos columnas y 18px en una; sin acumulación entre vueltas.
- Conservar el estado de los elementos visibles al reciclar; reiniciar copias movidas fuera de pantalla, filtros, foco de teclado, resize y pagehide. Detener RAF al reposar. Los saltos grandes de navegación no generan impulso.
- El cursor muestra acciones según el control real: abrir proyecto, filtrar, ordenar, ampliar, descargar original, deslizar, cerrar o volver. No mostrar acciones en rótulos estáticos, placeholders ni elementos deshabilitados. Ocultar la etiqueta mientras se escribe y mantener cursor nativo en touch.
- La etiqueta es decorativa (`aria-hidden`) y no reemplaza nombres accesibles, foco visible ni contenido de las fichas. Con movimiento reducido, forma y etiqueta cambian sin animación y las tarjetas quedan estables.


- Actualización del cursor: blanco con contorno negro y `mix-blend-mode: normal`, forma de 7px a 18px y etiqueta horizontal opaca blanca con texto negro, contorno de 1px y padding de 2px 4px. Sobre negro uniforme, invertir el conjunto completo mediante una clase; comprobar ambas áreas, incluidos los bordes, y conservar el estado normal al cruzar fotos o áreas claras. Retirar el azul de acento del marco y los controles; mantener intactos los colores de las imágenes y las paletas de los proyectos.


## Carrusel completo del proyecto

- Reunir hero, imágenes de secciones y variantes en un único banco de assets, deduplicado por ruta original. Usar únicamente las piezas visibles en el proyecto; no incorporar paletas ni elementos del marco al visor.
- Todas las imágenes de secciones y el hero abren el mismo banco en la pieza elegida. Los enlaces del catálogo editorial conservan su navegación a los estudios.
- Visor sin líneas divisorias ni marcos permanentes. Nombre pequeño debajo de cada pieza; usar los nombres y captions existentes, o el título de la sección con número cuando hay varias. En colecciones fotográficas, conservar nombres explícitos o numeración.
- Cada imagen lleva su propio icono de descarga arriba a la derecha, dentro de la superficie de la imagen y sin afectar drag. El enlace apunta al original de esa pieza, incluye nombre de archivo/formato en su descripción y muestra la información al hacer hover o foco. No mantener un botón global de descarga en el footer.
- Mantener imágenes completas, flechas, wheel lineal infinito, touch, cierre con Escape y retorno de foco. Solo los iconos visibles entran al recorrido de teclado; no dejar enlaces de copias fuera de pantalla tabulables.


## Hovers por crecimiento

- Señal común: controles/textos 1.04, imágenes 1.015 e iconos hasta 1.12, en unos 180–220ms. Usar `scale`/`rotate` de CSS para no alterar medidas de layout ni sobrescribir la traslación de la física.
- No usar subrayados ni fondos de hover. Reducir separadores: solo conservar líneas funcionales de inputs y divisiones puntuales de contenido (About y ficha final de colección). Foco visible de teclado siempre.
- En Archivo, el enlace completo conserva su tamaño de layout; crecen la portada y el título. La portada crece hacia abajo salvo antes de About, donde crece hacia arriba. Respetar el gutter de About y las separaciones entre tarjetas.
- Cruces con giro de 90°, flechas del carrusel con desplazamiento horizontal de 3px, icono de descarga con descenso de 2px y chevrons con movimiento breve. Sin giro continuo ni rebotes.
- Hovers solo para mouse/fine. Mantener respuesta de foco y toque; con movimiento reducido, los estados cambian sin interpolación. Reservar espacio en menús y contenedores para evitar recortes o scroll horizontal al crecer.

## Selección de texto

- Usar `::selection` con los tokens locales `--fg` como fondo y `--bg` como texto, sin sombra. La selección es clara sobre el sitio oscuro y oscura sobre la superficie clara de About.

## Auditoría y curación de los cinco casos

- Antes de agregar proyectos nuevos, resolver las preguntas de `project-audit.md` y cerrar contenido, autoría, entregables y selección de cada caso. La curación técnica no implica que esos contenidos estén aprobados.
- `gallery: false` en una pieza o sección la conserva en la página de identidad/editorial como proceso estático y la excluye del visor; `heroGallery: false` mantiene la apertura fuera del visor. `galleryNote` documenta el motivo sin mostrarlo como interfaz. En las colecciones fotográficas, el banco curado define también la selección pública de la grilla.
- No convertir miniaturas pequeñas o referencias en ampliaciones descargables; no borrar originales. Evitar repeticiones por color que no aporten al recorrido. Conservar variantes con cambios de composición sustanciales. Las portadas de Archivo no cambian por esta curación.
- El visor limita la escala de bitmaps a su preview real y contiene piezas compactas/medianas/anchas. Las descargas siguen apuntando al original sin recomprimir.


## Colecciones sobre soportes

- `medium-collection.js` y su CSS presentan las portadas sobre libros digitales y los afiches sobre papel. Interfaz neutra, Albert Sans, sin luces ambientales, acentos de color ni textos de proceso inventados. Los originales permanecen completos; solo el soporte se representa en 3D con CSS. No inventar contratapas ni lomos diseñados.
- Shelf 001 abre con su estante de diez libros, como excepción explícita al layout genérico de casos. Paletas, lecturas y variantes están en la ficha de la pieza elegida. `book-shelf.js` y `book-shelf.css` adaptan la interacción de BOOKS al marco y tipografía del portfolio. Los afiches de OLAS y El Armado usan el soporte de papel. Índices de portadas y afiches siempre en cinco columnas. Ampliar conserva el carrusel curado del proyecto y la descarga original.
- Se permiten propiedades CSS dinámicas de ángulo, proporción y color del soporte en estas maquetas. Respetar movimiento reducido; sin rotación automática ni RAF permanente al reposar.
- Cada `cover-study` de Shelf puede declarar `edition` con ISBN, editorial, año, encuadernación, páginas, `dimensionsMm: {width, height, depth}`, procedencia y fecha de consulta. Usar una escala común para la altura y el grosor, y apoyar todos los libros sobre el mismo plano. El ancho del soporte sigue la proporción nativa de la tapa activa: debe cubrir todo el frente, sin márgenes, recortes ni deformaciones, también al cambiar de variante o resolución. Las medidas editoriales originales se conservan como referencia documental, sin imponer su proporción a los rediseños. Ajustar separaciones y sombras al soporte resultante; no igualar las alturas al seleccionar ni variar tamaños al azar. La ficha distingue las ediciones de referencia de los rediseños y enlaza sus fuentes. Ver `shelf-editions.md`.
- En Shelf, el arrastre usa un resorte críticamente amortiguado dependiente del tiempo, con impulso corto al soltar y resistencia progresiva en la inclinación. El seleccionado avanza en profundidad y su paso hacia la ficha se amortigua. La superficie neutra, sombras de contacto, papel hundido y acabado mate pertenecen al soporte CSS; conservar intactos los archivos de las tapas, sus proporciones y paletas. No añadir reflejos fuertes, luces de color ni atribuir al diseño lomos o contratapas del soporte.
- El prototipo local `BOOKS/Book Viewer.html` es referencia de interacción. Conservarlo intacto; no publicar su interfaz, tipografías remotas ni textos inventados como si fueran contenido del proyecto.


## Separación de secciones — dirección vigente

- About, Contact y Shop son destinos independientes del Archivo. About está explícitamente en construcción hasta recibir la historia y las fechas. Conservar los certificados aportados; no convertir placeholders en hechos.
- Shop no mantiene una tienda local: el enlace final abrirá el Gumroad de Santi. La URL todavía no existe. Usar Próximamente sin enlazar al marketplace ni inventar un usuario.
- Contact guía y valida cada paso, conserva respuestas al volver y permite revisar, copiar o guardar el brief. No afirmar que fue enviado; el servicio de entrega aún falta.
- Conservar los módulos retirados en `AUDIT/sin-uso/js/archive-about.js` y `AUDIT/sin-uso/css/archive-about.css` como código anterior sin cargarlos en Archivo. No reinsertar About al reciclar, ordenar o filtrar.

## Organización acordada — 12 de noviembre de 2026

Separar procedencia, disciplina y tipo de presentación:

- **Books**: biblioteca propia de tapas, hoy Shelf 001 - Stephen King. `family: books`.
- **Posters**: pestaña retirada temporalmente. Los afiches personales futuros pueden formar parte de Obra propia.
- **Proyectos**: trabajos para terceros, hoy Orfeo, OLAS y El Armado. `family: identity`; no inferir si fueron pagos o colaborativos.
- **Colecciones**: conjuntos fotográficos, hoy Fotos en Zapallar. `family: photography`.
- **Obra propia**: archivo visual de piezas personales autorizadas, independiente de los casos y de Books. Combina las tapas y fotografías como imágenes planas.

`category` y `type` describen disciplinas; los filtros principales usan `family`. Los nuevos destinos personales se enlazan como grupo propio. Los tres proyectos de identidad siguen como próxima etapa de refinamiento.

## Books y Obra propia — 12 de noviembre de 2026

- Books es una sección propia para tapas de libros. Conservar estante, física, índice y ficha breve; `project.html?p=stephen-king` es una ruta compatible que redirige a Books.
- Posters está fuera de la navegación y redirige temporalmente a Obra propia. Los afiches de OLAS y El Armado permanecen en sus casos para terceros.
- Obra propia sigue SELF MADE.png: superficie cálida clara, logo de 26px, Close y grilla amplia de imágenes sin fichas/paletas/títulos visibles; solo números discretos. Santi confirmó incluir las tapas de Stephen King y las fotos de Zapallar. No incluir Orfeo, OLAS ni El Armado.
- `data/personal-work.json` es el catálogo curado plano: piezas únicas por original, `id`, `kind: book|poster|photo|logo`, `src`, `original`, `w`, `h`, `alt`, `name` opcional, `sources` y `thumbnail`. No cargar todos los casos para construir Self Made. Mantener exclusiones gallery:false de la selección original.
- Miniaturas derivadas de 400px en `assets/images/personal-previews/`; no sobrescribir ni renombrar originales. Los archivos grandes se reservan para ampliar y descargar.
- `personal-archive.js` conserva solo filas suficientes para el viewport y su buffer, recicla en ambas direcciones, recuerda posición y no asigna URL a las miniaturas lejanas. Grilla de 7 columnas en desktop, 5/4 en tamaños intermedios y 3 en mobile; imágenes completas y números alineados por fila. Se permiten propiedades dinámicas de proporción y posiciones para el reciclado. Sin física de tarjetas en esta vista.
- El carrusel compartido conserva el catálogo completo como datos y materializa solo una franja próxima a la vista. No crear tres copias DOM de todo el catálogo; flechas, rueda/touch, foco, descarga original y loop se conservan.

## Biblioteca y separación del loop — última dirección (12 de noviembre de 2026)

- El registro conserva libros y fotografías por compatibilidad, pero `archive: false` los excluye de la construcción del loop y del fallback HTML. La home solo muestra trabajos para terceros. Hoy son cuatro: Club de Economía — UTDT, OLAS, El Armado y Orfeo. El estado v4 incluye una firma `catalogue` para invalidar posiciones que pertenecen a otra selección.
- Self Made se llama **Obra propia**. Se conserva self-made.html para mantener enlaces y posición de sesión. Su selección de 17 piezas y su grilla clara no cambian. Posters ya no figura en menús/filtros; sus URLs redirigen temporalmente a Obra propia.
- Books abre la biblioteca (`books.html`) y muestra únicamente estantes publicados. Cada `shelf` del registro contiene `number`, `author`, `bookCount` y miniaturas `preview` con sus dimensiones y escala relativa. No descargar todos los JSON ni portadas grandes para la vista general.
- Al elegir Shelf 001 se navega a books.html?shelf=stephen-king. En ese nivel, el control superior vuelve a la biblioteca; Escape cierra primero la ficha/visor y luego sube de nivel. No crear estantes ficticios para llenar la pantalla.
- Club de Economía — UTDT usa VARIANTE.png como portada de Archivo, con marca celeste sobre negro. Su fuente de contenido es club-de-economia (1).md. Las piezas de anuncio suministradas tienen campos de ejemplo y se identifican como plantillas; no afirmar que muestran a Carlos Maslatón ni inventar fotos del evento. Los HEX son muestras de las piezas, no códigos provistos en el documento. Icono Descartado 9.png es 1×1: no usarlo; los iconos de 179–180px también quedan fuera del visor. Conservar todos los originales sin modificarlos.

## Relatos y selección de los casos de clientes · 21 de noviembre de 2026

La revisión posterior a Apolo alcanza El Armado, OLAS, Orfeo y Club. Conservar el home y su estructura mientras Santi define el feed. El Armado conecta color, construcción de la ilustración, pruebas, afiche final y adaptación a historia. OLAS explica la O/ola, sus recursos y la campaña; sus cuatro afiches existentes usan ahora derivados de originales grandes cotejados visualmente. Orfeo distingue las tres prendas con galerías de frente, detalle y contexto, más una selección de campaña; no atribuir a Santiago toda la marca, la fotografía ni los resultados comerciales. Club conserva su secuencia reciente, las plantillas y el estudio de movimiento como ejemplos. No agregar fotos genéricas ni entregables ausentes.

Los cuatro HTML contienen la historia esencial; `story` en sus datos registra su orden y textos. Los derivados nuevos conservan proporción, procedencia y originales locales. Sin descargas en casos de clientes. Videos mudos, automáticos y sin controles. Mantener cuatro columnas, galerías accesibles, loop, cierre explícito y móvil pausado. La selección y correspondencias quedan documentadas en AUDIT. Las variantes pequeñas de El Armado siguen pendientes de exportaciones mayores; no inventar detalle.

## Inicio permanente en dos mitades · 21 de noviembre de 2026

El home Proyectos presenta un panel izquierdo fijo de media pantalla con identidad, filtros y navegación, y el loop en dos columnas dentro de la mitad derecha. Esta indicación sustituye el marco anterior solo en el inicio; los proyectos y Archivo personal mantienen su composición. El panel puede plegarse a una franja de 104px con marca, nombre y control de expansión, conservando el punto del recorrido y el acceso a la pausa. Estado recordado por sesión. Sin JavaScript, panel completo y catálogo HTML legible.

El recorrido avanza a 22px/s tras cinco segundos de inactividad en la zona de proyectos. Interacción de puntero, rueda o teclado lo detiene; una tarjeta en hover o con foco impide el avance. Usar la mitad izquierda no lo interrumpe. Pausa manual visible, suspensión al ocultar/salir de la página y movimiento reducido sin automatismo. Nunca desplazar automáticamente los interiores de proyectos. Móvil sigue pausado. Herramientas permanece retirada y Redes sigue como lista visible.

## Presentación personal, contraste y transiciones · 21 de noviembre de 2026

Santi autorizó refinar la web con mayor contraste y un panel más personal. En el inicio, la mitad izquierda usa el blanco del portfolio #f1ece0 y tinta #171714; la derecha conserva negro y dos columnas de proyectos. Este contraste local reemplaza el nombre blanco dentro del panel claro, sin recolorear piezas originales. El texto habla de identidad, dirección creativa, web y fotografía, e incluye el rol confirmado de cofundador y director creativo de Apolo. Proyectos y Archivo son los destinos principales; Librería, Sobre mí, Contacto y Tienda se agrupan como En preparación. Redes continúa visible, con perfiles pendientes sin URLs inventadas; Herramientas no vuelve.

El plegado usa una View Transition puntual con fallback inmediato, conservando anclaje y foco; nunca interpolar el ancho real del loop por frame. La entrada del texto sucede después de Rose y no oculta contenido del HTML de respaldo. Los previews alternan dos imágenes decodificadas, sin fondo añadido ni huecos, y Club mantiene solo su portada. El rótulo En recorrido enlaza al caso visible. Contraste mayor en textos secundarios, descripciones a 14px en los casos y captions más legibles en el inicio. En el home el nombre y la descripción usan todo el ancho; año y disciplina comparten la fila intermedia. Conservar movimiento reducido, pausa manual, autonomía del panel izquierdo, videos mudos sin controles y móvil pausado.
