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
      Icon: Atom,
      name: "projects",
      background: <Projects />,
      className: "md:col-start-1 md:col-end-5 md:row-start-1 md:row-end-2",
    },
    {
      Icon: Link,
      name: "connect",
      background: <ConnectCard />,
      className: "md:col-start-1 md:col-end-3 md:row-start-2 md:row-end-3",
    },
    {
      Icon: BookIcon,
      name: "blogs",
      background: <BlogCard />,
      className: "md:col-start-3 md:col-end-5 md:row-start-2 md:row-end-3",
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
