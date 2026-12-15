import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../estilo";
import { Medio } from "../partes/Medio";

type M = { src?: string; foto?: boolean; desde?: number; grabar?: string };
// Pantalla dividida (ref. 2): antes/después, tú y la pantalla, etc.
export const Dividida: React.FC<{ arriba: M; abajo: M; numero?: number }> = ({ arriba, abajo, numero }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 12 });
  return (
    <AbsoluteFill style={{ backgroundColor: C.negro }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 954, overflow: "hidden", transform: `translateX(${(1 - s) * -100}%)` }}><Medio {...arriba} numero={numero} /></div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 954, overflow: "hidden", transform: `translateX(${(1 - s) * 100}%)` }}><Medio {...abajo} numero={(numero ?? 0) + 1} /></div>
    </AbsoluteFill>
  );
};
