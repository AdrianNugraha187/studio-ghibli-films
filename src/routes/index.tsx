import { createFileRoute } from "@tanstack/react-router";
import HomePage from "../pages/HomePage";

export type SortOption = "default" | "newest" | "highest_score";

interface FilmSearch {
  q?: string;
  sort?: SortOption;
}

const VALID_SORTS: SortOption[] = ["default", "newest", "highest_score"];

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): FilmSearch => {
    const sortParam = search.sort;
    const isValidSort =
      typeof sortParam === "string" &&
      VALID_SORTS.includes(sortParam as SortOption);
    return {
      q: typeof search.q === "string" ? search.q : undefined,
      sort:
        isValidSort && sortParam !== "default"
          ? (sortParam as SortOption)
          : undefined,
    };
  },
  component: RouteComponent,
});

function RouteComponent() {
  return <HomePage />;
}
