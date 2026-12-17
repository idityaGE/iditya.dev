const $ = (selector) => document.querySelector(selector);
const root = document.documentElement;
const hint = $("#hint");
let active;
function closeHint() {
  hint.hidden = true;
  active = null;
}
function reveal(item) {
  active = item;
  hint.querySelector("strong").textContent = item.dataset.title;
  hint.querySelector("span").textContent = item.dataset.info;
  hint.hidden = false;
  const r = item.getBoundingClientRect();
  const left = Math.min(
    root.clientWidth - hint.offsetWidth - 10,
    Math.max(10, (r.left + r.right - hint.offsetWidth) / 2),
  );
  hint.style.left = left + "px";
  hint.style.top =
    (r.top - hint.offsetHeight > 65 ? r.top - hint.offsetHeight - 10 : r.bottom + 10) + "px";
}
for (const item of document.querySelectorAll("[data-title]")) {
  item.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") reveal(item);
  });
  item.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "mouse" && item === active) closeHint();
  });
  item.addEventListener("focus", () => {
    if (item.matches(":focus-visible")) reveal(item);
  });
  item.addEventListener("blur", () => {
    if (item === active) closeHint();
  });
  if (item.classList.contains("object"))
    item.addEventListener("click", (e) => {
      if (e.pointerType === "touch" && active !== item) {
        e.preventDefault();
        reveal(item);
      } else closeHint();
    });
}
document.addEventListener("pointerdown", (e) => {
  if (!e.target.closest("[data-title]")) closeHint();
});
const rail = document.getElementById("rail");
const links = [...rail.querySelectorAll("a")];
const count = Math.max(13, links.length * 2 - 1);
rail.style.setProperty("--marks", count);
const ticks = Array.from({ length: count }, (_, index) => {
  const mark = document.createElement("i");
  mark.className = "notch";
  mark.setAttribute("aria-hidden", "true");
  mark.style.setProperty("--index", index);
  rail.append(mark);
  return mark;
});
const positions = links.map((link, i) => {
  const index = Math.round((i * (count - 1)) / (links.length - 1));
  link.style.setProperty("--index", index);
  const mark = ticks[index];
  const point = () => mark.classList.toggle("pointed", link.matches(":hover,:focus-visible"));
  for (const event of ["pointerenter", "pointerleave", "focus", "blur"])
    link.addEventListener(event, point);
  return { link, element: document.getElementById(link.hash.slice(1)), index };
});
for (const [i, { link, index }] of positions.entries()) {
  const above = i ? (index - positions[i - 1].index) / 2 : 1;
  const below = i < positions.length - 1 ? (positions[i + 1].index - index) / 2 : 1;
  link.style.height = "calc(" + (above + below) + " * var(--step))";
  link.style.marginTop = "calc(" + (below - above) / 2 + " * var(--step))";
}
let activeMark = -1;
function setReadingMark(index) {
  if (activeMark === index) return;
  activeMark = index;
  for (const [i, tick] of ticks.entries()) tick.dataset.distance = Math.abs(i - index);
}
const reading = $("#reading");
let destination = location.hash;
window.addEventListener("hashchange", () => {
  destination = location.hash;
  sync();
});
for (const event of ["wheel", "touchmove", "pointerdown", "keydown"]) {
  window.addEventListener(
    event,
    () => {
      destination = "";
    },
    { passive: true },
  );
}
document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (link && !e.defaultPrevented) {
    destination = link.hash;
    sync();
  }
});
function track() {
  const limit = Math.max(1, root.scrollHeight - root.clientHeight);
  const progress = Math.min(1, Math.max(0, scrollY / limit));
  reading.style.transform = `scaleX(${progress})`;
  const requested = positions.find(({ link }) => link.hash === destination);
  const upper = scrollY + 57;
  let index = 0,
    entry = positions[0];
  for (let i = 1; i < positions.length; i++) {
    const next = positions[i];
    const y = Math.min(limit + 57, scrollY + next.element.getBoundingClientRect().top);
    if (upper < y) {
      const start = entry === positions[0] ? 57 : scrollY + entry.element.getBoundingClientRect().top;
      index =
        entry.index +
        Math.round((next.index - entry.index) * Math.max(0, (upper - start) / (y - start)));
      break;
    }
    entry = next;
    index = entry.index;
  }
  if (requested) {
    const top = requested.element.getBoundingClientRect().top;
    if (Math.abs(top - 56) <= 2 || (scrollY >= limit - 1 && top >= 0 && top < innerHeight)) {
      entry = requested;
      index = entry.index;
    }
  }
  setReadingMark(index);
  for (const { link } of positions) {
    if (link === entry.link) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
let frame = 0;
function sync() {
  closeHint();
  if (!frame)
    frame = requestAnimationFrame(() => {
      track();
      frame = 0;
    });
}
window.addEventListener("scroll", sync, { passive: true });
window.addEventListener("resize", sync);
new ResizeObserver(sync).observe($("main"));
track();
$("#theme").setAttribute(
  "aria-label",
  root.classList.contains("light") ? "Switch to dark mode" : "Switch to light mode",
);
$("#theme").onclick = () => {
  const light = root.classList.toggle("light");
  localStorage.theme = light ? "light" : "dark";
  $("#theme").setAttribute("aria-label", `Switch to ${light ? "dark" : "light"} mode`);
};
if ($("#time")) {
  const time = $("#time time");
  let twelve = true;
  function showTime() {
    const now = new Date(),
      timeZone = "Asia/Kolkata";
    time.textContent =
      now
        .toLocaleTimeString("en-US", { timeZone, hour: "numeric", minute: "2-digit", hour12: twelve })
        .toLowerCase() +
      " · " +
      now.toLocaleDateString("en-US", { timeZone, weekday: "long" }).toLowerCase();
  }
  showTime();
  setInterval(showTime, 10000);
  $("#time").onclick = () => {
    twelve = !twelve;
    showTime();
  };
  const copy = $("#copy");
  let reset;
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText("idityage@gmail.com");
      copy.querySelector("span").textContent = "copied to clipboard";
    } catch {
      copy.querySelector("span").textContent = "select: idityage@gmail.com";
    }
    closeHint();
    clearTimeout(reset);
    reset = setTimeout(() => (copy.querySelector("span").textContent = "idityage@gmail.com"), 1850);
  };
  const hire = $("#hire"),
    hiring = $("#hiring");
  hire.onclick = () => {
    hiring.hidden = !hiring.hidden;
    hire.setAttribute("aria-expanded", String(!hiring.hidden));
  };
  let sound;
  const chime = $("#chime");
  chime.onclick = async () => {
    if (chime.classList.contains("ring")) return;
    sound ??= new AudioContext();
    await sound.resume();
    chime.classList.add("ring");
    [329.63, 493.88, 554.37, 659.25].forEach((frequency, i) => {
      const voice = sound.createOscillator(),
        gain = sound.createGain(),
        t = sound.currentTime + i * 0.115;
      voice.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.055, t + 0.019);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
      voice.connect(gain).connect(sound.destination);
      voice.start(t);
      voice.stop(t + 0.7);
    });
    setTimeout(() => chime.classList.remove("ring"), 720);
  };
}
const dialog = $("dialog"),
  query = $("dialog input"),
  matches = [...dialog.querySelectorAll("a")];
function filter() {
  const q = query.value.trim().toLowerCase();
  for (const m of matches) m.hidden = !m.textContent.toLowerCase().includes(q);
  $(".results p").hidden = matches.some((m) => !m.hidden);
}
function search() {
  closeHint();
  query.value = "";
  filter();
  dialog.showModal();
  query.focus();
}
$("#search").onclick = search;
query.oninput = filter;
matches.forEach((a) => (a.onclick = () => dialog.close()));
query.onkeydown = (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    matches.find((m) => !m.hidden)?.click();
  }
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeHint();
  if (!$("#viewer").open && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (dialog.open) dialog.close();
    else search();
  }
});

const all = (s) => [...document.querySelectorAll(s)];
const toast = $(".toast");
let wait;
async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
    toast.textContent = "Copied to clipboard";
    clearTimeout(wait);
    wait = setTimeout(() => (toast.textContent = ""), 1800);
  } catch {
    prompt("Copy this text", value);
  }
}
for (const b of all("[data-copy]"))
  b.onclick = () => {
    const v = b.dataset.copy;
    copyText(v === "url" ? location.href : v.startsWith("/") ? location.origin + v : v);
  };
for (const b of all(".snippet"))
  b.onclick = () => copyText(b.closest(".sample").querySelector("code").textContent);
const viewer = $("#viewer");
for (const b of all(".zoom"))
  b.onclick = () => {
    const img = b.querySelector("img");
    viewer.querySelector("img").src = img.src;
    viewer.querySelector("img").alt = img.alt;
    viewer.querySelector("p").textContent = img.alt;
    viewer.showModal();
  };
for (const d of [dialog, viewer])
  d.addEventListener("click", (e) => {
    if (e.target === d) {
      const r = d.getBoundingClientRect();
      if (e.clientY < r.top || e.clientX < r.left || e.clientX > r.right || e.clientY > r.bottom)
        d.close();
    }
  });
for (const a of all(".toc a"))
  a.onclick = () => {
    a.closest("details").open = false;
    requestAnimationFrame(() => $(a.hash)?.focus({ preventScroll: true }));
  };
const find = $("#find"),
  sel = $("select");
if (find) {
  const entries = all("[data-filter]");
  const items = entries.map((e) => ({
    e,
    tags: e.dataset.filter.split("|"),
    words: [e.dataset.repo, e.dataset.filter, e.textContent].join(" ").toLowerCase(),
  }));
  function update() {
    const q = find.value.toLowerCase().trim();
    let count = 0;
    for (const { e, words, tags } of items) {
      e.hidden = !!((sel.value && !tags.includes(sel.value)) || !words.includes(q));
      if (!e.hidden) count++;
    }
    for (const group of all("#repos section"))
      group.hidden = !group.querySelector("[data-filter]:not([hidden])");
    $("#found").textContent = count + " results";
    $("#empty").hidden = count !== 0;
  }
  find.oninput = sel.onchange = update;
  $("#empty button").onclick = () => {
    find.value = sel.value = "";
    update();
    find.focus();
  };
  window.addEventListener("pageshow", update);
}
for (const b of all(".switch button"))
  b.onclick = () => {
    if (b.getAttribute("aria-pressed") === "true") return;
    for (const peer of b.parentElement.children) peer.setAttribute("aria-pressed", peer === b);
    if (b.dataset.demo) {
      const vid = $(".cutlab video"),
        play = !vid.paused;
      vid.poster = b.dataset.poster;
      vid.src = b.dataset.demo;
      vid.load();
      if (play) vid.play();
    } else if (b.dataset.mode) {
      strips(b.dataset.mode);
    } else {
      const [service, event, receivers] = [
        ["Post", "PostCreated", ["search index", "notifications", "spam checks"]],
        ["Vote", "VoteCreated", ["post score", "comment score", "user karma", "spam checks"]],
        ["Moderation", "PostRemoved", ["mark removed", "notify author", "unindex post"]],
      ][Number(b.dataset.event)];
      $(".wire span").textContent = service + " service";
      $(".bus strong").textContent = event;
      $(".listeners").replaceChildren(
        ...receivers.map((text) => {
          const span = document.createElement("span");
          span.textContent = text;
          return span;
        }),
      );
    }
  };
function strips(mode) {
  const voice = "1111100000000000111110011",
    motion = "0001110011111000001000001";
  $("#strips").replaceChildren(
    ...[
      voice,
      motion,
      [...voice].map((x, i) => (mode === "either" ? Math.max(+x, +motion[i]) : +x)).join(""),
    ].map((s, n) => {
      const row = document.createElement("div");
      row.textContent = ["speech", "motion", "keep"][n];
      for (const x of s) {
        const i = document.createElement("i");
        if (x === "1") i.className = "lit";
        row.append(i);
      }
      return row;
    }),
  );
  $("#strips").setAttribute(
    "aria-label",
    mode === "either"
      ? "The cut keeps silent typing and speech."
      : "The cut drops silent typing. Only speech remains.",
  );
}
if ($("#strips")) strips("either");
const lightbox = $("#sky"),
  sky = $("#sky img");
lightbox.onclick = () => {
  const dawn = lightbox.getAttribute("aria-pressed") !== "true";
  lightbox.setAttribute("aria-pressed", dawn);
  sky.src = "/" + (dawn ? "dawn" : "night") + ".webp";
  sky.alt = "Ajmer at " + (dawn ? "sunrise" : "night");
  $("#sky span").textContent = dawn ? "back to night" : "see the sunrise";
};
const localClock = $("#ajmer");
function clock() {
  localClock.textContent =
    new Date()
      .toLocaleTimeString("en-US", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" })
      .toLowerCase() + " IST";
}
clock();
setInterval(clock, 15000);
