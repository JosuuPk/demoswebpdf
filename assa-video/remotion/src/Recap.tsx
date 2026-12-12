import React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio, Video } from "@remotion/media";
import { Captions } from "./Captions";
import { Overlays } from "./Overlays";
import { f, Shot, SHOTS, VOICE } from "./timeline";
import { CAPTIONS } from "./captions";
import { MY_CAPTIONS, MY_VOICE } from "./myvoice";
import { CLONE_CAPTIONS, CLONE_VOICE } from "./clonevoice";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// none: no narration (to voice it yourself) · ai: ElevenLabs take · mine: the user's own recording
// captions: false leaves them out so the platform's auto-captions (which hear the voice) can be used
export type RecapProps = { voice: "none" | "ai" | "mine" | "clone"; captions?: boolean };

const voiceList = (v: RecapProps["voice"]) => (v === "ai" ? VOICE : v === "mine" ? MY_VOICE : v === "clone" ? CLONE_VOICE : []);

// 0..1: how much a narration is playing at global frame `g` (ramped, for ducking)
const voiceAmount = (g: number, list: [number, number, number][]) => {
  let a = 0;
  for (const [vs, ve, fs] of list) {
    const s = f(fs), e = f(fs + (ve - vs));
    a = Math.max(a, interpolate(g, [s - 6, s, e, e + 8], [0, 1, 1, 0], clamp));
  }
  return a;
};

const ShotView: React.FC<{ shot: Shot; voice: RecapProps["voice"] }> = ({ shot, voice }) => {
  const frame = useCurrentFrame();
  const d = f(shot.dur);
  const z = shot.zoom ?? "in";
  const scale = z === "in" ? interpolate(frame, [0, d], [1.0, 1.08], clamp) : z === "out" ? interpolate(frame, [0, d], [1.08, 1.0], clamp) : 1.02;
  // soft flash on key cuts (kept low: the user found strong flashes too bright)
  const flash = shot.flash ? interpolate(frame, [0, 4], [0.25, 0], clamp) : 0;
  // ai: fixed per-shot mix. none/mine: original audio stays up (there is no music);
  // with my voice it ducks only while the narration is playing
  const base = voice === "ai" ? shot.vol : Math.max(shot.vol, 0.6);
  const list = voiceList(voice);
  const vol = (fr: number) =>
    voice === "mine" || voice === "clone" ? base * (1 - 0.82 * voiceAmount(f(shot.at) + fr, list)) : base;
  // short fades on every cut avoid audio clicks
  const fade = (fr: number) => interpolate(fr, [0, 3, d - 3, d], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "black" }}>
      <AbsoluteFill style={{ scale: String(scale) }}>
        <Video
          src={staticFile(`clips/${shot.clip}.mp4`)}
          trimBefore={f(shot.src)}
          volume={(fr) => vol(fr) * fade(fr)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "contrast(1.06) saturate(1.12)",
          }}
        />
      </AbsoluteFill>
      {/* soft top/bottom gradients so text always reads */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,0) 58%, rgba(0,0,0,0.5) 100%)",
        }}
      />
      {flash > 0 ? <AbsoluteFill style={{ backgroundColor: "white", opacity: flash }} /> : null}
    </AbsoluteFill>
  );
};

export const Recap: React.FC<RecapProps> = ({ voice, captions = true }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {SHOTS.map((s, i) => (
        <Sequence key={i} from={f(s.at)} durationInFrames={f(s.dur)} name={`${s.clip} @${s.at}s`}>
          <ShotView shot={s} voice={voice} />
        </Sequence>
      ))}

      <Overlays />
      {!captions ? null : voice === "ai" ? <Captions pages={CAPTIONS} /> : voice === "mine" ? <Captions pages={MY_CAPTIONS} /> : voice === "clone" ? <Captions pages={CLONE_CAPTIONS} /> : null}

      {/* no background music: the song gets added on the platform */}

      {voice !== "none"
        ? voiceList(voice).map(([vs, ve, fs], i) => (
            <Sequence key={`v${i}`} from={f(fs)} durationInFrames={f(ve - vs) + 2} name={`voz ${i + 1}`} layout="none">
              <Audio src={staticFile(voice === "ai" ? "voice_take1.mp3" : voice === "clone" ? "clonevoice.wav" : "myvoice.wav")} trimBefore={f(vs)} volume={1.0} />
            </Sequence>
          ))
        : null}

      {SHOTS.filter((s) => s.flash).map((s, i) => (
        <Sequence key={`w${i}`} from={Math.max(0, f(s.at) - 8)} durationInFrames={20} name="whoosh" layout="none">
          <Audio src={staticFile(voice === "clone" ? "sfx/el_whoosh.wav" : "sfx/whoosh.wav")} volume={voice === "clone" ? 0.22 : 0.35} />
        </Sequence>
      ))}
      {(voice === "clone" ? [50.4, 64.6] : [35.55, 38.15, 50.4, 64.6]).map((t, i) => (
        <Sequence key={`h${i}`} from={f(t)} durationInFrames={45} name="impact" layout="none">
          <Audio src={staticFile("sfx/hit.wav")} volume={voice === "clone" ? 0.3 : 0.5} />
        </Sequence>
      ))}
      {voice === "clone" ? (
        <>
          <Sequence from={f(27.0)} durationInFrames={f(2.0)} name="bolitas bingo" layout="none">
            <Audio src={staticFile("sfx/el_bingo_balls.wav")} volume={(fr) => 0.3 * interpolate(fr, [0, 6, 45, 60], [0, 1, 1, 0], clamp)} />
          </Sequence>
          {[32.9, 34.8].map((t, i) => (
            <Sequence key={`k${i}`} from={f(t)} durationInFrames={f(0.6)} name="ka-ching" layout="none">
              <Audio src={staticFile("sfx/el_kaching.wav")} volume={0.22} />
            </Sequence>
          ))}
          <Sequence from={f(56.06)} durationInFrames={f(3.0)} name="redoble" layout="none">
            <Audio src={staticFile("sfx/el_drumroll.wav")} volume={(fr) => interpolate(fr, [0, 60, 90], [0.12, 0.3, 0.38], clamp)} />
          </Sequence>
        </>
      ) : null}
    </AbsoluteFill>
  );
};
