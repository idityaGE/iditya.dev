import { Link } from "next-view-transitions";

export const BackButton = ({
  href,
  label,
}: {
  href: string;
  label: string;
}) => {
  return (
    <div className="flex items-baseline">
      <Link href={href} className="text-xs hover:text-brand font-mono">
        {label}
      </Link>
    </div>
  );
};
