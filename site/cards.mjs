const projectDeck = {
  "quick-edit": "A local video editor that cut 30 seconds of silence and idle frames from a 3:49 demo.",
  redyx:
    "An anonymous forum built with 12 Go services. Trace a post from the browser to the search index.",
  foccus: "A 5.6 MB focus timer with a flip clock, a floating mini mode and no network dependency.",
  typecast: "Shows shortcuts over a screen recording, then gets out of the way when you stop typing.",
  exptrack: "A mobile expense tracker with an Expo client, a Rust API and spending charts by category.",
  hyperdigital: "An agency website that takes visitors from exploring client work to booking a call.",
  "solana-token-launchpad":
    "Create SPL tokens in the browser, upload metadata and configure mint and freeze permissions.",
  "blind-chat":
    "A campus chat app that checks student email addresses before starting an anonymous conversation.",
  zapier:
    "Connect webhooks to actions in a visual editor. Kafka workers run each workflow in the background.",
  portfolio:
    "My previous site, with keyboard shortcuts, Markdown project pages and a console for exploring my work.",
};
const titles = {
  "code-from-mobile": [
    "Termux + Tailscale",
    "How I used SSH and a phone to write code, docs and slides for a hackathon.",
  ],
  "terraform-localstack": [
    "Infrastructure",
    "Spin up an EC2 instance locally, connect to it and tear it down without an AWS account.",
  ],
  daemon: ["Linux", "Build a background process in C, follow its logs and let systemd manage it."],
  "intro-to-rust-macros": [
    "Rust",
    "Start with a declarative macro, then build a procedural one to generate code at compile time.",
  ],
  "docker-beginner": [
    "Containers",
    "From your first container to building images, connecting services and managing volumes.",
  ],
};
const scene = {
  "quick-edit": `<div class="stage video-stage"><div class="cut-window"><div class="window-bar"><i></i><i></i><i></i><span>demo.mp4</span></div><div class="wave">${Array.from({ length: 79 }, (_, i) => `<i style="--bar:${Math.round(9 + Math.abs(Math.sin(i * 0.31) * Math.sin(i * 1.13)) * 77)}%"></i>`).join("")}<b></b><b></b><em></em></div><div class="miniline"><span>03:48</span><span>−30.25s</span><span>03:18</span></div></div></div>`,
  redyx: `<div class="stage forum-stage"><div class="forum-window"><div class="miniline"><span class="forum-brand">r<span>/</span>redyx</span><span>•••</span></div><div class="post"><b>↑<br>12<br>↓</b><div><small>r / programming</small><strong>How do you shard a feed?</strong><span></span><span></span></div></div><div class="thread"><i></i><span></span><span></span></div></div></div>`,
  foccus: `<div class="stage clock-stage"><div class="time-window"><div class="window-bar"><i></i><i></i><i></i><span>Foccus</span></div><div class="tiles"><b>2</b><b>5</b><em>:</em><b>0</b><b>0</b></div><div class="dots"><i></i><i></i><i></i><i></i></div></div></div>`,
  typecast: `<div class="stage key-stage"><div class="keys"><kbd>ctrl</kbd><kbd>shift</kbd><kbd>p</kbd></div></div>`,
};
export function makeCards({ I, esc, img, link, href, pj, post, media, date, base }) {
  const action = (p, url, name, icon) =>
    `<a href="${url}" aria-label="${p.title} ${name}" title="${p.title} · ${name}">${I(icon, "currentColor", 15)}${name}</a>`;
  function projectCard(p) {
    const ext = [
      p.githubLink && action(p, p.githubLink, "code", "CodeXml"),
      p.liveLink &&
        action(
          p,
          p.liveLink,
          p.slug === "quick-edit" ? "docs" : "live",
          p.slug === "quick-edit" ? "BookOpen" : "ArrowUpRight",
        ),
    ]
      .filter(Boolean)
      .join("");
    return `<article class="work-card" id="${p.slug === "quick-edit" ? "quickedit" : p.slug}">
    <div class="work-art" aria-hidden="true">${scene[p.slug] || img(media(p)[0], "")}</div>
    <div class="work-text">
      <h3>${link(pj(p), esc(p.title), "work-link")}</h3>
      <p>${projectDeck[p.slug]}</p>
      <div class="work-foot">
        <span class="case-arrow" aria-hidden="true">read case study ${I("ArrowRight", "currentColor", 16)}</span>
        <div class="direct">${ext}</div>
      </div>
    </div>
  </article>`;
  }
  function articleCard(p, i) {
    const [topic, copy] = titles[p.slug];
    return `<a class="writing" data-filter="${esc(p.tags.join("|"))}" href="${href(post(p))}">
    <div class="post-text">
      <h3>${esc(p.title)}</h3>
      <p>${copy}</p>
      <div class="post-foot">
        <time datetime="${esc(p.date)}">${date(p.date)}</time>
        <span>${esc(topic)}</span>
        ${I("ArrowRight", "currentColor", 17)}
      </div>
    </div>
    <div class="jacket">${img(base + "media/cover-" + p.slug + ".webp", "", i === 0 ? "eager" : "lazy")}</div>
  </a>`;
  }
  return { projectCard, articleCard };
}
