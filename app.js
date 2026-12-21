const $ = (selector) => document.querySelector(selector);
const storage = {
  get(key) {
    try {
      return localStorage.getItem("vf-" + key);
    } catch {}
  },
  set(key, value) {
    try {
      localStorage.setItem("vf-" + key, value);
    } catch {}
  },
};
async function dictionary() {
  if (location.protocol !== "file:") {
    try {
      const result = await fetch("./locales.json");
      if (result.ok) return await result.json();
    } catch {}
  }
  // Local files can't use fetch in most browsers.
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "offline-locales.js";
    script.onload = () => resolve(window.offlineLocales);
    script.onerror = reject;
    document.head.append(script);
  });
}
const root = document.documentElement;
const dialog = $("dialog");
const bubble = $(".bubble");
const statusText = $("[role=status]");
const moon = $("#theme").innerHTML;
function theme(dark) {
  root.classList.toggle("dark", dark);
  $("#theme").setAttribute("aria-pressed", dark);
  $("#theme").innerHTML = dark
    ? '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></svg>'
    : moon;
}
theme(storage.get("theme") !== "light");
$("#theme").onclick = () => {
  const dark = !root.classList.contains("dark");
  theme(dark);
  storage.set("theme", dark ? "dark" : "light");
};
// First day of commercial development, in local calendar time.
const careerStart = new Date(2020, 11, 21);
function experience(now, lang) {
  const elapsed = Math.max(
    0,
    (now.getFullYear() - careerStart.getFullYear()) * 12 +
      now.getMonth() -
      careerStart.getMonth() -
      (now.getDate() < careerStart.getDate() ? 1 : 0),
  );
  const years = Math.floor(elapsed / 12),
    months = elapsed % 12;
  const format = (value, unit) =>
    new Intl.NumberFormat(lang, {
      style: "unit",
      unit,
      unitDisplay: "long",
    }).format(value);
  return [
    years && format(years, "year"),
    (months || !years) && format(months, "month"),
  ]
    .filter(Boolean)
    .join(" ");
}
function updateExperience() {
  $("#tenure").textContent = experience(new Date(), root.lang);
}
function scheduleMidnight() {
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);
  setTimeout(
    () => {
      updateExperience();
      scheduleMidnight();
    },
    midnight.getTime() - Date.now() + 100,
  );
}
scheduleMidnight();
document.addEventListener("visibilitychange", updateExperience);
let t;
const localizedControls = [$("#lang"), $(".art"), $("#copy")];
localizedControls.forEach((button) => (button.disabled = true));
dictionary().then((locales) => {
  function language(lang) {
    root.lang = lang;
    updateExperience();
    t = locales[lang];
    bubble.textContent = statusText.textContent = "";
    document
      .querySelectorAll("[data-t]")
      .forEach((el) => (el.textContent = t[el.dataset.t]));
    document
      .querySelectorAll("[data-label]")
      .forEach((el) => el.setAttribute("aria-label", t[el.dataset.label]));
    $("meta[name=description]").content = t.description;
  }
  language(storage.get("language") === "uk" ? "uk" : "en");
  localizedControls.forEach((button) => (button.disabled = false));
  $("#lang").onclick = () => {
    language(root.lang === "en" ? "uk" : "en");
    storage.set("language", root.lang);
  };
});
const pair = (name) => [name + "-1.jpg", name + "-2.jpg"];
const projects = [
  [
    "SILbar",
    "silbar",
    "#b3c9de",
    ["SILbar-3.jpg", "SILbar-2.jpg", "SILbar-1.jpg", "SILbar-4.jpg"],
  ],
  [
    "Dora",
    "dora",
    "#2ecc9d",
    ["Dora-1.png", "Dora-2.jpg"],
    ["doraCard", "doraLogin"],
  ],
  ["Re:start", "restart", "#789cff", pair("Re-start")],
  ["OK Trip AI", "trip", "#8784ec", pair("OK-Trip-AI")],
  ["Alongside", "alongside", "#ffab7c", pair("Alongside-world")],
  ["CSS Coin", "cssCoin", "#16d6aa", pair("CSS-Coin")],
];
function bindGallery(button, title, key, files, labels = []) {
  button.disabled = true;
  localizedControls.push(button);
  button.setAttribute("aria-haspopup", "dialog");
  button.onclick = () => {
    dialog.dataset.project = key;
    $("#project-title").textContent = title;
    $("dialog p").textContent = t[key];
    $(".store-link").hidden = key !== "silbar";
    $(".shots").replaceChildren(
      ...files.map((file, i) => {
        const img = new Image();
        img.src = "assets/" + file;
        img.alt = t[labels[i]] || title + " · " + t.screen + " " + (i + 1);
        return img;
      }),
    );
    dialog.showModal();
    dialog.scrollTop = 0;
  };
}
projects.forEach(([title, key, color, files, labels]) => {
  const button = document.createElement("button");
  button.className = "card";
  button.dataset.project = key;
  const images = files
    .slice(0, 2)
    .map((file) => `<img loading="lazy" src="assets/${file}" alt="">`)
    .join("");
  button.style.setProperty("--tint", color);
  button.innerHTML = `<span class="cover" aria-hidden="true">${images}</span><span class="caption">${title}</span><span class="summary" data-t="${key}Summary"></span>`;
  bindGallery(button, title, key, files, labels);
  $(".grid").append(button);
});
bindGallery(
  $(".stageops"),
  "StageOps Rental",
  "stageops",
  ["StageOps.png"],
  ["dashboardImage"],
);
dialog.onclick = (e) => {
  const box = dialog.getBoundingClientRect();
  if (
    e.target === dialog &&
    (e.clientX < box.left ||
      e.clientX > box.right ||
      e.clientY < box.top ||
      e.clientY > box.bottom)
  )
    dialog.close();
};
const nav = $("nav");
function toggleMenu(open) {
  nav.classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", open);
}
$("#menu").onclick = () => toggleMenu(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!e.target.closest("#menu")) toggleMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleMenu(false);
});
let timer;
$(".art").onclick = () => {
  clearTimeout(timer);
  bubble.textContent = t.purr + " ♥";
  timer = setTimeout(() => (bubble.textContent = ""), 1800);
};
$("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($(".email").textContent);
    statusText.textContent = t.copied;
  } catch {
    getSelection().selectAllChildren($(".email"));
    statusText.textContent = t.manual;
  }
  setTimeout(() => (statusText.textContent = ""), 3000);
};

// A quiet synth loop, created only after the listener opts in.
const audio = $("#audio");
let context;
function soundtrack() {
  const ctx = new AudioContext();
  const chords = [
    [50, 57, 61, 66],
    [45, 52, 59, 61],
    [47, 54, 57, 62],
    [43, 50, 57, 59],
  ];
  function note(start, midi, volume, duration) {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + duration * 0.35);
    gain.gain.linearRampToValueAtTime(0, start + duration);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + duration);
  }
  let index = 0;
  let next = ctx.currentTime;
  let wake;
  function queue() {
    if (ctx.state === "closed") return;
    if (next < ctx.currentTime) next = ctx.currentTime;
    while (next < ctx.currentTime + 8) {
      const chord = chords[index++ % chords.length];
      chord.forEach((pitch, i) => note(next + i * 0.15, pitch, 0.025, 9));
      [2, 3, 1, 2].forEach((n, i) =>
        note(next + i * 1.5, chord[n] + 12, 0.014, 2.8),
      );
      next += 6;
    }
    clearTimeout(wake);
    if (ctx.state === "running") wake = setTimeout(queue, 3000);
  }
  ctx.onstatechange = () => {
    audio.setAttribute("aria-pressed", ctx.state === "running");
    if (ctx.state === "running") queue();
  };
  queue();
  return ctx;
}
audio.onclick = async () => {
  if (!context) context = soundtrack();
  if (audio.getAttribute("aria-pressed") === "true") await context.suspend();
  else await context.resume();
  audio.setAttribute("aria-pressed", context.state === "running");
};
if (!window.AudioContext) audio.hidden = true;
for (let i = 0; i < 36; i++) {
  const spark = document.createElement("i");
  spark.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:-${Math.random() * 9}s`;
  $(".dust").append(spark);
}
// A browser-only LED display. Each 5 × 5 tile has its own gutter.
{
  const canvas = $(".console canvas");
  const ctx = canvas.getContext("2d");
  const run = $("#run");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let playing = !reduced.matches;
  let visible = false;
  let head = 30,
    active = false,
    phase = 0,
    frame;
  const route = [];
  const points = [
    [1, 1],
    [9, 1],
    [9, 4],
    [4, 4],
    [4, 7],
    [13, 7],
    [13, 2],
    [18, 2],
    [18, 8],
    [1, 8],
    [1, 1],
  ];
  let [x, y] = points[0];
  for (const [tx, ty] of points.slice(1)) {
    while (x !== tx || y !== ty) {
      route.push([x, y]);
      x += Math.sign(tx - x);
      y += Math.sign(ty - y);
    }
  }
  function dot(x, y, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(
      28 + 36 * x + 20 * Math.floor(x / 5),
      28 + 36 * y + 20 * Math.floor(y / 5),
      14,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }
  function draw() {
    for (let y = 0; y < 10; y++)
      for (let x = 0; x < 20; x++) {
        const arrow = (x + Math.abs((y % 5) - 2) + 5 - phase) % 5 === 3;
        dot(x, y, active && arrow ? "#ffdd71" : "#212c44");
      }
    if (active) return;
    dot(...route[(Math.floor(head / 10) * 10 + 10) % route.length], "#ff5267");
    for (let i = 21; i >= 0; i--) {
      dot(
        ...route[(head - i + route.length) % route.length],
        i === 0 ? "#fff" : `hsl(${154 + i * 3} 96% ${64 - i * 1.4}%)`,
      );
    }
  }
  function schedule() {
    clearInterval(frame);
    $(".console").classList.toggle("active", active);
    run.setAttribute("aria-pressed", playing);
    $("#push").disabled = active;
    $("#reset").disabled = !active;
    draw();
    if (!visible || document.hidden || !playing) return;
    frame = setInterval(
      () => {
        if (active) phase = (phase + 1) % 5;
        else head = (head + 1) % route.length;
        draw();
      },
      active ? 170 : 120,
    );
  }
  run.onclick = () => {
    playing = !playing;
    schedule();
  };
  $("#push").onclick = () => {
    active = true;
    phase = 0;
    schedule();
  };
  $("#reset").onclick = () => {
    active = false;
    schedule();
  };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(canvas);
  document.addEventListener("visibilitychange", schedule);
  schedule();
}
