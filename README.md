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

## Inside the hardware lab

| Project | What I worked on |
| --- | --- |
| Allen &amp; Heath · Quad Cortex | Explored how audio software behaves on emulated hardware in QEMU. |
| Quad Cortex USB | Studied how the guitar processor communicates with a computer over USB. |
| Dark Project | Investigated the USB commands that control the keyboard’s RGB backlight. |
| [AiFit BLE](https://github.com/extreamer-lynx/ble-aicare-weigth) | Built a direct Bluetooth connection to RZTK scales to read live weight, body composition and measurement history. |
| [Art-Net Snake](https://github.com/extreamer-lynx/artnet-snake) | Wrote a Python game that treats eight RGB matrices as one playing field. |
| The Dumb Button | Built a two-button lighting cue that points the audience toward the merch stand. |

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
