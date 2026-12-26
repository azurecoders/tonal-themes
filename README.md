<div align="center">

<img src="./icon.png" alt="Tonal — Curated Color Themes Logo" width="128" height="128" />

# Tonal — Curated Color Themes

**A curated collection of 76 dark, light, duotone, and architectural VS Code themes built from a single declarative template engine.**

[![VS Code](https://img.shields.io/badge/VS%20Code-%5E1.70.0-007ACC?style=flat-square&logo=visualstudiocode&logoColor=white)](https://code.visualstudio.com/)
[![Themes](https://img.shields.io/badge/Themes-76%20(63%20Dark%20%7C%2013%20Light)-7aa2f7?style=flat-square)](#complete-color-reference)
[![License: MIT](https://img.shields.io/badge/License-MIT-34d399?style=flat-square)](./LICENSE)
[![Generator](https://img.shields.io/badge/Built%20With-Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)](./build.js)

</div>

---

## Overview

**Tonal** is both a ready-to-use VS Code theme pack (**63 dark** + **13 light** handcrafted palettes) and a **reusable zero-dependency theme generator template** (`build.js`). Every theme JSON, the 256×256 PNG icon, `package.json`, `LICENSE`, and `.vscodeignore` are generated programmatically from a single compact color-palette dictionary.

## Highlights

- **76 handcrafted palettes** spanning deep darks, crisp paper lights, classic editor favorites, retro hardware panels, earth/ceramic pigments, and duotone minimalism.
- **Complete workbench styling** including editor, sidebar, activity bar, status bar, title bar, tabs, lists, inputs, buttons, badges, bracket pair colorization, Git gutter & file decorations, and integrated terminal ANSI colors.
- **Declarative theme template** powered by `build.js` with zero external runtime dependencies.
- **3 architectural layout modes** (`bordered`, `split`, and `minimal`) you can toggle per palette.
- **Procedural icon generator** that renders `icon.png` (256×256 RGBA PNG) directly with Node.js `zlib`.

---

## Installation

### From VS Code
1. Open **Extensions** in VS Code (`Ctrl+Shift+X` / `Cmd+Shift+X`).
2. Search for **Tonal — Curated Color Themes** and click **Install**.
3. Open the theme picker (`Ctrl+K Ctrl+T` / `Cmd+K Cmd+T`) and choose any **Tonal** variant.

### From a Packaged `.vsix`
```powershell
code --install-extension tonal-themes-1.0.0.vsix
```

---

## Build & Package (Generator Template)

To regenerate the theme files from `build.js` and package the extension as a `.vsix`, run:

```powershell
node .\build.js
npx @vscode/vsce package --allow-missing-repository
```

> **Note:** Running `node .\build.js` regenerates `themes/*.json`, `icon.png`, `package.json`, `LICENSE`, `.vscodeignore`, and **overwrites `README.md`** with the minimal auto-generated README template. If you want to keep this full documentation README, back it up or commit it before re-running `build.js`.

---

## Template Architecture & Customization

Every theme in **`build.js`** is defined as a single tuple inside the `palettes` object:

```js
ThemeName: [
  type,     // "dark" | "light"
  bg,       // Editor background hex
  panel,    // Workbench panel / chrome background hex
  fg,       // Primary editor foreground hex
  muted,    // Comments, inactive UI, subtle accents hex
  accent,   // Cursor, focus border, active indicators, operators hex
  keyword,  // Keywords, storage, HTML/JSX tags, ANSI magenta hex
  string,   // Strings, Git added gutter, ANSI green hex
  fn,       // Functions, properties, Git modified gutter, ANSI blue hex
  typ,      // Types, classes, attributes, ANSI yellow hex
  num,      // Numbers, constants, parameters hex
  err,      // Errors, invalid syntax, Git deleted, ANSI red hex
  style,    // Optional space-separated mode flags: "bordered" | "split" | "minimal"
]
```

### Architectural Style Modes

| Mode Flag | Effect |
| :--- | :--- |
| `bordered` | Renders crisp architectural borders (`muted + "45"` alpha) across the sidebar, activity bar, status bar, title bar, panel, editor groups, and tabs. Default is borderless (`#00000000`). |
| `split` | For `light` themes only: pairs the light editor surface with dark IDE chrome (`#14161a` background, `#e6e8ee` foreground, `#7e8596` muted). |
| `minimal` | Low-noise editorial syntax highlighting: keywords & tags use `fg` (bold), comments use `accent` (italic), operators & attributes use `muted`, and parameters use `fg` (italic). |

### Brand & Icon Palette

The procedurally generated `icon.png` (256×256 Swiss dark tile with a 4-swatch geometric grid) uses these exact colors:

| Element | Hex Code | RGB |
| :--- | :---: | :---: |
| Tile Background | `#111318` | `rgb(17, 19, 24)` |
| Architectural Rim | `#2e3444` | `rgb(46, 52, 68)` |
| Top Ivory Bar | `#f2efe9` | `rgb(242, 239, 233)` |
| Left Gold Pillar | `#e5b94c` | `rgb(229, 185, 76)` |
| Center Cyan Pillar | `#38e2c4` | `rgb(56, 226, 196)` |
| Right Coral Pillar | `#e86a58` | `rgb(232, 106, 88)` |

### Split Chrome Palette (`split` mode)

| Role | Hex Code |
| :--- | :---: |
| Chrome Background | `#14161a` |
| Chrome Foreground | `#e6e8ee` |
| Chrome Muted | `#7e8596` |

### Token & Workbench Alpha Suffixes

The generator derives translucent UI states automatically from the base palette hex values:

| Workbench Key | Derived Value |
| :--- | :--- |
| `focusBorder` | `accent + "80"` |
| `editor.selectionBackground` | `accent + "40"` |
| `editor.lineHighlightBackground` | `accent + "10"` |
| `editorLineNumber.foreground` | `muted + "90"` |
| `list.activeSelectionBackground` | `accent + "30"` |
| `list.hoverBackground` | `accent + "18"` |
| `*.border` (`bordered` mode) | `muted + "45"` |
| `*.border` (default) | `#00000000` |
| `button.foreground` / `badge.foreground` | `panel` (dark) / `#ffffff` (light) |

### Optional Rounded UI CSS (`rounded.css`)

The repository also includes [`rounded.css`](./rounded.css) for optional rounded tabs, list rows, buttons, inputs, quick-input, suggest widget, and hover popups (via a custom CSS loader extension).

---

## Complete Color Reference

Every single hex color code defined in the 76 active palettes inside [`build.js`](./build.js).

### Dark Themes (63)

| Theme | BG | Panel | FG | Muted | Accent | Keyword | String | Function | Type | Number | Error |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Tonal Obsidian** | `#0f1117` | `#0a0c10` | `#d6deeb` | `#7b849c` | `#7aa2f7` | `#c792ea` | `#a5e075` | `#6cb6ff` | `#ffcb6b` | `#ff9e64` | `#ff6b7a` |
| **Tonal Dracula** | `#282a36` | `#21222c` | `#f8f8f2` | `#8390bd` | `#bd93f9` | `#ff79c6` | `#f1fa8c` | `#50fa7b` | `#8be9fd` | `#ffb86c` | `#ff6e6e` |
| **Tonal Neon** | `#120e1f` | `#0c0915` | `#f2eeff` | `#8b82b0` | `#ff4fd8` | `#ff4fd8` | `#f9f871` | `#00e5ff` | `#9d8cff` | `#ff9f1c` | `#ff4365` |
| **Tonal Ocean** | `#0b1b2b` | `#071421` | `#d2e4f3` | `#6f8ba6` | `#2ec4f1` | `#5ea8ff` | `#7ee2b8` | `#4fd6ff` | `#b4a7ff` | `#ffb38a` | `#ff6f7d` |
| **Tonal Emerald** | `#0f1a16` | `#0a130f` | `#d7e8de` | `#76948a` | `#34d399` | `#34d399` | `#fcd34d` | `#67e8f9` | `#a7f3a0` | `#fda4af` | `#f87171` |
| **Tonal Sunset** | `#211722` | `#19111a` | `#f5e6e8` | `#a28a99` | `#ff8a65` | `#ff7597` | `#ffd479` | `#ff9e6d` | `#c3a6ff` | `#7fdbca` | `#ff5c5c` |
| **Tonal Mocha** | `#1e1e2e` | `#181825` | `#cdd6f4` | `#8389a8` | `#cba6f7` | `#cba6f7` | `#a6e3a1` | `#89b4fa` | `#f9e2af` | `#fab387` | `#f38ba8` |
| **Tonal Carbon** | `#000000` | `#0a0a0a` | `#e6e6e6` | `#808080` | `#3ddbd9` | `#be95ff` | `#42be65` | `#78a9ff` | `#3ddbd9` | `#ff7eb6` | `#fa4d56` |
| **Tonal TokyoNight** | `#1a1b26` | `#16161e` | `#c0caf5` | `#737aa2` | `#7aa2f7` | `#bb9af7` | `#9ece6a` | `#7aa2f7` | `#2ac3de` | `#ff9e64` | `#f7768e` |
| **Tonal OneDark** | `#282c34` | `#21252b` | `#abb2bf` | `#7f848e` | `#61afef` | `#c678dd` | `#98c379` | `#61afef` | `#e5c07b` | `#d19a66` | `#e06c75` |
| **Tonal Nord** | `#2e3440` | `#272c36` | `#d8dee9` | `#8691a8` | `#88c0d0` | `#81a1c1` | `#a3be8c` | `#88c0d0` | `#8fbcbb` | `#b48ead` | `#bf616a` |
| **Tonal Gruvbox** | `#282828` | `#1d2021` | `#ebdbb2` | `#928374` | `#fabd2f` | `#fb4934` | `#b8bb26` | `#8ec07c` | `#fabd2f` | `#d3869b` | `#fb4934` |
| **Tonal RosePine** | `#191724` | `#1f1d2e` | `#e0def4` | `#817c9c` | `#c4a7e7` | `#569fba` | `#f6c177` | `#ebbcba` | `#9ccfd8` | `#c4a7e7` | `#eb6f92` |
| **Tonal Monokai** | `#272822` | `#1e1f1c` | `#f8f8f2` | `#90908a` | `#a6e22e` | `#f92672` | `#e6db74` | `#a6e22e` | `#66d9ef` | `#ae81ff` | `#f44747` |
| **Tonal NightOwl** | `#011627` | `#010e1a` | `#d6deeb` | `#637777` | `#82aaff` | `#c792ea` | `#ecc48d` | `#82aaff` | `#ffcb8b` | `#f78c6c` | `#ef5350` |
| **Tonal Galaxy** | `#13111f` | `#0e0c18` | `#e4e0fb` | `#7f79a3` | `#8b7cff` | `#b18cff` | `#8ce8c3` | `#6ec8ff` | `#ffd27a` | `#ff9bb3` | `#ff6685` |
| **Tonal Cyber** | `#0a0f14` | `#06090d` | `#d5f5f0` | `#668a91` | `#00ffc6` | `#ff3d81` | `#faff69` | `#00ffc6` | `#4cc9ff` | `#ffa14a` | `#ff3864` |
| **Tonal Cherry** | `#1f1318` | `#170d11` | `#f6e4ea` | `#9d7f89` | `#ff6392` | `#ff6392` | `#ffc9a3` | `#ff9ecb` | `#b8a1ff` | `#7ee0c3` | `#ff4d5e` |
| **Tonal Gold** | `#17150f` | `#100f0a` | `#eee6d3` | `#8c8470` | `#e8b84a` | `#e8b84a` | `#b9c97a` | `#f2d58a` | `#86c5b8` | `#e89a6b` | `#ef6b5e` |
| **Tonal Arctic** | `#111820` | `#0b1117` | `#e3eef7` | `#73889b` | `#8bd5ff` | `#8bd5ff` | `#b8f2d0` | `#c3b5ff` | `#7ce8e0` | `#ffc2a1` | `#ff7a85` |
| **Tonal Lava** | `#1a1110` | `#120b0a` | `#f3e3df` | `#93807b` | `#ff6a3d` | `#ff6a3d` | `#ffc857` | `#ff9770` | `#6fd3c7` | `#f49ac2` | `#ff4040` |
| **Tonal Graphite** | `#1c1c1f` | `#151517` | `#dcdce0` | `#84848c` | `#a5b4fc` | `#a5b4fc` | `#a7d8b0` | `#93c5fd` | `#d8c4f0` | `#f0b990` | `#f28b82` |
| **Tonal Synthwave** | `#262335` | `#1e1b29` | `#f4eeff` | `#848bbd` | `#ff7edb` | `#fede5d` | `#ff8b39` | `#36f9f6` | `#fe4450` | `#f97e72` | `#fe4450` |
| **Tonal Matrix** | `#080f0a` | `#040906` | `#c8ffd4` | `#4d7a58` | `#00ff66` | `#00ff66` | `#a8ff78` | `#39e58c` | `#66ffd9` | `#d4ff66` | `#ff4d5a` |
| **Tonal Royal** | `#14142b` | `#0e0e21` | `#e8e6ff` | `#8381ad` | `#ffd166` | `#a78bfa` | `#ffd166` | `#60a5fa` | `#f0abfc` | `#5eead4` | `#fb7185` |
| **Tonal Aqua** | `#06201f` | `#031716` | `#d9f5f2` | `#6b9995` | `#2dd4bf` | `#38bdf8` | `#bef264` | `#2dd4bf` | `#fde68a` | `#fdba74` | `#fb7185` |
| **Tonal Candy** | `#1d1a27` | `#15131d` | `#f5f1ff` | `#8d87a8` | `#ff9ce3` | `#ff9ce3` | `#a8ffcb` | `#8fd3ff` | `#ffe59e` | `#ffb38f` | `#ff7a93` |
| **Tonal Electric** | `#080a1a` | `#050612` | `#e5e9ff` | `#737aa8` | `#4d7cff` | `#4d7cff` | `#00f5a0` | `#00d9ff` | `#d67bff` | `#ffd23f` | `#ff476f` |
| **Tonal Coffee** | `#1f1a17` | `#171310` | `#e9ddd0` | `#948375` | `#d4a373` | `#d4a373` | `#a3b18a` | `#e9c46a` | `#8ab6b0` | `#e76f51` | `#ef5d5d` |
| **Tonal Plum** | `#221628` | `#1a101f` | `#efe3f5` | `#96829f` | `#d77bff` | `#d77bff` | `#f7c873` | `#ff8fb8` | `#86d9e8` | `#a8e6a1` | `#ff6b7d` |
| **Tonal Steel** | `#17202a` | `#11181f` | `#dbe4ec` | `#7b8c9c` | `#5dade2` | `#5dade2` | `#a9dfbf` | `#f8c471` | `#c39bd3` | `#f1948a` | `#ff6f61` |
| **Tonal Volcano** | `#0d0d0d` | `#060606` | `#eeeeee` | `#858585` | `#ff4d00` | `#ff4d00` | `#ffb000` | `#ff7a59` | `#ffd9a0` | `#ff8fa3` | `#ff3333` |
| **Tonal Peacock** | `#101c26` | `#0a141c` | `#e0eef0` | `#738e99` | `#00c2a8` | `#e879f9` | `#facc15` | `#00c2a8` | `#60a5fa` | `#fb923c` | `#f87171` |
| **Tonal Pastel** | `#242430` | `#1c1c26` | `#e6e6f0` | `#9494ac` | `#b5c7ff` | `#d9b8ff` | `#c4edc0` | `#b5c7ff` | `#ffe3ae` | `#ffc4ac` | `#ff9aa8` |
| **Tonal Kanagawa** | `#1f1f28` | `#16161d` | `#dcd7ba` | `#727169` | `#7e9cd8` | `#957fb8` | `#98bb6c` | `#7e9cd8` | `#7aa89f` | `#d27e99` | `#e82424` |
| **Tonal Everforest** | `#2d353b` | `#232a2e` | `#d3c6aa` | `#859289` | `#a7c080` | `#e67e80` | `#a7c080` | `#83c092` | `#dbbc7f` | `#d699b6` | `#e67e80` |
| **Tonal AyuMirage** | `#1f2430` | `#171b24` | `#cccac2` | `#707a8c` | `#ffcc66` | `#ffad66` | `#d5ff80` | `#ffd173` | `#73d0ff` | `#dfbfff` | `#f28779` |
| **Tonal SolarizedDark** | `#002b36` | `#00212b` | `#93a1a1` | `#657b83` | `#268bd2` | `#859900` | `#2aa198` | `#268bd2` | `#b58900` | `#d33682` | `#dc322f` |
| **Tonal Cobalt** | `#193549` | `#122738` | `#ffffff` | `#7597b5` | `#ffc600` | `#ff9d00` | `#a5ff90` | `#ffc600` | `#80ffbb` | `#ff628c` | `#ff0088` |
| **Tonal Horizon** | `#1c1e26` | `#16161c` | `#d5d8da` | `#6c6f93` | `#e95678` | `#b877db` | `#fab795` | `#25b0bc` | `#fac29a` | `#f09483` | `#f43e5c` |
| **Tonal Palenight** | `#292d3e` | `#202331` | `#bfc7d5` | `#676e95` | `#c792ea` | `#c792ea` | `#c3e88d` | `#82aaff` | `#ffcb6b` | `#f78c6c` | `#ff5370` |
| **Tonal Vesper** | `#101010` | `#0a0a0a` | `#f2f2f2` | `#7e7e7e` | `#ffc799` | `#a8a8a8` | `#99ffe4` | `#ffc799` | `#d4bfff` | `#ffb47a` | `#ff8080` |
| **Tonal Poimandres** | `#1b1e28` | `#151720` | `#e4f0fb` | `#767c9d` | `#5de4c7` | `#add7ff` | `#5de4c7` | `#89ddff` | `#91b4d5` | `#fae4fc` | `#d0679d` |
| **Tonal Amethyst** | `#171124` | `#110c1c` | `#ece6fa` | `#887ca8` | `#b57bff` | `#d291ff` | `#8de8c7` | `#7cc4ff` | `#ffd180` | `#ff9ac1` | `#ff6680` |
| **Tonal Copper** | `#1c1614` | `#140f0e` | `#efe5dc` | `#8f7e74` | `#d98a5f` | `#e07a5f` | `#b5c989` | `#f2b880` | `#76c4b8` | `#e5989b` | `#ef5b5b` |
| **Tonal Matcha** | `#181d18` | `#111511` | `#e2eadc` | `#7d8c78` | `#98c97b` | `#b8d982` | `#e8d284` | `#7fd4b8` | `#c5b4e3` | `#f2a68d` | `#e86a6a` |
| **Tonal Sakura** | `#1c1824` | `#14111b` | `#f7ecf2` | `#968599` | `#ff9ebb` | `#ff85a9` | `#ffe0a3` | `#a8d8ff` | `#d4b3ff` | `#8ee6c8` | `#ff5c77` |
| **Tonal Crimson** | `#1b1014` | `#130a0d` | `#f5e4e8` | `#967680` | `#ff4d6d` | `#ff4d6d` | `#ffd180` | `#ff8fa3` | `#8ecae6` | `#c792ea` | `#ff2a4b` |
| **Tonal Desert** | `#221b17` | `#191310` | `#f2e5d5` | `#998778` | `#e8985e` | `#e07b53` | `#c8c97a` | `#f0b67f` | `#7ec4b6` | `#d896b8` | `#e85d5d` |
| **Tonal Amber** | `#14110b` | `#0d0b07` | `#ffdf9e` | `#8f784d` | `#ffb000` | `#ffb000` | `#ffd966` | `#ff9933` | `#e6c27a` | `#ff7733` | `#ff4d4d` |
| **Tonal Abyss** | `#060d18` | `#030810` | `#d4e6f9` | `#5c7694` | `#38bdf8` | `#818cf8` | `#5eead4` | `#38bdf8` | `#a5f3fc` | `#f472b6` | `#fb7185` |
| **Tonal Vapor** | `#1a132b` | `#130d21` | `#f3eaff` | `#8978b5` | `#ff6ad5` | `#ff6ad5` | `#94d0ff` | `#01cdfe` | `#b967ff` | `#fffb96` | `#ff5376` |
| **Tonal Kintsugi** | `#121113` | `#0c0b0d` | `#e6e2da` | `#78736c` | `#e5b94c` | `#e5b94c` | `#b8b09c` | `#f3d88b` | `#c87a5e` | `#d49b6a` | `#e05a52` |
| **Tonal Blueprint** | `#0a1f3d` | `#07162c` | `#eef6ff` | `#6b8db5` | `#4ce0ff` | `#4ce0ff` | `#a8e6ff` | `#ffffff` | `#ffd166` | `#80c4ff` | `#ff6b6b` |
| **Tonal Oscilloscope** | `#081210` | `#050b0a` | `#d4f5ea` | `#4d786a` | `#36f5b0` | `#36f5b0` | `#9bf2cf` | `#5ce1e6` | `#f5b841` | `#e68a5c` | `#ff5263` |
| **Tonal Cockpit** | `#0d110f` | `#080b0a` | `#cfd8d3` | `#64736b` | `#ffa62b` | `#ffa62b` | `#7bd389` | `#3bd1c8` | `#c2d48c` | `#ff7f50` | `#ff3b30` |
| **Tonal Cassette** | `#1b1918` | `#131110` | `#f0e7da` | `#8a7f74` | `#ff5c6c` | `#ff5c6c` | `#f2c96b` | `#5db7de` | `#9ed9b4` | `#ff9966` | `#ff3b4e` |
| **Tonal Terracotta** | `#1e1512` | `#150e0c` | `#f0e0d4` | `#8f786d` | `#e57350` | `#e57350` | `#c9c47a` | `#f0a96e` | `#68b8c4` | `#d98ca8` | `#e84a4a` |
| **Tonal Saffron** | `#14131c` | `#0e0d14` | `#f3ebd9` | `#7e7a8c` | `#f4b942` | `#e87a90` | `#7cc48e` | `#f4b942` | `#75b9d9` | `#f28f52` | `#ef4f5e` |
| **Tonal MossStone** | `#151918` | `#0f1211` | `#dce3de` | `#717d78` | `#9cc97f` | `#9cc97f` | `#d6c982` | `#7bb4cc` | `#b9a3d6` | `#e38d73` | `#e06060` |
| **Tonal VoltBrutal** | `#111210` | `#0a0b09` | `#f0f2ec` | `#777c70` | `#ccff00` | `#ccff00` | `#99f5d0` | `#ffffff` | `#b39dff` | `#ff6b35` | `#ff3b5c` |
| **Tonal VelvetNocturne** | `#170e1b` | `#100913` | `#f3e8ee` | `#85708c` | `#e6c27a` | `#e8879b` | `#7ec9b5` | `#e6c27a` | `#b59ae8` | `#f0a070` | `#ff4f6d` |
| **Tonal Biolume** | `#050912` | `#03060c` | `#dbf4ff` | `#55718f` | `#00e5c3` | `#a78bfa` | `#6ee7b7` | `#00e5c3` | `#60c5ff` | `#ff6e91` | `#ff4769` |

### Light Themes (13)

| Theme | BG | Panel | FG | Muted | Accent | Keyword | String | Function | Type | Number | Error |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Tonal Latte** | `#eff1f5` | `#e6e9ef` | `#4c4f69` | `#7c7f93` | `#8839ef` | `#8839ef` | `#40a02b` | `#1e66f5` | `#df8e1d` | `#fe640b` | `#d20f39` |
| **Tonal Daylight** | `#ffffff` | `#f4f6f8` | `#24292f` | `#6e7781` | `#0969da` | `#cf222e` | `#0a3069` | `#8250df` | `#953800` | `#0550ae` | `#d1242f` |
| **Tonal Paper** | `#f7f5f0` | `#ede9e0` | `#2c2b28` | `#78736a` | `#3d6b99` | `#8c3b5a` | `#4a7a42` | `#2b5f8a` | `#9c6b1e` | `#a84a28` | `#c23636` |
| **Tonal RosePineDawn** | `#faf4ed` | `#f2e9e1` | `#575279` | `#797593` | `#907aa9` | `#286983` | `#ea9d34` | `#d7827e` | `#56949f` | `#907aa9` | `#b4637a` |
| **Tonal SolarizedLight** | `#fdf6e3` | `#eee8d5` | `#586e75` | `#839496` | `#268bd2` | `#859900` | `#2aa198` | `#268bd2` | `#b58900` | `#d33682` | `#dc322f` |
| **Tonal GruvboxLight** | `#fbf1c7` | `#ebdbb2` | `#3c3836` | `#7c6f64` | `#d65d0e` | `#9d0006` | `#79740e` | `#427b58` | `#b57614` | `#8f3f71` | `#cc241d` |
| **Tonal Snow** | `#f4f7fb` | `#e8eef5` | `#2e3440` | `#6c7a8e` | `#4c78a8` | `#5e81ac` | `#4f8a5b` | `#3b6ea5` | `#2d8a8a` | `#8f5b99` | `#bf4953` |
| **Tonal SageLight** | `#f3f6f2` | `#e7ede5` | `#2b362c` | `#6b7c6d` | `#3a7d5c` | `#2d6a4f` | `#8a6d1d` | `#2c6e8a` | `#6e5699` | `#b85d3b` | `#c43c4b` |
| **Tonal SwissInk** | `#f4f3ee` | `#e8e6df` | `#191918` | `#706e67` | `#d6361f` | `#d6361f` | `#3f5e4d` | `#191918` | `#57554f` | `#a64b2a` | `#b81d13` |
| **Tonal EInk** | `#e7e5dd` | `#dbd8ce` | `#1c1c1a` | `#6e6b63` | `#9e4b1a` | `#1c1c1a` | `#4a5d4e` | `#3d3b36` | `#7a5c3a` | `#9e4b1a` | `#a62b2b` |
| **Tonal Dieter** | `#e9e8e3` | `#dcdbd4` | `#1a1a1a` | `#6b6a64` | `#d94e07` | `#d94e07` | `#2e6f56` | `#234e70` | `#595852` | `#9e5c1a` | `#c42b2b` |
| **Tonal Porcelain** | `#f6f3eb` | `#eae5d8` | `#262925` | `#737065` | `#3f6e43` | `#8a3b62` | `#3f6e43` | `#2b5c6e` | `#a87014` | `#b04c2c` | `#b82e2e` |
| **Tonal KleinGallery** | `#fafbff` | `#eef1f8` | `#12182b` | `#64708a` | `#1d4ed8` | `#1d4ed8` | `#127359` | `#5b32b8` | `#9a6312` | `#cf2323` | `#b8142c` |

---

## Project Structure

```text
tonal-themes/
├── themes/          # Generated VS Code theme JSON files
├── build.js         # Zero-dependency palette template & extension generator
├── icon.png         # Procedurally generated 256×256 extension logo
├── package.json     # VS Code extension manifest
├── rounded.css      # Optional rounded UI stylesheet
├── .vscodeignore    # Packaging exclusions for vsce
├── .gitignore       # Git exclusions
├── LICENSE          # MIT License
└── README.md        # Documentation & full color code reference
```

---

## Author & License

Created by **Muzammil Ahmed Khan**. Licensed under the [MIT License](./LICENSE).
