import type { ReviewInput, Movie } from "../types";

type Props = {
  review: ReviewInput;
  setReview: (review: ReviewInput) => void;
  movie: Movie;
  addReview: (movieId: number, review: ReviewInput) => void;
};

export default function ReviewForm({
  review,
  setReview,
  movie,
  addReview,
}: Props) {
  return (
    <>
      <form
        className="rounded-2xl ml-15 mr-12 bg-[#fddada] p-3"
        onSubmit={(e) => {
          e.preventDefault();
          addReview(movie.id, review);
          setReview({
            name: "",
            rating: 1,
            comment: "",
          });
        }}
      >
        <div className="flex">
          <input
            className="border-[#e9b7b7] border-2 rounded-2xl pl-3 py-0.5 text-sm"
            placeholder="닉네임"
            required
            value={review.name}
            onChange={(e) => setReview({ ...review, name: e.target.value })}
          />
          <div className="flex ml-2 border-[#e9b7b7] border-2 rounded-2xl gap-1 text-gray-500 pl-3 py-0.5">
            <p>★</p>
            <select
              className="mr-2"
              value={review.rating}
              onChange={(e) =>
                setReview({ ...review, rating: Number(e.target.value) })
              }
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
            </select>
          </div>
        </div>
        <div className="flex items-end">
          <textarea
            className="ml-1 mt-3 border-[#e9b7b7] border-2 rounded-xl min-w-125 px-2 py-2 text-xs"
            name=""
            id=""
            value={review.comment}
            required
            onChange={(e) => setReview({ ...review, comment: e.target.value })}
          ></textarea>
          <button
            className="bg-[#e9b7b7] rounded-full px-2 py-0.5 ml-4 text-sm"
            type="submit"
          >
            리뷰 등록
          </button>
        </div>
      </form>
    </>
  );
}
