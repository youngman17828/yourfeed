"use strict";

const platforms = {
  youtube: {
    name: "YouTube preview", titleLabel: "Video title", title: "Your video title",
    creator: true, description: "Long-form feed · 16:9 thumbnails",
    layouts: [["Desktop", "desktop"], ["Mobile", "mobile"]],
    headings: ["Home feed", "Mobile home feed"],
    samples: [
      { title: "How to never procrastinate", author: "Henry Grey Earls", stats: "3.9M views", image: "./assets/samples/procrastination.jpg" },
      { title: "$250,000 Hunger Games In Real Life", author: "MrBeast", stats: "113M views", image: "./assets/samples/hunger-games.jpg" },
      { title: "I Stranded 100 People In The Wilderness For $250,000", author: "MrBeast", stats: "209M views", image: "./assets/samples/wilderness.jpg" },
      { title: "Letting 13,274 strangers make a presentation", stats: "1.2M views", image: "./assets/samples/presentation.jpg" },
      { title: "The Linux Experience", stats: "4.7M views", image: "./assets/samples/linux.jpg" },
      { title: "november 2026", author: "kimchi", stats: "1.5M views", image: "./assets/samples/quiet-road.jpg" },
      { title: "The Origin of the Cyclops", stats: "116K views", image: "./assets/samples/cyclops.jpg" },
      { title: "Starting a $23 Business in China", author: "XiaoLin", stats: "465K views", image: "./assets/samples/startup.jpg" },
      { title: "I Dressed Like a 1950s Man for a Week, Here's What Happened", author: "Buff Dudes", stats: "16M views", image: "./assets/samples/retro-style.jpg" },
      { title: "this guy tried flexing his fake limited on me", author: "rustynickle40", stats: "311K views", image: "./assets/samples/limited.jpg" },
      { title: "22 Miles (35 km) in a Blizzard Without a Tent - Solo Camping in Survival Shelters", author: "Outdoor Boys", stats: "33M views", image: "./assets/samples/blizzard.jpg" },
      { title: "What Happened to Bandicam", author: "joepkg", stats: "348K views", image: "./assets/samples/bandicam.jpg" },
      { title: "macbook neo review but i respect your time", author: "Matthew Cottrell", stats: "8.7M views", image: "./assets/samples/macbook.jpg" },
    ],
  },
  shorts: {
    name: "YouTube Shorts preview", titleLabel: "Short title", title: "Your Short title",
    description: "Shorts grid · 9:16 thumbnails",
    layouts: [["Desktop", "desktop"], ["Mobile", "mobile"]],
    headings: ["Shorts shelf", "Mobile Shorts grid"],
    samples: [
      { title: "MrBeast's Best Advice For New YouTube Creators", stats: "18M views", image: "./assets/samples/creator-advice.jpg" },
      { title: "Speed Bought the rarest hat on Roblox", stats: "4.4M views", image: "./assets/samples/rare-hat.jpg" },
      { title: "Muscle vs. Confidence", stats: "63K views", image: "./assets/samples/confidence.jpg" },
      { title: "It’s time to switch from ChatGPT…", stats: "11M views", image: "./assets/samples/switch.jpg" },
      { title: "Gym", stats: "1.6M views", image: "./assets/samples/gym.jpg" },
      { title: "Why do some products FEEL more premium?", stats: "254K views", image: "./assets/samples/hardware.jpg" },
      { title: "THIS IS MY PEAK 😭…", stats: "3.3M views", image: "./assets/samples/peak.jpg" },
      { title: "I won first place in a special Claude hackathon in NYC", stats: "265K views", image: "./assets/samples/hackathon.jpg" },
      { title: "These Lying Game Devs Forced Dani to Respond", stats: "6.7M views", image: "./assets/samples/game-devs.jpg" },
    ],
  },
  roblox: {
    name: "Roblox preview", titleLabel: "Experience title", title: "Your experience",
    layouts: [["Home tile", "grid"], ["Small icon", "square"]],
    headings: ["Recommendations", "Recently played"],
    samples: [
      { title: "Lava Leap", art: "Lava Leap", stats: "93% liked · 2.4K playing" },
      { title: "Skybound Islands", art: "Skybound", stats: "88% liked · 580 playing" },
      { title: "Neon Outpost", art: "Neon Outpost", stats: "96% liked · 9.1K playing" },
      { title: "Blockside Rally", art: "Rally", stats: "91% liked · 1.2K playing" },
      { title: "Moonrise Market", art: "Moonrise", stats: "89% liked · 620 playing" },
      { title: "Cloud Castle", art: "Cloud Castle", stats: "94% liked · 320 playing" },
      { title: "The Lost Arcade", art: "Lost Arcade", stats: "92% liked · 910 playing" },
    ],
  },
};

function pickSamples(samples, count) {
  const pool = [...samples];
  for (let index = 0; index < count; index++) {
    const pick = index + Math.floor(Math.random() * (pool.length - index));
    [pool[index], pool[pick]] = [pool[pick], pool[index]];
  }
  return pool.slice(0, count);
}

const sessionSamples = {
  youtube: pickSamples(platforms.youtube.samples, 5),
  shorts: pickSamples(platforms.shorts.samples, 5),
  roblox: platforms.roblox.samples,
};

const platformButtons = [...document.querySelectorAll("[data-platform]")];
const viewButtons = [...document.querySelectorAll("[data-view]")];
const themeButtons = [...document.querySelectorAll("[data-theme-choice]")];
const imageInput = document.querySelector("#image-input");
const imageAction = document.querySelector("#image-action");
const imageDescription = document.querySelector("#image-description");
const imageFeedback = document.querySelector("#image-feedback");
const dropZone = document.querySelector("#drop-zone");
const clearImage = document.querySelector("#clear-image");
const titleInput = document.querySelector("#item-title");
const creatorInput = document.querySelector("#creator-name");
const feed = document.querySelector("#feed-grid");
const frame = document.querySelector("#preview-frame");
const cardTemplate = document.querySelector("#card-template");
const drafts = {};
const defaultDevice = matchMedia("(max-width: 720px)").matches ? 1 : 0;
const views = { youtube: defaultDevice, shorts: defaultDevice, roblox: 0 };
let platform = "youtube";
let image = null;
let imageRequest = 0;

function setTheme(theme) {
  if (theme === "system") {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = theme;
  }
  for (const button of themeButtons) button.setAttribute("aria-pressed", button.dataset.themeChoice === theme);
}

for (const button of themeButtons) {
  button.addEventListener("click", () => {
    const theme = button.dataset.themeChoice;
    setTheme(theme);
    try { localStorage.setItem("thumbcheck-theme", theme); } catch { /* The theme still works for this visit. */ }
  });
}

let savedTheme = "system";
try { savedTheme = localStorage.getItem("thumbcheck-theme") || "system"; } catch { /* Use the system theme. */ }
setTheme(["light", "dark"].includes(savedTheme) ? savedTheme : "system");

function cardFor(data, index) {
  const card = cardTemplate.content.firstElementChild.cloneNode(true);
  const thumbnail = card.querySelector(".thumbnail");
  const photo = card.querySelector("img");
  const caption = card.querySelector(".art-caption");
  const overlay = card.querySelector(".card-overlay");
  const avatar = card.querySelector(".avatar");
  const author = card.querySelector(".card-author");
  const imageSource = index === 0 ? image?.url : data.image;

  if (!imageSource) photo.remove();
  caption.hidden = Boolean(imageSource) || index === 0;
  if (imageSource) {
    photo.src = imageSource;
    photo.alt = index === 0 ? "Your thumbnail" : "";
    photo.loading = index > 2 ? "lazy" : "eager";
  } else if (index === 0) {
    thumbnail.classList.add("empty");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Add image";
    button.addEventListener("click", () => imageInput.click());
    thumbnail.append(button);
  } else {
    thumbnail.classList.add("placeholder");
    thumbnail.dataset.art = ((index - 1) % 5) + 1;
    caption.textContent = data.art;
  }

  overlay.textContent = data.duration || "";
  overlay.hidden = !data.duration || (!imageSource && index === 0);
  author.textContent = data.author || "";
  author.hidden = !data.author;
  avatar.hidden = !data.author;
  card.querySelector(".card-stats").textContent = data.stats;
  card.querySelector("h4").textContent = data.title;
  return card;
}

function updateDraft() {
  const title = titleInput.value.trim() || platforms[platform].title;
  const creator = creatorInput.value.trim() || "Your channel";
  const first = feed.firstElementChild;
  first.querySelector("h4").textContent = title;
  if (platform === "youtube") {
    first.querySelector(".card-author").textContent = creator;
    first.querySelector(".avatar").textContent = Array.from(creator)[0].toUpperCase();
  }
}

function render() {
  const config = platforms[platform];
  const view = views[platform];
  const mobile = platform !== "roblox" && view === 1;
  const icon = platform === "roblox" && view === 1;
  const userCard = {
    title: config.title,
    author: config.creator ? "Your channel" : "",
    stats: { youtube: "1.2K views · 1 hour ago", shorts: "1.2K views", roblox: "95% liked · 1.2K playing" }[platform],
    duration: config.creator ? "10:24" : "",
  };

  for (const button of platformButtons) button.setAttribute("aria-pressed", button.dataset.platform === platform);
  for (const [index, button] of viewButtons.entries()) {
    const [label, symbol] = config.layouts[index];
    button.querySelector("span").textContent = label;
    button.querySelector("use").setAttribute("href", "#" + symbol);
    button.setAttribute("aria-pressed", view === index);
  }

  document.querySelector("#preview-title").textContent = config.name;
  document.querySelector("#preview-detail").textContent = config.description || (icon ? "Small game icons · 1:1" : "Homepage recommendations · 16:9 tiles");
  document.querySelector("#feed-title").textContent = config.headings[view];
  document.querySelector("#title-label").textContent = config.titleLabel;
  document.querySelector("#creator-field").hidden = !config.creator;
  frame.classList.toggle("mobile", mobile);
  const formatClass = { youtube: "", shorts: "shorts-grid", roblox: icon ? "icons-grid" : "roblox-grid" }[platform];
  feed.className = "feed-grid " + formatClass;
  feed.replaceChildren(...[userCard, ...sessionSamples[platform]].map((data, index) => {
    const card = cardFor(data, index);
    if (data.author) card.querySelector(".avatar").textContent = Array.from(data.author)[0];
    return card;
  }));
  updateDraft();
}

function showImageFeedback(message) {
  imageFeedback.textContent = message;
  imageFeedback.hidden = !message;
}

function updateImageControls() {
  imageAction.textContent = image ? "Replace image" : "Choose an image";
  imageDescription.textContent = "or drag it here";
  clearImage.hidden = !image;
  showImageFeedback(image?.name || "");
  render();
}

async function loadImage(file) {
  if (!file) return;
  const request = ++imageRequest;
  const url = URL.createObjectURL(file);
  const candidate = new Image();
  candidate.src = url;
  try {
    await candidate.decode();
  } catch {
    URL.revokeObjectURL(url);
    if (request === imageRequest) showImageFeedback("This file couldn’t be opened. Try a JPG, PNG, GIF or WebP.");
    return;
  }

  if (request !== imageRequest) {
    URL.revokeObjectURL(url);
    return;
  }
  if (image) URL.revokeObjectURL(image.url);
  image = { url, name: file.name };
  updateImageControls();
}

imageInput.addEventListener("change", () => {
  loadImage(imageInput.files[0]);
  imageInput.value = "";
});

dropZone.addEventListener("dragover", (event) => {
  event.preventDefault();
  event.dataTransfer.dropEffect = "copy";
  dropZone.classList.add("dragging");
});
dropZone.addEventListener("dragleave", (event) => {
  if (!dropZone.contains(event.relatedTarget)) dropZone.classList.remove("dragging");
});
dropZone.addEventListener("drop", (event) => {
  event.preventDefault();
  dropZone.classList.remove("dragging");
  loadImage(event.dataTransfer.files[0]);
});

clearImage.addEventListener("click", () => {
  imageRequest++;
  URL.revokeObjectURL(image.url);
  image = null;
  updateImageControls();
  imageInput.focus();
});

for (const button of platformButtons) {
  button.addEventListener("click", () => {
    drafts[platform] = titleInput.value;
    platform = button.dataset.platform;
    titleInput.value = drafts[platform] || "";
    render();
  });
}

for (const button of viewButtons) {
  button.addEventListener("click", () => {
    views[platform] = Number(button.dataset.view);
    render();
  });
}

titleInput.addEventListener("input", updateDraft);
creatorInput.addEventListener("input", updateDraft);
render();
