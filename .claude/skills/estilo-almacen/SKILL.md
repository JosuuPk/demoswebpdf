---
name: estilo-almacen
description: Edita los videos verticales (TikTok/Reels) del usuario con su estilo propio "Almacén" — guion en tono venezolano relajado, plan de tomas, ganchos, escenas animadas (etiqueta, lugar, contador, muro de miniaturas, teléfono, marco), transición de cinta naranja y subtítulos con tiempos reales. Úsala para cualquier guion, borrador o edición de sus videos.
---

# Estilo Almacén

Videos verticales de un almacenista venezolano (Puerto La Cruz) que de noche intenta montar su negocio con IA.
La edición tiene que verse **trabajada a mano, no hecha con IA**: pocos efectos, bien medidos, siempre los mismos elementos de marca.

El motor está en `video/motor/` (Remotion). Cada video es un **plan JSON** en `video/motor/planes/`.
Ejemplo completo: `video/motor/planes/video01-presentacion.json`.

## Flujo (siempre en este orden)

1. **Guion**: escribe 2–3 ganchos + el cuerpo en tono venezolano relajado (ver "Voz" abajo). Los ganchos cuentan lo que de verdad pasó: no exageres ni inventes datos de su historia (ver `referencias/historia.md`).
2. **Plan de tomas**: parte el guion en escenas de 1,5–3 s. Cada `toma` lleva `grabar` (qué filmar, en concreto: encuadre, luz, acción) y `dice` (la frase que cae ahí). Usa el banco de `referencias/tomas.md`. Si no hay nada que grabar para una frase, usa una escena gráfica.
3. **Borrador** (`"borrador": true`): renderiza sin sus clips. Sirve de guía de grabación: ve cada toma, lo que dice y cuánto dura.
4. **Él graba** voz (nota de voz con el micro de solapa) y clips (cámara de atrás del Infinix).
5. **Preparar**: `herramientas/preparar.sh voz …` y `herramientas/preparar.sh clip …` (dentro de `video/motor/`). Clips a `public/tomas/`, voz a `public/voz/`.
6. **Subtítulos**: `python3 herramientas/transcribir.py public/voz/X.wav planes/X.json`. Solo tiempos reales. Si no hay motor disponible (huggingface bloqueado, OpenAI sin créditos), pregunta si usar ElevenLabs (gasta créditos) o sube sin subtítulos para que él use los automáticos de CapCut/TikTok. **Nunca estimes tiempos**: el usuario ya los rechazó porque se adelantaban a la voz.
7. **Ajustar** los `dur` para que cada escena caiga con su frase. Quita `"borrador"`, pon `"voz"`.
8. **Revisar** con stills (`npx remotion still Video out/x.png --frame=N --scale=0.33 --props=planes/X.json --browser-executable=/opt/pw-browsers/chromium`) y renderizar:
   `npx remotion render Video out/X.mp4 --props=planes/X.json --browser-executable=/opt/pw-browsers/chromium`
9. **Sin música**: él la pone en la app. Dile que no puedes oír el audio y qué revisar.

## Voz del guion

- Primera persona, como habla él: "chamo", "pana", "pa'", "de verdad", "ni medio", "echarle bolas", "full". Una o dos por video, no en cada frase.
- Frases cortas. Nada de tono de anuncio ni "¡increíble oportunidad!".
- Números reales siempre que se pueda (plata, días, ventas, aunque sea cero).
- Cierre: una línea corta. Sin logos, sin empresas, sin título del evento.

## Gancho (los primeros 2 segundos)

Abre con **imagen en movimiento + la frase más fuerte**, nunca con "hola, soy…". Tipos que funcionan con su historia:
- Número que duele: "Me gasté 800 dólares en anuncios…"
- Contraste: "Almacenista de 7 a 5. De noche, esto."
- Resultado honesto: "Día 10 vendiendo sin anuncios: 0 ventas."
- Proceso: "Le tomé fotos a este negocio y le hice su página esa misma noche."
La primera escena entra con `"transicion": "golpe"` (zoom + destello corto).

## Catálogo de escenas (`tipo`)

| tipo | Para qué | Campos |
|---|---|---|
| `toma` | Su clip o foto. Sin clip muestra la guía "REC · TOMA" | `src`, `foto`, `desde`, `grabar`, `zoom` (lento/golpe/no) |
| `marco` | Clip enmarcado sobre papel con 1–2 palabras gigantes detrás | `palabras`, `src`, `grabar` |
| `etiqueta` | **Firma**: título de capítulo como etiqueta de almacén con código de barras | `codigo` ("DÍA 01"), `titulo`, `sub` |
| `lugar` | Ubicación sin grabar: cuadrícula, pin, coordenadas | `ciudad`, `region`, `pais`, `coords` |
| `muro` | Muro de miniaturas (productos, videos, capturas) | `titulo`, `imagenes` o `grabar[]` |
| `contador` | Número que corre (plata, ventas, vistas) | `desde`, `hasta`, `prefijo`, `sufijo`, `etiqueta`, `alerta` |
| `texto` | Pantalla de texto que entra línea a línea | `lineas[{t, estilo: grande/serif/mono/naranja}]`, `oscuro` |
| `telefono` | Celular con captura larga que hace scroll + chip | `src`, `chip` |
| `lista` | Lista tipo inventario; tacha lo que ya pasó | `titulo`, `items` |
| `cierre` | Una línea final | `linea`, `firma` |

Transiciones (`transicion` de la escena que entra): `corte` (por defecto), `golpe`, `subir`, `cinta`.
**La `cinta` es la firma: máximo 2 por video** (para cambiar de capítulo). No repitas el mismo efecto en escenas seguidas.

## Reglas de ritmo y look

- Cortes cada 1,5–3 s. Un plano de más de 4 s necesita movimiento (zoom lento, scroll, manos).
- Alterna: toma real → gráfica → toma real. Nunca 3 gráficas seguidas: la gente tiene que verlo a él o a sus manos.
- Su cara: solo en el gancho o en el `marco`, al principio. Manos, pantallas y lugares el resto.
- Subtítulos de 1–3 palabras, abajo (nunca sobre la cara); las `claves` salen en naranja serif.
- Paleta fija: papel `#ECE9E2`, tinta `#121212`, naranja de seguridad `#FF5A1F`. Fuentes: Anton, Inter, JetBrains Mono, Instrument Serif. No metas otras.
- Grano y viñeta suaves ya van en todo el video: no añadas filtros encima.
- Nada de confeti, emojis volando, brillos ni voces de IA.

## Escenas nuevas

Si un video pide algo que no está en el catálogo, créalo en `video/motor/src/escenas/` con la misma paleta y fuentes, añádelo a `src/plan.ts` y `src/Video.tsx`, y documéntalo en esta tabla. Para dudas de API, usa las skills `remotion:*`. Para cortes o conversiones sueltas, `ffmpeg-llm:ffmpeg`.

## Referencias

- `referencias/analisis.md`: qué se tomó de cada video de referencia y qué se descartó.
- `referencias/tomas.md`: banco de tomas que puede grabar con el celular.
- `referencias/historia.md`: su historia real, para que los ganchos no inventen.
