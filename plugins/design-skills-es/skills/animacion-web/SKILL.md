---
name: animacion-web
description: "Crea o revisa animaciones y transiciones en páginas web hechas con HTML (lenguaje de páginas web), CSS (hojas de estilo) y JavaScript sin librerías, con criterio sobrio y compatible con iPhone y Safari 15 o posterior. Úsala cuando pidan \"anima esto\", \"agrega movimiento\", \"dale movimiento\", \"transición\", \"que se sienta vivo\", \"micro-interacción\", \"revisa las animaciones\", \"se mueve raro\", \"se siente lento\", o antes de entregar una demo, solo si tiene movimiento. No es para el estilo general de la página (eso es direccion-visual) ni para la revisión completa (revision-de-pagina). Reúne el criterio de animate, motion-design, review-animations, emil-design-eng y la parte de animación de impeccable; para animación, prefiérela a ellas."
---

# Animación web (crear y revisar animaciones)

Skill para demos y páginas de la marca del cliente y de marcas blancas. En las skills cada sigla se explica la primera vez en cada archivo (glosario al final); **en las respuestas al usuario, explica cada sigla la primera vez que aparece en la respuesta**; en el texto de la página que construyes, la primera vez que aparece. Fusiona el criterio de Emil Kowalski (`animate`, `review-animations`, `emil-design-eng`), los patrones de accesibilidad y estados de LottieFiles (`motion-design`) y la regla anti-IA (inteligencia artificial) de `impeccable`. Créditos en [AVISOS-DE-TERCEROS.md](AVISOS-DE-TERCEROS.md).

**Dos modos:** CREAR (escribir la animación) y REVISAR (evaluar la que ya existe); si no está claro, pregunta cuál en una línea. **No aplica** a videos, PowerPoint ni apps nativas. Para elegir un componente completo: si tienes instalada la skill `pick-ui-library`, úsala antes; si no, parte de las recetas de esta skill.

**Postura:** decide tú, da la razón en una línea y escribe el código. No le presentes al usuario un menú de opciones de curvas o tiempos. A veces la mejor respuesta es «esto no se anima»: eso es un éxito, no una evasión.

## 1. Variables de la marca (una sola fuente)

Si la página ya tiene variables de movimiento, úsalas; no crees un sistema paralelo. Si no, pega este bloque (es el perfil institucional). Cada marca blanca reemplaza solo las tres líneas de duración (`--mov-rapida`, `--mov-estandar` y `--mov-focal`) ([references/personalidad-marca.md](references/personalidad-marca.md)); las recetas usan estas variables, no milisegundos sueltos.

```css
:root {
  --mov-salida: cubic-bezier(0.23, 1, 0.32, 1);        /* entrar y salir (curva fuerte de desaceleración) */
  --mov-entrada-salida: cubic-bezier(0.77, 0, 0.175, 1); /* mover o transformar algo que ya está en pantalla */
  --mov-cajon: cubic-bezier(0.32, 0.72, 0, 1);          /* cajones y hojas inferiores, estilo iPhone */
  --mov-rapida: 150ms;   /* pulsar, información emergente */
  --mov-estandar: 200ms; /* menús, avisos, cambios de estado */
  --mov-focal: 550ms;    /* solo el único momento focal de la pantalla */
  --mov-reducida: calc(var(--mov-estandar) * 0.6); /* fundido con movimiento reducido; se deriva, no se edita */
}
```

**No aproximes valores.** Toda curva y duración sale de esta skill. Nada de inventar `cubic-bezier(0.4, 0, 0.2, 1)` (la curva genérica de Material Design) porque «se ve conocida».

## 2. Reglas anti-IA

El «desvanecer y subir» genérico en todo es la firma de una página hecha por IA: como dice `impeccable`, eso, la tarjeta que se eleva, el paralaje o la aparición al desplazarse no son una idea de movimiento.

1. **Como máximo un momento focal por pantalla** (ninguno también vale), propio del producto: la cifra del crédito aprobado que se arma, la tarjeta de socio que se voltea, la firma que se dibuja. No «todo sube al entrar».
2. **Prohibido por defecto** (solo con una razón escrita): aparición al desplazarse en cada sección; tarjetas que flotan con sombra al pasar el puntero; manchas o degradados que se mueven de fondo; paralaje decorativo; contadores que corren en cada carga; rebote en botones; animaciones en bucle sin función. Nunca conviertas cada sección en una lista escalonada.
3. **Inventario al terminar:** lista cada animación con su propósito en una palabra. Si alguna no tiene propósito, sobra.
4. **Contenido visible sin JavaScript (regla única de las tres skills).** El estado inicial oculto se activa con una clase (`.js-mov`) que el script pone **al final** de su inicialización: eso protege de fallos *anteriores*; para fallos *posteriores* (un observador o una función que no llega a correr) deja una salida de recuperación que quite `.js-mov`. **El texto de mercadeo nunca parte oculto ni atenuado:** una opacidad parcial no garantiza contraste (`#141414` al 40 % sobre blanco da 2,58:1, por debajo de 4,5:1). Solo una imagen puede partir oculta.
5. **Cuanto menos, mejor.** Ante la duda, menos movimiento. Si el brief describe un público mayor o desconfiado (por ejemplo, en servicios financieros), lo probable es que prefiera páginas tranquilas y claras: confianza antes que diversión.

## 3. Modo CREAR

Recorre los pasos en orden. Los pasos 1 y 2 son puertas: si no pasan, no escribas animación.

### Paso 1. ¿Debe animarse?

| Frecuencia de uso | Decisión |
|---|---|
| Más de 100 veces al día (atajos de teclado, abrir el buscador) | **Nunca animar.** Para aquí. |
| Decenas de veces al día (pasar el puntero, navegar una lista) | Casi imperceptible, o nada |
| Ocasional (ventanas modales, cajones, avisos) | Animación estándar |
| Rara o primera vez (bienvenida, trámite aprobado) | Aquí vive el deleite |

Los atajos de teclado frecuentes (primera fila) no se animan. Un botón activado con Enter o Espacio conserva la misma respuesta que con clic (abrir un menú, mostrar un aviso). Los datos que la persona lee o usa (una tabla de cuotas, una gráfica de saldo) no se mueven por estilo.

### Paso 2. ¿Para qué? (nómbralo en una palabra)

**Respuesta** (la interfaz oyó a la persona) · **Ubicación** (de dónde vino o a dónde fue algo) · **Estado** (hacer legible un cambio) · **Continuidad** (evitar un salto brusco) · **Explicación** (mostrar cómo funciona; solo mercadeo o bienvenida) · **Deleite** (solo en uso raro o primera vez). Si no lo puedes nombrar, no lo construyas.

### Paso 3. Herramienta: la más barata que sirva

| Necesidad | Herramienta |
|---|---|
| Pasar el puntero, pulsar, color, un estado que cambias con una clase | Transición de hojas de estilo (`transition`) |
| Algo que aparece al insertarse | Clase añadida con JavaScript en el siguiente cuadro (funciona en Safari 15); `@starting-style` solo como mejora (ver compatibilidad) |
| Movimiento fijo que debe ir fluido aunque la página esté cargando | Animación de hojas de estilo (`@keyframes`) |
| Control desde código sin librería | `element.animate()` de la interfaz de animación del navegador |
| Resortes complejos, transiciones de página compartidas | GSAP (GreenSock Animation Platform, librería externa) **solo con aprobación previa del usuario**; ver [references/gsap.md](references/gsap.md) |

No instales ni enlaces librerías (ni React, ni GSAP, ni Motion) para un desvanecido. Nada de servidores externos de librerías sin permiso.

### Paso 4. Propiedades

- Solo `transform` y `opacity` (y `clip-path` para revelar). También se permiten el color en «hover» y `filter` en 1 a 3 elementos, nunca en bucle. Nunca `width`, `margin`, `padding`, `top`, `left`.
- **Acordeón (excepción única de propiedades; `recetas.md`, `accesibilidad.md` y `revision-de-pagina` remiten aquí): por defecto `<details>` nativo, sin animación. Excepción: acordeón animado de 250 ms o menos, solo en preguntas frecuentes y con la razón escrita en el plan; ahí animar `height` (y solo `height`) medido con JavaScript no es falla.**
- **Nunca `scale(0)`.** Empieza en `scale(0.95)` (entre 0,9 y 0,97) más `opacity: 0`. Nada aparece de la nada.
- **Origen en el disparador:** los menús e información emergente crecen desde el botón que los abre (`transform-origin: top left`, etc.). Las ventanas modales quedan centradas.
- Nunca solo opacidad en un cambio importante: acompáñala de una transformación pequeña (8 píxeles o escala 0,97). Excepción: fundido solo cuando no hay desplazamiento (contenido que se reemplaza en el mismo sitio).
- No muevas a los hijos cambiando una variable en el padre: pon el `transform` en el elemento mismo.
- `translateY(100%)` en porcentaje (relativo al propio tamaño) mejor que píxeles fijos.

### Paso 5. Curva y duración

| Situación | Curva |
|---|---|
| Entrar o salir | `var(--mov-salida)` |
| Moverse o transformarse en pantalla | `var(--mov-entrada-salida)` |
| Cajón u hoja inferior | `var(--mov-cajon)` |
| Pasar el puntero, cambio de color | `ease` |
| Progreso constante (barra, mantener pulsado) | `linear` |

**Nunca `ease-in` en interfaz**: arranca lento justo cuando la persona está mirando. También para salir se usa `--mov-salida`, con salida más corta.

| Elemento | Duración (milisegundos) |
|---|---|
| Pulsar un botón | 100–160 |
| Información emergente, ventanas pequeñas | 125–200 |
| Menús desplegables, selectores | 150–250 |
| Ventanas modales, cajones | 200–500 (modal 250, cajón hasta 500) |
| Pasar el puntero | entrar menos de 100, salir 150–200 |
| Cambio de vista o de página | 300–500 |
| El único momento focal | 500–800 |

La interfaz va **por debajo de 300 milisegundos**, salvo estas excepciones (tabla única; valen igual en CREAR y en REVISAR): cajones hasta 500 · cambio de vista o de página 300–500 · confirmación de mantener pulsado 2 s · momento focal 500–800 · acordeón hasta 250 (paso 4) · respaldo de `cerrar()` de 400 (no es una animación). En celular, multiplica por 0,8 y usa 1 o 2 propiedades. Escalonado: 30–80 milisegundos entre elementos y **total siempre menor de 500 milisegundos**.

Rebote: casi nunca. Solo un sobrepaso leve (máximo 5 %) en el éxito de un trámite.

### Paso 6. Interrupción y salida

- Lo que se dispara rápido (avisos, interruptores) usa **transiciones**, que retoman desde el valor actual; las `@keyframes` reinician desde cero.
- **Sale por donde entró** y la salida dura entre el 65 % y el 75 % de la entrada.
- **Tiempo asimétrico donde la persona decide:** mantener pulsado dura 2 segundos lineal; soltar vuelve en `--mov-estandar`. En acciones que no se deshacen, la vía principal es una confirmación normal (clic, toque o Enter); mantener pulsado es solo un atajo del puntero que se completa al soltar (ver [references/recetas.md](references/recetas.md)).

### Paso 7. Movimiento reducido y puntero (se entregan con la animación, no después)

```css
@media (hover: hover) and (pointer: fine) {
  .boton:hover { background: var(--color-hover); } /* en táctil, tocar dispara falsos «hover» */
}
@media (prefers-reduced-motion: reduce) {
  .panel { transition: opacity var(--mov-reducida) ease; transform: none; } /* menos y más suave, no cero */
}
```

Qué se quita, qué se conserva y cuánto dura: regla única en [references/accesibilidad.md](references/accesibilidad.md) («Movimiento reducido»). En JavaScript: `matchMedia('(prefers-reduced-motion: reduce)').matches`.

### Qué le entregas al usuario

El código y, en máximo 4 líneas de lenguaje llano: qué se anima y para qué; qué se decidió **no** animar y por qué; los ingredientes (herramienta, propiedades, curva, duración); y qué mirar en el video de `ver.mjs` (sección 5) (si el resultado depende de la sensación, dilo y no adivines valores).

## 4. Modo REVISAR

Postura: exigente. Señala por defecto; la aprobación se gana. Pero lee primero la regla obligatoria.

### Regla obligatoria: no quitar animaciones sin preguntar

Proponer borrar o reducir es válido y a menudo es el mejor remedio, pero **nunca borres ni quites una animación de una demo sin preguntarle antes al usuario**. Muéstrale qué propones quitar y por qué, espera su respuesta, y compara el antes y el después con `ver.mjs` (video y capturas de las dos versiones).

### Los diez estándares

| # | Estándar | Falla si… |
|---|---|---|
| 1 | Movimiento justificado | No tiene propósito nombrable o solo «se ve bonito» en algo frecuente |
| 2 | Acorde a la frecuencia | Anima atajos de teclado o acciones de más de 100 veces al día |
| 3 | Curva de respuesta | Usa `ease-in` o curvas débiles del navegador en algo deliberado |
| 4 | Interfaz bajo 300 milisegundos | Va más lento sin razón escrita |
| 5 | Origen y física | Parte de `scale(0)` o un menú crece desde el centro |
| 6 | Interrumpible | Usa `@keyframes` en avisos o interruptores |
| 7 | Propiedades baratas | Anima `width`, `height`, `margin`, `top`, `left` (salvo la excepción del acordeón del paso 4) |
| 8 | Accesibilidad | Falta `prefers-reduced-motion`, el «hover» no está controlado o la acción exige sostener una tecla |
| 9 | Asimetría | Mantener pulsado y soltar tienen el mismo tiempo |
| 10 | Cohesión y anti-IA | Personalidad distinta al resto, o el patrón genérico de la sección 2 |

### Alarmas (señálalas apenas las veas)

`transition: all` · `scale(0)` · entradas solo de opacidad sin transformación (salvo un reemplazo en el sitio) · `ease-in` · animación en atajos de teclado · más de 300 milisegundos sin razón · `transform-origin: center` en un menú · `@keyframes` en avisos · propiedades de maquetación · variable en el padre que mueve a los hijos · sin movimiento reducido · «hover» sin controlar · todo entrando a la vez · aparición al desplazarse en cada sección · bucles que siguen fuera de pantalla · contenido oculto si falla el JavaScript · librería externa sin aprobación.

### Remedios, del más barato al más caro

Primero, siempre, lo de accesibilidad (movimiento reducido, foco, teclado): no se pospone por costo. Luego: 1 Borrar (con permiso) → 2 Reducir (menos tiempo, menos recorrido, menos propiedades) → 3 Corregir la curva → 4 Corregir el origen → 5 Hacerla interrumpible → 6 Pasar a `transform`/`opacity` → 7 Tiempo asimétrico → 8 Pulir (desenfoque para disimular un fundido, escalonado) → 9 Cohesión.

### Formato de la revisión

1. **Tabla** (obligatoria), una fila por hallazgo, citando `archivo:línea`:

| Antes | Después | Por qué |
|---|---|---|
| `transition: all 300ms` (`demo.html:120`) | `transition: transform 200ms var(--mov-salida)` | `all` anima propiedades que no deben moverse |

2. **Veredicto por impacto**, del mayor al menor (omite los vacíos): accesibilidad → rompe la sensación → sobra o debe reducirse → rendimiento → interrupción y tiempos → origen y cohesión.
3. **Severidad** por impacto, con la escala común de la skill `revision-de-pagina` (sección «Severidad común»; S1 a S4: bloquea, importante, menor, pulido). Una alarma de esta skill no sube de nivel por sí sola: se clasifica por lo que le hace a la persona.

Si el «sentir» es dudoso: mírala en cámara lenta (duración ×2 a ×5), cuadro a cuadro en las herramientas del navegador, en un iPhone real y otra vez al día siguiente.

## 5. Verificar (los dos modos)

Las herramientas incluidas en el plugin necesitan, una sola vez: Node 20+, `npm install --prefix "${CLAUDE_PLUGIN_ROOT}/tools"` y luego `npx --prefix "${CLAUDE_PLUGIN_ROOT}/tools" playwright-core install chromium firefox webkit`; `ver.mjs` además necesita ffmpeg y Python 3 con Pillow. Variables de entorno opcionales: `BROWSER_PATH` (navegador basado en Chromium para usar en lugar del de Playwright), `PYTHON`, `LOCALE`. Ver el README del plugin. Ejecútalas desde la raíz del proyecto; los resultados quedan en `./reports/`.

1. Antes y después, mira la página con video y capturas:
   ```bash
   node "${CLAUDE_PLUGIN_ROOT}/tools/ver-web/ver.mjs" <archivo.html> --no-menu
   node "${CLAUDE_PLUGIN_ROOT}/tools/ver-web/ver.mjs" <archivo.html> --no-menu --mobile   # tamaño de teléfono
   ```
   Resultado en `reports/ver-web/<nombre>[-mobile]-<fecha>/`: `summary.md` (0 errores y la lista de animaciones detectadas), `screenshots/`, `video.mp4` y `sheets/` (hojas de contacto con el segundo de cada cuadro).
2. Antes de entregar, la prueba de movimiento reducido, WebKit (motor de Safari) y teclado:
   ```bash
   node "${CLAUDE_PLUGIN_ROOT}/tools/qa/qa.mjs" <archivo.html>   # --quick ≈ 1 min, sin Lighthouse
   ```
   Informe en `reports/qa/<nombre>-<fecha>/report.md`; sale con código 1 si hay fallas que bloquean.
3. Abre (o recarga) la página en el navegador, da al usuario la ruta y ofrece abrirla. Si trabajas como subagente o en una prueba, no abras nada: deja la ruta en el informe.
4. Revisa la matriz única de Safari 15 en [references/compatibilidad.md](references/compatibilidad.md) (la enlazan también `direccion-visual` y `revision-de-pagina`): todo debe funcionar en iOS (sistema del iPhone) y Safari 15 o posterior.

## 6. Referencias bajo demanda (carga solo la que necesites)

| Si vas a… | Lee |
|---|---|
| Construir un componente (botón, menú, modal, cajón, aviso, acordeón, mantener para confirmar, pestañas, revelar) | [references/recetas.md](references/recetas.md) |
| Animar éxito, error, validación, carga, foco o deshabilitado en formularios | [references/estados-y-respuesta.md](references/estados-y-respuesta.md) |
| Coordinar varios elementos o un momento focal | [references/coreografia.md](references/coreografia.md) |
| Esqueletos de carga, indicadores giratorios, movimiento de fondo | [references/carga-y-ambiente.md](references/carga-y-ambiente.md) |
| Movimiento reducido, mareo, accesibilidad cognitiva, celular | [references/accesibilidad.md](references/accesibilidad.md) |
| Usar `@starting-style`, `linear()`, transiciones de vista o animación ligada al desplazamiento | [references/compatibilidad.md](references/compatibilidad.md) |
| `clip-path` avanzado, comparador, 3D (tres dimensiones), arrastrar, rendimiento, depuración | [references/tecnicas-avanzadas.md](references/tecnicas-avanzadas.md) |
| Ajustar el tono por marca (institucional o cercano) | [references/personalidad-marca.md](references/personalidad-marca.md) |
| Alguien pide GSAP | [references/gsap.md](references/gsap.md) |

Ejemplo probado de cuatro recetas: [ejemplos/demo.html](ejemplos/demo.html).

## Créditos

Basada en el trabajo de Emil Kowalski y LottieFiles (licencia MIT, del Instituto Tecnológico de Massachusetts) e impeccable de Paul Bakaus (licencia Apache 2.0, de software libre). Textos completos y cambios en [AVISOS-DE-TERCEROS.md](AVISOS-DE-TERCEROS.md).

## Glosario

GSAP: GreenSock Animation Platform, librería de animación externa · IA: inteligencia artificial · iOS: sistema del iPhone · S1–S4: severidad común (bloquea, importante, menor, pulido) · WCAG: pautas de accesibilidad web · WebKit: motor de Safari.
