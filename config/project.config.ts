export interface Project {
  title: string;
  slug: string;
  description: string;
  images: readonly [string, ...string[]];
  liveLink?: string;
  githubLink?: string;
  techStack: readonly string[];
  publishedAt: string;
}

export const ProjectData = [
  {
    title: "QuickEdit",
    slug: "quick-edit",
    publishedAt: "2026-03-21",
    description:
      "A local-first video editing CLI that removes silence and inactive sections with speech and motion analysis, generates subtitles, writes timeline JSON, and optionally uses transcript-aware LLM cuts only when explicitly enabled.",
    images: [
      "https://framerusercontent.com/images/ffaqSL56A5YWJbWfN6F5yjH31xQ.png?width=1200&height=723",
    ],
    githubLink: "https://github.com/idityaGE/quick-edit",
    liveLink: "https://idityaGE.github.io/quick-edit/",
    techStack: [
      "Python",
      "FFmpeg",
      "FFprobe",
      "faster-whisper",
      "OpenCV",
      "NumPy",
      "Click",
      "Rich",
      "Anthropic",
      "Gemini",
    ],
  },
  {
    title: "Redyx",
    slug: "redyx",
    publishedAt: "2026-02-22",
    description:
      "An anonymous, community-driven discussion platform inspired by Reddit, built from scratch as a distributed system. 12 Go microservices communicating over gRPC, fronted by Envoy, with Kafka for async workflows, consistent-hashing-based database sharding, and full Kubernetes deployment with observability.",
    images: [
      "https://raw.githubusercontent.com/idityaGE/redyx/main/.github/images/Screenshot_20260411_225027.png",
    ],
    githubLink: "https://github.com/idityaGE/redyx",
    techStack: [
      "Go",
      "gRPC",
      "Envoy",
      "Apache Kafka",
      "PostgreSQL",
      "ScyllaDB",
      "Redis",
      "Meilisearch",
      "MinIO",
      "Kubernetes",
      "Prometheus",
      "Grafana",
      "OpenTelemetry",
      "Astro",
      "Svelte",
    ],
  },
  {
    title: "Foccus",
    slug: "foccus",
    publishedAt: "2026-02-15",
    description:
      "A minimal Pomodoro timer with a retro flip-clock display. Built with Tauri (Rust + React), it features customizable work/break sessions, desktop notifications, system tray integration, mini mode, and always-on-top support.",
    images: [
      "https://raw.githubusercontent.com/idityaGE/foccus/main/.github/image0.png",
      "https://raw.githubusercontent.com/idityaGE/foccus/main/.github/image1.png",
      "https://raw.githubusercontent.com/idityaGE/foccus/main/.github/image2.png",
    ],
    githubLink: "https://github.com/idityaGE/foccus",
    techStack: ["Tauri", "React", "TypeScript", "Rust", "Vite", "ShadCN UI"],
  },
  {
    title: "TypeCast",
    slug: "typecast",
    publishedAt: "2025-08-07",
    description:
      "TypeCast is a lightweight, cross‑platform desktop overlay that shows your keystrokes while you record or present. Built with Tauri (Rust + React), it stays always‑on‑top, is click‑through, and appears on all workspaces without getting in your way.",
    images: [
      "https://ik.imagekit.io/nnp1iszdfe/typecast.png?updatedAt=1754679270290",
      "https://ik.imagekit.io/nnp1iszdfe/typecast2.png?updatedAt=1754679273819",
    ],
    githubLink: "https://github.com/idityaGE/TypeCast",
    techStack: ["Tauri", "React", "TypeScript", "Rust", "TailwindCSS"],
  },
  {
    title: "Solana Token Launchpad",
    slug: "solana-token-launchpad",
    publishedAt: "2025-03-17",
    description:
      "A powerful web application that enables users to launch their own tokens on the Solana blockchain with complete metadata support.",
    images: [
      "https://ik.imagekit.io/nnp1iszdfe/Portfolio/project-media/pika-1760295469463-1xn.png?updatedAt=1760295900444",
      "https://ik.imagekit.io/nnp1iszdfe/Portfolio/project-media/solana.png?updatedAt=1750187263196",
      "https://res.cloudinary.com/dwdbqwqxk/image/upload/v1742220433/Screenshot_2025-03-17_142015_wbvw1o.png",
    ],
    githubLink: "https://github.com/idityaGE/Solana-Token-Lauchpad",
    liveLink: "https://solana-token-lauchpad.vercel.app/",
    techStack: [
      "React",
      "TypeScript",
      "TailwindCSS",
      "Shadcn",
      "Solana Web3.js",
      "Solana SPL Token",
      "Anza Wallet Adapter",
    ],
  },
  {
    title: "ExpTrack",
    slug: "exptrack",
    publishedAt: "2025-10-03",
    description:
      "A simple Expense Tracker App built with Expo (React Native) for the frontend and Rust (Axum) for the backend. The app allows users to track their expenses by adding, viewing, and categorizing them.",
    images: [
      "https://github.com/idityaGE/ExpTrack/raw/master/.github/images/poster.png",
    ],
    githubLink: "https://github.com/idityaGE/ExpTrack",
    techStack: [
      "Expo",
      "Axum",
      "Rust",
      "Nativewind",
      "React Native Reusables",
      "Tanstack Query",
      "React Hook Form",
      "Zod",
      "Gifted Charts",
      "SQLx",
      "Postgres",
    ],
  },
  {
    title: "Hyper Digital",
    slug: "hyperdigital",
    publishedAt: "2025-04-05",
    description:
      "A full-service digital agency offering web development, mobile applications, UI/UX design, and digital marketing solutions. We help businesses transform their digital presence with cutting-edge technology and strategic expertise tailored to their unique needs and goals.",
    images: [
      "https://ik.imagekit.io/nnp1iszdfe/Portfolio/project-media/hyper.png?updatedAt=1750187264242",
      "https://res.cloudinary.com/dwdbqwqxk/image/upload/v1743961458/Screenshot_2025-04-05_195352_txevuu.png",
      "https://res.cloudinary.com/dwdbqwqxk/image/upload/v1743961456/Screenshot_2025-04-05_195334_elsa83.png",
    ],
    liveLink: "https://www.hyperdigital.in/",
    techStack: [
      "Next.js",
      "TypeScript",
      "Cal.com",
      "Node.js",
      "Nodemailer",
      "Motion",
      "shadcn ui",
    ],
  },
  {
    title: "Blind Chat",
    slug: "blind-chat",
    publishedAt: "2024-12-20",
    description:
      "An open-source web app for college students to connect using their official email IDs. Easily customizable for any college with a simple config file.",
    images: [
      "https://ik.imagekit.io/nnp1iszdfe/Portfolio/project-media/blindchat.png?updatedAt=1750187264225",
      "https://res.cloudinary.com/dwdbqwqxk/image/upload/v1735418264/Screenshot_2024-12-29_013419_wxu05k.png",
    ],
    githubLink: "https://github.com/idityaGE/Blind-Chat",
    liveLink: "https://blind-curaj.vercel.app/",
    techStack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Socket.io",
      "Nodemailer",
      "Redis",
      "Prisma",
      "Postgres",
      "shadcn ui",
    ],
  },
  {
    title: "_Zapier",
    slug: "zapier",
    publishedAt: "2024-10-21",
    description:
      "An open-source app to automate workflows with a trigger-action framework. Easily connect apps, customize integrations, and boost productivity. Perfect for seamless task automation and workflow management.",
    images: [
      "https://ik.imagekit.io/nnp1iszdfe/Portfolio/project-media/zapppp.png?updatedAt=1750187837025",
      "https://res.cloudinary.com/dwdbqwqxk/image/upload/v1735663950/Screenshot_2024-12-31_213824_jz4kh8.png",
    ],
    githubLink: "https://github.com/idityaGE/_zapier",
    techStack: [
      "Apach Kafka",
      "Turborepo",
      "Next.js",
      "Zustand",
      "TypeScript",
      "Node.js",
      "Express",
      "Nodemailer",
      "Prisma",
      "Postgres",
      "shadcn ui",
      "zod",
    ],
  },
  {
    title: "Portfolio",
    slug: "portfolio",
    publishedAt: "2024-08-13",
    description:
      "A sleek, minimalist portfolio template with dynamic animations, dark/light mode, and responsive design. Features include project showcases, interactive skill CLI and performance optimizations for lightning-fast load times.",
    images: [
      "https://ik.imagekit.io/nnp1iszdfe/old-portfolio/images/yehhh.png?updatedAt=1750186732732",
    ],
    liveLink: "https://old.iditya.me/",
    githubLink: "https://github.com/idityaGE/old.iditya.me",
    techStack: [
      "React",
      "TailwindCSS",
      "Shadcn UI",
      "Motion",
      "React Markdown",
      "React Router Dom",
    ],
  },
] satisfies readonly Project[];
