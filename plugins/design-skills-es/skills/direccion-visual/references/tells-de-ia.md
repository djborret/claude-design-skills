# Tells de IA (inteligencia artificial), estrategia de color y fuentes

> Adaptado de `SKILL.md` (Frontend Design 1.1.1, Apache 2.0; secciones «Design principles» y «Process») y de `reference/new-work.md` §4 (Impeccable 4.8.0, Apache 2.0). Modificado (2026): traducido, unificado, subordinado a la precedencia de la marca del cliente.

Etiquetas: [V] verificado, [H] hipótesis, [P] pendiente.

Úsalo en la segunda pasada del plan y en la autocrítica sobre las capturas. Pregunta guía: si alguien pudiera adivinar tu estética solo por la categoría («fintech», «salud»), reescríbela.

## Los cinco «looks» de IA (inteligencia artificial): calibración

Todos son válidos si el pedido los pide. Si el eje está libre, caer en uno significa que no decidiste.

1. Fondo crema cálido (cerca de `#F4F1EA`) con títulos en serif de alto contraste y acento terracota (cerca de `#D97757`, el acento propio de Claude: en el pedido de un cliente delata la autoría).
2. Fondo casi negro con un solo acento brillante (verde ácido o bermellón) y bordes que brillan.
3. Diagramación de periódico: filetes finos, esquinas sin redondeo, columnas densas, serif en cursiva y rótulos pequeños en monoespaciada.
4. El kit de tarjetas SaaS (software como servicio): todo cortado en tarjetas redondeadas iguales, un mismo radio para todo, la misma sombra gris suave (`rgba(0,0,0,.1)`) y lavados de degradado como decoración.
5. El cromado de plantilla, sea cual sea el tema: rótulo en MAYÚSCULAS espaciadas sobre cada título; datos unidos con punto medio («A · B · C»); rótulos tipo «PALABRA — fragmento»; casi negro (`#0B0B0B`, `#111`) en lugar de negro; monoespaciada para rótulos de datos; flecha «→» al final de botones y enlaces.

## Tratamientos tipográficos que delatan

- Acentuar una sola palabra del titular con cursiva, negrita o color.
- Rótulos en MAYÚSCULAS.
- Rótulos innecesarios encima del contenido.
- Números 01 / 02 / 03 sin una secuencia real.
- La métrica gigante con rótulo pequeño y acento de degradado como primera pantalla (si la cifra es la oferta, se permite sin degradado ni cifras de adorno).

## Movimiento que delata

- Entrada «aparecer y subir» en cada sección.
- Hover (puntero encima) animado en cada tarjeta.
- Mejor: un solo momento orquestado (una secuencia de carga o una revelación). El movimiento que responde a una acción de la persona (abrir, expandir, confirmar) sí es bienvenido cuando muestra qué cambió.

## Estrategia de color (decídela antes que los colores)

| Estrategia | Qué es | Cuándo |
|---|---|---|
| Contenida | Neutros teñidos de la marca y un acento | Operar y Leer; cualquier modo si el público o el encargo piden sobriedad |
| Comprometida | Un color saturado de la marca cubre del 30 al 60 % de la superficie | Persuadir con marca fuerte |
| Paleta completa | 3 o 4 roles con nombre | Persuadir con varias líneas de producto |
| Inundada | La superficie entera es el color | Campañas, una sección de cierre |

El color se compromete a escala de página: campos que ocupan regiones enteras, no acentos regados sobre un fondo neutro. Con marca, la estrategia se aplica a los colores de su guía (por ejemplo primario, secundario, acento y colores de alerta); no se añaden tonos fuera de la marca salvo neutros teñidos.

## Fuentes

- Con marca: las fuentes de la marca. Si usas el catálogo opcional de UI UX Pro Max (UI: interfaz de usuario; UX: experiencia de usuario), no las cambies por la pareja que él sugiera.
- Marca blanca sin fuente: elige caras como objetos del mundo del cliente, en el registro del modo. En Operar y Leer sirven las fuentes de trabajo; en Persuadir busca una con punto de vista. Una o dos familias; si son dos, claramente distintas. Escala según *The Elements of Typographic Style* (Bringhurst). Medida menor a 80 caracteres; si el texto es serif, un poco más de interlineado.
- **Advertencia, no veto.** Fuentes trilladas en Persuadir (suelen indicar que dejaste de buscar): Fraunces, Playfair Display, Cormorant, Lora, Crimson, Newsreader, Syne, Space Grotesk, Space Mono, IBM Plex, Inter como letra de títulos, DM Sans, DM Serif, Outfit, Plus Jakarta Sans, Instrument Sans. Se pueden usar con una razón de legibilidad o del público escrita en el plan; la asociación con el tema («finanzas = IBM Plex») no es razón.
- **Legibles ya revisadas** (Google Fonts, licencia OFL, licencia de fuentes abiertas de SIL, SIL International, comprobado el 2026-11-06 [V]): Source Sans 3, Public Sans, Lexend y Atkinson Hyperlegible (o Next), esta **solo para texto**: dibuja el cero con barra y un «20 %» grande se lee «2Ø %»; para cifras grandes usa otra (por ejemplo Source Sans 3). Mira 0, 1, 7 y % en grande con la fuente elegida.
- Fuentes de Google o autoalojadas. Licencia: busca `OFL.txt` en `github.com/google/fonts/tree/main/ofl/<familia>` y anota el enlace en el plan.

## Contención

- Gasta el atrevimiento en un solo lugar: como máximo un elemento memorable (ninguno también vale) y todo lo demás sobrio.
- Antes de entregar, quita un accesorio si sobra.
- La energía no es enemiga de la confianza: «sin juegos ni exageración» descarta esos recursos, no la vitalidad.
- Nada de símbolos cargados (insignias militaristas, de odio o supremacía) como adorno, aunque vengan del mundo del cliente.
