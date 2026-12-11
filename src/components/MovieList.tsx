import type { Movie, ViewMode } from "../types";

import MovieCard from "./MovieCard";

type Props = {
  movies: Movie[];
  setSelectedId: (selectedId: number | null) => void;
  setViewMode: (viewMode: ViewMode) => void;
  setFavoriteIds: (favoriteIds: number[]) => void;
  favoriteIds: number[];
};

export default function MovieList({
  movies,
  setSelectedId,
  setViewMode,
  setFavoriteIds,
  favoriteIds,
}: Props) {
  return (
    <section
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 m-3
      "
    >
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          setSelectedId={setSelectedId}
          setViewMode={setViewMode}
          setFavoriteIds={setFavoriteIds}
          favoriteIds={favoriteIds}
        />
      ))}
    </section>
  );
}
