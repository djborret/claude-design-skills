# Catálogo del peor caso

> Adaptado de `CATALOG.md` de break-ui (Emil Kowalski, MIT). Modificado: traducido al español, valores de prueba cambiados por nombres internacionales largos, identificadores largos y montos grandes con moneda configurable. Ver [`AVISOS-DE-TERCEROS.md`](../AVISOS-DE-TERCEROS.md).

Usa solo las filas que apliquen a los campos de la fase 1. Correos y direcciones web siempre con dominios `example.com`, `example.org` o `.test`: el dato de prueba nunca apunta a un buzón ni a un sitio real. **Nunca uses datos personales reales.** Aquí los correos se escriben en dos partes, `usuario` + `dominio`: únelas con una arroba al usarlas.

## Personas y nombres

| Valor | Qué rompe |
|---|---|
| `Anna-Katharina Wilhelmina von Hohenzollern-Sigmaringen` | nombre compuesto, partícula y apellido doble: envuelve en dos líneas, iniciales «AH» o «Av» |
| `José Gregorio Hernández-Valderrama Ospina` | apellido compuesto con guion: el guion es punto de corte |
| `Ñuño Ángel Øvergård` | «Ñ», tilde y letras no inglesas en mayúscula inicial: orden alfabético, mayúsculas, recorte vertical |
| `Mohammed Abdul-Rahman bin Khalid Al-Hashimi` | nombre largo frecuente: desborda filas de una línea |
| `Jo` / `A` | dos letras o una: columna casi vacía, iniciales «J», zona de clic diminuta si el nombre es el enlace |
| `maría josé lópez` | todo en minúscula: las iniciales deben salir en mayúscula |
| `  Carlos   Pérez ` | espacios al inicio, al final y repetidos: iniciales vacías, huecos raros |
| `Ana O'Neill Ángel` | apóstrofo: escapado, iniciales, búsqueda |
| `Nguyễn Thị Minh Khai` | diacríticos apilados y orden de nombre distinto: el sistema no debe «corregirlo» ni partirlo |
| `🌻 Rosa` | emoji primero: `.charAt(0)` devuelve medio carácter (`�`) |
| *(falta)* | sin nombre, solo documento o correo: la interfaz debe mostrar algo |

## Documentos, correos e identificadores

| Valor | Qué rompe |
|---|---|
| `notificaciones.cobranza.nomina.oficina-regional` + `secretaria-de-educacion.example.org` | el clásico correo institucional larguísimo: empuja todo lo de la fila sin `overflow-wrap: anywhere` |
| `a` + `example.com` | el más corto: un diseño pensado para correos largos se ve vacío |
| `jane.doe+nomina-octubre` + `example.com` | signo «+»: validaciones que lo rechazan |
| `1234567890123456` / `123456` | documento de identidad largo de 16 dígitos y uno antiguo de 6: anchos y formato |
| `98-7654321-0` | identificador tributario con dígito de verificación: el guion se parte |
| `EXP-2026-000123456-REGIONAL` | número de expediente: candidato a truncar en el medio |
| `Certificado laboral - FINAL (revisado) v12 [firmado].pdf` | nombre de archivo: truncar al final esconde la versión y la extensión |
| `https://example.com/convenios/2026/oficina-regional/nomina/anexos?doc=78910&vista=completa` | dirección web larga: desborde, y truncar al final esconde lo que cambia |

## Etiquetas y textos que vienen de datos

| Valor | Qué rompe |
|---|---|
| `Profesional Universitario Grado 2044-11, Secretaría de Hacienda` | cargo público largo: tres líneas en un espacio secundario |
| `Solicitud pendiente de aprobación por el área de nómina` | estado largo en una insignia |
| `Sociedad Administradora de Fondos de Retiro y Ahorro Voluntario` | etiqueta larga sin abreviar |
| Doce etiquetas en un mismo elemento | filas de etiquetas que se vuelven muro: hace falta «+8» |
| `Sin título` / cadena vacía / `   ` | título ausente: encabezado colapsado, fila de alto cero |
| `<script>alert(1)</script>` / `&amp;` / `**negrita**` | escapado: debe salir como texto literal |
| `Línea uno` + salto de línea + `Línea dos` | salto en un campo de una línea: dobla el alto o se pierde |
| Una descripción pegada de 2.000 caracteres | recortes, «ver más» y crecimiento del área de texto |

## Cifras y dinero (moneda configurable)

Formatea con `Intl.NumberFormat(locale, {style: 'currency', currency})`, con el `locale` y la `currency` del público (por ejemplo `es-MX`/`MXN` o `es-ES`/`EUR`, solo como ejemplo).

| Valor | Qué rompe |
|---|---|
| `0` | estados en cero: «0 cuotas», barra vacía, división por cero en porcentajes |
| `1` | plurales: «1 cuotas», «hace 1 días» |
| `1284` | falta separador de miles |
| `185000000` (por ejemplo `$185.000.000,00` o `185.000.000,00 €`) | monto alto: desborda columnas de totales |
| El salario mínimo o el monto más común en el país del público | valor frecuente en simuladores |
| `-42500` | negativo: signo, color rojo, paréntesis contables |
| `0.1 + 0.2` | `0.30000000000000004` pintado crudo |
| `142 %` / `-3 %` | barras de progreso que se salen |
| `null` / `undefined` / `NaN` | se pintan literalmente |
| `1.284` en `es-ES` frente a `1,284` en `en-US` | separadores escritos a mano |
| Un valor que cambia en vivo (`99` → `100`) | salto de ancho sin `tabular-nums` |

## Colecciones

| Valor | Qué rompe |
|---|---|
| 0 elementos | el estado vacío, y si existe |
| 1 elemento | cuadrículas que se ven rotas con una tarjeta; «1 de 1» |
| Justo el tamaño de página, y uno más | «Mostrando 40 de 40», página 2 vacía |
| 1.000 o más sin paginar | desplazamiento, tiempo de dibujo, memoria |
| Un elemento 10 veces más grande | filas de cuadrícula estiradas |
| Elementos con el mismo nombre | listas donde el nombre es lo único que distingue |

## Tiempo

| Valor | Qué rompe |
|---|---|
| Ahora | «hace 0 segundos» en vez de «justo ahora» |
| Hace 12 días, 11 meses, 3 años | umbrales relativos: pasar a fecha absoluta después de una semana |
| Una fecha futura (próxima cuota) | «en 3 días» frente a «hace -3 días» |
| `1970-01-01` | fecha cero mostrada como real |
| `2026-12-31T23:30:00-05:00` | otro día en UTC (tiempo universal coordinado) que en la hora local del público |
| Plazo de 120 meses | duraciones que nunca se pasan a años |

Usa `Intl.RelativeTimeFormat(locale)` para fechas relativas; para instantes y fechas civiles, la regla única de formato regional de `direccion-visual/references/robustez.md`.

## Imágenes

| Valor | Qué rompe |
|---|---|
| Avatar cuya dirección da error 404 (no encontrado) | ícono de imagen rota en vez de las iniciales |
| Sin avatar | el respaldo: iniciales, color, mismo tamaño |
| Panorámica de 4000×200 o vertical de 200×4000 | deformación sin `object-fit: cover`; tarjetas que crecen |
| Logo PNG (formato de imagen con transparencia) oscuro sobre modo oscuro | invisible |
| Imagen lenta | salto de diseño sin dimensiones ni `aspect-ratio` |

## Estados

| Valor | Qué rompe |
|---|---|
| Cargando | esqueletos distintos al resultado, indicadores que mueven el contenido |
| Error del servidor | sin estado de error, o error crudo (`TypeError: Cannot read properties of undefined`) |
| Datos parciales | filas desalineadas porque unas tienen el dato opcional y otras no |
| Todos los estados a la vez | `aprobado`, `en estudio`, `rechazado`, `desembolsado`, `en mora`: insignias de anchos distintos |
| Sin permiso | acciones deshabilitadas: ¿la fila conserva su forma? |

## Entorno

| Condición | Qué rompe |
|---|---|
| 320 px de ancho | todos los desbordes de arriba a la vez |
| Columna lateral de 280 px | componentes pensados a ancho completo |
| 2560 px de ancho | líneas imposibles de leer, contenido varado a un lado |
| Zoom 200 % o letra grande | altos fijos que cortan el texto |
| Modo oscuro | colores fijos, bordes y logos invisibles |
| Pantalla táctil | acciones que solo aparecen al pasar el ratón quedan inalcanzables |
