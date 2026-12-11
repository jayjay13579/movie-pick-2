import type { Movie } from "../types";

type Props = {
  movie: Movie;
};

export default function ReviewList({ movie }: Props) {
  return (
    <section className="flex-col my-3 mx-8">
      {/* 관객리뷰 제목 */}
      <div className="mt-5 px-4">
        <h2 className="font-bold">관객리뷰</h2>
      </div>
      {/* 리뷰 카드 3개 */}
      <div className="flex">
        {movie.reviews.map((review) => (
          <article
            key={review.name}
            className={`flex flex-col gap-0.5 flex-1 rounded-2xl bg-white text-gray-500 my-3 ml-3 p-4
    ${review.isNew ? "border-2 border-[#f8b0b0]" : ""}`}
          >
            <div className="text-xs pb-1">
              {"★".repeat(review.rating)}
              {"☆".repeat(5 - review.rating)}
            </div>
            <div className="text-sm p-1.5">{review.comment}</div>
            <div className="text-xs pt-1 mt-auto">{review.name}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
