# Estados y respuesta (formularios, trámites, carga)

> Adaptado de `patterns/state-feedback.md` y `patterns/entrance-exit.md` (`motion-design` 1.0.0, de LottieFiles, licencia MIT). Modificado: traducido al español y **corregido** frente al original: nada aparece desde `scale(0)` (aparecer de la nada se siente falso), las salidas usan la misma curva de desaceleración y no `ease-in` (arranca lento justo cuando se mira), y el rebote queda fuera salvo un sobrepaso leve en el éxito (resta seriedad en contenido financiero).

Duraciones en milisegundos. Útil para formularios de solicitudes, registro y trámites.

## Pulsar

Escala 0,97 en 100–160; vuelve en 160 sin sobrepaso. Opcional: oscurecer el fondo 10 %. Nada de «rebote al soltar».

## Pasar el puntero (solo con `@media (hover: hover) and (pointer: fine)`)

| Elemento | Efecto | Duración |
|---|---|---|
| Botón | Cambio de color de fondo | entrar menos de 100, salir 150–200 |
| Enlace | Color + subrayado | menos de 100 |
| Imagen dentro de un marco | Escala 1,03 con `overflow: hidden` | 150 |
| Tarjeta | Borde o color; **no** «flotar con sombra» (regla anti-IA: inteligencia artificial) | menos de 100 |

## Interruptor

El círculo se desliza en 120–180 con `var(--mov-entrada-salida)` y el color del carril cambia a la vez. Sin aplastamiento ni rebote.

## Éxito de un trámite (el único lugar con sobrepaso permitido)

1. Contenedor: escala 0,9 → 1 en 200 con `var(--mov-salida)`; sobrepaso máximo 5 % solo si es el momento focal.
2. Marca de verificación que se dibuja: `stroke-dasharray` y `stroke-dashoffset` del trazo, 150–250, empezando 100 después.
3. Color a verde en 200. Sin confeti ni partículas en contenido financiero.
4. Total 400–500. Con movimiento reducido: la marca aparece completa con un desvanecido de 150.

## Insignia de confirmación

Escala 0,9 → 1 más opacidad en 200 (nunca desde 0). El texto aparece 50 después en 150. Sin pulso de fondo.

## Error

- **Sacudida:** horizontal ±8–12 píxeles, 2–3 ciclos que se apagan, 300–400 en total, termina en el origen, sin sobrepaso. Una sola vez por intento. Con movimiento reducido: sin sacudida, solo borde y mensaje.
- **Validación en línea:** el mensaje aparece con opacidad + 4 píxeles hacia abajo en 200; el borde a rojo en 150; el ícono con escala 0,9 → 1 en 150, 50 después. El mensaje lleva `aria-live="polite"`: la información no puede depender solo del movimiento.
- **Error al enviar:** el botón vuelve a normal en 200; el mensaje general entra en 250; los campos se marcan escalonados 30; el desplazamiento al primer error con `scrollIntoView({ behavior: 'smooth', block: 'center' })` (en movimiento reducido, `behavior: 'auto'`) y luego `focus()` en el campo.

## Advertencia

Borde ámbar en 150; ícono con escala 0,9 → 1 en 150; el texto 50 después en 200. Sin pulso continuo.

## Carga

| Tipo | Valores |
|---|---|
| Indicador giratorio | Giro continuo `linear`, 800–1200 por vuelta (más rápido se percibe como carga más rápida) |
| Esqueleto | Barrido de brillo 1500–2000, base 10–20 % de opacidad, pico 30–40 % |
| Barra de progreso | `transform: scaleX()` con `transform-origin: left`, no `width` |
| Indeterminado | Oscila en 1500–2500 con `var(--mov-entrada-salida)`, nunca frenético |

Con movimiento reducido: el indicador se reemplaza por texto estático («Cargando…»), sin pulso ni bucle; el esqueleto queda estático.

## Deshabilitar y habilitar

Opacidad a 50–60 % en 200 al deshabilitar; vuelve a 100 % en 200. Sin pulso de escala.

## Foco

El anillo de foco aparece en menos de 100 o sin animación. **Nunca** lo escondas ni lo retrases con movimiento reducido: el foco de teclado debe verse siempre.

## Entrada y salida de piezas

- Entrar: opacidad + 8 píxeles o escala 0,95–0,97, con `var(--mov-salida)`.
- Salir: por el mismo camino, al 65–75 % de la duración de entrada, con la misma curva.
- Cambio de vista: la vista vieja se desvanece en 150; la nueva entra en 250–300 desde la dirección de la navegación (adelante desde la derecha, atrás desde la izquierda).
