# Piso de calidad

> Adaptado de `reference/craft-floor.md` (Impeccable 4.8.0, Apache 2.0) y de la tabla de prioridades de UI UX Pro Max (UI: interfaz de usuario; UX: experiencia de usuario) (licencia MIT (Instituto Tecnológico de Massachusetts)). Modificado (2026): traducido al español, sin referencias al gancho ni al detector de Impeccable, prohibición del rótulo sobre el título suavizada a «por defecto», umbrales de UI UX Pro Max añadidos.

Léelo justo antes de editar código y construye sin anunciar la lista. El pedido del cliente o la marca mandan sobre todo lo de aquí, salvo lo marcado como **prohibido** y la accesibilidad exigida (contraste, tamaños, toque, foco, movimiento reducido), que va primero en la precedencia de `SKILL.md`.

## Verificar (sobre el render, no como intención)

Revísalo todo en la misma ronda de capturas, no una captura por regla.

- **Contraste**: texto y marcadores de posición de 4,5 a 1 como mínimo; texto grande de 3 a 1; íconos con significado de 3 a 1. Sobre fondos de color, el texto secundario se tiñe del mismo tono o del color de texto; nunca gris neutro.
- **Tamaños**: texto base de 16 píxeles con interlineado de 1,5; nada por debajo de 12 píxeles; los campos de formulario a 16 píxeles o más (en iPhone, Safari amplía la pantalla al enfocar campos más pequeños).
- **Toque**: 44 por 44 píxeles es la regla de la casa, con 8 de separación; 24×24 es el mínimo de WCAG (pautas de accesibilidad web) 2.2 AA (nivel doble A), criterio 2.5.8. Menos de 24 es S1 (bloquea); de 24 a 43 es S3 (menor) y se revisa a mano.
- **Profundidad**: las sombras llevan desplazamiento y desenfoque suave. Un halo de color sin desplazamiento es decoración.
- **Espacio**: grupos apretados, separación generosa entre grupos y más espacio encima de un título que debajo. Mira los valores calculados.
- **Tipografía**: medida del texto corrido entre 65 y 75 caracteres; títulos grandes hasta 6rem (unidad relativa al tamaño de letra raíz); espaciado entre letras no menor que -0.04em; títulos equilibrados (`text-wrap: balance`, solo mejora opcional; soporte en la matriz de compatibilidad de la skill `animacion-web`); escalones de tamaño y peso evidentes. Prueba el texto real en cada ancho y corrige lo que se desborde.
- **Movimiento**: como máximo un momento de autor (ninguno también vale), no efectos regados ni la misma entrada en cada sección. Salida suave exponencial (ease-out); qué puede partir oculto y qué no: regla 4 de la skill `animacion-web` (el texto nunca). El contenido nunca depende de la animación para aparecer. Respeta `prefers-reduced-motion` (preferencia de movimiento reducido).
- **Estados**: hover (puntero encima), foco, deshabilitado, cargando, error y vacío. Además: contenido real, controles que funcionan y foco de teclado visible.
- **Superficies del navegador**: tematiza con la paleta el cursor de escritura (`caret-color`), los anillos de foco, la separación del subrayado (`text-underline-offset`) y los números tabulares en cifras (`font-variant-numeric: tabular-nums`). `:focus` de respaldo junto a `:focus-visible`; `::selection` y `scrollbar-color` son mejora opcional (soporte en Safari e iOS, el sistema del iPhone, en la matriz de compatibilidad de la skill `animacion-web`). Es la señal más barata de que la página se construyó y no se armó.
- **Diseño adaptable**: sin desplazamiento horizontal; pruebas en 375, 768, 1024 y 1440 píxeles de ancho; nunca `user-scalable=no` ni `maximum-scale=1`.
- **Estabilidad**: reserva espacio para imágenes y fuentes (ancho y alto o `aspect-ratio`) para que nada salte al cargar; la meta de CLS (Cumulative Layout Shift, desplazamiento acumulado del diseño) es menor que 0,1. Con Google Fonts: `display=swap` y una fuente de respaldo con medidas ajustadas (`@font-face` local con `size-adjust`, `ascent-override` y `descent-override`) para que el cambio no mueva el texto; o `display=optional` en los títulos, que se quedan con la de respaldo si la fuente tarda.
- **Textos**: el lenguaje del cliente. Los controles dicen su acción; los errores dicen el problema y la salida (ver `textos-de-interfaz.md`).
- **Cobertura**: todo lo pedido está presente y se encuentra en segundos.

## Rechazar por defecto

Son los atajos de siempre, no prohibiciones: el pedido del cliente puede justificar cualquiera. Si lo usas con el eje libre, no decidiste: reescribe el elemento, no lo suavices.

Estructura de la página:
- Tarjetas iguales de «ícono + título + texto» como estructura de toda la página. Las tarjetas son el contenedor perezoso.
- **Prohibido**: tarjetas dentro de tarjetas.
- La plantilla de «métrica gigante»: número grande, rótulo pequeño, cifras de apoyo y acento de color. Se permite la cifra grande cuando la cifra es la oferta misma («20 %» de descuento), sin degradado ni cifras de adorno.
- Un rótulo pequeño encima del título (eyebrow o antetítulo), sobre todo en MAYÚSCULAS espaciadas. Por defecto, bórralo y deja que el título hable. Se admite solo si informa algo que el título no dice (por ejemplo, el nombre del convenio en una demo de banca) y va en minúscula inicial.
- Numeración 01 / 02 / 03 cuando el contenido no es una secuencia real (pasos o línea de tiempo).
- Una ventana modal para una tarea que no necesita interrumpir ni proteger el foco.

Hábitos de superficie:
- **Prohibido**: texto con degradado. El énfasis sale del peso o del tamaño.
- Vidrio y desenfoque como decoración y no como efecto con propósito.
- Borde izquierdo o derecho de color de más de 1 píxel en tarjetas, listas, avisos o alertas.
- Sombras duras desplazadas (`box-shadow: 4px 4px 0`) fuera de un estilo neobrutalista elegido de verdad.
- Minigráficos, anillos de progreso y rectángulos redondeados con sombra que ocupan el lugar del contenido.
- Letra monoespaciada como disfraz «técnico» en lugar de para código, datos o medidas.
- Una fuente del sistema (Arial, Impact, la del sistema operativo) como letra de títulos de una página con identidad propia.
- **Prohibido**: emojis o símbolos de texto en lugar de íconos. Los íconos van dibujados (librería real o SVG (gráfico vectorial escalable) propio) con un mismo trazo y peso.
- Máscaras geométricas (círculos, polígonos) que imitan el contorno de una foto. Mejor un recorte real o nada.
- Claro u oscuro elegido por categoría («fintech = oscuro»). Elígelo por la escena de uso.

El piso cuida la mecánica; nunca elige la dirección. Con todo en verde, si el plan tiene un elemento memorable, invierte ahí; si no lo tiene, la página sobria ya está terminada.
