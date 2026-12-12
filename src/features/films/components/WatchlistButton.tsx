import type React from "react";
import { useWatchlistStore } from "../stores/useWatchlistStore";
import type { FilmCardData } from "../types/film";

interface WatchlistButtonProps {
  film: FilmCardData;
  variant?: "card" | "detail";
}

export default function WatchlistButton({
  film,
  variant = "card",
}: WatchlistButtonProps) {
  const toggleWatchlist = useWatchlistStore((state) => state.toggleWatchlist);
  const isSaved = useWatchlistStore((state) =>
    state.films.some((item) => item.id === film.id),
  );

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    toggleWatchlist(film);
  };

  const sizeClasses =
    variant === "detail"
      ? "px-4 py-2 text-sm gap-2"
      : "px-2.5 py-1.5 text-xs gap-1.5";

  const stateClasses = isSaved
    ? "bg-accent text-accent-ink border-accent hover:opacity-90"
    : "bg-surface/90 text-ink border-border hover:bg-surface-subtle hover:border-ink/35";

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isSaved}
      className={`inline-flex items-center justify-center font-medium rounded-md border cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${sizeClasses} ${stateClasses}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill={isSaved ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.75"
        className={variant === "detail" ? "w-4 h-4 shrink-0" : "w-3.5 h-3.5 shrink-0"}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 3.75A1.75 1.75 0 0 1 6.75 2h6.5A1.75 1.75 0 0 1 15 3.75v13.5l-5-3-5 3V3.75Z"
        />
      </svg>
      <span>
        {isSaved ? "Tersimpan di watchlist" : "Tambahkan ke watchlist"}
      </span>
    </button>
  );
}
