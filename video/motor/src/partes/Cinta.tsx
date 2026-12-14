import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, F } from "../estilo";

// Transición firma: una cinta naranja de almacén cruza la pantalla tapando el corte.
export const Cinta: React.FC<{ texto: string }> = ({ texto }) => {
  const frame = useCurrentFrame(); // dura 14 frames, centrada en el corte
  const x = interpolate(frame, [0, 14], [-140, 140]);
  const fila = `${texto} ▪ `.repeat(12);
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute", left: "-50%", width: "200%", top: "30%", height: "40%",
          transform: `translateX(${x}%) rotate(-12deg)`, backgroundColor: C.naranja,
          display: "flex", flexDirection: "column", justifyContent: "space-around", overflow: "hidden",
          boxShadow: "0 0 60px rgba(0,0,0,0.4)",
        }}
      >
        {[0, 1, 2, 3].map((k) => (
          <div key={k} style={{ fontFamily: F.mono, fontSize: 54, color: C.tinta, whiteSpace: "nowrap", marginLeft: k * -120 }}>
            {fila}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
