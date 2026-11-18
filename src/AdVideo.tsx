import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Scene } from "./Scene";
import { FPS, scenes } from "./scenes";

export const AdVideo: React.FC = () => {
  let start = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a1f44" }}>
      {scenes.map((s) => {
        const duration = s.seconds * FPS;
        const from = start;
        start += duration;
        return (
          <Sequence key={s.image} from={from} durationInFrames={duration}>
            <Scene image={s.image} caption={s.caption} duration={duration} />
          </Sequence>
        );
      })}
      <Audio src={staticFile("narration.mp3")} />
    </AbsoluteFill>
  );
};