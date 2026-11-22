# Técnicas avanzadas sin librerías

> Adaptado de `SKILL.md` (`emil-design-eng`, de Emil Kowalski, licencia MIT). Modificado: traducido al español, condensado y pasado a HTML (lenguaje de páginas web), hojas de estilo y JavaScript sin React ni Motion.

Duraciones en milisegundos.

## Rendimiento percibido

- Un indicador giratorio más rápido hace sentir la carga más rápida (mismo tiempo real).
- Un selector de 180 se siente más ágil que uno de 400.
- Tras la primera información emergente, las vecinas aparecen sin espera ni animación.
- Con la curva de desaceleración, 200 se siente más rápido que 200 con `ease-in`: el movimiento empieza ya.

## `clip-path` como herramienta

`clip-path: inset(arriba derecha abajo izquierda)` «se come» el elemento desde cada lado. `inset(0 100% 0 0)` = oculto desde la derecha; `inset(0)` = visible. Se anima con transición y no afecta la maquetación.

- **Revelar imagen al desplazarse:** receta en [recetas.md](recetas.md).
- **Mantener para borrar:** receta en [recetas.md](recetas.md).
- **Pestañas con color perfecto:** receta en [recetas.md](recetas.md).
- **Comparador de imágenes deslizante** (antes y después):

```html
<div class="comparador">
  <img src="antes.jpg" alt="Antes"><img class="despues" src="despues.jpg" alt="Después">
  <input type="range" min="0" max="100" value="50" aria-label="Comparar antes y después">
</div>
```
```css
.comparador { position: relative; } .comparador img { display: block; width: 100%; }
.despues { position: absolute; inset: 0; clip-path: inset(0 50% 0 0); }
.comparador input { position: absolute; inset: auto 0 8px; width: 100%; }
```
```js
rango.addEventListener('input', () => { despues.style.clipPath = `inset(0 ${100 - rango.value}% 0 0)`; });
```

Usar un `<input type="range">` da teclado y lector de pantalla gratis.

## 3D (tres dimensiones) con `preserve-3d` (voltear una tarjeta, una moneda)

```css
.tarjeta { transform-style: preserve-3d; transition: transform var(--mov-focal) var(--mov-entrada-salida); }
.tarjeta.volteada { transform: rotateY(180deg); }
.cara, .dorso { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
.dorso { transform: rotateY(180deg); }
.escena { perspective: 1000px; }
@media (prefers-reduced-motion: reduce) { .tarjeta { transition: none; } }
```

En Safari usa también el prefijo `-webkit-backface-visibility`. Úsalo como momento focal, una vez.

## Arrastrar para descartar (gesto)

```js
let inicio = null, t0 = 0, id = null;
hoja.addEventListener('pointerdown', (e) => {
  if (id !== null) return;                   // protección multitáctil: ignora un segundo dedo
  id = e.pointerId; inicio = e.clientY; t0 = performance.now();
  hoja.setPointerCapture(id);                // sigue aunque el dedo salga del elemento
  hoja.style.transition = 'none';
});
hoja.addEventListener('pointermove', (e) => {
  if (e.pointerId !== id) return;
  let d = e.clientY - inicio;
  if (d < 0) d = d / 4;                      // fricción hacia arriba en vez de pared
  hoja.style.transform = `translateY(${d}px)`; // en el elemento, no en una variable del padre
});
function soltar(e, cancelado) {
  if (e.pointerId !== id) return;            // el pointerup de otro dedo no cuenta
  const d = e.clientY - inicio, v = d / (performance.now() - t0); // con dirección: hacia arriba es negativa
  id = inicio = null; hoja.style.transition = ''; hoja.style.transform = ''; // vuelve a su sitio antes de cerrar
  if (!cancelado && d > 0 && (d > 120 || v > 0.11)) cerrar(hoja); // solo hacia abajo, por distancia o velocidad (px/ms)
}
hoja.addEventListener('pointerup', (e) => soltar(e, false));
hoja.addEventListener('pointercancel', (e) => soltar(e, true));        // el sistema robó el gesto
hoja.addEventListener('lostpointercapture', (e) => soltar(e, true));
```

Agrega `touch-action: none` a la manija de arrastre y un botón «Cerrar» como alternativa. Los resortes de Motion no se usan aquí; el asentamiento lo hace la transición con `var(--mov-cajon)`.

## FLIP (Primero, Último, Invertir, Reproducir: animar un cambio de posición con `transform`)

Primero (medir), Último (aplicar el cambio y medir), Invertir (`transform` con la diferencia), Reproducir (quitar el `transform` con transición).

```js
const estandar = aMs(getComputedStyle(document.documentElement).getPropertyValue('--mov-estandar')); // aMs en recetas.md
const a = el.getBoundingClientRect();
cambiarLista();
const b = el.getBoundingClientRect();
el.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)` }, { transform: 'none' }],
  { duration: estandar, easing: 'cubic-bezier(0.77, 0, 0.175, 1)' });
```

## Reglas de rendimiento

- Solo `transform` y `opacity`; `width`, `height`, `margin`, `padding`, `top`, `left` recalculan maquetación, pintura y composición en cada cuadro.
- Las variables de hojas de estilo se heredan: cambiar `--x` en un padre recalcula el estilo de todos los hijos. Pon el `transform` directo en el elemento.
- Las animaciones de hojas de estilo de `transform` y `opacity` suelen ir fuera del hilo principal; las de `requestAnimationFrame` pierden cuadros mientras la página carga. Movimiento fijo → hojas de estilo; dinámico → `element.animate()` o JavaScript.
- Desenfoque menor de 20 píxeles; en Safari es caro.

## Depuración

- **Cámara lenta:** multiplica la duración ×2 a ×5. Mira si los colores se cruzan limpio, si la curva arranca o frena brusco, si el origen es el correcto y si opacidad, transformación y color van sincronizados.
- **Cuadro a cuadro:** panel de animaciones de las herramientas del navegador.
- **Dispositivo real:** los gestos se prueban en un iPhone de verdad (Safari con inspector remoto por cable).
- **Al día siguiente:** con ojos frescos se ven imperfecciones que en el momento no.
