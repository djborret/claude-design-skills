# GSAP (GreenSock Animation Platform, librería externa): solo con aprobación previa

**Por defecto no se usa.** GSAP (GreenSock Animation Platform) es una dependencia externa: sumarla a una demo exige que el usuario lo apruebe antes (no añadir dependencias sin preguntar). Si se descarga de un servidor externo de librerías, la demo deja de animar sin internet y pesa más; si se aprueba, debe guardarse una copia local dentro del proyecto y no enlazarse de internet. [P] (pendiente) Verificar la licencia vigente de GSAP antes de usarla en algo de clientes.

Casi todo lo que hace falta en las demos se resuelve con transiciones de hojas de estilo y `element.animate()` (ver [recetas.md](recetas.md) y [tecnicas-avanzadas.md](tecnicas-avanzadas.md)).

## Dónde están los 17 preajustes (integración opcional)

Si tienes instalada UI UX Pro Max (https://github.com/nextlevelbuilder/ui-ux-pro-max-skill, licencia MIT del Instituto Tecnológico de Massachusetts, de Next Level Builder), sus preajustes de GSAP están en su archivo `data/motion.csv`. Ejecuta su buscador desde donde esté instalada (consultas en inglés; solo si el usuario aprobó GSAP):

```bash
python3 -I <ruta-a-ui-ux-pro-max>/scripts/search.py "carousel" --domain gsap -n 3
```

No copies esos preajustes a esta skill; solo consúltalos. Si no la tienes instalada, salta este paso. Los números de las tablas siguientes son los de ese catálogo.

## Cuáles sí podrían valer la pena (si se aprueba GSAP)

| N.º | Preajuste | Por qué |
|---|---|---|
| 17 | Carrusel con rotación automática | Ya se detiene con movimiento reducido, fuera de pantalla y con la pestaña oculta |
| 15 | Esqueleto de carga | Útil, aunque [carga-y-ambiente.md](carga-y-ambiente.md) lo hace sin librería |
| 12 | Transición de página compleja (imagen compartida con Flip) | Continuidad real entre vistas; en Safari 15 no hay transiciones de vista nativas |

## Cuáles no usar por defecto

| N.º | Preajuste | Motivo |
|---|---|---|
| 4 y 5 | Aparición al desplazarse sutil y estándar | Son el «desvanecer y subir» genérico; el 4 vuelve a animar al subir y bajar |
| 8 | Lista escalonada estándar | Rebote `back.out(1.4)` |
| 9 | Lista escalonada compleja | Demasiado movimiento para contenido financiero |
| 13 y 14 | Paralaje | Paralaje decorativo, prohibido por defecto |
| 2 | Tarjeta que se eleva al pasar el puntero | Tic genérico «hecho por IA (inteligencia artificial)» |

Aun con GSAP aprobado, aplican todas las reglas de [SKILL.md](../SKILL.md): curvas de la marca, techo de 300 milisegundos en interfaz, movimiento reducido y no quitar animaciones sin preguntar.
