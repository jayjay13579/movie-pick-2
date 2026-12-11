type Props = {
  keyword: string;
  setKeyword: (keyword: string) => void;
};

export default function SearchBar({ keyword, setKeyword }: Props) {
  return (
    <section className="ml-5 mt-2 mb-3">
      <input
        value={keyword}
        className="border border-gray-400 rounded-3xl m-2 p-1 pl-3 min-w-100"
        placeholder="🔎 키워드를 입력하세요."
        onChange={(e) => setKeyword(e.target.value)}
      />
    </section>
  );
}
