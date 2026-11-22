# Robustez de textos, cifras y fechas

> Adaptado de `reference/harden.md`, secciones «Text Overflow & Wrapping» e «Internationalization» (Impeccable 4.8.0, Apache 2.0). Modificado (2026): traducido, reducido a lo que aplica a páginas en español; se quitan escritura de derecha a izquierda y alfabetos árabes; se añaden formatos regionales con un locale configurable. Lo que cubre la skill opcional `break-ui` (datos extremos) no se repite aquí.

Etiquetas: [V] verificado, [H] hipótesis, [P] pendiente.

## Desbordes

```css
/* Una línea con puntos suspensivos */
.recorte { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* Varias líneas */
.recorte-3 { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
/* Dejar partir palabras largas (correos, nombres compuestos) */
.partir { overflow-wrap: anywhere; hyphens: auto; }
/* Hijos de flex o grid que no deben empujar el contenedor */
.hijo { min-width: 0; }
```

- Contenedores de texto sin ancho fijo; los botones crecen con su texto (relleno, no ancho).
- Usa `clamp()` para tamaños fluidos, con piso de 16 píxeles en texto base.
- Prueba con zoom al 200 % y confirma que el contenedor crece.
- El español ocupa más que el inglés: deja holgura del 20 al 30 % en botones y rótulos [H] (estimación habitual, no medida).
- Declara el idioma en `<html>` (`lang="es"` o, si el público es de un país concreto, su variante, por ejemplo `lang="es-MX"`) para que la partición de palabras y los lectores de pantalla usen español.

## Formatos regionales (locale configurable)

Escribe en español neutro y adapta el formato regional al país del público con `Intl.NumberFormat` e `Intl.DateTimeFormat`. Fija el locale, la moneda y la zona horaria en un solo lugar:

```javascript
// EJEMPLO: cambia estos tres valores al país del público (otro ejemplo: 'es-ES', 'EUR', 'Europe/Madrid')
const locale = 'es-MX';
const currency = 'MXN';
const timeZone = 'America/Mexico_City';

// Moneda (añade maximumFractionDigits: 0 si la moneda se muestra sin decimales)
new Intl.NumberFormat(locale, { style: 'currency', currency }).format(1234567);
// Fecha DD/MM/AAAA (día/mes/año)
new Intl.DateTimeFormat(locale, { day: '2-digit', month: '2-digit', year: 'numeric', timeZone }).format(fecha);
// Fecha larga
new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone }).format(fecha);
// timeZone fija los instantes (sin él, la zona del equipo puede cambiar el día). Una fecha civil sin hora
// (nacimiento, «2026-11-06») no es un instante: formatéala desde sus partes, sin zona.
// Porcentaje
new Intl.NumberFormat(locale, { style: 'percent', minimumFractionDigits: 1 }).format(0.018);
```

- Resultados de los ejemplos comprobados en Node.js (entorno de JavaScript fuera del navegador) [V]: con `es-MX`/MXN, `$1,234,567.00`, `06/11/2026`, `6 de noviembre de 2026`, `1.8%`; con `es-ES`/EUR, `1.234.567,00 €`, `06/11/2026`, `6 de noviembre de 2026`, `1,8 %`. Cada país cambia separadores, posición del símbolo y espacios: no los escribas a mano. En el navegador el espacio junto al símbolo puede variar según el motor [H]: si la marca pide un formato fijo, fíjalo y úsalo igual en toda la página.
- Cifras en tablas con `font-variant-numeric: tabular-nums` y alineadas a la derecha.
- Horas: el formato de 12 o 24 horas depende del locale (`es-MX` da «2:05 p.m.», `es-ES` da «21:05») [V] con Node.js; usa el del locale si el cliente no indica otro.

## Nombres y documentos

- Los nombres completos en español suelen ser largos: dos nombres y dos apellidos («María Fernanda Rodríguez de la Hoz»). Diseña para 40 caracteres o más y para tildes y eñes.
- Números de documento de identidad largos (prueba con 10 a 12 dígitos o más, según el país); muéstralos con separadores de miles solo si el cliente lo usa así.
- Teléfonos con el formato del país del público; usa `inputmode="numeric"` y `autocomplete="tel"`.
- Direcciones con formatos irregulares (por ejemplo «Av. Central 7 # 45-10, int. 302»): un solo campo de texto libre, no campos partidos.

## Errores y estados

- Sin conexión, tiempo agotado y respuesta vacía tienen mensaje propio y una salida (ver `textos-de-interfaz.md`).
- Botones de envío: estado «cargando» que evita el doble envío y vuelve a habilitarse si falla.
- Listas: estado vacío, uno solo, muchos (paginación o «Ver más»).
- Fotos que no cargan: espacio reservado con color de fondo de la marca y `alt` útil.
