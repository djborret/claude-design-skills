---
name: revision-de-pagina
description: "Revisión completa de una página web o un archivo HTML (lenguaje de marcado de hipertexto) con un solo informe y una sola escala de severidad. En orden fijo mira la página en un navegador real, la juzga con criterio de diseño, textos y heurísticas, la rompe con datos del peor caso sobre una copia, corre el QA (aseguramiento de calidad) automático en segundo plano y fusiona todo sin hallazgos repetidos. Fusiona las Web Interface Guidelines de Vercel, los modos audit, critique y harden de impeccable y break-ui. Úsala cuando pidan \"revisa la página\", \"revisa esta demo\", \"audita la web\", \"haz QA\", \"revisa accesibilidad\", \"revisa el diseño y la accesibilidad\", \"¿está lista para entregar?\", \"antes de entregar\", \"rómpela\", \"prueba el peor caso\" o al terminar una demo o un mockup. No es para diseñar desde cero (direccion-visual) ni para crear animaciones (animacion-web)."
---

# Revisar una página

Un solo recorrido, un solo informe. Pasos obligatorios 1 a 5 en **orden fijo** (ver → criterio → peor caso → QA (aseguramiento de calidad) automático → informe) y opcionales 0 (preparar) y 6 (confirmación independiente). No te saltes ninguno sin decirlo en el informe. Cada sigla se explica la primera vez que aparece en una respuesta o documento (glosario al final). Explica las decisiones en lenguaje sencillo.

Antes de empezar, lee [`references/reparto.md`](references/reparto.md): dice qué mide el script y qué te toca a ti.

## Reglas que no se negocian

- **El original no se toca.** La revisión no edita la página. El peor caso trabaja en una copia dentro de la carpeta del informe. Solo se corrige si el usuario lo pide, después del informe.
- **Anti-duplicado.** Lo que mide `qa.mjs` (contraste en reposo, nombres accesibles, texto alternativo ausente, roles, tamaño táctil, `h1`, primer Tab, desborde, zoom, reducir movimiento, errores de JavaScript, compatibilidad, seguridad del código y HTML válido) **no se revisa a mano en la pantalla y rutas que recorre**: se cita del informe de QA. Lo que el script no recorre (menú, acordeón o ventana abiertos, errores) sí se revisa a mano. Quita duplicados después de comprobar. Si `qa.mjs` no corre, haz una lista manual mínima (contraste, nombres, Tab, desborde) y marca lo demás [P]. Un hallazgo que salga en dos fuentes se cuenta **una vez**, con todas sus fuentes y la severidad más alta.
- **Sitios ajenos.** En sitios que no son tuyos o que no tienes autorización para probar, solo revisión pasiva (como un visitante normal): una sola pasada de `ver.mjs` en escritorio y el criterio (pasos 1 y 2). **Nada de `qa.mjs`, peor caso, Lighthouse ni escáneres** contra ellos. Si piden QA de esa página, pide el archivo HTML local.
- **Sin datos reales.** Nunca pongas datos personales reales (clientes, nómina, biometría) en páginas, consultas ni servicios externos, ni en el peor caso ni en el informe. Los datos demo son inventados y se marcan como ficticios.
- **No instales nada por tu cuenta.** Las herramientas vienen con el plugin en `${CLAUDE_PLUGIN_ROOT}/tools/` (preparación única en el paso 1).
- Etiqueta cada hallazgo: [V] verificado con evidencia, [H] hipótesis, [P] pendiente.

## Paso 0. Objetivo y carpeta

1. ¿Qué se revisa? Un archivo HTML del proyecto o una dirección web. Si no está claro, pregunta.
2. `qa.mjs` solo acepta archivos locales (lee el archivo del disco). Con una dirección web externa corren los pasos 1 y 2, y el informe dice que el QA no aplica: es una **revisión parcial con alcance explícito**, no una falta de evidencia (ver el veredicto del paso 5).
3. Crea la carpeta del informe (desde la raíz del proyecto):

```bash
R="reports/review/$(basename <archivo> .html)-$(date +%Y-%m-%d-%H-%M)"; mkdir -p "$R/peor-caso"
```

## Paso 1. Ver

```bash
node "${CLAUDE_PLUGIN_ROOT}/tools/ver-web/ver.mjs" <archivo-o-direccion>            # escritorio 1440×900
node "${CLAUDE_PLUGIN_ROOT}/tools/ver-web/ver.mjs" <archivo-o-direccion> --mobile   # 390×844, táctil
```

- Preparación única: las herramientas necesitan Node 20+, `npm install --prefix "${CLAUDE_PLUGIN_ROOT}/tools"` y luego `npx --prefix "${CLAUDE_PLUGIN_ROOT}/tools" playwright-core install chromium firefox webkit`; `ver.mjs` además necesita ffmpeg y Python 3 con Pillow. Variables opcionales: `BROWSER_PATH` (un navegador basado en Chromium para usar en lugar del de Playwright), `PYTHON`, `LOCALE`. Ver el README del plugin.
- Se corre desde la raíz del proyecto; todo sale bajo `./reports/`.
- En mockups propios sin menú agrega `--no-menu`; para abrir algo concreto, `--click "selector"`.
- Sale en `reports/ver-web/<nombre>-<fecha>/` y `…-mobile-<fecha>/`: `summary.md`, `screenshots/`, `sheets/` (hojas de contacto con el segundo de cada cuadro) y video.
- Lee `summary.md` de ambos y, con Read, 3 o 4 capturas (primera pantalla, una intermedia, el menú y la final). En páginas largas no las abras todas.
- Los **errores de la página** que liste el resumen son un aviso temprano: el QA los confirma por dispositivo; en el informe se cuentan una vez.

## Paso 2. Criterio de diseño

Sobre las capturas y el código, con dos guías:

1. [`references/heuristicas.md`](references/heuristicas.md) **primero**, antes de mirar el QA para no anclarte: especificidad, 10 heurísticas de Nielsen de 0 a 4, carga cognitiva y 2 o 3 personas.
2. [`references/criterio.md`](references/criterio.md) después: teclado y foco, formularios, estados que `qa.mjs` no ve (carga, error, vacío), movimiento, tipografía y textos en español, formato regional, imágenes, temas y navegación.

Busca con grep por regla en archivos grandes. Cada hallazgo lleva `archivo:línea` y origen **Criterio**. No repitas a mano lo de la columna «Lo mide `qa.mjs`» de `reparto.md` en la pantalla y rutas que el script recorre (regla anti-duplicado); en los estados que no recorre (menú, acordeón o ventana abiertos, errores) sí revisas contraste y nombres.

## Paso 3. Peor caso (sobre una copia)

Sigue [`references/peor-caso.md`](references/peor-caso.md) con los valores de [`references/catalogo-peor-caso.md`](references/catalogo-peor-caso.md). Si tienes instalada la skill `break-ui`, puedes apoyarte en ella para esta fase, siempre sobre la copia; si no, estas dos referencias bastan.

1. Copia la página con otro nombre: `cp <archivo> "$R/peor-caso/<nombre>-peor-caso.html"`. **Nunca** edites el original.
2. Si la página usa rutas relativas (`img/`, `css/`, `../compartido/`), crea en `$R/peor-caso/` enlaces simbólicos a esas carpetas (`ln -s "$PWD/img" "$R/peor-caso/img"`); una ruta `../compartido/` se resuelve en `$R/compartido`. No copies ni muevas los originales.
Si la página no tiene datos que cambiar (una portada estática), prueba solo textos largos, di cuáles en el informe y que el resto no aplica.

3. En la copia, agrega los datos del peor caso por el mismo sitio que los datos demo y el interruptor **Demo / Peor caso / Vacío / Uno / 1.000 filas** (plegable, para que no tape lo que se prueba).
4. Mira cada estado con `ver.mjs` sobre la copia: `--size 320x700`, `--size 640x900` (ancho estrecho, no es zoom); aparte, texto ampliado al 200 % (zoom del navegador) y reflujo a 320, `--size 2560x1200` y `--mobile`. Agrega `--click "selector"` para llegar al componente. `ver.mjs` nombra su carpeta por minuto y no por ancho: corre una a la vez y, al terminar cada una, mueve su carpeta de `reports/ver-web/` a `$R/peor-caso/ver-<ancho>/` para que la siguiente no la pise.
5. Anota cada falla con su firma, causa y arreglo (con `archivo:línea` del **original**). Origen **Romper**.

## Paso 4. QA automático

No se modifica `qa.mjs`. Lánzalo **en segundo plano** (`run_in_background`), sobre el original:

```bash
node "${CLAUDE_PLUGIN_ROOT}/tools/qa/qa.mjs" <archivo.html>           # completo, ≈ 5–10 min (el de siempre)
node "${CLAUDE_PLUGIN_ROOT}/tools/qa/qa.mjs" <archivo.html> --quick   # 2 dispositivos, sin Lighthouse, ≈ 1 min (solo si lo piden)
```

- Sale en `reports/qa/<archivo>-<fecha>/report.md` con `screenshots/`. Termina con código 1 si hay algún ❌: eso **no** es un fallo de la revisión, es un hallazgo.
- Mientras corre, redacta los hallazgos de los pasos 1 a 3. No esperes mirando la salida.
- Al terminar, lee el informe y mira 3 o 4 de sus capturas (celular pequeño, tableta y escritorio de cada motor).
- `qa.mjs` recorre la pantalla inicial y las rutas `#/…` de los enlaces (hasta 12 en `--quick`, 45 en completo); movimiento reducido, solo las 5 primeras. No abre menús, acordeones ni errores.
- La compatibilidad se mide contra `'iOS >= 15, Safari >= 15, Chrome >= 120, ChromeAndroid >= 120, Edge >= 120, Samsung >= 24, Firefox ESR'` (consulta de browserslist).
- Límites que van siempre en «No cubierto»: el estado de Firefox en esta corrida (si arrancó o no); la emulación no es un equipo real; axe no detecta todos los fallos de accesibilidad.

## Paso 5. Informe único

Copia [`references/plantilla-informe.md`](references/plantilla-informe.md) a `$R/informe.md` y llénalo:

1. Junta los hallazgos de Ver, Criterio, Romper y Script.
2. **Quita duplicados** con las reglas de `reparto.md` (mismo elemento y misma causa = un hallazgo; origen con «+»; severidad más alta).
3. Asigna la severidad común con la tabla de abajo y ordena de S1 (bloquea) a S4 (pulido).
4. Veredicto: **Sin evaluar** si falta evidencia (no hay render, o el QA debía correr y no corrió); **No lista** si hay algún S1 (bloquea); **Lista con ajustes** si hay S2 (importante); **Lista** si solo quedan S3 (menor) y S4 (pulido), con render y QA hechos. Si el QA no aplica (dirección externa o sitio ajeno), el veredicto lleva delante «Revisión parcial, sin QA automático:» y nunca es «Lista» a secas.
5. Toda fila lleva evidencia (ruta de la captura o del informe de `qa.mjs`) y su etiqueta [V], [H] o [P].
6. Pocos S4 (pulido): una cola larga de detalles esconde lo que importa.

## Severidad común

Escala única de las tres skills (`animacion-web` y `direccion-visual` remiten aquí; no la copies): se asigna **por impacto en la persona**, no por el tipo de alarma. WCAG 2.2 AA = Pautas de Accesibilidad al Contenido Web, versión 2.2, nivel doble A. P0–P3 = prioridades de impeccable (P0 la más alta).

| Común | Significado | `qa.mjs` | impeccable (P0–P3) | break-ui | Web Interface Guidelines |
|---|---|---|---|---|---|
| **S1 Bloquea** | impide la tarea, fallo de WCAG 2.2 AA, error de JavaScript que rompe la tarea, secreto o recurso cargado sin cifrar (`<script src="http://…">`) | ❌ | P0, y P1 cuando es fallo de WCAG AA | Broken (Roto) que deja algo ilegible o inalcanzable | NEVER (nunca) que bloquea |
| **S2 Importante** | dificulta mucho; se arregla antes de entregar | ⚠️ que afecta la tarea en algún navegador o expone algo | P1 | Broken (Roto) con salida o solo en un ancho | MUST (debe) |
| **S3 Menor** | molesta, pero hay alternativa | ⚠️ que es solo aviso (error de consola sin efecto, enlace de texto `http://`, mejora opcional); Lighthouse bajo 90 | P2 | Ugly (Feo) | SHOULD (debería) |
| **S4 Pulido** | sin impacto real | — | P3 | Fragile (Frágil) | detalle tipográfico |

Duda entre dos niveles: «¿una persona llamaría a soporte por esto?». Si sí, es al menos S2 (importante). Tamaño táctil: menos de 24×24 es S1; de 24 a 43 es S3 y se revisa a mano (24×24 es el mínimo de WCAG 2.2 AA, criterio 2.5.8; 44×44 es la regla de la casa). El objetivo es WCAG 2.2 AA; para el mínimo legal, consulta la ley de accesibilidad que aplica en tu país.

## Paso 6. Confirmación independiente

Opcional: una segunda revisión que no dependa de ti. Si no hay subagentes disponibles, escribe «confirmación independiente pendiente [P]».

1. Un subagente de revisión de seguridad sobre el archivo: datos sin escapar, almacenamiento, enlaces externos.
2. Un subagente de verificación con `$R/informe.md`: que no falte nada y que cada [V] tenga evidencia.

Anota su resultado en la sección «Confirmación independiente» del informe.

## Al terminar

- Responde con el veredicto, el conteo S1–S4 (de bloquea a pulido), los 3 hallazgos más graves y la ruta `$R/informe.md`.
- Da al usuario la ruta del informe y ofrece abrirlo. Si hay que mostrar la copia del peor caso, abre (o recarga) `$R/peor-caso/<nombre>-peor-caso.html` en el navegador.
- El informe es **borrador** hasta que el usuario lo apruebe.
- Si pide arreglos («arregla 1 y 3»), corrige en el original, vuelve a correr `ver.mjs` y `qa.mjs --quick`, y compara con la versión anterior: no se debe perder ninguna función.

## Archivos de esta skill

| Archivo | Para qué |
|---|---|
| [`references/reparto.md`](references/reparto.md) | qué mide el script, qué el criterio y qué una persona; cómo fusionar repetidos |
| [`references/criterio.md`](references/criterio.md) | reglas de diseño y texto adaptadas al español (de las Web Interface Guidelines e impeccable) |
| [`references/heuristicas.md`](references/heuristicas.md) | especificidad, Nielsen, carga cognitiva y personas de prueba (de impeccable critique) |
| [`references/peor-caso.md`](references/peor-caso.md) | fases, firmas de falla y truncar o envolver (de break-ui e impeccable harden) |
| [`references/catalogo-peor-caso.md`](references/catalogo-peor-caso.md) | valores que rompen interfaces |
| [`references/plantilla-informe.md`](references/plantilla-informe.md) | plantilla del informe único |
| [`AVISOS-DE-TERCEROS.md`](AVISOS-DE-TERCEROS.md) | licencias MIT de Vercel y de Emil Kowalski, y Apache 2.0 de impeccable, con sus textos completos |

## Glosario

- **WCAG 2.2 AA**: Pautas de Accesibilidad al Contenido Web, versión 2.2, nivel doble A. **QA**: aseguramiento de calidad. **HTML**: lenguaje de marcado de hipertexto. **ESR**: versión de soporte extendido (Firefox).
- **S1–S4**: severidad común (bloquea, importante, menor, pulido). **P0–P3**: prioridades de impeccable. **MIT**: Instituto Tecnológico de Massachusetts (licencia).
- **[V]** verificado, **[H]** hipótesis, **[P]** pendiente.
