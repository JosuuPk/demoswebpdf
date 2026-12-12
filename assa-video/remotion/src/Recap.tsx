import React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio, Video } from "@remotion/media";
import { Captions } from "./Captions";
import { Overlays } from "./Overlays";
import { f, NAT_WINDOWS, Shot, SHOTS, TOTAL_SECONDS, VOICE } from "./timeline";

export type RecapProps = { withVoice: boolean };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const ShotView: React.FC<{ shot: Shot; withVoice: boolean }> = ({ shot, withVoice }) => {
  const frame = useCurrentFrame();
  const d = f(shot.dur);
  const z = shot.zoom ?? "in";
  const scale = z === "in" ? interpolate(frame, [0, d], [1.0, 1.08], clamp) : z === "out" ? interpolate(frame, [0, d], [1.08, 1.0], clamp) : 1.02;
  const flash = shot.flash ? interpolate(frame, [0, 5], [0.85, 0], clamp) : 0;
  // without narration, the original audio of the narrated shots comes up a bit
  const vol = withVoice ? shot.vol : Math.max(shot.vol, 0.45);
  // short fades on every cut avoid audio clicks
  const fade = (fr: number) => interpolate(fr, [0, 3, d - 3, d], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "black" }}>
      <AbsoluteFill style={{ scale: String(scale) }}>
        <Video
          src={staticFile(`clips/${shot.clip}.mp4`)}
          trimBefore={f(shot.src)}
          volume={(fr) => vol * fade(fr)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "contrast(1.08) saturate(1.18) brightness(1.03)",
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

const inWindows = (s: number, w: [number, number][]) => w.some(([a, b]) => s >= a && s < b);

export const Recap: React.FC<RecapProps> = ({ withVoice }) => {
  const total = f(TOTAL_SECONDS);
  const voiceWin: [number, number][] = VOICE.map(([vs, ve, fs]) => [fs, fs + (ve - vs)]);

  const musicVolume = (fr: number) => {
    const s = fr / 30;
    let v: number;
    if (inWindows(s, NAT_WINDOWS)) v = 0.22;
    else if (withVoice && inWindows(s, voiceWin)) v = 0.16;
    else v = 0.32;
    const fadeIn = interpolate(fr, [0, 15], [0.4, 1], clamp);
    const fadeOut = interpolate(fr, [total - 60, total], [1, 0], clamp);
    return v * fadeIn * fadeOut;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {SHOTS.map((s, i) => (
        <Sequence key={i} from={f(s.at)} durationInFrames={f(s.dur)} name={`${s.clip} @${s.at}s`}>
          <ShotView shot={s} withVoice={withVoice} />
        </Sequence>
      ))}

      <Overlays />
      {withVoice ? <Captions /> : null}

      <Audio src={staticFile("music.mp3")} volume={musicVolume} />

      {withVoice
        ? VOICE.map(([vs, ve, fs], i) => (
            <Sequence key={`v${i}`} from={f(fs)} durationInFrames={f(ve - vs) + 2} name={`voz ${i + 1}`} layout="none">
              <Audio src={staticFile("voice_take1.mp3")} trimBefore={f(vs)} volume={1.0} />
            </Sequence>
          ))
        : null}

      {SHOTS.filter((s) => s.flash).map((s, i) => (
        <Sequence key={`w${i}`} from={Math.max(0, f(s.at) - 6)} durationInFrames={18} name="whoosh" layout="none">
          <Audio src={staticFile("sfx/whoosh.wav")} volume={0.35} />
        </Sequence>
      ))}
      {[35.55, 38.15, 50.4, 62.6].map((t, i) => (
        <Sequence key={`h${i}`} from={f(t)} durationInFrames={45} name="impact" layout="none">
          <Audio src={staticFile("sfx/hit.wav")} volume={0.5} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
