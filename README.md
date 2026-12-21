<h1 align="center"><img src="icon.svg" width="34" alt=""> Vladislav Franchuk</h1>

<p align="center">
  <strong>Flutter Developer &amp; Reverse Engineer</strong><br>
  <a href="https://www.linkedin.com/in/vladislav-franchuk-b1186317b/">LinkedIn</a> ·
  <a href="https://github.com/extreamer-lynx/artnet-snake">Art-Net Snake</a> ·
  <a href="https://github.com/extreamer-lynx/ble-aicare-weigth">AiFit BLE</a>
</p>

![Sunset over a pixel art city, with a developer and a cat at the studio window](docs/portfolio.png)

I build mobile apps and reverse engineer the devices on my desk. Sometimes the desk gets a little crowded, so I take over eight stage lighting panels and play Snake.

This is my portfolio in **Ukrainian and English**. The site runs on plain HTML, CSS and JavaScript. It remembers your language and theme between visits. Turn on **Sound** to hear a synth loop generated in the browser with the Web Audio API.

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

## Mobile apps

Open a project card to see screenshots and my role on the team. **Re:start** covers banking, card management and identity verification. **OK Trip AI** features a map-based itinerary planner and multilingual audio guides. **Alongside** and **CSS Coin** round out the collection.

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
- [app.js](app.js) — project cards, language switching and the LED canvas
- [assets/](assets/) — app screenshots and pixel art
- [docs/](docs/) — README previews

</details>

<p align="center"><em>One last thing — try petting the cat.</em></p>
