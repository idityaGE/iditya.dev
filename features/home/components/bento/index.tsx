import { ConnectCard } from "./cards/connect";
import { Projects } from "./cards/project";
import { BlogCard } from "./cards/blog";
import { Atom, BookIcon, Link } from "lucide-react";
import {
  BentoCard,
  BentoGrid,
  type BentoCardProps,
} from "@/components/ui/magicui/bento-grid";

export const Bento = () => {
  const features: BentoCardProps[] = [
    {
      Icon: Link,
      name: "connect",
      background: <ConnectCard />,
      className: "md:col-span-4",
    },
    {
      Icon: Atom,
      name: "projects",
      background: <Projects />,
      className: "md:col-span-4",
    },
    {
      Icon: BookIcon,
      name: "blogs",
      background: <BlogCard />,
      className: "md:col-span-4",
    },
  ];

  const renderBentoCard = (feature: BentoCardProps) => (
    <BentoCard
      key={feature.name}
      name={feature.name}
      background={feature.background}
      Icon={feature.Icon}
      className={feature.className}
      isIconHidden={feature.isIconHidden}
      makeAbsolute={feature.makeAbsolute}
    />
  );

  return (
    <BentoGrid className="md:grid-cols-4">
      {features.map(renderBentoCard)}
    </BentoGrid>
  );
};
