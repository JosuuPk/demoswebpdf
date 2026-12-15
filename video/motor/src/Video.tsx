import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { C, F, FPS } from "./estilo";
import { Escena, ModoSub, Plan } from "./plan";
import { Ctx } from "./partes/contexto";
import { Entrada } from "./partes/Entrada";
import { Grano } from "./partes/Grano";
import { Circulo, Medio, Ubicacion } from "./partes/Medio";
import { Subtitulos } from "./partes/Subtitulos";
import { Cierre } from "./escenas/Cierre";
import { Contador } from "./escenas/Contador";
import { Dividida } from "./escenas/Dividida";
import { Lista } from "./escenas/Lista";
import { Lugar } from "./escenas/Lugar";
import { Marco } from "./escenas/Marco";
import { Muro } from "./escenas/Muro";
import { Telefono } from "./escenas/Telefono";
import { Texto } from "./escenas/Texto";
import { Titulo } from "./escenas/Titulo";

// Escenas que ya traen su propio texto: ahí no van subtítulos salvo que el plan lo pida.
const CON_TEXTO = ["titulo", "lugar", "muro", "contador", "texto", "lista", "cierre", "marco"];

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
    case "toma":
      return (
        <AbsoluteFill>
          <Medio {...e} numero={n} />
          {e.circulo ? <Circulo {...e.circulo} /> : null}
          {e.ubicacion ? <Ubicacion texto={e.ubicacion} /> : null}
        </AbsoluteFill>
      );
    case "marco": return <Marco {...e} numero={n} />;
    case "dividida": return <Dividida {...e} numero={n} />;
    case "titulo": return <Titulo {...e} numero={n} />;
    case "lugar": return <Lugar {...e} />;
    case "muro": return <Muro {...e} />;
    case "contador": return <Contador {...e} />;
    case "texto": return <Texto {...e} />;
    case "telefono": return <Telefono {...e} />;
    case "lista": return <Lista {...e} />;
    case "cierre": return <Cierre {...e} />;
  }
};

const modoDe = (e: Escena, plan: Plan): ModoSub => e.subtitulo ?? (CON_TEXTO.includes(e.tipo) ? "no" : plan.subtitulo ?? "palabra");

// Solo en borrador: barra arriba con el número de escena y lo que narras ahí.
const Guion: React.FC<{ n: number; total: number; tipo: string; modo: ModoSub; dice?: string }> = ({ n, total, tipo, modo, dice }) => (
  <AbsoluteFill style={{ padding: "70px 60px" }}>
    <div style={{ backgroundColor: "rgba(0,0,0,0.78)", borderRadius: 20, padding: "22px 28px", fontFamily: F.dato, color: C.blanco }}>
      <div style={{ fontSize: 24, color: C.acento }}>BORRADOR · {n}/{total} · {tipo.toUpperCase()} · subtítulo: {modo}</div>
      {dice ? <div style={{ fontSize: 32, marginTop: 10, lineHeight: 1.3 }}>🎙 "{dice}"</div> : null}
    </div>
  </AbsoluteFill>
);

export const Video: React.FC<Plan> = (plan) => {
  const t = tiempos(plan.escenas);
  const palabras = plan.subtitulos ?? [];
  const claves = plan.claves ?? [];
  const modoEn = (seg: number): ModoSub => {
    const f = seg * FPS;
    const i = t.findIndex((x) => f >= x.inicio && f < x.inicio + x.frames);
    return i < 0 ? "no" : modoDe(plan.escenas[i], plan);
  };
  let n = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: C.negro }}>
      {plan.escenas.map((e, i) => {
        n += e.tipo === "dividida" ? 2 : ["toma", "marco", "titulo"].includes(e.tipo) ? 1 : 0;
        return (
          <Sequence key={i} from={t[i].inicio} durationInFrames={t[i].frames} premountFor={30}>
            <Ctx.Provider value={{ palabras, claves, inicio: t[i].inicio / FPS, detras: modoDe(e, plan) === "detras" }}>
              <Entrada tipo={e.transicion}>
                <Pintar e={e} n={n} />
              </Entrada>
            </Ctx.Provider>
          </Sequence>
        );
      })}
      {palabras.length ? <Subtitulos palabras={palabras} claves={claves} modoEn={modoEn} /> : null}
      {plan.voz ? <Audio src={staticFile(plan.voz)} /> : null}
      <Grano />
      {plan.borrador
        ? plan.escenas.map((e, i) => (
            <Sequence key={`b${i}`} from={t[i].inicio} durationInFrames={t[i].frames}>
              <Guion n={i + 1} total={plan.escenas.length} tipo={e.tipo} modo={modoDe(e, plan)} dice={e.dice} />
            </Sequence>
          ))
        : null}
    </AbsoluteFill>
  );
};
