# Coreografía (varios elementos y el momento focal)

> Adaptado de `director/choreography.md`, `director/core-philosophy.md` y `patterns/multi-element.md` (`motion-design` 1.0.0, de LottieFiles, licencia MIT). Modificado: traducido al español y recortado; se quitaron el contramovimiento, la regla «siempre tres capas» y el sobrepaso al aterrizar, porque empujan a sobreanimar.

Duraciones en milisegundos.

## Presupuesto de atención

- **Un solo momento focal por pantalla.** Todo lo demás es apoyo, más sutil en distancia, tiempo y curva.
- Máximo 2–3 elementos en movimiento a la vez, por pantalla (presupuesto de atención; el técnico de rendimiento, en [accesibilidad.md](accesibilidad.md)). Ejemplo con 3: el 1 entra en 0, el 2 a los 50 y el 3 a los 100; cuando empieza el 3, el 1 ya casi se asentó. Con `filter`, máximo 3 elementos: no escalones 5 líneas con desenfoque.
- Escalonar en vez de sincronizar.
- Deja 100–200 de quietud al terminar antes de cualquier otro movimiento.

## Regla del tercio

Ningún movimiento recorre más de un tercio de la pantalla. En la interfaz, los desplazamientos son de 4 a 24 píxeles; los cajones usan su propia altura (`translateY(100%)`).

## Origen compartido

- Todos los elementos entran desde la misma dirección o el mismo punto. Direcciones mezcladas = caos.
- Cuando un disparador mueve varias cosas: todas empiezan en menos de 50 entre sí; lo más cercano al disparador primero.
- Misma familia de curva en todo el grupo; solo cambia el momento de inicio.

## Escalonado

| Tipo | Entre elementos | Total |
|---|---|---|
| Lista | 30–50 | menor de 500 |
| Tarjetas en cuadrícula | 50–80, orden de lectura | menor de 500 |
| Menú de navegación | 30–50 | menor de 300 |

En celular, 30 % menos de escalonado. Si la lista es larga, escalona solo los primeros 5–6 y el resto entra junto.

## Duración según distancia

100 píxeles = base; 200 píxeles = ×1,3; 400 píxeles = ×1,6. Celular ×0,8; tableta ×0,9.

## Recetas de secuencia (versión sobria)

**Tablero que carga**
1. Esqueletos visibles desde el inicio (sin animación de entrada).
2. La cifra principal (el momento focal) aparece en `var(--mov-estandar)` con `var(--mov-salida)`.
3. Las demás tarjetas: sin animación, o un solo desvanecido en `var(--mov-rapida)` todas juntas.
4. Las gráficas **no** se dibujan por estilo: los datos que se leen no se mueven.

**Ventana modal con contenido**
Fondo en `var(--mov-estandar)` → ventana escala 0,96 → 1 en `var(--mov-estandar)`, a los 50. El contenido viene dentro de la ventana, no escalonado aparte.

**Agregar un elemento a una lista**
Los existentes se corren en `var(--mov-estandar)` con `var(--mov-entrada-salida)` (con `transform`, técnica FLIP (Primero, Último, Invertir, Reproducir; en inglés First, Last, Invert, Play) en [tecnicas-avanzadas.md](tecnicas-avanzadas.md)); el nuevo entra con opacidad + 8 píxeles en `var(--mov-estandar)`, a los 50. Sin sobrepaso.

**Cambiar de pestaña**
El indicador se desliza en `var(--mov-estandar)` con `var(--mov-entrada-salida)`; el contenido viejo se va en `var(--mov-rapida)` y el nuevo entra en `var(--mov-estandar)` desde el lado de la pestaña.

## Cómo elegir el momento focal (anti-IA: que no parezca hecho por inteligencia artificial)

Pregúntate qué es lo único de este producto. Ejemplos ilustrativos para un producto financiero o una marca blanca:
- Simulador de préstamo: la cuota que se recalcula con una transición corta de los números (no un contador que corre desde cero).
- Solicitud aprobada: la marca de verificación que se dibuja.
- Tarjeta digital de socio: la tarjeta que se voltea en 3D (tres dimensiones) una vez (ver [tecnicas-avanzadas.md](tecnicas-avanzadas.md)).

Si no hay un momento que lo merezca, no hay momento focal. Está bien.
