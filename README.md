<h1 align="center"><img src="icon.svg" width="34" alt=""> xtrmr.dev</h1>

<p align="center">
  <strong>Vladislav Franchuk · Full-Stack &amp; Mobile Engineer</strong><br>
  <a href="https://www.linkedin.com/in/vladislav-franchuk-b1186317b/">LinkedIn</a> ·
  <a href="https://github.com/extreamer-lynx/artnet-snake">Art-Net Snake</a> ·
  <a href="https://github.com/extreamer-lynx/ble-aicare-weigth">AiFit BLE</a>
</p>

![Sunset and aurora above a pixel art city, seen from a developer’s studio](docs/portfolio.png)

The name **xtrmr.dev** comes from my GitHub handle, [@extreamer-lynx](https://github.com/extreamer-lynx).

I build React interfaces, Node.js services and Flutter apps. I also develop AI agents, experiment with TensorFlow and reverse engineer hardware. My commercial development experience dates back to December 2020.

The portfolio opens in **English** and remembers your choice of English or Ukrainian. It runs on HTML, CSS and JavaScript with no external dependencies.

## Two real-time WebGL scenes

- **At the window** — move your pointer to shift the aurora, pause the animation or turn on the Web Audio soundtrack.
- **What I build** — scroll forward or backward through five disciplines, or select one directly. Each step pairs a project example with a new shape made of 9,856 particles. The five forms are generated mathematically and rendered with GLSL shaders.

![Interactive engineering disciplines and a trefoil knot formed from particles](docs/skills.png)

The scenes pause when offscreen and respect reduced motion preferences. The portfolio and lighting demo also work without WebGL.

## Reverse engineering lab

When the documentation runs out, I study how a device communicates with its companion software. These projects range from exploring audio hardware in QEMU to building a standalone BLE client.

| Project | What I worked on |
| --- | --- |
| [AiFit BLE](https://github.com/extreamer-lynx/ble-aicare-weigth) | Reverse engineered AiCare and built a BLE client that reads RZTK measurements and history without the vendor’s app or cloud service. |
| [Dark Project RGB](https://github.com/extreamer-lynx/dark-project-one) | Reverse engineered the KD87A lighting protocol and built a native macOS menu bar app. Tested 13 effects on the wired keyboard. |
| [Allen &amp; Heath dLive](https://github.com/extreamer-lynx/ah-dlive-qemu) | Booted C1500 Surface and MixRack firmware in QEMU, modeled USB startup exchanges and verified local TCP connectivity. |
| Quad Cortex USB | Analyzed request and response patterns between a computer and a guitar processor. |
| [Quad Cortex in QEMU](https://github.com/extreamer-lynx/qc-firmware-qemu) | Ran the CorOS 3.1.0 touchscreen UI on virtual ARM hardware and tested preset navigation and encoder gestures. Audio processing and factory effects remain unavailable. |
| [Art-Net Snake](https://github.com/extreamer-lynx/artnet-snake) | Mapped Python game frames to DMX channels across eight panels, accounting for orientation and RGB channel order. |
| The Dumb Button | Coordinated moving LED arrows and a Vizi Hex Wash to point a concert audience toward the merch stand. |

![Hardware lab showing Snake moving across eight simulated LED panels](docs/lab.png)

**Try the lighting cue.** Open **Лабораторія / Lab** and press **Активувати / Activate**. The snake gives way to moving arrows and a simulated Vizi Hex Wash lights up the merch stand. Press **Скинути / Reset** to bring the snake back. The demo runs entirely in the browser and sends no Art-Net traffic.

## Selected projects

**[SILbar](https://apps.apple.com/ua/app/silbar/id6499045679) and CSS Coin** went from a blank Flutter codebase to two releases in two months. I helped separate shared functionality from each product’s specific features.

**Re:start and Dora** brought different challenges to mobile banking. I adapted onboarding for multiple KYC providers, integrated mobile check deposits and worked on redesigns that put frequently used features within easy reach. At Dora I also occasionally helped the backend team.

**OK Trip AI** paired a Google Maps route planner with multilingual audio guides. I moved heavy calculations into Dart isolates and integrated a text-to-speech API.

**Alongside** is a healthcare app. I moved control of its color palette to the backend and implemented dynamic updates across the mobile interface.

**StageOps Rental** is my personal dashboard for stage equipment rentals. Its invoice editor groups line items by category and previews the bill before the template is saved.

## Run locally

```sh
git clone https://github.com/extreamer-lynx/landing.git
cd landing
```

Open [`index.html`](index.html) from the cloned folder in your browser. No dependencies or build step required.

## Editing translations

Edit the `uk` and `en` dictionaries in [locales.json](locales.json). The hosted site reads this file directly. After editing, run the following command with Node.js to validate the language keys and refresh the offline copy and page metadata.

```sh
node sync-locales.mjs
```

Commit `locales.json`, `offline-locales.js` and `index.html` together. The generated copy lets the site open directly from disk in browsers that restrict local JSON requests.

<details>
<summary>Where to edit the site</summary>

- [index.html](index.html) — page structure and contact links
- [style.css](style.css) — responsive layouts, colors and themes
- [app.js](app.js) — project cards, language switching, experience counter and LED canvas
- [cinema.js](cinema.js) — WebGL rendering, geometry and shaders
- [assets/](assets/) — app screenshots and pixel art
- [docs/](docs/) — README previews

</details>

<p align="center"><em>One last thing — try petting the cat.</em></p>
