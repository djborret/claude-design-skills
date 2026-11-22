# Crítica de diseño

> Adaptado de `reference/critique.md`, líneas 403 a 819 (Impeccable 4.8.0, Apache 2.0). Modificado (2026): traducido y resumido; sin el detector automático ni el revisor de cierre de Impeccable, que dependen de su lanzador; las capturas salen de la herramienta `ver.mjs` incluida en el plugin; se añade una persona de ejemplo para públicos mayores.

Etiquetas: [V] verificado, [H] hipótesis, [P] pendiente.

La crítica se hace sobre capturas reales de escritorio y celular, nunca de memoria. Si no hay capturas, sácalas primero (paso 7 de la skill: `node "${CLAUDE_PLUGIN_ROOT}/tools/ver-web/ver.mjs" <pagina>.html` y lo mismo con `--mobile`).

## 1. Heurísticas de Nielsen (puntaje de 0 a 4)

| N.º | Heurística | Qué revisar |
|---|---|---|
| 1 | Visibilidad del estado | Indicadores de carga, confirmación de acciones, progreso en pasos, ubicación actual, validación en línea |
| 2 | Correspondencia con el mundo real | Palabras del cliente y no del sistema, orden natural, íconos y metáforas conocidas |
| 3 | Control y libertad | Deshacer, cancelar, volver, salir de un flujo sin perder lo hecho |
| 4 | Consistencia y estándares | Mismo nombre y aspecto para lo mismo; convenciones de la web |
| 5 | Prevención de errores | Restricciones, valores por defecto sensatos, confirmación en lo destructivo |
| 6 | Reconocer antes que recordar | Opciones visibles, datos previos a la vista, nada que memorizar entre pantallas |
| 7 | Flexibilidad y eficiencia | Atajos para expertos sin estorbar a los nuevos |
| 8 | Diseño estético y minimalista | Cada elemento compite por atención: sobra lo que no sirve |
| 9 | Reconocer, diagnosticar y salir de errores | Mensajes claros con la salida (ver `textos-de-interfaz.md`) |
| 10 | Ayuda y documentación | Ayuda en contexto, buscable y concreta |

Escala por heurística:

| Puntaje | Criterio |
|---|---|
| 0 | Ausente: la persona adivina |
| 1 | Rara vez se cumple |
| 2 | Parcial: hay vacíos importantes |
| 3 | Bien: vacíos menores |
| 4 | Excelente: siempre se cumple |

Total sobre 40 (o porcentaje si alguna heurística no aplica): 36 a 40 (90 % o más) excelente; 28 a 35 (70 %) bien; 20 a 27 (50 %) aceptable; 12 a 19 (30 %) pobre; menos, crítico.

## 2. Gravedad de cada hallazgo

Usa la escala única S1 a S4 (bloquea, importante, menor, pulido) de la skill `revision-de-pagina` (sección «Severidad común»), por impacto en la persona; no la copies aquí.

## 3. Personas (elige 2 o 3)

Recorre la acción principal como cada persona y anota señales concretas, no preocupaciones genéricas.

- **Andrés, experto impaciente**: se salta instrucciones, busca atajos y acciones en lote, abandona si algo es lento o condescendiente.
- **Rosa, primera vez y confundida**: no conoce los términos, necesita saber qué sigue y dónde está; se pierde con jerga u opciones de más.
- **Samuel, usa lector de pantalla o solo teclado**: necesita foco visible, orden lógico, nombres accesibles, contraste y nada que dependa solo del color.
- **Valeria, prueba los límites**: escribe nombres larguísimos, deja campos vacíos, pega texto raro, da doble clic; para datos extremos, si tienes la skill `break-ui` instalada, úsala; si no, aplica los casos de `robustez.md`.
- **Carlos, en el celular y distraído**: una mano, conexión lenta, interrupciones; necesita objetivos grandes, poco texto y retomar donde iba.
- **Doña Gloria, jubilada de 68 años** (persona de ejemplo para públicos mayores [H], hipótesis; ajústala al público que declare el encargo): lee con gafas, desconfía de lo recargado y de lo que parece publicidad, quiere ver la cuota y a quién llamar; se asusta con alertas en rojo sin explicación.

| Tipo de página | Personas sugeridas |
|---|---|
| Aterrizaje o demo comercial | Rosa, Carlos, Doña Gloria |
| Tablero o administración | Andrés, Samuel |
| Formulario o trámite por pasos | Rosa, Samuel, Carlos |
| Simulador de crédito | Doña Gloria, Carlos, Valeria |

## 4. Informe

1. Puntaje total y tabla de las 10 heurísticas con una línea de evidencia cada una (ruta de la captura).
2. Veredicto de especificidad: ¿se puede adivinar el diseño solo por la categoría? (ver `tells-de-ia.md`).
3. Lo que funciona (2 o 3 puntos).
4. Hallazgos priorizados de S1 a S4, cada uno con la corrección propuesta.
5. Señales por persona.
6. Pregunta al usuario qué corregir (con `AskUserQuestion`; si no puedes preguntar, deja la lista en el informe); no edites sin su respuesta.
