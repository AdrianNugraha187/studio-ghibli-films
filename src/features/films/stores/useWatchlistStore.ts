import { create } from "zustand";
import type { FilmStore } from "../types/film";
import { persist } from "zustand/middleware";

export const useWatchlistStore = create<FilmStore>()(
  persist(
    (set, get) => ({
      films: [],

      toggleWatchlist: (newTv) =>
        set((state) => {
          const exist = state.films.some(
            (filmItem) => filmItem.id === newTv.id,
          );

          return {
            films: exist
              ? state.films.filter((filmItem) => filmItem.id !== newTv.id)
              : [...state.films, newTv],
          };
        }),

      isInWatchlist: (id: string) => {
        return get().films.some((filmItem) => filmItem.id === id);
      },

      clearWatchlist: () => set({ films: [] }),
    }),

    {
      name: "films-favourite",
    },
  ),
);
