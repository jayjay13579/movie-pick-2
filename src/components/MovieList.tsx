import type { Movie } from "../types";

import MovieCard from "./MovieCard";

type Props = {
  movies: Movie[];
  setSelectedId: (selectedId: number | null) => void;
};

export default function MovieList({ movies, setSelectedId }: Props) {
  return (
    <section
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 m-3
      "
    >
      {movies.map((movie, i) => (
        <MovieCard
          key={i}
          index={i}
          movie={movie}
          setSelectedId={setSelectedId}
        />
      ))}
    </section>
  );
}
