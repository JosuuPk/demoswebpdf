# Prompt para el otro chat: video "El Tigre · Día 1"

Copia todo lo que está debajo de la línea y pégalo en el chat de Claude que corre en tu computadora (Claude Code o Claude en la app de escritorio, con acceso a tus carpetas).

---

Hola. Necesito que me ayudes a terminar un video vertical para TikTok e Instagram. Te paso todo el contexto para que no tengas que preguntarme lo básico.

## Quién soy y qué estoy haciendo

- Soy de Puerto La Cruz, Anzoátegui, Venezuela. Trabajo de 7 a 5 como almacenista en una empresa de alquiler de vehículos.
- Estoy empezando a hacer contenido corto (1 a 3 videos al día) documentando cómo intento salir del 7 a 5 **sin dejar el trabajo todavía**.
- Este es mi **primer video en TikTok** y el segundo en Instagram. Es un viaje de trabajo de Puerto La Cruz a El Tigre. No grabé el trabajo en sí, solo la carretera, el pueblo y un par de fotos.
- No sé editar. Quiero aprender, así que explícame lo que haces en palabras simples.

## Dónde están los videos

- En mi computadora, en **Descargas**, en una carpeta (o un .zip) llamada **"Videos del Tigre"**. Si es un .zip, descomprímelo en una carpeta nueva.
- Son unos 21 videos y 3 fotos (una selfie mía en el almacén señalando los repuestos, el espejo del carro con cielo azul y una foto de la laptop que salió de lado).
- Revísalos todos. Saca algunos cuadros de cada uno (por ejemplo, una hoja de miniaturas con ffmpeg) y dime cuáles tienen las mejores tomas: carretera, pueblo, mercado, motos, nubes, el espejo y entradas a El Tigre. Descarta los que estén borrosos o temblando mucho.

## La canción

- **"angelical" de Alleh.** Yo la pongo desde la biblioteca de TikTok/Instagram, **no la pegues dentro del video final**. Si quieres hacer una copia de prueba con la canción para revisar el ritmo, hazla aparte y márcala como PRUEBA.
- Usamos el tramo que empieza en el **0:18** de la canción. El golpe fuerte entra en el **0:28** (o sea, en el segundo ~10 del video).
- Golpes (beats) de la canción entre 18 s y 50 s, en segundos de la canción (resta 18,2 para tener el tiempo del video):
  18.2 18.67 19.11 19.6 19.99 20.43 20.87 21.34 21.78 22.22 22.66 23.1 23.5 23.89 24.33 24.78 25.24 25.68 26.17 26.59 27.05 27.49 27.93 28.44 28.84 29.26 29.61 30.05 30.46 30.86 31.23 31.6 32.0 32.44 32.86 33.32 33.79 34.23 34.67 35.11 35.55 35.99 36.41 36.8 37.24 37.66 38.13 38.59 39.01 39.43 39.85 40.26 40.7 41.15 41.59 42.05 42.47 42.86 43.24 43.65 44.0 44.44 44.86 45.26 45.65 46.09 46.53 46.97 47.44 47.9 48.34 48.79 49.2 49.67

## Formato del video

Vlog sin voz, solo con textos en pantalla. Entre 20 y 30 segundos.

| Tiempo del video | Qué se ve | Texto |
|---|---|---|
| 0 – 2,7 s | Carretera desde el parabrisas | Título grande **"DÍA 1"**, debajo pequeño "intentando salir del 7 a 5" y la fecha "16·12·26" |
| 2,7 – 5,3 s | Ventana lateral, espejo y campo seco | "sin dejar el trabajo… **todavía**" |
| 5,3 – 7,5 s | Foto mía en el almacén | "de 7 a 5, esto." |
| 7,5 – 10,2 s | Foto del espejo del carro | Etiqueta pequeña con pin: "Puerto La Cruz → El Tigre" |
| 10,2 – ~17 s | **Cortes rápidos, uno por cada 2 golpes (~0,8 s)**: pueblo, mercado, motos, camiones, casas de colores, carretera | Sin texto. El primer corte entra con un golpe (zoom rápido) |
| ~17 – 20 s | Una toma de carretera tranquila | "sígueme si quieres ver si **lo logro**" |
| últimos ~2 s | Fondo negro | "Día 1 de muchos." en letra serif cursiva |

Con los videos nuevos puedes alargar la parte de cortes rápidos (hasta el 0:46 de la canción) y usar mejores tomas. No repitas la misma toma dos veces seguidas.

## Mi estilo (respétalo)

- **Textos:** pocos y cortos, nunca encima de una cara. Letra Inter en negrita blanca, con **una sola palabra destacada** en serif cursiva (Instrument Serif) o en ámbar (#FFB938). Títulos en Anton. Datos pequeños (fecha, lugar) en letra mono.
- **Fondos:** el propio video, o negro (#0E0E0E) o crema (#F2EDE4) cuando no hay toma.
- **Transiciones:** casi todo corte seco en el golpe. Como máximo un "golpe" (zoom rápido) cada ~10 s y una sola transición de barras por video. No repitas efectos.
- **Grano suave y viñeta** para que no se vea plástico ni hecho con IA.
- **Cierre:** solo una línea corta, sin "sígueme" repetido ni logos.
- **Nada de música metida en el archivo final.** La pongo yo en la app.
- **Nada de subtítulos con tiempos inventados.** Si algún día hay voz, se transcribe de verdad o uso los subtítulos automáticos de CapCut/TikTok.

## Cómo hacerlo

**Si puedes ejecutar comandos (Claude Code):** en mi repositorio de GitHub `josuupk/demoswebpdf`, rama `claude/wizardly-lamport-2rhumu`, ya está todo armado:
- `video/motor/`: proyecto de Remotion con mi estilo. El plan de este video está en `video/motor/planes/video-eltigre.json`.
- `.claude/skills/estilo-propio/`: la skill con las reglas del estilo.
- `video/motor/herramientas/preparar.sh clip`: deja cada video en 1080x1920 a 30 fps, sin audio y con la rotación corregida.
- Pon los clips preparados en `video/motor/public/tomas/eltigre/`. Esa carpeta no se sube a Git porque son tomas personales.
- Para renderizar: `npx remotion render Video out/eltigre.mp4 --props=planes/video-eltigre.json`. El plan tiene que llevar `"borrador": false`.
- Antes del render completo, saca algunos cuadros con `npx remotion still` y revisa que ningún texto tape caras.

**Si no puedes ejecutar comandos:** dame una guía paso a paso para hacerlo yo en **CapCut**: qué clip va en cada segundo, dónde cortar según los golpes, qué texto poner, con qué fuente, tamaño y animación de entrada, y cómo exportar en 1080x1920 a 30 fps.

## Lo que necesito al final

1. Un video final **sin música**, vertical 1080x1920, listo para subir.
2. Una copia de PRUEBA con la canción desde el 0:18, solo para revisar el ritmo.
3. Una lista de qué tomas usaste y por qué, para ir aprendiendo.
4. Un texto corto para la publicación, por ejemplo: "Día 1 documentando esto. Viaje de trabajo a El Tigre 🛣️".

## Lo que viene después (no lo hagas ahora, es para que sepas)

Próximos videos: la hackatón de Dropi (tengo clips de la demo en vivo), cómo fallé ~3 veces con dropshipping (una funcionó), por qué me pasé a contenido orgánico (los anuncios se comieron la plata, unos $700–800), y un adelanto de **Biometry**, la plataforma de gestión de flotas con GPS que estoy haciendo, ahora en beta. Tengo un amigo con cámara y otro que quiere grabar de noche. Quiero ir paso a paso sin dejar el trabajo.

Empieza revisando la carpeta "Videos del Tigre" y dime qué encontraste.
