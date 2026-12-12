export type Film = {
  id: string;
  title: string;
  original_title: string;
  original_title_romanised: string;
  image: string;
  movie_banner: string;
  description: string;
  director: string;
  producer: string;
  release_date: string;
  running_time: string;
  rt_score: string;
  url: string;
};

export type FilmCardData = Pick<
  Film,
  | "id"
  | "title"
  | "original_title"
  | "image"
  | "director"
  | "release_date"
  | "running_time"
  | "rt_score"
>;

export interface FilmState {
  films: FilmCardData[];
}

export interface FilmActions {
  toggleWatchlist: (film: FilmCardData) => void;
  isInWatchlist: (id: string) => boolean;
  clearWatchlist: () => void;
}

export type FilmStore = FilmState & FilmActions;
