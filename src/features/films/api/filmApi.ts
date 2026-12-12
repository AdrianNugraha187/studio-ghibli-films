import type { Film, FilmCardData } from "../types/film";

const BASE_URL = "https://ghibliapi.vercel.app";

export function toFilmCardData(item: Film): FilmCardData {
  return {
    id: item.id,
    title: item.title,
    original_title: item.original_title,
    image: item.image,
    director: item.director,
    release_date: item.release_date,
    running_time: item.running_time,
    rt_score: item.rt_score,
  };
}

async function fetchJson<T>(
  endpoint: string,
  signal?: AbortSignal,
): Promise<T> {
  const res = await fetch(`${BASE_URL}${endpoint}`, { signal });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: Failed to fetch (${res.statusText})`);
  }

  return res.json() as Promise<T>;
}

export async function fetchFilmList(
  signal?: AbortSignal,
): Promise<FilmCardData[]> {
  const data = await fetchJson<Film[]>("/films", signal);
  return data.map(toFilmCardData);
}

export async function fetchFilmById(
  id: string,
  signal?: AbortSignal,
): Promise<Film> {
  const data = await fetchJson<Film>(`/films/${id}`, signal);
  return data;
}
