import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

const fuentes = [
  { family: "Anton", url: "fonts/anton-latin-400-normal.woff2", weight: "400" },
  { family: "Inter", url: "fonts/inter-latin-500-normal.woff2", weight: "500" },
  { family: "Inter", url: "fonts/inter-latin-800-normal.woff2", weight: "800" },
  { family: "JetBrains Mono", url: "fonts/jetbrains-mono-latin-500-normal.woff2", weight: "500" },
  { family: "Instrument Serif", url: "fonts/instrument-serif-latin-400-italic.woff2", weight: "400", style: "italic" },
];

// loadFont ya pausa el render hasta que la fuente carga.
fuentes.forEach((f) => loadFont({ family: f.family, url: staticFile(f.url), weight: f.weight, style: f.style ?? "normal" }));
