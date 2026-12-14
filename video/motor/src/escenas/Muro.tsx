import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F } from "../estilo";

// Muro de miniaturas (la "cámara" desaparece y solo quedan las tarjetas). Para productos, videos, capturas.
export const Muro: React.FC<{ titulo: string; imagenes?: string[]; grabar?: string[] }> = ({ titulo, imagenes = [], grabar = [] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = Math.max(imagenes.length, grabar.length, 3);
  const deriva = interpolate(frame, [0, 120], [0, -60]);
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.blanco}, ${C.papel})`, alignItems: "center" }}>
      <div style={{ fontFamily: F.impacto, fontSize: 120, color: C.tinta, marginTop: 300, textAlign: "center", padding: "0 80px", lineHeight: 1.05 }}>
        {titulo}
      </div>
      <div style={{ position: "relative", width: "100%", height: 900, marginTop: 60, transform: `translateX(${deriva}px)` }}>
        {Array.from({ length: n }).map((_, i) => {
          const s = spring({ frame: frame - i * 4, fps, config: { damping: 14 } });
          const centro = (n - 1) / 2;
          const x = 540 + (i - centro) * 300 - 190;
          const delante = i === Math.round(centro);
          return (
            <div
              key={i}
              style={{
                position: "absolute", left: x, top: delante ? 40 : 110, width: 380, height: delante ? 640 : 520, borderRadius: 26, overflow: "hidden",
                backgroundColor: C.concreto, boxShadow: "0 30px 70px rgba(0,0,0,0.25)", zIndex: delante ? 2 : 1,
                transform: `translateY(${(1 - s) * 400}px) rotate(${(i - centro) * 4}deg)`, opacity: s,
                filter: delante ? "none" : "blur(3px)",
              }}
            >
              {imagenes[i] ? (
                <Img src={staticFile(imagenes[i])} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <div style={{ padding: 30, fontFamily: F.mono, fontSize: 28, color: C.blanco }}>
                  <div style={{ color: C.naranja }}>FOTO {i + 1}</div>
                  {grabar[i] ?? ""}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
