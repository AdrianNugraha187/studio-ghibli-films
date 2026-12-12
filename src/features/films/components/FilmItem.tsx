import { Link } from "@tanstack/react-router";
import type { FilmCardData } from "../types/film";
import WatchlistButton from "./WatchlistButton";

interface FilmItemProps {
  film: FilmCardData;
}

export default function FilmItem({ film }: FilmItemProps) {
  const displayTitle = film.title || film.original_title;

  return (
    <article className="h-full relative flex flex-col overflow-hidden rounded-lg border border-border bg-surface transition-colors">
      <div className="absolute top-2 right-2 z-10">
        <WatchlistButton film={film} />
      </div>
      <Link
        to="/films/$filmId"
        params={{ filmId: film.id }}
        className="group flex flex-col h-full bg-surface border border-border rounded-lg overflow-hidden transition-colors duration-150 hover:border-ink/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <div className="relative bg-surface-subtle overflow-hidden">
          {film.image ? (
            <img
              src={film.image}
              alt={displayTitle}
              loading="lazy"
              className="aspect-2/3 w-full object-cover block"
            />
          ) : (
            <div className="aspect-2/3 w-full flex items-center justify-center px-3 text-center text-xs text-muted">
              Poster tidak tersedia
            </div>
          )}
          <span
            aria-label={`Skor Rotten Tomatoes ${film.rt_score} persen`}
            className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-sm text-xs font-semibold tracking-tight bg-surface/95 text-ink border border-border"
          >
            RT {film.rt_score}%
          </span>
        </div>

        <div className="flex flex-col flex-1 p-3.5 gap-1">
          <h2 className="font-display text-base font-semibold leading-snug text-ink line-clamp-1 group-hover:text-accent transition-colors duration-150">
            {displayTitle}
          </h2>
          <p className="text-xs text-muted line-clamp-1">
            {film.original_title}
          </p>

          <div className="mt-auto pt-2.5 border-t border-border/70 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-muted">
            <span className="truncate max-w-full font-medium text-ink/85">
              {film.director}
            </span>
            <span aria-hidden="true">•</span>
            <span>{film.release_date}</span>
            <span aria-hidden="true">•</span>
            <span>{film.running_time} mnt</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
