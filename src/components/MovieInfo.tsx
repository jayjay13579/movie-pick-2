// 영화정보 카드 컴포넌트(Component)
import type { Movie, ViewMode } from "../types";

import CastList from "./CastList";
import ReviewList from "./ReviewList";

type Props = {
  movie: Movie;
  setViewMode: (viewMode: ViewMode) => void;
  setSelectedId: (selectedId: number | null) => void;
  setFavoriteIds: (favoriteIds: number[]) => void;
  favoriteIds: number[];
};

export default function MoiveInfo({
  movie,
  setViewMode,
  setSelectedId,
  setFavoriteIds,
  favoriteIds,
}: Props) {
  const avgRating =
    movie.reviews.reduce((total, review) => total + review.rating, 0) /
    movie.reviews.length;
  return (
    <section className="mx-5 my-3">
      <button
        className="cursor-pointer ml-4 mb-5 px-3 py-1 rounded-xl bg-gray-400 text-white text-sm"
        onClick={() => {
          setViewMode("list");
          setSelectedId(null);
        }}
      >
        🔙 목록으로
      </button>
      {/* // 줄거리 제외 나머지 윗부분 섹션 */}
      <section className="mx-10">
        {/* // 영화정보를 하나의 article 카드로 */}
        <article className="flex flex-col sm:flex-row gap-5">
          {/* (왼) 포스터 // (오) [관람 등급 + 상영 상태] ++ [영화 제목] ++ [[연도, 장르, 러닝타임] + [감독] + [리뷰별점]]  */}
          {/* (왼쪽 섹선) 포스터 */}
          <img
            src={movie.poster}
            alt={`${movie.title} poster`}
            className="w-60 h-auto"
          />
          {/* 오른쪽 섹션 */}
          <section className="flex flex-col ml-5 gap-2.5 w-auto">
            {/* 관람등급, 상영 상태 div */}
            <div className="flex gap-3">
              {/* 관람등급 */}
              <div className="bg-blue-200 rounded-lg text-sm p-1">
                {movie.age}
              </div>
              {/* 상영상태 */}
              <div className="bg-amber-200 rounded-lg text-sm p-1">
                {movie.status}
              </div>
            </div>
            {/* 영화제목 */}
            <div className="font-bold text-xl">{movie.title}</div>
            {/* 연도, 장르, 러닝타임*/}
            <div className="text-sm">
              {movie.year} · {movie.genre} · {Math.floor(movie.time / 60)}시간{" "}
              {movie.time % 60}분
            </div>
            {/* 감독 */}
            <div className="text-sm">감독 {movie.director}</div>
            {/* 별점 */}
            <div className="flex space-x-3">
              <div>
                <span className="text-md font-bold">{`⭐${avgRating.toFixed(1)} `}</span>
                <span className="text-xs">
                  / 5 (리뷰 {movie.reviews.length}개)
                </span>
              </div>
              <button
                onClick={() => {
                  !favoriteIds.includes(movie.id)
                    ? setFavoriteIds([...favoriteIds, movie.id])
                    : setFavoriteIds(
                        favoriteIds.filter((id) => id !== movie.id),
                      );
                }}
                className="cursor-pointer transition"
              >
                {favoriteIds.includes(movie.id) ? "♥️" : "🩶"}
              </button>
            </div>
          </section>
        </article>
      </section>
      <section className="mt-6 my-5 px-4 mx-8 flex flex-col gap-2">
        <h2 className="font-bold">줄거리</h2>
        <p className="text-sm">{movie.plot}</p>
      </section>
      {/* 출연진 */}
      <CastList movie={movie} />
      {/* 관객 리뷰 */}
      <ReviewList movie={movie} />
    </section>
  );
}
