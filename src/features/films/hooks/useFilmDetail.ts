import { useQuery } from "@tanstack/react-query";
import { fetchFilmById } from "../api/filmApi";

export function useFilmDetail(filmId: string) {
  return useQuery({
    queryKey: ["films", "detail", filmId],
    queryFn: ({ signal }) => fetchFilmById(filmId, signal),
    enabled: Boolean(filmId),
    staleTime: 1000 * 60 * 10,
  });
}
