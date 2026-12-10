# claude-design-skills

**Skills de diseño para [Claude Code](https://code.claude.com) que lo hacen trabajar como un pequeño estudio de diseño: dirección visual, animación web sobria y una revisión de páginas que comprueba su propio trabajo en un navegador real.**

Adaptadas, integradas y traducidas al español por **Dagoberto Borré**, PMP® ([cómo se hizo](#cómo-se-hizo)).

[English](README.md) · Español

La mayoría de las páginas hechas con IA (inteligencia artificial) se parecen: degradados morados, portada centrada, tres tarjetas y todo aparece desvaneciéndose. Estas skills le dan a Claude un método en vez de un estilo: primero la marca, pocas decisiones y deliberadas, y evidencia antes de decir «listo».

| Skill | Qué hace |
|---|---|
| **`direccion-visual`** | Fija primero la marca (la tuya, la de un cliente o una marca blanca), elige el modo de la superficie, planea color, tipografía y composición en dos pasadas, construye sobre un piso de calidad y luego mira el resultado y quita los rasgos típicos de la IA. |
| **`animacion-web`** | Animaciones y transiciones en HTML, CSS y JavaScript sin librerías. Cada movimiento necesita un propósito (respuesta, ubicación, estado…), respeta «reducir movimiento», deja el contenido visible si falla el script y funciona en iPhone con Safari 15 o posterior. |
| **`revision-de-pagina`** | Un solo informe con una sola escala de gravedad: capturas en navegador real (escritorio y celular), heurísticas de diseño y textos, datos extremos, accesibilidad (WCAG AA, pautas de accesibilidad web), validación de HTML, Lighthouse, compatibilidad de CSS y teclado. |

Las tres se citan entre sí y traen dos herramientas locales:

- **`ver.mjs`**: abre la página en un navegador real y guarda capturas (incluido el primer cuadro al cargar), un video y un resumen.
- **`qa.mjs`**: QA (aseguramiento de calidad) automático con axe (accesibilidad), html-validate, ESLint, retire.js, Lighthouse y compatibilidad de CSS con Safari 15, en Chromium, WebKit y Firefox.

Todo corre en tu equipo. Nada se envía a servicios externos.

<p align="center">
  <img src="docs/demo-desktop.png" alt="Página de demostración de recetas de movimiento en escritorio: cuatro tarjetas con un botón cada una" width="640">
  <img src="docs/demo-mobile.png" alt="La misma página de demostración en la pantalla de un celular" width="200">
</p>
<p align="center"><sub>La demostración de <code>animacion-web</code> (marca ficticia) capturada con <code>ver.mjs</code>: 0 errores de consola y 0 fallas WCAG AA en <code>qa.mjs</code>.</sub></p>

## Cómo se hizo

Soy gerente de proyectos, no desarrollador. Lo construí **dirigiendo agentes de IA** (Claude Code, Codex y Antigravity) y revisando su trabajo: elegí las fuentes, decidí qué se mantenía, qué se quitaba y qué se cambiaba, fijé las reglas de calidad y no acepté nada sin capturas de pantalla y un informe de control de calidad.

Lo que produjo ese trabajo:

- **Seis proyectos de código abierto unidos en tres skills que funcionan como una sola.** Se remiten entre sí y comparten una única escala de gravedad (S1 bloquea → S4 pulido), así que diseño, animación y revisión hablan el mismo idioma.
- **Animaciones reescritas en HTML, CSS y JavaScript sin librerías.** Los originales dependían de React y de librerías de animación; las nuevas recetas no necesitan ninguna y funcionan en iPhone con Safari 15 o superior.
- **Correcciones a las fuentes.** Nada crece desde cero, no se usa `ease-in` al salir, nada rebota, la animación ambiental está apagada por defecto y el "aspecto de IA" (aparecer y subir genérico, degradados morados) se marca como defecto.
- **Reglas propias.** Nunca quitar una animación sin preguntar al usuario; nunca inventar cifras, premios ni condiciones que el encargo no diga; cada entrega dice qué se verificó y qué no.
- **Pruebas de estrés para uso real.** Datos de peor caso con nombres internacionales largos, cargos largos y montos grandes en una moneda configurable.
- **Verificación incorporada.** Las skills se apoyan en dos herramientas locales que capturan la página en un navegador real y revisan accesibilidad, HTML, JavaScript, Lighthouse y compatibilidad con Safari.
- **Dos idiomas completos.** Cada skill, archivo de referencia y aviso existe en inglés y en español, como dos plugins instalables.

## Instalación

En Claude Code:

```text
/plugin marketplace add djborret/claude-design-skills
/plugin install design-skills-es@design-skills-marketplace
```

¿Prefieres inglés? Instala `design-skills@design-skills-marketplace`: son las mismas skills. Instala solo una de las dos.

Las herramientas necesitan [Node.js](https://nodejs.org) 20 o posterior y una preparación única, que las skills le piden a Claude la primera vez:

```bash
npm install --prefix "${CLAUDE_PLUGIN_ROOT}/tools"
npx --prefix "${CLAUDE_PLUGIN_ROOT}/tools" playwright-core install chromium firefox webkit
```

## Uso

Solo pídelo. Las skills se activan solas:

- *«Diseña una página para el plan de ahorro de una clínica dental.»* → `direccion-visual`
- *«Agrega una animación sutil cuando se envíe el formulario.»* → `animacion-web`
- *«Revisa esta página antes de mandársela al cliente.»* → `revision-de-pagina`

Cada entrega termina con lo verificado (con rutas de capturas e informes), lo que no se probó y lo pendiente. Las páginas quedan como borrador para que las apruebes.

## Principios

1. **La marca antes que el gusto.** La marca del cliente y el encargo mandan sobre las preferencias del modelo.
2. **Pocas decisiones, deliberadas.** Un elemento memorable por página, no diez efectos.
3. **El contenido nunca depende de la animación.** Si un script falla, todo sigue visible.
4. **Evidencia, no promesas.** Nada está «listo» sin capturas y un informe de QA.
5. **Nada inventado.** Ni cifras, ni premios, ni condiciones que el encargo no dice.

## Créditos

Estas skills se basan en excelentes proyectos de código abierto de otras personas, adaptados según sus licencias. Los textos completos de las licencias y la lista de cambios están en el archivo `AVISOS-DE-TERCEROS.md` de cada skill:

- [Impeccable](https://github.com/pbakaus/impeccable), de Paul Bakaus (Apache 2.0)
- [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), de Next Level Builder (MIT)
- [`frontend-design`](https://github.com/anthropics/claude-code), de Anthropic (Apache 2.0)
- Web Interface Guidelines, de Vercel
- Skills de animación y de pruebas de interfaz de Emil Kowalski (MIT)
- Skill de diseño de movimiento de LottieFiles (MIT)

## Licencia

[MIT](LICENSE). Las partes de terceros conservan sus licencias, listadas arriba.

Se agradecen reportes y contribuciones, sobre todo recetas nuevas y traducciones.
