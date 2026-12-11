// 상단 헤더: MOVIE PICK 제목, 소개 / 출연진 / 리뷰 카테고리
import type { ViewMode, Movie } from "../types";

type Props = {
  favoriteIds: number[];
  setViewMode: (viewMode: ViewMode) => void;
  movies: Movie[];
  setFavMode: (favMode: boolean) => void;
};

export default function Header({
  favoriteIds,
  setViewMode,
  setFavMode,
}: Props) {
  return (
    <header className="bg-[#FF7171] px-10 py-3 tracking-wider">
      <div className="mx-auto max-w-4xl flex justify-between items-center">
        <div>
          <h1 className="text-[#FFF3E3] text-xl font-bold">MOVIE PICK</h1>
        </div>
        {/* 카테고리 클릭 */}
        <nav className="text-[#FFF3E3]">
          {/* nav */}
          <ul className="flex divide-x text-sm">
            <li className="flex px-3 h-4 items-center">
              <button
                onClick={() => {
                  setFavMode(false);
                  setViewMode("list");
                }}
                className="cursor-pointer"
              >
                목록
              </button>
            </li>
            <li className="flex px-3 h-4 items-center">
              <button
                onClick={() => setFavMode(true)}
                className="cursor-pointer"
              >
                찜({favoriteIds.length})
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
