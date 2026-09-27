import { Bento } from "@/features/home/components/bento";
import { Hero } from "@/features/home/components/hero";
import { ExperienceSection } from "@/features/home/components/experience-card";
import { OpenSourceContributions } from "@/features/home/components/open-source-contributions";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
  description: "Welcome to my personal portfolio - Software Engineer, Full Stack Developer, and Open Source Enthusiast",
};

const Home = () => {
  return (
    <main className="font-mono">
      <Hero />
      <Bento />
      <ExperienceSection />
      <OpenSourceContributions />
    </main>
  );
};

export default Home;
