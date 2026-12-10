import type { Movie, ViewMode } from "../types";

type Props = {
  movie: Movie;
  setSelectedId: (selectedId: number | null) => void;
  setViewMode: (ViewMode: ViewMode) => void;
};

export default function MovieCard({
  movie,
  setSelectedId,
  setViewMode,
}: Props) {
  // useState : reviews 상태 (처음에 빈 배열 나중에 추가)

  // useEffect : review 추가(상태 변화)될때 파일에 작성

  // 평점 평균 계산
  const avgRating = (movie: Movie) => {
    if (movie.reviews.length === 0) {
      return <p>리뷰 없음</p>;
    }
    return (
      <p>
        ⭐
        {(
          movie.reviews.reduce((total, review) => total + review.rating, 0) /
          movie.reviews.length
        ).toFixed(1)}
      </p>
    );
  };

  return (
    <section
      onClick={() => {
        setSelectedId(movie.id);
        setViewMode("detail");
      }}
      className="cursor-pointer"
    >
      {/* 포스터, alt{} 문법 주의 */}
      <div>
        <img src={movie.poster} alt={`${movie.title} poster`} />
      </div>
      {/* 제목 */}
      <h2>{movie.title}</h2>
      {/* 장르 */}
      <div>{movie.genre}</div>
      {/* 평균 별점 */}
      <div className="text-md font-bold">{avgRating(movie)}</div>
    </section>
  );
}
