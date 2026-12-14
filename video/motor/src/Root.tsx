import { Composition } from "remotion";
import "./fuentes";
import { FPS, H, W } from "./estilo";
import { Plan } from "./plan";
import { Video, tiempos } from "./Video";
import demo from "../planes/video01-presentacion.json";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Video"
    component={Video}
    width={W}
    height={H}
    fps={FPS}
    durationInFrames={300}
    defaultProps={demo as Plan}
    calculateMetadata={({ props }) => {
      const t = tiempos(props.escenas);
      const ult = t[t.length - 1];
      return { durationInFrames: ult.inicio + ult.frames };
    }}
  />
);
