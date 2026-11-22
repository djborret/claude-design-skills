# Textos de interfaz

> Adaptado de `SKILL.md` (Frontend Design 1.1.1, Apache 2.0; sección «More on writing in design») y de `reference/clarify.md` (Impeccable 4.8.0, Apache 2.0). Modificado (2026): traducido al español neutro, ejemplos propios, regla de trato según el encargo.

Etiquetas: [V] verificado, [H] hipótesis, [P] pendiente.

Las palabras están en la página para que sea más fácil de entender y de usar. Son contenido de diseño, no decoración.

## Voz

- Escribe desde la persona usuaria: «Tus notificaciones», no «Configuración de webhooks».
- Voz activa, verbos sencillos, mayúscula solo inicial («Solicitar crédito», no «SOLICITAR CRÉDITO» ni «Solicitar Crédito»).
- **Trato (regla única de las tres skills; `revision-de-pagina` remite aquí):** el del encargo; si el encargo no lo dice, elige tú o usted según el público y el país, y anótalo como supuesto [H]; nunca mezcles tú y usted en la misma página.
- Español neutro con el vocabulario regional del público cuando el encargo lo indique (por ejemplo «celular» o «móvil», el nombre local del documento de identidad, «cuota»); la moneda con su símbolo y el formato del locale (ver `robustez.md`).
- Claro y específico gana a ingenioso. Cada texto hace un solo trabajo. Sin relleno («¡Bienvenido a la experiencia!»).
- No inventes afirmaciones (cifras de clientes, tasas, premios) ni promesas, condiciones o trámites que el encargo no dice («no necesitas papeles», «sin formularios», «aprobación inmediata»). Cada frase de beneficio debe poder señalarse en el encargo; si no se puede, se quita. Si el contenido no existe, escríbelo como ejemplo marcado y pide el dato real.

## Acciones y navegación

- El botón dice lo que pasa: «Guardar cambios», no «Enviar»; «Ver mi simulación», no «Continuar».
- La misma acción conserva su nombre en todo el flujo: el botón «Firmar» produce el aviso «Firmado».
- Acciones destructivas: nombra el objeto y la consecuencia («Eliminar beneficiario. No se puede deshacer»). Prefiere «Deshacer» a pedir confirmación cuando se puede recuperar. Si hay confirmación, el botón repite la acción («Eliminar beneficiario»), nunca «Sí», «Aceptar» u «OK».
- Los enlaces se entienden fuera de contexto: «Ver requisitos del crédito», no «Haz clic aquí».

## Formularios

- Etiquetas siempre visibles; el texto de ejemplo dentro del campo no es una etiqueta.
- Formato y requisitos antes de enviar («Número de documento sin puntos ni espacios»).
- Explica por qué pides un dato solo si no es obvio.
- Marca igual lo obligatorio y lo opcional en todo el formulario.
- La validación dice qué revisar y cómo corregirlo, sin culpar: «Escribe un correo con @», no «Correo inválido».
- Errores anunciados de forma accesible (`role="alert"` o `aria-live`) y junto al campo.

## Errores

Un error útil responde:
1. qué falló;
2. por qué, cuando se sabe y sirve;
3. cómo seguir o qué alternativa queda.

Los errores no se disculpan ni son vagos. No muestres códigos internos como mensaje principal. Temas de dinero, datos personales o pérdida de acceso: con seriedad, sin chistes.

Ejemplo: «No pudimos verificar tu documento. Revisa que esté completo o intenta de nuevo en unos minutos.»

## Cargando, vacío y éxito

- Cargando: nombra la operación real («Calculando tu cuota…»). Barra de progreso solo si el avance es real; nunca lo inventes.
- Vacío: distingue primer uso, sin resultados, filtro y error. Explica el estado y da la siguiente acción: «Aún no tienes solicitudes. Simula tu primer crédito».
- Éxito: confirma el resultado; menciona lo que sigue solo si cambia lo que la persona debe hacer.

## Ayuda y accesibilidad

- El texto de ayuda responde una pregunta implícita, no repite el control.
- Detalle poco común: divulgación progresiva (desplegable).
- Botones solo con ícono: nombre accesible (`aria-label`) igual a lo que hacen.
- Texto alternativo que transmite la información de la imagen; vacío (`alt=""`) si es decorativa.
- No dependas solo del color, la puntuación o un ícono para dar el mensaje.
- Mensajes completos, no fragmentos concatenados; deja espacio para que el texto crezca.
