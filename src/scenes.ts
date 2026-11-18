export const FPS = 30;

export const scenes = [
  {
    image: "scene1.jpg", seconds: 5, caption: "WAEC and JAMB are forth-coming. Are you ready?",
  },
  {
    image: "scene2.jpg", seconds: 5, caption: "Discovers a professional tutorial - iSkolars Academy",
  },
  {
    image: "scene3.jpg", seconds: 8, caption: "Where you will find the support you need",
  },
  {
    image: "scene4.jpg", seconds: 6, caption: "iSkolars Academy - Expert tutors break down the toughest questions",
  },
  {
    image: "scene5.jpg", seconds: 6, caption: "Practise past questions in group until they feel easy",
  },
  {
    image: "scene6.png", seconds: 6, caption: "Smarter prep with digital learning tools",
  },
  {
    image: "scene7.jpg", seconds: 5, caption: "JAMB & WAEC Intensive Tutorials & Mocks.",
  },
  {
    image: "scene8.png", seconds: 6, caption: "Walk into your exam with confidence",
  },
  {
    image: "scene9.png", seconds: 6, caption: "And ready to Excel, Call us today!",
  },
  {
    image: "scene91.png", seconds: 8, caption: "",
  },
  {
    image: "scene94.png", seconds: 8, caption: "",
  },
];

export const totalFrames = scenes.reduce((sum, s) => sum + s.seconds * FPS, 0);