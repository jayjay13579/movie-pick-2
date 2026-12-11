// 출연진 컴포넌트

import type { CastMember, Movie } from "../types";

// 이 컴포넌트가 받는 props 정의
type Props = {
  // 메뉴 정보
  movie: Movie;
};

export default function CastList({ movie }: Props) {
  return (
    <section className="flex-col my-3 mx-8">
      <div className="mt-5 px-4">
        <h2 className="font-bold">출연진</h2>
      </div>
      <div className="flex">
        {movie.casts.map((cast: CastMember) => (
          <article
            key={cast.name}
            className="flex flex-col gap-5 flex-1 rounded-2xl bg-[#96b9c7] text-white my-3 ml-3 p-4"
          >
            <div className="font-bold text-sm">{cast.name}</div>
            <div className="text-xs">{cast.role}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
