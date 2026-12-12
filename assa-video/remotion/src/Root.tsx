import React from "react";
import { Composition } from "remotion";
import { Recap } from "./Recap";
import { f, FPS, TOTAL_SECONDS } from "./timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SinVoz"
        component={Recap}
        durationInFrames={f(TOTAL_SECONDS)}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ voice: "none" as const }}
      />
      <Composition
        id="MiVoz"
        component={Recap}
        durationInFrames={f(TOTAL_SECONDS)}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ voice: "mine" as const }}
      />
      <Composition
        id="MiVozSinSubtitulos"
        component={Recap}
        durationInFrames={f(TOTAL_SECONDS)}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ voice: "mine" as const, captions: false }}
      />
      <Composition
        id="VozClonada"
        component={Recap}
        durationInFrames={f(TOTAL_SECONDS)}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ voice: "clone" as const }}
      />
    </>
  );
};
