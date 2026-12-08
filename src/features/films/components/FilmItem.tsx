import { Link } from "@tanstack/react-router";
import type { FilmCardData } from "../types/film";

interface FilmItemProps {
  film: FilmCardData;
}

export default function FilmItem({ film }: FilmItemProps) {
  const displayTitle = film.title || film.original_title;
  return (
    <article>
      <Link to="/films/$filmId" params={{ filmId: film.id }}>
        {film.image ? (
          <img src={film.image} alt={displayTitle} loading="lazy" />
        ) : (
          <div>Poster tidak tersedia</div>
        )}{" "}
        <h2>{displayTitle}</h2>
        <p>{film.original_title}</p>
        <div>
          <span>{film.director}</span> • <span>{film.release_date}</span> •{" "}
          <span>{film.running_time} mnt</span> •{" "}
          <span>RT {film.rt_score}%</span>
        </div>
      </Link>
    </article>
  );
}
