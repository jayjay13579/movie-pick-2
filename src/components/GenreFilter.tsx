import type { Genre } from "../types";

type Props = {
  genres: Genre[];
  setGenre: (genre: Genre | "전체") => void;
  currentGenre: Genre | "전체";
};

export default function GenreFilter({ genres, currentGenre, setGenre }: Props) {
  return (
    <section className="flex gap-2 text-white ml-8 mb-10">
      <button
        className={
          "전체" === currentGenre
            ? "bg-amber-500 cursor-pointer rounded-2xl px-2"
            : "bg-amber-500 cursor-pointer rounded-2xl px-2 opacity-50"
        }
        onClick={() => setGenre("전체")}
      >
        전체
      </button>
      {genres.map((genre: Genre | "전체") => (
        <button
          className={
            genre === currentGenre
              ? "bg-amber-500 cursor-pointer rounded-2xl px-2"
              : "bg-amber-500 cursor-pointer rounded-2xl px-2 opacity-50"
          }
          key={genre}
          onClick={() => setGenre(genre)}
        >
          {genre}
        </button>
      ))}
    </section>
  );
}
