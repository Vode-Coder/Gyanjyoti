import { Link } from "react-router-dom";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto px-4 py-28 text-center">
      <Compass className="mx-auto text-kestrel-500 mb-4" size={40} />
      <h1 className="font-display text-3xl font-semibold text-ink dark:text-white mb-2">Page not found</h1>
      <p className="text-sm text-ink-soft dark:text-white/55 mb-6">
        The page you're looking for doesn't exist or may have moved.
      </p>
      <Link to="/" className="inline-flex rounded-xl bg-ink dark:bg-white text-paper dark:text-navy-950 font-semibold px-5 py-2.5 text-sm">
        Back to Home
      </Link>
    </div>
  );
}
