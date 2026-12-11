// 1. union 타입 (3개)

// 1-1. 영화 장르 type
export type Genre = "드라마" | "SF" | "코미디" | "로맨스";

// 1-2. 영화 관람 등급
export type AgeRating = "12세" | "15세" | "전체";

// 1-3. 영화 상영 상태
export type ShowStatus = "상영중" | "상영 종료" | "상영 예정";

// 2. 객체 타입

export type CastMember = {
  name: string; // 배우명
  role: string; // 역할명
};

export type Review = {
  name: string; // 닉네임
  comment: string; // 한줄평
  rating: number; // 별점
  isNew?: boolean;
};

export type Movie = {
  id: number;
  title: string; // 제목
  director: string; //감독
  year: number; // 개봉연도
  time: number; // 러닝타임
  plot: string; // 줄거리
  genre: Genre; // 장르
  age: AgeRating; // 관람 등급
  status: ShowStatus; // 상영 상태
  poster: string; // 포스터
  casts: CastMember[];
  reviews: Review[];
};

export type LoadStatus = "loading" | "success" | "error";

export type ViewMode = "list" | "detail";

export type ReviewInput = {
  name: string;
  rating: number;
  comment: string;
};
