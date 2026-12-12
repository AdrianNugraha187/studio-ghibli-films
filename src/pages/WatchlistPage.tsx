import { Link } from "@tanstack/react-router";
import { useWatchlistStore } from "../features/films/stores/useWatchlistStore";
import FilmList from "../features/films/components/FilmList";

export default function WatchlistPage() {
  const films = useWatchlistStore((state) => state.films);
  const clearWatchlist = useWatchlistStore((state) => state.clearWatchlist);

  return (
    <section
      aria-labelledby="watchlist-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
    >
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 mb-8 border-b border-border">
        <div>
          <h1
            id="watchlist-heading"
            className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink"
          >
            Watchlist saya
          </h1>
          {films.length > 0 && (
            <p className="text-sm text-muted mt-1.5">
              {films.length} Film tersimpan
            </p>
          )}
        </div>

        {films.length > 0 && (
          <div className="shrink-0">
            <button
              type="button"
              onClick={clearWatchlist}
              className="px-3.5 py-2 text-xs font-medium text-muted bg-surface border border-border rounded-md cursor-pointer transition-colors duration-150 hover:text-ink hover:bg-surface-subtle hover:border-ink/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Kosongkan Watchlist
            </button>
          </div>
        )}
      </header>

      {films.length === 0 ? (
        <div className="bg-surface border border-border rounded-lg p-10 sm:p-12 text-center max-w-lg mx-auto my-8">
          <p className="text-sm sm:text-base text-muted mb-5">
            Belum ada film yang disimpan di watchlist
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-md bg-accent text-accent-ink transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            Jelajahi Katalog Film
          </Link>
        </div>
      ) : (
        <FilmList films={films} />
      )}
    </section>
  );
}
