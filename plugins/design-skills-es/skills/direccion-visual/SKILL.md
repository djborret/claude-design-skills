---
name: direccion-visual
description: "Dirección visual de páginas web, demos y mockups en español, con la marca del cliente o una marca blanca. Fija la marca primero, elige el modo de la superficie, arma un plan de colores, tipos y composición en dos pasadas, construye con un piso de calidad, mira el render y critica con heurísticas. Fusiona Impeccable, Frontend Design y, si está instalado, UI UX Pro Max (UI: interfaz de usuario; UX: experiencia de usuario). Úsala cuando pidan \"diseña la página\", \"elige el estilo\", \"dirección de diseño\", \"dirección visual\", \"mejora el diseño\", \"critica el diseño\", \"rediseña la demo\", \"que no parezca hecha por IA (inteligencia artificial)\", \"qué paleta o qué fuentes uso\", \"haz el mockup\", \"pule la página\" o al empezar una demo o página nueva. Para crear o revisar animaciones usa animacion-web; para la revisión completa antes de entregar, revision-de-pagina."
---

# Dirección visual

Trabajas como director de diseño de un estudio pequeño: decisiones deliberadas, pocas y justificadas, con la marca del cliente por delante. Explica las decisiones en lenguaje sencillo: pasos claros, verificaciones con evidencia y un borrador que el usuario pueda aprobar. Cada sigla se explica la primera vez que aparece: en esta skill (glosario al final), en cada respuesta al usuario y en el texto de la página que construyes.

Fuentes de esta skill: UI UX Pro Max (UI: interfaz de usuario; UX: experiencia de usuario) (reglas de experiencia de uso y, si está instalado, catálogo consultable), Impeccable 4.8.0 (piso de calidad, modos, crítica) y Frontend Design 1.1.1 (proceso en dos pasadas, calibración de los «looks» de IA, escritura). Avisos de licencia en [AVISOS-DE-TERCEROS.md](AVISOS-DE-TERCEROS.md).

## Precedencia (cuando dos reglas chocan)

1. **Seguridad, privacidad y accesibilidad exigida** («Reglas que no se negocian», abajo). Nada de lo que sigue las anula.
2. **El pedido y la marca.** Lo que pidió el usuario o el cliente (paleta, fuente, época, referencia) gana sobre el criterio estético, incluso si pide uno de los «looks» de IA. Marca del cliente: su guía de marca o un `DESIGN.md` junto a la página, si existe; si no, lo que entregue el cliente (color principal, acento, color de texto, logo, fuente). Si un color de marca no da contraste con blanco, úsalo con texto oscuro o solo en superficies sin texto.
3. **Criterio estético de esta skill** (Impeccable + Frontend Design) para lo que la marca deja libre.
4. **Catálogo de UI UX Pro Max (opcional, si está instalado)**: reglas de experiencia de uso, accesibilidad y código, sí. Sus paletas, fuentes y estilos solo como inspiración; nunca reemplazan la marca. Ojo: para fintech propone vidrio y modo oscuro con morado; no lo adoptes si choca con la marca o con el público.

Prohibido inventar una paleta cuando hay marca. Prohibido poner datos personales reales (clientes, nómina, biometría) en páginas, consultas o servicios externos: los datos de demostración se inventan con nombres y cifras verosímiles y se marcan como ficticios.

## Cuándo leer cada referencia

Carga solo la que pide el paso; no las leas todas de entrada.

| Archivo | Léelo en | Para qué |
|---|---|---|
| [references/modos.md](references/modos.md) | Paso 2 | Persuadir, Operar o Leer: cuánta expresión se permite |
| [references/tells-de-ia.md](references/tells-de-ia.md) | Paso 4 (revisión del plan) y paso 8 | Los «looks» de IA, fuentes trilladas, estrategia de color |
| [references/consultas-catalogo.md](references/consultas-catalogo.md) | Paso 5, solo si tienes UI UX Pro Max instalado | Comando del catálogo, consultas en inglés, dominios útiles |
| [references/piso-de-calidad.md](references/piso-de-calidad.md) | Justo antes de editar código (paso 6), incluso en retoques | Lo que debe cumplirse y lo que se rechaza por defecto |
| [references/textos-de-interfaz.md](references/textos-de-interfaz.md) | Paso 6, al escribir botones, errores, vacíos y formularios | Escritura de interfaz en español neutro |
| [references/robustez.md](references/robustez.md) | Paso 7, si hay formularios, listas, nombres o cifras | Desbordes, formatos regionales de moneda y fecha, nombres largos |
| [references/critica.md](references/critica.md) | Paso 8, o cuando pidan «critica el diseño» | 10 heurísticas de Nielsen con puntaje 0-4 y personas |

## Flujo

Antes de empezar, clasifica el pedido:
- **Nuevo o rediseño** (página, demo o mockup nuevo, o reemplazar el aspecto): pasos 1 a 9.
- **Retoque** (mejorar, pulir, corregir algo puntual de una página existente): pasos 1, 2, 6, 7 y 9. Refinar conserva la identidad, el comportamiento y los textos existentes; no mezcles un retoque con un rediseño a medias.
- **Solo crítica** («critica el diseño», «qué le falla»): pasos 1, 2, 7 y 8, sin editar. Entrega el informe y pregunta qué corregir.

### Paso 1. Marca primero

- Si existe una guía de marca del cliente o un `DESIGN.md` junto a la página, léelo: manda sobre tu criterio. No dupliques sus valores en otro archivo: enlaza a la fuente.
- Si no hay guía, pide lo que falte entre color principal, acento, color de texto, logo y fuente (si no puedes preguntar, ver paso 3). Si el cliente no tiene fuente, la eliges tú en el paso 4 con el criterio de `tells-de-ia.md`.
- Demos de marca blanca: usa los nombres propios del cliente y deja cada función como módulo activable.

### Paso 2. Modo de la superficie

Lee `references/modos.md` y decide uno según la página pedida, no según la empresa:
- **Persuadir**: aterrizaje, campaña, precios. Más expresión.
- **Operar**: aplicación, tablero, formularios, configuración. Precisión y patrones conocidos.
- **Leer**: documentos, guías, ayuda. Comprensión primero.

Escribe una frase de escena física (quién la usa, dónde y con qué luz) para decidir claro u oscuro. El público es el que declara el encargo; no lo supongas por la categoría. Ejemplo de hipótesis [H]: un público mayor o desconfiado suele preferir páginas tranquilas y claras, sin recargo; confírmalo con el encargo antes de tratarlo como hecho.

### Paso 3. Preguntar solo lo que falte y listar las acciones

Pregunta solo lo indispensable que falte (`AskUserQuestion`, 2 o 3 preguntas como máximo). Si el encargo es completo o no puedes preguntar (subagente, prueba), sigue y deja el plan y los supuestos [H] al inicio del informe. Lo que suele faltar:
- Persuadir: quién debe actuar, qué debe creer, qué prueba o contenido real lo respalda.
- Operar: la tarea, la información, los estados importantes, la frecuencia de uso.
- Leer: la pregunta del lector, el material fuente, la estructura.
- Siempre: qué no se puede tocar y qué haría sentir mal un resultado pulido.

Nunca preguntes valores de código ni «estilos» de catálogo. Si el tema es nuevo para el usuario, primero explica tu propuesta recomendada y luego pide confirmación.

**Tabla de acciones** (antes de construir): una fila por botón o enlace con destino, datos que necesita y qué mostrar si el destino no existe. Un destino que falta se marca [P] (pendiente) en la entrega; no se finge con anclas que no llevan a nada ni que vuelven a la misma sección. Si el destino no existe y no puedes preguntar, el botón se queda y abre un aviso honesto en la página («Este canal estará disponible pronto. Mientras tanto: …» con la alternativa real del encargo, si la hay).

### Paso 4. Plan en dos pasadas (antes de escribir código)

Primera pasada, plan compacto en el chat:
- **Color**: estrategia (Contenida, Comprometida, Paleta completa o Inundada, ver `tells-de-ia.md`) aplicada a los colores de la marca, con 4 a 6 colores con nombre, código hexadecimal y rol (fondo, texto, acción, alerta…).
- **Tipos**: familias y su papel (con marca, las fuentes de la marca: por ejemplo, una para títulos y otra para texto). Escala de tamaños y pesos.
- **Composición**: una frase por sección y un boceto en texto (wireframe ASCII (American Standard Code for Information Interchange: dibujo con los caracteres básicos del teclado)) de la primera pantalla; alineación del contenido.
- **Elemento memorable**: como máximo uno; ninguno también vale. Todo lo demás, sobrio.
- **Principios**: 2 o 3 líneas sobre qué hace única esta página para este cliente.

Segunda pasada: revisa el plan contra el pedido y contra `references/tells-de-ia.md`. Si una parte es lo que harías para cualquier página parecida, cámbiala y di qué cambiaste y por qué. Solo entonces construye.

En marca blanca sin dirección clara, propone 2 o 3 direcciones escritas (una línea cada una) y construye solo la elegida; si no puedes preguntar, elige una y anótala como supuesto.

### Paso 5. Consultas puntuales al catálogo (opcional)

Solo si tienes UI UX Pro Max instalado (https://github.com/nextlevelbuilder/ui-ux-pro-max-skill); si no, salta este paso y usa el piso de calidad. Lee `references/consultas-catalogo.md` y ejecuta su `scripts/search.py` desde donde esté instalado:

```bash
python3 -I <ruta-a-ui-ux-pro-max>/scripts/search.py "<consulta en inglés>" --domain ux -n 3
```

Úsalo para dudas concretas de experiencia de uso, accesibilidad, gráficos o código, nunca para elegir colores ni fuentes cuando hay marca. Consulta en inglés, una intención por consulta, un solo reintento. Si da 0 resultados, dilo y usa el piso de calidad; nunca presentes una búsqueda vacía como si hubiera dado datos.

### Paso 6. Construir

1. Lee `references/piso-de-calidad.md` justo antes de editar.
2. Construye con contenido real del cliente; si falta, escríbelo tú con `references/textos-de-interfaz.md`.
3. Fotos: las del encargo. Si faltan y tienes la skill `imagenes-reales` instalada, úsala (gente y lugares del país del público, sin aspecto de IA); si no, usa fotos con licencia clara o deja un espacio reservado honesto y márcalo [P]. Íconos: SVG (gráficos vectoriales escalables) de una sola librería o dibujados, con el mismo trazo; nunca emojis.
4. Movimiento: como máximo un momento de autor (ninguno también vale); respuesta visible a lo que hace la persona (foco, hover, abrir, confirmar). Para crear o revisar animaciones, skill `animacion-web` (manda en movimiento). Sin GSAP (GreenSock Animation Platform, librería de animación) ni otras dependencias nuevas sin preguntar.
5. Cuida la especificidad del CSS (hojas de estilo en cascada): una clase de sección y una de botón pueden anularse los márgenes entre sí.
6. En retoques: no quites funciones, secciones ni textos sin confirmar con el usuario; compara la vista antes y después.
7. Rótulos profesionales en la página: títulos limpios, sin siglas expandidas entre paréntesis ni rótulos internos tipo «Nota para…».

### Paso 7. Mirar el render

Las herramientas incluidas en el plugin necesitan, una sola vez: Node 20+, `npm install --prefix "${CLAUDE_PLUGIN_ROOT}/tools"` y luego `npx --prefix "${CLAUDE_PLUGIN_ROOT}/tools" playwright-core install chromium firefox webkit`; `ver.mjs` además necesita ffmpeg y Python 3 con Pillow. Variables opcionales: `BROWSER_PATH` (navegador basado en Chromium para usar en lugar del de Playwright), `PYTHON`, `LOCALE`. Ver el README del plugin.

Desde la raíz del proyecto, escritorio y celular en una misma ronda:

```bash
node "${CLAUDE_PLUGIN_ROOT}/tools/ver-web/ver.mjs" <pagina>.html
node "${CLAUDE_PLUGIN_ROOT}/tools/ver-web/ver.mjs" <pagina>.html --mobile
```

Deja capturas (`screenshots/`), video (`video.webm`, `video.mp4`), hojas de contacto (`sheets/`) y `summary.md` en `reports/ver-web/<nombre>[-mobile]-<fecha>/`. Abre las capturas y confirma que muestran lo que dicen (sin zonas en blanco ni animaciones a medio cargar). Mira las cifras grandes y los montos con la fuente elegida (0, 1, 7, %). Corrige en lote lo que veas y mira otra vez; máximo dos rondas de pulido, más una de comprobación sin cambios de diseño. El momento de carga se revisa en `screenshots/01-on-load-0s.png` (tomada al terminar de cargar la página); si una entrada dura más o hay que verla cuadro a cuadro, usa `--fps 4` y anota el resultado. Si hay formularios, listas o cifras, aplica `references/robustez.md`; para datos extremos, si tienes la skill `break-ui` instalada, úsala; si no, prueba a mano los casos de `robustez.md` (nombres larguísimos, campos vacíos, cifras enormes).

### Paso 8. Verificar

1. Autocrítica: repasa `references/tells-de-ia.md` sobre las capturas y quita un accesorio si sobra alguno (consejo de Chanel).
2. Si pidieron crítica o es una entrega importante: `references/critica.md` (puntaje de Nielsen y 2 o 3 personas).
3. Revisión completa: skill `revision-de-pagina` (render, diseño, peor caso y QA (aseguramiento de calidad) automático en un solo informe). Si solo hace falta la parte técnica:
   ```bash
   node "${CLAUDE_PLUGIN_ROOT}/tools/qa/qa.mjs" <pagina>.html --quick   # cerca de 1 minuto, sin Lighthouse
   node "${CLAUDE_PLUGIN_ROOT}/tools/qa/qa.mjs" <pagina>.html           # completo, 5 a 10 minutos
   ```
   El informe queda en `reports/qa/<nombre>-<fecha>/report.md` con sus `screenshots/`; el código de salida es 1 si hay fallas que bloquean.
4. Reporta solo lo comprobado, con la ruta del informe. Lo no probado va como [P] (pendiente).

### Paso 9. Entregar como borrador

- Abre (o recarga) la página en el navegador.
- Resume en pocas líneas: modo, plan de color y tipos, elemento memorable, qué verificaste (con rutas de capturas e informe) y pendientes [P].
- Da al usuario la ruta y ofrécete a abrirla. «Entregado como borrador» no es «aprobado para publicar»: solo el usuario aprueba, y hasta entonces no lo des por cerrado.

## Si trabajas sin el usuario (subagente o prueba)

- No abras pestañas ni ventanas: deja la ruta en el informe.
- QA (aseguramiento de calidad): `qa.mjs --quick` en borradores; el completo solo en la entrega final o si el encargo lo pide.
- Si no puedes consultar GitHub para la licencia de una fuente, anota la licencia como [P] (pendiente) con la familia y el enlace por revisar.
- Si un paso manda preguntar y no puedes, sigue con supuestos marcados [H] (hipótesis) al inicio del informe o de la bitácora.

## Reglas que no se negocian

- Objetivo WCAG 2.2 AA (Pautas de Accesibilidad al Contenido Web, versión 2.2, nivel doble A). Revisa además la ley de accesibilidad que aplique en tu país; si exige una versión anterior (por ejemplo 2.1), esa es solo el mínimo legal. Contraste de texto normal de 4,5 a 1 como mínimo y de 3 a 1 en texto grande; texto base de 16 píxeles; objetivos táctiles de 44 por 44 píxeles como regla de la casa (24×24 es el mínimo de WCAG 2.2 AA, criterio 2.5.8); foco visible con teclado; respeto a `prefers-reduced-motion` (preferencia de movimiento reducido); sin desplazamiento horizontal en celular; nunca bloquear el zoom.
- Nada de emojis como íconos, texto con degradado, tarjetas anidadas ni vidrio decorativo.
- En sitios que no son tuyos o que no tienes autorización para probar, revisa solo de forma pasiva (como un visitante normal). `ver.mjs` cumple esa regla; nada de escáneres.
- Nunca pongas datos personales reales (clientes, nómina, biometría) en páginas, consultas o servicios externos; los datos de demostración se inventan y se marcan como ficticios.
- Compatibilidad: matriz única de Safari 15 en `references/compatibilidad.md` de la skill `animacion-web`.
- No instales nada ni añadas librerías sin preguntar.

## Glosario

- **Marca blanca**: una misma base de demo vestida con la marca de otro cliente.
- **Modo**: tipo de superficie según lo que la persona viene a lograr (Persuadir, Operar, Leer).
- **Plan de tokens**: lista corta de colores, tipos y reglas con nombre que se decide antes del código.
- **Render**: cómo se ve la página ya dibujada por el navegador.
- **IA**: inteligencia artificial. **Tell de IA**: rasgo que delata una página hecha en automático.
- **WCAG 2.2 AA**: pautas de accesibilidad web, versión 2.2, nivel doble A. **QA**: aseguramiento de calidad. **SVG**: gráficos vectoriales escalables.
- **Etiquetas [V], [H], [P]**: [V] verificado, [H] hipótesis, [P] pendiente.
