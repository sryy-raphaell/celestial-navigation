const mediaDatabase = [
  {
    id: "polaris",
    title: "Polaris (North Star)",
    type: "image",
    src: "assets/images/Polaris_alpha_ursae_minoris.jpg",
    date: "2026",
    source: "Astronomy Archive",
    description: "Polaris is located near the North Celestial Pole...",
    related: ["southern-cross"],
  },
  {
    id: "southern-cross",
    title: "Southern Cross",
    type: "image",
    src: "assets/images/Southern_Cross_-New_Zealand-.jpg",
    date: "2026",
    source: "Southern Sky Observatory",
    description:
      "The Southern Cross helps determine direction in the Southern Hemisphere...",
    related: ["polaris"],
  },
  {
    id: "starry-night",
    title: "Starry Night Video",
    type: "video",
    src: "assets/video/mixkit-view-of-a-starry-night-48024-hd-ready.mp4",
    date: "2026",
    source: "Mixkit",
    description:
      "A cinematic starry night used to visualize celestial navigation.",
    related: ["polaris"],
  },
  {
    id: "night-sound",
    title: "Night Nature Sound",
    type: "audio",
    src: "assets/audio/vanzetpictures-night-sounds-457907.mp3",
    date: "2026",
    source: "Vanzet Pictures",
    description:
      "Ambient night sounds to simulate natural navigation atmosphere.",
    related: [],
  },
  {
    id: "sky-gif",
    title: "Moving Night Sky",
    type: "gif",
    src: "assets/images/gif.gif",
    date: "2026",
    source: "Sky Animation Archive",
    description:
      "Animated GIF showing slow star rotation across the night sky.",
    related: ["polaris", "starry-night"],
  },
];
