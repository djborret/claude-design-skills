# Revisión · <archivo> · <AAAA-MM-DD HH:MM>

**Veredicto:** Sin evaluar / Lista / Lista con ajustes / No lista · S1 (bloquea): n · S2 (importante): n · S3 (menor): n · S4 (pulido): n
**Método:** Ver ☐ · Criterio ☐ · Romper ☐ · QA (aseguramiento de calidad) completo ☐ (marca ✅ solo lo que corrió; sin Ver y QA no hay «Lista») — si algo no corrió, di qué y por qué (por ejemplo «`qa.mjs` no corre: sitio ajeno, solo revisión pasiva»).
**Objetivo:** `<ruta del archivo o dirección>` · revisado el <fecha> por Claude (borrador hasta que el usuario lo apruebe).

Códigos de origen: **Script** (`qa.mjs`, el QA automático), **Ver** (`ver.mjs`), **Criterio** (revisión de Claude con `criterio.md` y `heuristicas.md`), **Romper** (peor caso). Etiquetas: [V] verificado con evidencia · [H] hipótesis · [P] pendiente.

## Lo que hay que arreglar (de mayor a menor severidad)

| # | Sev. | Origen | Dónde (`archivo:línea` o ruta · dispositivo) | Problema | Arreglo | Evidencia |
|---|---|---|---|---|---|---|
| 1 | S1 | Script·axe + Criterio | `#/inicio` · iPhone SE | Contraste 3,2:1 en el botón principal | Oscurecer `--primario` a … | `reports/qa/…/report.md` [V] |
| 2 | S2 | Romper | tarjeta del cliente | Un correo largo saca el menú «•••» de la fila a 320 px | `min-width: 0` en `archivo.html:812` | `peor-caso/ver-320x700/screenshots/03-….png` [V] |

Un hallazgo repetido va **una sola vez**, con todas sus fuentes en «Origen» y la severidad más alta.

## Decisiones para el usuario

- <campo o tema>: <opción A o B>. Recomiendo <opción> porque <razón>.

## Lo que está bien

- <2 o 3 aciertos concretos, con el elemento>

## Puntaje de diseño

| # | Heurística | Puntaje | Hallazgo clave |
|---|---|---|---|
| 1 | Visibilidad del estado | ? | |
| … | … | … | |
| **Total** | | **?/<máximo aplicable>** | **<banda>** |

Especificidad: <2–3 frases>. Carga cognitiva: <n> de 8 fallan. Personas: <alertas por persona>.

## Cobertura y lo no cubierto [P]

- Lector de pantalla real (VoiceOver) [P]
- Equipo físico iPhone y Android: la emulación no reproduce teclado virtual, muesca ni gestos [P]
- Firefox real: <arrancó / no arrancó en esta corrida>; si no, solo análisis de compatibilidad contra Firefox ESR (versión de soporte extendido) [P]
- Cabeceras de seguridad del servidor: solo con la página publicada [P]
- <lo que no corrió en esta revisión y por qué>

## Confirmación independiente

- Revisión de seguridad: <resultado> [V/H], o «confirmación independiente pendiente [P]» si no hay subagentes
- Verificación: <resultado> [V/H], o pendiente [P]

## Anexos

- Script `qa.mjs`: `reports/qa/<archivo>-<fecha>/report.md`
- Ver: `reports/ver-web/<nombre>-<fecha>/summary.md` (escritorio) y `…-mobile-…/summary.md`
- Peor caso: `reports/review/<archivo>-<fecha>/peor-caso/` (copia `<nombre>-peor-caso.html` con el interruptor y las carpetas `ver-<ancho>/` con sus capturas)
