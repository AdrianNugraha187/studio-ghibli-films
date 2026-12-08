import { Link } from "@tanstack/react-router";

export default function Navbar() {
  return (
    <nav
      aria-label="Navigasi utama"
      className="bg-surface border-b border-border transition-colors duration-150"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="font-display text-xl font-semibold tracking-tight text-ink hover:text-accent transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
        >
          GhibliDB
        </Link>

        <div className="flex items-center gap-6">
          <Link
            to="/"
            activeOptions={{ exact: true }}
            activeProps={{ className: "text-ink font-medium" }}
            inactiveProps={{ className: "text-muted hover:text-ink" }}
            className="text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm px-1 py-0.5"
          >
            Katalog
          </Link>
          <Link
            to="/about"
            activeProps={{ className: "text-ink font-medium" }}
            inactiveProps={{ className: "text-muted hover:text-ink" }}
            className="text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm px-1 py-0.5"
          >
            About
          </Link>
        </div>
      </div>
    </nav>
  );
}
