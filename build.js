const fs = require("fs");
const zlib = require("zlib");

// 1. Edit these before publishing
const CONFIG = {
  brand: "Tonal",
  slug: "tonal-themes",
  displayName: "Tonal — Curated Color Themes",
  description:
    "A curated collection of dark, light, duotone, and architectural VS Code themes with optional bordered, split-chrome, and minimal syntax modes.",
  version: "1.0.0",
  author: "Muzammil Ahmed Khan",
  repoUrl: "https://github.com/azurecoders/tonal-themes",
};

// 2. Paste your palettes here
// [type, bg, panel, fg, muted, accent, keyword, string, function, type, number, error, style?]
const palettes = {
  Obsidian: [
    "dark",
    "#0f1117",
    "#0a0c10",
    "#d6deeb",
    "#7b849c",
    "#7aa2f7",
    "#c792ea",
    "#a5e075",
    "#6cb6ff",
    "#ffcb6b",
    "#ff9e64",
    "#ff6b7a",
  ],
  Dracula: [
    "dark",
    "#282a36",
    "#21222c",
    "#f8f8f2",
    "#8390bd",
    "#bd93f9",
    "#ff79c6",
    "#f1fa8c",
    "#50fa7b",
    "#8be9fd",
    "#ffb86c",
    "#ff6e6e",
  ],
  Neon: [
    "dark",
    "#120e1f",
    "#0c0915",
    "#f2eeff",
    "#8b82b0",
    "#ff4fd8",
    "#ff4fd8",
    "#f9f871",
    "#00e5ff",
    "#9d8cff",
    "#ff9f1c",
    "#ff4365",
  ],
  Ocean: [
    "dark",
    "#0b1b2b",
    "#071421",
    "#d2e4f3",
    "#6f8ba6",
    "#2ec4f1",
    "#5ea8ff",
    "#7ee2b8",
    "#4fd6ff",
    "#b4a7ff",
    "#ffb38a",
    "#ff6f7d",
  ],
  Emerald: [
    "dark",
    "#0f1a16",
    "#0a130f",
    "#d7e8de",
    "#76948a",
    "#34d399",
    "#34d399",
    "#fcd34d",
    "#67e8f9",
    "#a7f3a0",
    "#fda4af",
    "#f87171",
  ],
  Sunset: [
    "dark",
    "#211722",
    "#19111a",
    "#f5e6e8",
    "#a28a99",
    "#ff8a65",
    "#ff7597",
    "#ffd479",
    "#ff9e6d",
    "#c3a6ff",
    "#7fdbca",
    "#ff5c5c",
  ],
  Mocha: [
    "dark",
    "#1e1e2e",
    "#181825",
    "#cdd6f4",
    "#8389a8",
    "#cba6f7",
    "#cba6f7",
    "#a6e3a1",
    "#89b4fa",
    "#f9e2af",
    "#fab387",
    "#f38ba8",
  ],
  Carbon: [
    "dark",
    "#000000",
    "#0a0a0a",
    "#e6e6e6",
    "#808080",
    "#3ddbd9",
    "#be95ff",
    "#42be65",
    "#78a9ff",
    "#3ddbd9",
    "#ff7eb6",
    "#fa4d56",
  ],
  TokyoNight: [
    "dark",
    "#1a1b26",
    "#16161e",
    "#c0caf5",
    "#737aa2",
    "#7aa2f7",
    "#bb9af7",
    "#9ece6a",
    "#7aa2f7",
    "#2ac3de",
    "#ff9e64",
    "#f7768e",
  ],
  OneDark: [
    "dark",
    "#282c34",
    "#21252b",
    "#abb2bf",
    "#7f848e",
    "#61afef",
    "#c678dd",
    "#98c379",
    "#61afef",
    "#e5c07b",
    "#d19a66",
    "#e06c75",
  ],
  Nord: [
    "dark",
    "#2e3440",
    "#272c36",
    "#d8dee9",
    "#8691a8",
    "#88c0d0",
    "#81a1c1",
    "#a3be8c",
    "#88c0d0",
    "#8fbcbb",
    "#b48ead",
    "#bf616a",
  ],
  Gruvbox: [
    "dark",
    "#282828",
    "#1d2021",
    "#ebdbb2",
    "#928374",
    "#fabd2f",
    "#fb4934",
    "#b8bb26",
    "#8ec07c",
    "#fabd2f",
    "#d3869b",
    "#fb4934",
  ],
  RosePine: [
    "dark",
    "#191724",
    "#1f1d2e",
    "#e0def4",
    "#817c9c",
    "#c4a7e7",
    "#569fba",
    "#f6c177",
    "#ebbcba",
    "#9ccfd8",
    "#c4a7e7",
    "#eb6f92",
  ],
  Monokai: [
    "dark",
    "#272822",
    "#1e1f1c",
    "#f8f8f2",
    "#90908a",
    "#a6e22e",
    "#f92672",
    "#e6db74",
    "#a6e22e",
    "#66d9ef",
    "#ae81ff",
    "#f44747",
  ],
  NightOwl: [
    "dark",
    "#011627",
    "#010e1a",
    "#d6deeb",
    "#637777",
    "#82aaff",
    "#c792ea",
    "#ecc48d",
    "#82aaff",
    "#ffcb8b",
    "#f78c6c",
    "#ef5350",
  ],

  // Extra Aurora originals
  Galaxy: [
    "dark",
    "#13111f",
    "#0e0c18",
    "#e4e0fb",
    "#7f79a3",
    "#8b7cff",
    "#b18cff",
    "#8ce8c3",
    "#6ec8ff",
    "#ffd27a",
    "#ff9bb3",
    "#ff6685",
  ],
  Cyber: [
    "dark",
    "#0a0f14",
    "#06090d",
    "#d5f5f0",
    "#668a91",
    "#00ffc6",
    "#ff3d81",
    "#faff69",
    "#00ffc6",
    "#4cc9ff",
    "#ffa14a",
    "#ff3864",
  ],
  Cherry: [
    "dark",
    "#1f1318",
    "#170d11",
    "#f6e4ea",
    "#9d7f89",
    "#ff6392",
    "#ff6392",
    "#ffc9a3",
    "#ff9ecb",
    "#b8a1ff",
    "#7ee0c3",
    "#ff4d5e",
  ],
  Gold: [
    "dark",
    "#17150f",
    "#100f0a",
    "#eee6d3",
    "#8c8470",
    "#e8b84a",
    "#e8b84a",
    "#b9c97a",
    "#f2d58a",
    "#86c5b8",
    "#e89a6b",
    "#ef6b5e",
  ],
  Arctic: [
    "dark",
    "#111820",
    "#0b1117",
    "#e3eef7",
    "#73889b",
    "#8bd5ff",
    "#8bd5ff",
    "#b8f2d0",
    "#c3b5ff",
    "#7ce8e0",
    "#ffc2a1",
    "#ff7a85",
  ],
  Lava: [
    "dark",
    "#1a1110",
    "#120b0a",
    "#f3e3df",
    "#93807b",
    "#ff6a3d",
    "#ff6a3d",
    "#ffc857",
    "#ff9770",
    "#6fd3c7",
    "#f49ac2",
    "#ff4040",
  ],
  Graphite: [
    "dark",
    "#1c1c1f",
    "#151517",
    "#dcdce0",
    "#84848c",
    "#a5b4fc",
    "#a5b4fc",
    "#a7d8b0",
    "#93c5fd",
    "#d8c4f0",
    "#f0b990",
    "#f28b82",
  ],
  Synthwave: [
    "dark",
    "#241b35",
    "#1b1429",
    "#f8f0ff",
    "#9283b3",
    "#ff7edb",
    "#fede5d",
    "#ff8b39",
    "#36f9f6",
    "#ff7edb",
    "#f97e72",
    "#fe4450",
  ],
  Matrix: [
    "dark",
    "#050b06",
    "#020603",
    "#c8f7cd",
    "#5f8a66",
    "#39ff6a",
    "#39ff6a",
    "#d7ff8a",
    "#7dffc3",
    "#a4e8ff",
    "#f5e663",
    "#ff5f5f",
  ],
  Royal: [
    "dark",
    "#14142b",
    "#0e0e21",
    "#e8e6ff",
    "#8381ad",
    "#ffd166",
    "#a78bfa",
    "#ffd166",
    "#60a5fa",
    "#f0abfc",
    "#5eead4",
    "#fb7185",
  ],
  Aqua: [
    "dark",
    "#06201f",
    "#031716",
    "#d9f5f2",
    "#6b9995",
    "#2dd4bf",
    "#38bdf8",
    "#bef264",
    "#2dd4bf",
    "#fde68a",
    "#fdba74",
    "#fb7185",
  ],
  Candy: [
    "dark",
    "#1d1a27",
    "#15131d",
    "#f5f1ff",
    "#8d87a8",
    "#ff9ce3",
    "#ff9ce3",
    "#a8ffcb",
    "#8fd3ff",
    "#ffe59e",
    "#ffb38f",
    "#ff7a93",
  ],
  Electric: [
    "dark",
    "#080a1a",
    "#050612",
    "#e5e9ff",
    "#737aa8",
    "#4d7cff",
    "#4d7cff",
    "#00f5a0",
    "#00d9ff",
    "#d67bff",
    "#ffd23f",
    "#ff476f",
  ],
  Coffee: [
    "dark",
    "#1f1a17",
    "#171310",
    "#e9ddd0",
    "#948375",
    "#d4a373",
    "#d4a373",
    "#a3b18a",
    "#e9c46a",
    "#8ab6b0",
    "#e76f51",
    "#ef5d5d",
  ],
  Plum: [
    "dark",
    "#221628",
    "#1a101f",
    "#efe3f5",
    "#96829f",
    "#d77bff",
    "#d77bff",
    "#f7c873",
    "#ff8fb8",
    "#86d9e8",
    "#a8e6a1",
    "#ff6b7d",
  ],
  Steel: [
    "dark",
    "#17202a",
    "#11181f",
    "#dbe4ec",
    "#7b8c9c",
    "#5dade2",
    "#5dade2",
    "#a9dfbf",
    "#f8c471",
    "#c39bd3",
    "#f1948a",
    "#ff6f61",
  ],
  Volcano: [
    "dark",
    "#0d0d0d",
    "#060606",
    "#eeeeee",
    "#858585",
    "#ff4d00",
    "#ff4d00",
    "#ffb000",
    "#ff7a59",
    "#ffd9a0",
    "#ff8fa3",
    "#ff3333",
  ],
  Peacock: [
    "dark",
    "#101c26",
    "#0a141c",
    "#e0eef0",
    "#738e99",
    "#00c2a8",
    "#e879f9",
    "#facc15",
    "#00c2a8",
    "#60a5fa",
    "#fb923c",
    "#f87171",
  ],
  Pastel: [
    "dark",
    "#242430",
    "#1c1c26",
    "#e6e6f0",
    "#9494ac",
    "#b5c7ff",
    "#d9b8ff",
    "#c4edc0",
    "#b5c7ff",
    "#ffe3ae",
    "#ffc4ac",
    "#ff9aa8",
  ],
  // Dark classics
  Kanagawa: [
    "dark",
    "#1f1f28",
    "#16161d",
    "#dcd7ba",
    "#727169",
    "#7e9cd8",
    "#957fb8",
    "#98bb6c",
    "#7e9cd8",
    "#7aa89f",
    "#d27e99",
    "#e82424",
  ],
  Everforest: [
    "dark",
    "#2d353b",
    "#232a2e",
    "#d3c6aa",
    "#859289",
    "#a7c080",
    "#e67e80",
    "#a7c080",
    "#83c092",
    "#dbbc7f",
    "#d699b6",
    "#e67e80",
  ],
  Synthwave: [
    "dark",
    "#262335",
    "#1e1b29",
    "#f4eeff",
    "#848bbd",
    "#ff7edb",
    "#fede5d",
    "#ff8b39",
    "#36f9f6",
    "#fe4450",
    "#f97e72",
    "#fe4450",
  ],
  AyuMirage: [
    "dark",
    "#1f2430",
    "#171b24",
    "#cccac2",
    "#707a8c",
    "#ffcc66",
    "#ffad66",
    "#d5ff80",
    "#ffd173",
    "#73d0ff",
    "#dfbfff",
    "#f28779",
  ],
  SolarizedDark: [
    "dark",
    "#002b36",
    "#00212b",
    "#93a1a1",
    "#657b83",
    "#268bd2",
    "#859900",
    "#2aa198",
    "#268bd2",
    "#b58900",
    "#d33682",
    "#dc322f",
  ],
  Cobalt: [
    "dark",
    "#193549",
    "#122738",
    "#ffffff",
    "#7597b5",
    "#ffc600",
    "#ff9d00",
    "#a5ff90",
    "#ffc600",
    "#80ffbb",
    "#ff628c",
    "#ff0088",
  ],
  Horizon: [
    "dark",
    "#1c1e26",
    "#16161c",
    "#d5d8da",
    "#6c6f93",
    "#e95678",
    "#b877db",
    "#fab795",
    "#25b0bc",
    "#fac29a",
    "#f09483",
    "#f43e5c",
  ],
  Palenight: [
    "dark",
    "#292d3e",
    "#202331",
    "#bfc7d5",
    "#676e95",
    "#c792ea",
    "#c792ea",
    "#c3e88d",
    "#82aaff",
    "#ffcb6b",
    "#f78c6c",
    "#ff5370",
  ],
  Vesper: [
    "dark",
    "#101010",
    "#0a0a0a",
    "#f2f2f2",
    "#7e7e7e",
    "#ffc799",
    "#a8a8a8",
    "#99ffe4",
    "#ffc799",
    "#d4bfff",
    "#ffb47a",
    "#ff8080",
  ],
  Poimandres: [
    "dark",
    "#1b1e28",
    "#151720",
    "#e4f0fb",
    "#767c9d",
    "#5de4c7",
    "#add7ff",
    "#5de4c7",
    "#89ddff",
    "#91b4d5",
    "#fae4fc",
    "#d0679d",
  ],

  // More Aurora dark originals
  Amethyst: [
    "dark",
    "#171124",
    "#110c1c",
    "#ece6fa",
    "#887ca8",
    "#b57bff",
    "#d291ff",
    "#8de8c7",
    "#7cc4ff",
    "#ffd180",
    "#ff9ac1",
    "#ff6680",
  ],
  Copper: [
    "dark",
    "#1c1614",
    "#140f0e",
    "#efe5dc",
    "#8f7e74",
    "#d98a5f",
    "#e07a5f",
    "#b5c989",
    "#f2b880",
    "#76c4b8",
    "#e5989b",
    "#ef5b5b",
  ],
  Matcha: [
    "dark",
    "#181d18",
    "#111511",
    "#e2eadc",
    "#7d8c78",
    "#98c97b",
    "#b8d982",
    "#e8d284",
    "#7fd4b8",
    "#c5b4e3",
    "#f2a68d",
    "#e86a6a",
  ],
  Sakura: [
    "dark",
    "#1c1824",
    "#14111b",
    "#f7ecf2",
    "#968599",
    "#ff9ebb",
    "#ff85a9",
    "#ffe0a3",
    "#a8d8ff",
    "#d4b3ff",
    "#8ee6c8",
    "#ff5c77",
  ],
  Matrix: [
    "dark",
    "#080f0a",
    "#040906",
    "#c8ffd4",
    "#4d7a58",
    "#00ff66",
    "#00ff66",
    "#a8ff78",
    "#39e58c",
    "#66ffd9",
    "#d4ff66",
    "#ff4d5a",
  ],
  Crimson: [
    "dark",
    "#1b1014",
    "#130a0d",
    "#f5e4e8",
    "#967680",
    "#ff4d6d",
    "#ff4d6d",
    "#ffd180",
    "#ff8fa3",
    "#8ecae6",
    "#c792ea",
    "#ff2a4b",
  ],
  Desert: [
    "dark",
    "#221b17",
    "#191310",
    "#f2e5d5",
    "#998778",
    "#e8985e",
    "#e07b53",
    "#c8c97a",
    "#f0b67f",
    "#7ec4b6",
    "#d896b8",
    "#e85d5d",
  ],
  Amber: [
    "dark",
    "#14110b",
    "#0d0b07",
    "#ffdf9e",
    "#8f784d",
    "#ffb000",
    "#ffb000",
    "#ffd966",
    "#ff9933",
    "#e6c27a",
    "#ff7733",
    "#ff4d4d",
  ],
  Abyss: [
    "dark",
    "#060d18",
    "#030810",
    "#d4e6f9",
    "#5c7694",
    "#38bdf8",
    "#818cf8",
    "#5eead4",
    "#38bdf8",
    "#a5f3fc",
    "#f472b6",
    "#fb7185",
  ],
  Vapor: [
    "dark",
    "#1a132b",
    "#130d21",
    "#f3eaff",
    "#8978b5",
    "#ff6ad5",
    "#ff6ad5",
    "#94d0ff",
    "#01cdfe",
    "#b967ff",
    "#fffb96",
    "#ff5376",
  ],

  // Light themes
  Latte: [
    "light",
    "#eff1f5",
    "#e6e9ef",
    "#4c4f69",
    "#7c7f93",
    "#8839ef",
    "#8839ef",
    "#40a02b",
    "#1e66f5",
    "#df8e1d",
    "#fe640b",
    "#d20f39",
  ],
  Daylight: [
    "light",
    "#ffffff",
    "#f4f6f8",
    "#24292f",
    "#6e7781",
    "#0969da",
    "#cf222e",
    "#0a3069",
    "#8250df",
    "#953800",
    "#0550ae",
    "#d1242f",
  ],
  Paper: [
    "light",
    "#f7f5f0",
    "#ede9e0",
    "#2c2b28",
    "#78736a",
    "#3d6b99",
    "#8c3b5a",
    "#4a7a42",
    "#2b5f8a",
    "#9c6b1e",
    "#a84a28",
    "#c23636",
  ],
  RosePineDawn: [
    "light",
    "#faf4ed",
    "#f2e9e1",
    "#575279",
    "#797593",
    "#907aa9",
    "#286983",
    "#ea9d34",
    "#d7827e",
    "#56949f",
    "#907aa9",
    "#b4637a",
  ],
  SolarizedLight: [
    "light",
    "#fdf6e3",
    "#eee8d5",
    "#586e75",
    "#839496",
    "#268bd2",
    "#859900",
    "#2aa198",
    "#268bd2",
    "#b58900",
    "#d33682",
    "#dc322f",
  ],
  GruvboxLight: [
    "light",
    "#fbf1c7",
    "#ebdbb2",
    "#3c3836",
    "#7c6f64",
    "#d65d0e",
    "#9d0006",
    "#79740e",
    "#427b58",
    "#b57614",
    "#8f3f71",
    "#cc241d",
  ],
  Snow: [
    "light",
    "#f4f7fb",
    "#e8eef5",
    "#2e3440",
    "#6c7a8e",
    "#4c78a8",
    "#5e81ac",
    "#4f8a5b",
    "#3b6ea5",
    "#2d8a8a",
    "#8f5b99",
    "#bf4953",
  ],
  SageLight: [
    "light",
    "#f3f6f2",
    "#e7ede5",
    "#2b362c",
    "#6b7c6d",
    "#3a7d5c",
    "#2d6a4f",
    "#8a6d1d",
    "#2c6e8a",
    "#6e5699",
    "#b85d3b",
    "#c43c4b",
  ],
  // 1. Duotone & Editorial Minimalism (1-2 focal hues, tonal hierarchy)
  Kintsugi: [
    "dark",
    "#121113",
    "#0c0b0d",
    "#e6e2da",
    "#78736c",
    "#e5b94c",
    "#e5b94c",
    "#b8b09c",
    "#f3d88b",
    "#c87a5e",
    "#d49b6a",
    "#e05a52",
  ],
  SwissInk: [
    "light",
    "#f4f3ee",
    "#e8e6df",
    "#191918",
    "#706e67",
    "#d6361f",
    "#d6361f",
    "#3f5e4d",
    "#191918",
    "#57554f",
    "#a64b2a",
    "#b81d13",
  ],
  Blueprint: [
    "dark",
    "#0a1f3d",
    "#07162c",
    "#eef6ff",
    "#6b8db5",
    "#4ce0ff",
    "#4ce0ff",
    "#a8e6ff",
    "#ffffff",
    "#ffd166",
    "#80c4ff",
    "#ff6b6b",
  ],
  EInk: [
    "light",
    "#e7e5dd",
    "#dbd8ce",
    "#1c1c1a",
    "#6e6b63",
    "#9e4b1a",
    "#1c1c1a",
    "#4a5d4e",
    "#3d3b36",
    "#7a5c3a",
    "#9e4b1a",
    "#a62b2b",
  ],

  // 2. Retro Hardware & Instrument Panels
  Oscilloscope: [
    "dark",
    "#081210",
    "#050b0a",
    "#d4f5ea",
    "#4d786a",
    "#36f5b0",
    "#36f5b0",
    "#9bf2cf",
    "#5ce1e6",
    "#f5b841",
    "#e68a5c",
    "#ff5263",
  ],
  Dieter: [
    "light",
    "#e9e8e3",
    "#dcdbd4",
    "#1a1a1a",
    "#6b6a64",
    "#d94e07",
    "#d94e07",
    "#2e6f56",
    "#234e70",
    "#595852",
    "#9e5c1a",
    "#c42b2b",
  ],
  Cockpit: [
    "dark",
    "#0d110f",
    "#080b0a",
    "#cfd8d3",
    "#64736b",
    "#ffa62b",
    "#ffa62b",
    "#7bd389",
    "#3bd1c8",
    "#c2d48c",
    "#ff7f50",
    "#ff3b30",
  ],
  Cassette: [
    "dark",
    "#1b1918",
    "#131110",
    "#f0e7da",
    "#8a7f74",
    "#ff5c6c",
    "#ff5c6c",
    "#f2c96b",
    "#5db7de",
    "#9ed9b4",
    "#ff9966",
    "#ff3b4e",
  ],

  // 3. Earth, Ceramic & Botanical Pigments
  Terracotta: [
    "dark",
    "#1e1512",
    "#150e0c",
    "#f0e0d4",
    "#8f786d",
    "#e57350",
    "#e57350",
    "#c9c47a",
    "#f0a96e",
    "#68b8c4",
    "#d98ca8",
    "#e84a4a",
  ],
  Porcelain: [
    "light",
    "#f6f3eb",
    "#eae5d8",
    "#262925",
    "#737065",
    "#3f6e43",
    "#8a3b62",
    "#3f6e43",
    "#2b5c6e",
    "#a87014",
    "#b04c2c",
    "#b82e2e",
  ],
  Saffron: [
    "dark",
    "#14131c",
    "#0e0d14",
    "#f3ebd9",
    "#7e7a8c",
    "#f4b942",
    "#e87a90",
    "#7cc48e",
    "#f4b942",
    "#75b9d9",
    "#f28f52",
    "#ef4f5e",
  ],
  MossStone: [
    "dark",
    "#151918",
    "#0f1211",
    "#dce3de",
    "#717d78",
    "#9cc97f",
    "#9cc97f",
    "#d6c982",
    "#7bb4cc",
    "#b9a3d6",
    "#e38d73",
    "#e06060",
  ],

  // 4. Experimental & High-Character
  VoltBrutal: [
    "dark",
    "#111210",
    "#0a0b09",
    "#f0f2ec",
    "#777c70",
    "#ccff00",
    "#ccff00",
    "#99f5d0",
    "#ffffff",
    "#b39dff",
    "#ff6b35",
    "#ff3b5c",
  ],
  KleinGallery: [
    "light",
    "#fafbff",
    "#eef1f8",
    "#12182b",
    "#64708a",
    "#1d4ed8",
    "#1d4ed8",
    "#127359",
    "#5b32b8",
    "#9a6312",
    "#cf2323",
    "#b8142c",
  ],
  VelvetNocturne: [
    "dark",
    "#170e1b",
    "#100913",
    "#f3e8ee",
    "#85708c",
    "#e6c27a",
    "#e8879b",
    "#7ec9b5",
    "#e6c27a",
    "#b59ae8",
    "#f0a070",
    "#ff4f6d",
  ],
  Biolume: [
    "dark",
    "#050912",
    "#03060c",
    "#dbf4ff",
    "#55718f",
    "#00e5c3",
    "#a78bfa",
    "#6ee7b7",
    "#00e5c3",
    "#60c5ff",
    "#ff6e91",
    "#ff4769",
  ],
};

// ---------------------------------------------------------------------------
// Generate 256x256 PNG logo (Swiss dark tile + 4-swatch geometric grid)
// ---------------------------------------------------------------------------
function generateIconPng(filepath) {
  const size = 256;
  const raw = Buffer.alloc(size * (size * 4 + 1));

  const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const sdRoundRect = (x, y, cx, cy, hw, hh, r) => {
    const dx = Math.abs(x - cx) - hw + r;
    const dy = Math.abs(y - cy) - hh + r;
    return (
      Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) +
      Math.min(Math.max(dx, dy), 0) -
      r
    );
  };
  const blend = (idx, [sr, sg, sb], sa) => {
    if (sa <= 0) return;
    const da = raw[idx + 3] / 255;
    const outA = sa + da * (1 - sa);
    if (outA <= 0) return;
    raw[idx] = Math.round((sr * sa + raw[idx] * da * (1 - sa)) / outA);
    raw[idx + 1] = Math.round((sg * sa + raw[idx + 1] * da * (1 - sa)) / outA);
    raw[idx + 2] = Math.round((sb * sa + raw[idx + 2] * da * (1 - sa)) / outA);
    raw[idx + 3] = Math.round(outA * 255);
  };

  // Top warm ivory bar + 3 vertical pillars (gold, cyan, coral) aligned to a 136x136 grid
  const swatches = [
    { cx: 128, cy: 80, hw: 68, hh: 20, r: 12, color: [242, 239, 233] },
    { cx: 80, cy: 154, hw: 20, hh: 42, r: 12, color: [229, 185, 76] },
    { cx: 128, cy: 154, hw: 20, hh: 42, r: 12, color: [56, 226, 196] },
    { cx: 176, cy: 154, hw: 20, hh: 42, r: 12, color: [232, 106, 88] },
  ];

  for (let y = 0; y < size; y++) {
    const rowStart = y * (size * 4 + 1);
    raw[rowStart] = 0; // PNG filter: None
    for (let x = 0; x < size; x++) {
      const idx = rowStart + 1 + x * 4;
      const px = x + 0.5;
      const py = y + 0.5;

      const dBase = sdRoundRect(px, py, 128, 128, 120, 120, 48);
      blend(idx, [17, 19, 24], clamp(0.5 - dBase));

      // Subtle 2px architectural rim
      const dRim = Math.abs(dBase + 2) - 1;
      blend(idx, [46, 52, 68], clamp(0.5 - dRim) * 0.9);

      for (const s of swatches) {
        const d = sdRoundRect(px, py, s.cx, s.cy, s.hw, s.hh, s.r);
        blend(idx, s.color, clamp(0.5 - d));
      }
    }
  }

  const crcTable = new Uint32Array(256).map((_, n) => {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    return c >>> 0;
  });
  const crc32 = (buf) => {
    let c = 0xffffffff;
    for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  };
  const chunk = (type, data) => {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const t = Buffer.from(type, "ascii");
    const crcBuf = Buffer.alloc(4);
    crcBuf.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
    return Buffer.concat([len, t, data, crcBuf]);
  };

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // 8-bit depth
  ihdr[9] = 6; // RGBA

  const png = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw)),
    chunk("IEND", Buffer.alloc(0)),
  ]);

  fs.writeFileSync(filepath, png);
}

// ---------------------------------------------------------------------------
// Generate theme JSON files
// ---------------------------------------------------------------------------
fs.mkdirSync("themes", { recursive: true });

for (const [name, p] of Object.entries(palettes)) {
  const [
    type,
    bg,
    panel,
    fg,
    muted,
    accent,
    kw,
    str,
    fn,
    typ,
    num,
    err,
    style = "",
  ] = p;

  const hasStyle = (s) => style.split(/\s+/).includes(s);
  const isSplit = hasStyle("split") && type === "light";
  const isBordered = hasStyle("bordered");
  const isMinimal = hasStyle("minimal");

  const chromeBg = isSplit ? "#14161a" : panel;
  const chromeFg = isSplit ? "#e6e8ee" : fg;
  const chromeMuted = isSplit ? "#7e8596" : muted;
  const border = isBordered ? muted + "45" : "#00000000";

  const colors = {
    focusBorder: accent + "80",
    foreground: fg,
    "editor.background": bg,
    "editor.foreground": fg,
    "editorCursor.foreground": accent,
    "editor.selectionBackground": accent + "40",
    "editor.lineHighlightBackground": accent + "10",
    "editorLineNumber.foreground": muted + "90",
    "editorLineNumber.activeForeground": accent,
    "editorError.foreground": err,
    "sideBar.background": chromeBg,
    "sideBar.foreground": chromeFg,
    "sideBar.border": border,
    "activityBar.background": chromeBg,
    "activityBar.foreground": accent,
    "activityBar.inactiveForeground": chromeMuted,
    "activityBar.border": border,
    "statusBar.background": chromeBg,
    "statusBar.foreground": chromeMuted,
    "statusBar.border": border,
    "titleBar.activeBackground": chromeBg,
    "titleBar.activeForeground": chromeFg,
    "titleBar.border": border,
    "panel.background": panel,
    "panel.border": border,
    "terminal.foreground": fg,
    "editorGroupHeader.tabsBackground": chromeBg,
    "editorGroup.border": border,
    "tab.activeBackground": bg,
    "tab.activeForeground": fg,
    "tab.inactiveBackground": chromeBg,
    "tab.inactiveForeground": chromeMuted,
    "tab.activeBorderTop": accent,
    "tab.border": border,
    "list.activeSelectionBackground": accent + "30",
    "list.activeSelectionForeground": chromeFg,
    "list.hoverBackground": accent + "18",
    "input.background": bg,
    "input.foreground": fg,
    "button.background": accent,
    "button.foreground": type === "dark" ? panel : "#ffffff",
    "editorBracketHighlight.foreground1": accent,
    "editorBracketHighlight.foreground2": kw,
    "editorBracketHighlight.foreground3": typ,
    "editorBracketHighlight.foreground4": str,
    "editorGutter.addedBackground": str,
    "editorGutter.modifiedBackground": fn,
    "editorGutter.deletedBackground": err,
    "gitDecoration.modifiedResourceForeground": typ,
    "gitDecoration.untrackedResourceForeground": str,
    "gitDecoration.deletedResourceForeground": err,
    "badge.background": accent,
    "badge.foreground": type === "dark" ? panel : "#ffffff",
    "terminal.ansiRed": err,
    "terminal.ansiGreen": str,
    "terminal.ansiYellow": typ,
    "terminal.ansiBlue": fn,
    "terminal.ansiMagenta": kw,
    "terminal.ansiCyan": accent,
  };

  const rule = (scope, foreground, fontStyle) => ({
    scope,
    settings: { foreground, ...(fontStyle && { fontStyle }) },
  });

  const tokenColors = isMinimal
    ? [
        rule(["comment"], accent, "italic"),
        rule(["keyword", "storage"], fg, "bold"),
        rule(["string"], str),
        rule(["entity.name.function", "support.function"], fn, "bold"),
        rule(["entity.name.type", "entity.name.class", "support.type"], typ),
        rule(["constant.numeric", "constant.language"], num),
        rule(["variable", "punctuation"], fg),
        rule(["entity.name.tag"], fg, "bold"),
        rule(["entity.other.attribute-name"], muted, "italic"),
        rule(["keyword.operator", "punctuation.accessor"], muted),
        rule(["variable.other.property", "support.type.property-name"], fg),
        rule(["variable.parameter"], fg, "italic"),
        rule(["invalid", "invalid.illegal"], err),
      ]
    : [
        rule(["comment"], muted, "italic"),
        rule(["keyword", "storage"], kw),
        rule(["string"], str),
        rule(["entity.name.function", "support.function"], fn),
        rule(["entity.name.type", "entity.name.class", "support.type"], typ),
        rule(["constant.numeric", "constant.language"], num),
        rule(["variable", "punctuation"], fg),
        rule(["entity.name.tag"], kw),
        rule(["entity.other.attribute-name"], typ, "italic"),
        rule(["keyword.operator", "punctuation.accessor"], accent),
        rule(["variable.other.property", "support.type.property-name"], fn),
        rule(["variable.parameter"], num, "italic"),
        rule(["invalid", "invalid.illegal"], err),
      ];

  fs.writeFileSync(
    `themes/${name}.json`,
    JSON.stringify(
      { name: `${CONFIG.brand} ${name}`, type, colors, tokenColors },
      null,
      2,
    ),
  );
}

// ---------------------------------------------------------------------------
// Generate package.json, icon.png, README.md, LICENSE, and .vscodeignore
// ---------------------------------------------------------------------------
generateIconPng("icon.png");

fs.writeFileSync(
  "package.json",
  JSON.stringify(
    {
      name: CONFIG.slug,
      displayName: CONFIG.displayName,
      description: CONFIG.description,
      version: CONFIG.version,
      publisher: CONFIG.publisher,
      license: "MIT",
      icon: "icon.png",
      galleryBanner: {
        color: "#111318",
        theme: "dark",
      },
      repository: {
        type: "git",
        url: CONFIG.repoUrl,
      },
      bugs: {
        url: `${CONFIG.repoUrl}/issues`,
      },
      homepage: `${CONFIG.repoUrl}#readme`,
      engines: { vscode: "^1.70.0" },
      categories: ["Themes"],
      keywords: [
        "theme",
        "color-theme",
        "dark-theme",
        "light-theme",
        "minimal",
        "duotone",
        "editorial",
        "retro",
        "aesthetic",
        "tonal",
      ],
      contributes: {
        themes: Object.entries(palettes).map(([name, p]) => ({
          label: `${CONFIG.brand} ${name}`,
          uiTheme: p[0] === "dark" ? "vs-dark" : "vs",
          path: `./themes/${name}.json`,
        })),
      },
    },
    null,
    2,
  ),
);

const entries = Object.entries(palettes);
const darkList = entries
  .filter(([, p]) => p[0] === "dark")
  .map(([n]) => `- **${CONFIG.brand} ${n}**`);
const lightList = entries
  .filter(([, p]) => p[0] === "light")
  .map(([n]) => `- **${CONFIG.brand} ${n}**`);

fs.writeFileSync(
  "README.md",
  `# ${CONFIG.displayName}

${CONFIG.description}

## Features

- **${entries.length} handcrafted palettes** spanning deep darks, crisp paper lights, retro hardware, and duotone minimalism.
- **Complete workbench styling** including bracket pair colorization, Git gutter & file decorations, badges, and integrated terminal ANSI colors.
- **Architectural layout modes** supporting bordered grids, dark-chrome/light-editor splits, and low-noise minimal syntax highlighting.

## Installation

1. Open **Extensions** in VS Code (\`Ctrl+Shift+X\` / \`Cmd+Shift+X\`).
2. Search for **${CONFIG.displayName}** and click **Install**.
3. Open the theme picker (\`Ctrl+K Ctrl+T\` / \`Cmd+K Cmd+T\`) and select any **${CONFIG.brand}** variant.

## Included Themes

### Dark (${darkList.length})
${darkList.join("\n") || "_Add palettes and re-run generator._"}

### Light (${lightList.length})
${lightList.join("\n") || "_Add palettes and re-run generator._"}

## License

MIT
`,
);

fs.writeFileSync(
  "LICENSE",
  `MIT License

Copyright (c) ${new Date().getFullYear()} ${CONFIG.author}

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`,
);

fs.writeFileSync(
  ".vscodeignore",
  `*.js
*.vsix
.git/**
.gitignore
node_modules/**
`,
);

console.log(
  `Generated ${entries.length} themes, icon.png, package.json, README.md, LICENSE, and .vscodeignore.`,
);
