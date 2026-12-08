import type { FilmCardData } from "../types/film";
import FilmItem from "./FilmItem";

interface FilmListProps {
  films: FilmCardData[];
}

export default function FilmList({ films }: FilmListProps) {
  if (films.length === 0) {
    return <p>Tidak ada film</p>;
  }
  return (
    <ul>
      {films.map((film) => (
        <li key={film.id}>
          <FilmItem film={film} />
        </li>
      ))}
    </ul>
  );
}
