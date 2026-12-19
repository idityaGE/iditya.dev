import { constants, cpSync, copyFileSync, rmSync } from "node:fs";
import { ProjectData } from "../config/project.config.ts";
import { renderShareCard } from "./share-card.mjs";
import {
  readFileSync as read,
  readdirSync as ls,
  existsSync as has,
  mkdirSync as mkdir,
  writeFileSync as save,
} from "node:fs";
import { fileURLToPath } from "node:url";
import { parse as yaml } from "yaml";
import { evaluate } from "@mdx-js/mdx";
import gfm from "remark-gfm";
import * as jsx from "react/jsx-runtime";
import { createElement as el } from "react";
import { renderToStaticMarkup as html } from "react-dom/server";
import { createHighlighter } from "shiki";
import { parse } from "node-html-parser";
import { icons } from "lucide-react";
const here = fileURLToPath(new URL(".", import.meta.url)),
  out = "out/",
  base = "/",
  load = (f) => read(f, "utf8"),
  data = (f) => JSON.parse(load(here + f + ".json"));
const partial = (name) => load(here + name + ".html").trim();
const origin = "https://iditya.dev/";
rmSync(out, { recursive: true, force: true });
cpSync("public", out, { recursive: true, mode: constants.COPYFILE_FICLONE });
copyFileSync(out + "aditya_resume.pdf", out + "resume.pdf");

const esc = (t) =>
  String(t)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const I = (name, color = "currentColor", size = 16) =>
  html(
    el(icons[name], {
      size,
      strokeWidth: 1.65,
      color: color === "currentColor" ? color : `var(--${color})`,
      "aria-hidden": true,
    }),
  );
const arr = I("ArrowRight"),
  outward = I("ArrowUpRight"),
  band = '<div class="band"></div>',
  pad = (n) => String(n).padStart(2, "0"),
  date = (d) =>
    new Date(d).toLocaleDateString("en-GB", {
      timeZone: "UTC",
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
  href = (path = "") => base + path + (path && !path.includes("#") && !path.includes(".") ? "/" : ""),
  link = (path, text, cl = "") => `<a class="${cl}" href="${href(path)}">${text}</a>`;
const img = (src, alt, loading = "lazy") => `<img src="${src}" alt="${esc(alt)}" loading="${loading}">`,
  zoom = (src, caption) =>
    `<button class="zoom" aria-label="Enlarge ${esc(caption)}">${img(src, caption)}${I("Maximize2")}</button>`;
const pjs = ProjectData.toSorted((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
  posts = [];
for (const f of ls("content/blogs")) {
  const [, meta, body] = load("content/blogs/" + f).match(/^---\n([\s\S]+?)\n---\n([\s\S]*)/);
  const m = yaml(meta);
  if (m.published)
    posts.push({
      ...m,
      body,
      slug: f.slice(0, -4),
      minutes: Math.ceil(body.trim().split(/\s+/).length / 215),
    });
}
posts.sort((a, b) => b.date.localeCompare(a.date));
const pj = (p) => "projects/" + p.slug,
  post = (p) => "blogs/" + p.slug;
const commands = {
  Pages: [
    { name: "Home", icon: "House", path: "", key: "H" },
    { name: "Projects", icon: "FolderKanban", path: "projects", key: "P", keywords: "case studies" },
    { name: "Writing", icon: "Newspaper", path: "blogs", key: "B", keywords: "blogs articles posts" },
    { name: "Proof of work", icon: "Award", path: "pow", key: "W", keywords: "pow" },
  ],
  Actions: [
    { name: "Copy email address", icon: "Mail", action: "email", keywords: "contact mail" },
    { name: "Download résumé", icon: "Download", path: "aditya_resume.pdf", keywords: "cv pdf" },
    { name: "Toggle theme", icon: "Sun", action: "theme", key: "D", keywords: "light dark mode" },
    { name: "Share portfolio", icon: "Share2", action: "share", keywords: "copy site link url" },
    { name: "Copy page link", icon: "Link", action: "link", keywords: "current url" },
    { name: "Letter shortcuts", icon: "Keyboard", action: "shortcuts", keywords: "keyboard hotkeys" },
  ],
  Explore: [
    { name: "About me", icon: "UserRound", path: "#about" },
    { name: "Experience", icon: "BriefcaseBusiness", path: "#experience", keywords: "jobs work" },
    { name: "Contact", icon: "AtSign", path: "#contact" },
    { name: "Open source", icon: "GitPullRequest", path: "pow/open-source", keywords: "contributions prs" },
    { name: "Web3 · Solana", icon: "Layers", path: "pow/web-3" },
    { name: "To-do list", icon: "ListChecks", path: "todo", keywords: "tasks" },
    { name: "RSS feeds", icon: "Rss", path: "rss", keywords: "atom subscribe" },
  ],
  Social: [
    { name: "GitHub", icon: "CodeXml", url: "https://github.com/idityaGE/" },
    { name: "LinkedIn", icon: "Network", url: "https://www.linkedin.com/in/idityage/" },
    { name: "X (Twitter)", icon: "MessagesSquare", url: "https://x.com/idityage" },
  ],
  Projects: pjs.map((p) => ({
    name: p.title, icon: "SquareCode", path: pj(p), keywords: p.techStack.join(" "),
  })),
  Articles: posts.map((p) => ({
    name: p.title, icon: "FileText", path: post(p), keywords: p.tags.join(" "),
  })),
};
function commandRow({ name, icon, path, url, key, action, keywords = "" }, id) {
  const tag = action ? "button" : "a";
  const target = action ? `type="button" data-action="${action}"`
    : url ? `href="${url}" target="_blank" rel="noopener noreferrer"`
    : `href="${href(path)}"${path.endsWith(".pdf") ? " download" : ""}`;
  const hint = key ? `<kbd aria-hidden="true">${key}</kbd>` : url ? outward : "";
  return `<${tag} ${target} id="${id}" role="option" tabindex="-1" aria-selected="false"
    data-keywords="${esc(keywords)}"${key ? ` data-key="${key}"` : ""}>
    ${I(icon)}${action === "theme" ? I("Moon") : ""}<span>${esc(name)}</span>${hint}</${tag}>`;
}
const groups = Object.entries(commands).map(([name, rows]) =>
  `<div role="group" aria-label="${name}"><div class="command-label" aria-hidden="true">${name}</div>
    ${rows.map((row, i) => commandRow(row, `cmd-${name}-${i}`)).join("")}</div>`,
);
const drawer =
  partial("search").replace("<!-- commands -->", () => groups.join("")) +
  `<dialog id="viewer" aria-label="Image viewer"><form method="dialog"><button aria-label="Close image">${I("X")}</button></form><img alt=""><p></p></dialog><div class="toast mono" role="status"></div>`;
const footer = partial("footer");
const nav = partial("header");
const routeList = [];
function page(path, title, content, rail) {
  const [section, slug] = path.split("/");
  const head = nav.replace(
    `href="${href(section)}"`,
    path ? `aria-current="page" href="${href(section)}"` : `href="${base}"`,
  );
  const ticks = [["top", title], ...rail, ["contact", "contact"]];
  const canonical = origin + href(path).slice(1);
  mkdir(out + path, { recursive: true });
  let shareImage = `${origin}og-image.png`;
  let shareImageAlt = "Aditya Maurya, software engineer, in white on a black and electric blue gradient.";
  if (section === "blogs" || section === "projects") {
    const category = section === "blogs" ? "writing" : "projects";
    const byline = slug ? `aditya maurya / ${category}` : "aditya maurya";
    shareImage = `${canonical}og-image.png`;
    shareImageAlt = esc(`${title} — ${byline}`);
    save(`${out}${path}/og-image.png`, renderShareCard(title, byline));
  }
  const pageTitle = path ? `${esc(title)} — Aditya Maurya` : "Aditya Maurya — Software Engineer";
  const doc = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="/icon.svg"><link rel="apple-touch-icon" href="/apple-icon.png"><link rel="alternate" type="application/rss+xml" href="/rss.xml">
    <title>${pageTitle}</title>
    <link rel="canonical" href="${canonical}">
    <meta property="og:title" content="${pageTitle}">
    <meta property="og:type" content="${path.startsWith("blogs/") ? "article" : "website"}">
    <meta property="og:url" content="${canonical}">
    <meta property="og:image" content="${shareImage}">
    <meta property="og:image:type" content="image/png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${shareImageAlt}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${pageTitle}">
    <meta name="twitter:image" content="${shareImage}">
    <meta name="twitter:image:alt" content="${shareImageAlt}">
    <script>try{if(localStorage.theme==='light')document.documentElement.className='light'}catch(e){if(e.name!=='SecurityError')throw e}</script><link rel="stylesheet" href="${base}fonts.css"><link rel="stylesheet" href="${base}site.css"><link rel="stylesheet" href="${base}book.css"><link rel="stylesheet" href="${base}collection.css"><script defer src="${base}book.js"></script>${path === "projects/foccus" ? '<link rel="stylesheet" href="/focus.css"><script defer src="/focus.js"></script>' : ""}</head><body id="top"><div id="reading"></div><nav id="rail" aria-label="On this page">${ticks.map(([id, t]) => `<a href="#${id}" aria-label="${esc(t)}"><span>${esc(t)}</span></a>`).join("")}</nav><main>${head}${content}${footer}</main>${drawer}</body></html>`;
  save(out + path + "/index.html", doc);
  routeList.push(href(path));
}
const hero = (parent, title, sub, extra = "", crumb = "") =>
  `<div class="lead"><div class="crumb mono">${link(parent[0], I("ArrowLeft") + parent[1])}${crumb ? `<span>/</span>${crumb}` : ""}</div><h1>${title}</h1><p>${esc(sub)}</p>${extra}</div>${band}`;
const home = ["", "home"],
  tones = ["mint", "amber", "violet", "blue", "red"];
const headings = {
  "quick-edit": [
    "cutting the quiet parts<br>out of screen recordings.",
    "I built a command-line editor that spots gaps in speech and motion. The recording stays on my laptop.",
    "video CLI",
    "Python, FFmpeg, Silero VAD",
  ],
  redyx: [
    "one post, twelve services.",
    "I built an anonymous discussion platform to learn how to keep a conversation, a search index and a stream of notifications in sync.",
    "distributed systems",
    "Go, gRPC, Kafka",
  ],
  foccus: [
    "a timer that gets<br>out of the way.",
    "I wanted a flip clock I could tuck into the system tray. Foccus works offline and fits in a 5.6 MB download.",
    "desktop app",
    "Tauri, Rust, React",
  ],
  typecast: [
    "show the keys<br>behind the demo.",
    "A small desktop overlay makes keyboard shortcuts visible in screen recordings.",
    "desktop app",
    "Tauri, Rust, React",
  ],
  exptrack: [
    "where did the money go?",
    "An expense tracker with a React Native client and a Rust API. Add a purchase, assign a category and see what changed.",
    "mobile app",
    "Expo, Axum, Postgres",
  ],
  hyperdigital: [
    "from a portfolio visit<br>to a booked call.",
    "An agency site that brings services, client work and scheduling into the same place.",
    "website",
    "Next.js, Cal.com, Motion",
  ],
  "solana-token-launchpad": [
    "launching a token<br>from the browser.",
    "A wallet-connected interface for creating and deploying SPL tokens on Solana.",
    "web3 app",
    "React, Solana Web3.js",
  ],
  "blind-chat": [
    "campus chat without<br>the roll call.",
    "A student chat app that checks college email addresses and pairs people up for anonymous conversations.",
    "web app",
    "Next.js, Socket.io, Redis",
  ],
  zapier: [
    "one trigger, a chain<br>of actions.",
    "A workflow builder that connects apps through triggers, queues and workers.",
    "automation",
    "Kafka, Node.js, Prisma",
  ],
  portfolio: [
    "my previous home<br>on the web.",
    "An earlier version of my portfolio, with a terminal for exploring skills and keyboard shortcuts for moving around.",
    "website",
    "React, Motion, Tailwind",
  ],
};
const files = ls(out + "media");
const media = (p) =>
  files
    .filter((f) => f.startsWith(p.slug + "-") && f.endsWith(".webp"))
    .sort()
    .map((f) => base + "media/" + f);
const external = (p) =>
  `${p.githubLink ? `<a href="${p.githubLink}">code ${outward}</a>` : ""}${p.liveLink ? `<a href="${p.liveLink}">${p.slug === "quick-edit" ? "docs" : "live"} ${outward}</a>` : ""}`;
import { makeCards } from "./cards.mjs";
const { projectCard, articleCard } = makeCards({ I, esc, img, link, href, pj, post, media, date, base });
const cards = pjs.map(projectCard);
const selected = `<section id="projects" tabindex="-1">${band}<div class="heading"><h2>selected projects</h2>${link("projects", "all projects " + arr)}</div>${cards.slice(0, 3).join("")}</section>`;
const duskerPosition = `<div class="position">
  <div class="position-head">
    <img src="${base}media/dusker.webp" alt="" width="50" height="50">
    <div>
      <h3><a href="https://dusker.ai" target="_blank" rel="noopener noreferrer">Dusker.ai ${I("ArrowUpRight", "muted", 16)}</a></h3>
      <p>Model evaluation and platform engineering</p>
    </div>
    <div class="position-when">
      <span><time datetime="2025-11">Nov 2025</time> – <time datetime="2026-03">Mar 2026</time></span>
      <span>${I("Globe", "muted", 14)} hybrid</span>
    </div>
  </div>
  <p class="position-lead">I contributed <strong>100+ accepted tasks</strong> across Terminal-Bench v1, v2, and v2.1. The tasks spanned multiple domains and ranged from medium to hard. Each challenged models with a problem they failed to solve.</p>
  <details class="position-details">
    <summary>what I shipped ${I("ChevronDown", "currentColor", 16)}</summary>
    <ul>
      <li>${I("Globe", "muted", 18)}<div><h4>Website and automation</h4><p>I built the new Dusker.ai website and automated internal workflows.</p></div></li>
      <li>${I("Users", "muted", 18)}<div><h4>Expert and admin platform</h4><p>I built a platform where admins could recruit experts and assign them work.</p></div></li>
    </ul>
  </details>
</div>`;
const position = `<div class="position">
  <div class="position-head">
    <img src="${base}media/hooman.svg" alt="" width="50" height="50">
    <div>
      <h3><a href="https://hooman.digital" target="_blank" rel="noopener noreferrer">Hooman Digital ${I("ArrowUpRight", "muted", 16)}</a></h3>
      <p>Software Engineer Intern</p>
    </div>
    <div class="position-when">
      <span><time datetime="2025-10">Oct</time> – <time datetime="2025-11">Nov 2025</time></span>
      <span>${I("Globe", "muted", 14)} remote</span>
    </div>
  </div>
  <p class="position-lead">I shipped three AI products and built Stripe checkout for Chartor. I cut deployment time from <strong>30 minutes to 5</strong> by automating releases with GitHub Actions.</p>
  <details class="position-details">
    <summary>what I shipped ${I("ChevronDown", "currentColor", 16)}</summary>
    <ul>
      <li>${I("MessagesSquare", "violet", 18)}<div><h4>Chat & automation</h4><p>I built chat workflows with MCP and the AI SDK and helped integrate Nosana’s deployment tools into chat.</p></div></li>
      <li>${I("CreditCard", "blue", 18)}<div><h4>Payments</h4><p>I connected Chartor’s checkout to Stripe and handled payment events through webhooks.</p></div></li>
      <li>${I("Cloud", "mint", 18)}<div><h4>Infrastructure</h4><p>I deployed 5+ containerized services on AWS ECS and managed their credentials with Secrets Manager.</p></div></li>
    </ul>
  </details>
</div>`;
const resumeLink = `<a href="/resume.pdf" target="_blank" rel="noopener noreferrer" aria-label="Open résumé (PDF)">résumé ${I("ArrowUpRight")}</a>`;
const positions = duskerPosition + position;
const experience = `<section id="experience" tabindex="-1">${band}<div class="heading"><h2>experience</h2>${resumeLink}</div>${positions}</section>`;
const homeContent =
  partial("intro") + partial("welcome") + selected + experience + partial("writing") + partial("contributions");
page(
  "",
  "home",
  homeContent,
  ["about", "projects", "experience", "writing", "open-source"].map((s) => [s, s.replace("-", " ")]),
);
const group = (id, title, items, side = "") =>
  `<section id="${id}"><div class="heading"><h2>${title}</h2>${side}</div>${items}</section>`;
const years = [...new Set(pjs.map((p) => p.publishedAt.slice(0, 4)))];
page(
  "projects",
  "projects",
  hero(
    home,
    "projects.",
    "Desktop tools, distributed systems and experiments. A look at what I built and the decisions behind it.",
  ) +
    years
      .map((y) => group("y" + y, y, cards.filter((_, i) => pjs[i].publishedAt.startsWith(y)).join("")))
      .join(band),
  years.map((y) => ["y" + y, y]),
);
const stats = (entries) =>
  `<dl class="stats">${entries.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
const subhead = (id, s) => `<h2 id="${id}">${s}</h2>`;
const next = (to, label, text) =>
  `<a class="continue" href="${href(to)}"><div><small>${label}</small><h2>${esc(text)}</h2></div>${I("ArrowRight", "amber", 26)}</a>`;
const demo = `<div class="cutlab"><div class="switch">${[1, 2].map((n, i) => `<button aria-pressed="${!i}" data-demo="/media/clip-${n}.mp4" data-poster="/media/demo-${n}.jpg">${i ? "edited" : "original"} <small>${i ? "03:18.52" : "03:48.77"}</small></button>`).join("")}</div><video controls playsinline preload="none" poster="/media/demo-1.jpg" src="/media/clip-1.mp4" aria-label="QuickEdit demo"></video></div>`;
const flow = `<div class="routebox"><div class="switch">${["publish", "vote", "remove"].map((t, i) => `<button aria-pressed="${i === 0}" data-event="${i}">${t}</button>`).join("")}</div><div class="wire mono">browser <b>→</b> Envoy <b>→</b> <span>Post service</span></div><div class="bus mono">Kafka &nbsp;·&nbsp; <strong>PostCreated</strong></div><div class="listeners" aria-live="polite"><span>search index</span><span>notifications</span><span>spam checks</span></div></div>`;
const special = {
  "quick-edit": `${subhead("overview", "overview")}<p>When I record a demo, the gaps are easy to hear. The tedious part is finding each one again in an editor. I wanted a first cut I could review before rendering anything.</p><p>Silence alone is a poor signal. If I stop talking to type a command, the command is usually the part worth watching.</p>${demo}<div class="caption">The same demo, before and after. Switch recordings to compare the pacing.</div>${subhead("rules", "what stays in the cut?")}<p>Silero listens for speech in a 16 kHz mono track. On the video side, I shrink each frame, drop the colour and measure how many pixels changed. I line up the two signals by frame.</p><div class="rules"><div class="switch"><button data-mode="either" aria-pressed="true">speech or motion</button><button data-mode="voice" aria-pressed="false">speech only</button></div><div id="strips"></div></div><div class="caption">Illustrative timeline. Try “speech only” to see what happens to silent typing.</div><p>I pad the boundaries so the first syllable survives, smooth out tiny gaps and save the timeline as JSON. A dry run stops here. FFmpeg renders the video once I’m happy with the cuts.</p>${subhead("privacy", "what leaves the machine?")}<p>The default pipeline runs locally. With <code>--llm</code> enabled, the optional editing pass sends word timestamps, transcript text, instructions and classified silences. It never uploads the recording.</p>${subhead("results", "the result")}<p>On the recording above, QuickEdit turned 3:48.77 into 3:18.52. It kept 14 clips and finished processing in 62.6 seconds.</p>${stats(
    [
      ["time removed", "30.25 s"],
      ["cuts", "13"],
      ["shorter by", "13.2%"],
    ],
  )}`,
  redyx: `${subhead("overview", "overview")}<p>Redyx lets people post and vote under a pseudonym. A single post belongs in several places: the community feed, the search index and followers’ notifications.</p><p>Those views don’t have to update in the same request. I put the write behind a Go service and used Kafka to tell the rest of the system what changed.</p>${subhead("events", "follow a request")}<p>Envoy checks the request and translates JSON into gRPC. Choose an action below to see which services pick up the event.</p>${flow}<div class="caption">Three actions, three sets of consumers. Based on the Redyx event flows.</div>${subhead("storage", "where a post lives")}<p>I use the community ID to select one of two PostgreSQL shards. A community feed only needs one query target. The tradeoff shows up on the home feed: it has to ask both shards in parallel.</p><p>Comments follow a different access pattern. I partition them by post in ScyllaDB and use materialized paths to put nested replies in order.</p>`,
};
const notes = {
  foccus: [
    "why a desktop timer?",
    "A timer has two jobs: stay visible while I’m working and disappear when I don’t need it. I put the controls in the system tray and made a small always-on-top view for the days when I want to see the countdown.",
    "keeping the download small",
    "The clock is a React view. Tauri uses the webview already on the machine, so I don’t have to ship another browser with it. Rust handles the tray and window controls.",
    "## Keyboard Shortcuts",
    "## Tech stack",
  ],
  typecast: [
    "showing a shortcut",
    "A screencast can show every change in an editor and still leave out the most important part: which keys made it happen. I wanted the shortcut to appear over the recording without taking focus from the editor.",
    "a window you can click through",
    "I keep the last ten key events in the overlay. It hides after five seconds of inactivity and comes back on the next key press. The tray lets me stop the display before typing anything sensitive.",
    "## Demo",
    "## Features",
  ],
  exptrack: [
    "from a form to a row",
    "A purchase starts in an Expo form. I use Zod to check the inputs, TanStack Query to manage server data, and a Rust API to save expenses in PostgreSQL.",
    "one shape for API responses",
    "Each route needed to tell the mobile client whether the request worked. I implemented Axum’s IntoResponse trait to keep that conversion in one place rather than repeating it in every handler.",
    "<video",
    "---",
  ],
  hyperdigital: [
    "the first visit",
    "A visitor might come looking for a website, a mobile app or 3D work. Those are very different briefs. The site gives each service a place alongside examples of the agency’s work.",
    "starting a conversation",
    "The project uses Cal.com for scheduling and Nodemailer for email. Someone who already knows what they need can book a conversation directly, while someone with a less defined brief can start by writing.",
  ],
  "solana-token-launchpad": [
    "before signing",
    "Creating a token means more than choosing a name. Network, supply, decimals and authority settings all affect what happens after launch. I put those choices in a form connected to the user’s wallet.",
    "testing without real funds",
    "The network selector includes Devnet, where a built-in airdrop supplies test SOL. I can try metadata uploads and authority settings there before switching networks. The image and metadata live off-chain; the token references a URI.",
    "## Usage",
    "## Development",
  ],
  "blind-chat": [
    "campus membership",
    "The question at sign-in is whether someone belongs to the college. Blind Chat verifies an official college address, then uses a session token and a Socket.IO connection for live conversations.",
    "one campus at a time",
    "College email formats differ. Rather than hard-code a single address pattern into the chat server, I kept campus details in a configuration file. A second college can change those rules without rewriting the message flow.",
    "## Demo",
    "## Features",
  ],
  zapier: [
    "a webhook arrives",
    "I used an email workflow as a concrete example. A webhook arrives, a trigger matches, and a worker needs to send the email. The incoming request shouldn’t have to wait for the mail server.",
    "separating intake from delivery",
    "The webhook service records the event and adds a task to an outbox in the database. A processor takes that work to Kafka. The worker can then run the configured action separately from the request that started it.",
    "## Demo",
    "## Features",
  ],
  portfolio: [
    "two ways to explore",
    "My old portfolio was an experiment in navigation. You could browse project pages with the usual links, or open the browser console and try help(), about() and contact().",
    "keeping the content portable",
    "Project pages rendered Markdown, while personal details lived in configuration files. That let me change the writing and project data without rebuilding the page layout each time.",
  ],
};
const clockDemo = `<div class="clocklab"><div class="digits" role="timer" aria-label="Focus timer">25:00</div><div><button id="run" class="pill">${I("Play", "mint")} start</button><button id="reset" class="pill">${I("RotateCcw")} reset</button></div></div><div class="caption">Try a 25-minute session here. Leaving this page stops the timer.</div>`;
const langs = [
  "bash",
  "rust",
  "toml",
  "yaml",
  "c",
  "ini",
  "javascript",
  "json",
  "typescript",
  "tsx",
  "css",
  "html",
  "python",
  "shell",
  "sql",
];
const hl = await createHighlighter({ themes: ["github-dark", "github-light"], langs });
const dockerPics = load(here + "docker-pics")
  .trim()
  .split("\n");
function picture({ src, alt }) {
  const n = dockerPics.indexOf(src) + 1;
  const file = src.startsWith("/") ? base + src.slice(1) : base + `media/docker-${n}.webp`;
  if (!has(out + file.slice(1))) return el("a", { href: src }, alt || "View illustration");
  return el(
    "button",
    { className: "zoom", "aria-label": "Enlarge " + alt },
    el("img", { src: file, loading: "lazy", alt: alt || "Illustration" }),
  );
}
const raw = (s) => el("div", { dangerouslySetInnerHTML: { __html: s } });
const components = {
  Toggle: ({ title, children, defaultOpen }) =>
    el("details", { open: defaultOpen }, el("summary", {}, title), children),
  Callout: ({ type, children }) => el("aside", { className: type }, children),
  CommandBtn: ({ command }) => code(command.bash, "bash"),
  OgLink: ({ url }) => el("a", { href: url }, url.replace("https://", "") + " ↗"),
  YouTube: ({ id }) => el("a", { href: "https://youtu.be/" + id }, "Watch the demo on YouTube ↗"),
  img: picture,
  Image: picture,
  pre: ({ children }) => code(children.props.children, children.props.className?.slice(9) || "text"),
};
function code(text, syntax) {
  const lang = { yml: "yaml", sh: "bash", js: "javascript", ts: "typescript" }[syntax] || syntax;
  return raw(
    `<div class="sample"><div class="mono">${esc(syntax)}<button class="snippet">${I("Copy", "currentColor", 14)} copy</button></div>${hl.codeToHtml(text.trimEnd(), { lang: langs.includes(lang) ? lang : "text", themes: { dark: "github-dark", light: "github-light" }, defaultColor: false })}</div>`,
  );
}
async function render(body) {
  const { default: Content } = await evaluate(body, { ...jsx, remarkPlugins: [gfm] });
  const doc = parse(html(el(Content, { components })));
  doc
    .querySelectorAll("table")
    .forEach((t) => t.replaceWith(`<div class="scroll">${t.outerHTML}</div>`));
  for (const h of doc.querySelectorAll("h1")) h.tagName = "h2";
  doc.querySelectorAll("hr").forEach((e) => e.remove());
  return doc.toString();
}
function reader(body) {
  const doc = parse(body);
  let toc = [];
  const h2 = doc.querySelectorAll("h2");
  for (const h of doc.querySelectorAll("h2,h3")) {
    if (h.tagName !== "H2" && h2.length >= 4) continue;
    const text = h.text.trim(),
      slug = text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    const id = h.id || `part-${toc.length + 1}-${slug}`;
    h.id = id;
    h.setAttribute("tabindex", "-1");
    toc.push([id, text]);
  }
  for (const anchor of doc.querySelectorAll("a[name]")) anchor.id = anchor.getAttribute("name");
  const steps = toc.length > 8 ? toc.filter((_, i) => i % Math.ceil(toc.length / 8) === 0) : toc;
  return { markup: `<div class="prose">${doc.toString()}</div>`, toc, steps };
}
for (const [i, p] of pjs.entries()) {
  const [title, intro, kind, stack] = headings[p.slug],
    shots = media(p);
  const info = stats([
    ["project", p.title],
    ["built", date(p.publishedAt).slice(-8).trim()],
    ["stack", stack],
    ["links", external(p)],
  ]);
  const gallery =
    shots.length && p.slug !== "quick-edit"
      ? `<div class="gallery" style="--qty:${shots.length}">${shots.map((s, n) => zoom(s, p.title + " · " + (n + 1))).join("")}</div><div class="caption">Inside ${p.title} · select ${shots.length === 1 ? "the preview" : "a screenshot"} to enlarge.</div>`
      : "";
  let text = load("content/projects/" + p.slug + ".mdx")
    .replace(/^import .*;.*\n/, "")
    .replace(/<Image[\s\S]*?\/>/, "")
    .replace(/^[ \t]*!\[.*?\]\(.*?\).*$/gm, "")
    .replace(/<div align="center">[\s\S]*?<\/div>/g, "")
    .replace(/^## (Images|Screenshots)\s*$/gm, "")
    .replace(/^(#+) [^\w#\\]+/gm, "$1 ")
    .trim()
    .replace(/^#+ .*\n/, "")
    .trim();
  let body = special[p.slug] || "";
  if (p.slug === "quick-edit")
    text =
      text.slice(text.indexOf("## CLI Shape"), text.indexOf("## Local-first")) +
      text.slice(text.indexOf("## Install"));
  else if (p.slug === "redyx")
    text =
      text.slice(text.indexOf("## Services Overview"), text.indexOf("## Database Architecture")) +
      text.slice(text.indexOf("## Security and Privacy"), text.indexOf("## Deployment"));
  else {
    const [q, a, q2, a2, from, to] = notes[p.slug];
    body =
      subhead("overview", q) +
      `<p>${a}</p>` +
      (p.slug === "foccus" ? clockDemo : "") +
      subhead("decision", q2) +
      `<p>${a2}</p>`;
    const slice = (start, end) =>
      text.slice(text.indexOf(start), end ? text.indexOf(end, text.indexOf(start) + 1) : undefined);
    let tail = from ? slice(from, to) : "";
    if (p.slug === "typecast") tail += slice("## Known limitations", "## Tech stack");
    if (p.slug === "blind-chat") tail += slice("## Customizing for Your College");
    if (p.slug === "zapier") tail += slice('<a name="environment-setup">', "## Build");
    text = tail;
  }
  const { steps, markup } = reader(body + gallery + (await render(text)));
  const after = pjs[(i + 1) % pjs.length];
  page(
    pj(p),
    p.title,
    hero(["projects", "projects"], title, intro, info, kind) +
      markup +
      next(pj(after), "next project", after.title),
    steps,
  );
}
const filterbar = (placeholder, options) =>
  `<div class="filter"><label>${I("Search", "muted", 18)}<input id="find" type="search" placeholder="${placeholder}" aria-label="${placeholder}"></label><label class="select">${I("ListFilter", "muted")}<select aria-label="Filter by topic or status">${options.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join("")}</select></label></div><div id="empty" hidden>No matches. <button>Clear filters</button></div><div role="status" id="found" class="sr"></div>`;
page(
  "blogs",
  "writing",
  hero(
    home,
    "writing.",
    "Notes from my terminal. Mostly Linux, infrastructure and things I wish I’d known before I started.",
    link("rss", I("Rss", "amber") + "subscribe via RSS", "subscribe"),
  ) +
    filterbar("Search articles…", [
      ["", "all topics"],
      ...[...new Set(posts.flatMap((p) => p.tags))].sort().map((t) => [t, t]),
    ]) +
    `<section id="articles">${posts.map(articleCard).join("")}</section>`,
  [["articles", "articles"]],
);
for (const [i, p] of posts.entries()) {
  const { markup, toc, steps } = reader(await render(p.body));
  const after = posts[(i + 1) % posts.length];
  const articleMeta = `<div class="byline">${img(base + "person.jpg", "", "eager")}<span>Aditya Maurya</span><time>${date(p.date)}</time><small>${p.minutes} min read</small><button data-copy="url" aria-label="Copy article link">${I("Link2", "blue", 18)}<span>copy link</span></button></div>`;
  const idx = `<details class="toc"><summary>${I("ListTree", "amber")}on this page ${I("ChevronDown")}</summary><div>${toc.map(([id, t]) => `<a href="#${id}">${esc(t)}</a>`).join("")}</div></details>`;
  page(
    post(p),
    p.title,
    hero(["blogs", "writing"], esc(p.title), p.excerpt, articleMeta, esc(p.tags[0])) +
      idx +
      markup +
      next(post(after), "read next", after.title),
    steps,
  );
}
hl.dispose();
const prs = data("contributions"),
  sol = data("solana");
const repos = Object.groupBy(prs, (p) => p.repo),
  count = (s) => prs.filter((p) => p.status === s).length;
const pathRow = (icon, c, path, t, desc, num) =>
  `<a class="pathrow" href="${href(path)}">${I(icon, c, 25)}<div><h2>${t}</h2><p>${desc}</p></div><small>${num}</small>${arr}</a>`;
const contribution = (p) =>
  `<a class="pull" href="${p.html_url}" data-filter="${p.status}" data-repo="${esc(p.repo)}">${I({ merged: "GitMerge", open: "GitPullRequest", closed: "GitPullRequestClosed" }[p.status], { merged: "violet", open: "mint", closed: "red" }[p.status], 18)}<div><small>${esc(p.repo)} · #${p.number}</small><div>${esc(p.title)}</div></div><small class="${p.status}">${p.status}</small>${outward}</a>`;
const pow = ["pow", "proof of work"];
page(
  "pow",
  pow[1],
  hero(
    home,
    "proof of work.",
    "Code in other people’s projects, plus my experiments with Solana. Every entry leads to a pull request or repository.",
  ) +
    `<section id="paths">${pathRow("GitPullRequest", "violet", "pow/open-source", "open source", "Changes to OpenTelemetry, pandas, M3 and more.", prs.length + " PRs")}${pathRow("Layers", "mint", "pow/web-3", "web3 / solana", "From a first token to an escrow program.", sol.length + " repos")}</section>` +
    band +
    group(
      "selected",
      "selected contributions",
      prs
        .filter((p) => [51523, 69480, 4402, 27].includes(p.number))
        .map(contribution)
        .join(""),
      link("pow/open-source", "all contributions " + arr),
    ) +
    band +
    group("work", "experience", positions, resumeLink),
  [
    ["paths", "collections"],
    ["selected", "contributions"],
    ["work", "experience"],
  ],
);
const repoGroups = Object.entries(repos).map(([name, items], i) =>
  group(
    "repo-" + i,
    esc(name.split("/")[1]),
    items.map(contribution).join(""),
    `<a href="https://github.com/${name}">repo ${outward}</a>`,
  ),
);
page(
  "pow/open-source",
  "open source",
  hero(
    pow,
    "open source.",
    `${prs.length} pull requests across ${repoGroups.length} repositories. Open a change to see the discussion and diff.`,
    stats([
      ["merged", count("merged")],
      ["open", count("open")],
      ["closed", count("closed")],
    ]),
  ) +
    filterbar("Find a repo, PR or number…", [
      ["", "all states"],
      ["merged", "merged"],
      ["open", "open"],
      ["closed", "closed"],
    ]) +
    `<div id="repos">${repoGroups.join("")}</div>` +
    next("pow/web-3", "more proof of work", "web3 / solana"),
  [["repos", "repositories"]],
);
page(
  "pow/web-3",
  "web3 / solana",
  hero(
    pow,
    "web3 / solana.",
    "Six repositories from my time working with Solana, from bootcamp exercises to streaming account updates.",
  ) +
    `<section id="repos">${sol.map(({ title: t, description: d, github: url, tag: type }, i) => `<a class="pathrow" href="${url}"><small style="color:var(--${tones[i % 5]})">${pad(i + 1)}</small><div><h3>${t}</h3><p>${d}</p></div><small>${type}</small>${outward}</a>`).join("")}</section>` +
    next("projects/solana-token-launchpad", "project notes", "Solana Token Launchpad"),
  [["repos", "repositories"]],
);
const feeds = [
  ["rss.xml", "all updates", "RSS"],
  ["rss.json", "all updates", "JSON"],
  ["atom.xml", "all updates", "Atom"],
  ["blogs/rss.xml", "writing", "RSS"],
  ["projects/rss.xml", "projects", "RSS"],
];
const items = [
  ...posts.map((p) => [p.title, post(p), p.date, p.excerpt]),
  ...pjs.map((p) => [p.title, pj(p), p.publishedAt, headings[p.slug][1]]),
].sort((a, b) => b[2].localeCompare(a[2]));
for (const [file, label, format] of feeds) {
  const all = items
    .filter(([, path]) => !file.includes("/") || file.split("/")[0] === path.split("/")[0])
    .map(([title, path, date, summary]) => ({
      title,
      url: origin + path + "/",
      date_published: new Date(date).toISOString(),
      content_text: summary,
      id: origin + path + "/",
    }));
  const title = "Aditya Maurya · " + label,
    feed =
      format === "JSON"
        ? JSON.stringify({
            version: "https://jsonfeed.org/version/1.1",
            title,
            home_page_url: origin,
            items: all,
          })
        : format === "Atom"
          ? `<feed xmlns="http://www.w3.org/2005/Atom"><title>${title}</title><id>${origin}</id><author><name>Aditya Maurya</name></author><updated>${all[0].date_published}</updated>${all.map((o) => `<entry><title>${esc(o.title)}</title><link href="${o.url}"/><id>${o.url}</id><updated>${o.date_published}</updated><summary>${esc(o.content_text)}</summary></entry>`).join("")}</feed>`
          : `<rss version="2.0"><channel><title>${title}</title><link>${origin}</link><description>${title}</description>${all.map((o) => `<item><title>${esc(o.title)}</title><link>${o.url}</link><guid>${o.url}</guid><pubDate>${new Date(o.date_published).toUTCString()}</pubDate><description>${esc(o.content_text)}</description></item>`).join("")}</channel></rss>`;
  save(out + file, feed);
}
page(
  "rss",
  "feeds",
  hero(home, "subscribe.", "Pick a feed and copy the address into your reader.") +
    `<section id="feeds">${feeds.map(([f, t, s]) => `<div class="feed">${I("Rss", "amber")}<a href="${base + f}">${t} · ${s} ${outward}</a><button data-copy="${base + f}">${I("Copy")} copy link</button></div>`).join("")}</section>`,
  [["feeds", "feed links"]],
);
page(
  "todo",
  "to-do list",
  hero(home, "to-do list.", "My working notes live in Notion.") +
    `<div class="bio"><p>My task list is private. ${link("pow", "See completed work instead " + arr)}</p></div>`,
  [],
);
page(
  "404",
  "page not found",
  hero(
    home,
    "wrong turn.",
    "This page doesn’t exist. Search for a project or article with ⌘ K or Ctrl K.",
  ) + next("projects", "browse the archive", "projects"),
  [],
);
copyFileSync(out + "404/index.html", out + "404.html");
save(out + "robots.txt", "User-agent: *\nAllow: /\nSitemap: " + origin + "sitemap.xml\n");
save(
  out + "sitemap.xml",
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routeList
    .filter((path) => path !== "/404/")
    .map((path) => `<url><loc>${origin + path.slice(1)}</loc></url>`)
    .join("")}</urlset>`,
);
console.log(
  routeList.length,
  "pages,",
  pjs.length,
  "projects,",
  posts.length,
  "articles,",
  prs.length,
  "PRs,",
  sol.length,
  "Solana repositories",
);
