# Personalidad de movimiento por marca (dos perfiles)

> Adaptado de `director/motion-personality.md` (`motion-design` 1.0.0, de LottieFiles, licencia MIT). Modificado: traducido al español y simplificado de cuatro arquetipos a dos, para no obligar a decidir de más.

Duraciones en milisegundos.

Cada marca blanca elige un perfil y **reemplaza solo las tres líneas de duración** del bloque `--mov-*` de [SKILL.md](../SKILL.md); las curvas (`--mov-salida`, `--mov-entrada-salida`, `--mov-cajon`) son comunes. Las recetas usan esas variables, así que el cambio llega a todas. **Desempate:** si chocan, manda el público descrito en el brief; por ejemplo, un público de adultos mayores probablemente encaje mejor con el perfil cercano (hipótesis: confírmala con el usuario).

## Perfil institucional sobrio (por defecto: crédito, seguros, convenios)

```css
--mov-rapida: 150ms; --mov-estandar: 200ms; --mov-focal: 550ms; /* igual al bloque de SKILL.md */
```
Entrada: opacidad + 8 píxeles hacia arriba (o escala 0,97 en ventanas). Densidad de movimiento baja. Sin rebote.

## Perfil cercano (bienestar, públicos mayores)

```css
--mov-rapida: 160ms; --mov-estandar: 250ms; --mov-focal: 650ms; /* 160: techo de pulsar en SKILL.md */
```
Un poco más lento para dar tiempo a leer, dentro del techo de 300 en interfaz. Entrada: solo opacidad + escala 0,97 (menos desplazamiento). Densidad muy baja. Sin rebote ni parpadeos. Un único sobrepaso leve (máximo 5 %) permitido en la confirmación de un trámite.

## Cohesión

- Misma interacción = misma animación en toda la demo.
- Si la página ya tiene otra personalidad aprobada por el usuario, se respeta: esta tabla no se impone sin preguntar.
- En modo oscuro, 10–20 % menos de intensidad (menos recorrido u opacidad).

Descartado a propósito: los arquetipos «juguetón» y «enérgico», los 12 principios de Disney, la estructura narrativa en 4 actos, materiales y psicología del color (pensados para ilustración y personajes, empujan a sobreanimar).
