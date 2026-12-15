import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F } from "../estilo";

// Celular con captura que hace scroll + chip de estado (refs. 4 y 6).
export const Telefono: React.FC<{ src?: string; grabar?: string; chip?: string }> = ({ src, grabar, chip }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const entra = spring({ frame, fps, config: { damping: 16 } });
  const scroll = interpolate(frame, [10, durationInFrames], [0, -35], { extrapolateLeft: "clamp" });
  const chipIn = spring({ frame: frame - 8, fps, config: { damping: 12 } });
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, #FFFFFF, ${C.crema})`, alignItems: "center", justifyContent: "center" }}>
      {chip ? (
        <div style={{ position: "absolute", top: 240, padding: "16px 34px", borderRadius: 60, backgroundColor: C.negro, color: C.blanco, fontFamily: F.titulo, fontSize: 40, letterSpacing: 2, transform: `scale(${chipIn})` }}>
          <span style={{ color: C.acento }}>● </span>{chip}
        </div>
      ) : null}
      <div style={{ width: 600, height: 1230, borderRadius: 80, backgroundColor: C.negro, padding: 20, boxShadow: "0 50px 110px rgba(0,0,0,0.3)", transform: `translateY(${(1 - entra) * 900}px) rotate(${(1 - entra) * 8}deg)`, marginTop: 140 }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 62, overflow: "hidden", backgroundColor: C.oscuro }}>
          {src ? <Img src={staticFile(src)} style={{ width: "100%", transform: `translateY(${scroll}%)` }} />
            : <div style={{ padding: 50, fontFamily: F.dato, fontSize: 30, color: C.blanco }}><div style={{ color: C.acento }}>CAPTURA</div>{grabar ?? "captura de pantalla larga"}</div>}
        </div>
      </div>
    </AbsoluteFill>
  );
};
