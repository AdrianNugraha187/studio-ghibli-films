import { useQuery } from "@tanstack/react-query";
import { fetchFilmList } from "../api/filmApi";

export function useFilms() {
  return useQuery({
    queryKey: ["films"],
    queryFn: ({ signal }) => fetchFilmList(signal),
    staleTime: 1000 * 60 * 10, // 10 menit
    gcTime: 1000 * 60 * 15, // 15 menit
  });
}
