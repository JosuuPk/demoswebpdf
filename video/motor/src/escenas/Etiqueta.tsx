import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F } from "../estilo";

// Etiqueta de almacén: así se titulan los capítulos ("DÍA 01", "INTENTO #3"...).
export const Etiqueta: React.FC<{ codigo: string; titulo: string; sub?: string }> = ({ codigo, titulo, sub }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sale = spring({ frame, fps, config: { damping: 18, stiffness: 120 } });
  const barras = Array.from({ length: 34 }, (_, i) => ((i * 7919) % 5) + 1);
  const tipeo = Math.floor(interpolate(frame, [8, 8 + titulo.length * 1.2], [0, titulo.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return (
    <AbsoluteFill style={{ backgroundColor: C.papel, justifyContent: "center", alignItems: "center" }}>
      <div
        style={{
          width: 820, backgroundColor: C.blanco, borderRadius: 18, padding: 56, boxShadow: "0 30px 80px rgba(0,0,0,0.18)",
          transform: `translateY(${(1 - sale) * 700}px) rotate(${(1 - sale) * -8 - 2}deg)`, border: `2px solid ${C.tinta}`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: F.mono, fontSize: 28, color: C.gris }}>
          <span>ALMACÉN · REF</span><span>▲ FRÁGIL</span>
        </div>
        <div style={{ fontFamily: F.impacto, fontSize: 230, lineHeight: 1, color: C.tinta, marginTop: 20 }}>{codigo}</div>
        <div style={{ height: 6, backgroundColor: C.naranja, margin: "26px 0" }} />
        <div style={{ fontFamily: F.texto, fontWeight: 800, fontSize: 58, color: C.tinta, minHeight: 70 }}>
          {titulo.slice(0, tipeo)}
          <span style={{ opacity: Math.floor(frame / 8) % 2 ? 0 : 1, color: C.naranja }}>▍</span>
        </div>
        {sub ? <div style={{ fontFamily: F.mono, fontSize: 30, color: C.gris, marginTop: 14 }}>{sub}</div> : null}
        <div style={{ display: "flex", gap: 5, height: 90, marginTop: 36, alignItems: "stretch" }}>
          {barras.map((b, i) => <div key={i} style={{ width: b * 3, backgroundColor: C.tinta }} />)}
        </div>
      </div>
    </AbsoluteFill>
  );
};
