import type { Movie, ViewMode } from "../types";

type Props = {
  movie: Movie;
  setSelectedId: (selectedId: number | null) => void;
  setViewMode: (ViewMode: ViewMode) => void;
  setFavoriteIds: (favoriteIds: number[]) => void;
  favoriteIds: number[];
};

export default function MovieCard({
  movie,
  setSelectedId,
  setViewMode,
  setFavoriteIds,
  favoriteIds,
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
      <h2 className="font-bold mt-2 text-center">{movie.title}</h2>
      {/* 장르 */}
      <div className="text-center">{movie.genre}</div>
      {/* 평균 별점 */}
      <div className="flex space-x-3 justify-center">
        <div className="text-md font-bold">{avgRating(movie)}</div>
        {/* 찜하기 */}
        <button
          onClick={(e) => {
            // 상세페이지 막기
            e.stopPropagation();
            // btnStatus, 찜 목록에 포함이 되어있었다(true)면 클릭해서 false
            // 목록에 없었다false면 true- >
            !favoriteIds.includes(movie.id)
              ? setFavoriteIds([...favoriteIds, movie.id])
              : setFavoriteIds(favoriteIds.filter((id) => id !== movie.id));
          }}
          className="cursor-pointer transition"
        >
          {favoriteIds.includes(movie.id) ? "♥️" : "🩶"}
        </button>
      </div>
    </section>
  );
}

// 버튼을 클릭함
// onClick

// 버튼 상태를 반대로 바꿈(!버튼상태)
// const btnStatus = !favoriteIds.includes(movie.id)

// 버튼 상태를 favMovies 함수에 전달

// ===============favMovies 함수에서=======================

// 버튼 상태가 찜이다 => setFavoriteIds(prev=>[...prev, movie.id])

// 버튼 상태가 찜이 아니다 (최초 상태) -> 아무것도 안함

// 버튼 상태가 찜이 아닌데 | 기존의 setFavoriteIds에 예전에 들어가있었음
// => setFavoriteIds(prev=> prev.filter((id)=> id!== movie.id))
