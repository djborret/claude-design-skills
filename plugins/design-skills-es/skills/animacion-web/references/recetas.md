# Recetas en HTML (lenguaje de páginas web), hojas de estilo y JavaScript sin librerías

> Adaptado de `RECIPES.md` (`animate`, de Emil Kowalski, licencia MIT). Modificado: traducido al español, condensado y reescrito en HTML, hojas de estilo y JavaScript sin librerías.

Se quitaron las dependencias de React y Base UI (librería de componentes): el origen lo fijas tú en las hojas de estilo y la entrada se hace con una clase que pone JavaScript, que funciona en iOS (sistema del iPhone) y Safari 15 o posterior. Las curvas son las variables `--mov-*` de [SKILL.md](../SKILL.md).

Las recetas marcadas **[probada]** están en [ejemplos/demo.html](../ejemplos/demo.html) (probada el 2026-11-06 con `ver.mjs` en un navegador de motor Chromium y `qa.mjs` en Chromium y WebKit). Todas las duraciones salen de las variables `--mov-*`; los milisegundos fijos que quedan están en la tabla de excepciones de `SKILL.md`.

---

## Patrón base: entrar y salir con una clase (sirve en Safari 15)

`@starting-style` no sirve en Safari 15 (ver [compatibilidad.md](compatibilidad.md)). Este patrón hace lo mismo en todos los navegadores:

```js
function limpiarCierre(el) {     // cada ciclo retira la escucha y el respaldo del cierre anterior
  clearTimeout(el.finCierre);
  if (el.alTerminar) el.removeEventListener('transitionend', el.alTerminar);
  el.alTerminar = null;
}

function abrir(el) {
  limpiarCierre(el);
  el.hidden = false;
  el.offsetWidth;               // fuerza al navegador a pintar el estado inicial
  el.classList.add('abierto');  // la transición va del estado inicial a .abierto
}

function cerrar(el) {
  el.classList.remove('abierto');
  limpiarCierre(el);
  const fin = () => { limpiarCierre(el); if (!el.classList.contains('abierto')) el.hidden = true; };
  // Solo cuenta el fundido del propio elemento: ignora hijos y otras propiedades (color, transform)
  el.alTerminar = (e) => { if (e.target === el && e.propertyName === 'opacity') fin(); };
  el.addEventListener('transitionend', el.alTerminar);
  el.finCierre = setTimeout(fin, 400); // respaldo si no llega transitionend; más largo que cualquier cierre
}
```

Si el cierre lo define otra propiedad (por ejemplo `transform` en un cajón), cambia `'opacity'` por esa. Si se cierra a medio abrir, la transición retoma desde donde va (por eso aquí no se usan `@keyframes`).

---

## Foco por tipo de componente (regla única de las tres skills)

`revision-de-pagina` y `direccion-visual` remiten aquí; no la copies.

| Componente | Al abrir | Dentro | Al cerrar |
|---|---|---|---|
| Desplegable sencillo (botón con `aria-expanded` que muestra una lista de botones o enlaces; el menú de `ejemplos/demo.html`) | El foco **se queda** en el botón | Tab recorre las opciones | Al elegir, con Escape o al hacer clic fuera, el foco vuelve al botón |
| Menú de acciones (`role="menu"` con `role="menuitem"`) | El foco **entra** en la primera opción | Flechas arriba y abajo; Tab sale y cierra | Escape o elegir: el foco vuelve al botón |
| Ventana modal, cajón u hoja inferior | El foco **entra** en el primer control (o en el botón seguro, como «No») | Tab no sale de la ventana | Escape cierra; el foco vuelve al botón que la abrió |
| Confirmación en línea (anular de la demo) | El foco entra en el botón seguro («No») | Tab normal | «No» o Escape: el foco vuelve al botón de origen |
| Aviso (`role="status"`) | No roba el foco | Si trae un botón («Deshacer»), se alcanza con Tab | Escape lo cierra si tiene botón |
| Acordeón | El foco se queda en el botón del encabezado (`aria-expanded`) | — | — |

---

## Pulsar un botón [probada]

```css
.boton { transition: transform var(--mov-rapida) var(--mov-salida); }
.boton:active { transform: scale(0.97); }
```

`scale()` también escala el texto y los íconos: por eso se siente como una pulsación física. `:active` funciona igual en táctil; el «hover» se controla aparte.

---

## Menú desplegable o ventana pequeña [probada]

Crece desde el botón que lo abre, no desde el aire.

```css
.menu {
  transform-origin: top left;   /* la esquina pegada al botón; cámbiala si el menú abre hacia arriba o a la derecha */
  opacity: 0;
  transform: scale(0.95);
  transition: opacity var(--mov-estandar) var(--mov-salida), transform var(--mov-estandar) var(--mov-salida);
}
.menu.abierto { opacity: 1; transform: none; }
```

Abre y cierra con `abrir()` y `cerrar()`, con `aria-expanded` en el botón. Foco: según su tipo (tabla «Foco por tipo de componente»).

---

## Información emergente

Igual que el menú, más rápida (`--mov-rapida`) y con `scale(0.97)`. Detalle que casi nadie hace: cuando ya hay una abierta, las vecinas aparecen sin espera ni animación.

```css
.tip { transform-origin: bottom center; transition: transform var(--mov-rapida) var(--mov-salida), opacity var(--mov-rapida) var(--mov-salida); }
.tip.instantanea { transition-duration: 0ms; }
```

---

## Ventana modal

La única ventana que queda centrada. El fondo se desvanece al mismo tiempo para que se lean como una sola superficie.

```css
.modal { transform-origin: center; opacity: 0; transform: scale(0.96);
  transition: opacity var(--mov-estandar) var(--mov-salida), transform var(--mov-estandar) var(--mov-salida); }
.modal.abierto { opacity: 1; transform: none; }
.fondo { opacity: 0; transition: opacity var(--mov-estandar) var(--mov-salida); }
.fondo.abierto { opacity: 1; }
```

`<dialog>` no existe en todo Safari 15 (ver [compatibilidad.md](compatibilidad.md)): en ese caso usa un `<div role="dialog" aria-modal="true">`. Foco: tabla «Foco por tipo de componente».

---

## Cajón u hoja inferior

```css
.cajon { transform: translateY(100%); transition: transform calc(var(--mov-estandar) * 2) var(--mov-cajon); } /* excepción: cajón hasta 500 ms */
.cajon.abierto { transform: translateY(0); }
```

Foco: como en la ventana modal (tabla «Foco por tipo de componente»). Si además se arrastra, ver «Arrastrar para descartar» en [tecnicas-avanzadas.md](tecnicas-avanzadas.md).

---

## Aviso [probada]

Transición, no `@keyframes`: si llegan dos avisos seguidos, el segundo no reinicia al primero. Entra desde abajo y sale por abajo, más rápido.

```css
.aviso { opacity: 0; transform: translateY(100%);
  transition: opacity calc(var(--mov-estandar) * 0.7) var(--mov-salida),
              transform calc(var(--mov-estandar) * 0.7) var(--mov-salida); }        /* salida: 70 % */
.aviso.abierto { opacity: 1; transform: none; transition-duration: var(--mov-estandar); } /* entrada */
```

Pausa el temporizador de cierre si la pestaña está oculta (`document.hidden`) o si el puntero está encima. Foco: tabla «Foco por tipo de componente».

---

## Acordeón

Cuándo se anima: excepción del acordeón en el paso 4 de `SKILL.md`. Si aplica, la altura se mide con JavaScript porque Safari 15 no anima hacia `auto`.

```css
.contenido { overflow: hidden; transition: height var(--mov-estandar) var(--mov-salida), opacity var(--mov-estandar) var(--mov-salida); }
.contenido.cerrando { transition-duration: calc(var(--mov-estandar) * 0.7); } /* la salida dura el 70 % */
```
```js
contenido.classList.toggle('cerrando', !abierto);
contenido.style.height = abierto ? contenido.scrollHeight + 'px' : '0px';
```

Foco: tabla «Foco por tipo de componente»; el contenido cerrado lleva `hidden` al terminar para salir del orden de Tab.

---

## Lista escalonada (solo si aparece como lista)

Para una lista que la persona ve de vez en cuando, nunca para todas las secciones de una página ni para texto de mercadeo (regla 4 de `SKILL.md`: ese texto nunca parte oculto).

```css
.js-mov .item { opacity: 0; transform: translateY(8px); }
.js-mov .lista.visible .item { opacity: 1; transform: none;
  transition: opacity var(--mov-estandar) var(--mov-salida), transform var(--mov-estandar) var(--mov-salida); }
.lista.visible .item:nth-child(2) { transition-delay: 50ms; }
.lista.visible .item:nth-child(3) { transition-delay: 100ms; }
.lista.visible .item:nth-child(4) { transition-delay: 150ms; }
```

Total menor de 500 milisegundos. El escalonado nunca bloquea los clics mientras corre. Pon `.js-mov` en `<html>` al **final** de la inicialización: si el script falla antes, nada queda oculto.

---

## Anular con confirmación y atajo de mantener pulsado [probada]

Para acciones que no se deshacen (anular una solicitud). **La vía principal es una confirmación normal:** el clic, el toque o Enter abren «¿Anular la solicitud?» con «Sí, anular» y «No» (el foco entra en «No»; Escape o «No» cierran y el foco vuelve al botón). Mantener pulsado es solo un atajo del puntero; nunca exijas sostener una tecla (WCAG, pautas de accesibilidad web: criterios 2.1.1 teclado y 2.5.2 cancelación del puntero).

```css
.confirmar { position: relative; overflow: hidden; transition: transform var(--mov-rapida) var(--mov-salida); }
.confirmar .relleno { position: absolute; inset: 0; background: var(--color-peligro);
  clip-path: inset(0 100% 0 0); transition: clip-path var(--mov-estandar) var(--mov-salida); }   /* soltar */
.confirmar.presionado .relleno { clip-path: inset(0 0 0 0); transition: clip-path 2s linear; } /* pulsar */
.confirmar.listo .relleno { clip-path: inset(0 0 0 0); }
.confirmar.presionado { transform: scale(0.97); }
@media (prefers-reduced-motion: reduce) {
  /* incluye .presionado .relleno: con menos especificidad, la transición de 2 s seguiría viva */
  .confirmar, .confirmar .relleno, .confirmar.presionado .relleno { transition: none; }
  .confirmar.presionado { transform: none; }                        /* sin la escala 0,97 */
  .confirmar.presionado .relleno { clip-path: inset(0 100% 0 0); } /* sin barra: progreso en texto («Mantén… 2 s») */
}
```

- Confirma con un **temporizador propio de 2 s** desde `pointerdown`, no con `transitionend` (con movimiento reducido la transición no existe y el evento no llega). Al cumplirse, marca `.listo` y escribe «Suelta para anular».
- La acción se ejecuta en `pointerup` solo si está `.listo` y el punto de soltar está dentro del botón (`getBoundingClientRect`). Guarda `e.pointerId` e ignora otros punteros.
- Cancela en `pointerleave`, en `pointercancel` y en el **primer `pointermove` fuera del rectángulo** (en táctil el navegador retiene el dedo y no avisa `pointerleave`). Volver a entrar no reactiva: hace falta un nuevo `pointerdown`. Cada `pointerdown` limpia los temporizadores del gesto anterior.
- Si la página tiene una demostración automática, que use su propio estado (nunca `presionar()` con un puntero falso) y que se detenga y cancele todos sus temporizadores al primer `pointerdown`, tecla o foco real (como en `ejemplos/demo.html`).
- `linear` es correcto: es una barra de progreso. El color de peligro debe dar 4,5 a 1 con el blanco (el rojo `#B42318` de la demo da 6,57 a 1; `#E0564A` no sirve: 3,75 a 1).

---

## Indicador de pestañas con color perfecto

Duplica la lista de pestañas, dale a la copia el estilo «activo» y recórtala para que solo se vea la pestaña activa; anima el recorte. La copia lleva `aria-hidden="true"` e `inert`: no la leen los lectores de pantalla ni entra en el orden de Tab. El foco se mueve con las flechas en la lista original.

```css
.pestanas-copia { clip-path: inset(0 60% 0 20%); transition: clip-path var(--mov-estandar) var(--mov-entrada-salida); }
```

El texto y el fondo cambian juntos porque es un solo elemento que se revela.

---

## Revelar una imagen al desplazarse (una sola vez, solo en mercadeo)

Máximo una revelación con intención por pantalla. Nunca en pantallas que se usan a diario. Solo imágenes: el texto sigue la regla 4 de `SKILL.md`.

```css
.js-mov .revelar { clip-path: inset(0 0 100% 0); transition: clip-path var(--mov-focal) var(--mov-entrada-salida); }
.js-mov .revelar.visible { clip-path: inset(0 0 0 0); }
```
```js
try {
  const io = new IntersectionObserver((entradas) => {
    for (const e of entradas) if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -100px 0px' });
  document.querySelectorAll('.revelar').forEach((el) => io.observe(el));
} catch (err) {
  document.documentElement.classList.remove('js-mov'); // salida de recuperación: si el observador falla, todo visible
}
```

La clase `.js-mov` va en `<html>` y la pone el script al final de su inicialización (regla 4 de `SKILL.md`). Para una imagen visible al cargar (sin desplazarse), no uses el observador: añade `.visible` en el siguiente cuadro, `requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('visible')))`, para que la transición arranque.

`unobserve` = se dispara una vez. Volver a animar cada vez que pasa es una interfaz peleando con quien lee.

---

## Disimular un fundido que no cuadra

Cuando dos estados se ven superpuestos y ningún ajuste de curva lo arregla, desenfoca la costura (menos de 20 píxeles; en Safari el desenfoque es caro).

```css
.contenido { transition: filter var(--mov-estandar) ease, opacity var(--mov-estandar) ease; }
.contenido.cambiando { filter: blur(2px); opacity: 0.7; }
```

---

## Desde JavaScript, sin librería

`element.animate()` (interfaz de animación del navegador; soporte en [compatibilidad.md](compatibilidad.md)) da rendimiento de hojas de estilo con control desde código:

```js
// Convierte '550ms' o '0.55s' a milisegundos; parseFloat solo con '0.55s' daría 0,55 ms.
const aMs = (v) => { v = v.trim(); return v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000; };
const focal = aMs(getComputedStyle(document.documentElement).getPropertyValue('--mov-focal')); // la misma variable
if (!reducir.matches) {
  el.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }],
    { duration: focal, fill: 'forwards', easing: 'cubic-bezier(0.77, 0, 0.175, 1)' });
}
```
