import Header from "./components/Header";
import MovieList from "./components/MovieList";
import SearchBar from "./components/SearchBar";
import GenreFilter from "./components/GenreFilter";
import MoiveInfo from "./components/MovieInfo";

import type { Movie, LoadStatus, Genre, ViewMode } from "./types";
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
            <Header />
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
                      movies={visibleMovies}
                      setSelectedId={setSelectedId}
                      setViewMode={setViewMode}
                    />
                  )}
                </section>
              ) : selectedMovie ? (
                <MoiveInfo
                  movie={selectedMovie}
                  setViewMode={setViewMode}
                  setSelectedId={setSelectedId}
                />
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
