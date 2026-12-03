"use strict";

const platforms = {
  youtube: {
    label: "YouTube", titleLabel: "Video title", title: "Your video title",
    creator: true, size: "1280 × 720",
    headings: ["Recommended videos", "Recommended videos"],
    samples: [
      { title: "How to never procrastinate", author: "Henry Grey Earls", stats: "3.9M views", image: "./assets/samples/procrastination.jpg" },
      { title: "$250,000 Hunger Games In Real Life", author: "MrBeast", stats: "113M views", video: "q6fgVVmdpgY", image: "./assets/samples/hunger-games.jpg" },
      { title: "I Stranded 100 People In The Wilderness For $250,000", author: "MrBeast", stats: "209M views", video: "6Zy5VLcEbZc", image: "./assets/samples/wilderness.jpg" },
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
      { title: "Cicada 3301: An Internet Mystery", author: "LEMMiNO", stats: "43M views", video: "I2O7blSSzpI", image: "./assets/samples/cicada.jpg" },
      { title: "4th Dimension Explained By A High-School Student", author: "xkcdHatGuy", stats: "61M views", video: "eGguwYPC32I", image: "./assets/samples/fourth-dimension.jpg" },
    ],
  },
  shorts: {
    label: "Shorts", titleLabel: "Short title", title: "Your Short title",
    size: "1080 × 1920",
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
    label: "Roblox", titleLabel: "Experience title", title: "Your experience", size: "1920 × 1080",
    headings: ["Recommended for You"],
  },
};

const robloxTiles = [
  ["bee-swarm", "Bee Swarm Simulator", 96, "55K"],
  ["throw-food", "Throw Food For Animals", 94, "67K"],
  ["twenty-one", "Twenty One", 93, "312"],
  ["draw-me", "Draw Me!", 87, "2.3K"],
  ["fisch", "Fisch", 91, "62K"],
  ["merge-mine", "Merge and Mine!", 92, "2.6K"],
  ["guts-blackpowder", "Guts & Blackpowder", 94, "7K"],
  ["feral", "FERAL", 83, "14K"],
  ["fallen-survival", "Fallen Survival", 85, "1K"],
  ["kontra", "Kontra", 81, "696"],
  ["adopt-me", "Adopt Me!", 86, "531K"],
  ["custom-minigames", "Custom Minigames", 69, "235"],
  ["solo-outfits", "R6 Solo Outfits", 92, "18"],
  ["restaurant-tycoon", "Restaurant Tycoon 3", 95, "5K"],
  ["jujutsu", "Jujutsu Shenanigans", 86, "94K"],
  ["name-them-all", "Name Them All", 81, "8.9K"],
  ["tower-defense", "Tower Defense Simulator", 94, "13K"],
  ["build-a-car", "Build a Car to Go Far", 86, "4.1K"],
  ["typeflo", "typeflo.", 95, "39"],
  ["fling-things", "Fling Things and People", 80, "18K"],
  ["sale-hangout", "Sale Hangout", 86, "174"],
  ["neighbors", "Neighbors", 90, "8.2K"],
  ["flex-music", "flex your music", 79, "350"],
  ["tower-obby", "Vex’s Difficulty Towers", 67, "1.3K"],
  ["niche-outfits", "Niche Archive Outfit Ideas", 82, "9"],
  ["grunge-outfits", "Alternative Grunge Outfits", 89, "7"],
  ["vanta-duo", "Vanta Duo", 81, "14"],
  ["food-baddies", "Throw Food For Baddies", 95, "2.9K"],
  ["czesk-chat", "Czesk-Chat: Spatial Voice", 82, "21"],
  ["vc-podcasts", "[VC] Podcasts 18+", 86, "1.3K"],
  ["glorybound", "GloryBound", 99, "8.5K"],
  ["cosmic-incremental", "Cosmic Incremental", 80, "3.9K"],
  ["the-forge", "The Forge [SKILLS]", 94, "18K"],
  ["prison-life", "Prison Life", 85, "3.9K"],
  ["super-power", "Super Power Training Simulator", 74, "8.1K"],
  ["loomian-legacy", "Loomian Legacy", 92, "2.1K"],
  ["blox-fruits", "Blox Fruits", 92, "372K"],
  ["throw-a-seed", "Throw a Seed", 93, "19K"],
  ["rule-the-globe", "Rule The Globe", 88, "589"],
  ["forest", "99 Nights in the Forest", 91, "148K"],
  ["crazy-8-ball", "CRAZY 8 Ball", 98, "3.8K"],
  ["roworld", "RoWorld [World PvP]", 82, "7.1K"],
  ["project-reboot", "Project Reboot [BETA]", 87],
  ["fearbound", "Fearbound", 74],
  ["symphony", "Symphony Orchestra", 95, "4.2K"],
];

const robloxIcons = [
  ["bloxstrike", "BloxStrike", 94, "5.9K"],
  ["neighbors-icon", "Neighbors", 87, "4.2K"],
  ["lana-obby", "Lana Del Rey Obby", 93, "0"],
  ["battlegrounds", "The Strongest Battlegrounds", 83, "37.4K"],
  ["rochess", "RoChess!", 74, "6.3K"],
  ["blade-ball", "Blade Ball", 93, "13.3K"],
  ["da-hood", "Da Hood", 70, "2.7K"],
  ["mic-up", "MIC UP 18+", 88, "1.3K"],
  ["down-river", "100 Miles Down the River", 95, "34.9K"],
  ["build-a-bakery", "Build a Bakery", 97, "26.2K"],
  ["ghost-driver", "Ghost Driver", 97, "4.4K"],
];

function pickSamples(samples, count) {
  const pool = [...samples];
  for (let index = 0; index < count; index++) {
    const pick = index + Math.floor(Math.random() * (pool.length - index));
    [pool[index], pool[pick]] = [pool[pick], pool[index]];
  }
  return pool.slice(0, count);
}

function robloxSamples(samples, count) {
  return pickSamples(samples, count).map(([file, title, rating, players]) => ({
    title, stats: players ? `${rating}% liked · ${players} playing` : `${rating}% liked`, image: `./assets/samples/roblox/${file}.jpg`,
  }));
}

const feedOrder = {
  youtube: [null, ...pickSamples(platforms.youtube.samples, 5)],
  shorts: [null, ...pickSamples(platforms.shorts.samples, 3)],
  roblox: [null, ...robloxSamples(robloxTiles, 11)],
  continue: [null, ...robloxSamples(robloxIcons, 7)],
};

const platformButtons = [...document.querySelectorAll("[data-platform]")];
const viewButtons = [...document.querySelectorAll("[data-view]")];
const themeButtons = [...document.querySelectorAll("[data-theme-choice]")];
const uploads = {
  image: { choose: "Choose an image", empty: "" },
  icon: { choose: "Choose a game icon", empty: "Uses your thumbnail until you add an icon." },
};
const titleInput = document.querySelector("#item-title");
const creatorInput = document.querySelector("#creator-name");
const feed = document.querySelector("#feed-grid");
const frame = document.querySelector("#preview-frame");
const workspace = document.querySelector("#tester");
const previewScreen = document.querySelector("#preview-screen");
const feedSearch = document.querySelector("#feed-search");
const feedBrand = document.querySelector("#feed-brand");
const feedHome = document.querySelector("#feed-home");
const feedSecondary = document.querySelector("#feed-secondary");
const searchEmpty = document.querySelector("#search-empty");
const gameIconField = document.querySelector("#game-icon-field");
const continueSection = document.querySelector("#continue-section");
const continueGrid = document.querySelector("#continue-grid");
const moveStatus = document.querySelector("#move-status");
const cardTemplate = document.querySelector("#card-template");
const drafts = {};
const defaultDevice = matchMedia("(max-width: 720px)").matches ? 1 : 0;
const views = { youtube: defaultDevice, shorts: defaultDevice, roblox: defaultDevice };
const phoneScroll = {};
let platform = "youtube";
let continueScrollFrame = 0;
let movingGrid = null;
let draggedCard = null;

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

function cardFor(data, isUser, key) {
  const card = cardTemplate.content.firstElementChild.cloneNode(true);
  const thumbnail = card.querySelector(".thumbnail");
  const photo = card.querySelector("img");
  const overlay = card.querySelector(".card-overlay");
  const author = card.querySelector(".card-author");
  const isIcon = key === "continue";
  const slot = isIcon ? uploads.icon : uploads.image;
  const userImage = slot.file || uploads.image.file;
  const imageSource = isUser ? userImage?.url : data.image;
  card.classList.toggle("your-card", isUser);
  card.dataset.search = `${data.title} ${data.author || ""}`.toLowerCase();
  if (imageSource) {
    photo.alt = isUser ? (isIcon ? "Your game icon preview" : "Your thumbnail") : "";
    photo.loading = isUser ? "eager" : "lazy";
    photo.decoding = "async";
    photo.src = imageSource;
  } else {
    photo.remove();
    thumbnail.classList.add("empty");
  }

  if (isUser) {
    const actions = document.createElement("div");
    actions.className = "card-actions";
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = userImage ? "Replace" : (isIcon ? "Add icon" : "Add image");
    if (userImage) button.setAttribute("aria-label", isIcon ? "Replace game icon" : "Replace thumbnail");
    button.addEventListener("click", () => slot.input.click());
    actions.append(button);
    if (userImage) {
      thumbnail.draggable = true;
      const menu = document.createElement("button");
      menu.type = "button";
      menu.className = "card-menu";
      menu.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#more"/></svg>';
      menu.setAttribute("aria-label", "Image controls");
      menu.setAttribute("aria-expanded", "false");
      menu.addEventListener("click", () => {
        const open = thumbnail.classList.toggle("show-actions");
        menu.setAttribute("aria-expanded", open);
      });
      thumbnail.append(menu);
      const moveButton = document.createElement("button");
      moveButton.type = "button";
      moveButton.className = "move-button";
      moveButton.textContent = "Move";
      moveButton.setAttribute("aria-pressed", "false");
      moveButton.addEventListener("click", () => toggleMove(card.parentElement));
      actions.append(moveButton);
    }
    thumbnail.append(actions);
  } else if (userImage) {
    const target = document.createElement("button");
    target.type = "button";
    target.className = "move-target";
    target.textContent = "Move here";
    target.setAttribute("aria-label", `Move thumbnail to the position of ${data.title}`);
    target.addEventListener("click", () => swapCards(card.parentElement, card, true));
    thumbnail.append(target);
  }

  overlay.textContent = data.duration || "";
  overlay.hidden = !data.duration || !imageSource;
  author.textContent = data.author || "";
  author.hidden = !data.author;
  card.querySelector(".card-stats").textContent = data.stats;
  const heading = card.querySelector("h4");
  heading.textContent = data.title;
  if (!isUser && (key === "youtube" || key === "shorts")) {
    const link = document.createElement("a");
    link.className = "video-link";
    link.href = data.video
      ? `https://www.youtube.com/watch?v=${data.video}`
      : `https://www.youtube.com/results?search_query=${encodeURIComponent(`${data.title} ${data.author || ""}`.trim())}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `${data.video ? "Watch" : "Find"} ${data.title} on YouTube (opens in a new tab)`);
    link.textContent = data.title;
    heading.replaceChildren(link);
  }
  return card;
}

function updateDraft() {
  const title = titleInput.value.trim() || platforms[platform].title;
  const creator = creatorInput.value.trim() || "Your channel";
  for (const card of frame.querySelectorAll(".your-card")) {
    card.querySelector("h4").textContent = title;
    if (platform === "youtube") card.querySelector(".card-author").textContent = creator;
  }
}

function paintFeed(grid, key, userCard) {
  grid.dataset.feed = key;
  grid.replaceChildren(...feedOrder[key].map((sample) => cardFor(sample || userCard, !sample, key)));
}

function render() {
  const config = platforms[platform];
  const roblox = platform === "roblox";
  const scrollTop = previewScreen.scrollTop;
  const shelfScroll = continueGrid.scrollLeft;
  const userCard = {
    title: config.title,
    author: config.creator ? "Your channel" : "",
    stats: { youtube: "1.2K views · 1 hour ago", shorts: "1.2K views", roblox: "95% liked · 1.2K playing" }[platform],
    duration: config.creator ? "10:24" : "",
  };

  stopMoving();
  document.title = `Your Feed - ${config.label}`;
  workspace.dataset.platform = platform;
  for (const button of platformButtons) button.setAttribute("aria-pressed", button.dataset.platform === platform);

  document.querySelector("#thumbnail-size").textContent = config.size;
  const platformIcon = `./assets/icons/${platform}.png`;
  document.querySelector("#feed-icon").src = platformIcon;
  document.querySelector("#feed-platform").textContent = config.label;
  feedBrand.setAttribute("aria-label", roblox ? "Go to Roblox For you" : "Go to YouTube Home");
  feedSearch.placeholder = roblox ? "Search experiences" : (platform === "shorts" ? "Search Shorts" : "Search videos");
  feedSearch.setAttribute("aria-label", roblox ? "Filter sample experiences" : "Filter sample videos");
  feedHome.textContent = roblox ? "For you" : "Home";
  feedSecondary.textContent = roblox ? "Continue" : "Shorts";
  feedHome.setAttribute("aria-pressed", platform !== "shorts");
  if (roblox) feedSecondary.removeAttribute("aria-pressed");
  else feedSecondary.setAttribute("aria-pressed", platform === "shorts");
  document.querySelector("#title-label").textContent = config.titleLabel;
  document.querySelector("#creator-field").hidden = !config.creator;
  gameIconField.hidden = !roblox;
  frame.dataset.surface = platform;
  updateView();
  feed.className = `feed-grid ${platform}-grid`;
  paintFeed(feed, platform, userCard);
  continueSection.hidden = !roblox;
  if (roblox) paintFeed(continueGrid, "continue", userCard);
  else continueGrid.replaceChildren();
  filterSamples();
  updateDraft();
  previewScreen.scrollTop = scrollTop;
  continueGrid.scrollLeft = shelfScroll;
}

function updateView() {
  const view = views[platform];
  const mobile = view === 1;
  const roblox = platform === "roblox";
  for (const [index, button] of viewButtons.entries()) button.setAttribute("aria-pressed", view === index);
  document.querySelector("#feed-title").textContent = platforms[platform].headings[roblox ? 0 : view];
  frame.classList.toggle("mobile", mobile);
  if (mobile) previewScreen.setAttribute("tabindex", "0");
  else previewScreen.removeAttribute("tabindex");
  if (roblox && mobile) {
    continueGrid.tabIndex = 0;
    continueGrid.setAttribute("aria-describedby", "continue-scroll");
  } else {
    continueGrid.removeAttribute("tabindex");
    continueGrid.removeAttribute("aria-describedby");
  }
}

function filterSamples() {
  stopMoving();
  const query = feedSearch.value.trim().toLowerCase();
  let matches = 0;
  for (const grid of [feed, continueGrid]) {
    let visibleSamples = 0;
    for (const card of grid.querySelectorAll(".card:not(.your-card)")) {
      card.hidden = !card.dataset.search.includes(query);
      if (!card.hidden) visibleSamples++;
    }
    matches += visibleSamples;
    const moveButton = grid.querySelector(".move-button");
    if (moveButton) moveButton.disabled = visibleSamples === 0;
  }
  searchEmpty.hidden = !query || matches > 0;
  searchEmpty.textContent = searchEmpty.hidden ? "" : "No samples match your search.";
}

function stopMoving(restoreFocus = false) {
  if (!movingGrid) return;
  const button = movingGrid.querySelector(".move-button");
  movingGrid.classList.remove("choosing-position");
  button?.setAttribute("aria-pressed", "false");
  movingGrid = null;
  if (restoreFocus) button?.focus({ preventScroll: true });
}

function toggleMove(grid) {
  if (movingGrid === grid) {
    stopMoving(true);
    return;
  }
  stopMoving();
  movingGrid = grid;
  grid.classList.add("choosing-position");
  grid.querySelector(".move-button").setAttribute("aria-pressed", "true");
  grid.querySelector(".card:not([hidden]) .move-target").focus({ preventScroll: true });
  moveStatus.textContent = "Choose a card to swap positions. Press Escape to cancel.";
}

function placeThumbnail(key, targetIndex) {
  const order = feedOrder[key];
  const currentIndex = order.indexOf(null);
  [order[currentIndex], order[targetIndex]] = [order[targetIndex], order[currentIndex]];
  return currentIndex;
}

function swapCards(grid, target, restoreFocus = false) {
  const cards = [...grid.children];
  const current = grid.querySelector(".your-card");
  if (target === current) return;
  const targetIndex = cards.indexOf(target);
  const currentIndex = placeThumbnail(grid.dataset.feed, targetIndex);
  const moved = [current, target];
  for (const card of moved) card.getAnimations().forEach((animation) => animation.cancel());
  const previous = moved.map((card) => card.getBoundingClientRect());
  [cards[currentIndex], cards[targetIndex]] = [cards[targetIndex], cards[currentIndex]];
  grid.replaceChildren(...cards);
  stopMoving(restoreFocus);
  moveStatus.textContent = `Thumbnail moved to position ${targetIndex + 1}.`;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (const [index, card] of moved.entries()) {
    const next = card.getBoundingClientRect();
    const x = previous[index].left - next.left;
    const y = previous[index].top - next.top;
    card.animate({ transform: [`translate(${x}px, ${y}px)`, "translate(0, 0)"] }, {
      duration: 250, easing: "cubic-bezier(.2,.8,.2,1)",
    });
  }
}

function fromCard(event) {
  return event.target.closest(".feed-grid > .card");
}

function clearDrag() {
  draggedCard?.classList.remove("drag-source");
  frame.querySelector(".drop-target")?.classList.remove("drop-target");
  draggedCard = null;
}

frame.addEventListener("dragstart", (event) => {
  const card = fromCard(event);
  if (!card?.classList.contains("your-card") || !card.querySelector(".thumbnail").draggable) return;
  stopMoving();
  draggedCard = card;
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", "Your Feed thumbnail");
  card.classList.add("drag-source");
});

function canDrop(event, target) {
  return target && (draggedCard ? draggedCard.parentElement === target.parentElement : event.dataTransfer.types.includes("Files"));
}

frame.addEventListener("dragover", (event) => {
  const target = fromCard(event);
  if (!canDrop(event, target)) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = draggedCard ? "move" : "copy";
  const previous = frame.querySelector(".drop-target");
  if (previous !== target) previous?.classList.remove("drop-target");
  if (!draggedCard || !target.classList.contains("your-card")) target.classList.add("drop-target");
});

frame.addEventListener("dragleave", (event) => {
  const target = fromCard(event);
  if (target && !target.contains(event.relatedTarget)) target.classList.remove("drop-target");
});

frame.addEventListener("drop", (event) => {
  const target = fromCard(event);
  if (!canDrop(event, target)) return;
  event.preventDefault();
  const grid = target.parentElement;
  if (draggedCard) {
    swapCards(grid, target);
  } else {
    const key = grid.dataset.feed;
    loadImage(uploads[key === "continue" ? "icon" : "image"], event.dataTransfer.files[0], key, [...grid.children].indexOf(target));
  }
  clearDrag();
});

document.addEventListener("dragend", clearDrag);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && movingGrid) {
    stopMoving(true);
    moveStatus.textContent = "Move canceled.";
  }
});

function showImageFeedback(slot, message) {
  slot.feedback.textContent = message;
  slot.feedback.hidden = !message;
}

function updateImageControls(slot) {
  slot.action.textContent = slot.file ? (slot === uploads.icon ? "Replace game icon" : "Replace image") : slot.choose;
  slot.clear.hidden = !slot.file;
  showImageFeedback(slot, slot.file?.name || slot.empty);
  render();
}

async function loadImage(slot, file, key, targetIndex) {
  if (!file) return;
  const request = ++slot.request;
  const url = URL.createObjectURL(file);
  const candidate = new Image();
  candidate.src = url;
  try {
    await candidate.decode();
  } catch {
    URL.revokeObjectURL(url);
    if (request === slot.request) showImageFeedback(slot, "This file couldn’t be opened. Try a JPG, PNG, GIF or WebP.");
    return;
  }

  if (request !== slot.request) {
    URL.revokeObjectURL(url);
    return;
  }
  if (slot.file) URL.revokeObjectURL(slot.file.url);
  slot.file = { url, name: file.name };
  if (key) placeThumbnail(key, targetIndex);
  updateImageControls(slot);
}

for (const [name, slot] of Object.entries(uploads)) {
  slot.input = document.querySelector(`#${name}-input`);
  slot.action = document.querySelector(`#${name}-action`);
  slot.feedback = document.querySelector(`#${name}-feedback`);
  slot.clear = document.querySelector(`#clear-${name}`);
  slot.file = null;
  slot.request = 0;
  const zone = slot.input.parentElement;

  slot.input.addEventListener("change", () => {
    loadImage(slot, slot.input.files[0]);
    slot.input.value = "";
  });
  zone.addEventListener("dragover", (event) => {
    if (!event.dataTransfer.types.includes("Files")) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
    zone.classList.add("dragging");
  });
  zone.addEventListener("dragleave", (event) => {
    if (!zone.contains(event.relatedTarget)) zone.classList.remove("dragging");
  });
  zone.addEventListener("drop", (event) => {
    event.preventDefault();
    zone.classList.remove("dragging");
    loadImage(slot, event.dataTransfer.files[0]);
  });
  slot.clear.addEventListener("click", () => {
    slot.request++;
    URL.revokeObjectURL(slot.file.url);
    slot.file = null;
    updateImageControls(slot);
    slot.input.focus({ preventScroll: true });
  });
}

function selectPlatform(next, view = views[next]) {
  cancelAnimationFrame(continueScrollFrame);
  drafts[platform] = titleInput.value;
  platform = next;
  views[platform] = view;
  titleInput.value = drafts[platform] || "";
  feedSearch.value = "";
  render();
  previewScreen.scrollTop = 0;
  continueGrid.scrollLeft = 0;
  delete phoneScroll[platform];
}

for (const button of platformButtons) {
  button.addEventListener("click", () => {
    if (button.dataset.platform !== platform) selectPlatform(button.dataset.platform);
  });
}

for (const button of viewButtons) {
  button.addEventListener("click", () => {
    const view = Number(button.dataset.view);
    if (views[platform] === view) return;
    cancelAnimationFrame(continueScrollFrame);
    stopMoving();
    if (views[platform] === 1) {
      phoneScroll[platform] = { top: previewScreen.scrollTop, left: continueGrid.scrollLeft };
    }
    views[platform] = view;
    updateView();
    if (view === 1) {
      previewScreen.scrollTop = phoneScroll[platform]?.top ?? 0;
      continueGrid.scrollLeft = phoneScroll[platform]?.left ?? 0;
    }
  });
}

feedSearch.addEventListener("input", filterSamples);
function showFeedHome() {
  if (platform === "shorts") {
    selectPlatform("youtube", views.shorts);
    return;
  }
  cancelAnimationFrame(continueScrollFrame);
  feedSearch.value = "";
  filterSamples();
  previewScreen.scrollTop = 0;
}

feedBrand.addEventListener("click", showFeedHome);
feedHome.addEventListener("click", showFeedHome);
feedSecondary.addEventListener("click", () => {
  if (platform === "shorts") return;
  if (platform !== "roblox") {
    selectPlatform("shorts", views[platform]);
    return;
  }

  feedSearch.value = "";
  filterSamples();
  if (frame.classList.contains("mobile")) {
    cancelAnimationFrame(continueScrollFrame);
    continueScrollFrame = requestAnimationFrame(() => {
      if (continueSection.hidden || !frame.classList.contains("mobile")) return;
      const top = continueSection.getBoundingClientRect().top - previewScreen.getBoundingClientRect().top;
      previewScreen.scrollTop += top - 12;
      continueGrid.focus({ preventScroll: true });
    });
    return;
  }

  continueSection.scrollIntoView({ block: "start" });
  document.querySelector("#continue-title").focus({ preventScroll: true });
});

titleInput.addEventListener("input", updateDraft);
creatorInput.addEventListener("input", updateDraft);
render();
