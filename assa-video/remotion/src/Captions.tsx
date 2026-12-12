import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CapPage } from "./captions";
import { END_CARD_AT, f } from "./timeline";
import { FONT, GOLD, outline } from "./Overlays";

// TikTok-style captions: short pages, the word being spoken turns gold.
export const Captions: React.FC<{ pages: CapPage[] }> = ({ pages }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const page = pages.find((p) => frame >= p.start && frame < p.end);
  // the end card carries its own "¡Feliz Navidad!"
  if (!page || frame >= f(END_CARD_AT)) return null;
  const local = frame - page.start;
  const pop = spring({ frame: local, fps, config: { damping: 14, stiffness: 260 } });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 430 }}>
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 64,
          lineHeight: 1.1,
          textAlign: "center",
          padding: "0 90px",
          scale: String(interpolate(pop, [0, 1], [0.8, 1])),
          textTransform: "uppercase",
        }}
      >
        {page.words.map((w, i) => {
          const active = frame >= w.start && frame < Math.max(w.end, w.start + 4);
          const spoken = frame >= w.start;
          return (
            <span
              key={i}
              style={{
                color: active ? GOLD : "white",
                opacity: spoken ? 1 : 0.55,
                display: "inline-block",
                margin: "0 14px",
                scale: active ? "1.08" : "1",
                ...outline(10),
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
