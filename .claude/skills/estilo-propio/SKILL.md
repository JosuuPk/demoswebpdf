---
name: estilo-propio
description: Edita los videos verticales (TikTok/Reels) del usuario con su estilo de edición propio, sacado de sus 8 videos de referencia — subtítulos con 5 modos (palabra, frase, combo, pila, texto detrás de la persona), escenas animadas que reemplazan tomas (título, lugar, contador, muro de miniaturas, teléfono, marco, pantalla dividida, lista), transiciones (golpe, barras, desenfoque, subir) y guion en tono venezolano. Úsala para cualquier guion, borrador o edición de sus videos.
---

# Estilo propio

No es una copia de ningún creador: toma **técnicas** de sus 8 referencias (ver `referencias/analisis.md`) y las fija en reglas para que todos los videos se reconozcan como suyos.
Tiene que verse **trabajado a mano, no hecho con IA**: pocos efectos, bien medidos y siempre los mismos.

El motor está en `video/motor/` (Remotion). Cada video es un **plan JSON** en `video/motor/planes/`.
Ejemplo completo: `planes/video01-presentacion.json`.

## La identidad, en una línea

Letra blanca y fuerte (Inter 800) + **una palabra emocional en serif cursiva** (Instrument Serif) + **un solo color de acento** (ámbar `#FFB938`, en `src/estilo.ts`) + títulos condensados (Anton) + datos chicos en mono. Fondos: tu toma, negro o crema `#F2EDE4`.

## Flujo (siempre en este orden)

1. **Guion**: 2–3 ganchos + cuerpo en tono venezolano relajado. Los ganchos cuentan lo que pasó de verdad (`referencias/historia.md`); si falta un dato, pregunta.
2. **Plan**: parte el guion en escenas de 1,5–3 s. Cada `toma` lleva `grabar` (código del banco `referencias/tomas.md` + qué filmar en concreto) y `dice` (la frase que cae ahí). Si una frase no tiene nada que grabar, usa una escena animada.
3. **Borrador** (`"borrador": true`): renderiza sin sus clips. Es su guía de grabación.
4. **Él graba**: voz (nota de voz, micro de solapa) y clips (cámara de atrás del Infinix).
5. **Preparar** (dentro de `video/motor/`):
   - `herramientas/preparar.sh clip ENTRADA public/tomas/t01.mp4`
   - `herramientas/preparar.sh voz ENTRADA public/voz/v01.wav`
   - Para texto detrás: `python3 herramientas/recortar.py public/tomas/t01.mp4 public/tomas/t01-persona.webm`
6. **Subtítulos**: `python3 herramientas/transcribir.py public/voz/v01.wav planes/X.json`. Solo tiempos reales. Si no hay motor (huggingface bloqueado / OpenAI sin créditos), pregunta si usar ElevenLabs (gasta créditos) o sube sin subtítulos para que él use los de CapCut/TikTok. **Nunca estimes tiempos**: el usuario los rechazó porque se adelantaban a la voz.
7. **Ajustar** los `dur` para que cada escena caiga con su frase. `"borrador": false`, pon `"voz"`.
8. **Revisar** con stills y renderizar (siempre con `--props=planes/X.json --browser-executable=/opt/pw-browsers/chromium`):
   `npx remotion still Video out/x.png --frame=N --scale=0.33 …` · `npx remotion render Video out/X.mp4 …`
9. **Sin música** (él la pone en la app). Dile que no puedes oír el audio y qué debe revisar.

## Subtítulos: 5 modos (`subtitulo` por escena; por defecto el del plan)

| Modo | Viene de | Cuándo usarlo |
|---|---|---|
| `palabra` | refs. 1 y 7 | Por defecto, cuando habla a cámara o sobre tomas de apoyo. Una palabra, abajo del centro |
| `frase` | ref. 3 | Momentos tranquilos o b-roll bonito. Frase corta, limpia |
| `combo` | ref. 5 | El gancho y las frases fuertes: palabras chicas que llevan a UNA gigante en serif |
| `pila` | ref. 8 | Listas rápidas o remates: palabras apiladas, una por línea |
| `detras` | ref. 5 | La frase más importante del video: la palabra clave GIGANTE detrás de él. Necesita `persona` (recorte) y que esté de medio cuerpo |
| `no` | — | Escenas que ya tienen texto (se pone solo) |

Las `claves` del plan son las palabras que se agrandan o van en acento. 3–6 por video, no más.

## Escenas animadas (`tipo`)

| tipo | Viene de | Para qué | Campos |
|---|---|---|---|
| `toma` | — | Su clip o foto. Sin clip muestra la guía "REC · TOMA" | `src`, `foto`, `desde`, `grabar`, `zoom`, `persona`, `circulo` (ref. 2), `ubicacion` (chip 📍, ref. 6) |
| `titulo` | refs. 6 y 2 | Abrir capítulo: "DÍA 1" letra por letra + línea + fecha, sobre una toma | `titulo`, `sub`, `fecha`, `src`/`grabar` |
| `marco` | ref. 2 | La toma se encoge a un marco sobre crema y dos palabras se abren alrededor | `palabras`, `src`/`grabar` |
| `dividida` | ref. 2 | Dos tomas, arriba y abajo (antes/después) | `arriba`, `abajo` |
| `lugar` | ref. 6 | Ubicación sin grabar: pin, coordenadas, ciudad en serif | `ciudad`, `region`, `pais`, `coords` |
| `muro` | ref. 5 | Desaparece la cámara y quedan miniaturas flotando | `titulo`, `imagenes` o `grabar[]` |
| `contador` | refs. 4, 7, 8 | Número que corre; `ojo` para vistas | `desde`, `hasta`, `prefijo`, `sufijo`, `etiqueta`, `ojo` |
| `texto` | ref. 4 | Línea chica que prepara + línea fuerte que remata | `lineas[{t, estilo: pequeno/grande/serif/acento}]`, `oscuro` |
| `telefono` | refs. 4 y 6 | Celular con captura que hace scroll + chip de estado | `src`, `chip` |
| `lista` | — | Lo que probó, con ✓/✕ | `titulo`, `items[{t, ok}]` |
| `cierre` | — | Una sola línea final | `linea` |

## Transiciones (`transicion` de la escena que entra)

`corte` (por defecto, la mayoría) · `golpe` (zoom + destello; para el gancho y los remates) · `barras` (barras de cine que se abren; para abrir capítulo) · `desenfoque` (entra borroso; cambio de tema suave) · `subir` (barrido; pasar a una pantalla gráfica).
Máximo 1 `golpe` cada ~10 s y 1 `barras` por video. Nunca el mismo efecto en dos escenas seguidas.

## Reglas de ritmo y look

- Cortes cada 1,5–3 s. Un plano de más de 4 s necesita movimiento.
- Alterna toma real → animada → toma real. Nunca 3 animadas seguidas.
- Su cara: en el gancho, en `detras` o `marco`. Manos, pantallas y lugares el resto (está perdiendo el miedo a la cámara poco a poco).
- Subtítulos nunca sobre la cara.
- Solo las 4 fuentes y el acento de `src/estilo.ts`. Grano y viñeta suaves ya van en todo el video.
- Nada de confeti, emojis volando, brillos ni voces de IA. Cierre: una línea corta, sin logos ni empresas.

## Escenas nuevas

Si un video pide algo que no está, créalo en `src/escenas/` con la misma paleta y fuentes, regístralo en `src/plan.ts` y `src/Video.tsx` y añádelo a la tabla. API: skills `remotion:*`. Cortes sueltos: `ffmpeg-llm:ffmpeg`.

## Referencias

- `referencias/analisis.md`: qué se tomó de cada video de referencia y qué no.
- `referencias/tomas.md`: banco de tomas que puede grabar con el celular.
- `referencias/historia.md`: su historia real.
