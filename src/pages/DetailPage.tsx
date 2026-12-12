import { Link } from "@tanstack/react-router";
import { useFilmDetail } from "../features/films/hooks/useFilmDetail";
import WatchlistButton from "../features/films/components/WatchlistButton";
import { toFilmCardData } from "../features/films/api/filmApi";

interface DetailPageProps {
  filmId: string;
}

export default function DetailPage({ filmId }: DetailPageProps) {
  const { data: film, isError, isLoading, error } = useFilmDetail(filmId);

  if (isLoading) {
    return (
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-surface border border-border rounded-lg p-8 text-center">
          <h2 className="text-base font-medium text-ink">
            Memuat detail film...
          </h2>
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div
          role="alert"
          className="bg-surface border border-border rounded-lg p-6 text-sm text-ink"
        >
          <p className="font-medium">Gagal memuat detail film</p>
          <p className="text-muted mt-1">{error.message}</p>
        </div>
      </section>
    );
  }

  if (!film) {
    return (
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-surface border border-border rounded-lg p-8 text-center space-y-4">
          <p className="text-sm text-muted">Data film tidak ditemukan.</p>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
          >
            Kembali ke Katalog Film
          </Link>
        </div>
      </section>
    );
  }

  const filmTitle = film.title || film.original_title;

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
        >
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
              d="M12.5 5 7.5 10l5 5"
            />
          </svg>
          <span>Kembali ke Katalog Film</span>
        </Link>
      </nav>

      {film.movie_banner && (
        <figure className="mb-8">
          <img
            src={film.movie_banner}
            alt={`Cuplikan adegan ${filmTitle}`}
            className="w-full max-h-96 aspect-video object-cover object-center rounded-xl border border-border bg-surface-subtle block"
          />
          <figcaption className="mt-2 text-xs text-muted">
            Banner adegan dari {filmTitle}
          </figcaption>
        </figure>
      )}

      <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8 items-start">
        <section aria-labelledby="poster-heading" className="min-w-0">
          <h2 id="poster-heading" className="sr-only">
            Poster Resmi
          </h2>
          {film.image ? (
            <figure>
              <img
                src={film.image}
                alt={`Poster resmi ${filmTitle}`}
                className="aspect-2/3 w-full object-cover rounded-lg border border-border bg-surface-subtle block"
              />
              <figcaption className="mt-2 text-xs text-muted">
                Poster rilis {filmTitle}
              </figcaption>
            </figure>
          ) : (
            <div className="aspect-2/3 w-full flex items-center justify-center rounded-lg border border-border bg-surface-subtle px-4 text-center text-xs text-muted">
              <p>Poster tidak tersedia.</p>
            </div>
          )}
        </section>

        <div className="min-w-0 space-y-8">
          <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-6 border-b border-border">
            <hgroup className="space-y-1.5 min-w-0">
              <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
                {filmTitle}
              </h1>
              <p lang="ja" className="text-base text-muted">
                {film.original_title}
              </p>
              <p className="text-sm text-muted">
                <i>{film.original_title_romanised}</i>
              </p>
            </hgroup>

            <div className="shrink-0">
              <WatchlistButton film={toFilmCardData(film)} variant="detail" />
            </div>
          </header>

          <section aria-labelledby="sinopsis-heading" className="space-y-2.5">
            <h2
              id="sinopsis-heading"
              className="font-display text-xl font-semibold text-ink"
            >
              Sinopsis
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-ink/90 max-w-prose">
              {film.description}
            </p>
          </section>

          <section aria-labelledby="informasi-heading" className="space-y-3">
            <h2
              id="informasi-heading"
              className="font-display text-xl font-semibold text-ink"
            >
              Informasi Produksi
            </h2>
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-surface border border-border rounded-lg p-4 sm:p-5">
              <div className="space-y-1">
                <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                  Sutradara
                </dt>
                <dd className="text-sm font-medium text-ink">
                  {film.director}
                </dd>
              </div>

              <div className="space-y-1">
                <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                  Produser
                </dt>
                <dd className="text-sm font-medium text-ink">
                  {film.producer}
                </dd>
              </div>

              <div className="space-y-1">
                <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                  Tahun Rilis
                </dt>
                <dd className="text-sm font-medium text-ink">
                  <time dateTime={film.release_date}>{film.release_date}</time>
                </dd>
              </div>

              <div className="space-y-1">
                <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                  Durasi
                </dt>
                <dd className="text-sm font-medium text-ink">
                  <time dateTime={`PT${film.running_time}M`}>
                    {film.running_time} menit
                  </time>
                </dd>
              </div>

              <div className="space-y-1">
                <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                  Skor Rotten Tomatoes
                </dt>
                <dd className="text-sm font-medium text-ink">
                  <data value={film.rt_score}>{film.rt_score}%</data>
                </dd>
              </div>
            </dl>
          </section>
        </div>
      </div>

      <footer className="mt-10 pt-6 border-t border-border text-xs text-muted">
        <p className="break-all">
          Sumber data API:{" "}
          <a
            href={film.url}
            target="_blank"
            rel="noreferrer"
            className="text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
          >
            {film.url}
          </a>
        </p>
      </footer>
    </article>
  );
}
