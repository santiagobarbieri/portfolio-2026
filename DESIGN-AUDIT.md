# DESIGN AUDIT — Santiago Barbieri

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

## About: relato, entradas y footer · 23 de diciembre de 2026

La marca deformada del footer era una copia del logo animado: al quedar fuera del contexto .lr, todos sus fotogramas se pintaban juntos. Se reemplaza por el SVG original estático de un path con currentColor. Firma en grilla adaptable, nombre con salto permitido y retorno contenido. Verificado en ocho tamaños, incluidos320px y DPR2.

La presentación conecta cinco capítulos con hechos confirmados: Santiago, Apolo, proyectos personales, intereses y formación. Apolo pasa a02;03 reúne Wildfolk y Zapallar; las exploraciones ilustran cine, música, libros y fotografía. Se elimina una descripción repetida. No se modifican los catálogos ni el diseño de Proyectos/Archivo.

Entradas de texto560ms y medios680ms con desplazamientos cortos; captions480ms. Contenido visible por defecto, sin máscaras persistentes ni retardo de lectura. La revisión encontró y corrigió dos fallos: cada evento nativo de trackpad cancelaba el reveal; y05 podía volver a04 en pantallas altas al quedar limitado por el máximo de scroll. Se separan interrupción de scroll y asentamiento de efectos, y se reconoce el capítulo final al alcanzar ese límite. La acción Ver proyecto expande la foto, no el botón pequeño.

Pruebas de escritorio: capítulos/foco, barrido de lectura, transiciones, footer, interrupción hacia Archivo,21 piezas y apertura desde Focus. Footer adicional en320/390/844/1440/2662/3024 y alta resolución, sin desbordes ni recursos faltantes. Evidencia temporal en /private/tmp/portfolio-about-footer-qa/ y /private/tmp/portfolio-about-story-qa/. Safari/iOS y hardware físico continúan pendientes. Producción cotejada byte a byte para index y ambos módulos de About.

Fecha: 29 de noviembre de 2026. Base revisada: `429d0f1` y correcciones de esta auditoría.

Este documento reúne el estado actual, los faltantes y el procedimiento para revisar el portfolio pantalla por pantalla. Las referencias más recientes y las decisiones confirmadas por Santiago tienen prioridad sobre las entradas históricas de README, AGENTS y MAKE-PROJECT.

## Continuidad de About y contacto integrado · 22 de diciembre de 2026

Base: `064c37f`. Se retira Contacto de la navegación y de su estado principal: el pie pertenece a About y no cambia la selección ni genera una ruta independiente. La barra queda con tres destinos. Se conserva la lectura al repetir About o regresar desde otra vista; stopScroll detiene el movimiento antes de capturar una salida.

Los capítulos comparten un reloj420–900ms según distancia, selección estable del destino y foco al completar. 01/Volver arriba regresan al retrato y enfocan el lector. La rueda discreta de escritorio se amortigua85ms sin acumular un avance ilimitado; trackpad fino, touch y movimiento reducido conservan su conducta nativa/directa. Interrumpir, redimensionar o desmontar cancela RAF y desplazamiento. Una caché de pieza/capítulo y fracción conserva el punto de lectura tras el reflow; el input nuevo cancela esa restauración.

El intercambio de About usa980ms y movimientos cortos independientes para foto, índice y contenido. Textos interiores cambian solo opacidad; medios usan8px según dirección. Se retira el fondo común del índice móvil y el índice se oculta/inert al llegar al contacto. La restauración durante carga evita capturar un fade intermedio. Se ajustan las separaciones de Formación/contacto/footer sin agregar una pantalla vacía.

Verificación de regresiones encontradas: al pasar1440→390 la lectura de Mi trabajo saltaba a Mirada; se conserva ahora la pieza y fracción antes del reflow, también al volver a1440. En844×390 el índice se asentaba10px por encima del umbral de lectura y05 volvía a04; se alinea la línea de lectura con la reserva real del índice más1px. El retiro al contacto se acorta a80ms para evitar círculos residuales. Los catálogos se cotejan sin cambios;431 referencias locales válidas, sintaxis JS y build correctos.

QA final en Chrome:36 muestras válidas de escritorio,390/320px,844×390 horizontal y movimiento reducido, más registro por fotograma de entrada/salida. Menú de tres destinos, About activo hasta contacto/footer, capítulos/foco, rueda y swipe nativo, saltos rápidos e interrupción al cambiar de vista, historial y ausencia de scroll heredado. Handoff del retrato con diferencia<1px; resize conserva Mi trabajo y la misma pieza Apolo en ambos sentidos, con fracción0,6642→0,6654 (redondeo<1px). Sin excepciones JS,404, overflow ni residuos en los estados finales. Evidencia consolidada: `/private/tmp/portfolio-about-scroll-qa-summary.json`; capturas finales en `/private/tmp/portfolio-about-scroll-contact-final-qa/`.

## About lateral y navegación animada · 21 de diciembre de 2026

Base de integración: `45eb46f`, con módulos y medios preparados previamente. La nueva indicación reintroduce About y Contacto: cinco capítulos a la derecha, retrato/índice sticky a la izquierda, contacto/footer al pie. Móvil presenta el retrato seguido de contenido e índice horizontal sticky. Los saltos devuelven una Promise al asentarse o interrumpirse, reservan ambos controles y permiten salir sin listeners o RAF pendientes. El contacto usa exclusivamente email confirmado, sin formulario ni redes inventadas.

Se incorporan piezas About al flujo compartido para que retrato, índice, textos y medios viajen por separado. Las pills responden con desplazamiento lateral de sus etiquetas conservando sus objetivos nativos. Inicio fresco/recarga limpia las rutas de vista/proyecto para abrir siempre Proyectos; Atrás/Adelante dentro de la visita mantiene su lógica. Se conserva la ocultación del menú dentro del proyecto y el Focus reciente.

Tres pósters nuevos, con números85–87, se agregan a las18 piezas curadas: Paris, Texas, Serdica y Basement. Versiones anteriores de Paris, Texas y Basement se conservan como archivos/objetos diferentes. Originales Desktop intactos; miniaturas400px y previews800px, sin ampliar el original de Basement595px. Los catálogos de seis proyectos y las18 selecciones anteriores permanecen intactos.

Verificación:431 referencias locales válidas, sintaxis JS y build correctos; los84objetos anteriores de Archivo y los6proyectos se cotejan sin cambios semánticos. Smoke integrado de15estados en1440/390/320px: About/capítulos/contacto, regreso, Archivo21 y tres aperturas frescas con query que vuelven a Proyectos, sin errores JS ni404. Revisión final desktop01–05 y móvil7estados de05→Contacto→About, foco/índice sticky y movimiento por piezas. Corregida la activación prematura de Contacto durante Formación. La aserción inicial del arnés desktop exigía intro.top>0 aunque el texto ya reserva128px; se corrigió esa expectativa sin alterar la composición. Evidencia temporal: `/private/tmp/portfolio-about-final-smoke/`, `/private/tmp/portfolio-about-sidebar-v5-qa/`, `/private/tmp/portfolio-about-sidebar-v5-mobile-qa/` y `/private/tmp/portfolio-section-label-motion-qa/`.

## Primera etapa de Focus · 20 de diciembre de 2026

Base: `b2869d8`. El centro inferior mostraba el nombre del trabajo aunque su acción cerraba el foco, y la acción de abrir era un overlay invisible sobre el título. Se muestra Abrir proyecto como cápsula de44px en flujo tras la descripción; el centro pasa a Volver al stack con ×. Texto visible y nombre accesible coinciden. La foto conserva su acción, y el caption medido incluye el CTA. El retorno vuelve al número y la acción de enfocar durante el cierre. Se mantienen handlers y relojes existentes.

Geometría:24 estados de los seis focos en320×568,390×844,844×390 y1440×900. CTA visible y alcanzable, separado del pager al menos8px, retorno completo a320px. Sin solapes, overflow, excepciones JS ni404. Evidencia: `/private/tmp/portfolio-focus-controls-fit/`. Esta etapa no modifica las otras vistas ni los catálogos.

Acciones verificadas en1440/390px: CTA y foto abren, el control central y Escape vuelven al stack, flechas conservan selección y navegación. Touch abre el caso; Tab y Enter activan el CTA con movimiento reducido. Sin excepciones JS ni404 en esos recorridos. Evidencia temporal: `/private/tmp/portfolio-focus-controls-actions-qa/` y `/private/tmp/portfolio-focus-controls-keyboard-qa/`. El arnés se ajustó para esperar el asentamiento de las tarjetas y enviar el carácter nativo de Enter; en movimiento reducido el cierre inmediato del lector regresa al stack antes de reenfocar. Build y sintaxis correctos.

## Logo y menú del lector · 20 de diciembre de 2026

Base: `dfed114`. El recuadre de la marca provenía de :focus-within, que también dibujaba el indicador tras usar mouse/touch. Se restringe a :has(.study-home:focus-visible) y se delega el outline del enlace a una sola cápsula. El menú se retira con fade de180ms desde la preparación del proyecto hasta finalizar su cierre; inert/aria-hidden acompañan el estado. El logo y los controles de proyecto se conservan. El cálculo del encabezado/visor omite la fila oculta; movimiento reducido evita la animación.

Logo:14 estados en1440/390px, mouse presionado/liberado, foco programático, teclado, Archivo y regreso por la marca. Sin marco con puntero, indicador único con teclado y sin errores JS, recursos faltantes ni desbordes. Evidencia: `/private/tmp/portfolio-logo-focus-qa/`.

Navegación:75 estados en1440/390/320px y movimiento reducido en390px, con registro por fotograma de apertura desde foco, cambio anterior/siguiente, lector y visor, cierre, cancelación, Escape e historial. Menú oculto e inaccesible al teclado dentro del proyecto, recuperado al volver; logo y controles presentes. Sin errores JS,404 ni residuos de transición. Evidencia: `/private/tmp/portfolio-project-chrome-qa/`. Build/sintaxis y420 referencias locales correctos; catálogos sin cambios.

## Eliminación de About y Contacto · 20 de diciembre de 2026

Base: `15aa1d7`. Solicitud explícita: borrar ambas secciones por completo. Quedan dos destinos persistentes, Proyectos y Archivo. Se retiran renderizadores, contenido/formulario, email público, borrador, estado/historial específico, precargas, hooks Gooey, CSS inline/externo, módulos exclusivos, retrato y cuatro alias de rutas. No se modifican los catálogos ni los medios compartidos. Las query antiguas de vistas retiradas se normalizan a Proyectos sin recuperar su contenido.

**Verificación:**48 estados integrados en Chrome a1440,390 y320px: dos tabs, selección y objetivos clickeables; URLs antiguas; Archivo, visor/cierre, scroll e historial Atrás/Adelante; foco; los seis casos en los tres anchos y regreso al stack. Sin excepciones JS, recursos faltantes, overflow ni capas residuales. Capturas desktop/móvil revisadas. Evidencia temporal: `/private/tmp/portfolio-remove-sections-qa/`. Diez estados adicionales en390/1440px, con y sin movimiento reducido, confirman cambios rápidos Archivo→Proyectos→Archivo y regreso sin residuos. Evidencia: `/private/tmp/portfolio-remove-sections-motion-qa/results.json`. Build y sintaxis JS correctos;420 referencias locales válidas y ningún archivo exclusivo retirado en dist. Catálogos de proyectos, piezas y selección cotejados sin cambios contra HEAD. Las entradas anteriores sobre las vistas retiradas son históricas.

## Negro único y recorte superior del Archivo · 18 de diciembre de 2026

Base: `5c56d30`. La captura aportada identifica el problema del Archivo: su viewport empezaba104px debajo del borde superior en escritorio y184px en móvil, cortando todas las columnas en una misma línea. Se sustituye ese inset por top:0 y el espacio inicial pasa al padding desplazable. También se elimina la máscara superior móvil. El contenido puede pintar detrás de las pills durante scroll manual y autoavance.

Se centralizan los negros de interfaz en --ui-black:#1e1c1c, tomado de las pills principales. Los componentes antes usaban #000, #111, #202020 y #171714. CSS, superficies SVG y asignaciones JS comparten el token; el hover aclarado deriva del mismo valor. Los dos catálogos se cotejan con HEAD y permanecen idénticos; también se conservan los originales y las paletas propias de los casos.

**Archivo:**10 comprobaciones integradas en1440/390px: ventana desde y0 hasta el borde inferior, sin máscara superior, arte real alcanzable en y12 detrás de las pills, navegación clickeable, filtro Cine con7 resultados, visor/cierre y retorno a controles. Sin overflow, excepciones JS ni recursos faltantes. Evidencia visual y resultados en `/private/tmp/portfolio-ink-archive-qa/`.

**Color:**46 muestras de estilos computados en1440/390px: marca, navegación, foco, controles del proyecto, About, Contacto, Filtrar, categoría seleccionada y superficies SVG resuelven al mismo rgb(30,28,28). Los hovers que aclaran su fondo coinciden en aproximadamente rgb(57,55,55); los otros conservan su respuesta de forma. Sin excepciones JS ni recursos faltantes. Evidencia: `/private/tmp/portfolio-palette-qa/results.json`.

## Revisión visual del foco y retiro de franja · 12 de diciembre de 2026

Base: `e2acb0c`. Solicitud directa: eliminar la barra blanca bajo el nav y mejorar el aspecto del foco.

| Cambio | Resultado |
| --- | --- |
| Retirar body::after del lector y controls::after móvil de About | Las imágenes recorren el fondo de las pills sin una bandeja horizontal superpuesta. |
| Portada desktop hasta660px y foto/ficha como unidad | Mayor protagonismo y jerarquía; tamaño limitado por el espacio real hasta el pager. |
| Encuadre móvil adaptable hasta4:5 | En390×844,358×447,5px frente a343×257px anteriores;320px adapta la altura sin perder textos ni controles. Object-fit recorta sin deformar ni modificar originales. |
| Etiquetas pequeñas con inset12px; horizontal debajo del texto | Portada limpia, sin etiquetas partidas sobre su imagen en ventanas bajas. |
| Vecinos inmediatos y retirada gradual de tarjetas lejanas | Menos elementos compitiendo por la atención; sin tiras mínimas en móvil ni desplazamiento lateral de hover en foco. |
| Altura interpolada de plano y bounds compartidos | La apertura y el regreso siguen el rectángulo real, incluso con el encuadre vertical móvil. |

Capturas comparativas: `/private/tmp/portfolio-focus-visual-review/` y `/private/tmp/portfolio-focus-visual-review-after/`. Retiro de bandas comprobado en1440/390px con nav persistente y sin desbordes; evidencia en `/private/tmp/portfolio-no-nav-band-after/`. Se conservan contenido, portadas, seis proyectos, navegación y selección del Archivo.

**Validación final:**24 combinaciones de seis casos en320/390/1512/844px horizontal: textos completos, etiquetas contenidas y ficha separada del pager.16 estados y193 fotogramas de apertura, adyacente, reversión y cierre; bounds coincide con el DOM con diferencia máxima0,024px. Rotación390×844→375×812→844×390→1440×900 y vuelos de358×447,5px al hero/regreso. Dos ráfagas nativas de12 eventos avanzan un solo proyecto cada una. Sin excepciones JS,404, desbordes ni copias residuales. Evidencia: `/private/tmp/portfolio-focus-fit-final/` y `/private/tmp/portfolio-focus-redesign-behavior/`.

## Segunda pasada: scroll, teclado y WebKit · 12 de diciembre de 2026

Base: `0898c68`. Se revisan estados largos, puentes, vueltas completas, controles externos al lector, horizontal y zoom. Se conservan identidad, composición general y contenido.

| ID | Hallazgo nuevo | Resolución |
| --- | --- | --- |
| AU-12 | Inicio/Fin y AvPág/RePág dejaban de mover el proyecto al enfocar la barra o pager fijos, externos al scroller. | Dirigir esas teclas al lector activo, conservar su comportamiento nativo interno y excluir edición/diálogo; detener la amortiguación anterior. |
| AU-13 | Al reciclar Archivo, el botón enfocado viajaba fuera de pantalla aunque su copia equivalente siguiera visible. | Transferir foco sin scroll a la misma pieza y posición de la banda equivalente; retirar del Tab la copia saliente. |
| AU-14 | Escribir una búsqueda y cambiar de sección antes de140ms perdía los últimos caracteres. | Guardar el valor del campo al desmontar además de cancelar el debounce. |
| AU-15 | Los CTA del cierre de About recibían Tab antes de salir de sus máscaras y desplazaban el recorte47px. | Habilitar acceso tras completar la entrada, retirar foco sin scroll al salir y ajustar el salto al capítulo; lectura natural conserva ambos enlaces. |
| AU-16 | En720×450, una tarjeta vecina cruzaba el título/descripcion del foco horizontal. | Reservar su espacio antes de pintar la ficha y liberarlo después de retirarla; transición reversible sin agregar una placa detrás del texto. |
| AU-17 | Las etiquetas horizontales suponían26px de alto: Apolo en dos filas colocaba el año sobre el pager. | Anclar el grupo por su altura real al borde inferior de la imagen, permitiendo que las filas crezcan hacia arriba. |

**Recorridos:** About conserva ubicación profunda y puentes al47% al salir/regresar;29 comprobaciones de rueda reversible, Escape, resize con foco y acciones enmascaradas. Archivo/Contacto:24 estados de filtros durante autoavance, originales pendientes, viewport320×330 y resumen con acentos/emoji/símbolos sin alterar;12 rebases en ambos sentidos y cuatro comprobaciones finales de foco/búsqueda, sin correos enviados.

**Teclado y foco:** seis lectores en1440/390px, controles fijos y scroll nativo interno;60 muestras de navegación con teclas,14 de About/Archivo/aislamiento del visor y28 extremos Home/End asentados con diferencia≤1px. El scroll suave de Chrome tarda aproximadamente0,82–1,52s en esos documentos largos; no interpretar una muestra intermedia como destino final.16 estados adicionales de apertura/cancelación/resize y regreso profundo en1440×900,320×568,768×600 y720×450.

**Horizontal y regresión:** los seis focos en720×450 mantienen todas las etiquetas dentro de la portada, incluidas las composiciones de dos filas, con19,6px hasta el pager. Comprobados apertura, viaje a la tarjeta adyacente y reversión en720×450,844×390 táctil y1920×480. La separación se calcula después de interpolar la apertura para que no se diluya durante el movimiento. La comprobación por fotograma no detecta cruces con los rectángulos de título/párrafo cuando la ficha pinta:720/844px sin intersecciones de su caja, y198 muestras finales en1920px sin intersecciones de texto; una coincidencia de1,72px al6,5% de opacidad queda exclusivamente en el padding vacío superior de6px. Evidencia adicional: `/private/tmp/portfolio-audit-landscape-text/`. La regresión integrada de52 muestras entre las cuatro secciones vuelve a pasar sin excepciones JS ni recursos faltantes. Evidencia: `/private/tmp/portfolio-audit-landscape-tags/`, `/private/tmp/portfolio-audit-landscape-afterblend/` y `/private/tmp/portfolio-motion-final-navigation/`.

**Carga y motor:** tres fallos de imagen inducidos a propósito y seis estados de error/reintento de portada/original sin bloquear la navegación. WebKit real de macOS mediante WKWebView temporal: inicio/foco, cuatro secciones, About móvil, Wildfolk móvil/profundo, visor/carrusel y salida a Contacto. Zoom real al200% con layout720×450; no equivale a agrandar solamente el texto. Sin excepciones JS en esos recorridos. La sesión WebDriver de Safari no pudo crearse porque la automatización remota está desactivada; no se cambiaron preferencias. Safari completo, iOS, VoiceOver y dispositivos físicos siguen pendientes.

**Evidencia temporal:** `/private/tmp/portfolio-about-second-audit/`, `/private/tmp/portfolio-about-bridge-access-fixed/`, `/private/tmp/portfolio-archive-recycle-search-final/`, `/private/tmp/portfolio-audit-reader-keyboard/`, `/private/tmp/portfolio-audit-section-keyboard-fixed/`, `/private/tmp/portfolio-audit-keyboard-endpoints/`, `/private/tmp/portfolio-audit-focus-second/`, `/private/tmp/portfolio-audit-landscape-fixed/`, `/private/tmp/portfolio-audit-media-failure/`, `/private/tmp/portfolio-webkit-audit-results/`, `/private/tmp/portfolio-webkit-deep/` y `/private/tmp/portfolio-webkit-zoom-final/`. Los arneses y visores de prueba permanecen fuera del repositorio.

## Auditoría de la nueva versión · 12 de diciembre de 2026

Base publicada y cotejada: `17a8df2`. Se mantiene la dirección visual aprobada, los seis casos y las18 piezas curadas. Esta pasada se concentra en continuidad, interrupciones, teclado y espacio disponible; no agrega contenido.

| ID | Problema reproducido | Corrección |
| --- | --- | --- |
| AU-01 | Atrás podía abrir un proyecto pendiente después de una selección manual más reciente. | La intención manual invalida la restauración anterior; scroll tardío y guardado de URL solo se aplican a la vista correspondiente. |
| AU-02 | Resize entre preparar efectos pausados y arrancar el RAF podía reiniciar una transición ya terminada. | Registrar el cambio de viewport y asentar el cruce antes de reproducir; cubrir también cambio de movimiento reducido y pestaña oculta. |
| AU-03 | Proyectos ignoraba un clic durante la expansión inicial porque ya figuraba seleccionado. | Cancelar el vuelo antes de resolver el destino repetido, sin crear un cruce redundante del stack. |
| AU-04 | Tab enfocaba trabajos ocultos de About y desplazaba su ventana interna773/1589px. | Solo la pieza actual entra al teclado; retirar foco sin scroll al avanzar, restaurar acceso completo en lectura natural y reiniciar desplazamientos internos al medir. |
| AU-05 | El menú de capítulos y texto móvil podían coincidir con la barra persistente, especialmente en horizontal. | Altura del menú y velo superior derivados del encabezado medido. |
| AU-06 | Reconstruir las columnas de Archivo al rotar dejaba el foco en BODY. | Recuperar la misma pieza en su copia visible y conservar la pausa por teclado. |
| AU-07 | Visor horizontal invadía10px la barra; cierre táctil mostraba texto apilado. | Encajar el original entre barra real, caption y controles; centro compartido con flechas laterales y cierre circular44px con icono. Verificar tamaño útil, además de contención. |
| AU-08 | Paleta y grilla sticky ya cubiertas seguían recibiendo Tab y podían reaparecer al salir del caso. | Inert solo al quedar totalmente cubiertas; conservar sus cajas vacías en las copias, restaurando acceso al retroceder. |
| AU-09 | El contorno de teclado negro se perdía sobre el papel oscuro de Wildfolk. | Contorno interior según el texto y contraste doble exterior en navegación/firma. |
| AU-10 | Dos intentos de copiar con permiso denegado creaban dos campos de resumen. | Reutilizar un único textarea seleccionable. |
| AU-11 | Volver tras un fallo de preparación podía dejar una pantalla vacía. | Recuperar Proyectos, retirar loader y liberar foco/interacción. |

**Verificación:**33 estados adversariales e historial: interrupción de portada, Atrás/Adelante, última selección, resize antes del RAF, durante preparación y durante cruce.67 muestras About entre320/390/768/1024/1440px y844×390: ocho escenas, menús y teclado.30 portadas de seis casos en320/375/768/1024/1920px: controles≥44px y tags separados16px del pager. Archivo/Contacto:36 comprobaciones de filtros, búsqueda, validación, borrador, visor lento y navegación; siete cambios de tamaño/movimiento reducido conservando foco; nueve verificaciones finales de ajuste del visor, carrusel, cierre/retorno de foco y copia denegada. Cinco comprobaciones adicionales de capas retiradas, contraste y recuperación ante fallo simulado en1440/390px.

**Regresión final:**52 muestras adicionales de cruces entre todas las secciones, rutas, historial, último destino, lectura profunda,320/390px y movimiento reducido; sin errores JS/404 ni restos de loaders/copias al terminar. Evidencia: `/private/tmp/portfolio-motion-final-navigation/`.

**Visor:** el afiche probado ocupa535,7×757,8px en1440×900 y144,1×203,8px en844×390 táctil, usando el espacio disponible completo;320/390px también pasan. Separación mínima24px de la barra y16px del caption. Flechas nativas y cierre restauran pieza y header únicos.433 referencias locales comprobadas, sin rutas faltantes. Sin excepciones JavaScript, respuestas404 ni overflow horizontal en las pruebas indicadas; no se enviaron consultas de prueba.

**Evidencia temporal:** `/private/tmp/portfolio-audit-nav-final/`, `/private/tmp/portfolio-audit-history-final/`, `/private/tmp/portfolio-audit-project-cancel-final/`, `/private/tmp/portfolio-about-full-audit-fixed/`, `/private/tmp/portfolio-about-menu-audit-fixed/`, `/private/tmp/portfolio-about-keyboard-final/`, `/private/tmp/portfolio-archive-contact-audit/`, `/private/tmp/portfolio-archive-contact-adversarial/`, `/private/tmp/portfolio-archive-focus-resize-final/`, `/private/tmp/portfolio-archive-contact-audit-final-rerun/`, `/private/tmp/portfolio-audit-shell-cases/` y `/private/tmp/portfolio-audit-root-final/`.

**Límites:** Chrome automatizado con entrada nativa de teclado/puntero y emulación táctil. Safari/iOS, VoiceOver y dispositivos físicos requieren validación aparte. Contacto continúa usando correo preparado y copia del resumen; no se afirma entrega desde un backend.

## Motion y tiempos de respuesta · 12 de diciembre de 2026

Base medida: `73e33b0`. Se corrigen esperas y tareas bloqueantes; se mantienen el orden espacial, la composición y el contenido.

| ID | Hallazgo medido | Corrección |
| --- | --- | --- |
| MO-01 | About esperaba descargar/decodificar todos los medios, incluso afiches ocultos. Con1,5Mbps/100ms, el primer movimiento demoraba13,18s. | Preparación visible con presupuesto180ms, capítulos diferidos, anticipación de la escena próxima y ratios reservados. |
| MO-02 | Las copias volcaban todos los estilos de escenas y bandas completas; tareas de hasta791ms en CPU4×. | Propiedades de pintura/geometría, buffers sin descendientes y mediciones compartidas antes de modificar el DOM. |
| MO-03 | El reloj de documento quedaba atrasado durante la preparación y la animación empezaba ya consumida. | Crear efectos pausados y arrancarlos juntos desde un RAF fresco. |
| MO-04 | La pantalla anterior quedaba inmóvil mientras se preparaba la siguiente. | Salida por piezas desde el clic y continuación de la misma pose en el cruce; descargas continúan durante el movimiento. |
| MO-05 | Clics rápidos debían esperar cruces completos; navegación durante inicio podía dejar loading activo. | Último destino conservado, cruce acortado al redirigir y cancelación de entrada inicial. |
| MO-06 | Foco cerraba toda la composición antes de volver a abrir otra tarjeta; ~1,97s para una adyacente. | Engagement finito y continuo; redirección explícita y caption que acompaña la apertura. |
| MO-07 | El footer reemplazaba el mismo texto cada frame y disparaba observación de todo el documento. | Escrituras solo cuando cambian y cálculo reducido de tarjetas fuera de pantalla. |
| MO-08 | Un reloj absoluto podía adelantar una apertura parcial al regresar desde otra sección. | Acumular solo tiempo activo; pausa real entre vistas. |

**Perfil comparativo:**17 rutas con CPU normal/4×, caché fría/caliente y red limitada. Respuesta de movimiento normal229–348ms→26–48ms; CPU4×782–1021ms→34–107ms. Mayor salto RAF CPU4×900ms→67ms; mayor tarea larga791ms→74ms. Con1,5Mbps/100ms, About responde en25ms, introduce el destino cerca de390ms y completa el cruce en1,63s (antes14,24s). La duración visible conserva su reloj completo. Sin errores JS/404.

**Foco:** apertura~1,09s→0,68s, tarjeta adyacente~1,97s→0,80s y salida~0,82s→0,42s. En reposo, mutaciones repetidas del footer180/500ms→0. Veinte escenarios nativos de flechas, reversión, ráfagas de rueda, tacto y movimiento reducido en1440/390/320; simulación15FPS y regreso con foco parcial desde About. Preparación About con afiches demorados1800ms:52/25ms frente a1903/1851ms y0px de desplazamiento posterior.

**Continuidad visual:**48 capturas de ocho cruces en1440/390, incluyendo Archivo profundo, Exploraciones y descripción Wildfolk. Medidas/tipografías de copias preservadas, diferencia geométrica máxima0,016px, sin entregas vacías. Evidencia temporal: `/private/tmp/portfolio-motion-baseline/`, `/private/tmp/portfolio-motion-current/`, `/private/tmp/portfolio-motion-frames/`, `/private/tmp/portfolio-focus-interaction-qa/`, `/private/tmp/portfolio-focus-section-roundtrip/` y `/private/tmp/portfolio-about-loading-qa/`. Son mediciones en Chrome bajo las condiciones indicadas; Safari y hardware físico no comprobados.

**Regresión final:**52 muestras de las cuatro secciones, historial, último destino, lectura profunda,320/390px y movimiento reducido; pruebas adicionales con imágenes demoradas1200ms y clic durante la carga inicial en1440/390/320. La preparación del Home cancelada no sobrescribe el destino y se limpian los estados de navegación. Sin JS/404. Evidencia: `/private/tmp/portfolio-motion-final-navigation/` y `/private/tmp/portfolio-about-startup-final/`.

## Interior de proyectos · continuidad de interfaz · 11 de diciembre de 2026

Base: `d4fd20f`. Alcance: controles, metadatos, captions y cruces de los seis casos; se mantienen portadas, entregables, contenido y recorridos.

| ID | Problema | Resolución |
| --- | --- | --- |
| PI-01 | Cerrar conservaba el desplazamiento del antiguo logo y aparecía otra cruz temporal durante la carga. | Un único retorno con nombre y cierre SVG dentro del pager inferior; retirar los dos controles anteriores. |
| PI-02 | Prev/Next y metadatos coincidían a768px; los controles tenían tiempos distintos de entrada. | Tres píldoras inferiores alineadas con el foco, presentes durante todo el intercambio. Flechas44px, busy/disabled legibles y retorno cancelable durante preparación. |
| PI-03 | Etiquetas cuadradas/unidas y primer tag coloreado rompían la identidad nueva. | Cápsulas neutras separadas,28/26px, texto completo y tamaño flexible. |
| PI-04 | Tags fijos flotaban sobre otras piezas y se retiraban por un umbral arbitrario. | Metadatos dentro de la portada y salida por scroll natural, con16px sobre el pager. |
| PI-05 | Captions y final usaban anchos rígidos o títulos demasiado grandes. | Etiquetas sobre la imagen, ancho por contenido, saltos de línea y final más compacto. |
| PI-06 | Texto del resumen pasaba detrás de las barras fijas. | Contraste del papel en las bandas superior/inferior solo durante esa lectura; retirar al pasar a las portadas finales. |
| PI-07 | Visor añadía cursor/tooltip de cierre además del botón. | Cursor nativo en la ampliación y mismo SVG de cierre que el lector. |

**Verificación:** 46 muestras de controles: seis casos en320/390/768/1440px, hit tests, apertura0/180/400/800ms, siguiente/anterior, cancelación durante apertura, regreso profundo y visor.90 composiciones de etiquetas: foco, portada, captions, resumen y final de cada caso en320/390/1440px. Regresión del regreso al stack, controles estables durante el cierre y lectura de papeles claros/oscuros. Sin errores JavaScript,404 ni overflow horizontal en Chrome. Evidencia temporal: `/private/tmp/portfolio-project-controls-qa/`, `/private/tmp/portfolio-case-labels-qa/`, `/private/tmp/portfolio-case-unify-root/` y `/private/tmp/portfolio-case-reading-final/`. Safari y dispositivos físicos siguen pendientes.

## Navegación espacial y flujo por piezas · 11 de diciembre de 2026

Base: `abdb558`. Se aplica la nueva dirección y las referencias Proyectos/Proyectos-foco. Sustituye los efectos verticales y el encabezado intercambiable de las entradas anteriores.

| ID | Hallazgo | Corrección |
| --- | --- | --- |
| FL-01 | Cada sección ocultaba o reemplazaba el navegador; la activa se convertía en cierre. | Barra persistente About/Proyectos/Contacto/Archivo con selección única y clic activo estable. |
| FL-02 | Aperturas y regresos seguían relojes y ejes distintos. | Flujo horizontal compartido de1120ms, dirección por posición espacial y piezas con diferentes duraciones/desfases. |
| FL-03 | Mover una vista completa o liberar sus ventanas mostraba buffers y textos tapados. | Capturar la pose y el recorte real de cada pieza antes de liberar ventanas; raíces quietas sobre un único fondo. |
| FL-04 | Menú móvil ocultaba las secciones dentro de un panel. | Cuatro pestañas siempre visibles en una segunda fila, objetivos de44px y zona segura medida. |
| FL-05 | Conexiones, flechas y cruces del header contrariaban las referencias nuevas. | Píldoras independientes, separaciones reales y acento lima en el único destino activo. |
| FL-06 | Composición de foco y pie no coincidían con los nuevos ejemplos. | Portada4:3, tags superpuestos, título/desc al pie y pager de tres piezas con número/nombre. |
| FL-07 | About duplicaba firma/cierre; Archivo pintaba piezas recicladas detrás del navegador. | Retirar toolbar duplicado y reservar el área superior del scroller de Archivo. |
| FL-08 | El diálogo nativo ocultaba e inutilizaba el header aunque tuviera mayor z-index. | Portal temporal de los mismos nodos dentro de su top layer; restauración síncrona y animación solo en la imagen. |
| FL-09 | Firma de casos mostraba solo el logo y etiquetas móviles coincidían con Anterior/Siguiente. | Restaurar nombre personal, separar tags del pie y redondear el cierre independiente. |
| FL-10 | Clics rápidos e historial podían crear transiciones en paralelo. | Un único cruce activo, último destino en espera y rutas/historial por el mismo coordinador. |
| FL-11 | Liberar el overflow del lector congelado reiniciaba scrollTop; los pósters entrantes desaparecían hasta el final. | Conservar el contenedor de scroll y su desplazamiento; liberar únicamente ventanas internas y tratar los controles fijos respecto del viewport. |

**Verificación:** doce pares dirigidos entre secciones, estados durante el cruce y en reposo, navegación desde un caso, clic activo, solicitudes rápidas, About profundo, regreso al Archivo, Atrás/Adelante durante la apertura, rutas directas, resize durante el viaje y movimiento reducido. Chrome en320/390px y escritorio; composición del foco en cinco ventanas y18 combinaciones de seis proyectos/tres anchos móviles. Sin errores JavaScript, recursos faltantes ni overflow horizontal en estas pruebas. Evidencia temporal en `/private/tmp/portfolio-section-flow/`, `/private/tmp/portfolio-flow-qa/`, `/private/tmp/portfolio-flow-stress/`, `/private/tmp/portfolio-project-reference/` y `/private/tmp/portfolio-project-reference-titles/`. Safari y dispositivos físicos pendientes.

## Escritorio · continuidad de controles y pie · 11 de diciembre de 2026

Base: `3835e0f`. Alcance: interacciones de computadora, carrusel y composición inferior; conservar los recorridos y la distribución móvil.

| ID | Problema reproducido | Corrección |
| --- | --- | --- |
| DT-01 | Clic en flecha aplicaba opacity.35 al botón y al rectángulo SVG antes del filtro alpha24−11; ambos extremos desaparecían durante el movimiento. | Superficies opacas y flechas a contraste completo, conservando disabled/busy y guardia contra acumulación de pasos. |
| DT-02 | El cursor personalizado de13px tapaba iconos de9–18px y textos de controles. | Puntero nativo sobre comandos; cursor personalizado reservado a tarjetas/medios. |
| DT-03 | Sobre Inicio/logo se ocultaban el cursor personalizado y el nativo simultáneamente. | Al elegir cursor nativo, retirar también la clase que lo ocultaba. |
| DT-04 | El colofón quedaba14,5px por encima del centro del pager a1440px y34px a1920px. | Centro común de52px para pager, pausa y colofón. |
| DT-05 | La pausa caía sobre fotografías y perdía contraste. | Campo neutro degradado, sin interceptar puntero y coordinado con las copias de entrada/salida. |
| DT-06 | Centro de74px y lóbulos separados daban demasiado peso al pager; Abrir proyecto añadía otra píldora en foco. | Cápsula continua de148×52px, centro de44px y acción tipográfica de apertura en escritorio. |

**Verificación:** 36 muestras del carrusel a1024/1440/1920px, libre y en foco, antes y a0/80/180/360/700ms del clic. Flechas a opacidad1, fondo negro, geometría fija y cursor nativo. Pausa/pager/colofón comparten centro con diferencia menor a0,5px. Revisión de Contacto, About/capítulos, casos y visor de Archivo en1024/1440; regresión táctil a320/390/768/844. Apertura y regreso desde About en modo libre/foco sin capas remanentes ni cambios de posición. Evidencia temporal: `/private/tmp/portfolio-desktop-footer-review/`, `/private/tmp/portfolio-desktop-footer-fixed/`, `/private/tmp/portfolio-desktop-views-fixed/`, `/private/tmp/portfolio-desktop-footer-transition/` y `/private/tmp/portfolio-home-final/`.

## Auditoría integral UX/UI · 11 de diciembre de 2026

Alcance autorizado: resolver diseño, continuidad y adaptación móvil de todo el portfolio. Base funcional: `fda6cc0`; la primera parte de esta auditoría quedó guardada en `1ea77a1`. Conservar seis casos, contenido confirmado, imágenes y selección de18 afiches.

| ID | Problema comprobado | Resolución |
| --- | --- | --- |
| UX-01 | Tienda/Redes abrían opciones sin destino real. | Navegación pública limitada a las tres vistas funcionales. |
| UX-02 | Contacto terminaba con Enviar deshabilitado. | Email confirmado, acceso directo y consulta preparada por mailto; explicación explícita del envío desde la aplicación de correo. |
| UX-03 | Salir de Contacto borraba lo escrito. | Borrador y paso recordados en memoria durante la visita. |
| UX-04 | Campos pegados, revisión dispersa y Anterior fuera de pantalla a320px. | Separación, jerarquía, grilla de revisión y acciones flexibles; controles mínimos de44px. |
| UX-05 | Contacto heredaba un inset que recortaba la lectura y dependía del menú para salir. | Scroll de alto completo y cierre persistente. |
| UX-06 | Menú móvil desbalanceado y cierre que se perdía al desplazarlo. | Tres destinos, índice de proyectos en dos columnas, cierre fijo y entrada/salida breves. Escape cancela también la apertura pendiente. |
| UX-07 | Las portadas del inicio móvil se veían demasiado pequeñas y carecían de nombre/guía. | Deck mayor, centrado en el área útil; nombre activo y guía táctil. |
| UX-08 | El movimiento automático no tenía pausa explícita. | Pausar/Reanudar independiente de las tres acciones del pager; oculto con movimiento reducido. |
| UX-09 | En los casos móviles, cierre y cambio de proyecto se apretaban en la parte superior con objetivos de30px. | Cierre superior y navegación inferior de44px, también en tablet táctil/landscape. |
| UX-10 | Las etiquetas fijas tapaban piezas durante todo el caso. | Conservar al entrar y retirar después de avanzar por la portada. |
| UX-11 | Fotos de Apolo/Orfeo quedaban pequeñas dentro de cajas vacías; algunas aplicaciones sumaban bandas. | Encuadres fotográficos que llenan sus cajas, logos completos y paletas móviles con altura propia. |
| UX-12 | El final carecía de continuidad visual y duplicaba navegación. | Dos portadas de pantalla completa, labels sobre imagen, expansión desde la elegida; retirar la barra al llegar al final. |
| UX-13 | Dos columnas y márgenes grandes reducían los afiches móviles a108px. | Una columna amplia en teléfono, dos en tablet y cuatro en escritorio; captions legibles. |
| UX-14 | El filtro móvil tapaba la obra con un panel estrecho. | Panel flotante amplio, búsqueda de16px, objetivos cómodos y cierre visible. |
| UX-15 | El visor móvil perdía ancho por las flechas laterales. | Imagen de288/358px a320/390px, flechas inferiores y swipe de un dedo que respeta pinch zoom. |
| UX-16 | Rotar Archivo devolvía al inicio o a otro afiche. | Guardar la ubicación antes del reflujo y mientras se asienta; restaurar pieza/fracción. |
| UX-17 | El About móvil obligaba a recorrer escenas fijadas al viewport. | Lectura vertical natural con composición propia; mantener estudio V4 de escritorio. |
| UX-18 | No había acceso rápido a capítulos ni acciones en las imágenes de About. | Índice opcional, fotos ampliables, trabajos enlazados y CTA final a Contacto. |
| UX-19 | La intro móvil de About permanecía oculta hasta920ms y se anticipaba el título siguiente. | No retirar capas en flujo natural; mover la porción realmente visible de cada pieza. |
| UX-20 | Faltaba salto al contenido y sin JavaScript solo aparecía un aviso de prototipo. | Salto contextual de teclado y selección estática de seis trabajos con contacto. |
| UX-21 | Los botones de error heredaban texto negro sobre superficie negra. | Contraste y objetivos consistentes con el resto de acciones. |

**Pruebas:** 30 recorridos de seis casos en cinco tamaños, seis recorridos táctiles adicionales, expansión desde las portadas finales, cierre y movimiento reducido. Home en320/390/768/844 y pausa real en320/390/1440; foco, metadatos y regreso desde menú. Contacto y borrador revisados en320/390/768/1024/1440, sin enviar correos de prueba. Archivo con selección18, Cine7, búsqueda, vacío/reset, swipe táctil real, resize y lectura reducida; rotación conserva el afiche y la fracción con desviación máxima de0,11 puntos porcentuales. About: 24 composiciones de ocho capítulos,16 comprobaciones de apertura/retorno/historial, imágenes, proyectos y Contacto, cinco poses del puente móvil corregido, rotación y navegación reducida. Versión sin JavaScript comprobada a320px. Sin errores JavaScript, recursos faltantes ni overflow horizontal en Chrome.

**Evidencia temporal:** `/private/tmp/portfolio-case-final-qa/`, `/private/tmp/portfolio-case-coarse-qa/`, `/private/tmp/portfolio-home-final/`, `/private/tmp/portfolio-home-motion/`, `/private/tmp/portfolio-shell-final/`, `/private/tmp/portfolio-archive-ux-final/`, `/private/tmp/portfolio-design-about-audit/`, `/private/tmp/portfolio-about-integration-qa-fixed/`, `/private/tmp/portfolio-about-entry-diagnostic-fixed/` y `/private/tmp/portfolio-design-final-check/`.

**Límites de la verificación:** Safari, VoiceOver y hardware físico no comprobados en esta sesión. Correo abre el cliente del visitante; no es un servicio de entrega por servidor. Tienda y Redes necesitan sus URLs reales antes de reincorporarse; no quedan acciones vacías en la navegación pública.

## Botones y hovers GOOEY.14 · 10 de diciembre de 2026

Base: `26cd15f`. Alcance: controles e integración con las transiciones existentes. Se conserva el recorrido About V4, las seis portadas, la física del loop, los entregables y la selección de 18 piezas del Archivo.

| ID | Hallazgo durante la adaptación | Corrección |
| --- | --- | --- |
| GI-01 | La regla antigua de hover escalaba el botón completo. | Deformar solo la superficie; el objetivo y el texto mantienen su geometría. |
| GI-02 | El menú móvil heredaba el desplazamiento horizontal del escritorio. | Restablecer posición y medir la superficie dentro del panel móvil. |
| GI-03 | A 601px, abrir Tienda ensanchaba su grupo y empujaba los últimos destinos fuera de pantalla. | Desplegable absoluto en escritorio, medidas compactas y espacio para el círculo separado. |
| GI-04 | Descendientes SVG con visibility visible atravesaban el footer oculto en About/Contacto. | Ocultar la superficie mediante display cuando la raíz está oculta, conservando las copias de transición. |
| GI-05 | El fondo del formulario se posicionaba respecto de toda la página y tapaba el texto. | Contenedor relativo y controles encima de su superficie; objetivos de al menos 44px. |
| GI-06 | El estado activo anterior pintaba un rectángulo sobre el nuevo botón de Contacto. | Retirar el fondo heredado; el SVG define la superficie activa. |
| GI-07 | Las flechas del visor heredaban texto negro y forma cuadrada. | Píldoras con flechas blancas y objetivos de 44px. |
| GI-08 | Escape después de la transformación del botón, pero antes de crear la página, dejaba el estado pendiente. | Restablecer también la navegación cuando se cancela desde el home. |
| GI-09 | Los targets ResizeObserver de acciones desmontadas quedaban retenidos. | Registrar y liberar los targets de cada grupo; abortar listeners al destruir la interfaz. |

**Verificaciones:** menú superior en 601, 768, 1024 y 1440px; menú móvil a 390px; Contacto, casos, filtros y visor a 320 y 1440px. Vuelta completa de seis proyectos y anillo 2–6→1, flecha anterior, estados deshabilitados al asentar, +/×, teclado y apertura/cierre de About, Contacto y Archivo. Hover inferior monocromático. Sin desplazamiento del objetivo al hacer hover; superficie del formulario y submenús coincidente con su contenedor. Rutas directas, cancelación antes y durante la carga, foco visible, movimiento reducido y ausencia de IDs duplicados. Evidencia temporal en `/private/tmp/portfolio-gooey-root-qa/`, `/private/tmp/portfolio-gooey-final-qa/`, `/private/tmp/portfolio-gooey-qa-agent/` y `/private/tmp/portfolio-gooey-qa-agent-diag/`. Safari y dispositivos físicos pendientes.

## Auditoría del recorrido About · 8 de diciembre de 2026

Base: `dc5fef9`. Revisión de fotogramas intermedios, lectura en ambos sentidos, ruedas rápidas, touch, historial y cambios de tamaño. Se conserva la secuencia V4, contenido, identidad y controles.

| ID | Problema reproducido | Corrección aplicada |
| --- | --- | --- |
| AB-01 | Las fotos de Exploraciones invadían sus captions entre 5 y 22px durante la entrada. | Foto y etiqueta se desplazan dentro de la misma figura; el recorte y el parallax quedan dentro del área de imagen. La etiqueta aparece con la pieza. |
| AB-02 | El retrato móvil pisaba hasta 14px del párrafo todavía visible. | Completar la salida del texto antes de que la foto alcance su área; crecimiento medido con el espacio real disponible. |
| AB-03 | Quedaban tiras de glifos al desplazar párrafos completos por máscaras. | Máscaras por línea en los títulos y desplazamiento corto con opacidad para el cuerpo de texto. |
| AB-04 | El parallax podía superar el margen cubierto por el escalado, exponiendo bandas de fondo. | Acotar el desplazamiento a la altura real de cada imagen y a su margen de ampliación. |
| AB-05 | A 1920×600 algunos títulos empezaban detrás de la firma. | Medir el borde inferior de la toolbar y reservarlo en títulos, retrato y ventanas; calcular cada ventana después de su encabezado. |
| AB-06 | El umbral móvil de 760px cambiaba bruscamente de lógica al variar el alto del navegador. | Elegir lectura natural por el espacio real necesario. El recorrido animado funciona a 375×667 y 390×740 sin cambiar de modo al mover la barra del navegador. |
| AB-07 | Cambiar entre lectura animada y natural devolvía Wildfolk a Apolo. También se perdía el capítulo si el flujo ya había cambiado de ancho antes de medir. | Conservar pieza, fase y fracción pintadas; registrar la ubicación natural antes del reflujo y restaurarla en el modo de destino. Los destinos desde lectura natural caen en una pausa con la pieza completa. |
| AB-08 | Atrás/Adelante dentro de un mismo capítulo perdía hasta 3384px y volvía de cine a fotografía. | Ubicación por entrada de historial, memoria inmediata y guardado limitado a dos veces por segundo; conservar también la posición al recargar. |
| AB-09 | La velocidad del contenido cambiaba al terminar un puente. | Entrada y salida del progreso interno con velocidad cero junto al puente, manteniendo el tramo central. |
| AB-10 | Cerrar una galería movía todas sus piezas como una ventana única. | Cada pieza pintada sale por separado, conservando su porción visible, coordenadas y matrices; excluir el buffer. |
| AB-11 | Los descendientes congelados podían pintar a través de visibility:hidden; quedaban imágenes y rectángulos de fondo en el cierre. | Retirar el buffer por opacidad y asignar el fondo a una sola superficie neutra fija. |
| AB-12 | Cambiar a movimiento reducido podía dejar filas de texto con la transformación/opacidad de su animación anterior. | Limpiar también cuerpos de filas, líneas, etiquetas y figuras; todo queda legible en flujo natural. |
| AB-13 | Cada tarjeta de Mi trabajo repetía la reserva inferior, formando bandas vacías al pasar de imagen y dejando el progreso sobre la foto siguiente. | Reservar el área de progreso una sola vez en la ventana y ajustar el paso a su altura útil. |

**Validación:** 32 poses de ocho capítulos en cuatro tamaños, siete puentes en ambos sentidos, progreso 0–100 y rutas/aliases. Muestreo adicional de 126 posiciones de intro y 198 posiciones de raíles en seis tamaños entre 320 y 1920px: sin cruce del retrato con texto/controles, sin captions tapados ni bandas de fondo del parallax. Cuarenta composiciones en ocho tamaños; lectura natural y movimiento reducido. Rueda real rápida y reversa, gesto táctil, rotación 390×844→844×390→390×740, historial inmediato antes del guardado, recarga y frecuencia de escritura limitada. Cierre desde raíles parciales y puentes con buffers excluidos, matrices preservadas y figuras independientes. Sin errores JavaScript ni recursos faltantes en Chrome. Evidencia temporal: `/private/tmp/portfolio-about-audit-regression/`, `/private/tmp/portfolio-about-audit-layout/`, `/private/tmp/portfolio-about-audit-input/` y `/private/tmp/portfolio-about-pieces/`. Safari, VoiceOver y dispositivos físicos pendientes.

## Auditoría del loop y aperturas · 8 de diciembre de 2026

Base: `46c3cd4`. Alcance: entrada del inicio, loop libre, foco, índice, flechas, arrastre, progreso y apertura/cierre de casos. Conservar cámara y composición, seis portadas, interfaz monocromática y selección del Archivo. Las correcciones siguientes están implementadas; las propuestas de rendimiento del final necesitan medición antes de otro cambio.

| ID | Prioridad | Inconsistencia comprobada | Corrección aplicada |
| --- | --- | --- | --- |
| LP-01 | Alta | Todas las tarjetas compartían el mismo desplazamiento, sin respuesta local. | Cada tarjeta amortigua su posición y apertura por separado, con respuesta de 45–159ms según cercanía. Sin rebotes ni deformación. |
| LP-02 | Alta | Siguiente desde 0 terminaba en .85 por usar el límite de la rueda libre. | Flechas y teclado tienen destinos enteros desde la tarjeta visible; la rueda conserva su propio límite. |
| LP-03 | Alta | Durante un salto del índice se consumían flechas sin actuar, y cierre/viaje/apertura se acumulaban. | Cierre y viaje concurrentes; una acción explícita puede redirigir el salto. Solo se enfoca el destino. |
| LP-04 | Alta | El índice reaparecía al 21% de opacidad en medio de un cambio de foco. | Su visibilidad depende del estado de foco, separada de las escalas de las dos tarjetas. |
| LP-05 | Alta | La entrada sumaba tiempo de física limitado por FPS: 3,1s nominales podían convertirse en 4,7s a 20fps. | Reloj de animación separado: 1,35s de tarjetas, 200ms de interfaz y 200ms de controles; pausa al ocultar la pestaña. |
| LP-06 | Alta | Un dibujo sin dt podía borrar el desfase local y producir un salto al elegir otro proyecto. | Conservar poses pintadas; ajuste inmediato explícito solo al restaurar/fijar coordenadas o con movimiento reducido. |
| LP-07 | Alta | La portada podía expandirse desde la pose ideal en vez de la tarjeta que se veía. | bounds utiliza la pose renderizada; Abrir espera el asentamiento visual. |
| LP-08 | Alta | Resize dentro de una sección medía controles ocultos y dejaba mal encuadrado el foco al volver. | Diferir medición hasta tener el shell visible y resolverla antes de dibujar el regreso. |
| LP-09 | Media | Arrastrar 10px o 300px producía la misma acción; pan-y podía cancelar el gesto. | Arrastre libre proporcional a distancia, eje fijado al superar el umbral, foco por pasos y pinch zoom disponible. Un arrastre no abre un caso. |
| LP-10 | Media | Autoavance ignoraba teclado/menús y podía reanudarse a velocidad plena al volver. | Pausa por lectura de teclado o desplegable y nueva espera/rampa al regresar de una sección. |
| LP-11 | Alta | Preparar una portada podía ocultar el origen antes de decodificar su copia. | Mantener tarjetas y navegación durante preparación; cancelación visible si tarda. Cubrir el origen antes de renderizar el lector. |
| LP-12 | Alta | Apertura encadenaba expansión, preparación, corrección fija de 160ms y revelado. | Preparación durante expansión; corrección solo si cambia la geometría y revelado de 160ms. |
| LP-13 | Alta | Historial rápido dejaba wash, portada y cierre huérfanos de la transición anterior. | Cancelar y limpiar la transición reemplazada antes de registrar la siguiente. |
| LP-14 | Alta | document.fonts.ready podía mantener la apertura esperando indefinidamente. | Espera de fuentes limitada a 250ms; conservar error real de decodificación del encabezado. |
| LP-15 | Media | Se calculaban matrices idénticas y se esperaban 41 instancias del pool tras preparar las seis portadas. | Caché de poses por dibujo; decodificación DOM solo de la franja cercana, conservando las seis fuentes listas. |
| LP-16 | Media | Flechas parecían disponibles durante asentamiento y el control + conservaba título de Cerrar foco. | Estado ocupado y flechas deshabilitadas durante el paso; nombre/título correcto del control y máximo inicial de seis proyectos. |

**Validación:** Chrome en 320, 375, 390, 768, 1024 y 1440px; vuelta completa de seis pasos, progreso por posición, ráfaga sostenida y reversión, índice redirigido, arrastre táctil corto/largo, pausa por teclado/menú, movimiento reducido y resize dentro de Archivo. Entrada medida 1749ms a ritmo normal y 1789ms con reloj de 20fps. Ráfaga de tres segundos: cuatro pasos asentados, sin cola; arrastre de 45/170px: .22/.84 tarjetas. Desplazamientos de tarjetas distintos durante el mismo gesto; índice con opacidad 0 durante toda la entrega de foco. Elegir destino durante movimiento conserva el fotograma (0px de salto). Diferencia entre bounds y tarjeta real menor a .02px en los tamaños probados.

**Apertura de casos:** prueba con decodificación de copia demorada 500ms conserva el origen y ofrece cierre. Entrada cálida medida en ~889ms, entrega portada/encabezado 0px. Historial Apolo→Orfeo a 100ms ya no deja capas (antes quedaban una de cada tipo). Comprobados fuentes que no resuelven, cancelación tardía, error de imagen, acceso directo y móvil con movimiento reducido. Sin errores JavaScript ni recursos faltantes. El build se genera correctamente. Evidencia temporal en `/private/tmp/portfolio-loop-audit/`, `/private/tmp/portfolio-loop-edge-audit/` y `/private/tmp/portfolio-project-entry-fixes/`.

**Mejoras y revisiones pendientes, por prioridad:**

1. **Sensación física en dispositivos reales:** Safari/iOS, trackpad, rueda y Android. Validar sensibilidad y parada con gestos reales antes de ajustar otra vez los umbrales. La emulación no reproduce toda su inercia.
2. **Red móvil y caché vacía:** las seis portadas suman aproximadamente 1,04MiB; El Armado es la mayor (~376KiB). Evaluar variantes responsive de portada para teléfono, conservando originales y encuadres, y medir primera pintura en red real.
3. **Coste de la expansión:** perfilar animación de left/top/width/height en equipos modestos. Evaluar un traslado/escala por transform solo si reduce el coste sin romper proporción, encuadre, resize ni entrega al encabezado.
4. **Pool y frames detrás de vistas:** medir memoria de las 41 instancias y el heartbeat del home bloqueado. Evaluar overscan adaptable y suspensión completa; antes garantizar retorno, resize, historial y ausencia de reciclado visible en pantallas muy anchas/bajas.
5. **Lectores de pantalla:** recorrer índice, progreso, estado ocupado y cambio de contexto con VoiceOver/NVDA. Conservar el orden y el foco de teclado ya probado.

## Alcance y decisiones vigentes

- Archivo, actualizado el 8 de diciembre: solo 18 pósters elegidos por Santiago (#001, #002, #003, #004, #005, #006, #011, #038, #040, #041, #044, #045, #046, #050, #052, #056, #058 y #066). Grilla, búsqueda y visor comparten la selección; filtros temáticos sin categorías vacías. Conservar apertura escalonada, controles posteriores, autoavance y referencias originales. La entrada se anima por figuras visibles, sin máscara común ni movimiento del bloque que recorte las imágenes; conservar la entrega exacta al loop. Cerrar invierte el recorrido: controles primero, piezas hacia abajo, stack desde arriba y navegación al final. También invertir la entrada viva al interrumpir con Escape o Atrás.

- Revisión del 6 de diciembre: interfaz monocromática, incluidos botones, menús, firma, etiquetas, estados y transiciones. El color pertenece a los trabajos y sus paletas; no filtrar las imágenes. Comprobados 43 estados en Chrome a 1440×900 y 390×844, sin errores de consola, recursos faltantes ni overflow horizontal. Safari y dispositivos físicos pendientes.

- Inicio con seis proyectos: Apolo Studios, Orfeo, OLAS, Club de Economía, El Armado y Wildfolk. Loop libre y modo foco son dos comportamientos distintos.
- Apertura y cierre de proyecto mediante la misma portada: expansión hasta el encabezado y regreso a la tarjeta. Sin pantalla intermedia de color y logo.
- Los seis recorridos son finitos. Comparten portada, paleta/aplicación y ficha breve; la exposición y la selección de entregables varían según el proyecto. Club no necesita una grilla artificial para parecer más largo.
- Sobre mí incorpora retrato y textos por separado mientras salen las tarjetas, sobre un fondo neutro fijo; cerrar invierte el recorrido por piezas. Tiene ocho escenas ligadas al scroll según el estudio V4, interfaz monocromática, firma, cierre y progreso persistentes.
- Contacto usa formulario guiado. Tienda y Redes conservan sus destinos pendientes. Archivo abre directamente la grilla mixta de pósters y fotos, sin vista fotográfica separada.
- No reintroducir Sandbox, Librería, gustos ficticios, descargas de piezas de clientes, carruseles internos antiguos, fuentes de prueba ni créditos retirados.
- Conservar Albert Sans en la interfaz; Albert Sans en OLAS/Club y Grenze Gotisch + Inter Medium en Wildfolk. No inventar las fuentes empleadas en otros proyectos.

## Correcciones de esta pasada

| ID | Problema comprobado | Corrección | Archivo |
| --- | --- | --- | --- |
| DA-01 | Pósters conservaba «Carrie» en el campo al reabrirse, pero la grilla volvía a todos los afiches. | Inicializar búsqueda y densidad desde el mismo estado, antes de construir la grilla. | `index.html`, `assets/scripts/poster-wall.js` |
| DA-02 | En Contacto, avanzar o retroceder eliminaba el control enfocado y podía conservar la posición de scroll del paso anterior. | Llevar el foco al encabezado del nuevo paso y reiniciar el scroll del formulario, sin un desplazamiento adicional de foco. | `index.html` |
| DA-03 | En móvil, Contacto mostraba un Cerrar suelto encima de su tira de navegación. | Retirar el `!important` antiguo que forzaba a mostrar el cierre genérico. Mantener el cierre propio de cada vista. | `css/mobile.css` |
| DA-04 | Apolo, Orfeo y El Armado rotulaban «Tipografía» sobre fechas, lugar o rol. | Usar «Proyecto» en esas tres fichas; conservar «Tipografía» donde sí se muestra una fuente. | `index.html` |
| DA-05 | A 320 px, el nombre expandido de Anterior en El Armado cruzaba las etiquetas superiores. | Reservar una segunda fila a altura fija para las etiquetas, incluso con foco de teclado y nombres largos. | `css/wildfolk-case.css` |
| DA-06 | La ruta heredada `/project.html?p=wildfolk` caía en el home en vez de abrir Wildfolk. | Incorporar la redirección específica antes de la genérica, igual que para los otros cinco casos. | `vercel.json` |
| DA-07 | Una búsqueda sin resultados conservaba la altura de las tres bandas anteriores y dejaba un recorrido vacío. | Reiniciar altura y período del loop en el estado vacío; usar «1 columna» en el contador singular. | `assets/scripts/poster-wall.js`, `index.html` |
| DA-08 | El foco del carrusel dibujaba un marco negro alrededor de todo el viewport. | Quitar el contorno del escenario y mostrar el foco de teclado sobre el control de navegación, conservando el foco visible de botones. | `index.html`, `css/focus-loop.css` |
| DA-09 | En Sobre mí, al pasar de `clip-path:url(...)` a `none`, los títulos con z-index propio escapaban de su escena y seguían encima del portal siguiente. Reproducido en «Mi trabajo» y «Gustos». | Contexto de apilamiento permanente por escena y orden ascendente explícito. La máscara cubre todo el contenido saliente como una sola capa. | `assets/scripts/about-journey.js`, `css/about-journey.css` |
| DA-10 | El borde de controles y un outline exterior separado producían dobles recuadros en varias vistas. | Foco de 2px interior y del color del texto; el escenario refuerza el anillo de progreso existente. Conservar señal visible de teclado. | `index.html`, `css/mobile.css`, `css/focus-loop.css`, `css/about-journey.css`, `css/wildfolk-case.css`, `css/section-load.css`, `css/poster-wall.css` |
| DA-11 | Archivo reservaba una franja superior para Cerrar y no disponía de un margen para una cruz independiente. | Scroll de alto completo; márgenes laterales con reserva de safe area y cierre accesible de 44px dentro del margen izquierdo. Foco inicial en la sección y primer Tab al cierre. | `css/poster-wall.css`, `index.html` |
| DA-12 | Faltaban referencias estables y filtros para indicar qué afiches retirar. | 67 números permanentes asociados al ID, títulos en grilla/visor y panel de categorías/búsqueda con estado conservado. | `index.html`, `assets/scripts/poster-wall.js`, `css/poster-wall.css` |
| DA-13 | La apertura separaba momentos o movía proyectos y navegación rígidamente al mismo tiempo. | Proyectos primero, navegación fundida durante la llegada de columnas y controles al terminar. Recorte y desplazamiento base de grilla coordinados, con fill:both en retrasos. | `index.html`, `css/poster-wall.css` |
| DA-14 | El área transparente del contenedor de Filtrar interceptaba clics sobre fotos en móvil. | Solo summary y panel reciben puntero; la zona sin contenido deja pasar el clic. Filtro desplazado al margen derecho. | `css/poster-wall.css` |
| DA-15 | La copia visual incluía Cerrar de una página oculta porque solo se comprobaba el display propio del botón. | Excluir ancestros hidden y elementos sin rectángulos de layout. Verificado en Archivo y Sobre mí. | `index.html` |
| DA-16 | La máscara horizontal de entrada cortaba las primeras imágenes de columnas con bases negativas. | Entrada individual de figuras visibles, página transparente, buffer oculto y distancias por columna con retrasos por fila. Entrega sin cambiar scroll ni bases. | `index.html`, `css/poster-wall.css` |

## Revisión por pantalla

### 1. Inicio y entrada de tarjetas

**Conservar:** pantalla inicial limpia, entrada lateral una sola vez por visita, interfaz después de las tarjetas y scroll disponible al terminar la entrada. La vuelta desde una vista no debe repetir la entrada inicial.

**Revisado:** distribución de home en 320, 390, 768, 1024, 1440 y 1920 px; límites de navegación e índice; ausencia de scroll horizontal. Los seis covers están disponibles.

**Pendiente:** medir carga en red móvil real y con caché vacía, especialmente la llegada de covers en pantallas de alta densidad. Verificar en Safari y en un teléfono físico que el viewport no salta al ocultarse la barra del navegador. No cambiar la cámara o el ritmo por una diferencia exclusiva de la emulación.

### 2. Loop libre, foco e índice

**Conservar:** movimiento continuo fuera de foco; navegación por pasos en foco; seleccionar una tarjeta primero enfoca y abrir requiere la acción posterior. Un desplegable no debe mover el proyecto seleccionado. El progreso representa la posición real del loop.

**Revisado el 8 de diciembre:** ver LP-01–LP-16. Flechas enteras, movimiento local, índice sin destellos, foco sostenido y reversible, arrastre proporcional, progreso, lectura por teclado y geometría al volver de una sección. La entrada usa tiempo real independiente de FPS.

**Pendiente:** pruebas con trackpad físico, rueda convencional y gestos táctiles reales. La emulación comprueba estados y cambios, pero no reproduce toda la inercia de esos dispositivos. Antes de volver a ajustar la sensibilidad, registrar dirección, magnitud, silencio entre gestos y proyecto de origen/destino.

### 3. Navegación global, menús y cursor

**Conservar:** una sola firma con el logo; navegación de tiras; Proyectos siempre disponible; abrir un desplegable cierra el otro; Fotografía con candado. No tratar un destino pendiente como un enlace funcional.

**Corregido:** cierre móvil duplicado de Contacto y separación de controles de proyecto en 320 px.

**Pendiente de contenido:** URL de Gumroad, destinos de Freebies/Mockups y URLs de Instagram, LinkedIn y Behance. No completar con perfiles supuestos. Los botones pendientes ya lo informan; decidir más adelante si conviene simplificar su presencia mientras no tengan destino.

**Pendiente de revisión:** contraste de foco y cursor sobre todos los fondos de mockups, objetivo táctil de controles pequeños y navegación completa con lector de pantalla. No volver a `difference` ni sumar contornos o colores por cada imagen.

### 4. Apertura, cambio y cierre de proyectos

**Conservar:** la foto de portada se convierte en el encabezado real, sin sustituirla por otro encuadre. Cerrar hace el recorrido inverso. No mostrar el home debajo de vistas que deberían cubrirlo; Sobre mí sí lo revela durante su salida descendente.

**Revisado el 8 de diciembre:** origen visible durante preparación, lector preparado bajo la expansión, entrega geométrica exacta, error/cancelación, espera acotada de fuentes e historial rápido sin capas huérfanas. Se conservan los entregables y la composición de los casos.

**Pendiente:** capturas de fotogramas intermedios con red lenta, cambio de tamaño durante la transición y navegación muy rápida en Safari. Revisar también Atrás/Adelante al interrumpir una apertura. Si aparece un salto, corregir la sincronización de las capas y la decodificación antes de cambiar duraciones o agregar loaders.

### 5. Apolo Studios

**Presentación vigente:** cuatro colecciones confirmadas —Everywhere, Circles, Sahara y Menorca—, firmas y video de Menorca. Rol confirmado: cofundador y director creativo, 2024–2026.

**Corregido:** rótulo Proyecto en la ficha final.

**Falta real:** exportación maestra del video de Menorca. El archivo publicado parte de **576 × 324 px** y se pixela a todo el ancho de escritorio. Hace falta una fuente de mayor resolución; agrandarlo por software no recupera detalle. Conservar reproducción automática, loop, silencio y ausencia de controles.

**Para una siguiente selección:** confirmar qué imágenes representan mejor cada drop, qué fotos de prendas necesitan reemplazo y si se mostrarán conceptos adicionales. Los cuatro drops actuales son el alcance confirmado: no considerar otros dos como una entrega faltante obligatoria. URL oficial para un eventual acceso externo.

### 6. Orfeo

**Presentación vigente:** Viamonte, Talcahuano y Lavalle, detalles de prendas, firmas y sellos. Conservar la asignación actual de fotografías y las menciones personales retiradas.

**Corregido:** rótulo Proyecto sobre el rol, lugar y año.

**Pendiente opcional de calidad:** originales superiores a **800 px** de las seis fotos de prendas y los sellos si se busca un zoom con más detalle. La ampliación debe respetar la resolución disponible.

**Pendiente de contenido:** si se quiere mostrar también el trabajo audiovisual y web mencionado en la descripción, hacen falta un clip/exportación y capturas o URL del sitio. No sumar un mockup genérico como si fuera una entrega real. URL oficial de la marca si se recupera ese acceso.

### 7. OLAS Di Tella

**Presentación vigente:** pins, aplicación de Instagram, afiche, sticker y lapiceras. Albert Sans en la ficha. Conservar la pieza de lapiceras a doble ancho y los verdes de la marca.

**Pendiente opcional de calidad:** afiche maestro superior a **800 × 1132 px** para ampliar. Los mockups actuales cuentan con derivados mayores.

**Pendiente de contenido:** URL oficial confirmada. Distinguir las aplicaciones mostradas en mockup de una producción física si no está confirmada; no agregar métricas o resultados de campaña.

### 8. Club de Economía — UTDT

**Presentación vigente:** mockup de teléfono, paleta, aplicación y ficha de Albert Sans. El recorrido corto y sin grilla responde a la referencia aprobada: **no es un faltante**.

**Sin falta bloqueante de assets.** Hay material de redes y una prueba de movimiento conservados fuera de esta selección; revisarlos solo si aportan una entrega distinta y autorizada. No agregar fotos al preview del home: se mantiene la portada sola.

**Pendiente de contenido:** URL oficial verificada y decisión sobre qué piezas de comunicación reales justificarían ampliar el recorrido. Evitar repetir el mismo logo en múltiples soportes solo para alargarlo.

### 9. El Armado

**Presentación vigente:** ilustración, variante monocroma, firma y pieza de historias; logo hueso y material aprobado de la segunda edición.

**Corregido:** rótulo Proyecto y solape de navegación expandida con metadatos a 320 px.

**Pendiente opcional de calidad:** original de ilustración superior a **760 × 754 px** si se quiere más detalle al ampliar. Las variantes descartadas históricas eran pequeñas; no recuperarlas sin una nueva selección y exportaciones mayores.

**Pendiente de contenido:** URL oficial de Instagram si se incorpora un enlace. Mantener la descripción breve; no reintroducir párrafos sobre proceso cuando el recorrido prioriza la entrega.

### 10. Wildfolk

**Presentación vigente:** línea de logo negro, mockups de latas, personajes, etiquetas, posavasos y lata aplastada de la referencia más reciente. Grenze Gotisch en título e Inter Medium en texto/subtítulo.

**Sin falta bloqueante de assets.** Conservar la identificación de marca ficticia y la nota de exploración asistida por IA. No recuperar la exploración anterior ni atribuir producción o resultados comerciales.

**Pendiente curatorial:** revisar a escala real si cada mockup aporta información distinta y si los nombres de variedades/piezas están completos y consistentes. Los textos explicativos nuevos deben provenir de información confirmada, sin ampliar la historia de la marca por cuenta propia.

### 11. Sobre mí

**Actualización V4, 8 de diciembre:** el interior pasa a ocho escenas con la distribución del estudio entregado, adaptadas al contenido existente. Se retiran el raíl horizontal y los portales SVG anteriores. Puentes verticales de .62 viewport, retrato expansivo, texto enmascarado, imagen/filas de contexto, disciplinas y trabajos por pasos; exploraciones conserva fotografía, música y cine/libros. Los raíles dejan pausas para ver cada pieza entera. El cierre incorpora el símbolo original y vuelve a Proyectos.

**Contenido y continuidad:** tres trabajos, ocho intereses y dos credenciales reales; sin textos ficticios ni importación del prototipo completo. La entrada/salida por piezas conserva su reloj y captura las nuevas ventanas con sus recortes y poses internas. Los ocho destinos y aliases anteriores funcionan; el progreso es continuo y se conserva el capítulo al cambiar de tamaño/modo. Lectura natural completa con movimiento reducido y ventanas bajas. Tipografías acotadas por alto/ancho; retrato lineal reducido para compartir el primer encuadre con el título.

**Validación V4:** ocho escenas en 1440×900, 390×844, 768×1024 y 1024×650; pasos inicial/medio/final de cada rail, siete puentes sin huecos, reversión rápida de scroll, progreso 0–100, nueve rutas/aliases y cambio de modo conservando capítulo. Revisión adicional de 30 composiciones entre 320×760 y 1920×600, sin textos cortados ni solapes con controles; lectura natural a 1024×500 y reducida a 320×568. Cierre desde las siete escenas posteriores conserva geometría y matrices; ventanas mantienen sus buffers recortados. Las 33 muestras de apertura/salida previas y la regresión de loop/Archivo en cinco tamaños siguen pasando. Sin errores JavaScript ni recursos faltantes. Evidencia temporal: `/private/tmp/portfolio-about-v4/`, `/private/tmp/portfolio-about-v4-final/` y `/private/tmp/portfolio-about-pieces/`. Safari/dispositivos físicos pendientes.

**Corrección posterior del 8 de diciembre — retirar el bloque:** la primera versión trasladaba las copias completas y mantenía fondos opacos, por lo que About seguía entrando como una hoja. Ahora las dos raíces se quedan inmóviles y transparentes. Un fondo neutro fijo cambia de blanco a gris; tarjetas, retrato y textos tienen sus propios movimientos. El texto recorre un tramo corto y escalonado dentro de su posición de lectura. Se conservan cámara, contenido, recorrido interior y controles.

**Continuidad por piezas:** movimientos individuales con translate/opacity, sin reescribir matrices ni reparentar fotografías. Raíl, puente y máscaras mantienen la pose congelada. Al cerrar un portal, retirar las capas inferiores antes de que el fondo superior se vuelva transparente evita que vuelvan títulos o fotos de la escena anterior. Caption de foco sale con las tarjetas. Hint y chrome se coordinan al final de la llegada y al comienzo de la salida.

**Validación:** 33 muestras en 1440×900, 390×844 y 1024×500, raíces sin translate y fondo transparente en todos los fotogramas, matriz de cada tarjeta intacta y textos sin solapes. Entrega de retrato/título/toolbar/progreso menor a .5px y .01 de opacidad. Los efectos comparten endTime de 1120ms para invertir también los que ya terminaron su tramo visible. Escape tardío a 980ms y repetido, cierre durante portal, IDs/scroll conservados, resize, Atrás/Adelante y retorno interrumpido, ruta directa, Contacto y movimiento reducido a 320×568. Sin errores JavaScript ni recursos faltantes. Evidencia: `/private/tmp/portfolio-about-pieces/`.

**Actualizado el 8 de diciembre — un mismo espacio:** Sobre mí entra desde arriba y la vista anterior baja; cerrar invierte el recorrido, devolviendo Proyectos desde abajo. Cruce de 880ms y controles de 160ms al final (al inicio al cerrar), con curvas inversas. Se retiran fundido lateral, intro adicional de 850ms y cierre descendente anterior. El contenido y sus cinco capítulos se conservan.

**Continuidad:** copias exteriores inert, sin transformar el scroller vivo. Scroll, sticky, toolbar, base de lectura natural y máscaras congelados en el fotograma de salida. IDs de clipPath remapeados y referencias locales, sin colisiones ni pérdida del portal al desmontar About. Escape/Atrás durante la entrada invierten los efectos vivos; historial nuevo durante un retorno espera el cruce antes de entrar al destino. Resize y movimiento reducido limpian efectos y capas.

**Validación del 8 de diciembre:** 36 muestras de entrada/salida en 1440×900, 390×844 y 1024×500; diferencia del borde compartido menor a .0001px y entrega de retrato/texto/controles menor a .5px. Cierre en mitad del primer portal preserva scroll, controles y máscaras. Comparación síncrona del rail, paneles e imágenes sin cambios de geometría, opacidad o filtro al congelar. Reversión, Escape repetido, resize a 768×1024, Atrás/Adelante (incluido retorno activo), enlace directo a Mi trabajo, lectura reducida a 320×568 y acceso desde Contacto. Sin errores JavaScript ni recursos faltantes. Evidencia temporal: `/private/tmp/portfolio-about-space/` y `/private/tmp/portfolio-about-space-geometry/`. Safari y dispositivos físicos pendientes.

**Actualizado el 4 de diciembre — apertura:** retirada la hoja verde ascendente. La vista anterior permanece durante la preparación real de las imágenes y se funde hacia el retrato sobre gris, con una salida lateral de 16px. Sin corredor ni mínimo artificial. El cierre sigue descendiendo. Copia temporal inert sin IDs ni inicializadores del logo; conserva estilos, valores y scroll. Los desplegables solo modifican la navegación real.

**Validación de apertura:** Chrome 1440×900 y 390×844, fotogramas intermedios, menú móvil abierto, rutas directa y desde Contacto, Atrás/Adelante, Escape durante preparación y movimiento reducido. Limpieza completa de la copia y conservación de geometría/tipografía de la interfaz saliente. Sin errores de consola ni recursos faltantes. Evidencia temporal en `/private/tmp/portfolio-about-opening/`. Safari y dispositivos físicos pendientes.



**Actualizado el 4 de diciembre — versión experimental:** selección de tres facetas (Apolo, Wildfolk y fotografía de Zapallar), en lugar de repetir todo el catálogo. La última foto de trabajos se convierte en la primera de Gustos; tres grupos laterales de Fotografía, Música y Cine y libros conservan las ocho piezas existentes. Descripción personal más breve, credenciales compactas y final con fotografía propia y regreso a Proyectos.

**Validación de esta versión:** 26 capturas de lectura en 320×568, 390×844, 1024×650 y 1440×900. Prueba real de oclusión de los cuatro portales en ambos sentidos en 390×844, 768×1024, 1440×900 y 1920×1080; 782 frames adicionales de continuidad, fotografía compartida con desviación inferior a 1px en sus dos capas, reversión rápida, rutas, resize entre lectura dirigida y natural, cierre por teclado y repetido, CTA final, limpieza y apertura posterior de Contacto. Movimiento reducido conserva los cinco capítulos en flujo. Sin errores JavaScript ni recursos faltantes.

**Correcciones durante la prueba:** los grupos internos heredan visibility para no pintar por encima de un capítulo oculto. La foto compartida atraviesa el borde de la galería únicamente durante su enlace. La fotografía final conserva altura y proporción naturales para no invadir la firma y el cierre. Evidencia local temporal en `/private/tmp/portfolio-about-story/`, `/private/tmp/portfolio-about-layer-regression/` y `/private/tmp/portfolio-about-story-continuity/`.

**Actualizado el 3 de diciembre:** una sola coreografía para máscara y contenido, con entradas terminadas antes de la lectura y pausa en ambos extremos de la tira horizontal. El contenido no se desvanece al regresar mientras siga descubierto por el portal. Presentación preparada durante la retirada de la solapa; menor giro, medidas del rail cacheadas, capítulo junto al círculo y una única marca ambiental en credenciales. En lectura natural, base opaca del indicador para separar el texto que pasa detrás.

**Regresión de capas (DA-09):** la comprobación anterior de opacidad/visibilidad no detectaba títulos pintados encima de otra escena. Se añadió hit testing en puntos de texto ya cubiertos por la geometría del portal: avance y retroceso por los cuatro portales en 390 × 844, 768 × 1024, 1440 × 900 y 1920 × 1080. Sin fugas de texto tras la corrección. Lectura natural en 320 × 568 y movimiento reducido conservados.

**Verificación anterior de continuidad:** seis tamaños de 320 a 1920px, cinco escenas, cuatro portales hacia adelante y atrás (782 frames observados), reversión rápida del scroll, rutas, conservación de capítulo al pasar entre lectura dirigida/natural, cierre descendente con Enter/Escape repetido, limpieza y apertura posterior de Contacto. Sin errores de consola ni recursos faltantes. Esta prueba no sustituye Safari, dispositivo real ni lector de pantalla.


**Presentación vigente:** retrato real de REF (**400 × 576 px**), biografía breve, una selección de tres facetas de trabajo, ocho piezas personales, gustos generales y dos credenciales. El retrato ya está incorporado; las notas históricas que lo marcaban pendiente quedaron superadas.

**Actualizado el 30 de noviembre:** separar apertura, movimiento y lectura; reservar recorrido proporcional al ancho de los trabajos, reducir giros y zooms, conservar la escena saliente hasta cubrirla. Progreso circular ligado al scroll pintado, incluido retroceso y lectura vertical. Los controles bajan con la vista y el cierre repetido no corta la animación. Se comprobaron avance/retroceso del progreso, rutas, teclado, resize y movimiento reducido entre 320 y 1920px; se corrigieron los solapes del collage en ventanas de 600–700px de alto mediante una grilla contenida. Sin errores de consola ni recursos faltantes.

**Actualización posterior del 30 de noviembre:** retirar la bienvenida independiente y empezar con retrato/biografía; cinco escenas, fondos negros/grises y verde solo en la apertura y detalles. Añadir «Seguí scrolleando». Las rutas opening/testament conducen al mismo inicio.

**Conservar:** portales del logo, amortiguación medida, firma/cierre de escala compartida. No volver a la versión con navegación global visible ni a los cinco colores dentro del recorrido.

**Pendiente de contenido:** aprobación del texto personal definitivo; favoritos o hitos concretos solo si Santiago quiere contarlos; documentos, fechas y enlaces de credenciales si se desean publicar. Para ampliar el retrato hace falta su original de mayor resolución. No atribuir una foto de campaña a Santiago ni inventar biografía.

**Pendiente de revisión:** lectura con lector de pantalla en las escenas superpuestas y contraste en los puntos medios de los portales; Safari y dispositivo real. Mantener la lectura vertical en ventanas bajas y con movimiento reducido.

### 12. Contacto

**Presentación vigente:** cuatro pasos, campos obligatorios, revisión y opción de copiar el resumen. El aviso de envío pendiente es real; no se simula una confirmación de envío.

**Corregido:** foco en el encabezado al avanzar/retroceder, reinicio del scroll de cada paso y cierre móvil duplicado.

**Falta bloqueante para recibir consultas:** definir un endpoint o un email de destino. Ambos están vacíos en `contactSettings`. Después habrá que verificar entrega real, errores, timeout, envío duplicado y confirmación. Las pruebas de interfaz actuales **no equivalen a un envío recibido**.

**Decisión pendiente:** si se conservará un borrador al cerrar la vista. Hoy los datos viven mientras el formulario permanece abierto. No agregar persistencia ni confirmaciones de salida sin definir antes el comportamiento deseado.

### 13. Archivo / Pósters V.1 y ampliación

**Cierre reversible, 8 de diciembre:** reemplazar el salto inmediato al home por la inversión de la entrada. Retirar controles, desplazar las piezas hacia abajo con filas/columnas en orden inverso y hacer regresar escena/navegación desde arriba. Copia del archivo congelada en la lectura actual; loop desmontado para conservar su desfase exacto. Preparar el home detrás y devolverle el control solo al completar la entrega. Escape y Atrás durante apertura rebobinan los efectos vivos.

**Validación del cierre:** doce muestras en 1440×900 y 390×844 sin recortes comunes ni solapes. Geometría de entrega idéntica en modo foco (0px de diferencia). Verificados reentrada, visor/Escape, cierre repetido, Atrás a 650/1120ms, Adelante, resize a 768×1024, filtro vacío, acceso directo y lectura reducida a 320×568 con posición guardada. Sin errores JavaScript ni recursos faltantes. Evidencia temporal en `/private/tmp/portfolio-archive-close/`.

**Entrada corregida, 8 de diciembre:** retirar el clip de página y la traslación del wall. Cada figura visible entra con su propio borde desde debajo del viewport; las figuras del buffer permanecen ocultas hasta completar la entrada. Una distancia común por columna y retrasos crecientes por fila mantienen las separaciones. La copia saliente se conserva detrás de la página transparente; proyectos, navegación y controles mantienen su orden. Ni bases ni scroll cambian al entregar el control al loop. La selección vigente sigue siendo de 18 pósters.

**Validación:** diez muestras en 1440×900 y 390×844: todos los bordes iniciales debajo del viewport, ningún clip común, ningún solape, buffer oculto y scrollTop constante. Diferencia de entrega menor a 0,5px. Comprobados visor de 18, cancelación, resize a 768×1024, filtro vacío/recuperación y movimiento reducido a 320×568, sin errores de consola ni recursos faltantes. Evidencia temporal en `/private/tmp/portfolio-archive-card-entry/`.

**Selección vigente, 8 de diciembre:** publicar solo 18 referencias: 1, 2, 3, 4, 5, 6, 11, 38, 40, 41, 44, 45, 46, 50, 52, 56, 58 y 66. Todas son pósters. archiveSelection limita grilla, búsqueda y visor; categorías presentes Cine (7), Música (1), Literatura (1) y Gráfica (9). Fotografía queda fuera de la selección y su filtro no se muestra. El inventario sigue disponible para imágenes de Sobre mí; no borrar originales ni reasignar números.

**Validación de la selección:** 18 IDs/números únicos exactos en Chrome a 1440/390/320px, filtros, búsqueda de #007/#042/#068 sin resultados, carrusel de 18 piezas y vuelta #066→#001. Lectura reducida con 18 figuras y Sobre mí funcionando con Talking Heads, pieza excluida del Archivo. Sin errores JavaScript, recursos faltantes ni overflow horizontal. Evidencia temporal en `/private/tmp/portfolio-archive-selection/`.

**Última coreografía del 7 de diciembre:** proyectos adelantados, navegación que se desvanece mientras entran los pósters y controles posteriores a la llegada. Grilla desde 180ms, desfases de 32ms por columna y botones separados 70ms; los efectos retrasados conservan su primer estado antes de empezar. La copia ya no incorpora cierres de vistas ocultas. Se mantienen autoavance, filtros, carrusel simple y referencias.

**Validación:** ocho fotogramas de entrada y dos estados de comandos en 1440×900/390×844; proyecto en movimiento antes de entrar la grilla, fundido de navegación superpuesto, recorte/base alineados y controles todavía ocultos hasta completar las columnas. Transform del motor intacto, limpieza final, cierre/cancelación temprana, resize a 768×1024, apertura desde Contacto y movimiento reducido a 320×568. Regresión de Sobre mí al compartir la utilidad de copia. Sin errores JavaScript, imágenes faltantes ni overflow horizontal. Evidencia temporal en `/private/tmp/portfolio-archive-staggered-entry/`.

**Base anterior del 7 de diciembre — movimiento y visor:** una única transferencia vertical de 920 ms une salida de proyectos y entrada de Archivo, con imágenes preparadas antes de empezar y borde compartido sin hueco. Filtrar queda en el margen derecho, sobresaliendo de la grilla; su área vacía ya no bloquea clics. Autoavance de 18 px/s tras 2,5 s sin interacción, pausado por controles, visor, lectura con teclado y pestaña oculta; movimiento reducido sin autoavance.

**Visor vigente:** una sola imagen completa, flechas laterales de 44 px y teclado; recorrido circular de la selección filtrada, fotos incluidas, sin flechas para un único resultado. Sustitución de imagen/título tras decodificar, control de solicitudes rápidas y error/reintento explícito. Cerrar cancela pendientes y devuelve foco sin desplazar el archivo. Se conserva el visor individual de los proyectos.

**Validación de este ajuste:** ocho muestras coordinadas en 1440×900 y 390×844 con diferencia de borde inferior a 1,5 px; avance automático y pausas, filtro lateral, activación real de fotos, recorrido por flechas/teclado, clics rápidos, una pieza, ampliación de proyecto, resize a 768×1024 y movimiento reducido en 320×568. También apertura desde Contacto conservando campos, cancelación durante preparación con red lenta y durante desplazamiento, historial, error 503 controlado con reintento, cierre durante carga y safe areas de 47 px en 844×390. Sin errores de runtime ni recursos faltantes en el recorrido normal. Evidencia temporal en `/private/tmp/portfolio-archive-motion/`. Safari/dispositivos físicos pendientes.

**Última dirección, 7 de diciembre:** acceso directo desde el botón Archivo, sin desplegable ni Fotografía bloqueada. Una sola grilla mezcla 67 pósters y seis fotos existentes de Zapallar. Referencias #001–#067 conservadas; #068–#073 para las fotos. El filtro Pósters reúne los afiches y Fotografía las seis fotos; Todos vuelve a la mezcla. Las tapas históricas siguen fuera de esta selección. Las rutas view=archive/posters/photos convergen en la misma vista.

**Verificación de la mezcla:** Chrome 1440×900 y 390×844, apertura con un clic (incluido menú móvil), primera foto visible sin buscarla, 73 IDs/números únicos, filtros, búsqueda de #068 y #002, original de foto ampliado con título, scroll y cierre conservando selección. Comprobados los tres aliases, 320×568 y movimiento reducido. Sin errores de consola, recursos faltantes ni overflow horizontal. Evidencia temporal en `/private/tmp/portfolio-mixed-archive/`.

**Base previa a la mezcla:** 67 afiches personales numerados sobre blanco, cuatro columnas en escritorio y dos en móvil, loop acotado y original individual al ampliar. Scroll de alto completo y márgenes laterales ampliados; cruz de cierre de 44px dentro del margen izquierdo. Filtrar despliega categorías (Cine, Música, Literatura y Gráfica), búsqueda por título/número, resultados y Restablecer; recuerda el estado al volver durante la misma visita. Sin selector de densidad ni navegación global. Movimiento reducido conserva una grilla estática y finita. La dirección posterior incorpora únicamente las seis fotos a esta selección; las tapas históricas permanecen fuera.

**Curación habilitada:** #001–#067 son referencias explícitas permanentes, asociadas al ID del afiche y visibles en grilla y visor. Al retirar piezas no renumerar las restantes ni borrar originales. La clasificación conservadora reúne 17 piezas de Cine, 8 de Música, 4 de Literatura y 38 de Gráfica; este último grupo admite temas ambiguos sin inventar atribuciones.

**Validación de filtros:** categorías, número exacto con/sin # y ceros iniciales, título sin depender de tildes, combinación, estado vacío y recuperación, números constantes, reapertura, teclado/Escape, búsqueda rápida mientras se amplía, captions sin invadir la imagen, scroll y movimiento reducido en Chrome de 320 a 1920px. Sin errores de consola ni recursos faltantes. Evidencia temporal en `/private/tmp/portfolio-poster-filters/`.

**Corregido:** doble recuadro, franja superior vacía y espacio insuficiente para el cierre. Margen protegido también con safe area lateral; al entrar el foco anuncia la sección y Tab alcanza la cruz, sin outline exterior.

**Revisado:** 320×568, 390×844, 768×1024, 1024×768, 1440×900 y 1920×1080 en Chrome; safe area lateral emulada de 47px en vertical/horizontal, foco de teclado, scroll, ampliación con Escape y cierre con proyecto seleccionado conservado. Sin errores JavaScript, recursos faltantes ni overflow horizontal. Evidencia temporal en `/private/tmp/portfolio-archive-gutters/`. Safari y dispositivos físicos pendientes.

**Pendiente curatorial:** revisar nombres, duplicados y derechos de las piezas incorporadas en la búsqueda de carpetas. Separar versiones intencionales de exportaciones repetidas. No borrar originales ni mover assets por una búsqueda de texto aislada: algunas rutas se generan desde datos.

**Pendiente de rendimiento:** comprobar carga en móvil real y la selección de `srcset` en pantallas densas. No cargar originales de todos los afiches para construir la grilla. Las seis fotos existentes ya forman parte de Archivo; cualquier ampliación de la selección fotográfica requiere una nueva selección de contenido.

## Pendientes transversales, en orden

1. **Contenido funcional:** destino real de Contacto y URLs finales de Tienda/Redes. Enlaces de marcas únicamente donde sean pertinentes y estén verificados.
2. **Calidad:** nueva exportación del video de Menorca. Los originales mayores de Orfeo, OLAS, El Armado y retrato son mejoras opcionales para zoom.
3. **Continuidad en dispositivos reales:** Safari/macOS, Safari/iOS, Chrome/Android; gestos de trackpad y touch; barras del navegador; interrupciones e historial. No dar por verificado lo que solo se emuló en Chrome.
4. **Accesibilidad:** lector de pantalla, orden de foco, objetivos táctiles, contraste por fondo y estado, zoom de texto y lectura sin movimiento. Las pruebas de teclado de esta pasada no constituyen una certificación WCAG completa.
5. **Carga:** mediciones con red limitada, caché vacía y ahorro de datos. Ajustar `sizes` de imágenes de grilla a su ancho real antes de generar más variantes. Preservar los originales para zoom.
6. **Metadatos:** el título cambia por vista, pero los previews sociales de rutas con parámetros requieren metadatos servidos para cada URL. Revisar descripción, canonical y Open Graph por ruta; cambiar etiquetas solo con JavaScript no asegura la vista previa social.
7. **Mantenimiento:** separar inventario histórico y catálogo publicado; revisar CSS/renderers de versiones previas con evidencia de ejecución y cobertura antes de retirarlos. Reducir documentación contradictoria sin perder decisiones válidas. No trasladar archivos a AUDIT/VERSION 1 por su antigüedad solamente.

## Evidencia y límites

- Auditoría de proyectos: **36 puntos** entre portada, exposición y ficha a 390 × 900 y 1440 × 900; controles expandidos también en 320, 700, 1101 y 1280 px. Sin errores JavaScript, recursos 404 ni desbordes horizontales en esos recorridos. Se detectó y corrigió DA-05; la repetición en 320 px deja 19,5 px entre navegación y etiquetas (14,5 px contando el contorno de foco). Se verificó también con movimiento reducido y ampliación/cierre.
- Home y Contacto: 320, 390, 768, 1024, 1440 y 1920 px. Se detectaron DA-02 y DA-03. Revalidación del formulario de cuatro pasos, foco y navegación exclusiva; Pósters filtrado, reapertura, densidad, estado vacío, ampliación y movimiento reducido.
- Menú móvil: 320 × 568 y 390 × 844, índice de seis proyectos siempre disponible, desplegables exclusivos, Escape y retorno del foco. Sin desbordes ni errores de navegador.
- Sobre mí: seis puntos de scroll en 320 × 568, 390 × 844, 768 × 1024, 1440 × 900 y 1920 × 1080; cierre descendente, limpieza de capas, historial, teclado y movimiento reducido. Sin imágenes faltantes ni desbordes en esos puntos.
- Inspección de catálogo/archivo: **399 rutas únicas de assets referenciadas, sin archivos faltantes**. Hay 84 entradas en los datos históricos, 67 de ellas afiches del recorrido activo.
- Aproximadamente 106 MiB de archivos referenciados disponibles entre derivados, originales y video **no son el peso de la carga inicial**. El navegador solicita recursos según vista y tamaño; falta medir transferencias con red limitada.
- Capturas temporales de esta sesión: `/private/tmp/portfolio-design-audit/` y `/private/tmp/portfolio-projects-audit-qa/` y `/private/tmp/portfolio-about-design-audit/`. Son evidencia local, no archivos publicados ni almacenamiento permanente.
- Las verificaciones automatizadas utilizan Chrome de escritorio con tamaños emulados. No reemplazan pruebas táctiles, Safari o una revisión completa con tecnologías de asistencia.

## DESIGN AUDIT — procedimiento para las siguientes pasadas

1. Leer este documento, la última referencia aprobada y el código vigente. Tratar las notas anteriores como historial cuando contradigan una decisión posterior.
2. Recorrer **una pantalla completa**: acceso directo y desde navegación, carga, primera imagen, mitad, final, cierre y regreso. Repetir con teclado y en los tamaños donde cambie la composición.
3. Registrar cada hallazgo con ID, estado, viewport, pasos para reproducir, captura y resultado esperado. Separar defecto reproducible, falta de contenido, decisión pendiente y propuesta opcional.
4. Corregir continuidad, solapes, recortes, foco, rutas y restos que estén demostrados. No rediseñar otra vez la composición ni inventar textos, enlaces o entregables para completar espacios.
5. Durante una transición, mantener el contenido anterior hasta que la nueva capa lo cubra. Comprobar primer/último fotograma, decodificación, cancelación, cambio de tamaño, Escape e historial. Retirar listeners, frames y capas al salir.
6. Verificar los límites con textos largos, hover y foco; no ocultar texto para disimular una colisión. Menús y comandos no deben cambiar la posición del proyecto enfocado.
7. Compilar, revisar consola y rutas y repetir las pruebas afectadas. Probar movimiento reducido cuando el cambio toque animaciones. Ampliar la prueba solo si aparece una nueva falla.
8. Cerrar cada pasada con una lista concreta de corregidos, pendientes y material que debe aportar Santiago. Actualizar los IDs de este documento. Publicar solo con la autorización vigente de la sesión.

Prioridades: **P0** impide entrar/salir o pierde contenido; **P1** impide una acción o tapa un control; **P2** afecta legibilidad/continuidad; **P3** mejora opcional. Una falta editorial no se convierte automáticamente en un error de diseño.
