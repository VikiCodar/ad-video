import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

type Props = { image: string; caption: string; duration: number };

export const Scene: React.FC<Props> = ({ image, caption, duration }) => {
  const frame = useCurrentFrame(); // starts at 0 inside each Sequence

  const scale = interpolate(frame, [0, duration], [1, 1.12]);
  const opacity = interpolate(frame, [0, 10, duration - 10, duration], [0, 1, 1, 0]);
  const captionY = interpolate(frame, [10, 25], [30, 0], { extrapolateRight: "clamp" });
  const captionOpacity = interpolate(frame, [10, 25], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ opacity, backgroundColor: "#0a1f44" }}>
      <Img
        src={staticFile(image)}
        style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${scale})` }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 220,
          width: "100%",
          textAlign: "center",
          padding: "0 60px",
          boxSizing: "border-box",
          color: "#fff",
          fontSize: 64,
          fontWeight: 800,
          fontFamily: "sans-serif",
          textShadow: "0 4px 20px rgba(0,0,0,0.6)",
          opacity: captionOpacity,
          transform: `translateY(${captionY}px)`,
        }}
      >
        {caption}
      </div>
    </AbsoluteFill>
  );
};