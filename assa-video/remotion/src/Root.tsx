import React from "react";
import { Composition } from "remotion";
import { Recap } from "./Recap";
import { f, FPS, TOTAL_SECONDS } from "./timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ConVoz"
        component={Recap}
        durationInFrames={f(TOTAL_SECONDS)}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ withVoice: true }}
      />
      <Composition
        id="SinVoz"
        component={Recap}
        durationInFrames={f(TOTAL_SECONDS)}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ withVoice: false }}
      />
    </>
  );
};
