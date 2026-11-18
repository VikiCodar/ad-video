import { Composition } from "remotion";
import { AdVideo } from "./AdVideo";
import { FPS, totalFrames } from "./scenes";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="AdVideo"
    component={AdVideo}
    durationInFrames={2100}
    fps={FPS}
    width={1080}
    height={1920}
  />
);