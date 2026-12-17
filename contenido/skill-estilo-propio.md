# Skill: Estilo propio de edición (para pegar en cualquier chat de Claude)

> **Cómo usar este archivo:** pégalo (o adjúntalo) al inicio de un chat nuevo de Claude y luego pide, por ejemplo:
> - "Con esta skill, escríbeme el guion y el plan de tomas del Video 3."
> - "Aquí está la transcripción de mi voz; arma el plan de edición."
> - "Dime paso a paso cómo editar este video en CapCut con mi estilo."
>
> El chat no tiene el motor de video, así que ahí Claude te da **guiones, planes de tomas e instrucciones de edición**. Para que el video se arme solo (render automático, texto detrás de ti, etc.), usa Claude Code en el repositorio `demoswebpdf`, donde está el motor (`video/motor/`).

---

## Si editas tú en CapCut (sin el motor)

Cómo hacer cada elemento del estilo a mano:

| Elemento | En CapCut |
|---|---|
| Subtítulo `palabra` | Subtítulos automáticos → estilo: 1 palabra por línea, Inter/"Bold" blanco, sombra suave, a ~1/3 desde abajo (nunca sobre la cara) |
| Palabra clave | Divide el subtítulo en esa palabra → fuente serif cursiva (Instrument Serif o parecida), más grande, color ámbar `#FFB938` |
| `combo` | Texto chico (blanco al 85 %) con las palabras previas + texto aparte GIGANTE en serif cursiva con la palabra clave; animación de entrada "desenfoque" |
| `pila` | Un texto por palabra, uno debajo del otro, Inter Black muy grande y pegados; la clave en ámbar |
| `detras` | Duplica el clip en una pista arriba → "Eliminar fondo" (recorte automático) en la copia → pon el texto gigante ENTRE las dos pistas |
| `titulo` "DÍA 1" | Texto condensado (Anton/"Bebas") grande al centro, animación "máquina de escribir" o "desenfoque", línea chica debajo y fecha en ámbar |
| `marco` | Clip escalado al ~80 % sobre fondo crema `#F2EDE4`, keyframe de 100 % → 80 % en 0,5 s, dos palabras a los lados |
| `muro` | 3–5 fotos sobre fondo crema, la del centro más grande y nítida, las de los lados más chicas con desenfoque, entrada desde abajo escalonada |
| `contador` | Fondo negro, número grande Inter Black; usa el efecto de texto "contador/número" o cambia el número con varios cortes rápidos |
| `telefono` | Plantilla de mockup de celular + captura larga con keyframe de desplazamiento hacia arriba |
| Transición `golpe` | Zoom in (125 % → 100 % en 6 cuadros) + flash blanco corto |
| Transición `barras` | Dos rectángulos negros (arriba y abajo) que se abren con keyframes |
| Transición `desenfoque` | Transición "Desenfoque" o keyframe de desenfoque 100 → 0 en ~0,3 s |
| Grano | Efecto "Grano de película" muy suave (5–10 %) + viñeta leve en todo el video |

---

## Estilo propio

No es una copia de ningún creador: toma **técnicas** de sus 8 referencias (ver "Análisis" más abajo) y las fija en reglas para que todos los videos se reconozcan como suyos.
Tiene que verse **trabajado a mano, no hecho con IA**: pocos efectos, bien medidos y siempre los mismos.

El motor está en `video/motor/` (Remotion). Cada video es un **plan JSON** en `video/motor/planes/`.
Ejemplo completo: `planes/video01-presentacion.json`.

## La identidad, en una línea

Letra blanca y fuerte (Inter 800) + **una palabra emocional en serif cursiva** (Instrument Serif) + **un solo color de acento** (ámbar `#FFB938`, en `src/estilo.ts`) + títulos condensados (Anton) + datos chicos en mono. Fondos: tu toma, negro o crema `#F2EDE4`.

## Flujo (siempre en este orden)

1. **Guion**: 2–3 ganchos + cuerpo en tono venezolano relajado. Los ganchos cuentan lo que pasó de verdad ("Su historia real", más abajo); si falta un dato, pregunta.
2. **Plan**: parte el guion en escenas de 1,5–3 s. Cada `toma` lleva `grabar` (código del "Banco de tomas" (más abajo) + qué filmar en concreto) y `dice` (la frase que cae ahí). Si una frase no tiene nada que grabar, usa una escena animada.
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


---

## Análisis de los 8 videos de referencia (dic 2026)

| # | Qué hace | Qué tomamos | Qué NO |
|---|---|---|---|
| 1 | A cámara; corta a una toma de apoyo en cada idea. Subtítulo de 1 palabra, blanco | Modo `palabra`; cortar a b-roll en cada sustantivo importante | Subtítulo encima de la cara |
| 2 | Tipografías mezcladas (serif + sans de colores), toma enmarcada sobre crema, pantalla dividida, círculo con su cara, títulos "JORDAN AD" + fecha | `marco`, `dividida`, `circulo`, `titulo` con fecha, mezcla sans + serif | Tres colores de texto distintos |
| 3 | Texto pequeño y limpio, centrado; cortes al ritmo de la voz | Modo `frase`, transición `desenfoque` | — |
| 4 | Pura animación: contador, texto línea a línea (chica + fuerte), teléfono | `contador`, `texto`, `telefono` | El blanco total de agencia |
| 5 | Barras de cine, palabras chicas + UNA gigante, texto detrás de la persona, muro de miniaturas | Modos `combo` y `detras`, `muro`, transiciones `barras` y `golpe` | Mensaje de "vida soñada" / lujo |
| 6 | Serie "DÍA 2", chip de ubicación, chips de estado, teléfono con su web, cierre corto | `titulo` "DÍA N", `ubicacion`, chip del `telefono`, fotos del negocio antes de la web | Su firma "WR", su fondo de concreto |
| 7 | A cámara + capturas a pantalla completa + fila de miniaturas con vistas | Mostrar números reales | — |
| 8 | Manos haciendo cosas, palabras apiladas blanco/amarillo, contador de vistas con ojo | Modo `pila`, `contador` con `ojo`, manos en vez de cara | Amarillo saturado |

## Lo que lo hace PROPIO

La combinación fija: Inter 800 blanco + UNA palabra en Instrument Serif cursiva + UN solo acento ámbar + títulos Anton + datos mono.
Ningún referente usa esa mezcla: cada uno tiene su pieza, y aquí se juntan con reglas (cuándo va cada modo, cuántos efectos por video).

---

## Su historia real (no inventar fuera de esto; si falta un dato, preguntar)

- Almacenista de 7 a 5 en una empresa que alquila vehículos y les hace su propio mantenimiento. Entrega repuestos al mecánico, los documenta y los carga al sistema.
- Puerto La Cruz, estado Anzoátegui, Venezuela.
- Dropshipping, aprox. un año, ~700–800 USD en total. Productos: cepillo, cinturón térmico, cepillo secador 2 en 1 para mascotas, imán de neodimio, linterna-ventilador.
  - Primero EE.UU.: mercado saturado.
  - Luego Venezuela: la gente no confiaba en la página web, prefiere cerrar por WhatsApp.
  - Luego Colombia (contraentrega): menos de 5 pedidos, después se cayeron; recuperó como la mitad.
  - El producto que vendió lo encontró con Dropkiller (prueba gratis).
  - Ahora: dropshipping SIN anuncios, solo contenido orgánico en TikTok e Instagram.
- Páginas web: las ofreció por llamada y mensaje, no vendió ninguna. Nunca fue en persona. Plan: salir en enero.
- Software de gestión de flotas + GPS en una sola plataforma, construido con un desarrollador.
- Usa IA para todo (Claude, Shopify, Dropi). No sabe editar ni diseñar.
- Hobbies: guitarra (tiene una), Marvel/Avengers. Va a ver Doomsday el 18 de diciembre.
- Equipo: Infinix Hot (cámara regular), micros de solapa baratos, computadora. Tiempo: 2–3 h al día repartidas.

---

## Banco de tomas (todo con el celular)

Reglas para todas: cámara de atrás, 1080p a 30 fps, lente limpio, 3 segundos de más antes y después de la acción, el teléfono quieto (apoyado o en las dos manos). Graba **cada toma 2 veces**.

### 🏭 Almacén (solo con permiso; sin caras de compañeros, placas, clientes ni la pantalla del sistema)
| Código | Toma | Cómo |
|---|---|---|
| A1 | Manos entregando un repuesto | Cámara a la altura del mostrador, de lado |
| A2 | Repuesto en primer plano (filtro, bujía, pastillas de freno) | Celular a 20 cm, girando la pieza despacio |
| A3 | Pasillo de estantes | Caminando despacio, celular a la altura del pecho |
| A4 | Tecleando | Solo manos y teclado, sin pantalla |
| A5 | Reloj marcando las 5 / apagar la luz / cerrar candado | Plano fijo, la acción entra a cuadro |
| A6 | Caja abriéndose / cinta de embalar | Desde arriba (cenital) |
| A7 | Fila de vehículos de lejos (si se permite) | Fijo, que no se lean placas |

### 🏠 Casa, de noche
| Código | Toma | Cómo |
|---|---|---|
| C1 | Entras al cuarto y prendes la compu | Celular atrás de ti, sobre el hombro |
| C2 | Cara iluminada solo por la pantalla | De lado, en la oscuridad (no necesitas mostrarte de frente) |
| C3 | Libreta escribiendo números / ideas | Desde arriba |
| C4 | Celular en la mano revisando ventas / mensajes | Sobre el hombro |
| C5 | Café o agua en la mesa al lado de la compu | Detalle, enfoque en la taza |
| C6 | Guitarra: manos en los trastes | De lado, cerca |
| C7 | Tú a cámara diciendo UNA frase | Lámpara de frente, cámara a la altura de los ojos |

### 💻 Pantalla (grabador de pantalla de la compu o del celular, no grabes el monitor con la cámara)
| Código | Toma | Cómo |
|---|---|---|
| P1 | Escribiéndole a la IA la petición | Grabación de pantalla, zoom en el texto al editar |
| P2 | La página web apareciendo / recorrido | Scroll lento |
| P3 | Dropkiller / Dropi filtrando productos | Scroll lento, mouse visible |
| P4 | Estadísticas de TikTok/Instagram | Captura fija (para `contador` o `telefono`) |
| P5 | Gastos de anuncios | Captura (tapa datos personales) |

### 🌆 Calle, Puerto La Cruz (de día o en la tarde)
| Código | Toma | Cómo |
|---|---|---|
| L1 | Paseo Colón / la playa / el atardecer | Fijo, 5 segundos, horizonte derecho |
| L2 | Fachada de un negocio local | De frente y luego un detalle (letrero, vitrina) |
| L3 | Caminando hacia un negocio | Sobre el hombro |
| L4 | El letrero hecho a mano / el menú de un negocio | Detalle |
| L5 | Por puesto / autobús / la calle desde la ventana | Fijo desde la ventana |

### 📦 Objetos
| Código | Toma | Cómo |
|---|---|---|
| O1 | El producto de dropshipping en la mano | Fondo liso, luz de ventana |
| O2 | Billetes / cartera vacía | Desde arriba |
| O3 | Tu entrada de cine / tu franela de Marvel | Detalle |

### Fotos (para `muro`, `telefono`, `marco`)
Capturas largas del celular (perfil, chats sin nombres, web), fotos de los productos y fotos de negocios.
