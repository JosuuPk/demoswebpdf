import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { C, F, FPS } from "./estilo";
import { Escena, Plan } from "./plan";
import { Cinta } from "./partes/Cinta";
import { Entrada } from "./partes/Entrada";
import { Grano } from "./partes/Grano";
import { Medio } from "./partes/Medio";
import { Subtitulos } from "./partes/Subtitulos";
import { Cierre } from "./escenas/Cierre";
import { Contador } from "./escenas/Contador";
import { Etiqueta } from "./escenas/Etiqueta";
import { Lista } from "./escenas/Lista";
import { Lugar } from "./escenas/Lugar";
import { Marco } from "./escenas/Marco";
import { Muro } from "./escenas/Muro";
import { Telefono } from "./escenas/Telefono";
import { Texto } from "./escenas/Texto";

// Escenas gráficas ya muestran texto: ahí no van subtítulos (salvo que el plan diga lo contrario).
const GRAFICAS = ["etiqueta", "lugar", "muro", "contador", "texto", "lista", "cierre", "marco"];

export const tiempos = (escenas: Escena[]) => {
  let t = 0;
  return escenas.map((e) => {
    const inicio = t;
    t += Math.round(e.dur * FPS);
    return { inicio, frames: Math.round(e.dur * FPS) };
  });
};

const Pintar: React.FC<{ e: Escena; n: number }> = ({ e, n }) => {
  switch (e.tipo) {
    case "toma": return <Medio {...e} numero={n} />;
    case "marco": return <Marco {...e} numero={n} />;
    case "etiqueta": return <Etiqueta {...e} />;
    case "lugar": return <Lugar {...e} />;
    case "muro": return <Muro {...e} />;
    case "contador": return <Contador {...e} />;
    case "texto": return <Texto {...e} />;
    case "telefono": return <Telefono {...e} />;
    case "lista": return <Lista {...e} />;
    case "cierre": return <Cierre {...e} />;
  }
};

// Solo en modo borrador: barra arriba con el número de escena y lo que narras ahí.
const Guion: React.FC<{ n: number; total: number; tipo: string; dice?: string }> = ({ n, total, tipo, dice }) => (
  <AbsoluteFill style={{ padding: "70px 60px" }}>
    <div style={{ backgroundColor: "rgba(0,0,0,0.78)", borderRadius: 20, padding: "22px 28px", fontFamily: F.mono, color: C.blanco }}>
      <div style={{ fontSize: 26, color: C.naranja }}>BORRADOR · ESCENA {n}/{total} · {tipo.toUpperCase()}</div>
      {dice ? <div style={{ fontSize: 34, marginTop: 10, lineHeight: 1.3 }}>🎙 "{dice}"</div> : null}
    </div>
  </AbsoluteFill>
);

export const Video: React.FC<Plan> = (plan) => {
  const t = tiempos(plan.escenas);
  let numToma = 0;
  const ocultos: [number, number][] = plan.escenas
    .map((e, i) => [e, t[i]] as const)
    .filter(([e]) => (e.subtitulos ?? !GRAFICAS.includes(e.tipo)) === false)
    .map(([, ti]) => [ti.inicio / FPS, (ti.inicio + ti.frames) / FPS]);
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {plan.escenas.map((e, i) => {
        if (e.tipo === "toma" || e.tipo === "marco") numToma++;
        return (
          <Sequence key={i} from={t[i].inicio} durationInFrames={t[i].frames} premountFor={30}>
            <Entrada tipo={e.transicion}>
              <Pintar e={e} n={numToma} />
            </Entrada>
          </Sequence>
        );
      })}
      {plan.escenas.map((e, i) =>
        e.transicion === "cinta" && i > 0 ? (
          <Sequence key={`c${i}`} from={t[i].inicio - 7} durationInFrames={14}>
            <Cinta texto={plan.titulo.toUpperCase()} />
          </Sequence>
        ) : null,
      )}
      {plan.subtitulos?.length ? <Subtitulos palabras={plan.subtitulos} claves={plan.claves ?? []} ocultos={ocultos} /> : null}
      {plan.voz ? <Audio src={staticFile(plan.voz)} /> : null}
      <Grano />
      {plan.borrador
        ? plan.escenas.map((e, i) => (
            <Sequence key={`b${i}`} from={t[i].inicio} durationInFrames={t[i].frames}>
              <Guion n={i + 1} total={plan.escenas.length} tipo={e.tipo} dice={e.dice} />
            </Sequence>
          ))
        : null}
    </AbsoluteFill>
  );
};
