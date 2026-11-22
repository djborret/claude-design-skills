# Compatibilidad: iOS (sistema del iPhone) y Safari 15 o posterior

**Matriz única de Safari 15 para las tres skills** (`animacion-web`, `direccion-visual` y `revision-de-pagina` la enlazan; no la copies). Una función sin soporte en Safari 15 solo es falla si la página depende de ella; si es una mejora que se ignora sin daño, es mejora opcional.

Mínimo de esta skill (el mismo que usa `qa.mjs`, la herramienta de QA (aseguramiento de calidad) incluida en el plugin, con la consulta browserslist `iOS >= 15, Safari >= 15, Chrome >= 120, ChromeAndroid >= 120, Edge >= 120, Samsung >= 24, Firefox ESR`): iOS y Safari 15 o posterior. Datos consultados el 2026-11-06 en `@mdn/browser-compat-data` 6.1.5 (base de compatibilidad de navegadores de Mozilla, licencia CC0 de dominio público), sin internet. Tras la instalación de las herramientas, la copia local queda en `${CLAUDE_PLUGIN_ROOT}/tools/node_modules`.

[V] = comprobado en esos datos · [P] = pendiente de probar en un iPhone real con Safari 15.

| Función | Safari / iOS desde | ¿Sirve en Safari 15? | Qué hacer |
|---|---|---|---|
| `@starting-style` (estado inicial al insertar) | 17.5 / 17.5 | **No** [V] | Patrón de clase de [recetas.md](recetas.md) (quitar `hidden`, forzar pintado, añadir `.abierto`). No combines los dos métodos en el mismo elemento: elige el de clase |
| `transition-behavior: allow-discrete` (animar `display`) | 17.4 / 17.4 | **No** [V] | Mismo patrón de clase con `hidden` y `transitionend` |
| Curva `linear()` (resortes simulados en hojas de estilo) | 17.2 / 17.2 | **No** [V] | Usa las curvas `cubic-bezier` de la marca. Si alguna vez se aprueba `linear()`, ponla en segunda línea para que Safari 15 se quede con la primera: `transition-timing-function: var(--mov-salida); transition-timing-function: linear(...);` |
| Transiciones de vista `document.startViewTransition()` | 18 / 18 | **No** [V] | Detección: `if (document.startViewTransition) document.startViewTransition(cambiar); else cambiar();` (el cambio ocurre igual, sin animación) |
| Transiciones de vista entre páginas `@view-transition` | 18.2 / 18.2 | **No** [V] | Ignorada sin daño en navegadores viejos; no dependas de ella |
| Animación ligada al desplazamiento `animation-timeline` y `view()` | 26 / 26 | **No** [V] | `IntersectionObserver` (Safari 12.1) con una clase. Si la usas como extra: `@supports (animation-timeline: view()) { ... }` |
| `clip-path: inset()` | 9.1 (sin prefijo) / 9.3 | Sí [V] | Libre |
| `element.animate()` (interfaz de animación del navegador) | 13.1 / 13.4 | Sí [V] | Libre. Las opciones `rangeStart`, `rangeEnd` y `timeline` son nuevas: no las uses |
| `IntersectionObserver` | 12.1 / 12.2 | Sí [V] | Libre |
| `prefers-reduced-motion` | 10.1 / 10.3 | Sí [V] | Obligatorio |
| Propiedad `translate` independiente | 14.1 / 14.5 | Sí [V] | Libre, aunque `transform` es más seguro |
| `inset` (atajo de posición) | 14.1 / 14.5 | Sí [V] | Libre |
| Selector `:has()` | 15.4 / 15.4 | **No en 15.0–15.3** [V] | No lo uses para mostrar u ocultar con animación; usa una clase |
| `<dialog>` | 15.4 / 15.4 | **No en 15.0–15.3** [V] | `<div role="dialog" aria-modal="true">` con manejo de foco |
| `setPointerCapture` (arrastrar) | 13 / 13 | Sí [V] | Libre |
| `:focus-visible` | 15.4 / 15.4 | **No en 15.0–15.3** [V] | Respaldo: `:focus { outline: … }` y luego `:focus:not(:focus-visible) { outline: none; }` (Safari 15.0 descarta la segunda regla y conserva el anillo) |
| `text-wrap: balance` / `pretty` | 17.5 / 17.5 · 26 / 26 | **No** [V] | **Mejora opcional, nunca falla**: el título se parte normal en Safari 15 |
| `content-visibility` | 18 / 18 | **No** [V] | Mejora opcional; la base es paginar o acortar la lista |
| `scrollbar-color` | sin soporte | **No** [V] | Mejora opcional, solo de estilo |
| `::selection` | 1.1 / sin soporte en iOS | **No en iOS** [V] | Mejora opcional |
| `line-clamp` sin prefijo | 18.2 / 18.2 (`-webkit-line-clamp` desde 5 / 4.2) | **Solo con prefijo** [V] | `display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden;` |
| `accent-color` | 15.4 / 15.4 | **No en 15.0–15.3** [V] | Mejora opcional |

**Pendiente [P]:** que el comportamiento visual (no solo el soporte) se vea igual en un iPhone real con Safari 15. Las pruebas de esta skill se hicieron con un navegador de motor Chromium vía `ver.mjs`; para WebKit (motor de Safari) corre `qa.mjs` (comandos en la sección 5 de [SKILL.md](../SKILL.md)).

## Cómo volver a comprobar

Después de instalar las herramientas del plugin (sección 5 de `SKILL.md`):

```bash
cd "${CLAUDE_PLUGIN_ROOT}/tools" && node -e "
const b=require('./node_modules/@mdn/browser-compat-data/data.json');
const n='css.at-rules.starting-style'.split('.').reduce((o,k)=>o[k],b);
console.log(n.__compat.support.safari, n.__compat.support.safari_ios)"
```
