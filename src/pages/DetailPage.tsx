import { Link } from "@tanstack/react-router";
import { useFilmDetail } from "../features/films/hooks/useFilmDetail";

interface DetailPageProps {
  filmId: string;
}

export default function DetailPage({ filmId }: DetailPageProps) {
  const { data: film, isError, isLoading, error } = useFilmDetail(filmId);

  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  if (isError) {
    return <p>Error: {error.message}</p>;
  }

  if (!film) {
    return <p>Data film tidak ditemukan.</p>;
  }

  const filmTitle = film.title || film.original_title;

  return (
    <article>
      <nav aria-label="Breadcrumb">
        <Link to="/">Kembali ke Katalog Film</Link>
      </nav>

      <header>
        {film.movie_banner && (
          <figure>
            <img src={film.movie_banner} alt={`Cuplikan adegan ${filmTitle}`} />
            <figcaption>Banner adegan dari {filmTitle}</figcaption>
          </figure>
        )}

        <hgroup>
          <h1>{filmTitle}</h1>
          <p lang="ja">{film.original_title}</p>
          <p>
            <i>{film.original_title_romanised}</i>
          </p>
        </hgroup>
      </header>

      <section aria-labelledby="poster-heading">
        <h2 id="poster-heading">Poster Resmi</h2>
        {film.image ? (
          <figure>
            <img src={film.image} alt={`Poster resmi ${filmTitle}`} />
            <figcaption>Poster rilis {filmTitle}</figcaption>
          </figure>
        ) : (
          <p>Poster tidak tersedia.</p>
        )}
      </section>

      <section aria-labelledby="sinopsis-heading">
        <h2 id="sinopsis-heading">Sinopsis</h2>
        <p>{film.description}</p>
      </section>

      <section aria-labelledby="informasi-heading">
        <h2 id="informasi-heading">Informasi Produksi</h2>
        <dl>
          <dt>Sutradara</dt>
          <dd>{film.director}</dd>

          <dt>Produser</dt>
          <dd>{film.producer}</dd>

          <dt>Tahun Rilis</dt>
          <dd>
            <time dateTime={film.release_date}>{film.release_date}</time>
          </dd>

          <dt>Durasi</dt>
          <dd>
            <time dateTime={`PT${film.running_time}M`}>
              {film.running_time} menit
            </time>
          </dd>

          <dt>Skor Rotten Tomatoes</dt>
          <dd>
            <data value={film.rt_score}>{film.rt_score}%</data>
          </dd>
        </dl>
      </section>

      <footer>
        <p>
          Sumber data API:{" "}
          <a href={film.url} target="_blank" rel="noreferrer">
            {film.url}
          </a>
        </p>
      </footer>
    </article>
  );
}
