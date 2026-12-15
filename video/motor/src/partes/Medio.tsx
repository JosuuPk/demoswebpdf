import { AbsoluteFill, Img, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F, sombra } from "../estilo";
import { bloque, esClave, palabraEn, PalabraGigante } from "./Subtitulos";
import { useCtx } from "./contexto";

type P = { src?: string; foto?: boolean; desde?: number; grabar?: string; zoom?: "lento" | "golpe" | "no"; numero?: number; persona?: string };

const escalaZoom = (zoom: P["zoom"], frame: number, dur: number) =>
  zoom === "no" ? 1
  : zoom === "golpe" ? interpolate(frame, [0, 5, dur], [1.18, 1.06, 1.1], { extrapolateRight: "clamp" })
  : interpolate(frame, [0, dur], [1.0, 1.07]);

const Capa: React.FC<{ src: string; foto?: boolean; desde: number; escala: number; transparente?: boolean }> = ({ src, foto, desde, escala, transparente }) => {
  const { fps } = useVideoConfig();
  const est: React.CSSProperties = { width: "100%", height: "100%", objectFit: "cover", transform: `scale(${escala})` };
  return foto ? <Img src={staticFile(src)} style={est} /> : <OffthreadVideo src={staticFile(src)} startFrom={Math.round(desde * fps)} muted transparent={transparente} style={est} />;
};

// Tu toma (video o foto). Sin archivo, dibuja la guía de "qué grabar".
// Con `persona` (recorte hecho con herramientas/recortar.py) y subtítulo "detras", la palabra clave va DETRÁS de ti.
export const Medio: React.FC<P> = ({ src, foto, desde = 0, grabar, zoom = "lento", numero, persona }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const ctx = useCtx();
  if (!src) return <Guia texto={grabar ?? "Toma por grabar"} numero={numero} />;
  const escala = escalaZoom(zoom, frame, durationInFrames);
  const t = ctx.inicio + frame / fps;
  const idx = palabraEn(ctx.palabras, t);
  const grande = ctx.detras && idx >= 0 ? bloque(ctx.palabras, ctx.claves, idx).find((w) => esClave(w.p, ctx.claves)) : undefined;
  return (
    <AbsoluteFill style={{ backgroundColor: C.negro, overflow: "hidden" }}>
      <Capa src={src} foto={foto} desde={desde} escala={escala} />
      {grande ? (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 200 }}>
          <PalabraGigante w={grande} t={t} tam={300} />
        </AbsoluteFill>
      ) : null}
      {persona ? (
        <AbsoluteFill>
          <Capa src={persona} desde={desde} escala={escala} transparente />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// Círculo con otra toma en la esquina (ref. 2).
export const Circulo: React.FC<{ src?: string; foto?: boolean; desde?: number; grabar?: string }> = (m) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 4, fps, config: { damping: 14 } });
  return (
    <div style={{ position: "absolute", right: 70, top: 300, width: 330, height: 330, borderRadius: "50%", overflow: "hidden", border: `5px solid ${C.blanco}`, boxShadow: sombra, transform: `scale(${s})` }}>
      {m.src ? <Capa src={m.src} foto={m.foto} desde={m.desde ?? 0} escala={1} /> : <div style={{ width: "100%", height: "100%", backgroundColor: C.oscuro, color: C.blanco, fontFamily: F.dato, fontSize: 24, padding: 50, display: "flex", alignItems: "center" }}>{m.grabar ?? "círculo"}</div>}
    </div>
  );
};

// Chip de ubicación (ref. 6): 📍 PUERTO LA CRUZ
export const Ubicacion: React.FC<{ texto: string }> = ({ texto }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 6, fps, config: { damping: 15 } });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingTop: 420 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 28px", borderRadius: 50, backgroundColor: "rgba(0,0,0,0.55)", backdropFilter: "blur(8px)", color: C.blanco, fontFamily: F.titulo, fontSize: 40, letterSpacing: 2, transform: `scale(${s})` }}>
        <svg width="26" height="32" viewBox="0 0 24 30"><path d="M12 0C5.4 0 0 5.2 0 11.7 0 20.5 12 30 12 30s12-9.5 12-18.3C24 5.2 18.6 0 12 0zm0 16a4.5 4.5 0 110-9 4.5 4.5 0 010 9z" fill={C.blanco} /></svg>
        {texto.toUpperCase()}
      </div>
    </AbsoluteFill>
  );
};

const Guia: React.FC<{ texto: string; numero?: number }> = ({ texto, numero }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: C.oscuro, padding: 90, justifyContent: "center" }}>
      <div style={{ position: "absolute", inset: 60, border: `3px dashed ${C.gris}`, borderRadius: 28 }} />
      <div style={{ fontFamily: F.dato, color: C.acento, fontSize: 38, letterSpacing: 3 }}>{Math.floor(frame / 15) % 2 ? "○" : "●"} REC · TOMA {String(numero ?? 0).padStart(2, "0")}</div>
      <div style={{ fontFamily: F.fuerte, fontWeight: 800, color: C.blanco, fontSize: 62, lineHeight: 1.15, marginTop: 30 }}>{texto}</div>
      <div style={{ fontFamily: F.dato, color: C.gris, fontSize: 28, marginTop: 30 }}>(guía de grabación: aquí va tu clip)</div>
    </AbsoluteFill>
  );
};
