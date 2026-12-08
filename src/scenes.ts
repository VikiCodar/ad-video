// export const FPS = 30;

// export const scenes = [
//   {
//     image: "scene1.jpg", seconds: 5, caption: "WAEC and JAMB are forth-coming. Are you ready?",
//   },
//   {
//     image: "scene2.jpg", seconds: 5, caption: "Discovers a professional tutorial - iSkolars Academy",
//   },
//   {
//     image: "scene3.jpg", seconds: 8, caption: "Where you will find the support you need",
//   },
//   {
//     image: "scene4.jpg", seconds: 6, caption: "iSkolars Academy - Expert tutors break down the toughest questions",
//   },
//   {
//     image: "scene5.jpg", seconds: 6, caption: "Practise past questions in group until they feel easy",
//   },
//   {
//     image: "scene6.png", seconds: 6, caption: "Smarter prep with digital learning tools",
//   },
//   {
//     image: "scene7.jpg", seconds: 5, caption: "JAMB & WAEC Intensive Tutorials & Mocks.",
//   },
//   {
//     image: "scene8.png", seconds: 6, caption: "Walk into your exam with confidence",
//   },
//   {
//     image: "scene9.png", seconds: 6, caption: "And ready to Excel, Call us today!",
//   },
//   {
//     image: "scene91.png", seconds: 8, caption: "",
//   },
//   {
//     image: "scene94.png", seconds: 8, caption: "",
//   },
// ];

// export const totalFrames = scenes.reduce((sum, s) => sum + s.seconds * FPS, 0);

export const FPS = 30;

export type SceneData = { image: string; seconds: number; caption: string };
export type VideoConfig = {
  id: string;
  folder: string;      // folder inside /public
  audio: string;       // audio file inside that folder
  scenes: SceneData[];
};

export const videos: VideoConfig[] = [
  {
    id: "Iskolars",
    folder: "iskolars",
    audio: "narration.mp3",
    scenes: [
      { image: "scene1.png", seconds: 5, caption: "WAEC and JAMB are coming. Are you ready?" },
      { image: "scene2.png", seconds: 5, caption: "Then she found the support she needed" },
      // ...rest of your scenes
    ],
  },
  {
    id: "Video2",
    folder: "video2",
    audio: "music.mp3",
    scenes: [
      { image: "scene1.png", seconds: 4, caption: "Your new caption" },
      { image: "scene2.png", seconds: 6, caption: "Another caption" },
    ],
  },
];

export const getTotalFrames = (v: VideoConfig) =>
  v.scenes.reduce((sum, s) => sum + s.seconds * FPS, 0);