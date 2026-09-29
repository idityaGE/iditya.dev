export interface Experience {
  company: string;
  position: string;
  type: "Job" | "Internship" | "Education";
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
  techStack: string[];
  logo?: string;
  companyUrl?: string;
}

export const PersonalData = {
  name: "Aditya",
  title: "Student / Coder",
  avatar:
    "https://i.pinimg.com/736x/35/2b/03/352b03faa5630e37e1efbb9798b633e1.jpg",
};


export const ExperienceData: Experience[] = [
  {
    company: "Hooman Digital",
    position: "Software Engineer Intern",
    type: "Internship",
    location: "Virtual",
    startDate: "Oct 2025",
    endDate: "Nov 2025",
    description: [
      "Worked on AI-driven products using MCP and AI SDK, building and integrating intelligent chat and automation workflows",
      "Contributed to the Nosana-deployer MCP project and its chat integration",
      "Integrated Stripe payments to chartor.ai, including secure checkout flows and webhook handling",
      "Designed, containerized, and deployed services on AWS ECS with Secrets Manager",
      "Built CI/CD pipelines using GitHub Actions for automated production deployments",
      "Worked across Next.js, Express.js, and Electron.js, improving stability and developer experience",
    ],
    techStack: [
      "Next.js",
      "Express.js",
      "Electron.js",
      "AWS ECS",
      "Stripe",
      "GitHub Actions",
      "Docker",
      "MCP",
      "AI SDK",
    ],
    logo: "https://www.hooman.digital/favicon.svg",
    companyUrl: "https://hooman.digital",
  },
];

export const LinkData = {
  x: {
    url: "https://x.com/idityage",
    handle: "@idityage",
  },
  github: "https://github.com/idityaGE",
  linkedin: "https://www.linkedin.com/in/idityage/",
  leetcode: "https://leetcode.com/u/idityage/",
  gmail: "idityage@gmail.com",
  mail: "mailto:idityage@gmail.com?subject=Hello%20!",
};

export const GITHUB_USERNAME = "idityaGE";
export const BASE_URL = "https://iditya.dev";
