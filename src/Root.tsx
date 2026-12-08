import { Composition } from "remotion";
import { AdVideo } from "./AdVideo";
import { FPS, getTotalFrames, videos } from "./scenes";

export const RemotionRoot: React.FC = () => (
  <>
    {videos.map((v) => (
      <Composition
        key={v.id}
        id={v.id}
        component={AdVideo}
        defaultProps={{ config: v }}
        durationInFrames={getTotalFrames(v)}
        fps={FPS}
        width={1080}
        height={1920}
      />
    ))}
  </>
);