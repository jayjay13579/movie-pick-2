// // 영화정보 카드 컴포넌트(Component)

// import type { Movie } from "../types";

// import type { Review } from "../types";

// type Props = {
//   movie: Movie;
//   reviews: Review[];
// };

// export default function MoiveInfo({ movie, reviews }: Props) {
//   const avgRating =
//     // reviews.reduce((total, review) => total + review.rating, 0) /
//     // reviews.length;
//   return (
//     <section className="mx-5 my-3">
//       {/* // 줄거리 제외 나머지 윗부분 섹션 */}
//       <section className="ml-3">
//         {/* // 영화정보를 하나의 article 카드로 */}
//         <article className="flex">
//           {/* (왼) 포스터 // (오) [관람 등급 + 상영 상태] ++ [영화 제목] ++ [[연도, 장르, 러닝타임] + [감독] + [리뷰별점]]  */}
//           {/* (왼쪽 섹선) 포스터 */}
//           <section className="w-60"></section>
//           {/* 오른쪽 섹션 */}
//           <section className="flex flex-col ml-5 gap-2.5">
//             {/* 관람등급, 상영 상태 div */}
//             <div className="flex gap-3">
//               {/* 관람등급 */}
//               <div className="bg-blue-200 rounded-lg text-sm p-1">
//                 {movie.age}
//               </div>
//               {/* 상영상태 */}
//               <div className="bg-amber-200 rounded-lg text-sm p-1">
//                 {movie.status}
//               </div>
//             </div>
//             {/* 영화제목 */}
//             <div className="font-bold text-xl">{movie.title}</div>
//             {/* 연도, 장르, 러닝타임*/}
//             <div className="text-sm">
//               {movie.year} · {movie.genre} · {movie.time}분
//             </div>
//             {/* 감독 */}
//             <div className="text-sm">감독 {movie.director}</div>
//             {/* 별점 */}
//             <div>
//               <span className="text-md font-bold">{`⭐${avgRating.toFixed(1)} `}</span>
//               <span className="text-xs">/ 5 (리뷰 개)</span>
//             </div>
//           </section>
//         </article>
//       </section>
//       <section className="mt-6 my-5 px-4 flex flex-col gap-2">
//         <h2 className="font-bold">줄거리</h2>
//         <p className="text-sm">{movie.plot}</p>
//       </section>
//     </section>
//   );
// }
