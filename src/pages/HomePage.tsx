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
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-surface border border-border rounded-lg p-8 text-center">
          <h2 className="text-base font-medium text-ink">Memuat katalog film...</h2>
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div
          role="alert"
          className="bg-surface border border-border rounded-lg p-6 text-sm text-ink"
        >
          <p className="font-medium">Gagal memuat data film</p>
          <p className="text-muted mt-1">{error.message}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-6 sm:mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
          Katalog Film Studio Ghibli
        </h1>
        <p className="text-sm sm:text-base text-muted mt-1.5 max-w-prose">
          Jelajahi arsip film animasi Studio Ghibli berdasarkan judul, sutradara, tahun rilis, dan skor ulasan.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 bg-surface border border-border rounded-lg p-4 mb-8 transition-colors duration-150">
        <SearchBar value={q} onChange={handleSearchChange} />
        <SortSelect value={sort} onChange={handleSortChange} />
      </div>

      <FilmList films={processedFilms} />
    </section>
  );
}
