import { Link } from "@tanstack/react-router";
import { useWatchlistStore } from "../../features/films/stores/useWatchlistStore";
import { useThemeStore } from "../../features/films/stores/useThemeStore";

export default function Navbar() {
  const watchlistCount = useWatchlistStore((state) => state.films.length);
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  const isDark = theme === "dark";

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

        <div className="flex items-center gap-4 sm:gap-6">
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
            to="/watchlist"
            activeProps={{ className: "text-ink font-medium" }}
            inactiveProps={{ className: "text-muted hover:text-ink" }}
            className="text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm px-1 py-0.5"
          >
            Watchlist {watchlistCount > 0 && <span>({watchlistCount})</span>}
          </Link>
          <Link
            to="/about"
            activeProps={{ className: "text-ink font-medium" }}
            inactiveProps={{ className: "text-muted hover:text-ink" }}
            className="text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm px-1 py-0.5"
          >
            About
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
            title={isDark ? "Mode terang" : "Mode gelap"}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface border border-border text-ink hover:bg-canvas transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {isDark ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                className="w-4 h-4"
              >
                <circle cx="10" cy="10" r="3.5" />
                <path
                  strokeLinecap="round"
                  d="M10 2.5v1.5M10 16v1.5M2.5 10H4M16 10h1.5M4.7 4.7l1.05 1.05M14.25 14.25l1.05 1.05M15.3 4.7l-1.05 1.05M5.75 14.25 4.7 15.3"
                />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.2 12.1A6.75 6.75 0 0 1 7.9 3.8a6.75 6.75 0 1 0 8.3 8.3Z"
                />
              </svg>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
