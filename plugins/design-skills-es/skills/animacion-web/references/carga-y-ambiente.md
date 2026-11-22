# Carga y movimiento de fondo (con límites)

> Adaptado de `patterns/ambient-continuous.md` (`motion-design` 1.0.0, de LottieFiles, licencia MIT). Modificado: traducido al español, resumido y con límites propios (movimiento de fondo prohibido por defecto).

Duraciones en milisegundos.

**Regla de esta skill:** el movimiento de fondo decorativo (manchas, degradados que se mueven, partículas, elementos flotando, paralaje) está **prohibido por defecto** (regla anti-IA (inteligencia artificial) de [SKILL.md](../SKILL.md)). Esta referencia sirve para lo que sí tiene función: indicar que algo carga, que algo está activo o en espera.

## Permitido con función

| Uso | Valores |
|---|---|
| Esqueleto de carga | Barrido de brillo de izquierda a derecha cada 1500–2000; opacidad 0 % → 30 % → 0 % |
| Indicador giratorio | `linear`, 800–1200 por vuelta |
| Indicador «activo» (por ejemplo, grabando o en línea) | Pulso de opacidad 0,6–1 cada 2000; escala como máximo 0,95–1,05 |
| Espera larga | Pulso 0,98–1,02 cada 3000, o mejor un texto que diga qué pasa |

Más de ±5 % de escala en un pulso exige atención: úsalo solo si de verdad hay que mirar ahí.

## Esqueleto sin librería

```css
.esqueleto { background: #e8ecef; border-radius: 6px; position: relative; overflow: hidden; }
.esqueleto::after { content: ''; position: absolute; inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.6), transparent);
  transform: translateX(-100%); animation: barrido 1600ms linear infinite; }
@keyframes barrido { to { transform: translateX(100%); } }
@media (prefers-reduced-motion: reduce) { .esqueleto::after { animation: none; } }
```

## Bucles: siempre se detienen

- Con movimiento reducido: en pausa o estáticos (regla de [accesibilidad.md](accesibilidad.md)).
- Fuera de pantalla: `IntersectionObserver` que pone `animation-play-state: paused`.
- Pestaña oculta: `document.addEventListener('visibilitychange', ...)` con `document.hidden`.
- Más de 5 segundos de movimiento: botón visible de pausa.

## Si el usuario aprueba un fondo con movimiento

Límites duros: el máximo de elementos de la tabla «Rendimiento» de [accesibilidad.md](accesibilidad.md); solo `transform` y `opacity`; paralaje con desplazamiento total menor de 100 píxeles, nunca sobre texto y apagado en celular; energía total menor al 20 % del movimiento principal; en modo oscuro, 10–20 % menos de intensidad.
