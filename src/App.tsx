import Header from "./components/Header";
import MovieList from "./components/MovieList";
import SearchBar from "./components/SearchBar";
import GenreFilter from "./components/GenreFilter";
import MoiveInfo from "./components/MovieInfo";
import ReviewForm from "./components/ReviewForm";

import type { Movie, LoadStatus, Genre, ViewMode, ReviewInput } from "./types";

import { useState, useEffect } from "react";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");

  // 페이지 로딩 =============================================
  async function load() {
    setStatus("loading");
    try {
      const res = await fetch("/api/movies.json", { cache: "no-store" });
      if (!res.ok) throw new Error("영화를 불러오지 못했습니다"); //+다시 시도 버튼
      const data: Movie[] = await res.json();
      setMovies(data);
      setStatus("success");
    } catch (error) {
      setStatus("error");
    }
  }

  useEffect(() => {
    load();
  }, []);

  // 상세화면 전환 ================================================

  const [selectedId, setSelectedId] = useState<number | null>(null);

  const selectedMovie = movies.find((movie) => movie.id === selectedId);

  const [viewMode, setViewMode] = useState<ViewMode>("list");

  // 검색과 장르 필터 ===========================================
  const [keyword, setKeyword] = useState("");

  const [genre, setGenre] = useState<Genre | "전체">("전체");

  const visibleMovies = movies.filter((movie) => {
    if (genre === "전체") {
      return movie.title.toUpperCase().includes(keyword.trim().toUpperCase());
    }
    return (
      movie.title.toUpperCase().includes(keyword.trim().toUpperCase()) &&
      movie.genre.toUpperCase() === genre.toUpperCase()
    );
  });

  // 좋아요/찜 기능 ===========================================
  const [favoriteIds, setFavoriteIds] = useState<number[]>(() => {
    // 로컬 스토리지에서  JSON 데이터 문자열 로딩
    const savedFavoriteIds = localStorage.getItem("movie-pick-favorites"); // 아래 setItem에서 설정한 값
    // 저장된 데이터가 있다면 그 json을 자바스크립트로 가져옴, 없다면 빈 배열[]
    return savedFavoriteIds ? JSON.parse(savedFavoriteIds) : [];
  });

  // 찜화면 전환
  const [favMode, setFavMode] = useState(false);

  // local 저장 useEffect ======================================

  useEffect(() => {
    try {
      localStorage.setItem("movie-pick-favorites", JSON.stringify(favoriteIds));
      console.log("저장 완료");
    } catch (error) {
      console.warn("저장 실패", error);
    }
  }, [favoriteIds]);

  // 리뷰작성 =====================================================
  const [review, setReview] = useState<ReviewInput>({
    name: "",
    rating: 1,
    comment: "",
  });

  // 리뷰 추가 =====================================================

  function addReview(movieId: number, review: ReviewInput) {
    setMovies((prev) =>
      prev.map((movie) => {
        return movie.id === movieId
          ? {
              ...movie,
              reviews: [...movie.reviews, { ...review, isNew: true }],
            }
          : movie;
      }),
    );
  }

  // 화면 =========================================================

  return (
    <>
      {status === "loading" && <p>불러오는 중...</p>}
      {status === "error" && (
        <>
          <p>영화를 불러오지 못했습니다.</p>
          <button className="border" onClick={load}>
            다시 시도
          </button>
        </>
      )}
      {status === "success" && (
        <>
          <div className="min-h-screen bg-[#FFF3E3] text-gray-600">
            <Header
              favoriteIds={favoriteIds}
              setViewMode={setViewMode}
              setFavMode={setFavMode}
              movies={movies}
            />
            <main className="mx-auto max-w-5xl p-6">
              {viewMode === "list" ? (
                <section>
                  {/* 검색창 */}
                  <SearchBar keyword={keyword} setKeyword={setKeyword} />
                  {/* 장르검색 버튼 */}
                  <GenreFilter
                    genres={movies.map((m) => m.genre)}
                    setGenre={setGenre}
                    currentGenre={genre}
                  />
                  {/* MovieList로 MovieCard 목록 출력 */}
                  {visibleMovies.length === 0 ? (
                    <p className="mt-10 text-center">검색 결과가 없습니다.</p>
                  ) : (
                    <MovieList
                      movies={
                        favMode === true
                          ? movies.filter((movie) =>
                              favoriteIds.includes(movie.id),
                            )
                          : visibleMovies
                      }
                      setSelectedId={setSelectedId}
                      setViewMode={setViewMode}
                      setFavoriteIds={setFavoriteIds}
                      favoriteIds={favoriteIds}
                    />
                  )}
                </section>
              ) : selectedMovie ? (
                <>
                  <MoiveInfo
                    movie={selectedMovie}
                    setViewMode={setViewMode}
                    setSelectedId={setSelectedId}
                    setFavoriteIds={setFavoriteIds}
                    favoriteIds={favoriteIds}
                  />
                  <ReviewForm
                    movie={selectedMovie}
                    review={review}
                    setReview={setReview}
                    addReview={addReview}
                  />
                </>
              ) : (
                <p>영화를 찾을 수 없습니다.</p>
              )}
            </main>
            <footer className="border-t text-center border-gray-300 text-gray-400 text-xs pb-1.5 pt-0.5">
              copyrights leejihye
            </footer>
          </div>
        </>
      )}
    </>
  );
}

export default App;
