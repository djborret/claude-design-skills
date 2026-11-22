# Heurísticas, carga cognitiva y personas

> Adaptado de `reference/critique.md` (impeccable 4.8.0, Apache 2.0). Modificado: traducido al español, condensado, sin detector, instantáneas ni evaluación aislada B; personas reemplazadas por otras con el mismo papel. Ver [`AVISOS-DE-TERCEROS.md`](../AVISOS-DE-TERCEROS.md).

Extracto adaptado del modo critique de impeccable. **Sin** su detector, sin instantáneas guardadas y sin el «paso B» (lo cubre `qa.mjs`). Se juzga sobre las capturas de `ver.mjs`, primero sin mirar el informe de QA (aseguramiento de calidad), para no anclarse.

## 1. Especificidad (empieza aquí)

¿La composición, el lenguaje visual y los textos son de **esta** marca y este público (el público del cliente según el encargo), o cualquier otro producto los podría usar sin cambiar nada? Di qué se siente genérico y qué oportunidad de carácter se perdió. Revisa además el viaje emocional: el final de la tarea (regla del pico y el final) y la tranquilidad en momentos delicados (dinero, datos personales, firma). Hipótesis de ejemplo, no un hecho: un público mayor o desconfiado suele preferir páginas tranquilas y claras.

## 2. Las 10 heurísticas de Nielsen (0 a 4)

| # | Heurística | Qué mirar |
|---|---|---|
| 1 | Visibilidad del estado | carga, confirmación de acciones, progreso, dónde estoy |
| 2 | Lenguaje del mundo real | palabras del público, no de sistemas; orden lógico |
| 3 | Control y libertad | deshacer, cancelar, volver, salir de un flujo |
| 4 | Consistencia | mismos nombres, botones y patrones en toda la página |
| 5 | Prevención de errores | confirmaciones, valores por defecto, límites claros |
| 6 | Reconocer antes que recordar | opciones visibles, no memorizar datos de otra pantalla |
| 7 | Flexibilidad y eficiencia | atajos, accesos rápidos para quien repite |
| 8 | Diseño estético y mínimo | nada que compita con la tarea principal |
| 9 | Recuperarse de errores | mensaje claro, causa y salida |
| 10 | Ayuda y documentación | ayuda a mano donde se duda |

Puntaje: 0 sin nada · 1 casi nada · 2 parcial, con huecos grandes · 3 bien, huecos menores · 4 excelente. Sé honesto: la mayoría de las interfaces reales quedan entre 20 y 32 de 40.

Marca `n/a` (no aplica) con una línea de razón cuando la heurística no cabe, por ejemplo 7 y 10 en una página de presentación. El total va sobre el máximo aplicable (4 × heurísticas puntuadas): nunca escribas «/40» sobre un conjunto parcial. Banda por porcentaje: 90 % o más excelente · 70 % bueno · 50 % aceptable · 30 % pobre · menos, crítico.

## 3. Carga cognitiva (8 puntos)

Cuenta cuántos fallan: foco único · grupos de 4 o menos · elementos relacionados agrupados · jerarquía clara · una decisión a la vez · 4 opciones visibles o menos por decisión (las necesarias y familiares, como ciudades o meses, no cuentan: juzga el esfuerzo de la tarea) · no exige recordar datos de otra pantalla · lo complejo aparece cuando hace falta. 0–1 fallos, carga baja; 2–3, moderada; 4 o más, alta (es un hallazgo S2, importante).

## 4. Personas de prueba

Elige 2 o 3 según el tipo de página y recorre con cada una la acción principal. Escribe lo que **se rompió para ella**, con el elemento exacto, no una descripción genérica.

| Persona | Quién es | Qué la rompe |
|---|---|---|
| **Marta** (primeriza) | cliente de 58 años, primera vez en la app | jerga, íconos sin texto, pasos sin explicar, ayuda escondida |
| **Daniel** (experto con prisa) | usa la app cada semana | pasos innecesarios, sin atajos, confirmaciones de más |
| **Leo** (celular y distraído) | en el bus, con una mano y datos móviles | zonas táctiles lejanas, textos largos, perder lo escrito al salir |
| **Sofía** (depende de la accesibilidad) | usa lector de pantalla o solo teclado | foco perdido, nombres de botones vagos, avisos que no se anuncian |
| **Iván** (probador de estrés) | doble clic, atrás, pega texto raro | envíos dobles, estados inconsistentes, errores crudos |

| Tipo de página | Personas sugeridas |
|---|---|
| Página de presentación o propuesta | Marta, Leo, Iván |
| Panel o tablero | Daniel, Sofía |
| Formulario o trámite paso a paso | Marta, Sofía, Leo |
| Simulador o pago | Leo, Iván, Marta |

## 5. Qué sale de aquí

Veredicto de especificidad (2–3 frases), tabla de heurísticas, carga cognitiva, 2–3 aciertos (van a «Lo que está bien»), los 3–5 problemas de mayor impacto como hallazgos «Criterio» y las alertas por persona. Sé directo: «el botón Enviar», no «algunos elementos». Nada de «considera explorar…».
