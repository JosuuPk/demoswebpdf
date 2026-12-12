import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import { END_CARD_AT, f, TOTAL_SECONDS } from "./timeline";

const { fontFamily } = loadFont("normal", {
  weights: ["600", "800", "900"],
  subsets: ["latin", "latin-ext"],
});

export const FONT = fontFamily;
export const RED = "#E8202A";
export const GOLD = "#FFC531";
export const GREEN = "#13A35B";

export const outline = (px: number, color = "#000"): React.CSSProperties => ({
  WebkitTextStroke: `${px}px ${color}`,
  paintOrder: "stroke fill",
  textShadow: "0 8px 24px rgba(0,0,0,0.55)",
});

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Pop-in / pop-out helper for overlays living inside a <Sequence>
const usePop = (durationInFrames: number, delay = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inP = spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 180 } });
  const out = interpolate(frame, [durationInFrames - 6, durationInFrames], [1, 0], clamp);
  return { scale: inP * (0.85 + 0.15 * out), opacity: Math.min(inP * 1.5, 1) * out };
};

/* ---------------------------------------------------------- Hook title */
const HookInner: React.FC<{ d: number }> = ({ d }) => {
  const frame = useCurrentFrame();
  const a = usePop(d);
  const b = usePop(d, 10);
  const wiggle = Math.sin(frame / 3) * 1.5;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 210, fontFamily: FONT }}>
      <div
        style={{
          scale: String(a.scale),
          opacity: a.opacity,
          background: RED,
          color: "white",
          fontWeight: 900,
          fontSize: 58,
          padding: "14px 34px",
          borderRadius: 18,
          letterSpacing: 2,
          rotate: "-2deg",
          boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
        }}
      >
        ALMUERZO NAVIDEÑO 🎄
      </div>
      <div
        style={{
          marginTop: 26,
          scale: String(b.scale),
          opacity: b.opacity,
          rotate: `${wiggle}deg`,
          color: "white",
          fontWeight: 900,
          fontSize: 104,
          lineHeight: 1.0,
          textAlign: "center",
          padding: "0 70px",
          ...outline(14),
        }}
      >
        ¿QUIÉN SE LLEVÓ
        <br />
        <span style={{ color: GOLD }}>LA MOTO?</span> 👀
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------- Chips (stacked labels) */
type Chip = { text: string; at: number; color?: string };
const ChipStack: React.FC<{ chips: Chip[]; start: number; end: number; header?: string; top?: number }> = ({
  chips,
  start,
  end,
  header,
  top = 230,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = f(end - start);
  const out = interpolate(frame, [d - 7, d], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: top, fontFamily: FONT, opacity: out, gap: 18 }}>
      {header ? (
        <div
          style={{
            color: "white",
            fontWeight: 900,
            fontSize: 70,
            textAlign: "center",
            whiteSpace: "pre-line",
            lineHeight: 1.05,
            scale: String(spring({ frame, fps, config: { damping: 12 } })),
            ...outline(11),
          }}
        >
          {header}
        </div>
      ) : null}
      {chips.map((c, i) => {
        const local = frame - f(c.at - start);
        const p = spring({ frame: local, fps, config: { damping: 11, stiffness: 200 } });
        return (
          <div
            key={i}
            style={{
              opacity: local < 0 ? 0 : 1,
              scale: String(p),
              translate: `${interpolate(p, [0, 1], [i % 2 ? 80 : -80, 0])}px 0px`,
              background: c.color ?? "white",
              color: c.color ? "white" : "#111",
              fontWeight: 900,
              fontSize: 56,
              padding: "12px 34px",
              borderRadius: 999,
              boxShadow: "0 10px 26px rgba(0,0,0,0.45)",
              border: "5px solid #111",
              rotate: `${i % 2 ? 2 : -2}deg`,
            }}
          >
            {c.text}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------- Bingo grid icon */
const BingoGrid: React.FC<{ pattern: "x" | "full"; size: number }> = ({ pattern, size }) => {
  const frame = useCurrentFrame();
  const cells = Array.from({ length: 25 }, (_, i) => {
    const r = Math.floor(i / 5);
    const c = i % 5;
    const on = pattern === "full" ? true : r === c || r + c === 4;
    // fill order: diagonal distance for X, reading order for full
    const order = pattern === "full" ? i : Math.min(r, 4 - r) * 2 + (r === c ? 0 : 1);
    return { on, order };
  });
  const cell = size / 5;
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(5, ${cell}px)`,
        gap: 6,
        background: "white",
        padding: 10,
        borderRadius: 18,
        border: "6px solid #111",
      }}
    >
      {"BINGO".split("").map((l) => (
        <div
          key={l}
          style={{
            height: cell * 0.7,
            background: RED,
            color: "white",
            fontWeight: 900,
            fontSize: cell * 0.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 6,
          }}
        >
          {l}
        </div>
      ))}
      {cells.map((c, i) => {
        const t = pattern === "full" ? 6 + c.order * 1.2 : 6 + c.order * 3;
        const show = c.on && frame > t;
        const s = show ? interpolate(frame, [t, t + 5], [0.3, 1], clamp) : 0;
        return (
          <div
            key={i}
            style={{
              height: cell,
              background: "#f3f3f3",
              borderRadius: 6,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: cell * 0.72,
                height: cell * 0.72,
                borderRadius: "50%",
                background: pattern === "full" ? GOLD : RED,
                scale: String(s),
                border: "3px solid #111",
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

/* ---------------------------------------------------------- Prize card (3rd and 4th only) */
const PrizeCard: React.FC<{ d: number; rank: string; prize: string; rule: string; pattern: "x" | "full"; accent: string }> = ({
  d,
  rank,
  prize,
  rule,
  pattern,
  accent,
}) => {
  const frame = useCurrentFrame();
  const p = usePop(d);
  const shake = frame < 8 ? Math.sin(frame * 2.5) * (8 - frame) : 0;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 170, fontFamily: FONT }}>
      <div style={{ scale: String(p.scale), opacity: p.opacity, translate: `${shake}px 0px`, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div
          style={{
            background: accent,
            color: accent === GOLD ? "#111" : "white",
            fontWeight: 900,
            fontSize: 54,
            padding: "10px 30px",
            borderRadius: 14,
            border: "5px solid #111",
            rotate: "-3deg",
            letterSpacing: 3,
          }}
        >
          {rank}
        </div>
        <div style={{ color: "white", fontWeight: 900, fontSize: 132, lineHeight: 1.05, marginTop: 10, ...outline(16) }}>{prize}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 8 }}>
          <BingoGrid pattern={pattern} size={210} />
          <div style={{ color: GOLD, fontWeight: 900, fontSize: 60, lineHeight: 1.05, ...outline(10) }}>
            {rule.split("\n").map((l) => (
              <div key={l}>{l}</div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------- Win stamp */
const WinStamp: React.FC<{ d: number; big: string; small: string; bottom?: boolean }> = ({ d, big, small, bottom }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 9, stiffness: 160 } });
  const out = interpolate(frame, [d - 8, d], [1, 0], clamp);
  const pulse = 1 + Math.sin(frame / 4) * 0.025;
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        // bottom: sits over the floor so the winner's face stays clear
        justifyContent: bottom ? "flex-end" : "flex-start",
        paddingTop: bottom ? 0 : 240,
        paddingBottom: bottom ? 230 : 0,
        fontFamily: FONT,
        opacity: out,
      }}
    >
      <div
        style={{
          scale: String(interpolate(s, [0, 1], [2.6, 1]) * pulse * (bottom ? 0.68 : 1)),
          opacity: Math.min(s * 2, 1),
          rotate: "-6deg",
          color: GOLD,
          fontWeight: 900,
          fontSize: 128,
          textAlign: "center",
          whiteSpace: "pre-line",
          lineHeight: 1,
          ...outline(18),
        }}
      >
        {big}
      </div>
      <div
        style={{
          marginTop: bottom ? 6 : 30,
          scale: bottom ? "0.82" : "1",
          opacity: interpolate(frame, [8, 14], [0, 1], clamp),
          translate: `0px ${interpolate(frame, [8, 16], [40, 0], clamp)}px`,
          background: RED,
          color: "white",
          fontWeight: 900,
          fontSize: 58,
          padding: "14px 34px",
          borderRadius: 18,
          border: "5px solid #111",
          boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
        }}
      >
        {small}
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------- Confetti */
const COLORS = [RED, GOLD, GREEN, "#ffffff", "#2E7BFF"];
const Confetti: React.FC<{ seed: string; count?: number }> = ({ seed, count = 90 }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: count }, (_, i) => {
        const r = (k: string) => random(`${seed}-${i}-${k}`);
        const x0 = width / 2 + (r("x") - 0.5) * 300;
        const vx = (r("vx") - 0.5) * 34;
        const vy = -(18 + r("vy") * 30);
        const t = frame;
        const x = x0 + vx * t;
        const y = height * 0.62 + vy * t + 0.9 * t * t;
        const rot = r("r") * 360 + t * (r("rs") * 20 - 10);
        const w = 14 + r("w") * 16;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: w,
              height: w * 0.45,
              background: COLORS[i % COLORS.length],
              rotate: `${rot}deg`,
              borderRadius: 3,
              opacity: interpolate(t, [40, 60], [1, 0], clamp),
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------- Warm light leak (moto moment) */
const LightLeak: React.FC<{ d: number }> = ({ d }) => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 6, d - 12, d], [0, 1, 1, 0], clamp);
  // two warm bands sweep diagonally across the frame
  const x1 = interpolate(frame, [0, d], [-60, 140], clamp);
  const x2 = interpolate(frame, [0, d], [150, -40], clamp);
  const glow = 0.35 + 0.2 * Math.sin(frame / 5);
  return (
    <AbsoluteFill style={{ opacity: fade, mixBlendMode: "screen", pointerEvents: "none" }}>
      <AbsoluteFill
        style={{
          background: `linear-gradient(115deg, rgba(0,0,0,0) ${x1 - 25}%, rgba(255,170,60,0.55) ${x1}%, rgba(0,0,0,0) ${x1 + 25}%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `linear-gradient(65deg, rgba(0,0,0,0) ${x2 - 18}%, rgba(255,90,40,0.35) ${x2}%, rgba(0,0,0,0) ${x2 + 18}%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 50%, rgba(255,190,70,${glow}) 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------- Tension vignette */
const Tension: React.FC<{ d: number }> = ({ d }) => {
  const frame = useCurrentFrame();
  const pulse = 0.35 + 0.25 * (0.5 + 0.5 * Math.sin(frame / 4));
  const fade = interpolate(frame, [0, 8, d - 8, d], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(120,0,0,${pulse}) 100%)`,
        opacity: fade,
      }}
    />
  );
};

/* ---------------------------------------------------------- Small tag (e.g. behind the scenes) */
const Tag: React.FC<{ d: number; text: string; top: number }> = ({ d, text, top }) => {
  const p = usePop(d);
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: top, fontFamily: FONT }}>
      <div
        style={{
          scale: String(p.scale),
          opacity: p.opacity,
          background: "white",
          color: "#111",
          fontWeight: 900,
          fontSize: 54,
          padding: "12px 30px",
          borderRadius: 16,
          border: "5px solid #111",
          rotate: "2deg",
          boxShadow: "0 10px 26px rgba(0,0,0,0.45)",
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------- End card */
const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bg = interpolate(frame, [0, 15], [0, 0.55], clamp);
  const s = spring({ frame: frame - 4, fps, config: { damping: 10 } });
  return (
    <AbsoluteFill style={{ fontFamily: FONT, justifyContent: "center", alignItems: "center" }}>
      <AbsoluteFill style={{ background: `rgba(0,0,0,${bg})` }} />
      <div style={{ scale: String(s), color: "white", fontWeight: 900, fontSize: 100, textAlign: "center", lineHeight: 1, ...outline(12) }}>
        ¡FELIZ
        <br />
        <span style={{ color: GOLD }}>NAVIDAD!</span> 🎄
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------- Progress bar (retention) */
const Progress: React.FC = () => {
  const frame = useCurrentFrame();
  const w = interpolate(frame, [0, f(TOTAL_SECONDS)], [0, 100], { easing: Easing.linear, ...clamp });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 0, left: 0, height: 10, width: `${w}%`, background: `linear-gradient(90deg, ${RED}, ${GOLD})` }} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------- All overlays on the timeline */
// all overlays render at SIZE of their designed size, anchored near the top (or bottom) edge
const SIZE = 0.74;
const Seq: React.FC<{ a: number; b: number; name: string; children: React.ReactNode; anchor?: "top" | "bottom" | "center" | "full" }> = ({
  a,
  b,
  name,
  children,
  anchor = "top",
}) => (
  <Sequence from={f(a)} durationInFrames={f(b - a)} name={name} layout="none">
    <AbsoluteFill
      style={{
        transform: anchor === "full" ? "none" : `scale(${SIZE})`,
        transformOrigin: anchor === "top" ? "50% 9%" : anchor === "bottom" ? "50% 92%" : "50% 50%",
      }}
    >
      {children}
    </AbsoluteFill>
  </Sequence>
);

export const Overlays: React.FC = () => {
  return (
    <>
      <Seq a={0} b={5.0} name="Hook">
        <HookInner d={f(5.0)} />
      </Seq>

      <Seq a={7.6} b={14.9} name="Empresas">
        <ChipStack
          start={7.6}
          end={14.9}
          header={"TODO EL GRUPO\nJUNTO"}
          top={200}
          chips={[
            { text: "ASSA JAC", at: 8.9, color: RED },
            { text: "FUERZA MOTORS", at: 9.75 },
            { text: "CAR RENTAL", at: 10.8, color: RED },
            { text: "ASSA IMPORT", at: 11.8 },
          ]}
        />
      </Seq>

      <Seq a={14.85} b={20.6} name="Menú">
        <ChipStack
          start={14.85}
          end={20.6}
          header="EL MENÚ 🍽️"
          top={220}
          chips={[
            { text: "🥖 Pan de jamón", at: 14.9 },
            { text: "🫔 Hallaca + ensalada", at: 15.85, color: GREEN },
            { text: "🍖 Pernil", at: 17.7, color: RED },
          ]}
        />
      </Seq>

      <Seq a={20.75} b={24.9} name="Detrás de cámara">
        <Tag d={f(4.1)} text="Detrás de cámaras" top={230} />
      </Seq>

      <Seq a={28.45} b={30.6} name="Bingo tag">
        <Tag d={f(2.2)} text="🎱 ¡HORA DEL BINGO!" top={230} />
      </Seq>

      <Seq a={35.45} b={37.6} name="3er premio">
        <PrizeCard d={f(2.15)} rank="3ER PREMIO" prize="CUATRIMOTO" rule={"BINGO\nEN X"} pattern="x" accent={RED} />
      </Seq>
      <Seq a={37.65} b={41.65} name="4to premio">
        <PrizeCard d={f(4.0)} rank="4TO PREMIO · EL MAYOR" prize="MOTO 150" rule={"CARTÓN\nLLENO"} pattern="full" accent={GOLD} />
      </Seq>

      <Seq a={41.7} b={46.2} name="Tensión 1" anchor="full">
        <Tension d={f(4.5)} />
      </Seq>
      <Seq a={54.0} b={59.06} name="Tensión 2" anchor="full">
        <Tension d={f(5.06)} />
      </Seq>

      <Seq a={50.4} b={54.0} name="Confeti cuatrimoto" anchor="full">
        <Confetti seed="quad" />
      </Seq>
      <Seq a={50.4} b={54.0} name="Gana cuatrimoto">
        <WinStamp d={f(3.6)} big={"¡BINGO\nEN X!"} small="3ER PREMIO: CUATRIMOTO 🎉" />
      </Seq>

      <Seq a={59.06} b={63.2} name="Luz cálida moto" anchor="full">
        <LightLeak d={f(4.14)} />
      </Seq>

      <Seq a={64.6} b={70.6} name="Gana moto" anchor="bottom">
        <WinStamp d={f(6.0)} big={"¡CARTÓN\nLLENO!"} small="4TO PREMIO: MOTO 150 🏍️" bottom />
      </Seq>

      <Seq a={END_CARD_AT} b={TOTAL_SECONDS} name="End card" anchor="full">
        <EndCard />
      </Seq>

      <Progress />
    </>
  );
};
