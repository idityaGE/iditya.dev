import { BASE_URL, LinkData, PersonalData } from "@/config/personal.config"

export const siteConfig = {
  name: "iditya.dev",
  title: "Adi",
  description: "Hi, I'm Adii, I'm a software engineer based in India. I loves coding, Linux, and breaking stuff to learn.",
  keywords: [
    "Aditya Portfolio",
    "iditya",
    "idityage",
    "Aditya",
    "adi",
    "adii",
    "iditya.dev",
    "github.com/idityaGE",
    "programmer",
    "developer",
    "engineer",
    "x.com/idityage",
  ],
  siteUrl: BASE_URL,
  creator: {
    name: PersonalData.name,
    url: BASE_URL,
    email: LinkData.gmail
  },
  ogImage: "/og-image.png",
  links: {
    x: LinkData.x.url,
    github: LinkData.github,
  },
}
