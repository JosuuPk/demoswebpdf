import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F } from "../estilo";

// Celular flotando sobre concreto con una captura que hace scroll (tiendas, páginas, chats).
export const Telefono: React.FC<{ src?: string; grabar?: string; chip?: string }> = ({ src, grabar, chip }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const entra = spring({ frame, fps, config: { damping: 16 } });
  const scroll = interpolate(frame, [10, durationInFrames], [0, -35], { extrapolateLeft: "clamp" });
  const chipIn = spring({ frame: frame - 8, fps, config: { damping: 12 } });
  return (
    <AbsoluteFill style={{ backgroundColor: "#BDBAB3", alignItems: "center", justifyContent: "center" }}>
      {chip ? (
        <div style={{ position: "absolute", top: 230, padding: "16px 34px", borderRadius: 60, backgroundColor: C.tinta, color: C.blanco, fontFamily: F.mono, fontSize: 36, transform: `scale(${chipIn})` }}>
          <span style={{ color: C.naranja }}>● </span>{chip}
        </div>
      ) : null}
      <div style={{ width: 620, height: 1260, borderRadius: 80, backgroundColor: C.tinta, padding: 22, boxShadow: "0 50px 120px rgba(0,0,0,0.35)", transform: `translateY(${(1 - entra) * 900}px) rotate(${(1 - entra) * 10}deg)`, marginTop: 120 }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 60, overflow: "hidden", backgroundColor: C.concreto }}>
          {src ? (
            <Img src={staticFile(src)} style={{ width: "100%", transform: `translateY(${scroll}%)` }} />
          ) : (
            <div style={{ padding: 50, fontFamily: F.mono, fontSize: 32, color: C.blanco }}>
              <div style={{ color: C.naranja }}>CAPTURA</div>{grabar ?? "captura de pantalla larga"}
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
