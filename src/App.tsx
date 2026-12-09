// import CastList from "./components/CastList";
import Header from "./components/Header";
// import MoiveInfo from "./components/MovieInfo";
import RecommendedMovies from "./components/RecommendedMovies";

// import CastList from "./components/CastList";
// import ReviewList from "./components/ReviewList";

// import RecommendedMovies from "./components/RecommendedMovies";
// import ReviewList from "./components/ReviewList";
// import Synopsis from "./components/Synopsis";

import type { Movie, LoadStatus, ViewMode } from "./types";
import { useState, useEffect } from "react";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");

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
              {/* 영화 정보 */}
              <section id="info">{/* <MoiveInfo /> */}</section>
              {/* 캐스트 */}
              <section id="cast">{/* <CastList /> */}</section>
              {/* 관객리뷰 */}
              <section id="review">{/* <ReviewList /> */}</section>
              {/* 추천 영화 */}
              <section id="recmd">
                <RecommendedMovies rcmMovies={movies.slice(1, 4)} />
              </section>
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
