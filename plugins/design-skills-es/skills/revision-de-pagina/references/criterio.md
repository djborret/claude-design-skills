# Criterio de diseño y texto

> Adaptado de las reglas `web-interface-guidelines` (Web Interface Guidelines de Vercel, versión 434b7f9, MIT) y de `reference/audit.md` y `reference/harden.md` (impeccable 4.8.0, Apache 2.0). Modificado: traducido al español, condensado, sin las reglas que mide `qa.mjs` ni las de React y Next, con mayúscula solo inicial y formato regional configurable. Ver [`AVISOS-DE-TERCEROS.md`](../AVISOS-DE-TERCEROS.md).

Reglas de las Web Interface Guidelines de Vercel (copia fija, versión 434b7f9) y de los modos audit y harden de impeccable, **ya adaptadas al español**. Solo están las que `qa.mjs` **no** mide (ver [`reparto.md`](reparto.md)). No descargues reglas de internet.

Revisa sobre las capturas de `ver.mjs` y el código. En archivos grandes, busca con grep por regla (por ejemplo `grep -n "transition: all\|outline: none\|\.\.\.\"" archivo.html`). Cada hallazgo lleva `archivo:línea`.

## 1. Teclado y foco

- Recorre la página con Tab de principio a fin: el orden sigue la lectura, no hay trampas (no se puede salir de un menú o un modal) y Escape cierra lo que se abre.
- Todo lo interactivo tiene foco visible: `:focus` de respaldo y `:focus-visible` (soporte y respaldo en la matriz `animacion-web/references/compatibilidad.md`). Nunca `outline: none` sin un reemplazo visible.
- Las cabeceras, pies o capas fijas **no tapan** el elemento enfocado (`scroll-margin-top` en los destinos de anclas).
- Los controles compuestos agrupan el foco con `:focus-within`.
- Foco al abrir y cerrar menús, desplegables, modales, avisos y acordeones: según la tabla única «Foco por tipo de componente» de `animacion-web/references/recetas.md`. Es falla lo que se aparte de esa tabla, no lo que ella permite.
- Lo que parece clicable, se puede clicar; sus estados al pasar el ratón, activo y foco se distinguen más que el de reposo.

## 2. Formularios

- Campos con `autocomplete`, `name` con sentido, `type` correcto (`email`, `tel`, `number`) e `inputmode`.
- Nunca se bloquea pegar (`onpaste` con `preventDefault`).
- Sin corrector ortográfico en correos, códigos y usuarios (`spellcheck="false"`).
- En celular, la letra de los campos mide al menos 16 px (si no, iOS, el sistema del iPhone, hace zoom).
- Casillas y botones de opción: etiqueta y control comparten la misma zona de toque.
- El botón de enviar sigue activo hasta que empieza la petición; durante ella, indicador de carga y la misma etiqueta.
- Errores junto al campo, con la solución («Escribe el número sin puntos»), y el foco va al primer error al enviar. Se conserva lo que la persona escribió.
- Avisa antes de salir si hay cambios sin guardar.
- Acciones destructivas: confirmación o ventana para deshacer, nunca inmediatas.

## 3. Estados que `qa.mjs` no ve

`qa.mjs` solo recorre la pantalla inicial y las rutas `#/…`, con datos demo; no abre menús, acordeones ni ventanas. Revisa a mano (también su contraste y sus nombres):

- **Carga**: los esqueletos se parecen al resultado final y no mueven el contenido al terminar.
- **Error**: hay mensaje útil y botón de reintentar; nunca un error técnico crudo (`TypeError…`, «404 Not Found»).
- **Vacío**: existe y dice qué hacer, no deja la pantalla rota.
- **Sin permiso**: las acciones deshabilitadas se ven como tales y explican por qué.
- Avisos asíncronos (mensajes emergentes, validación) con `aria-live="polite"`.

## 4. Movimiento

- Se anima `transform` y `opacity`; nunca `transition: all` (lista las propiedades). Acordeón: excepción única en el paso 4 de la skill `animacion-web`; lo que ella permite no es falla.
- Las animaciones se pueden interrumpir y el `transform-origin` es el correcto.
- Movimiento automático de más de 5 segundos junto a otro contenido: hay forma de pausarlo.
- Con «reducir movimiento», la alternativa **conserva el sentido** del cambio (no un apagado global de `0.01ms` que borra la retroalimentación). Si sigue animando lo dice `qa.mjs`; tú juzgas si el reemplazo tiene sentido.
- `will-change` solo en animaciones costosas conocidas, nunca en reposo.

## 5. Tipografía y textos (español)

- **Mayúscula solo inicial** en títulos y botones («Solicitar crédito», no «Solicitar Crédito»).
- **Trato**: regla única en `direccion-visual/references/textos-de-interfaz.md`. Es falla lo que la incumpla.
- Comillas « » o “ ”; puntos suspensivos `…` y no `...`; estados de carga terminan en `…` («Cargando…»).
- Espacio de no separación entre cifra y unidad (`10&nbsp;MB`, megabytes) y en nombres de marca.
- Columnas de cifras con `font-variant-numeric: tabular-nums`.
- Títulos con `text-wrap: balance` o `pretty`: mejora opcional, nunca falla (matriz en `animacion-web/references/compatibilidad.md`).
- Voz activa; botones específicos («Guardar cambios», no «Continuar»); cifras en número («8 cuotas»).
- Nombres de marca y códigos con `translate="no"` para que el traductor automático no los dañe.

## 6. Formato regional

- Español neutro; el formato regional (`lang`, `Intl.NumberFormat`, `Intl.DateTimeFormat`) se adapta al país del público. Fechas, horas, montos y porcentajes: regla única de formato regional en `direccion-visual/references/robustez.md`, con sus excepciones (fecha civil sin hora, formato fijado por la marca). Es falla lo que se aparte de ella.
- Nunca se truncan cifras, montos ni fechas.

## 7. Imágenes, temas y diseño

- `<img>` con `width` y `height` (o `aspect-ratio`); las que están bajo el pliegue con `loading="lazy"`; la principal con `fetchpriority="high"`.
- Colores en variables (tokens), no repetidos a mano por todo el archivo.
- Si hay modo oscuro: `color-scheme: dark` en `<html>`, `<meta name="theme-color">` igual al fondo, `<select>` con color de fondo y de letra explícitos, logos visibles sobre fondo oscuro.
- Diseños a sangre completa con `env(safe-area-inset-*)` para la muesca del iPhone.
- Modales y paneles con `overscroll-behavior: contain`; `touch-action: manipulation` en controles táctiles.
- Gestos (deslizar, arrastrar, pellizcar) con alternativa de toque y de teclado. Superficies de arrastre con `touch-action` y estado que se limpia si el gesto se cancela.
- Diseño con flex o grid, no midiendo con JavaScript; no se leen medidas (`getBoundingClientRect`, `offsetHeight`) dentro de bucles de dibujo.
- Listas de más de 50 elementos: paginar (`content-visibility: auto` solo como mejora opcional, ver la matriz).
- Fuentes críticas con `preload` y `font-display: swap`; `preconnect` a los dominios de fuentes o librerías.

## 8. Navegación y estado

- La dirección refleja el estado (pestañas, filtros, paneles abiertos) y Atrás lo restaura.
- Para navegar, `<a>`; para acciones, `<button>`. Nunca `div` con clic para navegar.

## No aplica en demos de un solo HTML (lenguaje de marcado de hipertexto)

Las reglas de React y Next (hidratación, `nuqs`, `priority`, `suppressHydrationWarning`) no aplican: omítelas.
