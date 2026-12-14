import { AbsoluteFill, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F } from "../estilo";

// Muestra tu toma (video o foto). Si todavía no existe, dibuja una guía de "qué grabar".
export const Medio: React.FC<{
  src?: string; foto?: boolean; desde?: number; grabar?: string; zoom?: "lento" | "golpe" | "no"; volumen?: number; numero?: number;
}> = ({ src, foto, desde = 0, grabar, zoom = "lento", volumen = 0, numero }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const escala =
    zoom === "no" ? 1
    : zoom === "golpe" ? interpolate(frame, [0, 5, durationInFrames], [1.18, 1.06, 1.1], { extrapolateRight: "clamp" })
    : interpolate(frame, [0, durationInFrames], [1.0, 1.08]);
  const estilo: React.CSSProperties = { width: "100%", height: "100%", objectFit: "cover", transform: `scale(${escala})` };

  if (!src) return <Guia texto={grabar ?? "Toma por grabar"} numero={numero} />;
  return (
    <AbsoluteFill style={{ backgroundColor: C.tinta, overflow: "hidden" }}>
      {foto ? (
        <Img src={staticFile(src)} style={estilo} />
      ) : (
        <OffthreadVideo src={staticFile(src)} startFrom={Math.round(desde * fps)} volume={volumen} style={estilo} />
      )}
    </AbsoluteFill>
  );
};

const Guia: React.FC<{ texto: string; numero?: number }> = ({ texto, numero }) => {
  const frame = useCurrentFrame();
  const parpadeo = Math.floor(frame / 15) % 2 === 0;
  return (
    <AbsoluteFill style={{ backgroundColor: C.concreto, padding: 90, justifyContent: "center" }}>
      <div style={{ position: "absolute", inset: 60, border: `3px dashed ${C.gris}`, borderRadius: 28 }} />
      <div style={{ fontFamily: F.mono, color: C.naranja, fontSize: 40, letterSpacing: 4 }}>
        {parpadeo ? "●" : "○"} REC · TOMA {String(numero ?? 0).padStart(2, "0")}
      </div>
      <div style={{ fontFamily: F.texto, fontWeight: 800, color: C.blanco, fontSize: 64, lineHeight: 1.15, marginTop: 30 }}>
        {texto}
      </div>
      <div style={{ fontFamily: F.mono, color: C.gris, fontSize: 30, marginTop: 30 }}>(guía de grabación: aquí va tu clip)</div>
    </AbsoluteFill>
  );
};
