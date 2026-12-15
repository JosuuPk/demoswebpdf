import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F } from "../estilo";

// Muro de miniaturas (ref. 5): desaparece la cámara y solo quedan las tarjetas flotando.
export const Muro: React.FC<{ titulo: string; imagenes?: string[]; grabar?: string[] }> = ({ titulo, imagenes = [], grabar = [] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = Math.max(imagenes.length, grabar.length, 3);
  const centro = (n - 1) / 2;
  const deriva = interpolate(frame, [0, 120], [30, -30]);
  const tIn = spring({ frame, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, #FFFFFF, ${C.crema})`, alignItems: "center" }}>
      <div style={{ fontFamily: F.fuerte, fontWeight: 800, fontSize: 104, letterSpacing: -3, color: C.negro, marginTop: 360, textAlign: "center", padding: "0 80px", lineHeight: 1, opacity: tIn, filter: `blur(${(1 - tIn) * 10}px)` }}>
        {titulo}
      </div>
      <div style={{ position: "relative", width: "100%", height: 820, marginTop: 70, transform: `translateX(${deriva}px)` }}>
        {Array.from({ length: n }).map((_, i) => {
          const s = spring({ frame: frame - i * 3, fps, config: { damping: 15 } });
          const d = Math.abs(i - centro);
          return (
            <div key={i} style={{
              position: "absolute", left: 540 + (i - centro) * 250 - 180, top: 60 + d * 40, width: 360, height: 600 - d * 60, borderRadius: 22, overflow: "hidden",
              backgroundColor: C.oscuro, boxShadow: "0 30px 70px rgba(0,0,0,0.22)", zIndex: 10 - Math.round(d),
              transform: `translateY(${(1 - s) * 300}px) scale(${1 - d * 0.06})`, opacity: s, filter: `blur(${d * 2.5}px)`,
            }}>
              {imagenes[i] ? <Img src={staticFile(imagenes[i])} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                : <div style={{ padding: 30, fontFamily: F.dato, fontSize: 26, color: C.blanco }}><div style={{ color: C.acento }}>FOTO {i + 1}</div>{grabar[i] ?? ""}</div>}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
