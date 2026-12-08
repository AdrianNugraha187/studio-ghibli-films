import { getRouteApi } from "@tanstack/react-router";
import FilmList from "../features/films/components/FilmList";
import { useFilms } from "../features/films/hooks/useFilms";
import { useMemo } from "react";
import SearchBar from "../features/films/components/SearchBar";
import type { SortOption } from "../routes";
import SortSelect from "../features/films/components/SortSelect";

const routeApi = getRouteApi("/");

export default function HomePage() {
  const { data, isError, isLoading, error } = useFilms();
  const { q = "", sort = "default" } = routeApi.useSearch();
  const navigate = routeApi.useNavigate();

  const handleSearchChange = (newQuery: string) => {
    navigate({
      search: (prev) => {
        return {
          ...prev,
          q: newQuery.trim() ? newQuery : undefined,
        };
      },
      replace: true,
    });
  };

  const handleSortChange = (newSort: SortOption) => {
    navigate({
      search: (prev) => ({
        ...prev,
        sort: newSort === "default" ? undefined : newSort,
      }),
      replace: true,
    });
  };

  const processedFilms = useMemo(() => {
    const films = data ?? [];
    const keyword = q.trim().toLowerCase();

    // 1. Tahap Filtering
    const filtered = keyword
      ? films.filter(
          (film) =>
            film.title.toLowerCase().includes(keyword) ||
            film.original_title.toLowerCase().includes(keyword) ||
            film.director.toLowerCase().includes(keyword),
        )
      : films;

    // 2. Tahap Sorting (gunakan spread operator agar tidak memutasi cache asli)
    if (sort === "newest") {
      return [...filtered].sort(
        (a, b) => Number(b.release_date) - Number(a.release_date),
      );
    }

    if (sort === "highest_score") {
      return [...filtered].sort(
        (a, b) => Number(b.rt_score) - Number(a.rt_score),
      );
    }

    return filtered;
  }, [data, q, sort]);

  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  if (isError) {
    return <p>Error: {error.message}</p>;
  }
  return (
    <section>
      <div>
        <SearchBar value={q} onChange={handleSearchChange} />
        <SortSelect value={sort} onChange={handleSortChange} />
      </div>
      <FilmList films={processedFilms} />
    </section>
  );
}
