# Reparto: quién revisa qué

> Adaptado de las reglas `web-interface-guidelines` (Web Interface Guidelines de Vercel, versión 434b7f9, MIT). Modificado: traducido al español y reorganizado como tabla de reparto entre `qa.mjs`, el criterio y una persona. Ver [`AVISOS-DE-TERCEROS.md`](../AVISOS-DE-TERCEROS.md).

Regla anti-duplicado: **lo que mide `qa.mjs` en la pantalla inicial y en las rutas `#/…` que recorre no se revisa a mano.** Los estados que no recorre (menú, acordeón o ventana abiertos, errores) sí. Si `qa.mjs` no corre, lista manual mínima y lo demás [P] (pendiente). El criterio lo cita del informe de QA (aseguramiento de calidad) y no lo vuelve a contar. Si un mismo problema aparece en dos fuentes, es **un solo hallazgo** con todas sus fuentes en la columna «Origen».

| Tema | Lo mide `qa.mjs` | Lo revisa el criterio (Claude) | Queda para una persona |
|---|---|---|---|
| Contraste de color | axe (`color-contrast`) en reposo | solo estados que axe no ve: pasar el ratón, foco, modo oscuro, texto sobre imagen o degradado | — |
| Etiquetas, texto alternativo, roles, botón frente a `div` | axe | si el **texto** del alt o de la etiqueta es bueno y dice lo que hace | — |
| Tamaño táctil (criterio 2.5.8 de WCAG: Pautas de Accesibilidad al Contenido Web) | axe (`target-size`): solo el mínimo de 24×24 | 24 a 43 píxeles a mano frente a la regla de la casa de 44×44 (S3) | — |
| Encabezados y un solo `h1` | axe + conteo de `h1` | si los encabezados describen bien cada sección | — |
| Enlace «Saltar al contenido» | primer Tab | — | — |
| Orden del foco, trampas, foco visible, foco tapado por cabecera fija | — | sí: recorrido con Tab y capturas | — |
| Lector de pantalla y avisos `aria-live` | — | revisar que existan en el código | VoiceOver real [P] |
| Ancho estrecho y zoom | desborde a 640 px de ancho (no es zoom) | reflujo a 320 px y texto ampliado al 200 % con los datos del peor caso | — |
| Reducir movimiento | animaciones que siguen activas (las 5 primeras rutas `#/…`; sin rutas, solo la inicial) | si la alternativa conserva el sentido del cambio | — |
| Desborde horizontal y diseño adaptable | 10 dispositivos × rutas, con los datos demo | con los datos del peor caso (paso 3) | equipo físico iPhone y Android [P] |
| Rendimiento | Lighthouse (solo en la corrida completa) | causas en el código solo si Lighthouse avisa | — |
| Seguridad del código | eslint, patrones, retire.js | lógica que los patrones no ven: un subagente de revisión de seguridad | — |
| Errores de JavaScript | sí, por dispositivo | — (`ver.mjs` solo como aviso temprano) | — |
| Compatibilidad de navegadores | sí | — | Firefox real [P] (anota si arrancó en esta corrida) |
| HTML (lenguaje de marcado de hipertexto) válido | html-validate | — | — |
| Tipografía fina, textos, formularios, formato regional, modo oscuro | — | **sí** (`criterio.md`) | — |
| Jerarquía, especificidad, heurísticas, carga cognitiva | — | **sí** (`heuristicas.md`) | — |
| Datos extremos, vacíos, uno, enorme | — | **sí** (`peor-caso.md`) | — |
| Cabeceras de seguridad del servidor: CSP (política de seguridad de contenido) y HSTS (seguridad estricta de transporte) | — | — | auditoría de cabeceras HTTP (protocolo de transferencia de hipertexto) con la página publicada, con una skill dedicada si la tienes [P] |

Lighthouse-accesibilidad se reporta solo como número: sus hallazgos no se cuentan aparte de los de axe.

## Cómo fusionar un hallazgo repetido

1. Mismo elemento y misma causa = mismo hallazgo, aunque cada fuente lo diga con otras palabras.
2. Se queda con la **severidad más alta** de sus fuentes (tabla de equivalencias en [`SKILL.md`](../SKILL.md)).
3. En «Origen» van todas las fuentes separadas por «+» (por ejemplo `Script·axe + Criterio`) y en «Evidencia» la ruta de cada una.
