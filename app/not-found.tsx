import Link from "next/link";
import { GreenArrow } from "@/components/ui/display";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-3">
      <div className="w-full max-w-sm border bg-background">
        <div className="px-3 py-2 border-b bg-muted/70">
          <h1 className="text-sm font-mono font-bold uppercase tracking-wider">
            Page not found
          </h1>
        </div>

        <div className="p-3 space-y-3">
          <p className="text-xs font-mono text-red-500">
            The requested page does not exist.
          </p>
          <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
            <GreenArrow />
            <span>
              the page you requested does not exist.
            </span>
          </div>
        </div>

        {/* Action */}
        <div className="border-t px-3 py-2 bg-muted/20">
          <Link
            href="/"
            className="text-xs font-mono text-muted-foreground hover:text-green-500 transition-colors"
          >
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
