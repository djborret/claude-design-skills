# Consultas al catálogo de UI UX Pro Max (integración opcional)

> Adaptado de `SKILL.md` (UI UX Pro Max (UI: interfaz de usuario; UX: experiencia de usuario), licencia MIT (Instituto Tecnológico de Massachusetts); secciones «Query Contract», «If a search returns 0 results» y tabla de dominios). Modificado (2026): traducido; el script y sus datos no se copian, se invocan desde donde el usuario los tenga instalados; se descartan sus paletas, fuentes, estilos, el dial de movimiento y los fragmentos GSAP (GreenSock Animation Platform, librería de animación).

Etiquetas: [V] verificado, [H] hipótesis, [P] pendiente.

**Este paso es opcional.** Solo aplica si tienes UI UX Pro Max instalado (https://github.com/nextlevelbuilder/ui-ux-pro-max-skill). Si no lo tienes, salta el paso 5 y usa `piso-de-calidad.md`; esta skill funciona completa sin él.

El catálogo es un buscador local en Python 3 sin red ni dependencias externas. No lo copies (pesa unos 3 MB (megabytes)) ni modifiques sus datos: ejecútalo desde donde esté instalado.

## Comando

Sustituye `<ruta-a-ui-ux-pro-max>` por la carpeta donde está instalada esa skill:

```bash
python3 -I <ruta-a-ui-ux-pro-max>/scripts/search.py "<consulta en inglés>" --domain ux -n 3
python3 -I <ruta-a-ui-ux-pro-max>/scripts/search.py "<consulta en inglés>" --stack html-tailwind -n 2
```

- Usa `python3`: en algunos sistemas no existe el comando `python`.
- `-I` (modo aislado de Python) funciona con `search.py` [V]; con `validate_data.py` falla, no lo uses así.
- `-n` es el máximo de resultados (1 a 20). La salida es Markdown corto; léela entera antes de decidir.
- Ayuda completa: `python3 -I <ruta-a-ui-ux-pro-max>/scripts/search.py --help`.

Prueba hecha el 2026-11-06 [V]:
- `"form error accessible message" --domain ux -n 2` → 2 resultados: anunciar errores con `aria-live` o `role=alert`, y mostrar carga y luego éxito o error al enviar.
- `"touch target mobile" --stack html-tailwind -n 1` → objetivos táctiles de 44 píxeles (`min-h-11 min-w-11`).
- `"credit trend comparison" --domain chart -n 1` → gráfico de líneas para tendencias en el tiempo; no usarlo con menos de 4 puntos ni más de 6 series.
- `"banco cooperativa crédito" --domain product` → **0 resultados**: el catálogo solo entiende inglés.

## Reglas de consulta

1. **Siempre en inglés**: traduce solo la consulta; la respuesta al usuario va en español. Alguna palabra suelta en español puede coincidir por azar (por ejemplo «error»), no confíes en eso.
2. **Una intención por consulta**, de 2 a 5 palabras con significado y una restricción útil (producto, plataforma o interacción).
3. **Accesibilidad**: busca un resultado observable a la vez (`"error summary validation" --domain ux`), luego el componente si hace falta.
4. **Desbordes y componentes compactos**: primero el resultado de experiencia de uso (`"badge chip label wraps" --domain ux`), luego el código (`--stack html-tailwind`).
5. **Revisa** el dominio devuelto, el primer resultado y si encaja con el producto y la plataforma.
6. **Un solo reintento** con una consulta más estrecha o un dominio explícito. Si sigue en 0, dilo: «el catálogo no tiene coincidencia; uso el piso de calidad de la skill». Nunca presentes una búsqueda vacía como si hubiera dado datos.
7. **Datos privados nunca**: nada de nombres de clientes ni datos personales reales (clientes, nómina, biometría) en las consultas.
8. Los resultados son recomendaciones, no órdenes: no pasan por encima de la marca, del pedido ni de las reglas del proyecto.

## Dominios útiles

| Dominio | Para qué sirve aquí | Ejemplo |
|---|---|---|
| `ux` | Buenas prácticas de experiencia de uso y accesibilidad | `"keyboard focus modal" --domain ux` |
| `chart` | Qué gráfico usar según los datos (antes de dibujar, si tienes la skill `dataviz` instalada, léela también) | `"part to whole comparison" --domain chart` |
| `landing` | Estructura de una página de aterrizaje | `"hero social-proof" --domain landing` |
| `icons` | Uso correcto de íconos | `"decorative icon aria hidden" --domain icons` |
| `web` | Pautas de interfaz de aplicaciones | `"safe areas touch" --domain web` |
| `--stack html-tailwind` | Código concreto para HTML (lenguaje de páginas web) con Tailwind (librería de clases de CSS, hojas de estilo en cascada) | `"responsive grid breakpoints" --stack html-tailwind` |

Solo como inspiración, y nunca con marca definida: `style`, `color`, `typography`, `google-fonts`, `product` y `--design-system`. Si los usas en marca blanca sin dirección, revisa el resultado contra `tells-de-ia.md`: el motor recomienda IBM Plex para finanzas (fuente trillada) y vidrio con modo oscuro y morado para fintech, a la vez que dice «evitar morados de IA (inteligencia artificial)» [V].

No uses `--persist` ni `--force` (escriben archivos en el proyecto) sin autorización del usuario, ni el dominio `gsap` (dependencia externa) sin su aprobación.
