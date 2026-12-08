import type { FilmCardData } from "../types/film";
import FilmItem from "./FilmItem";

interface FilmListProps {
  films: FilmCardData[];
}

export default function FilmList({ films }: FilmListProps) {
  if (films.length === 0) {
    return (
      <div className="bg-surface border border-border rounded-lg p-10 text-center">
        <p className="text-sm text-muted">Tidak ada film</p>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
      {films.map((film) => (
        <li key={film.id} className="min-w-0">
          <FilmItem film={film} />
        </li>
      ))}
    </ul>
  );
}
