# Accesibilidad del movimiento

> Adaptado de `director/context-adaptation.md` (`motion-design` 1.0.0, de LottieFiles, licencia MIT), de las reglas de Emil Kowalski (`animate` y `review-animations`, licencia MIT) y de la regla de bucles de `reference/animate.md` (impeccable 4.8.0, de Paul Bakaus, licencia Apache 2.0). Modificado: traducido al español, resumido y combinado en una sola regla.

Duraciones en milisegundos. [V] = verificado con la fuente citada.

## Movimiento reducido (`prefers-reduced-motion: reduce`)

Regla única de las tres skills (`SKILL.md`, `revision-de-pagina` y `direccion-visual` remiten aquí). «Menos y más suave, no cero»: se quitan desplazamientos, giros, escalas y resortes; se conservan la opacidad y el color que explican un estado; ningún bucle automático.

**Duración:** todo fundido que quede dura `var(--mov-reducida)` (el 60 % de `--mov-estandar`: 120 en el perfil institucional), entrada y salida por igual; nada más largo. Se deriva de la variable, no se escribe a mano.

| Movimiento original | Sustituto |
|---|---|
| Deslizar al entrar | Solo desvanecido |
| Resorte o sobrepaso | Desvanecido simple con `var(--mov-salida)` |
| Paralaje | Estático |
| Bucle automático | En pausa; solo si la persona lo inicia |
| Coreografía de varios elementos | Un solo desvanecido |
| Movimiento de fondo | Estático |
| Sacudida de error | Sin sacudida: borde y mensaje |
| Desplazamiento suave | Salto directo (`behavior: 'auto'`) |

Además: nunca ocultes el anillo de foco.

```css
@media (prefers-reduced-motion: reduce) {
  .menu, .aviso, .modal { transform: none !important; transition-property: opacity; transition-duration: var(--mov-reducida); }
}
```
```js
const reducir = matchMedia('(prefers-reduced-motion: reduce)');
// reducir.matches en cada decisión; si cambia mientras la página está abierta:
reducir.addEventListener?.('change', () => { /* actualizar */ });
```

`MediaQueryList.addEventListener` existe desde Safari 14 e iOS (sistema del iPhone) 14 [V: `@mdn/browser-compat-data`]; el `?.` solo protege navegadores más viejos.

## Disparadores de mareo (vestibulares): evítalos o da alternativa

Zoom grande; transiciones de posición de pantalla completa; giros de elementos de más de 100 píxeles; paralaje de más de 2 capas; cambios de dirección rápidos.

## Accesibilidad cognitiva

- Misma interacción = misma animación siempre.
- Botón de pausa en cualquier movimiento de más de 5 segundos.
- La información crítica no puede ir solo en el movimiento: siempre texto (con `aria-live` cuando cambia).
- Público de adultos mayores (bienestar): un poco más lento dentro de los rangos, sin rebote, nada que parpadee.

## Puntero y táctil

El «hover» va dentro de `@media (hover: hover) and (pointer: fine)`: en táctil, tocar dispara un «hover» falso que se queda pegado. `:active` sí funciona en táctil.

## Celular

Duración ×0,8; 1 o 2 propiedades por animación; respuesta al toque en menos de 100; escalonado 30 % menor; sin paralaje.

## Rendimiento

| Nivel | Propiedades | Máximo de elementos a la vez |
|---|---|---|
| Óptimo | `transform`, `opacity` | hasta 20 por pantalla (20 incluido) |
| Bueno | además color y `clip-path` | 10–15 |
| Evitar | `box-shadow`, `border-radius`, `filter`, `width`, `height`, `margin` | 1–3 (en esta skill, `width` y `margin` nunca; `height` solo en la excepción del acordeón del paso 4 de `SKILL.md`) |

Esta tabla es el **presupuesto técnico** (regla única del límite de elementos; [carga-y-ambiente.md](carga-y-ambiente.md) remite aquí). El **presupuesto de atención** (2–3 elementos que la persona ve moverse a la vez) es otro fin y está en [coreografia.md](coreografia.md). Meta: 60 cuadros por segundo (16,7 por cuadro). `will-change` solo durante la animación conocida, nunca fijo en todo.
